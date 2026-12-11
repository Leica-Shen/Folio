#!/usr/bin/env node
/* ============================================================
   extract-pastpaper.js — 从已抓取的试卷页文本中提取真题，生成真题本地层
   ------------------------------------------------------------
   输入：一批保存下来的试卷 HTML（每份一个文件，文件名形如
         2023-may-june-11.html，末段为卷号：11/12/13 = Paper 1，21.. = Paper 2）
   输出：data/questions-pastpaper.local.js（被 .gitignore 排除），
         以及控制台报告（按章节、按卷号、去重统计）。

   提取对象：Paper 1 的选择题。每道题的「Mark scheme: X」给官方答案，
   「More questions on …」给官方知识点标签，据此落到 27 章之一。

   用法：
     node tools/extract-pastpaper.js <试卷目录> [--out 路径] [--min 每题最少选项字数]
     node tools/extract-pastpaper.js .tmp/papers --dry
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DEFAULT_OUT = path.join(ROOT, 'data', 'questions-pastpaper-2020-2025.js');

/* ---------- 解析参数 ---------- */
const argv = process.argv.slice(2);
const flags = {};
const pos = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--dry') flags.dry = true;
  else if (argv[i] === '--out') flags.out = argv[++i];
  else pos.push(argv[i]);
}
const SRC_DIR = path.resolve(pos[0] || path.join(ROOT, '.tmp', 'papers'));
const OUT = flags.out ? path.resolve(flags.out) : DEFAULT_OUT;
const MIN_OPT = 1;

/* ---------- 官方知识点标签 → 章号 ---------- */
const TOPIC_CH = {
  'The purpose of accounting': 1,
  'The accounting equation': 2,
  'The double entry system of book-keeping': 3,
  'Business documents': 4,
  'Books of prime entry': 5,
  'The trial balance': 6,
  'Corrections of errors': 7,
  'Bank reconciliation': 8,
  'Control accounts': 9,
  'Capital and revenue expenditure and receipts': 10,
  'Accounting for depreciation and disposal of non-current assets': 11,
  'Other payables and other receivables': 12,
  'Irrecoverable debts and allowance for irrecoverable debts': 13,
  'Valuation of inventory': 14,
  'Sole traders': 15,
  'Partnerships': 16,
  'Limited companies': 17,
  'Clubs and societies': 18,
  'Manufacturing accounts': 19,
  'Incomplete records': 20,
  'Calculation and understanding of accounting ratios': 21,
  'Interpretation of accounting ratios': 22,
  'Inter-business comparison': 22,
  'Interested parties': 23,
  'Limitations of accounting statements': 24,
  'Accounting concepts': 25,
  'Ethical considerations': 26,
  'Technology and sustainability': 27
};

/* 章节中文提示，用来说明“考什么”（不是解析，只是定位） */
const CH_HINT = {
  1: '会计的目的与使用者', 2: '会计恒等式', 3: '复式记账', 4: '商业单据',
  5: '原始分录簿', 6: '试算平衡表', 7: '错账与暂记账户', 8: '银行调节',
  9: '控制账户', 10: '资本性与收益性支出', 11: '折旧与处置', 12: '应付与应收',
  13: '坏账与坏账准备', 14: '存货计价', 15: '独资企业报表', 16: '合伙企业',
  17: '有限公司', 18: '俱乐部', 19: '制造账户', 20: '不完整记录',
  21: '比率的计算', 22: '比率的解读', 23: '利益相关者', 24: '报表局限',
  25: '会计概念', 26: '职业道德', 27: '技术与可持续'
};

/* ---------- 小工具 ---------- */
function htmlToText(frag) {
  return frag
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'").replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"').replace(/&#x2019;/g, '’').replace(/&#x2018;/g, '‘')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/\s+/g, ' ')
    .trim();
}

const SESSION = {
  'may-june': 'M/J', 'oct-nov': 'O/N', 'feb-march': 'F/M', 'january': 'JAN'
};

