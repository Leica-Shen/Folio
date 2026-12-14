/* ============================================================
   mech/lessons-en.js — 9709 Paper 4 Mechanics, English edition · Chapters 1–9
   Block-for-block parallel to data/mech/lessons.js: same number of blocks,
   same block types in the same order, same table shapes, same step counts.
   Block types used: prose / callout / steps / worked / table.
   British mechanics English: maths, metre, centimetre, trolley;
   symbols untouched (v = u + at, μR, m s⁻²).
   g = 9.8 m s⁻² unless the question says otherwise (the CIE 9709 data booklet uses g = 10; use whatever the question states).
   ============================================================ */
window.LESSONS_EN = window.LESSONS_EN || {};

/* ==================== Chapter 1 ==================== */
window.LESSONS_EN[1] = {
  lead: 'This chapter answers one question only: where is it now, how fast, and where will it be next — with no interest at all in why.',
  summary: [
    'Displacement is the directed straight line from start to finish; distance is the total length travelled, and on a there-and-back trip the two are not equal.',
    'The four constant-acceleration equations: v = u + at, s = (u + v)t/2, s = ut + ½at², v² = u² + 2as.',
    'How to choose: the quantity the question does not give you is the symbol you want to avoid.',
    'Multi-stage problems: the speed at the join belongs to both stages and must be written down explicitly.',
    'On a v–t graph the gradient is acceleration and the area is displacement; area below the axis counts as negative.'
  ],
  blocks: [
    { t: 'prose', title: 'Starting with one jab at the brake', body:
      'You are driving at 72 km/h, which is 20 m/s. The light ahead turns red, you press the brake, and the car stops in 4 seconds.\n\nOnly three things in that whole episode are worth writing down: how fast you were going at the moment you pressed, how quickly the braking took the speed away, and how far you travelled between pressing and stopping. Mechanics gives them three names: **initial velocity u, acceleration a, displacement s**.\n\nNotice what is missing: no “why did it stop”. That is friction (Chapter 4) and force diagrams (Chapter 2). This chapter describes the motion and refuses to ask the cause — which is why you will find not one force in its four equations: no N, no kg, no newtons anywhere.\n\nThat is also why kinematics looks like the easiest topic and is the easiest to lose marks on. It is so simple that there is nothing to think about; everything depends on getting the symbols and the units right.' },
    { t: 'prose', title: 'The three constant-acceleration formulae are really one sentence', body:
      '**Constant acceleration** means: every second, the velocity gains (or loses) the same amount. If that is so, then over the whole stretch the average velocity is just the average of the first and last velocities:\n\naverage velocity = (u + v) / 2\n\nMultiply by the time and you have the displacement: s = (u + v)t / 2. That is the core; the others are rearrangements of it.\n\nSubstitute v = u + at and you get s = ut + ½at². Put t = (v − u)/a into it and you get v² = u² + 2as.\n\nTogether the four have a single structure — pick three, find the other: five quantities u, v, a, s, t, and any three of them determine the rest. A very practical rule for choosing: **the quantity the question has not given you is the symbol you want to avoid** — if it is not in the equation, you do not need it.' },
    { t: 'table', title: 'What the question gives you decides which equation you use', head: ['Quantity missing', 'Which equation', 'Typical question'], align: ['l', 'l', 'l'],
      rows: [
        ['t missing', 'v² = u² + 2as', 'shortest braking distance'],
        ['s missing', 'v = u + at', 'speed and time only'],
        ['v missing', 's = ut + ½at²', 'u and a given, distance wanted'],
        ['a missing', 's = (u + v)t / 2', 'first and last velocities both given'],
        ['several stages', 'write each stage, the speed at the join is shared', 'cruise then brake'],
        ['vertical motion', 'the same four, with a = ±g (up positive → −g)', 'throwing up, free fall']
      ],
      notes: 'Before choosing an equation, count the knowns: of u, v, a, s and t three are given, and of the remaining two one is wanted while the other is exactly the symbol that must not appear.' },
    { t: 'worked', title: 'Braking: cruise first, then slow down, join the two', body:
      'Question: a car travels at a steady 20 m/s for 3 s, then brakes with a deceleration of 5 m/s² until it stops. Find the total displacement and the total time.\n\nIt looks like a big question, but it is only two stretches of constant acceleration (the first with a = 0) glued end to end. The work is in fixing the positive direction first and then being explicit about the velocity at the join.',
      steps: [
        '① Fix the positive direction: take the direction of travel as positive. Every velocity and displacement along the direction of travel is positive; under braking the acceleration points the opposite way, so it is written a = −5 m/s². The minus sign carries meaning, it is not decoration.',
        '② Stage one is steady speed, a = 0: displacement s₁ = 20 × 3 = 60 m; the final velocity is still 20 m/s (steady speed does not change velocity — write this line out, stage two is going to need it).',
        '③ Stage two: initial velocity u = 20 m/s (that is stage one’s final velocity), final velocity v = 0, a = −5 m/s². Find the time first, with v = u + at: 0 = 20 − 5t → t = 4 s.',
        '④ The displacement of this stage, with s = (u + v)t / 2 = (20 + 0)/2 × 4 = 40 m. This equation is allowed here because stage two is uniformly decelerating, so the average velocity really is 10 m/s.',
        '⑤ Check it by another route: v² = u² + 2as → 0 = 400 + 2 × (−5) × s → −10s = −400 → s = 40 m, agreeing with step ④.',
        '⑥ Add the two stages: total displacement = 60 + 40 = 100 m; total time = 3 + 4 = 7 s.'
      ],
      answer: 'So the car covers **100 m** in **7 s**. The whole question turns on one move: **the final velocity of stage one must be carried over, unchanged, as the initial velocity of stage two** — it is not zero, and it is not something to work out again. Most lost marks on multi-stage questions are lost by leaving that sentence out.' },
    { t: 'misconception',
      title: 'Displacement and distance are the easiest pair to confuse',
      think: '“The car goes 40 m forward and then 10 m back, so it travelled 50 m — and its displacement is 50 m too, right?”',
      why: 'In everyday speech “how far” always means distance; only in physics do the two split. Merging them is a reasonable instinct — it just costs marks here.',
      breaks: 'Send the car back: distance 40 + 10 = 50 m, but displacement 40 − 10 = 30 m. Average speed uses 50 m; average velocity uses 30 m. Same journey, answers 40% apart.',
      fix: 'One line: **displacement looks at the two ends, distance looks at the whole trip.** Self-check: ask “would this number shrink if it came back the same way?” Yes means displacement, no means distance.' },
    { t: 'selfexplain',
      ask: 'The teacher asks: why split this into a cruise stage and a braking stage instead of using s = ut + ½at² once from start to finish?',
      answer: 'Because the acceleration only exists in the second stage. In the first stage a = 0; in the second a ≠ 0. A single formula needs one constant a, and each stage has only one. The reason to split is never “the question is written that way” — it is **constant acceleration inside each stage**.' },
    { t: 'callout', variant: 'trap', title: 'Distance and displacement are two different things, and the sign is not decoration', body:
      'Throw a ball vertically upwards at 19.6 m/s, with g = 9.8 m/s². At t = 2 s it reaches its highest point, 19.6 m up; at t = 4 s it is back in your hand.\n\n**Distance** = 19.6 m up + 19.6 m down = 39.2 m. **Displacement** = 0, because the start and the finish are the same point.\n\nWhy it goes wrong: in everyday speech “how far did it go” means distance, while s in physics always means displacement — the directed line from start to finish. In English the two words sit very close together.\n\nWhat it costs: the question asks for “the displacement in 4 s”, you answer 39.2 m, and four marks go at once. Worse, on a v–t graph question, adding the area below the axis as though it were positive gives a displacement that is too large.\n\nHow to guard against it: whenever the words up and down, back and forth, or bounce appear, put a circle round the start point and another round the finish point in your head, and only then decide whether the distance has to be taken in two pieces.' },
    { t: 'steps', title: 'The v–t graph: gradient is acceleration, area is displacement', items: [
      '① Read the units and the scale on both axes first: t/s across, v/(m s⁻¹) up. Misread the scale and everything after it is wrong.',
      '② The gradient of each straight section = (v₂ − v₁)/(t₂ − t₁) = the acceleration. A positive gradient means speeding up; a negative one means the velocity is decreasing (or that it is accelerating the other way).',
      '③ The area between the line and the time axis = displacement. Any part **below** the axis counts as negative area, because it belongs to motion in the reverse direction.',
      '④ Compare with this chapter’s braking question: 0–3 s is a flat line at height 20, area 20 × 3 = 60; 3–7 s is a triangle sloping down to 0, area ½ × 4 × 20 = 40; the total area is 100 m, exactly what the worked example produced.',
      '⑤ “When is it furthest from the start” is answered by the moment before the positive and negative areas cancel to zero — not the moment the velocity is zero. The two are usually not the same instant.'
    ] }
  ]
};

