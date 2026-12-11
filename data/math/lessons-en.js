/* ============================================================
   math/lessons-en.js — 0580 精讲英文版 · 第 1–24 章
   与 data/math/lessons.js 逐块对应：块数、块类型、表格行列完全一致。
   块类型只用 prose / callout / steps / worked / table。
   英式数学英语：maths、trapezium、frequency density、bearing、
   significant figures；公式符号原样保留（πr²、√、×）。
   ============================================================ */
window.LESSONS_EN = window.LESSONS_EN || {};

/* ==================== Chapter 1 ==================== */
window.LESSONS_EN[1] = {
  lead: 'This chapter first settles what a number actually is: not a queue of digits marching on for ever, but several quite different families. Misjudge the family and every step after it heads the wrong way.',
  summary: [
    'A rational number can be written as a/b with b ≠ 0; an irrational decimal neither terminates nor recurs.',
    'Prime factorisation: the HCF takes the shared primes to the lower power, the LCM takes every prime to the higher power.',
    '−3² = −9 but (−3)² = 9, so even powers need brackets.',
    'Always estimate after calculating — it is the only tool that catches a slipped decimal point.'
  ],
  blocks: [
    { t: 'prose', title: 'Starting from a supermarket receipt', body:
      'In a supermarket you meet, all at once, a pile of numbers that look nothing like each other: 0.75 litres of milk, 3 loaves of bread, a freezer at −18℃, a box of 24 bottles, and a label shouting “save 33%”.\n\nThe cashier works with these numbers every day and never asks “which type is this?”. An exam does. It wants to know whether you can see the essential difference between 0.75 and 1/3.\n\nThe difference is this: 0.75 can be written as a ratio of two integers (3 to 4), and so can 1/3 (1 to 3). But √2 cannot — it is not the ratio of any two integers, and written as a decimal it is 1.41421356…, never terminating and never recurring.\n\n“Rational number” means exactly one thing: **a number that can be written as a fraction**.' },
    { t: 'table', title: 'The number families — just learn the faces', head: ['Family', 'What it looks like', 'One-line test'], align: ['l', 'l', 'l'],
      rows: [
        ['Integers', '… −2, −1, 0, 1, 2 …', 'no fractional part'],
        ['Rational', '3/4, 0.75, −2.5, 0.333…', 'can be written a/b with b ≠ 0'],
        ['Irrational', '√2, √3, π, 0.1010010001…', 'the decimal neither terminates nor recurs'],
        ['Prime numbers', '2, 3, 5, 7, 11, 13, 17…', 'exactly two factors: 1 and itself'],
        ['Square numbers', '1, 4, 9, 16, 25, 36…', 'can be written n × n'],
        ['Composite', '4, 6, 8, 9, 10, 12…', 'has a factor other than 1 and itself']
      ] },
    { t: 'worked', title: 'Using prime factorisation to find the HCF and LCM', body:
      'Find the highest common factor (HCF) and the lowest common multiple (LCM) of 84 and 126.\n\nFirst think about what the two words are asking. The HCF is the largest number that divides into both; the LCM is the smallest number that both divide into. Listing them out is far too slow — factorise instead.',
      steps: [
        '① Factorise 84: 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7, written 2² × 3 × 7.',
        '② Factorise 126: 126 = 2 × 63 = 2 × 3 × 21 = 2 × 3 × 3 × 7, written 2 × 3² × 7.',
        '③ For the HCF take only the primes that appear in **both** lines, each to the lower power. 2 appears (once each), 3 appears (take 1), 7 appears (take 1) → 2 × 3 × 7 = 42.',
        '④ For the LCM take **every** prime that has appeared, each to the higher power. 2² × 3² × 7 = 4 × 9 × 7 = 252.',
        '⑤ First check: 252 ÷ 84 = 3 and 252 ÷ 126 = 2, both exact, so 252 really is a common multiple.',
        '⑥ Second check: 42 divides into 84 (84 ÷ 42 = 2) and into 126 (126 ÷ 42 = 3), so it is a common factor; anything larger fails.'
      ],
      answer: 'HCF = 42, LCM = 252. The rule to remember: **the HCF takes the shared primes at their lowest, the LCM takes all of them at their highest.** One extra fact makes a free check: 42 × 252 = 10584, and 84 × 126 = 10584 as well — the HCF times the LCM of two numbers always equals the product of the two numbers.' },
    { t: 'callout', variant: 'trap', title: '−3² and (−3)² differ by the bracket, not by how many minus signs there are', body:
      '**−3²** means “square the 3 first, then take the negative” = −(3 × 3) = **−9**.\n\n**(−3)²** means “square the whole thing, −3 included” = (−3) × (−3) = **9**.\n\nWhy it goes wrong: the eye catches the minus sign and the 3 at the same moment and decides the two writings must be the same. What it costs: while simplifying an expression the sign of an entire term flips, a 4-mark question drops to 2, and your own check will almost never catch it, because it “looks right”.\n\nWhile you are here: odd powers do not need brackets at all, (−2)³ = −8 and −2³ = −8; only even powers must have them.' },
    { t: 'steps', title: 'Estimating: fence off a sensible range first', items: [
      '① Round each number to one significant figure: 4.9 → 5, 19.8 → 20.',
      '② In your head: 5 × 20 = 100.',
      '③ Compare with the exact value: 4.9 × 19.8 = 97.02, about 3% away from 100 — perfectly reasonable at that size.',
      '④ Use it backwards: if the answer on your page is 970 or 9.7 you know immediately that the decimal point has moved. The real job of an estimate is not to give the answer, it is to **act as a checking tool**.'
    ] },
    { t: 'prose', title: 'One sentence to close, plus a counter-example', body:
      'The whole chapter fits into one line: **classify the number, then calculate, then estimate what you got.**\n\nCounter-example: a student works out 1/2 + 1/3 by adding tops to tops and bottoms to bottoms and writes 2/5. He checks it by asking “2/5 = 0.4, which is less than 1/2 — how can two positive numbers add up to something smaller?” That doubt is estimation at work, and it caught the mistake. The correct answer is 5/6 ≈ 0.833.\n\nOne more favourite: the only even prime is 2. So “the sum of two primes is even” is false, and the counter-example is 2 + 3 = 5.' }
  ]
};

/* ==================== Chapter 2 ==================== */
window.LESSONS_EN[2] = {
  lead: 'An algebraic expression is not a new language; it is shorthand for a sentence. If it reads as gibberish, the trouble is usually not that you cannot calculate, but that nobody told you to say it out loud.',
  summary: [
    'An expression is shorthand for words; the letters stand for numbers that change.',
    'Only terms with exactly the same letter part can be collected: 6x and 5x yes, 6x and 5x² no.',
    'When a bracket is removed, the number in front (including a minus sign) multiplies every term inside.',
    'For substitution: brackets first, then powers, then multiplication and division, then adding and subtracting.',
    'To check a simplification, substitute any number into both versions — they must agree.'
  ],
  blocks: [
    { t: 'prose', title: 'Squeezing a sentence into one line of symbols', body:
      'The owner of a breakfast shop runs the same sentence through her head every morning: “A coffee is 18 yuan, a slice of cake is 25 yuan; today I sold some number of coffees and some number of cakes — how much did I take?”\n\nThat sentence contains two “some number”. Their values are unknown now and change every day. Maths gives this kind of changing number a name, a **variable**, and writes it as a letter: x cups of coffee, y slices of cake, and today’s takings are 18x + 25y.\n\nSo the right way to read an expression is to **say it out loud**: 18x is “18 times x”, 25y is “25 times y”, the plus sign is “and then add”. The moment you say it, the expression stops being strange.' },
    { t: 'table', title: 'How words become symbols', head: ['In words', 'As an expression', 'Why it is written that way'], align: ['l', 'l', 'l'],
      rows: [
        ['A number plus 5', 'x + 5', 'plus means plus — do not write 5x'],
        ['Three times a number', '3x', 'the × is dropped and the number goes first'],
        ['Half of a number', 'x/2', 'dividing by 2 is multiplying by 1/2'],
        ['Seven less than a number', 'x − 7', 'check which is taken from which; not 7 − x'],
        ['A number squared, then add 1', 'x² + 1', 'only the x is squared, not the 1'],
        ['Three consecutive integers', 'n, n+1, n+2', 'the step is 1, not n, 2n, 3n']
      ] },
    { t: 'worked', title: 'Simplify: 3(2x − 4) + 5x − 7', body:
      'The question hands you four pieces and wants them pressed into one line. There is only one aim: collect everything with an x into one pile and every plain number into another, and leave nothing else.',
      steps: [
        '① Deal with the bracket first. The 3 in front multiplies **every term** inside, not just the first: 3 × 2x = 6x and 3 × (−4) = −12, so 3(2x − 4) = 6x − 12.',
        '② The expression is now 6x − 12 + 5x − 7.',
        '③ Collect like terms. The x terms go together: 6x + 5x = 11x (the letter parts must be identical before you can add; 6x + 5x is eleven x).',
        '④ The plain numbers go together: −12 − 7 = −19.',
        '⑤ The answer is 11x − 19.',
        '⑥ Check: take x = 2. The original gives 3(4 − 4) + 10 − 7 = 0 + 3 = 3; the simplified version gives 11 × 2 − 19 = 3. Both are 3, so the simplification is sound.'
      ],
      answer: 'So 3(2x − 4) + 5x − 7 = 11x − 19. There is a universal way to test a simplification: **substitute any number into the original and into your answer, and the two values must match.** It is cheap, reliable, and takes fifteen seconds in an exam.' },
    { t: 'callout', variant: 'trap', title: 'When a minus sign sits in front of a bracket, every term inside turns over', body:
      'The correct expansion of −(x − 3) is **−x + 3**, not −x − 3.\n\nWhy it goes wrong: the mind reads it as “minus x minus 3”, and the pen follows the reading, putting a minus on the first term only. What actually happens is that −1 multiplies into the bracket: −1 × x = −x and −1 × (−3) = +3.\n\nWhat it costs: one wrong sign wrecks the whole of the equation that follows; worse, this kind of error is nearly invisible when you check, because every individual line “flows”.\n\nThere is only one defence: as you expand, say “every term” to yourself and run your eye over each sign inside the bracket.' },
    { t: 'steps', title: 'Substitution: brackets, then powers, then the four operations', items: [
      '① The question: find the value of 4x² − 3x + 1 when x = −2.',
      '② When you substitute, **always put in brackets**: 4 × (−2)² − 3 × (−2) + 1. Written as 4 × −2² it becomes −16, which is nowhere near.',
      '③ Powers first: (−2)² = 4.',
      '④ Then the multiplications: 4 × 4 = 16; 3 × (−2) = −6, so −3 × (−2) = +6.',
      '⑤ Finally add and subtract: 16 + 6 + 1 = 23.',
      '⑥ Never reorder: powers → × and ÷ → + and −. Working straight along the line from left to right produces nonsense such as −16 − 6 + 1.'
    ] },
    { t: 'prose', title: 'Formulae: store the relationship, then reuse it', body:
      'A formula is simply an expression that has been checked once and can be reused: the perimeter of a rectangle P = 2(l + w), speed v = s/t, and so on.\n\nWhat exams usually ask is not “put the numbers in” but **the reverse**: given P and w, find l; given v and s, find t. That is called changing the subject, and Chapter 6 is devoted to it. For now, two habits are enough:\n\nFirst, every letter in a formula stands for a real quantity, and the letters can swap roles. Second, letters do arithmetic exactly as numbers do, they are simply unknown for the moment.\n\nCounter-example: someone who reads 3x as “3 and x” will believe that 3x = 3 when x = 0. But 3x is 3 times x, and when x = 0 it equals 0.' }
  ]
};

/* ==================== Chapter 3 ==================== */
window.LESSONS_EN[3] = {
  lead: 'The first sentence of any geometry question is always “what is given?”. There are only a handful of angle facts; recognise one and half the question is done, miss it and you sit staring at the diagram.',
  summary: [
    'The angles of a triangle add to 180°; the interior angles of a polygon add to (n − 2) × 180°.',
    'Z-shape alternate angles are equal, C-shape co-interior angles add to 180° — never mix the two.',
    'Vertically opposite angles are equal because both are supplementary to the same angle.',
    'Lines of symmetry and the order of rotational symmetry are two separate numbers: a parallelogram gives 0 and 2.'
  ],
  blocks: [
    { t: 'prose', title: 'Angles are what you measure every day', body:
      'Opening a door in the morning, the door and the frame spread apart through an angle; tilt a phone stand to 60° so that the screen stops reflecting; at a crossroads four roads cut each other and the two angles facing one another are always equal.\n\nAn **angle** is not a symbol invented by a textbook: it is “how far two lines have opened” turned into a number.\n\nGeometry frightens people because it hands you a diagram and never says where to start. There is really only one doorway: **which relationships does the question give me on this diagram?** The number of angle facts is small, and this chapter is simply about recognising them.' },
    { t: 'table', title: 'All the angle facts on one page', head: ['What you see', 'Conclusion', 'Why'], align: ['l', 'l', 'l'],
      rows: [
        ['Two straight lines crossing', 'vertically opposite angles are equal', 'both are supplementary to the same angle, so they agree'],
        ['Two angles sitting on a straight line', 'they add to 180°', 'a straight angle is 180°'],
        ['Two angles making a right angle', 'they add to 90° (complementary)', 'a right angle is 90°'],
        ['Parallel lines + a transversal, Z-shape', 'alternate angles are equal', 'translation does not change an angle'],
        ['Parallel lines + a transversal, corresponding positions', 'corresponding angles are equal', 'the same angle has been shifted as a whole'],
        ['Parallel lines + a transversal, C-shape on one side', 'co-interior angles add to 180°', 'they are supplementary, not equal']
      ] },
    { t: 'worked', title: 'Finding an angle in a triangle, then pushing it to polygons', body:
      'Two interior angles of a triangle are 47° and 63°; find the third. Then carry the same thinking up to a heptagon and find the sum of its interior angles.',
      steps: [
        '① Fix the direction with one sentence: the three interior angles of a triangle add to 180°. This is not a decree, it can be proved — draw a line through a vertex parallel to the opposite side, carry two angles across as alternate angles, and the three then sit on one straight line.',
        '② Write the calculation: 180° − 47° − 63°.',
        '③ Do 47 + 63 = 110 first, then 180 − 110 = 70°. Two steps are steadier than one long mental jump.',
        '④ For a polygon: (n − 2) × 180°. The reason is concrete — draw diagonals from one vertex to all the others and the n-gon is cut into (n − 2) triangles, each worth 180°.',
        '⑤ Put n = 7 into a heptagon: (7 − 2) × 180° = 5 × 180° = 900°.',
        '⑥ If the question then asks for “each interior angle of a regular heptagon”, the seven sides are equal and so are the seven angles, so share out the 900°: 900 ÷ 7 ≈ 128.6° (1 decimal place).'
      ],
      answer: 'The third angle is 70°; the heptagon’s interior angles total 900°, and each angle of a regular heptagon is about 128.6°. Be very careful to separate “the sum of the angles” from “each angle” — you may divide only for a regular polygon. In an ordinary polygon the angles differ, and the average means nothing.' },
    { t: 'callout', variant: 'trap', title: 'Co-interior angles are supplementary, not equal', body:
      'Cut two parallel lines with one transversal and a whole crowd of angle pairs appears; the favourite mistake is to call them all “equal”.\n\n**Equal**: corresponding angles (same position at each crossing), alternate angles (the two corners of the Z), and alternate exterior angles.\n\n**Supplementary**: co-interior angles (the pair inside the C on the same side) — they add to 180°.\n\nWhy it goes wrong: on the page they look much the same shape. Your eyes are lying to you.\n\nWhat it costs: in an 8-mark geometry proof the first angle written wrongly drags every later part with it, and you can lose marks for “inconsistent reasoning” on top.\n\nHow to remember: **Z equal, C complementary to 180°.** Z is a fold, C is an open mouth.' },
    { t: 'prose', title: 'Symmetry: fold first, then turn', body:
      'Fold a shape along a straight line so that the two halves land exactly on each other and that line is a **line of symmetry**. Turn it about a point and it can land on itself before a full turn — that is **rotational symmetry**, and the number of times it matches is the order.\n\nOne sentence covers it: **if it folds onto itself it has line symmetry; if it turns onto itself it has rotational symmetry.**\n\nCounter-example: a parallelogram turns onto itself after 180°, so it has rotational symmetry of order 2; but no fold ever matches, so it has 0 lines of symmetry. The two numbers must be counted separately, and muddling them is the most common lost mark in this chapter.' }
  ]
};

