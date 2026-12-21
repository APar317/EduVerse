/**
 * EduVerse — Class 9 Ganita Manjari Question Bank (Chapters 1–14)
 * 84 verified Foundation / Medium / Hard questions across MCQ, Numerical, True/False & Fill-in-Blank.
 */
(function (global) {
  'use strict';

  const Class9Quizzes = {
    1: [
      { tier: 'foundation', type: 'mcq', topic: 'Quadrants', q: 'In which quadrant does the point (−6, 4) lie?', options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], answer: 1, explain: 'Negative x (−6) and positive y (+4) place the point in Quadrant II.' },
      { tier: 'foundation', type: 'tf', topic: 'Axes', q: 'The point (0, −5) lies on the X-axis.', answer: 1, explain: 'False: x = 0 means zero horizontal distance from the Y-axis, so (0, −5) lies on the negative Y-axis.' },
      { tier: 'medium', type: 'numeric', topic: 'Distance Formula', q: 'Find the distance between A(1, 2) and B(4, 6).', answer: 5, explain: 'AB = √((4−1)² + (6−2)²) = √(9 + 16) = √25 = 5 units.' },
      { tier: 'medium', type: 'mcq', topic: 'Midpoint', q: 'What is the midpoint of segment joining (−4, 6) and (2, −2)?', options: ['(−1, 2)', '(−2, 4)', '(1, 2)', '(−3, 4)'], answer: 0, explain: 'Midpoint = ((−4+2)/2, (6+(−2))/2) = (−1, 2).' },
      { tier: 'hard', type: 'numeric', topic: 'Collinearity', q: 'If points (0, 0), (3, 2), and (6, k) are collinear, what is k?', answer: 4, explain: 'Doubling x from 3 to 6 along the same line doubles y from 2 to 4.' },
      { tier: 'hard', type: 'fill', topic: 'Origin', q: 'The perpendicular distance of P(−7, 5) from the Y-axis is ___ units.', answer: ['7', '7 units'], explain: 'Distance from the Y-axis equals |x| = |−7| = 7 units.' }
    ],
    2: [
      { tier: 'foundation', type: 'mcq', topic: 'Degree', q: 'What is the degree of a non-zero linear polynomial P(x) = ax + b (a ≠ 0)?', options: ['0', '1', '2', 'Undefined'], answer: 1, explain: 'The highest power of variable x in ax + b (with a ≠ 0) is 1.' },
      { tier: 'foundation', type: 'numeric', topic: 'Evaluation', q: 'If P(x) = 3x − 7, find P(4).', answer: 5, explain: 'P(4) = 3(4) − 7 = 12 − 7 = 5.' },
      { tier: 'medium', type: 'numeric', topic: 'Zero of Polynomial', q: 'Find the zero of the linear polynomial P(x) = 2x + 10.', answer: -5, explain: 'Setting 2x + 10 = 0 gives x = −10/2 = −5.' },
      { tier: 'medium', type: 'tf', topic: 'Graph Parallelism', q: 'Lines y = 3x + 1 and y = 3x − 4 are parallel to each other.', answer: 0, explain: 'True: both lines have equal rate/slope a = 3 with different Y-intercepts.' },
      { tier: 'hard', type: 'numeric', topic: 'Graph Matching', q: 'A linear polynomial P(x) = ax + b passes through (0, −3) and (2, 5). Find a.', answer: 4, explain: 'b = −3; 2a − 3 = 5 → 2a = 8 → a = 4.' },
      { tier: 'hard', type: 'mcq', topic: 'Constant Zero', q: 'How many zeroes does P(x) = 7 (constant ≠ 0) have?', options: ['0', '1', '7', 'Infinitely many'], answer: 0, explain: 'y = 7 is parallel to the X-axis and never equals 0, so it has 0 zeroes.' }
    ],
    3: [
      { tier: 'foundation', type: 'mcq', topic: 'Number Sets', q: 'Which of the following is a Whole number yet NOT a Natural number?', options: ['1', '0', '−1', '1/2'], answer: 1, explain: 'Whole numbers W = {0, 1, 2, ...} include 0, whereas Natural numbers ℕ start at 1.' },
      { tier: 'foundation', type: 'tf', topic: 'Irrationals', q: '√16 is an irrational number.', answer: 1, explain: 'False: √16 = 4 = 4/1, which is a rational and natural number!' },
      { tier: 'medium', type: 'mcq', topic: 'Decimal Expansion', q: 'Which rational number has a terminating decimal expansion?', options: ['1/3', '5/6', '7/20', '2/7'], answer: 2, explain: '20 = 2² × 5 contains ONLY prime factors 2 and 5, so 7/20 = 0.35 terminates.' },
      { tier: 'medium', type: 'numeric', topic: 'Square Root Spiral', q: 'In a right triangle with legs √5 and 1, what is the square of the hypotenuse?', answer: 6, explain: '(√5)² + 1² = 5 + 1 = 6, so hypotenuse is √6.' },
      { tier: 'hard', type: 'mcq', topic: 'Density', q: 'How many rational numbers lie strictly between 1/4 and 1/2?', options: ['1', '10', '100', 'Infinitely many'], answer: 3, explain: 'By the density property, repeating (a+b)/2 produces infinitely many rationals in any non-empty interval.' },
      { tier: 'hard', type: 'fill', topic: 'Rational Form', q: 'Write 0.333... (0.3̄) as a simplified p/q fraction.', answer: ['1/3'], explain: 'Let x = 0.333..., 10x = 3.333..., 9x = 3 → x = 1/3.' }
    ],
    4: [
      { tier: 'foundation', type: 'mcq', topic: 'Identities', q: 'Which expression equals (a + b)²?', options: ['a² + b²', 'a² + ab + b²', 'a² + 2ab + b²', '2a + 2b'], answer: 2, explain: 'The two a×b rectangle tiles add +2ab to a² + b².' },
      { tier: 'foundation', type: 'numeric', topic: 'Mental Math', q: 'Evaluate 103² using (100 + 3)².', answer: 10609, explain: '100² + 2(100)(3) + 3² = 10000 + 600 + 9 = 10609.' },
      { tier: 'medium', type: 'numeric', topic: 'Difference of Squares', q: 'Compute 55² − 45² using a² − b² = (a+b)(a−b).', answer: 1000, explain: '(55 + 45)(55 − 45) = 100 × 10 = 1000.' },
      { tier: 'medium', type: 'tf', topic: 'Subtraction Identity', q: '(a − b)² equals a² − 2ab − b².', answer: 1, explain: 'False: the overlapping b² corner was subtracted twice, so it must be +b²: a² − 2ab + b².' },
      { tier: 'hard', type: 'numeric', topic: 'Expansion', q: 'If (x + 8)(x − 5) = x² + kx − 40, find k.', answer: 3, explain: 'Middle coefficient is p + q = 8 + (−5) = 3.' },
      { tier: 'hard', type: 'numeric', topic: 'Application', q: 'If a + b = 10 and ab = 21, find a² + b².', answer: 58, explain: 'a² + b² = (a+b)² − 2ab = 100 − 42 = 58.' }
    ],
    5: [
      { tier: 'foundation', type: 'mcq', topic: 'Circle Basics', q: 'What is the longest chord of a circle?', options: ['Radius', 'Diameter', 'Tangent', 'Secant'], answer: 1, explain: 'Any chord passing through the centre O is a diameter (length 2r), the longest possible chord.' },
      { tier: 'foundation', type: 'numeric', topic: '3-Point Circle', q: 'How many circles can pass through three non-collinear points?', answer: 1, explain: 'The perpendicular bisectors of two sides meet at a unique circumcentre O.' },
      { tier: 'medium', type: 'numeric', topic: 'Chord Bisector', q: 'A chord is at distance 6 cm from the centre of a circle of radius 10 cm. Find the full length of the chord (cm).', answer: 16, explain: 'Half-chord = √(10² − 6²) = √64 = 8 cm; full chord = 2 × 8 = 16 cm.' },
      { tier: 'medium', type: 'numeric', topic: 'Arc Theorem', q: 'If central angle ∠AOB = 130°, what is inscribed angle ∠APB on the major arc?', answer: 65, explain: 'Angle at the circle is half the central angle subtended by the same arc: 130° / 2 = 65°.' },
      { tier: 'hard', type: 'numeric', topic: 'Cyclic Quadrilateral', q: 'In cyclic quadrilateral PQRS, ∠P = 78°. Find opposite angle ∠R (in degrees).', answer: 102, explain: 'Opposite angles of a cyclic quadrilateral sum to 180°: 180° − 78° = 102°.' },
      { tier: 'hard', type: 'tf', topic: 'Semicircle Angle', q: 'The angle subtended by a diameter at any point on the circle is always 90°.', answer: 0, explain: 'True: central angle = 180°, so inscribed angle = ½ × 180° = 90°.' }
    ],
    6: [
      { tier: 'foundation', type: 'mcq', topic: 'Equal Perimeter', q: 'Among rectangles with fixed perimeter 36 cm, which dimensions enclose the MAXIMUM area?', options: ['17 × 1 cm', '12 × 6 cm', '9 × 9 cm', '10 × 8 cm'], answer: 2, explain: '9 × 9 = 81 cm² maximizes area for perimeter 36 cm.' },
      { tier: 'foundation', type: 'numeric', topic: 'Unit Conversion', q: 'Convert 3 m² into cm².', answer: 30000, explain: '1 m² = 100 × 100 = 10,000 cm², so 3 m² = 30,000 cm².' },
      { tier: 'medium', type: 'numeric', topic: 'Heron’s Formula', q: 'Find the area (cm²) of a triangle with sides 9 cm, 12 cm, and 15 cm.', answer: 54, explain: 's = 18; Area = √(18 × 9 × 6 × 3) = 54 cm² (also ½ × 9 × 12).' },
      { tier: 'medium', type: 'numeric', topic: 'Missing Dimension', q: 'A rectangular hall of area 156 m² is 12 m wide. Find its length (m).', answer: 13, explain: 'Length = Area ÷ Width = 156 ÷ 12 = 13 m.' },
      { tier: 'hard', type: 'numeric', topic: 'Composite Area', q: 'An L-shaped patio joins a 7×4 m rectangle and a 5×3 m rectangle without overlap. Find total area (m²).', answer: 43, explain: '7×4 + 5×3 = 28 + 15 = 43 m².' },
      { tier: 'hard', type: 'tf', topic: 'Perimeter vs Area', q: 'Two shapes with the exact same perimeter must always have the same area.', answer: 1, explain: 'False: 1×11 (area 11) and 6×6 (area 36) both have perimeter 24.' }
    ],
    7: [
      { tier: 'foundation', type: 'mcq', topic: 'Sample Space', q: 'In 1 toss of a fair die, what is the probability of rolling an even number?', options: ['1/6', '1/3', '1/2', '2/3'], answer: 2, explain: 'Even faces {2, 4, 6} give 3/6 = 1/2.' },
      { tier: 'foundation', type: 'tf', topic: 'Probability Bounds', q: 'The probability of an event can be greater than 1 if you repeat trials 1,000 times.', answer: 1, explain: 'False: P(E) always satisfies 0 ≤ P(E) ≤ 1.' },
      { tier: 'medium', type: 'numeric', topic: 'Two Coins', q: 'In tossing two fair coins simultaneously, how many equally likely outcomes exist?', answer: 4, explain: '{HH, HT, TH, TT} = 4 equally likely outcomes.' },
      { tier: 'medium', type: 'mcq', topic: 'Cards', q: 'A card is drawn at random from a 52-card deck. What is P(Heart)?', options: ['1/52', '1/13', '1/4', '1/2'], answer: 2, explain: '13 Hearts out of 52 cards = 13/52 = 1/4.' },
      { tier: 'hard', type: 'numeric', topic: 'Complementary Event', q: 'If P(rain today) = 0.28, find P(no rain today).', answer: 0.72, explain: 'P(not E) = 1 − 0.28 = 0.72.' },
      { tier: 'hard', type: 'mcq', topic: 'Large Trials', q: 'As the number of fair coin tosses increases from 10 to 1,000, the experimental proportion of Heads typically:', options: ['Always equals 0.500 exactly', 'Gets closer to 0.500', 'Grows above 1.0', 'Drops to 0'], answer: 1, explain: 'Experimental frequency converges toward theoretical probability 0.5 as trials grow.' }
    ],
    8: [
      { tier: 'foundation', type: 'numeric', topic: 'AP Next Term', q: 'Find the next term in the Arithmetic Progression: 7, 13, 19, 25, ...', answer: 31, explain: 'Common difference d = 6, so 25 + 6 = 31.' },
      { tier: 'foundation', type: 'numeric', topic: 'General Term', q: 'Find the 8th term of the AP with first term a = 4 and common difference d = 5.', answer: 39, explain: 'a₈ = 4 + (8 − 1) × 5 = 4 + 35 = 39.' },
      { tier: 'medium', type: 'numeric', topic: 'Geometric Progression', q: 'Find the 5th term of the GP: 2, 6, 18, 54, ...', answer: 162, explain: 'Common ratio r = 3, so 54 × 3 = 162.' },
      { tier: 'medium', type: 'numeric', topic: 'Triangular Numbers', q: 'What is the 6th Triangular number (1 + 2 + 3 + 4 + 5 + 6)?', answer: 21, explain: 'T₆ = 6 × 7 / 2 = 21.' },
      { tier: 'hard', type: 'numeric', topic: 'Tower of Hanoi', q: 'What is the minimum number of moves required to solve a 4-disk Tower of Hanoi (2⁴ − 1)?', answer: 15, explain: '2⁴ − 1 = 16 − 1 = 15 moves.' },
      { tier: 'hard', type: 'tf', topic: 'AP vs GP', q: 'A Geometric Progression with ratio r = 2 eventually overtakes any Arithmetic Progression.', answer: 0, explain: 'True: multiplicative growth (×2) outpaces constant additive steps (+d).' }
    ],
    9: [
      { tier: 'foundation', type: 'mcq', topic: 'Converse', q: 'What is the converse of "If a number ends in 0, then it is divisible by 5"?', options: ['If a number does not end in 0, it is not divisible by 5', 'If a number is divisible by 5, then it ends in 0', 'All multiples of 5 end in 5', 'None of these'], answer: 1, explain: 'Swap hypothesis P and conclusion Q: "If Q, then P".' },
      { tier: 'foundation', type: 'tf', topic: 'Converse Truth', q: 'If a conditional statement "If P then Q" is true, its converse "If Q then P" must also be true.', answer: 1, explain: 'False! Example: All squares are rectangles (true), yet not all rectangles are squares (false).' },
      { tier: 'medium', type: 'numeric', topic: 'Counterexample', q: 'Give the ONLY even prime number that serves as a counterexample to "All primes are odd".', answer: 2, explain: '2 is prime and even, disproving the universal claim.' },
      { tier: 'medium', type: 'mcq', topic: 'Equivalence', q: 'Which pair is TRUE in both directions (If and Only If)?', options: ['Square ↔ 4 equal sides', 'Multiple of 4 ↔ Even', 'Equilateral triangle ↔ All 3 angles 60°', 'x > 2 ↔ x² > 4'], answer: 2, explain: 'A triangle is equilateral if and only if all 3 angles are 60°.' },
      { tier: 'hard', type: 'tf', topic: 'Proof vs Examples', q: 'Verifying a formula for 50 positive integers proves it holds for all real numbers.', answer: 1, explain: 'False: examples support a pattern, while deductive proof is needed for all cases.' },
      { tier: 'hard', type: 'fill', topic: 'Disproof', q: 'A single specific case where P is true and Q is false is called a ___.', answer: ['counterexample', 'counter example'], explain: 'One counterexample disproves "If P then Q".' }
    ],
    10: [
      { tier: 'foundation', type: 'numeric', topic: 'Mean', q: 'Find the Mean of 8, 12, 15, 17, 18.', answer: 14, explain: '(8 + 12 + 15 + 17 + 18) / 5 = 70 / 5 = 14.' },
      { tier: 'foundation', type: 'numeric', topic: 'Median', q: 'Find the Median of 21, 9, 14, 30, 16.', answer: 16, explain: 'Ordered: 9, 14, 16, 21, 30 → middle value = 16.' },
      { tier: 'medium', type: 'mcq', topic: 'Outliers', q: 'When a very large outlier is added to a dataset, which measure shifts MOST strongly?', options: ['Median', 'Mode', 'Mean', 'All stay identical'], answer: 2, explain: 'Mean sums every value, so extreme outliers pull the Mean strongly.' },
      { tier: 'medium', type: 'numeric', topic: 'Weighted Average', q: 'Section A has 20 students (avg 80) and Section B has 30 students (avg 70). Find the combined weighted average.', answer: 74, explain: '(20×80 + 30×70) / 50 = (1600 + 2100) / 50 = 3700 / 50 = 74.' },
      { tier: 'hard', type: 'tf', topic: '100% Stacked Charts', q: 'A 100% stacked bar chart shows category percentage shares even when total group sizes differ.', answer: 0, explain: 'True: every bar scales to 100% height to compare internal proportions directly.' },
      { tier: 'hard', type: 'numeric', topic: 'Mode', q: 'Find the Mode of: 4, 7, 5, 7, 9, 7, 5, 2.', answer: 7, explain: '7 appears 3 times (more often than any other value).' }
    ],
    11: [
      { tier: 'foundation', type: 'mcq', topic: 'Algorithm Steps', q: 'To swap values of A and B without losing either value, which step must run FIRST?', options: ['A ← B', 'Temp ← A', 'B ← A', 'Temp ← 0'], answer: 1, explain: 'Save A into Temp before overwriting A with B.' },
      { tier: 'foundation', type: 'numeric', topic: 'Euclid GCD', q: 'Find GCD(84, 36) using Euclid’s algorithm.', answer: 12, explain: '84 = 2×36 + 12; 36 = 3×12 + 0 → GCD = 12.' },
      { tier: 'medium', type: 'numeric', topic: 'Divisor Loop Bound', q: 'When finding all divisors of N = 100, what is the largest integer i you need to check?', answer: 10, explain: 'Checking i = 1 up to ⌊√100⌋ = 10 finds every factor pair (i, 100/i).' },
      { tier: 'medium', type: 'numeric', topic: 'Flowchart Trace', q: 'Apply the rule "If even → n/2, else → 3n+1" TWICE starting from n = 5.', answer: 8, explain: 'Step 1 (5 odd): 3(5)+1 = 16. Step 2 (16 even): 16/2 = 8.' },
      { tier: 'hard', type: 'tf', topic: 'Euclid Termination', q: 'Euclid’s GCD algorithm is guaranteed to terminate because each remainder is strictly smaller than the divisor.', answer: 0, explain: 'True: non-negative remainders decrease strictly until reaching 0.' },
      { tier: 'hard', type: 'numeric', topic: 'Step Count', q: 'How many total divisions occur in Euclid’s algorithm for GCD(21, 13)?', answer: 6, explain: '(21,13)→(13,8)→(8,5)→(5,3)→(3,2)→(2,1)→(1,0): 6 steps.' }
    ],
    12: [
      { tier: 'foundation', type: 'numeric', topic: 'Angle Sum', q: 'Three angles of a quadrilateral are 90°, 80°, and 100°. Find the 4th angle (degrees).', answer: 90, explain: '360° − (90 + 80 + 100)° = 90°.' },
      { tier: 'foundation', type: 'tf', topic: 'Diagonals', q: 'The diagonals of a rhombus always bisect each other at 90°.', answer: 0, explain: 'True: equal sides make adjacent triangles congruent by SSS, forcing 90° diagonal intersection.' },
      { tier: 'medium', type: 'mcq', topic: 'Varignon Theorem', q: 'Joining the midpoints of consecutive sides of ANY quadrilateral ALWAYS forms a:', options: ['Trapezium', 'Parallelogram', 'Square', 'Pentagon'], answer: 1, explain: 'By the Triangle Midpoint Theorem, opposite midpoint segments are parallel and equal to ½ diagonal.' },
      { tier: 'medium', type: 'numeric', topic: 'Varignon Area', q: 'If quadrilateral ABCD has area 50 cm², what is the area (cm²) of the parallelogram formed by its side midpoints?', answer: 25, explain: 'Varignon’s parallelogram always has ½ the area of the outer quadrilateral.' },
      { tier: 'hard', type: 'mcq', topic: 'Midpoint Theorem', q: 'In ΔABC, D and E are midpoints of AB and AC. If BC = 14 cm, find DE.', options: ['28 cm', '7 cm', '14 cm', '3.5 cm'], answer: 1, explain: 'Segment joining midpoints of two triangle sides is parallel to the 3rd side and half its length: 14/2 = 7 cm.' },
      { tier: 'hard', type: 'tf', topic: 'Tiling', q: 'Only regular squares and rectangles can tile a flat plane without gaps; irregular quadrilaterals cannot.', answer: 1, explain: 'False: any quadrilateral tiles the plane via 180° rotations around midpoints because its 4 angles sum to 360°.' }
    ],
    13: [
      { tier: 'foundation', type: 'mcq', topic: 'Ordered Pairs', q: 'Which point is a solution to 3x + y = 11?', options: ['(2, 4)', '(3, 2)', '(1, 7)', '(4, 1)'], answer: 1, explain: '3(3) + 2 = 9 + 2 = 11.' },
      { tier: 'foundation', type: 'mcq', topic: 'Axis Parallel', q: 'The graph of y = −4 is a straight line parallel to:', options: ['The Y-axis', 'The X-axis', 'y = x', 'None'], answer: 1, explain: 'y remains constant (−4) for every x, forming a horizontal line parallel to the X-axis.' },
      { tier: 'medium', type: 'numeric', topic: 'X-Intercept', q: 'At what x-coordinate does 2x + 5y = 14 cross the X-axis?', answer: 7, explain: 'Set y = 0: 2x = 14 → x = 7.' },
      { tier: 'medium', type: 'numeric', topic: 'Simultaneous Equations', q: 'Solve simultaneously: x + y = 12 and x − y = 4. Find x.', answer: 8, explain: 'Adding both gives 2x = 16 → x = 8 (and y = 4).' },
      { tier: 'hard', type: 'tf', topic: 'Solution Count', q: 'A single linear equation in two variables (e.g. x + 2y = 6) has only two solutions.', answer: 1, explain: 'False: every point along the infinite straight line is a solution (infinitely many).' },
      { tier: 'hard', type: 'numeric', topic: 'Find Coefficient', q: 'If (3, 2) lies on kx − 4y = 7, find k.', answer: 5, explain: '3k − 4(2) = 7 → 3k = 15 → k = 5.' }
    ],
    14: [
      { tier: 'foundation', type: 'numeric', topic: 'Cube Surface Area', q: 'Find the Total Surface Area (cm²) of a cube of edge 4 cm.', answer: 96, explain: 'TSA = 6a² = 6 × 16 = 96 cm².' },
      { tier: 'foundation', type: 'numeric', topic: 'Cuboid Volume', q: 'Find the Volume (cm³) of a cuboid measuring 5 cm × 4 cm × 3 cm.', answer: 60, explain: 'Volume = l × b × h = 5 × 4 × 3 = 60 cm³.' },
      { tier: 'medium', type: 'numeric', topic: 'Cone vs Cylinder', q: 'A cylinder has volume 150 cm³. Find the volume (cm³) of a cone with the same radius and height.', answer: 50, explain: 'V_cone = ⅓ V_cylinder = 150 / 3 = 50 cm³.' },
      { tier: 'medium', type: 'numeric', topic: 'Unit Conversion', q: 'How many Litres of water fill a 3.2 m³ tank?', answer: 3200, explain: '1 m³ = 1000 L, so 3.2 × 1000 = 3200 L.' },
      { tier: 'hard', type: 'mcq', topic: 'Cylinder Net', q: 'Unfolding the curved wall of a cylinder (radius r, height h) yields a rectangle of dimensions:', options: ['πr × h', '2πr × h', 'πr² × h', '2r × h'], answer: 1, explain: 'The unwrapped circular rim has circumference 2πr and height h.' },
      { tier: 'hard', type: 'numeric', topic: 'Missing Height', q: 'A cuboid of base area 28 cm² has volume 252 cm³. Find its height (cm).', answer: 9, explain: 'Height = Volume ÷ Base Area = 252 ÷ 28 = 9 cm.' }
    ]
  };

  if (global) global.Class9Quizzes = Class9Quizzes;
  if (typeof module !== 'undefined' && module.exports) module.exports = Class9Quizzes;
})(typeof window !== 'undefined' ? window : globalThis);
