#!/usr/bin/env node
/* ============================================================
   audit-questions.js — 单个题库文件的结构校验
   ------------------------------------------------------------
   给「并行出题」用：每个写题库的人／进程自己先跑一遍，别把结构错误
   留到合并时才发现。

   用法：node tools/audit-questions.js data/math/questions-alg1.js [...]
   退出码：有问题 → 1
   ============================================================ */
'use strict';
const path = require('path');
const fs = require('fs');

const files = process.argv.slice(2);
if (!files.length) { console.error('用法：node tools/audit-questions.js <file.js> [...]'); process.exit(2); }

global.window = global;
const ROOT = path.resolve(__dirname, '..');
require(path.join(ROOT, 'assets', 'util.js'));

const TYPES = ['mcq', 'tf', 'fill', 'numeric', 'journal', 'table', 'match', 'order', 'short'];
const problems = [];

files.forEach(f => {
  const p = path.resolve(f);
  if (!fs.existsSync(p)) { problems.push(f + ' · 文件不存在'); return; }
  const before = (window.QUESTIONS || []).length;
  try { require(p); } catch (e) { problems.push(f + ' · 语法错误：' + e.message); return; }
  const Q = (window.QUESTIONS || []).slice(before);
  if (!Q.length) problems.push(f + ' · 没有载入到题目');

  const seen = new Set();
  Q.forEach(q => {
    const tag = (q && q.id) || '?';
    if (!q.id) return problems.push(tag + ' · 缺 id');
    if (seen.has(q.id)) problems.push(tag + ' · id 重复');
    seen.add(q.id);
    if (!(q.ch >= 1)) return problems.push(tag + ' · 缺章号 ch');
    if (TYPES.indexOf(q.type) < 0) return problems.push(tag + ' · 未知题型 ' + q.type);
    if (!q.stem || q.stem.length < 6) problems.push(tag + ' · 题干过短');
    if (!q.explain || q.explain.length < 10) problems.push(tag + ' · 解析过短（要讲方法，不只给答案）');
    if (!q.en || !q.en.stem) problems.push(tag + ' · 缺英文对照 en.stem');
    if (q.en && !q.en.explain) problems.push(tag + ' · 缺英文解析 en.explain');

    if (q.type === 'numeric') {
      if (typeof q.answer !== 'number' || !isFinite(q.answer)) problems.push(tag + ' · numeric 的 answer 必须是数字');
    }
    if (q.type === 'mcq') {
      if (!Array.isArray(q.options) || q.options.length < 3 || q.options.length > 5) problems.push(tag + ' · mcq 需要 3–5 个选项');
      else {
        if (!(q.answer >= 0 && q.answer < q.options.length)) problems.push(tag + ' · mcq 答案下标越界');
        if (new Set(q.options.map(o => String(o).trim())).size !== q.options.length) problems.push(tag + ' · 选项有重复');
        if (q.en && Array.isArray(q.en.options) && q.en.options.length !== q.options.length) problems.push(tag + ' · 中英选项数不一致');
      }
    }
    if (q.type === 'tf' && typeof q.answer !== 'boolean') problems.push(tag + ' · tf 答案必须是 true/false');
    if (q.type === 'fill') {
      if (!Array.isArray(q.answers) || !q.answers.length) problems.push(tag + ' · fill 缺 answers');
      else if (q.stem.indexOf('{{1}}') < 0) problems.push(tag + ' · fill 题干里没有 {{1}} 占位');
    }
  });

  console.log(path.basename(f) + '  →  ' + Q.length + ' 题');
});

if (problems.length) {
  console.log('\n结构问题 ' + problems.length + ' 条：');
  problems.slice(0, 40).forEach(s => console.log('  ✗ ' + s));
  process.exit(1);
}
console.log('\n✓ 结构检查通过');
