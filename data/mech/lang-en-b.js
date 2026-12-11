/* ============================================================
   mech/lang-en-b.js — Mechanics (9709 Paper 4) English layer, part 2
   ------------------------------------------------------------
   Extends the English content layer in lang-en.js. i18n.js swaps
   these in place when the site switches to EN.
   eps      — 45 exam points, keys identical to exampoints.js ids
              (me1-<chapter>-<index>).
   formulas — 8 groups, same order and same item counts (45 items)
              as formulas.js; f is copied symbol for symbol, only the
              Chinese words inside a formula are given in English.
   body: what is tested, how it is asked, how many marks.
   trap: the mark most often lost, and why.
   ============================================================ */
window.I18N_EN = window.I18N_EN || {};

/* ---------- 45 exam points ---------- */
window.I18N_EN.eps = {

  /* ---------- Ch1 Velocity and acceleration ---------- */
  'me1-01-1': {
    title: 'Displacement and distance told apart',
    body: 'The question runs something like a trolley that goes 8 m one way and then turns back 3 m, or gives a staged diagram, and asks for the total distance and then for the displacement, worth 3–4 marks. Keep two separate accounts: add the size of every stage for the distance, add every stage with its own sign for the displacement. The marks usually split one for the distance, one for the displacement, one for stating the direction.',
    trap: 'Quoting the displacement as 2 m with no direction, or turning the distance into 5 m by subtracting the starting position from the finishing one. Distance never cancels; displacement always does, which is exactly the difference under test.'
  },
  'me1-01-2': {
    title: 'Choosing among the constant-acceleration formulas',
    body: 'Typical structure: a trolley accelerates for 4 s and then brakes to rest, find the total distance, 6–7 marks. Work one stage at a time, list u, v, a, s and t for that stage, choose the formula that omits whichever quantity you neither have nor want, and start the second stage with the first stage closing velocity as its new u.',
    trap: 'Carrying the first stage initial velocity into the second stage unchanged, or using two different formulas inside one stage and so counting the same piece of information twice, which leaves two equations that contradict each other.'
  },
  'me1-01-3': {
    title: 'Vertical projection and the sign of g',
    body: 'A ball thrown vertically upwards at 14 m/s, find the greatest height and the time taken to return to the point of release, 4–5 marks. With upwards taken as positive, a = −9.8. At the top v = 0; back at the release point s = 0, which gives a quadratic whose roots are t = 0 and the time wanted.',
    trap: 'Writing a = 0 at the highest point, the single most common error on this item, or keeping both roots of the quadratic and offering the zero or negative time as an answer.'
  },
  'me1-01-4': {
    title: 'Velocity–time graph: gradient and area',
    body: 'A broken-line v–t graph, often rising over 0–4 s, level over 4–10 s and falling below the axis over 10–14 s, with the acceleration, the total displacement and the total distance asked for, 5–6 marks. Acceleration is the gradient, displacement is the signed area, and distance is the area with every piece counted as positive.',
    trap: 'Adding the area below the axis into the distance as though it were positive, or using a time difference as the height of a trapezium where a velocity difference is needed.'
  },
  'me1-01-5': {
    title: 'Translating between s–t and v–t graphs',
    body: 'An s–t graph to be turned into a v–t graph, or the reverse, 2–4 marks. Three statements carry the whole item: the gradient of s–t is velocity, the gradient of v–t is acceleration, and the area under v–t is displacement. At a corner the velocity jumps while the position stays continuous, and that continuity is usually worth a mark in the sketch.',
    trap: 'Reading a downward slope on an s–t graph as slowing down. It only means the velocity is negative — the trolley is still moving at a steady rate in the other direction.'
  },
  'me1-01-6': {
    title: 'Catching up and meeting problems',
    body: 'Car A travels at a steady 20 m/s while car B starts from rest 60 m ahead with acceleration 2 m/s²; when does A catch B, 4–5 marks. Write both displacements as functions of t and solve s_A = s_B + 60. The marks go for the equation, the quadratic, the root chosen and a sentence saying what that root means.',
    trap: 'Leaving out the 60 m head start, or keeping both positive roots without deciding which one is the first catch-up — the second root usually describes a moment after B has long since pulled away.'
  },

  /* ---------- Ch2 Forces and motion in one dimension ---------- */
  'me1-02-1': {
    title: 'F = ma along the horizontal',
    body: 'The most basic and most frequent item: mass, driving force and resistance given, find the acceleration, or find one of the forces, 3–4 marks. Write the resultant first and only then set it equal to ma. That intermediate line — resultant equals the sum of the forces — is where the method mark sits, so it has to be on the page.',
    trap: 'Substituting the driving force as if it were already the resultant, or mixing a mass in kg with a weight in N. Both leave the arithmetic looking reasonable while the answer is wrong by a factor of g.'
  },
  'me1-02-2': {
    title: 'Lifts and apparent weight',
    body: 'A 70 kg person stands on a scale inside an accelerating lift; find the reading, then ask when the reading would be zero, 5 marks. Everything comes from F = ma taken vertically: accelerating upwards gives R − mg = ma, accelerating downwards gives mg − R = ma.',
    trap: 'Quoting the reading as mg = 686 N whatever the acceleration, or reversing which of R and mg carries the minus sign when the acceleration points downwards. The reading is always R, never mg.'
  },
  'me1-02-3': {
    title: 'Stating Newton third law properly',
    body: 'Usually phrased as explain why the force on the ground equals the normal contact force, or do these two forces form a third-law pair, 2 marks. The answer must contain three ingredients: equal magnitude, opposite direction, and acting on two different bodies. All three are needed before the mark is released.',
    trap: 'Saying only equal and opposite and omitting the phrase about different bodies, which is precisely what the mark is attached to, or calling a pair of balanced forces on the same body a third-law pair.'
  },
  'me1-02-4': {
    title: 'Falling with air resistance and terminal speed',
    body: 'A parachutist falls with a resistance that grows with speed; find the terminal speed or describe how the acceleration changes, 4–5 marks. Begin from mg − kv = ma, then put a = 0 for terminal speed and get v = mg/k. The description part wants the sequence: the acceleration falls, the speed still rises, until the two forces balance.',
    trap: 'Using the constant-acceleration formulas while the resistance is changing, or writing that the acceleration decreases so the speed decreases, which reverses the physics and usually costs both marks.'
  },
  'me1-02-5': {
    title: 'Free-body diagram matched to the equation',
    body: 'Draw the free-body diagram of the body and hence find the normal contact force, 3–4 marks. Only forces acting on that body belong on the diagram: weight, normal contact, tension, the applied force. Anything the body does to something else stays off it, and the diagram must agree with the equation written underneath.',
    trap: 'Adding the force the body exerts on something else, which puts a spurious arrow on the diagram and a spurious term in the equation, so the diagram mark and the equation mark fall together.'
  },

  /* ---------- Ch3 Forces in two dimensions ---------- */
  'me1-03-1': {
    title: 'Resolving and recombining a force at an angle',
    body: 'A pull at θ to the horizontal; find its horizontal and vertical components, or work back from components to a single resultant, 3–4 marks. The components are F cosθ and F sinθ, the resultant comes from Pythagoras, and the direction is quoted as an angle to a named line, usually the horizontal.',
    trap: 'Giving the resultant as 5 N with no direction, which forfeits the direction mark, or keeping cos on the horizontal when the angle was measured from the vertical, which swaps the two components throughout.'
  },
  'me1-03-2': {
    title: 'A weight hung on two strings',
    body: 'Two strings at α and β to the vertical hold a weight; find both tensions, 5–6 marks. The standard route is one horizontal and one vertical equation solved together, or a triangle of forces with the sine rule. Two unknowns need two independent equations, and that is the mark the examiner is watching for.',
    trap: 'Writing only the vertical equation and trying to extract two tensions from it, or taking an angle measured to the vertical as an angle to the horizontal, so sin and cos are swapped in every line.'
  },
  'me1-03-3': {
    title: 'Equilibrium on a smooth slope',
    body: 'A body is held at rest on a slope of angle θ by a force acting along the slope; find that force, 3–4 marks. Take axes along and perpendicular to the slope, so that along the slope F = mg sinθ and perpendicular to it R = mg cosθ.',
    trap: 'Putting mg cosθ along the slope, or insisting on horizontal and vertical axes, which leaves both equations carrying two unknowns and the solution stalls halfway.'
  },
  'me1-03-4': {
    title: 'Three forces in equilibrium and Lami theorem',
    body: 'Three forces at known angles hold a body in equilibrium; find one of them, 4 marks. Each force is divided by the sine of the angle between the other two, and those angles usually need one subtraction from 180° before they can be used.',
    trap: 'Dividing by an angle adjacent to the force instead of the angle opposite it, so the three ratios no longer agree with one another and the answer cannot be checked.'
  },
  'me1-03-5': {
    title: 'Two-dimensional problems with a known acceleration',
    body: 'A body slides down a slope with an acceleration; find the acceleration or a force, 5 marks. Write F = ma along the direction of the acceleration and resultant = 0 perpendicular to it, because there is no acceleration that way.',
    trap: 'Writing ma in the perpendicular direction as well, which invents a term that is not there, or choosing positive directions in the two directions that contradict each other.'
  },

  /* ---------- Ch4 Friction ---------- */
  'me1-04-1': {
    title: 'Deciding whether the body slides at all',
    body: 'Push, coefficient and mass given; first ask whether it moves, then find the acceleration, 4–5 marks. Compute the limiting friction μR and compare it with the driving force along the surface: if the limiting value is smaller, the body slides and friction takes the value μR; if the driving force is smaller, it stays at rest with friction equal to the driving force.',
    trap: 'Going straight to F − μR = ma with no comparison, so a body that never moves is given an acceleration. The comparison itself carries a mark and is the point of the question.'
  },
  'me1-04-2': {
    title: 'Both directions of motion on a rough slope',
    body: 'A block is pushed up a slope and then slides back down; find the acceleration in each stage, 6 marks. Going up, friction acts down the slope; coming down, friction acts up the slope. The two equations are different and the signs must be set again for the second stage.',
    trap: 'Keeping one friction direction for the whole motion, which flips the sign of the second acceleration and drags down every later part that depends on it.'
  },
  'me1-04-3': {
    title: 'Coefficient of friction and limiting equilibrium',
    body: 'The phrase on the point of sliding appears, and either μ or the critical angle is wanted, 3–4 marks. At the limit two statements hold at once: the resultant along the surface is zero, and friction takes its limiting value μR. Dividing one equation by the other usually gives tanθ = μ directly.',
    trap: 'Writing only the equilibrium equation in a limiting question and never using F = μR, so there is one more unknown than equations and the working stops there.'
  },
  'me1-04-4': {
    title: 'An angled pull changes the normal contact force',
    body: 'A box is pulled by a force at θ above the horizontal; find the pull needed or the acceleration, 5–6 marks. Resolve vertically first for R = mg − F sinθ, then take friction as μR, then apply F = ma horizontally. That vertical step is the entire point of the question.',
    trap: 'Assuming R = mg, which makes the friction too large and the required pull too large, so every number after it is wrong. This assumption is the one thing being tested.'
  },
  'me1-04-5': {
    title: 'Braking distance and resistance',
    body: 'A car travelling at 20 m/s brakes with a combined friction and resistance force F; find the distance needed to stop, 4 marks. Either find a from F = ma and then use v² = u² + 2as, or go straight to the work–energy principle, which is usually the quicker route.',
    trap: 'Taking the direction of motion as positive and then substituting the deceleration as a positive number, so v² = u² + 2as ends up with no real root and the square root stalls.'
  },

  /* ---------- Ch5 Connected bodies ---------- */
  'me1-05-1': {
    title: 'Two masses hanging on either side of a pulley',
    body: 'Masses m₁ > m₂ hang on either side of a smooth pulley; find the acceleration and the tension, 5–6 marks. Write one F = ma for each body taken along its own direction of motion, then tie the two together with the same T. Alternatively find a for the pair and substitute back for T.',
    trap: 'Writing a single equation and expecting it to yield both a and T, or giving the two sides different tensions even though the pulley is smooth and light, which cannot be true.'
  },
  'me1-05-2': {
    title: 'Table, pulley and hanging mass',
    body: 'A block on a rough table is joined over a pulley to a hanging mass; find the acceleration and the tension, 6–7 marks. For the table block T − μR = m₁a; for the hanging mass m₂g − T = m₂a. Adding the two eliminates T and gives the acceleration.',
    trap: 'Writing the normal contact force on the table block as (m₁ + m₂)g, or dropping the friction term altogether, or adding it where it should be subtracted.'
  },
  'me1-05-3': {
    title: 'Effective gravity inside a lift',
    body: 'A pulley system sits inside a lift accelerating at a; how do the accelerations change, 4–5 marks. Replace g by the effective value g + a when the lift accelerates upwards and g − a when it accelerates downwards, and leave the rest of the structure untouched.',
    trap: 'Using plain g with no replacement, which throws out the tension and the acceleration together, and then the follow-up parts that depend on them.'
  },
  'me1-05-4': {
    title: 'Car and trailer: the force in the tow bar',
    body: 'Driving force, two masses and two resistances given; find the acceleration and the force in the tow bar, 5–6 marks. Take the whole system first for a, then take the trailer alone for the bar force. A negative value means the bar is in compression, and that has to be stated in words.',
    trap: 'Subtracting the resistance of only one vehicle in the whole-system step, or leaving a negative bar force as a bare negative number with no statement about the direction it acts in.'
  },
  'me1-05-5': {
    title: 'Testing whether a string goes slack',
    body: 'Data that could make the tension negative is given, and the question asks whether the string goes slack, 3–4 marks. If T comes out negative then the assumed pull is impossible: set T = 0 and let each body accelerate under the forces actually acting on it.',
    trap: 'Handing in a negative tension as the answer, or never returning to check the assumption that the string is taut, which is precisely what the question is testing.'
  },

  /* ---------- Ch6 Motion with variable acceleration ---------- */
  'me1-06-1': {
    title: 'Velocity and acceleration from s(t)',
    body: 'With s = t³ − 6t² + 9t, find the velocity at t = 2, when the body is at rest, and when the acceleration is zero, 5 marks. Differentiate once for v and twice for a. At rest means v = 0; zero acceleration means a = 0. The two questions are different and each has its own mark.',
    trap: 'Treating at rest as a = 0, or losing the constant term while differentiating, which errors every later part that builds on the derivative.'
  },
  'me1-06-2': {
    title: 'Integrating a(t) for velocity and displacement',
    body: 'Given a = 6t − 4 and initial values, find v(t), s(t) and the displacement over an interval, 6 marks. Two indefinite integrations bring two constants, fixed one at a time from v when t = 0 and s when t = 0.',
    trap: 'Fixing only one of the constants, or writing no + C and quietly taking C = 0, which is only legitimate when the initial value really is zero.'
  },
  'me1-06-3': {
    title: 'Variable acceleration: the distance must be split',
    body: 'With v = t² − 4t, find the total distance travelled from 0 to 5 s, 4–5 marks. Solve v = 0 to get t = 0 and t = 4, cut the interval at 4, integrate each piece and add the absolute values.',
    trap: 'Evaluating one definite integral, obtaining −8.33 m and quoting it as a distance. The velocity has to be checked for a change of sign before any integration is attempted.'
  },
  'me1-06-4': {
    title: 'When a depends on x, use v dv/dx',
    body: 'With a = 2x, or a resistance depending on speed, find the relation between v and x, 5 marks. Use a = v dv/dx, separate the variables and integrate to ½v² = ∫a dx, then fix the constant from the initial values.',
    trap: 'Integrating a(x) with respect to t and treating x as a constant, which is not valid and gives a tidy-looking answer that is completely wrong.'
  },

  /* ---------- Ch7 Momentum ---------- */
  'me1-07-1': {
    title: 'One-dimensional collisions',
    body: 'Two balls approach each other and separate with given speeds; find one of the velocities, 4–5 marks. State take right as positive first, then let every term in m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ carry its own sign.',
    trap: 'Writing both approach velocities as positive, which invents momentum out of nothing, or leaving a negative final velocity with no comment about the direction of motion.'
  },
  'me1-07-2': {
    title: 'Coalescence and the kinetic energy lost',
    body: 'Two bodies stick together after impact; find the common velocity, then the kinetic energy lost, 5–6 marks. The velocity comes from conservation of momentum, and the loss is the total kinetic energy before minus the total after.',
    trap: 'Trying to conserve kinetic energy in order to find the common velocity, which is impossible for a coalescence, or producing a negative loss and not stopping to check it.'
  },
  'me1-07-3': {
    title: 'Impulse and average force',
    body: 'A ball strikes a wall at 20 m/s and rebounds at 12 m/s after 0.02 s; find the average force, 4 marks. Use Ft = m(v − u); on rebound v and u have opposite signs, so the change in momentum is m(12 + 20).',
    trap: 'Writing 12 − 20 = −8 and so halving the change in momentum, or taking a time quoted in ms as though it were in s, which scales the force by a thousand.'
  },
  'me1-07-4': {
    title: 'Explosions and recoil',
    body: 'A stationary body breaks into two parts; one velocity is given, find the other, 3–4 marks. The initial momentum is zero, so m₁v₁ + m₂v₂ = 0 and the two terms must carry opposite signs.',
    trap: 'Forgetting that the initial momentum is zero and introducing an unnecessary unknown u, or leaving the negative sign uninterpreted instead of saying the part moves in the opposite direction.'
  },

  /* ---------- Ch8 Work and energy ---------- */
  'me1-08-1': {
    title: 'Work done by a constant force',
    body: 'A force acts at θ to the displacement; find the work done, 2–3 marks. Use W = Fd cosθ. A force perpendicular to the displacement does no work, and this is often asked as which of these forces does no work at all.',
    trap: 'Using Fd regardless of the angle, or counting the normal contact force as doing work, which adds energy that is not there.'
  },
  'me1-08-2': {
    title: 'Kinetic energy and its change',
    body: 'Find the kinetic energy at a given speed, or the work needed to change the speed, 3–4 marks. ΔKE = ½mv² − ½mu²: square first, then subtract. The difference of speeds is never squared as a single term.',
    trap: 'Writing ½m(v − u)², which is not the change in kinetic energy, or leaving a speed in km/h without converting it to m/s before substituting.'
  },
  'me1-08-3': {
    title: 'Gravitational potential energy and height',
    body: 'A body moves up a slope; find the gain in potential energy, 3 marks. Only the vertical height enters, h = d sinθ, and ΔGPE = mgh.',
    trap: 'Substituting the length of the slope as the height, which can overstate the potential energy several times over.'
  },
  'me1-08-4': {
    title: 'Signs for the work done by weight',
    body: 'During a rise or a fall the question asks how much work the weight does, 2–3 marks. Rising, the weight does −mgh; falling, it does +mgh. Work done against gravity is quoted as a positive number.',
    trap: 'Treating the two phrasings as interchangeable, so the sign contradicts what was actually asked, or reporting a negative value where work done against gravity was wanted.'
  },
  'me1-08-5': {
    title: 'Friction loss depends on the path',
    body: 'The same body is moved along different paths and the energy lost to friction is compared, 3–4 marks. Work done by friction is the friction force times the distance actually slid, so a there-and-back journey doubles the loss and the displacement is irrelevant.',
    trap: 'Multiplying friction by the displacement for a return journey, which halves the loss and understates the heating of the surfaces.'
  },

  /* ---------- Ch9 Work–energy principle and power ---------- */
  'me1-09-1': {
    title: 'Work–energy principle in one step',
    body: 'Driving force, resistance and distance given; find the final speed, 4–5 marks. Put the algebraic sum of the works on the left and ½mv² − ½mu² on the right. One equation usually finishes it, which is quicker than F = ma followed by the kinematics formulas.',
    trap: 'Including only the work done by the driving force and dropping the negative work of the resistance, or forgetting to subtract the initial kinetic energy on the right-hand side.'
  },
  'me1-09-2': {
    title: 'Energy balance with friction',
    body: 'A body slides down a rough slope; find the speed at the foot, 5–6 marks. Write mgh = ½mv² + energy lost to friction, with all three terms present and consistent.',
    trap: 'Writing mgh = ½mv² as though the slope were smooth, which makes the speed too high, or adding the friction loss to the left-hand side instead of treating it as an expense.'
  },
  'me1-09-3': {
    title: 'Maximum speed at constant power',
    body: 'A car of rated power P works against a constant resistance; find the maximum speed, then the acceleration at half that speed, 6–7 marks. Maximum speed comes from a = 0, so the driving force equals the resistance and v = P/F. For the second part find the driving force as P/v and then use F = ma.',
    trap: 'Treating P/v as an acceleration, or applying F = ma at the maximum speed without first setting a = 0 to identify the driving force.'
  },
  'me1-09-4': {
    title: 'Average and instantaneous power',
    body: 'Find the average power over a stage, or the instantaneous power at a particular moment, 3–4 marks. Average is W/t or ΔE/t; instantaneous is Fv.',
    trap: 'Using an instantaneous Fv when the question says average power, or the reverse. It is a one-mark slip that usually costs the whole part.'
  },
  'me1-09-5': {
    title: 'Multi-stage energy chains',
    body: 'A body is pushed up a slope, over the top and down the other side; find a speed or the total energy lost, 7–8 marks. Write a single energy equation for the whole journey, taking the state at the start and the state at the end only.',
    trap: 'Missing the friction loss on one of the stages, or taking the height difference of a single stage when the two endpoints are separated by several.'
  },
  'me1-09-6': {
    title: 'Combining P = Fv with the equation of motion',
    body: 'Power and mass given; show that the acceleration falls as the speed rises, or find the acceleration at a given speed, 5 marks. Chain it through: F = P/v, then a = (P/v − R)/m, which decreases as v increases.',
    trap: 'Dividing P by m and calling the result the acceleration, or dropping R during the derivation so the conclusion becomes constant acceleration, which contradicts what the question asked you to show.'
  }
};

