/**
 * Class 7 — Part I, Chapter 7: A Tale of Three Intersecting Lines (NCERT Ganita Prakash)
 * 4 Interactive Geometry Simulation Modules (Triangles, Inequality, Angle Sum 180°, Altitudes)
 */
(function (global) {
  'use strict';

  function triangleExists(a, b, c) {
    return (a + b > c) && (a + c > b) && (b + c > a);
  }

  const Ch7_7 = {
    num: 7,
    grade: 7,
    part: 1,
    title: 'A Tale of Three Intersecting Lines',
    subtitle: 'Explore triangle inequality with compass arcs, SAS/ASA angle constraints, 180° parallel proof & altitudes',
    icon: '🔺',
    triangleExists,
    modules: [
      {
        id: '7.7.1',
        num: '7.1',
        shortTitle: 'Triangle Inequality',
        title: '7.1 Constructing Triangles & The Triangle Inequality',
        explore: 'Use compass arcs from base endpoints B and C to see why a triangle exists ONLY when every pair of sides sums strictly greater than the third side!',
        keyTerms: 'Triangle Inequality (a + b > c), Compass Arcs, Degenerate / Impossible Triangle.',
        instruction: 'Adjust side lengths a, b, c or load NCERT cases like (3, 4, 8) vs (4, 5, 6) to watch the compass arcs meet or miss.',
        initState() {
          return { b: 4, a: 5, c: 6 }; // c = base BC, b = AC, a = AB
        },
        getReadout(st) {
          const ok = triangleExists(st.a, st.b, st.c);
          return [
            { cls: 'blue', text: `Sides: ${st.a} cm, ${st.b} cm, ${st.c} cm` },
            { cls: ok ? 'green' : 'rose', text: ok ? 'Valid Triangle (Arcs Meet!)' : 'Impossible Triangle (Arcs Miss!)' }
          ];
        },
        getObservation(st) {
          const ok = triangleExists(st.a, st.b, st.c);
          if (ok) return `${st.a} + ${st.b} = ${st.a + st.b} > ${st.c} (and all 3 pair checks pass): the two circles intersect above BC to form vertex A!`;
          return `Notice ${Math.min(st.a + st.b, st.a + st.c, st.b + st.c)} ≤ largest side: the shorter arms cannot reach each other to enclose a triangle!`;
        },
        renderSVG(st) {
          const px = 40;
          const bx = 340 - (st.c * px) / 2, cx = 340 + (st.c * px) / 2, y = 275;
          const rA = st.a * px, rB = st.b * px, d = st.c * px;
          let out = `
            <circle cx="${bx}" cy="${y}" r="${rA}" fill="none" stroke="var(--ml-blue)" stroke-width="1.6" stroke-dasharray="5,4" />
            <circle cx="${cx}" cy="${y}" r="${rB}" fill="none" stroke="var(--ml-orange)" stroke-width="1.6" stroke-dasharray="5,4" />
            <line x1="${bx}" y1="${y}" x2="${cx}" y2="${y}" stroke="var(--ml-green)" stroke-width="3.5" />
            <text x="340" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-green)">Base c = ${st.c} cm</text>
          `;
          if (triangleExists(st.a, st.b, st.c)) {
            const xProj = (rA * rA - rB * rB + d * d) / (2 * d);
            const h = Math.sqrt(Math.max(0, rA * rA - xProj * xProj));
            const ax = bx + xProj, ay = y - h;
            out += `
              <polygon points="${bx},${y} ${cx},${y} ${ax.toFixed(1)},${ay.toFixed(1)}" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="2.5" />
              <circle cx="${ax}" cy="${ay}" r="6" fill="var(--ml-purple)" />
              <text x="${ax}" y="${ay - 12}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-purple)">A</text>
            `;
          } else {
            out += `<text x="340" y="90" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-rose)">Circles do NOT intersect — No Triangle Possible!</text>`;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Side Lengths (cm)</div>
              <label style="font-size:0.75rem;">a (from B) = ${st.a} cm<input type="range" min="1" max="9" value="${st.a}" oninput="MathLabCore.act('a',this.value)"></label>
              <label style="font-size:0.75rem;">b (from C) = ${st.b} cm<input type="range" min="1" max="9" value="${st.b}" oninput="MathLabCore.act('b',this.value)"></label>
              <label style="font-size:0.75rem;">Base c = ${st.c} cm<input type="range" min="2" max="10" value="${st.c}" oninput="MathLabCore.act('c',this.value)"></label>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Test Cases</div>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[3,4,8])">(3, 4, 8) Impossible</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[5,5,5])">(5, 5, 5) Equilateral</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[4,5,6])">(4, 5, 6) Scalene</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; st.c = val[2]; }
          else st[name] = Number(val);
        }
      },

      {
        id: '7.7.2',
        num: '7.2',
        shortTitle: 'Two Angles Criterion',
        title: '7.2 Two Angles on a Base: When Do Rays Form a Triangle?',
        explore: 'Given base BC and two base angles ∠B and ∠C, shoot rays from B and C: a triangle forms ONLY when ∠B + ∠C < 180°!',
        keyTerms: 'Angle Sum Condition (0° < ∠B + ∠C < 180°), Diverging Rays.',
        instruction: 'Adjust ∠B and ∠C to test when the two rays converge vs diverge (e.g. 35° & 150° vs 70° & 30°).',
        initState() {
          return { B: 65, C: 55 };
        },
        getReadout(st) {
          const sum = st.B + st.C;
          const ok = sum < 180;
          return [
            { cls: 'blue', text: `∠B + ∠C = ${sum}°` },
            { cls: ok ? 'green' : 'rose', text: ok ? `Valid! Third ∠A = ${180 - sum}°` : '≥ 180° — Rays Never Meet Above!' }
          ];
        },
        getObservation(st) {
          const sum = st.B + st.C;
          return sum < 180
            ? `Since ${st.B}° + ${st.C}° = ${sum}° < 180°, the rays tilt toward each other and enclose vertex A with ∠A = ${180 - sum}°.`
            : `Since ${st.B}° + ${st.C}° = ${sum}° ≥ 180°, the rays stay parallel (= 180°) or spread apart (> 180°) and never enclose a triangle!`;
        },
        renderSVG(st, core, H) {
          const bx = 210, cx = 470, y = 300;
          const pB = H.pointAt({ x: bx, y }, st.B, 250);
          const pC = H.pointAt({ x: cx, y }, 180 - st.C, 250);
          const inter = H.lineIntersection({ x: bx, y }, pB, { x: cx, y }, pC);
          let out = `
            <line x1="${bx}" y1="${y}" x2="${cx}" y2="${y}" stroke="var(--ml-green)" stroke-width="3.5" />
            <line x1="${bx}" y1="${y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--ml-blue)" stroke-width="2.6" marker-end="url(#mlArr_blue)" />
            <line x1="${cx}" y1="${y}" x2="${pC.x}" y2="${pC.y}" stroke="var(--ml-orange)" stroke-width="2.6" marker-end="url(#mlArr_orange)" />
          `;
          if (st.B + st.C < 180 && inter) {
            out += `<circle cx="${inter.x}" cy="${inter.y}" r="6" fill="var(--ml-purple)" />
                    <text x="${inter.x}" y="${inter.y - 12}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ml-purple)">A (∠A=${180 - st.B - st.C}°)</text>`;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Base Angles</div>
              <label style="font-size:0.75rem;">∠B = ${st.B}°<input type="range" min="15" max="155" value="${st.B}" oninput="MathLabCore.act('B',this.value)"></label>
              <label style="font-size:0.75rem;">∠C = ${st.C}°<input type="range" min="15" max="155" value="${st.C}" oninput="MathLabCore.act('C',this.value)"></label>
              <button class="ml-btn" onclick="MathLabCore.act('pair',[70,30])">70° + 30° (Valid)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pair',[35,150])">35° + 150° (Impossible)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pair') { st.B = val[0]; st.C = val[1]; }
          else st[name] = Number(val);
        }
      },

      {
        id: '7.7.3',
        num: '7.3',
        shortTitle: '180° Sum & Exterior',
        title: '7.3 Angle Sum = 180° Proof & Exterior Angle Property',
        explore: 'Draw line XY through A parallel to BC: alternate interior angles copy ∠B and ∠C up beside ∠A along straight line XY = 180°!',
        keyTerms: 'Angle Sum Property (180°), Alternate Interior Copy, Exterior Angle (= ∠A + ∠B).',
        instruction: 'Drag vertex A horizontally or vertically and watch all angle equations stay invariant at 180°!',
        initState() {
          return { A: { x: 310, y: 115 }, B: { x: 165, y: 295 }, C: { x: 465, y: 295 } };
        },
        angles(st) {
          const deg = (p, u, v) => {
            const ux = u.x - p.x, uy = u.y - p.y, vx = v.x - p.x, vy = v.y - p.y;
            const c = Math.max(-1, Math.min(1, (ux * vx + uy * vy) / ((Math.hypot(ux, uy) * Math.hypot(vx, vy)) || 1)));
            return Math.round((Math.acos(c) * 180) / Math.PI);
          };
          const a = deg(st.A, st.B, st.C);
          const b = deg(st.B, st.A, st.C);
          const c = 180 - a - b;
          return { A: a, B: b, C: c, ext: a + b };
        },
        getReadout(st) {
          const ag = this.angles(st);
          return [
            { cls: 'blue', text: `∠A=${ag.A}°, ∠B=${ag.B}°, ∠C=${ag.C}°` },
            { cls: 'green', text: `Sum = 180°` },
            { cls: 'orange', text: `Exterior ∠ACD = ${ag.ext}°` }
          ];
        },
        getObservation(st) {
          const ag = this.angles(st);
          return `Parallel line XY ∥ BC copies ∠B (${ag.B}°) and ∠C (${ag.C}°) around A: ${ag.B}° + ${ag.A}° + ${ag.C}° = 180°. Exterior angle ∠ACD = ∠A + ∠B = ${ag.ext}°!`;
        },
        renderSVG(st, core, H) {
          const ag = this.angles(st);
          const { A, B, C } = st;
          return `
            <line x1="${A.x - 160}" y1="${A.y}" x2="${A.x + 160}" y2="${A.y}" stroke="var(--ml-cyan)" stroke-width="2" stroke-dasharray="6,4" />
            <text x="${A.x - 168}" y="${A.y + 4}" font-size="12" font-weight="800" fill="var(--ml-cyan)">X</text>
            <text x="${A.x + 166}" y="${A.y + 4}" font-size="12" font-weight="800" fill="var(--ml-cyan)">Y</text>
            <line x1="${C.x}" y1="${C.y}" x2="${C.x + 120}" y2="${C.y}" stroke="var(--ml-orange)" stroke-width="2.5" marker-end="url(#mlArr_orange)" />
            <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.8" />
            <text x="${A.x - 42}" y="${A.y + 18}" font-size="12" font-weight="800" fill="var(--ml-purple)">${ag.B}°</text>
            <text x="${A.x + 28}" y="${A.y + 18}" font-size="12" font-weight="800" fill="var(--ml-orange)">${ag.C}°</text>
            <text x="${C.x + 48}" y="${C.y - 14}" font-size="12.5" font-weight="800" fill="var(--ml-orange)">Ext=${ag.ext}°</text>
            ${H.svgPoint(A, `A (${ag.A}°)`, 'var(--ml-blue)', 'dragA', core.showLabels, { dx: 0, dy: -16 })}
            ${H.svgPoint(B, `B (${ag.B}°)`, 'var(--ml-purple)', '', core.showLabels, { dx: -25, dy: 22 })}
            ${H.svgPoint(C, `C (${ag.C}°)`, 'var(--ml-orange)', '', core.showLabels, { dx: -10, dy: 22 })}
          `;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'dragA') {
            st.A.x = H.clamp(Math.round(pos.x), 80, 580);
            st.A.y = H.clamp(Math.round(pos.y), 60, 235);
          }
        },
        renderControls() {
          return `<div class="ml-box ml-box-blue">Drag vertex <strong>A</strong> across the canvas to verify ∠A+∠B+∠C = 180° and Exterior Angle = ∠A+∠B always!</div>`;
        }
      },

      {
        id: '7.7.4',
        num: '7.4',
        shortTitle: 'Altitudes & Types',
        title: '7.4 Triangle Altitudes (Inside, Side, Outside) & Classification',
        explore: 'Observe how an altitude from A perpendicular to base line BC falls INSIDE acute triangles, ON a side of right triangles, and OUTSIDE obtuse triangles!',
        keyTerms: 'Altitude, Acute / Right / Obtuse Triangles, Scalene / Isosceles / Equilateral.',
        instruction: 'Drag vertex A horizontally past B or C to shift between Acute, Right-Angled, and Obtuse triangles!',
        initState() {
          return { ax: 340, ay: 100 };
        },
        classify(st) {
          const B = { x: 210, y: 270 }, C = { x: 470, y: 270 }, A = { x: st.ax, y: st.ay };
          const d = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
          const a = d(B, C), b = d(A, C), c = d(A, B);
          const s = [a, b, c].sort((x, y) => x - y);
          const sideType = Math.abs(a - b) < 10 && Math.abs(b - c) < 10 ? 'Equilateral'
            : (Math.abs(a - b) < 8 || Math.abs(b - c) < 8 || Math.abs(a - c) < 8) ? 'Isosceles' : 'Scalene';
          const diff = s[0] * s[0] + s[1] * s[1] - s[2] * s[2];
          const angType = Math.abs(diff) < 3500 ? 'Right-Angled' : diff > 0 ? 'Acute-Angled' : 'Obtuse-Angled';
          const altPos = st.ax >= 215 && st.ax <= 465 ? 'Inside Triangle' : (Math.abs(st.ax - 210) < 12 || Math.abs(st.ax - 470) < 12) ? 'On Triangle Side' : 'Outside (Extended Base)';
          return { sideType, angType, altPos };
        },
        getReadout(st) {
          const c = this.classify(st);
          return [
            { cls: 'blue', text: `${c.angType} ${c.sideType}` },
            { cls: 'purple', text: `Altitude: ${c.altPos}` }
          ];
        },
        getObservation(st) {
          const c = this.classify(st);
          return `Altitude AD meets line BC at 90° at x = ${st.ax}. Currently this is an ${c.angType} ${c.sideType} triangle (${c.altPos}).`;
        },
        renderSVG(st, core, H) {
          const bx = 210, cx = 470, y = 270;
          const dx = st.ax;
          return `
            <line x1="70" y1="${y}" x2="610" y2="${y}" stroke="var(--ml-muted)" stroke-width="1.5" stroke-dasharray="5,4" />
            <polygon points="${st.ax},${st.ay} ${bx},${y} ${cx},${y}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.8" />
            <line x1="${st.ax}" y1="${st.ay}" x2="${dx}" y2="${y}" stroke="var(--ml-rose)" stroke-width="2.4" stroke-dasharray="4,3" />
            <rect x="${dx}" y="${y - 10}" width="10" height="10" fill="none" stroke="var(--ml-rose)" stroke-width="1.6" />
            <text x="${dx + 12}" y="${(st.ay + y) / 2}" font-size="12" font-weight="800" fill="var(--ml-rose)">Altitude (90°)</text>
            ${H.svgPoint({ x: st.ax, y: st.ay }, 'Drag A', 'var(--ml-orange)', 'dragA', core.showLabels)}
            ${H.svgPoint({ x: bx, y }, 'B', 'var(--ml-blue)', '', true, { dx: -8, dy: 20 })}
            ${H.svgPoint({ x: cx, y }, 'C', 'var(--ml-blue)', '', true, { dx: -4, dy: 20 })}
          `;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'dragA') {
            st.ax = H.clamp(Math.round(pos.x), 85, 595);
            st.ay = H.clamp(Math.round(pos.y), 60, 210);
          }
        },
        renderControls() {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Quick Presets</div>
              <button class="ml-btn" onclick="MathLabCore.act('pos',[340,100])">Acute (Isosceles — Inside)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pos',[210,110])">Right-Angled (On Side AB)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pos',[115,115])">Obtuse (Outside Base!)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pos') { st.ax = val[0]; st.ay = val[1]; }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-7', Ch7_7);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_7;
})(typeof window !== 'undefined' ? window : globalThis);
