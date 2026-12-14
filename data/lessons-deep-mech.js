/* ============================================================
   lessons-deep-mech.js — 力学深度块（自动生成，勿手改）
   ------------------------------------------------------------
   生成器：tools/gen-depth-mech.py
   每章六块：变式演算 / 取舍表 / 高频错法 / 考场动作 / 自测 / 迁移。
   由 app.js 的 withExtra() 追加到章末，中英逐块对应。
   ============================================================ */
window.LESSONS_EXTRA = window.LESSONS_EXTRA || {};
window.LESSONS_EXTRA.mech = window.LESSONS_EXTRA.mech || {};
(function () {
  var ZH = {
  "1": [
    {
      "t": "worked",
      "title": "变式：把反应时间也算进去",
      "body": "司机以 25 m/s 行驶，发现险情后 0.6 s 才踩下刹车，之后以 8 m/s² 均匀减速。求从发现险情到停下的距离；再把初速度加倍重算一次，比较两个结果。",
      "steps": [
        "① 反应段还没刹车，a = 0：s₁ = 25 × 0.6 = 15 m。这一段常被整段漏掉。",
        "② 刹车段缺 t，用 v² = u² + 2as：0 = 25² + 2 × (−8) × s₂，得 s₂ = 625 ÷ 16 ≈ 39.1 m。",
        "③ 合计 54.1 m；反应段只占 15 m，约 28%。",
        "④ 初速度加倍（50 m/s）：反应段 30 m；刹车段 2500 ÷ 16 ≈ 156.3 m；合计 186.3 m。",
        "⑤ 比较 186.3 ÷ 54.1 ≈ 3.4 倍——不是 2 倍，因为刹车距离 ∝ v²，反应距离只 ∝ v。"
      ],
      "answer": "停车距离 **54.1 m**；速度翻倍后涨到 **186 m**，约 3.4 倍。**这条非线性关系，才是限速真正管用的理由，而不是限反应时间。**"
    },
    {
      "t": "table",
      "title": "四种问法，四种第一步",
      "head": [
        "题里给的是",
        "第一步",
        "最容易漏的"
      ],
      "rows": [
        [
          "反应时间 + 减速度",
          "先补一段匀速，再算刹车",
          "反应段也有位移"
        ],
        [
          "首末速度 + 位移",
          "v² = u² + 2as，不必求 t",
          "硬求时间，多算一步多一个错"
        ],
        [
          "v–t 图象",
          "斜率读 a，面积读 s",
          "轴下方的面积要取负"
        ],
        [
          "竖直上抛",
          "整段用 a = −g（g 按题给），或分上下两段",
          "最高点 v = 0，但 a 仍是 −g"
        ]
      ],
      "notes": "这张表只解决「第一步」。真正决定对错的是正方向与「能不能分段」两条。"
    },
    {
      "t": "misconception",
      "title": "「加速度是负的，就是在减速」",
      "think": "「a < 0 说明车在减速吧？」",
      "why": "教材例题常取前进为正，减速度写成负数，看多了就把「负号」和「变慢」绑在了一起。",
      "breaks": "取向下为正，自由落体的 a = +9.8，却越落越快；取向上为正，同一个 a = −9.8 在下落时是在加速。同一辆车，取左为正时向右加速是 a > 0，改取右为正又变成 a < 0。",
      "fix": "判断加速还是减速只看 **a 与 v 是否同号**，不看 a 本身的正负。落笔前先把所选的正方向写出来。"
    },
    {
      "t": "steps",
      "title": "考场动作：运动学题的六步",
      "items": [
        "① 画时间轴，把每段的 u、v、a、s、t 标在段上，缺的空着。",
        "② 在纸上写出正方向；反方向的量一律带负号代入公式。",
        "③ 每段只用一个式子，优先选「不含本题不需要的那个量」的。",
        "④ 代值前先估量级：20 m/s 的轿车 4 s 内停下，位移应在几十米。",
        "⑤ 单位统一到 m、s、m/s、m/s²；km/h 先除以 3.6。",
        "⑥ 有效数字随题目：给两位就答两位（54 m，而不是 54.137 m）。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "一辆车以 15 m/s 行驶，减速度 3 m/s²。(a) 多久停下？(b) 停下前走多远？",
      "a": "(a) 0 = 15 − 3t，得 t = 5 s；(b) s = (15 + 0) ÷ 2 × 5 = 37.5 m，与 v² = u² + 2as 一致。若你算出 75 m，多半是漏了式中那个 ½。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "这一章的四个式子有一个前提",
      "body": "四式全部默认 **a 恒定**。一旦力在变（弹簧、空气阻力、恒定功率的汽车），a 就随时间变，只能回到 a = dv/dt、v = dx/dt 用微积分——那是第 6 章。判断能不能用本章公式，先问一句：**整个过程中加速度是同一个数吗？**"
    }
  ],
  "2": [
    {
      "t": "worked",
      "title": "变式：电梯里的体重计",
      "body": "质量 60 kg 的人站在电梯内的体重计上。电梯先以 2 m/s² 向上加速，随后以 2 m/s² 向下加速。分别求两次的读数（g = 9.8）。",
      "steps": [
        "① 圈人：只受两个力，重力 588 N 向下、支持力 R 向上。",
        "② 定正方向：向上为正。",
        "③ 向上加速：R − 588 = 60 × 2，得 R = 708 N。",
        "④ 向下加速：a = −2，R − 588 = 60 × (−2)，得 R = 468 N。",
        "⑤ 匀速或静止：a = 0，R = 588 N；自由下落时 R = 0，即完全失重。"
      ],
      "answer": "读数依次为 **708 N、468 N**（匀速则 588 N）。体重计读的是**支持力**，不是重力——重力始终是 588 N，一点没变。"
    },
    {
      "t": "table",
      "title": "一维受力图清单",
      "head": [
        "情形",
        "要画的力",
        "最常漏的"
      ],
      "rows": [
        [
          "水平推箱子",
          "重力、支持力、推力、摩擦",
          "摩擦方向（阻碍相对滑动）"
        ],
        [
          "绳子竖直吊起",
          "重力、绳张力",
          "加速时 T ≠ mg"
        ],
        [
          "电梯里的人",
          "重力、支持力",
          "把 R 直接当成 mg"
        ],
        [
          "斜面上静止",
          "重力、支持力、摩擦",
          "摩擦力沿斜面向上，不是向下"
        ]
      ],
      "notes": "画完数一遍：每个力都要能回答「谁施的」。答不上来的力，多半是虚构的。"
    },
    {
      "t": "misconception",
      "title": "「支持力永远等于重力」",
      "think": "「物体放在桌上，支持力当然等于重力，都是 mg。」",
      "why": "静止在水平面的情形确实是 mg，题做多了就变成了条件反射。",
      "breaks": "电梯加速时 R = m(g + a)；斜面上 R = mg cosθ；用斜向上的力拉时 R = mg − F sinα。一律写成 mg，电梯题直接差 120 N，斜面题整个摩擦项都错。",
      "fix": "不要「写」R = mg，而是**由该方向的方程解出 R**。只有 a = 0 且没有其他竖直力时，它才碰巧等于 mg。"
    },
    {
      "t": "steps",
      "title": "考场动作：F = ma 的五步",
      "items": [
        "① 圈一个物体（只一个），在旁写它的质量。",
        "② 画受力图：箭头都从重心出发，标注「谁施的力」。",
        "③ 定正方向，通常取加速度方向，这样 a 恒为正。",
        "④ 写 ΣF = ma；若未知量是 R 或 T，先问这个方向有没有加速度。",
        "⑤ 回读题目：问的是「读数」「合力」还是「某个力」？三者不是一个数。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "5 kg 的物体挂在绳上，以 3 m/s² 向上加速。求张力。(b) 改为匀速上升时张力是多少？（g = 9.8）",
      "a": "(a) T − 49 = 5 × 3，得 T = 64 N；(b) a = 0，T = 49 N。加速时绳必须多使劲，这正是 T ≠ mg 的来源。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "一维只是特例",
      "body": "这里所有力都躺在一条线上，一个正负号就能表达方向。只要出现斜面、或者绳与水平成角，就得把力拆成两个分量，方程从一条变两条——第 3 章。判断标准很简单：**所有力是否共线。**"
    }
  ],
  "3": [
    {
      "t": "worked",
      "title": "变式：斜面上「静得住」的范围",
      "body": "质量 10 kg 的箱子放在 30° 斜面上，用沿斜面向上的力 F 拉住，箱子保持静止，μ = 0.4。求 F 的取值范围（g = 9.8）。",
      "steps": [
        "① 取沿斜面向上为 x 正方向，垂直斜面向上为 y。",
        "② 重力分量：沿斜面向下 98 sin30° = 49 N；垂直压向斜面 98 cos30° ≈ 84.9 N。",
        "③ 支持力 R = 84.9 N，最大静摩擦 μR = 0.4 × 84.9 ≈ 34.0 N。",
        "④ 将要下滑时，摩擦向上：F + 34.0 = 49，得 F ≈ 15 N（下限）。",
        "⑤ 将要上滑时，摩擦向下：F = 49 + 34.0 ≈ 83 N（上限）。"
      ],
      "answer": "**15 N ≤ F ≤ 83 N**。多数人只算出一端，因为默认「摩擦一定朝上」——摩擦永远反抗「将要发生的相对滑动」，方向随趋势翻转。"
    },
    {
      "t": "table",
      "title": "分量速查：先写 θ 是哪两个方向的夹角",
      "head": [
        "力与轴的关系",
        "沿轴分量",
        "垂直分量"
      ],
      "rows": [
        [
          "重力，斜面倾角 θ（沿斜面向下为轴）",
          "mg sinθ",
          "mg cosθ"
        ],
        [
          "拉力 F 与水平成 α（水平为轴）",
          "F cosα",
          "F sinα"
        ],
        [
          "支持力（垂直斜面）",
          "0",
          "R"
        ],
        [
          "摩擦力（贴着面）",
          "F = μR",
          "0"
        ]
      ],
      "notes": "只记一条：与轴夹角为 θ 的力，沿轴取 cos、垂直取 sin。先写清 θ 夹在哪两条线之间，再套公式。"
    },
    {
      "t": "misconception",
      "title": "cos 与 sin 互换",
      "think": "「斜面上重力的分量不就是 mg cosθ 沿斜面吗？」",
      "why": "课本里 R = mg cosθ 出现频率极高，久而久之把 cos 记成了「斜面专用」。",
      "breaks": "沿斜面下滑的分量是 mg sinθ。θ = 0 时斜面变水平，sinθ = 0，物体不该自己滑起来——用这个极限一验就知道。互换后，30° 斜面上 49 N 会被算成 84.9 N，摩擦力与 F 全错。",
      "fix": "用两个极限自检：θ → 0（水平面）时沿面分量应为 0；θ → 90°（竖直面）时沿面分量应为 mg。"
    },
    {
      "t": "steps",
      "title": "考场动作：二维题的六步",
      "items": [
        "① 先选轴：平衡题用水平/竖直，斜面题用沿面/垂直面。",
        "② 把每个斜力拆成两个分量，写在受力图旁，不要在脑子里算。",
        "③ 垂直方向通常 ΣF = 0（物体不离开面），先解出 R。",
        "④ 沿面方向写 ΣF = ma；静止或匀速时 a = 0。",
        "⑤ 摩擦方向先假设，算出负值说明假设反了，取反向重算。",
        "⑥ 答案给区间而不是单值：能静住的 F 往往是一段范围。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "20 kg 的箱子在水平面上，用与水平成 30°、大小 100 N 的力斜向上拉，μ = 0.3。求支持力与摩擦力（g = 9.8）。",
      "a": "竖直方向：R + 100 sin30° = 196，得 R = 146 N；摩擦 = 0.3 × 146 ≈ 43.8 N。若直接用 μmg = 58.8 N，就漏掉了斜拉把物体「提轻」的那 50 N。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "两条方程不够用的时候",
      "body": "二维问题里每个物体只有两条方程。一旦两个物体用绳连在一起，未知量（两个加速度加一个张力）就超过方程数，必须分别列式再联立——第 5 章。判断标准：**未知量个数大于 2。**"
    }
  ],
  "4": [
    {
      "t": "worked",
      "title": "变式：先判断滑不滑，再算加速度",
      "body": "质量 8 kg 的箱子放在 25° 斜面上，μ = 0.5。判断它是否滑动；若滑动求加速度。再把 μ 改为 0.3 重算（g = 9.8）。",
      "steps": [
        "① 沿斜面向下的重力分量：78.4 sin25° ≈ 33.1 N。",
        "② 支持力 R = 78.4 cos25° ≈ 71.1 N，最大静摩擦 μR = 0.5 × 71.1 ≈ 35.5 N。",
        "③ 33.1 < 35.5，所以静止；此时实际静摩擦取 33.1 N，不是 35.5 N。",
        "④ μ = 0.3 时最大摩擦约 21.3 N < 33.1 N，开始滑动。",
        "⑤ 滑动后 a = (33.1 − 21.3) ÷ 8 ≈ 1.5 m/s²。",
        "⑥ 快判法：tan25° ≈ 0.47 < 0.5 不滑；tan25° > 0.3 则滑。"
      ],
      "answer": "25° 时**静止**，静摩擦 33.1 N；μ 降到 0.3 后以约 **1.5 m/s²** 下滑。斜面滑不滑，只需比较 **tanθ 与 μ**。"
    },
    {
      "t": "table",
      "title": "静摩擦还是滑动摩擦：三种状态三种算法",
      "head": [
        "状态",
        "怎么算",
        "注意"
      ],
      "rows": [
        [
          "静止且未到临界",
          "由平衡方程反解，0 ≤ F ≤ μR",
          "不要直接写 μR"
        ],
        [
          "临界（将滑未滑）",
          "取等号 F = μR",
          "等号只在这一刻成立"
        ],
        [
          "已经滑动",
          "F = μR（动摩擦）",
          "方向与相对滑动相反"
        ],
        [
          "随传送带同速",
          "无相对滑动趋势，F = 0",
          "最常被误判成 μR"
        ]
      ],
      "notes": "先判状态再套式子。顺序反了，后面每一步都在错的前提上算。"
    },
    {
      "t": "misconception",
      "title": "「摩擦力总是阻碍运动」",
      "think": "「摩擦力一定和运动方向相反。」",
      "why": "推箱子的题最多，摩擦向后就成了定式。",
      "breaks": "传送带上刚放下的箱子，摩擦向前带着它加速；人走路靠地面摩擦向前；斜面上将向上滑时，摩擦向下。三种情形里摩擦都与「运动」同向或反向不一。",
      "fix": "只问一句：**接触面之间，谁相对谁想往哪动？** 摩擦指向这个趋势的反方向，与「物体相对地面怎么动」无关。"
    },
    {
      "t": "steps",
      "title": "考场动作：摩擦题的六步",
      "items": [
        "① 先问这个面光不光滑，不光滑才有 μR。",
        "② 判状态：静止、临界、滑动，三者算法不同。",
        "③ 求 R：垂直方向合力为零，斜面上是 mg cosθ。",
        "④ 静摩擦由平衡方程解，再检查是否超过 μR。",
        "⑤ 动摩擦直接用 μR，方向与相对滑动相反。",
        "⑥ 算出的摩擦若大于 μR，说明「静止」的假设错了，回到第 ④ 步改判。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "12 kg 的箱子在水平面上，受 40 N 水平推力，μ = 0.25。(a) 会不会动？(b) 摩擦力多大？(g = 9.8)",
      "a": "R = 117.6 N，最大静摩擦 29.4 N；40 > 29.4，所以滑动。(b) 滑动后摩擦 = 29.4 N，合力 10.6 N，a ≈ 0.88 m/s²。若答「40 N」，是把推力当成了摩擦。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "摩擦把能量变成了热",
      "body": "摩擦力做的功是负的，那部分机械能没有消失，而是变成了热。第 8 章会把这件事写成账：动能变化 = 重力做功 − 摩擦做功。现在只需记住：**只要题目里出现 μ 和距离，就一定会有一个能量项。**"
    }
  ],
  "5": [
    {
      "t": "worked",
      "title": "变式：滑轮两侧（Atwood 机）",
      "body": "3 kg 与 5 kg 挂在定滑轮两端，绳不可伸、滑轮无摩擦。求加速度与绳的张力（g = 9.8）。",
      "steps": [
        "① 分别圈两个物体，各画一张受力图，不要画在一起。",
        "② 取 5 kg 下降为正方向；同一根绳，两者加速度大小相同。",
        "③ 5 kg：49 − T = 5a；3 kg：T − 29.4 = 3a。",
        "④ 两式相加消去 T：19.6 = 8a，得 a = 2.45 m/s²。",
        "⑤ 回代：T = 29.4 + 3 × 2.45 = 36.75 N。",
        "⑥ 检验：a < g；T 落在 29.4 N 与 49 N 之间，合理。"
      ],
      "answer": "a = **2.45 m/s²**，T ≈ **36.8 N**。关键一句：张力既不是 49 N，也不是 29.4 N——它必须由方程解出来。"
    },
    {
      "t": "table",
      "title": "连接体的三条「同」",
      "head": [
        "关系",
        "内容",
        "用在哪"
      ],
      "rows": [
        [
          "同加速度大小",
          "绳不可伸 → 两物体 a 相同",
          "一升一降"
        ],
        [
          "同张力",
          "同一根绳、无质量无摩擦滑轮",
          "越过滑轮后 T 不变"
        ],
        [
          "同位移",
          "一起运动相同的距离",
          "求距离时只算一个"
        ]
      ],
      "notes": "三条都成立的前提是「绳不可伸、滑轮无质量」。题目若给滑轮质量或绳的弹性，这三条要重新审。"
    },
    {
      "t": "misconception",
      "title": "「绳的张力等于较重物体的重力」",
      "think": "「5 kg 那个更重，绳上张力就是 49 N 吧？」",
      "why": "静止悬挂时 T = mg 是对的，于是被直接搬到加速情形。",
      "breaks": "本例 T = 36.8 N < 49 N。若硬写 T = 49，3 kg 的方程变成 49 − 29.4 = 3a → a = 6.5，与 5 kg 的方程互相矛盾，联立立刻崩。",
      "fix": "张力永远由方程解出，不用任何一个重力代替。解完检查它是否落在两个重力之间——这是最快的一条自检。"
    },
    {
      "t": "steps",
      "title": "考场动作：连接体五步",
      "items": [
        "① 分别圈物体，各画一张受力图。",
        "② 写出「同一根绳，加速度大小相同」，并标明谁上升谁下降。",
        "③ 对每个物体各写一条 ΣF = ma，方向取各自的加速度方向。",
        "④ 两式相加消去张力；需要张力时再回代。",
        "⑤ 检查三件事：a < g；T 在两个重力之间；令两质量相等应得 a = 0。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "4 kg 与 6 kg 用绳跨过定滑轮，求加速度与张力（g = 9.8）。",
      "a": "a = (58.8 − 39.2) ÷ 10 = 1.96 m/s²；T = 39.2 + 4 × 1.96 = 47.0 N。检验：47.0 落在 39.2 与 58.8 之间，通过。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "把电梯装进连接体",
      "body": "如果整套滑轮装在电梯里，而电梯本身在加速，就把「重力」换成本章里的等效值：向上加速时用 g + a，向下加速时用 g − a。这是第 2 章的结论直接搬到第 5 章——**力学里换参照系，改的往往只是一个 g。**"
    }
  ],
  "6": [
    {
      "t": "worked",
      "title": "变式：速度是二次函数，求位移与路程",
      "body": "某质点速度 v = 3t² − 12t + 9（m/s）。求 0 到 4 s 内的位移与路程，并指出何时反向。",
      "steps": [
        "① 先找转向点：3(t − 1)(t − 3) = 0，t = 1 与 t = 3 时 v = 0。",
        "② 积分得位置：x(t) = t³ − 6t² + 9t + C，取 x(0) = 0，故 C = 0。",
        "③ 算关键点：x(1) = 4 m，x(3) = 0 m，x(4) = 4 m。",
        "④ 位移 = x(4) − x(0) = 4 m。",
        "⑤ 路程要分段：0→1 走 4 m，1→3 反向走 4 m 回到 0，3→4 再走 4 m，合计 12 m。",
        "⑥ 加速度 a = dv/dt = 6t − 12，t = 2 时 a = 0，但那一刻 v = −3 ≠ 0，并没有转向。"
      ],
      "answer": "位移 **4 m**，路程 **12 m**。转向只看 **v 是否变号**；a = 0 只说明速度变化率暂停，与转向无关。"
    },
    {
      "t": "table",
      "title": "求导与积分对照表",
      "head": [
        "已知",
        "要求",
        "做法"
      ],
      "rows": [
        [
          "x(t)",
          "v, a",
          "逐次求导"
        ],
        [
          "a(t)",
          "v, x",
          "逐次积分，并用初值定常数"
        ],
        [
          "v(t)",
          "位移",
          "定积分 ∫v dt"
        ],
        [
          "v(t)",
          "路程",
          "先解 v = 0，再分段取绝对值相加"
        ],
        [
          "a 为常数",
          "任意量",
          "退化为第 1 章的四式"
        ]
      ],
      "notes": "整张表只有一句：**向下求导，向上积分**。常数用初始条件定，别丢。"
    },
    {
      "t": "misconception",
      "title": "「a = 0 就是转向点」",
      "think": "「加速度变成零，速度就不再增加，那不就是要往回走了吗？」",
      "why": "匀减速到零再反向的题目里，a 恒定、v 过零，两件事同时发生，于是被绑在一起。",
      "breaks": "上例 t = 2 时 a = 0 而 v = −3，粒子仍在向负方向运动；真正的转向在 t = 1 与 t = 3。若把 a = 0 当转向点，位移会对、路程会错。",
      "fix": "转向的唯一判据是 **v 变号**。找法：解 v(t) = 0，再检查该点两侧 v 的符号是否相反。a = 0 是速度的极值点，不是转向点。"
    },
    {
      "t": "steps",
      "title": "考场动作：变加速六步",
      "items": [
        "① 先看已知的是 x、v 还是 a 的函数，写下来。",
        "② 向下求导（x→v→a），向上积分（a→v→x）。",
        "③ 积分必带常数，用 t = 0 时的位置或速度定它。",
        "④ 问的是位移还是路程？有转向就必须分段。",
        "⑤ 找转向点：解 v = 0，检查两侧符号。",
        "⑥ 单位自检：a 是 m/s²、v 是 m/s；单位不对，多半求导或积分对象弄错了。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "x = 2t³ − 9t² + 12t（m）。求 0 到 3 s 的位移与路程。",
      "a": "v = 6t² − 18t + 12 = 6(t − 1)(t − 2)，t = 1、2 处 v = 0。x(0) = 0、x(1) = 5、x(2) = 4、x(3) = 9。位移 = 9 m；路程 = 5 + 1 + 5 = 11 m。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "为什么这一章必须存在",
      "body": "第 1 章的四式只在 a 恒定时成立。真实的力几乎都不是恒定的：弹簧随伸长变大、空气阻力随速度变大、汽车恒定功率时驱动力随速度变小。这些情形第 1 章无解，只能回到 a = dv/dt。**判断用哪条路，永远先问：a 是常数吗？**"
    }
  ],
  "7": [
    {
      "t": "worked",
      "title": "变式：撞墙反弹的冲量",
      "body": "0.2 kg 的球以 8 m/s 垂直撞墙，以 6 m/s 反弹，接触时间 0.05 s。求墙给球的冲量与平均力；若接触时间延长到 0.2 s，平均力变为多少？",
      "steps": [
        "① 取离墙方向为正：u = −8 m/s，v = +6 m/s。速度反向必须变号。",
        "② 动量变化 Δp = m(v − u) = 0.2 × (6 + 8) = 2.8 kg·m/s。",
        "③ 冲量 J = Δp = 2.8 N·s，方向离墙——球受到的冲量来自墙。",
        "④ 平均力 F = J ÷ Δt = 2.8 ÷ 0.05 = 56 N。",
        "⑤ 时间延长到 0.2 s：F = 2.8 ÷ 0.2 = 14 N。",
        "⑥ 这正是安全气囊与缓冲垫的原理：冲量不变，拉长时间，减小力。"
      ],
      "answer": "冲量 **2.8 N·s**，平均力 **56 N**；延时到 0.2 s 后降到 **14 N**。撞墙题十错九错在符号：**反弹必须把速度写成负数**。"
    },
    {
      "t": "table",
      "title": "动量与动能：一个是矢量，一个是标量",
      "head": [
        "量",
        "式子",
        "在碰撞里的表现"
      ],
      "rows": [
        [
          "动量",
          "p = mv（矢量）",
          "无外力时守恒"
        ],
        [
          "动能",
          "KE = ½mv²（标量）",
          "弹性碰撞守恒，非弹性减少"
        ],
        [
          "完全非弹性",
          "碰后同速",
          "动量守恒，动能损失最大"
        ],
        [
          "爆炸 / 反冲",
          "初动量为零",
          "动量守恒，动能增加"
        ]
      ],
      "notes": "两条守恒不要混用：动量是矢量，方向错了符号就错；动能是标量，只看大小，永远不为负。"
    },
    {
      "t": "misconception",
      "title": "「动量守恒，动能也就守恒」",
      "think": "「碰撞前后动量一样，那动能当然也一样。」",
      "why": "两个守恒定律总在同一章出现，读起来像同一条。",
      "breaks": "两块橡皮泥粘在一起是完全非弹性碰撞：动量守恒，动能一定减少。例：2 kg 以 3 m/s 撞静止的 1 kg，碰后同速 2 m/s，动能从 9 J 降到 6 J，损失 3 J 变成了热与形变。",
      "fix": "先判碰撞类型：**有粘连、形变、发热、声音 → 动能不守恒**。只有完全弹性碰撞才两条都守恒。"
    },
    {
      "t": "steps",
      "title": "考场动作：动量题五步",
      "items": [
        "① 定正方向，把所有速度写成带符号的量。",
        "② 写「碰前总动量 = 碰后总动量」，只对合外力为零的方向成立。",
        "③ 未知量多于一个时，补条件：弹性碰撞补动能守恒，完全非弹性补「碰后同速」。",
        "④ 冲量题用 J = Δp = FΔt；Δp 是矢量差，反向要相加。",
        "⑤ 检查：动量方向与直觉一致；动能不会增加（爆炸除外）。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "3 kg 以 4 m/s 撞上静止的 1 kg，碰后粘在一起。求共同速度与损失的动能。",
      "a": "动量：12 = 4v，v = 3 m/s。动能：碰前 24 J，碰后 ½ × 4 × 9 = 18 J，损失 6 J（变成热与形变）。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "反冲是同一枚硬币的另一面",
      "body": "爆炸、开枪、火箭起飞：初动量为零，所以各部分动量之和始终为零——一个向前，另一个必然向后。这类题不需要能量守恒，反而常常要问「动能从哪来」。答案是化学能或势能。**看到「静止的物体突然分开」，先写 0 = m₁v₁ + m₂v₂。**"
    }
  ],
  "8": [
    {
      "t": "worked",
      "title": "变式：斜面上带摩擦的能量账",
      "body": "5 kg 的箱子从 4 m 高、30° 的斜面顶端滑到底端，μ = 0.2。求到底端的速度（g = 9.8）。",
      "steps": [
        "① 斜面长度 L = 4 ÷ sin30° = 8 m。",
        "② 重力势能减少 mgh = 5 × 9.8 × 4 = 196 J。",
        "③ 摩擦做功 = −μR × L = −0.2 × (5 × 9.8 × cos30°) × 8 ≈ −67.9 J。",
        "④ 能量账：½mv² = 196 − 67.9 = 128.1 J。",
        "⑤ 解出 v = √(2 × 128.1 ÷ 5) ≈ 7.2 m/s。",
        "⑥ 检验：无摩擦时 v = √(2 × 9.8 × 4) ≈ 8.85 m/s，有摩擦必然更小。"
      ],
      "answer": "底端速度约 **7.2 m/s**。能量法的好处在这里最明显：**不必求加速度，也不必求时间**，一步到位。"
    },
    {
      "t": "table",
      "title": "能量账本：四种项与它们的符号",
      "head": [
        "项",
        "式子",
        "符号约定"
      ],
      "rows": [
        [
          "重力势能变化",
          "mgh",
          "下降取正、上升取负"
        ],
        [
          "动能变化",
          "½mv² − ½mu²",
          "永远「末减初」"
        ],
        [
          "摩擦做功",
          "−μR × 路程",
          "永远是负的"
        ],
        [
          "外力做功",
          "Fd cosθ",
          "与位移同向为正"
        ]
      ],
      "notes": "记账时先写「动能变化 = 各项之和」，再逐项填。符号写反，答案往往会变成「比光速还快」这类荒谬值。"
    },
    {
      "t": "misconception",
      "title": "「功 = 力 × 距离」",
      "think": "「做功就是力乘距离，套进去就行。」",
      "why": "公式被压缩成 Fd，cosθ 那一项在平推题里恰好是 1，看不出问题。",
      "breaks": "提着箱子水平走 10 m，重力与位移垂直，做功为 0；用与位移成 120° 的力拉，做功是负的；斜面上重力做功只看高度差 mgh，与斜面长度无关。",
      "fix": "功只看**力在位移方向上的分量**：W = Fd cosθ。θ 是力与位移的夹角，不是力与水平面的夹角。"
    },
    {
      "t": "steps",
      "title": "考场动作：能量题六步",
      "items": [
        "① 选两个状态：起点与终点，只关心这两点的速度与高度。",
        "② 写账：动能变化 = 重力做功 + 摩擦做功 + 外力做功。",
        "③ 摩擦做功用**路程**，不是位移；有往返时两者不等。",
        "④ 解出未知的速度、距离或高度。",
        "⑤ 检验：有摩擦时末速度必小于无摩擦情形；能量不能凭空变多。",
        "⑥ 若题目问「平均力」或「时间」，能量法给不了，回到牛顿定律。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "2 kg 的物体从 5 m 高处自由落下，下落中受平均空气阻力 4 N。求落地速度（g = 9.8）。",
      "a": "mgh = 2 × 9.8 × 5 = 98 J；阻力做功 = −4 × 5 = −20 J；½ × 2 × v² = 78，得 v ≈ 8.8 m/s（无阻力时为 9.9 m/s）。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "能量是标量，所以它「不问方向」",
      "body": "能量法最大的好处是不必处理方向。它最大的风险也在这里：**方向信息被抹掉了**。题目若问「向上还是向下」「哪边受力更大」，能量法答不了，必须回到牛顿定律。判断标准：**问的是速率与位置，用能量；问的是方向与力，用受力分析。**"
    }
  ],
  "9": [
    {
      "t": "worked",
      "title": "变式：恒定功率爬坡",
      "body": "质量 1200 kg 的汽车以恒定功率 30 kW 爬 5° 的坡，阻力恒为 400 N。求它能达到的最大速度（g = 9.8）。",
      "steps": [
        "① 最大速度时加速度为零，驱动力恰好等于总阻力。",
        "② 重力沿坡向下的分量 = 1200 × 9.8 × sin5° ≈ 1025 N。",
        "③ 总阻力 F = 400 + 1025 = 1425 N。",
        "④ 由 P = Fv 得 v = 30000 ÷ 1425 ≈ 21 m/s。",
        "⑤ 平路上 F = 400 N，v = 30000 ÷ 400 = 75 m/s——这个数不合理，说明阻力模型过简。",
        "⑥ 结论：爬坡时 v 明显下降，这正是必须降挡的原因。"
      ],
      "answer": "最大速度约 **21 m/s**（约 76 km/h）。恒定功率下 **v 越大 F 越小**，所以加速度会越来越小，最后停在某个速度上。"
    },
    {
      "t": "table",
      "title": "三个功率式子，三种场合",
      "head": [
        "式子",
        "适用",
        "常见陷阱"
      ],
      "rows": [
        [
          "P = W / t",
          "平均功率",
          "t 是整段总时间"
        ],
        [
          "P = Fv",
          "瞬时功率（F 与 v 同向）",
          "把平均速度当代入"
        ],
        [
          "P = Fv cosθ",
          "力与速度成角",
          "漏掉 cosθ"
        ],
        [
          "P = Fv，令合力为零",
          "求最大速度",
          "忘了加上坡与阻力"
        ]
      ],
      "notes": "考场上先问一句：题目要的是「一段时间平均」，还是「某一刻」？这决定用哪一行。"
    },
    {
      "t": "misconception",
      "title": "「功率大就是力大」",
      "think": "「发动机功率越大，拉力当然越大。」",
      "why": "家用电器的瓦数越大越「猛」，这个直觉被直接搬到汽车上。",
      "breaks": "同一台 30 kW 的发动机，低速时 F 大、高速时 F 小：F = P ÷ v。所以爬坡要减速才能获得更大的驱动力；反过来，起步时速度低，牵引力最大。",
      "fix": "恒定功率下 **F 与 v 成反比**。要力就牺牲速度，要速度就牺牲力——这是同一枚硬币的两面。"
    },
    {
      "t": "steps",
      "title": "考场动作：功率题五步",
      "items": [
        "① 分清求平均功率还是瞬时功率。",
        "② 平均：P = W ÷ t，先算总功（含摩擦与重力）。",
        "③ 瞬时：P = Fv，F 必须是该时刻的驱动力。",
        "④ 求最大速度：令合力为零，F = 阻力总和，再由 v = P ÷ F 解。",
        "⑤ 检验：功率单位 W = J/s；答案若出现 kg·m/s，说明把力当成功。"
      ]
    },
    {
      "t": "checkpoint",
      "q": "汽车功率 20 kW，以 25 m/s 匀速行驶。求驱动力与阻力。",
      "a": "P = Fv，F = 20000 ÷ 25 = 800 N；匀速说明合力为零，所以阻力也是 800 N。"
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "这门课的三条路怎么选",
      "body": "同一道题往往三条路都能走：牛顿定律（要加速度）、能量（要速度与高度）、动量（要碰撞或冲量）。选快的、选不需要求加速度的那条。**只有一件事永远要做：先确定研究对象，再定正方向。**这条规矩在第 2 章立下，到第 9 章仍然有效。"
    }
  ]
};
  var EN = {
  "1": [
    {
      "t": "worked",
      "title": "Variant: put the reaction time back in",
      "body": "A driver travels at 25 m/s, reacts for 0.6 s before braking, then decelerates uniformly at 8 m/s². Find the stopping distance, then repeat with the initial speed doubled and compare.",
      "steps": [
        "① Reaction phase, no braking, a = 0: s₁ = 25 × 0.6 = 15 m. This whole stretch is the one most often dropped.",
        "② Braking phase, t unknown, so use v² = u² + 2as: 0 = 25² + 2 × (−8) × s₂, giving s₂ = 625 ÷ 16 ≈ 39.1 m.",
        "③ Total 54.1 m; the reaction stretch is only 15 m, about 28%.",
        "④ Double the speed (50 m/s): reaction 30 m; braking 2500 ÷ 16 ≈ 156.3 m; total 186.3 m.",
        "⑤ Ratio 186.3 ÷ 54.1 ≈ 3.4, not 2 — braking distance goes as v², reaction distance only as v."
      ],
      "answer": "**54.1 m**, becoming **186 m** at double speed, about 3.4 times. **That non-linearity, not the reaction time, is why speed limits work.**"
    },
    {
      "t": "table",
      "title": "Four question shapes, four first moves",
      "head": [
        "What the question gives",
        "First move",
        "Most-missed point"
      ],
      "rows": [
        [
          "Reaction time + deceleration",
          "Add a uniform stretch, then brake",
          "The reaction stretch has displacement too"
        ],
        [
          "u, v and s",
          "v² = u² + 2as, no need for t",
          "Solving for t anyway adds a step and an error"
        ],
        [
          "A v–t graph",
          "Gradient is a, area is s",
          "Area below the axis counts negative"
        ],
        [
          "Vertical throw",
          "Whole motion with a = −g (g as given), or split at the top",
          "v = 0 at the top, but a is still −g"
        ]
      ],
      "notes": "This table only settles the first move. Right or wrong is decided by the positive direction and by whether the motion may be split."
    },
    {
      "t": "misconception",
      "title": "\"A negative acceleration means slowing down\"",
      "think": "\"If a < 0 the car must be slowing, right?\"",
      "why": "Textbook examples take forward as positive, so deceleration is written negative. Read enough of them and the minus sign becomes 'slower'.",
      "breaks": "Take downwards as positive and free fall has a = +9.8 while getting faster; take upwards as positive and the same a = −9.8 is speeding up a falling body. Same car, same motion: choose left as positive and accelerating right is a > 0; choose right and it is a < 0.",
      "fix": "Speeding up or slowing down depends only on whether **a and v share a sign**, not on the sign of a. Write your positive direction down before you compute."
    },
    {
      "t": "steps",
      "title": "Exam moves: six steps for kinematics",
      "items": [
        "① Draw a time axis and label u, v, a, s, t on each stage; leave gaps where unknown.",
        "② Write the positive direction on paper; substitute reversed quantities with a minus sign.",
        "③ One equation per stage, preferring the one that omits the quantity you do not need.",
        "④ Estimate the size before substituting: a car at 20 m/s stopping in 4 s should travel tens of metres.",
        "⑤ Use m, s, m/s, m/s² throughout; divide km/h by 3.6 first.",
        "⑥ Match the significant figures given: two figures in, two figures out (54 m, not 54.137 m)."
      ]
    },
    {
      "t": "checkpoint",
      "q": "A car travels at 15 m/s and decelerates at 3 m/s². (a) How long until it stops? (b) How far does it travel?",
      "a": "(a) 0 = 15 − 3t gives t = 5 s; (b) s = (15 + 0) ÷ 2 × 5 = 37.5 m, matching v² = u² + 2as. A result of 75 m usually means the ½ was dropped."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "The four formulas have one condition",
      "body": "All four assume **a is constant**. Once the force varies — a spring, air resistance, a car at constant power — a varies with time and you must go back to a = dv/dt and v = dx/dt, which is Chapter 6. Before choosing a formula, ask: **is the acceleration the same number throughout?**"
    }
  ],
  "2": [
    {
      "t": "worked",
      "title": "Variant: a weighing scale in a lift",
      "body": "A 60 kg person stands on a scale in a lift. The lift first accelerates upwards at 2 m/s², then downwards at 2 m/s². Find both readings (g = 9.8).",
      "steps": [
        "① Circle the person: just two forces, weight 588 N down and normal reaction R up.",
        "② Positive direction: upwards.",
        "③ Accelerating up: R − 588 = 60 × 2, so R = 708 N.",
        "④ Accelerating down: a = −2, R − 588 = 60 × (−2), so R = 468 N.",
        "⑤ Constant speed or at rest: a = 0, R = 588 N; in free fall R = 0, apparent weightlessness."
      ],
      "answer": "The readings are **708 N and 468 N** (588 N at constant speed). A scale reads the **normal reaction**, not the weight — the weight stays 588 N throughout."
    },
    {
      "t": "table",
      "title": "Checklist for a 1-D force diagram",
      "head": [
        "Situation",
        "Forces to draw",
        "Most often missed"
      ],
      "rows": [
        [
          "Pushing a box on the floor",
          "Weight, normal reaction, push, friction",
          "Friction's direction (opposes relative sliding)"
        ],
        [
          "Hanging on a rope",
          "Weight, tension",
          "T ≠ mg when accelerating"
        ],
        [
          "A person in a lift",
          "Weight, normal reaction",
          "Writing R = mg out of habit"
        ],
        [
          "Resting on a slope",
          "Weight, normal reaction, friction",
          "Friction acts up the slope, not down"
        ]
      ],
      "notes": "Count them afterwards: every force must answer 'who applied it'. A force that cannot is usually invented."
    },
    {
      "t": "misconception",
      "title": "\"The normal reaction always equals the weight\"",
      "think": "\"A box on a table — the normal reaction is just mg.\"",
      "why": "It is mg when at rest on a horizontal surface, and enough repetitions turn that into a reflex.",
      "breaks": "In an accelerating lift R = m(g + a); on a slope R = mg cosθ; with an upward pull at an angle R = mg − F sinα. Write mg every time and the lift question is out by 120 N, the slope question loses the whole friction term.",
      "fix": "Never write R = mg; **solve for R from the equation in that direction**. It equals mg only when a = 0 and no other vertical force acts."
    },
    {
      "t": "steps",
      "title": "Exam moves: five steps for F = ma",
      "items": [
        "① Circle one body only, and write its mass beside it.",
        "② Draw the force diagram from the centre of mass, labelling who applies each force.",
        "③ Choose the positive direction, usually that of the acceleration, so a stays positive.",
        "④ Write ΣF = ma; if the unknown is R or T, first ask whether that direction accelerates.",
        "⑤ Re-read the question: a reading, a resultant, or one particular force? They are different numbers."
      ]
    },
    {
      "t": "checkpoint",
      "q": "A 5 kg mass hangs on a rope and accelerates upwards at 3 m/s². Find the tension. (b) What if it rises at constant speed? (g = 9.8)",
      "a": "(a) T − 49 = 5 × 3 gives T = 64 N; (b) a = 0 gives T = 49 N. Accelerating upwards forces the rope to pull harder — that is where T ≠ mg comes from."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "One dimension is a special case",
      "body": "Here every force lies on one line, so a single sign carries the direction. As soon as a slope appears, or a rope meets the horizontal at an angle, forces must be resolved into components and one equation becomes two — Chapter 3. The test is simply: **are all the forces collinear?**"
    }
  ],
  "3": [
    {
      "t": "worked",
      "title": "Variant: the range of forces that keep a box still",
      "body": "A 10 kg box rests on a 30° slope, held by a force F up the slope, μ = 0.4. Find the range of F (g = 9.8).",
      "steps": [
        "① Take up the slope as +x and perpendicular away from the slope as +y.",
        "② Weight components: 98 sin30° = 49 N down the slope; 98 cos30° ≈ 84.9 N into the slope.",
        "③ Normal reaction R = 84.9 N, so limiting friction μR = 0.4 × 84.9 ≈ 34.0 N.",
        "④ On the point of sliding down, friction acts up: F + 34.0 = 49, so F ≈ 15 N (lower bound).",
        "⑤ On the point of sliding up, friction acts down: F = 49 + 34.0 ≈ 83 N (upper bound)."
      ],
      "answer": "**15 N ≤ F ≤ 83 N**. Most people compute only one end, assuming friction must point up — friction always opposes the *impending* sliding, so it flips with the tendency."
    },
    {
      "t": "table",
      "title": "Component quick sheet: first name the angle",
      "head": [
        "Force and axis",
        "Along the axis",
        "Perpendicular"
      ],
      "rows": [
        [
          "Weight, slope angle θ (axis down the slope)",
          "mg sinθ",
          "mg cosθ"
        ],
        [
          "Pull F at α to the horizontal",
          "F cosα",
          "F sinα"
        ],
        [
          "Normal reaction (perpendicular to the slope)",
          "0",
          "R"
        ],
        [
          "Friction (along the surface)",
          "F = μR",
          "0"
        ]
      ],
      "notes": "One rule: for a force making angle θ with the axis, take cos along and sin perpendicular. Name the two lines that contain θ before substituting."
    },
    {
      "t": "misconception",
      "title": "Swapping cos and sin",
      "think": "\"On a slope, the weight component along it is mg cosθ, surely?\"",
      "why": "R = mg cosθ appears so often in textbooks that cos gets remembered as 'the slope one'.",
      "breaks": "The component down the slope is mg sinθ. Let θ = 0: the slope is flat, sinθ = 0, and the box must not slide by itself — that limit exposes the swap. Swapped, 49 N becomes 84.9 N at 30°, and both friction and F are wrong.",
      "fix": "Check with two limits: as θ → 0 (flat) the along-slope component must vanish; as θ → 90° (vertical) it must equal mg."
    },
    {
      "t": "steps",
      "title": "Exam moves: six steps in two dimensions",
      "items": [
        "① Choose axes first: horizontal/vertical for equilibrium, along/perpendicular for slopes.",
        "② Resolve every slanted force and write the components beside the diagram, not in your head.",
        "③ Perpendicular to the surface ΣF = 0 (the body stays on it), which gives R.",
        "④ Along the surface write ΣF = ma; a = 0 when at rest or at constant speed.",
        "⑤ Assume a friction direction; a negative result means it points the other way — flip and redo.",
        "⑥ Expect a range rather than a single value: the forces that keep a body still usually form an interval."
      ]
    },
    {
      "t": "checkpoint",
      "q": "A 20 kg box on level ground is pulled by 100 N at 30° above the horizontal, μ = 0.3. Find the normal reaction and the friction (g = 9.8).",
      "a": "Vertically: R + 100 sin30° = 196, so R = 146 N; friction = 0.3 × 146 ≈ 43.8 N. Using μmg = 58.8 N ignores the 50 N by which the angled pull lightens the box."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "When two equations are not enough",
      "body": "A single body in two dimensions gives only two equations. Connect two bodies with a rope and the unknowns — two accelerations plus a tension — outnumber them, so you must write both sets and solve simultaneously: Chapter 5. The test is **more than two unknowns**."
    }
  ],
  "4": [
    {
      "t": "worked",
      "title": "Variant: decide whether it slides, then find a",
      "body": "An 8 kg box sits on a 25° slope, μ = 0.5. Does it slide? If so, find the acceleration. Repeat with μ = 0.3 (g = 9.8).",
      "steps": [
        "① Weight component down the slope: 78.4 sin25° ≈ 33.1 N.",
        "② Normal reaction R = 78.4 cos25° ≈ 71.1 N, so limiting friction μR = 0.5 × 71.1 ≈ 35.5 N.",
        "③ 33.1 < 35.5, so it stays put; the actual friction is then 33.1 N, not 35.5 N.",
        "④ With μ = 0.3 the limit falls to about 21.3 N < 33.1 N, so it slides.",
        "⑤ Once sliding, a = (33.1 − 21.3) ÷ 8 ≈ 1.5 m/s².",
        "⑥ Quick test: tan25° ≈ 0.47 < 0.5, no sliding; tan25° > 0.3, sliding."
      ],
      "answer": "At 25° it is **at rest**, friction 33.1 N; with μ = 0.3 it slides at about **1.5 m/s²**. Whether a slope slides comes down to comparing **tanθ with μ**."
    },
    {
      "t": "table",
      "title": "Static or kinetic: three states, three methods",
      "head": [
        "State",
        "How to compute",
        "Watch out"
      ],
      "rows": [
        [
          "At rest, below the limit",
          "Solve equilibrium, 0 ≤ F ≤ μR",
          "Do not write μR"
        ],
        [
          "On the point of sliding",
          "Equality F = μR",
          "The equality holds only then"
        ],
        [
          "Already sliding",
          "F = μR (kinetic)",
          "Opposes relative sliding"
        ],
        [
          "Moving with a belt at the same speed",
          "No tendency to slide, F = 0",
          "Most often mistaken for μR"
        ]
      ],
      "notes": "Decide the state first, choose the formula second. Reversed, every later step inherits a wrong premise."
    },
    {
      "t": "misconception",
      "title": "\"Friction always opposes motion\"",
      "think": "\"Friction must point against the direction of travel.\"",
      "why": "Box-pushing questions dominate, so backward friction becomes the default.",
      "breaks": "A box just placed on a moving belt is accelerated by forward friction; walking relies on forward friction from the ground; on a slope about to move up, friction points down. Across these cases friction is not tied to the direction of travel.",
      "fix": "Ask one question: **between the two surfaces, which way is relative sliding about to happen?** Friction points opposite that tendency, regardless of how the body moves relative to the ground."
    },
    {
      "t": "steps",
      "title": "Exam moves: six steps for friction",
      "items": [
        "① Ask whether the surface is smooth; μR exists only if it is not.",
        "② Decide the state: at rest, critical, or sliding — each has its own method.",
        "③ Find R from zero net force perpendicular to the surface; on a slope that is mg cosθ.",
        "④ Solve static friction from equilibrium, then check it does not exceed μR.",
        "⑤ Use μR directly for kinetic friction, opposite to relative sliding.",
        "⑥ If the friction exceeds μR, the 'at rest' assumption was wrong — go back and re-decide."
      ]
    },
    {
      "t": "checkpoint",
      "q": "A 12 kg box on level ground is pushed by 40 N, μ = 0.25. (a) Does it move? (b) What is the friction? (g = 9.8)",
      "a": "R = 117.6 N, limiting friction 29.4 N; 40 > 29.4, so it slides. (b) Friction is 29.4 N, net force 10.6 N, a ≈ 0.88 m/s². Answering 40 N confuses the push with the friction."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "Friction turns energy into heat",
      "body": "The work done by friction is negative, and that mechanical energy does not vanish — it becomes heat. Chapter 8 writes this as a ledger: change in kinetic energy = work by gravity − work by friction. For now: **whenever μ and a distance appear, an energy term is waiting.**"
    }
  ],
  "5": [
    {
      "t": "worked",
      "title": "Variant: an Atwood machine",
      "body": "3 kg and 5 kg hang on either side of a fixed pulley; the string is inextensible and the pulley frictionless. Find the acceleration and the tension (g = 9.8).",
      "steps": [
        "① Circle each mass separately and draw two diagrams, not one.",
        "② Take the 5 kg descending as positive; one string means equal magnitudes of acceleration.",
        "③ 5 kg: 49 − T = 5a; 3 kg: T − 29.4 = 3a.",
        "④ Add to eliminate T: 19.6 = 8a, so a = 2.45 m/s².",
        "⑤ Substitute back: T = 29.4 + 3 × 2.45 = 36.75 N.",
        "⑥ Check: a < g, and T lies between 29.4 N and 49 N, as it must."
      ],
      "answer": "a = **2.45 m/s²**, T ≈ **36.8 N**. The key sentence: the tension is neither 49 N nor 29.4 N — it must be solved for."
    },
    {
      "t": "table",
      "title": "Three 'sames' for connected bodies",
      "head": [
        "Relation",
        "Content",
        "Where it is used"
      ],
      "rows": [
        [
          "Same acceleration magnitude",
          "Inextensible string → equal a",
          "One rising, one falling"
        ],
        [
          "Same tension",
          "One string, massless frictionless pulley",
          "T unchanged across the pulley"
        ],
        [
          "Same displacement",
          "Both move the same distance",
          "Compute one distance only"
        ]
      ],
      "notes": "All three rely on an inextensible string and a massless pulley. If the pulley has mass or the string stretches, re-examine them."
    },
    {
      "t": "misconception",
      "title": "\"The tension equals the heavier weight\"",
      "think": "\"The 5 kg side is heavier, so the tension is 49 N, no?\"",
      "why": "For a body hanging at rest T = mg is right, and that result gets carried into accelerating cases.",
      "breaks": "Here T = 36.8 N < 49 N. Force T = 49 and the 3 kg equation becomes 49 − 29.4 = 3a → a = 6.5, contradicting the 5 kg equation; the system collapses.",
      "fix": "Always solve for T; never replace it with a weight. Then check that T lies between the two weights — the fastest self-check available."
    },
    {
      "t": "steps",
      "title": "Exam moves: five steps for connected bodies",
      "items": [
        "① Circle each body and draw one diagram each.",
        "② State that one string gives equal acceleration magnitudes, and note which way each moves.",
        "③ Write ΣF = ma for each body, taking its own acceleration as positive.",
        "④ Add the equations to eliminate T; substitute back if T is asked for.",
        "⑤ Check three things: a < g; T between the two weights; equal masses give a = 0."
      ]
    },
    {
      "t": "checkpoint",
      "q": "4 kg and 6 kg hang over a fixed pulley. Find a and T (g = 9.8).",
      "a": "a = (58.8 − 39.2) ÷ 10 = 1.96 m/s²; T = 39.2 + 4 × 1.96 = 47.0 N. Check: 47.0 lies between 39.2 and 58.8."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "Put the lift inside the problem",
      "body": "If the whole pulley system sits in an accelerating lift, replace gravity by the effective value from Chapter 2: g + a when the lift accelerates upwards, g − a downwards. That is Chapter 2 applied inside Chapter 5 — **changing the frame usually changes just one g.**"
    }
  ],
  "6": [
    {
      "t": "worked",
      "title": "Variant: quadratic velocity, find displacement and distance",
      "body": "A particle has v = 3t² − 12t + 9 (m/s). Find the displacement and the distance travelled over 0 to 4 s, and say when it reverses.",
      "steps": [
        "① Find reversals first: 3(t − 1)(t − 3) = 0, so v = 0 at t = 1 and t = 3.",
        "② Integrate: x(t) = t³ − 6t² + 9t + C, with x(0) = 0 giving C = 0.",
        "③ Evaluate: x(1) = 4 m, x(3) = 0 m, x(4) = 4 m.",
        "④ Displacement = x(4) − x(0) = 4 m.",
        "⑤ Distance needs stages: 4 m out, 4 m back to 0, then 4 m out again — 12 m in total.",
        "⑥ a = dv/dt = 6t − 12 is zero at t = 2, but v = −3 there, so nothing reversed."
      ],
      "answer": "Displacement **4 m**, distance **12 m**. Reversal depends only on **v changing sign**; a = 0 merely pauses the rate of change of v."
    },
    {
      "t": "table",
      "title": "Derivative and integral at a glance",
      "head": [
        "Given",
        "Wanted",
        "Method"
      ],
      "rows": [
        [
          "x(t)",
          "v, a",
          "Differentiate successively"
        ],
        [
          "a(t)",
          "v, x",
          "Integrate successively, fix constants from initial values"
        ],
        [
          "v(t)",
          "Displacement",
          "Definite integral ∫v dt"
        ],
        [
          "v(t)",
          "Distance",
          "Solve v = 0, then add |segments|"
        ],
        [
          "Constant a",
          "Any quantity",
          "Reduces to the four formulas of Chapter 1"
        ]
      ],
      "notes": "The whole table says: **down means differentiate, up means integrate**. Fix constants from initial conditions and do not drop them."
    },
    {
      "t": "misconception",
      "title": "\"a = 0 marks the turnaround\"",
      "think": "\"Once acceleration is zero the speed stops changing, so it must turn back?\"",
      "why": "In uniform deceleration to rest and back, a is constant and v crosses zero at the same moment, so the two get tied together.",
      "breaks": "In the example a = 0 at t = 2 while v = −3; the particle keeps moving in the negative direction. Real reversals are at t = 1 and t = 3. Treating a = 0 as the turn gives the right displacement and the wrong distance.",
      "fix": "The only test for reversal is **v changing sign**: solve v(t) = 0 and check the signs on either side. a = 0 is a stationary point of velocity, not a turnaround."
    },
    {
      "t": "steps",
      "title": "Exam moves: six steps for variable acceleration",
      "items": [
        "① Note whether x, v or a is given as a function.",
        "② Differentiate downwards (x → v → a), integrate upwards (a → v → x).",
        "③ Integrals carry constants; fix them with the position or velocity at t = 0.",
        "④ Displacement or distance? Split at every reversal if it is distance.",
        "⑤ Locate reversals by solving v = 0 and checking signs either side.",
        "⑥ Check units: a in m/s², v in m/s. Wrong units usually mean the wrong function was differentiated."
      ]
    },
    {
      "t": "checkpoint",
      "q": "x = 2t³ − 9t² + 12t (m). Find displacement and distance over 0 to 3 s.",
      "a": "v = 6t² − 18t + 12 = 6(t − 1)(t − 2), so v = 0 at t = 1 and t = 2. With x(0) = 0, x(1) = 5, x(2) = 4, x(3) = 9: displacement 9 m, distance 5 + 1 + 5 = 11 m."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "Why this chapter must exist",
      "body": "The four formulas of Chapter 1 hold only for constant a. Real forces are rarely constant: a spring stiffens with extension, drag grows with speed, a car at constant power loses driving force as it speeds up. None of these yield to Chapter 1; they require a = dv/dt. **Before choosing a route, ask: is a constant?**"
    }
  ],
  "7": [
    {
      "t": "worked",
      "title": "Variant: impulse when a ball bounces",
      "body": "A 0.2 kg ball hits a wall at 8 m/s and rebounds at 6 m/s, contact lasting 0.05 s. Find the impulse and average force; what is the force if contact lasts 0.2 s?",
      "steps": [
        "① Take away from the wall as positive: u = −8 m/s, v = +6 m/s. Reversal means a sign change.",
        "② Δp = m(v − u) = 0.2 × (6 + 8) = 2.8 kg·m/s.",
        "③ Impulse J = Δp = 2.8 N·s, directed away from the wall.",
        "④ Average force F = J ÷ Δt = 2.8 ÷ 0.05 = 56 N.",
        "⑤ With 0.2 s: F = 2.8 ÷ 0.2 = 14 N.",
        "⑥ That is the principle of airbags and crash mats: same impulse, longer time, smaller force."
      ],
      "answer": "Impulse **2.8 N·s**, average force **56 N**, falling to **14 N** over 0.2 s. Nine of ten errors here are sign errors: **a rebound means a negative velocity**."
    },
    {
      "t": "table",
      "title": "Momentum and kinetic energy: vector versus scalar",
      "head": [
        "Quantity",
        "Formula",
        "In a collision"
      ],
      "rows": [
        [
          "Momentum",
          "p = mv (vector)",
          "Conserved with no external force"
        ],
        [
          "Kinetic energy",
          "KE = ½mv² (scalar)",
          "Conserved if elastic, reduced otherwise"
        ],
        [
          "Perfectly inelastic",
          "Common velocity afterwards",
          "Momentum conserved, maximum energy loss"
        ],
        [
          "Explosion / recoil",
          "Initial momentum zero",
          "Momentum conserved, energy increases"
        ]
      ],
      "notes": "Do not mix the two: momentum is a vector, so a wrong direction flips a sign; kinetic energy is a scalar, always non-negative."
    },
    {
      "t": "misconception",
      "title": "\"Momentum is conserved, so kinetic energy is too\"",
      "think": "\"Same momentum before and after — the kinetic energy must match as well.\"",
      "why": "Both conservation laws appear in the same chapter and read like one statement.",
      "breaks": "Two lumps of clay sticking together is perfectly inelastic: momentum is conserved and kinetic energy definitely drops. Example: 2 kg at 3 m/s hitting 1 kg at rest, sticking at 2 m/s, takes KE from 9 J to 6 J — 3 J becomes heat and deformation.",
      "fix": "Classify the collision first: **sticking, deformation, heat, sound → kinetic energy is not conserved**. Only perfectly elastic collisions conserve both."
    },
    {
      "t": "steps",
      "title": "Exam moves: five steps for momentum",
      "items": [
        "① Fix a positive direction and write every velocity with its sign.",
        "② Write total momentum before = after, only for a direction with zero net external force.",
        "③ If there is more than one unknown, add a condition: KE conservation for elastic, common velocity for perfectly inelastic.",
        "④ For impulse use J = Δp = FΔt; Δp is a vector difference, so a reversal adds magnitudes.",
        "⑤ Check: momentum direction matches intuition, and kinetic energy does not increase (except in explosions)."
      ]
    },
    {
      "t": "checkpoint",
      "q": "3 kg at 4 m/s hits a stationary 1 kg and they stick. Find the common velocity and the kinetic energy lost.",
      "a": "Momentum: 12 = 4v, so v = 3 m/s. Energy: 24 J before, ½ × 4 × 9 = 18 J after — 6 J lost as heat and deformation."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "Recoil is the same law read backwards",
      "body": "Explosions, firing a gun, a rocket lifting off: total momentum starts at zero, so the parts always sum to zero — one goes forward, another must go back. Such problems do not need energy conservation, and often ask where the kinetic energy came from: chemical or potential energy. **When a body at rest suddenly splits, start from 0 = m₁v₁ + m₂v₂.**"
    }
  ],
  "8": [
    {
      "t": "worked",
      "title": "Variant: an energy ledger on a rough slope",
      "body": "A 5 kg box slides from the top of a 30° slope 4 m high to the bottom, μ = 0.2. Find its speed at the bottom (g = 9.8).",
      "steps": [
        "① Slope length L = 4 ÷ sin30° = 8 m.",
        "② Loss of gravitational potential energy: mgh = 5 × 9.8 × 4 = 196 J.",
        "③ Work by friction = −μR × L = −0.2 × (5 × 9.8 × cos30°) × 8 ≈ −67.9 J.",
        "④ Ledger: ½mv² = 196 − 67.9 = 128.1 J.",
        "⑤ Hence v = √(2 × 128.1 ÷ 5) ≈ 7.2 m/s.",
        "⑥ Check: without friction v = √(2 × 9.8 × 4) ≈ 8.85 m/s, so friction must lower it."
      ],
      "answer": "About **7.2 m/s**. This is where the energy method shows its value: **no acceleration, no time**, one step to the answer."
    },
    {
      "t": "table",
      "title": "The energy ledger: four entries and their signs",
      "head": [
        "Entry",
        "Formula",
        "Sign convention"
      ],
      "rows": [
        [
          "Change in potential energy",
          "mgh",
          "Positive falling, negative rising"
        ],
        [
          "Change in kinetic energy",
          "½mv² − ½mu²",
          "Always final minus initial"
        ],
        [
          "Work by friction",
          "−μR × distance",
          "Always negative"
        ],
        [
          "Work by an applied force",
          "Fd cosθ",
          "Positive when along the displacement"
        ]
      ],
      "notes": "Start from 'change in KE = sum of the entries', then fill them in. A flipped sign often yields absurd answers such as a speed above the speed of light."
    },
    {
      "t": "misconception",
      "title": "\"Work is force times distance\"",
      "think": "\"Just multiply the force by the distance.\"",
      "why": "The formula gets shortened to Fd, and in horizontal pushing cosθ happens to be 1, hiding the omission.",
      "breaks": "Carrying a case 10 m horizontally, gravity does no work because it is perpendicular to the displacement; pulling at 120° to the motion does negative work; on a slope the work by gravity depends only on the height change mgh, not the slope length.",
      "fix": "Work uses only the **component of force along the displacement**: W = Fd cosθ, where θ is the angle between force and displacement, not between force and the horizontal."
    },
    {
      "t": "steps",
      "title": "Exam moves: six steps for energy",
      "items": [
        "① Choose two states, start and end; only their speeds and heights matter.",
        "② Write the ledger: ΔKE = work by gravity + work by friction + work by applied forces.",
        "③ Work by friction uses **distance travelled**, not displacement; they differ when the motion reverses.",
        "④ Solve for the unknown speed, distance or height.",
        "⑤ Check: with friction the final speed must be lower; energy cannot appear from nowhere.",
        "⑥ If the question asks for an average force or a time, energy cannot supply it — return to Newton's laws."
      ]
    },
    {
      "t": "checkpoint",
      "q": "A 2 kg body falls 5 m under an average air resistance of 4 N. Find its landing speed (g = 9.8).",
      "a": "mgh = 2 × 9.8 × 5 = 98 J; drag does −4 × 5 = −20 J; ½ × 2 × v² = 78 gives v ≈ 8.8 m/s (9.9 m/s without drag)."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "Energy is a scalar, so it forgets direction",
      "body": "The great strength of the energy method is that directions disappear. That is also its risk: **the directional information is gone**. Ask 'up or down' or 'which side pulls harder' and energy cannot answer; go back to Newton's laws. The test: **speed and position — energy; direction and force — force analysis.**"
    }
  ],
  "9": [
    {
      "t": "worked",
      "title": "Variant: climbing at constant power",
      "body": "A 1200 kg car climbs a 5° slope at constant power 30 kW with a constant resistance of 400 N. Find its maximum speed (g = 9.8).",
      "steps": [
        "① At maximum speed the acceleration is zero, so the driving force equals the total resistance.",
        "② Weight component down the slope = 1200 × 9.8 × sin5° ≈ 1025 N.",
        "③ Total resistance F = 400 + 1025 = 1425 N.",
        "④ From P = Fv, v = 30000 ÷ 1425 ≈ 21 m/s.",
        "⑤ On level ground F = 400 N gives v = 75 m/s — implausible, showing the resistance model is too simple.",
        "⑥ Conclusion: speed drops sharply on a climb, which is why you change down."
      ],
      "answer": "About **21 m/s** (roughly 76 km/h). At constant power **the larger v, the smaller F**, so acceleration keeps falling until a steady speed is reached."
    },
    {
      "t": "table",
      "title": "Three power formulas for three settings",
      "head": [
        "Formula",
        "When",
        "Common trap"
      ],
      "rows": [
        [
          "P = W / t",
          "Average power",
          "t must be the whole interval"
        ],
        [
          "P = Fv",
          "Instantaneous power (F along v)",
          "Substituting an average speed"
        ],
        [
          "P = Fv cosθ",
          "Force at an angle to velocity",
          "Dropping cosθ"
        ],
        [
          "P = Fv with zero net force",
          "Maximum speed",
          "Forgetting drag and slope"
        ]
      ],
      "notes": "In an exam, first ask: average over a period, or at an instant? That decides the row."
    },
    {
      "t": "misconception",
      "title": "\"More power means more force\"",
      "think": "\"A more powerful engine must pull harder.\"",
      "why": "Bigger wattage in appliances feels stronger, and that intuition gets carried over to cars.",
      "breaks": "The same 30 kW engine gives a large force at low speed and a small one at high speed: F = P ÷ v. That is why you change down to climb, and why the pull is greatest when pulling away.",
      "fix": "At constant power **F is inversely proportional to v**. More force costs speed, more speed costs force — two sides of one coin."
    },
    {
      "t": "steps",
      "title": "Exam moves: five steps for power",
      "items": [
        "① Decide whether average or instantaneous power is wanted.",
        "② Average: P = W ÷ t, computing total work including friction and gravity.",
        "③ Instantaneous: P = Fv, with F the driving force at that instant.",
        "④ Maximum speed: set net force to zero, so F equals all resistances, then v = P ÷ F.",
        "⑤ Check: power is in watts (J/s); a result in kg·m/s means force was treated as work."
      ]
    },
    {
      "t": "checkpoint",
      "q": "A car runs at 20 kW and 25 m/s at constant speed. Find the driving force and the resistance.",
      "a": "P = Fv gives F = 20000 ÷ 25 = 800 N; constant speed means zero net force, so resistance is 800 N too."
    },
    {
      "t": "callout",
      "variant": "tip",
      "title": "How to choose among the three routes",
      "body": "Most problems admit all three: Newton's laws (needs acceleration), energy (needs speed and height), momentum (needs collisions or impulses). Take the faster one, and the one that avoids finding the acceleration. **One thing is always required: pick the body, then fix the positive direction.** Set in Chapter 2, it still holds in Chapter 9."
    }
  ]
};
  Object.keys(ZH).forEach(function (no) {
    var slot = window.LESSONS_EXTRA.mech[no] || (window.LESSONS_EXTRA.mech[no] = { blocks: [] });
    slot.blocks = (slot.blocks || []).concat(ZH[no]);
    slot.en = slot.en || { blocks: [] };
    slot.en.blocks = (slot.en.blocks || []).concat(EN[no]);
  });
})();
