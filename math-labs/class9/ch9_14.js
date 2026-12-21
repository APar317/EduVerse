/**
 * Class 9 — Part II, Chapter 14: Math of Space – Surface Area and Volume (NCERT Ganita Manjari)
 * 4 Interactive 3D Mensuration & Net Unfolding Modules
 */
(function (global) {
  'use strict';

  const PI = Math.PI;

  function solidMetrics(kind, r, h, l, b) {
    const round2 = v => Math.round(v * 100) / 100;
    if (kind === 'cuboid') {
      return { tsa: round2(2 * (l * b + b * h + h * l)), csa: round2(2 * h * (l + b)), vol: round2(l * b * h) };
    }
    if (kind === 'cylinder') {
      return { tsa: round2(2 * PI * r * (r + h)), csa: round2(2 * PI * r * h), vol: round2(PI * r * r * h) };
    }
    if (kind === 'cone') {
      const slant = Math.hypot(r, h);
      return { tsa: round2(PI * r * (r + slant)), csa: round2(PI * r * slant), vol: round2((1 / 3) * PI * r * r * h), slant: round2(slant) };
    }
    // sphere
    return { tsa: round2(4 * PI * r * r), csa: round2(4 * PI * r * r), vol: round2((4 / 3) * PI * r * r * r) };
  }

  const Ch9_14 = {
    num: 14, displayNum: 14, grade: 9, part: 2,
    title: 'Math of Space – Surface Area and Volume',
    subtitle: 'Rotate 3D solids, unfold 2D nets, compare cylinder vs cone 3:1 volumes & solve packaging problems',
    icon: '🧊',
    solidMetrics,
    modules: [
      {
        id: '9.14.1', num: '14.1', shortTitle: '3D Solid Builder',
        title: '14.1 Interactive 3D Solids: Cuboid, Cylinder, Cone & Sphere',
        explore: 'Switch between Cuboid, Cylinder, Cone, and Sphere while varying dimensions and rotation! Surface Area measures outer wrapping (cm²); Volume measures inner space (cm³).',
        realWorld: 'Packaging boxes, water tanks, ice-cream cones, and basketballs require exact surface-area material and volume capacity.',
        keyTerms: 'Total Surface Area (TSA), Curved/Lateral Surface Area (CSA), Volume (cm³).',
        instruction: 'Choose a solid, rotate its 3D view, and change r, h, l, b dimensions.',
        initState() { return { kind: 'cylinder', r: 5, h: 6, l: 6, b: 4, yaw: 25, focus: 'all' }; },
        getReadout(st) {
          const m = solidMetrics(st.kind, st.r, st.h, st.l, st.b);
          return [
            { cls: 'blue', text: `TSA = ${m.tsa} cm²` },
            { cls: 'orange', text: `CSA/LSA = ${m.csa} cm²` },
            { cls: 'green', text: `Volume = ${m.vol} cm³` }
          ];
        },
        getSteps(st) {
          const pi = '3.1416';
          const m = solidMetrics(st.kind, st.r, st.h, st.l, st.b);
          if (st.kind === 'cylinder') {
            const r2 = st.r * st.r;
            const coeff = r2 * st.h;
            const exactApprox = (coeff * PI).toFixed(2);
            const rawApprox = (coeff * 3.14159).toFixed(4);
            return [
              { title: 'Identify the Solid', what: 'Study the circular cylinder and understand its flat lids vs curved wall vs 3D capacity.', formula: 'Solid = Right Circular Cylinder', why: 'Has 2 congruent circular bases of radius r joined by a perpendicular curved wall of height h.', working: `Inspect top/bottom circular faces (r = ${st.r} cm) and vertical side axis (h = ${st.h} cm).`, result: 'Cylinder Identified' },
              { title: 'Identify Given Values', what: 'Read the radius r and perpendicular height h directly from the active simulation controls.', formula: `r = ${st.r} cm,  h = ${st.h} cm`, why: 'Every surface area and volume calculation requires exact radius r and height h in matching units.', working: `Given Radius r = ${st.r} cm (circular base); Perpendicular Height h = ${st.h} cm.`, result: `r=${st.r}, h=${st.h}` },
              { title: 'Identify What We Need to Find', what: 'Determine Volume (inner 3D space) alongside Curved & Total Surface Area.', formula: 'Target: Volume (cm³)', why: 'Volume measures 3D space inside in cubic centimetres (cm³) because linear inputs are in cm.', working: `Dimensions are in cm ⇒ Volume unit = cm³, Surface Area unit = cm².`, result: 'Unit: cm³' },
              { title: 'Select the Correct Formula', what: 'Select V = πr²h by multiplying circular Base Area (πr²) by Height (h).', formula: 'V = πr²h', why: 'A cylinder keeps constant circular cross-section area πr² from bottom to top height h.', working: 'Volume = (Circular Base Area) × Height = (π × r²) × h.', result: 'V = πr²h' },
              { title: 'Substitute Given Values', what: `Replace variable r with ${st.r} and variable h with ${st.h}.`, formula: `V = π × ${st.r}² × ${st.h}`, why: 'Exponents apply ONLY to radius r (not to π or h).', working: `Original: V = πr²h  ⇒  Substituted: V = π × ${st.r}² × ${st.h}`, result: `π × ${st.r}² × ${st.h}` },
              { title: 'Calculate the Square of Radius', what: `Square the radius ${st.r} before multiplying by height or π.`, formula: `${st.r}² = ${st.r} × ${st.r} = ${r2}`, why: 'Order of operations (BIDMAS/PEMDAS) evaluates powers first: squared radius = base area factor in cm².', working: `V = π × ${r2} × ${st.h}`, result: `r² = ${r2} cm²` },
              { title: 'Multiply by Height (Exact π Form)', what: `Multiply squared radius ${r2} by perpendicular height ${st.h}.`, formula: `${r2} × ${st.h} = ${coeff}`, why: 'Keeping π symbolic preserves exact precision without premature decimal rounding error.', working: `V = ${coeff}π cm³`, result: `V = ${coeff}π cm³` },
              { title: 'Calculate Decimal Approximation', what: 'Replace π with 3.14159 and round to 2 decimal places.', formula: `V = ${coeff} × 3.14159 = ${rawApprox}`, why: 'Since π is irrational, any decimal representation gives an APPROXIMATE (≈) numerical value.', working: `Rounded to 2 d.p.: V ≈ ${exactApprox} cm³  (CSA = ${m.csa} cm², TSA = ${m.tsa} cm²)`, result: `≈ ${exactApprox} cm³` },
              { title: 'Interpret the Final Answer', what: 'Connect the computed cubic centimetres to physical 3D capacity.', formula: `Final Volume ≈ ${m.vol} cm³`, why: `Means ${m.vol} unit cubes (1 cm × 1 cm × 1 cm) fill the interior cleanly.`, working: `Try changing radius r (notice r² scales quadratically!) or height h (scales linearly).`, result: `${m.vol} cm³` }
            ];
          }
          if (st.kind === 'cuboid') {
            const base = st.l * st.b;
            return [
              { title: 'Top & Bottom Rectangular Faces', formula: '2 × (l × b)', sub: `2 × (${st.l} × ${st.b}) = 2 × ${base}`, result: `${2 * base} cm²` },
              { title: '4 Vertical Side Walls (LSA)', formula: 'LSA = 2 × h × (l + b)', sub: `2 × ${st.h} × (${st.l} + ${st.b}) = perimeter × height`, result: `${m.csa} cm²` },
              { title: 'Total Surface Area (All 6 Faces)', formula: 'TSA = 2(lb + bh + hl)', sub: `${2 * base} + ${m.csa} = total outer faces`, result: `${m.tsa} cm²` },
              { title: 'Volume (Layers of Unit Cubes)', formula: 'V = l × b × h', sub: `Base layer (${base} unit squares) × ${st.h} layers high`, result: `${m.vol} cm³` }
            ];
          }
          if (st.kind === 'cone') {
            const base = (PI * st.r * st.r).toFixed(2);
            return [
              { title: 'Slant Height via Pythagoras', formula: 'l = √(r² + h²)', sub: `√(${st.r}² + ${st.h}²) = √(${st.r * st.r} + ${st.h * st.h})`, result: `${m.slant} cm` },
              { title: 'Curved Slanted Surface (CSA)', formula: 'CSA = π × r × l', sub: `${pi} × ${st.r} × ${m.slant}`, result: `${m.csa} cm²` },
              { title: 'Total Surface Area (+ Circular Base)', formula: 'TSA = πrl + πr²', sub: `${m.csa} + ${base}`, result: `${m.tsa} cm²` },
              { title: 'Volume (⅓ of Matching Cylinder)', formula: 'V = ⅓ × π × r² × h', sub: `⅓ × ${base} × ${st.h}`, result: `${m.vol} cm³` }
            ];
          }
          const gc = (PI * st.r * st.r).toFixed(2);
          return [
            { title: 'Area of One Great Circle', formula: 'π × r²', sub: `${pi} × ${st.r}² = cross-section slice through centre`, result: `${gc} cm²` },
            { title: 'Sphere Surface Area (4 Great Circles)', formula: 'TSA = 4 × π × r²', sub: `4 × ${gc}`, result: `${m.tsa} cm²` },
            { title: 'Sphere Volume', formula: 'V = (4/3) × π × r³', sub: `(4/3) × ${pi} × ${st.r}³ (= (4/3) × ${pi} × ${st.r * st.r * st.r})`, result: `${m.vol} cm³` }
          ];
        },
        getObservation(st) {
          const m = solidMetrics(st.kind, st.r, st.h, st.l, st.b);
          if (st.kind === 'cuboid') return `Cuboid (${st.l}×${st.b}×${st.h}): TSA = 2(lb+bh+hl) = ${m.tsa} cm², Volume = l·b·h = ${m.vol} cm³.`;
          if (st.kind === 'cylinder') return `Cylinder (r=${st.r}, h=${st.h}): CSA = 2πrh = ${m.csa} cm², TSA = 2πr(r+h) = ${m.tsa} cm², Volume = πr²h = ${m.vol} cm³.`;
          if (st.kind === 'cone') return `Cone (r=${st.r}, h=${st.h}, slant l=${m.slant}): CSA = πrl = ${m.csa} cm², Volume = ⅓πr²h = ${m.vol} cm³.`;
          return `Sphere (r=${st.r}): Surface Area = 4πr² = ${m.tsa} cm², Volume = (4/3)πr³ = ${m.vol} cm³.`;
        },
        renderSVG(st, core) {
          const cx = 340, cy = 215, sc = 18;
          const tiltRatio = 0.22 + (st.yaw / 90) * 0.25;
          const hs = core && typeof core.highlightStep === 'number' ? core.highlightStep : -1;
          const f = hs >= 0 && st.kind === 'cylinder'
            ? (hs === 0 || hs === 3 || hs === 5 ? 'base' : (hs === 1 ? 'all' : 'vol'))
            : (st.focus || 'all');
          const m = solidMetrics(st.kind, st.r, st.h, st.l, st.b);
          if (st.kind === 'cylinder') {
            const rx = st.r * sc, ry = Math.max(10, rx * tiltRatio), hh = st.h * sc;
            const topY = cy - hh / 2, botY = cy + hh / 2;
            const wallOp = f === 'csa' ? '0.46' : (f === 'vol' ? '0.18' : '0.24');
            const wallCol = f === 'csa' ? 'var(--ml-orange)' : (f === 'vol' ? 'var(--ml-green)' : 'var(--ml-blue)');
            const lidOp = f === 'base' ? '0.55' : '0.28';
            const lidCol = f === 'base' ? 'var(--ml-cyan)' : 'var(--ml-cyan)';
            return `
              <path d="M ${cx - rx} ${topY} L ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY} L ${cx + rx} ${topY}" fill="${wallCol}" fill-opacity="${wallOp}" stroke="${wallCol}" stroke-width="2.4" />
              <ellipse cx="${cx}" cy="${botY}" rx="${rx}" ry="${ry}" fill="${f === 'base' || f === 'vol' ? 'var(--ml-cyan)' : 'none'}" fill-opacity="0.32" stroke="${f === 'base' ? 'var(--ml-cyan)' : 'var(--ml-blue)'}" stroke-width="${f === 'base' ? 2.4 : 1.6}" stroke-dasharray="${f === 'base' ? 'none' : '4,3'}" />
              <ellipse cx="${cx}" cy="${topY}" rx="${rx}" ry="${ry}" fill="${lidCol}" fill-opacity="${lidOp}" stroke="${lidCol}" stroke-width="2.4" />
              <line x1="${cx}" y1="${topY}" x2="${cx + rx}" y2="${topY}" stroke="var(--ml-cyan)" stroke-width="2" />
              <text x="${cx + rx + 14}" y="${cy}" font-size="12.5" font-weight="800" fill="var(--ml-orange)">h = ${st.h} cm</text>
              <text x="${cx}" y="${topY - ry - 8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-cyan)">r = ${st.r} cm</text>
              ${f === 'csa' ? `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">Curved Wall = 2πrh = ${m.csa} cm²</text>` : ''}
              ${f === 'base' ? `<text x="${cx}" y="${topY + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-ink)">Lid = πr² = ${(PI * st.r * st.r).toFixed(1)}</text>` : ''}
              ${f === 'vol' ? `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)">Inner Volume = ${m.vol} cm³</text>` : ''}
            `;
          }
          if (st.kind === 'cone') {
            const rx = st.r * sc, ry = Math.max(10, rx * tiltRatio), hh = st.h * sc;
            const apexY = cy - hh / 2, baseY = cy + hh / 2;
            const cCol = f === 'csa' ? 'var(--ml-orange)' : (f === 'vol' ? 'var(--ml-green)' : 'var(--ml-orange)');
            return `
              <path d="M ${cx} ${apexY} L ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${baseY} Z" fill="${cCol}" fill-opacity="${f === 'csa' || f === 'vol' ? 0.42 : 0.25}" stroke="${cCol}" stroke-width="2.4" />
              <ellipse cx="${cx}" cy="${baseY}" rx="${rx}" ry="${ry}" fill="${f === 'base' ? 'var(--ml-cyan)' : 'var(--ml-orange)'}" fill-opacity="${f === 'base' ? 0.45 : 0.14}" stroke="${f === 'base' ? 'var(--ml-cyan)' : 'var(--ml-orange)'}" stroke-width="2" />
              <line x1="${cx}" y1="${apexY}" x2="${cx}" y2="${baseY}" stroke="var(--ml-cyan)" stroke-width="2" stroke-dasharray="4,3" />
              <text x="${cx + 10}" y="${cy}" font-size="12" font-weight="800" fill="var(--ml-cyan)">h=${st.h} cm</text>
              <text x="${cx + rx / 2 + 16}" y="${cy - 10}" font-size="12" font-weight="800" fill="var(--ml-orange)">l=${m.slant}</text>
            `;
          }
          if (st.kind === 'sphere') {
            const rr = st.r * sc * 1.4;
            return `
              <circle cx="${cx}" cy="${cy}" r="${rr}" fill="${f === 'vol' ? 'var(--ml-green)' : 'var(--ml-purple)'}" fill-opacity="${f === 'csa' ? 0.45 : 0.28}" stroke="var(--ml-purple)" stroke-width="2.5" />
              <ellipse cx="${cx}" cy="${cy}" rx="${rr}" ry="${rr * tiltRatio}" fill="${f === 'base' ? 'var(--ml-cyan)' : 'none'}" fill-opacity="0.28" stroke="var(--ml-cyan)" stroke-width="1.8" stroke-dasharray="5,3" />
              <line x1="${cx}" y1="${cy}" x2="${cx + rr}" y2="${cy}" stroke="var(--ml-orange)" stroke-width="2.4" />
              <text x="${cx + rr / 2}" y="${cy - 8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-orange)">r = ${st.r} cm</text>
            `;
          }
          const rad = (st.yaw * Math.PI) / 180;
          const rw = st.l * sc * 1.2, rh = st.h * sc * 1.2, dx = Math.cos(rad) * st.b * 10, dy = -Math.sin(rad) * st.b * 8;
          const x0 = cx - rw / 2 - dx / 2, y0 = cy - rh / 2 - dy / 2;
          return `
            <polygon points="${x0},${y0} ${x0 + rw},${y0} ${x0 + rw + dx},${y0 + dy} ${x0 + dx},${y0 + dy}" fill="var(--ml-cyan)" fill-opacity="${f === 'base' ? 0.55 : 0.25}" stroke="var(--ml-cyan)" stroke-width="2" />
            <polygon points="${x0 + rw},${y0} ${x0 + rw + dx},${y0 + dy} ${x0 + rw + dx},${y0 + rh + dy} ${x0 + rw},${y0 + rh}" fill="var(--ml-orange)" fill-opacity="${f === 'csa' ? 0.5 : 0.24}" stroke="var(--ml-orange)" stroke-width="2" />
            <rect x="${x0}" y="${y0}" width="${rw}" height="${rh}" fill="${f === 'vol' ? 'var(--ml-green)' : 'var(--ml-blue)'}" fill-opacity="${f === 'csa' || f === 'vol' ? 0.42 : 0.25}" stroke="var(--ml-blue)" stroke-width="2.4" />
            <text x="${x0 + rw / 2}" y="${y0 + rh + 18}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-cyan)">l = ${st.l} cm, b = ${st.b} cm, h = ${st.h} cm</text>
          `;
        },
        renderControls(st) {
          const f = st.focus || 'all';
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                ${['cuboid', 'cylinder', 'cone', 'sphere'].map(k => `<button class="ml-btn ${st.kind === k ? 'active' : ''}" onclick="MathLabCore.act('kind','${k}')">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;">Highlight What We Calculate</div>
              <div class="ml-btn-row">
                <button class="ml-btn ${f === 'all' ? 'active' : ''}" onclick="MathLabCore.act('focus','all')">All</button>
                <button class="ml-btn ${f === 'csa' ? 'active' : ''}" onclick="MathLabCore.act('focus','csa')">Side / CSA</button>
                <button class="ml-btn ${f === 'base' ? 'active' : ''}" onclick="MathLabCore.act('focus','base')">Base / Lids</button>
                <button class="ml-btn ${f === 'vol' ? 'active' : ''}" onclick="MathLabCore.act('focus','vol')">Volume</button>
              </div>
              ${st.kind !== 'cuboid' ? `
                <div class="ml-ctrl-label"><span>Radius r</span><span class="ml-ctrl-val">${st.r} cm</span></div>
                <input class="ml-slider" type="range" aria-label="Radius r" min="2" max="7" value="${st.r}" oninput="MathLabCore.act('r',this.value)">
              ` : `
                <div class="ml-ctrl-label"><span>Length l</span><span class="ml-ctrl-val">${st.l} cm</span></div>
                <input class="ml-slider" type="range" aria-label="Length l" min="2" max="9" value="${st.l}" oninput="MathLabCore.act('l',this.value)">
                <div class="ml-ctrl-label"><span>Breadth b</span><span class="ml-ctrl-val">${st.b} cm</span></div>
                <input class="ml-slider" type="range" aria-label="Breadth b" min="2" max="7" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              `}
              ${st.kind !== 'sphere' ? `
                <div class="ml-ctrl-label"><span>Height h</span><span class="ml-ctrl-val">${st.h} cm</span></div>
                <input class="ml-slider" type="range" aria-label="Height h" min="2" max="9" value="${st.h}" oninput="MathLabCore.act('h',this.value)">
              ` : ''}
              <div class="ml-ctrl-label"><span>3D View Tilt</span><span class="ml-ctrl-val">${st.yaw}°</span></div>
              <input class="ml-slider" type="range" aria-label="3D view tilt" min="10" max="65" value="${st.yaw}" oninput="MathLabCore.act('yaw',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = (name === 'kind' || name === 'focus') ? val : Number(val); },
        challenge: {
          prompt: 'Build a Cuboid with exact Volume = 120 cm³ (for example l = 6, b = 4, h = 5).',
          type: 'state',
          hint: 'Switch to Cuboid and adjust l × b × h = 120!',
          verify(st) {
            return (st.kind === 'cuboid' && st.l * st.b * st.h === 120)
              ? { ok: true, msg: `Exact! ${st.l} × ${st.b} × ${st.h} = 120 cm³.` }
              : { ok: false, msg: `Select Cuboid with l × b × h = 120 cm³.` };
          }
        }
      },

      {
        id: '9.14.2', num: '14.2', shortTitle: '2D Nets Unfold',
        title: '14.2 Unfolding 3D Solids into 2D Nets (Why Surface Area Works!)',
        explore: 'Unfolding a cylinder peels its curved wall into a flat rectangle of width 2πr and height h, plus two πr² circular lids! Unfolding a cube reveals 6 equal squares!',
        realWorld: 'Cardboard box die-cutting and tin-can label printing lay flat 2D nets before folding.',
        keyTerms: '2D Net, Cylinder Wall = 2πr × h, 6 Square Faces (6a²).',
        instruction: 'Toggle Folded vs Unfolded 2D Net for Cube and Cylinder.',
        initState() { return { shape: 'cylinder', unfolded: true, r: 3, h: 5 }; },
        getReadout(st) {
          const m = st.shape === 'cube'
            ? { tsa: 6 * st.h * st.h, note: `6 × ${st.h}² = ${6 * st.h * st.h} cm²` }
            : { tsa: solidMetrics('cylinder', st.r, st.h, 0, 0).tsa, note: `2π(${st.r})(${st.h}) + 2π(${st.r})²` };
          return [{ cls: 'green', text: `Surface Area = ${m.tsa} cm² (${m.note})` }];
        },
        getSteps(st) {
          if (st.shape === 'cube') {
            return [
              { title: 'One Square Face Area', formula: 'Face = a²', sub: `${st.h} × ${st.h} cm`, result: `${st.h * st.h} cm²` },
              { title: 'Sum All 6 Congruent Faces', formula: 'TSA = 6 × a²', sub: `6 × ${st.h * st.h}`, result: `${6 * st.h * st.h} cm²` }
            ];
          }
          const circ = (2 * PI * st.r).toFixed(2), wall = (2 * PI * st.r * st.h).toFixed(2), lids = (2 * PI * st.r * st.r).toFixed(2);
          return [
            { title: 'Unroll Rim into Rectangle Width', formula: 'Width = 2πr', sub: `2 × 3.1416 × ${st.r}`, result: `${circ} cm` },
            { title: 'Flat Wall Rectangle Area', formula: 'Wall = Width × h', sub: `${circ} × ${st.h}`, result: `${wall} cm²` },
            { title: 'Add Both Circular Lids (2 × πr²)', formula: 'TSA = Wall + 2πr²', sub: `${wall} + ${lids}`, result: `${(Number(wall) + Number(lids)).toFixed(2)} cm²` }
          ];
        },
        getObservation(st) {
          return st.shape === 'cylinder'
            ? `Unrolled cylinder wall has width = circumference 2πr ≈ ${(2 * PI * st.r).toFixed(1)} cm and height h = ${st.h} cm!`
            : `Cube unfolds into 6 congruent ${st.h}×${st.h} squares → Total Area = 6a² = ${6 * st.h * st.h} cm².`;
        },
        renderSVG(st) {
          if (st.shape === 'cube') {
            const s = 44, x0 = 260, y0 = 155;
            const faces = [[x0, y0], [x0 - s, y0], [x0 + s, y0], [x0 + 2 * s, y0], [x0, y0 - s], [x0, y0 + s]];
            return faces.map(([x, y], i) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="var(--ml-blue)" fill-opacity="${0.22 + i * 0.05}" stroke="var(--ml-blue)" stroke-width="2" />`).join('');
          }
          const rw = Math.round(2 * PI * st.r * 14), rh = st.h * 22, x0 = 340 - rw / 2, y0 = 210 - rh / 2;
          const cr = st.r * 10;
          return `
            <rect x="${x0}" y="${y0}" width="${rw}" height="${rh}" fill="var(--ml-blue)" fill-opacity="0.25" stroke="var(--ml-blue)" stroke-width="2.2" />
            <circle cx="340" cy="${y0 - cr - 6}" r="${cr}" fill="var(--ml-orange)" fill-opacity="0.25" stroke="var(--ml-orange)" stroke-width="2" />
            <circle cx="340" cy="${y0 + rh + cr + 6}" r="${cr}" fill="var(--ml-orange)" fill-opacity="0.25" stroke="var(--ml-orange)" stroke-width="2" />
            <text x="340" y="215" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">2πr × h = ${(2 * PI * st.r * st.h).toFixed(1)} cm²</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn ${st.shape === 'cylinder' ? 'active' : ''}" onclick="MathLabCore.act('shape','cylinder')">Cylinder Net</button>
                <button class="ml-btn ${st.shape === 'cube' ? 'active' : ''}" onclick="MathLabCore.act('shape','cube')">Cube Net</button>
              </div>
              <div class="ml-ctrl-label"><span>Size / Height</span><span class="ml-ctrl-val">${st.h} cm</span></div>
              <input class="ml-slider" type="range" aria-label="Height" min="3" max="6" value="${st.h}" oninput="MathLabCore.act('h',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = name === 'shape' ? val : Number(val); },
        challenge: {
          prompt: 'What is the Total Surface Area (cm²) of a Cube with side edge a = 5 cm?',
          type: 'numeric',
          placeholder: 'Enter cube TSA...',
          hint: '6 faces × (5 × 5)!',
          verify(st, ans) {
            return Number(ans) === 150
              ? { ok: true, msg: 'Exact! 6 × 25 = 150 cm².' }
              : { ok: false, msg: 'Multiply 6 faces by side² = 25!' };
          }
        }
      },

      {
        id: '9.14.3', num: '14.3', shortTitle: 'Cone vs Cylinder 1:3',
        title: '14.3 Capacity Comparison: Why 3 Cones Fill 1 Matching Cylinder!',
        explore: 'For the same radius r and height h, pouring 3 full cones of water fills 1 cylinder completely: V_cone = ⅓ πr²h!',
        realWorld: 'Conical grain funnels vs cylindrical silos compare exact storage capacity with identical footprint.',
        keyTerms: '3:1 Volume Ratio, Cylinder πr²h, Cone ⅓πr²h, Litre Conversion.',
        instruction: 'Pour 1, 2, or 3 cones into the matching cylinder and resize r and h.',
        initState() { return { pours: 1, r: 3, h: 6 }; },
        getReadout(st) {
          const vCyl = PI * st.r * st.r * st.h;
          const vCone = vCyl / 3;
          return [
            { cls: 'orange', text: `${st.pours} Cone(s) = ${(st.pours * vCone).toFixed(1)} cm³` },
            { cls: 'green', text: `Cylinder = ${vCyl.toFixed(1)} cm³ (${Math.round((st.pours / 3) * 100)}% full)` }
          ];
        },
        getSteps(st) {
          const vCyl = PI * st.r * st.r * st.h;
          const vCone = vCyl / 3;
          return [
            { title: 'Full Cylinder Volume', formula: 'V_cyl = π × r² × h', sub: `3.1416 × ${st.r}² × ${st.h}`, result: `${vCyl.toFixed(2)} cm³` },
            { title: 'Single Cone Volume (⅓ Cylinder)', formula: 'V_cone = ⅓ × V_cyl', sub: `${vCyl.toFixed(2)} ÷ 3`, result: `${vCone.toFixed(2)} cm³` },
            { title: `Poured ${st.pours} of 3 Cones`, formula: `${st.pours} × V_cone`, sub: `${st.pours} × ${vCone.toFixed(2)} fills ${Math.round((st.pours / 3) * 100)}%`, result: `${(st.pours * vCone).toFixed(2)} cm³` }
          ];
        },
        getObservation(st) {
          return `Pouring ${st.pours} cone(s) fills ${st.pours}/3 of the cylinder! At 3 cones, 3 × (⅓πr²h) = πr²h (100% full).`;
        },
        renderSVG(st) {
          const fillH = Math.round((st.pours / 3) * 150);
          return `
            <rect x="255" y="100" width="170" height="160" rx="8" fill="none" stroke="var(--ml-blue)" stroke-width="3" />
            <rect x="258" y="${258 - fillH}" width="164" height="${fillH}" rx="4" fill="var(--ml-cyan)" fill-opacity="0.45" />
            <text x="340" y="290" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-cyan)">${st.pours} / 3 Full (${Math.round((st.pours / 3) * 100)}%)</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Pour Cones</div>
              <div class="ml-btn-row">
                ${[1, 2, 3].map(k => `<button class="ml-btn ${st.pours === k ? 'active' : ''}" onclick="MathLabCore.act('pours',${k})">${k} Cone${k > 1 ? 's' : ''}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) { st.pours = Number(val); },
        challenge: {
          prompt: 'If a cylinder has Volume = 90 cm³, what is the volume (cm³) of a cone with the exact same radius and height?',
          type: 'numeric',
          placeholder: 'Enter cone volume...',
          hint: 'Divide cylinder volume by 3!',
          verify(st, ans) {
            return Number(ans) === 30
              ? { ok: true, msg: 'Exact! ⅓ × 90 = 30 cm³.' }
              : { ok: false, msg: 'Take ⅓ of 90 cm³!' };
          }
        }
      },

      {
        id: '9.14.4', num: '14.4', shortTitle: 'Capacity & Dimensions',
        title: '14.4 Volume Units (1 m³ = 1000 L) & Missing Height Solver',
        explore: 'Because 1000 cm³ = 1 Litre and 1 m³ = 1,000,000 cm³ = 1000 Litres, you can convert any tank volume into litres and solve backwards for missing height h = V / (l·b)!',
        realWorld: 'Water tankers, aquariums, and overhead tanks specify dimensions in metres/cm and capacity in litres.',
        keyTerms: '1000 cm³ = 1 L, 1 m³ = 1000 L, Missing Height h = V / Base Area.',
        instruction: 'Adjust base Area and Target Volume to compute required height and capacity in Litres.',
        initState() { return { vol: 240, baseArea: 24 }; },
        getReadout(st) {
          const h = Math.round((st.vol / st.baseArea) * 100) / 100;
          return [
            { cls: 'blue', text: `Volume = ${st.vol} m³ = ${(st.vol * 1000).toLocaleString()} L` },
            { cls: 'green', text: `Required Height h = ${h} m` }
          ];
        },
        getSteps(st) {
          const h = Math.round((st.vol / st.baseArea) * 100) / 100;
          return [
            { title: 'Convert Volume to Litres', formula: '1 m³ = 1,000 Litres', sub: `${st.vol} × 1,000`, result: `${(st.vol * 1000).toLocaleString()} L` },
            { title: 'Solve Missing Height', formula: 'h = Volume ÷ Base Area', sub: `${st.vol} ÷ ${st.baseArea}`, result: `${h} m` }
          ];
        },
        getObservation(st) {
          const h = Math.round((st.vol / st.baseArea) * 100) / 100;
          return `Height = Volume ÷ Base Area = ${st.vol} ÷ ${st.baseArea} = ${h} m. Capacity = ${st.vol * 1000} Litres.`;
        },
        renderStage(st) {
          const h = Math.round((st.vol / st.baseArea) * 100) / 100;
          return `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">
              <div class="ml-box ml-box-blue"><strong>Volume (m³)</strong><div>${st.vol} m³</div></div>
              <div class="ml-box ml-box-purple"><strong>Capacity (Litres)</strong><div>${(st.vol * 1000).toLocaleString()} L</div></div>
              <div class="ml-box ml-box-green"><strong>Missing Height</strong><div>${h} m</div></div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Volume (m³)</span><span class="ml-ctrl-val">${st.vol} m³</span></div>
              <input class="ml-slider" type="range" aria-label="Volume" min="20" max="400" step="10" value="${st.vol}" oninput="MathLabCore.act('vol',this.value)">
              <div class="ml-ctrl-label"><span>Base Area (m²)</span><span class="ml-ctrl-val">${st.baseArea} m²</span></div>
              <input class="ml-slider" type="range" aria-label="Base Area" min="5" max="60" value="${st.baseArea}" oninput="MathLabCore.act('baseArea',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'A water tank holds 4,500 Litres. How many cubic metres (m³) is that?',
          type: 'numeric',
          placeholder: 'Enter volume in m³...',
          hint: 'Divide Litres by 1,000!',
          verify(st, ans) {
            return Math.abs(Number(ans) - 4.5) < 0.01
              ? { ok: true, msg: 'Exact! 4,500 ÷ 1,000 = 4.5 m³.' }
              : { ok: false, msg: 'Remember 1 m³ = 1,000 Litres!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-14', Ch9_14);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_14;
})(typeof window !== 'undefined' ? window : globalThis);
