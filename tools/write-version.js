#!/usr/bin/env node
/* ============================================================
   write-version.js — 生成 version.json（含本版更新摘要）
   ------------------------------------------------------------
   把 assets/app.js 的 APP_VERSION 与 CHANGELOG.md 的对应小节
   合成 version.json：网页的「检查更新」与桌面壳都读它，
   所以用户点开更新提示时能看到「这次改了什么」。

   用法：node tools/write-version.js
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

const app = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8');
const version = (app.match(/APP_VERSION = '([0-9.]+)'/) || [])[1];
if (!version) { console.error('✗ 读不到 APP_VERSION'); process.exit(1); }

let notes = [];
const clPath = path.join(ROOT, 'CHANGELOG.md');
if (fs.existsSync(clPath)) {
  const md = fs.readFileSync(clPath, 'utf8');
  const re = new RegExp('^##\\s*' + version.replace(/\./g, '\\.') + '[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|\\Z)', 'm');
  const sec = md.match(re);
  if (sec) {
    notes = sec[1].split('\n')
      .map(l => l.trim())
      .filter(l => /^[-*]\s+/.test(l))
      .map(l => l.replace(/^[-*]\s+/, '').replace(/\*\*/g, '').slice(0, 160));
  }
}

const out = {
  version,
  app: 'Folio',
  repo: 'Leica-Shen/accounting-studio',
  built: new Date().toISOString().replace(/\.\d+Z$/, 'Z'),
  notes: notes.length ? notes : ['常规更新']
};
fs.writeFileSync(path.join(ROOT, 'version.json'), JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('✓ version.json → v' + version + '，' + out.notes.length + ' 条更新摘要');
out.notes.forEach((n, i) => console.log('  ' + (i + 1) + '. ' + n));