/* ==================== Chapter 4 ==================== */
window.LESSONS_EN[4] = {
  lead: 'A badly drawn statistical diagram misleads more effectively than no diagram at all. This chapter learns to distrust a graph first, and then to draw one that tells the truth.',
  summary: [
    'Grouped continuous data go in a histogram; categorical data go in a bar chart or pie chart.',
    'Pie chart angle = proportion × 360°, and the four slices must add to exactly 360°.',
    'A vertical axis that does not start at 0 exaggerates differences; the answer must say both points.',
    'Three rules for a good sample: random, large enough, and a neutral question.'
  ],
  blocks: [
    { t: 'prose', title: 'Same mean height, completely different classes', body:
      'At the class meeting the monitor says: “Our class has a mean height of 168 cm, taller than the class next door.” You believe that your class really is taller.\n\nBut what if next door runs from 145 to 190, while everyone in your class is between 167 and 169? Then the two classes are in two completely different situations: one is even, the other is spread out.\n\nThe first move with data is not to calculate, it is to **see what it is actually saying**. This chapter does two jobs: turning data into something readable (frequency tables, bar charts, pie charts, line graphs), and learning to see through a graph that has been drawn to persuade.\n\nOne thing to hold on to: **someone else drew the graph and someone else chose the axes, so your eyes can be fooled at any moment.**' },
    { t: 'table', title: 'The type of data decides the diagram', head: ['Type', 'Examples', 'How to handle it'], align: ['l', 'l', 'l'],
      rows: [
        ['Qualitative (categorical)', 'blood group, favourite colour', 'you can only count them — bar chart or pie chart'],
        ['Quantitative · discrete', 'shoe size, number of people in a household', 'whole-number values only — bar chart'],
        ['Quantitative · continuous', 'height, time, temperature', 'infinitely divisible — group it and use a histogram'],
        ['Population / sample', '1200 in the school / 100 chosen', 'the sample must be random to be representative']
      ] },
    { t: 'worked', title: 'Pie chart: turning people into degrees', body:
      'A class of 40 is asked for its favourite sport: football 12, basketball 10, badminton 8, other 10. To draw the pie chart, what angle is each sector?',
      steps: [
        '① First the proportion of each: football 12/40 = 0.3; basketball 10/40 = 0.25; badminton 8/40 = 0.2; other 10/40 = 0.25.',
        '② Angle = proportion × 360°, because a whole circle is 360°.',
        '③ Football: 0.3 × 360° = 108°.',
        '④ Basketball: 0.25 × 360° = 90°.',
        '⑤ Badminton: 0.2 × 360° = 72°; other: 0.25 × 360° = 90°.',
        '⑥ Check: 108 + 90 + 72 + 90 = 360°, exactly one circle. Never skip this step — if the angles do not total 360°, something is wrong.'
      ],
      answer: 'The four angles are 108°, 90°, 72° and 90°. In an exam show the method: write the sentence “proportion × 360°” first and the numbers afterwards, or the method marks are lost. Dropping four angles on the page, even correct ones, can still cost you marks.' },
    { t: 'callout', variant: 'trap', title: 'A vertical axis that misses out 0 magnifies the difference into a lie', body:
      'Sales rise from 1000 to 1050, which is 5%. But start the vertical axis at 990 and that bar will look twice as tall.\n\nWhy it goes wrong: you have not miscalculated; **the reader has been misled**, and exams love asking “what is wrong with this graph?”.\n\nTwo points must be made before any marks are given: ① the vertical axis does not start at 0; ② therefore the ratio of the bar heights is not the ratio of the actual values, which exaggerates the difference. “The graph is wrong” earns nothing.\n\nThe same tricks are used with the 3-D tilt on a pie chart, or by mixing “number of people” and “percentage” on one diagram. The safest thing when you draw your own: start the vertical axis at 0 and label the units.' },
    { t: 'prose', title: 'Sampling: is the soup salty?', body:
      'Stir the pot, take one spoonful, and you know how the whole pot tastes — that is **random sampling**. Take the spoonful only from the rim and you have tasted the rim, not the soup.\n\nExams often ask “what is wrong with this survey?”, and the standard answers come in three kinds:\n\n1. **The sample is too small** — asking three people and drawing a conclusion.\n2. **The sample is biased** — asking only day pupils at the school gate, so the boarders never get a say.\n3. **The question leads** — “Don’t you think homework should be reduced?” has already put the answer into the respondent’s mouth.\n\nOne sentence covers it: **the sample must be random, large enough, and the question neutral.** Counter-example: to find out what the school thinks of the canteen, hand out questionnaires only at the canteen door — the people who never go there are exactly the ones you most need to hear.' }
  ]
};

/* ==================== Chapter 5 ==================== */
window.LESSONS_EN[5] = {
  lead: 'A fraction is not the fallback you use when a division will not come out; it is the most exact way of writing the number. Standard form, meanwhile, is the tool built for astronomical distances and nanometre scales.',
  summary: [
    'A fraction is the most exact form and need not convert to a terminating decimal.',
    'Different denominators: find a common denominator first; same denominator: only the numerators change.',
    'Standard form requires 1 ≤ a < 10, so an out-of-range coefficient must be adjusted by changing the index.',
    'Dividing by a fraction means multiplying by its reciprocal — flip only the one after the ÷.'
  ],
  blocks: [
    { t: 'prose', title: 'Three people, two pizzas', body:
      'Three people share two pizzas and each gets 2/3. That number will not write as a terminating decimal (0.666…), yet it is **exact**: three people each taking 2/3 adds to exactly 2, no more and no less.\n\nNow the other direction: work in decimals and a computer will tell you that 0.1 + 0.2 = 0.30000000000000004; work in fractions and 1/10 + 1/5 = 3/10, right first time.\n\nSo a fraction is not “making do when it will not divide”; it is **the form least likely to go wrong**. This chapter has a second job as well: standard form (also called scientific notation), built for quantities such as 300000 km per second or 0.0000001 m.' },
    { t: 'table', title: 'Three ways of writing the same number — learn the common ones', head: ['Fraction', 'Decimal', 'Percentage'], align: ['l', 'r', 'r'],
      rows: [
        ['1/8', '0.125', '12.5%'],
        ['1/4', '0.25', '25%'],
        ['1/3', '0.333… (recurring)', '33.3% (approx.)'],
        ['2/5', '0.4', '40%'],
        ['5/8', '0.625', '62.5%'],
        ['7/20', '0.35', '35%']
      ] },
    { t: 'worked', title: '3/4 + 5/6 − 1/2', body:
      'Three fractions, three different denominators. There is only one way in: turn them all into the same kind of slice, which is what a common denominator does.',
      steps: [
        '① Find the lowest common denominator. The denominators are 4, 6 and 2, whose LCM is 12. Use 12 rather than 4 × 6 × 2 = 48, because smaller numbers are harder to get wrong.',
        '② Convert 3/4 into twelfths: multiply top and bottom by 3 to get 9/12. (Multiplying top and bottom by the same number leaves the value unchanged — that is the whole basis of the method.)',
        '③ Multiply 5/6 by 2 to get 10/12.',
        '④ Multiply 1/2 by 6 to get 6/12.',
        '⑤ With the denominators matching, only the numerators are added or subtracted: 9 + 10 − 6 = 13, so the answer is 13/12.',
        '⑥ 13/12 is a top-heavy fraction and can be written as the mixed number 1 1/12.',
        '⑦ Estimate as a check: 13/12 ≈ 1.083; on the other side 0.75 + 0.833 − 0.5 = 1.083, which agrees.'
      ],
      answer: '3/4 + 5/6 − 1/2 = 13/12 = 1 1/12. The core sentence: **different denominators, find a common one; same denominator, touch only the numerators.** And the other way round: identical numerators cannot simply be added — 1/2 + 1/3 ≠ 2/5, and that is the commonest error of all.' },
    { t: 'worked', title: 'Standard form: move the point where it belongs', body:
      'Two jobs: write 0.00042 in standard form; and work out (3 × 10⁵) × (4 × 10⁻³), giving the answer in standard form as well.',
      steps: [
        '① Fix the rule first: standard form is **a × 10ⁿ** with 1 ≤ a < 10 and n an integer. The a must sit between 1 and 10, so 42 × 10⁵ is not allowed.',
        '② For 0.00042: move the point four places to the right to reach 4.2.',
        '③ Moving right means the original was smaller than 4.2, so the index is negative: 0.00042 = 4.2 × 10⁻⁴. “Smaller number → negative index” is quicker than memorising a rule.',
        '④ Do the multiplication: multiply the coefficients and add the indices of the powers of 10. (3 × 4) × 10^(5 + (−3)) = 12 × 10².',
        '⑤ 12 × 10² is not in standard form because 12 is outside 1 to 10. Write 12 as 1.2 × 10¹, so 1.2 × 10¹ × 10² = 1.2 × 10³.',
        '⑥ Check: 1.2 × 10³ = 1200. And directly, 300000 × 0.004 = 1200 — the same.'
      ],
      answer: '0.00042 = 4.2 × 10⁻⁴; (3 × 10⁵) × (4 × 10⁻³) = 1.2 × 10³ = 1200. The last move — squeezing the coefficient back between 1 and 10 — is the one most often forgotten, and forgetting it is a formatting error.' },
    { t: 'callout', variant: 'trap', title: 'Dividing by a fraction means multiplying by the reciprocal — flip the one after the ÷ only', body:
      'The correct way to do 2/3 ÷ 4/5: change ÷ into × and turn over **the fraction that comes after the division sign, and that one only**, giving 2/3 × 5/4 = 10/12 = 5/6.\n\nWrong method one: turn both over, giving 3/2 × 4/5 = 12/10. Wrong.\nWrong method two: “divide top by top and bottom by bottom”, 2 ÷ 4 = 0.5 and 3 ÷ 5 = 0.6, giving 0.5/0.6 — you have gone in a circle.\n\nWhy it goes wrong: the word “reciprocal” sounds like “turn it over”, and the hand turns both over automatically.\n\nOne sentence said quietly is enough: **flip only the one after the ÷.** And one more: dividing by a number is multiplying by its reciprocal, so dividing by 2 is multiplying by 1/2, which is very useful when simplifying complicated fractions.' }
  ]
};

/* ==================== Chapter 6 ==================== */
window.LESSONS_EN[6] = {
  lead: 'Solving an equation is not the incantation “move it across and change the sign”; it is “do the same thing to both sides”. Once that sentence is yours, no rearrangement ever needs memorising again.',
  summary: [
    'Solving an equation means doing the same thing to both sides; “move and flip the sign” is only shorthand for it.',
    'Order: clear the denominators → remove the brackets → collect like terms → divide by the coefficient.',
    'When clearing denominators, the common denominator multiplies every term, including constants that have no denominator.',
    'Every equation must be checked by substituting back, especially one that contained fractions.'
  ],
  blocks: [
    { t: 'prose', title: 'On a balance you may do only one kind of thing', body:
      'Solving an equation is working a balance: whatever you put on the left you must put on the right. To strip the x out on its own there is exactly one method — **do the same thing to both sides**.\n\nWhat textbooks call “moving a term” is only shorthand for “subtract the same number from both sides”. Look at 3x + 5 = 20: subtract 5 from both sides, leaving 3x on the left and 15 on the right. The “+5 becomes −5 on the other side” that you write down is the outcome of that, not magic.\n\nIn the same way “make the coefficient 1” is only dividing both sides by 3.\n\nOnce this is clear, every rearrangement is a repeat of the same action, and the question “why does this step work?” stops coming up.' },
    { t: 'steps', title: 'Solving a linear equation: four fixed moves', items: [
      '① Clear the denominators: multiply the whole equation by the LCM of all the denominators, and remember that every term on the right must be multiplied too, including constants that appear to have no denominator.',
      '② Remove the brackets: the number in front (minus sign included) multiplies every term inside.',
      '③ Collect like terms: gather the x terms on one side and the constants on the other.',
      '④ Leave x alone: add and subtract first, then multiply and divide; finally substitute the answer back into the original equation.'
    ] },
    { t: 'worked', title: '3(2x − 5) = 4x + 9', body:
      'This question uses both bracket removal and term moving. For each step I will say why it is allowed.',
      steps: [
        '① Remove the bracket on the left: 3 × 2x = 6x and 3 × (−5) = −15, giving 6x − 15 = 4x + 9.',
        '② Subtract 4x from both sides, to drive all the x onto one side: 6x − 4x − 15 = 9, that is 2x − 15 = 9.',
        '③ Add 15 to both sides, to drive all the constants to the other side: 2x = 9 + 15 = 24.',
        '④ Divide both sides by 2: x = 12.',
        '⑤ Check by substituting: left-hand side 3(2 × 12 − 5) = 3 × 19 = 57; right-hand side 4 × 12 + 9 = 57. Equal, so the answer is right.'
      ],
      answer: 'x = 12. Notice step ②: after subtracting 4x, the 4x on the right disappears and the 4x on the left becomes a subtraction — that is what “move across and change the sign” really is. It is not a rule, it is the result of subtracting from both sides.' },
    { t: 'worked', title: 'Changing the subject: peeling a out of a formula', body:
      'The physics formula v² = u² + 2as. Given v, u and s, find an expression for a; then test it with a set of numbers.',
      steps: [
        '① First see what is wrapped around the target: a is hidden inside 2as, with 2 and s multiplying it. Start from the layer **furthest from the target** and peel inwards.',
        '② The outermost layer is “add u²”, so subtract u² from both sides: v² − u² = 2as.',
        '③ The next layer is “multiply by 2s”, so divide both sides by 2s: (v² − u²) / (2s) = a.',
        '④ Write it the tidy way round: a = (v² − u²) / (2s).',
        '⑤ Test with numbers: u = 0, v = 20, s = 50. Then a = (400 − 0) / (100) = 4.',
        '⑥ Sanity check: speed rising from 0 to 20 m/s while covering 50 m gives an acceleration of 4 m/s². Backwards through v² = 2as: 2 × 4 × 50 = 400 = 20², which agrees.'
      ],
      answer: 'a = (v² − u²) / (2s). Changing the subject is like peeling an onion: take off one layer at a time from the outside until the target is bare. At every stage the operation must be done to **both** sides, never to one.' },
    { t: 'callout', variant: 'trap', title: 'When clearing denominators, the terms without a denominator are the ones that get left out', body:
      'Solving x/3 + 2 = x/4 + 3, multiply both sides by 12. Many people multiply only the terms with fractions and write 4x + 2 = 3x + 3 — the lonely 2 and 3 have been treated as “not involved”.\n\nThe right way: 12 multiplies **every term**. 12 × x/3 = 4x, 12 × 2 = 24, 12 × x/4 = 3x, 12 × 3 = 36. The equation becomes 4x + 24 = 3x + 36.\n\nCarry on: 4x − 3x = 36 − 24, so x = 12.\n\nWhy it goes wrong: the eye locks onto the fractions and treats the integers as background. What it costs: the answer is far out, and you usually find out only at the checking stage, having done the work twice.\n\nDefence: on the line where you clear denominators, put the pen on each term and tick it; only a ticked term has been multiplied.' }
  ]
};

