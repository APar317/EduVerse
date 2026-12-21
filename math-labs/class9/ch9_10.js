/**
 * Class 9 — Part II, Chapter 10: How Quantities Combine – Understanding Data (NCERT Ganita Manjari)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function statsOf(arr) {
    if (!arr.length) return { mean: 0, median: 0, mode: 'None' };
    const sorted = [...arr].sort((a, b) => a - b);
    const mean = Math.round((sorted.reduce((s, x) => s + x, 0) / sorted.length) * 100) / 100;
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 1 ? sorted[mid] : Math.round(((sorted[mid - 1] + sorted[mid]) / 2) * 100) / 100;
    const freq = {};
    sorted.forEach(x => { freq[x] = (freq[x] || 0) + 1; });
    const maxF = Math.max(...Object.values(freq));
    const modes = Object.keys(freq).filter(k => freq[k] === maxF);
    return { mean, median, mode: maxF === 1 ? 'No repeat' : modes.join(', ') };
  }

  function weightedMean(n1, m1, n2, m2) {
    const tot = n1 + n2;
    return tot > 0 ? Math.round(((n1 * m1 + n2 * m2) / tot) * 100) / 100 : 0;
  }

  const Ch9_10 = {
    num: 10, displayNum: 10, grade: 9, part: 2,
    title: 'How Quantities Combine – Understanding Data',
    subtitle: 'Observe outlier pull on Mean vs Median, combine weighted group averages & compare stacked bar charts',
    icon: '📊',
    statsOf, weightedMean,
    modules: [
      {
        id: '9.10.1', num: '10.1', shortTitle: 'Mean, Median & Outliers',
        title: '10.1 Mean, Median, Mode & Outlier Sensitivity',
        explore: 'Compare Mean (balance point), Median (middle value), and Mode (most frequent). Drag the last data value into an extreme outlier to watch Mean get pulled while Median stays steady!',
        realWorld: 'Income reports prefer Median over Mean because a single billionaire outlier pulls the Mean upward sharply.',
        keyTerms: 'Mean (Σx / n), Median (Middle Ordered Value), Mode, Outlier.',
        instruction: 'Adjust the 5th value (Outlier Slider) and watch Mean vs Median respond.',
        initState() { return { base: [12, 14, 14, 16], extra: 18 }; },
        getReadout(st) {
          const s = statsOf([...st.base, st.extra]);
          return [
            { cls: 'orange', text: `Mean = ${s.mean}` },
            { cls: 'green', text: `Median = ${s.median}` },
            { cls: 'purple', text: `Mode = ${s.mode}` }
          ];
        },
        getSteps(st) {
          const arr = [...st.base, st.extra].sort((a, b) => a - b);
          const n = arr.length, sum = arr.reduce((a, b) => a + b, 0);
          const mean = Number((sum / n).toFixed(2));
          const med = arr[Math.floor(n / 2)];
          return [
            { title: '1. Compute Mean (Arithmetic Average)', formula: `Sum ÷ ${n} = (${arr.join(' + ')}) ÷ ${n} = ${sum} ÷ ${n} = ${mean}`, sub: `Slider x = ${st.extra} shifts Mean linearly.`, result: `Mean = ${mean}` },
            { title: '2. Find Sorted Median & Most Frequent Mode', formula: `Sorted [${arr.join(', ')}] → Middle = ${med}`, sub: 'Notice Median stays anchored near centre even if x spikes way higher!', result: `Median = ${med}` }
          ];
        },
        getObservation(st) {
          const all = [...st.base, st.extra];
          const s = statsOf(all);
          return `Dataset [${all.join(', ')}] → Mean = ${s.mean}, Median = ${s.median}. Notice even if x₅ jumps to 80, Median stays locked at 14!`;
        },
        renderStage(st) {
          const all = [...st.base, st.extra].sort((a, b) => a - b);
          const s = statsOf(all);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-tile-row" style="justify-content:center;">
                ${all.map((v, i) => `<div class="ml-tile ${i === 2 ? 'green' : 'blue'}">${v}${i === 2 ? ' (Med)' : ''}</div>`).join('')}
              </div>
              <div class="ml-box ml-box-orange">
                <strong class="ml-box-lbl">Outlier Gap: |Mean − Median| = ${Math.abs(s.mean - s.median).toFixed(2)}</strong>
                <div>Sum = ${all.reduce((a, b) => a + b, 0)} ÷ 5 = <strong>${s.mean}</strong></div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>5th Data Point (Try Outlier!)</span><span class="ml-ctrl-val">${st.extra}</span></div>
              <input class="ml-slider" type="range" aria-label="5th value" min="10" max="80" value="${st.extra}" oninput="MathLabCore.act('extra',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st.extra = Number(val); },
        challenge: {
          prompt: 'Pull the 5th value upward so that Mean exceeds Median by MORE than 10 units!',
          type: 'state',
          hint: 'Raise the 5th value past 65 so Mean > 24 while Median = 14.',
          verify(st) {
            const s = statsOf([...st.base, st.extra]);
            return (s.mean - s.median > 10)
              ? { ok: true, msg: `Verified! Mean (${s.mean}) − Median (${s.median}) = ${(s.mean - s.median).toFixed(2)} > 10.` }
              : { ok: false, msg: `Currently Mean − Median = ${(s.mean - s.median).toFixed(2)}. Push the outlier higher!` };
          }
        }
      },

      {
        id: '9.10.2', num: '10.2', shortTitle: 'Weighted Averages',
        title: '10.2 Weighted Averages: Combining Groups of Unequal Size',
        explore: 'When combining Class A (n₁ students, avg m₁) and Class B (n₂ students, avg m₂), the combined average is (n₁m₁ + n₂m₂) / (n₁ + n₂) — weighted toward the larger group!',
        realWorld: 'Mixing sugar solutions of different volumes or combining exam averages across sections requires weighted averages.',
        keyTerms: 'Weighted Mean, Group Weight (n₁, n₂), Naive Average Trap.',
        instruction: 'Vary Group A size n₁ vs Group B size n₂ and compare True Weighted Mean against simple (m₁+m₂)/2.',
        initState() { return { n1: 30, m1: 80, n2: 10, m2: 60 }; },
        getReadout(st) {
          const wm = weightedMean(st.n1, st.m1, st.n2, st.m2);
          const naive = (st.m1 + st.m2) / 2;
          return [
            { cls: 'green', text: `Weighted Mean = ${wm}` },
            { cls: 'orange', text: `Simple (m₁+m₂)/2 = ${naive}` }
          ];
        },
        getSteps(st) {
          const s1 = st.n1 * st.m1, s2 = st.n2 * st.m2, tot = st.n1 + st.n2;
          const wm = weightedMean(st.n1, st.m1, st.n2, st.m2);
          return [
            { title: 'Group A Total Contribution', formula: 'n₁ × m₁', sub: `${st.n1} × ${st.m1}`, result: `${s1}` },
            { title: 'Group B Total Contribution', formula: 'n₂ × m₂', sub: `${st.n2} × ${st.m2}`, result: `${s2}` },
            { title: 'Divide Total Sum by Total Count', formula: '(n₁m₁ + n₂m₂) ÷ (n₁ + n₂)', sub: `(${s1} + ${s2}) ÷ (${st.n1} + ${st.n2}) = ${s1 + s2} ÷ ${tot}`, result: `${wm}` }
          ];
        },
        getObservation(st) {
          const wm = weightedMean(st.n1, st.m1, st.n2, st.m2);
          return `Total score = ${st.n1}×${st.m1} + ${st.n2}×${st.m2} = ${st.n1 * st.m1 + st.n2 * st.m2} across ${st.n1 + st.n2} students → ${wm}. Notice it pulls closer to the larger group!`;
        },
        renderStage(st) {
          const wm = weightedMean(st.n1, st.m1, st.n2, st.m2);
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="ml-box ml-box-blue">Group A: <strong>${st.n1}</strong> students × avg <strong>${st.m1}</strong> = ${st.n1 * st.m1}</div>
              <div class="ml-box ml-box-purple">Group B: <strong>${st.n2}</strong> students × avg <strong>${st.m2}</strong> = ${st.n2 * st.m2}</div>
              <div class="ml-box ml-box-green">Combined Weighted Average = <strong>${wm}</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Group A Size n₁</span><span class="ml-ctrl-val">${st.n1}</span></div>
              <input class="ml-slider" type="range" aria-label="Group A size" min="5" max="50" value="${st.n1}" oninput="MathLabCore.act('n1',this.value)">
              <div class="ml-ctrl-label"><span>Group B Size n₂</span><span class="ml-ctrl-val">${st.n2}</span></div>
              <input class="ml-slider" type="range" aria-label="Group B size" min="5" max="50" value="${st.n2}" oninput="MathLabCore.act('n2',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'When does the Weighted Mean equal the simple midpoint (m₁ + m₂) / 2 = 70?',
          type: 'state',
          hint: 'Make both groups have the exact same size n₁ = n₂!',
          verify(st) {
            return st.n1 === st.n2
              ? { ok: true, msg: `Exact! When n₁ = n₂ = ${st.n1}, equal weights give 70.` }
              : { ok: false, msg: `Currently n₁=${st.n1}, n₂=${st.n2} → weighted mean=${weightedMean(st.n1, st.m1, st.n2, st.m2)}.` };
          }
        }
      },

      {
        id: '9.10.3', num: '10.3', shortTitle: 'Frequency & Bars',
        title: '10.3 Frequency Distribution Table & Live Bar Chart',
        explore: 'Organise raw observations into a structured Frequency Table and watch the Bar Chart scale proportionally with zero distortion!',
        realWorld: 'School surveys, inventory trackers, and election summaries convert raw tallies into bar charts.',
        keyTerms: 'Frequency, Total Count (N), Relative Frequency (%), Scaled Bar Chart.',
        instruction: 'Adjust counts for each transport category and observe percentage share.',
        initState() { return { walk: 14, cycle: 9, bus: 12, car: 5 }; },
        getReadout(st) {
          const N = st.walk + st.cycle + st.bus + st.car;
          return [{ cls: 'blue', text: `Total Students N = ${N}` }];
        },
        getObservation(st) {
          const N = st.walk + st.cycle + st.bus + st.car;
          return `Walk: ${Math.round((st.walk / N) * 100)}%, Cycle: ${Math.round((st.cycle / N) * 100)}%, Bus: ${Math.round((st.bus / N) * 100)}%, Car: ${Math.round((st.car / N) * 100)}%.`;
        },
        renderSVG(st) {
          const items = [['Walk', st.walk, 'var(--ml-green)'], ['Cycle', st.cycle, 'var(--ml-blue)'], ['Bus', st.bus, 'var(--ml-orange)'], ['Car', st.car, 'var(--ml-purple)']];
          const maxV = Math.max(10, ...items.map(x => x[1]));
          let out = `<line x1="90" y1="300" x2="590" y2="300" stroke="var(--ml-sub)" stroke-width="2" />`;
          items.forEach(([lbl, v, col], i) => {
            const x = 135 + i * 115, h = Math.round((v / maxV) * 200), y = 300 - h;
            out += `<rect x="${x}" y="${y}" width="54" height="${h}" rx="6" fill="${col}" fill-opacity="0.82" />`;
            out += `<text x="${x + 27}" y="${y - 8}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">${v}</text>`;
            out += `<text x="${x + 27}" y="322" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-sub)">${lbl}</text>`;
          });
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              ${[['walk', 'Walk'], ['cycle', 'Cycle'], ['bus', 'Bus'], ['car', 'Car']].map(([k, lbl]) => `
                <div class="ml-ctrl-label"><span>${lbl}</span><span class="ml-ctrl-val">${st[k]}</span></div>
                <input class="ml-slider" type="range" aria-label="${lbl}" min="1" max="25" value="${st[k]}" oninput="MathLabCore.act('${k}',this.value)">
              `).join('')}
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Adjust the counts so that Walk makes up AT LEAST 50% of all surveyed students!',
          type: 'state',
          hint: 'Make Walk ≥ Cycle + Bus + Car.',
          verify(st) {
            const tot = st.walk + st.cycle + st.bus + st.car;
            return st.walk * 2 >= tot
              ? { ok: true, msg: `Verified! Walk = ${st.walk}/${tot} (${Math.round((st.walk / tot) * 100)}%).` }
              : { ok: false, msg: `Walk is ${st.walk}/${tot} (${Math.round((st.walk / tot) * 100)}%). Reach 50%!` };
          }
        }
      },

      {
        id: '9.10.4', num: '10.4', shortTitle: 'Stacked vs 100%',
        title: '10.4 Stacked Bar Charts vs 100% Stacked Comparison',
        explore: 'Compare raw Stacked Bars (shows total size + breakdown) against 100% Stacked Bars (equal height 100% bars highlighting internal share regardless of total size)!',
        realWorld: 'Demographers use 100% stacked bars to compare budget or fuel share across small vs large cities.',
        keyTerms: 'Stacked Bar, 100% Proportional Stacked Bar, Composition Share.',
        instruction: 'Toggle between Absolute Stacked and 100% Normalized Stacked views.',
        initState() { return { mode100: false, aPass: 40, aFail: 10, bPass: 90, bFail: 30 }; },
        getReadout(st) {
          const pA = Math.round((st.aPass / (st.aPass + st.aFail)) * 100);
          const pB = Math.round((st.bPass / (st.bPass + st.bFail)) * 100);
          return [
            { cls: 'blue', text: `School A Pass Rate = ${pA}% (${st.aPass}/50)` },
            { cls: 'orange', text: `School B Pass Rate = ${pB}% (${st.bPass}/120)` }
          ];
        },
        getSteps(st) {
          const aTot = st.aPass + st.aFail, bTot = st.bPass + st.bFail;
          const rA = Number(((st.aPass / (aTot || 1)) * 100).toFixed(1));
          const rB = Number(((st.bPass / (bTot || 1)) * 100).toFixed(1));
          return [
            { title: '1. Normalize Raw Counts to Percentage Basis (Per 100)', formula: `School A: ${st.aPass}/${aTot} × 100 = ${rA}%   |   School B: ${st.bPass}/${bTot} × 100 = ${rB}%`, sub: 'Raw pass counts deceive when school totals differ (50 vs 120)!', result: `${rA}% vs ${rB}%` },
            { title: '2. Compare True Performance Rate', formula: rA > rB ? `School A higher rate (${rA}% > ${rB}%) despite fewer students!` : `School B higher rate (${rB}% ≥ ${rA}%)`, sub: 'Always scale comparisons to common denominator (100%).', result: rA >= rB ? 'School A Leads' : 'School B Leads' }
          ];
        },
        getObservation(st) {
          return st.mode100
            ? '100% Stacked Mode: Both bars stretch to 100% height, immediately revealing School A has a higher pass percentage (80% vs 75%)!'
            : 'Absolute Mode: School B looks taller because it has 120 students vs 50, hiding percentage share!';
        },
        renderStage(st) {
          const totA = st.aPass + st.aFail, totB = st.bPass + st.bFail;
          const hA = st.mode100 ? 180 : Math.round((totA / 140) * 180);
          const hB = st.mode100 ? 180 : Math.round((totB / 140) * 180);
          const passHA = Math.round((st.aPass / totA) * hA), passHB = Math.round((st.bPass / totB) * hB);
          return `
            <div style="display:flex;justify-content:center;align-items:flex-end;gap:60px;height:210px;padding:12px;">
              <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
                <div style="width:76px;height:${hA}px;display:flex;flex-direction:column;border-radius:8px;overflow:hidden;border:1px solid var(--ml-border);">
                  <div style="height:${hA - passHA}px;background:var(--ml-rose);"></div>
                  <div style="height:${passHA}px;background:var(--ml-green);"></div>
                </div>
                <strong>School A (${Math.round((st.aPass / totA) * 100)}%)</strong>
              </div>
              <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
                <div style="width:76px;height:${hB}px;display:flex;flex-direction:column;border-radius:8px;overflow:hidden;border:1px solid var(--ml-border);">
                  <div style="height:${hB - passHB}px;background:var(--ml-rose);"></div>
                  <div style="height:${passHB}px;background:var(--ml-green);"></div>
                </div>
                <strong>School B (${Math.round((st.bPass / totB) * 100)}%)</strong>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn ${!st.mode100 ? 'active' : ''}" onclick="MathLabCore.act('m',false)">Absolute Stacked</button>
                <button class="ml-btn ${st.mode100 ? 'active' : ''}" onclick="MathLabCore.act('m',true)">100% Stacked</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) { if (name === 'm') st.mode100 = !!val; },
        challenge: {
          prompt: 'Which view (Absolute Stacked vs 100% Stacked) lets you compare Pass % directly even when School B has 120 students vs 50 in School A? Switch to it!',
          type: 'state',
          hint: 'Normalize both bars to equal 100% height!',
          verify(st) {
            return st.mode100
              ? { ok: true, msg: 'Exact! 100% Stacked Bar Charts compare proportional shares fairly.' }
              : { ok: false, msg: 'Switch to 100% Stacked mode!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-10', Ch9_10);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_10;
})(typeof window !== 'undefined' ? window : globalThis);
