/**
 * Class 8 — Part II, Chapter 3 (8-10): Proportional Reasoning–2 (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules — Map RF Scale, Multi-Term Ratios (Paint/Angles), Pie Chart Angles & Inverse Proportion
 */
(function (global) {
  'use strict';

  const Ch8_10 = {
    num: 10, displayNum: 3, grade: 8, part: 2,
    title: 'Proportional Reasoning–2',
    subtitle: 'Decode map scales, mix 3-part ratios, construct proportional pie charts & explore inverse proportions',
    icon: '🥧',
    modules: [
      {
        id: '8.10.1', num: '3.1', shortTitle: 'Map RF Scale',
        title: '3.1 Map Scales & Representative Fractions (1 : Scale)',
        explore: 'On a map with scale 1 : 50,000, every 1 cm measured with a ruler corresponds to 50,000 cm = 500 m = 0.5 km on the ground!',
        keyTerms: 'Map Scale (1 : S), Ground Distance = Map cm × S.',
        instruction: 'Slide the measured map distance (cm) and select map scale S to compute actual ground kilometres.',
        initState() { return { mapCm: 6, scale: 50000 }; },
        groundKm(st) { return Number(((st.mapCm * st.scale) / 100000).toFixed(2)); },
        getReadout(st) {
          return [{ cls: 'blue', text: `${st.mapCm} cm on 1:${st.scale.toLocaleString()} map = ${this.groundKm(st)} km real distance` }];
        },
        getSteps(st) {
          const realCm = st.mapCm * st.scale;
          const realM = realCm / 100;
          const km = Number((realCm / 100000).toFixed(2));
          return [
            { title: '1. Multiply Map Distance by Scale Ratio', formula: `${st.mapCm} cm × ${st.scale.toLocaleString()} = ${realCm.toLocaleString()} cm`, sub: `Each 1 cm on the map equals ${st.scale.toLocaleString()} cm in reality.`, result: `${realM.toLocaleString()} m` },
            { title: '2. Convert Centimetres to Kilometres (÷ 100,000)', formula: `${realCm.toLocaleString()} ÷ 100,000 = ${km} km`, sub: 'Since 1 m = 100 cm and 1 km = 1000 m, 1 km = 100,000 cm.', result: `${km} km` }
          ];
        },
        getObservation(st) {
          return `${st.mapCm} × ${st.scale.toLocaleString()} = ${(st.mapCm * st.scale).toLocaleString()} cm = ${this.groundKm(st)} km (since 1 km = 1,00,000 cm)!`;
        },
        renderStage(st) {
          return `<div class="ml-box ml-box-blue" style="text-align:center;font-size:1.1rem;">Map Distance: <strong>${st.mapCm} cm</strong> × ${st.scale.toLocaleString()} ÷ 1,00,000 = <strong>${this.groundKm(st)} km</strong></div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Map Distance = ${st.mapCm} cm<input type="range" min="1" max="20" value="${st.mapCm}" oninput="MathLabCore.act('mapCm',this.value)"></label>
              <button class="ml-btn ${st.scale === 50000 ? 'active' : ''}" onclick="MathLabCore.act('scale',50000)">1 : 50,000 (0.5 km/cm)</button>
              <button class="ml-btn ${st.scale === 100000 ? 'active' : ''}" onclick="MathLabCore.act('scale',100000)">1 : 1,00,000 (1 km/cm)</button>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.10.2', num: '3.2', shortTitle: '3-Term Ratios',
        title: '3.2 Multi-Term Ratios (Paint 2 : 3 : 5 & Triangle Angles 1 : 3 : 5)',
        explore: 'Extend 2-term ratios to 3 ingredients: NCERT Concrete & Purple Paint (2 : 3 : 5 across Red : Blue : White) or splitting 180° triangle angles in ratio 1 : 3 : 5!',
        keyTerms: 'Three-Term Ratio (a : b : c), Total Parts (a + b + c).',
        instruction: 'Adjust total mixture litres OR switch to the 1 : 3 : 5 triangle-angles experiment!',
        initState() { return { mode: 'paint', totalMl: 50 }; },
        getReadout(st) {
          if (st.mode === 'angles') return [{ cls: 'purple', text: '1 : 3 : 5 of 180° → 20°, 60°, 100°' }];
          const u = st.totalMl / 10;
          return [{ cls: 'blue', text: `Red ${2 * u} ml : Blue ${3 * u} ml : White ${5 * u} ml` }];
        },
        getObservation(st) {
          if (st.mode === 'angles') return 'Total ratio parts = 1 + 3 + 5 = 9. Since 180° ÷ 9 = 20°, angles measure 20°, 60°, 100°!';
          const u = st.totalMl / 10;
          return `2 + 3 + 5 = 10 parts. Each part is ${u} ml, keeping exact shade Red:Blue:White = 2:3:5!`;
        },
        renderStage(st) {
          if (st.mode === 'angles') {
            return `<div class="ml-box ml-box-purple">Sum = 180° across 9 parts (20° each) → <strong>∠1 = 20°, ∠2 = 60°, ∠3 = 100°</strong> (Obtuse triangle!)</div>`;
          }
          const u = st.totalMl / 10;
          return `<div class="ml-box ml-box-blue">Red (2/10): <strong>${2 * u} ml</strong> &nbsp;|&nbsp; Blue (3/10): <strong>${3 * u} ml</strong> &nbsp;|&nbsp; White (5/10): <strong>${5 * u} ml</strong></div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.mode === 'paint' ? 'active' : ''}" onclick="MathLabCore.act('mode','paint')">Purple Paint (2:3:5)</button>
              <button class="ml-btn ${st.mode === 'angles' ? 'active' : ''}" onclick="MathLabCore.act('mode','angles')">Triangle Angles (1:3:5)</button>
              ${st.mode === 'paint' ? `<label style="font-size:0.75rem;margin-top:6px;">Total Paint = ${st.totalMl} ml<input type="range" min="10" max="200" step="10" value="${st.totalMl}" oninput="MathLabCore.act('totalMl',this.value)"></label>` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          else st.totalMl = Number(val);
        }
      },

      {
        id: '8.10.3', num: '3.3', shortTitle: 'Slice of the Pie',
        title: '3.3 Interactive Pie Chart: Converting Ratios to Central Angles (360°)',
        explore: 'Each sector angle equals (Category Count / Total Count) × 360° — watch the pie slices adjust automatically as votes change!',
        keyTerms: 'Central Angle (360°), Sector Proportion, Pie Chart.',
        instruction: 'Adjust favourite-season votes (Rainy, Winter, Summer) to inspect exact degrees out of 360°.',
        initState() { return { rainy: 150, winter: 120, summer: 90 }; },
        getReadout(st) {
          const tot = st.rainy + st.winter + st.summer;
          const deg = v => Math.round((v / tot) * 360);
          return [{ cls: 'blue', text: `Total=${tot} → Rainy ${deg(st.rainy)}°, Winter ${deg(st.winter)}°, Summer ${deg(st.summer)}°` }];
        },
        getObservation(st) {
          const tot = st.rainy + st.winter + st.summer;
          return `Every slice takes (count / ${tot}) × 360°. All central angles ALWAYS add up to 360°!`;
        },
        renderSVG(st) {
          const vals = [
            { lbl: 'Rainy', v: st.rainy, col: 'var(--ml-blue)' },
            { lbl: 'Winter', v: st.winter, col: 'var(--ml-purple)' },
            { lbl: 'Summer', v: st.summer, col: 'var(--ml-orange)' }
          ];
          const tot = vals.reduce((s, x) => s + x.v, 0) || 1;
          const cx = 260, cy = 210, r = 135;
          let ang = -Math.PI / 2, out = '';
          vals.forEach((item, idx) => {
            const slice = (item.v / tot) * Math.PI * 2;
            const end = ang + slice;
            const x1 = cx + r * Math.cos(ang), y1 = cy + r * Math.sin(ang);
            const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
            const large = slice > Math.PI ? 1 : 0;
            out += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${item.col}" fill-opacity="0.72" stroke="var(--ml-ink)" stroke-width="1.5" />`;
            out += `<rect x="440" y="${120 + idx * 44}" width="16" height="16" fill="${item.col}" /><text x="466" y="${133 + idx * 44}" font-size="13" font-weight="800" fill="var(--ml-ink)">${item.lbl}: ${item.v} (${Math.round((item.v / tot) * 360)}°)</text>`;
            ang = end;
          });
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Rainy Votes = ${st.rainy}<input type="range" min="30" max="240" step="10" value="${st.rainy}" oninput="MathLabCore.act('rainy',this.value)"></label>
              <label style="font-size:0.75rem;">Winter Votes = ${st.winter}<input type="range" min="30" max="240" step="10" value="${st.winter}" oninput="MathLabCore.act('winter',this.value)"></label>
              <label style="font-size:0.75rem;">Summer Votes = ${st.summer}<input type="range" min="30" max="240" step="10" value="${st.summer}" oninput="MathLabCore.act('summer',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); }
      },

      {
        id: '8.10.4', num: '3.4', shortTitle: 'Inverse Proportion',
        title: '3.4 Inverse Proportion: Speed × Time = Constant Distance (x·y = k)',
        explore: 'In NCERT’s Lucknow–Kanpur trip (90 km), riding at 30 km/h takes 3 hours — doubling speed to 60 km/h HALVES time to 1.5 hours because Speed × Time stays 90!',
        keyTerms: 'Inverse Proportion (x × y = constant k), Hyperbolic Tradeoff.',
        instruction: 'Adjust travel speed v (15 to 90 km/h) and verify Speed × Time always stays 90 km.',
        initState() { return { speed: 45 }; },
        getReadout(st) {
          const hrs = Number((90 / st.speed).toFixed(2));
          return [{ cls: 'orange', text: `${st.speed} km/h × ${hrs} hrs = 90 km Constant!` }];
        },
        getSteps(st) {
          const hrs = Number((90 / st.speed).toFixed(2));
          return [
            { title: '1. Apply Inverse Proportion Constant Product', formula: `Speed × Time = Distance = 90 km (x · y = k)`, sub: 'Fixing total distance forces Speed and Time to vary inversely!', result: `k = 90 km` },
            { title: '2. Solve for Time at Current Speed', formula: `Time = 90 ÷ ${st.speed} = ${hrs} hr(s)`, sub: `Doubling speed halves travel time cleanly while keeping product = 90!`, result: `${hrs} hrs` }
          ];
        },
        getObservation(st) {
          return `As Speed increases to ${st.speed} km/h, Time shrinks proportionally to ${(90 / st.speed).toFixed(2)} hours so Speed × Time remains invariant (90)!`;
        },
        renderStage(st) {
          return `<div class="ml-box ml-box-orange">Trip Distance = <strong>90 km</strong> &nbsp;|&nbsp; At <strong>${st.speed} km/h</strong> → Travel Time = <strong>${(90 / st.speed).toFixed(2)} hours</strong></div>`;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Speed = ${st.speed} km/h<input type="range" min="15" max="90" step="5" value="${st.speed}" oninput="MathLabCore.act('speed',this.value)"></label></div>`;
        },
        action(st, name, val) { st.speed = Number(val); }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-10', Ch8_10);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_10;
})(typeof window !== 'undefined' ? window : globalThis);
