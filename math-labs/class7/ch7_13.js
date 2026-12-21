/**
 * Class 7 — Part II, Chapter 13 (Part II Ch 5): Connecting the Dots... (NCERT Ganita Prakash)
 * 4 Interactive Statistics & Data Visualisation Modules — Dot Plots, Mean vs Median (Outliers), Clustered Double Column Graph & Data Detective
 */
(function (global) {
  'use strict';

  function calcStats(arr) {
    if (!arr.length) return { count: 0, mean: 0, median: 0, min: 0, max: 0, range: 0 };
    const sorted = [...arr].sort((a, b) => a - b);
    const sum = sorted.reduce((s, v) => s + v, 0);
    const mean = Math.round((sum / sorted.length) * 100) / 100;
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 1 ? sorted[mid] : Math.round(((sorted[mid - 1] + sorted[mid]) / 2) * 100) / 100;
    return { count: sorted.length, mean, median, min: sorted[0], max: sorted[sorted.length - 1], range: sorted[sorted.length - 1] - sorted[0], sorted };
  }

  const Ch7_13 = {
    num: 13,
    grade: 7,
    part: 2,
    title: 'Connecting the Dots...',
    subtitle: 'Build dot plots to inspect range & clusters, balance Mean vs Median under outliers & read clustered column graphs',
    icon: '📈',
    calcStats,
    modules: [
      {
        id: '7.13.1',
        num: '13.1',
        shortTitle: 'Dot Plots & Spread',
        title: '13.1 Interactive Dot Plots: Clusters, Range & Variability',
        explore: 'Dot plots arrange every data point directly above a number line so minimum, maximum, range, and clustering appear at a glance.',
        keyTerms: 'Dot Plot, Range (Max − Min), Cluster, Arithmetic Mean.',
        instruction: 'Click any value tick (0 to 12) below to add a dot, or remove the last point, and observe how Spread & Mean change!',
        supportsUndo: true,
        initState() {
          // NCERT Shreyas bat-ball bounces: 6, 2, 9, 5, 4, 6, 3, 5 (mean = 5)
          return { vals: [6, 2, 9, 5, 4, 6, 3, 5] };
        },
        getReadout(st) {
          const s = calcStats(st.vals);
          return [
            { cls: 'blue', text: `Mean = ${s.mean}` },
            { cls: 'purple', text: `Median = ${s.median}` },
            { cls: 'orange', text: `Range = ${s.range} (${s.min} to ${s.max})` }
          ];
        },
        getSteps(st) {
          const sorted = st.vals.slice().sort((a, b) => a - b);
          const n = sorted.length;
          const sum = sorted.reduce((a, b) => a + b, 0);
          const mean = Number((sum / n).toFixed(2));
          const mid = Math.floor(n / 2);
          const median = n % 2 === 1 ? sorted[mid] : Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2));
          return [
            { title: '1. Compute Mean (Fair Share Average)', formula: `Sum ÷ Count = ${sum} ÷ ${n} = ${mean}`, sub: `List: [${st.vals.join(', ')}] → Total ${sum} shared equally across ${n} trials.`, result: `Mean = ${mean}` },
            { title: '2. Sort Data First to Find Median (Middle Value)', formula: `Sorted: [${sorted.join(', ')}] → Middle = ${median}`, sub: n % 2 === 0 ? `Even count (${n}): average middle two values ${sorted[mid - 1]} & ${sorted[mid]}.` : `Odd count (${n}): exact centre element!`, result: `Median = ${median}` }
          ];
        },
        getObservation(st) {
          const s = calcStats(st.vals);
          if (!s.count) return 'Dataset is empty. Click numbers along the horizontal axis to plot observations!';
          return `${s.count} observations sorted: [${s.sorted.join(', ')}]. Sum = ${st.vals.reduce((a, b) => a + b, 0)}, Average = ${s.mean}, Median = ${s.median}.`;
        },
        renderSVG(st) {
          const x1 = 56, x2 = 624, y = 310, maxTick = 12;
          const toX = v => x1 + (v / maxTick) * (x2 - x1);
          const freq = {};
          st.vals.forEach(v => { freq[v] = (freq[v] || 0) + 1; });
          let out = `<line x1="${x1 - 15}" y1="${y}" x2="${x2 + 15}" y2="${y}" stroke="var(--ml-sub)" stroke-width="2.5" />`;
          for (let v = 0; v <= maxTick; v++) {
            const tx = toX(v);
            out += `
              <g style="cursor:pointer;" onclick="MathLabCore.act('add',${v})">
                <rect x="${tx - 18}" y="55" width="36" height="275" fill="transparent" />
                <line x1="${tx}" y1="${y - 6}" x2="${tx}" y2="${y + 6}" stroke="var(--ml-cyan)" stroke-width="1.8" />
                <text x="${tx}" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">${v}</text>
              </g>
            `;
            const c = freq[v] || 0;
            for (let k = 0; k < c; k++) {
              out += `<circle cx="${tx}" cy="${y - 22 - k * 24}" r="9" fill="var(--ml-blue)" stroke="var(--ml-ink)" stroke-width="1.2" />`;
            }
          }
          const s = calcStats(st.vals);
          if (s.count) {
            const mx = toX(s.mean);
            out += `<polygon points="${mx - 8},${y + 42} ${mx + 8},${y + 42} ${mx},${y + 28}" fill="var(--ml-orange)" />
                    <text x="${mx}" y="${y + 56}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ml-orange)">Mean=${s.mean}</text>`;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Modify Observations (Click Graph or Buttons)</div>
              <div class="ml-btn-row">
                <button class="ml-btn" onclick="MathLabCore.act('pop')">Remove Last Dot</button>
                <button class="ml-btn" onclick="MathLabCore.act('outlier',12)">Add Extreme (12)</button>
              </div>
              <div class="ml-box ml-box-blue" style="margin-top:6px;">
                Data: [${st.vals.join(', ')}]
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'add' && st.vals.length < 24) st.vals.push(Number(val));
          if (name === 'pop' && st.vals.length > 0) st.vals.pop();
          if (name === 'outlier' && st.vals.length < 24) st.vals.push(Number(val));
        }
      },

      {
        id: '7.13.2',
        num: '13.2',
        shortTitle: 'Mean vs Median',
        title: '13.2 Mean vs Median & Outlier Effect (Measure of Centre)',
        explore: 'Compare Arithmetic Mean (average balance point) with Median (sorted middle value). Drag one outlier value upward and watch the Mean jump while the Median holds steady!',
        keyTerms: 'Arithmetic Mean, Median (Middle Value), Outlier Resistance.',
        instruction: 'Slide the 5th family height/outlier up or down to see why NCERT uses Median when extreme values skew the Mean.',
        initState() {
          return { base: [125, 135, 150, 165], outlier: 175 };
        },
        getReadout(st) {
          const all = [...st.base, st.outlier];
          const s = calcStats(all);
          return [
            { cls: 'orange', text: `Mean = ${s.mean}` },
            { cls: 'green', text: `Median = ${s.median}` }
          ];
        },
        getSteps(st) {
          const all = [...st.base, st.outlier].slice().sort((a, b) => a - b);
          const n = all.length;
          const sum = all.reduce((a, b) => a + b, 0);
          const mean = Number((sum / n).toFixed(2));
          const median = all[Math.floor(n / 2)];
          return [
            { title: '1. Observe Mean Pull From Extreme Value', formula: `New Sum ÷ ${n} = ${sum} ÷ ${n} = ${mean}`, sub: `Changing outlier (${st.outlier}) immediately shifts the Mean toward itself.`, result: `Mean = ${mean}` },
            { title: '2. Compare Median Stability', formula: `Sorted: [${all.join(', ')}] → Median = ${median}`, sub: 'Median depends ONLY on order rank, resisting extreme outliers cleanly!', result: `Median = ${median}` }
          ];
        },
        getObservation(st) {
          const all = [...st.base, st.outlier];
          const s = calcStats(all);
          return `Sorted: [${s.sorted.join(', ')}]. Mean (${s.mean}) shifts linearly with the 5th value (${st.outlier}), whereas the Median (${s.median}) resists extreme outliers!`;
        },
        renderSVG(st) {
          const all = [...st.base, st.outlier];
          const s = calcStats(all);
          const min = 100, max = 320, x1 = 56, x2 = 624, y = 215;
          const toX = v => x1 + ((Math.min(max, Math.max(min, v)) - min) / (max - min)) * (x2 - x1);
          let out = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--ml-sub)" stroke-width="2.6" />`;
          for (let t = 100; t <= 320; t += 40) {
            const tx = toX(t);
            out += `<line x1="${tx}" y1="${y - 6}" x2="${tx}" y2="${y + 6}" stroke="var(--ml-muted)" stroke-width="1.4" />
                    <text x="${tx}" y="${y + 22}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ml-sub)">${t}</text>`;
          }
          all.forEach((v, i) => {
            const isOut = i === 4;
            out += `<circle cx="${toX(v)}" cy="${y - 18}" r="${isOut ? 10 : 8}" fill="${isOut ? 'var(--ml-rose)' : 'var(--ml-blue)'}" />
                    <text x="${toX(v)}" y="${y - 34}" text-anchor="middle" font-size="11" font-weight="800" fill="${isOut ? 'var(--ml-rose)' : 'var(--ml-blue)'}">${v}</text>`;
          });
          const mx = toX(s.mean), medX = toX(s.median);
          out += `<polygon points="${mx - 8},${y + 42} ${mx + 8},${y + 42} ${mx},${y + 26}" fill="var(--ml-orange)" />
                  <text x="${mx}" y="${y + 62}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">Mean=${s.mean}</text>
                  <line x1="${medX}" y1="${y - 60}" x2="${medX}" y2="${y + 20}" stroke="var(--ml-green)" stroke-width="3" stroke-dasharray="4,3" />
                  <text x="${medX}" y="${y - 68}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)">Median=${s.median}</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">5th Value (Test Outlier): ${st.outlier}<input type="range" min="110" max="310" value="${st.outlier}" oninput="MathLabCore.act('out',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('out',175)">Balanced (175)</button>
              <button class="ml-btn" onclick="MathLabCore.act('out',300)">Extreme Outlier (300)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'out') st.outlier = Number(val);
        }
      },

      {
        id: '7.13.3',
        num: '13.3',
        shortTitle: 'Clustered Graphs',
        title: '13.3 Double (Clustered) Column Graphs — Yahapur vs Wahapur',
        explore: 'Compare two datasets side by side using NCERT’s clustered column graph (monthly onion prices ₹/kg in Yahapur vs Wahapur).',
        keyTerms: 'Clustered Column Graph, Dual Legend, Monthly Difference.',
        instruction: 'Click any month cluster to inspect Yahapur vs Wahapur difference, or adjust Wahapur prices live.',
        initState() {
          return {
            months: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
            yahapur: [25, 26, 30, 39, 49, 59],
            wahapur: [19, 23, 38, 42, 53, 52],
            sel: 4
          };
        },
        getReadout(st) {
          const m = st.months[st.sel];
          const y = st.yahapur[st.sel], w = st.wahapur[st.sel];
          const diff = y - w;
          return [
            { cls: 'blue', text: `${m} Yahapur: ₹${y}` },
            { cls: 'orange', text: `${m} Wahapur: ₹${w}` },
            { cls: 'purple', text: `Difference: ₹${Math.abs(diff)} (${diff >= 0 ? 'Yahapur costlier' : 'Wahapur costlier'})` }
          ];
        },
        getObservation(st) {
          const my = calcStats(st.yahapur).mean, mw = calcStats(st.wahapur).mean;
          return `Mean price: Yahapur ₹${my} vs Wahapur ₹${mw}. Placing paired bars in clusters makes seasonal gaps immediately visible!`;
        },
        renderSVG(st) {
          const x0 = 68, yBase = 325, chartH = 240, maxVal = 70;
          const hOf = v => (v / maxVal) * chartH;
          let out = `<line x1="${x0}" y1="${yBase}" x2="630" y2="${yBase}" stroke="var(--ml-sub)" stroke-width="2" />
                     <line x1="${x0}" y1="${yBase - chartH}" x2="${x0}" y2="${yBase}" stroke="var(--ml-sub)" stroke-width="2" />`;
          [0, 20, 40, 60].forEach(tick => {
            const ty = yBase - hOf(tick);
            out += `<line x1="${x0}" y1="${ty}" x2="630" y2="${ty}" stroke="var(--ml-border-soft)" />
                    <text x="${x0 - 8}" y="${ty + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--ml-sub)">₹${tick}</text>`;
          });
          st.months.forEach((m, i) => {
            const cx = x0 + 48 + i * 90;
            const h1 = hOf(st.yahapur[i]), h2 = hOf(st.wahapur[i]);
            const sel = i === st.sel;
            out += `
              <g style="cursor:pointer;" onclick="MathLabCore.act('sel',${i})">
                <rect x="${cx - 26}" y="${yBase - h1}" width="24" height="${h1}" rx="3" fill="var(--ml-blue)" stroke="${sel ? 'var(--ml-cyan)' : 'none'}" stroke-width="2" />
                <rect x="${cx + 2}" y="${yBase - h2}" width="24" height="${h2}" rx="3" fill="var(--ml-orange)" stroke="${sel ? 'var(--ml-cyan)' : 'none'}" stroke-width="2" />
                <text x="${cx}" y="${yBase + 20}" text-anchor="middle" font-size="12" font-weight="800" fill="${sel ? 'var(--ml-cyan)' : 'var(--ml-ink)'}">${m}</text>
              </g>
            `;
          });
          out += `<rect x="400" y="38" width="14" height="14" fill="var(--ml-blue)" /><text x="420" y="50" font-size="12" font-weight="700" fill="var(--ml-ink)">Yahapur</text>
                  <rect x="500" y="38" width="14" height="14" fill="var(--ml-orange)" /><text x="520" y="50" font-size="12" font-weight="700" fill="var(--ml-ink)">Wahapur</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Selected Month: ${st.months[st.sel]}</div>
              <label style="font-size:0.75rem;">Yahapur Price: ₹${st.yahapur[st.sel]}<input type="range" min="10" max="68" value="${st.yahapur[st.sel]}" oninput="MathLabCore.act('y',this.value)"></label>
              <label style="font-size:0.75rem;">Wahapur Price: ₹${st.wahapur[st.sel]}<input type="range" min="10" max="68" value="${st.wahapur[st.sel]}" oninput="MathLabCore.act('w',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'sel') st.sel = Number(val);
          if (name === 'y') st.yahapur[st.sel] = Number(val);
          if (name === 'w') st.wahapur[st.sel] = Number(val);
        }
      },

      {
        id: '7.13.4',
        num: '13.4',
        shortTitle: 'Data Detective',
        title: '13.4 Data Detective: Daylight Hours & Height Trends',
        explore: 'Practise reading real-world tables and line/dot data to distinguish supported facts from false or exaggerated generalizations.',
        keyTerms: 'Trend Observation, Monthly Variation, Supported Inference.',
        instruction: 'Compare two cities’ monthly daylight hours (Equatorial vs High-Latitude) to spot minimum, maximum, and seasonal crossover.',
        initState() {
          return { cityA: [11.5, 11.8, 12.1, 12.5, 12.8, 13.0, 12.9, 12.6, 12.2, 11.8, 11.6, 11.4], cityB: [7.5, 9.2, 11.8, 14.3, 16.5, 17.8, 17.2, 15.1, 12.5, 9.9, 7.9, 6.8], month: 5 };
        },
        getReadout(st) {
          const mNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
          return [
            { cls: 'blue', text: `${mNames[st.month]}: City A = ${st.cityA[st.month]}h, City B = ${st.cityB[st.month]}h` },
            { cls: 'purple', text: `City A Range: 1.6h | City B Range: 11.0h` }
          ];
        },
        getObservation(st) {
          return `City A stays near 12 hours year-round (low range = 1.6h, closer to Equator!), whereas City B swings from 6.8h to 17.8h (high latitude!). Both match near March & September equinoxes!`;
        },
        renderSVG(st) {
          const mNames = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
          const x0 = 60, yBase = 320, maxH = 20, scaleY = 12.5;
          const xAt = i => x0 + i * 50;
          const yAt = v => yBase - v * scaleY;
          let ptsA = st.cityA.map((v, i) => `${xAt(i)},${yAt(v)}`).join(' ');
          let ptsB = st.cityB.map((v, i) => `${xAt(i)},${yAt(v)}`).join(' ');
          return `
            <line x1="${x0}" y1="${yBase}" x2="625" y2="${yBase}" stroke="var(--ml-sub)" stroke-width="2" />
            <polyline points="${ptsA}" fill="none" stroke="var(--ml-blue)" stroke-width="3" />
            <polyline points="${ptsB}" fill="none" stroke="var(--ml-orange)" stroke-width="3" />
            ${mNames.map((m, i) => `<text x="${xAt(i)}" y="${yBase + 20}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-sub)">${m}</text>`).join('')}
            <circle cx="${xAt(st.month)}" cy="${yAt(st.cityA[st.month])}" r="6" fill="var(--ml-blue)" />
            <circle cx="${xAt(st.month)}" cy="${yAt(st.cityB[st.month])}" r="6" fill="var(--ml-orange)" />
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Inspect Month #${st.month + 1}<input type="range" min="0" max="11" value="${st.month}" oninput="MathLabCore.act('m',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'm') st.month = Number(val);
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-13', Ch7_13);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_13;
})(typeof window !== 'undefined' ? window : globalThis);
