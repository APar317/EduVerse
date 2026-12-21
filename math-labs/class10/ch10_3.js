/**
 * Class 10 — Part I, Chapter 3: Pair of Linear Equations in Two Variables (CBSE/NCERT)
 * 4 Interactive Simulation Labs: Two-Line Graph, 3 Solution Types, Substitution/Elimination/Cross-Mul, Word Models
 */
(function (global) {
  'use strict';

  const OX = 340, OY = 210, STEP = 32;
  const toSvg = (x, y) => ({ x: OX + x * STEP, y: OY - y * STEP });

  function analyzePair(a1, b1, c1, a2, b2, c2) {
    const det = a1 * b2 - a2 * b1;
    if (Math.abs(det) > 1e-6) {
      const x = Number(((b1 * c2 - b2 * c1) / det).toFixed(3));
      const y = Number(((c1 * a2 - c2 * a1) / det).toFixed(3));
      return { kind: 'unique', label: 'Intersecting (Unique Solution • Consistent)', x, y, det };
    }
    const coin = Math.abs(a1 * c2 - a2 * c1) < 1e-6 && Math.abs(b1 * c2 - b2 * c1) < 1e-6;
    return coin
      ? { kind: 'coincident', label: 'Coincident (Infinitely Many • Dependent)', det: 0 }
      : { kind: 'parallel', label: 'Parallel (No Solution • Inconsistent)', det: 0 };
  }

  function drawTwoLines(a1, b1, c1, a2, b2, c2) {
    let out = `
      <line x1="20" y1="${OY}" x2="660" y2="${OY}" stroke="var(--ml-sub)" stroke-width="1.6" />
      <line x1="${OX}" y1="15" x2="${OX}" y2="405" stroke="var(--ml-sub)" stroke-width="1.6" />
    `;
    const plotLine = (a, b, c, col) => {
      if (Math.abs(b) > 1e-6) {
        const p1 = toSvg(-8, (-a * -8 - c) / b);
        const p2 = toSvg(8, (-a * 8 - c) / b);
        return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${col}" stroke-width="3" />`;
      }
      if (Math.abs(a) > 1e-6) {
        const xv = -c / a;
        const p1 = toSvg(xv, -6), p2 = toSvg(xv, 6);
        return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${col}" stroke-width="3" />`;
      }
      return '';
    };
    out += plotLine(a1, b1, c1, 'var(--ml-cyan)');
    out += plotLine(a2, b2, c2, 'var(--ml-orange)');
    const res = analyzePair(a1, b1, c1, a2, b2, c2);
    if (res.kind === 'unique' && Math.abs(res.x) <= 8 && Math.abs(res.y) <= 6) {
      const p = toSvg(res.x, res.y);
      out += `<circle cx="${p.x}" cy="${p.y}" r="6.5" fill="var(--ml-green)" stroke="#fff" stroke-width="2" />`;
      out += `<text x="${p.x + 10}" y="${p.y - 8}" font-size="12" font-weight="800" fill="var(--ml-green)">(${res.x}, ${res.y})</text>`;
    }
    return out;
  }

  const Ch10_3 = {
    num: 3, displayNum: 3, grade: 10, part: 1,
    title: 'Pair of Linear Equations in Two Variables',
    subtitle: 'Graphical Intersections, Ratio Consistency Conditions, Substitution / Elimination / Cross-Multiplication & Word Problems',
    icon: '✖️',
    analyzePair,
    modules: [
      {
        id: '10.3.1', num: '3.1', shortTitle: 'Two-Line Graph Lab',
        title: '3.1 Two-Line Graph Laboratory: Standard Form a₁x + b₁y + c₁ = 0',
        explore: 'Every point on Line 1 solves Equation 1 and every point on Line 2 solves Equation 2. The common intersection point (x, y) solves BOTH equations simultaneously!',
        keyTerms: 'Simultaneous Linear System, Unique Intersection, Parallel, Coincident.',
        instruction: 'Adjust coefficients of Line 1 and Line 2 to watch lines tilt and locate their exact common solution.',
        formulas: [
          { eq: 'a₁x + b₁y + c₁ = 0   &   a₂x + b₂y + c₂ = 0', vars: 'Coefficients aᵢ, bᵢ, cᵢ', condition: 'Point (x₀, y₀) is a solution iff BOTH equations turn true', example: 'x + y − 5 = 0 and x − y − 1 = 0 cross at (3, 2)' }
        ],
        initState() { return { a1: 1, b1: 1, c1: -5, a2: 1, b2: -1, c2: -1 }; },
        getReadout(st) {
          const r = analyzePair(st.a1, st.b1, st.c1, st.a2, st.b2, st.c2);
          return [
            { cls: 'blue', text: r.label },
            { cls: r.kind === 'unique' ? 'green' : 'purple', text: r.kind === 'unique' ? `Solution: (${r.x}, ${r.y})` : (r.kind === 'parallel' ? '0 Solutions' : '∞ Solutions') }
          ];
        },
        getSteps(st) {
          const r = analyzePair(st.a1, st.b1, st.c1, st.a2, st.b2, st.c2);
          return [
            { title: '1. Inspect Both Equations', formula: `L₁: ${st.a1}x + (${st.b1})y + (${st.c1}) = 0   |   L₂: ${st.a2}x + (${st.b2})y + (${st.c2}) = 0`, sub: 'Each equation plots a straight line on the Cartesian plane.', result: r.kind },
            { title: '2. Determinant & Intersection Coordinates', formula: r.kind === 'unique' ? `x = ${r.x}, y = ${r.y}` : r.label, sub: r.kind === 'unique' ? `Check L₁: ${st.a1}(${r.x}) + (${st.b1})(${r.y}) + (${st.c1}) = 0 ✓` : 'Determinant a₁b₂ − a₂b₁ = 0 prevents a single unique crossing.', result: r.kind === 'unique' ? `(${r.x}, ${r.y})` : 'det = 0' }
          ];
        },
        getObservation(st) { return analyzePair(st.a1, st.b1, st.c1, st.a2, st.b2, st.c2).label; },
        renderSVG(st) { return drawTwoLines(st.a1, st.b1, st.c1, st.a2, st.b2, st.c2); },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Line 1: a₁x + b₁y + c₁ = 0</div>
              <label style="font-size:0.74rem;">a₁=${st.a1}<input type="range" min="-3" max="3" value="${st.a1}" oninput="MathLabCore.act('a1',this.value)"></label>
              <label style="font-size:0.74rem;">b₁=${st.b1}<input type="range" min="-3" max="3" value="${st.b1}" oninput="MathLabCore.act('b1',this.value)"></label>
              <label style="font-size:0.74rem;">c₁=${st.c1}<input type="range" min="-8" max="8" value="${st.c1}" oninput="MathLabCore.act('c1',this.value)"></label>
              <div class="ml-ctrl-label" style="margin-top:6px;">Line 2: a₂x + b₂y + c₂ = 0</div>
              <label style="font-size:0.74rem;">a₂=${st.a2}<input type="range" min="-3" max="3" value="${st.a2}" oninput="MathLabCore.act('a2',this.value)"></label>
              <label style="font-size:0.74rem;">b₂=${st.b2}<input type="range" min="-3" max="3" value="${st.b2}" oninput="MathLabCore.act('b2',this.value)"></label>
              <label style="font-size:0.74rem;">c₂=${st.c2}<input type="range" min="-8" max="8" value="${st.c2}" oninput="MathLabCore.act('c2',this.value)"></label>
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Solve x + y − 5 = 0 and x − y − 1 = 0: what is the x-coordinate of the unique solution?',
          type: 'numeric',
          hint: 'Add the two equations cleanly to eliminate y: 2x − 6 = 0.',
          verify(st, ans) {
            return Number(ans) === 3
              ? { ok: true, msg: 'Exact! Adding equations gives 2x = 6 ⇒ x = 3 (and y = 2).' }
              : { ok: false, msg: 'Check sign when solving x + y = 5 and x − y = 1: x = (5+1)/2 = 3.' };
          }
        }
      },

      {
        id: '10.3.2', num: '3.2', shortTitle: '3 Solution Types',
        title: '3.2 Three Types of Solutions: Comparing Ratios a₁/a₂, b₁/b₂, c₁/c₂',
        explore: 'Compare the three coefficient ratios WITHOUT even plotting! a₁/a₂ ≠ b₁/b₂ ⇒ Intersecting (Unique); a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ Parallel (No solution); all three equal ⇒ Coincident (Infinitely many).',
        keyTerms: 'Consistent, Inconsistent, Dependent System, Coefficient Ratios.',
        instruction: 'Switch between the 3 NCERT ratio experiments or adjust multiplier k to verify graphical vs algebraic equivalence.',
        formulas: [
          { eq: 'a₁/a₂ ≠ b₁/b₂ (1 sol) | a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (0 sol) | all = (∞ sol)', vars: 'Ratios of corresponding coefficients', condition: 'Keep all constants on the SAME side (= 0) before comparing c₁/c₂!', example: '2x + 3y − 9 = 0 & 4x + 6y − 18 = 0 give 2/4 = 3/6 = −9/−18 = 1/2 ⇒ Coincident' }
        ],
        initState() { return { exp: 'unique' }; },
        getCase(st) {
          if (st.exp === 'unique') return { a1: 1, b1: -2, c1: 0, a2: 3, b2: 4, c2: -20 };
          if (st.exp === 'parallel') return { a1: 1, b1: 2, c1: -4, a2: 2, b2: 4, c2: -12 };
          return { a1: 2, b1: 3, c1: -9, a2: 4, b2: 6, c2: -18 };
        },
        getReadout(st) {
          const p = this.getCase(st);
          const r = analyzePair(p.a1, p.b1, p.c1, p.a2, p.b2, p.c2);
          return [{ cls: r.kind === 'unique' ? 'green' : r.kind === 'parallel' ? 'rose' : 'purple', text: r.label }];
        },
        getSteps(st) {
          const p = this.getCase(st);
          return [
            { title: '1. Compute Ratios a₁/a₂, b₁/b₂, c₁/c₂', formula: `a₁/a₂ = ${p.a1}/${p.a2},   b₁/b₂ = ${p.b1}/${p.b2},   c₁/c₂ = ${p.c1}/${p.c2}`, sub: 'Compare x-ratio vs y-ratio first; if equal, check constant ratio c₁/c₂.', result: st.exp.toUpperCase() },
            { title: '2. Classify Geometry & Consistency', formula: st.exp === 'unique' ? 'a₁/a₂ ≠ b₁/b₂ ⇒ Intersecting Lines (1 Solution)' : st.exp === 'parallel' ? 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ Parallel Lines (No Solution)' : 'a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ Same Line (∞ Solutions)', sub: 'Consistent systems have at least 1 solution; Parallel systems have 0.', result: st.exp === 'parallel' ? 'Inconsistent' : 'Consistent ✓' }
          ];
        },
        getObservation(st) { return this.getReadout(st)[0].text; },
        renderSVG(st) { const p = this.getCase(st); return drawTwoLines(p.a1, p.b1, p.c1, p.a2, p.b2, p.c2); },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.exp === 'unique' ? 'active' : ''}" onclick="MathLabCore.act('exp','unique')">1. Unique Solution (x−2y=0, 3x+4y=20)</button>
              <button class="ml-btn ${st.exp === 'parallel' ? 'active' : ''}" onclick="MathLabCore.act('exp','parallel')">2. No Solution (x+2y=4, 2x+4y=12)</button>
              <button class="ml-btn ${st.exp === 'coincident' ? 'active' : ''}" onclick="MathLabCore.act('exp','coincident')">3. Infinite Solutions (2x+3y=9, 4x+6y=18)</button>
            </div>
          `;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'For what value of k do kx + 3y − 5 = 0 and 4x + 6y − 10 = 0 have INFINITELY MANY solutions?',
          type: 'numeric',
          hint: 'Coincident requires k/4 = 3/6 = −5/−10 = 1/2.',
          verify(st, ans) {
            return Number(ans) === 2
              ? { ok: true, msg: 'Exact! k/4 = 3/6 = 1/2 gives k = 2.' }
              : { ok: false, msg: 'Set ratio a₁/a₂ equal to b₁/b₂: k/4 = 3/6 = 1/2 ⇒ k = 2.' };
          }
        }
      },

      {
        id: '10.3.3', num: '3.3', shortTitle: 'Algebraic Solver Lab',
        title: '3.3 Algebraic Solution Lab: Substitution, Elimination & Cross-Multiplication',
        explore: 'Step cleanly through Substitution, Elimination, and Cross-Multiplication on 2x + 3y = 13 and x − 2y = −4 — explaining WHY each operation eliminates a variable and verifying both equations at the end!',
        keyTerms: 'Substitution, Elimination (Multiply & Subtract), Cross-Multiplication (Det Formula).',
        instruction: 'Switch between the 3 algebraic methods and reveal steps 1→4 sequentially.',
        formulas: [
          { eq: 'Cross-Mul: x / (b₁c₂ − b₂c₁) = y / (c₁a₂ − c₂a₁) = 1 / (a₁b₂ − a₂b₁)', vars: 'Standard form aᵢx + bᵢy + cᵢ = 0', condition: 'Valid when a₁b₂ − a₂b₁ ≠ 0', example: '2x+3y−13=0, x−2y+4=0 ⇒ x = 2, y = 3' }
        ],
        initState() { return { method: 'elim', step: 1 }; },
        methodSteps(method) {
          if (method === 'sub') return [
            { title: '1. Express x From Simpler Equation (Eq 2)', formula: 'x − 2y = −4  ⇒  x = 2y − 4', sub: 'Pick whichever variable has coefficient ±1 to avoid fractions!' },
            { title: '2. Substitute Into Eq 1: 2x + 3y = 13', formula: '2(2y − 4) + 3y = 13  ⇒  4y − 8 + 3y = 13', sub: 'Only y remains in one equation now.' },
            { title: '3. Solve for y & Back-Substitute for x', formula: '7y = 21 ⇒ y = 3   |   x = 2(3) − 4 = 2', sub: 'Plug y = 3 back into the expression for x.' },
            { title: '4. Verify in BOTH Original Equations', formula: '2(2) + 3(3) = 4 + 9 = 13 ✓  &  2 − 2(3) = −4 ✓', sub: 'Solution (2, 3) confirmed.' }
          ];
          if (method === 'cross') return [
            { title: '1. Rewrite in Standard "= 0" Form', formula: '2x + 3y − 13 = 0  (a₁=2,b₁=3,c₁=−13) | 1x − 2y + 4 = 0 (a₂=1,b₂=−2,c₂=4)', sub: 'Crucial step: forgetting to move constants to LHS flips every sign!' },
            { title: '2. Compute Cross-Products', formula: 'x / (3×4 − (−2)(−13)) = y / ((−13)×1 − 4×2) = 1 / (2(−2) − 1×3)', sub: 'Cyclic order b→c→a→b produces symmetric cross-differences.' },
            { title: '3. Simplify Denominators', formula: 'x / (12 − 26) = y / (−13 − 8) = 1 / (−4 − 3)  ⇒  x/−14 = y/−21 = 1/−7', sub: 'Notice denominator −7 ≠ 0 guarantees a unique solution!' },
            { title: '4. Solve x & y & Verify', formula: 'x = −14 / −7 = 2,   y = −21 / −7 = 3  (Check: 2(2)+3(3)=13 ✓)', sub: 'Exact integer solution (2, 3).' }
          ];
          return [
            { title: '1. Match Coefficient Magnitudes', formula: 'Keep Eq 1: 2x + 3y = 13  |  Multiply FULL Eq 2 by 2: 2x − 4y = −8', sub: 'Every single term (including RHS −4!) is multiplied by 2.' },
            { title: '2. Subtract to Eliminate x', formula: '(2x + 3y) − (2x − 4y) = 13 − (−8)  ⇒  7y = 21', sub: 'Subtracting reverses signs on Eq 2: 3y − (−4y) = +7y and 13 − (−8) = 21.' },
            { title: '3. Solve y = 3, Then Find x', formula: 'y = 21/7 = 3  ⇒  x = 2(3) − 4 = 2', sub: 'Substitute into either original equation.' },
            { title: '4. Final Two-Equation Check', formula: 'LHS₁ = 2(2)+3(3) = 13 ✓   |   LHS₂ = 2 − 2(3) = −4 ✓', sub: 'Always verify BOTH equations before finishing!' }
          ];
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Method: ${st.method === 'elim' ? 'Elimination' : st.method === 'sub' ? 'Substitution' : 'Cross-Multiplication'}` },
            { cls: 'green', text: `Step ${st.step} / 4 • Target (2, 3)` }
          ];
        },
        getSteps(st) {
          return this.methodSteps(st.method).slice(0, st.step).map(s => ({ ...s, result: 'Done ✓' }));
        },
        getObservation(st) { return 'All 3 algebraic methods reach the EXACT same unique solution (2, 3) regardless of path chosen!'; },
        renderStage(st) {
          const steps = this.methodSteps(st.method);
          return `
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${steps.slice(0, st.step).map((s, i) => `
                <div class="ml-box ${i === st.step - 1 ? 'ml-box-green' : 'ml-box-blue'}">
                  <strong class="ml-box-lbl">${s.title}</strong>
                  <div style="font-family:var(--font-mono,monospace);font-weight:800;">${s.formula}</div>
                  <div style="font-size:0.76rem;color:var(--ml-sub);margin-top:2px;">${s.sub}</div>
                </div>
              `).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.method === 'elim' ? 'active' : ''}" onclick="MathLabCore.act('method','elim')">Elimination</button>
              <button class="ml-btn ${st.method === 'sub' ? 'active' : ''}" onclick="MathLabCore.act('method','sub')">Substitution</button>
              <button class="ml-btn ${st.method === 'cross' ? 'active' : ''}" onclick="MathLabCore.act('method','cross')">Cross-Multiplication</button>
              <div class="ml-btn-row" style="margin-top:6px;">
                <button class="ml-btn primary" ${st.step >= 4 ? 'disabled' : ''} onclick="MathLabCore.act('next',1)">Next Step ▶</button>
                <button class="ml-btn" onclick="MathLabCore.act('all',4)">All 4 Steps</button>
              </div>
            </div>
          `;
        },
        action(st, n, v) { if (n === 'method') { st.method = v; st.step = 1; } else if (n === 'next') st.step = Math.min(4, st.step + 1); else st.step = 4; },
        challenge: {
          prompt: 'When eliminating x from (2x − y = 5) and (2x + 3y = 13) by subtracting Eq 1 from Eq 2, what coefficient of y remains on LHS?',
          type: 'numeric',
          hint: '(+3y) − (−y) = 3y + y.',
          verify(st, ans) {
            return Number(ans) === 4
              ? { ok: true, msg: 'Exact! Subtracting −y adds +y: 3y − (−y) = 4y (= 8, so y = 2).' }
              : { ok: false, msg: 'Watch double negatives! Subtracting (−y) flips to +y: 3y − (−y) = 4y (NOT 2y!).' };
          }
        }
      },

      {
        id: '10.3.4', num: '3.4', shortTitle: 'Word Problem Builder',
        title: '3.4 Real-Life Linear Equation Builder',
        explore: 'Translate real stories (Notebook/Pen pricing, Ages, Two-digit numbers) into variables x and y, build two clean equations, and solve step-by-step!',
        keyTerms: 'Model Formulation, Unknown Definition (Units!), Consistency Check.',
        instruction: 'Pick a real-world scenario and step through variable naming → equation formulation → solution.',
        formulas: [
          { eq: 'Story Condition 1 ⇒ Eq (1)  |  Story Condition 2 ⇒ Eq (2)', vars: 'Clearly define x and y with units BEFORE writing equations', condition: 'Check that values satisfy real-world bounds (positive counts/prices)', example: '3 pens + 2 notebooks = ₹80; 2 pens + 3 notebooks = ₹95' }
        ],
        initState() { return { scen: 'stationery' }; },
        scenarios: {
          stationery: { title: 'Pens (₹x) & Notebooks (₹y)', eq1: '3x + 2y = 80', eq2: '2x + 3y = 95', model: 'Multiply Eq1 by 3 (9x+6y=240), Eq2 by 2 (4x+6y=190) → 5x = 50 ⇒ x = ₹10, y = ₹25.', ans: '1 Pen = ₹10, 1 Notebook = ₹25' },
          ages: { title: 'Aftab (x yrs) & Daughter (y yrs)', eq1: 'x − 7 = 7(y − 7) ⇒ x − 7y = −42', eq2: 'x + 3 = 3(y + 3) ⇒ x − 3y = 6', model: 'Subtract Eq1 from Eq2: 4y = 48 ⇒ y = 12, then x = 3(12) + 6 = 42.', ans: 'Father = 42 yrs, Daughter = 12 yrs' },
          tickets: { title: 'Adult (₹x) & Child (₹y) Fair Tickets', eq1: '2x + 3y = 260', eq2: 'x + 2y = 150', model: 'From Eq2: x = 150 − 2y ⇒ 2(150 − 2y) + 3y = 260 ⇒ y = ₹40, x = ₹70.', ans: 'Adult = ₹70, Child = ₹40' }
        },
        getReadout(st) { const sc = this.scenarios[st.scen]; return [{ cls: 'blue', text: sc.title }, { cls: 'green', text: sc.ans }]; },
        getSteps(st) {
          const sc = this.scenarios[st.scen];
          return [
            { title: '1. Define Unknowns & Form Equations', formula: `${sc.eq1}   &   ${sc.eq2}`, sub: 'Translate each English sentence cleanly into one linear constraint.', result: '2 Equations' },
            { title: '2. Eliminate / Substitute & Interpret Answer', formula: sc.model, sub: 'Interpret solution back in real-world units.', result: sc.ans }
          ];
        },
        getObservation(st) { return this.scenarios[st.scen].ans; },
        renderStage(st) {
          const sc = this.scenarios[st.scen];
          return `
            <div class="ml-box ml-box-blue">
              <strong class="ml-box-lbl">${sc.title}</strong>
              <div><strong>Condition 1:</strong> ${sc.eq1}</div>
              <div><strong>Condition 2:</strong> ${sc.eq2}</div>
              <div style="margin-top:6px;"><strong>Step Solution:</strong> ${sc.model}</div>
              <div style="margin-top:6px;color:var(--ml-green);font-weight:800;">Answer: ${sc.ans}</div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.scen === 'stationery' ? 'active' : ''}" onclick="MathLabCore.act('scen','stationery')">Stationery Pricing</button>
              <button class="ml-btn ${st.scen === 'ages' ? 'active' : ''}" onclick="MathLabCore.act('scen','ages')">Age Ratio (NCERT Aftab)</button>
              <button class="ml-btn ${st.scen === 'tickets' ? 'active' : ''}" onclick="MathLabCore.act('scen','tickets')">Fair Tickets</button>
            </div>
          `;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'If 1 pen costs ₹10 and 1 notebook costs ₹25, what is the cost (₹) of 4 pens and 1 notebook?',
          type: 'numeric',
          hint: 'Substitute x = 10, y = 25 into 4x + y.',
          verify(st, ans) {
            return Number(ans) === 65
              ? { ok: true, msg: 'Exact! 4(10) + 25 = ₹65.' }
              : { ok: false, msg: 'Check arithmetic: 4 × 10 = 40, plus 25 = ₹65.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-3', Ch10_3);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_3;
})(typeof window !== 'undefined' ? window : globalThis);
