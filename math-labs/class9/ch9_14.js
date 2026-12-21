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
        initState() { return { kind: 'cylinder', r: 4, h: 6, l: 6, b: 4, yaw: 25 }; },
        getReadout(st) {
          const m = solidMetrics(st.kind, st.r, st.h, st.l, st.b);
          return [
            { cls: 'blue', text: `TSA = ${m.tsa} cm²` },
            { cls: 'orange', text: `CSA/LSA = ${m.csa} cm²` },
            { cls: 'green', text: `Volume = ${m.vol} cm³` }
          ];
        },
        getObservation(st) {
          const m = solidMetrics(st.kind, st.r, st.h, st.l, st.b);
          if (st.kind === 'cuboid') return `Cuboid (${st.l}×${st.b}×${st.h}): TSA = 2(lb+bh+hl) = ${m.tsa} cm², Volume = l·b·h = ${m.vol} cm³.`;
          if (st.kind === 'cylinder') return `Cylinder (r=${st.r}, h=${st.h}): CSA = 2πrh = ${m.csa} cm², TSA = 2πr(r+h) = ${m.tsa} cm², Volume = πr²h = ${m.vol} cm³.`;
          if (st.kind === 'cone') return `Cone (r=${st.r}, h=${st.h}, slant l=${m.slant}): CSA = πrl = ${m.csa} cm², Volume = ⅓πr²h = ${m.vol} cm³.`;
          return `Sphere (r=${st.r}): Surface Area = 4πr² = ${m.tsa} cm², Volume = (4/3)πr³ = ${m.vol} cm³.`;
        },
        renderSVG(st) {
          const cx = 340, cy = 220, sc = 18;
          if (st.kind === 'cylinder') {
            const rx = st.r * sc, ry = Math.max(12, rx * 0.32), hh = st.h * sc;
            const topY = cy - hh / 2, botY = cy + hh / 2;
            return `
              <path d="M ${cx - rx} ${topY} L ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY} L ${cx + rx} ${topY}" fill="var(--ml-blue)" fill-opacity="0.24" stroke="var(--ml-blue)" stroke-width="2.4" />
              <ellipse cx="${cx}" cy="${topY}" rx="${rx}" ry="${ry}" fill="var(--ml-cyan)" fill-opacity="0.32" stroke="var(--ml-cyan)" stroke-width="2.2" />
              <ellipse cx="${cx}" cy="${botY}" rx="${rx}" ry="${ry}" fill="none" stroke="var(--ml-blue)" stroke-width="1.6" stroke-dasharray="4,3" />
              <text x="${cx + rx + 14}" y="${cy}" font-size="12.5" font-weight="800" fill="var(--ml-orange)">h = ${st.h} cm</text>
              <text x="${cx}" y="${topY - ry - 8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-cyan)">r = ${st.r} cm</text>
            `;
          }
          if (st.kind === 'cone') {
            const rx = st.r * sc, ry = Math.max(12, rx * 0.32), hh = st.h * sc;
            const apexY = cy - hh / 2, baseY = cy + hh / 2;
            return `
              <path d="M ${cx} ${apexY} L ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${baseY} Z" fill="var(--ml-orange)" fill-opacity="0.28" stroke="var(--ml-orange)" stroke-width="2.4" />
              <ellipse cx="${cx}" cy="${baseY}" rx="${rx}" ry="${ry}" fill="var(--ml-orange)" fill-opacity="0.16" stroke="var(--ml-orange)" stroke-width="1.8" />
              <line x1="${cx}" y1="${apexY}" x2="${cx}" y2="${baseY}" stroke="var(--ml-cyan)" stroke-width="2" stroke-dasharray="4,3" />
              <text x="${cx + 10}" y="${cy}" font-size="12" font-weight="800" fill="var(--ml-cyan)">h=${st.h}</text>
            `;
          }
          if (st.kind === 'sphere') {
            const rr = st.r * sc * 1.4;
            return `
              <circle cx="${cx}" cy="${cy}" r="${rr}" fill="var(--ml-purple)" fill-opacity="0.28" stroke="var(--ml-purple)" stroke-width="2.5" />
              <ellipse cx="${cx}" cy="${cy}" rx="${rr}" ry="${rr * 0.3}" fill="none" stroke="var(--ml-cyan)" stroke-width="1.8" stroke-dasharray="5,3" />
              <line x1="${cx}" y1="${cy}" x2="${cx + rr}" y2="${cy}" stroke="var(--ml-orange)" stroke-width="2.4" />
              <text x="${cx + rr / 2}" y="${cy - 8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-orange)">r = ${st.r} cm</text>
            `;
          }
          // Cuboid pseudo-3D projection
          const rad = (st.yaw * Math.PI) / 180;
          const rw = st.l * sc * 1.2, rh = st.h * sc * 1.2, dx = Math.cos(rad) * st.b * 10, dy = -Math.sin(rad) * st.b * 8;
          const x0 = cx - rw / 2 - dx / 2, y0 = cy - rh / 2 - dy / 2;
          return `
            <polygon points="${x0},${y0} ${x0 + rw},${y0} ${x0 + rw + dx},${y0 + dy} ${x0 + dx},${y0 + dy}" fill="var(--ml-cyan)" fill-opacity="0.28" stroke="var(--ml-cyan)" stroke-width="2" />
            <polygon points="${x0 + rw},${y0} ${x0 + rw + dx},${y0 + dy} ${x0 + rw + dx},${y0 + rh + dy} ${x0 + rw},${y0 + rh}" fill="var(--ml-orange)" fill-opacity="0.24" stroke="var(--ml-orange)" stroke-width="2" />
            <rect x="${x0}" y="${y0}" width="${rw}" height="${rh}" fill="var(--ml-blue)" fill-opacity="0.28" stroke="var(--ml-blue)" stroke-width="2.4" />
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                ${['cuboid', 'cylinder', 'cone', 'sphere'].map(k => `<button class="ml-btn ${st.kind === k ? 'active' : ''}" onclick="MathLabCore.act('kind','${k}')">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}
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
            </div>
          `;
        },
        action(st, name, val) { st[name] = name === 'kind' ? val : Number(val); },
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
