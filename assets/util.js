/* ============================================================
   util.js — DOM, storage, formatting, router primitives
   ============================================================ */
(function (global) {
  'use strict';

  /* ---------- DOM ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* Minimal inline markup for authored content:
     **bold**  _italic-ish_  `code`  [[g001]] term reference
     Everything else is escaped first, so raw HTML in data is NOT interpreted. */
  function inline(src) {
    let s = esc(src);
    s = s.replace(/\[\[([a-z0-9_]+)(?:\|([^\]]+))?\]\]/gi, function (_, id, label) {
      return '<span class="term-ref" data-term="' + id + '">' + (label || id) + '</span>';
    });
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
    return s;
  }

  /* ---------- numbers ---------- */
  function num(n) {
    if (n == null || n === '' || isNaN(n)) return '';
    const v = Number(n);
    const neg = v < 0;
    const s = Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 2 });
    return (neg ? '(' + s + ')' : s);
  }
  function money(n, cur) {
    const c = cur == null ? '$' : cur;
    if (n == null || n === '' || isNaN(n)) return '';
    const v = Number(n);
    return (v < 0 ? '(' + c + Math.abs(v).toLocaleString('en-US') + ')' : c + v.toLocaleString('en-US'));
  }
  function pct(n, dp) {
    if (n == null || isNaN(n)) return '';
    return Number(n).toFixed(dp == null ? 1 : dp) + '%';
  }
  function round2(n) { return Math.round((Number(n) + Number.EPSILON) * 100) / 100; }

  /* ---------- storage ----------
     按学科隔离：desk.v1.<学科>.<键>。
     一门课读到一半去学另一门，进度不会串。
     旧版本用的是 acctstudio.v1.*，会计首次启动时自动搬过来。 */
  const LEGACY_PREFIX = 'acctstudio.v1.';
  const store = {
    prefix() {
      var sub = (window.currentSubject || 'acct');
      return 'desk.v1.' + sub + '.';
    },
    migrate() {
      if ((window.currentSubject || 'acct') !== 'acct') return;
      try {
        if (localStorage.getItem('desk.v1.acct.__migrated')) return;
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf(LEGACY_PREFIX) === 0 && k.indexOf('__migrated') < 0) {
            var nk = 'desk.v1.acct.' + k.slice(LEGACY_PREFIX.length);
            if (localStorage.getItem(nk) == null) localStorage.setItem(nk, localStorage.getItem(k));
          }
        }
        localStorage.setItem('desk.v1.acct.__migrated', '1');
      } catch (e) {}
    },
    get(k, dflt) {
      try {
        var raw = localStorage.getItem(this.prefix() + k);
        return raw == null ? dflt : JSON.parse(raw);
      } catch (e) { return dflt; }
    },
    set(k, v) {
      try { localStorage.setItem(this.prefix() + k, JSON.stringify(v)); return true; }
      catch (e) { return false; }
    },
    del(k) { try { localStorage.removeItem(this.prefix() + k); } catch (e) {} }
  };

  /* ---------- misc ---------- */
  function debounce(fn, ms) {
    let t;
    return function () {
      const args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms || 200);
    };
  }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function roundTo(n, step) { return Math.round(n / step) * step; }

  /* ---------- hash router ---------- */
  /* route format:  #/view/param?k=v&k2=v2  */
  function parseHash() {
    const raw = (location.hash || '#/home').replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const segs = pathPart.split('/').filter(Boolean);
    const query = {};
    if (queryPart) {
      queryPart.split('&').forEach(function (kv) {
        if (!kv) return;
        const i = kv.indexOf('=');
        const k = i < 0 ? kv : kv.slice(0, i);
        const v = i < 0 ? '' : kv.slice(i + 1);
        query[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' '));
      });
    }
    return { view: segs[0] || 'home', param: segs[1] || '', sub: segs[2] || '', query: query, segs: segs };
  }
  function go(hash, replace) {
    if (replace) {
      location.replace('#' + hash.replace(/^#/, ''));
    } else {
      location.hash = hash.replace(/^#/, '');
    }
  }
  function href(view, param, query) {
    let h = '#/' + view + (param ? '/' + param : '');
    if (query) {
      const qs = Object.keys(query).filter(function (k) { return query[k] != null && query[k] !== ''; })
        .map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(query[k]); });
      if (qs.length) h += '?' + qs.join('&');
    }
    return h;
  }

  /* ---------- toast ---------- */
  let toastHost = null;
  function toast(msg, icon) {
    if (!toastHost) {
      toastHost = document.createElement('div');
      toastHost.className = 'toasts';
      document.body.appendChild(toastHost);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = (icon === false ? '' : iconSvg(icon || 'check')) + '<span>' + esc(msg) + '</span>';
    toastHost.appendChild(t);
    setTimeout(function () {
      t.style.transition = 'opacity .3s, transform .3s';
      t.style.opacity = '0';
      t.style.transform = 'translateY(8px)';
      setTimeout(function () { t.remove(); }, 320);
    }, 2200);
  }

  /* 带撤销操作的提示条 */
  function toastAction(msg, label, onAction, ms) {
    if (!toastHost) {
      toastHost = document.createElement('div');
      toastHost.className = 'toasts';
      document.body.appendChild(toastHost);
    }
    const t = document.createElement('div');
    t.className = 'toast toast-act';
    t.innerHTML = '<span>' + esc(msg) + '</span>' +
      '<button class="toast-btn">' + esc(label) + '</button>';
    toastHost.appendChild(t);
    let done = false;
    function close() {
      if (done) return; done = true;
      t.style.transition = 'opacity .25s, transform .25s';
      t.style.opacity = '0';
      t.style.transform = 'translateY(8px)';
      setTimeout(function () { t.remove(); }, 260);
    }
    t.querySelector('.toast-btn').addEventListener('click', function () {
      if (done) return;
      onAction();
      close();
    });
    setTimeout(close, ms || 5200);
  }

  /* ---------- icons (stroke, feather-ish) ---------- */
  const ICONS = {
    home: 'M3 10.5 12 3l9 7.5V21H3z',
    book: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM20 18v3H6.5',
    cloud: 'M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 17.7 9.5 3.75 3.75 0 0 1 17.5 18z',
    layers: 'M12 3 3 8l9 5 9-5zM3 13l9 5 9-5',
    search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
    download: 'M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2',
    check: 'M4 12.5 9 17.5 20 6.5',
    x: 'M6 6l12 12M18 6 6 18',
    arrow: 'M5 12h14m0 0-6-6m6 6-6 6',
    chevron: 'M9 6l6 6-6 6',
    spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
    chart: 'M4 20V10m5 10V4m5 16v-7m5 7V8',
    cards: 'M3 8h13v11H3zM7 5h13v11',
    flag: 'M5 21V4h14l-3 5 3 5H5',
    sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2',
    moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z',
    menu: 'M3 6h18M3 12h18M3 18h18',
    plus: 'M12 5v14M5 12h14',
    trash: 'M4 7h16M9 7V4h6v3m-8 0 1 14h8l1-14',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-13v5l3.5 2',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-4v-5m0-3.5v.01',
    alert: 'M12 3 2 21h20zM12 10v5m0 3v.01',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z',
    pen: 'M4 20h4L20 8l-4-4L4 16z',
    pin: 'M9 3h6l-1 6 4 4H6l4-4zM12 13v8',
    grid: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
    refresh: 'M21 12a9 9 0 1 1-3-6.7M21 4v5h-5',
    table: 'M3 4h18v16H3zM3 10h18M9 4v16',
    scale: 'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
    calculator: 'M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 17h.01M12 17h.01M16 17h.01',
    compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm3.5-12.5-2 5-5 2 2-5z'
  };
  function iconSvg(name, cls) {
    const d = ICONS[name] || ICONS.info;
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="' + d + '"/></svg>';
  }

  /* ---------- CSV ---------- */
  function csvCell(v) {
    const s = String(v == null ? '' : v);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCSV(rows) {
    return rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
  }
  function download(filename, text, mime) {
    const blob = new Blob([text], { type: (mime || 'text/plain') + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1200);
  }

  global.U = {
    $: $, $$: $$, esc: esc, inline: inline,
    num: num, money: money, pct: pct, round2: round2,
    store: store, debounce: debounce, uid: uid, clamp: clamp,
    shuffle: shuffle, pick: pick, randInt: randInt, roundTo: roundTo,
    parseHash: parseHash, go: go, href: href,
    toast: toast, toastAction: toastAction, icon: iconSvg, ICONS: ICONS,
    toCSV: toCSV, download: download
  };
})(window);
