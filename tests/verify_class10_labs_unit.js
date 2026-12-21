/**
 * Standalone Class 10 (CBSE/NCERT Mathematics) Simulation & Adaptive Quiz Unit Verification
 */
(function (global) {
  function assert(cond, msg) {
    if (!cond) throw new Error('Class 10 Unit Assert Failed: ' + msg);
  }

  global.runClass10UnitChecks = function (chaptersMap, quizzesMap, helpers) {
    const keys = Object.keys(chaptersMap).filter(k => k.startsWith('10-'));
    assert(keys.length === 14, `Expected 14 Class 10 chapters, got ${keys.length}`);

    let totalMods = 0;
    const seenIds = new Set();
    for (let i = 1; i <= 14; i++) {
      const ch = chaptersMap['10-' + i];
      assert(ch && ch.grade === 10, `Missing Class 10 chapter ${i}`);
      assert(ch.part === (i <= 7 ? 1 : 2), `Ch 10-${i} part mismatch (got ${ch.part})`);
      assert(Array.isArray(ch.modules) && ch.modules.length >= 4, `Ch 10-${i} needs >=4 modules`);
      ch.modules.forEach((mod, mIdx) => {
        assert(mod.id && !seenIds.has(mod.id), `Duplicate or missing mod id at 10-${i}[${mIdx}]`);
        seenIds.add(mod.id);
        assert(mod.title && mod.explore, `Missing title/explore on ${mod.id}`);
        assert(Array.isArray(mod.formulas) && mod.formulas.length >= 1, `Missing formula card on ${mod.id}`);
        assert(typeof mod.initState === 'function', `Missing initState on ${mod.id}`);
        const st = mod.initState();
        const ro = mod.getReadout ? mod.getReadout(st, helpers) : [];
        const steps = mod.getSteps ? mod.getSteps(st, helpers) : [];
        const obs = mod.getObservation ? mod.getObservation(st, helpers) : '';
        const ctrl = mod.renderControls ? mod.renderControls(st, helpers) : '';
        const mockCore = { showLabels: true, showGrid: true };
        const view = mod.renderStage ? mod.renderStage(st, mockCore, helpers) : (mod.renderSVG ? mod.renderSVG(st, mockCore, helpers) : '');
        assert(Array.isArray(ro) && ro.length >= 1, `Empty readout on ${mod.id}`);
        assert(Array.isArray(steps) && steps.length >= 1, `Expected >=1 live teaching steps on ${mod.id}`);
        assert(typeof obs === 'string' && obs.length > 5, `Missing observation on ${mod.id}`);
        assert(typeof ctrl === 'string' && ctrl.length > 5, `Missing controls on ${mod.id}`);
        assert(typeof view === 'string' && view.length > 10, `Empty SVG/Stage on ${mod.id}`);

        const dump = JSON.stringify({ ro, steps, obs, view });
        assert(!/\bNaN\b|\bundefined\b|\[object Object\]/.test(dump), `Invalid token (NaN/undefined/[object Object]) in ${mod.id}`);

        if (mod.challenge) {
          assert(mod.challenge.prompt && typeof mod.challenge.verify === 'function', `Invalid challenge on ${mod.id}`);
        }
        totalMods++;
      });
    }
    assert(totalMods === 69, `Expected 69 Class 10 modules, got ${totalMods}`);

    // Verify 280+ Adaptive Question Bank (20+ per chapter, valid types, valid answers, zero empty fields)
    assert(quizzesMap && typeof quizzesMap === 'object', 'Missing Class10Quizzes');
    let totalQuestions = 0;
    for (let i = 1; i <= 14; i++) {
      const list = quizzesMap[i];
      assert(Array.isArray(list) && list.length >= 20, `Ch ${i} needs >=20 quiz questions, got ${list ? list.length : 0}`);
      const seenQ = new Set();
      const tiers = { foundation: 0, medium: 0, hard: 0 };
      list.forEach((q, idx) => {
        assert(['foundation', 'medium', 'hard'].includes(q.tier), `Bad tier at Ch ${i}[${idx}]`);
        tiers[q.tier]++;
        assert(['mcq', 'tf', 'numeric', 'fill', 'case', 'match'].includes(q.type), `Bad type at Ch ${i}[${idx}]`);
        assert(q.topic && q.misconception && q.q && q.explain, `Missing text/metadata at Ch ${i}[${idx}]`);
        assert(!seenQ.has(q.q), `Duplicate question text at Ch ${i}[${idx}]`);
        seenQ.add(q.q);
        if (q.type === 'mcq' || q.type === 'case' || q.type === 'match') {
          assert(Array.isArray(q.options) && q.options.length === 4, `Need 4 options at Ch ${i}[${idx}]`);
          assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, `Bad answer index at Ch ${i}[${idx}]`);
        } else if (q.type === 'tf') {
          assert(q.answer === 0 || q.answer === 1, `TF answer must be 0 or 1 at Ch ${i}[${idx}]`);
        } else if (q.type === 'numeric') {
          assert(typeof q.answer === 'number' && !Number.isNaN(q.answer), `Numeric answer NaN at Ch ${i}[${idx}]`);
        } else if (q.type === 'fill') {
          assert(Array.isArray(q.answer) && q.answer.length >= 1, `Fill answer array invalid at Ch ${i}[${idx}]`);
        }
        totalQuestions++;
      });
      assert(tiers.foundation >= 5 && tiers.medium >= 5 && tiers.hard >= 5, `Unbalanced tiers at Ch ${i}`);
    }
    assert(totalQuestions >= 280, `Expected >=280 questions total, got ${totalQuestions}`);

    return { ok: true, chapters: keys.length, modules: totalMods, questions: totalQuestions };
  };
})(typeof window !== 'undefined' ? window : globalThis);
