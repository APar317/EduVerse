/**
 * Class 8 — Part I, Chapter 3: A Story of Numbers (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules — Early Additive Systems, Roman Subtraction, Base-20/Base-60 & Base-10 Place Value
 */
(function (global) {
  'use strict';

  function toRoman(num) {
    if (num < 1 || num > 3999) return 'Outside I–MMMCMXCIX';
    const map = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
    let out = '', n = num;
    for (const [v, s] of map) { while (n >= v) { out += s; n -= v; } }
    return out;
  }

  function toBaseDigits(n, base) {
    if (n === 0) return [0];
    const d = [];
    let x = Math.trunc(n);
    while (x > 0) { d.unshift(x % base); x = Math.floor(x / base); }
    return d;
  }

  const Ch8_3 = {
    num: 3, displayNum: 3, grade: 8, part: 1,
    title: 'A Story of Numbers',
    subtitle: 'Compare additive systems (Egyptian/Roman) with base-20, base-60 & Hindu-Arabic base-10 place value',
    icon: '🏛️',
    toRoman,
    toBaseDigits,
    modules: [
      {
        id: '8.3.1', num: '3.1', shortTitle: 'Roman & Additive',
        title: '3.1 Early Systems: Egyptian Grouping vs Roman Numerals',
        explore: 'Compare early additive tally systems (Egyptian hieroglyphs grouping 1, 10, 100) and Roman subtractive pairs (IV, IX, XL) where zero was missing!',
        keyTerms: 'Additive Grouping, Subtractive Rule (IX = 10 − 1), Absence of Place-Value Zero.',
        instruction: 'Adjust decimal number N (1 to 350) to inspect its Egyptian tally tokens and Roman numeral representation side by side.',
        initState() { return { n: 49 }; },
        egyptianBreakdown(n) {
          const h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), o = n % 10;
          return { h, t, o };
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Decimal: ${st.n}` },
            { cls: 'purple', text: `Roman: ${toRoman(st.n)}` }
          ];
        },
        getObservation(st) {
          const e = this.egyptianBreakdown(st.n);
          return `In an additive system, ${st.n} repeats ${e.h} coil(s) of 100, ${e.t} heel-bone(s) of 10, and ${e.o} stroke(s) of 1 — order doesn't change total, unlike Hindu-Arabic!`;
        },
        renderStage(st) {
          const e = this.egyptianBreakdown(st.n);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-orange">
                <strong class="ml-box-lbl">Egyptian Additive Grouping (Base-10 Non-Positional)</strong>
                <div>100s (Coiled Rope 𓍢): ${'𓍢 '.repeat(e.h) || 'None'} (${e.h})</div>
                <div>10s (Arch 𓎆): ${'∩ '.repeat(e.t) || 'None'} (${e.t})</div>
                <div>1s (Stroke |): ${'| '.repeat(e.o) || 'None'} (${e.o})</div>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Roman System</strong>
                <div style="font-family:var(--font-mono);font-size:1.25rem;font-weight:800;">${toRoman(st.n)}</div>
                <div style="font-size:0.78rem;margin-top:4px;">Notice 0 cannot even be written cleanly in Roman numerals!</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Number N = ${st.n}<input type="range" min="1" max="350" value="${st.n}" oninput="MathLabCore.act('n',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('n',49)">Test Subtractive 49 (XLIX)</button>
              <button class="ml-btn" onclick="MathLabCore.act('n',199)">Test 199 (CXCIX)</button>
            </div>
          `;
        },
        action(st, name, val) { st.n = Number(val); }
      },

      {
        id: '8.3.2', num: '3.2', shortTitle: 'Base Explorer (5, 10, 20, 60)',
        title: '3.2 The Idea of a Base: Base-2, Base-5, Base-20 (Mayan) & Base-60',
        explore: 'Discover why EVERY place-value system groups powers of a base b (b⁰, b¹, b², ...): Hindu-Arabic uses base 10, Maya used base 20, and Mesopotamia used base 60 (surviving today in 60 seconds / 60 minutes!).',
        keyTerms: 'Base (Radix), Place Weights (b², b¹, b⁰), Sexagesimal (Base 60).',
        instruction: 'Choose any base (2, 5, 10, 20, 60) and change decimal number N to decompose N into exact base-b place digits.',
        initState() { return { n: 125, base: 20 }; },
        getReadout(st) {
          const d = toBaseDigits(st.n, st.base);
          return [{ cls: 'blue', text: `${st.n} in Base-${st.base}: [${d.join(', ')}]` }];
        },
        getSteps(st) {
          const d = toBaseDigits(st.n, st.base);
          const terms = d.map((dig, idx) => `${dig}×${st.base}^${d.length - 1 - idx}`);
          return [
            { title: `1. Repeated Division By Base-${st.base}`, formula: `Remainders from right to left → [${d.join(', ')}]`, sub: `Group ${st.n} into powers of ${st.base} (1, ${st.base}, ${st.base * st.base}...).`, result: `[${d.join(', ')}]` },
            { title: '2. Expand Positional Value Check', formula: `${terms.join(' + ')} = ${st.n}`, sub: 'Each positional slot weighs base^position times its digit.', result: `Verified = ${st.n}` }
          ];
        },
        getObservation(st) {
          const d = toBaseDigits(st.n, st.base);
          const len = d.length;
          const terms = d.map((dig, i) => `${dig}×${st.base}^${len - 1 - i}`).join(' + ');
          return `${st.n} = ${terms}. Base-60 still survives in clocks (1 hr = 60 min) and angles (1° = 60′)!`;
        },
        renderStage(st) {
          const d = toBaseDigits(st.n, st.base);
          const len = d.length;
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-tile-row">
                ${d.map((dig, idx) => {
                  const pow = len - 1 - idx;
                  return `<div class="ml-tile blue" style="flex-direction:column;height:auto;padding:10px 14px;">
                    <span style="font-size:0.65rem;">${st.base}^${pow} (${Math.pow(st.base, pow)})</span>
                    <strong style="font-size:1.3rem;">${dig}</strong>
                  </div>`;
                }).join('')}
              </div>
              <div class="ml-box ml-box-green">Sum Check = ${d.map((dig, i) => dig * Math.pow(st.base, len - 1 - i)).join(' + ')} = <strong>${st.n}</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Base System</div>
              <div class="ml-btn-row">
                ${[2, 5, 10, 20, 60].map(b => `<button class="ml-btn ${st.base === b ? 'active' : ''}" onclick="MathLabCore.act('base',${b})">Base ${b}</button>`).join('')}
              </div>
              <label style="font-size:0.75rem;margin-top:6px;">Decimal N = ${st.n}<input type="range" min="0" max="500" value="${st.n}" oninput="MathLabCore.act('n',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.3.3', num: '3.3', shortTitle: 'Base-60 Time',
        title: '3.3 Babylonian Base-60 & Modern Hours / Minutes / Seconds',
        explore: 'Convert total seconds or minutes cleanly using Base-60 sexagesimal places (3600s, 60s, 1s).',
        keyTerms: 'Sexagesimal (Base-60), Carry at 60.',
        instruction: 'Adjust total seconds S to watch Base-60 carry cleanly into Hours : Minutes : Seconds.',
        initState() { return { sec: 4325 }; },
        getReadout(st) {
          const d = toBaseDigits(st.sec, 60);
          return [{ cls: 'purple', text: `${st.sec} s = ${d.join(' : ')} (Base-60)` }];
        },
        getSteps(st) {
          const h = Math.floor(st.sec / 3600);
          const m = Math.floor((st.sec % 3600) / 60);
          const s = st.sec % 60;
          return [
            { title: '1. Extract Hours (× 3600) & Remainder Seconds', formula: `${st.sec} ÷ 3600 = ${h} hr, rem ${st.sec % 3600} s`, sub: '60² = 3600 seconds fill one complete hour slot.', result: `${h} hr` },
            { title: '2. Extract Minutes (× 60) & Seconds', formula: `${st.sec % 3600} ÷ 60 = ${m} min, rem ${s} s  ⇒  ${h}×3600 + ${m}×60 + ${s}`, sub: 'Babylonian Sexagesimal Base-60 still powers modern clocks and degrees!', result: `${h}:${m}:${s}` }
          ];
        },
        getObservation(st) {
          const h = Math.floor(st.sec / 3600), m = Math.floor((st.sec % 3600) / 60), s = st.sec % 60;
          return `${st.sec} = ${h}×3600 + ${m}×60 + ${s} — identical to Mesopotamian Base-60 notation!`;
        },
        renderStage(st) {
          const h = Math.floor(st.sec / 3600), m = Math.floor((st.sec % 3600) / 60), s = st.sec % 60;
          return `<div class="ml-box ml-box-purple" style="text-align:center;font-size:1.3rem;font-weight:800;">${h} Hours : ${m} Minutes : ${s} Seconds</div>`;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Seconds = ${st.sec}<input type="range" min="0" max="10800" step="25" value="${st.sec}" oninput="MathLabCore.act('sec',this.value)"></label></div>`;
        },
        action(st, name, val) { st.sec = Number(val); }
      },

      {
        id: '8.3.4', num: '3.4', shortTitle: 'Why Zero Won (Base 10)',
        title: '3.4 Hindu-Arabic Base-10 & The Power of Zero as Placeholder',
        explore: 'Compare 205 vs 25 vs 2005 with and without a zero digit placeholder—discover why positional notation + 0 revolutionised arithmetic!',
        keyTerms: 'Placeholder Zero (Śūnya), Positional Multipliers, Unambiguous Reading.',
        instruction: 'Toggle digits and zero placeholders to compare Hindu-Arabic precision against zero-less ambiguity.',
        initState() { return { d3: 2, d2: 0, d1: 5 }; },
        getReadout(st) {
          return [{ cls: 'green', text: `Value: ${st.d3}${st.d2}${st.d1} = ${st.d3 * 100 + st.d2 * 10 + st.d1}` }];
        },
        getObservation(st) {
          return `Without 0 marking empty Tens in ${st.d3}${st.d2}${st.d1}, ${st.d3}0${st.d1} could collapse into ${st.d3}${st.d1}! Śūnya (0) makes every position unambiguous.`;
        },
        renderStage(st) {
          return `
            <div class="ml-box ml-box-blue" style="text-align:center;">
              <strong class="ml-box-lbl">Hindu-Arabic Positional Power</strong>
              <div style="font-family:var(--font-mono);font-size:1.3rem;font-weight:800;">
                ${st.d3}×100 + ${st.d2}×10 + ${st.d1}×1 = ${st.d3 * 100 + st.d2 * 10 + st.d1}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Hundreds = ${st.d3}<input type="range" min="1" max="9" value="${st.d3}" oninput="MathLabCore.act('d3',this.value)"></label>
              <label style="font-size:0.75rem;">Tens (Test 0!) = ${st.d2}<input type="range" min="0" max="9" value="${st.d2}" oninput="MathLabCore.act('d2',this.value)"></label>
              <label style="font-size:0.75rem;">Ones = ${st.d1}<input type="range" min="0" max="9" value="${st.d1}" oninput="MathLabCore.act('d1',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-3', Ch8_3);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_3;
})(typeof window !== 'undefined' ? window : globalThis);