/* ==================== Chapter 2 ==================== */
window.LESSONS_EN[2] = {
  lead: 'A force is not what makes a body move; it is what makes a body change how it moves. Newton said that once, and the exam asks you to calculate with it a hundred times.',
  summary: [
    'ΣF = ma: the resultant force equals mass times acceleration — not force equals weight, and not force equals velocity.',
    'Five moves for a force diagram: one body only, list every force, fix the positive direction, write the equation, count the unknowns.',
    'Vertically: accelerating up gives R = m(g + a) (apparent gain), accelerating down gives R = m(g − a) (apparent loss).',
    'A scale reading measures the normal contact force, not the weight; the weight is always mg.',
    'If a direction has no acceleration, write ΣF = 0 in that direction.'
  ],
  blocks: [
    { t: 'prose', title: 'The bathroom scale in the lift', body:
      'You stand on a scale in a lift. When the lift is still, the scale reads 60 kg. In the second it starts accelerating upwards, the number grows; as it nears your floor and begins to slow down, the number shrinks.\n\nYou have not lost a gram of flesh, yet the scale “sees” a different weight. Why? Because a scale never measures your weight; it measures **the force it pushes up on the soles of your feet** — the normal contact force R it gives you.\n\nThat contact force has two jobs at once: first, cancel your weight mg so that you do not fall through the floor; second, supply an extra acceleration when one is needed. Those two jobs together are the whole of Newton’s second law:\n\n**resultant force = mass × acceleration**, written ΣF = ma.\n\nIt is emphatically not “force = weight”, and not “force = velocity”. A large velocity does not mean a large resultant force — in steady straight-line motion the resultant force is zero, even at 300 m/s.' },
    { t: 'steps', title: 'Drawing a force diagram: five moves, none of them optional', items: [
      '① Choose one body and **draw only that body**. The wall, the rope and the floor beside it are not drawn as objects; only the forces they exert on your body are drawn.',
      '② List the forces one by one: the weight mg always acts vertically downwards (the only force that needs no contact to exist); a surface gives a contact force R perpendicular to that surface; a rope gives a tension T along the rope, towards the other end; friction acts along the contact surface.',
      '③ Fix the positive direction, usually **along the motion (or the acceleration)**, then write each force as a positive or a negative number according to its direction. This step is the skeleton of the whole question — write it on paper, do not do it in your head.',
      '④ Write ΣF = ma: on the left the forces added with their signs, on the right m times a. If some direction has no acceleration (a box sliding on level ground, vertically), write ΣF = 0 in that direction instead.',
      '⑤ Count the unknowns: one equation solves one unknown. If you have fewer equations than unknowns, you have missed a force or missed a direction.'
    ] },
    { t: 'table', title: 'Several vertical cases, and the contact force differs in each', head: ['Case', 'Equation', 'R equals'], align: ['l', 'l', 'l'],
      rows: [
        ['At rest, or rising/falling at steady speed', 'R − mg = 0', 'mg, the normal reading'],
        ['Accelerating upwards at a', 'R − mg = ma', 'm(g + a), reading rises (apparent gain)'],
        ['Accelerating downwards at a', 'mg − R = ma', 'm(g − a), reading falls (apparent loss)'],
        ['Free fall', 'mg − R = mg', '0, complete apparent weightlessness'],
        ['Decelerating while rising', 'the same as accelerating downwards', 'm(g − a)']
      ] },
    { t: 'worked', title: 'A lift accelerating upwards: what does the scale read', body:
      'Question: a person of mass 60 kg stands on a scale in a lift which accelerates upwards at 1.5 m/s². Find the contact force on the person, and the “weight” the scale displays (g = 9.8 m/s²).\n\nWhat makes this question worth doing is that it draws two forces, fixes one positive direction and solves one equation — the smallest complete demonstration of F = ma there is.',
      steps: [
        '① Fix the positive direction: take vertically upwards as positive, because the acceleration is upwards. Taking downwards as positive flips every sign and gives the same answer by a longer road.',
        '② List the forces: only two act on the person. Weight = 60 × 9.8 = 588 N, acting downwards, so written −588. The contact force R acts upwards, written +R.',
        '③ Write the equation: R − 588 = 60 × a = 60 × 1.5 = 90.',
        '④ Solve: R = 588 + 90 = 678 N.',
        '⑤ The scale reading is “that contact force expressed in kg”, that is R ÷ g = 678 ÷ 9.8 = 69.18… ≈ 69 kg.',
        '⑥ Check: use R = m(g + a) = 60 × (9.8 + 1.5) = 60 × 11.3 = 678 N. The two routes agree.'
      ],
      answer: 'R = **678 N**, and the scale shows about **69 kg**, 9 kg heavier than the usual 60 kg. The sentence to keep is this: **the reading rises not because the person got heavier, but because the contact force now has to supply an upward acceleration. The person’s weight is 588 N throughout.**' },
    { t: 'worked', title: 'Horizontal direction: dragging a box', body:
      'Question: a 20 kg box on level ground is dragged by a horizontal force of 60 N against a constant resistance of 20 N. Find the acceleration, and the velocity after 3 s from rest together with the distance covered in those 3 s.\n\nA horizontal question has one move that a vertical one does not: it has to say why the vertical direction can be left alone.',
      steps: [
        '① Fix the positive direction: horizontal and forwards, the direction of motion.',
        '② Look at the vertical direction first: the box slides on the ground with no vertical acceleration, so R − 20 × 9.8 = 0, giving R = 196 N. This number is not needed in this question, but if the ground is rough it is needed in the very next step to get the friction (Chapter 4), so make a habit of working it out.',
        '③ Horizontally there are only two forces: the pull +60 N and the resistance −20 N. Weight and contact force are both perpendicular to the horizontal, so they do not enter this equation.',
        '④ Resultant = 60 − 20 = 40 N, pointing forwards. Write F = ma: 40 = 20a → a = 2 m/s².',
        '⑤ Velocity after 3 s, from v = u + at = 0 + 2 × 3 = 6 m/s.',
        '⑥ Displacement in 3 s, from s = ut + ½at² = 0 + ½ × 2 × 9 = 9 m. Check: s = (0 + 6)/2 × 3 = 9 m, the same.'
      ],
      answer: 'a = **2 m/s²**, v = **6 m/s**, s = **9 m**. Step ② is not padding: it explains why the 196 N weight never appears in the horizontal equation, and in an exam that sentence is where the method marks live.' },
    { t: 'callout', variant: 'trap', title: 'Weight does not disappear because you are accelerating', body:
      'The usual wrong answer looks like this: for a lift accelerating downwards, write mg − R = ma, get R = 588 − 90 = 498 N, and then carry straight on with “so the person is in apparent weightlessness and their weight has become 498 N”. The first half is right, the second half is wrong.\n\nWeight is always mg = 588 N. It is fixed by the mass and by the local gravitational field, and has nothing whatever to do with which lift you are standing in. What changes is the **contact force**, which is what the scale reads.\n\nWhy it goes wrong: the reading of a bathroom scale looks so much like “your weight changing”, because since childhood a scale is exactly how we measure weight.\n\nWhat it costs: if the question then asks “what is the person’s weight at this moment”, 498 N loses the whole question. The more hidden damage comes later — friction needs R, so if you mis-remember “R falls in apparent weightlessness” as “weight falls”, you will scale down the components of mg on an inclined plane too, and every line after that is wrong.\n\nOne sentence to hold on to: **acceleration changes the contact force, never the weight.**' }
  ]
};

