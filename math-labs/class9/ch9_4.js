/**
 * Class 9 — Part I, Chapter 4: Exploring Algebraic Identities (NCERT Ganita Manjari)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function verifySquareSum(a, b) {
    return { lhs: (a + b) * (a + b), a2: a * a, twoAb: 2 * a * b, b2: b * b, rhs: a * a + 2 * a * b + b * b };
  }

  function verifySquareDiff(a, b) {
    return { lhs: (a - b) * (a - b), a2: a * a, twoAb: 2 * a * b, b2: b * b, rhs: a * a - 2 * a * b + b * b };
  }

  function verifyDiffSquares(a, b) {
    return { lhs: (a + b) * (a - b), rhs: a * a - b * b };
  }

  const Ch9_4 = {
    num: 4, displayNum: 4, grade: 9, part: 1,
    title: 'Exploring Algebraic Identities',
    subtitle: 'Prove (a+b)², (a−b)², and a²−b² using area tiles and apply identities for fast calculations',
    icon: '🧩',
    verifySquareSum, verifySquareDiff, verifyDiffSquares,
    modules: [
      {
        id: '9.4.1', num: '4.1', shortTitle: '(a + b)² Tiles',
        title: '4.1 Geometric Area Proof of (a + b)² = a² + 2ab + b²',
        explore: 'A square of side (a + b) splits cleanly into four rectangular regions: one a×a square, two a×b rectangles, and one b×b square — NEVER just a² + b²!',
        realWorld: 'Expanding garden plots or patio tiles by length b on both sides adds two side strips (2ab) plus a corner square (b²).',
        keyTerms: 'Algebraic Identity, Area Model, Cross Term (2ab).',
        instruction: 'Adjust a and b sliders to resize all four regions and verify LHS = RHS.',
        initState() { return { a: 6, b: 3 }; },
        getReadout(st) {
          const r = verifySquareSum(st.a, st.b);
          return [
            { cls: 'blue', text: `(${st.a} + ${st.b})² = ${r.lhs}` },
            { cls: 'green', text: `${r.a2} + ${r.twoAb} + ${r.b2} = ${r.rhs}` }
          ];
        },
        getSteps(st) {
          const r = verifySquareSum(st.a, st.b);
          return [
            { title: 'Blue Square Region (a × a)', formula: 'a²', sub: `${st.a} × ${st.a}`, result: `${r.a2}` },
            { title: 'Two Orange Rectangle Strips', formula: '2 × (a × b)', sub: `2 × (${st.a} × ${st.b}) = ${st.a * st.b} + ${st.a * st.b}`, result: `${r.twoAb}` },
            { title: 'Green Corner Square (b × b)', formula: 'b²', sub: `${st.b} × ${st.b}`, result: `${r.b2}` },
            { title: 'Sum All 4 Area Tiles', formula: '(a + b)² = a² + 2ab + b²', sub: `${r.a2} + ${r.twoAb} + ${r.b2} = (${st.a + st.b})²`, result: `${r.rhs}` }
          ];
        },
        getObservation(st) {
          const r = verifySquareSum(st.a, st.b);
          return `Total area (${st.a}+${st.b})² = ${r.lhs} equals a² (${r.a2}) + 2ab (${r.twoAb}) + b² (${r.b2}) = ${r.rhs}. Notice the two orange ab rectangles are why (a+b)² ≠ a² + b²!`;
        },
        renderSVG(st) {
          const sc = 22, x0 = 200, y0 = 55;
          const wa = st.a * sc, wb = st.b * sc;
          return `
            <rect x="${x0}" y="${y0}" width="${wa}" height="${wa}" fill="var(--ml-blue)" fill-opacity="0.35" stroke="var(--ml-blue)" stroke-width="2" />
            <rect x="${x0 + wa}" y="${y0}" width="${wb}" height="${wa}" fill="var(--ml-orange)" fill-opacity="0.35" stroke="var(--ml-orange)" stroke-width="2" />
            <rect x="${x0}" y="${y0 + wa}" width="${wa}" height="${wb}" fill="var(--ml-orange)" fill-opacity="0.35" stroke="var(--ml-orange)" stroke-width="2" />
            <rect x="${x0 + wa}" y="${y0 + wa}" width="${wb}" height="${wb}" fill="var(--ml-green)" fill-opacity="0.4" stroke="var(--ml-green)" stroke-width="2" />
            <text x="${x0 + wa / 2}" y="${y0 + wa / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">a² = ${st.a * st.a}</text>
            <text x="${x0 + wa + wb / 2}" y="${y0 + wa / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">ab=${st.a * st.b}</text>
            <text x="${x0 + wa / 2}" y="${y0 + wa + wb / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">ab=${st.a * st.b}</text>
            <text x="${x0 + wa + wb / 2}" y="${y0 + wa + wb / 2 + 5}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-ink)">b²=${st.b * st.b}</text>
            <text x="${x0 + (wa + wb) / 2}" y="${y0 - 14}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-cyan)">Side = a + b = ${st.a + st.b}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Length a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" aria-label="Length a" min="2" max="9" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Length b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" aria-label="Length b" min="1" max="5" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Choose positive integers a and b so the two orange rectangles together have area 2ab = 24 and a > b.',
          type: 'state',
          hint: '2ab = 24 means a × b = 12 with a > b (such as a=6, b=2 or a=4, b=3).',
          verify(st) {
            return (2 * st.a * st.b === 24 && st.a > st.b)
              ? { ok: true, msg: `Verified! 2(${st.a})(${st.b}) = 24 and (${st.a}+${st.b})² = ${(st.a + st.b) ** 2}.` }
              : { ok: false, msg: `Currently 2ab = ${2 * st.a * st.b}. Adjust for 2ab = 24 with a > b.` };
          }
        }
      },

      {
        id: '9.4.2', num: '4.2', shortTitle: '(a − b)² Tiles',
        title: '4.2 Geometric Proof of (a − b)² = a² − 2ab + b²',
        explore: 'Start with an a×a square and subtract two a×b strips along the right and bottom. Since the corner b×b was subtracted TWICE, add +b² back once!',
        realWorld: 'Trims and borders cut from two edges of a square sheet overlap at the corner, requiring the corner b² to be added back.',
        keyTerms: 'Overlap Corner (+b²), Subtraction Identity (a−b)².',
        instruction: 'Adjust a and b (a > b) and inspect why +b² must be added back.',
        initState() { return { a: 8, b: 3 }; },
        getReadout(st) {
          const r = verifySquareDiff(st.a, st.b);
          return [
            { cls: 'blue', text: `(${st.a} − ${st.b})² = ${r.lhs}` },
            { cls: 'green', text: `${r.a2} − ${r.twoAb} + ${r.b2} = ${r.rhs}` }
          ];
        },
        getSteps(st) {
          const d = st.a - st.b, a2 = st.a * st.a, ab2 = 2 * st.a * st.b, b2 = st.b * st.b;
          return [
            { title: '1. Direct Evaluation of (a − b)²', formula: `(${st.a} − ${st.b})² = (${d})² = ${d * d}`, sub: 'Subtract inside parentheses first, then square.', result: `LHS = ${d * d}` },
            { title: '2. Subtract Two ab Strips & Add Corner Overlap b²', formula: `a² − 2ab + b² = ${a2} − ${ab2} + ${b2} = ${a2 - ab2 + b2}`, sub: `Subtracting BOTH a×b strips removes the corner b×b TWICE, so +b² restores it!`, result: `RHS = ${d * d} ✓` }
          ];
        },
        getObservation(st) {
          const r = verifySquareDiff(st.a, st.b);
          return `a² (${r.a2}) minus two strips (${r.twoAb}) removes corner b² (${r.b2}) twice, so adding +${r.b2} yields exact (${st.a}−${st.b})² = ${r.rhs}.`;
        },
        renderSVG(st) {
          const sc = 24, x0 = 220, y0 = 55;
          const wa = st.a * sc, wb = st.b * sc, wd = (st.a - st.b) * sc;
          return `
            <rect x="${x0}" y="${y0}" width="${wd}" height="${wd}" fill="var(--ml-green)" fill-opacity="0.38" stroke="var(--ml-green)" stroke-width="2.4" />
            <rect x="${x0 + wd}" y="${y0}" width="${wb}" height="${wd}" fill="var(--ml-rose)" fill-opacity="0.22" stroke="var(--ml-rose)" stroke-width="1.5" stroke-dasharray="4,3" />
            <rect x="${x0}" y="${y0 + wd}" width="${wd}" height="${wb}" fill="var(--ml-rose)" fill-opacity="0.22" stroke="var(--ml-rose)" stroke-width="1.5" stroke-dasharray="4,3" />
            <rect x="${x0 + wd}" y="${y0 + wd}" width="${wb}" height="${wb}" fill="var(--ml-orange)" fill-opacity="0.45" stroke="var(--ml-orange)" stroke-width="2" />
            <text x="${x0 + wd / 2}" y="${y0 + wd / 2 + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">(a−b)² = ${(st.a - st.b) ** 2}</text>
            <text x="${x0 + wd + wb / 2}" y="${y0 + wd + wb / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ml-ink)">+b²=${st.b * st.b}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Outer Side a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" aria-label="Outer side a" min="5" max="10" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Removed b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" aria-label="Removed width b" min="1" max="${st.a - 1}" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          st[name] = Number(val);
          if (st.b >= st.a) st.b = st.a - 1;
        },
        challenge: {
          prompt: 'Using (a − b)² = a² − 2ab + b², compute 97² mentally by picking 97 = 100 − 3.',
          type: 'numeric',
          placeholder: 'Enter 97²...',
          hint: '100² − 2(100)(3) + 3² = 10000 − 600 + 9.',
          verify(st, ans) {
            return Number(ans) === 9409
              ? { ok: true, msg: 'Correct! 10000 − 600 + 9 = 9409.' }
              : { ok: false, msg: 'Try 10000 − 600 + 9 carefully!' };
          }
        }
      },

      {
        id: '9.4.3', num: '4.3', shortTitle: 'a² − b² Rearrange',
        title: '4.3 Difference of Squares: (a + b)(a − b) = a² − b²',
        explore: 'Cut a b×b corner from an a×a square. Slice the remaining bottom strip (a−b)×b and swing it next to the right edge to form one rectangle of dimensions (a+b) by (a−b)!',
        realWorld: 'Speed-multiplying 98 × 102 = (100 − 2)(100 + 2) = 10000 − 4 = 9996.',
        keyTerms: 'Difference of Two Squares, Area Conservation.',
        instruction: 'Toggle between the cut L-shape (a² − b²) and the rearranged rectangle (a+b)(a−b).',
        initState() { return { a: 7, b: 3, rearranged: false }; },
        getReadout(st) {
          const r = verifyDiffSquares(st.a, st.b);
          return [
            { cls: 'blue', text: `a² − b² = ${st.a * st.a} − ${st.b * st.b} = ${r.rhs}` },
            { cls: 'green', text: `(a+b)(a−b) = ${st.a + st.b} × ${st.a - st.b} = ${r.lhs}` }
          ];
        },
        getSteps(st) {
          const r = verifyDiffSquares(st.a, st.b);
          return [
            { title: 'Subtract Corner b² from a²', formula: 'a² − b²', sub: `${st.a * st.a} − ${st.b * st.b}`, result: `${r.rhs}` },
            { title: 'Rearranged Rectangle Dimensions', formula: '(a + b) × (a − b)', sub: `(${st.a} + ${st.b}) × (${st.a} − ${st.b}) = ${st.a + st.b} × ${st.a - st.b}`, result: `${r.lhs}` }
          ];
        },
        getObservation(st) {
          return st.rearranged
            ? `Rearranged into one (${st.a + st.b}) × (${st.a - st.b}) rectangle — area remains strictly ${(st.a + st.b) * (st.a - st.b)}!`
            : `Square a² (${st.a * st.a}) minus corner b² (${st.b * st.b}) equals ${(st.a) ** 2 - (st.b) ** 2}. Click Rearrange to prove it equals (a+b)(a−b)!`;
        },
        renderSVG(st) {
          const sc = 22, x0 = 150, y0 = 75;
          const wa = st.a * sc, wb = st.b * sc, wd = (st.a - st.b) * sc;
          if (!st.rearranged) {
            return `
              <rect x="${x0}" y="${y0}" width="${wa}" height="${wd}" fill="var(--ml-blue)" fill-opacity="0.36" stroke="var(--ml-blue)" stroke-width="2" />
              <rect x="${x0}" y="${y0 + wd}" width="${wd}" height="${wb}" fill="var(--ml-orange)" fill-opacity="0.4" stroke="var(--ml-orange)" stroke-width="2" />
              <rect x="${x0 + wd}" y="${y0 + wd}" width="${wb}" height="${wb}" fill="none" stroke="var(--ml-rose)" stroke-width="1.8" stroke-dasharray="4,3" />
              <text x="${x0 + wa / 2}" y="${y0 + wd / 2 + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">a × (a−b)</text>
              <text x="${x0 + wd / 2}" y="${y0 + wd + wb / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-ink)">(a−b)×b</text>
              <text x="${x0 + wd + wb / 2}" y="${y0 + wd + wb / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ml-rose)">−b²</text>
            `;
          }
          return `
            <rect x="${x0}" y="${y0}" width="${wa}" height="${wd}" fill="var(--ml-blue)" fill-opacity="0.36" stroke="var(--ml-blue)" stroke-width="2" />
            <rect x="${x0 + wa}" y="${y0}" width="${wb}" height="${wd}" fill="var(--ml-orange)" fill-opacity="0.4" stroke="var(--ml-orange)" stroke-width="2" />
            <text x="${x0 + (wa + wb) / 2}" y="${y0 + wd + 24}" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ml-green)">Width = a + b = ${st.a + st.b}  |  Height = a − b = ${st.a - st.b}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" aria-label="Side a" min="4" max="9" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" aria-label="Cut b" min="1" max="${st.a - 1}" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <button class="ml-btn primary" onclick="MathLabCore.act('flip')">${st.rearranged ? '↺ Show Cut L-Shape' : '▶ Rearrange into (a+b)(a−b)'}</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'flip') st.rearranged = !st.rearranged;
          else { st[name] = Number(val); if (st.b >= st.a) st.b = st.a - 1; }
        },
        challenge: {
          prompt: 'Evaluate 105 × 95 mentally using a² − b² (with a = 100, b = 5).',
          type: 'numeric',
          placeholder: 'Enter 105 × 95...',
          hint: '(100 + 5)(100 − 5) = 100² − 5² = 10000 − 25.',
          verify(st, ans) {
            return Number(ans) === 9975
              ? { ok: true, msg: 'Exact! 10000 − 25 = 9975.' }
              : { ok: false, msg: 'Compute 100² − 5² carefully!' };
          }
        }
      },

      {
        id: '9.4.4', num: '4.4', shortTitle: 'Identity Verifier',
        title: '4.4 (x + p)(x + q) Expansion & Missing Term Verifier',
        explore: 'Compare the general rectangle product (x + p)(x + q) = x² + (p + q)x + pq and test numerical checks against common student errors!',
        realWorld: 'Quadratic area growth models expand products of linear shifts into polynomial form.',
        keyTerms: 'Sum of Constants (p+q), Product (pq), Binomial Expansion Verification.',
        instruction: 'Change x, p, q to verify every term of x² + (p+q)x + pq.',
        initState() { return { x: 10, p: 4, q: -2 }; },
        getReadout(st) {
          const lhs = (st.x + st.p) * (st.x + st.q);
          const rhs = st.x * st.x + (st.p + st.q) * st.x + st.p * st.q;
          return [
            { cls: 'blue', text: `(${st.x}+${st.p})(${st.x}+${st.q}) = ${lhs}` },
            { cls: 'green', text: `x² + (${st.p + st.q})x + (${st.p * st.q}) = ${rhs}` }
          ];
        },
        getSteps(st) {
          const f1 = st.x + st.p, f2 = st.x + st.q, lhs = f1 * f2;
          const sumPQ = st.p + st.q, prodPQ = st.p * st.q;
          return [
            { title: '1. Multiply Factors Directly', formula: `(${st.x} + ${st.p})(${st.x} + ${st.q}) = (${f1}) × (${f2}) = ${lhs}`, sub: 'LHS factor product.', result: `LHS = ${lhs}` },
            { title: '2. Expand Using (x+p)(x+q) = x² + (p+q)x + pq', formula: `${st.x}² + (${sumPQ})(${st.x}) + (${prodPQ}) = ${st.x * st.x} + ${sumPQ * st.x} + ${prodPQ} = ${lhs}`, sub: 'Linear x-coefficient equals SUM (p+q); constant equals PRODUCT (pq)!', result: `= ${lhs} ✓` }
          ];
        },
        getObservation(st) {
          return `Notice the middle coefficient is p + q = ${st.p + st.q} and the constant term is p × q = ${st.p * st.q}.`;
        },
        renderStage(st) {
          const x2 = st.x * st.x, mid = (st.p + st.q) * st.x, pq = st.p * st.q;
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">General Identity</strong>
                <div style="font-family:var(--font-mono);font-size:1.15rem;font-weight:800;">(x + p)(x + q) = x² + (p + q)x + pq</div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;">
                <div class="ml-box ml-box-purple"><strong>x²</strong><div>${x2}</div></div>
                <div class="ml-box ml-box-orange"><strong>(p+q)x</strong><div>(${st.p + st.q})×${st.x} = ${mid}</div></div>
                <div class="ml-box ml-box-green"><strong>pq</strong><div>${st.p}×${st.q} = ${pq}</div></div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>x</span><span class="ml-ctrl-val">${st.x}</span></div>
              <input class="ml-slider" type="range" aria-label="Variable x" min="1" max="15" value="${st.x}" oninput="MathLabCore.act('x',this.value)">
              <div class="ml-ctrl-label"><span>p</span><span class="ml-ctrl-val">${st.p}</span></div>
              <input class="ml-slider" type="range" aria-label="Parameter p" min="-6" max="8" value="${st.p}" oninput="MathLabCore.act('p',this.value)">
              <div class="ml-ctrl-label"><span>q</span><span class="ml-ctrl-val">${st.q}</span></div>
              <input class="ml-slider" type="range" aria-label="Parameter q" min="-6" max="8" value="${st.q}" oninput="MathLabCore.act('q',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Find the missing middle coefficient k in (x + 7)(x − 3) = x² + kx − 21.',
          type: 'numeric',
          placeholder: 'Enter k...',
          hint: 'Middle coefficient is p + q = 7 + (−3).',
          verify(st, ans) {
            return Number(ans) === 4
              ? { ok: true, msg: 'Correct! 7 + (−3) = 4, so the middle term is +4x.' }
              : { ok: false, msg: 'Remember k = p + q = 7 + (−3)!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-4', Ch9_4);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_4;
})(typeof window !== 'undefined' ? window : globalThis);
