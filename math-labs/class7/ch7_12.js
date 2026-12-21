/**
 * Class 7 — Part II, Chapter 12 (Part II Ch 4): Another Peek Beyond the Point (NCERT Ganita Prakash)
 * Distinct Part II Extensions — Decimal Multiplication Area Model, Powers-of-10 Shift, Decimal Division & Scaling
 */
(function (global) {
  'use strict';

  const Ch7_12 = {
    num: 12,
    grade: 7,
    part: 2,
    title: 'Another Peek Beyond the Point',
    subtitle: 'Multiply decimals via partitioned area models, shift digits by powers of 10 & divide decimals accurately',
    icon: '🔬',
    modules: [
      {
        id: '7.12.1',
        num: '12.1',
        shortTitle: 'Decimal Area Mult.',
        title: '12.1 Decimal Multiplication: Partitioned Area & Place-Count Rule',
        explore: 'What is NEW in Part II: multiply two decimals (e.g. 5.7 × 13.3) by multiplying their integer numerators (57 × 133) over denominators (10 × 10 = 100)!',
        keyTerms: 'Tenths × Tenths = Hundredths, Partial Area Pieces, Decimal-Place Sum.',
        instruction: 'Adjust two 1-decimal-place factors A and B to see the 4 partial rectangles and exact decimal place rule.',
        initState() {
          return { a: 5.7, b: 13.3 };
        },
        getReadout(st) {
          const prod = Number((st.a * st.b).toFixed(4));
          return [
            { cls: 'blue', text: `${st.a} × ${st.b} = ${prod}` },
            { cls: 'purple', text: `1 decimal + 1 decimal → 2 decimal places` }
          ];
        },
        getSteps(st) {
          const ia = Math.round(st.a * 10), ib = Math.round(st.b * 10);
          const iprod = ia * ib;
          const prod = Number((iprod / 100).toFixed(2));
          return [
            { title: '1. Multiply Ignoring Decimal Points', formula: `${ia} × ${ib} = ${iprod}`, sub: `Treat ${st.a} = ${ia}/10 and ${st.b} = ${ib}/10 as whole-number fractions.`, result: `${iprod}` },
            { title: '2. Shift Decimal Left by Total Decimal Places (1 + 1 = 2)', formula: `${iprod} ÷ (10 × 10) = ${prod}`, sub: 'Tenths × Tenths always produces Hundredths (2 places right of decimal point).', result: `${prod}` }
          ];
        },
        getObservation(st) {
          const ia = Math.round(st.a * 10), ib = Math.round(st.b * 10);
          return `Rewrite as (${ia}/10) × (${ib}/10) = ${ia * ib}/100 = ${(ia * ib / 100).toFixed(2)}. Splitting Whole + Tenths sums all 4 rectangle regions identically!`;
        },
        renderStage(st) {
          const w1 = Math.floor(st.a), d1 = Number((st.a - w1).toFixed(1));
          const w2 = Math.floor(st.b), d2 = Number((st.b - w2).toFixed(1));
          const p11 = w1 * w2, p12 = Number((w1 * d2).toFixed(2));
          const p21 = Number((d1 * w2).toFixed(2)), p22 = Number((d1 * d2).toFixed(2));
          const total = Number((st.a * st.b).toFixed(2));
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <table class="ml-data-table" style="text-align:center;">
                <thead><tr><th>×</th><th style="text-align:center;">Whole (${w2})</th><th style="text-align:center;">Tenths (${d2})</th></tr></thead>
                <tbody>
                  <tr><td><strong>Whole (${w1})</strong></td><td class="num">${p11}</td><td class="num">${p12}</td></tr>
                  <tr><td><strong>Tenths (${d1})</strong></td><td class="num">${p21}</td><td class="num">${p22} (Hundredths!)</td></tr>
                </tbody>
              </table>
              <div class="ml-box ml-box-green">Sum of 4 Parts = ${p11} + ${p12} + ${p21} + ${p22} = <strong>${total}</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Factor A = ${st.a}<input type="range" min="1.1" max="15.9" step="0.1" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">Factor B = ${st.b}<input type="range" min="1.1" max="15.9" step="0.1" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[5.7,13.3])">NCERT: 5.7 × 13.3</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[9.5,5.0])">Arshad Pens: 9.5 × 5</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
          else st[name] = Number(val);
        }
      },

      {
        id: '7.12.2',
        num: '12.2',
        shortTitle: 'Powers of 10 Shift',
        title: '12.2 Multiplying & Dividing by 10, 100, 1000 & Unit Scaling',
        explore: 'Watch digits slide left (making values 10×, 100× larger) or right (making values 1/10, 1/100 smaller), solving real metric conversions cleanly!',
        keyTerms: 'Powers of 10 Shift, Look Before You Leap!, Metric & Earth-Year Examples.',
        instruction: 'Enter any decimal and click ×10, ×100, ÷10, ÷100 to watch the value shift cleanly.',
        initState() {
          return { base: 0.2422, pow: 2 }; // pow in [-3..3]
        },
        result(st) {
          return Number((st.base * Math.pow(10, st.pow)).toPrecision(8));
        },
        getReadout(st) {
          const op = st.pow >= 0 ? `× ${Math.pow(10, st.pow)}` : `÷ ${Math.pow(10, -st.pow)}`;
          return [{ cls: 'blue', text: `${st.base} ${op} = ${this.result(st)}` }];
        },
        getSteps(st) {
          const p = Math.abs(st.pow);
          const op = st.pow >= 0 ? `× ${Math.pow(10, p)}` : `÷ ${Math.pow(10, p)}`;
          const dir = st.pow >= 0 ? `shift digits LEFT (decimal shifts RIGHT) by ${p}` : `shift digits RIGHT (decimal shifts LEFT) by ${p}`;
          return [
            { title: '1. Count Power of 10 Zeros', formula: `${st.base} ${op}`, sub: `Multiplying by 10^${p} scales UP; dividing scales DOWN.`, result: `${p} place(s)` },
            { title: '2. Apply Decimal Place Shift', formula: `${st.base} ${op} = ${this.result(st)}`, sub: `Always ${dir} — never change digits, only place values!`, result: `= ${this.result(st)}` }
          ];
        },
        getObservation(st) {
          const dir = st.pow > 0 ? `${st.pow} places RIGHT (digits shift left)` : st.pow < 0 ? `${-st.pow} places LEFT (digits shift right)` : 'unchanged';
          return `Decimal point moves ${dir}: ${st.base} becomes ${this.result(st)}.`;
        },
        renderStage(st) {
          const op = st.pow >= 0 ? `× ${Math.pow(10, st.pow)}` : `÷ ${Math.pow(10, -st.pow)}`;
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue" style="text-align:center;">
                <strong class="ml-box-lbl">Place Shift Experiment</strong>
                <div style="font-family:var(--font-mono);font-size:1.35rem;font-weight:800;">${st.base} &nbsp; ${op} &nbsp;=&nbsp; ${this.result(st)}</div>
              </div>
              <div class="ml-box ml-box-orange">
                <strong class="ml-box-lbl">NCERT Real Context</strong>
                0.2422 extra days/year × 100 years = <strong>24.22 days</strong> (explaining Leap Year rules!); 5.5 km × 1000 = <strong>5,500 m</strong>.
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Base Decimal</div>
              <input class="ml-input" type="number" step="0.0001" min="0" max="9999" value="${st.base}" onchange="MathLabCore.act('base',this.value)">
              <div class="ml-btn-row" style="margin-top:6px;">
                ${[[-2, '÷100'], [-1, '÷10'], [0, '×1'], [1, '×10'], [2, '×100'], [3, '×1000']].map(([p, l]) => `
                  <button class="ml-btn ${st.pow === p ? 'active' : ''}" onclick="MathLabCore.act('pow',${p})">${l}</button>
                `).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pow') st.pow = Number(val);
          else {
            const n = Number(val);
            if (!Number.isFinite(n) || n < 0 || n > 100000) return 'Enter a non-negative decimal.';
            st.base = n;
          }
        }
      },

      {
        id: '7.12.3',
        num: '12.3',
        shortTitle: 'Decimal Division',
        title: '12.3 Dividing Decimals by Scaling & Non-Terminating Decimals',
        explore: 'Scale BOTH dividend and divisor by the same power of 10 (e.g. 4.68 ÷ 0.13 = 468 ÷ 13 = 36) so the divisor becomes a whole number, and inspect repeating quotients like 1 ÷ 7!',
        keyTerms: 'Scaling Dividend & Divisor Equally, Non-Terminating Repeating Decimal.',
        instruction: 'Select an NCERT division example or enter custom values (guarded strictly against ÷ 0).',
        initState() {
          return { a: 4.68, b: 0.13 };
        },
        scaleDiv(a, b) {
          if (b === 0) return { ok: false, err: 'Divisor cannot be 0!' };
          const decB = (String(b).split('.')[1] || '').length;
          const mult = Math.pow(10, decB);
          const sa = Number((a * mult).toFixed(4));
          const sb = Math.round(b * mult);
          const q = Number((a / b).toFixed(8));
          return { ok: true, mult, sa, sb, q, repeats: String(q).length >= 9 };
        },
        getReadout(st) {
          const r = this.scaleDiv(st.a, st.b);
          return [{ cls: r.ok ? 'blue' : 'rose', text: r.ok ? `${st.a} ÷ ${st.b} = ${r.q}` : r.err }];
        },
        getSteps(st) {
          const r = this.scaleDiv(st.a, st.b);
          if (!r.ok) return [{ title: '1. Divisor Check', formula: `${st.a} ÷ ${st.b}`, sub: r.err || 'Cannot divide by zero.', result: 'Invalid' }];
          const mul = 100;
          return [
            { title: '1. Eliminate Decimal From Divisor by Scaling Both ×100', formula: `(${st.a} × 100) ÷ (${st.b} × 100) = ${Math.round(st.a * mul)} ÷ ${Math.round(st.b * mul)}`, sub: 'Multiplying numerator & denominator by the same power of 10 preserves the quotient identically!', result: `${Math.round(st.a * mul)} ÷ ${Math.round(st.b * mul)}` },
            { title: '2. Compute Whole-Number Division', formula: `${st.a} ÷ ${st.b} = ${r.q}`, sub: `Check: ${r.q} × ${st.b} = ${st.a}.`, result: `= ${r.q}` }
          ];
        },
        getObservation(st) {
          const r = this.scaleDiv(st.a, st.b);
          if (!r.ok) return r.err;
          return `Multiplying both by ${r.mult} changes ${st.a} ÷ ${st.b} into ${r.sa} ÷ ${r.sb} = ${r.q}${r.repeats ? ' (non-terminating repeating pattern!)' : ''}.`;
        },
        renderStage(st) {
          const r = this.scaleDiv(st.a, st.b);
          if (!r.ok) return `<div class="ml-box" style="background:var(--ml-rose-soft);color:var(--ml-rose);">${r.err}</div>`;
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Step 1: Scale Divisor to Whole Number (× ${r.mult})</strong>
                <div style="font-family:var(--font-mono);font-size:1.05rem;">(${st.a} × ${r.mult}) ÷ (${st.b} × ${r.mult}) = <strong>${r.sa} ÷ ${r.sb}</strong></div>
              </div>
              <div class="ml-box ml-box-green">
                <strong class="ml-box-lbl">Step 2: Quotient</strong>
                <div style="font-family:var(--font-mono);font-size:1.15rem;font-weight:800;">= ${r.q}${r.repeats ? '...' : ''}</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <input class="ml-input" type="number" step="0.01" min="0" max="999" value="${st.a}" onchange="MathLabCore.act('a',this.value)">
              <input class="ml-input" type="number" step="0.01" min="0" max="999" value="${st.b}" onchange="MathLabCore.act('b',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[4.68,0.13])">NCERT: 4.68 ÷ 0.13</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[9.5,4])">Sugar Share: 9.5 ÷ 4</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[1,7])">Repeating: 1 ÷ 7 (0.142857...)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
          else {
            const n = Number(val);
            if (!Number.isFinite(n) || n < 0) return 'Enter a valid non-negative number.';
            if (name === 'b' && n === 0) return 'Divisor cannot be 0 (division by zero is undefined).';
            st[name] = n;
          }
        }
      },

      {
        id: '7.12.4',
        num: '12.4',
        shortTitle: 'Mult. & Shrink/Grow',
        title: '12.4 When Does Multiplying Shrink or Enlarge a Number?',
        explore: 'Challenge the whole-number myth! Observe how N × factor becomes SMALLER than N whenever 0 < factor < 1, equal at 1, and larger when factor > 1.',
        keyTerms: 'Scaling Multiplier, Contraction (< 1), Identity (= 1), Expansion (> 1).',
        instruction: 'Slide the decimal multiplier below 1.0, right at 1.0, and above 1.0 to watch the product bar shrink and grow.',
        initState() {
          return { base: 10, factor: 0.6 };
        },
        getReadout(st) {
          const prod = Number((st.base * st.factor).toFixed(2));
          return [{ cls: st.factor < 1 ? 'orange' : st.factor > 1 ? 'green' : 'blue', text: `${st.base} × ${st.factor.toFixed(2)} = ${prod}` }];
        },
        getObservation(st) {
          const prod = Number((st.base * st.factor).toFixed(2));
          if (st.factor < 1) return `Factor ${st.factor.toFixed(2)} < 1: Product (${prod}) is SMALLER than ${st.base}!`;
          if (st.factor > 1) return `Factor ${st.factor.toFixed(2)} > 1: Product (${prod}) is LARGER than ${st.base}!`;
          return `Factor = 1.00: Product equals ${st.base} (Multiplicative Identity)!`;
        },
        renderSVG(st) {
          const prod = Number((st.base * st.factor).toFixed(2));
          const maxW = 460;
          const wBase = (st.base / 25) * maxW;
          const wProd = (prod / 25) * maxW;
          return `
            <text x="70" y="120" font-size="13" font-weight="800" fill="var(--ml-blue)">Original N = ${st.base}</text>
            <rect x="70" y="132" width="${wBase}" height="34" rx="8" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />
            <text x="70" y="215" font-size="13" font-weight="800" fill="var(--ml-orange)">Product (${st.base} × ${st.factor.toFixed(2)}) = ${prod}</text>
            <rect x="70" y="227" width="${wProd}" height="34" rx="8" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Factor = ${st.factor.toFixed(2)}<input type="range" min="0.1" max="2.0" step="0.05" value="${st.factor}" oninput="MathLabCore.act('factor',this.value)"></label>
              <label style="font-size:0.75rem;">Original N = ${st.base}<input type="range" min="2" max="12" value="${st.base}" oninput="MathLabCore.act('base',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          st[name] = Number(val);
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-12', Ch7_12);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_12;
})(typeof window !== 'undefined' ? window : globalThis);
