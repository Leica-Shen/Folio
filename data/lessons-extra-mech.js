/* ============================================================
   lessons-extra-mech.js — 力学补充块（方法步骤 / 速查表）
   ------------------------------------------------------------
   为什么单独一层：讲义正文已经稳定，改正文会牵动中英逐块对齐；
   这里按章追加「可复用的解题流程」，中英各一份，加载后由 app.js
   的 withExtra() 追加到章末（在「要带走的东西」之前）。
   ============================================================ */
window.LESSONS_EXTRA = window.LESSONS_EXTRA || {};

window.LESSONS_EXTRA.mech = {

  /* 1. 速度与加速度：三式与图象 */
  1: {
    blocks: [{
      t: 'steps',
      title: '运动学题的四步走',
      items: [
        '画一条时间轴，标出每个阶段的起点、终点与已知量（u、v、a、s、t 里有三个就够）。',
        '判断「加速度在每段里是否恒定」——恒定才能用三式，不恒定就必须换微积分（第 6 章）。',
        '选定正方向（写出「向右为正」），之后所有符号都按它来；反方向的量直接带负号。',
        '每段用一个式子解一个未知量，段与段之间靠「上一段的末速度 = 下一段的初速度」接上。',
        '最后用单位与数量级自检：轿车 3 s 内从 20 m/s 停下，位移应在 30 m 量级，不是 300 m。'
      ]
    }]
  },

  /* 2. 一维受力 */
  2: {
    blocks: [{
      t: 'steps',
      title: 'F = ma 的五步走',
      items: [
        '先圈出研究对象（只圈一个物体），别把「系统」和「其中一个」混着用。',
        '画受力图：重力、支持力、拉力、摩擦力、推力，一个不许漏；方向按「谁施的力」判断。',
        '定正方向，通常取加速度方向为正——这样 a 是正的，方程最干净。',
        '写 ΣF = ma：把同向的力相加、反向的相减，等于 m 乘 a。',
        '若出现「求支持力」的问法，说明物体在竖直方向有加速度（电梯、过桥），先算合力再解 R。'
      ]
    }]
  },

  /* 3. 二维受力 */
  3: {
    blocks: [{
      t: 'steps',
      title: '分解力的四步走',
      items: [
        '选轴：平衡问题取水平/竖直，斜面问题取「沿斜面/垂直斜面」——选对了就少一次三角运算。',
        '把每个斜着的力拆成两个分量：F cosθ 贴轴，F sinθ 垂直轴（θ 是这个力与轴的夹角）。',
        '每个方向各写一个方程：垂直方向通常 ΣF = 0（不离开面），沿面方向写 ΣF = ma。',
        '未知量多于方程时，回头找几何关系（同一根绳张力相等、同一根杆两端受力大小相等方向相反）。'
      ]
    }]
  },

  /* 4. 摩擦力 */
  4: {
    blocks: [{
      t: 'steps',
      title: '摩擦题的五步走',
      items: [
        '先问一句：这个面光滑吗？不光滑才有 F = μR，且只在「临界或滑动」时才取等号。',
        '求 R：垂直于接触面方向的合力为零，斜面上 R = mg cosθ（不是 mg）。',
        '判方向：摩擦阻碍的是「相对滑动趋势」，不是「运动」。物体在传送带上被带着走时，摩擦向前。',
        '判状态：静摩擦用 ΣF = 0 反解（0 ≤ F ≤ μR）；滑动摩擦直接 F = μR 代入。',
        '自检：算出的摩擦力若大于 μR，说明假设的静止状态不成立，物体其实在滑动。'
      ]
    }, {
      t: 'table',
      title: '三种面上的 R 与摩擦',
      head: ['情形', '支持力 R', '摩擦 F'],
      rows: [
        ['水平面', 'mg', 'μmg'],
        ['倾角 θ 的斜面', 'mg cosθ', 'μmg cosθ'],
        ['被斜向上拉（与水平成 α）', 'mg − F sinα', 'μ(mg − F sinα)']
      ]
    }]
  },

  /* 5. 连接体 */
  5: {
    blocks: [{
      t: 'steps',
      title: '连接体题的四步走',
      items: [
        '整体法与隔离法交替用：先整体求共同加速度 a，再隔离其中一个求绳张力 T。',
        '同一根轻绳跨过光滑滑轮，两端张力相等；有质量的绳或粗糙滑轮则不等（考纲不考，见到先怀疑题意）。',
        '绳只能拉不能推：算出 T < 0 说明绳已松弛，此时两物体各自自由运动，要重新分情况。',
        '电梯里用「等效重力」g ± a：向上加速时视重 m(g + a)，向下加速时 m(g − a)，自由落体时为零。'
      ]
    }]
  },

  /* 6. 一般直线运动（微积分） */
  6: {
    blocks: [{
      t: 'steps',
      title: '变加速题的四步走',
      items: [
        '看清给的是 x(t)、v(t) 还是 a(t)：求导往下走（x→v→a），积分往上走（a→v→x）。',
        '积分必带常数 C，用初始条件定：t = 0 时的速度定 v 的 C，t = 0 时的位移定 x 的 C。',
        '问「何时静止」解 v = 0；问「何时反向」看 v 变号；问「路程」要把 v 变号的时刻切开分段积分。',
        'a 依赖 x 时用 a = v·dv/dx 换元，别硬对 t 积分。'
      ]
    }]
  },

  /* 7. 动量 */
  7: {
    blocks: [{
      t: 'steps',
      title: '动量题的四步走',
      items: [
        '先定正方向，再把每个物体的动量写成 mv（带符号）。',
        '判断系统在碰撞方向上的合外力是否为零：水平碰撞通常为零，动量守恒成立。',
        '写「碰前总动量 = 碰后总动量」，未知量只有一个时直接解出。',
        '若题目还问能量，另写一条：动能损失 = 碰前动能 − 碰后动能；粘在一起时损失最大。',
        '自检：碰后某物体的速度若大于碰前最快的那个，说明动量或符号算错了。'
      ]
    }]
  },

  /* 8. 功与能量 */
  8: {
    blocks: [{
      t: 'steps',
      title: '功与能的四步走',
      items: [
        '逐个数「哪些力在做功」：垂直于位移的力（支持力、向心力）做功为零，别写进式子。',
        '用 W = Fd cosθ 时，θ 取力与位移的夹角；上坡拉物体时重力做负功，W = −mgh。',
        '重力做功只看高度差，与路径无关；摩擦做功看路程，与路径有关——这是两类最容易混的量。',
        '能量收支写成「初动能 + 初势能 + 外力做功 = 末动能 + 末势能 + 摩擦生热」。'
      ]
    }]
  },

  /* 9. 动能定理与功率 */
  9: {
    blocks: [{
      t: 'steps',
      title: '用能量解题的四步走',
      items: [
        '能不用运动学就不用——只要问的是「速度/距离」，且中间过程复杂，优先动能定理。',
        '写出所有做功的项（含负功），令其等于动能变化 ΔKE = ½mv² − ½mu²。',
        '功率题先分清「平均功率 P = W/t」与「瞬时功率 P = Fv」；恒定功率下 v 增大则 F 减小。',
        '求最大速度：令驱动力等于阻力，由 P = Fv 得 v = P/F，不需要任何运动学。',
        '自检：功率的单位是 W = J/s，若算出 kg·m/s，说明把力当成了功。'
      ]
    }, {
      t: 'table',
      title: '四个量的关系速查',
      head: ['量', '式子', '什么时候用'],
      rows: [
        ['功', 'W = Fd cosθ', '力恒定、位移已知'],
        ['动能', 'KE = ½mv²', '只关心速度大小'],
        ['重力势能', 'PE = mgh', '只关心高度差'],
        ['功率', 'P = W/t 或 P = Fv', '前者平均，后者瞬时']
      ]
    }]
  }
};

