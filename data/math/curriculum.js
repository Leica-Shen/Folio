/* ============================================================
   math/curriculum.js — 0580 的 6 单元 / 24 章
   ------------------------------------------------------------
   章节顺序对齐 Cambridge IGCSE Mathematics（Core and Extended,
   Morrison & Hamshaw, 2nd ed.）的单元编排：一个单元四章，
   前一章的概念是后一章的地基。
   ============================================================ */
window.CURRICULUM = {
  sections: [
    { no: 1, slug: 'number-algebra', en: 'Number and algebra', zh: '数与式',
      blurb: '数的分类、代数式、角与形状、数据的第一次整理——四块地基。',
      blurbEn: 'Classifying numbers, algebraic expressions, lines and shapes, a first pass at data — four foundations.', chapters: [1, 2, 3, 4] },
    { no: 2, slug: 'fractions-equations', en: 'Fractions, equations and space', zh: '分数、方程与空间',
      blurb: '分数与标准形式、解方程与变形、周长面积体积、概率入门。',
      blurbEn: 'Fractions and standard form, solving and rearranging, perimeter–area–volume, an introduction to probability.', chapters: [5, 6, 7, 8] },
    { no: 3, slug: 'sequences-graphs', en: 'Sequences, graphs and shape', zh: '数列、图象与图形',
      blurb: '数列与集合、直线与二次方程、勾股与相似、平均与离散程度。',
      blurbEn: 'Sequences and sets, straight lines and quadratics, Pythagoras and similarity, averages and spread.', chapters: [9, 10, 11, 12] },
    { no: 4, slug: 'measurement-trig', en: 'Measurement and trigonometry', zh: '测量与三角',
      blurb: '测量与精确度、不等式、比例尺方位角与三角、散点图。',
      blurbEn: 'Measurement and accuracy, inequalities, scale drawings with bearings and trigonometry, scatter diagrams.', chapters: [13, 14, 15, 16] },
    { no: 5, slug: 'money-curves', en: 'Money, curves and symmetry', zh: '理财、曲线与对称',
      blurb: '利息与汇率、曲线图象、对称、直方图与累积频率。',
      blurbEn: 'Interest and exchange rates, curve graphs, symmetry, histograms and cumulative frequency.', chapters: [17, 18, 19, 20] },
    { no: 6, slug: 'ratio-vectors', en: 'Ratio, functions and vectors', zh: '比例、函数与向量',
      blurb: '比与率、函数与复合函数、向量与变换、树形图与韦恩图。',
      blurbEn: 'Ratio and rate, functions and composite functions, vectors and transformations, tree diagrams and Venn diagrams.', chapters: [21, 22, 23, 24] }
  ],

  chapters: [
    { no: 1, sec: 1, en: 'Reviewing number concepts', zh: '数的概念回顾', minutes: 22, hook: '数不是一条线，而是一族一族的东西：整数、分数、小数、质数、平方数。先把族认清，后面的题才不会算错方向。',
      objectives: ['分辨有理数、无理数、质数与合数', '做负数、分数、小数的四则运算', '用质因数分解求最大公约数与最小公倍数', '估算并判断答案是否合理'] },
    { no: 2, sec: 1, en: 'Making sense of algebra', zh: '读懂代数式', minutes: 24, hook: '代数式是把一句话压成一行符号。读不懂它，不是因为你不会算，是因为没人告诉你它在说什么。',
      objectives: ['把文字叙述翻译成代数式', '合并同类项、去括号', '代入求值', '识别并写出简单的公式'] },
    { no: 3, sec: 1, en: 'Lines, angles and shapes', zh: '线、角与图形', minutes: 24, hook: '几何题的第一句话永远是「已知什么」。角的关系只有几条，认出来就赢了一半。',
      objectives: ['使用余角、补角、对顶角的性质', '计算平行线相关的角', '识别多边形并按边数求内角和', '判断图形的对称性'] },
    { no: 4, sec: 1, en: 'Collecting, organising and displaying data', zh: '数据的收集与呈现', minutes: 20, hook: '一张画错的统计图，比没有图更容易骗人。先学会看图，再学画图。',
      objectives: ['区分数据类型与抽样方法', '读并画条形图、饼图、折线图', '识别误导性的统计图', '整理频数表'] },

    { no: 5, sec: 2, en: 'Fractions and standard form', zh: '分数与标准形式', minutes: 22, hook: '分数不是「除不尽才写成分数」，它是最精确的一种写法；标准形式则专治天文数字和纳米尺度。',
      objectives: ['做分数的四则运算与约分', '在分数、小数、百分数之间换算', '用标准形式表示很大与很小的数', '做标准形式的乘除'] },
    { no: 6, sec: 2, en: 'Equations and rearranging formulae', zh: '解方程与公式变形', minutes: 26, hook: '解方程不是「移项变号」的咒语，而是「两边同时做同一件事」。懂了这句，什么变形都不怕。',
      objectives: ['解一元一次方程', '解含括号与分数的方程', '变换公式的主项', '用方程解应用题'] },
    { no: 7, sec: 2, en: 'Perimeter, area and volume', zh: '周长、面积与体积', minutes: 26, hook: '公式只记三个：长方形、三角形、圆。其余的图形都是切、补、减出来的。',
      objectives: ['计算多边形与圆的周长和面积', '用切补法求组合图形面积', '计算棱柱、圆柱的体积与表面积', '认识弧长与扇形面积'] },
    { no: 8, sec: 2, en: 'Introduction to probability', zh: '概率入门', minutes: 20, hook: '概率就是把「可能」写成 0 到 1 之间的一个数。写不出来，说明你还没数清楚一共有多少种可能。',
      objectives: ['用 0–1 表示事件的概率', '计算等可能事件的概率', '使用互斥与互补关系', '做简单的期望次数计算'] },

    { no: 9, sec: 3, en: 'Sequences and sets', zh: '数列与集合', minutes: 22, hook: '数列的规律不止一种，先看差、再看比、再看平方——三个动作能认出九成的题。',
      objectives: ['写出数列的下一项与通项', '识别等差数列与等比数列', '用集合符号表示关系', '画韦恩图并求交、并、补'] },
    { no: 10, sec: 3, en: 'Straight lines and quadratic equations', zh: '直线与二次方程', minutes: 28, hook: '直线看斜率与截距，二次看开口与交点。图形题先画图，方程题先配方或分解。',
      objectives: ['求直线的斜率、方程与交点', '解一元二次方程（分解、配方、公式）', '画二次函数图象并读出顶点', '用图象法解联立方程'] },
    { no: 11, sec: 3, en: 'Pythagoras’ theorem and similar shapes', zh: '勾股定理与相似图形', minutes: 26, hook: '勾股管「同一个三角形里三条边」，相似管「两个三角形之间三组比」。两件事常在同一题里接力。',
      objectives: ['用勾股定理求边长', '判断并计算相似图形的比', '用面积比与体积比', '解含相似的实际问题'] },
    { no: 12, sec: 3, en: 'Averages and measures of spread', zh: '平均数与离散程度', minutes: 22, hook: '平均数告诉你「大概多少」，方差和标准差告诉你「差别多大」。只看平均数，会被同一组数据骗两次。',
      objectives: ['计算平均数、中位数、众数', '从频数表求平均', '计算极差、四分位距与标准差', '比较两组数据的分布'] },

    { no: 13, sec: 4, en: 'Understanding measurement', zh: '测量的理解', minutes: 20, hook: '测量题的分，一半挂在单位换算上：cm² 与 m² 差 10000 倍，不是 100 倍。',
      objectives: ['做长度、面积、体积的单位换算', '按精度要求四舍五入', '计算绝对误差与相对误差', '判断有效数字与边界值'] },
    { no: 14, sec: 4, en: 'Further solving of equations and inequalities', zh: '方程与不等式的进阶', minutes: 26, hook: '不等式与方程只差一条：乘除负数时，不等号要翻身。这一条忘了，答案就整个反了。',
      objectives: ['解联立一次方程', '解一元一次不等式并在数轴表示', '解分式方程并检验增根', '用不等式解实际问题'] },
    { no: 15, sec: 4, en: 'Scale drawings, bearings and trigonometry', zh: '比例尺、方位角与三角', minutes: 30, hook: '三角题九成可以先用一句话定位：我知道哪三条边/哪个角，要求哪一个。定完位，公式自己会浮出来。',
      objectives: ['用比例尺换算实际距离', '读与写三位数方位角', '用正弦、余弦、正切求边与角', '用正弦定理与余弦定理解任意三角形'] },
    { no: 16, sec: 4, en: 'Scatter diagrams and correlation', zh: '散点图与相关性', minutes: 18, hook: '相关不等于因果。散点图上一条漂亮的趋势线，也可能只是两个都在涨的东西。',
      objectives: ['画散点图并描述相关', '识别正相关、负相关与无关', '画出并解读最佳拟合线', '区分相关与因果'] },

    { no: 17, sec: 5, en: 'Managing money', zh: '金钱管理', minutes: 22, hook: '利息、折扣、汇率、税费，都是同一个动作：先算「变多少」，再算「变成多少」。',
      objectives: ['计算单利与复利', '处理折扣、加价与税费', '做汇率换算', '读懂工资单与账单'] },
    { no: 18, sec: 5, en: 'Curved graphs', zh: '曲线图象', minutes: 26, hook: '二次、三次、反比例、指数，四种曲线四种脾气。认图形比记公式快。',
      objectives: ['画并识别二次函数图象', '画出反比例与指数图象', '求图象与坐标轴的交点', '用图象解方程与不等式'] },
    { no: 19, sec: 5, en: 'Symmetry', zh: '对称', minutes: 18, hook: '对称有两种：线对称（翻过去重合）与旋转对称（转一圈重合）。数错了，多半是把两者混了。',
      objectives: ['找出图形的对称轴条数', '判断旋转对称的阶数', '画对称图形与旋转图形', '识别平面图形的对称性质'] },
    { no: 20, sec: 5, en: 'Histograms and frequency distribution diagrams', zh: '直方图与频数分布图', minutes: 22, hook: '组距不等的直方图，柱子高度不是频数，是频数密度——这是最容易丢分的一处。',
      objectives: ['由频数表画直方图', '在组距不等时用频数密度', '画累积频率曲线并求中位数', '从图中读出分位数'] },

    { no: 21, sec: 6, en: 'Ratio, rate and proportion', zh: '比、率与比例', minutes: 20, hook: '比是「份数」，率是「每单位」，比例是「两边一起变」。三个词分清，应用题就不再绕。',
      objectives: ['化简比并按比分配', '计算速率、密度、单价等率', '判断正比例与反比例', '用比例解实际问题'] },
    { no: 22, sec: 6, en: 'More equations, formulae and functions', zh: '方程、公式与函数进阶', minutes: 28, hook: '函数是「输入一个数，输出一个数」的机器；复合函数是把两台机器接起来。看清顺序，别接反。',
      objectives: ['理解函数记号与定义域', '求复合函数与反函数', '变换含根号与分式的公式', '解二元二次方程组'] },
    { no: 23, sec: 6, en: 'Vectors and transformations', zh: '向量与变换', minutes: 28, hook: '向量只管「往哪走多远」，不管从哪出发。变换只管「怎么动」，不管动了几次。',
      objectives: ['用列向量表示并运算向量', '判断向量是否平行与共线', '做平移、旋转、反射、放大', '写出变换的矩阵表示'] },
    { no: 24, sec: 6, en: 'Probability using tree diagrams and Venn diagrams', zh: '用树形图与韦恩图求概率', minutes: 24, hook: '「不放回」与「放回」，一步之差，分母全变。画树形图时先问这一句。',
      objectives: ['画树形图求复合事件概率', '区分放回与不放回', '用韦恩图求概率', '判断事件的独立性'] }
  ]
};

