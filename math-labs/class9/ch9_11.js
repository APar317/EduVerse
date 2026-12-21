/**
 * Class 9 — Part II, Chapter 11: The World of Algorithms (NCERT Ganita Manjari)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function euclidSteps(a, b) {
    let x = Math.max(1, Math.abs(Math.trunc(a)));
    let y = Math.max(1, Math.abs(Math.trunc(b)));
    if (x < y) { const t = x; x = y; y = t; }
    const steps = [];
    while (y !== 0 && steps.length < 20) {
      const q = Math.floor(x / y), r = x % y;
      steps.push({ a: x, b: y, q, r });
      x = y; y = r;
    }
    return { gcd: x, steps };
  }

  function findDivisors(n) {
    const x = Math.max(1, Math.trunc(n));
    const small = [], large = [];
    for (let i = 1; i * i <= x; i++) {
      if (x % i === 0) {
        small.push(i);
        if (i !== x / i) large.unshift(x / i);
      }
    }
    return small.concat(large);
  }

  const Ch9_11 = {
    num: 11, displayNum: 11, grade: 9, part: 2,
    title: 'The World of Algorithms',
    subtitle: 'Order step-by-step instructions, debug broken recipes, trace √N divisor loops & run Euclid’s GCD algorithm',
    icon: '⚙️',
    euclidSteps, findDivisors,
    modules: [
      {
        id: '9.11.1', num: '11.1', shortTitle: 'Order & Debug Steps',
        title: '11.1 Ordering & Debugging a Step-by-Step Swap Algorithm',
        explore: 'In an algorithm, step order matters! To swap values inside boxes A and B without overwriting one, you MUST save A into Temp first.',
        realWorld: 'Sorting lists, banking transfers, and traffic controllers fail immediately if steps run out of order.',
        keyTerms: 'Algorithm, Sequence Order, Temporary Variable, Pre-condition.',
        instruction: 'Reorder the 3 steps using Move Up/Down, then click Execute Trace to verify A and B swap cleanly!',
        initState() { return { order: [1, 0, 2], a0: 15, b0: 42 }; },
        stepsList: [
          '1. Temp ← A (Save original A)',
          '2. A ← B (Copy B into A)',
          '3. B ← Temp (Restore saved A into B)'
        ],
        runOrder(st) {
          let A = st.a0, B = st.b0, Temp = null;
          st.order.forEach(id => {
            if (id === 0) Temp = A;
            else if (id === 1) A = B;
            else if (id === 2) B = Temp;
          });
          return { A, B, Temp };
        },
        getReadout(st) {
          const r = this.runOrder(st);
          const ok = r.A === st.b0 && r.B === st.a0;
          return [
            { cls: 'blue', text: `Start: A=${st.a0}, B=${st.b0}` },
            { cls: ok ? 'green' : 'rose', text: `End: A=${r.A}, B=${r.B} (${ok ? 'SWAPPED!' : 'BROKEN!'})` }
          ];
        },
        getObservation(st) {
          const r = this.runOrder(st);
          return (r.A === st.b0 && r.B === st.a0)
            ? 'Correct sequence! Saving A in Temp prevents A ← B from losing original A.'
            : `Order [${st.order.map(x => x + 1).join(' → ')}] overwrote a value (${r.A}, ${r.B})! Fix the sequence.`;
        },
        renderStage(st) {
          return `
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${st.order.map((stepId, pos) => `
                <div class="ml-box ml-box-blue" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <strong>Step ${pos + 1}: ${this.stepsList[stepId]}</strong>
                  <div style="display:flex;gap:5px;">
                    <button class="ml-btn" ${pos === 0 ? 'disabled' : ''} onclick="MathLabCore.act('up',${pos})">↑</button>
                    <button class="ml-btn" ${pos === 2 ? 'disabled' : ''} onclick="MathLabCore.act('dn',${pos})">↓</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Initial A</span><span class="ml-ctrl-val">${st.a0}</span></div>
              <input class="ml-slider" type="range" aria-label="Initial A" min="1" max="50" value="${st.a0}" oninput="MathLabCore.act('a0',this.value)">
              <div class="ml-ctrl-label"><span>Initial B</span><span class="ml-ctrl-val">${st.b0}</span></div>
              <input class="ml-slider" type="range" aria-label="Initial B" min="1" max="50" value="${st.b0}" oninput="MathLabCore.act('b0',this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          const i = Number(val);
          if (name === 'up' && i > 0) [st.order[i - 1], st.order[i]] = [st.order[i], st.order[i - 1]];
          else if (name === 'dn' && i < 2) [st.order[i + 1], st.order[i]] = [st.order[i], st.order[i + 1]];
          else st[name] = i;
        },
        challenge: {
          prompt: 'Arrange the 3 swap steps in the exact order so A and B exchange values without losing data!',
          type: 'state',
          hint: 'Temp ← A must happen BEFORE A ← B!',
          verify(st) {
            return st.order.join(',') === '0,1,2'
              ? { ok: true, msg: 'Algorithm verified! Temp ← A, A ← B, B ← Temp swaps cleanly.' }
              : { ok: false, msg: 'A value was overwritten — reorder the steps!' };
          }
        }
      },

      {
        id: '9.11.2', num: '11.2', shortTitle: 'Euclid’s GCD',
        title: '11.2 Euclidean Algorithm for Greatest Common Divisor (GCD)',
        explore: 'Euclid’s fast algorithm finds GCD(a, b) by replacing (a, b) with (b, a mod b) repeatedly until remainder r = 0!',
        realWorld: 'Cryptography (RSA keys), fraction simplification, and tiling optimization use Euclid’s GCD in microseconds.',
        keyTerms: 'Dividend, Divisor, Remainder (a mod b), Last Non-Zero Divisor = GCD.',
        instruction: 'Choose numbers A and B and inspect every division step to reach GCD.',
        initState() { return { a: 252, b: 105 }; },
        getReadout(st) {
          const r = euclidSteps(st.a, st.b);
          return [
            { cls: 'blue', text: `Steps Needed: ${r.steps.length}` },
            { cls: 'green', text: `GCD(${st.a}, ${st.b}) = ${r.gcd}` }
          ];
        },
        getSteps(st) {
          let x = Math.max(st.a, st.b), y = Math.min(st.a, st.b), lines = [];
          while (y > 0 && lines.length < 4) {
            const q = Math.floor(x / y), rem = x % y;
            lines.push(`${x} = ${y}×${q} + ${rem}`);
            x = y; y = rem;
          }
          return [
            { title: '1. Euclidean Remainder Chain', formula: lines.join('  →  '), sub: 'Any common divisor of (a, b) also divides a mod b, shrinking numbers geometrically!', result: `Steps: ${lines.length}` },
            { title: '2. Read Last Non-Zero Remainder', formula: `GCD(${st.a}, ${st.b}) = ${x}`, sub: 'When remainder hits 0, the current divisor IS the exact Greatest Common Divisor.', result: `GCD = ${x}` }
          ];
        },
        getObservation(st) {
          const r = euclidSteps(st.a, st.b);
          return `Every remainder shrinks strictly smaller until r = 0; the last divisor ${r.gcd} is GCD(${st.a}, ${st.b})!`;
        },
        renderStage(st) {
          const r = euclidSteps(st.a, st.b);
          return `
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Step</th><th>Division (a = q·b + r)</th><th>Remainder r</th></tr></thead>
                <tbody>
                  ${r.steps.map((s, i) => `
                    <tr>
                      <td>${i + 1}</td>
                      <td class="num">${s.a} = ${s.q} × ${s.b} + ${s.r}</td>
                      <td class="num" style="color:${s.r === 0 ? 'var(--ml-green)' : 'var(--ml-orange)'};">${s.r}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Number A</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" aria-label="Number A" min="12" max="360" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Number B</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" aria-label="Number B" min="6" max="240" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[89,55])">Worst Case: Fibonacci (89, 55)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
          else st[name] = Number(val);
        },
        challenge: {
          prompt: 'Use Euclid’s algorithm to compute GCD(168, 48).',
          type: 'numeric',
          placeholder: 'Enter GCD(168, 48)...',
          hint: '168 = 3×48 + 24, then 48 = 2×24 + 0!',
          verify(st, ans) {
            return Number(ans) === 24
              ? { ok: true, msg: 'Exact! Remainder hits 0 at divisor 24 → GCD = 24.' }
              : { ok: false, msg: 'Trace 168 mod 48 = 24, then 48 mod 24 = 0!' };
          }
        }
      },

      {
        id: '9.11.3', num: '11.3', shortTitle: 'Divisors & √N Loop',
        title: '11.3 Fast Divisor Finder: Why Checking Up to √N Is Enough!',
        explore: 'Divisors come in pairs (i, N/i). Once i passes √N, every new factor pairs with an old one already found — shrinking checks from N steps down to √N!',
        realWorld: 'Searching up to √N instead of N cuts checking 1,000,000 down to just 1,000 loop steps!',
        keyTerms: 'Factor Pairing (i, N/i), Loop Bound √N, Algorithm Efficiency.',
        instruction: 'Adjust N and compare naive N checks against fast √N loop iterations.',
        initState() { return { n: 36 }; },
        getReadout(st) {
          const divs = findDivisors(st.n);
          const checks = Math.floor(Math.sqrt(st.n));
          return [
            { cls: 'blue', text: `√${st.n} Checks = ${checks} (vs ${st.n} naive)` },
            { cls: 'green', text: `${divs.length} Divisors Found` }
          ];
        },
        getSteps(st, H) {
          const lim = Math.floor(Math.sqrt(st.n));
          const divs = H.getFactors(st.n);
          return [
            { title: '1. Bound Divisor Loop by √N', formula: `Test integers i from 1 to ⌊√${st.n}⌋ = ${lim}`, sub: `Cutting loop from ${st.n} down to ${lim} avoids ${(100 - Math.round((lim / st.n) * 100))}% redundant work!`, result: `Max i = ${lim}` },
            { title: '2. Harvest Symmetric Factor Pairs (i, N/i)', formula: `Divisors(${st.n}) = { ${divs.join(', ')} }`, sub: 'Every divisor i ≤ √N pairs immediately with N ÷ i ≥ √N.', result: `${divs.length} divisors` }
          ];
        },
        getObservation(st) {
          return `Divisors of ${st.n}: [${findDivisors(st.n).join(', ')}]. Loop only tested i = 1..${Math.floor(Math.sqrt(st.n))}!`;
        },
        renderStage(st) {
          const lim = Math.floor(Math.sqrt(st.n));
          const rows = [];
          for (let i = 1; i <= lim; i++) {
            if (st.n % i === 0) rows.push([i, st.n / i]);
          }
          return `
            <div class="ml-tile-row" style="justify-content:center;">
              ${rows.map(([a, b]) => `<div class="ml-box ml-box-green"><strong>${a} × ${b}</strong> = ${st.n}</div>`).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Target N</span><span class="ml-ctrl-val">${st.n}</span></div>
              <input class="ml-slider" type="range" aria-label="Target N" min="6" max="100" value="${st.n}" oninput="MathLabCore.act('n',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st.n = Number(val); },
        challenge: {
          prompt: 'How many loop iterations (1 to ⌊√N⌋) are needed to find ALL divisors of N = 144?',
          type: 'numeric',
          placeholder: 'Enter loop iterations...',
          hint: 'Only check i = 1 up to √144!',
          verify(st, ans) {
            return Number(ans) === 12
              ? { ok: true, msg: 'Exact! Only 12 checks instead of 144!' }
              : { ok: false, msg: 'Compute √144!' };
          }
        }
      },

      {
        id: '9.11.4', num: '11.4', shortTitle: 'Flowchart Machine',
        title: '11.4 Conditional Flowchart Tracer (Collatz / Parity Loop)',
        explore: 'Follow decision diamonds ("If x is Even → x/2, Else → 3x + 1") step by step to trace how branching algorithms transform any starting input.',
        realWorld: 'Automated decision trees and CPU branch instructions route data through YES/NO diamonds.',
        keyTerms: 'Decision Branch (If/Else), Loop Termination, Execution Trace.',
        instruction: 'Pick a starting integer and click Step Once or Run Full Trace.',
        initState() { return { start: 7, trace: [7] }; },
        getReadout(st) {
          const cur = st.trace[st.trace.length - 1];
          return [
            { cls: 'blue', text: `Steps: ${st.trace.length - 1}` },
            { cls: cur === 1 ? 'green' : 'orange', text: `Current = ${cur}` }
          ];
        },
        getObservation(st) {
          return `Trace: ${st.trace.join(' → ')}. Even branches halve (÷2); odd branches compute 3x + 1!`;
        },
        renderStage(st) {
          return `
            <div class="ml-tile-row">
              ${st.trace.map((v, i) => `<div class="ml-tile ${v === 1 ? 'green' : i === st.trace.length - 1 ? 'orange' : 'blue'}">${v}</div>`).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Start Input</span><span class="ml-ctrl-val">${st.start}</span></div>
              <input class="ml-slider" type="range" aria-label="Start input" min="3" max="20" value="${st.start}" oninput="MathLabCore.act('set',this.value)">
              <div class="ml-btn-row">
                <button class="ml-btn primary" onclick="MathLabCore.act('step')">▶ Step Once</button>
                <button class="ml-btn" onclick="MathLabCore.act('all')">⏩ Run to 1</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'set') { st.start = Number(val); st.trace = [st.start]; }
          else if (name === 'step') {
            const c = st.trace[st.trace.length - 1];
            if (c !== 1 && st.trace.length < 40) st.trace.push(c % 2 === 0 ? c / 2 : 3 * c + 1);
          } else if (name === 'all') {
            while (st.trace[st.trace.length - 1] !== 1 && st.trace.length < 40) {
              const c = st.trace[st.trace.length - 1];
              st.trace.push(c % 2 === 0 ? c / 2 : 3 * c + 1);
            }
          }
        },
        challenge: {
          prompt: 'Starting at input = 6, trace the flowchart until it reaches 1. How many steps (arrows) did it take?',
          type: 'numeric',
          placeholder: 'Number of steps from 6 to 1...',
          hint: '6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1!',
          verify(st, ans) {
            return Number(ans) === 8
              ? { ok: true, msg: 'Exact! 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 is 8 steps.' }
              : { ok: false, msg: 'Count the arrows from 6 to 1 using Step Once!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-11', Ch9_11);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_11;
})(typeof window !== 'undefined' ? window : globalThis);
