#!/usr/bin/env node
/* ============================================================
   check-bilingual.js — 「处处有英文」覆盖率体检
   ------------------------------------------------------------
   教学口径是：中文模式中英对照，英文模式 100% 英文。
   所以每一类内容都必须有对应的英文版本。这个脚本把它们逐类点一遍，
   缺的按类报数，不猜、不糊。

   用法：node tools/check-bilingual.js [math]
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
/* 学科参数写成 math / --math 都认。
   旧实现只匹配裸词，文档里写的 --math 会被静默忽略、当成会计再跑一遍，
   于是「三科都过了」其实只查了会计。 */
const ARGS = process.argv.slice(2).map(a => a.replace(/^--?/, ''));
const SUB = ARGS.includes('mech') ? 'mech' : (ARGS.includes('math') ? 'math' : 'acct');
const D = SUB === 'acct' ? path.join(ROOT, 'data') : path.join(ROOT, 'data', SUB);

global.window = global;
require(path.join(ROOT, 'assets/util.js'));

const rows = [];
function row(name, have, total, note) {
  rows.push({ name, have, total, pct: total ? Math.round(have / total * 100) : 100, note: note || '' });
}
function pass(name, ok, note) {
  rows.push({ name, have: ok ? 1 : 0, total: 1, pct: ok ? 100 : 0, note: note || '' });
}

/* ---------- 会计 ---------- */
if (SUB === 'acct') {
  require(path.join(D, 'curriculum.js'));
  require(path.join(D, 'lessons-a.js')); require(path.join(D, 'lessons-b.js'));
  require(path.join(D, 'lessons-c.js')); require(path.join(D, 'lessons-d.js'));
  require(path.join(D, 'glossary-a.js')); require(path.join(D, 'glossary-b.js'));
  require(path.join(D, 'exampoints.js')); require(path.join(D, 'formulas.js'));
  ['lessons-en-a', 'lessons-en-b', 'lessons-en-c', 'lang-en', 'lang-en-b'].forEach(f => {
    const p = path.join(D, f + '.js'); if (fs.existsSync(p)) { try { require(p); } catch (e) { console.warn('跳过 ' + f + '：' + e.message.split('\n')[0]); } }
  });
  // 公式英文在 lang-en.js
  const ENX = window.I18N_EN || {};
  const L = window.LESSONS || [];
  const enL = window.LESSONS_EN || {};
  row('讲义（章）', L.filter(l => enL[l.no]).length, L.length, '每章要有英文 blocks');
  row('讲义块（对齐）', L.reduce((s, l) => s + (enL[l.no] && (enL[l.no].blocks || []).length === (l.blocks || []).length ? (l.blocks || []).length : 0), 0),
    L.reduce((s, l) => s + (l.blocks || []).length, 0), '英文块数与中文逐块对齐');
  const G = window.GLOSSARY || [];
  row('术语（定义）', G.filter(t => t.enDef).length, G.length, '');
  row('术语（例句/考试提示）', G.filter(t => (ENX.eg && ENX.eg[t.id]) || (ENX.exam && ENX.exam[t.id])).length, G.length, '英文例句与提示');
  const E = window.EXAMPTS || [];
  row('考点', E.filter(e => ENX.eps && ENX.eps[e.id]).length, E.length, '');
  const F = window.FORMULAS || [];
  const totalF = F.reduce((s, g) => s + (g.items || []).length, 0);
  const haveF = (ENX.formulas || []).reduce((s, g) => s + (g.items || []).length, 0);
  row('公式条目', haveF, totalF, '');
  const CH = (window.CURRICULUM.chapters || []);
  row('章节引子与目标', CH.filter(c => ENX.chapters && ENX.chapters[c.no]).length, CH.length, '');
}

