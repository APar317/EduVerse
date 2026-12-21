/**
 * Class 9 — Part I, Chapter 6: Measuring Space – Perimeter and Area (NCERT Ganita Manjari)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function heronArea(a, b, c) {
    if (a + b <= c || a + c <= b || b + c <= a) return null;
    const s = (a + b + c) / 2;
    return { s, area: Math.round(Math.sqrt(s * (s - a) * (s - b) * (s - c)) * 100) / 100 };
  }

  function lShapeMetrics(w1, h1, w2, h2) {
    const area = w1 * h1 + w2 * h2;
    const perim = 2 * (w1 + w2 + Math.max(h1, h2));
    return { area, perim };
  }

  const Ch9_6 = {
    num: 6, displayNum: 6, grade: 9, part: 1,
    title: 'Measuring Space – Perimeter and Area',
    subtitle: 'Compare equal-perimeter shapes, apply Heron’s formula, construct composite shapes & convert units',
    icon: '📐',
    heronArea, lShapeMetrics,
    modules: [
      {
        id: '9.6.1', num: '6.1', shortTitle: 'Equal Perimeter',
        title: '6.1 Fixed Perimeter Shapes: Why Area Changes!',
        explore: 'With a fixed loop of 24 m fencing (Length + Breadth = 12 m), changing L and B drastically changes enclosed area — peaking at a 6×6 square (36 m²)!',
        realWorld: 'Farmers and enclosure builders maximize paddock area using a fixed length of fencing.',
        keyTerms: 'Fixed Perimeter (2(L+B) = 24), Variable Area (L×B), Square Maximum.',
        instruction: 'Slide Length L from 1 m to 11 m while Perimeter stays locked at 24 m.',
        initState() { return { l: 9 }; },
        getReadout(st) {
          const b = 12 - st.l;
          return [
            { cls: 'blue', text: `L = ${st.l} m, B = ${b} m` },
            { cls: 'orange', text: `Perimeter = 24 m (Fixed)` },
            { cls: 'green', text: `Area = ${st.l * b} m²` }
          ];
        },
        getSteps(st) {
          const b = 12 - st.l, area = st.l * b;
          return [
            { title: '1. Solve Breadth From Fixed Perimeter (P = 24 m)', formula: `2(L + B) = 24  ⇒  L + B = 12  ⇒  B = 12 − ${st.l} = ${b} m`, sub: 'Increasing length forces breadth to shrink by the exact same amount.', result: `B = ${b} m` },
            { title: '2. Calculate Enclosed Area (L × B)', formula: `Area = ${st.l} × ${b} = ${area} m²   (Max at 6×6 Square = 36 m²)`, sub: st.l === b ? 'Exact Square (6 × 6) achieves maximum possible area!' : 'Shapes with identical perimeter can hold vastly different areas!', result: `Area = ${area} m²` }
          ];
        },
        getObservation(st) {
          const b = 12 - st.l;
          return `2×(${st.l} + ${b}) = 24 m always, yet Area = ${st.l} × ${b} = ${st.l * b} m². Notice area grows largest when L = B = 6 m (36 m²)!`;
        },
        renderSVG(st) {
          const b = 12 - st.l, sc = 24;
          const rw = st.l * sc, rh = b * sc;
          const x0 = 340 - rw / 2, y0 = 200 - rh / 2;
          return `
            <rect x="${x0}" y="${y0}" width="${rw}" height="${rh}" fill="var(--ml-blue)" fill-opacity="0.22" stroke="var(--ml-blue)" stroke-width="3" />
            <text x="340" y="${y0 - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-cyan)">L = ${st.l} m</text>
            <text x="${x0 + rw + 14}" y="204" font-size="13" font-weight="800" fill="var(--ml-orange)">B = ${b} m</text>
            <text x="340" y="206" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ml-green)">Area = ${st.l * b} m²</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Length L (Perimeter = 24 m)</span><span class="ml-ctrl-val">${st.l} m</span></div>
              <input class="ml-slider" type="range" aria-label="Length L" min="1" max="11" value="${st.l}" oninput="MathLabCore.act('l',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st.l = Number(val); },
        challenge: {
          prompt: 'Find Length L (with Perimeter locked at 24 m) that encloses the MAXIMUM possible rectangular area!',
          type: 'state',
          hint: 'A rectangle with fixed perimeter encloses the maximum area when Length equals Breadth!',
          verify(st) {
            return st.l === 6
              ? { ok: true, msg: 'Exact! A 6 m × 6 m square yields maximum area = 36 m² for 24 m fencing.' }
              : { ok: false, msg: `Currently Area = ${st.l * (12 - st.l)} m². You can enclose more!` };
          }
        }
      },

      {
        id: '9.6.2', num: '6.2', shortTitle: 'Heron’s Formula',
        title: '6.2 Triangle Area via Heron’s Formula √(s(s−a)(s−b)(s−c))',
        explore: 'When only the three side lengths a, b, c of a triangle are known (without height), compute semi-perimeter s = (a+b+c)/2 and Area = √(s(s−a)(s−b)(s−c)).',
        realWorld: 'Land surveyors compute irregular triangular plot areas simply by chaining the 3 boundary sides.',
        keyTerms: 'Semi-Perimeter s = (a+b+c)/2, Heron’s Formula.',
        instruction: 'Adjust sides a, b, c to inspect semi-perimeter s and exact Heron area.',
        initState() { return { a: 5, b: 6, c: 7 }; },
        getReadout(st) {
          const r = heronArea(st.a, st.b, st.c);
          return r
            ? [{ cls: 'blue', text: `s = ${r.s} cm` }, { cls: 'green', text: `Area = ${r.area} cm²` }]
            : [{ cls: 'rose', text: 'Invalid Triangle Sides!' }];
        },
        getSteps(st) {
          const r = heronArea(st.a, st.b, st.c);
          if (!r) return [{ title: 'Triangle Inequality Check', formula: 'a + b > c', sub: 'Two sides must sum strictly greater than the 3rd side.', result: 'Invalid' }];
          const prod = (r.s * (r.s - st.a) * (r.s - st.b) * (r.s - st.c)).toFixed(2);
          return [
            { title: 'Compute Semi-Perimeter s', formula: 's = (a + b + c) / 2', sub: `(${st.a} + ${st.b} + ${st.c}) ÷ 2`, result: `${r.s} cm` },
            { title: 'Find Side Differences', formula: '(s−a), (s−b), (s−c)', sub: `${(r.s - st.a).toFixed(1)}, ${(r.s - st.b).toFixed(1)}, ${(r.s - st.c).toFixed(1)}`, result: `Product = ${prod}` },
            { title: 'Take Square Root for Area', formula: '√(s(s−a)(s−b)(s−c))', sub: `√${prod}`, result: `${r.area} cm²` }
          ];
        },
        getObservation(st) {
          const r = heronArea(st.a, st.b, st.c);
          return r
            ? `s = (${st.a}+${st.b}+${st.c})/2 = ${r.s}. Area = √(${r.s} × ${(r.s - st.a).toFixed(1)} × ${(r.s - st.b).toFixed(1)} × ${(r.s - st.c).toFixed(1)}) = ${r.area} cm².`
            : 'Triangle inequality violated — adjust side lengths so any two sum greater than the third!';
        },
        renderStage(st) {
          const r = heronArea(st.a, st.b, st.c);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Heron’s Formula Step-by-Step</strong>
                ${r ? `
                  <div>1. Semi-perimeter s = (${st.a} + ${st.b} + ${st.c}) / 2 = <strong>${r.s} cm</strong></div>
                  <div>2. Differences: (s−a)=<strong>${(r.s - st.a).toFixed(1)}</strong>, (s−b)=<strong>${(r.s - st.b).toFixed(1)}</strong>, (s−c)=<strong>${(r.s - st.c).toFixed(1)}</strong></div>
                  <div style="margin-top:6px;font-size:1.1rem;color:var(--ml-green);">3. Area = √(s(s−a)(s−b)(s−c)) = <strong>${r.area} cm²</strong></div>
                ` : '<div style="color:var(--ml-rose);">Sum of two sides must exceed third side!</div>'}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Side a</span><span class="ml-ctrl-val">${st.a} cm</span></div>
              <input class="ml-slider" type="range" aria-label="Side a" min="3" max="15" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Side b</span><span class="ml-ctrl-val">${st.b} cm</span></div>
              <input class="ml-slider" type="range" aria-label="Side b" min="3" max="15" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label"><span>Side c</span><span class="ml-ctrl-val">${st.c} cm</span></div>
              <input class="ml-slider" type="range" aria-label="Side c" min="3" max="15" value="${st.c}" oninput="MathLabCore.act('c',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[6,8,10])">6-8-10 Right Triangle</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; st.c = val[2]; }
          else st[name] = Number(val);
        },
        challenge: {
          prompt: 'Set the 6-8-10 right triangle or compute the exact Heron area (cm²) of sides 5 cm, 12 cm, 13 cm.',
          type: 'numeric',
          placeholder: 'Area of 5,12,13 triangle...',
          hint: 's = (5+12+13)/2 = 15, or notice 5² + 12² = 13² so ½ × 5 × 12 = 30!',
          verify(st, ans) {
            return Math.abs(Number(ans) - 30) < 0.05
              ? { ok: true, msg: 'Exact! s = 15 → √(15×10×3×2) = √900 = 30 cm².' }
              : { ok: false, msg: 'Compute √(15 × 10 × 3 × 2) carefully!' };
          }
        }
      },

      {
        id: '9.6.3', num: '6.3', shortTitle: 'Composite & Tiling',
        title: '6.3 Composite L-Shaped Rooms & Floor Tiling',
        explore: 'Split an L-shaped floor into two non-overlapping rectangles R₁ and R₂ to sum total Area, while tracing the outer stepped walls for Perimeter!',
        realWorld: 'Contractors split complex L-shaped bedrooms or corridors into rectangular strips before ordering flooring tiles.',
        keyTerms: 'Composite Decomposition, Total Area = R₁ + R₂, Outer Boundary Perimeter.',
        instruction: 'Resize both rectangular wings of the L-shape and toggle splitting lines.',
        initState() { return { w1: 6, h1: 5, w2: 4, h2: 3 }; },
        getReadout(st) {
          const m = lShapeMetrics(st.w1, st.h1, st.w2, st.h2);
          return [
            { cls: 'green', text: `Total Area = ${m.area} m²` },
            { cls: 'orange', text: `Outer Perimeter = ${m.perim} m` }
          ];
        },
        getSteps(st) {
          const m = lShapeMetrics(st.w1, st.h1, st.w2, st.h2);
          return [
            { title: 'Blue Wing Area (R₁)', formula: 'w₁ × h₁', sub: `${st.w1} × ${st.h1}`, result: `${st.w1 * st.h1} m²` },
            { title: 'Orange Wing Area (R₂)', formula: 'w₂ × h₂', sub: `${st.w2} × ${st.h2}`, result: `${st.w2 * st.h2} m²` },
            { title: 'Total Composite Area', formula: 'R₁ + R₂', sub: `${st.w1 * st.h1} + ${st.w2 * st.h2}`, result: `${m.area} m²` }
          ];
        },
        getObservation(st) {
          const m = lShapeMetrics(st.w1, st.h1, st.w2, st.h2);
          return `Wing 1 (${st.w1}×${st.h1}=${st.w1 * st.h1} m²) + Wing 2 (${st.w2}×${st.h2}=${st.w2 * st.h2} m²) = ${m.area} m². Notice the outer perimeter equals bounding box 2×(${st.w1 + st.w2} + ${Math.max(st.h1, st.h2)}) = ${m.perim} m!`;
        },
        renderSVG(st) {
          const sc = 24, x0 = 190, y0 = 290;
          const rw1 = st.w1 * sc, rh1 = st.h1 * sc, rw2 = st.w2 * sc, rh2 = st.h2 * sc;
          return `
            <rect x="${x0}" y="${y0 - rh1}" width="${rw1}" height="${rh1}" fill="var(--ml-blue)" fill-opacity="0.3" stroke="var(--ml-blue)" stroke-width="2.4" />
            <rect x="${x0 + rw1}" y="${y0 - rh2}" width="${rw2}" height="${rh2}" fill="var(--ml-orange)" fill-opacity="0.3" stroke="var(--ml-orange)" stroke-width="2.4" />
            <text x="${x0 + rw1 / 2}" y="${y0 - rh1 / 2 + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">${st.w1}×${st.h1} = ${st.w1 * st.h1}</text>
            <text x="${x0 + rw1 + rw2 / 2}" y="${y0 - rh2 / 2 + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">${st.w2}×${st.h2} = ${st.w2 * st.h2}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Wing 1 Width</span><span class="ml-ctrl-val">${st.w1} m</span></div>
              <input class="ml-slider" type="range" aria-label="Wing 1 width" min="2" max="8" value="${st.w1}" oninput="MathLabCore.act('w1',this.value)">
              <div class="ml-ctrl-label"><span>Wing 1 Height</span><span class="ml-ctrl-val">${st.h1} m</span></div>
              <input class="ml-slider" type="range" aria-label="Wing 1 height" min="2" max="8" value="${st.h1}" oninput="MathLabCore.act('h1',this.value)">
              <div class="ml-ctrl-label"><span>Wing 2 Width</span><span class="ml-ctrl-val">${st.w2} m</span></div>
              <input class="ml-slider" type="range" aria-label="Wing 2 width" min="2" max="6" value="${st.w2}" oninput="MathLabCore.act('w2',this.value)">
              <div class="ml-ctrl-label"><span>Wing 2 Height</span><span class="ml-ctrl-val">${st.h2} m</span></div>
              <input class="ml-slider" type="range" aria-label="Wing 2 height" min="2" max="7" value="${st.h2}" oninput="MathLabCore.act('h2',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Build an L-shape with Total Area equal to exactly 50 m²!',
          type: 'state',
          hint: 'Make w1×h1 + w2×h2 = 50 (e.g., 6×5 + 4×5 or 8×4 + 3×6).',
          verify(st) {
            const m = lShapeMetrics(st.w1, st.h1, st.w2, st.h2);
            return m.area === 50
              ? { ok: true, msg: `Verified! Total composite area = ${m.area} m².` }
              : { ok: false, msg: `Current total area is ${m.area} m². Adjust wing dimensions to hit 50 m²!` };
          }
        }
      },

      {
        id: '9.6.4', num: '6.4', shortTitle: 'Units & Missing Side',
        title: '6.4 Area Unit Conversions (m² ↔ cm², Hectares) & Missing Dimensions',
        explore: 'Because Area is 2-dimensional, 1 m = 100 cm implies 1 m² = 100 × 100 = 10,000 cm²! And 1 hectare = 100 m × 100 m = 10,000 m².',
        realWorld: 'Real-estate land deeds use hectares and square metres while tile boxes list coverage in cm².',
        keyTerms: '1 m² = 10,000 cm², 1 Hectare = 10,000 m², Inverse Dimension Formula.',
        instruction: 'Adjust Area in m² to convert into cm² and hectares, or solve for a missing side.',
        initState() { return { areaM2: 12, knownSide: 4 }; },
        getReadout(st) {
          const miss = Math.round((st.areaM2 / st.knownSide) * 100) / 100;
          return [
            { cls: 'blue', text: `${st.areaM2} m² = ${(st.areaM2 * 10000).toLocaleString()} cm²` },
            { cls: 'green', text: `Missing Side = ${miss} m` }
          ];
        },
        getSteps(st) {
          const miss = Number((st.areaM2 / st.knownSide).toFixed(2));
          return [
            { title: '1. Invert Area Formula to Find Missing Side', formula: `Side₂ = Area ÷ Side₁ = ${st.areaM2} ÷ ${st.knownSide} = ${miss} m`, sub: 'Check: ' + st.knownSide + ' × ' + miss + ' = ' + st.areaM2 + ' m².', result: `${miss} m` },
            { title: '2. Convert Square Metres to Square Centimetres', formula: `1 m² = 100 cm × 100 cm = 10,000 cm²  ⇒  ${st.areaM2} m² = ${(st.areaM2 * 10000).toLocaleString()} cm²`, sub: 'Area conversions square the linear factor (100² = 10,000, NOT 100!).', result: `${(st.areaM2 * 10000).toLocaleString()} cm²` }
          ];
        },
        getObservation(st) {
          const miss = Math.round((st.areaM2 / st.knownSide) * 100) / 100;
          return `Every 1 m² holds 100×100 = 10,000 cm². Dividing Area (${st.areaM2} m²) by known side (${st.knownSide} m) yields ${miss} m.`;
        },
        renderStage(st) {
          const miss = Math.round((st.areaM2 / st.knownSide) * 100) / 100;
          return `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">In Square Centimetres</strong>
                <div style="font-family:var(--font-mono);font-size:1.15rem;font-weight:800;">${(st.areaM2 * 10000).toLocaleString()} cm²</div>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">In Hectares (ha)</strong>
                <div style="font-family:var(--font-mono);font-size:1.15rem;font-weight:800;">${(st.areaM2 / 10000).toFixed(4)} ha</div>
              </div>
              <div class="ml-box ml-box-green">
                <strong class="ml-box-lbl">Missing Side (Area ÷ ${st.knownSide})</strong>
                <div style="font-family:var(--font-mono);font-size:1.15rem;font-weight:800;">${miss} m</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Area (m²)</span><span class="ml-ctrl-val">${st.areaM2} m²</span></div>
              <input class="ml-slider" type="range" aria-label="Area in m2" min="2" max="100" value="${st.areaM2}" oninput="MathLabCore.act('areaM2',this.value)">
              <div class="ml-ctrl-label"><span>Known Side (m)</span><span class="ml-ctrl-val">${st.knownSide} m</span></div>
              <input class="ml-slider" type="range" aria-label="Known side" min="1" max="20" value="${st.knownSide}" oninput="MathLabCore.act('knownSide',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'How many square centimetres (cm²) equal 2.5 m²?',
          type: 'numeric',
          placeholder: 'Enter cm²...',
          hint: 'Multiply 2.5 by 10,000 (100 × 100)!',
          verify(st, ans) {
            return Number(ans) === 25000
              ? { ok: true, msg: 'Correct! 2.5 × 10,000 = 25,000 cm².' }
              : { ok: false, msg: 'Remember 1 m² = 100 × 100 = 10,000 cm².' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-6', Ch9_6);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_6;
})(typeof window !== 'undefined' ? window : globalThis);
