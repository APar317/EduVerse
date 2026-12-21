/**
 * Standalone Class 9 (Ganita Manjari) Mathematical & Quiz Unit Assertions
 */
(function (global) {
  function assert(cond, msg) {
    if (!cond) throw new Error('Class 9 Unit Assert Failed: ' + msg);
  }

  global.runClass9UnitChecks = function (chaptersMap, quizzesMap) {
    const keys = Object.keys(chaptersMap).filter(k => k.startsWith('9-'));
    assert(keys.length === 14, `Expected 14 Class 9 chapters, got ${keys.length}`);

    let totalMods = 0;
    for (let i = 1; i <= 14; i++) {
      const ch = chaptersMap['9-' + i];
      assert(ch && ch.grade === 9, `Missing Class 9 chapter ${i}`);
      assert(ch.part === (i <= 8 ? 1 : 2), `Ch 9-${i} part mismatch`);
      assert(ch.modules.length === 4, `Ch 9-${i} expected 4 modules`);
      totalMods += ch.modules.length;
    }
    assert(totalMods === 56, `Expected 56 Class 9 modules, got ${totalMods}`);

    // Ch 1: Coordinates
    const c1 = chaptersMap['9-1'];
    assert(c1.quadrantOf(-5, -4) === 'Quadrant III (−, −)', 'Quadrant III');
    const dm = c1.distAndMid(-2, -1, 2, 2);
    assert(dm.dist === 5 && dm.mx === 0 && dm.my === 0.5, 'Distance 3-4-5');
    assert(c1.polygonArea2([{ x: -4, y: -2 }, { x: 0, y: 0 }, { x: 4, y: 2 }]) === 0, 'Collinear area 0');

    // Ch 2: Linear Polynomials
    const c2 = chaptersMap['9-2'];
    assert(c2.evalLinear(5, -4, 2) === 6, 'P(2)=6');
    assert(c2.zeroOfLinear(2, 10) === -5, 'Zero of 2x+10 = -5');
    assert(c2.zeroOfLinear(0, 7) === null, 'Constant polynomial has no zero');

    // Ch 3: World of Numbers
    const c3 = chaptersMap['9-3'];
    assert(c3.classifyNumber('√9').nat === true, 'sqrt(9) is Natural');
    assert(c3.classifyNumber('0').nat === false && c3.classifyNumber('0').whole === true, '0 is Whole not Natural');
    assert(c3.decimalType(7, 20).terminating === true, '7/20 terminates');
    assert(c3.decimalType(1, 7).terminating === false, '1/7 repeats');

    // Ch 4: Identities
    const c4 = chaptersMap['9-4'];
    assert(c4.verifySquareSum(100, 3).rhs === 10609, '103^2=10609');
    assert(c4.verifySquareDiff(100, 3).rhs === 9409, '97^2=9409');
    assert(c4.verifyDiffSquares(100, 5).rhs === 9975, '105*95=9975');

    // Ch 5: Circles
    const c5 = chaptersMap['9-5'];
    assert(c5.chordLength(10, 6) === 16, 'Chord len 16');
    assert(c5.circumcircle({ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 0, y: 3 }).r === 2.5, 'Circumradius 2.5');

    // Ch 6: Mensuration
    const c6 = chaptersMap['9-6'];
    assert(c6.heronArea(5, 12, 13).area === 30, 'Heron 5-12-13 = 30');
    assert(c6.heronArea(3, 4, 8) === null, 'Heron invalid triangle');
    assert(c6.lShapeMetrics(7, 4, 5, 3).area === 43, 'Composite area 43');

    // Ch 7: Probability
    const c7 = chaptersMap['9-7'];
    assert(c7.expProb(250, 500) === 0.5, 'expProb 0.5');

    // Ch 8: Sequences
    const c8 = chaptersMap['9-8'];
    assert(c8.apTerms(4, 5, 8)[7] === 39, 'AP 8th term 39');
    assert(c8.gpTerms(2, 3, 5)[4] === 162, 'GP 5th term 162');
    assert(c8.hanoiMinMoves(4) === 15, 'Hanoi 4 disks = 15');

    // Ch 10: Data
    const c10 = chaptersMap['9-10'];
    const st = c10.statsOf([8, 12, 15, 17, 18]);
    assert(st.mean === 14 && st.median === 15, 'Mean 14 Median 15');
    assert(c10.weightedMean(20, 80, 30, 70) === 74, 'Weighted mean 74');

    // Ch 11: Algorithms
    const c11 = chaptersMap['9-11'];
    assert(c11.euclidSteps(252, 105).gcd === 21, 'GCD(252,105)=21');
    assert(c11.findDivisors(36).length === 9, '36 has 9 divisors');

    // Ch 12: Quadrilaterals
    const c12 = chaptersMap['9-12'];
    assert(c12.quadMetrics({ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }).kind === 'Square', 'Square detection');

    // Ch 13: Two Variables
    const c13 = chaptersMap['9-13'];
    assert(c13.satisfiesEq(2, -1, 4, 3, 2) === true, '(3,2) solves 2x-y=4');
    const sol = c13.solve2x2(1, 1, 12, 1, -1, 4);
    assert(sol.kind === 'unique' && sol.x === 8 && sol.y === 4, '2x2 sol (8,4)');

    // Ch 14: 3D Solids
    const c14 = chaptersMap['9-14'];
    assert(c14.solidMetrics('cuboid', 0, 3, 5, 4).vol === 60, 'Cuboid vol 60');
    const cylV = c14.solidMetrics('cylinder', 3, 6, 0, 0).vol;
    const coneV = c14.solidMetrics('cone', 3, 6, 0, 0).vol;
    assert(Math.abs(cylV - 3 * coneV) < 0.05, 'Cyl = 3 * Cone');

    // Quiz Bank validation (84 questions)
    let totalQs = 0;
    for (let i = 1; i <= 14; i++) {
      const bank = quizzesMap[i];
      assert(Array.isArray(bank) && bank.length === 6, `Ch ${i} expected 6 quiz questions`);
      bank.forEach((q, qi) => {
        assert(q.q && q.explain && ['foundation', 'medium', 'hard'].includes(q.tier), `Ch ${i} Q${qi} invalid metadata`);
        if (q.type === 'mcq') assert(Array.isArray(q.options) && q.answer >= 0 && q.answer < q.options.length, `Ch ${i} Q${qi} invalid MCQ`);
      });
      totalQs += bank.length;
    }
    assert(totalQs === 84, `Expected 84 quiz questions, got ${totalQs}`);
    return { passed: true, chapters: 14, modules: totalMods, questions: totalQs };
  };
})(typeof window !== 'undefined' ? window : globalThis);
