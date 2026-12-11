/* ============================================================
   i18n-ui.js — 界面文字词典（中 → 英）
   ------------------------------------------------------------
   只放「界面本身」的字符串：导航、标题、按钮、提示、空状态、页脚。
   内容（术语、讲义、考点、公式）走 data/lang-en.js 的数据层，
   不在这个文件里。键必须与运行时文本节点的完整内容一致。
   `pats` 处理带数字的模板句，正则匹配整串、用 $1 回填。
   章节名与板块名由 tools/build-i18n-auto.js 从 curriculum 生成。
   ============================================================ */
window.I18N_DICT = {

  /* ---- 品牌与页脚 ---- */
  'Folio': 'Ledger', 'Folio': 'Folio',
  '书桌': 'Folio', '书桌 Folio': 'Folio',
  'Folio': 'Folio', 'Folio': 'Folio', '切换学科': 'Switch subject',
  '会计': 'Accounting', '数学': 'Mathematics',
  'Folio': 'Ledger · Folio',
  'Folio · 从零学会计': 'Accounting from scratch',
  '离线可读': 'Reads offline',
  '完全离线': 'Fully offline',
  '离线运行': 'Runs offline',
  '不联网、不调用任何模型，学习记录只存在这台设备上。':
    'No network calls and no model calls — your progress stays on this device.',
  '内容基于 Cambridge IGCSE & O Level Accounting（2nd ed.）的章节结构重写，非官方教材，不替代剑桥评分方案。':
    'Rewritten around the chapter structure of Cambridge IGCSE & O Level Accounting (2nd ed.). Not an official textbook and not a substitute for Cambridge’s mark schemes.',

  /* ---- 导航 ---- */
  '学': 'Learn', '词': 'Words', '练': 'Practise', '看': 'Track',
  '学习路径': 'Learning path', '课程精讲': 'Lessons',
  '中英词库': 'Glossary', '术语词云': 'Term cloud', '导出词汇表': 'Export word list',
  '题库练习': 'Question bank', '错题本': 'Mistakes', '答题方法': 'Command words',
  '公式速查': 'Formula sheet', '考点地图': 'Exam points', '闪卡复习': 'Flashcards',
  '学习进度': 'Progress',
  '搜索章节、术语、考点': 'Search chapters, terms, exam points',

  /* ---- 首页 ---- */
  '从一杯咖啡开始，': 'Start with one cup of coffee,',
  '学会整套会计。': 'learn the whole of accounting.',
  '从第 1 章开始': 'Start from Chapter 1',
  '翻目录': 'See the contents',
  '这本书为什么长这样': 'Why this book looks like this',
  '怎么读': 'How to read it',
  '目录': 'Contents',
  '二十七章': 'Twenty-seven chapters',
  '七个板块，一条路径': 'Seven sections, one path',
  '27 章，按板块推进': '27 chapters, section by section',
  '每章 = 通俗讲解 + 分步演算 + 易错点 + 课堂提问。建议顺序学，因为后面的例子会用前面的结论。':
    'Every chapter is a plain-language walkthrough, a worked example, the traps, and a few questions. Read in order — later examples use earlier results.',
  '每章有通俗讲解、分步演算、学完自检与章末速测。':
    'Each chapter has a walkthrough, a worked example, a self-check and an end-of-chapter quiz.',
  '按自己的节奏来，不必从头刷到尾。': 'Take your own pace; there is no need to grind from cover to cover.',
  '先学，再练': 'Learn first, then practise',
  '去题库练几道，错题会自动收进来。': 'Try a few questions — mistakes are collected automatically.',

  /* ---- 学习页 / 章节 ---- */
  '已学': 'Read', '未学': 'Unread', '章节': 'Chapters', '章节明细': 'Chapter detail',
  '已学完章节': 'Chapters finished', '整体进度': 'Overall progress', '各板块完成度': 'Completion by section',
  '学完你能': 'By the end you can', '学完自检': 'Self-check', '课堂提问': 'In-class questions',
  '每章都标了预计阅读时间；读过的会变淡。': 'Each chapter shows an estimated reading time; finished ones fade out.',
  '返回课程': 'Back to lessons', '去学这一章': 'Study this chapter', '下一章': 'Next chapter',
  '上一章': 'Previous chapter', '上一题': 'Previous', '下一题': 'Next',
  '上一个': 'Previous', '下一个': 'Next',
  '例子': 'Example', '分析': 'Analysis', '小结': 'Summary',
  '易错点': 'Traps', '口诀': 'Mnemonic', '分步演算': 'Worked example',

  /* ---- 题库 ---- */
  '题库': 'Question bank', '题库语种': 'Question language', '题型': 'Type', '题量': 'How many',
  '范围': 'Scope', '模式': 'Mode',
  '题目来源': 'Question source', '全部题目': 'All questions',
  '只看真题（带官方答案）': 'Real exam questions only (official answers)',
  '只看仿真题': 'Practice-written questions only',
  '回去重读': 'Go back to', '下一步': 'Next step', '全部': 'All', '全书混合': 'Whole book',
  '全部章节': 'All chapters', '全部题型': 'All types', '全部板块': 'All sections', '全部类别': 'All categories',
  '开始练习': 'Start practice', '直接做题': 'Go straight to questions', '重新选择': 'Choose again',
  '即时解析（练习）': 'Instant explanations',
  '交卷后看分（模拟）': 'Score at the end',
  '交错练习（跨章混合）': 'Interleaved practice (mixed chapters)',
  '中文讲解 · 保留英文术语': 'Chinese explanations, English terms kept',
  '中文': 'Chinese', '中英': 'Bilingual', '英文术语': 'English term', '英文定义': 'English definition',
  '中英术语条目': 'Bilingual glossary entries', '把这 266 条词带走': 'Take all the terms with you',
  '中英对照': 'Bilingual', '纯英 English': 'English only',
  '选语种与范围开始。纯英模式全部使用英文题干与选项，并按英文术语判分；计算、分录、填表由生成器出题，两边都有。':
    'Pick a language and a scope. English mode uses English stems, options and marking; calculations, entries and tables are generated in both languages.',
  '静态': 'static', '生成式': 'generated',
  '导出': 'Export', '导出词汇表': 'Export word list', '打印 / PDF': 'Print / PDF',
  '预览（前 8 条）': 'Preview (first 8)',
  '选好范围与字段，导出成 CSV（Excel 可直接打开）、Markdown、Anki 卡片或 JSON。':
    'Choose a scope and fields, then export as CSV (opens in Excel), Markdown, Anki cards or JSON.',
  '字段': 'Fields', '类别': 'Category', '显示': 'Showing', '排序': 'Sort',
  '按章节顺序': 'By chapter', '按英文 A–Z': 'English A–Z', '按重要度': 'By importance',
  '按章节数计算': 'Counted per chapter',
  '搜索英文或中文，例如 accrued / 应计': 'Search English or Chinese, e.g. accrued',

  /* ---- 词云 / 闪卡 ---- */
  '字号 = 该术语的考点权重；颜色 = 所属板块。点击任意词条直接打开解释。':
    'Size = how heavily the term is examined; colour = its section. Click any word for its definition.',
  '字号越大，说明这条术语在考试里越核心。看到不认识的词，点一下就有解释。如果你发现某个大词很陌生，那就是你要优先补的地方。':
    'The bigger the word, the more central it is. Click an unfamiliar term for its definition — a large word you do not know is where to start.',
  '一眼看出哪些词最重要': 'See at a glance which words matter most',
  '一条通用规则': 'One general rule',
  '术语闪卡': 'Term flashcards', '间隔重复，把该记的焊进脑子': 'Spaced repetition, until it sticks',
  '点击翻开': 'Click to flip', '记得 · 进下一盒': 'Remembered · to the next box',
  '忘了 · 回第 1 盒': 'Forgotten · back to box 1',
  '答对一次进下一盒，答错回到第 1 盒。盒子越深，下次出现得越晚——1 天 → 3 天 → 7 天 → 21 天。':
    'A right answer moves a card up, a wrong one sends it back to box 1. Deeper boxes wait longer — 1 → 3 → 7 → 21 days.',
  '盒子越深，下次出现得越晚：1 天 → 2 天 → 4 天 → 8 天':
    'Deeper boxes wait longer: 1 → 2 → 4 → 8 days',
  '已复习卡片': 'Cards reviewed', '已稳固（第 4 盒以上）': 'Solid (box 4 or above)',
  '现在待复习': 'Due now', '记忆': 'Memory', '题目记忆': 'Question memory',
  '已进入记忆 0 题': '0 questions in memory',
  '暂时没有到期题目，去练习积累记忆': 'Nothing due yet — practise to build up memory',
  '盒 1': 'Box 1', '盒 2': 'Box 2', '盒 3': 'Box 3', '盒 4': 'Box 4', '盒 5': 'Box 5',

  /* ---- 错题本 / 进度 ---- */
  '还没有错题': 'No mistakes yet',
  '错题自动收集，按记忆曲线安排复习，直到真的记住。':
    'Mistakes are collected automatically and rescheduled on a forgetting curve until they stick.',
  '每道题都留着你当时的选项。绿色的正确答案、红色的是你选的，连同解析一起看，比重做十遍有用。':
    'Every question keeps the option you chose: green for the right answer, red for yours. Reading both with the explanation beats redoing ten questions.',
  '答题正确率': 'Accuracy', '累计答题': 'Questions answered',
  '今日目标': 'Today’s goal', '正确率': 'Accuracy', '练错，能改': 'Get it wrong, then fix it',
  '你的账，也记下来了': 'Your own ledger is being kept too',
  '已开始复习': 'Review started', '全部通过': 'All passed', '全对': 'All correct',

  /* ---- 考点地图 ---- */
  '考试到底考什么': 'What the exam actually asks',
  '每条考点包含：考什么、怎么考、多少分、常见陷阱。按章节组织。':
    'Each exam point gives the topic, how it is tested, the marks and the usual trap — organised by chapter.',
  '速查': 'Quick reference',

  /* ---- 指令词 ---- */
  'Paper 2 · 答题方法': 'Paper 2 · Answering technique',
  '同一个问题，动词决定怎么答': 'Same question — the verb decides how to answer',
  '指令词（command word）不是客套话，它直接对应评分标准。看清题目用的是 State 还是 Explain，比多写两行字有用得多。':
    'A command word is not decoration: it maps straight onto the mark scheme. Spotting State rather than Explain is worth more than two extra lines.',
  '怎么答': 'How to answer', '常见失分': 'Common lost marks',
  '分值 = 得分点数量。1 分的题写一句，4 分的题至少写两个「原因 + 后果」。宁可写短而准，不要写长而空。':
    'Marks = the number of scoring points. One sentence for 1 mark; two “cause + consequence” pairs for 4. Short and exact beats long and empty.',

  /* ---- 公式页 ---- */
  '考试时要用的公式，都在这一页': 'Every formula you need, on one page',
  '左边是算的，右边是容易算错的。考前十分钟扫一遍，比再刷十道题有用。':
    'The left column is the formula, the right column is where people get it wrong. Ten minutes here beats ten more questions.',

  /* ---- 设置 ---- */
  '外观与名称': 'Appearance & name', '切换外观': 'Switch appearance', '设置': 'Settings',
  '菜单': 'Menu', '收藏': 'Bookmark', '清空': 'Reset', '清空全部学习记录': 'Reset all study data',
  '确定清空所有学习记录？此操作不可撤销。': 'Reset all study data? This cannot be undone.',
  '开始使用': 'Start', '英文对照': 'English available',

  /* ---- 导出页 ---- */
  'CSV（Excel）': 'CSV (Excel)', 'Anki 卡片': 'Anki cards', 'Anki 怎么用': 'How to use the Anki file',
  '下载的 .txt 是「正面→背面」的制表符格式，在 Anki 里选「导入文件」，字段分隔符选 Tab，即可生成 266 张术语卡。中文释义在背面，适合考前突击。':
    'The downloaded .txt is tab-separated (front → back). In Anki choose Import, set the field separator to Tab, and you get 266 term cards with the Chinese on the back.',

  '去练习': 'Practise now', '占 30%': '30% of the paper', '占 70%': '70% of the paper',
  '英文术语、原书定义、一句人话解释、一个例子、一条考试提示。点任意一条展开详情。':
    'English term, original definition, a plain-language gloss, an example and an exam tip. Click any entry to expand it.',
  '从零学会会计。27 章、366 道题，全部离线。': 'Accounting from scratch. 27 chapters, 366 questions, all offline.',
  'Leitner 五盒 · 1 / 2 / 4 / 8 天': 'Leitner, five boxes · 1 / 2 / 4 / 8 days',
  'P1 · 选择题卷': 'P1 · Multiple choice paper', 'P2 · 结构化大题卷': 'P2 · Structured paper',
  '记忆类 4': 'Recall · 4', '解释类 4': 'Explain · 4', '计算与制表 3': 'Calculate & prepare · 3',
  '评价类 5': 'Evaluate · 5', '去练习': 'Practise now',

  '课程': 'Lessons', '起点': 'Start', '这一章': 'This chapter', '接下来': 'Next',
  '先看这个': 'Start here', '本章最该记住': 'What to take from this chapter',
  '本章术语': 'Terms in this chapter', '本章目录': 'In this chapter',
  '标记本章已学完': 'Mark this chapter as read', '没有前置章节': 'No earlier chapter',
  '点开看答案': 'Click to see the answer', '章末速测': 'End-of-chapter quiz',
  '练这一章': 'Practise this chapter', '考点': 'Exam point',
  '能打勾的才是真会了': 'Only what you can tick off have you really learned',
  '这一章要带走的东西': 'What this chapter leaves you with',
  '从零开始': 'From the beginning',
  '对': 'True', '错': 'False', '对 True': 'True', '错 False': 'False',
  '终点': 'End', '全书完结': 'That is the whole book', '去题库综合练': 'Go and practise everything',
  '这章的讲义还在写': 'The lesson text for this chapter is being written',
  '词库和考点已经可以看了。': 'The glossary and exam points are ready in the meantime.',
  '题库': 'Question bank',

  /* ---- 通用词 ---- */
  '列表': 'List', '卡片': 'Cards', '报表': 'Statements',
  '计算': 'Calculation', '简答': 'Short answer', '解释': 'Explain', '评价': 'Evaluate',
  '判断对错': 'True / false', '单项选择': 'Multiple choice', '概念填空': 'Fill in',
  '借贷分录': 'Journal entry', '填表': 'Complete the table', '术语配对': 'Matching',
  '步骤排序': 'Ordering', '记录': 'Recording', '凭证': 'Documents', '概念': 'Concepts',
  '基础': 'Basics', '现代': 'Modern practice', '验证': 'Verification', '程序': 'Procedures',
  '考试提示': 'Exam tip', '中文解释': 'Chinese explanation', '一句人话': 'In plain words'
};