/* ---------- 力学 ---------- */
if (SUB === 'mech') {
  ['curriculum', 'lessons', 'glossary', 'exampoints', 'formulas',
    'questions-1', 'questions-2', 'questions-3', 'questions-4', 'questions-en', 'lessons-en', 'lang-en', 'lang-en-b'
  ].forEach(f => {
    const p = path.join(D, f + '.js');
    if (!fs.existsSync(p)) return;
    try { require(p); } catch (e) { console.warn('跳过 ' + f + '（' + e.message.split('\n')[0] + '）'); }
  });
  const ENX = window.I18N_EN || {};
  const L = window.LESSONS || [];
  const enL = window.LESSONS_EN || {};
  row('讲义（章）', L.filter(l => enL[l.no]).length, L.length, '');
  row('讲义块（对齐）', L.reduce((s, l) => s + (enL[l.no] && (enL[l.no].blocks || []).length === (l.blocks || []).length ? (l.blocks || []).length : 0), 0),
    L.reduce((s, l) => s + (l.blocks || []).length, 0), '');
  const G = window.GLOSSARY || [];
  row('术语（定义）', G.filter(t => t.enDef).length, G.length, '');
  const E = window.EXAMPTS || [];
  row('考点', E.filter(e => ENX.eps && ENX.eps[e.id]).length, E.length, '');
  const F = window.FORMULAS || [];
  const totalF = F.reduce((s, g) => s + (g.items || []).length, 0);
  const haveF = (ENX.formulas || []).reduce((s, g) => s + (g.items || []).length, 0);
  row('公式条目', haveF, totalF, '');
  const CH = (window.CURRICULUM.chapters || []);
  row('章节引子与目标', CH.filter(c => ENX.chapters && ENX.chapters[c.no]).length, CH.length, '');
  const Q = window.QUESTIONS || [];
  row('题目（双语原题）', Q.filter(q => q.lang !== 'en' && q.en && q.en.stem).length, Q.filter(q => q.lang !== 'en').length, '');
  row('题目（纯英池）', Q.filter(q => q.lang === 'en').length, Q.filter(q => q.lang === 'en').length, '规模');
}

/* ---------- 数学 ---------- */
if (SUB === 'math') {
  ['curriculum', 'lessons', 'glossary', 'exampoints', 'formulas', 'questions-num',
    'questions-alg', 'questions-geo', 'questions-sta', 'questions-ext', 'questions-ext2', 'questions-en', 'lang-en'
  ].forEach(f => {
    const p = path.join(D, f + '.js');
    if (!fs.existsSync(p)) return;
    try { require(p); } catch (e) { console.warn('跳过 ' + f + '（' + e.message.split('\n')[0] + '）'); }
  });
  ['lessons-en', 'lang-en-b'].forEach(f => {
    const p = path.join(D, f + '.js'); if (fs.existsSync(p)) { try { require(p); } catch (e) {} }
  });

  const ENX = window.I18N_EN || {};
  const L = window.LESSONS || [];
  const enL = window.LESSONS_EN || {};
  row('讲义（章）', L.filter(l => enL[l.no]).length, L.length, '');
  row('讲义块（对齐）', L.reduce((s, l) => s + (enL[l.no] && (enL[l.no].blocks || []).length === (l.blocks || []).length ? (l.blocks || []).length : 0), 0),
    L.reduce((s, l) => s + (l.blocks || []).length, 0), '');
  const G = window.GLOSSARY || [];
  row('术语（定义）', G.filter(t => t.enDef).length, G.length, '');
  const E = window.EXAMPTS || [];
  row('考点', E.filter(e => ENX.eps && ENX.eps[e.id]).length, E.length, '');
  const F = window.FORMULAS || [];
  const totalF = F.reduce((s, g) => s + (g.items || []).length, 0);
  const haveF = (ENX.formulas || []).reduce((s, g) => s + (g.items || []).length, 0);
  row('公式条目', haveF, totalF, '');
  const CH = (window.CURRICULUM.chapters || []);
  row('章节引子与目标', CH.filter(c => ENX.chapters && ENX.chapters[c.no]).length, CH.length, '');
  const Q = window.QUESTIONS || [];
  row('题目（双语原题）', Q.filter(q => q.lang !== 'en' && q.en && q.en.stem).length, Q.filter(q => q.lang !== 'en').length, '');
  row('题目（纯英池）', Q.filter(q => q.lang === 'en').length, Q.filter(q => q.lang === 'en').length, '规模');
}

/* ---------- 输出 ---------- */
console.log('学科            ' + (SUB === 'math' ? '数学 0580' : SUB === 'mech' ? '力学 9709/4' : '会计 0452'));
console.log('');
const pad = (s, n) => { let w = 0; for (const c of String(s)) w += /[\u4e00-\u9fff]/.test(c) ? 2 : 1; return String(s) + ' '.repeat(Math.max(1, n - w)); };
rows.forEach(r => {
  const bar = '█'.repeat(Math.round(r.pct / 5)).padEnd(20, '·');
  console.log(pad(r.name, 22) + String(r.have).padStart(5) + ' / ' + String(r.total).padEnd(5) +
    ' ' + String(r.pct).padStart(3) + '%  ' + bar + (r.pct < 100 ? '  ← 待补' : ''));
});
const worst = rows.filter(r => r.pct < 100);
console.log('');
console.log(worst.length ? '未补齐：' + worst.map(r => r.name).join('、') : '✓ 各类内容均有英文');
