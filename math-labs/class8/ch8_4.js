/**
 * Class 8 — Part I, Chapter 4: Quadrilaterals (NCERT Ganita Prakash)
 * 4 Interactive Geometry Labs — 360° Angle Sum, Rectangle/Square Diagonals, Parallelogram/Rhombus & Kite/Trapezium
 */
(function (global) {
  'use strict';

  function quadAngles(pts) {
    const ang = (p, prev, next) => {
      const a1 = Math.atan2(prev.y - p.y, prev.x - p.x);
      const a2 = Math.atan2(next.y - p.y, next.x - p.x);
      let d = ((a2 - a1) * 180) / Math.PI;
      while (d < 0) d += 360;
      return d > 180 ? 360 - d : d;
    };
    const [A, B, C, D] = pts;
    const raw = [ang(A, D, B), ang(B, A, C), ang(C, B, D), ang(D, C, A)].map(v => Math.round(v));
    // Ensure clean 360 display sum
    const diff = 360 - (raw[0] + raw[1] + raw[2] + raw[3]);
    raw[3] += diff;
    return raw;
  }

  const Ch8_4 = {
    num: 4, displayNum: 4, grade: 8, part: 1,
    title: 'Quadrilaterals',
    subtitle: 'Investigate 360° angle sum, equal & perpendicular diagonals, parallelograms, rhombuses, kites & trapeziums',
    icon: '🔷',
    quadAngles,
    modules: [
      {
        id: '8.4.1', num: '4.1', shortTitle: '360° Angle Sum',
        title: '4.1 Angles in a Quadrilateral Always Sum to 360°',
        explore: 'Any convex quadrilateral splits into two triangles along a diagonal — so its four interior angles ALWAYS sum to 2 × 180° = 360°!',
        keyTerms: 'Diagonal Split, Interior Angle Sum = 360°.',
        instruction: 'Drag vertex C anywhere across the canvas while diagonal AC shows both 180° triangles summing to 360°.',
        initState() {
          return { pts: [{ x: 185, y: 120 }, { x: 470, y: 110 }, { x: 515, y: 285 }, { x: 165, y: 295 }] };
        },
        getReadout(st) {
          const ag = quadAngles(st.pts);
          return [
            { cls: 'blue', text: `∠A=${ag[0]}°, ∠B=${ag[1]}°, ∠C=${ag[2]}°, ∠D=${ag[3]}°` },
            { cls: 'green', text: `Sum = ${ag.reduce((a, b) => a + b, 0)}°` }
          ];
        },
        getObservation(st) {
          const ag = quadAngles(st.pts);
          return `Diagonal AC cuts ABCD into ΔABC (180°) + ΔADC (180°). Thus ${ag.join('° + ')}° = 360° always!`;
        },
        renderSVG(st, core, H) {
          const pts = st.pts, ag = quadAngles(pts);
          const lbls = ['A', 'B', 'C', 'D'];
          return `
            <polygon points="${pts.map(p => `${p.x},${p.y}`).join(' ')}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            <line x1="${pts[0].x}" y1="${pts[0].y}" x2="${pts[2].x}" y2="${pts[2].y}" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="5,4" />
            ${pts.map((p, i) => H.svgPoint(p, `${lbls[i]} (${ag[i]}°)`, i === 2 ? 'var(--ml-orange)' : 'var(--ml-blue)', i === 2 ? 'dragC' : '', core.showLabels)).join('')}
          `;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'dragC') {
            st.pts[2].x = H.clamp(Math.round(pos.x), 330, 610);
            st.pts[2].y = H.clamp(Math.round(pos.y), 190, 360);
          }
        },
        renderControls() {
          return `<div class="ml-box ml-box-blue">Drag orange vertex <strong>C</strong> freely to test different quadrilaterals!</div>`;
        }
      },

      {
        id: '8.4.2', num: '4.2', shortTitle: 'Parallelogram & Rhombus',
        title: '4.2 Parallelograms & Rhombuses: Sides, Angles & Diagonal Intersection',
        explore: 'Shear a rectangle smoothly into a parallelogram (preserving parallel opposite sides & bisecting diagonals) or inspect a rhombus (4 equal sides + 90° bisecting diagonals)!',
        keyTerms: 'Parallelogram, Rhombus, Diagonal Bisection, 90° Diagonals.',
        instruction: 'Adjust horizontal shear to compare a Rectangle vs Parallelogram, or switch to Rhombus mode to verify perpendicular diagonals.',
        initState() { return { mode: 'para', shear: 60, h: 140, w: 220 }; },
        getReadout(st, H) {
          if (st.mode === 'rhombus') {
            return [
              { cls: 'purple', text: 'All 4 Sides Equal (AB = BC = CD = DA)' },
              { cls: 'green', text: 'Diagonals Bisect at Exact 90°' }
            ];
          }
          const d1 = Math.round(Math.hypot(st.w + st.shear, st.h) / 4) / 10;
          const d2 = Math.round(Math.hypot(st.w - st.shear, st.h) / 4) / 10;
          return [
            { cls: 'blue', text: st.shear === 0 ? 'Rectangle (All 90° • Equal Diagonals!)' : 'Parallelogram (Opposite Angles Equal)' },
            { cls: 'orange', text: `Diagonals: ${d1} cm vs ${d2} cm` }
          ];
        },
        getObservation(st) {
          if (st.mode === 'rhombus') return 'In a Rhombus, joining two congruent isosceles triangles guarantees diagonals bisect EACH OTHER at right angles (90°)!';
          return st.shear === 0
            ? 'At 0 shear, opposite sides are perpendicular (90°) and BOTH diagonals are equal!'
            : 'Shearing tilts the sides so one diagonal lengthens and the other shortens, while opposite angles stay equal and diagonals still bisect at the midpoint!';
        },
        renderSVG(st) {
          if (st.mode === 'rhombus') {
            const cx = 340, cy = 210, dx = 140, dy = 85;
            return `
              <polygon points="${cx},${cy - dy} ${cx + dx},${cy} ${cx},${cy + dy} ${cx - dx},${cy}" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="3" />
              <line x1="${cx - dx}" y1="${cy}" x2="${cx + dx}" y2="${cy}" stroke="var(--ml-orange)" stroke-width="2" />
              <line x1="${cx}" y1="${cy - dy}" x2="${cx}" y2="${cy + dy}" stroke="var(--ml-blue)" stroke-width="2" />
              <rect x="${cx}" y="${cy - 12}" width="12" height="12" fill="none" stroke="var(--ml-green)" stroke-width="2" />
              <text x="${cx + 18}" y="${cy - 16}" font-size="12" font-weight="800" fill="var(--ml-green)">90° Bisection</text>
            `;
          }
          const x0 = 210 - st.shear / 2, y0 = 140;
          const A = { x: x0 + st.shear, y: y0 }, B = { x: A.x + st.w, y: y0 };
          const C = { x: x0 + st.w, y: y0 + st.h }, D = { x: x0, y: y0 + st.h };
          return `
            <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            <line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="var(--ml-orange)" stroke-width="2" stroke-dasharray="5,3" />
            <line x1="${B.x}" y1="${B.y}" x2="${D.x}" y2="${D.y}" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="5,3" />
            <circle cx="${(A.x + C.x) / 2}" cy="${(A.y + C.y) / 2}" r="5.5" fill="var(--ml-green)" />
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.mode === 'para' ? 'active' : ''}" onclick="MathLabCore.act('mode','para')">Parallelogram / Rectangle</button>
              <button class="ml-btn ${st.mode === 'rhombus' ? 'active' : ''}" onclick="MathLabCore.act('mode','rhombus')">Rhombus (90° Diagonals)</button>
              ${st.mode === 'para' ? `<label style="font-size:0.75rem;margin-top:6px;">Shear = ${st.shear} px<input type="range" min="-90" max="90" value="${st.shear}" oninput="MathLabCore.act('shear',this.value)"></label>` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          else st[name] = Number(val);
        }
      },

      {
        id: '8.4.3', num: '4.3', shortTitle: 'Kite & Trapezium',
        title: '4.3 Kite Symmetry & Trapezium Parallel Sides',
        explore: 'Compare a Kite (two pairs of equal ADJACENT sides, one symmetry diagonal bisecting the other at 90°) with a Trapezium (exactly one pair of parallel opposite sides).',
        keyTerms: 'Kite, Line of Symmetry, Trapezium (Parallel Bases, Co-Interior 180°).',
        instruction: 'Switch between Kite and Trapezium and adjust vertex proportions cleanly.',
        initState() { return { shape: 'kite', topH: 75, botH: 145 }; },
        getReadout(st) {
          return st.shape === 'kite'
            ? [{ cls: 'orange', text: 'Kite: Adjacent Sides Equal & Diagonals ⊥ (Only 1 Bisected)' }]
            : [{ cls: 'blue', text: 'Trapezium: Top ∥ Bottom & Side Co-Interior Angles = 180°' }];
        },
        getObservation(st) {
          return st.shape === 'kite'
            ? 'In a Kite, main vertical diagonal bisects the cross-diagonal at 90°, though the two halves of the vertical axis differ unless Top = Bottom (turning it into a Rhombus!).'
            : 'Parallel top and bottom edges force ∠A + ∠D = 180° and ∠B + ∠C = 180°!';
        },
        renderSVG(st) {
          const cx = 340, cy = 175;
          if (st.shape === 'kite') {
            return `
              <polygon points="${cx},${cy - st.topH} ${cx + 100},${cy} ${cx},${cy + st.botH} ${cx - 100},${cy}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="3" />
              <line x1="${cx}" y1="${cy - st.topH}" x2="${cx}" y2="${cy + st.botH}" stroke="var(--ml-blue)" stroke-width="2" stroke-dasharray="5,4" />
              <line x1="${cx - 100}" y1="${cy}" x2="${cx + 100}" y2="${cy}" stroke="var(--ml-purple)" stroke-width="2" />
              <rect x="${cx}" y="${cy - 10}" width="10" height="10" fill="none" stroke="var(--ml-green)" stroke-width="1.6" />
            `;
          }
          return `
            <polygon points="240,120 440,120 530,295 160,295" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            <text x="340" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-cyan)">Base 1 (∥ Base 2)</text>
            <text x="345" y="318" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-cyan)">Base 2</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.shape === 'kite' ? 'active' : ''}" onclick="MathLabCore.act('sh','kite')">Kite Explorer</button>
              <button class="ml-btn ${st.shape === 'trap' ? 'active' : ''}" onclick="MathLabCore.act('sh','trap')">Trapezium Explorer</button>
              ${st.shape === 'kite' ? `<label style="font-size:0.75rem;">Lower Tail = ${st.botH}<input type="range" min="75" max="175" value="${st.botH}" oninput="MathLabCore.act('bot',this.value)"></label>` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'sh') st.shape = val;
          if (name === 'bot') st.botH = Number(val);
        }
      },

      {
        id: '8.4.4', num: '4.4', shortTitle: 'Quad Hierarchy',
        title: '4.4 Quadrilateral Family Relationships (Square ⊂ Rectangle & Rhombus)',
        explore: 'Test why every Square is BOTH a Rectangle (all 90° angles) AND a Rhombus (all equal sides), and every Rectangle is a Parallelogram!',
        keyTerms: 'Inclusion Hierarchy, Sufficient Properties.',
        instruction: 'Click any quadrilateral family member to inspect its guaranteed side, angle, and diagonal properties.',
        initState() { return { family: 'square' }; },
        specs: {
          square: { title: 'Square', sides: 'All 4 sides equal, opposite ∥', angles: 'All 4 angles = 90°', diag: 'Equal length, bisect each other at 90°', parents: 'Rectangle, Rhombus, Parallelogram, Kite, Trapezium' },
          rect: { title: 'Rectangle', sides: 'Opposite sides equal & ∥', angles: 'All 4 angles = 90°', diag: 'Equal length, bisect each other', parents: 'Parallelogram, Trapezium' },
          rhombus: { title: 'Rhombus', sides: 'All 4 sides equal, opposite ∥', angles: 'Opposite angles equal', diag: 'Bisect each other perpendicularly (90°)', parents: 'Parallelogram, Kite, Trapezium' },
          para: { title: 'Parallelogram', sides: 'Opposite sides equal & ∥', angles: 'Opposite angles equal', diag: 'Bisect each other at midpoint', parents: 'Trapezium' }
        },
        getReadout(st) { return [{ cls: 'purple', text: `${this.specs[st.family].title}: Always a ${this.specs[st.family].parents}` }]; },
        getObservation(st) { return `Every property true of the parent shapes holds automatically for ${this.specs[st.family].title}!`; },
        renderStage(st) {
          const s = this.specs[st.family];
          return `
            <div class="ml-box ml-box-blue">
              <strong class="ml-box-lbl">${s.title}</strong>
              <div><strong>Sides:</strong> ${s.sides}</div>
              <div><strong>Angles:</strong> ${s.angles}</div>
              <div><strong>Diagonals:</strong> ${s.diag}</div>
              <div style="margin-top:6px;"><strong>Also counts as:</strong> ${s.parents}</div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              ${[['square', 'Square'], ['rect', 'Rectangle'], ['rhombus', 'Rhombus'], ['para', 'Parallelogram']].map(([k, l]) => `
                <button class="ml-btn ${st.family === k ? 'active' : ''}" onclick="MathLabCore.act('f','${k}')">${l}</button>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val) { if (name === 'f') st.family = val; }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-4', Ch8_4);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_4;
})(typeof window !== 'undefined' ? window : globalThis);
