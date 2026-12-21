/**
 * Class 7 — Part II, Chapter 11 (Part II Ch 3): Finding Common Ground (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules — Sameeksha's Tiling (HCF), Toran Alignment (LCM), Prime Factorisation & Pretty Procedure Ladder
 */
(function (global) {
  'use strict';

  function primeFactorList(n) {
    n = Math.abs(Math.trunc(n));
    const list = [];
    let d = 2;
    while (d * d <= n) {
      while (n % d === 0) { list.push(d); n /= d; }
      d++;
    }
    if (n > 1) list.push(n);
    return list;
  }

  function commonLadder(a, b) {
    let x = Math.abs(Math.trunc(a)), y = Math.abs(Math.trunc(b));
    const steps = [];
    let p = 2;
    while (p <= Math.min(x, y)) {
      if (x % p === 0 && y % p === 0) {
        steps.push({ p, x, y });
        x /= p; y /= p;
      } else {
        p++;
      }
    }
    const hcf = steps.reduce((acc, s) => acc * s.p, 1);
    const lcm = hcf * x * y;
    return { steps, remA: x, remB: y, hcf, lcm };
  }

  const Ch7_11 = {
    num: 11,
    grade: 7,
    part: 2,
    title: 'Finding Common Ground',
    subtitle: "Tile Sameeksha's floor for HCF, align cloth torans for LCM, compare prime factors & use the division ladder",
    icon: '🧱',
    primeFactorList,
    commonLadder,
    modules: [
      {
        id: '7.11.1',
        num: '11.1',
        shortTitle: 'Square Tiling (HCF)',
        title: "11.1 The Greatest of All: Sameeksha's Floor Tiling & HCF",
        explore: 'Cover a rectangular floor (12 ft × 16 ft) using whole square tiles of side s ft without cutting. Only Common Factors of Width and Height leave zero leftover strips!',
        keyTerms: 'Common Factor, Highest Common Factor (HCF / GCD), Exact Tiling.',
        instruction: 'Change floor dimensions (W, H) and test different square tile sizes s to discover the largest exact tile (HCF).',
        initState() {
          return { w: 16, h: 12, tile: 4 };
        },
        getReadout(st, H) {
          const fitsW = st.w % st.tile === 0;
          const fitsH = st.h % st.tile === 0;
          const hcf = H.gcd(st.w, st.h);
          return [
            { cls: fitsW && fitsH ? 'green' : 'rose', text: fitsW && fitsH ? `${st.tile}×${st.tile} Tile Fits Exactly! (${(st.w / st.tile) * (st.h / st.tile)} tiles)` : `${st.tile} ft Leaves Gap!` },
            { cls: 'blue', text: `HCF(${st.w}, ${st.h}) = ${hcf} ft` }
          ];
        },
        getSteps(st, H) {
          const hcf = H.gcd(st.w, st.h);
          const fit = st.w % st.tile === 0 && st.h % st.tile === 0;
          return [
            { title: '1. Test Current Square Tile Side Against Both Dimensions', formula: `${st.w} ÷ ${st.tile} = ${(st.w / st.tile).toFixed(2)},   ${st.h} ÷ ${st.tile} = ${(st.h / st.tile).toFixed(2)}`, sub: 'A square tile covers the floor cleanly with zero cuts ONLY when its side divides BOTH W and H evenly.', result: fit ? 'Fits Both ✓' : 'Gap Remains ✗' },
            { title: '2. Largest Possible Square Tile = HCF', formula: `HCF(${st.w}, ${st.h}) = ${hcf} ft → ${(st.w / hcf) * (st.h / hcf)} max tiles`, sub: 'No square larger than HCF can fit both sides evenly.', result: `HCF = ${hcf} ft` }
          ];
        },
        getObservation(st, H) {
          const hcf = H.gcd(st.w, st.h);
          const remW = st.w % st.tile, remH = st.h % st.tile;
          if (remW === 0 && remH === 0) return `Since ${st.tile} divides both ${st.w} and ${st.h}, it is a Common Factor! Largest possible exact tile is HCF(${st.w}, ${st.h}) = ${hcf} ft.`;
          return `Tile size ${st.tile} ft leaves remainder ${remW} ft along width and ${remH} ft along height — not a common factor!`;
        },
        renderSVG(st) {
          const px = 22;
          const fw = st.w * px, fh = st.h * px;
          const x0 = 340 - fw / 2, y0 = 210 - fh / 2;
          const cols = Math.floor(st.w / st.tile), rows = Math.floor(st.h / st.tile);
          let out = `<rect x="${x0}" y="${y0}" width="${fw}" height="${fh}" fill="var(--ml-rose-soft)" stroke="var(--ml-ink)" stroke-width="2" />`;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              out += `<rect x="${x0 + c * st.tile * px}" y="${y0 + r * st.tile * px}" width="${st.tile * px - 1.5}" height="${st.tile * px - 1.5}"
                fill="var(--ml-green)" fill-opacity="0.45" stroke="var(--ml-green)" stroke-width="1.4" />`;
            }
          }
          out += `<text x="340" y="${y0 - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Floor: ${st.w} ft × ${st.h} ft (Tile: ${st.tile}×${st.tile} ft)</text>`;
          return out;
        },
        renderControls(st, core, H) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Width = ${st.w} ft<input type="range" min="6" max="20" value="${st.w}" oninput="MathLabCore.act('w',this.value)"></label>
              <label style="font-size:0.75rem;">Height = ${st.h} ft<input type="range" min="6" max="15" value="${st.h}" oninput="MathLabCore.act('h',this.value)"></label>
              <label style="font-size:0.75rem;">Test Square Tile Size = ${st.tile} ft<input type="range" min="1" max="8" value="${st.tile}" oninput="MathLabCore.act('tile',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('tile',${H.gcd(st.w, st.h)})">Snap to HCF (${H.gcd(st.w, st.h)} ft)</button>
            </div>
          `;
        },
        action(st, name, val) {
          st[name] = Number(val);
        }
      },

      {
        id: '7.11.2',
        num: '11.2',
        shortTitle: 'Cloth Torans (LCM)',
        title: '11.2 Least, but not Last! Anshu & Guna’s Cloth Torans (LCM)',
        explore: 'Line up repeated cloth strips of length A (Anshu) and length B (Guna) side by side. The first matching total length is their Lowest Common Multiple (LCM)!',
        keyTerms: 'Common Multiple, Lowest Common Multiple (LCM), Periodic Synchronisation.',
        instruction: 'Change strip lengths A and B to see all multiples align visually at their Lowest Common Multiple.',
        initState() {
          return { a: 6, b: 8 };
        },
        getReadout(st, H) {
          const lcm = H.lcm(st.a, st.b);
          return [
            { cls: 'blue', text: `Strip A = ${st.a} (×${lcm / st.a})` },
            { cls: 'orange', text: `Strip B = ${st.b} (×${lcm / st.b})` },
            { cls: 'green', text: `First Match (LCM) = ${lcm}` }
          ];
        },
        getSteps(st, H) {
          const lcm = H.lcm(st.a, st.b);
          return [
            { title: '1. List First Few Multiples of Both Lengths', formula: `${st.a}, ${2 * st.a}, ${3 * st.a}... vs ${st.b}, ${2 * st.b}, ${3 * st.b}...`, sub: `Lay repeated copies of strip A (${st.a}) and strip B (${st.b}) side-by-side.`, result: `${lcm / st.a} & ${lcm / st.b} strips` },
            { title: '2. Find First Exact Alignment (LCM)', formula: `${st.a} × ${lcm / st.a} = ${st.b} × ${lcm / st.b} = ${lcm}`, sub: `The smallest common length where both strips end flush is LCM(${st.a}, ${st.b}).`, result: `LCM = ${lcm}` }
          ];
        },
        getObservation(st, H) {
          const lcm = H.lcm(st.a, st.b);
          return `Anshu needs ${lcm / st.a} strips of ${st.a} units and Guna needs ${lcm / st.b} strips of ${st.b} units to both reach ${lcm} units — their Lowest Common Multiple!`;
        },
        renderSVG(st, core, H) {
          const lcm = H.lcm(st.a, st.b);
          const scale = 520 / Math.max(lcm, st.a, st.b);
          const cA = Math.round(lcm / st.a), cB = Math.round(lcm / st.b);
          let out = '';
          for (let i = 0; i < cA; i++) {
            const x = 60 + i * st.a * scale;
            out += `<rect x="${x}" y="115" width="${st.a * scale - 2}" height="42" rx="6" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />
                    <text x="${x + (st.a * scale) / 2}" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-blue)">${st.a}</text>`;
          }
          for (let i = 0; i < cB; i++) {
            const x = 60 + i * st.b * scale;
            out += `<rect x="${x}" y="205" width="${st.b * scale - 2}" height="42" rx="6" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />
                    <text x="${x + (st.b * scale) / 2}" y="230" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-orange)">${st.b}</text>`;
          }
          const matchX = 60 + lcm * scale;
          out += `<line x1="${matchX}" y1="85" x2="${matchX}" y2="275" stroke="var(--ml-green)" stroke-width="3" stroke-dasharray="5,4" />
                  <text x="${matchX}" y="300" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ml-green)">LCM Match = ${lcm}</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Strip A Length = ${st.a}<input type="range" min="2" max="15" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">Strip B Length = ${st.b}<input type="range" min="2" max="15" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[14,35])">NCERT (14 &amp; 35 → LCM 70)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
          else st[name] = Number(val);
        }
      },

      {
        id: '7.11.3',
        num: '11.3',
        shortTitle: 'Prime Factorisation',
        title: '11.3 Prime Factorisation Overlap & Co-Prime Numbers',
        explore: 'Compare prime factors of two integers: shared prime factors multiply to HCF, while ALL combined prime occurrences multiply to LCM!',
        keyTerms: 'Prime Factorisation, Co-Prime Pair (HCF = 1), Shared Prime Multiplicity.',
        instruction: 'Enter any two numbers (or click NCERT presets like 45 & 75, 112 & 84, 96 & 275 co-primes) to inspect shared prime powers.',
        initState() {
          return { a: 45, b: 75 };
        },
        getReadout(st, H) {
          const h = H.gcd(st.a, st.b), l = H.lcm(st.a, st.b);
          return [
            { cls: 'blue', text: `HCF = ${h}${h === 1 ? ' (Co-Prime!)' : ''}` },
            { cls: 'green', text: `LCM = ${l}` }
          ];
        },
        getSteps(st, H) {
          const h = H.gcd(st.a, st.b), l = H.lcm(st.a, st.b);
          return [
            { title: '1. Compute HCF & LCM Separately', formula: `HCF(${st.a}, ${st.b}) = ${h}   |   LCM(${st.a}, ${st.b}) = ${l}`, sub: h === 1 ? 'Co-prime pair (HCF = 1) means LCM equals straight product a × b!' : 'HCF uses shared factors; LCM covers union of prime powers.', result: `H=${h}, L=${l}` },
            { title: '2. Verify Fundamental Identity', formula: `HCF × LCM = ${h} × ${l} = ${h * l}  ==  a × b = ${st.a} × ${st.b} = ${st.a * st.b}`, sub: 'For EVERY pair of positive integers, HCF × LCM ALWAYS equals Product of numbers!', result: `Identity Verified ✓` }
          ];
        },
        getObservation(st, H) {
          const h = H.gcd(st.a, st.b);
          return h === 1
            ? `${st.a} and ${st.b} share ZERO prime factors → Co-Prime (HCF = 1, LCM = ${st.a} × ${st.b} = ${st.a * st.b})!`
            : `Common primes in ${st.a} and ${st.b} multiply to HCF = ${h}. Notice HCF × LCM (${h} × ${H.lcm(st.a, st.b)}) = ${st.a * st.b} = A × B!`;
        },
        renderStage(st, core, H) {
          const fa = primeFactorList(st.a);
          const fb = primeFactorList(st.b);
          const h = H.gcd(st.a, st.b), l = H.lcm(st.a, st.b);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Prime Factorisations</strong>
                <div><strong>${st.a}</strong> = ${fa.join(' × ') || st.a}</div>
                <div><strong>${st.b}</strong> = ${fb.join(' × ') || st.b}</div>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Derived HCF &amp; LCM + Fundamental Identity</strong>
                <div>HCF = <strong>${h}</strong> &nbsp;|&nbsp; LCM = <strong>${l}</strong></div>
                <div style="margin-top:4px;font-size:0.8rem;">HCF × LCM = ${h * l} &nbsp;≡&nbsp; ${st.a} × ${st.b} = ${st.a * st.b}</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <input class="ml-input" type="number" min="2" max="999" value="${st.a}" onchange="MathLabCore.act('a',this.value)">
              <input class="ml-input" type="number" min="2" max="999" value="${st.b}" onchange="MathLabCore.act('b',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[45,75])">45 &amp; 75</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[112,84])">112 &amp; 84</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[96,275])">96 &amp; 275 (Co-Primes)</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
          else {
            const p = H.parseIntSafe(val, 2, 999, st[name]);
            if (!p.ok) return p.msg;
            st[name] = p.val;
          }
        }
      },

      {
        id: '7.11.4',
        num: '11.4',
        shortTitle: 'Pretty Procedure',
        title: '11.4 Patterns, Generalisations & The Common Division Ladder',
        explore: 'Use NCERT’s "Pretty Procedure" (common division ladder) to extract HCF and LCM in one pass, and test general rules like consecutive numbers & n, 5n.',
        keyTerms: 'Common Division Ladder, Generalisation (n & kn), Co-Prime Quotients.',
        instruction: 'Enter two numbers (like NCERT 84 & 180) to trace every division row until the bottom pair is co-prime.',
        initState() {
          return { a: 84, b: 180 };
        },
        getReadout(st) {
          const lad = commonLadder(st.a, st.b);
          return [
            { cls: 'purple', text: `Ladder HCF = ${lad.hcf}` },
            { cls: 'green', text: `Ladder LCM = ${lad.lcm}` }
          ];
        },
        getObservation(st) {
          const lad = commonLadder(st.a, st.b);
          const leftPrimes = lad.steps.length ? lad.steps.map(s => s.p).join(' × ') : '1';
          return `Left column primes multiply to HCF (${leftPrimes} = ${lad.hcf}). Multiplying HCF by bottom co-prime quotients (${lad.remA}, ${lad.remB}) yields LCM = ${lad.lcm}!`;
        },
        renderStage(st) {
          const lad = commonLadder(st.a, st.b);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <table class="ml-data-table">
                <thead><tr><th>Common Prime Factor</th><th>First Quotient</th><th>Second Quotient</th></tr></thead>
                <tbody>
                  ${lad.steps.map(s => `<tr><td class="num" style="color:var(--ml-purple);font-weight:800;">÷ ${s.p}</td><td class="num">${s.x}</td><td class="num">${s.y}</td></tr>`).join('')}
                  <tr style="background:var(--ml-green-soft);font-weight:800;">
                    <td>Stop (Co-Prime!)</td><td class="num">${lad.remA}</td><td class="num">${lad.remB}</td>
                  </tr>
                </tbody>
              </table>
              <div class="ml-box ml-box-blue">
                HCF = Left primes = <strong>${lad.hcf}</strong> &nbsp;|&nbsp;
                LCM = ${lad.hcf} × ${lad.remA} × ${lad.remB} = <strong>${lad.lcm}</strong>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <input class="ml-input" type="number" min="2" max="999" value="${st.a}" onchange="MathLabCore.act('a',this.value)">
              <input class="ml-input" type="number" min="2" max="999" value="${st.b}" onchange="MathLabCore.act('b',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('pre',[84,180])">NCERT (84, 180)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[24,25])">Consecutive (24, 25 → HCF 1)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[14,16])">Consecutive Even (14, 16 → HCF 2)</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
          else {
            const p = H.parseIntSafe(val, 2, 999, st[name]);
            if (!p.ok) return p.msg;
            st[name] = p.val;
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-11', Ch7_11);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_11;
})(typeof window !== 'undefined' ? window : globalThis);
