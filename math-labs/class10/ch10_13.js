/**
 * Class 10 — Part II, Chapter 13: Statistics (CBSE/NCERT)
 * 6 Interactive Labs: Grouped Frequency & Histogram, Mean (Direct/Assumed/Step-Dev), Median, Mode, Ogive Curves, Empirical Rule
 */
(function (global) {
  'use strict';

  function buildStats(freqs, start, h) {
    const rows = [];
    let sumF = 0, sumFX = 0, cf = 0;
    freqs.forEach((f, i) => {
      const lo = start + i * h, hi = lo + h, xi = (lo + hi) / 2;
      cf += f;
      sumF += f;
      sumFX += f * xi;
      rows.push({ lo, hi, xi, f, fx: f * xi, cf });
    });
    const mean = sumF > 0 ? sumFX / sumF : 0;
    // Median class: first row where cf >= sumF/2
    const n2 = sumF / 2;
    let mIdx = rows.findIndex(r => r.cf >= n2);
    if (mIdx < 0) mIdx = 0;
    const mr = rows[mIdx], cfPrev = mIdx > 0 ? rows[mIdx - 1].cf : 0;
    const median = mr.f > 0 ? mr.lo + ((n2 - cfPrev) / mr.f) * h : mr.lo;
    // Modal class: highest frequency
    let modIdx = 0;
    rows.forEach((r, i) => { if (r.f > rows[modIdx].f) modIdx = i; });
    const f1 = rows[modIdx].f, f0 = modIdx > 0 ? rows[modIdx - 1].f : 0, f2 = modIdx < rows.length - 1 ? rows[modIdx + 1].f : 0;
    const denom = (2 * f1 - f0 - f2);
    const mode = denom > 0 ? rows[modIdx].lo + ((f1 - f0) / denom) * h : rows[modIdx].xi;
    return { rows, sumF, sumFX, mean, mIdx, cfPrev, median, modIdx, f0, f1, f2, mode, h, start };
  }

  function renderHistogramSVG(stats, highlightIdx, highlightColor, markerX, markerLabel) {
    const maxF = Math.max(10, ...stats.rows.map(r => r.f)) + 2;
    const bx = 70, by = 320, bw = 540, bh = 240, barW = bw / stats.rows.length;
    let out = `<line x1="${bx}" y1="${by}" x2="${bx + bw}" y2="${by}" stroke="var(--ml-text-muted)" stroke-width="2"/>`;
    out += `<line x1="${bx}" y1="${by}" x2="${bx}" y2="${by - bh}" stroke="var(--ml-text-muted)" stroke-width="2"/>`;
    stats.rows.forEach((r, i) => {
      const hBar = (r.f / maxF) * bh, x = bx + i * barW, y = by - hBar;
      const isHi = i === highlightIdx;
      const fill = isHi ? (highlightColor || 'rgba(249,115,22,0.42)') : 'rgba(56,189,248,0.22)';
      const stroke = isHi ? 'var(--ml-orange)' : 'var(--ml-blue)';
      out += `<rect x="${x + 2}" y="${y}" width="${barW - 4}" height="${hBar}" fill="${fill}" stroke="${stroke}" stroke-width="${isHi ? 2.5 : 1.5}"/>`;
      out += `<text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="${stroke}">f=${r.f}</text>`;
      out += `<text x="${x + barW / 2}" y="${by + 16}" text-anchor="middle" font-size="10" fill="var(--ml-text-muted)">${r.lo}–${r.hi}</text>`;
    });
    if (markerX !== null && markerX !== undefined) {
      const totalSpan = stats.rows.length * stats.h;
      const px = bx + ((markerX - stats.start) / totalSpan) * bw;
      if (px >= bx && px <= bx + bw) {
        out += `<line x1="${px}" y1="${by - bh - 10}" x2="${px}" y2="${by + 28}" stroke="var(--ml-green)" stroke-width="2.5" stroke-dasharray="5 3"/>`;
        out += `<text x="${px}" y="${by - bh - 16}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)">${markerLabel}: ${markerX.toFixed(2)}</text>`;
      }
    }
    return out;
  }

  const Ch10_13 = {
    num: 13, displayNum: 13, grade: 10, part: 2,
    title: 'Statistics',
    subtitle: 'Grouped Frequency, Mean (Direct, Assumed Mean & Step-Deviation), Grouped Median, Modal Class Mode & Ogive Curves',
    icon: '📊',
    modules: [
      {
        id: '10.13.1', num: '13.1', shortTitle: 'Grouped Data & Marks',
        title: '13.1 Grouped Frequency & Class Marks xᵢ = (Lower + Upper) / 2',
        titleHi: '13.1 वर्गीकृत बारंबारता और वर्ग चिन्ह xᵢ',
        explore: 'Continuous grouped classes replace individual observations with the Class Mark xᵢ = midpoint of each interval! Adjust bar heights to see how N = Σfᵢ and class midpoints behave.',
        realWorld: 'School exam mark distributions, daily electricity bills, age brackets in census reports.',
        keyTerms: 'Class Interval [Lower – Upper), Class Size h, Class Mark xᵢ = (Lower+Upper)/2, Total Frequency N = Σfᵢ.',
        instruction: 'Adjust class frequencies f₂, f₃, f₄ or class width h to reshape the histogram.',
        formulas: [
          { eq: 'Class Mark xᵢ = (Lower Limit + Upper Limit) ÷ 2   |   Class Size h = Upper − Lower', vars: 'Continuous intervals have zero gaps!', condition: 'Always verify intervals are continuous before finding Median or Mode.', example: 'For interval 20–30: xᵢ = (20 + 30)/2 = 25, h = 10' }
        ],
        initState() { return { f1: 4, f2: 8, f3: 14, f4: 9, f5: 5, h: 10 }; },
        getReadout(st) {
          const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, st.h);
          return [{ cls: 'blue', text: `N = Σfᵢ = ${s.sumF}` }, { cls: 'orange', text: `Class Width h = ${st.h}` }, { cls: 'green', text: `Mean ≈ ${s.mean.toFixed(2)}` }];
        },
        getSteps(st) {
          const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, st.h);
          return [
            { title: '1. Find Midpoint Class Marks xᵢ', formula: s.rows.map(r => `[${r.lo}–${r.hi}) → ${r.xi}`).join(' | '), sub: 'Each interval is represented by its exact midpoint.', result: `${s.rows.length} classes` },
            { title: '2. Total Frequency N = Σfᵢ', formula: `${st.f1} + ${st.f2} + ${st.f3} + ${st.f4} + ${st.f5} = ${s.sumF}`, sub: 'Total number of observations across all groups.', result: `N = ${s.sumF}` }
          ];
        },
        getObservation(st) { const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, st.h); return `Across ${s.sumF} students, peak frequency sits in [${s.rows[s.modIdx].lo}–${s.rows[s.modIdx].hi}).`; },
        renderSVG(st) { const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, st.h); return renderHistogramSVG(s, s.modIdx, 'rgba(16,185,129,0.32)', s.mean, 'Mean'); },
        renderControls(st) {
          return ['f1', 'f2', 'f3', 'f4', 'f5'].map((k, idx) => `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Class ${idx + 1} Frequency</span><span class="ml-ctrl-val">${st[k]}</span></div><input class="ml-slider" type="range" min="1" max="20" value="${st[k]}" oninput="MathLabCore.act('${k}',this.value)"></div>`).join('')
            + `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Class Width h</span><span class="ml-ctrl-val">${st.h}</span></div><input class="ml-slider" type="range" min="5" max="20" step="5" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Find the Class Mark xᵢ of the grouped class interval 45 – 55.',
          type: 'numeric',
          hint: '(45 + 55) ÷ 2.',
          verify(st, ans) { return Number(ans) === 50 ? { ok: true, msg: 'Exact! (45 + 55)/2 = 50.' } : { ok: false, msg: 'Average the limits: (45 + 55)/2 = 50!' }; }
        }
      },

      {
        id: '10.13.2', num: '13.2', shortTitle: 'Mean (3 Methods)',
        title: '13.2 Three Methods of Mean: Direct, Assumed Mean (dᵢ) & Step-Deviation (uᵢ)',
        titleHi: '13.2 माध्य की तीनों विधियाँ (प्रत्यक्ष, कल्पित माध्य, पग-विचलन)',
        explore: 'ALL THREE NCERT methods ALWAYS yield the EXACT SAME Mean x̄! Assumed Mean (dᵢ = xᵢ − a) and Step-Deviation (uᵢ = dᵢ/h) exist simply to make big arithmetic smaller!',
        keyTerms: 'Direct x̄ = Σfᵢxᵢ/Σfᵢ, Assumed Mean a + Σfᵢdᵢ/Σfᵢ, Step-Deviation a + (Σfᵢuᵢ/Σfᵢ)×h.',
        instruction: 'Switch between Direct, Assumed Mean, and Step-Deviation OR move Assumed Mean index a — notice the final x̄ never changes!',
        formulas: [
          { eq: 'Direct: x̄ = Σfᵢxᵢ/N   |   Assumed: a + Σfᵢdᵢ/N   |   Step-Dev: a + (Σfᵢuᵢ/N)×h', vars: 'dᵢ = xᵢ − a,  uᵢ = (xᵢ − a)/h', condition: 'Step-deviation shrinks numbers by factor h — great when h is uniform!', example: 'Changing assumed mean a changes Σfᵢdᵢ, NEVER the true mean x̄!' }
        ],
        initState() { return { method: 'step', aIdx: 2, f: [4, 7, 12, 8, 5] }; },
        getReadout(st) {
          const s = buildStats(st.f, 10, 10);
          const a = s.rows[st.aIdx].xi;
          return [{ cls: 'blue', text: `Assumed a = ${a}` }, { cls: 'orange', text: `Method: ${st.method.toUpperCase()}` }, { cls: 'green', text: `Mean x̄ = ${s.mean.toFixed(2)}` }];
        },
        getSteps(st) {
          const s = buildStats(st.f, 10, 10), a = s.rows[st.aIdx].xi;
          let sumFD = 0, sumFU = 0;
          s.rows.forEach(r => { const d = r.xi - a; sumFD += r.f * d; sumFU += r.f * (d / 10); });
          if (st.method === 'direct') {
            return [
              { title: '1. Multiply Each Class Mark by Frequency (fᵢxᵢ)', formula: `Σfᵢxᵢ = ${s.sumFX}   |   N = Σfᵢ = ${s.sumF}`, sub: 'Simple directly, larger numbers when xᵢ is big.', result: `${s.sumFX}` },
              { title: '2. Divide Σfᵢxᵢ ÷ Σfᵢ', formula: `x̄ = ${s.sumFX} ÷ ${s.sumF} = ${s.mean.toFixed(2)}`, sub: 'Exact grouped mean.', result: `x̄ = ${s.mean.toFixed(2)}` }
            ];
          }
          if (st.method === 'assumed') {
            return [
              { title: `1. Pick Assumed Mean a = ${a} & Compute dᵢ = xᵢ − a`, formula: `Σfᵢdᵢ = ${sumFD}`, sub: 'Deviations above a are positive (+), below a are negative (−).', result: `Σfᵢdᵢ = ${sumFD}` },
              { title: '2. Apply Assumed Mean Formula', formula: `x̄ = ${a} + (${sumFD} ÷ ${s.sumF}) = ${a} + ${(sumFD / s.sumF).toFixed(2)} = ${s.mean.toFixed(2)}`, sub: 'Matches Direct Mean identically!', result: `x̄ = ${s.mean.toFixed(2)}` }
            ];
          }
          return [
            { title: `1. Compute Scaled Deviation uᵢ = (xᵢ − ${a}) / 10`, formula: `Σfᵢuᵢ = ${sumFU}`, sub: 'Tiny single-digit integers (−2, −1, 0, +1, +2) make arithmetic effortless!', result: `Σfᵢuᵢ = ${sumFU}` },
            { title: '2. Scale Back by h = 10 & Add a', formula: `x̄ = ${a} + (${sumFU} / ${s.sumF}) × 10 = ${s.mean.toFixed(2)}`, sub: 'Identical x̄ across all three NCERT methods!', result: `x̄ = ${s.mean.toFixed(2)}` }
          ];
        },
        getObservation(st) { const s = buildStats(st.f, 10, 10); return `Whether using Direct, Assumed Mean (a=${s.rows[st.aIdx].xi}), or Step-Deviation, Mean x̄ stays locked at ${s.mean.toFixed(2)}!`; },
        renderSVG(st) {
          const s = buildStats(st.f, 10, 10), a = s.rows[st.aIdx].xi;
          let svg = `<text x="340" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Live Computation Table (Assumed a = ${a}, h = 10)</text>`;
          const headers = ['Class', 'xᵢ', 'fᵢ', st.method === 'direct' ? 'fᵢxᵢ' : (st.method === 'assumed' ? 'dᵢ=xᵢ−a' : 'uᵢ=(xᵢ−a)/h'), st.method === 'direct' ? '—' : (st.method === 'assumed' ? 'fᵢdᵢ' : 'fᵢuᵢ')];
          headers.forEach((hd, i) => { svg += `<text x="${105 + i * 115}" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">${hd}</text>`; });
          svg += `<line x1="50" y1="80" x2="620" y2="80" stroke="var(--ml-border)" stroke-width="1.5"/>`;
          s.rows.forEach((r, idx) => {
            const y = 112 + idx * 42, d = r.xi - a, u = d / 10;
            const c4 = st.method === 'direct' ? r.fx : (st.method === 'assumed' ? d : u);
            const c5 = st.method === 'direct' ? '·' : (st.method === 'assumed' ? r.f * d : r.f * u);
            const isA = idx === st.aIdx;
            if (isA && st.method !== 'direct') svg += `<rect x="50" y="${y - 18}" width="570" height="30" rx="6" fill="rgba(56,189,248,0.14)"/>`;
            [ `${r.lo}–${r.hi}`, r.xi, r.f, c4, c5 ].forEach((val, col) => {
              svg += `<text x="${105 + col * 115}" y="${y}" text-anchor="middle" font-size="12" font-weight="${isA ? 800 : 500}" fill="var(--ml-text)">${val}</text>`;
            });
          });
          svg += `<text x="340" y="345" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-green)">Result Mean x̄ = ${s.mean.toFixed(2)} (Invariant across a & method!)</text>`;
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">
              <button class="ml-pill-btn ${st.method === 'direct' ? 'active' : ''}" onclick="MathLabCore.act('method','direct')">Direct</button>
              <button class="ml-pill-btn ${st.method === 'assumed' ? 'active' : ''}" onclick="MathLabCore.act('method','assumed')">Assumed Mean</button>
              <button class="ml-pill-btn ${st.method === 'step' ? 'active' : ''}" onclick="MathLabCore.act('method','step')">Step-Deviation</button>
            </div></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Pick Assumed Mean Class (a)</span><span class="ml-ctrl-val">Row ${st.aIdx + 1}</span></div><input class="ml-slider" type="range" min="0" max="4" value="${st.aIdx}" oninput="MathLabCore.act('aIdx',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Middle Class Frequency f₃</span><span class="ml-ctrl-val">${st.f[2]}</span></div><input class="ml-slider" type="range" min="2" max="20" value="${st.f[2]}" oninput="MathLabCore.act('f2',this.value)"></div>
          `;
        },
        action(st, n, v) { if (n === 'method') st.method = v; else if (n === 'f2') st.f[2] = Number(v); else st[n] = Number(v); },
        challenge: {
          prompt: 'If Σfᵢuᵢ = 20, Σfᵢ = 50, class size h = 10, and assumed mean a = 25, what is the Mean x̄?',
          type: 'numeric',
          hint: 'x̄ = 25 + (20/50) × 10.',
          verify(st, ans) { return Number(ans) === 29 ? { ok: true, msg: 'Exact! 25 + 0.4×10 = 29.' } : { ok: false, msg: 'Compute 25 + (20/50)×10 = 25 + 4 = 29.' }; }
        }
      },

      {
        id: '10.13.3', num: '13.3', shortTitle: 'Grouped Median',
        title: '13.3 Grouped Median Explorer: Median = l + [(n/2 − cf) / f] × h',
        titleHi: '13.3 वर्गीकृत माध्यक (Median) प्रयोगशाला',
        explore: 'Spot why cf in the Median formula is the cumulative frequency of the class PRECEDING the median class, NOT the median class itself!',
        keyTerms: 'Cumulative Frequency (cf), Median Class (first cf ≥ n/2), Lower Limit l, Frequency f.',
        instruction: 'Adjust class frequencies and locate the Median Class where cumulative frequency cf first crosses n/2.',
        formulas: [
          { eq: 'Median = l + [ (n/2 − cf) / f ] × h', vars: 'l = lower limit of median class; cf = cumulative freq BEFORE median class; f = freq OF median class', condition: 'Biggest NCERT mistake: using median class’s OWN cf instead of PRECEDING cf!', example: 'If n=40, n/2=20 ⇒ find first cf ≥ 20.' }
        ],
        initState() { return { f1: 5, f2: 8, f3: 15, f4: 7, f5: 5 }; },
        getReadout(st) {
          const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, 10);
          return [{ cls: 'blue', text: `n/2 = ${s.sumF / 2}` }, { cls: 'orange', text: `cf_prev = ${s.cfPrev}, f = ${s.rows[s.mIdx].f}` }, { cls: 'green', text: `Median = ${s.median.toFixed(2)}` }];
        },
        getSteps(st) {
          const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, 10), mr = s.rows[s.mIdx];
          return [
            { title: '1. Find n/2 & Locate Median Class', formula: `n = ${s.sumF} ⇒ n/2 = ${s.sumF / 2} ⇒ First cf ≥ ${s.sumF / 2} is ${mr.lo}–${mr.hi} (cf=${mr.cf})`, sub: 'Cumulative frequencies: ' + s.rows.map(r => r.cf).join(', '), result: `${mr.lo}–${mr.hi}` },
            { title: '2. Substitute l, cf (PRECEDING), f & h', formula: `Median = ${mr.lo} + [(${s.sumF / 2} − ${s.cfPrev}) / ${mr.f}] × 10 = ${s.median.toFixed(2)}`, sub: 'Notice cf is from the row ABOVE the median class!', result: `${s.median.toFixed(2)}` }
          ];
        },
        getObservation(st) { const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, 10); return `Median ${s.median.toFixed(2)} splits sorted distribution into two equal halves of ${s.sumF / 2} items.`; },
        renderSVG(st) { const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, 10); return renderHistogramSVG(s, s.mIdx, 'rgba(16,185,129,0.38)', s.median, 'Median'); },
        renderControls(st) {
          return ['f1', 'f2', 'f3', 'f4', 'f5'].map((k, idx) => `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Class ${10 + idx * 10}–${20 + idx * 10}</span><span class="ml-ctrl-val">${st[k]}</span></div><input class="ml-slider" type="range" min="1" max="20" value="${st[k]}" oninput="MathLabCore.act('${k}',this.value)"></div>`).join('');
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'If n = 50, median class is 20–30 (f = 15), and cumulative frequency up to 10–20 is cf = 10, compute the Median.',
          type: 'numeric',
          hint: '20 + ((25 − 10)/15) × 10.',
          verify(st, ans) { return Number(ans) === 30 ? { ok: true, msg: 'Exact! 20 + (15/15)×10 = 30!' } : { ok: false, msg: 'Substitute n/2=25, cf=10, f=15, h=10: 20 + 10 = 30!' }; }
        }
      },

      {
        id: '10.13.4', num: '13.4', shortTitle: 'Grouped Mode',
        title: '13.4 Grouped Mode Explorer: Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h',
        titleHi: '13.4 वर्गीकृत बहुलक (Mode) प्रयोगशाला',
        explore: 'The Modal Class has the tallest bar (f₁). Notice how neighboring bars f₀ (left) and f₂ (right) pull the Mode slightly toward whichever neighbor is taller!',
        keyTerms: 'Modal Class (max f₁), Preceding f₀, Succeeding f₂, Pull Effect.',
        instruction: 'Increase f₀ vs f₂ around f₁ and watch the Mode shift left toward f₀ or right toward f₂!',
        formulas: [
          { eq: 'Mode = l + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × h', vars: 'f₁ = modal freq, f₀ = preceding freq, f₂ = succeeding freq', condition: 'If f₀ = f₂ (symmetric neighbors), Mode sits right at midpoint l + h/2!', example: 'When f₀ > f₂, Mode shifts left of center toward lower limit l.' }
        ],
        initState() { return { f1: 5, f2: 11, f3: 18, f4: 7, f5: 4 }; },
        getReadout(st) {
          const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, 10);
          return [{ cls: 'blue', text: `f₀=${s.f0}, f₁=${s.f1}, f₂=${s.f2}` }, { cls: 'green', text: `Mode = ${s.mode.toFixed(2)}` }];
        },
        getSteps(st) {
          const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, 10), r = s.rows[s.modIdx];
          return [
            { title: '1. Identify Modal Class (Tallest Bar f₁)', formula: `Max f₁ = ${s.f1} in [${r.lo}–${r.hi})  ⇒  l = ${r.lo}, f₀ = ${s.f0}, f₂ = ${s.f2}`, sub: 'Compare heights of immediate left & right bars.', result: `${r.lo}–${r.hi}` },
            { title: '2. Apply Grouped Mode Formula', formula: `Mode = ${r.lo} + [(${s.f1} − ${s.f0}) / (${2 * s.f1} − ${s.f0} − ${s.f2})] × 10 = ${s.mode.toFixed(2)}`, sub: `${s.f0 > s.f2 ? 'Left bar taller → pulls Mode left!' : (s.f2 > s.f0 ? 'Right bar taller → pulls Mode right!' : 'Balanced neighbors → Mode = midpoint!')}`, result: `${s.mode.toFixed(2)}` }
          ];
        },
        getObservation(st) { const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, 10); return `Mode = ${s.mode.toFixed(2)} lies inside modal class [${s.rows[s.modIdx].lo}–${s.rows[s.modIdx].hi}).`; },
        renderSVG(st) { const s = buildStats([st.f1, st.f2, st.f3, st.f4, st.f5], 10, 10); return renderHistogramSVG(s, s.modIdx, 'rgba(249,115,22,0.38)', s.mode, 'Mode'); },
        renderControls(st) {
          return ['f2', 'f3', 'f4'].map(k => `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>${k === 'f2' ? 'Left Neighbor (f₀)' : (k === 'f3' ? 'Center Peak (f₁)' : 'Right Neighbor (f₂)')}</span><span class="ml-ctrl-val">${st[k]}</span></div><input class="ml-slider" type="range" min="2" max="20" value="${st[k]}" oninput="MathLabCore.act('${k}',this.value)"></div>`).join('');
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'If modal class is 30–40 with f₁ = 15, f₀ = 10, and f₂ = 10 (equal neighbors), what is the Mode?',
          type: 'numeric',
          hint: '30 + ((15 − 10) / (30 − 10 − 10)) × 10.',
          verify(st, ans) { return Number(ans) === 35 ? { ok: true, msg: 'Exact! Symmetric neighbors always give exact midpoint 35!' } : { ok: false, msg: '30 + (5/10)×10 = 35!' }; }
        }
      },

      {
        id: '10.13.5', num: '13.5', shortTitle: 'Ogive Curves',
        title: '13.5 Less-Than & More-Than Ogive Curves (Graphical Median at Intersection)',
        titleHi: '13.5 संचयी बारंबारता वक्र (ओजाइव) और माध्यक',
        explore: 'Plot Less-Than Ogive (Upper Limits vs CF) alongside More-Than Ogive (Lower Limits vs Reverse CF)! Where the two curves cross, dropping down to the x-axis gives the EXACT Median!',
        keyTerms: 'Less-Than Ogive (Rising), More-Than Ogive (Falling), Graphical Median Intersection (y = N/2).',
        instruction: 'Toggle Less-Than, More-Than, or Both Ogives and adjust frequencies to move the Median intersection.',
        formulas: [
          { eq: 'Less-Than Points = (Upper Limit, Less-Than CF)   |   More-Than = (Lower Limit, More-Than CF)', vars: 'Intersection Y-coordinate ALWAYS equals N/2!', condition: 'X-coordinate of intersection equals Grouped Median!', example: 'If N=40, both curves ALWAYS cross at height y = 20!' }
        ],
        initState() { return { show: 'both', f: [4, 8, 12, 10, 6] }; },
        getReadout(st) {
          const s = buildStats(st.f, 10, 10);
          return [{ cls: 'blue', text: `N = ${s.sumF} (Cross at y = ${s.sumF / 2})` }, { cls: 'green', text: `Graphical Median = ${s.median.toFixed(2)}` }];
        },
        getSteps(st) {
          const s = buildStats(st.f, 10, 10);
          return [
            { title: '1. Construct Less-Than & More-Than Points', formula: `Less-Than y: ${s.rows.map(r => r.cf).join(', ')}`, sub: 'Upper limits 20,30,40,50,60 rise to N; Lower limits 10..50 fall from N.', result: `N = ${s.sumF}` },
            { title: '2. Read Intersection X-Coordinate', formula: `Curves meet at (${s.median.toFixed(2)}, ${s.sumF / 2})`, sub: 'Dropping perpendicular to x-axis reads Median directly!', result: `${s.median.toFixed(2)}` }
          ];
        },
        getObservation(st) { const s = buildStats(st.f, 10, 10); return `Both ogives meet at height N/2 = ${s.sumF / 2}, predicting Median = ${s.median.toFixed(2)}.`; },
        renderSVG(st) {
          const s = buildStats(st.f, 10, 10), bx = 70, by = 320, bw = 540, bh = 250;
          const mapX = v => bx + ((v - 10) / 50) * bw, mapY = y => by - (y / s.sumF) * bh;
          let svg = `<line x1="${bx}" y1="${by}" x2="${bx + bw}" y2="${by}" stroke="var(--ml-text-muted)" stroke-width="2"/><line x1="${bx}" y1="${by}" x2="${bx}" y2="${by - bh}" stroke="var(--ml-text-muted)" stroke-width="2"/>`;
          [10, 20, 30, 40, 50, 60].forEach(v => { svg += `<text x="${mapX(v)}" y="${by + 18}" text-anchor="middle" font-size="11" fill="var(--ml-text-muted)">${v}</text>`; });
          const lessPts = [[10, 0], ...s.rows.map(r => [r.hi, r.cf])];
          const morePts = [];
          let rem = s.sumF;
          s.rows.forEach(r => { morePts.push([r.lo, rem]); rem -= r.f; });
          morePts.push([60, 0]);
          if (st.show === 'less' || st.show === 'both') {
            svg += `<polyline points="${lessPts.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--ml-blue)" stroke-width="3"/>`;
          }
          if (st.show === 'more' || st.show === 'both') {
            svg += `<polyline points="${morePts.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--ml-orange)" stroke-width="3"/>`;
          }
          if (st.show === 'both') {
            const mx = mapX(s.median), my = mapY(s.sumF / 2);
            svg += `<line x1="${mx}" y1="${my}" x2="${mx}" y2="${by}" stroke="var(--ml-green)" stroke-width="2.5" stroke-dasharray="5 3"/>`;
            svg += `<circle cx="${mx}" cy="${my}" r="6" fill="var(--ml-green)"/>`;
            svg += `<text x="${mx}" y="${my - 12}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)">Median = ${s.median.toFixed(1)}</text>`;
          }
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">
              <button class="ml-pill-btn ${st.show === 'both' ? 'active' : ''}" onclick="MathLabCore.act('show','both')">Both Ogives</button>
              <button class="ml-pill-btn ${st.show === 'less' ? 'active' : ''}" onclick="MathLabCore.act('show','less')">Less-Than</button>
              <button class="ml-pill-btn ${st.show === 'more' ? 'active' : ''}" onclick="MathLabCore.act('show','more')">More-Than</button>
            </div></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Middle Class [30–40) Freq</span><span class="ml-ctrl-val">${st.f[2]}</span></div><input class="ml-slider" type="range" min="2" max="24" value="${st.f[2]}" oninput="MathLabCore.act('f2',this.value)"></div>
          `;
        },
        action(st, n, v) { if (n === 'show') st.show = v; else if (n === 'f2') st.f[2] = Number(v); },
        challenge: {
          prompt: 'If total frequency N = 60, at what y-value do the Less-Than and More-Than ogives intersect?',
          type: 'numeric',
          hint: 'Intersection height is always N/2.',
          verify(st, ans) { return Number(ans) === 30 ? { ok: true, msg: 'Exact! Both curves cross at y = 60/2 = 30!' } : { ok: false, msg: 'Compute N/2 = 60/2 = 30!' }; }
        }
      },

      {
        id: '10.13.6', num: '13.6', shortTitle: 'Empirical Rule & Outlier',
        title: '13.6 Empirical Relation: 3·Median = Mode + 2·Mean & Outlier Resistance',
        titleHi: '13.6 आनुभविक संबंध और आउटलायर प्रभाव',
        explore: 'Drag one extreme outlier salary upward and watch Mean shoot upward while Median barely budges! Also verify NCERT’s empirical bridge: 3 × Median = Mode + 2 × Mean.',
        keyTerms: '3·Median = Mode + 2·Mean, Mean Sensitivity to Outliers, Median Stability.',
        instruction: 'Slide the 5th value (Outlier) from 20 up to 200 and compare Mean vs Median jump!',
        formulas: [
          { eq: '3 Median = Mode + 2 Mean   ⇒   Mode = 3 Median − 2 Mean', vars: 'Approximate empirical relation for moderately skewed distributions', condition: 'Never drag Mean directly into skewed income reports without checking Median!', example: 'Mean = 24, Median = 26 ⇒ Mode = 3(26) − 2(24) = 30' }
        ],
        initState() { return { x5: 30 }; },
        getReadout(st) {
          const vals = [12, 16, 20, 22, st.x5];
          const mean = vals.reduce((a, b) => a + b, 0) / 5, med = vals[2];
          return [{ cls: 'blue', text: `Data: [12,16,20,22,${st.x5}]` }, { cls: 'orange', text: `Mean = ${mean.toFixed(1)}` }, { cls: 'green', text: `Median = ${med}` }];
        },
        getSteps(st) {
          const mean = (12 + 16 + 20 + 22 + st.x5) / 5;
          return [
            { title: '1. Observe Mean Reaction to Extreme Outlier', formula: `Mean = (70 + ${st.x5}) / 5 = ${mean.toFixed(1)}`, sub: 'Every single point pulls Mean proportionally!', result: `${mean.toFixed(1)}` },
            { title: '2. Observe Median Resistance', formula: 'Median remains locked at middle 3rd value = 20!', sub: 'Median ignores how extreme the 5th value becomes!', result: 'Median = 20' }
          ];
        },
        getObservation(st) { const mean = (70 + st.x5) / 5; return `Raising the top outlier to ${st.x5} jumps Mean to ${mean.toFixed(1)} while Median holds steady at 20!`; },
        renderSVG(st) {
          const vals = [12, 16, 20, 22, st.x5], mean = vals.reduce((a, b) => a + b, 0) / 5;
          const mapX = v => 60 + ((v - 10) / 195) * 560;
          let svg = `<line x1="60" y1="210" x2="620" y2="210" stroke="var(--ml-text-muted)" stroke-width="2.5"/>`;
          vals.forEach((v, i) => {
            const x = mapX(v);
            svg += `<circle cx="${x}" cy="210" r="8" fill="${i === 4 ? 'var(--ml-rose)' : 'var(--ml-blue)'}"/>`;
            svg += `<text x="${x}" y="192" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ml-text)">${v}</text>`;
          });
          svg += `<line x1="${mapX(20)}" y1="230" x2="${mapX(20)}" y2="295" stroke="var(--ml-green)" stroke-width="3"/><text x="${mapX(20)}" y="315" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)">Median = 20</text>`;
          svg += `<line x1="${mapX(mean)}" y1="120" x2="${mapX(mean)}" y2="180" stroke="var(--ml-orange)" stroke-width="3"/><text x="${mapX(mean)}" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">Mean = ${mean.toFixed(1)}</text>`;
          return svg;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>5th Data Value (Outlier)</span><span class="ml-ctrl-val">${st.x5}</span></div><input class="ml-slider" type="range" min="24" max="200" step="2" value="${st.x5}" oninput="MathLabCore.act('x5',this.value)"></div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'Using 3·Median = Mode + 2·Mean, find Mode when Median = 26 and Mean = 24.',
          type: 'numeric',
          hint: 'Mode = 3(26) − 2(24).',
          verify(st, ans) { return Number(ans) === 30 ? { ok: true, msg: 'Exact! 78 − 48 = 30!' } : { ok: false, msg: 'Mode = 3(26) − 2(24) = 78 − 48 = 30.' }; }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-13', Ch10_13);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_13;
})(typeof window !== 'undefined' ? window : globalThis);