/* ==================== Chapter 7 ==================== */
window.LESSONS_EN[7] = {
  lead: 'The tiler measures a perimeter, you pay for an area, and the tank holds a volume. Three questions about one room, three different units — this chapter separates them.',
  summary: [
    'Three formulae are enough: rectangle, triangle and circle; everything else is cut, added or subtracted from those.',
    'For a compound shape, find the whole first and subtract the part removed — never try to compute the odd shape directly.',
    'Sector arc length and area both come from the fraction θ/360; the perimeter also needs the two radii.',
    '1 m² = 10000 cm² and 1 m³ = 10⁶ cm³ — area and volume scale as squares and cubes.'
  ],
  blocks: [
    { t: 'prose', title: 'Tiling the floor, painting the wall, filling the tank', body:
      'To tile a floor the tiler measures length and width, and you pay for tiles by the square metre. Paint is bought by area. Fencing is bought by length, that is by perimeter. A water tank is bought by volume. One room, three questions, three units.\n\nThe formulae really worth knowing are only three: **rectangle (length × width), triangle (base × height ÷ 2), circle (πr²)**. Every other shape is those three cut up, added on, or subtracted.\n\nTake that sentence seriously and a dozen formulae never need memorising; ignore it and you will memorise a dozen and still mix them up.' },
    { t: 'table', title: 'The handful you actually need', head: ['What you want', 'Formula', 'The line most often forgotten'], align: ['l', 'l', 'l'],
      rows: [
        ['Area of a rectangle', 'length × width', 'the unit of the answer is cm²'],
        ['Area of a triangle', 'base × height ÷ 2', 'the height is perpendicular to the base, not a sloping side'],
        ['Circumference / area of a circle', '2πr / πr²', 'r is the radius, not the diameter'],
        ['Parallelogram', 'base × height', 'not base × sloping side'],
        ['Trapezium', '(a + b) × height ÷ 2', 'a and b are the two parallel sides'],
        ['Volume of a prism / cylinder', 'area of cross-section × height', 'for a cylinder that is πr² × h']
      ] },
    { t: 'worked', title: 'Compound shape: find the whole, then remove the bite', body:
      'A rectangle 12 cm by 8 cm has a semicircle of diameter 8 cm cut out of one short side. Find the area that is left. (Take π = 3.142 and give the answer to 1 decimal place.)',
      steps: [
        '① Area of the rectangle first: 12 × 8 = 96 cm².',
        '② Deal with the semicircle. The question gives the **diameter** as 8, so the radius is r = 4. This is the step where people square the 8 and lose the whole question.',
        '③ Area of the full circle = πr² = 3.142 × 16. Working it out: 3.142 × 16 = 50.272 cm².',
        '④ Semicircle = 50.272 ÷ 2 = 25.136 cm².',
        '⑤ Area left = 96 − 25.136 = 70.864 cm².',
        '⑥ To 1 decimal place: the second decimal is 6, so round up to 70.9 cm². The question asked for 1 decimal place, so write one; 70.864 is not what was asked for.'
      ],
      answer: 'The area is about 70.9 cm². The order cannot be swapped: whole first, then the removed piece, then subtract. Trying to compute the shape with a bite out of it directly leads nowhere — addition and subtraction are the universal method for compound shapes.' },
    { t: 'steps', title: 'Sectors: cutting a slice out of the circle by angle', items: [
      '① A whole circle is 360°, so a sector of angle θ is the fraction θ/360 of the circle. This one idea is the root of every sector calculation.',
      '② Arc length = θ/360 × 2πr. Example: θ = 72°, r = 5, so arc = 72/360 × 2 × 3.142 × 5 = 0.2 × 31.42 = 6.284 ≈ 6.28 cm (π = 3.142, 2 decimal places).',
      '③ Area = θ/360 × πr² = 0.2 × 3.142 × 25 = 0.2 × 78.55 = 15.71 cm².',
      '④ One last trap: when the question asks for the **perimeter** of the sector, the two radii must be added to the arc. Perimeter = 6.284 + 10 = 16.284 cm, about 16.28 cm. An answer that gives only the arc length loses half the marks.'
    ] },
    { t: 'callout', variant: 'trap', title: 'Unit conversion: areas differ by 100, volumes by 1000', body:
      '1 m = 100 cm, so people cheerfully write 1 m² = 100 cm² and 1 m³ = 1000 cm³. Both are wrong.\n\nThe right picture: 1 m² is a square of side 1 m, that is a square of side 100 cm, so its area is 100 × 100 = **10000 cm²**. In the same way 1 m³ = 100 × 100 × 100 = **10⁶ cm³**.\n\nWhy it goes wrong: a length is converted once, an area twice (across and up), a volume three times. Your instinct only did it once.\n\nWhat it costs: a question about the cost of flooring can be out by a factor of ten thousand, an answer so absurd that you ought to notice — but you may hand it in without ever checking.\n\nTwo useful ones to keep by hand: 1 litre = 1000 cm³; and to turn km/h into m/s, divide by 3.6.' }
  ]
};

/* ==================== Chapter 8 ==================== */
window.LESSONS_EN[8] = {
  lead: 'Probability is just “how likely” written as a number between 0 and 1. When you cannot write it, the usual reason is not that probability has defeated you but that you have not counted the possibilities.',
  summary: [
    'Probability = favourable equally likely outcomes ÷ all outcomes, and always lies between 0 and 1.',
    'The probabilities of all mutually exclusive outcomes must add to 1 — the best self-check there is.',
    'P(A or B) = P(A) + P(B) only when the events are mutually exclusive; otherwise subtract the overlap.',
    'Expected number of successes = number of trials × probability of one success.'
  ],
  blocks: [
    { t: 'prose', title: 'A 70% chance of rain, so you take an umbrella', body:
      'The forecast gives a 70% chance of rain and you take an umbrella; the lottery has odds of about one in twenty million and you do not buy a ticket. Behind both decisions sits the same object: a number between 0 and 1.\n\nThe definition is almost worryingly plain: **count how many outcomes you want, count how many outcomes there are, and divide.**\n\nSo when a probability question will not come out, nine times in ten the difficulty is not probability but **counting**. Before counting, ask two questions: are these outcomes equally likely? and have I missed any or counted any twice?' },
    { t: 'worked', title: 'Balls in a bag: get the total right first', body:
      'A bag holds 3 red, 5 blue and 2 green balls, 10 in all, identical in shape, size and feel. One is taken at random. Find ① P(red); ② P(not red); ③ P(red or green).',
      steps: [
        '① Count the total: 3 + 5 + 2 = 10. Because the balls are identical, each is equally likely to be taken — this is what makes “divide the counts” legitimate.',
        '② P(red) = red balls ÷ total = 3/10 = 0.3.',
        '③ P(not red): the non-red balls are 5 blue plus 2 green, 7 in all, so P = 7/10 = 0.7.',
        '④ Or use the complement: 1 − P(red) = 1 − 0.3 = 0.7. Both routes must give the same number — a free check.',
        '⑤ P(red or green) = (3 + 2) ÷ 10 = 5/10 = 1/2 = 0.5.',
        '⑥ Check the total: 3/10 + 5/10 + 2/10 = 10/10 = 1. The probabilities of all mutually exclusive outcomes must add to 1; if they do not, something is wrong.'
      ],
      answer: 'P(red) = 0.3, P(not red) = 0.7, P(red or green) = 0.5. A fraction is the safest thing to write; if you use a decimal, make sure it terminates — writing 1/3 as 0.3 is simply wrong (it is 0.333…).' },
    { t: 'table', title: 'Three relationships, three calculations', head: ['Situation', 'How to calculate', 'Example'], align: ['l', 'l', 'l'],
      rows: [
        ['Mutually exclusive (cannot both happen)', 'P(A or B) = P(A) + P(B)', 'a die showing 2 or 3: 1/6 + 1/6 = 1/3'],
        ['Complementary (exact opposites)', 'P(not A) = 1 − P(A)', 'even is 1/2, so odd is 1/2 as well'],
        ['Independent (no influence)', 'P(A and B) = P(A) × P(B)', 'two sixes in a row: 1/6 × 1/6 = 1/36'],
        ['Expected number', 'expected = trials × probability', '60 throws, expected sixes 60 × 1/6 = 10']
      ] },
    { t: 'callout', variant: 'trap', title: 'Before adding, ask whether anything has been counted twice', body:
      'One die is thrown. Find P(even or a multiple of 3).\n\nWrong solution: P(even) = 1/2, P(multiple of 3) = 2/6 = 1/3, total 5/6.\n\nWhy it is wrong: the evens are {2, 4, 6} and the multiples of 3 are {3, 6}, so “6” has been counted twice.\n\nRight method one: list the union, {2, 3, 4, 6}, four outcomes, so P = 4/6 = 2/3.\nRight method two: inclusion–exclusion, P(A∪B) = P(A) + P(B) − P(A∩B) = 1/2 + 1/3 − 1/6 = 2/3.\n\nOne sentence: **look for the overlap before you add, and subtract it once.** This is the same idea as the Venn diagrams in Chapter 24.' },
    { t: 'prose', title: 'The limits of probability, and one sentence you must be able to write', body:
      'P = 0 means impossible, P = 1 means certain, and the closer to 1 in between, the more likely. Exams like to turn those three sentences into multiple-choice questions.\n\nCounter-example one: someone writes “the probability of rain tomorrow is 1.2 because it is very likely”. 1.2 is outside the range; no probability can be that number. An easy mark thrown away.\n\nCounter-example two: P = 0.5 does not mean “in two goes you will get one”. It says each go is half and half. The probability of not throwing a six twice in a row is (5/6)² = 25/36, which is very ordinary.\n\nThe sentence to use: **probability describes the long-run average, not a promise about the next attempt.**' }
  ]
};

/* ==================== Chapter 9 ==================== */
window.LESSONS_EN[9] = {
  lead: 'Number sequences look like guessing games, but there are three fixed moves: look at the differences, then at the ratios, then at the squares. Try them in that order and nine questions in ten give themselves up.',
  summary: [
    'Three moves for a pattern: differences, ratios, then squares — in that order.',
    'Arithmetic sequence: aₙ = first term + (n − 1) × common difference.',
    'Geometric sequence: aₙ = first term × common ratio^(n−1); the index is n − 1.',
    'Set counting: fill the intersection first, and subtract the double-counted part after adding.'
  ],
  blocks: [
    { t: 'prose', title: 'Seat numbers, staircases and a piggy bank', body:
      'Cinema seat numbers 5, 9, 13, 17… and you see at a glance “four more each time”. Each stair is 18 cm high, so the nth step is 18n cm above the floor. Two yuan goes into the piggy bank every day, so on day n there are 2n yuan.\n\nAll of these are sequences: **a list of numbers arranged by a fixed rule**. Find the rule and the 100th term can be calculated outright, with no adding up.\n\nDo not guess wildly; run three moves in order:\n\n**First the difference between neighbouring terms** (same step each time? → arithmetic); **then the ratio of neighbouring terms** (same multiplier each time? → geometric); **then ask whether they are square or cube numbers**. Those three moves swallow nine questions in ten.' },
    { t: 'table', title: 'Telling the three kinds apart', head: ['Type', 'What it looks like', 'Shape of the nth term', 'How to recognise it'], align: ['l', 'l', 'l', 'l'],
      rows: [
        ['Arithmetic', '5, 9, 13, 17…', 'an + b', 'the difference between terms is constant'],
        ['Geometric', '3, 6, 12, 24…', 'a × r^(n−1)', 'the ratio between terms is constant'],
        ['Square', '1, 4, 9, 16, 25…', 'n²', 'the differences are 3, 5, 7, 9… (the differences themselves go up in equal steps)']
      ] },
    { t: 'worked', title: 'Arithmetic sequence: the nth term and the 20th term', body:
      'The sequence is 5, 9, 13, 17, … Find the formula for the nth term, and the 20th term.',
      steps: [
        '① Find the differences: 9 − 5 = 4, 13 − 9 = 4, 17 − 13 = 4. The difference is constant, so it is arithmetic with common difference d = 4.',
        '② The reasoning: the first term is 5 and every step forward adds 4. Going from the 1st term to the nth takes (n − 1) steps, so aₙ = 5 + 4(n − 1).',
        '③ Simplify: 5 + 4n − 4 = 4n + 1.',
        '④ Test three values: n = 1 gives 5, n = 2 gives 9, n = 3 gives 13 — all match the original list.',
        '⑤ For the 20th term, put n = 20 in: 4 × 20 + 1 = 81.'
      ],
      answer: 'The nth term is aₙ = 4n + 1 and the 20th term is 81. Note that n starts at 1 here — some questions start from the 0th term, and then the formula shifts. Read the starting point before writing anything.' },
    { t: 'worked', title: 'Geometric sequence: the index is n − 1, not n', body:
      'The sequence is 3, 6, 12, 24, … Find the 8th term.',
      steps: [
        '① Find the ratios: 6 ÷ 3 = 2, 12 ÷ 6 = 2, 24 ÷ 12 = 2. The ratio is constant, so the common ratio is r = 2.',
        '② The reasoning: the first term is 3 and every step forward multiplies by 2. Reaching the nth term takes (n − 1) multiplications, so aₙ = 3 × 2^(n−1).',
        '③ Test: n = 3 gives 3 × 2² = 12, correct; n = 4 gives 3 × 2³ = 24, correct.',
        '④ For the 8th term: 3 × 2⁷. Work out 2⁷ = 128 first (knowing the powers of 2 up to 2¹⁰ pays for itself).',
        '⑤ 3 × 128 = 384.'
      ],
      answer: 'The 8th term is 384. Writing the index as n instead of n − 1 is the commonest error: 3 × 2ⁿ makes the first term 6, which does not match the question. Testing the first term finds that mistake at once.' },
    { t: 'prose', title: 'Sets: a Venn diagram is just two circles', body:
      'A set is a way of bundling things together. In a class, 25 can swim and 18 can ride a bicycle, and 10 can do both. How many can do at least one?\n\nThe answer is 25 + 18 − 10 = 33, not 43. Those 10 people were counted twice, so one count must come off.\n\nA Venn diagram simply draws this: two overlapping circles, the overlap is the intersection (∩), the two circles together are the union (∪), and the region outside is the complement. Every counting and probability diagram is drawn the same way — **fill the overlap first**.\n\nOne sentence: **after adding, subtract the ones you counted twice.** Counter-example: if the question says “25 can swim only”, those 25 already exclude the overlap and nothing may be subtracted. Watch the difference between “can” and “can only”.' },
    { t: 'callout', variant: 'trap', title: 'If the differences are not constant, it is not arithmetic', body:
      'The sequence 2, 5, 10, 17, 26… Someone sees 5 − 2 = 3, takes the common difference to be 3 and writes the nth term as 3n − 1. Put n = 3 and you get 8, but the third term is 10 — it fails immediately.\n\nWhere is the trouble? Only the first difference was calculated. An arithmetic sequence needs **every** neighbouring difference to be the same. Here the differences are 3, 5, 7, 9 — the differences themselves change, going up by 2 each time, which says the original sequence is of square type: n² + 1. Check: 1 + 1 = 2, 4 + 1 = 5, 9 + 1 = 10, 16 + 1 = 17, all correct.\n\nWhy it goes wrong: one checked step feels like a conclusion.\n\nThe rule to chant: **calculate at least two differences before calling it arithmetic.** If two differ, look at whether the change in the difference is constant.' }
  ]
};

