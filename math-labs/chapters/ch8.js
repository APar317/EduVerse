/**
 * Chapter 8 — Playing with Constructions (NCERT Class 6 Ganita Prakash)
 * 7 Interactive Construction Laboratories with Functional SVG Compass, Ruler & Undo/Redo
 */
(function (global) {
  'use strict';

  const PX_PER_CM = 40;
  function toCm(px) { return Math.round((px / PX_PER_CM) * 10) / 10; }

  // Virtual SVG Straightedge Ruler overlay
  function renderRulerSVG(x, y, rotDeg, lenPx = 320) {
    let ticks = '';
    const cmMax = Math.floor(lenPx / PX_PER_CM);
    for (let mm = 0; mm <= cmMax * 2; mm++) {
      const tx = 14 + (mm * PX_PER_CM) / 2;
      const isCm = mm % 2 === 0;
      ticks += `<line x1="${tx}" y1="0" x2="${tx}" y2="${isCm ? 14 : 8}" stroke="var(--ml-ink)" stroke-width="${isCm ? 1.5 : 0.9}" />`;
      if (isCm) {
        ticks += `<text x="${tx}" y="25" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ml-cyan)">${mm / 2}</text>`;
      }
    }
    return `
      <g transform="translate(${x}, ${y}) rotate(${-rotDeg})" opacity="0.9">
        <g data-drag="ruler_move" style="cursor:move;">
          <rect x="0" y="0" width="${lenPx + 28}" height="34" rx="5" fill="rgba(16, 23, 40, 0.85)" stroke="var(--ml-cyan)" stroke-width="1.8" />
          ${ticks}
        </g>
        <g data-drag="ruler_rot" style="cursor:grab;">
          <circle cx="${lenPx + 36}" cy="17" r="10" fill="var(--ml-node-fill)" stroke="var(--ml-purple)" stroke-width="2" />
          <text x="${lenPx + 36}" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ml-purple)">↻</text>
        </g>
      </g>
    `;
  }

  const Chapter8 = {
    num: 8,
    title: 'Playing with Constructions',
    subtitle: 'Draw geometric artwork, explore squares/rectangles & diagonals, construct equidistant bisectors & build with ruler & compass',
    icon: '🧭',
    modules: [
      // 8.1 Geometric Artwork
      {
        id: '8.1',
        num: '8.1',
        shortTitle: 'Geometric Artwork',
        title: '8.1 Compass & Straightedge Artwork',
        explore: 'Create symmetric arcs, circles, and segments like the NCERT wavy eyes & 6-petal flowers using real geometric centers and radii.',
        keyTerms: 'Center, Radius Circle, Arc Intersection, Construction Lines.',
        instruction: 'Load an NCERT artwork pattern or click the canvas with Circle / Segment tools, hide construction marks, or drag vertices.',
        supportsUndo: true,
        initState() {
          return this.presetData('rosette');
        },
        presetData(kind) {
          if (kind === 'eyes') {
            return {
              kind, tool: 'circle', hideMarks: false, pending: null, radiusCm: 2.0,
              pts: [{ x: 220, y: 210, lbl: 'A' }, { x: 300, y: 210, lbl: 'B' }, { x: 380, y: 210, lbl: 'C' }, { x: 460, y: 210, lbl: 'D' }],
              circles: [{ cIdx: 0, r: 80, mark: true }, { cIdx: 1, r: 80, mark: false }, { cIdx: 2, r: 80, mark: false }, { cIdx: 3, r: 80, mark: true }],
              segs: [{ aIdx: 0, bIdx: 3 }]
            };
          }
          const cx = 340, cy = 210, r = 84;
          const pts = [{ x: cx, y: cy, lbl: 'O' }];
          const circles = [{ cIdx: 0, r, mark: true }];
          for (let i = 0; i < 6; i++) {
            const rad = (i * 60 * Math.PI) / 180;
            pts.push({ x: Math.round(cx + r * Math.cos(rad)), y: Math.round(cy - r * Math.sin(rad)), lbl: `P${i + 1}` });
            circles.push({ cIdx: i + 1, r, mark: false });
          }
          return { kind: 'rosette', tool: 'circle', hideMarks: false, pending: null, radiusCm: 2.1, pts, circles, segs: [] };
        },
        onClear(st) { st.pts = []; st.circles = []; st.segs = []; st.pending = null; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Points: ${st.pts.length}` },
            { cls: 'purple', text: `Compass Circles: ${st.circles.length}` },
            { cls: 'orange', text: `Segments: ${st.segs.length}` }
          ];
        },
        getObservation(st) {
          return `Every curve comes from an exact compass radius centered at a geometric point! Toggle "Hide Construction Circles/Marks" to see clean final motifs.`;
        },
        renderSVG(st, core, H) {
          let svg = '';
          st.circles.forEach(c => {
            if (st.hideMarks && c.mark) return;
            const center = st.pts[c.cIdx];
            if (!center) return;
            svg += `<circle cx="${center.x}" cy="${center.y}" r="${c.r}" fill="none"
              stroke="${c.mark ? 'var(--ml-muted)' : 'var(--ml-purple)'}" stroke-width="${c.mark ? 1.4 : 2.2}"
              stroke-dasharray="${c.mark ? '5,4' : 'none'}" />`;
          });
          st.segs.forEach(s => {
            const a = st.pts[s.aIdx], b = st.pts[s.bIdx];
            if (a && b) svg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="var(--ml-blue)" stroke-width="2.4" />`;
          });
          st.pts.forEach((p, i) => {
            svg += H.svgPoint(p, p.lbl, 'var(--ml-orange)', `pt_${i}`, core.showLabels, { dx: 8, dy: -8 });
          });
          return svg;
        },
        onDrag(st, dragId, pos) {
          const m = /^pt_(\d+)$/.exec(dragId);
          if (m) {
            const i = Number(m[1]);
            if (st.pts[i]) { st.pts[i].x = Math.round(pos.x); st.pts[i].y = Math.round(pos.y); }
          }
        },
        onCanvasClick(st, pos, target, core, H) {
          // Find snap point if close
          let idx = st.pts.findIndex(p => H.dist(p, pos) < 16);
          if (idx === -1) {
            st.pts.push({ x: Math.round(pos.x), y: Math.round(pos.y), lbl: `P${st.pts.length + 1}` });
            idx = st.pts.length - 1;
          }
          if (st.tool === 'circle') {
            st.circles.push({ cIdx: idx, r: st.radiusCm * PX_PER_CM, mark: false });
          } else if (st.tool === 'seg') {
            if (st.pending === null) st.pending = idx;
            else {
              if (st.pending !== idx) st.segs.push({ aIdx: st.pending, bIdx: idx });
              st.pending = null;
            }
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>NCERT Artwork Presets</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.kind === 'rosette' ? 'primary' : ''}" onclick="MathLabCore.act('pre','rosette')">6-Petal Rosette</button>
                <button class="ml-btn ${st.kind === 'eyes' ? 'primary' : ''}" onclick="MathLabCore.act('pre','eyes')">Overlapping Eyes</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Active Tool (click board)</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.tool === 'circle' ? 'purple' : ''}" onclick="MathLabCore.act('tool','circle')">🧭 Compass Circle</button>
                <button class="ml-btn ${st.tool === 'seg' ? 'primary' : ''}" onclick="MathLabCore.act('tool','seg')">📏 Segment</button>
                <button class="ml-btn ${st.tool === 'move' ? 'orange' : ''}" onclick="MathLabCore.act('tool','move')">✋ Move Only</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Compass Radius</span><span class="ml-ctrl-val">${st.radiusCm} cm</span></div>
              <input type="range" class="ml-slider" min="0.8" max="3.5" step="0.1" value="${st.radiusCm}" oninput="MathLabCore.act('rad', this.value)">
              <label class="ml-toggle-line">
                <span>Hide Guide Circles</span>
                <input type="checkbox" ${st.hideMarks ? 'checked' : ''} onchange="MathLabCore.act('hide', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pre') Object.assign(st, this.presetData(val));
          if (name === 'tool') { st.tool = val; st.pending = null; }
          if (name === 'rad') st.radiusCm = Number(val);
          if (name === 'hide') st.hideMarks = !!val;
        }
      },

      // 8.2 Exploring Squares & Rectangles (Constrained vs Free Deform)
      {
        id: '8.2',
        num: '8.2',
        shortTitle: 'Squares & Rectangles',
        title: '8.2 Exploring Squares & Rectangles',
        explore: 'Drag corners in Constrained Mode (preserving 90° angles & equal sides) vs Free Deform Mode to see what breaks if constraints are removed!',
        keyTerms: 'Square (4 equal sides + 4 right angles), Rectangle (opposite sides equal + 4 right angles).',
        instruction: 'Switch between Square, Rectangle, and Free Deform modes, and drag Corner C (or adjust sliders).',
        initState() {
          return { mode: 'square', ax: 220, ay: 300, w: 180, h: 180, cx: 400, cy: 120, dx: 220, dy: 120 };
        },
        pts(st) {
          if (st.mode === 'free') {
            return [{ x: st.ax, y: st.ay, l: 'A' }, { x: st.ax + st.w, y: st.ay, l: 'B' }, { x: st.cx, y: st.cy, l: 'C' }, { x: st.dx, y: st.dy, l: 'D' }];
          }
          const hh = st.mode === 'square' ? st.w : st.h;
          return [{ x: st.ax, y: st.ay, l: 'A' }, { x: st.ax + st.w, y: st.ay, l: 'B' }, { x: st.ax + st.w, y: st.ay - hh, l: 'C' }, { x: st.ax, y: st.ay - hh, l: 'D' }];
        },
        props(st, H) {
          const [A, B, C, D] = this.pts(st);
          const s = [toCm(H.dist(A, B)), toCm(H.dist(B, C)), toCm(H.dist(C, D)), toCm(H.dist(D, A))];
          const ang = (p, v, q) => {
            const d1 = H.angleDeg(v, p), d2 = H.angleDeg(v, q);
            const df = Math.abs(d1 - d2);
            return Math.round(df > 180 ? 360 - df : df);
          };
          const a = [ang(D, A, B), ang(A, B, C), ang(B, C, D), ang(C, D, A)];
          const all90 = a.every(x => Math.abs(x - 90) <= 1);
          const oppEq = Math.abs(s[0] - s[2]) <= 0.1 && Math.abs(s[1] - s[3]) <= 0.1;
          const allEq = Math.max(...s) - Math.min(...s) <= 0.1;
          return { s, a, all90, oppEq, allEq };
        },
        getReadout(st, H) {
          const pr = this.props(st, H);
          const lbl = pr.all90 && pr.allEq ? 'Valid Square ✓' : (pr.all90 && pr.oppEq ? 'Valid Rectangle ✓' : 'General Quadrilateral (Properties Broken)');
          return [
            { cls: pr.all90 ? 'green' : 'rose', text: lbl },
            { cls: 'blue', text: `Sides (cm): ${pr.s.join(' | ')}` }
          ];
        },
        getObservation(st, H) {
          const pr = this.props(st, H);
          if (st.mode === 'free' && !(pr.all90 && pr.oppEq)) {
            return `Deformed! Angles are [${pr.a.join('°, ')}°] and opposite sides no longer match — so it is neither a square nor a rectangle anymore.`;
          }
          return st.mode === 'square'
            ? `Square mode keeps ALL 4 sides equal (${pr.s[0]} cm) and ALL 4 angles 90° automatically.`
            : `Rectangle mode keeps opposite sides equal (${pr.s[0]} cm & ${pr.s[1]} cm) and ALL 4 angles 90°.`;
        },
        renderSVG(st, core, H) {
          const pts = this.pts(st);
          const pr = this.props(st, H);
          const polyPts = pts.map(p => `${p.x},${p.y}`).join(' ');
          let svg = `<polygon points="${polyPts}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />`;
          pts.forEach((p, i) => {
            const nxt = pts[(i + 1) % 4];
            if (core.showLabels) {
              svg += `<text x="${(p.x + nxt.x) / 2}" y="${(p.y + nxt.y) / 2 + (i === 0 ? 18 : i === 2 ? -10 : 4)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">${pr.s[i]} cm</text>`;
            }
            svg += H.svgPoint(p, `${p.l} (${pr.a[i]}°)`, i === 2 ? 'var(--ml-orange)' : 'var(--ml-blue)', `v_${i}`, core.showLabels, { dx: i === 1 || i === 2 ? 10 : -46, dy: i < 2 ? 20 : -10 });
          });
          return svg;
        },
        onDrag(st, dragId, pos, core, H) {
          if (st.mode === 'free') {
            if (dragId === 'v_2') { st.cx = H.clamp(pos.x, 80, 600); st.cy = H.clamp(pos.y, 60, 320); }
            if (dragId === 'v_3') { st.dx = H.clamp(pos.x, 80, 600); st.dy = H.clamp(pos.y, 60, 320); }
          } else if (dragId === 'v_2') {
            const newW = H.clamp(pos.x - st.ax, 80, 320);
            const newH = H.clamp(st.ay - pos.y, 80, 240);
            st.w = st.mode === 'square' ? Math.round((newW + newH) / 2) : newW;
            st.h = st.mode === 'square' ? st.w : newH;
          }
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Constraint Mode</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.mode === 'square' ? 'primary' : ''}" onclick="MathLabCore.act('mode','square')">Square</button>
                <button class="ml-btn ${st.mode === 'rect' ? 'primary' : ''}" onclick="MathLabCore.act('mode','rect')">Rectangle</button>
                <button class="ml-btn ${st.mode === 'free' ? 'orange' : ''}" onclick="MathLabCore.act('mode','free')">Free Deform</button>
              </div>
              ${st.mode !== 'free' ? `
                <div class="ml-ctrl-label" style="margin-top:4px;"><span>Width AB</span><span class="ml-ctrl-val">${toCm(st.w)} cm</span></div>
                <input type="range" class="ml-slider" min="80" max="280" step="20" value="${st.w}" oninput="MathLabCore.act('w', this.value)">
                ${st.mode === 'rect' ? `
                  <div class="ml-ctrl-label" style="margin-top:4px;"><span>Height BC</span><span class="ml-ctrl-val">${toCm(st.h)} cm</span></div>
                  <input type="range" class="ml-slider" min="80" max="220" step="20" value="${st.h}" oninput="MathLabCore.act('h', this.value)">
                ` : ''}
              ` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mode') {
            st.mode = val;
            if (val === 'square') st.h = st.w;
            if (val === 'free') { st.cx = st.ax + st.w; st.cy = st.ay - st.h; st.dx = st.ax; st.dy = st.ay - st.h; }
          }
          if (name === 'w') { st.w = Number(val); if (st.mode === 'square') st.h = st.w; }
          if (name === 'h') st.h = Number(val);
        }
      },

      // 8.3 Constructing Squares & Rectangles (Guided + Ruler & Compass Marks)
      {
        id: '8.3',
        num: '8.3',
        shortTitle: 'Constructing Rectangles',
        title: '8.3 Constructing Squares & Rectangles',
        explore: 'Step through a true straightedge-and-compass construction of a Rectangle (or Square): base segment, perpendiculars at A & B, compass arcs for height, and closing edge.',
        keyTerms: 'Base Segment AB, 90° Perpendicular, Compass Arc Marks, Opposite Edge CD.',
        instruction: 'Choose length L and breadth B, advance through Construction Steps 1 to 4, and toggle Construction Marks.',
        initState() {
          return { L: 5, B: 3.5, step: 1, showMarks: true };
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Target: ${st.L} cm × ${st.B} cm (${st.L === st.B ? 'Square' : 'Rectangle'})` },
            { cls: 'purple', text: `Construction Step ${st.step}/4` }
          ];
        },
        getSteps(st) {
          const msgs = [
            `Draw base segment AB = ${st.L} cm cleanly with a ruler.`,
            `Construct 90° perpendicular corners at both A and B using compass/set-square.`,
            `Mark Breadth B = ${st.B} cm along both perpendicular arms to locate D and C.`,
            `Join D to C! Opposite sides are equal (${st.L} cm & ${st.B} cm) and all 4 angles = 90°.`
          ];
          return [
            { title: `1. Target Rectangle / Square Dimensions`, formula: `Length = ${st.L} cm, Breadth = ${st.B} cm`, sub: msgs[Math.min(3, Math.max(0, st.step - 1))], result: `Step ${st.step}/4` },
            { title: '2. Verify Closure Properties', formula: `Perimeter = ${2 * (st.L + st.B)} cm | Area = ${(st.L * st.B).toFixed(1)} cm²`, sub: st.L === st.B ? 'Equal length and breadth produces a Square!' : '90° corners ensure CD equals AB automatically.', result: st.L === st.B ? 'Square' : 'Rectangle' }
          ];
        },
        getObservation(st) {
          const msgs = [
            `Step 1: Draw horizontal base segment AB of exact length ${st.L} cm using the ruler.`,
            `Step 2: Erect 90° perpendicular guide lines straight up from endpoints A and B.`,
            `Step 3: Open your compass to radius ${st.B} cm, center at A & B, and strike arcs crossing the perpendiculars at D and C!`,
            `Step 4: Join D to C with the straightedge — verified AB = CD = ${st.L} cm, AD = BC = ${st.B} cm, and all 4 corners = 90°!`
          ];
          return msgs[st.step - 1];
        },
        renderSVG(st, core, H) {
          const ox = 200, oy = 310;
          const w = st.L * PX_PER_CM, h = st.B * PX_PER_CM;
          const A = { x: ox, y: oy }, B = { x: ox + w, y: oy }, C = { x: ox + w, y: oy - h }, D = { x: ox, y: oy - h };
          let svg = '';
          if (st.step >= 2) {
            svg += `<line x1="${A.x}" y1="${A.y}" x2="${A.x}" y2="${Math.max(45, D.y - 35)}" stroke="${st.showMarks ? 'var(--ml-muted)' : 'none'}" stroke-width="1.5" stroke-dasharray="5,4" />
                    <line x1="${B.x}" y1="${B.y}" x2="${B.x}" y2="${Math.max(45, C.y - 35)}" stroke="${st.showMarks ? 'var(--ml-muted)' : 'none'}" stroke-width="1.5" stroke-dasharray="5,4" />`;
          }
          if (st.step >= 3 && st.showMarks) {
            // Compass arcs marking height at D & C
            svg += `<path d="M ${A.x - 24} ${D.y + 4} A ${h} ${h} 0 0 1 ${A.x + 24} ${D.y + 4}" fill="none" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="4,3" />
                    <path d="M ${B.x - 24} ${C.y + 4} A ${h} ${h} 0 0 1 ${B.x + 24} ${C.y + 4}" fill="none" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="4,3" />`;
          }
          if (st.step >= 4) {
            svg += `<polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}" fill="var(--ml-blue-soft)" stroke="none" />`;
          }
          svg += `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="var(--ml-blue)" stroke-width="3.2" />`;
          if (st.step >= 3) {
            svg += `<line x1="${A.x}" y1="${A.y}" x2="${D.x}" y2="${D.y}" stroke="var(--ml-orange)" stroke-width="3" />
                    <line x1="${B.x}" y1="${B.y}" x2="${C.x}" y2="${C.y}" stroke="var(--ml-orange)" stroke-width="3" />`;
          }
          if (st.step >= 4) {
            svg += `<line x1="${D.x}" y1="${D.y}" x2="${C.x}" y2="${C.y}" stroke="var(--ml-blue)" stroke-width="3.2" />`;
          }
          svg += H.svgPoint(A, 'A', 'var(--ml-blue)', '', core.showLabels, { dx: -18, dy: 18 });
          svg += H.svgPoint(B, 'B', 'var(--ml-blue)', '', core.showLabels, { dx: 10, dy: 18 });
          if (st.step >= 3) {
            svg += H.svgPoint(D, 'D', 'var(--ml-purple)', '', core.showLabels, { dx: -18, dy: -8 });
            svg += H.svgPoint(C, 'C', 'var(--ml-purple)', '', core.showLabels, { dx: 10, dy: -8 });
          }
          svg += renderRulerSVG(ox - 14, oy + 20, 0, Math.max(240, w));
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Length L</span><span class="ml-ctrl-val">${st.L} cm</span></div>
              <input type="range" class="ml-slider" min="2.5" max="7" step="0.5" value="${st.L}" oninput="MathLabCore.act('L', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Breadth B</span><span class="ml-ctrl-val">${st.B} cm</span></div>
              <input type="range" class="ml-slider" min="2" max="5.5" step="0.5" value="${st.B}" oninput="MathLabCore.act('B', this.value)">
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Guided Construction</span></div>
              ${[1, 2, 3, 4].map(s => `<button class="ml-btn ${st.step === s ? 'primary' : ''}" onclick="MathLabCore.act('step',${s})">Step ${s}: ${['Draw Base AB', 'Perpendiculars', 'Compass Arcs D,C', 'Complete CD'][s - 1]}</button>`).join('')}
              <label class="ml-toggle-line" style="margin-top:4px;">
                <span>Show Construction Marks</span>
                <input type="checkbox" ${st.showMarks ? 'checked' : ''} onchange="MathLabCore.act('marks', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'L') st.L = Number(val);
          if (name === 'B') st.B = Number(val);
          if (name === 'step') st.step = Number(val);
          if (name === 'marks') st.showMarks = !!val;
        }
      },

      // 8.4 Exploring Rectangles
      {
        id: '8.4',
        num: '8.4',
        shortTitle: 'Explore Rectangles',
        title: '8.4 Exploring Rectangle Properties',
        explore: 'Vary length & breadth to observe which rectangle properties always hold fixed (90° corners, opposite sides equal).',
        keyTerms: 'Opposite Sides Equal, Right Angles (90°), Optional Recap (Perimeter & Area).',
        instruction: 'Adjust Length and Breadth sliders, notice 4 right angles remain 90°, and optionally toggle the Perimeter & Area recap.',
        initState() {
          return { L: 6, B: 3.5, showRecap: false };
        },
        getReadout(st) {
          return [
            { cls: 'blue', text: `L = ${st.L} cm | B = ${st.B} cm` },
            { cls: 'purple', text: st.L === st.B ? 'Special Case: Square!' : 'Opposite Sides Equal' }
          ];
        },
        getObservation(st) {
          const perim = Math.round(2 * (st.L + st.B) * 10) / 10;
          const area = Math.round(st.L * st.B * 100) / 100;
          return `Changing length or breadth alters side lengths, but ALL 4 corner angles remain 90° and opposite sides stay parallel & equal.${st.showRecap ? ` Recap: Perimeter = ${perim} cm, Area = ${area} cm².` : ''}`;
        },
        renderSVG(st, core, H) {
          const w = st.L * PX_PER_CM, h = st.B * PX_PER_CM;
          const x = 340 - w / 2, y = 210 - h / 2;
          let svg = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />`;
          // 90 deg corner markers
          const sq = 16;
          svg += `<path d="M ${x} ${y + sq} h ${sq} v ${-sq}" fill="none" stroke="var(--ml-purple)" stroke-width="2" />
                  <path d="M ${x + w - sq} ${y} v ${sq} h ${sq}" fill="none" stroke="var(--ml-purple)" stroke-width="2" />
                  <path d="M ${x + w - sq} ${y + h} v ${-sq} h ${sq}" fill="none" stroke="var(--ml-purple)" stroke-width="2" />
                  <path d="M ${x} ${y + h - sq} h ${sq} v ${sq}" fill="none" stroke="var(--ml-purple)" stroke-width="2" />`;
          if (core.showLabels) {
            svg += `<text x="340" y="${y - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Top = ${st.L} cm</text>
                    <text x="340" y="${y + h + 22}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Bottom = ${st.L} cm</text>
                    <text x="${x - 12}" y="214" text-anchor="end" font-size="13" font-weight="800" fill="var(--ml-orange)">${st.B} cm</text>
                    <text x="${x + w + 12}" y="214" font-size="13" font-weight="800" fill="var(--ml-orange)">${st.B} cm</text>`;
          }
          void H;
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Length (2–9 cm)</span><span class="ml-ctrl-val">${st.L} cm</span></div>
              <input type="range" class="ml-slider" min="2" max="9" step="0.5" value="${st.L}" oninput="MathLabCore.act('L', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Breadth (2–6 cm)</span><span class="ml-ctrl-val">${st.B} cm</span></div>
              <input type="range" class="ml-slider" min="2" max="6" step="0.5" value="${st.B}" oninput="MathLabCore.act('B', this.value)">
              <label class="ml-toggle-line" style="margin-top:4px;">
                <span>Recap: Show Perimeter &amp; Area</span>
                <input type="checkbox" ${st.showRecap ? 'checked' : ''} onchange="MathLabCore.act('recap', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'L') st.L = Number(val);
          if (name === 'B') st.B = Number(val);
          if (name === 'recap') st.showRecap = !!val;
        }
      },

      // 8.5 Exploring Diagonals
      {
        id: '8.5',
        num: '8.5',
        shortTitle: 'Diagonals',
        title: '8.5 Exploring Diagonals of Rectangles & Squares',
        explore: 'Draw diagonals AC & BD inside a rectangle or square, measure their equal lengths, and examine how they bisect at M (plus 90° crossing in squares!).',
        keyTerms: 'Diagonal (opposite vertices), Bisection Midpoint M, Equal Diagonals (AC = BD).',
        instruction: 'Adjust dimensions or click "Make Square" to watch how diagonals always match and bisect each other.',
        initState() {
          return { L: 6, B: 4, showD1: true, showD2: true };
        },
        getReadout(st) {
          const d = Math.round(Math.hypot(st.L, st.B) * 100) / 100;
          return [
            { cls: 'blue', text: `AC = BD = ${d} cm` },
            { cls: 'orange', text: `Half-Diagonal AM = MB = ${Math.round((d / 2) * 100) / 100} cm` },
            { cls: 'purple', text: st.L === st.B ? 'Cross at 90° (Square)' : 'Diagonals Equal & Bisect' }
          ];
        },
        getSteps(st) {
          const d = Math.round(Math.hypot(st.L, st.B) * 100) / 100;
          const half = Math.round((d / 2) * 100) / 100;
          return [
            { title: '1. Measure Opposite Corner Diagonals', formula: `AC = BD = √(${st.L}² + ${st.B}²) = ${d} cm`, sub: `In every rectangle and square, both diagonals are equal in length.`, result: `AC = BD = ${d} cm` },
            { title: '2. Check Midpoint Bisection & Crossing Angle', formula: `AM = MC = BM = MD = ${half} cm`, sub: st.L === st.B ? 'In a Square, diagonals ALSO bisect at exact 90°!' : 'Equal half-diagonals prove diagonals bisect at centre M.', result: st.L === st.B ? '90° Bisector' : `Half = ${half} cm` }
          ];
        },
        getObservation(st) {
          const d = Math.round(Math.hypot(st.L, st.B) * 100) / 100;
          const isSq = st.L === st.B;
          return `Exact geometry check: both diagonals AC and BD have identical length ${d} cm and bisect at midpoint M (${Math.round((d / 2) * 100) / 100} cm each half).${isSq ? ' Because it is a Square, diagonals ALSO cross at 90° and split each corner into 45°!' : ''}`;
        },
        renderSVG(st, core, H) {
          const w = st.L * PX_PER_CM, h = st.B * PX_PER_CM;
          const x = 340 - w / 2, y = 210 - h / 2;
          const A = { x, y: y + h }, B = { x: x + w, y: y + h }, C = { x: x + w, y }, D = { x, y }, M = { x: 340, y: 210 };
          let svg = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2.5" />`;
          if (st.showD1) svg += `<line x1="${A.x}" y1="${A.y}" x2="${C.x}" y2="${C.y}" stroke="var(--ml-orange)" stroke-width="2.8" />`;
          if (st.showD2) svg += `<line x1="${B.x}" y1="${B.y}" x2="${D.x}" y2="${D.y}" stroke="var(--ml-purple)" stroke-width="2.8" />`;
          if (st.L === st.B && st.showD1 && st.showD2) {
            svg += `<circle cx="${M.x}" cy="${M.y}" r="14" fill="none" stroke="var(--ml-green)" stroke-width="1.8" stroke-dasharray="3,3" />
                    <text x="${M.x + 18}" y="${M.y + 4}" font-size="11.5" font-weight="800" fill="var(--ml-green)">90°</text>`;
          }
          svg += H.svgPoint(A, 'A', 'var(--ml-blue)', '', core.showLabels, { dx: -18, dy: 16 });
          svg += H.svgPoint(B, 'B', 'var(--ml-blue)', '', core.showLabels, { dx: 10, dy: 16 });
          svg += H.svgPoint(C, 'C', 'var(--ml-blue)', '', core.showLabels, { dx: 10, dy: -8 });
          svg += H.svgPoint(D, 'D', 'var(--ml-blue)', '', core.showLabels, { dx: -18, dy: -8 });
          if (st.showD1 && st.showD2) svg += H.svgPoint(M, 'M', 'var(--ml-cyan)', '', core.showLabels, { dx: 0, dy: -16 });
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Length</span><span class="ml-ctrl-val">${st.L} cm</span></div>
              <input type="range" class="ml-slider" min="2" max="8" step="0.5" value="${st.L}" oninput="MathLabCore.act('L', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Breadth</span><span class="ml-ctrl-val">${st.B} cm</span></div>
              <input type="range" class="ml-slider" min="2" max="6" step="0.5" value="${st.B}" oninput="MathLabCore.act('B', this.value)">
              <button class="ml-btn purple" onclick="MathLabCore.act('sq')">Make Square (4.5 × 4.5)</button>
              <label class="ml-toggle-line" style="margin-top:4px;"><span>Diagonal AC</span><input type="checkbox" ${st.showD1 ? 'checked' : ''} onchange="MathLabCore.act('d1', this.checked)"></label>
              <label class="ml-toggle-line"><span>Diagonal BD</span><input type="checkbox" ${st.showD2 ? 'checked' : ''} onchange="MathLabCore.act('d2', this.checked)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'L') st.L = Number(val);
          if (name === 'B') st.B = Number(val);
          if (name === 'sq') { st.L = 4.5; st.B = 4.5; }
          if (name === 'd1') st.showD1 = !!val;
          if (name === 'd2') st.showD2 = !!val;
        }
      },

      // 8.6 Points Equidistant from Two Given Points (Perpendicular Bisector)
      {
        id: '8.6',
        num: '8.6',
        shortTitle: 'Equidistant Locus',
        title: '8.6 Equidistant Points & Perpendicular Bisector',
        explore: 'Drag Point P to test when PA = PB, and construct the perpendicular bisector with equal-radius compass arcs from A and B.',
        keyTerms: 'Equidistant (PA = PB), Perpendicular Bisector, Equal Compass Radius (r > AB/2).',
        instruction: 'Drag P toward the middle line until PA equals PB, and adjust compass radius r to construct intersection points X & Y.',
        initState() {
          return { ax: 210, ay: 220, bx: 470, by: 220, px: 340, py: 120, rCm: 4.5, showBisector: true };
        },
        getReadout(st, H) {
          const dA = Math.round(toCm(H.dist({ x: st.ax, y: st.ay }, { x: st.px, y: st.py })) * 10) / 10;
          const dB = Math.round(toCm(H.dist({ x: st.bx, y: st.by }, { x: st.px, y: st.py })) * 10) / 10;
          const eq = Math.abs(dA - dB) < 0.08;
          return [
            { cls: 'blue', text: `PA = ${dA} cm` },
            { cls: 'orange', text: `PB = ${dB} cm` },
            { cls: eq ? 'green' : 'purple', text: eq ? 'EQUIDISTANT (PA = PB) ✓' : 'Move P until PA = PB' }
          ];
        },
        getObservation(st, H) {
          const abPx = H.dist({ x: st.ax, y: st.ay }, { x: st.bx, y: st.by });
          const rPx = st.rCm * PX_PER_CM;
          if (rPx <= abPx / 2 + 1) {
            return `Compass radius ${st.rCm} cm is too small (<= half of AB = ${toCm(abPx / 2)} cm), so the two circles CANNOT intersect! Increase compass radius above ${toCm(abPx / 2)} cm.`;
          }
          return `Every point lying on the green perpendicular bisector has exact equal distances PA = PB! Compass arcs of equal radius ${st.rCm} cm (> half AB) intersect at X and Y directly on that bisector.`;
        },
        renderSVG(st, core, H) {
          const A = { x: st.ax, y: st.ay }, B = { x: st.bx, y: st.by }, P = { x: st.px, y: st.py };
          const d = H.dist(A, B), r = st.rCm * PX_PER_CM;
          let svg = `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="var(--ml-sub)" stroke-width="2.2" />`;
          // Compass circles/arcs
          svg += `<circle cx="${A.x}" cy="${A.y}" r="${r}" fill="none" stroke="var(--ml-blue)" stroke-width="1.3" stroke-dasharray="5,4" opacity="0.7" />
                  <circle cx="${B.x}" cy="${B.y}" r="${r}" fill="none" stroke="var(--ml-orange)" stroke-width="1.3" stroke-dasharray="5,4" opacity="0.7" />`;

          if (r > d / 2 + 1 && d > 1) {
            const a = d / 2;
            const h = Math.sqrt(Math.max(0, r * r - a * a));
            const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
            const ux = (B.x - A.x) / d, uy = (B.y - A.y) / d;
            const X = { x: mx - h * uy, y: my + h * ux };
            const Y = { x: mx + h * uy, y: my - h * ux };
            if (st.showBisector) {
              svg += `<line x1="${X.x}" y1="${X.y}" x2="${Y.x}" y2="${Y.y}" stroke="var(--ml-green)" stroke-width="2.8" />`;
            }
            svg += H.svgPoint(X, 'X', 'var(--ml-green)', '', core.showLabels, { dx: 10, dy: 14 });
            svg += H.svgPoint(Y, 'Y', 'var(--ml-green)', '', core.showLabels, { dx: -16, dy: -8 });
          }

          svg += `<line x1="${A.x}" y1="${A.y}" x2="${P.x}" y2="${P.y}" stroke="var(--ml-blue)" stroke-width="2.4" />
                  <line x1="${B.x}" y1="${B.y}" x2="${P.x}" y2="${P.y}" stroke="var(--ml-orange)" stroke-width="2.4" />`;
          svg += H.svgPoint(A, 'A', 'var(--ml-blue)', 'eq_a', core.showLabels, { dx: -18, dy: 18 });
          svg += H.svgPoint(B, 'B', 'var(--ml-orange)', 'eq_b', core.showLabels, { dx: 10, dy: 18 });
          svg += H.svgPoint(P, 'P', 'var(--ml-purple)', 'eq_p', core.showLabels, { dx: 12, dy: 4 });
          return svg;
        },
        onDrag(st, dragId, pos) {
          if (dragId === 'eq_p') { st.px = Math.round(pos.x); st.py = Math.round(pos.y); }
          if (dragId === 'eq_a') { st.ax = Math.round(pos.x); st.ay = Math.round(pos.y); }
          if (dragId === 'eq_b') { st.bx = Math.round(pos.x); st.by = Math.round(pos.y); }
        },
        renderControls(st, core, H) {
          const halfCm = toCm(H.dist({ x: st.ax, y: st.ay }, { x: st.bx, y: st.by }) / 2);
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Compass Radius (AB/2 = ${halfCm} cm)</span><span class="ml-ctrl-val">${st.rCm} cm</span></div>
              <input type="range" class="ml-slider" min="2" max="6" step="0.2" value="${st.rCm}" oninput="MathLabCore.act('r', this.value)">
              <button class="ml-btn green" onclick="MathLabCore.act('snapP')">Snap P onto Bisector (PA = PB)</button>
              <label class="ml-toggle-line" style="margin-top:4px;">
                <span>Show Perpendicular Bisector XY</span>
                <input type="checkbox" ${st.showBisector ? 'checked' : ''} onchange="MathLabCore.act('bis', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'r') st.rCm = Number(val);
          if (name === 'bis') st.showBisector = !!val;
          if (name === 'snapP') {
            st.px = Math.round((st.ax + st.bx) / 2);
            st.py = Math.round((st.ay + st.by) / 2 - 80);
          }
        }
      },

      // 8.7 Free Construction Workspace
      {
        id: '8.7',
        num: '8.7',
        shortTitle: 'Free Construction',
        title: '8.7 Free Geometry Construction Workspace',
        explore: 'Use functional tools — Point, Segment, Infinite Line, Compass Circle, Straightedge Ruler, Move & Erase — with full Undo/Redo.',
        keyTerms: 'Point, Segment, Line, Compass Circle, Move, Erase, Construction Marks.',
        instruction: 'Select a tool on the right, click/drag on the SVG board, and use Undo/Redo or Clear as needed.',
        supportsUndo: true,
        initState() {
          return {
            tool: 'seg', // 'point' | 'seg' | 'line' | 'circle' | 'move' | 'erase'
            pts: [{ x: 200, y: 240, lbl: 'A' }, { x: 420, y: 240, lbl: 'B' }],
            items: [{ type: 'seg', a: 0, b: 1, mark: false }],
            pendingPt: null,
            showRuler: false,
            rulerX: 180, rulerY: 265, rulerRot: 0,
            hideMarks: false
          };
        },
        onClear(st) { st.pts = []; st.items = []; st.pendingPt = null; },
        getReadout(st) {
          return [
            { cls: 'blue', text: `Active Tool: ${st.tool.toUpperCase()}` },
            { cls: 'purple', text: `Objects: ${st.items.length} | Points: ${st.pts.length}` }
          ];
        },
        getObservation(st) {
          const help = {
            point: 'Point Tool: Click anywhere to place a labelled point.',
            seg: 'Segment Tool: Click 2 points (or empty spots) to join a measured line segment.',
            line: 'Line Tool: Click 2 points to draw an infinite double-arrow line.',
            circle: 'Compass Tool: Click Center first, then click a second point to set exact radius!',
            move: 'Move Tool: Drag any point directly and all attached segments, lines & circles update live!',
            erase: 'Erase Tool: Click near a point to remove it and attached objects.'
          };
          return st.pendingPt !== null ? `First point selected (${st.pts[st.pendingPt].lbl}) — now click a second point!` : help[st.tool];
        },
        renderSVG(st, core, H) {
          let svg = '';
          st.items.forEach(it => {
            if (st.hideMarks && it.mark) return;
            const p1 = st.pts[it.a], p2 = st.pts[it.b];
            if (!p1 || !p2) return;
            if (it.type === 'seg') {
              svg += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--ml-blue)" stroke-width="2.8" />`;
              if (core.showLabels) {
                svg += `<text x="${(p1.x + p2.x) / 2}" y="${(p1.y + p2.y) / 2 - 8}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ml-blue)">${toCm(H.dist(p1, p2))} cm</text>`;
              }
            } else if (it.type === 'line') {
              const dx = p2.x - p1.x, dy = p2.y - p1.y;
              const L = Math.hypot(dx, dy) || 1;
              const ux = dx / L, uy = dy / L;
              svg += `<line x1="${p1.x - ux * 600}" y1="${p1.y - uy * 600}" x2="${p1.x + ux * 600}" y2="${p1.y + uy * 600}" stroke="var(--ml-cyan)" stroke-width="2.2" />`;
            } else if (it.type === 'circle') {
              const r = H.dist(p1, p2);
              svg += `<circle cx="${p1.x}" cy="${p1.y}" r="${r}" fill="none" stroke="var(--ml-purple)" stroke-width="2.2" />`;
            }
          });
          st.pts.forEach((p, i) => {
            svg += H.svgPoint(p, p.lbl, st.pendingPt === i ? 'var(--ml-orange)' : 'var(--ml-blue)', `fc_${i}`, core.showLabels, { dx: 8, dy: -10 });
          });
          if (st.showRuler) svg += renderRulerSVG(st.rulerX, st.rulerY, st.rulerRot);
          return svg;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'ruler_move') { st.rulerX = pos.x - 80; st.rulerY = pos.y - 16; return; }
          if (dragId === 'ruler_rot') { st.rulerRot = Math.round(H.angleDeg({ x: st.rulerX, y: st.rulerY }, pos)); return; }
          const m = /^fc_(\d+)$/.exec(dragId);
          if (m) {
            const idx = Number(m[1]);
            if (st.pts[idx]) { st.pts[idx].x = Math.round(pos.x); st.pts[idx].y = Math.round(pos.y); }
          }
        },
        onCanvasClick(st, pos, target, core, H) {
          const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
          const nearIdx = st.pts.findIndex(p => H.dist(p, pos) < 16);
          if (st.tool === 'erase') {
            if (nearIdx !== -1) {
              st.items = st.items.filter(it => it.a !== nearIdx && it.b !== nearIdx).map(it => ({
                ...it,
                a: it.a > nearIdx ? it.a - 1 : it.a,
                b: it.b > nearIdx ? it.b - 1 : it.b
              }));
              st.pts.splice(nearIdx, 1);
            }
            return;
          }
          if (st.tool === 'move') return;

          let idx = nearIdx;
          if (idx === -1) {
            st.pts.push({ x: Math.round(pos.x), y: Math.round(pos.y), lbl: letters[st.pts.length % 26] + (st.pts.length >= 26 ? st.pts.length : '') });
            idx = st.pts.length - 1;
          }
          if (st.tool === 'point') return;
          if (st.pendingPt === null) {
            st.pendingPt = idx;
          } else {
            if (st.pendingPt !== idx) st.items.push({ type: st.tool, a: st.pendingPt, b: idx, mark: false });
            st.pendingPt = null;
          }
        },
        renderControls(st) {
          const tools = [
            ['point', '• Point'], ['seg', '📏 Segment'], ['line', '↔ Line'],
            ['circle', '🧭 Compass'], ['move', '✋ Move'], ['erase', '✕ Erase']
          ];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Construction Tools</span></div>
              <div class="ml-btn-row">
                ${tools.map(([id, lbl]) => `<button class="ml-btn ${st.tool === id ? 'primary' : ''}" onclick="MathLabCore.act('tool','${id}')">${lbl}</button>`).join('')}
              </div>
              <label class="ml-toggle-line" style="margin-top:4px;">
                <span>Show Movable Ruler</span>
                <input type="checkbox" ${st.showRuler ? 'checked' : ''} onchange="MathLabCore.act('ruler', this.checked)">
              </label>
              <label class="ml-toggle-line">
                <span>Hide Marked Guides</span>
                <input type="checkbox" ${st.hideMarks ? 'checked' : ''} onchange="MathLabCore.act('hide', this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'tool') { st.tool = val; st.pendingPt = null; }
          if (name === 'ruler') st.showRuler = !!val;
          if (name === 'hide') st.hideMarks = !!val;
        }
      }
    ]
  };

  MathLabCore.registerChapter(8, Chapter8);
  if (typeof module !== 'undefined' && module.exports) module.exports = Chapter8;
})(typeof window !== 'undefined' ? window : globalThis);
