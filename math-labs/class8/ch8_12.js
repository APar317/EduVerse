/**
 * Class 8 — Part II, Chapter 5 (8-12): Tales by Dots and Lines (NCERT Ganita Prakash)
 * 4 Interactive Statistics & Data Labs — The Balancing Act (Mean), 3×3 Mean Grids, Quick Median Frequency Table & Dot-Line Trends
 */
(function (global) {
  'use strict';

  function computeMean(arr) {
    if (!arr.length) return 0;
    return arr.reduce((s, v) => s + v, 0) / arr.length;
  }

  function analyzeFreqMedian(values, freqs) {
    const cum = [];
    let running = 0;
    for (let i = 0; i < values.length; i++) {
      running += freqs[i];
      cum.push(running);
    }
    const n = running;
    const valAtPos = (pos) => {
      for (let i = 0; i < cum.length; i++) {
        if (pos <= cum[i]) return values[i];
      }
      return values[values.length - 1];
    };
    let median = 0;
    let posText = '';
    if (n === 0) {
      return { n: 0, cum, median: 0, posText: 'Empty', weightedSum: 0, mean: 0 };
    }
    if (n % 2 === 1) {
      const k = (n + 1) / 2;
      median = valAtPos(k);
      posText = `${k}th item`;
    } else {
      const k1 = n / 2;
      const k2 = k1 + 1;
      const v1 = valAtPos(k1);
      const v2 = valAtPos(k2);
      median = (v1 + v2) / 2;
      posText = `${k1}th (${v1}) & ${k2}th (${v2})`;
    }
    const weightedSum = values.reduce((s, v, i) => s + v * freqs[i], 0);
    return { n, cum, median, posText, weightedSum, mean: weightedSum / n };
  }

  function checkMeanGrid(cells, targetMean) {
    const rowMeans = [0, 1, 2].map(r => (cells[r * 3] + cells[r * 3 + 1] + cells[r * 3 + 2]) / 3);
    const colMeans = [0, 1, 2].map(c => (cells[c] + cells[c + 3] + cells[c + 6]) / 3);
    const okRows = rowMeans.filter(m => Math.abs(m - targetMean) < 1e-9).length;
    const okCols = colMeans.filter(m => Math.abs(m - targetMean) < 1e-9).length;
    const uniq = new Set(cells).size;
    return { rowMeans, colMeans, okRows, okCols, allMatch: okRows === 3 && okCols === 3, distinctCount: uniq };
  }

  const EXAM_SUBJECTS = [
    { name: 'Maths', marks: [72, 85, 64, 91, 78] },
    { name: 'Science', marks: [68, 80, 74, 88, 75] },
    { name: 'English', marks: [75, 79, 82, 84, 70] },
    { name: 'Social', marks: [70, 76, 68, 86, 80] }
  ];
  const STUDENTS = ['Asha', 'Bhanu', 'Chitra', 'Dev', 'Esha'];

  const Ch8_12 = {
    num: 12, displayNum: 5, grade: 8, part: 2,
    title: 'Tales by Dots and Lines',
    subtitle: 'Balance Arithmetic Mean on a fulcrum, test 3×3 Mean Grids, compute Quick Median via frequency tables & inspect Dot-Line charts',
    icon: '📈',
    computeMean,
    analyzeFreqMedian,
    checkMeanGrid,
    modules: [
      {
        id: '8.12.1', num: '5.1', shortTitle: 'Balancing Act (Mean)',
        title: '5.1 Arithmetic Mean as a Balance Point & First n Natural Numbers',
        explore: 'The Arithmetic Mean balances all positive deviations (above mean) against all negative deviations (below mean): Σ(x − Mean) = 0! For 1, 2, …, n, the symmetric mean is ALWAYS (n + 1)/2.',
        keyTerms: 'Arithmetic Mean, Balance Point (Fulcrum), Zero Net Deviation.',
        instruction: 'Drag or adjust the 5 data points (or load the 1..n Natural Number shortcut preset) and watch the fulcrum settle at their exact Mean.',
        supportsUndo: true,
        initState() { return { vals: [4, 7, 9, 12, 18], natN: 50 }; },
        getReadout(st) {
          const m = computeMean(st.vals);
          return [
            { cls: 'cyan', text: `Mean = ${m.toFixed(2)}` },
            { cls: 'purple', text: `Sum = ${st.vals.reduce((a, b) => a + b, 0)}` },
            { cls: 'orange', text: `1..${st.natN} Mean = ${((st.natN + 1) / 2).toFixed(1)}` }
          ];
        },
        getObservation(st) {
          const m = computeMean(st.vals);
          const posDev = st.vals.filter(v => v > m).reduce((s, v) => s + (v - m), 0);
          const negDev = st.vals.filter(v => v < m).reduce((s, v) => s + (m - v), 0);
          return `Above-mean excess = +${posDev.toFixed(2)} and below-mean deficit = −${negDev.toFixed(2)} — they balance to 0 at Mean ${m.toFixed(2)}! Also for 1..${st.natN}, Mean = (${st.natN}+1)/2 = ${((st.natN + 1) / 2).toFixed(1)}.`;
        },
        renderSVG(st) {
          const m = computeMean(st.vals);
          const mapX = v => 70 + (v / 25) * 540;
          const beamY = 235;
          const mx = mapX(m);
          let out = `<line x1="55" y1="305" x2="625" y2="305" stroke="var(--ml-muted)" stroke-width="1.5" />`;
          for (let t = 0; t <= 25; t += 5) {
            const tx = mapX(t);
            out += `<line x1="${tx}" y1="300" x2="${tx}" y2="310" stroke="var(--ml-muted)" stroke-width="1.5" />
                    <text x="${tx}" y="328" text-anchor="middle" fill="var(--ml-muted)" font-size="11">${t}</text>`;
          }
          // Balance beam centered at fulcrum mx
          out += `<polygon points="${mx},${beamY + 6} ${mx - 16},${beamY + 34} ${mx + 16},${beamY + 34}" fill="var(--ml-purple)" />`;
          out += `<text x="${mx}" y="${beamY + 52}" text-anchor="middle" fill="var(--ml-purple)" font-size="12" font-weight="800">Fulcrum = ${m.toFixed(2)}</text>`;
          out += `<line x1="65" y1="${beamY}" x2="615" y2="${beamY}" stroke="var(--ml-text)" stroke-width="5" stroke-linecap="round" />`;
          st.vals.forEach((v, i) => {
            const x = mapX(v);
            const diff = v - m;
            const col = diff >= 0 ? 'var(--ml-orange)' : 'var(--ml-cyan)';
            const dy = 110 + (i % 2) * 24;
            out += `<line x1="${x}" y1="${beamY}" x2="${mx}" y2="${beamY}" stroke="${col}" stroke-width="2" stroke-opacity="0.3" />`;
            out += `<rect x="${x - 16}" y="${beamY - 34}" width="32" height="30" rx="6" fill="${col}" fill-opacity="0.88" stroke="#fff" stroke-width="1.5" />`;
            out += `<text x="${x}" y="${beamY - 14}" text-anchor="middle" fill="var(--ml-on-brand)" font-size="12" font-weight="800">${v}</text>`;
            out += `<line x1="${x}" y1="${dy}" x2="${x}" y2="${beamY - 38}" stroke="${col}" stroke-dasharray="3 3" stroke-width="1.2" />`;
            out += `<text x="${x}" y="${dy - 6}" text-anchor="middle" fill="${col}" font-size="11" font-weight="700">${diff >= 0 ? '+' : ''}${diff.toFixed(1)}</text>`;
          });
          // Corner inset showing 1..n formula
          out += `<rect x="44" y="24" width="592" height="44" rx="10" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.28)" />`;
          out += `<text x="340" y="51" text-anchor="middle" fill="var(--ml-text)" font-size="13" font-weight="700">Symmetric Pair Rule: Mean(1, 2, …, ${st.natN}) = (${st.natN} + 1) / 2 = ${((st.natN + 1) / 2).toFixed(1)}</text>`;
          return out;
        },
        renderControls(st) {
          return `
            ${st.vals.map((v, i) => `
              <div class="ml-ctrl-group">
                <label style="font-size:0.74rem;">Item ${i + 1}: <strong>${v}</strong>
                  <input type="range" min="1" max="24" value="${v}" oninput="MathLabCore.act('setV', ${i} + ':' + this.value)">
                </label>
              </div>`).join('')}
            <div class="ml-ctrl-group">
              <label style="font-size:0.74rem;">Natural Numbers 1..n (n = ${st.natN})
                <input type="range" min="5" max="100" value="${st.natN}" oninput="MathLabCore.act('natN', this.value)">
              </label>
            </div>
            <div class="ml-btn-row">
              <button class="ml-btn" onclick="MathLabCore.act('eq', 1)">Equalise All to 10</button>
              <button class="ml-btn" onclick="MathLabCore.act('seq', 1)">Symmetric [2,6,10,14,18]</button>
            </div>`;
        },
        action(st, name, val) {
          if (name === 'setV') {
            const [idx, v] = String(val).split(':').map(Number);
            st.vals[idx] = v;
          } else if (name === 'natN') {
            st.natN = Number(val);
          } else if (name === 'eq') {
            st.vals = [10, 10, 10, 10, 10];
          } else if (name === 'seq') {
            st.vals = [2, 6, 10, 14, 18];
          }
        }
      },

      {
        id: '8.12.2', num: '5.2', shortTitle: '3×3 Mean Grids',
        title: '5.2 Constructing 3×3 Mean Grids (Row & Column Means = Target)',
        explore: 'In an arithmetic mean grid, every row of 3 integers and every column of 3 integers shares the exact same arithmetic mean — equivalent to each row and column summing to 3 × Target Mean.',
        keyTerms: '3×3 Mean Grid, Row Mean, Column Mean, Distinct Integers.',
        instruction: 'Edit any cell in the 3×3 grid or switch Target Mean to verify how every row and column mean locks onto the target.',
        supportsUndo: true,
        initState() { return { targetMean: 5, cells: [8, 1, 6, 3, 5, 7, 4, 9, 2] }; },
        getReadout(st) {
          const r = checkMeanGrid(st.cells, st.targetMean);
          return [
            { cls: 'cyan', text: `Target Mean = ${st.targetMean} (Line Sum = ${3 * st.targetMean})` },
            { cls: 'purple', text: `Rows OK: ${r.okRows}/3 • Cols OK: ${r.okCols}/3` }
          ];
        },
        getObservation(st) {
          const r = checkMeanGrid(st.cells, st.targetMean);
          return r.allMatch
            ? `Every row and every column has Mean = ${st.targetMean} (Sum = ${3 * st.targetMean}) using ${r.distinctCount} distinct numbers!`
            : `Currently ${r.okRows}/3 rows and ${r.okCols}/3 columns equal Target Mean ${st.targetMean}. Adjust cells so every line sums to ${3 * st.targetMean}.`;
        },
        renderStage(st) {
          const r = checkMeanGrid(st.cells, st.targetMean);
          let html = `<div style="padding:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;">
            <div style="font-size:0.84rem;color:var(--ml-muted);">Every row & column needs Mean = <strong style="color:var(--ml-cyan);">${st.targetMean}</strong> (Sum = <strong>${3 * st.targetMean}</strong>)</div>
            <div style="display:grid;grid-template-columns:repeat(4,minmax(68px,88px));gap:10px;align-items:center;">`;
          for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
              const idx = row * 3 + col;
              html += `<input type="number" min="-20" max="50" value="${st.cells[idx]}"
                onchange="MathLabCore.act('cell', '${idx}:' + this.value)"
                style="height:56px;text-align:center;font-size:1.15rem;font-weight:800;background:rgba(56,189,248,0.1);border:1.5px solid rgba(56,189,248,0.35);border-radius:10px;color:var(--ml-text);" />`;
            }
            const rm = r.rowMeans[row];
            const ok = Math.abs(rm - st.targetMean) < 1e-9;
            html += `<div style="height:56px;display:flex;flex-direction:column;justify-content:center;align-items:center;border-radius:10px;border:1px solid ${ok ? 'var(--ml-cyan)' : 'var(--ml-orange)'};background:${ok ? 'rgba(56,189,248,0.14)' : 'rgba(251,146,60,0.12)'};font-size:0.74rem;">
              <span>Row ${row + 1}</span><strong style="color:${ok ? 'var(--ml-cyan)' : 'var(--ml-orange)'};">μ = ${Number.isInteger(rm) ? rm : rm.toFixed(1)}</strong>
            </div>`;
          }
          for (let col = 0; col < 3; col++) {
            const cm = r.colMeans[col];
            const ok = Math.abs(cm - st.targetMean) < 1e-9;
            html += `<div style="height:48px;display:flex;flex-direction:column;justify-content:center;align-items:center;border-radius:10px;border:1px solid ${ok ? 'var(--ml-cyan)' : 'var(--ml-orange)'};background:${ok ? 'rgba(56,189,248,0.14)' : 'rgba(251,146,60,0.12)'};font-size:0.74rem;">
              <span>Col ${col + 1}</span><strong style="color:${ok ? 'var(--ml-cyan)' : 'var(--ml-orange)'};">μ = ${Number.isInteger(cm) ? cm : cm.toFixed(1)}</strong>
            </div>`;
          }
          html += `<div></div></div></div>`;
          return html;
        },
        renderControls(st) {
          return `
            <div class="ml-btn-row">
              <button class="ml-btn${st.targetMean === 5 ? ' active' : ''}" onclick="MathLabCore.act('preset', 5)">Mean 5 (1–9 Magic)</button>
              <button class="ml-btn${st.targetMean === 10 ? ' active' : ''}" onclick="MathLabCore.act('preset', 10)">Mean 10 (×2 Scaled)</button>
              <button class="ml-btn" onclick="MathLabCore.act('shift', 2)">Shift All +2</button>
            </div>`;
        },
        action(st, name, val) {
          if (name === 'cell') {
            const [idx, v] = String(val).split(':').map(Number);
            if (Number.isFinite(v)) st.cells[idx] = Math.max(-20, Math.min(50, Math.round(v)));
          } else if (name === 'preset') {
            const m = Number(val);
            st.targetMean = m;
            st.cells = m === 10 ? [16, 2, 12, 6, 10, 14, 8, 18, 4] : [8, 1, 6, 3, 5, 7, 4, 9, 2];
          } else if (name === 'shift') {
            st.targetMean += Number(val);
            st.cells = st.cells.map(c => c + Number(val));
          }
        }
      },

      {
        id: '8.12.3', num: '5.3', shortTitle: 'Quick Median Table',
        title: '5.3 Finding Median Directly from Cumulative Frequency Tables',
        explore: 'Instead of writing out 36 sorted numbers one by one, sum frequencies cumulatively! With N = 36 observations, the middle positions are 18th and 19th — locate which bucket holds positions 18 & 19 to read the Median immediately.',
        keyTerms: 'Frequency, Cumulative Frequency, Middle Rank (N/2 & N/2 + 1), Median vs Mean.',
        instruction: 'Edit any frequency count (like adding or removing students at value 3..10) and observe the cumulative jump locating the Median!',
        supportsUndo: true,
        initState() {
          return { values: [3, 4, 5, 6, 7, 8, 9, 10], freqs: [3, 11, 9, 7, 3, 1, 1, 1] };
        },
        getReadout(st) {
          const r = analyzeFreqMedian(st.values, st.freqs);
          return [
            { cls: 'cyan', text: `Total N = ${r.n}` },
            { cls: 'purple', text: `Middle Rank: ${r.posText}` },
            { cls: 'orange', text: `Median = ${r.median} • Mean = ${r.mean.toFixed(2)}` }
          ];
        },
        getSteps(st) {
          const N = st.freqs.reduce((a, b) => a + b, 0);
          const sumFx = st.values.reduce((s, v, i) => s + v * st.freqs[i], 0);
          const mean = (sumFx / (N || 1)).toFixed(2);
          return [
            { title: '1. Weighted Sum Σ(Value × Frequency)', formula: `Σ(x · f) = ${sumFx}   |   Total Observations N = ${N}`, sub: 'Each distinct value appears f times in the full sorted dataset.', result: `N = ${N}` },
            { title: '2. Divide by N for Mean & Locate Middle Rank for Median', formula: `Mean = ${sumFx} ÷ ${N} = ${mean}  |  Median Rank ≈ ${(N + 1) / 2}`, sub: 'Cumulative frequency locates the exact middle rank without listing every individual item!', result: `Mean = ${mean}` }
          ];
        },
        getObservation(st) {
          const r = analyzeFreqMedian(st.values, st.freqs);
          return `Cumulative counts reach 14 at value 4 and 23 at value 5 — so items 18 and 19 both fall in bucket 5 (with default counts), giving Median = ${r.median} vs Mean = ${r.mean.toFixed(2)}!`;
        },
        renderStage(st) {
          const r = analyzeFreqMedian(st.values, st.freqs);
          const loTarget = r.n % 2 === 1 ? (r.n + 1) / 2 : r.n / 2;
          const hiTarget = r.n % 2 === 1 ? loTarget : loTarget + 1;
          let prev = 0;
          const rows = st.values.map((v, i) => {
            const c = r.cum[i];
            const start = prev + 1;
            const hit = c >= loTarget && prev < hiTarget && st.freqs[i] > 0;
            prev = c;
            return `<tr style="background:${hit ? 'rgba(167,139,250,0.18)' : 'transparent'};">
              <td style="padding:7px 10px;font-weight:700;">${v}</td>
              <td style="padding:7px 10px;">
                <input type="number" min="0" max="30" value="${st.freqs[i]}"
                  onchange="MathLabCore.act('freq', '${i}:' + this.value)"
                  style="width:58px;padding:3px 6px;border-radius:6px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.2);color:var(--ml-text);font-weight:700;" />
              </td>
              <td style="padding:7px 10px;color:var(--ml-cyan);font-weight:700;">${c}</td>
              <td style="padding:7px 10px;color:var(--ml-muted);font-size:0.78rem;">${st.freqs[i] > 0 ? `#${start}–#${c}` : '—'}${hit ? ' ← MEDIAN RANK' : ''}</td>
            </tr>`;
          }).join('');
          return `<div style="padding:14px;overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:0.84rem;text-align:left;">
              <thead><tr style="border-bottom:1px solid rgba(255,255,255,0.15);color:var(--ml-muted);">
                <th style="padding:8px 10px;">Value (x)</th>
                <th style="padding:8px 10px;">Frequency (f)</th>
                <th style="padding:8px 10px;">Cumulative (cf)</th>
                <th style="padding:8px 10px;">Sorted Position Span</th>
              </tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`;
        },
        renderControls(st) {
          return `<div class="ml-btn-row">
            <button class="ml-btn" onclick="MathLabCore.act('ncert', 1)">NCERT 36-Item Table</button>
            <button class="ml-btn" onclick="MathLabCore.act('outlier', 1)">Add Outlier at 10 (+5)</button>
          </div>`;
        },
        action(st, name, val) {
          if (name === 'freq') {
            const [idx, v] = String(val).split(':').map(Number);
            if (Number.isFinite(v)) st.freqs[idx] = Math.max(0, Math.min(30, Math.round(v)));
          } else if (name === 'ncert') {
            st.freqs = [3, 11, 9, 7, 3, 1, 1, 1];
          } else if (name === 'outlier') {
            st.freqs[7] = Math.min(30, st.freqs[7] + 5);
          }
        }
      },

      {
        id: '8.12.4', num: '5.4', shortTitle: 'Dot-Line & Spreadsheets',
        title: '5.4 Dot-and-Line Graphs & Subject Average Analysis',
        explore: 'Connecting discrete observations with line segments reveals rising, steady, or falling trends across subjects or days, while horizontal mean lines show which entries sit above or below average.',
        keyTerms: 'Line Graph, Trend Slope, Reference Mean Line.',
        instruction: 'Toggle students or adjust Maths marks to compare individual curves against the dashed Subject Mean line.',
        initState() { return { selectedStudent: 0, bonusMaths: 0 }; },
        getReadout(st) {
          const adjMaths = EXAM_SUBJECTS[0].marks.map((m, idx) => idx === st.selectedStudent ? Math.min(100, m + st.bonusMaths) : m);
          const avgM = computeMean(adjMaths);
          return [
            { cls: 'cyan', text: `${STUDENTS[st.selectedStudent]} Selected` },
            { cls: 'purple', text: `Maths Class Mean = ${avgM.toFixed(1)}` }
          ];
        },
        getObservation(st) {
          const stu = STUDENTS[st.selectedStudent];
          const scores = EXAM_SUBJECTS.map((s, si) => si === 0 ? Math.min(100, s.marks[st.selectedStudent] + st.bonusMaths) : s.marks[st.selectedStudent]);
          return `${stu}'s scores across Maths, Science, English, Social are [${scores.join(', ')}], averaging ${computeMean(scores).toFixed(1)} marks.`;
        },
        renderSVG(st) {
          const xs = [130, 270, 410, 550];
          const mapY = m => 350 - ((m - 50) / 50) * 270;
          let out = `<line x1="75" y1="350" x2="615" y2="350" stroke="var(--ml-muted)" stroke-width="1.5" />`;
          out += `<line x1="75" y1="70" x2="75" y2="350" stroke="var(--ml-muted)" stroke-width="1.5" />`;
          [50, 60, 70, 80, 90, 100].forEach(m => {
            const y = mapY(m);
            out += `<line x1="75" y1="${y}" x2="615" y2="${y}" stroke="rgba(148,163,184,0.16)" />
                    <text x="64" y="${y + 4}" text-anchor="end" fill="var(--ml-muted)" font-size="11">${m}</text>`;
          });
          EXAM_SUBJECTS.forEach((s, idx) => {
            out += `<text x="${xs[idx]}" y="374" text-anchor="middle" fill="var(--ml-text)" font-size="12" font-weight="700">${s.name}</text>`;
          });
          // Overall class mean per subject dashed purple line
          const subMeans = EXAM_SUBJECTS.map((s, si) => {
            const arr = s.marks.map((v, k) => (si === 0 && k === st.selectedStudent) ? Math.min(100, v + st.bonusMaths) : v);
            return computeMean(arr);
          });
          const meanPts = subMeans.map((m, idx) => `${xs[idx]},${mapY(m).toFixed(1)}`).join(' ');
          out += `<polyline points="${meanPts}" fill="none" stroke="var(--ml-purple)" stroke-width="2.5" stroke-dasharray="6 4" />`;

          // Selected student's solid cyan line
          const stuScores = EXAM_SUBJECTS.map((s, si) => si === 0 ? Math.min(100, s.marks[st.selectedStudent] + st.bonusMaths) : s.marks[st.selectedStudent]);
          const stuPts = stuScores.map((m, idx) => `${xs[idx]},${mapY(m).toFixed(1)}`).join(' ');
          out += `<polyline points="${stuPts}" fill="none" stroke="var(--ml-cyan)" stroke-width="3.2" />`;
          stuScores.forEach((m, idx) => {
            const x = xs[idx], y = mapY(m);
            out += `<circle cx="${x}" cy="${y}" r="6" fill="var(--ml-cyan)" stroke="#fff" stroke-width="2" />`;
            out += `<text x="${x}" y="${y - 12}" text-anchor="middle" fill="var(--ml-cyan)" font-size="12" font-weight="800">${m}</text>`;
          });
          out += `<text x="595" y="42" text-anchor="end" fill="var(--ml-cyan)" font-size="11" font-weight="700">— ${STUDENTS[st.selectedStudent]}   --- Class Subject Mean</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-btn-row">${STUDENTS.map((s, i) =>
              `<button class="ml-btn${st.selectedStudent === i ? ' active' : ''}" onclick="MathLabCore.act('stu', ${i})">${s}</button>`
            ).join('')}</div>
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Adjust ${STUDENTS[st.selectedStudent]}'s Maths (+${st.bonusMaths})
                <input type="range" min="0" max="20" value="${st.bonusMaths}" oninput="MathLabCore.act('bonus', this.value)">
              </label>
            </div>`;
        },
        action(st, name, val) {
          if (name === 'stu') st.selectedStudent = Number(val);
          else if (name === 'bonus') st.bonusMaths = Number(val);
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-12', Ch8_12);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_12;
})(typeof window !== 'undefined' ? window : globalThis);
