/**
 * Class 7 — Part I, Chapter 8: Working with Fractions (NCERT Ganita Prakash)
 * 4 Interactive Visual Models (Whole × Fraction, Unit-Square Fraction × Fraction, Reciprocal Division, Contexts)
 */
(function (global) {
  'use strict';

  const Ch7_8 = {
    num: 8,
    grade: 7,
    part: 1,
    title: 'Working with Fractions',
    subtitle: 'Visualise fraction multiplication on unit squares, explore reciprocals in fraction division & historical contexts',
    icon: '🍰',
    modules: [
      {
        id: '7.8.1',
        num: '8.1',
        shortTitle: 'Whole × Fraction',
        title: '8.1 Multiplying a Whole Number & a Fraction',
        explore: 'Observe repeated copies of a fractional unit using strips, like Tenzin’s 1/2 glass of milk each day or k × (a/b).',
        keyTerms: 'Repeated Fractional Addition, Simplest Form, Scaling Factor.',
        instruction: 'Change whole multiplier k and fraction a/b to watch strips stack and combine into wholes + remainder.',
        initState() {
          return { k: 4, a: 2, b: 5 };
        },
        getReadout(st, H) {
          const s = H.simplifyFrac(st.k * st.a, st.b);
          return [
            { cls: 'blue', text: `${st.k} × ${st.a}/${st.b} = ${st.k * st.a}/${st.b}` },
            { cls: 'green', text: `Lowest Form = ${s.n}${s.d > 1 ? '/' + s.d : ''}` }
          ];
        },
        getSteps(st, H) {
          const num = st.k * st.a;
          const s = H.simplifyFrac(num, st.b);
          return [
            { title: '1. Multiply Whole Number by Numerator Only', formula: `${st.k} × (${st.a}/${st.b}) = (${st.k} × ${st.a}) / ${st.b} = ${num}/${st.b}`, sub: `Denominator stays ${st.b} because the piece size never shrinks!`, result: `${num}/${st.b}` },
            { title: '2. Reduce Result to Lowest Form', formula: `${num}/${st.b} = ${s.n}${s.d > 1 ? '/' + s.d : ''}`, sub: 'Divide top and bottom by their HCF when common factors exist.', result: `${s.n}${s.d > 1 ? '/' + s.d : ''}` }
          ];
        },
        getObservation(st, H) {
          const s = H.simplifyFrac(st.k * st.a, st.b);
          const whole = Math.floor(s.n / s.d), rem = s.n % s.d;
          return `${st.k} copies of ${st.a}/${st.b} total ${st.k * st.a}/${st.b}${whole ? ` (= ${whole} whole${rem ? ' and ' + rem + '/' + s.d : ''})` : ''}. Multiplying multiplies ONLY the numerator!`;
        },
        renderSVG(st) {
          let out = '';
          const stripW = 240;
          for (let i = 0; i < st.k; i++) {
            const y = 45 + i * 48;
            for (let p = 0; p < st.b; p++) {
              const sw = stripW / st.b;
              out += `<rect x="${70 + p * sw}" y="${y}" width="${sw - 2}" height="32" rx="4"
                fill="${p < st.a ? 'var(--ml-blue)' : 'var(--ml-surface)'}" fill-opacity="${p < st.a ? 0.72 : 0.8}" stroke="var(--ml-border)" />`;
            }
            out += `<text x="325" y="${y + 21}" font-size="12" font-weight="800" fill="var(--ml-blue)">Copy ${i + 1}: ${st.a}/${st.b}</text>`;
          }
          const totalNum = st.k * st.a;
          out += `<text x="70" y="${70 + st.k * 48}" font-size="14" font-weight="800" fill="var(--ml-green)">Combined Total = ${totalNum}/${st.b}</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Whole Multiplier k = ${st.k}<input type="range" min="1" max="6" value="${st.k}" oninput="MathLabCore.act('k',this.value)"></label>
              <label style="font-size:0.75rem;">Numerator a = ${st.a}<input type="range" min="1" max="${st.b}" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">Denominator b = ${st.b}<input type="range" min="2" max="8" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          st[name] = Number(val);
          if (st.a > st.b) st.a = st.b;
        }
      },

      {
        id: '7.8.2',
        num: '8.2',
        shortTitle: 'Unit-Square Product',
        title: '8.2 Brahmagupta’s Unit-Square Model: (a/b) × (c/d)',
        explore: 'Shade a/b vertically and c/d horizontally on the SAME 1×1 unit square! Their overlapping region gives the exact product (a × c) / (b × d).',
        keyTerms: 'Double-Shaded Overlap, Brahmagupta Formula (a/b)×(c/d), Product Scaling.',
        instruction: 'Change a/b and c/d sliders to observe the overlap cells and inspect why multiplying by a fraction < 1 shrinks!',
        initState() {
          return { a: 2, b: 3, c: 3, d: 4 };
        },
        getReadout(st, H) {
          const s = H.simplifyFrac(st.a * st.c, st.b * st.d);
          return [
            { cls: 'purple', text: `${st.a}/${st.b} × ${st.c}/${st.d} = ${st.a * st.c}/${st.b * st.d}` },
            { cls: 'green', text: `Simplified = ${s.n}${s.d > 1 ? '/' + s.d : ''}` }
          ];
        },
        getSteps(st, H) {
          const rn = st.a * st.c, rd = st.b * st.d, s = H.simplifyFrac(rn, rd);
          return [
            { title: '1. Multiply Numerators & Multiply Denominators', formula: `(${st.a} × ${st.c}) / (${st.b} × ${st.d}) = ${rn}/${rd}`, sub: `Shading ${st.a}/${st.b} rows by ${st.c}/${st.d} columns leaves ${rn} overlap cells out of ${rd} total cells.`, result: `${rn}/${rd}` },
            { title: '2. Simplify Product', formula: `${rn}/${rd} = ${s.n}${s.d > 1 ? '/' + s.d : ''}`, sub: 'Dividing by HCF reveals the cleanest equivalent fraction.', result: `${s.n}${s.d > 1 ? '/' + s.d : ''}` }
          ];
        },
        getObservation(st, H) {
          const s = H.simplifyFrac(st.a * st.c, st.b * st.d);
          return `The unit square has ${st.b} × ${st.d} = ${st.b * st.d} equal parts. Overlap is ${st.a} × ${st.c} = ${st.a * st.c} cells (= ${s.n}/${s.d}), smaller than both proper factors!`;
        },
        renderSVG(st) {
          const x0 = 150, y0 = 60, sz = 270;
          const cw = sz / st.b, ch = sz / st.d;
          let out = '';
          for (let r = 0; r < st.d; r++) {
            for (let col = 0; col < st.b; col++) {
              const inA = col < st.a;
              const inC = r < st.c;
              let fill = 'var(--ml-surface)';
              if (inA && inC) fill = 'var(--ml-green)';
              else if (inA) fill = 'var(--ml-blue)';
              else if (inC) fill = 'var(--ml-orange)';
              out += `<rect x="${x0 + col * cw}" y="${y0 + r * ch}" width="${cw - 1.5}" height="${ch - 1.5}" rx="3"
                fill="${fill}" fill-opacity="${(inA && inC) ? 0.78 : (inA || inC) ? 0.28 : 0.6}" stroke="var(--ml-border)" />`;
            }
          }
          out += `<text x="530" y="130" font-size="13" font-weight="800" fill="var(--ml-blue)">Cols shaded: ${st.a}/${st.b}</text>
                  <text x="530" y="160" font-size="13" font-weight="800" fill="var(--ml-orange)">Rows shaded: ${st.c}/${st.d}</text>
                  <text x="530" y="195" font-size="14" font-weight="800" fill="var(--ml-green)">Overlap = ${st.a * st.c}/${st.b * st.d}</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">First Fraction: ${st.a}/${st.b}</div>
              <input type="range" min="1" max="${st.b}" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <input type="range" min="2" max="6" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label">Second Fraction: ${st.c}/${st.d}</div>
              <input type="range" min="1" max="${st.d}" value="${st.c}" oninput="MathLabCore.act('c',this.value)">
              <input type="range" min="2" max="6" value="${st.d}" oninput="MathLabCore.act('d',this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          st[name] = Number(val);
          if (st.a > st.b) st.a = st.b;
          if (st.c > st.d) st.c = st.d;
        }
      },

      {
        id: '7.8.3',
        num: '8.3',
        shortTitle: 'Division & Reciprocal',
        title: '8.3 Division of Fractions & Reciprocals',
        explore: 'Compare sharing a fraction equally (Leena dividing 1/4 litre across 5 cups) with counting how many 1/d portions fit inside a whole (5 ÷ 1/6 = 30 loaves).',
        keyTerms: 'Reciprocal (Multiplicative Inverse), Dividend ÷ Divisor = Dividend × Reciprocal.',
        instruction: 'Switch between Fraction ÷ Whole and Whole ÷ Fraction, adjusting numerator/denominator and divisor.',
        initState() {
          return { mode: 'wholeDivFrac', w: 3, n: 1, d: 4 };
        },
        getReadout(st, H) {
          if (st.mode === 'wholeDivFrac') {
            const s = H.simplifyFrac(st.w * st.d, st.n);
            return [{ cls: 'blue', text: `${st.w} ÷ ${st.n}/${st.d} = ${st.w} × ${st.d}/${st.n} = ${s.n}${s.d > 1 ? '/' + s.d : ''}` }];
          }
          const s = H.simplifyFrac(st.n, st.d * st.w);
          return [{ cls: 'orange', text: `${st.n}/${st.d} ÷ ${st.w} = ${st.n}/${st.d} × 1/${st.w} = ${s.n}/${s.d}` }];
        },
        getSteps(st, H) {
          if (st.mode === 'wholeDivFrac') {
            const s = H.simplifyFrac(st.w * st.d, st.n);
            return [
              { title: '1. Replace ÷ (Fraction) With × (Reciprocal)', formula: `${st.w} ÷ (${st.n}/${st.d}) = ${st.w} × (${st.d}/${st.n})`, sub: `Flipping ${st.n}/${st.d} upside down asks how many ${st.n}/${st.d} strips fit inside ${st.w} wholes.`, result: `${st.w * st.d}/${st.n}` },
              { title: '2. Simplify Exact Quotient', formula: `${st.w * st.d}/${st.n} = ${s.n}${s.d > 1 ? '/' + s.d : ''}`, sub: 'Notice dividing by a proper fraction yields a quotient LARGER than the dividend!', result: `${s.n}${s.d > 1 ? '/' + s.d : ''}` }
            ];
          }
          const s = H.simplifyFrac(st.n, st.d * st.w);
          return [
            { title: '1. Multiply by Reciprocal 1/Whole', formula: `(${st.n}/${st.d}) ÷ ${st.w} = (${st.n}/${st.d}) × (1/${st.w})`, sub: `Splitting each ${st.n}/${st.d} piece among ${st.w} shares makes pieces ${st.w}× smaller.`, result: `${s.n}/${s.d}` }
          ];
        },
        getObservation(st, H) {
          if (st.mode === 'wholeDivFrac') {
            const s = H.simplifyFrac(st.w * st.d, st.n);
            return `Each 1 whole contains ${st.d} pieces of size 1/${st.d}. Fitting ${st.n}/${st.d} chunks into ${st.w} wholes equals ${st.w} × ${st.d}/${st.n} = ${s.n}${s.d > 1 ? '/' + s.d : ''}!`;
          }
          return `Sharing ${st.n}/${st.d} equally across ${st.w} groups cuts every 1/${st.d} strip into ${st.w} smaller slices, yielding ${st.n}/${st.d * st.w}!`;
        },
        renderSVG(st) {
          let out = '';
          if (st.mode === 'wholeDivFrac') {
            for (let i = 0; i < st.w; i++) {
              const x = 60 + i * 195, w = 170;
              for (let p = 0; p < st.d; p++) {
                out += `<rect x="${x + (p * w) / st.d}" y="150" width="${w / st.d - 2}" height="56" rx="4" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="1.8" />`;
              }
              out += `<text x="${x + w / 2}" y="232" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">Whole ${i + 1} (${st.d} parts)</text>`;
            }
            out += `<text x="340" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-green)">Total pieces of size 1/${st.d} = ${st.w * st.d} (groups of ${st.n} = ${((st.w * st.d) / st.n).toFixed(2).replace(/\.00$/, '')})</text>`;
          } else {
            const x = 140, w = 400;
            for (let p = 0; p < st.d; p++) {
              const sw = w / st.d;
              const isShaded = p < st.n;
              out += `<rect x="${x + p * sw}" y="135" width="${sw - 2}" height="70" rx="5" fill="${isShaded ? 'var(--ml-orange)' : 'var(--ml-surface)'}" fill-opacity="${isShaded ? 0.35 : 0.7}" stroke="var(--ml-border)" />`;
              if (isShaded) {
                for (let k = 1; k < st.w; k++) {
                  const dy = 135 + (k * 70) / st.w;
                  out += `<line x1="${x + p * sw}" y1="${dy}" x2="${x + (p + 1) * sw - 2}" y2="${dy}" stroke="var(--ml-rose)" stroke-width="1.8" stroke-dasharray="3,2" />`;
                }
              }
            }
            out += `<text x="340" y="255" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-orange)">Dividing shaded ${st.n}/${st.d} into ${st.w} horizontal shares gives ${st.n}/${st.d * st.w} each!</text>`;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Division Mode</div>
              <button class="ml-btn ${st.mode === 'wholeDivFrac' ? 'active' : ''}" onclick="MathLabCore.act('mode','wholeDivFrac')">Whole ÷ Fraction</button>
              <button class="ml-btn ${st.mode === 'fracDivWhole' ? 'active' : ''}" onclick="MathLabCore.act('mode','fracDivWhole')">Fraction ÷ Whole</button>
            </div>
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Whole = ${st.w}<input type="range" min="1" max="3" value="${st.w}" oninput="MathLabCore.act('w',this.value)"></label>
              <label style="font-size:0.75rem;">Numerator = ${st.n}<input type="range" min="1" max="${st.d}" value="${st.n}" oninput="MathLabCore.act('n',this.value)"></label>
              <label style="font-size:0.75rem;">Denominator = ${st.d}<input type="range" min="2" max="6" value="${st.d}" oninput="MathLabCore.act('d',this.value)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          else { st[name] = Number(val); if (st.n > st.d) st.n = st.d; }
        }
      },

      {
        id: '7.8.4',
        num: '8.4',
        shortTitle: 'NCERT Problems',
        title: '8.4 Classic NCERT Fraction Problems & Śhulbasūtra Cistern',
        explore: 'Simulate classic textbook problems interactively—Mira’s novel reading fractions, Sridharacharya’s 9th-century reciprocal sum, and the Ant colony food split!',
        keyTerms: 'Complement Fraction, Sum of Reciprocals, Sequential Splitting.',
        instruction: 'Select a historical or everyday NCERT context and adjust its sliders to inspect the exact fractional solution.',
        initState() {
          return { puz: 'mira', pages: 400, levels: 3 };
        },
        getReadout(st) {
          if (st.puz === 'mira') return [{ cls: 'green', text: `Remaining: 1/2 of ${st.pages} = ${st.pages / 2} pages` }];
          if (st.puz === 'ants') return [{ cls: 'purple', text: `Split after ${st.levels} junctions: 1/${Math.pow(2, st.levels)} per path` }];
          return [{ cls: 'blue', text: '1÷1/6 + 1÷1/10 + 1÷1/13 + 1÷1/9 + 1÷1/2 = 40' }];
        },
        getObservation(st) {
          if (st.puz === 'mira') return `1/5 + 3/10 = 2/10 + 3/10 = 5/10 = 1/2 read! So remaining fraction is 1/2 = ${st.pages / 2} pages.`;
          if (st.puz === 'ants') return `At each junction the trail splits in half: (1/2)^${st.levels} = 1/${Math.pow(2, st.levels)} reaches each leaf tip!`;
          return `Sridharacharya's Patiganita (c. 850 CE): dividing 1 by 1/k yields the reciprocal k, so 6 + 10 + 13 + 9 + 2 = 40!`;
        },
        renderStage(st) {
          if (st.puz === 'mira') {
            return `
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Mira's Novel (${st.pages} pages)</strong>
                <div>Yesterday (1/5): <strong>${Math.round(st.pages / 5)} pages</strong></div>
                <div>Today (3/10): <strong>${Math.round((st.pages * 3) / 10)} pages</strong></div>
                <div style="margin-top:6px;">Remaining (1 − 5/10 = 1/2): <strong>${Math.round(st.pages / 2)} pages</strong></div>
              </div>
            `;
          }
          if (st.puz === 'ants') {
            const rows = Array.from({ length: st.levels }, (_, i) => `<div>Split Level ${i + 1}: Each branch carries <strong>1/${Math.pow(2, i + 1)}</strong> of colony</div>`).join('');
            return `<div class="ml-box ml-box-purple"><strong class="ml-box-lbl">Ant Colony Equal Splitting</strong>${rows}</div>`;
          }
          return `<div class="ml-box ml-box-green"><strong class="ml-box-lbl">Sridharacharya's 9th-Century Puzzle (Patiganita)</strong>(1 ÷ 1/6) + (1 ÷ 1/10) + (1 ÷ 1/13) + (1 ÷ 1/9) + (1 ÷ 1/2) = <strong>6 + 10 + 13 + 9 + 2 = 40</strong>!</div>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.puz === 'mira' ? 'active' : ''}" onclick="MathLabCore.act('puz','mira')">Mira's Novel</button>
              <button class="ml-btn ${st.puz === 'ants' ? 'active' : ''}" onclick="MathLabCore.act('puz','ants')">Ant Splitting Tree</button>
              <button class="ml-btn ${st.puz === 'sri' ? 'active' : ''}" onclick="MathLabCore.act('puz','sri')">Sridharacharya (c. 850 CE)</button>
            </div>
            ${st.puz === 'mira' ? `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Total Pages: ${st.pages}<input type="range" min="100" max="600" step="50" value="${st.pages}" oninput="MathLabCore.act('pages',this.value)"></label></div>` : ''}
            ${st.puz === 'ants' ? `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Junctions: ${st.levels}<input type="range" min="1" max="5" value="${st.levels}" oninput="MathLabCore.act('levels',this.value)"></label></div>` : ''}
          `;
        },
        action(st, name, val) {
          if (name === 'puz') st.puz = val;
          else st[name] = Number(val);
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-8', Ch7_8);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_8;
})(typeof window !== 'undefined' ? window : globalThis);
