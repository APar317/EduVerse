/**
 * Class 9 — Part I, Chapter 2: Introduction to Linear Polynomials (NCERT Ganita Manjari)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function evalLinear(a, b, x) {
    return Math.round((a * x + b) * 1000) / 1000;
  }

  function zeroOfLinear(a, b) {
    if (Math.abs(a) < 1e-9) return null;
    return Math.round((-b / a) * 1000) / 1000;
  }

  function formatPoly(a, b) {
    const aStr = a === 1 ? 'x' : a === -1 ? '−x' : a === 0 ? '' : `${a}x`;
    if (a === 0) return `${b}`;
    if (b === 0) return aStr;
    return `${aStr} ${b > 0 ? '+ ' + b : '− ' + Math.abs(b)}`;
  }

  const OX = 340, OY = 210, STEP = 30;

  const Ch9_2 = {
    num: 2, displayNum: 2, grade: 9, part: 1,
    title: 'Introduction to Linear Polynomials',
    subtitle: 'Evaluate P(x) = ax + b, find zeroes, compare slopes & intercepts, and match graphs',
    icon: '📈',
    evalLinear, zeroOfLinear, formatPoly,
    modules: [
      {
        id: '9.2.1', num: '2.1', shortTitle: 'Algebra Machine',
        title: '2.1 Linear Polynomial Machine: P(x) = ax + b',
        explore: 'A linear polynomial has degree 1 (highest power of x is 1) when a ≠ 0. Feed x into P(x) = ax + b to watch how coefficient a scales x and constant b shifts the output.',
        realWorld: 'Taxi fare = ₹(rate × km + base charge) and mobile billing plans follow linear polynomials P(x) = ax + b.',
        keyTerms: 'Variable (x), Coefficient (a), Constant Term (b), Degree = 1 (when a ≠ 0).',
        instruction: 'Change a, b, and input x to watch the machine compute P(x) step by step.',
        initState() { return { a: 2, b: 3, x: 4 }; },
        getReadout(st) {
          const val = evalLinear(st.a, st.b, st.x);
          return [
            { cls: 'blue', text: `P(x) = ${formatPoly(st.a, st.b)}` },
            { cls: 'purple', text: st.a === 0 ? 'Degree = 0 (Constant)' : 'Degree = 1 (Linear)' },
            { cls: 'green', text: `P(${st.x}) = ${val}` }
          ];
        },
        getSteps(st) {
          const prod = st.a * st.x;
          const val = evalLinear(st.a, st.b, st.x);
          return [
            { title: 'Substitute Input x', formula: 'P(x) = a·x + b', sub: `Replace x with ${st.x}: (${st.a})(${st.x}) + (${st.b})`, result: `${st.a}×${st.x} + ${st.b}` },
            { title: 'Multiply Coefficient a by x', formula: 'a × x', sub: `${st.a} × ${st.x} = ${prod}`, result: `${prod}` },
            { title: 'Add Constant Shift b', formula: '(a·x) + b', sub: `${prod} + (${st.b}) = ${val}`, result: `P(${st.x}) = ${val}` }
          ];
        },
        getObservation(st) {
          const val = evalLinear(st.a, st.b, st.x);
          return `P(${st.x}) = (${st.a})(${st.x}) + (${st.b}) = ${st.a * st.x} + (${st.b}) = ${val}. Notice when a = 0, the x-term vanishes and the polynomial becomes constant (degree 0).`;
        },
        renderStage(st) {
          const prod = st.a * st.x;
          const val = evalLinear(st.a, st.b, st.x);
          const rows = [-2, -1, 0, 1, 2, st.x].filter((v, i, arr) => arr.indexOf(v) === i).sort((p, q) => p - q);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">
                <div class="ml-tile blue">Input x = ${st.x}</div>
                <span style="font-size:1.2rem;font-weight:800;">→</span>
                <div class="ml-box ml-box-purple" style="text-align:center;">
                  <strong class="ml-box-lbl">Linear Machine P(x) = ${formatPoly(st.a, st.b)}</strong>
                  <div style="font-family:var(--font-mono);font-size:1rem;font-weight:800;">${st.a} × (${st.x}) ${st.b >= 0 ? '+ ' + st.b : '− ' + Math.abs(st.b)} = ${prod} ${st.b >= 0 ? '+ ' + st.b : '− ' + Math.abs(st.b)}</div>
                </div>
                <span style="font-size:1.2rem;font-weight:800;">→</span>
                <div class="ml-tile green">Output P(${st.x}) = ${val}</div>
              </div>
              <div class="ml-table-wrap">
                <table class="ml-data-table">
                  <thead><tr><th>x</th>${rows.map(r => `<th>${r}</th>`).join('')}</tr></thead>
                  <tbody><tr><td><strong>P(x)</strong></td>${rows.map(r => `<td class="num">${evalLinear(st.a, st.b, r)}</td>`).join('')}</tr></tbody>
                </table>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Coefficient a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" aria-label="Coefficient a" min="-5" max="5" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Constant b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" aria-label="Constant b" min="-8" max="8" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label"><span>Input x</span><span class="ml-ctrl-val">${st.x}</span></div>
              <input class="ml-slider" type="range" aria-label="Input x" min="-6" max="6" value="${st.x}" oninput="MathLabCore.act('x',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        guidedSteps: [
          { title: 'Test Constant Term (x = 0)', text: 'When x = 0, ax vanishes and P(0) = b always.', actionName: 'x', actionVal: 0 },
          { title: 'Check Degree Drop when a = 0', text: 'Set a = 0: P(x) = b has degree 0, no longer linear!', actionName: 'a', actionVal: 0 }
        ],
        challenge: {
          prompt: 'Configure P(x) = ax + b (with a ≠ 0) so that P(0) = −4 and P(2) = 6.',
          type: 'state',
          hint: 'P(0) = b, so b = −4. Then 2a − 4 = 6 gives a = 5!',
          verify(st) {
            return (st.a === 5 && st.b === -4)
              ? { ok: true, msg: 'Exact! P(x) = 5x − 4 gives P(0) = −4 and P(2) = 6.' }
              : { ok: false, msg: `Currently P(x) = ${formatPoly(st.a, st.b)}: P(0)=${evalLinear(st.a, st.b, 0)}, P(2)=${evalLinear(st.a, st.b, 2)}.` };
          }
        }
      },

      {
        id: '9.2.2', num: '2.2', shortTitle: 'Zero of Polynomial',
        title: '2.2 Finding the Zero of a Linear Polynomial Graphically',
        explore: 'A zero of P(x) is the value of x where P(x) = 0. On the graph y = ax + b, the zero is the exact X-intercept (−b/a, 0) where the line crosses the X-axis!',
        realWorld: 'Finding the break-even sales count (Profit P(x) = 0) or when a draining tank hits height 0 is solving for a polynomial zero.',
        keyTerms: 'Zero of P(x), Root (−b/a), X-Intercept (−b/a, 0).',
        instruction: 'Adjust a and b to watch the line move and read its exact zero x = −b/a.',
        initState() { return { a: 2, b: -4 }; },
        getReadout(st) {
          const z = zeroOfLinear(st.a, st.b);
          return [
            { cls: 'blue', text: `P(x) = ${formatPoly(st.a, st.b)}` },
            { cls: z === null ? 'rose' : 'green', text: z === null ? (st.b === 0 ? 'Every x is a zero (0 = 0)' : 'No Zero (a = 0, parallel to X-axis)') : `Zero x = ${z}` }
          ];
        },
        getSteps(st) {
          const z = zeroOfLinear(st.a, st.b);
          if (z === null) return [{ title: 'Set P(x) = 0', formula: `${st.b} = 0`, sub: 'Coefficient a = 0 leaves a horizontal line that cannot solve ax + b = 0.', result: 'No unique zero' }];
          return [
            { title: 'Set Output P(x) = 0', formula: 'ax + b = 0', sub: `${st.a}x + (${st.b}) = 0`, result: `${st.a}x = ${-st.b}` },
            { title: 'Isolate x by Dividing by a', formula: 'x = −b / a', sub: `−(${st.b}) ÷ ${st.a}`, result: `x = ${z}` }
          ];
        },
        getObservation(st) {
          const z = zeroOfLinear(st.a, st.b);
          if (z === null) return st.b === 0 ? '0 = 0 everywhere!' : `y = ${st.b} is horizontal and never crosses the X-axis (no zero).`;
          return `Solving ${st.a}x + (${st.b}) = 0 gives x = −(${st.b}) / ${st.a} = ${z}. At (${z}, 0), the line crosses the X-axis!`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          const p1 = { x: OX - 8 * STEP, y: OY - evalLinear(st.a, st.b, -8) * STEP };
          const p2 = { x: OX + 8 * STEP, y: OY - evalLinear(st.a, st.b, 8) * STEP };
          out += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--ml-blue)" stroke-width="3" />`;
          const z = zeroOfLinear(st.a, st.b);
          if (z !== null && z >= -8 && z <= 8) {
            out += H.svgPoint({ x: OX + z * STEP, y: OY }, `Zero (${z}, 0)`, 'var(--ml-green)', '', core.showLabels, { dx: 8, dy: -12 });
          }
          if (st.b >= -5 && st.b <= 5) {
            out += H.svgPoint({ x: OX, y: OY - st.b * STEP }, `(0, ${st.b})`, 'var(--ml-orange)', '', core.showLabels, { dx: 10, dy: 14 });
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Coefficient a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" aria-label="Coefficient a" min="-4" max="4" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Constant b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" aria-label="Constant b" min="-6" max="6" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Set P(x) = ax + b (with a ≠ 0) so that its zero is x = −3 and its Y-intercept is (0, 6).',
          type: 'state',
          hint: 'Y-intercept is b = 6. Solving a(−3) + 6 = 0 gives a = 2!',
          verify(st) {
            const z = zeroOfLinear(st.a, st.b);
            return (z === -3 && st.b === 6)
              ? { ok: true, msg: 'Correct! P(x) = 2x + 6 crosses X at (−3, 0) and Y at (0, 6).' }
              : { ok: false, msg: `Currently zero = ${z}, b = ${st.b}. Target: zero = −3 and b = 6.` };
          }
        }
      },

      {
        id: '9.2.3', num: '2.3', shortTitle: 'Compare Two Lines',
        title: '2.3 Comparing Coefficients: Parallel, Steep & Intersecting Lines',
        explore: 'Compare y₁ = a₁x + b₁ and y₂ = a₂x + b₂. Changing a tilts steepness; equal a₁ = a₂ makes lines parallel; changing b shifts the line up or down without tilting!',
        realWorld: 'Comparing two competing mobile plans or distance-time graphs reveals when one overtakes the other.',
        keyTerms: 'Slope/Rate (a), Vertical Shift (b), Parallel Lines (a₁ = a₂), Intersection.',
        instruction: 'Adjust both lines and see when they run parallel vs cross at one point.',
        initState() { return { a1: 1, b1: 1, a2: -1, b2: 3 }; },
        getReadout(st) {
          const par = st.a1 === st.a2;
          const ix = par ? null : Math.round(((st.b2 - st.b1) / (st.a1 - st.a2)) * 100) / 100;
          const iy = ix === null ? null : Math.round((st.a1 * ix + st.b1) * 100) / 100;
          return [
            { cls: 'blue', text: `L₁: ${formatPoly(st.a1, st.b1)}` },
            { cls: 'orange', text: `L₂: ${formatPoly(st.a2, st.b2)}` },
            { cls: par ? 'purple' : 'green', text: par ? (st.b1 === st.b2 ? 'Coincident Lines' : 'Parallel (a₁ = a₂)') : `Cross at (${ix}, ${iy})` }
          ];
        },
        getSteps(st) {
          if (st.a1 === st.a2) {
            return [
              { title: '1. Compare Slopes a₁ and a₂', formula: `a₁ = ${st.a1} == a₂ = ${st.a2}`, sub: 'Equal slopes mean both lines rise equally fast with x — never tilting toward one another.', result: st.b1 === st.b2 ? 'Same Line' : 'Parallel ∥' },
              { title: '2. Compare Intercepts b₁ vs b₂', formula: `b₁ = ${st.b1} vs b₂ = ${st.b2}`, sub: st.b1 === st.b2 ? 'Infinitely many common points!' : '0 common intersection points (No Solution).', result: st.b1 === st.b2 ? '∞ Solutions' : '0 Solutions' }
            ];
          }
          const ix = Number(((st.b2 - st.b1) / (st.a1 - st.a2)).toFixed(2));
          const iy = Number((st.a1 * ix + st.b1).toFixed(2));
          return [
            { title: '1. Equate Both Linear Polynomials P₁(x) = P₂(x)', formula: `${st.a1}x + (${st.b1}) = ${st.a2}x + (${st.b2})`, sub: 'Intersection point (x, y) satisfies both rules simultaneously.', result: `(${st.a1 - st.a2})x = ${st.b2 - st.b1}` },
            { title: '2. Solve x, Then Substitute Back for y', formula: `x = ${st.b2 - st.b1} ÷ ${st.a1 - st.a2} = ${ix}  ⇒  y = ${st.a1}(${ix}) + (${st.b1}) = ${iy}`, sub: 'Check on Line 2: ' + st.a2 + `(${ix}) + (${st.b2}) = ${Number((st.a2 * ix + st.b2).toFixed(2))}.`, result: `(${ix}, ${iy})` }
          ];
        },
        getObservation(st) {
          if (st.a1 === st.a2) return st.b1 === st.b2 ? 'Identical equations produce the exact same line.' : `Equal slopes (a₁ = a₂ = ${st.a1}) with different b keep the two lines strictly parallel!`;
          const ix = Math.round(((st.b2 - st.b1) / (st.a1 - st.a2)) * 100) / 100;
          const iy = Math.round((st.a1 * ix + st.b1) * 100) / 100;
          return `Different coefficients (${st.a1} ≠ ${st.a2}) guarantee a unique intersection at (${ix}, ${iy}).`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          out += `<line x1="${OX - 8 * STEP}" y1="${OY - evalLinear(st.a1, st.b1, -8) * STEP}" x2="${OX + 8 * STEP}" y2="${OY - evalLinear(st.a1, st.b1, 8) * STEP}" stroke="var(--ml-blue)" stroke-width="2.8" />`;
          out += `<line x1="${OX - 8 * STEP}" y1="${OY - evalLinear(st.a2, st.b2, -8) * STEP}" x2="${OX + 8 * STEP}" y2="${OY - evalLinear(st.a2, st.b2, 8) * STEP}" stroke="var(--ml-orange)" stroke-width="2.8" />`;
          if (st.a1 !== st.a2) {
            const ix = (st.b2 - st.b1) / (st.a1 - st.a2);
            const iy = st.a1 * ix + st.b1;
            if (Math.abs(ix) <= 8 && Math.abs(iy) <= 5) {
              out += H.svgPoint({ x: OX + ix * STEP, y: OY - iy * STEP }, `(${Math.round(ix * 10) / 10}, ${Math.round(iy * 10) / 10})`, 'var(--ml-green)', '', core.showLabels);
            }
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Line 1: a₁</span><span class="ml-ctrl-val">${st.a1}</span></div>
              <input class="ml-slider" type="range" aria-label="Line 1 slope" min="-4" max="4" value="${st.a1}" oninput="MathLabCore.act('a1',this.value)">
              <div class="ml-ctrl-label"><span>Line 1: b₁</span><span class="ml-ctrl-val">${st.b1}</span></div>
              <input class="ml-slider" type="range" aria-label="Line 1 shift" min="-4" max="4" value="${st.b1}" oninput="MathLabCore.act('b1',this.value)">
              <div class="ml-ctrl-label"><span>Line 2: a₂</span><span class="ml-ctrl-val">${st.a2}</span></div>
              <input class="ml-slider" type="range" aria-label="Line 2 slope" min="-4" max="4" value="${st.a2}" oninput="MathLabCore.act('a2',this.value)">
              <div class="ml-ctrl-label"><span>Line 2: b₂</span><span class="ml-ctrl-val">${st.b2}</span></div>
              <input class="ml-slider" type="range" aria-label="Line 2 shift" min="-4" max="4" value="${st.b2}" oninput="MathLabCore.act('b2',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Make Line 2 parallel to Line 1 (with a₁ = a₂ ≠ 0) and shifted 3 units higher than Line 1.',
          type: 'state',
          hint: 'Keep a₂ = a₁ (non-zero) and set b₂ = b₁ + 3.',
          verify(st) {
            return (st.a1 !== 0 && st.a1 === st.a2 && st.b2 === st.b1 + 3)
              ? { ok: true, msg: 'Spot on! Parallel lines share equal non-zero coefficients a₁ = a₂.' }
              : { ok: false, msg: `Currently a₁=${st.a1}, a₂=${st.a2}, b₂−b₁=${st.b2 - st.b1}.` };
          }
        }
      },

      {
        id: '9.2.4', num: '2.4', shortTitle: 'Graph Match Lab',
        title: '2.4 Match Algebraic Expression to Plotted Line',
        explore: 'Inspect two plotted lattice points on a hidden linear polynomial y = mx + c. Determine the rate of change a = Δy/Δx and constant b = y(0) to match the graph!',
        realWorld: 'Scientists extract linear laws from experimental plotted data points by reading slope and vertical intercept.',
        keyTerms: 'Rate of Change Δy/Δx, Y-Intercept (0, b), Equation Matching.',
        instruction: 'Adjust your trial a and b sliders until the green trial line overlaps the dashed purple target line!',
        initState() { return { ta: 2, tb: -1, ua: 1, ub: 1, idx: 0 }; },
        getReadout(st) {
          const match = st.ta === st.ua && st.tb === st.ub;
          return [
            { cls: 'purple', text: `Target: passes (0,${st.tb}) & (2,${evalLinear(st.ta, st.tb, 2)})` },
            { cls: match ? 'green' : 'orange', text: match ? `Matched! P(x) = ${formatPoly(st.ua, st.ub)}` : `Your Line: ${formatPoly(st.ua, st.ub)}` }
          ];
        },
        getObservation(st) {
          return st.ta === st.ua && st.tb === st.ub
            ? `Exact match! Your equation y = ${formatPoly(st.ua, st.ub)} hits both plotted points.`
            : `Compute slope Δy / Δx from (0, ${st.tb}) to (2, ${evalLinear(st.ta, st.tb, 2)}) and read b where x = 0.`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          out += `<line x1="${OX - 8 * STEP}" y1="${OY - evalLinear(st.ta, st.tb, -8) * STEP}" x2="${OX + 8 * STEP}" y2="${OY - evalLinear(st.ta, st.tb, 8) * STEP}" stroke="var(--ml-purple)" stroke-width="4" stroke-dasharray="7,5" />`;
          out += `<line x1="${OX - 8 * STEP}" y1="${OY - evalLinear(st.ua, st.ub, -8) * STEP}" x2="${OX + 8 * STEP}" y2="${OY - evalLinear(st.ua, st.ub, 8) * STEP}" stroke="var(--ml-green)" stroke-width="2.6" />`;
          out += H.svgPoint({ x: OX, y: OY - st.tb * STEP }, `(0,${st.tb})`, 'var(--ml-purple)', '', core.showLabels);
          const y2 = evalLinear(st.ta, st.tb, 2);
          out += H.svgPoint({ x: OX + 2 * STEP, y: OY - y2 * STEP }, `(2,${y2})`, 'var(--ml-purple)', '', core.showLabels);
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Your a (slope)</span><span class="ml-ctrl-val">${st.ua}</span></div>
              <input class="ml-slider" type="range" aria-label="Your slope a" min="-3" max="3" value="${st.ua}" oninput="MathLabCore.act('ua',this.value)">
              <div class="ml-ctrl-label"><span>Your b (intercept)</span><span class="ml-ctrl-val">${st.ub}</span></div>
              <input class="ml-slider" type="range" aria-label="Your intercept b" min="-4" max="4" value="${st.ub}" oninput="MathLabCore.act('ub',this.value)">
              <button class="ml-btn primary" onclick="MathLabCore.act('next')">Next Target Graph</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'ua') st.ua = Number(val);
          else if (name === 'ub') st.ub = Number(val);
          else if (name === 'next') {
            const list = [[2, -1], [-1, 3], [1, -2], [-2, 1]];
            st.idx = (st.idx + 1) % list.length;
            st.ta = list[st.idx][0]; st.tb = list[st.idx][1];
          }
        },
        challenge: {
          prompt: 'Align your green trial line y = ax + b directly onto the dashed purple target line!',
          type: 'state',
          hint: 'Read b at x = 0 first, then see how much y changes per +1 step in x.',
          verify(st) {
            return (st.ua === st.ta && st.ub === st.tb)
              ? { ok: true, msg: `Matched P(x) = ${formatPoly(st.ta, st.tb)}!` }
              : { ok: false, msg: `Your line ${formatPoly(st.ua, st.ub)} does not match both target points yet.` };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-2', Ch9_2);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_2;
})(typeof window !== 'undefined' ? window : globalThis);
