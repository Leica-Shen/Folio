#!/usr/bin/env node
/* 从 curriculum 的英文标题生成界面词典的章节/板块条目。
   用法：node tools/build-i18n-auto.js  → 重写 data/i18n-auto.js */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
global.window = global;
require(path.join(ROOT, 'assets/util.js'));
require(path.join(ROOT, 'data/curriculum.js'));

const out = {};
(window.CURRICULUM.chapters || []).forEach(c => {
  out['Ch' + c.no + ' · ' + c.zh] = 'Ch' + c.no + ' · ' + c.en;
  out[c.zh] = c.en;
});
(window.CURRICULUM.sections || []).forEach(s => {
  out['板块 ' + s.no + ' · ' + s.zh] = 'Section ' + s.no + ' · ' + s.en;
  out[s.zh] = s.en;
});

const body = '/* 自动生成，勿手改：node tools/build-i18n-auto.js */\n' +
  'window.__I18N_AUTO = ' + JSON.stringify(out, null, 2) + ';\n';
fs.writeFileSync(path.join(ROOT, 'data/i18n-auto.js'), body, 'utf8');
console.log('wrote data/i18n-auto.js — ' + Object.keys(out).length + ' entries');
