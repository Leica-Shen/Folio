/* ============================================================
   mech/lang-en.js — 力学学科的英文内容层
   ------------------------------------------------------------
   与会计、数学同一套：切到 EN 时就地换进数据对象。
   这里给：术语分类、3 个单元的一句话、9 章的引子与学习目标。
   公式与考点的英文在 lang-en-b.js（随后补，缺的由 i18n.js 用英文占位顶上）。
   ============================================================ */
window.I18N_EN = {

  cats: {
    '运动学': 'Kinematics', '力': 'Forces', '平衡': 'Equilibrium', '摩擦': 'Friction',
    '连接体': 'Connected bodies', '微积分': 'Calculus', '动量': 'Momentum',
    '能量': 'Energy', '功率': 'Power'
  },

  sections: {
    1: 'Learn to describe the motion first, then find the forces that made it that way.',
    2: 'Friction, strings, rods, lifts — in the real world a body rarely has only one force on it.',
    3: 'Ignore the journey and compare the ends: two tools that save most of the algebra.'
  },

  chapters: {
    1: { hook: 'Kinematics answers one question only: where is it, how fast, and where next. Never why.',
      objectives: ['Distinguish displacement from distance, speed from velocity', 'Solve multi-stage problems with the constant-acceleration formulas', 'Read and draw displacement–time and velocity–time graphs', 'Handle sudden changes in a graph (impacts, reversals)'] },
    2: { hook: 'A force does not cause motion; it causes a change in motion. Newton said it once, exams make you use it a hundred times.',
      objectives: ['Set up equations with F = ma', 'Combine forces along a line', 'Handle weight and vertical motion', 'Judge normal contact force, apparent weight and weightlessness'] },
    3: { hook: 'A force at an angle cannot be added directly. Split it into horizontal and vertical, then work each direction.',
      objectives: ['Resolve forces horizontally and vertically', 'Solve equilibrium problems at any angle', 'Use the triangle of forces and Lami’s theorem', 'Handle slopes and known directions of acceleration'] },

    4: { hook: 'Friction does not oppose motion — it opposes sliding. That is why it sometimes pushes you forward.',
      objectives: ['Treat friction as part of the contact force', 'Use F = μR at the limit of friction', 'Track the direction of friction through stages of motion', 'Use the angle of friction'] },
    5: { hook: 'Two connected bodies share an acceleration but not the same forces. Write one equation each, then tie them with the same string.',
      objectives: ['Apply Newton’s third law to interacting bodies', 'Solve problems with rods', 'Solve problems with strings and pulleys', 'Handle apparent weight in a moving lift'] },
    6: { hook: 'When acceleration is not constant the three formulas fail, and calculus takes over: differentiate displacement, integrate acceleration.',
      objectives: ['Differentiate displacement to get velocity and acceleration', 'Integrate acceleration to get velocity and displacement', 'Solve variable-acceleration problems', 'Use initial conditions to fix the constants'] },

    7: { hook: 'The detail of a collision may be invisible, but total momentum before equals total momentum after.',
      objectives: ['Calculate momentum and impulse', 'Use conservation of momentum in collisions', 'Handle coalescence and separation', 'Relate changes in momentum to changes in kinetic energy'] },
    8: { hook: 'Work is the effect of a force along the displacement — so a force perpendicular to the motion does no work at all.',
      objectives: ['Calculate work done by a constant force', 'Calculate kinetic energy and its change', 'Calculate changes in gravitational potential energy', 'Decide which forces do work and which do not'] },
    9: { hook: 'Never mind the route: count the total work done and the change in energy, and the answer follows.',
      objectives: ['Solve problems with the work–energy principle', 'Use conservation of energy with conservative forces', 'Account for energy lost to friction', 'Calculate power and maximum speed'] }
  }
};