/* ==================== Chapter 10 ==================== */
window.LESSONS_EN[10] = {
  lead: 'A straight line has only two numbers to catch: how steep, and where it starts. A quadratic has only four things to look at: the way it opens, its two crossings, and its vertex. See those and the graph grows itself.',
  summary: [
    'A linear function is y = mx + c, with m the gradient (rise per 1 to the right) and c the y-intercept.',
    'Gradient = (y₂ − y₁) / (x₂ − x₁); substitute either point to find the intercept.',
    'A quadratic equation has three routes — factorising, completing the square, the formula — and factorising needs 0 on the right.',
    'Four steps to sketch a parabola: which way it opens, the y-intercept, the x-intercepts, the vertex.',
    'Never divide both sides by an expression containing x, or a solution is lost.'
  ],
  blocks: [
    { t: 'prose', title: 'A taxi meter is a straight line', body:
      'The flag fall is 12 yuan for the first 3 km, then 2.4 yuan for each further kilometre. The fare = 12 + 2.4 × (kilometres − 3). Draw that and you get a straight line: **the gradient is 2.4 yuan per kilometre, and the intercept is where the meter started.**\n\nSo a straight-line question has only two numbers to catch: **the gradient (how steep, that is how much it rises for one step right)** and **the intercept (where it starts)**. Catch those two and the equation writes itself.\n\nA quadratic is a different animal: its graph is a parabola, with a direction of opening, a vertex, and either two crossings of the x-axis or none. A line has one “direction”; a parabola has one “place where it turns” — that is the fundamental difference.' },
    { t: 'worked', title: 'The equation of a line through two points', body:
      'A straight line passes through (2, 3) and (6, 11). Find its equation.',
      steps: [
        '① The form of a linear function is y = mx + c, with m the gradient and c the y-intercept. Find m first.',
        '② Gradient formula: m = (y₂ − y₁) / (x₂ − x₁). The numerator is “how far up”, the denominator is “how far across”.',
        '③ Substitute: (11 − 3) / (6 − 2) = 8 / 4 = 2. The gradient is 2, meaning up 2 for every 1 to the right.',
        '④ Find c: put a known point into y = 2x + c. Using (2, 3): 3 = 2 × 2 + c = 4 + c.',
        '⑤ So c = 3 − 4 = −1.',
        '⑥ The equation is y = 2x − 1. Check with the other point (6, 11): 2 × 6 − 1 = 11, correct.'
      ],
      answer: 'y = 2x − 1. Two points fix a line, and either point will expose an arithmetic slip. If the gradient comes out as 0 the line is horizontal (y = a constant); if the denominator is 0 (x₁ = x₂) the line is vertical and is written x = a constant, which cannot be written as y = mx + c.' },
    { t: 'worked', title: 'Solving a quadratic: x² − 5x + 6 = 0', body:
      'This is the most standard quadratic there is. Factorising is quickest, but it has one precondition.',
      steps: [
        '① Confirm first that the right-hand side is 0. Factorising works only because “if two numbers multiply to 0 then at least one of them is 0”; if the right-hand side is not 0, rearrange first.',
        '② Find two numbers whose product is the constant term +6 and whose sum is the coefficient of x, −5. Try −2 and −3: product (−2)(−3) = 6, sum −2 + (−3) = −5. Exactly right.',
        '③ Write (x − 2)(x − 3) = 0. Check by expanding: x² − 3x − 2x + 6 = x² − 5x + 6, which matches.',
        '④ Two factors multiplying to 0 means at least one of them is 0: x − 2 = 0 or x − 3 = 0.',
        '⑤ So x = 2 or x = 3.',
        '⑥ Substitute back: 4 − 10 + 6 = 0 ✓; 9 − 15 + 6 = 0 ✓.'
      ],
      answer: 'x = 2 or x = 3. A quadratic usually has two solutions and writing only one loses marks. When it will not factorise there are two other routes: completing the square (which also hands you the vertex) and the formula x = [−b ± √(b² − 4ac)] / 2a, which works for every quadratic.' },
    { t: 'table', title: 'Three methods — choose by situation', head: ['Method', 'When to use it', 'The price'], align: ['l', 'l', 'l'],
      rows: [
        ['Factorising', 'when you can see two numbers with the right product and sum', 'fastest, but many expressions will not factorise'],
        ['Completing the square', 'when you need the vertex, or must prove an inequality', 'long, but the vertex drops out directly'],
        ['The quadratic formula', 'works for any quadratic at all', 'must be memorised, heavy arithmetic, easy to slip a sign']
      ] },
    { t: 'callout', variant: 'trap', title: 'Dividing both sides by x throws one solution away', body:
      'Solve x² = 4x. Many people divide both sides by x, get x = 4 and hand it in.\n\nWhere is the error? Dividing by x assumes x ≠ 0, but x = 0 is itself a perfectly good solution of this equation (0² = 4 × 0, true). You have deleted a solution with your own hand.\n\nThe right way: rearrange first, x² − 4x = 0; then factorise out the common x, x(x − 4) = 0; so x = 0 or x = 4.\n\nOne sentence: **never divide both sides of an equation by an expression containing the unknown unless you know it cannot be 0.** The same trap appears with “taking the square root of both sides” — √(x²) = |x|, not x, and that is another rich source of lost solutions.' },
    { t: 'prose', title: 'Sketching a parabola: four moves, always in this order', body:
      'Take y = x² − 4x + 3 as the example. The order is fixed:\n\n1. **Which way it opens**: the coefficient of x² is +1, which is positive, so it opens upwards.\n2. **Where it meets the y-axis**: put x = 0, giving y = 3, the point (0, 3).\n3. **Where it meets the x-axis**: put y = 0 and solve x² − 4x + 3 = 0, giving x = 1 or 3, the points (1, 0) and (3, 0).\n4. **The vertex**: the line of symmetry lies halfway between the two crossings, x = (1 + 3) ÷ 2 = 2; substitute to get y = 4 − 8 + 3 = −1, so the vertex is (2, −1).\n\nFinally join them with a smooth curve, never with straight segments.\n\nCounter-example: treating the vertex as an x-intercept. The vertex (2, −1) is not on the x-axis at all; confuse the two and the whole curve is drawn the wrong way round.' }
  ]
};

/* ==================== Chapter 11 ==================== */
window.LESSONS_EN[11] = {
  lead: 'Pythagoras governs the three sides inside one triangle; similarity governs the three ratios between two triangles. They often pass the baton inside a single question — just keep clear which one is in charge.',
  summary: [
    'Pythagoras: a² + b² = c², for right-angled triangles only, with c the hypotenuse.',
    'Add to find the hypotenuse, subtract to find a shorter side, and take only the positive root.',
    'Similarity: length ratio k, area ratio k², volume ratio k³.',
    'The three tests for similarity are AAA, SSS and SAS, and corresponding vertices must be written in the right order.'
  ],
  blocks: [
    { t: 'prose', title: 'A ladder against a wall — how high can it reach?', body:
      'A 3 m ladder leans against a wall with its foot 1.8 m from the base. How high up the wall does it reach?\n\nThe answer needs Pythagoras: height = √(3² − 1.8²) = √(9 − 3.24) = √5.76 = 2.4 m.\n\nThat is Pythagoras’ theorem: in a right-angled triangle the squares on the two shorter sides add to the square on the hypotenuse. It governs **the three sides within one triangle**.\n\nSimilarity governs something else: **the three corresponding sides between two triangles**. The two ideas often work in relay inside one question — use similarity to find a length, then Pythagoras to compute it. Keep their jobs separate and nothing gets muddled.' },
    { t: 'worked', title: 'Pythagoras forwards and backwards', body:
      'First part: the two shorter sides of a right-angled triangle are 6 cm and 8 cm; find the hypotenuse. Second part: the hypotenuse is 13 cm and one shorter side is 5 cm; find the other.',
      steps: [
        '① Identify the hypotenuse first: the side opposite the right angle is the longest, called c. Get this wrong and the formula is used backwards.',
        '② Forwards (finding the hypotenuse): c² = a² + b² = 6² + 8² = 36 + 64 = 100.',
        '③ So c = √100 = 10 cm.',
        '④ Backwards (finding a shorter side): the hypotenuse is known, so 13 goes in the c position: 13² = 5² + b², that is 169 = 25 + b².',
        '⑤ Rearrange: b² = 169 − 25 = 144.',
        '⑥ Take the root: b = √144 = 12 cm. A length takes the positive root only, never ±12.'
      ],
      answer: 'The hypotenuse is 10 cm and the other shorter side is 12 cm. 5-12-13 and 6-8-10 are two common Pythagorean triples, and spotting them saves a great deal of time. One more use worth knowing: if a² + b² < c² for the three sides, the triangle is obtuse-angled, not right-angled.' },
    { t: 'worked', title: 'Similar triangles: length, area and volume ratios', body:
      'Two similar triangles have corresponding sides in the ratio 2:3. The smaller has area 20 cm²; find the area of the larger. If the solids were similar, what would the volume ratio be?',
      steps: [
        '① Write down the length ratio: 2:3. It is the only ratio you are given, and the other two must be derived from it.',
        '② The area ratio is the **square** of the length ratio: 2² : 3² = 4 : 9. Why? Area is “length × width”, and both directions are enlarged by 3/2, so the product is (3/2)² = 9/4.',
        '③ Let the larger area be S; then 20 : S = 4 : 9.',
        '④ Cross-multiply: 4S = 20 × 9 = 180.',
        '⑤ S = 45 cm².',
        '⑥ The volume ratio is the **cube** of the length ratio: 2³ : 3³ = 8 : 27, because all three directions are enlarged once each.'
      ],
      answer: 'The larger area is 45 cm² and the volume ratio is 8:27. One sentence holds it: **length to the first power, area to the second, volume to the third.** The reverse is examined just as often: an area ratio of 9:16 means a length ratio of 3:4 (take the square root), not 9:16.' },
    { t: 'steps', title: 'Proving similarity: choose one of three routes', items: [
      '① Look at angles: two equal angles are enough (AAA) — because the angles of a triangle always total 180°, the third is forced, so it need not be checked.',
      '② Look at sides: all three ratios equal (SSS), or two ratios equal with the included angle equal (SAS).',
      '③ Write the correspondence in the right order: △ABC ~ △DEF means A↔D, B↔E, C↔F. Get the order wrong and A will be paired with E when you take ratios, and everything fails.',
      '④ To find an unknown side, write the corresponding sides as a proportion a/d = b/e and cross-multiply to solve. Convert units first — cm and m cannot go into the same proportion.'
    ] },
    { t: 'callout', variant: 'trap', title: 'The similarity ratio is not the area ratio, and Pythagoras will not enter a non-right triangle', body:
      'Trap one: a map has scale 1:50000. What real area does 1 cm² on the map represent?\n\nWrong solution: 1 cm² represents 50000 cm². The error is using a length ratio as an area ratio. Right: lengths are enlarged 50000 times, so areas are enlarged 50000² = 2.5 × 10⁹ times, that is 2.5 × 10⁹ cm²; converting to square metres by dividing by 10000 gives 2.5 × 10⁵ m².\n\nTrap two: Pythagoras works only in a right-angled triangle. Faced with sides 4, 6 and 9, note that 4² + 6² = 52 ≠ 81 = 9², so the triangle is not right-angled — that does not mean Pythagoras “came out wrong”, it means Pythagoras should never have been used on this triangle.\n\nOne sentence: **check the shape before you use the formula.**' }
  ]
};

/* ==================== Chapter 12 ==================== */
window.LESSONS_EN[12] = {
  lead: 'A mean tells you roughly how much; a standard deviation tells you how far apart. Read only the mean and one set of data can mislead you twice.',
  summary: [
    'Mean, median and mode describe where the middle is; range and standard deviation describe how spread out it is.',
    'The median needs the data sorted; with an even count, average the two middle values.',
    'Standard deviation is the square root of the mean of the squared deviations, in the same units as the data.',
    'Grouped data can only be approximated from midpoints, and the frequencies must be used as weights.'
  ],
  blocks: [
    { t: 'prose', title: 'Two classes with the same mean can be nothing alike', body:
      'Class A averages 75 marks and class B averages 75 marks. But everyone in A is between 73 and 77, while B stretches from 40 to 100.\n\nThe same sentence, “mean 75”, means completely different things: one is even, the other split at both ends. If you were the teacher, the pupils needing help would be entirely different pupils.\n\nSo describing data takes two things: **where the middle is** (mean, median, mode) and **how far it spreads** (range, interquartile range, standard deviation).\n\nThis chapter makes you fluent in both kinds of measure, and teaches you which to use when.' },
    { t: 'worked', title: 'One set of data, four measures', body:
      'The data are 4, 7, 7, 9, 13. Find the mean, the median, the mode and the range.',
      steps: [
        '① Mean = total ÷ how many. The total is 4 + 7 + 7 + 9 + 13 = 40, and 40 ÷ 5 = 8.',
        '② Median: sort first (here it is already sorted). There are 5 values, an odd number, so the median is simply the middle one, the 3rd value = 7.',
        '③ Mode: the value occurring most often. 7 appears twice and the rest once, so the mode is 7.',
        '④ Range = largest − smallest = 13 − 4 = 9.',
        '⑤ Note in passing: the median 7 is below the mean 8, which shows that the 13 on the right has pulled the mean up — direct evidence that the mean is sensitive to extreme values.'
      ],
      answer: 'Mean 8, median 7, mode 7, range 9. With an even number of values the median is the mean of the middle two (for 6 values, average the 3rd and 4th). A data set can have more than one mode, or none at all.' },
    { t: 'worked', title: 'Standard deviation: turning “how spread out” into one number', body:
      'Take the same data, 4, 7, 7, 9, 13, whose mean we already know is 8. Find the standard deviation, to 2 decimal places.',
      steps: [
        '① The idea: see how far each value sits from the mean, then average those distances. The distances are positive and negative and would cancel to 0, so square them first.',
        '② Work out the deviations: 4 − 8 = −4; 7 − 8 = −1; 7 − 8 = −1; 9 − 8 = 1; 13 − 8 = 5.',
        '③ Square them (the minus signs vanish): 16, 1, 1, 1, 25.',
        '④ Add: 16 + 1 + 1 + 1 + 25 = 44.',
        '⑤ Divide by how many: 44 ÷ 5 = 8.8. This number is the variance, in “marks squared”, which explains nothing, so take the square root.',
        '⑥ Square root: √8.8 ≈ 2.9665, which is 2.97 to 2 decimal places.'
      ],
      answer: 'The standard deviation is about 2.97 marks. It is in the same units as the data, and means “each value sits about 2.97 marks from the mean”. It is never negative and is 0 only when every value is identical.' },
    { t: 'table', title: 'Three averages, three weaknesses', head: ['Measure', 'Best used when', 'Weakness'], align: ['l', 'l', 'l'],
      rows: [
        ['Mean', 'the data are roughly symmetric with no extreme values', 'it is dragged about by extreme values'],
        ['Median', 'there are extreme values (house prices, wages)', 'it ignores the information in the rest of the data'],
        ['Mode', 'the data are categorical (favourite colour)', 'there may be several, or none'],
        ['Mean from a frequency table', 'the data are already grouped', 'uses midpoints instead of values, so the answer is only an estimate']
      ] },
    { t: 'prose', title: 'A second measure of spread that resists extreme values: the interquartile range', body:
      'Sort the data and cut it into four; the cuts are the quartiles: Q1 (lower quartile, the 25% point), Q2 (the median, 50%) and Q3 (upper quartile, 75%).\n\nThe interquartile range = Q3 − Q1, and it describes only how spread out the middle half is. For the data 4, 7, 7, 9, 13 the median is 7, the median of the lower half 4, 7 is 5.5 and the median of the upper half 9, 13 is 11, so the interquartile range is 11 − 5.5 = 5.5.\n\nHow it shares the work with the range: the range is 13 − 4 = 9 and is decided by the two extreme values, while the interquartile range of 5.5 looks only at the middle — so **when there are extreme values the interquartile range is the more reliable**.\n\nCounter-example: change 13 to 130 and the range jumps to 126 while the interquartile range barely moves. That is why it survives.' },
    { t: 'callout', variant: 'trap', title: 'Estimating a mean from a table uses midpoints, not class boundaries', body:
      'A height table: 150–160 has 4 people, 160–170 has 10, 170–180 has 6. Find the mean height.\n\nWrong solution: (150 + 160 + 170 + 180) ÷ 4 = 165. That treats class boundaries as data and uses none of the information about how many people are in each class.\n\nThe right way: take one representative value per class, namely the **midpoint** — 155, 165, 175 — then weight by frequency: (4 × 155 + 10 × 165 + 6 × 175) ÷ (4 + 10 + 6).\n\nWorking it out: 620 + 1650 + 1050 = 3320, and the number of people is 20, so 3320 ÷ 20 = 166 cm.\n\nOne sentence: **grouping throws away detail, so midpoints can only approximate, and the frequencies must be used as weights.** Note also that this is an estimate; questions usually ask for 1 decimal place or say “approximate”.' }
  ]
};

