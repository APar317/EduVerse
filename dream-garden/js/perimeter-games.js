/**
 * DREAM GARDEN PROJECT — perimeter-games.js
 * Implements all 3 Interactive Perimeter Fencing Games:
 *  1. Rectangle Fence Builder (peri_rect)
 *  2. Square Boundary Challenge (peri_square)
 *  3. Triangle Fence Mission (peri_tri)
 */

const DreamPerimeterGames = {
  rect: {
    length: 6,
    breadth: 4,
    fencedEdges: new Set(), // 'top', 'right', 'bottom', 'left'
    materialBudget: 24 // limited fencing material roll (meters)
  },

  square: {
    side: 5,
    fencedEdges: new Set(), // 's1', 's2', 's3', 's4'
    highlightedEdge: null,
    isAnimatingSeq: false
  },

  tri: {
    sideA: 5,
    sideB: 5,
    sideC: 6,
    fencedEdges: new Set() // 'A', 'B', 'C'
  },

  renderGame(gameId, container) {
    if (gameId === 'peri_rect') this.renderRectFence(container);
    else if (gameId === 'peri_square') this.renderSquareFence(container);
    else if (gameId === 'peri_tri') this.renderTriangleFence(container);
  },

  // =========================================================================
  // PERIMETER GAME 1: RECTANGLE FENCE BUILDER (Initial 6m x 4m -> P = 20m)
  // =========================================================================
  renderRectFence(container) {
    const { length, breadth, fencedEdges } = this.rect;
    const expectedP = DreamGeometry.rectanglePerimeter(length, breadth);
    // Keep budget meaningful for current dimensions (exact P + small reserve or reset when dimensions change)
    if (this.rect.materialBudget < expectedP) {
      this.rect.materialBudget = expectedP + 4;
    }

    let usedMaterial = 0;
    if (fencedEdges.has('top')) usedMaterial += length;
    if (fencedEdges.has('bottom')) usedMaterial += length;
    if (fencedEdges.has('left')) usedMaterial += breadth;
    if (fencedEdges.has('right')) usedMaterial += breadth;

    const remaining = Math.max(0, this.rect.materialBudget - usedMaterial);

    container.innerHTML = `
      <div class="dg-mission-banner">
        <div>
          <span class="dg-diff-badge">PERIMETER GAME 1 • RECTANGLE FENCE BUILDER</span>
          <p class="dg-mission-story">
            🪵 <strong>Mission:</strong> Protect your vegetable patch by installing wooden fencing along all four outer boundary edges! Click each edge below to build the fence and watch your fencing material supply.
          </p>
        </div>
        <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenApp.openConceptLesson('peri_rect', true)">
          📖 Learn Again
        </button>
      </div>

      <div class="dg-arena-grid">
        <div class="dg-stage-card">
          <div class="dg-plot-viewport">
            ${this.buildRectFenceSVG(length, breadth, fencedEdges)}
          </div>
          <div class="dg-stage-toolbar">
            <span class="dg-meter-pill">Fenced: <strong>${usedMaterial} m</strong> | Material Left: <strong>${remaining} m</strong> / ${this.rect.materialBudget} m</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm dg-btn-primary" onclick="DreamPerimeterGames.animateBuildAllRectFence()">🔨 Build All 4 Sides</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.clearRectFence()">🧹 Unfence</button>
            </div>
          </div>
        </div>

        <div class="dg-panel-card">
          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">1. Adjust Plot Dimensions</h4>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field">
                <label for="dgPeriRectL">Length (m)</label>
                <input type="number" id="dgPeriRectL" class="dg-num-input" min="1" max="12" step="1" value="${length}" oninput="DreamPerimeterGames.updateRectFenceDims()">
              </div>
              <div class="dg-input-field">
                <label for="dgPeriRectB">Breadth (m)</label>
                <input type="number" id="dgPeriRectB" class="dg-num-input" min="1" max="10" step="1" value="${breadth}" oninput="DreamPerimeterGames.updateRectFenceDims()">
              </div>
            </div>
          </div>

          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">2. Boundary Addition Formula</h4>
            <div class="dg-math-steps">
              <div class="dg-math-step">
                <strong>Concept:</strong> Perimeter is the total outer boundary length walking all the way around the rectangle.
              </div>
              <div class="dg-math-step">
                <strong>Add all 4 sides:</strong> Length + Breadth + Length + Breadth<br>
                = ${length} m + ${breadth} m + ${length} m + ${breadth} m
              </div>
              <div class="dg-math-step">
                <strong>Simplified Formula:</strong> Perimeter = 2 × (Length + Breadth) = 2 × (${length} + ${breadth})
              </div>
            </div>
          </div>

          <div class="dg-answer-box">
            <h4 class="dg-panel-heading" style="margin-bottom:4px;">3. Total Fencing Required</h4>
            <p style="margin:0; font-size:13px; color:var(--dg-text-muted);">How many metres (m) of fencing encloses this ${length} m × ${breadth} m plot?</p>
            <div class="dg-answer-input-row">
              <input type="number" id="dgPeriRectAns" class="dg-num-input" placeholder="e.g. 20" step="any">
              <span class="dg-unit-badge">m</span>
              <button class="dg-btn dg-btn-primary" onclick="DreamPerimeterGames.checkRectFenceAnswer(${expectedP})">Verify Fence ✓</button>
            </div>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.showRectFenceHint()">💡 Hint</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.resetRectFence()">↺ Reset (6×4)</button>
            </div>
            <div id="dgPeriRectFeedback"></div>
          </div>
        </div>
      </div>
    `;
  },

  buildRectFenceSVG(l, b, fencedEdges) {
    const unit = Math.min(42, Math.floor(380 / Math.max(l, b, 4)));
    const padL = 70;
    const padT = 50;
    const w = l * unit;
    const h = b * unit;
    const svgW = padL + w + 70;
    const svgH = padT + h + 56;

    const edgeLine = (id, x1, y1, x2, y2, labelText, lx, ly) => {
      const built = fencedEdges.has(id);
      return `
        <g class="dg-fence-hit" onclick="DreamPerimeterGames.toggleRectEdge('${id}')">
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="24" />
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
            stroke="${built ? '#f59e0b' : '#64748b'}"
            stroke-width="${built ? 9 : 4}"
            stroke-dasharray="${built ? 'none' : '8,6'}"
            stroke-linecap="round" />
          ${built ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde68a" stroke-width="2" stroke-dasharray="4,10" stroke-linecap="round" />` : ''}
          <rect x="${lx - 34}" y="${ly - 12}" width="68" height="22" rx="6" fill="${built ? '#b45309' : '#1e293b'}" stroke="${built ? '#fbbf24' : '#475569'}" stroke-width="1.5" />
          <text x="${lx}" y="${ly + 3}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800">${built ? '✓ ' : '+ '}${labelText}</text>
        </g>
      `;
    };

    return `
      <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectangle Fence Builder">
        <rect x="${padL}" y="${padT}" width="${w}" height="${h}" fill="rgba(16, 185, 129, 0.25)" rx="4" />
        <text x="${padL + w / 2}" y="${padT + h / 2 + 6}" text-anchor="middle" fill="#86efac" font-size="14" font-weight="700">🥕 Vegetable Plot 🌱</text>

        ${edgeLine('top', padL, padT, padL + w, padT, `${l} m`, padL + w / 2, padT - 20)}
        ${edgeLine('right', padL + w, padT, padL + w, padT + h, `${b} m`, padL + w + 38, padT + h / 2)}
        ${edgeLine('bottom', padL, padT + h, padL + w, padT + h, `${l} m`, padL + w / 2, padT + h + 24)}
        ${edgeLine('left', padL, padT, padL, padT + h, `${b} m`, padL - 38, padT + h / 2)}
      </svg>
    `;
  },

  toggleRectEdge(edge) {
    const { length, breadth, fencedEdges } = this.rect;
    if (fencedEdges.has(edge)) {
      fencedEdges.delete(edge);
    } else {
      const needed = (edge === 'top' || edge === 'bottom') ? length : breadth;
      let currentUsed = 0;
      if (fencedEdges.has('top')) currentUsed += length;
      if (fencedEdges.has('bottom')) currentUsed += length;
      if (fencedEdges.has('left')) currentUsed += breadth;
      if (fencedEdges.has('right')) currentUsed += breadth;
      if (currentUsed + needed <= this.rect.materialBudget) {
        fencedEdges.add(edge);
        DreamRewards.playFence();
      } else {
        DreamRewards.playError();
        alert('Not enough fencing material in the current roll!');
      }
    }
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectFence(container);
  },

  animateBuildAllRectFence() {
    const order = ['top', 'right', 'bottom', 'left'];
    this.rect.fencedEdges.clear();
    order.forEach((edge, idx) => {
      setTimeout(() => {
        this.rect.fencedEdges.add(edge);
        DreamRewards.playFence();
        const container = document.getElementById('dgActiveGameContainer');
        if (container) this.renderRectFence(container);
      }, idx * 220);
    });
  },

  clearRectFence() {
    this.rect.fencedEdges.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectFence(container);
  },

  updateRectFenceDims() {
    const l = Math.max(1, Math.min(12, Math.floor(Number(document.getElementById('dgPeriRectL').value) || 1)));
    const b = Math.max(1, Math.min(10, Math.floor(Number(document.getElementById('dgPeriRectB').value) || 1)));
    this.rect.length = l;
    this.rect.breadth = b;
    this.rect.materialBudget = DreamGeometry.rectanglePerimeter(l, b) + 4;
    this.rect.fencedEdges.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectFence(container);
  },

  resetRectFence() {
    this.rect.length = 6;
    this.rect.breadth = 4;
    this.rect.materialBudget = 24;
    this.rect.fencedEdges.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderRectFence(container);
  },

  showRectFenceHint() {
    const fb = document.getElementById('dgPeriRectFeedback');
    if (fb) {
      fb.innerHTML = `<div class="dg-feedback-banner hint">💡 Hint: Add the top & bottom (${this.rect.length} + ${this.rect.length}) and the two sides (${this.rect.breadth} + ${this.rect.breadth}), OR use 2 × (${this.rect.length} + ${this.rect.breadth}).</div>`;
    }
  },

  checkRectFenceAnswer(expectedP) {
    const inp = document.getElementById('dgPeriRectAns');
    const fb = document.getElementById('dgPeriRectFeedback');
    const val = Number(inp ? inp.value : NaN);
    if (!Number.isFinite(val)) {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Please enter a numeric perimeter length in metres (m).</div>`;
      return;
    }
    if (DreamGeometry.nearlyEqual(val, expectedP)) {
      this.rect.fencedEdges = new Set(['top', 'right', 'bottom', 'left']);
      const newly = DreamGardenApp.markGameComplete('peri_rect', { points: 50, coins: 20, stars: 3 });
      const container = document.getElementById('dgActiveGameContainer');
      if (container) this.renderRectFence(container);
      const fbNew = document.getElementById('dgPeriRectFeedback');
      const badgeNote = newly.length ? ` 🏅 Badge Unlocked: ${newly.map(b => b.title).join(', ')}!` : '';
      if (fbNew) {
        fbNew.innerHTML = `<div class="dg-feedback-banner success dg-animate-pop">🎉 Awesome! Perimeter = 2 × (${this.rect.length} + ${this.rect.breadth}) = <strong>${DreamGeometry.formatPerimeter(expectedP)}</strong>! Complete wooden fence installed! (+50 pts, +20 coins)${badgeNote}</div>`;
      }
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error dg-shake-error">Oops! Did you forget two sides? A rectangle has 4 outer sides: ${this.rect.length} + ${this.rect.breadth} + ${this.rect.length} + ${this.rect.breadth}.</div>`;
    }
  },

  // =========================================================================
  // PERIMETER GAME 2: SQUARE BOUNDARY CHALLENGE (Initial Side = 5m -> P = 20m)
  // =========================================================================
  renderSquareFence(container) {
    const { side, fencedEdges, highlightedEdge } = this.square;
    const expectedP = DreamGeometry.squarePerimeter(side);
    const used = fencedEdges.size * side;

    container.innerHTML = `
      <div class="dg-mission-banner">
        <div>
          <span class="dg-diff-badge">PERIMETER GAME 2 • SQUARE BOUNDARY CHALLENGE</span>
          <p class="dg-mission-story">
            🟨 <strong>Mission:</strong> Fence all four equal edges around your square flower plot! Click edges or highlight all 4 sides sequentially to see why <strong>4 × Side</strong> works.
          </p>
        </div>
        <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenApp.openConceptLesson('peri_square', true)">
          📖 Learn Again
        </button>
      </div>

      <div class="dg-arena-grid">
        <div class="dg-stage-card">
          <div class="dg-plot-viewport">
            ${this.buildSquareFenceSVG(side, fencedEdges, highlightedEdge)}
          </div>
          <div class="dg-stage-toolbar">
            <span class="dg-meter-pill">Sides Fenced: <strong>${fencedEdges.size} / 4</strong> | Total: <strong>${used} m</strong></span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm dg-btn-primary" onclick="DreamPerimeterGames.animateSquareSequence()">✨ Animate 4 Equal Sides</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.clearSquareFence()">🧹 Unfence</button>
            </div>
          </div>
        </div>

        <div class="dg-panel-card">
          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">1. Set Square Side Length</h4>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field">
                <label for="dgPeriSqSide">Each Equal Side (m)</label>
                <input type="number" id="dgPeriSqSide" class="dg-num-input" min="1" max="12" step="1" value="${side}" oninput="DreamPerimeterGames.updateSquareFenceSide()">
              </div>
            </div>
          </div>

          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">2. Why 4 × Side Works</h4>
            <div class="dg-math-steps">
              <div class="dg-math-step">
                <strong>Four Identical Sides:</strong> Side 1 + Side 2 + Side 3 + Side 4 = ${side} + ${side} + ${side} + ${side}.
              </div>
              <div class="dg-math-step">
                <strong>Shortcut:</strong> Adding the same number 4 times is equal to multiplying by 4!<br>
                <strong>Perimeter = 4 × Side = 4 × ${side} m</strong>
              </div>
            </div>
          </div>

          <div class="dg-answer-box">
            <h4 class="dg-panel-heading" style="margin-bottom:4px;">3. Calculate Square Perimeter</h4>
            <p style="margin:0; font-size:13px; color:var(--dg-text-muted);">Total fencing required for a square of side ${side} m:</p>
            <div class="dg-answer-input-row">
              <input type="number" id="dgPeriSqAns" class="dg-num-input" placeholder="e.g. 20" step="any">
              <span class="dg-unit-badge">m</span>
              <button class="dg-btn dg-btn-primary" onclick="DreamPerimeterGames.checkSquareFenceAnswer(${expectedP})">Check Fence ✓</button>
            </div>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.showSquareFenceHint()">💡 Hint</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.resetSquareFence()">↺ Reset (Side 5m)</button>
            </div>
            <div id="dgPeriSqFeedback"></div>
          </div>
        </div>
      </div>
    `;
  },

  buildSquareFenceSVG(side, fencedEdges, highlightedEdge) {
    const unit = Math.min(44, Math.floor(290 / Math.max(side, 3)));
    const sizePx = side * unit;
    const padL = 74;
    const padT = 50;
    const svgW = padL + sizePx + 74;
    const svgH = padT + sizePx + 54;

    const drawSide = (id, x1, y1, x2, y2, lx, ly) => {
      const built = fencedEdges.has(id);
      const isActive = highlightedEdge === id;
      const strokeColor = isActive ? '#38bdf8' : (built ? '#f59e0b' : '#64748b');
      return `
        <g class="dg-fence-hit" onclick="DreamPerimeterGames.toggleSquareEdge('${id}')">
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="24" />
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
            stroke="${strokeColor}" stroke-width="${isActive || built ? 9 : 4}"
            stroke-dasharray="${built || isActive ? 'none' : '8,6'}" stroke-linecap="round" />
          <rect x="${lx - 32}" y="${ly - 12}" width="64" height="22" rx="6" fill="${isActive ? '#0284c7' : (built ? '#b45309' : '#1e293b')}" stroke="#fbbf24" stroke-width="${isActive ? 2 : 1}" />
          <text x="${lx}" y="${ly + 3}" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">${built ? '✓ ' : ''}${side} m</text>
        </g>
      `;
    };

    return `
      <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Square Boundary Challenge">
        <rect x="${padL}" y="${padT}" width="${sizePx}" height="${sizePx}" fill="rgba(16, 185, 129, 0.24)" rx="4" />
        <text x="${padL + sizePx / 2}" y="${padT + sizePx / 2 + 5}" text-anchor="middle" fill="#86efac" font-size="14" font-weight="800">🌻 Square Plot</text>

        ${drawSide('s1', padL, padT, padL + sizePx, padT, padL + sizePx / 2, padT - 20)}
        ${drawSide('s2', padL + sizePx, padT, padL + sizePx, padT + sizePx, padL + sizePx + 40, padT + sizePx / 2)}
        ${drawSide('s3', padL, padT + sizePx, padL + sizePx, padT + sizePx, padL + sizePx / 2, padT + sizePx + 24)}
        ${drawSide('s4', padL, padT, padL, padT + sizePx, padL - 40, padT + sizePx / 2)}
      </svg>
    `;
  },

  toggleSquareEdge(id) {
    if (this.square.fencedEdges.has(id)) this.square.fencedEdges.delete(id);
    else {
      this.square.fencedEdges.add(id);
      DreamRewards.playFence();
    }
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareFence(container);
  },

  animateSquareSequence() {
    const seq = ['s1', 's2', 's3', 's4'];
    this.square.fencedEdges.clear();
    seq.forEach((id, idx) => {
      setTimeout(() => {
        this.square.highlightedEdge = id;
        this.square.fencedEdges.add(id);
        DreamRewards.playFence();
        const container = document.getElementById('dgActiveGameContainer');
        if (container) this.renderSquareFence(container);
        if (idx === 3) {
          setTimeout(() => {
            this.square.highlightedEdge = null;
            if (container) this.renderSquareFence(container);
          }, 400);
        }
      }, idx * 320);
    });
  },

  clearSquareFence() {
    this.square.fencedEdges.clear();
    this.square.highlightedEdge = null;
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareFence(container);
  },

  updateSquareFenceSide() {
    const s = Math.max(1, Math.min(12, Math.floor(Number(document.getElementById('dgPeriSqSide').value) || 1)));
    this.square.side = s;
    this.square.fencedEdges.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareFence(container);
  },

  resetSquareFence() {
    this.square.side = 5;
    this.square.fencedEdges.clear();
    this.square.highlightedEdge = null;
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderSquareFence(container);
  },

  showSquareFenceHint() {
    const fb = document.getElementById('dgPeriSqFeedback');
    if (fb) {
      fb.innerHTML = `<div class="dg-feedback-banner hint">💡 Hint: Each of the 4 sides is ${this.square.side} m long. Multiply 4 × ${this.square.side}!</div>`;
    }
  },

  checkSquareFenceAnswer(expectedP) {
    const inp = document.getElementById('dgPeriSqAns');
    const fb = document.getElementById('dgPeriSqFeedback');
    const val = Number(inp ? inp.value : NaN);
    if (!Number.isFinite(val)) {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Please enter a numeric perimeter value in metres (m).</div>`;
      return;
    }
    if (DreamGeometry.nearlyEqual(val, expectedP)) {
      this.square.fencedEdges = new Set(['s1', 's2', 's3', 's4']);
      const newly = DreamGardenApp.markGameComplete('peri_square', { points: 50, coins: 20, stars: 3 });
      const container = document.getElementById('dgActiveGameContainer');
      if (container) this.renderSquareFence(container);
      const fbNew = document.getElementById('dgPeriSqFeedback');
      const badgeNote = newly.length ? ` 🏅 Badge Unlocked: ${newly.map(b => b.title).join(', ')}!` : '';
      if (fbNew) {
        fbNew.innerHTML = `<div class="dg-feedback-banner success dg-animate-pop">🎉 Exact! Perimeter = 4 × ${this.square.side} = <strong>${DreamGeometry.formatPerimeter(expectedP)}</strong>! All 4 equal boundary walls built! (+50 pts, +20 coins)${badgeNote}</div>`;
      }
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error dg-shake-error">Try again! Square Perimeter = 4 × Side = 4 × ${this.square.side}.</div>`;
    }
  },

  // =========================================================================
  // PERIMETER GAME 3: TRIANGLE FENCE MISSION (Initial 5m, 5m, 6m -> P = 16m)
  // =========================================================================
  renderTriangleFence(container) {
    const { sideA, sideB, sideC, fencedEdges } = this.tri;
    const isValid = DreamGeometry.isValidTriangle(sideA, sideB, sideC);
    const isEquil = DreamGeometry.isEquilateral(sideA, sideB, sideC);
    const expectedP = isValid ? DreamGeometry.trianglePerimeter(sideA, sideB, sideC) : 0;

    let builtLen = 0;
    if (isValid) {
      if (fencedEdges.has('A')) builtLen += sideA;
      if (fencedEdges.has('B')) builtLen += sideB;
      if (fencedEdges.has('C')) builtLen += sideC;
    }

    container.innerHTML = `
      <div class="dg-mission-banner">
        <div>
          <span class="dg-diff-badge">PERIMETER GAME 3 • TRIANGLE FENCE MISSION</span>
          <p class="dg-mission-story">
            🔺 <strong>Mission:</strong> Fence around a triangular flower bed! Click each of the three sides (Side A, Side B, Side C) to build the fence and add their lengths together.
          </p>
        </div>
        <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenApp.openConceptLesson('peri_tri', true)">
          📖 Learn Again
        </button>
      </div>

      <div class="dg-arena-grid">
        <div class="dg-stage-card">
          <div class="dg-plot-viewport">
            ${this.buildTriangleFenceSVG(sideA, sideB, sideC, fencedEdges, isValid)}
          </div>
          <div class="dg-stage-toolbar">
            <span class="dg-meter-pill">Fenced So Far: <strong>${DreamGeometry.formatPerimeter(builtLen)}</strong></span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm dg-btn-primary" ${isValid ? '' : 'disabled'} onclick="DreamPerimeterGames.animateTriFence()">🔨 Fence All 3 Sides</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.clearTriFence()">🧹 Clear</button>
            </div>
          </div>
        </div>

        <div class="dg-panel-card">
          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">1. Change the Three Triangle Sides</h4>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field">
                <label for="dgTriSideA">Side A (m)</label>
                <input type="number" id="dgTriSideA" class="dg-num-input" min="1" max="15" step="0.5" value="${sideA}" oninput="DreamPerimeterGames.updateTriFenceSides()">
              </div>
              <div class="dg-input-field">
                <label for="dgTriSideB">Side B (m)</label>
                <input type="number" id="dgTriSideB" class="dg-num-input" min="1" max="15" step="0.5" value="${sideB}" oninput="DreamPerimeterGames.updateTriFenceSides()">
              </div>
              <div class="dg-input-field">
                <label for="dgTriSideC">Side C (Base, m)</label>
                <input type="number" id="dgTriSideC" class="dg-num-input" min="1" max="15" step="0.5" value="${sideC}" oninput="DreamPerimeterGames.updateTriFenceSides()">
              </div>
            </div>
            ${!isValid ? `
              <div class="dg-feedback-banner error" style="margin-top:10px;">
                ⚠️ Invalid Triangle! The sum of any two sides must be strictly greater than the third side (Triangle Inequality Rule: ${sideA} + ${sideB} must be &gt; ${sideC}).
              </div>
            ` : ''}
          </div>

          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">2. Triangle Perimeter Rule</h4>
            <div class="dg-math-steps">
              <div class="dg-math-step">
                <strong>General Formula (Always True):</strong> Perimeter = Side A + Side B + Side C
              </div>
              <div class="dg-math-step">
                ${isEquil
                  ? `<strong>Special Case (Equilateral Triangle):</strong> All three sides equal ${sideA} m, so you can also use <strong>3 × Side = 3 × ${sideA} m</strong>!`
                  : `<strong>Important:</strong> Because these sides (${sideA} m, ${sideB} m, ${sideC} m) are not all equal, NEVER use "3 × side" — always add all three sides individually!`}
              </div>
            </div>
          </div>

          <div class="dg-answer-box">
            <h4 class="dg-panel-heading" style="margin-bottom:4px;">3. Total Fencing Required</h4>
            <p style="margin:0; font-size:13px; color:var(--dg-text-muted);">Calculate Perimeter = ${sideA} + ${sideB} + ${sideC} = ?</p>
            <div class="dg-answer-input-row">
              <input type="number" id="dgPeriTriAns" class="dg-num-input" placeholder="e.g. 16" step="any" ${isValid ? '' : 'disabled'}>
              <span class="dg-unit-badge">m</span>
              <button class="dg-btn dg-btn-primary" ${isValid ? '' : 'disabled'} onclick="DreamPerimeterGames.checkTriFenceAnswer(${expectedP})">Verify Fence ✓</button>
            </div>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.showTriFenceHint()">💡 Hint</button>
              <button class="dg-btn dg-btn-sm" onclick="DreamPerimeterGames.resetTriFence()">↺ Reset (5, 5, 6)</button>
            </div>
            <div id="dgPeriTriFeedback"></div>
          </div>
        </div>
      </div>
    `;
  },

  buildTriangleFenceSVG(a, b, c, fencedEdges, isValid) {
    if (!isValid) {
      return `
        <svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="380" height="220" rx="14" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" stroke-dasharray="6,6" stroke-width="2" />
          <text x="210" y="118" text-anchor="middle" fill="#f43f5e" font-size="16" font-weight="800">⚠️ Sides (${a}m, ${b}m, ${c}m) cannot close a triangle!</text>
          <text x="210" y="148" text-anchor="middle" fill="#cbd5e1" font-size="13">Try increasing the shorter sides so any two sides &gt; third side.</text>
        </svg>
      `;
    }

    const geom = DreamGeometry.computeTriangleVertexFromSides(a, b, c);
    // Normalize coordinates cleanly into SVG viewBox 500x310
    const minX = Math.min(0, geom.x);
    const maxX = Math.max(c, geom.x);
    const spanX = Math.max(2, maxX - minX);
    const spanY = Math.max(2, geom.h);
    const scale = Math.min(340 / spanX, 195 / spanY);

    const offX = 85 - minX * scale + (340 - spanX * scale) / 2;
    const baseY = 250;

    const pLeft = { x: offX, y: baseY };
    const pRight = { x: offX + c * scale, y: baseY };
    const pApex = { x: offX + geom.x * scale, y: baseY - geom.h * scale };

    const drawSeg = (id, p1, p2, labelStr, nx, ny) => {
      const built = fencedEdges.has(id);
      const mx = (p1.x + p2.x) / 2 + nx;
      const my = (p1.y + p2.y) / 2 + ny;
      return `
        <g class="dg-fence-hit" onclick="DreamPerimeterGames.toggleTriEdge('${id}')">
          <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="transparent" stroke-width="26" />
          <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}"
            stroke="${built ? '#f59e0b' : '#64748b'}"
            stroke-width="${built ? 9 : 4}"
            stroke-dasharray="${built ? 'none' : '8,6'}" stroke-linecap="round" />
          <rect x="${mx - 42}" y="${my - 12}" width="84" height="22" rx="6" fill="${built ? '#b45309' : '#1e293b'}" stroke="#fbbf24" stroke-width="1.4" />
          <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">${built ? '✓ ' : ''}${id}: ${labelStr}</text>
        </g>
      `;
    };

    return `
      <svg viewBox="0 0 500 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle Fence Mission">
        <polygon points="${pLeft.x},${pLeft.y} ${pRight.x},${pRight.y} ${pApex.x},${pApex.y}"
          fill="rgba(16, 185, 129, 0.25)" />
        <text x="${(pLeft.x + pRight.x + pApex.x) / 3}" y="${(pLeft.y + pRight.y + pApex.y) / 3 + 6}" text-anchor="middle" fill="#86efac" font-size="15">🌷🌹🌼</text>

        ${drawSeg('A', pLeft, pApex, `${a} m`, -34, -8)}
        ${drawSeg('B', pApex, pRight, `${b} m`, 34, -8)}
        ${drawSeg('C', pLeft, pRight, `${c} m`, 0, 26)}
      </svg>
    `;
  },

  toggleTriEdge(id) {
    if (this.tri.fencedEdges.has(id)) this.tri.fencedEdges.delete(id);
    else {
      this.tri.fencedEdges.add(id);
      DreamRewards.playFence();
    }
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderTriangleFence(container);
  },

  animateTriFence() {
    this.tri.fencedEdges.clear();
    ['A', 'B', 'C'].forEach((id, idx) => {
      setTimeout(() => {
        this.tri.fencedEdges.add(id);
        DreamRewards.playFence();
        const container = document.getElementById('dgActiveGameContainer');
        if (container) this.renderTriangleFence(container);
      }, idx * 240);
    });
  },

  clearTriFence() {
    this.tri.fencedEdges.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderTriangleFence(container);
  },

  updateTriFenceSides() {
    this.tri.sideA = Math.max(0.5, Number(document.getElementById('dgTriSideA').value) || 1);
    this.tri.sideB = Math.max(0.5, Number(document.getElementById('dgTriSideB').value) || 1);
    this.tri.sideC = Math.max(0.5, Number(document.getElementById('dgTriSideC').value) || 1);
    this.tri.fencedEdges.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderTriangleFence(container);
  },

  resetTriFence() {
    this.tri.sideA = 5;
    this.tri.sideB = 5;
    this.tri.sideC = 6;
    this.tri.fencedEdges.clear();
    const container = document.getElementById('dgActiveGameContainer');
    if (container) this.renderTriangleFence(container);
  },

  showTriFenceHint() {
    const fb = document.getElementById('dgPeriTriFeedback');
    if (fb) {
      fb.innerHTML = `<div class="dg-feedback-banner hint">💡 Hint: Walk along all three boundary edges and sum them: ${this.tri.sideA} + ${this.tri.sideB} + ${this.tri.sideC}.</div>`;
    }
  },

  checkTriFenceAnswer(expectedP) {
    const inp = document.getElementById('dgPeriTriAns');
    const fb = document.getElementById('dgPeriTriFeedback');
    const val = Number(inp ? inp.value : NaN);
    if (!Number.isFinite(val)) {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Please enter a numeric perimeter value in metres (m).</div>`;
      return;
    }
    if (DreamGeometry.nearlyEqual(val, expectedP)) {
      this.tri.fencedEdges = new Set(['A', 'B', 'C']);
      const newly = DreamGardenApp.markGameComplete('peri_tri', { points: 60, coins: 25, stars: 3 });
      const container = document.getElementById('dgActiveGameContainer');
      if (container) this.renderTriangleFence(container);
      const fbNew = document.getElementById('dgPeriTriFeedback');
      const badgeNote = newly.length ? ` 🏅 Badge Unlocked: ${newly.map(b => b.title).join(', ')}!` : '';
      if (fbNew) {
        fbNew.innerHTML = `<div class="dg-feedback-banner success dg-animate-pop">🎉 Fantastic! Perimeter = ${this.tri.sideA} + ${this.tri.sideB} + ${this.tri.sideC} = <strong>${DreamGeometry.formatPerimeter(expectedP)}</strong>! Triangular garden securely fenced! (+60 pts, +25 coins)${badgeNote}</div>`;
      }
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error dg-shake-error">Not quite! Add all 3 sides: ${this.tri.sideA} + ${this.tri.sideB} + ${this.tri.sideC}.</div>`;
    }
  }
};

window.DreamPerimeterGames = DreamPerimeterGames;
