/* ============================================================
   math/lang-en-b.js — 0580 exam-point English layer (60 entries)
   ------------------------------------------------------------
   Extends the English content layer in lang-en.js. i18n.js swaps
   these in place when the site switches to EN; ids match
   exampoints.js one for one (me-<chapter>-<index>).
   body: what is tested, how it is asked, how many marks.
   trap: the mark most often lost, and why.
   ============================================================ */
window.I18N_EN = window.I18N_EN || {};
window.I18N_EN.eps = {

  /* ---------- Ch1 ---------- */
  'me-01-1': {
    title: 'Index form for prime factors',
    body: 'You are asked to write something like 360 as 2³ × 3² × 5. That is normally 2 marks: one for a correct factor tree or ladder, one for collecting the repeated factors into indices. Almost every part (b) that follows feeds off this answer, so get the indices right even if you are only asked to “write as a product of primes”.',
    trap: 'Stopping at 2 × 2 × 2 × 3 × 3 × 5 and never collecting the repeats — the factorisation is right, the index mark is gone. The other slip is writing 360 = 2³ + 3² + 5, using plus signs between the powers.'
  },
  'me-01-2': {
    title: 'HCF and LCM by prime factorisation',
    body: 'Factorise both numbers, then take the LOWEST power of each shared prime for the HCF and the HIGHEST power of every prime that appears for the LCM. Paper 1 asks this as a two-mark fill-in; Paper 2 usually buries it in a “happens at the same time again” question worth 3 marks, where the LCM is the answer and the HCF is the distractor.',
    trap: 'Taking the high powers for the HCF and the low powers for the LCM — the two definitions swapped. Sanity check before you move on: the HCF must divide both numbers, the LCM must be at least as big as the larger one.'
  },
  'me-01-3': {
    title: 'Mixed operations with negatives and fractions',
    body: 'One long expression with brackets, negative numbers, fractions and a power, usually 3 marks. The marks are for the working, not the answer, so every intermediate line has to be on the page — a bare correct answer is capped at 1 mark.',
    trap: 'Reading (−2)² as −2² and getting −4. A minus sign inside the bracket is part of what gets squared; without brackets the minus waits until after. Second slip: 3 ÷ ½ written as 1.5 instead of 6 — dividing by a half makes the number bigger.'
  },

  /* ---------- Ch2 ---------- */
  'me-02-1': {
    title: 'Collecting like terms and removing brackets',
    body: 'A short simplify question, 1–2 marks. Two rules carry the whole thing: a minus in front of a bracket changes the sign of every term inside, and only terms with exactly the same letter part can be added together — 3x and 3x² never combine.',
    trap: 'Expanding 5 − 2(x + 3) as 5 − 2x + 6, because the −2 was only multiplied by the first term. The −2 multiplies both. Second slip: x + x written as x² instead of 2x.'
  },
  'me-02-2': {
    title: 'Substitution, including negative values',
    body: 'Given a and b, find the value of something like 3a² − 2ab. Two marks: one for a correct substitution, one for the value. Write the substituted line out — it is a separately awarded mark, and it is also how you catch your own sign errors.',
    trap: 'Putting a = −3 straight into a² and working −3² = −9. The bracket is what makes it (−3)² = 9. Same story with ab: with a = −3, b = −2 the product is +6, not −6.'
  },
  'me-02-3': {
    title: 'Turning words into algebra',
    body: 'Phrases such as “5 less than 3 times n” or “three consecutive even numbers”, 2 marks each. This is a reading question rather than an arithmetic one, and it reappears as the setting-up step inside later geometry and sequence questions, where losing it costs the marks after it too.',
    trap: 'Writing “5 less than 3n” as 5 − 3n. The order matters: you start from 3n and take 5 away, so it is 3n − 5. Also “3 times the sum of n and 4” is 3(n + 4), not 3n + 4.'
  },

  /* ---------- Ch3 ---------- */
  'me-03-1': {
    title: 'Angles on parallel lines',
    body: 'Two parallel lines with a transversal, one angle given, two or three others to find, 2–3 marks. Every angle needs its value AND its reason (alternate, corresponding, co-interior). The number and the reason are marked separately, so one without the other halves the score.',
    trap: 'Treating co-interior (allied) angles as equal when they add to 180°. Second slip: writing only “72°” with no reason and losing the reason mark on each line. Keep the reasons to the three words the mark scheme uses, not a paragraph.'
  },
  'me-03-2': {
    title: 'Interior angles of polygons',
    body: 'Sum of interior angles = (n − 2) × 180°, exterior angles add to 360°, and one exterior angle of a regular n-gon is 360°/n. Paper 1 usually asks for the number of sides, worth 2 marks, or for one interior angle of a named regular polygon.',
    trap: 'Finding n from the interior angle sum with “sum ÷ 180” and forgetting to add the 2 back. The other classic: quoting 360° as the interior angle sum, which is the exterior sum.'
  },
  'me-03-3': {
    title: 'Angle facts in triangles and quadrilaterals',
    body: 'Base angles of an isosceles triangle are equal, an exterior angle equals the sum of the two opposite interior angles, and the angles of a quadrilateral add to 360°. Typically a 3-mark “find x” question built from two or three of these facts stacked on top of each other.',
    trap: 'Using the wrong pair in an isosceles triangle — treating the apex angle as a base angle, so the equal angles are put in the wrong corners and everything after that is wrong. Mark the equal angles on the diagram first.'
  },

  /* ---------- Ch4 ---------- */
  'me-04-1': {
    title: 'Classifying data',
    body: 'Decide whether data is qualitative or quantitative, then discrete or continuous, 1–2 marks as a multiple choice or a fill-in. The classification is not the end of the question: the next part asks which chart or average is appropriate, so a wrong label here pulls the later marks down with it.',
    trap: 'Calling shoe size continuous because it is a number. It takes only whole values, so it is discrete. Continuous means it could be measured to any number of decimal places, like height or time.'
  },
  'me-04-2': {
    title: 'Converting between pie charts and bar charts',
    body: 'Given the angle of a sector, find the number of people; or given a frequency table, find the angle. Three marks: first find what one degree (or one part) is worth, then scale to the sector or the category you want. Always go through the total.',
    trap: 'Multiplying the angle by the total number of people without dividing by 360° first. Angles and frequencies are linked by the fraction of the whole, so the angle ÷ 360 is the fraction you actually need.'
  },
  'me-04-3': {
    title: 'Spotting misleading statistical diagrams',
    body: 'Two diagrams side by side, “which is more reliable, and why”, 2 marks. The mark scheme is a fixed list: does the vertical axis start at zero, are the intervals equally spaced, is the sample large enough and representative. Name the specific fault, not the general feeling.',
    trap: 'Answering “this one looks exaggerated” without naming a mechanism. Say “the vertical axis starts at 40, not 0, so the difference looks three times bigger than it is” — that sentence is the mark.'
  },

  /* ---------- Ch5 ---------- */
  'me-05-1': {
    title: 'Four rules with fractions',
    body: 'Two or three fractions combined, 2–3 marks, answer in its simplest form. Marks are split into method and answer, so a correct answer with no working still does not collect full marks — show the common denominator or the cancelled factor.',
    trap: 'Adding numerators and denominators straight across, 1/2 + 1/3 = 2/5. You need a common denominator first. And in a multiplication with mixed numbers, both have to be changed to improper fractions before you multiply.'
  },
  'me-05-2': {
    title: 'Standard form, including multiplication and division',
    body: 'Write 0.00042 as 4.2 × 10⁻⁴, or evaluate (3 × 10⁵) × (4 × 10⁻²), 2 marks. The one rule that decides everything: the number in front must be between 1 and 10, so exactly one non-zero digit before the point.',
    trap: 'Writing 42 × 10⁻⁵ — arithmetically the same value, but not standard form, so no mark. In multiplication, add the indices; watch that 5 + (−2) is 3, not 7.'
  },
  'me-05-3': {
    title: 'Fractions, decimals, percentages and recurring decimals',
    body: 'Turn a recurring decimal into a fraction in its simplest form, 2 marks, or use a percentage multiplier inside a word problem. This is the kind of basic conversion that later parts of the question quietly depend on, so it has to be automatic.',
    trap: 'Converting 0.4̇5̇ by writing 45/100. A recurring decimal needs the “let x = …, multiply by 100, subtract” method; 45/100 gives the terminating decimal. With percentages, a 20% rise multiplies by 1.2, not by adding 0.2 to the answer.'
  },

  /* ---------- Ch6 ---------- */
  'me-06-1': {
    title: 'Solving linear equations with brackets and fractions',
    body: 'A 3-mark equation: the marks run roughly one for clearing fractions or brackets, one for collecting the terms, one for the solution. The answer must be written as x = a number, not a number on its own line.',
    trap: 'Multiplying through by the denominator but missing the term that had no fraction. Every single term gets multiplied, including the plain number on the other side. Second slip: moving a term across without changing its sign.'
  },
  'me-06-2': {
    title: 'Changing the subject of a formula',
    body: 'Make a the subject of v² = u² + 2as, 3 marks. These appear in the maths paper dressed in a physics context, and the marks go to how completely the target letter is isolated — it must not be left inside a bracket, a fraction or a root.',
    trap: 'Submitting with the target letter still in the denominator or under the square root. Finish the job. And when you take a square root to undo a square, decide whether the negative root is meaningful in the context rather than dropping it silently.'
  },
  'me-06-3': {
    title: 'Setting up and solving word problems',
    body: 'Define the unknown, form an equation, solve it, answer in a sentence, 4 marks: one for the definition, one for the equation, one for the solution, one for the answer with units. The first and last marks are the cheap ones and the ones most often thrown away.',
    trap: 'Going straight into an equation with no “let x be …” line, which forfeits the setting-up mark even when the algebra is perfect. Then finishing with a bare number and no statement, losing the fourth mark as well.'
  },

  /* ---------- Ch7 ---------- */
  'me-07-1': {
    title: 'Area of compound shapes',
    body: 'An L-shape, or a rectangle with a semicircle on one end, 3 marks. Split it into rectangles and triangles, or take a large rectangle and subtract the empty parts. Show the split on the diagram — the mark scheme rewards a visible, correct decomposition.',
    trap: 'Multiplying every side length together, which is only right for a rectangle. With the semicircle, forgetting the ½, or using the full diameter as the radius — halve the diameter first, then substitute.'
  },
  'me-07-2': {
    title: 'Volume of prisms and cylinders',
    body: 'Volume = cross-sectional area × length. Given the diameter and height of a cylinder, find the volume, 2–3 marks, with the answer left in terms of π or taken as 3.14 as instructed. State the units every time.',
    trap: 'Substituting the diameter into πr² as if it were the radius — the answer comes out four times too big. And writing cm² for a volume: three lengths multiplied gives cm³.'
  },
  'me-07-3': {
    title: 'Arc length and sector area',
    body: 'Arc length = θ/360 × 2πr and sector area = θ/360 × πr², 2 marks each, with θ the angle at the centre. The perimeter of a sector is a separate question worth its own mark: arc plus the two straight radii.',
    trap: 'Swapping the two formulas — using πr² for the arc or 2πr for the area. They differ by a factor of r, so the units tell you which one you want. And answering the perimeter with the arc alone, forgetting the 2r.'
  },

  /* ---------- Ch8 ---------- */
  'me-08-1': {
    title: 'Probability of equally likely outcomes',
    body: 'Bags of counters, spinners and dice, 1–2 marks. Count the outcomes you want over the total outcomes, then give the answer as a fraction, decimal or percentage — and it must lie between 0 and 1. A probability outside that range is a signal you have divided the wrong way round.',
    trap: 'Leaving 4/6 instead of 2/3, which can cost the accuracy mark. The counting slip is more expensive: “greater than 4” on a die is 5 and 6, two outcomes — while “at least 4” is 4, 5 and 6, three. Read the wording twice.'
  },
  'me-08-2': {
    title: 'Mutually exclusive and complementary events',
    body: 'P(A or B) = P(A) + P(B) when the events cannot both happen, and P(not A) = 1 − P(A). Two marks, often combined into a “at least one” question where the complement is far quicker than adding cases.',
    trap: 'Adding probabilities of events that can overlap, so the intersection is counted twice. Check for overlap before adding. In a “at least one” question, the complement route is 1 − P(none), not 1 − P(each separately).'
  },
  'me-08-3': {
    title: 'Expected frequency',
    body: 'Probability × number of trials, 2 marks. “A die is thrown 200 times, how many sixes do you expect?” The answer should be a whole number of times, and it should be described as expected or approximate, because nothing is guaranteed in a real experiment.',
    trap: 'Writing 33.33 times and stopping. You cannot have a third of a throw — round it to a whole number and add “approximately”, which is often where the second mark sits.'
  },

  /* ---------- Ch9 ---------- */
  'me-09-1': {
    title: 'Finding the nth term',
    body: 'Four terms given, find the nth term, 2–3 marks. For a linear sequence the coefficient of n is the common difference d, then substitute n = 1 to work out the constant that has to be added or subtracted. Check your formula against the second term as well.',
    trap: 'Writing 4n + 3 when the sequence actually needs 4n − 1, because the first term was never substituted back in. Never skip the check: put n = 1 in and see whether you get the first term of the sequence.'
  },
  'me-09-2': {
    title: 'Arithmetic versus geometric sequences',
    body: 'Given a list, name the type and write the next term, 1–2 marks. Test the difference first; if the differences are not constant, test the ratio by dividing each term by the one before. A pattern that grows quickly is usually multiplying.',
    trap: 'Calling 2, 4, 8, 16 arithmetic because the numbers are increasing. Increasing is not the test — constant difference is. Here the differences are 2, 4, 8 and the ratio is 2, so it is geometric.'
  },
  'me-09-3': {
    title: 'Filling in Venn diagrams and set operations',
    body: 'Given the number who do both, find the total, or find n(A ∩ B) and n(A ∪ B), 3 marks. Fill in this order: the intersection first, then the “only A” and “only B” regions by subtraction, then anything outside both circles. The total is the last thing you use.',
    trap: 'Putting “can swim” straight into the swim circle when the figure given was “can swim only”, so the people who can do both get counted twice and the total comes out too high. Label the four regions before writing any number in.'
  },

  /* ---------- Ch10 ---------- */
  'me-10-1': {
    title: 'Equation of a straight line through two points',
    body: 'Find y = mx + c from two points, 3 marks: one for the gradient, one for substituting a point to find c, one for the finished equation in the required form. Keep the working visible so the three marks can be found separately.',
    trap: 'Computing the gradient as Δx/Δy — upside down, so every later mark falls with it. The other slip is stopping at y = 3x and dropping the intercept; a line through (0, 5) needs the + 5.'
  },
  'me-10-2': {
    title: 'Solving quadratic equations',
    body: 'Factorise or use the formula, 3 marks. By factorising, write (x − a)(x − b) = 0 and then state both solutions; by formula, identify a, b and c from ax² + bx + c = 0 and substitute carefully. Two solutions are expected unless the question says otherwise.',
    trap: 'Giving only one solution. A quadratic normally has two, and the second one carries a mark. Also, after factorising, do not add the numbers together — each bracket is set to zero separately, so x = a and x = b.'
  },
  'me-10-3': {
    title: 'Vertex and axis of symmetry of a parabola',
    body: 'Complete the square to find the vertex of y = x² − 6x + 5, 3 marks. The axis of symmetry is x = −b/2a, and the vertex y-value comes from substituting that x back in. Sketching the curve makes the answer hard to get wrong.',
    trap: 'Reading the vertex of y = (x − 3)² − 4 as (−3, −4). The sign inside the bracket flips when you read it off: (x − 3) means x = +3. The number outside keeps its own sign.'
  },

  /* ---------- Ch11 ---------- */
  'me-11-1': {
    title: 'Pythagoras’ theorem',
    body: 'A right-angled triangle with two sides given, find the third, 2 marks. Add the squares to find the hypotenuse; subtract the squares and then take the root to find a shorter side. Say which side you are finding before you start.',
    trap: 'Adding the squares when a shorter side is wanted, which produces an answer longer than the hypotenuse — a result that is impossible, so check it against the diagram. The other slip is forgetting the square root at the end.'
  },
  'me-11-2': {
    title: 'Length, area and volume ratios in similar shapes',
    body: 'Similarity ratio k, area ratio k², volume ratio k³, 3 marks. Typically the area is given and a length is wanted, or the volume is given and a surface area is wanted. Decide which ratio you are in before touching the numbers, and write the ratio you used.',
    trap: 'Using the area ratio as if it were the length ratio, forgetting to take the square root. Two shapes with areas in the ratio 25 : 49 have lengths in the ratio 5 : 7, not 25 : 49.'
  },
  'me-11-3': {
    title: 'Proving triangles similar',
    body: 'Name the reason — AA, SAS or SSS — 2 marks. The mark for the reason is separate from any length you go on to calculate. Match corresponding vertices first, then quote the condition you have actually established.',
    trap: 'Writing “because they look the same”, which earns nothing. The other slip is pairing the wrong sides, so the ratio is written upside down and every derived length is wrong — label corresponding vertices in the same order, ABC and DEF.'
  },

  /* ---------- Ch12 ---------- */
  'me-12-1': {
    title: 'Mean from a frequency table',
    body: 'Use mean = Σfx / Σf, 3 marks. When the table gives classes rather than single values, take the midpoint of each class as x — that is the value the mark scheme expects — then multiply by the frequency and total the column.',
    trap: 'Multiplying by the upper class limit instead of the midpoint, which pushes the mean too high. The other slip: dividing by the number of rows instead of the total frequency, which is often a very different number.'
  },
  'me-12-2': {
    title: 'Median and quartiles',
    body: 'Sort the data first, then find the median, 2 marks; with an even number of values take the mean of the two middle ones. Quartiles split the ordered list into four, and the interquartile range is UQ − LQ.',
    trap: 'Taking the middle value of the unsorted list, which is meaningless. With an even count, picking just the left-hand middle value instead of averaging the middle pair is the second common loss.'
  },
  'me-12-3': {
    title: 'Comparing two distributions',
    body: 'Two sets of data, “which is more consistent”, 3 marks. The answer needs two ingredients: a comparison of an average (mean or median) AND a comparison of spread (interquartile range or standard deviation). Then one sentence saying what that means in context.',
    trap: 'Comparing the means only and concluding from them. With no comment on spread you can reach half marks at best. Always write both sentences: “on average A is higher, and A is more spread out because its interquartile range is larger”.'
  },

  /* ---------- Ch13 ---------- */
  'me-13-1': {
    title: 'Significant figures and rounding',
    body: 'Write 0.03056 to 3 significant figures, 1 mark. Short questions like this are worth one mark and are lost more often than the long ones. Significant figures start at the first non-zero digit, wherever it sits in the number.',
    trap: 'Counting the leading zeros after the decimal point as significant, which shifts every digit one place. And do not round twice: round once, from the original value, or the answer can drift by one in the last place.'
  },
  'me-13-2': {
    title: 'Upper and lower bounds',
    body: 'A length and a width given to a stated accuracy, find the maximum and minimum area, 4 marks. For a maximum you multiply the two upper bounds. For a minimum you have to pick bounds according to the operation — for division and subtraction that means one upper and one lower.',
    trap: 'Taking both lower bounds for the minimum. That works for area by multiplication, but for a minimum of a ÷ b you need the smallest a over the largest b. Work out the rule for the operation in front of you, do not copy the maximum method.'
  },

  /* ---------- Ch14 ---------- */
  'me-14-1': {
    title: 'Solving inequalities and showing them on a number line',
    body: 'Solve and illustrate, 2–3 marks: one for the range, one for a correct number line. A filled circle for a value that is included (≤ or ≥), an open circle for one that is not (< or >). The direction of the arrow has to match the inequality sign.',
    trap: 'Multiplying or dividing by a negative without flipping the inequality sign — the single most expensive slip in this chapter. The other: drawing a filled circle at a value that is not included, which contradicts the answer you just wrote.'
  },
  'me-14-2': {
    title: 'Simultaneous equations',
    body: 'Two equations, two unknowns, 4 marks: two for the elimination or substitution step, one for the second unknown, one for presenting the answer as a pair. Both values are needed — a lone x is an unfinished answer.',
    trap: 'Handing in x with no y. Also, when subtracting one equation from the other, every term of the second equation has to change sign, not just the first — that is where the solution quietly goes wrong.'
  },

  /* ---------- Ch15 ---------- */
  'me-15-1': {
    title: 'Sine, cosine and tangent for sides and angles',
    body: 'A right-angled triangle with one side and one angle, or two sides, 3 marks: one for choosing and writing the correct ratio, one for the substitution, one for the value. Label the opposite and adjacent sides relative to the angle in use before choosing.',
    trap: 'Using sin where tan is needed because the opposite and adjacent sides were identified wrongly — the opposite faces the angle, the adjacent touches it and is not the hypotenuse. To find an angle you must use the inverse function: sin⁻¹, not sin.'
  },
  'me-15-2': {
    title: 'The sine and cosine rules',
    body: 'A non-right-angled triangle, find a side or an angle, 4 marks. Choose first: the sine rule needs a matched side and its opposite angle; the cosine rule is for three sides and one angle, or two sides with the angle between them. Quote the rule you are using.',
    trap: 'Forcing the sine rule when there is no matched pair, which cannot work. In the cosine rule form a² = b² + c² − 2bc cos A, the minus sign is easy to drop and the answer only looks slightly wrong. And when finding an angle, rearrange the rule rather than struggling with the side form.'
  },

  /* ---------- Ch16 ---------- */
  'me-16-1': {
    title: 'Describing correlation',
    body: 'Look at a scatter diagram and describe it, 1–2 marks. The description needs two words — direction and strength: strong positive, weak negative, no correlation. Either word on its own is an incomplete answer.',
    trap: 'Saying only “positive” and leaving out the strength, or calling a widely scattered set negative because the cloud is slightly tilted. If there is no pattern at all, say no correlation — that is a full answer, not a cop-out.'
  },
  'me-16-2': {
    title: 'Predicting with a line of best fit',
    body: 'Read a value off the line, or find its gradient and use it, 2–3 marks. The prediction should be described as an estimate, and it should sit inside the range of the data you were given. Draw the line through the middle of the points, not point to point.',
    trap: 'Extrapolating well beyond the plotted data and treating the result as fact — the relationship may not continue. The other loss: saying the correlation shows that one thing causes the other. Correlation is not causation.'
  },

  /* ---------- Ch17 ---------- */
  'me-17-1': {
    title: 'Simple and compound interest',
    body: 'Principal, rate and time with one of them missing, 3 marks. Simple interest is P × r × t on the original amount every year; compound interest is P(1 + r)ⁿ, where each year is calculated on the new balance. Read which one is being asked for before you start.',
    trap: 'Working compound interest as if it were simple — multiplying the original principal by the rate for every year and adding the totals. The whole point is that year two earns interest on year one’s interest.'
  },
  'me-17-2': {
    title: 'Discounts, mark-ups and exchange rates',
    body: 'Multi-step money questions such as “20% off, then 15% tax added”, 4 marks, roughly one per step. Use multipliers: 0.8 for a 20% discount, 1.15 for a 15% increase, and multiply them rather than adding the percentages. Currency conversion is the same idea in one direction only.',
    trap: 'Applying a percentage to the wrong base — a mark-up is on the cost price unless the question says otherwise, and a discount is on the marked price. With exchange rates, converting back by multiplying a second time gives an answer out by a factor of the rate squared.'
  },

  /* ---------- Ch18 ---------- */
  'me-18-1': {
    title: 'Recognising curve shapes and key points',
    body: 'Four curves on one grid, decide which is y = x³, y = 1/x, y = 2ˣ and y = x², 2 marks, often with a follow-up on where each one crosses the axes. Learn the four shapes as pictures rather than as formulas.',
    trap: 'Treating the two branches of a reciprocal curve as one parabola — the graph of y = 1/x has a branch in each opposite quadrant and never touches the axes. And saying the exponential passes through the origin: it passes through (0, 1), because anything to the power zero is 1.'
  },
  'me-18-2': {
    title: 'Solving equations and inequalities graphically',
    body: 'Add a straight line to a given curve and read off the intersections, 3 marks. The number of intersections is the number of solutions, and the interval where one graph is above the other gives the inequality. Draw the added line accurately with a ruler — marks are lost to wobbly lines.',
    trap: 'Reading only one intersection when the line crosses twice, so a solution is missed. When the question asks where the curve is above the line, check which side of each crossing point satisfies it rather than guessing the middle.'
  },

  /* ---------- Ch19 ---------- */
  'me-19-1': {
    title: 'Lines of symmetry and order of rotational symmetry',
    body: 'Given a shape, give the number of lines of symmetry and the order of rotational symmetry, 2 marks. The two answers are separate and must be written separately — they are not the same number and they are not interchangeable.',
    trap: 'Writing 0 for the order of rotational symmetry of a shape that has none — the order is 1, because a full turn always maps a shape onto itself. Conversely, a rectangle has order 2, but a parallelogram has order 2 and no lines of symmetry at all.'
  },
  'me-19-2': {
    title: 'Symmetry of parallelograms and regular polygons',
    body: 'True or false statements, 2 marks. A parallelogram has no lines of symmetry but rotational symmetry of order 2; a regular n-gon has n lines of symmetry and rotational symmetry of order n. Knowing these two facts answers most of the question.',
    trap: 'Giving a parallelogram two lines of symmetry — that is a rectangle, which is a special parallelogram. A rhombus also has two, but they are the diagonals; the general parallelogram has none.'
  },

  /* ---------- Ch20 ---------- */
  'me-20-1': {
    title: 'Histograms with unequal class widths',
    body: 'Draw a histogram from a frequency table, 4 marks: calculate the frequency density, scale the axes, draw the bars, label them. Frequency density = frequency ÷ class width, and it is density, not frequency, that goes up the vertical axis.',
    trap: 'Using the frequency as the height of every bar. As soon as the class widths differ, that makes the picture nonsense and the whole question scores nothing. The reverse slip also costs marks: forgetting to multiply density back by class width when the question asks for a frequency.'
  },
  'me-20-2': {
    title: 'Median and quartiles from a cumulative frequency curve',
    body: 'Plot the cumulative frequency curve, then read off the median, lower and upper quartiles, 4 marks. The median is read across at half the total frequency, the quartiles at one quarter and three quarters. Plot against upper class boundaries, not midpoints.',
    trap: 'Plotting against class midpoints instead of upper boundaries, which shifts the whole curve and every reading with it. And reading the median at the quarter point — check you have halved the total frequency, not quartered it.'
  },

  /* ---------- Ch21 ---------- */
  'me-21-1': {
    title: 'Dividing in a given ratio',
    body: 'Share 480 in the ratio 3 : 5, 2 marks. Add the parts to get 8, divide the total by 8 to find the value of one part, then multiply by each share. Check the two answers add back to the original amount.',
    trap: 'Dividing the total by the number of shares (2) instead of the number of parts (8), giving 240 each. The parts are 3 + 5, not the two numbers written down; the check that the answers add back to 480 catches this immediately.'
  },
  'me-21-2': {
    title: 'Direct and inverse proportion',
    body: 'A table of values, decide the relationship and find the missing value, 3 marks. For direct proportion the quotient y/x is constant; for inverse proportion the product xy is constant. Write the constant down, then use it.',
    trap: 'Using direct proportion on an inverse question, so more workers appear to mean more total work. Read the situation: more people on the same job means fewer days, so the product stays fixed. Find k from a complete pair first.'
  },

  /* ---------- Ch22 ---------- */
  'me-22-1': {
    title: 'Composite and inverse functions',
    body: 'Find fg(2) and f⁻¹(x), 3 marks. In a composite function the inner one acts first, so fg(2) means g first, then f. For the inverse, write y = f(x), swap or solve for x, then relabel — and check by composing back.',
    trap: 'Writing f⁻¹(x) as 1/f(x). The −1 is not a power here, it means the inverse function, which is a different thing entirely. And in fg(2) the order runs right to left, not left to right.'
  },
  'me-22-2': {
    title: 'Rearranging formulas with roots and fractions',
    body: 'Make x the subject of y = √(x − 3), 3 marks. Undo the operations in reverse order: square both sides, then move the 3. Finish by stating any restriction, such as x ≥ 3, since the expression under the root cannot be negative.',
    trap: 'Squaring only one side, which breaks the equation — square the whole of each side. And once a fraction is involved, check whether any value of x would make a denominator zero; the question often gives a mark for noticing.'
  },

  /* ---------- Ch23 ---------- */
  'me-23-1': {
    title: 'Adding vectors and multiplying by a scalar',
    body: 'Express a route such as AB + BC in terms of a and b, or simplify 2a − 3b, 3 marks. Head to tail means add; going against the arrow means change the sign. A scalar multiplies every component, not just the first.',
    trap: 'Multiplying only the first component by the scalar, so 2(a + b) becomes 2a + b. And forgetting the minus when a path is traced backwards along an arrow — BA is −AB, and that sign is usually worth a mark on its own.'
  },
  'me-23-2': {
    title: 'Describing transformations fully',
    body: 'Describe the single transformation that maps A onto B, 3 marks. Each type needs its full set of details: translation — the column vector; rotation — centre, angle and direction; reflection — the mirror line as an equation; enlargement — centre and scale factor. Type alone is never enough.',
    trap: 'Writing “rotated” with no centre or angle, which loses two of the three marks. In enlargement questions the centre is the detail most often left out, and it is worth marks on its own. Also give the mirror line as “the line y = x”, not “diagonal”.'
  },

  /* ---------- Ch24 ---------- */
  'me-24-1': {
    title: 'Tree diagrams for combined events',
    body: 'Two draws, find the probability of “both red” or “one red and one blue”, 4 marks: one for a correctly labelled tree, two for the branch probabilities, one for combining them. Multiply along a branch, add across the branches that give the event.',
    trap: 'Forgetting that “one of each colour” can happen in two orders, red-then-blue and blue-then-red, and calculating only one path. The probabilities of the two paths are added, and that addition carries a mark.'
  },
  'me-24-2': {
    title: 'With and without replacement',
    body: 'The same question written twice, with and without replacement, 2–3 marks. The only difference is the second level of the tree: with replacement the totals stay the same, without replacement both the numerator and the denominator drop by one after the first draw.',
    trap: 'Keeping the original total on the second branch when the item is not replaced, which makes the probability too high. Ask the replacement question before drawing anything — it decides every number on the second level.'
  }
};