/* ==================== Chapter 13 ==================== */
window.LESSONS_EN[13] = {
  lead: 'Half the marks in a measurement question hang on two things: unit conversion (areas differ by 100) and accuracy (behind every reading sits an interval).',
  summary: [
    'To 1 decimal place → error ±0.05; to the nearest whole number → error ±0.5.',
    'Add to get the upper bound, subtract to get the lower bound, and write the interval as “lower ≤ value < upper”.',
    'For maximum and minimum values both bounds must be taken in the same direction, never one up and one down.',
    'Significant figures are counted from the first non-zero digit; leading zeros do not count.'
  ],
  blocks: [
    { t: 'prose', title: 'The marks on a ruler are where uncertainty begins', body:
      'Measure a table with a ruler marked only in centimetres and you read 84 cm. But it might be 83.7, or 84.4 — you simply wrote down the nearest whole number.\n\nA measurement never has a “true value”; it has a range within which the true value lies. That is exactly what this chapter examines: give you a number that has already been rounded and ask where the true value must lie, and what its largest possible value is.\n\nOne sentence: **behind every measurement hides an interval.** Forget that and, asked for the greatest possible area, you will multiply the measured values straight away and your answer will necessarily be too small.' },
    { t: 'table', title: 'Unit conversions: the six most often wrong', head: ['Conversion', 'Correct value', 'Common error'], align: ['l', 'r', 'l'],
      rows: [
        ['1 m = ? cm', '100', '—'],
        ['1 m² = ? cm²', '10 000', 'written as 100'],
        ['1 m³ = ? cm³', '1 000 000', 'written as 1000'],
        ['1 litre = ? cm³', '1000', '—'],
        ['1 hectare = ? m²', '10 000', 'written as 100'],
        ['km/h into m/s', '÷ 3.6', 'multiplied by 3.6']
      ] },
    { t: 'worked', title: 'Upper bound, lower bound, absolute error, relative error', body:
      'A rope measures 8.4 cm, a value given to 1 decimal place. Find the upper bound, the lower bound, the absolute error and the relative error (as a percentage, to 1 decimal place).',
      steps: [
        '① Judge the accuracy first: correct to 1 decimal place means the error is at most half a unit, that is 0.05 cm. Everything else grows from this step.',
        '② Upper bound = 8.4 + 0.05 = 8.45 cm.',
        '③ Lower bound = 8.4 − 0.05 = 8.35 cm.',
        '④ Write the interval: 8.35 ≤ L < 8.45. Note the upper bound is not included (8.45 would round up to 8.5) while the lower bound is.',
        '⑤ Absolute error (the maximum error) = 0.05 cm, in the same units as the quantity.',
        '⑥ Relative error = absolute error ÷ measured value = 0.05 ÷ 8.4 = 0.005952…, which as a percentage is about 0.6%.'
      ],
      answer: 'Upper bound 8.45 cm, lower bound 8.35 cm, absolute error 0.05 cm, relative error about 0.6%. It is the relative error that says whether the measurement was good: 0.05 cm on a table is nothing, on a needle it is a disaster.' },
    { t: 'worked', title: 'Greatest possible area: both bounds must point the same way', body:
      'A rectangle measures 8.4 cm by 3.2 cm, both correct to 1 decimal place. Find the greatest and least possible areas (to 1 decimal place).',
      steps: [
        '① For the greatest value, both the length and the width must take their **largest** possible values — the same direction.',
        '② Upper bound of the length = 8.4 + 0.05 = 8.45 cm.',
        '③ Upper bound of the width = 3.2 + 0.05 = 3.25 cm.',
        '④ Multiply: 8.45 × 3.25 = 27.4625 cm².',
        '⑤ To 1 decimal place: 27.5 cm².',
        '⑥ The least value works the same way, both at their lower bounds: 8.35 × 3.15 = 26.3025 ≈ 26.3 cm².',
        '⑦ Check for sense: the true area must lie between 26.3 and 27.5, and 8.4 × 3.2 = 26.88 sits neatly in the middle, so nothing has gone wrong.'
      ],
      answer: 'Greatest about 27.5 cm², least about 26.3 cm². The commonest mistake is mixing directions (8.45 × 3.15), which is neither the maximum nor the minimum but a meaningless number. When finding extreme values the bounds must all go the same way.' },
    { t: 'callout', variant: 'trap', title: 'Significant figures start at the first non-zero digit', body:
      'How many significant figures does 0.0084 have? The answer is **2** (the 8 and the 4). Not 5, and not 6.\n\nThe rule: count from left to right, skip all the leading zeros, start at the first non-zero digit and carry on to the last digit. So in 0.0084 the 8 and the 4 are significant and the three zeros in front are only place-holders and do not count.\n\nWhy it goes wrong: a string of zeros looks as though all of it must be significant.\n\nWhat it costs: asked for 2 significant figures, 0.0084 stays 0.0084 (it already has 2); 0.00844 to 2 significant figures is 0.0084; but if you believe there are 3 significant figures you will write 0.008, which is out by a factor of ten.\n\nOne more: whether a trailing zero counts depends on how the number is written. 840 is ambiguous, whereas 8.4 × 10² is unambiguously 2 significant figures.' }
  ]
};

/* ==================== Chapter 14 ==================== */
window.LESSONS_EN[14] = {
  lead: 'An inequality differs from an equation in one respect only: multiply or divide by a negative and the sign turns over. Forget it and the answer comes out exactly back to front, and very convincingly so.',
  summary: [
    'Solving an inequality differs from solving an equation only in that multiplying or dividing by a negative flips the sign.',
    'Simultaneous equations go by substitution or elimination, and both equations must be checked afterwards.',
    'A fractional equation must be substituted back; any solution that makes a denominator 0 is discarded.',
    'In a real problem, a decimal answer must be rounded to a whole number according to what it means.'
  ],
  blocks: [
    { t: 'prose', title: 'Phone contracts: the question is “no more than”, not “equals”', body:
      'Contract A costs 30 yuan a month for 5 GB, then 5 yuan for each further GB; contract B costs 50 yuan a month for 20 GB. For how much data is A cheaper?\n\nThis is not an equation but an **inequality**: 30 + 5(x − 5) < 50. Solve it: 5(x − 5) < 20, then x − 5 < 4, so x < 9. Below 9 GB a month choose A; above 9 GB choose B.\n\nAlmost every comparison in real life is an inequality, and an equation is only a special case of one. Showing the solution on a number line is the quickest way to say “this range” clearly.' },
    { t: 'worked', title: 'Simultaneous equations: 3x + 2y = 16 and x − y = 2', body:
      'Two unknowns need two equations before a single solution is fixed. Here we eliminate by substitution.',
      steps: [
        '① Choose the equation that is easiest to rearrange. The second has only first powers, so making x the subject is cheapest: from x − y = 2 we get x = y + 2.',
        '② Substitute x = y + 2 into the first equation (this is elimination by substitution): 3(y + 2) + 2y = 16.',
        '③ Expand: 3y + 6 + 2y = 16, which collects to 5y + 6 = 16.',
        '④ Subtract 6 from both sides: 5y = 10, so y = 2.',
        '⑤ Substitute back for x: x = y + 2 = 2 + 2 = 4.',
        '⑥ Check in both equations: 3 × 4 + 2 × 2 = 12 + 4 = 16 ✓; 4 − 2 = 2 ✓.'
      ],
      answer: 'x = 4, y = 2. Checking one equation is not enough — put the pair through both, because a pair can satisfy one and fail the other. The other method is elimination by adding or subtracting: scale the equations and then add or subtract to remove one unknown outright.' },
    { t: 'steps', title: 'Solving an inequality: −3x + 7 < 19', items: [
      '① Start from −3x + 7 < 19. The thinking is identical to an equation, with one extra rule.',
      '② Subtract 7 from both sides: −3x < 12.',
      '③ Divide both sides by −3. **This is the crucial step**: dividing by a negative turns the sign round, giving x > −4. Why? Take a counter-example: −3 < 2 is true, and multiplying both sides by −1 gives 3 > −2, so the direction must reverse for it to stay true.',
      '④ Show it on a number line: an open circle at −4 (not included) with an arrow to the right. If the sign were ≤, the open circle becomes a solid dot.',
      '⑤ Check: take x = 0 (which satisfies x > −4) and substitute: −3 × 0 + 7 = 7 < 19 ✓; then take x = −5 (which does not satisfy it): −3 × (−5) + 7 = 22, and 22 < 19 is false, so it is rightly excluded.'
    ] },
    { t: 'table', title: 'Four rules for inequalities', head: ['Operation', 'What happens to the sign', 'Example'], align: ['l', 'l', 'l'],
      rows: [
        ['Add or subtract the same number on both sides', 'direction unchanged', 'x + 3 < 7 → x < 4'],
        ['Multiply or divide by the same positive number', 'direction unchanged', '2x < 8 → x < 4'],
        ['Multiply or divide by the same negative number', 'direction reverses', '−2x < 8 → x > −4'],
        ['Clearing denominators when the common denominator is negative', 'it reverses as well', 'multiplying by −6 flips the sign']
      ] },
    { t: 'callout', variant: 'trap', title: 'A number that solves a fractional equation may be unusable', body:
      'Solve 1/(x − 2) + 1 = 3/(x − 2). Multiply both sides by (x − 2): 1 + (x − 2) = 3, that is x − 1 = 3, so x = 4. Substitute back: the denominator x − 2 = 2 ≠ 0, so this solution stands.\n\nChange the numbers and the trap opens. Solve 1/(x − 2) = 3/(x − 2) and, after multiplying, you get 1 = 3, a contradiction, so there is no solution — yet solving blindly can easily produce a “solution” such as x = 2. And x = 2 is exactly the value that makes the denominator 0, where the original expression means nothing.\n\nSuch a value is called an **extraneous root** and must be discarded.\n\nOne sentence: **after solving a fractional equation, always substitute back and check the denominator first.** Skipping that check is giving marks away.' },
    { t: 'prose', title: 'Using inequalities to express “no more than” in real life', body:
      'When these phrases appear, build an inequality rather than an equation:\n\n- “at least”, “no fewer than” → ≥\n- “at most”, “no more than” → ≤\n- “fewer than” → <\n\nExample: a class hires minibuses seating 45 each, for 172 pupils plus 4 teachers. How many buses are needed at least? Write 45n ≥ 176, giving n ≥ 3.91, and since a bus cannot be hired in pieces, n = 4.\n\nWatch this step: **a decimal answer may not be left as a decimal**; round up or down according to what the quantity means. This is what separates an inequality problem from a pure calculation, and it is the last mark that is most often dropped.' }
  ]
};

/* ==================== Chapter 15 ==================== */
window.LESSONS_EN[15] = {
  lead: 'Nine trigonometry questions out of ten can be located with one sentence: which sides do I know, which angle, and which do I want? Once located, the formula surfaces by itself.',
  summary: [
    'SOH CAH TOA: use sin with the opposite side, cos with the adjacent side, tan when only the two shorter sides are involved.',
    'To find an angle, first find the ratio, then apply sin⁻¹, cos⁻¹ or tan⁻¹.',
    'Two sides and the included angle → cosine rule; one side and its opposite angle → sine rule.',
    'Bearings are measured clockwise from due north and written with three digits; the back bearing is ±180°.',
    'Check that the calculator is in DEG mode before any trigonometric calculation.'
  ],
  blocks: [
    { t: 'prose', title: 'That line from the navigation app: “30 degrees east of north”', body:
      'Trigonometry is really very plain: **inside a right-angled triangle, knowing one angle and one side is enough to calculate the rest.** Once the angle is fixed the shape is locked, and only the size can be scaled.\n\nSo before touching a formula, locate the question in one sentence: **what do I know, and what do I want?** Locating first and opening the formula sheet afterwards is far quicker than trying formulae at random.\n\nBearings have their own rules: measure from **due north**, turn **clockwise**, and write three digits (030°, 225° and so on). Miss any one of the three and the answer is not properly given.' },
    { t: 'table', title: 'SOH CAH TOA: three ratios cover everything', head: ['Which two sides are involved', 'Formula', 'Hook'], align: ['l', 'l', 'l'],
      rows: [
        ['opposite / hypotenuse', 'sin θ = O / H', 'SOH'],
        ['adjacent / hypotenuse', 'cos θ = A / H', 'CAH'],
        ['opposite / adjacent', 'tan θ = O / A', 'TOA'],
        ['a ratio is known, the angle wanted', 'θ = sin⁻¹(...) etc.', 'find the ratio first, then use the inverse function']
      ] },
    { t: 'worked', title: 'Two sides given: find the angle, then the third side', body:
      'In a right-angled triangle the side opposite angle θ is 5 cm and the adjacent side is 12 cm. Find θ (to 1 decimal place) and then the hypotenuse.',
      steps: [
        '① Locate: the known sides are the opposite and the adjacent, and the angle is wanted. Which formula uses the opposite and the adjacent? tan.',
        '② tan θ = opposite / adjacent = 5 / 12 ≈ 0.41667.',
        '③ Finding the angle needs the inverse function: θ = tan⁻¹(0.41667). The calculator gives about 22.6°.',
        '④ For the hypotenuse, Pythagoras works directly: c = √(5² + 12²) = √(25 + 144) = √169 = 13 cm.',
        '⑤ Or avoid Pythagoras and use sin: sin 22.6° ≈ 0.384, so the hypotenuse = 5 ÷ 0.384 ≈ 13.0 cm — both methods agree.',
        '⑥ Cross-check: 5 ÷ 13 ≈ 0.3846, which matches sin 22.6°, so the angle is right.'
      ],
      answer: 'θ ≈ 22.6° and the hypotenuse is 13 cm. Before starting, check that the calculator is in **DEG (degree) mode**: in RAD mode sin 30 gives −0.988, a ridiculous number that you may well fail to notice.' },
    { t: 'worked', title: 'The cosine rule: for triangles that are not right-angled', body:
      'A triangle has sides a = 7 cm and b = 8 cm with an included angle C = 60°. Find the third side c, to 2 decimal places.',
      steps: [
        '① Decide first: this is not a right-angled triangle (there is no 90°), so Pythagoras is unavailable. Two sides and the included angle, third side wanted — that is the cosine rule.',
        '② The formula: c² = a² + b² − 2ab cos C. When C = 90° it collapses into Pythagoras, because cos 90° = 0 and the last term vanishes.',
        '③ Substitute: c² = 49 + 64 − 2 × 7 × 8 × cos 60°.',
        '④ cos 60° = 0.5, so 2 × 7 × 8 × 0.5 = 56.',
        '⑤ c² = 113 − 56 = 57.',
        '⑥ c = √57 ≈ 7.5498, which is 7.55 cm to 2 decimal places.',
        '⑦ Sense check: c must be less than 7 + 8 = 15 and greater than 8 − 7 = 1, and 7.55 sits comfortably between them.'
      ],
      answer: 'c ≈ 7.55 cm. If the included angle is obtuse then cos is negative, “subtracting a negative” becomes adding, and the third side comes out longer — that behaviour is a quick way to see whether you have gone wrong.' },
    { t: 'callout', variant: 'trap', title: 'sin is a value, not a multiplication sign', body:
      'sin 30° = 0.5 means “in a right-angled triangle with a 30° angle, the opposite side is exactly half the hypotenuse”. It is a number, not a symbol.\n\nFrequent error one: treating it as multiplication and writing 5 sin 30° as 5 × 30 = 150. The correct reading is 5 × sin 30° = 5 × 0.5 = 2.5.\n\nFrequent error two: writing sin 30° + sin 30° as sin 60°. Trigonometric functions are not linear: sin 30° + sin 30° = 1, while sin 60° ≈ 0.866, and the two are not equal.\n\nFrequent error three: writing tan θ = 5/12 as θ = 5/12, forgetting the inverse. tan gives a ratio and θ is an angle; there is one step, tan⁻¹, in between.\n\nOne sentence: **turn sin, cos or tan into a number first, and only then let it take part in arithmetic.**' },
    { t: 'prose', title: 'When to use the sine rule and when the cosine rule', body:
      'Two tests, and they are enough:\n\nThe **sine rule**, a/sin A = b/sin B = c/sin C, is for situations where a side and its opposite angle are paired — for instance two angles and a side, or two sides and an angle opposite one of them.\n\nThe **cosine rule** is for three sides with an angle wanted, or two sides with the included angle and the third side wanted.\n\nWhat they share: the triangle need not be right-angled, but a matching side-and-angle set must exist. If the diagram does not make clear which side goes with which angle, label the angles at the vertices and the sides beside their opposites before writing anything.\n\nThe other half of this chapter, briefly. **Scale**: at 1:25000, 6.4 cm on the map is 6.4 × 25000 = 160000 cm = 1.6 km in reality; going the other way you divide (a real 3 km becomes 300000 ÷ 25000 = 12 cm on the map). **Bearings** follow three rules: measured from due north, clockwise, written with three digits, so due east is 090°; and the back bearing is the bearing ± 180°, so the back bearing of 030° is 210°.' }
  ]
};

