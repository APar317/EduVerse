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

  findSpot(garden, w, h) {
    for (let y = 0; y <= garden.breadth - h; y++) {
      for (let x = 0; x <= garden.length - w; x++) {
        if (this.canPlace(garden, x, y, w, h).ok) return { x, y };
      }
    }
    return null;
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
    if (selItem) {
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
      ${(garden.items || []).map(it => DreamCatalog.renderPlacedSVG(it, cs, it.uid === selectedUid, showTriGuides)).join('')}
    </g>`;

    // 4. Drag Ghost Preview
    let previewSvg = '';
    if (this.hoverPreview) {
      const p = this.hoverPreview;
      previewSvg = `
        <rect x="${this.PAD_L + p.gx * cs + 2}" y="${this.PAD_T + p.gy * cs + 2}"
          width="${p.w * cs - 4}" height="${p.h * cs - 4}" rx="8"
          fill="${p.valid ? 'rgba(255, 255, 255, 0.42)' : 'rgba(244, 63, 94, 0.45)'}"
          stroke="${p.valid ? '#ffffff' : '#e11d48'}" stroke-width="3" stroke-dasharray="5,3" pointer-events="none"/>
      `;
    }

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
      <div class="dg-lawn-svg-holder">
        <svg id="dgWorldSVG" class="dg-world-svg" width="${dispW}" height="${dispH}" viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg"
          style="width:${dispW}px; max-width:100%; height:auto;"
          ondragover="DreamGardenWorld.onDragOver(event)"
          ondragleave="DreamGardenWorld.onDragLeave()"
          ondrop="DreamGardenWorld.onDrop(event)">
          <!-- Soft Soil Cushion Frame -->
          <rect x="${this.PAD_L - 8}" y="${this.PAD_T - 8}" width="${wPx + 16}" height="${hPx + 16}"
            rx="14" fill="${theme.frame}" stroke="#451a03" stroke-width="3" />

          ${grassSvg}
          ${itemsGroup}
          ${overlaySvg}
          ${previewSvg}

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
    const sx = ((cx - r.left) / r.width) * vb.width;
    const sy = ((cy - r.top) / r.height) * vb.height;
    return { gx: Math.floor((sx - this.PAD_L) / this.CELL_PX), gy: Math.floor((sy - this.PAD_T) / this.CELL_PX) };
  },

  onDragOver(e) {
    e.preventDefault();
    const id = DreamWorld.dragToolId;
    if (!id) return;
    const def = DreamCatalog.ITEMS[id];
    const svg = document.getElementById('dgWorldSVG');
    if (!def || !svg) return;
    const { gx, gy } = this.toGrid(svg, e.clientX, e.clientY);
    const g = DreamWorld.getGarden();
    const w = (DreamWorld.pendingRotate && def.rotatable) ? def.h : def.w;
    const h = (DreamWorld.pendingRotate && def.rotatable) ? def.w : def.h;
    const ok = this.canPlace(g, gx, gy, w, h).ok;
    if (!this.hoverPreview || this.hoverPreview.gx !== gx || this.hoverPreview.gy !== gy) {
      this.hoverPreview = { gx, gy, w, h, valid: ok };
      DreamWorld.refreshLawn();
    }
  },

  onDragLeave() {
    if (this.hoverPreview) {
      this.hoverPreview = null;
      DreamWorld.refreshLawn();
    }
  },

  onDrop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || DreamWorld.dragToolId;
    DreamWorld.dragToolId = null;
    this.hoverPreview = null;
    if (!id) return;
    const svg = document.getElementById('dgWorldSVG');
    if (!svg) return;
    const { gx, gy } = this.toGrid(svg, e.clientX, e.clientY);
    DreamWorld.placeAt(id, gx, gy);
  },

  attachPointerHandlers() {
    const svg = document.getElementById('dgWorldSVG');
    if (!svg) return;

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
        DreamWorld.placeAt(DreamWorld.activeToolId, gx, gy);
      } else {
        DreamWorld.selectObject(null);
      }
    };

    svg.onpointerup = (e) => {
      if (!this.draggingUid) return;
      const uid = this.draggingUid;
      this.draggingUid = null;
      const { gx, gy } = this.toGrid(svg, e.clientX, e.clientY);
      DreamWorld.moveObject(uid, gx - this.dragOffsetX, gy - this.dragOffsetY);
    };
  }
};

window.DreamGardenWorld = DreamGardenWorld;
