/**
 * Class 9 — Part II, Chapter 9: Propositions and Their Converses (NCERT Ganita Manjari)
 * 4 Interactive Logic & Counterexample Simulation Modules
 */
(function (global) {
  'use strict';

  const PROP_CASES = [
    {
      id: 'square_rect',
      p: 'A quadrilateral is a Square',
      q: 'It has 4 right angles',
      stmtTrue: true,
      convTrue: false,
      counterEx: 'A 6 cm × 4 cm Rectangle has 4 right angles (Q holds), yet its sides are unequal (not a Square, P fails)!',
      examples: [
        { label: '4×4 Square', pHolds: true, qHolds: true },
        { label: '6×4 Rectangle', pHolds: false, qHolds: true },
        { label: 'Rhombus (60°)', pHolds: false, qHolds: false }
      ]
    },
    {
      id: 'mult4_even',
      p: 'Number n is a multiple of 4',
      q: 'n is an even number',
      stmtTrue: true,
      convTrue: false,
      counterEx: 'n = 6 is even (Q holds), yet 6 is NOT a multiple of 4 (P fails)!',
      examples: [
        { label: 'n = 8', pHolds: true, qHolds: true },
        { label: 'n = 6', pHolds: false, qHolds: true },
        { label: 'n = 7', pHolds: false, qHolds: false }
      ]
    },
    {
      id: 'eq_tri',
      p: 'A triangle has 3 equal sides',
      q: 'All 3 angles equal 60°',
      stmtTrue: true,
      convTrue: true,
      counterEx: 'No counterexample exists — BOTH the statement and its converse are ALWAYS TRUE (Equivalent / If-and-Only-If)!',
      examples: [
        { label: 'Equilateral (5,5,5)', pHolds: true, qHolds: true },
        { label: 'Scalene (3,4,5)', pHolds: false, qHolds: false }
      ]
    },
    {
      id: 'prime_odd',
      p: 'Number n is a prime number',
      q: 'n is odd',
      stmtTrue: false,
      convTrue: false,
      counterEx: 'n = 2 is prime (P holds) yet NOT odd! Converse fails at n = 9 (odd, composite)!',
      examples: [
        { label: 'n = 2', pHolds: true, qHolds: false },
        { label: 'n = 9', pHolds: false, qHolds: true },
        { label: 'n = 7', pHolds: true, qHolds: true }
      ]
    }
  ];

  const Ch9_9 = {
    num: 9, displayNum: 9, grade: 9, part: 2,
    title: 'Propositions and Their Converses',
    subtitle: 'Distinguish hypothesis vs conclusion, flip "If P then Q" into converses, and hunt counterexamples',
    icon: '⚖️',
    PROP_CASES,
    modules: [
      {
        id: '9.9.1', num: '9.1', shortTitle: 'If P then Q Lab',
        title: '9.1 Mathematical Propositions: Hypothesis (P) & Conclusion (Q)',
        explore: 'A conditional statement "If P, then Q" is TRUE only if EVERY case where hypothesis P holds automatically forces conclusion Q to hold!',
        realWorld: 'Software rules, legal contracts, and mathematical theorems distinguish necessary conditions from sufficient triggers.',
        keyTerms: 'Proposition, Hypothesis (P), Conclusion (Q), Counterexample (P true, Q false).',
        instruction: 'Pick a proposition and test concrete examples to verify whether P → Q holds.',
        initState() { return { caseIdx: 0, exIdx: 0 }; },
        getReadout(st) {
          const c = PROP_CASES[st.caseIdx];
          return [
            { cls: 'blue', text: `If ${c.p}` },
            { cls: c.stmtTrue ? 'green' : 'rose', text: c.stmtTrue ? 'Statement: TRUE' : 'Statement: FALSE (Counterexample!)' }
          ];
        },
        getObservation(st) {
          const c = PROP_CASES[st.caseIdx];
          const ex = c.examples[st.exIdx] || c.examples[0];
          const breaks = ex.pHolds && !ex.qHolds;
          return `Testing "${ex.label}": P is ${ex.pHolds ? 'TRUE' : 'FALSE'}, Q is ${ex.qHolds ? 'TRUE' : 'FALSE'}. ${breaks ? 'DISPROVED! P holds without Q!' : 'Does not disprove "If P then Q".'}`;
        },
        renderStage(st) {
          const c = PROP_CASES[st.caseIdx];
          const ex = c.examples[st.exIdx] || c.examples[0];
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Conditional Statement (P → Q)</strong>
                <div><strong>If</strong> ${c.p} <strong>(P)</strong>, <strong>then</strong> ${c.q} <strong>(Q)</strong>.</div>
              </div>
              <div class="ml-box ${ex.pHolds && !ex.qHolds ? 'ml-box-orange' : 'ml-box-green'}">
                <strong class="ml-box-lbl">Testing Example: ${ex.label}</strong>
                <div>Hypothesis P: <strong>${ex.pHolds ? 'TRUE' : 'FALSE'}</strong> &nbsp;|&nbsp; Conclusion Q: <strong>${ex.qHolds ? 'TRUE' : 'FALSE'}</strong></div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          const c = PROP_CASES[st.caseIdx];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Select Proposition</div>
              ${PROP_CASES.map((p, i) => `<button class="ml-btn ${st.caseIdx === i ? 'active' : ''}" onclick="MathLabCore.act('case',${i})">${p.p}</button>`).join('')}
              <div class="ml-ctrl-label" style="margin-top:6px;">Test Concrete Examples</div>
              ${c.examples.map((ex, i) => `<button class="ml-btn ${st.exIdx === i ? 'active' : ''}" onclick="MathLabCore.act('ex',${i})">${ex.label}</button>`).join('')}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'case') { st.caseIdx = Number(val); st.exIdx = 0; }
          if (name === 'ex') st.exIdx = Number(val);
        },
        challenge: {
          prompt: 'Find the proposition above that is FALSE and select the exact example that disproves it!',
          type: 'state',
          hint: 'Look at "If n is prime, then n is odd" — test the even prime!',
          verify(st) {
            const c = PROP_CASES[st.caseIdx];
            const ex = c.examples[st.exIdx] || c.examples[0];
            return (ex.pHolds && !ex.qHolds)
              ? { ok: true, msg: `Found! "${ex.label}" satisfies P yet violates Q, disproving the statement.` }
              : { ok: false, msg: 'Pick an example where Hypothesis P is TRUE and Conclusion Q is FALSE!' };
          }
        }
      },

      {
        id: '9.9.2', num: '9.2', shortTitle: 'Converse Flipper',
        title: '9.2 Forming & Testing Converses (If Q, then P)',
        explore: 'Swapping hypothesis and conclusion turns "If P, then Q" into its CONVERSE "If Q, then P". A true statement does NOT automatically have a true converse!',
        realWorld: '"If it is raining, the road is wet" is true, yet its converse "If the road is wet, it is raining" can be false (sprinkler)!',
        keyTerms: 'Converse (Q → P), Non-Equivalence.',
        instruction: 'Flip between Original Statement (P → Q) and Converse (Q → P) across theorems.',
        initState() { return { caseIdx: 0, flipped: true }; },
        getReadout(st) {
          const c = PROP_CASES[st.caseIdx];
          const isTrue = st.flipped ? c.convTrue : c.stmtTrue;
          return [
            { cls: 'blue', text: st.flipped ? 'Mode: CONVERSE (If Q → P)' : 'Mode: ORIGINAL (If P → Q)' },
            { cls: isTrue ? 'green' : 'rose', text: isTrue ? 'ALWAYS TRUE' : 'FALSE (Has Counterexample!)' }
          ];
        },
        getObservation(st) {
          const c = PROP_CASES[st.caseIdx];
          return c.counterEx;
        },
        renderStage(st) {
          const c = PROP_CASES[st.caseIdx];
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ${st.flipped ? 'ml-box-purple' : 'ml-box-blue'}">
                <strong class="ml-box-lbl">${st.flipped ? 'CONVERSE: If Q, then P' : 'ORIGINAL: If P, then Q'}</strong>
                <div style="font-size:1rem;font-weight:800;margin-top:4px;">
                  If <u>${st.flipped ? c.q : c.p}</u>, then <u>${st.flipped ? c.p : c.q}</u>.
                </div>
              </div>
              <div class="ml-box ${(st.flipped ? c.convTrue : c.stmtTrue) ? 'ml-box-green' : 'ml-box-orange'}">
                <strong class="ml-box-lbl">Verification Result</strong>
                <div>${c.counterEx}</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn primary" onclick="MathLabCore.act('flip')">⇄ Flip Between Statement &amp; Converse</button>
              ${PROP_CASES.slice(0, 3).map((p, i) => `<button class="ml-btn ${st.caseIdx === i ? 'active' : ''}" onclick="MathLabCore.act('case',${i})">${p.p}</button>`).join('')}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'flip') st.flipped = !st.flipped;
          if (name === 'case') st.caseIdx = Number(val);
        },
        challenge: {
          prompt: 'Select the proposition where BOTH the Original Statement AND its Converse are ALWAYS TRUE!',
          type: 'state',
          hint: 'Look at the equilateral triangle property!',
          verify(st) {
            const c = PROP_CASES[st.caseIdx];
            return (c.stmtTrue && c.convTrue)
              ? { ok: true, msg: 'Exact! Equilateral sides ⇔ 60° angles works in both directions.' }
              : { ok: false, msg: 'In this example, one direction fails! Check the triangle proposition.' };
          }
        }
      },

      {
        id: '9.9.3', num: '9.3', shortTitle: 'Counterexamples',
        title: '9.3 Counterexample Hunter: One Exception Disproves "Always True"',
        explore: '1,000 confirming examples never prove a universal statement, yet ONE single counterexample disproves it immediately!',
        realWorld: 'Testing software edge cases (like n = 0, negative numbers, or 2) catches hidden logical bugs.',
        keyTerms: 'Universal Claim, Disproof by Counterexample.',
        instruction: 'Select an integer or shape to test the claim: "If a number is divisible by 2 and 3, wait... If x² > 4, then x > 2".',
        initState() { return { x: 3 }; },
        getReadout(st) {
          const p = st.x * st.x > 4, q = st.x > 2;
          return [
            { cls: 'blue', text: `Testing x = ${st.x} (x² = ${st.x * st.x})` },
            { cls: (p && !q) ? 'rose' : 'green', text: (p && !q) ? 'COUNTEREXAMPLE FOUND!' : 'Does Not Disprove' }
          ];
        },
        getSteps(st) {
          const p = st.x * st.x > 4, q = st.x > 2;
          return [
            { title: '1. Evaluate Hypothesis P (x² > 4) & Conclusion Q (x > 2)', formula: `x = ${st.x} → x² = ${st.x * st.x} > 4 is ${p}  |  x > 2 is ${q}`, sub: 'To disprove "If P then Q", we only need ONE value where P is TRUE yet Q is FALSE!', result: p && !q ? 'Disproved ✓' : 'Check Negatives' },
            { title: '2. Interpret Counterexample Power', formula: p && !q ? `Counterexample x = ${st.x}: (${st.x})² = ${st.x * st.x} > 4, YET ${st.x} ≯ 2!` : 'A true example supports a rule but CANNOT prove all infinitely many cases!', result: p && !q ? 'COUNTEREXAMPLE!' : 'Try x = −3' }
          ];
        },
        getObservation(st) {
          const p = st.x * st.x > 4, q = st.x > 2;
          return (p && !q)
            ? `Disproved! At x = ${st.x}, x² = ${st.x * st.x} > 4 (P true), YET ${st.x} is NOT > 2 (Q false)!`
            : `At x = ${st.x}: x² > 4 is ${p}, x > 2 is ${q}. Try negative numbers!`;
        },
        renderStage(st) {
          const p = st.x * st.x > 4, q = st.x > 2;
          return `
            <div class="ml-box ${(p && !q) ? 'ml-box-orange' : 'ml-box-blue'}">
              <strong class="ml-box-lbl">Claim: "For every real number x, if x² &gt; 4, then x &gt; 2."</strong>
              <div style="margin-top:8px;">Testing x = <strong>${st.x}</strong> → x² = <strong>${st.x * st.x}</strong></div>
              <div>x² &gt; 4? <strong>${p ? 'YES' : 'NO'}</strong> &nbsp;|&nbsp; x &gt; 2? <strong>${q ? 'YES' : 'NO'}</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Test Value x</span><span class="ml-ctrl-val">${st.x}</span></div>
              <input class="ml-slider" type="range" aria-label="Test x" min="-6" max="6" value="${st.x}" oninput="MathLabCore.act('x',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st.x = Number(val); },
        challenge: {
          prompt: 'Slide x to a negative counterexample that disproves "If x² > 4, then x > 2"!',
          type: 'state',
          hint: 'Pick any x < −2 (so x² > 4 while x is negative)!',
          verify(st) {
            return (st.x * st.x > 4 && !(st.x > 2))
              ? { ok: true, msg: `Disproved! At x = ${st.x}, x² = ${st.x * st.x} > 4 yet ${st.x} < 2.` }
              : { ok: false, msg: `x = ${st.x} is not a counterexample. Try negative values!` };
          }
        }
      },

      {
        id: '9.9.4', num: '9.4', shortTitle: 'Equivalence Check',
        title: '9.4 One-Way Implication (⇒) vs Equivalence (⇔)',
        explore: 'Compare pairs of statements to classify whether P ⇒ Q only, Q ⇒ P only, or P ⇔ Q (both statement and converse are true!).',
        realWorld: 'Definitions in mathematics use "if and only if" (⇔) so properties identify objects cleanly in both directions.',
        keyTerms: 'Sufficient, Necessary, If and Only If (⇔).',
        instruction: 'Inspect each theorem pair and verify truth in both directions.',
        initState() { return { pairIdx: 0 }; },
        pairs: [
          { a: 'n ends in 0', b: 'n is divisible by 5', ab: true, ba: false, why: '35 ends in 5 and is divisible by 5, so B does NOT imply A.' },
          { a: 'n is divisible by 6', b: 'n is divisible by both 2 and 3', ab: true, ba: true, why: '2 and 3 are co-prime, so P ⇔ Q in both directions!' },
          { a: 'ΔABC has ∠B = 90°', b: 'AC² = AB² + BC²', ab: true, ba: true, why: 'Baudhāyana–Pythagoras Theorem and its converse are BOTH true!' }
        ],
        getReadout(st) {
          const p = this.pairs[st.pairIdx];
          return [
            { cls: 'blue', text: p.ab && p.ba ? 'Equivalent (P ⇔ Q)' : 'One-Way Only (P ⇒ Q)' }
          ];
        },
        getObservation(st) { return this.pairs[st.pairIdx].why; },
        renderStage(st) {
          const p = this.pairs[st.pairIdx];
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="ml-box ml-box-blue"><strong>P:</strong> ${p.a}</div>
              <div class="ml-box ml-box-purple"><strong>Q:</strong> ${p.b}</div>
              <div class="ml-box ${p.ab && p.ba ? 'ml-box-green' : 'ml-box-orange'}">
                <div>P ⇒ Q: <strong>${p.ab ? 'TRUE' : 'FALSE'}</strong> &nbsp;|&nbsp; Q ⇒ P (Converse): <strong>${p.ba ? 'TRUE' : 'FALSE'}</strong></div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">${this.pairs.map((p, i) => `<button class="ml-btn ${st.pairIdx === i ? 'active' : ''}" onclick="MathLabCore.act('p',${i})">${p.a}</button>`).join('')}</div>`;
        },
        action(st, name, val) { st.pairIdx = Number(val); },
        challenge: {
          prompt: 'Which pair(s) above are TRUE in BOTH directions (P ⇔ Q)? Select one of the two equivalent pairs.',
          type: 'state',
          hint: 'Pairs 2 and 3 hold in both directions!',
          verify(st) {
            const p = this.pairs[st.pairIdx];
            return (p.ab && p.ba)
              ? { ok: true, msg: `Correct! "${p.a}" ⇔ "${p.b}".` }
              : { ok: false, msg: 'In this pair, the converse fails!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-9', Ch9_9);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_9;
})(typeof window !== 'undefined' ? window : globalThis);
