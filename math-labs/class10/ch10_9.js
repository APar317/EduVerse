/**
 * Class 10 — Part II, Chapter 9: Some Applications of Trigonometry (CBSE/NCERT)
 * 4 Interactive Labs: Height & Distance Lab, Elevation vs Depression, Building Height Calculator, Real-Life Scenes
 */
(function (global) {
  'use strict';

  const Ch10_9 = {
    num: 9, displayNum: 9, grade: 10, part: 2,
    title: 'Some Applications of Trigonometry',
    subtitle: 'Line of Sight, Angle of Elevation vs Depression (Horizontal Reference!), Building Heights & Shadows',
    icon: '🗼',
    modules: [
      {
        id: '10.9.1', num: '9.1', shortTitle: 'Height & Distance Lab',
        title: '9.1 Height & Distance Laboratory (Horizontal Ground + Line of Sight)',
        explore: 'Observe how standing further away from a tower or raising eye angle θ builds a right triangle whose Opposite = Tower Height (minus observer eye height!) and Adjacent = Horizontal Distance!',
        keyTerms: 'Line of Sight, Horizontal Level, Angle of Elevation θ, Tangent Ratio.',
        instruction: 'Adjust horizontal distance d and elevation angle θ (30°, 45°, 60°) to compute exact tower height.',
        formulas: [
          { eq: 'tan θ = Height / Distance  ⇒  Height = Distance × tan θ', vars: 'θ = angle from horizontal ground; add eye height h₀ if stated', condition: 'Observer height h₀ = 0 when measured directly from ground', example: 'd = 30 m, θ = 30° ⇒ h = 30 × (1/√3) = 10√3 ≈ 17.32 m' }
        ],
        initState() { return { d: 30, ang: 45, eyeH: 0 }; },
        getReadout(st) {
          const rad = (st.ang * Math.PI) / 180;
          const h = st.eyeH + st.d * Math.tan(rad);
          return [{ cls: 'blue', text: `Distance = ${st.d} m | θ = ${st.ang}°` }, { cls: 'green', text: `Total Height = ${h.toFixed(2)} m` }];
        },
        getSteps(st) {
          const rad = (st.ang * Math.PI) / 180, tanV = Math.tan(rad);
          const opp = st.d * tanV, tot = st.eyeH + opp;
          return [
            { title: '1. Select Correct Right-Triangle Ratio', formula: `Opposite Height Above Eye / Adjacent Ground = tan(${st.ang}°)`, sub: 'Height (Opposite) and Ground Distance (Adjacent) connect via tan θ!', result: `tan(${st.ang}°) ≈ ${tanV.toFixed(3)}` },
            { title: '2. Multiply & Add Eye Height Assumption', formula: `h = ${st.d} × ${tanV.toFixed(3)} + ${st.eyeH} = ${tot.toFixed(2)} m`, sub: `Stated observer eye height: h₀ = ${st.eyeH} m.`, result: `${tot.toFixed(2)} m` }
          ];
        },
        getObservation(st) {
          const rad = (st.ang * Math.PI) / 180;
          return `At ${st.ang}° (tan ≈ ${Math.tan(rad).toFixed(3)}), horizontal ${st.d} m predicts tower height ${(st.eyeH + st.d * Math.tan(rad)).toFixed(2)} m!`;
        },
        renderSVG(st) {
          const gx = 140, gy = 320, tx = 480;
          const rad = (st.ang * Math.PI) / 180;
          const hPx = Math.min(230, Math.max(40, (tx - gx) * Math.tan(rad) * 0.55));
          return `
            <line x1="60" y1="${gy}" x2="600" y2="${gy}" stroke="var(--ml-sub)" stroke-width="2.5" />
            <rect x="${tx - 16}" y="${gy - hPx}" width="32" height="${hPx}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
            <line x1="${gx}" y1="${gy}" x2="${tx}" y2="${gy - hPx}" stroke="var(--ml-orange)" stroke-dasharray="6 4" stroke-width="2.5" />
            <circle cx="${gx}" cy="${gy}" r="6" fill="var(--ml-green)" />
            <text x="${(gx + tx) / 2}" y="${gy + 22}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-blue)">Distance = ${st.d} m</text>
            <text x="${tx + 24}" y="${gy - hPx / 2}" font-size="12.5" font-weight="800" fill="var(--ml-green)">h = ${(st.eyeH + st.d * Math.tan(rad)).toFixed(2)} m</text>
            <text x="${gx + 42}" y="${gy - 12}" font-size="12.5" font-weight="800" fill="var(--ml-orange)">θ = ${st.ang}°</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>Distance d (m)</span><span class="ml-ctrl-val">${st.d}</span></div>
            <input class="ml-slider" type="range" min="10" max="80" step="5" value="${st.d}" oninput="MathLabCore.act('d',this.value)">
            <div class="ml-ctrl-label"><span>Elevation Angle θ</span></div>
            <div class="ml-btn-row">${[30, 45, 60].map(a => `<button class="ml-btn ${st.ang === a ? 'active' : ''}" onclick="MathLabCore.act('ang',${a})">${a}°</button>`).join('')}</div>
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'The shadow of a tower equals √3 times its vertical height. What is the Sun’s angle of elevation (degrees)?',
          type: 'numeric',
          hint: 'tan θ = height / shadow = 1 / √3.',
          verify(st, ans) {
            return Number(ans) === 30
              ? { ok: true, msg: 'Exact! tan θ = 1/√3 ⇒ θ = 30°!' }
              : { ok: false, msg: 'Careful not to invert h/shadow! tan θ = 1 / √3 ⇒ θ = 30° (not 60°!).' };
          }
        }
      },

      {
        id: '10.9.2', num: '9.2', shortTitle: 'Elevation vs Depression',
        title: '9.2 Angle of Elevation vs Angle of Depression (Horizontal Reference Rule)',
        explore: 'Looking UP from eye-level horizontal gives Angle of Elevation; looking DOWN from a cliff-top horizontal gives Angle of Depression — NEVER measure from the vertical cliff wall!',
        keyTerms: 'Horizontal Line of Sight, Alternate Interior Angles Equality.',
        instruction: 'Switch between Elevation (Ground → Top) and Depression (Top → Ground) to compare reference lines.',
        formulas: [
          { eq: 'Angle of Elevation = Angle of Depression (Horizontal Parallel Alternate Angles)', vars: 'Measured strictly from HORIZONTAL eye-level line', condition: 'Never measure elevation/depression from the vertical tower wall!', example: 'Horizontal top ∥ Ground ⇒ Alternate interior angles are equal.' }
        ],
        initState() { return { mode: 'elev', ang: 30, h: 20 }; },
        getReadout(st) {
          const d = st.h / Math.tan((st.ang * Math.PI) / 180);
          return [{ cls: 'blue', text: st.mode === 'elev' ? `Elevation θ = ${st.ang}° (Look UP)` : `Depression θ = ${st.ang}° (Look DOWN)` }, { cls: 'green', text: `Ground Gap = ${d.toFixed(2)} m` }];
        },
        getSteps(st) {
          const d = (st.h / Math.tan((st.ang * Math.PI) / 180)).toFixed(2);
          return [
            { title: '1. Anchor Reference Line Horizontally', formula: st.mode === 'elev' ? `Ray goes ABOVE horizontal ground by ${st.ang}°` : `Ray drops BELOW cliff-top horizontal by ${st.ang}° (alternate interior ground angle = ${st.ang}°!)`, sub: 'Avoid common mistake: angle with the vertical wall is 90° − θ, NOT the angle of depression!', result: `θ = ${st.ang}°` },
            { title: '2. Solve Horizontal Distance via cot θ = B/P', formula: `d = ${st.h} / tan(${st.ang}°) = ${d} m`, sub: 'Both viewpoints give congruent parallel-line right triangles.', result: `${d} m` }
          ];
        },
        getObservation(st) { return 'Because top horizontal and ground are parallel, Angle of Depression from top ALWAYS equals Angle of Elevation from bottom!'; },
        renderStage(st) {
          const d = (st.h / Math.tan((st.ang * Math.PI) / 180)).toFixed(2);
          return `<div class="ml-box ml-box-blue" style="text-align:center;"><strong class="ml-box-lbl">${st.mode === 'elev' ? 'Looking UP (Angle of Elevation)' : 'Looking DOWN (Angle of Depression)'}</strong><div>Horizontal Reference Angle = <strong>${st.ang}°</strong> (Cliff Wall Angle = ${90 - st.ang}°)</div><div style="margin-top:6px;color:var(--ml-green);font-weight:800;">Height = ${st.h} m ⇒ Distance = ${d} m</div></div>`;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.mode === 'elev' ? 'active' : ''}" onclick="MathLabCore.act('mode','elev')">Angle of Elevation</button>
            <button class="ml-btn ${st.mode === 'dep' ? 'active' : ''}" onclick="MathLabCore.act('mode','dep')">Angle of Depression</button>
            <div class="ml-btn-row" style="margin-top:6px;">${[30, 45, 60].map(a => `<button class="ml-btn ${st.ang === a ? 'active' : ''}" onclick="MathLabCore.act('ang',${a})">${a}°</button>`).join('')}</div>
          </div>`;
        },
        action(st, n, v) { st[n] = (n === 'mode') ? v : Number(v); },
        challenge: {
          prompt: 'From the top of a 15 m cliff, the angle of depression to a boat is 45°. How far (m) is the boat from the base of the cliff?',
          type: 'numeric',
          hint: 'Alternate interior angle at boat = 45°; tan 45° = 15 / d = 1.',
          verify(st, ans) {
            return Number(ans) === 15
              ? { ok: true, msg: 'Exact! Because tan 45° = 1, ground distance equals cliff height = 15 m!' }
              : { ok: false, msg: 'Recall tan 45° = 1, so Horizontal Distance = Vertical Cliff Height = 15 m.' };
          }
        }
      },

      {
        id: '10.9.3', num: '9.3', shortTitle: 'Building Height Solver',
        title: '9.3 Building Height Calculator (Step-by-Step Ratio Solver)',
        explore: 'Given horizontal distance and elevation angle (plus observer eye height), follow all 4 calculation steps to determine exact building height!',
        keyTerms: 'Horizontal Baseline, tan θ Selection, Exact Surd Result.',
        instruction: 'Set distance and angle to see the full 4-step substitution.',
        formulas: [
          { eq: 'Total Height = Eye Height + Distance × tan θ', vars: 'tan 30° = 1/√3, tan 45° = 1, tan 60° = √3', condition: 'Add observer’s eye height whenever observer height is given!', example: '1.5 m boy at 28.5 m, θ=45° ⇒ H = 1.5 + 28.5(1) = 30 m' }
        ],
        initState() { return { dist: 20, deg: 60, eye: 1.5 }; },
        getReadout(st) { const h = st.eye + st.dist * Math.tan(st.deg * Math.PI / 180); return [{ cls: 'blue', text: `d=${st.dist}m, θ=${st.deg}°, eye=${st.eye}m` }, { cls: 'green', text: `Building H = ${h.toFixed(2)} m` }]; },
        getSteps(st) {
          const t = Math.tan(st.deg * Math.PI / 180), seg = st.dist * t, tot = st.eye + seg;
          return [
            { title: '1. Form Right Triangle Above Eye Level', formula: `Δh / ${st.dist} = tan(${st.deg}°)`, sub: `Assumed observer eye height = ${st.eye} m above flat horizontal ground.`, result: `tan(${st.deg}°)=${t.toFixed(3)}` },
            { title: '2. Solve Building Height', formula: `H = ${st.dist}×${t.toFixed(3)} + ${st.eye} = ${seg.toFixed(2)} + ${st.eye} = ${tot.toFixed(2)} m`, sub: 'Add eye height when observer height is non-zero.', result: `${tot.toFixed(2)} m` }
          ];
        },
        getObservation(st) { return `Forgetting observer eye height (${st.eye} m) underestimates true building height!`; },
        renderStage(st) { const h = st.eye + st.dist * Math.tan(st.deg * Math.PI / 180); return `<div class="ml-box ml-box-blue" style="text-align:center;"><strong class="ml-box-lbl">Total Building Height = ${h.toFixed(2)} m</strong><div>(= ${st.dist} × tan ${st.deg}° + ${st.eye} m observer height)</div></div>`; },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>Distance (m)</span><span class="ml-ctrl-val">${st.dist}</span></div>
            <input class="ml-slider" type="range" min="10" max="50" step="5" value="${st.dist}" oninput="MathLabCore.act('dist',this.value)">
            <div class="ml-btn-row">${[30, 45, 60].map(a => `<button class="ml-btn ${st.deg === a ? 'active' : ''}" onclick="MathLabCore.act('deg',${a})">${a}°</button>`).join('')}</div>
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'A 1.5 m tall observer stands 28.5 m away from a chimney. Angle of elevation to top is 45°. Find total chimney height (m).',
          type: 'numeric',
          hint: 'Height above eye = 28.5 × tan 45° = 28.5 m; NOW add observer height 1.5 m!',
          verify(st, ans) {
            return Number(ans) === 30
              ? { ok: true, msg: 'Exact! 28.5 + 1.5 = 30 m total height!' }
              : { ok: false, msg: 'Did you forget to add the 1.5 m observer height onto 28.5 m?' };
          }
        }
      },

      {
        id: '10.9.4', num: '9.4', shortTitle: 'Real-Life Multi-Step',
        title: '9.4 Real-Life Multi-Triangle Problems (Ships, Broken Tree & Pedestal)',
        explore: 'Solve two-triangle NCERT problems systematically: two ships behind a lighthouse, a storm-broken tree, or a statue atop a pedestal!',
        keyTerms: 'Shared Height Across Two Triangles, Total Length (Broken Part + Standing Part).',
        instruction: 'Choose an NCERT multi-step word scene and step through triangle equations.',
        formulas: [
          { eq: 'Broken Tree = Standing(h) + Hypotenuse(l)   |   Pedestal: x = h/tan θ₁', vars: 'Solve common leg to link two coupled right triangles', condition: 'Original tree height includes BOTH upright stump and leaning top!', example: 'Top hits ground 8 m away at 30° ⇒ 8 tan 30° + 8 sec 30° = 8√3 m' }
        ],
        initState() { return { sc: 'tree' }; },
        scenes: {
          tree: { t: 'NCERT Broken Tree (Top hits ground 8 m away at 30°)', eq: 'Standing = 8·tan 30° = 8/√3 m;  Broken Hypotenuse = 8/cos 30° = 16/√3 m ⇒ Original Height = 24/√3 = 8√3 ≈ 13.86 m', res: '8√3 m (≈ 13.86 m)' },
          ships: { t: 'Two Ships Behind 75 m Lighthouse (30° and 45°)', eq: 'Near ship d₁ = 75/tan 45° = 75 m;  Far ship d₂ = 75/tan 30° = 75√3 m ⇒ Gap = 75(√3 − 1) ≈ 54.9 m', res: '75(√3 − 1) m' },
          pedestal: { t: '1.6 m Statue on Pedestal (Top 60°, Pedestal top 45°)', eq: 'h/x = tan 45° = 1 ⇒ x = h;  (h + 1.6)/h = tan 60° = √3 ⇒ h = 1.6 / (√3 − 1) = 0.8(√3 + 1) ≈ 2.19 m', res: '0.8(√3 + 1) m' }
        },
        getReadout(st) { return [{ cls: 'blue', text: this.scenes[st.sc].t }, { cls: 'green', text: this.scenes[st.sc].res }]; },
        getSteps(st) { const s = this.scenes[st.sc]; return [{ title: '1. Solve Coupled Right Triangles', formula: s.eq, sub: 'Link both triangles via their shared vertical or horizontal leg.', result: s.res }]; },
        getObservation(st) { return this.scenes[st.sc].res; },
        renderStage(st) { const s = this.scenes[st.sc]; return `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">${s.t}</strong><div>${s.eq}</div><div style="margin-top:6px;color:var(--ml-green);font-weight:800;">Exact Answer: ${s.res}</div></div>`; },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.sc === 'tree' ? 'active' : ''}" onclick="MathLabCore.act('sc','tree')">NCERT Broken Tree</button>
            <button class="ml-btn ${st.sc === 'ships' ? 'active' : ''}" onclick="MathLabCore.act('sc','ships')">Two Ships &amp; Lighthouse</button>
            <button class="ml-btn ${st.sc === 'pedestal' ? 'active' : ''}" onclick="MathLabCore.act('sc','pedestal')">Statue on Pedestal</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'In the Broken Tree problem, the standing trunk is 8/√3 m and the fallen hypotenuse is 16/√3 m. What total coefficient times √3 equals the full original height (enter k in k√3)?',
          type: 'numeric',
          hint: '(8 + 16)/√3 = 24/√3 = 24√3 / 3 = k√3.',
          verify(st, ans) {
            return Number(ans) === 8
              ? { ok: true, msg: 'Exact! Rationalising 24/√3 gives 8√3 m!' }
              : { ok: false, msg: 'Add standing + broken parts (24/√3), then rationalise: 24/√3 = 8√3 ⇒ k = 8.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-9', Ch10_9);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_9;
})(typeof window !== 'undefined' ? window : globalThis);
