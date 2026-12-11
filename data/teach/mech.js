/* ============================================================
   teach/mech.js — 9709 Paper 4 力学 · 第 1–9 章「教学层」数据
   ------------------------------------------------------------
   结构对齐 docs/TEACHING.md 第 4、5 条：
     mis  = misconception 四段式（学生会这样想 / 为什么成立 / 反例 / 正确图景 + 自检）
     self = selfexplain，只问一个「为什么」，且问的是最容易跳步的那一步
   每章 mis 与 lessons.js 里已有的 callout trap 取不同角度，互不重复。
   g 取 9.8 m s⁻²；单位与符号与讲义一致（maths / trolley / metre）。
   ============================================================ */
window.TEACH = window.TEACH || {};
window.TEACH.mech = {

/* ==================== 第 1 章 · 运动学图象 ==================== */
1: {
  mis: {
    title: 'v–t 图的线往下斜，就以为物体在往回走',
    think: '「v–t 图上那条线一路往下滑，说明它在减速、在倒车，下一段就该往回开了吧。」',
    why: '这个直觉有来源：生活里看速度表，指针往下掉真的是在刹车，而刹车之后接着往往就是掉头或倒车；我们画「往回走」时又习惯把线画到轴下方，于是「线朝下」和「往回走」被绑成了一件事。',
    breaks: '一辆车的 v–t 图从 t = 0 的 20 m s⁻¹ 直线降到 t = 4 s 的 0。斜率 = (0 − 20)/4 = −5 m s⁻²，是负的，可它这 4 s 一直朝同一个方向前进，位移是三角形面积 ½ × 4 × 20 = 40 m，正数。要到 t = 8 s 且 v = −20 m s⁻¹，位移才是 40 − 40 = 0，这时才「回到出发点」——而整条线的斜率始终是 −5。可见斜率只说明加速度，方向要看 v 自己的正负。',
    fix: '一句话：**斜率说加速度，正负说方向**。自检动作：用面积算出位移，看它的符号——正数就说明还在往前走，哪怕斜率是负的、哪怕速度已经降到零。'
  },
  self: {
    ask: '老师会问：v–t 图上求位移时轴下方的面积算负的，求路程时又要算正的，同一块面积凭什么一会儿是负、一会儿是正？',
    answer: '面积本身永远是个正数，符号来自「这块面积代表的方向」。位移是矢量：轴下方那段 v < 0，那一段时间里的位移就是负的，所以 v–t 图面积的代数和才是位移，写成 S上 − S下。路程是标量，把每块面积的绝对值加起来，写成 S上 + S下。这正是「回到出发点时位移为 0 而路程不为 0」在图象上的样子：两块的绝对值一样大，一正一负刚好抵掉。'
  },
  en: {
    mis: {
      title: 'A downward-sloping v–t line means the object is going backwards',
      think: 'The line on the v–t graph is falling, so the trolley must be slowing down and about to reverse.',
      why: 'The intuition has a real source: in a car, the speedometer really does fall when you brake, and braking is often followed by reversing. And when we draw a body returning to its start we usually put the line below the axis, so "line going down" and "going backwards" get welded together.',
      breaks: 'A car has a v–t graph that falls in a straight line from 20 m s⁻¹ at t = 0 to 0 at t = 4 s. The gradient is (0 − 20)/4 = −5 m s⁻², which is negative, yet the car moves forward the whole 4 s: the displacement is the triangular area ½ × 4 × 20 = 40 m, positive. Only at t = 8 s, when v = −20 m s⁻¹, is the displacement 40 − 40 = 0, and only then has it returned to the start — while the gradient has been −5 throughout. The gradient gives the acceleration; the sign of v gives the direction.',
      fix: 'One line: **the gradient is the acceleration, the sign of v is the direction**. Self-check: work out the displacement from the area and look at its sign — positive means still moving forward, even with a negative gradient and even with v having reached zero.'
    },
    self: {
      ask: 'A teacher will ask: on a v–t graph the area below the axis counts as negative for displacement but positive for distance — how can the same area be both?',
      answer: 'The area is always a positive number; the sign comes from the direction that area represents. Displacement is a vector: during the stretch below the axis v < 0, so the displacement in that stretch is negative, and the algebraic sum S_above − S_below is the displacement. Distance is a scalar, so you add the absolute values, S_above + S_below. That is exactly what "back at the start with non-zero distance" looks like on a graph: two equal areas of opposite sign cancelling out.'
    }
  }
},

/* ==================== 第 2 章 · 一维受力 ==================== */
2: {
  mis: {
    title: '车往前开，加速度就一定朝前',
    think: '「加速度朝哪儿，车就往哪儿走。往前开的车，加速度当然也是往前的。」',
    why: '起步的时候确实如此：油门一踩，速度方向和加速度方向一致，推背感就在背后；自由下落、匀加速下滑也都是这样。绝大多数「越走越快」的题里这句话完全成立，所以它被当成了通则。',
    breaks: '20 m s⁻¹ 的汽车刹车，4 s 停住。取前进为正：a = (0 − 20)/4 = −5 m s⁻²，速度是 +20 而加速度是 −5，两者反向。换成力来看一辆 1200 kg 的车：合力 F = ma = 1200 × (−5) = −6000 N，负号的意思是「合力朝后」，这正是阻力在做的事。若把方向弄反写成 +5，会解出 6000 N 向前的合力——凭空给车装了一台发动机，而每一步算术都挑不出错。',
    fix: '一句话：**加速度由合力决定，方向也由合力决定，与速度方向无关**。自检动作：在受力图旁边画两个箭头——速度一个、加速度一个；凡是减速题，这两个箭头必须反向，画成同向就是符号错了。'
  },
  self: {
    ask: '老师会问：写 ΣF = ma 之前为什么非要先定正方向，等算出结果再看符号不就行了吗？',
    answer: '因为方程里每一项都是带符号的量，必须用同一把尺子去量。不定正方向，你没法判断阻力该写 +20 还是 −20，重力该写 +mg 还是 −mg；更麻烦的是最后解出一个负的 a，你分不清它表示「加速度朝后」还是「中间某步记错了公式」。定正方向这一步本身不给分，但它是唯一能保证后面每个符号都对的动作。小技巧：把加速度的方向取为正，方程里未知量的负号会最少，出错也就最少。'
  },
  en: {
    mis: {
      title: 'If the car moves forward, the acceleration must be forward too',
      think: 'The acceleration points the way the car goes, so a car moving forward must have a forward acceleration.',
      why: 'When pulling away it is exactly true: the velocity and the acceleration point the same way and you feel pushed back into the seat. Free fall and sliding down a smooth slope behave the same. In almost every "getting faster" question the statement holds, so it gets treated as a general rule.',
      breaks: 'A car travelling at 20 m s⁻¹ brakes and stops in 4 s. Taking forward as positive, a = (0 − 20)/4 = −5 m s⁻²: the velocity is +20 while the acceleration is −5, so they are in opposite directions. In terms of force, for a 1200 kg car the resultant is F = ma = 1200 × (−5) = −6000 N, and the minus sign means the resultant points backwards — which is what the resistance is doing. Writing +5 by mistake gives a 6000 N forward resultant, an engine the car does not have, with every line of arithmetic still correct.',
      fix: 'One line: **the resultant force fixes the acceleration, including its direction, and the velocity has nothing to do with it**. Self-check: draw two arrows beside the force diagram, one for velocity and one for acceleration; in any braking question they must point opposite ways, so both pointing the same way means a sign error.'
    },
    self: {
      ask: 'A teacher will ask: why fix a positive direction before writing ΣF = ma, instead of working out the numbers and sorting out the signs at the end?',
      answer: 'Because every term in the equation is a signed quantity and they all have to be measured with the same ruler. Without a chosen positive direction you cannot decide whether the resistance is +20 or −20, or whether the weight is +mg or −mg. Worse, when a negative a appears at the end you cannot tell whether it means "acceleration backwards" or "a formula was misquoted three lines up". Choosing the direction scores no marks by itself, but it is the one step that makes every later sign right. A useful habit: take the direction of the acceleration as positive, which leaves the fewest minus signs among the unknowns.'
    }
  }
},

/* ==================== 第 3 章 · 二维分解 ==================== */
3: {
  mis: {
    title: '分解完，原力和两个分量一起算进合力',
    think: '「斜向上 50 N 的拉力，拆出水平 43 N 和竖直 25 N，那它一共给了 43 + 25 + 50 = 118 N，加速度就按 118 N 算。」',
    why: '分解的本意就是「用一个力的两个分量代替它」，两个分量的效果加起来确实等于原力，所以在「这个力究竟有多大」这个问题上，把分量和原力一起算进去感觉是天经地义——它们确实是同一个力的全部效果。',
    breaks: '20 kg 的箱子，绳与水平成 30°，cos 30° = 0.866：水平分量 43.3 N，竖直分量 25.0 N，地面光滑。正确做法水平方向只有 43.3 N，a = 43.3/20 = 2.2 m s⁻²。若把 118 N 当水平合力，a = 118/20 = 5.9 m s⁻²，是正确值的 2.7 倍。竖直方向立刻露馅：R + 25.0 − 196 = 0 得 R = 171 N；若把 50 N 也算进竖直方向，R = 196 − 75 = 121 N，一个力被数了两遍。',
    fix: '一句话：**一个力只允许出现一次——要么整体用（配 cos θ），要么用它拆出的分量，两者不能同时进方程**。自检动作：写完方程，数一遍左边几项、再看受力图上画了几个箭头；项数比箭头多，就是有力量被重复计入了。'
  },
  self: {
    ask: '老师会问：斜面题为什么把轴选在「沿斜面」和「垂直斜面」，而不干脆用水平的 x、y？',
    answer: '因为建轴的目的不是好看，是**让未知量只落在一个方程里**。物块的加速度沿斜面，而垂直斜面方向它根本没离开面，所以那个方程里 a = 0，可以直接解出 R；沿斜面那个方程里只剩 mg sin θ、摩擦力、ma 三项。若用水平竖直建轴，加速度本身要拆成 a cos θ 和 a sin θ，R 也要拆成两个分量，两个方程各含两个未知量，非联立不可——计算量翻倍，出错点也翻倍。选轴的标准只有一条：**让加速度落在其中一根轴上**。'
  },
  en: {
    mis: {
      title: 'Adding the original force and its two components together',
      think: 'A 50 N pull at 30° resolves into 43 N horizontally and 25 N vertically, so it is giving 43 + 25 + 50 = 118 N and the acceleration should use 118 N.',
      why: 'Resolving is meant to replace one force by two equivalents, and the two components really do add up to the original force, so counting both the components and the original when asking "how big is this force" feels obviously right — they are all of its effect.',
      breaks: 'A 20 kg trolley on a smooth floor is pulled by a rope at 30° to the horizontal with 50 N, cos 30° = 0.866: the horizontal component is 43.3 N and the vertical one is 25.0 N. Correctly, the horizontal equation contains only 43.3 N, so a = 43.3/20 = 2.2 m s⁻². Using 118 N gives a = 118/20 = 5.9 m s⁻², 2.7 times too large. The vertical direction gives it away at once: R + 25.0 − 196 = 0 gives R = 171 N, but counting the 50 N as well gives R = 196 − 75 = 121 N — one force counted twice.',
      fix: 'One line: **each force appears once only — either whole, with a cos θ factor, or as its two components, never both**. Self-check: count the terms on the left of the equation against the arrows on the force diagram; more terms than arrows means a force has been double-counted.'
    },
    self: {
      ask: 'A teacher will ask: on a slope, why put the axes along and perpendicular to the plane instead of using horizontal and vertical x and y?',
      answer: 'Because the point of choosing axes is not tidiness, it is **getting each unknown into a single equation**. The block accelerates along the plane and never leaves the surface, so the perpendicular equation has a = 0 and gives R immediately, while the along-plane equation contains only mg sin θ, friction and ma. With horizontal and vertical axes the acceleration itself splits into a cos θ and a sin θ, R splits as well, and each equation carries two unknowns, so simultaneous equations become unavoidable — twice the algebra and twice the places to slip. The only rule for choosing axes is: **put the acceleration on one of them**.'
    }
  }
},

/* ==================== 第 4 章 · 摩擦方向 ==================== */
4: {
  mis: {
    title: '摩擦方向定了就不再变，一段路一个箭头画到底',
    think: '「物块沿斜面往上滑，摩擦朝下；等它滑下来，摩擦还是朝下——方向是斜面决定的，跟往哪边走没关系。」',
    why: '很多题里摩擦方向确实一直不变：刹车、推着箱子走、传送带上的木箱，运动方向自始至终一个样，摩擦自然从头到尾朝后。做熟了这些题，「摩擦方向看斜面（或看运动）」就成了固定印象。',
    breaks: '5 kg 物块在 30° 斜面上，μ = 0.3，g = 9.8。mg sin 30° = 24.5 N，μmg cos 30° = 0.3 × 42.4 = 12.72 N。上滑时摩擦沿斜面向下：24.5 + 12.72 = 37.2 N，a = 7.45 m s⁻²。下滑时摩擦沿斜面向上：24.5 − 12.72 = 11.8 N，a = 2.35 m s⁻²。同一物块、同一斜面，加速度差了 3 倍以上，全部差别只在一个符号上。',
    fix: '一句话：**每一个阶段都要重新判一次摩擦方向，问「此刻谁相对谁往哪滑」**。自检动作：在受力图上把摩擦箭头分段画，一段一个箭头；若一个箭头从起点拉到底，多半已经错了。'
  },
  self: {
    ask: '老师会问：为什么要先写垂直斜面方向的 ΣF = 0 解出 R，才能代进 μR，而不能直接写 μmg？',
    answer: '因为 R 是接触面之间的正压力，只有在「垂直于接触面方向再没有别的力」时它才恰好等于 mg。物块一放上斜面，垂直斜面方向的重力分量是 mg cos θ 而不是 mg，所以 R = mg cos θ；若还斜着拉一把，R 更小。跳过这个方程，等于偷偷假设了「正压力 = 重力」，而这个假设只在水平地面上成立。看后果：30°、μ = 0.3 时用 mg 顶替 mg cos θ，摩擦从 12.72 N 抬到 14.7 N，加速度从 2.35 掉到 1.96 m s⁻²——错了 17%，过程却看不出任何破绽。'
  },
  en: {
    mis: {
      title: 'Friction keeps one direction for the whole motion',
      think: 'The block slides up the plane, so friction acts down the plane; when it slides back down, friction still acts down the plane, because the slope decides the direction.',
      why: 'In many questions the friction direction really does stay fixed: braking, pushing a trolley, a box on a conveyor belt — the motion never reverses, so neither does the friction. After enough of those, "friction follows the slope, or follows the motion" hardens into a rule.',
      breaks: 'A 5 kg block on a 30° plane with μ = 0.3 and g = 9.8: mg sin 30° = 24.5 N and μmg cos 30° = 0.3 × 42.4 = 12.72 N. Sliding up, friction acts down the plane, giving 24.5 + 12.72 = 37.2 N and a = 7.45 m s⁻². Sliding down, friction acts up the plane, giving 24.5 − 12.72 = 11.8 N and a = 2.35 m s⁻². Same block, same slope, accelerations more than three times apart, the whole difference being one sign.',
      fix: 'One line: **decide the friction direction again for each stage by asking which body slides relative to which, and which way**. Self-check: draw the friction arrow stage by stage, one arrow per stage; a single arrow running from start to finish is almost certainly wrong.'
    },
    self: {
      ask: 'A teacher will ask: why solve ΣF = 0 perpendicular to the plane for R before using μR, instead of just writing μmg?',
      answer: 'Because R is the normal reaction between the surfaces, and it equals mg only when there is no other force perpendicular to the surface. Once the block is on a slope, the weight component perpendicular to the plane is mg cos θ, not mg, so R = mg cos θ; pull at an angle as well and R is smaller still. Skipping that equation silently assumes normal reaction equals weight, an assumption that holds on a horizontal floor only. The cost: at 30° with μ = 0.3, replacing mg cos θ by mg raises the friction from 12.72 N to 14.7 N and drops the acceleration from 2.35 to 1.96 m s⁻² — a 17% error with no visible flaw in the working.'
    }
  }
},

/* ==================== 第 5 章 · 连接体加速度 ==================== */
5: {
  mis: {
    title: '绳连着，加速度就是同一个量，连方向也一样',
    think: '「两个物体用一根绳连着，加速度当然是同一个数——大小一样、方向也一样，写方程时把 a 直接代进两式就对了。」',
    why: '「绳不伸长」这句话确实保证两者的位移、速度、加速度**大小**相等，而大多数连接体题（两个物体都沿水平方向被拖着走）里连方向都一致，矢量真的完全相同。这套做法在那些题里从没出过错。',
    breaks: 'A（3 kg）在光滑桌面上，绳过桌边定滑轮挂 B（2 kg）。整体法：19.6 = (3 + 2)a，a = 3.92 m s⁻²。这个 3.92 对 A 是水平向右，对 B 是竖直向下，两个矢量互相垂直，不能当同一个量用。若硬当同一个矢量，就会给 A 也安上竖直向下的加速度，于是竖直方向写出 29.4 − R = 3 × 3.92，R = 17.6 N 而不是 29.4 N——一个稳稳放在桌面上的木块凭空少了一半支持力。换成动滑轮更明显：绳长守恒给出 B 的加速度是 A 的两倍，那时连大小都不共享。',
    fix: '一句话：**共享的只有加速度的大小，方向各沿自己的路径**。自检动作：给每个物体单独画一个加速度箭头；箭头方向不同，就说明它们是两个矢量，只能各写各的方程、共用一个字母 a。'
  },
  self: {
    ask: '老师会问：为什么先要把两个物体当成一个整体求 a，而不是直接分别写两个方程联立解出来？',
    answer: '两条路都能到答案，但整体法的方程里张力作为内力已经自动抵消，只剩「外部力 = 总质量 × a」一个未知量，一步出 a；分别写会得到两条各含 a 和 T 的方程，必须先消元才能求 a。真正的理由是：你对系统内部发生什么没有兴趣，只想知道它整体怎么动，而张力正是内部的事。推荐的顺序是先整体求 a、再隔离求 T，因为 a 是所有物体共用的，T 只属于一侧。物体变成三个、或者桌面粗糙有摩擦时，这个顺序的价值会立刻显现——联立规模翻倍，出错面也翻倍。'
  },
  en: {
    mis: {
      title: 'Joined by a string means one single acceleration, direction included',
      think: 'The two bodies are joined by a string, so the acceleration is one quantity — same magnitude and same direction — and the same a can go straight into both equations.',
      why: 'An inextensible string really does guarantee equal magnitudes of displacement, velocity and acceleration, and in most connected-particle questions (two trolleys towed along the same horizontal line) even the directions agree, so the vectors genuinely are identical. That method has never once failed in those questions.',
      breaks: 'A (3 kg) on a smooth table is joined by a string over the table edge to a hanging B (2 kg). Treating them as one system: 19.6 = (3 + 2)a, so a = 3.92 m s⁻². For A that 3.92 is horizontal, for B it is vertical — perpendicular vectors that cannot be the same quantity. Forcing them to be one vector gives A a vertical acceleration too, so vertically 29.4 − R = 3 × 3.92, giving R = 17.6 N instead of 29.4 N: a block resting on a table loses half its normal reaction. A movable pulley is even clearer — conservation of string length makes the acceleration of B twice that of A, so not even the magnitudes are shared.',
      fix: 'One line: **only the magnitude is shared; each body accelerates along its own path**. Self-check: draw a separate acceleration arrow for each body; arrows in different directions mean two vectors, so two equations sharing one letter a.'
    },
    self: {
      ask: 'A teacher will ask: why find a from the whole system first, rather than writing the two separate equations and solving them simultaneously?',
      answer: 'Both routes reach the answer, but in the whole-system equation the tension is internal and cancels, leaving one unknown in "external force = total mass × a", so a drops out in a single step. Two separate equations each contain a and T, so a has to be eliminated first. The real reason is that you are not interested in what happens inside the system, only in how it moves as a whole, and the tension is precisely an internal matter. The recommended order is whole system for a, then one body for T, because a is shared by everything while T belongs to one side. With three bodies, or with a rough table, the value of that order becomes obvious: simultaneous equations double in size and so do the places to go wrong.'
    }
  }
},

/* ==================== 第 6 章 · 变加速与微积分 ==================== */
6: {
  mis: {
    title: '不管加速度变不变，四条式子代进去总能算出个数',
    think: '「公式就那四条，题目没说不能用，把已知数代进去算出来就是个答案，谁还管 a 是不是常数。」',
    why: '前五章几十道题都是这么做的，而且一次没错——在匀加速题里，那四条式子确实是万能钥匙，「看到运动学就代公式」被训练成了条件反射，这个反射本身是有功劳的。',
    breaks: 'a = 6t − 4 m s⁻²，t = 0 时 v = 3 m s⁻¹、s = 0，求 t = 2 s 的位移。正确做法积两次得 s = t³ − 2t² + 3t，t = 2 时 s = 6 m。硬套 s = ut + ½at²：取 a(0) = −4 得 6 − 8 = −2 m；取 a(2) = 8 得 6 + 16 = 22 m；取区间平均 a = 2 得 6 + 4 = 10 m。三个答案互不相同，没有一个等于 6 m——这不是「代错了数」，而是 a 不是常数时，那条式子根本没有唯一的代法，它的前提已经塌了。',
    fix: '一句话：**先看 a 是不是常数；不是常数就换成积分，或用 a = v dv/ds 把 t 消掉**。自检动作：题干一出现 t²、t³、√v、「阻力与速度成正比」，立刻把四条匀加速式子划掉，改走微积分。'
  },
  self: {
    ask: '老师会问：积分得到 v(t) 之后，为什么回答位移时必须再积一次，而不能拿 v 乘时间？',
    answer: '因为 v × t 只对恒定的 v 成立。位移的定义是速度对时间的累积 s = ∫v dt；速度在变的时候，任何「挑一个 v 去乘时间」都只是近似，挑哪个 v 就决定了近似偏向哪一头。还是那道 a = 6t − 4：0 到 2 s 内 v 从 3 涨到 7，用 v(0) = 3 乘 2 得 6 m（碰巧对了），用 v(2) = 7 乘 2 得 14 m，用平均 5 乘 2 得 10 m，真值是 6 m。所以规则很清楚：给了 a 或 v 的表达式，位移只能积分；只有确认了「匀加速」，才轮到 (u + v)t/2 出场。'
  },
  en: {
    mis: {
      title: 'The four formulae will produce a number no matter what the acceleration does',
      think: 'There are only four formulae, the question does not forbid them, so put the numbers in and whatever comes out is the answer — who checks whether a is constant?',
      why: 'Five chapters and dozens of questions have been done exactly this way without a single failure. In constant-acceleration questions the four formulae really are a master key, and "see kinematics, substitute a formula" has been trained into a reflex that has earned its keep.',
      breaks: 'With a = 6t − 4 m s⁻², v = 3 m s⁻¹ and s = 0 at t = 0, find the displacement at t = 2 s. Done properly, integrating twice gives s = t³ − 2t² + 3t and s = 6 m at t = 2. Forcing s = ut + ½at²: with a(0) = −4 it gives 6 − 8 = −2 m, with a(2) = 8 it gives 6 + 16 = 22 m, with the average a = 2 it gives 6 + 4 = 10 m. Three different answers, none of them 6 m — not through bad arithmetic, but because when a is not constant that formula has no single valid substitution; its premise has collapsed.',
      fix: 'One line: **check first whether a is constant; if not, integrate, or use a = v dv/ds to eliminate t**. Self-check: the moment t², t³, √v or "resistance proportional to speed" appears, cross out the four constant-acceleration formulae and switch to calculus.'
    },
    self: {
      ask: 'A teacher will ask: once v(t) has been found by integrating, why integrate again for displacement instead of multiplying v by the time?',
      answer: 'Because v × t is valid only for constant v. Displacement is defined as the accumulation of velocity, s = ∫v dt; when v is changing, any "pick a v and multiply by the time" is an approximation, and which v you pick decides which way it errs. Take a = 6t − 4 again: over 0 to 2 s, v rises from 3 to 7, so v(0) × 2 = 6 m (right by luck), v(2) × 2 = 14 m, the average 5 × 2 = 10 m, and the true value is 6 m. The rule is therefore clear: given an expression for a or v, displacement comes only from integrating; only after constant acceleration is confirmed does (u + v)t/2 come into play.'
    }
  }
},

/* ==================== 第 7 章 · 动量守恒与动能不守恒 ==================== */
7: {
  mis: {
    title: '动量守恒了，动能自然也不会少',
    think: '「碰撞前后动量守恒，能量又不能凭空消失，那动能当然也守恒——两个守恒律是一回事，写一个式子就够。」',
    why: '在完全弹性碰撞里两者确实同时守恒：钢球对撞、气体分子，题目一旦写了「弹性」两个字，动量和动能两个式子都成立，而且在那些题里用动能检验答案特别灵。于是「弹性」被当成了碰撞的默认设定。',
    breaks: '3 kg 以 4 m s⁻¹ 撞上静止的 1 kg，碰后粘在一起。动量：3 × 4 = 12 kg m s⁻¹，碰后 (3 + 1)v = 12，得 v = 3 m s⁻¹，动量一分不少。动能：碰前 ½ × 3 × 4² = 24 J，碰后 ½ × 4 × 3² = 18 J，少了 6 J。若强行让动能也守恒，½ × 4 × v² = 24 给出 v = 3.46 m s⁻¹，与动量要求的 3 m s⁻¹ 直接打架——两个式子不可能同时成立，说明「粘在一起」这个条件已经把动能守恒排除掉了。',
    fix: '一句话：**动量守恒是定律，动能守恒只是特例**。自检动作：题干里出现「粘在一起 / 嵌进去 / 一起运动」，先在纸上写「动能损失」，然后只写动量一个等式，别再写动能等式。'
  },
  self: {
    ask: '老师会问：判断动量守不守恒，为什么只看「碰撞那一小段时间内外力的冲量能否忽略」，而不看整段运动的始终？',
    answer: '因为动量守恒的真身是 Ft = Δp：只要外力的冲量 Ft 足够小，Δp 就约等于零。碰撞只持续千分之几秒，摩擦力哪怕有几百牛，乘上 0.002 s 也不到 1 N s，相比 12 kg m s⁻¹ 完全可以扔掉。而「滑行 20 m 才停」那一段，5 N 的摩擦乘 4 s 就是 20 N s，冲量根本扔不掉，动量当然不守恒。所以守不守恒不是「有没有外力」，而是「外力作用了多久」——这也解释了为什么同一道题里，碰撞瞬间用动量守恒，碰完之后的滑行必须改用动能定理。'
  },
  en: {
    mis: {
      title: 'If momentum is conserved, kinetic energy cannot be lost either',
      think: 'Momentum is conserved before and after the collision and energy cannot vanish, so kinetic energy is conserved as well — the two laws are the same thing, one equation is enough.',
      why: 'In a perfectly elastic collision both really are conserved: steel balls, gas molecules, and any question that says elastic lets you use both equations, with kinetic energy being an especially quick check. So elastic ends up treated as the default kind of collision.',
      breaks: 'A 3 kg body at 4 m s⁻¹ hits a stationary 1 kg body and they stick together. Momentum: 3 × 4 = 12 kg m s⁻¹, so (3 + 1)v = 12 and v = 3 m s⁻¹ — nothing lost. Kinetic energy: ½ × 3 × 4² = 24 J before, ½ × 4 × 3² = 18 J after, a loss of 6 J. Forcing kinetic energy to be conserved, ½ × 4 × v² = 24 gives v = 3.46 m s⁻¹, in direct conflict with the 3 m s⁻¹ that momentum demands. The two equations cannot both hold, which shows that sticking together has already ruled out conservation of kinetic energy.',
      fix: 'One line: **momentum conservation is a law, kinetic energy conservation is a special case**. Self-check: the words stick together, embed or move together mean write down "kinetic energy is lost" and use the momentum equation only.'
    },
    self: {
      ask: 'A teacher will ask: why does conservation of momentum depend only on whether the impulse of external forces during the short collision can be ignored, and not on the whole motion?',
      answer: 'Because the real content of momentum conservation is Ft = Δp: as long as the impulse Ft of the external forces is small enough, Δp is approximately zero. A collision lasts a few thousandths of a second, so even a friction force of several hundred newtons acting for 0.002 s gives less than 1 N s, negligible against 12 kg m s⁻¹. In the subsequent 20 m slide, by contrast, 5 N of friction acting for 4 s gives 20 N s, which cannot be ignored and momentum is not conserved. Conservation therefore depends not on whether external forces exist but on how long they act — which is why in one question the collision itself uses momentum while the sliding afterwards must use the work-energy principle.'
    }
  }
},

/* ==================== 第 8 章 · 功的方向性 ==================== */
8: {
  mis: {
    title: '力从头到尾都在，就以为它一定做了功',
    think: '「人扛着箱子在水平地面上走 10 m，重力一直压在箱子上，地面一直托着它——力用了一路，功当然也算一路，力越大、走得越远，做的功越多。」',
    why: '这个直觉在很多场合完全成立：提着一箱书上楼，重力确实做负功、你的提力做正功，而且力越大、楼层越高，功越大；把箱子往下放，重力的功又是正的。凡是作用点沿着力的方向真正移动的场合，「功 = 力 × 距离」都是对的，扛东西累也是真的累——只不过那份累来自你手臂内部的肌肉做功，与箱子受的重力做功不是同一笔账。',
    breaks: '一只 20 kg 的箱子（重 196 N）被水平匀速搬动 10 m。重力竖直向下、位移水平，夹角 90°，W = 196 × 10 × cos 90° = 0 J；地面支持力同样垂直位移，也是 0 J。若按「力 × 距离」记，重力 1960 J、支持力 1960 J，合功 3920 J —— 一只匀速运动的箱子凭空收进近 4 kJ，动能却一点没变，这笔能量既没有来源也没有去处。考场上的代价很具体：题目问「搬箱水平走 10 m，重力做功多少」，写 1960 J 得 0 分，正确答案是 0 J。',
    fix: '一句话：**力要做功，作用点必须在力自己的方向上真有位移（W = Fd cos θ，夹角 90° 就得 0）**。自检动作：对受力图上每一个力单独画一条它的方向线，看作用点在这条线上有没有挪动；没挪动就直接写 0 J，不要写 Fd。'
  },
  self: {
    ask: '老师会问：物块沿斜面下滑，支持力 R 一路都压在物块上，为什么它的功是零，而跟它同源的摩擦力却做了负功？',
    answer: '因为做功只问一件事：力与作用点位移的夹角。R 垂直于接触面，而物块是贴着面滑的，位移落在面内，所以位移与 R 垂直，cos 90° = 0，功恰好为零；摩擦力沿接触面，与位移共线反向，cos 180° = −1，功就是负的。两者同出于「接触」，但方向不同，结果自然不同——同源不等于同结果。可以反证一下：假如 R 真的做了功，斜面上就会凭空多出一份正功，物块下滑的动能将超过重力势能的减少量，那就等于斜面在给它供能，整条能量收支线就断了。'
  },
  en: {
    mis: {
      title: 'If the force is there the whole way, it must be doing work',
      think: 'Someone carries a box 10 m across a level floor. Gravity presses on the box the whole way and the floor holds it up the whole way, so both forces are working all along — the bigger the force and the longer the walk, the more work is done.',
      why: 'The intuition holds in plenty of cases: carrying a box of books upstairs, gravity really does do negative work and your lifting force positive work, and a bigger force or a taller building means more work. Lower the box and gravity does positive work. Wherever the point of application genuinely moves along the force, "work equals force times distance" is right, and carrying a heavy box really is tiring — it is just that the tiredness comes from muscles doing work inside your arms, not from the weight doing work on the box.',
      breaks: 'A 20 kg box (weight 196 N) is carried 10 m at constant velocity on the level. Gravity acts vertically downwards and the displacement is horizontal, an angle of 90°, so W = 196 × 10 × cos 90° = 0 J; the normal reaction from the floor is also perpendicular to the displacement, so it too does 0 J. Using force times distance instead gives 1960 J from gravity and 1960 J from the reaction, a total of 3920 J — nearly 4 kJ appearing in a box moving at constant speed, with no change in kinetic energy and no source for the energy. The mark scheme is blunt: asked how much work gravity does in that 10 m walk, 1960 J scores 0 and 0 J scores full marks.',
      fix: 'One line: **a force does work only if its point of application really moves along the force (W = Fd cos θ, and an angle of 90° gives 0)**. Self-check: for every arrow on the force diagram, draw its line of action and ask whether the point of application slides along that line; if it does not, write 0 J rather than Fd.'
    },
    self: {
      ask: 'A teacher will ask: a block slides down a slope and the normal reaction R presses on it all the way, so why does R do no work while the friction, which comes from the same contact, does negative work?',
      answer: 'Because work asks one question only: the angle between the force and the displacement of its point of application. R is perpendicular to the surface and the block slides along the surface, so the displacement lies in the surface and is perpendicular to R: cos 90° = 0 and the work is exactly zero. Friction lies along the surface and is collinear with the displacement but opposite to it, so cos 180° = −1 and the work is negative. Both come from the same contact but point different ways, and the same origin does not mean the same result. A proof by contradiction settles it: if R really did work, the slope would inject extra positive energy, the kinetic energy gained would exceed the potential energy lost, and the energy balance would break — the slope would be acting as a source.'
    }
  }
},

/* ==================== 第 9 章 · 功率与最大速度 ==================== */
9: {
  mis: {
    title: '恒定功率 ⇒ 恒定驱动力 ⇒ 一路匀加速到最大速度',
    think: '「功率恒定，P = Fv，那驱动力 F 就是恒定的；驱动力恒定，加速度就恒定，所以汽车从起步到最大速度是匀加速过去的。」',
    why: '匀加速的起步我们天天见，推背感在那几秒里确实稳定；而 P = Fv 写成等式后又像个「P 定、F 也定」的式子。两件事一拼，匀加速的印象就被坐实了，平时做题也很少有人去追问 F 到底随不随 v 变。',
    breaks: '1200 kg 的车，恒定功率 24 kW，阻力恒为 800 N。v = 10 m s⁻¹ 时：F = 24000/10 = 2400 N，合力 1600 N，a = 1.33 m s⁻²。v = 20 m s⁻¹ 时：F = 1200 N，合力 400 N，a = 0.33 m s⁻²。v = 30 m s⁻¹ 时：F = 800 N，合力为零，a = 0，到顶了。同样是恒定功率，加速度从 1.33 一路掉到 0：速度每涨一点，能分给加速的力就少一点，这就是为什么真车的加速表前段陡、后段越来越平。',
    fix: '一句话：**恒定功率下驱动力与速度成反比，加速度一路递减，最后趋近于零**。自检动作：算出最大速度后回代两个速度（比如 10 与 20 m s⁻¹）看 a 是否明显变小；若两个 a 相等，你算的其实是恒定驱动力，不是恒定功率。'
  },
  self: {
    ask: '老师会问：为什么「最大速度」一定对应「驱动力 = 阻力」，而不是对应「功率达到最大」？',
    answer: '因为功率是题给的条件，恒定就是恒定，它不是随速度变化的那个量。速度要再涨，必须有向前的合力；而 F驱 = P/v，v 越大 F驱 越小，一旦它掉到与阻力相等，合力为零、加速度为零，速度就再也涨不上去——这个值就是最大速度。所以标志是 a = 0，也就是 F驱 = 全部阻力，而不是 P 取到最大。顺带解决一类常见追问：上坡、逆风、拖挂车都只是往「阻力」那一栏加项，v = P ÷ 总阻力 这条式子纹丝不动。'
  },
  en: {
    mis: {
      title: 'Constant power means constant driving force, so the car accelerates uniformly',
      think: 'The power is constant and P = Fv, so the driving force is constant; a constant driving force means constant acceleration, so the car accelerates uniformly all the way to its maximum speed.',
      why: 'Uniform acceleration when pulling away is something we see daily, and the push in the back really is steady for those few seconds; written as an equation, P = Fv looks like a statement that both P and F are fixed. Put the two together and the uniform-acceleration picture feels established, and few questions ever ask whether F changes with v.',
      breaks: 'A 1200 kg car has constant power 24 kW and constant resistance 800 N. At v = 10 m s⁻¹: F = 24000/10 = 2400 N, resultant 1600 N, a = 1.33 m s⁻². At v = 20 m s⁻¹: F = 1200 N, resultant 400 N, a = 0.33 m s⁻². At v = 30 m s⁻¹: F = 800 N, zero resultant, a = 0 and that is the ceiling. With the same constant power the acceleration falls from 1.33 to 0: every extra bit of speed leaves less force for accelerating, which is why a real car pulls hardest low down and flattens out higher up.',
      fix: 'One line: **at constant power the driving force is inversely proportional to speed, so the acceleration falls steadily towards zero**. Self-check: after finding the maximum speed, substitute two speeds (say 10 and 20 m s⁻¹) and confirm that a is clearly smaller at the higher one; equal values of a mean constant driving force, not constant power.'
    },
    self: {
      ask: 'A teacher will ask: why does maximum speed correspond to driving force equals resistance, rather than to maximum power?',
      answer: 'Because the power is given in the question and does not change with speed, so it cannot be the thing that sets the maximum. For the speed to rise further there must be a forward resultant; but F_drive = P/v, so the faster it goes the smaller the driving force, and once it falls to equal the resistance the resultant is zero, the acceleration is zero, and the speed can rise no further — that value is the maximum speed. The marker is therefore a = 0, that is F_drive equal to all the resistance, not P reaching a maximum. This also settles a common follow-up: a slope, a headwind or a trailer only adds terms to the resistance column, and v = P ÷ total resistance is unchanged.'
    }
  }
}

};
