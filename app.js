/**
 * EduVerse — Core Web Platform Controller
 * PhysicsWallah (PW) App Reference & CBSE Progressive Learning Architecture
 * 
 * Progressive Flow (Matches Notebook Drawings 1, 2, 3):
 * 1. Login Page -> Student signs in with Name, Email, Password, Class
 * 2. Class 6 Selected -> Left: Class 6 | Right: Subjects (Maths, Science)
 * 3. Subject Selected -> Left: Class 6 + Maths | Right: Chapter (Only Ch 6: Perimeter & Area!)
 * 4. Chapter Selected -> Left: Class 6 + Maths + Ch 6 | Right: 3 Options (Concept Video, Animation, Quizzes)
 * 5. Concept Video Clicked -> Right: Concepts 1 to 6 horizontal cards
 *                             Click card -> Opens video player INSIDE that card (Inline accordion, no flashing!)
 */

const app = {
  bypassLoginForTesting: true,
  studentName: 'apar saran',
  studentEmail: 'apar@eduverse.org',
  activeClass: 6,
  selectedLoginGrade: 6,
  authMode: 'login', // 'login' or 'register'
  activeSubject: null,
  activeChapter: null,
  activeModule: null,
  isSidebarOpenMobile: false,
  loadedChapterScripts: {},

  chapterCatalog: [
    { num: 1, key: 'Chapter 1: Patterns in Mathematics', shortTitle: 'Patterns in Mathematics', icon: '🔢', kind: 'lab', desc: 'Discover, extend, create, and explain repeating, growing, sequence, array, triangular, and square patterns.', modulesCount: '9 Interactive Modules' },
    { num: 2, key: 'Chapter 2: Lines and Angles', shortTitle: 'Lines & Angles', icon: '📐', kind: 'ch2', desc: 'Hands-on exploration of points, line segments, lines, rays, angle formation, protractor measurement & angle figures.', modulesCount: 'Completed Lab (11 Modules)' },
    { num: 3, key: 'Chapter 3: Number Play', shortTitle: 'Number Play', icon: '🎲', kind: 'lab', desc: 'Explore ordering, supercells, number lines, digit puzzles, palindromes, Kaprekar 6174, Collatz, clock/calendar & estimation.', modulesCount: '12 Interactive Modules' },
    { num: 4, key: 'Chapter 4: Data Handling and Presentation', shortTitle: 'Data Handling', icon: '📊', kind: 'lab', desc: 'Collect observations, organise frequency tables, design pictographs, construct scaled bar graphs & spot misleading charts.', modulesCount: '6 Interactive Modules' },
    { num: 5, key: 'Chapter 5: Prime Time', shortTitle: 'Prime Time', icon: '🧩', kind: 'lab', desc: 'Experiment with factors, multiples, primes & composites, Sieve of Eratosthenes, co-primes, factor trees & divisibility.', modulesCount: '7 Interactive Modules' },
    { num: 6, key: 'Chapter 6: Perimeter and Area', shortTitle: 'Perimeter & Area', icon: '🏡', kind: 'ch6', desc: 'Visual discovery of boundary fencing vs inner surface tile covering for Rectangles, Squares, and Triangles.', modulesCount: 'Completed Lab (4 Sections)' },
    { num: 7, key: 'Chapter 7: Fractions', shortTitle: 'Fractions', icon: '🍕', kind: 'lab', desc: 'Explore equal shares, parts of a whole, measuring strips, fraction number lines, mixed, equivalent, comparing & +/- fractions.', modulesCount: '9 Interactive Modules' },
    { num: 8, key: 'Chapter 8: Playing with Constructions', shortTitle: 'Constructions', icon: '🧭', kind: 'lab', desc: 'Use an interactive ruler, straightedge & compass to draw artwork, squares, rectangles, diagonals & perpendicular bisectors.', modulesCount: '7 Interactive Modules' },
    { num: 9, key: 'Chapter 9: Symmetry', shortTitle: 'Symmetry', icon: '🦋', kind: 'lab', desc: 'Test mirror fold lines, construct exact reflections, count symmetry lines, rotate polygons & build symmetric rangoli patterns.', modulesCount: '6 Interactive Modules' },
    { num: 10, key: 'Chapter 10: The Other Side of Zero', shortTitle: 'Other Side of Zero', icon: '🌡️', kind: 'lab', desc: "Ride Bela's elevator, cancel +1/-1 token zero pairs, compare, add & subtract integers.", modulesCount: '8 Interactive Modules' }
  ],

  chapterCatalogClass7: [
    // PART I (Chapters 1–8)
    { num: 1, part: 1, key: 'Class 7 • Ch 1: Large Numbers Around Us', title: 'Large Numbers Around Us', icon: '🌌', desc: 'Explore lakhs, crores, Indian vs American place-value systems, large number comparison, number lines, rounding & product patterns.', modulesCount: '5 Interactive Modules' },
    { num: 2, part: 1, key: 'Class 7 • Ch 2: Arithmetic Expressions', title: 'Arithmetic Expressions', icon: '🧮', desc: 'Build expressions, identify terms, evaluate brackets and groupings, and apply number properties without guessing.', modulesCount: '5 Interactive Modules' },
    { num: 3, part: 1, key: 'Class 7 • Ch 3: A Peek Beyond the Point', title: 'A Peek Beyond the Point', icon: '📏', desc: 'Investigate tenths, hundredths, decimal place value, zero placeholders, zoomable number lines & column addition/subtraction.', modulesCount: '5 Interactive Modules' },
    { num: 4, part: 1, key: 'Class 7 • Ch 4: Expressions Using Letter-Numbers', title: 'Expressions Using Letter-Numbers', icon: '🔤', desc: 'Substitute values for letter-numbers, simplify like terms, explore rectangle area models & generalise matchstick/grid rules.', modulesCount: '4 Interactive Modules' },
    { num: 5, part: 1, key: 'Class 7 • Ch 5: Parallel and Intersecting Lines', title: 'Parallel and Intersecting Lines', icon: '🛤️', desc: 'Manipulate linear pairs, vertically opposite angles, perpendiculars, transversals, parallel constructions & geometric illusions.', modulesCount: '4 Interactive Modules' },
    { num: 6, part: 1, key: 'Class 7 • Ch 6: Number Play', title: 'Number Play', icon: '✨', desc: 'Experiment with heights puzzles, parity of sums & switches, 3×3 & 4×4 magic squares, Virahāṅka–Fibonacci numbers & cryptarithms.', modulesCount: '5 Interactive Modules' },
    { num: 7, part: 1, key: 'Class 7 • Ch 7: A Tale of Three Intersecting Lines', title: 'A Tale of Three Intersecting Lines', icon: '🔺', desc: 'Test triangle inequality with compass arcs, SAS/ASA conditions, 180° angle-sum proof, exterior angles & triangle altitudes.', modulesCount: '4 Interactive Modules' },
    { num: 8, part: 1, key: 'Class 7 • Ch 8: Working with Fractions', title: 'Working with Fractions', icon: '🍰', desc: 'Visualise fraction multiplication on a unit square, fraction division via reciprocals & classic textbook problem contexts.', modulesCount: '4 Interactive Modules' },
    // PART II (Chapters 9–15)
    { num: 9, part: 2, key: 'Class 7 • Ch 9: Geometric Twins', title: 'Geometric Twins', icon: '🪞', desc: 'Test congruence by dragging, rotating & flipping overlays, match vertex correspondence, SSS/SAS/ASA/RHS vs SSA & isosceles triangles.', modulesCount: '4 Interactive Modules' },
    { num: 10, part: 2, key: 'Class 7 • Ch 10: Operations with Integers', title: 'Operations with Integers', icon: '🪙', desc: 'Strike Carrom coins on the number line, model integer multiplication with zero-pair token bags, explore sign rules & division.', modulesCount: '4 Interactive Modules' },
    { num: 11, part: 2, key: 'Class 7 • Ch 11: Finding Common Ground', title: 'Finding Common Ground', icon: '🧱', desc: "Tile Sameeksha's floor for HCF, align cloth torans for LCM, compare prime factorisations, properties & the common division ladder.", modulesCount: '4 Interactive Modules' },
    { num: 12, part: 2, key: 'Class 7 • Ch 12: Another Peek Beyond the Point', title: 'Another Peek Beyond the Point', icon: '🔬', desc: 'Multiply decimals using area models, shift digits across powers of 10, scale divisors to divide decimals & inspect repeating quotients.', modulesCount: '4 Interactive Modules' },
    { num: 13, part: 2, key: 'Class 7 • Ch 13: Connecting the Dots...', title: 'Connecting the Dots...', icon: '📈', desc: 'Build dot plots to read range & clusters, balance Mean vs Median under outliers, inspect clustered bar graphs & detective datasets.', modulesCount: '4 Interactive Modules' },
    { num: 14, part: 2, key: 'Class 7 • Ch 14: Constructions and Tilings', title: 'Constructions and Tilings', icon: '🧭', desc: 'Construct perpendicular/angle bisectors, arches, hexagons & flower motifs; arrange 7-piece tangrams & test 2×1 domino grid tilings.', modulesCount: '4 Interactive Modules' },
    { num: 15, part: 2, key: 'Class 7 • Ch 15: Finding the Unknown', title: 'Finding the Unknown', icon: '⚖️', desc: 'Balance LHS = RHS pans, isolate unknowns systematically with substitution checks, mend equation mistakes & explore Bījagaṇita.', modulesCount: '4 Interactive Modules' }
  ],

  loadedClass7Scripts: {},

  chapterCatalogClass8: [
    // PART I (7 Chapters)
    { num: 1, displayNum: 1, part: 1, key: 'Class 8 • P1 Ch 1: A Square and A Cube', title: 'A Square and A Cube', icon: '🧊', desc: 'Explore square patterns, locker/odd-sum identities, perfect cubes, prime-triplet cube roots & Hardy-Ramanujan 1729.', modulesCount: '4 Interactive Modules' },
    { num: 2, displayNum: 2, part: 1, key: 'Class 8 • P1 Ch 2: Power Play', title: 'Power Play', icon: '⚡', desc: 'Experience exponential vs linear growth, paper-folding thickness, positive/negative exponents, laws of indices & powers of 10.', modulesCount: '4 Interactive Modules' },
    { num: 3, displayNum: 3, part: 1, key: 'Class 8 • P1 Ch 3: A Story of Numbers', title: 'A Story of Numbers', icon: '🏛️', desc: 'Compare Egyptian, Roman, Mayan base-20 & Mesopotamian base-60 systems with Hindu-Arabic base-10 place value & zero.', modulesCount: '4 Interactive Modules' },
    { num: 4, displayNum: 4, part: 1, key: 'Class 8 • P1 Ch 4: Quadrilaterals', title: 'Quadrilaterals', icon: '🔷', desc: 'Investigate 360° angle sum, rectangle/square diagonals, parallelogram, rhombus 90° diagonals, kite & trapezium.', modulesCount: '4 Interactive Modules' },
    { num: 5, displayNum: 5, part: 1, key: 'Class 8 • P1 Ch 5: Number Play', title: 'Number Play', icon: '🔢', desc: 'Test sums of consecutive numbers, rapid divisibility rules (3, 9, 11), digital roots & 31z5 digits in disguise.', modulesCount: '4 Interactive Modules' },
    { num: 6, displayNum: 6, part: 1, key: 'Class 8 • P1 Ch 6: We Distribute, Yet Things Multiply', title: 'We Distribute, Yet Things Multiply', icon: '✖️', desc: 'Expand binomials visually, verify identities (a+b)², (a−b)², a²−b², fast squaring & mend common expansion mistakes.', modulesCount: '4 Interactive Modules' },
    { num: 7, displayNum: 7, part: 1, key: 'Class 8 • P1 Ch 7: Proportional Reasoning–1', title: 'Proportional Reasoning–1', icon: '📐', desc: 'Preserve similarity when scaling images, simplify ratios, cross-multiply proportions, unequal sharing & unit conversions.', modulesCount: '4 Interactive Modules' },
    // PART II (7 Chapters)
    { num: 8, displayNum: 1, part: 2, key: 'Class 8 • P2 Ch 1: Fractions in Disguise', title: 'Fractions in Disguise', icon: '💯', desc: 'Bridge fractions, decimals & percentages on a 100-grid, find whole from % part, discounts & sequential percentage change.', modulesCount: '4 Interactive Modules' },
    { num: 9, displayNum: 2, part: 2, key: 'Class 8 • P2 Ch 2: The Baudhāyana-Pythagoras Theorem', title: 'The Baudhāyana-Pythagoras Theorem', icon: '📜', desc: 'Construct doubled squares from Śulba-Sūtra, squeeze √2 decimals, rearrange squares for a²+b²=c² & generate triples.', modulesCount: '4 Interactive Modules' },
    { num: 10, displayNum: 3, part: 2, key: 'Class 8 • P2 Ch 3: Proportional Reasoning–2', title: 'Proportional Reasoning–2', icon: '🥧', desc: 'Interpret map RF scales, split 3-term ratios (cement/triangle angles), build live pie charts & test inverse proportion.', modulesCount: '4 Interactive Modules' },
    { num: 11, displayNum: 4, part: 2, key: 'Class 8 • P2 Ch 4: Exploring Some Geometric Themes', title: 'Exploring Some Geometric Themes', icon: '❄️', desc: 'Grow Sierpinski Triangle & Koch Snowflake fractals step by step, test folding cube nets & inspect Top/Front/Side 3D views.', modulesCount: '4 Interactive Modules' },
    { num: 12, displayNum: 5, part: 2, key: 'Class 8 • P2 Ch 5: Tales by Dots and Lines', title: 'Tales by Dots and Lines', icon: '📉', desc: 'Balance Mean fulcrums, complete 3×3 Mean Grids, read cumulative frequency-table Medians & analyse multi-subject tables.', modulesCount: '4 Interactive Modules' },
    { num: 13, displayNum: 6, part: 2, key: 'Class 8 • P2 Ch 6: Algebra Play', title: 'Algebra Play', icon: '🔺', desc: "Solve algebraic Number Pyramids, decode Mukta's ab − ba trick, maximise digits for largest products & prove divisibility.", modulesCount: '4 Interactive Modules' },
    { num: 14, displayNum: 7, part: 2, key: 'Class 8 • P2 Ch 7: Area', title: 'Area', icon: '🟩', desc: 'Discover equal-area quarterings, shear parallelograms between parallels, derive rhombus ½·d1·d2 & trapezium area.', modulesCount: '4 Interactive Modules' }
  ],

  loadedClass8Scripts: {},

  chapterCatalogClass9: [
    // PART I (Chapters 1–8)
    { num: 1, displayNum: 1, part: 1, key: 'Class 9 • Ch 1: Orienting Yourself – The Use of Coordinates', title: 'Orienting Yourself – The Use of Coordinates', icon: '🧭', desc: 'Explore the Cartesian plane, quadrants, ordered pairs, distance & midpoint formulas, and coordinate treasure navigation.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 2, displayNum: 2, part: 1, key: 'Class 9 • Ch 2: Introduction to Linear Polynomials', title: 'Introduction to Linear Polynomials', icon: '📈', desc: 'Investigate linear polynomials ax + b, evaluate outputs, locate zeroes, and match algebraic rules to straight-line graphs.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 3, displayNum: 3, part: 1, key: 'Class 9 • Ch 3: The World of Numbers', title: 'The World of Numbers', icon: '🔢', desc: 'Classify natural, whole, integer, rational & irrational numbers, construct the √n spiral, and explore decimal density.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 4, displayNum: 4, part: 1, key: 'Class 9 • Ch 4: Exploring Algebraic Identities', title: 'Exploring Algebraic Identities', icon: '🧩', desc: 'Prove (a+b)², (a−b)² & (a+b)(a−b) using geometric area tiles and apply identities for fast mental calculation.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 5, displayNum: 5, part: 1, key: "Class 9 • Ch 5: I'm Up and Down, and Round and Round", title: "I'm Up and Down, and Round and Round", icon: '⭕', desc: 'Experiment with circle symmetries, unique circles through 3 points, chord bisectors, 2× arc angles & cyclic quadrilaterals.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 6, displayNum: 6, part: 1, key: 'Class 9 • Ch 6: Measuring Space – Perimeter and Area', title: 'Measuring Space – Perimeter and Area', icon: '📐', desc: 'Compare equal-perimeter vs equal-area shapes, compute triangle areas via Heron’s formula, composite figures & tiling.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 7, displayNum: 7, part: 1, key: 'Class 9 • Ch 7: The Mathematics of Maybe – Introduction to Probability', title: 'The Mathematics of Maybe – Introduction to Probability', icon: '🎲', desc: 'Run 10 to 1,000 random coin, dice, spinner & card trials, inspect frequency charts and compare experimental vs theoretical probability.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 8, displayNum: 8, part: 1, key: 'Class 9 • Ch 8: Predicting What Comes Next – Exploring Sequences and Progressions', title: 'Predicting What Comes Next – Exploring Sequences and Progressions', icon: '🪜', desc: 'Generate Arithmetic & Geometric Progressions, predict general terms, build visual dot patterns & solve Tower of Hanoi.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    // PART II (Chapters 9–14)
    { num: 9, displayNum: 9, part: 2, key: 'Class 9 • Ch 9: Propositions and Their Converses', title: 'Propositions and Their Converses', icon: '⚖️', desc: 'Construct "if P then Q" propositions, flip into converses, test truth values & discover counterexamples.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 10, displayNum: 10, part: 2, key: 'Class 9 • Ch 10: How Quantities Combine – Understanding Data', title: 'How Quantities Combine – Understanding Data', icon: '📊', desc: 'Explore Mean/Median/Mode under outliers, weighted averages & mixtures, frequency tables, and stacked bar charts.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 11, displayNum: 11, part: 2, key: 'Class 9 • Ch 11: The World of Algorithms', title: 'The World of Algorithms', icon: '⚙️', desc: 'Assemble & debug step-by-step procedures, trace input-output machines, and step through Euclid’s GCD algorithm.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 12, displayNum: 12, part: 2, key: 'Class 9 • Ch 12: Quadrilaterals', title: 'Quadrilaterals', icon: '🔷', desc: 'Drag vertices to test parallelogram, rectangle, rhombus & square properties, Varignon’s midpoint theorem & plane tilings.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 13, displayNum: 13, part: 2, key: 'Class 9 • Ch 13: Two Variables, One Line', title: 'Two Variables, One Line', icon: '📉', desc: 'Graph ax + by = c dynamically, test ordered-pair solutions, inspect X/Y intercepts & find simultaneous intersections.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' },
    { num: 14, displayNum: 14, part: 2, key: 'Class 9 • Ch 14: Math of Space – Surface Area and Volume', title: 'Math of Space – Surface Area and Volume', icon: '🧊', desc: 'Rotate 3D solids (cuboid, cylinder, cone, sphere), unfold 2D nets, compare capacities & solve packaging challenges.', modulesCount: '4 Modules • Explore / Learn / Challenge / Quiz' }
  ],

  loadedClass9Scripts: {},

  chapterCatalogClass10: [
    // PART I (Chapters 1–7)
    { num: 1, displayNum: 1, part: 1, key: 'Class 10 • Ch 1: Real Numbers', title: 'Real Numbers', icon: '🔢', desc: 'Euclid’s division algorithm a = bq + r, prime factorisation trees, HCF×LCM identity & irrationality proofs.', modulesCount: '4 Labs • Adaptive Quiz (20 Qs)' },
    { num: 2, displayNum: 2, part: 1, key: 'Class 10 • Ch 2: Polynomials', title: 'Polynomials', icon: '📈', desc: 'Linear/quadratic graphs, x-intercept zeroes, −b/a & c/a coefficient laws, and building polynomials from roots.', modulesCount: '4 Labs • Adaptive Quiz (20 Qs)' },
    { num: 3, displayNum: 3, part: 1, key: 'Class 10 • Ch 3: Pair of Linear Equations in Two Variables', title: 'Pair of Linear Equations in Two Variables', icon: '✖️', desc: 'Two-line intersections, consistency conditions, Substitution/Elimination/Cross-Multiplication & word models.', modulesCount: '4 Labs • Adaptive Quiz (20 Qs)' },
    { num: 4, displayNum: 4, part: 1, key: 'Class 10 • Ch 4: Quadratic Equations', title: 'Quadratic Equations', icon: '📐', desc: 'Parabolas & roots, Factorisation/Completing-the-Square/Formula, Discriminant D = b²−4ac & real-life models.', modulesCount: '5 Labs • Adaptive Quiz (20 Qs)' },
    { num: 5, displayNum: 5, part: 1, key: 'Class 10 • Ch 5: Arithmetic Progressions', title: 'Arithmetic Progressions', icon: '🪜', desc: 'Sequence rules, common difference d, general nth term a+(n−1)d, Gauss visual Sum Sₙ & real-life series.', modulesCount: '5 Labs • Adaptive Quiz (20 Qs)' },
    { num: 6, displayNum: 6, part: 1, key: 'Class 10 • Ch 6: Triangles', title: 'Triangles', icon: '🔺', desc: 'BPT, AA/SSS/SAS similarity, k² Area Ratio Theorem, Pythagoras squares + converse & interactive Proof Tutor.', modulesCount: '6 Labs • Adaptive Quiz (20 Qs)' },
    { num: 7, displayNum: 7, part: 1, key: 'Class 10 • Ch 7: Coordinate Geometry', title: 'Coordinate Geometry', icon: '🧭', desc: 'Cartesian plane, 7-step Distance Formula with right triangle legs, Section Formula (m:n) & Midpoint challenges.', modulesCount: '4 Labs • Adaptive Quiz (20 Qs)' },
    // PART II (Chapters 8–14)
    { num: 8, displayNum: 8, part: 2, key: 'Class 10 • Ch 8: Introduction to Trigonometry', title: 'Introduction to Trigonometry', icon: '📏', desc: 'Dynamic Right Triangle O/A/H, 6 trigonometric ratios, exact 0°–90° table, algebraic identities & conversions.', modulesCount: '5 Labs • Adaptive Quiz (20 Qs)' },
    { num: 9, displayNum: 9, part: 2, key: 'Class 10 • Ch 9: Some Applications of Trigonometry', title: 'Some Applications of Trigonometry', icon: '🗼', desc: 'Heights & Distances, Angle of Elevation vs Depression with horizontal rays, buildings, shadows & two-point scenes.', modulesCount: '4 Labs • Adaptive Quiz (20 Qs)' },
    { num: 10, displayNum: 10, part: 2, key: 'Class 10 • Ch 10: Circles', title: 'Circles', icon: '⭕', desc: 'OP ⊥ Tangent construction (90°), equal tangents PA = PB from external points & Circle Theorem Proof Tutor.', modulesCount: '4 Labs • Adaptive Quiz (20 Qs)' },
    { num: 11, displayNum: 11, part: 2, key: 'Class 10 • Ch 11: Areas Related to Circles', title: 'Areas Related to Circles', icon: '◔', desc: 'Sector θ/360° × πr², arc length, minor/major Segment subtraction, composite figures & circular garden tracks.', modulesCount: '5 Labs • Adaptive Quiz (20 Qs)' },
    { num: 12, displayNum: 12, part: 2, key: 'Class 10 • Ch 12: Surface Areas and Volumes', title: 'Surface Areas and Volumes', icon: '🧊', desc: 'Interactive 3D solid builder, 1:3 Cone vs Cylinder, 2D nets unfolding, Combination & Conversion of solids.', modulesCount: '7 Labs • Adaptive Quiz (20 Qs)' },
    { num: 13, displayNum: 13, part: 2, key: 'Class 10 • Ch 13: Statistics', title: 'Statistics', icon: '📊', desc: 'Direct / Assumed Mean / Step-Deviation tables, Grouped Median & Mode derivations, Less/More Ogives & comparisons.', modulesCount: '6 Labs • Adaptive Quiz (20 Qs)' },
    { num: 14, displayNum: 14, part: 2, key: 'Class 10 • Ch 14: Probability', title: 'Probability', icon: '🎲', desc: 'Coin & 2-Dice (36 outcomes) experiments, 52-Card Deck & Spinners, Complementary 1−P(E) & random predictions.', modulesCount: '6 Labs • Adaptive Quiz (20 Qs)' }
  ],

  loadedClass10Scripts: {},

  init() {
    this.applySavedTheme();

    // Direct access mode for testing (skips login page cleanly while keeping profile/API working)
    if (this.bypassLoginForTesting) {
      document.body.classList.remove('on-login-view');
      document.querySelectorAll('.sidebar-logout-btn, .nav-logout-btn').forEach(btn => {
        btn.style.display = 'none';
      });
      this.studentName = sessionStorage.getItem('eduverse_student') || 'apar saran';
      this.studentEmail = sessionStorage.getItem('eduverse_email') || 'apar@eduverse.org';
      this.activeClass = parseInt(sessionStorage.getItem('eduverse_class'), 10) || 6;
      this.updateUserProfile();
      if (!this.applyRouteFromUrl()) {
        this.goToSubjects();
      }
    } else {
      const isAuth = sessionStorage.getItem('eduverse_auth');
      if (isAuth === 'true') {
        const savedName = sessionStorage.getItem('eduverse_student');
        const savedEmail = sessionStorage.getItem('eduverse_email');
        const savedClass = sessionStorage.getItem('eduverse_class');
        if (savedName) this.studentName = savedName;
        if (savedEmail) this.studentEmail = savedEmail;
        if (savedClass) this.activeClass = parseInt(savedClass, 10) || 6;
        this.updateUserProfile();
        this.goToSubjects();
      } else {
        this.showLogin();
      }
    }

    if (window.mathLab) {
      mathLab.init();
    }
    if (window.adaptiveQuiz) {
      adaptiveQuiz.refreshTelemetry();
    }
    this.initAdjustableSidebar();
    window.addEventListener('hashchange', () => {
      if (this.bypassLoginForTesting) this.applyRouteFromUrl(true);
    });
  },

  syncUrlRoute() {
    try {
      if (!this.activeChapter) {
        if ((this.activeClass === 7 || this.activeClass === 8 || this.activeClass === 9 || this.activeClass === 10) && this.activeSubject) {
          const gHash = `#grade=${this.activeClass}&subj=${encodeURIComponent(this.activeSubject)}`;
          if (window.location.hash !== gHash) window.history.replaceState(null, '', gHash);
          return;
        }
        if (window.location.hash && !window.location.hash.startsWith('#ch=') && !window.location.hash.startsWith('#grade=')) return;
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
      const pg = (window.MathLabCore && MathLabCore.pageMode) ? `&page=${encodeURIComponent(MathLabCore.pageMode)}` : '';
      if (this.activeClass === 10) {
        const ch10 = this.chapterCatalogClass10.find(c => c.key === this.activeChapter);
        if (!ch10) return;
        const mod = (window.MathLabCore && MathLabCore.activeModId) ? `&mod=${encodeURIComponent(MathLabCore.activeModId)}` : '';
        const targetHash = `#grade=10&ch=${ch10.num}${mod}${pg}`;
        if (window.location.hash !== targetHash) window.history.replaceState(null, '', targetHash);
        return;
      }
      if (this.activeClass === 9) {
        const ch9 = this.chapterCatalogClass9.find(c => c.key === this.activeChapter);
        if (!ch9) return;
        const mod = (window.MathLabCore && MathLabCore.activeModId) ? `&mod=${encodeURIComponent(MathLabCore.activeModId)}` : '';
        const targetHash = `#grade=9&ch=${ch9.num}${mod}${pg}`;
        if (window.location.hash !== targetHash) window.history.replaceState(null, '', targetHash);
        return;
      }
      if (this.activeClass === 8) {
        const ch8 = this.chapterCatalogClass8.find(c => c.key === this.activeChapter);
        if (!ch8) return;
        const mod = (window.MathLabCore && MathLabCore.activeModId) ? `&mod=${encodeURIComponent(MathLabCore.activeModId)}` : '';
        const targetHash = `#grade=8&ch=${ch8.num}${mod}${pg}`;
        if (window.location.hash !== targetHash) window.history.replaceState(null, '', targetHash);
        return;
      }
      if (this.activeClass === 7) {
        const ch7 = this.chapterCatalogClass7.find(c => c.key === this.activeChapter);
        if (!ch7) return;
        const mod = (window.MathLabCore && MathLabCore.activeModId) ? `&mod=${encodeURIComponent(MathLabCore.activeModId)}` : '';
        const targetHash = `#grade=7&ch=${ch7.num}${mod}${pg}`;
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, '', targetHash);
        }
        return;
      }
      const ch = this.chapterCatalog.find(c => c.key === this.activeChapter);
      if (!ch) return;
      const mod = (ch.kind === 'lab' && window.MathLabCore && MathLabCore.activeModId) ? `&mod=${encodeURIComponent(MathLabCore.activeModId)}` : (this.activeModule ? `&mod=${encodeURIComponent(this.activeModule)}` : '');
      const targetHash = `#ch=${ch.num}${mod}${ch.kind === 'lab' ? pg : ''}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    } catch (_) {}
  },

  applyRouteFromUrl(fromEvent = false) {
    const urlParams = new URLSearchParams(window.location.search || '');
    const hashStr = (window.location.hash || '').replace(/^#/, '');
    const hashParams = new URLSearchParams(hashStr.includes('=') ? hashStr : '');
    const pathC10Match = (window.location.pathname || '').match(/\/class10\/ch(\d+)/i);
    const pathC9Match = (window.location.pathname || '').match(/\/class9\/ch(\d+)/i);
    const pathC8Match = (window.location.pathname || '').match(/\/class8\/ch(\d+)/i);
    const pathC7Match = (window.location.pathname || '').match(/\/class7\/ch(\d+)/i);
    const pathC6Match = (window.location.pathname || '').match(/\/(?:chapters\/ch|ch)(\d+)/i);

    const rawGrade = urlParams.get('grade') || hashParams.get('grade') || (pathC10Match ? '10' : (pathC9Match ? '9' : (pathC8Match ? '8' : (pathC7Match ? '7' : null))));
    const rawCh = urlParams.get('ch') || hashParams.get('ch') || (pathC10Match ? pathC10Match[1] : (pathC9Match ? pathC9Match[1] : (pathC8Match ? pathC8Match[1] : (pathC7Match ? pathC7Match[1] : (pathC6Match ? pathC6Match[1] : null)))));
    const modParam = urlParams.get('mod') || hashParams.get('mod') || null;
    const subjParam = urlParams.get('subj') || hashParams.get('subj') || null;

    if (rawGrade === '10') {
      this.activeClass = 10;
      sessionStorage.setItem('eduverse_class', '10');
      if (!rawCh) {
        if (subjParam) this.selectSubject(subjParam);
        else this.goToSubjects();
        return true;
      }
      const chNum = parseInt(rawCh, 10);
      const entry10 = this.chapterCatalogClass10.find(c => c.num === chNum);
      if (!entry10) {
        this.selectSubject('Maths');
        const hdr = document.getElementById('chapterSelectHeaderTitle');
        if (hdr) hdr.textContent = `Class 10 – NCERT Mathematics (Chapter "${rawCh}" not found — showing all 14 chapters)`;
        return true;
      }
      this.activeSubject = 'Maths';
      this.openClass10Lab(chNum, modParam);
      return true;
    }

    if (rawGrade === '9') {
      this.activeClass = 9;
      sessionStorage.setItem('eduverse_class', '9');
      if (!rawCh) {
        if (subjParam) this.selectSubject(subjParam);
        else this.goToSubjects();
        return true;
      }
      const chNum = parseInt(rawCh, 10);
      const entry9 = this.chapterCatalogClass9.find(c => c.num === chNum);
      if (!entry9) {
        this.selectSubject('Maths');
        const hdr = document.getElementById('chapterSelectHeaderTitle');
        if (hdr) hdr.textContent = `Class 9 – Ganita Manjari (Chapter "${rawCh}" not found — showing all 14 chapters)`;
        return true;
      }
      this.activeSubject = 'Maths';
      this.openClass9Lab(chNum, modParam);
      return true;
    }

    if (rawGrade === '8') {
      this.activeClass = 8;
      sessionStorage.setItem('eduverse_class', '8');
      if (!rawCh) {
        if (subjParam) this.selectSubject(subjParam);
        else this.goToSubjects();
        return true;
      }
      const chNum = parseInt(rawCh, 10);
      const entry8 = this.chapterCatalogClass8.find(c => c.num === chNum);
      if (!entry8) {
        this.selectSubject('Maths');
        const hdr = document.getElementById('chapterSelectHeaderTitle');
        if (hdr) hdr.textContent = `Class 8 – Ganita Prakash (Chapter "${rawCh}" not found — showing all 14 chapters)`;
        return true;
      }
      this.activeSubject = 'Maths';
      this.openClass8Lab(chNum, modParam);
      return true;
    }

    if (rawGrade === '7') {
      this.activeClass = 7;
      sessionStorage.setItem('eduverse_class', '7');
      if (!rawCh) {
        if (subjParam) this.selectSubject(subjParam);
        else this.goToSubjects();
        return true;
      }
      const chNum = parseInt(rawCh, 10);
      const entry7 = this.chapterCatalogClass7.find(c => c.num === chNum);
      if (!entry7) {
        this.selectSubject('Maths');
        const hdr = document.getElementById('chapterSelectHeaderTitle');
        if (hdr) hdr.textContent = `Class 7 – Ganita Prakash (Chapter "${rawCh}" not found — showing all 15 chapters)`;
        return true;
      }
      this.activeSubject = 'Maths';
      this.openClass7Lab(chNum, modParam);
      return true;
    }

    if (rawGrade === '6') {
      this.activeClass = 6;
      sessionStorage.setItem('eduverse_class', '6');
      if (!rawCh) {
        if (subjParam) this.selectSubject(subjParam);
        else this.goToSubjects();
        return true;
      }
    }

    if (!rawCh) {
      if (subjParam) {
        this.selectSubject(subjParam);
        return true;
      }
      if (fromEvent) this.goToSubjects();
      return false;
    }
    const chNum = parseInt(rawCh, 10);
    const entry = this.chapterCatalog.find(c => c.num === chNum);
    if (!entry) {
      this.activeClass = 6;
      this.selectSubject('Maths');
      const hdr = document.getElementById('chapterSelectHeaderTitle');
      if (hdr) hdr.textContent = `Chapter "${rawCh}" was not found — showing all Class 6 Mathematics chapters`;
      return true;
    }
    this.activeClass = 6;
    this.activeSubject = 'Maths';
    if (entry.kind === 'lab') {
      this.openChapterLab(chNum, modParam);
    } else if (entry.kind === 'ch2') {
      this.openChapter(entry.key);
      if (modParam === 'animation') this.openModule('animation');
    } else if (entry.kind === 'ch6') {
      this.openChapter(entry.key);
      if (modParam) this.openModule(modParam);
    }
    return true;
  },

  loadClass10Script(chNum) {
    const key = `10-${chNum}`;
    if (window.MathLabCore && window.MathLabCore.chapters && window.MathLabCore.chapters[key]) {
      return Promise.resolve();
    }
    if (this.loadedClass10Scripts[chNum]) {
      return this.loadedClass10Scripts[chNum];
    }
    this.loadedClass10Scripts[chNum] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `math-labs/class10/ch10_${chNum}.js?v=1.0`;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load Class 10 Chapter ${chNum} simulation`));
      document.body.appendChild(s);
    });
    return this.loadedClass10Scripts[chNum];
  },

  async openClass10Lab(chNum, initialModId = null) {
    const entry = this.chapterCatalogClass10.find(c => c.num === Number(chNum));
    if (!entry) return;

    this.closeMobileSidebar();
    this.activeClass = 10;
    sessionStorage.setItem('eduverse_class', '10');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeModule = 'animation';
    this.hideAllScreens();

    const scr = document.getElementById('screenModuleChapterLab');
    const mount = document.getElementById('mlEduVerseMount');
    if (scr) scr.classList.remove('hidden');
    if (mount) {
      mount.innerHTML = `<div style="padding:36px;text-align:center;color:var(--text-sub);font-weight:700;">Loading Class 10 • Chapter ${chNum}: ${entry.title}...</div>`;
    }

    try {
      await this.loadClass10Script(chNum);
      if (window.MathLabCore && mount) {
        MathLabCore.mount(mount, `10-${chNum}`, initialModId, {
          onBack: () => {
            if (window.Class10Engine) Class10Engine.stopQuizTimer();
            if (window.MathLabCore) MathLabCore.unmount();
            this.selectSubject('Maths');
          }
        });
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 10 / Mathematics / Part ${entry.part === 1 ? 'I' : 'II'} / ${chNum}. ${entry.title}`);
      this.syncUrlRoute();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Class 10 Chapter ${chNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.selectSubject('Maths')">&larr; Back to Class 10 Mathematics</button></div>`;
      }
    }
  },

  loadClass9Script(chNum) {
    const key = `9-${chNum}`;
    if (window.MathLabCore && window.MathLabCore.chapters && window.MathLabCore.chapters[key]) {
      return Promise.resolve();
    }
    if (this.loadedClass9Scripts[chNum]) {
      return this.loadedClass9Scripts[chNum];
    }
    this.loadedClass9Scripts[chNum] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `math-labs/class9/ch9_${chNum}.js?v=1.2`;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load Class 9 Chapter ${chNum} simulation`));
      document.body.appendChild(s);
    });
    return this.loadedClass9Scripts[chNum];
  },

  async openClass9Lab(chNum, initialModId = null) {
    const entry = this.chapterCatalogClass9.find(c => c.num === Number(chNum));
    if (!entry) return;

    this.closeMobileSidebar();
    this.activeClass = 9;
    sessionStorage.setItem('eduverse_class', '9');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeModule = 'animation';
    this.hideAllScreens();

    const scr = document.getElementById('screenModuleChapterLab');
    const mount = document.getElementById('mlEduVerseMount');
    if (scr) scr.classList.remove('hidden');
    if (mount) {
      mount.innerHTML = `<div style="padding:36px;text-align:center;color:var(--text-sub);font-weight:700;">Loading Class 9 • Chapter ${chNum}: ${entry.title}...</div>`;
    }

    try {
      await this.loadClass9Script(chNum);
      if (window.MathLabCore && mount) {
        MathLabCore.mount(mount, `9-${chNum}`, initialModId, {
          onBack: () => {
            if (window.Class9Engine) Class9Engine.stopQuizTimer();
            if (window.MathLabCore) MathLabCore.unmount();
            this.selectSubject('Maths');
          }
        });
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 9 / Mathematics / Part ${entry.part === 1 ? 'I' : 'II'} / ${chNum}. ${entry.title}`);
      this.syncUrlRoute();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Class 9 Chapter ${chNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.selectSubject('Maths')">&larr; Back to Class 9 – Ganita Manjari</button></div>`;
      }
    }
  },

  loadClass7Script(chNum) {
    const key = `7-${chNum}`;
    if (window.MathLabCore && window.MathLabCore.chapters && window.MathLabCore.chapters[key]) {
      return Promise.resolve();
    }
    if (this.loadedClass7Scripts[chNum]) {
      return this.loadedClass7Scripts[chNum];
    }
    this.loadedClass7Scripts[chNum] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `math-labs/class7/ch7_${chNum}.js?v=1.9`;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load Class 7 Chapter ${chNum} simulation`));
      document.body.appendChild(s);
    });
    return this.loadedClass7Scripts[chNum];
  },

  async openClass7Lab(chNum, initialModId = null) {
    const entry = this.chapterCatalogClass7.find(c => c.num === Number(chNum));
    if (!entry) return;

    this.closeMobileSidebar();
    this.activeClass = 7;
    sessionStorage.setItem('eduverse_class', '7');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeModule = 'animation';
    this.hideAllScreens();

    const scr = document.getElementById('screenModuleChapterLab');
    const mount = document.getElementById('mlEduVerseMount');
    if (scr) scr.classList.remove('hidden');
    if (mount) {
      mount.innerHTML = `<div style="padding:36px;text-align:center;color:var(--text-sub);font-weight:700;">Loading Class 7 Chapter ${chNum}: ${entry.title}...</div>`;
    }

    try {
      await this.loadClass7Script(chNum);
      if (window.MathLabCore && mount) {
        MathLabCore.mount(mount, `7-${chNum}`, initialModId, {
          onBack: () => {
            if (window.MathLabCore) MathLabCore.unmount();
            this.selectSubject('Maths');
          }
        });
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 7 / Mathematics / Part ${entry.part === 1 ? 'I' : 'II'} / ${chNum}. ${entry.title}`);
      this.syncUrlRoute();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Chapter ${chNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.selectSubject('Maths')">&larr; Back to Class 7 – Ganita Prakash</button></div>`;
      }
    }
  },

  loadClass8Script(chNum) {
    const key = `8-${chNum}`;
    if (window.MathLabCore && window.MathLabCore.chapters && window.MathLabCore.chapters[key]) {
      return Promise.resolve();
    }
    if (this.loadedClass8Scripts[chNum]) {
      return this.loadedClass8Scripts[chNum];
    }
    this.loadedClass8Scripts[chNum] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `math-labs/class8/ch8_${chNum}.js?v=1.1`;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load Class 8 Chapter ${chNum} simulation`));
      document.body.appendChild(s);
    });
    return this.loadedClass8Scripts[chNum];
  },

  async openClass8Lab(chNum, initialModId = null) {
    const entry = this.chapterCatalogClass8.find(c => c.num === Number(chNum));
    if (!entry) return;

    this.closeMobileSidebar();
    this.activeClass = 8;
    sessionStorage.setItem('eduverse_class', '8');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeModule = 'animation';
    this.hideAllScreens();

    const scr = document.getElementById('screenModuleChapterLab');
    const mount = document.getElementById('mlEduVerseMount');
    if (scr) scr.classList.remove('hidden');
    if (mount) {
      mount.innerHTML = `<div style="padding:36px;text-align:center;color:var(--text-sub);font-weight:700;">Loading Class 8 • Part ${entry.part === 1 ? 'I' : 'II'} Ch ${entry.displayNum}: ${entry.title}...</div>`;
    }

    try {
      await this.loadClass8Script(chNum);
      if (window.MathLabCore && mount) {
        MathLabCore.mount(mount, `8-${chNum}`, initialModId, {
          onBack: () => {
            if (window.MathLabCore) MathLabCore.unmount();
            this.selectSubject('Maths');
          }
        });
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 8 / Mathematics / Part ${entry.part === 1 ? 'I' : 'II'} / ${entry.displayNum}. ${entry.title}`);
      this.syncUrlRoute();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Class 8 Chapter ${entry.displayNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.selectSubject('Maths')">&larr; Back to Class 8 – Ganita Prakash</button></div>`;
      }
    }
  },

  loadChapterScript(chNum) {
    if (window.MathLabCore && window.MathLabCore.chapters && window.MathLabCore.chapters[String(chNum)]) {
      return Promise.resolve();
    }
    if (this.loadedChapterScripts[chNum]) {
      return this.loadedChapterScripts[chNum];
    }
    this.loadedChapterScripts[chNum] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `math-labs/chapters/ch${chNum}.js?v=1.2`;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load Chapter ${chNum} simulation`));
      document.body.appendChild(s);
    });
    return this.loadedChapterScripts[chNum];
  },

  async openChapterLab(chNum, initialModId = null) {
    const entry = this.chapterCatalog.find(c => c.num === Number(chNum));
    if (!entry || entry.kind !== 'lab') return;

    this.closeMobileSidebar();
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeModule = 'animation';
    this.hideAllScreens();

    const scr = document.getElementById('screenModuleChapterLab');
    const mount = document.getElementById('mlEduVerseMount');
    if (scr) scr.classList.remove('hidden');
    if (mount) {
      mount.innerHTML = `<div style="padding:36px;text-align:center;color:var(--text-sub);font-weight:700;">Loading Chapter ${chNum} Simulation Laboratory...</div>`;
    }

    try {
      await this.loadChapterScript(chNum);
      if (window.MathLabCore && mount) {
        MathLabCore.mount(mount, chNum, initialModId, {
          onBack: () => {
            if (window.MathLabCore) MathLabCore.unmount();
            this.selectSubject('Maths');
          }
        });
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 6 / Mathematics / Chapter ${chNum}: ${entry.shortTitle}`);
      this.syncUrlRoute();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Chapter ${chNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.selectSubject('Maths')">&larr; Back to Mathematics Chapters</button></div>`;
      }
    }
  },

  // =========================================================================
  // AUTHENTICATION: LOGIN & REGISTRATION (PW Style, No Auto-Fill)
  // =========================================================================
  showLogin() {
    if (this.bypassLoginForTesting) {
      document.body.classList.remove('on-login-view');
      this.goToSubjects();
      return;
    }
    document.body.classList.add('on-login-view');
    this.hideAllScreens();
    const loginEl = document.getElementById('screenLogin');
    if (loginEl) loginEl.classList.remove('hidden');
    this.updateBreadcrumb('Student Authentication Portal');

    // Ensure inputs start clean with zero auto-fill
    this.clearAuthInputs();
    this.setAuthMode('login');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  clearAuthInputs() {
    const nameInput = document.getElementById('loginStudentName');
    const emailInput = document.getElementById('loginStudentEmail');
    const passInput = document.getElementById('loginStudentPassword');
    if (nameInput) nameInput.value = '';
    if (emailInput) emailInput.value = '';
    if (passInput) passInput.value = '';
    const notice = document.getElementById('authNoticeBanner');
    if (notice) notice.classList.add('hidden');
  },

  setAuthMode(mode) {
    this.authMode = mode;
    const tabLogin = document.getElementById('tabAuthLogin');
    const tabRegister = document.getElementById('tabAuthRegister');
    const groupName = document.getElementById('groupStudentName');
    const inputName = document.getElementById('loginStudentName');
    const labelEmail = document.getElementById('labelStudentEmail');
    const heading = document.getElementById('authHeading');
    const subheading = document.getElementById('authSubheading');
    const btnSubmit = document.getElementById('btnAuthSubmit');
    const switchPrompt = document.getElementById('authSwitchPrompt');
    const btnSwitch = document.getElementById('btnSwitchAuth');

    if (mode === 'register') {
      if (tabLogin) tabLogin.classList.remove('active');
      if (tabRegister) tabRegister.classList.add('active');
      if (groupName) groupName.style.display = 'flex';
      if (inputName) inputName.required = true;
      if (labelEmail) labelEmail.innerHTML = 'Email Address <span class="req-star">*</span>';
      if (heading) heading.textContent = 'Create Your Student Account';
      if (subheading) subheading.textContent = 'Join EduVerse to access interactive geometry simulations, micro-lectures, and personalized assessments.';
      if (btnSubmit) btnSubmit.innerHTML = '<span>Create Account & Enter Lab &rarr;</span>';
      if (switchPrompt) switchPrompt.textContent = 'Already have an account?';
      if (btnSwitch) btnSwitch.innerHTML = 'Sign In here &rarr;';
    } else {
      if (tabLogin) tabLogin.classList.add('active');
      if (tabRegister) tabRegister.classList.remove('active');
      if (groupName) groupName.style.display = 'none';
      if (inputName) inputName.required = false;
      if (labelEmail) labelEmail.innerHTML = 'Email Address or Username <span class="req-star">*</span>';
      if (heading) heading.textContent = 'Welcome to EduVerse';
      if (subheading) subheading.textContent = 'Sign in with your email or username to access interactive laboratory simulations and real-time assessments.';
      if (btnSubmit) btnSubmit.innerHTML = '<span>Sign In & Enter Learning Lab &rarr;</span>';
      if (switchPrompt) switchPrompt.textContent = 'First time visiting EduVerse?';
      if (btnSwitch) btnSwitch.innerHTML = 'Create an Account &rarr;';
    }
  },

  toggleAuthMode() {
    this.setAuthMode(this.authMode === 'login' ? 'register' : 'login');
  },

  setLoginGrade(grade) {
    this.selectedLoginGrade = grade;
    for (let g = 6; g <= 10; g++) {
      const card = document.getElementById(`loginCard_${g}`);
      if (card) {
        if (g === grade) card.classList.add('active');
        else card.classList.remove('active');
      }
    }
  },

  async handleAuthSubmit(e) {
    if (e) e.preventDefault();

    const nameInput = document.getElementById('loginStudentName');
    const emailInput = document.getElementById('loginStudentEmail');
    const passInput = document.getElementById('loginStudentPassword');
    const btnSubmit = document.getElementById('btnAuthSubmit');

    const email = emailInput ? emailInput.value.trim() : '';
    const password = passInput ? passInput.value.trim() : '';
    const classGrade = this.selectedLoginGrade || 6;

    if (!email || !password) {
      this.showAuthNotice('Please fill in both email/username and password.', 'error');
      return;
    }

    const originalBtnText = btnSubmit ? btnSubmit.innerHTML : '<span>Submit</span>';
    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = '<span>Verifying credentials...</span>';
    }

    try {
      if (this.authMode === 'register') {
        const fullName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : '';
        if (!fullName) {
          this.showAuthNotice('Please enter your full name to register.', 'error');
          if (btnSubmit) {
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = originalBtnText;
          }
          return;
        }

        // Call backend registration endpoint (saved to SQLite database)
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: fullName,
            email: email,
            password: password,
            grade: classGrade
          })
        });

        const data = await res.json();
        if (!res.ok) {
          this.showAuthNotice(data.error || 'Registration failed. Please check details.', 'error');
          if (btnSubmit) {
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = originalBtnText;
          }
          return;
        }

        // Registration successful! Log in new user
        this.showAuthNotice(`Registration successful! Welcome, ${data.user.name}.`, 'success');
        this.studentName = data.user.name;
        this.studentEmail = data.user.email;
        this.activeClass = data.user.grade || classGrade;

        sessionStorage.setItem('eduverse_auth', 'true');
        sessionStorage.setItem('eduverse_student', this.studentName);
        sessionStorage.setItem('eduverse_email', this.studentEmail);
        sessionStorage.setItem('eduverse_class', String(this.activeClass));

        this.updateUserProfile();
        if (window.adaptiveQuiz) {
          adaptiveQuiz.refreshTelemetry();
        }

        setTimeout(() => {
          this.goToSubjects();
        }, 400);

      } else {
        // Log In mode: Strictly verify against database users table!
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identifier: email,
            password: password
          })
        });

        const data = await res.json();
        if (!res.ok) {
          // STRICTLY PREVENT LOGIN: User does not exist or password mismatch
          this.showAuthNotice(data.error || 'Invalid credentials. User not found or incorrect password.', 'error');
          if (passInput) {
            passInput.classList.add('input-error-shake');
            setTimeout(() => passInput.classList.remove('input-error-shake'), 600);
          }
          if (btnSubmit) {
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = originalBtnText;
          }
          return; // STOP! DO NOT NAVIGATE OR LOG IN!
        }

        // Login verified successfully from database!
        this.showAuthNotice(`Welcome back, ${data.user.name}!`, 'success');
        this.studentName = data.user.name;
        this.studentEmail = data.user.email;
        this.activeClass = data.user.grade || classGrade;

        sessionStorage.setItem('eduverse_auth', 'true');
        sessionStorage.setItem('eduverse_student', this.studentName);
        sessionStorage.setItem('eduverse_email', this.studentEmail);
        sessionStorage.setItem('eduverse_class', String(this.activeClass));

        this.updateUserProfile();
        if (window.adaptiveQuiz) {
          adaptiveQuiz.refreshTelemetry();
        }

        setTimeout(() => {
          this.goToSubjects();
        }, 400);
      }
    } catch (err) {
      console.warn('Backend unavailable, running in client demo mode:', err);
      // Demo / Vercel In-Browser Authentication Handler
      const preseeded = [
        { name: 'apar saran', email: 'apar@eduverse.org', password: 'apar123', grade: 6 },
        { name: 'apar saran1721', email: 'aparsaran1721@eduverse.org', password: 'apar123', grade: 6 },
        { name: 'Aarav Sharma', email: 'aarav@eduverse.org', password: 'aarav123', grade: 6 }
      ];

      let stored = [];
      try {
        stored = JSON.parse(localStorage.getItem('eduverse_demo_students') || '[]');
      } catch (_) { stored = []; }

      const allUsers = [...preseeded, ...stored];

      if (this.authMode === 'register') {
        const fullName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : '';
        if (!fullName) {
          this.showAuthNotice('Please enter your full name to register.', 'error');
          return;
        }

        const exists = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase() || u.name.toLowerCase() === fullName.toLowerCase());
        if (exists) {
          this.showAuthNotice('An account with this email or name already exists. Please sign in.', 'error');
          return;
        }

        const newUser = { name: fullName, email: email, password: password, grade: classGrade };
        stored.push(newUser);
        localStorage.setItem('eduverse_demo_students', JSON.stringify(stored));

        this.showAuthNotice('Account created! Welcome, ' + fullName + '.', 'success');
        this.studentName = fullName;
        this.studentEmail = email;
        this.activeClass = classGrade;

        sessionStorage.setItem('eduverse_auth', 'true');
        sessionStorage.setItem('eduverse_student', this.studentName);
        sessionStorage.setItem('eduverse_email', this.studentEmail);
        sessionStorage.setItem('eduverse_class', String(this.activeClass));

        this.updateUserProfile();
        if (window.adaptiveQuiz) adaptiveQuiz.refreshTelemetry();
        setTimeout(() => this.goToSubjects(), 350);
      } else {
        const match = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase() || u.name.toLowerCase() === email.toLowerCase());
        if (!match) {
          this.showAuthNotice('Account ' + email + ' not found. Please verify details or click Create Account first.', 'error');
          if (passInput) {
            passInput.classList.add('input-error-shake');
            setTimeout(() => passInput.classList.remove('input-error-shake'), 600);
          }
          return;
        }

        if (match.password !== password) {
          this.showAuthNotice('Incorrect password. Please verify and try again.', 'error');
          if (passInput) {
            passInput.classList.add('input-error-shake');
            setTimeout(() => passInput.classList.remove('input-error-shake'), 600);
          }
          return;
        }

        this.showAuthNotice('Welcome back, ' + match.name + '!', 'success');
        this.studentName = match.name;
        this.studentEmail = match.email;
        this.activeClass = match.grade || classGrade;

        sessionStorage.setItem('eduverse_auth', 'true');
        sessionStorage.setItem('eduverse_student', this.studentName);
        sessionStorage.setItem('eduverse_email', this.studentEmail);
        sessionStorage.setItem('eduverse_class', String(this.activeClass));

        this.updateUserProfile();
        if (window.adaptiveQuiz) adaptiveQuiz.refreshTelemetry();
        setTimeout(() => this.goToSubjects(), 350);
      }
    } finally {
      if (btnSubmit) {
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = originalBtnText;
      }
    }
  },

  showAuthNotice(msg, type = 'error') {
    const banner = document.getElementById('authNoticeBanner');
    if (!banner) return;
    banner.textContent = msg;
    banner.className = `auth-notice-banner ${type}`;
    banner.classList.remove('hidden');
  },

  updateUserProfile() {
    const sidebarName = document.getElementById('sidebarUserName');
    if (sidebarName) sidebarName.textContent = `${this.studentName} !`;

    const navUser = document.getElementById('userNameDisplay');
    if (navUser) navUser.textContent = this.studentName;

    const heroName = document.getElementById('welcomeHeroName');
    if (heroName) heroName.textContent = `${this.studentName} !`;

    const telemetryName = document.getElementById('telemetryStudentName');
    if (telemetryName) telemetryName.textContent = `Student: ${this.studentName}`;
  },

  logout() {
    sessionStorage.removeItem('eduverse_auth');
    sessionStorage.removeItem('eduverse_student');
    sessionStorage.removeItem('eduverse_email');
    sessionStorage.removeItem('eduverse_class');
    this.studentName = '';
    this.studentEmail = '';
    this.pauseAllVideos();
    this.showLogin();
  },

  pauseAllVideos() {
    for (let i = 1; i <= 6; i++) {
      const v = document.getElementById(`conceptVideoPlayer_${i}`);
      if (v && !v.paused) v.pause();
    }
  },

  // =========================================================================
  // STEP 1: CLASS LEVEL (Drawing 1: Left: Class 6 | Right: Subjects)
  // =========================================================================
  goToSubjects() {
    this.closeMobileSidebar();
    this.activeSubject = null;
    this.activeChapter = null;
    this.activeModule = null;

    document.body.classList.remove('on-login-view');
    this.hideAllScreens();
    const scr = document.getElementById('screenSubjectSelect');
    if (scr) scr.classList.remove('hidden');

    const badge = document.getElementById('subjScreenBadge');
    const heading = document.getElementById('subjScreenHeading');
    const mathsStatus = document.getElementById('subjMathsStatusBadge');
    const mathsDesc = document.getElementById('subjMathsDesc');
    const mathsBtn = document.getElementById('subjMathsBtn');
    if (this.activeClass === 10) {
      if (badge) badge.textContent = 'CLASS 10 CBSE • NCERT MATHEMATICS (ALL 14 CHAPTERS)';
      if (heading) heading.textContent = 'Class 10 Subjects';
      if (mathsStatus) {
        mathsStatus.textContent = '14 Interactive Labs + Adaptive Quizzes Ready';
        mathsStatus.classList.remove('badge-soon');
      }
      if (mathsDesc) mathsDesc.textContent = 'Complete CBSE/NCERT Class 10 Mathematics: Step-by-Step Teaching, Formula Derivations, Proof Tutors, Bilingual EN/हिंदी Mode & 280+ Adaptive Quiz Questions.';
      if (mathsBtn) mathsBtn.innerHTML = 'Open Class 10 Mathematics &rarr;';
    } else if (this.activeClass === 9) {
      if (badge) badge.textContent = 'CLASS 9 CBSE • GANITA MANJARI (PART I + PART II)';
      if (heading) heading.textContent = 'Class 9 Subjects';
      if (mathsStatus) {
        mathsStatus.textContent = '14 Interactive Labs + Quizzes Ready';
        mathsStatus.classList.remove('badge-soon');
      }
      if (mathsDesc) mathsDesc.textContent = 'NCERT Class 9 Ganita Manjari (Part I & Part II). Explore all 14 interactive labs with Explore, Guided Learn, Challenge, Quizzes & XP mastery.';
      if (mathsBtn) mathsBtn.innerHTML = 'Open Class 9 – Ganita Manjari &rarr;';
    } else if (this.activeClass === 8) {
      if (badge) badge.textContent = 'CLASS 8 CBSE • GANITA PRAKASH (PART I + PART II)';
      if (heading) heading.textContent = 'Class 8 Subjects';
      if (mathsStatus) {
        mathsStatus.textContent = '14 Interactive Labs Ready';
        mathsStatus.classList.remove('badge-soon');
      }
      if (mathsDesc) mathsDesc.textContent = 'NCERT Class 8 Ganita Prakash (Part I & Part II). Explore all 14 interactive laboratories covering squares/cubes, powers, quadrilaterals, identities, Pythagoras, fractals, ratios & area.';
      if (mathsBtn) mathsBtn.innerHTML = 'Open Class 8 – Ganita Prakash &rarr;';
    } else if (this.activeClass === 7) {
      if (badge) badge.textContent = 'CLASS 7 CBSE • GANITA PRAKASH (PART I + PART II)';
      if (heading) heading.textContent = 'Class 7 Subjects';
      if (mathsStatus) {
        mathsStatus.textContent = '15 Interactive Labs Ready';
        mathsStatus.classList.remove('badge-soon');
      }
      if (mathsDesc) mathsDesc.textContent = 'NCERT Class 7 Ganita Prakash (Part I & Part II). Explore all 15 hands-on interactive mathematics simulation laboratories across numbers, algebra, geometry, fractions, decimals & data.';
      if (mathsBtn) mathsBtn.innerHTML = 'Open Class 7 – Ganita Prakash &rarr;';
    } else if (this.activeClass === 6) {
      if (badge) badge.textContent = 'CLASS 6 CBSE • GANITA PRAKASH';
      if (heading) heading.textContent = 'Class 6 Subjects';
      if (mathsStatus) {
        mathsStatus.textContent = '10 Interactive Labs Ready';
        mathsStatus.classList.remove('badge-soon');
      }
      if (mathsDesc) mathsDesc.textContent = 'NCERT Ganita Prakash. Explore interactive simulation laboratories, dynamic geometric models, Dream Garden Project, and 60s interactive quizzes.';
      if (mathsBtn) mathsBtn.innerHTML = 'Select Subject &rarr;';
    } else {
      if (badge) badge.textContent = `CLASS ${this.activeClass} CBSE • NCERT`;
      if (heading) heading.textContent = `Class ${this.activeClass} Subjects`;
      if (mathsStatus) {
        mathsStatus.textContent = 'Coming Soon';
        mathsStatus.classList.add('badge-soon');
      }
      if (mathsDesc) mathsDesc.textContent = `Class ${this.activeClass} Mathematics interactive modules are currently in preparation. Explore Class 6 and Class 7 Ganita Prakash labs now.`;
      if (mathsBtn) mathsBtn.innerHTML = 'View Status &rarr;';
    }

    this.renderLeftSidebar();
    this.syncUrlRoute();
    this.updateBreadcrumb(`Class ${this.activeClass} / Subjects`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // Switch between Class 6, 7, 8, 9, 10
  switchClass(classNum) {
    this.activeClass = classNum;
    sessionStorage.setItem('eduverse_class', String(classNum));
    this.goToSubjects();
  },

  // =========================================================================
  // STEP 2: SUBJECT LEVEL (Drawing 2: Left: Class 6 + Maths | Right: Chapters)
  // =========================================================================
  selectSubject(subjectName) {
    this.activeSubject = subjectName;
    this.activeChapter = null;
    this.activeModule = null;

    this.hideAllScreens();
    const scr = document.getElementById('screenChapterSelect');
    if (scr) scr.classList.remove('hidden');

    const tagEl = document.getElementById('chapterSelectTagBadge');
    const titleEl = document.getElementById('chapterSelectHeaderTitle');
    const subEl = document.getElementById('chapterSelectSubHeading');

    const container = document.getElementById('chapterSelectContainer');
    if (container) {
      if (this.activeClass === 10 && subjectName === 'Maths') {
        if (tagEl) tagEl.textContent = 'CLASS 10 • CBSE / NCERT MATHEMATICS • ALL 14 CHAPTERS';
        if (titleEl) titleEl.textContent = 'Class 10 – NCERT Mathematics';
        if (subEl) subEl.textContent = 'All 14 CBSE Class 10 Chapters with Explore, Learn Step-by-Step, Independent Challenges, Interactive Proof Tutors, Formula Cards, Bilingual EN/हिंदी Switch & 280+ Adaptive Quiz Questions.';

        const renderCard10 = ch => `
          <div class="card-chapter-primary" role="button" tabindex="0"
            onclick="app.openClass10Lab(${ch.num})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openClass10Lab(${ch.num});}">
            <div class="ch-badge-row">
              <span class="ch-badge-live">${ch.icon} Chapter ${ch.num}</span>
              <span class="ch-badge-status">${ch.modulesCount}</span>
            </div>
            <h3 class="ch-primary-title">${ch.num}. ${ch.title}</h3>
            <p class="ch-primary-desc">${ch.desc}</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">Part ${ch.part === 1 ? 'I' : 'II'} • Step-by-Step Lab + Adaptive Quiz</span>
              <span class="btn-open-ch">Open Lab &rarr;</span>
            </div>
          </div>
        `;

        const part1 = this.chapterCatalogClass10.filter(c => c.part === 1);
        const part2 = this.chapterCatalogClass10.filter(c => c.part === 2);

        container.innerHTML = `
          <div class="ml-parts-stack">
            <section class="ml-part-section" aria-label="Part I Chapters 1 to 7">
              <div class="ml-part-header">
                <div class="ml-part-title-wrap">
                  <span class="ml-part-badge">Part I</span>
                  <h2 class="ml-part-title">Algebra, Numbers, Sequences &amp; Geometry (Ch 1–7)</h2>
                </div>
                <span class="ml-part-count">7 Interactive Laboratories</span>
              </div>
              <div class="chapters-hub-grid">
                ${part1.map(renderCard10).join('')}
              </div>
            </section>

            <section class="ml-part-section" aria-label="Part II Chapters 8 to 14">
              <div class="ml-part-header">
                <div class="ml-part-title-wrap">
                  <span class="ml-part-badge part2">Part II</span>
                  <h2 class="ml-part-title">Trigonometry, Circles, 3D Mensuration, Stats &amp; Probability (Ch 8–14)</h2>
                </div>
                <span class="ml-part-count">7 Interactive Laboratories</span>
              </div>
              <div class="chapters-hub-grid">
                ${part2.map(renderCard10).join('')}
              </div>
            </section>
          </div>
        `;
      } else if (this.activeClass === 9 && subjectName === 'Maths') {
        if (tagEl) tagEl.textContent = 'CLASS 9 • GANITA MANJARI • PART I + PART II';
        if (titleEl) titleEl.textContent = 'Class 9 – Ganita Manjari';
        if (subEl) subEl.textContent = 'All 14 NCERT Class 9 Mathematics chapters with Explore, Guided Learn, Challenge, Chapter Quizzes, and XP Mastery across Part I (Chapters 1–8) and Part II (Chapters 9–14).';

        const renderCard9 = ch => `
          <div class="card-chapter-primary" role="button" tabindex="0"
            onclick="app.openClass9Lab(${ch.num})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openClass9Lab(${ch.num});}">
            <div class="ch-badge-row">
              <span class="ch-badge-live">${ch.icon} Chapter ${ch.num}</span>
              <span class="ch-badge-status">${ch.modulesCount}</span>
            </div>
            <h3 class="ch-primary-title">${ch.num}. ${ch.title}</h3>
            <p class="ch-primary-desc">${ch.desc}</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">Part ${ch.part === 1 ? 'I' : 'II'} • Interactive Simulation + Quiz</span>
              <span class="btn-open-ch">Open Lab &rarr;</span>
            </div>
          </div>
        `;

        const part1 = this.chapterCatalogClass9.filter(c => c.part === 1);
        const part2 = this.chapterCatalogClass9.filter(c => c.part === 2);

        container.innerHTML = `
          <div class="ml-parts-stack">
            <section class="ml-part-section" aria-label="Part I Chapters 1 to 8">
              <div class="ml-part-header">
                <div class="ml-part-title-wrap">
                  <span class="ml-part-badge">Part I</span>
                  <h2 class="ml-part-title">Part I — Chapters 1 to 8</h2>
                </div>
                <span class="ml-part-count">8 Interactive Laboratories</span>
              </div>
              <div class="chapters-hub-grid">
                ${part1.map(renderCard9).join('')}
              </div>
            </section>

            <section class="ml-part-section" aria-label="Part II Chapters 9 to 14">
              <div class="ml-part-header">
                <div class="ml-part-title-wrap">
                  <span class="ml-part-badge part2">Part II</span>
                  <h2 class="ml-part-title">Part II — Chapters 9 to 14</h2>
                </div>
                <span class="ml-part-count">6 Interactive Laboratories</span>
              </div>
              <div class="chapters-hub-grid">
                ${part2.map(renderCard9).join('')}
              </div>
            </section>
          </div>
        `;
      } else if (this.activeClass === 8 && subjectName === 'Maths') {
        if (tagEl) tagEl.textContent = 'CLASS 8 • GANITA PRAKASH • PART I + PART II';
        if (titleEl) titleEl.textContent = 'Class 8 – Ganita Prakash';
        if (subEl) subEl.textContent = 'All 14 NCERT Class 8 Mathematics simulation laboratories organised in exact textbook order across Part I (7 Chapters) and Part II (7 Chapters).';

        const renderCard8 = ch => `
          <div class="card-chapter-primary" role="button" tabindex="0"
            onclick="app.openClass8Lab(${ch.num})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openClass8Lab(${ch.num});}">
            <div class="ch-badge-row">
              <span class="ch-badge-live">${ch.icon} Part ${ch.part === 1 ? 'I' : 'II'} • Ch ${ch.displayNum}</span>
              <span class="ch-badge-status">${ch.modulesCount}</span>
            </div>
            <h3 class="ch-primary-title">${ch.displayNum}. ${ch.title}</h3>
            <p class="ch-primary-desc">${ch.desc}</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">Part ${ch.part === 1 ? 'I' : 'II'} • Interactive Simulation Lab</span>
              <span class="btn-open-ch">Open Simulation &rarr;</span>
            </div>
          </div>
        `;

        const part1 = this.chapterCatalogClass8.filter(c => c.part === 1);
        const part2 = this.chapterCatalogClass8.filter(c => c.part === 2);

        container.innerHTML = `
          <div class="ml-parts-stack">
            <section class="ml-part-section" aria-label="Part I Chapters 1 to 7">
              <div class="ml-part-header">
                <div class="ml-part-title-wrap">
                  <span class="ml-part-badge">Part I</span>
                  <h2 class="ml-part-title">Part I — 7 Chapters</h2>
                </div>
                <span class="ml-part-count">7 Simulation Laboratories</span>
              </div>
              <div class="chapters-hub-grid">
                ${part1.map(renderCard8).join('')}
              </div>
            </section>

            <section class="ml-part-section" aria-label="Part II Chapters 1 to 7">
              <div class="ml-part-header">
                <div class="ml-part-title-wrap">
                  <span class="ml-part-badge part2">Part II</span>
                  <h2 class="ml-part-title">Part II — 7 Chapters</h2>
                </div>
                <span class="ml-part-count">7 Simulation Laboratories</span>
              </div>
              <div class="chapters-hub-grid">
                ${part2.map(renderCard8).join('')}
              </div>
            </section>
          </div>
        `;
      } else if (this.activeClass === 7 && subjectName === 'Maths') {
        if (tagEl) tagEl.textContent = 'CLASS 7 • GANITA PRAKASH • PART I + PART II';
        if (titleEl) titleEl.textContent = 'Class 7 – Ganita Prakash';
        if (subEl) subEl.textContent = 'All 15 NCERT Class 7 Mathematics simulation laboratories organised in textbook order across Part I (Chapters 1–8) and Part II (Chapters 9–15).';

        const renderCard7 = ch => `
          <div class="card-chapter-primary" role="button" tabindex="0"
            onclick="app.openClass7Lab(${ch.num})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openClass7Lab(${ch.num});}">
            <div class="ch-badge-row">
              <span class="ch-badge-live">${ch.icon} Chapter ${ch.num}</span>
              <span class="ch-badge-status">${ch.modulesCount}</span>
            </div>
            <h3 class="ch-primary-title">${ch.num}. ${ch.title}</h3>
            <p class="ch-primary-desc">${ch.desc}</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">Part ${ch.part === 1 ? 'I' : 'II'} • Interactive Simulation Lab</span>
              <span class="btn-open-ch">Open Simulation &rarr;</span>
            </div>
          </div>
        `;

        const part1 = this.chapterCatalogClass7.filter(c => c.part === 1);
        const part2 = this.chapterCatalogClass7.filter(c => c.part === 2);

        container.innerHTML = `
          <div class="ml-parts-stack">
            <section class="ml-part-section" aria-label="Part I Chapters 1 to 8">
              <div class="ml-part-header">
                <div class="ml-part-title-wrap">
                  <span class="ml-part-badge">Part I</span>
                  <h2 class="ml-part-title">Part I — Chapters 1 to 8</h2>
                </div>
                <span class="ml-part-count">8 Simulation Laboratories</span>
              </div>
              <div class="chapters-hub-grid">
                ${part1.map(renderCard7).join('')}
              </div>
            </section>

            <section class="ml-part-section" aria-label="Part II Chapters 9 to 15">
              <div class="ml-part-header">
                <div class="ml-part-title-wrap">
                  <span class="ml-part-badge part2">Part II</span>
                  <h2 class="ml-part-title">Part II — Chapters 9 to 15</h2>
                </div>
                <span class="ml-part-count">7 Simulation Laboratories</span>
              </div>
              <div class="chapters-hub-grid">
                ${part2.map(renderCard7).join('')}
              </div>
            </section>
          </div>
        `;
      } else if (this.activeClass === 6 && subjectName === 'Maths') {
        if (tagEl) tagEl.textContent = 'CLASS 6 • MATHEMATICS';
        if (titleEl) titleEl.textContent = 'Class 6 • Mathematics Chapters';
        if (subEl) subEl.textContent = 'Select a chapter below to access video micro-lessons, interactive geometry simulations, Dream Garden challenges, and interactive quizzes.';
        container.innerHTML = `
          <div class="chapters-hub-grid">
            ${this.chapterCatalog.map(ch => {
              const isExisting = ch.kind !== 'lab';
              const clickExpr = ch.kind === 'lab'
                ? `app.openChapterLab(${ch.num})`
                : `app.openChapter('${ch.key}')`;
              const statusTxt = isExisting ? ch.modulesCount : ch.modulesCount;
              const actionTxt = ch.kind === 'lab' ? 'Open Simulation Lab &rarr;' : 'Open Chapter &rarr;';
              return `
                <div class="card-chapter-primary" onclick="${clickExpr}">
                  <div class="ch-badge-row">
                    <span class="ch-badge-live">${ch.icon} NCERT Chapter ${ch.num}</span>
                    <span class="ch-badge-status">${statusTxt}</span>
                  </div>
                  <h2 class="ch-primary-title">${ch.key}</h2>
                  <p class="ch-primary-desc">${ch.desc}</p>
                  <div class="ch-primary-footer">
                    <span class="ch-modules-count">${isExisting ? 'Existing Complete Chapter' : 'Interactive Math Simulation Lab'}</span>
                    <span class="btn-open-ch">${actionTxt}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (this.activeClass > 9) {
        if (tagEl) tagEl.textContent = `CLASS ${this.activeClass} • ${subjectName.toUpperCase()}`;
        if (titleEl) titleEl.textContent = `Class ${this.activeClass} • ${subjectName === 'Maths' ? 'Mathematics' : subjectName}`;
        container.innerHTML = `
          <div class="card-chapter-empty">
            <div class="empty-icon">📚</div>
            <h3>Class ${this.activeClass} Curriculum in Preparation</h3>
            <p>Class ${this.activeClass} interactive modules will be added soon. Classes 6, 7, 8 &amp; 9 are live!</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <button class="btn-back-inline" onclick="app.switchClass(6)">&larr; Class 6</button>
              <button class="btn-back-inline" onclick="app.switchClass(7)">Class 7</button>
              <button class="btn-back-inline" onclick="app.switchClass(8)">Class 8</button>
              <button class="btn-back-inline" onclick="app.switchClass(9)">Class 9 &rarr;</button>
            </div>
          </div>
        `;
      } else {
        if (tagEl) tagEl.textContent = `CLASS ${this.activeClass} • SCIENCE`;
        if (titleEl) titleEl.textContent = `Class ${this.activeClass} • Science`;
        container.innerHTML = `
          <div class="card-chapter-empty">
            <div class="empty-icon">🔬</div>
            <h3>Science Modules Coming Soon</h3>
            <p>Class ${this.activeClass} Science (Curiosity) interactive chapters are currently in preparation.</p>
            <button class="btn-back-inline" onclick="app.selectSubject('Maths')">&larr; Switch to Mathematics</button>
          </div>
        `;
      }
    }

    this.renderLeftSidebar();
    this.syncUrlRoute();
    this.updateBreadcrumb(`Class ${this.activeClass} / ${subjectName}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // =========================================================================
  // STEP 3: CHAPTER LEVEL (Drawing 3: Left: Class 6 + Maths + Ch 6 | Right: 3 Options)
  // =========================================================================
  openChapter(chName) {
    this.closeMobileSidebar();
    this.activeChapter = chName;
    this.activeModule = 'modules';

    const isCh2 = chName.includes('Lines and Angles');
    const badge = document.getElementById('chapterModBadge');
    const heading = document.getElementById('chapterModHeading');
    const sub = document.getElementById('chapterModSub');
    const grid = document.getElementById('chapterModulesGrid');

    if (badge) badge.textContent = isCh2 ? 'NCERT CHAPTER 2 • GANITA PRAKASH' : 'NCERT CHAPTER 6 • GANITA PRAKASH';
    if (heading) heading.textContent = chName;
    if (sub) sub.textContent = isCh2
      ? 'Explore Lines & Angles in the exact learning sequence (Simulation Lab live now; Videos, Game & Quizzes coming next):'
      : 'Choose a learning module below to begin:';

    if (grid) {
      if (isCh2) {
        grid.innerHTML = `
          <div class="card-module-option" onclick="app.showChapter2ComingSoon('Concept Video')">
            <div class="mod-icon-badge mod-video-bg">▶️</div>
            <span class="mod-num-tag">OPTION 1 • COMING SOON</span>
            <h2 class="mod-title">Concept Video</h2>
            <p class="mod-desc">Chapter 2 micro-lecture videos on points, lines, rays, angles &amp; protractor measurement will be added next.</p>
            <div class="mod-btn-action"><span>Video Lectures Coming Soon</span></div>
          </div>

          <div class="card-module-option active-glow" onclick="app.openModule('animation')">
            <div class="mod-icon-badge mod-sim-bg">📐</div>
            <span class="mod-num-tag">OPTION 2 • LIVE LAB</span>
            <h2 class="mod-title">Animation (Simulation)</h2>
            <p class="mod-desc">LINES &amp; ANGLES LAB! 12 hands-on geometry simulations covering points, rays, rotating arms, special angles, virtual protractor &amp; more.</p>
            <div class="mod-btn-action"><span>Launch Lines &amp; Angles Lab &rarr;</span></div>
          </div>

          <div class="card-module-option" onclick="app.showChapter2ComingSoon('Interactive Game')">
            <div class="mod-icon-badge" style="background: linear-gradient(135deg, #10b981, #059669); color: #fff;">🎮</div>
            <span class="mod-num-tag" style="color: #10b981;">MODULE 3 • COMING SOON</span>
            <h2 class="mod-title">Angles Interactive Game</h2>
            <p class="mod-desc">2D interactive geometry mission game for Lines &amp; Angles will follow after Simulation and Quizzes.</p>
            <div class="mod-btn-action"><span>Game Coming Soon</span></div>
          </div>

          <div class="card-module-option" onclick="app.showChapter2ComingSoon('Quizzes')">
            <div class="mod-icon-badge mod-quiz-bg">📝</div>
            <span class="mod-num-tag">MODULE 4 • COMING SOON</span>
            <h2 class="mod-title">Quizzes</h2>
            <p class="mod-desc">Chapter 2 interactive 60-second assessment questions will be added next.</p>
            <div class="mod-btn-action"><span>Quizzes Coming Soon</span></div>
          </div>
        `;
      } else {
        grid.innerHTML = `
          <div class="card-module-option" onclick="app.openModule('video')">
            <div class="mod-icon-badge mod-video-bg">▶️</div>
            <span class="mod-num-tag">OPTION 1</span>
            <h2 class="mod-title">Concept Video</h2>
            <p class="mod-desc">Watch visual video lectures on boundary length and tile surface area before launching the simulation.</p>
            <div class="mod-btn-action"><span>Open Video Lectures &rarr;</span></div>
          </div>

          <div class="card-module-option active-glow" onclick="app.openModule('animation')">
            <div class="mod-icon-badge mod-sim-bg">🔬</div>
            <span class="mod-num-tag">OPTION 2 • LIVE LAB</span>
            <h2 class="mod-title">Animation (Simulation)</h2>
            <p class="mod-desc">Hands-on Virtual Math Lab! Input any dimensions, watch dynamic unit-grid scaling, and step-by-step formula derivations.</p>
            <div class="mod-btn-action"><span>Launch Interactive Lab &rarr;</span></div>
          </div>

          <div class="card-module-option active-glow" onclick="app.openModule('garden')">
            <div class="mod-icon-badge" style="background: linear-gradient(135deg, #10b981, #059669); color: #fff;">🏡</div>
            <span class="mod-num-tag" style="color: #10b981;">MODULE 3 • INTERACTIVE 2D GAME</span>
            <h2 class="mod-title">Dream Garden Project</h2>
            <p class="mod-desc">Build, Explore & Learn! Play 6 interactive Area &amp; Perimeter garden games, solve challenges A–F &amp; design your own dream garden.</p>
            <div class="mod-btn-action"><span>Play Dream Garden &rarr;</span></div>
          </div>

          <div class="card-module-option" onclick="app.openModule('quizzes')">
            <div class="mod-icon-badge mod-quiz-bg">📝</div>
            <span class="mod-num-tag">MODULE 4 • ASSESSMENT</span>
            <h2 class="mod-title">Quizzes</h2>
            <p class="mod-desc">20 smart questions with real-time progression, speed-accuracy scoring, and step-by-step visual solutions.</p>
            <div class="mod-btn-action"><span>Start Quiz &rarr;</span></div>
          </div>
        `;
      }
    }

    this.hideAllScreens();
    const scr = document.getElementById('screenChapterModules');
    if (scr) scr.classList.remove('hidden');

    this.renderLeftSidebar();
    this.updateBreadcrumb(`Class ${this.activeClass} / ${this.activeSubject || 'Mathematics'} / ${isCh2 ? 'Lines & Angles' : 'Perimeter & Area'}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  showChapter2ComingSoon(partName) {
    const sub = document.getElementById('chapterModSub');
    if (sub) {
      sub.innerHTML = `<strong style="color: var(--accent-cyan);">Chapter 2 ${partName}</strong> will be added soon! Click <strong>Animation (Simulation)</strong> below to explore <strong>LINES &amp; ANGLES LAB</strong> right now.`;
    }
  },

  // =========================================================================
  // STEP 4: CHAPTER MODULES (Concept Video, Animation, Game, Quizzes)
  // =========================================================================
  openModule(moduleName) {
    this.activeModule = moduleName;
    this.closeMobileSidebar();
    this.hideAllScreens();

    const isCh2 = (this.activeChapter || '').includes('Lines and Angles');

    if (isCh2) {
      if (moduleName === 'animation') {
        const scr = document.getElementById('screenModuleLinesAngles');
        if (scr) scr.classList.remove('hidden');
        this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Lines & Angles / Animation (Lines & Angles Lab)`);
        if (window.LinesAnglesLab) {
          LinesAnglesLab.init('#laEduVerseMount');
        }
      } else {
        this.openChapter('Chapter 2: Lines and Angles');
        this.showChapter2ComingSoon(moduleName === 'video' ? 'Concept Video' : moduleName === 'garden' ? 'Interactive Game' : 'Quizzes');
        return;
      }
      this.renderLeftSidebar();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (moduleName === 'video') {
      const scr = document.getElementById('screenModuleVideo');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Concepts 1–6 Video Lessons`);
    } else if (moduleName === 'animation') {
      const scr = document.getElementById('screenModuleAnimation');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Animation (Virtual Lab)`);
      setTimeout(() => {
        if (window.mathLab) {
          mathLab.adjustCanvasSize();
          mathLab.calculate();
        }
      }, 50);
    } else if (moduleName === 'quizzes') {
      const scr = document.getElementById('screenModuleQuiz');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Quizzes`);
      if (window.adaptiveQuiz) adaptiveQuiz.init();
    } else if (moduleName === 'garden') {
      if (!this.activeSubject) this.activeSubject = 'Maths';
      if (!this.activeChapter) this.activeChapter = 'Chapter 6: Perimeter and Area';
      const scr = document.getElementById('screenModuleDreamGarden');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Dream Garden Project`);
      // #dg auto-initializes via dream-garden/js/main.js
    }

    this.renderLeftSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // =========================================================================
  // CONCEPTS 1 TO 6 INLINE ACCORDION (No Flashing, Plays INSIDE the Card)
  // =========================================================================
  toggleConceptAccordion(conceptId) {
    const targetCard = document.getElementById(`conceptCard_${conceptId}`);
    const targetBody = document.getElementById(`conceptBody_${conceptId}`);
    const targetChevron = document.getElementById(`chevronIcon_${conceptId}`);
    const targetVideo = document.getElementById(`conceptVideoPlayer_${conceptId}`);
    if (!targetCard || !targetBody) return;

    const isAlreadyOpen = !targetBody.classList.contains('hidden');

    // Close all other concept cards & pause any playing video
    for (let i = 1; i <= 6; i++) {
      const card = document.getElementById(`conceptCard_${i}`);
      const body = document.getElementById(`conceptBody_${i}`);
      const chevron = document.getElementById(`chevronIcon_${i}`);
      const video = document.getElementById(`conceptVideoPlayer_${i}`);

      if (card) card.classList.remove('expanded');
      if (body) body.classList.add('hidden');
      if (chevron) chevron.textContent = '▼';
      if (video && !video.paused) {
        video.pause();
      }
    }

    // If it was closed, expand INSIDE this card!
    if (!isAlreadyOpen) {
      targetCard.classList.add('expanded');
      targetBody.classList.remove('hidden');
      if (targetChevron) targetChevron.textContent = '▲';
      if (targetVideo && targetVideo.paused) {
        targetVideo.play().catch(() => {});
      }
    }
  },

  // Local MP4 video file loader for any of the 6 concepts
  loadLocalVideo(conceptId, event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const videoEl = document.getElementById(`conceptVideoPlayer_${conceptId}`);
    const tagEl = document.getElementById(`statusTag_${conceptId}`);
    const badgeEl = document.getElementById(`playingBadge_${conceptId}`);

    if (videoEl) {
      videoEl.src = url;
      videoEl.load();
      videoEl.play().catch(() => {});
    }
    if (tagEl) {
      tagEl.textContent = '🟢 Local Video Loaded';
      tagEl.classList.add('ready');
    }
    if (badgeEl) {
      badgeEl.textContent = `Now Playing: ${file.name}`;
    }
  },

  // =========================================================================
  // DYNAMIC LEFT SIDEBAR RENDERING (Exact match to Drawings 1, 2, 3)
  // =========================================================================
  renderLeftSidebar() {
    const container = document.getElementById('sidebarProgressiveTree');
    if (!container) return;

    let html = '';

    // Class Switcher Quick Bar (for Classes 6, 7, 8, 9, 10)
    html += `
      <div class="sidebar-class-selector-wrap">
        <div class="sidebar-group-header">CLASS SELECTOR (6 TO 10)</div>
        <div class="sidebar-pill-selector grid-classes-5">
          ${[6, 7, 8, 9, 10].map(c => `
            <button class="nav-class-pill ${this.activeClass === c ? 'active' : ''}" onclick="app.switchClass(${c})">
              <span>Cl ${c}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    // 1. CLASS LEVEL (Notebook Drawing 1)
    html += `
      <div class="sidebar-item-box active-class-box" onclick="app.goToSubjects()" title="Click to view Class ${this.activeClass} subjects">
        <div class="box-header">
          <span class="box-step-tag">GRADE</span>
          <span class="box-badge-active">Class ${this.activeClass}</span>
        </div>
        <div class="box-content-row">
          <span class="class-num-badge">${this.activeClass}</span>
          <div class="box-titles">
            <strong>Class ${this.activeClass}</strong>
            <span>CBSE • ${this.activeClass === 9 ? 'Ganita Manjari' : (this.activeClass >= 6 && this.activeClass <= 8) ? 'Ganita Prakash' : 'NCERT'}</span>
          </div>
        </div>
      </div>
    `;

    // 2. SUBJECT LEVEL (Notebook Drawing 2)
    if (this.activeSubject) {
      html += `
        <div class="sidebar-item-box active-subject-box" onclick="app.selectSubject('${this.activeSubject}')" title="Click to view chapters">
          <div class="box-header">
            <span class="box-step-tag">SUBJECT</span>
            <span class="box-link">Selected</span>
          </div>
          <div class="box-content-row">
            <span class="subject-icon-badge">${this.activeSubject === 'Maths' ? '📐' : '🔬'}</span>
            <div class="box-titles">
              <strong>${this.activeSubject === 'Maths' ? 'Mathematics' : 'Science'}</strong>
              <span>NCERT Curriculum</span>
            </div>
          </div>
        </div>
      `;
    }

    // 3. CHAPTER LEVEL (Dynamic across Class 6, Class 7, Class 8 & Class 9)
    if (this.activeChapter) {
      const ch10Entry = this.activeClass === 10 ? this.chapterCatalogClass10.find(c => c.key === this.activeChapter) : null;
      if (ch10Entry) {
        const chObj = window.MathLabCore && MathLabCore.chapters[`10-${ch10Entry.num}`];
        const mods = (chObj && chObj.modules) || [];
        html += `
          <div class="sidebar-item-box active-chapter-box" onclick="app.openClass10Lab(${ch10Entry.num})" title="Chapter ${ch10Entry.num}">
            <div class="box-header">
              <span class="box-step-tag">PART ${ch10Entry.part === 1 ? 'I' : 'II'} • CH ${ch10Entry.num}</span>
              <span class="box-link">${mods.length || ''} Labs</span>
            </div>
            <div class="box-content-row">
              <span class="chapter-num-badge">${ch10Entry.num}.</span>
              <div class="box-titles">
                <strong>${ch10Entry.title}</strong>
                <span class="ch-badge-mini">Class 10 NCERT</span>
              </div>
            </div>
          </div>
          ${mods.length ? `
            <div class="sidebar-modules-menu">
              <div class="menu-label">SIMULATION LABS</div>
              ${mods.map(m => `
                <button class="side-module-btn ${window.MathLabCore && MathLabCore.activeModId === m.id ? 'active' : ''}" onclick="MathLabCore.selectModule('${m.id}')">
                  <span class="mod-num">${m.num}</span>
                  <span>${m.shortTitle || m.title}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        `;
        container.innerHTML = html;
        this.updateUserProfile();
        return;
      }

      const ch9Entry = this.activeClass === 9 ? this.chapterCatalogClass9.find(c => c.key === this.activeChapter) : null;
      if (ch9Entry) {
        const chObj = window.MathLabCore && MathLabCore.chapters[`9-${ch9Entry.num}`];
        const mods = (chObj && chObj.modules) || [];
        html += `
          <div class="sidebar-item-box active-chapter-box" onclick="app.openClass9Lab(${ch9Entry.num})" title="Part ${ch9Entry.part === 1 ? 'I' : 'II'} Chapter ${ch9Entry.num}">
            <div class="box-header">
              <span class="box-step-tag">PART ${ch9Entry.part === 1 ? 'I' : 'II'} • CH ${ch9Entry.num}</span>
              <span class="box-link">${mods.length || ''} Modules</span>
            </div>
            <div class="box-content-row">
              <span class="chapter-num-badge">${ch9Entry.num}.</span>
              <div class="box-titles">
                <strong>${ch9Entry.title}</strong>
                <span class="ch-badge-mini">Class 9 Ganita Manjari</span>
              </div>
            </div>
          </div>
          ${mods.length ? `
            <div class="sidebar-modules-menu">
              <div class="menu-label">SIMULATION MODULES</div>
              ${mods.map(m => `
                <button class="side-module-btn ${window.MathLabCore && MathLabCore.activeModId === m.id ? 'active' : ''}" onclick="MathLabCore.selectModule('${m.id}')">
                  <span class="mod-num">${m.num}</span>
                  <span>${m.shortTitle || m.title}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        `;
        container.innerHTML = html;
        this.updateUserProfile();
        return;
      }

      const ch8Entry = this.activeClass === 8 ? this.chapterCatalogClass8.find(c => c.key === this.activeChapter) : null;
      if (ch8Entry) {
        const chObj = window.MathLabCore && MathLabCore.chapters[`8-${ch8Entry.num}`];
        const mods = (chObj && chObj.modules) || [];
        html += `
          <div class="sidebar-item-box active-chapter-box" onclick="app.openClass8Lab(${ch8Entry.num})" title="Part ${ch8Entry.part === 1 ? 'I' : 'II'} Chapter ${ch8Entry.displayNum}">
            <div class="box-header">
              <span class="box-step-tag">PART ${ch8Entry.part === 1 ? 'I' : 'II'} • CH ${ch8Entry.displayNum}</span>
              <span class="box-link">${mods.length || ''} Modules</span>
            </div>
            <div class="box-content-row">
              <span class="chapter-num-badge">${ch8Entry.displayNum}.</span>
              <div class="box-titles">
                <strong>${ch8Entry.title}</strong>
                <span class="ch-badge-mini">Class 8 Ganita Prakash</span>
              </div>
            </div>
          </div>
          ${mods.length ? `
            <div class="sidebar-modules-menu">
              <div class="menu-label">SIMULATION MODULES</div>
              ${mods.map(m => `
                <button class="side-module-btn ${window.MathLabCore && MathLabCore.activeModId === m.id ? 'active' : ''}" onclick="MathLabCore.selectModule('${m.id}')">
                  <span class="mod-num">${m.num}</span>
                  <span>${m.shortTitle || m.title}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        `;
        container.innerHTML = html;
        this.updateUserProfile();
        return;
      }

      const ch7Entry = this.activeClass === 7 ? this.chapterCatalogClass7.find(c => c.key === this.activeChapter) : null;
      if (ch7Entry) {
        const chObj = window.MathLabCore && MathLabCore.chapters[`7-${ch7Entry.num}`];
        const mods = (chObj && chObj.modules) || [];
        html += `
          <div class="sidebar-item-box active-chapter-box" onclick="app.openClass7Lab(${ch7Entry.num})" title="Chapter ${ch7Entry.num}">
            <div class="box-header">
              <span class="box-step-tag">PART ${ch7Entry.part === 1 ? 'I' : 'II'} • CH ${ch7Entry.num}</span>
              <span class="box-link">${mods.length || ''} Modules</span>
            </div>
            <div class="box-content-row">
              <span class="chapter-num-badge">${ch7Entry.num}.</span>
              <div class="box-titles">
                <strong>${ch7Entry.title}</strong>
                <span class="ch-badge-mini">Class 7 Ganita Prakash</span>
              </div>
            </div>
          </div>
          ${mods.length ? `
            <div class="sidebar-modules-menu">
              <div class="menu-label">SIMULATION MODULES</div>
              ${mods.map(m => `
                <button class="side-module-btn ${window.MathLabCore && MathLabCore.activeModId === m.id ? 'active' : ''}" onclick="MathLabCore.selectModule('${m.id}')">
                  <span class="mod-num">${m.num}</span>
                  <span>${m.shortTitle || m.title}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        `;
        container.innerHTML = html;
        this.updateUserProfile();
        return;
      }

      const chEntry = this.chapterCatalog.find(c => c.key === this.activeChapter);
      const isCh2 = this.activeChapter.includes('Lines and Angles');
      const isCh6 = this.activeChapter.includes('Perimeter and Area');

      if (chEntry && chEntry.kind === 'lab') {
        const chObj = window.MathLabCore && MathLabCore.chapters[String(chEntry.num)];
        const mods = (chObj && chObj.modules) || [];
        html += `
          <div class="sidebar-item-box active-chapter-box" onclick="app.openChapterLab(${chEntry.num})" title="Chapter ${chEntry.num}">
            <div class="box-header">
              <span class="box-step-tag">CHAPTER</span>
              <span class="box-link">${mods.length || ''} Modules</span>
            </div>
            <div class="box-content-row">
              <span class="chapter-num-badge">${chEntry.num}.</span>
              <div class="box-titles">
                <strong>${chEntry.shortTitle}</strong>
                <span class="ch-badge-mini">NCERT Chapter ${chEntry.num}</span>
              </div>
            </div>
          </div>
          ${mods.length ? `
            <div class="sidebar-modules-menu">
              <div class="menu-label">SIMULATION MODULES</div>
              ${mods.map(m => `
                <button class="side-module-btn ${window.MathLabCore && MathLabCore.activeModId === m.id ? 'active' : ''}" onclick="MathLabCore.selectModule('${m.id}')">
                  <span class="mod-num">${m.num}</span>
                  <span>${m.shortTitle || m.title}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        `;
      } else {
        html += `
          <div class="sidebar-item-box active-chapter-box" onclick="app.openChapter('${this.activeChapter}')" title="Click to view 4 modules">
            <div class="box-header">
              <span class="box-step-tag">CHAPTER</span>
              <span class="box-link">4 Modules</span>
            </div>
            <div class="box-content-row">
              <span class="chapter-num-badge">${isCh2 ? '2.' : '6.'}</span>
              <div class="box-titles">
                <strong>${isCh2 ? 'Lines &amp; Angles' : 'Perimeter &amp; Area'}</strong>
                <span class="ch-badge-mini">${isCh2 ? 'NCERT Chapter 2' : 'NCERT Chapter 6'}</span>
              </div>
            </div>
          </div>
        `;

        // 4. CHAPTER MODULES SUBMENU (Same Order: Concept Video, Animation, Game, Quizzes)
        html += `
          <div class="sidebar-modules-menu">
            <div class="menu-label">CHAPTER MODULES</div>
            <button class="side-module-btn ${this.activeModule === 'video' ? 'active' : ''}" onclick="app.openModule('video')">
              <span class="mod-num">1</span>
              <span class="icon">▶️</span>
              <span>Concept Video${isCh2 ? ' (Soon)' : ''}</span>
            </button>
            <button class="side-module-btn ${this.activeModule === 'animation' ? 'active' : ''}" onclick="app.openModule('animation')">
              <span class="mod-num">2</span>
              <span class="icon">${isCh2 ? '📐' : '🔬'}</span>
              <span>Animation (Lab)</span>
              <span class="active-pulse-mini"></span>
            </button>
            <button class="side-module-btn ${this.activeModule === 'garden' ? 'active' : ''}" onclick="app.openModule('garden')">
              <span class="mod-num">3</span>
              <span class="icon">${isCh2 ? '🎮' : '🏡'}</span>
              <span>${isCh2 ? 'Angles Game (Soon)' : 'Dream Garden Project'}</span>
            </button>
            <button class="side-module-btn ${this.activeModule === 'quizzes' ? 'active' : ''}" onclick="app.openModule('quizzes')">
              <span class="mod-num">4</span>
              <span class="icon">📝</span>
              <span>Quizzes${isCh2 ? ' (Soon)' : ''}</span>
            </button>
          </div>
        `;
      }
    }

    container.innerHTML = html;

    // Update student name in sidebar profile
    this.updateUserProfile();
  },

  hideAllScreens() {
    if (window.MathLabCore && this.activeModule !== 'animation') {
      MathLabCore.cancelTimers();
    }
    const screens = [
      'screenLogin',
      'screenSubjectSelect',
      'screenChapterSelect',
      'screenChapterModules',
      'screenModuleVideo',
      'screenModuleAnimation',
      'screenModuleQuiz',
      'screenModuleDreamGarden',
      'screenModuleLinesAngles',
      'screenModuleChapterLab'
    ];
    screens.forEach(s => {
      const el = document.getElementById(s);
      if (el) el.classList.add('hidden');
    });

    // Pause all concept videos if leaving video module
    if (this.activeModule !== 'video') {
      this.pauseAllVideos();
    }
  },

  updateBreadcrumb(txt) {
    const b = document.getElementById('breadcrumbNav');
    if (b) b.textContent = txt;
  },

  toggleTheme() {
    const isLight = document.body.classList.toggle('light-theme');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    if (isLight) {
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeText) themeText.textContent = 'Dark';
      localStorage.setItem('eduverse_theme', 'light');
    } else {
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeText) themeText.textContent = 'Light';
      localStorage.setItem('eduverse_theme', 'dark');
    }
    if (window.mathLab && mathLab.drawCanvas) {
      mathLab.drawCanvas(mathLab.animProgress || 1);
    }
  },

  applySavedTheme() {
    const saved = localStorage.getItem('eduverse_theme');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    if (saved === 'light') {
      document.body.classList.add('light-theme');
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeText) themeText.textContent = 'Dark';
    } else {
      document.body.classList.remove('light-theme');
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeText) themeText.textContent = 'Light';
    }
  },

  closeMobileSidebar() {
    const s = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (s && s.classList.contains('mobile-open')) {
      s.classList.remove('mobile-open');
      if (backdrop) backdrop.classList.remove('active');
    }
  },

  toggleSidebar() {
    if (window.innerWidth > 1024) {
      const collapsed = document.body.classList.toggle('sidebar-collapsed');
      localStorage.setItem('eduverse_sidebar_collapsed', collapsed ? '1' : '0');
      setTimeout(() => {
        if (window.mathLab && mathLab.adjustCanvasSize) {
          mathLab.adjustCanvasSize();
          if (mathLab.drawCanvas) mathLab.drawCanvas(mathLab.animProgress || 1);
        }
      }, 220);
      return;
    }
    const s = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (s) {
      const isOpen = s.classList.toggle('mobile-open');
      if (backdrop) {
        if (isOpen) backdrop.classList.add('active');
        else backdrop.classList.remove('active');
      }
    }
  },

  initAdjustableSidebar() {
    const savedW = parseInt(localStorage.getItem('eduverse_sidebar_width'), 10);
    if (Number.isFinite(savedW) && savedW >= 200 && savedW <= 440) {
      document.documentElement.style.setProperty('--sidebar-width', `${savedW}px`);
    }
    if (localStorage.getItem('eduverse_sidebar_collapsed') === '1' && window.innerWidth > 1024) {
      document.body.classList.add('sidebar-collapsed');
    }

    const resizer = document.getElementById('sidebarResizer');
    if (!resizer) return;
    let dragging = false;

    const onMove = (e) => {
      if (!dragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const nextW = Math.max(200, Math.min(440, Math.round(clientX)));
      document.documentElement.style.setProperty('--sidebar-width', `${nextW}px`);
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      resizer.classList.remove('dragging');
      document.body.classList.remove('sidebar-resizing');
      const cur = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sidebar-width'), 10);
      if (Number.isFinite(cur)) localStorage.setItem('eduverse_sidebar_width', String(cur));
      if (window.mathLab && mathLab.adjustCanvasSize) {
        mathLab.adjustCanvasSize();
        if (mathLab.drawCanvas) mathLab.drawCanvas(mathLab.animProgress || 1);
      }
    };

    resizer.onpointerdown = (e) => {
      e.preventDefault();
      dragging = true;
      resizer.classList.add('dragging');
      document.body.classList.add('sidebar-resizing');
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }
};

window.app = app;

if (!window.__eduverseKeyBtnBound) {
  window.__eduverseKeyBtnBound = true;
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target;
    if (t && t.getAttribute && t.getAttribute('role') === 'button' && t.tabIndex === 0) {
      e.preventDefault();
      t.click();
    }
  });
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => { app.init(); });
} else {
  app.init();
}
