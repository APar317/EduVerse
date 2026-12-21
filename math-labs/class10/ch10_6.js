/**
 * Class 10 — Part I, Chapter 6: Triangles (CBSE/NCERT)
 * 6 Interactive Labs: Thales BPT Construction, Similarity & Scale k, AA/SSS/SAS Experiments, k² Area Ratio, Pythagoras Squares, Proof Tutor
 */
(function (global) {
  'use strict';

  const Ch10_6 = {
    num: 6, displayNum: 6, grade: 10, part: 1,
    title: 'Triangles',
    subtitle: 'Basic Proportionality Theorem (Thales), AA/SSS/SAS Similarity, Area Ratio (s₁/s₂)², Pythagoras Squares & Proof Tutor',
    icon: '🔺',
    modules: [
      {
        id: '10.6.1', num: '6.1', shortTitle: 'BPT / Thales Lab',
        title: '6.1 Basic Proportionality Theorem (Thales Theorem: AD/DB = AE/EC)',
        explore: 'Slide parallel segment DE up and down inside △ABC (with DE ∥ BC). Moving D changes individual side lengths continuously yet keeps AD/DB and AE/EC STRICTLY EQUAL!',
        keyTerms: 'DE ∥ BC, AD / DB = AE / EC, Converse of BPT.',
        instruction: 'Adjust split fraction t (along AB and AC) OR tilt DE slightly off-parallel to see AD/DB break from AE/EC!',
        formulas: [
          { eq: 'If DE ∥ BC ⇒ AD / DB = AE / EC', vars: 'D on AB, E on AC inside △ABC', condition: 'Converse: equal ratios ⇒ DE ∥ BC', example: 'AD=3, DB=6 ⇒ ratio 0.5; if AE=4 then EC=8 (4/8 = 0.5)' }
        ],
        initState() { return { t: 0.45, parallel: true }; },
        getReadout(st) {
          const ad = (st.t * 10).toFixed(2), db = ((1 - st.t) * 10).toFixed(2);
          const eRatio = st.parallel ? st.t : Math.min(0.85, st.t + 0.16);
          const ae = (eRatio * 12).toFixed(2), ec = ((1 - eRatio) * 12).toFixed(2);
          const r1 = (st.t / (1 - st.t)).toFixed(2), r2 = (eRatio / (1 - eRatio)).toFixed(2);
          return [
            { cls: 'blue', text: `AD/DB = ${ad}/${db} = ${r1}` },
            { cls: st.parallel ? 'green' : 'rose', text: `AE/EC = ${ae}/${ec} = ${r2} ${st.parallel ? '(Equal ✓)' : '(Skew ≠!)'}` }
          ];
        },
        getSteps(st) {
          const r1 = (st.t / (1 - st.t)).toFixed(3);
          const eRatio = st.parallel ? st.t : Math.min(0.85, st.t + 0.16);
          const r2 = (eRatio / (1 - eRatio)).toFixed(3);
          return [
            { title: '1. Check Line DE Parallelism to Base BC', formula: st.parallel ? 'DE ∥ BC ✓' : 'DE NOT parallel to BC ✗', sub: 'Parallel line cuts corresponding angles ∠ADE = ∠B and ∠AED = ∠C.', result: st.parallel ? 'Parallel' : 'Tilted' },
            { title: '2. Compare Segment Ratios on Both Sides', formula: `AD/DB = ${r1}   vs   AE/EC = ${r2}`, sub: st.parallel ? 'Equal triangle areas △BDE = △CDE (same base DE between parallels) prove exact proportionality!' : 'Tilting DE destroys equal area height and breaks ratio equality.', result: st.parallel ? `${r1} = ${r2} ✓` : 'Unequal ✗' }
          ];
        },
        getObservation(st) { return st.parallel ? 'Because DE ∥ BC, AD/DB strictly equals AE/EC for EVERY cut height!' : 'Toggle DE ∥ BC back ON to restore exact ratio equality!'; },
        renderSVG(st) {
          const A = { x: 340, y: 55 }, B = { x: 150, y: 345 }, C = { x: 540, y: 345 };
          const lerp = (p, q, f) => ({ x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f });
          const D = lerp(A, B, st.t);
          const E = lerp(A, C, st.parallel ? st.t : Math.min(0.85, st.t + 0.16));
          return `
            <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
            <line x1="${D.x}" y1="${D.y}" x2="${E.x}" y2="${E.y}" stroke="${st.parallel ? 'var(--ml-green)' : 'var(--ml-rose)'}" stroke-width="3" />
            <circle cx="${D.x}" cy="${D.y}" r="5" fill="var(--ml-orange)" />
            <circle cx="${E.x}" cy="${E.y}" r="5" fill="var(--ml-orange)" />
            <text x="${A.x}" y="${A.y - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">A</text>
            <text x="${B.x - 14}" y="${B.y + 8}" font-size="13" font-weight="800" fill="var(--ml-ink)">B</text>
            <text x="${C.x + 8}" y="${C.y + 8}" font-size="13" font-weight="800" fill="var(--ml-ink)">C</text>
            <text x="${D.x - 16}" y="${D.y + 4}" font-size="13" font-weight="800" fill="var(--ml-orange)">D</text>
            <text x="${E.x + 12}" y="${E.y + 4}" font-size="13" font-weight="800" fill="var(--ml-orange)">E</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Cut Fraction t</span><span class="ml-ctrl-val">${st.t.toFixed(2)}</span></div>
              <input class="ml-slider" type="range" min="0.2" max="0.8" step="0.05" value="${st.t}" oninput="MathLabCore.act('t',this.value)">
              <button class="ml-btn ${st.parallel ? 'active' : ''}" onclick="MathLabCore.act('parallel',${!st.parallel})">${st.parallel ? 'DE ∥ BC (ON ✓)' : 'DE ∦ BC (Tilted)'}</button>
            </div>
          `;
        },
        action(st, n, v) { st[n] = (n === 'parallel') ? !!v : Number(v); },
        challenge: {
          prompt: 'In △ABC with DE ∥ BC, if AD = 1.5 cm, DB = 3 cm, and AE = 1 cm, what is EC (cm)?',
          type: 'numeric',
          hint: 'AD/DB = 1.5 / 3 = 1/2 ⇒ AE/EC = 1/EC = 1/2.',
          verify(st, ans) {
            return Number(ans) === 2
              ? { ok: true, msg: 'Exact! 1.5/3 = 1/2 = 1/EC ⇒ EC = 2 cm.' }
              : { ok: false, msg: 'Equate ratios AD/DB = AE/EC (NOT AD/AB = AE/EC): 1.5/3 = 1/EC ⇒ EC = 2.' };
          }
        }
      },

      {
        id: '10.6.2', num: '6.2', shortTitle: 'Scale Factor k',
        title: '6.2 Similar Triangles Explorer (Scale Factor k & Angles)',
        explore: 'Similar figures share the exact same shape (equal corresponding angles!) while scaling ALL three sides uniformly by factor k!',
        keyTerms: 'Similarity Symbol (~), Scale Factor k, Corresponding Sides vs Congruence (k = 1).',
        instruction: 'Scale Triangle 2 by factor k (0.5× to 2.0×) and compare angles vs side ratios.',
        formulas: [
          { eq: '△ABC ~ △PQR  ⇔  ∠A=∠P, ∠B=∠Q, ∠C=∠R  &  AB/PQ = BC/QR = AC/PR = k', vars: 'k = similarity scale factor', condition: 'k = 1 gives Congruent triangles; any k > 0 gives Similar triangles', example: 'Sides (3,4,5) scaled by k=2 → (6,8,10), all angles preserved!' }
        ],
        initState() { return { k: 1.5 }; },
        getReadout(st) { return [{ cls: 'blue', text: `Scale Factor k = ${st.k.toFixed(2)}` }, { cls: 'green', text: `Sides: (3,4,5) → (${(3 * st.k).toFixed(1)}, ${(4 * st.k).toFixed(1)}, ${(5 * st.k).toFixed(1)})` }]; },
        getSteps(st) {
          return [
            { title: '1. Verify Corresponding Angles Unchanged', formula: '∠1 = 90°, ∠2 ≈ 53.1°, ∠3 ≈ 36.9° in BOTH triangles', sub: 'Zooming a figure preserves every interior angle identically.', result: 'Angles Equal ✓' },
            { title: '2. Compute Constant Side Ratios', formula: `PQ/AB = ${(3 * st.k).toFixed(1)}/3 = ${st.k.toFixed(2)},   QR/BC = ${(4 * st.k).toFixed(1)}/4 = ${st.k.toFixed(2)}`, sub: 'All three side ratios equal k cleanly.', result: `k = ${st.k.toFixed(2)}` }
          ];
        },
        getObservation(st) { return st.k === 1 ? 'At k = 1, the triangles are BOTH Similar AND Congruent!' : `Scaling by ${st.k}× preserves all angles and multiplies every side & perimeter by ${st.k}.`; },
        renderSVG(st) {
          const s1 = 22, s2 = 22 * st.k;
          return `
            <polygon points="100,310 ${100 + 4 * s1},310 100,${310 - 3 * s1}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
            <text x="145" y="335" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">Triangle 1 (3, 4, 5)</text>
            <polygon points="340,310 ${340 + 4 * s2},310 340,${310 - 3 * s2}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.5" />
            <text x="420" y="335" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">Scaled ×${st.k.toFixed(2)} (${(3 * st.k).toFixed(1)}, ${(4 * st.k).toFixed(1)}, ${(5 * st.k).toFixed(1)})</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Scale Factor k</span><span class="ml-ctrl-val">${st.k.toFixed(2)}</span></div><input class="ml-slider" type="range" min="0.5" max="1.8" step="0.1" value="${st.k}" oninput="MathLabCore.act('k',this.value)"></div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'If △ABC ~ △DEF with scale factor AB/DE = 2/3, and BC = 8 cm, find EF (cm).',
          type: 'numeric',
          hint: '8 / EF = 2 / 3 ⇒ 2·EF = 24.',
          verify(st, ans) {
            return Number(ans) === 12
              ? { ok: true, msg: 'Exact! EF = 8 × (3/2) = 12 cm.' }
              : { ok: false, msg: 'Keep ratio order consistent: AB/DE = BC/EF ⇒ 2/3 = 8/EF ⇒ EF = 12 cm.' };
          }
        }
      },

      {
        id: '10.6.3', num: '6.3', shortTitle: 'AA / SSS / SAS Lab',
        title: '6.3 Guided Criteria for Similarity: AA, SSS & SAS Experiments',
        explore: 'Test ALL THREE NCERT similarity criteria: AA (two equal angles force the 3rd equal), SSS (three proportional sides), and SAS (two proportional sides WITH EQUAL INCLUDED ANGLE!).',
        keyTerms: 'AA Corollary, SSS Similarity, SAS Similarity (Included Angle Crucial!).',
        instruction: 'Select AA, SSS, or SAS criteria and toggle non-included angle traps.',
        formulas: [
          { eq: 'AA (~): ∠A=∠D, ∠B=∠E  |  SSS: a/d=b/e=c/f  |  SAS: a/d=b/e & INCLUDED ∠C=∠F', vars: 'Corresponding parts MUST align in vertex order!', condition: 'Assumed SSA without included angle can FAIL similarity!', example: '∠A=50°, ∠B=60° forces ∠C=70° cleanly → AA guarantees △ ~ △' }
        ],
        initState() { return { crit: 'AA', sRatio: 2, sasIncluded: true }; },
        getReadout(st) {
          const valid = st.crit !== 'SAS' || st.sasIncluded;
          return [{ cls: 'blue', text: `Criterion Tested: ${st.crit}` }, { cls: valid ? 'green' : 'rose', text: valid ? `${st.crit} Similarity Holds ✓` : 'Warning: Angle NOT Included (SSA fails!)' }];
        },
        getSteps(st) {
          if (st.crit === 'AA') return [
            { title: '1. Match Two Angle Pairs', formula: '∠A = ∠P = 55°,   ∠B = ∠Q = 65°', sub: 'Angle sum 180° automatically forces ∠C = ∠R = 60°!', result: 'AAA Match ✓' }
          ];
          if (st.crit === 'SSS') return [
            { title: '1. Check All Three Side Ratios', formula: `PQ/AB = QR/BC = PR/AC = ${st.sRatio.toFixed(1)}`, sub: 'Matching all three ratios locks shape cleanly without measuring angles separately.', result: `Ratio = ${st.sRatio.toFixed(1)}` }
          ];
          return [
            { title: '1. Verify Two Proportional Sides & Angle Position', formula: st.sasIncluded ? 'AB/PQ = BC/QR AND Included ∠B = ∠Q ✓' : 'Side ratios equal YET angle is NOT between those two sides!', sub: st.sasIncluded ? 'Included angle locks the third side proportionally!' : 'SSA is NOT a similarity guarantee!', result: st.sasIncluded ? 'SAS Holds ✓' : 'Ambiguous SSA ✗' }
          ];
        },
        getObservation(st) { return st.crit === 'SAS' && !st.sasIncluded ? 'Critical insight: equal angle MUST lie strictly BETWEEN the two proportional sides!' : `${st.crit} guarantees triangle similarity without checking remaining elements.`; },
        renderStage(st) {
          return `<div class="ml-box ml-box-blue" style="text-align:center;"><strong class="ml-box-lbl">${st.crit} Similarity Verification</strong><div>${this.getSteps(st)[0].formula}</div><div style="margin-top:6px;color:${(st.crit !== 'SAS' || st.sasIncluded) ? 'var(--ml-green)' : 'var(--ml-rose)'};font-weight:800;">${this.getReadout(st)[1].text}</div></div>`;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.crit === 'AA' ? 'active' : ''}" onclick="MathLabCore.act('crit','AA')">AA Similarity</button>
            <button class="ml-btn ${st.crit === 'SSS' ? 'active' : ''}" onclick="MathLabCore.act('crit','SSS')">SSS Similarity</button>
            <button class="ml-btn ${st.crit === 'SAS' ? 'active' : ''}" onclick="MathLabCore.act('crit','SAS')">SAS Similarity</button>
            ${st.crit === 'SSS' ? `<input class="ml-slider" type="range" min="1.2" max="3" step="0.2" value="${st.sRatio}" oninput="MathLabCore.act('sRatio',this.value)">` : ''}
            ${st.crit === 'SAS' ? `<button class="ml-btn" onclick="MathLabCore.act('sasIncluded',${!st.sasIncluded})">Toggle Included Angle: ${st.sasIncluded ? 'BETWEEN Sides ✓' : 'NOT Included (Trap)'}</button>` : ''}
          </div>`;
        },
        action(st, n, v) { st[n] = (n === 'sasIncluded') ? !!v : (n === 'sRatio' ? Number(v) : v); },
        challenge: {
          prompt: 'If in △PQR and △XYZ, PQ/XY = QR/YZ = 2 and ∠P = ∠X = 50°, are the triangles ALWAYS similar by SAS? Enter 1 for Yes, 0 for No.',
          type: 'numeric',
          hint: 'Look at the vertices: the angle BETWEEN PQ & QR is ∠Q, NOT ∠P!',
          verify(st, ans) {
            return Number(ans) === 0
              ? { ok: true, msg: 'Sharp eye! ∠P is NOT included between PQ and QR — SAS requires ∠Q = ∠Y!' }
              : { ok: false, msg: 'Common Trap! Between sides PQ & QR sits ∠Q, whereas ∠P sits opposite QR (SSA).' };
          }
        }
      },

      {
        id: '10.6.4', num: '6.4', shortTitle: 'Area Ratio k² Lab',
        title: '6.4 Area Ratio of Similar Triangles: Area₁ / Area₂ = (s₁ / s₂)²',
        explore: 'Why does doubling every side multiply triangle AREA by 4 (NOT 2)? Because BOTH base AND perpendicular height scale by k — multiplying k × k = k²!',
        keyTerms: 'Linear Scale k vs Area Scale k², Sub-Triangle Tiling.',
        instruction: 'Slide scale k = 1, 2, 3, 4 to count how many unit congruent triangles fill △ABC!',
        formulas: [
          { eq: 'Area(△1) / Area(△2) = (Side₁ / Side₂)² = k²', vars: 'k = corresponding side/altitude/median ratio', condition: 'Strictly requires △1 ~ △2 (similar triangles)', example: 'Sides ratio 3 : 5 ⇒ Area ratio 9 : 25!' }
        ],
        initState() { return { k: 3 }; },
        getReadout(st) { return [{ cls: 'blue', text: `Side Ratio = ${st.k} : 1` }, { cls: 'green', text: `Area Ratio = ${st.k}² : 1 = ${st.k * st.k} : 1` }]; },
        getSteps(st) {
          return [
            { title: '1. Scale Base AND Height by Factor k', formula: `Base = ${st.k}×b,   Height = ${st.k}×h`, sub: 'Every linear dimension (base, height, median) scales identically by k.', result: `×${st.k}` },
            { title: '2. Multiply Into Area Formula ½ × Base × Height', formula: `New Area = ½(${st.k}b)(${st.k}h) = ${st.k}² · (½bh) = ${st.k * st.k} × Base Area`, sub: `Count ${st.k * st.k} small congruent unit triangles filling the enlarged triangle!`, result: `${st.k * st.k}× Area` }
          ];
        },
        getObservation(st) { return `Side scaled ×${st.k} creates ${st.k * st.k} unit sub-triangles inside — proving k² scaling visually!`; },
        renderSVG(st) {
          const k = st.k, W = 220, H = 190, bx = 230, by = 300;
          let svg = `<polygon points="${bx + W / 2},${by - H} ${bx},${by} ${bx + W},${by}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />`;
          for (let r = 1; r < k; r++) {
            const f = r / k;
            const y = by - H * (1 - f);
            const xl = (bx + W / 2) - (W / 2) * f, xr = (bx + W / 2) + (W / 2) * f;
            svg += `<line x1="${xl}" y1="${y}" x2="${xr}" y2="${y}" stroke="var(--ml-orange)" stroke-width="1.5" />`;
          }
          svg += `<text x="${bx + W / 2}" y="${by + 28}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-green)">Side k = ${k} → ${k * k} Unit Triangles (Area ×${k * k})</text>`;
          return svg;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Scale k</span><span class="ml-ctrl-val">${st.k}</span></div><input class="ml-slider" type="range" min="1" max="5" value="${st.k}" oninput="MathLabCore.act('k',this.value)"></div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Areas of two similar triangles are 64 cm² and 121 cm². If EF = 15.4 cm (corresponding to BC), find BC (cm).',
          type: 'numeric',
          hint: 'Take √(64/121) = 8/11, so BC / 15.4 = 8 / 11.',
          verify(st, ans) {
            return Math.abs(Number(ans) - 11.2) <= 0.05
              ? { ok: true, msg: 'Exact! Side ratio = √(64/121) = 8/11 ⇒ BC = (8/11) × 15.4 = 11.2 cm.' }
              : { ok: false, msg: 'Remember side ratio equals the SQUARE ROOT of area ratio: 8/11 × 15.4 = 11.2 cm.' };
          }
        }
      },

      {
        id: '10.6.5', num: '6.5', shortTitle: 'Pythagoras Explorer',
        title: '6.5 Pythagoras Theorem & Converse (Geometric Squares on 3 Sides)',
        explore: 'Compare the geometric squares built on legs a, b and longest side c! When ∠C = 90°, Area(Square a) + Area(Square b) ALWAYS equals Area(Square c).',
        keyTerms: 'Pythagoras Theorem a² + b² = c², Converse Test (Is ∠C = 90°?).',
        instruction: 'Vary legs a and b or test converse triplets (e.g. 6, 8, 10 vs 6, 8, 11).',
        formulas: [
          { eq: 'a² + b² = c²  (iff triangle has 90° opposite c)', vars: 'a, b = legs; c = longest side (hypotenuse)', condition: 'If a² + b² ≠ c², triangle is NOT right-angled!', example: 'Sides (7, 24, 25): 49 + 576 = 625 = 25² ⇒ Right Angle at 90° ✓' }
        ],
        initState() { return { a: 3, b: 4 }; },
        getReadout(st) {
          const c = Math.sqrt(st.a * st.a + st.b * st.b);
          return [
            { cls: 'blue', text: `a² + b² = ${st.a * st.a} + ${st.b * st.b} = ${st.a * st.a + st.b * st.b}` },
            { cls: 'green', text: `c = ${Number.isInteger(c) ? c : c.toFixed(2)}` }
          ];
        },
        getSteps(st) {
          const a2 = st.a * st.a, b2 = st.b * st.b, c2 = a2 + b2, c = Math.sqrt(c2);
          return [
            { title: '1. Construct Squares on Both Legs', formula: `Square(a) = ${st.a}² = ${a2},   Square(b) = ${st.b}² = ${b2}`, sub: 'Two perpendicular squares contribute area a² + b².', result: `${a2 + b2}` },
            { title: '2. Equate to Hypotenuse Square c² & Solve c', formula: `c² = ${c2}  ⇒  c = √${c2} ≈ ${Number.isInteger(c) ? c : c.toFixed(3)}`, sub: 'Verify converse: only sides obeying a² + b² = c² hold a 90° corner.', result: `c ≈ ${Number.isInteger(c) ? c : c.toFixed(2)}` }
          ];
        },
        getObservation(st) { return `Square areas ${st.a * st.a} + ${st.b * st.b} match hypotenuse square ${st.a * st.a + st.b * st.b} cleanly!`; },
        renderSVG(st) {
          const sc = 22, x0 = 260, y0 = 270, w = st.b * sc, h = st.a * sc;
          return `
            <polygon points="${x0},${y0} ${x0 + w},${y0} ${x0},${y0 - h}" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="2.5" />
            <rect x="${x0}" y="${y0}" width="${w}" height="${w}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="1.8" opacity="0.65" />
            <rect x="${x0 - h}" y="${y0 - h}" width="${h}" height="${h}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="1.8" opacity="0.65" />
            <text x="${x0 - h / 2}" y="${y0 - h / 2}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">a²=${st.a * st.a}</text>
            <text x="${x0 + w / 2}" y="${y0 + Math.min(80, w / 2)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">b²=${st.b * st.b}</text>
            <text x="${x0 + w / 2 + 12}" y="${y0 - h / 2 - 6}" font-size="13" font-weight="800" fill="var(--ml-green)">c² = ${st.a * st.a + st.b * st.b}</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>Leg a</span><span class="ml-ctrl-val">${st.a}</span></div>
            <input class="ml-slider" type="range" min="2" max="7" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
            <div class="ml-ctrl-label"><span>Leg b</span><span class="ml-ctrl-val">${st.b}</span></div>
            <input class="ml-slider" type="range" min="2" max="7" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'A ladder 10 m long reaches a window 8 m above the ground. How far (m) is the foot of the ladder from the wall?',
          type: 'numeric',
          hint: 'Hypotenuse c = 10, leg a = 8 ⇒ b = √(10² − 8²).',
          verify(st, ans) {
            return Number(ans) === 6
              ? { ok: true, msg: 'Exact! b = √(100 − 64) = √36 = 6 m!' }
              : { ok: false, msg: 'Ladder length 10 m is the HYPOTENUSE c, not a leg — subtract c² − a² = 100 − 64 = 36 ⇒ 6 m.' };
          }
        }
      },

      {
        id: '10.6.6', num: '6.6', shortTitle: 'Proof Tutor (BPT & Pyth)',
        title: '6.6 Geometry Proof Tutor: Theorem 6.1 (BPT) & Theorem 6.8 (Pythagoras)',
        explore: 'Follow formal NCERT proofs step-by-step: Given → To Prove → Construction → Statements & Justifications → Interactive Reasoning Check!',
        keyTerms: 'Theorem 6.1 BPT Proof, Theorem 6.8 Pythagoras Similarity Proof.',
        instruction: 'Choose Theorem 6.1 or 6.8, reveal proof steps sequentially, and test the reasoning check!',
        formulas: [
          { eq: 'Theorem 6.1 (BPT): DE ∥ BC ⇒ AD/DB = AE/EC   |   Theorem 6.8: AB² + BC² = AC²', vars: 'Also AB² = AD·AC and BC² = CD·AC along altitude BD ⊥ AC', condition: 'Theorem proofs proceed Given → To Prove → Construction → Statements → Reasoned Conclusion.', example: 'Area(△BDE) = Area(△CDE) shares same base DE between parallels DE ∥ BC.' }
        ],
        initState() { return { thm: 'bpt' }; },
        getReadout(st) { return [{ cls: 'blue', text: st.thm === 'bpt' ? 'Theorem 6.1: Basic Proportionality' : 'Theorem 6.8: Pythagoras via Similarity' }]; },
        getSteps(st) {
          return st.thm === 'bpt'
            ? [
                { title: 'Given & Construction', formula: 'DE ∥ BC in △ABC; draw DM ⊥ AC, EN ⊥ AB; join BE & CD', sub: 'Altitudes let us express areas of △ADE, △BDE, and △CDE cleanly.', result: 'Setup' },
                { title: 'Key Area Identity & Conclusion', formula: 'Area(△BDE) = Area(△CDE) (same base DE, same parallels DE∥BC) ⇒ AD/DB = AE/EC', sub: 'Comparing Area(△ADE)/Area(△BDE) with Area(△ADE)/Area(△CDE) yields exact equality!', result: 'Proved ✓' }
              ]
            : [
                { title: 'Given & Construction', formula: '∠B = 90° in △ABC; draw altitude BD ⊥ AC', sub: 'Splits △ABC into two sub-triangles △ADB and △BDC.', result: 'Setup' },
                { title: 'Similarity & Sum Equations', formula: '△ADB ~ △ABC ⇒ AD·AC = AB²;   △BDC ~ △ABC ⇒ CD·AC = BC² ⇒ AB² + BC² = AC(AD + DC) = AC²', sub: 'Adding the two similarity equations proves AB² + BC² = AC²!', result: 'Proved ✓' }
              ];
        },
        getObservation(st) { return 'Never skip justifications (parallels for equal area in BPT; AA similarity in Pythagoras proof)!'; },
        renderStage(st, core, H) {
          if (!global.Class10Engine) return '';
          if (st.thm === 'bpt') {
            return global.Class10Engine.renderProofWidget('10.6.6_bpt', {
              title: 'Theorem 6.1 — Basic Proportionality Theorem (Thales)',
              given: '△ABC with line DE parallel to BC intersecting AB at D and AC at E',
              toProve: 'AD / DB = AE / EC',
              construction: 'Join BE and CD; draw DM ⊥ AC and EN ⊥ AB.',
              steps: [
                { stmt: 'Area(△ADE) / Area(△BDE) = (½·AD·EN) / (½·DB·EN) = AD / DB', reason: 'Both triangles share identical altitude EN perpendicular to line AB.' },
                { stmt: 'Area(△ADE) / Area(△CDE) = (½·AE·DM) / (½·EC·DM) = AE / EC', reason: 'Both triangles share identical altitude DM perpendicular to line AC.' },
                { stmt: 'Area(△BDE) = Area(△CDE)', reason: 'Triangles on the SAME base DE and between the SAME parallel lines DE ∥ BC have equal areas!' },
                { stmt: 'Therefore AD / DB = AE / EC', reason: 'Left-hand ratios share equal numerators and equal denominators.' }
              ],
              check: {
                prompt: 'Which geometric theorem justifies Step 3: Area(△BDE) = Area(△CDE)?',
                options: [
                  'Triangles on same base & between same parallel lines (DE ∥ BC) have equal area',
                  '△BDE and △CDE are always congruent by SSS'
                ],
                correct: 0,
                okMsg: 'Exact! Same base DE + equal perpendicular height between DE ∥ BC guarantees equal area even when shapes differ!',
                badMsg: 'They do NOT need equal side lengths (not SSS congruent); they share equal base DE and equal height between parallels!'
              }
            }, H);
          }
          return global.Class10Engine.renderProofWidget('10.6.6_pyth', {
            title: 'Theorem 6.8 — Pythagoras Theorem via AA Similarity',
            given: 'Right triangle △ABC with ∠B = 90°',
            toProve: 'AC² = AB² + BC²',
            construction: 'Draw altitude BD ⊥ AC.',
            steps: [
              { stmt: '△ADB ~ △ABC (both share ∠A and a 90° angle) ⇒ AD / AB = AB / AC ⇒ AB² = AD · AC', reason: 'AA similarity gives proportional corresponding sides.' },
              { stmt: '△BDC ~ △ABC (both share ∠C and a 90° angle) ⇒ CD / BC = BC / AC ⇒ BC² = CD · AC', reason: 'AA similarity on the second right sub-triangle.' },
              { stmt: 'Adding equations: AB² + BC² = AD·AC + CD·AC = AC(AD + DC) = AC · AC = AC²', reason: 'Point D lies between A and C, so AD + DC = AC.' }
            ],
            check: {
              prompt: 'Why is altitude BD ⊥ AC crucial in the construction step?',
              options: [
                'A 90° altitude creates two smaller right triangles BOTH AA-similar to original △ABC',
                'Because BD always bisects hypotenuse AC into exact halves'
              ],
              correct: 0,
              okMsg: 'Exact! BD cuts AC unequally in general, yet 90° creates two AA-similar sub-triangles cleanly!',
              badMsg: 'Altitude BD only bisects AC in an isosceles right triangle — in general it creates AA similarity!'
            }
          }, H);
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.thm === 'bpt' ? 'active' : ''}" onclick="MathLabCore.act('thm','bpt')">Theorem 6.1 (BPT)</button>
            <button class="ml-btn ${st.thm === 'pyth' ? 'active' : ''}" onclick="MathLabCore.act('thm','pyth')">Theorem 6.8 (Pythagoras)</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'In Theorem 6.8’s proof (right triangle △ABC at B, altitude BD ⊥ AC), if AD = 4 cm and AC = 9 cm, what is AB (cm)?',
          type: 'numeric',
          hint: 'Use AB² = AD × AC = 4 × 9.',
          verify(st, ans) {
            return Number(ans) === 6
              ? { ok: true, msg: 'Exact! AB² = 4 × 9 = 36 ⇒ AB = 6 cm!' }
              : { ok: false, msg: 'Recall Step 1 of Theorem 6.8: AB² = AD · AC = 4 × 9 = 36 ⇒ AB = 6 cm.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-6', Ch10_6);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_6;
})(typeof window !== 'undefined' ? window : globalThis);
