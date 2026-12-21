/**
 * Chapter 7 — Fractions (NCERT Class 6 Ganita Prakash)
 * 9 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function drawCircleFracSVG(cx, cy, r, num, den, color, unequal = false) {
    if (den <= 1) {
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${num >= 1 ? color : 'var(--ml-surface)'}" fill-opacity="${num >= 1 ? 0.36 : 1}" stroke="${color}" stroke-width="2.5" />`;
    }
    const cuts = [];
    if (unequal) {
      // Deliberate unequal cuts summing to 360°
      const base = [45, 75, 130, 110];
      let acc = 0;
      for (let i = 0; i < den; i++) {
        const w = i < den - 1 ? Math.max(18, Math.round(360 / den * (i % 2 === 0 ? 0.65 : 1.35))) : (360 - acc);
        cuts.push([acc, acc + Math.max(12, w)]);
        acc += Math.max(12, w);
        void base;
      }
      cuts[cuts.length - 1][1] = 360;
    } else {
      for (let i = 0; i < den; i++) cuts.push([i * (360 / den), (i + 1) * (360 / den)]);
    }
    return cuts.map(([a0, a1], idx) => {
      const r0 = (a0 * Math.PI) / 180, r1 = (a1 * Math.PI) / 180;
      const x0 = cx + r * Math.cos(r0), y0 = cy - r * Math.sin(r0);
      const x1 = cx + r * Math.cos(r1), y1 = cy - r * Math.sin(r1);
      const large = (a1 - a0) > 180 ? 1 : 0;
      const shaded = idx < num;
      return `<path data-drag="part_${idx}" style="cursor:pointer;"
        d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${x1.toFixed(1)} ${y1.toFixed(1)} Z"
        fill="${shaded ? color : 'var(--ml-surface)'}" fill-opacity="${shaded ? 0.42 : 1}" stroke="${color}" stroke-width="2" />`;
    }).join('');
  }

  function drawStripSVG(x, y, w, h, num, den, color, labelLeft = '', unequal = false) {
    let parts = '';
    if (unequal) {
      let curX = x;
      for (let i = 0; i < den; i++) {
        const pw = i === den - 1 ? (x + w - curX) : (w / den) * (i % 2 === 0 ? 0.55 : 1.45);
        const shaded = i < num;
        parts += `<rect data-drag="part_${i}" style="cursor:pointer;" x="${curX.toFixed(1)}" y="${y}" width="${Math.max(8, pw).toFixed(1)}" height="${h}"
          fill="${shaded ? color : 'var(--ml-surface)'}" fill-opacity="${shaded ? 0.42 : 1}" stroke="${color}" stroke-width="2" />`;
        curX += pw;
      }
    } else {
      const pw = w / den;
      for (let i = 0; i < den; i++) {
        const shaded = i < num;
        parts += `<rect data-drag="part_${i}" style="cursor:pointer;" x="${(x + i * pw).toFixed(1)}" y="${y}" width="${pw.toFixed(1)}" height="${h}"
          fill="${shaded ? color : 'var(--ml-surface)'}" fill-opacity="${shaded ? 0.42 : 1}" stroke="${color}" stroke-width="2" />`;
      }
    }
    return `
      ${labelLeft ? `<text x="${x - 10}" y="${y + h / 2 + 5}" text-anchor="end" font-size="13" font-weight="800" fill="${color}">${labelLeft}</text>` : ''}
      ${parts}
    `;
  }

  const Chapter7 = {
    num: 7,
    title: 'Fractions',
    subtitle: 'Visualise equal shares, unit fractions, number lines, mixed & equivalent fractions, comparisons & +/- operations',
    icon: '🍕',
    modules: [
      // 7.1 Fractional Units & Equal Shares
      {
        id: '7.1',
        num: '7.1',
        shortTitle: 'Equal Shares',
        title: '7.1 Fractional Units & Equal Shares',
        explore: 'Divide one whole circle or strip into equal parts (halves, thirds, fourths...), and compare against unequal cuts.',
        keyTerms: 'Whole, Equal Parts, Fractional Unit (1/d), Unequal Partition (Non-example).',
        instruction: 'Adjust total parts (denominator), click parts on the diagram to shade/unshade, or toggle Unequal Parts.',
        initState() {
          return { shape: 'circle', den: 4, num: 1, unequal: false };
        },
        getReadout(st) {
          return [
            { cls: st.unequal ? 'rose' : 'blue', text: st.unequal ? 'INVALID (Unequal Parts!)' : `Fractional Unit: 1/${st.den}` },
            { cls: 'purple', text: st.unequal ? 'Cannot express reliably as fraction' : `Shaded Fraction: ${st.num}/${st.den}` }
          ];
        },
        getObservation(st) {
          if (st.unequal) return 'Non-Example! Although there are pieces, they are UNEQUAL in size. Fractional notation like 1/4 ONLY works when the whole is split into EQUAL shares!';
          return `One whole divided into ${st.den} EQUAL parts gives fractional unit 1/${st.den}. Shading ${st.num} part(s) gives ${st.num}/${st.den}.`;
        },
        renderSVG(st) {
          const col = st.unequal ? 'var(--ml-rose)' : 'var(--ml-blue)';
          return st.shape === 'circle'
            ? drawCircleFracSVG(340, 210, 140, st.num, st.den, col, st.unequal)
            : drawStripSVG(90, 165, 500, 86, st.num, st.den, col, '1 Whole', st.unequal);
        },
        onCanvasClick(st, pos, target) {
          const g = target.closest && target.closest('[data-drag]');
          if (g) {
            const m = /^part_(\d+)$/.exec(g.getAttribute('data-drag'));
            if (m) {
              const idx = Number(m[1]) + 1;
              st.num = st.num === idx ? idx - 1 : idx;
            }
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Whole Model</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.shape === 'circle' ? 'primary' : ''}" onclick="MathLabCore.act('shape','circle')">Circle</button>
                <button class="ml-btn ${st.shape === 'strip' ? 'primary' : ''}" onclick="MathLabCore.act('shape','strip')">Strip Bar</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Equal Parts (Denominator)</span><span class="ml-ctrl-val">${st.den}</span></div>
              <input type="range" class="ml-slider" min="2" max="12" value="${st.den}" oninput="MathLabCore.act('den', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Shaded Parts (Numerator)</span><span class="ml-ctrl-val">${st.num}</span></div>
              <input type="range" class="ml-slider" min="0" max="${st.den}" value="${st.num}" oninput="MathLabCore.act('num', this.value)">
              <label class="ml-toggle-line">
                <span>Non-Example: Unequal Parts</span>
                <input type="checkbox" ${st.unequal ? 'checked' : ''} onchange="MathLabCore.act('unequal', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'shape') st.shape = val;
          if (name === 'den') { st.den = Number(val); st.num = Math.min(st.num, st.den); }
          if (name === 'num') st.num = Math.max(0, Math.min(st.den, Number(val)));
          if (name === 'unequal') st.unequal = !!val;
        }
      },

      // 7.2 Fractions as Parts of a Whole
      {
        id: '7.2',
        num: '7.2',
        shortTitle: 'Parts of a Whole',
        title: '7.2 Fractions as Parts of a Whole',
        explore: 'See how the same fraction (Numerator / Denominator) appears simultaneously across a circle, a rectangle bar, and a grid.',
        keyTerms: 'Numerator (top: shaded count), Denominator (bottom: equal parts in 1 whole).',
        instruction: 'Adjust numerator or denominator, or click parts directly, to observe how all three wholes stay synchronized.',
        initState() {
          return { num: 3, den: 6 };
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Fraction: ${st.num}/${st.den}` },
            { cls: 'orange', text: `Numerator (shaded): ${st.num}` },
            { cls: 'purple', text: `Denominator (whole): ${st.den}` }
          ];
        },
        getObservation(st) {
          return `${st.num}/${st.den} means the whole is divided into ${st.den} equal parts, and ${st.num} of those parts are shaded — regardless of whether the whole is drawn as a circle, a bar, or a grid.`;
        },
        renderSVG(st) {
          let out = drawCircleFracSVG(160, 160, 95, st.num, st.den, 'var(--ml-blue)', false);
          out += `<text x="160" y="285" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Circle Whole (${st.num}/${st.den})</text>`;
          out += drawStripSVG(310, 80, 320, 62, st.num, st.den, 'var(--ml-orange)', '', false);
          out += `<text x="470" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-orange)">Bar Whole (${st.num}/${st.den})</text>`;
          // 2-row Grid Whole when even else 1-row
          const cols = st.den % 2 === 0 && st.den > 2 ? st.den / 2 : st.den;
          const rows = st.den / cols;
          const cw = 320 / cols, ch = 90 / rows;
          for (let i = 0; i < st.den; i++) {
            const gx = 310 + (i % cols) * cw;
            const gy = 205 + Math.floor(i / cols) * ch;
            const shaded = i < st.num;
            out += `<rect data-drag="part_${i}" style="cursor:pointer;" x="${gx}" y="${gy}" width="${cw}" height="${ch}"
              fill="${shaded ? 'var(--ml-purple)' : 'var(--ml-surface)'}" fill-opacity="${shaded ? 0.42 : 1}" stroke="var(--ml-purple)" stroke-width="2" />`;
          }
          out += `<text x="470" y="320" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-purple)">Grid Whole (${st.num}/${st.den})</text>`;
          return out;
        },
        onCanvasClick(st, pos, target) {
          const g = target.closest && target.closest('[data-drag]');
          if (g) {
            const m = /^part_(\d+)$/.exec(g.getAttribute('data-drag'));
            if (m) {
              const idx = Number(m[1]) + 1;
              st.num = st.num === idx ? idx - 1 : idx;
            }
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Total Equal Parts (Denominator)</span><span class="ml-ctrl-val">${st.den}</span></div>
              <input type="range" class="ml-slider" min="2" max="12" value="${st.den}" oninput="MathLabCore.act('den', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Shaded Parts (Numerator)</span><span class="ml-ctrl-val">${st.num}</span></div>
              <input type="range" class="ml-slider" min="0" max="${st.den}" value="${st.num}" oninput="MathLabCore.act('num', this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'den') { st.den = Number(val); st.num = Math.min(st.num, st.den); }
          if (name === 'num') st.num = Math.max(0, Math.min(st.den, Number(val)));
        }
      },

      // 7.3 Measuring Using Fractional Units
      {
        id: '7.3',
        num: '7.3',
        shortTitle: 'Fractional Measuring',
        title: '7.3 Measuring with Fractional Units',
        explore: 'Measure a ribbon strip using chosen fractional unit tiles (1/2, 1/3, 1/4, 1/6, 1/8) and discover why smaller fractional units measure more precisely.',
        keyTerms: 'Unit Strip, Sub-Unit (1/d), Exact Fit vs Remainder.',
        instruction: 'Pick a ribbon target length, select a fractional sub-unit (1/2 to 1/8), and add/remove unit pieces along the bar.',
        initState() {
          return { ribbonUnitsNum: 5, ribbonDen: 4, unitDen: 4, placedCount: 5 }; // ribbon = 1.25 whole
        },
        getReadout(st) {
          const ribbonExact = st.ribbonUnitsNum / st.ribbonDen;
          const covered = st.placedCount / st.unitDen;
          const diff = Math.abs(ribbonExact - covered);
          return [
            { cls: 'blue', text: `Unit Tile: 1/${st.unitDen} whole` },
            { cls: 'orange', text: `Covered: ${st.placedCount}/${st.unitDen} wholes` },
            { cls: diff < 0.001 ? 'green' : 'purple', text: diff < 0.001 ? 'Exact Match ✓' : `Off by ${Math.round(diff * 100) / 100}` }
          ];
        },
        getObservation(st) {
          const ribbonExact = st.ribbonUnitsNum / st.ribbonDen;
          const covered = st.placedCount / st.unitDen;
          return `Using 1/${st.unitDen}-unit pieces, ${st.placedCount} pieces cover ${st.placedCount}/${st.unitDen} wholes. ${Math.abs(ribbonExact - covered) < 0.001 ? 'Matches the ribbon end exactly!' : 'If larger pieces overshoot or fall short, try a smaller fractional unit like 1/4 or 1/8 for finer measurement!'}`;
        },
        renderSVG(st) {
          const x0 = 70, unitW = 260; // 1 whole = 260px
          const ribW = (st.ribbonUnitsNum / st.ribbonDen) * unitW;
          const pieceW = unitW / st.unitDen;
          let svg = `
            <text x="${x0}" y="82" font-size="12.5" font-weight="800" fill="var(--ml-sub)">Reference Whole (1 Unit = ${unitW}px):</text>
            <rect x="${x0}" y="94" width="${unitW}" height="30" rx="4" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />
            <text x="${x0 + unitW / 2}" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">1 Whole</text>

            <text x="${x0}" y="168" font-size="12.5" font-weight="800" fill="var(--ml-orange)">Ribbon to Measure:</text>
            <rect x="${x0}" y="180" width="${ribW}" height="40" rx="6" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.4" />
            <line x1="${x0 + ribW}" y1="172" x2="${x0 + ribW}" y2="306" stroke="var(--ml-orange)" stroke-width="1.6" stroke-dasharray="4,4" />

            <text x="${x0}" y="250" font-size="12.5" font-weight="800" fill="var(--ml-purple)">Placed 1/${st.unitDen} Unit Copies (${st.placedCount}):</text>
          `;
          for (let i = 0; i < st.placedCount; i++) {
            const px = x0 + i * pieceW;
            if (px > 640) break;
            svg += `<rect x="${px}" y="262" width="${pieceW}" height="34" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="1.8" />
                    <text x="${px + pieceW / 2}" y="284" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ml-purple)">1/${st.unitDen}</text>`;
          }
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Ribbon Example</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn" onclick="MathLabCore.act('rib',[3,4])">3/4 Unit</button>
                <button class="ml-btn" onclick="MathLabCore.act('rib',[5,4])">5/4 Units</button>
                <button class="ml-btn" onclick="MathLabCore.act('rib',[5,6])">5/6 Unit</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Fractional Measuring Unit</span></div>
              <div class="ml-btn-row">
                ${[2, 3, 4, 6, 8].map(d => `<button class="ml-btn ${st.unitDen === d ? 'primary' : ''}" onclick="MathLabCore.act('uden',${d})">1/${d}</button>`).join('')}
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Number of Pieces</span><span class="ml-ctrl-val">${st.placedCount}</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn" ${st.placedCount <= 0 ? 'disabled' : ''} onclick="MathLabCore.act('cnt',-1)">− Remove</button>
                <button class="ml-btn purple" ${st.placedCount >= 16 ? 'disabled' : ''} onclick="MathLabCore.act('cnt',1)">+ Add 1/${st.unitDen}</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'rib') { st.ribbonUnitsNum = val[0]; st.ribbonDen = val[1]; }
          if (name === 'uden') st.unitDen = Number(val);
          if (name === 'cnt') st.placedCount = Math.max(0, Math.min(16, st.placedCount + Number(val)));
        }
      },

      // 7.4 Fractions on a Number Line
      {
        id: '7.4',
        num: '7.4',
        shortTitle: 'Fraction Number Line',
        title: '7.4 Fractions on a Number Line',
        explore: 'Subdivide each unit interval into equal steps, place fraction markers between and beyond 0 and 1, and see equivalent fractions line up vertically.',
        keyTerms: 'Subdivision, Tick Mark, Improper Position (>1), Equivalent Vertical Alignment.',
        instruction: 'Drag the fraction marker left or right, change the denominator subdivisions, and observe equivalent fractions below.',
        initState() {
          return { maxWhole: 2, den: 4, num: 3 };
        },
        getReadout(st, H) {
          const s = H.simplifyFrac(st.num, st.den);
          return [
            { cls: 'blue', text: `Position: ${st.num}/${st.den}` },
            { cls: 'purple', text: s.d !== st.den ? `Lowest Form: ${s.n}/${s.d}` : 'Already Lowest Terms' }
          ];
        },
        getSteps(st, H) {
          const g = H.gcd(st.num, st.den) || 1;
          const s = H.simplifyFrac(st.num, st.den);
          return [
            { title: '1. Partition Whole Unit Interval (0 → 1)', formula: `1 Unit = ${st.den} equal parts of size 1/${st.den}`, sub: `Jump ${st.num} equal tick step(s) right from 0.`, result: `Point = ${st.num}/${st.den}` },
            { title: '2. Reduce to Lowest Terms Using HCF', formula: g > 1 ? `(${st.num} ÷ ${g}) / (${st.den} ÷ ${g}) = ${s.n}/${s.d}` : `HCF(${st.num}, ${st.den}) = 1 → Already simplest`, sub: 'Dividing numerator and denominator by HCF lands at the exact same location on the number line.', result: `${s.n}/${s.d}` }
          ];
        },
        getObservation(st, H) {
          const s = H.simplifyFrac(st.num, st.den);
          const equivs = [1, 2, 3].map(k => `${s.n * k}/${s.d * k}`).join(' = ');
          return `Every interval from 0 to 1 (and 1 to 2) is divided into ${st.den} equal segments of 1/${st.den}. At ${st.num}/${st.den}, equivalent fractions (${equivs}) sit at the exact same point!`;
        },
        renderSVG(st, core, H) {
          const x1 = 50, x2 = 630, y = 175;
          const totalTicks = st.maxWhole * st.den;
          let svg = `<line x1="${x1 - 12}" y1="${y}" x2="${x2 + 12}" y2="${y}" stroke="var(--ml-sub)" stroke-width="2.5" marker-end="url(#mlArr_sub)" />`;
          for (let i = 0; i <= totalTicks; i++) {
            const tx = x1 + (i / totalTicks) * (x2 - x1);
            const isWhole = i % st.den === 0;
            svg += `
              <line x1="${tx}" y1="${y - (isWhole ? 14 : 7)}" x2="${tx}" y2="${y + (isWhole ? 14 : 7)}"
                stroke="${isWhole ? 'var(--ml-cyan)' : 'var(--ml-sub)'}" stroke-width="${isWhole ? 2.6 : 1.3}" />
              <text x="${tx}" y="${y + 28}" text-anchor="middle" font-size="${isWhole ? 13 : 10}" font-weight="${isWhole ? 800 : 700}"
                fill="${isWhole ? 'var(--ml-cyan)' : 'var(--ml-sub)'}">${isWhole ? i / st.den : `${i}/${st.den}`}</text>
            `;
          }
          const mx = x1 + (st.num / totalTicks) * (x2 - x1);
          svg += H.svgPoint({ x: mx, y }, `${st.num}/${st.den}`, 'var(--ml-orange)', 'fnl_m', true, { dx: 0, dy: -22 });

          // Equivalent aligned reference bar below
          const simp = H.simplifyFrac(st.num, st.den);
          const alignY = 275;
          svg += `<line x1="${mx}" y1="${y + 34}" x2="${mx}" y2="${alignY + 18}" stroke="var(--ml-purple)" stroke-width="1.5" stroke-dasharray="4,4" />
                  <line x1="${x1}" y1="${alignY}" x2="${x2}" y2="${alignY}" stroke="var(--ml-purple)" stroke-width="1.8" />
                  ${H.svgPoint({ x: mx, y: alignY }, `${simp.n}/${simp.d} (Lowest)`, 'var(--ml-purple)', '', true, { dx: 0, dy: 26 })}`;
          return svg;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'fnl_m') {
            const r = H.clamp((pos.x - 50) / (630 - 50), 0, 1);
            st.num = Math.round(r * st.maxWhole * st.den);
          }
        },
        renderControls(st) {
          const maxNum = st.maxWhole * st.den;
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Subdivisions per Whole (d)</span><span class="ml-ctrl-val">${st.den}</span></div>
              <input type="range" class="ml-slider" min="2" max="10" value="${st.den}" oninput="MathLabCore.act('den', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Numerator Position</span><span class="ml-ctrl-val">${st.num}/${st.den}</span></div>
              <input type="range" class="ml-slider" min="0" max="${maxNum}" value="${st.num}" oninput="MathLabCore.act('num', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Number Line Range</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.maxWhole === 1 ? 'primary' : ''}" onclick="MathLabCore.act('rng',1)">0 to 1</button>
                <button class="ml-btn ${st.maxWhole === 2 ? 'primary' : ''}" onclick="MathLabCore.act('rng',2)">0 to 2</button>
                <button class="ml-btn ${st.maxWhole === 3 ? 'primary' : ''}" onclick="MathLabCore.act('rng',3)">0 to 3</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'den') { st.den = Number(val); st.num = Math.min(st.num, st.maxWhole * st.den); }
          if (name === 'num') st.num = Math.max(0, Math.min(st.maxWhole * st.den, Number(val)));
          if (name === 'rng') { st.maxWhole = Number(val); st.num = Math.min(st.num, st.maxWhole * st.den); }
        }
      },

      // 7.5 Mixed Fractions
      {
        id: '7.5',
        num: '7.5',
        shortTitle: 'Mixed Fractions',
        title: '7.5 Mixed & Improper Fractions',
        explore: 'Build mixed fractions using complete wholes plus a fractional part, and convert step-by-step between Mixed and Improper forms.',
        keyTerms: 'Mixed Fraction (Whole + Proper Fraction), Improper Fraction (Numerator >= Denominator).',
        instruction: 'Adjust Wholes, Numerator, and Denominator sliders to inspect visual bars, synced number line position, and exact conversion.',
        initState() {
          return { whole: 1, remNum: 3, den: 4 };
        },
        getReadout(st) {
          const imp = st.whole * st.den + st.remNum;
          return [
            { cls: 'blue', text: `Mixed: ${st.whole} ${st.remNum}/${st.den}` },
            { cls: 'purple', text: `Improper: ${imp}/${st.den}` }
          ];
        },
        getSteps(st) {
          const wholeParts = st.whole * st.den;
          const imp = wholeParts + st.remNum;
          return [
            { title: '1. Break Whole Units Into Fraction Pieces', formula: `${st.whole} wholes × ${st.den} parts/whole = ${wholeParts} parts`, sub: `Each whole bar holds ${st.den}/${st.den} fractional pieces.`, result: `${wholeParts}/${st.den}` },
            { title: '2. Add Remaining Fractional Parts', formula: `${wholeParts}/${st.den} + ${st.remNum}/${st.den} = ${imp}/${st.den}`, sub: `Inverse check: ${imp} ÷ ${st.den} = ${st.whole} remainder ${st.remNum}.`, result: `Improper = ${imp}/${st.den}` }
          ];
        },
        getObservation(st) {
          const imp = st.whole * st.den + st.remNum;
          return `${st.whole} full whole(s) of ${st.den}/${st.den} plus ${st.remNum}/${st.den} equals (${st.whole} × ${st.den}) + ${st.remNum} = ${imp} fractional parts of size 1/${st.den} → ${imp}/${st.den}.`;
        },
        getFormula(st) {
          const imp = st.whole * st.den + st.remNum;
          return `Conversion: (${st.whole} × ${st.den} + ${st.remNum}) / ${st.den} = ${imp}/${st.den}   |   ${imp} ÷ ${st.den} = ${Math.floor(imp / st.den)} R ${imp % st.den}`;
        },
        renderSVG(st, core, H) {
          const totalUnits = st.whole + (st.remNum > 0 ? 1 : 0);
          let out = '';
          for (let u = 0; u < Math.max(1, totalUnits); u++) {
            const x = 60 + u * 145;
            const nFill = u < st.whole ? st.den : st.remNum;
            out += drawStripSVG(x, 85, 130, 56, nFill, st.den, u < st.whole ? 'var(--ml-blue)' : 'var(--ml-orange)', '', false);
            out += `<text x="${x + 65}" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="${u < st.whole ? 'var(--ml-blue)' : 'var(--ml-orange)'}">${nFill}/${st.den}</text>`;
          }
          const imp = st.whole * st.den + st.remNum;
          const maxLine = Math.max(3, Math.ceil(imp / st.den));
          out += H.svgNumberLine({
            x1: 50, x2: 630, y: 275, min: 0, max: maxLine, step: 1, subTicks: st.den,
            markers: [{ value: imp / st.den, label: `${st.whole} ${st.remNum}/${st.den} = ${imp}/${st.den}`, color: 'var(--ml-purple)' }]
          });
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Whole Units</span><span class="ml-ctrl-val">${st.whole}</span></div>
              <input type="range" class="ml-slider" min="0" max="3" value="${st.whole}" oninput="MathLabCore.act('w', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Extra Numerator</span><span class="ml-ctrl-val">${st.remNum}</span></div>
              <input type="range" class="ml-slider" min="0" max="${st.den - 1}" value="${st.remNum}" oninput="MathLabCore.act('rn', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Denominator</span><span class="ml-ctrl-val">${st.den}</span></div>
              <input type="range" class="ml-slider" min="2" max="8" value="${st.den}" oninput="MathLabCore.act('d', this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'w') st.whole = Number(val);
          if (name === 'rn') st.remNum = Number(val);
          if (name === 'd') { st.den = Number(val); st.remNum = Math.min(st.remNum, st.den - 1); }
        }
      },

      // 7.6 Equivalent Fractions
      {
        id: '7.6',
        num: '7.6',
        shortTitle: 'Equivalent Fractions',
        title: '7.6 Equivalent Fractions',
        explore: 'Compare aligned fraction strips of the exact same whole length, multiply numerator & denominator by k, and verify exact equivalence.',
        keyTerms: 'Equivalent Fractions, Same Whole Length, Scaling Factor k.',
        instruction: 'Adjust Strip 1 (n₁/d₁) and Strip 2 (n₂/d₂), or click ×2 / ×3 / Simplify to scale cleanly.',
        initState() {
          return { n1: 2, d1: 3, n2: 4, d2: 6 };
        },
        getReadout(st, H) {
          const eq = H.compareFracs(st.n1, st.d1, st.n2, st.d2) === 0;
          return [
            { cls: 'blue', text: `Strip 1: ${st.n1}/${st.d1}` },
            { cls: 'orange', text: `Strip 2: ${st.n2}/${st.d2}` },
            { cls: eq ? 'green' : 'rose', text: eq ? 'EQUIVALENT (=)' : 'NOT Equivalent' }
          ];
        },
        getSteps(st, H) {
          const s1 = H.simplifyFrac(st.n1, st.d1), s2 = H.simplifyFrac(st.n2, st.d2);
          const L = H.lcm(st.d1, st.d2);
          const m1 = st.n1 * (L / st.d1), m2 = st.n2 * (L / st.d2);
          return [
            { title: '1. Simplify or Scale to Common Denominator', formula: `LCM(${st.d1}, ${st.d2}) = ${L}  →  ${st.n1}/${st.d1} = ${m1}/${L},  ${st.n2}/${st.d2} = ${m2}/${L}`, sub: `Simplest forms: ${s1.n}/${s1.d} and ${s2.n}/${s2.d}.`, result: `${m1}/${L} vs ${m2}/${L}` },
            { title: '2. Verify Cross-Multiplication & Visual Match', formula: `${st.n1}×${st.d2} = ${st.n1 * st.d2}  ${m1 === m2 ? '=' : '≠'}  ${st.n2}×${st.d1} = ${st.n2 * st.d1}`, sub: m1 === m2 ? 'Both strips shade the exact same length of the whole!' : 'Different shaded widths → Not Equivalent.', result: m1 === m2 ? 'EQUIVALENT ✓' : 'NOT Equivalent' }
          ];
        },
        getObservation(st, H) {
          const eq = H.compareFracs(st.n1, st.d1, st.n2, st.d2) === 0;
          const simp1 = H.simplifyFrac(st.n1, st.d1);
          const simp2 = H.simplifyFrac(st.n2, st.d2);
          return eq
            ? `${st.n1}/${st.d1} and ${st.n2}/${st.d2} cover the exact same length of the whole! Both simplify to ${simp1.n}/${simp1.d}.`
            : `${st.n1}/${st.d1} (simplest ${simp1.n}/${simp1.d}) and ${st.n2}/${st.d2} (simplest ${simp2.n}/${simp2.d}) do not cover the same length.`;
        },
        renderSVG(st) {
          let svg = drawStripSVG(110, 115, 480, 62, st.n1, st.d1, 'var(--ml-blue)', `${st.n1}/${st.d1}`, false);
          svg += drawStripSVG(110, 225, 480, 62, st.n2, st.d2, 'var(--ml-orange)', `${st.n2}/${st.d2}`, false);
          const x1 = 110 + (st.n1 / st.d1) * 480;
          const x2 = 110 + (st.n2 / st.d2) * 480;
          svg += `<line x1="${x1}" y1="100" x2="${x1}" y2="305" stroke="var(--ml-cyan)" stroke-width="2" stroke-dasharray="5,4" />
                  <line x1="${x2}" y1="100" x2="${x2}" y2="305" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="5,4" />`;
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Fraction 1: ${st.n1}/${st.d1}</span></div>
              <input type="range" class="ml-slider" min="1" max="${st.d1}" value="${st.n1}" oninput="MathLabCore.act('n1', this.value)">
              <input type="range" class="ml-slider" min="2" max="12" value="${st.d1}" oninput="MathLabCore.act('d1', this.value)">
              <div class="ml-btn-row">
                <button class="ml-btn primary" onclick="MathLabCore.act('mul',2)">Set Strip 2 = ×2</button>
                <button class="ml-btn primary" onclick="MathLabCore.act('mul',3)">×3</button>
                <button class="ml-btn purple" onclick="MathLabCore.act('simp')">Simplify 2</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Fraction 2: ${st.n2}/${st.d2}</span></div>
              <input type="range" class="ml-slider" min="1" max="${st.d2}" value="${st.n2}" oninput="MathLabCore.act('n2', this.value)">
              <input type="range" class="ml-slider" min="2" max="18" value="${st.d2}" oninput="MathLabCore.act('d2', this.value)">
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'd1') { st.d1 = Number(val); st.n1 = Math.min(st.n1, st.d1); }
          if (name === 'n1') st.n1 = Math.min(Number(val), st.d1);
          if (name === 'd2') { st.d2 = Number(val); st.n2 = Math.min(st.n2, st.d2); }
          if (name === 'n2') st.n2 = Math.min(Number(val), st.d2);
          if (name === 'mul') {
            const k = Number(val);
            if (st.d1 * k > 18) return `Scaling ${st.d1} by ×${k} exceeds strip limit 18.`;
            st.n2 = st.n1 * k; st.d2 = st.d1 * k;
          }
          if (name === 'simp') {
            const s = H.simplifyFrac(st.n2, st.d2);
            st.n2 = s.n; st.d2 = s.d;
          }
        }
      },

      // 7.7 Comparing Fractions
      {
        id: '7.7',
        num: '7.7',
        shortTitle: 'Compare Fractions',
        title: '7.7 Comparing Fractions',
        explore: 'Compare two fractions with like or unlike denominators using aligned fraction strips, common-denominator conversion, and a number line.',
        keyTerms: 'Common Denominator (LCM), Equivalent Strips, < / = / > Comparison.',
        instruction: 'Adjust both fractions and toggle Common Denominator Splits to see exact equivalent pieces.',
        initState() {
          return { n1: 2, d1: 3, n2: 3, d2: 5, showCommon: true };
        },
        getReadout(st, H) {
          const cmp = H.compareFracs(st.n1, st.d1, st.n2, st.d2);
          const sym = cmp < 0 ? '<' : cmp > 0 ? '>' : '=';
          return [
            { cls: 'blue', text: `${st.n1}/${st.d1}` },
            { cls: 'purple', text: sym },
            { cls: 'orange', text: `${st.n2}/${st.d2}` }
          ];
        },
        getSteps(st, H) {
          const L = H.lcm(st.d1, st.d2);
          const m1 = st.n1 * (L / st.d1), m2 = st.n2 * (L / st.d2);
          const sym = m1 < m2 ? '<' : m1 > m2 ? '>' : '=';
          return [
            { title: '1. Convert Both Fractions to Common Denominator', formula: `${st.n1}/${st.d1} = ${m1}/${L},   ${st.n2}/${st.d2} = ${m2}/${L}`, sub: `Make equal-sized pieces of 1/${L} using LCM(${st.d1}, ${st.d2}) = ${L}.`, result: `Common Den = ${L}` },
            { title: '2. Compare Numerators Directly', formula: `${m1}/${L} ${sym} ${m2}/${L}  ⇒  ${st.n1}/${st.d1} ${sym} ${st.n2}/${st.d2}`, sub: 'Once denominators match, the larger numerator directly means the larger fraction.', result: `${st.n1}/${st.d1} ${sym} ${st.n2}/${st.d2}` }
          ];
        },
        getObservation(st, H) {
          const L = H.lcm(st.d1, st.d2);
          const c1 = st.n1 * (L / st.d1), c2 = st.n2 * (L / st.d2);
          const cmp = c1 < c2 ? '<' : c1 > c2 ? '>' : '=';
          return `Converting to common denominator ${L}: ${st.n1}/${st.d1} = ${c1}/${L} and ${st.n2}/${st.d2} = ${c2}/${L}. Since ${c1} ${cmp} ${c2}, ${st.n1}/${st.d1} ${cmp} ${st.n2}/${st.d2}!`;
        },
        renderSVG(st, core, H) {
          const L = H.lcm(st.d1, st.d2);
          const c1 = st.n1 * (L / st.d1), c2 = st.n2 * (L / st.d2);
          const dUse1 = st.showCommon && L <= 24 ? L : st.d1;
          const nUse1 = st.showCommon && L <= 24 ? c1 : st.n1;
          const dUse2 = st.showCommon && L <= 24 ? L : st.d2;
          const nUse2 = st.showCommon && L <= 24 ? c2 : st.n2;

          let svg = drawStripSVG(110, 72, 480, 52, nUse1, dUse1, 'var(--ml-blue)', `${st.n1}/${st.d1}`, false);
          svg += drawStripSVG(110, 152, 480, 52, nUse2, dUse2, 'var(--ml-orange)', `${st.n2}/${st.d2}`, false);
          svg += H.svgNumberLine({
            x1: 110, x2: 590, y: 315, min: 0, max: 1, step: 0.25,
            markers: [
              { value: st.n1 / st.d1, label: `${st.n1}/${st.d1}`, color: 'var(--ml-blue)' },
              { value: st.n2 / st.d2, label: `${st.n2}/${st.d2}`, color: 'var(--ml-orange)' }
            ]
          });
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>First: ${st.n1}/${st.d1}</span></div>
              <input type="range" class="ml-slider" min="1" max="${st.d1}" value="${st.n1}" oninput="MathLabCore.act('n1', this.value)">
              <input type="range" class="ml-slider" min="2" max="10" value="${st.d1}" oninput="MathLabCore.act('d1', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Second: ${st.n2}/${st.d2}</span></div>
              <input type="range" class="ml-slider" min="1" max="${st.d2}" value="${st.n2}" oninput="MathLabCore.act('n2', this.value)">
              <input type="range" class="ml-slider" min="2" max="10" value="${st.d2}" oninput="MathLabCore.act('d2', this.value)">
              <label class="ml-toggle-line">
                <span>Split to Common Denominator</span>
                <input type="checkbox" ${st.showCommon ? 'checked' : ''} onchange="MathLabCore.act('com', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'd1') { st.d1 = Number(val); st.n1 = Math.min(st.n1, st.d1); }
          if (name === 'n1') st.n1 = Number(val);
          if (name === 'd2') { st.d2 = Number(val); st.n2 = Math.min(st.n2, st.d2); }
          if (name === 'n2') st.n2 = Number(val);
          if (name === 'com') st.showCommon = !!val;
        }
      },

      // 7.8 Addition and Subtraction of Fractions
      {
        id: '7.8',
        num: '7.8',
        shortTitle: 'Add & Subtract',
        title: '7.8 Addition & Subtraction of Fractions',
        explore: 'Combine or subtract like and unlike fractions visually by converting both to aligned common-denominator strips.',
        keyTerms: 'Common Denominator, Sum (+), Difference (−), Simplification.',
        instruction: 'Choose Add (+) or Subtract (−), adjust both fractions, and inspect step-by-step common-denominator strips.',
        initState() {
          return { op: '+', n1: 1, d1: 2, n2: 1, d2: 3, simplifyResult: true };
        },
        calc(st, H) {
          const L = H.lcm(st.d1, st.d2);
          const a = st.n1 * (L / st.d1);
          const b = st.n2 * (L / st.d2);
          const resN = st.op === '+' ? a + b : a - b;
          const simp = H.simplifyFrac(resN, L);
          return { L, a, b, resN, simp };
        },
        getReadout(st, H) {
          const r = this.calc(st, H);
          const disp = st.simplifyResult && r.simp.d !== r.L ? `${r.resN}/${r.L} = ${r.simp.n}/${r.simp.d}` : `${r.resN}/${r.L}`;
          return [
            { cls: 'blue', text: `${st.n1}/${st.d1} ${st.op} ${st.n2}/${st.d2}` },
            { cls: r.resN < 0 ? 'rose' : 'purple', text: `Result: ${disp}` }
          ];
        },
        getSteps(st, H) {
          const r = this.calc(st, H);
          return [
            { title: '1. Find LCM of Denominators', formula: `LCM(${st.d1}, ${st.d2}) = ${r.L}`, sub: 'Fractions must share the same fractional piece size before adding or subtracting.', result: `Den = ${r.L}` },
            { title: '2. Convert Each Fraction to Equivalent Form', formula: `${st.n1}/${st.d1} = ${r.a}/${r.L}   |   ${st.n2}/${st.d2} = ${r.b}/${r.L}`, sub: `Scale numerator & denominator by ${r.L / st.d1} and ${r.L / st.d2} respectively.`, result: `${r.a}/${r.L} ${st.op} ${r.b}/${r.L}` },
            { title: '3. Combine Numerators & Simplify', formula: `(${r.a} ${st.op} ${r.b}) / ${r.L} = ${r.resN}/${r.L}${r.simp.d !== r.L ? ` = ${r.simp.n}/${r.simp.d}` : ''}`, sub: r.resN < 0 ? 'First fraction is smaller than second fraction — try swapping!' : 'Always keep the common denominator unchanged while adding/subtracting tops.', result: `${r.simp.n}/${r.simp.d}` }
          ];
        },
        getObservation(st, H) {
          const r = this.calc(st, H);
          if (r.resN < 0) return `Notice ${st.n1}/${st.d1} is smaller than ${st.n2}/${st.d2}, giving a negative result (${r.resN}/${r.L}). In Class 6 whole-fraction subtraction, we normally keep the first fraction >= second!`;
          return `Convert to common denominator ${r.L}: ${r.a}/${r.L} ${st.op} ${r.b}/${r.L} = ${r.resN}/${r.L}${st.simplifyResult && r.simp.d !== r.L ? ` (simplifies to ${r.simp.n}/${r.simp.d})` : ''}.`;
        },
        renderSVG(st, core, H) {
          const r = this.calc(st, H);
          const maxWhole = Math.max(1, Math.ceil(Math.max(r.resN, r.a, r.b) / r.L));
          const wholeW = Math.min(480, 480 / maxWhole);
          let svg = '';
          const drawMulti = (y, totalNum, col, lbl) => {
            svg += `<text x="96" y="${y + 26}" text-anchor="end" font-size="12.5" font-weight="800" fill="${col}">${lbl}</text>`;
            for (let w = 0; w < maxWhole; w++) {
              const x0 = 110 + w * wholeW;
              const fillInThis = Math.max(0, Math.min(r.L, totalNum - w * r.L));
              const pw = wholeW / r.L;
              for (let p = 0; p < r.L; p++) {
                svg += `<rect x="${x0 + p * pw}" y="${y}" width="${pw}" height="42"
                  fill="${p < fillInThis ? col : 'var(--ml-surface)'}" fill-opacity="${p < fillInThis ? 0.42 : 1}" stroke="${col}" stroke-width="1.6" />`;
              }
            }
          };
          drawMulti(70, r.a, 'var(--ml-blue)', `${st.n1}/${st.d1} = ${r.a}/${r.L}`);
          drawMulti(155, r.b, 'var(--ml-orange)', `${st.n2}/${st.d2} = ${r.b}/${r.L}`);
          if (r.resN >= 0) {
            drawMulti(255, r.resN, 'var(--ml-purple)', `Result: ${r.resN}/${r.L}`);
          } else {
            svg += `<text x="340" y="285" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ml-rose)">First fraction (${r.a}/${r.L}) &lt; Second (${r.b}/${r.L})</text>`;
          }
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Operation</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.op === '+' ? 'primary' : ''}" onclick="MathLabCore.act('op','+')">+ Add</button>
                <button class="ml-btn ${st.op === '-' ? 'orange' : ''}" onclick="MathLabCore.act('op','-')">− Subtract</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>First: ${st.n1}/${st.d1}</span></div>
              <input type="range" class="ml-slider" min="1" max="${st.d1}" value="${st.n1}" oninput="MathLabCore.act('n1', this.value)">
              <input type="range" class="ml-slider" min="2" max="8" value="${st.d1}" oninput="MathLabCore.act('d1', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Second: ${st.n2}/${st.d2}</span></div>
              <input type="range" class="ml-slider" min="1" max="${st.d2}" value="${st.n2}" oninput="MathLabCore.act('n2', this.value)">
              <input type="range" class="ml-slider" min="2" max="8" value="${st.d2}" oninput="MathLabCore.act('d2', this.value)">
              <label class="ml-toggle-line">
                <span>Simplify Answer</span>
                <input type="checkbox" ${st.simplifyResult ? 'checked' : ''} onchange="MathLabCore.act('simp', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'op') st.op = val;
          if (name === 'd1') { st.d1 = Number(val); st.n1 = Math.min(st.n1, st.d1); }
          if (name === 'n1') st.n1 = Number(val);
          if (name === 'd2') { st.d2 = Number(val); st.n2 = Math.min(st.n2, st.d2); }
          if (name === 'n2') st.n2 = Number(val);
          if (name === 'simp') st.simplifyResult = !!val;
        }
      },

      // 7.9 Fractions in Context
      {
        id: '7.9',
        num: '7.9',
        shortTitle: 'In Context',
        title: '7.9 Sharing & Measurement in Context',
        explore: 'Apply equal sharing to everyday NCERT situations such as sharing rotis/pizzas equally among friends or filling measuring jugs.',
        keyTerms: 'Equal Share (Rotis ÷ People), Mixed Result, Fractional Measure.',
        instruction: 'Adjust the number of rotis (wholes) and number of people sharing equally, and see how every person receives an identical share.',
        initState() {
          return { rotis: 3, friends: 4 };
        },
        getReadout(st, H) {
          const s = H.simplifyFrac(st.rotis, st.friends);
          return [
            { cls: 'blue', text: `${st.rotis} Roti(s) ÷ ${st.friends} Friends` },
            { cls: 'purple', text: `Each Gets: ${s.n}/${s.d}${st.rotis > st.friends && st.rotis % st.friends !== 0 ? ` (${Math.floor(st.rotis / st.friends)} ${st.rotis % st.friends}/${st.friends})` : ''}` }
          ];
        },
        getObservation(st, H) {
          const s = H.simplifyFrac(st.rotis, st.friends);
          return `Dividing ${st.rotis} whole roti(s) equally among ${st.friends} friend(s) splits each roti into ${st.friends} slices; everyone receives ${st.rotis} slices of 1/${st.friends} = ${st.rotis}/${st.friends}${s.d !== st.friends ? ` = ${s.n}/${s.d}` : ''} of a roti!`;
        },
        renderSVG(st) {
          const cols = ['var(--ml-blue)', 'var(--ml-orange)', 'var(--ml-purple)', 'var(--ml-green)', 'var(--ml-cyan)', 'var(--ml-rose)'];
          let svg = '';
          const gap = Math.min(115, 580 / st.rotis);
          const x0 = 340 - ((st.rotis - 1) * gap) / 2;
          for (let i = 0; i < st.rotis; i++) {
            const cx = x0 + i * gap, cy = 195, r = Math.min(48, gap * 0.42);
            for (let p = 0; p < st.friends; p++) {
              const a0 = p * (360 / st.friends), a1 = (p + 1) * (360 / st.friends);
              const rad0 = a0 * Math.PI / 180, rad1 = a1 * Math.PI / 180;
              const x1 = cx + r * Math.cos(rad0), y1 = cy - r * Math.sin(rad0);
              const x2 = cx + r * Math.cos(rad1), y2 = cy - r * Math.sin(rad1);
              const large = (a1 - a0) > 180 ? 1 : 0;
              svg += st.friends === 1
                ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cols[0]}" fill-opacity="0.35" stroke="${cols[0]}" stroke-width="2.2" />`
                : `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2} Z" fill="${cols[p % 6]}" fill-opacity="0.35" stroke="${cols[p % 6]}" stroke-width="2" />`;
            }
            svg += `<text x="${cx}" y="${cy + r + 24}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-sub)">Roti ${i + 1}</text>`;
          }
          svg += `<text x="340" y="340" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">Each colour slice belongs to 1 friend (${st.rotis} slices of 1/${st.friends} each)</text>`;
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Rotis / Wholes (1–5)</span><span class="ml-ctrl-val">${st.rotis}</span></div>
              <input type="range" class="ml-slider" min="1" max="5" value="${st.rotis}" oninput="MathLabCore.act('r', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Friends Sharing Equally (1–6)</span><span class="ml-ctrl-val">${st.friends}</span></div>
              <input type="range" class="ml-slider" min="1" max="6" value="${st.friends}" oninput="MathLabCore.act('f', this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'r') st.rotis = Number(val);
          if (name === 'f') st.friends = Number(val);
        }
      }
    ]
  };

  MathLabCore.registerChapter(7, Chapter7);
  if (typeof module !== 'undefined' && module.exports) module.exports = Chapter7;
})(typeof window !== 'undefined' ? window : globalThis);
