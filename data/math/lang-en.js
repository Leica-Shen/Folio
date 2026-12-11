/* ============================================================
   math/lang-en.js — 数学学科的英文内容层
   ------------------------------------------------------------
   结构与会计同一套：i18n.js 切到 EN 时就地换进数据对象。
   这里给：术语分类、6 个板块的一句话、24 章的引子与学习目标。
   公式与考点的英文随后补齐（缺的由 i18n.js 用英文占位顶上，
   不会漏中文）。
   ============================================================ */
window.I18N_EN = {

  cats: {
    '数': 'Number', '代数': 'Algebra', '几何': 'Geometry', '测量': 'Measurement',
    '三角': 'Trigonometry', '统计': 'Statistics', '概率': 'Probability',
    '图象': 'Graphs', '向量': 'Vectors'
  },

  sections: {
    1: 'How numbers are classified, how algebra says things briefly, how angles behave, how data gets its first shape.',
    2: 'Fractions and standard form, solving and rearranging, perimeter and area, and a first taste of probability.',
    3: 'Sequences and sets, straight lines and quadratics, Pythagoras and similarity, averages and spread.',
    4: 'Measurement and accuracy, inequalities, scale drawings, bearings and trigonometry, scatter diagrams.',
    5: 'Money, curved graphs, symmetry, and histograms that do not lie.',
    6: 'Ratio and rate, functions, vectors and transformations, and probability with trees and Venn diagrams.'
  },

  chapters: {
    1: { hook: 'Numbers are not one long line. They come in families — integers, fractions, primes, squares. Name the family and the method picks itself.',
      objectives: ['Tell rational from irrational, prime from composite', 'Work confidently with negatives, fractions and decimals', 'Use prime factorisation for HCF and LCM', 'Estimate and judge whether an answer is reasonable'] },
    2: { hook: 'Algebra is a sentence squeezed into one line of symbols. If it reads like nonsense, nobody has told you what it is saying.',
      objectives: ['Translate words into algebraic expressions', 'Collect like terms and remove brackets', 'Substitute values and evaluate', 'Write simple formulas of your own'] },
    3: { hook: 'Every geometry question begins with “what do I know”. There are only a few angle facts; spotting which one applies is half the marks.',
      objectives: ['Use complementary, supplementary and vertically opposite angles', 'Work with angles on parallel lines', 'Find interior angles of polygons', 'Recognise symmetry in shapes'] },
    4: { hook: 'A badly drawn chart misleads more than no chart at all. Learn to read one before you learn to draw one.',
      objectives: ['Distinguish data types and sampling methods', 'Read and draw bar charts, pie charts and line graphs', 'Spot misleading statistical diagrams', 'Build frequency tables'] },

    5: { hook: 'A fraction is not “what you write when it will not divide”. It is the most exact way to write a number.',
      objectives: ['Add, subtract, multiply and divide fractions', 'Convert between fractions, decimals and percentages', 'Write very large and very small numbers in standard form', 'Multiply and divide in standard form'] },
    6: { hook: 'Solving an equation is not a spell called “change the side, change the sign”. It is doing the same thing to both sides.',
      objectives: ['Solve linear equations', 'Solve equations with brackets and fractions', 'Change the subject of a formula', 'Set up and solve word problems'] },
    7: { hook: 'You only need three formulas: rectangle, triangle, circle. Every other shape is cut, added or subtracted out of them.',
      objectives: ['Find perimeter and area of polygons and circles', 'Use cutting and completing for compound shapes', 'Find volume and surface area of prisms and cylinders', 'Work with arc length and sector area'] },
    8: { hook: 'Probability writes “maybe” as a number between 0 and 1. If you cannot write it, you have not counted the possibilities.',
      objectives: ['Express probability on a 0–1 scale', 'Calculate probabilities of equally likely outcomes', 'Use mutually exclusive and complementary events', 'Find expected frequencies'] },

    9: { hook: 'A sequence can follow several rules. Check differences, then ratios, then squares — three moves catch most of them.',
      objectives: ['Find the next term and the nth term', 'Recognise arithmetic and geometric sequences', 'Use set notation', 'Draw Venn diagrams and find intersections and unions'] },
    10: { hook: 'Lines are about gradient and intercept; quadratics about the shape and where it crosses. Draw first, solve second.',
      objectives: ['Find gradient, equation and intersection of lines', 'Solve quadratic equations by factorising, completing the square and formula', 'Sketch parabolas and read off the vertex', 'Solve simultaneous equations graphically'] },
    11: { hook: 'Pythagoras works inside one triangle; similarity works between two. Exam questions often use both in a row.',
      objectives: ['Use Pythagoras’ theorem to find a side', 'Identify similar shapes and their ratio', 'Use area and volume ratios', 'Solve real problems involving similarity'] },
    12: { hook: 'The mean tells you roughly what; the range and standard deviation tell you how spread out. Mean alone can be fooled twice.',
      objectives: ['Calculate mean, median and mode', 'Find the mean from a frequency table', 'Calculate range, interquartile range and standard deviation', 'Compare two sets of data'] },

    13: { hook: 'Half the marks in measurement hang on units: cm² to m² is a factor of 10000, not 100.',
      objectives: ['Convert units of length, area and volume', 'Round to a required degree of accuracy', 'Calculate absolute and relative error', 'Work with significant figures and bounds'] },
    14: { hook: 'Inequalities differ from equations in one place: multiply or divide by a negative and the sign flips.',
      objectives: ['Solve simultaneous linear equations', 'Solve linear inequalities and show them on a number line', 'Solve equations with fractions and check for extraneous roots', 'Model real situations with inequalities'] },
    15: { hook: 'Nine out of ten trigonometry questions can be located in one sentence: which sides or angles do I know, and which do I want.',
      objectives: ['Use a scale to convert to real distances', 'Read and write three-figure bearings', 'Use sine, cosine and tangent for sides and angles', 'Use the sine and cosine rules'] },
    16: { hook: 'Correlation is not causation. A neat trend line may just be two things rising together.',
      objectives: ['Plot scatter diagrams and describe correlation', 'Recognise positive, negative and no correlation', 'Draw and interpret a line of best fit', 'Distinguish correlation from causation'] },

    17: { hook: 'Interest, discount, exchange rate and tax are one move: work out the change, then the new amount.',
      objectives: ['Calculate simple and compound interest', 'Handle discounts, mark-ups and taxes', 'Convert between currencies', 'Read a payslip and a bill'] },
    18: { hook: 'Quadratics, cubics, reciprocals and exponentials each have a temper. Recognising the shape beats recalling the formula.',
      objectives: ['Draw and recognise quadratic curves', 'Draw reciprocal and exponential graphs', 'Find intercepts with the axes', 'Solve equations and inequalities graphically'] },
    19: { hook: 'There are two kinds of symmetry: line (fold and match) and rotational (turn and match). Most errors come from mixing them up.',
      objectives: ['Count lines of symmetry', 'Find the order of rotational symmetry', 'Draw reflections and rotations', 'Recognise symmetry properties of plane shapes'] },
    20: { hook: 'When class widths differ, the height of a bar is frequency density, not frequency. This is the classic lost mark.',
      objectives: ['Draw histograms from frequency tables', 'Use frequency density for unequal class widths', 'Draw a cumulative frequency curve and find the median', 'Read quartiles from a graph'] },

    21: { hook: 'A ratio is parts, a rate is per unit, a proportion is both changing together. Separate the three words and word problems stop spinning.',
      objectives: ['Simplify ratios and divide in a given ratio', 'Calculate rates such as speed, density and unit price', 'Recognise direct and inverse proportion', 'Solve problems using proportion'] },
    22: { hook: 'A function is a machine: put a number in, get a number out. A composite function wires two machines together — mind the order.',
      objectives: ['Understand function notation and domain', 'Find composite and inverse functions', 'Rearrange formulas with roots and fractions', 'Solve simultaneous equations with a quadratic'] },
    23: { hook: 'A vector says which way and how far, never where from. A transformation says how to move, never how often.',
      objectives: ['Represent and combine vectors as column vectors', 'Test whether vectors are parallel or collinear', 'Perform translations, rotations, reflections and enlargements', 'Write transformations as matrices'] },
    24: { hook: 'With or without replacement changes every denominator. Ask that question before you draw the tree.',
      objectives: ['Use tree diagrams for combined events', 'Distinguish with and without replacement', 'Use Venn diagrams for probability', 'Test whether events are independent'] }
  },

  /* ---------- 公式速查（按组序 + 条目序对齐） ---------- */
  formulas: [
    { group: 'Algebraic identities', items: [
      { name: 'Perfect square (sum)', note: 'The middle term is 2ab, not ab — the classic slip.' },
      { name: 'Perfect square (difference)', note: 'The middle term is negative; keep the sign.' },
      { name: 'Difference of two squares', note: 'Only when both terms are squares and the sign between them is minus.' },
      { name: 'Index laws', note: 'Add powers only for the same base; (aᵐ)ⁿ multiplies the powers.' },
      { name: 'Factorising a trinomial', note: 'Find two numbers that add to the middle coefficient and multiply to the constant.' }
    ] },
    { group: 'Quadratics and the discriminant', items: [
      { name: 'Quadratic formula', note: 'Write it as ax² + bx + c = 0 first; the ± gives two roots.' },
      { name: 'Discriminant', note: 'Δ > 0 two roots, Δ = 0 one repeated root, Δ < 0 no real roots.' },
      { name: 'Completing the square', note: 'You always add the square of half the coefficient of x.' },
      { name: 'Sum and product of roots', note: 'Faster than solving when one root is known.' },
      { name: 'Vertex form', note: 'The vertex is (h, k); read the sign inside the bracket the other way.' }
    ] },
    { group: 'Sequences', items: [
      { name: 'nth term, arithmetic', note: 'a is the first term, d the common difference; n = 1 must give a.' },
      { name: 'Sum of an arithmetic series', note: 'Average of first and last, times the number of terms.' },
      { name: 'nth term, geometric', note: 'The common ratio is “next ÷ previous”, not the difference.' },
      { name: 'Second differences', note: 'Constant first difference means linear; constant second difference means quadratic.' }
    ] },
    { group: 'Ratio, percentage and interest', items: [
      { name: 'Percentage change', note: 'The denominator is always the original amount.' },
      { name: 'Multipliers', note: 'Two successive changes multiply; you never add the percentages.' },
      { name: 'Dividing in a ratio', note: 'For 3 : 5 the number of parts is 8, not 2.' },
      { name: 'Direct and inverse proportion', note: 'Direct: the quotient is constant. Inverse: the product is constant.' },
      { name: 'Simple and compound interest', note: 'Compound interest multiplies the balance each year; simple interest always uses the principal.' }
    ] },
    { group: 'Perimeter, area and volume', items: [
      { name: 'Rectangle', note: 'Perimeter is two lengths plus two widths.' },
      { name: 'Triangle area', note: 'The height must be perpendicular to the base.' },
      { name: 'Parallelogram', note: 'Base times perpendicular height, not base times slant side.' },
      { name: 'Trapezium', note: 'a and b are the parallel sides; h is the distance between them.' },
      { name: 'Prism and cylinder volume', note: 'Volume = cross-sectional area × length.' },
      { name: 'Cylinder surface area', note: 'For an open container count only one circle.' }
    ] },
    { group: 'Circle and sector', items: [
      { name: 'Circumference', note: 'Given the diameter, use πd directly.' },
      { name: 'Area of a circle', note: 'Square the radius only, not π.' },
      { name: 'Arc length', note: 'θ is the angle at the centre, in degrees.' },
      { name: 'Sector area', note: 'Differs from arc length by a factor of r.' },
      { name: 'Perimeter of a sector', note: 'Arc plus two radii — forgetting the radii is the usual lost mark.' }
    ] },
    { group: 'Pythagoras and trigonometric ratios', items: [
      { name: 'Pythagoras’ theorem', note: 'c must be the hypotenuse; subtract before square-rooting for a shorter side.' },
      { name: 'Sine', note: 'The opposite side faces the angle θ.' },
      { name: 'Cosine', note: 'The adjacent side touches θ and is not the hypotenuse.' },
      { name: 'Tangent', note: 'Uses no hypotenuse, so it is first choice when both shorter sides are known.' },
      { name: 'Identities', note: 'Useful for simplifying; 0580 only asks you to recognise them.' }
    ] },
    { group: 'Sine and cosine rules', items: [
      { name: 'Sine rule', note: 'Needs a matched side-and-opposite-angle pair.' },
      { name: 'Cosine rule (side)', note: 'A is the angle opposite side a; the minus sign matters.' },
      { name: 'Cosine rule (angle)', note: 'Use this rearranged form rather than moving terms around.' },
      { name: 'Area of any triangle', note: 'C is the angle between sides a and b.' }
    ] },
    { group: 'Coordinates and straight lines', items: [
      { name: 'Gradient', note: 'Keep the order of subtraction the same top and bottom.' },
      { name: 'Equation of a line', note: 'm is the gradient, c the y-intercept.' },
      { name: 'Point–gradient form', note: 'Best when you have one point and the gradient.' },
      { name: 'Parallel and perpendicular', note: 'Perpendicular gradients are negative reciprocals, not negatives.' },
      { name: 'Midpoint and distance', note: 'Midpoint averages; distance is Pythagoras in disguise.' }
    ] },
    { group: 'Statistics', items: [
      { name: 'Mean from a frequency table', note: 'x is the class midpoint; divide by the total frequency, not the number of classes.' },
      { name: 'Position of the median', note: 'Sort first; with an even count take the mean of the middle two.' },
      { name: 'Interquartile range', note: 'Measures the spread of the middle 50%.' },
      { name: 'Standard deviation', note: 'Average the squared deviations first, then take the root.' },
      { name: 'Frequency density', note: 'Height of a histogram bar; multiply back by class width to get frequency.' }
    ] },
    { group: 'Probability', items: [
      { name: 'Equally likely outcomes', note: 'Count the whole sample space before dividing.' },
      { name: 'Complement', note: 'Fastest route for “at least one”.' },
      { name: 'Mutually exclusive events', note: 'Only true when the events cannot overlap.' },
      { name: 'Independent events', note: 'Multiply along a branch, add across branches.' },
      { name: 'Expected frequency', note: 'Give a whole number and say it is approximate.' }
    ] },
    { group: 'Vectors and transformations', items: [
      { name: 'Vector addition and scalars', note: 'A scalar multiplies every component.' },
      { name: 'Magnitude of a vector', note: 'Pythagoras again; the result is never negative.' },
      { name: 'Translation', note: 'Add the translation vector to every point.' },
      { name: 'Enlargement', note: 'A negative scale factor puts the image on the other side of the centre.' },
      { name: 'Rotation matrices', note: 'Matrix times vector is row by column; order matters.' }
    ] }
  ]
};