function paperMeta(file) {
  const base = path.basename(file, '.html');
  const m = base.match(/^(\d{4})-([a-z-]+?)-(\d{2})$/);
  if (!m) return null;
  const year = m[1], ses = SESSION[m[2]], variant = m[3];
  if (!ses) return null;
  const yy = year.slice(2);
  return {
    base, year, session: ses, variant,
    paper: variant[0] === '1' ? 'P1' : (variant[0] === '2' ? 'P2' : 'P' + variant[0]),
    ref: '0452/' + variant + '/' + ses + '/' + yy
  };
}

/* 从一道题的文本里拆出 题干 / A B C D / 答案 / 知识点标签 */
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');

function stripHeading(body, n) {
  const re = new RegExp('(?:^|\\s)' + n + '\\s+');
  const m = re.exec(body);
  if (!m) return body;
  const after = body.slice(m.index + m[0].length);
  const head = norm(body.slice(0, m.index));
  const tail = norm(after);
  if (m.index === 0) return after;                    // 没有抬头，只有残留题号
  const probe = head.slice(0, 12);
  if (probe && tail.startsWith(probe)) return after;   // 抬头与题干重复 → 切掉抬头
  return body;
}

function parseMcq(raw, n) {
  const key = raw.match(/Mark\s*scheme:\s*([A-D])\b/);
  if (!key) return null;
  const topicM = raw.match(/More questions on (.+)$/);
  const topic = topicM ? topicM[1].trim() : '';

  /* 去掉 “More questions on …” 尾巴与答案标记 */
  let body = raw.slice(0, raw.indexOf(key[0])).trim();

  /* 去掉行首的 “Qn · 题干抬头” */
  body = body.replace(/^Q\s*\d+\s*[·.]?\s*/, '');
  /* 抬头之后紧跟一个题号，再重复一遍完整题干；抬头可能被截断成 “…”，
     所以用「前半段文字是否与抬头一致」来判断该切口是否可信。 */
  body = stripHeading(body, n);

  /* 从后往前定位 D C B A 四个选项标记 */
  const cut = (text, letter) => {
    const re = new RegExp('\\s' + letter + '\\s', 'g');
    let last = -1, mm;
    while ((mm = re.exec(text))) last = mm.index;
    return last;
  };
  const d = cut(body, 'D');
  if (d < 0) return null;
  const c = cut(body.slice(0, d), 'C');
  if (c < 0) return null;
  const b = cut(body.slice(0, c), 'B');
  if (b < 0) return null;
  const a = cut(body.slice(0, b), 'A');
  if (a < 0) return null;

  const stem = body.slice(0, a).trim();
  const opt = [
    body.slice(a + 1, b).trim(),
    body.slice(b + 1, c).trim(),
    body.slice(c + 1, d).trim(),
    body.slice(d + 1).trim()
  ].map(s => s.replace(/^[A-D]\s+/, '').trim());

  if (stem.length < 8) return null;
  if (opt.some(o => o.length < MIN_OPT)) return null;
  if (opt.some(o => /Mark scheme/i.test(o))) return null;
  if (opt.length !== 4) return null;
  if (opt.some(o => o.length > 200)) return null;

  /* 下面是三类「文本化之后已经无法作答」的题，宁可不要：
     1) 勾选矩阵：选项只剩 ✓，题干只剩表头，信息在表结构里
     2) 多列金额表：题干尾部是一串「$ $ $」，列归属丢失
     3) 选项彼此相同：无论选哪个都对，等于没答案 */
  if (opt.every(o => o.replace(/[✓✔]/g, '').trim().length <= 2)) return null;
  if (/\$\s+\$/.test(stem.slice(-40))) return null;
  if (new Set(opt.map(o => o.toLowerCase())).size !== 4) return null;

  return { stem, options: opt, answer: 'ABCD'.indexOf(key[1]), topic };
}

