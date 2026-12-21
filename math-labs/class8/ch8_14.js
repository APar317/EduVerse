/**
 * Class 8 — Part II, Chapter 7 (8-14): Area (NCERT Ganita Prakash)
 * 4 Interactive Area & Mensuration Labs — Quartering Squares & Unit Scaling, Diagonal-Split Quadrilateral Area, Parallel-Line Shearing & Rhombus/Trapezium Visual Proofs
 */
(function (global) {
  'use strict';

  function quadDiagonalArea(ac, h1, h2) {
    return 0.5 * ac * (h1 + h2);
  }

  function trapeziumArea(a, b, h) {
    return 0.5 * (a + b) * h;
  }

  const QUARTER_PARTITIONS = [
    { id: 'grid', name: '4 Equal Sub-Squares', desc: 'Halve both width & height: 4 congruent 3×3 squares (area 9 each).' },
    { id: 'strips', name: '4 Vertical Strips', desc: 'Slice along one edge into 4 congruent 1.5×6 strips (area 9 each).' },
    { id: 'diags', name: '4 Central Triangles', desc: 'Join both diagonals: 4 congruent isosceles triangles (area ½×6×3 = 9 each).' },
    { id: 'lshape', name: 'Mixed Triangles & Strips', desc: 'Divide upper half into 2 triangles + lower half into 2 vertical rectangles — different shapes, ALL exact area 9!' }
  ];

  const Ch8_14 = {
    num: 14, displayNum: 7, grade: 8, part: 2,
    title: 'Area',
    subtitle: 'Quarter squares into different shapes, compute diagonal-split quadrilaterals, shear parallelograms & derive Rhombus/Trapezium formulas',
    icon: '📐',
    quadDiagonalArea,
    trapeziumArea,
    modules: [
      {
        id: '8.14.1', num: '7.1', shortTitle: 'Quartering & Units',
        title: '7.1 Quartering Squares into Different Shapes & Square-Unit Scaling (1 in² = 6.45 cm²)',
        explore: 'Four regions have equal area whenever they each cover ¼ of the total square, even if their shapes look completely different! Also notice why doubling a linear edge multiplies AREA by 4 (and 1 inch = 2.54 cm gives 1 in² = 2.54² = 6.4516 cm²).',
        keyTerms: 'Equal-Area Partition, Square Unit Scaling (k² Factor), Area Conservation.',
        instruction: 'Switch between 4 equal-area quarter partitions of a 6×6 square, or adjust side scaling k to verify why linear units square in area!',
        initState() { return { mode: 'diags', sideIn: 2 }; },
        getReadout(st) {
          const sqIn = st.sideIn * st.sideIn;
          const sqCm = sqIn * 6.4516;
          return [
            { cls: 'cyan', text: `Each Quarter = 9 units² (Total 36)` },
            { cls: 'purple', text: `${sqIn} in² = ${sqCm.toFixed(2)} cm²` }
          ];
        },
        getObservation(st) {
          const p = QUARTER_PARTITIONS.find(x => x.id === st.mode);
          return `${p.desc} Meanwhile, a ${st.sideIn} in × ${st.sideIn} in square equals ${(st.sideIn * 2.54).toFixed(2)} cm × ${(st.sideIn * 2.54).toFixed(2)} cm = ${(st.sideIn * st.sideIn * 6.4516).toFixed(2)} cm²!`;
        },
        renderSVG(st) {
          const x0 = 130, y0 = 60, S = 260, midX = x0 + S / 2, midY = y0 + S / 2;
          let out = `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="rgba(56,189,248,0.08)" stroke="var(--ml-text)" stroke-width="2" />`;
          const colors = ['rgba(56,189,248,0.28)', 'rgba(251,146,60,0.28)', 'rgba(167,139,250,0.28)', 'rgba(52,211,153,0.26)'];
          if (st.mode === 'grid') {
            out += `<rect x="${x0}" y="${y0}" width="${S / 2}" height="${S / 2}" fill="${colors[0]}" stroke="var(--ml-text)" />`;
            out += `<rect x="${midX}" y="${y0}" width="${S / 2}" height="${S / 2}" fill="${colors[1]}" stroke="var(--ml-text)" />`;
            out += `<rect x="${x0}" y="${midY}" width="${S / 2}" height="${S / 2}" fill="${colors[2]}" stroke="var(--ml-text)" />`;
            out += `<rect x="${midX}" y="${midY}" width="${S / 2}" height="${S / 2}" fill="${colors[3]}" stroke="var(--ml-text)" />`;
          } else if (st.mode === 'strips') {
            for (let i = 0; i < 4; i++) {
              out += `<rect x="${x0 + i * (S / 4)}" y="${y0}" width="${S / 4}" height="${S}" fill="${colors[i]}" stroke="var(--ml-text)" />`;
            }
          } else if (st.mode === 'diags') {
            out += `<polygon points="${x0},${y0} ${x0 + S},${y0} ${midX},${midY}" fill="${colors[0]}" stroke="var(--ml-text)" />`;
            out += `<polygon points="${x0 + S},${y0} ${x0 + S},${y0 + S} ${midX},${midY}" fill="${colors[1]}" stroke="var(--ml-text)" />`;
            out += `<polygon points="${x0 + S},${y0 + S} ${x0},${y0 + S} ${midX},${midY}" fill="${colors[2]}" stroke="var(--ml-text)" />`;
            out += `<polygon points="${x0},${y0 + S} ${x0},${y0} ${midX},${midY}" fill="${colors[3]}" stroke="var(--ml-text)" />`;
          } else {
            out += `<polygon points="${x0},${y0} ${x0 + S},${y0} ${x0},${midY}" fill="${colors[0]}" stroke="var(--ml-text)" />`;
            out += `<polygon points="${x0 + S},${y0} ${x0 + S},${midY} ${x0},${midY}" fill="${colors[1]}" stroke="var(--ml-text)" />`;
            out += `<rect x="${x0}" y="${midY}" width="${S / 2}" height="${S / 2}" fill="${colors[2]}" stroke="var(--ml-text)" />`;
            out += `<rect x="${midX}" y="${midY}" width="${S / 2}" height="${S / 2}" fill="${colors[3]}" stroke="var(--ml-text)" />`;
          }
          // Right side linear vs area scale callout box
          out += `<rect x="430" y="95" width="215" height="190" rx="12" fill="rgba(167,139,250,0.1)" stroke="var(--ml-purple)" stroke-width="1.5" />`;
          out += `<text x="537" y="128" text-anchor="middle" fill="var(--ml-purple)" font-size="13" font-weight="800">Unit Scaling Check</text>`;
          out += `<text x="537" y="158" text-anchor="middle" fill="var(--ml-text)" font-size="12">Side = ${st.sideIn} in = ${(st.sideIn * 2.54).toFixed(2)} cm</text>`;
          out += `<text x="537" y="190" text-anchor="middle" fill="var(--ml-cyan)" font-size="14" font-weight="800">${st.sideIn * st.sideIn} in²</text>`;
          out += `<text x="537" y="218" text-anchor="middle" fill="var(--ml-muted)" font-size="12">equals (× 2.54² = × 6.4516)</text>`;
          out += `<text x="537" y="250" text-anchor="middle" fill="var(--ml-orange)" font-size="15" font-weight="800">${(st.sideIn * st.sideIn * 6.4516).toFixed(2)} cm²</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-btn-row">${QUARTER_PARTITIONS.map(q =>
              `<button class="ml-btn${st.mode === q.id ? ' active' : ''}" onclick="MathLabCore.act('mode', '${q.id}')">${q.name}</button>`
            ).join('')}</div>
            <div class="ml-ctrl-group"><label style="font-size:0.75rem;">Inch Square Side = ${st.sideIn} in<input type="range" min="1" max="5" value="${st.sideIn}" oninput="MathLabCore.act('sideIn', this.value)"></label></div>`;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = String(val);
          else if (name === 'sideIn') st.sideIn = Number(val);
        }
      },

      {
        id: '8.14.2', num: '7.2', shortTitle: 'Quadrilateral via Diagonal',
        title: '7.2 Area of Any Quadrilateral via Diagonal Split: ½ × AC × (h₁ + h₂)',
        explore: 'Splitting any quadrilateral ABCD along diagonal AC creates two triangles △ABC and △ADC with the SAME base AC! Their combined area is ½·AC·h₁ + ½·AC·h₂ = ½·AC·(h₁ + h₂).',
        keyTerms: 'Diagonal AC, Perpendicular Heights (h₁ = BM, h₂ = DN), Sum of Two Triangles.',
        instruction: 'Adjust diagonal AC and altitudes BM, DN (defaulting to NCERT example AC=22, h₁=3, h₂=3 → Area = 66 cm²) to inspect the dual-triangle area.',
        initState() { return { ac: 22, h1: 3, h2: 3 }; },
        getReadout(st) {
          const area = quadDiagonalArea(st.ac, st.h1, st.h2);
          return [
            { cls: 'cyan', text: `AC = ${st.ac} cm` },
            { cls: 'purple', text: `h₁+h₂ = ${st.h1 + st.h2} cm` },
            { cls: 'orange', text: `Area = ${area} cm²` }
          ];
        },
        getObservation(st) {
          const t1 = 0.5 * st.ac * st.h1;
          const t2 = 0.5 * st.ac * st.h2;
          return `△ABC = ½(${st.ac})(${st.h1}) = ${t1} cm² and △ADC = ½(${st.ac})(${st.h2}) = ${t2} cm². Combined: ½ × ${st.ac} × (${st.h1} + ${st.h2}) = ${t1 + t2} cm²!`;
        },
        renderSVG(st) {
          const ax = 120, cx = 120 + st.ac * 18, cy = 220;
          const bx = ax + (cx - ax) * 0.42, by = cy - st.h1 * 18;
          const dx = ax + (cx - ax) * 0.64, dy = cy + st.h2 * 18;
          let out = `<polygon points="${ax},${cy} ${bx},${by} ${cx},${cy}" fill="rgba(56,189,248,0.22)" stroke="var(--ml-cyan)" stroke-width="2" />`;
          out += `<polygon points="${ax},${cy} ${dx},${dy} ${cx},${cy}" fill="rgba(251,146,60,0.22)" stroke="var(--ml-orange)" stroke-width="2" />`;
          out += `<line x1="${ax}" y1="${cy}" x2="${cx}" y2="${cy}" stroke="var(--ml-purple)" stroke-width="3" />`;
          // Altitudes BM and DN
          out += `<line x1="${bx}" y1="${by}" x2="${bx}" y2="${cy}" stroke="var(--ml-text)" stroke-dasharray="4 3" stroke-width="2" />`;
          out += `<line x1="${dx}" y1="${dy}" x2="${dx}" y2="${cy}" stroke="var(--ml-text)" stroke-dasharray="4 3" stroke-width="2" />`;
          out += `<text x="${ax - 12}" y="${cy + 5}" fill="var(--ml-text)" font-size="13" font-weight="800">A</text>`;
          out += `<text x="${cx + 8}" y="${cy + 5}" fill="var(--ml-text)" font-size="13" font-weight="800">C</text>`;
          out += `<text x="${bx}" y="${by - 10}" text-anchor="middle" fill="var(--ml-cyan)" font-size="13" font-weight="800">B</text>`;
          out += `<text x="${dx}" y="${dy + 16}" text-anchor="middle" fill="var(--ml-orange)" font-size="13" font-weight="800">D</text>`;
          out += `<text x="${bx + 6}" y="${(by + cy) / 2}" fill="var(--ml-text)" font-size="11" font-weight="700">h₁=${st.h1}</text>`;
          out += `<text x="${dx + 6}" y="${(dy + cy) / 2}" fill="var(--ml-text)" font-size="11" font-weight="700">h₂=${st.h2}</text>`;
          out += `<text x="${(ax + cx) / 2}" y="${cy - 6}" text-anchor="middle" fill="var(--ml-purple)" font-size="11.5" font-weight="800">AC = ${st.ac}</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Diagonal AC = ${st.ac} cm<input type="range" min="10" max="24" value="${st.ac}" oninput="MathLabCore.act('ac', this.value)"></label></div>
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Altitude h₁ (BM) = ${st.h1} cm<input type="range" min="2" max="8" value="${st.h1}" oninput="MathLabCore.act('h1', this.value)"></label></div>
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Altitude h₂ (DN) = ${st.h2} cm<input type="range" min="2" max="8" value="${st.h2}" oninput="MathLabCore.act('h2', this.value)"></label></div>`;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.14.3', num: '7.3', shortTitle: 'Same Parallels Shear',
        title: '7.3 Parallelograms & Triangles Between the Same Parallel Lines',
        explore: 'Slide the top edge horizontally between two parallel lines: the slanted side lengths change dramatically, yet perpendicular HEIGHT and BASE stay fixed — so Area = base × height remains strictly invariant!',
        keyTerms: 'Parallel Rail Invariance, Perpendicular Height vs Slant Side, Area Conservation.',
        instruction: 'Drag top-left vertex or use the Shear Offset slider between the two dashed parallel rails to prove area does NOT depend on slant.',
        supportsUndo: true,
        initState() { return { base: 8, height: 5, shear: 3 }; },
        getReadout(st) {
          const area = st.base * st.height;
          const slant = Math.hypot(st.shear, st.height);
          return [
            { cls: 'cyan', text: `Area = ${st.base} × ${st.height} = ${area} cm²` },
            { cls: 'orange', text: `Slant Side = ${slant.toFixed(2)} cm (Varies!)` }
          ];
        },
        getSteps(st) {
          const area = st.base * st.height;
          const slant = Math.hypot(st.shear, st.height).toFixed(2);
          return [
            { title: '1. Slice & Slide Triangle to Form Equal Rectangle', formula: `Area(Parallelogram) = Base × Perpendicular Height`, sub: `Moving overhanging triangle forms a ${st.base}×${st.height} rectangle.`, result: `b=${st.base}, h=${st.height}` },
            { title: '2. Compute Area vs Slant Side Warning', formula: `Area = ${st.base} × ${st.height} = ${area} cm²  (Slant = ${slant} cm ≠ h!)`, sub: 'Shearing sideways stretches slant side without changing perpendicular height or enclosed area!', result: `${area} cm²` }
          ];
        },
        getObservation(st) {
          const slant = Math.hypot(st.shear, st.height);
          return `Slant length stretched to ${slant.toFixed(2)} cm (perimeter grew!), YET Area stays locked at ${st.base} × ${st.height} = ${st.base * st.height} cm² because moving between parallel lines preserves perpendicular height!`;
        },
        renderSVG(st) {
          const scale = 28;
          const x0 = 190, yBot = 300, yTop = yBot - st.height * scale, bw = st.base * scale, sh = st.shear * scale;
          const pA = { x: x0, y: yBot }, pB = { x: x0 + bw, y: yBot };
          const pD = { x: x0 + sh, y: yTop }, pC = { x: x0 + bw + sh, y: yTop };
          return `
            <line x1="40" y1="${yTop}" x2="640" y2="${yTop}" stroke="var(--ml-purple)" stroke-dasharray="6 4" stroke-width="1.8" />
            <line x1="40" y1="${yBot}" x2="640" y2="${yBot}" stroke="var(--ml-purple)" stroke-dasharray="6 4" stroke-width="1.8" />
            <rect x="${x0}" y="${yTop}" width="${bw}" height="${st.height * scale}" fill="none" stroke="rgba(148,163,184,0.35)" stroke-dasharray="3 3" stroke-width="1.5" />
            <polygon points="${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y} ${pD.x},${pD.y}" fill="rgba(56,189,248,0.22)" stroke="var(--ml-cyan)" stroke-width="2.5" />
            <line x1="${pD.x}" y1="${pD.y}" x2="${pD.x}" y2="${yBot}" stroke="var(--ml-orange)" stroke-width="2" stroke-dasharray="4 3" />
            <text x="${(pA.x + pB.x) / 2}" y="${yBot + 22}" text-anchor="middle" fill="var(--ml-cyan)" font-size="12.5" font-weight="800">Base = ${st.base} cm</text>
            <text x="${pD.x + 8}" y="${(yTop + yBot) / 2}" fill="var(--ml-orange)" font-size="12" font-weight="800">h = ${st.height} cm</text>
            <text x="58" y="${yTop - 10}" fill="var(--ml-purple)" font-size="11" font-weight="700">Parallel Top Rail (fixed height ${st.height})</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Shear Offset = ${st.shear} cm<input type="range" min="-5" max="7" value="${st.shear}" oninput="MathLabCore.act('shear', this.value)"></label></div>
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Base = ${st.base} cm<input type="range" min="4" max="10" value="${st.base}" oninput="MathLabCore.act('base', this.value)"></label></div>
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Height = ${st.height} cm<input type="range" min="3" max="7" value="${st.height}" oninput="MathLabCore.act('height', this.value)"></label></div>`;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.14.4', num: '7.4', shortTitle: 'Rhombus & Trapezium Proofs',
        title: '7.4 Visual Area Proofs: Rhombus (½ d₁d₂) & Doubled Trapezium (½ (a + b) h)',
        explore: 'A rhombus’s diagonals cut its bounding rectangle (d₁ × d₂) into 4 congruent right triangles inside and 4 outside → Area = ½ d₁d₂! Rotating an identical copy of a trapezium (sides a, b) forms a parallelogram of base (a + b) and height h → Area = ½(a + b)h!',
        keyTerms: 'Rhombus Diagonal Rectangle, Doubled Trapezium Parallelogram.',
        instruction: 'Switch between the Rhombus visual proof and Doubled-Trapezium visual proof and vary their dimensions!',
        initState() { return { shape: 'trapezium', a: 6, b: 10, h: 5, showDoubled: true }; },
        getReadout(st) {
          if (st.shape === 'rhombus') {
            return [
              { cls: 'cyan', text: `d₁ = ${st.b}, d₂ = ${st.a}` },
              { cls: 'purple', text: `Area = ½ × ${st.b} × ${st.a} = ${(0.5 * st.a * st.b).toFixed(1)} cm²` }
            ];
          }
          return [
            { cls: 'cyan', text: `a = ${st.a}, b = ${st.b}, h = ${st.h}` },
            { cls: 'purple', text: `Area = ½(${st.a}+${st.b})×${st.h} = ${trapeziumArea(st.a, st.b, st.h).toFixed(1)} cm²` }
          ];
        },
        getSteps(st) {
          if (st.shape === 'rhombus') {
            const area = (0.5 * st.a * st.b).toFixed(1);
            return [
              { title: '1. Enclose Rhombus Inside Diagonal Rectangle (d₁ × d₂)', formula: `Bounding Area = ${st.b} × ${st.a} = ${st.a * st.b} cm²`, sub: 'Every quadrant contains 1 triangle inside and 1 congruent triangle outside.', result: `${st.a * st.b} cm²` },
              { title: '2. Halve Bounding Area', formula: `Area(Rhombus) = ½ × ${st.b} × ${st.a} = ${area} cm²`, sub: 'Perpendicular bisecting diagonals always cut exact half of the d₁×d₂ box.', result: `${area} cm²` }
            ];
          }
          const area = ((st.a + st.b) * st.h * 0.5).toFixed(1);
          return [
            { title: '1. Duplicate & Flip Trapezium to Build Parallelogram', formula: `Combined Base = a + b = ${st.a} + ${st.b} = ${st.a + st.b} cm`, sub: `Two copies tile side-by-side into one parallelogram of height ${st.h} cm.`, result: `2×Area = ${(st.a + st.b) * st.h}` },
            { title: '2. Halve Parallelogram Area for One Trapezium', formula: `Area = ½ × (${st.a} + ${st.b}) × ${st.h} = ${area} cm²`, sub: 'Halving the combined parallelogram reveals the trapezium formula.', result: `${area} cm²` }
          ];
        },
        getObservation(st) {
          if (st.shape === 'rhombus') {
            return `Bounding rectangle has area ${st.b} × ${st.a} = ${st.a * st.b} cm². Half of each quadrant is shaded inside the rhombus, giving ½ × ${st.b} × ${st.a} = ${(0.5 * st.a * st.b).toFixed(1)} cm²!`;
          }
          return `Two identical trapeziums with parallel sides ${st.a} and ${st.b} join into ONE parallelogram of total base (${st.a} + ${st.b}) = ${st.a + st.b} and height ${st.h} → ½ × ${st.a + st.b} × ${st.h} = ${trapeziumArea(st.a, st.b, st.h).toFixed(1)} cm²!`;
        },
        renderSVG(st) {
          if (st.shape === 'rhombus') {
            const cx = 340, cy = 210, rw = st.b * 28, rh = st.a * 28;
            return `
              <rect x="${cx - rw / 2}" y="${cy - rh / 2}" width="${rw}" height="${rh}" fill="rgba(251,146,60,0.08)" stroke="var(--ml-orange)" stroke-dasharray="5 4" stroke-width="2" />
              <polygon points="${cx},${cy - rh / 2} ${cx + rw / 2},${cy} ${cx},${cy + rh / 2} ${cx - rw / 2},${cy}" fill="rgba(56,189,248,0.28)" stroke="var(--ml-cyan)" stroke-width="2.5" />
              <line x1="${cx - rw / 2}" y1="${cy}" x2="${cx + rw / 2}" y2="${cy}" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="4 3" />
              <line x1="${cx}" y1="${cy - rh / 2}" x2="${cx}" y2="${cy + rh / 2}" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="4 3" />
              <text x="${cx}" y="${cy - rh / 2 - 10}" text-anchor="middle" fill="var(--ml-orange)" font-size="12" font-weight="700">Bounding Box = d₁(${st.b}) × d₂(${st.a}) = ${st.a * st.b}</text>
              <text x="${cx}" y="${cy + rh / 2 + 24}" text-anchor="middle" fill="var(--ml-cyan)" font-size="13" font-weight="800">Shaded Rhombus = ½ Box = ${(0.5 * st.a * st.b).toFixed(1)}</text>
            `;
          }
          const sc = 24, x0 = 110, yBot = 290, yTop = yBot - st.h * sc;
          const bPx = st.b * sc, aPx = st.a * sc, indent = 48;
          const p1 = `${x0},${yBot} ${x0 + bPx},${yBot} ${x0 + indent + aPx},${yTop} ${x0 + indent},${yTop}`;
          let out = `<polygon points="${p1}" fill="rgba(56,189,248,0.28)" stroke="var(--ml-cyan)" stroke-width="2.5" />`;
          if (st.showDoubled) {
            const dx = x0 + bPx;
            const p2 = `${dx},${yBot} ${dx + aPx},${yBot} ${x0 + indent + aPx + bPx},${yTop} ${x0 + indent + aPx},${yTop}`;
            out += `<polygon points="${p2}" fill="rgba(167,139,250,0.22)" stroke="var(--ml-purple)" stroke-dasharray="5 3" stroke-width="2" />`;
            out += `<text x="${dx + aPx / 2}" y="${yBot + 22}" text-anchor="middle" fill="var(--ml-purple)" font-size="12" font-weight="700">+ a (${st.a})</text>`;
          }
          out += `<line x1="${x0 + indent}" y1="${yTop}" x2="${x0 + indent}" y2="${yBot}" stroke="var(--ml-orange)" stroke-dasharray="4 3" stroke-width="2" />`;
          out += `<text x="${x0 + bPx / 2}" y="${yBot + 22}" text-anchor="middle" fill="var(--ml-cyan)" font-size="12" font-weight="800">b = ${st.b}</text>`;
          out += `<text x="${x0 + indent + aPx / 2}" y="${yTop - 10}" text-anchor="middle" fill="var(--ml-cyan)" font-size="12" font-weight="800">a = ${st.a}</text>`;
          out += `<text x="${x0 + indent + 8}" y="${(yTop + yBot) / 2}" fill="var(--ml-orange)" font-size="12" font-weight="800">h = ${st.h}</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-btn-row">
              <button class="ml-btn${st.shape === 'trapezium' ? ' active' : ''}" onclick="MathLabCore.act('shape', 'trapezium')">Trapezium Proof</button>
              <button class="ml-btn${st.shape === 'rhombus' ? ' active' : ''}" onclick="MathLabCore.act('shape', 'rhombus')">Rhombus Proof</button>
            </div>
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">${st.shape === 'rhombus' ? 'Diagonal d₂' : 'Top side a'} = ${st.a}<input type="range" min="3" max="10" value="${st.a}" oninput="MathLabCore.act('a', this.value)"></label></div>
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">${st.shape === 'rhombus' ? 'Diagonal d₁' : 'Bottom side b'} = ${st.b}<input type="range" min="4" max="12" value="${st.b}" oninput="MathLabCore.act('b', this.value)"></label></div>
            ${st.shape === 'trapezium' ? `<div class="ml-ctrl-group">
              <label style="font-size:0.74rem;">Height h = ${st.h}<input type="range" min="3" max="8" value="${st.h}" oninput="MathLabCore.act('h', this.value)"></label>
              <label style="display:flex;align-items:center;gap:8px;font-size:0.78rem;cursor:pointer;margin-top:6px;">
                <input type="checkbox" ${st.showDoubled ? 'checked' : ''} onchange="MathLabCore.act('dbl', this.checked)"> Show Doubled Parallelogram Copy
              </label>
            </div>` : ''}`;
        },
        action(st, name, val) {
          if (name === 'shape') st.shape = String(val);
          else if (name === 'dbl') st.showDoubled = Boolean(val);
          else st[name] = Number(val);
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-14', Ch8_14);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_14;
})(typeof window !== 'undefined' ? window : globalThis);
