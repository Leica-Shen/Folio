/* ============================================================
   flash.js — 闪卡 + 间隔重复（Leitner 5 盒）
   ============================================================ */
(function () {
  'use strict';

  var U = window.U;
  var $ = U.$, esc = U.esc, icon = U.icon;
  var INTERVALS = [0, 1, 2, 4, 8];  // 天
  var cur = null;
  var flipped = false;

  function S() { return window.App.S; }
  function cards() { return S().cards || (S().cards = {}); }

  function dueList() {
    var D = window.App.D;
    var now = Date.now();
    var out = [];
    D.terms.forEach(function (t) {
      var c = cards()[t.id];
      if (!c) { out.push({ t: t, box: 1, due: 0, fresh: true }); return; }
      if (c.due <= now) out.push({ t: t, box: c.box || 1, due: c.due });
    });
    // prioritize: fresh by importance, due by box asc
    out.sort(function (a, b) {
      if (a.box !== b.box) return a.box - b.box;
      return (b.t.w || 5) - (a.t.w || 5);
    });
    return out;
  }

  function stats() {
    var c = cards(), now = Date.now();
    var learned = 0, due = 0, mature = 0;
    Object.keys(c).forEach(function (k) {
      learned++;
      if (c[k].due <= now) due++;
      if ((c[k].box || 1) >= 4) mature++;
    });
    return { learned: learned, due: due, mature: mature, total: window.App.D.terms.length };
  }

  function mount() {
    var host = $('#flashMount');
    if (!host) return;
    var st = stats();
    var list = dueList();

    var h = '<div class="grid grid-3 gap-10 mb-24">' +
      '<div class="stat"><div class="stat-num">' + st.learned + '</div><div class="stat-label">已开始复习</div></div>' +
      '<div class="stat"><div class="stat-num">' + st.due + '</div><div class="stat-label">现在待复习</div></div>' +
      '<div class="stat"><div class="stat-num">' + st.mature + '</div><div class="stat-label">已稳固（第 4 盒以上）</div></div>' +
      '</div>';

    if (!list.length) {
      h += '<div class="empty">' + icon('check') +
        '<div class="empty-title">今天的复习都做完了</div>' +
        '<div class="small muted">明天再来，或者去题库练几道计算题。</div>' +
        '<div class="mt-16"><a class="btn btn-ghost" href="#/practice">去练习</a></div></div>';
      host.innerHTML = h;
      return;
    }

    cur = list[0];
    var idx = list.length;

    h += '<div class="micro faint mb-12" style="text-align:center">剩余 ' + idx + ' 张 · 点击卡片翻面</div>';
    h += '<div class="flash" id="flashCard"><div class="flash-inner">' +
      '<div class="flash-face"><div class="flash-en">' + esc(cur.t.en) + '</div>' +
      '<div class="flash-zh">' + esc(cur.t.zh) + '</div>' +
      '<div class="flash-hint">点击翻开</div></div>' +
      '<div class="flash-face flash-back"><div class="flash-def">' + esc(cur.t.zhDef) + '</div>' +
      (cur.t.eg ? '<div class="flash-eg">' + esc(cur.t.eg) + '</div>' : '') +
      '<div class="flash-hint">' + esc(cur.t.enDef || '') + '</div></div>' +
      '</div></div>';

    h += '<div class="row gap-10 mt-24" style="justify-content:center" id="flashBtns">' +
      '<button class="btn btn-ghost" id="fForget">忘了 · 回第 1 盒</button>' +
      '<button class="btn btn-primary" id="fKnow" disabled>记得 · 进下一盒</button>' +
      '</div>';
    h += '<div class="micro faint mt-16" style="text-align:center">盒子越深，下次出现得越晚：1 天 → 2 天 → 4 天 → 8 天</div>';

    host.innerHTML = h;

    var card = $('#flashCard');
    card.addEventListener('click', function () {
      flipped = !flipped;
      card.classList.toggle('flipped', flipped);
      if (flipped) { var b = $('#fKnow'); if (b) b.disabled = false; }
    });
    $('#fForget').addEventListener('click', function () { grade(false); });
    $('#fKnow').addEventListener('click', function () { grade(true); });
  }

  function grade(known) {
    if (!cur) return;
    var c = cards()[cur.t.id] || { box: 1 };
    c.box = known ? Math.min(5, (c.box || 1) + 1) : 1;
    c.due = Date.now() + INTERVALS[c.box - 1] * 864e5;
    c.at = Date.now();
    cards()[cur.t.id] = c;
    window.App.save();
    flipped = false;
    mount();
  }

  window.Flash = { mount: mount, stats: stats };
})();
