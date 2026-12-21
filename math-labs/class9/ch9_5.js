/**
 * Class 9 — Part I, Chapter 5: I'm Up and Down, and Round and Round (NCERT Ganita Manjari — Circles)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function chordLength(r, d) {
    if (d >= r) return 0;
    return Math.round(2 * Math.sqrt(r * r - d * d) * 100) / 100;
  }

  function circumcircle(A, B, C) {
    const D = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
    if (Math.abs(D) < 1e-3) return null;
    const a2 = A.x * A.x + A.y * A.y, b2 = B.x * B.x + B.y * B.y, c2 = C.x * C.x + C.y * C.y;
    const ux = (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / D;
    const uy = (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / D;
    const r = Math.hypot(ux - A.x, uy - A.y);
    return { x: ux, y: uy, r };
  }

  const Ch9_5 = {
    num: 5, displayNum: 5, grade: 9, part: 1,
    title: "I'm Up and Down, and Round and Round",
    subtitle: 'Explore circle terminology & symmetries, circumcircles through 3 points, chord bisectors, 2× arc angles & cyclic quadrilaterals',
    icon: '⭕',
    chordLength, circumcircle,
    modules: [
      {
        id: '9.5.1', num: '5.1', shortTitle: 'Parts & Symmetry',
        title: '5.1 Circle Parts, Infinite Reflection & Rotational Symmetry',
        explore: 'A circle is the collection of all points equidistant (radius r) from a fixed centre O. Any diameter cuts it into two identical mirror halves, and any rotation leaves it unchanged!',
        realWorld: 'Wheels, Ferris wheels, gears, and pottery turntables depend on constant radius r and continuous rotational symmetry.',
        keyTerms: 'Centre (O), Radius (r), Diameter (2r), Chord, Arc, Sector, Reflection Axis.',
        instruction: 'Adjust radius r and rotate the diameter axis to verify mirror symmetry and equal distances.',
        initState() { return { r: 120, deg: 25, view: 'parts' }; },
        getReadout(st) {
          const rCm = Math.round((st.r / 30) * 10) / 10;
          return [
            { cls: 'blue', text: `Radius r = ${rCm} cm` },
            { cls: 'green', text: `Diameter d = ${(rCm * 2).toFixed(1)} cm` },
            { cls: 'purple', text: `Axis Angle: ${st.deg}°` }
          ];
        },
        getObservation(st) {
          return st.view === 'sector'
            ? `Sector angle ${st.deg}° captures a slice between two radii; chord divides a segment from the remaining circle.`
            : `Rotating the diameter to ${st.deg}° still folds the circle onto itself cleanly — a circle has infinitely many lines of symmetry!`;
        },
        renderSVG(st, core, H) {
          const c = { x: 340, y: 210 };
          const p1 = H.pointAt(c, st.deg, st.r), p2 = H.pointAt(c, st.deg + 180, st.r);
          const p3 = H.pointAt(c, st.deg + 70, st.r);
          let out = `<circle cx="${c.x}" cy="${c.y}" r="${st.r}" fill="var(--ml-blue)" fill-opacity="0.09" stroke="var(--ml-blue)" stroke-width="2.6" />`;
          if (st.view === 'sector') {
            out += `<path d="M ${c.x} ${c.y} L ${p1.x} ${p1.y} A ${st.r} ${st.r} 0 0 0 ${p3.x} ${p3.y} Z" fill="var(--ml-orange)" fill-opacity="0.32" stroke="var(--ml-orange)" stroke-width="2" />`;
            out += `<line x1="${p2.x}" y1="${p2.y}" x2="${p3.x}" y2="${p3.y}" stroke="var(--ml-green)" stroke-width="2.6" />`;
            if (core.showLabels) {
              out += `<text x="${(p2.x + p3.x) / 2}" y="${(p2.y + p3.y) / 2 - 10}" font-size="12" font-weight="800" fill="var(--ml-green)">Chord</text>`;
            }
          } else {
            out += `<line x1="${p2.x}" y1="${p2.y}" x2="${p1.x}" y2="${p1.y}" stroke="var(--ml-cyan)" stroke-width="2.4" stroke-dasharray="6,4" />`;
            out += `<line x1="${c.x}" y1="${c.y}" x2="${p3.x}" y2="${p3.y}" stroke="var(--ml-orange)" stroke-width="2.5" />`;
            if (core.showLabels) {
              out += `<text x="${(c.x + p3.x) / 2 + 8}" y="${(c.y + p3.y) / 2}" font-size="12" font-weight="800" fill="var(--ml-orange)">Radius r</text>`;
            }
          }
          out += H.svgPoint(c, 'O', 'var(--ml-purple)', '', core.showLabels);
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Radius r</span><span class="ml-ctrl-val">${(st.r / 30).toFixed(1)} cm</span></div>
              <input class="ml-slider" type="range" aria-label="Radius" min="60" max="165" value="${st.r}" oninput="MathLabCore.act('r',this.value)">
              <div class="ml-ctrl-label"><span>Axis / Rotation Angle</span><span class="ml-ctrl-val">${st.deg}°</span></div>
              <input class="ml-slider" type="range" aria-label="Angle" min="0" max="355" value="${st.deg}" oninput="MathLabCore.act('deg',this.value)">
              <div class="ml-btn-row">
                <button class="ml-btn ${st.view === 'parts' ? 'active' : ''}" onclick="MathLabCore.act('view','parts')">Diameter &amp; Symmetry</button>
                <button class="ml-btn ${st.view === 'sector' ? 'active' : ''}" onclick="MathLabCore.act('view','sector')">Sector &amp; Chord</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) { st[name] = name === 'view' ? val : Number(val); },
        challenge: {
          prompt: 'If a circle has radius r = 5.5 cm, what is the length (in cm) of its longest possible chord?',
          type: 'numeric',
          placeholder: 'Enter longest chord length...',
          hint: 'The longest chord of a circle is always its diameter = 2r!',
          verify(st, ans) {
            return Math.abs(Number(ans) - 11) < 0.01
              ? { ok: true, msg: 'Exact! The diameter (2 × 5.5 = 11 cm) is the longest chord.' }
              : { ok: false, msg: 'Check: diameter = 2 × radius.' };
          }
        }
      },

      {
        id: '9.5.2', num: '5.2', shortTitle: '3-Point Circle',
        title: '5.2 Circles Through 3 Points & Circumcentre Construction',
        explore: 'Infinitely many circles pass through 1 or 2 points, but ONLY ONE unique circle passes through 3 non-collinear points A, B, C — centered where perpendicular bisectors meet!',
        realWorld: 'Archaeologists reconstruct the radius and centre of a broken circular plate from just 3 edge points.',
        keyTerms: 'Non-Collinear Points, Perpendicular Bisector, Circumcentre (O), Circumcircle.',
        instruction: 'Drag vertices A, B, C to reshape the triangle and watch the perpendicular bisectors track the unique circumcentre.',
        supportsUndo: true,
        initState() { return { A: { x: 250, y: 120 }, B: { x: 220, y: 290 }, C: { x: 455, y: 270 } }; },
        getReadout(st) {
          const cc = circumcircle(st.A, st.B, st.C);
          return cc
            ? [{ cls: 'green', text: `Unique Circumcircle! r ≈ ${(cc.r / 30).toFixed(2)} cm` }, { cls: 'purple', text: `Circumcentre O(${Math.round(cc.x)}, ${Math.round(cc.y)})` }]
            : [{ cls: 'rose', text: 'Collinear Points — No Circle Possible!' }];
        },
        getObservation(st) {
          const cc = circumcircle(st.A, st.B, st.C);
          return cc
            ? `Every point on the perpendicular bisector of AB is equidistant from A and B; meeting the bisector of BC gives unique centre O with OA = OB = OC = ${(cc.r / 30).toFixed(2)} cm!`
            : 'Points A, B, C are collinear — their perpendicular bisectors are parallel and never meet!';
        },
        renderSVG(st, core, H) {
          const { A, B, C } = st;
          const cc = circumcircle(A, B, C);
          let out = `<polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="var(--ml-blue)" fill-opacity="0.1" stroke="var(--ml-sub)" stroke-width="1.6" />`;
          if (cc && cc.r < 900) {
            out += `<circle cx="${cc.x}" cy="${cc.y}" r="${cc.r}" fill="none" stroke="var(--ml-cyan)" stroke-width="2.4" />`;
            const mAB = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
            const mBC = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
            out += `<line x1="${mAB.x}" y1="${mAB.y}" x2="${cc.x}" y2="${cc.y}" stroke="var(--ml-orange)" stroke-width="1.5" stroke-dasharray="4,3" />`;
            out += `<line x1="${mBC.x}" y1="${mBC.y}" x2="${cc.x}" y2="${cc.y}" stroke="var(--ml-orange)" stroke-width="1.5" stroke-dasharray="4,3" />`;
            out += H.svgPoint({ x: cc.x, y: cc.y }, 'O', 'var(--ml-purple)', '', core.showLabels);
          }
          out += H.svgPoint(A, 'A', 'var(--ml-blue)', 'dragA', core.showLabels);
          out += H.svgPoint(B, 'B', 'var(--ml-green)', 'dragB', core.showLabels);
          out += H.svgPoint(C, 'C', 'var(--ml-orange)', 'dragC', core.showLabels);
          return out;
        },
        onDrag(st, id, pos, core, H) {
          const p = { x: H.clamp(Math.round(pos.x), 70, 610), y: H.clamp(Math.round(pos.y), 45, 375) };
          if (id === 'dragA') st.A = p;
          if (id === 'dragB') st.B = p;
          if (id === 'dragC') st.C = p;
        },
        renderControls() {
          return `<div class="ml-ctrl-group"><button class="ml-btn" onclick="MathLabCore.act('collinear')">Align A, B, C Collinearly</button></div>`;
        },
        action(st, name) {
          if (name === 'collinear') { st.A = { x: 200, y: 210 }; st.B = { x: 340, y: 210 }; st.C = { x: 480, y: 210 }; }
        },
        challenge: {
          prompt: 'How many distinct circles can pass through THREE non-collinear points?',
          type: 'numeric',
          placeholder: 'Enter number of circles...',
          hint: 'Two perpendicular bisectors of non-parallel chords intersect at most once!',
          verify(st, ans) {
            return Number(ans) === 1
              ? { ok: true, msg: 'Correct! Exactly 1 unique circle passes through 3 non-collinear points.' }
              : { ok: false, msg: 'Think: two perpendicular bisectors meet at a single circumcentre O!' };
          }
        }
      },

      {
        id: '9.5.3', num: '5.3', shortTitle: 'Chords & Bisectors',
        title: '5.3 Chords & Perpendicular Distance from Centre',
        explore: 'A perpendicular OM drawn from centre O to chord AB always bisects AB (AM = MB). Moving a chord closer to O increases its length: shorter distance → longer chord!',
        realWorld: 'Civil engineers calculate tunnel ceiling widths at height d above the circular bore centre using √(r² − d²).',
        keyTerms: 'Perpendicular Bisector of Chord, Equidistant Chords, r² = d² + (L/2)².',
        instruction: 'Adjust distance d from centre O (or radius r) to watch chord AB lengthen and verify right triangle O-M-B.',
        initState() { return { r: 5, d: 3 }; },
        getReadout(st) {
          const L = chordLength(st.r, st.d);
          return [
            { cls: 'blue', text: `r = ${st.r} cm, d = ${st.d} cm` },
            { cls: 'green', text: `Half-Chord MB = ${(L / 2).toFixed(2)} cm` },
            { cls: 'orange', text: `Full Chord AB = ${L} cm` }
          ];
        },
        getSteps(st) {
          const L = chordLength(st.r, st.d);
          const diff = Math.round((st.r * st.r - st.d * st.d) * 100) / 100;
          return [
            { title: 'Form Right Triangle OMB', formula: 'OM² + MB² = OB²', sub: `Distance d = ${st.d}, Hypotenuse r = ${st.r}`, result: '∠OMB = 90°' },
            { title: 'Solve Half-Chord MB', formula: 'MB = √(r² − d²)', sub: `√(${st.r}² − ${st.d}²) = √${diff}`, result: `${(L / 2).toFixed(2)} cm` },
            { title: 'Double for Full Bisected Chord', formula: 'AB = 2 × MB', sub: `2 × ${(L / 2).toFixed(2)}`, result: `${L} cm` }
          ];
        },
        getObservation(st) {
          const L = chordLength(st.r, st.d);
          return `In right ΔOMB, OB² − OM² = ${st.r}² − ${st.d}² = ${st.r * st.r - st.d * st.d} → MB = ${(L / 2).toFixed(2)} cm, so full chord AB = 2 × MB = ${L} cm.`;
        },
        renderSVG(st, core, H) {
          const sc = 28, cx = 340, cy = 210;
          const R = st.r * sc, D = st.d * sc;
          const half = Math.sqrt(Math.max(0, R * R - D * D));
          const ax = cx - half, bx = cx + half, my = cy + D;
          let out = `
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--ml-blue)" fill-opacity="0.08" stroke="var(--ml-blue)" stroke-width="2.6" />
            <line x1="${ax}" y1="${my}" x2="${bx}" y2="${my}" stroke="var(--ml-green)" stroke-width="3.2" />
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${my}" stroke="var(--ml-rose)" stroke-width="2.2" stroke-dasharray="4,3" />
            <line x1="${cx}" y1="${cy}" x2="${bx}" y2="${my}" stroke="var(--ml-orange)" stroke-width="2.2" />
            <rect x="${cx}" y="${my - 10}" width="10" height="10" fill="none" stroke="var(--ml-rose)" stroke-width="1.5" />
          `;
          if (core.showLabels) {
            out += `<text x="${cx + 8}" y="${(cy + my) / 2}" font-size="11.5" font-weight="800" fill="var(--ml-rose)">d=${st.d}</text>`;
            out += `<text x="${(cx + bx) / 2 + 10}" y="${(cy + my) / 2}" font-size="11.5" font-weight="800" fill="var(--ml-orange)">r=${st.r}</text>`;
            out += `<text x="${cx}" y="${my + 20}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)">AB = ${chordLength(st.r, st.d)} cm</text>`;
          }
          out += H.svgPoint({ x: cx, y: cy }, 'O', 'var(--ml-purple)', '', core.showLabels);
          out += H.svgPoint({ x: cx, y: my }, 'M', 'var(--ml-rose)', '', core.showLabels, { dx: -16, dy: 18 });
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Radius r</span><span class="ml-ctrl-val">${st.r} cm</span></div>
              <input class="ml-slider" type="range" aria-label="Radius" min="3" max="6" step="0.5" value="${st.r}" oninput="MathLabCore.act('r',this.value)">
              <div class="ml-ctrl-label"><span>Distance d from Centre</span><span class="ml-ctrl-val">${st.d} cm</span></div>
              <input class="ml-slider" type="range" aria-label="Distance d" min="0" max="${st.r - 0.5}" step="0.5" value="${st.d}" oninput="MathLabCore.act('d',this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          st[name] = Number(val);
          if (st.d >= st.r) st.d = Math.max(0, st.r - 0.5);
        },
        challenge: {
          prompt: 'Set radius r = 5 cm and adjust distance d so the full chord length AB equals exactly 8 cm!',
          type: 'state',
          hint: 'Half-chord MB = 4 cm with hypotenuse r = 5 cm forms a 3-4-5 right triangle → d = 3 cm!',
          verify(st) {
            return (st.r === 5 && chordLength(st.r, st.d) === 8)
              ? { ok: true, msg: 'Exact! At r = 5 cm and d = 3 cm, half-chord = 4 cm and AB = 8 cm.' }
              : { ok: false, msg: `Currently r = ${st.r} cm, AB = ${chordLength(st.r, st.d)} cm.` };
          }
        }
      },

      {
        id: '9.5.4', num: '5.4', shortTitle: 'Arc Angles & Cyclic',
        title: '5.4 Central vs Inscribed Angle (2×) & Cyclic Quadrilaterals',
        explore: 'The angle subtended by an arc at the centre O is DOUBLE the angle subtended at any point P on the circle! When arc = semicircle (180°), ∠APB = 90° always. Opposite angles of a cyclic quadrilateral sum to 180°.',
        realWorld: 'Theater seating curves and navigational horizontal sextant angles rely on equal inscribed angles in the same segment.',
        keyTerms: 'Central Angle (∠AOB = 2θ), Inscribed Angle (∠APB = θ), Semicircle 90°, Cyclic Quad (180°).',
        instruction: 'Move points A, B, or P around the circle (or toggle Cyclic Quad mode) and observe invariant angle ratios.',
        initState() { return { aDeg: 210, bDeg: 330, pDeg: 95, qDeg: 270, cyclic: false }; },
        getReadout(st) {
          const arcSpan = ((st.bDeg - st.aDeg + 360) % 360) || 360;
          const cen = arcSpan <= 180 ? arcSpan : 360 - arcSpan;
          const ins = Math.round((cen / 2) * 10) / 10;
          return st.cyclic
            ? [{ cls: 'blue', text: `∠P = ${ins}°` }, { cls: 'orange', text: `Opposite ∠Q = ${180 - ins}°` }, { cls: 'green', text: `∠P + ∠Q = 180°` }]
            : [{ cls: 'orange', text: `Centre ∠AOB = ${cen}°` }, { cls: 'blue', text: `Circle ∠APB = ${ins}°` }, { cls: 'green', text: `Ratio = 2 : 1` }];
        },
        getSteps(st) {
          const arcSpan = ((st.bDeg - st.aDeg + 360) % 360);
          const central = arcSpan > 180 ? 360 - arcSpan : arcSpan;
          const inscribed = Math.round((central / 2) * 10) / 10;
          return [
            { title: '1. Measure Central Angle Subtended by Chord AB', formula: `∠AOB = ${Math.round(central)}°`, sub: 'Central angle has vertex right at circle centre O.', result: `∠AOB = ${Math.round(central)}°` },
            { title: '2. Apply Inscribed Angle Theorem (Ratio 2 : 1)', formula: `∠APB = ½ × ∠AOB = ½ × ${Math.round(central)}° = ${inscribed}°`, sub: st.cyclic ? 'Opposite corners of a cyclic quadrilateral sum to 180° because their subtended arcs form full 360°!' : 'Any point P along the major arc measures HALF the central angle!', result: `∠APB = ${inscribed}°` }
          ];
        },
        getObservation(st) {
          const arcSpan = ((st.bDeg - st.aDeg + 360) % 360) || 360;
          const cen = arcSpan <= 180 ? arcSpan : 360 - arcSpan;
          const ins = Math.round((cen / 2) * 10) / 10;
          return st.cyclic
            ? `All 4 vertices A, P, B, Q lie on the circle! Opposite angles ∠P (${ins}°) + ∠Q (${180 - ins}°) = 180° always.`
            : `Move P along the major arc — ∠APB stays locked at ${ins}° = ½ × ∠AOB (${cen}°)!`;
        },
        renderSVG(st, core, H) {
          const c = { x: 340, y: 210 }, R = 140;
          const A = H.pointAt(c, st.aDeg, R), B = H.pointAt(c, st.bDeg, R), P = H.pointAt(c, st.pDeg, R);
          let out = `<circle cx="${c.x}" cy="${c.y}" r="${R}" fill="var(--ml-blue)" fill-opacity="0.06" stroke="var(--ml-blue)" stroke-width="2.4" />`;
          if (!st.cyclic) {
            out += `<line x1="${c.x}" y1="${c.y}" x2="${A.x}" y2="${A.y}" stroke="var(--ml-orange)" stroke-width="2.4" />`;
            out += `<line x1="${c.x}" y1="${c.y}" x2="${B.x}" y2="${B.y}" stroke="var(--ml-orange)" stroke-width="2.4" />`;
            out += `<line x1="${P.x}" y1="${P.y}" x2="${A.x}" y2="${A.y}" stroke="var(--ml-cyan)" stroke-width="2.4" />`;
            out += `<line x1="${P.x}" y1="${P.y}" x2="${B.x}" y2="${B.y}" stroke="var(--ml-cyan)" stroke-width="2.4" />`;
            out += H.svgPoint(c, 'O', 'var(--ml-purple)', '', core.showLabels);
          } else {
            const Q = H.pointAt(c, st.qDeg, R);
            out += `<polygon points="${A.x},${A.y} ${P.x},${P.y} ${B.x},${B.y} ${Q.x},${Q.y}" fill="var(--ml-purple)" fill-opacity="0.16" stroke="var(--ml-cyan)" stroke-width="2.4" />`;
            out += H.svgPoint(Q, 'Q', 'var(--ml-orange)', '', core.showLabels);
          }
          out += H.svgPoint(A, 'A', 'var(--ml-blue)', '', core.showLabels);
          out += H.svgPoint(B, 'B', 'var(--ml-blue)', '', core.showLabels);
          out += H.svgPoint(P, 'P', 'var(--ml-green)', '', core.showLabels);
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Move P along Circle</span><span class="ml-ctrl-val">${st.pDeg}°</span></div>
              <input class="ml-slider" type="range" aria-label="Point P angle" min="30" max="155" value="${st.pDeg}" oninput="MathLabCore.act('pDeg',this.value)">
              <div class="ml-ctrl-label"><span>Arc Spread (B)</span><span class="ml-ctrl-val">${st.bDeg}°</span></div>
              <input class="ml-slider" type="range" aria-label="Arc B angle" min="250" max="390" value="${st.bDeg}" oninput="MathLabCore.act('bDeg',this.value)">
              <div class="ml-btn-row">
                <button class="ml-btn ${!st.cyclic ? 'active' : ''}" onclick="MathLabCore.act('cyclic',false)">2× Angle Theorem</button>
                <button class="ml-btn ${st.cyclic ? 'active' : ''}" onclick="MathLabCore.act('cyclic',true)">Cyclic Quad (180°)</button>
              </div>
              <button class="ml-btn" onclick="MathLabCore.act('semi')">Set Diameter AB (180° → 90°)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'semi') { st.aDeg = 180; st.bDeg = 360; st.cyclic = false; }
          else if (name === 'cyclic') st.cyclic = !!val;
          else st[name] = Number(val);
        },
        challenge: {
          prompt: 'Set the arc endpoints so the central angle ∠AOB = 180° (diameter) and verify the inscribed angle ∠APB = 90°!',
          type: 'state',
          hint: 'Click Set Diameter AB or set B − A = 180°.',
          verify(st) {
            const span = Math.abs(((st.bDeg - st.aDeg + 360) % 360));
            return (span === 180 && !st.cyclic)
              ? { ok: true, msg: 'Exact! Angle in a semicircle is always a right angle (90°).' }
              : { ok: false, msg: 'Make arc AB a semicircle (180°) in 2× Angle Theorem mode!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-5', Ch9_5);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_5;
})(typeof window !== 'undefined' ? window : globalThis);
