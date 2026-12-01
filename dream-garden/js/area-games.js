/**
 * DREAM GARDEN PROJECT — area-games.js
 * Implements all 3 Interactive Area Games:
 *  1. Rectangle Garden (area_rect)
 *  2. Square Garden (area_square)
 *  3. Triangular Flower Bed (area_tri)
 */

const DreamAreaGames = {
  // Game 1: Rectangle Garden state
  rect: {
    length: 6,
    breadth: 4,
    filledCells: new Set(),
    isPainting: false
  },

  // Game 2: Square Garden state
  square: {
    side: 5,
    plantedCells: new Set(),
    flowerColors: ['#f43f5e', '#f59e0b', '#a855f7', '#ec4899', '#38bdf8']
  },

  // Game 3: Triangular Flower Bed state
  tri: {
    base: 8,
    height: 4,
    apexOffsetRatio: 0.5, // 0 = right triangle on left, 0.5 = symmetric isosceles, 0.8 = slanted
    showHalvesSplit: true
  },

  renderGame(gameId, container) {
    if (gameId === 'area_rect') this.renderRectangleGarden(container);
    else if (gameId === 'area_square') this.renderSquareGarden(container);
    else if (gameId === 'area_tri') this.renderTriangleGarden(container);
  },

  // =========================================================================
  // GAME 1: RECTANGLE GARDEN (Initial 6m x 4m = 24 m²)
  // =========================================================================
  renderRectangleGarden(container) {
    const { length, breadth, filledCells } = this.rect;
    const totalCells = length * breadth;
    const areaVal = DreamGeometry.rectangleArea(length, breadth);

    container.innerHTML = `
      <div class="dg-mission-banner">
        <div>
          <span class="dg-diff-badge">AREA GAME 1 • RECTANGLE GARDEN</span>
          <p class="dg-mission-story">
            🌱 <strong>Mission:</strong> Cover your rectangular garden with green grass tiles! Click individual 1 m × 1 m squares to plant grass, explore changing the dimensions, and calculate the total grass needed.
          </p>
        </div>
        <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenApp.openConceptLesson('area_rect', true)">
          📖 Learn Again
        </button>
      </div>

      <div class="dg-arena-grid">
        <!-- Left Stage: Interactive Rectangular Grid -->
        <div class="dg-stage-card">
          <div class="dg-plot-viewport" id="dgRectViewport">
            ${this.buildRectGridSVG(length, breadth, filledCells)}
          </div>
          <div class="dg-stage-toolbar">
            <span class="dg-meter-pill">Grass Planted: <strong>${filledCells.size} / ${totalCells}</strong> tiles</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm dg-btn-primary" onclick="DreamAreaGames.fillAllRectGrass()">🌿 Fill All Grass</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamAreaGames.clearRectGrass()">🧹 Clear Grid</button>
            </div>
          </div>
        </div>

        <!-- Right Panel: Dimensions, Steps & Answer Check -->
        <div class="dg-panel-card">
          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">1. Change Garden Dimensions</h4>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field">
                <label for="dgRectLen">Length (m)</label>
                <input type="number" id="dgRectLen" class="dg-num-input" min="1" max="12" step="1" value="${length}" oninput="DreamAreaGames.updateRectDims()">
              </div>
              <div class="dg-input-field">
                <label for="dgRectBre">Breadth (m)</label>
                <input type="number" id="dgRectBre" class="dg-num-input" min="1" max="10" step="1" value="${breadth}" oninput="DreamAreaGames.updateRectDims()">
              </div>
            </div>
          </div>

          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">2. Step-by-Step Area Calculation</h4>
            <div class="dg-math-steps">
              <div class="dg-math-step">
                <strong>Concept:</strong> Area is the total flat surface covered by 1 m × 1 m grass squares inside the rectangle.
              </div>
              <div class="dg-math-step">
                <strong>Formula:</strong> Area = Length × Breadth
              </div>
              <div class="dg-math-step">
                <strong>With current dimensions:</strong><br>
                ${breadth} rows of ${length} tiles = <strong>${length} m × ${breadth} m</strong>
              </div>
            </div>
          </div>

          <div class="dg-answer-box">
            <h4 class="dg-panel-heading" style="margin-bottom:4px;">3. Calculate Total Grass Required</h4>
            <p style="margin:0; font-size:13px; color:var(--dg-text-muted);">How many square metres (m²) of grass cover a ${length} m × ${breadth} m garden?</p>
            <div class="dg-answer-input-row">
              <input type="number" id="dgRectAnswer" class="dg-num-input" placeholder="e.g. 24" step="any">
              <span class="dg-unit-badge">m²</span>
              <button class="dg-btn dg-btn-primary" onclick="DreamAreaGames.checkRectAnswer(${areaVal})">Check Answer ✓</button>
            </div>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm" onclick="DreamAreaGames.showRectHint()">💡 Hint</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamAreaGames.resetRectGame()">↺ Reset (6×4)</button>
            </div>
            <div id="dgRectFeedback"></div>
          </div>
        </div>
      </div>
    `;
  },

  buildRectGridSVG(l, b, filledCells) {
    const cellSize = Math.min(46, Math.floor(420 / Math.max(l, b, 4)));
    const padL = 62;
    const padT = 44;
    const w = l * cellSize;
    const h = b * cellSize;
    const svgW = padL + w + 36;
    const svgH = padT + h + 38;

    let cellsMarkup = '';
    for (let r = 0; r < b; r++) {
      for (let c = 0; c < l; c++) {
        const key = `${r},${c}`;
        const planted = filledCells.has(key);
        const x = padL + c * cellSize;
        const y = padT + r * cellSize;
        cellsMarkup += `
          <g class="dg-grid-cell" onclick="DreamAreaGames.toggleRectCell('${key}')">
            <rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}"
              fill="${planted ? '#22c55e' : '#78350f'}"
              stroke="${planted ? '#14532d' : '#92400e'}" stroke-width="1.5" rx="3" />
            ${planted
              ? `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 5}" text-anchor="middle" font-size="${Math.max(12, cellSize * 0.48)}">🌱</text>`
              : `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 4}" text-anchor="middle" font-size="9" fill="rgba(255,255,255,0.45)">1m²</text>`}
          </g>
        `;
      }
    }

    return `
      <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectangle Garden Grid ${l} by ${b} meters">
        <!-- Length Dimension Label (Top) -->
        <line x1="${padL}" y1="${padT - 16}" x2="${padL + w}" y2="${padT - 16}" stroke="#38bdf8" stroke-width="2" />
        <text x="${padL + w / 2}" y="${padT - 24}" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">Length = ${l} m</text>

        <!-- Breadth Dimension Label (Left) -->
        <line x1="${padL - 16}" y1="${padT}" x2="${padL - 16}" y2="${padT + h}" stroke="#f59e0b" stroke-width="2" />
        <text x="${padL - 24}" y="${padT + h / 2}" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="800" transform="rotate(-90 ${padL - 24} ${padT + h / 2})">Breadth = ${b} m</text>

        ${cellsMarkup}
        <rect x="${padL}" y="${padT}" width="${w}" height="${h}" fill="none" stroke="#eab308" stroke-width="3" rx="3" pointer-events="none"/>
      </svg>
    `;
  },

  toggleRectCell(key) {
    if (this.rect.filledCells.has(key)) this.rect.filledCells.delete(key);
    else this.rect.filledCells.add(key);
    DreamRewards.playPlant();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectangleGarden(container);
  },

  fillAllRectGrass() {
    this.rect.filledCells.clear();
    for (let r = 0; r < this.rect.breadth; r++) {
      for (let c = 0; c < this.rect.length; c++) {
        this.rect.filledCells.add(`${r},${c}`);
      }
    }
    DreamRewards.playPlant();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectangleGarden(container);
  },

  clearRectGrass() {
    this.rect.filledCells.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectangleGarden(container);
  },

  updateRectDims() {
    const lEl = document.getElementById('dgRectLen');
    const bEl = document.getElementById('dgRectBre');
    const l = Math.max(1, Math.min(12, Math.floor(Number(lEl.value) || 1)));
    const b = Math.max(1, Math.min(10, Math.floor(Number(bEl.value) || 1)));
    this.rect.length = l;
    this.rect.breadth = b;
    // Keep only cells within new bounds
    const next = new Set();
    this.rect.filledCells.forEach(k => {
      const [r, c] = k.split(',').map(Number);
      if (r < b && c < l) next.add(k);
    });
    this.rect.filledCells = next;
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectangleGarden(container);
  },

  resetRectGame() {
    this.rect.length = 6;
    this.rect.breadth = 4;
    this.rect.filledCells.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectangleGarden(container);
  },

  showRectHint() {
    const fb = document.getElementById('dgRectFeedback');
    if (fb) {
      fb.innerHTML = `<div class="dg-feedback-banner hint">💡 Hint: Count tiles in 1 row (${this.rect.length}) and multiply by the number of rows (${this.rect.breadth}). Or click "Fill All Grass" and count every 1 m² tile!</div>`;
    }
  },

  checkRectAnswer(expected) {
    const inp = document.getElementById('dgRectAnswer');
    const fb = document.getElementById('dgRectFeedback');
    const val = Number(inp ? inp.value : NaN);
    if (!Number.isFinite(val)) {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Please enter a numeric area value in m².</div>`;
      return;
    }

    if (DreamGeometry.nearlyEqual(val, expected)) {
      this.fillAllRectGrass();
      const newly = DreamGardenApp.markGameComplete('area_rect', { points: 50, coins: 20, stars: 3 });
      const badgeNote = newly.length ? ` 🏅 Badge Unlocked: ${newly.map(b => b.title).join(', ')}!` : '';
      const fbNew = document.getElementById('dgRectFeedback');
      if (fbNew) {
        fbNew.innerHTML = `<div class="dg-feedback-banner success dg-animate-pop">🎉 Correct! Area = ${this.rect.length} × ${this.rect.breadth} = <strong>${DreamGeometry.formatArea(expected)}</strong>. All ${expected} grass tiles cover the entire garden surface! (+50 pts, +20 coins)${badgeNote}</div>`;
      }
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error dg-shake-error">Not quite! Remember: Area = Length × Breadth = ${this.rect.length} × ${this.rect.breadth}. Check your multiplication and try again!</div>`;
    }
  },

  // =========================================================================
  // GAME 2: SQUARE GARDEN (Initial Side = 5m -> 25 m²)
  // =========================================================================
  renderSquareGarden(container) {
    const { side, plantedCells } = this.square;
    const totalCells = side * side;
    const areaVal = DreamGeometry.squareArea(side);

    container.innerHTML = `
      <div class="dg-mission-banner">
        <div>
          <span class="dg-diff-badge">AREA GAME 2 • SQUARE GARDEN</span>
          <p class="dg-mission-story">
            🌸 <strong>Mission:</strong> Plant a beautiful square flower garden! Click unit squares to plant flowers, notice how changing one side changes ALL four equal sides, and calculate the flower bed area.
          </p>
        </div>
        <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenApp.openConceptLesson('area_square', true)">
          📖 Learn Again
        </button>
      </div>

      <div class="dg-arena-grid">
        <div class="dg-stage-card">
          <div class="dg-plot-viewport">
            ${this.buildSquareGridSVG(side, plantedCells)}
          </div>
          <div class="dg-stage-toolbar">
            <span class="dg-meter-pill">Flowers Planted: <strong>${plantedCells.size} / ${totalCells}</strong> unit squares</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm dg-btn-primary" onclick="DreamAreaGames.fillAllSquareFlowers()">🌻 Plant All Flowers</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamAreaGames.clearSquareFlowers()">🧹 Clear Grid</button>
            </div>
          </div>
        </div>

        <div class="dg-panel-card">
          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">1. Set Square Side Length</h4>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field">
                <label for="dgSqSide">Side Length (m) — Equal on all 4 sides</label>
                <input type="number" id="dgSqSide" class="dg-num-input" min="1" max="10" step="1" value="${side}" oninput="DreamAreaGames.updateSquareDim()">
              </div>
            </div>
          </div>

          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">2. Why Length = Breadth in a Square</h4>
            <div class="dg-math-steps">
              <div class="dg-math-step">
                <strong>Equal Sides:</strong> A square is a special rectangle where Length and Breadth are identical (${side} m and ${side} m).
              </div>
              <div class="dg-math-step">
                <strong>Formula:</strong> Area = Side × Side
              </div>
              <div class="dg-math-step">
                <strong>Visual Grid:</strong> ${side} rows × ${side} columns = <strong>${side} × ${side}</strong> unit squares!
              </div>
            </div>
          </div>

          <div class="dg-answer-box">
            <h4 class="dg-panel-heading" style="margin-bottom:4px;">3. How much space do the flowers cover?</h4>
            <p style="margin:0; font-size:13px; color:var(--dg-text-muted);">Calculate the area of this ${side} m × ${side} m square garden:</p>
            <div class="dg-answer-input-row">
              <input type="number" id="dgSqAnswer" class="dg-num-input" placeholder="e.g. 25" step="any">
              <span class="dg-unit-badge">m²</span>
              <button class="dg-btn dg-btn-primary" onclick="DreamAreaGames.checkSquareAnswer(${areaVal})">Check Answer ✓</button>
            </div>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm" onclick="DreamAreaGames.showSquareHint()">💡 Hint</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamAreaGames.resetSquareGame()">↺ Reset (5×5)</button>
            </div>
            <div id="dgSqFeedback"></div>
          </div>
        </div>
      </div>
    `;
  },

  buildSquareGridSVG(side, plantedCells) {
    const cellSize = Math.min(48, Math.floor(340 / Math.max(side, 3)));
    const padL = 64;
    const padT = 44;
    const sizePx = side * cellSize;
    const svgW = padL + sizePx + 42;
    const svgH = padT + sizePx + 40;
    const flowerEmojis = ['🌸', '🌻', '🌷', '🌼', '🌺'];

    let cellsMarkup = '';
    for (let r = 0; r < side; r++) {
      for (let c = 0; c < side; c++) {
        const key = `${r},${c}`;
        const planted = plantedCells.has(key);
        const x = padL + c * cellSize;
        const y = padT + r * cellSize;
        const emoji = flowerEmojis[(r + c) % flowerEmojis.length];
        cellsMarkup += `
          <g class="dg-grid-cell" onclick="DreamAreaGames.toggleSquareCell('${key}')">
            <rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}"
              fill="${planted ? '#15803d' : '#713f12'}"
              stroke="${planted ? '#22c55e' : '#a16207'}" stroke-width="1.6" rx="3" />
            ${planted
              ? `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 5}" text-anchor="middle" font-size="${Math.max(13, cellSize * 0.5)}">${emoji}</text>`
              : `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 4}" text-anchor="middle" font-size="9" fill="rgba(255,255,255,0.45)">1m²</text>`}
          </g>
        `;
      }
    }

    return `
      <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Square Garden Grid ${side} by ${side} meters">
        <line x1="${padL}" y1="${padT - 14}" x2="${padL + sizePx}" y2="${padT - 14}" stroke="#38bdf8" stroke-width="2" />
        <text x="${padL + sizePx / 2}" y="${padT - 22}" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">Side = ${side} m</text>

        <line x1="${padL - 14}" y1="${padT}" x2="${padL - 14}" y2="${padT + sizePx}" stroke="#38bdf8" stroke-width="2" />
        <text x="${padL - 24}" y="${padT + sizePx / 2}" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800" transform="rotate(-90 ${padL - 24} ${padT + sizePx / 2})">Side = ${side} m</text>

        ${cellsMarkup}
        <rect x="${padL}" y="${padT}" width="${sizePx}" height="${sizePx}" fill="none" stroke="#f59e0b" stroke-width="3.2" rx="3" pointer-events="none"/>
      </svg>
    `;
  },

  toggleSquareCell(key) {
    if (this.square.plantedCells.has(key)) this.square.plantedCells.delete(key);
    else this.square.plantedCells.add(key);
    DreamRewards.playPlant();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareGarden(container);
  },

  fillAllSquareFlowers() {
    this.square.plantedCells.clear();
    for (let r = 0; r < this.square.side; r++) {
      for (let c = 0; c < this.square.side; c++) {
        this.square.plantedCells.add(`${r},${c}`);
      }
    }
    DreamRewards.playPlant();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareGarden(container);
  },

  clearSquareFlowers() {
    this.square.plantedCells.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareGarden(container);
  },

  updateSquareDim() {
    const sEl = document.getElementById('dgSqSide');
    const s = Math.max(1, Math.min(10, Math.floor(Number(sEl.value) || 1)));
    this.square.side = s;
    const next = new Set();
    this.square.plantedCells.forEach(k => {
      const [r, c] = k.split(',').map(Number);
      if (r < s && c < s) next.add(k);
    });
    this.square.plantedCells = next;
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareGarden(container);
  },

  resetSquareGame() {
    this.square.side = 5;
    this.square.plantedCells.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareGarden(container);
  },

  showSquareHint() {
    const fb = document.getElementById('dgSqFeedback');
    if (fb) {
      fb.innerHTML = `<div class="dg-feedback-banner hint">💡 Hint: A square has equal sides of ${this.square.side} m. Multiply Side × Side = ${this.square.side} × ${this.square.side}.</div>`;
    }
  },

  checkSquareAnswer(expected) {
    const inp = document.getElementById('dgSqAnswer');
    const fb = document.getElementById('dgSqFeedback');
    const val = Number(inp ? inp.value : NaN);
    if (!Number.isFinite(val)) {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Please enter a numeric area value in m².</div>`;
      return;
    }
    if (DreamGeometry.nearlyEqual(val, expected)) {
      this.fillAllSquareFlowers();
      const newly = DreamGardenApp.markGameComplete('area_square', { points: 50, coins: 20, stars: 3 });
      const badgeNote = newly.length ? ` 🏅 Badge Unlocked: ${newly.map(b => b.title).join(', ')}!` : '';
      const fbNew = document.getElementById('dgSqFeedback');
      if (fbNew) {
        fbNew.innerHTML = `<div class="dg-feedback-banner success dg-animate-pop">🎉 Brilliant! Area = ${this.square.side} × ${this.square.side} = <strong>${DreamGeometry.formatArea(expected)}</strong>! Flowers cover ${expected} square units. (+50 pts, +20 coins)${badgeNote}</div>`;
      }
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error dg-shake-error">Check again! Square Area = Side × Side = ${this.square.side} × ${this.square.side}.</div>`;
    }
  },

  // =========================================================================
  // GAME 3: TRIANGULAR FLOWER BED (Initial Base = 8m, Height = 4m -> 16 m²)
  // =========================================================================
  renderTriangleGarden(container) {
    const { base, height, apexOffsetRatio, showHalvesSplit } = this.tri;
    const rectArea = DreamGeometry.rectangleArea(base, height);
    const triArea = DreamGeometry.triangleArea(base, height);

    container.innerHTML = `
      <div class="dg-mission-banner">
        <div>
          <span class="dg-diff-badge">AREA GAME 3 • TRIANGULAR FLOWER BED</span>
          <p class="dg-mission-story">
            🔺 <strong>Mission:</strong> Build a triangular flower bed! Discover visually why a triangle fills <strong>exactly half (½)</strong> of a rectangle with the same base and perpendicular height.
          </p>
        </div>
        <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenApp.openConceptLesson('area_tri', true)">
          📖 Learn Again
        </button>
      </div>

      <div class="dg-arena-grid">
        <div class="dg-stage-card">
          <div class="dg-plot-viewport">
            ${this.buildTriangleAreaSVG(base, height, apexOffsetRatio, showHalvesSplit)}
          </div>
          <div class="dg-stage-toolbar">
            <span class="dg-meter-pill">Bounding Rectangle: <strong>${base} × ${height} = ${DreamGeometry.formatArea(rectArea)}</strong></span>
            <button class="dg-btn dg-btn-sm dg-btn-amber" onclick="DreamAreaGames.toggleTriSplit()">
              ${showHalvesSplit ? '👁️ Hide Rectangle Split' : '📐 Show Rectangle = 2 Triangles'}
            </button>
          </div>
        </div>

        <div class="dg-panel-card">
          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">1. Set Base & Perpendicular Height</h4>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field">
                <label for="dgTriBase">Base (m)</label>
                <input type="number" id="dgTriBase" class="dg-num-input" min="2" max="12" step="1" value="${base}" oninput="DreamAreaGames.updateTriDims()">
              </div>
              <div class="dg-input-field">
                <label for="dgTriHeight">Perp. Height (m)</label>
                <input type="number" id="dgTriHeight" class="dg-num-input" min="2" max="10" step="1" value="${height}" oninput="DreamAreaGames.updateTriDims()">
              </div>
            </div>
            <div class="dg-input-field" style="margin-top:10px;">
              <label>Shape Top Corner Position (Notice: Height stays ${height} m perpendicular!)</label>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <button class="dg-btn dg-btn-sm ${apexOffsetRatio === 0 ? 'dg-btn-primary' : ''}" onclick="DreamAreaGames.setTriApex(0)">Right Triangle</button>
                <button class="dg-btn dg-btn-sm ${apexOffsetRatio === 0.5 ? 'dg-btn-primary' : ''}" onclick="DreamAreaGames.setTriApex(0.5)">Centered</button>
                <button class="dg-btn dg-btn-sm ${apexOffsetRatio === 0.75 ? 'dg-btn-primary' : ''}" onclick="DreamAreaGames.setTriApex(0.75)">Slanted</button>
              </div>
            </div>
          </div>

          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">2. Why We Divide by 2</h4>
            <div class="dg-math-steps">
              <div class="dg-math-step">
                <strong>Step 1 (Full Rectangle):</strong> Rectangle Area = Base × Height = ${base} × ${height} = <strong>${DreamGeometry.formatArea(rectArea)}</strong>.
              </div>
              <div class="dg-math-step">
                <strong>Step 2 (Two Equal Halves):</strong> Notice how the dotted height divides the rectangle into two pairs of equal triangles — your flower bed occupies <strong>exactly half</strong>!
              </div>
              <div class="dg-math-step">
                <strong>Important Rule:</strong> Always use the <strong>perpendicular height (90° vertical line)</strong>, never the sloping slanted side!
              </div>
            </div>
          </div>

          <div class="dg-answer-box">
            <h4 class="dg-panel-heading" style="margin-bottom:4px;">3. Calculate Triangular Flower Bed Area</h4>
            <p style="margin:0; font-size:13px; color:var(--dg-text-muted);">Area = ½ × Base (${base} m) × Height (${height} m) = ?</p>
            <div class="dg-answer-input-row">
              <input type="number" id="dgTriAnswer" class="dg-num-input" placeholder="e.g. 16" step="any">
              <span class="dg-unit-badge">m²</span>
              <button class="dg-btn dg-btn-primary" onclick="DreamAreaGames.checkTriAnswer(${triArea})">Check Answer ✓</button>
            </div>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm" onclick="DreamAreaGames.showTriHint()">💡 Hint</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamAreaGames.resetTriGame()">↺ Reset (Base 8, Height 4)</button>
            </div>
            <div id="dgTriFeedback"></div>
          </div>
        </div>
      </div>
    `;
  },

  buildTriangleAreaSVG(base, height, apexRatio, showSplit) {
    const unit = Math.min(42, Math.floor(380 / Math.max(base, height + 2)));
    const padL = 62;
    const padT = 46;
    const w = base * unit;
    const h = height * unit;
    const apexX = padL + apexRatio * w;
    const apexY = padT;
    const x1 = padL;
    const y1 = padT + h;
    const x2 = padL + w;
    const y2 = padT + h;
    const svgW = padL + w + 46;
    const svgH = padT + h + 52;

    // Grid lines inside bounding rectangle
    let gridLines = '';
    for (let c = 1; c < base; c++) {
      const gx = padL + c * unit;
      gridLines += `<line x1="${gx}" y1="${padT}" x2="${gx}" y2="${padT + h}" stroke="rgba(255,255,255,0.14)" stroke-width="1" />`;
    }
    for (let r = 1; r < height; r++) {
      const gy = padT + r * unit;
      gridLines += `<line x1="${padL}" y1="${gy}" x2="${padL + w}" y2="${gy}" stroke="rgba(255,255,255,0.14)" stroke-width="1" />`;
    }

    const rectOverlay = showSplit ? `
      <rect x="${padL}" y="${padT}" width="${w}" height="${h}" fill="rgba(56, 189, 248, 0.14)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6,4" />
      <text x="${padL + w - 8}" y="${padT + 18}" text-anchor="end" fill="#38bdf8" font-size="11" font-weight="700">Empty Half = ½ Rectangle</text>
    ` : '';

    return `
      <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangular Flower Bed Base ${base}m Height ${height}m">
        ${gridLines}
        ${rectOverlay}

        <!-- Student's Triangular Flower Bed -->
        <polygon points="${x1},${y1} ${x2},${y2} ${apexX},${apexY}"
          fill="rgba(16, 185, 129, 0.48)" stroke="#10b981" stroke-width="3.2" stroke-linejoin="round" />

        <!-- Sloping sides notice -->
        <text x="${(x1 + apexX) / 2 - 8}" y="${(y1 + apexY) / 2 - 4}" text-anchor="end" fill="#cbd5e1" font-size="11" font-weight="700">Sloping Side</text>

        <!-- Perpendicular Height Line (90 deg) -->
        <line x1="${apexX}" y1="${apexY}" x2="${apexX}" y2="${y1}" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5,4" />
        <!-- Right Angle Symbol -->
        <polyline points="${apexX},${y1 - 12} ${apexX + 12},${y1 - 12} ${apexX + 12},${y1}" fill="none" stroke="#f59e0b" stroke-width="2" />
        <text x="${apexX + 16}" y="${padT + h / 2}" fill="#f59e0b" font-size="13.5" font-weight="800">Height = ${height} m (90°)</text>

        <!-- Base Dimension Line -->
        <line x1="${x1}" y1="${y1 + 16}" x2="${x2}" y2="${y2 + 16}" stroke="#38bdf8" stroke-width="2.5" />
        <text x="${padL + w / 2}" y="${y1 + 34}" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">Base = ${base} m</text>

        <!-- Decorative flowers inside triangle -->
        <text x="${(x1 + x2 + apexX) / 3}" y="${(y1 + y2 + apexY) / 3 + 6}" text-anchor="middle" font-size="22">🌷🌸🌻</text>
      </svg>
    `;
  },

  updateTriDims() {
    const bEl = document.getElementById('dgTriBase');
    const hEl = document.getElementById('dgTriHeight');
    this.tri.base = Math.max(2, Math.min(12, Math.floor(Number(bEl.value) || 2)));
    this.tri.height = Math.max(2, Math.min(10, Math.floor(Number(hEl.value) || 2)));
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderTriangleGarden(container);
  },

  setTriApex(ratio) {
    this.tri.apexOffsetRatio = ratio;
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderTriangleGarden(container);
  },

  toggleTriSplit() {
    this.tri.showHalvesSplit = !this.tri.showHalvesSplit;
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderTriangleGarden(container);
  },

  resetTriGame() {
    this.tri.base = 8;
    this.tri.height = 4;
    this.tri.apexOffsetRatio = 0.5;
    this.tri.showHalvesSplit = true;
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderTriangleGarden(container);
  },

  showTriHint() {
    const fb = document.getElementById('dgTriFeedback');
    const rectA = DreamGeometry.rectangleArea(this.tri.base, this.tri.height);
    if (fb) {
      fb.innerHTML = `<div class="dg-feedback-banner hint">💡 Hint: First find Rectangle Area = ${this.tri.base} × ${this.tri.height} = ${rectA} m². Because the triangle is half the rectangle, divide ${rectA} by 2!</div>`;
    }
  },

  checkTriAnswer(expected) {
    const inp = document.getElementById('dgTriAnswer');
    const fb = document.getElementById('dgTriFeedback');
    const val = Number(inp ? inp.value : NaN);
    if (!Number.isFinite(val)) {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Please enter a numeric area value in m².</div>`;
      return;
    }
    if (DreamGeometry.nearlyEqual(val, expected)) {
      const newly = DreamGardenApp.markGameComplete('area_tri', { points: 60, coins: 25, stars: 3 });
      const badgeNote = newly.length ? ` 🏅 Badge Unlocked: ${newly.map(b => b.title).join(', ')}!` : '';
      fb.innerHTML = `<div class="dg-feedback-banner success dg-animate-pop">🎉 Spot on! Area = ½ × ${this.tri.base} × ${this.tri.height} = <strong>${DreamGeometry.formatArea(expected)}</strong>! Notice how moving the top vertex left/right doesn't change the perpendicular height or area! (+60 pts, +25 coins)${badgeNote}</div>`;
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error dg-shake-error">Not quite! Remember: Area = ½ × Base × Height = ½ × ${this.tri.base} × ${this.tri.height}. Did you forget to divide by 2?</div>`;
    }
  }
};

window.DreamAreaGames = DreamAreaGames;
