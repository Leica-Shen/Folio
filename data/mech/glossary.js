/* ============================================================
   mech/glossary.js — Mechanics（9709 Paper 4）词库 · 全 9 章
   ------------------------------------------------------------
   术语 120 条，id 从 mg-001 排到 mg-120，按章号顺序排列。
   cat 取值：运动学 / 力 / 平衡 / 摩擦 / 连接体 / 微积分 / 动量 / 能量 / 功率
   w = 重要度（3–10），数字越大越该先背。
   rel 只指向本文件里真实存在的 id。
   ============================================================ */
window.GLOSSARY = (window.GLOSSARY || []).concat([

/* ---------- Ch1 速度与加速度（16 条） ---------- */
{
  id: 'mg-001', en: 'displacement', zh: '位移', ch: 1, cat: '运动学', w: 9,
  enDef: 'The position of a particle relative to a fixed origin, with direction.',
  zhDef: '相对固定原点、带方向的「在哪」。右为正、左为负，只是一个坐标差。',
  eg: '从 O 向右走 5 m 再向左走 3 m：路程 8 m，位移 +2 m。',
  exam: '位移有正负、路程只有大小；符号一丢，后面速度、加速度全跟着错。',
  rel: ['mg-002', 'mg-003']
},
{
  id: 'mg-002', en: 'distance', zh: '路程', ch: 1, cat: '运动学', w: 7,
  enDef: 'The total length of the path travelled, a scalar with no direction.',
  zhDef: '实际走过的总长度，永远不为负，跟方向无关。',
  eg: '来回走 10 m 再折回 4 m：路程 14 m，位移只有 +6 m。',
  exam: '题目问 total distance 时不能用末位置减初位置，要把每段路程加起来。',
  rel: ['mg-001']
},
{
  id: 'mg-003', en: 'velocity', zh: '速度', ch: 1, cat: '运动学', w: 10,
  enDef: 'Rate of change of displacement with respect to time, a vector.',
  zhDef: '位移的变化率，带方向：负号就是「往反方向走」。',
  eg: '位移 s = t² − 4t（m），t = 5 s 时 v = 2×5 − 4 = 6 m/s，向右。',
  exam: '速度是位移求导，不是路程求导；先定正方向再动笔。',
  rel: ['mg-004', 'mg-005']
},
{
  id: 'mg-004', en: 'speed', zh: '速率', ch: 1, cat: '运动学', w: 7,
  enDef: 'The magnitude of velocity, a scalar that is never negative.',
  zhDef: '速度去掉方向，就是「跑多快」，不可能是负的。',
  eg: '速度 −6 m/s 的粒子，速率是 6 m/s。',
  exam: '问 speed 时要把负速度取绝对值，写成 −6 m/s 直接判错。',
  rel: ['mg-003']
},
{
  id: 'mg-005', en: 'acceleration', zh: '加速度', ch: 1, cat: '运动学', w: 10,
  enDef: 'Rate of change of velocity with respect to time.',
  zhDef: '速度变化得多快，单位 m/s²；和速度反号就是刹车。',
  eg: '3 s 内从 2 m/s 加到 11 m/s，a = (11 − 2)/3 = 3 m/s²。',
  exam: '加速度为负不等于减速——要看速度和加速度是否同号。',
  rel: ['mg-003', 'mg-006']
},
{
  id: 'mg-006', en: 'uniform acceleration', zh: '匀加速', ch: 1, cat: '运动学', w: 9,
  enDef: 'Motion in which acceleration stays constant in magnitude and direction.',
  zhDef: '加速度一直不变（大小方向都不变），只有这时才能用三式。',
  eg: '自由落体取 g = 9.8 m/s² 向下，全程不变，所以是匀加速。',
  exam: '只要题目里加速度在变（比如给出 a = 3t），三式立即失效，改走微积分。',
  rel: ['mg-007', 'mg-008']
},
{
  id: 'mg-007', en: 'suvat equations', zh: '匀加速三式', ch: 1, cat: '运动学', w: 10,
  enDef: 'The three constant-acceleration formulae linking u, v, a, s and t.',
  zhDef: '五个量 u、v、a、s、t，每式少一个；看题目给了什么、缺什么，挑不含缺量的那条。',
  eg: 'u = 0、a = 2、s = 25，求 v：用 v² = u² + 2as 得 v² = 100，v = 10 m/s。',
  exam: '一条线索只能用一次；分阶段题每段都要重新列 u、v、a、s，不能把上一段的 v 当这一段的 u 之外还乱套公式。',
  rel: ['mg-006', 'mg-008']
},
{
  id: 'mg-008', en: 'initial velocity', zh: '初速度', ch: 1, cat: '运动学', w: 8,
  enDef: 'The velocity of a particle at the start of the interval being considered.',
  zhDef: '每一段开始那一刻的速度，也就是这一段的 u。',
  eg: '球以 12 m/s 竖直上抛，t = 0 时 u = +12 m/s（取上为正）。',
  exam: '多阶段题最常见的错：第二段没重设 u，直接沿用第一段的初速。',
  rel: ['mg-007']
},
{
  id: 'mg-009', en: 'deceleration', zh: '减速度', ch: 1, cat: '运动学', w: 6,
  enDef: 'Acceleration directed opposite to the velocity, slowing the particle down.',
  zhDef: '方向和运动相反的加速度，也就是「刹车」的那个 a。',
  eg: '以 20 m/s 行驶、2 m/s² 减速，5 s 后速度 20 − 2×5 = 10 m/s。',
  exam: '取运动方向为正时，减速度要代 a = −2，别代 +2。',
  rel: ['mg-005']
},
{
  id: 'mg-010', en: 'particle', zh: '质点', ch: 1, cat: '运动学', w: 6,
  enDef: 'An idealised body with mass but negligible size, treated as a point.',
  zhDef: '有质量、没大小的点，所以不用管转动，只看一个点的运动。',
  eg: '题目说「particle P」就可以把整辆车当成一个点，长度不用考虑。',
  exam: '反过来，题里给了「长 12 m 的火车过 100 m 桥」，就要算 100 + 12。',
  rel: ['mg-001']
},
{
  id: 'mg-011', en: 'displacement–time graph', zh: '位移—时间图', ch: 1, cat: '运动学', w: 8,
  enDef: 'A graph of displacement against time whose gradient gives velocity.',
  zhDef: '纵轴位移、横轴时间；线的斜率就是速度。',
  eg: '图像是一条从 0 到 (4, 12) 的直线，说明 v = 12/4 = 3 m/s 恒定。',
  exam: '图线向下走表示速度为负，不是「减速」；折点处速度突变但位置连续。',
  rel: ['mg-003', 'mg-012']
},
{
  id: 'mg-012', en: 'velocity–time graph', zh: '速度—时间图', ch: 1, cat: '运动学', w: 9,
  enDef: 'A graph of velocity against time; gradient is acceleration, area is displacement.',
  zhDef: '斜率是加速度，曲线下的面积是位移；在轴下方的那块面积要算负的。',
  eg: '0–4 s 从 0 匀升到 8 m/s，面积 = ½×4×8 = 16 m，即位移 16 m。',
  exam: '求 total distance 时把轴下方的面积取正再加；求位移则带符号相加。',
  rel: ['mg-011', 'mg-013']
},
{
  id: 'mg-013', en: 'area under a velocity–time graph', zh: '速度图下的面积', ch: 1, cat: '运动学', w: 8,
  enDef: 'The signed area between the velocity curve and the time axis, equal to displacement.',
  zhDef: '梯形、三角形、矩形分块算；轴下那块面积算负位移。',
  eg: '梯形上底 4、下底 10、高 6：面积 = ½(4+10)×6 = 42 m。',
  exam: '形状不规则时用数格或分成三角形＋矩形，别硬套梯形公式。',
  rel: ['mg-012']
},
{
  id: 'mg-014', en: 'gradient of a motion graph', zh: '运动图象的斜率', ch: 1, cat: '运动学', w: 8,
  enDef: 'The slope of the tangent, giving velocity on an s–t graph and acceleration on a v–t graph.',
  zhDef: '过该点切线的斜率：s–t 图上读速度，v–t 图上读加速度。',
  eg: 'v–t 图上 t = 2 处切线从 (2, 4) 到 (4, 10)，a = (10 − 4)/(4 − 2) = 3 m/s²。',
  exam: '曲线图必须画切线，用两点弦线求平均加速度会被扣分。',
  rel: ['mg-011', 'mg-012']
},
{
  id: 'mg-015', en: 'constant velocity', zh: '匀速', ch: 1, cat: '运动学', w: 6,
  enDef: 'Motion with zero acceleration, so velocity does not change.',
  zhDef: '速度不变，加速度为 0，合力也为 0。',
  eg: '以 15 m/s 匀速开 6 s，位移就是 15×6 = 90 m，a = 0。',
  exam: '「匀速」不等于「静止」；匀速时合力为 0，这是接牛顿定律的桥。',
  rel: ['mg-005']
},
{
  id: 'mg-016', en: 'change of direction', zh: '反向', ch: 1, cat: '运动学', w: 7,
  enDef: 'The instant when velocity passes through zero and the particle reverses.',
  zhDef: '速度过 0 再变号的那一刻，位置到极值、方向掉头。',
  eg: 'v = 2t − 6，t = 3 s 时 v = 0，之前向左、之后向右，位移在此取最小值。',
  exam: '求 total distance 必须先解 v = 0 找出反向时刻，再分段加路程，直接代 s 差会算小。',
  rel: ['mg-003', 'mg-002']
},

/* ---------- Ch2 一维受力与运动（14 条） ---------- */
{
  id: 'mg-017', en: 'force', zh: '力', ch: 2, cat: '力', w: 9,
  enDef: 'A push or pull on a body, measured in newtons, that can change its motion or shape.',
  zhDef: '推或拉，单位牛顿；它改变的是「怎么动」，不是「动不动」。',
  eg: '质量 2 kg 受合力 10 N，a = 10/2 = 5 m/s²。',
  exam: '写方程时用合力，不是随便某一个力；先把同向的加、反向的减。',
  rel: ['mg-018', 'mg-019']
},
{
  id: 'mg-018', en: "Newton's first law", zh: '牛顿第一定律', ch: 2, cat: '力', w: 8,
  enDef: 'A body stays at rest or moves with constant velocity unless a resultant force acts.',
  zhDef: '合力为 0 就保持原样：要么静止，要么匀速直线。',
  eg: '冰面上滑行的冰球合力近似 0，就一直以同一速度滑下去。',
  exam: '「匀速」和「静止」是同一类状态，都可以写合力 = 0 来列方程。',
  rel: ['mg-020']
},
{
  id: 'mg-019', en: "Newton's second law", zh: '牛顿第二定律', ch: 2, cat: '力', w: 10,
  enDef: 'The resultant force on a body equals mass times its acceleration, F = ma.',
  zhDef: '合力 = 质量 × 加速度；这条是整个 Paper 4 的主发动机。',
  eg: '60 kg 的人乘电梯向上加速 2 m/s²：R − 588 = 60×2，得 R = 708 N。',
  exam: 'F 必须是合力，方向取加速度方向为正；把某个单独的力当成 F 是最常见错误。',
  rel: ['mg-017', 'mg-021', 'mg-022']
},
{
  id: 'mg-020', en: "Newton's third law", zh: '牛顿第三定律', ch: 2, cat: '力', w: 8,
  enDef: 'If A exerts a force on B, then B exerts an equal and opposite force on A.',
  zhDef: '作用力与反作用力：等大、反向、作用在两个不同物体上。',
  eg: '脚蹬地 200 N 向后，地就给人 200 N 向前，人才走得动。',
  exam: '一对第三定律的力绝不能画在同一个物体的受力图上，也不能互相抵消。',
  rel: ['mg-019']
},
{
  id: 'mg-021', en: 'mass', zh: '质量', ch: 2, cat: '力', w: 8,
  enDef: 'The quantity of matter in a body, a scalar measured in kilograms that resists acceleration.',
  zhDef: '物质的量，单位 kg，到哪都不变，是「惯性」的大小。',
  eg: '同一物体在地球 5 kg，在月球还是 5 kg，只是重量变小。',
  exam: '质量是标量、恒量；把质量随地点变当作常识错误写进答案会失分。',
  rel: ['mg-022']
},
{
  id: 'mg-022', en: 'weight', zh: '重量', ch: 2, cat: '力', w: 9,
  enDef: 'The gravitational force on a body, W = mg, acting vertically downwards.',
  zhDef: '重力 mg，方向永远竖直向下，是个力不是质量。',
  eg: '5 kg 物体重 W = 5 × 9.8 = 49 N，方向向下。',
  exam: '代人方程时用 49 而不是 5；把 mg 的方向画成沿斜面是致命错误。',
  rel: ['mg-021', 'mg-023']
},
{
  id: 'mg-023', en: 'normal reaction', zh: '支持力', ch: 2, cat: '力', w: 9,
  enDef: 'The perpendicular contact force a surface exerts on a body resting on it.',
  zhDef: '表面垂直顶住物体的力，记 R 或 N，方向垂直于接触面。',
  eg: '水平地面托住 5 kg 木块：R = 49 N，竖直向上。',
  exam: 'R 不一定等于 mg——有竖直加速度或在斜面上时都要重新算。',
  rel: ['mg-022', 'mg-024']
},
{
  id: 'mg-024', en: 'tension', zh: '张力', ch: 2, cat: '力', w: 9,
  enDef: 'The pulling force transmitted through a string, rope or cable.',
  zhDef: '绳子被拉直时对两端物体的拉力，方向沿绳、指向绳内。',
  eg: '绳吊 3 kg 物体静止，T = 3 × 9.8 = 29.4 N。',
  exam: '绳只能拉不能推；张力为负说明绳松了，该改设 T = 0。',
  rel: ['mg-025', 'mg-026']
},
{
  id: 'mg-025', en: 'thrust', zh: '推力/压力', ch: 2, cat: '力', w: 6,
  enDef: 'A pushing force along a rod or connecting bar, opposite in sense to tension.',
  zhDef: '杆把物体往外顶的力，和张力方向相反。',
  eg: '两节车厢之间的连杆以 400 N 推后车，后车受到的就是推力。',
  exam: '杆既能拉也能推，设未知量时要先说明假设方向，算出负号再回头改图。',
  rel: ['mg-024']
},
{
  id: 'mg-026', en: 'resultant force', zh: '合力', ch: 2, cat: '力', w: 10,
  enDef: 'The single force equivalent to all the forces acting on a body.',
  zhDef: '所有力加在一起的那个「总效果」，方向定下来正负就好办。',
  eg: '向右 30 N、向左 12 N，合力 18 N 向右。',
  exam: '列 F = ma 前先在草稿上写「→ 正」并逐个带符号，别在心里加。',
  rel: ['mg-019', 'mg-017']
},
{
  id: 'mg-027', en: 'free-body diagram', zh: '受力图', ch: 2, cat: '力', w: 9,
  enDef: 'A diagram showing only the forces acting on one chosen body.',
  zhDef: '只画「作用在这个物体上」的力，别的物体的力一概不画。',
  eg: '电梯里的人：只画重力 mg 向下和地板支持力 R 向上。',
  exam: '把人对地板的压力也画进来，就会多出一个不存在的力，方程全错。',
  rel: ['mg-023', 'mg-024']
},
{
  id: 'mg-028', en: 'air resistance', zh: '空气阻力', ch: 2, cat: '力', w: 6,
  enDef: 'A drag force opposing motion through the air, increasing with speed.',
  zhDef: '和运动方向相反的阻力，速度越大它越大。',
  eg: '跳伞员下落时阻力从 0 增大到等于体重，之后就匀速下落。',
  exam: '阻力随速度变化时加速度不恒定，不能用三式，要写微分方程或能量法。',
  rel: ['mg-029']
},
{
  id: 'mg-029', en: 'terminal velocity', zh: '收尾速度', ch: 2, cat: '力', w: 7,
  enDef: 'The constant speed reached when resistance balances the driving force.',
  zhDef: '阻力和重力（或牵引力）打平后的稳定速度，此时 a = 0。',
  eg: '雨滴阻力达到 0.002 N 与重力相等时，就以恒定速度下落。',
  exam: '「最大速度」类题的第一步永远是令 a = 0，写出受力平衡式。',
  rel: ['mg-028', 'mg-111']
},
{
  id: 'mg-030', en: 'weightlessness', zh: '失重', ch: 2, cat: '力', w: 6,
  enDef: 'The state in which the normal reaction on a body is zero because it falls freely.',
  zhDef: '支持力变成 0 的状态，不是「没有重力」。',
  eg: '电梯以 9.8 m/s² 向下加速，人对地板压力为 0，就是完全失重。',
  exam: '失重时 mg 依然存在，只是没有东西托住你；别把 mg 也删掉。',
  rel: ['mg-023', 'mg-066']
},

/* ---------- Ch3 二维受力（13 条） ---------- */
{
  id: 'mg-031', en: 'resolution of forces', zh: '力的分解', ch: 3, cat: '平衡', w: 10,
  enDef: 'Splitting a force into perpendicular components using cosine and sine.',
  zhDef: '把斜力拆成水平＋竖直两个分力，之后各方向单独算。',
  eg: '20 N 与水平成 30°：水平 20cos30° = 17.3 N，竖直 20sin30° = 10 N。',
  exam: '角度贴哪条轴就用 cos 贴哪条；画图确认，别背「横 cos 竖 sin」。',
  rel: ['mg-032', 'mg-033']
},
{
  id: 'mg-032', en: 'component', zh: '分力', ch: 3, cat: '平衡', w: 8,
  enDef: 'One of two perpendicular parts into which a force has been resolved.',
  zhDef: '分解后得到的那两个力之一，合起来等于原来那个力。',
  eg: '10 N 的力分成 6 N 和 8 N（6-8-10 直角三角形），合力仍是 10 N。',
  exam: '分解不改变力的大小，只是换一种记账方式；别把分力再加一遍当合力。',
  rel: ['mg-031']
},
{
  id: 'mg-033', en: 'equilibrium', zh: '平衡', ch: 3, cat: '平衡', w: 10,
  enDef: 'The state in which the resultant force on a body is zero.',
  zhDef: '合力为 0：所有力在任何方向上的分量加起来都得 0。',
  eg: '三个力 6 N、8 N、10 N 互成直角关系可平衡，因为 6² + 8² = 10²。',
  exam: '平衡题必须同时写水平、竖直两个方程，只写一个解不出两个未知量。',
  rel: ['mg-034', 'mg-035']
},
{
  id: 'mg-034', en: 'limiting equilibrium', zh: '临界平衡', ch: 3, cat: '平衡', w: 8,
  enDef: 'Equilibrium at the point where friction has reached its maximum value.',
  zhDef: '刚要动又还没动的那一刻，摩擦力正好取到最大值 μR。',
  eg: '斜面倾角慢慢加大到 30° 时木块将滑未滑，此时 tan30° = μ。',
  exam: '看到「on the point of moving」就同时写平衡方程和 F = μR 两条。',
  rel: ['mg-033', 'mg-048']
},
{
  id: 'mg-035', en: 'triangle of forces', zh: '力三角形', ch: 3, cat: '平衡', w: 7,
  enDef: 'For three forces in equilibrium, their vectors form a closed triangle.',
  zhDef: '三个力平衡时，首尾相接正好围成一个闭合三角形。',
  eg: '两绳吊灯：两张力与重力围成直角三角形，可直接用三角函数求 T。',
  exam: '画三角形时角度容易错位，最好配合正弦定理；力多于三个就别用这招。',
  rel: ['mg-033', 'mg-036']
},
{
  id: 'mg-036', en: "Lami's theorem", zh: '拉密定理', ch: 3, cat: '平衡', w: 6,
  enDef: 'For three concurrent forces in equilibrium, each force is proportional to the sine of the angle between the other two.',
  zhDef: '三个力平衡时，每个力除以「另外两个力夹角的 sin」都相等。',
  eg: '两绳夹角 120°、灯重 30 N 且三力对称，则 T/sin120° = 30/sin120°，T = 30 N。',
  exam: '公式里的角是「对边」角，往往要 180° 减一下，角取错结果必错。',
  rel: ['mg-035']
},
{
  id: 'mg-037', en: 'concurrent forces', zh: '共点力', ch: 3, cat: '平衡', w: 6,
  enDef: 'Forces whose lines of action all pass through a single point.',
  zhDef: '作用线交于同一点的一组力，只有这种才能直接当质点处理。',
  eg: '吊在一点的两根绳的张力与重力共点，可以只做平动分析。',
  exam: '如果力不共点，单靠合力为 0 不够，还要考虑转动，Paper 4 一般会避开。',
  rel: ['mg-033']
},
{
  id: 'mg-038', en: 'inclined plane', zh: '斜面', ch: 3, cat: '平衡', w: 9,
  enDef: 'A sloped surface; the weight resolves into mg sinθ along and mg cosθ normal to it.',
  zhDef: '斜着的面，重力拆成沿斜面下滑的 mg sinθ 和压住斜面的 mg cosθ。',
  eg: '5 kg 在 30° 斜面上：沿面 24.5 N，压面 42.4 N。',
  exam: '取「沿斜面/垂直斜面」为轴比取水平竖直省事得多，先转坐标轴。',
  rel: ['mg-031', 'mg-039', 'mg-050']
},
{
  id: 'mg-039', en: 'angle of inclination', zh: '倾角', ch: 3, cat: '平衡', w: 7,
  enDef: 'The angle a slope makes with the horizontal.',
  zhDef: '斜面与水平面的夹角，通常记 θ 或 α。',
  eg: '倾角 20° 时，重力的平行分量是 mg sin20° ≈ 0.342mg。',
  exam: '题目给的是与竖直方向的角时必须先换成与水平面的角，否则 sin/cos 全反。',
  rel: ['mg-038']
},
{
  id: 'mg-040', en: 'vertical component', zh: '竖直分量', ch: 3, cat: '平衡', w: 7,
  enDef: 'The part of a force acting in the vertical direction.',
  zhDef: '一个力在竖直方向上的那份，向上为正。',
  eg: '50 N 与水平成 40°：竖直分量 50sin40° = 32.1 N 向上。',
  exam: '斜拉物体的绳，其竖直分量会减小支持力，进而改变摩擦力上限。',
  rel: ['mg-041', 'mg-031']
},
{
  id: 'mg-041', en: 'horizontal component', zh: '水平分量', ch: 3, cat: '平衡', w: 7,
  enDef: 'The part of a force acting in the horizontal direction.',
  zhDef: '一个力在水平方向上的那份，向右为正。',
  eg: '50 N 与水平成 40°：水平分量 50cos40° = 38.3 N。',
  exam: '斜拉时水平分量才是让物体前进的力，别拿整个 50 N 去除质量。',
  rel: ['mg-040']
},
{
  id: 'mg-042', en: 'unknown force', zh: '待求力', ch: 3, cat: '平衡', w: 6,
  enDef: 'A force of unknown magnitude and/or direction to be found from equilibrium.',
  zhDef: '大小或方向未知的那个力，靠两个方向的方程联立求出来。',
  eg: '两绳夹角已知、灯重已知，解二元一次方程得 T₁ = 25 N、T₂ = 31 N。',
  exam: '未知量超过两个方程数时，一定是漏了一个几何关系（如绳长、角度）。',
  rel: ['mg-033']
},
{
  id: 'mg-043', en: 'resultant at an angle', zh: '斜向合力', ch: 3, cat: '平衡', w: 6,
  enDef: 'The single force found by combining perpendicular components with Pythagoras and tan.',
  zhDef: '两个垂直分力合回去：大小用勾股，方向用 tanθ = 竖直/水平。',
  eg: '水平 3 N、竖直 4 N，合力 5 N，与水平成 53.1°。',
  exam: '方向一定要写出「与某方向的夹角」，只给 5 N 拿不到方向分。',
  rel: ['mg-032']
},
/* ---------- Ch4 摩擦力（14 条） ---------- */
{
  id: 'mg-044', en: 'friction', zh: '摩擦力', ch: 4, cat: '摩擦', w: 10,
  enDef: 'The contact force acting along a surface that opposes relative sliding.',
  zhDef: '接触面上妨碍「相对滑动」的力，注意不是妨碍运动——它也能推着东西走。',
  eg: '传送带上的箱子跟着带走，靠的就是摩擦力向前。',
  exam: '方向看「相对谁滑动」，不看绝对运动方向；方向搞反整题符号都错。',
  rel: ['mg-048', 'mg-049']
},
{
  id: 'mg-045', en: 'smooth surface', zh: '光滑面', ch: 4, cat: '摩擦', w: 7,
  enDef: 'An idealised surface with no friction, so the contact force is purely normal.',
  zhDef: '题目说 smooth，就是摩擦力为 0，接触力只有支持力。',
  eg: '光滑斜面上 4 kg 物块，沿面只有 4×9.8×sin30° = 19.6 N 在拉它下滑。',
  exam: '看到 smooth 还写 F = μR 是纯送分题变送命题，白算一步还多一个未知量。',
  rel: ['mg-046', 'mg-023']
},
{
  id: 'mg-046', en: 'rough surface', zh: '粗糙面', ch: 4, cat: '摩擦', w: 7,
  enDef: 'A surface with friction, usually specified by a coefficient μ.',
  zhDef: '题目说 rough 并给出 μ，就是有摩擦，要算 F = μR。',
  eg: 'rough 面 μ = 0.3、R = 50 N，最大摩擦 15 N。',
  exam: 'rough 但没给 μ，往往要靠「临界平衡」反求 μ，别忘了这一步。',
  rel: ['mg-045', 'mg-047']
},
{
  id: 'mg-047', en: 'coefficient of friction', zh: '摩擦因数', ch: 4, cat: '摩擦', w: 9,
  enDef: 'The dimensionless ratio μ = F/R between limiting friction and normal reaction.',
  zhDef: '摩擦力和支持力的比值，没有单位，通常 0 到 1 之间。',
  eg: 'μ = 0.4、R = 60 N，最大摩擦 24 N；推力 20 N 时物体不动。',
  exam: 'μ 不带单位，写成「0.4 N」扣分；μ 只在临界或滑动时才能用。',
  rel: ['mg-048', 'mg-050']
},
{
  id: 'mg-048', en: 'limiting friction', zh: '极限摩擦', ch: 4, cat: '摩擦', w: 10,
  enDef: 'The maximum possible friction, F = μR, reached just before sliding starts.',
  zhDef: '快要滑动那一刻摩擦力的最大值 μR，是摩擦力的天花板。',
  eg: 'R = 80 N、μ = 0.25，极限摩擦 20 N；实际静摩擦可以只有 12 N。',
  exam: '物体没动时摩擦力等于外力（不一定等于 μR）；只有临界才写等号。',
  rel: ['mg-047', 'mg-052']
},
{
  id: 'mg-049', en: 'direction of friction', zh: '摩擦方向', ch: 4, cat: '摩擦', w: 8,
  enDef: 'Friction acts opposite to the direction in which the body tends to slide.',
  zhDef: '和「将要滑」的方向相反，所以随运动阶段可能掉头。',
  eg: '木块沿斜面上滑时摩擦沿斜面向下；下滑时摩擦沿斜面向上。',
  exam: '多阶段题换阶段要重画摩擦方向，沿用上一段的箭头是高频失分点。',
  rel: ['mg-044', 'mg-053']
},
{
  id: 'mg-050', en: 'friction on an incline', zh: '斜面上的摩擦', ch: 4, cat: '摩擦', w: 9,
  enDef: 'On a slope, friction acts along the plane while the normal reaction is mg cosθ.',
  zhDef: '斜面上摩擦沿面、支持力垂直面，R = mg cosθ，摩擦上限 μmg cosθ。',
  eg: '3 kg 在 25° 斜面、μ = 0.2：R = 26.7 N，最大摩擦 5.3 N，下滑分力 12.4 N，会滑。',
  exam: 'R 用 mg cosθ 不是 mg；用错就等于把摩擦算大一倍。',
  rel: ['mg-038', 'mg-047', 'mg-054']
},
{
  id: 'mg-051', en: 'frictional force', zh: '摩擦力大小', ch: 4, cat: '摩擦', w: 7,
  enDef: 'The actual friction acting, which may be less than its limiting value.',
  zhDef: '实际起作用的摩擦力，可以小于最大值，靠平衡条件求。',
  eg: '水平面上 10 N 推 3 kg 木块不动（最大摩擦 15 N），实际摩擦就是 10 N。',
  exam: '「不动」时用平衡求摩擦；「滑动」时才用 μR，两种情形别混。',
  rel: ['mg-048']
},
{
  id: 'mg-052', en: 'static friction', zh: '静摩擦', ch: 4, cat: '摩擦', w: 7,
  enDef: 'Friction between surfaces at rest relative to each other, adjustable up to μR.',
  zhDef: '两个面还没相对滑动时的摩擦，大小自己调节，最大 μR。',
  eg: '推 8 kg 箱子（μ = 0.5，R = 78.4 N），推力 30 N 时静摩擦 30 N，箱子不动。',
  exam: '静摩擦是被动力，不能预先写成 μR，除非题目说「临界」。',
  rel: ['mg-053', 'mg-048']
},
{
  id: 'mg-053', en: 'kinetic friction', zh: '动摩擦', ch: 4, cat: '摩擦', w: 7,
  enDef: 'Friction while surfaces slide, equal to μR in the standard model.',
  zhDef: '已经开始滑动时的摩擦，模型里就取 μR，是个定值。',
  eg: '滑动中 R = 40 N、μ = 0.3，摩擦恒为 12 N，与速度无关。',
  exam: '9709 不区分静动摩擦因数，μ 只有一个；但「动没动」必须判断。',
  rel: ['mg-052']
},
{
  id: 'mg-054', en: 'angle of friction', zh: '摩擦角', ch: 4, cat: '摩擦', w: 6,
  enDef: 'The angle λ with tan λ = μ, at which a body on a slope is on the point of sliding.',
  zhDef: '满足 tan λ = μ 的那个角，等于物体刚开始下滑时的斜面倾角。',
  eg: 'μ = 0.6，则 λ = arctan0.6 = 31°，倾角超过 31° 就会滑。',
  exam: '临界时直接写 tanθ = μ，比联立两个方程快得多。',
  rel: ['mg-047', 'mg-050']
},
{
  id: 'mg-055', en: 'tractive force', zh: '牵引力', ch: 4, cat: '摩擦', w: 7,
  enDef: 'The driving force produced by an engine or applied pull along the direction of motion.',
  zhDef: '发动机或外力提供的、推着物体往前走的力。',
  eg: '汽车牵引力 800 N、阻力 300 N，合力 500 N，1.2 t 的车 a = 0.42 m/s²。',
  exam: '牵引力不是合力，写 F = ma 时必须先减掉阻力。',
  rel: ['mg-056', 'mg-026']
},
{
  id: 'mg-056', en: 'resistance to motion', zh: '运动阻力', ch: 4, cat: '摩擦', w: 7,
  enDef: 'Any force opposing motion, such as friction, air resistance or braking.',
  zhDef: '一切和运动对着干的力：摩擦、空气阻力、刹车都算。',
  eg: '滑行中摩擦 20 N 加空气阻力 5 N，总阻力 25 N，方向与速度相反。',
  exam: '题目同时给摩擦和阻力时要相加，只减一个是最常见的漏项。',
  rel: ['mg-055', 'mg-028']
},
{
  id: 'mg-057', en: 'friction and normal reaction relationship', zh: '摩擦与支持力的关系', ch: 4, cat: '摩擦', w: 8,
  enDef: 'Limiting friction is proportional to the normal reaction, not to weight.',
  zhDef: '摩擦力跟「压得多紧」成正比，压得紧的是 R，不是 mg。',
  eg: '斜向上 30 N 拉 5 kg 箱子（与水平成 30°），R = 49 − 15 = 34 N，摩擦上限比不拉时小。',
  exam: '有斜向拉力时 R ≠ mg；R 一变，摩擦上限跟着变，这是压轴小题的套路。',
  rel: ['mg-023', 'mg-048', 'mg-040']
},

/* ---------- Ch5 连接体（14 条） ---------- */
{
  id: 'mg-058', en: 'connected particles', zh: '连接体', ch: 5, cat: '连接体', w: 10,
  enDef: 'Two or more bodies joined by a string or rod so their motions are linked.',
  zhDef: '用绳或杆连起来的两个物体，加速度大小相同，受力各自不同。',
  eg: '3 kg 与 2 kg 用绳跨过滑轮相连，整体 a = (3−2)g/5 = 1.96 m/s²。',
  exam: '必须对每个物体单独列 F = ma，再靠「同一根绳张力相同」把方程接起来。',
  rel: ['mg-059', 'mg-063']
},
{
  id: 'mg-059', en: 'inextensible string', zh: '不可伸长的绳', ch: 5, cat: '连接体', w: 8,
  enDef: 'A string whose length does not change, so both ends share the same speed and acceleration.',
  zhDef: '长度不变的绳，所以两端速度、加速度大小一样。',
  eg: '绳一端下降 0.5 m，另一端必定上升 0.5 m。',
  exam: '这是「加速度相同」的唯一理由，答题时点一句能拿方法分。',
  rel: ['mg-060', 'mg-063']
},
{
  id: 'mg-060', en: 'light string', zh: '轻绳', ch: 5, cat: '连接体', w: 6,
  enDef: 'A string of negligible mass, so the tension is the same throughout it.',
  zhDef: '质量可以忽略的绳，因此整根绳张力处处相等。',
  eg: '轻绳跨过光滑滑轮，两侧张力都记 T，不必区分。',
  exam: '若滑轮有质量或有摩擦，两侧张力就不相等，题目会明说。',
  rel: ['mg-061', 'mg-024']
},
{
  id: 'mg-061', en: 'pulley', zh: '滑轮', ch: 5, cat: '连接体', w: 8,
  enDef: 'A wheel over which a string passes, changing the direction of the tension.',
  zhDef: '改变绳的走向、不改变张力大小的轮子。',
  eg: '桌上 4 kg 木块经滑轮吊 2 kg：a = 2g/6 = 3.27 m/s²，T = 13.1 N。',
  exam: '滑轮只改方向；把张力方向画对，两个物体的 T 就会自动对上。',
  rel: ['mg-062', 'mg-058']
},
{
  id: 'mg-062', en: 'smooth pulley', zh: '光滑滑轮', ch: 5, cat: '连接体', w: 7,
  enDef: 'A frictionless pulley, so tension is unchanged across it.',
  zhDef: '没有摩擦的滑轮，绳两边张力一样。',
  eg: 'smooth pulley 两侧张力都写 T；若粗糙且转动，就要用 T₁ ≠ T₂ 并补一个转动方程。',
  exam: '9709 的滑轮基本都当光滑处理，除非另给条件。',
  rel: ['mg-061']
},
{
  id: 'mg-063', en: 'common acceleration', zh: '共同加速度', ch: 5, cat: '连接体', w: 9,
  enDef: 'The single acceleration magnitude shared by bodies linked by an inextensible string.',
  zhDef: '连在一起的两个物体共用的那个 a，方向各自沿自己的运动方向。',
  eg: '整体法：a = (m₁g − m₂g sinθ)/(m₁ + m₂)，先求 a 再回代求 T。',
  exam: '先整体求 a、再单个求 T，是两道方程题里最省时间的顺序。',
  rel: ['mg-064', 'mg-058']
},
{
  id: 'mg-064', en: 'system approach', zh: '整体法', ch: 5, cat: '连接体', w: 8,
  enDef: 'Treating connected bodies as one mass to find acceleration, ignoring internal tensions.',
  zhDef: '把两个物体看成一个整体，内力（张力）自动抵消，只剩外力。',
  eg: '2 kg 与 3 kg 同向受 20 N 拉，a = 20/5 = 4 m/s²，再回代求绳张力 8 N。',
  exam: '整体法只能求 a，求张力必须再拆开一个物体；只写整体式拿不到 T 的分。',
  rel: ['mg-063', 'mg-065']
},
{
  id: 'mg-065', en: 'tow bar', zh: '拖杆', ch: 5, cat: '连接体', w: 7,
  enDef: 'A rigid coupling connecting a vehicle and trailer, which may push or pull.',
  zhDef: '连接车与拖车的硬杆，可以拉也可以顶。',
  eg: '车拉拖车加速时杆受拉力；刹车减速时杆可能变成推力。',
  exam: '算出杆的力为负，说明方向设反了，要明说「杆受压力」才满分。',
  rel: ['mg-071', 'mg-025']
},
{
  id: 'mg-066', en: 'apparent weight', zh: '视重', ch: 5, cat: '连接体', w: 8,
  enDef: 'The normal reaction a support exerts, which may differ from the true weight.',
  zhDef: '秤或地板「感觉」到的重量，也就是支持力 R，不一定等于 mg。',
  eg: '60 kg 的人在上升加速度 2 m/s² 的电梯里，视重 60(9.8+2) = 708 N。',
  exam: '向上加速超重、向下加速失重；视重永远算 R，不是算 mg ± ma 后随便挑。',
  rel: ['mg-067', 'mg-030']
},
{
  id: 'mg-067', en: 'lift problem', zh: '电梯问题', ch: 5, cat: '连接体', w: 8,
  enDef: 'A classic problem finding the reaction in a lift accelerating up or down.',
  zhDef: '电梯向上/向下加速时求地板对人的支持力，本质是竖直方向的 F = ma。',
  eg: '70 kg 的人，电梯以 1.5 m/s² 向下加速：R = 70(9.8−1.5) = 581 N。',
  exam: '定正方向后 a 的符号最关键；向上为正时向下加速代 a = −1.5。',
  rel: ['mg-066']
},
{
  id: 'mg-068', en: 'action–reaction pair', zh: '作用反作用对', ch: 5, cat: '连接体', w: 7,
  enDef: 'Two forces of equal magnitude on different bodies, along the same line, opposite senses.',
  zhDef: '两个力等大反向、作用在不同物体上，绝不能当成平衡力抵消。',
  eg: 'A 拉 B 的绳力 15 N，B 拉 A 的绳力也是 15 N，方向相反。',
  exam: '同一物体的两个力才可能平衡；跨物体的等大力不能抵消。',
  rel: ['mg-020', 'mg-024']
},
{
  id: 'mg-069', en: 'slack string', zh: '绳松弛', ch: 5, cat: '连接体', w: 6,
  enDef: 'A string with zero tension, so the connected bodies move independently.',
  zhDef: '张力降到 0 的绳，两端不再互相牵扯，各自运动。',
  eg: '算得 T = −4 N，说明绳已松，实际 T = 0，两物体各按自己的力运动。',
  exam: '出现负张力必须回头改成 T = 0 重算，直接写 −4 N 是逻辑错误。',
  rel: ['mg-024', 'mg-063']
},
{
  id: 'mg-070', en: 'rod connection', zh: '杆连接', ch: 5, cat: '连接体', w: 6,
  enDef: 'A rigid light rod joining two bodies, transmitting both push and pull.',
  zhDef: '刚性轻杆连两个物体，能拉能推，沿杆方向传力。',
  eg: '两物块用轻杆相连被推着走，杆对前块是推力，对后块是反作用力。',
  exam: '杆与绳的区别只在「能不能推」，加速度相同的推理完全一样。',
  rel: ['mg-065', 'mg-025']
},
{
  id: 'mg-071', en: 'car and trailer', zh: '汽车拖车', ch: 5, cat: '连接体', w: 8,
  enDef: 'A standard two-body system with engine force, resistance and a coupling tension.',
  zhDef: '车＋拖车的标准两体模型：牵引力在外，阻力各算，杆力是内力。',
  eg: '车 1200 kg、拖车 800 kg、牵引 4000 N、总阻力 800 N：a = 3200/2000 = 1.6 m/s²。',
  exam: '先整体求 a，再只看拖车求杆力；两车阻力要分别给，别只减一个。',
  rel: ['mg-064', 'mg-065']
},

/* ---------- Ch6 直线运动的一般情形（13 条） ---------- */
{
  id: 'mg-072', en: 'variable acceleration', zh: '变加速', ch: 6, cat: '微积分', w: 10,
  enDef: 'Motion in which acceleration changes with time or displacement.',
  zhDef: '加速度不再是常数，三式全部作废，只能用微积分。',
  eg: 'a = 6t − 4 的粒子，速度要靠积分求，不能代 v = u + at。',
  exam: '看到 a 是 t 或 x 的函数，第一步就写微分/积分关系，别试三式。',
  rel: ['mg-073', 'mg-074']
},
{
  id: 'mg-073', en: 'differentiation in kinematics', zh: '运动学求导', ch: 6, cat: '微积分', w: 9,
  enDef: 'Velocity is the derivative of displacement, and acceleration the derivative of velocity.',
  zhDef: '位移求导得速度，速度再求导得加速度，一层层往下剥。',
  eg: 's = 2t³ − 9t²：v = 6t² − 18t，a = 12t − 18。',
  exam: '求导后要写单位；问「何时静止」是解 v = 0，不是解 a = 0。',
  rel: ['mg-074', 'mg-075']
},
{
  id: 'mg-074', en: 'integration in kinematics', zh: '运动学积分', ch: 6, cat: '微积分', w: 9,
  enDef: 'Velocity is the integral of acceleration, and displacement the integral of velocity.',
  zhDef: '加速度积分得速度，速度积分得位移，别忘了加常数。',
  eg: 'a = 4t，v = 2t² + C；若 t = 0 时 v = 3，则 v = 2t² + 3。',
  exam: '不定积分必须带 + C，再用初始条件定出来；漏 C 直接丢 2 分。',
  rel: ['mg-073', 'mg-076']
},
{
  id: 'mg-075', en: 'rate of change', zh: '变化率', ch: 6, cat: '微积分', w: 7,
  enDef: 'How fast a quantity changes with respect to time, written ds/dt or dv/dt.',
  zhDef: '对时间的变化快慢，ds/dt 是速度，dv/dt 是加速度。',
  eg: 's = t² + 5t 时 ds/dt = 2t + 5，t = 3 时速度 11 m/s。',
  exam: '注意是对 t 求导，若给的是 s 关于 x 的式子要先换元。',
  rel: ['mg-073']
},
{
  id: 'mg-076', en: 'constant of integration', zh: '积分常数', ch: 6, cat: '微积分', w: 8,
  enDef: 'The arbitrary constant added when integrating, fixed by initial conditions.',
  zhDef: '积分时加的 C，靠「t = 0 时 v 或 s 等于多少」定出来。',
  eg: 'v = 3t² + C，已知 t = 0 时 v = 5，则 C = 5。',
  exam: '速度积分成位移时又要一个新的 C，两次积分就有两个常数要定。',
  rel: ['mg-074', 'mg-077']
},
{
  id: 'mg-077', en: 'initial conditions', zh: '初始条件', ch: 6, cat: '微积分', w: 8,
  enDef: 'Given values of displacement or velocity at a stated time, used to find constants.',
  zhDef: '题目给的「开始时在哪、多快」，专门用来定常数。',
  eg: '「从原点由静止出发」翻译成 t = 0 时 s = 0、v = 0，两个条件正好定两个常数。',
  exam: '「passes through O」是 s = 0，「at rest」是 v = 0，条件读错常数就错。',
  rel: ['mg-076']
},
{
  id: 'mg-078', en: 'a = v dv/dx', zh: '加速度的链式形式', ch: 6, cat: '微积分', w: 8,
  enDef: 'Acceleration written as v dv/dx, useful when acceleration is given in terms of x.',
  zhDef: '当 a 用位移 x 表示时，用 a = v dv/dx 才能积分出 v 与 x 的关系。',
  eg: 'a = 2x，则 v dv/dx = 2x，积分得 ½v² = x² + C，再由初值定 C。',
  exam: 'a 是 x 的函数时必须走这条路，直接对 t 积分积不出来。',
  rel: ['mg-072', 'mg-079']
},
{
  id: 'mg-079', en: 'displacement from integration', zh: '积分求位移', ch: 6, cat: '微积分', w: 7,
  enDef: 'The definite integral of velocity over a time interval gives displacement.',
  zhDef: '速度在一段时间上做定积分，得到的是这段时间的位移。',
  eg: 'v = 3t²，0 到 2 s 的位移 = [t³]₀² = 8 m。',
  exam: '定积分直接给位移（带符号），求路程要把 v = 0 的时段切开取绝对值。',
  rel: ['mg-080', 'mg-016']
},
{
  id: 'mg-080', en: 'distance from integration', zh: '积分求路程', ch: 6, cat: '微积分', w: 7,
  enDef: 'Total distance is the integral of speed, splitting the interval where velocity changes sign.',
  zhDef: '把速度变号的时刻切开，每段积分取绝对值再加起来。',
  eg: 'v = t − 3 在 0 到 6 s：0–3 s 位移 −4.5 m，3–6 s 位移 +4.5 m，路程 9 m，位移 0。',
  exam: '不分段直接积会得到 0，那是位移不是路程，这一类题专门考这个。',
  rel: ['mg-079', 'mg-016']
},
{
  id: 'mg-081', en: 'maximum velocity', zh: '最大速度', ch: 6, cat: '微积分', w: 7,
  enDef: 'A velocity extremum found where acceleration is zero.',
  zhDef: '速度的极值，出现在 a = 0 处，用求导或配方法找。',
  eg: 'v = 12 − 3t²，令 dv/dt = −6t = 0 得 t = 0，最大速度 12 m/s。',
  exam: 'a = 0 只是候选点，要用二阶导或对比端点确认是最大还是最小。',
  rel: ['mg-073']
},
{
  id: 'mg-082', en: 'speed–time graph for variable motion', zh: '变速运动的速度图', ch: 6, cat: '微积分', w: 6,
  enDef: 'A curved velocity–time graph whose area still equals displacement.',
  zhDef: '加速度变化时 v–t 图是曲线，但面积仍等于位移、斜率仍是加速度。',
  eg: '曲线 v = t² 在 0 到 3 s 下方面积 = [t³/3] = 9 m。',
  exam: '曲线下面积只能用积分，用梯形公式硬算会偏大或偏小。',
  rel: ['mg-012', 'mg-079']
},
{
  id: 'mg-083', en: "Newton's second law in differential form", zh: '牛顿第二定律的微分形式', ch: 6, cat: '微积分', w: 7,
  enDef: 'F = ma written as m dv/dt or m v dv/dx to solve variable-force problems.',
  zhDef: '把 F = ma 写成 m dv/dt 或 mv dv/dx，才能解变力问题。',
  eg: '阻力 0.2v 时：m dv/dt = mg − 0.2v，分离变量积分求 v(t)。',
  exam: '先判断力是 t 的函数还是 x 的函数，再选 dv/dt 还是 v dv/dx。',
  rel: ['mg-078', 'mg-019']
},
{
  id: 'mg-084', en: 'turning point of motion', zh: '运动的折返点', ch: 6, cat: '微积分', w: 7,
  enDef: 'A point where velocity is zero and the particle reverses direction.',
  zhDef: '速度恰好为 0 的点，之后方向有可能掉头。',
  eg: 's = t³ − 6t² + 9t 时 v = 3(t−1)(t−3)，t = 1 与 t = 3 都是折返点。',
  exam: '求「返回原点」要解 s = 0 且 t > 0，不是解 v = 0。',
  rel: ['mg-016', 'mg-080']
},
/* ---------- Ch7 动量（12 条） ---------- */
{
  id: 'mg-085', en: 'momentum', zh: '动量', ch: 7, cat: '动量', w: 10,
  enDef: 'The product of mass and velocity, p = mv, a vector measured in kg m/s.',
  zhDef: '质量乘速度，mv，带方向；向左的动量就是负的。',
  eg: '2 kg 以 5 m/s 向右：p = +10 kg m/s；以 5 m/s 向左：p = −10。',
  exam: '动量是矢量，碰撞前后必须统一正方向，符号错等于整题错。',
  rel: ['mg-086', 'mg-087']
},
{
  id: 'mg-086', en: 'impulse', zh: '冲量', ch: 7, cat: '动量', w: 9,
  enDef: 'The product of a force and the time it acts, equal to the change in momentum.',
  zhDef: '力乘作用时间，Ft，正好等于动量的变化量。',
  eg: '20 N 作用 0.4 s，冲量 8 N s，动量增加 8 kg m/s。',
  exam: '冲量单位 N s 与 kg m/s 等价；求平均力时用 Ft = Δ(mv) 反推。',
  rel: ['mg-085', 'mg-088']
},
{
  id: 'mg-087', en: 'conservation of momentum', zh: '动量守恒', ch: 7, cat: '动量', w: 10,
  enDef: 'In the absence of external forces, total momentum before a collision equals after.',
  zhDef: '没有外力时，碰前总动量 = 碰后总动量，方向也一起守。',
  eg: '3 kg 以 4 m/s 撞静止 1 kg 并粘住：(3×4) = 4 × v，v = 3 m/s。',
  exam: '这是碰撞题的唯一主方程；两物体速度方向相反时必须一正一负代入。',
  rel: ['mg-085', 'mg-089', 'mg-090']
},
{
  id: 'mg-088', en: 'impulse–momentum equation', zh: '冲量—动量方程', ch: 7, cat: '动量', w: 9,
  enDef: 'Impulse equals final momentum minus initial momentum, Ft = mv − mu.',
  zhDef: 'Ft = mv − mu，求「力有多大」「多久停下」都靠它。',
  eg: '0.2 kg 球以 15 m/s 撞墙后以 10 m/s 反弹：Δp = 0.2(10 − (−15)) = 5 N s。',
  exam: '反弹问题里 u 和 v 反向，必须写 −15 而不是 15，这一步是失分重灾区。',
  rel: ['mg-086', 'mg-091']
},
{
  id: 'mg-089', en: 'collision', zh: '碰撞', ch: 7, cat: '动量', w: 8,
  enDef: 'An event in which two bodies exert large forces on each other for a short time.',
  zhDef: '两个物体短时间内互施大力，动量守恒，动能通常要损失一部分。',
  eg: '两球对撞后分开，速度各自改变，但总动量始终不变。',
  exam: '分不清弹性与非弹性时就用动量守恒；题目要求「是否损失动能」再另算。',
  rel: ['mg-087', 'mg-090']
},
{
  id: 'mg-090', en: 'coalesce', zh: '结合（粘在一起）', ch: 7, cat: '动量', w: 8,
  enDef: 'Two bodies sticking together after impact and moving with a common velocity.',
  zhDef: '碰后粘成一个整体，用同一个速度，质量相加。',
  eg: '0.5 kg 以 6 m/s 撞静止 1.5 kg 并粘住：3 = 2v，v = 1.5 m/s。',
  exam: '结合后只有一个未知速度，方程简洁；但动能一定损失，别写动能守恒。',
  rel: ['mg-087', 'mg-092']
},
{
  id: 'mg-091', en: 'separation', zh: '分离', ch: 7, cat: '动量', w: 7,
  enDef: 'Two bodies pushing apart, moving in opposite directions after the interaction.',
  zhDef: '碰后各走各的，方向往往相反，速度分别设 v₁、v₂。',
  eg: '静止的 2 kg 炸成两块，1 kg 以 3 m/s 向左，另一块必以 1.5 m/s 向右。',
  exam: '分离后先设两个未知速度再定方向，负号能自动告诉你真实方向。',
  rel: ['mg-093', 'mg-087']
},
{
  id: 'mg-092', en: 'kinetic energy loss in a collision', zh: '碰撞中的动能损失', ch: 7, cat: '动量', w: 7,
  enDef: 'The drop in total kinetic energy during an inelastic impact, converted to heat and sound.',
  zhDef: '碰后总动能比碰前少的那部分，变成热和声，不是「消失了」。',
  eg: '粘住后速度 1.5 m/s：碰前 KE 9 J，碰后 2.25 J，损失 6.75 J。',
  exam: '动量守恒与动能守恒不能同时用在非弹性碰撞上，二者必须分开讨论。',
  rel: ['mg-090', 'mg-100']
},
{
  id: 'mg-093', en: 'recoil', zh: '反冲', ch: 7, cat: '动量', w: 6,
  enDef: 'The backward motion of a body after ejecting mass forwards.',
  zhDef: '往一边扔出东西，自己往另一边退，总动量仍为 0。',
  eg: '60 kg 人从 40 kg 船上以 3 m/s 跳出，船以 4.5 m/s 后退。',
  exam: '初动量常常是 0，碰后两项必须一正一负相加得 0。',
  rel: ['mg-091']
},
{
  id: 'mg-094', en: 'total momentum', zh: '总动量', ch: 7, cat: '动量', w: 7,
  enDef: 'The vector sum of the momenta of all bodies in the system.',
  zhDef: '系统里所有物体动量带符号相加的结果。',
  eg: '2 kg 以 3 m/s 向右、3 kg 以 2 m/s 向左：总动量 6 − 6 = 0。',
  exam: '先写「取向右为正」再逐项加，省掉后面所有符号混乱。',
  rel: ['mg-087']
},
{
  id: 'mg-095', en: 'average force during impact', zh: '碰撞中的平均力', ch: 7, cat: '动量', w: 8,
  enDef: 'The constant force that would produce the same impulse over the contact time.',
  zhDef: '把碰撞中变化的力换成一个平均的力，用 Ft = Δp 求。',
  eg: '0.15 kg 球 20 m/s 撞墙 0.02 s 后以 12 m/s 弹回：F = 0.15(12+20)/0.02 = 240 N。',
  exam: '接触时间越短平均力越大，安全气囊类题就是考这个。',
  rel: ['mg-088', 'mg-086']
},
{
  id: 'mg-096', en: 'impulsive tension', zh: '冲量张力', ch: 7, cat: '动量', w: 6,
  enDef: 'A large tension acting for a very short time when a string suddenly becomes taut.',
  zhDef: '绳突然绷直那一瞬间产生的巨大张力，作用时间极短。',
  eg: '物体下落 0.8 m 后被绳拉住：先求 v = 4 m/s，再用冲量求平均张力。',
  exam: '这一瞬间重力可忽略，只算冲量；速度在绷直瞬间会突变。',
  rel: ['mg-086', 'mg-024']
},

/* ---------- Ch8 功与能量（12 条） ---------- */
{
  id: 'mg-097', en: 'work done by a force', zh: '力做的功', ch: 8, cat: '能量', w: 10,
  enDef: 'The product of force and displacement in the direction of the force, W = Fd cosθ.',
  zhDef: '力乘「沿力方向的位移」，W = Fd cosθ，单位焦耳。',
  eg: '50 N 水平推箱子走 4 m，做功 200 J；若力与位移成 60°，只做 100 J。',
  exam: '垂直于运动方向的力做功为 0；支持力、向心力常常白算一遍。',
  rel: ['mg-098', 'mg-099']
},
{
  id: 'mg-098', en: 'joule', zh: '焦耳', ch: 8, cat: '能量', w: 5,
  enDef: 'The SI unit of work and energy, equal to one newton-metre.',
  zhDef: '功和能量的单位，1 J = 1 N·m = 1 kg m²/s²。',
  eg: '2 kg 物体速度 3 m/s，动能 ½×2×9 = 9 J。',
  exam: '单位写错（写成 N/m）会被扣格式分；J 与 N m 不能混成 N/m。',
  rel: ['mg-099']
},
{
  id: 'mg-099', en: 'kinetic energy', zh: '动能', ch: 8, cat: '能量', w: 10,
  enDef: 'The energy a body has due to its motion, KE = ½mv².',
  zhDef: '因为动才有的能量，½mv²；速度翻倍，动能变四倍。',
  eg: '1200 kg 的车以 20 m/s 行驶，KE = ½×1200×400 = 240 kJ。',
  exam: '动能是标量、只与速率有关；方向相反的等速率动能相同。',
  rel: ['mg-100', 'mg-097']
},
{
  id: 'mg-100', en: 'change in kinetic energy', zh: '动能变化', ch: 8, cat: '能量', w: 8,
  enDef: 'The difference between final and initial kinetic energy, ½mv² − ½mu².',
  zhDef: '末动能减初动能，等于合力做的总功。',
  eg: '5 kg 从 2 m/s 加速到 6 m/s：ΔKE = ½×5×(36−4) = 80 J。',
  exam: '算 ΔKE 时先平方再相减，别写成 ½m(v−u)²，这是最常见的公式误用。',
  rel: ['mg-099', 'mg-102']
},
{
  id: 'mg-101', en: 'gravitational potential energy', zh: '重力势能', ch: 8, cat: '能量', w: 9,
  enDef: 'Energy due to height above a chosen level, GPE = mgh.',
  zhDef: '因为「站得高」而存起来的能量，mgh，零点自己定。',
  eg: '3 kg 抬高 5 m：GPE 增加 3×9.8×5 = 147 J。',
  exam: '零点随便选，但一题只能用一次；g 取 9.8 与 10 要按题目要求统一。',
  rel: ['mg-102', 'mg-103']
},
{
  id: 'mg-102', en: 'work done against gravity', zh: '克服重力做的功', ch: 8, cat: '能量', w: 8,
  enDef: 'The work needed to raise a body, equal to the gain in gravitational potential energy.',
  zhDef: '把物体举高所花的功，正好等于增加的 mgh。',
  eg: '把 20 kg 沙袋举高 2 m，克服重力做功 392 J。',
  exam: '上升时重力做负功，克服重力做正功；两个说法别写反。',
  rel: ['mg-101', 'mg-097']
},
{
  id: 'mg-103', en: 'gain in potential energy', zh: '势能增加量', ch: 8, cat: '能量', w: 7,
  enDef: 'The increase mgh when a body moves to a greater height.',
  zhDef: '高度上升带来的能量增量，只看竖直高度差。',
  eg: '沿 10 m 长、30° 的斜面推上去：高度只升 5 m，ΔGPE = 5mg。',
  exam: '斜面问题里用竖直高度差，不是斜面长度，用错就把功算大一倍。',
  rel: ['mg-101', 'mg-038']
},
{
  id: 'mg-104', en: 'non-conservative force', zh: '非保守力', ch: 8, cat: '能量', w: 7,
  enDef: 'A force such as friction whose work depends on the path taken.',
  zhDef: '做功跟路径有关的力，典型是摩擦，一来一回白耗能量。',
  eg: '同一物体沿两条不同路线上山，摩擦耗能不同，重力耗能相同。',
  exam: '有摩擦时机械能不守恒，必须单独算「摩擦消耗了多少」。',
  rel: ['mg-044', 'mg-105']
},
{
  id: 'mg-105', en: 'work done against friction', zh: '克服摩擦做的功', ch: 8, cat: '能量', w: 8,
  enDef: 'The energy dissipated by friction, equal to the friction force times the distance slid.',
  zhDef: '摩擦吃掉的那部分能量，等于摩擦力乘滑过的距离。',
  eg: '摩擦 12 N 滑 7 m，耗能 84 J，全部变热。',
  exam: '摩擦力做功永远是负的（消耗机械能），别把它加到总能量里。',
  rel: ['mg-104', 'mg-097']
},
{
  id: 'mg-106', en: 'mechanical energy', zh: '机械能', ch: 8, cat: '能量', w: 8,
  enDef: 'The sum of kinetic and potential energy of a body.',
  zhDef: '动能加势能，合起来叫机械能，只有保守力做功时才不变。',
  eg: '小球在高 2 m 处静止：机械能 2mg；落到地面时全是动能。',
  exam: '题目出现摩擦就立刻放弃「机械能守恒」，改写成能量收支式。',
  rel: ['mg-099', 'mg-101']
},
{
  id: 'mg-107', en: 'energy transfer', zh: '能量转化', ch: 8, cat: '能量', w: 6,
  enDef: 'Energy changing from one form to another, such as potential to kinetic.',
  zhDef: '能量从一种形式变成另一种，总量不变，只是换了身份。',
  eg: '下落的 2 kg 球：GPE 减少 98 J，KE 增加 98 J（不计阻力）。',
  exam: '写能量方程时左右两边要「对应同一段过程」，起点终点别混。',
  rel: ['mg-106']
},
{
  id: 'mg-108', en: 'zero of potential energy', zh: '势能零点', ch: 8, cat: '能量', w: 5,
  enDef: 'The reference level at which gravitational potential energy is taken as zero.',
  zhDef: '自己选的参考高度，那里 h = 0、GPE = 0。',
  eg: '取地面为零点，桌上 1 kg 杯子高 0.8 m，GPE = 7.84 J。',
  exam: '同一题里换零点不改变能量差，但会让中间数值不一致，别中途改。',
  rel: ['mg-101']
},

/* ---------- Ch9 动能定理与功率（12 条） ---------- */
{
  id: 'mg-109', en: 'work–energy principle', zh: '动能定理', ch: 9, cat: '功率', w: 10,
  enDef: 'The total work done on a body equals its change in kinetic energy.',
  zhDef: '合力做的总功 = 动能的变化，不用管中间怎么走。',
  eg: '600 N 推 40 kg 车走 10 m、摩擦 200 N：总功 4000 J，v = √(2×4000/40) = 14.1 m/s。',
  exam: '左边是把每个力做的功带符号相加，右边是 ½mv² − ½mu²，别只写一个力。',
  rel: ['mg-100', 'mg-110']
},
{
  id: 'mg-110', en: 'conservation of energy', zh: '能量守恒', ch: 9, cat: '功率', w: 9,
  enDef: 'Energy is neither created nor destroyed, only transferred between forms.',
  zhDef: '能量不会凭空生灭，只会换形式：势能变动能，或变成热。',
  eg: '球从 5 m 高自由下落，落地速度 v = √(2×9.8×5) = 9.9 m/s。',
  exam: '有摩擦时写成「初能量 = 末能量 + 摩擦耗能」，等式一定要闭合。',
  rel: ['mg-106', 'mg-105']
},
{
  id: 'mg-111', en: 'maximum speed', zh: '最大速度', ch: 9, cat: '功率', w: 9,
  enDef: 'The steady speed reached when driving force equals total resistance.',
  zhDef: '牵引力和阻力打平时的速度，此时 a = 0，速度不再增加。',
  eg: '功率 40 kW、阻力 800 N，最大速度 v = 40000/800 = 50 m/s。',
  exam: '求最大速度必先令 a = 0 得 F = 阻力，再代 P = Fv；跳过第一步必错。',
  rel: ['mg-114', 'mg-029']
},
{
  id: 'mg-112', en: 'power', zh: '功率', ch: 9, cat: '功率', w: 10,
  enDef: 'The rate of doing work, P = W/t, measured in watts.',
  zhDef: '做功的快慢，W/t，单位瓦特：1 W = 1 J/s。',
  eg: '2 s 内做 500 J 功，平均功率 250 W。',
  exam: '「平均功率」用总功除总时间，「瞬时功率」用 Fv，两个问法不能互换。',
  rel: ['mg-113', 'mg-114']
},
{
  id: 'mg-113', en: 'watt', zh: '瓦特', ch: 9, cat: '功率', w: 5,
  enDef: 'The SI unit of power, one joule per second.',
  zhDef: '功率单位，每秒做 1 焦耳的功就是 1 W。',
  eg: '60 W 的灯亮 10 s 耗能 600 J；汽车 40 kW 就是每秒 40000 J。',
  exam: 'kW 换 W 要乘 1000；忘记换算会让最大速度差三个数量级。',
  rel: ['mg-112']
},
{
  id: 'mg-114', en: 'P = Fv', zh: '功率与速度关系', ch: 9, cat: '功率', w: 10,
  enDef: 'Power equals driving force times velocity when force and motion are in the same direction.',
  zhDef: '功率 = 牵引力 × 速度，F 和 v 同向时才直接用。',
  eg: '牵引力 1500 N、速度 12 m/s，功率 18 kW。',
  exam: '加速过程中 P 恒定则 F 随 v 变小，加速度也越来越小，这是压轴题的骨架。',
  rel: ['mg-112', 'mg-115']
},
{
  id: 'mg-115', en: 'driving force', zh: '驱动力', ch: 9, cat: '功率', w: 8,
  enDef: 'The forward force from the engine, found from P/v at a given speed.',
  zhDef: '发动机给出的向前的力，速度越快它越小（功率一定时）。',
  eg: '20 kW 的车在 25 m/s 时驱动力 800 N。',
  exam: '不要用「功率除以质量」当加速度，必须先变成力再除质量。',
  rel: ['mg-114', 'mg-055']
},
{
  id: 'mg-116', en: 'efficiency', zh: '效率', ch: 9, cat: '功率', w: 6,
  enDef: 'The ratio of useful output energy or power to total input, often as a percentage.',
  zhDef: '有用的那部分除以总共投入的，通常写成百分数。',
  eg: '输入 5000 J、有用 3500 J，效率 70%。',
  exam: '效率是比值，没有单位；乘 100% 后别再多写一个 %。',
  rel: ['mg-112']
},
{
  id: 'mg-117', en: 'energy lost to friction and heat', zh: '摩擦生热损耗', ch: 9, cat: '功率', w: 7,
  enDef: 'Mechanical energy converted to internal energy by friction, no longer recoverable.',
  zhDef: '机械能被摩擦变成热，回不来了，只能记在等式右边。',
  eg: '滑下 8 m 斜面摩擦 15 N，耗能 120 J，动能就比理论值少 120 J。',
  exam: '漏掉这一项是能量题最常见的错，算出来的速度会偏大。',
  rel: ['mg-105', 'mg-110']
},
{
  id: 'mg-118', en: 'rate of work', zh: '做功速率', ch: 9, cat: '功率', w: 6,
  enDef: 'The derivative of work with respect to time, equal to power.',
  zhDef: '功对时间的变化率，就是功率的另一种说法。',
  eg: '功 W = 3t²，t = 4 s 时功率 dW/dt = 24 W。',
  exam: '给 W(t) 求瞬时功率要用求导，用 W/t 只会得到平均值。',
  rel: ['mg-112']
},
{
  id: 'mg-119', en: 'average power', zh: '平均功率', ch: 9, cat: '功率', w: 7,
  enDef: 'Total work done divided by the total time taken.',
  zhDef: '总功除以总时间，整段过程「平均下来」的功率。',
  eg: '10 s 内把 50 kg 举高 4 m：平均功率 1960/10 = 196 W。',
  exam: '题目问「平均」就不能用某一瞬间的 Fv，两者常常差很多。',
  rel: ['mg-112', 'mg-118']
},
{
  id: 'mg-120', en: 'energy equation with resistance', zh: '含阻力的能量方程', ch: 9, cat: '功率', w: 8,
  enDef: 'An energy balance that includes work done against resistance alongside KE and GPE.',
  zhDef: '把动能、势能、牵引力做的功和阻力耗能写在一个等式里的完整账本。',
  eg: '车 1000 kg 从静止加速到 20 m/s、阻力共耗 30 kJ：需要做功 230 kJ。',
  exam: '逐项列清「谁给能量、谁拿走能量」，正负号一次写对，比事后检查省时间。',
  rel: ['mg-109', 'mg-117']
}
]);