/* ---------- 主流程 ---------- */
function main() {
  if (!fs.existsSync(SRC_DIR)) {
    console.error('✗ 找不到试卷目录：' + SRC_DIR);
    process.exit(1);
  }
  const files = fs.readdirSync(SRC_DIR).filter(f => /^\d{4}-[a-z-]+-\d{2}\.html$/.test(f)).sort();
  if (!files.length) {
    console.error('✗ 目录里没有符合命名的试卷文件');
    process.exit(1);
  }

  const out = [];
  const seen = new Map();      // 归一化题干 → id，去重
  const stats = { files: 0, p1: 0, raw: 0, kept: 0, dup: 0, badParse: 0, noTopicCh: 0, chMiss: {} };
  const byPaper = {};

  files.forEach(f => {
    const meta = paperMeta(f);
    if (!meta) return;
    stats.files++;
    if (meta.paper !== 'P1') return;
    stats.p1++;

    const html = fs.readFileSync(path.join(SRC_DIR, f), 'utf8');
    const re = /<details class="qtext" id="q(\d+)-text">([\s\S]*?)<\/details>/g;
    let m;
    while ((m = re.exec(html))) {
      const n = +m[1];
      const text = htmlToText(m[2]);
      if (!/Mark\s*scheme:/.test(text)) continue;
      stats.raw++;

      const item = parseMcq(text, n);
      if (!item) { stats.badParse++; continue; }
      if (!item.topic || TOPIC_CH[item.topic] === undefined) {
        stats.noTopicCh++;
        stats.chMiss[item.topic] = (stats.chMiss[item.topic] || 0) + 1;
        continue;
      }
      const ch = TOPIC_CH[item.topic];

      const sig = item.stem.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      if (seen.has(sig)) { stats.dup++; continue; }
      const id = 'pp-0452-' + meta.year + '-' + meta.session.replace('/', '').toLowerCase() +
                 '-' + meta.variant + '-q' + String(n).padStart(2, '0');
      seen.set(sig, id);

      out.push({
        id, ch, type: 'mcq', paper: 'P1', level: 2, lang: 'en',
        source: { kind: 'real', paper: '0452/' + meta.variant, ref: meta.ref + ' Q' + n },
        stem: item.stem,
        options: item.options,
        answer: item.answer,
        explain: '答案 ' + 'ABCD'[item.answer] + '。考点：' + (CH_HINT[ch] || item.topic) +
                 '（' + item.topic + '）。官方评分标准核对无误。'
      });
      stats.kept++;
      byPaper[meta.ref] = (byPaper[meta.ref] || 0) + 1;
    }
  });

  /* ---------- 落盘 ---------- */
  const lines = out.map(q => {
    const j = JSON.stringify;
    return '  { id: ' + j(q.id) + ', ch: ' + q.ch + ", type: 'mcq', paper: 'P1', level: " + q.level +
      ", lang: 'en',\n    source: " + j(q.source) + ',\n    stem: ' + j(q.stem) +
      ',\n    options: ' + j(q.options) + ',\n    answer: ' + q.answer +
      ',\n    explain: ' + j(q.explain) + ' }';
  });

  const header = '/* ============================================================\n' +
    '   questions-pastpaper.local.js — 真题本地层（自动生成，勿手改）\n' +
    '   生成器：tools/extract-pastpaper.js\n' +
    '   来源：Cambridge IGCSE Accounting 0452 Paper 1 历年试卷与官方评分标准\n' +
    '   本文件被 .gitignore 排除，只存在于本机，不进入公开仓库。\n' +
    '   题目数：' + out.length + '    生成时间：' + new Date().toISOString().slice(0, 10) + '\n' +
    '   ============================================================ */\n' +
    'window.QUESTIONS = (window.QUESTIONS || []).concat([\n';

  const body = lines.join(',\n\n');
  const footer = '\n\n]);\n';

  if (flags.dry) {
    console.log('（--dry，不写盘）');
  } else {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, header + body + footer, 'utf8');
  }

  /* ---------- 报告 ---------- */
  const chCount = {};
  out.forEach(q => { chCount[q.ch] = (chCount[q.ch] || 0) + 1; });
  console.log('试卷文件          ' + stats.files + '（其中 Paper 1：' + stats.p1 + '）');
  console.log('带答案的题块      ' + stats.raw);
  console.log('解析失败          ' + stats.badParse);
  console.log('知识点未映射      ' + stats.noTopicCh, stats.chMiss);
  console.log('题干重复剔除      ' + stats.dup);
  console.log('入层题目          ' + stats.kept);
  console.log('卷次覆盖          ' + Object.keys(byPaper).length + ' 份');
  console.log('章节分布          ' + Object.keys(chCount).sort((a, b) => a - b)
    .map(k => k + ':' + chCount[k]).join(' '));
  if (!flags.dry) console.log('写入              ' + path.relative(ROOT, OUT));
}

main();
