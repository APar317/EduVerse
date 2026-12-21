/**
 * Class 10 — Part II, Chapter 8: Introduction to Trigonometry (CBSE/NCERT)
 * 5 Interactive Labs: Dynamic Right Triangle (O/A/H), 6 Ratios + Similarity Invariance, Standard Angles 0-90°, Identity Proof, Ratio Conversion
 */
(function (global) {
  'use strict';

  const STD_TABLE = {
    0:  { sin: '0',     cos: '1',     tan: '0',       csc: 'Undefined', sec: '1',       cot: 'Undefined' },
    30: { sin: '1/2',   cos: '√3/2',  tan: '1/√3',    csc: '2',         sec: '2/√3',    cot: '√3' },
    45: { sin: '1/√2',  cos: '1/√2',  tan: '1',       csc: '√2',        sec: '√2',      cot: '1' },
    60: { sin: '√3/2',  cos: '1/2',   tan: '√3',      csc: '2/√3',      sec: '2',       cot: '1/√3' },
    90: { sin: '1',     cos: '0',     tan: 'Undefined', csc: '1',       sec: 'Undefined', cot: '0' }
  };

  const Ch10_8 = {
    num: 8, displayNum: 8, grade: 10, part: 2,
    title: 'Introduction to Trigonometry',
    subtitle: 'Opposite/Adjacent/Hypotenuse Explorer, 6 Ratios, Exact 0°–90° Values, Algebraic Identity Proofs & Conversions',
    icon: '📏',
    modules: [
      {
        id: '10.8.1', num: '8.1', shortTitle: 'Right Triangle O/A/H',
        title: '8.1 Interactive Right Triangle: Opposite, Adjacent & Hypotenuse',
        explore: 'Switching reference angle from A to C SWAPS Opposite and Adjacent sides while Hypotenuse ALWAYS stays opposite 90°! Change scale factor k or θ to inspect all 6 ratios.',
        keyTerms: 'Opposite (P), Adjacent (B), Hypotenuse (H), Sin/Cos/Tan/Csc/Sec/Cot.',
        instruction: 'Adjust base b, height p, or toggle Focus Angle (θ vs Complement 90°−θ) to see P and B labels swap!',
        formulas: [
          { eq: 'sin θ = P/H,  cos θ = B/H,  tan θ = P/B  |  csc = H/P, sec = H/B, cot = B/P', vars: 'P = side opposite θ, B = side adjacent to θ, H = hypotenuse', condition: '90° right triangle required; 0° < θ < 90°', example: 'In 3-4-5 triangle: sin θ = 3/5 = 0.60, cos θ = 4/5 = 0.80, tan θ = 3/4 = 0.75' }
        ],
        initState() { return { opp: 3, adj: 4, focusTop: false }; },
        getReadout(st) {
          const P = st.focusTop ? st.adj : st.opp;
          const B = st.focusTop ? st.opp : st.adj;
          const H = Math.hypot(P, B);
          const ang = (Math.atan2(P, B) * 180 / Math.PI).toFixed(1);
          return [
            { cls: 'blue', text: `θ ≈ ${ang}° | P=${P}, B=${B}, H=${Number.isInteger(H) ? H : H.toFixed(2)}` },
            { cls: 'green', text: `sin=${(P / H).toFixed(3)}, cos=${(B / H).toFixed(3)}, tan=${(P / B).toFixed(3)}` }
          ];
        },
        getSteps(st) {
          const P = st.focusTop ? st.adj : st.opp, B = st.focusTop ? st.opp : st.adj;
          const H2 = P * P + B * B, H = Math.sqrt(H2);
          const hStr = Number.isInteger(H) ? String(H) : `√${H2} (${H.toFixed(2)})`;
          return [
            { title: '1. Identify Opposite (P) & Adjacent (B) Relative to Active Angle', formula: st.focusTop ? `Focus at Top Angle: Opposite = Bottom (${P}), Adjacent = Vertical (${B})` : `Focus at Base Angle: Opposite = Vertical (${P}), Adjacent = Bottom (${B})`, sub: 'Hypotenuse stays opposite 90° regardless of which acute angle is chosen.', result: `P=${P}, B=${B}` },
            { title: '2. Compute Hypotenuse via Pythagoras', formula: `H = √(${P}² + ${B}²) = √${H2} = ${hStr}`, sub: 'Exact side triplet unlocks all 6 ratios.', result: `H = ${hStr}` },
            { title: '3. Compute All 6 Trigonometric Ratios', formula: `sin=${(P / H).toFixed(3)}, cos=${(B / H).toFixed(3)}, tan=${(P / B).toFixed(3)}  |  csc=${(H / P).toFixed(2)}, sec=${(H / B).toFixed(2)}, cot=${(B / P).toFixed(2)}`, sub: 'Notice sin(A) = cos(C) — co-function complementarity!', result: '6 Ratios Computed ✓' }
          ];
        },
        getObservation(st) { return st.focusTop ? 'Switching focus to the top angle turns cos(base) into sin(top) cleanly!' : 'Toggle Focus Angle to Top to watch Opposite and Adjacent swap automatically!'; },
        renderSVG(st) {
          const sc = 30, x0 = 200, y0 = 310, bw = st.adj * sc, ph = st.opp * sc;
          const colVert = st.focusTop ? 'var(--ml-blue)' : 'var(--ml-orange)';
          const colHorz = st.focusTop ? 'var(--ml-orange)' : 'var(--ml-blue)';
          return `
            <polygon points="${x0},${y0} ${x0 + bw},${y0} ${x0},${y0 - ph}" fill="var(--ml-blue-soft)" stroke="var(--ml-sub)" stroke-width="2" />
            <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - ph}" stroke="${colVert}" stroke-width="4" />
            <line x1="${x0}" y1="${y0}" x2="${x0 + bw}" y2="${y0}" stroke="${colHorz}" stroke-width="4" />
            <line x1="${x0}" y1="${y0 - ph}" x2="${x0 + bw}" y2="${y0}" stroke="var(--ml-green)" stroke-width="3.5" />
            <text x="${x0 - 14}" y="${y0 - ph / 2}" text-anchor="end" font-size="12.5" font-weight="800" fill="${colVert}">${st.focusTop ? 'Adj (B)' : 'Opp (P)'} = ${st.opp}</text>
            <text x="${x0 + bw / 2}" y="${y0 + 22}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${colHorz}">${st.focusTop ? 'Opp (P)' : 'Adj (B)'} = ${st.adj}</text>
            <text x="${x0 + bw / 2 + 16}" y="${y0 - ph / 2 - 8}" font-size="12.5" font-weight="800" fill="var(--ml-green)">Hyp (H) = ${Math.hypot(st.opp, st.adj).toFixed(2)}</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>Vertical Side</span><span class="ml-ctrl-val">${st.opp}</span></div>
            <input class="ml-slider" type="range" min="3" max="8" value="${st.opp}" oninput="MathLabCore.act('opp',this.value)">
            <div class="ml-ctrl-label"><span>Base Side</span><span class="ml-ctrl-val">${st.adj}</span></div>
            <input class="ml-slider" type="range" min="3" max="10" value="${st.adj}" oninput="MathLabCore.act('adj',this.value)">
            <button class="ml-btn active" onclick="MathLabCore.act('focusTop',${!st.focusTop})">${st.focusTop ? 'Active θ: Top Corner (Swap!)' : 'Active θ: Bottom-Right Corner'}</button>
          </div>`;
        },
        action(st, n, v) { st[n] = (n === 'focusTop') ? !!v : Number(v); },
        challenge: {
          prompt: 'If sin A = 3 / 5 in a right triangle, what is exact cos A (as decimal 0.x)?',
          type: 'numeric',
          hint: 'P = 3, H = 5 ⇒ B = √(5² − 3²) = 4 ⇒ cos A = B/H = 4/5.',
          verify(st, ans) {
            return Math.abs(Number(ans) - 0.8) <= 0.02
              ? { ok: true, msg: 'Exact! Base = 4 so cos A = 4/5 = 0.8!' }
              : { ok: false, msg: 'Find missing adjacent leg first using Pythagoras: √(5² − 3²) = 4 ⇒ cos A = 4/5 = 0.8.' };
          }
        }
      },

      {
        id: '10.8.2', num: '8.2', shortTitle: 'Size Invariance',
        title: '8.2 Ratio Invariance Under Scaling (Why Ratios Depend ONLY on Angle θ)',
        explore: 'Scale a right triangle up by k = 1, 2, 3! All sides multiply by k, yet k cancels out cleanly in Opposite/Hypotenuse — proving trigonometric ratios depend ONLY on angle θ, never triangle size!',
        keyTerms: 'AA Similarity Invariance, k·P / k·H = P / H, sin²θ + cos²θ.',
        instruction: 'Slide Size Multiplier k from 1× to 3× while holding θ = 37° constant.',
        formulas: [
          { eq: 'sin θ = (k·P)/(k·H) = P/H   |   tan θ = (k·P)/(k·B) = P/B', vars: 'k > 0 is any uniform triangle scaling factor', condition: 'Trig ratios depend strictly on angle θ — NEVER on triangle size!', example: 'A 3-4-5 triangle and 30-40-50 triangle have identical sin, cos, tan!' }
        ],
        initState() { return { k: 2 }; },
        getReadout(st) { return [{ cls: 'blue', text: `Triangle Scale: ${st.k.toFixed(1)}×` }, { cls: 'green', text: `sin θ = ${3 * st.k} / ${5 * st.k} = 3/5 = 0.600 (LOCKED!)` }]; },
        getSteps(st) {
          return [
            { title: '1. Scale Every Side by Factor k', formula: `P = 3×${st.k} = ${(3 * st.k).toFixed(1)},  B = 4×${st.k} = ${(4 * st.k).toFixed(1)},  H = 5×${st.k} = ${(5 * st.k).toFixed(1)}`, sub: 'AA similarity enlarges the triangle while preserving acute angle θ.', result: `×${st.k}` },
            { title: '2. Cancel Common Scale Factor k in Ratio', formula: `sin θ = (${(3 * st.k).toFixed(1)}) / (${(5 * st.k).toFixed(1)}) = 3 / 5 = 0.600`, sub: 'Scale factor k cancels cleanly in every fraction!', result: '0.600 Invariant ✓' }
          ];
        },
        getObservation(st) { return `Doubling or tripling triangle size multiplies numerator and denominator equally — locking sin θ = 0.600!`; },
        renderStage(st) { return `<div class="ml-box ml-box-blue" style="text-align:center;"><strong class="ml-box-lbl">Scale k = ${st.k.toFixed(1)}×</strong><div>sin θ = ${(3 * st.k).toFixed(1)} / ${(5 * st.k).toFixed(1)} = <strong>0.600</strong> &bull; cos θ = ${(4 * st.k).toFixed(1)} / ${(5 * st.k).toFixed(1)} = <strong>0.800</strong></div></div>`; },
        renderControls(st) { return `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Scale Factor k</span><span class="ml-ctrl-val">${st.k.toFixed(1)}</span></div><input class="ml-slider" type="range" min="1" max="3" step="0.5" value="${st.k}" oninput="MathLabCore.act('k',this.value)"></div>`; },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'If a right triangle’s three sides are all multiplied by 5, by what factor does tan θ change? (Enter scale multiplier, e.g. 1 if unchanged)',
          type: 'numeric',
          hint: '(5·P) / (5·B) = P / B.',
          verify(st, ans) {
            return Number(ans) === 1
              ? { ok: true, msg: 'Exact! Multiplying all sides by 5 cancels in P/B — factor is 1 (completely unchanged)!' }
              : { ok: false, msg: '5 cancels out from both Opposite and Adjacent: (5P)/(5B) = P/B ⇒ unchanged (1×).' };
          }
        }
      },

      {
        id: '10.8.3', num: '8.3', shortTitle: 'Standard Angles 0°–90°',
        title: '8.3 Exact Standard Values Explorer (0°, 30°, 45°, 60°, 90°)',
        explore: 'Discover the exact surds behind standard angles: 45°-45°-90° isosceles triangle (1, 1, √2) and equilateral-half 30°-60°-90° triangle (1, √3, 2)! Also see why dividing by 0 makes tan 90° Undefined.',
        keyTerms: 'Exact Surds (√3/2, 1/√2), 30-60-90 Half-Equilateral, 45-45-90 Isosceles, Division by 0.',
        instruction: 'Pick 0°, 30°, 45°, 60°, or 90° to view exact rational/surd ratios and geometric derivation.',
        formulas: [
          { eq: 'sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2', vars: 'Recall pattern √0/2, √1/2, √2/2, √3/2, √4/2', condition: 'Never divide by 0 (tan 90° and csc 0° are Undefined)', example: 'sin 30° + cos 60° = 1/2 + 1/2 = 1' }
        ],
        initState() { return { deg: 30 }; },
        getReadout(st) { const r = STD_TABLE[st.deg]; return [{ cls: 'blue', text: `θ = ${st.deg}°` }, { cls: 'green', text: `sin=${r.sin}, cos=${r.cos}, tan=${r.tan}` }]; },
        getSteps(st) {
          const r = STD_TABLE[st.deg];
          const why = st.deg === 45 ? 'Isosceles right triangle (1, 1, √2): opposite = adjacent ⇒ tan 45° = 1.' : st.deg === 30 || st.deg === 60 ? 'Cutting an equilateral triangle (side 2) in half leaves legs 1 and √3 with hypotenuse 2!' : 'Degenerate triangle limit where zero leg collapses division by 0.';
          return [
            { title: `1. Geometric Basis for ${st.deg}°`, formula: why, sub: 'Exact algebraic ratios come directly from symmetry, not calculator rounding!', result: `${st.deg}°` },
            { title: '2. All 6 Exact Standard Values', formula: `sin=${r.sin}, cos=${r.cos}, tan=${r.tan} | csc=${r.csc}, sec=${r.sec}, cot=${r.cot}`, sub: 'Notice sin decreases/increases opposite to cos (cos θ = sin(90° − θ)).', result: r.sin }
          ];
        },
        getObservation(st) { return this.getSteps(st)[0].formula; },
        renderStage(st) {
          const r = STD_TABLE[st.deg];
          return `
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
              ${Object.entries(r).map(([k, v]) => `<div class="ml-box ml-box-blue" style="text-align:center;"><strong>${k} ${st.deg}°</strong><div style="font-size:1.1rem;font-weight:800;color:var(--ml-green);">${v}</div></div>`).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><div class="ml-btn-row">${[0, 30, 45, 60, 90].map(d => `<button class="ml-btn ${st.deg === d ? 'active' : ''}" onclick="MathLabCore.act('deg',${d})">${d}°</button>`).join('')}</div></div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Evaluate exact value: 2·tan²45° + cos²30° − sin²60°.',
          type: 'numeric',
          hint: 'tan 45° = 1, while cos 30° = sin 60° = √3/2 — so their squares cancel!',
          verify(st, ans) {
            return Math.abs(Number(ans) - 2) <= 0.01
              ? { ok: true, msg: 'Exact! 2(1)² + (√3/2)² − (√3/2)² = 2!' }
              : { ok: false, msg: 'Remember cos 30° = sin 60° = √3/2, so cos²30° − sin²60° = 0, leaving 2(1)² = 2.' };
          }
        }
      },

      {
        id: '10.8.4', num: '8.4', shortTitle: 'Identity Proofs',
        title: '8.4 Algebraic Proof of Trigonometric Identities (Pythagoras LHS → RHS)',
        explore: 'Never confuse testing 1 angle with PROVING an identity! Derive ALL three NCERT identities symbolically right from P² + B² = H²!',
        keyTerms: 'sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = csc²θ.',
        instruction: 'Choose one of the 3 Pythagorean Identities and step through its formal algebraic proof.',
        formulas: [
          { eq: 'sin²θ + cos²θ = 1   |   sec²θ − tan²θ = 1   |   cosec²θ − cot²θ = 1', vars: 'Derived by dividing P² + B² = H² by H², B², and P²', condition: 'Never write sec² − tan² = −1; remember 1 + tan² = sec²!', example: '9 sec²A − 9 tan²A = 9(sec²A − tan²A) = 9(1) = 9' }
        ],
        initState() { return { id: 'sin2' }; },
        getReadout(st) { return [{ cls: 'purple', text: st.id === 'sin2' ? 'sin²θ + cos²θ = 1' : st.id === 'tan2' ? '1 + tan²θ = sec²θ' : '1 + cot²θ = csc²θ' }]; },
        getSteps(st) {
          if (st.id === 'sin2') return [
            { title: '1. Start With Pythagoras Theorem in Right △', formula: 'P² + B² = H²', sub: 'True identically for EVERY right triangle with angle θ.', result: 'Pythagoras' },
            { title: '2. Divide EVERY Term by H²', formula: '(P/H)² + (B/H)² = H² / H²  ⇒  sin²θ + cos²θ = 1 ✓', sub: 'H > 0 never vanishes — algebraic division proves exact equality ∀ θ!', result: 'LHS = RHS = 1' }
          ];
          if (st.id === 'tan2') return [
            { title: '1. Start With P² + B² = H² & Divide by B²', formula: '(P/B)² + (B/B)² = (H/B)²', sub: 'Valid wherever Adjacent B ≠ 0 (θ ≠ 90°).', result: 'Divided by B²' },
            { title: '2. Substitute Ratios', formula: 'tan²θ + 1 = sec²θ ✓', sub: 'Proves sec²θ − tan²θ = 1 algebraically!', result: 'Proved ✓' }
          ];
          return [
            { title: '1. Divide P² + B² = H² by P² (θ ≠ 0°)', formula: '(P/P)² + (B/P)² = (H/P)²  ⇒  1 + cot²θ = csc²θ ✓', sub: 'Proves csc²θ − cot²θ = 1 universally.', result: 'Proved ✓' }
          ];
        },
        getObservation(st) { return 'Every fundamental trigonometric identity is just Pythagoras P² + B² = H² divided by H², B², or P²!'; },
        renderStage(st, core, H) {
          if (!global.Class10Engine) return '';
          return global.Class10Engine.renderProofWidget('10.8.4_' + st.id, {
            title: st.id === 'sin2' ? 'Prove sin²θ + cos²θ = 1' : st.id === 'tan2' ? 'Prove 1 + tan²θ = sec²θ' : 'Prove 1 + cot²θ = csc²θ',
            given: 'Right triangle with Opposite P, Adjacent B, Hypotenuse H > 0',
            toProve: this.getReadout(st)[0].text,
            steps: [
              { stmt: 'P² + B² = H²', reason: 'By Pythagoras Theorem in right-angled triangle.' },
              { stmt: st.id === 'sin2' ? 'Divide by H²: (P/H)² + (B/H)² = 1' : st.id === 'tan2' ? 'Divide by B²: (P/B)² + 1 = (H/B)²' : 'Divide by P²: 1 + (B/P)² = (H/P)²', reason: 'Division of equal quantities by non-zero square preserves equality.' },
              { stmt: this.getReadout(st)[0].text, reason: 'Substitute trigonometric ratio definitions directly.' }
            ],
            check: {
              prompt: 'Why is plugging in θ = 30° alone NOT a complete proof of sin²θ + cos²θ = 1?',
              options: [
                'Testing 1 angle checks only 1 point; dividing P² + B² = H² proves it for ALL angles!',
                '30° fails sin²θ + cos²θ = 1'
              ],
              correct: 0,
              okMsg: 'Exact! A numerical example verifies 1 case; algebraic derivation from P² + B² = H² proves every valid θ!',
              badMsg: 'At 30°, (1/2)² + (√3/2)² = 1/4 + 3/4 = 1 works too — yet an identity requires universal algebraic proof.'
            }
          }, H);
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.id === 'sin2' ? 'active' : ''}" onclick="MathLabCore.act('id','sin2')">sin²θ + cos²θ = 1</button>
            <button class="ml-btn ${st.id === 'tan2' ? 'active' : ''}" onclick="MathLabCore.act('id','tan2')">1 + tan²θ = sec²θ</button>
            <button class="ml-btn ${st.id === 'cot2' ? 'active' : ''}" onclick="MathLabCore.act('id','cot2')">1 + cot²θ = csc²θ</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'Evaluate cleanly using identities: 9·sec²A − 9·tan²A = ?',
          type: 'numeric',
          hint: 'Factor 9: 9(sec²A − tan²A), where 1 + tan²A = sec²A ⇒ sec²A − tan²A = 1.',
          verify(st, ans) {
            return Number(ans) === 9
              ? { ok: true, msg: 'Exact! 9(sec²A − tan²A) = 9(1) = 9!' }
              : { ok: false, msg: 'Factor 9 out first: 9 × (sec²A − tan²A) = 9 × 1 = 9 (NOT 1 or 0!).' };
          }
        }
      },

      {
        id: '10.8.5', num: '8.5', shortTitle: 'Ratio Conversion',
        title: '8.5 Guided Ratio Conversion & Complementary Angles (90° − θ)',
        explore: 'Convert any given trig ratio (e.g. tan A = 4/3 or cot A = 12/5) into ALL other 5 ratios via Pythagoras and identities!',
        keyTerms: 'Ratio-to-Triangle Reconstruction, Reciprocal Identities.',
        instruction: 'Choose a starting ratio to step through missing-side Pythagoras reconstruction.',
        formulas: [
          { eq: 'H² = P² + B²   |   cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ', vars: 'tan θ = sin θ / cos θ,  cot θ = cos θ / sin θ', condition: 'Always check whether given ratio is Opp/Hyp or Adj/Hyp before using Pythagoras!', example: 'cos A = 8/17 ⇒ B=8, H=17 ⇒ P = √(289 − 64) = 15 ⇒ tan A = 15/8' }
        ],
        initState() { return { preset: 0 }; },
        presets: [
          { given: 'tan A = 4/3', p: 4, b: 3, h: 5, ans: 'sin A = 4/5, cos A = 3/5, sec A = 5/3' },
          { given: 'sin A = 5/13', p: 5, b: 12, h: 13, ans: 'cos A = 12/13, tan A = 5/12' },
          { given: 'sec θ = 13/12', p: 5, b: 12, h: 13, ans: 'cos θ = 12/13, sin θ = 5/13, cot θ = 12/5' }
        ],
        getReadout(st) { const pr = this.presets[st.preset]; return [{ cls: 'blue', text: pr.given }, { cls: 'green', text: pr.ans }]; },
        getSteps(st) {
          const pr = this.presets[st.preset];
          return [
            { title: '1. Map Given Fraction to Right-Triangle Sides', formula: `${pr.given} ⇒ P=${pr.p}, B=${pr.b}, H=${pr.h}`, sub: 'Solve missing side via H² = P² + B².', result: `(${pr.p}, ${pr.b}, ${pr.h})` },
            { title: '2. Read Remaining Trigonometric Ratios', formula: pr.ans, sub: 'Combine P, B, H cleanly.', result: 'Converted ✓' }
          ];
        },
        getObservation(st) { return this.presets[st.preset].ans; },
        renderStage(st) { const pr = this.presets[st.preset]; return `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">Given: ${pr.given}</strong><div>Triangle Sides: P = ${pr.p}, B = ${pr.b}, H = ${pr.h}</div><div style="margin-top:6px;color:var(--ml-green);font-weight:800;">${pr.ans}</div></div>`; },
        renderControls(st) { return `<div class="ml-ctrl-group">${this.presets.map((p, i) => `<button class="ml-btn ${st.preset === i ? 'active' : ''}" onclick="MathLabCore.act('preset',${i})">${p.given}</button>`).join('')}</div>`; },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'If cos A = 8 / 17, what is exact tan A as a simplified decimal (15 / 8 = 1.875)?',
          type: 'numeric',
          hint: 'B = 8, H = 17 ⇒ P = √(17² − 8²) = √(289 − 64) = √225 = 15.',
          verify(st, ans) {
            return Math.abs(Number(ans) - 1.875) <= 0.02
              ? { ok: true, msg: 'Exact! P = 15, so tan A = 15/8 = 1.875!' }
              : { ok: false, msg: 'Find P = √(17² − 8²) = 15 first, then divide P/B = 15/8 = 1.875.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-8', Ch10_8);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_8;
})(typeof window !== 'undefined' ? window : globalThis);
