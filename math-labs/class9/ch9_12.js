/**
 * Class 9 — Part II, Chapter 12: Quadrilaterals (NCERT Ganita Manjari)
 * 4 Interactive Geometry Simulation Modules
 */
(function (global) {
  'use strict';

  function quadMetrics(A, B, C, D) {
    const d = (p, q) => Math.round(Math.hypot(q.x - p.x, q.y - p.y) * 10) / 10;
    const s = [d(A, B), d(B, C), d(C, D), d(D, A)];
    const cross = (u, v) => u.x * v.y - u.y * v.x;
    const dot = (u, v) => u.x * v.x + u.y * v.y;
    const parAB_DC = Math.abs(cross({ x: B.x - A.x, y: B.y - A.y }, { x: C.x - D.x, y: C.y - D.y })) < 250;
    const parBC_DA = Math.abs(cross({ x: C.x - B.x, y: C.y - B.y }, { x: D.x - A.x, y: D.y - A.y })) < 250;
    const d1 = d(A, C), d2 = d(B, D);
    const diagPerp = Math.abs(dot({ x: C.x - A.x, y: C.y - A.y }, { x: D.x - B.x, y: D.y - B.y })) < 350;
    const eqSides = Math.max(...s) - Math.min(...s) < 6;
    let kind = 'General Quadrilateral';
    if (parAB_DC && parBC_DA) {
      if (eqSides && Math.abs(d1 - d2) < 6) kind = 'Square';
      else if (Math.abs(d1 - d2) < 6) kind = 'Rectangle';
      else if (eqSides) kind = 'Rhombus';
      else kind = 'Parallelogram';
    } else if (parAB_DC || parBC_DA) {
      kind = 'Trapezium';
    }
    const pts = [A, B, C, D];
    let area2 = 0;
    for (let i = 0; i < 4; i++) {
      const p = pts[i], q = pts[(i + 1) % 4];
      area2 += p.x * q.y - q.x * p.y;
    }
    return { sides: s, d1, d2, diagPerp, parAB_DC, parBC_DA, kind, area: Math.round((Math.abs(area2) / 2) * 10) / 10 };
  }

  const Ch9_12 = {
    num: 12, displayNum: 12, grade: 9, part: 2,
    title: 'Quadrilaterals',
    subtitle: 'Drag vertices to test parallelogram/rhombus/rectangle criteria, Varignon’s midpoint theorem & quad tilings',
    icon: '🔷',
    quadMetrics,
    modules: [
      {
        id: '9.12.1', num: '12.1', shortTitle: 'Vertex Drag & Classify',
        title: '12.1 Dynamic Quadrilateral Classifier & 360° Angle Sum',
        explore: 'Drag any vertex A, B, C, D! Regardless of shape, the four interior angles always sum to 360° (two triangles = 2 × 180°).',
        realWorld: 'Robotic linkages and camera frames track vertex positions to verify right angles and parallel bars.',
        keyTerms: '360° Angle Sum, Opposite Sides, Parallelogram, Trapezium, Rhombus.',
        instruction: 'Drag vertices A, B, C, D or test quadrilateral presets to watch sides, diagonals, and classification update live.',
        supportsUndo: true,
        initState() { return { A: { x: 240, y: 120 }, B: { x: 460, y: 120 }, C: { x: 420, y: 290 }, D: { x: 200, y: 290 } }; },
        getReadout(st) {
          const m = quadMetrics(st.A, st.B, st.C, st.D);
          return [
            { cls: 'blue', text: `Shape: ${m.kind}` },
            { cls: 'green', text: `Angle Sum = 360°` },
            { cls: 'purple', text: `Diagonals: AC=${(m.d1 / 30).toFixed(1)}, BD=${(m.d2 / 30).toFixed(1)}` }
          ];
        },
        getObservation(st) {
          const m = quadMetrics(st.A, st.B, st.C, st.D);
          return `Detected ${m.kind}. Opposite sides parallel: AB∥DC=${m.parAB_DC}, BC∥DA=${m.parBC_DA}. Diagonals perpendicular: ${m.diagPerp}.`;
        },
        renderSVG(st, core, H) {
          const { A, B, C, D } = st;
          return `
            <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}" fill="var(--ml-blue)" fill-opacity="0.16" stroke="var(--ml-blue)" stroke-width="2.6" />
            <line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="var(--ml-orange)" stroke-width="1.6" stroke-dasharray="4,3" />
            <line x1="${B.x}" y1="${B.y}" x2="${D.x}" y2="${D.y}" stroke="var(--ml-purple)" stroke-width="1.6" stroke-dasharray="4,3" />
            ${H.svgPoint(A, 'A', 'var(--ml-blue)', 'A', core.showLabels)}
            ${H.svgPoint(B, 'B', 'var(--ml-orange)', 'B', core.showLabels)}
            ${H.svgPoint(C, 'C', 'var(--ml-green)', 'C', core.showLabels)}
            ${H.svgPoint(D, 'D', 'var(--ml-purple)', 'D', core.showLabels)}
          `;
        },
        onDrag(st, id, pos, core, H) {
          if (st[id]) st[id] = { x: H.clamp(Math.round(pos.x), 70, 610), y: H.clamp(Math.round(pos.y), 45, 375) };
        },
        renderControls() {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Presets</div>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[[230,110],[450,110],[450,300],[230,300]])">Rectangle</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[[260,110],[420,110],[420,270],[260,270]])">Square</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[[340,95],[455,210],[340,325],[225,210]])">Rhombus</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[[250,120],[430,120],[490,290],[190,290]])">Trapezium</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') {
            ['A', 'B', 'C', 'D'].forEach((k, i) => { st[k] = { x: val[i][0], y: val[i][1] }; });
          }
        },
        challenge: {
          prompt: 'Form or select a Rhombus whose diagonals intersect at 90° while opposite sides stay equal!',
          type: 'state',
          hint: 'Use the Rhombus preset or drag A, B, C, D symmetrically around (340, 210)!',
          verify(st) {
            const m = quadMetrics(st.A, st.B, st.C, st.D);
            return (m.kind === 'Rhombus' || m.kind === 'Square') && m.diagPerp
              ? { ok: true, msg: `Verified ${m.kind} with perpendicular diagonals!` }
              : { ok: false, msg: `Currently ${m.kind}. Aim for equal sides and 90° diagonals!` };
          }
        }
      },

      {
        id: '9.12.2', num: '12.2', shortTitle: 'Midpoint & Varignon',
        title: '12.2 Varignon’s Midpoint Theorem: Midpoints ALWAYS Form a Parallelogram!',
        explore: 'Join the midpoints M₁, M₂, M₃, M₄ of ANY irregular quadrilateral ABCD. Astonishingly, M₁M₂M₃M₄ is ALWAYS a parallelogram with exact area = ½ Area(ABCD)!',
        realWorld: 'Architectural trusses join beam midpoints because Varignon’s inner parallelogram automatically balances opposite forces.',
        keyTerms: 'Midpoint Theorem (MN ∥ AC, MN = ½AC), Varignon Parallelogram (½ Area).',
        instruction: 'Drag vertices A, B, C, D wildly and verify that inner M₁M₂M₃M₄ remains a parallelogram with half area.',
        supportsUndo: true,
        initState() { return { A: { x: 190, y: 95 }, B: { x: 470, y: 115 }, C: { x: 510, y: 310 }, D: { x: 165, y: 270 } }; },
        getReadout(st) {
          const mid = (p, q) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
          const M1 = mid(st.A, st.B), M2 = mid(st.B, st.C), M3 = mid(st.C, st.D), M4 = mid(st.D, st.A);
          const outer = quadMetrics(st.A, st.B, st.C, st.D);
          const inner = quadMetrics(M1, M2, M3, M4);
          return [
            { cls: 'blue', text: `Outer Area = ${Math.round(outer.area / 90) / 10} cm²` },
            { cls: 'green', text: `Inner Midpoint Quad = ${Math.round(inner.area / 90) / 10} cm² (½!)` }
          ];
        },
        getSteps(st, H) {
          const polyArea = pts => {
            let s = 0;
            for (let i = 0; i < pts.length; i++) {
              const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
              s += p1.x * p2.y - p2.x * p1.y;
            }
            return Math.abs(s) / 2;
          };
          const outPts = [st.A, st.B, st.C, st.D];
          const mid = (p, q) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
          const inPts = [mid(st.A, st.B), mid(st.B, st.C), mid(st.C, st.D), mid(st.D, st.A)];
          const oA = (polyArea(outPts) / 900).toFixed(1), iA = (polyArea(inPts) / 900).toFixed(1);
          return [
            { title: '1. Join Adjacent Side Midpoints Inside Any Quadrilateral', formula: `Outer Area ≈ ${oA} cm²  →  Midpoint Quad ≈ ${iA} cm²`, sub: 'By the Midpoint Theorem, opposite midpoint sides are parallel to and half of diagonals AC and BD!', result: 'Parallelogram ✓' },
            { title: '2. Verify Varignon’s Exact ½ Area Invariant', formula: `Ratio = ${iA} ÷ ${oA} = 0.50 (Exact ½!)`, sub: 'Drag any vertex A–D anywhere (even concave!): the Varignon midpoint quadrilateral ALWAYS remains a parallelogram with half area!', result: `Ratio = 1 : 2` }
          ];
        },
        getObservation(st) {
          return 'By the Triangle Midpoint Theorem on ΔABC and ΔADC, M₁M₂ ∥ AC ∥ M₄M₃ and M₁M₂ = M₄M₃ = ½ AC — guaranteeing M₁M₂M₃M₄ is always a Parallelogram!';
        },
        renderSVG(st, core, H) {
          const { A, B, C, D } = st;
          const mid = (p, q) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
          const M1 = mid(A, B), M2 = mid(B, C), M3 = mid(C, D), M4 = mid(D, A);
          return `
            <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}" fill="var(--ml-blue)" fill-opacity="0.09" stroke="var(--ml-sub)" stroke-width="2" />
            <line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="var(--ml-muted)" stroke-width="1.4" stroke-dasharray="5,4" />
            <polygon points="${M1.x},${M1.y} ${M2.x},${M2.y} ${M3.x},${M3.y} ${M4.x},${M4.y}" fill="var(--ml-green)" fill-opacity="0.26" stroke="var(--ml-green)" stroke-width="2.6" />
            ${H.svgPoint(A, 'A', 'var(--ml-blue)', 'A', core.showLabels)}
            ${H.svgPoint(B, 'B', 'var(--ml-blue)', 'B', core.showLabels)}
            ${H.svgPoint(C, 'C', 'var(--ml-blue)', 'C', core.showLabels)}
            ${H.svgPoint(D, 'D', 'var(--ml-blue)', 'D', core.showLabels)}
            ${H.svgPoint(M1, 'M₁', 'var(--ml-green)', '', core.showLabels)}
            ${H.svgPoint(M2, 'M₂', 'var(--ml-green)', '', core.showLabels)}
            ${H.svgPoint(M3, 'M₃', 'var(--ml-green)', '', core.showLabels)}
            ${H.svgPoint(M4, 'M₄', 'var(--ml-green)', '', core.showLabels)}
          `;
        },
        onDrag(st, id, pos, core, H) {
          if (st[id]) st[id] = { x: H.clamp(Math.round(pos.x), 70, 610), y: H.clamp(Math.round(pos.y), 45, 375) };
        },
        renderControls() {
          return `<div class="ml-ctrl-group"><div class="ml-box ml-box-green">Drag any outer corner A, B, C, or D — watch M₁M₂M₃M₄ stay a parallelogram with exactly half the outer area!</div></div>`;
        },
        challenge: {
          prompt: 'If outer quadrilateral ABCD has Area = 64 cm², what is the exact area (cm²) of the inner midpoint parallelogram M₁M₂M₃M₄?',
          type: 'numeric',
          placeholder: 'Enter inner area...',
          hint: 'Varignon’s midpoint parallelogram always has ½ the area of ABCD!',
          verify(st, ans) {
            return Number(ans) === 32
              ? { ok: true, msg: 'Exact! ½ × 64 = 32 cm².' }
              : { ok: false, msg: 'Take half of 64 cm²!' };
          }
        }
      },

      {
        id: '9.12.3', num: '12.3', shortTitle: 'Diagonal Properties',
        title: '12.3 Quadrilateral Property Matrix: Sides, Angles & Diagonals',
        explore: 'Compare which special quadrilateral properties hold for Parallelograms, Rectangles, Rhombuses, Squares, and Kites!',
        realWorld: 'Material symmetry rules identify crystal lattices by checking diagonal equality vs orthogonality.',
        keyTerms: 'Bisecting Diagonals, Equal Diagonals, 90° Diagonals.',
        instruction: 'Select each quadrilateral family to inspect its diagonal & symmetry fingerprint.',
        initState() { return { shape: 'Square' }; },
        specs: {
          Parallelogram: { eq: false, perp: false, bisect: true, oppAngEq: true, note: 'Diagonals bisect each other; opposite sides & angles are equal.' },
          Rectangle: { eq: true, perp: false, bisect: true, oppAngEq: true, note: 'All 4 angles = 90°; diagonals are equal and bisect each other.' },
          Rhombus: { eq: false, perp: true, bisect: true, oppAngEq: true, note: 'All 4 sides equal; diagonals bisect each other at 90°.' },
          Square: { eq: true, perp: true, bisect: true, oppAngEq: true, note: 'Inherits ALL properties: equal sides, 90° corners, equal & perpendicular bisecting diagonals!' },
          Kite: { eq: false, perp: true, bisect: false, oppAngEq: false, note: 'Two pairs of adjacent equal sides; diagonals meet at 90°, only ONE diagonal is bisected.' }
        },
        getReadout(st) {
          const sp = this.specs[st.shape];
          return [
            { cls: 'blue', text: st.shape },
            { cls: sp.eq ? 'green' : 'orange', text: `Equal Diagonals: ${sp.eq ? 'YES' : 'NO'}` },
            { cls: sp.perp ? 'green' : 'orange', text: `90° Diagonals: ${sp.perp ? 'YES' : 'NO'}` }
          ];
        },
        getObservation(st) { return this.specs[st.shape].note; },
        renderStage(st) {
          const sp = this.specs[st.shape];
          return `
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
              <div class="ml-box ${sp.bisect ? 'ml-box-green' : ''}"><strong>Diagonals Bisect Both?</strong><div>${sp.bisect ? '✓ YES' : '✕ NO'}</div></div>
              <div class="ml-box ${sp.eq ? 'ml-box-green' : ''}"><strong>Diagonals Equal Length?</strong><div>${sp.eq ? '✓ YES' : '✕ NO'}</div></div>
              <div class="ml-box ${sp.perp ? 'ml-box-green' : ''}"><strong>Diagonals Meet at 90°?</strong><div>${sp.perp ? '✓ YES' : '✕ NO'}</div></div>
              <div class="ml-box ${sp.oppAngEq ? 'ml-box-green' : ''}"><strong>Both Opp. Angle Pairs Equal?</strong><div>${sp.oppAngEq ? '✓ YES' : '✕ NO'}</div></div>
            </div>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">${Object.keys(this.specs).map(k => `<button class="ml-btn ${st.shape === k ? 'active' : ''}" onclick="MathLabCore.act('s','${k}')">${k}</button>`).join('')}</div>`;
        },
        action(st, name, val) { st.shape = val; },
        challenge: {
          prompt: 'Which quadrilateral has perpendicular diagonals (90°) and equal sides, WITHOUT necessarily having 90° corner angles?',
          type: 'state',
          hint: 'Think of a "pushed-over" square!',
          verify(st) {
            return st.shape === 'Rhombus'
              ? { ok: true, msg: 'Exact! A Rhombus has 4 equal sides and 90° bisecting diagonals.' }
              : { ok: false, msg: `Currently selected ${st.shape}. Try another!` };
          }
        }
      },

      {
        id: '9.12.4', num: '12.4', shortTitle: 'Quad Plane Tiling',
        title: '12.4 Plane Tiling: Why ANY Quadrilateral Tiles Seamlessly!',
        explore: 'Because a quadrilateral’s four angles a + b + c + d sum to 360°, placing all 4 distinct corners around one meeting vertex fills 360° with zero gaps!',
        realWorld: 'M.C. Escher tessellations and pavement pavers rely on 180° half-turns around side midpoints to tile irregular shapes.',
        keyTerms: 'Tessellation / Tiling, 360° Vertex Sum, 180° Half-Turn Copy.',
        instruction: 'Toggle half-turn rotated copies around the central tile to watch all 4 angles pack into 360°!',
        initState() { return { copies: 4 }; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Tiles Shown: ${st.copies}` },
            { cls: 'green', text: 'Corner Angles Met: ∠A + ∠B + ∠C + ∠D = 360°' }
          ];
        },
        getObservation(st) {
          return `Rotating copies by 180° around edge midpoints brings all four distinct corners (A, B, C, D) together to sum to 360°!`;
        },
        renderSVG(st) {
          const base = [[260, 170], [360, 155], [395, 235], [275, 255]];
          const poly = (pts, col) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${col}" fill-opacity="0.35" stroke="${col}" stroke-width="2" />`;
          let out = poly(base, 'var(--ml-blue)');
          const rotMid = (pts, m) => pts.map(([x, y]) => [2 * m[0] - x, 2 * m[1] - y]);
          if (st.copies >= 2) out += poly(rotMid(base, [(base[1][0] + base[2][0]) / 2, (base[1][1] + base[2][1]) / 2]), 'var(--ml-orange)');
          if (st.copies >= 3) out += poly(rotMid(base, [(base[2][0] + base[3][0]) / 2, (base[2][1] + base[3][1]) / 2]), 'var(--ml-green)');
          if (st.copies >= 4) out += poly(rotMid(base, [(base[3][0] + base[0][0]) / 2, (base[3][1] + base[0][1]) / 2]), 'var(--ml-purple)');
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Rotated Copies</span><span class="ml-ctrl-val">${st.copies}</span></div>
              <input class="ml-slider" type="range" aria-label="Copies" min="1" max="4" value="${st.copies}" oninput="MathLabCore.act('c',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st.copies = Number(val); },
        challenge: {
          prompt: 'Three angles of a quadrilateral measure 85°, 95°, and 110°. What must the 4th angle (in degrees) be?',
          type: 'numeric',
          placeholder: 'Enter 4th angle...',
          hint: 'Subtract 85 + 95 + 110 from 360°!',
          verify(st, ans) {
            return Number(ans) === 70
              ? { ok: true, msg: 'Exact! 360 − (85 + 95 + 110) = 70°.' }
              : { ok: false, msg: 'Sum all 3 given angles and subtract from 360°.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-12', Ch9_12);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_12;
})(typeof window !== 'undefined' ? window : globalThis);
