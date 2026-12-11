/* ============================================================
   lessons-deep-math.js — 数学章末自测（自动生成，勿手改）
   ------------------------------------------------------------
   生成器：tools/gen-deep-math.py
   每章一块 checkpoint：一问一答，答案写「错在哪」。中英各一份。
   ============================================================ */
window.LESSONS_EXTRA = window.LESSONS_EXTRA || {};
window.LESSONS_EXTRA.math = window.LESSONS_EXTRA.math || {};
(function () {
  var ZH = {
  "1": [
    {
      "t": "checkpoint",
      "q": "0.1010010001…（每两个 1 之间多一个 0）是有理数吗？",
      "a": "不是。它是无限不循环小数，属于无理数。判据只有一条：能不能写成分数 p/q。能写成分数才是有限或循环小数。"
    }
  ],
  "2": [
    {
      "t": "checkpoint",
      "q": "化简 2(3x − 4) − 3(x − 5)。",
      "a": "6x − 8 − 3x + 15 = 3x + 7。最容易错在第二个括号：负号要乘进去，−3 × (−5) = +15。"
    }
  ],
  "3": [
    {
      "t": "checkpoint",
      "q": "一个 n 边形的内角和是多少？正十二边形每个内角多少度？",
      "a": "内角和 (n − 2) × 180°；十二边形得 1800°，每个内角 150°。判断用「从一个顶点能画 n − 3 条对角线，分出 n − 2 个三角形」。"
    }
  ],
  "4": [
    {
      "t": "checkpoint",
      "q": "两组数据组距相同，画直方图时纵轴该放频数还是频数密度？",
      "a": "组距相同时放频数即可，比较高低就是比较多少。只有组距不等时才必须换成频数密度，否则高柱子会误导。"
    }
  ],
  "5": [
    {
      "t": "checkpoint",
      "q": "把 0.00042 写成标准形式，并说明有效数字有几位。",
      "a": "4.2 × 10⁻⁴，两位有效数字。数负指数时数一遍小数点右移几位，别数成 −5。"
    }
  ],
  "6": [
    {
      "t": "checkpoint",
      "q": "解方程 3(x − 2) = 5x + 4。",
      "a": "3x − 6 = 5x + 4 → −10 = 2x → x = −5。代回检验：3(−7) = −21，5(−5) + 4 = −21，成立。"
    }
  ],
  "7": [
    {
      "t": "checkpoint",
      "q": "半径 3 cm 的球，体积与表面积各是多少？",
      "a": "V = 4/3 πr³ = 36π ≈ 113 cm³；S = 4πr² = 36π ≈ 113 cm²。两个数碰巧相等，是因为 r = 3；别因此把公式记混。"
    }
  ],
  "8": [
    {
      "t": "checkpoint",
      "q": "抛两枚公平硬币，「至少一枚正面」的概率是多少？",
      "a": "3/4。四种等可能结果里只有「正反、反正、正正」满足。1 − P(两枚都是反面) = 1 − 1/4 更快。"
    }
  ],
  "9": [
    {
      "t": "checkpoint",
      "q": "等差数列首项 7、公差 −3，第 20 项是多少？前 20 项和是多少？",
      "a": "a₂₀ = 7 + 19 × (−3) = −50；S₂₀ = 20/2 × (7 + (−50)) = −430。用 n − 1 而不是 n 是最常见的错。"
    }
  ],
  "10": [
    {
      "t": "checkpoint",
      "q": "y = x² − 4x + 3 的顶点坐标与对称轴。",
      "a": "配方得 (x − 2)² − 1，顶点 (2, −1)，对称轴 x = 2。也可以用 x = −b/2a = 2 先求横坐标。"
    }
  ],
  "11": [
    {
      "t": "checkpoint",
      "q": "边长 3、4、5 的三角形按比例放大 2.5 倍，新三角形的斜边与面积各是多少？",
      "a": "边长变为 7.5、10、12.5，斜边 12.5；面积按 2.5² = 6.25 倍放大，原面积 6，新面积 37.5。面积不是乘 2.5，这是高频失分点。"
    }
  ],
  "12": [
    {
      "t": "checkpoint",
      "q": "一组数据的平均数不变，再加入一个恰好等于平均数的数，标准差会怎样？",
      "a": "变小。新值与均值距离为零，把整体离散程度拉低了。若加入一个远离均值的值，标准差才会变大。"
    }
  ],
  "13": [
    {
      "t": "checkpoint",
      "q": "1 m² 等于多少 cm²？1 L 等于多少 cm³？",
      "a": "1 m² = 10 000 cm²（100 × 100）；1 L = 1000 cm³。面积要平方换算、体积要立方换算，漏平方是常见错。"
    }
  ],
  "14": [
    {
      "t": "checkpoint",
      "q": "解不等式 −2x < 6。",
      "a": "x > −3。两边同除以负数，不等号必须翻转——这条比解方程多一步，漏了就整题错。"
    }
  ],
  "15": [
    {
      "t": "checkpoint",
      "q": "比例尺 1 : 25 000，图上 4 cm 代表实际多少公里？",
      "a": "4 × 25 000 = 100 000 cm = 1 km。先把 cm 换成 km（除以 100 000），别停在厘米。"
    }
  ],
  "16": [
    {
      "t": "checkpoint",
      "q": "散点图的相关系数 r = −0.9 说明什么？",
      "a": "强负相关：x 增大时 y 明显下降，点贴近一条下降的直线。−0.9 的「强」看绝对值，负号只表示方向。"
    }
  ],
  "17": [
    {
      "t": "checkpoint",
      "q": "年利率 5%、按年复利，两年后本息是原来的多少倍？",
      "a": "1.05² = 1.1025 倍，即增长 10.25%。单利用 1.10，两者差 0.25 个百分点——存款题常考这个差。"
    }
  ],
  "18": [
    {
      "t": "checkpoint",
      "q": "在 x > 0 的范围内，y = 2^x 与 y = x² 有几个交点？",
      "a": "两个：x = 2 与 x = 4（16 = 16）。x 再大时指数函数反超。画图比较，别只代一个点就下结论。"
    }
  ],
  "19": [
    {
      "t": "checkpoint",
      "q": "正方形、长方形（非正方形）、正三角形各有几条对称轴？",
      "a": "正方形 4 条、长方形 2 条、正三角形 3 条。对称轴数 = 折叠后完全重合的折线数，不是「看起来对称」的条数。"
    }
  ],
  "20": [
    {
      "t": "checkpoint",
      "q": "累积频率图中，中位数怎么读？四分位距怎么读？",
      "a": "在累积频率 50% 处对应的横轴值；四分位距 = 75% 处减 25% 处的值。读的是横轴，不是纵轴。"
    }
  ],
  "21": [
    {
      "t": "checkpoint",
      "q": "把 40 按 3 : 5 分成两份，各是多少？",
      "a": "15 与 25。先算总份数 8，每份 5，再分别乘 3 与 5。直接把 40 乘 3/5 是常见错。"
    }
  ],
  "22": [
    {
      "t": "checkpoint",
      "q": "f(x) = 2x + 1，求 f⁻¹(7)。",
      "a": "3。先令 2x + 1 = 7 解 x = 3；或先求 f⁻¹(x) = (x − 1)/2 再代入。注意 f⁻¹(7) 不是 1/f(7)。"
    }
  ],
  "23": [
    {
      "t": "checkpoint",
      "q": "向量 (3, 4) 的模是多少？与它同向的单位向量呢？",
      "a": "模 5，(0.6, 0.8)。单位向量 = 原向量除以模，方向不变、长度变 1。"
    }
  ],
  "24": [
    {
      "t": "checkpoint",
      "q": "P(A) = 0.5、P(B) = 0.4、P(A ∩ B) = 0.2，求 P(A ∪ B)。",
      "a": "0.7。用加法公式 P(A) + P(B) − P(A ∩ B)，不减交集就会把重叠部分算两次。"
    }
  ]
};
  var EN = {
  "1": [
    {
      "t": "checkpoint",
      "q": "Is 0.1010010001… (one more zero each time) rational?",
      "a": "No. It is a non-recurring infinite decimal, hence irrational. The only test is whether it can be written as p/q; a fraction always gives a terminating or recurring decimal."
    }
  ],
  "2": [
    {
      "t": "checkpoint",
      "q": "Simplify 2(3x − 4) − 3(x − 5).",
      "a": "6x − 8 − 3x + 15 = 3x + 7. The usual slip is the second bracket: the minus multiplies through, so −3 × (−5) = +15."
    }
  ],
  "3": [
    {
      "t": "checkpoint",
      "q": "What is the interior angle sum of an n-sided polygon, and each angle of a regular 12-gon?",
      "a": "(n − 2) × 180°, so 1800° for twelve sides and 150° each. The reason: n − 3 diagonals from one vertex cut it into n − 2 triangles."
    }
  ],
  "4": [
    {
      "t": "checkpoint",
      "q": "With equal class widths, should a histogram's vertical axis be frequency or frequency density?",
      "a": "Frequency is fine when widths are equal, since heights then compare counts directly. Frequency density is required only for unequal widths, otherwise tall bars mislead."
    }
  ],
  "5": [
    {
      "t": "checkpoint",
      "q": "Write 0.00042 in standard form and state its significant figures.",
      "a": "4.2 × 10⁻⁴, two significant figures. Count how many places the point moves — a common slip is writing −5."
    }
  ],
  "6": [
    {
      "t": "checkpoint",
      "q": "Solve 3(x − 2) = 5x + 4.",
      "a": "3x − 6 = 5x + 4 gives −10 = 2x, so x = −5. Check: 3(−7) = −21 and 5(−5) + 4 = −21, consistent."
    }
  ],
  "7": [
    {
      "t": "checkpoint",
      "q": "A sphere of radius 3 cm: find its volume and surface area.",
      "a": "V = 4/3 πr³ = 36π ≈ 113 cm³; S = 4πr² = 36π ≈ 113 cm². They coincide only because r = 3 — do not let that blur the two formulas."
    }
  ],
  "8": [
    {
      "t": "checkpoint",
      "q": "Two fair coins are tossed. What is P(at least one head)?",
      "a": "3/4: of four equally likely outcomes only TT fails. Faster: 1 − P(two tails) = 1 − 1/4."
    }
  ],
  "9": [
    {
      "t": "checkpoint",
      "q": "An arithmetic sequence starts at 7 with common difference −3. Find the 20th term and the sum of 20 terms.",
      "a": "a₂₀ = 7 + 19 × (−3) = −50; S₂₀ = 20/2 × (7 − 50) = −430. Using n instead of n − 1 is the classic slip."
    }
  ],
  "10": [
    {
      "t": "checkpoint",
      "q": "For y = x² − 4x + 3, find the vertex and the axis of symmetry.",
      "a": "Completing the square: (x − 2)² − 1, so the vertex is (2, −1) and the axis is x = 2. Alternatively x = −b/2a = 2 first."
    }
  ],
  "11": [
    {
      "t": "checkpoint",
      "q": "A 3-4-5 triangle is enlarged by scale factor 2.5. Find the new hypotenuse and area.",
      "a": "Sides become 7.5, 10, 12.5, so the hypotenuse is 12.5. Area scales by 2.5² = 6.25: from 6 to 37.5. Area does not scale by 2.5 — a frequent lost mark."
    }
  ],
  "12": [
    {
      "t": "checkpoint",
      "q": "A data set keeps the same mean when one more value equal to the mean is added. What happens to the standard deviation?",
      "a": "It decreases: a value at zero distance from the mean pulls the spread down. Only a value far from the mean would raise it."
    }
  ],
  "13": [
    {
      "t": "checkpoint",
      "q": "How many cm² in 1 m², and how many cm³ in 1 L?",
      "a": "1 m² = 10 000 cm² (100 × 100); 1 L = 1000 cm³. Area converts by the square and volume by the cube — forgetting to square is the usual error."
    }
  ],
  "14": [
    {
      "t": "checkpoint",
      "q": "Solve −2x < 6.",
      "a": "x > −3. Dividing by a negative flips the inequality; that extra step is where marks are lost."
    }
  ],
  "15": [
    {
      "t": "checkpoint",
      "q": "On a 1 : 25 000 map, what real distance does 4 cm represent?",
      "a": "4 × 25 000 = 100 000 cm = 1 km. Convert centimetres to kilometres (divide by 100 000) rather than stopping at cm."
    }
  ],
  "16": [
    {
      "t": "checkpoint",
      "q": "A scatter diagram has r = −0.9. What does that tell you?",
      "a": "A strong negative correlation: as x rises y clearly falls, and the points hug a downward line. Strength is |r|; the minus sign only gives direction."
    }
  ],
  "17": [
    {
      "t": "checkpoint",
      "q": "At 5% per year compounded annually, by what factor does the amount grow in two years?",
      "a": "1.05² = 1.1025, a 10.25% increase. Simple interest would give 1.10; the 0.25-point gap is what these questions test."
    }
  ],
  "18": [
    {
      "t": "checkpoint",
      "q": "For x > 0, how many intersections do y = 2^x and y = x² have?",
      "a": "Two: x = 2 and x = 4 (both 16). Beyond that the exponential overtakes. Sketch both — one substituted point is not enough."
    }
  ],
  "19": [
    {
      "t": "checkpoint",
      "q": "How many lines of symmetry do a square, a non-square rectangle and an equilateral triangle have?",
      "a": "Square 4, rectangle 2, equilateral triangle 3. Count the folds that make the shape coincide with itself, not lines that merely look balanced."
    }
  ],
  "20": [
    {
      "t": "checkpoint",
      "q": "How do you read the median and interquartile range from a cumulative frequency graph?",
      "a": "The median is the value where cumulative frequency reaches 50%; the IQR is the 75% value minus the 25% value. Read across to the horizontal axis."
    }
  ],
  "21": [
    {
      "t": "checkpoint",
      "q": "Split 40 in the ratio 3 : 5.",
      "a": "15 and 25: eight parts in total, each worth 5, then 3 and 5 parts. Multiplying 40 by 3/5 is the usual error."
    }
  ],
  "22": [
    {
      "t": "checkpoint",
      "q": "For f(x) = 2x + 1, find f⁻¹(7).",
      "a": "3: solve 2x + 1 = 7, or first find f⁻¹(x) = (x − 1)/2. Note f⁻¹(7) is not 1/f(7)."
    }
  ],
  "23": [
    {
      "t": "checkpoint",
      "q": "Find the magnitude of the vector (3, 4) and the unit vector in the same direction.",
      "a": "Magnitude 5, unit vector (0.6, 0.8): divide by the magnitude — direction kept, length one."
    }
  ],
  "24": [
    {
      "t": "checkpoint",
      "q": "Given P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2, find P(A ∪ B).",
      "a": "0.7 from P(A) + P(B) − P(A ∩ B); without subtracting the intersection the overlap is counted twice."
    }
  ]
};
  Object.keys(ZH).forEach(function (no) {
    var slot = window.LESSONS_EXTRA.math[no] || (window.LESSONS_EXTRA.math[no] = { blocks: [] });
    slot.blocks = (slot.blocks || []).concat(ZH[no]);
    slot.en = slot.en || { blocks: [] };
    slot.en.blocks = (slot.en.blocks || []).concat(EN[no]);
  });
})();
