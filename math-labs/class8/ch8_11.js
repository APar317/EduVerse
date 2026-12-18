/**
 * Class 8 — Part II, Chapter 4 (8-11): Exploring Some Geometric Themes (NCERT Ganita Prakash)
 * 4 Interactive Geometry & Fractal Labs — Sierpinski Triangle, Koch Snowflake, Cube Net Tester & 3D Orthographic Views
 */
(function (global) {
  'use strict';

  function sierpinskiTriangles(x, y, size, depth, out) {
    if (depth === 0) {
      const h = (size * Math.sqrt(3)) / 2;
      out.push(`${x.toFixed(1)},${y.toFixed(1)} ${(x + size / 2).toFixed(1)},${(y + h).toFixed(1)} ${(x - size / 2).toFixed(1)},${(y + h).toFixed(1)}`);
      return;
    }
    const half = size / 2, hh = (half * Math.sqrt(3)) / 2;
    sierpinskiTriangles(x, y, half, depth - 1, out);
    sierpinskiTriangles(x - half / 2, y + hh, half, depth - 1, out);
    sierpinskiTriangles(x + half / 2, y + hh, half, depth - 1, out);
  }

  function kochPoints(depth) {
    const cx = 340, cy = 220, r = 135;
    let pts = [
      { x: cx + r * Math.cos(-Math.PI / 2), y: cy + r * Math.sin(-Math.PI / 2) },
      { x: cx + r * Math.cos(Math.PI / 6), y: cy + r * Math.sin(Math.PI / 6) },
      { x: cx + r * Math.cos((5 * Math.PI) / 6), y: cy + r * Math.sin((5 * Math.PI) / 6) }
    ];
    for (let d = 0; d < depth; d++) {
      const next = [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        const dx = b.x - a.x, dy = b.y - a.y;
        const p1 = { x: a.x + dx / 3, y: a.y + dy / 3 };
        const p3 = { x: a.x + (2 * dx) / 3, y: a.y + (2 * dy) / 3 };
        const px = p1.x + (dx / 3) * 0.5 - (dy / 3) * (-Math.sqrt(3) / 2);
        const py = p1.y + (dx / 3) * (-Math.sqrt(3) / 2) + (dy / 3) * 0.5;
        next.push(a, p1, { x: px, y: py }, p3);
      }
      pts = next;
    }
    return pts;
  }

  const CUBE_NETS = [
    { id: 'tnet', name: 'Cross Net (Valid)', valid: true, cells: [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]], reason: 'Each of the 6 squares folds onto a distinct face (Front, Top, Bottom, Back, Left, Right) with ZERO overlap!' },
    { id: 'stairs', name: 'Staircase Net (Valid)', valid: true, cells: [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]], reason: 'Alternate diagonal steps wrap cleanly around all 6 faces of a cube!' },
    { id: 'bad2x3', name: '2×3 Solid Rectangle (Invalid)', valid: false, cells: [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]], reason: 'Four squares in a 2×2 loop collide when folded perpendicular — cannot close a 3D cube!' },
    { id: 'bad5row', name: 'Five-in-a-Row + 1 (Invalid)', valid: false, cells: [[0,0],[1,0],[2,0],[3,0],[4,0],[2,1]], reason: 'Five squares around a belt overlap the 5th face back onto the 1st face!' }
  ];

  const Ch8_11 = {
    num: 11, displayNum: 4, grade: 8, part: 2,
    title: 'Exploring Some Geometric Themes',
    subtitle: 'Iterate Sierpinski Triangle & Koch Snowflake fractals, test 3D cube folding nets & inspect Top/Front/Side views',
    icon: '❄️',
    kochPoints,
    modules: [
      {
        id: '8.11.1', num: '4.1', shortTitle: 'Sierpinski Fractal',
        title: '4.1 Self-Similar Fractals: The Sierpinski Triangle (Step 0–4)',
        explore: 'At every step, remove the middle inverted triangle from each solid triangle — tripling the count of smaller congruent triangles (1 → 3 → 9 → 27 → 81)!',
        keyTerms: 'Fractal, Self-Similarity, Tripling Rule (3ⁿ Triangles).',
        instruction: 'Increase iteration Step (0 to 4) to watch self-similar sub-triangles multiply by 3 each generation.',
        initState() { return { step: 2 }; },
        getReadout(st) {
          return [{ cls: 'purple', text: `Step ${st.step} → ${Math.pow(3, st.step)} Upright Triangles` }];
        },
        getObservation(st) {
          return `Every triangle splits into 3 smaller copies, so Step ${st.step} has 3^${st.step} = ${Math.pow(3, st.step)} triangles while remaining shaded area drops as (3/4)^${st.step}!`;
        },
        renderSVG(st) {
          const tris = [];
          sierpinskiTriangles(340, 45, 360, st.step, tris);
          return tris.map(pts => `<polygon points="${pts}" fill="var(--ml-purple)" fill-opacity="0.72" stroke="var(--ml-canvas)" stroke-width="0.9" />`).join('');
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Fractal Step = ${st.step}<input type="range" min="0" max="4" value="${st.step}" oninput="MathLabCore.act('step',this.value)"></label></div>`;
        },
        action(st, name, val) { st.step = Number(val); }
      },

      {
        id: '8.11.2', num: '4.2', shortTitle: 'Koch Snowflake',
        title: '4.2 Koch Snowflake Fractal & Growing Perimeter (× 4/3)',
        explore: 'Replace the middle third of EVERY straight segment with a two-sided equilateral bump: segment length multiplies by 4/3 each step, growing perimeter endlessly inside finite area!',
        keyTerms: 'Koch Curve, Edge Count (3 × 4ⁿ), Perimeter Ratio (4/3)ⁿ.',
        instruction: 'Step from Depth 0 (Equilateral Triangle, 3 edges) up to Depth 3 (192 edges) and inspect edge count vs perimeter!',
        initState() { return { depth: 2 }; },
        getReadout(st) {
          const edges = 3 * Math.pow(4, st.depth);
          return [
            { cls: 'blue', text: `Step ${st.depth}: ${edges} Edges` },
            { cls: 'cyan', text: `Perimeter Scale = (4/3)^${st.depth} ≈ ${Math.pow(4 / 3, st.depth).toFixed(2)}×` }
          ];
        },
        getObservation(st) {
          return `Every segment turns into 4 segments each 1/3 as long! At Step ${st.depth}, boundary has 3 × 4^${st.depth} = ${3 * Math.pow(4, st.depth)} edges!`;
        },
        renderSVG(st) {
          const pts = kochPoints(st.depth);
          return `<polygon points="${pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" fill="var(--ml-blue-soft)" stroke="var(--ml-cyan)" stroke-width="2" />`;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><label style="font-size:0.75rem;">Iteration Step = ${st.depth}<input type="range" min="0" max="3" value="${st.depth}" oninput="MathLabCore.act('depth',this.value)"></label></div>`;
        },
        action(st, name, val) { st.depth = Number(val); }
      },

      {
        id: '8.11.3', num: '4.3', shortTitle: 'Cube Nets',
        title: '4.3 Testing 2D Nets of a 3D Cube (Valid vs Overlapping)',
        explore: 'Compare true 6-square cube nets (Cross & Staircase) against deceptive 6-square layouts like 2×3 or 5-in-a-row that fail when folded in 3D!',
        keyTerms: '2D Cube Net, Face Collision, Spatial Visualisation.',
        instruction: 'Select each 6-square arrangement to test whether its 6 faces fold cleanly into a closed cube without colliding.',
        initState() { return { idx: 0 }; },
        getReadout(st) {
          const n = CUBE_NETS[st.idx];
          return [{ cls: n.valid ? 'green' : 'rose', text: `${n.name} — ${n.valid ? 'Folds Cleanly ✓' : 'Overlaps in 3D ✗'}` }];
        },
        getObservation(st) { return CUBE_NETS[st.idx].reason; },
        renderSVG(st) {
          const n = CUBE_NETS[st.idx], sz = 58;
          const x0 = 195, y0 = 110;
          return n.cells.map(([c, r], i) => `
            <rect x="${x0 + c * sz}" y="${y0 + r * sz}" width="${sz - 3}" height="${sz - 3}" rx="6"
              fill="${n.valid ? 'var(--ml-green)' : 'var(--ml-rose)'}" fill-opacity="0.45"
              stroke="${n.valid ? 'var(--ml-green)' : 'var(--ml-rose)'}" stroke-width="2" />
            <text x="${x0 + c * sz + sz / 2}" y="${y0 + r * sz + sz / 2 + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">F${i + 1}</text>
          `).join('');
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group">${CUBE_NETS.map((n, i) => `<button class="ml-btn ${st.idx === i ? 'active' : ''}" onclick="MathLabCore.act('idx',${i})">${n.name}</button>`).join('')}</div>`;
        },
        action(st, name, val) { st.idx = Number(val); }
      },

      {
        id: '8.11.4', num: '4.4', shortTitle: 'Top / Front / Side Views',
        title: '4.4 Orthographic Projections of Stacked Cubes (Top, Front & Side)',
        explore: 'Inspect how a 3D stack of unit cubes looks flat from Top, Front, and Right-Side views—different 3D stacks can even share similar 2D projections!',
        keyTerms: 'Orthographic View (Top / Front / Side), Column Height.',
        instruction: 'Click any grid cell of the 2×2 stack base to add/cycle cube height (0–3 cubes) and watch Top, Front & Side views update live!',
        initState() { return { heights: [2, 1, 1, 0] }; }, // [TL, TR, BL, BR]
        getReadout(st) {
          const total = st.heights.reduce((a, b) => a + b, 0);
          return [{ cls: 'blue', text: `Total Unit Cubes = ${total}` }];
        },
        getObservation(st) {
          const [tl, tr, bl, br] = st.heights;
          return `Front heights = [${Math.max(tl, bl)}, ${Math.max(tr, br)}]; Right-Side heights = [${Math.max(tl, tr)}, ${Math.max(bl, br)}]; Top footprint shows occupied cells.`;
        },
        renderStage(st) {
          const [tl, tr, bl, br] = st.heights;
          const front = [Math.max(tl, bl), Math.max(tr, br)];
          const side = [Math.max(tl, tr), Math.max(bl, br)];
          return `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Edit 2×2 Cube Stack (Click Height)</strong>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;">
                  ${st.heights.map((h, i) => `<button class="ml-btn" onclick="MathLabCore.act('inc',${i})">${h} Cube${h === 1 ? '' : 's'}</button>`).join('')}
                </div>
              </div>
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Top / Front / Side Profiles</strong>
                <div><strong>Top Occupied:</strong> ${st.heights.filter(h => h > 0).length} / 4 squares</div>
                <div><strong>Front Silhouette Heights:</strong> [${front.join(', ')}]</div>
                <div><strong>Side Silhouette Heights:</strong> [${side.join(', ')}]</div>
              </div>
            </div>
          `;
        },
        renderControls() { return `<div class="ml-box ml-box-orange">Tap any cell in the 2×2 grid to cycle cube stack height (0→1→2→3).</div>`; },
        action(st, name, val) {
          if (name === 'inc') st.heights[Number(val)] = (st.heights[Number(val)] + 1) % 4;
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('8-11', Ch8_11);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch8_11;
})(typeof window !== 'undefined' ? window : globalThis);