window.CURRICULUM.book = {
  title: 'Cambridge IGCSE Mathematics Core and Extended',
  authors: 'Karen Morrison & Nick Hamshaw',
  publisher: 'Cambridge University Press, 2nd edition',
  codes: '0580 / 0980',
  firstExam: '2025',
  papers: [
    { id: 'P1', name: 'Paper 1', zh: '核心短题卷', en: 'Core short-answer', time: '1 小时', count: '约 25 道短题', marks: 56, weight: 35 },
    { id: 'P2', name: 'Paper 2', zh: '拓展短题卷', en: 'Extended short-answer', time: '1 小时 30 分', count: '约 25 道短题', marks: 70, weight: 35 },
    { id: 'P3', name: 'Paper 3', zh: '核心结构化卷', en: 'Core structured', time: '2 小时', count: '约 11 道大题', marks: 104, weight: 65 },
    { id: 'P4', name: 'Paper 4', zh: '拓展结构化卷', en: 'Extended structured', time: '2 小时', count: '约 11 道大题', marks: 130, weight: 65 }
  ],
  note: 'Core 考 P1 + P3，Extended 考 P2 + P4；两套之外还有 Paper 6 的替代实践题（部分中心）。'
};

window.CURRICULUM.byNo = {};
window.CURRICULUM.chapters.forEach(function (c) {
  window.CURRICULUM.byNo[c.no] = c;
  c.secZh = window.CURRICULUM.sections[c.sec - 1].zh;
  c.secEn = window.CURRICULUM.sections[c.sec - 1].en;
});
