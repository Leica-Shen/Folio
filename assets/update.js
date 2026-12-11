/* ============================================================
   update.js — 版本检测与一键更新
   ------------------------------------------------------------
   两条通道：
   · 浏览器里打开（file:// 或静态托管）→ 只能「查」和「下载」：
     查到新版本就浮一条横幅，点按钮打开 GitHub 的发布页。
   · 装进桌面 App（Ledger.app，WKWebView 外壳）→ 外壳注册了
     window.webkit.messageHandlers.ledger，可以真的就地更新：
     下载新包 → 解包 → 替换 → 重载。网页这边只负责显示进度。

   设计上不联网也能用：整个检测是「按需」的，只在用户点
   「检查更新」时发一次请求；失败就安静地报告离线，不重试、不打扰。
   ============================================================ */
(function () {
  'use strict';

  var REPO = 'Leica-Shen/accounting-studio';
  var API = 'https://api.github.com/repos/' + REPO + '/releases/latest';
  var TAGS = 'https://api.github.com/repos/' + REPO + '/tags';
  /* 兜底源：仓库根目录的 version.json。
     GitHub API 每小时只给未认证请求 60 次，同 IP 很容易被打满
     （实测返回 403 rate limit）；raw.githubusercontent 不限流，
     且从 file:// 打开也能 fetch 到——这是「下载 zip 后仍能检测更新」的关键。 */
  var RAW_VER = 'https://raw.githubusercontent.com/' + REPO + '/main/version.json';
  var RELEASES = 'https://github.com/' + REPO + '/releases/latest';
  var RAW_VERSION = 'https://raw.githubusercontent.com/' + REPO + '/main/version.json';

  function current() {
    return (window.APP_VERSION || '0.0.0');
  }

  function parse(v) {
    return String(v || '').replace(/^v/i, '').split('.').map(function (n) { return parseInt(n, 10) || 0; });
  }

  function newer(remote, local) {
    var a = parse(remote), b = parse(local);
    for (var i = 0; i < 3; i++) {
      if ((a[i] || 0) > (b[i] || 0)) return true;
      if ((a[i] || 0) < (b[i] || 0)) return false;
    }
    return false;
  }

  function bridge() {
    var w = window.webkit;
    return (w && w.messageHandlers && w.messageHandlers.ledger) || null;
  }
  function inApp() { return !!bridge(); }

  function post(msg) {
    var b = bridge();
    if (b) { try { b.postMessage(msg); } catch (e) {} }
  }

  /* ---------------- 检测 ---------------- */
  function verNum(v) { return String(v || '').replace(/^v/i, ''); }

  /* 第三顺位：直接读仓库里的 version.json（不受 API 限流影响） */
  function fromRaw() {
    return fetch(RAW_VER + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || !j.version) throw new Error('no version');
        var tag = 'v' + verNum(j.version);
        return { tag: tag, notes: '', noteList: j.notes || [], asset: '',
          url: 'https://github.com/' + REPO + '/tree/' + tag };
      });
  }

  /* 优先读 Release；仓库只打了 tag、还没发 Release 时退回 /tags */
  function fetchMeta() {
    var h = { Accept: 'application/vnd.github+json' };
    return fetch(API, { headers: h, cache: 'no-store' }).then(function (r) {
      if (r.ok) {
        return r.json().then(function (j) {
          var asset = (j.assets || []).filter(function (a) { return /\.zip$/i.test(a.name); })[0];
          return { tag: j.tag_name || '', notes: (j.body || '').slice(0, 600),
            url: j.html_url || RELEASES, asset: asset ? asset.browser_download_url : '' };
        });
      }
      return fetch(TAGS, { headers: h, cache: 'no-store' }).then(function (r2) {
        if (!r2.ok) throw new Error('HTTP ' + r2.status);
        return r2.json().then(function (list) {
          var first = (list || [])[0];
          if (!first) throw new Error('no tags');
          return { tag: first.name, notes: '', url: 'https://github.com/' + REPO + '/tree/' + first.name, asset: '' };
        });
      });
    }).catch(function () {
      /* API 打满或断网时，走 raw 兜底 */
      return fromRaw();
    });
  }

  function check() {
    return fetchMeta()
      .then(function (j) {
        var tag = j.tag || '';
        return {
          ok: true, latest: tag.replace(/^v/i, ''), tag: tag,
          body: j.notes || '', noteList: j.noteList || [], url: j.url || RELEASES, asset: j.asset || '',
          newer: newer(tag, current()) || false     // 兜底源只有当前版本，对不上时不算更新
        };
      })
      .catch(function (e) {
        return { ok: false, error: String(e && e.message || e) };
      });
  }

  /* ---------------- 界面：横幅 ---------------- */
  function banner(html) {
    var el = document.getElementById('updateBar');
    if (!el) {
      el = document.createElement('div');
      el.id = 'updateBar';
      el.setAttribute('data-no-i18n', '1');
      el.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:9999;' +
        'display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;' +
        'background:var(--text,#1d1d1f);color:var(--bg,#fff);box-shadow:0 8px 28px rgba(0,0,0,.22);' +
        'font:500 13px/1.4 system-ui,-apple-system,sans-serif;max-width:min(92vw,560px)';
      document.body.appendChild(el);
    }
    el.innerHTML = html;
    return el;
  }

  function closeBanner() {
    var el = document.getElementById('updateBar');
    if (el) el.remove();
  }

  function offer(res) {
    if (!res.ok) {
      banner('<span>Update check failed (' + res.error + ')</span>' +
        '<button id="ubClose" style="background:transparent;border:0;color:inherit;opacity:.7;cursor:pointer">✕</button>');
      document.getElementById('ubClose').onclick = closeBanner;
      return;
    }
    if (!res.newer) {
      banner('<span>You are on the latest version · v' + current() + '</span>' +
        '<button id="ubClose" style="background:transparent;border:0;color:inherit;opacity:.7;cursor:pointer">✕</button>');
      document.getElementById('ubClose').onclick = closeBanner;
      return;
    }
    var action = inApp()
      ? '<button id="ubGo" style="border:0;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:600">Install v' + res.latest + '</button>'
      : '<a href="' + res.url + '" target="_blank" rel="noopener" style="color:inherit;font-weight:700">Download v' + res.latest + ' →</a>';

    /* 这次更新改了什么：有摘要就列出来，最多三条，其余交给「查看全部」 */
    var notes = (res.noteList && res.noteList.length) ? res.noteList
      : (res.body ? String(res.body).split(/\r?\n/).filter(function (l) { return l.trim(); }).slice(0, 6) : []);
    var list = notes.slice(0, 3).map(function (n) {
      return '<li>' + String(n).replace(/^[-*]\s*/, '') + '</li>';
    }).join('');
    var more = notes.length > 3 ? '<a href="' + res.url + '" target="_blank" rel="noopener" style="color:inherit;opacity:.75;font-size:12px">查看全部 ' + notes.length + ' 条 →</a>' : '';

    banner('<div style="display:flex;align-items:center;gap:12px">' +
      '<span>New version available · v' + res.latest + '</span>' + action +
      '<button id="ubClose" style="background:transparent;border:0;color:inherit;opacity:.7;cursor:pointer">✕</button></div>' +
      (list ? '<ul class="ub-notes">' + list + '</ul>' : '') + (more ? '<div style="margin-top:6px">' + more + '</div>' : ''));
    document.getElementById('ubClose').onclick = closeBanner;
    var go = document.getElementById('ubGo');
    if (go) go.onclick = function () {
      go.disabled = true; go.textContent = 'Downloading…';
      post({ action: 'install', tag: res.tag });
    };
  }

  /* ---------------- 供外壳回调 ---------------- */
  window.LedgerUpdate = {
    current: current,
    /* 设置里「检查更新」按钮用：立刻查一次并给出结论 */
    manual: function () {
      banner('<span>' + (window.I18N && window.I18N.isEn() ? 'Checking for updates…' : '正在检查更新…') + '</span>');
      return check().then(function (r) {
        offer(r);
        return r;
      });
    },
    check: function () { return check().then(function (r) { offer(r); return r; }); },
    /* 外壳解包完成时调用 */
    ready: function (v) { banner('<span>Updated to v' + v + ' — restarting…</span>'); },
    /* p 可能是「下载中」这样的文字，也可能是 0–100 的数字 */
    progress: function (p) {
      var txt = String(p == null ? '' : p);
      if (/^\d+$/.test(txt)) txt = txt + '%';
      banner('<span>Updating… ' + txt + '</span>');
    },
    failed: function (msg) { banner('<span>Update failed: ' + msg + '</span>'); }
  };

  /* 首屏静默检测：只在 15 秒后、且用户没有在答题时做一次，失败不打扰 */
  setTimeout(function () {
    if (location.hash.indexOf('#/practice') === 0) return;
    check().then(function (r) { if (r.ok && r.newer) offer(r); });
  }, 15000);
})();
