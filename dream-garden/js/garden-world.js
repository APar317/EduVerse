/**
 * DREAM GARDEN WORLD — garden-world.js
 * Central Lush 2D SVG Garden Lawn + Drag-and-Drop / Tap Placement + Boundary Fence Animations
 */

const DreamGardenWorld = {
  CELL_PX: 46,
  PAD_L: 54,
  PAD_T: 42,
  PAD_R: 36,
  PAD_B: 38,

  zoom: 1,
  draggingUid: null,
  dragOffsetX: 0,
  dragOffsetY: 0,
  hoverPreview: null,

  getStats(garden) {
    const length = Math.max(3, Number(garden.length) || 8);
    const breadth = Math.max(3, Number(garden.breadth) || 6);
    const totalArea = DreamGeometry.rectangleArea(length, breadth);
    const occupiedArea = DreamGeometry.round2((garden.items || []).reduce((s, it) => s + DreamCatalog.areaOf(it), 0));
    const remainingArea = DreamGeometry.round2(Math.max(0, totalArea - occupiedArea));
    const perimeter = DreamGeometry.rectanglePerimeter(length, breadth);
    return { length, breadth, totalArea, occupiedArea, remainingArea, perimeter };
  },

  canPlace(garden, x, y, w, h, ignoreUid = null) {
    if (x < 0 || y < 0 || x + w > garden.length || y + h > garden.breadth) {
      return { ok: false, reason: `Keep items inside the ${garden.length} m × ${garden.breadth} m garden boundary!` };
    }
    const cand = { x, y, w, h };
    for (const it of garden.items || []) {
      if (it.uid === ignoreUid) continue;
      if (DreamGeometry.rectsOverlap(cand, { x: it.x, y: it.y, w: it.w, h: it.h })) {
        return { ok: false, reason: 'Oops! That space already has something planted on it.' };
      }
    }
    return { ok: true };
  },

  findSpot(garden, w, h, ignoreUid = null) {
    for (let y = 0; y <= garden.breadth - h; y++) {
      for (let x = 0; x <= garden.length - w; x++) {
        if (this.canPlace(garden, x, y, w, h, ignoreUid).ok) return { x, y };
      }
    }
    return null;
  },

  snapPlacement(garden, gx, gy, w, h, centerAround = true, ignoreUid = null) {
    const maxX = Math.max(0, garden.length - w);
    const maxY = Math.max(0, garden.breadth - h);
    const clampX = v => Math.max(0, Math.min(maxX, v));
    const clampY = v => Math.max(0, Math.min(maxY, v));
    const baseX = clampX(centerAround ? gx - Math.floor(w / 2) : gx);
    const baseY = clampY(centerAround ? gy - Math.floor(h / 2) : gy);

    if (this.canPlace(garden, baseX, baseY, w, h, ignoreUid).ok) {
      return { gx: baseX, gy: baseY };
    }
    const rawX = clampX(gx), rawY = clampY(gy);
    if (this.canPlace(garden, rawX, rawY, w, h, ignoreUid).ok) {
      return { gx: rawX, gy: rawY };
    }
    // Check adjacent 1-tile ring so drops overlapping a corner still snap gracefully
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const tx = clampX(baseX + dx), ty = clampY(baseY + dy);
      if (this.canPlace(garden, tx, ty, w, h, ignoreUid).ok) {
        return { gx: tx, gy: ty };
      }
    }
    return { gx: baseX, gy: baseY };
  },

  renderSceneryHTML() {
    // Peripheral meadow trees, bushes & wildflowers giving total immersion across 100vw x 100vh!
    return `
      <div class="dg-scenery-backdrop" aria-hidden="true">
        <span class="dg-scenery-item dg-sway" style="top:14%; left:2%; font-size:48px;">🌳</span>
        <span class="dg-scenery-item dg-sway" style="top:54%; left:1.5%; font-size:38px;">🌲</span>
        <span class="dg-scenery-item dg-sway" style="bottom:16%; left:4%; font-size:42px;">🌳</span>
        <span class="dg-scenery-item dg-sway" style="top:16%; right:2%; font-size:46px;">🌳</span>
        <span class="dg-scenery-item dg-sway" style="top:58%; right:2.5%; font-size:40px;">🌴</span>
        <span class="dg-scenery-item dg-sway" style="bottom:18%; right:3.5%; font-size:44px;">🌳</span>
        <span class="dg-scenery-item" style="top:34%; left:3%; font-size:26px;">🌷🌼</span>
        <span class="dg-scenery-item" style="top:38%; right:3%; font-size:26px;">🌻🌸</span>
        <span class="dg-scenery-item" style="bottom:28%; left:8%; font-size:24px;">🌾🌿</span>
        <span class="dg-scenery-item" style="bottom:26%; right:8%; font-size:24px;">🌿🌺</span>
      </div>
      <div class="dg-ambient" aria-hidden="true">
        <span class="dg-critter dg-bird1">🐦</span>
        <span class="dg-critter dg-bird2">🕊️</span>
        <span class="dg-critter dg-bf1">🦋</span>
        <span class="dg-critter dg-bf2">🦋</span>
        <span class="dg-critter dg-bf3">🦋</span>
      </div>
    `;
  },

  renderLawnSVG(container, opts) {
    const {
      garden,
      selectedUid = null,
      fencedEdges = [],
      highlightEdge = null,
      highlightEmptyGrass = false,
      showTriGuides = false,
      triExtra = {},
      celebrationBlooms = false
    } = opts;

    const theme = DreamCatalog.THEMES[DreamWorld.state.activeTheme] || DreamCatalog.THEMES.meadow;
    const cs = this.CELL_PX;
    const wPx = garden.length * cs;
    const hPx = garden.breadth * cs;
    const svgW = this.PAD_L + wPx + this.PAD_R;
    const svgH = this.PAD_T + hPx + this.PAD_B;

    // 1. Lush mowed grass turf checkerboard
    let grassSvg = '';
    for (let r = 0; r < garden.breadth; r++) {
      for (let c = 0; c < garden.length; c++) {
        const x = this.PAD_L + c * cs;
        const y = this.PAD_T + r * cs;
        const fill = (r + c) % 2 === 0 ? theme.turfA : theme.turfB;
        grassSvg += `<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="${fill}" stroke="rgba(255,255,255,0.28)" stroke-width="1" />`;
        if ((r * 5 + c * 7) % 6 === 0) {
          grassSvg += `<circle cx="${x + cs * 0.25}" cy="${y + cs * 0.72}" r="1.6" fill="rgba(255,255,255,0.3)" pointer-events="none"/>`;
        }
      }
    }

    // 2. Highlighted squares (Contextual Object Area OR Remaining Open Lawn OR Celebration Blooms)
    let overlaySvg = '';
    const selItem = (garden.items || []).find(i => i.uid === selectedUid);
    if (selItem && DreamCatalog.ITEMS[selItem.id]?.shape !== 'triangle') {
      for (let r = 0; r < selItem.h; r++) {
        for (let c = 0; c < selItem.w; c++) {
          overlaySvg += `
            <rect x="${this.PAD_L + (selItem.x + c) * cs + 2}" y="${this.PAD_T + (selItem.y + r) * cs + 2}"
              width="${cs - 4}" height="${cs - 4}" rx="5"
              fill="rgba(254, 240, 138, 0.36)" stroke="#fef08a" stroke-width="2" class="dg-cell-glow" pointer-events="none"/>
          `;
        }
      }
    } else if (highlightEmptyGrass || celebrationBlooms) {
      for (let r = 0; r < garden.breadth; r++) {
        for (let c = 0; c < garden.length; c++) {
          const used = (garden.items || []).some(it => c >= it.x && c < it.x + it.w && r >= it.y && r < it.y + it.h);
          if (!used && ((r + c) % 3 === 0 || highlightEmptyGrass)) {
            const x = this.PAD_L + c * cs, y = this.PAD_T + r * cs;
            if (highlightEmptyGrass) {
              overlaySvg += `<rect x="${x + 2}" y="${y + 2}" width="${cs - 4}" height="${cs - 4}" rx="5" fill="rgba(255,255,255,0.22)" stroke="#fef9c3" stroke-width="1.5" class="dg-cell-glow" pointer-events="none"/>`;
            }
            if (celebrationBlooms && (r + c) % 3 === 0) {
              overlaySvg += `<text class="dg-bloom" x="${x + cs * 0.5}" y="${y + cs * 0.65}" text-anchor="middle" font-size="18" pointer-events="none">🌼</text>`;
            }
          }
        }
      }
    }

    // 3. Placed Objects
    const itemsGroup = `<g transform="translate(${this.PAD_L}, ${this.PAD_T})">
      ${(garden.items || []).map(it => DreamCatalog.renderPlacedSVG(it, cs, it.uid === selectedUid, showTriGuides, triExtra)).join('')}
    </g>`;

    // 4. Persistent Drag / Hover Ghost Group (updated in-place without rebuilding SVG!)
    const ghostSvg = `
      <g id="dgHoverGhostGroup" visibility="hidden" pointer-events="none">
        <rect id="dgHoverGhost" x="0" y="0" width="${cs}" height="${cs}" rx="8"
          fill="rgba(255, 255, 255, 0.42)" stroke="#ffffff" stroke-width="3" stroke-dasharray="6,3" />
        <text id="dgHoverGhostText" x="0" y="0" text-anchor="middle" dominant-baseline="central"
          fill="#ffffff" font-size="13" font-weight="900"
          style="paint-order:stroke; stroke:#14532d; stroke-width:3.5px;"></text>
      </g>
    `;

    // 5. Garden Boundary & Wooden Fence
    const allFenced = fencedEdges === 'ALL' || (Array.isArray(fencedEdges) && fencedEdges.length === 4);
    const hasE = e => allFenced || (Array.isArray(fencedEdges) && fencedEdges.includes(e));
    const isHL = e => highlightEdge === 'ALL' || highlightEdge === e;

    const edgeSvg = (edgeName, x1, y1, x2, y2, lx, ly, label, rot = false) => {
      const built = hasE(edgeName);
      const hl = isHL(edgeName);
      const col = built ? '#92400e' : (hl ? '#fef08a' : 'rgba(255, 255, 255, 0.72)');
      const sw = built ? 9 : (hl ? 5 : 2.5);
      return `
        <g data-fence-edge="${edgeName}" style="cursor:pointer;">
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="22" />
          <line class="${built ? 'dg-fence-anim' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
            stroke="${col}" stroke-width="${sw}" stroke-linecap="round" ${built ? '' : 'stroke-dasharray="7,5"'} />
          ${built ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde68a" stroke-width="2" stroke-dasharray="4,12" stroke-linecap="round" />` : ''}
          <text x="${lx}" y="${ly}" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900"
            style="paint-order:stroke; stroke:#14532d; stroke-width:4px;"
            ${rot ? `transform="rotate(-90 ${lx} ${ly})"` : ''}>${built ? '🪵 ' : ''}${label}</text>
        </g>
      `;
    };

    const posts = [
      [this.PAD_L, this.PAD_T], [this.PAD_L + wPx, this.PAD_T],
      [this.PAD_L, this.PAD_T + hPx], [this.PAD_L + wPx, this.PAD_T + hPx]
    ].map(([px, py]) => `<circle cx="${px}" cy="${py}" r="6" fill="#7c4a21" stroke="#fef3c7" stroke-width="2" />`).join('');

    const dispW = Math.round(svgW * this.zoom);
    const dispH = Math.round(svgH * this.zoom);

    container.innerHTML = `
      <div class="dg-lawn-svg-holder"
        ondragenter="DreamGardenWorld.onDragOver(event)"
        ondragover="DreamGardenWorld.onDragOver(event)"
        ondragleave="DreamGardenWorld.onDragLeave(event)"
        ondrop="DreamGardenWorld.onDrop(event)">
        <svg id="dgWorldSVG" class="dg-world-svg" width="${dispW}" height="${dispH}" viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg"
          style="${this.zoom === 1 ? `aspect-ratio:${svgW}/${svgH};` : `width:${dispW}px; max-height:none;`}">
          <!-- Soft Soil Cushion Frame -->
          <rect x="${this.PAD_L - 8}" y="${this.PAD_T - 8}" width="${wPx + 16}" height="${hPx + 16}"
            rx="14" fill="${theme.frame}" stroke="#451a03" stroke-width="3" />

          ${grassSvg}
          ${itemsGroup}
          ${overlaySvg}
          ${ghostSvg}

          ${edgeSvg('top', this.PAD_L, this.PAD_T, this.PAD_L + wPx, this.PAD_T, this.PAD_L + wPx / 2, this.PAD_T - 15, `Length = ${garden.length} m`)}
          ${edgeSvg('bottom', this.PAD_L, this.PAD_T + hPx, this.PAD_L + wPx, this.PAD_T + hPx, this.PAD_L + wPx / 2, this.PAD_T + hPx + 22, `${garden.length} m`)}
          ${edgeSvg('left', this.PAD_L, this.PAD_T, this.PAD_L, this.PAD_T + hPx, this.PAD_L - 20, this.PAD_T + hPx / 2, `Breadth = ${garden.breadth} m`, true)}
          ${edgeSvg('right', this.PAD_L + wPx, this.PAD_T, this.PAD_L + wPx, this.PAD_T + hPx, this.PAD_L + wPx + 17, this.PAD_T + hPx / 2, `${garden.breadth} m`, true)}
          ${posts}
        </svg>
      </div>
    `;

    this.attachPointerHandlers();
  },

  setZoom(d) {
    this.zoom = Math.max(0.75, Math.min(1.45, DreamGeometry.round2(this.zoom + d)));
    DreamWorld.refreshLawn();
  },
  resetZoom() {
    this.zoom = 1;
    DreamWorld.refreshLawn();
  },

  toGrid(svg, cx, cy) {
    const r = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const sx = ((cx - r.left) / (r.width || 1)) * vb.width;
    const sy = ((cy - r.top) / (r.height || 1)) * vb.height;
    return { gx: Math.floor((sx - this.PAD_L) / this.CELL_PX), gy: Math.floor((sy - this.PAD_T) / this.CELL_PX) };
  },

  getToolSize(id) {
    const def = DreamCatalog.ITEMS[id];
    if (!def) return null;
    const w = (DreamWorld.pendingRotate && def.rotatable) ? def.h : def.w;
    const h = (DreamWorld.pendingRotate && def.rotatable) ? def.w : def.h;
    const area = def.shape === 'triangle' ? DreamGeometry.triangleArea(w, h) : DreamGeometry.rectangleArea(w, h);
    return { def, w, h, area };
  },

  setGhost(gx, gy, w, h, valid, label = '') {
    const grp = document.getElementById('dgHoverGhostGroup');
    const rect = document.getElementById('dgHoverGhost');
    const txt = document.getElementById('dgHoverGhostText');
    if (!grp || !rect) return;
    const cs = this.CELL_PX;
    const x = this.PAD_L + gx * cs + 2;
    const y = this.PAD_T + gy * cs + 2;
    const rw = Math.max(8, w * cs - 4);
    const rh = Math.max(8, h * cs - 4);
    rect.setAttribute('x', x);
    rect.setAttribute('y', y);
    rect.setAttribute('width', rw);
    rect.setAttribute('height', rh);
    rect.setAttribute('fill', valid ? 'rgba(255, 255, 255, 0.42)' : 'rgba(244, 63, 94, 0.48)');
    rect.setAttribute('stroke', valid ? '#ffffff' : '#e11d48');
    if (txt) {
      txt.setAttribute('x', x + rw / 2);
      txt.setAttribute('y', y + rh / 2);
      txt.textContent = label || `${w}×${h}`;
    }
    grp.setAttribute('visibility', 'visible');
  },

  clearGhost() {
    this.hoverPreview = null;
    const grp = document.getElementById('dgHoverGhostGroup');
    if (grp) grp.setAttribute('visibility', 'hidden');
  },

  previewToolAtClient(id, cx, cy, ignoreUid = null, centerAround = true) {
    const svg = document.getElementById('dgWorldSVG');
    const sz = this.getToolSize(id);
    if (!svg || !sz) return null;
    const g = DreamWorld.getGarden();
    const raw = this.toGrid(svg, cx, cy);
    const snapped = this.snapPlacement(g, raw.gx, raw.gy, sz.w, sz.h, centerAround, ignoreUid);
    const spaceOk = this.canPlace(g, snapped.gx, snapped.gy, sz.w, sz.h, ignoreUid).ok;
    const mCheck = (DreamWorld.mode === 'mission' && !ignoreUid)
      ? DreamMissions.validatePlacement(id, sz.w, sz.h)
      : { ok: true };
    const ok = spaceOk && mCheck.ok;
    const sizeTxt = sz.def.shape === 'triangle' ? `Base ${sz.w}m × H ${sz.h}m` : `${sz.w}×${sz.h} (${sz.area} m²)`;
    const label = !mCheck.ok ? 'Rule limit!' : !spaceOk ? 'No room' : `${sz.def.icon} ${sizeTxt}`;
    this.hoverPreview = { gx: snapped.gx, gy: snapped.gy, w: sz.w, h: sz.h, valid: ok };
    this.setGhost(snapped.gx, snapped.gy, sz.w, sz.h, ok, label);
    return snapped;
  },

  onDragOver(e) {
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    const id = DreamWorld.dragToolId || DreamWorld.activeToolId;
    if (!id) return;
    this.previewToolAtClient(id, e.clientX, e.clientY, null, true);
  },

  onDragLeave(e) {
    const holder = e && e.currentTarget;
    if (holder && e.relatedTarget && holder.contains(e.relatedTarget)) return;
    this.clearGhost();
  },

  onDrop(e) {
    e.preventDefault();
    const dtId = e.dataTransfer ? e.dataTransfer.getData('text/plain') : '';
    const id = dtId || DreamWorld.dragToolId || DreamWorld.activeToolId;
    DreamWorld.dragToolId = null;
    this.clearGhost();
    if (!id) return;
    const svg = document.getElementById('dgWorldSVG');
    if (!svg) return;
    const raw = this.toGrid(svg, e.clientX, e.clientY);
    DreamWorld.placeAt(id, raw.gx, raw.gy, true);
  },

  attachPointerHandlers() {
    const svg = document.getElementById('dgWorldSVG');
    if (!svg) return;

    svg.onpointermove = (e) => {
      if (this.draggingUid) {
        const g = DreamWorld.getGarden();
        const found = (g.items || []).find(i => i.uid === this.draggingUid);
        if (!found) return;
        const { gx, gy } = this.toGrid(svg, e.clientX, e.clientY);
        const nx = gx - this.dragOffsetX;
        const ny = gy - this.dragOffsetY;
        const snapped = this.snapPlacement(g, nx, ny, found.w, found.h, false, this.draggingUid);
        const ok = this.canPlace(g, snapped.gx, snapped.gy, found.w, found.h, this.draggingUid).ok;
        this.setGhost(snapped.gx, snapped.gy, found.w, found.h, ok, 'Move here');
        return;
      }
      if (DreamWorld.activeToolId && !DreamWorld.dragToolId) {
        this.previewToolAtClient(DreamWorld.activeToolId, e.clientX, e.clientY, null, true);
      }
    };

    svg.onpointerleave = () => {
      if (!this.draggingUid && !DreamWorld.dragToolId) this.clearGhost();
    };

    svg.onpointerdown = (e) => {
      const fEdge = e.target.closest('[data-fence-edge]');
      if (fEdge && DreamWorld.onFenceClicked(fEdge.getAttribute('data-fence-edge'))) return;

      const obj = e.target.closest('.dg-placed-obj');
      const { gx, gy } = this.toGrid(svg, e.clientX, e.clientY);
      if (obj) {
        const uid = obj.getAttribute('data-uid');
        const g = DreamWorld.getGarden();
        const found = (g.items || []).find(i => i.uid === uid);
        if (found) {
          this.draggingUid = uid;
          this.dragOffsetX = Math.max(0, gx - found.x);
          this.dragOffsetY = Math.max(0, gy - found.y);
          DreamWorld.selectObject(uid);
          svg.setPointerCapture(e.pointerId);
          return;
        }
      }

      if (DreamWorld.activeToolId) {
        this.clearGhost();
        DreamWorld.placeAt(DreamWorld.activeToolId, gx, gy, true);
      } else {
        DreamWorld.selectObject(null);
      }
    };

    svg.onpointerup = (e) => {
      if (!this.draggingUid) return;
      const uid = this.draggingUid;
      this.draggingUid = null;
      this.clearGhost();
      const { gx, gy } = this.toGrid(svg, e.clientX, e.clientY);
      const g = DreamWorld.getGarden();
      const found = (g.items || []).find(i => i.uid === uid);
      if (!found) return;
      const snapped = this.snapPlacement(g, gx - this.dragOffsetX, gy - this.dragOffsetY, found.w, found.h, false, uid);
      DreamWorld.moveObject(uid, snapped.gx, snapped.gy);
    };
  }
};

window.DreamGardenWorld = DreamGardenWorld;
