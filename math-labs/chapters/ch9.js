/**
 * Chapter 9 — Symmetry (NCERT Class 6 Ganita Prakash)
 * 6 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  const SHAPES_POLY = {
    square: [{ x: -90, y: -90 }, { x: 90, y: -90 }, { x: 90, y: 90 }, { x: -90, y: 90 }],
    rect: [{ x: -120, y: -70 }, { x: 120, y: -70 }, { x: 120, y: 70 }, { x: -120, y: 70 }],
    eq_tri: [{ x: 0, y: -105 }, { x: 91, y: 52 }, { x: -91, y: 52 }],
    iso_tri: [{ x: 0, y: -110 }, { x: 75, y: 80 }, { x: -75, y: 80 }],
    kite: [{ x: 0, y: -110 }, { x: 80, y: -20 }, { x: 0, y: 110 }, { x: -80, y: -20 }],
    irregular: [{ x: -105, y: -60 }, { x: 55, y: -95 }, { x: 110, y: 35 }, { x: -40, y: 88 }]
  };

  function checkReflectionMatch(pts, cx, cy, deg, offX = 0, offY = 0, H) {
    const absPts = pts.map(p => ({ x: cx + p.x, y: cy + p.y }));
    const lineCenter = { x: cx + offX, y: cy + offY };
    const reflected = absPts.map(p => H.reflectPointAcrossLine(p, lineCenter, deg));
    let maxErr = 0;
    reflected.forEach(rp => {
      const minD = Math.min(...absPts.map(op => H.dist(rp, op)));
      if (minD > maxErr) maxErr = minD;
    });
    return { isSym: maxErr < 8, maxErr: Math.round(maxErr), absPts, reflected };
  }

  const Chapter9 = {
    num: 9,
    title: 'Symmetry',
    subtitle: 'Test fold lines, build exact mirror reflections, count shape symmetry lines, explore rotational symmetry & nature/rangoli art',
    icon: '🦋',
    modules: [
      // 9.1 Line of Symmetry
      {
        id: '9.1',
        num: '9.1',
        shortTitle: 'Line of Symmetry',
        title: '9.1 Exploring Lines of Symmetry',
        explore: 'Drag or tilt a candidate fold line across geometric figures to see whether reflecting one half lands cleanly on top of the other half.',
        keyTerms: 'Line of Symmetry, Fold / Mirror Line, Matching Halves.',
        instruction: 'Choose a figure, rotate or shift the purple dashed fold line, and watch the reflected orange half test coincidence.',
        initState() {
          return { shape: 'iso_tri', lineDeg: 90, offX: 0 };
        },
        getReadout(st, H) {
          const { isSym } = checkReflectionMatch(SHAPES_POLY[st.shape], 340, 210, st.lineDeg, st.offX, 0, H);
          return [
            { cls: 'blue', text: `Fold Angle: ${st.lineDeg}° | Shift: ${st.offX} px` },
            { cls: isSym ? 'green' : 'rose', text: isSym ? 'LINE OF SYMMETRY ✓' : 'NOT a Line of Symmetry ✗' }
          ];
        },
        getObservation(st, H) {
          const { isSym } = checkReflectionMatch(SHAPES_POLY[st.shape], 340, 210, st.lineDeg, st.offX, 0, H);
          if (st.shape === 'irregular') return 'An irregular scalene polygon has NO symmetry line at any angle or shift — no fold can make its halves match!';
          return isSym
            ? 'Both halves coincide exactly when folded along this line! Try shifting or tilting away from this angle to see the orange reflection split apart.'
            : 'Notice the orange reflected outline sticks outside the original blue shape — so this line does NOT divide the figure into mirror-image halves.';
        },
        renderSVG(st, core, H) {
          const { isSym, absPts, reflected } = checkReflectionMatch(SHAPES_POLY[st.shape], 340, 210, st.lineDeg, st.offX, 0, H);
          const origStr = absPts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
          const refStr = reflected.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
          const lc = { x: 340 + st.offX, y: 210 };
          const l1 = H.pointAt(lc, st.lineDeg, 185);
          const l2 = H.pointAt(lc, st.lineDeg + 180, 185);
          return `
            <polygon points="${origStr}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />
            <polygon points="${refStr}" fill="var(--ml-orange-soft)" stroke="${isSym ? 'var(--ml-green)' : 'var(--ml-orange)'}" stroke-width="2.2" stroke-dasharray="6,4" />
            <line x1="${l1.x}" y1="${l1.y}" x2="${l2.x}" y2="${l2.y}" stroke="var(--ml-purple)" stroke-width="2.8" stroke-dasharray="8,5" />
            ${H.svgPoint(l1, 'Fold', 'var(--ml-purple)', 'sym_rot', core.showLabels, { dx: 8, dy: -8 })}
            ${H.svgPoint(lc, '', 'var(--ml-purple)', 'sym_shift', false)}
          `;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'sym_shift') st.offX = Math.round(H.clamp(pos.x - 340, -100, 100));
          if (dragId === 'sym_rot') st.lineDeg = Math.round(H.angleDeg({ x: 340 + st.offX, y: 210 }, pos) / 5) * 5 % 180;
        },
        renderControls(st) {
          const list = [
            ['square', 'Square'], ['rect', 'Rectangle'], ['eq_tri', 'Equilateral △'],
            ['iso_tri', 'Isosceles △'], ['kite', 'Kite'], ['irregular', 'Irregular Shape']
          ];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Choose Figure</span></div>
              <div class="ml-btn-row">
                ${list.map(([k, l]) => `<button class="ml-btn ${st.shape === k ? 'primary' : ''}" onclick="MathLabCore.act('shape','${k}')">${l}</button>`).join('')}
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Fold Line Angle</span><span class="ml-ctrl-val">${st.lineDeg}°</span></div>
              <input type="range" class="ml-slider" min="0" max="175" step="5" value="${st.lineDeg}" oninput="MathLabCore.act('deg', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Horizontal Shift</span><span class="ml-ctrl-val">${st.offX} px</span></div>
              <input type="range" class="ml-slider" min="-90" max="90" step="5" value="${st.offX}" oninput="MathLabCore.act('off', this.value)">
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'shape') { st.shape = val; st.lineDeg = 90; st.offX = 0; }
          if (name === 'deg') st.lineDeg = Number(val);
          if (name === 'off') st.offX = Number(val);
        }
      },

      // 9.2 Mirror Reflection
      {
        id: '9.2',
        num: '9.2',
        shortTitle: 'Mirror Reflection',
        title: '9.2 Exact Mirror Reflection',
        explore: 'Drag any vertex of a triangle on one side of a movable/rotatable mirror line and inspect its exact perpendicular mirror image.',
        keyTerms: 'Mirror Line, Object vs Reflected Image, Equal Perpendicular Distance.',
        instruction: 'Drag Points A, B, C (blue) or tilt the Mirror Line (purple) and observe dashed equal-distance guide lines.',
        initState() {
          return {
            mirrorX: 340, mirrorDeg: 90,
            pts: [{ x: 190, y: 120, l: 'A' }, { x: 255, y: 205, l: 'B' }, { x: 165, y: 290, l: 'C' }],
            showGuides: true
          };
        },
        getReadout(st, H) {
          const mc = { x: st.mirrorX, y: 210 };
          const rA = H.reflectPointAcrossLine(st.pts[0], mc, st.mirrorDeg);
          const dA = Math.round(H.dist(st.pts[0], rA.foot) / 4) / 10;
          return [
            { cls: 'purple', text: `Mirror Angle: ${st.mirrorDeg}°` },
            { cls: 'blue', text: `Perp Distance d(A, L) = ${dA} cm` },
            { cls: 'orange', text: `Image Distance d(A', L) = ${dA} cm` }
          ];
        },
        getObservation() {
          return 'Every reflected point A\' lies directly opposite A along a perpendicular to Mirror Line L, at the EXACT same distance from the mirror! Notice orientation flips left-to-right (mirror inversion).';
        },
        renderSVG(st, core, H) {
          const mc = { x: st.mirrorX, y: 210 };
          const refs = st.pts.map(p => H.reflectPointAcrossLine(p, mc, st.mirrorDeg));
          const l1 = H.pointAt(mc, st.mirrorDeg, 195), l2 = H.pointAt(mc, st.mirrorDeg + 180, 195);
          let svg = `
            <polygon points="${st.pts.map(p => `${p.x},${p.y}`).join(' ')}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.6" />
            <polygon points="${refs.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.6" />
            <line x1="${l1.x}" y1="${l1.y}" x2="${l2.x}" y2="${l2.y}" stroke="var(--ml-purple)" stroke-width="3" />
          `;
          if (st.showGuides) {
            st.pts.forEach((p, i) => {
              const r = refs[i];
              svg += `<line x1="${p.x}" y1="${p.y}" x2="${r.x.toFixed(1)}" y2="${r.y.toFixed(1)}" stroke="var(--ml-muted)" stroke-width="1.3" stroke-dasharray="4,4" />`;
            });
          }
          st.pts.forEach((p, i) => {
            svg += H.svgPoint(p, p.l, 'var(--ml-blue)', `mr_${i}`, core.showLabels, { dx: -18, dy: 4 });
            svg += H.svgPoint(refs[i], `${p.l}'`, 'var(--ml-orange)', '', core.showLabels, { dx: 10, dy: 4 });
          });
          svg += H.svgPoint(l1, 'Mirror L', 'var(--ml-purple)', 'mr_rot', core.showLabels, { dx: 8, dy: 8 });
          return svg;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'mr_rot') { st.mirrorDeg = Math.round(H.angleDeg({ x: st.mirrorX, y: 210 }, pos) / 5) * 5 % 180; return; }
          const m = /^mr_(\d+)$/.exec(dragId);
          if (m) {
            const idx = Number(m[1]);
            st.pts[idx].x = Math.round(H.clamp(pos.x, 40, 640));
            st.pts[idx].y = Math.round(H.clamp(pos.y, 40, 380));
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Mirror Tilt Angle</span><span class="ml-ctrl-val">${st.mirrorDeg}°</span></div>
              <input type="range" class="ml-slider" min="30" max="150" step="5" value="${st.mirrorDeg}" oninput="MathLabCore.act('deg', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Mirror Shift X</span><span class="ml-ctrl-val">${st.mirrorX}</span></div>
              <input type="range" class="ml-slider" min="250" max="430" value="${st.mirrorX}" oninput="MathLabCore.act('mx', this.value)">
              <label class="ml-toggle-line" style="margin-top:4px;">
                <span>Show Perpendicular Guides</span>
                <input type="checkbox" ${st.showGuides ? 'checked' : ''} onchange="MathLabCore.act('guides', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'deg') st.mirrorDeg = Number(val);
          if (name === 'mx') st.mirrorX = Number(val);
          if (name === 'guides') st.showGuides = !!val;
        }
      },

      // 9.3 Symmetry in Different Shapes
      {
        id: '9.3',
        num: '9.3',
        shortTitle: 'Count Symmetry Lines',
        title: '9.3 Symmetry Lines in Different Shapes',
        explore: 'Compare Squares, Rectangles, Regular Polygons, Circles, and Irregular figures to count exact lines of symmetry.',
        keyTerms: 'Regular Polygon Lines (= sides), Circle (Every Diameter = Infinite), Irregular Shape (0 lines).',
        instruction: 'Select each shape and reveal all symmetry lines or test candidate angles.',
        initState() {
          return { shape: 'square', revealed: true, sampleDeg: 0 };
        },
        meta: {
          square: { name: 'Square', count: '4 Lines', angles: [0, 45, 90, 135], obs: 'A Square has 4 symmetry lines: 2 through opposite midpoints + 2 along diagonals!' },
          rect: { name: 'Rectangle', count: '2 Lines', angles: [0, 90], obs: 'A non-square Rectangle has ONLY 2 lines (horizontal & vertical midpoints). Diagonals do NOT fold cleanly onto each other!' },
          eq_tri: { name: 'Equilateral Triangle', count: '3 Lines', angles: [90, 150, 30], obs: 'An Equilateral Triangle has 3 lines of symmetry, one from each vertex to the opposite side midpoint.' },
          pentagon: { name: 'Regular Pentagon', count: '5 Lines', angles: [90, 162, 54, 126, 18], obs: 'A Regular Pentagon has 5 equal sides and 5 lines of symmetry.' },
          hexagon: { name: 'Regular Hexagon', count: '6 Lines', angles: [0, 30, 60, 90, 120, 150], obs: 'A Regular Hexagon has 6 lines of symmetry (3 vertex-to-vertex + 3 midpoint-to-midpoint).' },
          circle: { name: 'Circle', count: 'Infinite (Every Diameter!)', angles: [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5], obs: 'EVERY diameter passing through the center of a circle is a line of symmetry — infinitely many!' },
          irregular: { name: 'Irregular Polygon', count: '0 Lines', angles: [], obs: 'An irregular polygon has ZERO lines of symmetry — no fold produces matching halves.' }
        },
        getReadout(st) {
          const m = this.meta[st.shape];
          return [
            { cls: 'blue', text: m.name },
            { cls: 'purple', text: `Lines of Symmetry: ${m.count}` }
          ];
        },
        getObservation(st) {
          return this.meta[st.shape].obs;
        },
        renderSVG(st, core, H) {
          const cx = 340, cy = 210, r = 125;
          const m = this.meta[st.shape];
          let shapeSvg = '';
          if (st.shape === 'circle') {
            shapeSvg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />`;
          } else {
            let pts = [];
            if (st.shape === 'square') pts = SHAPES_POLY.square;
            else if (st.shape === 'rect') pts = SHAPES_POLY.rect;
            else if (st.shape === 'eq_tri') pts = SHAPES_POLY.eq_tri;
            else if (st.shape === 'irregular') pts = SHAPES_POLY.irregular;
            else {
              const sides = st.shape === 'pentagon' ? 5 : 6;
              for (let i = 0; i < sides; i++) {
                const a = (90 + i * (360 / sides)) * Math.PI / 180;
                pts.push({ x: r * Math.cos(a), y: -r * Math.sin(a) });
              }
            }
            shapeSvg = `<polygon points="${pts.map(p => `${cx + p.x},${cy + p.y}`).join(' ')}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />`;
          }
          let linesSvg = '';
          if (st.revealed) {
            m.angles.forEach((d, idx) => {
              const p1 = H.pointAt({ x: cx, y: cy }, d, 165);
              const p2 = H.pointAt({ x: cx, y: cy }, d + 180, 165);
              linesSvg += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="6,4" />`;
              if (core.showLabels && st.shape !== 'circle') {
                linesSvg += `<text x="${p1.x + 8}" y="${p1.y}" font-size="11" font-weight="800" fill="var(--ml-purple)">L${idx + 1}</text>`;
              }
            });
          }
          return `${shapeSvg}${linesSvg}`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Select Shape</span></div>
              <div class="ml-btn-row">
                ${Object.keys(this.meta).map(k => `<button class="ml-btn ${st.shape === k ? 'primary' : ''}" onclick="MathLabCore.act('s','${k}')">${this.meta[k].name.replace('Regular ', '')}</button>`).join('')}
              </div>
              <button class="ml-btn purple" style="margin-top:4px;" onclick="MathLabCore.act('rev')">${st.revealed ? 'Hide Symmetry Lines' : 'Reveal Symmetry Lines'}</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 's') st.shape = val;
          if (name === 'rev') st.revealed = !st.revealed;
        }
      },

      // 9.4 Rotational Symmetry
      {
        id: '9.4',
        num: '9.4',
        shortTitle: 'Rotational Symmetry',
        title: '9.4 Exploring Rotational Symmetry',
        explore: 'Rotate a figure smoothly around its fixed center O from 0° to 360° to observe every exact matching angle, distinguishing smaller symmetry angles from a full 360° turn.',
        keyTerms: 'Center of Rotation, Rotation Angle, Smallest Symmetry Angle (<360°) vs Full 360° Turn.',
        instruction: 'Use the slider or numeric angle input (or animate rotation) and watch when the rotated orange figure aligns over its blue ghost original!',
        initState() {
          return { shape: 'square', deg: 90 };
        },
        shapeData: {
          square: { name: 'Square', minSym: 90, matches: [90, 180, 270, 360] },
          eq_tri: { name: 'Equilateral Triangle', minSym: 120, matches: [120, 240, 360] },
          rect: { name: 'Rectangle', minSym: 180, matches: [180, 360] },
          pinwheel: { name: '4-Blade Pinwheel', minSym: 90, matches: [90, 180, 270, 360] },
          irregular: { name: 'Irregular Kite', minSym: 360, matches: [360] }
        },
        isMatch(st) {
          const d = Math.round(st.deg) % 360;
          return d === 0 || this.shapeData[st.shape].matches.some(m => Math.abs(m - st.deg) <= 2);
        },
        getReadout(st) {
          const sd = this.shapeData[st.shape];
          const hit = this.isMatch(st);
          return [
            { cls: 'blue', text: `Turned: ${Math.round(st.deg)}°` },
            { cls: hit ? 'green' : 'purple', text: hit && st.deg > 0 ? (st.deg === 360 ? 'Full 360° Return' : `MATCHES ORIGINAL at ${st.deg}° ✓`) : `Smallest Match Angle: ${sd.minSym}°` }
          ];
        },
        getSteps(st) {
          const sd = this.shapeData[st.shape];
          const ord = Math.round(360 / sd.minSym);
          return [
            { title: '1. Rotate Around Fixed Centre', formula: `Current Turn = ${Math.round(st.deg)}° | Smallest Match Angle = ${sd.minSym}°`, sub: `Check whether turning by ${Math.round(st.deg)}° overlays the outline back onto itself.`, result: this.isMatch(st) ? 'Exact Overlap ✓' : 'Rotated' },
            { title: '2. Relate Minimum Angle to Order of Symmetry', formula: `Order = 360° ÷ ${sd.minSym}° = ${ord}`, sub: `Every multiple of ${sd.minSym}° within 360° is an angle of rotational symmetry.`, result: `Order = ${ord}` }
          ];
        },
        getObservation(st) {
          const sd = this.shapeData[st.shape];
          if (st.shape === 'irregular') return `Every shape matches itself after a full 360° turn, so matching ONLY at 360° means it has NO rotational symmetry (< 360°).`;
          return `${sd.name} repeats symmetrically every ${sd.minSym}° (${sd.matches.join('°, ')}°), giving ${sd.matches.length} matching turns within one full 360° rotation!`;
        },
        renderSVG(st) {
          const cx = 340, cy = 210;
          const shapeSvg = (col, fillOp, strokeDash) => {
            if (st.shape === 'pinwheel') {
              return [0, 90, 180, 270].map(a => `<path transform="rotate(${a})" d="M 0 0 L 18 -95 L 62 -42 Z" fill="${col}" fill-opacity="${fillOp}" stroke="${col}" stroke-width="2" ${strokeDash ? 'stroke-dasharray="5,4"' : ''} />`).join('');
            }
            const pts = st.shape === 'irregular' ? SHAPES_POLY.kite : (SHAPES_POLY[st.shape] || SHAPES_POLY.square);
            return `<polygon points="${pts.map(p => `${p.x},${p.y}`).join(' ')}" fill="${col}" fill-opacity="${fillOp}" stroke="${col}" stroke-width="2.6" ${strokeDash ? 'stroke-dasharray="5,4"' : ''} />`;
          };
          const hit = this.isMatch(st);
          return `
            <g transform="translate(${cx},${cy})">${shapeSvg('var(--ml-blue)', 0.12, true)}</g>
            <g transform="translate(${cx},${cy}) rotate(${st.deg})">
              ${shapeSvg(hit && st.deg > 0 ? 'var(--ml-green)' : 'var(--ml-orange)', 0.28, false)}
              <circle cx="0" cy="-86" r="5" fill="var(--ml-purple)" />
            </g>
            <circle cx="${cx}" cy="${cy}" r="6" fill="var(--ml-cyan)" />
            <text x="${cx}" y="382" text-anchor="middle" font-size="13" font-weight="800" fill="${hit ? 'var(--ml-green)' : 'var(--ml-orange)'}">Rotation: ${Math.round(st.deg)}° ${hit && st.deg > 0 && st.deg < 360 ? '— COINCIDES EXACTLY!' : ''}</text>
          `;
        },
        renderControls(st) {
          const sd = this.shapeData[st.shape];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Shape</span></div>
              <div class="ml-btn-row">
                ${Object.keys(this.shapeData).map(k => `<button class="ml-btn ${st.shape === k ? 'primary' : ''}" onclick="MathLabCore.act('s','${k}')">${this.shapeData[k].name.split(' ')[0]}</button>`).join('')}
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Rotation Angle (0°–360°)</span><span class="ml-ctrl-val">${st.deg}°</span></div>
              <input type="range" class="ml-slider" min="0" max="360" value="${st.deg}" oninput="MathLabCore.act('deg', this.value)">
              <input type="number" class="ml-input" min="0" max="360" value="${st.deg}" onchange="MathLabCore.act('deg', this.value)">
              <div class="ml-btn-row" style="margin-top:4px;">
                ${sd.matches.map(m => `<button class="ml-btn purple" onclick="MathLabCore.act('deg',${m})">${m}°</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 's') { st.shape = val; st.deg = 0; }
          if (name === 'deg') {
            const r = H.parseIntSafe(val, 0, 360, st.deg);
            st.deg = r.val;
            if (!r.ok) return r.msg;
          }
        }
      },

      // 9.5 Rotational Symmetry of Figures (Comparison Table & Multi-Turn Explorer)
      {
        id: '9.5',
        num: '9.5',
        shortTitle: 'Compare Symmetry',
        title: '9.5 Comparing Rotational Symmetry of Figures',
        explore: 'Compare angles and orders of rotational symmetry across Square, Rectangle, Equilateral Triangle, Regular Pentagon, and Irregular shapes.',
        keyTerms: 'Order of Rotational Symmetry, Angle of Symmetry = 360° ÷ Order.',
        instruction: 'Compare rows in the verified table or sweep 0°→360° with the button to test matching turns live.',
        initState() {
          return { selected: 'eq_tri', sweepDeg: 0 };
        },
        figures: [
          { id: 'square', name: 'Square', sides: 4, symAngle: 90, order: 4 },
          { id: 'rect', name: 'Rectangle', sides: 4, symAngle: 180, order: 2 },
          { id: 'eq_tri', name: 'Equilateral Triangle', sides: 3, symAngle: 120, order: 3 },
          { id: 'pentagon', name: 'Regular Pentagon', sides: 5, symAngle: 72, order: 5 },
          { id: 'scalene', name: 'Scalene Triangle', sides: 3, symAngle: 360, order: 1 }
        ],
        getReadout(st) {
          const f = this.figures.find(x => x.id === st.selected);
          return [
            { cls: 'blue', text: f.name },
            { cls: 'purple', text: `Smallest Angle: ${f.symAngle}°` },
            { cls: 'orange', text: `Order in 360°: ${f.order}` }
          ];
        },
        getSteps(st) {
          const f = this.figures.find(x => x.id === st.selected);
          const list = Array.from({ length: f.order }, (_, i) => `${(i + 1) * f.symAngle}°`);
          return [
            { title: '1. Divide 360° by Symmetry Order', formula: `Smallest Angle = 360° ÷ Order (${f.order}) = ${f.symAngle}°`, sub: `Because ${f.name} matches ${f.order} times in one full spin.`, result: `${f.symAngle}°` },
            { title: '2. List All Symmetry Angles', formula: `Matches at: ${list.join(', ')}`, sub: `All symmetry angles are exact multiples of the smallest angle ${f.symAngle}°!`, result: `Order ${f.order}` }
          ];
        },
        getObservation(st) {
          const f = this.figures.find(x => x.id === st.selected);
          return f.order === 1
            ? `${f.name} only matches itself after a full 360° rotation (Order 1 = no symmetry before full turn).`
            : `${f.name} matches itself every ${f.symAngle}°, fitting ${f.order} times inside one 360° turn (${f.symAngle}° × ${f.order} = 360°).`;
        },
        renderStage(st) {
          const cur = this.figures.find(x => x.id === st.selected);
          const hits = Array.from({ length: cur.order }, (_, i) => cur.symAngle * (i + 1));
          return `
            <div class="ml-box ml-box-purple">
              <strong class="ml-box-lbl">Selected Figure: ${cur.name}</strong>
              <div>Matching Turn Positions in 0°–360°: <strong>${hits.join('°, ')}°</strong></div>
              <div style="margin-top:6px;">Check Position at <strong>${st.sweepDeg}°</strong>: ${hits.includes(st.sweepDeg) ? '<strong style="color:var(--ml-green);">MATCHES ORIGINAL ✓</strong>' : 'Rotated intermediate view'}</div>
            </div>
            <div class="ml-table-wrap">
              <table class="ml-data-table">
                <thead><tr><th>Figure</th><th>Smallest Symmetry Angle</th><th>Matches in 360° (Order)</th><th>Inspect</th></tr></thead>
                <tbody>
                  ${this.figures.map(f => `
                    <tr>
                      <td style="font-weight:800;">${f.name}</td>
                      <td class="num">${f.symAngle}°</td>
                      <td class="num">${f.order}</td>
                      <td><button class="ml-btn ${st.selected === f.id ? 'primary' : ''}" style="padding:4px 8px;" onclick="MathLabCore.act('sel','${f.id}')">Select</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Test Turn Angle</span><span class="ml-ctrl-val">${st.sweepDeg}°</span></div>
              <input type="range" class="ml-slider" min="0" max="360" step="18" value="${st.sweepDeg}" oninput="MathLabCore.act('sweep', this.value)">
              <button class="ml-btn primary" onclick="MathLabCore.act('anim')">▶ Animate 0° → 360° Sweep</button>
            </div>
          `;
        },
        action(st, name, val, core) {
          if (name === 'sel') { st.selected = val; st.sweepDeg = 0; }
          if (name === 'sweep') st.sweepDeg = Number(val);
          if (name === 'anim') core.runAnim(1600, p => { st.sweepDeg = Math.round(p * 360); });
        }
      },

      // 9.6 Symmetry in Real Life (Original SVG Nature + Interactive Rangoli Builder)
      {
        id: '9.6',
        num: '9.6',
        shortTitle: 'Real Life & Rangoli',
        title: '9.6 Symmetry in Nature & Rangoli Design',
        explore: 'Inspect natural symmetry in leaves, flowers, and butterflies (noting real objects are approximately symmetric), plus design your own 4-way symmetric Rangoli.',
        keyTerms: 'Approximate Symmetry in Nature, Rangoli / Mandala Mirror Pattern.',
        instruction: 'Switch between Butterfly, Flower, Leaf, or Rangoli Builder — click any square in the Rangoli canvas to mirror it across all 4 quadrants!',
        initState() {
          return { scene: 'rangoli', mirrorOn: true, rotDeg: 0, grid: [[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 0, 1], [1, 0, 1, 1]] };
        },
        onClear(st) { st.grid = st.grid.map(r => r.map(() => 0)); },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Scene: ${st.scene.toUpperCase()}` },
            { cls: 'purple', text: st.scene === 'rangoli' ? '4-Quadrant Mirror Active' : `Rotation: ${st.rotDeg}°` }
          ];
        },
        getObservation(st) {
          if (st.scene === 'rangoli') return 'Clicking ANY square in one quadrant reflects cleanly across both vertical & horizontal mirror lines simultaneously to build an exact symmetric Rangoli!';
          return 'Butterflies, leaves, and flowers inspire line & rotational symmetry! Keep in mind real living objects are APPROXIMATELY symmetric — slight natural variations occur.';
        },
        renderStage(st, core, H) {
          if (st.scene === 'rangoli') {
            // Render 8x8 symmetric mosaic mirrored from top-left 4x4 grid!
            let cells = '<div style="display:grid;grid-template-columns:repeat(8,36px);gap:3px;justify-content:center;padding:8px 0;">';
            for (let r = 0; r < 8; r++) {
              for (let c = 0; c < 8; c++) {
                const mr = r < 4 ? r : 7 - r;
                const mc = c < 4 ? c : 7 - c;
                const on = st.grid[mr][mc];
                const col = on ? ((mr + mc) % 2 === 0 ? 'var(--ml-blue)' : 'var(--ml-orange)') : 'var(--ml-surface)';
                const brd = (r === 3 || r === 4 || c === 3 || c === 4) ? 'var(--ml-purple)' : 'var(--ml-border-soft)';
                cells += `<button onclick="MathLabCore.act('tog',{r:${mr},c:${mc}})" aria-label="Toggle symmetric tile row ${r + 1} col ${c + 1}"
                  style="width:36px;height:36px;border-radius:6px;border:1px solid ${brd};background:${col};cursor:pointer;"></button>`;
              }
            }
            cells += '</div>';
            return `
              <div style="font-size:0.78rem;color:var(--ml-sub);text-align:center;">Click any tile — purple center borders act as vertical &amp; horizontal mirrors!</div>
              ${cells}
            `;
          }
          let art = '';
          if (st.scene === 'butterfly') {
            art = `
              <ellipse cx="0" cy="0" rx="8" ry="62" fill="var(--ml-ink)" />
              <path d="M -8 -20 C -110 -105, -145 10, -8 10 Z" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
              <path d="M 8 -20 C 110 -105, 145 10, 8 10 Z" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />
              <path d="M -8 12 C -95 15, -80 95, -8 52 Z" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.5" />
              <path d="M 8 12 C 95 15, 80 95, 8 52 Z" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2.5" />
            `;
          } else if (st.scene === 'flower') {
            art = [0, 60, 120, 180, 240, 300].map(a =>
              `<ellipse cx="0" cy="-68" rx="22" ry="52" transform="rotate(${a})" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="2" />`
            ).join('') + `<circle cx="0" cy="0" r="24" fill="var(--ml-orange)" />`;
          } else {
            art = `
              <path d="M 0 -120 C 65 -60, 65 55, 0 110 C -65 55, -65 -60, 0 -120 Z" fill="var(--ml-green-soft)" stroke="var(--ml-green)" stroke-width="2.8" />
              <line x1="0" y1="-110" x2="0" y2="128" stroke="var(--ml-green)" stroke-width="2.5" />
            `;
          }
          return `<svg class="ml-svg-board" viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg">
            ${H.svgDefs(true).replace(`height="${H.H}"`, 'height="340"')}
            <g transform="translate(340,170) rotate(${st.rotDeg})">${art}</g>
            ${st.mirrorOn ? `<line x1="340" y1="20" x2="340" y2="320" stroke="var(--ml-purple)" stroke-width="2.5" stroke-dasharray="7,5" />` : ''}
          </svg>`;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Real-Life Example</span></div>
              <div class="ml-btn-row">
                ${[['rangoli', 'Rangoli Builder'], ['butterfly', 'Butterfly'], ['flower', 'Flower (60°)'], ['leaf', 'Leaf']].map(([k, l]) =>
                  `<button class="ml-btn ${st.scene === k ? 'primary' : ''}" onclick="MathLabCore.act('sc','${k}')">${l}</button>`
                ).join('')}
              </div>
              ${st.scene !== 'rangoli' ? `
                <div class="ml-ctrl-label" style="margin-top:4px;"><span>Rotate Object</span><span class="ml-ctrl-val">${st.rotDeg}°</span></div>
                <input type="range" class="ml-slider" min="0" max="360" step="15" value="${st.rotDeg}" oninput="MathLabCore.act('rot', this.value)">
                <label class="ml-toggle-line"><span>Show Mirror Line</span><input type="checkbox" ${st.mirrorOn ? 'checked' : ''} onchange="MathLabCore.act('mir', this.checked)"></label>
              ` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'sc') { st.scene = val; st.rotDeg = 0; }
          if (name === 'rot') st.rotDeg = Number(val);
          if (name === 'mir') st.mirrorOn = !!val;
          if (name === 'tog') st.grid[val.r][val.c] = st.grid[val.r][val.c] ? 0 : 1;
        }
      }
    ]
  };

  MathLabCore.registerChapter(9, Chapter9);
  if (typeof module !== 'undefined' && module.exports) module.exports = Chapter9;
})(typeof window !== 'undefined' ? window : globalThis);
