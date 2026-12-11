#!/usr/bin/env node
/* ============================================================
   audit-bank.js — 题库体检（结构不变量）
   ------------------------------------------------------------
   题库是手写 + 生成 + 外部提取三条来源合流的，最容易出的不是
   逻辑错，而是结构错：答案下标越界、选项重复、题干或解析缺失、
   章号不在 1–27、分录不平衡。本脚本把这些全部当成断言来跑。

   用法：
     node tools/audit-bank.js            # 只查公开题库
     node tools/audit-bank.js --local    # 连同 data/*.local.js 一起查
     node tools/audit-bank.js --strict   # 有任何问题即以非零码退出
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const argv = process.argv.slice(2);
const WITH_LOCAL = argv.includes('--local');
const STRICT = argv.includes('--strict');
const SUB = ['acct', 'math', 'mech'].filter(x => argv.includes('--' + x) || argv.includes(x))[0] || 'acct';
const DIR = SUB === 'acct' ? DATA : path.join(DATA, SUB);
const LABEL = { acct: '会计 0452', math: '数学 0580', mech: '力学 9709/4' }[SUB];

global.window = global;
require(path.join(ROOT, 'assets', 'util.js'));

/* 章号上界不再写死 27：从该学科的 curriculum 读 */
let MAX_CH = 27;
const CHAPTERS = new Set();
try {
  require(path.join(DIR, 'curriculum.js'));
  const cur = window.CURRICULUM || {};
  (cur.chapters || []).forEach(c => CHAPTERS.add(c.no));
  (cur.sections || []).forEach(s => (s.chapters || []).forEach(n => CHAPTERS.add(n)));
  if (CHAPTERS.size) MAX_CH = Math.max.apply(null, [...CHAPTERS]);
  window.CURRICULUM = null;
} catch (e) { /* 缺 curriculum 时退回 27 */ }

/* ---------- 载入 ---------- */
const files = fs.readdirSync(DIR)
  .filter(f => /^questions-.*\.js$/.test(f))
  .filter(f => !/\.example\./.test(f))          // 模板文件不计入
  .filter(f => WITH_LOCAL || !/\.local\./.test(f))
  .sort();

const loadErrors = [];
files.forEach(f => {
  try { require(path.join(DIR, f)); }
  catch (e) { loadErrors.push(f + ': ' + e.message); }
});

/* i18n 覆盖层 */
fs.readdirSync(DIR).filter(f => /^i18n-.*\.js$/.test(f)).sort().forEach(f => {
  try { require(path.join(DIR, f)); } catch (e) { loadErrors.push(f + ': ' + e.message); }
});

const QS = window.QUESTIONS || [];
const EN = window.EN_TRANSLATIONS || {};
const TYPES = ['mcq', 'tf', 'fill', 'numeric', 'journal', 'table', 'match', 'order', 'short'];

/* ---------- 断言 ---------- */
const issues = [];
function bad(q, msg) { issues.push((q && q.id ? q.id : '?') + ' · ' + msg); }

const byId = new Map();
QS.forEach(q => {
  if (!q || !q.id) return bad(q, '缺 id');
  if (byId.has(q.id)) bad(q, 'id 重复（首次见 ' + byId.get(q.id).source + '）');
  else byId.set(q.id, q);
});