/* ---------- 8 formula groups, 45 items ---------- */
window.I18N_EN.formulas = [
  {
    group: 'Uniformly accelerated motion',
    items: [
      { name: 'Velocity from time', f: 'v = u + at',
        note: 'No s in it, so reach for it when the displacement is neither given nor wanted. A deceleration enters as a negative a; do not write a as positive and then try to subtract it by hand.' },
      { name: 'Displacement with t', f: 's = ut + ½at²',
        note: 'No v. When the quadratic returns two times, choose by physical meaning; for a return to the starting point put s = 0 and factorise rather than reaching for the formula.' },
      { name: 'Displacement with v', f: 's = ½(u + v)t',
        note: 'No a. The quickest route when both speeds are known. Valid for constant acceleration only — on a v–t graph that changes slope it is the area, not this average, that is wanted.' },
      { name: 'Velocity–displacement relation', f: 'v² = u² + 2as',
        note: 'No t. First choice for braking distances and for the speed at the foot of a slope. Take the positive root; a negative root belongs to the motion in the opposite direction.' },
      { name: 'Average velocity', f: 'v̄ = (u + v)/2 = s/t',
        note: 'True only for constant acceleration. With variable acceleration it quietly biases the answer, and the integral has to be used instead.' },
      { name: 'Area under a velocity–time graph', f: 's = ∫v dt, distance = ∫|v| dt',
        note: 'Area below the axis counts as negative displacement. Solve v = 0 and split the interval before finding a distance, otherwise the positive and negative parts cancel to nothing.' }
    ]
  },
  {
    group: 'Forces and equilibrium',
    items: [
      { name: 'Newton second law', f: 'F_net = ma',
        note: 'F is the resultant, not any single force. Fix the positive direction first, then add every force with its own sign.' },
      { name: 'Weight', f: 'W = mg',
        note: 'Always vertical, even on a slope — the weight itself never acts along the incline. Use 9.8 or 10 as the paper instructs, and stay with that choice.' },
      { name: 'First law (equilibrium condition)', f: 'ΣF = 0 ⟺ a = 0',
        note: 'At rest and moving at constant velocity are the same condition. In a constant-velocity question do not write ma on the right; the right-hand side is zero.' },
      { name: 'Resolving a force', f: 'F_x = F cosθ, F_y = F sinθ',
        note: 'θ is the angle between the force and the axis you chose, not a fixed horizontal cos and vertical sin. Sketch the triangle before substituting.' },
      { name: 'Resultant magnitude and direction', f: 'R = √(F_x² + F_y²), tanθ = F_y/F_x',
        note: 'The direction must be quoted as an angle to a named line. A magnitude on its own cannot collect the direction mark.' },
      { name: 'Weight components on a slope', f: 'along the plane mg sinθ, perpendicular to the plane mg cosθ',
        note: 'These two decide both the tendency to slide and the normal contact force. Swapping them is the first error in almost every slope question.' },
      { name: 'Lami theorem', f: 'F₁/sinα = F₂/sinβ = F₃/sinγ',
        note: 'α, β and γ are the angles between the other two forces, so one subtraction from 180° is usually needed. Three forces in equilibrium only.' }
    ]
  },
  {
    group: 'Friction',
    items: [
      { name: 'Limiting friction', f: 'F_max = μR',
        note: 'The equality holds only on the point of sliding or once sliding. A body at rest may have friction far below μR.' },
      { name: 'Actual friction before sliding', f: 'F = driving force along the surface (≤ μR)',
        note: 'For a body that does not move, get the friction from equilibrium. Using μR here oversizes the friction and undersizes the acceleration.' },
      { name: 'Coefficient and critical angle', f: 'tanθ = μ',
        note: 'At limiting equilibrium this falls out of dividing the two equations, which is quicker than solving them together. θ is the angle of the slope, not any angle in the diagram.' },
      { name: 'Limiting friction on a slope', f: 'F_max = μmg cosθ',
        note: 'R here is mg cosθ, not mg. The steeper the slope, the smaller the friction available, which is why a steep rough slope still lets a block slide.' },
      { name: 'Normal contact force under an angled pull', f: 'R = mg − F sinθ',
        note: 'A pull angled upwards lightens the body, so the friction limit falls with it. Skipping this step makes every number in the question too large.' }
    ]
  },
  {
    group: 'Connected bodies',
    items: [
      { name: 'Acceleration of a system', f: 'a = (Σ driving force − Σ resistance)/(Σm)',
        note: 'Internal forces such as tension and rod forces cancel. The system method gives a only; a tension needs one body taken on its own.' },
      { name: 'Two masses over a pulley', f: 'a = (m₁ − m₂)g/(m₁ + m₂)',
        note: 'Requires m₁ > m₂ and a taut string. A negative result means the direction was assumed the wrong way round; relabel and carry on.' },
      { name: 'Tension on the hanging side', f: 'T = m₂(g + a)',
        note: 'The heavy side gives m₁g − T = m₁a and the light side T − m₂g = m₂a. Both must yield the same T, which is the check.' },
      { name: 'Apparent weight in a lift', f: 'R = m(g ± a)',
        note: 'Take + for upward acceleration and − for downward. The reading on the scale is always R, never mg.' },
      { name: 'Body dragged across a table', f: 'm₂g − μ m₁g = (m₁ + m₂)a',
        note: 'The normal contact force comes only from m₁ on the table. Writing (m₁ + m₂)g doubles the friction.' }
    ]
  },
  {
    group: 'Calculus in kinematics',
    items: [
      { name: 'Differentiation relations', f: 'v = ds/dt, a = dv/dt = d²s/dt²',
        note: 'Getting a from s(t) means differentiating twice. At rest means v = 0; zero acceleration means a = 0, and the two are not the same question.' },
      { name: 'Integration relations', f: 'v = ∫a dt + C, s = ∫v dt + C',
        note: 'Each integration adds a constant, and the two constants are fixed separately from the initial values. Dropping C shifts the whole answer.' },
      { name: 'Acceleration as a function of displacement', f: 'a = v dv/dx',
        note: 'When a depends on x this is the only route. Integrating a(x) with respect to t does not work.' },
      { name: 'Definite integral for displacement', f: 's = ∫[t₁→t₂] v dt',
        note: 'Signed. For a total distance, split at the times when v = 0 and add the absolute values of the pieces.' },
      { name: 'Condition for a turning point', f: 'dv/dt = 0 or dv/dx = 0',
        note: 'Only a candidate. Confirm a maximum with the second derivative or by comparing the endpoints, and do not assume the first stationary point is the largest.' }
    ]
  },
  {
    group: 'Momentum and impulse',
    items: [
      { name: 'Momentum', f: 'p = mv',
        note: 'A vector. Bodies approaching each other must be substituted with opposite signs; making both positive is the first error on every momentum question.' },
      { name: 'Impulse', f: 'I = Ft = mv − mu',
        note: 'On a rebound v and u have opposite signs, so the change is m(v + |u|). The shorter the contact time, the larger the average force.' },
      { name: 'Conservation of momentum', f: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂',
        note: 'Write take right as positive before substituting. It covers collisions, explosions and recoil, and holds only over a short time when an external force such as friction acts.' },
      { name: 'Common velocity after coalescence', f: 'v = (m₁u₁ + m₂u₂)/(m₁ + m₂)',
        note: 'Kinetic energy is not conserved once the bodies stick, so the loss has to be computed separately. Using energy conservation for v is always wrong.' },
      { name: 'Kinetic energy lost', f: 'ΔKE = ½m₁u₁² + ½m₂u₂² − ½(m₁+m₂)v²',
        note: 'Check that the result is positive; a negative loss means the common velocity was miscalculated, so go back rather than writing it down.' }
    ]
  },
  {
    group: 'Work and energy',
    items: [
      { name: 'Work done by a constant force', f: 'W = Fd cosθ',
        note: 'θ is the angle between the force and the displacement. A force perpendicular to the motion does no work, which is why the normal contact force is so often wasted effort.' },
      { name: 'Kinetic energy', f: 'KE = ½mv²',
        note: 'A scalar, depending on speed only. Doubling the speed quadruples the energy, and that square is the quickest sanity check on an answer.' },
      { name: 'Change in kinetic energy', f: 'ΔKE = ½mv² − ½mu²',
        note: 'Square first, then subtract. It is never ½m(v − u)².' },
      { name: 'Gravitational potential energy', f: 'GPE = mgh',
        note: 'h is the vertical height difference. On a slope use d sinθ, not the length of the slope.' },
      { name: 'Work–energy principle', f: 'W_net = ½mv² − ½mu²',
        note: 'Add the work of every force with its sign on the left, friction as a negative. One missing term shifts the whole answer.' },
      { name: 'Energy conservation with friction', f: 'mgh = ½mv² + W_friction',
        note: 'Energy lost to friction is always an expense on the right. Moving it to the left creates energy out of nothing.' }
    ]
  },
  {
    group: 'Power',
    items: [
      { name: 'Definition of power', f: 'P = W/t',
        note: 'This is an average. Use it when average power is asked, and change to Fv when a single instant is meant.' },
      { name: 'Power and speed', f: 'P = Fv',
        note: 'F is the driving force, not the resultant. At constant power, a rising v means a falling F and therefore a falling acceleration.' },
      { name: 'Maximum speed', f: 'v_max = P/F_resistance',
        note: 'The first line of the derivation sets a = 0 so that the driving force equals the resistance. Substituting the data without that step is the usual error.' },
      { name: 'Acceleration at constant power', f: 'a = (P/v − R)/m',
        note: 'The larger the speed the smaller the acceleration, tending to zero. Never divide P by m and call it a.' },
      { name: 'Work and power as an integral', f: 'W = ∫P dt, P = dW/dt',
        note: 'Given P(t), integrate for the work; given W(t), differentiate for the instantaneous power. W/t gives only the average.' },
      { name: 'Efficiency', f: 'η = useful output / total input × 100%',
        note: 'A ratio, so it carries no unit. If you have already multiplied by 100, do not add a per cent sign as well — the duplicated unit costs a format mark.' }
    ]
  }
];
