/**
 * Class 7 — Part II, Chapter 9 (Part II Ch 1): Geometric Twins (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules — Congruence, Superimposition, Vertex Correspondence, SSA Counterexample & Isosceles Proof
 */
(function (global) {
  'use strict';

  function applyTransform(pts, tx, ty, rotDeg, flipped, center = { x: 180, y: 210 }) {
    const rad = (rotDeg * Math.PI) / 180;
    return pts.map(p => {
      let dx = p.x - center.x;
      const dy = p.y - center.y;
      if (flipped) dx = -dx;
      const rx = dx * Math.cos(rad) - dy * Math.sin(rad);
      const ry = dx * Math.sin(rad) + dy * Math.cos(rad);
      return { x: center.x + rx + tx, y: center.y + ry + ty, lbl: p.lbl };
    });
  }

  const Ch7_9 = {
    num: 9,
    grade: 7,
    part: 2,
    title: 'Geometric Twins',
    subtitle: 'Test congruence by superimposition, match correspondence order, verify SSS/SAS/ASA/RHS vs SSA & isosceles triangles',
    icon: '🪞',
    applyTransform,
    modules: [
      {
        id: '7.9.1',
        num: '9.1',
        shortTitle: 'Superimposition Overlay',
        title: '9.1 Congruence by Superimposition (Drag, Rotate & Flip)',
        explore: 'Two figures are congruent if they have the exact same shape AND size—one can be translated, rotated, or flipped to overlap the other completely.',
        keyTerms: 'Congruent Figures (≅), Superimposition, Same Shape vs Same Size.',
        instruction: 'Drag Overlay B, adjust its rotation or Flip toggle, and test when Figures A & B overlap identically vs Scaled (non-congruent).',
        supportsUndo: true,
        initState() {
          return { sameSize: true, tx: 290, ty: 0, rot: 45, flipped: false };
        },
        basePts: [{ x: 120, y: 265, lbl: 'A' }, { x: 250, y: 265, lbl: 'B' }, { x: 225, y: 135, lbl: 'C' }],
        targetPts(sameSize) {
          const s = sameSize ? 1 : 0.72;
          const c = { x: 185, y: 215 };
          return this.basePts.map(p => ({ x: c.x + (p.x - c.x) * s, y: c.y + (p.y - c.y) * s, lbl: p.lbl }));
        },
        isAligned(st) {
          if (!st.sameSize) return false;
          const tgt = applyTransform(this.basePts, 0, 0, 0, false, { x: 185, y: 215 });
          const cur = applyTransform(this.targetPts(true), st.tx, st.ty, st.rot, st.flipped, { x: 185, y: 215 });
          return tgt.every((p, i) => Math.hypot(p.x - cur[i].x, p.y - cur[i].y) < 16);
        },
        getReadout(st) {
          const aligned = this.isAligned(st);
          return [
            { cls: st.sameSize ? 'blue' : 'rose', text: st.sameSize ? 'Same Shape & Same Size (Congruent)' : 'Same Shape, Different Size (NOT Congruent!)' },
            { cls: aligned ? 'green' : 'orange', text: aligned ? 'Superimposed Exactly!' : `Offset Δx=${st.tx}px, rot=${st.rot}°` }
          ];
        },
        getObservation(st) {
          if (!st.sameSize) return 'Even though the angles match (same shape), Figure B is scaled to 72% size — no rotation or flip can make it cover Figure A completely!';
          if (this.isAligned(st)) return 'Exact overlap! Both triangles share identical side lengths and angles, confirming Congruence (≅).';
          return 'Slide Overlay B left to Δx = 0 and rotate to 0° (without flip) to see exact superimposition over Figure A.';
        },
        renderSVG(st, core, H) {
          const A = this.basePts;
          const B = applyTransform(this.targetPts(st.sameSize), st.tx, st.ty, st.rot, st.flipped, { x: 185, y: 215 });
          const aligned = this.isAligned(st);
          return `
            <polygon points="${A.map(p => `${p.x},${p.y}`).join(' ')}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            <text x="195" y="290" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Fixed Figure A</text>
            <polygon data-drag="moveB" style="cursor:grab;" points="${B.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}"
              fill="${aligned ? 'var(--ml-green)' : 'var(--ml-orange)'}" fill-opacity="0.32"
              stroke="${aligned ? 'var(--ml-green)' : 'var(--ml-orange)'}" stroke-width="3" stroke-dasharray="${aligned ? 'none' : '6,3'}" />
            ${core.showLabels ? A.map(p => H.svgPoint(p, p.lbl, 'var(--ml-blue)')).join('') : ''}
            ${core.showLabels ? B.map((p, i) => H.svgPoint(p, ["X", "Y", "Z"][i], 'var(--ml-orange)')).join('') : ''}
          `;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'moveB') {
            st.tx = H.clamp(Math.round(pos.x - 185), -80, 380);
            st.ty = H.clamp(Math.round(pos.y - 215), -110, 110);
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Size Comparison</div>
              <button class="ml-btn ${st.sameSize ? 'active' : ''}" onclick="MathLabCore.act('size',true)">Congruent Size (100%)</button>
              <button class="ml-btn ${!st.sameSize ? 'active' : ''}" onclick="MathLabCore.act('size',false)">Similar Scaled (72%)</button>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Move / Rotate / Flip Overlay B</div>
              <label style="font-size:0.75rem;">Horizontal Δx = ${st.tx}<input type="range" min="-60" max="320" value="${st.tx}" oninput="MathLabCore.act('tx',this.value)"></label>
              <label style="font-size:0.75rem;">Rotation = ${st.rot}°<input type="range" min="-180" max="180" value="${st.rot}" oninput="MathLabCore.act('rot',this.value)"></label>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.flipped ? 'active' : ''}" onclick="MathLabCore.act('flip',${!st.flipped})">🪞 Flip</button>
                <button class="ml-btn" onclick="MathLabCore.act('snap')">Align Onto A</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'size') st.sameSize = !!val;
          if (name === 'tx') st.tx = Number(val);
          if (name === 'rot') st.rot = Number(val);
          if (name === 'flip') st.flipped = !!val;
          if (name === 'snap') { st.tx = 0; st.ty = 0; st.rot = 0; st.flipped = false; }
        }
      },

      {
        id: '7.9.2',
        num: '9.2',
        shortTitle: 'Vertex Order (≅)',
        title: '9.2 Correspondence Order: Why ΔAIR ≅ ΔFLY Matters',
        explore: 'Writing ΔAIR ≅ ΔFLY declares a strict vertex-by-vertex match: A↔F, I↔L, R↔Y (so side AI = FL, ∠I = ∠L). Reordering vertices breaks side/angle equality!',
        keyTerms: 'Corresponding Vertices (↔), Corresponding Sides, Corresponding Angles.',
        instruction: 'Toggle between correct correspondence (ΔFLY) and scrambled correspondence (ΔYLF) to check which side lengths actually match.',
        initState() {
          return { order: 'FLY' };
        },
        getReadout(st) {
          const ok = st.order === 'FLY';
          return [{ cls: ok ? 'green' : 'rose', text: ok ? 'ΔAIR ≅ ΔFLY (All 3 Pairs Equal!)' : `ΔAIR ≅ Δ${st.order} (Invalid Correspondence!)` }];
        },
        getObservation(st) {
          if (st.order === 'FLY') return 'Valid! AI = FL (5 cm), IR = LY (7 cm), AR = FY (6 cm), and ∠A = ∠F, ∠I = ∠L, ∠R = ∠Y.';
          return `Invalid! Writing Δ${st.order} claims side AI (5 cm) corresponds to ${st.order.slice(0, 2)}, which has a different length!`;
        },
        renderStage(st) {
          const air = { AI: 5, IR: 7, AR: 6 };
          const flySides = { FL: 5, LY: 7, FY: 6, LF: 5, YL: 7, YF: 6 };
          const s1 = st.order[0] + st.order[1], s2 = st.order[1] + st.order[2], s3 = st.order[0] + st.order[2];
          const pairs = [['AI', air.AI, s1, flySides[s1]], ['IR', air.IR, s2, flySides[s2]], ['AR', air.AR, s3, flySides[s3]]];
          return `
            <table class="ml-data-table">
              <thead><tr><th>ΔAIR Side</th><th>Length</th><th>Claimed Match in Δ${st.order}</th><th>Length</th><th>Matches?</th></tr></thead>
              <tbody>
                ${pairs.map(([a, la, b, lb]) => `
                  <tr>
                    <td><strong>${a}</strong></td><td class="num">${la} cm</td>
                    <td><strong>${b}</strong></td><td class="num">${lb} cm</td>
                    <td style="font-weight:800;color:${la === lb ? 'var(--ml-green)' : 'var(--ml-rose)'};">${la === lb ? '✓ Equal' : '✗ Mismatch'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Test Congruence Order for ΔAIR (AI=5, IR=7, AR=6)</div>
              ${['FLY', 'LFY', 'YLF', 'YFL'].map(o => `
                <button class="ml-btn ${st.order === o ? 'active' : ''}" onclick="MathLabCore.act('ord','${o}')">ΔAIR ≅ Δ${o}</button>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'ord') st.order = val;
        }
      },

      {
        id: '7.9.3',
        num: '9.3',
        shortTitle: 'SSS/SAS vs SSA',
        title: '9.3 Congruence Criteria (SSS, SAS, ASA, RHS) vs SSA Trap',
        explore: 'Discover why SSS, SAS, ASA, and RHS uniquely lock every triangle twin, whereas SSA (two sides and a non-included angle) allows TWO different triangles!',
        keyTerms: 'SSS, SAS, ASA, RHS Conditions, Non-Included Angle Ambiguity (SSA).',
        instruction: 'Choose SSS, SAS, ASA, RHS, or inspect the SSA Counterexample where two distinct triangles share identical SSA measurements.',
        initState() {
          return { crit: 'SSS', altBranch: false };
        },
        getReadout(st) {
          return st.crit === 'SSA'
            ? [{ cls: 'rose', text: 'SSA: 2 Non-Congruent Triangles Possible!' }]
            : [{ cls: 'green', text: `${st.crit}: Uniquely Guarantees Δ1 ≅ Δ2` }];
        },
        getObservation(st) {
          const notes = {
            SSS: 'SSS: Equal three side lengths fix the exact triangle shape (zero ambiguity).',
            SAS: 'SAS: Two sides and the INCLUDED angle between them lock the third side completely.',
            ASA: 'ASA: Two angles and the included side force the rays to meet at one unique vertex.',
            RHS: 'RHS: Right angle + Hypotenuse + one leg lock a unique right-angled triangle.',
            SSA: 'SSA Warning! With side AB = 150 px, ∠B = 34° and non-included side AC = 110 px, the compass arc intersects ray BC at TWO different points C1 & C2!'
          };
          return notes[st.crit];
        },
        renderSVG(st) {
          if (st.crit === 'SSA') {
            const B = { x: 140, y: 290 }, A = { x: 140 + 165 * Math.cos(-0.62), y: 290 + 165 * Math.sin(-0.62) };
            const r = 122;
            const dx = A.x - B.x, dy = B.y - A.y; // y diff to base line y=290
            const horiz = Math.sqrt(Math.max(0, r * r - dy * dy));
            const C1 = { x: A.x - horiz, y: 290 }, C2 = { x: A.x + horiz, y: 290 };
            return `
              <line x1="120" y1="290" x2="560" y2="290" stroke="var(--ml-sub)" stroke-width="2" />
              <circle cx="${A.x}" cy="${A.y}" r="${r}" fill="none" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="5,4" />
              <polygon points="${B.x},${B.y} ${A.x.toFixed(1)},${A.y.toFixed(1)} ${C2.x.toFixed(1)},${C2.y}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
              <polygon points="${B.x},${B.y} ${A.x.toFixed(1)},${A.y.toFixed(1)} ${C1.x.toFixed(1)},${C1.y}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.5" />
              <circle cx="${C1.x}" cy="290" r="6" fill="var(--ml-orange)" />
              <circle cx="${C2.x}" cy="290" r="6" fill="var(--ml-blue)" />
              <text x="${C1.x}" y="314" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">C1 (Obtuse)</text>
              <text x="${C2.x}" y="314" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">C2 (Acute)</text>
              <text x="${A.x}" y="${A.y - 12}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-purple)">A (Same AB, Same AC, Same ∠B!)</text>
            `;
          }
          const tri1 = '110,275 280,275 205,125';
          const tri2 = '410,275 580,275 505,125';
          const badge = `${st.crit} Matched ✓`;
          return `
            <polygon points="${tri1}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            <polygon points="${tri2}" fill="var(--ml-green-soft)" stroke="var(--ml-green)" stroke-width="3" />
            <text x="195" y="305" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">ΔABC</text>
            <text x="495" y="305" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-green)">ΔXYZ (${badge})</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Test Congruence Condition</div>
              ${['SSS', 'SAS', 'ASA', 'RHS', 'SSA'].map(c => `
                <button class="ml-btn ${st.crit === c ? 'active' : ''}" onclick="MathLabCore.act('c','${c}')">${c}${c === 'SSA' ? ' (Counterexample!)' : ''}</button>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'c') st.crit = val;
        }
      },

      {
        id: '7.9.4',
        num: '9.4',
        shortTitle: 'Isosceles Angles',
        title: '9.4 Angles of Isosceles & Equilateral Triangles via Congruence',
        explore: 'In an isosceles triangle with AB = AC, folding or drawing midpoint line AD splits it into congruent halves ΔABD ≅ ΔACD (SSS), proving ∠B = ∠C!',
        keyTerms: 'Base Angles, Midpoint Symmetry, Isosceles Property, Equilateral 60°.',
        instruction: 'Adjust vertex A height and toggle Midpoint Segment AD to see both halves ΔABD and ΔACD match symmetrically.',
        initState() {
          return { h: 170, showSplit: true };
        },
        angles(st) {
          const halfBase = 110;
          const bDeg = Math.round((Math.atan2(st.h, halfBase) * 180) / Math.PI);
          const top = 180 - 2 * bDeg;
          return { B: bDeg, C: bDeg, A: top };
        },
        getReadout(st) {
          const ag = this.angles(st);
          return [
            { cls: 'blue', text: `∠B = ∠C = ${ag.B}°` },
            { cls: 'purple', text: `Top ∠A = ${ag.A}°` }
          ];
        },
        getObservation(st) {
          const ag = this.angles(st);
          const isEq = Math.abs(ag.A - 60) <= 2;
          return isEq
            ? 'All three angles measure 60° — an Equilateral Triangle!'
            : `Because AB = AC, BD = CD, and AD is common, ΔABD ≅ ΔACD (SSS). Hence corresponding angles ∠B = ∠C = ${ag.B}°!`;
        },
        renderSVG(st) {
          const ay = 290 - st.h;
          const ag = this.angles(st);
          return `
            <polygon points="340,${ay} 230,290 450,290" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            ${st.showSplit ? `<line x1="340" y1="${ay}" x2="340" y2="290" stroke="var(--ml-purple)" stroke-width="2.5" stroke-dasharray="5,4" />` : ''}
            <text x="210" y="305" font-size="13" font-weight="800" fill="var(--ml-orange)">B (${ag.B}°)</text>
            <text x="440" y="305" font-size="13" font-weight="800" fill="var(--ml-orange)">C (${ag.C}°)</text>
            <text x="340" y="${ay - 12}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-purple)">A (${ag.A}°)</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Height AD = ${st.h} px<input type="range" min="90" max="225" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('h',191)">Snap to Equilateral (60°, 60°, 60°)</button>
              <label class="ml-toggle-line"><span>Show Midpoint Line AD (ΔABD≅ΔACD)</span><input type="checkbox" ${st.showSplit ? 'checked' : ''} onchange="MathLabCore.act('sp',this.checked)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'h') st.h = Number(val);
          if (name === 'sp') st.showSplit = !!val;
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-9', Ch7_9);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_9;
})(typeof window !== 'undefined' ? window : globalThis);
