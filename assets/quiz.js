/* ============================================================
   quiz.js — 九种题型的答题引擎
   ============================================================ */
(function () {
  'use strict';

  var U = window.U;
  var $ = U.$, $$ = U.$$, esc = U.esc, inline = U.inline, icon = U.icon;

  var TYPE_NAME = {
    mcq: '单项选择', tf: '判断对错', fill: '概念填空', numeric: '计算',
    journal: '借贷分录', table: '填表', match: '术语配对', order: '步骤排序', short: '简答'
  };
  var TYPE_NAME_EN = {
    mcq: 'Multiple choice', tf: 'True / false', fill: 'Fill in', numeric: 'Calculation',
    journal: 'Journal entry', table: 'Complete the table', match: 'Matching',
    order: 'Ordering', short: 'Short answer'
  };
  /* 语言判定：既要看本场配置，也要看全局语言开关。
     出题池在全局英文模式下会被强制成英文，若这里只看 cfg.lang，
     就会出现「英文题干 + 中文按钮」的混搭。 */
  function isEn() {
    if (window.I18N && window.I18N.isEn()) return true;
    return !!(session && session.cfg && session.cfg.lang === 'en');
  }
  function tn(t) { return isEn() ? (TYPE_NAME_EN[t] || t) : (TYPE_NAME[t] || t); }
  function L(en, zh) { return isEn() ? en : zh; }

  var TYPE_HINT = {
    mcq: '选一个最合适的', tf: '判断下面这句话对不对', fill: '在空格里填术语（中英文都接受）',
    numeric: '算出数字，不用写单位', journal: '为下面的交易编制分录：选科目、选借贷、填金额',
    table: '把空格填上', match: '左右各点一个，配对', order: '把步骤排成正确顺序',
    short: '自己写，再看参考答案对照'
  };
  var TYPE_HINT_EN = {
    mcq: 'Pick the best answer', tf: 'Is the statement true or false?',
    fill: 'Type the term in the blanks (Chinese or English accepted)',
    numeric: 'Work out the number — no units needed',
    journal: 'Build the journal entry: pick accounts, pick Dr/Cr, type the amounts',
    table: 'Fill in the blank cells', match: 'Click one on each side to pair them',
    order: 'Put the steps in the correct order',
    short: 'Write your own answer, then compare with the model answer'
  };
  function TH(t) { return isEn() ? (TYPE_HINT_EN[t] || '') : (TYPE_HINT[t] || ''); }

  function D() { return window.App.D; }
  function S() { return window.App.S; }

  /* ---------------- session ---------------- */
  var session = null;
  var mountEl = null;

  /* 出题池：同一题在「冷却期」内不再出现，跨场次也不连出 */
  var COOLDOWN = 6 * 60 * 60 * 1000;   // 6 小时内不重复同一道静态题

  /* 题目记忆曲线：盒 1–5，间隔 4 小时 / 1 天 / 3 天 / 7 天 / 21 天 */
  var Q_INTERVAL = [4 * 3600e3, 1 * 864e5, 3 * 864e5, 7 * 864e5, 21 * 864e5];
  function qmem(id) {
    var S_ = S();
    if (!S_.qmem) S_.qmem = {};
    return S_.qmem[id];
  }
  function updateMemory(q, ok) {
    if (q._gen) return;                    // 生成题 id 每次不同，不参与记忆
    var S_ = S();
    if (!S_.qmem) S_.qmem = {};
    var m = S_.qmem[q.id] || { box: 1, right: 0, wrong: 0 };
    m.box = ok ? Math.min(5, (m.box || 1) + 1) : 1;
    if (ok) m.right = (m.right || 0) + 1; else m.wrong = (m.wrong || 0) + 1;
    m.at = Date.now();
    m.due = Date.now() + Q_INTERVAL[m.box - 1];
    S_.qmem[q.id] = m;
    /* 上限 800 条：按到期时间淘汰最旧的，避免多年后写满 localStorage */
    var keys = Object.keys(S_.qmem);
    if (keys.length > 800) {
      keys.sort(function (a, b) { return (S_.qmem[a].due || 0) - (S_.qmem[b].due || 0); });
      keys.slice(0, keys.length - 800).forEach(function (k) { delete S_.qmem[k]; });
    }
    window.App.save();
  }
  function dueQuestionIds() {
    var S_ = S(), now = Date.now(), out = [];
    Object.keys(S_.qmem || {}).forEach(function (id) {
      var m = S_.qmem[id];
      if (m && m.due <= now) out.push(id);
    });
    out.sort(function (a, b) { return S_.qmem[a].box - S_.qmem[b].box; });
    return out;
  }
  window.QuizMemory = { due: dueQuestionIds, Q_INTERVAL: Q_INTERVAL };

  function seenAt(id) {
    var m = S().seen;
    return (m && m[id]) || 0;
  }
  function markSeen(ids) {
    var S_ = S();
    S_.seen = S_.seen || {};
    var now = Date.now();
    ids.forEach(function (id) { S_.seen[id] = now; });
    /* 只保留最近 600 条，避免无限增长 */
    var keys = Object.keys(S_.seen);
    if (keys.length > 600) {
      keys.sort(function (a, b) { return S_.seen[a] - S_.seen[b]; });
      keys.slice(0, keys.length - 600).forEach(function (k) { delete S_.seen[k]; });
    }
    window.App.save();
  }

  /* id → 题目 的索引：题库上千道以后，每次 find 全表扫一遍会让出题卡顿 */
  var ID_INDEX = null, ID_INDEX_OF = null;
  function byId() {
    var qs = D().qs;
    if (ID_INDEX_OF !== qs || !ID_INDEX) {
      ID_INDEX = new Map();
      qs.forEach(function (q) { if (q && q.id != null) ID_INDEX.set(q.id, q); });
      ID_INDEX_OF = qs;
    }
    return ID_INDEX;
  }
  function qOf(id) { return byId().get(id) || null; }

  /* ---- 英文可用性：双语题本身就有 en 字段，英文模式应当能直接用它 ---- */
  function enEligible(q) {
    if (!q || !q.en || !q.en.stem) return false;
    if (q.type === 'mcq') return Array.isArray(q.en.options) && q.en.options.length === (q.options || []).length;
    if (q.type === 'fill') return Array.isArray(q.en.answers) && q.en.answers.length > 0;
    return q.type === 'tf' || q.type === 'numeric';
  }
  function asEnglish(q) {
    if (!q || q.lang === 'en') return q;
    var c = Object.assign({}, q);
    c.stem = q.en.stem;
    if (q.en.options) c.options = q.en.options.slice();
    if (q.en.explain) c.explain = q.en.explain;
    if (q.en.answers) c.answers = q.en.answers;
    c.lang = 'en';
    c._fromBi = true;
    return c;
  }
  window.QuizLang = { eligible: enEligible, asEnglish: asEnglish };

  function poolFor(cfg) {
    var Dd = D();
    /* 全站切到英文时，出题池也必须走英文，否则题干会漏出中文 */
    var forced = !!(window.I18N && window.I18N.isEn());
    var lang = (forced || cfg.lang === 'en') ? 'en' : 'zh';

    /* 记忆复习：按给定题号取题，不打乱、不受冷却限制 */
    if (cfg.ids && cfg.ids.length) {
      var listed = [];
      cfg.ids.forEach(function (id) {
        var q = qOf(id);
        if (q) listed.push(q);
      });
      return listed.slice(0, cfg.count || listed.length);
    }
    var now = Date.now();
    function langOk(q) {
      var ql = q.lang || 'zh';
      if (lang === 'en') {
        if (ql === 'en') return true;
        if (!enEligible(q)) return false;
        /* 纯英池里已有 id-en 副本时，不再把双语原题也算一遍 */
        return !byId().has(q.id + '-en');
      }
      /* 中文模式默认只出中英对照题；打开开关后，把英文原题（真题层）也放进池子，
         题干保持英文原文——这比假装有中译更诚实，也让可用题量翻倍。 */
      if (ql === 'en') return !!cfg.includeEn && !!(q.source && q.source.kind === 'real');
      return true;
    }

    /* 错题本模式：只取错题，按错得多的优先 */
    if (cfg.wrong) {
      var wl = [];
      Object.keys(S().wrong).forEach(function (id) {
        var q = qOf(id);
        if (q && langOk(q)) wl.push(q);
      });
      wl.sort(function (a, b) { return ((S().wrong[b.id] || {}).n || 0) - ((S().wrong[a.id] || {}).n || 0); });
      return wl.slice(0, cfg.count || 20);
    }

    var types = cfg.type === 'all' ? null : cfg.type;
    var all = [];
    Dd.qs.forEach(function (q) {
      if (cfg.ch && q.ch !== cfg.ch) return;
      if (types && q.type !== types) return;
      if (!langOk(q)) return;
      if (cfg.src === 'real' && !(q.source && q.source.kind === 'real')) return;
      if (cfg.src === 'style' && q.source && q.source.kind === 'real') return;
      all.push(q);
    });

    /* 交错练习放到「选出题之后」再做顺序重排。
       旧实现先轮转分组，随后又被难度排序与新鲜度排序整段覆盖，
       最后还打乱一次——复选框实际没有任何效果。 */

    /* 难度自适应：连对 3 题以上优先给更高层级；否则优先 L1–L2。
       S().streak 是连击记录对象（{last, days}），拿它和数字比较恒为 false，
       自适应于是永远停在 L1。这里改用本场连对的数字 recentStreak。 */
    var run = Number(S().recentStreak) || 0;
    var target = run >= 3 ? 3 : (run >= 1 ? 2 : 1);
    all.sort(function (a, b) {
      var da = Math.abs((a.level || 1) - target), db = Math.abs((b.level || 1) - target);
      return da - db || (seenAt(a.id) - seenAt(b.id));
    });

    /* 去重排序：越久没出现越靠前；冷却期内的先排除，除非不够用 */
    function byFreshness(a, b) { return seenAt(a.id) - seenAt(b.id); }
    var fresh = all.filter(function (q) { return now - seenAt(q.id) > COOLDOWN; });
    var stale = all.filter(function (q) { return now - seenAt(q.id) <= COOLDOWN; });
    fresh.sort(byFreshness);
    stale.sort(byFreshness);

    var picked = [];
    if (fresh.length >= cfg.count) {
      picked = fresh.slice(0, cfg.count);
    } else {
      picked = fresh.concat(stale).slice(0, Math.min(cfg.count, all.length));
    }
    /* 再打乱，避免「按时间顺序」的规律感 */
    picked = U.shuffle(picked);

    /* 不足部分用生成题补齐；同一场次内按签名去重，避免近似重复 */
    var need = cfg.count - picked.length;
    var genTypes = ['numeric', 'journal', 'table'];
    var wanted = cfg.type === 'all' ? null : cfg.type;
    var genSrc = lang === 'en' ? (window.GENERATORS_EN || {}) : Dd.gen;
    var canGen = genTypes.filter(function (g) { return (!wanted || wanted === g) && genSrc[g]; });

    if (need > 0 && canGen.length) {
      var sigs = {};
      var genPool = [];
      var tries = 0;
      while (genPool.length < need && tries < need * 12) {
        tries++;
        var g = canGen[genPool.length % canGen.length];
        var chsAll = (window.CURRICULUM && window.CURRICULUM.chapters) || [];
        var ch = cfg.ch || (chsAll.length ? chsAll[Math.floor(Math.random() * chsAll.length)].no
                                          : 1);
        try {
          var made = genSrc[g]({ ch: ch });
          if (!made) continue;
          /* 签名：题型 + 题干数字序列，相同即视为同一题 */
          var sig = made.type + '|' + String(made.stem).replace(/[^0-9]/g, ',');
          if (sigs[sig]) continue;
          sigs[sig] = 1;
          made._gen = true;
          genPool.push(made);
        } catch (e) { /* 单个生成器失败不影响整场 */ }
      }
      picked = picked.concat(genPool.slice(0, need));
    }

    /* 错题回流：把到期的错题按 1/4 比例插回本场，强制重逢 */
    if (!cfg.wrong && !cfg.ids && picked.length >= 4) {
      var due = Object.keys(S().wrong || {}).filter(function (id) {
        var w = S().wrong[id];
        var q = qOf(id);
        if (!q || !langOk(q)) return false;
        var gap = (w.n || 1) >= 3 ? 0 : 864e5 * Math.min(7, w.n || 1);
        return (Date.now() - (w.at || 0)) >= gap;
      });
      var inPicked = new Set(picked);
      U.shuffle(due).slice(0, Math.max(1, Math.floor(picked.length / 4))).forEach(function (id) {
        var q = qOf(id);
        if (q && !inPicked.has(q)) { picked.push(q); inPicked.add(q); }
      });
      picked = U.shuffle(picked).slice(0, cfg.count);
    }

    if (cfg.interleave) picked = interleaveOrder(picked);

    markSeen(picked.filter(function (q) { return !q._gen; }).map(function (q) { return q.id; }));
    return picked;
  }
  /* 交错练习：把选出的题按章轮转重排，尽量不让相邻两题同章。
     只改顺序、不改题目集合，选择策略（难度、新鲜度、冷却）保持原样。 */
  function interleaveOrder(list) {
    var buckets = {}, order = [];
    list.forEach(function (q) {
      var k = q.ch;
      if (!buckets[k]) { buckets[k] = []; order.push(k); }
      buckets[k].push(q);
    });
    if (order.length < 2) return list;
    U.shuffle(order);
    var out = [], guard = 0;
    while (out.length < list.length && guard++ < list.length * 4) {
      var moved = false;
      for (var i = 0; i < order.length; i++) {
        var b = buckets[order[i]];
        if (!b.length) continue;
        out.push(b.shift());
        moved = true;
      }
      if (!moved) break;
    }
    return out;
  }

  function begin(cfg) {
    var wantEn = (cfg && cfg.lang === 'en') || !!(window.I18N && window.I18N.isEn());
    var items = poolFor(cfg);
    if (wantEn) items = items.map(asEnglish);
    if (!items.length) {
      var el0 = document.getElementById('quizMount') || document.getElementById('view');
      if (el0) el0.innerHTML = '<div class="empty">' + U.icon('search') +
        '<div class="empty-title">' + L('No questions for this combination yet', '这个组合暂时没有题目') + '</div>' +
        '<div class="small muted">' + L('Try another question type, switch the scope to the whole book, or change the question language.', '换一个题型、把范围改成「全书混合」，或切换题库语种。') + '</div>' +
        '<div class="mt-16"><a class="btn btn-ghost" href="#/practice">' + L('Choose again', '重新选择') + '</a></div></div>';
      return;
    }
    /* 选项顺序在每次出题时打乱：题库里正确答案原来 74% 落在 B，
       学生选 B 就能蒙对大半。打乱后位置不再有信息量。 */
    items.forEach(function (q) {
      if (q && q.type === 'mcq' && q.options && q.options.length) {
        q._order = U.shuffle(q.options.map(function (_, i) { return i; }));
      }
    });

    session = {
      cfg: cfg, items: items, idx: 0, results: [], mode: cfg.mode || 'practice',
      startedAt: Date.now(), streak: 0, best: 0
    };
    window.__quizSession = session;
    if (location.hash.indexOf('/practice') < 0) location.hash = '#/practice';
    else window.App.render();
    render();
    window.scrollTo(0, 0);
  }

  /* ---------------- render ---------------- */
  function mount(el, sess) {
    if (sess) session = sess;
    mountEl = el;
    render();
  }

  /* 答题点位图：一眼看到整组题的进度与对错 */
  function dotMap() {
    var h = '<div class="qdots">';
    session.items.forEach(function (q, i) {
      var cls = 'qdot';
      var r = session.results[i];
      if (r) cls += r.ok ? ' ok' : ' bad';
      else if (i === session.idx) cls += ' cur';
      else cls += ' next';
      h += '<span class="' + cls + '" title="' + L('Question ', '第 ') + (i + 1) + L('', ' 题') + '"></span>';
    });
    return h + '</div>';
  }

  /* 空提交：抖动 + 提示，不静默失败 */
  function shake(el, msg) {
    if (el) {
      el.classList.add('nudge');
      setTimeout(function () { el.classList.remove('nudge'); }, 360);
    }
    U.toast(msg || L('Fill something in first', '先填写再提交'), 'alert');
  }

  /* 键盘作答：1–4 / A–D 选项，T/F 判断，Enter 下一题 */
  var keyHandler = null;
  function bindKeys(q, answered) {
    if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
    keyHandler = function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var tag = (e.target && e.target.tagName) || '';
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
      if (e.key === 'Enter') {
        var nb = document.getElementById('nextQ');
        if (nb) { e.preventDefault(); nb.click(); }
        return;
      }
      if (answered) return;
      var k = String(e.key).toLowerCase();
      if (q.type === 'mcq') {
        var idx = -1;
        if (k >= '1' && k <= '9') idx = parseInt(k, 10) - 1;
        else if (k.length === 1 && k >= 'a' && k <= 'z') idx = k.charCodeAt(0) - 97;
        if (idx >= 0 && idx < q.options.length) {
          e.preventDefault();
          var b = document.querySelector('[data-opt="' + idx + '"]');
          if (b) b.click();
        }
      } else if (q.type === 'tf') {
        if (k === 't' || k === '1') { e.preventDefault(); var bt = document.querySelector('[data-tf="true"]'); if (bt) bt.click(); }
        else if (k === 'f' || k === '2') { e.preventDefault(); var bf = document.querySelector('[data-tf="false"]'); if (bf) bf.click(); }
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  function render() {
    if (!session) return;
    var el = mountEl || $('#quizMount');
    if (!el) return;
    mountEl = el;
    if (session.idx >= session.items.length) { renderSummary(el); return; }

    var q = session.items[session.idx];
    if (!q || !q.stem) { session.idx++; render(); return; }
    var answered = session.results[session.idx];
    var pct = Math.round(session.idx / session.items.length * 100);

    var h = '<div class="quiz-shell">' +
      '<div class="quiz-head-row">' +
      '<button class="btn btn-quiet btn-sm" id="quitQuiz">' + L('Exit', '退出') + '</button>' +
      '<div class="row gap-12 flex1" style="justify-content:flex-end">' +
      '<span class="quiz-progress-text">' + (session.idx + 1) + ' / ' + session.items.length + '</span>' +
      '<span class="chip chip-ok tnum" id="liveScore">' + session.results.filter(function (r) { return r && r.ok; }).length + L(' correct', ' 对') + '</span>' +
      (session.streak >= 2 ? '<span class="chip chip-warn tnum" id="streakChip">' +
        L('🔥 ' + session.streak + ' in a row', '连对 ' + session.streak) + '</span>' : '') +
      '</div></div>' +
      '<div class="bar thin mb-12"><i style="width:' + pct + '%"></i></div>' +
      dotMap() +
      '<div class="quiz-card">' +
      '<div class="row gap-8 mb-8"><span class="q-badge">' + tn(q.type) + '</span>' +
      '<span class="micro faint">Ch' + q.ch + (q._gen ? ' · ' + L('generated', '生成题') : '') + '</span>' +
      (q.paper ? '<span class="chip chip-outline micro">' + esc(q.paper) + '</span>' : '') +
      (q.source ? '<span class="chip chip-violet micro">' + esc(window.App.srcLabel(q.source)) + '</span>' : '') +
      '<span class="q-mark">' + (q.marks ? q.marks + L(' marks', ' 分') : '') + '</span></div>' +
      '<div id="qBody"></div>' +
      '</div></div>';

    el.innerHTML = h;
    $('#quitQuiz').addEventListener('click', function () {
      if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
      session = null; window.__quizSession = null;
      location.hash = '#/practice'; window.App.render();
    });
    var body = $('#qBody');
    body.innerHTML = renderStem(q) + renderInput(q, answered);
    if (q.type === 'journal') updateSum();
    bindKeys(q, answered);
  }

  function renderStem(q) {
    var s = q.stem || '';
    if (q.type === 'fill') {
      s = s.replace(/\{\{(\d+)\}\}/g, '<span class="blank-slot" data-b="' + '$1' + '">（ ＿ ）</span>');
    }
    var bi = window.App && window.App.langMode && window.App.langMode() === 'bi';
    var enStem = bi && q.en && q.en.stem
      ? '<div class="q-stem-en">' + inline(q.en.stem) + '</div>' : '';
    var hint = TH(q.type);
    return '<div class="q-stem">' + inline(s) + '</div>' + enStem +
      (hint && q.type !== 'mcq' ? '<div class="q-sub">' + hint + '</div>' : '');
  }

  /* ---------------- per-type input ---------------- */
  function renderInput(q, answered) {
    var done = !!answered;
    switch (q.type) {

      case 'mcq':
        var order = (q._order && q._order.length === q.options.length)
          ? q._order
          : q.options.map(function (_, i) { return i; });
        return '<div id="optWrap">' + order.map(function (oi, pos) {
          var cls = 'opt';
          if (done) {
            if (oi === q.answer) cls += ' correct';
            else if (answered.pick === oi) cls += ' wrong';
            else cls += ' dim';
          }
          return '<button class="' + cls + '" data-opt="' + oi + '"' + (done ? ' disabled' : '') + '>' +
            '<span class="opt-key">' + 'ABCD'[pos] + '</span><span>' + inline(q.options[oi]) +
            ((window.App.langMode() === 'bi' && q.en && q.en.options && q.en.options[oi])
              ? '<span class="opt-en">' + inline(q.en.options[oi]) + '</span>' : '') + '</span></button>';
        }).join('') + '</div>' + (done ? feedbackHtml(q, answered.ok) : '');

      case 'tf':
        return '<div class="tf-row" id="optWrap">' +
          [[L('True', '对 True'), true], [L('False', '错 False'), false]].map(function (p) {
            var cls = 'opt';
            if (done) {
              if (p[1] === q.answer) cls += ' correct';
              else if (answered.pick === p[1]) cls += ' wrong';
              else cls += ' dim';
            }
            return '<button class="' + cls + '" data-tf="' + p[1] + '"' + (done ? ' disabled' : '') + '>' +
              '<span>' + p[0] + '</span></button>';
          }).join('') + '</div>' + (done ? feedbackHtml(q, answered.ok) : '');

      case 'fill':
        var n = (q.stem.match(/\{\{\d+\}\}/g) || []).length;
        var inputs = '';
        for (var i = 1; i <= n; i++) {
          inputs += '<div class="fill-row"><span class="micro faint">' + L('Blank ', '空 ') + i + '</span>' +
            '<input class="input fill-in" data-bi="' + i + '" placeholder="' + L('Type the term', '填写术语') + '" ' +
            (done ? 'value="' + esc(answered.vals[i - 1] || '') + '" disabled' : '') +
            ' style="' + (done && answered.detail[i - 1] ? 'border-color:var(--ok)' : (done ? 'border-color:var(--bad)' : '')) + '">' +
            (done ? '<span class="micro ' + (answered.detail[i - 1] ? 'faint' : '') + '" style="color:' + (answered.detail[i - 1] ? 'var(--ok)' : 'var(--bad)') + '">' +
              (answered.detail[i - 1] ? L('correct', '对') : L('expected ', '应为 ') + esc(answered.correct[i - 1])) + '</span>' : '') +
            '</div>';
        }
        return '<div class="mt-12">' + inputs + '</div>' +
          (done ? '' : '<div class="mt-16"><button class="btn btn-primary" id="submitQ">' + L('Submit answer', '提交答案') + '</button></div>') +
          (done ? feedbackHtml(q, answered.ok) : '');

      case 'numeric':
        return '<div class="row gap-10 mt-12">' +
          (q.prefix ? '<span class="mono muted">' + esc(q.prefix) + '</span>' : '') +
          '<input class="input" id="numIn" style="max-width:190px;text-align:right;font-family:var(--mono)" ' +
          'placeholder="0" value="' + (done ? esc(answered.val) : '') + '"' + (done ? ' disabled' : '') + '>' +
          (q.unit ? '<span class="muted small">' + esc(q.unit) + '</span>' : '') +
          (done ? '<span class="chip ' + (answered.ok ? 'chip-ok' : 'chip-bad') + '">' + L('answer ', '答案 ') + esc(q.prefix || '') + U.num(q.answer) + '</span>' : '') +
          '</div>' +
          (done ? '' : '<div class="mt-16"><button class="btn btn-primary" id="submitQ">' + L('Submit answer', '提交答案') + '</button></div>') +
          (done ? feedbackHtml(q, answered.ok) : '');

      case 'journal':
        return journalUI(q, answered);

      case 'table':
        return tableUI(q, answered);

      case 'match':
        return matchUI(q, answered);

      case 'order':
        return orderUI(q, answered);

      case 'short':
        return shortUI(q, answered);
    }
    return '';
  }

  /* 教学出口：答完题除了给解析，还要给下一步该去哪
     ——「回第 N 章重读」与「练这一章」，比多刷十道题有用 */
  function nextStepHtml(q, ok) {
    var App = window.App;
    var ch = q.ch;
    var CH = (App.SC && App.SC.CH) || [];
    var node = CH[ch - 1];
    var label = node ? (isEn() ? (node.en || node.zh) : node.zh) : (L('Chapter ', '第 ') + ch + L('', ' 章'));
    var src = q.source ? '<span class="chip chip-violet micro">' + U.esc(App.srcLabel(q.source)) + '</span>' : '';
    var tip = ok ? L('Next step', '下一步') : L('Go back to', '回去重读');
    return '<div class="fb-next">' + src +
      '<span class="micro faint">' + tip + '</span>' +
      '<a class="chip chip-accent" href="#/lesson/' + ch + '">' + U.esc(label) + '</a>' +
      '<a class="chip" href="#/practice?ch=' + ch + '">' + L('Practise this chapter', '练这一章') + '</a>' +
      '</div>';
  }

  function feedbackHtml(q, ok) {
    var ex = q.explain || '';
    var enEx = (window.App.langMode() === 'bi' && q.en && q.en.explain)
      ? '<div class="fb-en">' + window.App.rich(q.en.explain) + '</div>' : '';
    return '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' +
      '<div class="feedback-head">' + icon(ok ? 'check' : 'x') +
      (ok ? L('Correct', '答对了') : L('Not quite', '再看一眼')) + '</div>' +
      '<div class="feedback-body">' + (ex ? window.App.rich(ex) : '') + enEx + '</div>' +
      nextStepHtml(q, ok) + '</div>';
  }

  /* ---- journal ---- */
  var jState = null;
  function journalUI(q, answered) {
    if (!jState || jState.qid !== q.id) {
      jState = { qid: q.id, rows: [{ a: '', s: 'dr', v: '' }, { a: '', s: 'cr', v: '' }] };
    }
    if (answered) jState.rows = answered.rows;
    var done = !!answered;
    var opts = '<option value="">' + L('Choose an account…', '选择科目…') + '</option>' + (q.accounts || []).map(function (a) {
      return '<option value="' + esc(a) + '">' + esc(a) + '</option>';
    }).join('');

    var h = '<div class="jtable">' +
      '<div class="jrow jrow-head"><span></span><span>' + L('Account', '科目 Account') + '</span><span style="text-align:center">' + L('Dr / Cr', '方向') + '</span><span style="text-align:right">' + L('Amount', '金额') + '</span><span></span></div>' +
      jState.rows.map(function (r, i) {
        return '<div class="jrow" data-jrow="' + i + '">' +
          '<span class="micro faint">' + (i + 1) + '</span>' +
          '<select class="select acct-sel" data-jsel="' + i + '"' + (done ? ' disabled' : '') + '>' +
          opts.replace('value="' + esc(r.a) + '"', 'value="' + esc(r.a) + '" selected') + '</select>' +
          '<button class="side-pill ' + (r.s === 'dr' ? 'dr' : '') + '" data-jside="' + i + '"' + (done ? ' disabled' : '') + '>' +
          (r.s === 'dr' ? L('Dr', 'Dr 借') : L('Cr', 'Cr 贷')) + '</button>' +
          '<input class="jamt" data-jamt="' + i + '" inputmode="decimal" value="' + esc(r.v) + '"' + (done ? ' disabled' : '') + '>' +
          (done ? '<span></span>' : '<button class="jremove" data-jdel="' + i + '">' + icon('x') + '</button>') +
          '</div>';
      }).join('') +
      '</div>';
    if (!done) {
      h += '<button class="btn btn-ghost btn-sm" id="jAdd">' + icon('plus') + L('Add a line', '增加一行') + '</button>' +
        '<div class="jsum" id="jSum"></div>' +
        '<div class="mt-10"><button class="btn btn-primary" id="submitQ">' + L('Submit entries', '提交分录') + '</button></div>';
    } else {
      h += '<div class="jsum">' + jSummary(answered.rows) + '</div>';
      h += '<div class="mt-16"><div class="micro faint mb-8">' + L('Model answer', '参考答案') + '</div>' +
        '<div class="acct-wrap"><table class="acct"><thead><tr><th>' + L('Account', '科目') + '</th><th>Dr</th><th>Cr</th></tr></thead><tbody>' +
        q.entries.map(function (e) {
          return '<tr><td>' + esc(e.a) + '</td><td class="num">' + (e.s === 'dr' ? U.num(e.v) : '') + '</td>' +
            '<td class="num">' + (e.s === 'cr' ? U.num(e.v) : '') + '</td></tr>';
        }).join('') + '</tbody></table></div></div>';
      h += feedbackHtml(q, answered.ok);
    }
    return h;
  }
  function jSummary(rows) {
    var dr = 0, cr = 0;
    rows.forEach(function (r) {
      var v = parseFloat(String(r.v).replace(/[^0-9.\-]/g, '')) || 0;
      if (r.s === 'dr') dr += v; else cr += v;
    });
    var bal = Math.abs(dr - cr) < 0.005;
    return '<span>' + L('Total debits', '借方合计') + ' <b>' + U.num(dr) + '</b></span>' +
      '<span>' + L('Total credits', '贷方合计') + ' <b>' + U.num(cr) + '</b></span>' +
      '<span class="' + (bal ? '' : 'bad') + '">' + (bal ? L('Balanced', '借贷平衡') + ' ' + icon('check') : L('Out by ', '差 ') + U.num(Math.abs(dr - cr))) + '</span>';
  }

  /* ---- table ---- */
  function tableUI(q, answered) {
    var done = !!answered;
    var ai = 0;
    var h = '<div class="acct-wrap mt-12"><table class="fill-table"><thead><tr>' +
      q.head.map(function (x, i) { return '<th' + (i > 0 ? ' class="num"' : '') + '>' + esc(x) + '</th>'; }).join('') +
      '</tr></thead><tbody>';
    q.rows.forEach(function (r) {
      if (r.type === 'sec') {
        h += '<tr class="sec"><td colspan="' + q.head.length + '">' + esc(r.label) + '</td></tr>';
        return;
      }
      var cls = r.type === 'total' ? 'total' : '';
      h += '<tr class="' + cls + '">' + r.cells.map(function (c, ci) {
        if (c.in != null) {
          var idx = ai++;
          var ok = done ? answered.detail[idx] : null;
          var v = done ? (answered.vals[idx] == null ? '' : answered.vals[idx]) : '';
          return '<td class="num"><input class="cell-input' + (done ? (ok ? ' correct' : ' wrong') : '') +
            '" data-cell="' + idx + '" inputmode="decimal" value="' + esc(v) + '"' + (done ? ' disabled' : '') + '>' +
            (done && !ok ? '<span class="micro" style="color:var(--bad);margin-left:5px">' + U.num(c.in) + '</span>' : '') +
            '</td>';
        }
        var txt = c.t != null ? c.t : (c.n != null ? c.n : '');
        return '<td class="' + (c.indent ? 'indent' : '') + (ci > 0 ? ' num' : '') + '">' + inline(txt) + '</td>';
      }).join('') + '</tr>';
    });
    h += '</tbody></table></div>';
    h += done ? feedbackHtml(q, answered.ok)
      : '<div class="mt-16"><button class="btn btn-primary" id="submitQ">' + L('Submit table', '提交表格') + '</button></div>';
    return h;
  }

  /* ---- match ---- */
  var mState = null;
  function matchUI(q, answered) {
    if (!mState || mState.qid !== q.id) {
      mState = { qid: q.id, lefts: U.shuffle(q.pairs.map(function (p, i) { return { i: i, t: p[0] }; })),
        rights: U.shuffle(q.pairs.map(function (p, i) { return { i: i, t: p[1] }; })),
        sel: null, done: {} };
    }
    var st = mState;
    var fin = !!answered || Object.keys(st.done).length === q.pairs.length;
    var h = '<div class="match-grid mt-12"><div><div class="match-col-h">' + L('Term', '术语') + '</div><div class="match-col" id="mLeft">' +
      st.lefts.map(function (p) {
        var cls = 'match-item';
        if (st.done[p.i]) cls += ' done';
        if (st.sel === 'L' + p.i) cls += ' sel';
        return '<button class="' + cls + '" data-ml="' + p.i + '">' + inline(p.t) + '</button>';
      }).join('') + '</div></div>' +
      '<div><div class="match-col-h">' + L('Meaning', '含义') + '</div><div class="match-col" id="mRight">' +
      st.rights.map(function (p) {
        var cls = 'match-item';
        if (st.done[p.i]) cls += ' done';
        return '<button class="' + cls + '" data-mr="' + p.i + '">' + inline(p.t) + '</button>';
      }).join('') + '</div></div></div>';
    if (fin && answered) h += feedbackHtml(q, answered.ok);
    else if (fin && !answered) h += '<div class="mt-16"><button class="btn btn-primary" id="submitQ">' + L('Submit', '提交') + '</button></div>';
    return h;
  }

  /* ---- order ---- */
  var oState = null;
  function orderUI(q, answered) {
    if (!oState || oState.qid !== q.id) {
      var idxs = q.items.map(function (_, i) { return i; });
      var shown = U.shuffle(idxs);
      if (shown.join(',') === idxs.join(',')) shown = shown.reverse();
      oState = { qid: q.id, order: shown };
    }
    var st = oState;
    var done = !!answered;
    var h = '<div class="mt-12" id="orderList">' + st.order.map(function (itemIdx, pos) {
      var okCls = '';
      if (done) okCls = (itemIdx === pos) ? ' style="border-color:var(--ok);background:var(--ok-soft)"'
        : ' style="border-color:var(--bad);background:var(--bad-soft)"';
      return '<div class="order-item" draggable="' + (!done) + '" data-oidx="' + itemIdx + '"' + okCls + '>' +
        '<span class="order-handle">' + icon('menu') + '</span>' +
        '<span class="order-idx">' + (pos + 1) + '</span>' +
        '<span class="flex1 small">' + inline(q.items[itemIdx]) + '</span>' +
        (done ? '' : '<span class="row gap-4"><button class="icon-btn" data-oup="' + pos + '" style="width:24px;height:24px">▲</button>' +
          '<button class="icon-btn" data-odn="' + pos + '" style="width:24px;height:24px">▼</button></span>') +
        '</div>';
    }).join('') + '</div>';
    h += done ? feedbackHtml(q, answered.ok)
      : '<div class="mt-16"><button class="btn btn-primary" id="submitQ">' + L('Submit order', '提交顺序') + '</button></div>';
    return h;
  }

  /* ---- short ---- */
  function shortUI(q, answered) {
    var done = !!answered;
    var h = '<textarea class="sa-input' + '" id="saIn" placeholder="' + L('Type your answer in English…', '用中文或英文作答都可以…') + '"' +
      (done ? ' disabled' : '') + '>' + (done ? esc(answered.val) : '') + '</textarea>';
    if (!done) h += '<div class="mt-12"><button class="btn btn-primary" id="submitQ">' + L('Submit and view the model answer', '提交，看参考答案') + '</button></div>';
    if (done) {
      h += '<div class="mt-16"><div class="micro faint mb-8">' + L('Model answer (', '参考答案（') + (q.marks || 2) + L(' marks)', ' 分）') + '</div>' +
        '<div class="model-answer">' + window.App.rich(q.model) + '</div>';
      if (q.keywords && q.keywords.length) {
        var low = (answered.val || '').toLowerCase();
        h += '<div class="mt-12"><div class="micro faint mb-8">' + L('Marking points', '评分关键词') + '</div><div>' +
          q.keywords.map(function (k) {
            var hit = low.indexOf(k.toLowerCase()) >= 0;
            return '<span class="kw' + (hit ? '' : ' miss') + '">' + esc(k) + (hit ? ' ✓' : '') + '</span>';
          }).join('') + '</div></div>';
      }
      h += '<div class="mt-16 row gap-10"><span class="small muted">' + L('Compare with the model answer — mark yourself.', '对照参考答案，你给自己打几分？') + '</span>' +
        '<button class="btn btn-ghost btn-sm" data-self="1">' + L('Correct', '算对') + '</button>' +
        '<button class="btn btn-ghost btn-sm" data-self="0">' + L('Incorrect — review again', '算错，再看一遍') + '</button></div>';
    }
    return h;
  }

  /* ---------------- wiring ---------------- */
  /* ============================================================
     交互层：全局委托（只绑定一次）
     旧实现把监听挂在 #qBody 上，而 rerender() 只替换 innerHTML、
     元素本身不变，导致每次重绘叠加一层监听：
     借贷方向被切换两次（看起来没反应）、删除一次删两行（越界卡死）。
     现在统一委托到 document，并校验事件是否落在当前答题区内。
     ============================================================ */
  var dragEl = null;

  function quizRoot() { return mountEl || document.getElementById('quizMount'); }
  function inQuiz(e) {
    var root = quizRoot();
    if (!root || !session || !e.target) return false;
    return root.contains(e.target);
  }
  function currentQ() { return (session && session.items[session.idx]) || null; }
  function currentAnswered() { return (session && session.results[session.idx]) || null; }

  var MAX_ROWS = 8;
  function clampRows() {
    if (!jState) return;
    if (!Array.isArray(jState.rows) || !jState.rows.length) {
      jState.rows = [{ a: '', s: 'dr', v: '' }, { a: '', s: 'cr', v: '' }];
    }
    if (jState.rows.length > MAX_ROWS) jState.rows.length = MAX_ROWS;
  }

  /* 只重绘题面区域；因为监听在 document 上，重绘不会叠加任何东西 */
  function redrawBody() {
    var q = currentQ();
    var body = document.getElementById('qBody');
    if (!q || !body) return;
    clampRows();
    body.innerHTML = renderStem(q) + renderInput(q, currentAnswered());
    updateSum();
  }

  function submitCurrent() {
    var q = currentQ();
    if (!q) return;
    switch (q.type) {
      case 'fill': return doFill(q);
      case 'numeric': return doNumeric(q);
      case 'journal': return doJournal(q);
      case 'table': return doTable(q);
      case 'match': return doMatch(q);
      case 'order': return doOrder(q);
      case 'short': return doShort(q);
    }
  }

  /* ---------- 点击 ---------- */
  document.addEventListener('click', function (e) {
    if (!inQuiz(e)) return;
    var q = currentQ();
    if (!q) return;
    var answered = currentAnswered();
    var t;

    /* 借贷方向 */
    if ((t = e.target.closest('[data-jside]'))) {
      if (answered) return;
      var si = parseInt(t.getAttribute('data-jside'), 10);
      clampRows();
      if (!jState.rows[si]) return;
      jState.rows[si].s = jState.rows[si].s === 'dr' ? 'cr' : 'dr';
      redrawBody(); return;
    }
    /* 删除一行 */
    if ((t = e.target.closest('[data-jdel]'))) {
      if (answered) return;
      var di = parseInt(t.getAttribute('data-jdel'), 10);
      clampRows();
      if (!jState.rows[di]) return;
      jState.rows.splice(di, 1);
      clampRows();
      redrawBody(); return;
    }
    /* 增加一行 */
    if (e.target.closest('#jAdd')) {
      if (answered) return;
      clampRows();
      if (jState.rows.length >= MAX_ROWS) { U.toast(L('At most 8 journal lines', '最多 8 行分录')); return; }
      jState.rows.push({ a: '', s: jState.rows.length % 2 ? 'dr' : 'cr', v: '' });
      redrawBody(); return;
    }
    /* 单选 */
    if ((t = e.target.closest('[data-opt]'))) {
      if (answered) return;
      var pick = parseInt(t.getAttribute('data-opt'), 10);
      finish(q, { pick: pick, ok: pick === q.answer });
      return;
    }
    /* 判断 */
    if ((t = e.target.closest('[data-tf]'))) {
      if (answered) return;
      var tv = t.getAttribute('data-tf') === 'true';
      finish(q, { pick: tv, ok: tv === q.answer });
      return;
    }
    /* 配对：左选右配 */
    if ((t = e.target.closest('[data-ml]'))) {
      if (answered) return;
      var lid = t.getAttribute('data-ml');
      mState.sel = (mState.sel === 'L' + lid) ? null : 'L' + lid;
      redrawBody(); return;
    }
    if ((t = e.target.closest('[data-mr]'))) {
      if (answered || !mState.sel) return;
      var li = parseInt(mState.sel.slice(1), 10);
      var ri = parseInt(t.getAttribute('data-mr'), 10);
      if (li === ri) {
        mState.done[li] = 1;
        mState.sel = null;
        if (Object.keys(mState.done).length === q.pairs.length) finish(q, { ok: true, matched: true });
        else redrawBody();
      } else {
        t.classList.add('bad');
        mState.sel = null;
        setTimeout(redrawBody, 320);
      }
      return;
    }
    /* 排序：上下移动 */
    if ((t = e.target.closest('[data-oup]')) || (t = e.target.closest('[data-odn]'))) {
      if (answered) return;
      var up = t.hasAttribute('data-oup');
      var pos = parseInt(t.getAttribute(up ? 'data-oup' : 'data-odn'), 10);
      var to = up ? pos - 1 : pos + 1;
      if (!oState || to < 0 || to >= oState.order.length) return;
      var sw = oState.order[pos]; oState.order[pos] = oState.order[to]; oState.order[to] = sw;
      redrawBody(); return;
    }
    /* 简答自评 */
    if ((t = e.target.closest('[data-self]'))) {
      var ok = t.getAttribute('data-self') === '1';
      finish(q, { ok: ok, self: true, val: (answered && answered.val) || '' }, true);
      return;
    }
    /* 提交 */
    if (e.target.closest('#submitQ')) { submitCurrent(); return; }
  });

  /* ---------- 输入 / 选择 ---------- */
  document.addEventListener('change', function (e) {
    if (!inQuiz(e) || !jState) return;
    var sel = e.target.closest('[data-jsel]');
    if (!sel) return;
    var i = parseInt(sel.getAttribute('data-jsel'), 10);
    clampRows();
    if (jState.rows[i]) jState.rows[i].a = sel.value;
  });
  document.addEventListener('input', function (e) {
    if (!inQuiz(e) || !jState) return;
    var amt = e.target.closest('[data-jamt]');
    if (!amt) return;
    var i = parseInt(amt.getAttribute('data-jamt'), 10);
    clampRows();
    if (jState.rows[i]) { jState.rows[i].v = amt.value; updateSum(); }
  });

  /* ---------- 拖拽排序 ---------- */
  document.addEventListener('dragstart', function (e) {
    if (!inQuiz(e)) return;
    var it = e.target.closest('.order-item');
    if (!it) return;
    dragEl = it; it.classList.add('dragging');
  });
  document.addEventListener('dragend', function (e) {
    var it = e.target.closest && e.target.closest('.order-item');
    if (it) it.classList.remove('dragging');
    dragEl = null;
  });
  document.addEventListener('dragover', function (e) {
    if (!inQuiz(e) || !dragEl) return;
    var it = e.target.closest('.order-item');
    if (!it) return;
    e.preventDefault();
    $$('.order-item', quizRoot()).forEach(function (x) { x.classList.remove('over'); });
    it.classList.add('over');
  });
  document.addEventListener('drop', function (e) {
    if (!inQuiz(e) || !dragEl) return;
    var it = e.target.closest('.order-item');
    if (!it) return;
    e.preventDefault();
    var from = parseInt(dragEl.getAttribute('data-oidx'), 10);
    var to = parseInt(it.getAttribute('data-oidx'), 10);
    var a = oState.order.indexOf(from), b = oState.order.indexOf(to);
    if (a < 0 || b < 0) return;
    oState.order.splice(a, 1);
    oState.order.splice(b, 0, from);
    it.classList.remove('over');
    redrawBody();
  });

  function updateSum() {
    var el = $('#jSum');
    if (el) el.innerHTML = jSummary((jState && jState.rows) || []);
  }

  /* ---------------- 错题本：保存题目快照 ---------------- */
  function pickSummary(q, payload) {
    if (q.type === 'mcq') return { kind: 'idx', v: payload.pick };
    if (q.type === 'tf') return { kind: 'tf', v: payload.pick };
    if (q.type === 'fill') return { kind: 'text', v: (payload.vals || []).join(' / ') };
    if (q.type === 'numeric') return { kind: 'text', v: payload.val };
    if (q.type === 'journal') return { kind: 'rows', v: (payload.rows || []).filter(function (r) { return r.a; }) };
    if (q.type === 'match') return { kind: 'text', v: L('matching not finished', '配对未完成') };
    if (q.type === 'order') return { kind: 'text', v: L('wrong order', '顺序错误') };
    if (q.type === 'short') return { kind: 'text', v: payload.val };
    return { kind: 'text', v: '' };
  }

  function rememberWrong(q, payload) {
    var S = window.App.S;
    var w = S.wrong[q.id] || { n: 0 };
    w.n = (w.n || 0) + 1;
    w.at = Date.now();
    w.snap = {
      type: q.type, ch: q.ch, stem: q.stem,
      options: q.options || null, answer: q.answer,
      explain: q.explain || '', source: q.source || null,
      lang: q.lang || 'zh', pick: pickSummary(q, payload),
      order: q._order || null,
      entries: q.entries || null, accounts: q.accounts || null,
      head: q.head || null, rows: q.rows || null,
      model: q.model || null, keywords: q.keywords || null,
      marks: q.marks || null, answerList: q.answers || null
    };
    S.wrong[q.id] = w;
    /* 上限 150 条，超出时淘汰最早记录的 */
    var ids = Object.keys(S.wrong);
    if (ids.length > 150) {
      ids.sort(function (a, b) { return (S.wrong[a].at || 0) - (S.wrong[b].at || 0); });
      ids.slice(0, ids.length - 150).forEach(function (k) { delete S.wrong[k]; });
    }
    window.App.save();
  }

  /* ---------------- 容错工具 ---------------- */
  function normText(v) {
    return String(v == null ? '' : v)
      .toLowerCase()
      .replace(/[\s\-_、,，.。;；:：'"“”‘’()（）\[\]【】]/g, '');
  }
  /* 编辑距离：用于填空题原谅拼写小错 */
  function levenshtein(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(
          prev[j] + 1,
          cur[j - 1] + 1,
          prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)
        );
      }
      prev = cur.slice();
    }
    return prev[n];
  }
  /* 填空题判等：完全一致，或长度≥5 时允许 1 个字符的拼写误差 */
  function textEquals(given, accept) {
    var g = normText(given), a = normText(accept);
    if (!g || !a) return false;
    if (g === a) return true;
    if (a.length >= 5 && g.length >= 4 && Math.abs(g.length - a.length) <= 1) {
      return levenshtein(g, a) <= 1;
    }
    return false;
  }
  /* 数值容差：显式 tol 优先，否则按量级给相对容差（大数容忍四舍五入与单位误差） */
  function numMatches(v, target, tol) {
    if (isNaN(v)) return false;
    if (tol != null) return Math.abs(v - target) <= tol;
    var abs = Math.abs(target);
    var t = Math.max(0.01, abs * 0.002);   // 约 0.2%
    if (abs >= 1000) t = Math.max(t, 1);    // 千级以上至少容忍 1
    return Math.abs(v - target) <= t;
  }
  /* 解析用户输入的数字：去掉 $ , 空格 元 千位分隔符等 */
  function parseNum(raw) {
    var t = String(raw == null ? '' : raw)
      .replace(/[,$￥¥\s]/g, '')
      .replace(/元|美元|人民币/g, '')
      .replace(/[（(]/g, '-')
      .replace(/[)）]/g, '');
    var v = parseFloat(t);
    return isNaN(v) ? NaN : v;
  }

  /* 错题变化后立即刷新侧栏计数；若正停在错题本则重绘 */
  function notifyWrong() {
    try { window.App.refreshWrongBadge(); } catch (e) { /* 非关键 */ }
  }

  /* ---------------- checkers ---------------- */
  function doFill(q) {
    var vals = $$('.fill-in').map(function (i) { return i.value.trim(); });
    if (vals.every(function (v) { return !v; })) { shake($('.fill-in')); return; }
    var detail = [], correct = [], ok = true;
    vals.forEach(function (v, i) {
      var accepts = q.answers[i] || [];
      var hit = accepts.some(function (a) { return textEquals(v, a); });
      detail.push(hit); correct.push(accepts[0] || '');
      if (!hit) ok = false;
    });
    finish(q, { ok: ok, vals: vals, detail: detail, correct: correct });
  }

  function doNumeric(q) {
    var raw = $('#numIn').value;
    if (!String(raw).trim()) { shake($('#numIn')); return; }
    var v = parseNum(raw);
    var ok = numMatches(v, q.answer, q.tol);
    finish(q, { ok: ok, val: raw });
  }

  function doJournal(q) {
    var rows = jState.rows.filter(function (r) { return r.a && String(r.v).trim() !== ''; });
    if (!rows.length) { shake($('.jtable'), L('Fill in at least one line', '至少填一行分录')); return; }
    var exp = q.entries.map(function (e) { return { acct: normText(e.a), side: e.s, amt: Number(e.v) || 0 }; });
    var got = rows.map(function (r) { return { acct: normText(r.a), side: r.s, amt: parseNum(r.v) || 0 }; });
    function sameRow(a, b) {
      return a.acct === b.acct && a.side === b.side && numMatches(a.amt, b.amt, null);
    }
    var ok = exp.length === got.length && exp.every(function (e) {
      return got.some(function (g) { return sameRow(e, g); });
    }) && got.every(function (g) {
      return exp.some(function (e) { return sameRow(e, g); });
    });
    finish(q, { ok: ok, rows: JSON.parse(JSON.stringify(jState.rows)) });
  }

  function doTable(q) {
    var inputs = $$('[data-cell]');
    if (!inputs.some(function (i) { return String(i.value).trim(); })) { shake(inputs[0], L('Fill in at least one cell', '至少填一个空格')); return; }
    var vals = [], detail = [], ok = true;
    var ai = 0;
    q.rows.forEach(function (r) {
      if (r.type === 'sec') return;
      r.cells.forEach(function (c) {
        if (c.in == null) return;
        var el = inputs[ai];
        var raw = el ? el.value : '';
        var v = parseNum(raw);
        var good = numMatches(v, c.in, null);
        vals.push(raw); detail.push(good);
        if (!good) ok = false;
        ai++;
      });
    });
    finish(q, { ok: ok, vals: vals, detail: detail });
  }

  function doMatch(q) { finish(q, { ok: Object.keys(mState.done).length === q.pairs.length, matched: true }); }

  function doOrder(q) {
    var ok = oState.order.every(function (v, i) { return v === i; });
    finish(q, { ok: ok });
  }

  /* 简答的关键词判分：出现否定词时不计分，避免「折旧不是费用的分配」被判对 */
  function keywordHits(text, kws) {
    var t = String(text || '');
    var neg = /(\bnot\b|\bno\b|\bnever\b|不是|不会|并非|并不|没有|不能)/i.test(t);
    return (kws || []).filter(function (k) { return t.indexOf(k) >= 0 && !neg; });
  }

  function doShort(q) {
    var val = $('#saIn').value.trim();
    if (!val) { shake($('#saIn'), L('Write something first', '先写几句再提交')); return; }
    // replace current answer in place (no scoring yet)
    var el = mountEl || $('#quizMount');
    var body = $('#qBody');
    body.innerHTML = renderStem(q) + shortUI(q, { val: val, ok: false, valSet: true });
  }

  /* ---------------- finish & advance ---------------- */
  function finish(q, payload, isSelf) {
    var ok = !!payload.ok;
    session.results[session.idx] = Object.assign({ ok: ok }, payload);
    session.streak = ok ? (session.streak || 0) + 1 : 0;
    session.best = Math.max(session.best || 0, session.streak);
    /* 把连对情况写进状态，供下一场出题做难度自适应 */
    var _S = S();
    _S.recentStreak = session.streak;

    /* 记录与模式无关：考试模式答错也进错题本与记忆曲线 */
    window.App.recordAnswer(q.ch, ok);
    updateMemory(q, ok);
    if (!ok) rememberWrong(q, payload);
    notifyWrong();

    if (session.mode === 'practice' || isSelf) {
      render();
      /* 分数跳动：让「又对了一题」这件事被看见 */
      var ls = document.getElementById('liveScore');
      if (ls && ok) {
        ls.classList.remove('bump');
        void ls.offsetWidth;
        ls.classList.add('bump');
        setTimeout(function () { ls.classList.remove('bump'); }, 260);
      }
      // scroll to feedback
      setTimeout(function () {
        var f = $$('.feedback');
        if (f.length) f[f.length - 1].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
      // practice mode: auto "next" button appears
      if (session.idx < session.items.length) addNextButton();
    } else {
      session.idx++;
      if (session.idx >= session.items.length) render();
      else render();
    }
  }

  function addNextButton() {
    var body = $('#qBody');
    if (!body || $('.next-btn-wrap')) return;
    var d = document.createElement('div');
    d.className = 'next-btn-wrap mt-16';
    d.style.display = 'flex';
    d.style.justifyContent = 'flex-end';
    d.innerHTML = '<button class="btn btn-primary" id="nextQ">' +
      (session.idx === session.items.length - 1 ? L('See results', '看结果') : L('Next question', '下一题')) + ' ' + icon('arrow') + '</button>';
    body.appendChild(d);
    $('#nextQ').addEventListener('click', function () {
      session.idx++;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function renderSummary(el) {
    var total = session.items.length;
    var correct = session.results.filter(function (r) { return r && r.ok; }).length;
    var pct = Math.round(correct / total * 100);
    var byType = {};
    session.items.forEach(function (q, i) {
      var t = q.type;
      byType[t] = byType[t] || { c: 0, n: 0 };
      byType[t].n++;
      if (session.results[i] && session.results[i].ok) byType[t].c++;
    });
    var wrongItems = session.items.filter(function (q, i) { return session.results[i] && !session.results[i].ok; });

    var h = '<div class="quiz-shell"><div class="quiz-card quiz-done">' +
      '<div class="micro faint mb-12">' + L('Session summary', '本次练习') + '</div>' +
      '<div class="quiz-score">' + correct + ' <small>/ ' + total + '</small></div>' +
      '<div class="mt-12"><span class="chip ' + (pct >= 80 ? 'chip-ok' : pct >= 60 ? 'chip-warn' : 'chip-bad') + '">' +
      pct + '% ' + L('correct', '正确') + '</span> <span class="chip">' + Object.keys(byType).length + ' ' + L('question types', '种题型') + '</span></div>' +
      '<div class="row gap-10 mt-24" style="justify-content:center;flex-wrap:wrap">' +
      '<button class="btn btn-primary" id="againBtn">' + L('Practise again', '再来一组') + '</button>' +
      (wrongItems.length ? '<button class="btn btn-ghost" id="retryWrongBtn">' +
        L('Redo the ' + wrongItems.length + ' missed', '只练错题 ' + wrongItems.length) + '</button>' : '') +
      (wrongItems.length ? '<button class="btn btn-ghost" id="openWrongBtn">' +
        L('Open mistake book', '查看错题本') + '</button>' : '') +
      '<button class="btn btn-ghost" id="backBtn">' + L('Back to practice', '返回题库') + '</button>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="grid grid-3 gap-10" style="text-align:left">' +
      Object.keys(byType).map(function (t) {
        var v = byType[t];
        return '<div class="stat"><div class="stat-num" style="font-size:1.1rem">' + v.c + '/' + v.n + '</div>' +
          '<div class="stat-label">' + tn(t) + '</div></div>';
      }).join('') + '</div>' +
      (wrongItems.length ? '<div class="mt-24" style="text-align:left"><div class="micro faint mb-8">' + L('Missed (', '做错的题（') + wrongItems.length + L(')', '）') + '</div>' +
        '<div class="stack gap-8">' + wrongItems.map(function (q) {
          return '<div class="card" style="padding:12px 14px;box-shadow:none">' +
            '<div class="row gap-8 mb-4"><span class="chip chip-outline micro">' + tn(q.type) + '</span>' +
            '<span class="micro faint">Ch' + q.ch + '</span></div>' +
            '<div class="small">' + inline((q.stem || '').replace(/\{\{\d+\}\}/g, '＿')) + '</div></div>';
        }).join('') + '</div></div>' : '') +
      '</div></div>';

    el.innerHTML = h;
    $('#againBtn').addEventListener('click', function () {
      var cfg = session.cfg; session = null; window.__quizSession = null;
      begin(cfg);
    });
    $('#backBtn').addEventListener('click', function () {
      session = null; window.__quizSession = null;
      location.hash = '#/practice'; window.App.render();
    });

    var retryIds = session.items.filter(function (q, i) {
      return !q._gen && session.results[i] && !session.results[i].ok;
    }).map(function (q) { return q.id; });

    var retryBtn = $('#retryWrongBtn');
    if (retryBtn) retryBtn.addEventListener('click', function () {
      if (!retryIds.length) { U.toast(L('All misses this round were generated questions — retry them from the mistake book', '本次错题都是生成题，去错题本重练')); return; }
      var cfg = session.cfg; session = null; window.__quizSession = null;
      begin({ ids: retryIds, count: retryIds.length, mode: 'practice', lang: cfg && cfg.lang });
    });

    var openBtn = $('#openWrongBtn');
    if (openBtn) openBtn.addEventListener('click', function () {
      session = null; window.__quizSession = null;
      location.hash = '#/wrong';
    });
  }

  window.Quiz = { begin: begin, mount: mount, TYPE_NAME: TYPE_NAME };
})();
