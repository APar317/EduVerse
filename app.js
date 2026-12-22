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
  activeChapterNum: null,
  activeBlock: null, // 'videos' | 'simulations' | 'games' | 'quizzes' | null
  activeModule: null,
  isSidebarOpenMobile: false,
  isRestoringHistory: false,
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

    if (window.mathLab) {
      mathLab.init();
    }
    if (window.adaptiveQuiz) {
      adaptiveQuiz.refreshTelemetry();
    }
    this.initAdjustableSidebar();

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

    const handleHistoryRestore = async () => {
      if (this.bypassLoginForTesting && !this.isRestoringHistory) {
        this.isRestoringHistory = true;
        try {
          await this.applyRouteFromUrl(true);
        } finally {
          this.isRestoringHistory = false;
        }
      }
    };
    window.addEventListener('hashchange', handleHistoryRestore);
    window.addEventListener('popstate', handleHistoryRestore);
  },

  getChapterCatalogByGrade(grade) {
    const g = Number(grade);
    if (g === 10) return this.chapterCatalogClass10;
    if (g === 9) return this.chapterCatalogClass9;
    if (g === 8) return this.chapterCatalogClass8;
    if (g === 7) return this.chapterCatalogClass7;
    return this.chapterCatalog;
  },

  getChapterMeta(grade, chNum) {
    const g = Number(grade) || 6;
    const n = Number(chNum);
    const list = this.getChapterCatalogByGrade(g);
    const ch = list.find(c => c.num === n);
    if (!ch) return null;
    const title = ch.title || ch.shortTitle || ch.key;
    return {
      grade: g,
      num: ch.num,
      displayNum: ch.displayNum || ch.num,
      part: ch.part || null,
      key: ch.key,
      title,
      shortTitle: ch.shortTitle || title,
      icon: ch.icon || '📘',
      desc: ch.desc || '',
      modulesCount: ch.modulesCount || 'Interactive Simulations',
      kind: g === 6 ? ch.kind : 'lab',
      isCh2: g === 6 && ch.num === 2,
      isCh6: g === 6 && ch.num === 6
    };
  },

  getChapterQuizCount(grade, chNum) {
    const g = Number(grade);
    const n = Number(chNum);
    if (g === 6 && n === 6) return 20;
    if (g === 9 && window.Class9Quizzes && Array.isArray(window.Class9Quizzes[n])) {
      return window.Class9Quizzes[n].length;
    }
    if (g === 10 && window.Class10Quizzes && Array.isArray(window.Class10Quizzes[n])) {
      return window.Class10Quizzes[n].length;
    }
    return 0;
  },

  syncUrlRoute(push = false) {
    try {
      let targetHash = '';
      if (!this.activeChapter || !this.activeChapterNum) {
        if (this.activeSubject) {
          targetHash = `#grade=${this.activeClass}&subj=${encodeURIComponent(this.activeSubject)}`;
        } else if (this.activeClass && this.activeClass !== 6) {
          targetHash = `#grade=${this.activeClass}`;
        } else {
          const clean = window.location.pathname + window.location.search;
          if (window.location.hash) {
            if (push && !this.isRestoringHistory) window.history.pushState(null, '', clean);
            else window.history.replaceState(null, '', clean);
          }
          return;
        }
      } else {
        const parts = [`grade=${this.activeClass}`, `ch=${this.activeChapterNum}`];
        if (this.activeBlock) parts.push(`block=${encodeURIComponent(this.activeBlock)}`);
        if (this.activeBlock === 'simulations') {
          const isCh6 = this.activeClass === 6 && this.activeChapterNum === 6;
          const isCh2 = this.activeClass === 6 && this.activeChapterNum === 2;
          if (isCh6 && this.activeModule === 'animation' && window.mathLab) {
            parts.push(`mod=${encodeURIComponent(window.mathLab.activeShape || 'rectangle')}`);
            parts.push(`page=${encodeURIComponent(window.mathLab.pageMode || 'prep')}`);
          } else if (isCh2 && this.activeModule === 'animation' && window.LinesAnglesLab && window.LinesAnglesLab.mounted) {
            parts.push(`mod=${encodeURIComponent(window.LinesAnglesLab.activeModId || 'points')}`);
            parts.push(`page=${encodeURIComponent(window.LinesAnglesLab.pageMode || 'prep')}`);
          } else if (window.MathLabCore && window.MathLabCore.activeChapterId === (this.activeClass === 6 ? String(this.activeChapterNum) : `${this.activeClass}-${this.activeChapterNum}`) && window.MathLabCore.activeModId) {
            parts.push(`mod=${encodeURIComponent(window.MathLabCore.activeModId)}`);
            parts.push(`page=${encodeURIComponent(window.MathLabCore.pageMode || 'prep')}`);
          }
        }
        targetHash = `#${parts.join('&')}`;
      }
      if (targetHash && window.location.hash !== targetHash) {
        if (push && !this.isRestoringHistory) window.history.pushState(null, '', targetHash);
        else window.history.replaceState(null, '', targetHash);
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
    const blockParam = urlParams.get('block') || hashParams.get('block') || null;
    const modParam = urlParams.get('mod') || hashParams.get('mod') || null;
    const pageParam = urlParams.get('page') || hashParams.get('page') || null;
    const subjParam = urlParams.get('subj') || hashParams.get('subj') || null;

    if (!rawGrade && !rawCh && !subjParam) {
      if (fromEvent) this.goToSubjects();
      return false;
    }

    const gradeNum = rawGrade ? parseInt(rawGrade, 10) : 6;
    if (![6, 7, 8, 9, 10].includes(gradeNum)) {
      this.activeClass = 6;
      sessionStorage.setItem('eduverse_class', '6');
      this.selectSubject('Maths');
      const hdr = document.getElementById('chapterSelectHeaderTitle');
      if (hdr) hdr.textContent = `Class "${rawGrade}" was not found — showing Class 6 Mathematics`;
      return true;
    }

    this.activeClass = gradeNum;
    sessionStorage.setItem('eduverse_class', String(gradeNum));

    if (!rawCh) {
      if (subjParam) this.selectSubject(subjParam);
      else this.goToSubjects();
      return true;
    }

    const chNum = parseInt(rawCh, 10);
    const meta = this.getChapterMeta(gradeNum, chNum);
    if (!meta) {
      this.selectSubject('Maths');
      const hdr = document.getElementById('chapterSelectHeaderTitle');
      if (hdr) hdr.textContent = `Class ${gradeNum} Chapter "${rawCh}" was not found — showing all chapters`;
      return true;
    }

    this.activeSubject = 'Maths';

    // Map explicit block OR legacy ?mod=video|animation|garden|quizzes|modId
    let resolvedBlock = blockParam;
    let resolvedModId = modParam;
    if (!resolvedBlock && modParam) {
      if (modParam === 'video') { resolvedBlock = 'videos'; resolvedModId = null; }
      else if (modParam === 'garden') { resolvedBlock = 'games'; resolvedModId = null; }
      else if (modParam === 'quizzes') { resolvedBlock = 'quizzes'; resolvedModId = null; }
      else if (modParam === 'animation') { resolvedBlock = 'simulations'; resolvedModId = 'auto'; }
      else { resolvedBlock = 'simulations'; }
    }

    if (resolvedBlock) {
      return this.openChapterBlock(gradeNum, chNum, resolvedBlock, {
        modId: resolvedModId,
        page: pageParam,
        push: false
      });
    } else {
      return this.openChapterOverview(gradeNum, chNum, { push: false });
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

  async openClass10Lab(chNum, initialModId = null, opts = {}) {
    const entry = this.chapterCatalogClass10.find(c => c.num === Number(chNum));
    if (!entry) return;

    this.closeMobileSidebar();
    this.activeClass = 10;
    sessionStorage.setItem('eduverse_class', '10');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeChapterNum = chNum;
    this.activeBlock = 'simulations';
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
      if (window.Class10Engine) {
        Class10Engine.stopQuizTimer();
        if (!opts.quizMode && Class10Engine.mode === 'quiz') {
          Class10Engine.mode = 'explore';
        }
      }
      if (window.MathLabCore && mount) {
        MathLabCore.mount(mount, `10-${chNum}`, initialModId, {
          onBack: () => {
            if (window.Class10Engine) Class10Engine.stopQuizTimer();
            if (window.MathLabCore) MathLabCore.unmount();
            this.openChapterBlock(10, chNum, 'simulations');
          }
        });
        if (opts.quizMode && window.Class10Engine) {
          this.activeBlock = 'quizzes';
          Class10Engine.setMode('quiz');
        } else if (opts.page && MathLabCore.pageMode !== opts.page) {
          if (opts.page === 'sim') MathLabCore.startSimulation({ push: false });
          else MathLabCore.openPrepPage({ push: false });
        }
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 10 / Mathematics / Part ${entry.part === 1 ? 'I' : 'II'} / ${chNum}. ${entry.title} / ${this.activeBlock === 'quizzes' ? 'Quizzes' : 'Simulations'}`);
      this.syncUrlRoute(opts.push !== false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Class 10 Chapter ${chNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.openChapterOverview(10, ${chNum})">&larr; Back to Chapter Overview</button></div>`;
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

  async openClass9Lab(chNum, initialModId = null, opts = {}) {
    const entry = this.chapterCatalogClass9.find(c => c.num === Number(chNum));
    if (!entry) return;

    this.closeMobileSidebar();
    this.activeClass = 9;
    sessionStorage.setItem('eduverse_class', '9');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeChapterNum = chNum;
    this.activeBlock = 'simulations';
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
      if (window.Class9Engine) {
        Class9Engine.stopQuizTimer();
        if (!opts.quizMode && Class9Engine.mode === 'quiz') {
          Class9Engine.mode = 'explore';
        }
      }
      if (window.MathLabCore && mount) {
        MathLabCore.mount(mount, `9-${chNum}`, initialModId, {
          onBack: () => {
            if (window.Class9Engine) Class9Engine.stopQuizTimer();
            if (window.MathLabCore) MathLabCore.unmount();
            this.openChapterBlock(9, chNum, 'simulations');
          }
        });
        if (opts.quizMode && window.Class9Engine) {
          this.activeBlock = 'quizzes';
          Class9Engine.setMode('quiz');
        } else if (opts.page && MathLabCore.pageMode !== opts.page) {
          if (opts.page === 'sim') MathLabCore.startSimulation({ push: false });
          else MathLabCore.openPrepPage({ push: false });
        }
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 9 / Mathematics / Part ${entry.part === 1 ? 'I' : 'II'} / ${chNum}. ${entry.title} / ${this.activeBlock === 'quizzes' ? 'Quizzes' : 'Simulations'}`);
      this.syncUrlRoute(opts.push !== false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Class 9 Chapter ${chNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.openChapterOverview(9, ${chNum})">&larr; Back to Chapter Overview</button></div>`;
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

  async openClass7Lab(chNum, initialModId = null, opts = {}) {
    const entry = this.chapterCatalogClass7.find(c => c.num === Number(chNum));
    if (!entry) return;

    this.closeMobileSidebar();
    this.activeClass = 7;
    sessionStorage.setItem('eduverse_class', '7');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeChapterNum = chNum;
    this.activeBlock = 'simulations';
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
            this.openChapterBlock(7, chNum, 'simulations');
          }
        });
        if (opts.page && MathLabCore.pageMode !== opts.page) {
          if (opts.page === 'sim') MathLabCore.startSimulation({ push: false });
          else MathLabCore.openPrepPage({ push: false });
        }
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 7 / Mathematics / Part ${entry.part === 1 ? 'I' : 'II'} / ${chNum}. ${entry.title} / Simulations`);
      this.syncUrlRoute(opts.push !== false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Chapter ${chNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.openChapterOverview(7, ${chNum})">&larr; Back to Chapter Overview</button></div>`;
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

  async openClass8Lab(chNum, initialModId = null, opts = {}) {
    const entry = this.chapterCatalogClass8.find(c => c.num === Number(chNum));
    if (!entry) return;

    this.closeMobileSidebar();
    this.activeClass = 8;
    sessionStorage.setItem('eduverse_class', '8');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeChapterNum = chNum;
    this.activeBlock = 'simulations';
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
            this.openChapterBlock(8, chNum, 'simulations');
          }
        });
        if (opts.page && MathLabCore.pageMode !== opts.page) {
          if (opts.page === 'sim') MathLabCore.startSimulation({ push: false });
          else MathLabCore.openPrepPage({ push: false });
        }
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 8 / Mathematics / Part ${entry.part === 1 ? 'I' : 'II'} / ${entry.displayNum}. ${entry.title} / Simulations`);
      this.syncUrlRoute(opts.push !== false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Class 8 Chapter ${entry.displayNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.openChapterOverview(8, ${chNum})">&larr; Back to Chapter Overview</button></div>`;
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

  async openChapterLab(chNum, initialModId = null, opts = {}) {
    const entry = this.chapterCatalog.find(c => c.num === Number(chNum));
    if (!entry || entry.kind !== 'lab') return;

    this.closeMobileSidebar();
    this.activeClass = 6;
    sessionStorage.setItem('eduverse_class', '6');
    this.activeSubject = 'Maths';
    this.activeChapter = entry.key;
    this.activeChapterNum = chNum;
    this.activeBlock = 'simulations';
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
            this.openChapterBlock(6, chNum, 'simulations');
          }
        });
        if (opts.page && MathLabCore.pageMode !== opts.page) {
          if (opts.page === 'sim') MathLabCore.startSimulation({ push: false });
          else MathLabCore.openPrepPage({ push: false });
        }
      }
      this.renderLeftSidebar();
      this.updateBreadcrumb(`Class 6 / Mathematics / Chapter ${chNum}: ${entry.shortTitle} / Simulations`);
      this.syncUrlRoute(opts.push !== false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      if (mount) {
        mount.innerHTML = `<div class="card-chapter-empty"><h3>Unable to load Chapter ${chNum} Simulation</h3><p>${err.message}</p><button class="btn-back-inline" onclick="app.openChapterOverview(6, ${chNum})">&larr; Back to Chapter Overview</button></div>`;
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
  goToSubjects(push = true) {
    this.closeMobileSidebar();
    this.activeSubject = null;
    this.activeChapter = null;
    this.activeChapterNum = null;
    this.activeBlock = null;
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
      if (mathsDesc) mathsDesc.textContent = 'Complete CBSE/NCERT Class 10 Mathematics: Step-by-Step Teaching, Formula Derivations, Proof Tutors & 280+ Adaptive Quiz Questions.';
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
    this.syncUrlRoute(true);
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
    this.activeChapterNum = null;
    this.activeBlock = null;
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
        if (subEl) subEl.textContent = 'All 14 CBSE Class 10 Chapters with Explore, Learn Step-by-Step, Independent Challenges, Interactive Proof Tutors, Formula Cards & 280+ Adaptive Quiz Questions.';

        const renderCard10 = ch => `
          <div class="card-chapter-primary" role="button" tabindex="0"
            onclick="app.openChapterOverview(10, ${ch.num})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openChapterOverview(10, ${ch.num});}">
            <div class="ch-badge-row">
              <span class="ch-badge-live">${ch.icon} Chapter ${ch.num}</span>
              <span class="ch-badge-status">${ch.modulesCount}</span>
            </div>
            <h3 class="ch-primary-title">${ch.num}. ${ch.title}</h3>
            <p class="ch-primary-desc">${ch.desc}</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">Part ${ch.part === 1 ? 'I' : 'II'} • Videos • Simulations • Games • Quizzes</span>
              <span class="btn-open-ch">Open Chapter &rarr;</span>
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
            onclick="app.openChapterOverview(9, ${ch.num})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openChapterOverview(9, ${ch.num});}">
            <div class="ch-badge-row">
              <span class="ch-badge-live">${ch.icon} Chapter ${ch.num}</span>
              <span class="ch-badge-status">${ch.modulesCount}</span>
            </div>
            <h3 class="ch-primary-title">${ch.num}. ${ch.title}</h3>
            <p class="ch-primary-desc">${ch.desc}</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">Part ${ch.part === 1 ? 'I' : 'II'} • Videos • Simulations • Games • Quizzes</span>
              <span class="btn-open-ch">Open Chapter &rarr;</span>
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
            onclick="app.openChapterOverview(8, ${ch.num})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openChapterOverview(8, ${ch.num});}">
            <div class="ch-badge-row">
              <span class="ch-badge-live">${ch.icon} Part ${ch.part === 1 ? 'I' : 'II'} • Ch ${ch.displayNum}</span>
              <span class="ch-badge-status">${ch.modulesCount}</span>
            </div>
            <h3 class="ch-primary-title">${ch.displayNum}. ${ch.title}</h3>
            <p class="ch-primary-desc">${ch.desc}</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">Part ${ch.part === 1 ? 'I' : 'II'} • Videos • Simulations • Games • Quizzes</span>
              <span class="btn-open-ch">Open Chapter &rarr;</span>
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
            onclick="app.openChapterOverview(7, ${ch.num})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openChapterOverview(7, ${ch.num});}">
            <div class="ch-badge-row">
              <span class="ch-badge-live">${ch.icon} Chapter ${ch.num}</span>
              <span class="ch-badge-status">${ch.modulesCount}</span>
            </div>
            <h3 class="ch-primary-title">${ch.num}. ${ch.title}</h3>
            <p class="ch-primary-desc">${ch.desc}</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">Part ${ch.part === 1 ? 'I' : 'II'} • Videos • Simulations • Games • Quizzes</span>
              <span class="btn-open-ch">Open Chapter &rarr;</span>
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
            ${this.chapterCatalog.map(ch => `
                <div class="card-chapter-primary" role="button" tabindex="0"
                  onclick="app.openChapterOverview(6, ${ch.num})"
                  onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();app.openChapterOverview(6, ${ch.num});}">
                  <div class="ch-badge-row">
                    <span class="ch-badge-live">${ch.icon} NCERT Chapter ${ch.num}</span>
                    <span class="ch-badge-status">${ch.modulesCount}</span>
                  </div>
                  <h2 class="ch-primary-title">${ch.key}</h2>
                  <p class="ch-primary-desc">${ch.desc}</p>
                  <div class="ch-primary-footer">
                    <span class="ch-modules-count">Videos • Simulations • Games • Quizzes</span>
                    <span class="btn-open-ch">Open Chapter &rarr;</span>
                  </div>
                </div>
            `).join('')}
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
    this.syncUrlRoute(true);
    this.updateBreadcrumb(`Class ${this.activeClass} / ${subjectName}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // =========================================================================
  // STEP 3: UNIFIED FOUR-BLOCK CHAPTER HUB (CLASSES 6–10)
  // =========================================================================
  openChapter(chName) {
    const isCh2 = String(chName || '').includes('Lines and Angles');
    this.openChapterOverview(6, isCh2 ? 2 : 6);
  },

  openChapterOverview(grade, chNum, opts = {}) {
    const meta = this.getChapterMeta(grade, chNum);
    if (!meta) return;

    this.closeMobileSidebar();
    this.activeClass = meta.grade;
    sessionStorage.setItem('eduverse_class', String(meta.grade));
    this.activeSubject = 'Maths';
    this.activeChapter = meta.key;
    this.activeChapterNum = meta.num;
    this.activeBlock = null;
    this.activeModule = 'modules';

    const videoCount = meta.isCh6 ? 1 : 0;
    const gameCount = meta.isCh6 ? 1 : 0;
    const quizCount = this.getChapterQuizCount(meta.grade, meta.num);

    const badge = document.getElementById('chapterModBadge');
    const heading = document.getElementById('chapterModHeading');
    const sub = document.getElementById('chapterModSub');
    const grid = document.getElementById('chapterModulesGrid');

    const partLbl = meta.part ? ` • PART ${meta.part === 1 ? 'I' : 'II'}` : '';
    if (badge) badge.textContent = `CLASS ${meta.grade}${partLbl} • CHAPTER ${meta.displayNum}`;
    if (heading) heading.textContent = `${meta.icon} Chapter ${meta.displayNum}: ${meta.title}`;
    if (sub) sub.textContent = meta.desc || 'Choose one of the four learning blocks below to begin:';

    if (grid) {
      grid.className = 'ml-cat-grid';
      grid.innerHTML = `
        <div class="ml-cat-card" data-cat="videos" role="button" tabindex="0" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'videos')">
          <div>
            <div class="ml-cat-top">
              <span class="ml-cat-icon">🎬</span>
              <span class="ml-cat-badge ${videoCount ? '' : 'empty'}">${videoCount ? `${videoCount} Concept Video Ready` : 'Coming Soon'}</span>
            </div>
            <h2 style="margin:12px 0 6px;font-size:1.2rem;">Videos</h2>
            <p>Watch concept explanation videos for this chapter.</p>
          </div>
          <span class="ml-cat-cta">${videoCount ? 'Open Videos →' : 'View Video Status →'}</span>
        </div>

        <div class="ml-cat-card" data-cat="simulations" role="button" tabindex="0" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'simulations')">
          <div>
            <div class="ml-cat-top">
              <span class="ml-cat-icon">🔬</span>
              <span class="ml-cat-badge">${meta.modulesCount}</span>
            </div>
            <h2 style="margin:12px 0 6px;font-size:1.2rem;">Simulations</h2>
            <p>Explore interactive simulations, visualizations, and step-by-step calculations.</p>
          </div>
          <span class="ml-cat-cta">Open Simulations →</span>
        </div>

        <div class="ml-cat-card" data-cat="games" role="button" tabindex="0" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'games')">
          <div>
            <div class="ml-cat-top">
              <span class="ml-cat-icon">🎮</span>
              <span class="ml-cat-badge ${gameCount ? '' : 'empty'}">${meta.isCh6 ? 'Dream Garden Ready' : 'Coming Soon'}</span>
            </div>
            <h2 style="margin:12px 0 6px;font-size:1.2rem;">Games</h2>
            <p>Practice through interactive problem-solving games and challenges.</p>
          </div>
          <span class="ml-cat-cta">${gameCount ? 'Play Dream Garden →' : 'View Games Status →'}</span>
        </div>

        <div class="ml-cat-card" data-cat="quizzes" role="button" tabindex="0" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'quizzes')">
          <div>
            <div class="ml-cat-top">
              <span class="ml-cat-icon">📝</span>
              <span class="ml-cat-badge ${quizCount ? '' : 'empty'}">${quizCount ? `${quizCount} Questions Ready` : 'Coming Soon'}</span>
            </div>
            <h2 style="margin:12px 0 6px;font-size:1.2rem;">Quizzes</h2>
            <p>Test your understanding with chapter quizzes and adaptive questions.</p>
          </div>
          <span class="ml-cat-cta">${quizCount ? 'Start Chapter Quiz →' : 'View Quizzes Status →'}</span>
        </div>
      `;
    }

    this.hideAllScreens();
    const scr = document.getElementById('screenChapterModules');
    if (scr) scr.classList.remove('hidden');

    this.renderLeftSidebar();
    this.syncUrlRoute(opts.push !== false);
    this.updateBreadcrumb(`Class ${meta.grade} / Mathematics / Ch ${meta.displayNum}. ${meta.title}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  async ensureChapterLoaded(grade, chNum) {
    const g = Number(grade), n = Number(chNum);
    if (g === 10) return this.loadClass10Script(n);
    if (g === 9) return this.loadClass9Script(n);
    if (g === 8) return this.loadClass8Script(n);
    if (g === 7) return this.loadClass7Script(n);
    if (g === 6 && this.getChapterMeta(6, n)?.kind === 'lab') return this.loadChapterScript(n);
    return Promise.resolve();
  },

  launchChapterSimulation(grade, chNum, modId = null, page = 'prep', push = true) {
    const g = Number(grade), n = Number(chNum);
    const meta = this.getChapterMeta(g, n);
    if (!meta) return;
    if (g === 10) return this.openClass10Lab(n, modId, { page, push });
    if (g === 9) return this.openClass9Lab(n, modId, { page, push });
    if (g === 8) return this.openClass8Lab(n, modId, { page, push });
    if (g === 7) return this.openClass7Lab(n, modId, { page, push });
    if (meta.isCh2) {
      this.activeClass = 6;
      this.activeSubject = 'Maths';
      this.activeChapter = meta.key;
      this.activeChapterNum = 2;
      this.activeBlock = 'simulations';
      this.openModule('animation', { modId, page, push });
      return;
    }
    if (meta.isCh6) {
      this.activeClass = 6;
      this.activeSubject = 'Maths';
      this.activeChapter = meta.key;
      this.activeChapterNum = 6;
      this.activeBlock = 'simulations';
      this.openModule('animation', { modId, page, push });
      return;
    }
    return this.openChapterLab(n, modId, { page, push });
  },

  async openChapterBlock(grade, chNum, block, opts = {}) {
    const meta = this.getChapterMeta(grade, chNum);
    if (!meta) return;
    const allowedBlocks = ['videos', 'simulations', 'games', 'quizzes'];
    const targetBlock = allowedBlocks.includes(block) ? block : null;

    this.closeMobileSidebar();
    this.activeClass = meta.grade;
    sessionStorage.setItem('eduverse_class', String(meta.grade));
    this.activeSubject = 'Maths';
    this.activeChapter = meta.key;
    this.activeChapterNum = meta.num;
    this.activeBlock = targetBlock;

    if (!targetBlock) {
      return this.openChapterOverview(meta.grade, meta.num, { push: false });
    }

    // 1. VIDEOS BLOCK
    if (targetBlock === 'videos') {
      if (meta.isCh6) {
        this.openModule('video', opts);
        return;
      }
      this.activeModule = 'video';
      this.renderCategoryEmptyState(meta, 'videos', '🎬', 'Video Lectures Coming Soon', 'Video lectures for this chapter are not yet available. Meanwhile, all interactive simulations for this chapter are ready to explore!');
      this.syncUrlRoute(opts.push !== false);
      return;
    }

    // 2. GAMES BLOCK
    if (targetBlock === 'games') {
      if (meta.isCh6) {
        this.openModule('garden', opts);
        return;
      }
      this.activeModule = 'garden';
      this.renderCategoryEmptyState(meta, 'games', '🎮', 'Interactive Games Coming Soon', 'No interactive games are available for this chapter yet. Explore the chapter simulations for hands-on problem solving.');
      this.syncUrlRoute(opts.push !== false);
      return;
    }

    // 3. QUIZZES BLOCK
    if (targetBlock === 'quizzes') {
      if (meta.isCh6) {
        this.openModule('quizzes', opts);
        return;
      }
      const qCount = this.getChapterQuizCount(meta.grade, meta.num);
      if ((meta.grade === 9 || meta.grade === 10) && qCount > 0) {
        if (meta.grade === 9) return this.openClass9Lab(meta.num, null, { quizMode: true, push: opts.push !== false });
        return this.openClass10Lab(meta.num, null, { quizMode: true, push: opts.push !== false });
      }
      this.activeModule = 'quizzes';
      this.renderCategoryEmptyState(meta, 'quizzes', '📝', 'Chapter Quizzes Coming Soon', 'Quizzes for this chapter are not yet available. Practice concepts directly inside the interactive Simulation Lab.');
      this.syncUrlRoute(opts.push !== false);
      return;
    }

    // 4. SIMULATIONS BLOCK
    if (opts.modId || opts.page) {
      const explicitMod = (!opts.modId || opts.modId === 'auto') ? null : opts.modId;
      return this.launchChapterSimulation(meta.grade, meta.num, explicitMod, opts.page || 'prep', opts.push !== false);
    }

    this.activeModule = 'simulations';
    this.hideAllScreens();
    const scr = document.getElementById('screenChapterCategory');
    const mount = document.getElementById('chapterCategoryMount');
    if (scr) scr.classList.remove('hidden');
    if (mount) {
      mount.innerHTML = `<div class="ml-hub-wrap"><div style="padding:32px;text-align:center;font-weight:700;color:var(--text-sub);">Loading Class ${meta.grade} Ch ${meta.displayNum} simulations...</div></div>`;
    }

    try {
      await this.ensureChapterLoaded(meta.grade, meta.num);
    } catch (_) {}

    let cardsHtml = '';
    if (meta.isCh2) {
      const mods = (window.LinesAnglesLab && typeof LinesAnglesLab.getModules === 'function')
        ? LinesAnglesLab.getModules()
        : [];
      cardsHtml = mods.map((m, i) => `
        <div class="ml-cat-card" role="button" tabindex="0" onclick="app.launchChapterSimulation(6, 2, '${m.id}', 'prep')">
          <div>
            <div class="ml-cat-top">
              <span class="ml-cat-icon">📐</span>
              <span class="ml-cat-badge">Module ${i + 1}</span>
            </div>
            <h3 style="margin:10px 0 4px;">${m.title}</h3>
            <p>${m.explanation || m.definition || ''}</p>
          </div>
          <span class="ml-cat-cta">Learn &amp; Start Simulation ▶</span>
        </div>
      `).join('');
    } else if (meta.isCh6) {
      const shapes = [
        { id: 'rectangle', title: 'Rectangle Area & Perimeter Lab', desc: 'Vary Length (l) and Breadth (b), count unit square tiles inside, and trace 2×(l+b) outer edges.' },
        { id: 'square', title: 'Square Area & Perimeter Lab', desc: 'Explore s × s unit square covering and 4 × s equal-side perimeter tracing.' },
        { id: 'triangle', title: 'Triangle Area & Perimeter Lab', desc: 'See why Area = ½ × base × height holds inside a bounding rectangle and test Triangle Inequality.' }
      ];
      cardsHtml = shapes.map((s, i) => `
        <div class="ml-cat-card" role="button" tabindex="0" onclick="app.launchChapterSimulation(6, 6, '${s.id}', 'prep')">
          <div>
            <div class="ml-cat-top">
              <span class="ml-cat-icon">🔬</span>
              <span class="ml-cat-badge">Simulation ${i + 1}</span>
            </div>
            <h3 style="margin:10px 0 4px;">${s.title}</h3>
            <p>${s.desc}</p>
          </div>
          <span class="ml-cat-cta">Learn &amp; Start Simulation ▶</span>
        </div>
      `).join('');
    } else {
      const key = meta.grade === 6 ? String(meta.num) : `${meta.grade}-${meta.num}`;
      const chObj = window.MathLabCore && window.MathLabCore.chapters[key];
      const mods = (chObj && chObj.modules) || [];
      cardsHtml = mods.map(m => `
        <div class="ml-cat-card" role="button" tabindex="0" onclick="app.launchChapterSimulation(${meta.grade}, ${meta.num}, '${m.id}', 'prep')">
          <div>
            <div class="ml-cat-top">
              <span class="ml-cat-icon">🔬</span>
              <span class="ml-cat-badge">Module ${m.num}</span>
            </div>
            <h3 style="margin:10px 0 4px;">${m.title}</h3>
            <p>${m.explore || m.shortTitle || ''}</p>
          </div>
          <span class="ml-cat-cta">Learn &amp; Start Simulation ▶</span>
        </div>
      `).join('');
    }

    if (mount) {
      mount.innerHTML = `
        <div class="ml-hub-wrap">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <button class="btn-back-nav" onclick="app.openChapterOverview(${meta.grade}, ${meta.num})">&larr; Back to Chapter Overview</button>
            <button class="btn-back-nav" onclick="app.selectSubject('Maths')">All Class ${meta.grade} Chapters</button>
          </div>
          <div class="ml-hub-hero">
            <div>
              <div class="ml-hub-meta">CLASS ${meta.grade} • CHAPTER ${meta.displayNum} • SIMULATIONS</div>
              <h2>${meta.icon} ${meta.title}</h2>
              <p style="margin:0;color:var(--text-sub);font-size:0.92rem;">Select any interactive simulation below. Every lab starts with clear concepts &amp; worked formulas before hands-on experimentation.</p>
            </div>
            <button class="ml-btn primary" onclick="app.launchChapterSimulation(${meta.grade}, ${meta.num}, null, 'prep')">🚀 Launch Simulation Lab</button>
          </div>
          <div class="ml-cat-list">${cardsHtml || '<p>Simulations ready inside lab.</p>'}</div>
        </div>
      `;
    }

    this.renderLeftSidebar();
    this.syncUrlRoute(opts.push !== false);
    this.updateBreadcrumb(`Class ${meta.grade} / Mathematics / Ch ${meta.displayNum}. ${meta.title} / Simulations`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderCategoryEmptyState(meta, block, icon, title, message) {
    this.hideAllScreens();
    const scr = document.getElementById('screenChapterCategory');
    const mount = document.getElementById('chapterCategoryMount');
    if (scr) scr.classList.remove('hidden');
    if (mount) {
      mount.innerHTML = `
        <div class="ml-hub-wrap">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <button class="btn-back-nav" onclick="app.openChapterOverview(${meta.grade}, ${meta.num})">&larr; Back to Chapter Overview</button>
            <button class="btn-back-nav" onclick="app.selectSubject('Maths')">All Class ${meta.grade} Chapters</button>
          </div>
          <div class="ml-empty-panel">
            <div style="font-size:2.4rem;">${icon}</div>
            <div class="ml-hub-meta">CLASS ${meta.grade} • CHAPTER ${meta.displayNum} • ${block.toUpperCase()}</div>
            <h2 style="margin:0;">${title}</h2>
            <p style="max-width:560px;margin:0;color:var(--text-sub);line-height:1.55;">${message}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">
              <button class="ml-btn primary" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'simulations')">🔬 Explore Simulations</button>
              <button class="ml-btn" onclick="app.openChapterOverview(${meta.grade}, ${meta.num})">&larr; Chapter Overview</button>
            </div>
          </div>
        </div>
      `;
    }
    this.renderLeftSidebar();
    this.updateBreadcrumb(`Class ${meta.grade} / Mathematics / Ch ${meta.displayNum}. ${meta.title} / ${block.charAt(0).toUpperCase() + block.slice(1)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // =========================================================================
  // STEP 4: CHAPTER MODULES (Concept Video, Animation, Game, Quizzes)
  // =========================================================================
  openModule(moduleName, opts = {}) {
    this.activeModule = moduleName;
    this.closeMobileSidebar();
    this.hideAllScreens();

    const isCh2 = (this.activeChapter || '').includes('Lines and Angles');

    if (isCh2) {
      if (moduleName === 'animation') {
        this.activeChapterNum = 2;
        this.activeBlock = 'simulations';
        const scr = document.getElementById('screenModuleLinesAngles');
        if (scr) scr.classList.remove('hidden');
        this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Lines & Angles / Simulations`);
        if (window.LinesAnglesLab) {
          LinesAnglesLab.init('#laEduVerseMount');
          if (opts.modId && typeof LinesAnglesLab.selectModule === 'function') {
            LinesAnglesLab.selectModule(opts.modId, { push: false });
          }
          if (opts.page === 'sim' && typeof LinesAnglesLab.startSimulation === 'function') {
            LinesAnglesLab.startSimulation({ push: false });
          } else if (typeof LinesAnglesLab.openPrepPage === 'function') {
            LinesAnglesLab.openPrepPage({ push: false });
          }
        }
      } else {
        this.openChapterBlock(6, 2, moduleName === 'video' ? 'videos' : moduleName === 'garden' ? 'games' : 'quizzes', opts);
        return;
      }
      this.renderLeftSidebar();
      this.syncUrlRoute(opts.push !== false);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (moduleName === 'video') {
      this.activeChapterNum = 6;
      this.activeBlock = 'videos';
      const scr = document.getElementById('screenModuleVideo');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Videos`);
    } else if (moduleName === 'animation') {
      this.activeChapterNum = 6;
      this.activeBlock = 'simulations';
      const scr = document.getElementById('screenModuleAnimation');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Simulations`);
      if (window.mathLab) {
        if (opts.modId && ['rectangle', 'square', 'triangle'].includes(opts.modId)) {
          mathLab.activeShape = opts.modId;
          mathLab.renderFormulasAndInputs();
        }
        if (opts.page === 'sim') mathLab.startSimulation({ push: false });
        else mathLab.openPrepPage({ push: false });
        requestAnimationFrame(() => {
          if (window.mathLab) {
            mathLab.adjustCanvasSize();
            mathLab.calculate();
          }
        });
      }
    } else if (moduleName === 'quizzes') {
      this.activeChapterNum = 6;
      this.activeBlock = 'quizzes';
      const scr = document.getElementById('screenModuleQuiz');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Quizzes`);
      if (window.adaptiveQuiz) adaptiveQuiz.init();
    } else if (moduleName === 'garden') {
      if (!this.activeSubject) this.activeSubject = 'Maths';
      if (!this.activeChapter) this.activeChapter = 'Chapter 6: Perimeter and Area';
      this.activeChapterNum = 6;
      this.activeBlock = 'games';
      const scr = document.getElementById('screenModuleDreamGarden');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Games (Dream Garden)`);
    }

    this.renderLeftSidebar();
    this.syncUrlRoute(opts.push !== false);
    window.scrollTo({ top: 0, behavior: 'auto' });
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

    // 3. CHAPTER LEVEL & 4-BLOCK TREE (Unified across Classes 6, 7, 8, 9 & 10)
    if (this.activeChapter && this.activeChapterNum) {
      const meta = this.getChapterMeta(this.activeClass, this.activeChapterNum);
      if (meta) {
        const key = meta.grade === 6 ? String(meta.num) : `${meta.grade}-${meta.num}`;
        const chObj = window.MathLabCore && window.MathLabCore.activeChapterId === key ? MathLabCore.chapters[key] : null;
        const mods = (chObj && chObj.modules) || [];
        html += `
          <div class="sidebar-item-box active-chapter-box" onclick="app.openChapterOverview(${meta.grade}, ${meta.num})" title="Chapter ${meta.displayNum} Overview">
            <div class="box-header">
              <span class="box-step-tag">${meta.part ? `PART ${meta.part === 1 ? 'I' : 'II'} • ` : ''}CH ${meta.displayNum}</span>
              <span class="box-link">4 Blocks</span>
            </div>
            <div class="box-content-row">
              <span class="chapter-num-badge">${meta.displayNum}.</span>
              <div class="box-titles">
                <strong>${meta.shortTitle}</strong>
                <span class="ch-badge-mini">Class ${meta.grade} NCERT</span>
              </div>
            </div>
          </div>
          <div class="sidebar-modules-menu">
            <div class="menu-label">CHAPTER BLOCKS</div>
            <button class="side-module-btn ${this.activeBlock === 'videos' ? 'active' : ''}" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'videos')">
              <span class="mod-num">1</span><span class="icon">🎬</span><span>Videos</span>
            </button>
            <button class="side-module-btn ${this.activeBlock === 'simulations' ? 'active' : ''}" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'simulations')">
              <span class="mod-num">2</span><span class="icon">🔬</span><span>Simulations</span>
            </button>
            <button class="side-module-btn ${this.activeBlock === 'games' ? 'active' : ''}" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'games')">
              <span class="mod-num">3</span><span class="icon">🎮</span><span>Games</span>
            </button>
            <button class="side-module-btn ${this.activeBlock === 'quizzes' ? 'active' : ''}" onclick="app.openChapterBlock(${meta.grade}, ${meta.num}, 'quizzes')">
              <span class="mod-num">4</span><span class="icon">📝</span><span>Quizzes</span>
            </button>
          </div>
          ${mods.length && this.activeBlock === 'simulations' ? `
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
      'screenChapterCategory',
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

  syncThemeState(isLight) {
    const theme = isLight ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.toggle('light-theme', isLight);
    document.body.classList.toggle('dark-theme', !isLight);
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    const toggleBtn = document.getElementById('btnThemeToggle');
    if (isLight) {
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeText) themeText.textContent = 'Dark';
    } else {
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeText) themeText.textContent = 'Light';
    }
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', isLight ? 'false' : 'true');
  },

  toggleTheme() {
    const nextLight = !document.body.classList.contains('light-theme');
    this.syncThemeState(nextLight);
    localStorage.setItem('eduverse_theme', nextLight ? 'light' : 'dark');
    if (window.mathLab && mathLab.drawCanvas && !mathLab.animating) {
      mathLab.drawCanvas(mathLab.animProgress || 1);
    }
    if (window.LinesAnglesLab && LinesAnglesLab.mounted && typeof LinesAnglesLab.updateWorkspaceOnly === 'function') {
      LinesAnglesLab.updateWorkspaceOnly();
    }
  },

  applySavedTheme() {
    const saved = localStorage.getItem('eduverse_theme');
    const sysLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const isLight = (saved === 'light') || (!saved && sysLight);
    this.syncThemeState(isLight);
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
