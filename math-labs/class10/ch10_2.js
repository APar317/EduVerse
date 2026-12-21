/**
 * Class 10 — Part I, Chapter 2: Polynomials (CBSE/NCERT)
 * 4 Interactive Simulation Labs: Parabola Explorer, Find Zeroes, α/β Coefficient Laws & Polynomial Builder
 */
(function (global) {
  'use strict';

  const OX = 340, OY = 210, SX = 42, SY = 24;
  const toSvg = (x, y) => ({ x: OX + x * SX, y: OY - y * SY });

  function solveQuad(a, b, c) {
    if (a === 0) {
      if (b === 0) return { kind: 'const', roots: [] };
      return { kind: 'linear', roots: [Number((-c / b).toFixed(3))] };
    }
    const D = b * b - 4 * a * c;
    if (D < 0) return { kind: 'quad', D, roots: [] };
    if (D === 0) return { kind: 'quad', D: 0, roots: [Number((-b / (2 * a)).toFixed(3))] };
    const r1 = (-b - Math.sqrt(D)) / (2 * a);
    const r2 = (-b + Math.sqrt(D)) / (2 * a);
    return { kind: 'quad', D, roots: [Number(r1.toFixed(3)), Number(r2.toFixed(3))] };
  }

  function polyText(a, b, c) {
    const parts = [];
    if (a !== 0) parts.push(`${a === 1 ? '' : a === -1 ? '−' : a}x²`);
    if (b !== 0) parts.push(`${parts.length ? (b > 0 ? ' + ' : ' − ') : (b < 0 ? '−' : '')}${Math.abs(b) === 1 ? '' : Math.abs(b)}x`);
    if (c !== 0 || !parts.length) parts.push(`${parts.length ? (c > 0 ? ' + ' : ' − ') : (c < 0 ? '−' : '')}${Math.abs(c)}`);
    return parts.join('');
  }

  function drawPolyGraph(a, b, c, showRoots = true) {
    let out = `
      <line x1="20" y1="${OY}" x2="660" y2="${OY}" stroke="var(--ml-sub)" stroke-width="1.8" />
      <line x1="${OX}" y1="15" x2="${OX}" y2="405" stroke="var(--ml-sub)" stroke-width="1.8" />
    `;
    for (let gx = -7; gx <= 7; gx++) {
      if (!gx) continue;
      const p = toSvg(gx, 0);
      out += `<text x="${p.x}" y="${OY + 15}" text-anchor="middle" font-size="10" fill="var(--ml-sub)">${gx}</text>`;
    }
    const pts = [];
    for (let x = -7.5; x <= 7.5; x += 0.15) {
      const y = a * x * x + b * x + c;
      if (Math.abs(y) <= 12) {
        const s = toSvg(x, y);
        pts.push(`${s.x.toFixed(1)},${s.y.toFixed(1)}`);
      }
    }
    if (pts.length > 1) {
      out += `<polyline fill="none" stroke="var(--ml-cyan)" stroke-width="3" points="${pts.join(' ')}" />`;
    }
    if (showRoots) {
      const sol = solveQuad(a, b, c);
      sol.roots.forEach((rx, i) => {
        if (Math.abs(rx) <= 7.5) {
          const sp = toSvg(rx, 0);
          out += `<circle cx="${sp.x}" cy="${sp.y}" r="6" fill="var(--ml-orange)" stroke="#fff" stroke-width="2" />`;
          out += `<text x="${sp.x}" y="${sp.y - 12}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-orange)">(${rx}, 0)</text>`;
        }
      });
    }
    return out;
  }

  const Ch10_2 = {
    num: 2, displayNum: 2, grade: 10, part: 1,
    title: 'Polynomials',
    subtitle: 'Parabola Geometry, X-Intercept Zeroes, α+β = −b/a & αβ = c/a Laws & Building Polynomials',
    icon: '📈',
    solveQuad, polyText,
    modules: [
      {
        id: '10.2.1', num: '2.1', shortTitle: 'Polynomial Graph Lab',
        title: '2.1 Geometrical Meaning of Zeroes: Linear & Quadratic Graphs',
        explore: 'For P(x) = ax² + bx + c, zeroes are the EXACT x-coordinates where the curve crosses or touches the X-axis (y = 0). A quadratic has at most 2 zeroes — 2 distinct, 1 repeated (touching), or 0 real zeroes!',
        realWorld: 'Arch bridges and projectile fountain arcs follow parabolas whose x-intercepts mark ground launch & landing points.',
        keyTerms: 'Degree of Polynomial, X-intercepts (P(x) = 0), Concave Up (a > 0) vs Down (a < 0).',
        instruction: 'Vary coefficients a, b, c (set a = 0 for a straight line) and watch the X-intercept zeroes update live.',
        formulas: [
          { eq: 'P(x) = ax² + bx + c  (Zeroes ⇔ P(x) = 0)', vars: 'a, b, c = real coefficients; vertex x = −b / (2a)', condition: 'Degree 2 when a ≠ 0 (Parabola); Degree 1 when a = 0, b ≠ 0 (Line)', example: 'P(x) = x² − 3x − 4 crosses X-axis at (−1, 0) and (4, 0)' }
        ],
        initState() { return { a: 1, b: -2, c: -3 }; },
        getReadout(st) {
          const sol = solveQuad(st.a, st.b, st.c);
          return [
            { cls: 'blue', text: `P(x) = ${polyText(st.a, st.b, st.c)}` },
            { cls: sol.roots.length ? 'green' : 'orange', text: sol.roots.length ? `Zeroes: ${sol.roots.join(', ')}` : '0 Real Zeroes (No X-crossing)' }
          ];
        },
        getSteps(st) {
          const sol = solveQuad(st.a, st.b, st.c);
          const deg = st.a !== 0 ? 2 : st.b !== 0 ? 1 : 0;
          return [
            { title: '1. Identify Degree & Curve Shape', formula: `Degree = ${deg}  (${st.a > 0 ? 'Parabola Opens UP' : st.a < 0 ? 'Parabola Opens DOWN' : 'Straight Line'})`, sub: `Leading coefficient a = ${st.a} controls direction of opening.`, result: `Degree ${deg}` },
            { title: '2. Solve P(x) = 0 for X-Intercepts', formula: `${polyText(st.a, st.b, st.c)} = 0`, sub: sol.roots.length ? `Curve meets X-axis where y = 0 at x = ${sol.roots.join(' and ')}.` : 'Curve remains strictly above or below the X-axis cleanly (D < 0).', result: `${sol.roots.length} Real Zero(es)` }
          ];
        },
        getObservation(st) {
          const sol = solveQuad(st.a, st.b, st.c);
          return `Every x-intercept dot satisfies P(x) = 0! Count of real zeroes = ${sol.roots.length}.`;
        },
        renderSVG(st) { return drawPolyGraph(st.a, st.b, st.c, true); },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>a (x²)</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="-2" max="2" step="0.5" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>b (x)</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" min="-6" max="6" step="1" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label"><span>c (const)</span><span class="ml-ctrl-val">${st.c}</span></div>
              <input class="ml-slider" type="range" min="-6" max="6" step="1" value="${st.c}" oninput="MathLabCore.act('c',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[1,0,-4])">2 Zeroes: x² − 4</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[1,-4,4])">1 Touching Zero: (x−2)²</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[1,0,2])">0 Real Zeroes: x² + 2</button>
            </div>
          `;
        },
        action(st, n, v) { if (n === 'pre') { st.a = v[0]; st.b = v[1]; st.c = v[2]; } else st[n] = Number(v); },
        challenge: {
          prompt: 'Set a = 1, b = −6, c = 9 (or inspect vertex). How many distinct points does it touch on the X-axis?',
          type: 'numeric',
          hint: 'x² − 6x + 9 = (x − 3)² touches the X-axis tangentially at x = 3 only.',
          verify(st, ans) {
            return Number(ans) === 1
              ? { ok: true, msg: 'Exact! Equal repeated roots mean the parabola touches the X-axis at 1 exact point (3, 0).' }
              : { ok: false, msg: 'Because D = (−6)² − 4(1)(9) = 0, both roots coincide at x = 3 → 1 touching point on the X-axis.' };
          }
        }
      },

      {
        id: '10.2.2', num: '2.2', shortTitle: 'Zeroes & Factoring',
        title: '2.2 Find the Zeroes Laboratory (Algebraic vs Graphical)',
        explore: 'Splitting the middle term factorises a quadratic x² + bx + c = (x − α)(x − β) so either factor equals zero — matching the plotted x-intercepts identically!',
        keyTerms: 'Splitting the Middle Term, Zero-Product Property (A·B = 0 ⇒ A = 0 or B = 0).',
        instruction: 'Pick an NCERT quadratic example or test your candidate x along the curve.',
        formulas: [
          { eq: 'x² − (α+β)x + αβ = (x − α)(x − β)', vars: 'α, β = zeroes where P(x) = 0', condition: 'Zero-Product Law: product is 0 iff at least one linear factor is 0', example: 'x² + 7x + 10 = (x + 2)(x + 5) ⇒ zeroes = −2, −5' }
        ],
        initState() { return { idx: 0, testX: 2 }; },
        presets: [
          { a: 1, b: -2, c: -8, fac: '(x − 4)(x + 2)', r1: 4, r2: -2 },
          { a: 1, b: 7, c: 10, fac: '(x + 5)(x + 2)', r1: -5, r2: -2 },
          { a: 1, b: 0, c: -3, fac: '(x − √3)(x + √3)', r1: 1.732, r2: -1.732 }
        ],
        getReadout(st) {
          const p = this.presets[st.idx];
          const py = p.a * st.testX * st.testX + p.b * st.testX + p.c;
          return [
            { cls: 'blue', text: `${polyText(p.a, p.b, p.c)} = ${p.fac}` },
            { cls: py === 0 ? 'green' : 'orange', text: `P(${st.testX}) = ${py} ${py === 0 ? '✓ ZERO!' : ''}` }
          ];
        },
        getSteps(st) {
          const p = this.presets[st.idx];
          const val = p.a * st.testX * st.testX + p.b * st.testX + p.c;
          return [
            { title: '1. Factorise Using Middle-Term Split / Identity', formula: `${polyText(p.a, p.b, p.c)} = ${p.fac}`, sub: `Sum of factor constants equals ${p.b} and product equals ${p.c}.`, result: p.fac },
            { title: '2. Equate Each Linear Factor to Zero', formula: `Zeroes x = ${p.r1} and x = ${p.r2}`, sub: `At slider x = ${st.testX}, P(${st.testX}) = ${val}.`, result: val === 0 ? 'Zero Found ✓' : `P=${val}` }
          ];
        },
        getObservation(st) {
          const p = this.presets[st.idx];
          return `Graph intercepts (${p.r1}, 0) and (${p.r2}, 0) match the algebraic roots of ${p.fac}!`;
        },
        renderSVG(st) {
          const p = this.presets[st.idx];
          let out = drawPolyGraph(p.a, p.b, p.c, true);
          const tp = toSvg(st.testX, p.a * st.testX * st.testX + p.b * st.testX + p.c);
          out += `<circle cx="${tp.x}" cy="${Math.min(395, Math.max(20, tp.y))}" r="6" fill="var(--ml-purple)" />`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              ${this.presets.map((p, i) => `<button class="ml-btn ${st.idx === i ? 'active' : ''}" onclick="MathLabCore.act('idx',${i})">${polyText(p.a, p.b, p.c)}</button>`).join('')}
              <div class="ml-ctrl-label" style="margin-top:6px;"><span>Test Point x</span><span class="ml-ctrl-val">${st.testX}</span></div>
              <input class="ml-slider" type="range" min="-6" max="6" step="1" value="${st.testX}" oninput="MathLabCore.act('testX',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Set slider Test Point x cleanly onto a root of Preset 0 (x² − 2x − 8), OR enter the positive zero of x² − 2x − 8.',
          type: 'numeric',
          hint: 'x² − 2x − 8 = (x − 4)(x + 2) → positive zero is 4.',
          verify(st, ans) {
            return Number(ans) === 4
              ? { ok: true, msg: 'Exact! At x = 4, P(4) = 16 − 8 − 8 = 0.' }
              : { ok: false, msg: 'Factorises to (x − 4)(x + 2). Positive root satisfies x − 4 = 0 ⇒ x = 4 (not 2!).' };
          }
        }
      },

      {
        id: '10.2.3', num: '2.3', shortTitle: 'α + β & α · β Laws',
        title: '2.3 Relationship Between Zeroes and Coefficients (−b/a & c/a)',
        explore: 'Compare the ACTUAL zeroes α, β computed numerically against the coefficient formulas α + β = −b/a and α · β = c/a!',
        keyTerms: 'Sum of Zeroes (α + β = −b/a), Product of Zeroes (αβ = c/a).',
        instruction: 'Change a, b, c to verify that sum and product of roots match −b/a and c/a to full precision.',
        formulas: [
          { eq: 'α + β = −b / a   |   α · β = c / a', vars: 'α, β = roots of ax² + bx + c = 0 (a ≠ 0)', condition: 'Requires real roots when D = b² − 4ac ≥ 0', example: '2x² − 8x + 6 = 0 (roots 1, 3) → Sum = 4 = −(−8)/2; Prod = 3 = 6/2' }
        ],
        initState() { return { a: 2, b: -8, c: 6 }; },
        getReadout(st) {
          const sol = solveQuad(st.a, st.b, st.c);
          const sumCoeff = Number((-st.b / st.a).toFixed(3));
          const prodCoeff = Number((st.c / st.a).toFixed(3));
          return [
            { cls: 'blue', text: `−b/a = ${sumCoeff}` },
            { cls: 'orange', text: `c/a = ${prodCoeff}` },
            { cls: sol.roots.length ? 'green' : 'rose', text: sol.roots.length === 2 ? `Roots: ${sol.roots[0]}, ${sol.roots[1]}` : sol.roots.length === 1 ? `Repeated: ${sol.roots[0]}` : 'No Real Zeroes (D < 0)' }
          ];
        },
        getSteps(st) {
          const sol = solveQuad(st.a, st.b, st.c);
          const sumCoeff = Number((-st.b / st.a).toFixed(3));
          const prodCoeff = Number((st.c / st.a).toFixed(3));
          const alpha = sol.roots[0], beta = sol.roots.length === 2 ? sol.roots[1] : sol.roots[0];
          return [
            { title: '1. Evaluate Coefficient Formulas', formula: `−b/a = −(${st.b})/${st.a} = ${sumCoeff}   |   c/a = ${st.c}/${st.a} = ${prodCoeff}`, sub: 'Vieta’s laws give sum & product directly without solving for √(b²−4ac)!', result: `${sumCoeff}, ${prodCoeff}` },
            { title: '2. Compare With Computed Zeroes α and β', formula: sol.roots.length ? `α=${alpha}, β=${beta} ⇒ α+β=${Number((alpha + beta).toFixed(3))}, αβ=${Number((alpha * beta).toFixed(3))}` : `D = ${st.b * st.b - 4 * st.a * st.c} < 0 (Non-real roots)`, sub: sol.roots.length ? 'Algebraic roots match −b/a and c/a identically!' : 'Decrease c or raise |b| so D ≥ 0.', result: sol.roots.length ? 'Exact Match ✓' : 'D < 0' }
          ];
        },
        getObservation(st) { return `Even when roots involve square roots (irrational surds), their sum and product cancel √D to give exact rational ratios −b/a and c/a!`; },
        renderSVG(st) { return drawPolyGraph(st.a, st.b, st.c, true); },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>a (≠0)</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="1" max="4" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" min="-10" max="10" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label"><span>c</span><span class="ml-ctrl-val">${st.c}</span></div>
              <input class="ml-slider" type="range" min="-8" max="8" value="${st.c}" oninput="MathLabCore.act('c',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'For 4x² − 4x + 1, what is the exact Sum of Zeroes (α + β)?',
          type: 'numeric',
          hint: 'Use α + β = −b/a = −(−4)/4.',
          verify(st, ans) {
            return Number(ans) === 1
              ? { ok: true, msg: 'Exact! −(−4)/4 = +1 (repeated roots 1/2 + 1/2 = 1).' }
              : { ok: false, msg: 'Watch the minus sign in −b/a! Here b = −4, so −(−4)/4 = +1, NOT −1.' };
          }
        }
      },

      {
        id: '10.2.4', num: '2.4', shortTitle: 'Build Polynomial',
        title: '2.4 Construct Your Own Quadratic Polynomial From Zeroes',
        explore: 'Reverse the process: choose zeroes α and β (or Sum S & Product P) and expand k[x² − (α + β)x + αβ] while plotting its parabola live!',
        keyTerms: 'k(x² − Sx + P), Leading Scale Factor k, Repeated Roots (α = β).',
        instruction: 'Select zeroes α and β, vary scale factor k, and inspect how k stretches heights vertically while keeping x-intercepts LOCKED!',
        formulas: [
          { eq: 'P(x) = k [ x² − (α + β)x + αβ ]', vars: 'α, β = chosen zeroes; k ≠ 0 vertical stretch', condition: 'All non-zero k yield identical zeroes', example: 'Zeroes −2, 5 → x² − 3x − 10' }
        ],
        initState() { return { r1: -2, r2: 4, k: 1 }; },
        getReadout(st) {
          const b = -st.k * (st.r1 + st.r2), c = st.k * st.r1 * st.r2;
          return [
            { cls: 'blue', text: `P(x) = ${polyText(st.k, b, c)}` },
            { cls: 'green', text: st.r1 === st.r2 ? `Repeated Root x = ${st.r1}` : `Roots: α=${st.r1}, β=${st.r2}` }
          ];
        },
        getSteps(st) {
          const S = st.r1 + st.r2, P = st.r1 * st.r2;
          const b = -st.k * S, c = st.k * P;
          return [
            { title: '1. Compute Sum S and Product P of Selected Zeroes', formula: `S = (${st.r1}) + (${st.r2}) = ${S},   P = (${st.r1})×(${st.r2}) = ${P}`, sub: 'Building factors (x − α)(x − β) automatically yields x² − Sx + P.', result: `S=${S}, P=${P}` },
            { title: '2. Multiply Out & Scale by k', formula: `P(x) = ${st.k}(x² − (${S})x + (${P})) = ${polyText(st.k, b, c)}`, sub: 'Changing k stretches/flips the curve vertically while pinning the exact same X-intercepts!', result: polyText(st.k, b, c) }
          ];
        },
        getObservation(st) { return `Infinitely many quadratic polynomials share zeroes ${st.r1} and ${st.r2} by multiplying by any non-zero constant k!`; },
        renderSVG(st) {
          const b = -st.k * (st.r1 + st.r2), c = st.k * st.r1 * st.r2;
          return drawPolyGraph(st.k, b, c, true);
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Zero α</span><span class="ml-ctrl-val">${st.r1}</span></div>
              <input class="ml-slider" type="range" min="-5" max="5" value="${st.r1}" oninput="MathLabCore.act('r1',this.value)">
              <div class="ml-ctrl-label"><span>Zero β</span><span class="ml-ctrl-val">${st.r2}</span></div>
              <input class="ml-slider" type="range" min="-5" max="5" value="${st.r2}" oninput="MathLabCore.act('r2',this.value)">
              <div class="ml-ctrl-label"><span>Scale Factor k</span><span class="ml-ctrl-val">${st.k}</span></div>
              <input class="ml-slider" type="range" min="-2" max="2" step="1" value="${st.k}" oninput="MathLabCore.act('k',this.value || 1)">
            </div>
          `;
        },
        action(st, n, v) { const val = Number(v); if (n === 'k' && val === 0) return 'Scale factor k cannot be 0!'; st[n] = val; },
        challenge: {
          prompt: 'How many distinct quadratic polynomials can have the EXACT zeroes −2 and 5?',
          type: 'text',
          placeholder: 'e.g. 1, 2, or infinitely many',
          hint: 'Think about P(x) = k(x + 2)(x − 5) for ANY non-zero real number k!',
          verify(st, ans) {
            const ok = /infinit|many|more than 3/i.test(ans);
            return ok
              ? { ok: true, msg: 'Correct! Multiplying by any k ≠ 0 creates infinitely many polynomials sharing zeroes −2 and 5.' }
              : { ok: false, msg: 'Students often answer 1 (x² − 3x − 10), forgetting that multiplying by any non-zero k (like 2x² − 6x − 20) preserves both zeroes!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-2', Ch10_2);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_2;
})(typeof window !== 'undefined' ? window : globalThis);
