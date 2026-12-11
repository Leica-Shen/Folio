/* 校验英文对照数据：命中、选项数量、覆盖率
   用法：node tools/check-i18n.js
         node tools/check-i18n.js --local     # 连本地真题层一起核

   注：文件清单改为按目录自动发现。原先手写清单，每加一个题库文件就要
   记得同步改两处（index.html 与本脚本），漏改会导致该文件静默不校验。 */

'use strict';

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const WITH_LOCAL = process.argv.includes('--local');

global.window = global;
require(path.join(ROOT, 'assets', 'util.js'));

const qFiles = fs.readdirSync(DATA)
  .filter(f => /^questions-.*\.js$/.test(f))
  .filter(f => !/\.example\./.test(f))
  .filter(f => WITH_LOCAL || !/\.local\./.test(f))
  .sort();
const enFiles = fs.readdirSync(DATA).filter(f => /^i18n-.*\.js$/.test(f)).sort();

const failed = [];
[...qFiles, ...enFiles].forEach(f => {
  try { require(path.join(DATA, f)); }
  catch (e) { failed.push(f + ' → ' + e.message); }
});

const Q = window.QUESTIONS || [];
const T = window.EN_TRANSLATIONS || {};
const byId = {};
Q.forEach(q => { byId[q.id] = q; });

const ids = Object.keys(T);
const missing = ids.filter(id => !byId[id]);
const badOpts = [];
ids.forEach(id => {
  const q = byId[id]; if (!q) return;
  const en = T[id];
  if (Array.isArray(q.options) && q.options.length) {
    if (!Array.isArray(en.options) || en.options.length !== q.options.length) badOpts.push(id);
  }
  if (!en.stem) badOpts.push(id + '(no stem)');
});

const inline = Q.filter(q => q.en).length;
const merged = Q.filter(q => q.en || T[q.id]).length;
const zhQs = Q.filter(q => q.lang !== 'en');
const zhCovered = zhQs.filter(q => q.en || T[q.id]).length;

console.log('题库文件        ', qFiles.length, '个（含本地真题层：' + (WITH_LOCAL ? '是' : '否') + '）');
if (failed.length) console.log('载入失败        ', failed.length, failed.slice(0, 3));
console.log('题库总量        ', Q.length);
console.log('纯英题          ', Q.length - zhQs.length);
console.log('中英题          ', zhQs.length);
console.log('英文对照条目    ', ids.length, '（内联 ' + inline + '）');
console.log('未命中的 id     ', missing.length, missing.slice(0, 5));
console.log('选项数不一致    ', badOpts.length, badOpts.slice(0, 5));
console.log('中英题覆盖率    ', Math.round(zhCovered / zhQs.length * 100) + '%  (' + zhCovered + '/' + zhQs.length + ')');
console.log('全库覆盖率      ', Math.round(merged / (zhQs.length || 1) * 100) + '%（口径：中英题有英文对照的比例；纯英题不参与）');

if (failed.length || missing.length || badOpts.length) process.exit(1);
