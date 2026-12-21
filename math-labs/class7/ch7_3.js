/**
 * Class 7 — Part I, Chapter 3: A Peek Beyond the Point (NCERT Ganita Prakash)
 * 5 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  const DIGIT_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  function readDecimalNCERT(num) {
    const [intPart, decPart] = Number(num).toFixed(3).replace(/0+$/, '').replace(/\.$/, '').split('.');
    const intNum = parseInt(intPart, 10) || 0;
    const decWords = decPart ? ' point ' + decPart.split('').map(d => DIGIT_WORDS[Number(d)]).join(' ') : '';
    return intNum + decWords;
  }

  const Ch7_3 = {
    num: 3,
    grade: 7,
    part: 1,
    title: 'A Peek Beyond the Point',
    subtitle: 'Explore tenths & hundredths, decimal place value, zoomable number lines, zero placeholders & aligned +/-',
    icon: '📏',
    readDecimalNCERT,
    modules: [
      {
        id: '7.3.1',
        num: '3.1',
        shortTitle: 'Tenths & Hundredths',
        title: '3.1 Smaller Units: Tenths (1/10) & Hundredths (1/100)',
        explore: 'Discover why whole units are split into 10 equal tenths (0.1) and 100 equal hundredths (0.01) for precise measurement.',
        keyTerms: 'Tenth (1/10 = 0.1), Hundredth (1/100 = 0.01), Millimetre (1/10 cm).',
        instruction: 'Adjust tenths and hundredths sliders to shade the 10×10 unit square and see the exact cm/mm ruler match.',
        initState() {
          return { tenths: 3, hundredths: 7 };
        },
        getReadout(st) {
          const totalH = st.tenths * 10 + st.hundredths;
          return [
            { cls: 'blue', text: `${st.tenths}/10 + ${st.hundredths}/100` },
            { cls: 'purple', text: `${totalH}/100` },
            { cls: 'green', text: `Decimal = ${(totalH / 100).toFixed(2)}` }
          ];
        },
        getSteps(st) {
          const totalH = st.tenths * 10 + st.hundredths;
          return [
            { title: '1. Express Tenths as Hundredths', formula: `${st.tenths}/10 = ${st.tenths * 10}/100 = ${(st.tenths / 10).toFixed(2)}`, sub: `Each tenth column divides into 10 equal hundredth squares.`, result: `${st.tenths * 10}/100` },
            { title: '2. Combine Tenths + Hundredths', formula: `(${st.tenths * 10} + ${st.hundredths})/100 = ${totalH}/100 = ${(totalH / 100).toFixed(2)}`, sub: `First digit after dot = tenths (${st.tenths}); second = hundredths (${st.hundredths}).`, result: (totalH / 100).toFixed(2) }
          ];
        },
        getObservation(st) {
          const totalH = st.tenths * 10 + st.hundredths;
          return `${st.tenths} tenths (= ${st.tenths * 10} hundredths) plus ${st.hundredths} hundredths = ${totalH} hundredths = ${(totalH / 100).toFixed(2)}. On a ruler, 0.${st.tenths}${st.hundredths} cm = ${((totalH / 100) * 10).toFixed(1)} mm!`;
        },
        renderSVG(st) {
          const totalH = st.tenths * 10 + st.hundredths;
          const sz = 24, x0 = 60, y0 = 60;
          let svg = '';
          for (let r = 0; r < 10; r++) {
            for (let c = 0; c < 10; c++) {
              const idx = c * 10 + r;
              const filled = idx < totalH;
              const isTenthPart = idx < st.tenths * 10;
              svg += `<rect x="${x0 + c * sz}" y="${y0 + r * sz}" width="${sz - 1}" height="${sz - 1}" rx="2"
                fill="${filled ? (isTenthPart ? 'var(--ml-blue)' : 'var(--ml-orange)') : 'var(--ml-surface)'}"
                fill-opacity="${filled ? 0.72 : 0.7}" stroke="var(--ml-border)" stroke-width="0.8" />`;
            }
          }
          // Ruler on right (labels placed cleanly below the ruler bar so borders never overlap 0.0 / 1.0)
          const rx = 345, ry = 175, rw = 290;
          const val = totalH / 100;
          svg += `<text x="${rx + rw / 2}" y="${ry - 36}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">Magnified Unit Segment (0 to 1.00 cm)</text>
                  <rect x="${rx}" y="${ry}" width="${rw}" height="40" rx="6" fill="var(--ml-surface)" stroke="var(--ml-cyan)" stroke-width="1.8" />`;
          for (let t = 0; t <= 10; t++) {
            const tx = rx + (t / 10) * rw;
            if (t > 0 && t < 10) {
              svg += `<line x1="${tx}" y1="${ry}" x2="${tx}" y2="${ry + 18}" stroke="var(--ml-ink)" stroke-width="1.6" />`;
            }
            svg += `<text x="${tx}" y="${ry + 58}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ml-sub)">${(t / 10).toFixed(1)}</text>`;
          }
          const mx = rx + val * rw;
          svg += `<line x1="${mx}" y1="${ry - 14}" x2="${mx}" y2="${ry + 40}" stroke="var(--ml-green)" stroke-width="3" />
                  <text x="${mx}" y="${ry - 19}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)">${val.toFixed(2)}</text>`;
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Tenths (Columns of 10): ${st.tenths}</div>
              <input type="range" min="0" max="9" value="${st.tenths}" oninput="MathLabCore.act('t', this.value)">
              <div class="ml-ctrl-label">Extra Hundredths: ${st.hundredths}</div>
              <input type="range" min="0" max="9" value="${st.hundredths}" oninput="MathLabCore.act('h', this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 't') st.tenths = Number(val);
          if (name === 'h') st.hundredths = Number(val);
        }
      },

      {
        id: '7.3.2',
        num: '3.2',
        shortTitle: 'Decimal Place Value',
        title: '3.2 Place-Value Chart & Reading Decimals Properly',
        explore: 'Distinguish 70.5, 7.05, and 0.274 across Hundreds, Tens, Ones, Tenths, Hundredths, and Thousandths.',
        keyTerms: 'Decimal Point, Zero Placeholder, Fractional Expansion.',
        instruction: 'Adjust digits in each column or load NCERT examples (70.5 vs 7.05 vs 0.274) to inspect reading and value.',
        supportsUndo: true,
        initState() {
          return { cols: [0, 0, 7, 0, 5, 0] }; // H, T, O, t, h, th
        },
        valueOf(st) {
          const [H2, T, O, t, h, th] = st.cols;
          return Number((H2 * 100 + T * 10 + O + t * 0.1 + h * 0.01 + th * 0.001).toFixed(3));
        },
        getReadout(st) {
          const v = this.valueOf(st);
          return [
            { cls: 'blue', text: `Decimal: ${v}` },
            { cls: 'purple', text: `NCERT Read: "${readDecimalNCERT(v)}"` }
          ];
        },
        getObservation(st) {
          const v = this.valueOf(st);
          return `Every step right divides place value by 10. NCERT reads "${readDecimalNCERT(v)}" digit by digit after the decimal point!`;
        },
        renderStage(st) {
          const names = ['Hundreds (100)', 'Tens (10)', 'Ones (1)', 'Tenths (1/10)', 'Hundredths (1/100)', 'Thousandths (1/1000)'];
          const v = this.valueOf(st);
          const terms = [];
          const mult = ['100', '10', '1', '1/10', '1/100', '1/1000'];
          st.cols.forEach((d, idx) => { if (d > 0) terms.push(`${d} × ${mult[idx]}`); });
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div style="display:grid;grid-template-columns:repeat(6, minmax(0,1fr));gap:6px;">
                ${st.cols.map((d, idx) => {
                  const isFrac = idx >= 3;
                  const col = isFrac ? 'var(--ml-orange)' : 'var(--ml-blue)';
                  return `
                    <div style="background:var(--ml-surface);border:1.5px solid ${col};border-radius:10px;padding:8px 4px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:5px;">
                      <span style="font-size:0.65rem;font-weight:800;color:${col};min-height:28px;">${names[idx]}</span>
                      <button class="ml-btn" style="padding:2px 8px;" onclick="MathLabCore.act('inc', ${idx})">+</button>
                      <strong style="font-family:var(--font-mono);font-size:1.2rem;">${d}</strong>
                      <button class="ml-btn" style="padding:2px 8px;" onclick="MathLabCore.act('dec', ${idx})">−</button>
                    </div>
                  `;
                }).join('')}
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Expanded Sum & Spoken Reading</strong>
                <div style="font-family:var(--font-mono);font-weight:800;">${v} = ${terms.length ? terms.join(' + ') : '0'}</div>
                <div style="margin-top:4px;font-size:0.84rem;">Read as: <strong>"${readDecimalNCERT(v)}"</strong></div>
              </div>
            </div>
          `;
        },
        renderControls() {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Comparisons</div>
              <button class="ml-btn" onclick="MathLabCore.act('preset',[0,7,0,5,0,0])">70.5 (seventy point five)</button>
              <button class="ml-btn" onclick="MathLabCore.act('preset',[0,0,7,0,5,0])">7.05 (seven point zero five)</button>
              <button class="ml-btn" onclick="MathLabCore.act('preset',[0,0,0,2,7,4])">0.274 (zero point two seven four)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'inc') st.cols[Number(val)] = (st.cols[Number(val)] + 1) % 10;
          else if (name === 'dec') st.cols[Number(val)] = (st.cols[Number(val)] + 9) % 10;
          else if (name === 'preset') st.cols = val;
        }
      },

      {
        id: '7.3.3',
        num: '3.3',
        shortTitle: 'Decimal Number Line',
        title: '3.3 Locating Decimals on a Zoomable Number Line',
        explore: 'Zoom from whole integers down to Tenths and Hundredths to see exact decimal locations and why 4.05 = 4.050.',
        keyTerms: 'Subdivision, Zoom Level, Equivalent Decimals (Trailing Zeroes).',
        instruction: 'Select Zoom Level (Ones, Tenths, or Hundredths) and drag Marker A along the number line.',
        initState() {
          return { zoom: 1, base: 4, val: 4.35 };
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Position = ${st.val.toFixed(2)}` },
            { cls: 'green', text: `Equivalent: ${st.val.toFixed(3)}` }
          ];
        },
        getObservation(st) {
          return `Every whole unit splits into 10 tenths, and every tenth splits into 10 hundredths. Trailing zeroes (e.g. ${st.val.toFixed(2)} vs ${st.val.toFixed(3)}) mark the exact same point!`;
        },
        renderSVG(st, core, H) {
          const min = st.zoom === 1 ? 0 : st.zoom === 10 ? Math.floor(st.val) : Math.floor(st.val * 10) / 10;
          const span = st.zoom === 1 ? 10 : st.zoom === 10 ? 1 : 0.1;
          const max = Number((min + span).toFixed(2));
          const x1 = 56, x2 = 624, y = 215;
          const toX = v => x1 + ((H.clamp(v, min, max) - min) / span) * (x2 - x1);
          let out = `<line x1="${x1 - 12}" y1="${y}" x2="${x2 + 12}" y2="${y}" stroke="var(--ml-sub)" stroke-width="2.6" marker-end="url(#mlArr_sub)" />`;
          for (let i = 0; i <= 10; i++) {
            const tv = Number((min + (i * span) / 10).toFixed(2));
            const tx = toX(tv);
            out += `<line x1="${tx}" y1="${y - 10}" x2="${tx}" y2="${y + 10}" stroke="var(--ml-cyan)" stroke-width="1.8" />
                    <text x="${tx}" y="${y + 28}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ml-sub)">${tv}</text>`;
          }
          out += H.svgPoint({ x: toX(st.val), y }, st.val.toFixed(2), 'var(--ml-blue)', 'dragA', core.showLabels, { dx: 0, dy: -22 });
          return out;
        },
        onDrag(st, dragId, pos, core, H) {
          const min = st.zoom === 1 ? 0 : st.zoom === 10 ? Math.floor(st.val) : Math.floor(st.val * 10) / 10;
          const span = st.zoom === 1 ? 10 : st.zoom === 10 ? 1 : 0.1;
          const raw = min + ((H.clamp(pos.x, 56, 624) - 56) / 568) * span;
          st.val = H.clamp(Math.round(raw * 100) / 100, 0, 10);
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Zoom Depth</div>
              <button class="ml-btn ${st.zoom === 1 ? 'active' : ''}" onclick="MathLabCore.act('z',1)">Whole Units (0–10)</button>
              <button class="ml-btn ${st.zoom === 10 ? 'active' : ''}" onclick="MathLabCore.act('z',10)">Tenths Zoom (Span 1)</button>
              <button class="ml-btn ${st.zoom === 100 ? 'active' : ''}" onclick="MathLabCore.act('z',100)">Hundredths Zoom (Span 0.1)</button>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Value (0 to 10)</div>
              <input class="ml-input" type="number" step="0.01" min="0" max="10" value="${st.val}" onchange="MathLabCore.act('v', this.value)">
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'z') st.zoom = Number(val);
          if (name === 'v') {
            const n = Number(val);
            if (!Number.isFinite(n) || n < 0 || n > 10) return 'Enter a decimal between 0 and 10.';
            st.val = H.round2(n);
          }
        }
      },

      {
        id: '7.3.4',
        num: '3.4',
        shortTitle: 'Compare Decimals',
        title: '3.4 Comparing Decimals & Zero-Placeholder Clarity',
        explore: 'Test why a decimal with more digits (2.05) is NOT automatically larger than one with fewer digits (2.5) by padding equal decimal places.',
        keyTerms: 'Like Decimals (Same Decimal Places), Trailing Zeroes, First Differing Place.',
        instruction: 'Edit Decimals A and B or click NCERT traps (2.5 vs 2.05, 4.05 vs 4.050) to see equalized tenths/hundredths bars.',
        initState() {
          return { a: '2.5', b: '2.05' };
        },
        getReadout(st) {
          const na = parseFloat(st.a) || 0;
          const nb = parseFloat(st.b) || 0;
          const sym = na > nb ? '>' : na < nb ? '<' : '=';
          return [{ cls: 'blue', text: `${st.a}  ${sym}  ${st.b}` }];
        },
        getSteps(st) {
          const na = parseFloat(st.a) || 0, nb = parseFloat(st.b) || 0;
          const pa = na.toFixed(3), pb = nb.toFixed(3);
          const sym = na > nb ? '>' : na < nb ? '<' : '=';
          return [
            { title: '1. Pad Both Decimals to Equal Decimal Places', formula: `${st.a} → ${pa}   |   ${st.b} → ${pb}`, sub: 'Trailing zeros on the right never alter decimal value, making place-by-place comparison foolproof!', result: `${pa} vs ${pb}` },
            { title: '2. Compare Leftmost Place First', formula: `${pa} ${sym} ${pb}  ⇒  ${st.a} ${sym} ${st.b}`, sub: 'Avoid thinking longer decimal strings (more digits after point) mean bigger numbers.', result: `${st.a} ${sym} ${st.b}` }
          ];
        },
        getObservation(st) {
          const na = parseFloat(st.a) || 0;
          const nb = parseFloat(st.b) || 0;
          if (Math.abs(na - nb) < 1e-9) return `${st.a} and ${st.b} have identical values at every decimal place — trailing zeroes do not change value!`;
          return `Rewriting both to 3 decimal places gives ${na.toFixed(3)} vs ${nb.toFixed(3)}. Comparing Tenths first proves ${Math.max(na, nb)} > ${Math.min(na, nb)}!`;
        },
        renderStage(st) {
          const na = parseFloat(st.a) || 0;
          const nb = parseFloat(st.b) || 0;
          const sym = na > nb ? '>' : na < nb ? '<' : '=';
          const maxV = Math.max(na, nb, 1);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div style="background:var(--ml-surface);padding:14px;border-radius:12px;border:1px solid var(--ml-border);">
                <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:4px;">
                  <span style="color:var(--ml-blue);">A = ${st.a} (= ${na.toFixed(3)})</span>
                </div>
                <div style="height:20px;background:var(--ml-canvas);border-radius:8px;overflow:hidden;">
                  <div style="width:${(na / maxV) * 100}%;height:100%;background:var(--ml-blue);"></div>
                </div>
              </div>
              <div style="background:var(--ml-surface);padding:14px;border-radius:12px;border:1px solid var(--ml-border);">
                <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:4px;">
                  <span style="color:var(--ml-orange);">B = ${st.b} (= ${nb.toFixed(3)})</span>
                </div>
                <div style="height:20px;background:var(--ml-canvas);border-radius:8px;overflow:hidden;">
                  <div style="width:${(nb / maxV) * 100}%;height:100%;background:var(--ml-orange);"></div>
                </div>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Comparison Verdict</strong>
                <strong>${st.a} ${sym} ${st.b}</strong> (${na.toFixed(3)} ${sym} ${nb.toFixed(3)})
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Compare Two Decimals</div>
              <input class="ml-input" type="text" value="${st.a}" onchange="MathLabCore.act('a', this.value)">
              <input class="ml-input" type="text" value="${st.b}" onchange="MathLabCore.act('b', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Comparison Cases</div>
              <button class="ml-btn" onclick="MathLabCore.act('pair',['2.5','2.05'])">2.5 vs 2.05</button>
              <button class="ml-btn" onclick="MathLabCore.act('pair',['4.05','4.050'])">4.05 vs 4.050</button>
              <button class="ml-btn" onclick="MathLabCore.act('pair',['0.1','0.09'])">0.1 (1/10) vs 0.09</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pair') { st.a = val[0]; st.b = val[1]; }
          else if (name === 'a' || name === 'b') {
            if (!/^\d+(\.\d{1,3})?$/.test(String(val).trim())) return 'Enter a non-negative decimal with up to 3 decimal places.';
            st[name] = String(val).trim();
          }
        }
      },

      {
        id: '7.3.5',
        num: '3.5',
        shortTitle: 'Decimal + / − & Units',
        title: '3.5 Aligned Decimal Addition, Subtraction & Metric Units',
        explore: 'Align decimal points so tenths add to tenths and hundredths subtract from hundredths with carrying/regrouping, plus cm/mm and kg/g conversions.',
        keyTerms: 'Decimal Alignment, Regrouping (10 hundredths = 1 tenth), Metric Prefixes.',
        instruction: 'Select + or −, adjust both decimals (or choose NCERT examples like 9.9 − 9.09), and check unit conversion.',
        initState() {
          return { op: '-', a: 9.9, b: 9.09, convCm: 5.6 };
        },
        compute(st) {
          const r = st.op === '+' ? st.a + st.b : st.a - st.b;
          return Number(r.toFixed(3));
        },
        getReadout(st) {
          const r = this.compute(st);
          return [
            { cls: 'blue', text: `${st.a} ${st.op} ${st.b} = ${r}` },
            { cls: 'orange', text: `${st.convCm} cm = ${Math.round(st.convCm * 10)} mm` }
          ];
        },
        getSteps(st) {
          const r = st.op === '+' ? Number((st.a + st.b).toFixed(2)) : Number((st.a - st.b).toFixed(2));
          return [
            { title: '1. Align Decimal Points Vertically', formula: `${st.a.toFixed(2)}  ${st.op}  ${st.b.toFixed(2)}`, sub: 'Hundredths subtract/add with hundredths, tenths with tenths, ones with ones.', result: 'Aligned' },
            { title: '2. Compute Exact Decimal Result', formula: `${st.a.toFixed(2)} ${st.op} ${st.b.toFixed(2)} = ${r}`, sub: `Metric check: ${st.convCm} cm × 10 = ${Math.round(st.convCm * 10)} mm.`, result: `${r}` }
          ];
        },
        getObservation(st) {
          const padA = st.a.toFixed(3), padB = st.b.toFixed(3);
          return `Aligned as ${padA} ${st.op} ${padB} = ${this.compute(st).toFixed(3).replace(/0+$/, '').replace(/\.$/, '')}. Zero placeholders ensure Tenths align with Tenths!`;
        },
        renderStage(st) {
          const res = this.compute(st);
          const decOf = v => {
            const m = String(Number(v.toFixed(3))).split('.')[1];
            return m ? m.length : 0;
          };
          const dp = Math.max(2, decOf(st.a), decOf(st.b), decOf(res));
          const sA = st.a.toFixed(dp).padStart(8, ' ');
          const sB = st.b.toFixed(dp).padStart(8, ' ');
          const sR = res.toFixed(dp).padStart(8, ' ');
          return `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
              <div style="background:var(--ml-surface);padding:16px;border-radius:12px;border:1.5px solid var(--ml-blue);font-family:var(--font-mono);font-size:1.15rem;font-weight:800;white-space:pre;line-height:1.6;">  ${sA}
${st.op} ${sB}
---------
  ${sR}</div>
              <div class="ml-box ml-box-orange">
                <strong class="ml-box-lbl">Metric Conversion Scale</strong>
                <div><strong>${st.convCm} cm</strong> = ${(st.convCm * 10).toFixed(1)} mm</div>
                <div><strong>${st.convCm} cm</strong> = ${(st.convCm / 100).toFixed(4)} m</div>
                <div style="margin-top:6px;font-size:0.78rem;color:var(--ml-sub);">1 cm = 10 mm | 1 m = 100 cm | 1 kg = 1,000 g | ₹1 = 100 p</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Operation & Aligned Numbers</div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.op === '+' ? 'active' : ''}" onclick="MathLabCore.act('op','+')">Addition (+)</button>
                <button class="ml-btn ${st.op === '-' ? 'active' : ''}" onclick="MathLabCore.act('op','-')">Subtraction (−)</button>
              </div>
              <input class="ml-input" type="number" step="0.01" min="0" max="999" value="${st.a}" onchange="MathLabCore.act('a', this.value)">
              <input class="ml-input" type="number" step="0.01" min="0" max="999" value="${st.b}" onchange="MathLabCore.act('b', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Problems & Length</div>
              <button class="ml-btn" onclick="MathLabCore.act('pre',['+',29.19,9.91])">29.19 + 9.91 (Regrouping)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',['-',9.9,9.09])">9.9 − 9.09 (Placeholder)</button>
              <label style="font-size:0.75rem;color:var(--ml-sub);">Convert cm: ${st.convCm}
                <input type="range" min="0.1" max="20" step="0.1" value="${st.convCm}" oninput="MathLabCore.act('cm', this.value)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'op') st.op = val;
          else if (name === 'pre') { st.op = val[0]; st.a = val[1]; st.b = val[2]; }
          else if (name === 'cm') st.convCm = Number(val);
          else if (name === 'a' || name === 'b') {
            const n = Number(val);
            if (!Number.isFinite(n) || n < 0 || n > 9999) return 'Enter a non-negative number up to 9999.';
            st[name] = Math.round(n * 1000) / 1000;
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-3', Ch7_3);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_3;
})(typeof window !== 'undefined' ? window : globalThis);