/* ==================== Chapter 3 ==================== */
window.LESSONS_EN[3] = {
  lead: 'A force at an angle cannot simply be added to others; split it into horizontal and vertical, then deal with each direction on its own.',
  summary: [
    'Resolving: the force is the hypotenuse, the horizontal component is F cos θ and the vertical component F sin θ (θ measured from the horizontal).',
    'When the angle given is measured from the vertical the two swap over; put θ = 0 in to check and you cannot get it wrong.',
    'In two dimensions always write one equation per direction; only when there is vertical acceleration do the two equations really couple.',
    'On an incline the component of weight along the slope is mg sin θ and perpendicular to it is mg cos θ.',
    'Symmetrical suspension: 2T cos θ = mg; the wider the angle the larger the tension, which is why a washing line can never be pulled straight.'
  ],
  blocks: [
    { t: 'prose', title: 'Why the handle of a trolley is slanted', body:
      'You are dragging a 20 kg trolley case through the airport, the handle at about 30° to the horizontal. Your arm pulls with 50 N along the handle — and that single force is doing two jobs at once: pulling the case forwards, and lifting it a little.\n\nOne force split into two jobs is called **resolving**. Why is the handle built at a slant? Because the vertical component lifts the case slightly, the pressure on the floor drops, friction drops with it, and it is easier than pushing horizontally. You can see that “why” already; Chapter 4 will let you calculate it.\n\nThere is only one way to split a force, and it needs no inspiration: draw a right-angled triangle with **the force as the hypotenuse** and the horizontal and vertical directions as the two legs, where θ is the angle between the force and the horizontal. Then:\n\nhorizontal component = F cos θ, vertical component = F sin θ.\n\nIf you cannot remember which is sin and which is cos, it does not matter — step ④ below gives a three-second self-check.' },
    { t: 'steps', title: 'Four steps to resolve; get the angle wrong and everything is wrong', items: [
      '① From the point where the force acts, draw a horizontal dashed line and mark the angle θ between the force and the horizontal — and make sure whether that angle is measured from the horizontal or from the vertical.',
      '② The force is the hypotenuse; the leg next to θ takes cos: Fx = F cos θ (because cos is defined as adjacent over hypotenuse).',
      '③ The leg opposite θ takes sin: Fy = F sin θ.',
      '④ Three-second self-check: let θ = 0. Now the force is purely horizontal, so the vertical component must be 0 and the horizontal component must be F. cos 0 = 1 and sin 0 = 0, which matches — so you have not swapped them.',
      '⑤ If the question gives the angle α from the **vertical**, the two legs swap: Fx = F sin α, Fy = F cos α. Still use the check in step ④ — when α = 0 the force is vertically upwards, so Fx must be 0.'
    ] },
    { t: 'table', title: 'The standard angles, known by reflex', head: ['θ', 'sin θ', 'cos θ', 'tan θ'], align: ['l', 'r', 'r', 'r'],
      rows: [
        ['0°', '0', '1', '0'],
        ['30°', '0.5', '0.866', '0.577'],
        ['45°', '0.707', '0.707', '1'],
        ['60°', '0.866', '0.5', '1.732'],
        ['90°', '1', '0', 'undefined']
      ],
      notes: 'sin 30° = cos 60° = 0.5, the two angles are complementary; learn the 30° / 45° / 60° set by heart, they are the fastest to check an answer with.' },
    { t: 'worked', title: 'Pulling at an angle: horizontal acceleration and contact force together', body:
      'Question: a 20 kg box sits on level ground; a rope at 30° above the horizontal pulls with 50 N; the ground is smooth. Find the horizontal acceleration of the box and the contact force from the ground (g = 9.8 m/s²).\n\nOne thing must be remembered in this kind of question: horizontal and vertical equations are written separately, and the two components of one force each go into their own direction.',
      steps: [
        '① Fix the directions: horizontal and forwards as positive, vertically upwards as positive; the two sets of equations do not interfere.',
        '② Resolve the pull: horizontal component = 50 × cos 30° = 50 × 0.866 = 43.3 N; vertical component = 50 × sin 30° = 50 × 0.5 = 25.0 N.',
        '③ Horizontal direction: the ground is smooth, so only the horizontal component of the pull acts, 43.3 = 20a → a = 2.165 ≈ 2.2 m/s².',
        '④ Vertical direction: the box has not left the ground, so the acceleration there is 0. Upwards we have R and 25.0 N, downwards the weight 20 × 9.8 = 196 N, so R + 25.0 − 196 = 0.',
        '⑤ Solve: R = 196 − 25.0 = 171 N.',
        '⑥ Sanity check: the vertical component points up and is “helping to lift”, so R ought to be smaller than the 196 N of the unpulled case, and 171 < 196 — the direction is right.'
      ],
      answer: 'a ≈ **2.2 m/s²** and R = **171 N**. One step further: if the pull grows while the angle stays the same, R keeps falling; when the vertical component reaches 196 N, that is F = 196 ÷ 0.5 = 392 N, then R = 0 and the box begins to leave the ground. **From that instant there is a vertical acceleration and the equation must be rewritten** — and that is the second part this type of question loves to ask.' },
    { t: 'worked', title: 'A lamp on two ropes: three forces in equilibrium', body:
      'Question: a lamp of weight 50 N hangs from two equal ropes, each at 40° to the vertical. Find the tension in each rope.\n\nA body at rest has zero acceleration, so ΣF = ma collapses into ΣF = 0 — that is what an equilibrium question is.',
      steps: [
        '① The lamp is at rest, so the resultant is zero in both directions. Take vertically upwards as positive.',
        '② The two ropes are symmetrical, so the tensions are equal in magnitude; call both T — this removes one unknown, and that is the practical use of the word “symmetry”.',
        '③ Resolve the tensions: the 40° given is the angle **to the vertical**, so the vertical component uses cos: T cos 40°; the horizontal component uses sin: T sin 40°.',
        '④ Horizontally the two components are equal and opposite and cancel exactly (0 = 0), which is why only the vertical direction needs working out.',
        '⑤ Vertically: 2T cos 40° − 50 = 0. With cos 40° = 0.766, 2 × 0.766 × T = 50, that is 1.532T = 50, so T = 32.6 N.',
        '⑥ Check: 2 × 32.6 × 0.766 = 49.94 ≈ 50 N, matching the weight of the lamp.'
      ],
      answer: 'Each rope carries about **33 N**. The conclusion is counter-intuitive and must be remembered: **the wider the angle between the ropes (the closer to horizontal), the larger the tension**. Change 40° to 80° and T = 50 ÷ (2 cos 80°) = 50 ÷ 0.347 = 144 N, more than four times as much. That is why a washing line can never be pulled dead straight — pull it flat and the line breaks first.' },
    { t: 'callout', variant: 'trap', title: 'On an incline, do not swap the two components of weight', body:
      'A block sits on a plane inclined at θ, and its weight mg acts vertically downwards. Resolve it along the plane and perpendicular to the plane, and you get:\n\nalong the plane: **mg sin θ**; perpendicular to the plane: **mg cos θ**.\n\nPlenty of people swap sin and cos here, because the impression “horizontal means cos” is so deeply set.\n\nWhy it goes wrong: on an incline question θ is between the plane and the horizontal, while the angle opposite the along-plane component of the weight is really 90° − θ, and one twist of the geometry is enough to lose your bearings. Drawing the triangle small and marking the angle clearly beats memorising.\n\nWhat it costs: R and the resultant along the plane are both wrong, the friction μR is wrong with them, and the acceleration can come out a factor of two out. At θ = 30°, for instance, writing cos where sin belongs turns R from 0.866mg into 0.5mg — and the friction with it drops by half.\n\nThere is only one self-check, but it is a good one: let θ = 0, so the plane becomes horizontal. Then the along-plane component must be 0 (mg sin 0 = 0 ✓) and the perpendicular component must be mg (mg cos 0 = mg ✓). If both come out, you have not swapped them.' }
  ]
};

