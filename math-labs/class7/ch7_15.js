/**
 * Class 7 — Part II, Chapter 15 (Part II Ch 7): Finding the Unknown (NCERT Ganita Prakash)
 * 4 Interactive Algebra Simulation Modules — Balance Pan Model, Systematic Step-by-Step Solver, Mend the Mistake & Bījagaṇita
 */
(function (global) {
  'use strict';

  function verifySolution(a, b, c, candidateX) {
    const lhs = Math.round((a * candidateX + b) * 1000) / 1000;
    return { lhs, rhs: c, matches: Math.abs(lhs - c) < 1e-6 };
  }

  const Ch7_15 = {
    num: 15,
    grade: 7,
    part: 2,
    title: 'Finding the Unknown',
    subtitle: 'Balance weighing pans (LHS = RHS), solve linear equations step by step, verify by substitution & mend mistakes',
    icon: '⚖️',
    verifySolution,
    modules: [
      {
        id: '7.15.1',
        num: '15.1',
        shortTitle: 'Balance Scale Model',
        title: '15.1 Visual Weighing Balance (Keeping LHS = RHS)',
        explore: 'Model an equation as a balanced beam! Subtracting the same weight from BOTH pans keeps the scale horizontal while isolating the unknown sack x.',
        keyTerms: 'Unknown (x), Equation (LHS = RHS), Equal Operations Preserve Balance.',
        instruction: 'Click balanced operations (applied to BOTH sides!) or test a one-sided change to see the scale tip out of balance.',
        supportsUndo: true,
        initState() {
          // 2x + 4 = 14 (true x = 5)
          return { sacksL: 2, wL: 4, wR: 14, trueX: 5 };
        },
        panWeights(st) {
          const left = st.sacksL * st.trueX + st.wL;
          const right = st.wR;
          return { left, right, balanced: left === right };
        },
        getReadout(st) {
          const pw = this.panWeights(st);
          return [
            { cls: 'blue', text: `Equation: ${st.sacksL}x${st.wL ? ' + ' + st.wL : ''} = ${st.wR}` },
            { cls: pw.balanced ? 'green' : 'rose', text: pw.balanced ? 'Scale Balanced (LHS = RHS)' : 'OUT OF BALANCE! (LHS ≠ RHS)' }
          ];
        },
        getSteps(st) {
          const rhsRem = st.wR - st.wL;
          const xVal = st.sacksL ? Number((rhsRem / st.sacksL).toFixed(2)) : 0;
          return [
            { title: '1. Balance Equation Setup', formula: `${st.sacksL}x + ${st.wL} = ${st.wR}`, sub: 'Every valid algebraic move applies equally to BOTH sides of the weighing pan.', result: `x = ${xVal}` },
            { title: '2. Isolate Unknown Term Then Solve', formula: `${st.sacksL}x = ${st.wR} − ${st.wL} = ${rhsRem}  ⇒  x = ${rhsRem} ÷ ${st.sacksL} = ${xVal}`, sub: 'Subtract constants first, then divide equally across sacks.', result: `x = ${xVal}` }
          ];
        },
        getObservation(st) {
          const pw = this.panWeights(st);
          if (!pw.balanced) return `Changing only ONE side breaks equality (${pw.left} kg ≠ ${pw.right} kg)! Always undo or apply operations to BOTH sides equally.`;
          if (st.sacksL === 1 && st.wL === 0) return `Unknown isolated: 1x = ${st.wR} kg! Check: original 2(${st.wR}) + 4 = 14 ✓`;
          return 'Remove +4 kg from BOTH pans first, then halve BOTH pans to isolate x!';
        },
        renderSVG(st) {
          const pw = this.panWeights(st);
          const tilt = pw.balanced ? 0 : (pw.left > pw.right ? -10 : 10);
          return `
            <polygon points="340,220 315,310 365,310" fill="var(--ml-surface)" stroke="var(--ml-sub)" stroke-width="2.5" />
            <g transform="rotate(${tilt}, 340, 220)">
              <line x1="130" y1="220" x2="550" y2="220" stroke="var(--ml-cyan)" stroke-width="5" stroke-linecap="round" />
              <rect x="85" y="155" width="130" height="58" rx="10" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />
              <text x="150" y="190" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">${st.sacksL}×[x] + ${st.wL}kg</text>
              <rect x="465" y="155" width="130" height="58" rx="10" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />
              <text x="530" y="190" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">${st.wR} kg</text>
            </g>
            <text x="340" y="345" text-anchor="middle" font-size="14" font-weight="800" fill="${pw.balanced ? 'var(--ml-green)' : 'var(--ml-rose)'}">
              ${pw.balanced ? `Balanced Equality: ${st.sacksL}x + ${st.wL} = ${st.wR}` : `Unbalanced: ${pw.left} kg ≠ ${pw.right} kg`}
            </text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Valid Balanced Moves (Both Sides)</div>
              <button class="ml-btn" onclick="MathLabCore.act('sub4')">Subtract 4 kg from BOTH Sides</button>
              <button class="ml-btn" onclick="MathLabCore.act('div2')">Divide BOTH Sides by 2</button>
              <div class="ml-ctrl-label" style="margin-top:6px;">Test Unbalanced Error</div>
              <button class="ml-btn" onclick="MathLabCore.act('bad')">Subtract 4 kg from LEFT Only!</button>
            </div>
          `;
        },
        action(st, name) {
          if (name === 'sub4') {
            if (st.wL < 4 || st.wR < 4) return 'Weights already subtracted!';
            st.wL -= 4; st.wR -= 4;
          } else if (name === 'div2') {
            if (st.wL !== 0) return 'Remove the +4 kg constant from both sides before dividing by 2!';
            if (st.sacksL % 2 !== 0 || st.wR % 2 !== 0) return 'Already divided!';
            st.sacksL /= 2; st.wR /= 2;
          } else if (name === 'bad') {
            if (st.wL >= 4) st.wL -= 4;
          }
        }
      },

      {
        id: '7.15.2',
        num: '15.2',
        shortTitle: 'Systematic Solver',
        title: '15.2 Step-by-Step Equation Solver & Substitution Verification',
        explore: 'Solve linear equations ax + b = c systematically without skipping reasoning steps, and substitute your solution back into the original equation to verify LHS = RHS.',
        keyTerms: 'Expression vs Equation, Inverse Step, Solution Verification.',
        instruction: 'Select an NCERT equation (including Matchstick 2n + 1 = 99 & Marbles 2y + 30 = 60), step through transformations, and test custom verification values.',
        initState() {
          return { a: 2, b: 1, c: 99, testVal: 49 };
        },
        getReadout(st) {
          const sol = (st.c - st.b) / st.a;
          const v = verifySolution(st.a, st.b, st.c, st.testVal);
          return [
            { cls: 'blue', text: `${st.a}x ${st.b >= 0 ? '+ ' + st.b : '− ' + Math.abs(st.b)} = ${st.c}` },
            { cls: v.matches ? 'green' : 'rose', text: `Test x=${st.testVal}: LHS=${v.lhs} ${v.matches ? '==' : '≠'} ${st.c}` },
            { cls: 'purple', text: `Exact x = ${sol}` }
          ];
        },
        getSteps(st) {
          const rhs1 = st.c - st.b;
          const xExact = Number((rhs1 / st.a).toFixed(2));
          const testLhs = st.a * st.testVal + st.b;
          return [
            { title: '1. Solve Systematic Two-Step Equation', formula: `${st.a}x + (${st.b}) = ${st.c}  ⇒  ${st.a}x = ${rhs1}  ⇒  x = ${xExact}`, sub: 'Invert addition/subtraction before dividing by x’s coefficient.', result: `x = ${xExact}` },
            { title: '2. Test Candidate Value', formula: `At x=${st.testVal}: LHS = ${st.a}(${st.testVal}) + (${st.b}) = ${testLhs}`, sub: testLhs === st.c ? 'Exact equality satisfied ✓' : `Off by ${testLhs - st.c} from ${st.c}.`, result: testLhs === st.c ? 'Solved ✓' : `Need x=${xExact}` }
          ];
        },
        getObservation(st) {
          const sol = (st.c - st.b) / st.a;
          return `Step 1: Subtract ${st.b} from both sides → ${st.a}x = ${st.c - st.b}. Step 2: Divide both sides by ${st.a} → x = ${sol}. Substituting x = ${sol} back checks ${st.a}(${sol}) + ${st.b} = ${st.c}!`;
        },
        renderStage(st) {
          const diff = st.c - st.b;
          const sol = diff / st.a;
          const v = verifySolution(st.a, st.b, st.c, st.testVal);
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Expression vs Equation</strong>
                Expression alone: <strong>${st.a}x ${st.b >= 0 ? '+ ' + st.b : '− ' + Math.abs(st.b)}</strong> &nbsp;|&nbsp; Equation sets it equal to RHS: <strong>= ${st.c}</strong>
              </div>
              <table class="ml-data-table">
                <thead><tr><th>Step</th><th>Equation State</th><th>Transformation Applied</th></tr></thead>
                <tbody>
                  <tr><td>Given</td><td class="num">${st.a}x + ${st.b} = ${st.c}</td><td>Original equation</td></tr>
                  <tr><td>Step 1</td><td class="num">${st.a}x = ${diff}</td><td>Subtract ${st.b} from BOTH sides</td></tr>
                  <tr><td>Step 2</td><td class="num" style="color:var(--ml-green);font-weight:800;">x = ${sol}</td><td>Divide BOTH sides by ${st.a}</td></tr>
                </tbody>
              </table>
              <div class="ml-box ${v.matches ? 'ml-box-green' : ''}" style="${!v.matches ? 'background:var(--ml-rose-soft);border:1px solid var(--ml-rose);' : ''}">
                <strong class="ml-box-lbl">Verification at x = ${st.testVal}</strong>
                LHS = ${st.a}(${st.testVal}) + ${st.b} = <strong>${v.lhs}</strong> &nbsp;${v.matches ? '=== RHS ✓ Verified Solution!' : `≠ ${st.c} (Not a solution!)`}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Equation Presets</div>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[2,1,99,49])">Matchsticks: 2n + 1 = 99</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[2,30,60,15])">Marbles: 2y + 30 = 60</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[100,75,250,1.75])">100x + 75 = 250</button>
              <label style="font-size:0.75rem;margin-top:6px;">Substitute Test Value x:
                <input class="ml-input" type="number" step="0.25" value="${st.testVal}" onchange="MathLabCore.act('test',this.value)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; st.c = val[2]; st.testVal = val[3]; }
          if (name === 'test') {
            const n = Number(val);
            if (!Number.isFinite(n)) return 'Enter a numeric value to test.';
            st.testVal = n;
          }
        }
      },

      {
        id: '7.15.3',
        num: '15.3',
        shortTitle: 'Mend the Mistake',
        title: '15.3 Mind the Mistake, Mend the Mistake',
        explore: 'Spot common algebraic errors—wrong sign transposition or changing only one side—by testing the buggy answer back into the original equation!',
        keyTerms: 'Error Analysis, Sign Transposition, Symmetry Check.',
        instruction: 'Inspect the flawed derivation and click "Mend Mistake" to see why checking LHS = RHS catches wrong steps immediately.',
        initState() {
          return { idx: 0, mended: false };
        },
        cases: [
          {
            eq: '3x − 5 = 10', badStep: '3x = 10 − 5 = 5 → x = 5/3', badCheck: '3(5/3) − 5 = 0 ≠ 10',
            goodStep: 'Add 5 to BOTH sides: 3x = 10 + 5 = 15 → x = 5', goodCheck: '3(5) − 5 = 10 ✓'
          },
          {
            eq: '4(x + 2) = 20', badStep: '4x + 2 = 20 → 4x = 18', badCheck: '4(4.5 + 2) = 26 ≠ 20',
            goodStep: 'Distribute or divide both by 4: x + 2 = 5 → x = 3', goodCheck: '4(3 + 2) = 20 ✓'
          }
        ],
        getReadout(st) {
          const c = this.cases[st.idx];
          return [{ cls: st.mended ? 'green' : 'rose', text: st.mended ? c.goodCheck : c.badCheck }];
        },
        getObservation(st) {
          const c = this.cases[st.idx];
          return st.mended ? `Mended! ${c.goodStep}` : `Flaw: ${c.badStep}. Substituting back proves ${c.badCheck}!`;
        },
        renderStage(st) {
          const c = this.cases[st.idx];
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue"><strong>Original Equation:</strong> ${c.eq}</div>
              <div class="ml-box" style="background:var(--ml-rose-soft);border:1px solid var(--ml-rose);">
                <strong class="ml-box-lbl" style="color:var(--ml-rose);">Student Mistake</strong>
                <div>${c.badStep}</div>
                <div style="margin-top:4px;font-weight:800;">Check: ${c.badCheck}</div>
              </div>
              ${st.mended ? `
                <div class="ml-box ml-box-green">
                  <strong class="ml-box-lbl">Corrected Algebraic Solution</strong>
                  <div>${c.goodStep}</div>
                  <div style="margin-top:4px;font-weight:800;">Verified: ${c.goodCheck}</div>
                </div>
              ` : ''}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.idx === 0 ? 'active' : ''}" onclick="MathLabCore.act('pick',0)">Case 1: 3x − 5 = 10</button>
              <button class="ml-btn ${st.idx === 1 ? 'active' : ''}" onclick="MathLabCore.act('pick',1)">Case 2: 4(x + 2) = 20</button>
              <button class="ml-btn active" onclick="MathLabCore.act('mend',${!st.mended})">${st.mended ? 'Show Mistake Only' : '✓ Mend Mistake & Verify'}</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pick') { st.idx = Number(val); st.mended = false; }
          if (name === 'mend') st.mended = !!val;
        }
      },

      {
        id: '7.15.4',
        num: '15.4',
        shortTitle: 'Bījagaṇita & Tricks',
        title: '15.4 A Pinch of History: Bījagaṇita & Number-Trick Proof',
        explore: 'See why NCERT calls algebra bījagaṇita ("seed-calculation"): trace the "Think of Any Number" magic trick with x AND solve Bhāskarāchārya’s 1150 CE horse puzzle!',
        keyTerms: 'Bījagaṇita (Seed), Identity Cancellation (x − x = 0), Bhāskarāchārya (1150 CE).',
        instruction: 'Pick ANY starting number x (even negative or decimal!) and watch x cancel out completely in Step 4, leaving 8 every time!',
        initState() {
          return { x: 7, mode: 'trick' };
        },
        getReadout(st) {
          return st.mode === 'trick'
            ? [{ cls: 'green', text: `Start x = ${st.x} → Always Ends at 8!` }]
            : [{ cls: 'purple', text: '6x + 300 = 10x − 100 → Price of 1 horse x = ₹100' }];
        },
        getObservation(st) {
          return st.mode === 'trick'
            ? `(2x + 10)/2 simplifies to x + 5. Subtracting your original x kills the variable completely, leaving 5 + 3 = 8 regardless of x!`
            : `Bhāskarāchārya's 1150 CE puzzle: Man 1 has 6 horses + ₹300, Man 2 has 10 horses − ₹100 debt. Equal wealth means 4x = 400 → each horse costs ₹100!`;
        },
        renderStage(st) {
          if (st.mode === 'bhaskara') {
            return `
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Bījagaṇita (Bhāskarāchārya, 1150 CE)</strong>
                <div>6x + 300 = 10x − 100</div>
                <div>Add 100 to both sides: 6x + 400 = 10x</div>
                <div>Subtract 6x from both sides: 400 = 4x</div>
                <div style="margin-top:6px;font-weight:800;">Divide by 4: Each horse costs x = ₹100 (Total wealth = ₹900 each)!</div>
              </div>
            `;
          }
          const s1 = 2 * st.x, s2 = s1 + 10, s3 = s2 / 2, s4 = s3 - st.x, s5 = s4 + 3;
          return `
            <table class="ml-data-table">
              <thead><tr><th>Instruction</th><th>With Your Number</th><th>With Bīja (Seed x)</th></tr></thead>
              <tbody>
                <tr><td>Think of a number</td><td class="num">${st.x}</td><td class="num">x</td></tr>
                <tr><td>Multiply by 2</td><td class="num">${s1}</td><td class="num">2x</td></tr>
                <tr><td>Add 10</td><td class="num">${s2}</td><td class="num">2x + 10</td></tr>
                <tr><td>Divide by 2</td><td class="num">${s3}</td><td class="num">x + 5</td></tr>
                <tr><td>Subtract original number</td><td class="num">${s4}</td><td class="num">5 (x cancels!)</td></tr>
                <tr style="background:var(--ml-green-soft);font-weight:800;"><td>Add 3</td><td class="num">${s5}</td><td class="num">8 Always!</td></tr>
              </tbody>
            </table>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.mode === 'trick' ? 'active' : ''}" onclick="MathLabCore.act('mode','trick')">Algebraic Trick (Always 8)</button>
              <button class="ml-btn ${st.mode === 'bhaskara' ? 'active' : ''}" onclick="MathLabCore.act('mode','bhaskara')">Bhāskarāchārya (1150 CE)</button>
              ${st.mode === 'trick' ? `<label style="font-size:0.75rem;margin-top:6px;">Your Starting x:<input class="ml-input" type="number" value="${st.x}" onchange="MathLabCore.act('x',this.value)"></label>` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          if (name === 'x') {
            const n = Number(val);
            if (!Number.isFinite(n)) return 'Enter any number for x.';
            st.x = n;
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-15', Ch7_15);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_15;
})(typeof window !== 'undefined' ? window : globalThis);
