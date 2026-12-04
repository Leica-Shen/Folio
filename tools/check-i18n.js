/* 校验英文对照数据：命中、选项数量、覆盖率
   用法：node tools/check-i18n.js                                   */
global.window = global;
require('../assets/util.js');
const F = ['questions-a','questions-b','questions-c','questions-d','questions-en',
           'questions-en-2','questions-exam','questions-exam-2','questions-bi',
           'i18n-b1','i18n-en','i18n-b2','i18n-b3','i18n-b4','i18n-b5','i18n-exam','questions-x1','questions-x2','questions-x3','questions-x4','questions-x5','questions-x6'];
F.forEach(f => {
  try { require('../data/' + f + '.js'); }
  catch (e) { if (!/Cannot find module/.test(e.message)) { console.error('LOAD FAIL', f, e.message); process.exit(1); } }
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

console.log('题库总量        ', Q.length);
console.log('纯英题          ', Q.length - zhQs.length);
console.log('中英题          ', zhQs.length);
console.log('英文对照条目    ', ids.length, '（内联 ' + inline + '）');
console.log('未命中的 id     ', missing.length, missing.slice(0, 5));
console.log('选项数不一致    ', badOpts.length, badOpts.slice(0, 5));
console.log('中英题覆盖率    ', Math.round(zhCovered / zhQs.length * 100) + '%  (' + zhCovered + '/' + zhQs.length + ')');
console.log('全库覆盖率      ', Math.round(merged / Q.length * 100) + '%');