/* ==================== Chapter 16 ==================== */
window.LESSONS_EN[16] = {
  lead: 'Correlation is not causation. A handsome trend line on a scatter diagram may be nothing more than two things that happen to rise together.',
  summary: [
    'Read the direction on a scatter diagram first: up to the right is positive, down to the right is negative, scattered means none.',
    'A line of best fit passes through the middle of the cloud, with roughly as many points above as below, and does not force itself through every point.',
    'Correlation is not causation; a third factor may be driving both.',
    'Interpolation can be trusted; extrapolation goes beyond the data and the conclusion is unreliable.'
  ],
  blocks: [
    { t: 'prose', title: 'Is it the heat or the advertising that sells the ice cream?', body:
      'Plot one point for each day, with temperature across and ice-cream sales up. The points run from bottom left to top right — the hotter it is, the more is sold. That is **positive correlation**.\n\nBut correlation is not causation. On hot days people also go out more and shops also advertise more, and the real force behind the sales may be a third thing.\n\nThis chapter trains three things: **see the trend, state its direction, and then hold back from the word “therefore”.** The third earns the marks, and it is the one most often skipped.' },
    { t: 'worked', title: 'Predicting with a line of best fit', body:
      'A scatter diagram has a line of best fit passing through (2, 15) and (10, 55). Write down the equation of the line and predict y when x = 14.',
      steps: [
        '① Find the gradient first: m = (55 − 15) / (10 − 2) = 40 / 8 = 5.',
        '② Write y = 5x + c and substitute (2, 15): 15 = 10 + c.',
        '③ So c = 5 and the line is y = 5x + 5.',
        '④ Check with the other point: at x = 10, y = 55, which matches the diagram.',
        '⑤ Predict for x = 14: y = 5 × 14 + 5 = 75.',
        '⑥ Say what it means in plain words: the 5 here means “each extra 1 in x adds 5 to y on average”. The intercept 5 is worth explaining only if x = 0 is meaningful; if x = 0 lies outside the data, do not invent a story for it.'
      ],
      answer: 'y = 5x + 5, giving 75. This is **interpolation** (14 is close to the data you have), so it is fairly trustworthy. Predicting at x = 100 would be extrapolation, and its reliability deserves a question mark.' },
    { t: 'table', title: 'Four shapes, four descriptions', head: ['What the diagram looks like', 'Name', 'Correlation coefficient r, roughly'], align: ['l', 'l', 'l'],
      rows: [
        ['bottom left to top right, points tightly packed', 'strong positive correlation', 'close to +1'],
        ['top left to bottom right, points tightly packed', 'strong negative correlation', 'close to −1'],
        ['a shapeless cloud with no direction', 'no correlation', 'close to 0'],
        ['a curve rising then falling', 'a pattern, but not linear correlation', 'r may be near 0, so the diagram must be read']
      ] },
    { t: 'callout', variant: 'trap', title: 'Correlation says they move together, not who moves whom', body:
      'A study finds that where ice-cream sales are higher, more people drown. Someone concludes that “eating ice cream causes drowning”.\n\nAbsurd — and yet that is exactly the inference being made. The real cause is a third variable: summer heat sends people both to the freezer and to the water. This is called a **confounding factor**.\n\nWhy it goes wrong: the data are perfectly sound. The fault is in the word “therefore”. The numbers are real; the conclusion is invented.\n\nWhat it costs: this is a standard explanation question, and the model answer has two halves: ① correlation does not imply causation; ② a third factor may be influencing both. Writing “it might not be true” earns nothing — the third factor must be named.\n\nThe same example in another form: people with larger shoe sizes are better at arithmetic — because age drives both.' },
    { t: 'prose', title: 'How to draw the line, and why extrapolation is dangerous', body:
      'Three requirements for a line of best fit: it passes through the middle of the cloud; there are roughly as many points above it as below; and it does not force itself through every point (that is joining the dots, not fitting).\n\n**Extrapolation** means predicting with an x outside the range of the data. The data cover 2 to 10 and you predict at x = 100; the trend behind that line may long since have stopped applying.\n\nThe usual exam wording: “Is it reliable to use this line to predict x = 50? Give a reason.” Two sentences earn it: ① 50 is far outside the range of the data, so this is extrapolation; ② the assumed linear trend need not continue, so the prediction is unreliable.\n\nOne sentence: **interpolation can be trusted; extrapolation needs a question mark.**' }
  ]
};

/* ==================== Chapter 17 ==================== */
window.LESSONS_EN[17] = {
  lead: 'Interest, discount, exchange rate and tax look like five topics; they are one action. Work out how much it changes, then work out what it becomes.',
  summary: [
    'Every money problem is the same action: find the change (by multiplying), then find the new amount (by adding or subtracting).',
    'Simple interest is charged on the principal, compound interest on the balance: principal × (1 + rate)^years.',
    'The base of a percentage is “the number at that moment”, which is why up then down does not return to the start.',
    'For exchange rates, follow the units: to get the currency you want, multiply by its rate.',
    'Mark-up is a percentage of cost; gross margin is a percentage of selling price. Do not mix them.'
  ],
  blocks: [
    { t: 'prose', title: 'Two things happen to money', body:
      'Saving for a flat, a phone in the sale, changing money abroad, tax deducted from wages — mathematically these four are one thing: **first work out how much it changes (multiply), then work out what it becomes (add or subtract).**\n\nFor example a coat with 15% off: the change is 240 × 0.15 = 36 yuan; the new price is 240 − 36 = 204 yuan. With practice it is one line: 240 × 0.85 = 204.\n\nHold on to that pattern and no formula in this chapter needs memorising. The only real danger is one question: **what is the base of each percentage?** Whether the base is the price before the discount or after it changes the answer completely.' },
    { t: 'worked', title: 'Compound interest: 5000 yuan for 3 years', body:
      '5000 yuan is deposited at 4% a year, compounded annually, for 3 years. Find the amount at the end, and how much more that is than simple interest (to 2 decimal places).',
      steps: [
        '① Separate simple from compound first: simple interest charges interest on the **principal** every year; compound interest charges it on **the balance at the time**, so interest itself earns interest. The question says compound.',
        '② The compound formula: amount = principal × (1 + rate)^years = 5000 × 1.04³.',
        '③ Work out 1.04³: 1.04² = 1.0816, then × 1.04 gives 1.124864. Two steps are less error-prone than one long multiplication.',
        '④ Amount = 5000 × 1.124864 = 5624.32 yuan.',
        '⑤ Interest = 5624.32 − 5000 = 624.32 yuan.',
        '⑥ Compare with simple interest: 5000 × 0.04 × 3 = 600 yuan. Compound interest is 24.32 yuan more, and that 24.32 is “interest earned on interest”.'
      ],
      answer: '5624.32 yuan at the end, interest 624.32 yuan, which is 24.32 yuan more than simple interest. Note whether the question asks for the amount or the interest — swap those two and the work is wasted. Over many years the gap between compound and simple interest widens, because one is a straight line and the other is exponential.' },
    { t: 'table', title: 'Simple and compound interest, side by side', head: ['', 'Simple interest', 'Compound interest'], align: ['l', 'l', 'l'],
      rows: [
        ['What each year’s interest is charged on', 'the principal only', 'the balance at the time'],
        ['Formula', 'principal × rate × years', 'principal × (1 + rate)^years'],
        ['5000 yuan at 4% for 3 years', 'interest 600 yuan', 'interest 624.32 yuan'],
        ['How it grows', 'a straight line', 'faster and faster, exponential']
      ] },
    { t: 'worked', title: 'Discount and tax: the order cannot be swapped', body:
      'A coat is priced at 240 yuan, reduced by 15%, and 20% tax is added at the till. What is finally paid?',
      steps: [
        '① A 15% discount means “pay only 85% of the price”: 240 × 0.85 = 204 yuan.',
        '② Add the tax: tax is charged on the **reduced price**, because tax is charged on what you actually pay. Tax = 204 × 0.20 = 40.8 yuan.',
        '③ Final payment = 204 + 40.8 = 244.8 yuan. In one line: 204 × 1.2 = 244.8 yuan.',
        '④ Sense check: 244.8 is slightly more than the original 240, which is reasonable — the discount took off 36 yuan and the tax added 40.8 yuan.',
        '⑤ Compare the wrong version: charging tax on the marked price (240 × 0.2 = 48) gives 252 yuan, which overcharges by 7.2 yuan. The error is the base.'
      ],
      answer: 'The final payment is 244.8 yuan. The order cannot be swapped, because tax is charged on the money you actually hand over; adding tax first and discounting afterwards gets the base wrong in the same way. One sentence: **check what the base is at every step.**' },
    { t: 'callout', variant: 'trap', title: 'Up 20% then down 20% does not return to the start', body:
      'A 100 yuan item rises 20% to 120 yuan; then falls 20%, and that 20% is of 120, which is 24 yuan, so it becomes 96 yuan — 4% below where it started.\n\nWhy it goes wrong: the two “20%” have different bases — the first is of 100, the second of 120. A percentage is always relative to “the number at that moment”; it does not remember the original price.\n\nWhat it costs: this question exists precisely to catch “they cancel out”, and answering “still 100 yuan” scores nothing. The general result: up a% then down a% leaves (1+a)(1−a) = 1 − a² of the original, always slightly less than 1.\n\nAnother trap of the same kind: mark-up is calculated on **cost**. Cost 80, selling price 100, mark-up is 20 ÷ 80 = 25%, not 20 ÷ 100 = 20%. Gross margin is calculated on selling price, 20 ÷ 100 = 20%. The two percentages have different denominators, so read which one is wanted.' },
    { t: 'prose', title: 'Exchange rates: two directions, do not multiply the wrong way', body:
      'An exchange rate is “the ratio in which one currency buys another”. Suppose 1 yuan ≈ 0.11 pounds:\n\n- Yuan into pounds: **multiply** by 0.11. 1000 yuan × 0.11 = 110 pounds.\n- Pounds into yuan: **divide** by 0.11 (or multiply by its reciprocal). 110 pounds ÷ 0.11 = 1000 yuan.\n\nThe crude but effective way to get the direction right is to **watch the units**. You want pounds, so the yuan must cancel, which means multiplying by 0.11 pounds per yuan. The units cancel and the direction is settled.\n\nCounter-example: 1000 yuan ÷ 0.11 ≈ 9090, which is larger than you started with — the direction is wrong, because a pound is worth more than a yuan, so the number of pounds must be smaller.' }
  ]
};

/* ==================== Chapter 18 ==================== */
window.LESSONS_EN[18] = {
  lead: 'A thrown ball, a satellite dish and money rolling up at compound interest: three completely different realities, three completely different curves. Recognising the shape beats memorising the formula.',
  summary: [
    'Four curves: quadratic (one vertex), cubic (steepening), reciprocal (two branches touching no axis), exponential (always positive and accelerating).',
    'Sketching a parabola takes four fixed steps: direction, y-intercept, x-intercepts, vertex.',
    'The vertex sits halfway between the two x-intercepts horizontally, and its y comes from substituting back.',
    'A bracket of (x − a) shifts the graph right by a; the shift is opposite in sign to the bracket.',
    'Solving an inequality from a graph means finding where the curve is above or below the x-axis.'
  ],
  blocks: [
    { t: 'prose', title: 'Four curves, four tempers', body:
      'A basketball in flight traces an arc, and that arc is a parabola, that is a quadratic function. A satellite dish gathers every signal into one point, and the shape that does it is part of a parabola too. Money at compound interest draws a curve that gets steeper and steeper, and that is an exponential function.\n\nEach of the four has one feature that gives it away:\n\n- **Quadratic**: one place where it turns (the vertex), and symmetry left and right.\n- **Cubic**: from bottom left to top right (or the reverse), with a twist in the middle, getting steeper.\n- **Reciprocal**: two separate branches that never touch the axes.\n- **Exponential**: always accelerating upwards, always above the x-axis.\n\nPractise “look at the shape, name the function” first, then “look at the equation, describe the shape”.\n\nOne note: throughout, π = 3.142 and points on a curve are given to 1 decimal place.' },
    { t: 'table', title: 'What the four curves look like', head: ['Function', 'Shape', 'Key feature'], align: ['l', 'l', 'l'],
      rows: [
        ['y = x²', 'a parabola opening upwards', 'the vertex is the lowest point, symmetric left and right'],
        ['y = −x²', 'opening downwards', 'the vertex is the highest point'],
        ['y = x³', 'from bottom left to top right, steeper and steeper', 'passes through the origin, with rotational symmetry'],
        ['y = k/x', 'two branches (a hyperbola)', 'x cannot be 0, and it never touches either axis'],
        ['y = a^x (a > 1)', 'steeper and steeper, always positive', 'y is always greater than 0 and the curve passes through (0, 1)']
      ] },
    { t: 'worked', title: 'Sketching y = x² − 4x + 3', body:
      'This is the standard parabola question. Find the four key points in the fixed order and the sketch cannot go wrong.',
      steps: [
        '① Direction of opening: the coefficient of x² is +1, positive, so it opens upwards.',
        '② The y-intercept: put x = 0, giving y = 3, the point (0, 3).',
        '③ The x-intercepts: put y = 0 and solve x² − 4x + 3 = 0. Two numbers with product 3 and sum −4 are −1 and −3, so (x − 1)(x − 3) = 0, x = 1 or 3, giving (1, 0) and (3, 0).',
        '④ The vertex: the line of symmetry lies exactly halfway between the two intercepts, x = (1 + 3) ÷ 2 = 2.',
        '⑤ Substitute back for y: y = 4 − 8 + 3 = −1, so the vertex is (2, −1).',
        '⑥ Join with a smooth curve: rising from the left, through (1, 0), down to the lowest point (2, −1), through (3, 0), then up to the right. Never draw it with straight segments.'
      ],
      answer: 'Intercepts (0, 3), (1, 0) and (3, 0); vertex (2, −1). **The vertex is not an x-intercept** — it is where the curve turns, and (2, −1) is nowhere near the x-axis. Confuse the two and the whole curve goes the wrong way, leaving 1 mark out of 4 on a sketching question.' },
    { t: 'worked', title: 'The reciprocal curve: y = 12/x', body:
      'Given y = 12/x, find y when x = 3 and when x = −4, and explain why x cannot be 0.',
      steps: [
        '① x = 3: y = 12 ÷ 3 = 4, giving the point (3, 4).',
        '② x = −4: y = 12 ÷ (−4) = −3, giving the point (−4, −3).',
        '③ Why x ≠ 0: 12 ÷ 0 means nothing — there is no number that multiplies 0 to give 12. So there is no point at x = 0.',
        '④ What that looks like: the closer x gets to 0, the larger |y| becomes, and the curve shoots up alongside the y-axis without ever touching it (a vertical asymptote).',
        '⑤ By the same argument y is never 0 either (otherwise 12/0 would give y, a contradiction), so the curve never touches the x-axis.',
        '⑥ Where the branches lie: k = 12 > 0, so x and y have the same sign, and one branch is in the first quadrant and the other in the third.'
      ],
      answer: 'y = 4 and y = −3; x ≠ 0 and y ≠ 0. Judge the sign of k: k > 0 puts the branches in the first and third quadrants, k < 0 in the second and fourth. That conclusion can be used directly as a multiple-choice answer.' },
    { t: 'callout', variant: 'trap', title: 'The sign inside the bracket works the opposite way round', body:
      'The vertex of y = (x − 2)² + 3 is **(2, 3)**, not (−2, 3).\n\nWhy: a −2 inside the bracket means “when x = 2 the bracket becomes 0 and the function reaches its least value”, so the x-coordinate of the vertex is **+2**. The graph is y = x² shifted 2 places to the right.\n\nHow to remember: **minus inside the bracket moves the graph right; plus moves it left.** The direction is reversed.\n\nThe +3 outside the bracket, on the other hand, shifts the graph **up** by 3, in the same direction as its sign, so nothing is reversed there.\n\nWhat it costs: put the vertex in the wrong place and the whole curve is drawn on the wrong side; a 4-mark sketch may come back with 1.\n\nOne more, while you are here: the 2 in front in y = 2(x − 2)² + 3 only controls how narrow the opening is — larger than 1 and the curve is thinner than y = x², while 0.5 makes it fatter. It does not move the vertex.' },
    { t: 'prose', title: 'Using the graph to solve equations and inequalities', body:
      'A graph is not just something to draw; it hands you answers.\n\n**Solving f(x) = 0** means finding where the curve crosses the x-axis, and the x-coordinates of those crossings are the solutions. For y = x² − 4x + 3 the crossings are at 1 and 3, so the equation has solutions x = 1 or 3.\n\n**Solving f(x) < 0** means finding the stretch where the curve is **below** the x-axis. Here the curve opens upwards with crossings at 1 and 3, so the part below lies between them and the solution is 1 < x < 3.\n\nCounter-example: turn the parabola over to y = −x² + 4x − 3 with crossings still at 1 and 3, and the part below the axis now lies outside them, so the solution becomes x < 1 or x > 3. Same crossings, completely different answer — **check the direction of opening before fixing the range.**' }
  ]
};

