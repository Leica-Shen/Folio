#!/usr/bin/env node
/* ============================================================
   check-en.js — 英文模式残留中文检查
   ------------------------------------------------------------
   把应用在无头 Chrome 里以英文模式跑起来，逐个路由抓取渲染后的
   文本节点，任何含中日韩字符的字符串都报出来（脚本/样式节点除外）。

   用法：
     node tools/check-en.js            # 只报数
     node tools/check-en.js --verbose  # 逐条列出残留
   退出码：有残留 → 1，干净 → 0（可直接挂 CI / 提交前）
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const VERBOSE = process.argv.includes('--verbose');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const SUB = process.argv.includes('--mech') ? 'mech' : (process.argv.includes('--math') ? 'math' : 'acct');
const ROUTES = SUB === 'mech'
  ? ['#/home', '#/learn', '#/lesson/1', '#/lesson/4', '#/lesson/7', '#/lesson/9',
     '#/glossary', '#/cloud', '#/export', '#/practice', '#/wrong',
     '#/methods', '#/reference', '#/exams', '#/review', '#/progress']
  : SUB === 'math'
  ? ['#/home', '#/learn', '#/lesson/1', '#/lesson/7', '#/lesson/15', '#/lesson/22',
     '#/glossary', '#/cloud', '#/export', '#/practice', '#/wrong',
     '#/methods', '#/reference', '#/exams', '#/review', '#/progress']
  : ['#/home', '#/learn', '#/lesson/1', '#/lesson/2', '#/lesson/5', '#/lesson/12',
     '#/lesson/20', '#/glossary', '#/cloud', '#/export', '#/practice', '#/wrong',
     '#/methods', '#/reference', '#/exams', '#/review', '#/progress'];

if (!fs.existsSync(CHROME)) {
  console.error('✗ 找不到 Chrome，无法做渲染态检查：' + CHROME);
  process.exit(2);
}

/* 皮肤也要查：书页皮肤的文案走另一套视图函数，默认皮肤查不到它 */
const SKIN = process.argv.includes('--book') ? 'book' : 'warm';

const probePage = path.join(ROOT, '_check-en.html');
const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
/* 语言与皮肤在启动时读入，所以必须在 <head> 里先写好，再让应用脚本跑 */
const prep = `<script>try{var K='desk.v1.'+${JSON.stringify(SUB)};
localStorage.setItem(K+'.lang', JSON.stringify('en'));
localStorage.setItem(K+'.skin', JSON.stringify(${JSON.stringify(SKIN)}));
localStorage.setItem(K+'.onboarded', 'true');}catch(e){}</script>`;
const inject = `
<div id="checkOut" style="display:none"></div>
<script>
(function(){
  var CJK=/[\\u4e00-\\u9fff\\u3000-\\u303f\\uff00-\\uffef]/;
  var routes=${JSON.stringify(ROUTES)};
  function collect(){
    var set={};
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null), n;
    while((n=w.nextNode())){
      var t=n.nodeValue.trim();
      if(!t||!CJK.test(t))continue;
      var p=n.parentNode;
      if(p&&/SCRIPT|STYLE/.test(p.nodeName))continue;
      set[t]=1;
    }
    document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(el){
      ['placeholder','title','aria-label'].forEach(function(a){
        var v=el.getAttribute(a);
        if(v&&CJK.test(v))set['@'+a+':'+v]=1;
      });
    });
    return Object.keys(set);
  }
  var all={}, i=0;
  function absorb(){ collect().forEach(function(s){all[s]=1;}); }
  /* 答题界面也要查：只走静态路由会漏掉「作答中」的文案 */
  function quizFlow(done){
    location.hash = '#/practice';
    setTimeout(function(){
      absorb();
      var start = document.getElementById('startQuiz');
      if (!start) return done();
      start.click();
      setTimeout(function(){
        absorb();
        var opt = document.querySelector('.opt');
        if (opt) { opt.click(); setTimeout(function(){ absorb(); done(); }, 700); }
        else done();
      }, 900);
    }, 700);
  }
  function step(){
    if(i>=routes.length){
      quizFlow(function(){
        document.getElementById('checkOut').textContent='ENLEFT'+JSON.stringify(Object.keys(all))+'END';
        document.title='DONE';
      });
      return;
    }
    location.hash=routes[i++];
    setTimeout(function(){
      absorb();
      setTimeout(step,280);
    },850);
  }
  setTimeout(step,1500);
})();
</script>`;

fs.writeFileSync(probePage, src.replace('<head>', '<head>' + prep).replace('</body>', inject + '</body>'), 'utf8');

let dom = '';
try {
  dom = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--virtual-time-budget=45000',
    '--dump-dom', 'file://' + probePage + '?sub=' + SUB], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
} finally {
  fs.unlinkSync(probePage);
}

if (SKIN === 'book' && dom.indexOf('skin-book.css') < 0) {
  console.error('✗ 书页皮肤没有生效，本次检查无效');
  process.exit(2);
}

const m = dom.match(/ENLEFT(\[.*?\])END/s);
if (!m) { console.error('✗ 没拿到检查结果（页面可能没跑起来）'); process.exit(2); }
const raw = m[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const left = JSON.parse(raw);

console.log('学科            ' + SUB);
console.log('皮肤            ' + SKIN);
console.log('检查路由        ' + ROUTES.length + ' 个');
console.log('英文模式残留    ' + left.length + ' 条');
if (left.length && VERBOSE) left.forEach(s => console.log('  ✗ ' + s));
if (!left.length) console.log('\n✓ 英文模式下没有中文残留');
process.exit(left.length ? 1 : 0);
