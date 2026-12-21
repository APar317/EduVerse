/**
 * Class 10 — Part I, Chapter 1: Real Numbers (CBSE/NCERT)
 * 4 Interactive Simulation Labs + Formula Cards + Proof Tutor + Challenges
 */
(function (global) {
  'use strict';

  function euclidTrace(a0, b0) {
    let a = Math.max(1, Math.abs(Math.trunc(a0)));
    let b = Math.max(1, Math.abs(Math.trunc(b0)));
    if (a < b) [a, b] = [b, a];
    const steps = [];
    while (b > 0 && steps.length < 18) {
      const q = Math.floor(a / b);
      const r = a % b;
      steps.push({ a, b, q, r });
      a = b;
      b = r;
    }
    return { steps, hcf: a };
  }

  function primeFactorMap(n) {
    let num = Math.max(2, Math.abs(Math.trunc(n)));
    const map = {};
    for (let p = 2; p * p <= num; p++) {
      while (num % p === 0) {
        map[p] = (map[p] || 0) + 1;
        num = Math.floor(num / p);
      }
    }
    if (num > 1) map[num] = (map[num] || 0) + 1;
    return map;
  }

  function formatPrimeExp(map) {
    const keys = Object.keys(map).map(Number).sort((x, y) => x - y);
    return keys.map(p => (map[p] > 1 ? `${p}^${map[p]}` : `${p}`)).join(' × ') || '1';
  }

  const Ch10_1 = {
    num: 1, displayNum: 1, grade: 10, part: 1,
    title: 'Real Numbers',
    subtitle: 'Euclid’s Division Algorithm (a = bq + r), Prime Factor Trees, HCF × LCM Identity & Irrationality Proofs',
    icon: '🔢',
    euclidTrace, primeFactorMap,
    modules: [
      {
        id: '10.1.1', num: '1.1', shortTitle: 'Euclid’s Division Lab',
        title: '1.1 Euclid’s Division Algorithm Laboratory (a = bq + r)',
        explore: 'Step through Euclid’s division algorithm a = bq + r (0 ≤ r < b). Every remainder shrinks strictly while keeping the exact same common divisors until r = 0 reveals HCF(a, b)!',
        realWorld: 'Scheduling recurring bus maintenance cycles and cutting identical square tiles cleanly without waste depend on exact HCF.',
        keyTerms: 'Dividend (a), Divisor (b), Quotient (q), Remainder (r), 0 ≤ r < b.',
        instruction: 'Adjust A and B (or click an NCERT preset), then use Step Forward / Show All to trace each division step.',
        formulas: [
          { eq: 'a = b × q + r', vars: 'a = dividend, b = divisor, q = quotient, r = remainder', condition: '0 ≤ r < b; stop when r = 0 (last non-zero divisor = HCF)', example: '225 = 135×1 + 90 → 135 = 90×1 + 45 → 90 = 45×2 + 0 ⇒ HCF = 45' }
        ],
        initState() { return { a: 225, b: 135, stepShown: 1 }; },
        getReadout(st) {
          const tr = euclidTrace(st.a, st.b);
          const cur = tr.steps[Math.min(st.stepShown - 1, tr.steps.length - 1)];
          return [
            { cls: 'blue', text: `${Math.max(st.a, st.b)} & ${Math.min(st.a, st.b)}` },
            { cls: 'orange', text: `Step ${Math.min(st.stepShown, tr.steps.length)} / ${tr.steps.length}: r = ${cur.r}` },
            { cls: cur.r === 0 ? 'green' : 'purple', text: cur.r === 0 ? `HCF = ${tr.hcf} ✓` : `Continue with (${cur.b}, ${cur.r})` }
          ];
        },
        getSteps(st) {
          const tr = euclidTrace(st.a, st.b);
          const idx = Math.min(st.stepShown, tr.steps.length);
          const s = tr.steps[idx - 1];
          return [
            { title: '1. Order Dividend ≥ Divisor & Divide', formula: `a = ${Math.max(st.a, st.b)}, b = ${Math.min(st.a, st.b)}`, sub: 'Euclid’s lemma guarantees a unique integer quotient q and remainder 0 ≤ r < b.', result: `${tr.steps.length} total step(s)` },
            { title: `2. Execute Division Equation (Step ${idx})`, formula: `${s.a} = ${s.b} × ${s.q} + ${s.r}`, sub: `Since ${s.b} × ${s.q} = ${s.b * s.q}, remainder is ${s.a} − ${s.b * s.q} = ${s.r} (< ${s.b}).`, result: `r = ${s.r}` },
            { title: '3. Shift (b, r) or Stop at r = 0', formula: s.r === 0 ? `r = 0 reached! Last Divisor = ${s.b} ⇒ HCF = ${tr.hcf}` : `Next step divides ${s.b} by remainder ${s.r} (because gcd(${s.a},${s.b}) = gcd(${s.b},${s.r}))`, sub: s.r === 0 ? 'Every divisor of both a and b also divides a − bq = r cleanly.' : 'Click Next Division Step to see remainder reach zero.', result: `HCF = ${tr.hcf}` }
          ];
        },
        getObservation(st) {
          const tr = euclidTrace(st.a, st.b);
          return `In ${tr.steps.length} Euclidean step(s), remainders shrink strictly (${tr.steps.map(s => s.r).join(' → ')}) and end at 0 with HCF = ${tr.hcf}.`;
        },
        renderStage(st) {
          const tr = euclidTrace(st.a, st.b);
          const lim = Math.min(st.stepShown, tr.steps.length);
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${tr.steps.slice(0, lim).map((s, i) => `
                <div class="ml-box ${s.r === 0 ? 'ml-box-green' : 'ml-box-blue'}" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <div>
                    <strong class="ml-box-lbl">Step ${i + 1}: ${s.r === 0 ? 'Remainder = 0 (STOP ✓)' : `r = ${s.r} ≠ 0 (Shift ${s.b} & ${s.r})`}</strong>
                    <div style="font-family:var(--font-mono,monospace);font-size:0.9rem;font-weight:800;">
                      ${s.a} = <span style="color:var(--ml-cyan);">${s.b}</span> × ${s.q} + <span style="color:${s.r === 0 ? 'var(--ml-green)' : 'var(--ml-orange)'};">${s.r}</span>
                    </div>
                  </div>
                  <div style="font-size:0.75rem;color:var(--ml-sub);">Remainder Check: 0 ≤ ${s.r} &lt; ${s.b}</div>
                </div>
              `).join('')}
            </div>
          `;
        },
        renderControls(st) {
          const tr = euclidTrace(st.a, st.b);
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Integer A</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="12" max="500" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Integer B</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" min="8" max="400" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-btn-row" style="margin-top:6px;">
                <button class="ml-btn primary" ${st.stepShown >= tr.steps.length ? 'disabled' : ''} onclick="MathLabCore.act('next',1)">Next Step ▶</button>
                <button class="ml-btn" onclick="MathLabCore.act('all',1)">Show All Steps</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:6px;">NCERT Presets</div>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[225,135])">NCERT: 225 &amp; 135</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[867,255])">NCERT: 867 &amp; 255</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'a' || name === 'b') { st[name] = Number(val); st.stepShown = 1; }
          else if (name === 'next') st.stepShown = Math.min(euclidTrace(st.a, st.b).steps.length, st.stepShown + 1);
          else if (name === 'all') st.stepShown = euclidTrace(st.a, st.b).steps.length;
          else if (name === 'pre') { st.a = val[0]; st.b = val[1]; st.stepShown = 1; }
        },
        challenge: {
          prompt: 'Find HCF(867, 255) using Euclid’s Division Algorithm and enter the exact HCF.',
          type: 'numeric',
          placeholder: 'Enter HCF...',
          hint: '867 = 255×3 + 102 → 255 = 102×2 + 51 → 102 = 51×2 + 0.',
          verify(st, ans) {
            return Number(ans) === 51
              ? { ok: true, msg: 'Exact! The last non-zero divisor at r = 0 is 51.' }
              : { ok: false, msg: 'Remember: HCF is the DIVISOR b in the final step a = bq + 0 (not the quotient q = 2!). Load preset 867 & 255 to trace.' };
          }
        }
      },

      {
        id: '10.1.2', num: '1.2', shortTitle: 'Prime Factorisation Tree',
        title: '1.2 Prime Factorisation Explorer & min/max Power Selection',
        explore: 'Compare prime factor trees of two integers! Fundamental Theorem of Arithmetic guarantees unique prime decomposition — HCF picks SMALLEST shared prime powers while LCM picks HIGHEST powers across all primes.',
        realWorld: 'Gear teeth synchronisations and packaging two product batch sizes rely on prime exponent powers.',
        keyTerms: 'Composite vs Prime, Unique Prime Factorisation, Minimum vs Maximum Prime Exponents.',
        instruction: 'Adjust numbers A and B to inspect their prime trees and compare how min vs max exponents compute HCF and LCM.',
        formulas: [
          { eq: 'HCF = ∏ p^(min(e₁, e₂))  |  LCM = ∏ p^(max(e₁, e₂))', vars: 'p = prime factor; e₁, e₂ = exponents in A and B', condition: 'Missing prime in one number counts as exponent 0', example: '12 = 2²×3¹, 18 = 2¹×3² ⇒ HCF = 2¹×3¹ = 6, LCM = 2²×3² = 36' }
        ],
        initState() { return { a: 72, b: 120 }; },
        getReadout(st, H) {
          const mA = primeFactorMap(st.a), mB = primeFactorMap(st.b);
          return [
            { cls: 'blue', text: `${st.a} = ${formatPrimeExp(mA)}` },
            { cls: 'orange', text: `${st.b} = ${formatPrimeExp(mB)}` },
            { cls: 'green', text: `HCF = ${H.gcd(st.a, st.b)} | LCM = ${H.lcm(st.a, st.b)}` }
          ];
        },
        getSteps(st, H) {
          const mA = primeFactorMap(st.a), mB = primeFactorMap(st.b);
          const allPrimes = [...new Set([...Object.keys(mA), ...Object.keys(mB)].map(Number))].sort((x, y) => x - y);
          const hcfParts = allPrimes.map(p => `${p}^min(${mA[p] || 0},${mB[p] || 0})=${p}^${Math.min(mA[p] || 0, mB[p] || 0)}`);
          const lcmParts = allPrimes.map(p => `${p}^max(${mA[p] || 0},${mB[p] || 0})=${p}^${Math.max(mA[p] || 0, mB[p] || 0)}`);
          return [
            { title: '1. Write Unique Prime Factorisations', formula: `${st.a} = ${formatPrimeExp(mA)}   |   ${st.b} = ${formatPrimeExp(mB)}`, sub: 'Every prime appearing only in one number implicitly carries exponent p⁰ = 1 in the other.', result: `${allPrimes.length} primes` },
            { title: '2. HCF Takes MINIMUM Powers of Common Primes', formula: `HCF = ${hcfParts.join(' · ')} = ${H.gcd(st.a, st.b)}`, sub: 'Why min? A common factor CANNOT contain more copies of prime p than the smaller exponent holds!', result: `HCF = ${H.gcd(st.a, st.b)}` },
            { title: '3. LCM Takes MAXIMUM Powers of All Primes', formula: `LCM = ${lcmParts.join(' · ')} = ${H.lcm(st.a, st.b)}`, sub: 'Why max? A common multiple MUST absorb enough prime copies to divide BOTH numbers!', result: `LCM = ${H.lcm(st.a, st.b)}` }
          ];
        },
        getObservation(st, H) {
          return `Minimum exponents isolate the exact shared building blocks (HCF = ${H.gcd(st.a, st.b)}), whereas maximum exponents build the smallest shared container (LCM = ${H.lcm(st.a, st.b)}).`;
        },
        renderStage(st, core, H) {
          const mA = primeFactorMap(st.a), mB = primeFactorMap(st.b);
          const allP = [...new Set([...Object.keys(mA), ...Object.keys(mB)].map(Number))].sort((x, y) => x - y);
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div class="ml-box ml-box-blue"><strong>${st.a} (Prime Power Form)</strong><div style="font-size:0.9rem;font-weight:800;margin-top:4px;">${formatPrimeExp(mA)}</div></div>
                <div class="ml-box ml-box-orange"><strong>${st.b} (Prime Power Form)</strong><div style="font-size:0.9rem;font-weight:800;margin-top:4px;">${formatPrimeExp(mB)}</div></div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                ${allP.map(p => {
                  const e1 = mA[p] || 0, e2 = mB[p] || 0;
                  return `
                    <div class="ml-box" style="min-width:110px;text-align:center;">
                      <div style="font-weight:800;color:var(--ml-cyan);">Prime ${p}</div>
                      <div style="font-size:0.74rem;">in ${st.a}: ${p}^${e1}</div>
                      <div style="font-size:0.74rem;">in ${st.b}: ${p}^${e2}</div>
                      <div style="font-size:0.74rem;color:var(--ml-green);font-weight:800;">min=${Math.min(e1, e2)} | max=${Math.max(e1, e2)}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Number A</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="4" max="180" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Number B</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" min="4" max="180" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[96,404])">NCERT: 96 &amp; 404</button>
            </div>
          `;
        },
        action(st, n, v) { if (n === 'pre') { st.a = v[0]; st.b = v[1]; } else st[n] = Number(v); },
        challenge: {
          prompt: 'Using prime factorisation of 26 and 91 (2×13 and 7×13), what is their LCM?',
          type: 'numeric',
          hint: 'Take highest power of each prime: 2¹ × 7¹ × 13¹.',
          verify(st, ans) {
            return Number(ans) === 182
              ? { ok: true, msg: 'Correct! LCM(26, 91) = 2 × 7 × 13 = 182.' }
              : { ok: false, msg: 'Remember LCM takes the MAXIMUM exponent of EVERY prime appearing (2, 7, and 13), not just common prime 13!' };
          }
        }
      },

      {
        id: '10.1.3', num: '1.3', shortTitle: 'HCF × LCM Relationship',
        title: '1.3 Fundamental Relationship: HCF(a, b) × LCM(a, b) = a × b',
        explore: 'Notice how for every prime p, min(e₁, e₂) + max(e₁, e₂) = e₁ + e₂! Therefore multiplying HCF and LCM always recovers the exact product a × b for ANY two positive integers!',
        realWorld: 'Finding a missing LCM instantly via LCM = (a × b) / HCF without factoring huge numbers twice.',
        keyTerms: 'HCF × LCM = a × b, Two-Number Product Law (Note: Does NOT hold unchanged for 3 numbers!).',
        instruction: 'Vary A and B to verify HCF × LCM === A × B, and inspect why 3 numbers require care.',
        formulas: [
          { eq: 'HCF(a, b) × LCM(a, b) = a × b', vars: 'a, b = positive integers', condition: 'Strictly true for TWO positive integers', example: 'If HCF(306, 657) = 9, then LCM = (306 × 657) / 9 = 22338' }
        ],
        initState() { return { a: 24, b: 36 }; },
        getReadout(st, H) {
          const h = H.gcd(st.a, st.b), l = H.lcm(st.a, st.b);
          return [
            { cls: 'blue', text: `HCF × LCM = ${h} × ${l} = ${h * l}` },
            { cls: 'green', text: `A × B = ${st.a} × ${st.b} = ${st.a * st.b} ✓` }
          ];
        },
        getSteps(st, H) {
          const h = H.gcd(st.a, st.b), l = H.lcm(st.a, st.b), p = st.a * st.b;
          return [
            { title: '1. Compute HCF and LCM Independently', formula: `HCF(${st.a}, ${st.b}) = ${h},   LCM(${st.a}, ${st.b}) = ${l}`, sub: 'HCF divides both numbers cleanly; LCM is a multiple of both.', result: `H=${h}, L=${l}` },
            { title: '2. Compare LHS (HCF × LCM) vs RHS (A × B)', formula: `LHS: ${h} × ${l} = ${h * l}   |   RHS: ${st.a} × ${st.b} = ${p}`, sub: 'Each prime p contributes min + max exponents = original total exponents e₁ + e₂!', result: `Match = ${p} ✓` }
          ];
        },
        getObservation(st, H) {
          const h = H.gcd(st.a, st.b), l = H.lcm(st.a, st.b);
          return `Both products equal ${(h * l).toLocaleString()} because every shared prime exponent gets counted once in HCF and remaining times in LCM.`;
        },
        renderStage(st, core, H) {
          const h = H.gcd(st.a, st.b), l = H.lcm(st.a, st.b), prod = st.a * st.b;
          return `
            <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;">
              <div class="ml-box ml-box-blue" style="text-align:center;">
                <strong class="ml-box-lbl">LHS: HCF × LCM</strong>
                <div style="font-size:1.1rem;font-weight:800;">${h} × ${l}</div>
                <div style="font-size:1.25rem;font-weight:800;color:var(--ml-cyan);">= ${h * l}</div>
              </div>
              <div style="font-size:1.4rem;font-weight:800;color:var(--ml-green);">=</div>
              <div class="ml-box ml-box-green" style="text-align:center;">
                <strong class="ml-box-lbl">RHS: Product A × B</strong>
                <div style="font-size:1.1rem;font-weight:800;">${st.a} × ${st.b}</div>
                <div style="font-size:1.25rem;font-weight:800;color:var(--ml-green);">= ${prod}</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>A</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" min="2" max="90" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>B</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" min="2" max="90" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
            </div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Given HCF(306, 657) = 9, find LCM(306, 657).',
          type: 'numeric',
          hint: 'Use LCM = (306 × 657) ÷ 9 = 34 × 657.',
          verify(st, ans) {
            return Number(ans) === 22338
              ? { ok: true, msg: 'Exact! (306 × 657) / 9 = 34 × 657 = 22338.' }
              : { ok: false, msg: 'Avoid multiplying 9 × 306 × 657! Divide A×B BY HCF(306, 657) = 9.' };
          }
        }
      },

      {
        id: '10.1.4', num: '1.4', shortTitle: 'Irrationality & Proofs',
        title: '1.4 Rational vs Irrational Numbers & Contradiction Proof Tutor',
        explore: 'Decimals of p/q terminate ONLY when simplified denominator q has no primes other than 2 and 5 (q = 2^m·5^n). Meanwhile √2, √3, √5 cannot equal ANY fraction p/q — proved rigorously by Contradiction!',
        realWorld: 'Diagonal √2 of a unit square tile cannot align with any exact rational fraction on a millimeter ruler.',
        keyTerms: 'Terminating Decimal (q = 2^m·5^n), Non-Terminating Recurring, Proof by Contradiction (Theorem 1.2: p | a² ⇒ p | a).',
        instruction: 'Experiment with denominator factors p/q AND step through the Proof by Contradiction for √p.',
        formulas: [
          { eq: 'x = p/q terminates ⇔ prime factors of q ⊆ {2, 5}', vars: 'p, q co-prime integers, q ≠ 0', condition: 'Reduce p/q to lowest terms FIRST before factoring q!', example: '6/15 = 2/5 (denominator 5 ⇒ Terminates at 0.4, NOT recurring!)' }
        ],
        initState() { return { mode: 'rational', num: 13, den: 40, primeP: 2 }; },
        getReadout(st, H) {
          if (st.mode === 'proof') {
            return [
              { cls: 'purple', text: `Proof Target: √${st.primeP} ∉ ℚ` },
              { cls: 'blue', text: `Method: Proof by Contradiction` }
            ];
          }
          const s = H.simplifyFrac(st.num, st.den);
          let q = s.d;
          while (q % 2 === 0) q /= 2;
          while (q % 5 === 0) q /= 5;
          const term = q === 1;
          return [
            { cls: 'blue', text: `Lowest Form: ${s.n}/${s.d}` },
            { cls: term ? 'green' : 'orange', text: term ? `Terminating (${(s.n / s.d).toFixed(4)})` : `Non-Terminating Repeating` }
          ];
        },
        getSteps(st, H) {
          if (st.mode === 'proof') {
            const p = st.primeP;
            return [
              { title: '1. Suppose Opposite (Assume Rationality)', formula: `Assume √${p} = a/b with HCF(a, b) = 1 (co-prime)`, sub: 'Proof by contradiction starts by supposing the opposite and exposing an impossible clash.', result: `√${p} = a/b` },
              { title: '2. Square & Apply Fundamental Theorem Divisibility', formula: `${p}b² = a²  ⇒  ${p} | a²  ⇒  ${p} | a  (Theorem 1.2)`, sub: `So write a = ${p}c → substitute: ${p}b² = ${p * p}c² ⇒ b² = ${p}c² ⇒ ${p} | b!`, result: `${p} divides BOTH` },
              { title: '3. Expose Contradiction & Conclude', formula: `HCF(a, b) ≥ ${p} ≠ 1  (Contradicts co-prime assumption!)`, sub: `Assumption √${p} ∈ ℚ fails logically — therefore √${p} is strictly IRRATIONAL.`, result: `√${p} Irrational ✓` }
            ];
          }
          const s = H.simplifyFrac(st.num, st.den);
          const mQ = primeFactorMap(Math.max(2, s.d));
          let q = s.d; while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5;
          return [
            { title: '1. Reduce Fraction p/q to Lowest Terms First', formula: `${st.num}/${st.den} = ${s.n}/${s.d}`, sub: 'Always cancel HCF BEFORE testing denominator q (e.g. 6/15 = 2/5 has only 5, not 3!).', result: `${s.n}/${s.d}` },
            { title: '2. Inspect Prime Factors of Reduced Denominator', formula: `${s.d} = ${s.d === 1 ? '1' : formatPrimeExp(mQ)}`, sub: q === 1 ? 'Only primes 2 and/or 5 appear → multiplies cleanly to a power of 10!' : `Prime factor ${q} present outside {2, 5} → decimal repeats endlessly.`, result: q === 1 ? 'Terminating ✓' : 'Recurring ↻' }
          ];
        },
        getObservation(st, H) {
          if (st.mode === 'proof') return `Every step follows strictly from co-prime (HCF = 1) + Theorem 1.2: if prime ${st.primeP} divides a², it MUST divide a itself.`;
          const s = H.simplifyFrac(st.num, st.den);
          return `Decimal value = ${Number((s.n / s.d).toFixed(6))} (check whether reduced denominator ${s.d} contains primes beyond 2 and 5).`;
        },
        renderStage(st, core, H) {
          if (st.mode === 'proof' && global.Class10Engine) {
            const p = st.primeP;
            return global.Class10Engine.renderProofWidget('10.1.4', {
              title: `Prove √${p} is Irrational`,
              given: `p = ${p} is a prime number`,
              toProve: `√${p} cannot be written as a/b for integers a, b (b ≠ 0)`,
              construction: 'Assume by contradiction that √' + p + ' is rational.',
              steps: [
                { stmt: `Let √${p} = a/b where a, b are co-prime integers (HCF(a,b) = 1) and b ≠ 0.`, reason: 'Every rational number reduces uniquely to lowest terms.' },
                { stmt: `Squaring both sides gives a² = ${p}b².`, reason: 'Algebraic squaring preserves equality.' },
                { stmt: `Since ${p} divides a², prime ${p} MUST divide a (so a = ${p}c for integer c).`, reason: 'Theorem 1.2 (consequence of Unique Prime Factorisation).' },
                { stmt: `Substituting a = ${p}c gives ${p}²c² = ${p}b² ⇒ b² = ${p}c² ⇒ ${p} also divides b!`, reason: 'Dividing both sides by ' + p + ' isolates b² as a multiple of ' + p + '.' },
                { stmt: `${p} divides BOTH a and b ⇒ HCF(a, b) ≥ ${p}, contradicting HCF(a, b) = 1!`, reason: 'A false conclusion proves our initial rationality assumption is impossible.' }
              ],
              check: {
                prompt: `Why is step 3 ("${p} divides a² ⇒ ${p} divides a") valid ONLY because ${p} is prime?`,
                options: [
                  `For composite n (like 4 divides 6²=36, yet 4 does not divide 6!), Theorem 1.2 fails.`,
                  'Actually Theorem 1.2 works for any number including 4 and 6.'
                ],
                correct: 0,
                okMsg: `Spot on! 4 | 6² yet 4 ∤ 6 because 4 = 2² splits across two copies of 6 — ONLY primes cannot split!`,
                badMsg: `Test composite 4 dividing 6² = 36: 4 does NOT divide 6! So p MUST be prime for p | a² ⇒ p | a.`
              }
            }, H);
          }
          const s = H.simplifyFrac(st.num, st.den);
          return `
            <div class="ml-box ml-box-blue" style="text-align:center;">
              <strong class="ml-box-lbl">Decimal Classification Output</strong>
              <div style="font-size:1.3rem;font-weight:800;margin:6px 0;">${st.num} / ${st.den} = ${s.n} / ${s.d} ≈ ${(s.n / s.d).toFixed(6)}</div>
              <div style="font-size:0.8rem;color:var(--ml-sub);">Toggle "Irrationality Proof Tutor" on the right to step through the √p contradiction proof!</div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn ${st.mode === 'rational' ? 'active' : ''}" onclick="MathLabCore.act('mode','rational')">Rational Decimals</button>
                <button class="ml-btn ${st.mode === 'proof' ? 'active' : ''}" onclick="MathLabCore.act('mode','proof')">Irrationality Proof</button>
              </div>
              ${st.mode === 'rational' ? `
                <div class="ml-ctrl-label" style="margin-top:6px;"><span>Numerator</span><span class="ml-ctrl-val">${st.num}</span></div>
                <input class="ml-slider" type="range" min="1" max="50" value="${st.num}" oninput="MathLabCore.act('num',this.value)">
                <div class="ml-ctrl-label"><span>Denominator</span><span class="ml-ctrl-val">${st.den}</span></div>
                <input class="ml-slider" type="range" min="2" max="60" value="${st.den}" oninput="MathLabCore.act('den',this.value)">
              ` : `
                <div class="ml-ctrl-label" style="margin-top:6px;">Select Prime p for √p Proof</div>
                <div class="ml-btn-row">
                  <button class="ml-btn ${st.primeP === 2 ? 'active' : ''}" onclick="MathLabCore.act('primeP',2)">√2</button>
                  <button class="ml-btn ${st.primeP === 3 ? 'active' : ''}" onclick="MathLabCore.act('primeP',3)">√3</button>
                  <button class="ml-btn ${st.primeP === 5 ? 'active' : ''}" onclick="MathLabCore.act('primeP',5)">√5</button>
                </div>
              `}
            </div>
          `;
        },
        action(st, n, v) { st[n] = (n === 'mode') ? v : Number(v); },
        challenge: {
          prompt: 'Does the fraction 6 / 15 produce a Terminating decimal? Enter 1 for Yes, 0 for No.',
          type: 'numeric',
          hint: 'Simplify 6/15 first by dividing numerator & denominator by 3 → 2/5!',
          verify(st, ans) {
            return Number(ans) === 1
              ? { ok: true, msg: 'Correct! Simplifying 6/15 to 2/5 cancels factor 3, leaving only prime 5 (0.4)!' }
              : { ok: false, msg: 'Common Trap: factor 15 = 3×5 BEFORE simplifying 6/15 = 2/5! Always reduce to lowest terms first.' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-1', Ch10_1);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_1;
})(typeof window !== 'undefined' ? window : globalThis);