/* ==================== Chapter 19 ==================== */
window.LESSONS_EN[19] = {
  lead: 'There are two kinds of symmetry: folding onto yourself, and turning onto yourself. When the count goes wrong, it is almost always because those two have been treated as one.',
  summary: [
    'Line symmetry means folding onto itself; rotational symmetry means turning onto itself, and the two must be counted separately.',
    'A regular n-gon has both n lines of symmetry and rotational symmetry of order n.',
    'A parallelogram has 0 lines of symmetry but rotational symmetry of order 2.',
    'A full 360° turn does not count as rotational symmetry.',
    'To draw a reflection: drop perpendiculars, mark equal distances, join in order.'
  ],
  blocks: [
    { t: 'prose', title: 'Butterflies, paper cuts and your own face', body:
      'The two halves of a butterfly are identical, and a paper snowflake cut with care still lines up after a turn. Two kinds of “identical” — and in maths they are two different things.\n\n**Line symmetry**: fold along a straight line and the two halves land exactly on each other. That line is a line of symmetry.\n**Rotational symmetry**: turn about a point and the shape lands on itself before a full turn. The number of times it matches is the **order**.\n\nThey often appear together (a square has both), but they must be **counted separately**. The commonest lost mark in this chapter comes from saying “4 lines of symmetry” and “order 4” as though they were one statement.' },
    { t: 'table', title: 'The two numbers for common shapes', head: ['Shape', 'Lines of symmetry', 'Order of rotational symmetry'], align: ['l', 'l', 'l'],
      rows: [
        ['Square', '4', '4 (matches every 90°)'],
        ['Rectangle (not a square)', '2', '2 (matches after 180°)'],
        ['Equilateral triangle', '3', '3 (matches every 120°)'],
        ['Isosceles triangle', '1', '1 (only after 360°, that is none)'],
        ['Circle', 'infinitely many', 'infinite order'],
        ['Parallelogram', '0', '2 (matches after 180°)']
      ] },
    { t: 'worked', title: 'Counting them one at a time: square, rectangle, equilateral triangle, parallelogram', body:
      'Four shapes, each needing two numbers. Take it slowly; what matters is that every number has a reason.',
      steps: [
        '① Square: the horizontal centre line, the vertical centre line and the two diagonals all fold onto the shape, so 4 lines of symmetry. Turning about the centre through 90°, 180°, 270° and 360° all match, so there are 3 matches short of a full turn, and counting the full turn gives order 4.',
        '② Rectangle: only the horizontal and vertical centre lines fold correctly; a diagonal fold does not, because the length and the width differ. So 2 lines of symmetry, and it matches after 180°, so order 2.',
        '③ Equilateral triangle: the three medians (which are also the heights and the angle bisectors) are all lines of symmetry, so 3. It matches after 120°, so order 3.',
        '④ Parallelogram: no fold ever matches, so 0 lines of symmetry. But a turn of 180° about the centre lands it exactly on itself, so order 2.',
        '⑤ The general sentence: **for a regular n-gon both numbers are n; but in general the two can differ, and the parallelogram shows 0 and 2.**'
      ],
      answer: 'Written as lines / order: square 4/4, rectangle 2/2, equilateral triangle 3/3, parallelogram 0/2. That final 0 and 2 is a standard exam point and turns up almost every session.' },
    { t: 'callout', variant: 'trap', title: '“It matches after a full turn” is not rotational symmetry', body:
      'Every shape matches itself after a 360° turn, so that one must be **excluded**. The order of rotational symmetry counts matches strictly within 360°.\n\nThat explains why an isosceles triangle has “no rotational symmetry”: it only matches at 360°, and taking that one away leaves 0, that is none.\n\nSecond easy error: for a regular n-gon the number of lines and the order both happen to equal n, and people conclude they are always equal — then a parallelogram (0 and 2) ruins the paper.\n\nThird easy error: counting only the lines that “look obvious”. Missing the two diagonals of a square, or the three diagonals of a regular hexagon, is the commonest slip of the hand.\n\nOne sentence: **fold first, then turn, count the two separately, and never count the full turn.**' },
    { t: 'prose', title: 'Drawing a reflection: three steps, no adding or removing', body:
      'To draw the image of a shape under reflection in a given line, three steps are enough:\n\n1. From each vertex drop a perpendicular to the mirror line and measure the distance.\n2. Mark the point the same distance on the other side of the line; that is the image of the vertex.\n3. Join the image points in the original order.\n\nOne sentence: **a reflection keeps the distance to the line and reverses the direction.**\n\nCounter-example: slide the whole shape across and it looks as though it has landed in the right place, but the distance of every point from the line has changed — that is a translation, not a reflection. Likewise, a shape turned about a point is a rotation, not a reflection. Give a transformation the wrong name and the answer is wrong however good the drawing.' }
  ]
};

/* ==================== Chapter 20 ==================== */
window.LESSONS_EN[20] = {
  lead: 'In a histogram with unequal class widths the height of a bar is not the frequency but the frequency density. It is this chapter’s only point — and its most lethal one.',
  summary: [
    'With equal class widths the bar height may be the frequency; with unequal widths it must be the frequency density.',
    'Frequency density = frequency ÷ class width, so that the area of a bar equals the frequency.',
    'Points on a cumulative frequency curve are plotted at the upper class boundary, and the curve must end at the total.',
    'Reading a quantile takes three steps: locate on the vertical axis, across to the curve, down to the horizontal axis.'
  ],
  blocks: [
    { t: 'prose', title: 'A taller bar does not always mean more people', body:
      'Draw a height distribution as a bar chart and, if you read the height of each bar as “how many people”, you will go wrong whenever the class widths differ.\n\nThe reason is simple: the number of people is the **area**, not the height. When every class is the same width, area is proportional to height and reading heights is fine; once the widths differ, the same height stands for different areas in different classes.\n\nSo switch to **frequency density = frequency ÷ class width**. Then “height × width = frequency”, and the diagram stops lying.\n\nThe chapter has a second job too: the cumulative frequency curve, from which the median and quartiles are read.' },
    { t: 'table', title: 'With unequal widths, the bar heights are calculated like this', head: ['Class', 'Class width', 'Frequency', 'Frequency density (bar height)'], align: ['l', 'r', 'r', 'r'],
      rows: [
        ['0–10', '10', '8', '0.8'],
        ['10–20', '10', '20', '2.0'],
        ['20–40', '20', '30', '1.5'],
        ['40–60', '20', '24', '1.2']
      ] },
    { t: 'worked', title: 'Drawing the histogram: density first, then check the areas', body:
      'The table above summarises a set of data: 8 people in 0–10, 20 in 10–20, 30 in 20–40 and 24 in 40–60. Explain how the bars should be drawn and check with the areas.',
      steps: [
        '① Confirm the total first: 8 + 20 + 30 + 24 = 82, which agrees with the total given in the question.',
        '② Look hard at the widths: 0–10 and 10–20 are both 10 wide, while 20–40 and 40–60 are both 20 wide. The widths differ, and that is the whole point.',
        '③ Work out the frequency densities: 8 ÷ 10 = 0.8; 20 ÷ 10 = 2.0; 30 ÷ 20 = 1.5; 24 ÷ 20 = 1.2. The bars are drawn to these heights.',
        '④ Check the areas: 0.8 × 10 = 8; 2.0 × 10 = 20; 1.5 × 20 = 30; 1.2 × 20 = 24. Each area is exactly its frequency.',
        '⑤ Proof by contradiction: draw 30 as the height of the 20–40 bar and it will look 50% taller than the 10–20 bar, when in fact it holds only 10 more people. The diagram has been made to exaggerate.'
      ],
      answer: 'The heights are 0.8, 2.0, 1.5 and 1.2. One sentence to keep: **in a histogram the area is the frequency and the height is only the density.** In an exam, if the question hands you class widths and frequencies, the first action is always to divide.' },
    { t: 'worked', title: 'Reading the median from a cumulative frequency curve', body:
      'A data set has 40 values. On the cumulative frequency curve, the cumulative frequency is 0.40 at 20 on the horizontal axis and 0.70 at 30. Find the median from the graph.',
      steps: [
        '① The median is “the one in the middle”. With 40 values the middle lies between the 20th and 21st, corresponding to a cumulative frequency of 0.5.',
        '② Find 0.5 on the vertical axis, go across to the curve, then straight down to read the horizontal axis — those are the three standard steps.',
        '③ 0.5 lies between 0.40 and 0.70, so the median lies somewhere between 20 and 30.',
        '④ Interpolate: 0.5 is 0.10 beyond 0.40, and the whole interval covers 0.70 − 0.40 = 0.30.',
        '⑤ The fraction is 0.10 ÷ 0.30 = 1/3.',
        '⑥ Median = 20 + 10 × 1/3 ≈ 23.3.'
      ],
      answer: 'The median is about 23.3. The reasoning behind the interpolation is that the data are assumed to be spread evenly through that interval, so the position is taken in proportion. For Q1 replace 0.5 by 0.25, for Q3 by 0.75, and the method is identical.' },
    { t: 'callout', variant: 'trap', title: 'Cumulative frequency points go on the upper boundary', body:
      'When plotting a cumulative frequency curve, the point for “how many are under 20” goes at 20 on the horizontal axis, with the cumulative frequency on the vertical axis.\n\nCommon error one: plotting at the class midpoint, 15. The whole curve shifts left, the median read off comes out about 5 too small, and a 3-mark question is lost.\n\nCommon error two: plotting the vertical axis in numbers of people when the question asks for the median — with 40 values the median is at “the 20th person”, not at a vertical coordinate of 0.5. Keep the two scales apart and use whichever the question supplies.\n\nCommon error three: forgetting that the last class must accumulate to 100% (the total). A curve that ends below the total means a class has been missed out.\n\nOne sentence: **upper boundary across, cumulative frequency or cumulative percentage up, and the end must equal the total.**' },
    { t: 'prose', title: 'Three numbers from one curve', body:
      'Besides the median, a cumulative frequency curve gives the quartiles:\n\n- the lower quartile Q1 corresponds to a cumulative frequency of 0.25 (or 25%);\n- the median Q2 to 0.50;\n- the upper quartile Q3 to 0.75.\n\nThe interquartile range = Q3 − Q1 measures how spread out the middle half is, and it is not disturbed by extreme values.\n\nThe reading is always the same three steps: **locate on the vertical axis → across to the curve → down to the horizontal axis.** Reverse the order and you read off a different number.\n\nCounter-example: starting from a value on the horizontal axis, going up to the curve and then reading the vertical axis is answering “what proportion is below this value”, which is the opposite question, and the answer is not a quantile.' }
  ]
};

/* ==================== Chapter 21 ==================== */
window.LESSONS_EN[21] = {
  lead: 'A ratio is “so many parts to so many parts”, a rate is “how much per unit”, a proportion is “both change together”. Separate the three words and word problems stop going round in circles.',
  summary: [
    'A ratio counts parts, a rate is an amount per unit, a proportion is a relationship in which two quantities change together.',
    'Sharing in a ratio takes three steps: total parts, value of one part, multiply back.',
    'Rate = total amount ÷ number of units, and getting the units right earns half the marks.',
    'Direct proportion: the quotient y ÷ x is constant. Inverse proportion: the product xy is constant.',
    'Ratios need the same units first, and areas from a map scale are squared.'
  ],
  blocks: [
    { t: 'prose', title: 'Milk tea, a map and a speedometer', body:
      '“Tea and milk in the ratio 3:1” is about parts. “60 kilometres per hour” is about how much for each unit. “Both quantities double together” is about proportion. The three words look alike and do completely different jobs.\n\nSeparate them by asking three questions:\n\n**Ratio** — “how many parts to how many parts”, and the answer is a ratio with no units;\n**Rate** — “how much per unit”, and the answer carries units such as km/h or yuan each;\n**Proportion** — “if one changes, how does the other change”, and the answer is a relationship.\n\nOnce they are separate, a sentence like “A has 20% more than B” stops tying you in knots.' },
    { t: 'worked', title: 'Sharing in a ratio: 360 yuan between three people', body:
      '360 yuan is shared between three people in the ratio 2:3:4. How much does each receive?',
      steps: [
        '① Total the parts first: 2 + 3 + 4 = 9 parts. That 9 is “360 yuan cut into 9 equal parts”.',
        '② Find the value of one part: 360 ÷ 9 = 40 yuan.',
        '③ Multiply back by the parts: the first gets 2 × 40 = 80 yuan, the second 3 × 40 = 120 yuan, the third 4 × 40 = 160 yuan.',
        '④ Check: 80 + 120 + 160 = 360, which agrees with the total.',
        '⑤ The fraction method agrees too: the first gets 2/9 of the money, and 360 × 2/9 = 80. Learn both, because some questions give only the ratio and others only the fractions.'
      ],
      answer: '80 yuan, 120 yuan and 160 yuan. The three-step template is **total the parts → find one part → multiply back**, and it fits any sharing question. If the question says “A has 2 parts more than B”, complete the parts first and then use the template.' },
    { t: 'worked', title: 'Rate: speed is “kilometres per hour”', body:
      'A car covers 180 km in 2.5 hours. Find the average speed, then how far it would travel in 3.5 hours at that speed.',
      steps: [
        '① A rate is “total amount ÷ number of units”: speed = 180 ÷ 2.5 = 72 km/h.',
        '② What that number means: 72 km every hour. The units matter — the slash in km/h is the word “per”.',
        '③ Use it forwards: in 3.5 hours the car covers 72 × 3.5 = 252 km.',
        '④ Check backwards: 252 ÷ 3.5 = 72, back to the original speed, so nothing has gone wrong.',
        '⑤ Unit trap: if the time is given in minutes, convert to hours first. Covering 108 km in 90 minutes gives 108 ÷ 1.5 = 72 km/h, not 108 ÷ 90.'
      ],
      answer: 'The speed is 72 km/h and 3.5 hours covers 252 km. In any rate question ask yourself two things first: what is on top, and what is underneath. Get the units right and half the marks are already there.' },
    { t: 'table', title: 'Direct and inverse proportion', head: ['', 'Direct proportion', 'Inverse proportion'], align: ['l', 'l', 'l'],
      rows: [
        ['Relationship', 'y = kx', 'y = k/x'],
        ['When one increases', 'the other increases too', 'the other decreases'],
        ['Test', 'y ÷ x is constant', 'x × y is constant'],
        ['Example', 'buying apples: double the weight, double the cost', 'the same money: double the unit price, halve the amount'],
        ['Graph', 'a straight line through the origin', 'two branches of a curve']
      ] },
    { t: 'callout', variant: 'trap', title: 'Ratios need the same units and the right order, and inverse proportion is not just “one up, one down”', body:
      'Trap one: simplify 25 cm : 2 m. Writing 25:2 is wrong — with different units the ratio means nothing. Convert first: 2 m = 200 cm, so 25 : 200 = 1 : 8.\n\nTrap two: the order of a ratio. If the question says “the ratio of boys to girls is 3:2”, you may not write 2:3. Reverse it and, when you share out, the two amounts swap over completely — and the answer still “looks normal”, so it is very hard to spot.\n\nTrap three: inverse proportion is not merely “one goes up, the other goes down”. The **product** must be constant. y = 10 − x also goes one up and one down, but x + y is constant and xy is not, so it is not inverse proportion.\n\nOne sentence: **same units first, keep the order second, check the product last.**' },
    { t: 'prose', title: 'Map scales and ratios on a map', body:
      'A scale of 1:50000 means one unit on the map is 50000 of the same unit on the ground.\n\n- 3 cm on the map → 3 × 50000 = 150000 cm = 1.5 km on the ground.\n- 4 km on the ground → 400000 ÷ 50000 = 8 cm on the map.\n\nRemember that areas are squared: 1 cm² on the map corresponds to 50000² = 2.5 × 10⁹ cm² on the ground. This is the same reasoning as the similarity ratios in Chapter 11.\n\nCounter-example: reading 1:50000 as “the map is 50000 times smaller, so divide by 50000” reverses the direction. The test is still the units: you want a real distance in centimetres, so the 50000 must multiply the centimetres on the map.' }
  ]
};

