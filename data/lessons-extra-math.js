/* ============================================================
   lessons-extra-math.js — 数学补充块（方法步骤 / 速查表）
   ------------------------------------------------------------
   每个「方法步骤」都是一套可复用的动作序列：学生在考场上照着走，
   就不会出现「看得懂但不知道从哪下手」。中英各一份，逐块对应。
   ============================================================ */
window.LESSONS_EXTRA = window.LESSONS_EXTRA || {};

window.LESSONS_EXTRA.math = {

  3: {
    blocks: [{ t: 'steps', title: '角与多边形的四步走', items: [
      '先找「已知角与所求角之间的关系」：同旁内角互补、同位角相等、对顶角相等、三角形内角和 180°。',
      '遇到两条线被一条截线穿过，先判断平行与否——不平行就没有同位角相等。',
      '多边形内角和用 (n − 2) × 180°，外角和恒为 360°；求边数时用外角更快。',
      '答案写成「角 ABC = …°」，不要只写数字，几何题的标记也是分。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for angles and polygons', items: [
      'Find the relation between the given and the wanted angle: co-interior add to 180°, corresponding are equal, vertically opposite are equal, angles in a triangle add to 180°.',
      'If two lines are cut by a transversal, check parallelism first — without it, corresponding angles are not equal.',
      'Interior angle sum of a polygon is (n − 2) × 180°; exterior angles always add to 360°, which is faster for finding n.',
      'Write the answer as “angle ABC = …°”, not a bare number: the labelling earns marks.'
    ] }] }
  },

  4: {
    blocks: [{ t: 'steps', title: '数据题的判断顺序', items: [
      '先看数据类型：分类（颜色、科目）、离散（人数）、连续（身高、时间）——分类只能用条形图或饼图。',
      '再看题目要什么：比较多少用条形图，看构成用饼图，看分布形状用直方图或茎叶图。',
      '饼图算圆心角：该类占比 × 360°；反算人数时先求 1° 代表多少人。',
      '自检：所有类别加起来必须等于总数；饼图圆心角加起来必须是 360°。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'How to choose a data display', items: [
      'Classify the data first: categorical (colour, subject), discrete (number of people), continuous (height, time). Categorical data only suits bar charts or pie charts.',
      'Then read what is asked: comparing counts → bar chart; showing composition → pie chart; showing shape → histogram or stem-and-leaf.',
      'For a pie chart, angle = proportion × 360°; to reverse it, find how many people one degree represents.',
      'Check: categories must add to the total, and pie-chart angles must add to 360°.'
    ] }] }
  },

  5: {
    blocks: [{ t: 'steps', title: '分数与标准形式的四步走', items: [
      '加减先通分：分母取最小公倍数，不要直接把分母相乘（会算大且约分麻烦）。',
      '除法一律改成乘倒数，再约分——先约分再乘，数字小一半。',
      '标准形式写成 a × 10ⁿ，其中 1 ≤ a < 10；加减先化成同一个 10 的幂再加。',
      '自检：结果的数量级对不对？0.003 × 0.004 应该是 1.2 × 10⁻⁵，不是 1.2 × 10⁻³。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for fractions and standard form', items: [
      'For addition and subtraction, use the lowest common denominator rather than multiplying the denominators.',
      'Turn every division into multiplication by the reciprocal, then cancel before multiplying.',
      'Standard form is a × 10ⁿ with 1 ≤ a < 10; to add or subtract, first convert to the same power of ten.',
      'Check the order of magnitude: 0.003 × 0.004 is about 1.2 × 10⁻⁵, not 1.2 × 10⁻³.'
    ] }] }
  },

  6: {
    blocks: [{ t: 'table', title: '解方程的顺序速查', head: ['情形', '第一步', '易错'], rows: [
      ['有分母', '两边同乘最简公分母', '漏乘不含分母的项'],
      ['有括号', '先展开或用分配律', '只乘首项'],
      ['两边都有未知数', '把未知数移到一边', '移项忘变号'],
      ['二次方程', '移项成 ax² + bx + c = 0 再分解/公式', '公式中 b² − 4ac 符号写错']
    ] }],
    en: { blocks: [{ t: 'table', title: 'Order of operations for solving equations', head: ['Case', 'First move', 'Common slip'], rows: [
      ['Fractions present', 'Multiply both sides by the common denominator', 'Forgetting terms without a fraction'],
      ['Brackets present', 'Expand first', 'Multiplying only the first term'],
      ['Unknowns on both sides', 'Collect the unknown on one side', 'Not changing sign when moving'],
      ['Quadratic', 'Rearrange to ax² + bx + c = 0, then factorise or use the formula', 'Wrong sign inside b² − 4ac']
    ] }] }
  },

  8: {
    blocks: [{ t: 'steps', title: '求概率的四步走', items: [
      '先写样本空间与总个数（样本点数），一步都别跳——分类错了后面全错。',
      '判断「互斥」还是「独立」：互斥用加法，独立用乘法。',
      '至少一个事件发生用补集：P(至少一个) = 1 − P(一个都没有)。',
      '自检：概率必须在 0 与 1 之间；把所有可能结果加起来应等于 1。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for probability', items: [
      'Write the sample space and count its outcomes before anything else.',
      'Decide mutually exclusive (add) or independent (multiply).',
      'For “at least one”, use the complement: P(at least one) = 1 − P(none).',
      'Check: every probability lies between 0 and 1, and all outcomes sum to 1.'
    ] }] }
  },

  9: {
    blocks: [{ t: 'steps', title: '数列与集合的三步走', items: [
      '先求相邻两项之差（等差）或之比（等比），判断类型。',
      '等差用第 n 项 a + (n − 1)d，求和用 n/2 × (首项 + 末项)；等比用 ar^(n−1)。',
      '集合题先画韦恩图，把「两个都满足」的人数填进交集，再从内往外填。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Three steps for sequences and sets', items: [
      'Compare consecutive terms: a constant difference means arithmetic, a constant ratio means geometric.',
      'Arithmetic: nth term a + (n − 1)d, sum n/2 × (first + last). Geometric: nth term ar^(n−1).',
      'For sets, draw a Venn diagram and put the “both” count in the intersection first, then work outwards.'
    ] }] }
  },

  10: {
    blocks: [{ t: 'steps', title: '直线与二次的四步走', items: [
      '直线先求斜率 m = (y₂ − y₁)/(x₂ − x₁)，上下顺序必须一致。',
      '用 y = mx + c 求截距：把已知点代进去解 c。',
      '平行则斜率相等，垂直则斜率乘积为 −1。',
      '二次方程优先因式分解，分解不了再用求根公式；两根之和 = −b/a，两根之积 = c/a，可用来验算。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for lines and quadratics', items: [
      'For a straight line find the gradient m = (y₂ − y₁)/(x₂ − x₁), keeping the same order top and bottom.',
      'Use y = mx + c and substitute a known point to find c.',
      'Parallel lines share a gradient; perpendicular gradients multiply to −1.',
      'Factorise a quadratic before reaching for the formula; check with sum = −b/a and product = c/a.'
    ] }] }
  },

  11: {
    blocks: [{ t: 'table', title: '勾股定理与相似形速查', head: ['要用的关系', '式子', '什么时候用'], rows: [
      ['勾股定理', 'a² + b² = c²（c 为斜边）', '直角三角形已知两边求第三边'],
      ['相似比', '长度比 k', '对应边成比例'],
      ['面积比', 'k²', '相似图形的面积'],
      ['体积比', 'k³', '相似立体的体积']
    ] }],
    en: { blocks: [{ t: 'table', title: 'Pythagoras and similarity at a glance', head: ['Relation', 'Formula', 'When to use'], rows: [
      ['Pythagoras', 'a² + b² = c² (c the hypotenuse)', 'Two sides of a right triangle known'],
      ['Similarity ratio', 'length ratio k', 'Corresponding sides proportional'],
      ['Area ratio', 'k²', 'Areas of similar shapes'],
      ['Volume ratio', 'k³', 'Volumes of similar solids']
    ] }] }
  },

  12: {
    blocks: [{ t: 'steps', title: '平均数与离散程度的三步走', items: [
      '先看数据是「原始数据」还是「频数表」：频数表要用 Σfx / Σf 求平均。',
      '中位数按位置找（第 (n+1)/2 个），偶数个取中间两个的平均。',
      '极差、四分位距、标准差三个量选一个用：题目问「受极端值影响小」就答四分位距。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Three steps for averages and spread', items: [
      'Check whether the data are raw or in a frequency table; for a table use Σfx / Σf.',
      'The median is found by position: the (n+1)/2 th value, averaging the two middle values when n is even.',
      'For spread, choose according to the question: range, interquartile range or standard deviation — IQR if extremes must not dominate.'
    ] }] }
  },

  13: {
    blocks: [{ t: 'steps', title: '测量题的四步走', items: [
      '先统一单位再算：cm 与 m 混着代，答案必然差 100 倍。',
      '面积单位按平方换算（1 m² = 10 000 cm²），体积按立方换算（1 m³ = 10⁶ cm³）。',
      '量筒/刻度尺题看最小分度，答案的有效数字不能超过仪器精度。',
      '自检：把答案放回题目情境里估一估——一个教室的体积不可能是 50 cm³。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for measurement', items: [
      'Convert to the same unit first — mixing cm and m leaves answers out by a factor of 100.',
      'Areas convert by squares (1 m² = 10 000 cm²); volumes by cubes (1 m³ = 10⁶ cm³).',
      'Read the smallest division of the instrument; never quote more significant figures than it can support.',
      'Estimate the answer in context: a classroom cannot have a volume of 50 cm³.'
    ] }] }
  },

  15: {
    blocks: [{ t: 'steps', title: '三角与方位角的四步走', items: [
      '先在图上标出直角与已知边角，认出哪条是斜边——三角比全部以斜边为基准。',
      '选比：已知对边求斜边用 sin，已知邻边求斜边用 cos，两边求角用 tan。',
      '方位角从正北顺时针量，三个数字写全（如 047°）；反方位角加减 180°。',
      '自检：算出的角必须在 0°–90° 之间，否则说明用错了比。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for trigonometry and bearings', items: [
      'Mark the right angle and label the known sides and angles; identify the hypotenuse, since every ratio uses it.',
      'Choose the ratio: opposite and hypotenuse → sin; adjacent and hypotenuse → cos; two sides → tan.',
      'Bearings are measured clockwise from north and written with three digits (047°); the back bearing differs by 180°.',
      'Check: the calculated angle must lie between 0° and 90°, else you used the wrong ratio.'
    ] }] }
  },

  16: {
    blocks: [{ t: 'steps', title: '相关性的三步走', items: [
      '先看趋势方向与紧密程度：正/负相关、强/弱，用一句话描述，别只写「有相关」。',
      '相关不等于因果——答题时必须区分「同时变化」与「一个导致另一个」。',
      '用最佳拟合线做预测时，只在内插范围内可靠；外推要注明「不可靠」。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Three steps for correlation', items: [
      'Describe direction and strength in words: positive or negative, strong or weak.',
      'Correlation is not causation — distinguish “changing together” from “one causes the other”.',
      'Use the line of best fit to interpolate; label extrapolation as unreliable.'
    ] }] }
  },

  17: {
    blocks: [{ t: 'steps', title: '金额题的四个关卡', items: [
      '先分清「单利」与「复利」：复利每年按新的本金计息，公式 A = P(1 + r)ⁿ。',
      '百分比增减不要直接加减：涨 20% 再降 20% 不等于回到原价。',
      '汇率题写清方向：1 英镑 = 多少外币，换算时乘还是除由此决定。',
      '自检：答案的位数对不对？月供 30 年总额应该远大于本金。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four checkpoints for money problems', items: [
      'Separate simple from compound interest: compound uses A = P(1 + r)ⁿ.',
      'Never add or subtract percentages directly: up 20% then down 20% is not the original price.',
      'State the exchange direction (1 pound = how much foreign currency); it decides multiply or divide.',
      'Check magnitude: 30 years of monthly payments must far exceed the principal.'
    ] }] }
  },

  18: {
    blocks: [{ t: 'steps', title: '曲线图象的四步走', items: [
      '先认清形状：抛物线、双曲线、指数、三次——由方程的次数与符号判断。',
      '求与轴的交点：令 y = 0 解 x，令 x = 0 求截距。',
      '找顶点或渐近线：抛物线配方得顶点，双曲线看分母为零的位置。',
      '自检：代一个点验证图与式是否一致。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for curved graphs', items: [
      'Identify the shape from the degree and signs: parabola, hyperbola, exponential, cubic.',
      'Find intercepts: set y = 0 for x-intercepts, x = 0 for the y-intercept.',
      'Locate the vertex by completing the square, or the asymptotes where the denominator vanishes.',
      'Check by substituting one point into the equation.'
    ] }] }
  },

  19: {
    blocks: [{ t: 'steps', title: '对称题的三步走', items: [
      '先数对称轴条数，再数旋转对称阶数——两个数不是一回事。',
      '正方形是 4 条轴、4 阶；长方形 2 条轴、2 阶；平行四边形 0 条轴、2 阶。',
      '自检：把图形绕中心转 360°/n 后必须与原图完全重合，轴必须把图分成镜像的两半。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Three steps for symmetry', items: [
      'Count lines of symmetry and order of rotational symmetry separately — they are different counts.',
      'A square has 4 axes and order 4; a rectangle 2 and 2; a parallelogram 0 and 2.',
      'Check: rotation by 360°/n must map the shape onto itself; an axis must split it into mirror halves.'
    ] }] }
  },

  20: {
    blocks: [{ t: 'steps', title: '直方图的三步走', items: [
      '记住：直方图里**面积**代表频数，高度是频率密度 = 频数 ÷ 组距。',
      '求某组频数：频数 = 密度 × 组距，别直接读高度当人数。',
      '求中位数所在组：从第一组累加频数，跨过总数一半的那一组就是。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Three steps for histograms', items: [
      'Area represents frequency; height is frequency density = frequency ÷ class width.',
      'Frequency of a bar = density × class width — never read the height as a count.',
      'For the median class, accumulate frequencies until you pass half the total.'
    ] }] }
  },

  21: {
    blocks: [{ t: 'steps', title: '比与比例的三步走', items: [
      '把比化成「份数」：3 : 5 就是 8 份，先求 1 份是多少。',
      '分配问题一律先求总量对应的份数，再乘回去，别直接按比例乘。',
      '正比与反比要分清：一个增另一个增是正比，一个增另一个减是反比（乘积恒定）。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Three steps for ratio and proportion', items: [
      'Turn the ratio into parts: 3 : 5 is 8 parts, so find the value of one part first.',
      'For sharing problems, relate the total to the total number of parts, then multiply back.',
      'Distinguish direct from inverse proportion: both increase → direct; product constant → inverse.'
    ] }] }
  },

  22: {
    blocks: [{ t: 'steps', title: '函数与公式变形的四步走', items: [
      'f(x) 题先代入再化简；复合函数 fg(x) 从里往外算。',
      '反函数：写成 y = …，交换 x 与 y，再解出 y。',
      '公式变形与解方程同法：目标字母当未知数，其它当已知。',
      '自检：把答案代回原式，两边应相等。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for functions and formulae', items: [
      'Substitute before simplifying; for fg(x) work from the inside out.',
      'Inverse function: write y = …, swap x and y, solve for y.',
      'Rearranging is solving: treat the wanted letter as the unknown.',
      'Check by substituting your answer back into the original formula.'
    ] }] }
  },

  23: {
    blocks: [{ t: 'steps', title: '向量与变换的四步走', items: [
      '向量只看「从哪到哪」：AB = b − a，起点在前、终点在后。',
      '共线判断：一个向量是另一个的常数倍即共线。',
      '变换写清「先做哪个」：复合变换从右往左读。',
      '自检：平移不改变方向与长度，旋转不改变长度但改变方向，放大改变长度。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for vectors and transformations', items: [
      'A vector is “to minus from”: AB = b − a.',
      'Collinear means one vector is a scalar multiple of the other.',
      'For a combined transformation, apply the right-hand one first.',
      'Check: translation keeps direction and length; rotation keeps length; enlargement changes length.'
    ] }] }
  },

  24: {
    blocks: [{ t: 'steps', title: '树形图与韦恩图的四步走', items: [
      '不放回抽样：第二层的分母比第一层少 1，别照抄。',
      '树形图每条路径的概率相乘，多条路径相加。',
      '韦恩图先填交集，再填「只要一个」的部分，最后填外部。',
      '自检：所有叶子概率之和必须为 1。'
    ] }],
    en: { blocks: [{ t: 'steps', title: 'Four steps for tree diagrams and Venn diagrams', items: [
      'Without replacement, the second level has one fewer item — do not copy the denominator.',
      'Multiply along a branch, add across branches.',
      'In a Venn diagram fill the intersection first, then the “only one” regions, then the outside.',
      'Check: all leaf probabilities must sum to 1.'
    ] }] }
  }
};
