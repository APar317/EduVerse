/**
 * Chapter 1 — Patterns in Mathematics (NCERT Class 6 Ganita Prakash)
 * 9 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  const TILE_META = {
    A: { shape: 'circle', sym: '●', col: 'var(--ml-blue)', label: 'A ●' },
    B: { shape: 'tri', sym: '▲', col: 'var(--ml-orange)', label: 'B ▲' },
    C: { shape: 'sq', sym: '■', col: 'var(--ml-purple)', label: 'C ■' },
    D: { shape: 'dia', sym: '◆', col: 'var(--ml-green)', label: 'D ◆' }
  };

  function drawTileSVG(type, cx, cy, size, highlight) {
    const m = TILE_META[type] || TILE_META.A;
    const r = size / 2;
    const stroke = highlight ? 'var(--ml-cyan)' : m.col;
    let shape = '';
    if (m.shape === 'circle') {
      shape = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${m.col}" fill-opacity="0.24" stroke="${stroke}" stroke-width="2.5" />`;
    } else if (m.shape === 'tri') {
      shape = `<polygon points="${cx},${cy - r} ${cx + r},${cy + r * 0.85} ${cx - r},${cy + r * 0.85}" fill="${m.col}" fill-opacity="0.24" stroke="${stroke}" stroke-width="2.5" />`;
    } else if (m.shape === 'sq') {
      shape = `<rect x="${cx - r * 0.85}" y="${cy - r * 0.85}" width="${r * 1.7}" height="${r * 1.7}" rx="4" fill="${m.col}" fill-opacity="0.24" stroke="${stroke}" stroke-width="2.5" />`;
    } else {
      shape = `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" fill="${m.col}" fill-opacity="0.24" stroke="${stroke}" stroke-width="2.5" />`;
    }
    return `
      ${shape}
      <text x="${cx}" y="${cy + r + 15}" text-anchor="middle" font-size="11" font-weight="800" fill="${m.col}">${type}</text>
    `;
  }

  const Chapter1 = {
    num: 1,
    title: 'Patterns in Mathematics',
    subtitle: 'Discover, extend, build & explain visual and numerical patterns',
    icon: '🔢',
    modules: [
      // 1.1 What is a Pattern?
      {
        id: '1.1',
        num: '1.1',
        shortTitle: 'What Is a Pattern?',
        title: '1.1 What Is a Pattern?',
        explore: 'Compare true repeating/growing patterns against random non-examples to see what makes an arrangement a mathematical pattern.',
        keyTerms: 'Pattern (follows a predictable rule), Rule (what repeats or changes), Non-example (no consistent rule).',
        instruction: 'Switch between examples and the non-example, change the starting value, and click "Show Next Step" or "Show Rule".',
        initState() {
          return { kind: 'odd', startNum: 1, startShape: 'A', shownCount: 4, showRule: false };
        },
        getReadout(st) {
          const isRandom = st.kind === 'random';
          return [
            { cls: isRandom ? 'rose' : 'blue', text: isRandom ? 'Non-Example (Random)' : 'Follows a Clear Rule' },
            { cls: 'purple', text: `Items Shown: ${st.shownCount}` }
          ];
        },
        getObservation(st) {
          if (st.kind === 'random') {
            return 'Random numbers [4, 17, 2, 19, 8] have no fixed step or repeating unit, so we cannot predict the next item reliably.';
          }
          if (st.kind === 'shapes') {
            return `The shapes repeat a 3-item unit starting from ${st.startShape}. Knowing the unit lets you predict every future position!`;
          }
          const step = st.kind === 'odd' ? 2 : 3;
          return `Starting at ${st.startNum}, each step adds ${step} reliably. Notice how a rule lets you verify whether the next number belongs.`;
        },
        renderSVG(st, core, H) {
          const cy = 190;
          if (st.kind === 'shapes') {
            const cycle = st.startShape === 'A' ? ['A', 'B', 'C'] : st.startShape === 'B' ? ['B', 'C', 'A'] : ['C', 'A', 'B'];
            let out = '';
            const n = Math.min(8, st.shownCount);
            const gap = 74;
            const x0 = Math.max(60, 340 - ((n - 1) * gap) / 2);
            if (st.showRule && n >= 3) {
              out += `<rect x="${x0 - 28}" y="${cy - 46}" width="${gap * 2 + 56}" height="96" rx="12" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" stroke-dasharray="6,4" />
                      <text x="${x0 + gap}" y="${cy - 54}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">Repeating Unit (Length 3)</text>`;
            }
            for (let i = 0; i < n; i++) {
              const t = cycle[i % 3];
              out += drawTileSVG(t, x0 + i * gap, cy, 38, st.showRule && i < 3);
            }
            return out;
          }
          const vals = st.kind === 'random'
            ? [4, 17, 2, 19, 8, 25, 1, 14].slice(0, st.shownCount)
            : Array.from({ length: st.shownCount }, (_, i) => st.startNum + i * (st.kind === 'odd' ? 2 : 3));
          let out = '';
          const gap = 74;
          const x0 = Math.max(65, 340 - ((vals.length - 1) * gap) / 2);
          vals.forEach((v, i) => {
            const x = x0 + i * gap;
            const col = st.kind === 'random' ? 'var(--ml-rose)' : 'var(--ml-blue)';
            out += `
              <rect x="${x - 24}" y="${cy - 26}" width="48" height="52" rx="10" fill="var(--ml-surface)" stroke="${col}" stroke-width="2.4" />
              <text x="${x}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="var(--ml-ink)">${v}</text>
            `;
            if (i > 0 && st.showRule) {
              const px = x0 + (i - 1) * gap;
              const diff = v - vals[i - 1];
              const dLabel = diff >= 0 ? `+${diff}` : `${diff}`;
              out += `
                <path d="M ${px} ${cy - 30} Q ${(px + x) / 2} ${cy - 68}, ${x} ${cy - 30}" fill="none" stroke="${st.kind === 'random' ? 'var(--ml-rose)' : 'var(--ml-orange)'}" stroke-width="2" marker-end="url(#mlArr_${st.kind === 'random' ? 'rose' : 'orange'})" />
                <text x="${(px + x) / 2}" y="${cy - 56}" text-anchor="middle" font-size="12" font-weight="800" fill="${st.kind === 'random' ? 'var(--ml-rose)' : 'var(--ml-orange)'}">${dLabel}</text>
              `;
            }
          });
          if (st.showRule) {
            const banner = st.kind === 'random'
              ? 'Steps keep jumping wildly (+13, -15, +17, -11...) — NOT a pattern!'
              : `Constant Rule: Add ${st.kind === 'odd' ? 2 : 3} to get the next term.`;
            out += `<text x="340" y="315" text-anchor="middle" font-size="13.5" font-weight="800" fill="${st.kind === 'random' ? 'var(--ml-rose)' : 'var(--ml-green)'}">${banner}</text>`;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Pattern Example</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.kind === 'odd' ? 'primary' : ''}" onclick="MathLabCore.act('kind','odd')">Step +2</button>
                <button class="ml-btn ${st.kind === 'step3' ? 'primary' : ''}" onclick="MathLabCore.act('kind','step3')">Step +3</button>
                <button class="ml-btn ${st.kind === 'shapes' ? 'purple' : ''}" onclick="MathLabCore.act('kind','shapes')">Shapes</button>
                <button class="ml-btn ${st.kind === 'random' ? 'orange' : ''}" onclick="MathLabCore.act('kind','random')">Random (Non-Ex)</button>
              </div>
            </div>
            ${st.kind !== 'random' ? `
              <div class="ml-ctrl-group">
                ${st.kind === 'shapes' ? `
                  <div class="ml-ctrl-label"><span>Starting Shape</span></div>
                  <div class="ml-btn-row">
                    ${['A', 'B', 'C'].map(s => `<button class="ml-btn ${st.startShape === s ? 'primary' : ''}" onclick="MathLabCore.act('startShape','${s}')">${s}</button>`).join('')}
                  </div>
                ` : `
                  <div class="ml-ctrl-label"><span>Starting Value</span><span class="ml-ctrl-val">${st.startNum}</span></div>
                  <input type="number" class="ml-input" min="0" max="50" value="${st.startNum}" onchange="MathLabCore.act('startNum', this.value)">
                `}
              </div>
            ` : ''}
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn primary" ${st.shownCount >= 8 ? 'disabled' : ''} onclick="MathLabCore.act('nextStep')">+ Show Next Step</button>
                <button class="ml-btn ${st.showRule ? 'purple' : ''}" onclick="MathLabCore.act('toggleRule')">${st.showRule ? 'Hide Rule' : 'Show Rule'}</button>
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'kind') { st.kind = val; st.shownCount = 4; }
          if (name === 'startShape') st.startShape = val;
          if (name === 'startNum') {
            const r = H.parseIntSafe(val, 0, 50, st.startNum);
            st.startNum = r.val;
            if (!r.ok) return r.msg;
          }
          if (name === 'nextStep') st.shownCount = Math.min(8, st.shownCount + 1);
          if (name === 'toggleRule') st.showRule = !st.showRule;
        }
      },

      // 1.2 Repeating Patterns
      {
        id: '1.2',
        num: '1.2',
        shortTitle: 'Repeating Patterns',
        title: '1.2 Repeating Patterns',
        explore: 'Build a core repeating unit (like AB, AAB, ABB, ABC) and tile it across a row or grid.',
        keyTerms: 'Core Unit (shortest repeating block), Cycle Length, Period.',
        instruction: 'Choose a preset or click tiles to customize the unit, adjust repetitions, and highlight one complete unit.',
        initState() {
          return { unit: ['A', 'B', 'C'], repeats: 3, layout: 'row', highlightUnit: true, revealNext: false };
        },
        getReadout(st) {
          const nextIdx = (st.unit.length * st.repeats) % st.unit.length;
          return [
            { cls: 'blue', text: `Unit: ${st.unit.join('')}` },
            { cls: 'purple', text: `Unit Length: ${st.unit.length}` },
            { cls: 'orange', text: `Next Tile: ${st.revealNext ? st.unit[nextIdx] : '?'}` }
          ];
        },
        getObservation(st) {
          const total = st.unit.length * st.repeats;
          return `Every block of ${st.unit.length} tiles (${st.unit.join('-')}) repeats cleanly. Position ${total + 1} always restarts at the first item of your unit (${st.unit[0]}).`;
        },
        renderSVG(st) {
          const items = [];
          for (let r = 0; r < st.repeats; r++) {
            st.unit.forEach(u => items.push(u));
          }
          let out = '';
          const perRow = st.layout === 'grid' ? Math.max(st.unit.length, 4) : items.length;
          const cellW = Math.min(54, Math.floor(600 / Math.max(1, perRow)));
          const size = Math.min(34, cellW - 14);
          const startX = 340 - ((Math.min(items.length, perRow) - 1) * cellW) / 2;

          if (st.highlightUnit && st.layout === 'row') {
            const ux = startX - cellW / 2;
            const uw = st.unit.length * cellW;
            out += `<rect x="${ux}" y="136" width="${uw}" height="96" rx="12" fill="var(--ml-blue-soft)" stroke="var(--ml-cyan)" stroke-width="2" stroke-dasharray="6,4" />
                    <text x="${ux + uw / 2}" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-cyan)">1 Complete Unit (${st.unit.join('')})</text>`;
          }

          items.forEach((t, i) => {
            const col = i % perRow;
            const row = Math.floor(i / perRow);
            const cx = startX + col * cellW;
            const cy = st.layout === 'grid' ? 88 + row * 72 : 184;
            out += drawTileSVG(t, cx, cy, size, st.highlightUnit && i < st.unit.length);
          });

          if (st.revealNext && st.layout === 'row') {
            const nx = startX + items.length * cellW;
            if (nx < 650) {
              out += drawTileSVG(st.unit[0], nx, 184, size, true);
              out += `<text x="${nx}" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ml-green)">Next!</text>`;
            }
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Preset Units</span></div>
              <div class="ml-btn-row">
                ${[['AB', ['A', 'B']], ['AAB', ['A', 'A', 'B']], ['ABB', ['A', 'B', 'B']], ['ABC', ['A', 'B', 'C']]].map(([lbl, arr]) =>
                  `<button class="ml-btn ${st.unit.join('') === lbl ? 'primary' : ''}" onclick="MathLabCore.act('preset','${arr.join(',')}')">${lbl}</button>`
                ).join('')}
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Click Unit Tile to Cycle</span></div>
              <div class="ml-tile-row">
                ${st.unit.map((u, idx) => `<button class="ml-tile" onclick="MathLabCore.act('cycleTile',${idx})">${u}</button>`).join('')}
              </div>
              <div class="ml-btn-row">
                <button class="ml-btn" ${st.unit.length >= 6 ? 'disabled' : ''} onclick="MathLabCore.act('addTile')">+ Tile</button>
                <button class="ml-btn" ${st.unit.length <= 2 ? 'disabled' : ''} onclick="MathLabCore.act('remTile')">− Tile</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Repetitions</span><span class="ml-ctrl-val">${st.repeats}×</span></div>
              <input type="range" class="ml-slider" min="2" max="5" value="${st.repeats}" oninput="MathLabCore.act('repeats', this.value)">
              <div class="ml-btn-row">
                <button class="ml-btn ${st.layout === 'row' ? 'active' : ''}" onclick="MathLabCore.act('layout','row')">Row</button>
                <button class="ml-btn ${st.layout === 'grid' ? 'active' : ''}" onclick="MathLabCore.act('layout','grid')">Grid</button>
              </div>
              <label class="ml-toggle-line">
                <span>Highlight 1 Core Unit</span>
                <input type="checkbox" ${st.highlightUnit ? 'checked' : ''} onchange="MathLabCore.act('hlUnit', this.checked)">
              </label>
              <button class="ml-btn purple" onclick="MathLabCore.act('toggleNext')">${st.revealNext ? 'Hide Next Tile' : 'Show Next Tile'}</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'preset') st.unit = val.split(',');
          if (name === 'cycleTile') {
            const ord = ['A', 'B', 'C', 'D'];
            st.unit[val] = ord[(ord.indexOf(st.unit[val]) + 1) % ord.length];
          }
          if (name === 'addTile' && st.unit.length < 6) st.unit.push('A');
          if (name === 'remTile' && st.unit.length > 2) st.unit.pop();
          if (name === 'repeats') st.repeats = Math.max(2, Math.min(5, Number(val)));
          if (name === 'layout') st.layout = val;
          if (name === 'hlUnit') st.highlightUnit = !!val;
          if (name === 'toggleNext') st.revealNext = !st.revealNext;
        }
      },

      // 1.3 Growing Patterns
      {
        id: '1.3',
        num: '1.3',
        shortTitle: 'Growing Patterns',
        title: '1.3 Growing Patterns',
        explore: 'Observe shapes that grow from one step to the next, track added objects in orange, and predict later totals.',
        keyTerms: 'Growing Pattern, Term Step, Difference Added (+), Step-to-Total Table.',
        instruction: 'Move between Steps 1–7, notice how many new tiles are added (orange), and test your prediction for the next step.',
        initState() {
          return { kind: 'lshape', step: 3, prediction: '', predChecked: false };
        },
        getCounts(st) {
          const rows = [];
          for (let s = 1; s <= st.step; s++) {
            const tot = st.kind === 'lshape' ? (2 * s - 1) : st.kind === 'stair' ? (s * (s + 1)) / 2 : (4 * s - 3);
            const prev = s === 1 ? 0 : (st.kind === 'lshape' ? (2 * (s - 1) - 1) : st.kind === 'stair' ? ((s - 1) * s) / 2 : (4 * (s - 1) - 3));
            rows.push({ s, added: tot - prev, tot });
          }
          return rows;
        },
        getReadout(st) {
          const rows = this.getCounts(st);
          const cur = rows[rows.length - 1];
          return [
            { cls: 'blue', text: `Step ${st.step}` },
            { cls: 'orange', text: `New Added: +${cur.added}` },
            { cls: 'purple', text: `Total Objects: ${cur.tot}` }
          ];
        },
        getObservation(st) {
          if (st.kind === 'lshape') return `At Step ${st.step}, 2 new arms (+1 right, +1 up) are added, so the total increases by 2 each step (odd numbers: 1, 3, 5, 7...).`;
          if (st.kind === 'stair') return `Each new step adds one new column/row of length Step (${st.step} new dots), giving 1, 3, 6, 10, 15...`;
          return `Each new step adds 4 outer arm blocks (North, South, East, West) around the center, adding +4 every time!`;
        },
        renderStage(st, core, H) {
          const rows = this.getCounts(st);
          const cur = rows[rows.length - 1];
          const nextStep = st.step + 1;
          const nextTot = st.kind === 'lshape' ? (2 * nextStep - 1) : st.kind === 'stair' ? (nextStep * (nextStep + 1)) / 2 : (4 * nextStep - 3);
          const size = 24;
          let dots = '';

          if (st.kind === 'lshape') {
            const ox = 220, oy = 250;
            for (let i = 0; i < st.step; i++) {
              const isNewH = i === st.step - 1 && st.step > 1;
              const isRoot = i === 0 && st.step === 1;
              dots += `<rect x="${ox + i * 32}" y="${oy - 12}" width="${size}" height="${size}" rx="5" fill="${(isNewH || isRoot) ? 'var(--ml-orange-soft)' : 'var(--ml-blue-soft)'}" stroke="${(isNewH || isRoot) ? 'var(--ml-orange)' : 'var(--ml-blue)'}" stroke-width="2" />`;
              if (i > 0) {
                const isNewV = i === st.step - 1;
                dots += `<rect x="${ox}" y="${oy - 12 - i * 32}" width="${size}" height="${size}" rx="5" fill="${isNewV ? 'var(--ml-orange-soft)' : 'var(--ml-blue-soft)'}" stroke="${isNewV ? 'var(--ml-orange)' : 'var(--ml-blue)'}" stroke-width="2" />`;
              }
            }
          } else if (st.kind === 'stair') {
            const ox = 220, oy = 260;
            for (let c = 1; c <= st.step; c++) {
              for (let r = 0; r < c; r++) {
                const isNew = c === st.step;
                dots += `<circle cx="${ox + (c - 1) * 34}" cy="${oy - r * 34}" r="11" fill="${isNew ? 'var(--ml-orange-soft)' : 'var(--ml-blue-soft)'}" stroke="${isNew ? 'var(--ml-orange)' : 'var(--ml-blue)'}" stroke-width="2.2" />`;
              }
            }
          } else {
            const cx = 340, cy = 155;
            dots += `<rect x="${cx - 12}" y="${cy - 12}" width="24" height="24" rx="5" fill="${st.step === 1 ? 'var(--ml-orange-soft)' : 'var(--ml-blue-soft)'}" stroke="${st.step === 1 ? 'var(--ml-orange)' : 'var(--ml-blue)'}" stroke-width="2" />`;
            for (let arm = 1; arm < st.step; arm++) {
              const isNew = arm === st.step - 1;
              const col = isNew ? 'var(--ml-orange)' : 'var(--ml-blue)';
              const fill = isNew ? 'var(--ml-orange-soft)' : 'var(--ml-blue-soft)';
              [[arm * 28, 0], [-arm * 28, 0], [0, arm * 28], [0, -arm * 28]].forEach(([dx, dy]) => {
                dots += `<rect x="${cx + dx - 11}" y="${cy + dy - 11}" width="22" height="22" rx="5" fill="${fill}" stroke="${col}" stroke-width="2" />`;
              });
            }
          }

          let predMsg = '';
          if (st.predChecked) {
            const pVal = parseInt(st.prediction, 10);
            if (!Number.isFinite(pVal)) predMsg = `<div class="ml-box ml-box-rose">Enter a whole number first.</div>`;
            else if (pVal === nextTot) predMsg = `<div class="ml-box ml-box-green">Correct! Step ${nextStep} has <strong>${nextTot}</strong> objects.</div>`;
            else predMsg = `<div class="ml-box ml-box-orange">Your prediction: ${pVal}. Actual Step ${nextStep} total is <strong>${nextTot}</strong>.</div>`;
          }

          return `
            <svg class="ml-svg-board" viewBox="0 0 680 295" xmlns="http://www.w3.org/2000/svg">
              ${H.svgDefs(true)}
              ${dots}
              <text x="20" y="26" font-size="12.5" font-weight="800" fill="var(--ml-blue)">Blue = Previous Steps</text>
              <text x="190" y="26" font-size="12.5" font-weight="800" fill="var(--ml-orange)">Orange = Newly Added at Step ${st.step} (+${cur.added})</text>
            </svg>
            ${predMsg}
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Step Number</th><th>Added This Step</th><th>Total Count</th></tr></thead>
                <tbody>
                  ${rows.map(r => `<tr><td class="num">${r.s}</td><td class="num">+${r.added}</td><td class="num">${r.tot}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Growth Arrangement</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.kind === 'lshape' ? 'primary' : ''}" onclick="MathLabCore.act('kind','lshape')">L-Shape (+2)</button>
                <button class="ml-btn ${st.kind === 'stair' ? 'primary' : ''}" onclick="MathLabCore.act('kind','stair')">Staircase (+n)</button>
                <button class="ml-btn ${st.kind === 'cross' ? 'primary' : ''}" onclick="MathLabCore.act('kind','cross')">Plus Cross (+4)</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Current Step</span><span class="ml-ctrl-val">Step ${st.step}</span></div>
              <input type="range" class="ml-slider" min="1" max="7" value="${st.step}" oninput="MathLabCore.act('step', this.value)">
              <div class="ml-btn-row">
                <button class="ml-btn" ${st.step <= 1 ? 'disabled' : ''} onclick="MathLabCore.act('step', ${st.step - 1})">← Prev Step</button>
                <button class="ml-btn primary" ${st.step >= 7 ? 'disabled' : ''} onclick="MathLabCore.act('step', ${st.step + 1})">Next Step →</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Predict Step ${st.step + 1} Total</span></div>
              <input type="number" class="ml-input" value="${st.prediction}" placeholder="Enter count..." onchange="MathLabCore.act('setPred', this.value)">
              <button class="ml-btn purple" onclick="MathLabCore.act('checkPred')">Check &amp; Reveal Step ${st.step + 1}</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'kind') { st.kind = val; st.step = 3; st.predChecked = false; }
          if (name === 'step') {
            const r = H.parseIntSafe(val, 1, 7, st.step);
            st.step = r.val;
            st.predChecked = false;
            if (!r.ok) return r.msg;
          }
          if (name === 'setPred') { st.prediction = val; st.predChecked = false; }
          if (name === 'checkPred') st.predChecked = true;
        }
      },

      // 1.4 Number Sequences
      {
        id: '1.4',
        num: '1.4',
        shortTitle: 'Number Sequences',
        title: '1.4 Number Sequences',
        explore: 'Create number sequences with your own start and step rules, reveal terms one at a time, and inspect differences.',
        keyTerms: 'Term, Consecutive Difference, Rule (+d, −d, ×2, growing step).',
        instruction: 'Adjust start and rule, reveal terms gradually, and test your proposed next term.',
        initState() {
          return { start: 3, rule: 'add', param: 4, revealed: 4, guess: '', guessChecked: false };
        },
        generate(st, count = 8) {
          const arr = [st.start];
          for (let i = 1; i < count; i++) {
            const prev = arr[i - 1];
            if (st.rule === 'add') arr.push(prev + st.param);
            else if (st.rule === 'sub') arr.push(prev - st.param);
            else if (st.rule === 'double') arr.push(prev * 2);
            else arr.push(prev + i); // growing +1, +2, +3...
          }
          return arr;
        },
        getReadout(st) {
          const ruleLabel = st.rule === 'add' ? `+${st.param}` : st.rule === 'sub' ? `−${st.param}` : st.rule === 'double' ? '×2 each step' : '+1, +2, +3...';
          return [
            { cls: 'blue', text: `Start: ${st.start}` },
            { cls: 'orange', text: `Assumed Rule: ${ruleLabel}` },
            { cls: 'purple', text: `Revealed: ${st.revealed}/8` }
          ];
        },
        getSteps(st) {
          const gen = [];
          let v = st.start;
          for (let i = 0; i < st.revealed; i++) {
            gen.push(v);
            v = st.rule === 'add' ? v + st.param : st.rule === 'sub' ? v - st.param : st.rule === 'double' ? v * 2 : v + (i + 1);
          }
          const ruleTxt = st.rule === 'add' ? `+${st.param}` : st.rule === 'sub' ? `−${st.param}` : st.rule === 'double' ? '×2' : `+(1, 2, 3...)`;
          return [
            { title: '1. Identify Starting Term & Rule', formula: `Term₁ = ${st.start}, Rule = ${ruleTxt}`, sub: `Observe how consecutive terms change across the first ${st.revealed} revealed terms.`, result: `a₁ = ${st.start}` },
            { title: '2. Generate Sequence Step-by-Step', formula: gen.join(' → '), sub: `Apply "${ruleTxt}" repeatedly from left to right.`, result: `a${st.revealed} = ${gen[gen.length - 1]}` },
            { title: '3. Predict the Next Term', formula: `Next = Term${st.revealed} ${st.rule === 'double' ? '× 2' : ruleTxt} = ${v}`, sub: 'Extending a rule reliably predicts future terms before revealing them.', result: `Next = ${v}` }
          ];
        },
        getObservation(st) {
          return `Using the assumed rule (${st.rule === 'add' ? `Add ${st.param}` : st.rule === 'sub' ? `Subtract ${st.param}` : st.rule === 'double' ? 'Multiply by 2' : 'Add +1, then +2, then +3...'}), each new term is built from the previous one. Note: more than one rule can sometimes fit just 2 or 3 starting numbers!`;
        },
        renderSVG(st) {
          const seq = this.generate(st, 8);
          const vis = seq.slice(0, st.revealed);
          const gap = 74;
          const x0 = 64;
          const cy = 200;
          let out = '';
          vis.forEach((v, i) => {
            const x = x0 + i * gap;
            out += `
              <rect x="${x - 24}" y="${cy - 26}" width="48" height="52" rx="10" fill="var(--ml-surface)" stroke="var(--ml-blue)" stroke-width="2.4" />
              <text x="${x}" y="${cy + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ml-ink)">${v}</text>
              <text x="${x}" y="${cy + 46}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ml-muted)">Term ${i + 1}</text>
            `;
            if (i > 0) {
              const px = x0 + (i - 1) * gap;
              const diff = v - vis[i - 1];
              const txt = st.rule === 'double' ? '×2' : (diff >= 0 ? `+${diff}` : `${diff}`);
              out += `
                <path d="M ${px} ${cy - 30} Q ${(px + x) / 2} ${cy - 74}, ${x} ${cy - 30}" fill="none" stroke="var(--ml-orange)" stroke-width="2.2" marker-end="url(#mlArr_orange)" />
                <text x="${(px + x) / 2}" y="${cy - 60}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">${txt}</text>
              `;
            }
          });

          if (st.revealed < 8) {
            const nx = x0 + vis.length * gap;
            out += `
              <rect x="${nx - 24}" y="${cy - 26}" width="48" height="52" rx="10" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="5,4" />
              <text x="${nx}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="var(--ml-purple)">?</text>
            `;
            if (st.guessChecked) {
              const g = parseInt(st.guess, 10);
              const actual = seq[st.revealed];
              const ok = g === actual;
              out += `<text x="340" y="330" text-anchor="middle" font-size="14" font-weight="800" fill="${ok ? 'var(--ml-green)' : 'var(--ml-orange)'}">
                ${ok ? `Great! Next term under this rule is ${actual}.` : `Your guess: ${Number.isFinite(g) ? g : '?'}. Rule gives ${actual}.`}
              </text>`;
            }
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Start Value</span><span class="ml-ctrl-val">${st.start}</span></div>
              <input type="number" class="ml-input" min="0" max="200" value="${st.start}" onchange="MathLabCore.act('start', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Sequence Rule</span></div>
              <select class="ml-select" onchange="MathLabCore.act('rule', this.value)">
                <option value="add" ${st.rule === 'add' ? 'selected' : ''}>Add constant (+)</option>
                <option value="sub" ${st.rule === 'sub' ? 'selected' : ''}>Subtract constant (−)</option>
                <option value="double" ${st.rule === 'double' ? 'selected' : ''}>Double each step (×2)</option>
                <option value="grow" ${st.rule === 'grow' ? 'selected' : ''}>Increasing step (+1, +2, +3...)</option>
              </select>
              ${(st.rule === 'add' || st.rule === 'sub') ? `
                <div class="ml-ctrl-label" style="margin-top:4px;"><span>Step Size</span><span class="ml-ctrl-val">${st.param}</span></div>
                <input type="range" class="ml-slider" min="1" max="15" value="${st.param}" oninput="MathLabCore.act('param', this.value)">
              ` : ''}
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn" ${st.revealed <= 2 ? 'disabled' : ''} onclick="MathLabCore.act('less')">− Hide</button>
                <button class="ml-btn primary" ${st.revealed >= 8 ? 'disabled' : ''} onclick="MathLabCore.act('more')">+ Reveal Next</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Propose Term ${st.revealed + 1}</span></div>
              <input type="number" class="ml-input" value="${st.guess}" placeholder="Next term..." onchange="MathLabCore.act('guess', this.value)">
              <button class="ml-btn purple" ${st.revealed >= 8 ? 'disabled' : ''} onclick="MathLabCore.act('checkGuess')">Check Against Rule</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'start') {
            const r = H.parseIntSafe(val, 0, 200, st.start);
            st.start = r.val; st.guessChecked = false;
            if (!r.ok) return r.msg;
          }
          if (name === 'rule') { st.rule = val; st.guessChecked = false; }
          if (name === 'param') { st.param = Math.max(1, Math.min(15, Number(val))); st.guessChecked = false; }
          if (name === 'more') { st.revealed = Math.min(8, st.revealed + 1); st.guessChecked = false; }
          if (name === 'less') { st.revealed = Math.max(2, st.revealed - 1); st.guessChecked = false; }
          if (name === 'guess') { st.guess = val; st.guessChecked = false; }
          if (name === 'checkGuess') st.guessChecked = true;
        }
      },

      // 1.5 Visualising Number Patterns
      {
        id: '1.5',
        num: '1.5',
        shortTitle: 'Visual Arrays',
        title: '1.5 Visualising Number Patterns',
        explore: 'Arrange numbers into equal rows and columns to see repeated groups and rectangular array patterns.',
        keyTerms: 'Row, Column, Rectangular Array, Repeated Addition.',
        instruction: 'Adjust rows and columns, click any row to highlight a repeated group, and see the synchronized total.',
        initState() {
          return { rows: 3, cols: 5, activeRow: 0 };
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Rows: ${st.rows}` },
            { cls: 'orange', text: `Per Row (Cols): ${st.cols}` },
            { cls: 'purple', text: `Total: ${st.rows * st.cols}` }
          ];
        },
        getSteps(st) {
          const tot = st.rows * st.cols;
          const sumTxt = Array(st.rows).fill(st.cols).join(' + ');
          return [
            { title: '1. Count Equal Rows & Columns', formula: `Rows = ${st.rows}, Dots per Row = ${st.cols}`, sub: 'Every row contains the exact same number of dots in a rectangular array.', result: `${st.rows} × ${st.cols}` },
            { title: '2. Connect Repeated Addition to Multiplication', formula: `${sumTxt} = ${st.rows} × ${st.cols}`, sub: `Adding ${st.cols} repeatedly ${st.rows} times multiplies rows × columns.`, result: `${tot} dots` },
            { title: '3. Interpret Rectangular Grid', formula: `Area / Count = ${tot} units`, sub: `Total dots = ${tot}. Notice swapping rows and columns gives the exact same total!`, result: `${tot} Total` }
          ];
        },
        getObservation(st) {
          const sumExpr = Array(st.rows).fill(st.cols).join(' + ');
          return `${st.rows} equal rows with ${st.cols} objects in each row give ${sumExpr} = ${st.rows * st.cols}. Adding 1 row always adds ${st.cols} objects.`;
        },
        getFormula(st) {
          return `${st.rows} rows × ${st.cols} in each row = ${st.rows * st.cols}`;
        },
        renderSVG(st, core) {
          const cell = 36;
          const ox = 340 - ((st.cols - 1) * cell) / 2;
          const oy = 210 - ((st.rows - 1) * cell) / 2;
          let out = '';
          for (let r = 0; r < st.rows; r++) {
            const ry = oy + r * cell;
            const isSel = r === st.activeRow;
            out += `<rect x="${ox - 20}" y="${ry - 16}" width="${(st.cols - 1) * cell + 40}" height="32" rx="16"
              fill="${isSel ? 'var(--ml-orange-soft)' : 'var(--ml-blue-soft)'}" stroke="${isSel ? 'var(--ml-orange)' : 'var(--ml-blue)'}" stroke-width="${isSel ? 2 : 1}" />`;
            for (let c = 0; c < st.cols; c++) {
              const cx = ox + c * cell;
              out += `<circle cx="${cx}" cy="${ry}" r="10" fill="${isSel ? 'var(--ml-orange)' : 'var(--ml-blue)'}" />`;
            }
            if (core.showLabels) {
              out += `<text x="${ox + (st.cols - 1) * cell + 34}" y="${ry + 4}" font-size="12" font-weight="800" fill="${isSel ? 'var(--ml-orange)' : 'var(--ml-sub)'}">Row ${r + 1}: ${st.cols}</text>`;
            }
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Number of Rows</span><span class="ml-ctrl-val">${st.rows}</span></div>
              <input type="range" class="ml-slider" min="1" max="8" value="${st.rows}" oninput="MathLabCore.act('rows', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Items per Row (Columns)</span><span class="ml-ctrl-val">${st.cols}</span></div>
              <input type="range" class="ml-slider" min="1" max="10" value="${st.cols}" oninput="MathLabCore.act('cols', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Highlight Row Group</span></div>
              <div class="ml-btn-row">
                ${Array.from({ length: st.rows }, (_, i) => `<button class="ml-btn ${st.activeRow === i ? 'orange' : ''}" onclick="MathLabCore.act('hlRow',${i})">Row ${i + 1}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'rows') { st.rows = Math.max(1, Math.min(8, Number(val))); st.activeRow = Math.min(st.activeRow, st.rows - 1); }
          if (name === 'cols') st.cols = Math.max(1, Math.min(10, Number(val)));
          if (name === 'hlRow') st.activeRow = Number(val);
        }
      },

      // 1.6 Triangular Number Patterns
      {
        id: '1.6',
        num: '1.6',
        shortTitle: 'Triangular Numbers',
        title: '1.6 Triangular Number Patterns',
        explore: 'Arrange dots in triangles (1, 3, 6, 10, 15, 21...) by adding one longer bottom row at every step.',
        keyTerms: 'Triangular Numbers (1, 3, 6, 10, 15, ...), Consecutive Counting Sum.',
        instruction: 'Increase or decrease steps, inspect the orange bottom row added, and predict the next triangular total.',
        initState() {
          return { n: 4, pred: '', predChecked: false };
        },
        tri(k) { return (k * (k + 1)) / 2; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Triangle Step: ${st.n}` },
            { cls: 'orange', text: `Bottom Row: +${st.n} dots` },
            { cls: 'purple', text: `Total Dots: ${this.tri(st.n)}` }
          ];
        },
        getSteps(st) {
          const terms = Array.from({ length: st.n }, (_, i) => i + 1);
          const tot = this.tri(st.n);
          return [
            { title: '1. List Dots Added Per Row', formula: `Row 1..${st.n}: ${terms.join(' + ')}`, sub: `Each new layer adds 1 more dot than the layer above it.`, result: `Last row = ${st.n}` },
            { title: '2. Substitute Into Triangular Sum', formula: `T(${st.n}) = ${st.n} × (${st.n} + 1) ÷ 2 = ${st.n * (st.n + 1)} ÷ 2`, sub: `Pairing two identical triangles of n rows forms a ${st.n}×${st.n + 1} rectangle!`, result: `T(${st.n}) = ${tot}` }
          ];
        },
        getObservation(st) {
          const sumTxt = Array.from({ length: st.n }, (_, i) => i + 1).join(' + ');
          return `Triangle ${st.n} adds a bottom row of ${st.n} dots: ${sumTxt} = ${this.tri(st.n)}.`;
        },
        renderStage(st, core, H) {
          const gap = 30;
          const topY = 44;
          let dots = '';
          for (let r = 1; r <= st.n; r++) {
            const y = topY + (r - 1) * gap;
            const xStart = 340 - ((r - 1) * gap) / 2;
            const isLast = r === st.n;
            for (let c = 0; c < r; c++) {
              dots += `<circle cx="${xStart + c * gap}" cy="${y}" r="10.5" fill="${isLast ? 'var(--ml-orange-soft)' : 'var(--ml-blue-soft)'}" stroke="${isLast ? 'var(--ml-orange)' : 'var(--ml-blue)'}" stroke-width="2.4" />`;
            }
            if (core.showLabels) {
              dots += `<text x="${xStart + (r - 1) * gap + 28}" y="${y + 4}" font-size="11.5" font-weight="800" fill="${isLast ? 'var(--ml-orange)' : 'var(--ml-sub)'}">Row ${r}: ${r}</text>`;
            }
          }
          const nextTot = this.tri(st.n + 1);
          let predBanner = '';
          if (st.predChecked) {
            const pv = parseInt(st.pred, 10);
            predBanner = !Number.isFinite(pv)
              ? `<div class="ml-box ml-box-rose">Enter a valid whole number to check your prediction.</div>`
              : (pv === nextTot
                ? `<div class="ml-box ml-box-green">Spot on! Triangle ${st.n + 1} = ${this.tri(st.n)} + ${st.n + 1} = <strong>${nextTot}</strong>.</div>`
                : `<div class="ml-box ml-box-orange">Your prediction: ${pv}. Adding ${st.n + 1} dots gives ${this.tri(st.n)} + ${st.n + 1} = <strong>${nextTot}</strong>.</div>`);
          }
          const rows = Array.from({ length: st.n }, (_, i) => i + 1);
          return `
            <svg class="ml-svg-board" viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg">
              ${H.svgDefs(true)}
              ${dots}
            </svg>
            ${predBanner}
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Step</th><th>Dots in New Row</th><th>Sum Expression</th><th>Total</th></tr></thead>
                <tbody>
                  ${rows.map(k => `<tr><td class="num">${k}</td><td class="num">+${k}</td><td class="num">${Array.from({ length: k }, (_, i) => i + 1).join('+')}</td><td class="num">${this.tri(k)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Triangle Step (Rows)</span><span class="ml-ctrl-val">${st.n}</span></div>
              <input type="range" class="ml-slider" min="1" max="8" value="${st.n}" oninput="MathLabCore.act('n', this.value)">
              <div class="ml-btn-row">
                <button class="ml-btn" ${st.n <= 1 ? 'disabled' : ''} onclick="MathLabCore.act('n', ${st.n - 1})">− Remove Row</button>
                <button class="ml-btn primary" ${st.n >= 8 ? 'disabled' : ''} onclick="MathLabCore.act('n', ${st.n + 1})">+ Add Row</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Predict Next Total (Step ${st.n + 1})</span></div>
              <input type="number" class="ml-input" value="${st.pred}" placeholder="Next total..." onchange="MathLabCore.act('pred', this.value)">
              <button class="ml-btn purple" onclick="MathLabCore.act('checkPred')">Check Next Triangular Number</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'n') { st.n = Math.max(1, Math.min(8, Number(val))); st.predChecked = false; }
          if (name === 'pred') { st.pred = val; st.predChecked = false; }
          if (name === 'checkPred') st.predChecked = true;
        }
      },

      // 1.7 Square Number Patterns
      {
        id: '1.7',
        num: '1.7',
        shortTitle: 'Square Numbers',
        title: '1.7 Square Number Patterns',
        explore: 'Arrange unit squares into equal rows and columns (1, 4, 9, 16, 25...) and see the L-shaped odd-number border added each step.',
        keyTerms: 'Square Number (side × side), L-Border (2n − 1 new squares added).',
        instruction: 'Change side length n to watch how an (n−1)×(n−1) square grows by adding the next odd number along its outer L-border.',
        initState() {
          return { side: 4, showBorder: true, showOptionalFormula: true };
        },
        getReadout(st) {
          const tot = st.side * st.side;
          const added = 2 * st.side - 1;
          return [
            { cls: 'blue', text: `Side: ${st.side} × ${st.side}` },
            { cls: 'orange', text: `New Outer Border: +${added}` },
            { cls: 'purple', text: `Total Squares: ${tot}` }
          ];
        },
        getSteps(st) {
          const odds = Array.from({ length: st.side }, (_, i) => 2 * i + 1);
          const tot = st.side * st.side;
          return [
            { title: '1. Sum of Consecutive Odd Layers', formula: `${odds.join(' + ')}`, sub: `Each L-shaped border around an ${st.side - 1}×${st.side - 1} square adds 2(${st.side})−1 = ${2 * st.side - 1} tiles.`, result: `+${2 * st.side - 1} border` },
            { title: '2. Connect Odd Sums to Square Number', formula: `${st.side} × ${st.side} = ${st.side}² = ${tot}`, sub: `The sum of the first ${st.side} odd numbers always builds an exact ${st.side}×${st.side} square!`, result: `${tot} squares` }
          ];
        },
        getObservation(st) {
          const prev = (st.side - 1) * (st.side - 1);
          const added = 2 * st.side - 1;
          const oddSum = Array.from({ length: st.side }, (_, i) => 2 * i + 1).join(' + ');
          return st.side === 1
            ? 'A 1 × 1 square contains 1 unit square.'
            : `Moving from ${(st.side - 1)}² (${prev}) to ${st.side}² (${st.side * st.side}) adds ${added} outer squares in an L-border. Sum of consecutive odds: ${oddSum} = ${st.side * st.side}!`;
        },
        getFormula(st) {
          return st.showOptionalFormula ? `Optional Formula: ${st.side} × ${st.side} = ${st.side}² = ${st.side * st.side}` : '';
        },
        renderSVG(st, core) {
          const cell = 36;
          const ox = 340 - (st.side * cell) / 2;
          const oy = 210 - (st.side * cell) / 2;
          let out = '';
          for (let r = 0; r < st.side; r++) {
            for (let c = 0; c < st.side; c++) {
              const isBorder = st.showBorder && (r === st.side - 1 || c === st.side - 1);
              out += `<rect x="${ox + c * cell + 2}" y="${oy + r * cell + 2}" width="${cell - 4}" height="${cell - 4}" rx="5"
                fill="${isBorder ? 'var(--ml-orange-soft)' : 'var(--ml-blue-soft)'}" stroke="${isBorder ? 'var(--ml-orange)' : 'var(--ml-blue)'}" stroke-width="2" />`;
            }
          }
          if (core.showLabels) {
            out += `<text x="340" y="${oy - 14}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">${st.side} columns</text>
                    <text x="${ox - 16}" y="214" text-anchor="end" font-size="13" font-weight="800" fill="var(--ml-ink)">${st.side} rows</text>`;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Square Side Length</span><span class="ml-ctrl-val">${st.side}</span></div>
              <input type="range" class="ml-slider" min="1" max="8" value="${st.side}" oninput="MathLabCore.act('side', this.value)">
              <input type="number" class="ml-input" min="1" max="8" value="${st.side}" onchange="MathLabCore.act('side', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <label class="ml-toggle-line">
                <span>Highlight Added L-Border</span>
                <input type="checkbox" ${st.showBorder ? 'checked' : ''} onchange="MathLabCore.act('border', this.checked)">
              </label>
              <label class="ml-toggle-line">
                <span>Show Optional n² Formula</span>
                <input type="checkbox" ${st.showOptionalFormula ? 'checked' : ''} onchange="MathLabCore.act('optF', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'side') {
            const r = H.parseIntSafe(val, 1, 8, st.side);
            st.side = r.val;
            if (!r.ok) return r.msg;
          }
          if (name === 'border') st.showBorder = !!val;
          if (name === 'optF') st.showOptionalFormula = !!val;
        }
      },

      // 1.8 Patterns in Shapes and Arrangements
      {
        id: '1.8',
        num: '1.8',
        shortTitle: 'Shape Patterns',
        title: '1.8 Patterns in Shapes & Arrangements',
        explore: 'Observe turning (rotation), reflection, and repeating shape patterns, then modify one tile to see how the structure responds.',
        keyTerms: 'Rotation Pattern (90° turn each step), Mirror Alternation, Pattern Break.',
        instruction: 'Pick a rule type, click any tile button below to change or break that position, and inspect the pattern checker.',
        initState() {
          return { mode: 'rotate', tiles: [0, 90, 180, 270, 0, 90], selectedIdx: 0 };
        },
        expected(mode) {
          if (mode === 'rotate') return [0, 90, 180, 270, 0, 90];
          if (mode === 'mirror') return [0, 180, 0, 180, 0, 180];
          return [0, 0, 90, 0, 0, 90];
        },
        getReadout(st) {
          const exp = this.expected(st.mode);
          const matches = st.tiles.every((v, i) => v === exp[i]);
          return [
            { cls: 'blue', text: `Rule: ${st.mode === 'rotate' ? '+90° Rotation' : st.mode === 'mirror' ? 'Flip Alternation' : 'AAB Turn'}` },
            { cls: matches ? 'green' : 'rose', text: matches ? 'Pattern Intact' : 'Rule Broken at Edited Tile!' }
          ];
        },
        getObservation(st) {
          const exp = this.expected(st.mode);
          const diffs = st.tiles.map((v, i) => v !== exp[i] ? i + 1 : null).filter(Boolean);
          if (!diffs.length) return 'Every arrow/shape follows the rule consistently from tile 1 to tile 6.';
          return `You changed position(s) ${diffs.join(', ')}. Notice how altering even one tile breaks the visual rule — click Restore Rule or match its angle back!`;
        },
        renderSVG(st) {
          const exp = this.expected(st.mode);
          const cy = 205;
          let out = '';
          st.tiles.forEach((deg, i) => {
            const cx = 80 + i * 104;
            const broken = deg !== exp[i];
            const col = broken ? 'var(--ml-rose)' : (i === st.selectedIdx ? 'var(--ml-orange)' : 'var(--ml-blue)');
            out += `
              <g transform="translate(${cx},${cy}) rotate(${deg})">
                <rect x="-32" y="-32" width="64" height="64" rx="12" fill="var(--ml-surface)" stroke="${col}" stroke-width="${broken ? 2.8 : 2}" />
                <path d="M 0 -20 L 14 -2 L 6 -2 L 6 18 L -6 18 L -6 -2 L -14 -2 Z" fill="${col}" />
              </g>
              <text x="${cx}" y="${cy + 54}" text-anchor="middle" font-size="12" font-weight="800" fill="${col}">#${i + 1}: ${deg}°</text>
            `;
          });
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Shape Pattern Rule</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.mode === 'rotate' ? 'primary' : ''}" onclick="MathLabCore.act('mode','rotate')">+90° Turn</button>
                <button class="ml-btn ${st.mode === 'mirror' ? 'primary' : ''}" onclick="MathLabCore.act('mode','mirror')">Flip 180°</button>
                <button class="ml-btn ${st.mode === 'aab' ? 'primary' : ''}" onclick="MathLabCore.act('mode','aab')">AAB Turn</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Click Tile to Rotate (+90°)</span></div>
              <div class="ml-tile-row">
                ${st.tiles.map((d, i) => `<button class="ml-tile" onclick="MathLabCore.act('turnTile',${i})">#${i + 1}: ${d}°</button>`).join('')}
              </div>
              <button class="ml-btn green" onclick="MathLabCore.act('restore')">Restore Valid Pattern</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mode') { st.mode = val; st.tiles = this.expected(val).slice(); }
          if (name === 'turnTile') { st.selectedIdx = val; st.tiles[val] = (st.tiles[val] + 90) % 360; }
          if (name === 'restore') { st.tiles = this.expected(st.mode).slice(); }
        }
      },

      // 1.9 Find and Explain the Rule
      {
        id: '1.9',
        num: '1.9',
        shortTitle: 'Find & Explain Rule',
        title: '1.9 Find & Explain the Rule',
        explore: 'Inspect a visible sequence, test candidate rule descriptions, and see why short prefixes can fit more than one rule.',
        keyTerms: 'Pattern Verification, Generated Sequence, Multiple Valid Rules.',
        instruction: 'Pick a challenge, edit the starting number if desired, and click a candidate rule to generate and compare its terms.',
        initState() {
          return { puzzleId: 'double_or_inc', customStart: 1, chosenRule: 'mul2' };
        },
        puzzles: {
          double_or_inc: {
            name: 'Ambiguous Prefix: 1, 2, 4, ?',
            baseLen: 3,
            rules: [
              { id: 'mul2', label: 'Multiply previous term by 2 (×2)', gen: (s, i) => s * Math.pow(2, i), fits3: true },
              { id: 'incstep', label: 'Add +1, then +2, then +3...', gen: (s, i) => s + (i * (i + 1)) / 2, fits3: true },
              { id: 'add2', label: 'Add a constant +2 each time', gen: (s, i) => s + 2 * i, fits3: false }
            ]
          },
          squares: {
            name: '1, 4, 9, 16, ?',
            baseLen: 4,
            rules: [
              { id: 'sq', label: 'Square numbers: n × n (1, 4, 9, 16, 25...)', gen: (s, i) => (s + i) * (s + i), fits3: true },
              { id: 'odd3', label: 'Add +3 every step', gen: (s, i) => s + i * 3, fits3: false }
            ]
          }
        },
        getReadout(st) {
          const puz = this.puzzles[st.puzzleId];
          const rObj = puz.rules.find(r => r.id === st.chosenRule) || puz.rules[0];
          const seq = Array.from({ length: 6 }, (_, i) => rObj.gen(st.customStart, i));
          return [
            { cls: 'blue', text: `Rule Tested: ${rObj.label.split('(')[0].trim()}` },
            { cls: 'purple', text: `Next 2 Terms: ${seq[puz.baseLen]}, ${seq[puz.baseLen + 1]}` }
          ];
        },
        getObservation(st) {
          if (st.puzzleId === 'double_or_inc') {
            return 'Notice! Both "×2" (1, 2, 4, 8, 16) and "+1, +2, +3..." (1, 2, 4, 7, 11) match the first three numbers [1, 2, 4] when starting at 1! Never assume only one rule fits a very short list.';
          }
          return 'Testing a rule generates all future terms so you can verify whether it matches every given number.';
        },
        renderStage(st) {
          const puz = this.puzzles[st.puzzleId];
          const rObj = puz.rules.find(r => r.id === st.chosenRule) || puz.rules[0];
          const seq = Array.from({ length: 6 }, (_, i) => rObj.gen(st.customStart, i));
          return `
            <div class="ml-box ml-box-blue"><strong class="ml-box-lbl">Active Generated Sequence</strong>
              <div class="ml-tile-row" style="margin-top:8px;">
                ${seq.map((v, idx) => `<div class="ml-tile ${idx < puz.baseLen ? 'blue' : 'orange'}">${v}</div>`).join('')}
              </div>
            </div>
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Rule Candidate</th><th>First 5 Terms (Start=${st.customStart})</th><th>Fits All Given Terms?</th></tr></thead>
                <tbody>
                  ${puz.rules.map(r => {
                    const arr = Array.from({ length: 5 }, (_, i) => r.gen(st.customStart, i));
                    return `<tr>
                      <td>${r.label}</td>
                      <td class="num">${arr.join(', ')}</td>
                      <td class="num">${r.fits3 ? 'Yes (Valid Fit!)' : 'No (Diverges)'}</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          const puz = this.puzzles[st.puzzleId];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Select Example</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.puzzleId === 'double_or_inc' ? 'primary' : ''}" onclick="MathLabCore.act('puz','double_or_inc')">1, 2, 4, ?</button>
                <button class="ml-btn ${st.puzzleId === 'squares' ? 'primary' : ''}" onclick="MathLabCore.act('puz','squares')">1, 4, 9, 16</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Edit Starting Number</span><span class="ml-ctrl-val">${st.customStart}</span></div>
              <input type="number" class="ml-input" min="1" max="20" value="${st.customStart}" onchange="MathLabCore.act('start', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Test Rule Description</span></div>
              ${puz.rules.map(r => `<button class="ml-btn ${st.chosenRule === r.id ? 'purple' : ''}" style="text-align:left;" onclick="MathLabCore.act('rule','${r.id}')">${r.label}</button>`).join('')}
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'puz') {
            st.puzzleId = val;
            st.chosenRule = this.puzzles[val].rules[0].id;
            st.customStart = 1;
          }
          if (name === 'start') {
            const r = H.parseIntSafe(val, 1, 20, st.customStart);
            st.customStart = r.val;
            if (!r.ok) return r.msg;
          }
          if (name === 'rule') st.chosenRule = val;
        }
      }
    ]
  };

  MathLabCore.registerChapter(1, Chapter1);
  if (typeof module !== 'undefined' && module.exports) module.exports = Chapter1;
})(typeof window !== 'undefined' ? window : globalThis);
