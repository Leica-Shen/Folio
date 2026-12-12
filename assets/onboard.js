/* ============================================================
   onboard.js — 初次启动：选学科 + 三屏上手教程
   ------------------------------------------------------------
   为什么单独做：原来的欢迎弹窗只是三行说明，学科藏在顶栏一个小按钮里，
   第一次打开的人不知道这里有两门课。现在第一屏就是「选功课」——
   两块大卡片，看得见章数、题量、内容范围；选完再走三步说明。

   只在首次打开时出现（desk.v1.<学科>.onboarded），设置里可以重看。
   键盘可用：← → 翻页，Enter 继续，Esc 跳过。
   ============================================================ */
(function () {
  'use strict';

  var U = window.U;
  var store = U.store;
  var cur = 0;                 // 0 选学科，1..3 教程页
  var picked = null;
  var root = null;

  function isEn() { return !!(window.I18N && window.I18N.isEn()); }
  function T(zh, en) { return isEn() ? en : zh; }

  /* 卡片上的数字：以 SUBJECT_META.stats 为准（展示用，不必与当前载入的题量一致） */
  function meta(id) { return (window.SUBJECT_META || {})[id] || {}; }
  function stat(id, key, dflt) {
    var s = meta(id).stats || {};
    return s[key] == null ? dflt : s[key];
  }

  var STEPS = [
    {
      icon: 'book',
      zh: ['先读懂，再动手', '每章先给一个生活情境，再从里面长出公式。分步演算把每一步为什么这么变都写出来——遮住答案自己写一遍，比看三遍有用。'],
      en: ['Understand first, then practise', 'Every chapter starts from a real situation and grows the formula out of it. Worked examples show why each step happens — cover the answer and write it yourself.']
    },
    {
      icon: 'target',
      zh: ['练错的题会自动回来', '做错的题进错题本，并按记忆曲线（4 小时 → 1 天 → 3 天 → 7 天 → 21 天）安排复习。答对一次往前进一格，答错回到第一格。'],
      en: ['Mistakes come back on their own', 'A wrong answer goes into the mistake book and returns on a forgetting curve (4h → 1d → 3d → 7d → 21d). Each correct answer moves it on; a wrong one sends it back.']
    },
    {
      icon: 'layers',
      zh: ['中英切换、主题、快捷键', '顶栏「中 / EN」整站换语言，英文模式不留中文；中文模式每块内容下面挂英文对照。⌘K 搜索，1–4 选选项，T/F 判断，Enter 下一题。'],
      en: ['Language, theme, shortcuts', 'The language button in the top bar switches the whole site; English mode leaves no Chinese, Chinese mode adds an English shadow under each block. ⌘K searches, 1–4 answers, T/F for true-false, Enter for next.']
    }
  ];

  function html() {
    var cards = (window.SUBJECT_ORDER || ['acct', 'math']).map(function (id) {
      var m = meta(id);
      var on = id === (picked || window.currentSubject);
      return '<button class="ob-card' + (on ? ' on' : '') + '" data-pick="' + id + '">' +
        '<span class="ob-card-top">' +
        '<span class="ob-card-ico">' + U.icon(id === 'math' ? 'calculator' : 'book') + '</span>' +
        '<span class="ob-card-code">' + U.esc(m.code || '') + '</span>' +
        '</span>' +
        '<span class="ob-card-name">' + U.esc(isEn() ? (m.nameEn || m.name) : m.name) + '</span>' +
        '<span class="ob-card-en">' + U.esc(m.nameEn || '') + '</span>' +
        '<span class="ob-card-meta">' +
        U.esc(stat(id, 'chapters', '—')) + T(' 章 · ', ' ch · ') +
        U.esc(stat(id, 'questions', '—')) + T(' 题 · ', ' q · ') +
        U.esc(stat(id, 'terms', '—')) + T(' 术语', ' terms') + '</span>' +
        '<span class="ob-card-note">' + U.esc(isEn() ? (m.kickerEnNote || m.kicker || '') : (m.kickerShort || m.kicker || '')) + '</span>' +
        '<span class="ob-card-tick">' + U.icon('check') + '</span>' +
        '</button>';
    }).join('');

    var stepHTML = STEPS.map(function (s, i) {
      var t = isEn() ? s.en : s.zh;
      return '<div class="ob-step" data-step="' + (i + 1) + '">' +
        '<div class="ob-step-ico">' + U.icon(s.icon) + '</div>' +
        '<div><h3>' + U.esc(t[0]) + '</h3><p>' + U.esc(t[1]) + '</p></div></div>';
    }).join('');

    return '<div class="ob-backdrop" id="obRoot">' +
      '<div class="ob-panel" role="dialog" aria-modal="true">' +
      '<div class="ob-head">' +
      '<div class="ob-brand">' +
        '<span class="ob-brand-ico">' + U.icon('book') + '</span>' +
        '<span class="ob-brand-name">' + T('Folio', 'Folio') + '</span>' +
        '<span class="ob-brand-sub">' + U.esc(T('剑桥 IGCSE 学习桌', 'Cambridge IGCSE study desk')) + '</span>' +
      '</div>' +
      '<button class="ob-skip" id="obSkip">' + T('跳过教程', 'Skip') + '</button>' +
      '</div>' +

      '<section class="ob-page" data-page="0">' +
      '<div class="ob-eyebrow">' + T('第一步 · 选一门功课', 'Step 1 · Pick a subject') + '</div>' +
      '<h2 class="ob-title">' + (function () {
        var n = (window.SUBJECT_ORDER || ['acct']).length;
        return T('Folio 上有 ' + n + ' 门课，先选一门。', 'There are ' + n + ' subjects on this desk — pick one to start.');
      })() + '</h2>' +
      '<p class="ob-sub">' + T('随时可以在顶栏切换，每门课的进度各自独立，不会串。', 'You can switch anytime from the top bar. Progress is kept separately for each subject.') + '</p>' +
      '<div class="ob-cards">' + cards + '</div>' +
      '</section>' +

      '<section class="ob-page" data-page="1" hidden>' +
      '<div class="ob-eyebrow">' + T('第二步 · 这张桌子怎么用', 'Step 2 · How this desk works') + '</div>' +
      '<h2 class="ob-title">' + T('三步就够。', 'Three things to know.') + '</h2>' +
      '<div class="ob-steps">' + stepHTML + '</div>' +
      '</section>' +

      '<div class="ob-foot">' +
      '<div class="ob-dots" id="obDots"></div>' +
      '<div class="ob-actions">' +
      '<button class="btn btn-ghost" id="obBack" hidden>' + T('上一步', 'Back') + '</button>' +
      '<button class="btn btn-primary" id="obNext">' + T('继续', 'Continue') + '</button>' +
      '</div></div>' +
      '</div></div>';
  }

  function paintDots() {
    var d = root.querySelector('#obDots');
    if (!d) return;
    d.innerHTML = [0, 1].map(function (i) {
      return '<span class="ob-dot' + (i === cur ? ' on' : '') + '"></span>';
    }).join('');
    root.querySelector('#obBack').hidden = cur === 0;
    root.querySelector('#obNext').textContent = cur === 0
      ? T('用这本书开始', 'Start with this subject')
      : T('开始学习', 'Start learning');
  }

  function showPage(n) {
    cur = n;
    root.querySelectorAll('.ob-page').forEach(function (p) {
      var on = Number(p.getAttribute('data-page')) === n;
      p.hidden = !on;
      p.classList.toggle('in', on);
    });
    paintDots();
  }

  function pick(id) {
    picked = id;
    root.querySelectorAll('.ob-card').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-pick') === id);
    });
  }

  function finish() {
    try { store.set('onboarded', 1); } catch (e) {}
    var target = picked || window.currentSubject;
    if (target !== window.currentSubject) {
      try { localStorage.setItem('desk.subject', target); } catch (e) {}
      var base = location.href.split('#')[0].split('?')[0];
      location.replace(base + '?sub=' + target);
      return;
    }
    root.classList.add('out');
    setTimeout(function () { if (root && root.parentNode) root.parentNode.removeChild(root); }, 320);
    if (window.App && window.App.render) window.App.render();
  }

  function bind() {
    root.addEventListener('click', function (e) {
      var card = e.target.closest('[data-pick]');
      if (card) { pick(card.getAttribute('data-pick')); return; }
      if (e.target.closest('#obNext')) {
        if (cur === 0) showPage(1); else finish();
        return;
      }
      if (e.target.closest('#obBack')) { showPage(Math.max(0, cur - 1)); return; }
      if (e.target.closest('#obSkip')) { finish(); }
    });
    document.addEventListener('keydown', function (e) {
      if (!root || !root.parentNode) return;
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        if (cur === 0) showPage(1); else finish();
      } else if (e.key === 'ArrowLeft') {
        showPage(Math.max(0, cur - 1));
      } else if (e.key === 'Escape') { finish(); }
    });
  }

  function open() {
    if (document.getElementById('obRoot')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = html();
    root = wrap.firstChild;
    document.body.appendChild(root);
    requestAnimationFrame(function () { root.classList.add('in'); });
    picked = window.currentSubject;
    showPage(0);
    bind();
  }

  window.Onboard = {
    open: open,
    maybe: function () {
      var done = false;
      try { done = !!store.get('onboarded', false); } catch (e) {}
      if (!done) setTimeout(open, 260);
    },
    reset: function () { try { store.del('onboarded'); } catch (e) {} open(); }
  };
})();
