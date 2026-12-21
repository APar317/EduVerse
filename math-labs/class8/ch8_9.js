/**
 * Class 8 — Part II, Chapter 2 (8-9): The Baudhāyana-Pythagoras Theorem (NCERT Ganita Prakash)
 * 4 Interactive Geometry Labs — Śulba-Sūtra Doubled Square, √2 Decimal Squeeze, a² + b² = c² Proof & Baudhāyana Triples
 */
(function (global) {
  'use strict';

  function isTriple(a, b, c) {
    return a * a + b * b === c * c;
  }

  const Ch8_9 = {
    num: 9, displayNum: 2, grade: 8, part: 2,
    title: 'The Baudhāyana-Pythagoras Theorem',
    subtitle: 'Double squares from the Śulba-Sūtra, squeeze √2, rearrange areas for a²+b²=c² & generate triples',
    icon: '📜',
    isTriple,
    modules: [
      {
        id: '8.9.1', num: '2.1', shortTitle: 'Doubling a Square',
        title: '2.1 Baudhāyana’s Śulba-Sūtra (c. 800 BCE): Doubling a Square',
        explore: 'Join the midpoints (or fold corners around the diagonal) of a square of side a: the tilted inner/diagonal square has EXACTLY HALF or DOUBLE the area!',
        keyTerms: 'Śulba-Sūtra, Diagonal Square (c² = 2a²), Equal Area Halves.',
        instruction: 'Adjust base square side a and toggle diagonal-square overlay showing 4 outer right triangles = 4 inner right triangles.',
        initState() { return { a: 4, doubled: true }; },
        getReadout(st) {
          const area1 = st.a * st.a;
          return [
            { cls: 'blue', text: `Unit Square Area = ${area1}` },
            { cls: 'green', text: `Diagonal Square Area = ${2 * area1} (Side = √${2 * area1} ≈ ${(Math.sqrt(2) * st.a).toFixed(2)})` }
          ];
        },
        getObservation(st) {
          return `Every triangle corner outside the inner square equals one quarter-triangle inside! Thus building a square on diagonal d of side a gives exact area 2a² = ${2 * st.a * st.a}.`;
        },
        renderSVG(st) {
          const cx = 340, cy = 210, half = 110;
          const midPts = `${cx},${cy - half} ${cx + half},${cy} ${cx},${cy + half} ${cx - half},${cy}`;
          return `
            <rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.5" />
            <polygon points="${midPts}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            <line x1="${cx}" y1="${cy - half}" x2="${cx}" y2="${cy + half}" stroke="var(--ml-muted)" stroke-dasharray="4,3" />
            <line x1="${cx - half}" y1="${cy}" x2="${cx + half}" y2="${cy}" stroke="var(--ml-muted)" stroke-dasharray="4,3" />
            <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ml-blue)">Inner Square = ½ Outer (4 halves)</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Original Side a = ${st.a}<input type="range" min="1" max="12" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label></div>`;
        },
        action(st, name, val) { st.a = Number(val); }
      },

      {
        id: '8.9.2', num: '2.2', shortTitle: 'Squeezing √2',
        title: '2.2 Estimating the Hypotenuse √2 via Decimal Squaring',
        explore: 'Discover how NCERT narrows down the side of a square of area 2 by testing decimals: 1.4² = 1.96 < 2 < 1.5² = 2.25 → 1.414² = 1.999396!',
        keyTerms: 'Irrational Diagonal √2, Decimal Squeezing, Successive Refinement.',
        instruction: 'Slide x carefully near 1.414 or select precision stages to squeeze x² right up to 2.0000!',
        initState() { return { val: 1.414 }; },
        getReadout(st) {
          const sq = Number((st.val * st.val).toFixed(6));
          return [
            { cls: 'blue', text: `Candidate x = ${st.val}` },
            { cls: Math.abs(sq - 2) < 0.01 ? 'green' : 'orange', text: `x² = ${sq} (Diff from 2: ${(sq - 2).toFixed(4)})` }
          ];
        },
        getObservation(st) {
          const sq = st.val * st.val;
          return sq < 2 ? `${st.val}² = ${sq.toFixed(6)} < 2 → try slightly larger!` : `${st.val}² = ${sq.toFixed(6)} > 2 → try slightly smaller!`;
        },
        renderStage(st) {
          const marks = [1.4, 1.41, 1.414, 1.415, 1.42, 1.5];
          return `
            <table class="ml-data-table">
              <thead><tr><th>Candidate x</th><th>x²</th><th>Compare to 2</th></tr></thead>
              <tbody>
                ${marks.map(m => `<tr style="${m === st.val ? 'background:var(--ml-blue-soft);font-weight:800;' : ''}"><td class="num">${m}</td><td class="num">${(m * m).toFixed(6)}</td><td>${m * m < 2 ? '< 2' : '> 2'}</td></tr>`).join('')}
              </tbody>
            </table>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn" onclick="MathLabCore.act('v',1.4)">1.4 (1.96)</button>
              <button class="ml-btn" onclick="MathLabCore.act('v',1.41)">1.41 (1.9881)</button>
              <button class="ml-btn" onclick="MathLabCore.act('v',1.414)">1.414 (1.999396)</button>
              <button class="ml-btn" onclick="MathLabCore.act('v',1.415)">1.415 (2.002225)</button>
            </div>
          `;
        },
        action(st, name, val) { st.val = Number(val); }
      },

      {
        id: '8.9.3', num: '2.3', shortTitle: 'a² + b² = c² Proof',
        title: '2.3 Combining Two Different Squares: a² + b² = c²',
        explore: 'Right-angled triangle with legs a and b has squares of area a² and b² on its legs whose combined area ALWAYS equals the square c² on its hypotenuse!',
        keyTerms: 'Hypotenuse (c), Legs (a, b), Baudhāyana-Pythagoras Relation.',
        instruction: 'Adjust legs a and b (including triples (3,4), (5,12), (8,15)) to see a² + b² = c² geometrically.',
        initState() { return { a: 3, b: 4 }; },
        getReadout(st) {
          const c2 = st.a * st.a + st.b * st.b;
          const c = Math.sqrt(c2);
          return [
            { cls: 'blue', text: `a² (${st.a * st.a}) + b² (${st.b * st.b}) = ${c2}` },
            { cls: 'green', text: `Hypotenuse c = ${Number.isInteger(c) ? c : c.toFixed(2)}` }
          ];
        },
        getSteps(st) {
          const a2 = st.a * st.a, b2 = st.b * st.b, c2 = a2 + b2, c = Math.sqrt(c2);
          return [
            { title: '1. Square Both Perpendicular Legs', formula: `a² = ${st.a}² = ${a2},   b² = ${st.b}² = ${b2}`, sub: 'Areas of the two squares built upon legs a and b.', result: `${a2} + ${b2}` },
            { title: '2. Apply Baudhāyana–Pythagoras Theorem', formula: `c² = a² + b² = ${c2}  ⇒  c = √${c2} ≈ ${Number.isInteger(c) ? c : c.toFixed(2)}`, sub: 'The hypotenuse square area equals the sum of the two leg squares.', result: `c ≈ ${Number.isInteger(c) ? c : c.toFixed(2)}` }
          ];
        },
        getObservation(st) {
          const c2 = st.a * st.a + st.b * st.b;
          return `Square on leg a (${st.a * st.a}) + Square on leg b (${st.b * st.b}) = ${c2} = c², so c = √${c2} ≈ ${Math.sqrt(c2).toFixed(2)}!`;
        },
        renderSVG(st) {
          const sc = 18;
          const A = st.a * sc, B = st.b * sc;
          const ox = 280, oy = 250;
          return `
            <rect x="${ox - A}" y="${oy - A}" width="${A}" height="${A}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />
            <rect x="${ox}" y="${oy}" width="${B}" height="${B}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />
            <polygon points="${ox},${oy} ${ox},${oy - A} ${ox + B},${oy}" fill="var(--ml-purple-soft)" stroke="var(--ml-ink)" stroke-width="2.5" />
            <rect x="${ox}" y="${oy - 10}" width="10" height="10" fill="none" stroke="var(--ml-green)" stroke-width="1.6" />
            <text x="${ox - A / 2}" y="${oy - A / 2 + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">a²=${st.a * st.a}</text>
            <text x="${ox + B / 2}" y="${oy + B / 2 + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">b²=${st.b * st.b}</text>
            <text x="${ox + B / 2 + 22}" y="${oy - A / 2}" font-size="13" font-weight="800" fill="var(--ml-green)">c² = ${st.a * st.a + st.b * st.b}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Leg a = ${st.a}<input type="range" min="2" max="8" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">Leg b = ${st.b}<input type="range" min="2" max="8" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[3,4])">(3, 4, 5)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[6,8])">(6, 8, 10)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
          else st[name] = Number(val);
        }
      },

      {
        id: '8.9.4', num: '2.4', shortTitle: 'Baudhāyana Triples',
        title: '2.4 Right Triangles with Integer Sides (Baudhāyana Triples)',
        explore: 'Test integer triples (a, b, c) and scale primitive triples like (3,4,5) × k or generate new triples cleanly!',
        keyTerms: 'Primitive Triple, Scaled Triple (ka, kb, kc).',
        instruction: 'Adjust scale k or test famous triples (5,12,13), (8,15,17) and non-triple counterexamples.',
        initState() { return { a: 5, b: 12, c: 13 }; },
        getReadout(st) {
          const ok = isTriple(st.a, st.b, st.c);
          return [{ cls: ok ? 'green' : 'rose', text: `${st.a}² + ${st.b}² = ${st.a ** 2 + st.b ** 2} vs ${st.c}² = ${st.c ** 2} (${ok ? 'Triple ✓' : 'Not Triple'})` }];
        },
        getSteps(st) {
          const lhs = st.a * st.a + st.b * st.b, rhs = st.c * st.c, ok = lhs === rhs;
          return [
            { title: '1. Compute Squares of Legs & Hypotenuse', formula: `a² + b² = ${st.a}² + ${st.b}² = ${lhs}   |   c² = ${st.c}² = ${rhs}`, sub: 'Compare sum of smaller squares against longest side squared.', result: `${lhs} vs ${rhs}` },
            { title: '2. Right-Angle Converse Check', formula: ok ? `${lhs} == ${rhs} → Exact Right Triangle!` : `${lhs} ≠ ${rhs} → ${lhs > rhs ? 'Acute Angle (<90°)' : 'Obtuse Angle (>90°)'}`, sub: 'Only exact equality guarantees a 90° corner!', result: ok ? 'Triple ✓' : 'Not Triple' }
          ];
        },
        getObservation(st) {
          return isTriple(st.a, st.b, st.c)
            ? `Exact Baudhāyana triple! Multiplying all three sides by any integer k produces another valid triple (${2 * st.a}, ${2 * st.b}, ${2 * st.c}).`
            : `${st.a}² + ${st.b}² ≠ ${st.c}² — not a right-angled integer triangle!`;
        },
        renderStage(st) {
          const ok = isTriple(st.a, st.b, st.c);
          return `<div class="ml-box ${ok ? 'ml-box-green' : 'ml-box-orange'}">${st.a}² (${st.a ** 2}) + ${st.b}² (${st.b ** 2}) = ${st.a ** 2 + st.b ** 2} &nbsp;|&nbsp; ${st.c}² = ${st.c ** 2}</div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[3,4,5])">(3, 4, 5)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[5,12,13])">(5, 12, 13)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[8,15,17])">(8, 15, 17)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[4,5,7])">(4, 5, 7) Test Non-Triple</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') [st.a, st.b, st.c] = val;
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-9', Ch8_9);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_9;
})(typeof window !== 'undefined' ? window : globalThis);
