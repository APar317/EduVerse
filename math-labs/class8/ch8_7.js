/**
 * Class 8 — Part I, Chapter 7: Proportional Reasoning–1 (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules — Similar Image Scaling, Ratio Simplification & Kesang Lemonade, Cross-Multiplication & Sharing
 */
(function (global) {
  'use strict';

  function isProportional(a, b, c, d) {
    return a * d === b * c;
  }

  const Ch8_7 = {
    num: 7, displayNum: 7, grade: 8, part: 1,
    title: 'Proportional Reasoning–1',
    subtitle: 'Scale shapes proportionally without distortion, simplify ratios, solve mixtures & share in ratios',
    icon: '📐',
    isProportional,
    modules: [
      {
        id: '8.7.1', num: '7.1', shortTitle: 'Observing Similarity',
        title: '7.1 Proportional Image Scaling vs Distorted Stretching',
        explore: 'When enlarging a photo (Width : Height = 4 : 3), scaling BOTH dimensions by the same multiplier preserves shape similarity—changing only one stretches or squashes it!',
        keyTerms: 'Proportional Change, Constant Aspect Ratio (W : H), Distortion.',
        instruction: 'Use Proportional Scale k OR stretch Width/Height independently to observe when the shape stays mathematically similar.',
        initState() { return { origW: 4, origH: 3, newW: 8, newH: 6 }; },
        getReadout(st) {
          const prop = isProportional(st.origW, st.origH, st.newW, st.newH);
          return [
            { cls: 'blue', text: `Original: ${st.origW} : ${st.origH}` },
            { cls: prop ? 'green' : 'rose', text: `New: ${st.newW} : ${st.newH} (${prop ? 'Similar ✓' : 'Distorted!'})` }
          ];
        },
        getObservation(st) {
          const prop = isProportional(st.origW, st.origH, st.newW, st.newH);
          return prop
            ? `Cross-products match (${st.origW}×${st.newH} = ${st.origH}×${st.newW} = ${st.origW * st.newH}): true proportional scaling!`
            : `Ratios differ (${st.origW}/${st.origH} vs ${st.newW}/${st.newH}) — the image appears stretched horizontally or vertically!`;
        },
        renderSVG(st) {
          const px = 22;
          const prop = isProportional(st.origW, st.origH, st.newW, st.newH);
          const col = prop ? 'var(--ml-green)' : 'var(--ml-rose)';
          return `
            <rect x="60" y="130" width="${st.origW * px}" height="${st.origH * px}" rx="6" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
            <circle cx="${60 + (st.origW * px) / 2}" cy="${130 + (st.origH * px) / 2}" r="14" fill="var(--ml-blue)" />
            <text x="60" y="250" font-size="12" font-weight="800" fill="var(--ml-blue)">Original (${st.origW} × ${st.origH})</text>
            <rect x="260" y="70" width="${st.newW * px}" height="${st.newH * px}" rx="8" fill="${prop ? 'var(--ml-green-soft)' : 'var(--ml-rose-soft)'}" stroke="${col}" stroke-width="2.8" />
            <ellipse cx="${260 + (st.newW * px) / 2}" cy="${70 + (st.newH * px) / 2}" rx="${(st.newW / st.origW) * 14}" ry="${(st.newH / st.origH) * 14}" fill="${col}" />
            <text x="260" y="340" font-size="12.5" font-weight="800" fill="${col}">Scaled (${st.newW} × ${st.newH}) — ${prop ? 'Proportional' : 'Distorted'}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">New Width = ${st.newW}<input type="range" min="2" max="14" value="${st.newW}" oninput="MathLabCore.act('newW',this.value)"></label>
              <label style="font-size:0.75rem;">New Height = ${st.newH}<input type="range" min="2" max="10" value="${st.newH}" oninput="MathLabCore.act('newH',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('scale',2)">2× Proportional (8 × 6)</button>
              <button class="ml-btn" onclick="MathLabCore.act('scale',3)">3× Proportional (12 × 9)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'scale') { st.newW = st.origW * Number(val); st.newH = st.origH * Number(val); }
          else st[name] = Number(val);
        }
      },

      {
        id: '8.7.2', num: '7.2', shortTitle: 'Ratios & Mixtures',
        title: '7.2 Ratios in Simplest Form & Kesang’s Lemonade Concentration',
        explore: 'Compare ratio sweetness: 6 glasses with 10 spoons of sugar vs 18 glasses with 30 spoons — simplifying BOTH by HCF proves identical taste!',
        keyTerms: 'Ratio (a : b), Simplest Form (Divide by HCF), Proportion (::).',
        instruction: 'Adjust batch 2 glasses & sugar spoons to match batch 1’s 6 : 10 (= 3 : 5) concentration!',
        initState() { return { g2: 18, s2: 30 }; },
        getReadout(st, H) {
          const g = H.gcd(st.g2, st.s2);
          const simp = `${st.g2 / g} : ${st.s2 / g}`;
          const same = simp === '3 : 5';
          return [
            { cls: 'blue', text: `Batch 1 Simplest: 3 : 5` },
            { cls: same ? 'green' : 'orange', text: `Batch 2 Simplest: ${simp} (${same ? 'Same Sweetness ✓' : st.s2 / st.g2 > 10 / 6 ? 'Sweeter' : 'Less Sweet'})` }
          ];
        },
        getObservation(st, H) {
          const g = H.gcd(st.g2, st.s2);
          return `Dividing ${st.g2} : ${st.s2} by HCF (${g}) simplifies to ${st.g2 / g} : ${st.s2 / g}. Unit sugar = ${(st.s2 / st.g2).toFixed(2)} spoons/glass vs Batch 1's 1.67!`;
        },
        renderStage(st, core, H) {
          const g = H.gcd(st.g2, st.s2);
          return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Kesang's Reference Batch</strong>
                <div>6 glasses : 10 spoons sugar</div>
                <div style="font-weight:800;margin-top:4px;">Simplest: 3 : 5 (1.67/glass)</div>
              </div>
              <div class="ml-box ml-box-orange">
                <strong class="ml-box-lbl">Your Test Batch</strong>
                <div>${st.g2} glasses : ${st.s2} spoons sugar</div>
                <div style="font-weight:800;margin-top:4px;">Simplest: ${st.g2 / g} : ${st.s2 / g} (${(st.s2 / st.g2).toFixed(2)}/glass)</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Glasses = ${st.g2}<input type="range" min="3" max="24" value="${st.g2}" oninput="MathLabCore.act('g2',this.value)"></label>
              <label style="font-size:0.75rem;">Sugar Spoons = ${st.s2}<input type="range" min="3" max="40" value="${st.s2}" oninput="MathLabCore.act('s2',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.7.3', num: '7.3', shortTitle: 'Unitary Solver',
        title: '7.3 Unitary Scaling & Cross-Multiplication Problems',
        explore: 'Solve NCERT scenarios: mid-day meal rice for 120 → N students, and constant-speed car distance over varying hours!',
        keyTerms: 'Unitary Rate (Per 1 Student / Per 1 Minute), Direct Scaling.',
        instruction: 'Adjust student count N (default 80 for 120 students : 15 kg rice) to compute exact proportional food needed.',
        initState() { return { students: 80 }; },
        getReadout(st) {
          const kg = (st.students * 15) / 120;
          return [{ cls: 'blue', text: `120 students : 15 kg :: ${st.students} students : ${kg} kg` }];
        },
        getSteps(st) {
          const perStudent = 15 / 120;
          const kg = Number((st.students * perStudent).toFixed(2));
          return [
            { title: '1. Find Constant Unit Ratio (Per 1 Student)', formula: `15 kg ÷ 120 students = ${perStudent} kg/student (= 1/8 kg)`, sub: 'Direct proportion preserves a constant ratio between corresponding quantities.', result: `1/8 kg/pupil` },
            { title: '2. Scale to Current Group Size', formula: `${st.students} × (15 ÷ 120) = ${kg} kg`, sub: 'Check cross-product: 120 × ' + kg + ' == 15 × ' + st.students + '.', result: `${kg} kg` }
          ];
        },
        getObservation(st) {
          return `1 student eats 15 ÷ 120 = 0.125 kg (125 g). Multiplying 0.125 kg × ${st.students} students = ${(st.students * 15) / 120} kg!`;
        },
        renderStage(st) {
          const kg = (st.students * 15) / 120;
          return `
            <div class="ml-box ml-box-green">
              <strong class="ml-box-lbl">School Mid-Day Meal Proportion</strong>
              <div>Reference Rate: <strong>15 kg ÷ 120 students = 125 g/student</strong></div>
              <div style="margin-top:6px;font-size:1.1rem;">For <strong>${st.students} students</strong>: ${st.students} × 0.125 kg = <strong>${kg} kg rice</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Students Present = ${st.students}<input type="range" min="20" max="200" step="10" value="${st.students}" oninput="MathLabCore.act('students',this.value)"></label></div>`;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.7.4', num: '7.4', shortTitle: 'Unequal Sharing',
        title: '7.4 Sharing Unequally in a Given Ratio (Parts of Whole)',
        explore: 'Divide a total quantity (say ₹1,000 or a 60 ft length) in ratio p : q by counting total equal shares (p + q)!',
        keyTerms: 'Total Parts (p + q), Share Multiplier.',
        instruction: 'Adjust Ratio parts p : q and Total Quantity T to watch each share scale cleanly.',
        initState() { return { p: 3, q: 2, total: 500 }; },
        getReadout(st) {
          const unit = st.total / (st.p + st.q);
          return [
            { cls: 'blue', text: `Share A (${st.p} parts) = ${Math.round(st.p * unit * 10) / 10}` },
            { cls: 'orange', text: `Share B (${st.q} parts) = ${Math.round(st.q * unit * 10) / 10}` }
          ];
        },
        getSteps(st) {
          const totParts = st.p + st.q;
          const unit = Number((st.total / totParts).toFixed(2));
          const sA = Number((st.p * unit).toFixed(2)), sB = Number((st.q * unit).toFixed(2));
          return [
            { title: '1. Add All Ratio Parts to Find Total Parts', formula: `${st.p} + ${st.q} = ${totParts} equal parts`, sub: `Entire total ${st.total} splits uniformly into ${totParts} equal units.`, result: `${totParts} parts` },
            { title: '2. Value of 1 Part & Individual Shares', formula: `1 part = ${st.total} ÷ ${totParts} = ${unit} → A=${sA}, B=${sB}`, sub: `Sum check: ${sA} + ${sB} = ${Number((sA + sB).toFixed(2))}.`, result: `${sA} : ${sB}` }
          ];
        },
        getObservation(st) {
          const unit = st.total / (st.p + st.q);
          return `Total parts = ${st.p} + ${st.q} = ${st.p + st.q}. Each part = ${st.total} ÷ ${st.p + st.q} = ${unit.toFixed(2).replace(/\.00$/, '')}!`;
        },
        renderSVG(st) {
          const wA = (st.p / (st.p + st.q)) * 520, wB = (st.q / (st.p + st.q)) * 520;
          const unit = st.total / (st.p + st.q);
          return `
            <rect x="80" y="160" width="${wA}" height="56" rx="6" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
            <rect x="${80 + wA}" y="160" width="${wB}" height="56" rx="6" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.5" />
            <text x="${80 + wA / 2}" y="193" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ml-blue)">${st.p} parts = ${(st.p * unit).toFixed(1).replace(/\.0$/, '')}</text>
            <text x="${80 + wA + wB / 2}" y="193" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ml-orange)">${st.q} parts = ${(st.q * unit).toFixed(1).replace(/\.0$/, '')}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">p = ${st.p}<input type="range" min="1" max="8" value="${st.p}" oninput="MathLabCore.act('p',this.value)"></label>
              <label style="font-size:0.75rem;">q = ${st.q}<input type="range" min="1" max="8" value="${st.q}" oninput="MathLabCore.act('q',this.value)"></label>
              <label style="font-size:0.75rem;">Total = ${st.total}<input type="range" min="100" max="1000" step="50" value="${st.total}" oninput="MathLabCore.act('total',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-7', Ch8_7);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_7;
})(typeof window !== 'undefined' ? window : globalThis);
