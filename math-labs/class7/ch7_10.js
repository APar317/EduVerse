/**
 * Class 7 — Part II, Chapter 10 (Part II Ch 2): Operations with Integers (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules — Carrom Coin Strikes, Token-Bag Multiplication, Sign Patterns & Division
 */
(function (global) {
  'use strict';

  const Ch7_10 = {
    num: 10,
    grade: 7,
    part: 2,
    title: 'Operations with Integers',
    subtitle: 'Strike Carrom coins on the number line, model integer multiplication with zero-pair token bags & test division',
    icon: '🪙',
    modules: [
      {
        id: '7.10.1',
        num: '10.1',
        shortTitle: 'Carrom & Recap',
        title: '10.1 Carrom Coin Number Line & Sum-Difference Puzzle',
        explore: 'Strike a Carrom coin rightward (+) or leftward (−) across an integer track, and investigate Rakesh’s Sum & Difference integer puzzle!',
        keyTerms: 'Directed Movement (+ / −), Opposite Quantities, Zero-Sum Pairs.',
        instruction: 'Apply rightward (+) or leftward (−) coin strikes from the coin position, or test Rakesh’s two-number puzzle.',
        supportsUndo: true,
        initState() {
          return { pos: -2, lastMove: 5, targetSum: 25, targetDiff: 11 };
        },
        getReadout(st) {
          const x = (st.targetSum + st.targetDiff) / 2;
          const y = (st.targetSum - st.targetDiff) / 2;
          return [
            { cls: 'blue', text: `Coin Position = ${st.pos}` },
            { cls: 'purple', text: `Puzzle Pair (Sum ${st.targetSum}, Diff ${st.targetDiff}): (${x}, ${y})` }
          ];
        },
        getObservation(st) {
          return `Every rightward strike increases integer position and leftward strike decreases it! For Rakesh's puzzle, Half(Sum + Diff) = ${(st.targetSum + st.targetDiff) / 2} and Half(Sum − Diff) = ${(st.targetSum - st.targetDiff) / 2}.`;
        },
        renderSVG(st, core, H) {
          return H.svgNumberLine({
            min: -12, max: 12, step: 2,
            markers: [{ value: st.pos, label: `Coin (${st.pos})`, color: 'var(--ml-orange)', dragId: 'coin' }],
            jumps: st.lastMove !== 0 ? [{ from: H.clamp(st.pos - st.lastMove, -12, 12), to: st.pos, color: st.lastMove > 0 ? 'var(--ml-green)' : 'var(--ml-rose)', arr: st.lastMove > 0 ? 'green' : 'rose', label: st.lastMove > 0 ? `+${st.lastMove}` : `${st.lastMove}` }] : []
          });
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'coin') {
            const v = Math.round(((H.clamp(pos.x, 44, 636) - 44) / 592) * 24 - 12);
            st.lastMove = v - st.pos;
            st.pos = H.clamp(v, -12, 12);
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Strike Carrom Coin</div>
              <div class="ml-btn-row">
                <button class="ml-btn" onclick="MathLabCore.act('mv',-4)">← Left 4 (−4)</button>
                <button class="ml-btn" onclick="MathLabCore.act('mv',-1)">← −1</button>
                <button class="ml-btn" onclick="MathLabCore.act('mv',1)">+1 →</button>
                <button class="ml-btn" onclick="MathLabCore.act('mv',5)">+5 →</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Rakesh's Puzzle (Sum / Diff)</div>
              <label style="font-size:0.75rem;">Sum = ${st.targetSum}<input type="range" min="10" max="40" step="2" value="${st.targetSum}" oninput="MathLabCore.act('sum',this.value)"></label>
              <label style="font-size:0.75rem;">Diff = ${st.targetDiff}<input type="range" min="2" max="16" step="2" value="${st.targetDiff}" oninput="MathLabCore.act('diff',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'mv') { st.lastMove = Number(val); st.pos = H.clamp(st.pos + st.lastMove, -12, 12); }
          if (name === 'sum') st.targetSum = Number(val);
          if (name === 'diff') st.targetDiff = Number(val);
        }
      },

      {
        id: '7.10.2',
        num: '10.2',
        shortTitle: 'Token-Bag Mult.',
        title: '10.2 Token-Bag Integer Multiplication (+1 Green / −1 Red)',
        explore: 'Follow NCERT’s empty-bag rule! A positive multiplier PLACES tokens; a negative multiplier inserts zero pairs first so it can REMOVE tokens!',
        keyTerms: 'Multiplier (Action), Multiplicand (Token Group), Zero Pair (+1 + −1 = 0).',
        instruction: 'Set a (multiplier) and b (multiplicand), then step through NCERT’s empty-bag → zero-pair → remaining tokens stages!',
        initState() {
          return { a: -3, b: -2, stage: 2 };
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `${st.a} × (${st.b}) = ${st.a * st.b}` },
            { cls: st.a * st.b >= 0 ? 'green' : 'rose', text: st.a >= 0 ? `Placed ${st.a} groups of ${st.b}` : `Inserted Zero Pairs, Removed ${Math.abs(st.a)}×(${st.b})` }
          ];
        },
        getSteps(st) {
          const sameSign = (st.a >= 0 && st.b >= 0) || (st.a < 0 && st.b < 0);
          const absProd = Math.abs(st.a) * Math.abs(st.b);
          const prod = st.a * st.b;
          return [
            { title: '1. Multiply Absolute Magnitudes', formula: `|${st.a}| × |${st.b}| = ${Math.abs(st.a)} × ${Math.abs(st.b)} = ${absProd}`, sub: 'First compute the numeric product ignoring signs.', result: `${absProd}` },
            { title: '2. Determine Product Sign Rule', formula: `${st.a >= 0 ? '(+)' : '(−)'} × ${st.b >= 0 ? '(+)' : '(−)'} → ${prod === 0 ? '0' : sameSign ? 'POSITIVE (+)' : 'NEGATIVE (−)'}`, sub: st.a < 0 && st.b < 0 ? 'Removing negative debts reverses sign to Positive!' : 'Opposite signs yield Negative; same signs yield Positive.', result: `= ${prod}` }
          ];
        },
        getObservation(st) {
          if (st.a >= 0) return `Multiplier ${st.a} ≥ 0: place ${st.a} groups of ${Math.abs(st.b)} ${st.b >= 0 ? 'Green (+1)' : 'Red (−1)'} tokens into empty bag → net = ${st.a * st.b}.`;
          const negPairs = Math.abs(st.a) * Math.abs(st.b);
          const remTxt = st.b >= 0 ? `Removing ${negPairs} Green (+1) tokens leaves ${negPairs} Red (−1) = ${st.a * st.b}!`
            : `Removing ${negPairs} Red (−1) tokens leaves ${negPairs} Green (+1) = +${st.a * st.b}!`;
          return `Multiplier ${st.a} < 0 means REMOVE from empty bag: start with ${negPairs} Zero Pairs (+1 & −1). ${remTxt}`;
        },
        renderSVG(st) {
          const count = Math.abs(st.a * st.b);
          const cols = Math.max(1, Math.abs(st.b));
          const rows = Math.max(1, Math.abs(st.a));
          let out = `<rect x="115" y="45" width="450" height="330" rx="26" fill="var(--ml-surface)" stroke="var(--ml-purple)" stroke-width="2.5" />
                     <text x="340" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ml-purple)">NCERT Token Bag: (${st.a}) × (${st.b}) = ${st.a * st.b}</text>`;
          if (count === 0) return out + `<text x="340" y="215" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ml-sub)">0 Tokens (Empty Bag = 0)</text>`;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const x = 210 + c * 65, y = 115 + r * 58;
              if (st.a >= 0) {
                const isPos = st.b >= 0;
                out += `<circle cx="${x + 60}" cy="${y}" r="14" fill="${isPos ? 'var(--ml-green)' : 'var(--ml-rose)'}" fill-opacity="0.82" />
                        <text x="${x + 60}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${isPos ? '+1' : '−1'}</text>`;
              } else {
                // Zero pair (Green + Red): crossed out whichever is removed in stage 2!
                const removePos = st.b > 0;
                if (st.stage === 1 || !removePos) {
                  out += `<circle cx="${x + 35}" cy="${y}" r="13" fill="var(--ml-green)" fill-opacity="${st.stage === 2 && removePos ? 0.15 : 0.85}" />
                          <text x="${x + 35}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">+1</text>`;
                }
                if (st.stage === 1 || removePos) {
                  out += `<circle cx="${x + 70}" cy="${y}" r="13" fill="var(--ml-rose)" fill-opacity="0.85" />
                          <text x="${x + 70}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">−1</text>`;
                }
                if (st.stage === 2) {
                  const rx = removePos ? x + 35 : x + 70;
                  out += `<circle cx="${rx}" cy="${y}" r="14" fill="none" stroke="var(--ml-muted)" stroke-width="1.8" stroke-dasharray="3,2" />
                          <line x1="${rx - 10}" y1="${y - 10}" x2="${rx + 10}" y2="${y + 10}" stroke="var(--ml-muted)" stroke-width="2" />`;
                }
              }
            }
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Multiplier a = ${st.a}<input type="range" min="-4" max="4" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">Multiplicand b = ${st.b}<input type="range" min="-4" max="4" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
            </div>
            ${st.a < 0 ? `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label">Bag Process Step</div>
                <button class="ml-btn ${st.stage === 1 ? 'active' : ''}" onclick="MathLabCore.act('st',1)">1. Fill Zero Pairs</button>
                <button class="ml-btn ${st.stage === 2 ? 'active' : ''}" onclick="MathLabCore.act('st',2)">2. Remove Tokens → Reveal Result</button>
              </div>
            ` : ''}
          `;
        },
        action(st, name, val) {
          if (name === 'st') st.stage = Number(val);
          else st[name] = Number(val);
        }
      },

      {
        id: '7.10.3',
        num: '10.3',
        shortTitle: 'Sign Rules & Elevator',
        title: '10.3 Multiplication Pattern & Mining Shaft / Exam Scenarios',
        explore: 'Observe how reducing multiplier a by 1 steps through zero smoothly, proving Negative × Negative = Positive, plus Distributive & Elevator contexts.',
        keyTerms: 'Sign Continuity, Distributive Property a×(b + c), Negative Marks.',
        instruction: 'Adjust factor b to see the complete product ladder from +3 down to −3, or test Distributive equality.',
        initState() {
          return { b: -4, c: 7, a: -5 };
        },
        getReadout(st) {
          const lhs = st.a * (st.b + st.c);
          const rhs = st.a * st.b + st.a * st.c;
          return [
            { cls: 'purple', text: `${st.a} × (${st.b} + ${st.c}) = ${lhs}` },
            { cls: 'green', text: `${st.a}×${st.b} + ${st.a}×${st.c} = ${rhs} ✓` }
          ];
        },
        getSteps(st) {
          const sum = st.b + st.c, lhs = st.a * sum;
          const p1 = st.a * st.b, p2 = st.a * st.c, rhs = p1 + p2;
          return [
            { title: '1. Evaluate LHS (Brackets First)', formula: `${st.a} × (${st.b} + ${st.c}) = ${st.a} × (${sum}) = ${lhs}`, sub: 'Compute inside brackets first, then multiply with outer integer.', result: `LHS = ${lhs}` },
            { title: '2. Evaluate RHS (Distribute & Sum)', formula: `(${st.a}×${st.b}) + (${st.a}×${st.c}) = ${p1} + (${p2}) = ${rhs}`, sub: 'Identical LHS and RHS prove distributivity holds for negative integers too!', result: `RHS = ${rhs} ✓` }
          ];
        },
        getObservation(st) {
          return `In the ladder with multiplicand ${st.b}, each step downward adds ${-st.b}. Crossing 0 turns negative products positive when b < 0!`;
        },
        renderStage(st) {
          const rows = [3, 2, 1, 0, -1, -2, -3].map(k => `
            <tr style="${k === 0 ? 'background:var(--ml-blue-soft);font-weight:800;' : ''}">
              <td class="num">${k} × (${st.b})</td>
              <td class="num" style="color:${k * st.b >= 0 ? 'var(--ml-green)' : 'var(--ml-rose)'};font-weight:800;">${k * st.b}</td>
              <td>${k >= 0 ? 'Same-sign / zero pattern' : 'Stepping past 0 flips sign!'}</td>
            </tr>
          `).join('');
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <table class="ml-data-table"><thead><tr><th>Product</th><th>Result</th><th>Pattern Step</th></tr></thead><tbody>${rows}</tbody></table>
              <div class="ml-box ml-box-purple">Distributive Property Check: <strong>${st.a} × (${st.b} + ${st.c}) = ${st.a * (st.b + st.c)}</strong> = (${st.a * st.b}) + (${st.a * st.c})</div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Multiplicand b = ${st.b}<input type="range" min="-8" max="8" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
              <label style="font-size:0.75rem;">a = ${st.a}<input type="range" min="-6" max="6" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">c = ${st.c}<input type="range" min="-6" max="8" value="${st.c}" oninput="MathLabCore.act('c',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          st[name] = Number(val);
        }
      },

      {
        id: '7.10.4',
        num: '10.4',
        shortTitle: 'Integer Division',
        title: '10.4 Integer Division (Inverse Multiplication) & Zero Guard',
        explore: 'Understand division as finding the missing factor in a × ? = b, test integer division signs, and confirm why dividing by 0 is strictly undefined.',
        keyTerms: 'Inverse Multiplication, Same/Opposite Quotient Signs, Undefined ÷ 0.',
        instruction: 'Choose dividend and divisor (including 0 to see the mathematical impossibility proof!).',
        initState() {
          return { dividend: -24, divisor: -6 };
        },
        divide(a, b) {
          if (b === 0) return { ok: false, err: 'Undefined! No number satisfies 0 × ? = ' + a + ' (unless 0/0, which has infinitely many!).' };
          return { ok: true, q: Math.round((a / b) * 1000) / 1000, exactInt: a % b === 0 };
        },
        getReadout(st) {
          const r = this.divide(st.dividend, st.divisor);
          return [{ cls: r.ok ? 'blue' : 'rose', text: r.ok ? `${st.dividend} ÷ (${st.divisor}) = ${r.q}` : `${st.dividend} ÷ 0 = Undefined` }];
        },
        getSteps(st) {
          const r = this.divide(st.dividend, st.divisor);
          if (!r.ok) return [{ title: '1. Zero Divisor Guard', formula: `${st.dividend} ÷ 0 = Undefined`, sub: 'No number multiplied by 0 can recover a non-zero dividend!', result: 'Undefined' }];
          return [
            { title: '1. Divide Magnitudes', formula: `${Math.abs(st.dividend)} ÷ ${Math.abs(st.divisor)} = ${Math.abs(r.q)}`, sub: 'Division is the inverse of multiplication.', result: `|q| = ${Math.abs(r.q)}` },
            { title: '2. Apply Quotient Sign & Check', formula: `${st.dividend} ÷ (${st.divisor}) = ${r.q}  [Check: (${st.divisor}) × (${r.q}) = ${st.dividend}]`, sub: 'Same signs give Positive quotient; opposite signs give Negative quotient.', result: `q = ${r.q}` }
          ];
        },
        getObservation(st) {
          const r = this.divide(st.dividend, st.divisor);
          if (!r.ok) return r.err;
          return `Since (${st.divisor}) × (${r.q}) = ${st.dividend}, the quotient is ${r.q}. Same signs give positive quotient; opposite signs give negative quotient!`;
        },
        renderStage(st) {
          const r = this.divide(st.dividend, st.divisor);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ${r.ok ? 'ml-box-blue' : ''}" style="${!r.ok ? 'background:var(--ml-rose-soft);border:1.5px solid var(--ml-rose);' : ''}">
                <strong class="ml-box-lbl">Inverse Multiplication Form</strong>
                <div style="font-family:var(--font-mono);font-size:1.15rem;font-weight:800;">
                  (${st.divisor}) × [ ? ] = ${st.dividend} &nbsp;⟹&nbsp; ${r.ok ? `[ ? ] = ${r.q}` : 'UNDEFINED'}
                </div>
              </div>
              <div class="ml-box ml-box-purple">Sign Rule Summary: (+)÷(+) = +, (−)÷(−) = +, (+)÷(−) = −, (−)÷(+) = −, and ÷ 0 is NEVER defined.</div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Dividend = ${st.dividend}<input type="range" min="-36" max="36" step="6" value="${st.dividend}" oninput="MathLabCore.act('dividend',this.value)"></label>
              <label style="font-size:0.75rem;">Divisor = ${st.divisor}<input type="range" min="-6" max="6" value="${st.divisor}" oninput="MathLabCore.act('divisor',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('divisor',0)">Test Division by 0</button>
            </div>
          `;
        },
        action(st, name, val) {
          st[name] = Number(val);
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-10', Ch7_10);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_10;
})(typeof window !== 'undefined' ? window : globalThis);
