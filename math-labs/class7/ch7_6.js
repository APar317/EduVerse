/**
 * Class 7 — Part I, Chapter 6: Number Play (NCERT Ganita Prakash)
 * Grade 7 Distinct Simulation Suite — 5 Interactive Modules (Parity, Magic Squares, Virahanka-Fibonacci, Cryptarithms)
 */
(function (global) {
  'use strict';

  function virahanka(n) {
    const seq = [1, 2];
    for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);
    return seq.slice(0, n);
  }

  function checkMagic3(grid) {
    const rows = [0, 1, 2].map(r => grid[r * 3] + grid[r * 3 + 1] + grid[r * 3 + 2]);
    const cols = [0, 1, 2].map(c => grid[c] + grid[3 + c] + grid[6 + c]);
    const d1 = grid[0] + grid[4] + grid[8];
    const d2 = grid[2] + grid[4] + grid[6];
    const all = [...rows, ...cols, d1, d2];
    return { isMagic: all.every(s => s === all[0]), sum: all[0], rows, cols, d1, d2 };
  }

  const Ch7_6 = {
    num: 6,
    grade: 7,
    part: 1,
    title: 'Number Play',
    subtitle: 'Investigate height rules, parity proofs, 3×3 & 4×4 magic squares, Virahāṅka–Fibonacci & cryptarithms',
    icon: '✨',
    virahanka,
    checkMagic3,
    modules: [
      {
        id: '7.6.1',
        num: '6.1',
        shortTitle: 'Numbers Tell Things',
        title: '6.1 Heights Puzzle: Numbers Tell Us Things',
        explore: 'Arrange children in a line facing left—each child calls out the count of taller neighbours directly in front of them.',
        keyTerms: 'Height Sequence, Order Rule, Constraint Deduction.',
        instruction: 'Swap neighbours left or right to change heights and observe how every called-out number updates immediately.',
        supportsUndo: true,
        initState() {
          return { heights: [148, 136, 154, 141, 132] };
        },
        calls(st) {
          return st.heights.map((h, i) => st.heights.slice(0, i).filter(prev => prev > h).length);
        },
        getReadout(st) {
          return [{ cls: 'blue', text: `Called Numbers: [ ${this.calls(st).join(', ')} ]` }];
        },
        getObservation(st) {
          const c = this.calls(st);
          return `Every child counts strictly taller classmates standing ahead of them. Notice the first child ALWAYS calls 0!`;
        },
        renderSVG(st) {
          const calls = this.calls(st);
          const x0 = 95, gap = 115, baseY = 315;
          let out = `<text x="65" y="65" font-size="12.5" font-weight="800" fill="var(--ml-cyan)">← Facing Direction (Front of Line)</text>`;
          st.heights.forEach((h, i) => {
            const x = x0 + i * gap;
            const barH = (h - 100) * 3.1;
            out += `
              <rect x="${x - 24}" y="${baseY - barH}" width="48" height="${barH}" rx="8" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />
              <circle cx="${x}" cy="${baseY - barH - 18}" r="14" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />
              <text x="${x}" y="${baseY - barH - 14}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">${calls[i]}</text>
              <text x="${x}" y="${baseY + 20}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">${h} cm</text>
            `;
          });
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Swap Neighbours</div>
              ${[0, 1, 2, 3].map(i => `<button class="ml-btn" onclick="MathLabCore.act('swap',${i})">Swap Pos ${i + 1} ↔ Pos ${i + 2}</button>`).join('')}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'swap') {
            const i = Number(val);
            const t = st.heights[i];
            st.heights[i] = st.heights[i + 1];
            st.heights[i + 1] = t;
          }
        }
      },

      {
        id: '7.6.2',
        num: '6.2',
        shortTitle: 'Picking Parity',
        title: '6.2 Parity Rules, Kishor’s 5 Boxes & Dorjee’s Switch',
        explore: 'Use 2-row dot pairing to prove odd/even rules for sums, products, switch toggles (77 toggles!), and Kishor’s 5-odd-box impossibility puzzle.',
        keyTerms: 'Parity (Odd/Even), Pair Representation, Odd × Odd = Odd, Invariant.',
        instruction: 'Test Sum/Product parity or toggle Dorjee’s switch and inspect Kishor’s 5 odd-card sum.',
        initState() {
          return { mode: 'ops', a: 7, b: 4, op: '+', toggles: 77, boxes: [3, 5, 7, 9, 11] };
        },
        getReadout(st) {
          if (st.mode === 'dorjee') {
            const onAfter = st.toggles % 2 === 0;
            return [{ cls: onAfter ? 'green' : 'orange', text: `Start ON + ${st.toggles} toggles → ${onAfter ? 'ON' : 'OFF'}` }];
          }
          if (st.mode === 'kishor') {
            const s = st.boxes.reduce((p, c) => p + c, 0);
            return [{ cls: s % 2 === 0 ? 'green' : 'rose', text: `Sum of 5 Odd Cards = ${s} (${s % 2 === 0 ? 'Even' : 'Always Odd!'})` }];
          }
          const res = st.op === '+' ? st.a + st.b : st.op === '*' ? st.a * st.b : st.a + st.b;
          return [{ cls: 'blue', text: `${st.a} ${st.op} ${st.b} = ${res} (${res % 2 === 0 ? 'Even' : 'Odd'})` }];
        },
        getSteps(st) {
          if (st.mode !== 'ops') return [{ title: '1. Parity Rule Check', formula: `Mode: ${st.mode}`, sub: 'Inspect how parity rules preserve evenness or oddness under addition/toggling.', result: 'Parity Observed' }];
          const pa = st.a % 2 === 0 ? 'Even' : 'Odd', pb = st.b % 2 === 0 ? 'Even' : 'Odd';
          const res = st.op === '+' ? st.a + st.b : st.a * st.b;
          const pr = res % 2 === 0 ? 'Even' : 'Odd';
          return [
            { title: '1. Identify Parity of Inputs', formula: `${st.a} (${pa})  ${st.op}  ${st.b} (${pb})`, sub: 'Classify each operand as Even (2k) or Odd (2k+1).', result: `${pa} & ${pb}` },
            { title: '2. Apply Arithmetic Parity Law', formula: `${pa} ${st.op} ${pb} → ${pr}  (${st.a} ${st.op} ${st.b} = ${res})`, sub: st.op === '+' ? 'Same parity adds to Even; opposite parities add to Odd!' : 'An Odd product occurs ONLY when BOTH factors are Odd!', result: `${res} (${pr})` }
          ];
        },
        getObservation(st) {
          if (st.mode === 'dorjee') return `Every 2 toggles restore ON! Odd toggle count (${st.toggles % 2 === 1 ? st.toggles : ''}) flips ON → OFF; even count keeps it ON.`;
          if (st.mode === 'kishor') return `Every odd card leaves 1 unpaired dot. Five odd cards have 5 extra dots (= 2 pairs + 1 leftover), so 5 odds NEVER sum to an even total like 30!`;
          const pa = st.a % 2 === 0 ? 'Even' : 'Odd', pb = st.b % 2 === 0 ? 'Even' : 'Odd';
          const res = st.op === '+' ? st.a + st.b : st.a * st.b;
          return `${pa} ${st.op} ${pb} produces ${res % 2 === 0 ? 'Even' : 'Odd'}!`;
        },
        renderSVG(st) {
          if (st.mode === 'dorjee') {
            const isOn = st.toggles % 2 === 0;
            return `
              <circle cx="340" cy="175" r="70" fill="${isOn ? 'var(--ml-orange)' : 'var(--ml-surface)'}" fill-opacity="${isOn ? 0.35 : 0.8}" stroke="${isOn ? 'var(--ml-orange)' : 'var(--ml-muted)'}" stroke-width="4" />
              <text x="340" y="182" text-anchor="middle" font-size="22" font-weight="800" fill="var(--ml-ink)">${isOn ? '💡 BULB ON' : '⚫ BULB OFF'}</text>
              <text x="340" y="295" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-sub)">Started ON → Toggled ${st.toggles} times (${st.toggles % 2 === 0 ? 'Even' : 'Odd'})</text>
            `;
          }
          if (st.mode === 'kishor') {
            return st.boxes.map((v, i) => {
              const x = 110 + i * 115;
              return `<rect x="${x - 36}" y="135" width="72" height="72" rx="12" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="2" />
                      <text x="${x}" y="178" text-anchor="middle" font-size="22" font-weight="800" fill="var(--ml-ink)">${v}</text>`;
            }).join('') + `<text x="340" y="265" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ml-rose)">Total = ${st.boxes.reduce((a, b) => a + b, 0)} (Odd sum — impossible to equal 30!)</text>`;
          }
          const drawDots = (n, x0, y0, col, lbl) => {
            let s = `<text x="${x0}" y="${y0 - 16}" font-size="13" font-weight="800" fill="${col}">${lbl} = ${n} (${n % 2 === 0 ? 'Even' : 'Odd'})</text>`;
            for (let i = 0; i < Math.min(20, n); i++) {
              const colIdx = Math.floor(i / 2), rowIdx = i % 2;
              s += `<circle cx="${x0 + colIdx * 24}" cy="${y0 + rowIdx * 24}" r="8" fill="${col}" fill-opacity="0.82" />`;
            }
            return s;
          };
          return drawDots(st.a, 80, 120, 'var(--ml-blue)', 'A') + drawDots(st.b, 80, 240, 'var(--ml-orange)', 'B');
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Parity Experiment</div>
              <button class="ml-btn ${st.mode === 'ops' ? 'active' : ''}" onclick="MathLabCore.act('mode','ops')">Sum / Product Pairing</button>
              <button class="ml-btn ${st.mode === 'dorjee' ? 'active' : ''}" onclick="MathLabCore.act('mode','dorjee')">Dorjee's 77 Toggles</button>
              <button class="ml-btn ${st.mode === 'kishor' ? 'active' : ''}" onclick="MathLabCore.act('mode','kishor')">Kishor's 5 Odd Cards</button>
            </div>
            ${st.mode === 'ops' ? `
              <div class="ml-ctrl-group">
                <div class="ml-btn-row">
                  <button class="ml-btn ${st.op === '+' ? 'active' : ''}" onclick="MathLabCore.act('op','+')">A + B</button>
                  <button class="ml-btn ${st.op === '×' ? 'active' : ''}" onclick="MathLabCore.act('op','×')">A × B</button>
                </div>
                <label style="font-size:0.75rem;color:var(--ml-sub);">A = ${st.a}<input type="range" min="1" max="14" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
                <label style="font-size:0.75rem;color:var(--ml-sub);">B = ${st.b}<input type="range" min="1" max="14" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
              </div>
            ` : st.mode === 'dorjee' ? `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label">Toggle Count: ${st.toggles}</div>
                <input type="range" min="1" max="100" value="${st.toggles}" oninput="MathLabCore.act('tog',this.value)">
                <button class="ml-btn" onclick="MathLabCore.act('tog',${st.toggles + 1})">Flip +1 Toggle</button>
              </div>
            ` : ''}
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          else if (name === 'op') st.op = val;
          else if (name === 'a') st.a = Number(val);
          else if (name === 'b') st.b = Number(val);
          else if (name === 'tog') st.toggles = Number(val);
        }
      },

      {
        id: '7.6.3',
        num: '6.3',
        shortTitle: 'Magic Squares',
        title: '6.3 3×3 Lo Shu, Generalised & 4×4 Khajuraho Grids',
        explore: 'Edit cells in a 3×3 magic square, generate any magic square from its centre number c (Magic Sum = 3c!), or inspect India’s 10th-century 4×4 Khajuraho square.',
        keyTerms: 'Magic Sum, Centre Property (Sum = 3 × centre), Lo Shu Square, Khajuraho 4×4.',
        instruction: 'Click any cell to adjust, set a new centre number c (like NCERT centre = 25), or view the 4×4 Khajuraho Magic Square.',
        supportsUndo: true,
        initState() {
          return { mode: '3x3', grid3: [8, 1, 6, 3, 5, 7, 4, 9, 2], centerVal: 25 };
        },
        getReadout(st) {
          if (st.mode === '4x4') return [{ cls: 'purple', text: 'Khajuraho 4×4 Magic Sum = 34' }];
          const chk = checkMagic3(st.grid3);
          return [
            { cls: chk.isMagic ? 'green' : 'rose', text: chk.isMagic ? `Valid Magic Square! Sum = ${chk.sum}` : 'Not Magic Yet (Sums Differ)' },
            { cls: 'blue', text: `Centre = ${st.grid3[4]} (3×c = ${3 * st.grid3[4]})` }
          ];
        },
        getSteps(st) {
          const g = st.grid3;
          const r1 = g[0] + g[1] + g[2], d1 = g[0] + g[4] + g[8];
          return [
            { title: '1. Multiply Magic Centre by 3', formula: `Centre = ${g[4]}  ⇒  Magic Sum Target = 3 × ${g[4]} = ${3 * g[4]}`, sub: 'Adding the middle row, column, and two diagonals proves the centre appears cleanly with weight 3.', result: `Target = ${3 * g[4]}` },
            { title: '2. Verify Row 1 & Diagonal Totals', formula: `Row 1: ${g[0]}+${g[1]}+${g[2]} = ${r1}  |  Diag: ${g[0]}+${g[4]}+${g[8]} = ${d1}`, sub: 'Every row, column, and diagonal must equal the exact same magic sum!', result: r1 === d1 && r1 === 3 * g[4] ? 'Magic ✓' : 'Check Rows' }
          ];
        },
        getObservation(st) {
          if (st.mode === '4x4') return 'Every row, column, main diagonal, and even 2×2 corner sub-squares in the 10th-century Khajuraho inscription sum to 34!';
          const chk = checkMagic3(st.grid3);
          return chk.isMagic
            ? `Every row [${chk.rows.join(', ')}], column [${chk.cols.join(', ')}], and both diagonals equal ${chk.sum} = 3 × centre (${st.grid3[4]})!`
            : `Row sums [${chk.rows.join(', ')}], Column sums [${chk.cols.join(', ')}], Diagonals [${chk.d1}, ${chk.d2}] do not all match yet.`;
        },
        renderStage(st) {
          if (st.mode === '4x4') {
            const k4 = [7, 12, 1, 14, 2, 13, 8, 11, 16, 3, 10, 5, 9, 6, 15, 4];
            return `
              <div style="display:flex;flex-direction:column;gap:10px;align-items:center;">
                <div style="display:grid;grid-template-columns:repeat(4,62px);gap:6px;">
                  ${k4.map(v => `<div style="height:56px;display:flex;align-items:center;justify-content:center;background:var(--ml-purple-soft);border:1.5px solid var(--ml-purple);border-radius:10px;font-family:var(--font-mono);font-size:1.1rem;font-weight:800;">${v}</div>`).join('')}
                </div>
                <div class="ml-box ml-box-blue">Pārśhvanath Jain Temple (Khajuraho, c. 10th Century CE): Rows = 34, Columns = 34, Diagonals = 34</div>
              </div>
            `;
          }
          const chk = checkMagic3(st.grid3);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;align-items:center;">
              <div style="display:grid;grid-template-columns:repeat(4,66px);gap:6px;">
                ${[0, 1, 2].map(r => `
                  ${[0, 1, 2].map(c => {
                    const idx = r * 3 + c;
                    return `<input class="ml-input" style="text-align:center;font-weight:800;font-size:1.05rem;padding:10px 4px;" type="number" value="${st.grid3[idx]}" onchange="MathLabCore.act('cell',[${idx},this.value])">`;
                  }).join('')}
                  <div style="display:flex;align-items:center;justify-content:center;font-size:0.85rem;font-weight:800;color:${chk.rows[r] === chk.d1 ? 'var(--ml-green)' : 'var(--ml-orange)'};">→ ${chk.rows[r]}</div>
                `).join('')}
                ${chk.cols.map(cs => `<div style="text-align:center;font-size:0.85rem;font-weight:800;color:${cs === chk.d1 ? 'var(--ml-green)' : 'var(--ml-orange)'};">↓ ${cs}</div>`).join('')}
                <div style="text-align:center;font-size:0.8rem;font-weight:800;color:var(--ml-purple);">↘ ${chk.d1}</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Grid Type</div>
              <button class="ml-btn ${st.mode === '3x3' ? 'active' : ''}" onclick="MathLabCore.act('mode','3x3')">3×3 Magic Square</button>
              <button class="ml-btn ${st.mode === '4x4' ? 'active' : ''}" onclick="MathLabCore.act('mode','4x4')">Khajuraho 4×4</button>
            </div>
            ${st.mode === '3x3' ? `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label">Generate From Centre = ${st.centerVal}</div>
                <input class="ml-input" type="number" min="-20" max="100" value="${st.centerVal}" onchange="MathLabCore.act('gen',this.value)">
                <button class="ml-btn" onclick="MathLabCore.act('gen',5)">Lo Shu (Centre 5, Sum 15)</button>
                <button class="ml-btn" onclick="MathLabCore.act('gen',25)">NCERT Centre = 25 (Sum 75)</button>
                <button class="ml-btn" onclick="MathLabCore.act('gen',0)">Zero-Sum Magic (Centre 0)</button>
              </div>
            ` : ''}
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          else if (name === 'cell') st.grid3[val[0]] = parseInt(val[1], 10) || 0;
          else if (name === 'gen') {
            const c = parseInt(val, 10) || 0;
            st.centerVal = c;
            // Generalised pattern from NCERT: c+3, c-4, c+1 / c-2, c, c+2 / c-1, c+4, c-3
            st.grid3 = [c + 3, c - 4, c + 1, c - 2, c, c + 2, c - 1, c + 4, c - 3];
          }
        }
      },

      {
        id: '7.6.4',
        num: '6.4',
        shortTitle: 'Virahāṅka Numbers',
        title: '6.4 Virahāṅka–Fibonacci Sequence (1, 2, 3, 5, 8, 13...)',
        explore: 'Discover how Sanskrit prosody (1-beat Laghu & 2-beat Guru syllables) and 1-or-2 step staircase climbs both produce the Virahāṅka sequence.',
        keyTerms: 'Virahāṅka Numbers (c. 700 CE), Previous-Two Sum Rule, Parity Period-3.',
        instruction: 'Adjust beats/steps n (1 to 10) to inspect sequences, term additions, and the repeating Odd–Even–Odd parity cycle.',
        initState() {
          return { n: 8 };
        },
        getReadout(st) {
          const seq = virahanka(st.n);
          return [
            { cls: 'blue', text: `Term ${st.n} = ${seq[seq.length - 1]}` },
            { cls: 'purple', text: `Parity: ${seq[seq.length - 1] % 2 === 0 ? 'Even' : 'Odd'}` }
          ];
        },
        getObservation(st) {
          const seq = virahanka(st.n);
          return `Sequence: ${seq.join(', ')}. Each number equals the sum of the two before it! Notice the parity pattern repeats every 3 terms: Odd, Even, Odd, Odd, Even, Odd...`;
        },
        renderStage(st) {
          const seq = virahanka(Math.max(3, st.n));
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-tile-row">
                ${seq.map((v, idx) => `
                  <div class="ml-tile ${v % 2 === 0 ? 'orange' : 'blue'}" style="flex-direction:column;height:auto;padding:8px 12px;">
                    <span>${v}</span>
                    <span style="font-size:0.62rem;">n=${idx + 1} (${v % 2 === 0 ? 'E' : 'O'})</span>
                  </div>
                `).join('')}
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">How n = ${st.n} Forms from Previous Terms</strong>
                ${seq.length >= 3 ? `${seq[seq.length - 3]} + ${seq[seq.length - 2]} = <strong>${seq[seq.length - 1]}</strong> rhythms of ${st.n} beats (or staircase paths)!` : ''}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Number of Terms / Beats (n = ${st.n})</div>
              <input type="range" min="3" max="12" value="${st.n}" oninput="MathLabCore.act('n',this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'n') st.n = Number(val);
        }
      },

      {
        id: '7.6.5',
        num: '6.5',
        shortTitle: 'Cryptarithms',
        title: '6.5 Digits in Disguise (Cryptarithms)',
        explore: 'Each unique letter represents one hidden digit (0–9). Use addition carry logic to deduce exact digits!',
        keyTerms: 'Cryptarithm, Unique Digit Assignment, Carry Logic.',
        instruction: 'Adjust digits for each letter in the vertical addition until Top + Middle = Bottom with zero leading zeros!',
        supportsUndo: true,
        initState() {
          return { puzIdx: 0, K: 5, H: 1, M: 0, T: 5, U: 1 };
        },
        getReadout(st) {
          if (st.puzIdx === 0) {
            const top = st.K * 10 + 2;
            const bot = st.H * 100 + st.M * 11;
            const ok = top + top === bot && st.K !== st.H && st.K !== st.M && st.H !== st.M && st.H > 0;
            return [{ cls: ok ? 'green' : 'orange', text: `${top} + ${top} = ${top + top} (Target ${bot})` }];
          }
          const sum = st.T * 3;
          const target = st.U * 10 + st.T;
          const ok = sum === target && st.T !== st.U && st.U > 0;
          return [{ cls: ok ? 'green' : 'orange', text: `${st.T}+${st.T}+${st.T} = ${sum} (Target ${target})` }];
        },
        getObservation(st) {
          if (st.puzIdx === 0) {
            return `In K2 + K2 = HMM, ones digit 2 + 2 = 4 forces M = 4! Wait: set M = 4, H = 1, K = 7 → 72 + 72 = 144!`;
          }
          return `In T + T + T = UT, 3 × T ends with digit T! Only T = 0 or T = 5 works; with 2-digit UT (U > 0), T = 5 → 5+5+5 = 15 (U = 1)!`;
        },
        renderStage(st) {
          if (st.puzIdx === 0) {
            const top = st.K * 10 + 2, bot = st.H * 100 + st.M * 11;
            const ok = top + top === bot && new Set([st.K, st.H, st.M, 2]).size === 4 && st.H > 0;
            return `
              <div style="display:flex;flex-direction:column;gap:12px;align-items:center;">
                <div style="background:var(--ml-surface);padding:18px 28px;border-radius:12px;border:1.5px solid ${ok ? 'var(--ml-green)' : 'var(--ml-border)'};font-family:var(--font-mono);font-size:1.35rem;font-weight:800;white-space:pre;line-height:1.5;">   K 2  (${top})
 + K 2  (${top})
--------
 H M M  (${bot})</div>
                <div class="ml-box ${ok ? 'ml-box-green' : 'ml-box-orange'}">${ok ? '✓ Cryptarithm Solved with Distinct Digits!' : 'Adjust K, H, M so Left Sum equals Bottom!'}</div>
              </div>
            `;
          }
          const sum = st.T * 3, bot = st.U * 10 + st.T;
          const ok = sum === bot && st.T !== st.U && st.U > 0;
          return `
            <div style="display:flex;flex-direction:column;gap:12px;align-items:center;">
              <div style="background:var(--ml-surface);padding:18px 28px;border-radius:12px;border:1.5px solid ${ok ? 'var(--ml-green)' : 'var(--ml-border)'};font-family:var(--font-mono);font-size:1.35rem;font-weight:800;white-space:pre;line-height:1.5;">   T  (${st.T})
   T  (${st.T})
 + T  (${st.T})
------
 U T  (${bot})</div>
              <div class="ml-box ${ok ? 'ml-box-green' : 'ml-box-orange'}">${ok ? '✓ Solved: 5 + 5 + 5 = 15!' : 'Try T and U values until T + T + T = UT!'}</div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Puzzle Selector</div>
              <button class="ml-btn ${st.puzIdx === 0 ? 'active' : ''}" onclick="MathLabCore.act('pz',0)">K2 + K2 = HMM</button>
              <button class="ml-btn ${st.puzIdx === 1 ? 'active' : ''}" onclick="MathLabCore.act('pz',1)">T + T + T = UT</button>
            </div>
            <div class="ml-ctrl-group">
              ${st.puzIdx === 0 ? `
                <label style="font-size:0.75rem;">K = ${st.K}<input type="range" min="1" max="9" value="${st.K}" oninput="MathLabCore.act('K',this.value)"></label>
                <label style="font-size:0.75rem;">H = ${st.H}<input type="range" min="1" max="9" value="${st.H}" oninput="MathLabCore.act('H',this.value)"></label>
                <label style="font-size:0.75rem;">M = ${st.M}<input type="range" min="0" max="9" value="${st.M}" oninput="MathLabCore.act('M',this.value)"></label>
              ` : `
                <label style="font-size:0.75rem;">T = ${st.T}<input type="range" min="0" max="9" value="${st.T}" oninput="MathLabCore.act('T',this.value)"></label>
                <label style="font-size:0.75rem;">U = ${st.U}<input type="range" min="1" max="9" value="${st.U}" oninput="MathLabCore.act('U',this.value)"></label>
              `}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pz') st.puzIdx = Number(val);
          else st[name] = Number(val);
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-6', Ch7_6);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_6;
})(typeof window !== 'undefined' ? window : globalThis);
