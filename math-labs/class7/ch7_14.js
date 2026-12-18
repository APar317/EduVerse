/**
 * Class 7 — Part II, Chapter 14 (Part II Ch 6): Constructions and Tilings (NCERT Ganita Prakash)
 * 4 Interactive Geometry & Tiling Labs — Perpendicular/Angle Bisector (k vs k'), Arches/Hexagons, 7-Piece Tangram & m×n Domino Tiling
 */
(function (global) {
  'use strict';

  function checkBisector(kUp, kDown, halfSpan) {
    return {
      upMeets: kUp > halfSpan,
      downMeets: kDown > halfSpan,
      validBisector: kUp > halfSpan && kDown > halfSpan
    };
  }

  function analyzeDominoTiling(rows, cols, tiles) {
    const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
    let overlaps = 0;
    tiles.forEach(t => {
      const cells = t.orient === 'H' ? [[t.r, t.c], [t.r, t.c + 1]] : [[t.r, t.c], [t.r + 1, t.c]];
      cells.forEach(([r, c]) => {
        if (r >= 0 && r < rows && c >= 0 && c < cols) {
          grid[r][c] += 1;
          if (grid[r][c] > 1) overlaps++;
        }
      });
    });
    let uncovered = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (grid[r][c] === 0) uncovered++;
    const theoreticallyPossible = (rows * cols) % 2 === 0;
    return { overlaps, uncovered, complete: overlaps === 0 && uncovered === 0, theoreticallyPossible };
  }

  const Ch7_14 = {
    num: 14,
    grade: 7,
    part: 2,
    title: 'Constructions and Tilings',
    subtitle: 'Construct perpendicular/angle bisectors, arches & hexagons, arrange 7-piece tangrams & test 2×1 domino grid tilings',
    icon: '🧭',
    checkBisector,
    analyzeDominoTiling,
    modules: [
      {
        id: '7.14.1',
        num: '14.1',
        shortTitle: 'Perp. Bisector (k vs k′)',
        title: '14.1 Perpendicular Bisector: Must Upper & Lower Arc Radii Match?',
        explore: 'Explore NCERT’s key question: when constructing arcs above XY with radius k and below XY with radius k′, do k and k′ have to be equal? Verify why AX = AY = k and BX = BY = k′ always bisect XY at 90°!',
        keyTerms: 'Perpendicular Bisector, Equidistant Locus, Equal Arcs Same-Side.',
        instruction: 'Adjust Upper Radius k and Lower Radius k′ independently and toggle construction arcs to prove O stays at the midpoint with 90° angle.',
        supportsUndo: true,
        initState() {
          return { halfSpan: 110, kUp: 155, kDown: 125, hideMarks: false };
        },
        getReadout(st) {
          const chk = checkBisector(st.kUp, st.kDown, st.halfSpan);
          return [
            { cls: chk.validBisector ? 'green' : 'rose', text: chk.validBisector ? 'Exact 90° Bisector Valid!' : 'Radius Too Small (Increase > 110)' },
            { cls: 'purple', text: `Upper k=${st.kUp} px, Lower k′=${st.kDown} px` }
          ];
        },
        getObservation(st) {
          const chk = checkBisector(st.kUp, st.kDown, st.halfSpan);
          if (!chk.validBisector) return 'If radius ≤ half of XY, arcs from X and Y do not cross! Make radius > half-segment length.';
          return `Notice k (${st.kUp}) ≠ k′ (${st.kDown}) STILL passes through the exact midpoint O at 90°! Why? Because A is equidistant from X & Y, and B is ALSO equidistant from X & Y (ΔAOX ≅ ΔAOY)!`;
        },
        renderSVG(st) {
          const x = 340 - st.halfSpan, y = 210, x2 = 340 + st.halfSpan;
          const chk = checkBisector(st.kUp, st.kDown, st.halfSpan);
          let out = `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--ml-blue)" stroke-width="3.5" />
                     <circle cx="${x}" cy="${y}" r="5" fill="var(--ml-blue)" /><text x="${x - 16}" y="${y + 4}" font-size="13" font-weight="800" fill="var(--ml-blue)">X</text>
                     <circle cx="${x2}" cy="${y}" r="5" fill="var(--ml-blue)" /><text x="${x2 + 10}" y="${y + 4}" font-size="13" font-weight="800" fill="var(--ml-blue)">Y</text>`;
          if (!st.hideMarks) {
            out += `<circle cx="${x}" cy="${y}" r="${st.kUp}" fill="none" stroke="var(--ml-orange)" stroke-width="1.3" stroke-dasharray="4,3" />
                    <circle cx="${x2}" cy="${y}" r="${st.kUp}" fill="none" stroke="var(--ml-orange)" stroke-width="1.3" stroke-dasharray="4,3" />
                    <circle cx="${x}" cy="${y}" r="${st.kDown}" fill="none" stroke="var(--ml-purple)" stroke-width="1.3" stroke-dasharray="4,3" />
                    <circle cx="${x2}" cy="${y}" r="${st.kDown}" fill="none" stroke="var(--ml-purple)" stroke-width="1.3" stroke-dasharray="4,3" />`;
          }
          if (chk.validBisector) {
            const hU = Math.sqrt(st.kUp * st.kUp - st.halfSpan * st.halfSpan);
            const hD = Math.sqrt(st.kDown * st.kDown - st.halfSpan * st.halfSpan);
            out += `
              <line x1="340" y1="${y - hU}" x2="340" y2="${y + hD}" stroke="var(--ml-green)" stroke-width="3" />
              <rect x="340" y="${y - 10}" width="10" height="10" fill="none" stroke="var(--ml-green)" stroke-width="1.5" />
              <circle cx="340" cy="${y - hU}" r="5" fill="var(--ml-orange)" /><text x="348" y="${y - hU - 6}" font-size="12" font-weight="800" fill="var(--ml-orange)">A</text>
              <circle cx="340" cy="${y + hD}" r="5" fill="var(--ml-purple)" /><text x="348" y="${y + hD + 14}" font-size="12" font-weight="800" fill="var(--ml-purple)">B</text>
            `;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <label style="font-size:0.75rem;">Upper Radius k = ${st.kUp}<input type="range" min="90" max="200" value="${st.kUp}" oninput="MathLabCore.act('kUp',this.value)"></label>
              <label style="font-size:0.75rem;">Lower Radius k′ = ${st.kDown}<input type="range" min="90" max="200" value="${st.kDown}" oninput="MathLabCore.act('kDown',this.value)"></label>
              <label class="ml-toggle-line"><span>Hide Temporary Compass Arcs</span><input type="checkbox" ${st.hideMarks ? 'checked' : ''} onchange="MathLabCore.act('hm',this.checked)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'hm') st.hideMarks = !!val;
          else st[name] = Number(val);
        }
      },

      {
        id: '7.14.2',
        num: '14.2',
        shortTitle: 'Arches & Hexagons',
        title: '14.2 Guided Arch, Regular Hexagon & Flower Compass Motifs',
        explore: 'Step through exact compass-and-straightedge geometric constructions taught in Class 7 Part II: Pointed Arch, Trefoil Arch, Regular Hexagon (60°), and 8-Petalled Flower.',
        keyTerms: '60° Equilateral Arc, Pointed Arch Radius, Regular Hexagon.',
        instruction: 'Choose an NCERT motif and adjust arc radius R or construction step to inspect the underlying compass circles.',
        initState() {
          return { motif: 'arch', R: 120, hideMarks: false };
        },
        getReadout(st) {
          return [
            { cls: 'purple', text: `Motif: ${st.motif === 'arch' ? 'Pointed Arch' : st.motif === 'hex' ? 'Regular Hexagon (60°)' : '8-Petalled Flower'}` },
            { cls: 'blue', text: `Compass Radius R = ${st.R} px` }
          ];
        },
        getObservation(st) {
          if (st.motif === 'hex') return 'Marking radius R consecutively around a circle of radius R divides 360° into six exact 60° sectors → Regular Hexagon!';
          if (st.motif === 'arch') return 'Pointed Arch centres lie along the base segment — increasing R raises the pointed apex height cleanly.';
          return 'Constructing perpendicular diameters and angle bisectors (45°) creates exact 8-fold rotational symmetry!';
        },
        renderSVG(st) {
          let out = '';
          const cx = 340, cy = 225, R = st.R;
          if (st.motif === 'hex') {
            if (!st.hideMarks) out += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ml-muted)" stroke-width="1.4" stroke-dasharray="5,4" />`;
            const pts = [];
            for (let i = 0; i < 6; i++) {
              const rad = (i * 60 * Math.PI) / 180;
              const px = cx + R * Math.cos(rad), py = cy - R * Math.sin(rad);
              pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
              if (!st.hideMarks) out += `<circle cx="${px}" cy="${py}" r="4" fill="var(--ml-orange)" />`;
            }
            out += `<polygon points="${pts.join(' ')}" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="3" />`;
          } else if (st.motif === 'arch') {
            const leftX = cx - 80, rightX = cx + 80, baseY = 300;
            const apexH = Math.sqrt(Math.max(100, (R * 1.4) * (R * 1.4) - 80 * 80));
            const rEff = R * 1.4;
            out += `<line x1="${leftX}" y1="${baseY}" x2="${rightX}" y2="${baseY}" stroke="var(--ml-sub)" stroke-width="2" />`;
            if (!st.hideMarks) {
              out += `<circle cx="${leftX}" cy="${baseY}" r="${rEff}" fill="none" stroke="var(--ml-orange)" stroke-width="1.2" stroke-dasharray="4,4" />
                      <circle cx="${rightX}" cy="${baseY}" r="${rEff}" fill="none" stroke="var(--ml-purple)" stroke-width="1.2" stroke-dasharray="4,4" />`;
            }
            out += `<path d="M ${leftX} ${baseY} Q ${leftX} ${baseY - apexH * 0.8}, ${cx} ${baseY - apexH} Q ${rightX} ${baseY - apexH * 0.8}, ${rightX} ${baseY}" fill="var(--ml-blue-soft)" stroke="var(--ml-cyan)" stroke-width="3.2" />`;
          } else {
            for (let i = 0; i < 8; i++) {
              const rad = (i * 45 * Math.PI) / 180;
              const px = cx + (R * 0.52) * Math.cos(rad), py = cy + (R * 0.52) * Math.sin(rad);
              out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${R * 0.48}" fill="var(--ml-purple-soft)" stroke="var(--ml-purple)" stroke-width="2" />`;
            }
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <button class="ml-btn ${st.motif === 'arch' ? 'active' : ''}" onclick="MathLabCore.act('m','arch')">Pointed Arch</button>
              <button class="ml-btn ${st.motif === 'hex' ? 'active' : ''}" onclick="MathLabCore.act('m','hex')">Regular Hexagon (60°)</button>
              <button class="ml-btn ${st.motif === 'flower' ? 'active' : ''}" onclick="MathLabCore.act('m','flower')">8-Petalled Flower</button>
              <label style="font-size:0.75rem;">Compass Radius = ${st.R} px<input type="range" min="85" max="150" value="${st.R}" oninput="MathLabCore.act('R',this.value)"></label>
              <label class="ml-toggle-line"><span>Hide Construction Arcs</span><input type="checkbox" ${st.hideMarks ? 'checked' : ''} onchange="MathLabCore.act('hm',this.checked)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'm') st.motif = val;
          if (name === 'R') st.R = Number(val);
          if (name === 'hm') st.hideMarks = !!val;
        }
      },

      {
        id: '7.14.3',
        num: '14.3',
        shortTitle: '7-Piece Tangram',
        title: '14.3 Interactive 7-Piece Chinese Tangram Studio',
        explore: 'Rearrange the 7 Tangram pieces (2 large triangles, 1 medium triangle, 2 small triangles, 1 square, 1 parallelogram) by dragging, rotating & flipping.',
        keyTerms: 'Tangram Set, Rigid Transformations (Translate, Rotate, Flip), Area Conservation.',
        instruction: 'Drag any piece across the workspace, click to select it, and use Rotate +45° or Flip buttons!',
        supportsUndo: true,
        initState() {
          return {
            sel: 0,
            pieces: [
              { id: 'LgTri1', pts: [[-50, -50], [50, -50], [-50, 50]], x: 165, y: 150, rot: 0, flip: false, col: 'var(--ml-blue)' },
              { id: 'LgTri2', pts: [[-50, -50], [50, 50], [-50, 50]], x: 255, y: 245, rot: 0, flip: false, col: 'var(--ml-orange)' },
              { id: 'MedTri', pts: [[-35, -35], [35, -35], [-35, 35]], x: 400, y: 130, rot: 0, flip: false, col: 'var(--ml-purple)' },
              { id: 'SmTri1', pts: [[-25, -25], [25, -25], [-25, 25]], x: 485, y: 140, rot: 0, flip: false, col: 'var(--ml-green)' },
              { id: 'SmTri2', pts: [[-25, -25], [25, 25], [-25, 25]], x: 485, y: 230, rot: 0, flip: false, col: 'var(--ml-rose)' },
              { id: 'Square', pts: [[-25, -25], [25, -25], [25, 25], [-25, 25]], x: 390, y: 230, rot: 0, flip: false, col: 'var(--ml-cyan)' },
              { id: 'Para', pts: [[-35, -18], [15, -18], [35, 18], [-15, 18]], x: 410, y: 315, rot: 0, flip: false, col: 'var(--ml-purple)' }
            ]
          };
        },
        getReadout(st) {
          return [{ cls: 'blue', text: `Selected Piece: ${st.pieces[st.sel].id} (rot=${st.pieces[st.sel].rot}°)` }];
        },
        getObservation() {
          return 'All 7 Tangram pieces sum to the same constant area! Translating, rotating, or flipping the parallelogram creates arrows, boats, and geometric polygons.';
        },
        renderSVG(st) {
          return st.pieces.map((p, i) => {
            const tr = `translate(${p.x},${p.y}) rotate(${p.rot}) scale(${p.flip ? -1 : 1},1)`;
            const ptStr = p.pts.map(pt => pt.join(',')).join(' ');
            return `<polygon data-drag="tp_${i}" style="cursor:grab;" transform="${tr}" points="${ptStr}"
              fill="${p.col}" fill-opacity="0.45" stroke="${i === st.sel ? 'var(--ml-cyan)' : p.col}" stroke-width="${i === st.sel ? 3.2 : 1.8}" />`;
          }).join('');
        },
        onDrag(st, dragId, pos, core, H) {
          const m = /^tp_(\d+)$/.exec(dragId);
          if (m) {
            const i = Number(m[1]);
            st.sel = i;
            st.pieces[i].x = H.clamp(Math.round(pos.x), 55, 625);
            st.pieces[i].y = H.clamp(Math.round(pos.y), 55, 365);
          }
        },
        renderControls(st) {
          const p = st.pieces[st.sel];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Selected: ${p.id}</div>
              <div class="ml-btn-row">
                <button class="ml-btn" onclick="MathLabCore.act('rot',45)">↻ Rotate +45°</button>
                <button class="ml-btn" onclick="MathLabCore.act('rot',-45)">↺ Rotate −45°</button>
                <button class="ml-btn" onclick="MathLabCore.act('flip')">🪞 Flip</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:6px;">Select Piece</div>
              <div class="ml-btn-row">
                ${st.pieces.map((pc, i) => `<button class="ml-btn ${i === st.sel ? 'active' : ''}" onclick="MathLabCore.act('sel',${i})">${pc.id}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'sel') st.sel = Number(val);
          if (name === 'rot') st.pieces[st.sel].rot = (st.pieces[st.sel].rot + Number(val) + 360) % 360;
          if (name === 'flip') st.pieces[st.sel].flip = !st.pieces[st.sel].flip;
        }
      },

      {
        id: '7.14.4',
        num: '14.4',
        shortTitle: '2×1 Domino Tiling',
        title: '14.4 Tiling an m × n Grid with 2 × 1 Tiles & Parity Proof',
        explore: 'Cover an m × n rectangle using horizontal or vertical 2 × 1 domino tiles without overlaps or gaps. Test why odd × odd grids like 5 × 7 can NEVER be tiled!',
        keyTerms: 'Tiling Without Gaps/Overlaps, Odd Area Obstruction, 2×1 Domino.',
        instruction: 'Choose a grid size (4×6, 4×7, 5×7), click any cell to place a 2×1 tile, and inspect the overlap/gap detector.',
        supportsUndo: true,
        initState() {
          return { rows: 4, cols: 6, orient: 'H', tiles: [{ r: 0, c: 0, orient: 'H' }, { r: 0, c: 2, orient: 'H' }], showChess: false };
        },
        onClear(st) { st.tiles = []; },
        getReadout(st) {
          const res = analyzeDominoTiling(st.rows, st.cols, st.tiles);
          return [
            { cls: res.overlaps ? 'rose' : 'blue', text: `Cells: ${st.rows * st.cols} | Gaps: ${res.uncovered} | Overlaps: ${res.overlaps}` },
            { cls: res.complete ? 'green' : !res.theoreticallyPossible ? 'rose' : 'orange', text: res.complete ? '100% Valid Tiling!' : !res.theoreticallyPossible ? 'Odd×Odd: Impossible to Tile!' : 'Keep Tiling' }
          ];
        },
        getObservation(st) {
          const res = analyzeDominoTiling(st.rows, st.cols, st.tiles);
          if (!res.theoreticallyPossible) return `${st.rows} × ${st.cols} = ${st.rows * st.cols} (ODD unit squares!). Each 2 × 1 tile covers 2 squares, so an odd grid ALWAYS leaves at least 1 gap or overlap!`;
          if (res.overlaps > 0) return `Overlap detected! Two tiles share the same square cell. Click a tile cell again or Undo to fix.`;
          return res.complete ? 'Exact tiling complete with ZERO overlaps and ZERO gaps!' : 'Each placed 2×1 covers 2 squares cleanly. Both m or n even guarantees a full tiling!';
        },
        renderSVG(st) {
          const sz = 44;
          const x0 = 340 - (st.cols * sz) / 2, y0 = 210 - (st.rows * sz) / 2;
          let out = '';
          for (let r = 0; r < st.rows; r++) {
            for (let c = 0; c < st.cols; c++) {
              const chess = st.showChess && (r + c) % 2 === 1;
              out += `<rect x="${x0 + c * sz}" y="${y0 + r * sz}" width="${sz - 1}" height="${sz - 1}" rx="4"
                fill="${chess ? 'var(--ml-purple-soft)' : 'var(--ml-surface)'}" stroke="var(--ml-border)"
                style="cursor:pointer;" onclick="MathLabCore.act('place',[${r},${c}])" />`;
            }
          }
          const grid = Array.from({ length: st.rows }, () => Array(st.cols).fill(0));
          st.tiles.forEach((t, idx) => {
            const w = t.orient === 'H' ? sz * 2 - 4 : sz - 4;
            const h = t.orient === 'H' ? sz - 4 : sz * 2 - 4;
            const cells = t.orient === 'H' ? [[t.r, t.c], [t.r, t.c + 1]] : [[t.r, t.c], [t.r + 1, t.c]];
            let isOv = false;
            cells.forEach(([rr, cc]) => { if (grid[rr] && grid[rr][cc] != null) { grid[rr][cc]++; if (grid[rr][cc] > 1) isOv = true; } });
            out += `<rect x="${x0 + t.c * sz + 2}" y="${y0 + t.r * sz + 2}" width="${w}" height="${h}" rx="7"
              fill="${isOv ? 'var(--ml-rose)' : 'var(--ml-blue)'}" fill-opacity="0.55" stroke="${isOv ? 'var(--ml-rose)' : 'var(--ml-cyan)'}" stroke-width="2"
              style="cursor:pointer;" onclick="MathLabCore.act('rem',${idx})" />`;
          });
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Grid Size (m × n)</div>
              <button class="ml-btn ${st.rows === 4 && st.cols === 6 ? 'active' : ''}" onclick="MathLabCore.act('sz',[4,6])">4 × 6 (Even × Even)</button>
              <button class="ml-btn ${st.rows === 4 && st.cols === 7 ? 'active' : ''}" onclick="MathLabCore.act('sz',[4,7])">4 × 7 (Even × Odd)</button>
              <button class="ml-btn ${st.rows === 5 && st.cols === 7 ? 'active' : ''}" onclick="MathLabCore.act('sz',[5,7])">5 × 7 (Odd × Odd!)</button>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Tile Orientation</div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.orient === 'H' ? 'active' : ''}" onclick="MathLabCore.act('or','H')">Horizontal (2×1)</button>
                <button class="ml-btn ${st.orient === 'V' ? 'active' : ''}" onclick="MathLabCore.act('or','V')">Vertical (1×2)</button>
              </div>
              <label class="ml-toggle-line" style="margin-top:6px;"><span>Checkerboard Parity View</span><input type="checkbox" ${st.showChess ? 'checked' : ''} onchange="MathLabCore.act('ch',this.checked)"></label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'sz') { st.rows = val[0]; st.cols = val[1]; st.tiles = []; }
          else if (name === 'or') st.orient = val;
          else if (name === 'ch') st.showChess = !!val;
          else if (name === 'rem') st.tiles.splice(Number(val), 1);
          else if (name === 'place') {
            const [r, c] = val;
            if (st.orient === 'H' && c + 1 >= st.cols) return 'Tile extends past right edge — choose an earlier column or Vertical orientation.';
            if (st.orient === 'V' && r + 1 >= st.rows) return 'Tile extends past bottom edge — choose a higher row or Horizontal orientation.';
            st.tiles.push({ r, c, orient: st.orient });
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-14', Ch7_14);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_14;
})(typeof window !== 'undefined' ? window : globalThis);
