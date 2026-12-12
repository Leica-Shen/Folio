/* ============================================================
   i18n.js — 全站语言切换
   ------------------------------------------------------------
   两层机制，各管一类文字：

   1) 数据层：内容对象（术语、讲义、考点、公式、章节）在切到 EN 时
      就地换成英文副本，原中文存进 __zh 备份；切回时原样还原。
      这样不必改动任何一个渲染函数。

   2) 文字层：界面本身的字符串仍然是中文字面量。切到 EN 后，
      MutationObserver 盯着 DOM，把文本节点与 placeholder/title/aria-label
      按词典逐条替换。词典之外一律不猜——查不出来的中文会被
      tools/check-en.js 抓出来，暴露而不是掩盖。

   开关存 localStorage，键 lang（'zh' | 'en'）。
   ============================================================ */
(function () {
  'use strict';

  var U = window.U;
  var store = U.store;

  var dict = Object.create(null);   // 中文原文 → 英文
  var pats = [];                    // [RegExp, 替换串]
  var SKIP = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function lang() { return store.get('lang', 'zh') === 'en' ? 'en' : 'zh'; }
  function isEn() { return lang() === 'en'; }

  /* ---------------- 词典 ---------------- */
  function loadDict() {
    if (window.I18N_DICT) {
      Object.keys(window.I18N_DICT).forEach(function (k) { dict[k] = window.I18N_DICT[k]; });
    }
    (window.I18N_PATS || []).forEach(function (p) { pats.push(p); });
  }

  function translate(s) {
    if (!s) return s;
    var key = s.trim();
    if (!key) return s;
    if (dict[key] != null) {
      // 保留原有首尾空白，避免行内排版被压扁
      return s.replace(key, dict[key]);
    }
    for (var i = 0; i < pats.length; i++) {
      if (pats[i][0].test(key)) return s.replace(key, key.replace(pats[i][0], pats[i][1]));
    }
    /* 拆段兜底：中文与全角标点常常连成一片（「计算（369 静态）」），
       整串查不到就按「最长已知词」贪心切开，逐块翻；有一段认不出就整串不动。 */
    var PUNCT = { '（': ' (', '）': ') ', '：': ': ', '，': ', ', '。': '. ', '、': ', ',
      '·': ' · ', '「': '“', '」': '”', '《': '“', '》': '”', '；': '; ', '？': '? ', '！': '! ' };
    var reCJK = /([\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]+)/;
    var parts = key.split(reCJK);
    var allKnown = false, changed = false;
    if (parts.length > 1) {
      allKnown = true;
      for (var j = 0; j < parts.length; j++) {
        if (j % 2 === 0) continue;                 // 非中文段原样
        var run = parts[j];
        var out = '', i2 = 0, guard = 0;
        while (i2 < run.length && guard++ < 60) {
          var rest = run.slice(i2), hitLen = 0, hitTxt = '';
          /* 先试最长的词典命中（最多 12 字） */
          for (var len = Math.min(12, rest.length); len >= 1; len--) {
            var head = rest.slice(0, len);
            if (dict[head] != null) { hitLen = len; hitTxt = dict[head]; break; }
          }
          if (!hitLen) {
            /* 再试数字模板 */
            for (var k2 = 0; k2 < pats.length; k2++) {
              var seg = pats[k2][0].exec(rest);
              if (seg && seg.index === 0 && seg[0].length) {
                hitLen = seg[0].length; hitTxt = seg[0].replace(pats[k2][0], pats[k2][1]); break;
              }
            }
          }
          if (!hitLen) {
            var ch1 = rest[0];
            if (PUNCT[ch1]) { hitLen = 1; hitTxt = PUNCT[ch1]; }
            else if (!/[\u4e00-\u9fff\uff00-\uffef\u3000-\u303f]/.test(ch1)) {
              hitLen = 1; hitTxt = ch1;            // 数字、字母、半角符号原样带走
            }
          }
          if (!hitLen) { allKnown = false; break; }
          out += hitTxt; i2 += hitLen;
        }
        if (!allKnown) break;
        if (out !== run) { parts[j] = out; changed = true; }
      }
    }
    if (allKnown && changed) return s.replace(key, parts.join('').replace(/\s+/g, ' ').trim());
    return s;
  }

  /* ---------------- 文字层：DOM 批量替换 ---------------- */
  function applyText(root) {
    if (!isEn() || !root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode;
        if (!p || SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest('[data-no-i18n]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n, hits = 0;
    while ((n = walker.nextNode())) {
      var out = translate(n.nodeValue);
      if (out !== n.nodeValue) {
        if (!origText.has(n)) origText.set(n, n.nodeValue);
        n.nodeValue = out;
        hits++;
      }
    }
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label],[alt]') : [];
    for (var i = 0; i < els.length; i++) {
      for (var a = 0; a < ATTRS.length; a++) {
        var v = els[i].getAttribute(ATTRS[a]);
        if (v && dict[v.trim()] != null) els[i].setAttribute(ATTRS[a], dict[v.trim()]);
      }
    }
    return hits;
  }

  /* 反向还原：翻译时把原文记在节点上，切回中文时逐节点放回去。
     这样即使某块区域没有被重绘（浮层、提示、用 JS 拼的临时节点），
     也不会停在英文里。 */
  var origText = new WeakMap();
  function restoreAll(root) {
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      if (origText.has(n)) { n.nodeValue = origText.get(n); origText.delete(n); }
    }
  }

  var observer = null;
  function watch() {
    if (observer) return;
    observer = new MutationObserver(function (muts) {
      if (!isEn()) return;
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData' && m.target && m.target.parentNode) {
          applyText(m.target.parentNode);
        } else if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var node = m.addedNodes[j];
            if (node.nodeType === 1) applyText(node);
            else if (node.nodeType === 3 && node.parentNode) applyText(node.parentNode);
          }
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* ---------------- 数据层：内容换成英文副本 ---------------- */
  var EN = function () { return window.I18N_EN || {}; };
  var backup = null;

  function snapshot() {
    if (backup) return;
    var L = window.LESSONS || [];
    var T = window.GLOSSARY || [];
    var E = window.EXAMPTS || [];
    var C = window.COMMANDWORDS || [];
    var F = window.FORMULAS || [];
    backup = {
      lessons: L.map(function (l) { return { blocks: l.blocks, lead: l.lead, summary: l.summary }; }),
      terms: T.map(function (t) { return { zh: t.zh, zhDef: t.zhDef, eg: t.eg, exam: t.exam }; }),
      eps: E.map(function (e) { return { title: e.title, body: e.body, trap: e.trap }; }),
      cw: C.map(function (c) { return { zh: c.zh, how: c.how, fail: c.fail, eg: c.eg }; }),
      formulas: F.map(function (g) { return { zh: g.zh, items: g.items }; }),
      chapters: (window.CURRICULUM.chapters || []).map(function (c) { return { zh: c.zh, hook: c.hook, objectives: c.objectives, secZh: c.secZh }; }),
      sections: (window.CURRICULUM.sections || []).map(function (s) { return { zh: s.zh, blurb: s.blurb }; })
    };
  }

  function toEn() {
    snapshot();
    var ENL = window.LESSONS_EN || {};
    var ENX = EN();
    var L = window.LESSONS || [];
    L.forEach(function (l, i) {
      var e = ENL[l.no] || ENL[i + 1];
      var hook = (ENX.chapters || {})[l.no] || {};
      if (e) {
        l.blocks = e.blocks || l.blocks;
        l.lead = e.lead || l.lead;
        l.summary = e.summary || l.summary;
      } else {
        /* 还没翻的章节：给一页英文占位，宁可薄，也不回落中文 */
        l.lead = hook.hook || '';
        l.summary = hook.objectives || [];
        l.blocks = [
          { t: 'prose', title: 'English edition in progress',
            body: 'The full English text of this chapter is being prepared. In the meantime everything else about it is already in English: the chapter aims above, the glossary terms, the question bank and the exam points.' },
          { t: 'terms' },
          { t: 'checkpoint' }
        ];
      }
    });
    (window.GLOSSARY || []).forEach(function (t) {
      t.zh = t.en;
      t.cat = (ENX.cats && ENX.cats[t.cat]) || t.cat;
      t.zhDef = t.enDef || '';
      t.eg = (ENX.eg && ENX.eg[t.id]) || '';
      t.exam = (ENX.exam && ENX.exam[t.id]) || '';
    });
    (window.EXAMPTS || []).forEach(function (e) {
      var x = (ENX.eps || {})[e.id];
      if (x) { e.title = x.title; e.body = x.body; e.trap = x.trap || ''; }
      else { e.title = 'Exam point ' + e.id.slice(3); e.body = ''; e.trap = ''; }
    });
    (window.COMMANDWORDS || []).forEach(function (c) {
      c.zh = c.en;
      // def 形如「English. 中文。」——EN 下只保留第一段英文
      if (c.def) c.def = String(c.def).split(/[\u4e00-\u9fff]/)[0].trim();
      var CWE = ENX.cwEg || (window.__BAGS && window.__BAGS.acct && window.__BAGS.acct.I18N_EN && window.__BAGS.acct.I18N_EN.cwEg) || null;
      if (c.eg && CWE && CWE[c.en]) c.eg = { q: c.eg.q, a: CWE[c.en] };
      c.how = (ENX.cw && ENX.cw[c.en] && ENX.cw[c.en].how) || '';
      c.fail = (ENX.cw && ENX.cw[c.en] && ENX.cw[c.en].fail) || '';
    });
    (window.FORMULAS || []).forEach(function (g, gi) {
      var x = (ENX.formulas || [])[gi];
      if (!x) {
        /* 这一组还没翻：保留公式符号（数学符号本身不是中文），标题与注解换成英文占位，
           不让中文漏进英文模式 */
        g.zh = 'Formula group ' + (gi + 1);
        g.items = (g.items || []).map(function (it) {
          return { name: 'Formula ' + (gi + 1), f: it.f, note: '' };
        });
        return;
      }
      g.zh = x.group || g.group;
      g.items = (g.items || []).map(function (it, ii) {
        var y = x.items && x.items[ii];
        return y ? { name: y.name, f: y.f, note: y.note } : it;
      });
    });
    var CH = window.CURRICULUM.chapters || [];
    CH.forEach(function (c) {
      c.zh = c.en;
      c.secZh = c.secEn;
      var x = (ENX.chapters || {})[c.no];
      if (x) { c.hook = x.hook || ''; c.objectives = x.objectives || []; }
      else { c.hook = ''; c.objectives = []; }
    });
    (window.CURRICULUM.sections || []).forEach(function (s) {
      s.zh = s.en;
      s.blurb = (ENX.sections && ENX.sections[s.no]) || '';
    });
  }

  function toZh() {
    if (!backup) return;
    var L = window.LESSONS || [];
    L.forEach(function (l, i) {
      var b = backup.lessons[i]; if (!b) return;
      l.blocks = b.blocks; l.lead = b.lead; l.summary = b.summary;
    });
    (window.GLOSSARY || []).forEach(function (t, i) {
      var b = backup.terms[i]; if (!b) return;
      t.zh = b.zh; t.zhDef = b.zhDef; t.eg = b.eg; t.exam = b.exam;
    });
    (window.EXAMPTS || []).forEach(function (e, i) {
      var b = backup.eps[i]; if (!b) return;
      e.title = b.title; e.body = b.body; e.trap = b.trap;
    });
    (window.COMMANDWORDS || []).forEach(function (c, i) {
      var b = backup.cw[i]; if (!b) return;
      c.zh = b.zh; c.how = b.how; c.fail = b.fail; c.eg = b.eg;
    });
    (window.FORMULAS || []).forEach(function (g, i) {
      var b = backup.formulas[i]; if (!b) return;
      g.zh = b.zh; g.items = b.items;
    });
    var CH = window.CURRICULUM.chapters || [];
    CH.forEach(function (c, i) {
      var b = backup.chapters[i]; if (!b) return;
      c.zh = b.zh; c.hook = b.hook; c.objectives = b.objectives; c.secZh = b.secZh;
    });
    (window.CURRICULUM.sections || []).forEach(function (s, i) {
      var b = backup.sections[i]; if (!b) return;
      s.zh = b.zh; s.blurb = b.blurb;
    });
  }

  /* ---------------- 切换 ---------------- */
  function set(l) {
    var next = l === 'en' ? 'en' : 'zh';
    store.set('lang', next);
    document.documentElement.setAttribute('lang', next === 'en' ? 'en' : 'zh-CN');
    if (next === 'en') toEn(); else { toZh(); restoreAll(document.body); }
    /* 切语言要把「壳」也重画：顶栏、侧栏是独立宿主，
       只 render() 视图会让侧边栏停在上一门语言里 */
    if (window.App && window.App.refreshShell) window.App.refreshShell();
    else if (window.App && window.App.render) window.App.render();
    if (next === 'zh') {
      /* 从英文切回来时，DOM 里还留着被替换过的英文节点；
         整壳重绘后会自然回到模板里的中文，这里再把面板清干净 */
      var ob = document.getElementById('subjectMenu');
      if (ob) ob.remove();
    }
    if (next === 'en') {
      // 首屏与切换瞬间的字符串一次性补完，其余交给 MutationObserver
      setTimeout(function () { applyText(document.body); paintSwitcher(); }, 0);
    }
    paintSwitcher();
  }

  function toggle() { set(isEn() ? 'zh' : 'en'); }

  /* ---------------- 顶栏开关 ---------------- */
  function paintSwitcher() {
    var host = document.querySelector('.topbar');
    if (!host) return;
    var b = host.querySelector('#langBtn');
    if (!b) {
      b = document.createElement('button');
      b.id = 'langBtn';
      b.className = 'icon-btn lang-switch';
      b.setAttribute('data-no-i18n', '1');
      b.style.width = 'auto';
      b.style.padding = '0 8px';
      b.style.font = '600 11px/1 var(--sans, system-ui)';
      b.style.letterSpacing = '.02em';
      b.addEventListener('click', toggle);
      var settings = host.querySelector('#settingsBtn');
      if (settings && settings.parentNode) settings.parentNode.insertBefore(b, settings);
      else host.appendChild(b);
    }
    b.textContent = isEn() ? 'EN' : '中';
    b.title = isEn() ? 'Switch to Chinese' : '切换到英文';
  }

  function boot() {
    loadDict();
    document.documentElement.setAttribute('lang', isEn() ? 'en' : 'zh-CN');
    if (isEn()) toEn();
    watch();
    applyText(document.body);
    paintSwitcher();
    // 每次渲染后重新补一次：render 会整体替换视图节点
    var origRender = window.App && window.App.render;
    if (origRender && !window.App.__i18nWrapped) {
      window.App.render = function () {
        var r = origRender.apply(this, arguments);
        applyText(document.body);
        paintSwitcher();
        return r;
      };
      window.App.__i18nWrapped = true;
    }
  }

  window.I18N = {
    boot: boot, set: set, toggle: toggle, lang: lang, isEn: isEn,
    paint: paintSwitcher,   /* 顶栏重绘后把「中/EN」按钮补回去 */
    apply: applyText, translate: translate,
    stats: function () {
      return { dict: Object.keys(dict).length, pats: pats.length };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
  else setTimeout(boot, 0);
})();
