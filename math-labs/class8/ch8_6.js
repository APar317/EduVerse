/**
 * Class 8 — Part I, Chapter 6: We Distribute, Yet Things Multiply (NCERT Ganita Prakash)
 * 4 Interactive Algebra & Area-Identity Modules — Binomial Expansion, (a+b)², (a−b)² & a²−b², Mental Identities & Mistake Fixer
 */
(function (global) {
  'use strict';

  const Ch8_6 = {
    num: 6, displayNum: 6, grade: 8, part: 1,
    title: 'We Distribute, Yet Things Multiply',
    subtitle: 'Expand binomials visually, verify identities (a+b)², (a−b)² & a²−b², speed up squares & fix errors',
    icon: '✖️',
    modules: [
      {
        id: '8.6.1', num: '6.1', shortTitle: 'Identity (a + b)² Area',
        title: '6.1 Visual Proof of Identity 1A: (a + b)² = a² + 2ab + b²',
        explore: 'Partition a square of side (a + b) vertically & horizontally: you get FOUR pieces — two squares (a² and b²) and TWO equal rectangles (ab + ab = 2ab)!',
        keyTerms: 'Identity (a + b)², Cross Term 2ab, Binomial Expansion.',
        instruction: 'Adjust lengths a and b (1–8) to resize the 4 geometric sub-regions and prove (a + b)² ≠ a² + b²!',
        initState() { return { a: 6, b: 3 }; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `(${st.a} + ${st.b})² = ${(st.a + st.b) ** 2}` },
            { cls: 'green', text: `${st.a}² + 2(${st.a}·${st.b}) + ${st.b}² = ${st.a ** 2} + ${2 * st.a * st.b} + ${st.b ** 2}` }
          ];
        },
        getObservation(st) {
          return `Total area = ${st.a ** 2} (blue) + ${st.a * st.b} + ${st.a * st.b} (2 orange rectangles) + ${st.b ** 2} (purple) = ${(st.a + st.b) ** 2}. Forgetting 2ab misses ${2 * st.a * st.b} square units!`;
        },
        renderSVG(st) {
          const s = 28, x0 = 180, y0 = 60;
          const aw = st.a * s, bw = st.b * s;
          return `
            <rect x="${x0}" y="${y0}" width="${aw}" height="${aw}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />
            <rect x="${x0 + aw}" y="${y0}" width="${bw}" height="${aw}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />
            <rect x="${x0}" y="${y0 + aw}" width="${aw}" height="${bw}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />
            <rect x="${x0 + aw}" y="${y0 + aw}" width="${bw}" height="${bw}" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="2" />
            <text x="${x0 + aw / 2}" y="${y0 + aw / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-blue)">a² = ${st.a ** 2}</text>
            <text x="${x0 + aw + bw / 2}" y="${y0 + aw / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">ab=${st.a * st.b}</text>
            <text x="${x0 + aw / 2}" y="${y0 + aw + bw / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">ab=${st.a * st.b}</text>
            <text x="${x0 + aw + bw / 2}" y="${y0 + aw + bw / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-purple)">b²=${st.b ** 2}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">a = ${st.a}<input type="range" min="2" max="8" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">b = ${st.b}<input type="range" min="1" max="5" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.6.2', num: '6.2', shortTitle: 'Identities 1B & 1C',
        title: '6.2 Difference Square (a − b)² & Difference of Two Squares (a² − b²)',
        explore: 'Compare (a − b)² vs (b − a)² (always identical!) and verify (a + b)(a − b) = a² − b², expressing numbers like 100 = 26² − 24²!',
        keyTerms: '(a − b)² = a² − 2ab + b², Difference of Squares a² − b².',
        instruction: 'Adjust a and b to verify (a + b)(a − b) = a² − b² and (a − b)² = (b − a)² dynamically.',
        initState() { return { a: 8, b: 3 }; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `(${st.a}+${st.b})(${st.a}−${st.b}) = ${(st.a + st.b) * (st.a - st.b)}` },
            { cls: 'green', text: `${st.a}² − ${st.b}² = ${st.a ** 2 - st.b ** 2}` },
            { cls: 'purple', text: `(${st.a}−${st.b})² = (${st.b}−${st.a})² = ${(st.a - st.b) ** 2}` }
          ];
        },
        getSteps(st) {
          const sum = st.a + st.b, diff = st.a - st.b, prod = sum * diff;
          return [
            { title: '1. Difference of Squares Factor Form', formula: `(${st.a} + ${st.b})(${st.a} − ${st.b}) = ${sum} × ${diff} = ${prod}`, sub: 'Cross-terms +ab and −ab cancel out cleanly!', result: `${prod}` },
            { title: '2. Verify Squares Subtraction', formula: `${st.a}² − ${st.b}² = ${st.a ** 2} − ${st.b ** 2} = ${st.a ** 2 - st.b ** 2}`, sub: `Also (${st.a}−${st.b})² = ${(st.a - st.b) ** 2}.`, result: `= ${prod} ✓` }
          ];
        },
        getObservation(st) {
          return `Notice (${st.a} − ${st.b})² = (${st.b} − ${st.a})² = ${(st.a - st.b) ** 2} because negatives squared cancel! Meanwhile a² − b² factors cleanly into (${st.a} + ${st.b})(${st.a} − ${st.b}).`;
        },
        renderStage(st) {
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Identity 1B: (a − b)² = a² − 2ab + b²</strong>
                (${st.a} − ${st.b})² = ${st.a ** 2} − ${2 * st.a * st.b} + ${st.b ** 2} = <strong>${(st.a - st.b) ** 2}</strong> (same as (${st.b} − ${st.a})²)
              </div>
              <div class="ml-box ml-box-green">
                <strong class="ml-box-lbl">Identity 1C: a² − b² = (a + b)(a − b)</strong>
                ${st.a}² − ${st.b}² = ${st.a ** 2} − ${st.b ** 2} = <strong>${st.a ** 2 - st.b ** 2}</strong> = ${st.a + st.b} × ${st.a - st.b}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">a = ${st.a}<input type="range" min="2" max="30" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">b = ${st.b}<input type="range" min="1" max="25" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[26,24])">NCERT: 26² − 24² = 100</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
          else st[name] = Number(val);
        }
      },

      {
        id: '8.6.3', num: '6.3', shortTitle: 'Fast Mental Squares',
        title: '6.3 Mental Calculation via Algebraic Identities (e.g. 46²)',
        explore: 'Use (40 + 6)² or (50 − 4)² to compute 46² mentally without column multiplication, and check products like 52 × 48 = 50² − 2²!',
        keyTerms: 'Smart Splitting (Base ± Offset), Mental Squaring.',
        instruction: 'Pick a 2-digit number N near 50 or 40 and compare Identity 1A vs Identity 1B computation.',
        initState() { return { n: 46 }; },
        getReadout(st) { return [{ cls: 'green', text: `${st.n}² = ${st.n * st.n}` }]; },
        getObservation(st) {
          const tens = Math.floor(st.n / 10) * 10, u = st.n % 10;
          return `Using 1A: (${tens} + ${u})² = ${tens * tens} + ${2 * tens * u} + ${u * u} = ${st.n * st.n}!`;
        },
        renderStage(st) {
          const tens = Math.floor(st.n / 10) * 10, u = st.n % 10;
          const nxt = tens + 10, d = nxt - st.n;
          return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Identity 1A: (${tens} + ${u})²</strong>
                <div>${tens}² = ${tens ** 2}</div>
                <div>+ 2(${tens})(${u}) = +${2 * tens * u}</div>
                <div>+ ${u}² = +${u ** 2}</div>
                <div style="margin-top:4px;font-weight:800;">= ${st.n ** 2}</div>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Identity 1B: (${nxt} − ${d})²</strong>
                <div>${nxt}² = ${nxt ** 2}</div>
                <div>− 2(${nxt})(${d}) = −${2 * nxt * d}</div>
                <div>+ ${d}² = +${d ** 2}</div>
                <div style="margin-top:4px;font-weight:800;">= ${st.n ** 2}</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Two-Digit N = ${st.n}<input type="range" min="11" max="99" value="${st.n}" oninput="MathLabCore.act('n',this.value)"></label></div>`;
        },
        action(st, name, val) { st.n = Number(val); }
      },

      {
        id: '8.6.4', num: '6.4', shortTitle: 'Mend the Mistake',
        title: '6.4 Mind the Mistake, Mend the Mistake (Binomial & Distribution)',
        explore: 'Spot false algebraic claims—like claiming 3(a + b) = 3a + b or (x + 3)² = x² + 9—using concrete numerical substitution counterexamples!',
        keyTerms: 'Distributive Oversight, Missing Cross Term, Counterexample.',
        instruction: 'Select a common student error and vary test value x to observe why the wrong identity fails!',
        initState() { return { idx: 0, x: 4 }; },
        cases: [
          { left: '(x + 3)²', wrong: 'x² + 9', good: 'x² + 6x + 9', fL: x => (x + 3) ** 2, fW: x => x * x + 9, fG: x => x * x + 6 * x + 9 },
          { left: '3(x + 2)', wrong: '3x + 2', good: '3x + 6', fL: x => 3 * (x + 2), fW: x => 3 * x + 2, fG: x => 3 * x + 6 }
        ],
        getReadout(st) {
          const c = this.cases[st.idx];
          return [
            { cls: 'green', text: `${c.left} = ${c.good} = ${c.fG(st.x)}` },
            { cls: 'rose', text: `Buggy (${c.wrong}) = ${c.fW(st.x)}` }
          ];
        },
        getObservation(st) {
          const c = this.cases[st.idx];
          return `Testing x = ${st.x}: true value is ${c.fL(st.x)} (matching ${c.good}), whereas "${c.wrong}" only gives ${c.fW(st.x)}!`;
        },
        renderStage(st) {
          const c = this.cases[st.idx];
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="ml-box ml-box-green"><strong>True Identity:</strong> ${c.left} = <strong>${c.good}</strong> (= ${c.fG(st.x)} at x=${st.x})</div>
              <div class="ml-box" style="background:var(--ml-rose-soft);border:1px solid var(--ml-rose);"><strong>Incorrect Expansion:</strong> ${c.wrong} (= ${c.fW(st.x)} ≠ ${c.fL(st.x)})</div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.idx === 0 ? 'active' : ''}" onclick="MathLabCore.act('idx',0)">(x + 3)² Error</button>
              <button class="ml-btn ${st.idx === 1 ? 'active' : ''}" onclick="MathLabCore.act('idx',1)">3(x + 2) Error</button>
              <label style="font-size:0.75rem;">Test x = ${st.x}<input type="range" min="1" max="10" value="${st.x}" oninput="MathLabCore.act('x',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-6', Ch8_6);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_6;
})(typeof window !== 'undefined' ? window : globalThis);