/* ==================== Chapter 4 ==================== */
window.LESSONS_EN[4] = {
  lead: 'Friction does not oppose motion; it opposes relative sliding — which is why it sometimes pushes you along.',
  summary: [
    'Friction opposes relative sliding, not motion — so it can be a driving force.',
    'In F = μR the R is the normal contact force: on an incline R = mg cos θ, and an angled pull changes R too.',
    'While nothing moves, friction equals the applied force (up to μR); only once it moves does it equal μR.',
    'The direction of friction is always opposite to the relative sliding — first decide “which body slides which way relative to which”.',
    'The angle of friction λ satisfies tan λ = μ, independent of mass.'
  ],
  blocks: [
    { t: 'prose', title: 'That first shove at the sofa', body:
      'You push the living-room sofa. With a small force it does not budge; push harder and at some point it goes with a lurch, and after that it is easier to keep moving.\n\nThat lurch contains two identities of friction.\n\n**Before it moves**: the friction from the floor is supplied on demand — ask for 30 N and it gives 30 N, ask for 50 N and it gives 50 N, as long as you stay under a limit. That limit is the limiting friction, equal to μR.\n\n**Once it is moving**: the friction stays at roughly that limit, and always points opposite to the relative sliding.\n\nSo the sentence “friction equals μR” is only true in two situations: the instant before sliding begins, and while it is already sliding. At rest with a small applied force, friction is less than μR, and exactly equal to the applied force.' },
    { t: 'prose', title: 'What R actually is, and why it keeps appearing in the friction formula', body:
      'The R in F = μR is not the weight; it is **the normal contact force between the surfaces**.\n\nOn level ground it happens to equal mg, which is why so many people remember it as μmg. But the moment there is an angled pull (the Chapter 3 case) or an incline, R stops being mg: pulling upwards at an angle reduces R, and on an incline R = mg cos θ.\n\nSo the correct order is always the same: first write ΣF = ma **perpendicular to the contact surface** (usually there is no acceleration in that direction, so it becomes ΣF = 0) and solve for R; then put that R into μR.\n\nThis habit rescues most incline questions. People who skip the step and write μmg straight down lose marks on inclines and angled pulls in a row, and each time believe they were right.' },
    { t: 'worked', title: 'Decide first whether it moves, then decide which friction to use', body:
      'Question: an 8 kg box rests on level ground, with μ = 0.4 between box and ground. Find the acceleration when (a) a horizontal push of 25 N is applied, (b) a horizontal push of 40 N is applied (g = 9.8 m/s²).\n\nThe point of this question is not the arithmetic but the **decision**: has the applied force passed the limiting friction or not?',
      steps: [
        '① Find the normal contact force first: no vertical acceleration, so R − 8 × 9.8 = 0 → R = 78.4 N. R equals mg only on level ground with no angled force.',
        '② Work out the limiting friction: μR = 0.4 × 78.4 = 31.36 N. This number is a threshold; from here on you compare the push with it.',
        '③ (a) 25 N < 31.36 N, so it will not move and a = 0. Note that the friction is **not** 31.36 N here but exactly 25 N — it supplies just enough to cancel the applied force and not a newton more.',
        '④ (b) 40 N > 31.36 N, so the box moves; friction now takes its limiting value 31.36 N, directed against the motion.',
        '⑤ Resultant = 40 − 31.36 = 8.64 N, and F = ma gives 8.64 = 8a → a = 1.08 ≈ 1.1 m/s².',
        '⑥ Check by reasoning: on a smooth floor a would be 40 ÷ 8 = 5 m/s²; friction “eats” only 31.36 N, leaving 8.64 N, so the answer should be far below 5. The direction and the size are both sensible.'
      ],
      answer: '(a) a = **0** with friction = **25 N**; (b) a ≈ **1.1 m/s²** with friction = **31.36 N**. The comparison is the most examined sentence in this chapter: **while it is not moving, friction equals the applied force; only once it moves does it equal μR.** Write that decision out in your solution and that is where the method marks are.' },
    { t: 'worked', title: 'Friction on an incline: two components plus one R', body:
      'Question: a 5 kg block slides from rest down a plane inclined at 30°, with μ = 0.3 between block and plane. Find the acceleration down the slope (g = 9.8 m/s²).\n\nThis question uses the components of Chapter 3 and the μR of this chapter one after the other — the first time the two ideas combine.',
      steps: [
        '① Fix the directions: down the slope as positive (the block is going down), and write a separate equation perpendicular to the slope.',
        '② Component of weight along the slope: 5 × 9.8 × sin 30° = 49 × 0.5 = 24.5 N, pointing down the slope.',
        '③ There is no acceleration perpendicular to the slope (the block stays on it), so R = mg cos 30° = 49 × 0.866 = 42.4 N. Note that it is the cos component here, not 49 N.',
        '④ The block slides down relative to the plane, so the friction it receives points up the slope: μR = 0.3 × 42.4 = 12.72 N.',
        '⑤ Write the equation along the slope: 24.5 − 12.72 = 5a → 11.78 = 5a → a = 2.356 ≈ 2.4 m/s².',
        '⑥ Sanity check: with no friction a = g sin 30° = 4.9 m/s²; adding friction brings it down to 2.4, same direction, sensible size.'
      ],
      answer: 'a ≈ **2.4 m/s²**. Look again at step ③: R is 42.4 N, not 49 N. **Write the friction as μmg = 0.3 × 49 = 14.7 N and a comes out at 1.96 m/s², a 20% error.** This mistake is extremely common on incline questions.' },
    { t: 'callout', variant: 'trap', title: 'Friction follows relative sliding, not your instinct', body:
      'A conveyor belt runs to the right at 2 m/s. You place a box gently on it with initial velocity 0. At that instant the box is sliding left relative to the belt, so the friction the belt gives the box points **to the right** — friction is pushing the box forwards, it is a driving force.\n\nMany people see “friction opposes motion”, write it to the left by reflex, and every equation afterwards is reversed.\n\nWhy it goes wrong: almost every example in the textbook is “something slowed down by friction”, which sets the impression before you start. The real definition is that friction opposes **relative sliding**, not the motion itself.\n\nWhat it costs: on inclines, conveyor belts and stacked blocks a wrong sign puts the acceleration in the wrong direction and destroys the v and s that follow; and the answer usually still “looks reasonable”, so your own check will not catch it.\n\nTwo questions, in this order. First: “which body is sliding which way relative to the other?” — friction always points to stop that relative sliding. Second: “is this friction, for this particular body, driving it or resisting it?” The two answers may differ, and that is not a contradiction.' },
    { t: 'table', title: 'Five situations, and what friction takes as its value', head: ['Situation', 'Size of friction', 'Direction'], align: ['l', 'l', 'l'],
      rows: [
        ['At rest, applied force below the limit', 'equal to the applied force (variable, not μR)', 'opposite to the applied force'],
        ['At rest, applied force just at the limit (critical)', '= μR', 'opposite to the sliding that is about to start'],
        ['Already sliding', '= μR (roughly constant)', 'opposite to the relative sliding'],
        ['Belt / stacked blocks, the two speeds differ', '= μR', 'opposite to the **relative** sliding, not necessarily opposite to the motion'],
        ['Critical sliding (angle of friction λ)', 'tan λ = μ', 'λ is the inclination at which sliding just begins']
      ],
      notes: 'How the angle of friction λ is used: put the block on a plane and raise the incline slowly; at λ it just begins to slide, so mg sin λ = μ mg cos λ, and cancelling mg cos λ from both sides gives **tan λ = μ**, independent of mass. That is why blocks of different masses all start sliding at the same angle on the same plane.' }
  ]
};

