/* ============================================================
   app.js — 路由、视图、教学块渲染
   ============================================================ */
(function () {
  'use strict';

  var APP_VERSION = '3.13.2';
  window.APP_VERSION = APP_VERSION;
  var U = window.U;
  var $ = U.$, $$ = U.$$, esc = U.esc, inline = U.inline, num = U.num,
    store = U.store, toast = U.toast, icon = U.icon, go = U.go, href = U.href;

  /* ---------------- data index ---------------- */
  var D = {
    terms: window.GLOSSARY || [],
    lessons: window.LESSONS || [],
    qs: window.QUESTIONS || [],
    eps: window.EXAMPTS || [],
    gen: window.GENERATORS || {},
    cw: window.COMMANDWORDS || [],
    formulas: window.FORMULAS || [],
    cur: window.CURRICULUM
  };

  var termById = {}, lessonByNo = {}, qById = {}, epById = {};
  D.terms.forEach(function (t) { termById[t.id] = t; });
  D.lessons.forEach(function (l) { lessonByNo[l.no] = l; });
  var I18N = window.EN_TRANSLATIONS || {};
  D.qs.forEach(function (q) {
    if (!q.lang) q.lang = 'zh';
    if (I18N[q.id]) q.en = I18N[q.id];
    qById[q.id] = q;
  });
  D.eps.forEach(function (e) { epById[e.id] = e; });

  var CH = D.cur.chapters;
  var SEC = D.cur.sections;

  var SEC_HUE = { 1: '#3b6ea5', 2: '#4b7a5a', 3: '#8a6a3b', 4: '#7a4f6e', 5: '#2f6f7a', 6: '#6a5a8a', 7: '#7a6a4f' };

  /* ---------------- state ---------------- */
  var DEFAULT_STATE = {
    read: {}, stars: {}, cards: {}, wrong: {}, quiz: {}, check: {}, streak: { last: '', days: 0 }, daily: { date: '', count: 0, goal: 10 }
  };
  var S = Object.assign({}, DEFAULT_STATE, store.get('state', {}));
  if (!S.check) S.check = {};
  if (!S.daily) S.daily = { date: '', count: 0, goal: 10 };
  var saveWarned = false;
  function save() {
    if (!store.set('state', S) && !saveWarned) {
      saveWarned = true;
      toast('浏览器存储已满，学习记录可能无法保存', 'alert');
    }
  }

  function markRead(no) {
    if (!S.read[no]) {
      S.read[no] = { at: Date.now() };
      touchStreak();
      save();
      renderRail();
    }
  }
  function isRead(no) { return !!S.read[no]; }

  /* 本地日期（YYYY-MM-DD）。toISOString 取的是 UTC 日期，
     东八区用户在早上 8 点就会「换日」，连击与每日目标会错乱。 */
  function localDate(ms) {
    var d = ms == null ? new Date() : new Date(ms);
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }

  function touchStreak() {
    var today = localDate();
    if (S.streak.last === today) return;
    var y = localDate(Date.now() - 864e5);
    S.streak.days = S.streak.last === y ? (S.streak.days || 0) + 1 : 1;
    S.streak.last = today;
  }

  /* chapter quiz stats */
  /* 章节掌握度：自检 + 正确率 + 复盘三项达标才算「掌握」 */
  function masteryOf(no) {
    var read = isRead(no);
    var st = quizStat(no) || { rate: 0, total: 0 };
    var chk = S.check[no] || {};
    var checked = Object.keys(chk).filter(function (k) { return chk[k]; }).length;
    if (read && st.total >= 5 && st.rate >= 80 && checked >= 2) return { lv: 4, label: '掌握', cls: 'chip-ok' };
    if (read && st.total >= 3 && st.rate >= 70) return { lv: 3, label: '熟练', cls: 'chip-teal' };
    if (read) return { lv: 2, label: '已读', cls: 'chip-outline' };
    if (st.total > 0 || checked > 0) return { lv: 1, label: '在读', cls: 'chip-warn' };
    return null;
  }

  function quizStat(no) {
    var q = S.quiz[no];
    if (!q) return null;
    return { correct: q.correct || 0, total: q.total || 0, rate: q.total ? Math.round(q.correct / q.total * 100) : 0 };
  }
  function recordAnswer(no, ok) {
    var today = localDate();
    /* 做题也算「今天学过」：否则只刷题不读讲义的人连击永远是 0 */
    touchStreak();
    if (S.daily.date !== today) { S.daily = { date: today, count: 0, goal: S.daily.goal || 10 }; }
    S.daily.count++;
    var q = S.quiz[no] || (S.quiz[no] = { correct: 0, total: 0 });
    q.total++; if (ok) q.correct++;
    save();
  }

  function chapterProgress(no) {
    var r = isRead(no) ? 50 : 0;
    var st = quizStat(no);
    if (st && st.total > 0) r += 20 + Math.round(Math.min(1, st.rate / 80) * 30);
    return Math.min(100, r);
  }
  function overallProgress() {
    var s = 0;
    CH.forEach(function (c) { s += chapterProgress(c.no); });
    return Math.round(s / CH.length);
  }

  /* ============================================================
     Rich text
     ============================================================ */
  /* ---------- automatic term linking ----------
     在正文里把本章术语的首次出现变成可点击的术语锚点。
     做法：先在原文上算出互不重叠的匹配区间，再一次性重建字符串，
     用控制字符作标记，保证不会被 inline() 的 HTML 转义破坏。 */
  var LM_OPEN = '\u0001', LM_MID = '\u0003', LM_CLOSE = '\u0004';

  function isLatinWord(ch) { return /[A-Za-z0-9]/.test(ch || ''); }

  function findNeedles(text, nd, latin) {
    var out = [], from = 0, lower = text.toLowerCase(), nl = nd.toLowerCase();
    while (true) {
      var i = lower.indexOf(nl, from);
      if (i < 0) break;
      var ok = true;
      if (latin) {
        if (isLatinWord(text[i - 1]) || isLatinWord(text[i + nd.length])) ok = false;
      }
      if (ok) out.push(i);
      from = i + 1;
    }
    return out;
  }

  function buildTermMap(chNo) {
    var list = D.terms.filter(function (t) { return t.ch === chNo; })
      .sort(function (a, b) { return b.w - a.w; });
    var map = [];
    list.forEach(function (t) {
      if ((t.w || 0) < 6) return;
      var needles = [];
      if (t.zh && t.zh.length >= 2) needles.push({ t: t.zh, latin: false });
      if (t.en && t.en.length >= 4) needles.push({ t: t.en, latin: true });
      if (needles.length) map.push({ id: t.id, needles: needles });
    });
    return map;
  }

  function linkify(text, tm, budget, seen) {
    seen = seen || {};
    if (!tm || !tm.length || !text) return text;
    var cands = [];
    tm.forEach(function (e) {
      e.needles.forEach(function (nd) {
        findNeedles(text, nd.t, nd.latin).forEach(function (i) {
          cands.push({ s: i, e: i + nd.t.length, id: e.id, len: nd.t.length });
        });
      });
    });
    if (!cands.length) return text;
    cands.sort(function (a, b) { return b.len - a.len; });
    var picked = [], usedId = {}, used = 0;
    for (var i = 0; i < cands.length && used < budget; i++) {
      var c = cands[i];
      if (usedId[c.id] || seen[c.id]) continue;
      var clash = false;
      for (var j = 0; j < picked.length; j++) {
        if (c.s < picked[j].e && c.e > picked[j].s) { clash = true; break; }
      }
      if (clash) continue;
      picked.push(c); usedId[c.id] = 1; seen[c.id] = 1; used++;
    }
    if (!picked.length) return text;
    picked.sort(function (a, b) { return a.s - b.s; });
    var out = '', pos = 0;
    picked.forEach(function (r) {
      out += text.slice(pos, r.s) +
        LM_OPEN + r.id + LM_MID + text.slice(r.s, r.e) +
        LM_OPEN + '/' + r.id + LM_CLOSE;
      pos = r.e;
    });
    return out + text.slice(pos);
  }

  function unwrapLinks(html) {
    if (html.indexOf(LM_OPEN) < 0) return html;
    return html
      .replace(new RegExp(LM_OPEN + '/([a-z0-9_-]+)' + LM_CLOSE, 'g'),
        '</span>')
      .replace(new RegExp(LM_OPEN + '([a-z0-9_-]+)' + LM_MID, 'g'),
        '<span class="term-ref" data-term="$1">');
  }

  function rich(text, tm) {
    if (!text) return '';
    var blocks = String(text).split(/\n\n+/);
    var seenLinks = {};
    function one(raw, budget) {
      var cap = budget == null ? 1 : budget;
      return unwrapLinks(inline(tm ? linkify(raw, tm, cap, seenLinks) : raw));
    }
    return blocks.map(function (b) {
      var lines = b.split('\n').filter(function (l) { return l.trim() !== ''; });
      if (!lines.length) return '';
      var allOl = lines.every(function (l) { return /^\s*\d+[.)]\s/.test(l); });
      var allUl = lines.every(function (l) { return /^\s*[-•]\s/.test(l); });
      if (allOl && lines.length > 1) {
        return '<ol>' + lines.map(function (l) {
          return '<li>' + one(l.replace(/^\s*\d+[.)]\s*/, '')) + '</li>';
        }).join('') + '</ol>';
      }
      if (allUl) {
        return '<ul>' + lines.map(function (l) {
          return '<li>' + one(l.replace(/^\s*[-•]\s*/, '')) + '</li>';
        }).join('') + '</ul>';
      }
      return '<p>' + lines.map(function (l) { return one(l); }).join('<br>') + '</p>';
    }).join('');
  }

  /* ============================================================
     Block renderers
     ============================================================ */
  function bProse(b, tm) {
    return '<section class="blk">' +
      (b.title ? '<h3 class="blk-h">' + inline(b.title) + '</h3>' : '') +
      '<div class="prose">' + rich(b.body, tm) + '</div></section>';
  }

  function bCallout(b, tm) {
    var map = { analogy: 'bulb', pitfall: 'alert', exam: 'target', mnemonic: 'spark', tip: 'info' };
    return '<div class="callout ' + (b.variant || 'tip') + '">' +
      '<div class="callout-title">' + icon(map[b.variant] || 'info') + esc(b.title || '提示') + '</div>' +
      '<div class="callout-body">' + rich(b.body, tm) + '</div></div>';
  }

  function bSteps(b) {
    return '<section class="blk">' + (b.title ? '<h3 class="blk-h">' + inline(b.title) + '</h3>' : '') +
      '<ol class="steps">' + b.items.map(function (s) {
        return '<li>' + inline(s) + '</li>';
      }).join('') + '</ol></section>';
  }

  function bWorked(b, tm) {
    return '<div class="worked"><div class="worked-head">' + icon('pen') + '分步演算' +
      (b.title ? ' · ' + esc(b.title) : '') + '</div><div class="worked-body">' +
      rich(b.body, tm) +
      (b.steps && b.steps.length ? '<ol class="worked-steps">' + b.steps.map(function (s) {
        return '<li>' + inline(s) + '</li>';
      }).join('') + '</ol>' : '') +
      (b.answer ? '<div class="worked-answer">' + rich(b.answer, tm) + '</div>' : '') +
      '</div></div>';
  }

  function cellCls(c, ci, align) {
    var out = [];
    if (align && align[ci] === 'r') out.push('num');
    if (c && typeof c === 'object') {
      if (c.c) out.push(c.c);
      if (c.c === 'num') out.push('num');
    }
    return out.join(' ');
  }
  function cellVal(c) {
    if (c == null) return '';
    if (typeof c === 'object') return c.v == null ? '' : c.v;
    return c;
  }

  function bTable(b, tm) {
    var align = b.align || [];
    var head = (b.head || []).map(function (h, i) {
      return '<th' + (align[i] === 'r' ? ' class="num"' : '') + '>' + inline(h) + '</th>';
    }).join('');
    var body = (b.rows || []).map(function (r, ri) {
      var rc = (b.cls || [])[ri] || '';
      var isSec = rc === 'section' || (r[0] && typeof r[0] === 'object' && r[0].c === 'sec');
      if (isSec) {
        return '<tr class="section"><td colspan="' + (b.head || [1]).length + '">' + inline(cellVal(r[0])) + '</td></tr>';
      }
      return '<tr' + (rc ? ' class="' + rc + '"' : '') + '>' + r.map(function (c, ci) {
        var cl = cellCls(c, ci, align);
        return '<td' + (cl ? ' class="' + cl + '"' : '') + '>' + inline(cellVal(c)) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div class="tbl-block">' + (b.title ? '<div class="tbl-title">' + inline(b.title) + '</div>' : '') +
      '<div class="acct-wrap"><table class="acct"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></div>' +
      (b.notes ? '<div class="tbl-note">' + rich(b.notes, tm) + '</div>' : '') + '</div>';
  }

  function bLedger(b) {
    function side(s) {
      return '<div class="ledger-side"><div class="ledger-side-head"><span>' + esc(s.head) + '</span><span>金额</span></div>' +
        s.rows.map(function (r, i) {
          var last = i === s.rows.length - 1;
          return '<div class="ledger-row' + (last && /合计/.test(String(r[0])) ? ' total' : '') + '">' +
            '<span>' + inline(r[0]) + '</span><span class="amt">' + esc(r[1]) + '</span></div>';
        }).join('') + '</div>';
    }
    return '<div class="ledger"><div class="ledger-title"><span>' + esc(b.title || 'T 型账户') +
      '</span><span class="micro faint">借方 = 左 · 贷方 = 右</span></div>' +
      side(b.left) + side(b.right) + '</div>' +
      (b.foot ? '<div class="tbl-note">' + rich(b.foot) + '</div>' : '');
  }

  function bEquation(b) {
    if (b && b.formula) {
      return '<div class="equation"><div class="eq-side"><b>' + inline(b.formula) + '</b>' +
        (b.label ? '<span>' + esc(b.label) + '</span>' : '') + '</div></div>';
    }
    return '<div class="equation">' +
      '<div class="eq-side"><b>资产</b><span>Assets</span></div>' +
      '<div class="eq-op">=</div>' +
      '<div class="eq-side"><b>负债</b><span>Liabilities</span></div>' +
      '<div class="eq-op">+</div>' +
      '<div class="eq-side"><b>所有者权益</b><span>Owner’s equity</span></div>' +
      '</div>';
  }

  function bTerms(b) {
    var items = (b.ids || []).map(function (id) { return termById[id]; }).filter(Boolean);
    if (!items.length) return '';
    return '<div class="term-strip"><div class="term-strip-h">' + icon('book') + '本章关键术语</div>' +
      '<div class="term-strip-list">' + items.map(function (t) {
        return '<button class="term-chip" data-term="' + t.id + '">' +
          '<b>' + esc(t.en) + '</b><span>' + esc(t.zh) + '</span></button>';
      }).join('') + '</div></div>';
  }

  /* 自我解释：一个「为什么」问题，先想再点开（Chi 的 self-explanation） */
  function bSelfExplain(b, tm) {
    return '<div class="selfex"><div class="selfex-head">' + icon('tip') +
      '<span>' + (b.ask ? rich(b.ask) : '为什么这一步要这么做？') + '</span></div>' +
      '<details class="selfex-a"><summary>' + (isEnMode() ? 'Think first, then reveal' : '先自己想，再点开') + '</summary>' +
      '<div class="selfex-body">' + rich(b.answer || '', tm) + '</div></details></div>';
  }

  /* 误区诊断：学生常以为 → 为什么会这么想 → 在哪儿失效 → 正确图景 */
  function bMisconception(b, tm) {
    var rows = [
      [isEnMode() ? 'What students often think' : '学生常以为', b.think],
      [isEnMode() ? 'Why it feels right' : '为什么会这么想', b.why],
      [isEnMode() ? 'Where it breaks' : '它在哪儿失效', b.breaks],
      [isEnMode() ? 'The correct picture' : '正确的图景', b.fix]
    ].filter(function (r) { return r[1]; });
    return '<div class="miscon"><div class="miscon-head">' + icon('alert') +
      (b.title ? esc(b.title) : (isEnMode() ? 'A common misconception' : '一个常见误区')) + '</div>' +
      rows.map(function (r, i) {
        return '<div class="miscon-row m' + i + '"><span class="miscon-lab">' + r[0] + '</span>' +
          '<span class="miscon-txt">' + rich(r[1], tm) + '</span></div>';
      }).join('') + '</div>';
  }

  function bCheckpoint(b, tm) {
    return '<details class="checkpoint"><summary>' + icon('target') +
      '<span>' + rich(b.q) + '</span><i>点开看答案</i></summary>' +
      '<div class="cp-answer">' + rich(b.a, tm) + '</div></details>';
  }

  /* 教学层注入：把 TEACH[学科][章] 的「误区 + 自我解释」插到第一个 worked 之后。
     返回 {zh, en} 配对，这样原有的英文影子（eBlocks[i]）不会被我破坏。 */
  /* 补充块：LESSONS_EXTRA[章] 里的方法步骤 / 速查表 / 考场动作，
     追加在章末（在「要带走的东西」之前），中英各一份。 */
  function withExtra(no, pairs) {
    var subj = window.currentSubject;
    var all = (window.LESSONS_EXTRA && subj && window.LESSONS_EXTRA[subj]) || null;
    var ex = all && all[no];
    if (!ex || !ex.blocks) return pairs;
    var out = pairs.slice();
    ex.blocks.forEach(function (b, i) {
      out.push({ zh: b, en: (ex.en && ex.en.blocks && ex.en.blocks[i]) || null });
    });
    return out;
  }

  function withTeach(no, blocks, eBlocks) {
    var subj = window.currentSubject;
    var all = (window.TEACH && subj && window.TEACH[subj]) || null;
    var t = all && all[no];
    var pairs = blocks.map(function (b, i) {
      return { zh: b, en: (eBlocks && eBlocks[i]) || null };
    });
    if (!t) return pairs;

    var at = -1;
    for (var i = 0; i < blocks.length; i++) { if (blocks[i].t === 'worked') { at = i; break; } }
    if (at < 0) at = Math.max(0, blocks.length - 1);

    var en = t.en || {};
    var add = [];
    if (t.mis) add.push({
      zh: { t: 'misconception', title: t.mis.title, think: t.mis.think, why: t.mis.why, breaks: t.mis.breaks, fix: t.mis.fix },
      en: en.mis ? { t: 'misconception', title: en.mis.title, think: en.mis.think, why: en.mis.why, breaks: en.mis.breaks, fix: en.mis.fix } : null
    });
    if (t.self) add.push({
      zh: { t: 'selfexplain', ask: t.self.ask, answer: t.self.answer },
      en: en.self ? { t: 'selfexplain', ask: en.self.ask, answer: en.self.answer } : null
    });
    Array.prototype.splice.apply(pairs, [at + 1, 0].concat(add));
    return pairs;
  }

  function renderBlock(b, tm) {
    switch (b.t) {
      case 'prose': return bProse(b, tm);
      case 'callout': return bCallout(b, tm);
      case 'steps': return bSteps(b);
      case 'worked': return bWorked(b, tm);
      case 'table': return bTable(b, tm);
      case 'ledger': return bLedger(b);
      case 'equation': return bEquation(b);
      case 'terms': return bTerms(b);
      case 'checkpoint': return bCheckpoint(b, tm);
      case 'selfexplain': return bSelfExplain(b, tm);
      case 'misconception': return bMisconception(b, tm);
      default: return '';
    }
  }

  /* ============================================================
     书版式：扉页 / 目录 / 正文
     ============================================================ */
  function tocBlock() {
    var h = '<ul class="toc">';
    SEC.forEach(function (sec) {
      h += '<li class="toc-part"><div class="toc-part-head">' +
        '<span class="toc-part-no">' + (isEnMode() ? 'Part ' : '篇 ') + sec.no + '</span>' +
        '<span class="toc-part-title">' + esc(isEnMode() ? sec.en : sec.zh) + '</span>' +
        '<span class="toc-part-en">' + esc(isEnMode() ? sec.zh : sec.en) + '</span></div>';
      sec.chapters.forEach(function (n) {
        var c = D.cur.byNo[n];
        var st = quizStat(n);
        var meta = isRead(n) ? (isEnMode() ? 'read' : '已读')
          : (st ? st.rate + '%' : (c.minutes || 20) + (isEnMode() ? ' min' : ' 分钟'));
        h += '<a class="toc-row' + (isRead(n) ? ' done' : '') + '" href="' + href('lesson', String(n)) + '">' +
          '<span class="toc-no">' + String(n).padStart(2, '0') + '</span>' +
          '<span class="toc-title">' + esc(isEnMode() ? c.en : c.zh) + '</span>' +
          '<span class="toc-dots"></span>' +
          '<span class="toc-meta">' + meta + '</span></a>';
      });
      h += '</li>';
    });
    return h + '</ul>';
  }

  function bookHome() {
    var readCount = CH.filter(function (c) { return isRead(c.no); }).length;
    var next = CH.find(function (c) { return !isRead(c.no); }) || CH[CH.length - 1];
    /* 英文可用题量 = 纯英池 + 尚未派生、但自带 en 的双语题 */
    var enIds = {};
    D.qs.forEach(function (q) { if (q.lang === 'en') enIds[String(q.id).replace(/-en$/, '')] = 1; });
    var nEn = D.qs.filter(function (q) {
      if (q.lang === 'en') return true;
      return window.QuizLang && window.QuizLang.eligible(q) && !enIds[q.id];
    }).length;

    var h = '<div class="view-in book-front">' +
      '<div class="kicker">' + esc(SUBJ.kicker || '') + '</div>' +
      '<h1>' + esc(S_('title', 'titleEn')) + '<br><em>' + esc(S_('titleEm', 'titleEmEn')) + '</em></h1>' +
      '<p class="deck">' + esc(S_('deck', 'deckEn')) + '</p>' +
      '<div class="cta-row">' +
      '<a class="btn btn-primary btn-lg" href="' + href('lesson', String(next.no)) + '">' +
      (isEnMode()
        ? (readCount ? 'Continue with chapter ' + next.no : 'Start with chapter 1')
        : (readCount ? '继续读第 ' + next.no + ' 章' : '从第一章开始读')) + ' →</a>' +
      '<a class="btn btn-ghost btn-lg" href="' + href('learn') + '">' + (isEnMode() ? 'Contents' : '翻目录') + '</a>' +
      '</div>' +
      '<div class="byline"><span>' + (isEnMode() ? CH.length + ' chapters' : CH.length + ' 章') + '</span>' +
      '<span>' + D.terms.length + (isEnMode() ? ' terms' : ' 条术语') + '</span>' +
      '<span>' + D.qs.length + (isEnMode() ? ' questions' : ' 道题') + '</span>' +
      '<span>' + (isEnMode() ? 'English ' : '纯英 ') + nEn + '</span>' +
      '<span>' + readCount + ' / ' + CH.length + (isEnMode() ? ' read' : ' 已读') + '</span></div>' +

      '<hr class="book-rule">' +

      '<section class="book-section"><h2>' + esc(S_('aboutTitle', 'aboutTitleEn') || '这本书为什么长这样') + '</h2>' +
      (S_('about', 'aboutEn') || []).map(function (para) { return '<p>' + para + '</p>'; }).join('') +
      '</section>' +

      '<section class="book-section"><h2>' + (isEnMode() ? 'How to read it' : '怎么读') + '</h2>' +
      (S_('howTo', 'howToEn') || []).map(function (para) { return '<p>' + para + '</p>'; }).join('') +
      '</section>' +

      '<section class="book-section"><h2>目录</h2>' + tocBlock() + '</section>' +

      '<footer class="site-foot"><div><span>Folio</span><span class="dot">·</span>' +
      '<span>v' + APP_VERSION + '</span><span class="dot">·</span><span>离线可读</span>' +
      '<span class="dot">·</span><span>MIT</span></div>' +
      '<div class="micro faint mt-8">' + esc(S_('sourceNote', 'sourceNoteEn') || '') + '</div>' +
      '</footer></div>';
    return h;
  }

  function bookLearn() {
    return '<div class="view-in book-front">' +
      '<div class="kicker">目录</div>' +
      '<h1>' + (isEnMode() ? CH.length + ' chapters' : CH.length + ' 章') + '</h1>' +
      '<p class="deck">' + (isEnMode()
        ? SEC.length + ' parts, ' + CH.length + ' chapters. Every chapter shows its reading time; finished chapters dim.'
        : SEC.length + ' 个板块，' + CH.length + ' 章。每章都标了预计阅读时间；读过的会变淡。') + '</p>' +
      '<hr class="book-rule">' + tocBlock() +
      '<footer class="site-foot"><div><span>Folio</span><span class="dot">·</span>' +
      '<span>v' + APP_VERSION + '</span></div></footer></div>';
  }

  /* ============================================================
     Shell
     ============================================================ */
  var NAV = [
    { group: '学', items: [
      { view: 'home', label: '学习路径', icon: 'home' },
      { view: 'learn', label: '课程精讲', icon: 'book' }
    ] },
    { group: '词', items: [
      { view: 'glossary', label: '中英词库', icon: 'layers' },
      { view: 'cloud', label: '术语词云', icon: 'cloud' },
      { view: 'export', label: '导出词汇表', icon: 'download' }
    ] },
    { group: '练', items: [
      { view: 'practice', label: '题库练习', icon: 'target' },
      { view: 'wrong', label: '错题本', icon: 'alert' },
      { view: 'methods', label: '答题方法', icon: 'pen' },
      { view: 'reference', label: '公式速查', icon: 'calculator' },
      { view: 'exams', label: '考点地图', icon: 'flag' },
      { view: 'review', label: '闪卡复习', icon: 'cards' }
    ] },
    { group: '看', items: [
      { view: 'progress', label: '学习进度', icon: 'chart' }
    ] }
  ];

  var ACCENTS = [
    { id: 'green',    name: '墨绿', a: '#2E6B4F', d: '#7FC29E' },
    { id: 'clay',     name: '砖红', a: '#B4552F', d: '#E58C74' },
    { id: 'indigo',   name: '靛蓝', a: '#2F4B7C', d: '#8FAFE0' },
    { id: 'ochre',    name: '赭石', a: '#8A6316', d: '#D8B15C' },
    { id: 'graphite', name: '石墨', a: '#3A3A38', d: '#9A9A96' }
  ];

  /* ---------- 中英对照：中文模式下的英文影子 ---------- */
  function isEnMode() { return !!(window.I18N && window.I18N.isEn()); }
  function enChapter(no) { return (window.I18N_EN && window.I18N_EN.chapters || {})[no] || null; }
  function enLesson(no) { return (window.LESSONS_EN || {})[no] || null; }
  function enExamPoint(id) { return (window.I18N_EN && window.I18N_EN.eps || {})[id] || null; }
  function enEgOf(id) { return (window.I18N_EN && window.I18N_EN.eg || {})[id] || ''; }
  function enExamOf(id) { return (window.I18N_EN && window.I18N_EN.exam || {})[id] || ''; }
  function bi(zhHTML, enHTML) {
    if (isEnMode() || !enHTML) return zhHTML;
    return zhHTML + '<div class="bi-en">' + enHTML + '</div>';
  }

  function srcLabel(src) {
    if (!src) return '';
    var en = isEnMode();
    var head = src.kind === 'real' ? (en ? 'Real · ' : '真题 · ') : (en ? 'Practice · ' : '仿真 · ');
    var ref = src.ref || src.paper || '';
    /* 派生题的 ref 是中文说明，英文模式换成中性写法 */
    if (en && /[\u4e00-\u9fff]/.test(ref)) ref = ref.replace(/双语题英译/g, 'bilingual → EN');
    return head + ref;
  }

  /* 标志：摊开的书。tile 用前景色，书页用背景色，深浅色自动反转 */
  function logoSvg(size, cls) {
    var n = size || 24;
    return '<svg class="' + (cls || 'logo') + '" width="' + n + '" height="' + n + '" viewBox="0 0 32 32" ' +
      'role="img" aria-label="Folio">' +
      '<rect width="32" height="32" rx="9" fill="var(--text)"/>' +
      '<g stroke="var(--bg)" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
      '<path d="M15.4 10.4C12.7 9.2 10.2 9.2 7.6 10.6v11.6c2.6-1.4 5.1-1.4 7.8-.2z" stroke-width="1.9"/>' +
      '<path d="M16.6 10.4c2.7-1.2 5.2-1.2 7.8.2v11.6c-2.6-1.4-5.1-1.4-7.8-.2z" stroke-width="1.9"/>' +
      '<path d="M16 10.9v11.2" stroke-width="1.4" opacity="0.55"/>' +
      '</g></svg>';
  }

  /* 皮肤：warm（v1.8 默认）/ book（v2.0 书页） */
  function langMode() { return store.get('langMode', 'bi'); }
  function i18nCount() { return D.qs.filter(function (q) { return q.en; }).length; }
  function i18nCoverage() {
    var t = D.qs.length || 1;
    return Math.round(i18nCount() / t * 100);
  }

  /* 皮肤是「人」的偏好，不是「学科」的进度：存在全局键里，
     否则切一次学科就被打回默认（旧版正是如此）。 */
  /* 全局键统一用 JSON 编码，避免「写裸串、读 JSON」错位 */
  function skinGet() {
    try {
      var raw = localStorage.getItem('desk.skin');
      if (raw == null) return null;
      try { return JSON.parse(raw); } catch (e) { return raw; }
    } catch (e) { return null; }
  }
  function skinSet(v) {
    try { localStorage.setItem('desk.skin', JSON.stringify(v)); } catch (e) {}
  }
  function skinId() {
    var want = skinGet();
    if (!want) {
      /* 老用户：把当前学科记下的皮肤迁移成全局值 */
      want = store.get('skin', 'warm');
      skinSet(want);
    }
    return (window.skinById && window.skinById(want).id) || 'warm';
  }
  function skinMeta() { return (window.skinById && window.skinById(skinId())) || { id: 'warm', css: 'assets/skin-warm.css' }; }

  function applySkin() {
    var meta = skinMeta();
    var id = meta.id;
    /* 一套皮 = 一个 link；切换只改 href，不叠样式 */
    var link = document.getElementById('skinTheme');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.id = 'skinTheme';
      document.head.appendChild(link);
    }
    if (link.getAttribute('href') !== meta.css) link.setAttribute('href', meta.css);
    link.disabled = false;
    document.documentElement.setAttribute('data-skin', id);
    /* 经典两套仍允许自定义强调色；新三套的颜色由皮肤自己定 */
    if (id === 'warm' || id === 'book') applyAccent();
    else {
      var root = document.documentElement;
      ['--accent', '--accent-hover', '--accent-press', '--accent-soft', '--accent-line'].forEach(function (k) {
        root.style.removeProperty(k);
      });
    }
    if (window.Motion) window.Motion.theme(id);
    /* 新三套皮肤自己决定明暗，顶栏的深浅切换对它们没有意义，直接隐藏 */
    var tb = document.getElementById('themeBtn');
    if (tb) tb.style.display = (id === 'warm' || id === 'book') ? '' : 'none';
    document.dispatchEvent(new CustomEvent('skinchange', { detail: id }));
  }

  function applySkinViews() {
    var book = skinId() === 'book';
    VIEWS.home = book ? bookHome : origHome;
    VIEWS.learn = book ? bookLearn : origLearn;
  }

  var SUBJ = window.SUBJECT || { name: '会计', code: '0452' };
  function S_(zhKey, enKey) {
    if (isEnMode() && SUBJ[enKey]) return SUBJ[enKey];
    return SUBJ[zhKey] || '';
  }
  function brandName() { return store.get('brandName', 'Folio'); }
  function brandSub() {
    var auto = (isEnMode() ? (SUBJ.nameEn || SUBJ.name) : SUBJ.name) + ' ' + SUBJ.code;
    return store.get('brandSub', auto);
  }
  function accentId() { return store.get('accent', 'green'); }

  function applyAccent() {
    /* 新三套皮肤的颜色由皮肤 CSS 自己定，不再叠加强调色 */
    if (skinId() !== 'warm' && skinId() !== 'book') return;
    var id = accentId();
    var found = ACCENTS.filter(function (x) { return x.id === id; })[0] || ACCENTS[0];
    var root = document.documentElement;
    var dark = root.getAttribute('data-theme') === 'dark';
    root.style.setProperty('--accent', dark ? found.d : found.a);
    root.style.setProperty('--accent-hover', dark ? found.d : found.a);
    root.style.setProperty('--accent-soft', hexA(dark ? found.d : found.a, 0.1));
    root.style.setProperty('--accent-line', hexA(dark ? found.d : found.a, 0.3));
  }
  function hexA(hex, alpha) {
    var h = hex.replace('#', '');
    var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-miniq-ch]');
    if (!b) return;
    var no = parseInt(b.getAttribute('data-miniq-ch'), 10);
    if (window.Quiz) {
      window.Quiz.begin({ ch: no, count: 10, mode: 'practice', lang: currentLang() });
    }
  });

  function showWelcome() {
    var html = '<div class="sheet-body welcome">' +
      '<div class="welcome-logo">' + logoSvg(56) + '</div>' +
      '<h2 class="welcome-title">Folio</h2>' +
      '<p class="welcome-sub">从零学会' + esc(SUBJ.name || '这门课') + '。' + CH.length + ' 章、' + D.qs.length + ' 道题，全部离线。</p>' +
      '<div class="welcome-list">' +
      '<div class="welcome-item"><b>先学，再练</b><span>每章有通俗讲解、分步演算、学完自检与章末速测。</span></div>' +
      '<div class="welcome-item"><b>练错，能改</b><span>错题自动收集，按记忆曲线安排复习，直到真的记住。</span></div>' +
      '<div class="welcome-item"><b>完全离线</b><span>不联网、不调用任何模型，学习记录只存在这台设备上。</span></div>' +
      '</div>' +
      '<button class="btn btn-primary btn-lg btn-block mt-20" id="welcomeStart">开始使用</button>' +
      '<div class="welcome-foot">按自己的节奏来，不必从头刷到尾。</div>' +
      '</div>';
    showSheet(html);
    $('#welcomeStart').addEventListener('click', function () {
      store.set('welcomed', true); closeSheet();
    });
  }

  function openSettings() {
    var cur = accentId();
    var html = '<div class="sheet-head"><b>外观与名称</b>' +
      '<button class="icon-btn" id="closeSettings" style="margin-left:auto">' + icon('x') + '</button></div>' +
      '<div class="sheet-body">' +
      '<div class="sheet-sec"><div class="sheet-sec-h">应用名称</div>' +
      '<div class="row gap-12 mb-12" style="align-items:center">' + logoSvg(40) +
      '<div class="micro faint">标志是摊开的书：一门学问摊在两页上，左边讲解，右边练习</div></div>' +
      '<div class="field"><label>名称</label><input class="input" id="setName" value="' + esc(brandName()) + '"></div>' +
      '<div class="field mt-10"><label>副标题</label><input class="input" id="setSub" value="' + esc(brandSub()) + '"></div>' +
      '</div>' +
      '<div class="sheet-sec"><div class="sheet-sec-h">语言显示</div>' +
      '<div class="seg" id="langSeg" style="width:100%">' +
      '<button data-lm="bi" class="' + (langMode() === 'bi' ? 'on' : '') + '" style="flex:1">中英对照</button>' +
      '<button data-lm="zh" class="' + (langMode() === 'zh' ? 'on' : '') + '" style="flex:1">仅中文</button>' +
      '</div>' +
      '<div class="micro faint mt-8">英文覆盖率：' + i18nCoverage() + '%（' +
      i18nCount() + ' / ' + D.qs.length + ' 道题已有英文对照）</div></div>' +
      '<div class="sheet-sec"><div class="sheet-sec-h">界面风格</div>' +
      '<div class="skin-grid" id="skinSeg">' +
      (window.SKINS || []).map(function (sk) {
        var on = sk.id === skinId();
        return '<button class="skin-opt' + (on ? ' on' : '') + '" data-skin="' + sk.id + '">' +
          '<b>' + esc(isEnMode() && sk.en ? sk.en : sk.zh) + '</b>' +
          '<span>' + esc(isEnMode() && sk.noteEn ? sk.noteEn : sk.note) + '</span>' +
          '</button>';
      }).join('') +
      '</div>' +
      '<div class="micro faint mt-8">' + (isEnMode()
        ? 'Each skin swaps type, colour, shapes and motion — not just a palette.'
        : '每套皮肤换的是字体、色彩、形状与动效，不只是配色。') + '</div></div>' +
      '<div class="sheet-sec"><div class="sheet-sec-h">强调色</div>' +
      '<div class="swatches" id="swatches">' + ACCENTS.map(function (x) {
        return '<button class="swatch' + (x.id === cur ? ' on' : '') + '" data-acc="' + x.id + '" title="' + x.name + '"' +
          ' style="background:' + x.a + '"></button>';
      }).join('') + '</div>' +
      '<div class="micro faint mt-8">强调色会应用到按钮、链接、进度与选中状态，深浅色模式各有一套取值。</div></div>' +
      '<div class="row gap-10 mt-20"><button class="btn btn-primary" id="saveSettings">保存</button>' +
      '<button class="btn btn-ghost" id="resetBrand">恢复默认</button></div>' +
      '<div class="about-box">' +
      '<div class="spread"><b>Folio</b><span class="chip chip-outline micro">v' + APP_VERSION + '</span></div>' +
      '<p class="micro faint mt-8">完全离线运行，不联网、不调用任何模型。学习记录仅存于本机浏览器。' +
      esc(S_('sourceNote', 'sourceNoteEn') || '') + ' MIT License。</p>' +
      '</div>' +
      '</div>';
    showSheet(html);

    $('#closeSettings').addEventListener('click', closeSheet);
    $('#langSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lm]');
      if (!b) return;
      store.set('langMode', b.getAttribute('data-lm'));
      $$('#langSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      toast('已切换为' + (b.getAttribute('data-lm') === 'bi' ? '中英对照' : '仅中文'));
    });

    $('#skinSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-skin]');
      if (!b) return;
      var picked = b.getAttribute('data-skin');
      store.set('skin', picked);
      skinSet(picked);
      $$('#skinSeg [data-skin]').forEach(function (x) { x.classList.toggle('on', x === b); });
      applySkin();
      applySkinViews();
      render();
    });

    $('#swatches').addEventListener('click', function (e) {
      var b = e.target.closest('[data-acc]');
      if (!b) return;
      $$('.swatch').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      store.set('accent', b.getAttribute('data-acc'));
      applyAccent();
    });
    $('#saveSettings').addEventListener('click', function () {
      store.set('brandName', $('#setName').value.trim() || 'Folio');
      store.set('brandSub', $('#setSub').value.trim());
      closeSheet();
      renderTopbarInto();
      render();
      toast('已保存');
    });
    $('#resetBrand').addEventListener('click', function () {
      store.del('brandName'); store.del('brandSub'); store.del('accent');
      applyAccent(); closeSheet(); renderTopbarInto(); toast('已恢复默认');
    });
  }

  function renderTopbar() {
    var theme = store.get('theme', 'auto');
    return '<header class="topbar">' +
      '<button class="icon-btn" id="railToggle" style="display:none" aria-label="菜单">' + icon('menu') + '</button>' +
      '<a class="brand" href="#/home" style="color:inherit;text-decoration:none">' +
      '<span class="brand-mark">' + logoSvg(23) + '</span>' +
      '<span>' + esc(brandName()) + '</span>' +
      '<span class="brand-sub">' + esc(brandSub()) + '</span></a>' +
      '<div class="topbar-spacer"></div>' +
      '<button class="search-trigger" id="searchBtn">' + icon('search') +
      '<span>搜索章节、术语、考点</span><kbd>⌘K</kbd></button>' +
      '<button class="subject-btn" id="subjectBtn" data-no-i18n="1" title="切换学科">' +
      '<span class="subject-zh">' + esc(isEnMode() ? (SUBJ.nameEn || SUBJ.name) : SUBJ.name) + '</span>' +
      '<span class="subject-code">' + esc(SUBJ.code) + '</span>' +
      icon('chevron') + '</button>' +
      '<button class="icon-btn" id="settingsBtn" title="外观与名称" aria-label="设置">' + icon('grid') + '</button>' +
      '<button class="icon-btn" id="themeBtn" title="切换外观" aria-label="切换外观">' +
      icon(theme === 'dark' ? 'sun' : 'moon') + '</button>' +
      '</header>';
  }

  function renderRail() {
    var host = $('#rail');
    if (!host) return;
    var overall = overallProgress();
    var h = '';
    NAV.forEach(function (g) {
      h += '<div class="rail-group"><div class="rail-group-title">' + esc(g.group) + '</div>';
      g.items.forEach(function (it) {
        h += '<a class="rail-link" data-nav="' + it.view + '" href="' + href(it.view) + '">' +
          icon(it.icon) + '<span>' + esc(it.label) + '</span>' +
          (it.view === 'learn' ? '<span class="badge-count">' + CH.length + '</span>' : '') +
          (it.view === 'glossary' ? '<span class="badge-count">' + D.terms.length + '</span>' : '') +
          (it.view === 'wrong' ? '<span class="badge-count">' + Object.keys(S.wrong).length + '</span>' : '') +
          '</a>';
      });
      h += '</div>';
    });
    h += '<div class="rail-progress">' +
      '<div class="row" style="gap:8px"><div class="flex1">' +
      '<div class="micro faint">整体进度</div>' +
      '<div style="font-size:1.3rem;font-weight:600;letter-spacing:-.02em" class="tnum">' + overall + '%</div>' +
      '</div><div class="ring" data-ring="' + overall + '"></div></div>' +
      '<div class="bar mt-8"><i style="width:' + overall + '%"></i></div>' +
      '<div class="micro faint mt-8">已学 ' + CH.filter(function (c) { return isRead(c.no); }).length +
      ' / ' + CH.length + ' 章 · 掌握 ' + CH.filter(function (c) { var m = masteryOf(c.no); return m && m.lv >= 4; }).length + '</div>' +
      '<div class="rail-divider"></div>' +
      '<div class="row" style="justify-content:space-between"><span class="micro faint">今日目标</span>' +
      '<span class="micro tnum" style="font-weight:600">' + Math.min(S.daily.count, S.daily.goal) + ' / ' + S.daily.goal + '</span></div>' +
      '<div class="bar thin mt-4"><i style="width:' + Math.min(100, Math.round(S.daily.count / Math.max(1, S.daily.goal) * 100)) + '%;background:var(--ok)"></i></div>' +
      '<div class="row mt-8" style="justify-content:space-between">' +
      '<span class="micro faint">连续 ' + (S.streak.days || 0) + ' 天</span>' +
      (S.daily.count >= S.daily.goal ? '<span class="micro" style="color:var(--ok);font-weight:600">已达成</span>' : '') +
      '</div>' +
      '</div>';
    host.innerHTML = h;
    // rings
    $$('.ring', host).forEach(function (el) {
      var v = parseInt(el.getAttribute('data-ring'), 10) || 0;
      var r = 15, c = 2 * Math.PI * r;
      el.innerHTML = '<svg width="38" height="38" viewBox="0 0 38 38">' +
        '<circle class="ring-track" cx="19" cy="19" r="' + r + '" fill="none" stroke-width="3"/>' +
        '<circle class="ring-fill" cx="19" cy="19" r="' + r + '" fill="none" stroke-width="3" ' +
        'stroke-dasharray="' + c + '" stroke-dashoffset="' + c + '"/></svg>';
      /* 先画成空的，再让它长到目标值——进度环「长出来」比直接出现更有说服力 */
      var fill = el.querySelector('.ring-fill');
      requestAnimationFrame(function () {
        setTimeout(function () { fill.style.strokeDashoffset = (c - c * v / 100); }, 60);
      });
    });
    highlightNav();
  }

  function refreshWrongBadge() {
    var el = document.querySelector('[data-nav="wrong"] .badge-count');
    if (el) el.textContent = Object.keys(S.wrong).length;
    /* 正停在错题本时，整页重绘以反映新增/删除 */
    if (U.parseHash().view === 'wrong') render();
  }

  function highlightNav() {
    var v = U.parseHash().view;
    $$('.rail-link').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === v);
    });
  }

  /* ============================================================
     Views
     ============================================================ */
  /* ---------- 章末速测（内联 3 题） ---------- */
  /* 章末速测的题池按章缓存：渲染时抽到的那一组，判分时必须还是那一组。
     旧实现渲染与点击处理各调用一次 miniPool，两次随机结果不同，
     于是「看到的是第 3 题，判的是第 1 题」，题面、判分与解析对不上。 */
  var miniPools = {};
  function miniPool(no, fresh) {
    if (!fresh && miniPools[no]) return miniPools[no];
    var wantEn = !!(window.I18N && window.I18N.isEn());
    var pool = D.qs.filter(function (q) {
      if (q.ch !== no || (q.type !== 'mcq' && q.type !== 'tf')) return false;
      return wantEn ? q.lang === 'en' : q.lang !== 'en';
    });
    var picked = U.shuffle(pool).slice(0, 5);
    miniPools[no] = picked;
    return picked;
  }

  function miniQuizHTML(no) {
    var pool = miniPool(no, true);
    if (!pool.length) return '';
    var h = '<div class="miniq mt-32"><div class="miniq-h">' + icon('target') +
      '章末速测 <span class="micro faint">' + pool.length + ' 题 · 点选项即时判分</span>' +
      '<span class="miniq-score" id="miniqScore" style="margin-left:auto"></span>' +
      '<button class="btn btn-ghost btn-sm" data-miniq-ch="' + no + '" style="margin-left:10px">练整章 10 题</button>' +
      '</div>'
      + '';
    pool.forEach(function (q, qi) {
      h += '<div class="miniq-item" data-mq="' + qi + '">' +
        '<div class="miniq-stem"><b>' + (qi + 1) + '.</b> ' + inline(q.stem) + '</div>' +
        '<div class="miniq-opts">';
      if (q.type === 'mcq') {
        var ord = U.shuffle(q.options.map(function (_, oi) { return oi; }));
        h += ord.map(function (oi) {
          return '<button class="miniq-opt" data-mqi="' + qi + '" data-oi="' + oi + '">' + inline(q.options[oi]) + '</button>';
        }).join('');
      } else {
        h += '<button class="miniq-opt" data-mqi="' + qi + '" data-tf="1">对 True</button>' +
          '<button class="miniq-opt" data-mqi="' + qi + '" data-tf="0">错 False</button>';
      }
      h += '</div><div class="miniq-fb" hidden></div></div>';
    });
    return h + '</div>';
  }

  var VIEWS = {};

  /* ---------- home ---------- */
  VIEWS.home = function () {
    var overall = overallProgress();
    var readCount = CH.filter(function (c) { return isRead(c.no); }).length;
    var nextCh = CH.find(function (c) { return !isRead(c.no); }) || CH[CH.length - 1];
    var answered = 0, correct = 0;
    Object.keys(S.quiz).forEach(function (k) { answered += S.quiz[k].total || 0; correct += S.quiz[k].correct || 0; });
    var starred = Object.keys(S.stars).length;
    var due = 0;

    var h = '<div class="view-in"><div class="hero"><div class="hero-grid">' +
      '<div class="hero-copy">' +
      '<div class="hero-logo">' + logoSvg(44) + '</div>' +
      '<div class="eyebrow accent">' + esc(SUBJ.kicker || '') + '</div>' +
      '<h1 class="display">' + esc(S_('title', 'titleEn')) + '<br><em>' + esc(S_('titleEm', 'titleEmEn')) + '</em></h1>' +
      '<p class="lead">' + esc(S_('deck', 'deckEn')) + '</p>' +
      '<p class="skin-tagline">' + esc(isEnMode()
        ? (skinMeta().taglineEn || '')
        : (skinMeta().tagline || '')) + '</p>' +
      '<p class="micro faint mt-8">' + (function () {
        var seen = {};
        D.qs.forEach(function (q) { seen[q.type] = 1; });
        var nTypes = Object.keys(seen).length;
        return isEnMode()
          ? CH.length + ' chapters · ' + D.terms.length + ' terms · ' + D.qs.length + ' questions · ' + nTypes + ' question types'
          : CH.length + ' 章 · ' + D.terms.length + ' 条中英术语 · ' + D.qs.length + ' 道题 · ' + nTypes + ' 种题型';
      })() + '</p>' +
      '<div class="row gap-10 mt-24">' +
      '<a class="btn btn-primary btn-lg" href="' + href('lesson', String(nextCh.no)) + '">' +
      (readCount ? '继续学第 ' + nextCh.no + ' 章' : '从第 1 章开始') + icon('arrow') + '</a>' +
      '<a class="btn btn-ghost btn-lg" href="' + href('practice') + '">直接做题</a>' +
      '</div></div>' +
      '<div class="ring" data-ring="' + overall + '" data-big="1"></div>' +
      '</div></div>';

    /* 英文可用题量 = 纯英池 + 尚未派生、但自带 en 的双语题 */
    var enIds = {};
    D.qs.forEach(function (q) { if (q.lang === 'en') enIds[String(q.id).replace(/-en$/, '')] = 1; });
    var nEn = D.qs.filter(function (q) {
      if (q.lang === 'en') return true;
      return window.QuizLang && window.QuizLang.eligible(q) && !enIds[q.id];
    }).length;
    h += '<div class="grid grid-4 mb-32">' +
      statCard(readCount + '<span class="faint" style="font-size:1rem"> / ' + CH.length + '</span>', '已学完章节') +
      statCard(D.terms.length, '中英术语条目') +
      statCard(D.qs.length, '题库总量（纯英 ' + nEn + '）') +
      statCard(answered ? Math.round(correct / answered * 100) + '%' : '—', '答题正确率') +
      '</div>';

    /* section path */
    h += '<div class="spread mb-16"><h2 class="h2 mb-0">' + (isEnMode()
      ? SEC.length + ' parts · ' + CH.length + ' chapters'
      : SEC.length + ' 条路径，' + CH.length + ' 章') + '</h2>' +
      '<a class="btn-quiet btn" href="' + href('learn') + '">全部章节' + icon('chevron') + '</a></div>';
    h += '<div class="path">';
    SEC.forEach(function (sec) {
      var done = sec.chapters.filter(isRead).length;
      var pctv = Math.round(done / sec.chapters.length * 100);
      h += '<div class="path-sec">' +
        '<div class="path-sec-head"><span class="path-dot" style="background:' + SEC_HUE[sec.no] + '"></span>' +
        '<div class="flex1"><div class="path-sec-title">板块 ' + sec.no + ' · ' + esc(sec.zh) + '</div>' +
        '<div class="micro faint">' + esc(sec.en) + '</div></div>' +
        '<div class="micro tnum faint">' + done + '/' + sec.chapters.length + '</div></div>' +
        '<div class="bar thin mb-12"><i style="width:' + pctv + '%;background:' + SEC_HUE[sec.no] + '"></i></div>' +
        '<div class="path-chs">' + sec.chapters.map(function (n) {
          var c = D.cur.byNo[n];
          var cp = chapterProgress(n);
          return '<a class="path-ch" href="' + href('lesson', String(n)) + '">' +
            '<span class="path-ch-no">' + n + '</span>' +
            '<span class="flex1"><span class="path-ch-t">' + esc(c.zh) + '</span>' +
            '<span class="path-ch-e">' + esc(c.en) + '</span></span>' +
            (isRead(n) ? '<span class="chip chip-ok">已学</span>' : (cp > 0 ? '<span class="chip chip-warn">' + cp + '%</span>' : '')) +
            '</a>';
        }).join('') + '</div></div>';
    });
    h += '</div>';

    /* exam formats */
    var papers = (D.cur.book && D.cur.book.papers) || [];
    h += '<div class="grid grid-2 mt-32">' + papers.map(function (p) {
      return '<div class="card card-pad"><div class="eyebrow">' + esc(p.id) + ' · ' +
        esc(isEnMode() && p.en ? p.en : p.zh) + '</div>' +
        '<div class="h2 mb-8">' + esc(p.name) + '</div>' +
        '<div class="small muted">' + esc(p.time) + ' · ' + esc(p.count) + '</div>' +
        '<div class="spread mt-12"><span class="small">满分 ' + p.marks + ' 分</span>' +
        '<span class="chip chip-accent">占 ' + p.weight + '%</span></div></div>';
    }).join('') + '</div>';

    h += '<footer class="site-foot">' +
      '<div>' + logoSvg(18) + '<span>Folio</span><span class="dot">·</span><span>v' + APP_VERSION + '</span>' +
      '<span class="dot">·</span><span>离线运行</span><span class="dot">·</span><span>MIT License</span></div>' +
      '<div class="micro faint mt-8">' + esc(S_('sourceNote', 'sourceNoteEn') || '') + '</div>' +
      '</footer>';
    h += '</div>';
    return h;
  };

  function statCard(v, l) {
    return '<div class="stat"><div class="stat-num">' + v + '</div><div class="stat-label">' + esc(l) + '</div></div>';
  }

  /* ---------- learn ---------- */
  VIEWS.learn = function () {
    var h = '<div class="view-in"><div class="eyebrow accent">' + (isEnMode() ? 'Lessons' : '课程精讲') + '</div>' +
      '<h1 class="h1">' + (isEnMode()
        ? CH.length + ' chapters, part by part'
        : CH.length + ' 章，按板块推进') + '</h1>' +
      '<p class="lead mb-24">' + (isEnMode()
        ? 'Each chapter = plain explanation + worked steps + common traps + questions to ask yourself. Read in order: later examples lean on earlier conclusions.'
        : '每章 = 通俗讲解 + 分步演算 + 易错点 + 课堂提问。建议顺序学，因为后面的例子会用前面的结论。') + '</p>';

    var filter = store.get('learnFilter', 'all');
    h += '<div class="row row-wrap gap-10 mb-24">' +
      ['all', 'todo', 'done'].map(function (f) {
        var label = isEnMode()
          ? (f === 'all' ? 'All' : f === 'todo' ? 'To read' : 'Read')
          : (f === 'all' ? '全部' : f === 'todo' ? '未学' : '已学');
        return '<button class="pill-tab' + (filter === f ? ' on' : '') + '" data-learn-filter="' + f + '">' + label + '</button>';
      }).join('') + '</div>';

    SEC.forEach(function (sec) {
      var chs = sec.chapters.map(function (n) { return D.cur.byNo[n]; }).filter(function (c) {
        if (filter === 'done') return isRead(c.no);
        if (filter === 'todo') return !isRead(c.no);
        return true;
      });
      if (!chs.length) return;
      h += '<div class="sec-block"><div class="sec-head">' +
        '<span class="path-dot" style="background:' + SEC_HUE[sec.no] + '"></span>' +
        '<div class="flex1"><div class="sec-title">' + (isEnMode() ? 'Part ' : '板块 ') + sec.no + ' · ' +
        esc(isEnMode() ? sec.en : sec.zh) + '</div>' +
        '<div class="micro faint">' + esc(isEnMode() ? sec.zh : sec.en) + '</div></div></div>' +
        '<p class="sec-blurb">' + esc(sec.blurbEn || sec.blurb) + '</p>';
      h += '<div class="stack gap-8">' + chs.map(function (c) {
        var l = lessonByNo[c.no];
        var cp = chapterProgress(c.no);
        var st = quizStat(c.no);
        return '<a class="chapter-card" href="' + href('lesson', String(c.no)) + '">' +
          '<span class="chapter-no">' + String(c.no).padStart(2, '0') + '</span>' +
          '<span><span class="chapter-title">' + esc(isEnMode() ? c.en : c.zh) + '</span>' +
          '<span class="chapter-title-zh">' + esc(isEnMode() ? c.zh : c.en) + '</span>' +
          (c.hook && !isEnMode() ? '<span class="chapter-hook">' + esc(c.hook) + '</span>' : '') + '</span>' +
          '<span class="chapter-meta">' +
          (function () {
            var m = masteryOf(c.no);
            return m ? '<span class="chip ' + m.cls + '">' + m.label + '</span>' : '';
          })() +
          (st ? '<span class="chip chip-teal tnum">' + st.rate + '%</span>' : '') +
          (isRead(c.no) ? '<span class="chip chip-ok">' + icon('check') + '</span>'
            : ('<span class="chip chip-outline tnum">' + (c.minutes || 20) + ' 分钟</span>')) +
          icon('chevron') + '</span></a>';
      }).join('') + '</div></div>';
    });
    h += '</div>';
    return h;
  };

  /* ---------- lesson ---------- */
  VIEWS.lesson = function (param) {
    var no = parseInt(param, 10);
    var c = D.cur.byNo[no];
    if (!c) return '<div class="empty"><div class="empty-title">没有这一章</div></div>';
    var l = lessonByNo[no];
    if (!l) {
      return '<div class="view-in"><a class="btn-quiet btn" href="' + href('learn') + '">' + icon('chevron') + ' 返回课程</a>' +
        '<h1 class="h1 mt-16">第 ' + no + ' 章 · ' + esc(c.zh) + '</h1>' +
        '<div class="empty"><div class="empty-title">这章的讲义还在写</div>' +
        '<div class="small">词库和考点已经可以看了。</div></div></div>';
    }

    var sec = SEC.find(function (s) { return s.no === c.sec; });
    var idx = CH.findIndex(function (x) { return x.no === no; });
    var prev = CH[idx - 1], next = CH[idx + 1];
    var chTerms = D.terms.filter(function (t) { return t.ch === no; });
    var tm = buildTermMap(no);
    var coreTerms = chTerms.slice().sort(function (a, b) { return b.w - a.w; }).slice(0, 4);

    var h = '<div class="readbar" id="readBar"><i></i></div>' +
      '<div class="view-in">' +
      '<div class="lesson-head">' +
      '<div class="row gap-8 mb-12"><a class="btn-quiet btn" href="' + href('learn') + '">' + icon('chevron') + ' 课程</a>' +
      '<span class="faint micro">·</span>' +
      '<span class="micro faint">板块 ' + c.sec + ' ' + esc(c.secZh) + '</span></div>' +
      '<div class="eyebrow accent">Chapter ' + no + '</div>' +
      '<h1 class="display" style="font-size:clamp(1.8rem,3.4vw,2.5rem)">' + esc(c.zh) + '</h1>' +
      '<div class="lesson-en">' + esc(c.en) + '</div>' +
      '<div class="row row-wrap gap-8 mt-16">' +
      '<span class="chip">' + (c.minutes || l.est) + ' 分钟</span>' +
      '<span class="chip">' + (l.blocks.length) + ' 个教学块</span>' +
      '<span class="chip">' + chTerms.length + ' 条术语</span>' +
      (isRead(no) ? '<span class="chip chip-ok">' + icon('check') + '已学完</span>' : '') +
      '</div>' +
      (c.objectives ? '<div class="obj-box mt-24"><div class="obj-h">学完你能</div><ul>' +
        c.objectives.map(function (o, oi) {
          var eo = enChapter(c.no) && enChapter(c.no).objectives && enChapter(c.no).objectives[oi];
          return '<li>' + esc(o) + (eo && !isEnMode() ? '<span class="bi-inline">' + esc(eo) + '</span>' : '') + '</li>';
        }).join('') + '</ul></div>' : '') +
      '</div>';

    /* 知识地图：从哪来、这一章、到哪去 + 核心术语 */
    h += '<div class="kmap mt-24">' +
      '<div class="kmap-main">' +
      (prev ? '<a class="kmap-node" href="' + href('lesson', String(prev.no)) + '">' +
        '<span class="kmap-lab">先看这个</span><b>' + esc(prev.zh) + '</b><span class="kmap-en">' + esc(prev.en) + '</span></a>'
        : '<div class="kmap-node ghost"><span class="kmap-lab">起点</span><b>从零开始</b><span class="kmap-en">没有前置章节</span></div>') +
      '<span class="kmap-arrow">' + icon('chevron') + '</span>' +
      '<div class="kmap-node current"><span class="kmap-lab">这一章</span><b>' + esc(c.zh) + '</b>' +
      '<span class="kmap-en">' + esc(c.en) + '</span></div>' +
      '<span class="kmap-arrow">' + icon('chevron') + '</span>' +
      (next ? '<a class="kmap-node" href="' + href('lesson', String(next.no)) + '">' +
        '<span class="kmap-lab">接下来</span><b>' + esc(next.zh) + '</b><span class="kmap-en">' + esc(next.en) + '</span></a>'
        : '<div class="kmap-node ghost"><span class="kmap-lab">终点</span><b>全书完结</b><span class="kmap-en">去题库综合练</span></div>') +
      '</div>' +
      (coreTerms.length ? '<div class="kmap-core"><span class="micro faint">本章最该记住</span>' +
        coreTerms.map(function (t) {
          return '<button class="chip chip-accent" data-term="' + t.id + '">' + esc(t.zh) + '</button>';
        }).join('') + '</div>' : '') +
      '</div>';

    h += '<div class="reader mt-32">';
    h += '<div class="lesson-body" id="lessonBody">';
    if (l.lead) {
      var eLead = enLesson(l.no) && enLesson(l.no).lead;
      h += '<p class="lesson-lead">' + rich(l.lead, tm) +
        (eLead && !isEnMode() ? '<span class="bi-lead">' + rich(eLead, tm) + '</span>' : '') + '</p>';
    }
    var eBlocks = (enLesson(l.no) && enLesson(l.no).blocks) || null;
    var seq = withExtra(l.no, withTeach(l.no, l.blocks, eBlocks));
    seq.forEach(function (pair, i) {
      var zhHtml = renderBlock(pair.zh, tm);
      var enHtml = pair.en ? renderBlock(pair.en, tm) : '';
      h += '<div class="blk-wrap" data-blk="' + i + '">' +
        (isEnMode() ? (enHtml || zhHtml) : bi(zhHtml, enHtml)) + '</div>';
    });

    /* summary */
    if (l.summary && l.summary.length) {
      var eSum = (enLesson(l.no) && enLesson(l.no).summary) || null;
      h += '<div class="summary-box"><div class="summary-h">' + icon('check') + '这一章要带走的东西</div><ul>' +
        l.summary.map(function (s, si) {
          return '<li>' + inline(s) +
            (eSum && eSum[si] && !isEnMode() ? '<span class="bi-inline">' + inline(eSum[si]) + '</span>' : '') + '</li>';
        }).join('') + '</ul></div>';
    }

    /* 学完自检 */
    if (l.summary && l.summary.length) {
      var checks = (S.check[no] || []);
      var doneN = checks.filter(Boolean).length, totalN = l.summary.length;
      h += '<div class="selfcheck mt-32"><div class="selfcheck-h">' + icon('target') +
        '<span>学完自检</span><span class="micro faint">能打勾的才是真会了</span>' +
        '<span class="selfcheck-bar"><span class="bar thin"><i id="scBar" style="width:' +
        Math.round(doneN / totalN * 100) + '%"></i></span>' +
        '<span class="selfcheck-count' + (doneN === totalN ? ' done' : '') + '" id="scCount">' +
        doneN + '/' + totalN + (doneN === totalN ? ' 全部通过' : '') + '</span></span>' +
        '</div><div class="selfcheck-list">' +
        l.summary.map(function (t, i) {
          var on = !!checks[i];
          return '<label class="selfcheck-row' + (on ? ' on' : '') + '">' +
            '<input type="checkbox" data-check="' + i + '"' + (on ? ' checked' : '') + '>' +
            '<span>' + inline(t) + '</span></label>';
        }).join('') + '</div></div>';
    }

    /* 章末速测 */
    h += miniQuizHTML(no);

    /* exam points */
    var eps = D.eps.filter(function (e) { return e.ch === no; });
    if (eps.length) {
      h += '<div class="mt-32"><div class="eyebrow">考点</div><div class="stack gap-10">' +
        eps.map(function (e) {
          return '<div class="ep-card"><div class="spread"><div class="h3 mb-0">' + esc(e.title) + '</div>' +
            '<span class="chip chip-warn">' + esc(e.paper) + '</span></div>' +
            '<div class="small muted mt-8">' + rich(e.body) + '</div>' +
            (e.trap ? '<div class="ep-trap">' + icon('alert') + '<span>' + inline(e.trap) + '</span></div>' : '') +
            '</div>';
        }).join('') + '</div></div>';
    }

    /* actions */
    h += '<div class="lesson-actions mt-32">' +
      (isRead(no) ? '<span class="chip chip-ok">' + icon('check') + '已标记学完</span>'
        : '<button class="btn btn-primary" id="markRead" data-no="' + no + '">标记本章已学完</button>') +
      '<a class="btn btn-ghost" href="' + href('practice', '', { ch: no }) + '">练这一章 ' + icon('arrow') + '</a>' +
      '<a class="btn btn-ghost" href="' + href('glossary', '', { ch: no }) + '">本章术语</a>' +
      '</div>';

    /* prev next */
    h += '<div class="lesson-nav">' +
      (prev ? '<a class="lesson-nav-a" href="' + href('lesson', String(prev.no)) + '"><span class="micro faint">上一章</span><span>' + esc(prev.zh) + '</span></a>' : '<span></span>') +
      (next ? '<a class="lesson-nav-a right" href="' + href('lesson', String(next.no)) + '"><span class="micro faint">下一章</span><span>' + esc(next.zh) + '</span></a>' : '') +
      '</div>';

    h += '</div>'; // lesson-body

    /* side: TOC + terms */
    h += '<aside class="sticky-side">' +
      '<div class="micro faint mb-8">本章目录</div><div class="toc-list" id="tocList"></div>';
    if (chTerms.length) {
      h += '<div class="side-sep"></div><div class="micro faint mb-8">本章术语 · ' + chTerms.length + '</div>' +
        '<div class="side-terms">' + chTerms.map(function (t) {
          return '<button class="side-term" data-term="' + t.id + '"><b>' + esc(t.en) + '</b><span>' + esc(t.zh) + '</span></button>';
        }).join('') + '</div>';
    }
    h += '</aside>';
    h += '</div></div>';

    return h;
  };

  function afterLesson(no) {
    var markBtn = $('#markRead');
    if (markBtn) {
      markBtn.addEventListener('click', function () {
        markRead(parseInt(markBtn.getAttribute('data-no'), 10));
        markBtn.outerHTML = '<span class="chip chip-ok">' + icon('check') + '已标记学完</span>';
        toast('第 ' + no + ' 章已标记完成');
      });
    }
    // build TOC from headings
    var list = $('#tocList');
    if (list) {
      var heads = $$('#lessonBody h3.blk-h, #lessonBody .tbl-title, #lessonBody .worked-head');
      list.innerHTML = heads.map(function (hd, i) {
        if (!hd.id) hd.id = 'sec-' + i;
        var label = hd.textContent.replace(/^\s*分步演算\s*·?\s*/, '');
        var isSub = hd.classList.contains('tbl-title') || hd.classList.contains('worked-head');
        return '<button class="toc-item' + (isSub ? ' sub' : '') + '" data-toc="' + hd.id + '">' + esc(label) + '</button>';
      }).join('');
      list.addEventListener('click', function (e) {
        var t = e.target.closest('[data-toc]');
        if (!t) return;
        var el = document.getElementById(t.getAttribute('data-toc'));
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 78, behavior: 'smooth' });
      });
    }
    /* 学完自检 */
    var sc = $('.selfcheck');
    if (sc) sc.addEventListener('change', function (e) {
      var cb = e.target.closest('[data-check]');
      if (!cb) return;
      var i = parseInt(cb.getAttribute('data-check'), 10);
      var arr = S.check[no] || (S.check[no] = []);
      arr[i] = cb.checked;
      save();
      cb.closest('.selfcheck-row').classList.toggle('on', cb.checked);
      var rows = $$('.selfcheck-row');
      var done = rows.filter(function (r) { return r.classList.contains('on'); }).length;
      var total = rows.length;
      var cnt = $('#scCount'), bar = $('#scBar');
      if (cnt) {
        cnt.textContent = done + '/' + total + (done === total ? ' 全部通过' : '');
        cnt.classList.toggle('done', done === total);
      }
      if (bar) bar.style.width = Math.round(done / total * 100) + '%';
      if (done === total && total > 0) toast('这一章的自检全部通过', 'check');
    });

    /* 章末速测 */
    var mq = $('.miniq');
    if (mq) {
      var pool = miniPool(no);
      mq.addEventListener('click', function (e) {
        var b = e.target.closest('.miniq-opt');
        if (!b || b.disabled) return;
        var qi = parseInt(b.getAttribute('data-mqi'), 10);
        var q = pool[qi];
        if (!q) return;
        var ok = q.type === 'mcq'
          ? (parseInt(b.getAttribute('data-oi'), 10) === q.answer)
          : ((b.getAttribute('data-tf') === '1') === q.answer);
        var wrap = b.closest('.miniq-item');
        $$('.miniq-opt', wrap).forEach(function (x) {
          x.disabled = true;
          var right = q.type === 'mcq'
            ? parseInt(x.getAttribute('data-oi'), 10) === q.answer
            : ((x.getAttribute('data-tf') === '1') === q.answer);
          if (right) x.classList.add('ok');
          else if (x === b) x.classList.add('bad');
        });
        recordAnswer(no, ok);
        var fb = $('.miniq-fb', wrap);
        fb.hidden = false;
        fb.className = 'miniq-fb ' + (ok ? 'ok' : 'bad');
        fb.innerHTML = '<b>' + (ok ? '答对了' : '不对') + '</b>　' + (q.explain ? inline(q.explain) : '');
        /* 统计：已答几题、对几题 */
        var boxes = $$('.miniq-item');
        var answeredN = 0, correctN = 0;
        boxes.forEach(function (b) {
          var opts = $$('.miniq-opt', b);
          if (opts.length && opts[0].disabled) {
            answeredN++;
            if ($$('.miniq-opt.ok', b).length) correctN++;
          }
        });
        var stat = $('#miniqScore');
        if (stat) {
          if (answeredN === boxes.length) {
            stat.className = 'miniq-score' + (correctN === boxes.length ? ' all' : '');
            stat.innerHTML = '<b>' + correctN + '/' + boxes.length + '</b>' +
              (correctN === boxes.length ? ' 全对' : ' 正确') ;
          } else {
            stat.textContent = answeredN + '/' + boxes.length + ' 已答';
          }
        }
      });
    }

    /* reading progress: mark as read after 70% scroll */
    var done = false;
    var ticking = false;
    var applyScroll = function () {
      ticking = false;
      var el = $('#lessonBody');
      if (!el) return;
      var rect = el.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var seen = -rect.top;
      var p = total <= 0 ? 100 : Math.max(0, Math.min(100, seen / total * 100));
      var bar = $('#readBar i');
      if (bar) bar.style.width = p + '%';
      if (!done && (total <= 0 || seen / total > 0.75)) {
        done = true; markRead(no);
        window.removeEventListener('scroll', onScroll);
      }
    };
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(applyScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(onScroll, 600);
  }

  /* ---------- glossary ---------- */
  VIEWS.glossary = function (param, query) {
    var q = query || {};
    var keyword = store.get('glossQ', '');
    var chF = q.ch ? String(q.ch) : 'all';
    var catF = 'all';
    var view = store.get('glossView', 'rows');
    var lang = store.get('glossLang', 'zh');

    var h = '<div class="view-in"><div class="spread mb-16">' +
      '<div><div class="eyebrow accent">中英词库</div>' +
      '<h1 class="h1 mb-4">' + D.terms.length + ' 条术语，中英对照</h1>' +
      '<p class="lead" style="max-width:56ch">英文术语、原书定义、一句人话解释、一个例子、一条考试提示。' +
      '点任意一条展开详情。</p></div>' +
      '<a class="btn btn-ghost" href="' + href('export') + '">' + icon('download') + '导出</a></div>';

    h += '<div class="gloss-toolbar">' +
      '<div class="gloss-search">' + icon('search') +
      '<input class="input" id="glossInput" placeholder="搜索英文或中文，例如 accrued / 应计" value="' + esc(keyword) + '"></div>' +
      '<div class="seg" id="glossViewSeg">' +
      '<button data-gv="rows" class="' + (view === 'rows' ? 'on' : '') + '">列表</button>' +
      '<button data-gv="cards" class="' + (view === 'cards' ? 'on' : '') + '">卡片</button>' +
      '</div>' +
      '<div class="seg" id="glossLangSeg">' +
      '<button data-gl="zh" class="' + (lang === 'zh' ? 'on' : '') + '">中英</button>' +
      '<button data-gl="en" class="' + (lang === 'en' ? 'on' : '') + '">English first</button>' +
      '</div></div>';

    h += '<div class="gloss-filters">' +
      '<div class="pill-tabs" id="glossChFilter">' +
      '<button class="pill-tab' + (chF === 'all' ? ' on' : '') + '" data-gch="all">全部章节</button>' +
      SEC.map(function (s) {
        return '<button class="pill-tab' + (chF === 's' + s.no ? ' on' : '') + '" data-gch="s' + s.no + '">板块 ' + s.no + '</button>';
      }).join('') + '</div>' +
      '<select class="select" id="glossCat" style="max-width:170px"><option value="all">全部类别</option>' +
      Array.from(new Set(D.terms.map(function (t) { return t.cat; }))).map(function (c) {
        return '<option value="' + esc(c) + '">' + esc(c) + '</option>';
      }).join('') + '</select></div>';

    h += '<div id="glossList" class="gloss-list card" style="overflow:hidden"></div>';
    h += '<div class="micro faint mt-16" id="glossCount"></div>';
    h += '</div>';
    return h;
  };

  function glossMatches(t, keyword, chF, catF) {
    if (catF !== 'all' && t.cat !== catF) return false;
    if (chF !== 'all') {
      if (chF[0] === 's') {
        var secNo = parseInt(chF.slice(1), 10);
        var ch = D.cur.byNo[t.ch];
        if (!ch || ch.sec !== secNo) return false;
      } else if (String(t.ch) !== chF) return false;
    }
    if (!keyword) return true;
    var k = keyword.toLowerCase();
    return (t.en + ' ' + t.zh + ' ' + (t.zhDef || '') + ' ' + (t.enDef || '') + ' ' + (t.eg || '')).toLowerCase().indexOf(k) >= 0;
  }

  function afterGlossary() {
    var input = $('#glossInput');
    var chF = 'all', catF = 'all';
    var viewMode = store.get('glossView', 'rows');
    var glang = store.get('glossLang', 'zh');
    var list = $('#glossList');
    var countEl = $('#glossCount');

    function paint() {
      var kw = input.value.trim();
      store.set('glossQ', kw);
      var items = D.terms.filter(function (t) { return glossMatches(t, kw, chF, catF); });
      items.sort(function (a, b) { return a.ch - b.ch || a.en.localeCompare(b.en); });
      countEl.textContent = '显示 ' + items.length + ' / ' + D.terms.length + ' 条';
      if (!items.length) {
        list.innerHTML = '<div class="empty">' + icon('search') + '<div class="empty-title">没有匹配的术语</div></div>';
        return;
      }
      if (viewMode === 'rows') {
        list.innerHTML = items.map(function (t) {
          return '<div class="gloss-row" data-term="' + t.id + '">' +
            '<div><div class="gloss-en">' + esc(t.en) + '</div><div class="gloss-zh">' + esc(t.zh) + '</div></div>' +
            '<div class="gloss-short">' + esc(glang === 'en' ? (t.enDef || '') : (t.zhDef || '')) + '</div>' +
            '<div class="row gap-6"><span class="chip chip-outline micro">Ch' + t.ch + '</span>' +
            (S.stars[t.id] ? '<span class="chip chip-warn">' + icon('pin') + '</span>' : '') + '</div></div>';
        }).join('');
      } else {
        list.innerHTML = '<div class="gloss-cards">' + items.map(function (t) {
          return '<div class="gloss-card" data-term="' + t.id + '">' +
            '<div class="spread"><div class="term-en">' + esc(t.en) + '</div>' +
            '<span class="chip chip-outline micro">Ch' + t.ch + '</span></div>' +
            '<div class="term-zh">' + esc(t.zh) + '</div>' +
            '<div class="term-def">' + esc(glang === 'en' ? (t.enDef || '') : (t.zhDef || '')) + '</div>' +
            (glang === 'en' ? '<div class="term-def zh">' + esc(t.zhDef) + '</div>' : '') + '</div>';
        }).join('') + '</div>';
      }
    }

    input.addEventListener('input', U.debounce(paint, 120));
    $('#glossChFilter').addEventListener('click', function (e) {
      var b = e.target.closest('[data-gch]');
      if (!b) return;
      chF = b.getAttribute('data-gch');
      $$('#glossChFilter .pill-tab').forEach(function (x) { x.classList.toggle('on', x === b); });
      paint();
    });
    $('#glossCat').addEventListener('change', function (e) { catF = e.target.value; paint(); });
    $('#glossLangSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-gl]');
      if (!b) return;
      glang = b.getAttribute('data-gl');
      store.set('glossLang', glang);
      $$('#glossLangSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      paint();
    });
    $('#glossViewSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-gv]');
      if (!b) return;
      viewMode = b.getAttribute('data-gv');
      store.set('glossView', viewMode);
      $$('#glossViewSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      paint();
    });
    // deep link chapter from lesson
    var hq = U.parseHash().query;
    if (hq.ch) { chF = String(hq.ch); }
    paint();
  }

  /* ---------- word cloud ---------- */
  VIEWS.cloud = function () {
    return '<div class="view-in"><div class="spread mb-16">' +
      '<div><div class="eyebrow accent">术语词云</div>' +
      '<h1 class="h1 mb-4">一眼看出哪些词最重要</h1>' +
      '<p class="lead" style="max-width:58ch">字号 = 该术语的考点权重；颜色 = 所属板块。' +
      '点击任意词条直接打开解释。</p></div>' +
      '<div class="seg" id="cloudLang"><button data-lang="zh" class="on">中文</button><button data-lang="en">English</button></div>' +
      '</div>' +
      '<div class="pill-tabs mb-16" id="cloudSec">' +
      '<button class="pill-tab on" data-cs="all">全部板块</button>' +
      SEC.map(function (s) { return '<button class="pill-tab" data-cs="' + s.no + '">' + s.no + ' ' + esc(s.zh) + '</button>'; }).join('') +
      '</div>' +
      '<div class="cloud-stage"><canvas class="cloud-canvas" id="cloudCanvas" width="1200" height="680"></canvas>' +
      '<div class="cloud-tip" id="cloudTip"></div></div>' +
      '<div class="row row-wrap gap-14 mt-16 micro faint">' + SEC.map(function (s) {
        return '<span class="row gap-6"><span class="sec-dot" style="background:' + SEC_HUE[s.no] + '"></span>' + esc(s.zh) + '</span>';
      }).join('') + '</div>' +
      '<div class="micro faint mt-8" id="cloudNote"></div>' +
      '<div class="card card-pad mt-24"><div class="row gap-8"><span class="eyebrow mb-0">怎么读</span></div>' +
      '<p class="small muted mb-0 mt-8">字号越大，说明这条术语在考试里越核心。看到不认识的词，点一下就有解释。' +
      '如果你发现某个大词很陌生，那就是你要优先补的地方。</p></div>' +
      '</div>';
  };

  /* ---------- export ---------- */
  VIEWS.export = function () {
    var h = '<div class="view-in wrap-narrow"><div class="eyebrow accent">导出词汇表</div>' +
      '<h1 class="h1 mb-4">把这 ' + D.terms.length + ' 条词带走</h1>' +
      '<p class="lead mb-24">选好范围与字段，导出成 CSV（Excel 可直接打开）、Markdown、Anki 卡片或 JSON。</p>';

    h += '<div class="card card-pad">' +
      '<div class="field mb-16"><label>范围</label>' +
      '<select class="select" id="expScope">' +
      '<option value="all">全部 ' + D.terms.length + ' 条</option>' +
      '<option value="star">仅我收藏的（' + Object.keys(S.stars).length + ' 条）</option>' +
      SEC.map(function (s) { return '<option value="s' + s.no + '">板块 ' + s.no + ' · ' + esc(s.zh) + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="field mb-16"><label>字段</label><div class="row row-wrap gap-8" id="expFields">' +
      [['en', '英文术语', true], ['zh', '中文', true], ['enDef', '英文定义', true], ['zhDef', '中文解释', true],
      ['eg', '例子', true], ['exam', '考试提示', false], ['ch', '章节', true], ['cat', '类别', false]]
        .map(function (f) {
          return '<label class="chk"><input type="checkbox" value="' + f[0] + '"' + (f[2] ? ' checked' : '') + '><span>' + f[1] + '</span></label>';
        }).join('') + '</div></div>' +
      '<div class="field mb-20"><label>排序</label>' +
      '<select class="select" id="expSort"><option value="ch">按章节顺序</option><option value="az">按英文 A–Z</option><option value="w">按重要度</option></select></div>' +
      '<div class="row row-wrap gap-10">' +
      '<button class="btn btn-primary" data-exp="csv">' + icon('download') + 'CSV（Excel）</button>' +
      '<button class="btn btn-ghost" data-exp="md">' + icon('download') + 'Markdown</button>' +
      '<button class="btn btn-ghost" data-exp="anki">' + icon('download') + 'Anki 卡片</button>' +
      '<button class="btn btn-ghost" data-exp="json">' + icon('download') + 'JSON</button>' +
      '<button class="btn btn-ghost" data-exp="print">' + icon('table') + '打印 / PDF</button>' +
      '</div></div>';

    h += '<div class="mt-24"><div class="micro faint mb-8">预览（前 8 条）</div>' +
      '<div class="card" style="overflow:hidden"><table class="acct"><thead><tr><th>English</th><th>中文</th><th>Chapter</th></tr></thead><tbody id="expPreview"></tbody></table></div></div>';

    var items0 = D.terms.length;
    h += '<div class="card card-pad mt-24"><div class="row gap-8 mb-8">' + icon('info') + '<b class="small">Anki 怎么用</b></div>' +
      '<p class="small muted mb-0">下载的 .txt 是「正面→背面」的制表符格式，在 Anki 里选「导入文件」，' +
      '字段分隔符选 Tab，即可生成 ' + items0 + ' 张术语卡。中文释义在背面，适合考前突击。</p></div>';
    h += '</div>';
    return h;
  };

  function exportTerms() {
    var scope = $('#expScope').value;
    var fields = $$('#expFields input:checked').map(function (i) { return i.value; });
    var sort = $('#expSort').value;
    var items = D.terms.filter(function (t) {
      if (scope === 'star') return !!S.stars[t.id];
      if (scope[0] === 's') {
        var sn = parseInt(scope.slice(1), 10);
        var ch = D.cur.byNo[t.ch];
        return ch && ch.sec === sn;
      }
      return true;
    });
    if (sort === 'az') items.sort(function (a, b) { return a.en.localeCompare(b.en); });
    else if (sort === 'w') items.sort(function (a, b) { return b.w - a.w; });
    else items.sort(function (a, b) { return a.ch - b.ch || a.en.localeCompare(b.en); });
    return { items: items, fields: fields };
  }

  function doExport(kind) {
    var slug = String(window.currentSubject || 'acct');
    var ex = exportTerms();
    var items = ex.items, fields = ex.fields;
    if (!items.length) { toast('没有可导出的条目'); return; }
    var label = { en: 'English', zh: '中文', enDef: 'English Definition', zhDef: '中文解释', eg: 'Example', exam: 'Exam Tip', ch: 'Chapter', cat: 'Category' };

    if (kind === 'print') { window.print(); return; }

    if (kind === 'csv') {
      var rows = [fields.map(function (f) { return label[f]; })];
      items.forEach(function (t) { rows.push(fields.map(function (f) { return t[f] == null ? '' : t[f]; })); });
      U.download(slug + '-glossary.csv', '\uFEFF' + U.toCSV(rows), 'text/csv');
      toast('已导出 ' + items.length + ' 条 CSV');
      return;
    }
    if (kind === 'md') {
      var md = '# Folio · ' + (isEnMode() ? (SUBJ.nameEn || SUBJ.name) + ' glossary' : (SUBJ.name || '') + '中英词汇表') + '\n\n> ' + items.length + ' 条 · ' +
        (isEnMode() ? 'from ' + (SUBJ.nameEn || '') : esc(S_('sourceNote', 'sourceNoteEn') || '')) + '\n\n';
      md += '| ' + fields.map(function (f) { return label[f]; }).join(' | ') + ' |\n';
      md += '|' + fields.map(function () { return '---'; }).join('|') + '|\n';
      items.forEach(function (t) {
        md += '| ' + fields.map(function (f) {
          return String(t[f] == null ? '' : t[f]).replace(/\|/g, '\\|').replace(/\n/g, ' ');
        }).join(' | ') + ' |\n';
      });
      U.download(slug + '-glossary.md', md, 'text/markdown');
      toast('已导出 Markdown');
      return;
    }
    if (kind === 'anki') {
      var tsv = items.map(function (t) {
        var front = t.en + (t.zh ? ' <br><span style="color:#86868b">' + t.zh + '</span>' : '');
        var back = (t.zhDef || '') + (t.enDef ? '<br><br><i>' + t.enDef + '</i>' : '') + (t.eg ? '<br><br>例：' + t.eg : '');
        return front.replace(/\t/g, ' ') + '\t' + back.replace(/\t/g, ' ');
      }).join('\n');
      U.download(slug + '-anki.txt', tsv, 'text/plain');
      toast('已导出 ' + items.length + ' 张 Anki 卡');
      return;
    }
    if (kind === 'json') {
      U.download(slug + '-glossary.json', JSON.stringify(items, null, 2), 'application/json');
      toast('已导出 JSON');
    }
  }

  /* ---------- practice ---------- */
  VIEWS.practice = function (param, query) {
    var q = query || {};
    // active session lives in memory only
    if (window.__quizSession && q.restart !== '1') {
      return '<div class="view-in"><div id="quizMount"></div></div>';
    }
    var chF = q.ch ? parseInt(q.ch, 10) : 0;
    var types = ['mcq', 'tf', 'fill', 'numeric', 'journal', 'table', 'match', 'order', 'short'];
    var typeNames = {
      mcq: '单项选择', tf: '判断对错', fill: '概念填空', numeric: '计算',
      journal: '借贷分录', table: '填表', match: '术语配对', order: '步骤排序', short: '简答'
    };
    var counts = {};
    types.forEach(function (t) { counts[t] = D.qs.filter(function (x) { return x.type === t; }).length; });
    /* 学科不同，题型也不同：数学没有分录/填表题，就别把空题型摆在选择框里 */
    var hasGen = window.GENERATORS || {};
    var hasGenEn = window.GENERATORS_EN || {};
    types = types.filter(function (t) { return counts[t] > 0 || hasGen[t] || hasGenEn[t]; });

    var nZh = D.qs.filter(function (q) { return (q.lang || 'zh') !== 'en'; }).length;
    /* 英文可用题量 = 纯英池 + 尚未派生、但自带 en 的双语题 */
    var enIds = {};
    D.qs.forEach(function (q) { if (q.lang === 'en') enIds[String(q.id).replace(/-en$/, '')] = 1; });
    var nEn = D.qs.filter(function (q) {
      if (q.lang === 'en') return true;
      return window.QuizLang && window.QuizLang.eligible(q) && !enIds[q.id];
    }).length;
    var nReal = D.qs.filter(function (x) { return x.source && x.source.kind === 'real'; }).length;
    var nRealEn = D.qs.filter(function (x) { return x.lang === 'en' && x.source && x.source.kind === 'real'; }).length;
    var lang = store.get('quizLang', 'zh');

    var EN = isEnMode();
    var T = {
      eyebrow: EN ? 'Question bank' : '题库练习',
      head: EN
        ? types.length + ' question types · ' + nZh + ' bilingual / ' + nEn + ' English'
        : types.length + ' 种题型 · 中英 ' + nZh + ' 题 / 纯英 ' + nEn + ' 题',
      lead: EN
        ? 'Pick a language and a scope. English-only uses English stems, options and marking' +
          (Object.keys(D.gen || {}).length ? '; calculations, journal entries and tables are also generated on both sides' : '') + '.'
        : '选语种与范围开始。纯英模式全部使用英文题干与选项，并按英文术语判分' +
          (Object.keys(D.gen || {}).length ? '；计算、分录、填表另有生成器出题，两边都有' : '') + '。',
      langLabel: EN ? 'Question language' : '题库语种',
      biBtn: EN ? 'Bilingual ' + nZh : '中英对照 ' + nZh,
      enBtn: EN ? 'English only ' + nEn : '纯英 English ' + nEn,
      scope: EN ? 'Scope' : '范围',
      whole: EN ? 'Whole book' : '全书混合',
      src: EN ? 'Question source' : '题目来源',
      all: EN ? 'All questions' : '全部题目',
      real: EN ? 'Real exam questions (official answers, ' + nReal + ')' : '只看真题（带官方答案，' + nReal + '）',
      style: EN ? 'Practice-written only' : '只看仿真题',
      type: EN ? 'Type' : '题型',
      allTypes: EN ? 'All types' : '全部题型',
      staticWord: EN ? ' static' : ' 静态',
      genWord: EN ? ' + generated' : ' + 生成',
      genChip: EN ? 'Generated' : '生成式',
      bankChip: EN ? 'Bank' : '题库',
      count: EN ? 'How many' : '题量',
      countUnit: EN ? ' questions' : ' 题',
      mode: EN ? 'Mode' : '模式',
      practice: EN ? 'Instant explanations' : '即时解析（练习）',
      exam: EN ? 'Score at the end' : '交卷后看分（模拟）',
      interleave: EN ? 'Interleaved practice (mixed chapters)' : '交错练习（跨章混合）',
      start: EN ? 'Start practice' : '开始练习',
      wrongBook: EN ? 'Mistakes (' + Object.keys(S.wrong).length + ')' : '错题本（' + Object.keys(S.wrong).length + '）'
    };

    var h = '<div class="view-in"><div class="eyebrow accent">' + T.eyebrow + '</div>' +
      '<h1 class="h1 mb-4">' + T.head + '</h1>' +
      '<p class="lead mb-20">' + T.lead + '</p>';

    h += '<div class="langbar mb-20"><span class="micro faint">' + T.langLabel + '</span>' +
      '<div class="seg" id="quizLangSeg">' +
      '<button data-lang="zh" class="' + (lang === 'zh' ? 'on' : '') + '">' + T.biBtn + '</button>' +
      '<button data-lang="en" class="' + (lang === 'en' ? 'on' : '') + '">' + T.enBtn + '</button>' +
      '</div><span class="micro faint" id="langHint"></span></div>';

    h += '<div class="card card-pad mb-20">' +
      '<div class="grid grid-2 gap-20">' +
      '<div class="field"><label>' + T.scope + '</label><select class="select" id="quizCh">' +
      '<option value="0">' + T.whole + '</option>' +
      CH.map(function (c) { return '<option value="' + c.no + '"' + (chF === c.no ? ' selected' : '') + '>Ch' + c.no + ' · ' + esc(isEnMode() ? c.en : c.zh) + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="field"><label>' + T.src + '</label><select class="select" id="quizSrc">' +
      '<option value="all">' + T.all + '</option>' +
      (nReal ? '<option value="real">' + T.real + '</option>' : '') +
      '<option value="style">' + T.style + '</option>' +
      '</select></div>' +
      '<div class="field"><label>' + T.type + '</label><select class="select" id="quizType">' +
      '<option value="all">' + T.allTypes + '</option>' +
      types.map(function (t) {
        return '<option value="' + t + '">' + (isEnMode() ? (TYPE_NAMES_EN[t] || t) : typeNames[t]) + '（' + counts[t] + T.staticWord + (D.gen[t] ? T.genWord : '') + '）</option>';
      }).join('') + '</select></div>' +
      '<div class="field"><label>' + T.count + '</label><select class="select" id="quizCount">' +
      [5, 10, 15, 20, 40].map(function (n) { return '<option value="' + n + '"' + (n === 10 ? ' selected' : '') + '>' + n + T.countUnit + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="field"><label>' + T.mode + '</label><select class="select" id="quizMode">' +
      '<option value="practice">' + T.practice + '</option>' +
      '<option value="exam">' + T.exam + '</option>' +
      '</select></div>' +
      '</div>' +
      '<div class="row gap-10 mt-20">' +
      '<label class="chk" style="height:36px"><input type="checkbox" id="quizInterleave" checked><span>' + T.interleave + '</span></label>' +
      (nRealEn ? '<label class="chk" style="height:36px"><input type="checkbox" id="quizIncludeEn"' +
        (store.get('includeEnReal', false) ? ' checked' : '') + '><span>' + (isEnMode()
          ? 'Include English-only past papers (' + nRealEn + ')'
          : '包含英文原题（真题 ' + nRealEn + ' 道，无中文译文）') + '</span></label>' : '') +
      '<button class="btn btn-primary" id="startQuiz">' + icon('target') + T.start + '</button>' +
      '<button class="btn btn-ghost" id="startWrong">' + T.wrongBook + '</button>' +
      '</div></div>';

    /* type showcase */
    h += '<div class="grid grid-3 mt-24">' + types.map(function (t) {
      return '<div class="type-card"><div class="type-name">' + (isEnMode() ? (TYPE_NAMES_EN[t] || t) : typeNames[t]) + '</div>' +
        '<div class="type-count tnum">' + counts[t] + '<span class="faint micro">' + T.staticWord + '</span></div>' +
        (D.gen[t] ? '<span class="chip chip-teal">' + T.genChip + '</span>' : '<span class="chip chip-outline">' + T.bankChip + '</span>') +
        '</div>';
    }).join('') + '</div>';

    h += '</div>';
    return h;
  };

  var TYPE_NAMES_EN = { mcq: 'Multiple choice', tf: 'True / false', fill: 'Fill in', numeric: 'Calculation',
    journal: 'Journal entry', table: 'Complete the table', match: 'Matching', order: 'Ordering', short: 'Short answer' };

  /* ---------- wrong（错题本） ---------- */
  var TYPENAME = { mcq: '单项选择', tf: '判断对错', fill: '概念填空', numeric: '计算',
    journal: '借贷分录', table: '填表', match: '术语配对', order: '步骤排序', short: '简答' };

  /* 生成题 id 每次都新，无法按 id 重练；判定只写一处，避免口径不一 */
  var GEN_ID_RE = /^(num|jrn|tbl)-|^(q|en|ex)-[a-z0-9-]*-g\d/;
  function isRetryable(id) { return !GEN_ID_RE.test(String(id)); }

  function wrongEntries() {
    var out = [];
    Object.keys(S.wrong).forEach(function (id) {
      var w = S.wrong[id];
      var snap = w.snap;
      if (!snap) {
        var q = qById[id];
        if (q) snap = { type: q.type, ch: q.ch, stem: q.stem, options: q.options,
          answer: q.answer, explain: q.explain, source: q.source, lang: q.lang || 'zh',
          pick: { kind: 'text', v: '' }, entries: q.entries, head: q.head, rows: q.rows,
          model: q.model, keywords: q.keywords, marks: q.marks };
      }
      if (!snap) return;
      out.push({ id: id, w: w, s: snap });
    });
    out.sort(function (a, b) { return (b.w.at || 0) - (a.w.at || 0); });
    return out;
  }

  function wrongAnswerText(s) {
    var p = s.pick || {};
    if (s.type === 'mcq') {
      if (p.kind === 'idx' && s.options && s.options[p.v] != null) {
        var ord = (s.order && s.order.length === s.options.length)
          ? s.order : s.options.map(function (_, i) { return i; });
        var pos = ord.indexOf(p.v);
        return 'ABCD'[pos < 0 ? p.v : pos] + '. ' + s.options[p.v];
      }
      return '';
    }
    if (s.type === 'tf') {
      if (p.kind === 'tf') return p.v ? '对 True' : '错 False';
      return '';
    }
    if (p.kind === 'rows' && Array.isArray(p.v)) {
      return p.v.map(function (r) { return (r.s === 'dr' ? 'Dr ' : 'Cr ') + r.a + ' ' + r.v; }).join('；');
    }
    return p.v || '';
  }

  function wrongCorrectText(s) {
    if (s.type === 'mcq' && s.options) {
      var ord = (s.order && s.order.length === s.options.length)
        ? s.order : s.options.map(function (_, i) { return i; });
      var pos = ord.indexOf(s.answer);
      return 'ABCD'[pos < 0 ? s.answer : pos] + '. ' + s.options[s.answer];
    }
    if (s.type === 'tf') return s.answer ? '对 True' : '错 False';
    if (s.type === 'journal' && s.entries) {
      return s.entries.map(function (e) { return (e.s === 'dr' ? 'Dr ' : 'Cr ') + e.a + ' ' + U.num(e.v); }).join('；');
    }
    if (s.type === 'fill' && s.answerList) return s.answerList.map(function (a) { return a[0]; }).join(' / ');
    return s.model ? '见下方参考答案' : '';
  }

  VIEWS.wrong = function () {
    var all = wrongEntries();
    var retryable = all.filter(function (e) { return isRetryable(e.id); });
    var h = '<div class="view-in"><div class="spread mb-16"><div>' +
      '<div class="eyebrow accent">错题本</div>' +
      '<h1 class="h1 mb-4">全部错题 · ' + all.length + ' 道</h1>' +
      '<p class="lead" style="max-width:56ch">每道题都留着你当时的选项。绿色的正确答案、红色的是你选的，连同解析一起看，比重做十遍有用。</p>' +
      '</div><div class="row gap-8">' +
      (retryable.length ? '<button class="btn btn-primary btn-sm" id="wrongRetry">重练全部 ' + retryable.length + ' 题</button>' : '') +
      '<button class="btn btn-ghost btn-sm" id="wrongClear">清空</button></div></div>';

    if (!all.length) {
      return h + '<div class="empty">' + icon('check') +
        '<div class="empty-title">还没有错题</div>' +
        '<div class="small muted">去题库练几道，错题会自动收进来。</div>' +
        '<div class="mt-16"><a class="btn btn-ghost" href="' + href('practice') + '">去练习</a></div></div></div>';
    }

    var chs = {};
    all.forEach(function (e) { chs[e.s.ch] = 1; });
    var chList = Object.keys(chs).map(Number).sort(function (a, b) { return a - b; });

    h += '<div class="pill-tabs mb-20" id="wrongChFilter">' +
      '<button class="pill-tab on" data-wc="all">全部 ' + all.length + '</button>' +
      chList.map(function (n) {
        var c = D.cur.byNo[n];
        var cnt = all.filter(function (e) { return e.s.ch === n; }).length;
        return '<button class="pill-tab" data-wc="' + n + '">Ch' + n + ' ' + esc(c ? c.zh : '') + ' ' + cnt + '</button>';
      }).join('') + '</div>';

    h += '<div class="stack gap-12" id="wrongList"></div></div>';
    return h;
  };

  function afterWrong() {
    var all = wrongEntries();
    var list = $('#wrongList');
    var filter = 'all';
    /* 生成题 id 每次不同，无法按 id 重练；只取题库里的静态题 */
    var retryable = all.filter(function (e) { return isRetryable(e.id); });

    function paint() {
      var items = all.filter(function (e) { return filter === 'all' || String(e.s.ch) === String(filter); });
      if (!items.length) { list.innerHTML = '<div class="empty"><div class="empty-title">这个章节没有错题</div></div>'; return; }
      list.innerHTML = items.map(function (e) {
        var s = e.s;
        var mine = wrongAnswerText(s), right = wrongCorrectText(s);
        var body = '';
        if (s.type === 'mcq' && s.options) {
          var ord = (s.order && s.order.length === s.options.length)
            ? s.order : s.options.map(function (_, i) { return i; });
          body = '<div class="wopts">' + ord.map(function (oi, pos) {
            var cls = 'wopt';
            if (oi === s.answer) cls += ' ok';
            else if (s.pick && s.pick.v === oi) cls += ' bad';
            else cls += ' dim';
            var tag = oi === s.answer ? '<span class="wtag ok">正确答案</span>'
              : (s.pick && s.pick.v === oi ? '<span class="wtag bad">你选的</span>' : '');
            return '<div class="' + cls + '"><span class="wkey">' + 'ABCD'[pos] + '</span>' +
              '<span class="flex1">' + inline(s.options[oi]) + '</span>' + tag + '</div>';
          }).join('') + '</div>';
        } else if (s.type === 'tf') {
          body = '<div class="wopts wopts-2">' +
            ['对 True', '错 False'].map(function (label, i) {
              var val = i === 0;
              var cls = 'wopt';
              if (val === s.answer) cls += ' ok';
              else if (s.pick && s.pick.v === val) cls += ' bad';
              else cls += ' dim';
              var tag = val === s.answer ? '<span class="wtag ok">正确答案</span>'
                : (s.pick && s.pick.v === val ? '<span class="wtag bad">你选的</span>' : '');
              return '<div class="' + cls + '"><span class="flex1">' + label + '</span>' + tag + '</div>';
            }).join('') + '</div>';
        } else {
          body = '<div class="wcompare">' +
            '<div class="wcmp bad"><span>你的答案</span><b>' + esc(mine || '（未填）') + '</b></div>' +
            (right ? '<div class="wcmp ok"><span>正确答案</span><b>' + esc(right) + '</b></div>' : '') +
            '</div>';
        }

        return '<div class="wcard"><div class="wcard-head">' +
          '<span class="chip chip-outline micro">' + (TYPENAME[s.type] || s.type) + '</span>' +
          '<span class="micro faint">Ch' + s.ch + (D.cur.byNo[s.ch] ? ' · ' + esc(D.cur.byNo[s.ch].zh) : '') + '</span>' +
          (s.source ? '<span class="chip chip-violet micro">' + esc(srcLabel(s.source)) + '</span>' : '') +
          '<span class="micro faint" style="margin-left:auto">错过 ' + (e.w.n || 1) + ' 次</span>' +
          '<button class="icon-btn" data-wdel="' + e.id + '" title="移出错题本" style="width:26px;height:26px">' + icon('x') + '</button>' +
          '</div>' +
          '<div class="wstem">' + inline(s.stem) + '</div>' + body +
          '<div class="fb-next" style="margin-top:8px"><span class="micro faint">回去重读</span>' +
          '<a class="chip chip-accent" href="#/lesson/' + s.ch + '">第 ' + s.ch + ' 章</a></div>' +
          (s.explain ? '<div class="wexp"><b>解析</b>' + rich(s.explain) + '</div>' : '') +
          (s.model ? '<div class="wexp"><b>参考答案</b>' + rich(s.model) + '</div>' : '') +
          '</div>';
      }).join('');
    }

    var f = $('#wrongChFilter');
    if (f) f.addEventListener('click', function (e) {
      var b = e.target.closest('[data-wc]');
      if (!b) return;
      filter = b.getAttribute('data-wc');
      $$('#wrongChFilter .pill-tab').forEach(function (x) { x.classList.toggle('on', x === b); });
      paint();
    });

    list.addEventListener('click', function (e) {
      var d = e.target.closest('[data-wdel]');
      if (!d) return;
      var delId = d.getAttribute('data-wdel');
      var backup = S.wrong[delId];
      delete S.wrong[delId];
      save();
      refreshWrongBadge();
      render();
      U.toastAction('已移出错题本', '撤销', function () {
        S.wrong[delId] = backup; save(); refreshWrongBadge(); render();
      });
    });

    var rt = $('#wrongRetry');
    if (rt) rt.addEventListener('click', function () {
      var ids = retryable.map(function (e) { return e.id; });
      var lang = qById[ids[0]] && qById[ids[0]].lang === 'en' ? 'en' : 'zh';
      window.Quiz.begin({ ids: ids, count: Math.min(20, ids.length), mode: 'practice', lang: lang });
    });

    var clr = $('#wrongClear');
    if (clr) clr.addEventListener('click', function () {
      var snapshot = JSON.parse(JSON.stringify(S.wrong));
      if (!Object.keys(snapshot).length) { U.toast('错题本已经是空的'); return; }
      S.wrong = {};
      save();
      refreshWrongBadge();
      render();
      U.toastAction('错题本已清空（' + Object.keys(snapshot).length + ' 题）', '撤销', function () {
        S.wrong = snapshot; save(); refreshWrongBadge(); render();
      }, 7000);
    });

    paint();
  }

  /* ---------- reference（公式速查 + 易错点） ---------- */
  VIEWS.reference = function () {
    var nTraps = D.eps.filter(function (e) { return e.trap; }).length;
    return '<div class="view-in"><div class="eyebrow accent">速查</div>' +
      '<h1 class="h1 mb-4">考试时要用的公式，都在这一页</h1>' +
      '<p class="lead mb-20">左边是算的，右边是容易算错的。考前十分钟扫一遍，比再刷十道题有用。</p>' +
      '<div class="pill-tabs mb-20" id="refTabs">' +
      '<button class="pill-tab on" data-ref="formula">公式 ' + D.formulas.length + ' 组</button>' +
      '<button class="pill-tab" data-ref="trap">易错点 ' + nTraps + ' 条</button>' +
      '</div><div id="refBody"></div></div>';
  };

  function afterReference() {
    var body = $('#refBody');
    var tab = 'formula';
    function paint() {
      if (tab === 'formula') {
        var ENF = (window.I18N_EN && window.I18N_EN.formulas) || [];
        body.innerHTML = D.formulas.map(function (g, gi) {
          var eg = ENF[gi] || null;
          return '<div class="fgroup"><div class="fgroup-head"><span class="fgroup-name">' + esc(g.zh) + '</span>' +
            (eg && !isEnMode() ? '<span class="bi-inline">' + esc(eg.group) + '</span>' : '') +
            '<span class="chip chip-outline micro">Ch' + g.ch.join(' / ') + '</span></div>' +
            g.items.map(function (it, ii) {
              var ei = eg && eg.items && eg.items[ii];
              return '<div class="frow"><div class="frow-l"><b>' + esc(it.name) + '</b>' +
                (ei && !isEnMode() ? '<span class="bi-inline">' + esc(ei.name) + '</span>' : '') +
                (it.note ? '<span class="frow-note">' + inline(it.note) + '</span>' : '') +
                (ei && ei.note && !isEnMode() ? '<span class="frow-note bi">' + inline(ei.note) + '</span>' : '') +
                '</div><code class="fform">' + inline(it.f) + '</code></div>';
            }).join('') + '</div>';
        }).join('');
        return;
      }
      /* 易错点：按板块聚合 */
      var h = '';
      SEC.forEach(function (sec) {
        var items = D.eps.filter(function (e) {
          var c = D.cur.byNo[e.ch];
          return c && c.sec === sec.no && e.trap;
        });
        if (!items.length) return;
        h += '<div class="fgroup"><div class="fgroup-head"><span class="path-dot" style="background:' +
          SEC_HUE[sec.no] + '"></span><span class="fgroup-name">板块 ' + sec.no + ' · ' + esc(sec.zh) + '</span>' +
          '<span class="chip chip-outline micro">' + items.length + ' 条</span></div>' +
          items.map(function (e) {
            var xe = enExamPoint(e.id);
            return '<div class="traprow"><span class="traprow-ch">Ch' + e.ch + '</span>' +
              '<div class="traprow-b"><b>' + esc(e.title) + '</b>' +
              (xe && !isEnMode() ? '<span class="bi-inline">' + esc(xe.title) + '</span>' : '') +
              '<span>' + inline(e.trap) + '</span>' +
              (xe && xe.trap && !isEnMode() ? '<span class="bi-inline">' + inline(xe.trap) + '</span>' : '') +
              '</div></div>';
          }).join('') + '</div>';
      });
      body.innerHTML = h;
    }
    $('#refTabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-ref]');
      if (!b) return;
      tab = b.getAttribute('data-ref');
      $$('#refTabs .pill-tab').forEach(function (x) { x.classList.toggle('on', x === b); });
      paint();
    });
    paint();
  }

  /* ---------- methods（command words） ---------- */
  VIEWS.methods = function () {
    var KIND = { recall: '记忆类', calc: '计算与制表', explain: '解释类', evaluate: '评价类' };
    var h = '<div class="view-in"><div class="eyebrow accent">Paper 2 · 答题方法</div>' +
      '<h1 class="h1 mb-4">同一个问题，动词决定怎么答</h1>' +
      '<p class="lead mb-24">指令词（command word）不是客套话，它直接对应评分标准。' +
      '看清题目用的是 State 还是 Explain，比多写两行字有用得多。</p>' +
      '<div class="pill-tabs mb-20" id="cwFilter">' +
      '<button class="pill-tab on" data-cw="all">全部 ' + D.cw.length + '</button>' +
      Object.keys(KIND).map(function (k) {
        var n = D.cw.filter(function (c) { return c.kind === k; }).length;
        return '<button class="pill-tab" data-cw="' + k + '">' + KIND[k] + ' ' + n + '</button>';
      }).join('') + '</div>' +
      '<div id="cwList"></div>' +
      '<div class="card card-pad mt-24"><div class="row gap-8 mb-8">' + icon('tip') +
      '<b class="small">一条通用规则</b></div>' +
      '<p class="small muted mb-0">分值 = 得分点数量。1 分的题写一句，4 分的题至少写两个「原因 + 后果」。' +
      '宁可写短而准，不要写长而空。</p></div>' +
      '</div>';
    return h;
  };

  function afterMethods() {
    var list = $('#cwList');
    var filter = 'all';
    function paint() {
      var items = D.cw.filter(function (c) { return filter === 'all' || c.kind === filter; });
      list.innerHTML = items.map(function (c) {
        return '<div class="cw-card"><div class="cw-head">' +
          '<div><span class="cw-en">' + esc(c.en) + '</span>' +
          '<span class="cw-zh">' + esc(c.zh) + '</span></div>' +
          '<div class="row gap-6"><span class="chip chip-outline micro">' + esc(c.marks) + '</span>' +
          '<span class="chip chip-accent micro">' + esc(c.kind === 'recall' ? '记忆' : c.kind === 'calc' ? '计算' : c.kind === 'explain' ? '解释' : '评价') + '</span></div>' +
          '</div>' +
          '<div class="cw-def">' + inline(c.def) + '</div>' +
          '<div class="cw-grid">' +
          '<div><div class="cw-lab">怎么答</div><div class="cw-body">' + rich(c.how) + '</div></div>' +
          '<div><div class="cw-lab bad">常见失分</div><div class="cw-body">' + rich(c.fail) + '</div></div>' +
          '</div>' +
          '<div class="cw-eg"><div class="cw-lab">例子</div>' +
          '<div class="cw-q">' + inline(c.eg.q) + '</div>' +
          '<div class="cw-a">' + inline(c.eg.a) + '</div></div>' +
          '</div>';
      }).join('');
    }
    $('#cwFilter').addEventListener('click', function (e) {
      var b = e.target.closest('[data-cw]');
      if (!b) return;
      filter = b.getAttribute('data-cw');
      $$('#cwFilter .pill-tab').forEach(function (x) { x.classList.toggle('on', x === b); });
      paint();
    });
    paint();
  }

  /* ---------- exams ---------- */
  VIEWS.exams = function () {
    var h = '<div class="view-in"><div class="eyebrow accent">考点地图</div>' +
      '<h1 class="h1 mb-4">考试到底考什么</h1>' +
      '<p class="lead mb-24">每条考点包含：考什么、怎么考、多少分、常见陷阱。按章节组织。</p>';
    if (!D.eps.length) {
      h += '<div class="empty"><div class="empty-title">考点数据还没加载</div></div>';
    }
    SEC.forEach(function (sec) {
      var eps = D.eps.filter(function (e) {
        var c = D.cur.byNo[e.ch];
        return c && c.sec === sec.no;
      });
      if (!eps.length) return;
      h += '<div class="sec-block"><div class="sec-head">' +
        '<span class="path-dot" style="background:' + SEC_HUE[sec.no] + '"></span>' +
        '<div class="flex1"><div class="sec-title">板块 ' + sec.no + ' · ' + esc(sec.zh) + '</div></div></div>' +
        '<div class="stack gap-10">' + eps.map(function (e) {
          return '<div class="ep-card"><div class="spread mb-8">' +
            '<div class="row gap-8"><span class="chip chip-outline micro">Ch' + e.ch + '</span>' +
            '<b>' + esc(e.title) + '</b></div>' +
            '<span class="chip chip-warn">' + esc(e.paper) + '</span></div>' +
            '<div class="small muted">' + rich(e.body) +
            (enExamPoint(e.id) && !isEnMode() ? '<span class="bi-inline">' + rich(enExamPoint(e.id).body || '') + '</span>' : '') + '</div>' +
            (e.trap ? '<div class="ep-trap">' + icon('alert') + '<span>' + inline(e.trap) + '</span></div>' : '') +
            '</div>';
        }).join('') + '</div></div>';
    });
    h += '</div>';
    return h;
  };

  /* ---------- review (flashcards) ---------- */
  VIEWS.review = function () {
    var qdue = (window.QuizMemory && window.QuizMemory.due) ? window.QuizMemory.due() : [];
    var mem = S.qmem || {};
    var boxes = [0, 0, 0, 0, 0];
    Object.keys(mem).forEach(function (id) { boxes[(mem[id].box || 1) - 1]++; });
    var learned = Object.keys(mem).length;

    var h = '<div class="view-in wrap-narrow"><div class="eyebrow accent">记忆</div>' +
      '<h1 class="h1 mb-4">间隔重复，把该记的焊进脑子</h1>' +
      '<p class="lead mb-20">答对一次进下一盒，答错回到第 1 盒。盒子越深，下次出现得越晚——' +
      '1 天 → 3 天 → 7 天 → 21 天。</p>';

    h += '<div class="card card-pad mb-24"><div class="spread mb-12">' +
      '<b>题目记忆</b><span class="micro faint">已进入记忆 ' + learned + ' 题</span></div>' +
      '<div class="memboxes">' + boxes.map(function (n, i) {
        return '<div class="membox"><span class="membox-n">' + n + '</span>' +
          '<span class="membox-l">盒 ' + (i + 1) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="row gap-10 mt-16">' +
      '<button class="btn btn-primary' + (qdue.length ? '' : '') + '" id="reviewQ"' + (qdue.length ? '' : ' disabled') + '>' +
      icon('refresh') + '复习题目（' + qdue.length + '）</button>' +
      '<span class="micro faint">' + (qdue.length ? '到期题目按盒子由浅到深排序' : '暂时没有到期题目，去练习积累记忆') + '</span>' +
      '</div></div>';

    h += '<div class="spread mb-12"><b>术语闪卡</b>' +
      '<span class="micro faint">Leitner 五盒 · 1 / 2 / 4 / 8 天</span></div>' +
      '<div id="flashMount"></div></div>';
    return h;
  };

  function afterReview() {
    if (window.Flash) window.Flash.mount();
    var btn = $('#reviewQ');
    if (btn) btn.addEventListener('click', function () {
      var ids = window.QuizMemory.due();
      if (!ids.length) { toast('暂时没有到期题目'); return; }
      var lang = ids.length && qById[ids[0]] && qById[ids[0]].lang === 'en' ? 'en' : 'zh';
      window.Quiz.begin({ ids: ids, count: Math.min(20, ids.length), mode: 'practice', lang: lang });
    });
  }

  /* ---------- progress ---------- */
  VIEWS.progress = function () {
    var readCount = CH.filter(function (c) { return isRead(c.no); }).length;
    var answered = 0, correct = 0;
    Object.keys(S.quiz).forEach(function (k) { answered += S.quiz[k].total || 0; correct += S.quiz[k].correct || 0; });
    var cards = Object.keys(S.cards).length;

    var h = '<div class="view-in"><div class="eyebrow accent">学习进度</div>' +
      '<h1 class="h1 mb-24">' + (isEnMode() ? 'Your progress' : '一路学到这里') + '</h1>';

    h += '<div class="grid grid-4 mb-32">' +
      statCard(readCount + '<span class="faint" style="font-size:1rem"> / ' + CH.length + '</span>', '已学完章节') +
      statCard(answered, '累计答题') +
      statCard(answered ? Math.round(correct / answered * 100) + '%' : '—', '正确率') +
      statCard(cards, '已复习卡片') + '</div>';

    h += '<div class="card card-pad mb-24"><div class="spread mb-16"><b>各板块完成度</b>' +
      '<span class="micro faint">按章节数计算</span></div>';
    SEC.forEach(function (sec) {
      var done = sec.chapters.filter(isRead).length;
      var p = Math.round(done / sec.chapters.length * 100);
      h += '<div class="mb-16"><div class="spread mb-4"><span class="small">' + esc(sec.zh) + '</span>' +
        '<span class="micro tnum faint">' + done + '/' + sec.chapters.length + '</span></div>' +
        '<div class="bar"><i style="width:' + p + '%;background:' + SEC_HUE[sec.no] + '"></i></div></div>';
    });
    h += '</div>';

    h += '<div class="card card-pad"><div class="spread mb-16"><b>章节明细</b></div>' +
      '<div class="stack gap-6">' + CH.map(function (c) {
        var st = quizStat(c.no), cp = chapterProgress(c.no);
        return '<div class="prog-row"><span class="chapter-no">' + String(c.no).padStart(2, '0') + '</span>' +
          '<span class="flex1 small">' + esc(c.zh) + '</span>' +
          (st ? '<span class="micro tnum faint" style="width:52px;text-align:right">' + st.rate + '%</span>' : '<span></span>') +
          '<span class="bar" style="width:110px"><i style="width:' + cp + '%"></i></span></div>';
      }).join('') + '</div></div>';

    h += '<div class="mt-24 row gap-10"><button class="btn btn-ghost" id="resetAll">清空全部学习记录</button></div>';
    h += '</div>';
    return h;
  };

  /* ============================================================
     Sheets
     ============================================================ */
  function openTerm(id) {
    var t = termById[id];
    if (!t) return;
    var c = D.cur.byNo[t.ch];
    var rel = (t.rel || []).map(function (r) { return termById[r]; }).filter(Boolean);
    var h = '<div class="sheet-body">' +
      '<div class="spread mb-4"><div>' +
      '<div class="term-sheet-en">' + esc(t.en) + '</div>' +
      '<div class="term-sheet-zh">' + esc(t.zh) + '</div></div>' +
      '<button class="icon-btn" id="starTerm" data-id="' + t.id + '" title="收藏">' +
      icon('pin') + '</button></div>' +
      '<div class="row gap-6 mt-12 mb-20"><span class="chip chip-outline">第 ' + t.ch + ' 章 · ' + esc(c ? c.zh : '') + '</span>' +
      '<span class="chip">' + esc(t.cat) + '</span></div>' +
      '<div class="sheet-sec"><div class="sheet-sec-h">一句人话</div><p class="sheet-p">' + esc(t.zhDef) + '</p></div>' +
      '<div class="sheet-sec"><div class="sheet-sec-h">English definition</div><p class="sheet-p en">' + esc(t.enDef) + '</p></div>' +
      (t.eg ? '<div class="sheet-sec"><div class="sheet-sec-h">例子</div><p class="sheet-p">' + esc(t.eg) + '</p>' +
        (enEgOf(t.id) && !isEnMode() ? '<p class="sheet-p bi-inline">' + esc(enEgOf(t.id)) + '</p>' : '') + '</div>' : '') +
      (t.exam ? '<div class="sheet-sec exam"><div class="sheet-sec-h">' + icon('target') + '考试提示</div><p class="sheet-p">' + esc(t.exam) + '</p>' +
        (enExamOf(t.id) && !isEnMode() ? '<p class="sheet-p bi-inline">' + esc(enExamOf(t.id)) + '</p>' : '') + '</div>' : '') +
      (rel.length ? '<div class="sheet-sec"><div class="sheet-sec-h">相关术语</div><div class="row row-wrap gap-6">' +
        rel.map(function (r) { return '<button class="chip chip-accent" data-term="' + r.id + '">' + esc(r.en) + '</button>'; }).join('') + '</div></div>' : '') +
      '<div class="row gap-10 mt-24"><button class="btn btn-ghost btn-sm" data-term-nav="' + t.id + '" data-dir="-1">上一个</button>' +
      '<button class="btn btn-ghost btn-sm" data-term-nav="' + t.id + '" data-dir="1">下一个</button>' +
      '<a class="btn btn-quiet btn-sm" href="' + href('lesson', String(t.ch)) + '">去学这一章</a></div>' +
      '</div>';
    showSheet(h);
  }

  var sheetHost = null;
  function showSheet(inner, wide) {
    closeSheet();
    var d = document.createElement('div');
    d.className = 'scrim';
    d.innerHTML = '<div class="sheet' + (wide ? ' sheet-wide' : '') + '">' + inner + '</div>';
    d.addEventListener('click', function (e) { if (e.target === d) closeSheet(); });
    document.body.appendChild(d);
    sheetHost = d;
    return d;
  }
  function closeSheet() {
    if (sheetHost) { sheetHost.remove(); sheetHost = null; }
  }

  /* ============================================================
     Command palette
     ============================================================ */
  function openSearch() {
    var h = '<div class="sheet-head" style="padding:12px 18px">' + icon('search') +
      '<input class="cmdk-input" id="cmdkInput" placeholder="搜索章节、术语、考点…" autocomplete="off">' +
      '<kbd class="micro faint">ESC</kbd></div>' +
      '<div class="cmdk-results" id="cmdkResults"></div>';
    var d = showSheet(h, true);
    var input = $('#cmdkInput', d);
    var res = $('#cmdkResults', d);
    input.focus();

    function paint() {
      var k = input.value.trim().toLowerCase();
      var hits = [];
      if (!k) {
        hits = CH.slice(0, 6).map(function (c) {
          return { kind: 'lesson', title: 'Ch' + c.no + ' · ' + c.zh, sub: c.en, no: c.no, icon: 'book' };
        });
        hits.push({ kind: 'view', title: '中英词库', sub: '浏览全部术语', view: 'glossary', icon: 'layers' });
        hits.push({ kind: 'view', title: '术语词云', sub: '按权重可视化', view: 'cloud', icon: 'cloud' });
      } else {
        CH.forEach(function (c) {
          if ((c.zh + ' ' + c.en).toLowerCase().indexOf(k) >= 0)
            hits.push({ kind: 'lesson', title: 'Ch' + c.no + ' · ' + c.zh, sub: c.en, no: c.no, icon: 'book' });
        });
        D.terms.forEach(function (t) {
          if ((t.en + ' ' + t.zh + ' ' + (t.zhDef || '')).toLowerCase().indexOf(k) >= 0)
            hits.push({ kind: 'term', title: t.en + ' · ' + t.zh, sub: (t.zhDef || '').slice(0, 46), id: t.id, icon: 'layers' });
        });
        D.eps.forEach(function (e) {
          if ((e.title + ' ' + (e.body || '')).toLowerCase().indexOf(k) >= 0)
            hits.push({ kind: 'lesson', title: e.title, sub: '考点 · Ch' + e.ch, no: e.ch, icon: 'flag' });
        });
      }
      res.innerHTML = hits.slice(0, 14).map(function (it, i) {
        return '<button class="hit' + (i === 0 ? ' sel' : '') + '" data-hit="' + i + '">' +
          '<span class="hit-icon">' + icon(it.icon) + '</span>' +
          '<span class="hit-main"><span class="hit-title">' + esc(it.title) + '</span>' +
          '<span class="hit-sub">' + esc(it.sub || '') + '</span></span></button>';
      }).join('') || '<div class="empty"><div class="empty-title">没有结果</div></div>';
      res._hits = hits.slice(0, 14);
    }
    input.addEventListener('input', paint);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = res.querySelector('.hit');
        if (first) first.click();
      }
    });
    res.addEventListener('click', function (e) {
      var b = e.target.closest('.hit');
      if (!b) return;
      var it = res._hits[parseInt(b.getAttribute('data-hit'), 10)];
      closeSheet();
      if (it.kind === 'term') openTerm(it.id);
      else if (it.kind === 'view') go(href(it.view));
      else go(href('lesson', String(it.no)));
    });
    paint();
  }

  /* ============================================================
     Router
     ============================================================ */
  function errorCard(where, err) {
    return '<div class="view-in"><div class="card card-pad" style="max-width:640px;margin:8vh auto">' +
      '<div class="row gap-8 mb-12">' + icon('alert') + '<b>这个页面没能正常显示</b></div>' +
      '<p class="small muted">视图 <code>' + esc(where) + '</code> 渲染时出错。你的学习记录没有丢失。' +
      '可以先刷新；若反复出现，把下面的信息发给我。</p>' +
      '<pre class="errbox">' + esc((err && (err.stack || err.message)) || String(err)) + '</pre>' +
      '<div class="row gap-10 mt-16"><button class="btn btn-primary" onclick="location.reload()">刷新页面</button>' +
      '<a class="btn btn-ghost" href="#/home">回到首页</a></div></div></div>';
  }

  function render() {
    var r = U.parseHash();
    /* 未知路由：回到首页并把地址栏改干净，别留一个打不开的 hash */
    if (!VIEWS[r.view]) {
      r = { view: 'home', param: null, query: {} };
      try { history.replaceState(null, '', '#/home'); } catch (e) { location.hash = '#/home'; }
    }
    var fn = VIEWS[r.view] || VIEWS.home;
    var host = $('#view');
    try {
      host.innerHTML = fn(r.param, r.query);
    } catch (err) {
      console.error('[render]', r.view, err);
      host.innerHTML = errorCard(r.view, err);
      return;
    }
    highlightNav();
    window.scrollTo(0, 0);
    /* 每个视图的挂载逻辑单独兜底，一个坏不影响其他 */
    var steps = [
      function () { if (r.view === 'lesson') afterLesson(parseInt(r.param, 10)); },
      function () { if (r.view === 'glossary') afterGlossary(); },
      function () { if (r.view === 'cloud' && window.Cloud) window.Cloud.mount(); },
      function () { if (r.view === 'export') afterExport(); },
      function () { if (r.view === 'practice') afterPractice(r); },
      function () { if (r.view === 'wrong') afterWrong(); },
      function () { if (r.view === 'methods') afterMethods(); },
      function () { if (r.view === 'reference') afterReference(); },
      function () { if (r.view === 'review') afterReview(); },
      function () { if (r.view === 'progress') afterProgress(); },
      function () { if (r.view === 'home') afterHome(); }
    ];
    steps.forEach(function (fn2) {
      try { fn2(); } catch (e) { console.error('[mount]', r.view, e); }
    });
  }

  function afterHome() {
    var big = $('.ring[data-big]');
    if (big) {
      var v = parseInt(big.getAttribute('data-ring'), 10) || 0;
      var r = 46, c = 2 * Math.PI * r;
      big.innerHTML = '<svg width="118" height="118" viewBox="0 0 118 118">' +
        '<circle class="ring-track" cx="59" cy="59" r="' + r + '" fill="none" stroke-width="7"/>' +
        '<circle class="ring-fill" cx="59" cy="59" r="' + r + '" fill="none" stroke-width="7" ' +
        'stroke-dasharray="' + c + '" stroke-dashoffset="' + (c - c * v / 100) + '"/></svg>' +
        '<div class="ring-label"><b>' + v + '%</b><span>OVERALL</span></div>';
    }
  }

  function afterExport() {
    function paint() {
      var ex = exportTerms();
      $('#expPreview').innerHTML = ex.items.slice(0, 8).map(function (t) {
        return '<tr><td>' + esc(t.en) + '</td><td>' + esc(t.zh) + '</td>' +
          '<td class="num">Ch' + t.ch + '</td></tr>';
      }).join('') || '<tr><td colspan="3" class="faint">没有条目</td></tr>';
    }
    ['#expScope', '#expSort'].forEach(function (s) { $(s).addEventListener('change', paint); });
    $$('#expFields input').forEach(function (i) { i.addEventListener('change', paint); });
    $$('[data-exp]').forEach(function (b) {
      b.addEventListener('click', function () { doExport(b.getAttribute('data-exp')); });
    });
    paint();
  }

  function afterPractice(r) {
    if (window.__quizSession) {
      window.Quiz.mount($('#quizMount'), window.__quizSession);
      return;
    }
    var seg = $('#quizLangSeg');
    var hint = $('#langHint');
    function currentLang() {
      var on = $('#quizLangSeg .on');
      return on ? on.getAttribute('data-lang') : 'zh';
    }
    function paintHint() {
      if (!hint) return;
      var l = currentLang();
      hint.textContent = l === 'en'
        ? '英文题干 · 英文选项 · 英文解析'
        : '中文讲解 · 保留英文术语';
    }
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      $$('#quizLangSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      store.set('quizLang', b.getAttribute('data-lang'));
      paintHint();
    });
    paintHint();

    var start = $('#startQuiz');
    if (start) start.addEventListener('click', function () {
      var ch = parseInt($('#quizCh').value, 10);
      var type = $('#quizType').value;
      var count = parseInt($('#quizCount').value, 10);
      var mode = $('#quizMode').value;
      if ($('#quizIncludeEn')) store.set('includeEnReal', $('#quizIncludeEn').checked);
      window.Quiz.begin({
        ch: ch, type: type, count: count, mode: mode, wrong: false, lang: currentLang(),
        src: $('#quizSrc') ? $('#quizSrc').value : 'all',
        includeEn: $('#quizIncludeEn') ? $('#quizIncludeEn').checked : false,
        interleave: ch === 0 && $('#quizInterleave') && $('#quizInterleave').checked
      });
    });
    var sw = $('#startWrong');
    if (sw) sw.addEventListener('click', function () {
      window.Quiz.begin({ ch: 0, type: 'all', count: 20, mode: 'practice', wrong: true, lang: currentLang() });
    });
  }

  function bindOnboardReplay() {
    var b = $('#replayOnboard');
    if (!b) return;
    b.addEventListener('click', function () {
      closeSheet();
      if (window.Onboard) window.Onboard.reset();
    });
  }

  function afterProgress() {
    var b = $('#resetAll');
    if (b) b.addEventListener('click', function () {
      if (!confirm('确定清空所有学习记录？此操作不可撤销。')) return;
      store.del('state');
      /* 深拷贝并回挂 window.App.S：只重绑局部变量的话，
         quiz.js 通过 App.S 拿到的还是旧对象，清空会被下一次作答写回来。 */
      S = JSON.parse(JSON.stringify(DEFAULT_STATE));
      window.App.S = S;
      renderRail(); render();
      toast('已清空');
    });
  }

  /* ============================================================
     Global events
     ============================================================ */
  function bindGlobal() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-term]');
      if (t) { e.preventDefault(); openTerm(t.getAttribute('data-term')); return; }

      var nav = e.target.closest('[data-term-nav]');
      if (nav) {
        var curId = nav.getAttribute('data-term-nav');
        var dir = parseInt(nav.getAttribute('data-dir'), 10);
        var idx = D.terms.findIndex(function (x) { return x.id === curId; });
        var nt = D.terms[idx + dir];
        if (nt) openTerm(nt.id);
        return;
      }

      var star = e.target.closest('#starTerm');
      if (star) {
        var id = star.getAttribute('data-id');
        if (S.stars[id]) { delete S.stars[id]; toast('已取消收藏'); }
        else { S.stars[id] = 1; toast('已收藏'); }
        save(); star.style.color = S.stars[id] ? 'var(--warn)' : ''; return;
      }

      var lf = e.target.closest('[data-learn-filter]');
      if (lf) {
        store.set('learnFilter', lf.getAttribute('data-learn-filter'));
        render(); return;
      }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); openSearch();
      }
      if (e.key === 'Escape') closeSheet();
    });

    var searchBtn = $('#searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', openSearch);

    document.addEventListener('click', function (e) {
      if (e.target.closest('#checkUpdate')) {
        e.preventDefault();
        if (window.LedgerUpdate) window.LedgerUpdate.manual();
        return;
      }
      if (e.target.closest('#replayOnboard')) {
        closeSheet();
        if (window.Onboard) window.Onboard.reset();
      }
    });

    var settingsBtn = $('#settingsBtn');
    if (settingsBtn) settingsBtn.addEventListener('click', openSettings);

    var themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set('theme', next);
      applyAccent();
      renderTopbarInto();
    });

    var railToggle = $('#railToggle');
    if (railToggle) railToggle.addEventListener('click', function () {
      $('.rail').classList.toggle('open');
    });
  }

  function renderTopbarInto() {
    var host = $('#topbarHost');
    if (host) host.innerHTML = renderTopbar();
    // rebind
    var s = $('#searchBtn'); if (s) s.addEventListener('click', openSearch);
    /* 语言开关由 i18n.js 注入，顶栏 innerHTML 一换就没了，必须让它补回 */
    if (window.I18N && window.I18N.paint) window.I18N.paint();
    var thb = document.getElementById('themeBtn');
    if (thb) thb.style.display = (skinId() === 'warm' || skinId() === 'book') ? '' : 'none';
    var sb = $('#settingsBtn'); if (sb) sb.addEventListener('click', openSettings);
    var tb = $('#themeBtn'); if (tb) tb.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set('theme', next);
      applyAccent();
      renderTopbarInto();
    });
  }

  var origHome = VIEWS.home, origLearn = VIEWS.learn;

  /* 书版式接管首页与目录（必须在所有视图定义之后） */
  applySkinViews();

  /* ============================================================
     Boot
     ============================================================ */
  /* ---------- 学科切换 ---------- */
  function switchSubject(id) {
    if (!window.SUBJECT_META || !window.SUBJECT_META[id]) return;
    try { localStorage.setItem('desk.subject', id); } catch (e) {}
    var base = location.href.split('#')[0].split('?')[0];
    location.replace(base + '?sub=' + id);
  }

  function showSubjectMenu() {
    var old = document.getElementById('subjectMenu');
    if (old) { old.remove(); return; }
    var box = document.createElement('div');
    box.id = 'subjectMenu';
    box.setAttribute('data-no-i18n', '1');
    box.style.cssText = 'position:fixed;z-index:9998;background:var(--surface,#fff);border:1px solid var(--line);' +
      'border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.18);padding:8px;min-width:230px';
    var btn = document.getElementById('subjectBtn');
    if (btn) {
      var r = btn.getBoundingClientRect();
      box.style.top = (r.bottom + 8) + 'px';
      box.style.left = Math.max(12, r.right - 230) + 'px';
    }
    box.innerHTML = (window.SUBJECT_ORDER || ['acct', 'math']).map(function (id) {
      var m = window.SUBJECT_META[id];
      var on = id === (window.currentSubject || 'acct');
      return '<button data-sub="' + id + '" style="display:flex;width:100%;gap:10px;align-items:center;' +
        'padding:9px 10px;border:0;border-radius:10px;cursor:pointer;text-align:left;background:' +
        (on ? 'var(--accent-soft)' : 'transparent') + '">' +
        '<b style="font-size:13px">' + esc(m.name) + '</b>' +
        '<span style="font-size:11px;opacity:.6">' + esc(m.code) + '</span>' +
        '<span style="margin-left:auto;font-size:11px;opacity:.55">' + esc(m.nameEn) + '</span></button>';
    }).join('');
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sub]');
      if (!b) return;
      switchSubject(b.getAttribute('data-sub'));
    });
    setTimeout(function () {
      document.addEventListener('click', function close(ev) {
        if (!ev.target.closest('#subjectMenu') && !ev.target.closest('#subjectBtn')) {
          var m = document.getElementById('subjectMenu');
          if (m) m.remove();
          document.removeEventListener('click', close);
        }
      });
    }, 0);
  }

  function boot() {
    var saved = store.get('theme', 'auto');
    var theme = saved;
    if (saved === 'auto') {
      theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', theme);
    applySkin();
    applyAccent();

    store.migrate();
    $('#topbarHost').innerHTML = renderTopbar();
    if ($('#topbarHost').querySelector('#subjectBtn')) {
      $('#topbarHost').querySelector('#subjectBtn').addEventListener('click', showSubjectMenu);
    }
    renderRail();
    bindGlobal();

    // show rail toggle on small screens
    var checkW = function () {
      var btn = $('#railToggle');
      if (btn) btn.style.display = window.innerWidth <= 900 ? 'grid' : 'none';
    };
    checkW();
    window.addEventListener('resize', checkW);

    window.addEventListener('error', function (e) {
      console.error('[uncaught]', e.error || e.message);
    });
    window.addEventListener('unhandledrejection', function (e) {
      console.error('[unhandled promise]', e.reason);
    });

    window.addEventListener('hashchange', render);
    if (!location.hash) location.replace('#/home');
    render();
    if (window.Onboard) window.Onboard.maybe();

    // mobile: close rail after nav
    document.addEventListener('click', function (e) {
      if (e.target.closest('.rail-link')) $('.rail').classList.remove('open');
    });
  }

  /* expose for quiz/flash */
  window.App = {
    D: D, S: S, save: save, recordAnswer: recordAnswer, markRead: markRead,
    termById: termById, lessonByNo: lessonByNo, qById: qById,
    render: render, openTerm: openTerm, closeSheet: closeSheet, showSheet: showSheet,
    refreshShell: function () {
      var host = $('#topbarHost');
      if (host) {
        host.innerHTML = renderTopbar();
        var sb = host.querySelector('#subjectBtn');
        if (sb) sb.addEventListener('click', showSubjectMenu);
      }
      renderRail();
      highlightNav();
      render();
    },
    rich: rich, srcLabel: srcLabel, refreshWrongBadge: refreshWrongBadge, langMode: langMode, masteryOf: masteryOf, SC: { CH: CH, SEC: SEC, SEC_HUE: SEC_HUE },
    isRead: isRead, chapterProgress: chapterProgress, quizStat: quizStat
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
