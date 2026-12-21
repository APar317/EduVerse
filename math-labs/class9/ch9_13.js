/**
 * Class 9 — Part II, Chapter 13: Two Variables, One Line (NCERT Ganita Manjari)
 * 4 Interactive Linear Equations in Two Variables Modules
 */
(function (global) {
  'use strict';

  function satisfiesEq(a, b, c, x, y) {
    return Math.abs(a * x + b * y - c) < 1e-6;
  }

  function interceptsOf(a, b, c) {
    return {
      xInt: Math.abs(a) > 1e-6 ? Math.round((c / a) * 100) / 100 : null,
      yInt: Math.abs(b) > 1e-6 ? Math.round((c / b) * 100) / 100 : null
    };
  }

  function solve2x2(a1, b1, c1, a2, b2, c2) {
    const det = a1 * b2 - a2 * b1;
    if (Math.abs(det) < 1e-6) {
      const same = Math.abs(a1 * c2 - a2 * c1) < 1e-6 && Math.abs(b1 * c2 - b2 * c1) < 1e-6;
      return { kind: same ? 'coincident' : 'parallel' };
    }
    const x = Math.round(((c1 * b2 - c2 * b1) / det) * 100) / 100;
    const y = Math.round(((a1 * c2 - a2 * c1) / det) * 100) / 100;
    return { kind: 'unique', x, y };
  }

  const OX = 340, OY = 210, STEP = 30;
  const toSvg = (x, y) => ({ x: OX + x * STEP, y: OY - y * STEP });

  const Ch9_13 = {
    num: 13, displayNum: 13, grade: 9, part: 2,
    title: 'Two Variables, One Line',
    subtitle: 'Graph ax + by = c, test ordered-pair solutions, inspect intercepts & solve simultaneous linear systems',
    icon: '📉',
    satisfiesEq, interceptsOf, solve2x2,
    modules: [
      {
        id: '9.13.1', num: '13.1', shortTitle: 'Graph ax + by = c',
        title: '13.1 Equation-to-Line Machine: ax + by = c',
        explore: 'Every ordered pair (x, y) that makes ax + by = c true lies on one straight line! Setting a = 0 creates a horizontal line y = c/b; setting b = 0 creates a vertical line x = c/a.',
        realWorld: 'Budget lines (₹20x + ₹10y = ₹100) plot every combination of two items costing a fixed total.',
        keyTerms: 'Linear Equation in 2 Variables, Solution Set, Horizontal (a=0), Vertical (b=0).',
        instruction: 'Adjust a, b, c sliders and inspect sample integer solutions along the line.',
        initState() { return { a: 2, b: 3, c: 6 }; },
        getReadout(st) {
          const ic = interceptsOf(st.a, st.b, st.c);
          return [
            { cls: 'blue', text: `${st.a}x + ${st.b}y = ${st.c}` },
            { cls: 'green', text: `X-int: ${ic.xInt === null ? 'None' : `(${ic.xInt}, 0)`}` },
            { cls: 'orange', text: `Y-int: ${ic.yInt === null ? 'None' : `(0, ${ic.yInt})`}` }
          ];
        },
        getSteps(st) {
          const xi = st.a !== 0 ? Number((st.c / st.a).toFixed(2)) : null;
          const yi = st.b !== 0 ? Number((st.c / st.b).toFixed(2)) : null;
          return [
            { title: '1. Find Axis Intercepts by Setting One Variable to 0', formula: `Set y=0 → ${st.a}x = ${st.c} ⇒ x=${xi ?? 'None'}  |  Set x=0 → ${st.b}y = ${st.c} ⇒ y=${yi ?? 'None'}`, sub: 'Two distinct coordinate points determine the straight solution line in ℝ².', result: xi !== null && yi !== null ? `(${xi},0) & (0,${yi})` : 'Parallel Line' },
            { title: '2. Verify Every Point on Line Satisfies ax + by = c', formula: `${st.a}x + (${st.b})y = ${st.c}`, sub: 'Every coordinate pair lying directly on the line solves the linear equation!', result: 'Infinite Line' }
          ];
        },
        getObservation(st) {
          if (st.a === 0 && st.b === 0) return st.c === 0 ? '0 = 0 holds for all points!' : '0 = non-zero has no solutions!';
          if (st.a === 0) return `With a = 0, equation reduces to y = ${(st.c / st.b).toFixed(2)} — a horizontal line parallel to the X-axis!`;
          if (st.b === 0) return `With b = 0, equation reduces to x = ${(st.c / st.a).toFixed(2)} — a vertical line parallel to the Y-axis!`;
          return `Infinitely many (x, y) pairs solve ${st.a}x + ${st.b}y = ${st.c}, all aligned along this single straight line.`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          if (Math.abs(st.b) > 1e-6) {
            const p1 = toSvg(-8, (st.c - st.a * -8) / st.b);
            const p2 = toSvg(8, (st.c - st.a * 8) / st.b);
            out += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--ml-blue)" stroke-width="3" />`;
          } else if (Math.abs(st.a) > 1e-6) {
            const xv = st.c / st.a;
            const p1 = toSvg(xv, -5), p2 = toSvg(xv, 5);
            out += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--ml-blue)" stroke-width="3" />`;
          }
          const ic = interceptsOf(st.a, st.b, st.c);
          if (ic.xInt !== null && Math.abs(ic.xInt) <= 8) out += H.svgPoint(toSvg(ic.xInt, 0), `(${ic.xInt},0)`, 'var(--ml-green)', '', core.showLabels);
          if (ic.yInt !== null && Math.abs(ic.yInt) <= 5) out += H.svgPoint(toSvg(0, ic.yInt), `(0,${ic.yInt})`, 'var(--ml-orange)', '', core.showLabels);
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Coefficient a</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input class="ml-slider" type="range" aria-label="Coefficient a" min="-4" max="4" value="${st.a}" oninput="MathLabCore.act('a',this.value)">
              <div class="ml-ctrl-label"><span>Coefficient b</span><span class="ml-ctrl-val">${st.b}</span></div>
              <input class="ml-slider" type="range" aria-label="Coefficient b" min="-4" max="4" value="${st.b}" oninput="MathLabCore.act('b',this.value)">
              <div class="ml-ctrl-label"><span>Constant c</span><span class="ml-ctrl-val">${st.c}</span></div>
              <input class="ml-slider" type="range" aria-label="Constant c" min="-8" max="12" value="${st.c}" oninput="MathLabCore.act('c',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Set a, b, c (with b ≠ 0) to produce a horizontal line y = 3!',
          type: 'state',
          hint: 'Set a = 0 and c / b = 3 (for example a = 0, b = 2, c = 6).',
          verify(st) {
            return (st.a === 0 && st.b !== 0 && Math.abs(st.c / st.b - 3) < 1e-6)
              ? { ok: true, msg: `Exact! 0x + ${st.b}y = ${st.c} simplifies to y = 3 (horizontal).` }
              : { ok: false, msg: 'Make a = 0 and c / b = 3!' };
          }
        }
      },

      {
        id: '9.13.2', num: '13.2', shortTitle: 'Test Point Solution',
        title: '13.2 Drag a Point: Does (x, y) Satisfy 2x − y = 4?',
        explore: 'Drag point P(x, y) across the plane! P turns GREEN only when 2x − y equals 4 — proving visually that "being a solution" means "lying on the line"!',
        realWorld: 'Inequality & constraint solvers verify candidate operating points against linear equations.',
        keyTerms: 'Solution Verification (LHS = RHS), On-Line Membership.',
        instruction: 'Drag P onto the blue line 2x − y = 4 at multiple lattice points.',
        supportsUndo: true,
        initState() { return { px: 1, py: 2 }; },
        getReadout(st) {
          const lhs = 2 * st.px - st.py;
          const ok = lhs === 4;
          return [
            { cls: 'blue', text: `Testing P(${st.px}, ${st.py})` },
            { cls: ok ? 'green' : 'rose', text: `2(${st.px}) − (${st.py}) = ${lhs} ${ok ? '= 4 ✓ SOLUTION!' : '≠ 4'}` }
          ];
        },
        getSteps(st) {
          const lhs = 2 * st.px - st.py, ok = lhs === 4;
          return [
            { title: '1. Substitute Point Coordinates Into Equation LHS', formula: `2(${st.px}) − (${st.py}) = ${2 * st.px} − (${st.py}) = ${lhs}`, sub: `Test whether (${st.px}, ${st.py}) lies ON the line 2x − y = 4.`, result: `LHS = ${lhs}` },
            { title: '2. Compare Against RHS = 4', formula: `${lhs} ${ok ? '==' : '≠'} 4`, sub: ok ? 'Exact match! Point lies ON the line (Satisfies solution set).' : `Off by ${lhs - 4} — point lies OFF the line!`, result: ok ? 'Solution ✓' : 'Not Solution' }
          ];
        },
        getObservation(st) {
          const lhs = 2 * st.px - st.py;
          return lhs === 4
            ? `P(${st.px}, ${st.py}) lies directly on 2x − y = 4 because 2(${st.px}) − ${st.py} = 4!`
            : `At (${st.px}, ${st.py}), LHS = ${lhs} ≠ 4, so P sits off the line.`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          const p1 = toSvg(-2, -8), p2 = toSvg(5, 6);
          out += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--ml-blue)" stroke-width="3" />`;
          const ok = (2 * st.px - st.py) === 4;
          out += H.svgPoint(toSvg(st.px, st.py), `P(${st.px},${st.py})`, ok ? 'var(--ml-green)' : 'var(--ml-rose)', 'dragP', core.showLabels);
          return out;
        },
        onDrag(st, id, pos, core, H) {
          if (id === 'dragP') {
            st.px = H.clamp(Math.round((pos.x - OX) / STEP), -8, 8);
            st.py = H.clamp(Math.round((OY - pos.y) / STEP), -5, 5);
          }
        },
        renderControls() {
          return `<div class="ml-ctrl-group"><div class="ml-box ml-box-blue">Drag P until 2x − y = 4 lights up GREEN! Try (0, −4), (2, 0), (3, 2), or (4, 4).</div></div>`;
        },
        challenge: {
          prompt: 'Drag P onto the line 2x − y = 4 in Quadrant I (where both x > 0 and y > 0)!',
          type: 'state',
          hint: 'Pick x = 3 → y = 2, or x = 4 → y = 4.',
          verify(st) {
            return (st.px > 0 && st.py > 0 && 2 * st.px - st.py === 4)
              ? { ok: true, msg: `Verified! (${st.px}, ${st.py}) is in Quadrant I and solves 2x − y = 4.` }
              : { ok: false, msg: `Currently P(${st.px}, ${st.py}) gives 2x−y = ${2 * st.px - st.py}.` };
          }
        }
      },

      {
        id: '9.13.3', num: '13.3', shortTitle: 'Intercepts & Context',
        title: '13.3 Real-World Linear Tradeoffs: Notebooks (₹20) & Pens (₹10)',
        explore: 'If 20x + 10y = 100 (or 2x + y = 10), buying 1 extra ₹20 notebook requires giving up 2 ₹10 pens — a constant slope of −2!',
        realWorld: 'Budget constraints and nutrition mixes balance two items along a straight downward line.',
        keyTerms: 'Constraint Line, Whole-Number Solutions, Tradeoff Rate.',
        instruction: 'Adjust Notebooks x (0 to 5) to see exact remaining Pens y.',
        initState() { return { x: 2 }; },
        getReadout(st) {
          const y = 10 - 2 * st.x;
          return [
            { cls: 'blue', text: `Notebooks x = ${st.x} (₹${20 * st.x})` },
            { cls: 'green', text: `Pens y = ${y} (₹${10 * y})` }
          ];
        },
        getObservation(st) {
          const y = 10 - 2 * st.x;
          return `20(${st.x}) + 10(${y}) = ₹100. Notice every +1 notebook reduces pens by −2!`;
        },
        renderStage(st) {
          const pts = [0, 1, 2, 3, 4, 5].map(x => ({ x, y: 10 - 2 * x }));
          return `
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Notebooks (x)</th><th>Pens (y = 10 − 2x)</th><th>Total Cost (20x + 10y)</th></tr></thead>
                <tbody>
                  ${pts.map(p => `<tr style="background:${p.x === st.x ? 'var(--ml-blue-soft)' : 'transparent'};"><td class="num">${p.x}</td><td class="num">${p.y}</td><td class="num">₹100</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Notebooks x</span><span class="ml-ctrl-val">${st.x}</span></div>
              <input class="ml-slider" type="range" aria-label="Notebooks x" min="0" max="5" value="${st.x}" oninput="MathLabCore.act('x',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st.x = Number(val); },
        challenge: {
          prompt: 'How many total non-negative integer combinations (x ≥ 0, y ≥ 0) satisfy 2x + y = 10?',
          type: 'numeric',
          placeholder: 'Count of combinations...',
          hint: 'Count x = 0, 1, 2, 3, 4, 5 in the table!',
          verify(st, ans) {
            return Number(ans) === 6
              ? { ok: true, msg: 'Exact! 6 integer combinations from (0, 10) down to (5, 0).' }
              : { ok: false, msg: 'Count every row with y ≥ 0!' };
          }
        }
      },

      {
        id: '9.13.4', num: '13.4', shortTitle: 'Simultaneous Lines',
        title: '13.4 Solving Two Equations Together: Where Two Lines Meet',
        explore: 'Graphing L₁: x + y = c₁ and L₂: x − y = c₂ finds the unique (x, y) solving BOTH equations simultaneously at their intersection!',
        realWorld: 'Supply-demand equilibrium and sum-and-difference word problems solve two linear constraints at once.',
        keyTerms: 'Simultaneous Equations, Intersection Point, Unique vs Parallel vs Coincident.',
        instruction: 'Adjust sum c₁ = x + y and difference c₂ = x − y to watch the intersection point solve both equations!',
        initState() { return { c1: 6, c2: 2 }; },
        getReadout(st) {
          const sol = solve2x2(1, 1, st.c1, 1, -1, st.c2);
          return [
            { cls: 'blue', text: `x + y = ${st.c1}` },
            { cls: 'orange', text: `x − y = ${st.c2}` },
            { cls: 'green', text: `Solution: (${sol.x}, ${sol.y})` }
          ];
        },
        getSteps(st) {
          const sol = solve2x2(1, 1, st.c1, 1, -1, st.c2);
          return [
            { title: 'Add Both Equations to Eliminate y', formula: '(x + y) + (x − y) = c₁ + c₂', sub: `2x = ${st.c1} + (${st.c2}) = ${st.c1 + st.c2}`, result: `x = ${sol.x}` },
            { title: 'Substitute x to Find y', formula: 'y = c₁ − x', sub: `${st.c1} − (${sol.x})`, result: `y = ${sol.y}` }
          ];
        },
        getObservation(st) {
          const sol = solve2x2(1, 1, st.c1, 1, -1, st.c2);
          return `Adding equations gives 2x = ${st.c1 + st.c2} → x = ${sol.x}, y = ${sol.y}, matching the exact intersection on the graph!`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          out += `<line x1="${toSvg(-5, st.c1 + 5).x}" y1="${toSvg(-5, st.c1 + 5).y}" x2="${toSvg(8, st.c1 - 8).x}" y2="${toSvg(8, st.c1 - 8).y}" stroke="var(--ml-blue)" stroke-width="2.8" />`;
          out += `<line x1="${toSvg(-5, -5 - st.c2).x}" y1="${toSvg(-5, -5 - st.c2).y}" x2="${toSvg(8, 8 - st.c2).x}" y2="${toSvg(8, 8 - st.c2).y}" stroke="var(--ml-orange)" stroke-width="2.8" />`;
          const sol = solve2x2(1, 1, st.c1, 1, -1, st.c2);
          out += H.svgPoint(toSvg(sol.x, sol.y), `(${sol.x},${sol.y})`, 'var(--ml-green)', '', core.showLabels);
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Sum (x + y = c₁)</span><span class="ml-ctrl-val">${st.c1}</span></div>
              <input class="ml-slider" type="range" aria-label="Sum c1" min="-4" max="8" value="${st.c1}" oninput="MathLabCore.act('c1',this.value)">
              <div class="ml-ctrl-label"><span>Difference (x − y = c₂)</span><span class="ml-ctrl-val">${st.c2}</span></div>
              <input class="ml-slider" type="range" aria-label="Diff c2" min="-4" max="6" value="${st.c2}" oninput="MathLabCore.act('c2',this.value)">
            </div>
          `;
        },
        action(st, name, val) { st[name] = Number(val); },
        challenge: {
          prompt: 'Adjust c₁ and c₂ so that the two lines intersect at (5, 1)!',
          type: 'state',
          hint: 'At (5, 1), x + y = 6 and x − y = 4!',
          verify(st) {
            const sol = solve2x2(1, 1, st.c1, 1, -1, st.c2);
            return (sol.x === 5 && sol.y === 1)
              ? { ok: true, msg: 'Exact! x + y = 6 and x − y = 4 intersect at (5, 1).' }
              : { ok: false, msg: `Currently intersection is (${sol.x}, ${sol.y}).` };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-13', Ch9_13);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_13;
})(typeof window !== 'undefined' ? window : globalThis);
