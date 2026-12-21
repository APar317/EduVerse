/**
 * Chapter 3 — Number Play (NCERT Class 6 Ganita Prakash)
 * 12 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  const Chapter3 = {
    num: 3,
    title: 'Number Play',
    subtitle: 'Investigate digit patterns, supercells, palindromes, Kaprekar 6174, Collatz, clock/calendar patterns & estimation',
    icon: '🎲',
    modules: [
      // 3.1 Numbers Tell Us Things
      {
        id: '3.1',
        num: '3.1',
        shortTitle: 'Numbers Tell Us',
        title: '3.1 Numbers Tell Us Things',
        explore: 'Arrange editable number tiles in ascending or descending order, compare them with <, >, =, and see them on a number line.',
        keyTerms: 'Ascending Order, Descending Order, Minimum, Maximum, Equal Values (=), Repeated Values.',
        instruction: 'Edit values, add or remove tiles, move or sort them, and toggle the number line.',
        initState() {
          return { nums: [24, 12, 38, 12, 5], order: 'none', showLine: true, selectedIdx: 0 };
        },
        getReadout(st) {
          if (!st.nums.length) return [{ cls: 'rose', text: 'Empty list — add a tile' }];
          const min = Math.min(...st.nums);
          const max = Math.max(...st.nums);
          return [
            { cls: 'blue', text: `Smallest: ${min}` },
            { cls: 'orange', text: `Largest: ${max}` },
            { cls: 'purple', text: `Count: ${st.nums.length}` }
          ];
        },
        getObservation(st) {
          if (!st.nums.length) return 'Add at least one number tile to explore ordering and comparison.';
          const counts = {};
          st.nums.forEach(n => { counts[n] = (counts[n] || 0) + 1; });
          const reps = Object.keys(counts).filter(k => counts[k] > 1);
          const min = Math.min(...st.nums), max = Math.max(...st.nums);
          return `Smallest is ${min}, Largest is ${max}${reps.length ? `, Repeated value(s): ${reps.join(', ')}` : ', all values distinct'}. Rearranging tiles changes the sequence order, NOT the values or their minimum/maximum!`;
        },
        renderStage(st, core, H) {
          if (!st.nums.length) {
            return `<div class="ml-box ml-box-orange">No number tiles yet. Click "+ Add Tile" on the right.</div>`;
          }
          const min = Math.min(...st.nums), max = Math.max(...st.nums);
          const counts = {};
          st.nums.forEach(n => { counts[n] = (counts[n] || 0) + 1; });

          let chain = '';
          st.nums.forEach((v, i) => {
            const cls = v === max ? 'orange' : (v === min ? 'blue' : (counts[v] > 1 ? 'purple' : ''));
            chain += `<button class="ml-tile ${cls}" onclick="MathLabCore.act('sel',${i})">${v}</button>`;
            if (i < st.nums.length - 1) {
              const nx = st.nums[i + 1];
              const sym = v < nx ? '<' : (v > nx ? '>' : '=');
              chain += `<span style="font-family:var(--font-mono,monospace);font-weight:800;font-size:1.1rem;color:var(--ml-cyan);">${sym}</span>`;
            }
          });

          let lineSvg = '';
          if (st.showLine) {
            const lo = Math.min(0, Math.floor(min / 5) * 5);
            const hi = Math.max(lo + 10, Math.ceil((max + 5) / 5) * 5);
            const step = Math.max(1, Math.round((hi - lo) / 10));
            const markers = st.nums.map((v, idx) => ({
              value: v,
              label: String(v),
              color: v === max ? 'var(--ml-orange)' : (v === min ? 'var(--ml-blue)' : 'var(--ml-purple)'),
              dragId: `t_${idx}`
            }));
            lineSvg = `<svg class="ml-svg-board" viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg">
              ${H.svgDefs(true).replace(`height="${H.H}"`, 'height="180"')}
              ${H.svgNumberLine({ x1: 48, x2: 632, y: 110, min: lo, max: hi, step, markers })}
            </svg>`;
          }

          return `
            <div style="font-size:0.78rem;color:var(--ml-sub);">
              <strong style="color:var(--ml-blue);">Blue = Smallest</strong> •
              <strong style="color:var(--ml-orange);">Orange = Largest</strong> •
              <strong style="color:var(--ml-purple);">Purple = Repeated</strong>
            </div>
            <div class="ml-tile-row">${chain}</div>
            ${lineSvg}
          `;
        },
        renderControls(st) {
          const sel = st.nums[st.selectedIdx] != null ? st.nums[st.selectedIdx] : 0;
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Sort or Reorder</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn primary" onclick="MathLabCore.act('sortAsc')">Ascending ↑</button>
                <button class="ml-btn orange" onclick="MathLabCore.act('sortDesc')">Descending ↓</button>
              </div>
              <div class="ml-btn-row">
                <button class="ml-btn" ${st.selectedIdx <= 0 ? 'disabled' : ''} onclick="MathLabCore.act('moveLeft')">← Move Left</button>
                <button class="ml-btn" ${st.selectedIdx >= st.nums.length - 1 ? 'disabled' : ''} onclick="MathLabCore.act('moveRight')">Move Right →</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Edit Selected Tile (#${st.selectedIdx + 1})</span><span class="ml-ctrl-val">${sel}</span></div>
              <input type="number" class="ml-input" min="-50" max="200" value="${sel}" onchange="MathLabCore.act('editVal', this.value)">
              <div class="ml-btn-row">
                <button class="ml-btn" ${st.nums.length >= 8 ? 'disabled' : ''} onclick="MathLabCore.act('addTile')">+ Add Tile</button>
                <button class="ml-btn" ${st.nums.length <= 1 ? 'disabled' : ''} onclick="MathLabCore.act('remTile')">− Remove</button>
              </div>
              <label class="ml-toggle-line">
                <span>Show Number Line</span>
                <input type="checkbox" ${st.showLine ? 'checked' : ''} onchange="MathLabCore.act('toggleLine', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'sel') st.selectedIdx = val;
          if (name === 'sortAsc') { st.nums.sort((a, b) => a - b); st.selectedIdx = 0; }
          if (name === 'sortDesc') { st.nums.sort((a, b) => b - a); st.selectedIdx = 0; }
          if (name === 'moveLeft' && st.selectedIdx > 0) {
            const i = st.selectedIdx;
            [st.nums[i - 1], st.nums[i]] = [st.nums[i], st.nums[i - 1]];
            st.selectedIdx = i - 1;
          }
          if (name === 'moveRight' && st.selectedIdx < st.nums.length - 1) {
            const i = st.selectedIdx;
            [st.nums[i + 1], st.nums[i]] = [st.nums[i], st.nums[i + 1]];
            st.selectedIdx = i + 1;
          }
          if (name === 'editVal') {
            const r = H.parseIntSafe(val, -50, 200, st.nums[st.selectedIdx] || 0);
            st.nums[st.selectedIdx] = r.val;
            if (!r.ok) return r.msg;
          }
          if (name === 'addTile' && st.nums.length < 8) { st.nums.push(15); st.selectedIdx = st.nums.length - 1; }
          if (name === 'remTile' && st.nums.length > 1) {
            st.nums.splice(st.selectedIdx, 1);
            st.selectedIdx = Math.max(0, Math.min(st.selectedIdx, st.nums.length - 1));
          }
          if (name === 'toggleLine') st.showLine = !!val;
        }
      },

      // 3.2 Supercells
      {
        id: '3.2',
        num: '3.2',
        shortTitle: 'Supercells',
        title: '3.2 Supercells',
        explore: 'In Ganita Prakash, a cell is a Supercell ONLY if its number is strictly greater (>) than all of its orthogonal (up, down, left, right) neighbours.',
        keyTerms: 'Supercell, Orthogonal Neighbours (no diagonals!), Strictly Greater (>), Edge/Corner/Tie Cases.',
        instruction: 'Adjust rows/columns, click any cell to inspect its orthogonal neighbours, and edit numbers to create or break Supercells.',
        initState() {
          return {
            rows: 3,
            cols: 4,
            grid: [
              [12, 45, 30, 18],
              [27, 40, 62, 55],
              [33, 21, 50, 62]
            ],
            selR: 1,
            selC: 2
          };
        },
        getNeighbours(st, r, c) {
          const dirs = [[-1, 0, 'Up'], [1, 0, 'Down'], [0, -1, 'Left'], [0, 1, 'Right']];
          const res = [];
          dirs.forEach(([dr, dc, dir]) => {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < st.rows && nc >= 0 && nc < st.cols) {
              res.push({ r: nr, c: nc, dir, val: st.grid[nr][nc] });
            }
          });
          return res;
        },
        isSupercell(st, r, c) {
          const v = st.grid[r][c];
          const nbrs = this.getNeighbours(st, r, c);
          return nbrs.every(n => v > n.val);
        },
        getReadout(st) {
          let totalSuper = 0;
          for (let r = 0; r < st.rows; r++) {
            for (let c = 0; c < st.cols; c++) {
              if (this.isSupercell(st, r, c)) totalSuper++;
            }
          }
          const selVal = st.grid[st.selR][st.selC];
          const selIs = this.isSupercell(st, st.selR, st.selC);
          return [
            { cls: 'blue', text: `Grid: ${st.rows}×${st.cols}` },
            { cls: 'orange', text: `Total Supercells: ${totalSuper}` },
            { cls: selIs ? 'green' : 'rose', text: `Selected (${selVal}): ${selIs ? 'SUPERCELL ★' : 'Not Supercell'}` }
          ];
        },
        getObservation(st) {
          const v = st.grid[st.selR][st.selC];
          const nbrs = this.getNeighbours(st, st.selR, st.selC);
          if (!nbrs.length) {
            return `In a 1×1 grid, cell (${v}) has 0 neighbours, so no neighbour is larger or equal — it qualifies cleanly as a Supercell!`;
          }
          const blockers = nbrs.filter(n => n.val >= v);
          if (!blockers.length) {
            return `Cell (${v}) is strictly larger than all ${nbrs.length} orthogonal neighbour(s) [${nbrs.map(n => `${n.dir}: ${n.val}`).join(', ')}]. So it is a Supercell!`;
          }
          return `Cell (${v}) is NOT a Supercell because ${blockers.map(b => `${b.dir} (${b.val})`).join(' and ')} ${blockers.length === 1 ? 'is' : 'are'} greater than or equal to ${v}. Note: equal ties NEVER qualify!`;
        },
        renderStage(st) {
          const nbrs = this.getNeighbours(st, st.selR, st.selC);
          const nbrSet = new Set(nbrs.map(n => `${n.r},${n.c}`));
          let gridHtml = `<div style="display:grid;grid-template-columns:repeat(${st.cols}, minmax(56px, 84px));gap:8px;justify-content:center;padding:8px 0;">`;
          for (let r = 0; r < st.rows; r++) {
            for (let c = 0; c < st.cols; c++) {
              const v = st.grid[r][c];
              const isSel = r === st.selR && c === st.selC;
              const isNbr = nbrSet.has(`${r},${c}`);
              const isSup = this.isSupercell(st, r, c);
              const border = isSel ? '2.5px solid var(--ml-cyan)' : (isNbr ? '2px dashed var(--ml-orange)' : (isSup ? '2px solid var(--ml-green)' : '1px solid var(--ml-border)'));
              const bg = isSup ? 'var(--ml-green-soft)' : (isNbr ? 'var(--ml-orange-soft)' : 'var(--ml-surface)');
              gridHtml += `
                <button onclick="MathLabCore.act('sel',{r:${r},c:${c}})"
                  style="height:58px;border-radius:10px;border:${border};background:${bg};color:var(--ml-ink);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:var(--font-mono,monospace);">
                  <span style="font-size:1.05rem;font-weight:800;">${v}</span>
                  <span style="font-size:0.65rem;font-weight:800;color:${isSup ? 'var(--ml-green)' : (isNbr ? 'var(--ml-orange)' : 'var(--ml-muted)')};">${isSup ? '★ SUPER' : (isNbr ? 'NEIGHBOUR' : `(${r + 1},${c + 1})`)}</span>
                </button>
              `;
            }
          }
          gridHtml += '</div>';
          return `
            <div style="font-size:0.78rem;color:var(--ml-sub);text-align:center;">
              <strong style="color:var(--ml-cyan);">Cyan Border = Selected Cell</strong> •
              <strong style="color:var(--ml-orange);">Dashed Orange = Orthogonal Neighbours</strong> •
              <strong style="color:var(--ml-green);">Green Fill = Supercell</strong>
            </div>
            ${gridHtml}
          `;
        },
        renderControls(st) {
          const val = st.grid[st.selR][st.selC];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Edit Selected Cell Value</span><span class="ml-ctrl-val">${val}</span></div>
              <input type="number" class="ml-input" min="-99" max="999" value="${val}" onchange="MathLabCore.act('setVal', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Grid Rows (1–5)</span><span class="ml-ctrl-val">${st.rows}</span></div>
              <input type="range" class="ml-slider" min="1" max="5" value="${st.rows}" oninput="MathLabCore.act('rows', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Grid Columns (1–5)</span><span class="ml-ctrl-val">${st.cols}</span></div>
              <input type="range" class="ml-slider" min="1" max="5" value="${st.cols}" oninput="MathLabCore.act('cols', this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('presetRow')">Load 1D Row (1×5)</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'sel') { st.selR = val.r; st.selC = val.c; }
          if (name === 'setVal') {
            const r = H.parseIntSafe(val, -99, 999, st.grid[st.selR][st.selC]);
            st.grid[st.selR][st.selC] = r.val;
            if (!r.ok) return r.msg;
          }
          if (name === 'rows' || name === 'cols') {
            if (name === 'rows') st.rows = Math.max(1, Math.min(5, Number(val)));
            if (name === 'cols') st.cols = Math.max(1, Math.min(5, Number(val)));
            while (st.grid.length < st.rows) st.grid.push([10, 20, 30, 40, 50]);
            st.grid.forEach(row => { while (row.length < st.cols) row.push(25); });
            st.selR = Math.min(st.selR, st.rows - 1);
            st.selC = Math.min(st.selC, st.cols - 1);
          }
          if (name === 'presetRow') {
            st.rows = 1; st.cols = 5;
            st.grid = [[18, 42, 31, 42, 19]];
            st.selR = 0; st.selC = 1;
          }
        }
      },

      // 3.3 Patterns on the Number Line
      {
        id: '3.3',
        num: '3.3',
        shortTitle: 'Number Line',
        title: '3.3 Patterns on the Number Line',
        explore: 'Zoom, pan, place markers, measure distances between positions, and trace equal interval jumps on a scalable number line.',
        keyTerms: 'Signed Position, Distance (always non-negative), Equal Jumps, Range & Step.',
        instruction: 'Drag Marker A or B along the number line, adjust step size/zoom/pan, or toggle equal jump arcs.',
        initState() {
          return { min: 0, max: 20, step: 2, a: 4, b: 14, showJumps: true, jumpStep: 2, allowNeg: false };
        },
        getReadout(st) {
          const dist = Math.abs(st.b - st.a);
          return [
            { cls: 'blue', text: `Pos A: ${st.a}` },
            { cls: 'orange', text: `Pos B: ${st.b}` },
            { cls: 'purple', text: `Distance |B − A|: ${dist}` }
          ];
        },
        getObservation(st) {
          const dist = Math.abs(st.b - st.a);
          const jumps = Math.floor(dist / Math.max(1, st.jumpStep));
          const rem = dist % Math.max(1, st.jumpStep);
          return `Position A = ${st.a} and Position B = ${st.b}. Notice distance is ALWAYS ${dist} (>= 0), even if A > B. Equal jumps of ${st.jumpStep} take ${jumps} full jump(s)${rem ? ` plus ${rem}` : ''}.`;
        },
        renderSVG(st, core, H) {
          const jumps = [];
          if (st.showJumps && st.a !== st.b) {
            const dir = st.b > st.a ? 1 : -1;
            const step = Math.max(1, st.jumpStep) * dir;
            let cur = st.a;
            let guard = 0;
            while ((dir > 0 ? cur + step <= st.b : cur + step >= st.b) && guard < 16) {
              const nxt = cur + step;
              jumps.push({ from: cur, to: nxt, color: 'var(--ml-purple)', arr: 'purple', label: dir > 0 ? `+${Math.abs(step)}` : `−${Math.abs(step)}` });
              cur = nxt;
              guard++;
            }
          }
          return H.svgNumberLine({
            x1: 44, x2: 636, y: 240,
            min: st.min, max: st.max, step: st.step,
            markers: [
              { value: st.a, label: `A (${st.a})`, color: 'var(--ml-blue)', dragId: 'nl_a' },
              { value: st.b, label: `B (${st.b})`, color: 'var(--ml-orange)', dragId: 'nl_b' }
            ],
            jumps
          });
        },
        onDrag(st, dragId, pos, core, H) {
          const ratio = H.clamp((pos.x - 44) / (636 - 44), 0, 1);
          const raw = Math.round(st.min + ratio * (st.max - st.min));
          if (dragId === 'nl_a') st.a = H.clamp(raw, st.min, st.max);
          if (dragId === 'nl_b') st.b = H.clamp(raw, st.min, st.max);
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Marker A</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input type="range" class="ml-slider" min="${st.min}" max="${st.max}" value="${st.a}" oninput="MathLabCore.act('a', this.value)">
              <div class="ml-ctrl-label"><span>Marker B</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input type="range" class="ml-slider" min="${st.min}" max="${st.max}" value="${st.b}" oninput="MathLabCore.act('b', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Scale Step</span><span class="ml-ctrl-val">${st.step}</span></div>
              <input type="range" class="ml-slider" min="1" max="5" value="${st.step}" oninput="MathLabCore.act('step', this.value)">
              <div class="ml-ctrl-label"><span>Zoom &amp; Pan Window</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn" onclick="MathLabCore.act('pan', -4)">← Pan</button>
                <button class="ml-btn" onclick="MathLabCore.act('zoom', -4)">+ Zoom In</button>
                <button class="ml-btn" onclick="MathLabCore.act('zoom', 4)">− Zoom Out</button>
                <button class="ml-btn" onclick="MathLabCore.act('pan', 4)">Pan →</button>
              </div>
              <label class="ml-toggle-line">
                <span>Show Equal Jumps (Step ${st.jumpStep})</span>
                <input type="checkbox" ${st.showJumps ? 'checked' : ''} onchange="MathLabCore.act('jumps', this.checked)">
              </label>
              <label class="ml-toggle-line">
                <span>Allow Negatives (Extension)</span>
                <input type="checkbox" ${st.allowNeg ? 'checked' : ''} onchange="MathLabCore.act('neg', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'a') st.a = H.clamp(Number(val), st.min, st.max);
          if (name === 'b') st.b = H.clamp(Number(val), st.min, st.max);
          if (name === 'step') { st.step = Number(val); st.jumpStep = st.step; }
          if (name === 'jumps') st.showJumps = !!val;
          if (name === 'neg') {
            st.allowNeg = !!val;
            if (st.allowNeg && st.min >= 0) { st.min = -10; st.max = 10; }
            else if (!st.allowNeg && st.min < 0) { st.min = 0; st.max = 20; }
            st.a = H.clamp(st.a, st.min, st.max);
            st.b = H.clamp(st.b, st.min, st.max);
          }
          if (name === 'pan') {
            const newMin = st.allowNeg ? st.min + val : Math.max(0, st.min + val);
            const span = st.max - st.min;
            st.min = newMin; st.max = newMin + span;
            st.a = H.clamp(st.a, st.min, st.max);
            st.b = H.clamp(st.b, st.min, st.max);
          }
          if (name === 'zoom') {
            const newMax = Math.max(st.min + 8, Math.min(st.min + 60, st.max + val));
            st.max = newMax;
            st.a = H.clamp(st.a, st.min, st.max);
            st.b = H.clamp(st.b, st.min, st.max);
          }
        }
      },

      // 3.4 Playing with Digits
      {
        id: '3.4',
        num: '3.4',
        shortTitle: 'Playing with Digits',
        title: '3.4 Playing with Digits',
        explore: 'Form multi-digit numbers from 0–9 digit tiles, inspect place values, digit sums, digit frequencies, and see how leading zeros behave.',
        keyTerms: 'Digit String vs Number, Place Value, Digit Sum, Leading Zero.',
        instruction: 'Click digits 0–9 to build your string, compare equal digit-sum examples, and test leading zeros.',
        initState() {
          return { digits: [0, 3, 4, 2] };
        },
        getReadout(st) {
          const str = st.digits.join('') || '0';
          const numVal = parseInt(str, 10) || 0;
          const sum = st.digits.reduce((a, b) => a + b, 0);
          return [
            { cls: 'blue', text: `Digit String: "${str}"` },
            { cls: 'orange', text: `Numeric Value: ${numVal}` },
            { cls: 'purple', text: `Digit Sum: ${sum}` }
          ];
        },
        getSteps(st) {
          const str = st.digits.join('') || '0';
          const sum = st.digits.reduce((a, b) => a + b, 0);
          const len = st.digits.length;
          return [
            { title: '1. Read Individual Digits', formula: `Digits: [${st.digits.join(', ')}]`, sub: `A number uses digits arranged by place value (${len} slot${len === 1 ? '' : 's'}).`, result: `Value = ${parseInt(str, 10) || 0}` },
            { title: '2. Sum Digits Regardless of Order', formula: `${st.digits.join(' + ')} = ${sum}`, sub: `Rearranging digits changes place values drastically while keeping the Digit Sum ${sum} fixed!`, result: `Digit Sum = ${sum}` }
          ];
        },
        getObservation(st) {
          const str = st.digits.join('') || '0';
          const numVal = parseInt(str, 10) || 0;
          const hasLead = str.length > 1 && str[0] === '0';
          return `${hasLead ? `Notice! Leading zero in "${str}" disappears when read as a number (${numVal}), because 0 in the highest place contributes 0.` : `Every digit in ${numVal} carries a place value (Ones, Tens, Hundreds...) based on its position. Different numbers like 25, 16, and 70 can share the same digit sum!`}`;
        },
        renderStage(st) {
          const str = st.digits.join('') || '0';
          const numVal = parseInt(str, 10) || 0;
          const places = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten-Thousands', 'Lakhs'];
          const len = st.digits.length;
          const pvRows = st.digits.map((d, i) => {
            const pwr = len - 1 - i;
            const mult = Math.pow(10, pwr);
            return `<tr><td class="num">${d}</td><td>${places[pwr] || `10^${pwr}`}</td><td class="num">${d} × ${mult} = ${d * mult}</td></tr>`;
          });
          const freq = Array.from({ length: 10 }, (_, d) => ({ d, c: st.digits.filter(x => x === d).length })).filter(x => x.c > 0);
          const sum = st.digits.reduce((a, b) => a + b, 0);
          const sameSumEx = sum > 0 && sum <= 18 ? [sum, (Math.floor(sum / 2) * 10 + (sum - Math.floor(sum / 2))), Number(String(Math.min(9, sum)) + String(Math.max(0, sum - 9)))].filter((v, i, a) => v > 0 && a.indexOf(v) === i) : [];

          return `
            <div class="ml-tile-row">
              ${st.digits.map((d, i) => `<button class="ml-tile ${i === 0 && d === 0 && len > 1 ? 'orange' : 'blue'}" onclick="MathLabCore.act('delAt',${i})" title="Click to remove">${d}</button>`).join('')}
            </div>
            <div style="font-size:0.78rem;color:var(--ml-sub);">
              Digit Frequency: ${freq.map(f => `<strong>${f.d}</strong>(${f.c}×)`).join(' • ') || 'none'}
              ${sameSumEx.length ? ` &nbsp;|&nbsp; Other numbers with digit sum ${sum}: <strong>${sameSumEx.join(', ')}</strong>` : ''}
            </div>
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Digit</th><th>Place</th><th>Place Value Contribution</th></tr></thead>
                <tbody>${pvRows.join('')}</tbody>
              </table>
            </div>
            <div style="font-family:var(--font-mono,monospace);font-weight:700;color:var(--ml-purple);">Numeric Value = ${numVal}</div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Append Digit Tile (Max 6)</span></div>
              <div class="ml-tile-row">
                ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button class="ml-btn" style="min-width:34px;" ${st.digits.length >= 6 ? 'disabled' : ''} onclick="MathLabCore.act('pushD',${d})">${d}</button>`).join('')}
              </div>
              <div class="ml-btn-row" style="margin-top:6px;">
                <button class="ml-btn" ${st.digits.length <= 1 ? 'disabled' : ''} onclick="MathLabCore.act('popD')">← Backspace</button>
                <button class="ml-btn purple" onclick="MathLabCore.act('swapLead')">Try Leading 0</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pushD' && st.digits.length < 6) st.digits.push(Number(val));
          if (name === 'popD' && st.digits.length > 1) st.digits.pop();
          if (name === 'delAt' && st.digits.length > 1) st.digits.splice(val, 1);
          if (name === 'swapLead') st.digits = [0, 0, 5, 2];
        }
      },

      // 3.5 Palindromic Patterns
      {
        id: '3.5',
        num: '3.5',
        shortTitle: 'Palindromes',
        title: '3.5 Palindromic Patterns',
        explore: 'Reverse digits, check if a number reads the same forwards & backwards, and test the Reverse-and-Add routine safely.',
        keyTerms: 'Palindrome (121, 343, 4884), Reversed Digits, Reverse-and-Add Step.',
        instruction: 'Enter any positive number (including 196 or leading zeros), step through Reverse & Add, and inspect when it stops.',
        initState() {
          return { inputStr: '68', steps: null };
        },
        isPal(s) {
          const clean = String(s);
          return clean === clean.split('').reverse().join('');
        },
        computeSteps(startStr) {
          let cur = String(parseInt(startStr, 10) || 0);
          const rows = [];
          for (let i = 0; i < 15; i++) {
            const rev = cur.split('').reverse().join('');
            const pal = this.isPal(cur);
            if (pal) {
              rows.push({ cur, rev, sum: cur, pal: true });
              break;
            }
            const next = String(Number(cur) + Number(rev));
            rows.push({ cur, rev, sum: next, pal: false });
            cur = next;
          }
          return rows;
        },
        getReadout(st) {
          const clean = String(parseInt(st.inputStr, 10) || 0);
          const rev = clean.split('').reverse().join('');
          const isP = this.isPal(clean);
          return [
            { cls: 'blue', text: `Number: ${clean}` },
            { cls: 'orange', text: `Reversed: ${rev}` },
            { cls: isP ? 'green' : 'purple', text: isP ? 'Already a Palindrome!' : 'Not a Palindrome yet' }
          ];
        },
        getObservation(st) {
          const rows = st.steps || this.computeSteps(st.inputStr);
          const last = rows[rows.length - 1];
          if (last && last.pal) {
            return `Reads identical forwards & backwards at ${last.sum}! Notice 2-digit numbers reach palindromes quickly; however, mathematicians do NOT know whether EVERY number (for example 196) ever reaches a palindrome.`;
          }
          return `Stopped cleanly at the safe 15-step limit! Even today, 196 has been checked millions of times without reaching a palindrome.`;
        },
        renderStage(st) {
          const rows = st.steps || this.computeSteps(st.inputStr);
          const raw = st.inputStr.trim();
          const hasLead = raw.length > 1 && raw[0] === '0';
          return `
            ${hasLead ? `<div class="ml-box ml-box-orange">Leading zeros in "${raw}" are dropped numerically so the reverse calculation runs on ${parseInt(raw, 10) || 0}.</div>` : ''}
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Step</th><th>Number</th><th>Reversed</th><th>Result (Num + Rev)</th><th>Status</th></tr></thead>
                <tbody>
                  ${rows.map((r, i) => `
                    <tr>
                      <td class="num">${i + 1}</td>
                      <td class="num">${r.cur}</td>
                      <td class="num">${r.rev}</td>
                      <td class="num">${r.pal ? r.cur : `${r.cur} + ${r.rev} = ${r.sum}`}</td>
                      <td>${r.pal ? '<strong style="color:var(--ml-green);">Palindrome ✓</strong>' : 'Continue →'}</td>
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
              <div class="ml-ctrl-label"><span>Enter Positive Number</span></div>
              <input type="text" class="ml-input" value="${st.inputStr}" onchange="MathLabCore.act('setNum', this.value)">
              <div class="ml-btn-row">
                ${['48', '68', '89', '196', '121'].map(n => `<button class="ml-btn" onclick="MathLabCore.act('setNum','${n}')">${n}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'setNum') {
            const s = String(val).trim();
            if (!/^\d{1,6}$/.test(s)) return 'Enter 1 to 6 digits (0–9 only).';
            st.inputStr = s;
            st.steps = this.computeSteps(s);
          }
        }
      },

      // 3.6 Kaprekar's Constant (6174) — Explore Further
      {
        id: '3.6',
        num: '3.6',
        shortTitle: "Kaprekar 6174",
        title: "3.6 Kaprekar's Constant (6174)",
        isExtension: true,
        explore: 'Discover how arranging any 4-digit number (with at least 2 distinct digits) into descending minus ascending order converges to 6174!',
        keyTerms: '6174, 4-Digit Padding (e.g. 0999), Identical-Digit Exception (1111 → 0000).',
        instruction: 'Enter a 4-digit number, step or auto-run the routine, and watch why identical-digit numbers stop at 0000.',
        initState() {
          return { input: '3524', rows: [], cur: '3524', running: false };
        },
        pad4(n) { return String(Math.max(0, Math.min(9999, Math.trunc(n)))).padStart(4, '0'); },
        stepKap(s4) {
          const arr = s4.split('');
          const desc = arr.slice().sort((a, b) => b.localeCompare(a)).join('');
          const asc = arr.slice().sort((a, b) => a.localeCompare(b)).join('');
          const diff = Number(desc) - Number(asc);
          return { cur: s4, desc, asc, next: this.pad4(diff) };
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Start: ${st.input}` },
            { cls: 'orange', text: `Steps Taken: ${st.rows.length}` },
            { cls: st.cur === '6174' ? 'green' : 'purple', text: `Current: ${st.cur}` }
          ];
        },
        getSteps(st) {
          const digs = String(st.cur).padStart(4, '0').split('');
          const asc = digs.slice().sort().join('');
          const desc = digs.slice().sort((a, b) => b - a).join('');
          const diff = String(parseInt(desc, 10) - parseInt(asc, 10)).padStart(4, '0');
          return [
            { title: '1. Sort 4 Digits Descending & Ascending', formula: `Max = ${desc}, Min = ${asc}`, sub: `Arrange the 4 digits of ${st.cur} from largest to smallest and smallest to largest.`, result: `${desc} & ${asc}` },
            { title: '2. Subtract Min from Max', formula: `${desc} − ${asc} = ${diff}`, sub: st.cur === '6174' ? '6174 loops to itself forever (7641 − 1467 = 6174)!' : 'Next iteration repeats using the digits of this difference.', result: `Next = ${diff}` }
          ];
        },
        getObservation(st) {
          const allSame = st.input.length === 4 && new Set(st.input.split('')).size === 1;
          if (allSame) return `${st.input} has 4 identical digits! ${st.input} − ${st.input} = 0000 immediately. At least 2 distinct digits are required to reach 6174.`;
          if (st.cur === '6174') return `Reached Kaprekar's Constant 6174 in ${st.rows.length} step(s)! Doing one more step gives 7641 − 1467 = 6174 forever.`;
          return 'Arrange the 4 padded digits descending (largest) minus ascending (smallest). Click Next Step or Run!';
        },
        renderStage(st) {
          const allSame = new Set(st.input.split('')).size === 1;
          return `
            ${allSame ? `<div class="ml-box ml-box-rose">All digits in ${st.input} are identical, so Descending − Ascending = 0000 (exception to 6174).</div>` : ''}
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Step</th><th>Largest (Desc)</th><th>Smallest (Asc)</th><th>Difference (Padded 4 Digits)</th></tr></thead>
                <tbody>
                  ${st.rows.length ? st.rows.map((r, i) => `
                    <tr><td class="num">${i + 1}</td><td class="num">${r.desc}</td><td class="num">${r.asc}</td><td class="num">${r.desc} − ${r.asc} = <strong>${r.next}</strong></td></tr>
                  `).join('') : `<tr><td colspan="4" style="color:var(--ml-sub);">Click "Next Step" or "Auto Run" to begin from ${st.cur}.</td></tr>`}
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>4-Digit Number</span></div>
              <input type="text" class="ml-input" value="${st.input}" onchange="MathLabCore.act('setIn', this.value)">
              <div class="ml-btn-row">
                ${['3524', '1000', '9812', '4444'].map(x => `<button class="ml-btn" onclick="MathLabCore.act('setIn','${x}')">${x}</button>`).join('')}
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn primary" ${st.cur === '6174' || st.cur === '0000' || st.rows.length >= 10 ? 'disabled' : ''} onclick="MathLabCore.act('step')">Next Step</button>
                <button class="ml-btn purple" onclick="MathLabCore.act('run')">${st.running ? '⏸ Pause' : '▶ Auto Run'}</button>
              </div>
            </div>
          `;
        },
        action(st, name, val, core) {
          if (name === 'setIn') {
            core.cancelTimers();
            st.running = false;
            const s = String(val).trim();
            if (!/^\d{4}$/.test(s)) return 'Enter an exact 4-digit number (0000–9999).';
            st.input = s; st.cur = s; st.rows = [];
          }
          if (name === 'step') {
            if (st.cur === '6174' || st.cur === '0000' || st.rows.length >= 10) return;
            const row = this.stepKap(st.cur);
            st.rows.push(row);
            st.cur = row.next;
          }
          if (name === 'run') {
            if (st.running) { core.cancelTimers(); st.running = false; return; }
            st.running = true;
            core.runInterval(550, () => {
              if (st.cur === '6174' || st.cur === '0000' || st.rows.length >= 10) {
                st.running = false;
                return false;
              }
              const row = this.stepKap(st.cur);
              st.rows.push(row);
              st.cur = row.next;
              return !(st.cur === '6174' || st.cur === '0000');
            });
          }
        }
      },

      // 3.7 Clock and Calendar Numbers
      {
        id: '3.7',
        num: '3.7',
        shortTitle: 'Clock & Calendar',
        title: '3.7 Clock & Calendar Numbers',
        explore: 'Drag analogue clock hands synced with digital time to spot digit patterns (like 12:21 or 3:33), and check calendar dates under an explicit date format.',
        keyTerms: 'Analogue vs Digital Sync, Time Pattern, Explicit Date Format (DD-MM-YYYY vs DD-MM-YY).',
        instruction: 'Drag clock hands directly or switch to Calendar tab, pick a date & format, and test for repeating/palindromic digits.',
        initState() {
          return { mode: 'clock', hour: 12, minute: 21, day: 11, month: 2, year: 2011, fmt: 'DD-MM-YYYY' };
        },
        formatDate(st) {
          const dd = String(st.day).padStart(2, '0');
          const mm = String(st.month).padStart(2, '0');
          const yy = st.fmt === 'DD-MM-YYYY' ? String(st.year) : String(st.year).slice(-2);
          return `${dd}-${mm}-${yy}`;
        },
        getReadout(st) {
          if (st.mode === 'clock') {
            const hh = String(st.hour), mm = String(st.minute).padStart(2, '0');
            const digits = `${hh}${mm}`;
            const isPal = digits === digits.split('').reverse().join('');
            return [
              { cls: 'blue', text: `Time: ${hh}:${mm}` },
              { cls: isPal ? 'green' : 'purple', text: isPal ? 'Palindromic Time!' : `Digits: ${digits}` }
            ];
          }
          const str = this.formatDate(st);
          const d = str.replace(/-/g, '');
          const isPal = d === d.split('').reverse().join('');
          return [
            { cls: 'blue', text: `Format: ${st.fmt}` },
            { cls: 'orange', text: `Date: ${str}` },
            { cls: isPal ? 'green' : 'purple', text: isPal ? 'Palindrome in This Format!' : 'Not Palindrome in Format' }
          ];
        },
        getObservation(st) {
          if (st.mode === 'clock') {
            return `As you drag the minute or hour hand, digital time stays synced. Try 12:21, 10:01, or 4:44 to see digit palindromes and repeats on clocks!`;
          }
          const str = this.formatDate(st);
          return `Explicitly stating the date format (${st.fmt}) is essential! "${str}" may be palindromic in ${st.fmt} even if it is NOT palindromic in another format like MM-DD-YYYY.`;
        },
        renderStage(st, core, H) {
          if (st.mode === 'clock') {
            const cx = 340, cy = 200;
            const mMath = H.normDeg(90 - st.minute * 6);
            const hMath = H.normDeg(90 - ((st.hour % 12) + st.minute / 60) * 30);
            const hTip = H.pointAt({ x: cx, y: cy }, hMath, 80);
            const mTip = H.pointAt({ x: cx, y: cy }, mMath, 118);
            let nums = '';
            for (let i = 1; i <= 12; i++) {
              const p = H.pointAt({ x: cx, y: cy }, 90 - i * 30, 134);
              nums += `<text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">${i}</text>`;
            }
            return `<svg id="mlBoardSVG" class="ml-svg-board" viewBox="0 0 680 390" xmlns="http://www.w3.org/2000/svg">
              ${H.svgDefs(true)}
              <circle cx="${cx}" cy="${cy}" r="158" fill="var(--ml-card)" stroke="var(--ml-blue)" stroke-width="4" />
              ${nums}
              <line x1="${cx}" y1="${cy}" x2="${hTip.x}" y2="${hTip.y}" stroke="var(--ml-orange)" stroke-width="6" stroke-linecap="round" />
              <line x1="${cx}" y1="${cy}" x2="${mTip.x}" y2="${mTip.y}" stroke="var(--ml-blue)" stroke-width="4" stroke-linecap="round" />
              ${H.svgPoint(hTip, '', 'var(--ml-orange)', 'clk_h', false)}
              ${H.svgPoint(mTip, '', 'var(--ml-blue)', 'clk_m', false)}
              <circle cx="${cx}" cy="${cy}" r="6" fill="var(--ml-ink)" />
              <text x="${cx}" y="382" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ml-cyan)">Digital Display: ${st.hour}:${String(st.minute).padStart(2, '0')}</text>
            </svg>`;
          }
          const daysInMonth = new Date(st.year, st.month, 0).getDate();
          return `
            <div class="ml-box ml-box-purple"><strong class="ml-box-lbl">Active Format: ${st.fmt}</strong>Date String: <strong>${this.formatDate(st)}</strong></div>
            <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;">
              ${Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d =>
                `<button class="ml-btn ${st.day === d ? 'primary' : ''}" onclick="MathLabCore.act('day',${d})">${d}</button>`
              ).join('')}
            </div>
          `;
        },
        onDrag(st, dragId, pos, core, H) {
          if (st.mode !== 'clock') return;
          const degCW = H.normDeg(90 - H.angleDeg({ x: 340, y: 200 }, pos));
          if (dragId === 'clk_m') {
            st.minute = Math.round(degCW / 6) % 60;
          } else if (dragId === 'clk_h') {
            const h = Math.round(degCW / 30) % 12;
            st.hour = h === 0 ? 12 : h;
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Mode</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.mode === 'clock' ? 'primary' : ''}" onclick="MathLabCore.act('mode','clock')">🕐 Clock</button>
                <button class="ml-btn ${st.mode === 'cal' ? 'primary' : ''}" onclick="MathLabCore.act('mode','cal')">📅 Calendar</button>
              </div>
            </div>
            ${st.mode === 'clock' ? `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label"><span>Hour (1–12)</span><span class="ml-ctrl-val">${st.hour}</span></div>
                <input type="range" class="ml-slider" min="1" max="12" value="${st.hour}" oninput="MathLabCore.act('hour', this.value)">
                <div class="ml-ctrl-label"><span>Minute (0–59)</span><span class="ml-ctrl-val">${st.minute}</span></div>
                <input type="range" class="ml-slider" min="0" max="59" value="${st.minute}" oninput="MathLabCore.act('min', this.value)">
                <div class="ml-btn-row">
                  <button class="ml-btn" onclick="MathLabCore.act('clkPre',[12,21])">12:21</button>
                  <button class="ml-btn" onclick="MathLabCore.act('clkPre',[10,1])">10:01</button>
                  <button class="ml-btn" onclick="MathLabCore.act('clkPre',[3,33])">3:33</button>
                </div>
              </div>
            ` : `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label"><span>Explicit Date Format</span></div>
                <div class="ml-btn-row">
                  <button class="ml-btn ${st.fmt === 'DD-MM-YYYY' ? 'purple' : ''}" onclick="MathLabCore.act('fmt','DD-MM-YYYY')">DD-MM-YYYY</button>
                  <button class="ml-btn ${st.fmt === 'DD-MM-YY' ? 'purple' : ''}" onclick="MathLabCore.act('fmt','DD-MM-YY')">DD-MM-YY</button>
                </div>
                <div class="ml-ctrl-label" style="margin-top:4px;"><span>Month (1–12)</span><span class="ml-ctrl-val">${st.month}</span></div>
                <input type="number" class="ml-input" min="1" max="12" value="${st.month}" onchange="MathLabCore.act('month', this.value)">
                <div class="ml-ctrl-label" style="margin-top:4px;"><span>Year</span><span class="ml-ctrl-val">${st.year}</span></div>
                <input type="number" class="ml-input" min="2000" max="2099" value="${st.year}" onchange="MathLabCore.act('year', this.value)">
              </div>
            `}
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'mode') st.mode = val;
          if (name === 'hour') st.hour = Number(val);
          if (name === 'min') st.minute = Number(val);
          if (name === 'clkPre') { st.hour = val[0]; st.minute = val[1]; }
          if (name === 'day') st.day = Number(val);
          if (name === 'fmt') st.fmt = val;
          if (name === 'month') {
            const r = H.parseIntSafe(val, 1, 12, st.month);
            st.month = r.val; st.day = Math.min(st.day, new Date(st.year, st.month, 0).getDate());
            if (!r.ok) return r.msg;
          }
          if (name === 'year') {
            const r = H.parseIntSafe(val, 2000, 2099, st.year);
            st.year = r.val;
            if (!r.ok) return r.msg;
          }
        }
      },

      // 3.8 Mental Mathematics Explorer
      {
        id: '3.8',
        num: '3.8',
        shortTitle: 'Mental Math',
        title: '3.8 Mental Mathematics Explorer',
        explore: 'Combine available numbers and selected operations to reach a target number, and check when a target is impossible under the chosen rules.',
        keyTerms: 'Expression Builder, Allowed Operations, Reuse Rule, Existence of Solutions.',
        instruction: 'Click numbers and operations to build an expression step-by-step, or click "Show Valid Expressions".',
        initState() {
          return { nums: [2, 3, 5, 10], target: 25, reuse: false, ops: { '+': true, '-': true, '*': true, '/': false }, tokens: [], solutions: null };
        },
        evalTokens(tokens) {
          if (!tokens.length) return { ok: false, val: null, text: '(empty)' };
          // Strict left-to-right safe mental evaluation
          let acc = typeof tokens[0] === 'number' ? tokens[0] : NaN;
          if (!Number.isFinite(acc)) return { ok: false, val: null, text: tokens.join(' ') };
          for (let i = 1; i < tokens.length; i += 2) {
            const op = tokens[i], nxt = tokens[i + 1];
            if (nxt == null) return { ok: false, val: acc, text: tokens.join(' ') + ' ...' };
            if (op === '+') acc += nxt;
            else if (op === '-') acc -= nxt;
            else if (op === '*') acc *= nxt;
            else if (op === '/') {
              if (nxt === 0 || acc % nxt !== 0) return { ok: false, val: null, text: `${tokens.join(' ')} (non-whole ÷)` };
              acc /= nxt;
            }
          }
          return { ok: true, val: acc, text: `${tokens.join(' ')} = ${acc}` };
        },
        findSampleSolutions(st) {
          const ops = Object.keys(st.ops).filter(k => st.ops[k]);
          const found = [];
          const step = (acc, expr, usedIdx) => {
            if (found.length >= 6) return;
            if (acc === st.target && usedIdx.length >= 2) {
              if (!found.includes(expr)) found.push(expr);
              return;
            }
            if (usedIdx.length >= 4) return;
            for (let i = 0; i < st.nums.length; i++) {
              if (!st.reuse && usedIdx.includes(i)) continue;
              const v = st.nums[i];
              for (const op of ops) {
                let nxt = null;
                if (op === '+') nxt = acc + v;
                else if (op === '-') nxt = acc - v;
                else if (op === '*') nxt = acc * v;
                else if (op === '/' && v !== 0 && acc % v === 0) nxt = acc / v;
                if (nxt !== null && Math.abs(nxt) <= 500) {
                  step(nxt, `(${expr} ${op} ${v})`, [...usedIdx, i]);
                }
              }
            }
          };
          for (let i = 0; i < st.nums.length; i++) step(st.nums[i], String(st.nums[i]), [i]);
          return found;
        },
        getReadout(st) {
          const ev = this.evalTokens(st.tokens);
          return [
            { cls: 'blue', text: `Target: ${st.target}` },
            { cls: ev.val === st.target ? 'green' : 'purple', text: ev.ok ? `Value: ${ev.val}` : 'Build Expression' },
            { cls: 'orange', text: st.reuse ? 'Reuse Allowed' : 'Use Each Once' }
          ];
        },
        getObservation(st) {
          const ev = this.evalTokens(st.tokens);
          if (ev.ok && ev.val === st.target) return `Your expression ${ev.text} reaches target ${st.target}!`;
          if (st.solutions && !st.solutions.length) {
            return `No 2-to-4-number combination from [${st.nums.join(', ')}] using the currently enabled operations reaches ${st.target} (${st.reuse ? 'reuse allowed' : 'without reuse'}). Try enabling more operations or changing the target.`;
          }
          return 'Experiment freely without any timer! Build your own mental math path left-to-right using the number and operation buttons.';
        },
        renderStage(st) {
          const ev = this.evalTokens(st.tokens);
          return `
            <div class="ml-box ml-box-blue"><strong class="ml-box-lbl">Expression Built (${st.reuse ? 'Numbers Reusable' : 'Each Tile Used at Most Once'})</strong>
              <div style="font-family:var(--font-mono,monospace);font-size:1.15rem;font-weight:800;margin-top:4px;">${ev.text}</div>
            </div>
            <div style="font-size:0.8rem;font-weight:700;color:var(--ml-sub);">Available Number Tiles (click to add):</div>
            <div class="ml-tile-row">
              ${st.nums.map((n, i) => {
                const usedCount = st.tokens.filter((t, idx) => idx % 2 === 0 && t === n).length;
                const availCount = st.nums.filter(x => x === n).length;
                const dis = !st.reuse && usedCount >= availCount;
                return `<button class="ml-tile blue" ${dis ? 'disabled style="opacity:0.4;"' : ''} onclick="MathLabCore.act('addNum',${i})">${n}</button>`;
              }).join('')}
              ${['+', '-', '*', '/'].filter(op => st.ops[op]).map(op =>
                `<button class="ml-tile orange" onclick="MathLabCore.act('addOp','${op}')">${op === '*' ? '×' : op === '/' ? '÷' : op}</button>`
              ).join('')}
            </div>
            ${st.solutions !== null ? `
              <div class="ml-box ${st.solutions.length ? 'ml-box-green' : 'ml-box-rose'}">
                <strong class="ml-box-lbl">${st.solutions.length ? 'Valid Left-to-Right Combinations' : 'No Valid Solution Under Selected Rules'}</strong>
                ${st.solutions.length ? st.solutions.map(s => `<div style="font-family:var(--font-mono,monospace);">${s} = ${st.target}</div>`).join('') : 'Adjust target, reuse rule, or allowed operations to explore.'}
              </div>
            ` : ''}
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Target Number</span><span class="ml-ctrl-val">${st.target}</span></div>
              <input type="number" class="ml-input" min="1" max="200" value="${st.target}" onchange="MathLabCore.act('target', this.value)">
              <label class="ml-toggle-line" style="margin-top:4px;">
                <span>Allow Reusing Numbers</span>
                <input type="checkbox" ${st.reuse ? 'checked' : ''} onchange="MathLabCore.act('reuse', this.checked)">
              </label>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Allowed Operations</span></div>
              <div class="ml-btn-row">
                ${['+', '-', '*', '/'].map(op => `<button class="ml-btn ${st.ops[op] ? 'primary' : ''}" onclick="MathLabCore.act('toggleOp','${op}')">${op === '*' ? '×' : op === '/' ? '÷' : op}</button>`).join('')}
              </div>
              <div class="ml-btn-row" style="margin-top:4px;">
                <button class="ml-btn" onclick="MathLabCore.act('popTok')">← Undo Token</button>
                <button class="ml-btn purple" onclick="MathLabCore.act('solve')">Check Solutions</button>
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'target') {
            const r = H.parseIntSafe(val, 1, 200, st.target);
            st.target = r.val; st.solutions = null;
            if (!r.ok) return r.msg;
          }
          if (name === 'reuse') { st.reuse = !!val; st.tokens = []; st.solutions = null; }
          if (name === 'toggleOp') { st.ops[val] = !st.ops[val]; st.solutions = null; }
          if (name === 'addNum') {
            if (st.tokens.length % 2 !== 0) return 'Click an operation (+, −, ×, ÷) before adding another number.';
            st.tokens.push(st.nums[val]);
          }
          if (name === 'addOp') {
            if (st.tokens.length % 2 === 0) return 'Click a number first before an operation.';
            st.tokens.push(val);
          }
          if (name === 'popTok') st.tokens.pop();
          if (name === 'solve') st.solutions = this.findSampleSolutions(st);
        }
      },

      // 3.9 Number Patterns (Grid / Table Missing Cells)
      {
        id: '3.9',
        num: '3.9',
        shortTitle: 'Number Grids',
        title: '3.9 Number Patterns in Grids',
        explore: 'Fill missing cells in editable rows & columns, highlight row/column relationships, and verify calculations.',
        keyTerms: 'Row Rule, Column Step, Missing Entry Verification.',
        instruction: 'Select a grid pattern, click an editable cell to fill in a number, and click "Check Missing Entries".',
        initState() {
          return { ruleMode: 'row5_col10', cells: [[5, 10, null], [15, null, 25], [25, 30, 35]], selR: 0, selC: 2, checked: false };
        },
        expectedVal(st, r, c) {
          return st.ruleMode === 'row5_col10' ? (5 + c * 5 + r * 10) : (2 + c * 3 + r * 6);
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: st.ruleMode === 'row5_col10' ? 'Row: +5 | Col: +10' : 'Row: +3 | Col: +6' },
            { cls: 'purple', text: `Selected Cell: (${st.selR + 1}, ${st.selC + 1})` }
          ];
        },
        getObservation(st) {
          return st.ruleMode === 'row5_col10'
            ? 'In this highlighted relationship: moving right adds +5 across a row; moving down adds +10 down a column. Remember: very small sub-patterns can sometimes match more than one rule!'
            : 'Across each row we add +3; down each column we add +6.';
        },
        renderStage(st) {
          let html = `<div style="display:grid;grid-template-columns:repeat(3,minmax(72px,100px));gap:8px;justify-content:center;padding:8px 0;">`;
          for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
              const v = st.cells[r][c];
              const exp = this.expectedVal(st, r, c);
              const isSel = r === st.selR && c === st.selC;
              const isRel = r === st.selR || c === st.selC;
              const ok = st.checked && v === exp;
              const bad = st.checked && v !== null && v !== exp;
              const col = ok ? 'var(--ml-green)' : (bad ? 'var(--ml-rose)' : (isSel ? 'var(--ml-cyan)' : (isRel ? 'var(--ml-orange)' : 'var(--ml-border)')));
              html += `
                <button onclick="MathLabCore.act('sel',{r:${r},c:${c}})"
                  style="height:58px;border-radius:10px;border:2px solid ${col};background:${isRel ? 'var(--ml-blue-soft)' : 'var(--ml-surface)'};color:var(--ml-ink);font-family:var(--font-mono,monospace);font-size:1.05rem;font-weight:800;cursor:pointer;">
                  ${v === null ? '?' : v}
                </button>
              `;
            }
          }
          html += '</div>';
          return html;
        },
        renderControls(st) {
          const cur = st.cells[st.selR][st.selC];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Pattern Relationship</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.ruleMode === 'row5_col10' ? 'primary' : ''}" onclick="MathLabCore.act('mode','row5_col10')">Row +5 / Col +10</button>
                <button class="ml-btn ${st.ruleMode === 'row3_col6' ? 'primary' : ''}" onclick="MathLabCore.act('mode','row3_col6')">Row +3 / Col +6</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Selected Cell (${st.selR + 1},${st.selC + 1})</span></div>
              <input type="number" class="ml-input" value="${cur === null ? '' : cur}" placeholder="Enter missing..." onchange="MathLabCore.act('setCell', this.value)">
              <button class="ml-btn purple" onclick="MathLabCore.act('check')">Check Missing Entries</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'mode') {
            st.ruleMode = val;
            st.checked = false;
            st.cells = val === 'row5_col10' ? [[5, 10, null], [15, null, 25], [25, 30, 35]] : [[2, 5, null], [8, null, 14], [14, 17, 20]];
          }
          if (name === 'sel') { st.selR = val.r; st.selC = val.c; }
          if (name === 'setCell') {
            const r = H.parseIntSafe(val, 0, 200, st.cells[st.selR][st.selC] || 0);
            st.cells[st.selR][st.selC] = r.val;
            st.checked = false;
            if (!r.ok) return r.msg;
          }
          if (name === 'check') st.checked = true;
        }
      },

      // 3.10 Collatz Explorer
      {
        id: '3.10',
        num: '3.10',
        shortTitle: 'Collatz Explorer',
        title: '3.10 Collatz Conjecture Explorer',
        explore: 'Apply the simple hailstone rule: if n is even, divide by 2 (n/2); if n is odd, compute 3n + 1. Watch the trajectory climb and drop.',
        keyTerms: 'Even Rule (n ÷ 2), Odd Rule (3n + 1), Peak Value, Unproved Conjecture.',
        instruction: 'Enter any positive integer 1–500 and step through or auto-run the sequence to observe its graph.',
        initState() {
          return { start: 7, seq: [7], running: false, hitLimit: false };
        },
        nextVal(n) { return n % 2 === 0 ? n / 2 : 3 * n + 1; },
        getReadout(st) {
          const cur = st.seq[st.seq.length - 1];
          const peak = Math.max(...st.seq);
          return [
            { cls: 'blue', text: `Steps: ${st.seq.length - 1}` },
            { cls: 'orange', text: `Peak: ${peak}` },
            { cls: cur === 1 ? 'green' : 'purple', text: `Current: ${cur}` }
          ];
        },
        getSteps(st) {
          const cur = st.seq[st.seq.length - 1];
          const isEven = cur % 2 === 0;
          const next = isEven ? cur / 2 : 3 * cur + 1;
          return [
            { title: '1. Check Parity of Current Term', formula: `${cur} is ${isEven ? 'EVEN (÷ 2 rule)' : 'ODD (3n + 1 rule)'}`, sub: `Even numbers halve downward; odd numbers jump to 3n + 1 (turning even next step!).`, result: `n = ${cur}` },
            { title: '2. Compute Next Collatz Term', formula: isEven ? `${cur} ÷ 2 = ${next}` : `3×${cur} + 1 = ${next}`, sub: `Sequence length so far: ${st.seq.length} term(s), Peak = ${Math.max(...st.seq)}.`, result: `Next = ${next}` }
          ];
        },
        getObservation(st) {
          const cur = st.seq[st.seq.length - 1];
          if (st.hitLimit) return 'Stopped safely at step/value limit (120 steps or 50,000) to avoid runaway calculation.';
          if (cur === 1 && st.seq.length > 1) return `Reached 1 in ${st.seq.length - 1} steps! Note: Although tested for vast numbers, the Collatz Conjecture is STILL NOT PROVED for every positive integer!`;
          return `Rule at ${cur}: ${cur} is ${cur % 2 === 0 ? `even → ${cur} ÷ 2 = ${this.nextVal(cur)}` : `odd → 3×${cur} + 1 = ${this.nextVal(cur)}`}.`;
        },
        renderStage(st, core, H) {
          const maxV = Math.max(10, ...st.seq);
          const n = st.seq.length;
          const pts = st.seq.map((v, i) => {
            const x = 44 + (n <= 1 ? 0 : (i / (n - 1)) * 592);
            const y = 225 - (v / maxV) * 185;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          }).join(' ');
          return `
            <svg class="ml-svg-board" viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg">
              ${H.svgDefs(true).replace(`height="${H.H}"`, 'height="250"')}
              <line x1="44" y1="225" x2="640" y2="225" stroke="var(--ml-sub)" stroke-width="1.5" />
              <line x1="44" y1="30" x2="44" y2="225" stroke="var(--ml-sub)" stroke-width="1.5" />
              ${n > 1 ? `<polyline points="${pts}" fill="none" stroke="var(--ml-cyan)" stroke-width="2.6" />` : ''}
              ${st.seq.map((v, i) => {
                const x = 44 + (n <= 1 ? 0 : (i / (n - 1)) * 592);
                const y = 225 - (v / maxV) * 185;
                return `<circle cx="${x}" cy="${y}" r="4.2" fill="${v === 1 ? 'var(--ml-green)' : 'var(--ml-orange)'}" />`;
              }).join('')}
              <text x="52" y="24" font-size="11.5" font-weight="800" fill="var(--ml-sub)">Peak: ${maxV}</text>
            </svg>
            <div style="font-family:var(--font-mono,monospace);font-size:0.78rem;line-height:1.6;color:var(--ml-ink);background:var(--ml-surface);padding:8px 10px;border-radius:8px;">
              Sequence: ${st.seq.join(' → ')}
            </div>
          `;
        },
        renderControls(st) {
          const cur = st.seq[st.seq.length - 1];
          const done = cur === 1 || st.hitLimit;
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Start Number (1–500)</span></div>
              <input type="number" class="ml-input" min="1" max="500" value="${st.start}" onchange="MathLabCore.act('start', this.value)">
              <div class="ml-btn-row">
                ${[6, 7, 15, 27].map(n => `<button class="ml-btn" onclick="MathLabCore.act('start',${n})">${n}</button>`).join('')}
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn primary" ${done ? 'disabled' : ''} onclick="MathLabCore.act('step')">Next Step</button>
                <button class="ml-btn purple" onclick="MathLabCore.act('run')">${st.running ? '⏸ Pause' : '▶ Auto Run'}</button>
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'start') {
            core.cancelTimers(); st.running = false; st.hitLimit = false;
            const r = H.parseIntSafe(val, 1, 500, st.start);
            st.start = r.val; st.seq = [st.start];
            if (!r.ok) return r.msg;
          }
          if (name === 'step') {
            const cur = st.seq[st.seq.length - 1];
            if (cur === 1 || st.hitLimit) return;
            const nxt = this.nextVal(cur);
            if (st.seq.length >= 120 || nxt > 50000) { st.hitLimit = true; return; }
            st.seq.push(nxt);
          }
          if (name === 'run') {
            if (st.running) { core.cancelTimers(); st.running = false; return; }
            st.running = true;
            core.runInterval(120, () => {
              const cur = st.seq[st.seq.length - 1];
              if (cur === 1 || st.hitLimit) { st.running = false; return false; }
              const nxt = this.nextVal(cur);
              if (st.seq.length >= 120 || nxt > 50000) { st.hitLimit = true; st.running = false; return false; }
              st.seq.push(nxt);
              return nxt !== 1;
            });
          }
        }
      },

      // 3.11 Estimation
      {
        id: '3.11',
        num: '3.11',
        shortTitle: 'Estimation',
        title: '3.11 Visual Estimation',
        explore: 'Practise estimating quantities visually before counting exact totals, and compare how close your estimate was.',
        keyTerms: 'Estimate (reasonable approximation), Actual Value, Difference.',
        instruction: 'Look at the objects carefully without counting one by one, type your estimate, and click "Reveal Actual Count".',
        initState() {
          return { sceneIdx: 0, estimate: '', revealed: false };
        },
        scenes: [
          { name: 'Star Cluster', actual: 37, type: 'dots' },
          { name: 'Bar Tiles', actual: 24, type: 'bars' },
          { name: 'Dot Matrix Subset', actual: 46, type: 'dots' }
        ],
        getPoints(actual, idx) {
          const pts = [];
          for (let i = 0; i < actual; i++) {
            const a = (i * 137.5 + idx * 45) * Math.PI / 180;
            const r = 22 + 125 * Math.sqrt((i + 1) / (actual + 2));
            pts.push({ x: 340 + r * Math.cos(a) * 1.4, y: 205 + r * Math.sin(a) * 0.9 });
          }
          return pts;
        },
        getReadout(st) {
          const sc = this.scenes[st.sceneIdx];
          const est = parseInt(st.estimate, 10);
          const diff = (st.revealed && Number.isFinite(est)) ? Math.abs(est - sc.actual) : null;
          return [
            { cls: 'blue', text: `Scene: ${sc.name}` },
            { cls: 'orange', text: `Your Estimate: ${Number.isFinite(est) ? est : '?'}` },
            { cls: 'purple', text: st.revealed ? `Actual: ${sc.actual}${diff !== null ? ` (Diff: ${diff})` : ''}` : 'Actual: Hidden' }
          ];
        },
        getObservation(st) {
          const sc = this.scenes[st.sceneIdx];
          if (!st.revealed) return 'Estimation gives a quick, useful ballpark figure without exact counting. Make an honest estimate first, then reveal!';
          const est = parseInt(st.estimate, 10);
          return Number.isFinite(est)
            ? `Your estimate was ${est} and the exact count is ${sc.actual} (difference = ${Math.abs(est - sc.actual)}). Being within ~10–15% is a very good estimate!`
            : `The exact count is ${sc.actual}. Next time try entering your estimate before revealing!`;
        },
        renderSVG(st) {
          const sc = this.scenes[st.sceneIdx];
          let out = '';
          if (sc.type === 'bars') {
            for (let i = 0; i < sc.actual; i++) {
              const x = 90 + (i % 8) * 68;
              const y = 100 + Math.floor(i / 8) * 76;
              out += `<rect x="${x}" y="${y}" width="46" height="46" rx="8" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />`;
            }
          } else {
            this.getPoints(sc.actual, st.sceneIdx).forEach((p, idx) => {
              out += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="8" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />`;
              if (st.revealed) {
                out += `<text x="${p.x.toFixed(1)}" y="${(p.y + 3).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--ml-ink)">${idx + 1}</text>`;
              }
            });
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Visual Example</span></div>
              <div class="ml-btn-row">
                ${this.scenes.map((s, i) => `<button class="ml-btn ${st.sceneIdx === i ? 'primary' : ''}" onclick="MathLabCore.act('scene',${i})">#${i + 1}</button>`).join('')}
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Your Estimate</span></div>
              <input type="number" class="ml-input" min="1" max="200" value="${st.estimate}" placeholder="Enter estimate..." onchange="MathLabCore.act('est', this.value)">
              <button class="ml-btn purple" onclick="MathLabCore.act('reveal')">${st.revealed ? 'Hide Actual' : 'Reveal Actual Count'}</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'scene') { st.sceneIdx = Number(val); st.estimate = ''; st.revealed = false; }
          if (name === 'est') st.estimate = val;
          if (name === 'reveal') st.revealed = !st.revealed;
        }
      },

      // 3.12 Mathematical Strategies
      {
        id: '3.12',
        num: '3.12',
        shortTitle: 'Math Strategies',
        title: '3.12 Exploring Step-Addition Strategies',
        explore: 'Explore reaching a target number by adding +1 or +2 (or custom step choices) and notice the key repeating remainder strategy.',
        keyTerms: 'Target Sum, Permitted Moves, Step History, Winning-Position Invariant.',
        instruction: 'Choose a target, add allowed jumps (+1 or +2) step-by-step, and observe which positions keep control of the sequence.',
        initState() {
          return { target: 12, current: 0, moves: [] };
        },
        getReadout(st) {
          const rem = Math.max(0, st.target - st.current);
          return [
            { cls: 'blue', text: `Current: ${st.current} / ${st.target}` },
            { cls: 'orange', text: `Remaining: ${rem}` },
            { cls: st.current === st.target ? 'green' : 'purple', text: `Moves: ${st.moves.length}` }
          ];
        },
        getObservation(st) {
          if (st.current === st.target) {
            return `Target ${st.target} reached cleanly via [${st.moves.map(m => '+' + m).join(' ')}] = ${st.target}! Notice multiples of 3 (3, 6, 9, 12) are key checkpoints because from any multiple of 3, +1+2 or +2+1 always completes the next +3!`;
          }
          const mod3 = st.current % 3;
          return `Adding +1 or +2 can always advance by 3 in pairs (+1 and +2). Right now ${st.current} leaves remainder ${mod3} when divided by 3.`;
        },
        renderStage(st, core, H) {
          let running = 0;
          const jumps = st.moves.map(m => {
            const j = { from: running, to: running + m, color: m === 1 ? 'var(--ml-blue)' : 'var(--ml-orange)', arr: m === 1 ? 'blue' : 'orange', label: `+${m}` };
            running += m;
            return j;
          });
          return `
            <svg class="ml-svg-board" viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg">
              ${H.svgDefs(true).replace(`height="${H.H}"`, 'height="210"')}
              ${H.svgNumberLine({
                x1: 44, x2: 636, y: 145,
                min: 0, max: st.target, step: Math.max(1, Math.ceil(st.target / 15)),
                markers: [{ value: st.current, label: `Now: ${st.current}`, color: 'var(--ml-purple)' }],
                jumps
              })}
            </svg>
            <div style="font-family:var(--font-mono,monospace);font-size:0.85rem;color:var(--ml-ink);">
              Move Path: 0 ${st.moves.map(m => `+ ${m}`).join(' ')} = ${st.current}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Target Number</span><span class="ml-ctrl-val">${st.target}</span></div>
              <input type="range" class="ml-slider" min="6" max="21" step="3" value="${st.target}" oninput="MathLabCore.act('target', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Add Permitted Step</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn primary" ${st.current + 1 > st.target ? 'disabled' : ''} onclick="MathLabCore.act('move',1)">+1 Step</button>
                <button class="ml-btn orange" ${st.current + 2 > st.target ? 'disabled' : ''} onclick="MathLabCore.act('move',2)">+2 Steps</button>
              </div>
              <button class="ml-btn" ${!st.moves.length ? 'disabled' : ''} onclick="MathLabCore.act('undoMove')">↩ Undo Last Move</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'target') { st.target = Number(val); st.current = 0; st.moves = []; }
          if (name === 'move' && st.current + Number(val) <= st.target) {
            st.moves.push(Number(val));
            st.current += Number(val);
          }
          if (name === 'undoMove' && st.moves.length) {
            st.current -= st.moves.pop();
          }
        }
      }
    ]
  };

  MathLabCore.registerChapter(3, Chapter3);
  if (typeof module !== 'undefined' && module.exports) module.exports = Chapter3;
})(typeof window !== 'undefined' ? window : globalThis);
