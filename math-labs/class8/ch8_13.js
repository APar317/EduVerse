/**
 * Class 8 — Part II, Chapter 6 (8-13): Algebra Play (NCERT Ganita Prakash)
 * 4 Interactive Algebraic Reasoning Labs — Number Pyramids, Mukta's Reversed 2-Digit Trick (÷9 & ÷11), Largest Product AB × C & Algebraic Divisibility Proofs
 */
(function (global) {
  'use strict';

  function evalPyramid(bottom4) {
    const r3 = [bottom4[0] + bottom4[1], bottom4[1] + bottom4[2], bottom4[2] + bottom4[3]];
    const r2 = [r3[0] + r3[1], r3[1] + r3[2]];
    const top = r2[0] + r2[1];
    // Algebraic expansion from bottom [a, b, c, d]: top = a + 3b + 3c + d
    return { r4: bottom4, r3, r2, top };
  }

  function muktaTrick(a, b) {
    const ab = 10 * a + b;
    const ba = 10 * b + a;
    const diff = Math.abs(ab - ba);
    const sum = ab + ba;
    return { ab, ba, diff, quotient9: diff / 9, sum, quotient11: sum / 11 };
  }

  function evalProduct3(d1, d2, d3, permIdx) {
    const perms = [
      [d1, d2, d3], [d1, d3, d2],
      [d2, d1, d3], [d2, d3, d1],
      [d3, d1, d2], [d3, d2, d1]
    ];
    const all = perms.map(([t, u, m]) => ({ t, u, m, label: `${t}${u} × ${m}`, value: (10 * t + u) * m }));
    const best = all.reduce((acc, cur) => (cur.value > acc.value ? cur : acc), all[0]);
    return { chosen: all[permIdx % all.length], all, best };
  }

  const Ch8_13 = {
    num: 13, displayNum: 6, grade: 8, part: 2,
    title: 'Algebra Play',
    subtitle: 'Solve additive Number Pyramids via a + 3b + 3c + d, prove Mukta’s ÷9 trick, maximize AB × C & decode divisibility algebraically',
    icon: '🎲',
    evalPyramid,
    muktaTrick,
    evalProduct3,
    modules: [
      {
        id: '8.13.1', num: '6.1', shortTitle: 'Number Pyramids',
        title: '6.1 Additive Number Pyramids & Algebraic Coefficients (a + 3b + 3c + d)',
        explore: 'In an additive pyramid, every cell equals the sum of the two cells directly below it. Expanding algebraically from bottom row [a, b, c, d], notice middle weights get counted multiple times: Top = a + 3b + 3c + d!',
        keyTerms: 'Number Pyramid, Linear Combination, Middle-Cell Weighting (×3).',
        instruction: 'Adjust bottom-row tiles [a, b, c, d] and watch upper layers update automatically — compare how changing b or c shifts the Top 3× faster than changing a or d!',
        supportsUndo: true,
        initState() { return { bottom: [2, 5, 3, 4], showAlgebra: true }; },
        getReadout(st) {
          const p = evalPyramid(st.bottom);
          return [
            { cls: 'cyan', text: `Bottom: [${st.bottom.join(', ')}]` },
            { cls: 'purple', text: `Top = ${p.top}` }
          ];
        },
        getObservation(st) {
          const [a, b, c, d] = st.bottom;
          const p = evalPyramid(st.bottom);
          return `Top = 1(${a}) + 3(${b}) + 3(${c}) + 1(${d}) = ${a} + ${3 * b} + ${3 * c} + ${d} = ${p.top}! Notice b and c have coefficient 3 because paths pass through them three times.`;
        },
        renderSVG(st) {
          const p = evalPyramid(st.bottom);
          const rows = [
            [{ val: p.top, alg: 'a + 3b + 3c + d' }],
            [{ val: p.r2[0], alg: 'a + 2b + c' }, { val: p.r2[1], alg: 'b + 2c + d' }],
            [{ val: p.r3[0], alg: 'a + b' }, { val: p.r3[1], alg: 'b + c' }, { val: p.r3[2], alg: 'c + d' }],
            [{ val: st.bottom[0], alg: 'a' }, { val: st.bottom[1], alg: 'b' }, { val: st.bottom[2], alg: 'c' }, { val: st.bottom[3], alg: 'd' }]
          ];
          const cw = 112, ch = 56, gap = 12;
          let out = '';
          rows.forEach((row, rIdx) => {
            const totalW = row.length * cw + (row.length - 1) * gap;
            const startX = 340 - totalW / 2;
            const y = 42 + rIdx * 82;
            row.forEach((cell, cIdx) => {
              const x = startX + cIdx * (cw + gap);
              const isTop = rIdx === 0;
              const isBot = rIdx === 3;
              const fill = isTop ? 'rgba(167,139,250,0.22)' : isBot ? 'rgba(56,189,248,0.18)' : 'rgba(255,255,255,0.05)';
              const stroke = isTop ? 'var(--ml-purple)' : isBot ? 'var(--ml-cyan)' : 'var(--ml-muted)';
              out += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2" />`;
              out += `<text x="${x + cw / 2}" y="${y + (st.showAlgebra ? 25 : 34)}" text-anchor="middle" fill="var(--ml-text)" font-size="18" font-weight="800">${cell.val}</text>`;
              if (st.showAlgebra) {
                out += `<text x="${x + cw / 2}" y="${y + 44}" text-anchor="middle" fill="var(--ml-orange)" font-size="10.5" font-weight="700">${cell.alg}</text>`;
              }
            });
          });
          return out;
        },
        renderControls(st) {
          const names = ['a', 'b', 'c', 'd'];
          return `${st.bottom.map((v, i) => `
            <div class="ml-ctrl-group">
              <label style="font-size:0.74rem;">Bottom ${names[i]} = ${v}
                <input type="range" min="-5" max="15" value="${v}" oninput="MathLabCore.act('bot', '${i}:' + this.value)">
              </label>
            </div>`).join('')}
            <div class="ml-ctrl-group">
              <label style="display:flex;align-items:center;gap:8px;font-size:0.78rem;cursor:pointer;">
                <input type="checkbox" ${st.showAlgebra ? 'checked' : ''} onchange="MathLabCore.act('alg', this.checked)"> Show Algebraic Expressions
              </label>
            </div>`;
        },
        action(st, name, val) {
          if (name === 'bot') {
            const [idx, v] = String(val).split(':').map(Number);
            st.bottom[idx] = v;
          } else if (name === 'alg') {
            st.showAlgebra = Boolean(val);
          }
        }
      },

      {
        id: '8.13.2', num: '6.2', shortTitle: 'Mukta’s Reversed Trick',
        title: '6.2 Reversing Two-Digit Numbers: Why (10a + b) − (10b + a) = 9(a − b)',
        explore: 'Write any two-digit number ab as 10a + b and its reverse ba as 10b + a. Subtracting ALWAYS produces 9(a − b), divisible by 9 with quotient |a − b|, while adding ALWAYS produces 11(a + b)!',
        keyTerms: 'Place-Value Form (10a + b), Algebraic Identity, Divisibility by 9 & 11.',
        instruction: 'Choose tens digit a and ones digit b to watch why subtracting or adding reverses reveals exact 9× and 11× factors.',
        initState() { return { a: 8, b: 3 }; },
        getReadout(st) {
          const r = muktaTrick(st.a, st.b);
          return [
            { cls: 'cyan', text: `${r.ab} & ${r.ba}` },
            { cls: 'purple', text: `Diff = ${r.diff} = 9 × ${r.quotient9}` },
            { cls: 'orange', text: `Sum = ${r.sum} = 11 × ${r.quotient11}` }
          ];
        },
        getSteps(st) {
          const ab = 10 * st.a + st.b, ba = 10 * st.b + st.a;
          return [
            { title: '1. Expand Two-Digit Number & Its Reverse Algebraically', formula: `N = 10(${st.a}) + ${st.b} = ${ab},   Rev = 10(${st.b}) + ${st.a} = ${ba}`, sub: 'Place values separate tens and ones algebraically.', result: `${ab} & ${ba}` },
            { title: '2. Factor Difference (×9) & Sum (×11)', formula: `|${ab} − ${ba}| = 9|${st.a} − ${st.b}| = ${Math.abs(ab - ba)}  |  ${ab} + ${ba} = 11(${st.a} + ${st.b}) = ${ab + ba}`, sub: 'Algebra proves why EVERY 2-digit reversal difference divides by 9 and sum divides by 11!', result: `9× & 11×` }
          ];
        },
        getObservation(st) {
          const r = muktaTrick(st.a, st.b);
          return `|${r.ab} − ${r.ba}| = |10(${st.a})+${st.b} − (10(${st.b})+${st.a})| = 9|${st.a} − ${st.b}| = ${r.diff}, and ${r.ab} + ${r.ba} = 11(${st.a} + ${st.b}) = ${r.sum}!`;
        },
        renderStage(st) {
          const r = muktaTrick(st.a, st.b);
          return `<div style="padding:20px;display:flex;flex-direction:column;gap:14px;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div style="padding:14px;border-radius:12px;background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.3);">
                <div style="font-size:0.75rem;color:var(--ml-muted);">Original Number (10a + b)</div>
                <div style="font-size:1.8rem;font-weight:800;color:var(--ml-cyan);">${r.ab}</div>
                <div style="font-size:0.8rem;color:var(--ml-text);">10 × ${st.a} + ${st.b}</div>
              </div>
              <div style="padding:14px;border-radius:12px;background:rgba(251,146,60,0.1);border:1px solid rgba(251,146,60,0.3);">
                <div style="font-size:0.75rem;color:var(--ml-muted);">Reversed Number (10b + a)</div>
                <div style="font-size:1.8rem;font-weight:800;color:var(--ml-orange);">${r.ba}</div>
                <div style="font-size:0.8rem;color:var(--ml-text);">10 × ${st.b} + ${st.a}</div>
              </div>
            </div>
            <div style="padding:14px;border-radius:12px;background:rgba(167,139,250,0.12);border:1px solid rgba(167,139,250,0.32);">
              <div style="font-weight:800;color:var(--ml-purple);margin-bottom:6px;">Algebraic Proof of Subtraction (Always ÷ 9)</div>
              <div style="font-size:0.9rem;">|${r.ab} − ${r.ba}| = |9(${st.a} − ${st.b})| = <strong>9 × ${r.quotient9} = ${r.diff}</strong></div>
            </div>
            <div style="padding:14px;border-radius:12px;background:rgba(34,211,238,0.08);border:1px solid rgba(34,211,238,0.28);">
              <div style="font-weight:800;color:var(--ml-cyan);margin-bottom:6px;">Algebraic Proof of Addition (Always ÷ 11)</div>
              <div style="font-size:0.9rem;">${r.ab} + ${r.ba} = 11(${st.a} + ${st.b}) = <strong>11 × ${r.quotient11} = ${r.sum}</strong></div>
            </div>
          </div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><label style="font-size:0.75rem;">Digit a (1–9): ${st.a}<input type="range" min="1" max="9" value="${st.a}" oninput="MathLabCore.act('a', this.value)"></label></div>
            <div class="ml-ctrl-group"><label style="font-size:0.75rem;">Digit b (1–9): ${st.b}<input type="range" min="1" max="9" value="${st.b}" oninput="MathLabCore.act('b', this.value)"></label></div>`;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.13.3', num: '6.3', shortTitle: 'Largest Product AB × C',
        title: '6.3 Digit-Arrangement Algebra: Maximizing the Product AB × C',
        explore: 'Given 3 digits (like 1, 3, 7), why is 31 × 7 = 217 larger than 71 × 3 = 213 or 73 × 1 = 73? Expanding (10t + u) × m = 10·t·m + u·m proves t and m should be the two LARGEST digits, with the LARGER multiplier m multiplying tens digit u!',
        keyTerms: 'Product Expansion (10t + u)m, Positional Weight, Optimization.',
        instruction: 'Click through all 6 permutations of the three digits to compare area decompositions and find the algebraic maximum!',
        initState() { return { digits: [1, 3, 7], permIdx: 0 }; },
        getReadout(st) {
          const r = evalProduct3(st.digits[0], st.digits[1], st.digits[2], st.permIdx);
          return [
            { cls: 'cyan', text: `Testing: ${r.chosen.label} = ${r.chosen.value}` },
            { cls: 'purple', text: `Max Possible: ${r.best.label} = ${r.best.value}` }
          ];
        },
        getObservation(st) {
          const r = evalProduct3(st.digits[0], st.digits[1], st.digits[2], st.permIdx);
          const { t, u, m, value } = r.chosen;
          return `${t}${u} × ${m} = (10×${t} + ${u}) × ${m} = ${10 * t * m} + ${u * m} = ${value}. ${value === r.best.value ? 'That achieves the maximum product!' : `Compare with ${r.best.label} = ${r.best.value}!`}`;
        },
        renderStage(st) {
          const r = evalProduct3(st.digits[0], st.digits[1], st.digits[2], st.permIdx);
          return `<div style="padding:18px;display:flex;flex-direction:column;gap:14px;">
            <div style="font-size:0.86rem;color:var(--ml-muted);">All 6 Distinct Arrangements of [${st.digits.join(', ')}] as AB × C:</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
              ${r.all.map((item, idx) => {
                const isCur = idx === st.permIdx;
                const isBest = item.value === r.best.value;
                return `<button onclick="MathLabCore.act('perm', ${idx})"
                  style="padding:12px;border-radius:10px;border:1.5px solid ${isCur ? 'var(--ml-cyan)' : isBest ? 'var(--ml-purple)' : 'rgba(255,255,255,0.12)'};background:${isCur ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.04)'};color:var(--ml-text);cursor:pointer;text-align:center;">
                  <div style="font-size:0.95rem;font-weight:800;">${item.label}</div>
                  <div style="font-size:1.15rem;font-weight:800;color:${isBest ? 'var(--ml-purple)' : 'var(--ml-cyan)'};margin-top:4px;">= ${item.value}</div>
                </button>`;
              }).join('')}
            </div>
            <div style="padding:12px 14px;border-radius:10px;background:rgba(251,146,60,0.1);border:1px solid rgba(251,146,60,0.3);font-size:0.84rem;">
              <strong>Positional Expansion:</strong> (${r.chosen.t}×10 + ${r.chosen.u}) × ${r.chosen.m} = <strong>${r.chosen.t * r.chosen.m * 10}</strong> (from tens) + <strong>${r.chosen.u * r.chosen.m}</strong> (from ones) = <strong>${r.chosen.value}</strong>
            </div>
          </div>`;
        },
        renderControls(st) {
          return `<div class="ml-btn-row">
            <button class="ml-btn" onclick="MathLabCore.act('setD', '1,3,7')">NCERT [1, 3, 7]</button>
            <button class="ml-btn" onclick="MathLabCore.act('setD', '2,5,9')">Set [2, 5, 9]</button>
            <button class="ml-btn" onclick="MathLabCore.act('setD', '4,6,8')">Set [4, 6, 8]</button>
          </div>`;
        },
        action(st, name, val) {
          if (name === 'perm') st.permIdx = Number(val);
          else if (name === 'setD') st.digits = String(val).split(',').map(Number);
        }
      },

      {
        id: '8.13.4', num: '6.4', shortTitle: 'Algebraic Divisibility',
        title: '6.4 Decoding Divisibility Rules Algebraically (Mod 9 & Mod 11)',
        explore: 'Because 10 = 9 + 1 and 100 = 99 + 1, ANY 3-digit number 100a + 10b + c decomposes into 99a + 9b + (a + b + c) — so the remainder on dividing by 9 equals the remainder of (a + b + c)! Similarly, 100a + 10b + c = (99a + 11b) + (a − b + c) explains the ÷11 alternating sum rule!',
        keyTerms: '100a + 10b + c, Algebraic Remainder Decomposition, Divisibility Proof.',
        instruction: 'Adjust digits a, b, c of the 3-digit number to see BOTH the ÷9 and ÷11 algebraic splits live.',
        initState() { return { a: 4, b: 7, c: 3 }; },
        getReadout(st) {
          const n = 100 * st.a + 10 * st.b + st.c;
          return [
            { cls: 'cyan', text: `N = ${n}` },
            { cls: 'purple', text: `a+b+c = ${st.a + st.b + st.c} (mod 9 = ${(st.a + st.b + st.c) % 9})` },
            { cls: 'orange', text: `a−b+c = ${st.a - st.b + st.c} (mod 11 = ${n % 11})` }
          ];
        },
        getObservation(st) {
          const n = 100 * st.a + 10 * st.b + st.c;
          return `${n} = (99×${st.a} + 9×${st.b}) + (${st.a}+${st.b}+${st.c}) = ${99 * st.a + 9 * st.b} + ${st.a + st.b + st.c}. Notice 9 divides ${99 * st.a + 9 * st.b} with zero remainder, leaving ONLY digit sum ${st.a + st.b + st.c}!`;
        },
        renderStage(st) {
          const { a, b, c } = st;
          const n = 100 * a + 10 * b + c;
          return `<div style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="text-align:center;font-size:1.5rem;font-weight:800;color:var(--ml-cyan);">${n} = 100(${a}) + 10(${b}) + ${c}</div>
            <div style="padding:14px;border-radius:12px;background:rgba(167,139,250,0.12);border:1px solid rgba(167,139,250,0.3);">
              <div style="font-weight:800;color:var(--ml-purple);margin-bottom:4px;">1) Divisibility by 9 Proof (Split powers of 10 as 99+1, 9+1):</div>
              <div style="font-size:0.88rem;">${n} = 9(11×${a} + ${b}) + (${a} + ${b} + ${c}) = <strong>${9 * (11 * a + b)}</strong> + <strong>${a + b + c}</strong> → ${n % 9 === 0 ? 'Divisible by 9!' : `Remainder ${n % 9}`}</div>
            </div>
            <div style="padding:14px;border-radius:12px;background:rgba(251,146,60,0.12);border:1px solid rgba(251,146,60,0.3);">
              <div style="font-weight:800;color:var(--ml-orange);margin-bottom:4px;">2) Divisibility by 11 Proof (Split powers of 10 as 99+1, 11−1):</div>
              <div style="font-size:0.88rem;">${n} = 11(9×${a} + ${b}) + (${a} − ${b} + ${c}) = <strong>${11 * (9 * a + b)}</strong> + (<strong>${a - b + c}</strong>) → ${n % 11 === 0 ? 'Divisible by 11!' : `Remainder ${n % 11}`}</div>
            </div>
          </div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Hundreds a = ${st.a}<input type="range" min="1" max="9" value="${st.a}" oninput="MathLabCore.act('a', this.value)"></label></div>
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Tens b = ${st.b}<input type="range" min="0" max="9" value="${st.b}" oninput="MathLabCore.act('b', this.value)"></label></div>
            <div class="ml-ctrl-group"><label style="font-size:0.74rem;">Ones c = ${st.c}<input type="range" min="0" max="9" value="${st.c}" oninput="MathLabCore.act('c', this.value)"></label></div>`;
        },
        action(st, name, val) { st[name] = Number(val); }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-13', Ch8_13);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_13;
})(typeof window !== 'undefined' ? window : globalThis);
