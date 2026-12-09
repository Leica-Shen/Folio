#!/usr/bin/env node
/* ============================================================
   import-pastpaper.js — 把「授权材料」的纯文本转成题库文件
   ------------------------------------------------------------
   输出固定写入 data/questions-pastpaper.local.js（已被 .gitignore 排除，
   不会进入公开仓库）。

   用法：
     node tools/import-pastpaper.js 输入.txt
     node tools/import-pastpaper.js 输入.txt --out 自定义路径.js
     node tools/import-pastpaper.js 输入.txt --dry   只校验不写盘

   输入格式：题目之间用单独一行 --- 分隔；每个字段一行 Key: 值，
   值可以续行（直到下一個 Key 或分隔线）。

     id: 0452-2023-11-q14
     ch: 11
     type: mcq
     level: 3
     source: 0452/11 2023 Q14
     stem: 某设备成本 $24,000……
     A: 选项一
     B: 选项二
     C: 选项三
     D: 选项四
     answer: B
     explain: 解析文字……
     en_stem: English stem……
     en_explain: English explanation……
     ---

   支持的 type：mcq / tf / numeric / fill / journal / table / match / order / short
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DEFAULT_OUT = path.join(ROOT, 'data', 'questions-pastpaper.local.js');

const KEYS = new Set([
  'id', 'ch', 'type', 'level', 'source', 'paper', 'prefix', 'unit', 'tol',
  'stem', 'A', 'B', 'C', 'D', 'answer', 'explain', 'model', 'keywords',
  'answers', 'entries', 'accounts', 'pairs', 'items', 'head', 'rows',
  'en_stem', 'en_explain', 'en_A', 'en_B', 'en_C', 'en_D', 'en_options'
]);

function die(msg, line) {
  console.error('✗ ' + (line ? '第 ' + line + ' 行：' : '') + msg);
  process.exit(1);
}

/* ---------- 解析 ---------- */
function parse(raw) {
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const lines = text.split('\n');

  const blocks = [];
  let cur = [];
  lines.forEach((ln, i) => {
    if (/^\s*---\s*$/.test(ln)) {
      if (cur.length) { blocks.push({ lines: cur, at: i + 1 }); cur = []; }
      return;
    }
    cur.push({ text: ln, no: i + 1 });
  });
  if (cur.length) blocks.push({ lines: cur, at: lines.length });

  return blocks.map((b, bi) => {
    const fields = {};
    let key = null;
    for (const { text, no } of b.lines) {
      if (/^\s*$/.test(text)) continue;
      const m = text.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*:\s?(.*)$/);
      if (m && KEYS.has(m[1])) {
        key = m[1];
        if (fields[key] != null) die('字段重复：' + key, no);
        fields[key] = m[2].trim();
      } else if (key) {
        fields[key] += (fields[key] ? '\n' : '') + text.trim();
      } else {
        die('无法识别的行（不是 Key: 值）', no);
      }
    }
    return { fields, index: bi + 1 };
  });
}

