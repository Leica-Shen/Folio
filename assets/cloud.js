/* ============================================================
   cloud.js — 术语词云（Canvas，螺旋排布 + 碰撞检测）
   ============================================================ */
(function () {
  'use strict';

  var U = window.U;
  var state = { lang: 'zh', sec: 'all' };
  var placed = [];
  var canvas, ctx, tip, dpr = 1;
  var LIMIT = 130;

  function terms() {
    var D = window.App.D;
    return D.terms.filter(function (t) {
      if (state.sec === 'all') return true;
      var ch = D.cur.byNo[t.ch];
      return ch && ch.sec === Number(state.sec);
    });
  }

  function font(size, weight) {
    return (weight || 600) + ' ' + size + 'px -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif';
  }

  function mix(gray, hex, k) {
    var h = hex.replace('#', '');
    var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var gr = dark ? 150 : 130;
    if (dark) { r = Math.min(255, r + 86); g = Math.min(255, g + 86); b = Math.min(255, b + 86); }
    var rr = Math.round(gr + (r - gr) * k);
    var gg = Math.round(gr + (g - gr) * k);
    var bb = Math.round(gr + (b - gr) * k);
    return 'rgba(' + rr + ',' + gg + ',' + bb + ',1)';
  }

  function overlaps(r) {
    for (var i = 0; i < placed.length; i++) {
      var p = placed[i];
      if (r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y) return true;
    }
    return false;
  }

  function draw() {
    if (!canvas) return;
    var D = window.App.D;
    var list = terms();
    var W = canvas.clientWidth || 1000;
    var H = Math.max(500, Math.round(W * 0.56));
    dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    var items = list.map(function (t) {
      return { t: t, label: state.lang === 'zh' ? t.zh : t.en, w: t.w || 5 };
    });
    items.sort(function (a, b) { return b.w - a.w || a.label.length - b.label.length; });
    items = items.slice(0, LIMIT);
    if (!items.length) return;

    var maxW = Math.max.apply(null, items.map(function (i) { return i.w; }));
    var minW = Math.min.apply(null, items.map(function (i) { return i.w; }));
    var span = Math.max(1, maxW - minW);
    var cap = Math.round(W / 10.5);
    items.forEach(function (i) { i.k = (i.w - minW) / span; });

    /* 自适应缩放：字号太大排不下时整体收缩，直到放下足够多的词 */
    var target = Math.min(items.length, 96);
    var best = [], scale = 1;
    for (var attempt = 0; attempt < 7; attempt++) {
      var base = (Math.min(W, H) / 23) * scale;
      var sized = items.map(function (i) {
        var s = U.clamp(Math.round(base * (0.72 + Math.pow(i.k, 0.78) * 2.25)), 12, cap);
        return { it: i, size: s };
      }).sort(function (a, b) { return b.size - a.size; });
      var res = pack(sized, W, H);
      if (res.length > best.length) best = res;
      if (res.length >= target) break;
      scale *= 0.86;
    }
    placed = best;

    var hues = window.App.SC.SEC_HUE;
    placed.forEach(function (p) {
      var sec = (D.cur.byNo[p.it.t.ch] || {}).sec || 1;
      var k = U.clamp((p.it.k - 0.15) / 0.7, 0, 1);
      ctx.font = font(p.size, p.size > 26 ? 700 : 600);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = mix(0.25, hues[sec] || '#555', Math.pow(k, 0.75));
      ctx.fillText(p.it.label, p.cx, p.cy);
    });

    var note = document.getElementById('cloudNote');
    if (note) note.textContent = '显示 ' + placed.length + ' / ' + list.length + ' 条（按考点权重排布，字号越大越核心）';
  }

  /* 螺旋排布 + 空间哈希碰撞检测
     原先对每个候选位置线性扫描已放置词（O(n²)），词多时会明显卡顿；
     改为按 32px 网格分桶，只比较相邻桶内的候选。 */
  var CELL = 32;

  function pack(sized, W, H) {
    var out = [];
    var grid = {};                       // "cx,cy" -> [索引...]
    var COLS = Math.ceil(W / CELL) + 1;
    var ROWS = Math.ceil(H / CELL) + 1;
    var cx = W / 2, cy = H / 2;
    var phases = [0, 2.1];

    function key(cx0, cy0) { return cx0 + ',' + cy0; }

    function register(idx) {
      var r = out[idx];
      var x0 = Math.max(0, Math.floor(r.x / CELL));
      var y0 = Math.max(0, Math.floor(r.y / CELL));
      var x1 = Math.min(COLS, Math.floor((r.x + r.w) / CELL));
      var y1 = Math.min(ROWS, Math.floor((r.y + r.h) / CELL));
      for (var gx = x0; gx <= x1; gx++) {
        for (var gy = y0; gy <= y1; gy++) {
          var k = key(gx, gy);
          (grid[k] || (grid[k] = [])).push(idx);
        }
      }
    }

    function collides(r) {
      var x0 = Math.max(0, Math.floor(r.x / CELL));
      var y0 = Math.max(0, Math.floor(r.y / CELL));
      var x1 = Math.min(COLS, Math.floor((r.x + r.w) / CELL));
      var y1 = Math.min(ROWS, Math.floor((r.y + r.h) / CELL));
      var seen = {};
      for (var gx = x0; gx <= x1; gx++) {
        for (var gy = y0; gy <= y1; gy++) {
          var bucket = grid[key(gx, gy)];
          if (!bucket) continue;
          for (var i = 0; i < bucket.length; i++) {
            var idx = bucket[i];
            if (seen[idx]) continue;
            seen[idx] = 1;
            var p = out[idx];
            if (r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y) return true;
          }
        }
      }
      return false;
    }

    sized.forEach(function (s) {
      var it = s.it, pad = 3;
      ctx.font = font(s.size);
      var tw = ctx.measureText(it.label).width;
      var th = s.size * 1.1;
      var steps = sized.length > 80 ? 1100 : 1800;
      var done = false;
      for (var pi = 0; pi < phases.length && !done; pi++) {
        var ph = phases[pi];
        for (var step = 0; step < steps && !done; step++) {
          var ang = ph + step * 0.41;
          var rad = 2.2 * Math.pow(step, 0.63);
          var x = cx + rad * Math.cos(ang) * 1.62 - tw / 2;
          var y = cy + rad * Math.sin(ang) * 0.96 - th / 2;
          if (x < 8 || y < 8 || x + tw > W - 8 || y + th > H - 8) continue;
          var r = { x: x - pad, y: y - pad, w: tw + pad * 2, h: th + pad * 2 };
          if (collides(r)) continue;
          out.push({ x: r.x, y: r.y, w: r.w, h: r.h, it: it, size: s.size, cx: x + tw / 2, cy: y + th / 2 });
          register(out.length - 1);
          done = true;
        }
      }
    });
    return out;
  }

  function hitAt(mx, my) {
    var best = null;
    placed.forEach(function (p) {
      if (mx >= p.x && mx <= p.x + p.w && my >= p.y && my <= p.y + p.h) best = p;
    });
    return best;
  }

  function mount() {
    canvas = document.getElementById('cloudCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    tip = document.getElementById('cloudTip');
    draw();

    canvas.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      var mx = e.clientX - rect.left, my = e.clientY - rect.top;
      var hit = hitAt(mx, my);
      if (hit) {
        tip.style.left = mx + 'px';
        tip.style.top = my + 'px';
        tip.textContent = state.lang === 'zh' ? hit.it.t.zh : hit.it.t.en;
        tip.classList.add('on');
        canvas.style.cursor = 'pointer';
      } else {
        tip.classList.remove('on');
        canvas.style.cursor = 'default';
      }
    });
    canvas.addEventListener('mouseleave', function () { if (tip) tip.classList.remove('on'); });
    canvas.addEventListener('click', function (e) {
      var rect = canvas.getBoundingClientRect();
      var hit = hitAt(e.clientX - rect.left, e.clientY - rect.top);
      if (hit) window.App.openTerm(hit.it.t.id);
    });

    var seg = document.getElementById('cloudLang');
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      state.lang = b.getAttribute('data-lang');
      Array.prototype.forEach.call(seg.children, function (x) { x.classList.toggle('on', x === b); });
      draw();
    });
    var secRow = document.getElementById('cloudSec');
    if (secRow) secRow.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cs]');
      if (!b) return;
      state.sec = b.getAttribute('data-cs');
      Array.prototype.forEach.call(secRow.children, function (x) { x.classList.toggle('on', x === b); });
      draw();
    });

    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt); rt = setTimeout(draw, 180);
    });
  }

  window.Cloud = { mount: mount, redraw: draw };
})();
