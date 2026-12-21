/**
 * Class 8 — Part I, Chapter 2: Power Play (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules — Exponential Growth / Paper Folding, Laws of Exponents, Negative Exponents & Powers of 10
 */
(function (global) {
  'use strict';

  const Ch8_2 = {
    num: 2, displayNum: 2, grade: 8, part: 1,
    title: 'Power Play',
    subtitle: 'Compare linear vs exponential doubling, apply laws of exponents, explore negative powers & powers of 10',
    icon: '⚡',
    modules: [
      {
        id: '8.2.1', num: '2.1', shortTitle: 'Paper Folding Growth',
        title: '2.1 Exponential Doubling vs Linear Growth (Paper Folding)',
        explore: 'Fold a 0.002 cm sheet in half n times: each fold DOUBLES layers (2ⁿ), skyrocketing past linear addition (+2n) to 65.5 cm by fold 15!',
        keyTerms: 'Base (2), Exponent (n), Exponential Growth (2ⁿ), Linear Growth.',
        instruction: 'Increase fold count n (0 to 15) to compare 2ⁿ layers and folded thickness against linear growth.',
        initState() { return { n: 8 }; },
        getReadout(st) {
          const layers = Math.pow(2, st.n);
          const thick = (0.002 * layers).toFixed(3);
          return [
            { cls: 'blue', text: `2^${st.n} = ${layers.toLocaleString()} layers` },
            { cls: 'purple', text: `Thickness = ${thick} cm` }
          ];
        },
        getObservation(st) {
          const layers = Math.pow(2, st.n);
          return `Fold ${st.n}: exponential doubling gives ${layers} layers (${(0.002 * layers).toFixed(3)} cm thick), whereas linear growth (+2 per step) would only be ${1 + 2 * st.n}!`;
        },
        renderSVG(st) {
          let out = '';
          const maxN = Math.max(4, st.n);
          const x0 = 60, yBase = 330, maxH = 240;
          const topExp = Math.pow(2, st.n);
          for (let i = 0; i <= st.n; i++) {
            const x = x0 + (i / Math.max(1, st.n)) * 520;
            const hExp = (Math.pow(2, i) / Math.max(1, topExp)) * maxH;
            const hLin = ((1 + 2 * i) / Math.max(1, topExp)) * maxH;
            out += `<circle cx="${x}" cy="${yBase - hLin}" r="4.5" fill="var(--ml-blue)" />
                    <circle cx="${x}" cy="${yBase - hExp}" r="5.5" fill="var(--ml-orange)" />`;
          }
          out += `<text x="75" y="65" font-size="13" font-weight="800" fill="var(--ml-orange)">● Exponential (2ⁿ = ${topExp})</text>
                  <text x="75" y="88" font-size="13" font-weight="800" fill="var(--ml-blue)">● Linear (1 + 2n = ${1 + 2 * st.n})</text>`;
          return out;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Folds n = ${st.n}<input type="range" min="1" max="15" value="${st.n}" oninput="MathLabCore.act('n',this.value)"></label></div>`;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.2.2', num: '2.2', shortTitle: 'Laws of Exponents',
        title: '2.2 Laws of Exponents: Multiplying, Dividing & Power of a Power',
        explore: 'Observe WHY multiplying matching bases ADDS exponents (aᵐ × aⁿ = aᵐ⁺ⁿ) and dividing SUBTRACTS exponents (aᵐ ÷ aⁿ = aᵐ⁻ⁿ)!',
        keyTerms: 'Product Law (aᵐ⁺ⁿ), Quotient Law (aᵐ⁻ⁿ), Power-of-Power (aᵐˣⁿ).',
        instruction: 'Select a law and vary exponents m and n (including negative exponents) to see expanded factors cancel or combine.',
        initState() { return { law: 'mul', base: 2, m: 3, n: 2 }; },
        resultExp(st) {
          return st.law === 'mul' ? st.m + st.n : st.law === 'div' ? st.m - st.n : st.m * st.n;
        },
        getReadout(st) {
          const e = this.resultExp(st);
          const sym = st.law === 'mul' ? '×' : st.law === 'div' ? '÷' : '';
          const lhs = st.law === 'pow' ? `(${st.base}^${st.m})^${st.n}` : `${st.base}^${st.m} ${sym} ${st.base}^${st.n}`;
          return [
            { cls: 'blue', text: `${lhs} = ${st.base}^${e}` },
            { cls: 'green', text: `Numeric Value = ${Math.pow(st.base, e)}` }
          ];
        },
        getSteps(st) {
          const e = st.law === 'mul' ? st.m + st.n : st.law === 'div' ? st.m - st.n : st.m * st.n;
          const rule = st.law === 'mul' ? `a^m × a^n = a^(m+n) → ${st.base}^(${st.m}+${st.n}) = ${st.base}^${e}` : st.law === 'div' ? `a^m ÷ a^n = a^(m−n) → ${st.base}^(${st.m}−${st.n}) = ${st.base}^${e}` : `(a^m)^n = a^(m×n) → ${st.base}^(${st.m}×${st.n}) = ${st.base}^${e}`;
          return [
            { title: '1. Match Common Base & Select Exponent Law', formula: rule, sub: 'Combine exponents directly whenever the base remains identical.', result: `${st.base}^${e}` },
            { title: '2. Evaluate Power Numerically', formula: `${st.base}^${e} = ${Math.pow(st.base, e)}`, sub: 'Check with expanded factor counts to verify why exponents add/subtract/multiply.', result: `= ${Math.pow(st.base, e)}` }
          ];
        },
        getObservation(st) {
          const e = this.resultExp(st);
          if (st.law === 'mul') return `${st.m} factors × ${st.n} factors gives ${st.m} + ${st.n} = ${e} factors of ${st.base}!`;
          if (st.law === 'div') return `Subtracting exponents: ${st.m} − (${st.n}) = ${e}. Notice when m = n, a⁰ = 1!`;
          return `Taking (${st.base}^${st.m}) repeated ${st.n} times gives ${st.m} × ${st.n} = ${e} factors!`;
        },
        renderStage(st) {
          const e = this.resultExp(st);
          return `
            <div class="ml-box ml-box-purple" style="text-align:center;">
              <strong class="ml-box-lbl">Symbolic &amp; Numeric Verification</strong>
              <div style="font-family:var(--font-mono);font-size:1.25rem;font-weight:800;">
                ${st.law === 'pow' ? `(${st.base}^${st.m})^${st.n}` : `${st.base}^${st.m} ${st.law === 'mul' ? '×' : '÷'} ${st.base}^${st.n}`} = ${st.base}^(${e}) = ${Math.pow(st.base, e)}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.law === 'mul' ? 'active' : ''}" onclick="MathLabCore.act('law','mul')">aᵐ × aⁿ = aᵐ⁺ⁿ</button>
              <button class="ml-btn ${st.law === 'div' ? 'active' : ''}" onclick="MathLabCore.act('law','div')">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</button>
              <button class="ml-btn ${st.law === 'pow' ? 'active' : ''}" onclick="MathLabCore.act('law','pow')">(aᵐ)ⁿ = aᵐⁿ</button>
              <label style="font-size:0.75rem;">m = ${st.m}<input type="range" min="-3" max="5" value="${st.m}" oninput="MathLabCore.act('m',this.value)"></label>
              <label style="font-size:0.75rem;">n = ${st.n}<input type="range" min="-3" max="5" value="${st.n}" oninput="MathLabCore.act('n',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'law') st.law = val;
          else st[name] = Number(val);
        }
      },

      {
        id: '8.2.3', num: '2.3', shortTitle: 'Negative Exponents',
        title: '2.3 The Other Side of Powers: Negative Exponents (a⁻ⁿ = 1/aⁿ)',
        explore: 'Step down exponents from +3 to −4: every step down DIVIDES by the base b! Passing 0 makes b⁰ = 1 and b⁻ⁿ = 1 / bⁿ!',
        keyTerms: 'Zero Exponent (a⁰ = 1), Reciprocal Power (a⁻ⁿ = 1/aⁿ).',
        instruction: 'Choose base b (2, 3, or 10) and step down exponent k from +3 down through 0 to −4!',
        initState() { return { b: 2, k: -2 }; },
        getReadout(st) {
          const val = st.k >= 0 ? String(Math.pow(st.b, st.k)) : `1/${Math.pow(st.b, -st.k)} = ${Math.pow(st.b, st.k)}`;
          return [{ cls: 'blue', text: `${st.b}^(${st.k}) = ${val}` }];
        },
        getSteps(st) {
          const pos = Math.pow(st.b, Math.abs(st.k));
          const dec = Math.pow(st.b, st.k);
          return [
            { title: '1. Apply Negative / Zero Exponent Definition', formula: st.k > 0 ? `${st.b}^${st.k} = ${pos}` : st.k === 0 ? `${st.b}⁰ = 1 (Zero Power Law)` : `${st.b}^(${st.k}) = 1 / ${st.b}^${-st.k} = 1 / ${pos}`, sub: 'Every step −1 in the exponent divides the previous power by base ' + st.b + ' (never flips sign to negative!).', result: st.k < 0 ? `1/${pos}` : `${dec}` },
            { title: '2. Convert Reciprocal to Value', formula: `${st.b}^(${st.k}) = ${dec}`, sub: `Notice powers with positive base always stay > 0 even for negative exponents.`, result: `${dec}` }
          ];
        },
        getObservation(st) {
          return `Every step down in exponent divides by ${st.b}: ${st.b}¹=${st.b}, ${st.b}⁰=1, ${st.b}⁻¹=1/${st.b}, ${st.b}⁻²=1/${st.b * st.b}. Negative exponent means reciprocal — NOT negative sign!`;
        },
        renderStage(st) {
          const rows = [3, 2, 1, 0, -1, -2, -3, -4].map(e => `
            <tr style="${e === st.k ? 'background:var(--ml-blue-soft);font-weight:800;' : ''}">
              <td class="num">${st.b}^(${e})</td>
              <td class="num">${e >= 0 ? Math.pow(st.b, e) : `1 / ${Math.pow(st.b, -e)}`}</td>
              <td class="num">${Math.pow(st.b, e)}</td>
            </tr>
          `).join('');
          return `<table class="ml-data-table"><thead><tr><th>Power</th><th>Exact Reciprocal Form</th><th>Decimal Value</th></tr></thead><tbody>${rows}</tbody></table>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                ${[2, 3, 5, 10].map(b => `<button class="ml-btn ${st.b === b ? 'active' : ''}" onclick="MathLabCore.act('b',${b})">Base ${b}</button>`).join('')}
              </div>
              <label style="font-size:0.75rem;margin-top:6px;">Highlight k = ${st.k}<input type="range" min="-4" max="3" value="${st.k}" oninput="MathLabCore.act('k',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.2.4', num: '2.4', shortTitle: 'Scientific Form',
        title: '2.4 Standard (Scientific) Form: Very Large & Microscopic Sizes',
        explore: 'Write huge distances (Earth–Sun 1.5 × 10⁸ km) and tiny thickness (paper 2 × 10⁻³ cm) as k × 10ⁿ where 1 ≤ k < 10.',
        keyTerms: 'Standard Form (k × 10ⁿ), Order of Magnitude.',
        instruction: 'Adjust mantissa k (1.0–9.9) and exponent n (−5 to +9) to toggle between Scientific Form and Full Decimal/Integer Form.',
        initState() { return { k: 2.0, n: -3 }; },
        getReadout(st) {
          const val = st.k * Math.pow(10, st.n);
          return [{ cls: 'purple', text: `${st.k} × 10^(${st.n}) = ${st.n < 0 ? val.toFixed(-st.n + 1) : val.toLocaleString('en-IN')}` }];
        },
        getObservation(st) {
          return st.n >= 0
            ? `Positive exponent +${st.n} scales ${st.k} upward by 10^${st.n}!`
            : `Negative exponent ${st.n} shrinks ${st.k} by 10^${-st.n} (microscopic scale)!`;
        },
        renderStage(st) {
          const val = st.k * Math.pow(10, st.n);
          return `
            <div class="ml-box ml-box-blue" style="text-align:center;">
              <strong class="ml-box-lbl">Scientific Notation ↔ Usual Form</strong>
              <div style="font-family:var(--font-mono);font-size:1.3rem;font-weight:800;">
                ${st.k} × 10^(${st.n}) &nbsp;=&nbsp; ${st.n < 0 ? val.toFixed(Math.max(1, -st.n + 1)).replace(/0+$/, '').replace(/\.$/, '') : val.toLocaleString('en-IN')}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">k (1 ≤ k &lt; 10) = ${st.k}<input type="range" min="1" max="9.5" step="0.5" value="${st.k}" oninput="MathLabCore.act('k',this.value)"></label>
              <label style="font-size:0.75rem;">Exponent n = ${st.n}<input type="range" min="-5" max="8" value="${st.n}" oninput="MathLabCore.act('n',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-2', Ch8_2);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_2;
})(typeof window !== 'undefined' ? window : globalThis);
