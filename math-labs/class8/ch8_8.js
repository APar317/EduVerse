/**
 * Class 8 — Part II, Chapter 1 (8-8): Fractions in Disguise (NCERT Ganita Prakash)
 * 4 Interactive Percentage Simulation Modules — 100-Grid Bridges, Finding Whole from % Part, Discounts & +p%/−p% Asymmetric Effect
 */
(function (global) {
  'use strict';

  const Ch8_8 = {
    num: 8, displayNum: 1, grade: 8, part: 2,
    title: 'Fractions in Disguise',
    subtitle: 'See percentages as fractions out of 100, find whole quantities, apply discounts & test +p% vs −p%',
    icon: '💯',
    modules: [
      {
        id: '8.8.1', num: '1.1', shortTitle: 'Percent 100-Grid',
        title: '1.1 Percentages as Fractions in Disguise (Out of 100)',
        explore: 'Per cent literally means "out of 100". Shading k squares on a 10×10 grid shows Percentage (k%), Decimal (k/100), and Simplest Fraction side by side!',
        keyTerms: 'Per Cent (%), Decimal Equivalent, Lowest Fraction.',
        instruction: 'Adjust shaded percentage k% (0 to 100) or choose common benchmark fractions like 3/4 (75%) and 2/5 (40%).',
        initState() { return { pct: 75 }; },
        getReadout(st, H) {
          const s = H.simplifyFrac(st.pct, 100);
          return [
            { cls: 'blue', text: `${st.pct}% = ${st.pct}/100` },
            { cls: 'green', text: `Simplest: ${s.n}${s.d > 1 ? '/' + s.d : ''}` },
            { cls: 'purple', text: `Decimal: ${(st.pct / 100).toFixed(2)}` }
          ];
        },
        getObservation(st, H) {
          const s = H.simplifyFrac(st.pct, 100);
          return `${st.pct}% means ${st.pct} out of 100 parts, simplifying cleanly to ${s.n}/${s.d} and decimal ${(st.pct / 100).toFixed(2)}.`;
        },
        renderSVG(st) {
          const sz = 24, x0 = 220, y0 = 85;
          let out = '';
          for (let r = 0; r < 10; r++) {
            for (let c = 0; c < 10; c++) {
              const idx = r * 10 + c;
              out += `<rect x="${x0 + c * sz}" y="${y0 + r * sz}" width="${sz - 1}" height="${sz - 1}" rx="2"
                fill="${idx < st.pct ? 'var(--ml-blue)' : 'var(--ml-surface)'}" fill-opacity="${idx < st.pct ? 0.78 : 0.7}" stroke="var(--ml-border)" />`;
            }
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Percent = ${st.pct}%<input type="range" min="0" max="100" step="5" value="${st.pct}" oninput="MathLabCore.act('pct',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('pct',25)">1/4 = 25%</button>
              <button class="ml-btn" onclick="MathLabCore.act('pct',40)">2/5 = 40%</button>
              <button class="ml-btn" onclick="MathLabCore.act('pct',75)">3/4 = 75%</button>
            </div>
          `;
        },
        action(st, name, val) { st.pct = Number(val); }
      },

      {
        id: '8.8.2', num: '1.2', shortTitle: 'Part → Whole (%)',
        title: '1.2 Cyclist Delhi–Agra: Finding the Whole from a % Part',
        explore: 'If 40% of the Delhi–Agra trip equals 92 km covered so far, how long is the ENTIRE journey (100%) and how many km remain?',
        keyTerms: 'Percentage Part, Whole Quantity (100%), Complement (100% − p%).',
        instruction: 'Adjust completed percentage p% and covered distance d to solve Total = d × (100 / p) visually along the trip bar.',
        initState() { return { pct: 40, covered: 92 }; },
        getReadout(st) {
          const total = Math.round((st.covered * 100) / st.pct * 10) / 10;
          const rem = Math.round((total - st.covered) * 10) / 10;
          return [
            { cls: 'blue', text: `Total 100% Trip = ${total} km` },
            { cls: 'orange', text: `Remaining (${100 - st.pct}%) = ${rem} km` }
          ];
        },
        getSteps(st) {
          const onePct = st.covered / st.pct;
          const total = Math.round(onePct * 100);
          const rem = total - st.covered;
          return [
            { title: '1. Find 1% Unit Value Using Known Part', formula: `${st.pct}% = ${st.covered} km  ⇒  1% = ${st.covered} ÷ ${st.pct} = ${onePct.toFixed(2)} km`, sub: 'Percentage problems reverse cleanly via the unitary 1% value!', result: `1% = ${onePct.toFixed(2)} km` },
            { title: '2. Scale to 100% Whole & Remainder', formula: `100% = ${total} km  |  Remaining (${100 - st.pct}%) = ${rem} km`, sub: `Verify: ${st.pct}% of ${total} = ${Math.round((st.pct / 100) * total)}.`, result: `Total = ${total} km` }
          ];
        },
        getObservation(st) {
          const total = Math.round((st.covered * 100) / st.pct * 10) / 10;
          return `Since ${st.pct}% = ${st.covered} km, 1% = ${(st.covered / st.pct).toFixed(2)} km, so 100% Whole = ${total} km (remaining: ${Math.round((total - st.covered) * 10) / 10} km)!`;
        },
        renderSVG(st) {
          const w = 520, covW = (st.pct / 100) * w;
          const total = Math.round((st.covered * 100) / st.pct * 10) / 10;
          return `
            <rect x="80" y="165" width="${covW}" height="54" rx="6" fill="var(--ml-green-soft)" stroke="var(--ml-green)" stroke-width="2.5" />
            <rect x="${80 + covW}" y="165" width="${w - covW}" height="54" rx="6" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.5" />
            <text x="${80 + covW / 2}" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-green)">${st.pct}% = ${st.covered} km</text>
            <text x="${80 + covW + (w - covW) / 2}" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-orange)">${100 - st.pct}% Left (${Math.round((total - st.covered) * 10) / 10} km)</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Completed % = ${st.pct}%<input type="range" min="10" max="90" step="5" value="${st.pct}" oninput="MathLabCore.act('pct',this.value)"></label>
              <label style="font-size:0.75rem;">Covered Distance (km)<input class="ml-input" type="number" min="1" max="1000" value="${st.covered}" onchange="MathLabCore.act('covered',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.8.3', num: '1.3', shortTitle: 'Discounts & Profit',
        title: '1.3 Marked Price, Discounts & Profit / Loss Percentages',
        explore: 'Apply percentage discounts ("Mega Sale 25% off!") directly as fractional scaling: Paying (100 − d)% = multiplying Marked Price by (1 − d/100)!',
        keyTerms: 'Marked Price (MP), Discount %, Selling Price (SP), Fractional Multiplier.',
        instruction: 'Adjust Marked Price MP and Discount % to compare savings against discounted multiplier.',
        initState() { return { mp: 1200, disc: 25 }; },
        getReadout(st) {
          const saved = (st.mp * st.disc) / 100;
          return [
            { cls: 'orange', text: `Discount Saved = ₹${saved}` },
            { cls: 'green', text: `Final Sale Price = ₹${st.mp - saved}` }
          ];
        },
        getSteps(st) {
          const saved = Number(((st.mp * st.disc) / 100).toFixed(2));
          const sp = Number((st.mp - saved).toFixed(2));
          return [
            { title: '1. Calculate Discount Amount on Marked Price', formula: `Discount = (${st.disc} / 100) × ₹${st.mp} = ₹${saved}`, sub: `Discounts always apply to Marked Price (MP), never Selling Price.`, result: `−₹${saved}` },
            { title: '2. Subtract From Marked Price', formula: `Sale Price = ₹${st.mp} − ₹${saved} = ₹${sp}`, sub: `Equivalently pay (100 − ${st.disc})% = ${100 - st.disc}% of MP.`, result: `₹${sp}` }
          ];
        },
        getObservation(st) {
          return `${st.disc}% off ₹${st.mp} saves ₹${(st.mp * st.disc) / 100}, leaving ${100 - st.disc}% to pay = ₹${st.mp * (1 - st.disc / 100)}!`;
        },
        renderStage(st) {
          const saved = (st.mp * st.disc) / 100;
          return `<div class="ml-box ml-box-green">Marked Price: <strong>₹${st.mp}</strong> − ${st.disc}% (₹${saved}) = Final Price <strong>₹${st.mp - saved}</strong> (Multiplier ×${((100 - st.disc) / 100).toFixed(2)})</div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Marked Price ₹${st.mp}<input type="range" min="200" max="3000" step="100" value="${st.mp}" oninput="MathLabCore.act('mp',this.value)"></label>
              <label style="font-size:0.75rem;">Discount = ${st.disc}%<input type="range" min="5" max="60" step="5" value="${st.disc}" oninput="MathLabCore.act('disc',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.8.4', num: '1.4', shortTitle: '+p% then −p% Myth',
        title: '1.4 Sequential % Change: Why +20% Followed by −20% Shrinks!',
        explore: 'Challenge a classic misconception: raising ₹100 by +p% gives ₹(100+p), so lowering by −p% subtracts p% of the LARGER amount — ending STRICTLY below ₹100!',
        keyTerms: 'Base Shift, Sequential Multipliers (1 + p)(1 − p) = 1 − p².',
        instruction: 'Adjust p% and observe why reversing the percentage change drops below the original base.',
        initState() { return { base: 100, p: 20 }; },
        finalVal(st) { return Number((st.base * (1 + st.p / 100) * (1 - st.p / 100)).toFixed(2)); },
        getReadout(st) {
          const fin = this.finalVal(st);
          return [{ cls: 'rose', text: `Start ₹${st.base} → +${st.p}% → −${st.p}% = ₹${fin} (Net −${((st.base - fin) / st.base * 100).toFixed(2)}%)` }];
        },
        getObservation(st) {
          const mid = st.base * (1 + st.p / 100);
          return `First +${st.p}% raises ${st.base} to ${mid}. Then −${st.p}% takes ${st.p}% of ${mid} (= ${(mid * st.p / 100).toFixed(1)}), dropping to ${this.finalVal(st)} — ALWAYS lower than ${st.base}!`;
        },
        renderStage(st) {
          const mid = Number((st.base * (1 + st.p / 100)).toFixed(2));
          const fin = this.finalVal(st);
          return `
            <div class="ml-box ml-box-purple" style="text-align:center;">
              ₹${st.base} &nbsp;—(+${st.p}%)→&nbsp; ₹${mid} &nbsp;—(−${st.p}%)→&nbsp; <strong style="color:var(--ml-rose);">₹${fin}</strong>
            </div>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Step Change p = ${st.p}%<input type="range" min="10" max="50" step="5" value="${st.p}" oninput="MathLabCore.act('p',this.value)"></label></div>`;
        },
        action(st, name, val) { st[name] = Number(val); }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-8', Ch8_8);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_8;
})(typeof window !== 'undefined' ? window : globalThis);
