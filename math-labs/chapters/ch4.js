/**
 * Chapter 4 — Data Handling and Presentation (NCERT Class 6 Ganita Prakash)
 * 6 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  const DATASETS = {
    fruits: {
      title: 'Favourite Fruits of Class 6',
      xLabel: 'Fruit',
      yLabel: 'Number of Students',
      unit: 'students',
      symbol: '🍎',
      categories: ['Apple', 'Banana', 'Mango', 'Orange'],
      raw: ['Mango', 'Apple', 'Mango', 'Banana', 'Mango', 'Orange', 'Apple', 'Mango', 'Banana', 'Mango', 'Apple', 'Orange', 'Banana', 'Apple']
    },
    sports: {
      title: 'Preferred School Sports',
      xLabel: 'Sport',
      yLabel: 'Students',
      unit: 'students',
      symbol: '⚽',
      categories: ['Cricket', 'Football', 'Kabaddi', 'Badminton'],
      raw: ['Cricket', 'Kabaddi', 'Cricket', 'Football', 'Cricket', 'Kabaddi', 'Cricket', 'Football', 'Badminton', 'Cricket', 'Kabaddi', 'Badminton']
    },
    colours: {
      title: 'Favourite Colours',
      xLabel: 'Colour',
      yLabel: 'Votes',
      unit: 'votes',
      symbol: '⭐',
      categories: ['Blue', 'Green', 'Orange', 'Purple'],
      raw: ['Blue', 'Blue', 'Orange', 'Green', 'Blue', 'Purple', 'Green', 'Blue', 'Orange', 'Green', 'Blue', 'Purple']
    }
  };

  function tallySvg(n) {
    if (n <= 0) return '—';
    const full = Math.floor(n / 5);
    const rem = n % 5;
    let parts = [];
    for (let i = 0; i < full; i++) parts.push('卌');
    if (rem > 0) parts.push('|'.repeat(rem));
    return parts.join(' ');
  }

  function countMap(cats, raw) {
    const m = {};
    cats.forEach(c => { m[c] = 0; });
    raw.forEach(item => { m[item] = (m[item] || 0) + 1; });
    return m;
  }

  const Chapter4 = {
    num: 4,
    title: 'Data Handling and Presentation',
    subtitle: 'Collect observations, tally frequency tables, build pictographs, draw scaled bar graphs & interpret data',
    icon: '📊',
    modules: [
      // 4.1 Collecting and Organising Data
      {
        id: '4.1',
        num: '4.1',
        shortTitle: 'Organising Data',
        title: '4.1 Collecting & Organising Data',
        explore: 'Record raw individual observations, watch Tally Marks group by 5s automatically, and compare Raw Lists against Frequency Tables.',
        keyTerms: 'Raw Data, Category, Tally Marks (groups of 5), Frequency (count).',
        instruction: 'Click any category to add an observation, click a raw chip to delete it, or switch between Raw View and Frequency Table.',
        initState() {
          const ds = DATASETS.fruits;
          return { dsKey: 'fruits', raw: ds.raw.slice(), view: 'both' };
        },
        onClear(st) { st.raw = []; },
        getReadout(st) {
          const ds = DATASETS[st.dsKey];
          return [
            { cls: 'blue', text: `Total Observations: ${st.raw.length}` },
            { cls: 'purple', text: `Categories: ${ds.categories.length}` }
          ];
        },
        getObservation(st) {
          if (!st.raw.length) return 'Empty dataset! Use "+ Add Observation" buttons on the right to start recording data.';
          const ds = DATASETS[st.dsKey];
          const map = countMap(ds.categories, st.raw);
          const entries = ds.categories.map(c => `${c}: ${map[c]}`).join(', ');
          return `Every single observation in the raw list is counted once into its category frequency (${entries}). Total across categories = ${st.raw.length}.`;
        },
        renderStage(st) {
          const ds = DATASETS[st.dsKey];
          const map = countMap(ds.categories, st.raw);
          if (!st.raw.length && st.view === 'raw') {
            return `<div class="ml-box ml-box-orange">No observations recorded yet. Click "+ Add" in Controls to collect data!</div>`;
          }
          const rawHtml = st.view === 'table' ? '' : `
            <div>
              <div style="font-size:0.78rem;font-weight:700;color:var(--ml-sub);margin-bottom:6px;">Raw Collected Responses (click any chip to remove):</div>
              <div class="ml-tile-row">
                ${st.raw.length ? st.raw.map((item, idx) => `<button class="ml-btn" style="padding:4px 9px;font-size:0.74rem;" onclick="MathLabCore.act('delObs',${idx})">${item} ×</button>`).join('') : '<span style="color:var(--ml-muted);font-size:0.8rem;">(0 observations)</span>'}
              </div>
            </div>
          `;
          const tableHtml = st.view === 'raw' ? '' : `
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Category (${ds.xLabel})</th><th>Tally Marks</th><th>Frequency (Count)</th></tr></thead>
                <tbody>
                  ${ds.categories.map(c => `<tr><td>${c}</td><td class="num" style="letter-spacing:1.5px;">${tallySvg(map[c])}</td><td class="num">${map[c]}</td></tr>`).join('')}
                  <tr><th>Total</th><th>—</th><th class="num">${st.raw.length}</th></tr>
                </tbody>
              </table>
            </div>
          `;
          return `${rawHtml}${tableHtml}`;
        },
        renderControls(st) {
          const ds = DATASETS[st.dsKey];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Sample Dataset</span></div>
              <div class="ml-btn-row">
                ${Object.keys(DATASETS).map(k => `<button class="ml-btn ${st.dsKey === k ? 'primary' : ''}" onclick="MathLabCore.act('ds','${k}')">${DATASETS[k].xLabel}s</button>`).join('')}
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Display Mode</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.view === 'both' ? 'purple' : ''}" onclick="MathLabCore.act('view','both')">Both</button>
                <button class="ml-btn ${st.view === 'raw' ? 'purple' : ''}" onclick="MathLabCore.act('view','raw')">Raw List</button>
                <button class="ml-btn ${st.view === 'table' ? 'purple' : ''}" onclick="MathLabCore.act('view','table')">Table</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Add Observation</span></div>
              <div class="ml-btn-row">
                ${ds.categories.map(c => `<button class="ml-btn green" onclick="MathLabCore.act('addObs','${c}')">+ ${c}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'ds') { st.dsKey = val; st.raw = DATASETS[val].raw.slice(); }
          if (name === 'view') st.view = val;
          if (name === 'addObs' && st.raw.length < 40) st.raw.push(val);
          if (name === 'delObs') st.raw.splice(Number(val), 1);
        }
      },

      // 4.2 Pictographs
      {
        id: '4.2',
        num: '4.2',
        shortTitle: 'Pictographs',
        title: '4.2 Pictographs & Choosing a Key',
        explore: 'Represent category totals with repeated picture symbols, adjust the Key (how many items 1 symbol represents), and inspect half-symbols.',
        keyTerms: 'Pictograph, Key / Scale (1 symbol = k items), Half-Symbol.',
        instruction: 'Change category values, switch symbol icon, or adjust the Key scale and see how full & half symbols recalculate.',
        initState() {
          return {
            rows: [
              { label: 'Apple', count: 8 },
              { label: 'Banana', count: 6 },
              { label: 'Mango', count: 10 },
              { label: 'Orange', count: 5 }
            ],
            symbol: '🍎',
            keyVal: 2
          };
        },
        getReadout(st) {
          const sum = st.rows.reduce((a, r) => a + r.count, 0);
          return [
            { cls: 'blue', text: `KEY: 1 ${st.symbol} = ${st.keyVal}` },
            { cls: 'purple', text: `Total Represented: ${sum}` }
          ];
        },
        getSteps(st) {
          const sum = st.rows.reduce((a, r) => a + r.count, 0);
          const sample = st.rows[0] || { label: 'Item', count: 0 };
          const full = Math.floor(sample.count / st.keyVal);
          const rem = sample.count % st.keyVal;
          return [
            { title: '1. Apply Pictograph Scale Key', formula: `1 ${st.symbol} = ${st.keyVal} items`, sub: `For ${sample.label} (${sample.count}): divide ${sample.count} ÷ ${st.keyVal} to get ${full} full icon(s)${rem ? ` + remainder ${rem}` : ''}.`, result: `Scale ×${st.keyVal}` },
            { title: '2. Sum All Categories', formula: st.rows.map(r => `${r.label}: ${r.count}`).join(' + ') + ` = ${sum}`, sub: 'Always multiply icon count by the Scale Key rather than counting icons alone.', result: `Total = ${sum}` }
          ];
        },
        getObservation(st) {
          const parts = st.rows.map(r => `${r.label}: ${(r.count / st.keyVal).toFixed(1).replace('.0', '')} symbols = ${r.count}`).join('; ');
          return `Every symbol stands for ${st.keyVal} items (${parts}). When a count leaves half of the Key (e.g., 5 with Key 2), half a symbol cleanly shows 1 more!`;
        },
        renderStage(st) {
          const rowsHtml = st.rows.map(r => {
            const full = Math.floor(r.count / st.keyVal);
            const rem = r.count % st.keyVal;
            let syms = '';
            for (let i = 0; i < Math.min(20, full); i++) {
              syms += `<span style="font-size:1.35rem;line-height:1;" title="${st.keyVal}">${st.symbol}</span>`;
            }
            if (rem > 0) {
              const pct = Math.round((rem / st.keyVal) * 100);
              syms += `<span style="display:inline-flex;align-items:center;gap:4px;"><span style="display:inline-block;font-size:1.35rem;line-height:1;clip-path:inset(0 ${100 - pct}% 0 0);">${st.symbol}</span><span style="font-size:0.72rem;color:var(--ml-orange);font-weight:700;">(+${rem})</span></span>`;
            }
            if (!r.count) syms = `<span style="color:var(--ml-muted);font-size:0.8rem;">0 items (no symbols)</span>`;
            return `<tr><td style="font-weight:800;">${r.label}</td><td><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">${syms}</div></td><td class="num">${r.count}</td></tr>`;
          }).join('');
          return `
            <div class="ml-box ml-box-purple" style="display:flex;align-items:center;justify-content:space-between;">
              <span><strong class="ml-box-lbl" style="display:inline;">KEY:</strong> 1 × ${st.symbol} represents <strong>${st.keyVal}</strong> observation(s)</span>
            </div>
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Category</th><th>Pictograph Symbols</th><th>Exact Total</th></tr></thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Key (1 Symbol Equals)</span><span class="ml-ctrl-val">${st.keyVal}</span></div>
              <div class="ml-btn-row">
                ${[1, 2, 4, 5].map(k => `<button class="ml-btn ${st.keyVal === k ? 'primary' : ''}" onclick="MathLabCore.act('key',${k})">${k}</button>`).join('')}
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Symbol Icon</span></div>
              <div class="ml-btn-row">
                ${['🍎', '⭐', '⚽', '🚲'].map(s => `<button class="ml-btn ${st.symbol === s ? 'purple' : ''}" onclick="MathLabCore.act('sym','${s}')">${s}</button>`).join('')}
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Edit Category Counts (0–24)</span></div>
              ${st.rows.map((r, i) => `
                <div class="ml-ctrl-label">
                  <span>${r.label}</span>
                  <input type="number" class="ml-input" style="width:76px;padding:4px 6px;" min="0" max="24" value="${r.count}" onchange="MathLabCore.act('cnt',{i:${i},v:this.value})">
                </div>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'key') st.keyVal = Number(val);
          if (name === 'sym') st.symbol = val;
          if (name === 'cnt') {
            const res = H.parseIntSafe(val.v, 0, 24, st.rows[val.i].count);
            st.rows[val.i].count = res.val;
            if (!res.ok) return res.msg;
          }
        }
      },

      // 4.3 Bar Graphs
      {
        id: '4.3',
        num: '4.3',
        shortTitle: 'Bar Graphs',
        title: '4.3 Reading & Scaling Bar Graphs',
        explore: 'Inspect a proportional zero-baseline bar graph, switch datasets, edit bar counts, and select any bar to read exact values.',
        keyTerms: 'Horizontal/Vertical Axis, Zero Baseline, Uniform Scale, Bar Height.',
        instruction: 'Select a dataset, adjust bar heights, and click any bar on the graph to highlight its exact measurement.',
        initState() {
          return { dsKey: 'fruits', vals: [4, 3, 5, 2], selected: 2 };
        },
        getReadout(st) {
          const ds = DATASETS[st.dsKey];
          const selVal = st.vals[st.selected] || 0;
          const total = st.vals.reduce((a, b) => a + b, 0);
          return [
            { cls: 'blue', text: `Selected: ${ds.categories[st.selected]} (${selVal})` },
            { cls: 'purple', text: `Sum All Bars: ${total}` }
          ];
        },
        getSteps(st) {
          const ds = DATASETS[st.dsKey];
          const selVal = st.vals[st.selected] || 0;
          const total = st.vals.reduce((a, b) => a + b, 0) || 1;
          const maxV = Math.max(...st.vals);
          const pct = Math.round((selVal / total) * 100);
          return [
            { title: '1. Read Bar Height on Vertical Axis', formula: `${ds.categories[st.selected]} = ${selVal}`, sub: `Equal-width bars compare quantities fairly from a 0 baseline.`, result: `Selected = ${selVal}` },
            { title: '2. Compare Against Total & Maximum', formula: `Share = ${selVal} / ${total} ≈ ${pct}% | Max Bar = ${maxV}`, sub: `Difference from tallest bar: ${maxV - selVal}.`, result: `${pct}% of total` }
          ];
        },
        getObservation(st) {
          const ds = DATASETS[st.dsKey];
          const maxV = Math.max(...st.vals);
          const minV = Math.min(...st.vals);
          return `Every bar starts cleanly at 0 so heights match counts proportionally (${ds.categories[st.selected]} = ${st.vals[st.selected]} ${ds.unit}). Highest = ${maxV}, Lowest = ${minV}.`;
        },
        renderSVG(st, core) {
          const ds = DATASETS[st.dsKey];
          const maxV = Math.max(6, ...st.vals);
          const tickMax = Math.ceil(maxV / 2) * 2;
          const ox = 86, oy = 330, w = 520, h = 250;
          let svg = `
            <text x="340" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">${ds.title}</text>
            <line x1="${ox}" y1="${oy - h}" x2="${ox}" y2="${oy}" stroke="var(--ml-sub)" stroke-width="2.2" />
            <line x1="${ox}" y1="${oy}" x2="${ox + w}" y2="${oy}" stroke="var(--ml-sub)" stroke-width="2.2" />
            <text x="26" y="${oy - h / 2}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-sub)" transform="rotate(-90 26 ${oy - h / 2})">${ds.yLabel}</text>
            <text x="${ox + w / 2}" y="395" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-sub)">${ds.xLabel}</text>
          `;
          const step = Math.max(1, Math.ceil(tickMax / 6));
          for (let t = 0; t <= tickMax; t += step) {
            const ty = oy - (t / tickMax) * h;
            svg += `<line x1="${ox - 6}" y1="${ty}" x2="${ox + w}" y2="${ty}" stroke="var(--ml-grid-major)" stroke-width="1" />
                    <text x="${ox - 10}" y="${ty + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--ml-sub)">${t}</text>`;
          }
          const slotW = w / st.vals.length;
          const barW = Math.min(72, slotW * 0.56);
          const cols = ['var(--ml-blue)', 'var(--ml-orange)', 'var(--ml-purple)', 'var(--ml-green)'];
          st.vals.forEach((v, i) => {
            const bh = (v / tickMax) * h;
            const bx = ox + i * slotW + (slotW - barW) / 2;
            const by = oy - bh;
            const isSel = i === st.selected;
            svg += `
              <g data-drag="bar_${i}" style="cursor:pointer;">
                <rect x="${bx}" y="${by}" width="${barW}" height="${Math.max(2, bh)}" rx="5"
                  fill="${cols[i % 4]}" fill-opacity="${isSel ? 0.92 : 0.72}"
                  stroke="${isSel ? 'var(--ml-cyan)' : 'none'}" stroke-width="2.5" />
                ${core.showLabels ? `<text x="${bx + barW / 2}" y="${by - 8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-ink)">${v}</text>` : ''}
                <text x="${bx + barW / 2}" y="${oy + 22}" text-anchor="middle" font-size="12" font-weight="800" fill="${isSel ? 'var(--ml-cyan)' : 'var(--ml-sub)'}">${ds.categories[i]}</text>
              </g>
            `;
          });
          return svg;
        },
        onCanvasClick(st, pos, target) {
          const g = target.closest && target.closest('[data-drag]');
          if (g) {
            const m = /^bar_(\d+)$/.exec(g.getAttribute('data-drag'));
            if (m) st.selected = Number(m[1]);
          }
        },
        renderControls(st) {
          const ds = DATASETS[st.dsKey];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Dataset</span></div>
              <div class="ml-btn-row">
                ${Object.keys(DATASETS).map(k => `<button class="ml-btn ${st.dsKey === k ? 'primary' : ''}" onclick="MathLabCore.act('ds','${k}')">${DATASETS[k].xLabel}s</button>`).join('')}
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Adjust Category Values (0–30)</span></div>
              ${st.vals.map((v, i) => `
                <div class="ml-ctrl-label">
                  <span>${ds.categories[i]}</span>
                  <input type="number" class="ml-input" style="width:74px;padding:4px 6px;" min="0" max="30" value="${v}" onchange="MathLabCore.act('val',{i:${i},v:this.value})">
                </div>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'ds') {
            st.dsKey = val;
            const d = DATASETS[val];
            const m = countMap(d.categories, d.raw);
            st.vals = d.categories.map(c => m[c]);
          }
          if (name === 'val') {
            const r = H.parseIntSafe(val.v, 0, 30, st.vals[val.i]);
            st.vals[val.i] = r.val;
            if (!r.ok) return r.msg;
          }
        }
      },

      // 4.4 Draw a Bar Graph
      {
        id: '4.4',
        num: '4.4',
        shortTitle: 'Draw Bar Graph',
        title: '4.4 Draw a Bar Graph (Guided)',
        explore: 'Follow the full graphing workflow: pick data, set title & axis labels, choose a uniform scale, draw bars on the grid, and verify against the source table.',
        keyTerms: 'Graph Title, Axis Labels, Scale Unit, Source Data Match.',
        instruction: 'Use the controls to name your graph & pick a valid scale, then click directly on any column in the SVG grid to draw its bar height!',
        initState() {
          return {
            title: 'Library Books Read',
            xAxis: 'Grade',
            yAxis: 'Books',
            cats: ['Mon', 'Tue', 'Wed', 'Thu'],
            target: [6, 10, 4, 8],
            drawn: [0, 0, 0, 0],
            scaleStep: 2,
            reviewed: false
          };
        },
        onClear(st) { st.drawn = [0, 0, 0, 0]; st.reviewed = false; },
        getReadout(st) {
          const matches = st.drawn.filter((v, i) => v === st.target[i]).length;
          return [
            { cls: 'blue', text: `Scale Step: 1 grid = ${st.scaleStep}` },
            { cls: matches === st.cats.length ? 'green' : 'purple', text: `Matching Bars: ${matches}/${st.cats.length}` }
          ];
        },
        getObservation(st) {
          if (!st.reviewed) return `Target values: ${st.cats.map((c, i) => `${c}=${st.target[i]}`).join(', ')}. Click inside any column above the horizontal axis to draw each bar height accurately!`;
          const diffs = st.cats.map((c, i) => st.drawn[i] === st.target[i] ? null : `${c} (drawn ${st.drawn[i]} vs ${st.target[i]})`).filter(Boolean);
          return !diffs.length ? 'All bars match the source table and uniform scale accurately!' : `Check height of: ${diffs.join(', ')}.`;
        },
        renderSVG(st) {
          const maxGrid = Math.max(12, Math.ceil(Math.max(...st.target) / st.scaleStep) * st.scaleStep);
          const ox = 84, oy = 325, w = 520, h = 240;
          let svg = `
            <text x="340" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">${MathLabHelpers.escapeHtml(st.title || 'Untitled Graph')}</text>
            <line x1="${ox}" y1="${oy - h}" x2="${ox}" y2="${oy}" stroke="var(--ml-sub)" stroke-width="2.2" />
            <line x1="${ox}" y1="${oy}" x2="${ox + w}" y2="${oy}" stroke="var(--ml-sub)" stroke-width="2.2" />
            <text x="24" y="${oy - h / 2}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-sub)" transform="rotate(-90 24 ${oy - h / 2})">${MathLabHelpers.escapeHtml(st.yAxis)}</text>
            <text x="${ox + w / 2}" y="392" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-sub)">${MathLabHelpers.escapeHtml(st.xAxis)}</text>
          `;
          for (let v = 0; v <= maxGrid; v += st.scaleStep) {
            const ty = oy - (v / maxGrid) * h;
            svg += `<line x1="${ox - 6}" y1="${ty}" x2="${ox + w}" y2="${ty}" stroke="var(--ml-grid-major)" stroke-width="1" />
                    <text x="${ox - 10}" y="${ty + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--ml-sub)">${v}</text>`;
          }
          const slotW = w / st.cats.length;
          const barW = Math.min(72, slotW * 0.56);
          st.cats.forEach((c, i) => {
            const v = st.drawn[i];
            const bh = (v / maxGrid) * h;
            const bx = ox + i * slotW + (slotW - barW) / 2;
            const match = v === st.target[i];
            svg += `
              <rect x="${bx}" y="${oy - h}" width="${barW}" height="${h}" fill="rgba(255,255,255,0.02)" stroke="var(--ml-border-soft)" stroke-dasharray="3,3" />
              <rect x="${bx}" y="${oy - bh}" width="${barW}" height="${bh}" rx="4" fill="${match && st.reviewed ? 'var(--ml-green)' : 'var(--ml-blue)'}" />
              <text x="${bx + barW / 2}" y="${oy - bh - 7}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">${v}</text>
              <text x="${bx + barW / 2}" y="${oy + 22}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-sub)">${c} (Target ${st.target[i]})</text>
            `;
          });
          return svg;
        },
        onCanvasClick(st, pos) {
          const ox = 84, oy = 325, w = 520, h = 240;
          const maxGrid = Math.max(12, Math.ceil(Math.max(...st.target) / st.scaleStep) * st.scaleStep);
          if (pos.x < ox || pos.x > ox + w || pos.y < oy - h - 10 || pos.y > oy + 10) return;
          const slotW = w / st.cats.length;
          const idx = Math.floor((pos.x - ox) / slotW);
          if (idx >= 0 && idx < st.cats.length) {
            const rawVal = ((oy - pos.y) / h) * maxGrid;
            const snapped = Math.round(rawVal / st.scaleStep) * st.scaleStep;
            st.drawn[idx] = Math.max(0, Math.min(maxGrid, snapped));
            st.reviewed = false;
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Source Data: ${st.cats.map((c, i) => `${c}=${st.target[i]}`).join(', ')}</span></div>
              <div class="ml-ctrl-label"><span>Graph Title</span></div>
              <input type="text" class="ml-input" value="${MathLabHelpers.escapeHtml(st.title)}" onchange="MathLabCore.act('title', this.value)">
              <div class="ml-ctrl-label"><span>Uniform Scale Interval</span></div>
              <div class="ml-btn-row">
                ${[1, 2, 4].map(s => `<button class="ml-btn ${st.scaleStep === s ? 'primary' : ''}" onclick="MathLabCore.act('scale',${s})">Step ${s}</button>`).join('')}
              </div>
              <button class="ml-btn green" style="margin-top:4px;" onclick="MathLabCore.act('review')">Check Drawn Bars</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'title') st.title = val;
          if (name === 'scale') { st.scaleStep = Number(val); st.reviewed = false; }
          if (name === 'review') st.reviewed = true;
        }
      },

      // 4.5 Artistic and Aesthetic Considerations
      {
        id: '4.5',
        num: '4.5',
        shortTitle: 'Misleading Charts',
        title: '4.5 Clear vs Misleading Bar Graphs',
        explore: 'Compare honest zero-baseline graphs against misleading tricks like truncated axes, uneven spacing, or missing labels.',
        keyTerms: 'Truncated Baseline, Uneven Width/Spacing, Honest Visual Proportion.',
        instruction: 'Toggle misleading tricks on/off to see how identical numbers (A=100, B=110) can appear falsely distorted!',
        initState() {
          return { flaw: 'none' }; // 'none' | 'nonzero' | 'widths' | 'nolabels'
        },
        getReadout(st) {
          return [
            { cls: st.flaw === 'none' ? 'green' : 'rose', text: st.flaw === 'none' ? 'Honest & Clear Graph' : 'Misleading Design Choice!' },
            { cls: 'blue', text: 'True Data: A=100, B=110' }
          ];
        },
        getObservation(st) {
          if (st.flaw === 'none') return 'Honest presentation: starts at 0, equal bar widths, clear labels & units. Notice B (110) is only 10% taller than A (100).';
          if (st.flaw === 'nonzero') return 'MISLEADING! Starting the Y-axis at 95 instead of 0 makes B (110) look 3× taller than A (100), even though 110 is only 10% larger than 100!';
          if (st.flaw === 'widths') return 'MISLEADING! Making Bar B much wider exaggerates its area visually, tricking readers into thinking the difference is huge.';
          return 'MISLEADING! Without axis labels, title, or numeric scale, nobody knows what the bars measure or what units apply!';
        },
        renderSVG(st) {
          const ox = 110, oy = 325, w = 440, h = 230;
          const yMin = st.flaw === 'nonzero' ? 95 : 0;
          const yMax = 120;
          const vals = [100, 110];
          const names = ['Team A', 'Team B'];
          let svg = `
            ${st.flaw !== 'nolabels' ? `<text x="340" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">Points Scored (${st.flaw === 'nonzero' ? 'Truncated Baseline = 95!' : 'Fair Zero Baseline'})</text>` : ''}
            <line x1="${ox}" y1="${oy - h}" x2="${ox}" y2="${oy}" stroke="var(--ml-sub)" stroke-width="2.2" />
            <line x1="${ox}" y1="${oy}" x2="${ox + w}" y2="${oy}" stroke="var(--ml-sub)" stroke-width="2.2" />
          `;
          const step = st.flaw === 'nonzero' ? 5 : 20;
          if (st.flaw !== 'nolabels') {
            for (let t = yMin; t <= yMax; t += step) {
              const ty = oy - ((t - yMin) / (yMax - yMin)) * h;
              svg += `<line x1="${ox - 5}" y1="${ty}" x2="${ox + w}" y2="${ty}" stroke="var(--ml-grid-major)" />
                      <text x="${ox - 10}" y="${ty + 4}" text-anchor="end" font-size="11" font-weight="700" fill="${st.flaw === 'nonzero' && t === yMin ? 'var(--ml-rose)' : 'var(--ml-sub)'}">${t}</text>`;
            }
          }
          vals.forEach((v, i) => {
            const bh = ((v - yMin) / (yMax - yMin)) * h;
            const bw = st.flaw === 'widths' ? (i === 0 ? 44 : 150) : 84;
            const bx = ox + (i === 0 ? 110 : 270) - bw / 2;
            svg += `
              <rect x="${bx}" y="${oy - bh}" width="${bw}" height="${bh}" rx="6" fill="${i === 0 ? 'var(--ml-blue)' : 'var(--ml-orange)'}" />
              ${st.flaw !== 'nolabels' ? `<text x="${bx + bw / 2}" y="${oy - bh - 8}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">${v}</text>
              <text x="${bx + bw / 2}" y="${oy + 22}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-sub)">${names[i]}</text>` : ''}
            `;
          });
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Inspect Design Choice</span></div>
              <button class="ml-btn ${st.flaw === 'none' ? 'green' : ''}" onclick="MathLabCore.act('flaw','none')">✓ Clear Honest Graph</button>
              <button class="ml-btn ${st.flaw === 'nonzero' ? 'orange' : ''}" onclick="MathLabCore.act('flaw','nonzero')">✗ Non-Zero Baseline (95)</button>
              <button class="ml-btn ${st.flaw === 'widths' ? 'orange' : ''}" onclick="MathLabCore.act('flaw','widths')">✗ Distorted Bar Widths</button>
              <button class="ml-btn ${st.flaw === 'nolabels' ? 'orange' : ''}" onclick="MathLabCore.act('flaw','nolabels')">✗ Missing Labels/Scale</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'flaw') st.flaw = val;
        }
      },

      // 4.6 Explore and Interpret Data
      {
        id: '4.6',
        num: '4.6',
        shortTitle: 'Interpret Data',
        title: '4.6 Explore & Interpret Data',
        explore: 'Compare categories side-by-side to identify highest, lowest, equal values, and arithmetic differences without jumping to unsupported causes.',
        keyTerms: 'Maximum, Minimum, Tied Categories, Difference (A − B).',
        instruction: 'Pick any Category A and Category B to compare exact counts and edit values live.',
        initState() {
          return { cats: ['Bus', 'Bicycle', 'Walk', 'Car'], vals: [14, 9, 14, 5], pickA: 0, pickB: 1 };
        },
        getReadout(st) {
          const max = Math.max(...st.vals), min = Math.min(...st.vals);
          const diff = Math.abs(st.vals[st.pickA] - st.vals[st.pickB]);
          return [
            { cls: 'blue', text: `Highest: ${max} | Lowest: ${min}` },
            { cls: 'purple', text: `Diff |${st.cats[st.pickA]} − ${st.cats[st.pickB]}| = ${diff}` }
          ];
        },
        getObservation(st) {
          const a = st.vals[st.pickA], b = st.vals[st.pickB];
          const max = Math.max(...st.vals);
          const highs = st.cats.filter((_, i) => st.vals[i] === max);
          const cmp = a === b ? 'equal to' : (a > b ? `${a - b} more than` : `${b - a} fewer than`);
          return `${st.cats[st.pickA]} (${a}) has ${cmp} ${st.cats[st.pickB]} (${b}). Most popular: ${highs.join(' & ')} (${max}). Note: Numbers show how many students use each mode — not WHY they chose it!`;
        },
        renderStage(st) {
          const max = Math.max(...st.vals);
          const min = Math.min(...st.vals);
          const tot = st.vals.reduce((x, y) => x + y, 0);
          return `
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Transport Mode</th><th>Count</th><th>Role</th><th>Compare Select</th></tr></thead>
                <tbody>
                  ${st.cats.map((c, i) => `
                    <tr>
                      <td style="font-weight:800;">${c}</td>
                      <td class="num">${st.vals[i]}</td>
                      <td>${st.vals[i] === max ? 'Highest' : st.vals[i] === min ? 'Lowest' : 'Middle'}</td>
                      <td>
                        <button class="ml-btn ${st.pickA === i ? 'primary' : ''}" style="padding:3px 7px;" onclick="MathLabCore.act('pA',${i})">A</button>
                        <button class="ml-btn ${st.pickB === i ? 'orange' : ''}" style="padding:3px 7px;" onclick="MathLabCore.act('pB',${i})">B</button>
                      </td>
                    </tr>
                  `).join('')}
                  <tr><th>Total Surveyed</th><th class="num">${tot}</th><th colspan="2">Combined: ${st.cats[st.pickA]} + ${st.cats[st.pickB]} = ${st.vals[st.pickA] + st.vals[st.pickB]}</th></tr>
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Edit Counts (0–40)</span></div>
              ${st.cats.map((c, i) => `
                <div class="ml-ctrl-label">
                  <span>${c}</span>
                  <input type="number" class="ml-input" style="width:74px;padding:4px 6px;" min="0" max="40" value="${st.vals[i]}" onchange="MathLabCore.act('setV',{i:${i},v:this.value})">
                </div>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'pA') st.pickA = Number(val);
          if (name === 'pB') st.pickB = Number(val);
          if (name === 'setV') {
            const r = H.parseIntSafe(val.v, 0, 40, st.vals[val.i]);
            st.vals[val.i] = r.val;
            if (!r.ok) return r.msg;
          }
        }
      }
    ]
  };

  MathLabCore.registerChapter(4, Chapter4);
  if (typeof module !== 'undefined' && module.exports) module.exports = Chapter4;
})(typeof window !== 'undefined' ? window : globalThis);
