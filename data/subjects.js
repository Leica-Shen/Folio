/* ============================================================
   subjects.js — 学科清单与每科的文案
   ------------------------------------------------------------
   一个页面装多门课：学科切换 = 记住选择 + 整页重载。
   重载而不是热切换，是因为题库、讲义、词库都是按学科整包载入的，
   重载最不容易出错，也最快。
   每科的存储各自独立（见 util.js 的 store.scope）。
   ============================================================ */
window.SUBJECT_META = {
  acct: {
    id: 'acct',
    code: '0452',
    kicker: 'CAMBRIDGE IGCSE · O LEVEL ACCOUNTING 0452 / 0985 / 7707',
    name: '会计',
    nameEn: 'Accounting',
    short: '会计',
    stats: { chapters: 27, questions: 628, terms: 266 },
    kickerShort: 'IGCSE 会计 · 0452',
    title: '从一杯咖啡开始，',
    titleEm: '学会整套会计。',
    kickerEnNote: 'IGCSE Accounting · 0452',
    deck: '这不是一本要背的书。你会在同一家店里，看它开张、记账、算利润，一路走到被银行评估。二十七章之后，这些数字你会自己算。',
    aboutTitle: '这本书为什么长这样',
    about: [
      '市面上的会计教材大多把科目拆成一条条定义，背完还是不会算。这本书反过来：所有例子来自同一家独资企业 <strong>Nord</strong>，从开业第一天到年末报表，数字首尾咬合。你学到第 15 章时，那两张报表的每一行都能追回前面的某一章。',
      '练习不是附加题。每章末尾有三道速测，每道题都带解析；做错的题会自动进入错题本，并按记忆曲线安排复习——<strong>记住比做过更重要</strong>。'
    ],
    howTo: [
      '一、顺着读。</strong>章节之间有依赖，第 3 章的借贷是第 15 章报表的地基，跳读会卡住。',
      '二、读完就测。每章有「学完自检」，能打勾的才是真会了；打不了勾的，回去看那一节。',
      '三、错了要回头。错题本里留着你的选项与正确答案，对照解析看一遍，比重做十遍有用。',
      '四、考前只翻两页。公式速查与易错点总表，十分钟过一遍。'
    ],
    titleEn: 'Start with one cup of coffee,',
    titleEmEn: 'learn the whole of accounting.',
    deckEn: 'This is not a book to memorise. You will watch one shop open, keep its books, work out its profit, and finally be assessed by a bank. Twenty-seven chapters later, you will be doing these numbers yourself.',
    aboutTitleEn: 'Why this book looks like this',
    aboutEn: [
      'Most accounting textbooks break the subject into definitions, and students still cannot calculate. This book does the opposite: every example comes from one sole trader, <strong>Nord</strong>, from opening day to the year-end statements, with the numbers tying up end to end. By Chapter 15 every line of those statements traces back to an earlier chapter.',
      'Practice is not an optional extra. Each chapter ends with three quick questions, each explained; mistakes go into the mistake book automatically and come back on a forgetting curve — <strong>remembering beats merely doing</strong>.'
    ],
    howToEn: [
      '<strong>1. Read in order.</strong> Chapters depend on each other: the double entry in Chapter 3 is the floor of the statements in Chapter 15.',
      '<strong>2. Test as you go.</strong> Each chapter has a self-check; only what you can tick off have you really learned.',
      '<strong>3. Go back when you are wrong.</strong> The mistake book keeps the option you chose next to the right one.',
      '<strong>4. Before the exam, read two pages.</strong> The formula sheet and the list of traps, ten minutes each.'
    ]
  },

  math: {
    id: 'math',
    code: '0580',
    kicker: 'CAMBRIDGE IGCSE · O LEVEL MATHEMATICS 0580 / 0980 (Core & Extended)',
    name: '数学',
    nameEn: 'Mathematics',
    short: '数学',
    stats: { chapters: 24, questions: 700, terms: 160 },
    kickerShort: 'IGCSE 数学 · 0580',
    tagline: '一张Folio，几门功课。',
    kickerEnNote: 'IGCSE Mathematics · 0580',
    title: '先把数算对，',
    titleEm: '再把题读懂。',
    deck: '数学丢分很少是因为不会，多半是因为读错、写乱、算到最后一步出错。这本书按「读题 → 选法 → 算 → 检查」四步走，每一章都用同一套路子，二十四章走完，你会知道分数丢在哪。',
    aboutTitle: '这本书为什么长这样',
    about: [
      '大多数数学教辅把公式排成一张表，学生背下来了，遇到题还是不知道用哪一个。这本书反过来：每章先给一个真实情境，再从中长出公式，最后用真题验证。你学到第 15 章时，前面每一章的式子都会在西塔角（SOHCAHTOA）与正弦定理里重新出现。',
      '练习不是附加题。每道题都带「为什么这样算」的解析，而不只是答案；做错的题自动进错题本，按记忆曲线安排复习——<strong>同一种错不犯第二次，比多刷十套卷有用</strong>。'
    ],
    howTo: [
      '一、先看例子，再动手。每章都有分步演算，遮住答案自己写一遍，比看三遍强。',
      '二、公式要会推。推导一遍，忘了还能自己找回来；只背结论，考场一变形就废。',
      '三、单位与有效数字是分。0580 的答案分常常挂在单位、小数位、精确度上。',
      '四、错题按类型整理。同一类错连着两次，就回那一章重读，而不是继续刷题。'
    ],
    taglineEn: 'One desk, several subjects.',
    titleEn: 'Get the arithmetic right,',
    titleEmEn: 'then read the question properly.',
    deckEn: 'Marks in maths are rarely lost because you cannot do it. They are lost reading the question wrong, writing it messily, or slipping in the last step. This book works in four moves — read, choose a method, calculate, check — for twenty-four chapters.',
    aboutTitleEn: 'Why this book looks like this',
    aboutEn: [
      'Most maths revision guides print the formulas in a table. Students memorise the table and still do not know which line to use. This book does the opposite: each chapter starts from a real situation, grows the formula out of it, and then checks it against exam-style questions. By Chapter 15, every earlier formula reappears inside SOHCAHTOA and the sine rule.',
      'Practice is not an optional extra. Every question is explained by <em>why</em> the method works, not just the answer; mistakes are collected and rescheduled on a forgetting curve — <strong>never repeating the same error beats another ten papers</strong>.'
    ],
    howToEn: [
      '<strong>1. See an example, then do one.</strong> Every chapter has a worked example; cover the answer and write it yourself.',
      '<strong>2. Derive the formula.</strong> If you can rebuild it, a twist in the exam will not break you.',
      '<strong>3. Units and significant figures are marks.</strong> In 0580, accuracy marks hang on units and rounding.',
      '<strong>4. Sort your mistakes by type.</strong> Two of the same kind means go back to that chapter, not on to more questions.'
    ]
  }
};

window.SUBJECT_ORDER = ['acct', 'math'];

/* 当前学科：先看 URL（?sub=math），再看本地记住的选择，最后回落到会计 */
window.currentSubject = (function () {
  try {
    var q = (location.search.match(/[?&]sub=([a-z]+)/) || [])[1];
    if (q && window.SUBJECT_META[q]) return q;
    var saved = localStorage.getItem('desk.subject');
    if (saved && window.SUBJECT_META[saved]) return saved;
  } catch (e) {}
  return 'acct';
})();

window.SUBJECT = window.SUBJECT_META[window.currentSubject];