/* ---------- 英文镜像：块类型、条数、表头与行数逐一对应 ---------- */
window.LESSONS_EXTRA.mech[1].en = { blocks: [{
  t: 'steps', title: 'Four steps for any constant-acceleration problem',
  items: [
    'Draw a time axis; mark each stage with its start, end and known values (three of u, v, a, s, t are enough).',
    'Decide whether acceleration is constant within each stage — only then may you use the three formulas.',
    'Choose a positive direction and write it down; every sign from then on follows it.',
    'Solve one unknown per stage, joining stages with “final velocity of one stage = initial velocity of the next”.',
    'Sanity-check with units and magnitude: a car stopping from 20 m/s in 3 s travels tens of metres, not hundreds.'
  ]
}]};

window.LESSONS_EXTRA.mech[2].en = { blocks: [{
  t: 'steps', title: 'Five steps for F = ma',
  items: [
    'Circle one body — not the system and one part of it at the same time.',
    'Draw every force on it: weight, normal reaction, tension, friction, push. Decide each direction by “who exerts it”.',
    'Take the direction of acceleration as positive, so a enters the equation without a minus sign.',
    'Write ΣF = ma with forces along the motion added and forces against it subtracted.',
    'If the question asks for the normal reaction, the body is accelerating vertically (lift, bridge) — find the resultant first.'
  ]
}]};

