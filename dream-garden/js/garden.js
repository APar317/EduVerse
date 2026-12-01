/**
 * DREAM GARDEN PROJECT — garden.js
 * Interactive 2D Free-Design Dream Garden Architect Studio
 * Supports Rectangle, Square, Triangle garden beds + Drag & Drop Decorations
 * Prevents invalid geometry & shape overlaps, calculates individual & combined Area/Perimeter
 */

const DreamGardenDesigner = {
  GRID_COLS: 16,
  GRID_ROWS: 12,
  CELL_PX: 36,

  selectedShapeId: null,
  selectedDecoId: null,
  draggingItem: null, // { kind: 'shape' | 'deco', id, startGridX, startGridY, origX, origY }
  warningMsg: '',

  DECORATIONS: [
    { kind: 'tree', icon: '🌳', label: 'Oak Tree' },
    { kind: 'flower', icon: '🌸', label: 'Blossom' },
    { kind: 'sunflower', icon: '🌻', label: 'Sunflower' },
    { kind: 'grass', icon: '🌿', label: 'Fern Tuft' },
    { kind: 'pathway', icon: '🪨', label: 'Stone Path' },
    { kind: 'fountain', icon: '⛲', label: 'Fountain' }
  ],

  render(container) {
    const design = DreamGardenApp.state.gardenDesign;
    if (!this.selectedShapeId && design.shapes.length > 0) {
      this.selectedShapeId = design.shapes[0].id;
    }

    const selShape = design.shapes.find(s => s.id === this.selectedShapeId) || null;
    const overview = this.computeOverview(design);

    container.innerHTML = `
      <div class="dg-game-topbar">
        <div class="dg-game-topbar-left">
          <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.showDashboard()">&larr; Dashboard</button>
          <span class="dg-diff-badge" style="background:var(--dg-green-soft); color:var(--dg-green);">FREE DESIGN • GARDEN ARCHITECT</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="dg-btn dg-btn-sm dg-btn-cyan" onclick="DreamGardenApp.openChallenges('F')">🏆 Check Challenge F</button>
          <button class="dg-btn dg-btn-sm" onclick="DreamGardenDesigner.resetGarden()">↺ Clear Land</button>
        </div>
      </div>

      ${this.warningMsg ? `<div class="dg-feedback-banner error" style="margin-bottom:12px;">⚠️ ${this.warningMsg}</div>` : ''}

      <div class="dg-designer-layout">
        <!-- PROMINENT GARDEN CANVAS + SHAPE & DECORATION PALETTE -->
        <div class="dg-designer-main-col">
          <div class="dg-designer-canvas-wrap">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
              <strong style="font-size:14.5px;">🌍 16 m × 12 m Dream Land Plot (192 m² Total Land)</strong>
              <span style="font-size:12px; color:var(--dg-text-muted);">Drag shapes or decorations to move • Snap-to-1m Grid</span>
            </div>
            ${this.buildCanvasSVG(design)}
          </div>

          <div class="dg-designer-sidebar">
            <h4 class="dg-panel-heading" style="margin:0;">1. Add Garden Shapes</h4>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamGardenDesigner.addShape('rectangle')">+ Rectangle (4×3)</button>
              <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenDesigner.addShape('square')">+ Square (3×3)</button>
              <button class="dg-btn dg-btn-amber dg-btn-sm" onclick="DreamGardenDesigner.addShape('triangle')">+ Triangle (4×3)</button>
            </div>

            <h4 class="dg-panel-heading" style="margin:6px 0 0 0;">2. Decorations (Drag onto Canvas or Tap to Place)</h4>
            <div class="dg-deco-grid">
              ${this.DECORATIONS.map(d => `
                <div class="dg-deco-item" draggable="true"
                  ondragstart="DreamGardenDesigner.onPaletteDragStart(event, '${d.kind}', '${d.icon}')"
                  onclick="DreamGardenDesigner.placeDecorationAtFreeSpot('${d.kind}', '${d.icon}')">
                  <span class="dg-deco-emoji">${d.icon}</span>
                  <span>${d.label}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- RIGHT LIVE CALCULATIONS & OVERVIEW PANEL -->
        <div class="dg-designer-sidebar">
          <h4 class="dg-panel-heading" style="margin:0;">Selected Shape Calculator</h4>
          ${selShape ? this.buildShapeInspector(selShape) : `<p style="font-size:13px; color:var(--dg-text-muted);">Select or add a shape on the garden to inspect its Area & Perimeter.</p>`}

          <hr style="border:none; border-top:1px solid var(--dg-border); width:100%; margin:4px 0;">

          <h4 class="dg-panel-heading" style="margin:0;">Combined Garden Overview</h4>
          <div class="dg-overview-stat-grid">
            <div class="dg-mini-stat">
              <span>TOTAL AREA</span>
              <strong>${DreamGeometry.formatArea(overview.totalArea)}</strong>
            </div>
            <div class="dg-mini-stat">
              <span>TOTAL FENCING</span>
              <strong style="color:var(--dg-amber);">${DreamGeometry.formatPerimeter(overview.totalPerimeter)}</strong>
            </div>
            <div class="dg-mini-stat">
              <span>LAND USED</span>
              <strong style="color:var(--dg-cyan);">${overview.landPercent}%</strong>
            </div>
            <div class="dg-mini-stat">
              <span>DECORATIONS</span>
              <strong style="color:#ec4899;">${design.decorations.length}</strong>
            </div>
          </div>
          <div style="font-size:12px; color:var(--dg-text-muted); line-height:1.4;">
            Shapes: <strong>${overview.counts.rectangle}</strong> Rect, <strong>${overview.counts.square}</strong> Square, <strong>${overview.counts.triangle}</strong> Triangle.
          </div>
        </div>
      </div>
    `;

    this.attachSVGPointerEvents();
  },

  getShapeMetrics(s) {
    if (s.type === 'rectangle') {
      return {
        area: DreamGeometry.rectangleArea(s.l, s.b),
        perimeter: DreamGeometry.rectanglePerimeter(s.l, s.b),
        w: s.l,
        h: s.b,
        areaFormula: `${s.l} × ${s.b} = ${DreamGeometry.formatArea(DreamGeometry.rectangleArea(s.l, s.b))}`,
        periFormula: `2 × (${s.l} + ${s.b}) = ${DreamGeometry.formatPerimeter(DreamGeometry.rectanglePerimeter(s.l, s.b))}`
      };
    }
    if (s.type === 'square') {
      return {
        area: DreamGeometry.squareArea(s.side),
        perimeter: DreamGeometry.squarePerimeter(s.side),
        w: s.side,
        h: s.side,
        areaFormula: `${s.side} × ${s.side} = ${DreamGeometry.formatArea(DreamGeometry.squareArea(s.side))}`,
        periFormula: `4 × ${s.side} = ${DreamGeometry.formatPerimeter(DreamGeometry.squarePerimeter(s.side))}`
      };
    }
    // Triangle (isosceles with base s.base, height s.height -> equal slant sides calculated by Pythagoras!)
    const halfB = s.base / 2;
    const slant = DreamGeometry.round2(Math.sqrt(halfB * halfB + s.height * s.height));
    const peri = DreamGeometry.round2(s.base + slant + slant);
    const area = DreamGeometry.triangleArea(s.base, s.height);
    return {
      area,
      perimeter: peri,
      w: s.base,
      h: s.height,
      slant,
      areaFormula: `½ × ${s.base} × ${s.height} = ${DreamGeometry.formatArea(area)}`,
      periFormula: `${s.base} + ${slant} + ${slant} = ${DreamGeometry.formatPerimeter(peri)}`
    };
  },

  computeOverview(design) {
    let totalArea = 0;
    let totalPerimeter = 0;
    const counts = { rectangle: 0, square: 0, triangle: 0 };
    design.shapes.forEach(s => {
      const m = this.getShapeMetrics(s);
      totalArea += m.area;
      totalPerimeter += m.perimeter;
      counts[s.type] = (counts[s.type] || 0) + 1;
    });
    const landPercent = Math.min(100, Math.round((totalArea / (this.GRID_COLS * this.GRID_ROWS)) * 100));
    return { totalArea: DreamGeometry.round2(totalArea), totalPerimeter: DreamGeometry.round2(totalPerimeter), counts, landPercent };
  },

  buildShapeInspector(s) {
    const m = this.getShapeMetrics(s);
    let inputsHtml = '';
    if (s.type === 'rectangle') {
      inputsHtml = `
        <div class="dg-dim-controls-grid">
          <div class="dg-input-field"><label>Length (m)</label><input type="number" id="dgDesL" class="dg-num-input" min="1" max="12" value="${s.l}" onchange="DreamGardenDesigner.resizeSelected()"></div>
          <div class="dg-input-field"><label>Breadth (m)</label><input type="number" id="dgDesB" class="dg-num-input" min="1" max="10" value="${s.b}" onchange="DreamGardenDesigner.resizeSelected()"></div>
        </div>
      `;
    } else if (s.type === 'square') {
      inputsHtml = `
        <div class="dg-input-field"><label>Side (m)</label><input type="number" id="dgDesS" class="dg-num-input" min="1" max="10" value="${s.side}" onchange="DreamGardenDesigner.resizeSelected()"></div>
      `;
    } else {
      inputsHtml = `
        <div class="dg-dim-controls-grid">
          <div class="dg-input-field"><label>Base (m)</label><input type="number" id="dgDesTB" class="dg-num-input" min="2" max="12" value="${s.base}" onchange="DreamGardenDesigner.resizeSelected()"></div>
          <div class="dg-input-field"><label>Height (m)</label><input type="number" id="dgDesTH" class="dg-num-input" min="2" max="10" value="${s.height}" onchange="DreamGardenDesigner.resizeSelected()"></div>
        </div>
      `;
    }

    return `
      <div class="dg-panel-section" style="margin-bottom:0;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong style="text-transform:capitalize; color:var(--dg-amber);">${s.type} Section</strong>
          <button class="dg-btn dg-btn-sm" style="color:#f43f5e; border-color:rgba(244,63,94,0.4);" onclick="DreamGardenDesigner.deleteSelectedShape()">🗑 Remove</button>
        </div>
        ${inputsHtml}
        <div class="dg-math-steps" style="margin-top:10px;">
          <div class="dg-math-step" style="border-left-color:#10b981;">
            <strong>Surface Area (Inside):</strong><br>${m.areaFormula}
          </div>
          <div class="dg-math-step" style="border-left-color:#f59e0b;">
            <strong>Boundary Perimeter (Edge):</strong><br>${m.periFormula}
          </div>
        </div>
      </div>
    `;
  },

  buildCanvasSVG(design) {
    const W = this.GRID_COLS * this.CELL_PX;
    const H = this.GRID_ROWS * this.CELL_PX;
    const cs = this.CELL_PX;

    let gridLines = '';
    for (let c = 1; c < this.GRID_COLS; c++) {
      gridLines += `<line x1="${c * cs}" y1="0" x2="${c * cs}" y2="${H}" stroke="rgba(255,255,255,0.12)" stroke-width="1" />`;
    }
    for (let r = 1; r < this.GRID_ROWS; r++) {
      gridLines += `<line x1="0" y1="${r * cs}" x2="${W}" y2="${r * cs}" stroke="rgba(255,255,255,0.12)" stroke-width="1" />`;
    }

    const shapesSvg = design.shapes.map(s => {
      const m = this.getShapeMetrics(s);
      const x = s.x * cs;
      const y = s.y * cs;
      const w = m.w * cs;
      const h = m.h * cs;
      const isSel = s.id === this.selectedShapeId;
      const strokeCol = isSel ? '#38bdf8' : '#fbbf24';
      const strokeW = isSel ? 3.5 : 2;

      if (s.type === 'triangle') {
        const pts = `${x},${y + h} ${x + w},${y + h} ${x + w / 2},${y}`;
        return `
          <g data-drag-kind="shape" data-id="${s.id}" style="cursor:move;">
            <polygon points="${pts}" fill="rgba(236, 72, 153, 0.45)" stroke="${strokeCol}" stroke-width="${strokeW}" stroke-linejoin="round" />
            <text x="${x + w / 2}" y="${y + h * 0.72}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">${m.w}×${m.h} (${m.area}m²)</text>
          </g>
        `;
      }
      const fillCol = s.type === 'square' ? 'rgba(245, 158, 11, 0.38)' : 'rgba(16, 185, 129, 0.42)';
      return `
        <g data-drag-kind="shape" data-id="${s.id}" style="cursor:move;">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="${strokeW}" rx="4" />
          <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">${m.w}m × ${m.h}m (${m.area}m²)</text>
        </g>
      `;
    }).join('');

    const decosSvg = design.decorations.map(d => {
      const cx = (d.x + 0.5) * cs;
      const cy = (d.y + 0.65) * cs;
      return `
        <g data-drag-kind="deco" data-id="${d.id}" style="cursor:grab;">
          <circle cx="${cx}" cy="${(d.y + 0.5) * cs}" r="${cs * 0.42}" fill="rgba(255,255,255,0.12)" />
          <text x="${cx}" y="${cy}" text-anchor="middle" font-size="22">${d.icon}</text>
        </g>
      `;
    }).join('');

    return `
      <svg id="dgDesignerSVG" class="dg-designer-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"
        ondragover="event.preventDefault()"
        ondrop="DreamGardenDesigner.onCanvasDrop(event)">
        ${gridLines}
        ${shapesSvg}
        ${decosSvg}
      </svg>
    `;
  },

  findNonOverlappingPosition(w, h, excludeId = null) {
    const shapes = DreamGardenApp.state.gardenDesign.shapes;
    for (let y = 0; y <= this.GRID_ROWS - h; y++) {
      for (let x = 0; x <= this.GRID_COLS - w; x++) {
        const candidate = { x, y, w, h };
        const collides = shapes.some(other => {
          if (other.id === excludeId) return false;
          const om = this.getShapeMetrics(other);
          return DreamGeometry.rectsOverlap(candidate, { x: other.x, y: other.y, w: om.w, h: om.h });
        });
        if (!collides) return { x, y };
      }
    }
    return null;
  },

  canPlaceShape(x, y, w, h, excludeId = null) {
    if (x < 0 || y < 0 || x + w > this.GRID_COLS || y + h > this.GRID_ROWS) {
      return { ok: false, reason: 'Shape must stay completely inside the 16 m × 12 m garden plot!' };
    }
    const candidate = { x, y, w, h };
    const shapes = DreamGardenApp.state.gardenDesign.shapes;
    for (const other of shapes) {
      if (other.id === excludeId) continue;
      const om = this.getShapeMetrics(other);
      if (DreamGeometry.rectsOverlap(candidate, { x: other.x, y: other.y, w: om.w, h: om.h })) {
        return { ok: false, reason: 'Overlap prevented! Garden sections cannot overlap each other.' };
      }
    }
    return { ok: true };
  },

  addShape(type) {
    this.warningMsg = '';
    const id = 'sh_' + Date.now() + '_' + Math.floor(Math.random() * 100);
    let newShape;
    let w = 4, h = 3;
    if (type === 'rectangle') {
      newShape = { id, type: 'rectangle', x: 0, y: 0, l: 4, b: 3 };
    } else if (type === 'square') {
      w = 3; h = 3;
      newShape = { id, type: 'square', x: 0, y: 0, side: 3 };
    } else {
      w = 4; h = 3;
      newShape = { id, type: 'triangle', x: 0, y: 0, base: 4, height: 3 };
    }

    const pos = this.findNonOverlappingPosition(w, h);
    if (!pos) {
      DreamRewards.playError();
      this.warningMsg = 'No free space left for another section of this size! Try removing or shrinking an existing section.';
      this.render(document.getElementById('dgMainStageView'));
      return;
    }

    newShape.x = pos.x;
    newShape.y = pos.y;
    DreamGardenApp.state.gardenDesign.shapes.push(newShape);
    this.selectedShapeId = id;
    DreamRewards.playPlant();
    DreamRewards.evaluateBadges(DreamGardenApp.state);
    DreamStorage.save(DreamGardenApp.state);
    DreamGardenApp.updateHUD();
    this.render(document.getElementById('dgMainStageView'));
  },

  resizeSelected() {
    this.warningMsg = '';
    const shapes = DreamGardenApp.state.gardenDesign.shapes;
    const s = shapes.find(item => item.id === this.selectedShapeId);
    if (!s) return;

    let newW, newH;
    if (s.type === 'rectangle') {
      newW = Math.max(1, Math.min(12, Math.floor(Number(document.getElementById('dgDesL').value) || 1)));
      newH = Math.max(1, Math.min(10, Math.floor(Number(document.getElementById('dgDesB').value) || 1)));
    } else if (s.type === 'square') {
      newW = Math.max(1, Math.min(10, Math.floor(Number(document.getElementById('dgDesS').value) || 1)));
      newH = newW;
    } else {
      newW = Math.max(2, Math.min(12, Math.floor(Number(document.getElementById('dgDesTB').value) || 2)));
      newH = Math.max(2, Math.min(10, Math.floor(Number(document.getElementById('dgDesTH').value) || 2)));
    }

    const check = this.canPlaceShape(s.x, s.y, newW, newH, s.id);
    if (!check.ok) {
      DreamRewards.playError();
      this.warningMsg = check.reason;
      this.render(document.getElementById('dgMainStageView'));
      return;
    }

    if (s.type === 'rectangle') { s.l = newW; s.b = newH; }
    else if (s.type === 'square') { s.side = newW; }
    else { s.base = newW; s.height = newH; }

    DreamRewards.playPlant();
    DreamStorage.save(DreamGardenApp.state);
    this.render(document.getElementById('dgMainStageView'));
  },

  deleteSelectedShape() {
    this.warningMsg = '';
    const shapes = DreamGardenApp.state.gardenDesign.shapes;
    DreamGardenApp.state.gardenDesign.shapes = shapes.filter(s => s.id !== this.selectedShapeId);
    this.selectedShapeId = DreamGardenApp.state.gardenDesign.shapes[0] ? DreamGardenApp.state.gardenDesign.shapes[0].id : null;
    DreamStorage.save(DreamGardenApp.state);
    this.render(document.getElementById('dgMainStageView'));
  },

  resetGarden() {
    this.warningMsg = '';
    DreamGardenApp.state.gardenDesign = { shapes: [], decorations: [] };
    this.selectedShapeId = null;
    DreamStorage.save(DreamGardenApp.state);
    this.render(document.getElementById('dgMainStageView'));
  },

  onPaletteDragStart(e, kind, icon) {
    e.dataTransfer.setData('text/plain', JSON.stringify({ kind, icon }));
  },

  onCanvasDrop(e) {
    e.preventDefault();
    try {
      const payload = JSON.parse(e.dataTransfer.getData('text/plain'));
      const svg = document.getElementById('dgDesignerSVG');
      const pt = this.clientToGrid(svg, e.clientX, e.clientY);
      this.addDecoration(payload.kind, payload.icon, pt.gx, pt.gy);
    } catch (_) {}
  },

  placeDecorationAtFreeSpot(kind, icon) {
    const gx = Math.floor(Math.random() * this.GRID_COLS);
    const gy = Math.floor(Math.random() * this.GRID_ROWS);
    this.addDecoration(kind, icon, gx, gy);
  },

  addDecoration(kind, icon, gx, gy) {
    const x = Math.max(0, Math.min(this.GRID_COLS - 1, gx));
    const y = Math.max(0, Math.min(this.GRID_ROWS - 1, gy));
    DreamGardenApp.state.gardenDesign.decorations.push({
      id: 'dc_' + Date.now() + '_' + Math.floor(Math.random() * 100),
      kind,
      icon,
      x,
      y
    });
    DreamRewards.playPlant();
    DreamStorage.save(DreamGardenApp.state);
    this.render(document.getElementById('dgMainStageView'));
  },

  clientToGrid(svg, clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;
    return {
      gx: Math.floor(relX * this.GRID_COLS),
      gy: Math.floor(relY * this.GRID_ROWS)
    };
  },

  attachSVGPointerEvents() {
    const svg = document.getElementById('dgDesignerSVG');
    if (!svg) return;

    svg.onpointerdown = (e) => {
      const targetGroup = e.target.closest('[data-drag-kind]');
      if (!targetGroup) return;
      const kind = targetGroup.getAttribute('data-drag-kind');
      const id = targetGroup.getAttribute('data-id');
      const pt = this.clientToGrid(svg, e.clientX, e.clientY);

      if (kind === 'shape') {
        this.selectedShapeId = id;
        const sh = DreamGardenApp.state.gardenDesign.shapes.find(s => s.id === id);
        if (sh) {
          this.draggingItem = { kind: 'shape', id, offsetX: pt.gx - sh.x, offsetY: pt.gy - sh.y };
        }
      } else if (kind === 'deco') {
        this.draggingItem = { kind: 'deco', id };
      }
      svg.setPointerCapture(e.pointerId);
    };

    svg.onpointerup = (e) => {
      if (!this.draggingItem) return;
      const pt = this.clientToGrid(svg, e.clientX, e.clientY);
      const drag = this.draggingItem;
      this.draggingItem = null;
      this.warningMsg = '';

      if (drag.kind === 'shape') {
        const sh = DreamGardenApp.state.gardenDesign.shapes.find(s => s.id === drag.id);
        if (sh) {
          const m = this.getShapeMetrics(sh);
          const nx = Math.max(0, Math.min(this.GRID_COLS - m.w, pt.gx - drag.offsetX));
          const ny = Math.max(0, Math.min(this.GRID_ROWS - m.h, pt.gy - drag.offsetY));
          const check = this.canPlaceShape(nx, ny, m.w, m.h, sh.id);
          if (check.ok) {
            sh.x = nx;
            sh.y = ny;
            DreamRewards.playFence();
          } else {
            DreamRewards.playError();
            this.warningMsg = check.reason;
          }
        }
      } else if (drag.kind === 'deco') {
        const dc = DreamGardenApp.state.gardenDesign.decorations.find(d => d.id === drag.id);
        if (dc) {
          dc.x = Math.max(0, Math.min(this.GRID_COLS - 1, pt.gx));
          dc.y = Math.max(0, Math.min(this.GRID_ROWS - 1, pt.gy));
          DreamRewards.playPlant();
        }
      }

      DreamStorage.save(DreamGardenApp.state);
      this.render(document.getElementById('dgMainStageView'));
    };
  }
};

window.DreamGardenDesigner = DreamGardenDesigner;
