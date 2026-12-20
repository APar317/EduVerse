/**
 * LINES & ANGLES LAB — modules_part1.js
 * Modules 1 to 6: Points, Line Segments, Lines, Rays, Angle Formation, Comparing Angles
 */

const LAModulesPart1 = {
  // =========================================================================
  // MODULE 1: UNDERSTANDING POINTS
  // =========================================================================
  points: {
    id: 'points',
    num: 1,
    shortTitle: 'Points',
    title: 'Module 1: Understanding Points',
    explanation: 'A point marks an exact position in space. It has no length, breadth, or thickness — only an exact location.',
    definition: 'A Point is represented by a sharp dot and named using a single CAPITAL letter such as A, B, or C.',
    keyPoints: [
      'A point shows an exact location on a plane.',
      'Even a tiny dot represents a point; size of the dot does not matter.',
      'We use capital English letters (A, B, C, ...) to name distinct points.'
    ],
    steps: [
      'Click anywhere on the drawing board to place a new point.',
      'Switch to Drag mode or drag any dot to move its exact location.',
      'Select a point and rename its capital letter in the right panel.'
    ],

    initState() {
      return {
        mode: 'add', // 'add' | 'move'
        showCoords: true,
        selectedIdx: 0,
        pts: [
          { x: 180, y: 150, label: 'A', color: 'var(--la-blue)' },
          { x: 380, y: 240, label: 'B', color: 'var(--la-orange)' },
          { x: 500, y: 120, label: 'C', color: 'var(--la-purple)' }
        ]
      };
    },

    getReadout(st) {
      const sel = st.pts[st.selectedIdx];
      return [
        { cls: 'blue', text: `Total Points: ${st.pts.length}` },
        sel ? { cls: 'purple', text: `Point ${sel.label}: (${Math.round(sel.x)}, ${Math.round(sel.y)})` } : { cls: '', text: 'Click board to add a point' }
      ];
    },

    getObservation(st) {
      const sel = st.pts[st.selectedIdx];
      if (!st.pts.length) return 'Click anywhere on the board to place Point A at an exact location.';
      return sel
        ? `Point ${sel.label} marks exact location (${Math.round(sel.x)}, ${Math.round(sel.y)}). Dragging it changes its position, while its label identifies which point it is.`
        : 'Every capital letter identifies a unique exact location on the plane.';
    },

    renderSVG(st, app) {
      const cols = ['var(--la-blue)', 'var(--la-orange)', 'var(--la-purple)'];
      const ptsSvg = st.pts.map((p, idx) => {
        const isSel = idx === st.selectedIdx;
        const coord = st.showCoords ? `(${Math.round(p.x)}, ${Math.round(p.y)})` : '';
        const ring = isSel ? `<circle cx="${p.x}" cy="${p.y}" r="13" fill="rgba(37,99,235,0.12)" stroke="${p.color}" stroke-width="1.5" stroke-dasharray="3,2"/>` : '';
        return ring + LAGeo.svgPoint(p, p.label, p.color || cols[idx % 3], `pt_${idx}`, app.showLabels, { dx: 11, dy: -11 }, coord);
      }).join('');
      return `
        <text x="18" y="26" font-size="12" font-weight="700" fill="var(--la-sub)">
          ${st.mode === 'add' ? 'Click open canvas to place new point • Drag existing point to move' : 'Drag any point to move its exact location'}
        </text>
        ${ptsSvg}
      `;
    },

    renderControls(st, app) {
      const sel = st.pts[st.selectedIdx];
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Interaction Mode</span></div>
          <div class="la-btn-row">
            <button class="la-btn ${st.mode === 'add' ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('setMode','add')">+ Add Points</button>
            <button class="la-btn ${st.mode === 'move' ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('setMode','move')">✋ Move Only</button>
          </div>
        </div>

        ${sel ? `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Selected Point Name</span><span class="la-ctrl-val">${LAGeo ? sel.label.replace(/</g, '&lt;') : sel.label}</span></div>
            <input type="text" maxlength="2" class="la-text-input" aria-label="Selected Point Name" value="${String(sel.label || '').replace(/"/g, '&quot;').replace(/</g, '&lt;')}"
              oninput="LinesAnglesLab.modAction('rename', this.value)" placeholder="e.g. A">
          </div>
        ` : ''}

        <div class="la-ctrl-group">
          <label class="la-toggle-line">
            <span>Show Exact Coordinates</span>
            <input type="checkbox" ${st.showCoords ? 'checked' : ''} onchange="LinesAnglesLab.modAction('toggleCoords', this.checked)">
          </label>
          <div class="la-btn-row" style="margin-top:4px;">
            <button class="la-btn" onclick="LinesAnglesLab.modAction('undo')">↩ Undo Last</button>
            <button class="la-btn" onclick="LinesAnglesLab.modAction('clear')">🗑 Clear All</button>
          </div>
        </div>
      `;
    },

    onCanvasClick(st, pos) {
      if (st.mode !== 'add') return;
      const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const used = new Set(st.pts.map(p => p.label));
      let next = 'P';
      for (const ch of alpha) {
        if (!used.has(ch)) { next = ch; break; }
      }
      const cols = ['var(--la-blue)', 'var(--la-orange)', 'var(--la-purple)'];
      st.pts.push({ x: pos.x, y: pos.y, label: next, color: cols[st.pts.length % 3] });
      st.selectedIdx = st.pts.length - 1;
    },

    onDrag(st, dragId, pos) {
      if (!dragId.startsWith('pt_')) return;
      const idx = parseInt(dragId.slice(3), 10);
      if (st.pts[idx]) {
        st.pts[idx].x = LAGeo.clamp(pos.x, 22, LAGeo.W - 22);
        st.pts[idx].y = LAGeo.clamp(pos.y, 34, LAGeo.H - 22);
        st.selectedIdx = idx;
      }
    },

    action(st, name, val) {
      if (name === 'setMode') st.mode = val;
      if (name === 'toggleCoords') st.showCoords = !!val;
      if (name === 'rename' && st.pts[st.selectedIdx]) {
        const clean = String(val || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 2);
        if (clean) st.pts[st.selectedIdx].label = clean;
      }
      if (name === 'undo' && st.pts.length) {
        st.pts.pop();
        st.selectedIdx = Math.max(0, st.pts.length - 1);
      }
      if (name === 'clear') {
        st.pts = [];
        st.selectedIdx = -1;
      }
    }
  },

  // =========================================================================
  // MODULE 2: LINE SEGMENTS
  // =========================================================================
  segments: {
    id: 'segments',
    num: 2,
    shortTitle: 'Segments',
    title: 'Module 2: Line Segments',
    explanation: 'A line segment joins two exact endpoints along the straight shortest path between them. It has a fixed measurable length.',
    definition: 'A Line Segment AB (written AB̄) has two fixed endpoints A and B and a definite finite length.',
    keyPoints: [
      'A line segment stops at both endpoints and cannot extend further.',
      'A straight line segment is ALWAYS the shortest path between two points.',
      'Segment AB and Segment BA represent the exact same line segment.'
    ],
    steps: [
      'Drag endpoint A or B to resize and rotate segment AB̄.',
      'Toggle "Shortest Path Demo" to compare the straight segment against a curved detour.',
      'Switch to "+ Draw New Segment" and click two positions to add CD̄, EF̄, etc.'
    ],

    initState() {
      return {
        tool: 'drag', // 'drag' | 'draw'
        pendingStart: null,
        showDetour: false,
        segs: [
          { a: { x: 160, y: 240, label: 'A' }, b: { x: 480, y: 170, label: 'B' }, color: 'var(--la-blue)' }
        ],
        selectedSeg: 0
      };
    },

    getReadout(st) {
      const seg = st.segs[st.selectedSeg];
      if (!seg) return [{ cls: '', text: 'Click 2 points to draw a segment' }];
      const cm = LAGeo.toCm(LAGeo.dist(seg.a, seg.b));
      const detourCm = LAGeo.round1(cm * 1.38);
      return [
        { cls: 'blue', text: `Notation: ${seg.a.label}${seg.b.label}\u0304 = ${seg.b.label}${seg.a.label}\u0304` },
        { cls: 'orange', text: `Length: ${cm} cm` },
        ...(st.showDetour ? [{ cls: 'purple', text: `Curved Path ≈ ${detourCm} cm (> ${cm} cm)` }] : [])
      ];
    },

    getObservation(st) {
      const seg = st.segs[st.selectedSeg];
      if (!seg) return 'Click two locations on the canvas to create a line segment with two endpoints.';
      const cm = LAGeo.toCm(LAGeo.dist(seg.a, seg.b));
      return st.showDetour
        ? `Straight segment ${seg.a.label}${seg.b.label}\u0304 (${cm} cm) is strictly shorter than any curved path (~${LAGeo.round1(cm * 1.38)} cm) joining the same two points.`
        : `Dragging ${seg.a.label} or ${seg.b.label} moves the endpoints and changes the finite length (${cm} cm). Both endpoints mark exact boundaries.`;
    },

    renderSVG(st, app) {
      let svg = '';
      st.segs.forEach((s, idx) => {
        const isSel = idx === st.selectedSeg;
        const lenCm = LAGeo.toCm(LAGeo.dist(s.a, s.b));
        const mx = (s.a.x + s.b.x) / 2;
        const my = (s.a.y + s.b.y) / 2;

        if (st.showDetour && isSel) {
          const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y;
          const nx = -dy * 0.45, ny = dx * 0.45;
          const cx1 = s.a.x + dx * 0.35 + nx, cy1 = s.a.y + dy * 0.35 + ny;
          const cx2 = s.a.x + dx * 0.65 - nx * 0.6, cy2 = s.a.y + dy * 0.65 - ny * 0.6;
          svg += `
            <path d="M ${s.a.x} ${s.a.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${s.b.x} ${s.b.y}"
              fill="none" stroke="var(--la-purple)" stroke-width="2.5" stroke-dasharray="6,5" />
            <text x="${mx + nx * 0.2}" y="${my + ny * 0.2 - 12}" text-anchor="middle" fill="var(--la-purple)" font-size="12" font-weight="800"
              style="paint-order:stroke;stroke:var(--la-halo);stroke-width:4px;">Longer Curved Route (~${LAGeo.round1(lenCm * 1.38)} cm)</text>
          `;
        }

        svg += `<line x1="${s.a.x}" y1="${s.a.y}" x2="${s.b.x}" y2="${s.b.y}" stroke="${s.color}" stroke-width="${isSel ? 4.2 : 3}" stroke-linecap="round" />`;
        if (app.showLabels) {
          svg += `<rect x="${mx - 32}" y="${my - 26}" width="64" height="20" rx="6" fill="var(--la-card)" stroke="${s.color}" stroke-width="1.2"/>
                  <text x="${mx}" y="${my - 12}" text-anchor="middle" fill="${s.color}" font-size="11.5" font-weight="800">${lenCm} cm</text>`;
        }
        svg += LAGeo.svgPoint(s.a, s.a.label, s.color, `seg_${idx}_a`, app.showLabels, { dx: -16, dy: -10 });
        svg += LAGeo.svgPoint(s.b, s.b.label, 'var(--la-orange)', `seg_${idx}_b`, app.showLabels, { dx: 10, dy: -10 });
      });

      if (st.pendingStart) {
        svg += LAGeo.svgPoint(st.pendingStart, 'Start', 'var(--la-purple)', '', true, { dx: 10, dy: -10 });
      }
      return svg;
    },

    renderControls(st) {
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Tool Mode</span></div>
          <div class="la-btn-row">
            <button class="la-btn ${st.tool === 'drag' ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('tool','drag')">✋ Drag Endpoints</button>
            <button class="la-btn ${st.tool === 'draw' ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('tool','draw')">+ New Segment</button>
          </div>
        </div>

        <div class="la-ctrl-group">
          <button class="la-btn ${st.showDetour ? 'purple' : ''}" onclick="LinesAnglesLab.modAction('toggleDetour')">
            ${st.showDetour ? '✓ Hide Curved Detour' : '▶ Shortest Path Demo'}
          </button>
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Created Segments (${st.segs.length})</span></div>
          <div class="la-mini-list">
            ${st.segs.map((s, i) => `
              <div class="la-mini-item ${i === st.selectedSeg ? 'active' : ''}" onclick="LinesAnglesLab.modAction('select', ${i})">
                <span>${s.a.label}${s.b.label}\u0304</span>
                <span>${LAGeo.toCm(LAGeo.dist(s.a, s.b))} cm</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    onCanvasClick(st, pos) {
      if (st.tool !== 'draw') return;
      if (!st.pendingStart) {
        st.pendingStart = { x: pos.x, y: pos.y };
      } else {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const idxA = Math.min(24, st.segs.length * 2);
        const cols = ['var(--la-blue)', 'var(--la-green)', 'var(--la-purple)', 'var(--la-orange)'];
        st.segs.push({
          a: { x: st.pendingStart.x, y: st.pendingStart.y, label: letters[idxA] },
          b: { x: pos.x, y: pos.y, label: letters[idxA + 1] },
          color: cols[st.segs.length % cols.length]
        });
        st.selectedSeg = st.segs.length - 1;
        st.pendingStart = null;
        st.tool = 'drag';
      }
    },

    onDrag(st, dragId, pos) {
      const m = /^seg_(\d+)_(a|b)$/.exec(dragId);
      if (!m) return;
      const idx = parseInt(m[1], 10);
      const end = m[2];
      if (st.segs[idx]) {
        st.segs[idx][end].x = LAGeo.clamp(pos.x, 24, LAGeo.W - 24);
        st.segs[idx][end].y = LAGeo.clamp(pos.y, 24, LAGeo.H - 24);
        st.selectedSeg = idx;
      }
    },

    action(st, name, val) {
      if (name === 'tool') { st.tool = val; st.pendingStart = null; }
      if (name === 'toggleDetour') st.showDetour = !st.showDetour;
      if (name === 'select') st.selectedSeg = val;
    }
  },

  // =========================================================================
  // MODULE 3: UNDERSTANDING LINES
  // =========================================================================
  lines: {
    id: 'lines',
    num: 3,
    shortTitle: 'Lines',
    title: 'Module 3: Understanding Lines',
    explanation: 'Imagine extending a straight line segment infinitely forever in BOTH directions. That never-ending straight path is called a Line.',
    definition: 'A Line passing through points A and B (written AB↔) extends endlessly in both directions and has arrowheads on both ends.',
    keyPoints: [
      'A line has NO endpoints and infinite length — it cannot be measured completely.',
      'Two distinct points determine ONE and only ONE unique line.',
      'One point alone can have infinitely many lines passing through it.'
    ],
    steps: [
      'Drag points A or B — watch the entire infinite line pivot cleanly through both points.',
      'Toggle "Unique Line Demo" to test whether a second line can pass through both A and B.',
      'Try drawing a new line through two other locations.'
    ],

    initState() {
      return {
        tool: 'drag', // 'drag' | 'draw'
        pendingStart: null,
        showUniqueDemo: false,
        testPointP: { x: 420, y: 120 },
        lines: [
          { a: { x: 180, y: 260, label: 'A' }, b: { x: 470, y: 170, label: 'B' }, color: 'var(--la-blue)' }
        ],
        selectedLine: 0
      };
    },

    getReadout(st) {
      const l = st.lines[st.selectedLine];
      return [
        l ? { cls: 'blue', text: `Notation: ${l.a.label}${l.b.label}↔ (Infinite)` } : { cls: '', text: 'Click 2 points' },
        { cls: 'purple', text: `Lines on board: ${st.lines.length}` }
      ];
    },

    getObservation(st) {
      const l = st.lines[st.selectedLine];
      if (!l) return 'Pick any two distinct points to draw their unique straight line.';
      if (st.showUniqueDemo) {
        return `Two distinct points ${l.a.label} and ${l.b.label} lock down ONE unique straight line. Passing through a third off-line point P creates a different line (green dashed) — it cannot pass through both ${l.a.label} and ${l.b.label} at once!`;
      }
      return `Arrowheads on both ends of ${l.a.label}${l.b.label}↔ show it extends forever in both directions, determined uniquely by points ${l.a.label} and ${l.b.label}.`;
    },

    renderSVG(st, app) {
      let svg = '';
      st.lines.forEach((ln, idx) => {
        const edge = LAGeo.lineClip(ln.a, ln.b);
        const colName = idx % 2 === 0 ? 'blue' : 'orange';
        svg += `<line x1="${edge.a.x}" y1="${edge.a.y}" x2="${edge.b.x}" y2="${edge.b.y}"
          stroke="${ln.color}" stroke-width="3.2"
          marker-start="url(#laArr_${colName})" marker-end="url(#laArr_${colName})" />`;

        if (st.showUniqueDemo && idx === st.selectedLine) {
          const altEdge = LAGeo.lineClip(ln.a, st.testPointP);
          svg += `<line x1="${altEdge.a.x}" y1="${altEdge.a.y}" x2="${altEdge.b.x}" y2="${altEdge.b.y}"
            stroke="var(--la-green)" stroke-width="2.2" stroke-dasharray="6,4"
            marker-start="url(#laArr_emerald)" marker-end="url(#laArr_emerald)" />`;
          svg += LAGeo.svgPoint(st.testPointP, 'P (off line)', 'var(--la-green)', 'line_test_p', app.showLabels, { dx: 10, dy: -10 });
        }

        svg += LAGeo.svgPoint(ln.a, ln.a.label, ln.color, `ln_${idx}_a`, app.showLabels, { dx: -14, dy: -12 });
        svg += LAGeo.svgPoint(ln.b, ln.b.label, 'var(--la-purple)', `ln_${idx}_b`, app.showLabels, { dx: 10, dy: -12 });
      });

      if (st.pendingStart) {
        svg += LAGeo.svgPoint(st.pendingStart, 'Pt 1', 'var(--la-orange)', '', true, { dx: 10, dy: -10 });
      }
      return svg;
    },

    renderControls(st) {
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Tool Mode</span></div>
          <div class="la-btn-row">
            <button class="la-btn ${st.tool === 'drag' ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('tool','drag')">✋ Drag Points</button>
            <button class="la-btn ${st.tool === 'draw' ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('tool','draw')">+ Add Line</button>
          </div>
        </div>

        <div class="la-ctrl-group">
          <button class="la-btn ${st.showUniqueDemo ? 'purple' : ''}" onclick="LinesAnglesLab.modAction('toggleUnique')">
            ${st.showUniqueDemo ? '✓ Hide Unique Line Test' : '✦ Unique Line Demo (Try Pt P)'}
          </button>
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Lines Drawn</span></div>
          <div class="la-mini-list">
            ${st.lines.map((l, i) => `
              <div class="la-mini-item ${i === st.selectedLine ? 'active' : ''}" onclick="LinesAnglesLab.modAction('select', ${i})">
                <span>Line ${l.a.label}${l.b.label}↔</span>
                <span>Infinite</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    onCanvasClick(st, pos) {
      if (st.tool !== 'draw') return;
      if (!st.pendingStart) {
        st.pendingStart = { x: pos.x, y: pos.y };
      } else {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const idxA = Math.min(24, st.lines.length * 2);
        const cols = ['var(--la-blue)', 'var(--la-orange)'];
        st.lines.push({
          a: { x: st.pendingStart.x, y: st.pendingStart.y, label: letters[idxA] },
          b: { x: pos.x, y: pos.y, label: letters[idxA + 1] },
          color: cols[st.lines.length % 2]
        });
        st.selectedLine = st.lines.length - 1;
        st.pendingStart = null;
        st.tool = 'drag';
      }
    },

    onDrag(st, dragId, pos) {
      if (dragId === 'line_test_p') {
        st.testPointP = { x: LAGeo.clamp(pos.x, 24, LAGeo.W - 24), y: LAGeo.clamp(pos.y, 24, LAGeo.H - 24) };
        return;
      }
      const m = /^ln_(\d+)_(a|b)$/.exec(dragId);
      if (!m) return;
      const idx = parseInt(m[1], 10);
      const end = m[2];
      if (st.lines[idx]) {
        st.lines[idx][end].x = LAGeo.clamp(pos.x, 30, LAGeo.W - 30);
        st.lines[idx][end].y = LAGeo.clamp(pos.y, 30, LAGeo.H - 30);
        st.selectedLine = idx;
      }
    },

    action(st, name, val) {
      if (name === 'tool') { st.tool = val; st.pendingStart = null; }
      if (name === 'toggleUnique') st.showUniqueDemo = !st.showUniqueDemo;
      if (name === 'select') st.selectedLine = val;
    }
  },

  // =========================================================================
  // MODULE 4: UNDERSTANDING RAYS
  // =========================================================================
  rays: {
    id: 'rays',
    num: 4,
    shortTitle: 'Rays',
    title: 'Module 4: Understanding Rays',
    explanation: 'Like a beam of light from a torch, a ray begins at one fixed starting point and travels endlessly in ONE direction.',
    definition: 'A Ray AB (written AB→) starts at initial point A and extends infinitely through B with an arrowhead on one end only.',
    keyPoints: [
      'A ray has exactly ONE fixed starting point (initial point).',
      'Order matters in naming: Ray AB→ (starts at A) is NOT the same as Ray BA→ (starts at B)!',
      'Compare: Segment (2 endpoints), Ray (1 endpoint, 1 arrow), Line (0 endpoints, 2 arrows).'
    ],
    steps: [
      'Drag Starting Point A to shift the ray origin; drag B to aim the ray direction.',
      'Click "Compare: Line vs Ray vs Segment" to see all three side-by-side.'
    ],

    initState() {
      return {
        compareView: false,
        start: { x: 160, y: 245 },
        through: { x: 410, y: 155 }
      };
    },

    getReadout(st) {
      const deg = Math.round(LAGeo.angleDeg(st.start, st.through));
      return [
        { cls: 'purple', text: st.compareView ? 'Side-by-Side Comparison' : 'Notation: AB→ (Initial Pt: A)' },
        { cls: 'blue', text: `Direction Angle: ${deg}°` }
      ];
    },

    getObservation(st) {
      if (st.compareView) {
        return 'Side-by-side: Line PQ↔ has 2 arrows (infinite both ways); Ray XY→ has 1 fixed start & 1 arrow; Line Segment MN̄ stops cleanly at both endpoints.';
      }
      return 'Ray AB→ stops behind A (purple initial point) and shoots infinitely past B (blue arrow). Moving B rotates the direction without moving A.';
    },

    renderSVG(st, app) {
      if (st.compareView) {
        // 3 Clean Side-by-Side Comparison Rows
        return `
          <!-- Row 1: Line -->
          <rect x="24" y="34" width="612" height="106" rx="10" fill="var(--la-box-blue-bg)" stroke="var(--la-box-blue-border)" />
          <text x="42" y="60" font-size="13" font-weight="800" fill="var(--la-blue)">1. LINE (PQ↔) — 0 Endpoints, Extends Infinitely in BOTH Directions</text>
          <line x1="60" y1="100" x2="600" y2="100" stroke="var(--la-blue)" stroke-width="3.5" marker-start="url(#laArr_blue)" marker-end="url(#laArr_blue)" />
          ${LAGeo.svgPoint({ x: 220, y: 100 }, 'P', 'var(--la-blue)', '', app.showLabels, { dx: -4, dy: -14 })}
          ${LAGeo.svgPoint({ x: 440, y: 100 }, 'Q', 'var(--la-blue)', '', app.showLabels, { dx: -4, dy: -14 })}

          <!-- Row 2: Ray -->
          <rect x="24" y="160" width="612" height="106" rx="10" fill="var(--la-box-purple-bg)" stroke="var(--la-box-purple-border)" />
          <text x="42" y="186" font-size="13" font-weight="800" fill="var(--la-purple)">2. RAY (XY→) — 1 Fixed Starting Point, Extends Infinitely in ONE Direction</text>
          <line x1="120" y1="228" x2="600" y2="228" stroke="var(--la-purple)" stroke-width="3.5" marker-end="url(#laArr_purple)" />
          ${LAGeo.svgPoint({ x: 120, y: 228 }, 'X (Start)', 'var(--la-purple)', '', app.showLabels, { dx: -12, dy: -15 })}
          ${LAGeo.svgPoint({ x: 370, y: 228 }, 'Y', 'var(--la-purple)', '', app.showLabels, { dx: -4, dy: -15 })}

          <!-- Row 3: Line Segment -->
          <rect x="24" y="286" width="612" height="106" rx="10" fill="var(--la-box-orange-bg)" stroke="var(--la-box-orange-border)" />
          <text x="42" y="312" font-size="13" font-weight="800" fill="var(--la-orange)">3. LINE SEGMENT (MN̄) — 2 Fixed Endpoints, Finite Measurable Length</text>
          <line x1="150" y1="354" x2="490" y2="354" stroke="var(--la-orange)" stroke-width="3.5" stroke-linecap="round" />
          ${LAGeo.svgPoint({ x: 150, y: 354 }, 'M', 'var(--la-orange)', '', app.showLabels, { dx: -6, dy: -14 })}
          ${LAGeo.svgPoint({ x: 490, y: 354 }, 'N', 'var(--la-orange)', '', app.showLabels, { dx: -4, dy: -14 })}
          <text x="320" y="376" text-anchor="middle" font-size="12" font-weight="800" fill="var(--la-orange)">Fixed Length = 8.5 cm</text>
        `;
      }

      const end = LAGeo.rayClip(st.start, st.through, 18);
      return `
        <line x1="${st.start.x}" y1="${st.start.y}" x2="${end.x}" y2="${end.y}"
          stroke="var(--la-blue)" stroke-width="3.6" marker-end="url(#laArr_blue)" />
        ${LAGeo.svgPoint(st.start, 'A (Start)', 'var(--la-purple)', 'ray_start', app.showLabels, { dx: -24, dy: 22 })}
        ${LAGeo.svgPoint(st.through, 'B', 'var(--la-orange)', 'ray_through', app.showLabels, { dx: 10, dy: -12 })}
      `;
    },

    renderControls(st) {
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>View Mode</span></div>
          <div class="la-btn-row">
            <button class="la-btn ${!st.compareView ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('setCompare', false)">🔦 Interactive Ray</button>
            <button class="la-btn ${st.compareView ? 'purple' : ''}" onclick="LinesAnglesLab.modAction('setCompare', true)">📊 Compare All 3</button>
          </div>
        </div>
        ${!st.compareView ? `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Ray Direction</span><span class="la-ctrl-val">${Math.round(LAGeo.angleDeg(st.start, st.through))}°</span></div>
            <input type="range" class="la-slider" min="0" max="359" value="${Math.round(LAGeo.angleDeg(st.start, st.through))}"
              oninput="LinesAnglesLab.modAction('setDir', this.value)">
          </div>
        ` : ''}
      `;
    },

    onDrag(st, dragId, pos) {
      if (st.compareView) return;
      if (dragId === 'ray_start') {
        st.start = { x: LAGeo.clamp(pos.x, 30, LAGeo.W - 30), y: LAGeo.clamp(pos.y, 30, LAGeo.H - 30) };
      } else if (dragId === 'ray_through') {
        st.through = { x: LAGeo.clamp(pos.x, 30, LAGeo.W - 30), y: LAGeo.clamp(pos.y, 30, LAGeo.H - 30) };
      }
    },

    action(st, name, val) {
      if (name === 'setCompare') st.compareView = !!val;
      if (name === 'setDir') {
        const d = Number(val) || 0;
        const dist = Math.max(90, LAGeo.dist(st.start, st.through));
        st.through = LAGeo.pointAt(st.start, d, dist);
      }
    }
  },

  // =========================================================================
  // MODULE 5: FORMATION OF ANGLES
  // =========================================================================
  formation: {
    id: 'formation',
    num: 5,
    shortTitle: 'Angle Formation',
    title: 'Module 5: Formation of Angles',
    explanation: 'When two rays share a common starting point, they create a turn or opening between them called an Angle.',
    definition: 'Common point O is the Vertex. Rays OA→ and OB→ are the two Arms. Written ∠AOB (or ∠BOA), keeping the vertex letter O in the middle!',
    keyPoints: [
      'The vertex letter MUST always stay in the middle when writing ∠AOB.',
      'Angle size depends ONLY on the turn/opening between the arms.',
      'Making arms OA or OB longer or shorter does NOT change the angle!'
    ],
    steps: [
      'Drag point B (or use the Angle slider) to open or close the rays.',
      'Adjust Arm OA Length and Arm OB Length sliders.',
      'Watch the angle measurement stay identical even when arm lengths change!'
    ],

    initState() {
      return {
        vertex: { x: 240, y: 275 },
        baseDeg: 0,
        angleDeg: 55,
        lenA: 185,
        lenB: 185,
        highlightParts: true,
        animating: false
      };
    },

    getReadout(st) {
      const cls = LAGeo.classifyAngle(st.angleDeg);
      return [
        { cls: 'purple', text: `Notation: ∠AOB = ∠BOA = ${Math.round(st.angleDeg)}°` },
        { cls: 'blue', text: `Type: ${cls.name}` },
        { cls: 'orange', text: `Arms: OA = ${LAGeo.toCm(st.lenA)} cm, OB = ${LAGeo.toCm(st.lenB)} cm` }
      ];
    },

    getObservation(st) {
      return `Angle ∠AOB = ${Math.round(st.angleDeg)}°. Even if you stretch Arm OA (${LAGeo.toCm(st.lenA)} cm) or shrink Arm OB (${LAGeo.toCm(st.lenB)} cm), the opening at Vertex O remains ${Math.round(st.angleDeg)}°!`;
    },

    renderSVG(st, app) {
      const pA = LAGeo.pointAt(st.vertex, st.baseDeg, st.lenA);
      const pB = LAGeo.pointAt(st.vertex, st.baseDeg + st.angleDeg, st.lenB);
      const arcR = 54;
      const midPt = LAGeo.pointAt(st.vertex, st.baseDeg + st.angleDeg / 2, arcR + 24);

      return `
        ${LAGeo.svgAngleArc(st.vertex, st.baseDeg, st.angleDeg, arcR, 'var(--la-purple)', 0.18, true)}

        <!-- Base Arm OA (Blue) -->
        <line x1="${st.vertex.x}" y1="${st.vertex.y}" x2="${pA.x}" y2="${pA.y}"
          stroke="var(--la-blue)" stroke-width="${st.highlightParts ? 4.2 : 3.2}" marker-end="url(#laArr_blue)" />
        <!-- Rotating Arm OB (Orange) -->
        <line x1="${st.vertex.x}" y1="${st.vertex.y}" x2="${pB.x}" y2="${pB.y}"
          stroke="var(--la-orange)" stroke-width="${st.highlightParts ? 4.2 : 3.2}" marker-end="url(#laArr_orange)" />

        ${app.showLabels ? `
          <text x="${midPt.x}" y="${midPt.y + 4}" text-anchor="middle" fill="var(--la-purple)" font-size="14" font-weight="800"
            style="paint-order:stroke;stroke:var(--la-halo);stroke-width:4px;">${Math.round(st.angleDeg)}°</text>
          ${st.highlightParts ? `
            <text x="${(st.vertex.x + pA.x) / 2}" y="${(st.vertex.y + pA.y) / 2 + 20}" text-anchor="middle" fill="var(--la-blue)" font-size="11.5" font-weight="800">Arm OA→</text>
            <text x="${(st.vertex.x + pB.x) / 2 - 22}" y="${(st.vertex.y + pB.y) / 2 - 12}" text-anchor="middle" fill="var(--la-orange)" font-size="11.5" font-weight="800">Arm OB→</text>
          ` : ''}
        ` : ''}

        ${LAGeo.svgPoint(st.vertex, st.highlightParts ? 'Vertex O' : 'O', 'var(--la-purple)', 'form_o', app.showLabels, { dx: -28, dy: 22 })}
        ${LAGeo.svgPoint(pA, 'A', 'var(--la-blue)', 'form_a', app.showLabels, { dx: 12, dy: 4 })}
        ${LAGeo.svgPoint(pB, 'B', 'var(--la-orange)', 'form_b', app.showLabels, { dx: 10, dy: -12 })}
      `;
    },

    renderControls(st) {
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Angle Rotation (∠AOB)</span><span class="la-ctrl-val">${Math.round(st.angleDeg)}°</span></div>
          <input type="range" class="la-slider" min="0" max="180" value="${Math.round(st.angleDeg)}"
            oninput="LinesAnglesLab.modAction('setDeg', this.value)">
          <input type="number" class="la-num-input" min="0" max="180" value="${Math.round(st.angleDeg)}"
            onchange="LinesAnglesLab.modAction('setDeg', this.value)">
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Arm OA Length (Blue)</span><span class="la-ctrl-val">${LAGeo.toCm(st.lenA)} cm</span></div>
          <input type="range" class="la-slider" min="70" max="240" value="${st.lenA}"
            oninput="LinesAnglesLab.modAction('setLenA', this.value)">
          <div class="la-ctrl-label" style="margin-top:4px;"><span>Arm OB Length (Orange)</span><span class="la-ctrl-val">${LAGeo.toCm(st.lenB)} cm</span></div>
          <input type="range" class="la-slider" min="70" max="240" value="${st.lenB}"
            oninput="LinesAnglesLab.modAction('setLenB', this.value)">
        </div>

        <div class="la-ctrl-group">
          <label class="la-toggle-line">
            <span>Highlight Vertex &amp; Arms</span>
            <input type="checkbox" ${st.highlightParts ? 'checked' : ''} onchange="LinesAnglesLab.modAction('toggleHL', this.checked)">
          </label>
          <button class="la-btn primary" onclick="LinesAnglesLab.modAction('animate')">▶ Animate Opening Sweep</button>
        </div>
      `;
    },

    onDrag(st, dragId, pos) {
      if (dragId === 'form_o') {
        st.vertex = { x: LAGeo.clamp(pos.x, 70, LAGeo.W - 140), y: LAGeo.clamp(pos.y, 90, LAGeo.H - 60) };
      } else if (dragId === 'form_a') {
        st.baseDeg = LAGeo.angleDeg(st.vertex, pos);
        st.lenA = LAGeo.clamp(LAGeo.dist(st.vertex, pos), 70, 240);
      } else if (dragId === 'form_b') {
        const raw = LAGeo.ccwDiff(st.baseDeg, LAGeo.angleDeg(st.vertex, pos));
        st.angleDeg = LAGeo.clamp(raw > 180 ? (raw > 270 ? 0 : 180) : raw, 0, 180);
        st.lenB = LAGeo.clamp(LAGeo.dist(st.vertex, pos), 70, 240);
      }
    },

    action(st, name, val, app) {
      if (name === 'setDeg') st.angleDeg = LAGeo.clamp(Number(val) || 0, 0, 180);
      if (name === 'setLenA') st.lenA = LAGeo.clamp(Number(val) || 120, 70, 240);
      if (name === 'setLenB') st.lenB = LAGeo.clamp(Number(val) || 120, 70, 240);
      if (name === 'toggleHL') st.highlightParts = !!val;
      if (name === 'animate') {
        app.runCustomAnim(1500, p => {
          st.angleDeg = Math.round(15 + p * 125);
        });
      }
    }
  },

  // =========================================================================
  // MODULE 6: COMPARING ANGLES (Superimposition + Transparent-Circle Cutout)
  // =========================================================================
  compare: {
    id: 'compare',
    num: 6,
    shortTitle: 'Compare Angles',
    title: 'Module 6: Comparing Angles',
    explanation: 'We compare two angles by matching their openings — NOT by comparing how long their arms are drawn.',
    definition: 'Superimposition places Vertex Q directly onto Vertex O and Arm QP→ onto Arm OA→. Whichever second arm opens wider forms the larger angle.',
    keyPoints: [
      'Equal angles remain equal even when tilted in different directions or drawn with longer arms.',
      'NCERT Transparent-Circle Method: trace one angle onto a translucent circle and place it over the second angle.'
    ],
    steps: [
      'Set Blue Angle ∠AOB and Orange Angle ∠PQR (try 50° and 50° with different arm lengths & tilt!).',
      'Slide "Superimpose Overlay" to 100% (or click Overlap Now) to align both vertices.',
      'Toggle "Transparent Circle Cutout" to mirror the NCERT tracing-paper activity.'
    ],

    initState() {
      return {
        deg1: 50,
        len1: 120,
        deg2: 50,
        len2: 180,
        tilt2: 32,
        overlap: 0, // 0..100 %
        transparentCircle: true
      };
    },

    getReadout(st) {
      const d1 = Math.round(st.deg1), d2 = Math.round(st.deg2);
      const cmp = d1 === d2 ? '∠AOB = ∠PQR (Equal!)' : (d1 < d2 ? '∠AOB < ∠PQR' : '∠AOB > ∠PQR');
      return [
        { cls: 'blue', text: `Blue ∠AOB: ${d1}° (Arms ${LAGeo.toCm(st.len1)} cm)` },
        { cls: 'orange', text: `Orange ∠PQR: ${d2}° (Arms ${LAGeo.toCm(st.len2)} cm)` },
        { cls: 'purple', text: cmp }
      ];
    },

    getObservation(st) {
      const d1 = Math.round(st.deg1), d2 = Math.round(st.deg2);
      if (d1 === d2) {
        return `Notice! Blue ∠AOB (${d1}°, ${LAGeo.toCm(st.len1)} cm arms) and Orange ∠PQR (${d2}°, ${LAGeo.toCm(st.len2)} cm arms, tilted ${Math.round(st.tilt2)}°) overlap ray-for-ray because their angle openings are equal!`;
      }
      const bigger = d1 > d2 ? `Blue ∠AOB (${d1}°)` : `Orange ∠PQR (${d2}°)`;
      return `${bigger} opens wider at the vertex, regardless of arm length or orientation.`;
    },

    renderSVG(st, app) {
      const v1 = { x: 185, y: 295 };
      const v2Home = { x: 465, y: 280 };
      const t = st.overlap / 100;

      // Interpolate Vertex Q -> O and orientation tilt2 -> 0
      const v2 = {
        x: v2Home.x + (v1.x - v2Home.x) * t,
        y: v2Home.y + (v1.y - v2Home.y) * t
      };
      const base2 = st.tilt2 * (1 - t);

      const pA = LAGeo.pointAt(v1, 0, st.len1);
      const pB = LAGeo.pointAt(v1, st.deg1, st.len1);

      const pP = LAGeo.pointAt(v2, base2, st.len2);
      const pR = LAGeo.pointAt(v2, base2 + st.deg2, st.len2);

      const circleOverlay = st.transparentCircle ? `
        <circle cx="${v2.x}" cy="${v2.y}" r="${Math.min(130, st.len2 * 0.72)}"
          fill="var(--la-orange-soft)" stroke="var(--la-orange)" stroke-width="1.8" stroke-dasharray="5,4" />
      ` : '';

      return `
        <!-- Angle 1 (Blue) -->
        ${LAGeo.svgAngleArc(v1, 0, st.deg1, 46, 'var(--la-blue)', 0.16, true)}
        <line x1="${v1.x}" y1="${v1.y}" x2="${pA.x}" y2="${pA.y}" stroke="var(--la-blue)" stroke-width="3.6" marker-end="url(#laArr_blue)" />
        <line x1="${v1.x}" y1="${v1.y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--la-blue)" stroke-width="3.6" marker-end="url(#laArr_blue)" />
        ${LAGeo.svgPoint(v1, 'O', 'var(--la-blue)', '', app.showLabels, { dx: -20, dy: 20 })}
        ${LAGeo.svgPoint(pA, 'A', 'var(--la-blue)', '', app.showLabels, { dx: 10, dy: 4 })}
        ${LAGeo.svgPoint(pB, 'B', 'var(--la-blue)', 'cmp_b', app.showLabels, { dx: 8, dy: -10 })}

        <!-- Angle 2 (Orange + Transparent Circle Cutout) -->
        <g opacity="${t > 0.05 ? 0.85 : 1}">
          ${circleOverlay}
          ${LAGeo.svgAngleArc(v2, base2, st.deg2, 54, 'var(--la-orange)', 0.16, true)}
          <line x1="${v2.x}" y1="${v2.y}" x2="${pP.x}" y2="${pP.y}" stroke="var(--la-orange)" stroke-width="3.2" marker-end="url(#laArr_orange)" />
          <line x1="${v2.x}" y1="${v2.y}" x2="${pR.x}" y2="${pR.y}" stroke="var(--la-orange)" stroke-width="3.2" marker-end="url(#laArr_orange)" />
          ${LAGeo.svgPoint(v2, t > 0.9 ? 'Q=O' : 'Q', 'var(--la-orange)', '', app.showLabels, { dx: -14, dy: 22 })}
          ${LAGeo.svgPoint(pP, 'P', 'var(--la-orange)', '', app.showLabels, { dx: 10, dy: 8 })}
          ${LAGeo.svgPoint(pR, 'R', 'var(--la-orange)', 'cmp_r', app.showLabels, { dx: 8, dy: -12 })}
        </g>
      `;
    },

    renderControls(st) {
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Blue Angle ∠AOB</span><span class="la-ctrl-val">${Math.round(st.deg1)}° • ${LAGeo.toCm(st.len1)} cm</span></div>
          <input type="range" class="la-slider" min="10" max="150" value="${Math.round(st.deg1)}" oninput="LinesAnglesLab.modAction('deg1', this.value)">
          <input type="range" class="la-slider" min="70" max="180" value="${st.len1}" oninput="LinesAnglesLab.modAction('len1', this.value)">
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Orange Angle ∠PQR</span><span class="la-ctrl-val">${Math.round(st.deg2)}° • ${LAGeo.toCm(st.len2)} cm</span></div>
          <input type="range" class="la-slider" min="10" max="150" value="${Math.round(st.deg2)}" oninput="LinesAnglesLab.modAction('deg2', this.value)">
          <input type="range" class="la-slider" min="70" max="200" value="${st.len2}" oninput="LinesAnglesLab.modAction('len2', this.value)">
          <div class="la-ctrl-label"><span>Orientation Tilt</span><span class="la-ctrl-val">${Math.round(st.tilt2)}°</span></div>
          <input type="range" class="la-slider" min="0" max="75" value="${Math.round(st.tilt2)}" oninput="LinesAnglesLab.modAction('tilt2', this.value)">
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Superimpose Vertices</span><span class="la-ctrl-val">${Math.round(st.overlap)}%</span></div>
          <input type="range" class="la-slider" min="0" max="100" value="${Math.round(st.overlap)}" oninput="LinesAnglesLab.modAction('overlap', this.value)">
          <div class="la-btn-row">
            <button class="la-btn primary" onclick="LinesAnglesLab.modAction('animOverlap')">▶ Overlap Now</button>
            <button class="la-btn" onclick="LinesAnglesLab.modAction('overlap', 0)">Separate</button>
          </div>
          <label class="la-toggle-line" style="margin-top:4px;">
            <span>Transparent Circle Overlay</span>
            <input type="checkbox" ${st.transparentCircle ? 'checked' : ''} onchange="LinesAnglesLab.modAction('toggleCircle', this.checked)">
          </label>
        </div>
      `;
    },

    onDrag(st, dragId, pos) {
      if (dragId === 'cmp_b') {
        const raw = LAGeo.angleDeg({ x: 185, y: 295 }, pos);
        st.deg1 = LAGeo.clamp(raw > 180 ? 10 : raw, 10, 150);
      } else if (dragId === 'cmp_r') {
        const t = st.overlap / 100;
        const v2 = { x: 465 + (185 - 465) * t, y: 280 + (295 - 280) * t };
        const base2 = st.tilt2 * (1 - t);
        const raw = LAGeo.ccwDiff(base2, LAGeo.angleDeg(v2, pos));
        st.deg2 = LAGeo.clamp(raw > 180 ? 10 : raw, 10, 150);
      }
    },

    action(st, name, val, app) {
      if (name === 'deg1') st.deg1 = Number(val);
      if (name === 'len1') st.len1 = Number(val);
      if (name === 'deg2') st.deg2 = Number(val);
      if (name === 'len2') st.len2 = Number(val);
      if (name === 'tilt2') st.tilt2 = Number(val);
      if (name === 'overlap') st.overlap = Number(val);
      if (name === 'toggleCircle') st.transparentCircle = !!val;
      if (name === 'animOverlap') {
        app.runCustomAnim(900, p => { st.overlap = Math.round(p * 100); });
      }
    }
  }
};

window.LAModulesPart1 = LAModulesPart1;
