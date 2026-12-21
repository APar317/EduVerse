/**
 * Class 10 — Part I, Chapter 4: Quadratic Equations (CBSE/NCERT)
 * 5 Interactive Labs: Parabola Roots, 3 Solving Methods, Discriminant D, 6-Step Formula Lab, Word Problems
 */
(function (global) {
  'use strict';

  const OX = 340, OY = 210, SX = 40, SY = 24;
  const toSvg = (x, y) => ({ x: OX + x * SX, y: OY - y * SY });

  function solveQ(a, b, c) {
    const D = b * b - 4 * a * c;
    if (D < 0) return { D, roots: [] };
    if (D === 0) return { D: 0, roots: [Number((-b / (2 * a)).toFixed(3))] };
    return {
      D,
      roots: [
        Number(((-b - Math.sqrt(D)) / (2 * a)).toFixed(3)),
        Number(((-b + Math.sqrt(D)) / (2 * a)).toFixed(3))
      ]
    };
  }

  function drawQuad(a, b, c) {
    let out = `
      <line x1="20" y1="${OY}" x2="660" y2="${OY}" stroke="var(--ml-sub)" stroke-width="1.6" />
      <line x1="${OX}" y1="15" x2="${OX}" y2="405" stroke="var(--ml-sub)" stroke-width="1.6" />
    `;
    const pts = [];
    for (let x = -7.5; x <= 7.5; x += 0.14) {
      const y = a * x * x + b * x + c;
      if (Math.abs(y) <= 10) {
        const s = toSvg(x, y);
        pts.push(`${s.x.toFixed(1)},${s.y.toFixed(1)}`);
      }
    }
    if (pts.length > 1) out += `<polyline fill="none" stroke="var(--ml-cyan)" stroke-width="3" points="${pts.join(' ')}" />`;
    const sol = solveQ(a, b, c);
    sol.roots.forEach(rx => {
      if (Math.abs(rx) <= 7.5) {
        const p = toSvg(rx, 0);
        out += `<circle cx="${p.x}" cy="${p.y}" r="6" fill="var(--ml-orange)" stroke="#fff" stroke-width="2" />`;
        out += `<text x="${p.x}" y="${p.y - 12}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-orange)">x = ${rx}</text>`;
      }
    });
    return out;
  }

  const Ch10_4 = {
    num: 4, displayNum: 4, grade: 10, part: 1,
    title: 'Quadratic Equations',
    subtitle: 'Parabola X-Intercepts, Factorisation / Completing-Square / Quadratic Formula, Discriminant D & Word Applications',
    icon: '📐',
    solveQ,
    modules: [
      {
        id: '10.4.1', num: '4.1', shortTitle: 'Quadratic Visualiser',
        title: '4.1 Quadratic Equation Visualiser (ax² + bx + c = 0)',
        explore: 'Solutions (roots) of ax² + bx + c = 0 are the exact x-coordinates where parabola y = ax² + bx + c cuts the X-axis! Vertex x = −b/(2a) marks the curve’s turning symmetry axis.',
        keyTerms: 'Standard Form ax² + bx + c = 0 (a ≠ 0), Vertex, Symmetric Roots.',
        instruction: 'Change a, b, c and observe how shifting c shifts the parabola vertically — creating, merging, or removing real roots!',
        formulas: [
          { eq: 'ax² + bx + c = 0  (a ≠ 0)', vars: 'a = leading coeff, b = x coeff, c = constant', condition: 'Must satisfy a ≠ 0 to remain quadratic', example: 'x² − 5x + 6 = 0 has roots x = 2, 3' }
        ],
        initState() { return { a: 1, b: -5, c: 6 }; },
        getReadout(st) {
          const s = solveQ(st.a, st.b, st.c);
          return [
            { cls: 'blue', text: `${st.a}x² + (${st.b})x + (${st.c}) = 0` },
            { cls: s.D >= 0 ? 'green' : 'rose', text: s.roots.length ? `Roots: ${s.roots.join(', ')}` : 'No Real Roots (D < 0)' }
          ];
        },
        getSteps(st) {
          const s = solveQ(st.a, st.b, st.c);
          const vx = Number((-st.b / (2 * st.a)).toFixed(2));
          return [
            { title: '1. Verify Standard Form (a ≠ 0)', formula: `a=${st.a}, b=${st.b}, c=${st.c}`, sub: `Axis of symmetry lies at x = −b/(2a) = ${vx}.`, result: `Symmetry x=${vx}` },
            { title: '2. Connect Roots to X-Intercepts', formula: `D = ${st.b}² − 4(${st.a})(${st.c}) = ${s.D}`, sub: s.roots.length ? `Parabola cuts X-axis symmetrically around ${vx} at ${s.roots.join(' & ')}.` : 'Curve floats completely away from the X-axis (0 real roots).', result: s.roots.length ? s.roots.join(', ') : 'No Real Roots' }
          ];
        },
        getObservation(st) { return `Axis of symmetry is at x = ${(-st.b / (2 * st.a)).toFixed(2)}, lying midway between the two roots whenever D ≥ 0.`; },
        renderSVG(st) { return drawQuad(st.a, st.b, st.c); },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>a (≠0)</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="1" max="3" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" min="-8" max="8" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label"><span>c</span><span class="ml-ctrl-val">${st.c}</span></div>
              <input class="ml-slider" type="range" min="-6" max="8" value="${st.c}" oninput="MathLabCore.act('c',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Increase c in x² − 4x + c = 0 until the parabola touches the X-axis at ONLY 1 point. What value of c gives 1 repeated root?',
          type: 'numeric',
          hint: 'D = (−4)² − 4(1)c = 16 − 4c = 0.',
          verify(st, ans) {
            return Number(ans) === 4
              ? { ok: true, msg: 'Exact! At c = 4, x² − 4x + 4 = (x − 2)² touches x = 2 cleanly.' }
              : { ok: false, msg: 'Solve b² − 4ac = 0 ⇒ 16 − 4c = 0 ⇒ c = 4.' };
          }
        }
      },

      {
        id: '10.4.2', num: '4.2', shortTitle: '3 Solving Methods',
        title: '4.2 Three Methods of Solving: Factorisation, Completing Square & Formula',
        explore: 'Solve 2x² − 7x + 3 = 0 via ALL 3 methods: Splitting Middle Term, Completing the Square (the actual derivation behind the quadratic formula!), and Quadratic Formula!',
        keyTerms: 'Factorisation, Completing the Square (b/2a)², Quadratic Formula.',
        instruction: 'Switch methods and observe how Completing the Square builds a perfect square binomial step-by-step.',
        formulas: [
          { eq: 'x² + (b/a)x + c/a = (x + b/(2a))² − (b² − 4ac)/(4a²)', vars: 'Divide by a ≠ 0, add & subtract (b/2a)²', condition: 'Derives the universal Quadratic Formula!', example: '2x² − 7x + 3 = 0 ⇒ (x − 7/4)² = 25/16 ⇒ x = 3, 1/2' }
        ],
        initState() { return { m: 'comp' }; },
        getSteps(st) {
          if (st.m === 'fac') return [
            { title: '1. Find Target Split Product ac', formula: 'a·c = 2 × 3 = +6,   Sum b = −7', sub: 'Find two integers multiplying to +6 and adding to −7: (−6) & (−1).', result: '−6 & −1' },
            { title: '2. Factor by Grouping', formula: '2x² − 6x − x + 3 = 2x(x − 3) − 1(x − 3) = (2x − 1)(x − 3) = 0', sub: 'Equate each linear bracket to 0.', result: 'x = 1/2, 3' }
          ];
          if (st.m === 'form') return [
            { title: '1. Identify & Compute D', formula: 'a=2, b=−7, c=3  ⇒  D = (−7)² − 4(2)(3) = 49 − 24 = 25', sub: 'Positive square discriminant D = 25 yields clean rational roots.', result: 'D = 25' },
            { title: '2. Apply Quadratic Formula', formula: 'x = (7 ± √25) / 4 = (7 ± 5) / 4', sub: 'Branch (+): 12/4 = 3; Branch (−): 2/4 = 1/2.', result: 'x = 3, 1/2' }
          ];
          return [
            { title: '1. Make Leading Coefficient 1 & Shift Constant', formula: 'x² − (7/2)x = −3/2', sub: 'Divide entire equation by a = 2.', result: 'a → 1' },
            { title: '2. Add Half-b-Squared (7/4)² = 49/16 to BOTH Sides', formula: '(x − 7/4)² = −3/2 + 49/16 = (−24 + 49)/16 = 25/16', sub: 'Left-hand side collapses cleanly into an exact binomial square!', result: 'Square = 25/16' },
            { title: '3. Take ± Square Root & Solve', formula: 'x − 7/4 = ± 5/4  ⇒  x = (7 + 5)/4 = 3  or  (7 − 5)/4 = 1/2', sub: 'Never forget BOTH + and − roots when taking square root!', result: 'x = 3, 1/2' }
          ];
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: 'Target: 2x² − 7x + 3 = 0' },
            { cls: 'green', text: 'Exact Roots: x = 3 and x = 1/2' }
          ];
        },
        getObservation(st) { return 'Completing the Square on general ax² + bx + c = 0 literally produces the Quadratic Formula!'; },
        renderStage(st) {
          const steps = this.getSteps(st);
          return `<div style="display:flex;flex-direction:column;gap:8px;">${steps.map(s => `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">${s.title}</strong><div style="font-family:var(--font-mono,monospace);font-weight:800;">${s.formula}</div><div style="font-size:0.76rem;color:var(--ml-sub);">${s.sub}</div></div>`).join('')}</div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.m === 'fac' ? 'active' : ''}" onclick="MathLabCore.act('m','fac')">1. Factorisation Method</button>
              <button class="ml-btn ${st.m === 'comp' ? 'active' : ''}" onclick="MathLabCore.act('m','comp')">2. Completing the Square</button>
              <button class="ml-btn ${st.m === 'form' ? 'active' : ''}" onclick="MathLabCore.act('m','form')">3. Quadratic Formula</button>
            </div>
          `;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'When completing the square on x² − 6x − 7 = 0, what number do you add to BOTH sides after moving −7 to RHS?',
          type: 'numeric',
          hint: 'Take (half of −6)² = (−3)².',
          verify(st, ans) {
            return Number(ans) === 9
              ? { ok: true, msg: 'Exact! Adding (−6/2)² = 9 transforms x² − 6x into (x − 3)² = 7 + 9 = 16!' }
              : { ok: false, msg: 'Always square HALF the x-coefficient: (−6 ÷ 2)² = 9 (NOT 3 and NOT 36!).' };
          }
        }
      },

      {
        id: '10.4.3', num: '4.3', shortTitle: 'Discriminant D Lab',
        title: '4.3 Discriminant Explorer (D = b² − 4ac) & Nature of Roots',
        explore: 'D = b² − 4ac sits inside the square root √D, deciding instantly whether roots are Two Distinct Real (D > 0), Two Equal Real (D = 0), or No Real Roots (D < 0)!',
        keyTerms: 'Discriminant D = b² − 4ac, Real & Distinct, Real & Equal, No Real Roots.',
        instruction: 'Vary b and c to watch D flip sign and match the parabola’s X-axis crossings synchronously.',
        formulas: [
          { eq: 'D = b² − 4ac', vars: 'D > 0 (2 real), D = 0 (1 repeated), D < 0 (0 real)', condition: 'Evaluate (−b)² as POSITIVE before subtracting 4ac!', example: 'x² − 4x + 5: D = 16 − 20 = −4 < 0 ⇒ No real roots' }
        ],
        initState() { return { a: 1, b: 4, c: 4 }; },
        getReadout(st) {
          const D = st.b * st.b - 4 * st.a * st.c;
          return [
            { cls: 'blue', text: `D = ${D}` },
            { cls: D > 0 ? 'green' : D === 0 ? 'purple' : 'rose', text: D > 0 ? 'D > 0: 2 Distinct Real Roots' : D === 0 ? 'D = 0: 2 Equal Real Roots' : 'D < 0: No Real Roots' }
          ];
        },
        getSteps(st) {
          const b2 = st.b * st.b, ac4 = 4 * st.a * st.c, D = b2 - ac4;
          return [
            { title: '1. Square Coefficient b (Always ≥ 0)', formula: `b² = (${st.b})² = ${b2}`, sub: 'Even when b is negative, b² is positive!', result: `b² = ${b2}` },
            { title: '2. Compute 4ac and Subtract D = b² − 4ac', formula: `D = ${b2} − 4(${st.a})(${st.c}) = ${b2} − (${ac4}) = ${D}`, sub: D > 0 ? 'D > 0 ⇒ √D > 0 gives two distinct roots!' : D === 0 ? 'D = 0 ⇒ √0 = 0 collapses both roots to −b/(2a).' : 'D < 0 ⇒ Cannot take real square root of negative number!', result: `D = ${D}` }
          ];
        },
        getObservation(st) { return this.getReadout(st)[1].text; },
        renderSVG(st) { return drawQuad(st.a, st.b, st.c); },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="1" max="3" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" min="-8" max="8" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label"><span>c</span><span class="ml-ctrl-val">${st.c}</span></div>
              <input class="ml-slider" type="range" min="-4" max="8" value="${st.c}" oninput="MathLabCore.act('c',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Find the positive value of k so that 2x² + kx + 3 = 0 has two EQUAL real roots (D = 0), approximated to 2 decimal places (2√6).',
          type: 'numeric',
          placeholder: 'e.g. 4.90',
          hint: 'k² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ √24 = 2√6 ≈ 4.90.',
          verify(st, ans) {
            return Math.abs(Number(ans) - Math.sqrt(24)) <= 0.05
              ? { ok: true, msg: 'Exact! k = ±√24 = ±2√6 ≈ ±4.90 gives D = 0.' }
              : { ok: false, msg: 'Check 4ac: 4×2×3 = 24, so k = √24 ≈ 4.90 (not 24 itself!).' };
          }
        }
      },

      {
        id: '10.4.4', num: '4.4', shortTitle: 'Formula Step Lab',
        title: '4.4 Quadratic Formula 6-Step Laboratory',
        explore: 'Walk through EVERY intermediate operation of x = [−b ± √(b² − 4ac)] / (2a): (1) Identify a,b,c → (2) Compute D → (3) Substitute → (4) Simplify √D → (5) Both roots → (6) Verify back in ax² + bx + c!',
        keyTerms: '6-Step Quadratic Pipeline, Exact Radical Simplification, Verification Check.',
        instruction: 'Adjust equation coefficients and click Next Step or Show All to trace all 6 algebraic steps.',
        formulas: [
          { eq: 'x = (−b ± √(b² − 4ac)) / (2a)', vars: 'a ≠ 0', condition: 'Divide ALL of (−b ± √D) by 2a — not just √D!', example: 'x² − 6x + 5 = 0 ⇒ (6 ± √16)/2 = (6 ± 4)/2 = 5, 1' }
        ],
        initState() { return { a: 1, b: -6, c: 5 }; },
        getReadout(st) {
          const s = solveQ(st.a, st.b, st.c);
          return [{ cls: 'blue', text: `${st.a}x² + (${st.b})x + (${st.c}) = 0` }, { cls: s.D >= 0 ? 'green' : 'rose', text: s.roots.length ? `Roots: ${s.roots.join(', ')}` : `D = ${s.D} < 0` }];
        },
        getSteps(st) {
          const b2 = st.b * st.b, ac4 = 4 * st.a * st.c, D = b2 - ac4;
          const steps = [
            { title: 'Step 1 — Identify Coefficients', formula: `a = ${st.a},  b = ${st.b},  c = ${st.c}`, sub: 'Read signed coefficients directly from standard form ax² + bx + c = 0.', result: `a=${st.a}, b=${st.b}, c=${st.c}` },
            { title: 'Step 2 — Calculate Discriminant D', formula: `D = (${st.b})² − 4(${st.a})(${st.c}) = ${b2} − (${ac4}) = ${D}`, sub: 'Test real root existence before substituting into radical.', result: `D = ${D}` }
          ];
          if (D < 0) {
            steps.push({ title: 'Step 3 — Stop: D < 0 (No Real Roots)', formula: `√(${D}) is not a real number`, sub: 'No real value of x makes ax² + bx + c = 0.', result: 'No Real Roots' });
            return steps;
          }
          const sd = Math.round(Math.sqrt(D) * 1000) / 1000;
          const r1 = Math.round(((-st.b - Math.sqrt(D)) / (2 * st.a)) * 1000) / 1000;
          const r2 = Math.round(((-st.b + Math.sqrt(D)) / (2 * st.a)) * 1000) / 1000;
          steps.push(
            { title: 'Step 3 — Substitute Into Quadratic Formula', formula: `x = ( −(${st.b}) ± √${D} ) / (2 × ${st.a})`, sub: `Denominator 2a = ${2 * st.a}; numerator begins with −b = ${-st.b}.`, result: `2a = ${2 * st.a}` },
            { title: 'Step 4 — Evaluate Square Root √D', formula: `√${D} = ${sd}`, sub: Number.isInteger(Math.sqrt(D)) ? 'Perfect square discriminant yields rational roots!' : 'Approximated decimal; keep √D exact in surd answers.', result: `√D = ${sd}` },
            { title: 'Step 5 — Split ± Branches to Compute Both Roots', formula: `x₁ = (${-st.b} − ${sd})/${2 * st.a} = ${r1}   |   x₂ = (${-st.b} + ${sd})/${2 * st.a} = ${r2}`, sub: 'Keep both + and − branches.', result: `${r1}, ${r2}` },
            { title: 'Step 6 — Verify Roots by Substitution', formula: `${st.a}(${r1})² + (${st.b})(${r1}) + (${st.c}) = ${(st.a * r1 * r1 + st.b * r1 + st.c).toFixed(2)} ≈ 0 ✓`, sub: 'Always verify root in original equation.', result: 'Verified ✓' }
          );
          return steps;
        },
        getObservation(st) { return 'Follow Steps 1–6 systematically: notice how Step 2 catches D < 0 immediately and Step 6 guarantees zero sign errors!'; },
        renderStage(st) {
          const steps = this.getSteps(st);
          return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">${steps.map(s => `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">${s.title}</strong><div style="font-family:var(--font-mono,monospace);font-weight:800;font-size:0.8rem;">${s.formula}</div></div>`).join('')}</div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="1" max="4" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" min="-9" max="9" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label"><span>c</span><span class="ml-ctrl-val">${st.c}</span></div>
              <input class="ml-slider" type="range" min="-6" max="8" value="${st.c}" oninput="MathLabCore.act('c',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Solve 3x² − 5x + 2 = 0 using the 6-step Quadratic Formula: what is the SMALLER root (as decimal e.g. 0.67)?',
          type: 'numeric',
          hint: 'D = 25 − 24 = 1 ⇒ (5 − 1)/6 = 4/6 = 2/3 ≈ 0.67.',
          verify(st, ans) {
            return Math.abs(Number(ans) - 2 / 3) <= 0.02
              ? { ok: true, msg: 'Exact! Roots are 2/3 (≈ 0.67) and 1.' }
              : { ok: false, msg: 'Check denominator: divide by 2a = 6 (NOT a = 3!): (5 − 1)/6 = 2/3 ≈ 0.67.' };
          }
        }
      },

      {
        id: '10.4.5', num: '4.5', shortTitle: 'Word Applications',
        title: '4.5 Real-Life Quadratic Problems (Area, Consecutive Integers & Speed)',
        explore: 'Convert geometry/motion word problems into quadratic equations — and apply physical domain checks (discard negative lengths/speeds!).',
        keyTerms: 'Physical Domain Guard (x > 0), Speed = Distance/Time Quadratic.',
        instruction: 'Choose a real-life NCERT application and inspect the quadratic formulation & valid physical root.',
        formulas: [
          { eq: 'Time Diff: D/s − D/(s + Δs) = Δt', vars: 'D = distance, s = usual speed (s > 0)', condition: 'Discard negative root when variable represents length, age, or speed', example: '360/s − 360/(s+5) = 1 ⇒ s² + 5s − 1800 = 0 ⇒ s = 40 km/h' }
        ],
        initState() { return { sc: 'train' }; },
        cases: {
          garden: { t: 'NCERT Prayer Hall (Area 300 m², L = 2B + 1)', eq: 'x(2x + 1) = 300 ⇒ 2x² + x − 300 = 0', calc: 'Roots: x = 12 or x = −12.5 (REJECTED because breadth > 0)', out: 'Breadth = 12 m, Length = 25 m' },
          train: { t: 'Train Speed (360 km; +5 km/h saves 1 hour)', eq: '360/x − 360/(x + 5) = 1 ⇒ x² + 5x − 1800 = 0', calc: 'Roots: x = 40 or x = −45 (REJECTED speed > 0)', out: 'Original Speed = 40 km/h' },
          integers: { t: 'Consecutive Positive Odd Squares Sum = 290', eq: 'x² + (x + 2)² = 290 ⇒ 2x² + 4x − 286 = 0 ⇒ x² + 2x − 143 = 0', calc: '(x − 11)(x + 13) = 0 ⇒ x = 11 (since positive)', out: 'Odd Pair = 11 and 13' }
        },
        getReadout(st) { return [{ cls: 'blue', text: this.cases[st.sc].t }, { cls: 'green', text: this.cases[st.sc].out }]; },
        getSteps(st) {
          const c = this.cases[st.sc];
          return [
            { title: '1. Model Story Constraints Quadratically', formula: c.eq, sub: 'Translate multiplicative relationships cleanly.', result: 'Quadratic Form' },
            { title: '2. Solve & Filter Physical Roots', formula: c.calc, sub: 'Quadratic equations produce 2 roots — discard physically meaningless negatives.', result: c.out }
          ];
        },
        getObservation(st) { return this.cases[st.sc].out; },
        renderStage(st) { const c = this.cases[st.sc]; return `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">${c.t}</strong><div>${c.eq}</div><div style="margin-top:4px;">${c.calc}</div><div style="margin-top:6px;color:var(--ml-green);font-weight:800;">${c.out}</div></div>`; },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.sc === 'garden' ? 'active' : ''}" onclick="MathLabCore.act('sc','garden')">Prayer Hall Dimensions</button>
            <button class="ml-btn ${st.sc === 'train' ? 'active' : ''}" onclick="MathLabCore.act('sc','train')">Train Speed (360 km)</button>
            <button class="ml-btn ${st.sc === 'integers' ? 'active' : ''}" onclick="MathLabCore.act('sc','integers')">Odd Squares = 290</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'In x(2x + 1) = 300, quadratic solving gives x = 12 and x = −12.5. Which valid Breadth (m) applies in real life?',
          type: 'numeric',
          hint: 'Breadth of a room must be strictly positive.',
          verify(st, ans) {
            return Number(ans) === 12
              ? { ok: true, msg: 'Exact! Breadth = 12 m (Length = 25 m, Area = 300 m²); negative length is discarded.' }
              : { ok: false, msg: 'Negative length (−12.5 m) is physically impossible — accept positive x = 12 m.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-4', Ch10_4);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_4;
})(typeof window !== 'undefined' ? window : globalThis);
