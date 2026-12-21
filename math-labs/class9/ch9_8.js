/**
 * Class 9 — Part I, Chapter 8: Predicting What Comes Next – Exploring Sequences and Progressions (NCERT Ganita Manjari)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function apTerms(a, d, count) {
    return Array.from({ length: count }, (_, i) => a + i * d);
  }

  function gpTerms(a, r, count) {
    return Array.from({ length: count }, (_, i) => Math.round(a * Math.pow(r, i) * 100) / 100);
  }

  function hanoiMinMoves(n) {
    return Math.pow(2, n) - 1;
  }

  const Ch9_8 = {
    num: 8, displayNum: 8, grade: 9, part: 1,
    title: 'Predicting What Comes Next – Exploring Sequences and Progressions',
    subtitle: 'Generate Arithmetic & Geometric Progressions, explore dot patterns, predict nth terms & solve Tower of Hanoi',
    icon: '🪜',
    apTerms, gpTerms, hanoiMinMoves,
    modules: [
      {
        id: '9.8.1', num: '8.1', shortTitle: 'AP Generator',
        title: '8.1 Arithmetic Progression (AP): Common Difference & General Term',
        explore: 'In an Arithmetic Progression (AP), each step adds a fixed common difference d. The nth term is aₙ = a + (n − 1)d!',
        realWorld: 'Monthly savings increases, theatre row seat counts, and uniform staircases grow linearly by constant difference d.',
        keyTerms: 'First Term (a), Common Difference (d), General Term aₙ = a + (n−1)d.',
        instruction: 'Adjust first term a, difference d, and target index n to see linear growth.',
        initState() { return { a: 3, d: 4, n: 6 }; },
        getReadout(st) {
          const terms = apTerms(st.a, st.d, st.n);
          return [
            { cls: 'blue', text: `a = ${st.a}, d = ${st.d}` },
            { cls: 'green', text: `a_${st.n} = ${terms[st.n - 1]}` }
          ];
        },
        getSteps(st) {
          const terms = apTerms(st.a, st.d, st.n);
          return [
            { title: 'Count Common-Difference Jumps', formula: '(n − 1) steps', sub: `From term 1 to term ${st.n} takes ${st.n - 1} jumps of d = ${st.d}`, result: `${(st.n - 1) * st.d}` },
            { title: 'Add to First Term a', formula: 'aₙ = a + (n − 1)d', sub: `${st.a} + ${st.n - 1} × (${st.d}) = ${st.a} + ${(st.n - 1) * st.d}`, result: `a_${st.n} = ${terms[st.n - 1]}` }
          ];
        },
        getObservation(st) {
          const terms = apTerms(st.a, st.d, st.n);
          return `Sequence: ${terms.join(', ')}. Formula: a_${st.n} = ${st.a} + (${st.n} − 1)×(${st.d}) = ${terms[st.n - 1]}.`;
        },
        renderSVG(st) {
          const terms = apTerms(st.a, st.d, Math.min(8, st.n));
          const maxV = Math.max(10, ...terms.map(Math.abs));
          let out = '';
          terms.forEach((v, i) => {
            const x = 75 + i * 70;
            const h = Math.max(12, Math.round((Math.abs(v) / maxV) * 190));
            const y = 285 - h;
            out += `<rect x="${x}" y="${y}" width="44" height="${h}" rx="6" fill="var(--ml-blue)" fill-opacity="${i === terms.length - 1 ? 0.85 : 0.45}" stroke="var(--ml-blue)" stroke-width="1.6" />`;
            out += `<text x="${x + 22}" y="${y - 8}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">${v}</text>`;
            out += `<text x="${x + 22}" y="308" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ml-sub)">n=${i + 1}</text>`;
          });
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>First Term a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" aria-label="First term a" min="1" max="15" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Common Difference d</span><span class="ml-ctrl-val">${st.d}</span></div>
              <input class="ml-slider" type="range" aria-label="Common difference d" min="-4" max="10" value="${st.d}" oninput="MathLabCore.act('d',this.value)">
              <div class="ml-ctrl-label"><span>Term Index n</span><span class="ml-ctrl-val">${st.n}</span></div>
              <input class="ml-slider" type="range" aria-label="Term index n" min="3" max="8" value="${st.n}" oninput="MathLabCore.act('n',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Find the 10th term of the AP starting at a = 5 with common difference d = 3.',
          type: 'numeric',
          placeholder: 'Enter a₁₀...',
          hint: 'Use a₁₀ = 5 + (10 − 1) × 3.',
          verify(st, ans) {
            return Number(ans) === 32
              ? { ok: true, msg: 'Exact! 5 + 9 × 3 = 32.' }
              : { ok: false, msg: 'Check: a + (n − 1)d = 5 + 9×3.' };
          }
        }
      },

      {
        id: '9.8.2', num: '8.2', shortTitle: 'AP vs GP Growth',
        title: '8.2 Comparing Additive (AP) vs Multiplicative (GP) Progressions',
        explore: 'Compare an Arithmetic Progression (+d each step) against a Geometric Progression (×r each step). Notice multiplicative growth quickly overtakes additive growth!',
        realWorld: 'Simple interest (+fixed amount) follows an AP, whereas compound interest and viral spread (×factor) follow a GP.',
        keyTerms: 'Arithmetic (+d), Geometric (×r), Ratio r, Exponential Overtake.',
        instruction: 'Adjust difference d and ratio r to find the term where the GP overtakes the AP.',
        initState() { return { a: 2, d: 5, r: 2, count: 6 }; },
        getReadout(st) {
          const ap = apTerms(st.a, st.d, st.count);
          const gp = gpTerms(st.a, st.r, st.count);
          return [
            { cls: 'blue', text: `AP[${st.count}] = ${ap[st.count - 1]}` },
            { cls: 'orange', text: `GP[${st.count}] = ${gp[st.count - 1]}` }
          ];
        },
        getSteps(st) {
          const a = 2, d = 3, r = 2;
          const apN = a + (st.count - 1) * d;
          const gpN = a * Math.pow(r, st.count - 1);
          return [
            { title: '1. Arithmetic Progression (Constant Difference +d)', formula: `AP[${st.count}] = ${a} + (${st.count} − 1)×${d} = ${apN}`, sub: 'Linear growth adds the exact same step d each term.', result: `AP = ${apN}` },
            { title: '2. Geometric Progression (Constant Ratio ×r)', formula: `GP[${st.count}] = ${a} × ${r}^(${st.count} − 1) = ${gpN}`, sub: 'Exponential multiplication rapidly overtakes linear AP growth!', result: `GP = ${gpN}` }
          ];
        },
        getObservation(st) {
          const ap = apTerms(st.a, st.d, st.count);
          const gp = gpTerms(st.a, st.r, st.count);
          return `AP: [${ap.join(', ')}] vs GP: [${gp.join(', ')}]. Notice GP multiplies by ${st.r} every step while AP adds ${st.d}.`;
        },
        renderStage(st) {
          const ap = apTerms(st.a, st.d, st.count);
          const gp = gpTerms(st.a, st.r, st.count);
          return `
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Term n</th>${ap.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead>
                <tbody>
                  <tr><td><strong>AP (+${st.d})</strong></td>${ap.map(v => `<td class="num">${v}</td>`).join('')}</tr>
                  <tr><td><strong>GP (×${st.r})</strong></td>${gp.map(v => `<td class="num" style="color:var(--ml-orange);">${v}</td>`).join('')}</tr>
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>AP Difference d</span><span class="ml-ctrl-val">+${st.d}</span></div>
              <input class="ml-slider" type="range" aria-label="AP difference" min="1" max="15" value="${st.d}" oninput="MathLabCore.act('d',this.value)">
              <div class="ml-ctrl-label"><span>GP Ratio r</span><span class="ml-ctrl-val">×${st.r}</span></div>
              <input class="ml-slider" type="range" aria-label="GP ratio" min="2" max="4" value="${st.r}" oninput="MathLabCore.act('r',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'In the GP 3, 6, 12, 24, ... (a = 3, r = 2), what is the 6th term?',
          type: 'numeric',
          placeholder: 'Enter 6th term...',
          hint: 'Use a × r⁵ = 3 × 2⁵ = 3 × 32.',
          verify(st, ans) {
            return Number(ans) === 96
              ? { ok: true, msg: 'Correct! 3 × 32 = 96.' }
              : { ok: false, msg: 'Double 24 → 48 (5th) → ? (6th)!' };
          }
        }
      },

      {
        id: '9.8.3', num: '8.3', shortTitle: 'Visual Patterns',
        title: '8.3 Triangular, Square & Hexagonal Visual Sequences',
        explore: 'Observe how geometric dot arrays build famous sequences: Triangular numbers Tₙ = n(n+1)/2, Square numbers n², and Centered Hexagonal numbers!',
        realWorld: 'Stacking billiard balls, bowling pins, and round-robin tournament handshake counts follow Triangular numbers.',
        keyTerms: 'Triangular Numbers n(n+1)/2, Square Numbers n², Second Differences.',
        instruction: 'Switch pattern families and step index n from 1 to 7.',
        initState() { return { kind: 'tri', n: 5 }; },
        valOf(kind, n) {
          if (kind === 'sq') return n * n;
          if (kind === 'hex') return 3 * n * (n - 1) + 1;
          return (n * (n + 1)) / 2;
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Step n = ${st.n}` },
            { cls: 'green', text: `Dots = ${this.valOf(st.kind, st.n)}` }
          ];
        },
        getObservation(st) {
          const val = this.valOf(st.kind, st.n);
          return st.kind === 'tri'
            ? `Triangular T_${st.n} = 1 + 2 + ... + ${st.n} = ${val} dots.`
            : st.kind === 'sq'
              ? `Square S_${st.n} = ${st.n}² = ${val} dots.`
              : `Centered Hexagonal H_${st.n} = 3n(n−1) + 1 = ${val} dots!`;
        },
        renderSVG(st) {
          let out = '';
          if (st.kind === 'tri') {
            for (let r = 1; r <= st.n; r++) {
              for (let c = 0; c < r; c++) {
                const x = 340 + (c - (r - 1) / 2) * 32;
                const y = 75 + (r - 1) * 32;
                out += `<circle cx="${x}" cy="${y}" r="10" fill="${r === st.n ? 'var(--ml-orange)' : 'var(--ml-blue)'}" />`;
              }
            }
          } else {
            const cols = st.n;
            for (let r = 0; r < cols; r++) {
              for (let c = 0; c < cols; c++) {
                const x = 340 + (c - (cols - 1) / 2) * 32;
                const y = 75 + r * 32;
                out += `<circle cx="${x}" cy="${y}" r="10" fill="${r === cols - 1 || c === cols - 1 ? 'var(--ml-orange)' : 'var(--ml-green)'}" />`;
              }
            }
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn ${st.kind === 'tri' ? 'active' : ''}" onclick="MathLabCore.act('kind','tri')">Triangular</button>
                <button class="ml-btn ${st.kind === 'sq' ? 'active' : ''}" onclick="MathLabCore.act('kind','sq')">Square</button>
              </div>
              <div class="ml-ctrl-label"><span>Step n</span><span class="ml-ctrl-val">${st.n}</span></div>
              <input class="ml-slider" type="range" aria-label="Step n" min="1" max="8" value="${st.n}" oninput="MathLabCore.act('n',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = name === 'kind' ? val : Number(val); },
        challenge: {
          prompt: 'How many total handshakes occur when 8 students each shake hands with every other student once (T₇)?',
          type: 'numeric',
          placeholder: 'Enter T₇...',
          hint: 'T₇ = 7 × 8 / 2.',
          verify(st, ans) {
            return Number(ans) === 28
              ? { ok: true, msg: 'Exact! T₇ = 7 × 8 / 2 = 28 handshakes.' }
              : { ok: false, msg: 'Compute 1 + 2 + 3 + 4 + 5 + 6 + 7!' };
          }
        }
      },

      {
        id: '9.8.4', num: '8.4', shortTitle: 'Tower of Hanoi',
        title: '8.4 Tower of Hanoi Recursive Sequence: T(n) = 2ⁿ − 1',
        explore: 'Move all disks from Peg A to Peg C without ever placing a larger disk onto a smaller one! Moving n disks takes T(n−1) + 1 + T(n−1) = 2ⁿ − 1 minimum moves.',
        realWorld: 'Recursive call trees and backup rotation schedules follow T(n) = 2ⁿ − 1 recurrence patterns.',
        keyTerms: 'Recurrence T(n) = 2T(n−1) + 1, Closed Form 2ⁿ − 1.',
        instruction: 'Click a Peg to pick up its top disk, then click a destination Peg to move it!',
        initState() { return { n: 3, pegs: [[3, 2, 1], [], []], selected: null, moves: 0, msg: '' }; },
        getReadout(st) {
          const won = st.pegs[2].length === st.n;
          return [
            { cls: 'blue', text: `Disks n = ${st.n}` },
            { cls: won ? 'green' : 'orange', text: `Moves: ${st.moves} (Minimum = ${hanoiMinMoves(st.n)})` }
          ];
        },
        getSteps(st) {
          const minM = Math.pow(2, st.n) - 1;
          return [
            { title: '1. Apply Recursive Tower of Hanoi Formula', formula: `M(n) = 2·M(n−1) + 1  ⇒  M(${st.n}) = 2^${st.n} − 1 = ${minM}`, sub: `Move top ${st.n - 1} disks to spare peg (${Math.pow(2, st.n - 1) - 1} moves), move largest disk (+1), move ${st.n - 1} back.`, result: `Min = ${minM}` },
            { title: '2. Track Current Player Efficiency', formula: `Your Moves = ${st.moves} vs Optimal = ${minM}`, sub: 'Doubling plus 1 solves every Tower size cleanly!', result: `${st.moves}/${minM}` }
          ];
        },
        getObservation(st) {
          if (st.pegs[2].length === st.n) return `Solved ${st.n}-disk Tower in ${st.moves} moves (optimal = ${hanoiMinMoves(st.n)})!`;
          return st.msg || `To move ${st.n} disks: move top ${st.n - 1} to Peg B, move largest to Peg C, then move ${st.n - 1} onto C → 2^${st.n} − 1 = ${hanoiMinMoves(st.n)} moves.`;
        },
        renderStage(st) {
          const names = ['Peg A', 'Peg B', 'Peg C'];
          return `
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">
              ${st.pegs.map((peg, idx) => `
                <button class="ml-box ${st.selected === idx ? 'ml-box-orange' : 'ml-box-blue'}" style="min-height:175px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;cursor:pointer;" onclick="MathLabCore.act('peg', ${idx})">
                  ${[...peg].reverse().map(d => `<div style="width:${34 + d * 22}px;height:20px;border-radius:6px;background:var(--ml-cyan);color:#050a14;font-weight:800;font-size:0.75rem;display:flex;align-items:center;justify-content:center;">${d}</div>`).join('')}
                  <div style="width:100%;height:4px;background:var(--ml-sub);border-radius:2px;margin-top:4px;"></div>
                  <strong style="font-size:0.78rem;">${names[idx]}${st.selected === idx ? ' (Selected)' : ''}</strong>
                </button>
              `).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Disk Count</div>
              <div class="ml-btn-row">
                ${[2, 3, 4].map(k => `<button class="ml-btn ${st.n === k ? 'active' : ''}" onclick="MathLabCore.act('setN',${k})">${k} Disks</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          st.msg = '';
          if (name === 'setN') {
            st.n = Number(val);
            st.pegs = [Array.from({ length: st.n }, (_, i) => st.n - i), [], []];
            st.selected = null; st.moves = 0;
            return;
          }
          if (name === 'peg') {
            const p = Number(val);
            if (st.selected === null) {
              if (st.pegs[p].length > 0) st.selected = p;
            } else if (st.selected === p) {
              st.selected = null;
            } else {
              const from = st.pegs[st.selected], to = st.pegs[p];
              const disk = from[from.length - 1];
              if (to.length > 0 && to[to.length - 1] < disk) {
                st.msg = 'Invalid move! Cannot place a larger disk on a smaller disk.';
              } else {
                to.push(from.pop());
                st.moves += 1;
              }
              st.selected = null;
            }
          }
        },
        challenge: {
          prompt: 'Move all 3 disks from Peg A to Peg C cleanly, or compute minimum moves for 5 disks (2⁵ − 1).',
          type: 'state',
          hint: 'With 3 disks, minimum moves is 7! Move disk 1 to C, disk 2 to B, disk 1 to B, disk 3 to C...',
          verify(st) {
            return st.pegs[2].length === st.n
              ? { ok: true, msg: `Tower solved in ${st.moves} moves!` }
              : { ok: false, msg: `Peg C currently holds ${st.pegs[2].length} of ${st.n} disks.` };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-8', Ch9_8);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_8;
})(typeof window !== 'undefined' ? window : globalThis);
