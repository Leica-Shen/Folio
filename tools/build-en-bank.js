#!/usr/bin/env node
/* ============================================================
   build-en-bank.js — 由双语题自动派生「纯英题库」
   ------------------------------------------------------------
   题库里的双语题都带 en 字段（stem / options / explain）。
   纯英模式要一座独立的池子：同样的题，题干与选项全换成英文，
   id 加 -en 后缀，lang 标 'en'。

   用法：
     node tools/build-en-bank.js math      # → data/math/questions-en.js
     node tools/build-en-bank.js acct      # → data/questions-en-auto.js
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const which = (process.argv[2] || '').toLowerCase();
if (which !== 'math' && which !== 'acct' && which !== 'mech') {
  console.error('用法：node tools/build-en-bank.js math|acct|mech');
  process.exit(2);
}

global.window = global;
require(path.join(ROOT, 'assets/util.js'));

let files, out, label;
if (which === 'mech') {
  files = ['curriculum', 'questions-1', 'questions-2', 'questions-3', 'questions-4']
    .map(f => path.join(ROOT, 'data/mech', f + '.js'));
  out = path.join(ROOT, 'data/mech/questions-en.js');
  label = '力学 9709/4';
} else if (which === 'math') {
  files = ['curriculum', 'questions-num', 'questions-alg', 'questions-geo', 'questions-sta', 'questions-ext', 'questions-ext2']
    .map(f => path.join(ROOT, 'data/math', f + '.js'));
  out = path.join(ROOT, 'data/math/questions-en.js');
  label = '数学 0580';
} else {
  files = ['curriculum', 'questions-a', 'questions-b', 'questions-c', 'questions-d',
    'questions-bi', 'questions-x1', 'questions-x2', 'questions-x3', 'questions-x4',
    'questions-x5', 'questions-x6', 'questions-ig1', 'questions-ig2', 'questions-ig3',
    'questions-ig4', 'questions-ig5', 'questions-pastpaper-2026']
    .map(f => path.join(ROOT, 'data', f + '.js'));
  out = path.join(ROOT, 'data/questions-en-auto.js');
  label = '会计 0452';
}

if (which === 'acct') {
  /* 会计的英文有一部分放在 i18n-* 覆盖层里，不属于题目内联字段 */
  ['i18n-b1','i18n-en','i18n-b2','i18n-b3','i18n-b4','i18n-b5','i18n-exam'].forEach(f => {
    const p2 = path.join(ROOT, 'data', f + '.js');
    if (fs.existsSync(p2)) { try { require(p2); } catch (e) {} }
  });
}
files.forEach(f => { if (fs.existsSync(f)) { try { require(f); } catch (e) { console.warn('跳过 ' + path.basename(f) + '：' + e.message); } } });

/* 覆盖层合并：题目自己没写 en，但 i18n-* 里有译文，就算它有英文版 */
const TR = window.EN_TRANSLATIONS || {};
(window.QUESTIONS || []).forEach(q => {
  if (!q) return;
  if (!q.en && TR[q.id]) q.en = TR[q.id];
});

const Q = window.QUESTIONS || [];
const made = [];
Q.forEach(q => {
  if (!q || !q.en || !q.en.stem) return;
  if (q.lang === 'en') return;                       // 本来就是纯英题
  if (q.type !== 'mcq' && q.type !== 'numeric' && q.type !== 'tf' && q.type !== 'fill') return;
  if (q.type === 'mcq' && (!q.en.options || q.en.options.length !== q.options.length)) return;
  if (q.type === 'fill' && !q.en.answers) return;

  const item = {
    id: q.id + '-en',
    ch: q.ch,
    type: q.type,
    paper: q.paper || 'P1',
    level: q.level || 2,
    lang: 'en',
    source: q.source ? Object.assign({}, q.source, { ref: (q.source.ref || '') + ' · EN' }) : { kind: 'style', ref: 'bilingual → EN' },
    stem: q.en.stem,
    explain: q.en.explain || q.explain || ''
  };
  if (q.prefix) item.prefix = q.prefix;
  if (q.type === 'mcq') { item.options = q.en.options.slice(); item.answer = q.answer; }
  if (q.type === 'numeric') { item.answer = q.answer; if (q.tol != null) item.tol = q.tol; }
  if (q.type === 'tf') { item.answer = q.answer; }
  if (q.type === 'fill') { item.answers = q.en.answers; }
  made.push(item);
});

const js = made.map(q => '  ' + JSON.stringify(q)).join(',\n');
const body = '/* ============================================================\n' +
  '   questions-en.js — ' + label + ' 纯英题库（自动生成，勿手改）\n' +
  '   生成器：tools/build-en-bank.js\n' +
  '   来源：题库里带 en 字段的双语题，题干/选项/解析全部换成英文。\n' +
  '   题量：' + made.length + '    生成时间：' + new Date().toISOString().slice(0, 10) + '\n' +
  '   ============================================================ */\n' +
  'window.QUESTIONS = (window.QUESTIONS || []).concat([\n' + js + '\n]);\n';

fs.writeFileSync(out, body, 'utf8');
const byType = {};
made.forEach(q => { byType[q.type] = (byType[q.type] || 0) + 1; });
console.log('学科            ' + label);
console.log('双语题          ' + Q.filter(q => q.en && q.lang !== 'en').length);
console.log('生成纯英题      ' + made.length);
console.log('题型            ' + Object.keys(byType).sort().map(k => k + ':' + byType[k]).join(' '));
console.log('写入            ' + path.relative(ROOT, out));
