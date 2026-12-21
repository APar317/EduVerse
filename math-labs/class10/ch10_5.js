/**
 * Class 10 — Part I, Chapter 5: Arithmetic Progressions (CBSE/NCERT)
 * 5 Interactive Labs: Sequence Pattern, Common Difference, nth Term, Visual Gauss Sum Sₙ & Real-Life AP
 */
(function (global) {
  'use strict';

  const Ch10_5 = {
    num: 5, displayNum: 5, grade: 10, part: 1,
    title: 'Arithmetic Progressions',
    subtitle: 'Constant Difference d, General Term aₙ = a + (n − 1)d, Gauss Pairing Visualisation Sₙ & Seating / Savings Apps',
    icon: '🪜',
    modules: [
      {
        id: '10.5.1', num: '5.1', shortTitle: 'Sequence Pattern',
        title: '5.1 Sequence Pattern Explorer & Predicting Missing Terms',
        explore: 'An Arithmetic Progression (AP) starts at first term a and adds the exact same fixed difference d (positive, zero, or negative!) at every single step.',
        keyTerms: 'First Term (a), Common Difference (d), Finite vs Infinite AP.',
        instruction: 'Adjust first term a and common difference d (try negative or 0!) and inspect generated tiles and stair steps.',
        formulas: [
          { eq: 'a, a + d, a + 2d, a + 3d, ...', vars: 'a = first term, d = common difference', condition: 'd > 0 increases, d < 0 decreases, d = 0 stays constant', example: 'a = 10, d = −3 gives 10, 7, 4, 1, −2, ...' }
        ],
        initState() { return { a: 4, d: 3, count: 6 }; },
        getReadout(st) {
          const terms = Array.from({ length: st.count }, (_, i) => st.a + i * st.d);
          return [
            { cls: 'blue', text: `AP: ${terms.join(', ')}...` },
            { cls: 'green', text: `a = ${st.a}, d = ${st.d >= 0 ? '+' + st.d : st.d}` }
          ];
        },
        getSteps(st) {
          const terms = Array.from({ length: st.count }, (_, i) => st.a + i * st.d);
          return [
            { title: '1. Start at First Term a₁', formula: `a₁ = ${st.a}`, sub: 'Every step forward shifts by exact constant d.', result: `${st.a}` },
            { title: '2. Generate Successive Terms Using aₖ₊₁ = aₖ + d', formula: terms.join(' → '), sub: `Next hidden term a${st.count + 1} = ${terms[terms.length - 1]} + (${st.d}) = ${st.a + st.count * st.d}.`, result: `a${st.count + 1} = ${st.a + st.count * st.d}` }
          ];
        },
        getObservation(st) { return st.d === 0 ? 'With d = 0, a constant list like 5, 5, 5... IS still a valid AP!' : `Adding d = ${st.d} creates a strictly ${st.d > 0 ? 'rising' : 'falling'} linear staircase.`; },
        renderSVG(st) {
          const terms = Array.from({ length: st.count }, (_, i) => st.a + i * st.d);
          const maxAbs = Math.max(10, ...terms.map(t => Math.abs(t)));
          const barW = 72;
          return terms.map((v, i) => {
            const x = 70 + i * 94;
            const h = Math.max(12, Math.round((Math.abs(v) / maxAbs) * 140));
            const y = v >= 0 ? 250 - h : 250;
            return `
              <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="6" fill="${v >= 0 ? 'var(--ml-blue-soft)' : 'var(--ml-orange-soft)'}" stroke="${v >= 0 ? 'var(--ml-blue)' : 'var(--ml-orange)'}" stroke-width="2" />
              <text x="${x + barW / 2}" y="${v >= 0 ? y - 8 : y + h + 16}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">a${i + 1}=${v}</text>
            `;
          }).join('') + `<line x1="40" y1="250" x2="640" y2="250" stroke="var(--ml-sub)" stroke-width="1.5" />`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>First Term a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="-10" max="15" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Common Difference d</span><span class="ml-ctrl-val">${st.d}</span></div>
              <input class="ml-slider" type="range" min="-6" max="8" value="${st.d}" oninput="MathLabCore.act('d',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Find the missing middle term x so that 2, x, 26 forms a valid Arithmetic Progression.',
          type: 'numeric',
          hint: 'In an AP, x − 2 = 26 − x ⇒ 2x = 28.',
          verify(st, ans) {
            return Number(ans) === 14
              ? { ok: true, msg: 'Exact! Arithmetic mean (2 + 26)/2 = 14 gives constant difference d = +12.' }
              : { ok: false, msg: 'Middle term in an AP equals the average of neighbours: (2 + 26) ÷ 2 = 14.' };
          }
        }
      },

      {
        id: '10.5.2', num: '5.2', shortTitle: 'Common Difference d',
        title: '5.2 Common Difference Laboratory: Checking Constant d = aₖ₊₁ − aₖ',
        explore: 'A list is an AP ONLY when EVERY consecutive difference aₖ₊₁ − aₖ equals the EXACT same constant d! Test real APs vs non-APs.',
        keyTerms: 'Consecutive Difference d = a₂ − a₁, Testing AP Validity.',
        instruction: 'Select lists or tweak the 4th term to watch whether all gaps remain identical.',
        formulas: [
          { eq: 'd = aₖ₊₁ − aₖ  (must be constant ∀ k ≥ 1)', vars: 'aₖ = kth term', condition: 'Even 1 mismatch breaks AP property!', example: '√2, √8 (=2√2), √18 (=3√2) IS an AP with d = √2!' }
        ],
        initState() { return { arr: [5, 11, 17, 23] }; },
        getReadout(st) {
          const diffs = [st.arr[1] - st.arr[0], st.arr[2] - st.arr[1], st.arr[3] - st.arr[2]];
          const isAp = diffs[0] === diffs[1] && diffs[1] === diffs[2];
          return [
            { cls: 'blue', text: `Gaps: ${diffs.join(', ')}` },
            { cls: isAp ? 'green' : 'rose', text: isAp ? `Valid AP (d = ${diffs[0]}) ✓` : 'NOT an AP (Gaps Differ!)' }
          ];
        },
        getSteps(st) {
          const d1 = st.arr[1] - st.arr[0], d2 = st.arr[2] - st.arr[1], d3 = st.arr[3] - st.arr[2];
          const ok = d1 === d2 && d2 === d3;
          return [
            { title: '1. Subtract Every Previous Term From Next Term', formula: `a₂−a₁=${d1},   a₃−a₂=${d2},   a₄−a₃=${d3}`, sub: 'Always compute (NEXT − PREVIOUS) so decreasing lists show negative d!', result: `[${d1}, ${d2}, ${d3}]` },
            { title: '2. Verify Equality Across All Pairs', formula: ok ? `${d1} = ${d2} = ${d3} ⇒ Constant d = ${d1}` : 'Differences differ ⇒ Not an AP', sub: 'Two equal gaps alone are not enough — check ALL terms!', result: ok ? 'AP ✓' : 'Non-AP' }
          ];
        },
        getObservation(st) { return this.getReadout(st)[1].text; },
        renderStage(st) {
          const diffs = [st.arr[1] - st.arr[0], st.arr[2] - st.arr[1], st.arr[3] - st.arr[2]];
          return `
            <div style="display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;">
              ${st.arr.map((v, i) => `
                <div class="ml-box ml-box-blue" style="min-width:74px;text-align:center;">
                  <div style="font-size:0.7rem;">a${i + 1}</div>
                  <div style="font-size:1.25rem;font-weight:800;">${v}</div>
                </div>
                ${i < 3 ? `<div style="font-weight:800;color:${diffs[i] === diffs[0] ? 'var(--ml-green)' : 'var(--ml-rose)'};">→ (${diffs[i] >= 0 ? '+' + diffs[i] : diffs[i]}) →</div>` : ''}
              `).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Adjust a₄</span><span class="ml-ctrl-val">${st.arr[3]}</span></div>
              <input class="ml-slider" type="range" min="15" max="30" value="${st.arr[3]}" oninput="MathLabCore.act('a4',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[5,11,17,23])">Valid AP (+6)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[10,6,2,-2])">Negative AP (−4)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[2,4,8,16])">Geometric (NOT AP)</button>
            </div>
          `;
        },
        action(st, n, v) { if (n === 'a4') st.arr[3] = Number(v); else st.arr = v.slice(); },
        challenge: {
          prompt: 'Find the common difference d of the descending AP: 3, 1, −1, −3, ...',
          type: 'numeric',
          hint: 'Use a₂ − a₁ = 1 − 3 (NOT 3 − 1!).',
          verify(st, ans) {
            return Number(ans) === -2
              ? { ok: true, msg: 'Exact! d = 1 − 3 = −2.' }
              : { ok: false, msg: 'Sign trap: d = a₂ − a₁ = 1 − 3 = −2 (negative because terms decrease!).' };
          }
        }
      },

      {
        id: '10.5.3', num: '5.3', shortTitle: 'nth Term Formula',
        title: '5.3 nth Term Visualiser: aₙ = a + (n − 1)d',
        explore: 'Why (n − 1) instead of n? Reaching term 1 needs 0 jumps; term 2 needs 1 jump; term n takes (n − 1) jumps of size d from a!',
        keyTerms: 'General Term aₙ, Jump Count (n − 1), Inverse Solve for n.',
        instruction: 'Vary a, d, and term index n to see exact (n − 1) jumps and intermediate arithmetic.',
        formulas: [
          { eq: 'aₙ = a + (n − 1) d', vars: 'a = first term, d = difference, n = term position (n ≥ 1)', condition: 'If solving for n, valid AP membership requires POSITIVE INTEGER n!', example: 'AP 2, 7, 12... → a₁₀ = 2 + (10 − 1)(5) = 2 + 45 = 47' }
        ],
        initState() { return { a: 2, d: 5, n: 10 }; },
        getReadout(st) {
          const an = st.a + (st.n - 1) * st.d;
          return [
            { cls: 'blue', text: `Term n = ${st.n} (${st.n - 1} jumps of ${st.d})` },
            { cls: 'green', text: `a${st.n} = ${an}` }
          ];
        },
        getSteps(st) {
          const jumps = st.n - 1, delta = jumps * st.d, an = st.a + delta;
          return [
            { title: '1. Count Gaps After a₁', formula: `Jumps = n − 1 = ${st.n} − 1 = ${jumps}`, sub: `The first term needs 0 jumps, so term ${st.n} sits ${jumps} step(s) past ${st.a}.`, result: `${jumps} jumps` },
            { title: '2. Substitute Into aₙ = a + (n − 1)d', formula: `a${st.n} = ${st.a} + ${jumps}×(${st.d}) = ${st.a} + (${delta}) = ${an}`, sub: 'Multiply (n−1)×d BEFORE adding first term a!', result: `a${st.n} = ${an}` }
          ];
        },
        getObservation(st) { return `Term #${st.n} adds exactly ${st.n - 1} copies of d (${(st.n - 1) * st.d}) onto starting value ${st.a}.`; },
        renderStage(st) {
          const an = st.a + (st.n - 1) * st.d;
          return `<div class="ml-box ml-box-blue" style="text-align:center;"><strong class="ml-box-lbl">General Term Decomposition</strong><div style="font-size:1.1rem;font-weight:800;margin:6px 0;">a_${st.n} = ${st.a} + (${st.n} − 1) × (${st.d}) = ${st.a} + ${(st.n - 1) * st.d} = <span style="color:var(--ml-green);font-size:1.35rem;">${an}</span></div></div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>First Term a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="-5" max="20" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Difference d</span><span class="ml-ctrl-val">${st.d}</span></div>
              <input class="ml-slider" type="range" min="-5" max="10" value="${st.d}" oninput="MathLabCore.act('d',this.value)">
              <div class="ml-ctrl-label"><span>Term Index n</span><span class="ml-ctrl-val">${st.n}</span></div>
              <input class="ml-slider" type="range" min="1" max="25" value="${st.n}" oninput="MathLabCore.act('n',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Which term number n of AP 3, 8, 13, 18, ... equals 78?',
          type: 'numeric',
          hint: 'Solve 3 + (n − 1)×5 = 78 ⇒ 5(n − 1) = 75.',
          verify(st, ans) {
            return Number(ans) === 16
              ? { ok: true, msg: 'Exact! n − 1 = 15 ⇒ n = 16th term!' }
              : { ok: false, msg: 'Notice (78 − 3)/5 = 15 is (n − 1) jumps, so add +1 to get n = 16!' };
          }
        }
      },

      {
        id: '10.5.4', num: '5.4', shortTitle: 'Sum Sₙ (Gauss Pairing)',
        title: '5.4 Sum of First n Terms: Visual Gauss Reverse Pairing',
        explore: 'Why does Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)? Writing S forwards AND backwards pairs every first + last term into an identical constant sum (a + l) — turning n unequal tiles into an n × (a + l) rectangle of area 2·Sₙ!',
        keyTerms: 'Reverse Pairing Proof, Sₙ = n/2(a + l), Sₙ = n/2[2a + (n − 1)d].',
        instruction: 'Adjust a, d, n and see how forward S + reverse S forms equal column sums (a + l)!',
        formulas: [
          { eq: 'Sₙ = (n / 2)[2a + (n − 1)d] = (n / 2)(a + l)', vars: 'a = first, l = nth term, n = count', condition: 'Use (n/2)(a+l) when last term l is given directly', example: 'Sum 1+2+...+100 = (100/2)(1+100) = 50 × 101 = 5050' }
        ],
        initState() { return { a: 2, d: 2, n: 6 }; },
        getReadout(st) {
          const l = st.a + (st.n - 1) * st.d;
          const sn = (st.n / 2) * (st.a + l);
          return [
            { cls: 'blue', text: `Last Term l = ${l}` },
            { cls: 'orange', text: `Pair Sum a + l = ${st.a + l}` },
            { cls: 'green', text: `S${st.n} = ${sn}` }
          ];
        },
        getSteps(st) {
          const l = st.a + (st.n - 1) * st.d;
          const pair = st.a + l;
          const dbl = st.n * pair;
          const sn = dbl / 2;
          return [
            { title: '1. Find Last Term l = a + (n − 1)d', formula: `l = ${st.a} + (${st.n} − 1)×(${st.d}) = ${l}`, sub: 'First compute end term or substitute 2a + (n−1)d directly.', result: `l = ${l}` },
            { title: '2. Pair Forward & Reversed AP Columns (2 × Sₙ)', formula: `Every Pair = a + l = ${st.a} + ${l} = ${pair}  (${st.n} columns = ${dbl})`, sub: 'As forward terms grow by +d, reversed terms shrink by −d, locking column sums identical!', result: `2·Sₙ = ${dbl}` },
            { title: '3. Halve Rectangle Total to Obtain Sₙ', formula: `S${st.n} = (${st.n} / 2) × (${pair}) = ${sn}`, sub: 'Dividing by 2 gives the exact sum of the original AP.', result: `S${st.n} = ${sn}` }
          ];
        },
        getObservation(st) {
          const l = st.a + (st.n - 1) * st.d;
          return `Every forward + reverse column adds to ${st.a} + ${l} = ${st.a + l}! Multiply by ${st.n} columns and divide by 2 → ${(st.n * (st.a + l)) / 2}.`;
        },
        renderStage(st) {
          const fwd = Array.from({ length: st.n }, (_, i) => st.a + i * st.d);
          const rev = fwd.slice().reverse();
          return `
            <div style="overflow-x:auto;">
              <div style="display:grid;grid-template-columns:repeat(${st.n}, minmax(52px, 1fr));gap:6px;text-align:center;font-size:0.78rem;">
                ${fwd.map((v, i) => `
                  <div class="ml-box ml-box-blue" style="padding:6px;">
                    <div style="font-weight:800;">${v}</div>
                    <div style="color:var(--ml-orange);font-weight:800;">+${rev[i]}</div>
                    <div style="border-top:1px solid var(--ml-border);margin-top:3px;padding-top:2px;color:var(--ml-green);font-weight:800;">= ${v + rev[i]}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="1" max="10" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>d</span><span class="ml-ctrl-val">${st.d}</span></div>
              <input class="ml-slider" type="range" min="1" max="6" value="${st.d}" oninput="MathLabCore.act('d',this.value)">
              <div class="ml-ctrl-label"><span>n terms</span><span class="ml-ctrl-val">${st.n}</span></div>
              <input class="ml-slider" type="range" min="2" max="10" value="${st.n}" oninput="MathLabCore.act('n',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Compute the sum of the first 20 positive odd integers (1 + 3 + 5 + ... + 39).',
          type: 'numeric',
          hint: 'Use S₂₀ = (20/2)(1 + 39) = 10 × 40 (Notice sum of first n odds = n²!).',
          verify(st, ans) {
            return Number(ans) === 400
              ? { ok: true, msg: 'Exact! (20/2)(1 + 39) = 10 × 40 = 400 = 20²!' }
              : { ok: false, msg: 'Wait: 20th odd number is 39, so S₂₀ = 10 × (1 + 39) = 400.' };
          }
        }
      },

      {
        id: '10.5.5', num: '5.5', shortTitle: 'Real-Life AP App',
        title: '5.5 Real-Life AP Models (Stacked Logs, Seating & Savings)',
        explore: 'Identify a, d, n or Sₙ carefully from real NCERT stories — avoiding the classic trap of solving backwards for log stack rows!',
        keyTerms: 'Stacked Logs (Decreasing d = −1), Quadratic Check on n.',
        instruction: 'Inspect real-life AP setups and verify why impossible row roots are rejected.',
        formulas: [
          { eq: 'Stacked Logs: Sₙ = 200, a = 20, d = −1 ⇒ n = 16 rows', vars: 'Reject root n = 25 (would require negative logs!)', condition: 'Always check aₙ > 0 for physical stacks', example: 'a₁₆ = 20 + 15(−1) = 5 logs in top row; a₂₅ = −4 impossible' }
        ],
        initState() { return { app: 'logs' }; },
        apps: {
          logs: { title: '200 Stacked Logs (20 bottom, 19 next, 18 next...)', calc: 'n/2[40 + (n−1)(−1)] = 200 ⇒ n² − 41n + 400 = 0 ⇒ n = 16 or n = 25. Check top row a₁₆ = 5 (>0 ✓) vs a₂₅ = −4 (✗)!', out: '16 Rows • Top row has 5 logs' },
          salary: { title: 'Subba Rao Salary (Start ₹5000, +₹200/yr → ₹7000?)', calc: '5000 + (n − 1)(200) = 7000 ⇒ 200(n − 1) = 2000 ⇒ n = 11th year', out: 'Reached ₹7000 in 11th Year' },
          potato: { title: 'NCERT Potato Race (1st bucket 5m away, +3m apart, 10 potatoes)', calc: 'Round trips: 10, 16, 22, ... (a=10, d=6, n=10) ⇒ S₁₀ = 5[20 + 9×6] = 370 m', out: 'Total Distance Run = 370 m' }
        },
        getReadout(st) { const p = this.apps[st.app]; return [{ cls: 'blue', text: p.title }, { cls: 'green', text: p.out }]; },
        getSteps(st) { const p = this.apps[st.app]; return [{ title: '1. Identify AP Quantities & Solve', formula: p.calc, sub: 'Always verify sign/positivity of final term aₙ.', result: p.out }]; },
        getObservation(st) { return this.apps[st.app].out; },
        renderStage(st) { const p = this.apps[st.app]; return `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">${p.title}</strong><div style="margin-top:4px;">${p.calc}</div><div style="margin-top:6px;color:var(--ml-green);font-weight:800;">Result: ${p.out}</div></div>`; },
        renderControls(st) {
          return `<div class="ml-ctrl-group">
            <button class="ml-btn ${st.app === 'logs' ? 'active' : ''}" onclick="MathLabCore.act('app','logs')">NCERT 200 Stacked Logs</button>
            <button class="ml-btn ${st.app === 'salary' ? 'active' : ''}" onclick="MathLabCore.act('app','salary')">Annual Increment AP</button>
            <button class="ml-btn ${st.app === 'potato' ? 'active' : ''}" onclick="MathLabCore.act('app','potato')">NCERT Potato Race</button>
          </div>`;
        },
        action(st, n, v) { st[n] = v; },
        challenge: {
          prompt: 'In the NCERT 200 Stacked Logs problem (20 bottom, −1 per row), quadratic solving gives n = 16 and n = 25. How many rows high is the actual stack?',
          type: 'numeric',
          hint: 'At n = 25, a₂₅ = 20 + 24(−1) = −4 logs (impossible!).',
          verify(st, ans) {
            return Number(ans) === 16
              ? { ok: true, msg: 'Exact! 16 rows high with 5 logs in top row; n = 25 gives negative logs.' }
              : { ok: false, msg: 'Always verify last term aₙ ≥ 0: for n=25, top row would be −4 logs, so only n = 16 is valid!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-5', Ch10_5);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_5;
})(typeof window !== 'undefined' ? window : globalThis);
