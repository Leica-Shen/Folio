/* ============================================================
   teach/math-2.js — 数学 · 第 13–24 章「教学层」数据
   ------------------------------------------------------------
   结构对齐 docs/TEACHING.md 第 5 条（误区诊断四段式）与第 4 条（自我解释）：
     mis  = 学生会这样想 / 为什么会这么想 / 带数字的反例 / 一句话 + 自检动作
     self = selfexplain，只问一个「为什么」，问的是最容易跳步的那一步
   每章 mis 与 lessons.js 已有 callout trap 取不同角度，12 章互不重复。
   en 为对应英文版，用英式数学英语（maths / factorise / cumulative frequency /
   histogram / bearing / similar）。
   ============================================================ */
window.TEACH = window.TEACH || {};
window.TEACH.math = window.TEACH.math || {};
Object.assign(window.TEACH.math, {

/* ==================== 第 13 章 · 测量的理解 ==================== */
13: {
  mis: {
    title: '面积换算照长度倍率只乘一次：1 m² 当成 100 cm²',
    think: '「1 米等于 100 厘米，那 1 平方米当然就是 100 平方厘米，换算时把数字乘 100 就对了。」',
    why: '这句话在长度里从没出过错：cm 换 m 除 100，换回来乘 100，一步到位。题目里的换算大多只有一次乘法，学生做完还验算过——长度那步确实对，于是「乘 100」被当成了单位换算的全部内容。',
    breaks: '边长 1 m 的正方形，边长写成 100 cm，面积 = 100 × 100 = 10 000 cm²，不是 100。所以 2.5 m² 的地砖是 25 000 cm²；按「×100」算成 250 cm²，连一块 20 cm × 20 cm 的砖（400 cm²）都铺不满。体积更狠：1 m³ = 1 000 000 cm³，差了三个数量级的平方。',
    fix: '一句话：**换算因子随维度升幂——长度 ×100，面积 ×100²，体积 ×100³**。自检动作：把换算写成带括号的平方，1 m² = (100 cm)²，让平方先落在 100 上再乘，数字就不会只乘一次。'
  },
  self: {
    ask: '老师会问：为什么 1 m² = 10 000 cm²，而不能把「1 m = 100 cm」两边各乘 100 得到 100 cm²？',
    answer: '因为 1 m² 指的是 (1 m)²，那个平方属于整个单位，不只属于后面的数字。换算的本质是「同一个量换一种写法」，不是「乘一个系数」：1 m² = (1 m) × (1 m) = (100 cm) × (100 cm)，两个因子都要换，于是 100 出现两次。凡是带指数的单位，倍数都要按指数重复相乘——这也解释了为什么「×100」在长度题里永远对、一到面积就整段偏小。'
  },
  en: {
    mis: {
      title: 'Converting areas with a single multiplication, as if 1 m² = 100 cm²',
      think: 'A metre is 100 centimetres, so a square metre must be 100 square centimetres — just multiply the number by 100.',
      why: 'That sentence has never failed for lengths: centimetres to metres is ÷100, back is ×100, one step each way. Most conversion questions in the book need exactly one multiplication, and the length version checks out, so "multiply by 100" gets filed away as what unit conversion means.',
      breaks: 'A square of side 1 m has side 100 cm, so its area is 100 × 100 = 10 000 cm², not 100. A 2.5 m² tile is therefore 25 000 cm²; done as "×100" it comes out as 250 cm², which will not even cover one 20 cm × 20 cm tile (400 cm²). Volumes are worse still: 1 m³ = 1 000 000 cm³.',
      fix: 'One line: **the factor is raised to the power of the dimension — length ×100, area ×100², volume ×100³**. Self-check: write the conversion with a bracket, 1 m² = (100 cm)², so the squaring lands on the 100 before you multiply.'
    },
    self: {
      ask: 'A teacher will ask: why is 1 m² = 10 000 cm², when multiplying both sides of 1 m = 100 cm by 100 gives only 100 cm²?',
      answer: 'Because 1 m² means (1 m)², and the square belongs to the whole unit, not to the number behind it. A conversion is the same quantity written differently, not a coefficient applied to a number: 1 m² = (1 m) × (1 m) = (100 cm) × (100 cm), so both factors convert and the 100 appears twice. For any unit carrying an index, the factor repeats as many times as the index says — which is why "×100" is always right for lengths and always too small for areas.'
    }
  }
},

/* ==================== 第 14 章 · 方程与不等式的进阶 ==================== */
14: {
  mis: {
    title: '不等式两边乘除负数，不等号不翻身',
    think: '「不等式就是把等号换成 < 或 >，方程怎么移项、怎么两边同乘，不等式照着做就行，答案不会变。」',
    why: '解方程那套动作练了几年，两边同时加减乘除同一个数，解一点没变，这是等式性质里最牢的一条。不等式题的外形和方程几乎一样，只有中间那个符号不同，于是「两边做同样的事，关系不变」被整条搬了过来。',
    breaks: '解 3 − 2x < 7。两边减 3 得 −2x < 4，这步没问题；两边除以 −2 若不变号，得 x < −2。代 x = 0 回去：左边 3 < 7 成立，可 0 < −2 不成立——解集把自己该收的数排除了。再代 x = −5：3 + 10 = 13 < 7 是假的，而 −5 < −2 却被收了进来。整段解集正好反了。',
    fix: '一句话：**两边乘或除以负数，不等号必须翻身**。自检动作：解完把 0（或任何好算的数）代回原不等式，再取边界另一侧一个数试一次，两次结论一致才算完。'
  },
  self: {
    ask: '老师会问：为什么两边乘 −1 要变号，而两边加 −1 就不用变？',
    answer: '加一个负数只是把整条数轴平移，谁在左谁在右的顺序一点没动，所以大小关系保持。乘 −1 是镜像翻转：每个数搬到原点另一侧，原来靠左的跑到右边，顺序被整体倒过来；不翻身就等于说「镜像之后左右还不换」，那不可能。用函数的话说，f(x) = x + c 是增函数，保序；f(x) = −x 是减函数，反序。'
  },
  en: {
    mis: {
      title: 'Multiplying or dividing an inequality by a negative without flipping the sign',
      think: 'An inequality is an equation with the equals sign swapped for < or >; whatever I do to an equation I can do here, and the answer stays right.',
      why: 'The equation routine has been practised for years: add, subtract, multiply or divide both sides by the same number and the solution does not move. An inequality looks almost identical, only the symbol in the middle differs, so "do the same to both sides and the relation holds" gets carried over wholesale.',
      breaks: 'Solve 3 − 2x < 7. Subtracting 3 gives −2x < 4, which is fine; dividing by −2 without flipping gives x < −2. Put x = 0 back: the left side is 3 < 7, true, but 0 < −2 is false — the solution set has thrown out a value it should keep. Try x = −5: 3 + 10 = 13 < 7 is false, yet −5 < −2 is accepted. The whole set has come out reversed.',
      fix: 'One line: **multiply or divide by a negative and the inequality sign flips**. Self-check: substitute 0 (or any easy number) back into the original inequality, then test one value on the other side of the boundary; the two verdicts must agree.'
    },
    self: {
      ask: 'A teacher will ask: why does multiplying by −1 flip the sign, while adding −1 leaves it alone?',
      answer: 'Adding a negative number only slides the number line, and left and right stay where they were, so the order is preserved. Multiplying by −1 is a reflection: every number crosses to the other side of zero, the one that was further left ends up on the right, and the order is reversed — leaving the sign alone would claim a reflection preserves left and right, which it cannot. In function language, f(x) = x + c is increasing and order-preserving; f(x) = −x is decreasing and order-reversing.'
    }
  }
}
,

/* ==================== 第 15 章 · 比例尺、方位角与三角 ==================== */
15: {
  mis: {
    title: '三角比随手挑一个用，斜边被当成邻边',
    think: '「题目给了 30° 和 8 cm，sin cos tan 三个里挑一个套上就行，反正都是边长相除。」',
    why: '三个比值的定义都写成「两条边相除」，形式上确实一个样；练习册又常直接给「求 x」的空，学生只关心能不能算出数，不关心进式子的是哪两条边。挑对了得数好看，更强化了「怎么挑都行，只是碰巧」。',
    breaks: '直角三角形中，30° 角旁边的直角边是 8 cm，斜边记作 x。cos 30° = 8/x 给出 x = 8 ÷ 0.8660 = 9.24 cm。若写成 tan 30° = 8/x（把 8 当对边、x 当邻边），得 x = 8 ÷ 0.5774 = 13.86 cm，差 4.6 cm；再用勾股定理验：第三边若按 9.24 算是 4.62 cm，按 13.86 算是 √(13.86² − 8²) = 11.32 cm，相互矛盾。',
    fix: '一句话：**先给三条边命名（对边、邻边、斜边），再挑只用「两条已知 + 一条未知」的那个比**。自检动作：把式子读成「比值 = 边长比」，确认未知量只出现一处；若它当了分母又被你叫成另一条边，勾股验算会先露馅。方位角题也一样：先把三位数方位角换回三角形内的角，命名对了，sin/cos 才挑得对。'
  },
  self: {
    ask: '老师会问：同一个直角三角形里，sin 30° 和 cos 60° 是同一个数，这是巧合吗？',
    answer: '不是巧合，是两角互余的结果。30° 的对边正是 60° 的邻边，两条边共用一个斜边：sin 30° = 对边/斜边，cos 60° = 邻边/斜边，分子是同一根边，分母也是同一根边，所以相等。这也说明「对边、邻边」不是边的固有名字，而是相对某个角才成立的称呼——角一换名字就换，这正是挑错比值的根源。'
  },
  en: {
    mis: {
      title: 'Picking a trigonometric ratio at random, so the hypotenuse becomes the adjacent side',
      think: 'The question gives 30° and 8 cm; I just pick one of sin, cos and tan — they are all a side divided by a side.',
      why: 'All three definitions really are one side over another, so in form they look identical. The exercise book often just asks for x, and what matters is getting a number out, not which two sides went in. A tidy answer when the guess happens to be right only reinforces "any ratio will do".',
      breaks: 'In a right-angled triangle the side next to the 30° angle is 8 cm and the hypotenuse is x. cos 30° = 8/x gives x = 8 ÷ 0.8660 = 9.24 cm. Using tan 30° = 8/x instead (treating 8 as opposite and x as adjacent) gives x = 8 ÷ 0.5774 = 13.86 cm, 4.6 cm too long; Pythagoras then contradicts it, since the third side would be 4.62 cm for 9.24 but √(13.86² − 8²) = 11.32 cm for 13.86.',
      fix: 'One line: **name the three sides first (opposite, adjacent, hypotenuse), then choose the ratio using the two knowns and the one unknown**. Self-check: read the equation as ratio = ratio of lengths and confirm the unknown appears once; if it has become a denominator while being called a different side, Pythagoras will expose it. The same naming step is what converts a three-figure bearing into an angle inside the triangle on a scale drawing.'
    },
    self: {
      ask: 'A teacher will ask: sin 30° and cos 60° come out equal in the same triangle — is that a coincidence?',
      answer: 'It follows from the two angles being complementary. The side opposite 30° is the side adjacent to 60°, and the hypotenuse is shared: sin 30° = opposite/hypotenuse and cos 60° = adjacent/hypotenuse have the same numerator and the same denominator. It also shows that "opposite" and "adjacent" are not fixed names but labels that only mean something relative to a chosen angle — change the angle and the labels move, which is where picking the wrong ratio comes from.'
    }
  }
},

/* ==================== 第 16 章 · 散点图与相关性 ==================== */
16: {
  mis: {
    title: '散点图上点排成斜线，就断定一个量导致了另一个量',
    think: '「x 一变大 y 就跟着变大，说明是 x 把 y 拉上去的，图上都画出来了。」',
    why: '每一对数据都同时变化，看起来就是 x 在推着 y；而物理课里的力—加速度图确实就是因果，这条经验被顺势推广到所有散点图。趋势线画得越直，这种「看得见的推」越像证据。',
    breaks: '冰淇淋销量与溺水人数，r ≈ 0.9，几乎是一条斜线。若销量真是原因，把销量压到 0，溺水就该归零——实际不会，因为真正推动两者的是气温：天一热，买冰淇淋的人多，下水的人也多。再看数字：身高（cm）与年收入可以 r = 0.3 却有上千元每厘米的斜率；而 r = 0.95 的两组数据斜率也可能只有 0.02。相关强弱与斜率大小是两件不相干的事。',
    fix: '一句话：**相关只说「一起变」，因果要另找机制**。自检动作：合上题面问一句「有没有第三个量同时推着两者」，说不出可干预的机制，就只写 correlation，绝不下 cause 的结论。'
  },
  self: {
    ask: '老师会问：两组数据明显是曲线关系，为什么 r 可能接近 0，这时能说它们毫无关系吗？',
    answer: 'r 只衡量线性成分：它问的是「这些点离一条直线有多近」。若真实关系是 y = x²，在 −3 到 3 之间取点，x 为负时 y 随 x 减小而上升、x 为正时 y 随 x 增大而上升，两半的线性倾斜正好抵消，r 接近 0，但每个 x 都唯一确定一个 y。所以 r ≈ 0 的正确读法是「没有线性关系」，不是「没有关系」——先看散点图的形状，再读 r。'
  },
  en: {
    mis: {
      title: 'A sloping cloud of points on a scatter diagram proves that one variable causes the other',
      think: 'As x goes up, y goes up too, so x is pulling y along — you can see it on the diagram.',
      why: 'Every pair of readings moves together, which looks like x dragging y. And in physics the force–acceleration graph really is causal, so the habit generalises to every scatter diagram. The straighter the line of best fit, the more it feels like visible proof.',
      breaks: 'Ice-cream sales and drowning figures give r ≈ 0.9, almost a straight line. If sales were the cause, cutting sales to zero should cut drownings to zero — it does not, because temperature drives both: warm weather sells ice cream and puts people in the water. On the numbers: height in cm against annual income can give a gradient of a thousand pounds per centimetre with r = 0.3, while a set with r = 0.95 may have a gradient of only 0.02. Strength of correlation and steepness of line are unrelated.',
      fix: 'One line: **correlation reports "moving together"; causation needs a mechanism**. Self-check: shut the question and ask whether a third quantity is pushing both; if you cannot name an intervention, write correlation and never cause.'
    },
    self: {
      ask: 'A teacher will ask: two variables obviously follow a curve, so r may be near 0 — does that mean they are unrelated?',
      answer: 'r measures only the linear part: it asks how close the points lie to a straight line. If the true relation is y = x², taking points from −3 to 3 gives y rising as x falls on the negative side and rising as x rises on the positive side, so the two halves cancel and r comes out near 0, even though every x fixes y exactly. So r ≈ 0 should be read as "no linear relationship", not "no relationship" — look at the shape of the scatter before reading r.'
    }
  }
},

/* ==================== 第 17 章 · 金钱管理 ==================== */
17: {
  mis: {
    title: '复利按单利算：年利率 × 年数',
    think: '「年利率 5%，存三年就是 5% × 3 = 15%，本金乘 1.15 就完了。」',
    why: '百分数应用题里最熟的动作就是「利率 × 时间」，单利题确实只要这么乘一次；而且第一步的利息算出来和答案对得上——1000 × 5% = 50，看着完全正确，后面几年就被顺手按同样的 50 累加下去。',
    breaks: '1000 元，年利率 5%，存三年：单利算法 1000 × 1.15 = 1150；复利 1000 × 1.05³ = 1157.63，差 7.63 元。差距随年份放大：30 年单利是 1000 + 50 × 30 = 2500，复利是 1000 × 1.05³⁰ = 4321.94，多出 1821.94 元，接近本金的 1.8 倍。',
    fix: '一句话：**利息自己也会生利息，所以用乘方不用乘年数**。自检动作：问一句「第二年的利息按哪个本金算」，若答案是「变大了的本金」，就必须写 1.05 的 n 次方。'
  },
  self: {
    ask: '老师会问：价格先涨 10% 再降 10%，明明加减的是同一个 10%，为什么回不到原价？',
    answer: '因为两次百分数挂在不同基数上。涨 10% 之后基数变大了，第二次的 10% 是那个更大数的 10%，绝对值比第一次多。写成乘法最清楚：100 × 1.1 × 0.9 = 99，两个因子相乘为 0.99，少了 1%。交换涨价与降价的顺序结果一样，都回不去——这说明「涨多少就降多少」这句口头平衡在乘法里从不成立。'
  },
  en: {
    mis: {
      title: 'Compound interest worked out as simple interest: rate × number of years',
      think: 'Five per cent a year for three years is 5% × 3 = 15%, so multiply the principal by 1.15 and it is done.',
      why: 'The best-practised move in percentage questions is rate × time, and simple-interest questions really do need only that one multiplication. The first year also checks out — 1000 × 5% = 50 looks exactly right — so the later years get the same 50 added on without a second thought.',
      breaks: '£1000 at 5% for three years: simple interest gives 1000 × 1.15 = £1150; compound gives 1000 × 1.05³ = £1157.63, £7.63 more. Over 30 years the gap widens: simple interest gives 1000 + 50 × 30 = £2500, compound gives 1000 × 1.05³⁰ = £4321.94 — £1821.94 more, nearly 1.8 times the original principal.',
      fix: 'One line: **interest itself earns interest, so use a power, not a multiple of the years**. Self-check: ask "which principal does next year’s interest work on?" — if the answer is a larger one, you must write 1.05 to the power n.'
    },
    self: {
      ask: 'A teacher will ask: a price rises 10% then falls 10% — the same 10% is added and taken away, so why is it not back where it started?',
      answer: 'Because the two percentages hang on different bases. After a 10% rise the base is bigger, so the second 10% is 10% of a larger number and is worth more than the first. Multiplication shows it cleanly: 100 × 1.1 × 0.9 = 99, since the two factors multiply to 0.99 — a 1% loss. Swapping the order changes nothing, and neither does swapping rise and fall: "up 10, down 10 evens out" never holds in multiplication.'
    }
  }
}
,

/* ==================== 第 18 章 · 曲线图象 ==================== */
18: {
  mis: {
    title: 'y = 1/x 的曲线「最后总会碰到 x 轴」',
    think: '「x 越大 y 越小，x 取到很大很大，y 就变成 0 了，曲线迟早要压到横轴上。」',
    why: '代几个数看：x = 1, 2, 5, 10 给 y = 1, 0.5, 0.2, 0.1，一路往 0 掉；画在方格纸上，x = 10 的点已经几乎贴着轴，只是「笔不够细」。而直线和抛物线最后都会落地，这条经验被顺手带了过来。',
    breaks: '要让 y = 0，得解 1/x = 0，两边乘 x 得 1 = 0，无解。取 x = 10⁶，y = 10⁻⁶，图上与轴重合，可它仍是正数；再取 10¹²，y 再小一百万倍，仍不是 0。所以曲线与 x 轴的交点一个也没有，与 y 轴同样没有——「总会碰到」在代数上永远落空。',
    fix: '一句话：**反比例曲线无限接近坐标轴，但永不接触（那两条是渐近线）**。自检动作：想知道曲线是否穿过某条线，就把它写成方程解一次，解不出来，那条线就是渐近线。'
  },
  self: {
    ask: '老师会问：y = 1/x 在 x 从负数变到正数时，为什么图是分开的两支，而不能连成一条？',
    answer: '因为 1/x 在 x = 0 处根本没有定义，那一点没有值可画。靠近 0 的两侧行为还相反：x → 0⁻ 时 y → −∞，x → 0⁺ 时 y → +∞，一端冲向图的底部、另一端冲向顶部，两个方向都跑向无穷，中间没有任何有限点能用来连接。所以图象必须断开成两支——这不是画图偷懒，而是定义域被挖掉一个点后必然的样子。'
  },
  en: {
    mis: {
      title: 'The curve y = 1/x eventually reaches the x-axis',
      think: 'As x gets larger, y gets smaller, so for really large x, y becomes 0 and the curve must come down onto the axis.',
      why: 'Substituting a few values: x = 1, 2, 5, 10 gives y = 1, 0.5, 0.2, 0.1, falling steadily towards 0. On squared paper the point at x = 10 is already almost on the axis — it just looks like the pencil is not fine enough. Straight lines and parabolas do eventually land on the axis, so the habit carries over.',
      breaks: 'For y = 0 you must solve 1/x = 0; multiplying by x gives 1 = 0, which has no solution. Take x = 10⁶ and y = 10⁻⁶, which on a diagram sits on the axis but is still positive; take 10¹² and y is a million times smaller and still not 0. The curve meets the x-axis nowhere, and the y-axis nowhere either — "it gets there in the end" never happens algebraically.',
      fix: 'One line: **the reciprocal curve approaches the axes without ever touching them — those are its asymptotes**. Self-check: to test whether a curve crosses a given line, write it as an equation and solve; no solution means that line is an asymptote.'
    },
    self: {
      ask: 'A teacher will ask: why does the graph of y = 1/x split into two branches instead of running as one curve?',
      answer: 'Because 1/x is not defined at x = 0, so there is no value to plot there. The two sides also behave oppositely near it: as x → 0⁻, y → −∞, and as x → 0⁺, y → +∞, one branch diving off the bottom of the page and the other off the top. Both run to infinity, so no finite point can join them and the graph must split into two branches — that is what a domain with one point removed looks like, not a shortcut in the drawing.'
    }
  }
},

/* ==================== 第 19 章 · 对称 ==================== */
19: {
  mis: {
    title: '把旋转对称的阶数数成对称轴的条数',
    think: '「一个图形有几条对称轴，就有几阶旋转对称，反正这两个数应该是同一个。」',
    why: '最容易记住的例子正好对得上：正方形 4 条轴、4 阶；正三角形 3 条轴、3 阶。等边图形是课本的样板，练得最多，于是「轴数 = 阶数」被当成了规律，而反例恰好都是些「不像样板」的图形。',
    breaks: '长方形 2 条轴，转 180° 也重合，阶数 2——这一组又对上了。再看平行四边形：0 条轴，转 180° 却完全重合，阶数 2；等腰梯形：1 条轴，除 360° 外转任何角都不重合，阶数 1。三组数（2, 2）、（0, 2）、（1, 1）摆在一起，说明两个计数彼此独立。',
    fix: '一句话：**轴数是「翻过去重合几次」，阶数是「转一圈重合几次（含 360°）」**。自检动作：先只试 180° 一次——重合则阶数至少 2，不重合就只可能是 1 阶，无论它有几条轴。'
  },
  self: {
    ask: '老师会问：旋转对称的阶数为什么要把 360° 那一次也算进去，转一整圈不是等于没转吗？',
    answer: '正因为「等于没转」，它才必然重合，才必须计入。阶数问的是「转一圈里有几个角度让图形回到自己」，而任何图形至少与自身重合一次，这一次就是 360°。算进去，阶数才有下限 1，等腰梯形这类「只有恒等」的图形才能记为 1 阶而不是 0 阶；同时正方形 4 阶也才对得上 90°、180°、270°、360° 四个位置。若不计 360°，所有图形都要减 1，长方形会变成 1 阶，读起来就成了「没有旋转对称」。'
  },
  en: {
    mis: {
      title: 'Counting the order of rotational symmetry as the number of lines of symmetry',
      think: 'A shape with four lines of symmetry has rotational symmetry of order 4 — the two counts should be the same number.',
      why: 'The easiest examples do agree: a square has 4 lines and order 4, an equilateral triangle 3 lines and order 3. Equilateral shapes are the textbook models and get the most practice, so "lines = order" settles in as a rule, and the counter-examples all happen to look unlike the models.',
      breaks: 'A rectangle has 2 lines of symmetry and is unchanged by a half-turn, so its order is 2 — that pair matches again. Now a parallelogram: 0 lines of symmetry, yet a half-turn maps it onto itself, so its order is 2. An isosceles trapezium has 1 line, and no turn other than 360° brings it back, so its order is 1. The pairs (2, 2), (0, 2) and (1, 1) side by side show the two counts are independent.',
      fix: 'One line: **lines of symmetry count reflections that fit; order counts turns that fit, including 360°**. Self-check: test a half-turn on its own — if it fits, the order is at least 2; if it does not, the order can only be 1, however many lines of symmetry the shape has.'
    },
    self: {
      ask: 'A teacher will ask: why does the order of rotational symmetry count the 360° turn, when a full turn is no turn at all?',
      answer: 'Because it is exactly the turn that changes nothing that it must fit, and so must be counted. The order asks how many angles in a full turn map a shape onto itself, and every shape maps onto itself at least once, at 360°. Counting it gives the order a floor of 1, so an isosceles trapezium is recorded as order 1 rather than 0, and it also makes the square’s order 4 line up with 90°, 180°, 270° and 360°. Leave 360° out and every shape loses one, so the rectangle drops to order 1 and reads as having no rotational symmetry.'
    }
  }
},

/* ==================== 第 20 章 · 直方图与频数分布图 ==================== */
20: {
  mis: {
    title: '直方图里把柱子的高度直接当频数',
    think: '「直方图每根柱子的高就是那一组的频数，读高度就行了，柱状图不也这样读吗。」',
    why: '组距相等时高度确实与频数成正比，而课本示范图几乎都是等宽的，读高度从没出过错；再加上柱状图（bar chart）里高度本来就读频数，两种图外形又相近，就被当成了同一类。',
    breaks: '0–10 组距 10 频数 20；10–20 组距 10 频数 30；20–40 组距 20 频数 40。画成密度：柱高 2、3、2。第三组柱子最矮，按高度读成频数 2，实际是 40，是三组里最多的。全部按高度当频数，总频数只有 2 + 3 + 2 = 7，而题目明说共测了 90 人，差了 83。',
    fix: '一句话：**面积才是频数，高度是频数密度 = 频数 ÷ 组距**。自检动作：把每根柱子的「高 × 组距」加起来，必须等于题目给的样本总数，不等就是读法错了。'
  },
  self: {
    ask: '老师会问：组距不等时，为什么一定要换成频数密度，而不能把高度按比例调一下就用？',
    answer: '因为直方图是靠面积读数据的：一块面积代表多少个观测，这个约定必须对每一组都成立。若仍用频数当高度，组距宽的柱子面积会被放大，看上去「人更多」，其实是把组的宽度当成了数量。改成密度 = 频数 ÷ 组距后，面积 = 高 × 宽 = 频数，这个等式在每一组上恒成立，频数多边形下的面积也才能和总数对上；累积频数曲线同样是按密度累加画出来的，一根柱子读错，整条曲线都会平移。不是高度失去意义，而是高度改承担「单位宽度里有多少个」这个新含义。'
  },
  en: {
    mis: {
      title: 'Reading the height of a histogram bar as the frequency',
      think: 'The height of each bar is the frequency of that class — you just read it off, the same as on a bar chart.',
      why: 'When the class widths are equal, the height really is proportional to the frequency, and the textbook examples are almost all equal-width, so reading heights has never gone wrong. Add that on a bar chart the height does give the frequency, and the two diagrams look alike enough to be treated as the same thing.',
      breaks: 'Classes 0–10 (width 10, frequency 20), 10–20 (width 10, frequency 30) and 20–40 (width 20, frequency 40) have heights 2, 3 and 2. The third bar is the shortest, so read as a frequency it gives 2 — yet it holds 40, the most of the three. Treating all the heights as frequencies gives a total of 2 + 3 + 2 = 7 when the question states 90 people were measured: an error of 83.',
      fix: 'One line: **area is frequency; height is frequency density = frequency ÷ class width**. Self-check: multiply each height by its class width and add — the total must equal the number of observations given; if it does not, the reading is wrong.'
    },
    self: {
      ask: 'A teacher will ask: when class widths differ, why must the height become frequency density rather than a rescaled frequency?',
      answer: 'Because a histogram is read by area: one unit of area stands for so many observations, and that bargain has to hold in every class. Keep frequency as the height and a wide class gets an inflated area, so it looks busier than it is — the width of the class is being counted as quantity. With density = frequency ÷ class width, area = height × width = frequency holds in every class, and the area under the frequency polygon matches the total too. A cumulative frequency curve is accumulated from the same densities, so one misread column shifts the whole curve. The height has not lost its meaning; it now means "how many per unit of width".'
    }
  }
}
,

/* ==================== 第 21 章 · 比、率与比例 ==================== */
21: {
  mis: {
    title: '按比分配时，拿总量除以比里写着的那个数',
    think: '「3:5 分 40 元，就是 40 ÷ 5 = 8，再分别乘 3 和 5，5 是比里的大数，除它总没错。」',
    why: '「总量 ÷ 份数 × 各项」这个动作本身完全正确，出问题的只是「份数」被认成了比里写着的那个数；而 40 ÷ 5 = 8 刚好除得尽、答案整齐，没有任何警报。题目里最常出现的比又是 1:2、1:3 这类，前项是 1，「除以下面那个数」看着也像方法。',
    breaks: '3:5 一共 8 份，40 ÷ 8 = 5，两份额是 15 与 25，合计 40。按 40 ÷ 5 = 8 算，得 24 与 40，合计 64——凭空多出 24 元，比原总量还多。换成总量 42、比 2:3：42 ÷ 3 = 14 也除得尽，同样错；而正确的 42 ÷ 5 = 8.4 反而不是整数。可见「算得整齐」根本不构成证据。',
    fix: '一句话：**份数 = 各项之和，一份的值 = 总量 ÷ 份数**。自检动作：把分出来的各部分加回去，必须精确等于原总量，多一分少一分都说明份数取错了。'
  },
  self: {
    ask: '老师会问：3 个人 6 天能干完的活，为什么 6 个人是 3 天，而不是 12 天？',
    answer: '因为这里固定的是总工作量，它等于人数乘天数：3 × 6 = 18 人天。人多了，天数必须少，乘积才守得住 18；6 个人就是 18 ÷ 6 = 3 天。这正是反比例 y = k/x 的形状：一个量翻倍，另一个减半，图象是双曲线而不是直线。判断正反比例只问一句：两边一起变大，还是一边大另一边必须小？前者固定的是商，后者固定的是积。'
  },
  en: {
    mis: {
      title: 'Sharing in a ratio by dividing the total by one of the numbers printed in it',
      think: 'Share £40 in the ratio 3:5 — that is 40 ÷ 5 = 8, then multiply by 3 and by 5. Five is the big number in the ratio, so dividing by it must be right.',
      why: 'The move "total ÷ number of parts × each share" is perfectly correct; only the number of parts has been taken to be a number printed in the ratio. And 40 ÷ 5 = 8 divides exactly, giving tidy answers with no alarm. Ratios like 1:2 and 1:3 dominate the exercises, and dividing by the 3 there does give one part, so dividing by a number in the ratio looks like the method.',
      breaks: 'The ratio 3:5 has 8 parts, so 40 ÷ 8 = 5 and the shares are 15 and 25, totalling 40. Doing 40 ÷ 5 = 8 gives 24 and 40, totalling 64 — £24 conjured out of nothing, more than the original amount. Change the total to £42 with ratio 2:3 and 42 ÷ 3 = 14 also divides exactly and is also wrong, while the correct 42 ÷ 5 = 8.4 is not even a whole number: "it came out tidily" is no evidence at all.',
      fix: 'One line: **the number of parts is the sum of the terms; one part = total ÷ number of parts**. Self-check: add the shares back together — they must equal the original total exactly; a penny out means the wrong number of parts.'
    },
    self: {
      ask: 'A teacher will ask: a job takes 3 people 6 days — why does it take 6 people 3 days rather than 12?',
      answer: 'Because what is fixed is the total amount of work, which equals people × days: 3 × 6 = 18 person-days. More people must mean fewer days for the product to stay at 18, so 6 people take 18 ÷ 6 = 3 days. That is the shape of inverse proportion, y = k/x: double one quantity and the other halves, and the graph is a hyperbola, not a line. To tell direct from inverse, ask one question — do the two grow together, or must one fall as the other rises? In the first case the ratio is constant, in the second the product is.'
    }
  }
},

/* ==================== 第 22 章 · 方程、公式与函数进阶 ==================== */
22: {
  mis: {
    title: 'fg(x) 按从左到右读：先做 f，再做 g',
    think: '「f g(x) 里 f 写在前面，当然先算 f 再算 g，跟读书一样从左边开始。」',
    why: '英文、算式、代码都是从左往右读，眼睛先碰到 f；而乘法又能交换（ab = ba），两个字母挨在一起更像「先乘谁无所谓」。课本里 f 与 g 又常并排印着，顺序看起来只是排版问题。',
    breaks: 'f(x) = x + 1，g(x) = 3x，求 fg(2)。正确做法先做离 x 最近的 g：g(2) = 6，再 f(6) = 7。先做 f 的读法：f(2) = 3，再 g(3) = 9。7 与 9 差 2，不是舍入误差，而是次序差。再看 gf(2) = 3 × 3 = 9，与 fg(2) = 7 不相等——复合不能交换，这一点在数字上直接可见。',
    fix: '一句话：**fg(x) 里离 x 最近的那个函数先做（先 g 后 f）**。自检动作：随手代一个具体数，按两种次序各算一遍，答案不同就说明顺序必须固定，写解答时把中间那步的值也写出来。'
  },
  self: {
    ask: '老师会问：f⁻¹(x) 为什么不是 1/f(x)？两个不都读成「f 的逆」吗？',
    answer: '因为两种「逆」对应的运算不同。f⁻¹ 是复合意义下的逆：它把 f 的输出送回原输入，要求 f⁻¹(f(x)) = x，得到的是函数；1/f(x) 是乘法意义下的倒数，要求它乘 f(x) 得 1，得到的是数。f(x) = 2x + 1 时，f⁻¹(x) = (x − 1)/2，代 x = 5 得 2；而 1/f(5) = 1/11。上标 −1 在函数上表示「在这个运算里的逆元」，就像矩阵的 A⁻¹ 不等于 1/A 一样：符号同形，运算不同。'
  },
  en: {
    mis: {
      title: 'Reading fg(x) left to right, so f is done before g',
      think: 'In fg(x) the f is written first, so f is worked out first — you read from the left, like everything else.',
      why: 'English, arithmetic and code all run left to right and the eye meets f first. Multiplication is commutative (ab = ba), and two letters side by side look even more like "either order will do". In textbooks f and g often sit side by side, so the order looks like a matter of layout.',
      breaks: 'With f(x) = x + 1 and g(x) = 3x, find fg(2). The correct method applies the function nearest x first: g(2) = 6, then f(6) = 7. Reading f first gives f(2) = 3 and then g(3) = 9. The gap between 7 and 9 is not rounding, it is order. And gf(2) = 3 × 3 = 9, which differs from fg(2) = 7 — composition does not commute, and the numbers show it directly.',
      fix: 'One line: **in fg(x) the function nearest x acts first (g, then f)**. Self-check: substitute a concrete number and work it both ways; if the answers differ, the order is fixed, so write down the intermediate value as you go.'
    },
    self: {
      ask: 'A teacher will ask: why is f⁻¹(x) not 1/f(x)? Both are read as "the inverse of f", surely.',
      answer: 'Because the two inverses belong to different operations. f⁻¹ is the inverse under composition: it sends the output back to the original input, so f⁻¹(f(x)) = x, and it is a function. 1/f(x) is the reciprocal under multiplication: it multiplies with f(x) to give 1, and it is a number. For f(x) = 2x + 1, f⁻¹(x) = (x − 1)/2 gives 2 at x = 5, while 1/f(5) = 1/11. A superscript −1 on a function means "inverse element for this operation", just as A⁻¹ for a matrix is not 1/A: same symbol, different operation.'
    }
  }
}
,

/* ==================== 第 23 章 · 向量与变换 ==================== */
23: {
  mis: {
    title: '向量挪了位置，分量就得跟着改',
    think: '「这个向量原本从 A 点画出来，现在挪到 C 点去画，位置变了，分量当然也要变一变。」',
    why: '点的坐标确实随位置改：A(1, 2) 与 C(−2, 5) 两对数完全不同，而这个差别刚刚才在平移里用过。纸上的箭头也真的换了地方，看上去「变了」；至于除位置之外什么都没动，反而不引人注意。',
    breaks: 'A(1, 2) 到 B(4, 6) 的向量是 (3, 4)，长度 5。同一个箭头改从 C(−2, 5) 出发，终点 D = (−2 + 3, 5 + 4) = (1, 9)，分量仍是 (3, 4)，长度仍是 5。若按「位置变了分量也变」写成 (−2 − 1, 5 − 2) = (−3, 3)，长度成了 √18 ≈ 4.24，已经不是同一个向量；而且 AB 与 DC 不再平行，ABDC 就不再是题目里那个平行四边形了。',
    fix: '一句话：**向量只有方向和长度，没有起点**。自检动作：取任意两点相减得一个向量，再沿同一方向取另一对点相减，两次分量必须完全相同；不同就说明把位置算进去了。'
  },
  self: {
    ask: '老师会问：两个变换接连做，为什么一般不能交换顺序？',
    answer: '因为变换是函数，复合就像 fg(x)：先做的那个决定每个点走的路，后做的那个是在「已经变形」的图上继续动作，参照系跟着换了。用坐标看最直接：绕原点转 90° 记 R，平移 (1, 0) 记 T。先 R 后 T：点 (1, 0) → R → (0, 1) → T → (1, 1)；先 T 后 R：点 (1, 0) → T → (2, 0) → R → (0, 2)。(1, 1) ≠ (0, 2)，同一个点落到两处。能交换的是特例——都以同一点为中心的位似与旋转就互不影响，位似放大出来的是相似图形，这一步不改变方向，才不与旋转打架；所以「一般不能换」才是规律。'
  },
  en: {
    mis: {
      title: 'A vector moved to a new starting point must have new components',
      think: 'This vector was drawn from A; now I am drawing it from C. The position has changed, so the components should change too.',
      why: 'Coordinates of points really do change with position — A(1, 2) and C(−2, 5) are entirely different pairs, and that difference was just used in a translation. The arrow on the page has genuinely moved, so it looks changed; that nothing but the position has altered is easy to miss.',
      breaks: 'The vector from A(1, 2) to B(4, 6) is (3, 4) and has length 5. Draw the same arrow from C(−2, 5) and it ends at D = (−2 + 3, 5 + 4) = (1, 9); the components are still (3, 4) and the length still 5. Writing "position changed, so components change" as (−2 − 1, 5 − 2) = (−3, 3) gives length √18 ≈ 4.24, which is a different vector, and it also makes AB no longer parallel to DC, so ABDC stops being the parallelogram the question says it is.',
      fix: 'One line: **a vector has direction and length, but no starting point**. Self-check: subtract two points to get a vector, then subtract another pair lying along the same direction; the components must match exactly, and if they do not, position has crept into the arithmetic.'
    },
    self: {
      ask: 'A teacher will ask: why can two transformations generally not be done in either order?',
      answer: 'Because a transformation is a function, and composition behaves like fg(x): the one applied first decides the path each point takes, and the second acts on an already-distorted figure, so the frame of reference has moved. Coordinates show it at once: let R be a 90° rotation about the origin and T the translation (1, 0). R then T sends (1, 0) → R → (0, 1) → T → (1, 1); T then R sends (1, 0) → T → (2, 0) → R → (0, 2). Since (1, 1) ≠ (0, 2), the same point lands in two places. Commuting cases are the exception — an enlargement and a rotation about the same centre do not interfere — an enlargement produces a similar figure without changing direction, which is why it does not fight with the rotation — and why "generally they do not swap" is the rule.'
    }
  }
},

/* ==================== 第 24 章 · 用树形图与韦恩图求概率 ==================== */
24: {
  mis: {
    title: '不放回抽样，第二层的分母照抄第一层',
    think: '「袋子里一共 5 个球，抽两个，两次的概率都是除以 5，分母不变照抄就行。」',
    why: '放回抽样时第二步分母确实不变，而树形图上下两层长得一模一样，照抄最省事；「抽两个」听起来也像「各自独立地各抽一次」，而 independent 这个词一旦出现，分母不变就成了默认。',
    breaks: '袋中 3 红 2 蓝，不放回抽两个都红：3/5 × 2/4 = 6/20 = 0.3。按分母不变算：3/5 × 3/5 = 0.36，差 0.06。抽三个时第三层分母是 3，仍用 5 就偏得更远；而放回抽样时 0.36 才是对的——这说明错误只在「不放回」时出现，也正因如此它常被漏掉。',
    fix: '一句话：**不放回，每抽一次分子分母各减一**。自检动作：树形图每一层的分支概率加起来必须等于 1，且同层各分支分母相同；若上下两层分母一模一样，就说明「不放回」被漏了。'
  },
  self: {
    ask: '老师会问：P(A∪B) = P(A) + P(B) 什么时候还要再减掉 P(A∩B)？',
    answer: '取决于加法有没有把同一块算两遍。P(A) + P(B) 把 A 与 B 的交集数了两次：交集中的结果既属于 A 又属于 B，两次都被收进和里。所以要减一次才回到正确值，这就是 P(A∪B) = P(A) + P(B) − P(A∩B)。互斥事件交集为空，P(A∩B) = 0，减 0 等于不减，公式自动退化成简单相加——所以「互斥才直接相加」不是另一条规则，而是同一个公式在交集为空时的样子。'
  },
  en: {
    mis: {
      title: 'Without replacement, the second level keeps the first level’s denominator',
      think: 'There are 5 balls and I take two, so both probabilities are out of 5 — the denominator stays the same.',
      why: 'With replacement the second denominator really is unchanged, and the two levels of a tree diagram look identical, so copying is the least effort. "Pick two" also sounds like "pick one each, independently", and once the word independent appears, an unchanged denominator feels like the default.',
      breaks: 'A bag holds 3 red and 2 blue. Without replacement, P(both red) = 3/5 × 2/4 = 6/20 = 0.3. Keeping the denominator gives 3/5 × 3/5 = 0.36, a difference of 0.06. With three draws the third denominator is 3, so using 5 throughout is further out still; and with replacement 0.36 is the right answer — which shows the error appears only without replacement, and that is exactly why it gets missed.',
      fix: 'One line: **without replacement, numerator and denominator each drop by one on every draw**. Self-check: the branches at each level must sum to 1 and share a denominator — identical denominators on both levels means replacement was assumed by mistake.'
    },
    self: {
      ask: 'A teacher will ask: when must P(A∩B) be subtracted from P(A) + P(B)?',
      answer: 'It depends on whether the addition counts the same region twice. P(A) + P(B) counts A ∩ B twice: a result in the intersection belongs to A and to B, so both terms include it. Subtracting one copy restores the correct total, giving P(A∪B) = P(A) + P(B) − P(A∩B). Mutually exclusive events have an empty intersection, so P(A∩B) = 0 and subtracting 0 changes nothing — the formula collapses to a plain sum. "Add directly only when mutually exclusive" is therefore not a second rule but the same rule with an empty intersection.'
    }
  }
}
});
