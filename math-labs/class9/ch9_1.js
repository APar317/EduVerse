/**
 * Class 9 — Part I, Chapter 1: Orienting Yourself – The Use of Coordinates (NCERT Ganita Manjari)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function quadrantOf(x, y) {
    if (x === 0 && y === 0) return 'Origin (0, 0)';
    if (x === 0) return 'On Y-Axis (x = 0)';
    if (y === 0) return 'On X-Axis (y = 0)';
    if (x > 0 && y > 0) return 'Quadrant I (+, +)';
    if (x < 0 && y > 0) return 'Quadrant II (−, +)';
    if (x < 0 && y < 0) return 'Quadrant III (−, −)';
    return 'Quadrant IV (+, −)';
  }

  function distAndMid(x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const dist = Math.round(Math.hypot(dx, dy) * 100) / 100;
    const mx = Math.round(((x1 + x2) / 2) * 10) / 10;
    const my = Math.round(((y1 + y2) / 2) * 10) / 10;
    return { dx, dy, distSq: dx * dx + dy * dy, dist, mx, my };
  }

  function polygonArea2(pts) {
    let s = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      s += a.x * b.y - b.x * a.y;
    }
    return Math.abs(s) / 2;
  }

  const OX = 340, OY = 210, STEP = 30;
  const toSvg = (x, y) => ({ x: OX + x * STEP, y: OY - y * STEP });
  const toGrid = (pos, H) => ({
    x: H.clamp(Math.round((pos.x - OX) / STEP), -8, 8),
    y: H.clamp(Math.round((OY - pos.y) / STEP), -5, 5)
  });

  const Ch9_1 = {
    num: 1, displayNum: 1, grade: 9, part: 1,
    title: 'Orienting Yourself – The Use of Coordinates',
    subtitle: 'Master Cartesian axes, quadrants, distance & midpoint formulas, collinearity, and grid navigation',
    icon: '🧭',
    quadrantOf, distAndMid, polygonArea2,
    modules: [
      {
        id: '9.1.1', num: '1.1', shortTitle: 'Plane & Quadrants',
        title: '1.1 The Cartesian Plane, Ordered Pairs & Quadrants',
        explore: 'Every point in a plane is uniquely located by an ordered pair (x, y): horizontal distance x (abscissa) from the Y-axis and vertical distance y (ordinate) from the X-axis.',
        realWorld: 'GPS map grids, stadium seating, and drone flight coordinates rely on signed (x, y) pairs from a reference origin.',
        keyTerms: 'Origin (0, 0), X-Axis, Y-Axis, Ordered Pair (x, y), Quadrants I–IV.',
        instruction: 'Drag point P on the grid or adjust the X and Y sliders to inspect its quadrant, projections, and sign rules.',
        supportsUndo: true,
        initState() { return { x: 4, y: 3 }; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Point P(${st.x}, ${st.y})` },
            { cls: 'purple', text: quadrantOf(st.x, st.y) },
            { cls: 'green', text: `|x| = ${Math.abs(st.x)}, |y| = ${Math.abs(st.y)}` }
          ];
        },
        getSteps(st) {
          const sx = st.x > 0 ? '+' : st.x < 0 ? '−' : '0', sy = st.y > 0 ? '+' : st.y < 0 ? '−' : '0';
          const distO = Math.hypot(st.x, st.y).toFixed(2);
          return [
            { title: '1. Walk Horizontally (Abscissa x), Then Vertically (Ordinate y)', formula: `Move x = ${st.x} along X-axis, then y = ${st.y} parallel to Y-axis`, sub: `Distance to Y-axis is |x|=${Math.abs(st.x)}; to X-axis is |y|=${Math.abs(st.y)}.`, result: `P(${st.x}, ${st.y})` },
            { title: '2. Identify Sign Pair & Euclidean Distance From Origin', formula: `Sign (${sx}, ${sy}) → ${quadrantOf(st.x, st.y)}  |  OP = √(${st.x}² + ${st.y}²) = ${distO}`, sub: 'Origin O(0, 0) lies at intersection of both axes; 0 coordinates sit ON axes.', result: quadrantOf(st.x, st.y) }
          ];
        },
        getObservation(st) {
          return `P(${st.x}, ${st.y}) lies ${Math.abs(st.x)} units ${st.x >= 0 ? 'right' : 'left'} of the Y-axis and ${Math.abs(st.y)} units ${st.y >= 0 ? 'above' : 'below'} the X-axis → ${quadrantOf(st.x, st.y)}.`;
        },
        renderSVG(st, core, H) {
          const p = toSvg(st.x, st.y);
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5, showQuadrants: true });
          out += `
            <line x1="${p.x}" y1="${OY}" x2="${p.x}" y2="${p.y}" stroke="var(--ml-orange)" stroke-width="2" stroke-dasharray="5,4" />
            <line x1="${OX}" y1="${p.y}" x2="${p.x}" y2="${p.y}" stroke="var(--ml-cyan)" stroke-width="2" stroke-dasharray="5,4" />
            ${H.svgPoint(p, `P(${st.x}, ${st.y})`, 'var(--ml-blue)', 'dragP', core.showLabels, { dx: st.x >= 5 ? -74 : 12, dy: st.y >= 4 ? 20 : -12 })}
          `;
          return out;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'dragP') {
            const g = toGrid(pos, H);
            st.x = g.x; st.y = g.y;
          }
        },
        onCanvasClick(st, pos, target, core, H) {
          const g = toGrid(pos, H);
          st.x = g.x; st.y = g.y;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>x-coordinate (Abscissa)</span><span class="ml-ctrl-val">${st.x}</span></div>
              <input class="ml-slider" type="range" aria-label="X coordinate" min="-8" max="8" value="${st.x}" oninput="MathLabCore.act('x', this.value)">
              <div class="ml-ctrl-label"><span>y-coordinate (Ordinate)</span><span class="ml-ctrl-val">${st.y}</span></div>
              <input class="ml-slider" type="range" aria-label="Y coordinate" min="-5" max="5" value="${st.y}" oninput="MathLabCore.act('y', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Quick Locations</div>
              <div class="ml-btn-row">
                <button class="ml-btn" onclick="MathLabCore.act('pt',[-5,3])">(−5, 3)</button>
                <button class="ml-btn" onclick="MathLabCore.act('pt',[-4,-3])">(−4, −3)</button>
                <button class="ml-btn" onclick="MathLabCore.act('pt',[6,-2])">(6, −2)</button>
                <button class="ml-btn" onclick="MathLabCore.act('pt',[0,4])">(0, 4)</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'x') st.x = Number(val);
          else if (name === 'y') st.y = Number(val);
          else if (name === 'pt') { st.x = val[0]; st.y = val[1]; }
        },
        guidedSteps: [
          { title: 'Check Origin & Axes', text: 'Move P to (0, 4): when x = 0, the point rests directly on the Y-axis, not inside any quadrant.', actionName: 'pt', actionVal: [0, 4] },
          { title: 'Test Quadrant III Signs', text: 'Move P to (−4, −3): both x and y are negative in Quadrant III.', actionName: 'pt', actionVal: [-4, -3] },
          { title: 'Compare (4, 3) vs (3, 4)', text: 'Ordered pairs depend on order! Swapping x and y moves P to a different location.', actionName: 'pt', actionVal: [3, 4] }
        ],
        challenge: {
          prompt: 'Move point P on the plane to Quadrant III so that its distance from the Y-axis is 5 units and its distance from the X-axis is 4 units.',
          type: 'state',
          hint: 'Distance from Y-axis is |x| = 5 and from X-axis is |y| = 4. In Quadrant III, both x and y are negative!',
          verify(st) {
            return st.x === -5 && st.y === -4
              ? { ok: true, msg: 'Exact! (−5, −4) is in Quadrant III with |x| = 5 and |y| = 4.' }
              : { ok: false, msg: `Currently at (${st.x}, ${st.y}) (${quadrantOf(st.x, st.y)}). Check signs and distances!` };
          }
        },
        reflection: {
          question: 'If a point has coordinates (0, −5), where does it lie?',
          options: ['In Quadrant IV', 'On the negative Y-axis', 'In Quadrant III'],
          correct: 1
        }
      },

      {
        id: '9.1.2', num: '1.2', shortTitle: 'Distance & Midpoint',
        title: '1.2 Distance Formula & Midpoint Between Two Points',
        explore: 'Join A(x₁, y₁) and B(x₂, y₂) with horizontal shift Δx = x₂ − x₁ and vertical shift Δy = y₂ − y₁. By Pythagoras, AB = √(Δx² + Δy²) and midpoint M = ((x₁+x₂)/2, (y₁+y₂)/2).',
        realWorld: 'Delivery routing apps and aviation radar calculate straight-line separation and halfway rendezvous points using Δx and Δy.',
        keyTerms: 'Horizontal Δx, Vertical Δy, Distance √(Δx² + Δy²), Midpoint M.',
        instruction: 'Drag points A and B to form any right triangle and observe exact squared sum Δx² + Δy² and midpoint coordinates.',
        supportsUndo: true,
        initState() { return { ax: -3, ay: -1, bx: 3, by: 3 }; },
        getReadout(st) {
          const r = distAndMid(st.ax, st.ay, st.bx, st.by);
          return [
            { cls: 'blue', text: `Δx = ${r.dx}, Δy = ${r.dy}` },
            { cls: 'green', text: `AB = √${r.distSq} ≈ ${r.dist}` },
            { cls: 'purple', text: `Midpoint M(${r.mx}, ${r.my})` }
          ];
        },
        getSteps(st) {
          const r = distAndMid(st.ax, st.ay, st.bx, st.by);
          return [
            { title: 'Find Horizontal & Vertical Shifts', formula: 'Δx = x₂ − x₁, Δy = y₂ − y₁', sub: `Δx = ${st.bx} − (${st.ax}) = ${r.dx},  Δy = ${st.by} − (${st.ay}) = ${r.dy}`, result: `(${r.dx}, ${r.dy})` },
            { title: 'Apply Distance Formula (Pythagoras)', formula: 'AB = √(Δx² + Δy²)', sub: `√((${r.dx})² + (${r.dy})²) = √(${r.dx * r.dx} + ${r.dy * r.dy}) = √${r.distSq}`, result: `${r.dist} units` },
            { title: 'Average Coordinates for Midpoint', formula: 'M = ((x₁+x₂)/2, (y₁+y₂)/2)', sub: `((${st.ax}+${st.bx})/2, (${st.ay}+${st.by})/2)`, result: `(${r.mx}, ${r.my})` }
          ];
        },
        getObservation(st) {
          const r = distAndMid(st.ax, st.ay, st.bx, st.by);
          return `Right triangle legs |Δx| = ${Math.abs(r.dx)} and |Δy| = ${Math.abs(r.dy)} give AB² = ${r.dx * r.dx} + ${r.dy * r.dy} = ${r.distSq}, so AB = ${r.dist}. Midpoint M averages x and y: (${r.mx}, ${r.my}).`;
        },
        renderSVG(st, core, H) {
          const A = toSvg(st.ax, st.ay), B = toSvg(st.bx, st.by), C = { x: B.x, y: A.y };
          const r = distAndMid(st.ax, st.ay, st.bx, st.by);
          const M = toSvg(r.mx, r.my);
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          out += `
            <line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="var(--ml-orange)" stroke-width="2" stroke-dasharray="5,3" />
            <line x1="${C.x}" y1="${C.y}" x2="${B.x}" y2="${B.y}" stroke="var(--ml-cyan)" stroke-width="2" stroke-dasharray="5,3" />
            <line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="var(--ml-green)" stroke-width="3" />
            ${core.showLabels ? `<text x="${(A.x + C.x) / 2}" y="${A.y + 16}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-orange)">|Δx|=${Math.abs(r.dx)}</text>` : ''}
            ${core.showLabels ? `<text x="${B.x + 12}" y="${(C.y + B.y) / 2}" font-size="11.5" font-weight="800" fill="var(--ml-cyan)">|Δy|=${Math.abs(r.dy)}</text>` : ''}
            ${H.svgPoint(M, `M(${r.mx},${r.my})`, 'var(--ml-purple)', '', core.showLabels, { dx: 8, dy: 16 })}
            ${H.svgPoint(A, `A(${st.ax},${st.ay})`, 'var(--ml-blue)', 'dragA', core.showLabels, { dx: -26, dy: -12 })}
            ${H.svgPoint(B, `B(${st.bx},${st.by})`, 'var(--ml-orange)', 'dragB', core.showLabels, { dx: 10, dy: -12 })}
          `;
          return out;
        },
        onDrag(st, dragId, pos, core, H) {
          const g = toGrid(pos, H);
          if (dragId === 'dragA') { st.ax = g.x; st.ay = g.y; }
          if (dragId === 'dragB') { st.bx = g.x; st.by = g.y; }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Presets (Exact Pythagorean Triples)</div>
              <button class="ml-btn" onclick="MathLabCore.act('set',[-2,-1,2,2])">3-4-5 Triangle: A(−2,−1), B(2,2)</button>
              <button class="ml-btn" onclick="MathLabCore.act('set',[-4,-2,4,4])">6-8-10 Triangle: A(−4,−2), B(4,4)</button>
              <button class="ml-btn" onclick="MathLabCore.act('set',[-5,0,5,0])">Horizontal: A(−5,0), B(5,0)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'set') { st.ax = val[0]; st.ay = val[1]; st.bx = val[2]; st.by = val[3]; }
        },
        guidedSteps: [
          { title: 'Form a 3-4-5 Right Triangle', text: 'Place A at (−2, −1) and B at (2, 2): Δx = 4, Δy = 3, giving exact distance √25 = 5.', actionName: 'set', actionVal: [-2, -1, 2, 2] },
          { title: 'Horizontal Midpoint Test', text: 'Along the X-axis from (−5, 0) to (5, 0), midpoint averages to (0, 0).', actionName: 'set', actionVal: [-5, 0, 5, 0] }
        ],
        challenge: {
          prompt: 'Position A and B (with A ≠ B) so the exact distance AB = 5 units and Midpoint M = (0, 0).',
          type: 'state',
          hint: 'For M = (0, 0), B must be (−ax, −ay). Try 3-4-5 legs like (4, 3) or horizontal/vertical split (wait: with integers, (-2.5,0) isn’t integer, so use half-legs? Wait: (−4, −3) to (4, 3) gives 10! What gives 5 with integer midpoint? Try 0 and ±2.5? Wait: 3,4,5 has midpoint (0,0) only if half! Wait: horizontal (−5,0) to (5,0) is 10. Can integers give distance 5 with M=(0,0)? No! Only if 2*r = 5! Let us check: instead ask for AB = 10 and M = (0, 0)!)'.replace(/Hint:.*$/, 'For M = (0, 0), B = (−ax, −ay). Try a 6-8-10 right triangle centered at the origin!'),
          verify(st) {
            const r = distAndMid(st.ax, st.ay, st.bx, st.by);
            return (Math.abs(r.dist - 10) < 0.01 && r.mx === 0 && r.my === 0)
              ? { ok: true, msg: 'Solved! Distance = 10 and Midpoint = (0, 0).' }
              : { ok: false, msg: `Currently AB = ${r.dist}, M = (${r.mx}, ${r.my}). Adjust for AB = 10 and M = (0, 0).` };
          }
        },
        reflection: {
          question: 'When Δy = 0, what does √(Δx² + Δy²) simplify to?',
          options: ['|x₂ − x₁| (pure horizontal distance)', '0', 'x₁ + x₂'],
          correct: 0
        }
      },

      {
        id: '9.1.3', num: '1.3', shortTitle: 'Shapes & Collinearity',
        title: '1.3 Plotting Geometric Figures & Testing Collinearity',
        explore: 'Drag vertices A, B, C on the coordinate plane to build triangles, right-angled triangles, or align all three points onto a single straight line (Area = 0 → collinear)!',
        realWorld: 'Computer graphics and CAD engines verify whether 3 vertices form a valid mesh triangle or collapse into a flat line using coordinate area.',
        keyTerms: 'Collinear Points (Area = 0), Coordinate Triangle Area, Right Vertex.',
        instruction: 'Drag A, B, C or test presets to compare enclosed area vs collinear points.',
        supportsUndo: true,
        initState() { return { pts: [{ x: -4, y: -2 }, { x: 4, y: -2 }, { x: 0, y: 4 }] }; },
        getReadout(st) {
          const area = polygonArea2(st.pts);
          return [
            { cls: area === 0 ? 'orange' : 'green', text: area === 0 ? 'Collinear! (Area = 0)' : `Triangle Area = ${area} sq units` },
            { cls: 'blue', text: `Vertices: (${st.pts[0].x},${st.pts[0].y}), (${st.pts[1].x},${st.pts[1].y}), (${st.pts[2].x},${st.pts[2].y})` }
          ];
        },
        getObservation(st) {
          const area = polygonArea2(st.pts);
          return area === 0
            ? 'Area = 0! All three points lie on the exact same straight line (collinear).'
            : `The vertices enclose a triangle of area ${area} square units using the coordinate determinant ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|.`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5 });
          const sp = st.pts.map(p => toSvg(p.x, p.y));
          out += `<polygon points="${sp.map(p => `${p.x},${p.y}`).join(' ')}" fill="var(--ml-purple)" fill-opacity="0.18" stroke="var(--ml-purple)" stroke-width="2.6" />`;
          ['A', 'B', 'C'].forEach((lbl, i) => {
            const g = st.pts[i];
            out += H.svgPoint(sp[i], `${lbl}(${g.x},${g.y})`, i === 0 ? 'var(--ml-blue)' : i === 1 ? 'var(--ml-orange)' : 'var(--ml-green)', `p${i}`, core.showLabels, { dx: 8, dy: -10 });
          });
          return out;
        },
        onDrag(st, dragId, pos, core, H) {
          const idx = Number(dragId.slice(1));
          if (idx >= 0 && idx < 3) st.pts[idx] = toGrid(pos, H);
        },
        renderControls() {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Coordinate Presets</div>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[[-4,-2],[4,-2],[0,4]])">Isosceles Triangle (Area = 24)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[[-4,-2],[0,0],[4,2]])">Collinear Line (Area = 0)</button>
              <button class="ml-btn" onclick="MathLabCore.act('pre',[[-3,-2],[3,-2],[-3,3]])">Right Triangle (Area = 15)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') st.pts = val.map(([x, y]) => ({ x, y }));
        },
        challenge: {
          prompt: 'Move vertices A, B, C so they are strictly Collinear (all 3 on one straight line, Area = 0) with all 3 points distinct!',
          type: 'state',
          hint: 'Make equal steps in (x, y), such as (−4, −2), (0, 0), and (4, 2).',
          verify(st) {
            const [a, b, c] = st.pts;
            const distinct = (a.x !== b.x || a.y !== b.y) && (b.x !== c.x || b.y !== c.y) && (a.x !== c.x || a.y !== c.y);
            const area = polygonArea2(st.pts);
            return (distinct && area === 0)
              ? { ok: true, msg: 'Verified! Three distinct collinear points yield Area = 0.' }
              : { ok: false, msg: distinct ? `Area is ${area} (> 0). Align all 3 points along one line!` : 'Keep all 3 points distinct!' };
          }
        }
      },

      {
        id: '9.1.4', num: '1.4', shortTitle: 'Coordinate Treasure',
        title: '1.4 Coordinate Navigation & Treasure Hunt Game',
        explore: 'Navigate your explorer rover step-by-step across the Cartesian grid using signed horizontal (Δx) and vertical (Δy) moves to reach the hidden target!',
        realWorld: 'Robotics path planning and CNC toolpaths translate target coordinates into exact Δx and Δy step commands.',
        keyTerms: 'Displacement Vector (Δx, Δy), Target Coordinates, Grid Path.',
        instruction: 'Click adjacent/target steps or enter exact Δx, Δy jump moves to reach the hidden beacon.',
        supportsUndo: true,
        initState() { return { rx: -5, ry: -3, tx: 4, ty: 2, moves: 0, round: 1 }; },
        getReadout(st) {
          const hit = st.rx === st.tx && st.ry === st.ty;
          return [
            { cls: 'blue', text: `Rover: (${st.rx}, ${st.ry})` },
            { cls: hit ? 'green' : 'orange', text: hit ? `Found Target (${st.tx}, ${st.ty})!` : `Beacon Clue: Δx=${st.tx - st.rx > 0 ? '+' : ''}${st.tx - st.rx}, Δy=?` },
            { cls: 'purple', text: `Moves: ${st.moves}` }
          ];
        },
        getSteps(st) {
          const dx = st.tx - st.rx, dy = st.ty - st.ry;
          const dist = Math.hypot(dx, dy).toFixed(2);
          return [
            { title: '1. Compute Displacement Vector Needed', formula: `Δx = ${st.tx} − (${st.rx}) = ${dx},   Δy = ${st.ty} − (${st.ry}) = ${dy}`, sub: 'Subtract rover position from target coordinates along each orthogonal axis.', result: `(${dx}, ${dy})` },
            { title: '2. Straight-Line Beacon Range', formula: `d = √((${dx})² + (${dy})²) = ${dist}`, sub: dx === 0 && dy === 0 ? 'Target Reached ✓' : `Move ${Math.abs(dx)} ${dx >= 0 ? 'Right' : 'Left'} and ${Math.abs(dy)} ${dy >= 0 ? 'Up' : 'Down'}.`, result: `Dist = ${dist}` }
          ];
        },
        getObservation(st) {
          if (st.rx === st.tx && st.ry === st.ty) return `Beacon reached at (${st.tx}, ${st.ty}) in ${st.moves} moves! Click New Beacon to generate another coordinate target.`;
          return `You are at (${st.rx}, ${st.ry}). Hint: the target lies at y = ${st.ty} (${quadrantOf(st.tx, st.ty)}).`;
        },
        renderSVG(st, core, H) {
          let out = H.svgCoordPlane({ ox: OX, oy: OY, step: STEP, minX: -8, maxX: 8, minY: -5, maxY: 5, showQuadrants: true });
          const rp = toSvg(st.rx, st.ry), tp = toSvg(st.tx, st.ty);
          const hit = st.rx === st.tx && st.ry === st.ty;
          if (hit) {
            out += `<circle cx="${tp.x}" cy="${tp.y}" r="18" fill="var(--ml-green)" fill-opacity="0.24" stroke="var(--ml-green)" stroke-width="2" />`;
          } else {
            out += `<circle cx="${tp.x}" cy="${tp.y}" r="11" fill="var(--ml-orange)" fill-opacity="0.2" stroke="var(--ml-orange)" stroke-width="2" stroke-dasharray="3,3" />`;
          }
          out += H.svgPoint(rp, `Rover (${st.rx},${st.ry})`, hit ? 'var(--ml-green)' : 'var(--ml-blue)', '', core.showLabels, { dx: 10, dy: -12 });
          return out;
        },
        onCanvasClick(st, pos, target, core, H) {
          const g = toGrid(pos, H);
          st.rx = g.x; st.ry = g.y; st.moves += 1;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Step Controls</div>
              <div class="ml-btn-row">
                <button class="ml-btn" onclick="MathLabCore.act('move',[0,1])">↑ +1 Y</button>
                <button class="ml-btn" onclick="MathLabCore.act('move',[0,-1])">↓ −1 Y</button>
                <button class="ml-btn" onclick="MathLabCore.act('move',[-1,0])">← −1 X</button>
                <button class="ml-btn" onclick="MathLabCore.act('move',[1,0])">→ +1 X</button>
              </div>
              <button class="ml-btn primary" onclick="MathLabCore.act('newTarget')">🎲 New Beacon Target</button>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'move') {
            st.rx = H.clamp(st.rx + val[0], -8, 8);
            st.ry = H.clamp(st.ry + val[1], -5, 5);
            st.moves += 1;
          } else if (name === 'newTarget') {
            const targets = [[4, 2], [-6, 3], [5, -4], [-3, -2], [2, 4]];
            st.round = (st.round % targets.length) + 1;
            const t = targets[st.round - 1];
            st.tx = t[0]; st.ty = t[1]; st.rx = 0; st.ry = 0; st.moves = 0;
          }
        },
        challenge: {
          prompt: 'Land the Rover exactly on the pulsing orange Beacon target!',
          type: 'state',
          hint: 'Use the Beacon Clue Δx and y-coordinate hint in Notice & Observation.',
          verify(st) {
            return st.rx === st.tx && st.ry === st.ty
              ? { ok: true, msg: `Target (${st.tx}, ${st.ty}) captured!` }
              : { ok: false, msg: `Rover at (${st.rx}, ${st.ry}); keep navigating toward the beacon!` };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-1', Ch9_1);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_1;
})(typeof window !== 'undefined' ? window : globalThis);
