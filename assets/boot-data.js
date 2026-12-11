/* ============================================================
   boot-data.js — 多学科数据的分袋与还原
   ------------------------------------------------------------
   页面里装两门课的内容。每个数据文件仍然往 window 上写全局
   （CURRICULUM / GLOSSARY / LESSONS / …），这里在每门课的脚本
   段跑完之后把这一袋收走，最后只把当前学科那一袋放回全局。

   好处：几十个数据文件一行都不用改；坏处：加载顺序变成有意义的，
   中间不能插异步。
   ============================================================ */
(function () {
  'use strict';

  var KEYS = ['CURRICULUM', 'GLOSSARY', 'LESSONS', 'EXAMPTS', 'COMMANDWORDS',
    'FORMULAS', 'QUESTIONS', 'GENERATORS', 'GENERATORS_EN',
    'EN_TRANSLATIONS', 'LESSONS_EN', 'I18N_EN', 'CURRICULUM_META'];

  function blank(k) {
    if (k === 'CURRICULUM' || k === 'CURRICULUM_META') return null;
    if (k === 'GENERATORS' || k === 'GENERATORS_EN' || k === 'I18N_EN') return {};
    return [];
  }

  window.__BAGS = window.__BAGS || {};

  window.__capture = function (subject) {
    var bag = {};
    KEYS.forEach(function (k) {
      var v = window[k];
      if (v == null) v = blank(k);
      bag[k] = v;
    });
    window.__BAGS[subject] = bag;
    return bag;
  };

  window.__clear = function () {
    KEYS.forEach(function (k) { window[k] = blank(k); });
  };

  window.__applySubject = function () {
    var bag = window.__BAGS[window.currentSubject] || window.__BAGS.acct;
    if (!bag) return;
    KEYS.forEach(function (k) {
      var v = bag[k];
      window[k] = (v == null) ? blank(k) : v;
    });
    /* 指令词是学科无关的：哪个学科没写自己的，就用会计那份 */
    if (!window.COMMANDWORDS || !window.COMMANDWORDS.length) {
      var a = window.__BAGS.acct;
      if (a && a.COMMANDWORDS) window.COMMANDWORDS = a.COMMANDWORDS;
    }
    /* 生成式题目目前只有会计有；数学先靠静态题与后续补的生成器 */
    if (!window.GENERATORS) window.GENERATORS = {};
    if (!window.GENERATORS_EN) window.GENERATORS_EN = {};
  };
})();
