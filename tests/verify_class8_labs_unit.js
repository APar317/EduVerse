/**
 * Standalone Class 8 Mathematics Simulation Unit Assertions (run inside browser V8)
 */
(function (global) {
  function assert(cond, msg) {
    if (!cond) throw new Error('Class 8 Unit Assert Failed: ' + msg);
  }

  global.runClass8UnitChecks = function (chaptersMap) {
    const keys = Object.keys(chaptersMap).filter(k => k.startsWith('8-'));
    assert(keys.length === 14, `Expected 14 Class 8 chapters, got ${keys.length}`);

    const ch1 = chaptersMap['8-1'];
    assert(ch1.modules.length === 4, 'Ch 8-1 has 4 modules');

    const ch5 = chaptersMap['8-5'];
    assert(ch5.modules.length === 4, 'Ch 8-5 has 4 modules');

    const ch9 = chaptersMap['8-9'];
    assert(ch9.modules.length === 4, 'Ch 8-9 has 4 modules');

    const ch12 = chaptersMap['8-12'];
    assert(Math.abs(ch12.computeMean([2, 4, 6, 8]) - 5) < 1e-9, 'Mean of [2,4,6,8] = 5');
    const medRes = ch12.analyzeFreqMedian([3, 4, 5, 6, 7, 8, 9, 10], [3, 11, 9, 7, 3, 1, 1, 1]);
    assert(medRes.n === 36 && medRes.median === 5, `NCERT Frequency table N=36, Median=5, got N=${medRes.n}, M=${medRes.median}`);
    const mg = ch12.checkMeanGrid([8, 1, 6, 3, 5, 7, 4, 9, 2], 5);
    assert(mg.allMatch && mg.distinctCount === 9, '3x3 mean grid valid');

    const ch13 = chaptersMap['8-13'];
    const pyr = ch13.evalPyramid([2, 5, 3, 4]);
    assert(pyr.top === 2 + 3 * 5 + 3 * 3 + 4, 'Pyramid formula a+3b+3c+d=30');
    const mt = ch13.muktaTrick(8, 3);
    assert(mt.diff === 45 && mt.quotient9 === 5 && mt.sum === 121 && mt.quotient11 === 11, 'Mukta trick 83 & 38');
    const p3 = ch13.evalProduct3(1, 3, 7, 0);
    assert(p3.best.value === 217 && p3.best.label === '31 × 7', `Best product of [1,3,7] is 31×7=217, got ${p3.best.label}=${p3.best.value}`);

    const ch14 = chaptersMap['8-14'];
    assert(ch14.quadDiagonalArea(22, 3, 3) === 66, 'Quadrilateral diagonal area 66 cm2');
    assert(ch14.trapeziumArea(6, 10, 5) === 40, 'Trapezium area 40 cm2');

    // Verify Part numbering and module counts across all 14 chapters
    let totalModules = 0;
    for (let i = 1; i <= 14; i++) {
      const ch = chaptersMap['8-' + i];
      assert(ch && ch.grade === 8, `Chapter 8-${i} missing`);
      const expectedPart = i <= 7 ? 1 : 2;
      const expectedDisp = i <= 7 ? i : i - 7;
      assert(ch.part === expectedPart, `8-${i} part mismatch`);
      assert(ch.displayNum === expectedDisp, `8-${i} displayNum mismatch`);
      totalModules += ch.modules.length;
    }
    assert(totalModules === 56, `Expected 56 total modules across 14 Class 8 chapters, got ${totalModules}`);
    return { passed: true, chapters: 14, totalModules };
  };
})(typeof window !== 'undefined' ? window : globalThis);
