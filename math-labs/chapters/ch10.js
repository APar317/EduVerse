/**
 * Chapter 10 — The Other Side of Zero (NCERT Class 6 Ganita Prakash)
 * 9 Interactive Integer Simulation Modules
 */
(function (global) {
  'use strict';

  const Chapter10 = {
    num: 10,
    title: 'The Other Side of Zero',
    subtitle: "Explore Bela's building floors, +1/−1 token zero pairs, contexts, ordering, addition & subtraction of integers",
    icon: '🌡️',
    modules: [
      // 10.1 Bela's Building of Fun
      {
        id: '10.1',
        num: '10.1',
        shortTitle: "Bela's Building",
        title: "10.1 Bela's Building of Fun",
        explore: 'Ride an elevator above Ground Floor (0) to positive floors (+1 to +6) and below ground to negative basement levels (−1 to −5).',
        keyTerms: 'Ground Floor (0 Reference), Positive Floors (+), Negative Basement Floors (−).',
        instruction: 'Use +1/−1/+2/−2 elevator buttons or click any floor directly to see exact integer movement.',
        initState() {
          return { floor: 0, log: ['Started at Ground Floor 0'] };
        },
        getReadout(st) {
          const sign = st.floor > 0 ? `+${st.floor}` : `${st.floor}`;
          return [
            { cls: st.floor === 0 ? 'purple' : st.floor > 0 ? 'blue' : 'orange', text: `Current Floor: ${sign}` },
            { cls: 'purple', text: st.floor === 0 ? 'Reference Ground (0)' : (st.floor > 0 ? 'Above Ground' : 'Below Ground') }
          ];
        },
        getObservation(st) {
          return `Latest move: ${st.log[st.log.length - 1]}. Notice Ground Floor 0 separates positive floors above (+1, +2...) from negative floors below (−1, −2...).`;
        },
        renderSVG(st) {
          let floors = '';
          const bx = 210, bw = 260, fh = 30;
          for (let f = 6; f >= -5; f--) {
            const idx = 6 - f;
            const y = 30 + idx * fh;
            const isCur = f === st.floor;
            const is0 = f === 0;
            const lbl = f > 0 ? `+${f}` : `${f}`;
            floors += `
              <g data-drag="fl_${f}" style="cursor:pointer;">
                <rect x="${bx}" y="${y}" width="${bw}" height="${fh - 2}" rx="5"
                  fill="${isCur ? 'var(--ml-blue-soft)' : (is0 ? 'var(--ml-purple-soft)' : 'var(--ml-surface)')}"
                  stroke="${isCur ? 'var(--ml-cyan)' : (is0 ? 'var(--ml-purple)' : 'var(--ml-border-soft)')}" stroke-width="${isCur ? 2.4 : 1}" />
                <text x="${bx + 18}" y="${y + 19}" font-size="12.5" font-weight="800" fill="${f > 0 ? 'var(--ml-blue)' : f < 0 ? 'var(--ml-orange)' : 'var(--ml-cyan)'}">${lbl}${is0 ? ' (Ground)' : ''}</text>
                ${isCur ? `<rect x="${bx + bw - 68}" y="${y + 4}" width="54" height="20" rx="5" fill="var(--ml-cyan)" /><text x="${bx + bw - 41}" y="${y + 18}" text-anchor="middle" font-size="11" font-weight="800" fill="#050a14">LIFT</text>` : ''}
              </g>
            `;
          }
          return floors;
        },
        onCanvasClick(st, pos, target) {
          const g = target.closest && target.closest('[data-drag]');
          if (g) {
            const m = /^fl_(-?\d+)$/.exec(g.getAttribute('data-drag'));
            if (m) {
              const targetF = Number(m[1]);
              const diff = targetF - st.floor;
              const prev = st.floor;
              st.floor = targetF;
              st.log.push(`${prev} ${diff >= 0 ? `+ (${diff >= 0 ? '+' : ''}${diff})` : `− ${Math.abs(diff)}`} = ${targetF}`);
            }
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Press Elevator Buttons</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn primary" ${st.floor + 1 > 6 ? 'disabled' : ''} onclick="MathLabCore.act('mv',1)">+1 Up</button>
                <button class="ml-btn primary" ${st.floor + 2 > 6 ? 'disabled' : ''} onclick="MathLabCore.act('mv',2)">+2 Up</button>
                <button class="ml-btn orange" ${st.floor - 1 < -5 ? 'disabled' : ''} onclick="MathLabCore.act('mv',-1)">−1 Down</button>
                <button class="ml-btn orange" ${st.floor - 2 < -5 ? 'disabled' : ''} onclick="MathLabCore.act('mv',-2)">−2 Down</button>
              </div>
              <button class="ml-btn purple" onclick="MathLabCore.act('go0')">Return to Ground (0)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mv') {
            const next = Math.max(-5, Math.min(6, st.floor + Number(val)));
            st.log.push(`${st.floor} + (${val}) = ${next}`);
            st.floor = next;
          }
          if (name === 'go0') { st.floor = 0; st.log.push('Returned to 0'); }
        }
      },

      // 10.2 Positive and Negative Numbers
      {
        id: '10.2',
        num: '10.2',
        shortTitle: 'Pos & Neg Signs',
        title: '10.2 Opposite Directions & Zero Reference',
        explore: 'See how Positive (+), Zero (0), and Negative (−) represent opposite directions from a chosen reference point.',
        keyTerms: 'Reference Zero, Positive (+ Right/Up), Negative (− Left/Down), Opposite Pair.',
        instruction: 'Drag Marker P left or right across Zero, and observe how distance from zero matches its opposite (+x vs −x).',
        initState() {
          return { p: 4 };
        },
        getReadout(st) {
          return [
            { cls: st.p >= 0 ? 'blue' : 'orange', text: `Position: ${st.p > 0 ? `+${st.p}` : st.p}` },
            { cls: 'purple', text: `Opposite: ${-st.p > 0 ? `+${-st.p}` : -st.p}` },
            { cls: 'green', text: `Steps from 0: ${Math.abs(st.p)}` }
          ];
        },
        getObservation(st) {
          if (st.p === 0) return 'At Zero (0), you are right at the reference origin — neither positive nor negative!';
          return `${st.p > 0 ? `+${st.p}` : st.p} is ${Math.abs(st.p)} unit(s) to the ${st.p > 0 ? 'RIGHT' : 'LEFT'} of 0. Its opposite ${-st.p > 0 ? `+${-st.p}` : -st.p} sits the exact same ${Math.abs(st.p)} units in the opposite direction!`;
        },
        renderSVG(st, core, H) {
          return H.svgNumberLine({
            x1: 44, x2: 636, y: 215, min: -10, max: 10, step: 2,
            markers: [
              { value: st.p, label: `P (${st.p > 0 ? '+' + st.p : st.p})`, color: st.p >= 0 ? 'var(--ml-blue)' : 'var(--ml-orange)', dragId: 'pn_p' },
              ...(st.p !== 0 ? [{ value: -st.p, label: `Opposite (${-st.p > 0 ? '+' + (-st.p) : -st.p})`, color: 'var(--ml-purple)' }] : [])
            ]
          });
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'pn_p') {
            const r = H.clamp((pos.x - 44) / (636 - 44), 0, 1);
            st.p = Math.round(-10 + r * 20);
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Integer Position (−10 to +10)</span><span class="ml-ctrl-val">${st.p}</span></div>
              <input type="range" class="ml-slider" min="-10" max="10" value="${st.p}" oninput="MathLabCore.act('p', this.value)">
              <input type="number" class="ml-input" min="-10" max="10" value="${st.p}" onchange="MathLabCore.act('p', this.value)">
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'p') {
            const r = H.parseIntSafe(val, -10, 10, st.p);
            st.p = r.val;
            if (!r.ok) return r.msg;
          }
        }
      },

      // 10.3 Token Model (+1 / -1 Zero Pairs)
      {
        id: '10.3',
        num: '10.3',
        shortTitle: 'Token Model',
        title: '10.3 +1 and −1 Token Model (Zero Pairs)',
        explore: 'Use clearly symbol-labelled +1 and −1 tokens to see how each (+1, −1) zero pair cancels cleanly without changing the net total.',
        keyTerms: '+1 Token, −1 Token, Zero Pair (+1 + −1 = 0), Net Value.',
        instruction: 'Add +1 or −1 tokens, add a Zero Pair (+1 & −1 together), or click Cancel Zero Pair to simplify!',
        initState() {
          return { posCount: 5, negCount: 3 };
        },
        onClear(st) { st.posCount = 0; st.negCount = 0; },
        getReadout(st) {
          const net = st.posCount - st.negCount;
          return [
            { cls: 'blue', text: `+1 Tokens: ${st.posCount}` },
            { cls: 'orange', text: `−1 Tokens: ${st.negCount}` },
            { cls: net >= 0 ? 'green' : 'purple', text: `Net Total: ${net > 0 ? `+${net}` : net}` }
          ];
        },
        getObservation(st) {
          const pairs = Math.min(st.posCount, st.negCount);
          const net = st.posCount - st.negCount;
          return `${pairs} Zero Pair(s) (+1 and −1) cancel to 0, leaving ${Math.abs(net)} ${net >= 0 ? '+1' : '−1'} token(s) = ${net > 0 ? `+${net}` : net}. Adding or removing a zero pair NEVER changes the net total!`;
        },
        renderStage(st) {
          const pairs = Math.min(st.posCount, st.negCount);
          const posToks = Array.from({ length: st.posCount }, (_, i) =>
            `<span class="ml-tile blue" style="border-style:${i < pairs ? 'dashed' : 'solid'};">+1</span>`
          ).join('');
          const negToks = Array.from({ length: st.negCount }, (_, i) =>
            `<span class="ml-tile orange" style="border-style:${i < pairs ? 'dashed' : 'solid'};">−1</span>`
          ).join('');
          return `
            <div class="ml-box ml-box-blue">
              <strong class="ml-box-lbl">Positive (+1) Tokens — ${st.posCount}</strong>
              <div class="ml-tile-row" style="margin-top:6px;">${posToks || '<span style="color:var(--ml-muted);">None</span>'}</div>
            </div>
            <div class="ml-box ml-box-orange">
              <strong class="ml-box-lbl">Negative (−1) Tokens — ${st.negCount}</strong>
              <div class="ml-tile-row" style="margin-top:6px;">${negToks || '<span style="color:var(--ml-muted);">None</span>'}</div>
            </div>
            <div class="ml-box ml-box-purple">
              <strong class="ml-box-lbl">Zero Pair Summary</strong>
              <div>Paired (+1 with −1) shown dashed: <strong>${pairs} zero pair(s)</strong> = 0. Remaining Net Value: <strong>${st.posCount - st.negCount}</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          const pairs = Math.min(st.posCount, st.negCount);
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn primary" ${st.posCount >= 12 ? 'disabled' : ''} onclick="MathLabCore.act('addP')">+ Add +1</button>
                <button class="ml-btn orange" ${st.negCount >= 12 ? 'disabled' : ''} onclick="MathLabCore.act('addN')">+ Add −1</button>
              </div>
              <button class="ml-btn purple" ${st.posCount >= 12 || st.negCount >= 12 ? 'disabled' : ''} onclick="MathLabCore.act('addZero')">Add Zero Pair (+1 &amp; −1)</button>
              <button class="ml-btn green" ${pairs <= 0 ? 'disabled' : ''} onclick="MathLabCore.act('cancelOne')">Cancel 1 Zero Pair</button>
              <button class="ml-btn" ${pairs <= 0 ? 'disabled' : ''} onclick="MathLabCore.act('cancelAll')">Cancel All Zero Pairs</button>
            </div>
          `;
        },
        action(st, name) {
          if (name === 'addP' && st.posCount < 12) st.posCount++;
          if (name === 'addN' && st.negCount < 12) st.negCount++;
          if (name === 'addZero' && st.posCount < 12 && st.negCount < 12) { st.posCount++; st.negCount++; }
          if (name === 'cancelOne' && st.posCount > 0 && st.negCount > 0) { st.posCount--; st.negCount--; }
          if (name === 'cancelAll') {
            const p = Math.min(st.posCount, st.negCount);
            st.posCount -= p; st.negCount -= p;
          }
        }
      },

      // 10.4 Integers in Real-Life Contexts
      {
        id: '10.4',
        num: '10.4',
        shortTitle: 'Real-Life Contexts',
        title: '10.4 Integers in Everyday Contexts',
        explore: 'See what Positive, Negative, and Zero mean in Temperatures (°C), Sea Level (m), Credit/Debit (₹), Elevator Floors, and Road Positions.',
        keyTerms: 'Zero Reference Point, Above/Below 0, Credit (+) vs Debit (−).',
        instruction: 'Pick any real-life context and slide the integer above, at, and below zero.',
        initState() {
          return { ctx: 'temp', val: -4 };
        },
        ctxs: {
          temp: { name: 'Thermometer (°C)', unit: '°C', ref: '0°C (Water freezing point)', pos: 'Above freezing (Warm)', neg: 'Below freezing (Sub-zero cold)' },
          sea: { name: 'Elevation vs Sea Level', unit: 'm', ref: '0 m (Mean Sea Level)', pos: 'Altitude above sea level', neg: 'Depth underwater below sea level' },
          bank: { name: 'Credits & Debits (₹)', unit: '₹', ref: '₹0 (No credit or debt)', pos: 'Credit / Savings added (+)', neg: 'Debit / Withdrawal / Debt (−)' },
          floor: { name: 'Building Floor', unit: 'Floor', ref: 'Ground Floor (0)', pos: 'Upper floors above ground', neg: 'Basement floors below ground' },
          pos: { name: 'Milestone Position', unit: 'km', ref: 'Starting Milestone 0 km', pos: 'Distance East (+)', neg: 'Distance West (−)' }
        },
        getReadout(st) {
          const c = this.ctxs[st.ctx];
          return [
            { cls: 'blue', text: c.name },
            { cls: st.val >= 0 ? 'green' : 'orange', text: `Value: ${st.val > 0 ? '+' + st.val : st.val} ${c.unit}` }
          ];
        },
        getObservation(st) {
          const c = this.ctxs[st.ctx];
          const meaning = st.val === 0 ? c.ref : (st.val > 0 ? c.pos : c.neg);
          return `Reference point is ${c.ref}. Current value (${st.val > 0 ? '+' + st.val : st.val}) means: ${meaning}.`;
        },
        renderSVG(st, core, H) {
          const c = this.ctxs[st.ctx];
          if (st.ctx === 'temp' || st.ctx === 'sea' || st.ctx === 'floor') {
            // Vertical gauge from +15 to -15
            const cx = 340, topY = 55, botY = 365;
            const y0 = (topY + botY) / 2;
            const vy = y0 - (st.val / 15) * ((botY - topY) / 2);
            return `
              <rect x="${cx - 22}" y="${topY}" width="44" height="${botY - topY}" rx="12" fill="var(--ml-surface)" stroke="var(--ml-border)" stroke-width="2" />
              <line x1="${cx - 85}" y1="${y0}" x2="${cx + 85}" y2="${y0}" stroke="var(--ml-cyan)" stroke-width="2.4" stroke-dasharray="6,4" />
              <text x="${cx + 95}" y="${y0 + 4}" font-size="12" font-weight="800" fill="var(--ml-cyan)">0 (${c.ref.split('(')[0].trim()})</text>
              <line x1="${cx}" y1="${y0}" x2="${cx}" y2="${vy}" stroke="${st.val >= 0 ? 'var(--ml-blue)' : 'var(--ml-orange)'}" stroke-width="14" stroke-linecap="round" />
              ${H.svgPoint({ x: cx, y: vy }, `${st.val > 0 ? '+' + st.val : st.val} ${c.unit}`, st.val >= 0 ? 'var(--ml-blue)' : 'var(--ml-orange)', '', true, { dx: -85, dy: 4 })}
            `;
          }
          return H.svgNumberLine({
            x1: 48, x2: 632, y: 215, min: -15, max: 15, step: 3,
            markers: [{ value: st.val, label: `${st.val > 0 ? '+' + st.val : st.val} ${c.unit}`, color: st.val >= 0 ? 'var(--ml-blue)' : 'var(--ml-orange)' }]
          });
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Select Real-Life Context</span></div>
              ${Object.keys(this.ctxs).map(k => `<button class="ml-btn ${st.ctx === k ? 'primary' : ''}" onclick="MathLabCore.act('ctx','${k}')">${this.ctxs[k].name}</button>`).join('')}
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Integer Value (−15 to +15)</span><span class="ml-ctrl-val">${st.val}</span></div>
              <input type="range" class="ml-slider" min="-15" max="15" value="${st.val}" oninput="MathLabCore.act('val', this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'ctx') st.ctx = val;
          if (name === 'val') st.val = Number(val);
        }
      },

      // 10.5 Integers on a Number Line
      {
        id: '10.5',
        num: '10.5',
        shortTitle: 'Integer Number Line',
        title: '10.5 Integers, Distance & Opposites',
        explore: 'Compare integers on a zoomable/pannable number line, distinguish distance from zero vs signed position, and spot opposites.',
        keyTerms: 'Farther Left = Smaller, Distance from Zero (|x|), Opposite Integers.',
        instruction: 'Drag A and B, zoom/pan the window, and observe why −8 is smaller than −2 even though 8 is farther from 0.',
        initState() {
          return { min: -10, max: 10, a: -6, b: 3 };
        },
        getReadout(st) {
          const cmp = st.a < st.b ? '<' : st.a > st.b ? '>' : '=';
          return [
            { cls: 'blue', text: `A = ${st.a} (|A| = ${Math.abs(st.a)})` },
            { cls: 'purple', text: `${st.a} ${cmp} ${st.b}` },
            { cls: 'orange', text: `B = ${st.b} (|B| = ${Math.abs(st.b)})` }
          ];
        },
        getObservation(st) {
          const cmpTxt = st.a < st.b ? `${st.a} lies to the LEFT of ${st.b}, so ${st.a} < ${st.b}` : (st.a > st.b ? `${st.a} lies to the RIGHT of ${st.b}, so ${st.a} > ${st.b}` : `${st.a} and ${st.b} sit at the exact same position`);
          return `${cmpTxt}. Notice distance from 0 is |${st.a}| = ${Math.abs(st.a)} and |${st.b}| = ${Math.abs(st.b)}, while signed position tells direction!`;
        },
        renderSVG(st, core, H) {
          return H.svgNumberLine({
            x1: 44, x2: 636, y: 225, min: st.min, max: st.max,
            step: Math.max(1, Math.round((st.max - st.min) / 10)),
            markers: [
              { value: st.a, label: `A (${st.a})`, color: 'var(--ml-blue)', dragId: 'inl_a' },
              { value: st.b, label: `B (${st.b})`, color: 'var(--ml-orange)', dragId: 'inl_b' },
              ...(st.a !== 0 ? [{ value: -st.a, label: `−A (${-st.a})`, color: 'var(--ml-purple)' }] : [])
            ]
          });
        },
        onDrag(st, dragId, pos, core, H) {
          const r = H.clamp((pos.x - 44) / (636 - 44), 0, 1);
          const v = Math.round(st.min + r * (st.max - st.min));
          if (dragId === 'inl_a') st.a = v;
          if (dragId === 'inl_b') st.b = v;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Marker A</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input type="range" class="ml-slider" min="${st.min}" max="${st.max}" value="${st.a}" oninput="MathLabCore.act('a', this.value)">
              <div class="ml-ctrl-label"><span>Marker B</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input type="range" class="ml-slider" min="${st.min}" max="${st.max}" value="${st.b}" oninput="MathLabCore.act('b', this.value)">
              <div class="ml-btn-row" style="margin-top:4px;">
                <button class="ml-btn" onclick="MathLabCore.act('pan', -4)">← Pan</button>
                <button class="ml-btn" onclick="MathLabCore.act('pan', 4)">Pan →</button>
                <button class="ml-btn" onclick="MathLabCore.act('zoom', -2)">Zoom +</button>
                <button class="ml-btn" onclick="MathLabCore.act('zoom', 2)">Zoom −</button>
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'a') st.a = H.clamp(Number(val), st.min, st.max);
          if (name === 'b') st.b = H.clamp(Number(val), st.min, st.max);
          if (name === 'pan') {
            st.min += val; st.max += val;
            st.a = H.clamp(st.a, st.min, st.max); st.b = H.clamp(st.b, st.min, st.max);
          }
          if (name === 'zoom') {
            const half = Math.max(4, Math.min(20, (st.max - st.min) / 2 + val));
            const mid = Math.round((st.min + st.max) / 2);
            st.min = mid - half; st.max = mid + half;
            st.a = H.clamp(st.a, st.min, st.max); st.b = H.clamp(st.b, st.min, st.max);
          }
        }
      },

      // 10.6 Adding Integers
      {
        id: '10.6',
        num: '10.6',
        shortTitle: 'Adding Integers',
        title: '10.6 Adding Integers on a Number Line',
        explore: 'Add positive, negative, or zero integers by jumping RIGHT (+) or LEFT (−) along the number line from your starting value.',
        keyTerms: 'Starting Value a, Jump +b (Right if +, Left if −), Final Sum a + b.',
        instruction: 'Choose start integer a and added integer b (any sign combination), or animate the jump arrow.',
        initState() {
          return { a: -3, b: 7 };
        },
        getReadout(st) {
          const sum = st.a + st.b;
          return [
            { cls: 'blue', text: `${st.a} + (${st.b}) = ${sum}` },
            { cls: st.b > 0 ? 'green' : st.b < 0 ? 'orange' : 'purple', text: st.b > 0 ? `Jump ${st.b} Right` : st.b < 0 ? `Jump ${Math.abs(st.b)} Left` : '0 Jump (Stay)' }
          ];
        },
        getObservation(st) {
          const sum = st.a + st.b;
          return `Start at ${st.a}. Adding ${st.b >= 0 ? `+${st.b} moves ${st.b} unit(s) RIGHT` : `${st.b} moves ${Math.abs(st.b)} unit(s) LEFT`} to land at ${sum}!`;
        },
        renderSVG(st, core, H) {
          const sum = st.a + st.b;
          const lo = Math.min(-10, st.a - 2, sum - 2);
          const hi = Math.max(10, st.a + 2, sum + 2);
          return H.svgNumberLine({
            x1: 44, x2: 636, y: 245, min: lo, max: hi,
            step: Math.max(1, Math.ceil((hi - lo) / 12)),
            markers: [
              { value: st.a, label: `Start ${st.a}`, color: 'var(--ml-blue)' },
              { value: sum, label: `Sum ${sum}`, color: 'var(--ml-purple)' }
            ],
            jumps: st.b !== 0 ? [{ from: st.a, to: sum, color: st.b > 0 ? 'var(--ml-green)' : 'var(--ml-orange)', arr: st.b > 0 ? 'green' : 'orange', label: `${st.b > 0 ? '+' + st.b : st.b}` }] : []
          });
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Start Integer a (−10..+10)</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input type="range" class="ml-slider" min="-10" max="10" value="${st.a}" oninput="MathLabCore.act('a', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Add Integer b (−10..+10)</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input type="range" class="ml-slider" min="-10" max="10" value="${st.b}" oninput="MathLabCore.act('b', this.value)">
              <div class="ml-btn-row" style="margin-top:4px;">
                <button class="ml-btn" onclick="MathLabCore.act('pre',[-4,6])">−4 + 6</button>
                <button class="ml-btn" onclick="MathLabCore.act('pre',[3,-7])">3 + (−7)</button>
                <button class="ml-btn" onclick="MathLabCore.act('pre',[-2,-5])">−2 + (−5)</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'a') st.a = Number(val);
          if (name === 'b') st.b = Number(val);
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
        }
      },

      // 10.7 Subtracting Integers
      {
        id: '10.7',
        num: '10.7',
        shortTitle: 'Subtracting Integers',
        title: '10.7 Subtracting Integers (Movement & Tokens)',
        explore: 'Understand why subtracting a positive integer moves LEFT while subtracting a negative integer (taking away debt / adding zero pairs) moves RIGHT!',
        keyTerms: 'Subtract b ↔ Add Opposite (−b), Zero Pair Token Removal.',
        instruction: 'Choose a and b for (a − b), inspect the number-line jump AND the token cancellation check below.',
        initState() {
          return { a: 2, b: -4 };
        },
        getReadout(st) {
          const diff = st.a - st.b;
          return [
            { cls: 'blue', text: `${st.a} − (${st.b}) = ${diff}` },
            { cls: 'purple', text: `Same as ${st.a} + (${-st.b})` }
          ];
        },
        getObservation(st) {
          const diff = st.a - st.b;
          const dir = -st.b > 0 ? `RIGHT by ${Math.abs(st.b)}` : (-st.b < 0 ? `LEFT by ${Math.abs(st.b)}` : '0');
          return st.b < 0
            ? `Subtracting a NEGATIVE (${st.b}) removes ${Math.abs(st.b)} negative (−1) token(s) (by adding zero pairs if needed), moving RIGHT by ${Math.abs(st.b)} from ${st.a} to ${diff}!`
            : `Subtracting +${st.b} removes positive units, moving ${dir} from ${st.a} to ${diff}.`;
        },
        renderSVG(st, core, H) {
          const diff = st.a - st.b;
          const lo = Math.min(-10, st.a - 2, diff - 2);
          const hi = Math.max(10, st.a + 2, diff + 2);
          return H.svgNumberLine({
            x1: 44, x2: 636, y: 245, min: lo, max: hi,
            step: Math.max(1, Math.ceil((hi - lo) / 12)),
            markers: [
              { value: st.a, label: `Start ${st.a}`, color: 'var(--ml-blue)' },
              { value: diff, label: `Result ${diff}`, color: 'var(--ml-purple)' }
            ],
            jumps: st.b !== 0 ? [{ from: st.a, to: diff, color: -st.b > 0 ? 'var(--ml-green)' : 'var(--ml-orange)', arr: -st.b > 0 ? 'green' : 'orange', label: `−(${st.b}) = ${-st.b > 0 ? '+' + (-st.b) : -st.b}` }] : []
          });
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Start a (−10..+10)</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input type="range" class="ml-slider" min="-10" max="10" value="${st.a}" oninput="MathLabCore.act('a', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Subtract b (−10..+10)</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input type="range" class="ml-slider" min="-10" max="10" value="${st.b}" oninput="MathLabCore.act('b', this.value)">
              <div class="ml-btn-row" style="margin-top:4px;">
                <button class="ml-btn" onclick="MathLabCore.act('pre',[2,-4])">2 − (−4)</button>
                <button class="ml-btn" onclick="MathLabCore.act('pre',[-3,4])">−3 − 4</button>
                <button class="ml-btn" onclick="MathLabCore.act('pre',[-2,-5])">−2 − (−5)</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'a') st.a = Number(val);
          if (name === 'b') st.b = Number(val);
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
        }
      },

      // 10.8 Comparing and Ordering Integers
      {
        id: '10.8',
        num: '10.8',
        shortTitle: 'Compare Integers',
        title: '10.8 Comparing & Ordering Integers',
        explore: 'Plot your own set of positive, zero, and negative integers on a number line, highlight opposites, and sort them ascending or descending.',
        keyTerms: 'Left-to-Right Number Line Order, Opposite Pairs (+n & −n), Equal Values.',
        instruction: 'Edit integers in your set, sort Ascending or Descending, and inspect comparison symbols (<, =, >).',
        initState() {
          return { nums: [-5, 4, 0, -2, 5, -5], sel: 0 };
        },
        getReadout(st) {
          const min = Math.min(...st.nums), max = Math.max(...st.nums);
          return [
            { cls: 'orange', text: `Smallest (Leftmost): ${min}` },
            { cls: 'blue', text: `Largest (Rightmost): ${max}` }
          ];
        },
        getObservation(st) {
          const set = new Set(st.nums);
          const opps = st.nums.filter(x => x > 0 && set.has(-x));
          return `On a horizontal number line, numbers increase left → right. Minimum is ${Math.min(...st.nums)}, Maximum is ${Math.max(...st.nums)}${opps.length ? `, Opposite pair(s) at equal distance from 0: ±${[...new Set(opps)].join(', ±')}` : ''}.`;
        },
        renderStage(st, core, H) {
          let chain = '';
          st.nums.forEach((v, i) => {
            const cls = v > 0 ? 'blue' : v < 0 ? 'orange' : 'purple';
            chain += `<button class="ml-tile ${cls}" onclick="MathLabCore.act('sel',${i})">${v}</button>`;
            if (i < st.nums.length - 1) {
              const nx = st.nums[i + 1];
              chain += `<span style="font-family:var(--font-mono,monospace);font-weight:800;color:var(--ml-cyan);">${v < nx ? '<' : v > nx ? '>' : '='}</span>`;
            }
          });
          const lo = Math.min(-10, ...st.nums), hi = Math.max(10, ...st.nums);
          return `
            <div class="ml-tile-row">${chain}</div>
            <svg class="ml-svg-board" viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg">
              ${H.svgDefs(true).replace(`height="${H.H}"`, 'height="190"')}
              ${H.svgNumberLine({
                x1: 44, x2: 636, y: 120, min: lo, max: hi, step: Math.max(1, Math.ceil((hi - lo) / 10)),
                markers: st.nums.map(v => ({ value: v, label: String(v), color: v > 0 ? 'var(--ml-blue)' : v < 0 ? 'var(--ml-orange)' : 'var(--ml-purple)' }))
              })}
            </svg>
          `;
        },
        renderControls(st) {
          const cur = st.nums[st.sel];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn primary" onclick="MathLabCore.act('asc')">Sort Ascending ↑</button>
                <button class="ml-btn orange" onclick="MathLabCore.act('desc')">Sort Descending ↓</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Edit Selected (#${st.sel + 1}) (−15..+15)</span></div>
              <input type="number" class="ml-input" min="-15" max="15" value="${cur}" onchange="MathLabCore.act('set', this.value)">
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'sel') st.sel = Number(val);
          if (name === 'asc') st.nums.sort((a, b) => a - b);
          if (name === 'desc') st.nums.sort((a, b) => b - a);
          if (name === 'set') {
            const r = H.parseIntSafe(val, -15, 15, st.nums[st.sel]);
            st.nums[st.sel] = r.val;
            if (!r.ok) return r.msg;
          }
        }
      },

      // 10.9 Integer Exploration (Multi-Jump Movement Builder)
      {
        id: '10.9',
        num: '10.9',
        shortTitle: 'Integer Exploration',
        title: '10.9 Open Integer Jump Explorer',
        explore: 'Build sequences of positive & negative jumps from 0 (or any start) and discover multiple different move paths that end at the same target!',
        keyTerms: 'Net Displacement, Step Chain, Equivalent Jump Sequences.',
        instruction: 'Click jump buttons (+1, +3, −2, −5) to build a multi-step path, or compare two different paths ending at the same integer.',
        initState() {
          return { start: 0, jumps: [4, -2, 3] };
        },
        onClear(st) { st.jumps = []; },
        getReadout(st) {
          const end = st.start + st.jumps.reduce((a, b) => a + b, 0);
          return [
            { cls: 'blue', text: `Start: ${st.start}` },
            { cls: 'purple', text: `Final Position: ${end}` },
            { cls: 'orange', text: `Net Change: ${end - st.start >= 0 ? '+' + (end - st.start) : end - st.start}` }
          ];
        },
        getObservation(st) {
          const end = st.start + st.jumps.reduce((a, b) => a + b, 0);
          return `Path: ${st.start} ${st.jumps.map(j => j >= 0 ? `+ ${j}` : `− ${Math.abs(j)}`).join(' ')} = ${end}. Try clicking "Alt Same Endpoint" to see another sequence reaching ${end}!`;
        },
        renderStage(st, core, H) {
          let cur = st.start;
          const jumpArcs = st.jumps.map(j => {
            const obj = { from: cur, to: cur + j, color: j >= 0 ? 'var(--ml-blue)' : 'var(--ml-orange)', arr: j >= 0 ? 'blue' : 'orange', label: j >= 0 ? `+${j}` : `${j}` };
            cur += j;
            return obj;
          });
          const end = cur;
          return `
            <svg class="ml-svg-board" viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg">
              ${H.svgDefs(true).replace(`height="${H.H}"`, 'height="230"')}
              ${H.svgNumberLine({
                x1: 44, x2: 636, y: 155, min: -12, max: 12, step: 2,
                markers: [
                  { value: st.start, label: `Start ${st.start}`, color: 'var(--ml-purple)' },
                  { value: end, label: `End ${end}`, color: 'var(--ml-green)' }
                ],
                jumps: jumpArcs
              })}
            </svg>
            <div style="font-family:var(--font-mono,monospace);font-size:0.85rem;color:var(--ml-ink);">
              Step Chain: ${st.start} ${st.jumps.map(j => j >= 0 ? `+ ${j}` : `+ (${j})`).join(' ')} = <strong>${end}</strong>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Add Jump</span></div>
              <div class="ml-btn-row">
                ${[1, 3, -2, -5].map(j => `<button class="ml-btn ${j > 0 ? 'primary' : 'orange'}" ${st.jumps.length >= 8 ? 'disabled' : ''} onclick="MathLabCore.act('add',${j})">${j > 0 ? '+' + j : j}</button>`).join('')}
              </div>
              <div class="ml-btn-row" style="margin-top:4px;">
                <button class="ml-btn" ${!st.jumps.length ? 'disabled' : ''} onclick="MathLabCore.act('undo')">↩ Undo Jump</button>
                <button class="ml-btn purple" onclick="MathLabCore.act('alt')">Alt Same Endpoint</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'add' && st.jumps.length < 8) st.jumps.push(Number(val));
          if (name === 'undo' && st.jumps.length) st.jumps.pop();
          if (name === 'alt') {
            const end = st.start + st.jumps.reduce((a, b) => a + b, 0);
            const net = end - st.start;
            st.jumps = net === 0 ? [3, -3] : [net + 2, -2];
          }
        }
      }
    ]
  };

  MathLabCore.registerChapter(10, Chapter10);
  if (typeof module !== 'undefined' && module.exports) module.exports = Chapter10;
})(typeof window !== 'undefined' ? window : globalThis);