/* 模板句：整串匹配，$1 回填数字 */
window.I18N_PATS = [
  [/^(\d+) 分钟$/, '$1 min'],
  [/^(\d+) 题$/, '$1 questions'],
  [/^(\d+) 道题$/, '$1 questions'],
  [/^(\d+) 条$/, '$1 entries'],
  [/^(\d+) 章$/, '$1 chapters'],
  [/^(\d+) 个教学块$/, '$1 blocks'],
  [/^(\d+) 天$/, '$1 days'],
  [/^已学 (\d+) \/ (\d+) 章 · 掌握 (\d+)$/, 'Read $1 / $2 chapters · mastered $3'],
  [/^显示 (\d+) \/ (\d+) 条$/, 'Showing $1 / $2'],
  [/^显示 (\d+) \/ (\d+) 条（按考点权重排布，字号越大越核心）$/, 'Showing $1 / $2 (sized by exam weight)'],
  [/^全部 (\d+) 条$/, 'All $1'],
  [/^全部 (\d+)$/, 'All $1'],
  [/^全部错题 · (\d+) 道$/, 'All mistakes · $1'],
  [/^错题本（(\d+)）$/, 'Mistakes ($1)'],
  [/^复习题目（(\d+)）$/, 'Review questions ($1)'],
  [/^仅我收藏的（(\d+) 条）$/, 'Bookmarked only ($1)'],
  [/^剩余 (\d+) 张 · 点击卡片翻面$/, '$1 cards left · click to flip'],
  [/^连续 (\d+) 天$/, 'Streak: $1 days'],
  [/^已进入记忆 (\d+) 题$/, '$1 questions in memory'],
  [/^易错点 (\d+) 条$/, 'Traps: $1'],
  [/^(\d+) 小时 (\d+) 分 · (\d+) 道单选$/, '$1 h $2 min · $3 multiple choice'],
  [/^(\d+) 小时 (\d+) 分 · (\d+) 道大题$/, '$1 h $2 min · $3 structured questions'],
  [/^满分 (\d+) 分$/, 'Out of $1 marks'],
  [/^(\d+)–(\d+) 分$/, '$1–$2 marks'],
  [/^(\d+) 分$/, '$1 marks'],
  [/^中英对照 (\d+)$/, 'Bilingual $1'],
  [/^纯英 English (\d+)$/, 'English only $1'],
  [/^九种题型 · 中英 (\d+) 题 \/ 纯英 (\d+) 题$/, 'Nine question types · bilingual $1 / English only $2'],
  [/^(\d+) 条术语，中英对照$/, '$1 terms, English and Chinese'],
  [/^(\d+) 章精讲、(\d+) 条中英术语、(\d+) 道题（中英 \/ 纯英两套）、(\d+) 种题型。.*$/,
    '$1 chapters, $2 bilingual terms, $3 questions (bilingual / English only), $4 question types. All examples come from one business — Nord — from opening day to the bank’s assessment.'],
  [/^(\d+) 组$/, '$1 groups'],
  [/^板块 (\d+)$/, 'Section $1'],
  [/^板块 (\d+) · (.+)$/, 'Section $1 · $2'],
  [/^板块 (\d+) (.+)$/, 'Section $1 $2'],
  [/^第 (\d+) 章 · (.+)$/, 'Chapter $1 · $2'],
  [/^把这 (\d+) 条词带走$/, 'Take all $1 terms with you'],
  [/^([\d.]+) 小时$/, '$1 h'],
  [/^([\d.]+) 小时 (\d+) 分$/, '$1 h $2 min'],
  [/^约 (\d+) 道短题$/, 'about $1 short questions'],
  [/^([\d.]+) 小时 · 约 (\d+) 道短题$/, '$1 h · about $2 short questions'],
  [/^([\d.]+) 小时 (\d+) 分 · 约 (\d+) 道短题$/, '$1 h $2 min · about $3 short questions'],
  [/^([\d.]+) 小时 · 约 (\d+) 道大题$/, '$1 h · about $2 structured questions'],
  [/^([\d.]+) 小时 (\d+) 分 · 约 (\d+) 道大题$/, '$1 h $2 min · about $3 structured questions'],
  [/^下载的 \.txt 是「正面→背面」的制表符格式，在 Anki 里选「导入文件」，字段分隔符选 Tab，即可生成 (\d+) 张术语卡。中文释义在背面，适合考前突击。$/,
    'The downloaded .txt is tab-separated (front → back). In Anki choose Import, set the field separator to Tab, and you get $1 term cards, with the Chinese on the back for last-minute revision.'],
  [/^约 (\d+) 道大题$/, 'about $1 structured questions'],
  [/^([\d.]+) 小时 (\d+) 分 · 约 (\d+)–(\d+) 道大题$/, '$1 h $2 min · about $3–$4 structured questions'],
  [/^([\d.]+) 小时 · 约 (\d+)–(\d+) 道大题$/, '$1 h · about $2–$3 structured questions'],
  [/^占 (\d+)%$/, '$1% of the paper'],
  [/^从零学会会计。(\d+) 章、(\d+) 道题，全部离线。$/, 'Accounting from scratch. $1 chapters, $2 questions, all offline.'],
  [/^(\d+) 条术语$/, '$1 terms'],
  [/^本章术语 · (\d+)$/, 'Terms in this chapter · $1'],
  [/^(\d+) 题 · 点选项即时判分$/, '$1 questions · instant marking'],
  [/^练整章 (\d+) 题$/, 'Practise the whole chapter ($1)'],
  [/^公式 (\d+) 组$/, '$1 formula groups'],
  [/^题库总量（纯英 (\d+)）$/, 'Bank total (English only $1)'],
  [/^（(\d+) 静态）$/, '($1 static)'],
  [/^（(\d+) 静态 \+ 生成）$/, '($1 static + generated)'],
  [/^单项选择（(\d+) 静态）$/, 'Multiple choice ($1 static)'],
  [/^判断对错（(\d+) 静态）$/, 'True / false ($1 static)'],
  [/^概念填空（(\d+) 静态）$/, 'Fill in ($1 static)'],
  [/^借贷分录（(\d+) 静态 \+ 生成）$/, 'Journal entry ($1 static + generated)'],
  [/^填表（(\d+) 静态 \+ 生成）$/, 'Complete the table ($1 static + generated)'],
  [/^术语配对（(\d+) 静态）$/, 'Matching ($1 static)'],
  [/^步骤排序（(\d+) 静态）$/, 'Ordering ($1 static)'],
  [/^简答（(\d+) 静态）$/, 'Short answer ($1 static)'],
  [/^计算（(\d+) 静态 \+ 生成）$/, 'Calculation ($1 static + generated)'],
  [/^（$/, ' ('],
  [/^）$/, ') '],
  [/^静态$/, 'static'], [/^生成$/, 'generated']
];

/* ---- 章节名与板块名：由 tools/build-i18n-auto.js 从 curriculum 生成 ---- */
(function () {
  var M = window.__I18N_AUTO || {};
  Object.keys(M).forEach(function (k) { if (M[k]) window.I18N_DICT[k] = M[k]; });
})();
