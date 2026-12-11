/* ============================================================
   math/glossary.js — 0580 词库 · 全 24 章
   ------------------------------------------------------------
   术语条数 160，id 从 mm-g01 排到 mm-g160，按章号顺序排列。
   cat 取值：数 / 代数 / 几何 / 测量 / 三角 / 统计 / 概率 / 图象 / 向量
   w = 重要度（3–10），数字越大越该先背。
   rel 只指向本文件里真实存在的 id。
   ============================================================ */
window.GLOSSARY = (window.GLOSSARY || []).concat([

/* ---------- Ch 1 数的概念回顾 ---------- */
{
  id: 'mm-g01', en: 'prime number', zh: '质数', ch: 1, cat: '数', w: 8,
  enDef: 'An integer greater than 1 whose only factors are 1 and itself.',
  zhDef: '大于 1、而且只能被 1 和它自己整除的数。1 不算，因为它只有一个因数。',
  eg: '2、3、5、7、11、13 都是质数；9 = 3 × 3，所以不是；2 是唯一的偶质数。',
  exam: '常跟质因数分解一起考，问「有几个质因数」「是不是质数」都要先分解再答。',
  rel: ['mm-g02', 'mm-g05']
},
{
  id: 'mm-g02', en: 'composite number', zh: '合数', ch: 1, cat: '数', w: 6,
  enDef: 'An integer greater than 1 that has more than two factors.',
  zhDef: '大于 1、因数超过两个的数，也就是「能被拆开成乘积」的数。',
  eg: '12 的因数有 1、2、3、4、6、12，是合数；1 既不是质数也不是合数。',
  exam: '判断题里常和质数一起出现，记住 1 和 2 这两个特例即可。',
  rel: ['mm-g01', 'mm-g03']
},
{
  id: 'mm-g03', en: 'factor', zh: '因数', ch: 1, cat: '数', w: 8,
  enDef: 'A number that divides another number exactly, leaving no remainder.',
  zhDef: '能整除另一个数、不留余数的数。',
  eg: '24 的因数是 1、2、3、4、6、8、12、24，一共 8 个，成对找最快。',
  exam: '「list the factors」题要写全并从小到大排，漏一个扣一分。',
  rel: ['mm-g04', 'mm-g05']
},
{
  id: 'mm-g04', en: 'multiple', zh: '倍数', ch: 1, cat: '数', w: 7,
  enDef: 'The result of multiplying a number by an integer.',
  zhDef: '把这个数乘 1、乘 2、乘 3……得到的一串数。',
  eg: '7 的倍数有 7、14、21、28……；注意 7 本身也是 7 的倍数。',
  exam: '公倍数题要找「两个都出现」的最小那个，不是把两个数直接相乘。',
  rel: ['mm-g03', 'mm-g07']
},
{
  id: 'mm-g05', en: 'prime factorisation', zh: '质因数分解', ch: 1, cat: '数', w: 9,
  enDef: 'Writing a number as a product of its prime factors.',
  zhDef: '把一个数拆到底，只剩质数相乘，再写成指数形式。',
  eg: '360 = 2³ × 3² × 5；写成 2 × 2 × 2 × 3 × 3 × 5 不算完。',
  exam: '求 HCF/LCM、化简根式、判断平方数，全都从这一步起步，指数形式必写。',
  rel: ['mm-g01', 'mm-g06', 'mm-g07']
},
{
  id: 'mm-g06', en: 'highest common factor (HCF)', zh: '最大公约数', ch: 1, cat: '数', w: 8,
  enDef: 'The largest number that divides two or more numbers exactly.',
  zhDef: '几个数共同的因数里最大的那一个。',
  eg: '24 和 36 分解成 2³×3 与 2²×3²，公共部分是 2²×3 = 12。',
  exam: '用分解法时取「公共质因数的最低次幂」，取高次幂是最常见的错。',
  rel: ['mm-g05', 'mm-g07']
},
{
  id: 'mm-g07', en: 'lowest common multiple (LCM)', zh: '最小公倍数', ch: 1, cat: '数', w: 8,
  enDef: 'The smallest number that is a multiple of two or more numbers.',
  zhDef: '几个数共同倍数里最小的那一个。',
  eg: '24 = 2³×3，36 = 2²×3²，LCM = 2³×3² = 72；HCF 与 LCM 相乘等于两数之积。',
  exam: '「两个事件同时发生」的应用题几乎都用 LCM，「平均分成几份」用 HCF。',
  rel: ['mm-g04', 'mm-g06']
},
{
  id: 'mm-g08', en: 'square number', zh: '平方数', ch: 1, cat: '数', w: 6,
  enDef: 'A number produced by multiplying an integer by itself.',
  zhDef: '整数的自乘结果，也就是 1、4、9、16、25……这一串。',
  eg: '13² = 169，所以 169 是平方数；平方数的质因数指数全是偶数。',
  exam: '判断「再加一个什么数能变成平方数」时，先把质因数指数补成偶数。',
  rel: ['mm-g09', 'mm-g05']
},
{
  id: 'mm-g09', en: 'square root', zh: '平方根', ch: 1, cat: '数', w: 7,
  enDef: 'A value that, when multiplied by itself, gives the original number.',
  zhDef: '问「谁自乘等于它」，那个谁就是平方根。',
  eg: '√81 = 9；注意 −9 也满足 (−9)² = 81，但符号 √ 只取正的那个。',
  exam: '化简根式如 √72 = 6√2，要把里面的平方因子提出来。',
  rel: ['mm-g08', 'mm-g11']
},
{
  id: 'mm-g10', en: 'rational number', zh: '有理数', ch: 1, cat: '数', w: 7,
  enDef: 'A number that can be written as a fraction a/b where a and b are integers and b ≠ 0.',
  zhDef: '能写成「两个整数相除」的数，包括整数、有限小数和循环小数。',
  eg: '0.75 = 3/4、0.333… = 1/3、−7 = −7/1，全是有理数。',
  exam: '判断题给 0.333… 要认成 1/3，别当成无限不循环。',
  rel: ['mm-g11', 'mm-g49']
},
{
  id: 'mm-g11', en: 'irrational number', zh: '无理数', ch: 1, cat: '数', w: 7,
  enDef: 'A number that cannot be written as a fraction of two integers; its decimal never ends and never repeats.',
  zhDef: '写不成两个整数之比的数，小数既不终止也不循环。',
  eg: '√2 = 1.41421…、π = 3.14159…、√3 都是无理数。',
  exam: '常考「在 √9、π、22/7 里挑出无理数」，√9 = 3 是有理数，容易看错。',
  rel: ['mm-g10', 'mm-g09']
},
{
  id: 'mm-g12', en: 'directed number', zh: '有向数', ch: 1, cat: '数', w: 6,
  enDef: 'A number with a sign, positive or negative, showing direction as well as size.',
  zhDef: '带正负号的数，「负」代表方向相反，不只是「小」。',
  eg: '气温从 −5 °C 升到 3 °C，升高了 8 度：3 − (−5) = 8。',
  exam: '负负得正只适用于乘除；减法里 −3 − (−7) 要变成 −3 + 7。',
  rel: ['mm-g13']
},
{
  id: 'mm-g13', en: 'order of operations', zh: '运算顺序', ch: 1, cat: '数', w: 8,
  enDef: 'The agreed sequence for evaluating an expression: brackets, indices, division and multiplication, addition and subtraction.',
  zhDef: '先算括号，再算乘方，再乘除，最后加减；同级从左往右。',
  eg: '3 + 4 × 2² = 3 + 4 × 4 = 19，不是 28。',
  exam: '计算器题里一长串式子，只要顺序错，整题分全丢。',
  rel: ['mm-g12', 'mm-g23']
},

/* ---------- Ch 2 读懂代数式 ---------- */
{
  id: 'mm-g14', en: 'variable', zh: '变量', ch: 2, cat: '代数', w: 8,
  enDef: 'A letter standing for a number whose value can change.',
  zhDef: '用字母代表一个还没定的数，题目一变它就跟着变。',
  eg: '苹果每千克 x 元，买 3 千克就是 3x 元；x 是变量，3 是常数。',
  exam: '写式子时先声明「设……为 x」，没这句话应用题要扣分。',
  rel: ['mm-g15', 'mm-g17']
},
{
  id: 'mm-g15', en: 'algebraic expression', zh: '代数式', ch: 2, cat: '代数', w: 9,
  enDef: 'A combination of numbers, variables and operations, without an equals sign.',
  zhDef: '把一句话压成符号的一串东西，重点是没有等号。',
  eg: '「比 n 的 3 倍少 5」写成 3n − 5；写成 3n = 5 就成方程了。',
  exam: '代数式与方程的分界就是有没有等号，概念题专考这一句。',
  rel: ['mm-g14', 'mm-g16', 'mm-g52']
},
{
  id: 'mm-g16', en: 'term', zh: '项', ch: 2, cat: '代数', w: 7,
  enDef: 'A single part of an expression, separated from other parts by + or − signs.',
  zhDef: '用加减号切开后，一段一段的东西就是项。',
  eg: '5x² − 3x + 7 有三项：5x²、−3x、7，符号跟着项走。',
  exam: '移项、合并、展开都先数清有几项，漏掉负号是通病。',
  rel: ['mm-g17', 'mm-g18']
},
{
  id: 'mm-g17', en: 'coefficient', zh: '系数', ch: 2, cat: '代数', w: 8,
  enDef: 'The number multiplying a variable in a term.',
  zhDef: '贴在字母前面的那个数。',
  eg: '−7ab 的系数是 −7；x 的系数是 1（省略不写）；ab 里 a 的系数是 b 也说不通，只能整体看。',
  exam: '解方程两边同除时，除的就是系数；负系数忘了变号是高频错。',
  rel: ['mm-g16', 'mm-g14']
},
{
  id: 'mm-g18', en: 'like terms', zh: '同类项', ch: 2, cat: '代数', w: 8,
  enDef: 'Terms with exactly the same variable part, so their coefficients can be added or subtracted.',
  zhDef: '字母部分完全一样的项，只有它们才能合并。',
  eg: '4x 与 −9x 是同类项，合并成 −5x；4x 与 4x² 不是，别硬合。',
  exam: '合并时只动系数、字母原样照抄，写成 5x² 就是改写题目了。',
  rel: ['mm-g16', 'mm-g21']
},
{
  id: 'mm-g19', en: 'substitution', zh: '代入求值', ch: 2, cat: '代数', w: 7,
  enDef: 'Replacing the letters in an expression or formula with given numbers and working out the result.',
  zhDef: '把给定的数字塞进字母的位置，算出答案。',
  eg: '当 a = −2 时，a² + 3a = 4 − 6 = −2；先添括号再平方，别写成 −2²。',
  exam: '负数代入必须加括号，这是代数题最便宜的一分，也是最常丢的一分。',
  rel: ['mm-g15', 'mm-g13']
},
{
  id: 'mm-g20', en: 'formula', zh: '公式', ch: 2, cat: '代数', w: 8,
  enDef: 'An equation that shows how one quantity is calculated from others.',
  zhDef: '把「怎么算」写成等式的一行符号，比如 v = u + at。',
  eg: '圆面积 A = πr² 就是公式：给了 r 就能算出 A。',
  exam: '公式题先看主语是哪个字母，再决定把谁搬到一边。',
  rel: ['mm-g15', 'mm-g57']
},
{
  id: 'mm-g21', en: 'expanding brackets', zh: '展开括号', ch: 2, cat: '代数', w: 9,
  enDef: 'Multiplying out brackets so that every term inside is multiplied by the term outside.',
  zhDef: '把括号外面的数乘进去，括号就没有了。',
  eg: '3(2x − 5) = 6x − 15；(x + 4)(x − 2) = x² + 2x − 8。',
  exam: '两个括号相乘要乘四次，漏掉中间两项只剩 x² − 8 是最惨的错。',
  rel: ['mm-g18', 'mm-g22']
},
{
  id: 'mm-g22', en: 'factorising', zh: '因式分解', ch: 2, cat: '代数', w: 9,
  enDef: 'Writing an expression as a product of factors; the reverse of expanding.',
  zhDef: '展开的反动作：把一串项塞回括号里，变成几个东西相乘。',
  eg: '6x² − 9x = 3x(2x − 3)；x² − 5x + 6 = (x − 2)(x − 3)。',
  exam: '先提公因数再看能不能套二次式，题里说「fully factorise」就必须两步都做。',
  rel: ['mm-g21', 'mm-g87', 'mm-g23']
},
{
  id: 'mm-g23', en: 'index', zh: '指数', ch: 2, cat: '代数', w: 8,
  enDef: 'The small raised number showing how many times the base is multiplied by itself.',
  zhDef: '右上角那个小数字，表示这个数自己乘自己几次。',
  eg: '5⁴ 里的 4 是指数，5 是底数；2³ × 2⁴ = 2⁷，底数相同就把指数相加。',
  exam: '乘加、除减、幂再乘就相乘；0 次幂等于 1 这一条年年考。',
  rel: ['mm-g05', 'mm-g22']
},

/* ---------- Ch 3 线、角与图形 ---------- */
{
  id: 'mm-g24', en: 'acute angle', zh: '锐角', ch: 3, cat: '几何', w: 5,
  enDef: 'An angle smaller than 90°.',
  zhDef: '小于 90° 的角，看着「尖」。',
  eg: '等边三角形每个内角 60°，都是锐角。',
  exam: '答角的大小必须带单位 °，写 60 会被判错。',
  rel: ['mm-g25', 'mm-g27']
},
{
  id: 'mm-g25', en: 'obtuse angle', zh: '钝角', ch: 3, cat: '几何', w: 5,
  enDef: 'An angle between 90° and 180°.',
  zhDef: '比直角大、比平角小的角。',
  eg: '120° 是钝角；平行四边形相邻两个角一锐一钝，加起来 180°。',
  exam: '量角器读数取大数还是小数，看图形是不是明显「张开过头」。',
  rel: ['mm-g24', 'mm-g26']
},
{
  id: 'mm-g26', en: 'reflex angle', zh: '优角', ch: 3, cat: '几何', w: 4,
  enDef: 'An angle between 180° and 360°.',
  zhDef: '大于 180°、小于 360° 的角，绕外圈量。',
  eg: '钟面 8 点整的时针分针，外圈那个角就是 240°。',
  exam: '方位角、旋转角常故意要优角，先问清「转了多少」。',
  rel: ['mm-g25', 'mm-g34']
},
{
  id: 'mm-g27', en: 'complementary angles', zh: '互余', ch: 3, cat: '几何', w: 6,
  enDef: 'Two angles that add up to 90°.',
  zhDef: '两个角加起来正好 90°，就说它们互余。',
  eg: '35° 与 55° 互余；直角三角形两个锐角一定互余。',
  exam: '和「互补」只差一个字，一个 90 一个 180，读题圈出来。',
  rel: ['mm-g28', 'mm-g24']
},
{
  id: 'mm-g28', en: 'supplementary angles', zh: '互补', ch: 3, cat: '几何', w: 6,
  enDef: 'Two angles that add up to 180°.',
  zhDef: '两个角加起来正好 180°，就说它们互补。',
  eg: '110° 与 70° 互补；同一直线上的两个角一定互补。',
  exam: '多边形内角和、平行线同旁内角，本质都是互补。',
  rel: ['mm-g27', 'mm-g32']
},
{
  id: 'mm-g29', en: 'vertically opposite angles', zh: '对顶角', ch: 3, cat: '几何', w: 6,
  enDef: 'The pair of equal angles formed opposite each other when two straight lines cross.',
  zhDef: '两条直线交叉，面对面那两个角一样大。',
  eg: '两条直线相交成四个角，上下两个相等、左右两个相等。',
  exam: '写理由时要写「vertically opposite angles are equal」，只写相等不给理由分。',
  rel: ['mm-g28', 'mm-g30']
},
{
  id: 'mm-g30', en: 'alternate angles', zh: '内错角', ch: 3, cat: '几何', w: 7,
  enDef: 'Equal angles on opposite sides of a transversal cutting two parallel lines.',
  zhDef: '平行线被一条斜线切开，里侧「之字形」的那一对角，相等。',
  eg: '平行线之间的 Z 形两角相等，是 0580 几何题最常用的性质。',
  exam: '必须强调「因为两直线平行」，没这个前提性质不成立。',
  rel: ['mm-g31', 'mm-g32']
},
{
  id: 'mm-g31', en: 'corresponding angles', zh: '同位角', ch: 3, cat: '几何', w: 7,
  enDef: 'Equal angles in the same relative position at each intersection of a transversal with two parallel lines.',
  zhDef: '平行线被斜线切开，位置「一样」的那一对角，相等。',
  eg: '平移一个角就能盖住另一个，那就是同位角。',
  exam: 'F 形就是同位角、Z 形是内错角、C 形（同旁内角）互补，图形一画就不会混。',
  rel: ['mm-g30', 'mm-g32']
},
{
  id: 'mm-g32', en: 'co-interior angles', zh: '同旁内角', ch: 3, cat: '几何', w: 7,
  enDef: 'Angles between two parallel lines on the same side of a transversal; they add up to 180°.',
  zhDef: '平行线里侧、同一旁的那两个角，加起来 180°。',
  eg: '平行线间的 C 形两角互补：若一个是 115°，另一个就是 65°。',
  exam: '它们是互补不是相等，把同旁内角写成相等是本章第一大错。',
  rel: ['mm-g31', 'mm-g28']
},
{
  id: 'mm-g33', en: 'polygon', zh: '多边形', ch: 3, cat: '几何', w: 7,
  enDef: 'A closed plane shape with straight sides.',
  zhDef: '由直线段围成的封闭图形，三角形、四边形都算。',
  eg: '五边形有 5 条边、5 个顶点；内角和 = (5 − 2) × 180° = 540°。',
  exam: '内角和公式 (n − 2) × 180° 里的 n 是边数，别拿去乘 360°。',
  rel: ['mm-g34', 'mm-g35']
},
{
  id: 'mm-g34', en: 'regular polygon', zh: '正多边形', ch: 3, cat: '几何', w: 7,
  enDef: 'A polygon with all sides equal and all angles equal.',
  zhDef: '每条边一样长、每个角一样大的多边形。',
  eg: '正六边形每个内角 120°、每个外角 60°，外角和永远是 360°。',
  exam: '求「正 n 边形一个外角」就用 360 ÷ n，比先求内角快得多。',
  rel: ['mm-g33', 'mm-g35']
},
{
  id: 'mm-g35', en: 'exterior angle', zh: '外角', ch: 3, cat: '几何', w: 6,
  enDef: 'The angle between one side of a polygon extended and the next side.',
  zhDef: '把一条边延长出去，和相邻那条边夹出来的角。',
  eg: '任何凸多边形，外角一圈加起来都是 360°；它等于不相邻两个内角之和。',
  exam: '求边数时用 360 ÷ 外角，用内角和去除会绕远且更容易算错。',
  rel: ['mm-g34', 'mm-g33']
},

/* ---------- Ch 4 数据的收集与呈现 ---------- */
{
  id: 'mm-g36', en: 'data', zh: '数据', ch: 4, cat: '统计', w: 6,
  enDef: 'Information collected by counting, measuring or asking.',
  zhDef: '数出来、量出来、问出来的原始信息。',
  eg: '全班 30 人的数学成绩、一周的降雨量，都是数据。',
  exam: '先判断数据属于哪一类，再选图，选错图后面全错。',
  rel: ['mm-g37', 'mm-g38']
},
{
  id: 'mm-g37', en: 'qualitative data', zh: '定性数据', ch: 4, cat: '统计', w: 5,
  enDef: 'Data that describes a quality or category rather than a number.',
  zhDef: '描述类别、说不成数的数据，比如颜色、血型、喜欢的科目。',
  eg: '「最喜欢的运动：足球、篮球、游泳」就是定性数据，只能数个数。',
  exam: '定性数据只能画条形图或饼图，画折线图是错的。',
  rel: ['mm-g38', 'mm-g42']
},
{
  id: 'mm-g38', en: 'quantitative data', zh: '定量数据', ch: 4, cat: '统计', w: 6,
  enDef: 'Data given as numbers that can be counted or measured.',
  zhDef: '能用数字表示、能算平均的数据。',
  eg: '身高 165 cm、做题 12 道，都是定量数据。',
  exam: '定量数据再分「离散」与「连续」，是必考的两层分类。',
  rel: ['mm-g39', 'mm-g40']
},
{
  id: 'mm-g39', en: 'discrete data', zh: '离散数据', ch: 4, cat: '统计', w: 6,
  enDef: 'Numerical data that can only take particular separate values, usually whole numbers from counting.',
  zhDef: '只能取一个个跳着的值，通常来自「数个数」。',
  eg: '一个家庭的孩子数只能是 0、1、2、3，不会有 2.4 个。',
  exam: '离散数据画条形图，柱与柱之间要留缝，连起来就错了。',
  rel: ['mm-g38', 'mm-g40']
},
{
  id: 'mm-g40', en: 'continuous data', zh: '连续数据', ch: 4, cat: '统计', w: 6,
  enDef: 'Numerical data that can take any value within a range, usually from measuring.',
  zhDef: '在一个范围内可以取任意值，来自「量一量」。',
  eg: '身高 162.4 cm、时间 12.35 s，中间还能无限细分。',
  exam: '连续数据用直方图，柱子紧贴；写成 160–170 的组限要写清边界 159.5–169.5。',
  rel: ['mm-g39', 'mm-g143']
},
{
  id: 'mm-g41', en: 'frequency table', zh: '频数表', ch: 4, cat: '统计', w: 7,
  enDef: 'A table showing how often each value or group of values occurs.',
  zhDef: '一张两列的表：左边写是什么，右边写出现了几次。',
  eg: '成绩 5 分 3 人、6 分 7 人、7 分 10 人——这就是频数表。',
  exam: '频数合计必须等于总人数，这是自查的第一步。',
  rel: ['mm-g42', 'mm-g106']
},
{
  id: 'mm-g42', en: 'bar chart', zh: '条形图', ch: 4, cat: '统计', w: 6,
  enDef: 'A chart using bars of equal width whose heights show frequencies.',
  zhDef: '用一样宽的柱子高低表示多少，柱子之间留空。',
  eg: '四种饮料销量的对比图，就是典型的条形图。',
  exam: '纵轴必须从 0 开始，从中间起画会夸大差距，属于误导性图表。',
  rel: ['mm-g37', 'mm-g43']
},
{
  id: 'mm-g43', en: 'pie chart', zh: '饼图', ch: 4, cat: '统计', w: 7,
  enDef: 'A circle divided into sectors whose angles are proportional to the frequencies.',
  zhDef: '把一个圆按比例切开，每一块的圆心角代表占比。',
  eg: '某类占 25%，圆心角就是 0.25 × 360° = 90°。',
  exam: '先求「一份是多少度」或「每度代表几人」，再乘回去；直接按面积目测必错。',
  rel: ['mm-g41', 'mm-g37']
},

/* ---------- Ch 5 分数与标准形式 ---------- */
{
  id: 'mm-g44', en: 'numerator', zh: '分子', ch: 5, cat: '数', w: 5,
  enDef: 'The top number of a fraction, showing how many parts are taken.',
  zhDef: '分数线上面的数，表示取了几份。',
  eg: '3/8 里 3 是分子，8 是分母，意思是把整体切 8 份取 3 份。',
  exam: '通分只改分母不改分子的大小关系，改完要立刻回头看分子乘了几。',
  rel: ['mm-g45', 'mm-g46']
},
{
  id: 'mm-g45', en: 'denominator', zh: '分母', ch: 5, cat: '数', w: 5,
  enDef: 'The bottom number of a fraction, showing how many equal parts the whole is divided into.',
  zhDef: '分数线下面的数，表示整体被切成了几份。',
  eg: '3/8 的分母是 8；分母越大，每一份越小。',
  exam: '加减分数必须先统一分母，直接分子加分子是最典型的错。',
  rel: ['mm-g44', 'mm-g46']
},
{
  id: 'mm-g46', en: 'equivalent fractions', zh: '等值分数', ch: 5, cat: '数', w: 6,
  enDef: 'Fractions that represent the same value even though the numbers are different.',
  zhDef: '长得不一样、大小却一样的分数。',
  eg: '1/2 = 2/4 = 5/10，分子分母同乘同一个数就得到等值分数。',
  exam: '约分到最简才算「fully simplified」，题目一般会明确要求。',
  rel: ['mm-g44', 'mm-g45']
},
{
  id: 'mm-g47', en: 'improper fraction', zh: '假分数', ch: 5, cat: '数', w: 6,
  enDef: 'A fraction whose numerator is greater than or equal to its denominator.',
  zhDef: '分子比分母大（或相等）的分数，值大于或等于 1。',
  eg: '7/4 是假分数，等于 1¾；带分数做乘法前必须先化成假分数。',
  exam: '乘除带分数时，先化假分数再算，直接乘整数部分必错。',
  rel: ['mm-g48', 'mm-g46']
},
{
  id: 'mm-g48', en: 'mixed number', zh: '带分数', ch: 5, cat: '数', w: 6,
  enDef: 'A number made of a whole number and a proper fraction together.',
  zhDef: '整数和真分数写在一起，比如 2½。',
  eg: '2½ = 5/2；化法：整数乘分母加分子，分母不变。',
  exam: '答案写 5/2 或 2½ 都给分，但中间计算一定要用假分数。',
  rel: ['mm-g47', 'mm-g44']
},
{
  id: 'mm-g49', en: 'recurring decimal', zh: '循环小数', ch: 5, cat: '数', w: 6,
  enDef: 'A decimal in which one or more digits repeat forever.',
  zhDef: '小数位上一段数字无限重复下去的小数。',
  eg: '1/3 = 0.333…（写作 0.3̇）、1/7 = 0.142857142857…，都是循环小数。',
  exam: '化成分数时用「错位相减」，0.4̇5̇ = 45/99 = 5/11 这类结果要记套路。',
  rel: ['mm-g10', 'mm-g51']
},
{
  id: 'mm-g50', en: 'standard form', zh: '标准形式', ch: 5, cat: '数', w: 8,
  enDef: 'A number written as A × 10ⁿ where 1 ≤ A < 10 and n is an integer.',
  zhDef: '写成「1 到 10 之间的数 × 10 的几次方」，专门对付特别大或特别小的数。',
  eg: '地球到太阳 1.5 × 10⁸ km；一个原子直径 3 × 10⁻¹⁰ m。',
  exam: 'A 必须在 1 到 10 之间，写成 15 × 10⁷ 不算标准形式，直接扣分。',
  rel: ['mm-g23', 'mm-g107']
},
{
  id: 'mm-g51', en: 'percentage', zh: '百分数', ch: 5, cat: '数', w: 8,
  enDef: 'A fraction expressed out of 100, written with the % sign.',
  zhDef: '把整体当成 100 份时占了几份，符号是 %。',
  eg: '0.35 = 35%；「涨了 20%」是乘 1.2，不是加 0.2。',
  exam: '百分比变化的分母永远是「原来的量」，用错分母是本章第一大坑。',
  rel: ['mm-g49', 'mm-g132']
},

/* ---------- Ch 6 解方程与公式变形 ---------- */
{
  id: 'mm-g52', en: 'equation', zh: '方程', ch: 6, cat: '代数', w: 9,
  enDef: 'A statement that two expressions are equal, containing an unknown to be found.',
  zhDef: '带等号、且等号两边要成立的式子，目标是找出未知数。',
  eg: '3x + 5 = 20 是方程；3x + 5 只是代数式。',
  exam: '方程两边做同样的事，这条原则比分步移项口诀可靠得多。',
  rel: ['mm-g53', 'mm-g15']
},
{
  id: 'mm-g53', en: 'solution', zh: '解', ch: 6, cat: '代数', w: 8,
  enDef: 'The value of the unknown that makes the equation true.',
  zhDef: '代进去能让等式成立的那个数。',
  eg: 'x = 5 是 3x + 5 = 20 的解，因为 3 × 5 + 5 = 20。',
  exam: '算出答案后一定要代回原式验算，两秒钟能救回整道题。',
  rel: ['mm-g52', 'mm-g55']
},
{
  id: 'mm-g54', en: 'linear equation', zh: '一次方程', ch: 6, cat: '代数', w: 8,
  enDef: 'An equation in which the unknown appears only to the first power.',
  zhDef: '未知数只出现一次方的方程，图象是一条直线。',
  eg: '2x − 7 = 9、5(x + 1) = 3x + 11 都是一次方程。',
  exam: '含括号先展开、含分数先乘公分母，把式子捋平再移项。',
  rel: ['mm-g52', 'mm-g21']
},
{
  id: 'mm-g55', en: 'inverse operation', zh: '逆运算', ch: 6, cat: '代数', w: 7,
  enDef: 'The operation that undoes another, such as subtraction undoing addition.',
  zhDef: '能把一个动作撤销的那个动作，加与减、乘与除、平方与开方。',
  eg: '要撤掉「×3」，就两边同除以 3；要撤掉「+5」，就两边同减 5。',
  exam: '解方程就是按倒序逐个撤销，顺序错了会把答案算成另一个数。',
  rel: ['mm-g53', 'mm-g56']
},
{
  id: 'mm-g56', en: 'subject of a formula', zh: '公式的主项', ch: 6, cat: '代数', w: 8,
  enDef: 'The single variable on its own side of a formula, usually on the left.',
  zhDef: '公式里被单独留在等号一边的那个字母。',
  eg: 'v = u + at 中 v 是主项；要改成 t 作主项，就得 t = (v − u)/a。',
  exam: '变换后目标字母要完全孤立，出现在分母或括号里都算没做完。',
  rel: ['mm-g57', 'mm-g55']
},
{
  id: 'mm-g57', en: 'rearranging', zh: '变形（移项）', ch: 6, cat: '代数', w: 8,
  enDef: 'Changing the arrangement of a formula or equation without changing its meaning.',
  zhDef: '把式子的样子换一换，但两边的值始终相等。',
  eg: '2y = x − 6 可以写成 y = (x − 6)/2，也可以写成 x = 2y + 6。',
  exam: '含分数时先两边乘分母，比一小步一小步挪安全得多。',
  rel: ['mm-g56', 'mm-g52']
},

/* ---------- Ch 7 周长、面积与体积 ---------- */
{
  id: 'mm-g58', en: 'perimeter', zh: '周长', ch: 7, cat: '测量', w: 7,
  enDef: 'The total distance around the outside of a shape.',
  zhDef: '沿着图形边缘走一圈的长度。',
  eg: '长 8、宽 3 的长方形周长是 2 × (8 + 3) = 22。',
  exam: '组合图形的周长不是把各块周长相加，重合的边不算。',
  rel: ['mm-g59', 'mm-g62']
},
{
  id: 'mm-g59', en: 'area', zh: '面积', ch: 7, cat: '测量', w: 8,
  enDef: 'The amount of space inside a two-dimensional shape, measured in square units.',
  zhDef: '图形内部占多大地方，单位带平方。',
  eg: '长 8、宽 3 的长方形面积是 24 cm²。',
  exam: '单位写 cm 而不是 cm²，答案本身对也会被判错。',
  rel: ['mm-g58', 'mm-g62']
},
{
  id: 'mm-g60', en: 'volume', zh: '体积', ch: 7, cat: '测量', w: 8,
  enDef: 'The amount of space a three-dimensional solid occupies, measured in cubic units.',
  zhDef: '立体图形占多大空间，单位带立方。',
  eg: '棱长 4 的正方体体积是 64 cm³；1 m³ = 1 000 000 cm³。',
  exam: '1 L = 1000 cm³、1 m³ = 1000 L，容量与体积的换算年年出现。',
  rel: ['mm-g63', 'mm-g64', 'mm-g107']
},
{
  id: 'mm-g61', en: 'parallelogram', zh: '平行四边形', ch: 7, cat: '几何', w: 6,
  enDef: 'A quadrilateral with two pairs of parallel sides.',
  zhDef: '两组对边分别平行的四边形。',
  eg: '底 9、高 4 的平行四边形面积 = 9 × 4 = 36，高不是斜边。',
  exam: '面积用「垂直高」，用斜边算是最常见的失分。',
  rel: ['mm-g62', 'mm-g33']
},
{
  id: 'mm-g62', en: 'trapezium', zh: '梯形', ch: 7, cat: '几何', w: 6,
  enDef: 'A quadrilateral with exactly one pair of parallel sides.',
  zhDef: '只有一组对边平行的四边形。',
  eg: '上底 4、下底 10、高 5 的梯形面积 = ½ × (4 + 10) × 5 = 35。',
  exam: '公式里的 ½ 和括号一个都不能少，两条平行边相加再乘高。',
  rel: ['mm-g59', 'mm-g61']
},
{
  id: 'mm-g63', en: 'prism', zh: '棱柱', ch: 7, cat: '测量', w: 7,
  enDef: 'A solid with the same cross-section all the way along its length.',
  zhDef: '上下一样粗、横截面处处相同的立体。',
  eg: '三棱柱体积 = 三角形底面积 × 长度；圆柱也是棱柱的一种。',
  exam: '体积永远是「截面积 × 长度」，先认清哪个面是截面。',
  rel: ['mm-g60', 'mm-g64']
},
{
  id: 'mm-g64', en: 'cylinder', zh: '圆柱', ch: 7, cat: '测量', w: 7,
  enDef: 'A prism with a circular cross-section.',
  zhDef: '上下两个圆、侧面卷起来的那种立体。',
  eg: '半径 3、高 10 的圆柱体积 = π × 9 × 10 ≈ 283；表面积 = 2πr² + 2πrh。',
  exam: '表面积别忘了两个圆底；只算侧面是「无盖罐子」题才会出现。',
  rel: ['mm-g60', 'mm-g66']
},
{
  id: 'mm-g65', en: 'arc', zh: '弧', ch: 7, cat: '测量', w: 6,
  enDef: 'A part of the circumference of a circle.',
  zhDef: '圆周上的一段，不是直线。',
  eg: '半径 6、圆心角 60° 的弧长 = 60/360 × 2π × 6 = 2π ≈ 6.28。',
  exam: '弧长用 2πr、扇形面积用 πr²，两个公式别串。',
  rel: ['mm-g66', 'mm-g58']
},
{
  id: 'mm-g66', en: 'sector', zh: '扇形', ch: 7, cat: '测量', w: 7,
  enDef: 'The region of a circle enclosed by two radii and an arc.',
  zhDef: '像一块披萨：两条半径加一段弧围出来的区域。',
  eg: '半径 6、圆心角 60° 的扇形面积 = 60/360 × π × 36 = 6π ≈ 18.8。',
  exam: '扇形周长 = 弧长 + 两条半径，只写弧长会漏掉 2r。',
  rel: ['mm-g65', 'mm-g59']
},

/* ---------- Ch 8 概率入门 ---------- */
{
  id: 'mm-g67', en: 'probability', zh: '概率', ch: 8, cat: '概率', w: 9,
  enDef: 'A measure from 0 to 1 of how likely an event is to happen.',
  zhDef: '把「有多可能」写成 0 到 1 之间的一个数。',
  eg: '掷一枚公平骰子掷出 4 的概率是 1/6；必然发生的概率是 1。',
  exam: '答案要写成 0 到 1 的分数或小数，写成 2/6 不约分会被扣分。',
  rel: ['mm-g68', 'mm-g70']
},
{
  id: 'mm-g68', en: 'outcome', zh: '结果', ch: 8, cat: '概率', w: 6,
  enDef: 'A single possible result of an experiment.',
  zhDef: '做一次试验，可能出现的某一种情况。',
  eg: '掷骰子的结果有 6 个：1、2、3、4、5、6。',
  exam: '「结果」和「事件」不同：事件是若干结果的集合，比如「掷出偶数」。',
  rel: ['mm-g67', 'mm-g69']
},
{
  id: 'mm-g69', en: 'sample space', zh: '样本空间', ch: 8, cat: '概率', w: 7,
  enDef: 'The set of all possible outcomes of an experiment.',
  zhDef: '把所有可能结果一次性列全的那张清单。',
  eg: '掷两枚硬币的样本空间是 HH、HT、TH、TT，共 4 种。',
  exam: '分母就是样本空间的个数，数漏一种，后面所有答案都错。',
  rel: ['mm-g68', 'mm-g67']
},
{
  id: 'mm-g70', en: 'mutually exclusive events', zh: '互斥事件', ch: 8, cat: '概率', w: 7,
  enDef: 'Events that cannot happen at the same time.',
  zhDef: '不可能同时发生的两件事。',
  eg: '掷一次骰子同时掷出 3 和 5 是不可能的，所以这两个事件互斥。',
  exam: '互斥时概率直接相加；不互斥要减去重复算的部分。',
  rel: ['mm-g71', 'mm-g67']
},
{
  id: 'mm-g71', en: 'complementary event', zh: '对立事件', ch: 8, cat: '概率', w: 7,
  enDef: 'The event that the original event does not happen; their probabilities add to 1.',
  zhDef: '「没发生」那件事，它和原事件的概率加起来正好是 1。',
  eg: '明天下雨的概率 0.3，那不下雨就是 0.7。',
  exam: '看到「至少一个」就想用 1 减去「一个都没有」，这是最快解法。',
  rel: ['mm-g70', 'mm-g67']
},
{
  id: 'mm-g72', en: 'expected frequency', zh: '期望次数', ch: 8, cat: '概率', w: 7,
  enDef: 'The number of times an event is expected to happen in a given number of trials: probability × number of trials.',
  zhDef: '做很多次的话，大概会出现几次：概率乘次数。',
  eg: '掷 300 次骰子，出现 6 的期望次数 = 1/6 × 300 = 50 次。',
  exam: '答案一般要取整数，出现 50.5 次要说明「约 50 次」。',
  rel: ['mm-g67', 'mm-g41']
},

/* ---------- Ch 9 数列与集合 ---------- */
{
  id: 'mm-g73', en: 'sequence', zh: '数列', ch: 9, cat: '代数', w: 8,
  enDef: 'An ordered list of numbers following a rule.',
  zhDef: '按某个规律排好队的一串数。',
  eg: '3、7、11、15…每次加 4，就是一个数列。',
  exam: '先看相邻差、再看比、再看平方，三个动作能认出九成规律。',
  rel: ['mm-g74', 'mm-g76']
},
{
  id: 'mm-g74', en: 'term (of a sequence)', zh: '项（数列的）', ch: 9, cat: '代数', w: 7,
  enDef: 'One number in a sequence, labelled by its position.',
  zhDef: '数列里的某一个数，按位置叫第几项。',
  eg: '数列 5、8、11 中，第 3 项是 11，记作 T₃ = 11。',
  exam: '「第 20 项」要用通项公式代 n = 20，别一项一项数。',
  rel: ['mm-g73', 'mm-g75']
},
{
  id: 'mm-g75', en: 'nth term', zh: '通项公式', ch: 9, cat: '代数', w: 9,
  enDef: 'A formula that gives any term of a sequence in terms of its position n.',
  zhDef: '给一个 n，就能算出第 n 项的那条公式。',
  eg: '等差数列 3、7、11…公差 4，通项 Tₙ = 4n − 1（n = 1 得 3）。',
  exam: '写完一定代 n = 1、2 回验；写成 4n + 3 就整体错位了。',
  rel: ['mm-g74', 'mm-g76']
},
{
  id: 'mm-g76', en: 'arithmetic sequence', zh: '等差数列', ch: 9, cat: '代数', w: 8,
  enDef: 'A sequence in which the difference between consecutive terms is constant.',
  zhDef: '相邻两项差固定的数列，一直加同一个数。',
  eg: '2、9、16、23…公差 d = 7，通项 Tₙ = 7n − 5。',
  exam: '公差是「后减前」，倒着减会得到相反符号。',
  rel: ['mm-g75', 'mm-g77']
},
{
  id: 'mm-g77', en: 'geometric sequence', zh: '等比数列', ch: 9, cat: '代数', w: 8,
  enDef: 'A sequence in which each term is found by multiplying the previous term by a constant ratio.',
  zhDef: '相邻两项的比固定，一直乘同一个数。',
  eg: '3、6、12、24…公比 r = 2；通项 Tₙ = 3 × 2ⁿ⁻¹。',
  exam: '公比用「后除前」；出现分数或负数公比时，符号要跟着算。',
  rel: ['mm-g76', 'mm-g75']
},
{
  id: 'mm-g78', en: 'set', zh: '集合', ch: 9, cat: '代数', w: 7,
  enDef: 'A collection of distinct objects or numbers.',
  zhDef: '把一些东西打包在一起，就是一个集合。',
  eg: 'A = {2, 4, 6}，元素写在大括号里，顺序无所谓、重复不算。',
  exam: '符号 ξ（全集）、∈（属于）、⊂（子集）读题时必须认得。',
  rel: ['mm-g79', 'mm-g80']
},
{
  id: 'mm-g79', en: 'Venn diagram', zh: '韦恩图', ch: 9, cat: '统计', w: 8,
  enDef: 'A diagram using overlapping circles to show sets and their relationships.',
  zhDef: '用几个相交的圆把集合关系画出来，重叠处是「都有」。',
  eg: '左边圆是踢足球的，右边圆是打篮球的，中间重叠处就是两样都玩的。',
  exam: '填数从最中间的交集开始往外填，先填外围总数，最后倒推。',
  rel: ['mm-g80', 'mm-g81', 'mm-g78']
},
{
  id: 'mm-g80', en: 'union', zh: '并集', ch: 9, cat: '代数', w: 7,
  enDef: 'The set of all elements in either of two sets; written A ∪ B.',
  zhDef: '两个集合合在一起，谁有都算。',
  eg: 'A = {1, 2, 3}、B = {3, 4}，则 A ∪ B = {1, 2, 3, 4}。',
  exam: '并集不去重会多算，重复的元素只写一次。',
  rel: ['mm-g81', 'mm-g79']
},
{
  id: 'mm-g81', en: 'intersection', zh: '交集', ch: 9, cat: '代数', w: 7,
  enDef: 'The set of elements common to both sets; written A ∩ B.',
  zhDef: '两个集合都有的那部分，即重叠区。',
  eg: 'A = {1, 2, 3}、B = {3, 4}，则 A ∩ B = {3}。',
  exam: '概率题里「A 且 B」对应交集，「A 或 B」对应并集，别写反。',
  rel: ['mm-g80', 'mm-g79']
},

/* ---------- Ch 10 直线与二次方程 ---------- */
{
  id: 'mm-g82', en: 'gradient', zh: '斜率', ch: 10, cat: '图象', w: 9,
  enDef: 'The steepness of a line: the change in y divided by the change in x.',
  zhDef: '直线有多陡，等于「上升多少 ÷ 前进多少」。',
  eg: '过 (2, 3) 和 (6, 11) 的直线，斜率 = (11 − 3)/(6 − 2) = 2。',
  exam: '斜率公式里上下顺序必须一致，上下颠倒或相减顺序反了都会变号。',
  rel: ['mm-g84', 'mm-g86']
},
{
  id: 'mm-g83', en: 'y-intercept', zh: '纵截距', ch: 10, cat: '图象', w: 8,
  enDef: 'The value of y where a line crosses the y-axis.',
  zhDef: '直线和 y 轴交在哪，也就是 x = 0 时的 y 值。',
  eg: 'y = 3x − 7 与 y 轴交于 (0, −7)，截距是 −7。',
  exam: '截距是一个数不是坐标，答 (0, −7) 或 −7 都行，答 −7x 就错了。',
  rel: ['mm-g84', 'mm-g82']
},
{
  id: 'mm-g84', en: 'y = mx + c', zh: '直线方程', ch: 10, cat: '图象', w: 9,
  enDef: 'The equation of a straight line, where m is the gradient and c the y-intercept.',
  zhDef: '直线最常用的写法：m 管陡不陡，c 管从哪起步。',
  eg: 'y = −2x + 5 的斜率是 −2（往下走），与 y 轴交于 5。',
  exam: '题目常给两点求方程：先算 m，再把一点代进去求 c。',
  rel: ['mm-g82', 'mm-g83', 'mm-g85']
},
{
  id: 'mm-g85', en: 'parallel lines', zh: '平行线', ch: 10, cat: '图象', w: 7,
  enDef: 'Lines that never meet; they have the same gradient.',
  zhDef: '永远不相交的两条直线，斜率一样。',
  eg: 'y = 4x + 1 与 y = 4x − 9 平行，因为斜率都是 4。',
  exam: '「平行」只要求 m 相等，c 一定不同，否则就是同一条线。',
  rel: ['mm-g86', 'mm-g84']
},
{
  id: 'mm-g86', en: 'perpendicular lines', zh: '垂直线', ch: 10, cat: '图象', w: 8,
  enDef: 'Lines that meet at 90°; their gradients multiply to −1.',
  zhDef: '相交成直角的两条线，斜率相乘等于 −1。',
  eg: '斜率 3 的垂线斜率是 −1/3；斜率 −½ 的垂线斜率是 2。',
  exam: '常见错法是直接取相反数（3 → −3），必须是负倒数。',
  rel: ['mm-g85', 'mm-g82']
},
{
  id: 'mm-g87', en: 'quadratic equation', zh: '二次方程', ch: 10, cat: '代数', w: 9,
  enDef: 'An equation of the form ax² + bx + c = 0 with a ≠ 0.',
  zhDef: '最高次是平方的方程，一般有两个解。',
  eg: 'x² − 5x + 6 = 0 可分解为 (x − 2)(x − 3) = 0，解是 x = 2 或 3。',
  exam: '先移项成「= 0」再分解，不等号右边清零就分解不出解。',
  rel: ['mm-g88', 'mm-g92', 'mm-g22']
},
{
  id: 'mm-g88', en: 'root', zh: '根（解）', ch: 10, cat: '代数', w: 8,
  enDef: 'A value of x that makes the equation true; on a graph, where the curve crosses the x-axis.',
  zhDef: '让方程成立的那个 x，也是图象与 x 轴交点的横坐标。',
  eg: 'x² = 9 的根是 x = 3 和 x = −3；图象在 −3 和 3 处穿过 x 轴。',
  exam: '开平方求根别漏负根，只写 3 会被扣掉一半分。',
  rel: ['mm-g87', 'mm-g89']
},
{
  id: 'mm-g89', en: 'parabola', zh: '抛物线', ch: 10, cat: '图象', w: 8,
  enDef: 'The U-shaped curve that is the graph of a quadratic function.',
  zhDef: '二次函数的图形，一条像碗或倒扣碗的曲线。',
  eg: 'y = x² 开口向上；y = −x² 开口向下；a 越大越「瘦」。',
  exam: 'a 的正负决定开口方向，这是判断最值（最大还是最小）的第一步。',
  rel: ['mm-g90', 'mm-g91']
},
{
  id: 'mm-g90', en: 'line of symmetry', zh: '对称轴', ch: 10, cat: '图象', w: 7,
  enDef: 'The vertical line through the turning point that divides a parabola into two mirror halves.',
  zhDef: '穿过顶点、把抛物线左右一分为二的那条竖线。',
  eg: 'y = x² − 6x + 5 的对称轴是 x = 3，顶点就在这条线上。',
  exam: '对称轴 x = −b/(2a)，符号最容易丢，先算 −b 再除。',
  rel: ['mm-g91', 'mm-g89']
},
{
  id: 'mm-g91', en: 'turning point', zh: '顶点（转折点）', ch: 10, cat: '图象', w: 8,
  enDef: 'The highest or lowest point of a curve, where it changes direction.',
  zhDef: '曲线拐弯的那一点，也就是最高点或最低点。',
  eg: 'y = (x − 2)² + 3 的顶点是 (2, 3)，开口向上所以这是最小值。',
  exam: '配方形式里的符号要反着读：(x − 2)² 的顶点横坐标是 +2。',
  rel: ['mm-g90', 'mm-g89']
},
{
  id: 'mm-g92', en: 'discriminant', zh: '判别式', ch: 10, cat: '代数', w: 7,
  enDef: 'The value b² − 4ac, which tells how many real roots a quadratic equation has.',
  zhDef: '算一下 b² − 4ac，就能知道方程有几个实数解。',
  eg: '大于 0 有两个解，等于 0 有一个（重根），小于 0 没有实数解。',
  exam: '「与 x 轴无交点」就是判别式 < 0，这句话是解题的钥匙。',
  rel: ['mm-g87', 'mm-g88']
},

/* ---------- Ch 11 勾股定理与相似图形 ---------- */
{
  id: 'mm-g93', en: 'hypotenuse', zh: '斜边', ch: 11, cat: '三角', w: 7,
  enDef: 'The longest side of a right-angled triangle, opposite the right angle.',
  zhDef: '直角三角形里最长的那条边，正对着直角。',
  eg: '直角边 3 和 4 的直角三角形，斜边是 5。',
  exam: '用勾股定理前先找出直角在哪，认错斜边整题就废了。',
  rel: ['mm-g94', 'mm-g121']
},
{
  id: 'mm-g94', en: 'Pythagoras theorem', zh: '勾股定理', ch: 11, cat: '三角', w: 9,
  enDef: 'In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a² + b² = c².',
  zhDef: '直角三角形的两条直角边平方和，等于斜边平方。',
  eg: '直角边 6 和 8，斜边 c 满足 36 + 64 = 100，所以 c = 10。',
  exam: '求直角边时要「大减小」再开方，写成加号会把答案算大。',
  rel: ['mm-g93', 'mm-g95']
},
{
  id: 'mm-g95', en: 'similar shapes', zh: '相似图形', ch: 11, cat: '几何', w: 8,
  enDef: 'Shapes with the same angles and proportional sides, but not necessarily the same size.',
  zhDef: '形状一样、大小可以不同，对应角相等、对应边成比例。',
  eg: '两个三角形三个角分别是 30°、60°、90°，就一定相似。',
  exam: '证相似要写「AA」或「三边成比例」，只说「看起来一样」不给分。',
  rel: ['mm-g96', 'mm-g97']
},
{
  id: 'mm-g96', en: 'congruent', zh: '全等', ch: 11, cat: '几何', w: 7,
  enDef: 'Exactly the same shape and size.',
  zhDef: '形状和大小都一模一样，能完全重合。',
  eg: '两个三角形三边分别相等，就一定全等；全等条件 SAS、SSS、ASA、RHS。',
  exam: '全等是相似的特殊情况（比值为 1），两者别混用。',
  rel: ['mm-g95', 'mm-g97']
},
{
  id: 'mm-g97', en: 'scale factor', zh: '相似比', ch: 11, cat: '几何', w: 8,
  enDef: 'The ratio by which lengths of a shape are multiplied to give a similar shape.',
  zhDef: '把一条边放大几倍的那个倍数。',
  eg: '小三角形边长 4，大三角形对应边 10，相似比是 10 ÷ 4 = 2.5。',
  exam: '相似比必须「大 ÷ 小」或「对应边 ÷ 对应边」，认错对应边是常态错误。',
  rel: ['mm-g95', 'mm-g98', 'mm-g99']
},
{
  id: 'mm-g98', en: 'area scale factor', zh: '面积比', ch: 11, cat: '几何', w: 7,
  enDef: 'When lengths are multiplied by k, areas are multiplied by k².',
  zhDef: '边长放大 k 倍，面积就放大 k² 倍。',
  eg: '相似比 3，面积比就是 9；面积大 9 倍不代表边长也大 9 倍。',
  exam: '题目给面积求边长，要开平方，直接相除是最常见的失分。',
  rel: ['mm-g97', 'mm-g99']
},
{
  id: 'mm-g99', en: 'volume scale factor', zh: '体积比', ch: 11, cat: '几何', w: 7,
  enDef: 'When lengths are multiplied by k, volumes are multiplied by k³.',
  zhDef: '边长放大 k 倍，体积就放大 k³ 倍。',
  eg: '相似比 2 的两只水桶，大桶能装 8 倍的水。',
  exam: '给体积反求边长要开立方，考试里常用 k³ = 27 这种好算的数。',
  rel: ['mm-g97', 'mm-g98']
},

/* ---------- Ch 12 平均数与离散程度 ---------- */
{
  id: 'mm-g100', en: 'mean', zh: '平均数', ch: 12, cat: '统计', w: 9,
  enDef: 'The sum of all values divided by how many values there are.',
  zhDef: '全部加起来，再除以个数。',
  eg: '成绩 60、70、80、90 的平均数是 300 ÷ 4 = 75。',
  exam: '「反求缺失的一个数」常见：用平均乘个数得到总和，再减掉已知的。',
  rel: ['mm-g101', 'mm-g105']
},
{
  id: 'mm-g101', en: 'median', zh: '中位数', ch: 12, cat: '统计', w: 8,
  enDef: 'The middle value when the data are arranged in order.',
  zhDef: '从小到大排好，正中间那个数（偶数个就取中间两个的平均）。',
  eg: '2、5、7、8、11 的中位数是 7；2、5、7、8 的中位数是 6。',
  exam: '不排序直接取中间是必错点；偶数个数据别忘了取平均。',
  rel: ['mm-g100', 'mm-g104']
},
{
  id: 'mm-g102', en: 'mode', zh: '众数', ch: 12, cat: '统计', w: 7,
  enDef: 'The value that occurs most often.',
  zhDef: '出现次数最多的那个数。',
  eg: '1、3、3、5、7 的众数是 3；两个数一样多就写两个，全一样多则没有众数。',
  exam: '众数是「数值」不是「次数」，答 2 次（出现次数）是错的。',
  rel: ['mm-g100', 'mm-g101']
},
{
  id: 'mm-g103', en: 'range', zh: '极差', ch: 12, cat: '统计', w: 7,
  enDef: 'The difference between the largest and smallest values.',
  zhDef: '最大值减最小值，看数据铺得多开。',
  eg: '数据 12、15、19、23 的极差是 23 − 12 = 11。',
  exam: '极差只看两头，中间多集中完全不管，这是它的局限。',
  rel: ['mm-g104', 'mm-g105']
},
{
  id: 'mm-g104', en: 'interquartile range (IQR)', zh: '四分位距', ch: 12, cat: '统计', w: 8,
  enDef: 'The difference between the upper quartile and the lower quartile: IQR = UQ − LQ.',
  zhDef: '上四分位数减下四分位数，衡量中间一半数据散多开。',
  eg: 'LQ = 25、UQ = 47，则 IQR = 22；它比极差更抗极端值。',
  exam: '先求中位数把数据一分为二，再在两半里各求一次中位数，顺序别乱。',
  rel: ['mm-g103', 'mm-g101']
},
{
  id: 'mm-g105', en: 'standard deviation', zh: '标准差', ch: 12, cat: '统计', w: 8,
  enDef: 'A measure of how spread out values are around the mean.',
  zhDef: '看数据离平均数平均差多远，越大说明越散。',
  eg: '两组平均分都是 70，标准差 3 的那组很齐，标准差 15 的那组很差得远。',
  exam: '比较两组数据要「平均 + 离散」一起说，只比平均数会被判不全面。',
  rel: ['mm-g100', 'mm-g103']
},

/* ---------- Ch 13 测量的理解 ---------- */
{
  id: 'mm-g106', en: 'rounding', zh: '四舍五入', ch: 13, cat: '测量', w: 7,
  enDef: 'Reducing a number to a required degree of accuracy by looking at the next digit.',
  zhDef: '按要求的位数取舍，看下一位是 5 以上就进位。',
  eg: '3.7462 保留两位小数是 3.75；保留三位有效数字是 3.75。',
  exam: '连续两次四舍五入会累积误差，一次取到位才对。',
  rel: ['mm-g107', 'mm-g50']
},
{
  id: 'mm-g107', en: 'significant figures', zh: '有效数字', ch: 13, cat: '测量', w: 8,
  enDef: 'The digits that carry meaning in a measurement, counted from the first non-zero digit.',
  zhDef: '从第一个不是 0 的数字开始数，数到第几位就是几位有效数字。',
  eg: '0.00456 有三位有效数字（4、5、6）；前面那些 0 不算。',
  exam: '开头和末尾的 0 规则不同：开头不算，末尾在整数里算，别一律删。',
  rel: ['mm-g106', 'mm-g108']
},
{
  id: 'mm-g108', en: 'upper bound', zh: '上界', ch: 13, cat: '测量', w: 7,
  enDef: 'The largest value a rounded measurement could actually have had.',
  zhDef: '这个四舍五入后的数，原本最大可能是多少。',
  eg: '长度 3.7 cm（一位小数）的上界是 3.75 cm（严格说小于它）。',
  exam: '求面积、体积的最大值要用两个上界相乘，最大值加最小值的组合要分清。',
  rel: ['mm-g109', 'mm-g110']
},
{
  id: 'mm-g109', en: 'lower bound', zh: '下界', ch: 13, cat: '测量', w: 7,
  enDef: 'The smallest value a rounded measurement could actually have had.',
  zhDef: '这个四舍五入后的数，原本最小可能是多少。',
  eg: '3.7 cm 的下界是 3.65 cm；用「加减半个单位」的法子算最快。',
  exam: '求「最小可能值」时，被减的要取上界、减数取下界，反着来是常态错。',
  rel: ['mm-g108', 'mm-g111']
},
{
  id: 'mm-g110', en: 'absolute error', zh: '绝对误差', ch: 13, cat: '测量', w: 6,
  enDef: 'The difference between a measured value and the true value.',
  zhDef: '量出来的数和真实值差了多少，带单位。',
  eg: '真实 20.0 cm、量得 19.6 cm，绝对误差是 0.4 cm（或写 ±0.2 的精度）。',
  exam: '绝对误差最大不超过「半个最小刻度」，这个结论可以直接用。',
  rel: ['mm-g111', 'mm-g108']
},
{
  id: 'mm-g111', en: 'relative error', zh: '相对误差', ch: 13, cat: '测量', w: 6,
  enDef: 'The absolute error divided by the true value, often given as a percentage.',
  zhDef: '误差占真值的比例，通常写成百分数，能比较不同测量的好坏。',
  eg: '误差 0.5 cm，真值 200 cm，相对误差 0.25%；同样 0.5 cm 的误差在 2 cm 上就是 25%。',
  exam: '按要求要写成百分数，只写 0.0025 会丢掉格式分。',
  rel: ['mm-g110', 'mm-g51']
},

/* ---------- Ch 14 方程与不等式的进阶 ---------- */
{
  id: 'mm-g112', en: 'inequality', zh: '不等式', ch: 14, cat: '代数', w: 9,
  enDef: 'A statement comparing two expressions using <, >, ≤ or ≥.',
  zhDef: '用大于、小于、大于等于、小于等于连起来的式子，答案是一段范围。',
  eg: '2x − 1 < 7 解得 x < 4，整段范围都成立，不是一个数。',
  exam: '两边同乘或同除负数，不等号必须翻转，这是本章唯一但致命的坑。',
  rel: ['mm-g113', 'mm-g52']
},
{
  id: 'mm-g113', en: 'solution set', zh: '解集', ch: 14, cat: '代数', w: 7,
  enDef: 'The set of all values that satisfy an inequality.',
  zhDef: '所有能满足不等式的数，合成一个范围。',
  eg: 'x ≥ −2 的解集包含 −2、−1、0、1……所有不小于 −2 的数。',
  exam: '在数轴上表示时，含等号用实心点，不含用空心圈，画错要扣分。',
  rel: ['mm-g112', 'mm-g78']
},
{
  id: 'mm-g114', en: 'elimination method', zh: '加减消元法', ch: 14, cat: '代数', w: 8,
  enDef: 'Solving simultaneous equations by adding or subtracting them to remove one variable.',
  zhDef: '把两个方程加减一下，先消掉一个未知数。',
  eg: 'x + y = 7、x − y = 1 相加得 2x = 8，x = 4，再回代得 y = 3。',
  exam: '系数不一样先「同倍放大」再减，减的时候整条式子的每一项都要变号。',
  rel: ['mm-g115', 'mm-g52']
},
{
  id: 'mm-g115', en: 'substitution method', zh: '代入消元法', ch: 14, cat: '代数', w: 7,
  enDef: 'Solving simultaneous equations by expressing one variable in terms of the other and substituting.',
  zhDef: '先把一个未知数写成另一个的式子，再塞进另一个方程。',
  eg: 'y = 2x + 1 与 3x + y = 16，代入得 3x + 2x + 1 = 16，x = 3。',
  exam: '代入时整体加括号，忘了括住整个式子会漏乘。',
  rel: ['mm-g114', 'mm-g19']
},
{
  id: 'mm-g116', en: 'fractional equation', zh: '分式方程', ch: 14, cat: '代数', w: 6,
  enDef: 'An equation containing the unknown in a denominator.',
  zhDef: '未知数跑到分母上的方程。',
  eg: '3/(x − 1) = 2 两边乘 (x − 1) 得 3 = 2x − 2，x = 2.5。',
  exam: '解完必须检验分母是否为零，使分母为零的解叫增根，要舍去。',
  rel: ['mm-g52', 'mm-g45']
},

/* ---------- Ch 15 比例尺、方位角与三角 ---------- */
{
  id: 'mm-g117', en: 'scale', zh: '比例尺', ch: 15, cat: '测量', w: 8,
  enDef: 'The ratio between a distance on a drawing and the real distance it represents.',
  zhDef: '图上 1 厘米代表实际多少，写成 1 : n 的形式。',
  eg: '比例尺 1 : 50000，图上 4 cm 就是实际 200000 cm = 2 km。',
  exam: '换单位时 1 km = 100000 cm，比例尺题的分几乎都丢在单位上。',
  rel: ['mm-g97', 'mm-g58']
},
{
  id: 'mm-g118', en: 'bearing', zh: '方位角', ch: 15, cat: '三角', w: 8,
  enDef: 'A direction measured clockwise from north, written as a three-figure angle.',
  zhDef: '从正北方向顺时针量到目标方向的角度，永远写三位数。',
  eg: '正东是 090°，正南是 180°，西南是 225°；北偏东 30° 写成 030°。',
  exam: '必须三位数（写 30 要写成 030）；「A 在 B 的方位角」与反向差 180°。',
  rel: ['mm-g26', 'mm-g117']
},
{
  id: 'mm-g119', en: 'sine ratio', zh: '正弦', ch: 15, cat: '三角', w: 9,
  enDef: 'In a right-angled triangle, sine of an angle = opposite ÷ hypotenuse.',
  zhDef: '直角三角形里，对边除以斜边。',
  eg: 'sin 30° = 0.5，意思是 30° 角所对的边正好是斜边的一半。',
  exam: '先标出「对边、邻边、斜边」再挑公式，凭感觉挑公式是最大失分源。',
  rel: ['mm-g120', 'mm-g121']
},
{
  id: 'mm-g120', en: 'cosine ratio', zh: '余弦', ch: 15, cat: '三角', w: 9,
  enDef: 'In a right-angled triangle, cosine of an angle = adjacent ÷ hypotenuse.',
  zhDef: '直角三角形里，邻边除以斜边。',
  eg: 'cos 60° = 0.5；cos 0° = 1，所以贴着地面的方向「全在」邻边上。',
  exam: '求角时用 cos⁻¹，很多计算器要先按 shift，答案单位别忘了是度。',
  rel: ['mm-g119', 'mm-g121']
},
{
  id: 'mm-g121', en: 'tangent ratio', zh: '正切', ch: 15, cat: '三角', w: 9,
  enDef: 'In a right-angled triangle, tangent of an angle = opposite ÷ adjacent.',
  zhDef: '直角三角形里，对边除以邻边，不需要斜边。',
  eg: 'tan 45° = 1，所以 45° 时对边和邻边一样长。',
  exam: 'tan 用在对边与邻边都已知或都要求的题里，和 sin、cos 别抢着用。',
  rel: ['mm-g119', 'mm-g120']
},
{
  id: 'mm-g122', en: 'angle of elevation', zh: '仰角', ch: 15, cat: '三角', w: 7,
  enDef: 'The angle measured upwards from the horizontal to an object above.',
  zhDef: '从水平线往上看目标，抬起的那个角。',
  eg: '站在 20 m 外看 15 m 高的楼，仰角满足 tan θ = 15/20，θ ≈ 36.9°。',
  exam: '画图先把水平线画出来，角一定标在水平线与视线之间。',
  rel: ['mm-g123', 'mm-g121']
},
{
  id: 'mm-g123', en: 'angle of depression', zh: '俯角', ch: 15, cat: '三角', w: 7,
  enDef: 'The angle measured downwards from the horizontal to an object below.',
  zhDef: '从水平线往下看目标，低头的那个角。',
  eg: '从 40 m 高的塔顶看地面一点，俯角 25°，水平距离 = 40 ÷ tan 25°。',
  exam: '俯角与仰角在同一对平行水平线之间是内错角，可以搬位置来算。',
  rel: ['mm-g122', 'mm-g30']
},
{
  id: 'mm-g124', en: 'sine rule', zh: '正弦定理', ch: 15, cat: '三角', w: 8,
  enDef: 'In any triangle, a / sin A = b / sin B = c / sin C.',
  zhDef: '任意三角形里，每条边除以它对角的正弦，结果都一样。',
  eg: '已知 A = 40°、a = 8、B = 65°，则 b = 8 × sin 65° ÷ sin 40° ≈ 11.3。',
  exam: '用之前先确认「已知一对边角」，没有这一对就得改用余弦定理。',
  rel: ['mm-g125', 'mm-g119']
},
{
  id: 'mm-g125', en: 'cosine rule', zh: '余弦定理', ch: 15, cat: '三角', w: 8,
  enDef: 'a² = b² + c² − 2bc cos A, used to find a side or angle in any triangle.',
  zhDef: '任意三角形的「广义勾股定理」：a² = b² + c² − 2bc cos A。',
  eg: 'b = 7、c = 5、A = 60°，则 a² = 49 + 25 − 2 × 7 × 5 × 0.5 = 39，a ≈ 6.24。',
  exam: '求角时把公式倒过来写 cos A = (b² + c² − a²)/(2bc)，别硬移项出错。',
  rel: ['mm-g124', 'mm-g94']
},

/* ---------- Ch 16 散点图与相关性 ---------- */
{
  id: 'mm-g126', en: 'scatter diagram', zh: '散点图', ch: 16, cat: '统计', w: 7,
  enDef: 'A graph plotting pairs of values as points to show whether two variables are related.',
  zhDef: '把成对的两个数据画成点，看它们有没有一起变。',
  eg: '横轴数学课时数、纵轴考试分数的点图，就是散点图。',
  exam: '画点要用小十字或圆点，别连成折线——连起来就变成折线图了。',
  rel: ['mm-g127', 'mm-g128']
},
{
  id: 'mm-g127', en: 'correlation', zh: '相关性', ch: 16, cat: '统计', w: 8,
  enDef: 'The strength and direction of a relationship between two variables: positive, negative or none.',
  zhDef: '两个量一起变的趋势：同涨叫正相关，一涨一跌叫负相关。',
  eg: '身高越高体重越重是正相关；车速越快到达时间越短是负相关。',
  exam: '描述要「方向 + 强弱」两段式：如「strong negative correlation」。',
  rel: ['mm-g126', 'mm-g128']
},
{
  id: 'mm-g128', en: 'line of best fit', zh: '最佳拟合线', ch: 16, cat: '统计', w: 7,
  enDef: 'A straight line drawn through the middle of the points on a scatter diagram.',
  zhDef: '穿过点群正中间的那条直线，用来做预测。',
  eg: '点大致沿一条上升直线分布，就画一条两边点数差不多的直线。',
  exam: '线要过点群重心、上下点数相当；只能在同一范围内预测，外推不给分。',
  rel: ['mm-g126', 'mm-g127']
},

/* ---------- Ch 17 金钱管理 ---------- */
{
  id: 'mm-g129', en: 'simple interest', zh: '单利', ch: 17, cat: '数', w: 7,
  enDef: 'Interest calculated only on the original amount: I = P × R × T.',
  zhDef: '只按最初那笔本金算利息，利息不再生利息。',
  eg: '1000 元、年利率 5%、存 3 年，单利共 1000 × 0.05 × 3 = 150 元。',
  exam: '时间是年数，按月给的利率要先换算；T 用分数如 8/12。',
  rel: ['mm-g130', 'mm-g51']
},
{
  id: 'mm-g130', en: 'compound interest', zh: '复利', ch: 17, cat: '数', w: 8,
  enDef: 'Interest calculated on the original amount plus previously earned interest.',
  zhDef: '利滚利：每一年的利息都加进本金，下一年一起生息。',
  eg: '1000 元、年利率 5%、3 年复利 = 1000 × 1.05³ ≈ 1157.63 元。',
  exam: '直接用「本金 × (1 + r)ⁿ」，别一年一年加，容易累加错。',
  rel: ['mm-g129', 'mm-g131']
},
{
  id: 'mm-g131', en: 'depreciation', zh: '折旧', ch: 17, cat: '数', w: 7,
  enDef: 'The fall in value of an item over time.',
  zhDef: '东西用旧了、不值钱了，掉下去的那部分价值。',
  eg: '车价 20000 元，每年贬值 15%，3 年后价值 20000 × 0.85³ ≈ 12282 元。',
  exam: '贬值要乘 (1 − r)，写成 (1 + r) 会把车越算越贵。',
  rel: ['mm-g130', 'mm-g132']
},
{
  id: 'mm-g132', en: 'discount', zh: '折扣', ch: 17, cat: '数', w: 6,
  enDef: 'A reduction in price, usually given as a percentage of the original price.',
  zhDef: '降价的那一部分，按原价的百分比算。',
  eg: '原价 240 元打八折，售价 240 × 0.8 = 192 元，省了 48 元。',
  exam: '「打八折」是付 80%，「降价 20%」也是付 80%，两种说法要能互译。',
  rel: ['mm-g51', 'mm-g133']
},
{
  id: 'mm-g133', en: 'exchange rate', zh: '汇率', ch: 17, cat: '数', w: 7,
  enDef: 'The rate at which one currency can be exchanged for another.',
  zhDef: '一种钱能换多少另一种钱。',
  eg: '1 USD = 7.2 CNY，那么 250 USD = 1800 CNY；换回去要除，不是再乘。',
  exam: '两个方向别搞混：换成外币乘汇率、换回本币除汇率，题目常只给一个汇率。',
  rel: ['mm-g132', 'mm-g97']
},

/* ---------- Ch 18 曲线图象 ---------- */
{
  id: 'mm-g134', en: 'cubic graph', zh: '三次函数图象', ch: 18, cat: '图象', w: 7,
  enDef: 'The graph of y = ax³ + bx² + cx + d, which has an S-shaped curve.',
  zhDef: '最高次是立方的函数图象，形状像个拉长的 S。',
  eg: 'y = x³ 过原点，x 越大 y 涨得越快；a > 0 从左下走到右上。',
  exam: '三次图象与 x 轴最多交三点，题目常让你数交点个数来定解的个数。',
  rel: ['mm-g137', 'mm-g89']
},
{
  id: 'mm-g135', en: 'reciprocal graph', zh: '反比例图象', ch: 18, cat: '图象', w: 7,
  enDef: 'The graph of y = k/x, two curves that never touch the axes.',
  zhDef: 'y 等于一个常数除以 x 的图象，两支曲线各自贴着轴却碰不到。',
  eg: 'y = 6/x：x = 1 时 y = 6，x = 6 时 y = 1，x 变大 y 变小。',
  exam: 'k 为负时曲线跑到第二、四象限，判断象限看 k 的符号即可。',
  rel: ['mm-g137', 'mm-g148']
},
{
  id: 'mm-g136', en: 'exponential graph', zh: '指数图象', ch: 18, cat: '图象', w: 7,
  enDef: 'The graph of y = aˣ, which rises (or falls) faster and faster.',
  zhDef: 'y 等于 a 的 x 次方，长得越来越快（或越来越慢地接近 0）。',
  eg: 'y = 2ˣ 过 (0, 1)、(1, 2)、(3, 8)，永远在 x 轴上方。',
  exam: '这类图象一定过 (0, 1)，是快速认图的关键特征。',
  rel: ['mm-g137', 'mm-g130']
},
{
  id: 'mm-g137', en: 'asymptote', zh: '渐近线', ch: 18, cat: '图象', w: 6,
  enDef: 'A line that a curve approaches but never reaches.',
  zhDef: '曲线越走越贴近、却永远碰不到的那条线。',
  eg: 'y = 1/x 的渐近线是 x = 0（y 轴）和 y = 0（x 轴）。',
  exam: '答「曲线无限接近但不相交」，只写「碰不到」不给术语分。',
  rel: ['mm-g135', 'mm-g136']
},

/* ---------- Ch 19 对称 ---------- */
{
  id: 'mm-g138', en: 'line symmetry', zh: '线对称', ch: 19, cat: '几何', w: 7,
  enDef: 'A shape has line symmetry if a straight line divides it into two mirror-image halves.',
  zhDef: '沿一条线对折，两边能完全重合。',
  eg: '正方形有 4 条对称轴，长方形只有 2 条，等腰三角形有 1 条。',
  exam: '平行四边形（非矩形）没有对称轴，这一点几乎年年被考。',
  rel: ['mm-g139', 'mm-g33']
},
{
  id: 'mm-g139', en: 'rotational symmetry', zh: '旋转对称', ch: 19, cat: '几何', w: 7,
  enDef: 'A shape has rotational symmetry if it looks the same after a rotation of less than 360°.',
  zhDef: '绕中心转一个不到一圈的角度，图形还是原来的样子。',
  eg: '正方形转 90° 就重合，所以有旋转对称；字母 S 转 180° 也重合。',
  exam: '线对称和旋转对称是两件事，很多图形只有其中一种，答题要分开写。',
  rel: ['mm-g138', 'mm-g140']
},
{
  id: 'mm-g140', en: 'order of rotational symmetry', zh: '旋转对称阶数', ch: 19, cat: '几何', w: 6,
  enDef: 'The number of positions in which a shape looks the same during one full turn.',
  zhDef: '转一圈的过程中，一共重合了几次（含转满一圈那次）。',
  eg: '正方形是 4 阶，正三角形 3 阶，长方形 2 阶；只转满一圈才重合的就是 1 阶。',
  exam: '答案是 1 表示「没有旋转对称」，写 0 是错的。',
  rel: ['mm-g139', 'mm-g34']
},

/* ---------- Ch 20 直方图与频数分布图 ---------- */
{
  id: 'mm-g141', en: 'histogram', zh: '直方图', ch: 20, cat: '统计', w: 8,
  enDef: 'A bar chart for continuous data in which the bars touch and the area represents frequency.',
  zhDef: '画连续数据的柱状图，柱子紧贴，面积代表频数。',
  eg: '身高分组 150–160、160–170 的图，柱子之间没有缝。',
  exam: '组距不等时必须用频数密度定高度，直接拿频数当高度是本章第一大错。',
  rel: ['mm-g142', 'mm-g40']
},
{
  id: 'mm-g142', en: 'frequency density', zh: '频数密度', ch: 20, cat: '统计', w: 8,
  enDef: 'Frequency divided by class width; the height of a bar in a histogram.',
  zhDef: '频数除以组距，这才是直方图柱子的高度。',
  eg: '某组频数 18、组距 10，频数密度 = 1.8；另一组频数 12、组距 5，密度 2.4。',
  exam: '求频数就「密度 × 组距」，反过来求密度就「频数 ÷ 组距」，两个方向都要熟。',
  rel: ['mm-g141', 'mm-g143']
},
{
  id: 'mm-g143', en: 'class width', zh: '组距', ch: 20, cat: '统计', w: 6,
  enDef: 'The difference between the upper and lower boundaries of a class interval.',
  zhDef: '一组的范围有多宽，用上边界减下边界。',
  eg: '20 ≤ x < 30 的组距是 10；写 20–29 时上边界其实也取 29.5。',
  exam: '组距是「边界之差」不是「端点之差」，边界要各加 0.5。',
  rel: ['mm-g142', 'mm-g108']
},
{
  id: 'mm-g144', en: 'cumulative frequency', zh: '累积频数', ch: 20, cat: '统计', w: 8,
  enDef: 'A running total of frequencies, used to draw a cumulative frequency curve.',
  zhDef: '一路加上去的频数总数，用来画一条只升不降的曲线。',
  eg: '前几组频数是 4、7、9，累积频数就是 4、11、20。',
  exam: '画曲线要打在「上边界」上；中位数在累积频数一半处横着读。',
  rel: ['mm-g101', 'mm-g104']
},

/* ---------- Ch 21 比、率与比例 ---------- */
{
  id: 'mm-g145', en: 'ratio', zh: '比', ch: 21, cat: '数', w: 8,
  enDef: 'A comparison of two or more quantities by division, written with a colon.',
  zhDef: '两个量之间「几份对几份」的关系。',
  eg: '糖和水按 1 : 5 配，总量 600 g 时糖 100 g、水 500 g。',
  exam: '按比分配要先求「一份」是多少（总量 ÷ 份数和），不是直接除项数。',
  rel: ['mm-g147', 'mm-g44']
},
{
  id: 'mm-g146', en: 'rate', zh: '率', ch: 21, cat: '数', w: 7,
  enDef: 'A quantity compared to one unit of another quantity, such as speed or price per kg.',
  zhDef: '「每单位多少」，比如每小时多少千米、每千克多少钱。',
  eg: '120 km 用 2 小时，速率 60 km/h；3 kg 卖 24 元，单价 8 元/kg。',
  exam: '单位要写清（km/h 不是 km），换算时间 15 分钟要先变 0.25 小时。',
  rel: ['mm-g145', 'mm-g117']
},
{
  id: 'mm-g147', en: 'direct proportion', zh: '正比例', ch: 21, cat: '数', w: 8,
  enDef: 'A relationship where one quantity doubles as the other doubles; y = kx.',
  zhDef: '一个变大几倍，另一个也跟着变大几倍。',
  eg: '苹果 2 kg 卖 10 元，5 kg 就卖 25 元，成正比例。',
  exam: '先求单位量（k）再乘，是正比例题的万能做法。',
  rel: ['mm-g148', 'mm-g145']
},
{
  id: 'mm-g148', en: 'inverse proportion', zh: '反比例', ch: 21, cat: '数', w: 8,
  enDef: 'A relationship where one quantity doubles as the other halves; y = k/x.',
  zhDef: '一个变大几倍，另一个就变小几倍。',
  eg: '4 个人做 6 天完工，8 个人就做 3 天，成反比例。',
  exam: '反比例用「乘积不变」（人数 × 天数），用成正比例去乘会算出双倍工作量。',
  rel: ['mm-g147', 'mm-g135']
},

/* ---------- Ch 22 方程、公式与函数进阶 ---------- */
{
  id: 'mm-g149', en: 'function', zh: '函数', ch: 22, cat: '代数', w: 8,
  enDef: 'A rule that gives exactly one output for each input.',
  zhDef: '一台机器：扔进去一个数，只吐出一个结果。',
  eg: 'f(x) = 3x − 1，则 f(2) = 5；同一个输入不可能有两个输出。',
  exam: 'f(2) 与 f(x) = 2 是两回事，前者是求值，后者是解方程。',
  rel: ['mm-g150', 'mm-g151']
},
{
  id: 'mm-g150', en: 'domain', zh: '定义域', ch: 22, cat: '代数', w: 7,
  enDef: 'The set of input values for which a function is defined.',
  zhDef: '允许扔进机器的那批数。',
  eg: 'f(x) = 1/(x − 2) 的定义域是 x ≠ 2，因为分母不能为零。',
  exam: '分式看分母不为零、根号看里面不小于零，这两句能解决所有定义域题。',
  rel: ['mm-g149', 'mm-g116']
},
{
  id: 'mm-g151', en: 'inverse function', zh: '反函数', ch: 22, cat: '代数', w: 8,
  enDef: 'The function that undoes another function, written f⁻¹.',
  zhDef: '把机器倒过来转：输出变回输入。',
  eg: 'f(x) = 2x + 3，令 y = 2x + 3 解出 x = (y − 3)/2，所以 f⁻¹(x) = (x − 3)/2。',
  exam: 'f⁻¹(x) 不是 1/f(x)，这是最经典的概念错。',
  rel: ['mm-g149', 'mm-g57']
},

/* ---------- Ch 23 向量与变换 ---------- */
{
  id: 'mm-g152', en: 'vector', zh: '向量', ch: 23, cat: '向量', w: 9,
  enDef: 'A quantity with both size and direction, drawn as an arrow.',
  zhDef: '既有长度又有方向的东西，画成一支带箭头的箭。',
  eg: '向量 AB 表示从 A 走到 B 的方向和距离；反向就是 −AB。',
  exam: '向量只管「走了多远、往哪走」，与起点无关，这一点必须想通。',
  rel: ['mm-g153', 'mm-g154']
},
{
  id: 'mm-g153', en: 'column vector', zh: '列向量', ch: 23, cat: '向量', w: 8,
  enDef: 'A vector written as a column showing movement in x and in y.',
  zhDef: '写成上下两个数：上面是左右走多少，下面是上下走多少。',
  eg: '(3, −2) 表示向右 3、向下 2；负号代表方向相反。',
  exam: '加法对应分量相加；数乘每个分量都乘，只乘上面一个是常见错。',
  rel: ['mm-g152', 'mm-g155']
},
{
  id: 'mm-g154', en: 'magnitude', zh: '模（长度）', ch: 23, cat: '向量', w: 7,
  enDef: 'The length of a vector, found using Pythagoras: √(x² + y²).',
  zhDef: '向量有多长，用勾股定理算。',
  eg: '向量 (3, 4) 的模 = √(9 + 16) = 5。',
  exam: '写模要带绝对值符号或写 length，答一个负数长度是不可能得分的。',
  rel: ['mm-g153', 'mm-g94']
},
{
  id: 'mm-g155', en: 'translation', zh: '平移', ch: 23, cat: '向量', w: 7,
  enDef: 'A transformation that slides every point of a shape the same distance in the same direction.',
  zhDef: '整体挪个位置，形状、方向都不变，用一个列向量描述。',
  eg: '平移向量 (4, −1) 表示每个点右移 4、下移 1。',
  exam: '描述平移必须写向量，只写「向右移」不给分。',
  rel: ['mm-g153', 'mm-g156']
},
{
  id: 'mm-g156', en: 'enlargement', zh: '放大（位似）', ch: 23, cat: '向量', w: 8,
  enDef: 'A transformation that changes the size of a shape by a scale factor from a centre of enlargement.',
  zhDef: '以某点为中心把图形按倍数放大或缩小。',
  eg: '中心 (0, 0)、比例因子 3，点 (2, 5) 变到 (6, 15)。',
  exam: '比例因子为负时图形会转到中心的另一侧，别以为算出负数就错了。',
  rel: ['mm-g97', 'mm-g155']
},
{
  id: 'mm-g157', en: 'transformation matrix', zh: '变换矩阵', ch: 23, cat: '向量', w: 7,
  enDef: 'A 2 × 2 matrix that performs a transformation on the coordinates of points.',
  zhDef: '一个 2 × 2 的数表，乘上坐标就能完成旋转、反射或放大。',
  eg: '旋转 90° 逆时针的矩阵是 [0 −1; 1 0]，把 (1, 0) 送到 (0, 1)。',
  exam: '矩阵乘向量是「行乘列」，顺序写反结果就变成另一个变换。',
  rel: ['mm-g152', 'mm-g156']
},

/* ---------- Ch 24 用树形图与韦恩图求概率 ---------- */
{
  id: 'mm-g158', en: 'tree diagram', zh: '树形图', ch: 24, cat: '概率', w: 8,
  enDef: 'A diagram with branches showing the possible outcomes of two or more events in turn.',
  zhDef: '一层层分叉的图，每条路径代表一种组合结果。',
  eg: '先抽一次、再抽一次，画两层分支，末端每个结果写概率。',
  exam: '沿路径相乘、不同路径相加；只在末端写概率、中间不写会丢分。',
  rel: ['mm-g159', 'mm-g160']
},
{
  id: 'mm-g159', en: 'independent events', zh: '独立事件', ch: 24, cat: '概率', w: 8,
  enDef: 'Events where the outcome of one does not affect the probability of the other.',
  zhDef: '一件事发生与否，完全不影响另一件事的概率。',
  eg: '掷硬币和掷骰子互相独立；P(正面且 6 点) = ½ × 1/6 = 1/12。',
  exam: '独立时概率直接相乘；「不放回」的抽取不独立，分母要变。',
  rel: ['mm-g158', 'mm-g160']
},
{
  id: 'mm-g160', en: 'without replacement', zh: '不放回', ch: 24, cat: '概率', w: 8,
  enDef: 'When an item is not put back after being chosen, so later probabilities change.',
  zhDef: '抽出来的东西不再放回去，所以下一次的分母会少一个。',
  eg: '袋里 5 红 3 蓝，第一次抽红不放回，第二次抽红是 4/7 而不是 5/8。',
  exam: '第二层的分子分母都要减 1，「放回」则保持原样，这一句决定整题对错。',
  rel: ['mm-g158', 'mm-g159']
}
]);
