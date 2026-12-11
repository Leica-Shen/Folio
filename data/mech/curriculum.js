/* ============================================================
   mech/curriculum.js — Mechanics 的 3 单元 / 9 章
   ------------------------------------------------------------
   章节对齐 Cambridge International AS & A Level Mathematics:
   Mechanics（Dangerfield & Haring）的目录。三个单元的划分是
  按「描述运动 → 找出原因 → 用能量与动量收束」来切的。
   ============================================================ */
window.CURRICULUM = {
  book: {
    title: 'Cambridge International AS & A Level Mathematics: Mechanics',
    authors: 'Jan Dangerfield & Stuart Haring',
    publisher: 'Cambridge University Press',
    codes: '9709 Paper 4',
    firstExam: '2020',
    papers: [
      { id: 'P4', name: 'Paper 4', zh: '力学卷', en: 'Mechanics', time: '1 小时 15 分', count: '约 6–8 道大题', marks: 50, weight: 30 }
    ],
    note: '9709 的 Paper 4，整卷只考力学；纯计算与大题并重，过程分占比高。'
  },

  sections: [
    { no: 1, slug: 'kinematics-dynamics', en: 'Motion and the forces behind it', zh: '运动与力',
      blurb: '先学会描述运动，再找出让它变成这样的力。',
      blurbEn: 'First learn to describe motion, then find the force that produced it.', chapters: [1, 2, 3] },
    { no: 2, slug: 'contact-connected', en: 'Contact forces and connected bodies', zh: '接触力与连接体',
      blurb: '摩擦、绳子、杆、电梯——真实世界里的力都不止一个。',
      blurbEn: 'Friction, strings, rods, lifts — in the real world a body rarely has only one force acting on it.', chapters: [4, 5, 6] },
    { no: 3, slug: 'energy-momentum', en: 'Energy and momentum', zh: '能量与动量',
      blurb: '不看每一步，只看开头和结尾：这两把工具能省掉大半计算。',
      blurbEn: 'Ignore the intermediate steps and compare only start and end: these two tools remove most of the algebra.', chapters: [7, 8, 9] }
  ],

  chapters: [
    { no: 1, sec: 1, en: 'Velocity and acceleration', zh: '速度与加速度', minutes: 34,
      hook: '运动学只回答一个问题：它现在在哪、多快、接下来会到哪。不管原因。',
      objectives: ['区分位移与路程、速度与速率', '用匀加速三式解多阶段问题', '读并画位移—时间图、速度—时间图', '处理图象中的突变（碰撞、反向）'] },
    { no: 2, sec: 1, en: 'Force and motion in one dimension', zh: '一维受力与运动', minutes: 30,
      hook: '力不是让物体动的原因，是让它「改变怎么动」的原因。这句话牛顿说了一次，考试要你算一百次。',
      objectives: ['用 F = ma 建立方程', '合成同一直线上的多个力', '处理重力与竖直方向的运动', '判断支持力与失重、超重'] },
    { no: 3, sec: 1, en: 'Forces in two dimensions', zh: '二维受力', minutes: 36,
      hook: '斜着的力不能直接相加，先拆成水平和竖直，再各算各的。',
      objectives: ['在水平与竖直方向分解力', '解任意角度的平衡问题', '用三力平衡（力三角形、拉密定理）', '处理斜面与已知加速度方向的非平衡问题'] },

    { no: 4, sec: 2, en: 'Friction', zh: '摩擦力', minutes: 32,
      hook: '摩擦力不是「阻碍运动」，是「阻碍相对滑动」——所以它有时推着你走。',
      objectives: ['理解摩擦力是接触力的一部分', '用 F = μR 求极限摩擦', '判断摩擦方向随运动阶段的变化', '使用摩擦角'] },
    { no: 5, sec: 2, en: 'Connected particles', zh: '连接体', minutes: 34,
      hook: '两个物体连在一起，加速度一样，受力不一样——分别写方程，再用同一根绳子把它们绑起来。',
      objectives: ['用牛顿第三定律处理相互作用', '解杆连接的物体', '解绳与滑轮连接的物体', '处理电梯里的视重'] },
    { no: 6, sec: 2, en: 'General motion in a straight line', zh: '直线运动的一般情形', minutes: 36,
      hook: '加速度不再恒定时，三式失效，微积分接手：位移求导得速度，速度求导得加速度。',
      objectives: ['由位移求导得速度与加速度', '由加速度积分得速度与位移', '处理变加速问题', '用初始条件定积分常数'] },

    { no: 7, sec: 3, en: 'Momentum', zh: '动量', minutes: 28,
      hook: '碰撞的细节看不清，但「碰前总动量 = 碰后总动量」永远成立。',
      objectives: ['计算动量与冲量', '用动量守恒解碰撞', '处理结合与分离', '判断动量与动能的变化'] },
    { no: 8, sec: 3, en: 'Work and energy', zh: '功与能量', minutes: 30,
      hook: '功是「力在位移方向上的效果」，所以垂直于运动方向的力不做功——这句话能省一半计算。',
      objectives: ['计算恒力做的功', '计算动能与动能变化', '计算重力势能变化', '判断哪些力做功、哪些不做功'] },
    { no: 9, sec: 3, en: 'The work-energy principle and power', zh: '动能定理与功率', minutes: 34,
      hook: '不用管中间怎么走，只要算清楚「总共做了多少功」和「能量变了多少」。',
      objectives: ['用动能定理解题', '在有保守力时用能量守恒', '有摩擦时用能量收支', '计算功率与最大速度'] }
  ]
};

window.CURRICULUM.byNo = {};
window.CURRICULUM.chapters.forEach(function (c) {
  window.CURRICULUM.byNo[c.no] = c;
  c.secZh = window.CURRICULUM.sections[c.sec - 1].zh;
  c.secEn = window.CURRICULUM.sections[c.sec - 1].en;
});