/* ---------- 校验 ---------- */
function validate(blocks) {
  const errors = [];
  const seen = new Set();

  blocks.forEach(({ fields: f, index }) => {
    const tag = '第 ' + index + ' 题' + (f.id ? '（' + f.id + '）' : '');

    if (!f.id) errors.push(tag + '：缺少 id');
    else if (seen.has(f.id)) errors.push(tag + '：id 重复');
    else seen.add(f.id);

    const type = f.type || 'mcq';
    if (!['mcq', 'tf', 'numeric', 'fill', 'journal', 'table', 'match', 'order', 'short'].includes(type)) {
      errors.push(tag + '：未知题型 ' + type);
    }
    if (!f.ch || isNaN(parseInt(f.ch, 10))) errors.push(tag + '：ch 必须是数字');
    if (!f.stem) errors.push(tag + '：缺少 stem');
    if (!f.explain) errors.push(tag + '：缺少 explain');

    if (type === 'mcq') {
      if (!f.A || !f.B || !f.C || !f.D) errors.push(tag + '：mcq 需要 A/B/C/D 四项');
      const ans = (f.answer || '').trim().toUpperCase();
      if (!/^[ABCD]$/.test(ans)) errors.push(tag + '：answer 必须是 A/B/C/D');
    }
    if (type === 'tf') {
      const ans = (f.answer || '').trim().toLowerCase();
      if (!['true', 'false', '对', '错'].includes(ans)) errors.push(tag + '：tf 的 answer 必须是 true/false');
    }
    if (type === 'numeric') {
      const v = Number(String(f.answer || '').replace(/[$,\s]/g, ''));
      if (!isFinite(v)) errors.push(tag + '：numeric 的 answer 必须是数字');
    }
    if (type === 'journal') {
      const en = parseJSONField('entries', f.entries, tag, errors);
      if (!en) errors.push(tag + '：journal 需要 entries（JSON 数组）');
      else {
        const dr = sumSide(en, 'dr'), cr = sumSide(en, 'cr');
        if (Math.abs(dr - cr) > 0.001) errors.push(tag + '：分录不平 Dr=' + dr + ' Cr=' + cr);
        if (!en.length) errors.push(tag + '：entries 为空');
      }
    }
    if (type === 'table') {
      const rows = parseJSONField('rows', f.rows, tag, errors);
      if (!rows) errors.push(tag + '：table 需要 rows（JSON 数组）');
      else if (!rows.some(r => (r.cells || []).some(c => c.in != null))) {
        errors.push(tag + '：rows 里至少要有一个 {in: 数字} 的可填格');
      }
    }
    if (type === 'fill') {
      const n = (f.stem.match(/\{\{\d+\}\}/g) || []).length;
      const a = parseJSONField('answers', f.answers, tag, errors);
      if (!n) errors.push(tag + '：fill 的 stem 缺少 {{1}} 占位符');
      else if (!a || a.length !== n) errors.push(tag + '：answers 数量应与占位符一致（' + n + '）');
    }
    if (type === 'match') parseJSONField('pairs', f.pairs, tag, errors);
    if (type === 'order') parseJSONField('items', f.items, tag, errors);
  });

  return errors;
}

function parseJSONField(name, raw, tag, errors) {
  if (raw == null) return null;
  const t = String(raw).trim();
  if (!t) return null;
  if (t[0] !== '[' && t[0] !== '{') {
    errors.push(tag + '：' + name + ' 需写成 JSON（以 [ 或 { 开头）');
    return null;
  }
  try { return JSON.parse(t); }
  catch (e) { errors.push(tag + '：' + name + ' 不是合法 JSON（' + e.message + '）'); return null; }
}

function sumSide(entries, side) {
  if (!Array.isArray(entries)) return 0;
  return entries.reduce((a, e) => a + (e && e.s === side ? Number(e.v) || 0 : 0), 0);
}

/* ---------- 生成 ---------- */
function q(s) { return JSON.stringify(s == null ? '' : String(s)); }

