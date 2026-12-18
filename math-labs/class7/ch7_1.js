/**
 * Class 7 — Part I, Chapter 1: Large Numbers Around Us (NCERT Ganita Prakash)
 * 6 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  const UNITS_LT20 = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function twoDigits(n) {
    if (n === 0) return '';
    if (n < 20) return UNITS_LT20[n];
    return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + UNITS_LT20[n % 10] : '');
  }

  function threeDigits(n) {
    if (n === 0) return '';
    const h = Math.floor(n / 100);
    const r = n % 100;
    return (h ? UNITS_LT20[h] + ' Hundred' + (r ? ' ' : '') : '') + twoDigits(r);
  }

  function wordsIndian(num) {
    num = Math.trunc(Number(num));
    if (!Number.isFinite(num) || num < 0) return 'Invalid';
    if (num === 0) return 'Zero';
    const arab = Math.floor(num / 1000000000);
    const crore = Math.floor((num % 1000000000) / 10000000);
    const lakh = Math.floor((num % 10000000) / 100000);
    const thou = Math.floor((num % 100000) / 1000);
    const rest = num % 1000;
    const parts = [];
    if (arab) parts.push(`${twoDigits(arab)} Arab`);
    if (crore) parts.push(`${twoDigits(crore)} Crore`);
    if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
    if (thou) parts.push(`${twoDigits(thou)} Thousand`);
    if (rest) parts.push(threeDigits(rest));
    return parts.join(' ');
  }

  function wordsIntl(num) {
    num = Math.trunc(Number(num));
    if (!Number.isFinite(num) || num < 0) return 'Invalid';
    if (num === 0) return 'Zero';
    const bil = Math.floor(num / 1000000000);
    const mil = Math.floor((num % 1000000000) / 1000000);
    const thou = Math.floor((num % 1000000) / 1000);
    const rest = num % 1000;
    const parts = [];
    if (bil) parts.push(`${threeDigits(bil)} Billion`);
    if (mil) parts.push(`${threeDigits(mil)} Million`);
    if (thou) parts.push(`${threeDigits(thou)} Thousand`);
    if (rest) parts.push(threeDigits(rest));
    return parts.join(' ');
  }

  const INDIAN_PLACES = ['Arabs', 'Ten Crores', 'Crores', 'Ten Lakhs', 'Lakhs', 'Ten Thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'];
  const INTL_PLACES = ['Billions', 'Hundred Millions', 'Ten Millions', 'Millions', 'Hundred Thousands', 'Ten Thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'];

  const CONTEXTS = [
    { id: 'coins', title: 'Statue of Unity Coin Stack', refName: '1 Coin thickness', refVal: 1, targetName: 'Statue height (180 m in mm)', targetVal: 180000, unit: 'mm', note: '180 m = 180 × 1,000 mm = 1,80,000 mm (1,80,000 coins of 1 mm).' },
    { id: 'everest', title: 'Mount Everest vs Building', refName: "Somu's Building Height", refVal: 40, targetName: 'Mount Everest Height', targetVal: 8850, unit: 'm', note: '8,850 ÷ 40 ≈ 221 times taller than a 40 m apartment building!' },
    { id: 'rice', title: 'Chintamani Rice Varieties', refName: '100 Varieties in a Small Town', refVal: 100, targetName: 'Historical Indian Rice Varieties', targetVal: 100000, unit: 'varieties', note: '1 Lakh = 1,00,000 = 1,000 groups of 100 varieties!' },
    { id: 'godwit', title: 'Bar-Tailed Godwit Migration', refName: 'Single-Day Avg Flight (approx)', refVal: 1233, targetName: 'Alaska to Australia Total Trip', targetVal: 13560, unit: 'km', note: '13,560 km flown non-stop across ~11 days ≈ 1,233 km/day.' }
  ];

  const Ch7_1 = {
    num: 1,
    grade: 7,
    part: 1,
    title: 'Large Numbers Around Us',
    subtitle: 'Understand lakhs & crores, Indian vs American place value, comparison, large number lines & estimation',
    icon: '🌌',
    wordsIndian,
    wordsIntl,
    modules: [
      {
        id: '7.1.1',
        num: '1.1',
        shortTitle: 'Real-Life Contexts',
        title: '1.1 Real-Life Large Numbers & Scale Sense',
        explore: 'Compare everyday reference quantities against lakhs and ten-thousands from NCERT contexts to develop intuition for how big large numbers really are.',
        keyTerms: '1 Lakh (1,00,000), 1 Crore (1,00,00,000), Ratio ("How many times bigger").',
        instruction: 'Pick an NCERT context or edit the Reference and Large Quantity inputs below to see the exact multiplier.',
        initState() {
          return { ctxIdx: 0, refVal: 1, targetVal: 180000 };
        },
        getReadout(st, H) {
          const ratio = st.refVal > 0 ? Math.round((st.targetVal / st.refVal) * 10) / 10 : 0;
          return [
            { cls: 'blue', text: `Target: ${H.formatIndian(st.targetVal)}` },
            { cls: 'orange', text: `Reference: ${H.formatIndian(st.refVal)}` },
            { cls: 'purple', text: `Scale: ${H.formatIndian(Math.round(ratio))}× larger` }
          ];
        },
        getObservation(st) {
          const c = CONTEXTS[st.ctxIdx];
          return st.refVal === c.refVal && st.targetVal === c.targetVal
            ? c.note
            : `Target (${st.targetVal}) is ${Math.round((st.targetVal / Math.max(1, st.refVal)) * 100) / 100} times the Reference (${st.refVal}).`;
        },
        renderStage(st, core, H) {
          const c = CONTEXTS[st.ctxIdx];
          const ratio = Math.max(1, st.targetVal / Math.max(1, st.refVal));
          const logPct = Math.min(100, Math.max(8, (Math.log10(st.targetVal + 1) / 8) * 100));
          const refPct = Math.min(100, Math.max(3, (Math.log10(st.refVal + 1) / 8) * 100));
          return `
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">${c.title}</strong>
                <span>Comparing <strong>${c.refName}</strong> with <strong>${c.targetName}</strong> (${c.unit}).</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:10px;background:var(--ml-surface);padding:14px;border-radius:12px;border:1px solid var(--ml-border-soft);">
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:5px;">
                    <span style="color:var(--ml-orange);">${c.refName}: ${H.formatIndian(st.refVal)} ${c.unit}</span>
                    <span style="color:var(--ml-sub);">Log₁₀ Scale</span>
                  </div>
                  <div style="height:18px;background:var(--ml-canvas);border-radius:9px;overflow:hidden;border:1px solid var(--ml-border);">
                    <div style="width:${refPct}%;height:100%;background:var(--ml-orange);"></div>
                  </div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:5px;">
                    <span style="color:var(--ml-blue);">${c.targetName}: ${H.formatIndian(st.targetVal)} ${c.unit}</span>
                    <span style="color:var(--ml-cyan);">${wordsIndian(st.targetVal)}</span>
                  </div>
                  <div style="height:22px;background:var(--ml-canvas);border-radius:11px;overflow:hidden;border:1px solid var(--ml-border);">
                    <div style="width:${logPct}%;height:100%;background:linear-gradient(90deg,var(--ml-blue),var(--ml-purple));"></div>
                  </div>
                </div>
              </div>
              <div style="padding:12px;border-radius:10px;background:var(--ml-purple-soft);border:1px solid rgba(167,139,250,0.3);font-size:0.84rem;">
                <strong>How Many Times?</strong> &nbsp;
                ${H.formatIndian(st.targetVal)} ÷ ${H.formatIndian(st.refVal)} = <strong>${(st.targetVal / Math.max(1, st.refVal)).toFixed(2).replace(/\.00$/, '')}×</strong>
                <div style="margin-top:4px;font-size:0.78rem;color:var(--ml-sub);">
                  Powers of 10 reference: 1 Thousand = 10³ | 1 Lakh = 10⁵ | 1 Crore = 10⁷
                </div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Real-Life Examples</div>
              ${CONTEXTS.map((c, idx) => `
                <button class="ml-btn ${st.ctxIdx === idx ? 'active' : ''}" onclick="MathLabCore.act('pickCtx', ${idx})">${c.title}</button>
              `).join('')}
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Edit Custom Quantities</div>
              <label style="font-size:0.75rem;color:var(--ml-sub);">Reference Quantity
                <input class="ml-input" type="number" min="1" max="10000000" value="${st.refVal}" onchange="MathLabCore.act('setRef', this.value)">
              </label>
              <label style="font-size:0.75rem;color:var(--ml-sub);">Large Target Quantity
                <input class="ml-input" type="number" min="1" max="999999999" value="${st.targetVal}" onchange="MathLabCore.act('setTarget', this.value)">
              </label>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'pickCtx') {
            st.ctxIdx = Number(val);
            st.refVal = CONTEXTS[st.ctxIdx].refVal;
            st.targetVal = CONTEXTS[st.ctxIdx].targetVal;
          } else if (name === 'setRef') {
            const p = H.parseIntSafe(val, 1, 10000000, st.refVal);
            if (!p.ok) return p.msg;
            st.refVal = p.val;
          } else if (name === 'setTarget') {
            const p = H.parseIntSafe(val, 1, 999999999, st.targetVal);
            if (!p.ok) return p.msg;
            st.targetVal = p.val;
          }
        }
      },

      {
        id: '7.1.2',
        num: '1.2',
        shortTitle: 'Indian vs American',
        title: '1.2 Place-Value Chart: Indian vs American System',
        explore: 'Discover how commas and place names change between the Indian System (Lakhs & Crores, 3-2-2 grouping) and the American System (Millions & Billions, 3-3-3 grouping) for the exact same digits.',
        keyTerms: 'Comma Grouping, Lakh (1,00,000 = 100 Thousand), Crore (1,00,00,000 = 10 Million), Arab (10⁹ = 1 Billion).',
        instruction: 'Adjust digits in any place column or click presets, then switch between Indian and American grouping conventions.',
        supportsUndo: true,
        initState() {
          return { digits: [0, 3, 2, 4, 0, 5, 6, 8, 9, 1], system: 'indian' };
        },
        getNumber(st) {
          return Number(st.digits.join(''));
        },
        getReadout(st, H) {
          const n = this.getNumber(st);
          const ind = H.formatIndian(n);
          const intl = H.formatIntl(n);
          return [
            { cls: 'blue', text: `Indian: ${ind}` },
            { cls: 'purple', text: `American: ${intl}` }
          ];
        },
        getObservation(st) {
          const n = this.getNumber(st);
          if (n === 0) return 'All digits are 0. Raise a digit in Lakhs or Crores to inspect place value and commas!';
          return `Same quantity, different grouping! Indian: ${wordsIndian(n)} | American: ${wordsIntl(n)}. Notice 1 Crore = 10 Million and 1 Lakh = 100 Thousand.`;
        },
        renderStage(st, core, H) {
          const n = this.getNumber(st);
          const places = st.system === 'indian' ? INDIAN_PLACES : INTL_PLACES;
          const periodCol = idx => {
            if (st.system === 'indian') {
              if (idx <= 2) return 'var(--ml-purple)';
              if (idx <= 4) return 'var(--ml-blue)';
              if (idx <= 6) return 'var(--ml-orange)';
              return 'var(--ml-green)';
            }
            if (idx === 0) return 'var(--ml-rose)';
            if (idx <= 3) return 'var(--ml-purple)';
            if (idx <= 6) return 'var(--ml-blue)';
            return 'var(--ml-green)';
          };
          const exp = [];
          st.digits.forEach((d, idx) => {
            if (d > 0) {
              const p = 9 - idx;
              const unitVal = Math.pow(10, p);
              exp.push(`${d} × ${st.system === 'indian' ? H.formatIndian(unitVal) : H.formatIntl(unitVal)}`);
            }
          });
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div style="display:grid;grid-template-columns:repeat(10, minmax(0, 1fr));gap:4px;">
                ${st.digits.map((d, idx) => {
                  const col = periodCol(idx);
                  return `
                    <div style="background:var(--ml-surface);border:1.5px solid ${col};border-radius:9px;padding:6px 3px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px;">
                      <span style="font-size:0.62rem;font-weight:800;color:${col};line-height:1.15;min-height:24px;display:flex;align-items:center;">${places[idx]}</span>
                      <button class="ml-btn" style="padding:2px 7px;min-height:22px;" aria-label="Increase ${places[idx]}" onclick="MathLabCore.act('inc', ${idx})">+</button>
                      <span style="font-family:var(--font-mono);font-size:1.15rem;font-weight:800;color:var(--ml-ink);">${d}</span>
                      <button class="ml-btn" style="padding:2px 7px;min-height:22px;" aria-label="Decrease ${places[idx]}" onclick="MathLabCore.act('dec', ${idx})">−</button>
                    </div>
                  `;
                }).join('')}
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
                <div class="ml-box ${st.system === 'indian' ? 'ml-box-blue' : ''}" style="background:var(--ml-surface);border:1px solid var(--ml-border);">
                  <strong class="ml-box-lbl">Indian Notation (3–2–2–2)</strong>
                  <div style="font-family:var(--font-mono);font-size:1.05rem;font-weight:800;">${H.formatIndian(n)}</div>
                  <div style="font-size:0.78rem;margin-top:3px;">${wordsIndian(n)}</div>
                </div>
                <div class="ml-box ${st.system === 'american' ? 'ml-box-purple' : ''}" style="background:var(--ml-surface);border:1px solid var(--ml-border);">
                  <strong class="ml-box-lbl">American Notation (3–3–3)</strong>
                  <div style="font-family:var(--font-mono);font-size:1.05rem;font-weight:800;">${H.formatIntl(n)}</div>
                  <div style="font-size:0.78rem;margin-top:3px;">${wordsIntl(n)}</div>
                </div>
              </div>
              <div class="ml-box ml-box-orange">
                <strong class="ml-box-lbl">Expanded Place-Value Form</strong>
                <span style="font-family:var(--font-mono);font-size:0.77rem;">${exp.length ? exp.join(' + ') : '0'}</span>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Convention System</div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.system === 'indian' ? 'active' : ''}" onclick="MathLabCore.act('sys','indian')">Indian (Lakhs/Crores)</button>
                <button class="ml-btn ${st.system === 'american' ? 'active' : ''}" onclick="MathLabCore.act('sys','american')">American (Millions)</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Load Landmark Number</div>
              <button class="ml-btn" onclick="MathLabCore.act('preset', 100000)">1 Lakh (1,00,000)</button>
              <button class="ml-btn" onclick="MathLabCore.act('preset', 1000000)">10 Lakhs / 1 Million</button>
              <button class="ml-btn" onclick="MathLabCore.act('preset', 10000000)">1 Crore (1,00,00,000)</button>
              <button class="ml-btn" onclick="MathLabCore.act('preset', 1000000000)">1 Arab / 1 Billion</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'inc') st.digits[Number(val)] = (st.digits[Number(val)] + 1) % 10;
          else if (name === 'dec') st.digits[Number(val)] = (st.digits[Number(val)] + 9) % 10;
          else if (name === 'sys') st.system = val;
          else if (name === 'preset') {
            const s = String(val).padStart(10, '0');
            st.digits = s.split('').map(Number);
          }
        }
      },

      {
        id: '7.1.3',
        num: '1.3',
        shortTitle: 'Compare & Digits',
        title: '1.3 Comparing Numbers & First Differing Place',
        explore: 'Compare large numbers systematically from left (highest place value) to right, and test building extreme 10-digit numbers using digits 0–9 once.',
        keyTerms: 'First Differing Place, Leading Zero Rule, Inequality Signs (<, >, =).',
        instruction: 'Enter two numbers to compare column by column, or load an NCERT smallest/largest 10-digit example.',
        initState() {
          return { a: 4580210, b: 4581009 };
        },
        firstDiff(a, b) {
          const sa = String(Math.trunc(a));
          const sb = String(Math.trunc(b));
          if (sa.length !== sb.length) return { reason: 'length', lenA: sa.length, lenB: sb.length, idx: -1 };
          for (let i = 0; i < sa.length; i++) {
            if (sa[i] !== sb[i]) return { reason: 'digit', idx: i, da: sa[i], db: sb[i], place: INDIAN_PLACES[10 - sa.length + i] || 'Place' };
          }
          return { reason: 'equal', idx: -1 };
        },
        getReadout(st, H) {
          const cmp = st.a > st.b ? '>' : st.a < st.b ? '<' : '=';
          return [
            { cls: 'blue', text: `${H.formatIndian(st.a)} ${cmp} ${H.formatIndian(st.b)}` }
          ];
        },
        getObservation(st) {
          const d = this.firstDiff(st.a, st.b);
          if (d.reason === 'equal') return 'Every single digit matches at every place value, so Number A = Number B.';
          if (d.reason === 'length') return `Number with more digits is strictly greater (${d.lenA} digits vs ${d.lenB} digits).`;
          return `Same number of digits: scan from the left! They first differ at the ${d.place} place (${d.da} vs ${d.db}), which decides the comparison immediately.`;
        },
        renderStage(st, core, H) {
          const sa = String(st.a);
          const sb = String(st.b);
          const maxL = Math.max(sa.length, sb.length);
          const pa = sa.padStart(maxL, ' ');
          const pb = sb.padStart(maxL, ' ');
          const diff = this.firstDiff(st.a, st.b);
          const cols = INDIAN_PLACES.slice(10 - maxL);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-table-wrap">
                <table class="ml-data-table" style="text-align:center;">
                  <thead>
                    <tr>
                      <th>Label</th>
                      ${cols.map(c => `<th style="text-align:center;">${c}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Number A</strong></td>
                      ${pa.split('').map((ch, i) => {
                        const isDiff = (diff.reason === 'digit' && i === diff.idx) || (diff.reason === 'length' && i === 0);
                        return `<td class="num" style="text-align:center;${isDiff ? 'background:var(--ml-orange-soft);color:var(--ml-orange);border:1.5px solid var(--ml-orange);' : ''}">${ch === ' ' ? '—' : ch}</td>`;
                      }).join('')}
                    </tr>
                    <tr>
                      <td><strong>Number B</strong></td>
                      ${pb.split('').map((ch, i) => {
                        const isDiff = (diff.reason === 'digit' && i === diff.idx) || (diff.reason === 'length' && i === 0);
                        return `<td class="num" style="text-align:center;${isDiff ? 'background:var(--ml-orange-soft);color:var(--ml-orange);border:1.5px solid var(--ml-orange);' : ''}">${ch === ' ' ? '—' : ch}</td>`;
                      }).join('')}
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Comparison Verdict</strong>
                <span style="font-size:1rem;font-weight:800;">${H.formatIndian(st.a)} &nbsp; ${st.a > st.b ? '>' : st.a < st.b ? '<' : '='} &nbsp; ${H.formatIndian(st.b)}</span>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Compare Two Numbers</div>
              <label style="font-size:0.75rem;color:var(--ml-sub);">Number A
                <input class="ml-input" type="number" min="0" max="9999999999" value="${st.a}" onchange="MathLabCore.act('setA', this.value)">
              </label>
              <label style="font-size:0.75rem;color:var(--ml-sub);">Number B
                <input class="ml-input" type="number" min="0" max="9999999999" value="${st.b}" onchange="MathLabCore.act('setB', this.value)">
              </label>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Comparison Presets</div>
              <button class="ml-btn" onclick="MathLabCore.act('pair',[9876543210,1023456789])">Largest vs Smallest (0–9 once)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pair',[9989900,10000000])">7-digit vs 1 Crore</button>
              <button class="ml-btn" onclick="MathLabCore.act('pair',[4580210,4581009])">First Differing Digit</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'setA') {
            const p = H.parseIntSafe(val, 0, 9999999999, st.a);
            if (!p.ok) return p.msg;
            st.a = p.val;
          } else if (name === 'setB') {
            const p = H.parseIntSafe(val, 0, 9999999999, st.b);
            if (!p.ok) return p.msg;
            st.b = p.val;
          } else if (name === 'pair') {
            st.a = val[0];
            st.b = val[1];
          }
        }
      },

      {
        id: '7.1.4',
        num: '1.4',
        shortTitle: 'Large Number Line',
        title: '1.4 Scalable Number Line for Large Quantities',
        explore: 'Locate lakhs and crores accurately on a scaled number line. Observe why 50,000 looks tiny on a 1 Crore scale until you zoom in.',
        keyTerms: 'Interval Size, Equal Subdivisions, Relative Position, Midpoint.',
        instruction: 'Select a number-line span and drag Markers A or B along the axis to measure positions and gap distance.',
        initState() {
          return { scaleMax: 10000000, a: 2500000, b: 7000000 };
        },
        getReadout(st, H) {
          return [
            { cls: 'blue', text: `A = ${H.formatIndian(st.a)}` },
            { cls: 'orange', text: `B = ${H.formatIndian(st.b)}` },
            { cls: 'purple', text: `Distance = ${H.formatIndian(Math.abs(st.b - st.a))}` }
          ];
        },
        getObservation(st, H) {
          const mid = Math.round((st.a + st.b) / 2);
          return `Midpoint between A and B is ${H.formatIndian(mid)}. Notice how changing the maximum scale preserves ratios between equally spaced intervals.`;
        },
        renderSVG(st, core, H) {
          const step = st.scaleMax / 5;
          const x1 = 56, x2 = 624, y = 215;
          const toX = v => x1 + (H.clamp(v, 0, st.scaleMax) / st.scaleMax) * (x2 - x1);
          let out = `<line x1="${x1 - 14}" y1="${y}" x2="${x2 + 16}" y2="${y}" stroke="var(--ml-sub)" stroke-width="2.6" marker-end="url(#mlArr_sub)" />`;
          for (let i = 0; i <= 5; i++) {
            const val = i * step;
            const tx = toX(val);
            out += `
              <line x1="${tx}" y1="${y - 10}" x2="${tx}" y2="${y + 10}" stroke="var(--ml-cyan)" stroke-width="2" />
              <text x="${tx}" y="${y + 28}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ml-sub)">${H.formatIndian(val)}</text>
            `;
            if (i < 5) {
              const hx = toX(val + step / 2);
              out += `<line x1="${hx}" y1="${y - 5}" x2="${hx}" y2="${y + 5}" stroke="var(--ml-muted)" stroke-width="1.2" />`;
            }
          }
          const ax = toX(st.a), bx = toX(st.b);
          out += `<line x1="${ax}" y1="${y - 58}" x2="${bx}" y2="${y - 58}" stroke="var(--ml-purple)" stroke-width="2.5" stroke-dasharray="5,3" />
                  <text x="${(ax + bx) / 2}" y="${y - 68}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-purple)">Gap = ${H.formatIndian(Math.abs(st.b - st.a))}</text>`;
          out += H.svgPoint({ x: ax, y }, core.showLabels ? `A (${H.formatIndian(st.a)})` : 'A', 'var(--ml-blue)', 'mA', true, { dx: 0, dy: -22 });
          out += H.svgPoint({ x: bx, y }, core.showLabels ? `B (${H.formatIndian(st.b)})` : 'B', 'var(--ml-orange)', 'mB', true, { dx: 0, dy: -40 });
          return out;
        },
        onDrag(st, dragId, pos, core, H) {
          const v = Math.round(((H.clamp(pos.x, 56, 624) - 56) / 568) * st.scaleMax);
          const snap = Math.max(1, st.scaleMax / 100);
          const snapped = Math.round(v / snap) * snap;
          if (dragId === 'mA') st.a = H.clamp(snapped, 0, st.scaleMax);
          if (dragId === 'mB') st.b = H.clamp(snapped, 0, st.scaleMax);
        },
        renderControls(st, core, H) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Axis Maximum Scale</div>
              <button class="ml-btn ${st.scaleMax === 100000 ? 'active' : ''}" onclick="MathLabCore.act('scale',100000)">0 to 1 Lakh</button>
              <button class="ml-btn ${st.scaleMax === 1000000 ? 'active' : ''}" onclick="MathLabCore.act('scale',1000000)">0 to 10 Lakhs</button>
              <button class="ml-btn ${st.scaleMax === 10000000 ? 'active' : ''}" onclick="MathLabCore.act('scale',10000000)">0 to 1 Crore</button>
              <button class="ml-btn ${st.scaleMax === 100000000 ? 'active' : ''}" onclick="MathLabCore.act('scale',100000000)">0 to 10 Crores</button>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Exact Numeric Positions</div>
              <label style="font-size:0.75rem;color:var(--ml-sub);">Marker A
                <input class="ml-input" type="number" value="${st.a}" onchange="MathLabCore.act('setA', this.value)">
              </label>
              <label style="font-size:0.75rem;color:var(--ml-sub);">Marker B
                <input class="ml-input" type="number" value="${st.b}" onchange="MathLabCore.act('setB', this.value)">
              </label>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'scale') {
            const s = Number(val);
            st.a = Math.round((st.a / st.scaleMax) * s);
            st.b = Math.round((st.b / st.scaleMax) * s);
            st.scaleMax = s;
          } else if (name === 'setA') {
            const p = H.parseIntSafe(val, 0, st.scaleMax, st.a);
            if (!p.ok) return p.msg;
            st.a = p.val;
          } else if (name === 'setB') {
            const p = H.parseIntSafe(val, 0, st.scaleMax, st.b);
            if (!p.ok) return p.msg;
            st.b = p.val;
          }
        }
      },

      {
        id: '7.1.5',
        num: '1.5',
        shortTitle: 'Rounding & Nearest',
        title: '1.5 Exact vs Approximate: Nearest Neighbours',
        explore: 'See how rounding picks the nearest Thousand, Lakh, or Crore by checking the decision digit right next to the target place.',
        keyTerms: 'Exact Value, Approximate Value, Decision Digit (≥5 Round Up, <5 Round Down).',
        instruction: 'Enter a number and select a rounding place to inspect the lower neighbour, midpoint, upper neighbour, and decision digit.',
        initState() {
          return { val: 6754000, unit: 100000 };
        },
        roundInfo(val, unit) {
          const low = Math.floor(val / unit) * unit;
          const mid = low + unit / 2;
          const high = low + unit;
          const decisionDigit = Math.floor((val % unit) / (unit / 10));
          const rounded = decisionDigit >= 5 ? high : low;
          return { low, mid, high, decisionDigit, rounded };
        },
        getReadout(st, H) {
          const info = this.roundInfo(st.val, st.unit);
          return [
            { cls: 'blue', text: `Number: ${H.formatIndian(st.val)}` },
            { cls: 'green', text: `Rounded: ${H.formatIndian(info.rounded)}` },
            { cls: 'orange', text: `Decision Digit: ${info.decisionDigit}` }
          ];
        },
        getObservation(st, H) {
          const info = this.roundInfo(st.val, st.unit);
          const dir = info.decisionDigit >= 5 ? `≥ 5 so round UP to ${H.formatIndian(info.high)}` : `< 5 so round DOWN to ${H.formatIndian(info.low)}`;
          return `Between ${H.formatIndian(info.low)} and ${H.formatIndian(info.high)}, midpoint is ${H.formatIndian(info.mid)}. The decision digit is ${info.decisionDigit} (${dir}).`;
        },
        renderSVG(st, core, H) {
          const info = this.roundInfo(st.val, st.unit);
          const x1 = 90, x2 = 590, y = 210;
          const px = x1 + ((st.val - info.low) / st.unit) * (x2 - x1);
          const mx = (x1 + x2) / 2;
          const targetX = info.decisionDigit >= 5 ? x2 : x1;
          return `
            <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--ml-sub)" stroke-width="3" />
            <line x1="${x1}" y1="${y - 14}" x2="${x1}" y2="${y + 14}" stroke="${info.rounded === info.low ? 'var(--ml-green)' : 'var(--ml-sub)'}" stroke-width="3" />
            <line x1="${mx}" y1="${y - 10}" x2="${mx}" y2="${y + 10}" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="4,3" />
            <line x1="${x2}" y1="${y - 14}" x2="${x2}" y2="${y + 14}" stroke="${info.rounded === info.high ? 'var(--ml-green)' : 'var(--ml-sub)'}" stroke-width="3" />
            <text x="${x1}" y="${y + 32}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">${H.formatIndian(info.low)}</text>
            <text x="${mx}" y="${y + 32}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ml-purple)">Mid: ${H.formatIndian(info.mid)}</text>
            <text x="${x2}" y="${y + 32}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">${H.formatIndian(info.high)}</text>
            <path d="M ${px} ${y - 18} Q ${(px + targetX) / 2} ${y - 72}, ${targetX} ${y - 18}" fill="none" stroke="var(--ml-green)" stroke-width="2.5" marker-end="url(#mlArr_green)" />
            ${H.svgPoint({ x: px, y }, H.formatIndian(st.val), 'var(--ml-orange)', '', true, { dx: 0, dy: -24 })}
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Number to Round</div>
              <input class="ml-input" type="number" min="0" max="999999999" value="${st.val}" onchange="MathLabCore.act('setVal', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Round to Nearest</div>
              ${[[1000, 'Thousand (1,000)'], [10000, 'Ten Thousand (10,000)'], [100000, 'Lakh (1,00,000)'], [1000000, 'Ten Lakh (10,00,000)'], [10000000, 'Crore (1,00,00,000)']].map(([u, lbl]) => `
                <button class="ml-btn ${st.unit === u ? 'active' : ''}" onclick="MathLabCore.act('unit', ${u})">${lbl}</button>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'setVal') {
            const p = H.parseIntSafe(val, 0, 999999999, st.val);
            if (!p.ok) return p.msg;
            st.val = p.val;
          } else if (name === 'unit') {
            st.unit = Number(val);
          }
        }
      },

      {
        id: '7.1.6',
        num: '1.6',
        shortTitle: 'Product Patterns',
        title: '1.6 Patterns in Products & Regrouping',
        explore: 'Discover why regrouping friendly pairs (2×50=100, 4×25=100, 8×125=1000) makes huge products effortless, and observe how many digits products have.',
        keyTerms: 'Associative Regrouping, Powers of 10, Product Digit Bounds.',
        instruction: 'Choose an NCERT regrouping product or adjust factors a, b, c to compare left-to-right vs regrouped steps.',
        initState() {
          return { a: 2, b: 1768, c: 50, grouped: true };
        },
        getReadout(st, H) {
          const prod = st.a * st.b * st.c;
          return [
            { cls: 'blue', text: `${st.a} × ${st.b} × ${st.c} = ${H.formatIndian(prod)}` },
            { cls: 'green', text: `Total Digits: ${String(prod).length}` }
          ];
        },
        getObservation(st, H) {
          const pair = st.a * st.c;
          return st.grouped
            ? `Regroup (${st.a} × ${st.c}) × ${st.b} = ${H.formatIndian(pair)} × ${H.formatIndian(st.b)} = ${H.formatIndian(pair * st.b)} — mental multiplication!`
            : `Multiplying left-to-right (${H.formatIndian(st.a * st.b)} × ${st.c}) is harder arithmetic, even though the product is identical!`;
        },
        renderStage(st, core, H) {
          const pair = st.a * st.c;
          const total = st.a * st.b * st.c;
          return `
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;">
                <div style="background:var(--ml-surface);padding:14px;border-radius:12px;border:1.5px solid ${!st.grouped ? 'var(--ml-orange)' : 'var(--ml-border-soft)'};">
                  <div style="font-size:0.74rem;font-weight:800;color:var(--ml-orange);margin-bottom:6px;">STANDARD ORDER</div>
                  <div style="font-family:var(--font-mono);font-size:0.9rem;">(${st.a} × ${st.b}) × ${st.c}</div>
                  <div style="font-family:var(--font-mono);font-size:0.86rem;color:var(--ml-sub);margin-top:4px;">= ${H.formatIndian(st.a * st.b)} × ${st.c}</div>
                  <div style="font-family:var(--font-mono);font-size:1.05rem;font-weight:800;margin-top:6px;">= ${H.formatIndian(total)}</div>
                </div>
                <div style="background:var(--ml-surface);padding:14px;border-radius:12px;border:1.5px solid ${st.grouped ? 'var(--ml-green)' : 'var(--ml-border-soft)'};">
                  <div style="font-size:0.74rem;font-weight:800;color:var(--ml-green);margin-bottom:6px;">FRIENDLY REGROUPING</div>
                  <div style="font-family:var(--font-mono);font-size:0.9rem;">(${st.a} × ${st.c}) × ${st.b}</div>
                  <div style="font-family:var(--font-mono);font-size:0.86rem;color:var(--ml-cyan);margin-top:4px;">= ${H.formatIndian(pair)} × ${st.b}</div>
                  <div style="font-family:var(--font-mono);font-size:1.05rem;font-weight:800;margin-top:6px;color:var(--ml-green);">= ${H.formatIndian(total)}</div>
                </div>
              </div>
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Digit-Count Property Check</strong>
                Multiplying ${String(st.a).length}-digit × ${String(st.b).length}-digit × ${String(st.c).length}-digit produces a <strong>${String(total).length}-digit number</strong>.
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Mental-Math Presets</div>
              <button class="ml-btn" onclick="MathLabCore.act('preset',[2,1768,50])">2 × 1768 × 50</button>
              <button class="ml-btn" onclick="MathLabCore.act('preset',[25,79,4])">25 × 79 × 4</button>
              <button class="ml-btn" onclick="MathLabCore.act('preset',[125,43,8])">125 × 43 × 8</button>
              <button class="ml-btn ${st.grouped ? 'active' : ''}" onclick="MathLabCore.act('toggleGrp',${!st.grouped})">Highlight Friendly Grouping</button>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Custom Factors (a × b × c)</div>
              <input class="ml-input" type="number" min="1" max="9999" value="${st.a}" onchange="MathLabCore.act('setA', this.value)">
              <input class="ml-input" type="number" min="1" max="99999" value="${st.b}" onchange="MathLabCore.act('setB', this.value)">
              <input class="ml-input" type="number" min="1" max="9999" value="${st.c}" onchange="MathLabCore.act('setC', this.value)">
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'preset') { st.a = val[0]; st.b = val[1]; st.c = val[2]; }
          else if (name === 'toggleGrp') st.grouped = !!val;
          else if (name === 'setA' || name === 'setB' || name === 'setC') {
            const p = H.parseIntSafe(val, 1, 99999, 1);
            if (!p.ok) return p.msg;
            if (name === 'setA') st.a = p.val;
            if (name === 'setB') st.b = p.val;
            if (name === 'setC') st.c = p.val;
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-1', Ch7_1);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_1;
})(typeof window !== 'undefined' ? window : globalThis);