/* ==================== Chapter 5 ==================== */
window.LESSONS_EN[5] = {
  lead: 'Two bodies joined together share one acceleration but not one set of forces — write an equation for each, then tie them with the same rope.',
  summary: [
    'Connected bodies: same acceleration, different forces; write two equations, there is only one tension.',
    'Find a first from the whole system (tension is internal and cancels), then isolate to find T.',
    'Over a fixed pulley with a light rope the tensions on the two sides are equal; the final velocity of A is the final velocity of B.',
    'Test the tension: on the hanging side T must be less than mg, otherwise it has no acceleration.',
    'In a lift T = m(g ± a); it depends on the direction, never on the weight.'
  ],
  blocks: [
    { t: 'prose', title: 'The two ends of one rope', body:
      'A fixed pulley hangs from the ceiling. One end of the rope carries a 3 kg block A resting on a smooth horizontal table; the other end carries a 2 kg weight B. Release it and B falls while A is dragged across the table.\n\nWatch what happens: the two bodies have exactly the same speed and exactly the same acceleration, because the rope does not stretch — however far A goes, B descends by the same amount.\n\nBut their **forces** are quite different: A is pulled only by the rope (horizontally), while B is pulled by the rope and by its own weight at the same time. So:\n\n**you must write two equations, and there is only one unknown, the tension T.**\n\nThat is the whole structure of a connected-bodies question. It is not hard; what is hard is agreeing to write it twice. Write it once and you will certainly mix A’s weight into B’s equation somewhere.' },
    { t: 'steps', title: 'Solving connected bodies: four steps, in this order', items: [
      '① Fix one common positive direction: take the direction the system will actually move, say A to the right and B downwards. Both bodies share that convention and both accelerations are called a.',
      '② Look at the whole system once: treat A, B and the rope as one body. The tension is an **internal** force — equal and opposite — and as long as both bodies are inside the system it cancels automatically. What is left is only the external force that can drive the system, here the weight of B.',
      '③ Use ΣF = ma on the whole system to get a: this is the quickest step, because it contains one unknown only.',
      '④ Isolate one body: take A (or B) alone and write its own F = ma; now T is external, and putting in the a you just found gives T.',
      '⑤ Cross-check: work out T again from the other body’s equation; the two answers must be equal. Fifteen seconds, and it catches nine tenths of algebraic slips.'
    ] },
    { t: 'worked', title: 'Table plus hanging mass: whole system for a, one body for T', body:
      'Question: A of mass 3 kg rests on a smooth horizontal table and is joined by a light rope over a fixed pulley at the table edge to a hanging B of mass 2 kg. Find the acceleration of the system and the tension in the rope (g = 9.8 m/s²).\n\nNote the two words “light rope” and “smooth pulley”: they mean “the mass of the rope is negligible, so the tension is the same at both ends” and “the pulley does not change the size of the tension”.',
      steps: [
        '① Fix the directions: A to the right as positive, B downwards as positive. These are not the same direction in space, but they are the same motion of the system, so the acceleration has one size, called a.',
        '② Whole system: the only force that can move the whole thing is the weight of B, 2 × 9.8 = 19.6 N. The weight of A (29.4 N) is cancelled by the table’s contact force vertically and never enters the horizontal equation; the tension is internal and does not appear either.',
        '③ Whole-system equation: 19.6 = (3 + 2)a → a = 19.6 ÷ 5 = 3.92 ≈ 3.9 m/s².',
        '④ Isolate A: horizontally there is only the tension T, so T = m_A a = 3 × 3.92 = 11.76 ≈ 11.8 N.',
        '⑤ Cross-check, isolate B: downwards, 19.6 − T = 2 × 3.92 = 7.84 → T = 19.6 − 7.84 = 11.76 N, exactly as in step ④.',
        '⑥ One more sanity check on the whole system: a must be less than g (B is driven by rather less than its full weight), and 3.92 < 9.8 ✓.'
      ],
      answer: 'a ≈ **3.9 m/s²** and T ≈ **11.8 N**. One thing about that T must be understood: **it is less than the weight of B, 19.6 N**. It is precisely because 7.84 N is missing that B accelerates downwards; if T were exactly 19.6 N, B could only descend at a steady speed. Nor is T any of the values you might assume for the A side.' },
    { t: 'worked', title: 'A body hanging in a lift: apparent weight', body:
      'Question: a 5 kg body hangs by a rope from the ceiling of a lift. What is the tension in the rope when the lift accelerates downwards at 1.2 m/s² (g = 9.8 m/s²)?\n\nThis is often asked as “how heavy is the body now”, but what is really wanted is the tension — what is usually called the apparent weight.',
      steps: [
        '① Take vertically downwards as positive — the same way as the acceleration, which keeps the signs simplest.',
        '② Two forces act: weight 5 × 9.8 = 49 N downwards, written +49; tension T upwards, written −T.',
        '③ Write the equation: 49 − T = 5 × 1.2 = 6.',
        '④ Solve: T = 49 − 6 = 43 N.',
        '⑤ First check: with the lift at rest T should be 49 N, and 43 < 49, which matches “accelerating downwards → apparent loss”.',
        '⑥ Second check (the limiting case): if the lift were in free fall, a = 9.8 and T = 49 − 49 = 0, the rope goes slack — complete apparent weightlessness.'
      ],
      answer: 'T = **43 N**. **The same body, with the acceleration reversed, has a tension of 43 N instead of 49 N, while the weight stays 49 N throughout.** Lift questions only ever ask how much the contact force or the tension has changed, never how much the weight has changed — this is the second appearance of Chapter 2’s line that acceleration changes contact forces.' },
    { t: 'callout', variant: 'trap', title: 'Internal tension must never appear in the whole-system equation', body:
      'The correct working: for A write T = 3a, for B write 19.6 − T = 2a, add the two and 19.6 = 5a.\n\nThe wrong version: someone piles the tension into the whole-system equation as well and writes 19.6 + T = 5a, or counts the tension on A twice.\n\nWhy it goes wrong: the whole-system method feels like “pile everything together”, and while piling you helpfully pile in the force in the rope too. What is actually true is this: the rope pulls A to the right and pulls B upwards, **equal in size and opposite in direction**; as long as both A and B are inside the system those two forces cancel, and writing them in is a contradiction.\n\nWhat it costs: a comes out too large (the extra T is treated as a driving force), and since T is then back-calculated from a, both answers are wrong together. The nastier part is that checking will not reveal it, because “the addition is all correct”.\n\nGuard against it with one question: **“what is pushing, pulling or pressing on the system from outside?”** The rope is inside; it is not in the answer.' },
    { t: 'table', title: 'Different connections, different shared quantities', head: ['Connection', 'Shared quantity', 'How to write the equations'], align: ['l', 'l', 'l'],
      rows: [
        ['Rope over a fixed pulley', 'same size of acceleration, each along its own path', 'one F = ma each, same tension on both sides'],
        ['Stacked or pushed-together bodies', 'same acceleration (no relative sliding)', 'whole system for a, then isolate for the internal (contact) force'],
        ['Rope over a movable pulley', 'displacements and accelerations in the ratio 2:1, rope length conserved', 'write the geometry constraint first, then the equations'],
        ['Joined by a light rod', 'as for a rope, but a rod can push as well as pull', 'tension may be positive or negative, do not assume a direction'],
        ['Rope slack (T = 0)', 'the two accelerations are no longer equal', 'each is a free body; solve them separately']
      ] }
  ]
};

