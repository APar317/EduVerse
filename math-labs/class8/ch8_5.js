/**
 * Class 8 — Part I, Chapter 5: Number Play (NCERT Ganita Prakash)
 * Grade 8 Distinct Modules — Sums of Consecutive Numbers, Divisibility (3, 9, 11), Digital Roots & Digits in Disguise (31z5)
 */
(function (global) {
  'use strict';

  function digitalRoot(n) {
    let x = Math.abs(Math.trunc(n));
    while (x >= 10) {
      x = String(x).split('').reduce((s, d) => s + Number(d), 0);
    }
    return x;
  }

  function divCheck(n, d) {
    const s = String(Math.abs(Math.trunc(n)));
    const digs = s.split('').map(Number);
    if (d === 9 || d === 3) {
      const sum = digs.reduce((a, b) => a + b, 0);
      return { ok: sum % d === 0, reason: `Digit sum = ${sum} → ${sum} mod ${d} = ${sum % d}` };
    }
    if (d === 11) {
      let alt = 0;
      digs.forEach((v, i) => { alt += (i % 2 === 0 ? v : -v); });
      return { ok: Math.abs(alt) % 11 === 0, reason: `Alternating sum = ${alt} → mod 11 = ${Math.abs(alt) % 11}` };
    }
    return { ok: n % d === 0, reason: `${n} mod ${d} = ${n % d}` };
  }

  const Ch8_5 = {
    num: 5, displayNum: 5, grade: 8, part: 1,
    title: 'Number Play',
    subtitle: 'Investigate consecutive integer sums, rapid divisibility by 3, 9 & 11, digital roots & 31z5 puzzles',
    icon: '🔢',
    digitalRoot,
    divCheck,
    modules: [
      {
        id: '8.5.1', num: '5.1', shortTitle: 'Consecutive Sums',
        title: '5.1 Sums of Consecutive Numbers & Multiples',
        explore: 'Inspect Anshu’s discovery: 3 consecutive numbers sum to 3·middle (always multiple of 3), while 4 consecutive numbers leave remainder 2 mod 4 (NEVER a multiple of 4!).',
        keyTerms: 'Consecutive Sum Formula, Algebraic Form a + (a+1) + ..., Parity/Divisibility.',
        instruction: 'Adjust starting integer a and count k (3, 4, or 5 terms) to observe algebraic sums and divisibility.',
        initState() { return { a: 7, k: 4 }; },
        getReadout(st) {
          const arr = Array.from({ length: st.k }, (_, i) => st.a + i);
          const sum = arr.reduce((x, y) => x + y, 0);
          return [
            { cls: 'blue', text: `${arr.join(' + ')} = ${sum}` },
            { cls: sum % st.k === 0 ? 'green' : 'orange', text: `${sum} ÷ ${st.k} rem = ${sum % st.k}` }
          ];
        },
        getSteps(st) {
          const arr = Array.from({ length: st.k }, (_, i) => st.a + i);
          const sum = arr.reduce((x, y) => x + y, 0);
          return [
            { title: `1. Represent k=${st.k} Consecutive Integers Algebraically`, formula: `a + (a+1) + ... + (a+${st.k - 1}) = ${st.k}a + ${(st.k * (st.k - 1)) / 2}`, sub: `Current values: ${arr.join(' + ')} = ${sum}.`, result: `Sum = ${sum}` },
            { title: `2. Divide Sum by ${st.k}`, formula: `${sum} = ${st.k} × ${Math.floor(sum / st.k)} + ${sum % st.k}`, sub: st.k % 2 === 1 ? `Odd count (${st.k}): ALWAYS evenly divisible by ${st.k} (Rem = 0)!` : `Even count (${st.k}): middle pairs always leave half-remainder ${st.k / 2}.`, result: `Rem = ${sum % st.k}` }
          ];
        },
        getObservation(st) {
          const arr = Array.from({ length: st.k }, (_, i) => st.a + i);
          const sum = arr.reduce((x, y) => x + y, 0);
          if (st.k % 2 === 1) return `Odd count (${st.k}): ${st.k}a + ${st.k * (st.k - 1) / 2} = ${sum} — ALWAYS divisible by ${st.k}!`;
          return `Even count (${st.k}): ${st.k}a + ${st.k * (st.k - 1) / 2} = ${sum} — ALWAYS leaves remainder ${st.k / 2} when divided by ${st.k} (e.g. 7+8+9+10 = 34)!`;
        },
        renderStage(st) {
          const arr = Array.from({ length: st.k }, (_, i) => st.a + i);
          const sum = arr.reduce((x, y) => x + y, 0);
          return `
            <div class="ml-box ml-box-blue" style="text-align:center;">
              <strong class="ml-box-lbl">General Algebraic Sum for k = ${st.k}</strong>
              <div class="ml-tile-row" style="justify-content:center;margin:8px 0;">
                ${arr.map(v => `<span class="ml-tile purple">${v}</span>`).join('')}
              </div>
              <div>Sum = <strong>${sum}</strong> &nbsp;|&nbsp; Remainder mod ${st.k} = <strong>${sum % st.k}</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                ${[3, 4, 5].map(k => `<button class="ml-btn ${st.k === k ? 'active' : ''}" onclick="MathLabCore.act('k',${k})">${k} Terms</button>`).join('')}
              </div>
              <label style="font-size:0.75rem;margin-top:6px;">Start Number a = ${st.a}<input type="range" min="1" max="20" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.5.2', num: '5.2', shortTitle: 'Divisibility (3, 9, 11)',
        title: '5.2 Checking Divisibility Quickly (3, 9 & 11)',
        explore: 'Because 10 ≡ 1 (mod 9) and 10 ≡ −1 (mod 11), powers of 10 turn divisibility checks by 3, 9, and 11 into instant digit sums and alternating sums!',
        keyTerms: 'Digit Sum (Mod 9 / 3), Alternating Digit Sum (Mod 11).',
        instruction: 'Enter any integer and choose divisor 3, 9, or 11 to inspect the expanded place-value proof.',
        initState() { return { n: 2745, d: 9 }; },
        getReadout(st) {
          const chk = divCheck(st.n, st.d);
          return [{ cls: chk.ok ? 'green' : 'rose', text: `${st.n} ${chk.ok ? 'IS' : 'NOT'} divisible by ${st.d}` }];
        },
        getSteps(st) {
          const digs = String(st.n).split('').map(Number);
          const dSum = digs.reduce((a, b) => a + b, 0);
          const ok = st.n % st.d === 0;
          return [
            { title: `1. Apply Divisibility Criterion for ${st.d}`, formula: (st.d === 3 || st.d === 9) ? `Digit Sum: ${digs.join('+')} = ${dSum}` : (st.d === 11 ? `Alt Sum |Odd − Even|` : `Last Digits Test on ${st.n}`), sub: 'Number-base expansion splits multiples of 10 cleanly, leaving easy tail/sum checks.', result: ok ? 'Passes ✓' : 'Fails ✗' },
            { title: '2. Confirm Remainder', formula: `${st.n} = ${st.d} × ${Math.floor(st.n / st.d)} + ${st.n % st.d}`, sub: 'Zero remainder confirms exact divisibility.', result: `Rem = ${st.n % st.d}` }
          ];
        },
        getObservation(st) { return divCheck(st.n, st.d).reason + ` (verified: ${st.n} % ${st.d} = ${st.n % st.d}).`; },
        renderStage(st) {
          const chk = divCheck(st.n, st.d);
          return `<div class="ml-box ${chk.ok ? 'ml-box-green' : 'ml-box-orange'}"><strong class="ml-box-lbl">Rule Proof</strong>${chk.reason}</div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <input class="ml-input" type="number" min="10" max="99999999" value="${st.n}" onchange="MathLabCore.act('n',this.value)">
              <div class="ml-btn-row">
                ${[3, 9, 11].map(d => `<button class="ml-btn ${st.d === d ? 'active' : ''}" onclick="MathLabCore.act('d',${d})">Div by ${d}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'd') st.d = Number(val);
          else {
            const p = H.parseIntSafe(val, 10, 99999999, st.n);
            if (!p.ok) return p.msg;
            st.n = p.val;
          }
        }
      },

      {
        id: '8.5.3', num: '5.3', shortTitle: 'Digital Roots',
        title: '5.3 Digital Roots & "+10 Shift" Exploration',
        explore: 'Repeatedly sum digits down to a single digit 1–9 (Digital Root). Test NCERT’s question: what happens to the digital root if you add 10 to any number?',
        keyTerms: 'Digital Root, Iterative Digit Sum, Modulo-9 Cycle.',
        instruction: 'Enter any integer N to see N and N + 10 reduce to their single-digit Digital Roots step by step.',
        initState() { return { n: 8492 }; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `DR(${st.n}) = ${digitalRoot(st.n)}` },
            { cls: 'purple', text: `DR(${st.n + 10}) = ${digitalRoot(st.n + 10)}` }
          ];
        },
        getObservation(st) {
          const r1 = digitalRoot(st.n), r2 = digitalRoot(st.n + 10);
          return `Adding 10 adds 1 to the digit sum (+1 mod 9)! So DR(${st.n}) = ${r1} shifts +1 to DR(${st.n + 10}) = ${r2}!`;
        },
        renderStage(st) {
          const steps = [];
          let cur = st.n;
          while (cur >= 10) {
            const sum = String(cur).split('').reduce((a, b) => a + Number(b), 0);
            steps.push(`${String(cur).split('').join(' + ')} = ${sum}`);
            cur = sum;
          }
          return `<div class="ml-box ml-box-purple"><strong class="ml-box-lbl">Reduction Chain</strong>${steps.join('  →  ') || st.n} (Digital Root = <strong>${cur}</strong>)</div>`;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><input class="ml-input" type="number" min="1" max="99999999" value="${st.n}" onchange="MathLabCore.act('n',this.value)"></div>`;
        },
        action(st, name, val, core, H) {
          const p = H.parseIntSafe(val, 1, 99999999, st.n);
          if (!p.ok) return p.msg;
          st.n = p.val;
        }
      },

      {
        id: '8.5.4', num: '5.4', shortTitle: 'Multiple Solutions (31z5)',
        title: '5.4 Digits in Disguise: Missing Digit z in 31z5 ÷ 9',
        explore: 'Explore NCERT’s puzzle: if 31z5 is a multiple of 9, why are there TWO valid digits for z (0 and 9)?!',
        keyTerms: 'Modular Constraint, Multiple Solutions for Missing Digit.',
        instruction: 'Slide missing digit z from 0 to 9 and observe the digit sum 3 + 1 + z + 5 hitting multiples of 9 twice!',
        initState() { return { z: 9 }; },
        getReadout(st) {
          const num = 3105 + st.z * 10;
          const sum = 9 + st.z;
          return [{ cls: sum % 9 === 0 ? 'green' : 'orange', text: `31${st.z}5 → Sum = ${sum} (${sum % 9 === 0 ? 'Multiple of 9 ✓' : 'Not ÷ 9'})` }];
        },
        getObservation(st) {
          return `3 + 1 + z + 5 = 9 + z. Both z = 0 (sum = 9) AND z = 9 (sum = 18) are multiples of 9! Try testing both 3105 and 3195!`;
        },
        renderStage(st) {
          const num = 3105 + st.z * 10;
          return `<div class="ml-box ${num % 9 === 0 ? 'ml-box-green' : 'ml-box-blue'}" style="text-align:center;font-size:1.25rem;font-weight:800;">${num} ÷ 9 = ${(num / 9).toFixed(2).replace(/\.00$/, '')}</div>`;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Digit z = ${st.z}<input type="range" min="0" max="9" value="${st.z}" oninput="MathLabCore.act('z',this.value)"></label></div>`;
        },
        action(st, name, val) { st.z = Number(val); }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-5', Ch8_5);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_5;
})(typeof window !== 'undefined' ? window : globalThis);
