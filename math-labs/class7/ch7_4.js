/**
 * Class 7 — Part I, Chapter 4: Expressions Using Letter-Numbers (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  const Ch7_4 = {
    num: 4,
    grade: 7,
    part: 1,
    title: 'Expressions Using Letter-Numbers',
    subtitle: 'Introduce letter-numbers (variables), live substitution, geometry formulas, simplification & pattern rules',
    icon: '🔤',
    modules: [
      {
        id: '7.4.1',
        num: '4.1',
        shortTitle: 'Letter Substitution',
        title: '4.1 Letter-Numbers & Repeated Variable Consistency',
        explore: 'Use letters (a, c, j, u) for changing numbers. Notice that omitting "×" writes 4s = 4 × s, and repeated letters in an expression share the same value.',
        keyTerms: 'Letter-Number (Variable), Algebraic Expression, Omitted Multiplication Symbol (4s = 4 × s).',
        instruction: 'Adjust the sliders for variables to see live substitution across NCERT expressions.',
        initState() {
          return { scenario: 'age', a: 10, c: 4, j: 3, u: 3 };
        },
        getReadout(st) {
          if (st.scenario === 'age') return [{ cls: 'blue', text: `Aftab = ${st.a}, Shabnam = ${st.a} + 3 = ${st.a + 3}` }];
          if (st.scenario === 'laddu') return [{ cls: 'orange', text: `Cost = 35×${st.c} + 60×${st.j} = ₹${35 * st.c + 60 * st.j}` }];
          return [
            { cls: 'blue', text: `5u = ${5 * st.u}` },
            { cls: 'purple', text: `5 + u = ${5 + st.u}` }
          ];
        },
        getObservation(st) {
          if (st.scenario === 'age') return `No matter how Aftab's age (a = ${st.a}) changes, Shabnam's age (a + 3) always stays 3 years ahead!`;
          if (st.scenario === 'laddu') return `In 35c + 60j, "35c" means 35 × c (cost of ${st.c} coconuts = ₹${35 * st.c}) plus 60 × j (₹${60 * st.j}).`;
          return `Every occurrence of "u" takes ${st.u}. Compare 5u (${5 * st.u}) vs 5 + u (${5 + st.u}): 5u is multiplication, NOT addition or concatenation!`;
        },
        renderStage(st) {
          if (st.scenario === 'age') {
            return `
              <div style="display:flex;flex-direction:column;gap:12px;">
                <div class="ml-box ml-box-blue">
                  <strong class="ml-box-lbl">Shabnam &amp; Aftab's Ages (Rule: s = a + 3)</strong>
                  Aftab's age <strong>a = ${st.a} years</strong> &rarr; Shabnam's age = <strong>${st.a} + 3 = ${st.a + 3} years</strong>.
                </div>
                <table class="ml-data-table">
                  <thead><tr><th>Aftab (a)</th><th>Expression (a + 3)</th><th>Shabnam's Age</th></tr></thead>
                  <tbody>
                    ${[6, 10, st.a, 18, 25].map(v => `
                      <tr style="${v === st.a ? 'background:var(--ml-blue-soft);font-weight:800;' : ''}">
                        <td class="num">${v}</td><td class="num">${v} + 3</td><td class="num">${v + 3}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `;
          }
          if (st.scenario === 'laddu') {
            return `
              <div class="ml-box ml-box-orange">
                <strong class="ml-box-lbl">Ketaki's Laddu Supplies: 35c + 60j</strong>
                <div>c = ${st.c} coconuts at ₹35 each = <strong>₹${35 * st.c}</strong></div>
                <div>j = ${st.j} kg jaggery at ₹60/kg = <strong>₹${60 * st.j}</strong></div>
                <div style="margin-top:8px;font-size:1.05rem;">Total = 35(${st.c}) + 60(${st.j}) = <strong>₹${35 * st.c + 60 * st.j}</strong></div>
              </div>
            `;
          }
          return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Expression 5u (= 5 × u)</strong>
                <div style="font-size:1.1rem;font-weight:800;">5 × ${st.u} = ${5 * st.u}</div>
                <div style="font-size:0.78rem;margin-top:4px;">u + u + u + u + u (repeated u = ${st.u})</div>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Expression 5 + u</strong>
                <div style="font-size:1.1rem;font-weight:800;">5 + ${st.u} = ${5 + st.u}</div>
                <div style="font-size:0.78rem;margin-top:4px;">Add 5 once to u = ${st.u}</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Scenario</div>
              <button class="ml-btn ${st.scenario === 'age' ? 'active' : ''}" onclick="MathLabCore.act('sc','age')">Shabnam's Age (a + 3)</button>
              <button class="ml-btn ${st.scenario === 'laddu' ? 'active' : ''}" onclick="MathLabCore.act('sc','laddu')">Laddus (35c + 60j)</button>
              <button class="ml-btn ${st.scenario === '5u' ? 'active' : ''}" onclick="MathLabCore.act('sc','5u')">5u vs 5 + u</button>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Letter Values</div>
              ${st.scenario === 'age' ? `<label style="font-size:0.75rem;color:var(--ml-sub);">a = ${st.a}<input type="range" min="1" max="40" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>` : ''}
              ${st.scenario === 'laddu' ? `<label style="font-size:0.75rem;color:var(--ml-sub);">c = ${st.c}<input type="range" min="0" max="15" value="${st.c}" oninput="MathLabCore.act('c',this.value)"></label><label style="font-size:0.75rem;color:var(--ml-sub);">j = ${st.j}<input type="range" min="0" max="15" value="${st.j}" oninput="MathLabCore.act('j',this.value)"></label>` : ''}
              ${st.scenario === '5u' ? `<label style="font-size:0.75rem;color:var(--ml-sub);">u = ${st.u}<input type="range" min="0" max="12" value="${st.u}" oninput="MathLabCore.act('u',this.value)"></label>` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'sc') st.scenario = val;
          else st[name] = Number(val);
        }
      },

      {
        id: '7.4.2',
        num: '4.2',
        shortTitle: 'Formulas & Split Area',
        title: '4.2 Geometry Perimeters & Split-Rectangle Area Formula',
        explore: 'Discover how letter-numbers express regular polygon perimeters (3s, 4s, 5s, ns) and NCERT’s split-rectangle identity k(a + b) = ka + kb.',
        keyTerms: 'General Perimeter Rule, Split Rectangle Area k·(a + b).',
        instruction: 'Adjust dimensions k, a, b on the split rectangle or change polygon side count n.',
        initState() {
          return { mode: 'rect', k: 4, a: 5, b: 3, polyN: 5, s: 4 };
        },
        getReadout(st) {
          return st.mode === 'rect'
            ? [{ cls: 'blue', text: `Area = ${st.k}(${st.a}+${st.b}) = ${st.k * (st.a + st.b)} sq u` }]
            : [{ cls: 'purple', text: `${st.polyN}-gon Perimeter = ${st.polyN} × ${st.s} = ${st.polyN * st.s}` }];
        },
        getSteps(st) {
          if (st.mode === 'rect') {
            const sum = st.a + st.b, tot = st.k * sum;
            return [
              { title: '1. Total Area Combining Two Parts', formula: `k(a + b) = ${st.k}(${st.a} + ${st.b}) = ${st.k} × ${sum}`, sub: `Height ${st.k} spans the merged width (${st.a} + ${st.b}).`, result: `${tot} sq u` },
              { title: '2. Distribute Across Each Sub-Rectangle', formula: `ka + kb = (${st.k}×${st.a}) + (${st.k}×${st.b}) = ${st.k * st.a} + ${st.k * st.b} = ${tot}`, sub: 'Both forms always evaluate to the identical area — illustrating algebra’s distributive law!', result: `Verified = ${tot}` }
            ];
          }
          return [
            { title: '1. Regular Polygon Perimeter Formula', formula: `P = n × s = ${st.polyN} × ${st.s}`, sub: `All ${st.polyN} equal sides measure ${st.s} units each.`, result: `${st.polyN * st.s}` }
          ];
        },
        getObservation(st) {
          return st.mode === 'rect'
            ? `Big rectangle = (${st.a} + ${st.b}) × ${st.k} = ${st.k * (st.a + st.b)}, matching left (${st.k}×${st.a}=${st.k * st.a}) + right (${st.k}×${st.b}=${st.k * st.b}).`
            : `Every regular ${st.polyN}-sided polygon of side s has perimeter formula P = ${st.polyN}s.`;
        },
        renderSVG(st) {
          if (st.mode === 'rect') {
            const scale = 32;
            const x0 = 120, y0 = 90;
            const wA = st.a * scale, wB = st.b * scale, h = st.k * scale;
            return `
              <rect x="${x0}" y="${y0}" width="${wA}" height="${h}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
              <rect x="${x0 + wA}" y="${y0}" width="${wB}" height="${h}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.5" />
              <text x="${x0 + wA / 2}" y="${y0 + h / 2 + 5}" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ml-blue)">k·a = ${st.k * st.a}</text>
              <text x="${x0 + wA + wB / 2}" y="${y0 + h / 2 + 5}" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ml-orange)">k·b = ${st.k * st.b}</text>
              <text x="${x0 - 16}" y="${y0 + h / 2 + 5}" text-anchor="end" font-size="13" font-weight="800" fill="var(--ml-ink)">k=${st.k}</text>
              <text x="${x0 + wA / 2}" y="${y0 - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">a=${st.a}</text>
              <text x="${x0 + wA + wB / 2}" y="${y0 - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-orange)">b=${st.b}</text>
            `;
          }
          const cx = 340, cy = 205, rad = 95 + st.s * 6;
          const pts = [];
          for (let i = 0; i < st.polyN; i++) {
            const ang = -Math.PI / 2 + (i * 2 * Math.PI) / st.polyN;
            pts.push(`${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`);
          }
          return `
            <polygon points="${pts.join(' ')}" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="3" />
            <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ml-ink)">P = ${st.polyN}s = ${st.polyN * st.s}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Model Mode</div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.mode === 'rect' ? 'active' : ''}" onclick="MathLabCore.act('mode','rect')">Split Rectangle</button>
                <button class="ml-btn ${st.mode === 'poly' ? 'active' : ''}" onclick="MathLabCore.act('mode','poly')">Polygon Formula</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              ${st.mode === 'rect' ? `
                <label style="font-size:0.75rem;color:var(--ml-sub);">k = ${st.k}<input type="range" min="2" max="7" value="${st.k}" oninput="MathLabCore.act('k',this.value)"></label>
                <label style="font-size:0.75rem;color:var(--ml-sub);">a = ${st.a}<input type="range" min="2" max="9" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
                <label style="font-size:0.75rem;color:var(--ml-sub);">b = ${st.b}<input type="range" min="1" max="7" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
              ` : `
                <label style="font-size:0.75rem;color:var(--ml-sub);">Sides n = ${st.polyN}<input type="range" min="3" max="8" value="${st.polyN}" oninput="MathLabCore.act('polyN',this.value)"></label>
                <label style="font-size:0.75rem;color:var(--ml-sub);">Side length s = ${st.s}<input type="range" min="1" max="10" value="${st.s}" oninput="MathLabCore.act('s',this.value)"></label>
              `}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          else st[name] = Number(val);
        }
      },

      {
        id: '7.4.3',
        num: '4.3',
        shortTitle: 'Simplify & Equivalence',
        title: '4.3 Like Terms, Simplification & Counterexamples',
        explore: 'Combine matching letter terms (like 7p − 3q + 8p − 4q) and test candidate expressions side by side across multiple inputs.',
        keyTerms: 'Like Terms, Simplification, Equivalent vs Non-Equivalent Expressions.',
        instruction: 'Adjust p and q (or x) and compare original vs simplified/mistaken forms across inputs.',
        initState() {
          return { p: 4, q: 2, testIdx: 0 };
        },
        getReadout(st) {
          const orig = 7 * st.p - 3 * st.q + 8 * st.p - 4 * st.q;
          const simp = 15 * st.p - 7 * st.q;
          return [
            { cls: 'blue', text: `Charu Rounds Sum = ${orig}` },
            { cls: 'green', text: `Simplified (15p − 7q) = ${simp}` }
          ];
        },
        getSteps(st) {
          const val = 15 * st.p - 7 * st.q;
          return [
            { title: '1. Collect Like Terms Together', formula: `p-terms combine → 15p   |   q-terms combine → −7q`, sub: 'Group coefficients of identical letter-numbers; unlike terms (p and q) never merge.', result: `15p − 7q` },
            { title: '2. Substitute Numerical Values', formula: `15(${st.p}) − 7(${st.q}) = ${15 * st.p} − ${7 * st.q} = ${val}`, sub: 'Expanded rounds and simplified expression give identical scores!', result: `${val}` }
          ];
        },
        getObservation(st) {
          return `Grouping like terms: (7p + 8p) + (−3q − 4q) = 15p − 7q. Testing p=${st.p}, q=${st.q} gives ${15 * st.p - 7 * st.q} on both!`;
        },
        renderStage(st) {
          const vals = [1, 2, 3, 5];
          const pairs = [
            { e1: '2x + 3x', f1: x => 5 * x, e2: '5x', f2: x => 5 * x, eq: true },
            { e1: '5u', f1: x => 5 * x, e2: '5 + u', f2: x => 5 + x, eq: false },
            { e1: '4(x + 2) - 2', f1: x => 4 * (x + 2) - 2, e2: '4x + 6', f2: x => 4 * x + 6, eq: true }
          ];
          const cur = pairs[st.testIdx];
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Like-Term Grouping: (7p − 3q) + (8p − 4q)</strong>
                Combined = <strong>(7 + 8)p − (3 + 4)q = 15p − 7q</strong> = ${15 * st.p - 7 * st.q} (at p=${st.p}, q=${st.q})
              </div>
              <table class="ml-data-table">
                <thead><tr><th>Input</th><th>${cur.e1}</th><th>${cur.e2}</th><th>Equal?</th></tr></thead>
                <tbody>
                  ${vals.map(v => {
                    const a = cur.f1(v), b = cur.f2(v);
                    return `<tr><td class="num">${v}</td><td class="num">${a}</td><td class="num">${b}</td><td>${a === b ? '✓ Same' : '✗ Counterexample!'}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Evaluate Like Terms: p=${st.p}, q=${st.q}</div>
              <input type="range" min="1" max="10" value="${st.p}" oninput="MathLabCore.act('p',this.value)">
              <input type="range" min="0" max="6" value="${st.q}" oninput="MathLabCore.act('q',this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Equivalence Tester</div>
              <button class="ml-btn ${st.testIdx === 0 ? 'active' : ''}" onclick="MathLabCore.act('ti',0)">2x + 3x vs 5x</button>
              <button class="ml-btn ${st.testIdx === 1 ? 'active' : ''}" onclick="MathLabCore.act('ti',1)">5u vs 5 + u (Non-Equivalent)</button>
              <button class="ml-btn ${st.testIdx === 2 ? 'active' : ''}" onclick="MathLabCore.act('ti',2)">4(x+2) − 2 vs 4x + 6</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'ti') st.testIdx = Number(val);
          else st[name] = Number(val);
        }
      },

      {
        id: '7.4.4',
        num: '4.4',
        shortTitle: 'Pattern Rules',
        title: '4.4 Matchstick Patterns & 4-Column Grid Formulas',
        explore: 'Observe growing matchstick "L" chains (2n), linked square chains (4n + 1), and NCERT’s 4-column grid formula 4(r − 1) + c.',
        keyTerms: 'Step Number (n), General Rule, Row/Column Indexing.',
        instruction: 'Increase step number n to watch new matchsticks appear, or click any cell in the 4-column grid to verify 4(r − 1) + c.',
        initState() {
          return { pat: 'sqChain', n: 3, selRow: 2, selCol: 3 };
        },
        countAt(pat, n) {
          return pat === 'L' ? 2 * n : 4 * n + 1;
        },
        getReadout(st) {
          return st.pat === 'grid4'
            ? [{ cls: 'purple', text: `Row ${st.selRow}, Col ${st.selCol} → ${4 * (st.selRow - 1) + st.selCol}` }]
            : [{ cls: 'blue', text: `Step n = ${st.n} → ${this.countAt(st.pat, st.n)} pieces` }];
        },
        getObservation(st) {
          if (st.pat === 'L') return `Each L needs 2 matchsticks, so Step ${st.n} uses 2 × ${st.n} = ${2 * st.n}. Formula: 2n.`;
          if (st.pat === 'sqChain') return `Notice Step 1 starts with 5 squares and adds 4 each step: 5 + 4(n − 1) = 4n + 1!`;
          return `Every row adds 4. Value at Row r, Column c is strictly 4(r − 1) + c (assuming constant +4 row growth).`;
        },
        renderSVG(st) {
          if (st.pat === 'grid4') {
            let out = '';
            for (let r = 1; r <= 5; r++) {
              for (let c = 1; c <= 4; c++) {
                const v = 4 * (r - 1) + c;
                const sel = r === st.selRow && c === st.selCol;
                const x = 180 + (c - 1) * 78, y = 45 + (r - 1) * 66;
                out += `
                  <g style="cursor:pointer;" onclick="MathLabCore.act('cell',[${r},${c}])">
                    <rect x="${x}" y="${y}" width="72" height="58" rx="9" fill="${sel ? 'var(--ml-purple-soft)' : 'var(--ml-surface)'}" stroke="${sel ? 'var(--ml-purple)' : 'var(--ml-border)'}" stroke-width="${sel ? 2.4 : 1.2}" />
                    <text x="${x + 36}" y="${y + 34}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ml-ink)">${v}</text>
                  </g>
                `;
              }
            }
            return out;
          }
          let out = '';
          const n = st.n;
          if (st.pat === 'L') {
            for (let i = 0; i < n; i++) {
              const x = 60 + i * 74, y = 150;
              out += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 70}" stroke="var(--ml-orange)" stroke-width="5" stroke-linecap="round" />
                      <line x1="${x}" y1="${y + 70}" x2="${x + 52}" y2="${y + 70}" stroke="var(--ml-blue)" stroke-width="5" stroke-linecap="round" />`;
            }
          } else {
            const count = 4 * n + 1;
            out += `<text x="340" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-cyan)">Step ${n}: 5 center/base + ${n - 1} × 4 arms = ${count} unit squares</text>`;
            const cx = 340, cy = 228, s = n >= 6 ? 19 : 22;
            const coords = [[0, 0]];
            for (let k = 1; k <= n; k++) {
              coords.push([k, 0], [-k, 0], [0, k], [0, -k]);
            }
            coords.forEach(([gx, gy]) => {
              const isBase = Math.abs(gx) <= 1 && Math.abs(gy) <= 1;
              out += `<rect x="${cx + gx * s - s / 2}" y="${cy + gy * s - s / 2}" width="${s - 2}" height="${s - 2}" rx="3"
                fill="${isBase ? 'var(--ml-blue)' : 'var(--ml-orange)'}" fill-opacity="0.75" stroke="var(--ml-ink)" stroke-width="0.9" />`;
            });
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Pattern Family</div>
              <button class="ml-btn ${st.pat === 'sqChain' ? 'active' : ''}" onclick="MathLabCore.act('pat','sqChain')">Cross Squares (4n + 1)</button>
              <button class="ml-btn ${st.pat === 'L' ? 'active' : ''}" onclick="MathLabCore.act('pat','L')">Matchstick L Chain (2n)</button>
              <button class="ml-btn ${st.pat === 'grid4' ? 'active' : ''}" onclick="MathLabCore.act('pat','grid4')">4-Column Grid 4(r−1)+c</button>
            </div>
            ${st.pat !== 'grid4' ? `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label">Step n = ${st.n}</div>
                <input type="range" min="1" max="7" value="${st.n}" oninput="MathLabCore.act('n', this.value)">
              </div>
            ` : ''}
          `;
        },
        action(st, name, val) {
          if (name === 'pat') st.pat = val;
          else if (name === 'n') st.n = Number(val);
          else if (name === 'cell') { st.selRow = val[0]; st.selCol = val[1]; }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-4', Ch7_4);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_4;
})(typeof window !== 'undefined' ? window : globalThis);