function build(blocks, stamp) {
  const out = [];
  blocks.forEach(({ fields: f }) => {
    const type = f.type || 'mcq';
    const lines = [];
    lines.push('  {');
    lines.push('    id: ' + q(f.id) + ',');
    lines.push('    ch: ' + parseInt(f.ch, 10) + ',');
    lines.push('    type: ' + q(type) + ',');
    lines.push('    lang: ' + q(f.en_stem ? 'zh' : (f.lang || 'zh')) + ',');
    lines.push('    level: ' + parseInt(f.level || 2, 10) + ',');
    if (f.paper) lines.push('    paper: ' + q(f.paper) + ',');
    if (f.prefix) lines.push('    prefix: ' + q(f.prefix) + ',');
    if (f.unit) lines.push('    unit: ' + q(f.unit) + ',');
    if (f.tol) lines.push('    tol: ' + Number(f.tol) + ',');
    lines.push('    source: { kind: \'real\', ref: ' + q(f.source || '未标注') + ' },');
    lines.push('    stem: ' + q(f.stem) + ',');

    if (type === 'mcq') {
      lines.push('    options: [' + [f.A, f.B, f.C, f.D].map(q).join(', ') + '],');
      lines.push('    answer: ' + '\'ABCD\'.indexOf(' + q((f.answer || 'A').toUpperCase()) + '),');
    } else if (type === 'tf') {
      const a = (f.answer || '').toLowerCase();
      lines.push('    answer: ' + (a === 'true' || a === '对' ? 'true' : 'false') + ',');
    } else if (type === 'numeric') {
      lines.push('    answer: ' + Number(String(f.answer).replace(/[$,\s]/g, '')) + ',');
    } else {
      ['answers', 'entries', 'accounts', 'pairs', 'items', 'head', 'rows', 'model', 'keywords']
        .forEach(k => { if (f[k]) lines.push('    ' + k + ': ' + f[k].trim() + ','); });
      if (f.answer) lines.push('    answer: ' + q(f.answer) + ',');
    }

    lines.push('    explain: ' + q(f.explain) + ',');
    if (f.en_stem || f.en_explain) {
      const en = [];
      en.push('stem: ' + q(f.en_stem || ''));
      // 只有显式提供了英文选项才写入；否则留空，避免中英对照里出现两遍中文
      if (type === 'mcq' && (f.en_A || f.en_B || f.en_C || f.en_D)) {
        en.push('options: [' + [f.en_A || f.A, f.en_B || f.B, f.en_C || f.C, f.en_D || f.D].map(q).join(', ') + ']');
      }
      en.push('explain: ' + q(f.en_explain || ''));
      lines.push('    en: { ' + en.join(', ') + ' },');
    }
    lines.push('  }');
    out.push(lines.join('\n'));
  });

  return [
    '/* ============================================================',
    '   真题本地层（由 tools/import-pastpaper.js 生成）',
    '   生成时间：' + stamp,
    '   ⚠ 本文件被 .gitignore 排除，只存在于本机，不会进入公开仓库。',
    '   ============================================================ */',
    'window.QUESTIONS = (window.QUESTIONS || []).concat([',
    out.join(',\n'),
    ']);',
    ''
  ].join('\n');
}

/* ---------- 主流程 ---------- */
function main() {
  const args = process.argv.slice(2);
  const input = args.find(a => !a.startsWith('--'));
  const dry = args.includes('--dry');
  const outIdx = args.indexOf('--out');
  const outPath = outIdx >= 0 ? path.resolve(args[outIdx + 1]) : DEFAULT_OUT;

  if (!input) {
    console.error('用法：node tools/import-pastpaper.js 输入.txt [--out 路径] [--dry]');
    process.exit(2);
  }
  if (!fs.existsSync(input)) die('找不到输入文件：' + input);

  const blocks = parse(fs.readFileSync(input, 'utf8'));
  if (!blocks.length) die('没有解析到任何题目');

  const errors = validate(blocks);
  if (errors.length) {
    console.error('✗ 校验未通过，共 ' + errors.length + ' 处：');
    errors.forEach(e => console.error('  · ' + e));
    process.exit(1);
  }

  const js = build(blocks, new Date().toISOString().slice(0, 16).replace('T', ' '));

  // 语法自检：只解析不执行
  try { new Function(js); }
  catch (e) { die('生成的代码有语法错误：' + e.message); }

  if (dry) {
    console.log('✓ 校验通过（dry run，未写盘）');
    console.log('  题目数：' + blocks.length);
    return;
  }

  fs.writeFileSync(outPath, js, 'utf8');
  console.log('✓ 已写入 ' + path.relative(ROOT, outPath));
  console.log('  题目数：' + blocks.length);
  console.log('  覆盖章节：' + [...new Set(blocks.map(b => b.fields.ch))].sort((a, b) => a - b).join(', '));
  console.log('  刷新页面后可在题库中看到「真题」标记。');
}

main();
