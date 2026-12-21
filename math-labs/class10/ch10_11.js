/**
 * Class 10 — Part II, Chapter 11: Areas Related to Circles (CBSE/NCERT)
 * 5 Interactive Labs: Circle Measurement, Sector & Arc Length, Segment Subtraction, Composite Designs, Real-Life Tracks
 */
(function (global) {
  'use strict';

  const PI = Math.PI;

  const Ch10_11 = {
    num: 11, displayNum: 11, grade: 10, part: 2,
    title: 'Areas Related to Circles',
    subtitle: 'Circumference & Area Units, Sector & Arc Length (θ/360°), Segment Area (Sector − ΔOAB) & Composite Circular Designs',
    icon: '◔',
    modules: [
      {
        id: '10.11.1', num: '11.1', shortTitle: 'Circle Basics',
        title: '11.1 Circle Measurement Laboratory (Circumference 2πr vs Area πr²)',
        explore: 'Compare linear outer rim Circumference (cm) against 2D enclosed Area (cm²)! Doubling radius r doubles rim length (2×) while quadrupling enclosed area (4×)!',
        keyTerms: 'Circumference C = 2πr (Linear cm), Area A = πr² (Square cm²), Wheel Revolutions.',
        instruction: 'Adjust radius r (cm) and see formula substitution with π = 22/7 or 3.1416.',
        formulas: [
          { eq: 'C = 2πr (cm)   |   A = πr² (cm²)', vars: 'r = radius (cm); d = 2r', condition: 'Divide diameter by 2 FIRST before squaring r²!', example: 'r = 7 cm with π = 22/7 ⇒ C = 44 cm, A = 154 cm²' }
        ],
        initState() { return { r: 7 }; },
        getReadout(st) { return [{ cls: 'blue', text: `r = ${st.r} cm` }, { cls: 'orange', text: `C = ${(2 * PI * st.r).toFixed(2)} cm` }, { cls: 'green', text: `Area = ${(PI * st.r * st.r).toFixed(2)} cm²` }]; },
        getSteps(st) {
          const c = (2 * PI * st.r).toFixed(2), r2 = st.r * st.r, a = (PI * r2).toFixed(2);
          return [
            { title: '1. Outer Rim Circumference (1D Linear Units)', formula: `C = 2 × π × ${st.r} ≈ ${c} cm`, sub: 'Distance covered in 1 full wheel revolution!', result: `${c} cm` },
            { title: '2. Square Radius & Compute Area (2D Square Units)', formula: `A = π × ${st.r}² = ${r2}π ≈ ${a} cm²`, sub: 'Always compute r² BEFORE multiplying by π.', result: `${a} cm²` }
          ];
        },
        getObservation(st) { return `For r = ${st.r} cm, wheel covers ${ (2 * PI * st.r).toFixed(2) } cm per turn while enclosing ${ (PI * st.r * st.r).toFixed(2) } cm².`; },
        renderSVG(st) {
          const pxR = Math.min(130, 30 + st.r * 7);
          return `
            <circle cx="340" cy="210" r="${pxR}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            <line x1="340" y1="210" x2="${340 + pxR}" y2="210" stroke="var(--ml-orange)" stroke-width="3" />
            <text x="${340 + pxR / 2}" y="200" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-orange)">r = ${st.r} cm</text>
          `;
        },
        renderControls(st) { return `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Radius r (cm)</span><span class="ml-ctrl-val">${st.r}</span></div><input class="ml-slider" type="range" min="1" max="14" value="${st.r}" oninput="MathLabCore.act('r',this.value)"></div>`; },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'If a circle’s circumference numerically equals its area (2πr = πr²), what is radius r?',
          type: 'numeric',
          hint: 'Divide both sides by πr (r > 0): 2 = r.',
          verify(st, ans) {
            return Number(ans) === 2
              ? { ok: true, msg: 'Exact! At r = 2 units (diameter 4), C = 4π and A = 4π!' }
              : { ok: false, msg: 'Solve 2πr = πr² (with r ≠ 0) ⇒ r = 2!' };
          }
        }
      },

      {
        id: '10.11.2', num: '11.2', shortTitle: 'Sector & Arc Lab',
        title: '11.2 Sector Explorer: Central Fraction θ/360°, Sector Area & Arc Length',
        explore: 'A sector with central angle θ takes exact fraction (θ / 360°) of BOTH complete circumference 2πr (Arc Length) and complete circle area πr² (Sector Area)!',
        keyTerms: 'Minor vs Major Sector, Arc Length l = (θ/360)·2πr, Sector Area = (θ/360)·πr².',
        instruction: 'Slide radius r and angle θ (watch clock minute-hand angle = 6°/min!).',
        formulas: [
          { eq: 'Sector Area = (θ/360°) × πr²   |   Arc Length = (θ/360°) × 2πr', vars: 'θ = central angle in degrees', condition: 'Major Sector Area = Circle Area − Minor Sector Area', example: 'θ = 60°, r = 6 cm ⇒ Area = (1/6)×π×36 = 6π ≈ 18.85 cm²' }
        ],
        initState() { return { r: 6, theta: 60 }; },
        getReadout(st) {
          const frac = st.theta / 360;
          const area = frac * PI * st.r * st.r, arc = frac * 2 * PI * st.r;
          return [{ cls: 'blue', text: `Fraction = ${st.theta}°/360°` }, { cls: 'orange', text: `Arc = ${arc.toFixed(2)} cm` }, { cls: 'green', text: `Sector Area = ${area.toFixed(2)} cm²` }];
        },
        getSteps(st) {
          const frac = st.theta / 360, fullA = PI * st.r * st.r, secA = frac * fullA, arc = frac * 2 * PI * st.r;
          return [
            { title: '1. Find Central Fraction of Full Circle', formula: `Fraction = ${st.theta}° / 360° = ${frac.toFixed(3)}`, sub: 'Think of θ/360° as the exact pizza-slice fraction!', result: `${(frac * 100).toFixed(1)}%` },
            { title: '2. Compute Sector Area & Arc Length', formula: `Area = ${frac.toFixed(3)}×π(${st.r}²) = ${secA.toFixed(2)} cm²  |  Arc = ${frac.toFixed(3)}×2π(${st.r}) = ${arc.toFixed(2)} cm`, sub: 'Shortcut relation: Sector Area = ½ × l × r!', result: `${secA.toFixed(2)} cm²` }
          ];
        },
        getObservation(st) { return `Perimeter of a sector = Arc Length + 2·r (don’t forget the two straight radii!).`; },
        renderSVG(st) {
          const cx = 340, cy = 210, R = 118, rad = (st.theta * Math.PI) / 180;
          const ex = cx + R * Math.cos(rad), ey = cy - R * Math.sin(rad);
          const lg = st.theta > 180 ? 1 : 0;
          return `
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--ml-surface)" stroke="var(--ml-border)" stroke-width="2" />
            <path d="M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 ${lg} 0 ${ex} ${ey} Z" fill="var(--ml-blue-soft)" stroke="var(--ml-cyan)" stroke-width="3" />
            <text x="${cx + 42}" y="${cy - 12}" font-size="13" font-weight="800" fill="var(--ml-orange)">${st.theta}°</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>Radius r (cm)</span><span class="ml-ctrl-val">${st.r}</span></div>
            <input class="ml-slider" type="range" min="3" max="14" value="${st.r}" oninput="MathLabCore.act('r',this.value)">
            <div class="ml-ctrl-label"><span>Angle θ (°)</span><span class="ml-ctrl-val">${st.theta}°</span></div>
            <input class="ml-slider" type="range" min="15" max="330" step="15" value="${st.theta}" oninput="MathLabCore.act('theta',this.value)">
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Find the angle (degrees) swept by the minute hand of a clock in 5 minutes (hint: 60 min = 360°).',
          type: 'numeric',
          hint: '360° / 60 = 6° per minute ⇒ 5 × 6°.',
          verify(st, ans) {
            return Number(ans) === 30
              ? { ok: true, msg: 'Exact! Minute hand sweeps 6°/min × 5 = 30°!' }
              : { ok: false, msg: 'Full clock = 360° across 60 minutes → 6° per minute ⇒ 5 minutes = 30°.' };
          }
        }
      },

      {
        id: '10.11.3', num: '11.3', shortTitle: 'Segment Area',
        title: '11.3 Segment Area Explorer: Sector Area − Triangle ΔOAB',
        explore: 'Cutting along chord AB separates Minor Segment APB from Sector OAPB! Therefore Area(Segment) = Area(Sector) − ½·r²·sin(θ). When θ = 90°, Area(Δ) = ½r²!',
        keyTerms: 'Minor vs Major Segment, Chord Subtraction, Area(ΔOAB) = ½ r² sin θ.',
        instruction: 'Vary central angle θ (60°, 90°, 120°) and radius r to watch triangle subtraction update live.',
        formulas: [
          { eq: 'Area(Minor Segment) = (θ/360°)πr² − ½ r² sin θ', vars: 'r = radius, θ = central angle', condition: 'Major Segment = πr² − Minor Segment', example: 'r = 10, θ = 90° ⇒ Sector = 78.54 cm², Δ = 50 cm² ⇒ Segment = 28.54 cm²' }
        ],
        initState() { return { r: 10, theta: 90 }; },
        getReadout(st) {
          const sec = (st.theta / 360) * PI * st.r * st.r;
          const tri = 0.5 * st.r * st.r * Math.sin((st.theta * Math.PI) / 180);
          return [{ cls: 'blue', text: `Sector=${sec.toFixed(2)}, ΔOAB=${tri.toFixed(2)}` }, { cls: 'green', text: `Segment = ${(sec - tri).toFixed(2)} cm²` }];
        },
        getSteps(st) {
          const sec = (st.theta / 360) * PI * st.r * st.r;
          const tri = 0.5 * st.r * st.r * Math.sin((st.theta * Math.PI) / 180);
          return [
            { title: '1. Calculate Full Sector OAPB', formula: `Sector = (${st.theta}/360) × π × ${st.r}² = ${sec.toFixed(2)} cm²`, sub: 'Sector includes BOTH triangle OAB and outer segment cap.', result: `${sec.toFixed(2)} cm²` },
            { title: '2. Subtract Triangle ΔOAB', formula: `ΔOAB = ½ × ${st.r}² × sin(${st.theta}°) = ${tri.toFixed(2)} cm²  ⇒  Segment = ${sec.toFixed(2)} − ${tri.toFixed(2)} = ${(sec - tri).toFixed(2)} cm²`, sub: 'Do NOT confuse Sector (bounded by 2 radii) with Segment (bounded by 1 chord)!', result: `${(sec - tri).toFixed(2)} cm²` }
          ];
        },
        getObservation(st) { return `Subtracting central triangle ΔOAB leaves exact segment cap area!`; },
        renderSVG(st) {
          const cx = 340, cy = 210, R = 115, rad = (st.theta * Math.PI) / 180;
          const ex = cx + R * Math.cos(rad), ey = cy - R * Math.sin(rad);
          return `
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--ml-surface)" stroke="var(--ml-border)" stroke-width="2" />
            <path d="M ${cx + R} ${cy} A ${R} ${R} 0 ${st.theta > 180 ? 1 : 0} 0 ${ex} ${ey} Z" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="3" />
            <polygon points="${cx},${cy} ${cx + R},${cy} ${ex},${ey}" fill="var(--ml-blue-soft)" stroke="var(--ml-cyan)" stroke-width="2" />
            <text x="${cx + 34}" y="${cy - 10}" font-size="12" font-weight="800" fill="var(--ml-cyan)">ΔOAB (${st.theta}°)</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <div class="ml-ctrl-label"><span>Radius r (cm)</span><span class="ml-ctrl-val">${st.r}</span></div>
            <input class="ml-slider" type="range" min="4" max="14" value="${st.r}" oninput="MathLabCore.act('r',this.value)">
            <div class="ml-btn-row">${[60, 90, 120].map(a => `<button class="ml-btn ${st.theta === a ? 'active' : ''}" onclick="MathLabCore.act('theta',${a})">${a}°</button>`).join('')}</div>
          </div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'For r = 10 cm and central angle 90° (use π = 3.14), find Area of Minor Segment (cm²) to 1 decimal place.',
          type: 'numeric',
          hint: 'Sector = ¼ × 3.14 × 100 = 78.5; Triangle = ½ × 10 × 10 = 50 ⇒ 78.5 − 50.',
          verify(st, ans) {
            return Math.abs(Number(ans) - 28.5) <= 0.1
              ? { ok: true, msg: 'Exact! 78.5 − 50 = 28.5 cm²!' }
              : { ok: false, msg: 'Subtract right triangle area (50 cm²) from quadrant sector (78.5 cm²) ⇒ 28.5 cm².' };
          }
        }
      },

      {
        id: '10.11.4', num: '11.4', shortTitle: 'Composite Figures',
        title: '11.4 Composite Shape Builder & Shaded Region Decomposition',
        explore: 'Decompose classic NCERT shaded-region designs (Circle inside Square, Quadrant corners cut from Square, Racing Track = 2 Rectangles + 2 Semicircles)!',
        keyTerms: 'Decomposition (Square − 4 Quadrants), Ring Track Area & Perimeter.',
        instruction: 'Pick a composite NCERT figure and trace each sub-shape area & boundary.',
        formulas: [
          { eq: '4 Corner Quadrants = 1 Full Circle (πr²)   |   Shaded Gap = s² − πr²', vars: 's = square side, r = s/2 quadrant radius', condition: 'Only count outer perimeter walls; ignore cut lines inside shaded designs!', example: 's = 14 cm ⇒ Square (196) − Circle (154) = 42 cm²' }
        ],
        initState() { return { fig: 'corners', s: 14 }; },
        getReadout(st) {
          if (st.fig === 'corners') {
            const sq = st.s * st.s, cir = PI * (st.s / 2) ** 2;
            return [{ cls: 'blue', text: `Square = ${sq} cm²` }, { cls: 'green', text: `Shaded Gap = ${(sq - cir).toFixed(2)} cm²` }];
          }
          const r = st.s / 2, cir = PI * r * r;
          return [{ cls: 'blue', text: `Square − Circle` }, { cls: 'green', text: `Corner Area = ${(st.s * st.s - cir).toFixed(2)} cm²` }];
        },
        getSteps(st) {
          const r = st.s / 2, sq = st.s * st.s, cir = PI * r * r;
          return [
            { title: '1. Outer Frame Minus Inner White Circles', formula: `Square(${st.s}×${st.s}) = ${sq} cm²  |  4 Quadrants (or 1 Inscribed Circle r=${r}) = π(${r}²) ≈ ${cir.toFixed(2)} cm²`, sub: 'Four identical corner quadrants combine cleanly into 1 full circle!', result: `Circle ≈ ${cir.toFixed(2)}` },
            { title: '2. Subtract for Exact Shaded Region', formula: `${sq} − ${cir.toFixed(2)} = ${(sq - cir).toFixed(2)} cm²`, sub: 'Decomposition avoids guessing messy curved pieces directly!', result: `${(sq - cir).toFixed(2)} cm²` }
          ];
        },
        getObservation(st) { return '4 × (90° Quadrant) = 1 × Full Circle of identical radius!'; },
        renderStage(st) {
          const r = st.s / 2, sq = st.s * st.s, cir = PI * r * r;
          return `<div class="ml-box ml-box-blue" style="text-align:center;"><strong class="ml-box-lbl">Side = ${st.s} cm (Radius = ${r} cm)</strong><div>Shaded Area = ${sq} − ${cir.toFixed(2)} = <strong style="color:var(--ml-green);">${(sq - cir).toFixed(2)} cm²</strong></div></div>`;
        },
        renderControls(st) { return `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Square Side s (cm)</span><span class="ml-ctrl-val">${st.s}</span></div><input class="ml-slider" type="range" min="8" max="20" step="2" value="${st.s}" oninput="MathLabCore.act('s',this.value)"></div>`; },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Four corner quadrants of radius 7 cm each are cut from a 14×14 cm square (use π = 22/7). What remaining shaded area (cm²) stays?',
          type: 'numeric',
          hint: 'Square = 196 cm²; 4 quadrants = 1 full circle of r = 7 (154 cm²).',
          verify(st, ans) {
            return Number(ans) === 42
              ? { ok: true, msg: 'Exact! 196 − 154 = 42 cm²!' }
              : { ok: false, msg: '4 quadrants form 1 circle of area 22/7 × 49 = 154 cm² ⇒ Remaining = 196 − 154 = 42 cm².' };
          }
        }
      },

      {
        id: '10.11.5', num: '11.5', shortTitle: 'Tracks & Gardens',
        title: '11.5 Real-Life Circle Applications (Tracks, Rings & Wiper Blades)',
        explore: 'Apply sector & concentric ring geometry cleanly to Car Wipers, Brooches, and Running Tracks (Outer Track Boundary vs Swept Area)!',
        keyTerms: 'Concentric Ring π(R² − r²), Sector Wiper Pair 2 × (θ/360)πr².',
        instruction: 'Choose a real-life NCERT application and trace its geometric breakdown.',
        formulas: [
          { eq: 'Ring Area = π(R² − r²)   |   Wheel Revolutions = Distance ÷ (2πr)', vars: 'Convert km/h distance and cm radius to SAME unit first!', example: 'Track area = 2(Straight Rectangles) + Concentric Ring π(R² − r²)' }
        ],
        initState() { return { app: 'track' }; },
        apps: {
          track: { t: 'NCERT Running Track (Straights 106 m, Inner Gap 60 m, Width 10 m)', eq: 'Inner Boundary = 2(106) + 2π(30) = 212 + 1320/7 ≈ 400.57 m  |  Track Area = 2(106×10) + π(40² − 30²) = 2120 + 2200 = 4320 m²', res: '4320 m²' },
          wiper: { t: 'Two Car Wipers (r = 25 cm, θ = 115°, non-overlapping)', eq: 'Total Area = 2 × (115/360) × (22/7) × 25² = 158125/126 ≈ 1254.96 cm²', res: '≈ 1254.96 cm²' },
          umbrella: { t: 'Flat 8-Rib Umbrella (Radius 45 cm between consecutive ribs)', eq: 'Each sector = 1/8 × π × 45² = (22/7) × 2025 / 8 ≈ 795.54 cm²', res: '≈ 795.54 cm²' }
        },
        getReadout(st) { return [{ cls: 'blue', text: this.apps[st.app].t }, { cls: 'green', text: this.apps[st.app].res }]; },
        getSteps(st) { const a = this.apps[st.app]; return [{ title: '1. Decompose Real Structure Into Standard Circular Pieces', formula: a.eq, sub: 'Combine straights + circular ends cleanly without double-counting overlaps.', result: a.res }]; },
        getObservation(st) { return this.apps[st.app].res; },
        renderStage(st) { const a = this.apps[st.app]; return `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">${a.t}</strong><div style="margin-top:4px;">${a.eq}</div><div style="margin-top:6px;color:var(--ml-green);font-weight:800;">Answer: ${a.res}</div></div>`; },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.app === 'track' ? 'active' : ''}" onclick="MathLabCore.act('app','track')">NCERT Running Track</button>
            <button class="ml-btn ${st.app === 'wiper' ? 'active' : ''}" onclick="MathLabCore.act('app','wiper')">Car Wiper Sectors</button>
            <button class="ml-btn ${st.app === 'umbrella' ? 'active' : ''}" onclick="MathLabCore.act('app','umbrella')">8-Rib Umbrella</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'If a car wheel has diameter 80 cm, how many complete revolutions does it make in travelling 251.2 m (use π = 3.14)?',
          type: 'numeric',
          hint: 'Circumference = 3.14 × 80 cm = 251.2 cm = 2.512 m ⇒ 251.2 / 2.512.',
          verify(st, ans) {
            return Number(ans) === 100
              ? { ok: true, msg: 'Exact! Circumference = 2.512 m ⇒ 251.2 ÷ 2.512 = 100 revolutions!' }
              : { ok: false, msg: 'Watch unit consistency (cm vs m)! Circumference = 251.2 cm = 2.512 m ⇒ 100 revolutions.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-11', Ch10_11);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_11;
})(typeof window !== 'undefined' ? window : globalThis);
