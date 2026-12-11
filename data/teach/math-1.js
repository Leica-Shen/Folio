/* ============================================================
   teach/math-1.js — 0580 数学 · 第 1–12 章「教学层」数据
   ------------------------------------------------------------
   结构对齐 docs/TEACHING.md 第 4、5 条：
     mis  = misconception 四段式（学生会这样想 / 为什么会这么想 /
            在哪儿失效 / 正确图景 + 自检动作）
     self = selfexplain，只问一个「为什么」，问的是最容易跳步的那一步
   12 章的误区互不重复，各自落在本章的具体内容上。
   英文侧用英式数学英语：maths / factorise / trapezium / brackets /
   significant figures；数字与符号与 curriculum.js 的章节主题一致。
   ============================================================ */
window.TEACH = window.TEACH || {};
window.TEACH.math = window.TEACH.math || {};

Object.assign(window.TEACH.math, {

/* ==================== 第 1 章 · 数的概念回顾 ==================== */
1: {
  mis: {
    title: '3 − (−5) 算成 −2：两个减号一见面就当成了减',
    think: '「3 减负 5，前面一个减号后面又跟一个减号，减号多了不还是往下减吗？那就 3 减 5，等于 −2。」',
    why: '这个直觉在正数里百试百灵：3 − 5 = −2，减号确实让结果变小；而且「减」在生活里就是「拿走」，连着拿走两次就该更少。两个减号写在一起，看上去只是「减得更狠」。',
    breaks: '用温度验一下：昨天 −5 °C，今天 3 °C，今天比昨天高多少度？高 8 度，也就是 3 − (−5) = 8。若照 −2 算，等于说 3 °C 比 −5 °C 还冷 2 度，可温度计上 3 明明白白在 −5 上方 8 格。',
    fix: '一句话：**减去一个数 = 加上它的相反数**，先把两个符号并成一个加号再算。自检动作：把式子改说成温度或海拔，问自己「最后是往上还是往下、几格」，符号自然对得上。'
  },
  self: { ask: '老师会问：求最大公约数时，公共质因数取指数小的；求最小公倍数时，同一批质因数却取指数大的——凭什么换个问题，取法就反过来？', answer: '两个数都是由质因数乘出来的。公约数要能同时整除这两个数，它在任何一个质因数上都不能超过两边中较少的那一边，所以只能取较小的指数；公倍数要同时被这两个数整除，任何一个质因数都得够两边的较大者，所以只能取较大的指数。HCF 是「两面墙共用的最大一块砖」，LCM 是「两种砖都能铺满的最小一块地」，一个向下取、一个向上取，方向相反但用的是同一张质因数分解表。' },
  en: {
    mis: {
      title: 'Writing 3 − (−5) as −2: two minus signs read as "take away twice"',
      think: '3 minus negative 5 gives two minus signs in a row, and minus means going down, so it is just 3 − 5 = −2.',
      why: 'With positive numbers the habit never fails: 3 − 5 = −2, so a minus really does make the answer smaller; and in everyday language "take away" twice should leave less. Two minus signs together just look like a harder subtraction.',
      breaks: 'Check it on a thermometer: yesterday −5 °C, today 3 °C. Today is 8 degrees warmer, so 3 − (−5) = 8. Reading it as −2 would say 3 °C is 2 degrees colder than −5 °C, yet on the thermometer 3 sits 8 marks above −5.',
      fix: 'One line: **subtracting a number is adding its opposite** — merge the two signs into one before you calculate. Self-check: retell the sum as a temperature or a height above sea level and ask "up or down, and how many marks?"'
    },
    self: { ask: 'A teacher will ask: for the HCF you take the smaller power of each prime, but for the LCM you take the larger power of the same primes — why does the rule flip?', answer: 'Both numbers are built by multiplying primes. A common factor must divide both numbers, so it cannot hold more copies of a prime than the number with fewer — hence the smaller power. A common multiple must be divisible by both numbers, so it needs at least as many copies as the number with more — hence the larger power. The HCF is the biggest brick both walls are built from; the LCM is the smallest patch both tilings fit. One rounds down, one rounds up, from the same prime factorisation.' }
  }
},

/* ==================== 第 2 章 · 读懂代数式 ==================== */
2: {
  mis: {
    title: '3(x + 2) 写成 3x + 2：括号里只乘了第一项',
    think: '「3 乘括号，就是把 3 乘到 x 上，得 3x；后面那个 + 2 是加法，加法又不归 3 管，照抄下来就是 3x + 2。」',
    why: '因为 3 只贴在 x 旁边写，视觉上只跟 x 有关系；而加法在运算顺序里排在最后，于是 3 被默认成「只负责乘法那一段」，加号后面的数像是另一件事。',
    breaks: '代 x = 10：3(10 + 2) = 3 × 12 = 36；而 3 × 10 + 2 = 32，差 4。x 换成 100 差得更明显：3 × 102 = 306，对的；3 × 100 + 2 = 302。漏掉的不是零头，是整整 3 × 2 = 6 里的一部分。',
    fix: '一句话：**括号是一整袋，外面的数要乘袋里每一项**。自检动作：把 x 代成 2 和 10 各算一遍原式与化简式，两个结果不相等就说明有项漏乘。'
  },
  self: { ask: '老师会问：3a 和 4b 明明都是「数字乘字母」，为什么不能合并成 7ab，而 3a 和 4a 就能变成 7a？', answer: '合并同类项合并的是「同一种东西的个数」，不是数字。3a 是三个 a，4a 是四个 a，加起来七个 a，字母没动，只有前面的计数相加；4b 是四个 b，a 与 b 是两种不同的量，像 3 个苹果加 4 个梨，凑不成一堆「苹果梨」。写成 7ab 其实是 3a × 4b 的结果，等于把加法偷偷换成了乘法，因为乘一次 a、b 各多出一个。' },
  en: {
    mis: {
      title: 'Writing 3(x + 2) as 3x + 2: only the first term gets multiplied',
      think: 'The 3 sits next to the x, so it multiplies the x; the + 2 is addition and the 3 has nothing to do with it, so it just comes down as 3x + 2.',
      why: 'The 3 is written against the x only, so visually it belongs to the x alone; and addition comes last in the order of operations, so the 3 feels like it is in charge of the multiplication stretch and nothing more.',
      breaks: 'Put x = 10: the brackets give 3(10 + 2) = 3 × 12 = 36, but 3 × 10 + 2 = 32 — a gap of 4. With x = 100 it is 306 against 302. What went missing is not a rounding detail but part of the 3 × 2 = 6.',
      fix: 'One line: **the brackets are one bag — the number outside multiplies every term inside**. Self-check: substitute x = 2 and x = 10 into the original and into your simplified version; if the two disagree, a term was left unmultiplied.'
    },
    self: { ask: 'A teacher will ask: 3a and 4b are both "a number times a letter", so why can 3a + 4a become 7a while 3a + 4b cannot become 7ab?', answer: 'Collecting like terms counts how many of the same thing you have; it does not combine the numbers. 3a is three a’s and 4a is four a’s, so together seven a’s — the letter is untouched and only the counts add. 4b is four b’s, and a and b are different quantities, like 3 apples and 4 pears. Writing 7ab would be the answer to 3a × 4b, turning an addition into a multiplication and giving each letter an extra factor.' }
  }
},

/* ==================== 第 3 章 · 线、角与图形 ==================== */
3: {
  mis: {
    title: '多边形内角和记成 n × 180°',
    think: '「三角形内角和 180°，四边形 360°，每次多一条边就多 180°，那 n 边形不就是 n × 180° 嘛。」',
    why: '「每多一条边加 180°」这条规律确实存在，起点是三角形 180°，写全了是 180 + (n − 3) × 180；学生把起点丢掉、把式子收拾干净，就成了 n × 180°，看着还更整齐。',
    breaks: '取正五边形验：每个内角 108°，五个加起来 540°；而 5 × 180 = 900°，平均每个角 180°，那是五个平角，根本围不成一个封闭图形。再看正六边形：每个角 120°，总和 720° = 4 × 180°，而不是 6 × 180 = 1080°。',
    fix: '一句话：**从一个顶点连对角线，把 n 边形切成 (n − 2) 个三角形**，内角和就是 (n − 2) × 180°。自检动作：随手画一个五边形，从一个顶点连出两条对角线，数一数切出几个三角形。'
  },
  self: { ask: '老师会问：为什么一定要「从一个顶点」连对角线来切三角形，随便乱连不行吗？', answer: '因为这样切出来的对角线互不交叉、每条都落在图形内部，而且每条恰好把一个已有的块再切成两块：n 边形从同一个顶点能引出 n − 3 条对角线（除自己与左右两个邻点），于是块数从 1 增加到 1 + (n − 3) = n − 2。三角形个数只由 n 决定，内角和才成了一条公式。乱连会交叉、会切到图形外面，三角形个数随画法变化，那就无法推出一个只含 n 的和。' },
  en: {
    mis: {
      title: 'Remembering the interior angle sum of a polygon as n × 180°',
      think: 'A triangle is 180° and a quadrilateral is 360°, so every extra side adds 180°, and an n-sided polygon must be n × 180°.',
      why: 'The "add 180° per side" pattern is genuinely there, and written in full from the triangle it is 180° + (n − 3) × 180°; the slip is dropping the starting point and tidying the expression into n × 180°, which even looks neater.',
      breaks: 'Take a regular pentagon: each interior angle is 108°, and 5 × 108 = 540°. But 5 × 180 = 900°, so the angles would average 180° — five straight angles, which cannot close up into a shape. A regular hexagon gives 6 × 120 = 720° = 4 × 180°, not 6 × 180 = 1080°.',
      fix: 'One line: **draw all diagonals from a single vertex to cut the polygon into (n − 2) triangles**. Self-check: sketch a pentagon, draw the two diagonals from one vertex and count the triangles.'
    },
    self: { ask: 'A teacher will ask: why must the diagonals all come from one vertex — is any triangulation not just as good?', answer: 'From one vertex you can draw n − 3 diagonals (every vertex except itself and its two neighbours), none of them cross, and each one cuts an existing piece into two. The number of pieces therefore goes from 1 to 1 + (n − 3) = n − 2, and depends on n alone, which is what makes an angle-sum formula possible. Diagonals drawn at random cross each other and cut pieces outside the shape, so the number of triangles would depend on how you drew rather than on n.' }
  }
},

/* ==================== 第 4 章 · 数据的收集与呈现 ==================== */
4: {
  mis: {
    title: '纵轴不从 0 开始的柱状图，看着差三倍就以为真差三倍',
    think: '「这两根柱子一根高一根矮，矮的还不到高的三分之一，那销量肯定差三倍左右。」',
    why: '眼睛比的是柱子长度，而纵轴被截断时，柱长只剩下「超出起点的那一段」。截断本来是为了把细小差别看清，图上的数字一个都没错——「图是对的」这条判断让人放心地直接去读高度。',
    breaks: '某店两个月销量 90 与 100，纵轴从 85 起画：90 的柱高 5 格，100 的柱高 15 格，视觉上是 3 倍；实际只差 10/90 ≈ 11%。纵轴改从 0 起，两柱高度比是 90 : 100，几乎一样高。同一组数据，只因纵轴起点不同，结论就从「暴涨三倍」变成「基本持平」。',
    fix: '一句话：**先读纵轴的起点和刻度，再比柱高**。自检动作：把两根柱子的读数抄下来，用两个数直接算百分比差，再和眼睛看到的倍数对一对，不一致时以算出来的为准。'
  },
  self: { ask: '老师会问：同一组数据，为什么画成饼图只能讲「占比」，画成柱状图却能讲「是几倍」？', answer: '饼图把总量固定成一个整圆，每块的角度只记录「占整体的多少」，总共有多少件被除掉了，所以它比较的是份额：两块分别占 10% 和 20%，你只知道后者份额是前者的两倍，不知道背后各有多少件。柱状图的纵轴保留真实尺度，柱高与数量一一对应，倍数关系才可读。选图之前先想清楚要说的是「占多少」还是「有多少」，编码方式必须和这句话对得上。' },
  en: {
    mis: {
      title: 'A bar chart with a broken axis: a bar three times taller read as three times the sales',
      think: 'The left bar is under a third of the height of the right one, so sales must be about three times higher.',
      why: 'The eye compares bar lengths, and with a truncated axis the length only shows the part above the starting value. Truncation is a legitimate device for making small differences visible, and every number on the chart is correct — so "the chart is right" gets read as "the heights are ratios".',
      breaks: 'Sales of 90 and 100, with the vertical axis starting at 85: the bars are 5 units and 15 units tall, a visual ratio of 3 : 1, while the real difference is 10 out of 90, about 11%. Start the same axis at 0 and the bars are 90 : 100 — almost equal. Same data, opposite conclusions, and only the starting value changed.',
      fix: 'One line: **read the axis and its scale before you compare heights**. Self-check: write down the two readings, work out the percentage difference from the numbers, and set it against the visual ratio — the calculated value wins.'
    },
    self: { ask: 'A teacher will ask: from the same data, why can a pie chart only talk about share while a bar chart can talk about how many times bigger?', answer: 'A pie chart fixes the total as one whole circle, so each sector’s angle encodes only the share of that total; the actual counts have been divided away. Two sectors of 10% and 20% tell you the second is twice the share, but nothing about how many items that is. A bar chart keeps a real scale on the vertical axis, so height maps to count and ratios are readable. Before choosing a display, decide whether the sentence you want is "what fraction" or "how many" — the encoding has to match the sentence.' }
  }
},

/* ==================== 第 5 章 · 分数与标准形式 ==================== */
5: {
  mis: {
    title: '½ + ⅓ = ⅖：分子分母各自相加',
    think: '「分数相加当然是把分子分母各自加起来啊，1 + 1 = 2，2 + 3 = 5，答案就是 2/5。」',
    why: '在整数里这就是铁律：3 + 4 = 7，两份数直接并起来。分数上下也都是数，看着就像「上面的加起来、下面的加起来」，而且这样算出来的答案形式还很整齐，越看越像对的。',
    breaks: '½ = 0.5，⅓ ≈ 0.333，两个都是正数，加起来必须比 0.5 大；可 ⅖ = 0.4，比 0.5 还小。也就是说「把两个正数相加，结果反倒比其中一个还小」，在数轴上是走反了方向。正确的和是 5/6 ≈ 0.833。',
    fix: '一句话：**分母说的是「每份多大」，份不一样大就不能直接数个数，必须先通分**。自检动作：算完看一眼结果是否比两个加数都大（正数情形），比其中任何一个小，就是分母上出了事。'
  },
  self: { ask: '老师会问：分数相乘可以分子乘分子、分母乘分母，为什么相加就不能照这个样子来？', answer: '乘法问的是「取一部分的一部分」：½ 的 ⅓ 就是把 ½ 再切成三份取一份，份数在乘，所以分母相乘正好记录「一共切成了几份」，分子相乘记录「取了几份」。加法问的是「把两堆合起来」，合起来之前必须让每份一样大，否则 3 个半块和 2 个三分之一块没法数成「5 个什么」。同分母才能数分子，通分就是在把两个加数换成同一种份。' },
  en: {
    mis: {
      title: '½ + ⅓ = ⅖ — adding the numerators and the denominators',
      think: 'To add fractions you add the top numbers and add the bottom numbers: 1 + 1 = 2 and 2 + 3 = 5, so the answer is ⅖.',
      why: 'With whole numbers, adding really is pooling two counts, and a fraction looks like two numbers stacked up, so adding top to top and bottom to bottom feels like the same move; the tidy-looking answer confirms the feeling.',
      breaks: '½ = 0.5 and ⅓ ≈ 0.333, both positive, so the sum must exceed 0.5. Yet ⅖ = 0.4, smaller than 0.5: adding two positive numbers has made the total shrink. The correct sum is 5/6 ≈ 0.833, which is 0.833 to 3 significant figures when a decimal is asked for.',
      fix: 'One line: **the denominator says how big each piece is — pieces of different size cannot be counted together, so find a common denominator first**. Self-check: the sum of two positive fractions must be bigger than either one; if it is smaller, the denominators went wrong.'
    },
    self: { ask: 'A teacher will ask: multiplying fractions works numerator times numerator and denominator times denominator, so why can adding not work the same way?', answer: 'Multiplication asks for a part of a part: ⅓ of ½ means cutting ½ into three and taking one piece, so the count of pieces is multiplied — denominators multiply to record how many pieces the whole was cut into, numerators multiply to record how many are taken. Addition asks you to pool two piles, and to pool them every piece must be the same size; otherwise 3 half-pieces and 2 third-pieces cannot be counted as "5 somethings". You may only count numerators once the pieces match, and a common denominator is exactly what makes them match.' }
  }
},

/* ==================== 第 6 章 · 解方程与公式变形 ==================== */
6: {
  mis: {
    title: '解 x/2 + 3 = 5 时，两边乘 2 只乘了带分数的那一项',
    think: '「有个除以 2，清掉它最简单：两边都乘 2，那就 x + 3 = 10，x = 7。」',
    why: '目标很明确——把讨厌的分母消掉；眼睛扫过去，分母只挂在 x 身上，于是「两边同乘 2」被执行成「给带分数的那一项乘 2」。动作（两边同乘）是对的，错的是乘的范围。',
    breaks: '代回原式：7/2 + 3 = 3.5 + 3 = 6.5，不等于 5，差 1.5。而 x = 4 时 4/2 + 3 = 5 正好成立。漏乘让 3 被放大成 6，多出来的 3 除以 2 恰好就是那 1.5 的偏差。',
    fix: '一句话：**两边乘的是整个左边和整个右边，不是某一项**。自检动作：乘完立刻把左边整体括起来读一遍——2 × (x/2 + 3)，确认括号里每一项都被乘到。'
  },
  self: { ask: '老师会问：为什么「两边同乘一个数」不算改变方程，而「两边加不同的数」就把方程毁了？', answer: '方程是一架天平，解是让两边真正相等的那些 x。对两边施加同一个运算，等号仍然成立，原来的解还是解，这叫同解变形。加不同的数会让本来相等的一对值不再相等，等式当场失效。但同乘也有边界：两边同乘 0 会把任何方程变成 0 = 0，凭空多出无穷多解；同乘一个含 x 的式子可能引入使分母为 0 的假解，所以分式方程解完必须回代检验。' },
  en: {
    mis: {
      title: 'Solving x/2 + 3 = 5 by multiplying only the fractional term by 2',
      think: 'There is a divide by 2, so the quick fix is to multiply both sides by 2: that leaves x + 3 = 10, so x = 7.',
      why: 'The aim is clear — get rid of the awkward denominator — and the denominator is attached only to the x, so "multiply both sides by 2" gets carried out as "multiply the fraction by 2". The operation is right; the stretch of the equation it is applied to is not.',
      breaks: 'Check x = 7: 7/2 + 3 = 3.5 + 3 = 6.5, not 5, an error of 1.5. The true solution is x = 4, since 4/2 + 3 = 5. The forgotten 3 was doubled to 6 instead of staying 3, and that extra 3, halved, is exactly the 1.5.',
      fix: 'One line: **multiply the whole left-hand side and the whole right-hand side, not one term**. Self-check: after multiplying, put brackets round the whole side — 2 × (x/2 + 3) — so you can see every term inside being multiplied.'
    },
    self: { ask: 'A teacher will ask: why does multiplying both sides by the same number leave the equation intact, while adding different numbers to the two sides destroys it?', answer: 'An equation is a balance, and its solutions are the values of x that really make the two sides equal. Apply the same operation to both sides and equality survives, so every old solution is still a solution. Add different numbers and a pair of values that were equal stops being equal, so the equation is broken outright. Multiplying has limits too: multiplying both sides by 0 turns anything into 0 = 0 and invents infinitely many solutions, and multiplying by an expression containing x can introduce values that make a denominator zero — which is why fractional equations must be checked by substitution.' }
  }
},

/* ==================== 第 7 章 · 周长、面积与体积 ==================== */
7: {
  mis: {
    title: '图形放大 2 倍，面积也放大 2 倍',
    think: '「放大 2 倍就是把每条边都乘 2，那面积当然也是原来的 2 倍，6 变成 12。」',
    why: '长度是最好数的那个量：边长、半径、高都乘 2，看起来「整个图都乘了 2」，面积只是图的一个属性，就被当成长度的同倍复制；而且缩放时形状不变，直觉上「什么都没变，只是大了点」。',
    breaks: '一个 2 cm × 3 cm 的长方形，面积 6 cm²。边长都乘 2 后是 4 cm × 6 cm，面积 24 cm²，是 4 倍而不是 2 倍。切开数更清楚：原图能铺 6 个 1 cm² 小方格，放大后横 4 个、竖 6 个，共 24 个。',
    fix: '一句话：**长度乘 k，面积乘 k²，体积乘 k³**。自检动作：拿最简单的正方形验一遍——边长 2 的面积 4，边长 4 的面积 16，看到 4 倍就记住这条不是线性的。'
  },
  self: { ask: '老师会问：扇形面积为什么可以写成 ½ × 弧长 × 半径，它跟三角形到底什么关系？', answer: '把扇形沿半径切成很细的许多小瓣，每一瓣都近似一个瘦三角形：高就是半径 r，底是一小段弧。把这些底首尾接起来，总长就是整条弧长 l，于是总面积 ≈ ½ × l × r；切得越细近似越好，取极限就是精确的 ½lr。这也顺便解释了整圆面积：圆就是弧长为整周长的那个扇形，½ × 2πr × r = πr²。扇形公式是圆面积公式的一般版本，不是另一条要背的新公式。' },
  en: {
    mis: {
      title: 'Enlarging a shape by a factor of 2 doubles its area',
      think: 'A scale factor of 2 doubles every length, so the area doubles too: 6 becomes 12.',
      why: 'Length is the quantity you can actually count — sides, radii and heights all double — so the figure feels "multiplied by 2", and area is treated as one more length-like attribute copied at the same rate. The shape stays similar, which makes it feel as if nothing changed except size.',
      breaks: 'A 2 cm by 3 cm rectangle has area 6 cm². Doubling every side gives 4 cm by 6 cm, area 24 cm² — four times as much, not twice. Count the squares: the original holds 6 unit squares, the enlargement holds 4 across and 6 down, so 24 of them.',
      fix: 'One line: **lengths scale by k, areas by k², volumes by k³ — which is why the trapezium formula ½(a + b)h multiplies two lengths**. Self-check: test it on a square — side 2 gives area 4, side 4 gives area 16 — and remember the rule is not linear.'
    },
    self: { ask: 'A teacher will ask: why is the area of a sector ½ × arc length × radius, and what has that to do with a triangle?', answer: 'Slice the sector into many thin slivers along the radii. Each sliver is nearly a thin triangle with height r and base a tiny piece of arc. Lining up all those bases gives the whole arc l, so the total area is about ½ × l × r, and the approximation becomes exact as the slivers thin out. That also explains the circle: a full circle is the sector whose arc is the whole circumference, so ½ × 2πr × r = πr². The sector formula is the general case of the circle formula.' }
  }
},

/* ==================== 第 8 章 · 概率入门 ==================== */
8: {
  mis: {
    title: '两枚骰子，和是 7 与和是 12 一样容易——都是 11 种和之一',
    think: '「两枚骰子的和从 2 到 12，一共 11 种，每种机会当然一样，都是 1/11。」',
    why: '这个想法建立在「等可能」上，而等可能在很多地方都对：一枚骰子六个面确实各占 1/6，抽一张牌每张确实一样。于是「列出结果、数一数、逐个等分」成了默认动作，没人去问这些结果本身是不是等可能。',
    breaks: '把 36 种组合列全：和为 12 只有 (6,6) 一种，概率 1/36；和为 7 有 (1,6)(2,5)(3,4)(4,3)(5,2)(6,1) 六种，概率 6/36 = 1/6，差 6 倍。若真是 1/11，掷 36 次该出现约 3.3 次 12 点，而期望值只有 1 次。',
    fix: '一句话：**概率的分母是「等可能的样本」，不是「可能的结果种类」**。自检动作：把组合画成表格一格不漏地数总数——两枚骰子必须是 36 格，绝不是 11 格。'
  },
  self: { ask: '老师会问：为什么互斥事件的概率可以直接相加，而独立事件却要相乘？', answer: '相加和相乘回答的是两个不同的问题。互斥是说「这两件事不可能同时发生」，问「发生 A 或 B 的机会」时，把两堆互不重叠的情况并成一堆，个数相加、分母不变，所以 P(A 或 B) = P(A) + P(B)；一旦有重叠，就得减掉被数了两遍的交集。独立是说「知道 A 发生不改变 B 的机会」，问「A 和 B 都发生」时，是把 A 的每种情况再配上 B 的每种情况，情况数在乘，所以概率相乘。用加还是用乘，看的是「或」还是「都」，以及两件事有没有重叠或互相影响。' },
  en: {
    mis: {
      title: 'With two dice, a total of 7 and a total of 12 feel equally likely — eleven totals, one eleventh each',
      think: 'The totals run from 2 to 12, that is eleven of them, so each must come up once in eleven times.',
      why: 'The reasoning rests on equally likely outcomes, and equally likely is right in many places: one die really does give each face 1/6, one card really is as likely as another. So "list the outcomes, count them, divide" becomes the default, and nobody asks whether the listed outcomes are equally likely.',
      breaks: 'List the 36 pairs. A total of 12 happens only as (6, 6), probability 1/36; a total of 7 happens as (1,6)(2,5)(3,4)(4,3)(5,2)(6,1), six ways, probability 6/36 = 1/6 — six times as likely. If 1/11 were right, 36 throws would give about 3.3 twelves when the expected count is exactly 1.',
      fix: 'One line: **the denominator counts equally likely outcomes, not the number of different answers**. Self-check: draw the full table of pairs and count every cell — two dice give 36 cells, never 11.'
    },
    self: { ask: 'A teacher will ask: why may the probabilities of mutually exclusive events be added, while independent events must be multiplied?', answer: 'They answer different questions. Mutually exclusive means the two events cannot both happen, so "A or B" pools two non-overlapping piles of outcomes: counts add, the denominator is unchanged, and P(A or B) = P(A) + P(B), with the overlap subtracted once when it is not empty. Independence means knowing A happened does not change the chance of B, so "A and B" pairs every outcome of A with every outcome of B: the counts multiply, and so do the probabilities. Choose between + and × by asking whether the question says "or" or "both", and whether the events overlap or influence each other.' }
  }
},

/* ==================== 第 9 章 · 数列与集合 ==================== */
9: {
  mis: {
    title: 'n(A ∪ B) = n(A) + n(B)：把重叠的部分数了两遍',
    think: '「A 有 5 个，B 有 3 个，并集就是把两堆倒在一起，5 + 3 = 8 个，这还用想。」',
    why: '把两堆东西倒在一起确实就是相加，这是从小搬东西的经验；而并集符号 ∪ 看起来就像两个圈合成一个更大的圈，圈变大、个数变多，加法是最顺手的算法。',
    breaks: '取 1 到 10 的数：A = 偶数 {2,4,6,8,10} 共 5 个，B = 3 的倍数 {3,6,9} 共 3 个。并集实际是 {2,3,4,6,8,9,10}，只有 7 个。少掉的那个是 6，它同时在两边，被数了两次。若两集合完全重合，5 + 5 = 10 而并集只有 5 个，错得更露骨。',
    fix: '一句话：**加完要减一次交集**，n(A ∪ B) = n(A) + n(B) − n(A ∩ B)。自检动作：把并集的元素真列出来一个个数，与加出来的数对一下，差额应当正好等于交集的个数。'
  },
  self: { ask: '老师会问：等差数列通项是 a + (n − 1)d，为什么是 n − 1 而不是 n？', answer: 'd 是「走一步增加多少」。从第一项走到第二项走 1 步，走到第三项走 2 步，走到第 n 项一共走 n − 1 步。首项 a 是出发点，本身不算一步，所以加的是已经走过的步数。检验最省事：把 n = 1 代进去，a + 0 × d = a，正好还原成首项；若写成 a + nd，n = 1 就得到 a + d，那是第二项。任何通项都该在 n = 1 时变回首项，这是最快的自检。' },
  en: {
    mis: {
      title: 'n(A ∪ B) = n(A) + n(B) — counting the overlap twice',
      think: 'A has 5 members and B has 3, so the union is the two piles tipped together: 5 + 3 = 8.',
      why: 'Tipping two piles together really does add them, which is a lifetime of experience; and the ∪ symbol looks like two circles merging into one bigger circle, so a bigger circle with more members makes adding the first tool to hand.',
      breaks: 'Take the numbers 1 to 10. A = even numbers {2,4,6,8,10}, five members; B = multiples of 3 {3,6,9}, three members. The union is {2,3,4,6,8,9,10} — seven members, not eight. The missing one is 6, which sits in both sets and was counted twice. If the sets were identical, 5 + 5 = 10 against a union of 5 shows the error even more plainly.',
      fix: 'One line: **add, then subtract the intersection once**: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Self-check: list the union and count it by hand; the gap from your total should equal the size of the overlap.'
    },
    self: { ask: 'A teacher will ask: the nth term of an arithmetic sequence is a + (n − 1)d — why n − 1 rather than n?', answer: 'd is the gain per step. Going from the 1st term to the 2nd is one step, to the 3rd is two steps, so reaching the nth term takes n − 1 steps. The first term a is the starting point and is not itself a step, so you add only the steps already taken. Test it at n = 1: a + 0 × d = a, the first term, exactly as it must be; with a + nd you would get a + d, the second term. Any nth-term formula has to collapse back to the first term at n = 1, which is the quickest check there is.' }
  }
},

/* ==================== 第 10 章 · 直线与二次方程 ==================== */
10: {
  mis: {
    title: 'y = (x − 3)² + 4 的顶点读成 (−3, 4)：括号里是减号就往左移',
    think: '「配方形式里括号写的是 (x − 3)，减号说明往左移 3 格，所以顶点在 (−3, 4)。」',
    why: '平移口诀「括号里左加右减」确实在课上反复念，一看到减号就自动对成「左移」。可这条口诀讲的是「把 x 换成 x − 3」这个动作，而顶点坐标是「让括号等于零的那个 x」，两件事被压成了一句口号。',
    breaks: '代 x = 3：(3 − 3)² + 4 = 4，这是整条曲线的最小值（平方不会为负）。再代 x = 2 与 x = 4：(−1)² + 4 = 5、(1)² + 4 = 5，关于 x = 3 左右对称。若顶点真在 x = −3，代进去得 (−6)² + 4 = 40，那是曲线上很高的一个点，不可能是顶点。',
    fix: '一句话：**令括号内等于零解出的 x 才是顶点横坐标**。自检动作：求出顶点后在它左右各代一个等距的 x，看两个 y 是否相等——相等才说明对称轴找对了。'
  },
  self: { ask: '老师会问：√9 只写 3，解 x² = 9 却要写 x = ±3，同样是开方，凭什么一个给一个值、一个给两个？', answer: '√ 是一个被定义成「只输出非负数」的符号，它问的是「9 的算术平方根是多少」，答案唯一，就是 3。而 x² = 9 问的是「哪些数的平方等于 9」，这是一道关于 x 的方程，答案是一个集合：3 和 −3 的平方都是 9，两个都满足，漏掉 −3 就丢了一个解。区别在于一个是按定义求值、一个是穷尽所有满足条件的数。几何上也对得上：抛物线 y = x² 与水平线 y = 9 交于左右两点。' },
  en: {
    mis: {
      title: 'Reading the vertex of y = (x − 3)² + 4 as (−3, 4)',
      think: 'The brackets say (x − 3), and a minus inside the brackets shifts the graph left by 3, so the vertex is at (−3, 4).',
      why: 'The shift rule "inside the brackets, plus goes left, minus goes right" is genuinely taught and chanted, and a minus sign triggers its reverse automatically. The trouble is that the rule describes replacing x by x − 3, while the vertex is the x that makes the bracket zero — two statements collapsed into one slogan.',
      breaks: 'Put x = 3: (3 − 3)² + 4 = 4, the smallest value on the curve, since a square is never negative. Put x = 2 and x = 4: (−1)² + 4 = 5 and (1)² + 4 = 5, symmetric about x = 3. If the vertex really were at x = −3, that value would give (−6)² + 4 = 40 — a high point, plainly not a minimum.',
      fix: 'One line: **set the bracket equal to zero and solve — that x is the vertex**. Self-check: substitute one x either side of your vertex at equal distances and confirm the two y-values match; equal values mean the line of symmetry is right.'
    },
    self: { ask: 'A teacher will ask: √9 is just 3, yet solving x² = 9 needs x = ±3 — the same square root, so why one value in one case and two in the other?', answer: 'The √ symbol is defined to output the non-negative root only: it asks "what is the arithmetic square root of 9", and that answer is unique, 3. The equation x² = 9 asks a different question — "which numbers have square 9" — and its answer is a set: both 3 and −3 square to 9, so dropping −3 loses a solution. One is evaluating a symbol by definition, the other is exhausting every number that satisfies a condition. Geometrically too: the parabola y = x² meets the line y = 9 at two points, one on each side.' }
  }
},

/* ==================== 第 11 章 · 勾股定理与相似图形 ==================== */
11: {
  mis: {
    title: '相似比 1 : 2，面积比也当成 1 : 2',
    think: '「两个三角形相似，边长比是 1 : 2，那面积比当然也是 1 : 2，反正什么都按同一个比例放大。」',
    why: '相似的定义就是「形状一样、大小不同」，所有对应长度确实按同一个比变化，于是这个比被当成整幅图的一个属性，用在哪个量上都一样；加上前面做的比例题（配方、按比分配）都是一路乘同一个比，惯性很难刹车。',
    breaks: '取两个正方形，边长 2 与 4：面积 4 与 16，比是 1 : 4，不是 1 : 2。换成 3-4-5 直角三角形，放大 2 倍得 6-8-10：面积 ½ × 3 × 4 = 6 与 ½ × 6 × 8 = 24，比还是 1 : 4。体积更狠：边长比 1 : 2 的两个正方体，体积 1 与 8。',
    fix: '一句话：**长度比 k，面积比 k²，体积比 k³**。自检动作：先把两个正方形（或两个正方体）的实际数字算出来，在最简单的图形上验一遍这个比，再套到复杂图形上。'
  },
  self: { ask: '老师会问：勾股定理为什么一定是 a² + b² = c²，而 c 必须是斜边？把最长边和一条直角边对调会怎样？', answer: '定理说的是「以两条直角边为边的正方形面积之和，等于以斜边为边的正方形面积」。面积这个说法决定了三条边里只能挑出唯一的那一对相加：直角边是夹住直角的两条，斜边是正对直角的那条，也是最长的一条。如果把斜边和一条直角边相加，等式两边就变成「一个大正方形加一个小正方形」对「另一个小正方形」，面积根本对不上——拿 3、4、5 试：9 + 16 = 25 成立，9 + 25 = 34 不成立。所以要判断谁当 c，先找直角，直角对面那条就是 c，它必然最长。' },
  en: {
    mis: {
      title: 'A length ratio of 1 : 2 treated as an area ratio of 1 : 2',
      think: 'The triangles are similar with sides in the ratio 1 : 2, so the areas must be in the ratio 1 : 2 as well — everything scales by the same factor.',
      why: 'Similar means same shape, different size, and every corresponding length really does change by the same ratio, so the ratio feels like a property of the whole figure that carries over to any quantity; and ratio work met so far, recipes and sharing included, does multiply straight through.',
      breaks: 'Two squares of side 2 and 4 have areas 4 and 16 — a ratio of 1 : 4, not 1 : 2. A 3-4-5 triangle enlarged by 2 gives 6-8-10: areas ½ × 3 × 4 = 6 and ½ × 6 × 8 = 24, again 1 : 4. Volumes are worse still: cubes of side 1 and 2 have volumes 1 and 8.',
      fix: 'One line: **length ratio k, area ratio k², volume ratio k³**. Self-check: work out the actual numbers for two squares or two cubes, confirm the ratio on the simplest shape available, and only then apply it to the harder figure.'
    },
    self: { ask: 'A teacher will ask: why must Pythagoras read a² + b² = c², with c the hypotenuse — what goes wrong if the longest side and a shorter side swap places?', answer: 'The theorem says the area of the square on one leg plus the area of the square on the other leg equals the area of the square on the hypotenuse. That wording fixes which pair may be added: the legs enclose the right angle, and the hypotenuse faces it and is the longest side. Add the hypotenuse to a leg and the two sides of the equation measure "one large square plus one small square" against "another small square" — the areas cannot match. Try 3, 4, 5: 9 + 16 = 25 holds, 9 + 25 = 34 does not. So decide which side is c by finding the right angle first; the side facing it is c, and it must be the longest.' }
  }
},

/* ==================== 第 12 章 · 平均数与离散程度 ==================== */
12: {
  mis: {
    title: '两个班平均分都是 80，就认定两个班水平一样',
    think: '「A 班平均 80，B 班也平均 80，那这两个班差不多，成绩分布肯定也差不多。」',
    why: '平均数是最常被要求「用一个数代表全班」的量，它也确实把所有信息压成了一个数，写起来、比出来都方便；「代表值相同」这句话在语言上听着就像「水平相同」，很容易顺着滑过去。',
    breaks: 'A 班：78, 79, 80, 81, 82，平均 80，极差 4。B 班：40, 60, 80, 100, 120，平均同样是 80，极差 80。B 班有人只考 40、有人考 120，教法完全不能照 A 班来。再看中位数：两班都是 80——三个代表值全一样，可差别一眼就看得见。',
    fix: '一句话：**报平均数必须同时报一个离散量（极差、四分位距或标准差）**。自检动作：算完平均数马上问「最差的离它多远、最好的离它多远」，把这两个差写下来，再下结论。'
  },
  self: { ask: '老师会问：标准差为什么要把偏差平方、求和、再开方，而不直接算「每个数与平均数的差的平均」？', answer: '因为那些带符号的偏差加起来永远是 0——平均数正是让正负偏差互相抵消的那个位置，所以「偏差的平均」对任何数据都等于 0，一点信息都不带。平方干两件事：一是让负号消失，只管「离多远」不问方向；二是放大远处的偏差，一个离平均 20 的点比两个离平均 10 的点更受惩罚，这正是「离散」该捕捉的东西。但平方把单位也平方了（cm 变成 cm²），最后必须开方，把单位还原成原来的量，这个数才能和原始数据直接比较。' },
  en: {
    mis: {
      title: 'Two classes both averaging 80, so both classes are the same',
      think: 'Class A averages 80 and class B averages 80, so they are about level and their marks must be spread out about the same.',
      why: 'The mean is the value most often demanded as "one number to stand for the class", and it really does compress everything into a single figure, which makes it convenient; "same representative value" then slides into "same level" without anyone noticing the step.',
      breaks: 'Class A: 78, 79, 80, 81, 82 — mean 80, range 4. Class B: 40, 60, 80, 100, 120 — mean also 80, range 80. Someone in B scored 40 and someone scored 120; you cannot teach B the way you teach A. The median is 80 for both, so all three averages agree while the two classes are visibly nothing alike.',
      fix: 'One line: **never quote a mean without a measure of spread — range, interquartile range or standard deviation**. Self-check: once you have the mean, ask how far the lowest and the highest value sit from it, write both distances down, and only then draw a conclusion.'
    },
    self: { ask: 'A teacher will ask: why does standard deviation square the deviations, add them and then take a square root, instead of simply averaging the distances from the mean?', answer: 'Because the signed deviations always add to zero — the mean is exactly the point where positive and negative deviations cancel — so their average is 0 for every data set and carries no information at all. Squaring does two jobs: it removes the signs, so you measure distance from the mean without caring about direction, and it punishes far-away values harder, so one point 20 away counts for more than two points 10 away, which is what spread should mean. Squaring also squares the units, so the final square root brings the measure back into the original units and makes it comparable with the data themselves.' }
  }
}
});