/* ==================== Chapter 6 ==================== */
window.LESSONS_EN[6] = {
  lead: 'Once the acceleration stops being constant the three equations fail and calculus takes over: differentiate displacement to get velocity, differentiate velocity to get acceleration.',
  summary: [
    'v = ds/dt and a = dv/dt: differentiating goes one order down, integrating goes one order up.',
    'In a reverse question, every integration needs an initial condition to fix a constant; C₁ is the initial velocity.',
    'When a depends on s or on v, use a = v dv/ds to eliminate t.',
    'v = 0 is instantaneous rest, not stopping; maximum speed occurs where a = 0.',
    'Differentiating your v back to check a is the fastest self-check there is.'
  ],
  blocks: [
    { t: 'prose', title: 'Those ten-odd seconds from 0 to 60', body:
      'When a car pulls away, the speed does not climb evenly: the push in your back is strongest in the first second after the throttle, then eases, and eventually it will go no faster. The rate at which the needle climbs is changing all the time — that is **non-constant acceleration**.\n\nAll three equations of Chapter 1 rest on a being constant. As soon as a changes with t they are not available; use them and you get an average answer, not the value at the instant the question wants.\n\nThe only language left is rate of change:\n\nvelocity is the rate of change of displacement: v = ds/dt.\nacceleration is the rate of change of velocity: a = dv/dt.\n\nTurned around, velocity is the accumulation of acceleration and displacement is the accumulation of velocity. So the forward operation in this chapter is differentiating and the backward one is integrating, and you need both.' },
    { t: 'prose', title: 'Three relationships, both ways round', body:
      '**Forward (differentiate)**: s → v = ds/dt → a = dv/dt. Start from the displacement formula, differentiate once for the velocity and again for the acceleration. This is the cheapest type of question, because no constants have to be found.\n\n**Backward (integrate)**: a → v = ∫a dt + C₁ → s = ∫v dt + C₂. The two constants come from the initial conditions: at t = 0, v = u and s = 0 (or whatever the question gives).\n\n**The third route**: a = v dv/ds. Use it when the question gives a as a function of s, or of v; its job is to remove t from the equation, as in problems where air resistance grows with speed.\n\nKeep the units: s in m, v in m/s, a in m/s². Differentiating only stacks another “per unit time” on top; it does not change what the quantity is.' },
    { t: 'worked', title: 'Given displacement, find velocity, acceleration and when it is at rest', body:
      'Question: a particle moves along a straight line with displacement s = 2t³ − 9t² + 12t (s in metres, t in seconds). Find the velocity and acceleration at t = 2 s, and the instants when the particle is instantaneously at rest.\n\nAll you need here are the differentiation rules: t³ → 3t², t² → 2t, t → 1, and a constant term → 0.',
      steps: [
        '① Velocity: differentiate term by term, v = ds/dt = 6t² − 18t + 12 (m/s).',
        '② Acceleration: differentiate v once more, a = dv/dt = 12t − 18 (m/s²).',
        '③ Put t = 2: v = 6 × 4 − 18 × 2 + 12 = 24 − 36 + 12 = 0 m/s; a = 12 × 2 − 18 = 6 m/s².',
        '④ The condition for instantaneous rest is v = 0: 6t² − 18t + 12 = 0. Divide both sides by 6 to get t² − 3t + 2 = 0.',
        '⑤ Factorise: (t − 1)(t − 2) = 0, so t = 1 s or t = 2 s.',
        '⑥ Check t = 1: v = 6 − 18 + 12 = 0 ✓; a = 12 − 18 = −6 m/s², the minus sign meaning the acceleration now points against the positive direction, so the particle is slowing on its way from positive to negative velocity.'
      ],
      answer: 'At t = 2 s, v = **0 m/s** and a = **6 m/s²**; the particle is instantaneously at rest at **t = 1 s and t = 2 s**. One distinction must be kept clear: **v = 0 does not mean it has stopped for good, only that the velocity is zero at that instant**. At t = 2 s the acceleration is +6 m/s², so a moment later it is moving in the positive direction — velocity zero and acceleration non-zero at the same instant is perfectly normal physics.' },
    { t: 'worked', title: 'Given acceleration, integrate twice and fix the constants', body:
      'Question: a particle moves along a straight line with acceleration a = 6t − 4 (m/s²). At t = 0 its velocity is 3 m/s and its displacement is 0. Find v(t) and s(t), and the velocity and displacement at t = 2 s.\n\nThe rule for reverse questions: each integration fixes one constant, and two constants need two conditions — neither will do alone.',
      steps: [
        '① Integrate for v: v = ∫(6t − 4) dt = 3t² − 4t + C₁.',
        '② Fix C₁: at t = 0, v = 3, so 0 − 0 + C₁ = 3, giving C₁ = 3, that is v = 3t² − 4t + 3.',
        '③ Integrate again for s: s = ∫(3t² − 4t + 3) dt = t³ − 2t² + 3t + C₂.',
        '④ Fix C₂: at t = 0, s = 0, so C₂ = 0, that is s = t³ − 2t² + 3t.',
        '⑤ Put t = 2: v = 12 − 8 + 3 = 7 m/s; s = 8 − 8 + 6 = 6 m.',
        '⑥ Check: differentiate v (3t² − 4t + 3) and you get 6t − 4, exactly the a the question gave ✓.'
      ],
      answer: 'v = **3t² − 4t + 3** and s = **t³ − 2t² + 3t**; at t = 2 s, v = **7 m/s** and s = **6 m**. The two constants C₁ and C₂ must each be pinned down by its own initial condition — physically C₁ is the initial velocity u and C₂ is the initial displacement (0 here).' },
    { t: 'callout', variant: 'trap', title: 'The constant of integration is not optional', body:
      'The wrong version looks like this: a = 6t − 4 → v = 3t² − 4t, then straight to t = 2 for v = 4 m/s. The right answer is 7 m/s, and the difference is exactly that constant 3.\n\nWhy it goes wrong: in pure maths questions the +C of an indefinite integral is often fudged with “write some C”, and students come away with the impression that C is optional. In a physics question C has an identity: it is the initial velocity (or the initial displacement) — a piece of information handed to you. Not using it is throwing it away.\n\nWhat it costs: velocity and displacement are shifted by a constant throughout; at t = 2 you are 3 m/s out, at t = 5 the same amount out, and every line looks right, so checking will hardly ever catch it. If the question also asks “when is it at rest”, the times you find are completely wrong.\n\nGuard against it: after every integration, immediately write on the paper “at t = 0, v = …”, find the constant, and only then go on. Five seconds, and it protects everything that follows.' },
    { t: 'table', title: 'What the question gives decides the route', head: ['Given', 'How to proceed', 'Watch out'], align: ['l', 'l', 'l'],
      rows: [
        ['s(t) known', 'differentiate once for v, twice for a', 'no constants needed, the cheapest case'],
        ['v(t) known', 'differentiate for a, integrate for s', 'the integration needs a constant'],
        ['a(t) known', 'integrate twice', 'two constants, two initial conditions'],
        ['a(v) known', 'separate the variables: dv/a = dt', 'or use a = v dv/ds directly'],
        ['a(s) known', 'use a = v dv/ds = d(½v²)/ds', 'removes t and links v straight to s'],
        ['maximum speed wanted', 'set a = 0, solve for the t or s, then put it back into v', 'the turning point of v is where a = 0, not where v = 0']
      ] }
  ]
};

/* ==================== Chapter 7 ==================== */
window.LESSONS_EN[7] = {
  lead: 'You cannot see the detail of a collision, but “total momentum before = total momentum after” holds every time.',
  summary: [
    'Momentum p = mv (a vector); impulse I = Ft = Δp, and the units kg m/s and N s are equivalent.',
    'During a collision the impulse of external forces is negligible, so total momentum before equals total momentum after.',
    'The first line of any solution is “take this direction as positive”; a reversed velocity always carries a minus sign.',
    'Sticking together: momentum is conserved and the kinetic energy loss is the largest possible.',
    'If the kinetic energy after comes out larger than before, the working is wrong — the most useful check in the chapter.'
  ],
  blocks: [
    { t: 'prose', title: 'That click on the pool table', body:
      'The cue ball strikes the stationary black. Contact lasts a few thousandths of a second and you cannot see what happens in between: the balls squash, deform, spring back, and the force changes size from instant to instant.\n\nBut two things you can measure afterwards: how fast the cue ball was going before, and how fast each ball is going after. The law of momentum says that as long as no external force interferes during that window (table level, that tiny interval, friction ignored),\n\n**the sum of all momenta before = the sum of all momenta after.**\n\nThe reason is plain: during the collision the two balls exert equal and opposite forces on each other (Newton’s third law) for exactly the same length of time, so the “amount of shove” one gains is exactly what the other loses. That small amount of shove is the impulse Ft, and it is also the change in momentum.' },
    { t: 'prose', title: 'Momentum and impulse: two units that are really one', body:
      'Momentum p = mv, unit kg m/s, in the same direction as the velocity — it is a **vector**.\n\nImpulse I = Ft, unit N s, and it equals the change in momentum: Ft = mv − mu.\n\nThe two units look different and are the same thing: 1 N s = 1 kg m s⁻² × s = 1 kg m/s. So the effect of “a force acting for a time” can be described directly as “a change in momentum”.\n\nNearly every collision question starts from that one line: write the “before” momenta and the “after” momenta in two columns with an equals sign between them. And the first row of the working is always “take rightwards as positive” — momentum carries direction, and one wrong sign voids the whole question.' },
    { t: 'worked', title: 'Sticking together: conserve momentum, then check the energy', body:
      'Question: a 4 kg body moving right at 3 m/s collides with a stationary 2 kg body and the two stick together. Find their common velocity and compare the kinetic energy before and after (g plays no part here).',
      steps: [
        '① Fix the positive direction: rightwards. Before the collision both bodies lie along that direction (the second has speed 0); a negative answer afterwards would mean the opposite way.',
        '② Total momentum before: 4 × 3 + 2 × 0 = 12 kg m/s.',
        '③ After the collision both move at the same velocity, call it v: total momentum = (4 + 2)v = 6v.',
        '④ Conservation: 6v = 12 → v = 2 m/s. Positive, so they move off together to the right.',
        '⑤ Kinetic energy: before, ½ × 4 × 3² = ½ × 4 × 9 = 18 J; after, ½ × 6 × 2² = ½ × 6 × 4 = 12 J.',
        '⑥ Difference 6 J. That energy has gone into heat, sound and deformation. When bodies stick (a perfectly inelastic collision) the kinetic energy always falls, and by the largest amount any collision of that kind can lose.'
      ],
      answer: 'v = **2 m/s, to the right**; the kinetic energy falls from **18 J to 12 J**. Learn the conclusion: **momentum is conserved, kinetic energy is not**. When the words “stick together”, “embed” or “move off as one” appear, kinetic energy must be lost — that is a standard result, and a favourite trap in true-or-false items.' },
    { t: 'worked', title: 'Coming apart: one final velocity known, the other found', body:
      'Question: a 4 kg body moving right at 5 m/s strikes a stationary 2 kg body. Afterwards the 4 kg body is still moving right, at 2 m/s. Find the velocity of the 2 kg body and the loss of kinetic energy.',
      steps: [
        '① Take rightwards as positive.',
        '② Total momentum before: 4 × 5 + 2 × 0 = 20 kg m/s.',
        '③ Total momentum after: 4 × 2 + 2v = 8 + 2v.',
        '④ Conservation: 8 + 2v = 20 → 2v = 12 → v = 6 m/s. Positive, so it flies off to the right.',
        '⑤ Sanity check: the body struck is the lighter one (2 kg) and was originally at rest, so it should fly off faster than the body that hit it (6 > 2) — which matches everyday experience.',
        '⑥ Kinetic energy: before, ½ × 4 × 5² = 50 J; after, ½ × 4 × 2² + ½ × 2 × 6² = 8 + 36 = 44 J. A loss of 6 J.'
      ],
      answer: 'v = **6 m/s (to the right)**; the kinetic energy falls from **50 J to 44 J**, so energy has been lost and this is an inelastic collision (but not perfectly inelastic, because the bodies separate). **The self-check to repeat: if the kinetic energy after comes out larger than before, either the working or the question is wrong** — a collision can never manufacture energy.' },
    { t: 'callout', variant: 'trap', title: 'Momentum is a vector, so a reversed direction needs a minus sign', body:
      'The wrong version: two bodies move towards each other at 4 m/s and 2 m/s, and the student writes 3 × 4 + 2 × 2 = 16, taking both as positive.\n\nThe right version: take rightwards as positive, give the rightward one + and the leftward one −, so 3 × 4 + 2 × (−2) = 8.\n\nWhy it goes wrong: the question only says “moving towards each other”, there may be no arrows on the diagram, or there are arrows but your attention is entirely on the numbers.\n\nWhat it costs: the size and the sign of the final velocity are both wrong, and these questions usually go on to ask “which way does it move after”, so both parts fall together. The hidden part is that kinetic energy squares the velocity, so the sign vanishes by itself and an energy check cannot catch the error.\n\nGuard against it: the first line you write is “take rightwards as positive”, then put every u and v in with its direction sign. If the answer comes out negative, say in words “to the left, of magnitude …” — do not leave a bare minus sign for the examiner to interpret.' },
    { t: 'table', title: 'The types of collision, matched to their case', head: ['Type', 'Momentum', 'Kinetic energy', 'Typical setting'], align: ['l', 'l', 'l', 'l'],
      rows: [
        ['Perfectly inelastic (stick together)', 'conserved', 'loss is the largest possible', 'two trucks coupling, a bullet embedding in a block'],
        ['Inelastic (separate, but deformed)', 'conserved', 'some loss', 'pool balls, most real collisions'],
        ['Perfectly elastic', 'conserved', 'also conserved', 'idealised steel balls, molecules'],
        ['Explosion / springing apart', 'conserved (zero before means the after momenta sum to zero)', 'increases (from chemical or elastic energy)', 'a spring pushing two trolleys apart'],
        ['External force acting throughout', 'not conserved, use Ft = Δp instead', '—', 'sliding a long way before stopping']
      ],
      notes: 'The only test of whether momentum is conserved: **can the impulse of the external forces during that short window be ignored?** Two bodies that slide a long way across a table before stopping have a friction impulse that cannot be ignored, so momentum is not conserved there, and only the impulse form applies.' }
  ]
};

