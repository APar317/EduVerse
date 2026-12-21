/**
 * Class 9 — Part I, Chapter 3: The World of Numbers (NCERT Ganita Manjari)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function classifyNumber(raw) {
    const samples = {
      '5': { val: 5, nat: true, whole: true, int: true, rat: true, irr: false, real: true, note: '5 is a positive counting integer: belongs to ℕ, W, ℤ, ℚ, ℝ.' },
      '0': { val: 0, nat: false, whole: true, int: true, rat: true, irr: false, real: true, note: '0 is a Whole Number, Integer, Rational (0/1), and Real — NOT Natural!' },
      '-7': { val: -7, nat: false, whole: false, int: true, rat: true, irr: false, real: true, note: '−7 is a negative Integer (−7/1), so it belongs to ℤ, ℚ, ℝ.' },
      '3/4': { val: 0.75, nat: false, whole: false, int: false, rat: true, irr: false, real: true, note: '3/4 = 0.75 is a p/q ratio (q ≠ 0): Rational and Real, not an integer.' },
      '√9': { val: 3, nat: true, whole: true, int: true, rat: true, irr: false, real: true, note: 'Trap! √9 simplifies to 3, so it IS Natural, Whole, Integer, Rational & Real!' },
      '√2': { val: Math.SQRT2, nat: false, whole: false, int: false, rat: false, irr: true, real: true, note: '√2 ≈ 1.4142135... cannot be written as p/q: Irrational and Real!' },
      'π': { val: Math.PI, nat: false, whole: false, int: false, rat: false, irr: true, real: true, note: 'π ≈ 3.14159265... is non-terminating non-repeating: Irrational and Real!' }
    };
    return samples[raw] || samples['√2'];
  }

  function decimalType(p, q) {
    if (!q) return { ok: false, kind: 'Invalid (q = 0)' };
    let d = Math.abs(Math.trunc(q));
    const g = (a, b) => (b === 0 ? a : g(b, a % b));
    const cp = Math.abs(Math.trunc(p)) / g(Math.abs(Math.trunc(p)), d);
    const cq = d / g(Math.abs(Math.trunc(p)), d);
    let remQ = cq;
    while (remQ % 2 === 0) remQ /= 2;
    while (remQ % 5 === 0) remQ /= 5;
    const terminating = remQ === 1;
    // Long division digits up to 18 places
    let rem = Math.abs(Math.trunc(p)) % d;
    const seen = {};
    let dec = '';
    let repStart = -1;
    for (let i = 0; i < 18 && rem !== 0; i++) {
      if (seen[rem] !== undefined) { repStart = seen[rem]; break; }
      seen[rem] = i;
      rem *= 10;
      dec += Math.floor(rem / d);
      rem %= d;
    }
    const whole = Math.floor(Math.abs(p) / d);
    const sign = p * q < 0 ? '−' : '';
    const repText = dec === '' ? `${sign}${whole}` : repStart >= 0
      ? `${sign}${whole}.${dec.slice(0, repStart)}(${dec.slice(repStart)})...`
      : (rem === 0 ? `${sign}${whole}.${dec}` : `${sign}${whole}.${dec}...`);
    return { ok: true, terminating, simpQ: cq, remQ, repText };
  }

  const Ch9_3 = {
    num: 3, displayNum: 3, grade: 9, part: 1,
    title: 'The World of Numbers',
    subtitle: 'Explore ℕ ⊂ W ⊂ ℤ ⊂ ℚ ⊂ ℝ, irrational √n spiral on the number line, decimal expansions & density',
    icon: '🔢',
    classifyNumber, decimalType,
    modules: [
      {
        id: '9.3.1', num: '3.1', shortTitle: 'Number Sets',
        title: '3.1 Nested Number Systems: ℕ, W, ℤ, ℚ, Irrationals & ℝ',
        explore: 'Numbers fit inside nested sets: Natural (ℕ) inside Whole (W), inside Integers (ℤ), inside Rationals (ℚ). Irrationals sit outside ℚ yet inside Real Numbers (ℝ)!',
        realWorld: 'Bank balances (ℤ), cooking ratios (ℚ), and diagonal measurements √2 (Irrational) each live in specific number systems.',
        keyTerms: 'Natural ℕ, Whole W, Integer ℤ, Rational ℚ (p/q, q≠0), Irrational (ℝ \\ ℚ), Real ℝ.',
        instruction: 'Pick any number token (watch out for √9!) to illuminate every set it belongs to.',
        initState() { return { pick: '√2' }; },
        getReadout(st) {
          const c = classifyNumber(st.pick);
          return [
            { cls: 'blue', text: `Selected: ${st.pick}` },
            { cls: c.irr ? 'orange' : 'green', text: c.irr ? 'Irrational (ℝ \\ ℚ)' : 'Rational (ℚ)' }
          ];
        },
        getObservation(st) { return classifyNumber(st.pick).note; },
        renderStage(st) {
          const c = classifyNumber(st.pick);
          const sets = [
            { k: 'Natural (ℕ)', has: c.nat, desc: '1, 2, 3, ...' },
            { k: 'Whole (W)', has: c.whole, desc: '0, 1, 2, 3, ...' },
            { k: 'Integers (ℤ)', has: c.int, desc: '..., −2, −1, 0, 1, ...' },
            { k: 'Rational (ℚ)', has: c.rat, desc: 'p/q with q ≠ 0' },
            { k: 'Irrational (ℝ\\ℚ)', has: c.irr, desc: '√2, π, non-repeating' },
            { k: 'Real (ℝ)', has: c.real, desc: 'All points on number line' }
          ];
          return `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;">
              ${sets.map(s => `
                <div class="ml-box ${s.has ? (s.k.includes('Irrational') ? 'ml-box-orange' : 'ml-box-green') : ''}" style="opacity:${s.has ? 1 : 0.48};">
                  <strong class="ml-box-lbl">${s.has ? '✓ Member' : '✕ Not In'}: ${s.k}</strong>
                  <div style="font-size:0.78rem;">${s.desc}</div>
                </div>
              `).join('')}
            </div>
          `;
        },
        renderControls(st) {
          const items = ['5', '0', '-7', '3/4', '√9', '√2', 'π'];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Test Number Token</div>
              <div class="ml-btn-row">
                ${items.map(it => `<button class="ml-btn ${st.pick === it ? 'active' : ''}" onclick="MathLabCore.act('pick','${it}')">${it}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) { if (name === 'pick') st.pick = val; },
        challenge: {
          prompt: 'Find the token in the set list that looks like a square root yet is actually a Natural Number!',
          type: 'state',
          hint: 'Evaluate each square root before classifying!',
          verify(st) {
            return st.pick === '√9'
              ? { ok: true, msg: 'Exact! √9 = 3, which is Natural, Whole, Integer, Rational & Real.' }
              : { ok: false, msg: `Currently inspecting ${st.pick}. Look for a square root of a perfect square!` };
          }
        }
      },

      {
        id: '9.3.2', num: '3.2', shortTitle: '√n Spiral & Line',
        title: '3.2 Constructing Irrationals (√2, √3, √5) on the Number Line',
        explore: 'Using a right triangle of legs 1 and √(n−1), the hypotenuse equals √n. A compass centered at 0 drops √n cleanly onto the number line!',
        realWorld: 'Architects and spiral designers (Theodorus spiral) construct exact irrational lengths using right-angle turns.',
        keyTerms: 'Baudhāyana–Pythagoras Theorem, Compass Projection, Irrational Position.',
        instruction: 'Choose target √n (from √2 up to √8) to build its right-triangle construction and compass drop onto the number line.',
        initState() { return { n: 2 }; },
        getReadout(st) {
          const val = Math.round(Math.sqrt(st.n) * 10000) / 10000;
          return [
            { cls: 'blue', text: `Target: √${st.n} ≈ ${val}` },
            { cls: 'purple', text: `Legs: √${st.n - 1} and 1` }
          ];
        },
        getSteps(st) {
          const val = (Math.sqrt(st.n)).toFixed(4);
          return [
            { title: '1. Construct Right Triangle With Legs √(n−1) and 1', formula: `a = √${st.n - 1},   b = 1`, sub: 'The Spiral of Theodorus chains right angles using unit perpendicular steps b = 1.', result: `a²=${st.n - 1}, b²=1` },
            { title: '2. Apply Pythagoras to Locate Exact Irrational Length', formula: `c² = (√${st.n - 1})² + 1² = ${st.n - 1} + 1 = ${st.n}  ⇒  c = √${st.n} ≈ ${val}`, sub: 'Swinging compass arc of radius √n down to the number line plots the exact geometric position!', result: `√${st.n} ≈ ${val}` }
          ];
        },
        getObservation(st) {
          return `Right triangle with base √${st.n - 1} and perpendicular 1 gives hypotenuse √((√${st.n - 1})² + 1²) = √${st.n} ≈ ${(Math.sqrt(st.n)).toFixed(4)} on the number line!`;
        },
        renderSVG(st, core, H) {
          const ox = 110, oy = 310, unit = 120;
          const base = Math.sqrt(st.n - 1), hyp = Math.sqrt(st.n);
          const bx = ox + base * unit, topY = oy - unit, dropX = ox + hyp * unit;
          let out = `
            <line x1="60" y1="${oy}" x2="620" y2="${oy}" stroke="var(--ml-sub)" stroke-width="2.4" marker-end="url(#mlArr_sub)" />
          `;
          for (let k = 0; k <= 3; k++) {
            const tx = ox + k * unit;
            out += `<line x1="${tx}" y1="${oy - 7}" x2="${tx}" y2="${oy + 7}" stroke="var(--ml-sub)" stroke-width="1.6" />
                    <text x="${tx}" y="${oy + 24}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-sub)">${k}</text>`;
          }
          out += `
            <polygon points="${ox},${oy} ${bx},${oy} ${bx},${topY}" fill="var(--ml-blue)" fill-opacity="0.16" stroke="var(--ml-blue)" stroke-width="2.4" />
            <line x1="${ox}" y1="${oy}" x2="${bx}" y2="${topY}" stroke="var(--ml-purple)" stroke-width="3" />
            <path d="M ${bx} ${topY} A ${hyp * unit} ${hyp * unit} 0 0 1 ${dropX} ${oy}" fill="none" stroke="var(--ml-orange)" stroke-width="2" stroke-dasharray="5,3" />
            ${H.svgPoint({ x: dropX, y: oy }, `√${st.n}`, 'var(--ml-green)', '', core.showLabels, { dx: 0, dy: 38 })}
            <text x="${(ox + bx) / 2}" y="${(oy + topY) / 2 - 12}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-purple)">√${st.n}</text>
            <text x="${bx + 12}" y="${(oy + topY) / 2}" font-size="12" font-weight="800" fill="var(--ml-blue)">1</text>
          `;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Construct √n</span><span class="ml-ctrl-val">√${st.n}</span></div>
              <input class="ml-slider" type="range" aria-label="Target n for square root" min="2" max="8" value="${st.n}" oninput="MathLabCore.act('n',this.value)">
              <div class="ml-btn-row">
                ${[2, 3, 5, 7].map(k => `<button class="ml-btn ${st.n === k ? 'active' : ''}" onclick="MathLabCore.act('n',${k})">√${k}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) { st.n = Number(val); },
        challenge: {
          prompt: 'Find the smallest n ≥ 2 here whose compass drop lands strictly to the RIGHT of 2 on the number line!',
          type: 'state',
          hint: 'Since √4 = 2 exactly, which n > 4 is first?',
          verify(st) {
            return st.n === 5
              ? { ok: true, msg: 'Exact! √5 ≈ 2.236 is the first integer square root past √4 = 2.' }
              : { ok: false, msg: `Currently √${st.n} ≈ ${Math.sqrt(st.n).toFixed(2)}. Check where 2 = √4 sits!` };
          }
        }
      },

      {
        id: '9.3.3', num: '3.3', shortTitle: 'Decimal Expansions',
        title: '3.3 Rational Decimals: Terminating vs Non-Terminating Repeating',
        explore: 'Every rational p/q has either a terminating decimal (when reduced denominator q has ONLY prime factors 2 and 5) or a repeating block!',
        realWorld: 'Digital clocks, binary/decimal rounding, and currency precision show why 1/3 repeats while 1/8 terminates.',
        keyTerms: 'Terminating Decimal, Repeating Period, Prime Factors {2, 5}.',
        instruction: 'Change numerator p and denominator q to inspect reduced form and decimal behavior.',
        initState() { return { p: 1, q: 7 }; },
        getReadout(st) {
          const d = decimalType(st.p, st.q);
          return [
            { cls: 'blue', text: `${st.p}/${st.q} = ${d.repText}` },
            { cls: d.terminating ? 'green' : 'orange', text: d.terminating ? 'Terminating' : 'Non-Terminating Repeating' }
          ];
        },
        getSteps(st) {
          const frac = (st.p / st.q).toFixed(6);
          let qTmp = st.q;
          while (qTmp % 2 === 0) qTmp /= 2;
          while (qTmp % 5 === 0) qTmp /= 5;
          const term = qTmp === 1;
          return [
            { title: '1. Factor Denominator q In Lowest Terms', formula: `${st.p}/${st.q} ≈ ${frac}  (Residual after ÷2 & ÷5 = ${qTmp})`, sub: 'Only powers of 2 and 5 divide powers of 10 cleanly.', result: term ? 'Factors: 2, 5 only' : `Factor ${qTmp} present` },
            { title: '2. Classify Rational Decimal Expansion', formula: term ? 'Terminating Decimal' : 'Non-Terminating Repeating (Cyclic) Decimal', sub: 'Every fraction p/q is Rational (ℚ) — either ending or repeating a block of length ≤ q−1!', result: term ? 'Terminating ✓' : 'Repeating ↻' }
          ];
        },
        getObservation(st) {
          const d = decimalType(st.p, st.q);
          return d.terminating
            ? `Reduced denominator ${d.simpQ} factors solely into 2s and 5s, so ${st.p}/${st.q} terminates cleanly!`
            : `Reduced denominator ${d.simpQ} contains prime factor(s) outside {2, 5} (remaining factor ${d.remQ}), forcing a repeating cycle!`;
        },
        renderStage(st) {
          const d = decimalType(st.p, st.q);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ${d.terminating ? 'ml-box-green' : 'ml-box-orange'}">
                <strong class="ml-box-lbl">Decimal Expansion of ${st.p} ÷ ${st.q}</strong>
                <div style="font-family:var(--font-mono);font-size:1.35rem;font-weight:800;margin-top:4px;">${d.repText}</div>
              </div>
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Denominator Prime Test</strong>
                Simplified q = <strong>${d.simpQ}</strong> → after dividing out all 2s &amp; 5s, leftover factor = <strong>${d.remQ}</strong> (${d.remQ === 1 ? 'Terminates!' : 'Repeats!'})
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Numerator p</span><span class="ml-ctrl-val">${st.p}</span></div>
              <input class="ml-slider" type="range" aria-label="Numerator p" min="1" max="15" value="${st.p}" oninput="MathLabCore.act('p',this.value)">
              <div class="ml-ctrl-label"><span>Denominator q</span><span class="ml-ctrl-val">${st.q}</span></div>
              <input class="ml-slider" type="range" aria-label="Denominator q" min="2" max="16" value="${st.q}" oninput="MathLabCore.act('q',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Set a fraction p/q with q = 12 that STILL terminates cleanly because common factors cancel!',
          type: 'state',
          hint: '12 = 3 × 4. Choose numerator p divisible by 3 so the 3 cancels out!',
          verify(st) {
            const d = decimalType(st.p, st.q);
            return (st.q === 12 && d.terminating)
              ? { ok: true, msg: `Great! ${st.p}/12 simplifies to remove factor 3 and terminates (${d.repText}).` }
              : { ok: false, msg: `Currently ${st.p}/${st.q} (${d.terminating ? 'terminates' : 'repeats'}). Set q = 12 and cancel 3!` };
          }
        }
      },

      {
        id: '9.3.4', num: '3.4', shortTitle: 'Density & Midpoints',
        title: '3.4 Density of Rationals: Infinitely Many Numbers Between Two Points',
        explore: 'Between any two distinct numbers a and b, their midpoint (a + b)/2 lies strictly between them. Repeating this zoom demonstrates infinite density!',
        realWorld: 'Precision manufacturing tolerances zoom into finer decimal ranges without ever running out of intermediate values.',
        keyTerms: 'Density Property, Midpoint (a+b)/2, Infinite Zoom.',
        instruction: 'Click Bisect Left or Bisect Right to zoom endlessly between two rational numbers.',
        initState() { return { a: 0, b: 1, step: 0 }; },
        getReadout(st) {
          const m = (st.a + st.b) / 2;
          return [
            { cls: 'blue', text: `Interval [${st.a}, ${st.b}]` },
            { cls: 'green', text: `Midpoint = ${m}` },
            { cls: 'purple', text: `Zoom Level: ${st.step}` }
          ];
        },
        getObservation(st) {
          const m = (st.a + st.b) / 2;
          return `Midpoint (${st.a} + ${st.b}) / 2 = ${m} sits strictly between ${st.a} and ${st.b}. You can halve any non-zero gap forever!`;
        },
        renderSVG(st, core, H) {
          const m = (st.a + st.b) / 2;
          return H.svgNumberLine({
            min: st.a, max: st.b, step: (st.b - st.a) / 4,
            markers: [
              { value: st.a, label: `${st.a}`, color: 'var(--ml-blue)' },
              { value: m, label: `Mid=${m}`, color: 'var(--ml-green)' },
              { value: st.b, label: `${st.b}`, color: 'var(--ml-orange)' }
            ],
            highlightZero: false
          });
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Subdivide Interval (Step ${st.step})</div>
              <div class="ml-btn-row">
                <button class="ml-btn primary" onclick="MathLabCore.act('left')">Zoom Left Half</button>
                <button class="ml-btn primary" onclick="MathLabCore.act('right')">Zoom Right Half</button>
              </div>
            </div>
          `;
        },
        action(st, name) {
          if (st.step >= 10) return;
          const m = (st.a + st.b) / 2;
          if (name === 'left') st.b = m;
          if (name === 'right') st.a = m;
          st.step += 1;
        },
        challenge: {
          prompt: 'Zoom at least 4 levels deep to locate an interval narrower than 0.1 containing rational numbers!',
          type: 'state',
          hint: 'Click Zoom Left Half or Zoom Right Half 4 times (1/2⁴ = 0.0625 < 0.1).',
          verify(st) {
            return (st.b - st.a) < 0.1
              ? { ok: true, msg: `Verified! Interval width ${(st.b - st.a).toFixed(4)} < 0.1 still contains infinite rationals.` }
              : { ok: false, msg: `Current width is ${(st.b - st.a).toFixed(4)}. Zoom further!` };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-3', Ch9_3);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_3;
})(typeof window !== 'undefined' ? window : globalThis);
