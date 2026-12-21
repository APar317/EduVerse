/**
 * Class 10 — Part II, Chapter 10: Circles (CBSE/NCERT)
 * 4 Interactive Labs: Tangent 90° Construction, Equal External Tangents PA=PB, Radius-Distance Explorer, Circle Proof Tutor
 */
(function (global) {
  'use strict';

  const Ch10_10 = {
    num: 10, displayNum: 10, grade: 10, part: 2,
    title: 'Circles',
    subtitle: 'Tangent Perpendicularity OP ⊥ XY (90°), Equal External Tangents PA = PB, Right-Triangle Lengths & Theorem 10.1/10.2 Proofs',
    icon: '⭕',
    modules: [
      {
        id: '10.10.1', num: '10.1', shortTitle: 'Tangent 90° Lab',
        title: '10.1 Tangent Construction Laboratory (Radius OP ⊥ Tangent at 90°)',
        explore: 'Drag contact point P anywhere around the circle! Notice the tangent line stays strictly perpendicular (90°) to radius OP — any secant tilting slightly cuts the circle TWICE instead of once!',
        keyTerms: 'Tangent (1 Point of Contact), Secant (2 Intersections), OP ⊥ Tangent.',
        instruction: 'Rotate point P around the circle or toggle Tangent vs Secant comparison.',
        formulas: [
          { eq: '∠OPQ = 90°  (Radius OP ⊥ Tangent XY at contact point P)', vars: 'O = centre, P = point of contact', condition: 'Only 1 tangent passes through a point ON the circle; 2 pass through an exterior point', example: 'Radius OP = 5 cm, OQ = 12 cm ⇒ PQ = √(144 − 25) = √119 cm' }
        ],
        initState() { return { deg: 40, secantMode: false }; },
        getReadout(st) { return [{ cls: 'blue', text: `Contact Angle = ${st.deg}°` }, { cls: st.secantMode ? 'orange' : 'green', text: st.secantMode ? 'Secant Line: Cuts Circle at 2 Points' : 'Exact Tangent: OP ⊥ XY (90°, 1 Point ✓)' }]; },
        getSteps(st) {
          return [
            { title: '1. Draw Radius OP to Point of Contact', formula: `∠from horizontal = ${st.deg}°,   OP = radius r`, sub: 'Point P lies directly on circumference.', result: `At ${st.deg}°` },
            { title: '2. Construct Perpendicular Line XY at P', formula: st.secantMode ? 'Line tilted off 90° dips INSIDE circle → 2 crossings (Secant)!' : '∠OPX = ∠OPY = 90° ⇒ Every other point Q ≠ P lies strictly OUTSIDE circle (OQ > OP)!', sub: 'Shortest distance from centre O to line XY equals radius r cleanly.', result: st.secantMode ? 'Secant (2 pts)' : 'Tangent (90°) ✓' }
          ];
        },
        getObservation(st) { return 'Because perpendicular OP is the shortest distance from O to the tangent, every other point Q along the line obeys OQ > OP (strictly exterior)!'; },
        renderSVG(st) {
          const cx = 340, cy = 210, R = 105;
          const rad = (st.deg * Math.PI) / 180;
          const px = cx + R * Math.cos(rad), py = cy - R * Math.sin(rad);
          const tx = -Math.sin(rad), ty = -Math.cos(rad);
          const tilt = st.secantMode ? 0.45 : 0;
          const ax = px - 145 * Math.cos(rad + Math.PI / 2 + tilt), ay = py + 145 * Math.sin(rad + Math.PI / 2 + tilt);
          const bx = px + 145 * Math.cos(rad + Math.PI / 2 + tilt), by = py - 145 * Math.sin(rad + Math.PI / 2 + tilt);
          return `
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
            <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="var(--ml-orange)" stroke-width="2.5" />
            <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${st.secantMode ? 'var(--ml-rose)' : 'var(--ml-green)'}" stroke-width="3" />
            <circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--ml-ink)" />
            <circle cx="${px}" cy="${py}" r="6" fill="var(--ml-orange)" />
            <text x="${cx - 14}" y="${cy + 4}" font-size="13" font-weight="800" fill="var(--ml-ink)">O</text>
            <text x="${px + 12}" y="${py - 10}" font-size="13" font-weight="800" fill="var(--ml-orange)">P (90°)</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>Move P Around Circle</span><span class="ml-ctrl-val">${st.deg}°</span></div>
            <input class="ml-slider" type="range" min="0" max="350" step="10" value="${st.deg}" oninput="MathLabCore.act('deg',this.value)">
            <button class="ml-btn ${st.secantMode ? 'active' : ''}" onclick="MathLabCore.act('secantMode',${!st.secantMode})">${st.secantMode ? 'Switch Back to 90° Tangent' : 'Compare With Tilted Secant'}</button>
          </div>`;
        },
        action(st, n, v) { st[n] = (n === 'secantMode') ? !!v : Number(v); },
        challenge: {
          prompt: 'A tangent PQ at point P of a circle of radius 5 cm meets a line through centre O at point Q so OQ = 13 cm. Find length PQ (cm).',
          type: 'numeric',
          hint: '∠OPQ = 90° makes OQ the hypotenuse: PQ = √(13² − 5²).',
          verify(st, ans) {
            return Number(ans) === 12
              ? { ok: true, msg: 'Exact! PQ = √(169 − 25) = √144 = 12 cm!' }
              : { ok: false, msg: 'Be careful: OQ is hypotenuse (opposite 90° at P!), so PQ = √(13² − 5²) = 12 cm.' };
          }
        }
      },

      {
        id: '10.10.2', num: '10.2', shortTitle: 'External Tangents PA = PB',
        title: '10.2 Tangents From an External Point: Equal Lengths (PA = PB)',
        explore: 'Move exterior point P closer or further! From any point OUTSIDE a circle, two tangents PA and PB can be drawn — ALWAYS equal in length (PA = PB = √(OP² − r²))!',
        keyTerms: 'External Point P, Congruent Triangles ΔOAP ≅ ΔOBP (RHS), Equal Tangents PA = PB.',
        instruction: 'Adjust distance OP and circle radius r to verify PA = PB live.',
        formulas: [
          { eq: 'PA = PB = √(OP² − r²)', vars: 'OP = distance centre-to-point (> r); r = radius', condition: 'Also OP bisects both ∠APB and ∠AOB symmetrically!', example: 'r = 5 cm, OP = 13 cm ⇒ PA = PB = √(169 − 25) = 12 cm' }
        ],
        initState() { return { r: 5, op: 13 }; },
        getReadout(st) {
          const t = Math.sqrt(Math.max(0, st.op * st.op - st.r * st.r));
          return [{ cls: 'blue', text: `r = ${st.r} cm, OP = ${st.op} cm` }, { cls: 'green', text: `PA = PB = ${Number.isInteger(t) ? t : t.toFixed(2)} cm ✓` }];
        },
        getSteps(st) {
          const diff = st.op * st.op - st.r * st.r, t = Math.sqrt(diff);
          return [
            { title: '1. Form Congruent Right Triangles ΔOAP & ΔOBP', formula: 'OA = OB = r,   OP common,   ∠A = ∠B = 90° ⇒ ΔOAP ≅ ΔOBP (RHS)', sub: 'Symmetric congruence guarantees PA = PB cleanly.', result: 'ΔOAP ≅ ΔOBP' },
            { title: '2. Compute Exact Tangent Segment Length', formula: `PA = PB = √(${st.op}² − ${st.r}²) = √${diff} = ${Number.isInteger(t) ? t : t.toFixed(2)} cm`, sub: 'Hypotenuse is OP (distance from centre to P).', result: `${Number.isInteger(t) ? t : t.toFixed(2)} cm` }
          ];
        },
        getObservation(st) { return 'Quadrilateral OAPB always has opposite angles ∠A + ∠B = 180°, so ∠APB + ∠AOB = 180° (cyclic)!'; },
        renderSVG(st) {
          const cx = 230, cy = 210, R = st.r * 13, PX = cx + st.op * 18;
          const d = PX - cx;
          const cosA = Math.min(0.95, R / d);
          const ax = cx + R * cosA, ay = cy - R * Math.sqrt(1 - cosA * cosA);
          const bx = cx + R * cosA, by = cy + R * Math.sqrt(1 - cosA * cosA);
          return `
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
            <line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" stroke="var(--ml-orange)" stroke-width="2" />
            <line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" stroke="var(--ml-orange)" stroke-width="2" />
            <line x1="${PX}" y1="${cy}" x2="${ax}" y2="${ay}" stroke="var(--ml-green)" stroke-width="3" />
            <line x1="${PX}" y1="${cy}" x2="${bx}" y2="${by}" stroke="var(--ml-green)" stroke-width="3" />
            <line x1="${cx}" y1="${cy}" x2="${PX}" y2="${cy}" stroke="var(--ml-sub)" stroke-dasharray="4 3" stroke-width="1.5" />
            <circle cx="${PX}" cy="${cy}" r="5.5" fill="var(--ml-purple)" />
            <text x="${PX + 10}" y="${cy + 5}" font-size="13" font-weight="800" fill="var(--ml-purple)">P</text>
            <text x="${ax}" y="${ay - 10}" font-size="12" font-weight="800" fill="var(--ml-orange)">A</text>
            <text x="${bx}" y="${by + 16}" font-size="12" font-weight="800" fill="var(--ml-orange)">B</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>Radius r (cm)</span><span class="ml-ctrl-val">${st.r}</span></div>
            <input class="ml-slider" type="range" min="3" max="8" value="${st.r}" oninput="MathLabCore.act('r',this.value)">
            <div class="ml-ctrl-label"><span>Distance OP (cm)</span><span class="ml-ctrl-val">${st.op}</span></div>
            <input class="ml-slider" type="range" min="${st.r + 2}" max="18" value="${Math.max(st.op, st.r + 2)}" oninput="MathLabCore.act('op',this.value)">
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); if (st.op <= st.r) st.op = st.r + 1; },
        challenge: {
          prompt: 'If tangents PA and PB from P to circle O satisfy ∠AOB = 110°, what is ∠APB (degrees)?',
          type: 'numeric',
          hint: '∠OAP = ∠OBP = 90°, so ∠APB = 180° − ∠AOB.',
          verify(st, ans) {
            return Number(ans) === 70
              ? { ok: true, msg: 'Exact! ∠APB = 180° − 110° = 70°!' }
              : { ok: false, msg: 'In quadrilateral OAPB, ∠A + ∠B = 90° + 90° = 180°, forcing ∠APB + ∠AOB = 180° ⇒ 70°.' };
          }
        }
      },

      {
        id: '10.10.3', num: '10.3', shortTitle: 'Concentric & Incircle',
        title: '10.3 Tangent Applications (Concentric Chords & Circumscribed Quadrilaterals)',
        explore: 'Apply PA = PB + OP ⊥ chord simultaneously to concentric circles (chord tangent to inner circle is bisected!) and quadrilateral ABCD circumscribing a circle (AB + CD = AD + BC)!',
        keyTerms: 'Circumscribed Sum Property (AB + CD = AD + BC), Concentric Chord Bisector.',
        instruction: 'Choose between Concentric Circles Chord and Circumscribed Quadrilateral Explorer.',
        formulas: [
          { eq: 'Concentric Chord AB = 2√(R² − r²)   |   Circumscribed Quad: AB + CD = AD + BC', vars: 'R = outer radius, r = inner radius', condition: 'Double half-chord AP = √(R² − r²) to get full chord AB!', example: 'R = 5, r = 3 ⇒ AP = 4 cm ⇒ Chord AB = 8 cm' }
        ],
        initState() { return { sc: 'conc' }; },
        getReadout(st) { return [{ cls: 'blue', text: st.sc === 'conc' ? 'Concentric Chord Bisector' : 'Circumscribed Quad: AB + CD = AD + BC' }]; },
        getSteps(st) {
          return st.sc === 'conc'
            ? [
                { title: '1. Inner Tangent Turns Perpendicular to Chord AB', formula: 'OP = inner radius r = 3 cm, OA = outer radius R = 5 cm, ∠OPA = 90°', sub: 'Perpendicular from centre bisects outer chord AB.', result: 'AP = PB' },
                { title: '2. Compute & Double Half-Chord', formula: 'AP = √(5² − 3²) = 4 cm  ⇒  Full Chord AB = 2 × 4 = 8 cm', sub: 'Never forget to multiply half-chord AP by 2!', result: 'AB = 8 cm' }
              ]
            : [
                { title: '1. Apply Equal Tangents at All 4 Corners', formula: 'AP=AS, BP=BQ, CR=CQ, DR=DS', sub: 'Add all 4 equations directly.', result: '4 Tangent Pairs' },
                { title: '2. Combine Opposite Side Sums', formula: '(AP+PB) + (CR+RD) = (AS+SD) + (BQ+QC)  ⇒  AB + CD = AD + BC', sub: 'Proves opposite sides of ANY circumscribed quadrilateral sum identically!', result: 'AB+CD = AD+BC ✓' }
              ];
        },
        getObservation(st) { return this.getSteps(st)[1].formula; },
        renderStage(st) { const s = this.getSteps(st); return `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">${s[0].title}</strong><div>${s[0].formula}</div><div style="margin-top:6px;color:var(--ml-green);font-weight:800;">${s[1].formula}</div></div>`; },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.sc === 'conc' ? 'active' : ''}" onclick="MathLabCore.act('sc','conc')">Concentric Circles (r=3, R=5)</button>
            <button class="ml-btn ${st.sc === 'quad' ? 'active' : ''}" onclick="MathLabCore.act('sc','quad')">Circumscribed Quad ABCD</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'A quadrilateral ABCD circumscribes a circle. If AB = 6 cm, BC = 7 cm, CD = 4 cm, find AD (cm).',
          type: 'numeric',
          hint: 'AB + CD = AD + BC ⇒ 6 + 4 = AD + 7.',
          verify(st, ans) {
            return Number(ans) === 3
              ? { ok: true, msg: 'Exact! 6 + 4 = AD + 7 ⇒ AD = 3 cm!' }
              : { ok: false, msg: 'Use opposite sides sum AB + CD = AD + BC ⇒ 10 = AD + 7 ⇒ 3 cm.' };
          }
        }
      },

      {
        id: '10.10.4', num: '10.4', shortTitle: 'Circle Proof Tutor',
        title: '10.4 Circle Theorem Proof Tutor (Theorem 10.1 & Theorem 10.2)',
        explore: 'Step through NCERT Theorem 10.1 (OP ⊥ XY via triangle inequality/shortest distance) and Theorem 10.2 (PA = PB via RHS congruence)!',
        keyTerms: 'Theorem 10.1 Proof, Theorem 10.2 Proof (RHS Congruence).',
        instruction: 'Switch between Theorem 10.1 and Theorem 10.2 and reveal each logical justification.',
        formulas: [
          { eq: 'Theorem 10.1: OP ⊥ XY (shortest distance)   |   Theorem 10.2: ΔOAP ≅ ΔOBP (RHS) ⇒ PA = PB', vars: 'OP = hypotenuse shared by both right triangles', condition: 'Shortest segment from centre O to any line is ALWAYS perpendicular!', example: 'Any point Q ≠ P on tangent XY satisfies OQ > OP = r.' }
        ],
        initState() { return { th: '10.2' }; },
        getReadout(st) { return [{ cls: 'blue', text: st.th === '10.1' ? 'Theorem 10.1: Tangent ⊥ Radius' : 'Theorem 10.2: PA = PB from External Point' }]; },
        getSteps(st) { return [{ title: 'Formal Deduction Sequence', formula: this.getReadout(st)[0].text, sub: 'Inspect Given → To Prove → Logical Justification steps in the canvas.', result: 'Proof Active' }]; },
        getObservation() { return 'Congruent right triangles (RHS) anchor Theorem 10.2 cleanly.'; },
        renderStage(st, core, H) {
          if (!global.Class10Engine) return '';
          return global.Class10Engine.renderProofWidget('10.10.4_' + st.th, st.th === '10.1' ? {
            title: 'Theorem 10.1 — Radius ⊥ Tangent at Contact Point',
            given: 'Circle with centre O and tangent XY touching at P',
            toProve: 'OP ⊥ XY',
            construction: 'Pick any arbitrary point Q ≠ P on line XY; join OQ.',
            steps: [
              { stmt: 'Q must lie strictly OUTSIDE the circle (otherwise XY would cut circle twice as a secant).', reason: 'A tangent meets the circle at only ONE point P.' },
              { stmt: 'Therefore OQ > radius OP for EVERY Q ≠ P on XY.', reason: 'Exterior points sit strictly further from centre than radius r.' },
              { stmt: 'Hence OP is the shortest distance from O to line XY ⇒ OP ⊥ XY.', reason: 'The shortest segment from a point to a line is perpendicular to that line.' }
            ],
            check: {
              prompt: 'Why can Q (≠ P) on tangent XY never lie ON or INSIDE the circle?',
              options: ['Because XY meets the circle ONLY at P (1 contact point)', 'Because OQ must equal 2r'],
              correct: 0,
              okMsg: 'Exact! Inside Q would force XY to enter & exit the circle (2 intersections = secant)!',
              badMsg: 'A tangent touches only at P, so every Q ≠ P lies strictly outside the circle (OQ > OP).'
            }
          } : {
            title: 'Theorem 10.2 — Equal Tangents From External Point',
            given: 'External point P with two tangents PA and PB to circle (O, r)',
            toProve: 'PA = PB',
            construction: 'Join OA, OB, and OP.',
            steps: [
              { stmt: '∠OAP = ∠OBP = 90°', reason: 'Radius is perpendicular to tangent at point of contact (Theorem 10.1).' },
              { stmt: 'OA = OB = r (radii) & OP = OP (common hypotenuse)', reason: 'Radii of the same circle are equal.' },
              { stmt: 'ΔOAP ≅ ΔOBP (RHS Congruence) ⇒ PA = PB (CPCT)', reason: 'Right-angle, Hypotenuse, Side forces congruent triangles.' }
            ],
            check: {
              prompt: 'Which congruence criterion proves ΔOAP ≅ ΔOBP?',
              options: ['RHS (90°, common hypotenuse OP, radii OA=OB)', 'AAA'],
              correct: 0,
              okMsg: 'Exact! Right-angle (90°) + Hypotenuse OP + Side OA = OB gives RHS congruence!',
              badMsg: 'AAA proves similarity, NOT equal length! Right angle + hypotenuse OP + radii OA=OB gives RHS.'
            }
          }, H);
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.th === '10.1' ? 'active' : ''}" onclick="MathLabCore.act('th','10.1')">Theorem 10.1 (OP ⊥ XY)</button>
            <button class="ml-btn ${st.th === '10.2' ? 'active' : ''}" onclick="MathLabCore.act('th','10.2')">Theorem 10.2 (PA = PB)</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'From a point Q, length of tangent to a circle is 24 cm and distance from Q to centre is 25 cm. Find radius of the circle (cm).',
          type: 'numeric',
          hint: 'r = √(25² − 24²).',
          verify(st, ans) {
            return Number(ans) === 7
              ? { ok: true, msg: 'Exact! √(625 − 576) = √49 = 7 cm!' }
              : { ok: false, msg: 'Compute √(25² − 24²) = √49 = 7 cm!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-10', Ch10_10);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_10;
})(typeof window !== 'undefined' ? window : globalThis);