/* ==================== Chapter 8 ==================== */
window.LESSONS_EN[8] = {
  lead: 'Work is the effect of a force along the displacement, which is why a force perpendicular to the motion does no work — and that sentence saves you half the calculation.',
  summary: [
    'W = Fd cos θ: only the component of the force along the displacement does work.',
    'A contact force, or a tension perpendicular to the motion, never does work — the most economical sentence in the topic.',
    'KE = ½mv² (a scalar, never negative); ΔPE = mgh (depends only on the height change, not the path).',
    'Work, kinetic energy and potential energy are all in J; a stray kg m/s means you have not converted.',
    'Sliding down a smooth incline: mgh = ½mv², independent of the angle.'
  ],
  blocks: [
    { t: 'prose', title: 'Carrying a case up to the third floor', body:
      'You carry a 10 kg case from the ground floor to the third, a vertical rise of about 6 m. You have certainly done work on that trip.\n\nNow change the situation: you carry the same case 20 m along a level corridor. Your arm aches, and yet **in physics the work you do on the case is 0** — because your upward force is vertical while the case only moves horizontally, and the two directions are perpendicular.\n\nThe definition of work recognises one thing only:\n\n**W = Fd cos θ**, where θ is the angle between the force and the displacement.\n\nAt 90° the cos θ is 0, so the product is zero. Carry something horizontally and the work done by your upward force is zero however heavy it is and however far you go.\n\nThat is the difference between “tiring” and “doing work”: tiredness is a bodily sensation (your muscles are doing internal work), work is force times displacement along it. The two have nothing to do with each other in physics.' },
    { t: 'prose', title: 'Three energies, one unit', body:
      'Work W = Fd cos θ, unit **J** (1 J = 1 N m).\n\nKinetic energy KE = ½mv², unit J, never negative — it is a scalar with no direction, so the sign of the velocity does not affect it.\n\nThe change in gravitational potential energy ΔPE = mgh, unit J, where h is **how much higher** (lower gives a negative). It depends only on the difference in height, and not at all on whether you went straight, round the houses, or back and forth.\n\nThe three convert into one another, so the units must all be J. The moment a combination like “kg times m/s” appears (that is the unit of momentum), convert before comparing — this is the most common careless lost mark on a mechanics paper.' },
    { t: 'worked', title: 'A 15 m pull at an angle: how much work does each force do', body:
      'Question: a force of 60 N at 40° above the horizontal pulls a box 15 m along level ground, against a constant resistance of 20 N. Find the work done by the pull, the resistance, the weight and the contact force, and the total work (g = 9.8 m/s²).',
      steps: [
        '① Work by the pull: the displacement is horizontal and the angle between force and displacement is 40°, so W = 60 × 15 × cos 40° = 900 × 0.766 = 689 ≈ 690 J, positive (the force has a forward component).',
        '② Work by the resistance: it points against the displacement, the angle is 180° and cos 180° = −1, so W = 20 × 15 × (−1) = −300 J. The minus sign means “energy taken away”, not “no work done”.',
        '③ Work by the weight: the weight is vertical, the displacement horizontal, the angle 90°, cos 90° = 0, so W = 0 J.',
        '④ Work by the contact force: likewise perpendicular to the displacement, W = 0 J.',
        '⑤ Total work = 690 − 300 + 0 + 0 = 390 J.',
        '⑥ Sanity check: the total work is positive, so the box should be speeding up (if it started from rest); if the total were negative it would be slowing down. One glance settles the direction.'
      ],
      answer: 'The pull does about **690 J**, the resistance **−300 J**, the weight and the contact force both **0 J**, and the total is about **390 J**. Steps ③ and ④ are the two lines most often left out: when the question asks for “the work done by each force”, **the forces doing zero work must still be dealt with one by one**, because that judgement is exactly what is being examined.' },
    { t: 'worked', title: 'Potential energy into kinetic: sliding down from 5 m', body:
      'Question: a 2 kg body slides from rest down a smooth incline whose top is 5 m above its bottom. Find its speed at the bottom (g = 9.8 m/s²).\n\nThe word “smooth” means “no loss to friction”, so gravity is the only force doing work and mechanical energy is conserved.',
      steps: [
        '① Fix a datum: take the bottom as height 0, so the top has h = 5 m.',
        '② Loss of potential energy: mgh = 2 × 9.8 × 5 = 98 J.',
        '③ On a smooth incline only gravity and the contact force do work, and the contact force is perpendicular to the displacement so its work is 0; therefore all 98 J becomes kinetic energy.',
        '④ Write the equation: ½mv² = 98, that is ½ × 2 × v² = v² = 98.',
        '⑤ Solve: v = √98 = 9.899… ≈ 9.9 m/s.',
        '⑥ Check by another route: the work done by gravity along the slope is mg sin θ × length of slope = mg × (h/length) × length = mgh = 98 J. Same result, and independent of the angle.'
      ],
      answer: 'v ≈ **9.9 m/s**, and it makes no difference **how steep the slope is**. That property is the short cut for every gravitational potential energy question: if the surface is smooth and only gravity and the contact force are involved, write mgh = ½mv² straight away, with no interest in the route taken or how long it was.' },
    { t: 'callout', variant: 'trap', title: 'A force perpendicular to the motion does exactly zero work', body:
      'Question: a satellite moves in a circle round the Earth at constant speed — does the Earth’s pull do work? Answer: no, because the pull is always perpendicular to the velocity, and cos 90° = 0.\n\nIn the same way: a box sliding on level ground has no work done on it by its weight; a ball whirled on a string has no work done on it by the tension; a block sliding on an incline has no work done on it by the contact force.\n\nWhy it goes wrong: “there is a 200 N force and it went 5 m, surely that is 1000 J” — instinct treats force and displacement as two numbers to be multiplied, forgetting the angle in between. That instinct is fine for primary-school “total work done”, and it destroys a mechanics question outright.\n\nWhat it costs: in Chapter 9, using the work–energy principle, counting work that should not be counted manufactures energy from nothing and the answer comes out clearly too large; leaving out the negative work of friction makes it too small. Neither is easy to spot, because the multiplying and dividing are all correct.\n\nGuard against it: for each force you list, first ask “what is the angle between this force and the displacement”, and only then decide whether it counts.' },
    { t: 'table', title: 'The work done by various forces: sign and recipe', head: ['Force', 'How to work it out', 'Sign'], align: ['l', 'l', 'l'],
      rows: [
        ['A pull or push along the displacement', 'W = Fd', 'positive'],
        ['Resistance, friction', 'W = −μR d', 'negative'],
        ['At an angle θ to the displacement', 'W = Fd cos θ', 'whatever the sign of cos θ gives'],
        ['Perpendicular to the displacement (contact force, centripetal force)', 'W = 0', 'zero, though the force is still there'],
        ['Weight (falling through h)', 'W = mgh', 'positive, potential energy falls'],
        ['Weight (rising through h)', 'W = −mgh', 'negative, potential energy rises']
      ] }
  ]
};

