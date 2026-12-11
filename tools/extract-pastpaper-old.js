#!/usr/bin/env node
/* ============================================================
   extract-pastpaper-old.js — 旧版式历年卷（约 2014–2019）选择题提取
   ------------------------------------------------------------
   这些卷和 2020 年之后的版式不同：
   · 题目按「页」给文本（qp-page-N），Question 1 有 (a)–(j) 十个小问；
   · 选项内联在同一段里："(a) 题干 A 选项 B 选项 C 选项 D 选项 [1]"；
   · 评分标准页给一张答案表："1 (a) C (b) B (c) A …"。

   所以这里走另一条解析路径：按 (a)–(j) 切题、按 A/B/C/D 切选项、
   从评分标准里读官方答案；章节用关键词表落到 27 章（旧卷没有官方知识点标签）。

   用法：node tools/extract-pastpaper-old.js .tmp/papers
   产物：data/questions-pastpaper-old.local.js（已被 .gitignore 排除）
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(process.argv[2] || path.join(ROOT, '.tmp', 'papers'));
const OUT = path.join(ROOT, 'data', 'questions-pastpaper-old.local.js');

const htmlToText = f => f.replace(/<[^>]+>/g, ' ')
  .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&')
  .replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/\s+/g, ' ').trim();

const SESSION = { 'may-june': 'M/J', 'oct-nov': 'O/N', 'feb-march': 'F/M' };

/* 旧卷没有知识点标签，靠关键词落到章上；命中多条按优先级从上往下取第一条 */
const RULES = [
  [/suspense|correct(ing)? (the )?error|error of (principle|omission|commission|original|complete)|trial balance/i, 7],
  [/ratio|margin|mark-?up|return on capital|roce|liquid|acid test|turnover|percentage of gross/i, 21],
  [/double entry|debit|credit|ledger account|\bT-account\b/i, 3],
  [/accrual|prepay|other payable|other receivable|income received in advance/i, 12],
  [/bad debt|irrecoverable|doubtful|allowance for/i, 13],
  [/depreciation|disposal|non-current asset|book value|reducing balance|straight line/i, 11],
  [/control account|sales ledger control|purchases ledger control|contra/i, 9],
  [/bank reconciliation|bank statement|cash book|unpresented|dishonoured/i, 8],
  [/inventory|stock valuation|net realisable|fifo|lower of cost/i, 14],
  [/manufactur|prime cost|work in progress|factory overhead|cost of production/i, 19],
  [/partnership|appropriation|current account|interest on capital|profit sharing/i, 16],
  [/limited company|share capital|debenture|dividend|reserve|share premium/i, 17],
  [/club|society|subscription|income and expenditure|accumulated fund/i, 18],
  [/incomplete record|statement of affairs|capital comparison|missing figure/i, 20],
  [/gross profit|net profit|cost of sales|trading account|income statement/i, 15],
  [/statement of financial position|balance sheet|working capital/i, 15],
  [/capital expenditure|revenue expenditure|capital receipt/i, 10],
  [/invoice|credit note|debit note|statement of account|document/i, 4],
  [/journal|book of prime entry|day book|petty cash|imprest/i, 5],
  [/trial balance|errors not|balance the books/i, 6],
  [/interest|tax|value added|vat/i, 25],
  [/who uses|user|interested party|stakeholder/i, 23],
  [/limitation|historical cost|non-financial/i, 24],
  [/ethics|ethical|integrity|objectivity/i, 26],
  [/technology|software|cloud|automation/i, 27],
  [/concept|principle|going concern|prudence|materiality|consistency|realisation|entity/i, 25],
  [/purpose of accounting|book-?keep|accounting information/i, 1],
  [/accounting equation|assets.*liabilities.*capital/i, 2]
];

function mapChapter(text, fallback) {
  for (const [re, ch] of RULES) if (re.test(text)) return ch;
  return fallback || 1;
}

