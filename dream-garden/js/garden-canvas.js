/**
 * DREAM GARDEN — garden-canvas.js
 * Lush 2D Interactive SVG Garden World Canvas
 * Handles Grass Turf Grid, Boundary Rulers, Animated Fencing, Drag-and-Drop / Tap Placement,
 * Collision Prevention, Contextual Cell Highlighting, Zoom & Ambient Garden Life
 */

const DreamGardenCanvas = {
  CELL_PX: 42,
  PAD_L: 52,
  PAD_T: 42,
  PAD_R: 32,
  PAD_B: 32,

  zoom: 1,
  draggingPlacedUid: null,
  dragOffsetX: 0,
  dragOffsetY: 0,
  hoverPreview: null, // { gx, gy, w, h, valid, itemId }

  getGardenBounds(garden) {
    const length = Math.max(2, Number(garden.length) || 8);
    const breadth = Math.max(2, Number(garden.breadth) || 6);
    const totalArea = DreamGeometry.rectangleArea(length, breadth);
    const occupiedArea = (garden.items || []).reduce((sum, it) => sum + DreamCatalog.getItemArea(it), 0);
    const remainingArea = DreamGeometry.round2(Math.max(0, totalArea - occupiedArea));
    const perimeter = DreamGeometry.rectanglePerimeter(length, breadth);
    return {
      length,
      breadth,
      totalArea,
      occupiedArea: DreamGeometry.round2(occupiedArea),
      remainingArea,
      perimeter
    };
  },

  canPlaceRect(garden, x, y, w, h, ignoreUid = null) {
    if (x < 0 || y < 0 || x + w > garden.length || y + h > garden.breadth) {
      return { ok: false, reason: `Cannot place outside the ${garden.length} m × ${garden.breadth} m garden boundary!` };
    }
    const candidate = { x, y, w, h };
    for (const item of garden.items || []) {
      if (item.uid === ignoreUid) continue;
      if (DreamGeometry.rectsOverlap(candidate, { x: item.x, y: item.y, w: item.w, h: item.h })) {
        return { ok: false, reason: 'Objects cannot overlap! Choose an empty grass area.' };
      }
    }
    return { ok: true };
  },

  findFirstAvailableSpot(garden, w, h) {
    for (let y = 0; y <= garden.breadth - h; y++) {
      for (let x = 0; x <= garden.length - w; x++) {
        if (this.canPlaceRect(garden, x, y, w, h).ok) {
          return { x, y };
        }
      }
    }
    return null;
  },

  render(container, options = {}) {
    const {
      garden,
      selectedUid = null,
      activeToolId = null,
      fencedEdges = [], // array of 'top','right','bottom','left' or 'ALL'
      highlightEdge = null, // 'top'|'right'|'bottom'|'left'|'ALL'|null
      highlightEmptyGrass = false,
      showTriangleGuides = false
    } = options;

    const theme = DreamCatalog.THEMES[DreamGardenApp.state.activeTheme] || DreamCatalog.THEMES.meadow;
    const cs = this.CELL_PX;
    const wPx = garden.length * cs;
    const hPx = garden.breadth * cs;
    const svgW = this.PAD_L + wPx + this.PAD_R;
    const svgH = this.PAD_T + hPx + this.PAD_B;

    // 1. Lush 2-tone Grass Turf Cells (NO plain brown math grid!)
    let grassCells = '';
    for (let r = 0; r < garden.breadth; r++) {
      for (let c = 0; c < garden.length; c++) {
        const cx = this.PAD_L + c * cs;
        const cy = this.PAD_T + r * cs;
        const fill = (r + c) % 2 === 0 ? theme.grassA : theme.grassB;
        grassCells += `
          <rect x="${cx}" y="${cy}" width="${cs}" height="${cs}" fill="${fill}" stroke="rgba(255,255,255,0.16)" stroke-width="1" />
        `;
        // Subtle clover tuft on select tiles for organic feel
        if ((r * 7 + c * 3) % 5 === 0) {
          grassCells += `<circle cx="${cx + cs * 0.3}" cy="${cy + cs * 0.72}" r="1.4" fill="rgba(255,255,255,0.22)" pointer-events="none"/>`;
        }
      }
    }

    // 2. Highlight occupied cells for selected item OR remaining open grass animation
    let highlightOverlay = '';
    const selItem = (garden.items || []).find(i => i.uid === selectedUid);
    if (selItem) {
      for (let r = 0; r < selItem.h; r++) {
        for (let c = 0; c < selItem.w; c++) {
          highlightOverlay += `
            <rect x="${this.PAD_L + (selItem.x + c) * cs + 2}" y="${this.PAD_T + (selItem.y + r) * cs + 2}"
              width="${cs - 4}" height="${cs - 4}" rx="4"
              fill="rgba(250, 204, 21, 0.24)" stroke="#fde047" stroke-width="1.5"
              class="dg-cell-highlight-anim" pointer-events="none" />
          `;
        }
      }
    } else if (highlightEmptyGrass) {
      // Shimmer unoccupied grass tiles when celebrating remaining lawn coverage
      for (let r = 0; r < garden.breadth; r++) {
        for (let c = 0; c < garden.length; c++) {
          const occupied = (garden.items || []).some(it => c >= it.x && c < it.x + it.w && r >= it.y && r < it.y + it.h);
          if (!occupied) {
            highlightOverlay += `
              <rect x="${this.PAD_L + c * cs + 2}" y="${this.PAD_T + r * cs + 2}"
                width="${cs - 4}" height="${cs - 4}" rx="4"
                fill="rgba(255,255,255,0.18)" stroke="#bbf7d0" stroke-width="1.2" pointer-events="none" />
            `;
          }
        }
      }
    }

    // 3. Placed Objects & Decorations SVG
    const objectsMarkup = (garden.items || []).map(item =>
      DreamCatalog.renderItemSVG(item, cs, item.uid === selectedUid, showTriangleGuides)
    ).join('');

    // Offset placed items group to garden origin (PAD_L, PAD_T)
    const positionedObjects = `<g transform="translate(${this.PAD_L}, ${this.PAD_T})">${objectsMarkup}</g>`;

    // 4. Drag / Hover Ghost Preview
    let previewMarkup = '';
    if (this.hoverPreview) {
      const p = this.hoverPreview;
      previewMarkup = `
        <rect x="${this.PAD_L + p.gx * cs + 2}" y="${this.PAD_T + p.gy * cs + 2}"
          width="${p.w * cs - 4}" height="${p.h * cs - 4}" rx="8"
          fill="${p.valid ? 'rgba(56, 189, 248, 0.35)' : 'rgba(244, 63, 94, 0.42)'}"
          stroke="${p.valid ? '#38bdf8' : '#f43f5e'}" stroke-width="2.5" stroke-dasharray="5,3" pointer-events="none" />
      `;
    }

    // 5. Garden Boundary & Animated Wooden Fence
    const isAllFenced = fencedEdges === 'ALL' || (Array.isArray(fencedEdges) && fencedEdges.length === 4);
    const hasEdge = (e) => isAllFenced || (Array.isArray(fencedEdges) && fencedEdges.includes(e));
    const isEdgeHL = (e) => highlightEdge === 'ALL' || highlightEdge === e;

    const drawBoundaryEdge = (edgeName, x1, y1, x2, y2, mx, my, labelTxt, rotate = false) => {
      const fenced = hasEdge(edgeName);
      const hl = isEdgeHL(edgeName);
      const col = fenced ? '#d97706' : (hl ? '#38bdf8' : 'rgba(255,255,255,0.45)');
      const sw = fenced ? 8 : (hl ? 5 : 2.5);
      return `
        <g class="${fenced ? 'dg-fence-built' : ''}" data-fence-edge="${edgeName}" style="cursor:pointer;">
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="20" />
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
            stroke="${col}" stroke-width="${sw}" stroke-linecap="round"
            ${fenced ? '' : 'stroke-dasharray="7,5"'} />
          ${fenced ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde68a" stroke-width="2" stroke-dasharray="3,12" stroke-linecap="round" />` : ''}
          <text x="${mx}" y="${my}" text-anchor="middle" fill="${hl ? '#38bdf8' : '#e2e8f0'}"
            font-size="12.5" font-weight="800" ${rotate ? `transform="rotate(-90 ${mx} ${my})"` : ''}>
            ${fenced ? '🪵 ' : ''}${labelTxt}
          </text>
        </g>
      `;
    };

    const posts = [
      [this.PAD_L, this.PAD_T],
      [this.PAD_L + wPx, this.PAD_T],
      [this.PAD_L, this.PAD_T + hPx],
      [this.PAD_L + wPx, this.PAD_T + hPx]
    ].map(([px, py]) => `<circle cx="${px}" cy="${py}" r="5.5" fill="#92400e" stroke="#fde68a" stroke-width="1.8" />`).join('');

    const zoomStyle = `width: ${Math.round(svgW * this.zoom)}px; max-width: ${this.zoom > 1 ? 'none' : '100%'};`;

    container.innerHTML = `
      <div class="dg-world-stage-wrap">
        <!-- Subtle Ambient Garden Butterflies & Leaves (CSS Only, Low Overhead) -->
        <div class="dg-ambient-layer" aria-hidden="true">
          <span class="dg-butterfly dg-b1">🦋</span>
          <span class="dg-butterfly dg-b2">🦋</span>
          <span class="dg-leaf dg-l1">🍃</span>
          <span class="dg-leaf dg-l2">🌿</span>
        </div>

        <div class="dg-world-scroll-area">
          <svg id="dgWorldSVG" class="dg-world-svg" style="${zoomStyle}"
            viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg"
            ondragover="DreamGardenCanvas.onSVGDragOver(event)"
            ondragleave="DreamGardenCanvas.onSVGDragLeave()"
            ondrop="DreamGardenCanvas.onSVGDrop(event)">
            <!-- Wooden Outer Garden Frame -->
            <rect x="${this.PAD_L - 8}" y="${this.PAD_T - 8}" width="${wPx + 16}" height="${hPx + 16}"
              rx="10" fill="${theme.soilBg}" stroke="rgba(255,255,255,0.18)" stroke-width="2" />

            <!-- Grass Turf Grid -->
            ${grassCells}

            <!-- Placed Garden Objects -->
            ${positionedObjects}

            <!-- Contextual Highlight Overlay -->
            ${highlightOverlay}

            <!-- Drag/Hover Ghost Preview -->
            ${previewMarkup}

            <!-- Measurement Rulers & Fence Boundary -->
            ${drawBoundaryEdge('top', this.PAD_L, this.PAD_T, this.PAD_L + wPx, this.PAD_T, this.PAD_L + wPx / 2, this.PAD_T - 16, `Length = ${garden.length} m`)}
            ${drawBoundaryEdge('bottom', this.PAD_L, this.PAD_T + hPx, this.PAD_L + wPx, this.PAD_T + hPx, this.PAD_L + wPx / 2, this.PAD_T + hPx + 22, `${garden.length} m`)}
            ${drawBoundaryEdge('left', this.PAD_L, this.PAD_T, this.PAD_L, this.PAD_T + hPx, this.PAD_L - 22, this.PAD_T + hPx / 2, `Breadth = ${garden.breadth} m`, true)}
            ${drawBoundaryEdge('right', this.PAD_L + wPx, this.PAD_T, this.PAD_L + wPx, this.PAD_T + hPx, this.PAD_L + wPx + 18, this.PAD_T + hPx / 2, `${garden.breadth} m`, true)}
            ${posts}
          </svg>
        </div>

        <div class="dg-canvas-bottom-bar">
          <span class="dg-canvas-tip">
            ${activeToolId
              ? `🎯 Tap any grass square to place <strong>${DreamCatalog.ITEMS[activeToolId].name}</strong> (${DreamCatalog.ITEMS[activeToolId].w}×${DreamCatalog.ITEMS[activeToolId].h})`
              : '👆 Drag items from inventory or tap a placed object to move, rotate, or inspect its Area!'}
          </span>
          <div class="dg-zoom-controls">
            <button class="dg-btn dg-btn-sm" onclick="DreamGardenCanvas.setZoom(-0.15)" title="Zoom Out">➖</button>
            <span style="font-size:12px; font-weight:700;">${Math.round(this.zoom * 100)}%</span>
            <button class="dg-btn dg-btn-sm" onclick="DreamGardenCanvas.setZoom(0.15)" title="Zoom In">➕</button>
            <button class="dg-btn dg-btn-sm" onclick="DreamGardenCanvas.resetZoom()" title="Reset Zoom">Fit</button>
          </div>
        </div>
      </div>
    `;

    this.attachPointerHandlers();
  },

  setZoom(delta) {
    this.zoom = Math.max(0.7, Math.min(1.6, DreamGeometry.round2(this.zoom + delta)));
    DreamGardenApp.refreshCanvasOnly();
  },

  resetZoom() {
    this.zoom = 1;
    DreamGardenApp.refreshCanvasOnly();
  },

  clientToGrid(svg, clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const svgX = ((clientX - rect.left) / rect.width) * vb.width;
    const svgY = ((clientY - rect.top) / rect.height) * vb.height;
    return {
      gx: Math.floor((svgX - this.PAD_L) / this.CELL_PX),
      gy: Math.floor((svgY - this.PAD_T) / this.CELL_PX)
    };
  },

  onSVGDragOver(e) {
    e.preventDefault();
    const itemId = DreamGardenApp.dragInventoryItemId;
    if (!itemId) return;
    const def = DreamCatalog.ITEMS[itemId];
    if (!def) return;
    const svg = document.getElementById('dgWorldSVG');
    if (!svg) return;
    const { gx, gy } = this.clientToGrid(svg, e.clientX, e.clientY);
    const garden = DreamGardenApp.getCurrentGarden();
    const w = DreamGardenApp.pendingRotation ? def.h : def.w;
    const h = DreamGardenApp.pendingRotation ? def.w : def.h;
    const check = this.canPlaceRect(garden, gx, gy, w, h);

    if (!this.hoverPreview || this.hoverPreview.gx !== gx || this.hoverPreview.gy !== gy) {
      this.hoverPreview = { gx, gy, w, h, valid: check.ok, itemId };
      DreamGardenApp.refreshCanvasOnly();
    }
  },

  onSVGDragLeave() {
    if (this.hoverPreview) {
      this.hoverPreview = null;
      DreamGardenApp.refreshCanvasOnly();
    }
  },

  onSVGDrop(e) {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('text/plain') || DreamGardenApp.dragInventoryItemId;
    DreamGardenApp.dragInventoryItemId = null;
    this.hoverPreview = null;
    if (!itemId) return;
    const svg = document.getElementById('dgWorldSVG');
    if (!svg) return;
    const { gx, gy } = this.clientToGrid(svg, e.clientX, e.clientY);
    DreamGardenApp.tryPlaceItemAt(itemId, gx, gy);
  },

  attachPointerHandlers() {
    const svg = document.getElementById('dgWorldSVG');
    if (!svg) return;

    svg.onpointerdown = (e) => {
      // Check if clicking boundary fence edge
      const fenceGroup = e.target.closest('[data-fence-edge]');
      if (fenceGroup && DreamGardenApp.onFenceEdgeClicked) {
        const edge = fenceGroup.getAttribute('data-fence-edge');
        if (DreamGardenApp.onFenceEdgeClicked(edge)) return;
      }

      // Check if clicking an existing placed object
      const objGroup = e.target.closest('.dg-placed-obj');
      const { gx, gy } = this.clientToGrid(svg, e.clientX, e.clientY);

      if (objGroup) {
        const uid = objGroup.getAttribute('data-uid');
        const garden = DreamGardenApp.getCurrentGarden();
        const found = (garden.items || []).find(it => it.uid === uid);
        if (found) {
          this.draggingPlacedUid = uid;
          this.dragOffsetX = Math.max(0, gx - found.x);
          this.dragOffsetY = Math.max(0, gy - found.y);
          DreamGardenApp.selectPlacedItem(uid);
          svg.setPointerCapture(e.pointerId);
          return;
        }
      }

      // Otherwise, if a placement tool is active, try placing at (gx, gy)!
      if (DreamGardenApp.selectedToolId) {
        DreamGardenApp.tryPlaceItemAt(DreamGardenApp.selectedToolId, gx, gy);
      } else {
        DreamGardenApp.selectPlacedItem(null);
      }
    };

    svg.onpointerup = (e) => {
      if (!this.draggingPlacedUid) return;
      const uid = this.draggingPlacedUid;
      this.draggingPlacedUid = null;
      const { gx, gy } = this.clientToGrid(svg, e.clientX, e.clientY);
      const nx = gx - this.dragOffsetX;
      const ny = gy - this.dragOffsetY;
      DreamGardenApp.tryMovePlacedItem(uid, nx, ny);
    };
  }
};

window.DreamGardenCanvas = DreamGardenCanvas;
