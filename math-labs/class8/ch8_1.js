/**
 * Class 8 — Part I, Chapter 1: A Square and A Cube (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules — Odd-Sum Square Lattice, Ending-Digit & Prime Pairing, Prime-Triplet Cubes & 1729
 */
(function (global) {
  'use strict';

  function primeFactorCounts(n) {
    let x = Math.abs(Math.trunc(n));
    const counts = {};
    for (let d = 2; d * d <= x; d++) {
      while (x % d === 0) { counts[d] = (counts[d] || 0) + 1; x /= d; }
    }
    if (x > 1) counts[x] = (counts[x] || 0) + 1;
    return counts;
  }

  function cubeCompletionFactor(n) {
    const counts = primeFactorCounts(n);
    let mult = 1;
    Object.entries(counts).forEach(([p, e]) => {
      const rem = e % 3;
      if (rem !== 0) mult *= Math.pow(Number(p), 3 - rem);
    });
    return { counts, mult, completed: n * mult, cubeRoot: Math.round(Math.cbrt(n * mult)) };
  }

  const Ch8_1 = {
    num: 1, displayNum: 1, grade: 8, part: 1,
    title: 'A Square and A Cube',
    subtitle: 'Explore square patterns, consecutive odd sums, locker divisors, prime-triplet cubes & 1729',
    icon: '🧊',
    primeFactorCounts,
    cubeCompletionFactor,
    modules: [
      {
        id: '8.1.1', num: '1.1', shortTitle: 'Odd Sums → Squares',
        title: '1.1 Square Numbers as L-Shaped Sums of Consecutive Odds',
        explore: 'See how adding consecutive odd numbers 1 + 3 + 5 + ... + (2n − 1) wraps L-shaped borders around a square to equal n²!',
        keyTerms: 'Perfect Square (n²), Consecutive Odd Sum, Square Lattice.',
        instruction: 'Adjust side length n (1 to 9) to watch the newest L-border of (2n − 1) unit tiles wrap onto (n − 1)².',
        initState() { return { n: 5 }; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `n = ${st.n} → n² = ${st.n * st.n}` },
            { cls: 'orange', text: `Last Odd Added = ${2 * st.n - 1}` }
          ];
        },
        getSteps(st) {
          const odds = Array.from({ length: st.n }, (_, i) => 2 * i + 1);
          return [
            { title: '1. Sum First n Consecutive Odd Numbers', formula: `${odds.join(' + ')}`, sub: `Adding each odd L-border increases side length from k−1 to k.`, result: `+${2 * st.n - 1} last odd` },
            { title: '2. Compute Square Number n²', formula: `${st.n} × ${st.n} = ${st.n}² = ${st.n * st.n}`, sub: 'Notice consecutive squares grow cleanly by successive odd differences!', result: `n² = ${st.n * st.n}` }
          ];
        },
        getObservation(st) {
          const odds = Array.from({ length: st.n }, (_, i) => 2 * i + 1).join(' + ');
          return `${odds} = ${st.n * st.n} (= ${st.n}²). Wrapping ${2 * st.n - 1} tiles along two edges grows (${st.n - 1})² into ${st.n}²!`;
        },
        renderSVG(st) {
          const sz = 28, x0 = 180, y0 = 60;
          let out = '';
          for (let r = 0; r < st.n; r++) {
            for (let c = 0; c < st.n; c++) {
              const isOuter = r === st.n - 1 || c === st.n - 1;
              out += `<rect x="${x0 + c * sz}" y="${y0 + r * sz}" width="${sz - 2}" height="${sz - 2}" rx="4"
                fill="${isOuter ? 'var(--ml-orange)' : 'var(--ml-blue)'}" fill-opacity="${isOuter ? 0.72 : 0.48}" stroke="var(--ml-ink)" stroke-width="0.9" />`;
            }
          }
          out += `<text x="340" y="370" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ml-green)">${st.n}×${st.n} = ${st.n * st.n} unit squares (added ${2 * st.n - 1})</text>`;
          return out;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Square Side n = ${st.n}<input type="range" min="1" max="9" value="${st.n}" oninput="MathLabCore.act('n',this.value)"></label></div>`;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.1.2', num: '1.2', shortTitle: 'Locker & Non-Squares',
        title: '1.2 Queen Ratnamanjuri’s Puzzle & Perfect-Square Prime Test',
        explore: 'Why do ONLY perfect squares (1, 4, 9, 16, 25...) have an ODD number of divisors (staying open after 100 toggles) and never end in digits 2, 3, 7, 8?',
        keyTerms: 'Odd Factor Count, Factor Pairing, Unit-Digit Exclusion ({2, 3, 7, 8}).',
        instruction: 'Enter any integer (try 2032 or 144) or toggle locker count to inspect factor pairs and even prime exponents.',
        initState() { return { val: 2032 }; },
        testSquare(n) {
          const last = Math.abs(n) % 10;
          const badEnd = [2, 3, 7, 8].includes(last);
          const counts = primeFactorCounts(n);
          const allEven = n >= 1 && Object.values(counts).every(e => e % 2 === 0);
          return { last, badEnd, counts, allEven, isSq: allEven };
        },
        getReadout(st) {
          const r = this.testSquare(st.val);
          return [{ cls: r.isSq ? 'green' : 'rose', text: r.isSq ? `${st.val} = ${Math.round(Math.sqrt(st.val))}² (Perfect Square ✓)` : `${st.val} is NOT a Perfect Square` }];
        },
        getObservation(st) {
          const r = this.testSquare(st.val);
          if (r.badEnd) return `Quick Rule: ${st.val} ends in ${r.last} — NO square of 0–9 ever ends in 2, 3, 7, or 8!`;
          if (!r.isSq) return `In prime factorisation of ${st.val}, not every prime has an even exponent (unpaired prime left over)!`;
          return `Every prime factor of ${st.val} appears an EVEN number of times, so divisors pair evenly except √${st.val} = ${Math.round(Math.sqrt(st.val))}!`;
        },
        renderStage(st) {
          const r = this.testSquare(st.val);
          const facs = Object.entries(r.counts).map(([p, e]) => `${p}^${e} (${e % 2 === 0 ? 'Even ✓' : 'Odd ✗'})`).join('  ×  ');
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ${r.isSq ? 'ml-box-green' : 'ml-box-orange'}">
                <strong class="ml-box-lbl">Prime Power Pairing</strong>
                <div style="font-family:var(--font-mono);font-size:1rem;">${st.val} = ${facs || '1'}</div>
              </div>
              <div class="ml-box ml-box-blue">Lockers 1–100 remaining OPEN (toggled odd times): <strong>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</strong>!</div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <input class="ml-input" type="number" min="1" max="99999" value="${st.val}" onchange="MathLabCore.act('v',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('v',2032)">NCERT: 2032 (Ends in 2)</button>
              <button class="ml-btn" onclick="MathLabCore.act('v',196)">196 (= 14²)</button>
              <button class="ml-btn" onclick="MathLabCore.act('v',1250)">1250 (Odd exponents)</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          const p = H.parseIntSafe(val, 1, 99999, st.val);
          if (!p.ok) return p.msg;
          st.val = p.val;
        }
      },

      {
        id: '8.1.3', num: '1.3', shortTitle: 'Cube Triplet Maker',
        title: '1.3 Cubic Numbers & Smallest Multiplier to Make a Cube',
        explore: 'A perfect cube groups EVERY prime factor into triplets (exponent divisible by 3). Inspect how NCERT finds the smallest multiplier for 1323 → 9261 = 21³!',
        keyTerms: 'Cube (n³), Prime Triplet, Cube Root (∛).',
        instruction: 'Enter any integer (like NCERT 1323, 27000, or 10648) to inspect its prime factor exponents modulo 3 and exact cube completion.',
        initState() { return { val: 1323 }; },
        getReadout(st) {
          const c = cubeCompletionFactor(st.val);
          return [
            { cls: c.mult === 1 ? 'green' : 'orange', text: c.mult === 1 ? `Perfect Cube! ∛${st.val} = ${c.cubeRoot}` : `Multiply by ${c.mult} → ${c.completed} (= ${c.cubeRoot}³)` }
          ];
        },
        getSteps(st) {
          let rem = st.val;
          const counts = {};
          for (let p = 2; p * p <= rem; p++) {
            while (rem % p === 0) { counts[p] = (counts[p] || 0) + 1; rem /= p; }
          }
          if (rem > 1) counts[rem] = (counts[rem] || 0) + 1;
          const factorsTxt = Object.entries(counts).map(([p, e]) => `${p}^${e}`).join(' × ');
          const need = Object.entries(counts).map(([p, e]) => [p, (3 - (e % 3)) % 3]).filter(([, k]) => k > 0);
          const mult = need.reduce((acc, [p, k]) => acc * Math.pow(Number(p), k), 1);
          const finalProd = st.val * mult;
          return [
            { title: '1. Prime Factorise Into Exponent Groups', formula: `${st.val} = ${factorsTxt}`, sub: 'A perfect cube needs every prime exponent divisible by 3 (triplets p³).', result: factorsTxt },
            { title: '2. Multiply By Missing Factors to Complete Triplets', formula: mult === 1 ? 'All exponents divisible by 3 → Already Perfect Cube ✓' : `Smallest Multiplier = ${mult} → ${st.val} × ${mult} = ${finalProd}`, sub: mult === 1 ? `∛${st.val} = ${Math.round(Math.cbrt(st.val))}` : `Completing triplets produces ${finalProd} = ${Math.round(Math.cbrt(finalProd))}³.`, result: mult === 1 ? 'Cube ✓' : `×${mult}` }
          ];
        },
        getObservation(st) {
          const c = cubeCompletionFactor(st.val);
          if (c.mult === 1) return `Every prime exponent of ${st.val} is a multiple of 3! Cube root = ${c.cubeRoot}.`;
          return `Missing primes to complete triplets multiply to ${c.mult}. Multiplying ${st.val} × ${c.mult} yields ${c.completed} = ${c.cubeRoot}³!`;
        },
        renderStage(st) {
          const c = cubeCompletionFactor(st.val);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Prime Factor Exponents</strong>
                ${Object.entries(c.counts).map(([p, e]) => `<div>Prime <strong>${p}</strong> appears ${e}× → needs <strong>${(3 - (e % 3)) % 3}</strong> more for triplet</div>`).join('')}
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Result</strong>
                ${c.mult === 1 ? `${st.val} is already ${c.cubeRoot}³!` : `${st.val} × <strong>${c.mult}</strong> = ${c.completed} = <strong>${c.cubeRoot}³</strong>`}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <input class="ml-input" type="number" min="2" max="99999" value="${st.val}" onchange="MathLabCore.act('v',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('v',1323)">NCERT: 1323 (× 7 → 21³)</button>
              <button class="ml-btn" onclick="MathLabCore.act('v',27000)">27000 (= 30³)</button>
              <button class="ml-btn" onclick="MathLabCore.act('v',10648)">10648 (= 22³)</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          const p = H.parseIntSafe(val, 2, 99999, st.val);
          if (!p.ok) return p.msg;
          st.val = p.val;
        }
      },

      {
        id: '8.1.4', num: '1.4', shortTitle: 'Hardy-Ramanujan 1729',
        title: '1.4 Taxicab Numbers & Sums of Two Cubes (1729)',
        explore: 'Test pairs (a, b) with a³ + b³! Discover Ramanujan’s celebrated 1729: the smallest number expressible as the sum of two positive cubes in TWO different ways!',
        keyTerms: 'Taxicab Number (1729), Sum of Two Cubes a³ + b³.',
        instruction: 'Adjust cubes (a, b) and (c, d) to compare a³ + b³ vs c³ + d³, or load classic Taxicab pairs (1729, 4104).',
        initState() { return { a: 1, b: 12, c: 9, d: 10 }; },
        getReadout(st) {
          const s1 = st.a ** 3 + st.b ** 3, s2 = st.c ** 3 + st.d ** 3;
          return [
            { cls: 'blue', text: `${st.a}³ + ${st.b}³ = ${s1}` },
            { cls: s1 === s2 ? 'green' : 'orange', text: `${st.c}³ + ${st.d}³ = ${s2}` }
          ];
        },
        getObservation(st) {
          const s1 = st.a ** 3 + st.b ** 3, s2 = st.c ** 3 + st.d ** 3;
          return s1 === s2
            ? `Match! ${s1} = ${st.a}³ + ${st.b}³ = ${st.c}³ + ${st.d}³!`
            : `Sums differ (${s1} vs ${s2}). Try (1, 12) & (9, 10) for 1729!`;
        },
        renderStage(st) {
          const s1 = st.a ** 3 + st.b ** 3, s2 = st.c ** 3 + st.d ** 3;
          return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Pair 1</strong>
                <div>${st.a}³ = ${st.a ** 3}</div><div>${st.b}³ = ${st.b ** 3}</div>
                <div style="margin-top:6px;font-weight:800;">Sum = ${s1}</div>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Pair 2</strong>
                <div>${st.c}³ = ${st.c ** 3}</div><div>${st.d}³ = ${st.d ** 3}</div>
                <div style="margin-top:6px;font-weight:800;">Sum = ${s2} ${s1 === s2 ? '✓ Equal!' : ''}</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[1,12,9,10])">1729: (1,12) &amp; (9,10)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[2,16,9,15])">4104: (2,16) &amp; (9,15)</button>
              <label style="font-size:0.75rem;">a = ${st.a}<input type="range" min="1" max="16" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">b = ${st.b}<input type="range" min="1" max="16" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { [st.a, st.b, st.c, st.d] = val; }
          else st[name] = Number(val);
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-1', Ch8_1);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_1;
})(typeof window !== 'undefined' ? window : globalThis);