function parseFile(file) {
  const html = fs.readFileSync(file, 'utf8');
  const base = path.basename(file, '.html');
  const m = base.match(/^(\d{4})-([a-z-]+)-(\d{2})$/);
  if (!m) return [];
  const year = m[1], ses = SESSION[m[2]], variant = m[3];
  if (!ses || variant[0] !== '1') return [];

  /* 1) 题目：把所有 qp-page 文本拼起来，按 (a)–(j) 切 */
  const qp = [];
  const qpRe = /<details class="qtext" id="qp-page-(\d+)-text">([\s\S]*?)<\/details>/g;
  let mm;
  while ((mm = qpRe.exec(html))) qp.push({ n: +mm[1], t: htmlToText(mm[2]) });
  qp.sort((a, b) => a.n - b.n);
  const qpText = qp.map(x => x.t).join(' ');

  /* 2) 答案：评分标准里 "1 (a) C (b) B …" */
  const keys = {};
  const msRe = /<details class="qtext" id="ms-page-(\d+)-text">([\s\S]*?)<\/details>/g;
  while ((mm = msRe.exec(html))) {
    const t = htmlToText(mm[2]);
    if (!/\(a\)/.test(t)) continue;
    const kRe = /\(([a-j])\)\s*([A-D])\b/g;
    let k;
    while ((k = kRe.exec(t))) keys[k[1]] = 'ABCD'.indexOf(k[2]);
    if (Object.keys(keys).length >= 8) break;
  }
  if (Object.keys(keys).length < 8) return [];

  /* 3) 逐个小问切题干与四个选项 */
  const partRe = /\(([a-j])\)\s+([\s\S]*?)\s+A\s+(.*?)\s+B\s+(.*?)\s+C\s+(.*?)\s+D\s+(.*?)\s*\[1\]/g;
  const out = [];
  let p;
  let guard = 0;
  while ((p = partRe.exec(qpText)) && guard++ < 20) {
    const letter = p[1];
    if (keys[letter] == null) continue;
    const stem = p[2].replace(/\s+/g, ' ').trim();
    const opts = [p[3], p[4], p[5], p[6]].map(s => s.replace(/\s+/g, ' ').trim());
    if (stem.length < 12) continue;
    if (opts.some(o => o.length < 1 || o.length > 160)) continue;
    if (new Set(opts).size !== 4) continue;
    /* 选项里混进下一个题号或页眉，说明切歪了，丢掉 */
    if (opts.some(o => /^\d+\s*\(|Turn over|©|\d{4}\//.test(o))) continue;

    out.push({
      letter, stem, options: opts, answer: keys[letter],
      ref: '0452/' + variant + '/' + ses + '/' + year.slice(2) + ' Q1(' + letter + ')'
    });
  }
  return out;
}

/* ---------- 主流程 ---------- */
if (!fs.existsSync(SRC)) { console.error('✗ 找不到目录：' + SRC); process.exit(1); }
const files = fs.readdirSync(SRC).filter(f => /^\d{4}-[a-z-]+-1\d\.html$/.test(f)).sort();

const seen = new Set();
const out = [];
let papers = 0, raw = 0;
files.forEach(f => {
  const items = parseFile(path.join(SRC, f));
  if (!items.length) return;
  papers++;
  items.forEach(it => {
    raw++;
    const sig = it.stem.toLowerCase().replace(/[^a-z0-9]+/g, ' ').slice(0, 80);
    if (seen.has(sig)) return;
    seen.add(sig);
    const ch = mapChapter(it.stem + ' ' + it.options.join(' '));
    out.push({
      id: 'ppo-' + it.ref.replace(/[^A-Za-z0-9]/g, '-').toLowerCase().replace(/-+$/, ''),
      ch, type: 'mcq', paper: 'P1', level: 2, lang: 'en',
      source: { kind: 'real', paper: it.ref.split(' ')[0], ref: it.ref },
      stem: it.stem,
      options: it.options,
      answer: it.answer,
      explain: '官方答案 ' + 'ABCD'[it.answer] + '。旧卷无知识点标签，章节按题干关键词归类（' + ch + '），仅作筛选参考。'
    });
  });
});

const js = out.map(q => '  ' + JSON.stringify(q)).join(',\n');
const header = '/* ============================================================\n' +
  '   questions-pastpaper-old.local.js — 旧版式历年卷选择题（自动生成，勿手改）\n' +
  '   生成器：tools/extract-pastpaper-old.js\n' +
  '   来源：Cambridge IGCSE Accounting 0452 Paper 1（2014–2019），官方评分标准\n' +
  '   本文件被 .gitignore 排除，只存在于本机。\n' +
  '   题量：' + out.length + '    生成时间：' + new Date().toISOString().slice(0, 10) + '\n' +
  '   ============================================================ */\n' +
  'window.QUESTIONS = (window.QUESTIONS || []).concat([\n';
fs.writeFileSync(OUT, header + js + '\n]);\n', 'utf8');

const byCh = {};
out.forEach(q => { byCh[q.ch] = (byCh[q.ch] || 0) + 1; });
console.log('扫描试卷        ' + files.length);
console.log('可解析试卷      ' + papers);
console.log('原始小问        ' + raw);
console.log('去重后入层      ' + out.length);
console.log('章节分布        ' + Object.keys(byCh).sort((a, b) => a - b).map(k => k + ':' + byCh[k]).join(' '));
console.log('写入            ' + path.relative(ROOT, OUT));