window.LESSONS_EXTRA.mech[3].en = { blocks: [{
  t: 'steps', title: 'Four steps for resolving forces',
  items: [
    'Choose axes: horizontal/vertical for equilibrium, along/perpendicular to the slope for inclined planes.',
    'Split every slant force into F cosθ along the axis and F sinθ perpendicular to it.',
    'Write one equation per direction: perpendicular usually ΣF = 0, along the plane ΣF = ma.',
    'If unknowns outnumber equations, look for a geometric link (same string, same tension; same rod, equal and opposite forces).'
  ]
}]};

window.LESSONS_EXTRA.mech[4].en = { blocks: [{
  t: 'steps', title: 'Five steps for friction',
  items: [
    'Ask first whether the surface is smooth. Only then does F = μR apply, and equality only at limiting or sliding contact.',
    'Find R from zero resultant perpendicular to the surface: R = mg cosθ on a slope, not mg.',
    'Fix the direction: friction opposes relative sliding, not motion — on a conveyor belt it can point forwards.',
    'Static case: solve with ΣF = 0 and require 0 ≤ F ≤ μR. Sliding case: substitute F = μR directly.',
    'Check: if your friction exceeds μR, the assumed rest is impossible and the body is actually sliding.'
  ]
}, {
  t: 'table', title: 'R and friction on three surfaces',
  head: ['Case', 'Normal reaction R', 'Friction F'],
  rows: [
    ['Horizontal surface', 'mg', 'μmg'],
    ['Slope at angle θ', 'mg cosθ', 'μmg cosθ'],
    ['Pulled at angle α above horizontal', 'mg − F sinα', 'μ(mg − F sinα)']
  ]
}]};

window.LESSONS_EXTRA.mech[5].en = { blocks: [{
  t: 'steps', title: 'Four steps for connected bodies',
  items: [
    'Alternate whole-system and single-body views: get the common acceleration from the whole system, then isolate one body for the tension.',
    'A light inextensible string over a smooth pulley has the same tension at both ends.',
    'Strings pull, never push: T < 0 means the string has gone slack — re-solve with the bodies moving freely.',
    'In a lift, use the effective gravity g ± a: apparent weight m(g + a) upwards, m(g − a) downwards, zero in free fall.'
  ]
}]};

window.LESSONS_EXTRA.mech[6].en = { blocks: [{
  t: 'steps', title: 'Four steps when acceleration varies',
  items: [
    'See what you are given: differentiate to go down (x → v → a), integrate to go up (a → v → x).',
    'Every integral carries a constant: fix it with the initial velocity or initial displacement.',
    '“At rest” means v = 0; “reverses” means v changes sign; “distance travelled” means split the integral where v changes sign.',
    'When a depends on x, use a = v dv/dx instead of forcing an integral over t.'
  ]
}]};

window.LESSONS_EXTRA.mech[7].en = { blocks: [{
  t: 'steps', title: 'Four steps for momentum',
  items: [
    'Choose a positive direction, then write every momentum as mv with its sign.',
    'Check that the resultant external force along the collision line is zero — then momentum is conserved.',
    'Write “total momentum before = total momentum after”; with one unknown it solves directly.',
    'If energy is also asked, add: kinetic energy lost = before − after; sticking together loses the most.',
    'Check: a body leaving faster than the fastest incoming one means a sign or momentum error.'
  ]
}]};

window.LESSONS_EXTRA.mech[8].en = { blocks: [{
  t: 'steps', title: 'Four steps for work and energy',
  items: [
    'List which forces do work: any force perpendicular to the displacement (normal reaction, centripetal force) does none.',
    'In W = Fd cosθ, θ is the angle between force and displacement; gravity does negative work going up, W = −mgh.',
    'Work by gravity depends only on the height difference; work by friction depends on the path length.',
    'Write the balance: initial KE + initial PE + work by applied forces = final KE + final PE + heat from friction.'
  ]
}]};

window.LESSONS_EXTRA.mech[9].en = { blocks: [{
  t: 'steps', title: 'Four steps for energy methods',
  items: [
    'Prefer energy over kinematics whenever the question asks for a speed or a distance through a complicated path.',
    'List every work term (including negative ones) and set the total equal to ΔKE = ½mv² − ½mu².',
    'For power, separate average P = W/t from instantaneous P = Fv; at constant power, a rising v means a falling F.',
    'Maximum speed: set driving force equal to resistance and use v = P/F — no kinematics needed.',
    'Check units: power is W = J/s; getting kg·m/s means you treated a force as work.'
  ]
}, {
  t: 'table', title: 'Four quantities at a glance',
  head: ['Quantity', 'Formula', 'When to use it'],
  rows: [
    ['Work', 'W = Fd cosθ', 'Constant force, known displacement'],
    ['Kinetic energy', 'KE = ½mv²', 'Only the speed matters'],
    ['Gravitational PE', 'PE = mgh', 'Only the height difference matters'],
    ['Power', 'P = W/t or P = Fv', 'Average or instantaneous']
  ]
}]};
