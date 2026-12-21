/**
 * Class 10 — Part II, Chapter 12: Surface Areas and Volumes (CBSE/NCERT)
 * 7 Interactive Labs: 3D Solid Builder, 8-Step Formula Lab, Cone vs Cylinder 1:3, 2D Nets, Combinations, Conversion, Capacity Challenge
 */
(function (global) {
  'use strict';

  const PI = Math.PI;

  function calcSolid(shape, d) {
    const r = d.r || 4, h = d.h || 6, a = d.a || 5, l = d.l || 6, w = d.w || 4;
    if (shape === 'cube') {
      return { name: 'Cube', lsa: 4 * a * a, tsa: 6 * a * a, vol: a * a * a, lsaLabel: 'LSA (4a²)', tsaFormula: `6 × ${a}²`, volFormula: `${a}³`, lsaFormula: `4 × ${a}²` };
    }
    if (shape === 'cuboid') {
      const lsa = 2 * h * (l + w), tsa = 2 * (l * w + w * h + h * l), vol = l * w * h;
      return { name: 'Cuboid', lsa, tsa, vol, lsaLabel: 'LSA 2h(l+b)', tsaFormula: `2(${l}×${w}+${w}×${h}+${h}×${l})`, volFormula: `${l}×${w}×${h}`, lsaFormula: `2×${h}(${l}+${w})` };
    }
    if (shape === 'cylinder') {
      const csa = 2 * PI * r * h, tsa = 2 * PI * r * (r + h), vol = PI * r * r * h;
      return { name: 'Cylinder', lsa: csa, tsa, vol, lsaLabel: 'CSA (2πrh)', tsaFormula: `2π(${r})(${r}+${h})`, volFormula: `π(${r}²)(${h})`, lsaFormula: `2π(${r})(${h})` };
    }
    if (shape === 'cone') {
      const sl = Math.sqrt(r * r + h * h);
      const csa = PI * r * sl, tsa = PI * r * (r + sl), vol = (1 / 3) * PI * r * r * h;
      return { name: 'Cone', slant: sl, lsa: csa, tsa, vol, lsaLabel: 'CSA (πrl)', tsaFormula: `π(${r})(${r}+${sl.toFixed(2)})`, volFormula: `⅓π(${r}²)(${h})`, lsaFormula: `π(${r})(${sl.toFixed(2)})` };
    }
    if (shape === 'sphere') {
      const sa = 4 * PI * r * r, vol = (4 / 3) * PI * r * r * r;
      return { name: 'Sphere', lsa: sa, tsa: sa, vol, lsaLabel: 'Surface Area (4πr²)', tsaFormula: `4π(${r}²)`, volFormula: `(4/3)π(${r}³)`, lsaFormula: `4π(${r}²)` };
    }
    const csa = 2 * PI * r * r, tsa = 3 * PI * r * r, vol = (2 / 3) * PI * r * r * r;
    return { name: 'Hemisphere', lsa: csa, tsa, vol, lsaLabel: 'CSA (2πr²)', tsaFormula: `3π(${r}²)`, volFormula: `(2/3)π(${r}³)`, lsaFormula: `2π(${r}²)` };
  }

  function render3DSolidSVG(shape, d, yawDeg) {
    const yaw = (yawDeg || 25) * PI / 180;
    const dx = Math.cos(yaw) * 28, dy = Math.sin(yaw) * 14;
    if (shape === 'cube' || shape === 'cuboid') {
      const bw = shape === 'cube' ? d.a * 18 : d.l * 16;
      const bh = shape === 'cube' ? d.a * 18 : d.h * 16;
      const dep = shape === 'cube' ? d.a * 8 : d.w * 8;
      const ox = (Math.cos(yaw) * dep) + 12, oy = -(Math.sin(yaw) * dep * 0.65) - 10;
      const x0 = 320 - bw / 2, y0 = 225 - bh / 2;
      return `
        <rect x="${x0 + ox}" y="${y0 + oy}" width="${bw}" height="${bh}" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <polygon points="${x0},${y0} ${x0 + ox},${y0 + oy} ${x0 + bw + ox},${y0 + oy} ${x0 + bw},${y0}" fill="rgba(56,189,248,0.22)" stroke="var(--ml-blue)" stroke-width="2"/>
        <polygon points="${x0 + bw},${y0} ${x0 + bw + ox},${y0 + oy} ${x0 + bw + ox},${y0 + bh + oy} ${x0 + bw},${y0 + bh}" fill="rgba(249,115,22,0.18)" stroke="var(--ml-orange)" stroke-width="2"/>
        <rect x="${x0}" y="${y0}" width="${bw}" height="${bh}" fill="rgba(56,189,248,0.16)" stroke="var(--ml-blue)" stroke-width="2.5"/>
        <text x="${x0 + bw / 2}" y="${y0 + bh + 22}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">${shape === 'cube' ? `a = ${d.a} cm` : `l = ${d.l} cm, b = ${d.w} cm, h = ${d.h} cm`}</text>
      `;
    }
    if (shape === 'cylinder') {
      const rx = Math.min(95, 25 + d.r * 9), cyTop = 125, cyBot = Math.min(310, 145 + d.h * 14), ry = Math.max(12, Math.abs(Math.sin(yaw)) * 22 + 12);
      return `
        <path d="M ${340 - rx} ${cyTop} L ${340 - rx} ${cyBot} A ${rx} ${ry} 0 0 0 ${340 + rx} ${cyBot} L ${340 + rx} ${cyTop} Z" fill="rgba(56,189,248,0.15)" stroke="var(--ml-blue)" stroke-width="2.5"/>
        <ellipse cx="340" cy="${cyBot}" rx="${rx}" ry="${ry}" fill="none" stroke="var(--ml-blue)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <ellipse cx="340" cy="${cyTop}" rx="${rx}" ry="${ry}" fill="rgba(56,189,248,0.28)" stroke="var(--ml-blue)" stroke-width="2.5"/>
        <line x1="340" y1="${cyTop}" x2="${340 + rx}" y2="${cyTop}" stroke="var(--ml-orange)" stroke-width="2.5"/>
        <text x="${340 + rx / 2}" y="${cyTop - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">r = ${d.r} cm</text>
        <line x1="${340 + rx + 18}" y1="${cyTop}" x2="${340 + rx + 18}" y2="${cyBot}" stroke="var(--ml-green)" stroke-width="2"/>
        <text x="${340 + rx + 26}" y="${(cyTop + cyBot) / 2}" font-size="12" font-weight="800" fill="var(--ml-green)">h = ${d.h} cm</text>
      `;
    }
    if (shape === 'cone') {
      const rx = Math.min(95, 25 + d.r * 9), cyBot = 290, apexY = Math.max(70, cyBot - d.h * 17), ry = Math.max(12, Math.abs(Math.sin(yaw)) * 20 + 12);
      const sl = Math.sqrt(d.r * d.r + d.h * d.h).toFixed(2);
      return `
        <path d="M 340 ${apexY} L ${340 - rx} ${cyBot} A ${rx} ${ry} 0 0 0 ${340 + rx} ${cyBot} Z" fill="rgba(168,85,247,0.16)" stroke="var(--ml-purple)" stroke-width="2.5"/>
        <ellipse cx="340" cy="${cyBot}" rx="${rx}" ry="${ry}" fill="rgba(56,189,248,0.18)" stroke="var(--ml-blue)" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="340" y1="${apexY}" x2="340" y2="${cyBot}" stroke="var(--ml-green)" stroke-width="2" stroke-dasharray="5 3"/>
        <line x1="340" y1="${cyBot}" x2="${340 + rx}" y2="${cyBot}" stroke="var(--ml-orange)" stroke-width="2.5"/>
        <text x="${340 + rx / 2}" y="${cyBot - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ml-orange)">r=${d.r}</text>
        <text x="332" y="${(apexY + cyBot) / 2}" text-anchor="end" font-size="11" font-weight="800" fill="var(--ml-green)">h=${d.h}</text>
        <text x="${340 + rx / 2 + 22}" y="${(apexY + cyBot) / 2}" font-size="11" font-weight="800" fill="var(--ml-purple)">l=${sl} cm</text>
      `;
    }
    if (shape === 'sphere') {
      const rr = Math.min(110, 35 + d.r * 9);
      return `
        <circle cx="340" cy="210" r="${rr}" fill="rgba(56,189,248,0.16)" stroke="var(--ml-blue)" stroke-width="2.5"/>
        <ellipse cx="340" cy="210" rx="${rr}" ry="${Math.max(14, rr * 0.28)}" fill="none" stroke="var(--ml-blue)" stroke-width="1.6" stroke-dasharray="5 4"/>
        <line x1="340" y1="210" x2="${340 + rr}" y2="210" stroke="var(--ml-orange)" stroke-width="2.5"/>
        <text x="${340 + rr / 2}" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">r = ${d.r} cm</text>
      `;
    }
    const rr = Math.min(110, 35 + d.r * 9), ry = Math.max(16, rr * 0.28);
    return `
      <path d="M ${340 - rr} 225 A ${rr} ${rr} 0 0 1 ${340 + rr} 225 Z" fill="rgba(16,185,129,0.18)" stroke="var(--ml-green)" stroke-width="2.5"/>
      <ellipse cx="340" cy="225" rx="${rr}" ry="${ry}" fill="rgba(56,189,248,0.22)" stroke="var(--ml-blue)" stroke-width="2.2"/>
      <line x1="340" y1="225" x2="${340 + rr}" y2="225" stroke="var(--ml-orange)" stroke-width="2.5"/>
      <text x="${340 + rr / 2}" y="216" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">r = ${d.r} cm</text>
      <text x="340" y="275" text-anchor="middle" font-size="11" fill="var(--ml-blue)">Flat circular base = πr² (included in TSA 3πr²)</text>
    `;
  }

  const Ch10_12 = {
    num: 12, displayNum: 12, grade: 10, part: 2,
    title: 'Surface Areas and Volumes',
    subtitle: '3D Solids, Slant Height l = √(r²+h²), Cone:Cylinder 1:3 Ratio, Unfolded Nets, Combined Solids, Recasting & Capacity',
    icon: '🧊',
    modules: [
      {
        id: '10.12.1', num: '12.1', shortTitle: '3D Solid Builder',
        title: '12.1 Interactive 3D Solid Builder (Cube, Cuboid, Cylinder, Cone, Sphere & Hemisphere)',
        explore: 'Switch freely between all 6 NCERT solids, rotate viewing yaw angle, or toggle Radius vs Diameter input mode! Watch how Cone slant height l = √(r²+h²) emerges from Pythagoras!',
        realWorld: 'Packaging boxes, cylindrical water pipes, conical circus tents, spherical balls, and hemispherical domes.',
        keyTerms: 'CSA/LSA (curved/lateral walls), TSA (walls + lids), Volume (3D inner space), Slant Height l = √(r²+h²).',
        instruction: 'Select a solid below, toggle Radius/Diameter mode, rotate yaw angle, and watch CSA, TSA, and Volume update.',
        formulas: [
          { eq: 'Cylinder: CSA = 2πrh, TSA = 2πr(r+h), V = πr²h', vars: 'r = d/2, h = perpendicular height', condition: 'Divide Diameter by 2 first before using any formula!', example: 'r=3, h=4 ⇒ Cone slant height l = √(3²+4²) = 5 cm' },
          { eq: 'Cone: l = √(r²+h²), CSA = πrl, V = ⅓πr²h   |   Sphere: SA = 4πr², V = 4/3 πr³', vars: 'Hemisphere: CSA = 2πr², TSA = 3πr²', condition: 'Never confuse perpendicular height h with slant height l!', example: 'Hemisphere adds πr² flat base to 2πr² curved shell = 3πr²' }
        ],
        initState() { return { shape: 'cone', r: 3, h: 4, a: 5, l: 6, w: 4, yaw: 28, useDiameter: false }; },
        getReadout(st) {
          const m = calcSolid(st.shape, st);
          const out = [
            { cls: 'blue', text: `${m.lsaLabel} = ${m.lsa.toFixed(2)} cm²` },
            { cls: 'orange', text: `TSA = ${m.tsa.toFixed(2)} cm²` },
            { cls: 'green', text: `Volume = ${m.vol.toFixed(2)} cm³` }
          ];
          if (m.slant) out.push({ cls: 'purple', text: `l = ${m.slant.toFixed(2)} cm` });
          return out;
        },
        getSteps(st) {
          const m = calcSolid(st.shape, st);
          if (st.shape === 'cylinder') {
            const r2 = st.r * st.r, coeff = r2 * st.h, raw = (coeff * 3.14159).toFixed(4);
            return [
              { title: '1. Identify Solid & Given Values', what: 'Confirm radius r (converted from diameter d/2 if needed) and perpendicular height h.', formula: `Cylinder: r = ${st.r} cm, h = ${st.h} cm`, sub: 'Circular base radius r is perpendicular to height h.', result: `r=${st.r}, h=${st.h}` },
              { title: '2. Select & Substitute Volume Formula', what: 'Multiply circular base area πr² by height h.', formula: `V = πr²h = π × ${st.r}² × ${st.h}`, sub: 'Square applies ONLY to radius r (compute r² first!).', result: `π×${st.r}²×${st.h}` },
              { title: '3. Square Radius & Multiply by Height', what: `Calculate ${st.r}² = ${r2}, then multiply ${r2} × ${st.h} = ${coeff}.`, formula: `V = ${coeff}π cm³ (exact)`, sub: `Exact π form prevents rounding drift before final step.`, result: `${coeff}π cm³` },
              { title: '4. Compute Approximate Decimal Value & Surface Area', what: 'Replace π ≈ 3.14159 for volume alongside CSA and TSA.', formula: `V = ${coeff} × 3.14159 = ${raw} ≈ ${m.vol.toFixed(2)} cm³ | CSA = ${m.lsa.toFixed(2)} cm², TSA = ${m.tsa.toFixed(2)} cm²`, sub: '≈ indicates decimal approximation of irrational π.', result: `≈ ${m.vol.toFixed(2)} cm³` }
            ];
          }
          const steps = [];
          if (st.shape === 'cone') {
            steps.push({ title: '1. Find Slant Height l via Pythagoras', formula: `l = √(${st.r}² + ${st.h}²) = √(${st.r * st.r + st.h * st.h}) = ${m.slant.toFixed(2)} cm`, sub: 'Vertical height h, radius r, and slant l form a right triangle.', result: `${m.slant.toFixed(2)} cm` });
          }
          steps.push(
            { title: `${st.shape === 'cone' ? '2' : '1'}. Compute ${m.lsaLabel}`, formula: `${m.lsaFormula} = ${m.lsa.toFixed(2)} cm²`, sub: 'Measures wrapping/painting around curved side walls (excludes top/bottom caps).', result: `${m.lsa.toFixed(2)} cm²` },
            { title: `${st.shape === 'cone' ? '3' : '2'}. Compute Total Surface Area & Volume`, formula: `TSA = ${m.tsaFormula} = ${m.tsa.toFixed(2)} cm²  |  V = ${m.volFormula} = ${m.vol.toFixed(2)} cm³`, sub: 'Surface Area is ALWAYS in square units (cm²); Volume is ALWAYS in cubic units (cm³)!', result: `${m.vol.toFixed(2)} cm³` }
          );
          return steps;
        },
        getObservation(st) {
          const m = calcSolid(st.shape, st);
          return `${m.name}: TSA = ${m.tsa.toFixed(2)} cm² covers all exterior faces, while Volume = ${m.vol.toFixed(2)} cm³ fills inside.`;
        },
        renderSVG(st) { return render3DSolidSVG(st.shape, st, st.yaw); },
        renderControls(st) {
          const shapeBtns = ['cube', 'cuboid', 'cylinder', 'cone', 'sphere', 'hemisphere'].map(s => `<button class="ml-pill-btn ${st.shape === s ? 'active' : ''}" onclick="MathLabCore.act('shape','${s}')">${s[0].toUpperCase() + s.slice(1)}</button>`).join('');
          let dims = '';
          if (st.shape === 'cube') dims = `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Edge a (cm)</span><span class="ml-ctrl-val">${st.a}</span></div><input class="ml-slider" type="range" min="2" max="10" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></div>`;
          else if (st.shape === 'cuboid') dims = `
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Length l</span><span class="ml-ctrl-val">${st.l}</span></div><input class="ml-slider" type="range" min="2" max="12" value="${st.l}" oninput="MathLabCore.act('l',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Breadth b</span><span class="ml-ctrl-val">${st.w}</span></div><input class="ml-slider" type="range" min="2" max="10" value="${st.w}" oninput="MathLabCore.act('w',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Height h</span><span class="ml-ctrl-val">${st.h}</span></div><input class="ml-slider" type="range" min="2" max="10" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></div>`;
          else {
            const valShown = st.useDiameter ? (st.r * 2) : st.r;
            dims = `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>${st.useDiameter ? 'Diameter d (cm)' : 'Radius r (cm)'}</span><span class="ml-ctrl-val">${valShown} ${st.useDiameter ? `(r=${st.r})` : ''}</span></div><input class="ml-slider" type="range" min="${st.useDiameter ? 4 : 2}" max="${st.useDiameter ? 16 : 8}" step="${st.useDiameter ? 2 : 1}" value="${valShown}" oninput="MathLabCore.act('rd',this.value)"></div>`;
            if (st.shape === 'cylinder' || st.shape === 'cone') dims += `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Height h (cm)</span><span class="ml-ctrl-val">${st.h}</span></div><input class="ml-slider" type="range" min="2" max="10" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></div>`;
            dims += `<button class="ml-btn ml-btn-outline" style="width:100%;margin-bottom:8px;" onclick="MathLabCore.act('toggleD',1)">Mode: ${st.useDiameter ? 'Diameter Input (d=2r)' : 'Radius Input (r)'}</button>`;
          }
          return `<div class="ml-ctrl-group"><div class="ml-pill-row">${shapeBtns}</div></div>${dims}<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>3D View Angle</span><span class="ml-ctrl-val">${st.yaw}°</span></div><input class="ml-slider" type="range" min="10" max="70" value="${st.yaw}" oninput="MathLabCore.act('yaw',this.value)"></div>`;
        },
        action(st, n, v) {
          if (n === 'shape') st.shape = v;
          else if (n === 'toggleD') st.useDiameter = !st.useDiameter;
          else if (n === 'rd') st.r = st.useDiameter ? Number(v) / 2 : Number(v);
          else st[n] = Number(v);
        },
        challenge: {
          prompt: 'Set Cone to Radius r = 6 cm and Height h = 8 cm. What is its slant height l (cm)?',
          type: 'numeric',
          hint: 'l = √(6² + 8²) = √(36 + 64).',
          verify(st, ans) {
            return Number(ans) === 10
              ? { ok: true, msg: 'Correct! 6-8-10 right triangle gives slant height l = 10 cm.' }
              : { ok: false, msg: 'Compute √(6² + 8²) = √100 = 10 cm!' };
          }
        }
      },

      {
        id: '10.12.2', num: '12.2', shortTitle: '8-Step Formula Lab',
        title: '12.2 Formula & Calculation 8-Step Lab (CSA vs TSA vs Volume Units)',
        explore: 'Walk through the complete 8-step NCERT substitution workflow distinguishing open-ended Curved Surface Area, closed Total Surface Area, and inner Volume capacity.',
        keyTerms: 'cm² (2D Surface), cm³ (3D Space), Open Cylinder vs Closed Cylinder.',
        instruction: 'Choose Cylinder, Cone, or Hemisphere and adjust r and h to inspect every step.',
        formulas: [
          { eq: 'Open Box / Open Pipe / Tent ⇒ Use CSA (omit glued or open faces!)', vars: 'Never blindly add 2πr² or base area if top is open!', condition: 'Check whether top/bottom are present before selecting CSA vs TSA.', example: 'Canvas for conical tent = CSA = πrl ONLY (floor is not canvas!).' }
        ],
        initState() { return { shape: 'cylinder', r: 7, h: 10, openTop: false }; },
        getReadout(st) {
          const m = calcSolid(st.shape, st);
          const customSA = st.openTop ? (st.shape === 'cylinder' ? m.lsa + PI * st.r * st.r : m.lsa) : m.tsa;
          return [{ cls: 'blue', text: `CSA = ${m.lsa.toFixed(2)} cm²` }, { cls: 'orange', text: `${st.openTop ? 'Open-Top SA' : 'Closed TSA'} = ${customSA.toFixed(2)} cm²` }, { cls: 'green', text: `V = ${m.vol.toFixed(2)} cm³` }];
        },
        getSteps(st) {
          const m = calcSolid(st.shape, st);
          const base = PI * st.r * st.r;
          const lids = st.shape === 'cylinder' ? (st.openTop ? base : 2 * base) : (st.openTop ? 0 : base);
          const totalSA = m.lsa + lids;
          return [
            { title: '1. Given Dimensions', formula: `Solid = ${m.name}, r = ${st.r} cm, h = ${st.h} cm`, sub: `Condition: ${st.openTop ? 'OPEN TOP (missing top lid)' : 'CLOSED SOLID (all exterior faces present)'}.`, result: `r=${st.r}` },
            { title: '2. Curved / Lateral Wall Area', formula: `${m.lsaFormula} = ${m.lsa.toFixed(2)} cm²`, sub: 'Curved wrapping surface around the side.', result: `${m.lsa.toFixed(2)} cm²` },
            { title: '3. Add Present Flat Circular Lids', formula: `Lids Area = ${lids.toFixed(2)} cm²  |  Total Exterior SA = ${(totalSA).toFixed(2)} cm²`, sub: `${st.openTop ? 'Only base/0 lids counted since top is open!' : 'All circular faces included!'}`, result: `${totalSA.toFixed(2)} cm²` },
            { title: '4. Compute Volume (3D Capacity)', formula: `${m.volFormula} = ${m.vol.toFixed(2)} cm³`, sub: 'Note cubic unit cm³ for inner capacity.', result: `${m.vol.toFixed(2)} cm³` }
          ];
        },
        getObservation(st) { return st.openTop ? 'Open-top vessels omit πr² from TSA — always read word-problem context carefully!' : 'Closed solids include all outer faces in TSA.'; },
        renderSVG(st) { return render3DSolidSVG(st.shape, st, 26); },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">
              ${['cylinder', 'cone', 'hemisphere'].map(s => `<button class="ml-pill-btn ${st.shape === s ? 'active' : ''}" onclick="MathLabCore.act('shape','${s}')">${s[0].toUpperCase() + s.slice(1)}</button>`).join('')}
            </div></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Radius r (cm)</span><span class="ml-ctrl-val">${st.r}</span></div><input class="ml-slider" type="range" min="3" max="10" value="${st.r}" oninput="MathLabCore.act('r',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Height h (cm)</span><span class="ml-ctrl-val">${st.h}</span></div><input class="ml-slider" type="range" min="3" max="14" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></div>
            <button class="ml-btn ml-btn-outline" style="width:100%;" onclick="MathLabCore.act('toggleOpen',1)">${st.openTop ? 'Switch to Closed Solid' : 'Switch to Open-Top Vessel'}</button>
          `;
        },
        action(st, n, v) { if (n === 'shape') st.shape = v; else if (n === 'toggleOpen') st.openTop = !st.openTop; else st[n] = Number(v); },
        challenge: {
          prompt: 'For a closed cylindrical tank vs an open-top cylindrical bucket (same r and h), how much surface area is saved by omitting the lid (in units of πr²)? Enter the coefficient (1 or 2).',
          type: 'numeric',
          hint: 'One circular lid has area πr².',
          verify(st, ans) {
            return Number(ans) === 1 ? { ok: true, msg: 'Right! 1 × πr² is omitted from 2πrh + 2πr².' } : { ok: false, msg: 'Only the top circle (1 × πr²) is removed!' };
          }
        }
      },

      {
        id: '10.12.3', num: '12.3', shortTitle: 'Cone vs Cylinder 1:3',
        title: '12.3 Cone vs Cylinder Volume Filling (Exact 1 : 3 Ratio Experiment)',
        explore: 'Pour 1, 2, or 3 full Cones of water (radius r, height h) into a Cylinder with IDENTICAL radius r and height h! Exactly 3 full cones fill 1 cylinder!',
        keyTerms: 'V_cone = ⅓ πr²h, V_cylinder = πr²h, Equal Base & Height Ratio 1:3.',
        instruction: 'Pour cones (1, 2, or 3 pours) and resize r and h to verify 3 × V_cone = V_cylinder always holds.',
        formulas: [
          { eq: 'V_cone = ⅓ × V_cylinder = ⅓πr²h', vars: 'Requires EQUAL radius r AND EQUAL height h', condition: 'Leftover cylinder air when 1 cone sits inside = ⅔πr²h.', example: 'r=3, h=7 ⇒ Cylinder = 198 cm³, Cone = 66 cm³ (exact ⅓!).' }
        ],
        initState() { return { r: 3, h: 7, pours: 1 }; },
        getReadout(st) {
          const vCyl = PI * st.r * st.r * st.h, vCone = vCyl / 3, poured = st.pours * vCone;
          return [{ cls: 'blue', text: `1 Cone = ${vCone.toFixed(1)} cm³` }, { cls: 'orange', text: `${st.pours} Pour(s) = ${poured.toFixed(1)} cm³` }, { cls: 'green', text: `Cylinder = ${vCyl.toFixed(1)} cm³ (${((st.pours / 3) * 100).toFixed(0)}%)` }];
        },
        getSteps(st) {
          const vCyl = PI * st.r * st.r * st.h, vCone = vCyl / 3;
          return [
            { title: '1. Volume of One Cone', formula: `V_cone = ⅓ × π × ${st.r}² × ${st.h} ≈ ${vCone.toFixed(2)} cm³`, sub: 'Holds one-third of the cylinder with same r and h.', result: `${vCone.toFixed(1)} cm³` },
            { title: '2. Multiply by Pours into Cylinder', formula: `${st.pours} × ${vCone.toFixed(1)} = ${(st.pours * vCone).toFixed(1)} / ${vCyl.toFixed(1)} cm³`, sub: st.pours === 3 ? 'EXACTLY FULL! 3 Cones = 1 Cylinder!' : `Need ${3 - st.pours} more cone(s) to fill!`, result: `${((st.pours / 3) * 100).toFixed(0)}% Full` }
          ];
        },
        getObservation(st) { return st.pours === 3 ? '3 full cones fill the cylinder to 100%, visually proving V_cone = ⅓ πr²h!' : `Currently ${st.pours}/3 of the cylinder is filled.`; },
        renderSVG(st) {
          const rx = 56, cylH = 140, topY = 120, botY = topY + cylH, fillH = (cylH * st.pours) / 3;
          return `
            <path d="M 200 ${topY} L ${200 - rx} ${botY} A ${rx} 14 0 0 0 ${200 + rx} ${botY} Z" fill="rgba(249,115,22,0.22)" stroke="var(--ml-orange)" stroke-width="2.5"/>
            <text x="200" y="${botY + 34}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">Cone (⅓V)</text>
            <text x="325" y="195" text-anchor="middle" font-size="20" font-weight="800" fill="var(--ml-blue)">× ${st.pours} →</text>
            <rect x="${450 - rx}" y="${botY - fillH}" width="${rx * 2}" height="${fillH}" fill="rgba(56,189,248,0.35)"/>
            <path d="M ${450 - rx} ${topY} L ${450 - rx} ${botY} A ${rx} 14 0 0 0 ${450 + rx} ${botY} L ${450 + rx} ${topY}" fill="none" stroke="var(--ml-blue)" stroke-width="2.5"/>
            <ellipse cx="450" cy="${topY}" rx="${rx}" ry="14" fill="rgba(56,189,248,0.12)" stroke="var(--ml-blue)" stroke-width="2"/>
            <text x="450" y="${botY + 34}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">Cylinder (${st.pours}/3 filled)</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Cone Pours</span><span class="ml-ctrl-val">${st.pours} / 3</span></div>
            <div class="ml-pill-row">${[1, 2, 3].map(p => `<button class="ml-pill-btn ${st.pours === p ? 'active' : ''}" onclick="MathLabCore.act('pours',${p})">${p} Cone${p > 1 ? 's' : ''}</button>`).join('')}</div></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Shared Radius r</span><span class="ml-ctrl-val">${st.r} cm</span></div><input class="ml-slider" type="range" min="2" max="8" value="${st.r}" oninput="MathLabCore.act('r',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Shared Height h</span><span class="ml-ctrl-val">${st.h} cm</span></div><input class="ml-slider" type="range" min="3" max="12" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'A cone and cylinder share radius 4 cm and height 9 cm. If cylinder volume is 452.39 cm³, how many cones equal that cylinder?',
          type: 'numeric',
          hint: 'V_cyl / V_cone = 3 always!',
          verify(st, ans) { return Number(ans) === 3 ? { ok: true, msg: 'Exact! Always 3 cones!' } : { ok: false, msg: 'Ratio is always 3:1 ⇒ 3 cones!' }; }
        }
      },

      {
        id: '10.12.4', num: '12.4', shortTitle: '2D Nets Unfold',
        title: '12.4 2D Nets Unfolding Lab (Cube, Cylinder & Cone Flat Wrapping)',
        explore: 'Unfold 3D solids flat into 2D geometry! See WHY Cylinder CSA = 2πrh (a rectangle of width 2πr × height h) and Cone CSA = πrl (a sector of radius l and arc 2πr)!',
        keyTerms: 'Cylinder Unfolded Rectangle (2πr × h), Cone Sector Net (Radius l, Arc 2πr).',
        instruction: 'Select Cube, Cylinder, or Cone and slide Unfold % from 0 to 100.',
        formulas: [
          { eq: 'Unfolded Cylinder = 1 Rectangle (2πr × h) + 2 Circles (πr²)', vars: 'Rectangle length = circumference 2πr of circular cap', condition: 'Area NEVER changes during folding/unfolding!', example: 'Unfolding Cone reveals a Sector of circle radius l and arc length 2πr.' }
        ],
        initState() { return { net: 'cylinder', unfold: 100 }; },
        getReadout(st) { return [{ cls: 'blue', text: `Solid: ${st.net.toUpperCase()}` }, { cls: 'orange', text: `Unfolded: ${st.unfold}%` }]; },
        getSteps(st) {
          const map = {
            cube: ['6 congruent square faces of side a', 'Total Area = 6 × a²'],
            cylinder: ['Lateral wall unrolls into 1 rectangle of width 2πr & height h', 'CSA = 2πrh; add 2 circular caps (2πr²) for TSA = 2πr(r+h)'],
            cone: ['Curved surface unrolls into a circular sector of radius l (slant height)', 'Sector Area = ½ × arc(2πr) × l = πrl']
          }[st.net];
          return [
            { title: '1. Geometry of Unfolded Faces', formula: map[0], sub: 'Every curved wall flattens without stretching!', result: `${st.unfold}%` },
            { title: '2. Surface Area Derivation', formula: map[1], sub: 'Summing flat 2D areas derives the 3D surface formula directly.', result: 'Derived!' }
          ];
        },
        getObservation(st) { return `Unfolding ${st.net} (${st.unfold}%) reveals exact 2D components used in TSA formulas.`; },
        renderSVG(st) {
          const t = st.unfold / 100;
          if (st.net === 'cube') {
            const s = 54, cx = 310, cy = 185, sp = s * t;
            return `
              <rect x="${cx}" y="${cy}" width="${s}" height="${s}" fill="rgba(56,189,248,0.28)" stroke="var(--ml-blue)" stroke-width="2"/>
              <rect x="${cx}" y="${cy - sp}" width="${s}" height="${s}" fill="rgba(16,185,129,0.22)" stroke="var(--ml-green)" stroke-width="2"/>
              <rect x="${cx}" y="${cy + sp}" width="${s}" height="${s}" fill="rgba(16,185,129,0.22)" stroke="var(--ml-green)" stroke-width="2"/>
              <rect x="${cx}" y="${cy + sp * 2}" width="${s}" height="${s}" fill="rgba(168,85,247,0.22)" stroke="var(--ml-purple)" stroke-width="2"/>
              <rect x="${cx - sp}" y="${cy}" width="${s}" height="${s}" fill="rgba(249,115,22,0.22)" stroke="var(--ml-orange)" stroke-width="2"/>
              <rect x="${cx + sp}" y="${cy}" width="${s}" height="${s}" fill="rgba(249,115,22,0.22)" stroke="var(--ml-orange)" stroke-width="2"/>
              <text x="340" y="375" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">6 Square Faces ⇒ TSA = 6a²</text>
            `;
          }
          if (st.net === 'cylinder') {
            const rw = 80 + t * 180, rh = 110, x = 340 - rw / 2, y = 150, cr = 36;
            return `
              <rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="rgba(56,189,248,0.22)" stroke="var(--ml-blue)" stroke-width="2.5"/>
              <circle cx="340" cy="${y - cr - 6}" r="${cr * (0.4 + 0.6 * t)}" fill="rgba(16,185,129,0.22)" stroke="var(--ml-green)" stroke-width="2"/>
              <circle cx="340" cy="${y + rh + cr + 6}" r="${cr * (0.4 + 0.6 * t)}" fill="rgba(16,185,129,0.22)" stroke="var(--ml-green)" stroke-width="2"/>
              <text x="340" y="${y + rh / 2 + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Rectangle: 2πr × h</text>
            `;
          }
          const ang = 40 + t * 110, rSec = 135, rad = ang * PI / 180, x2 = 340 + rSec * Math.sin(rad / 2), y2 = 120 + rSec * Math.cos(rad / 2), x1 = 340 - rSec * Math.sin(rad / 2);
          return `
            <path d="M 340 120 L ${x1.toFixed(1)} ${y2.toFixed(1)} A ${rSec} ${rSec} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="rgba(168,85,247,0.22)" stroke="var(--ml-purple)" stroke-width="2.5"/>
            <circle cx="340" cy="315" r="${20 + 22 * t}" fill="rgba(56,189,248,0.2)" stroke="var(--ml-blue)" stroke-width="2"/>
            <text x="340" y="210" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-purple)">Sector CSA = πrl (r_sector = slant l)</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">${['cube', 'cylinder', 'cone'].map(n => `<button class="ml-pill-btn ${st.net === n ? 'active' : ''}" onclick="MathLabCore.act('net','${n}')">${n[0].toUpperCase() + n.slice(1)}</button>`).join('')}</div></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Unfold Amount</span><span class="ml-ctrl-val">${st.unfold}%</span></div><input class="ml-slider" type="range" min="0" max="100" value="${st.unfold}" oninput="MathLabCore.act('unfold',this.value)"></div>
          `;
        },
        action(st, n, v) { st[n] = n === 'net' ? v : Number(v); },
        challenge: {
          prompt: 'When a cylinder of radius 7 cm and height 10 cm is unrolled flat into a rectangle, what is the rectangle’s width (2πr, using π = 22/7)?',
          type: 'numeric',
          hint: 'Circumference = 2 × (22/7) × 7.',
          verify(st, ans) { return Number(ans) === 44 ? { ok: true, msg: 'Exact! Width = 44 cm, Height = 10 cm ⇒ Area = 440 cm²!' } : { ok: false, msg: 'Compute 2 × (22/7) × 7 = 44 cm!' }; }
        }
      },

      {
        id: '10.12.5', num: '12.5', shortTitle: 'Combined Solids',
        title: '12.5 Combination of Solids (Capsule, Cone-on-Cylinder & Hemisphere-on-Cylinder)',
        explore: 'CRITICAL NCERT RULE: When two solids are glued together, internal glued circles vanish from Surface Area, while Volumes STILL ADD! Never add TSA + TSA!',
        keyTerms: 'Combined Surface Area (Exposed Outer Walls Only!), Combined Volume = V₁ + V₂.',
        instruction: 'Choose Capsule, Tent/Rocket, or Toy (Cone on Hemisphere), adjust r and h, and compare WRONG TSA+TSA vs TRUE Exposed SA.',
        formulas: [
          { eq: 'TSA_combined = Sum of EXPOSED Outer CSAs (NO glued bases!)   |   V_total = V₁ + V₂', vars: 'Capsule = Cyl + 2 Hemispheres', condition: 'Never double-count hidden circular interfaces!', example: 'Capsule SA = 2πrh + 2(2πr²) = 2πr(h + 2r)' }
        ],
        initState() { return { combo: 'capsule', r: 3, h: 6 }; },
        getReadout(st) {
          const r = st.r, h = st.h;
          let sa = 0, vol = 0, desc = '';
          if (st.combo === 'capsule') { sa = 2 * PI * r * h + 4 * PI * r * r; vol = PI * r * r * h + (4 / 3) * PI * r * r * r; desc = 'Cyl CSA + Sphere SA'; }
          else if (st.combo === 'rocket') { const l = Math.sqrt(r * r + h * h); sa = 2 * PI * r * h + PI * r * l + PI * r * r; vol = PI * r * r * h + (1 / 3) * PI * r * r * h; desc = 'Cyl CSA + Cone CSA + Bottom Base'; }
          else { const l = Math.sqrt(r * r + h * h); sa = PI * r * l + 2 * PI * r * r; vol = (1 / 3) * PI * r * r * h + (2 / 3) * PI * r * r * r; desc = 'Cone CSA + Hemisphere CSA'; }
          return [{ cls: 'blue', text: desc }, { cls: 'orange', text: `Exposed SA = ${sa.toFixed(2)} cm²` }, { cls: 'green', text: `Total V = ${vol.toFixed(2)} cm³` }];
        },
        getSteps(st) {
          const r = st.r, h = st.h, l = Math.sqrt(r * r + h * h);
          if (st.combo === 'capsule') {
            return [
              { title: '1. Identify Exposed Surfaces', formula: 'Cylinder CSA (2πrh) + Left Hemisphere (2πr²) + Right Hemisphere (2πr²)', sub: 'The 2 circular end-caps are GLUED inside — excluded!', result: '4πr² + 2πrh' },
              { title: '2. Total Volume = Cylinder + Full Sphere', formula: `V = π(${r}²)(${h}) + (4/3)π(${r}³) = ${(PI * r * r * h + 4 / 3 * PI * r * r * r).toFixed(2)} cm³`, sub: 'Volume always adds cleanly!', result: `${(PI * r * r * h + 4 / 3 * PI * r * r * r).toFixed(2)} cm³` }
            ];
          }
          if (st.combo === 'rocket') {
            return [
              { title: '1. Tent/Rocket Exposed Surface', formula: `Cyl CSA (2πrh) + Cone CSA (πrl, l=${l.toFixed(2)}) + Floor Base (πr²)`, sub: 'Glued circle between cone & cylinder is hidden inside!', result: `${(2 * PI * r * h + PI * r * l + PI * r * r).toFixed(2)} cm²` },
              { title: '2. Total Volume', formula: `πr²h + ⅓πr²h = (4/3)πr²h = ${((4 / 3) * PI * r * r * h).toFixed(2)} cm³`, sub: 'Cylinder plus conical tip.', result: `${((4 / 3) * PI * r * r * h).toFixed(2)} cm³` }
            ];
          }
          return [
            { title: '1. Toy (Cone + Hemisphere) Surface Area', formula: `Cone CSA (πr×${l.toFixed(2)}) + Hemisphere CSA (2πr²) = ${(PI * r * l + 2 * PI * r * r).toFixed(2)} cm²`, sub: 'Glued base circle (πr²) is completely internal!', result: `${(PI * r * l + 2 * PI * r * r).toFixed(2)} cm²` },
            { title: '2. Toy Volume', formula: `⅓πr²h + ⅔πr³ = ${(1 / 3 * PI * r * r * h + 2 / 3 * PI * r * r * r).toFixed(2)} cm³`, sub: 'Volumes add directly.', result: `${(1 / 3 * PI * r * r * h + 2 / 3 * PI * r * r * r).toFixed(2)} cm³` }
          ];
        },
        getObservation(st) { return 'Remember: Surface Area = visible paintable skin ONLY; Volume = total space inside!'; },
        renderSVG(st) {
          const r = Math.min(70, 20 + st.r * 7), h = Math.min(130, 35 + st.h * 9);
          if (st.combo === 'capsule') {
            return `
              <rect x="${340 - h / 2}" y="${210 - r}" width="${h}" height="${2 * r}" fill="rgba(56,189,248,0.18)" stroke="var(--ml-blue)" stroke-width="2.5"/>
              <path d="M ${340 - h / 2} ${210 - r} A ${r} ${r} 0 0 0 ${340 - h / 2} ${210 + r}" fill="rgba(16,185,129,0.22)" stroke="var(--ml-green)" stroke-width="2.5"/>
              <path d="M ${340 + h / 2} ${210 - r} A ${r} ${r} 0 0 1 ${340 + h / 2} ${210 + r}" fill="rgba(16,185,129,0.22)" stroke="var(--ml-green)" stroke-width="2.5"/>
              <line x1="${340 - h / 2}" y1="${210 - r}" x2="${340 - h / 2}" y2="${210 + r}" stroke="var(--ml-rose)" stroke-width="2" stroke-dasharray="4 3"/>
              <line x1="${340 + h / 2}" y1="${210 - r}" x2="${340 + h / 2}" y2="${210 + r}" stroke="var(--ml-rose)" stroke-width="2" stroke-dasharray="4 3"/>
              <text x="340" y="340" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-rose)">Dashed red caps are GLUED inside — omit from TSA!</text>
            `;
          }
          if (st.combo === 'rocket') {
            const cyTop = 180, cyBot = cyTop + h * 0.85, apexY = Math.max(55, cyTop - h * 0.65);
            return `
              <polygon points="340,${apexY} ${340 - r},${cyTop} ${340 + r},${cyTop}" fill="rgba(168,85,247,0.22)" stroke="var(--ml-purple)" stroke-width="2.5"/>
              <rect x="${340 - r}" y="${cyTop}" width="${2 * r}" height="${cyBot - cyTop}" fill="rgba(56,189,248,0.18)" stroke="var(--ml-blue)" stroke-width="2.5"/>
              <line x1="${340 - r}" y1="${cyTop}" x2="${340 + r}" y2="${cyTop}" stroke="var(--ml-rose)" stroke-width="2.5" stroke-dasharray="4 3"/>
              <text x="340" y="${cyBot + 26}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-rose)">Dashed join excluded from TSA!</text>
            `;
          }
          const cy = 220, apexY = Math.max(55, cy - h * 0.9);
          return `
            <polygon points="340,${apexY} ${340 - r},${cy} ${340 + r},${cy}" fill="rgba(168,85,247,0.22)" stroke="var(--ml-purple)" stroke-width="2.5"/>
            <path d="M ${340 - r} ${cy} A ${r} ${r} 0 0 0 ${340 + r} ${cy} Z" fill="rgba(16,185,129,0.22)" stroke="var(--ml-green)" stroke-width="2.5"/>
            <line x1="${340 - r}" y1="${cy}" x2="${340 + r}" y2="${cy}" stroke="var(--ml-rose)" stroke-width="2.5" stroke-dasharray="4 3"/>
            <text x="340" y="${cy + r + 26}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)">Cone CSA + Hemisphere CSA</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">
              <button class="ml-pill-btn ${st.combo === 'capsule' ? 'active' : ''}" onclick="MathLabCore.act('combo','capsule')">Capsule</button>
              <button class="ml-pill-btn ${st.combo === 'rocket' ? 'active' : ''}" onclick="MathLabCore.act('combo','rocket')">Cone+Cylinder</button>
              <button class="ml-pill-btn ${st.combo === 'toy' ? 'active' : ''}" onclick="MathLabCore.act('combo','toy')">Cone+Hemi</button>
            </div></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Shared Radius r</span><span class="ml-ctrl-val">${st.r} cm</span></div><input class="ml-slider" type="range" min="2" max="7" value="${st.r}" oninput="MathLabCore.act('r',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Height h</span><span class="ml-ctrl-val">${st.h} cm</span></div><input class="ml-slider" type="range" min="3" max="12" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></div>
          `;
        },
        action(st, n, v) { st[n] = n === 'combo' ? v : Number(v); },
        challenge: {
          prompt: 'Two identical cubes of edge 4 cm are joined end-to-end into a cuboid (8×4×4). How many square faces (of 16 cm²) remain visible?',
          type: 'numeric',
          hint: '6 + 6 − 2 glued faces = 10.',
          verify(st, ans) { return Number(ans) === 10 ? { ok: true, msg: 'Spot on! 10 faces remain exposed (TSA = 160 cm², NOT 192 cm²!).' } : { ok: false, msg: 'Two faces get glued together: 12 − 2 = 10!' }; }
        }
      },

      {
        id: '10.12.6', num: '12.6', shortTitle: 'Conversion of Solids',
        title: '12.6 Melting & Recasting Lab (Exact Volume Conservation)',
        explore: 'When metal is melted and recast into another solid, SHAPE & SURFACE AREA CHANGE — ONLY VOLUME REMAINS CONSTANT! Watch Sphere (r) recast cleanly into a Cylinder (R, H)!',
        keyTerms: 'Volume Conserved (V_old = V_new), Melting & Recasting, Surface Area Changes.',
        instruction: 'Change Sphere radius r and new Cylinder radius R to compute exact recast Cylinder height H!',
        formulas: [
          { eq: 'Sphere → Cylinder:  (4/3)πr³ = πR²H  ⇒  H = 4r³ / (3R²)', vars: 'π cancels cleanly on both sides!', condition: 'Do NOT equate surface areas — ONLY Volume is conserved!', example: 'r=3 melted into R=2 cylinder ⇒ H = 4(27)/(3×4) = 9 cm' }
        ],
        initState() { return { rSph: 3, rCyl: 2 }; },
        getReadout(st) {
          const H = (4 * Math.pow(st.rSph, 3)) / (3 * st.rCyl * st.rCyl);
          const v = (4 / 3) * PI * Math.pow(st.rSph, 3);
          return [{ cls: 'blue', text: `V_sphere = ${v.toFixed(2)} cm³` }, { cls: 'green', text: `V_cyl = ${v.toFixed(2)} cm³` }, { cls: 'orange', text: `New Height H = ${H.toFixed(2)} cm` }];
        },
        getSteps(st) {
          const H = (4 * Math.pow(st.rSph, 3)) / (3 * st.rCyl * st.rCyl);
          return [
            { title: '1. Equate Volumes Before & After Melting', formula: `(4/3)π(${st.rSph}³) = π(${st.rCyl}²) × H`, sub: 'Cancel π from both sides immediately to avoid messy decimals!', result: `${((4 / 3) * Math.pow(st.rSph, 3)).toFixed(2)}π cm³` },
            { title: '2. Solve for Unknown Height H', formula: `H = (4 × ${st.rSph ** 3}) / (3 × ${st.rCyl ** 2}) = ${H.toFixed(2)} cm`, sub: 'Cylinder stretches taller when recast radius R is smaller.', result: `H = ${H.toFixed(2)} cm` }
          ];
        },
        getObservation(st) { const H = (4 * Math.pow(st.rSph, 3)) / (3 * st.rCyl * st.rCyl); return `Melting r=${st.rSph} sphere into R=${st.rCyl} wire/cylinder creates exact height H=${H.toFixed(2)} cm while conserving volume!`; },
        renderSVG(st) {
          const r1 = 22 + st.rSph * 7, r2 = 16 + st.rCyl * 7, H = (4 * Math.pow(st.rSph, 3)) / (3 * st.rCyl * st.rCyl), hPx = Math.min(180, Math.max(25, H * 10));
          return `
            <circle cx="195" cy="210" r="${r1}" fill="rgba(249,115,22,0.2)" stroke="var(--ml-orange)" stroke-width="2.5"/>
            <text x="195" y="${210 + r1 + 24}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">Sphere r = ${st.rSph} cm</text>
            <text x="330" y="215" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ml-blue)">Melted →</text>
            <rect x="${465 - r2}" y="${285 - hPx}" width="${2 * r2}" height="${hPx}" fill="rgba(56,189,248,0.22)" stroke="var(--ml-blue)" stroke-width="2.5"/>
            <text x="465" y="315" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">R=${st.rCyl}, H=${H.toFixed(2)} cm</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Sphere Radius r</span><span class="ml-ctrl-val">${st.rSph} cm</span></div><input class="ml-slider" type="range" min="2" max="6" value="${st.rSph}" oninput="MathLabCore.act('rSph',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Cylinder Radius R</span><span class="ml-ctrl-val">${st.rCyl} cm</span></div><input class="ml-slider" type="range" min="1" max="6" value="${st.rCyl}" oninput="MathLabCore.act('rCyl',this.value)"></div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'A metallic sphere of radius 6 cm is melted into small spheres of radius 3 cm. How many small spheres are formed?',
          type: 'numeric',
          hint: 'Count = (6³) / (3³) = 2³.',
          verify(st, ans) { return Number(ans) === 8 ? { ok: true, msg: 'Exact! (6/3)³ = 8 spheres!' } : { ok: false, msg: 'Compare volumes: (6³)/(3³) = 216/27 = 8.' }; }
        }
      },

      {
        id: '10.12.7', num: '12.7', shortTitle: 'Capacity & Packaging',
        title: '12.7 Tank Capacity & Ice-Cream Cone Challenge (1000 cm³ = 1 Litre)',
        explore: 'Convert cubic geometry directly into Litres! Remember: 1000 cm³ = 1 Litre, while 1 m³ = 1000 Litres!',
        keyTerms: '1000 cm³ = 1 L, 1 m³ = 1000 L, Cylindrical Tank & Conical Ice-Cream Scoop.',
        instruction: 'Slide tank dimensions and switch between Tank (Litres) and Ice-Cream Cone+Hemisphere Scoop.',
        formulas: [
          { eq: 'Litres = Volume(cm³) ÷ 1000   |   OR   Litres = Volume(m³) × 1000', vars: '1 m = 100 cm ⇒ 1 m³ = 1,000,000 cm³ = 1000 L', condition: 'Never multiply cm³ by 1000 to get Litres — DIVIDE by 1000!', example: 'Cyl tank r=50 cm, h=100 cm ⇒ V = 785,398 cm³ = 785.4 L' }
        ],
        initState() { return { mode: 'tank', r: 50, h: 100 }; },
        getReadout(st) {
          const v = st.mode === 'tank' ? PI * st.r * st.r * st.h : (1 / 3) * PI * st.r * st.r * st.h + (2 / 3) * PI * st.r * st.r * st.r;
          const L = v / 1000;
          return [{ cls: 'blue', text: `Volume = ${v.toFixed(0)} cm³` }, { cls: 'green', text: `Capacity = ${L.toFixed(2)} Litres` }];
        },
        getSteps(st) {
          const v = st.mode === 'tank' ? PI * st.r * st.r * st.h : (1 / 3) * PI * st.r * st.r * st.h + (2 / 3) * PI * st.r * st.r * st.r;
          const L = v / 1000;
          return [
            { title: '1. Calculate Volume in cm³', formula: `V ≈ ${v.toFixed(1)} cm³`, sub: st.mode === 'tank' ? 'Cylinder πr²h' : 'Cone (⅓πr²h) + Hemisphere Scoop (⅔πr³)', result: `${v.toFixed(0)} cm³` },
            { title: '2. Convert cm³ to Litres (÷ 1000)', formula: `${v.toFixed(1)} ÷ 1000 = ${L.toFixed(2)} Litres`, sub: 'Since 1000 cm³ equals 1 Litre.', result: `${L.toFixed(2)} L` }
          ];
        },
        getObservation(st) { const v = st.mode === 'tank' ? PI * st.r * st.r * st.h : (1 / 3) * PI * st.r * st.r * st.h + (2 / 3) * PI * st.r * st.r * st.r; return `${v.toFixed(0)} cm³ holds exactly ${(v / 1000).toFixed(2)} Litres.`; },
        renderSVG(st) { return render3DSolidSVG(st.mode === 'tank' ? 'cylinder' : 'cone', { r: Math.min(8, st.r / 10), h: Math.min(10, st.h / 15) }, 26); },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">
              <button class="ml-pill-btn ${st.mode === 'tank' ? 'active' : ''}" onclick="MathLabCore.act('mode','tank')">Water Tank</button>
              <button class="ml-pill-btn ${st.mode === 'scoop' ? 'active' : ''}" onclick="MathLabCore.act('mode','scoop')">Ice-Cream Scoop</button>
            </div></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Radius r (cm)</span><span class="ml-ctrl-val">${st.r}</span></div><input class="ml-slider" type="range" min="10" max="80" step="5" value="${st.r}" oninput="MathLabCore.act('r',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Height h (cm)</span><span class="ml-ctrl-val">${st.h}</span></div><input class="ml-slider" type="range" min="20" max="150" step="10" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></div>
          `;
        },
        action(st, n, v) { st[n] = n === 'mode' ? v : Number(v); },
        challenge: {
          prompt: 'A cuboidal vessel holds 5,000 cm³ of milk. How many Litres is this?',
          type: 'numeric',
          hint: 'Divide 5000 by 1000.',
          verify(st, ans) { return Number(ans) === 5 ? { ok: true, msg: 'Correct! 5,000 ÷ 1,000 = 5 Litres.' } : { ok: false, msg: '5000 cm³ ÷ 1000 = 5 Litres!' }; }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-12', Ch10_12);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_12;
})(typeof window !== 'undefined' ? window : globalThis);
