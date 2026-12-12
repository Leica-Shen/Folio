/* ============================================================
   motion.js — 交互与反馈层
   ------------------------------------------------------------
   只做三件事：
   1) 把点击、悬停、进入三种动作变成看得见的反馈；
   2) 给答题对错、连对、进度环补上动画；
   3) 按皮肤切换动效基调（calm / neon / bounce / type）。

   原则：只动 transform / opacity / filter；尊重「减弱动态效果」；
   任何元素找不到就静默跳过，绝不因为动效把功能弄坏。
   ============================================================ */
(function () {
  'use strict';

  var reduced = false;
  try {
    reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  var THEME = 'calm';

  function theme(id) {
    var skin = (window.skinById && window.skinById(id)) || { motion: 'calm' };
    THEME = skin.motion || 'calm';
    document.documentElement.setAttribute('data-motion', THEME);
    document.documentElement.setAttribute('data-skin', id || 'warm');
  }

  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts || false); }

  /* ---------------- 1. 点击涟漪 ---------------- */
  function ripple(el, x, y) {
    if (reduced) return;
    var r = el.getBoundingClientRect();
    var size = Math.max(r.width, r.height) * 2;
    var s = document.createElement('span');
    s.className = 'fx-ripple';
    s.style.width = s.style.height = size + 'px';
    s.style.left = (x - r.left - size / 2) + 'px';
    s.style.top = (y - r.top - size / 2) + 'px';
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.appendChild(s);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 620);
  }

  document.addEventListener('pointerdown', function (e) {
    var t = e.target.closest && e.target.closest('.btn, .pill-tab, .chapter-card, .path-ch, .opt, .seg button, .stat, .type-card');
    if (!t) return;
    ripple(t, e.clientX, e.clientY);
  }, true);

  /* ---------------- 2. 磁吸与按压 ---------------- */
  var magnet = null;
  document.addEventListener('pointermove', function (e) {
    if (reduced || THEME === 'type') return;
    var t = e.target.closest && e.target.closest('.btn-primary, .start-btn, #startQuiz, #welcomeStart');
    if (magnet && magnet !== t) { magnet.style.transform = ''; magnet = null; }
    if (!t) return;
    magnet = t;
    var r = t.getBoundingClientRect();
    var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    t.style.transform = 'translate(' + (dx * 4).toFixed(1) + 'px,' + (dy * 3).toFixed(1) + 'px) scale(1.015)';
  }, { passive: true });

  /* ---------------- 3. 卡片：跟随光标的高光 + 轻微倾斜 ---------------- */
  document.addEventListener('pointermove', function (e) {
    if (reduced) return;
    var card = e.target.closest && e.target.closest('.card, .chapter-card, .type-card, .path-sec, .stat');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    if (THEME === 'bounce') {
      var ax = (e.clientX - (r.left + r.width / 2)) / r.width;
      var ay = (e.clientY - (r.top + r.height / 2)) / r.height;
      card.style.transform = 'perspective(700px) rotateX(' + (-ay * 3.2).toFixed(2) + 'deg) rotateY(' + (ax * 3.2).toFixed(2) + 'deg)';
    }
  }, { passive: true });

  document.addEventListener('pointerleave', function (e) {
    var card = e.target.closest && e.target.closest('.card, .chapter-card, .type-card, .path-sec, .stat');
    if (card) card.style.transform = '';
  }, true);

  /* ---------------- 4. 进场：整页与列表错峰 ---------------- */
  function stagger(root) {
    if (!root) return;
    var kids = root.querySelectorAll('.view-in > *, .stack > *, .grid > *, .path-sec, .type-card, .chapter-card, .stat');
    Array.prototype.forEach.call(kids, function (el, i) {
      if (el.dataset.fxDone) return;
      el.dataset.fxDone = '1';
      el.classList.add('fx-in');
      el.style.animationDelay = Math.min(i * 28, 420) + 'ms';
    });
  }

  var mo = new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (!m.addedNodes || !m.addedNodes.length) continue;
      for (var j = 0; j < m.addedNodes.length; j++) {
        var n = m.addedNodes[j];
        if (n.nodeType !== 1) continue;
        if (n.classList && (n.classList.contains('view-in') || n.id === 'view')) {
          stagger(n.id === 'view' ? n.querySelector('.view-in') : n);
          pageIn(n);
        }
        /* 新出现的答题反馈：给它一次脉冲 */
        if (n.classList && (n.classList.contains('feedback') || n.classList.contains('q-body'))) pulseFeedback(n);
      }
    }
  });

  function pageIn(el) {
    if (reduced) return;
    el.classList.add('fx-page');
    setTimeout(function () { el.classList.remove('fx-page'); }, 520);
    /* 书页/终端：给页面加一道扫描 */
    if (THEME === 'type' || THEME === 'neon') {
      document.documentElement.classList.add('fx-scan');
      setTimeout(function () { document.documentElement.classList.remove('fx-scan'); }, 420);
    }
  }

  /* ---------------- 5. 答题反馈 ---------------- */
  function pulseFeedback(node) {
    if (reduced) return;
    var ok = node.querySelector && node.querySelector('.ok, [data-ok="1"]');
    var bad = node.classList.contains('bad') || (node.querySelector && node.querySelector('.bad'));
    var rect = node.getBoundingClientRect();
    if (bad) {
      node.classList.add('fx-shake');
      setTimeout(function () { node.classList.remove('fx-shake'); }, 460);
    } else if (ok) {
      node.classList.add('fx-pop');
      setTimeout(function () { node.classList.remove('fx-pop'); }, 420);
      burst(rect.left + rect.width / 2, rect.top + Math.min(rect.height / 2, 120), 14);
    }
  }

  /* DOM 粒子：不引第三方库 */
  function burst(x, y, n) {
    if (reduced) return;
    var wrap = document.createElement('div');
    wrap.className = 'fx-burst';
    wrap.style.left = x + 'px';
    wrap.style.top = y + 'px';
    var colors = ['#ff4d9d', '#4de1ff', '#ffd166', '#7ee787', '#c9a7ff'];
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i');
      var a = Math.random() * Math.PI * 2;
      var d = 26 + Math.random() * 54;
      p.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
      p.style.setProperty('--dy', (Math.sin(a) * d).toFixed(1) + 'px');
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 60).toFixed(0) + 'ms';
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 760);
  }

  /* 连对 3 题以上的大反馈 */
  var lastScore = 0;
  function maybeCelebrate() {
    var el = document.getElementById('liveScore');
    if (!el) return;
    var n = parseInt(String(el.textContent).replace(/[^0-9]/g, ''), 10) || 0;
    if (n >= 3 && n > lastScore) {
      var r = el.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 26);
    }
    lastScore = n;
  }

  /* ---------------- 6. 进度环：从 0 长出 ---------------- */
  function animateRings(root) {
    var rings = (root || document).querySelectorAll('.ring[data-ring]');
    Array.prototype.forEach.call(rings, function (el) {
      if (el.dataset.fxRing) return;
      el.dataset.fxRing = '1';
      var v = parseFloat(el.getAttribute('data-ring')) || 0;
      el.style.setProperty('--p', '0');
      requestAnimationFrame(function () {
        el.style.transition = 'none';
        void el.offsetWidth;
        el.style.transition = '';
        el.style.setProperty('--p', String(v));
      });
    });
  }

  /* ---------------- 7. 答题卡：选项按下即反馈 ---------------- */
  document.addEventListener('click', function (e) {
    var opt = e.target.closest && e.target.closest('.opt');
    if (opt && !opt.classList.contains('disabled')) {
      opt.classList.add('fx-tap');
      setTimeout(function () { opt.classList.remove('fx-tap'); }, 260);
    }
    /* 结算页：给分数一个跳动 */
    var sc = e.target.closest && e.target.closest('#nextQ, [data-next]');
    if (sc) maybeCelebrate();
  }, true);

  /* ---------------- 8. 启动 ---------------- */
  function boot() {
    /* 初次渲染 */
    var view = document.querySelector('.view-in');
    if (view) { stagger(view); pageIn(view); }
    animateRings(document);
    pulseFeedback(document);
    mo.observe(document.body, { childList: true, subtree: true });
    /* 主题切换时补一次 */
    on(document, 'skinchange', function () {
      animateRings(document);
      var v = document.querySelector('.view-in');
      if (v) { delete v.dataset.fxDone; Array.prototype.forEach.call(v.children, function (c) { c.dataset.fxDone = ''; }); stagger(v); }
    });
  }

  window.Motion = {
    theme: theme,
    stagger: stagger,
    burst: burst,
    rings: animateRings,
    pulse: pulseFeedback,
    ripple: ripple,
    celebrate: maybeCelebrate
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
