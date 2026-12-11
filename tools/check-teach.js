#!/usr/bin/env node
/* ============================================================
   check-teach.js — 教学结构体检
   ------------------------------------------------------------
   把「这一章教得好不好」里可量化的部分量出来：
   · 结构：有没有引子、核心讲解、范例、自我解释、误区、方法固化、考场动作、收束
   · 深度：块数、范例数、表格数
   · 教学层：误区四段与自我解释是否齐备（data/teach/*）
   · 英文：教案是否逐块对齐

   用法：node tools/check-teach.js [acct|math|mech] [--verbose]
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const which = (process.argv[2] || '').toLowerCase();
const verbose = process.argv.includes('--verbose');

const SUBJECTS = {
  acct: { label: '会计 0452', dir: 'data', lessons: ['lessons-a', 'lessons-b', 'lessons-c', 'lessons-d'], en: ['lessons-en-a', 'lessons-en-b', 'lessons-en-c'], cur: 'curriculum', extra: 'lessons-extra-acct', teach: ['acct-1', 'acct-2', 'acct-3'] },
  math: { label: '数学 0580', dir: 'data/math', lessons: ['lessons'], en: ['lessons-en'], cur: 'curriculum', extra: ['lessons-extra-math', 'lessons-deep-math'], teach: ['math-1', 'math-2'] },
  mech: { label: '力学 9709/4', dir: 'data/mech', lessons: ['lessons'], en: ['lessons-en'], cur: 'curriculum', extra: ['lessons-extra-mech', 'lessons-deep-mech'], teach: ['mech'] }
};

/* 每章应有的结构（按教学中该出现的顺序，不强制相邻） */
const STRUCT = [
  { key: 'prose', name: '引子/讲解', need: 1 },
  { key: 'worked', name: '完整范例', need: 1 },
  { key: 'selfexplain', name: '自我解释', need: 1 },
  { key: 'misconception', name: '误区诊断', need: 1 },
  { key: 'steps', name: '方法步骤', need: 1 },
  { key: 'table', name: '对照/速查', need: 1 },
  { key: 'callout', name: '考场动作', need: 1 }
];

const sandbox = { console, window: {} };
sandbox.window = sandbox;
vm.createContext(sandbox);
function load(file) {
  const p = path.join(ROOT, file + '.js');
  if (!fs.existsSync(p)) return false;
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: p }); return true; }
  catch (e) { if (verbose) console.log('  ! ' + file + '：' + e.message.split('\n')[0]); return false; }
}

function audit(id) {
  const S = SUBJECTS[id];
  if (!S) return null;
  sandbox.window = sandbox; sandbox.LESSONS = []; sandbox.LESSONS_EN = {}; sandbox.TEACH = {}; sandbox.CURRICULUM = null;
  S.lessons.forEach(f => load(path.join(S.dir, f).replace(/\\/g, '/')));
  S.en.forEach(f => load(path.join(S.dir, f).replace(/\\/g, '/')));
  S.teach.forEach(f => load('data/teach/' + f));   // 教学层统一在 data/teach/
  load(path.join(S.dir, S.cur));
  [].concat(S.extra).forEach(f => load('data/' + f));

  const lessons = sandbox.LESSONS || [];
  const en = sandbox.LESSONS_EN || {};
  const teach = (sandbox.TEACH && sandbox.TEACH[id]) || {};
  const chapters = (sandbox.CURRICULUM && sandbox.CURRICULUM.chapters) || [];

  const extra = (sandbox.LESSONS_EXTRA && sandbox.LESSONS_EXTRA[id]) || {};
  const rows = lessons.map(l => {
    const add = (extra[l.no] && extra[l.no].blocks) || [];
    const types = l.blocks.map(b => b.t).concat(add.map(b => b.t));
    const t0 = teach[l.no] || {};
    const has = k => {
      if (k === 'misconception' && t0.mis) return true;   // 教学层注入
      if (k === 'selfexplain' && t0.self) return true;
      return types.indexOf(k) >= 0;
    };
    const t = teach[l.no] || {};
    const missing = STRUCT.filter(s => !has(s.key)).map(s => s.name);
    const enCh = en[l.no];
    const addEn = (extra[l.no] && extra[l.no].en && extra[l.no].en.blocks) || [];
    const aligned = !!(enCh && (enCh.blocks || []).length === l.blocks.length &&
      (!add.length || addEn.length === add.length));
    const teachOk = !!(t.mis && t.mis.think && t.mis.why && t.mis.breaks && t.mis.fix && t.self && t.self.ask) ||
                    (has('misconception') && has('selfexplain'));
    return {
      no: l.no, blocks: l.blocks.length + add.length, worked: types.filter(x => x === 'worked').length,
      tables: types.filter(x => x === 'table').length,
      missing: missing, aligned: aligned, teachOk: teachOk,
      score: (STRUCT.length - missing.length) * 10 + Math.min(l.blocks.length + add.length, 12)
    };
  });

  const total = rows.length;
  const full = rows.filter(r => r.missing.length === 0).length;
  const aligned = rows.filter(r => r.aligned).length;
  const taught = rows.filter(r => r.teachOk).length;
  const avgBlocks = (rows.reduce((s, r) => s + r.blocks, 0) / (total || 1)).toFixed(1);

  return { id, S, rows, chapters, total, full, aligned, taught, avgBlocks };
}

const ids = which && SUBJECTS[which] ? [which] : Object.keys(SUBJECTS);
let bad = 0;
ids.forEach(id => {
  const r = audit(id);
  if (!r) return;
  console.log('\n' + r.S.label);
  console.log('  章数            ' + r.total + (r.chapters.length && r.chapters.length !== r.total ? '（课程表 ' + r.chapters.length + ' 章）' : ''));
  console.log('  平均块数        ' + r.avgBlocks);
  console.log('  结构齐全        ' + r.full + '/' + r.total);
  console.log('  教学层齐备      ' + r.taught + '/' + r.total);
  console.log('  英文逐块对齐    ' + r.aligned + '/' + r.total);

  const gaps = r.rows.filter(x => x.missing.length || !x.teachOk || !x.aligned);
  bad += gaps.length;
  if (gaps.length && verbose) {
    console.log('  缺口明细：');
    gaps.slice(0, 40).forEach(g => {
      const bits = [];
      if (g.missing.length) bits.push('缺 ' + g.missing.join('、'));
      if (!g.teachOk) bits.push('无教学层');
      if (!g.aligned) bits.push('英文未对齐');
      console.log('    ch' + String(g.no).padStart(2) + '  ' + g.blocks + ' 块  ' + bits.join('；'));
    });
  }
});

console.log('\n合计缺口 ' + bad + ' 处' + (bad ? '（加 --verbose 看明细）' : ' ✓'));
process.exit(bad ? 1 : 0);