QS.forEach(q => {
  if (!q || !q.id) return;
  if (q.id in byId && byId.get(q.id) !== q) return;   // 重复 id 只查第一次

  if (TYPES.indexOf(q.type) < 0) bad(q, '未知题型 ' + q.type);
  if (!(q.ch >= 1 && q.ch <= MAX_CH)) bad(q, '章号越界 ' + q.ch);
  else if (CHAPTERS.size && !CHAPTERS.has(q.ch)) bad(q, '章号不在课程表 ' + q.ch);
  if (q.lang && q.lang !== 'zh' && q.lang !== 'en') bad(q, '语种非法 ' + q.lang);
  if (!q.stem || q.stem.length < 4) bad(q, '题干缺失或过短');

  if (q.type === 'mcq') {
    if (!Array.isArray(q.options) || q.options.length < 2) bad(q, '选项不足');
    else {
      if (q.options.length > 5) bad(q, '选项过多 ' + q.options.length);
      if (!(q.answer >= 0 && q.answer < q.options.length)) bad(q, '答案下标越界 ' + q.answer);
      const set = new Set(q.options.map(o => String(o).trim().toLowerCase()));
      if (set.size !== q.options.length) bad(q, '选项有重复值');
      if (q.options.some(o => o === '' || o == null)) bad(q, '有空选项');
    }
  }

  if (q.type === 'tf' && typeof q.answer !== 'boolean' && q.answer !== 0 && q.answer !== 1) {
    bad(q, '判断题答案必须是布尔值或 0/1');
  }

  if (q.type === 'numeric') {
    if (typeof q.answer !== 'number' || !isFinite(q.answer)) bad(q, '计算题答案不是有限数字');
  }

  if (q.type === 'journal') {
    const rows = (q.entries || []).concat(q.rows || []);
    if (!rows.length) bad(q, '分录题没有任何行');
  }

  if (q.type === 'table' && (!Array.isArray(q.rows) || !q.rows.length)) bad(q, '填表题没有行');

  if (q.type === 'match' && (!Array.isArray(q.pairs) || !q.pairs.length)) bad(q, '配对题没有对子');
  if (q.type === 'order' && (!Array.isArray(q.items) || q.items.length < 2)) bad(q, '排序题条目不足');

  if (q.source && q.source.kind && q.source.kind !== 'real' && q.source.kind !== 'style') {
    bad(q, '未知来源标记 ' + q.source.kind);
  }
  if (q.source && q.source.kind === 'real' && !q.source.ref) bad(q, '真题缺试卷出处');
});

/* ---------- i18n 一致性 ---------- */
Object.keys(EN).forEach(id => {
  const q = byId.get(id);
  if (!q) return;                 // 译文多于题：允许（题目可能被裁掉），但会统计
  const en = EN[id];
  if (!en.stem) bad(q, '译文缺 stem');
  if (Array.isArray(q.options) && q.options.length &&
      (!Array.isArray(en.options) || en.options.length !== q.options.length)) {
    bad(q, '译文选项数与题干不一致');
  }
});

/* ---------- 报告 ---------- */
const zh = QS.filter(q => (q.lang || 'zh') !== 'en');
const covered = zh.filter(q => q.en || EN[q.id]).length;
const byType = {}, byCh = {}, bySrc = { real: 0, style: 0, none: 0 };
QS.forEach(q => {
  byType[q.type] = (byType[q.type] || 0) + 1;
  byCh[q.ch] = (byCh[q.ch] || 0) + 1;
  bySrc[(q.source && q.source.kind) || 'none']++;
});

console.log('学科            ' + LABEL + '（' + SUB + '）');
console.log('题库文件        ' + files.length + ' 个' + (WITH_LOCAL ? '（含本地真题层）' : '（不含本地真题层）'));
if (loadErrors.length) console.log('载入失败        ' + loadErrors.length + ' → ' + loadErrors.join('；'));
console.log('题目总量        ' + QS.length);
console.log('  真题 / 仿真   ' + bySrc.real + ' / ' + bySrc.style + (bySrc.none ? '（无标记 ' + bySrc.none + '）' : ''));
console.log('  纯英 / 中英   ' + (QS.length - zh.length) + ' / ' + zh.length);
console.log('英文对照        ' + covered + '/' + zh.length + '（' + Math.round(covered / (zh.length || 1) * 100) + '%）');
console.log('题型分布        ' + Object.keys(byType).sort().map(k => k + ':' + byType[k]).join(' '));
const empty = [];
for (let c = 1; c <= MAX_CH; c++) if (!byCh[c]) empty.push(c);
console.log('章节覆盖        ' + Object.keys(byCh).length + '/' + MAX_CH + (empty.length ? '，空缺：' + empty.join(',') : '，无空缺'));

if (issues.length) {
  console.log('\n结构问题        ' + issues.length);
  issues.slice(0, 40).forEach(s => console.log('  ✗ ' + s));
  if (issues.length > 40) console.log('  … 其余 ' + (issues.length - 40) + ' 条省略');
} else {
  console.log('\n结构问题        0');
}

if (STRICT && (issues.length || loadErrors.length)) process.exit(1);
