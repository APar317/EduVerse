/**
 * Class 10 — Part I, Chapter 7: Coordinate Geometry (CBSE/NCERT)
 * 4 Interactive Labs: Cartesian Plane, 7-Step Distance Formula, Section Formula & Midpoint, Coordinate Challenge
 */
(function (global) {
  'use strict';

  const OX = 340, OY = 210, STEP = 32;
  const toSvg = (x, y) => ({ x: OX + x * STEP, y: OY - y * STEP });

  const Ch10_7 = {
    num: 7, displayNum: 7, grade: 10, part: 1,
    title: 'Coordinate Geometry',
    subtitle: 'Cartesian Plane, 7-Step Distance Formula (Right-Triangle Derivation), Internal Section Ratio m:n & Midpoints',
    icon: '🧭',
    modules: [
      {
        id: '10.7.1', num: '7.1', shortTitle: 'Cartesian Plane',
        title: '7.1 Interactive Coordinate Plane (Axes, Quadrants & Distance to Axes)',
        explore: 'Drag point P(x, y) across all 4 quadrants and onto axes! Abscissa x measures perpendicular distance from the Y-axis; Ordinate y measures perpendicular distance from the X-axis.',
        keyTerms: 'Abscissa (x), Ordinate (y), Origin (0,0), Four Quadrants, Distance From Axes.',
        instruction: 'Drag P or move sliders to observe sign rules and perpendicular axis projections.',
        formulas: [
          { eq: 'Q I (+,+), Q II (−,+), Q III (−,−), Q IV (+,−)', vars: 'Point P(x, y)', condition: 'If x = 0 ⇒ ON Y-axis; If y = 0 ⇒ ON X-axis', example: 'P(−4, 3) sits 4 units left of Y-axis (Quadrant II)' }
        ],
        supportsUndo: true,
        initState() { return { x: -4, y: 3 }; },
        quadOf(x, y) {
          if (x === 0 && y === 0) return 'Origin (0, 0)';
          if (x === 0) return 'On Y-Axis';
          if (y === 0) return 'On X-Axis';
          return x > 0 ? (y > 0 ? 'Quadrant I' : 'Quadrant IV') : (y > 0 ? 'Quadrant II' : 'Quadrant III');
        },
        getReadout(st) { return [{ cls: 'blue', text: `P(${st.x}, ${st.y})` }, { cls: 'purple', text: this.quadOf(st.x, st.y) }]; },
        getSteps(st) {
          return [
            { title: '1. Measure Horizontal Abscissa (x) & Vertical Ordinate (y)', formula: `x = ${st.x} (dist from Y-axis = ${Math.abs(st.x)}),   y = ${st.y} (dist from X-axis = ${Math.abs(st.y)})`, sub: 'Be careful: distance to the Y-axis is |x|, NOT |y|!', result: `P(${st.x}, ${st.y})` },
            { title: '2. Classify Plane Location', formula: this.quadOf(st.x, st.y), sub: 'Axes themselves do not belong inside any quadrant.', result: this.quadOf(st.x, st.y) }
          ];
        },
        getObservation(st) { return `P(${st.x}, ${st.y}) lies in ${this.quadOf(st.x, st.y)}: ${Math.abs(st.x)} units from Y-axis and ${Math.abs(st.y)} units from X-axis.`; },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          const p = toSvg(st.x, st.y), px = toSvg(st.x, 0), py = toSvg(0, st.y);
          out += `<line x1="${p.x}" y1="${p.y}" x2="${px.x}" y2="${px.y}" stroke="var(--ml-orange)" stroke-dasharray="4 3" stroke-width="2" />`;
          out += `<line x1="${p.x}" y1="${p.y}" x2="${py.x}" y2="${py.y}" stroke="var(--ml-cyan)" stroke-dasharray="4 3" stroke-width="2" />`;
          out += H.svgPoint(p, `P(${st.x},${st.y})`, 'var(--ml-green)', 'p', !core || core.showLabels);
          return out;
        },
        onDrag(st, id, pos, core, H) { if (id === 'p') { st.x = H.clamp(Math.round((pos.x - OX) / STEP), -8, 8); st.y = H.clamp(Math.round((OY - pos.y) / STEP), -5, 5); } },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>x</span><span class="ml-ctrl-val">${st.x}</span></div>
            <input class="ml-slider" type="range" min="-8" max="8" value="${st.x}" oninput="MathLabCore.act('x',this.value)">
            <div class="ml-ctrl-label"><span>y</span><span class="ml-ctrl-val">${st.y}</span></div>
            <input class="ml-slider" type="range" min="-5" max="5" value="${st.y}" oninput="MathLabCore.act('y',this.value)">
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'What is the perpendicular distance of point (−5, 8) from the X-axis?',
          type: 'numeric',
          hint: 'Vertical height above/below X-axis equals |y|.',
          verify(st, ans) {
            return Number(ans) === 8
              ? { ok: true, msg: 'Exact! Height above X-axis equals |y| = 8 units (whereas distance from Y-axis is |x| = 5).' }
              : { ok: false, msg: 'Common coordinate trap: distance from X-axis is measured VERTICALLY (|y| = 8), NOT |x|!' };
          }
        }
      },

      {
        id: '10.7.2', num: '7.2', shortTitle: 'Distance Formula Lab',
        title: '7.2 Distance Formula 7-Step Laboratory: d = √[(x₂ − x₁)² + (y₂ − y₁)²]',
        explore: 'Connecting A(x₁, y₁) and B(x₂, y₂) forms the hypotenuse of a right triangle with horizontal leg Δx = x₂ − x₁ and vertical leg Δy = y₂ − y₁ — proving Distance = Pythagoras directly!',
        keyTerms: 'Horizontal Leg Δx, Vertical Leg Δy, Right-Triangle Pythagoras Distance.',
        instruction: 'Drag endpoints A or B directly across all quadrants to watch all 7 distance steps update live.',
        formulas: [
          { eq: 'd = √[ (x₂ − x₁)² + (y₂ − y₁)² ]', vars: 'A(x₁, y₁), B(x₂, y₂)', condition: 'Distance is ALWAYS ≥ 0; subtracting negatives adds!', example: 'A(−1, 2) to B(2, 6): Δx = 3, Δy = 4 ⇒ d = √(9 + 16) = 5' }
        ],
        supportsUndo: true,
        initState() { return { ax: -2, ay: -1, bx: 4, by: 3 }; },
        getReadout(st) {
          const dx = st.bx - st.ax, dy = st.by - st.ay, d2 = dx * dx + dy * dy;
          return [
            { cls: 'blue', text: `Δx = ${dx}, Δy = ${dy}` },
            { cls: 'green', text: `AB = √${d2} ≈ ${Math.sqrt(d2).toFixed(2)}` }
          ];
        },
        getSteps(st) {
          const dx = st.bx - st.ax, dy = st.by - st.ay;
          const dx2 = dx * dx, dy2 = dy * dy, sum = dx2 + dy2;
          const d = Math.sqrt(sum);
          return [
            { title: '1. Original Coordinates', formula: `A(${st.ax}, ${st.ay})  &  B(${st.bx}, ${st.by})`, sub: 'Order of A and B gives same squared differences.', result: '2 Points' },
            { title: '2. Horizontal Difference Δx = x₂ − x₁', formula: `${st.bx} − (${st.ax}) = ${dx}`, sub: 'Subtracting a negative adds positively.', result: `Δx = ${dx}` },
            { title: '3. Vertical Difference Δy = y₂ − y₁', formula: `${st.by} − (${st.ay}) = ${dy}`, sub: 'Length of vertical right-triangle leg.', result: `Δy = ${dy}` },
            { title: '4. Square Each Difference (Negatives² → +)', formula: `(${dx})² = ${dx2},   (${dy})² = ${dy2}`, sub: 'Both squares are always non-negative.', result: `${dx2} & ${dy2}` },
            { title: '5. Add the Squares', formula: `${dx2} + ${dy2} = ${sum}`, sub: 'Applies Pythagoras hypotenuse² = leg₁² + leg₂².', result: `d² = ${sum}` },
            { title: '6 & 7. Take Square Root for Final Distance', formula: `AB = √${sum} ${Number.isInteger(d) ? `= ${d}` : `≈ ${d.toFixed(3)}`}`, sub: 'Keep exact surd √' + sum + ' unless whole.', result: `${Number.isInteger(d) ? d : d.toFixed(2)} units` }
          ];
        },
        getObservation(st) {
          const dx = st.bx - st.ax, dy = st.by - st.ay;
          return `Right triangle has legs |Δx| = ${Math.abs(dx)} and |Δy| = ${Math.abs(dy)}, giving hypotenuse √(${dx * dx + dy * dy}).`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          const pA = toSvg(st.ax, st.ay), pB = toSvg(st.bx, st.by), pC = toSvg(st.bx, st.ay);
          out += `<polygon points="${pA.x},${pA.y} ${pC.x},${pC.y} ${pB.x},${pB.y}" fill="rgba(56,189,248,0.14)" stroke="var(--ml-sub)" stroke-dasharray="4 3" stroke-width="1.5" />`;
          out += `<line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--ml-green)" stroke-width="3" />`;
          out += H.svgPoint(pA, `A(${st.ax},${st.ay})`, 'var(--ml-blue)', 'a', !core || core.showLabels);
          out += H.svgPoint(pB, `B(${st.bx},${st.by})`, 'var(--ml-orange)', 'b', !core || core.showLabels);
          return out;
        },
        onDrag(st, id, pos, core, H) {
          const gx = H.clamp(Math.round((pos.x - OX) / STEP), -8, 8);
          const gy = H.clamp(Math.round((OY - pos.y) / STEP), -5, 5);
          if (id === 'a') { st.ax = gx; st.ay = gy; }
          if (id === 'b') { st.bx = gx; st.by = gy; }
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <label style="font-size:0.74rem;">Ax=${st.ax}<input type="range" min="-7" max="7" value="${st.ax}" oninput="MathLabCore.act('ax',this.value)"></label>
            <label style="font-size:0.74rem;">Ay=${st.ay}<input type="range" min="-4" max="4" value="${st.ay}" oninput="MathLabCore.act('ay',this.value)"></label>
            <label style="font-size:0.74rem;">Bx=${st.bx}<input type="range" min="-7" max="7" value="${st.bx}" oninput="MathLabCore.act('bx',this.value)"></label>
            <label style="font-size:0.74rem;">By=${st.by}<input type="range" min="-4" max="4" value="${st.by}" oninput="MathLabCore.act('by',this.value)"></label>
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Find the exact distance between P(−5, 7) and Q(−1, 3) rounded to 2 decimal places (or √32 = 4√2).',
          type: 'numeric',
          hint: 'Δx = −1 − (−5) = 4, Δy = 3 − 7 = −4 ⇒ √(16 + 16) = √32 ≈ 5.66.',
          verify(st, ans) {
            return Math.abs(Number(ans) - Math.sqrt(32)) <= 0.06
              ? { ok: true, msg: 'Exact! √(4² + (−4)²) = √32 = 4√2 ≈ 5.66.' }
              : { ok: false, msg: 'Subtract carefully: −1 − (−5) = +4 and 3 − 7 = −4 ⇒ √(16 + 16) = √32 ≈ 5.66.' };
          }
        }
      },

      {
        id: '10.7.3', num: '7.3', shortTitle: 'Section Formula Lab',
        title: '7.3 Section Formula Explorer & Midpoint (Internal Ratio m₁ : m₂)',
        explore: 'Notice the "CROSS MULTIPLICATION" rule: P divides AB internally in ratio m₁ : m₂ at ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂)). When m₁ = m₂, this becomes Midpoint!',
        keyTerms: 'Internal Division m₁:m₂, Cross Weighting, Midpoint Formula ((x₁+x₂)/2, (y₁+y₂)/2).',
        instruction: 'Adjust m₁ and m₂ sliders and notice why point P pulls CLOSER to whichever endpoint carries the SMALLER segment share!',
        formulas: [
          { eq: 'P = ( (m₁x₂ + m₂x₁)/(m₁ + m₂),  (m₁y₂ + m₂y₁)/(m₁ + m₂) )', vars: 'A(x₁, y₁), B(x₂, y₂), ratio m₁ : m₂', condition: 'Midpoint is special case m₁ = m₂ = 1', example: 'A(−1,7) to B(4,−3) in ratio 2:3 ⇒ ((8−3)/5, (−6+21)/5) = (1, 3)' }
        ],
        initState() { return { ax: -1, ay: 4, bx: 4, by: -1, m: 2, n: 3 }; },
        pointP(st) {
          const d = st.m + st.n;
          return { x: Number(((st.m * st.bx + st.n * st.ax) / d).toFixed(2)), y: Number(((st.m * st.by + st.n * st.ay) / d).toFixed(2)) };
        },
        getReadout(st) { const p = this.pointP(st); return [{ cls: 'blue', text: `Ratio ${st.m} : ${st.n}` }, { cls: 'green', text: `Divider P(${p.x}, ${p.y})` }]; },
        getSteps(st) {
          const d = st.m + st.n, p = this.pointP(st);
          return [
            { title: '1. Cross-Weight Coordinates (m₁·B + m₂·A)', formula: `x = (${st.m}·(${st.bx}) + ${st.n}·(${st.ax})) / (${st.m} + ${st.n}) = ${st.m * st.bx + st.n * st.ax}/${d} = ${p.x}`, sub: 'm₁ multiplies B (x₂, y₂) and m₂ multiplies A (x₁, y₁)!', result: `x = ${p.x}` },
            { title: '2. Compute Y-Coordinate Identically', formula: `y = (${st.m}·(${st.by}) + ${st.n}·(${st.ay})) / ${d} = ${st.m * st.by + st.n * st.ay}/${d} = ${p.y}`, sub: st.m === st.n ? 'Equal m₁ = m₂ gives exact Midpoint!' : `Check: AP : PB = ${st.m} : ${st.n}.`, result: `P(${p.x}, ${p.y})` }
          ];
        },
        getObservation(st) { const p = this.pointP(st); return `P(${p.x}, ${p.y}) divides AB cleanly into ${st.m} part(s) from A and ${st.n} part(s) from B!`; },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -6, maxX: 6, minY: -5, maxY: 5 });
          const pA = toSvg(st.ax, st.ay), pB = toSvg(st.bx, st.by), P = this.pointP(st), pP = toSvg(P.x, P.y);
          out += `<line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--ml-cyan)" stroke-width="2.5" />`;
          out += H.svgPoint(pA, `A(${st.ax},${st.ay})`, 'var(--ml-blue)', '', true);
          out += H.svgPoint(pB, `B(${st.bx},${st.by})`, 'var(--ml-orange)', '', true);
          out += H.svgPoint(pP, `P(${P.x},${P.y})`, 'var(--ml-green)', '', true);
          return out;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>m₁</span><span class="ml-ctrl-val">${st.m}</span></div>
            <input class="ml-slider" type="range" min="1" max="5" value="${st.m}" oninput="MathLabCore.act('m',this.value)">
            <div class="ml-ctrl-label"><span>m₂</span><span class="ml-ctrl-val">${st.n}</span></div>
            <input class="ml-slider" type="range" min="1" max="5" value="${st.n}" oninput="MathLabCore.act('n',this.value)">
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Find the x-coordinate of the point dividing A(4, −3) and B(8, 5) internally in the ratio 3 : 1.',
          type: 'numeric',
          hint: 'x = (3×8 + 1×4) / (3 + 1) = 28 / 4.',
          verify(st, ans) {
            return Number(ans) === 7
              ? { ok: true, msg: 'Exact! x = (3×8 + 1×4)/4 = 7 (and y = 3).' }
              : { ok: false, msg: 'Check cross-weighting: multiply m₁=3 by x₂=8, and m₂=1 by x₁=4 — NOT (3×4 + 1×8)/4!' };
          }
        }
      },

      {
        id: '10.7.4', num: '7.4', shortTitle: 'Coordinate Challenge',
        title: '7.4 Coordinate Applications (Collinearity, Equidistant Axis Point & Parallelograms)',
        explore: 'Apply distance and midpoint properties together: prove 3 points are collinear (AB + BC = AC), find an X-axis point equidistant from two points, or locate a parallelogram’s 4th vertex using equal diagonal midpoints!',
        keyTerms: 'Equidistant (x, 0), Diagonal Midpoint Equality (A+C = B+D).',
        instruction: 'Choose an NCERT Coordinate application and trace the step-by-step equation.',
        formulas: [
          { eq: 'PA = PB ⇒ PA² = PB²   |   Parallelogram: Midpoint(AC) = Midpoint(BD)', vars: 'AB + BC = AC proves collinearity', condition: 'Square both sides of PA = PB first to drop square roots cleanly!', example: 'X-axis equidistant point has coordinates (x, 0); Y-axis point has (0, y).' }
        ],
        initState() { return { sc: 'equi' }; },
        apps: {
          equi: { t: 'Point P(x, 0) on X-Axis Equidistant from A(2, −5) & B(−2, 9)', eq: '(x − 2)² + (0 + 5)² = (x + 2)² + (0 − 9)²  ⇒  −4x + 29 = 4x + 85', out: '−8x = 56 ⇒ P(−7, 0)' },
          para: { t: '4th Vertex D(x, y) of Parallelogram A(1,2), B(4,y), C(x,6), D(3,5)', eq: 'Midpoint(AC) = Midpoint(BD)  ⇒  (1+x)/2 = (4+3)/2  &  (2+6)/2 = (y+5)/2', out: 'x = 6, y = 3' },
          col: { t: 'Collinearity Test: A(1, 5), B(2, 3), C(−2, −11)', eq: 'AB = √5 ≈ 2.24, BC = √212 ≈ 14.56, AC = √265 ≈ 16.28', out: 'AB + BC = 16.80 ≠ AC ⇒ Not Collinear' }
        },
        getReadout(st) { return [{ cls: 'blue', text: this.apps[st.sc].t }, { cls: 'green', text: this.apps[st.sc].out }]; },
        getSteps(st) { const a = this.apps[st.sc]; return [{ title: '1. Formulate Geometric Condition', formula: a.eq, sub: 'Equate squared distances or diagonal midpoints.', result: a.out }]; },
        getObservation(st) { return this.apps[st.sc].out; },
        renderStage(st) { const a = this.apps[st.sc]; return `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">${a.t}</strong><div style="margin-top:4px;">${a.eq}</div><div style="margin-top:6px;color:var(--ml-green);font-weight:800;">Result: ${a.out}</div></div>`; },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.sc === 'equi' ? 'active' : ''}" onclick="MathLabCore.act('sc','equi')">Equidistant X-Axis Point</button>
            <button class="ml-btn ${st.sc === 'para' ? 'active' : ''}" onclick="MathLabCore.act('sc','para')">Parallelogram Vertex (Diags)</button>
            <button class="ml-btn ${st.sc === 'col' ? 'active' : ''}" onclick="MathLabCore.act('sc','col')">Triangle Inequality Collinearity</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'If a circle has diameter AB with centre O(2, −3) and B(1, 4), what is the x-coordinate of A?',
          type: 'numeric',
          hint: 'Centre O is the midpoint of diameter AB: (x + 1) / 2 = 2.',
          verify(st, ans) {
            return Number(ans) === 3
              ? { ok: true, msg: 'Exact! (x + 1)/2 = 2 ⇒ x = 3 (and y = −10)!' }
              : { ok: false, msg: 'Centre is the MIDPOINT of A and B: solve (x + 1)/2 = 2 ⇒ x = 3.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-7', Ch10_7);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_7;
})(typeof window !== 'undefined' ? window : globalThis);