/* ==================== Chapter 9 ==================== */
window.LESSONS_EN[9] = {
  lead: 'Never mind the route: just work out how much work was done in total and how much the energy changed.',
  summary: [
    'Work–energy principle: W_total = ½mv² − ½mu², ignoring the route, using only the first and last speeds.',
    'With friction, write “work in = increase in KE + work lost to friction”, with the friction term on the right as a positive number.',
    'When gravity alone does work, mechanical energy is conserved: path-independent, only the height difference matters.',
    'The F in P = Fv is the driving force; maximum speed occurs when the driving force equals all the resistances.',
    'Work it out with the work–energy principle, then check with F = ma and v² = u² + 2as.'
  ],
  blocks: [
    { t: 'prose', title: 'Why braking distance grows with the square of the speed', body:
      'In the same car, going from 20 m/s to 40 m/s does not double the braking distance, it multiplies it by **four**. That is not a coincidence and not the brakes failing; it follows directly from the kinetic energy formula.\n\nKinetic energy is ½mv², so doubling the speed quadruples the energy. Friction has to do four times the work to remove it, and since the friction and the mass are unchanged, the distance must be four times as long.\n\nThat is how the work–energy principle is used:\n\n**W_total = ΔKE = ½mv² − ½mu²**\n\nIt folds every detail of the journey into two numbers: the total work and the change in kinetic energy. You never have to chase the force and the acceleration second by second — that is the Chapter 2 method, slower and easier to get wrong. It is also the most valuable tool on a mechanics paper.' },
    { t: 'prose', title: 'Two corollaries you can take into the exam', body:
      '**With friction**: work done by the driving force − work done by friction = change in kinetic energy. It can equally be written “energy in = increase in kinetic energy + energy lost to friction”; different wording, same arithmetic. These questions usually ask “how large is the resistance” or “how far does it go”.\n\n**With gravity only** (no friction): ½mu² + mgh₁ = ½mv² + mgh₂, which is conservation of mechanical energy. It needs no knowledge of the path, only the two end states.\n\n**Power** describes how fast work is done: P = W/t is the average power, P = Fv the instantaneous power, where F must be the force along the direction of motion (usually the driving force). The unit is W, and 1 W = 1 J/s.' },
    { t: 'worked', title: 'Driving force, resistance and the change in kinetic energy together', body:
      'Question: a 1200 kg car accelerates from 10 m/s to 25 m/s over 200 m, with a constant driving force of 3000 N. Find the resistance (g = 9.8 m/s²).\n\nThe idea is one sentence: the net work equals the change in kinetic energy, and the net work is the sum of the work done by all the forces.',
      steps: [
        '① Change in kinetic energy first: ½ × 1200 × (25² − 10²) = 600 × (625 − 100) = 600 × 525 = 315000 J. That 315000 J is what the net work must equal.',
        '② Work done by the driving force, positive: 3000 × 200 = 600000 J (force along the displacement).',
        '③ Let the resistance be f; it does negative work: −f × 200.',
        '④ Net work: 600000 − 200f = 315000 → 200f = 285000 → f = 1425 N.',
        '⑤ Check by another route: find the average acceleration from v² = u² + 2as, a = (625 − 100)/(2 × 200) = 525 ÷ 400 = 1.3125 m/s².',
        '⑥ Resultant force = ma = 1200 × 1.3125 = 1575 N, and the driving force is 3000 N, so the resistance = 3000 − 1575 = 1425 N, exactly as in step ④.'
      ],
      answer: 'The resistance is about **1.4 × 10³ N (1425 N)**. This question demonstrates the safest check of all: **the work–energy principle gives the answer, the equations of motion give the witness**. Two completely different routes reaching the same number is about as close to certainty as an exam gets.' },
    { t: 'worked', title: 'Constant power: level ground first, then uphill', body:
      'Question: a 1200 kg car travels at a constant power of 24 kW against a constant resistance of 800 N. (a) Find its maximum speed on level ground; (b) find its maximum speed up a slope of 1 in 20 (that is sin θ = 0.05) (g = 9.8 m/s²).',
      steps: [
        '① Grasp the signature of “maximum speed” first: a = 0. The speed has stopped growing, so the driving force is exactly cancelled by all the resistances.',
        '② From P = Fv, at a = 0 the driving force F equals the total resistance, so v = P ÷ total resistance.',
        '③ (a) Level ground, total resistance 800 N: v = 24000 ÷ 800 = 30 m/s.',
        '④ (b) Uphill there is an extra component of weight down the slope: 1200 × 9.8 × 0.05 = 588 N.',
        '⑤ Total resistance uphill = 800 + 588 = 1388 N, so v = 24000 ÷ 1388 = 17.29 ≈ 17 m/s.',
        '⑥ Sanity check: uphill has more resistance to overcome, so at the same power the speed must be smaller, and 17 < 30 ✓, with a sensible size.'
      ],
      answer: '**30 m/s** on the level, about **17 m/s** uphill. Remember the sentence: **“maximum speed” is always the moment when the driving force equals all the resistances.** Uphill, into a headwind, towing a trailer — the method is identical, you simply add more to the resistance column.' },
    { t: 'callout', variant: 'trap', title: 'The F in P = Fv is the driving force, not the resultant', body:
      'The usual mistake: when finding the maximum speed, write P = (F − resistance)v, or simply take the resultant as that F, and arrive at the absurd “P = 0 × v = 0”.\n\nThe correct reading: the power is what the engine delivers, the driving force F is produced by the engine, and the resistance is a separate item. At a = 0 the two are equal in size, so P = resistance × maximum speed — that equation holds because they are equal, not because they are the same thing.\n\nWhy it goes wrong: Chapter 2 trained you that F means the resultant, and here F is one particular force. The symbol has collided with itself.\n\nWhat it costs: putting the resultant into P = Fv gives an enormous speed (because the resultant is tiny) or exactly 0, nothing like the sizes in the question; if you answer “maximum speed 100 m/s”, this is usually why.\n\nGuard against it: when you write the power equation, rename the symbol F_drive, and the confusion cannot happen.' },
    { t: 'table', title: 'Five routes through an energy question, chosen by what is given', head: ['What the question gives', 'Which route', 'Note'], align: ['l', 'l', 'l'],
      rows: [
        ['Force and distance given', 'add up W = Fd cos θ term by term', 'cheapest for constant forces'],
        ['First and last speeds given', 'W_total = ½mv² − ½mu²', 'no need to know the route'],
        ['Height change given, no friction', 'mgh = ½mv²', 'only the two ends, path-independent'],
        ['Friction present, loss wanted', 'work in = ΔKE + work done against friction', 'write the friction term as a positive number on the right'],
        ['Power or maximum speed wanted', 'P = Fv, with F_drive = resistance at a = 0', 'maximum speed is the instant the driving force equals the resistance']
      ],
      notes: 'Two routes can check each other: work it out with the work–energy principle, then again with the equations of motion (v² = u² + 2as together with F = ma). If the two agree the answer is safe; if they do not, you have usually left out the work done by some force.' }
  ]
};