/* ==================== Chapter 22 ==================== */
window.LESSONS_EN[22] = {
  lead: 'A function is a machine: one number in, one number out. A composite function joins two machines together. Watch the order, or the machines are wired backwards.',
  summary: [
    'f(x) means “put x into the machine”; f(3) means substitute 3, not f multiplied by 3.',
    'A composite function works from the innermost layer out: fg(x) = f(g(x)), and the order matters.',
    'Inverse function: write y = f(x), solve for x, then relabel x.',
    'f⁻¹ is the inverse notation and is not 1/f; fg is composition, not multiplication.',
    'Domain: two checks — the denominator is not 0, and the expression under a square root is not negative.'
  ],
  blocks: [
    { t: 'prose', title: 'A vending machine is a function', body:
      'Put in 5 yuan and one bottle drops out; put in 10 yuan and two bottles do. One input, one output by a fixed rule — that is a function.\n\nThe notation f(x) means “put x into machine f”. So f(3) is “put 3 in and see what comes out”, not f times 3.\n\nA composite function joins two machines: through the first, then into the second. **The order cannot be reversed** — multiply then add is not the same as add then multiply.\n\nOne sentence: **a function is a rule, not a particular-looking expression.** Two expressions that look different but give the same output for every input are the same function.' },
    { t: 'worked', title: 'Composite functions: fg(3) and gf(3) are not the same', body:
      'Let f(x) = 2x + 1 and g(x) = x². Find fg(3) and gf(3).',
      steps: [
        '① Read the notation first: fg(3) means f(g(3)) — **start with the one nearest the bracket**, that is g first and f second.',
        '② g(3) = 3² = 9.',
        '③ Feed the 9 into f: f(9) = 2 × 9 + 1 = 19. So fg(3) = 19.',
        '④ The other way round, gf(3) = g(f(3)). First f(3) = 2 × 3 + 1 = 7.',
        '⑤ Then g(7) = 7² = 49. So gf(3) = 49.',
        '⑥ Compare: 19 ≠ 49. That proves composite functions cannot in general be swapped, so fg ≠ gf.'
      ],
      answer: 'fg(3) = 19 and gf(3) = 49. Before doing anything, expand the notation into f(g(3)) on your rough paper; that prevents nine out of ten order errors. And note that fg means composition, not f times g.' },
    { t: 'worked', title: 'The inverse function: running the machine backwards', body:
      'f(x) = (3x − 2) / 5. Find f⁻¹(x).',
      steps: [
        '① An inverse function is the machine run backwards: the old input becomes the output and the old output becomes the input. The method is to write y = f(x) and then solve for x.',
        '② Write y = (3x − 2) / 5.',
        '③ Multiply both sides by 5: 5y = 3x − 2.',
        '④ Rearrange: 3x = 5y + 2.',
        '⑤ Divide by 3: x = (5y + 2) / 3.',
        '⑥ Relabel (x is conventionally the input): f⁻¹(x) = (5x + 2) / 3.',
        '⑦ Check: f(4) = (12 − 2) ÷ 5 = 2, and f⁻¹(2) = (10 + 2) ÷ 3 = 4. Out and back returns to 4, so it is right.'
      ],
      answer: 'f⁻¹(x) = (5x + 2)/3. The universal test for an inverse is that f⁻¹(f(x)) must equal x; try any number and you will see at once. When finding an inverse, watch the domain as well — if the original is not one-to-one (f(x) = x², say), the inverse only exists on a restricted domain.' },
    { t: 'table', title: 'Domain: which numbers cannot go in', head: ['Function', 'Values not allowed', 'Reason'], align: ['l', 'l', 'l'],
      rows: [
        ['1/x', 'x = 0', 'dividing by 0 is meaningless'],
        ['√x', 'x < 0', 'a negative number has no real square root'],
        ['1/(x − 3)', 'x = 3', 'the denominator is 0'],
        ['√(x − 2)', 'x < 2', 'the expression under the root is negative'],
        ['√(x − 1)/(x − 4)', 'x < 1 or x = 4', 'both restrictions must be satisfied']
      ] },
    { t: 'callout', variant: 'trap', title: 'f⁻¹ is not 1/f, and fg is not f times g', body:
      'The −1 in f⁻¹(x) is the notation for “inverse function”. It is **not** an index, so f⁻¹(x) ≠ 1/f(x).\n\nFor example, with f(x) = 2x, we get f⁻¹(x) = x/2, whereas 1/f(x) = 1/(2x). They are entirely different: put x = 4 and f⁻¹(4) = 2 while 1/f(4) = 1/8.\n\nJust as easy to get wrong: fg means composition, not multiplication. With f(x) = x + 1 and g(x) = x + 2, fg(x) = f(g(x)) = x + 3, while f × g = (x + 1)(x + 2) = x² + 3x + 2.\n\nOne sentence: **letters written side by side in function notation mean “join the machines”, not “multiply”; and the superscript −1 means “run it backwards”, not “take the reciprocal”.**' },
    { t: 'prose', title: 'One linear and one quadratic equation: four steps', body:
      'Solving a pair made of one linear and one quadratic equation follows fixed steps:\n\n1. Make y the subject of the linear equation (or x, whichever is easier).\n2. Substitute that expression into the quadratic, leaving a quadratic in one unknown.\n3. Solve it; there are usually two values.\n4. Substitute each value back into the linear equation to get its partner.\n\nCounter-example: stopping after finding one x, or finding two values of x but only one y. A quadratic normally gives two pairs, and both must be written for full marks.\n\nOne more: if the pairs are to be drawn, the two solutions are the two intersections of the line with the curve — a quick visual check that the answers are sensible.' }
  ]
};

/* ==================== Chapter 23 ==================== */
window.LESSONS_EN[23] = {
  lead: 'A vector records only which way and how far, never where you started; a transformation records only how the shape moves, never how many times. Fix those two sentences and the chapter holds together.',
  summary: [
    'A vector has direction and length but no position, so it can be translated as a whole.',
    'Addition and subtraction work component by component; scalar multiplication multiplies every component.',
    'Two vectors are parallel exactly when one is a multiple of the other, and cross-multiplying finds an unknown component.',
    'An enlargement is the only transformation that changes length, and areas change by k².',
    'Describing a transformation needs all of: the type, the centre (or mirror line, or vector), and the scale factor or angle.'
  ],
  blocks: [
    { t: 'prose', title: 'A vector has no position, only direction and length', body:
      'From home to school you go 300 m east and 400 m north. That pair (3, 4), in hundreds of metres, is a vector.\n\nThe key sentence: **where you start from does not matter at all.** The same (3, 4) drawn from the origin is that arrow, and drawn from the classroom it is the same arrow merely moved. So a vector may be translated as a whole without changing in the slightest.\n\nA coordinate point is the exact opposite — move it and it is a different point.\n\nA column vector is written with two numbers, one above the other: the top is horizontal (the x direction, positive to the right) and the bottom is vertical (the y direction, positive upwards). Reverse the order and the direction is completely wrong.' },
    { t: 'worked', title: 'Adding, subtracting and scaling vectors', body:
      'Given a = (3, 4) and b = (−1, 2), find a + b and 2a − 3b.',
      steps: [
        '① Addition: add corresponding components. a + b = (3 + (−1), 4 + 2) = (2, 6).',
        '② Scalar multiplication: every component is multiplied, never just one. 2a = (6, 8) and 3b = (−3, 6).',
        '③ Subtraction: subtract corresponding components. 2a − 3b = (6 − (−3), 8 − 6).',
        '④ The horizontal part: 6 − (−3) = 6 + 3 = 9 (two minus signs meeting become a plus, and this is where it most often goes wrong). The vertical part: 8 − 6 = 2.',
        '⑤ So 2a − 3b = (9, 2).',
        '⑥ What it means geometrically: a + b is “go along a, then go along b”, and the combined displacement is (2, 6).'
      ],
      answer: 'a + b = (2, 6) and 2a − 3b = (9, 2). The rule in one sentence: **add and subtract component by component, and multiply every component by a scalar.** You must also be able to write the vector AB as “coordinates of the end minus coordinates of the start”; get that direction wrong and every sign in the question is wrong.' },
    { t: 'worked', title: 'Two parallel vectors: finding the unknown component', body:
      'The vectors (2, 6) and (3, k) are parallel. Find k.',
      steps: [
        '① What parallel means mathematically: one vector is a multiple of the other, so there is some m with (2, 6) = m(3, k).',
        '② Use the horizontal components to fix m: 2 = 3m, so m = 2/3.',
        '③ Substitute into the vertical components: 6 = m k = (2/3)k.',
        '④ Multiply both sides by 3/2: k = 6 × 3/2 = 9.',
        '⑤ Quick method (cross-multiplying): when two vectors are parallel, multiply across the diagonals, 2 × k = 6 × 3, that is 2k = 18, so k = 9. Both methods must agree, which is a free check.',
        '⑥ Verify: (3, 9) = 1.5 × (2, 6), so they really are collinear, and m > 0 means the same direction as well.'
      ],
      answer: 'k = 9. Note that “parallel” does not require the same direction: a negative m gives two vectors pointing opposite ways, which still count as parallel (collinear). So m may be negative — do not rule that out automatically.' },
    { t: 'table', title: 'The four transformations, one at a time', head: ['Transformation', 'Keeps length?', 'Keeps direction?', 'How to describe it'], align: ['l', 'l', 'l', 'l'],
      rows: [
        ['Translation', 'yes', 'yes', 'give the vector (a, b): a right, b up'],
        ['Reflection', 'yes', 'reversed', 'flip in a line, and name that line'],
        ['Rotation', 'yes', 'changed', 'turn θ° about a point, usually clockwise'],
        ['Enlargement', 'no (unless the factor is 1)', 'yes', 'scale by factor k about a centre']
      ] },
    { t: 'callout', variant: 'trap', title: 'An enlargement is not a translation, and areas are squared', body:
      'An enlargement is the only one of the four that **changes lengths**; the other three preserve them.\n\nA frequent error: enlarge a shape by 2 and say “it has just moved to the right”. It has not — it has grown, every side multiplied by 2, with the same direction but a different size.\n\nSecond trap: area. An enlargement of scale factor k multiplies area by k². An enlargement by 3 makes the area 9 times as large, not 3 times; by 2, four times. This is the same reasoning as the similarity ratios in Chapter 11.\n\nThird trap: describing a transformation needs three things — **the type, the centre (or mirror line, or translation vector), and the scale factor or angle.** Leave one out and marks go. “Rotation of 90°” alone is not enough; you must say about which point.\n\nOne sentence: **enlargement changes length: length ratio k, area ratio k².**' },
    { t: 'prose', title: 'Transformations as matrices (extension content)', body:
      'In the extended paper, a transformation can be written as a 2 × 2 matrix, applied by multiplying the matrix on the left of the column vector.\n\nSome that are worth knowing:\n\n- a turn of 90° (anticlockwise, or clockwise as the question defines it): (0, −1; 1, 0);\n- a reflection in the x-axis: (1, 0; 0, −1);\n- a reflection in y = x: (0, 1; 1, 0);\n- an enlargement of factor k about the origin: (k, 0; 0, k).\n\nCounter-example: matrix multiplication is not commutative, so turning then reflecting is in general different from reflecting then turning. Before writing the answer, test one point (say (1, 0)): whether it lands in the right place is obvious at once.' }
  ]
};

/* ==================== Chapter 24 ==================== */
window.LESSONS_EN[24] = {
  lead: '“With replacement” or “without replacement” — one step of difference and every denominator changes. Answer that sentence before you draw a single branch of the tree.',
  summary: [
    'Two rules for a tree diagram: multiply along a path, add across paths; all paths together total 1.',
    'Without replacement the second denominator drops by 1; with replacement it stays the same.',
    'Fill a Venn diagram from the intersection outwards, subtracting it from everything else.',
    'Mutually exclusive governs “or” (add); independent governs “and” (multiply) — never mix them.',
    'P(neither) = 1 − P(at least one).'
  ],
  blocks: [
    { t: 'prose', title: 'Three words decide the whole question: “without replacement”', body:
      'A bag holds 3 red and 2 blue balls, and two are taken in turn. If the first is not put back, the bag holds only 4 balls for the second draw and the denominator has changed. If it is put back, there are still 5.\n\nOne step of difference, every denominator changes, and the answer with it.\n\nA tree diagram draws this as branches: the first layer is the first choice, the second layer the second choice, and each branch carries the probability of that step.\n\nTwo rules are enough: **going along one path to the end, multiply the probabilities; between different paths, add them.**' },
    { t: 'worked', title: 'Without replacement: 3 red, 2 blue, two draws', body:
      'A bag holds 3 red and 2 blue balls, 5 in all. Two are taken in turn, **without replacement**. Find ① both red; ② one red and one blue.',
      steps: [
        '① First layer: taking the first ball, P(red) = 3/5 and P(blue) = 2/5, with the total 5 on the bottom.',
        '② The second layer changes its denominator according to what has already gone. If the first was red, 2 red and 2 blue remain, 4 balls: P(second red) = 2/4 and P(second blue) = 2/4.',
        '③ If the first was blue, 3 red and 1 blue remain: P(second red) = 3/4 and P(second blue) = 1/4.',
        '④ Both red: only the path “red → red”, so multiply: 3/5 × 2/4 = 6/20 = 3/10.',
        '⑤ One red and one blue has two paths: “red → blue” = 3/5 × 2/4 = 6/20, and “blue → red” = 2/5 × 3/4 = 6/20.',
        '⑥ Add the two paths: 6/20 + 6/20 = 12/20 = 3/5.',
        '⑦ Check the total: 6/20 + 6/20 + 6/20 + 2/20 (both blue) = 20/20 = 1. Every path together makes exactly 1, so none has been missed.'
      ],
      answer: 'Both red 3/10; one of each 3/5. **Multiply along a path, add across paths** — those eight words are the whole of the tree diagram. Note that “one red and one blue” ignores the order, so both paths must be counted and added.' },
    { t: 'table', title: 'With and without replacement: five differences', head: ['', 'With replacement', 'Without replacement'], align: ['l', 'l', 'l'],
      rows: [
        ['Denominator on the second draw', 'unchanged (still 5)', 'one less (becomes 4)'],
        ['Are the two draws independent?', 'independent', 'not independent'],
        ['Probability both are red', '3/5 × 3/5 = 9/25', '3/5 × 2/4 = 3/10'],
        ['Keywords in the question', 'replace, with replacement', 'without replacement'],
        ['Denominators on the second layer', 'the same on every branch', 'different according to the first outcome']
      ] },
    { t: 'worked', title: 'Venn diagram: fill the intersection first, then find probabilities', body:
      'Among 40 people, 25 can swim and 18 can ride a bicycle, and 10 can do both. Draw a Venn diagram and find the probability of ① at least one skill; ② neither.',
      steps: [
        '① Fill the intersection first: 10 can do both, written in the overlap of the two circles. This is always the first move.',
        '② Swim only = 25 − 10 = 15. The intersection must be subtracted, or those 10 people are counted twice.',
        '③ Cycle only = 18 − 10 = 8.',
        '④ At least one (the union) = 15 + 10 + 8 = 33. The formula gives the same: 25 + 18 − 10 = 33.',
        '⑤ Neither (the complement) = 40 − 33 = 7, written outside both circles.',
        '⑥ Check: 15 + 10 + 8 + 7 = 40, which agrees with the total.',
        '⑦ As probabilities: P(at least one) = 33/40 = 0.825 and P(neither) = 7/40 = 0.175, and the two add to 1.'
      ],
      answer: 'At least one 33/40, neither 7/40. The iron rule of a Venn diagram: **start at the intersection**, and subtract it from every other number. Do it in the wrong order and the errors cascade through the whole diagram.' },
    { t: 'callout', variant: 'trap', title: 'Mutually exclusive is not independent — the two words are far apart', body:
      '**Mutually exclusive**: the two events cannot both happen (one die showing 2 and showing 3). Then P(A or B) = P(A) + P(B), but P(A and B) = 0.\n\n**Independent**: one happening does not change the probability of the other (two throws of a die). Then P(A and B) = P(A) × P(B).\n\nThe commonest error is to treat “mutually exclusive” as “independent” and apply the multiplication rule to the “and” of exclusive events. Exclusive events are in fact the least independent there are — if one happens, the other certainly does not.\n\nSecond error: using the independent formula when there is no replacement. Drawing both red from 3 red and 2 blue without replacement is 3/5 × 2/4 = 3/10, not (3/5)² = 9/25.\n\nOne sentence: **exclusive governs “or”, independent governs “and”; replacement gives independence, no replacement does not.**' }
  ]
};
