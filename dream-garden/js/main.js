/**
 * DREAM GARDEN — main.js
 * Master Adventure Controller: Welcome Screen, Lush Garden World, Inventory,
 * Contextual Object Math Inspector, 5-Level Missions, Shop & Creative Mode
 */

const DreamGardenApp = {
  state: null,
  rootEl: null,
  currentScreen: 'welcome', // 'welcome' | 'world'
  mode: 'mission', // 'mission' | 'creative'
  selectedToolId: null,
  dragInventoryItemId: null,
  pendingRotation: false,
  selectedPlacedUid: null,
  placementAlert: null,

  init(mountSelector = '#dreamGardenAppRoot') {
    this.rootEl = document.querySelector(mountSelector);
    if (!this.rootEl) return;
    this.state = DreamStorage.load();
    this.renderBaseShell();
    this.showWelcome();
  },

  renderBaseShell() {
    this.rootEl.innerHTML = `
      <div class="dg-adventure-shell">
        <div id="dgAdventureStage"></div>
      </div>
      <div id="dgModalSlot"></div>
    `;
  },

  updateHUD() {
    // Compatibility hook called by parent EduVerse app.js
    if (this.currentScreen === 'world') this.updateTopBar();
  },

  getCurrentGarden() {
    if (this.mode === 'creative') return this.state.creativeGarden;
    return DreamMissions.session ? DreamMissions.session.garden : this.state.creativeGarden;
  },

  isCreativeUnlocked() {
    return this.state.creativeUnlocked || this.state.teacherUnlock || (this.state.completedLevels || []).includes(5);
  },

  isLevelUnlocked(lvlNum) {
    if (this.state.teacherUnlock) return true;
    return lvlNum <= (this.state.unlockedLevel || 1);
  },

  // =========================================================================
  // SCREEN 1: WELCOME TO DREAM GARDEN!
  // =========================================================================
  showWelcome() {
    this.currentScreen = 'welcome';
    const stage = document.getElementById('dgAdventureStage');
    if (!stage) return;

    const s = this.state;
    const totalStars = DreamRewards.totalStars(s);
    const hasProgress = s.hasStarted || (s.completedLevels && s.completedLevels.length > 0);
    const continueLvl = Math.min(5, s.unlockedLevel || 1);

    stage.innerHTML = `
      <section class="dg-welcome-hero dg-animate-fade-up">
        <!-- Subtle Animated Garden Environment Elements -->
        <div class="dg-hero-ambient" aria-hidden="true">
          <span class="dg-butterfly dg-hb1">🦋</span>
          <span class="dg-butterfly dg-hb2">🦋</span>
          <span class="dg-leaf dg-hl1">🍃</span>
          <span class="dg-leaf dg-hl2">🌸</span>
          <span class="dg-leaf dg-hl3">🌼</span>
        </div>

        <div class="dg-hero-content">
          <div class="dg-hero-pill">🌿 Interactive Garden-Building Maths Adventure • Class 6</div>
          <h1 class="dg-hero-title">Welcome to Dream Garden!</h1>
          <p class="dg-hero-subtitle">
            "Design your own magical garden. Solve challenges, unlock beautiful decorations, and become a Master Garden Designer!"
          </p>

          <div class="dg-hero-actions">
            ${hasProgress ? `
              <button class="dg-btn dg-btn-primary dg-btn-lg dg-pulse-ready" onclick="DreamGardenApp.continueJourney()">
                🌸 Continue Journey (Level ${continueLvl})
              </button>
              <button class="dg-btn dg-btn-cyan dg-btn-lg" onclick="DreamGardenApp.startMission(1)">
                🌱 Play From Level 1
              </button>
            ` : `
              <button class="dg-btn dg-btn-primary dg-btn-lg dg-pulse-ready" onclick="DreamGardenApp.startMission(1)">
                🌱 Play Game
              </button>
            `}
            <button class="dg-btn dg-btn-lg" onclick="DreamGardenApp.openHowToPlay()">
              📖 How to Play
            </button>
            <button class="dg-btn dg-btn-lg" onclick="DreamGardenApp.toggleSound()">
              ${s.soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
            </button>
          </div>

          <div class="dg-hero-stats-strip">
            <span class="dg-stat-pill stars">⭐ ${totalStars} / 15 Stars</span>
            <span class="dg-stat-pill coins">🪙 ${s.coins} Garden Coins</span>
            <span class="dg-stat-pill level">🗺️ ${(s.completedLevels || []).length} / 5 Missions</span>
            <span class="dg-stat-pill points">🏅 ${(s.badges || []).length} / 5 Badges</span>
          </div>
        </div>

        <div class="dg-hero-scene">
          <svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lush Dream Garden Preview">
            <defs>
              <linearGradient id="dgGrassGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#22c55e" />
                <stop offset="100%" stop-color="#15803d" />
              </linearGradient>
            </defs>
            <!-- Lawn Base -->
            <rect x="14" y="16" width="332" height="248" rx="22" fill="url(#dgGrassGrad)" stroke="#fbbf24" stroke-width="5" />
            <!-- Cobblestone path -->
            <rect x="155" y="180" width="50" height="78" rx="8" fill="#cbd5e1" opacity="0.85" />
            <circle cx="180" cy="205" r="10" fill="#94a3b8" />
            <circle cx="180" cy="235" r="10" fill="#94a3b8" />
            <!-- Rectangular Flower Bed -->
            <rect x="34" y="38" width="128" height="84" rx="10" fill="#78350f" stroke="#d97706" stroke-width="3" />
            <text x="98" y="88" text-anchor="middle" font-size="26">🌷🌸🌻</text>
            <!-- Pond -->
            <rect x="210" y="38" width="110" height="84" rx="22" fill="#0284c7" stroke="#7dd3fc" stroke-width="3" />
            <circle cx="242" cy="68" r="10" fill="#22c55e" />
            <text x="275" y="92" text-anchor="middle" font-size="24">🪷🐟</text>
            <!-- Triangular Flower Bed -->
            <polygon points="34,232 138,232 86,150" fill="#831843" stroke="#f472b6" stroke-width="3" stroke-linejoin="round" />
            <text x="86" y="214" text-anchor="middle" font-size="20">🌺</text>
            <!-- Trees & Bench -->
            <text x="295" y="182" text-anchor="middle" font-size="36">🌳</text>
            <text x="255" y="230" text-anchor="middle" font-size="28">🪑</text>
            <text x="320" y="232" text-anchor="middle" font-size="24">🏮</text>
          </svg>
        </div>
      </section>
    `;
  },

  continueJourney() {
    const nextLvl = Math.min(5, this.state.unlockedLevel || 1);
    if ((this.state.completedLevels || []).includes(5) && this.state.creativeUnlocked) {
      this.openCreativeMode();
    } else {
      this.startMission(nextLvl);
    }
  },

  startMission(levelNum) {
    if (!this.isLevelUnlocked(levelNum)) {
      DreamRewards.playError();
      return;
    }
    this.state.hasStarted = true;
    this.state.currentMissionLevel = levelNum;
    DreamStorage.save(this.state);

    this.mode = 'mission';
    this.currentScreen = 'world';
    this.selectedToolId = null;
    this.selectedPlacedUid = null;
    this.pendingRotation = false;
    this.placementAlert = null;
    DreamMissions.session = DreamMissions.createSession(levelNum);
    this.renderWorldScreen();
  },

  openCreativeMode() {
    if (!this.isCreativeUnlocked()) {
      DreamRewards.playError();
      return;
    }
    this.state.hasStarted = true;
    DreamStorage.save(this.state);

    this.mode = 'creative';
    this.currentScreen = 'world';
    this.selectedToolId = null;
    this.selectedPlacedUid = null;
    this.pendingRotation = false;
    this.placementAlert = null;
    this.renderWorldScreen();
  },

  // =========================================================================
  // SCREEN 2: MAIN GARDEN WORLD
  // =========================================================================
  renderWorldScreen() {
    const stage = document.getElementById('dgAdventureStage');
    if (!stage) return;

    stage.innerHTML = `
      <div class="dg-world-topbar" id="dgWorldTopBar"></div>
      <div class="dg-world-dimstrip" id="dgWorldDimStrip"></div>
      <div id="dgPlacementAlertSlot"></div>

      <div class="dg-world-main-layout">
        <!-- PROMINENT CENTRAL LUSH GARDEN CANVAS + INVENTORY -->
        <div class="dg-world-center-col">
          <div id="dgCanvasContainer"></div>
          <div id="dgInventoryDock"></div>
        </div>

        <!-- COMPACT RIGHT SIDEBAR: CURRENT MISSION/CREATIVE + CONTEXTUAL OBJECT MATH -->
        <div class="dg-world-side-col">
          <div id="dgSideMissionSlot"></div>
          <div id="dgSideInspectorSlot"></div>
        </div>
      </div>
    `;

    this.refreshAllWorkspace();
  },

  refreshAllWorkspace() {
    if (this.currentScreen !== 'world') return;
    this.updateTopBar();
    this.renderDimStrip();
    this.renderAlertSlot();
    this.refreshCanvasOnly();
    this.renderInventoryDock();
    this.renderSidePanels();
  },

  updateTopBar() {
    const bar = document.getElementById('dgWorldTopBar');
    if (!bar) return;
    const s = this.state;
    const totalStars = DreamRewards.totalStars(s);
    const creativeOpen = this.isCreativeUnlocked();

    bar.innerHTML = `
      <div class="dg-topbar-left">
        <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.showWelcome()">🏡 Home</button>
        <div class="dg-level-pills">
          ${DreamMissions.LEVELS.map(l => {
            const unlocked = this.isLevelUnlocked(l.num);
            const active = this.mode === 'mission' && DreamMissions.session?.levelNum === l.num;
            const stars = s.levelStars[l.num] || 0;
            return `
              <button class="dg-lvl-pill ${active ? 'active' : ''} ${stars > 0 ? 'done' : ''}"
                ${unlocked ? '' : 'disabled'}
                onclick="DreamGardenApp.startMission(${l.num})"
                title="${l.title}">
                L${l.num} ${stars > 0 ? '★' : (unlocked ? '' : '🔒')}
              </button>
            `;
          }).join('')}
          <button class="dg-lvl-pill creative ${this.mode === 'creative' ? 'active' : ''}"
            ${creativeOpen ? '' : 'disabled'}
            onclick="DreamGardenApp.openCreativeMode()"
            title="Design freely after completing Levels 1–5">
            🎨 Creative ${creativeOpen ? '' : '🔒'}
          </button>
        </div>
      </div>

      <div class="dg-topbar-right">
        <span class="dg-stat-pill stars">⭐ ${totalStars}</span>
        <span class="dg-stat-pill coins">🪙 ${s.coins}</span>
        <button class="dg-btn dg-btn-sm dg-btn-amber" onclick="DreamGardenApp.openShopModal()">🛍️ Shop</button>
        <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.openBadgesModal()">🏅 ${s.badges.length}/5</button>
        <label class="dg-teacher-mini" title="Teacher Unlock: access all 5 missions & Creative Mode">
          <input type="checkbox" ${s.teacherUnlock ? 'checked' : ''} onchange="DreamGardenApp.toggleTeacherUnlock(this.checked)">
          <span>👩‍🏫</span>
        </label>
        <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.toggleSound()">${s.soundEnabled ? '🔊' : '🔇'}</button>
      </div>
    `;
  },

  renderDimStrip() {
    const el = document.getElementById('dgWorldDimStrip');
    if (!el) return;
    const garden = this.getCurrentGarden();
    const b = DreamGardenCanvas.getGardenBounds(garden);
    const canEditDims = (this.mode === 'creative') ||
      (this.mode === 'mission' && (DreamMissions.session?.levelNum === 1 || DreamMissions.session?.levelNum === 2));

    el.innerHTML = `
      <div class="dg-dim-metrics">
        <span class="dg-metric-chip">📏 Length: <strong>${b.length} m</strong></span>
        <span class="dg-metric-chip">📐 Breadth: <strong>${b.breadth} m</strong></span>
        <span class="dg-metric-chip area">🟩 Total Area: <strong>${b.totalArea} m²</strong></span>
        <span class="dg-metric-chip free">🌿 Available Cells: <strong>${b.remainingArea} / ${b.totalArea}</strong></span>
        <span class="dg-metric-chip peri">🪵 Boundary: <strong>${b.perimeter} m</strong></span>
      </div>

      ${canEditDims ? `
        <div class="dg-dim-editors">
          <label>L: <input type="number" min="4" max="14" value="${b.length}" class="dg-mini-input"
            onchange="DreamGardenApp.updateGardenDimensions(this.value, null)"></label>
          <label>B: <input type="number" min="4" max="10" value="${b.breadth}" class="dg-mini-input"
            onchange="DreamGardenApp.updateGardenDimensions(null, this.value)"></label>
        </div>
      ` : ''}
    `;
  },

  renderAlertSlot() {
    const slot = document.getElementById('dgPlacementAlertSlot');
    if (!slot) return;
    slot.innerHTML = this.placementAlert
      ? `<div class="dg-feedback-banner error" style="margin-bottom:10px;">⚠️ ${this.placementAlert}</div>`
      : '';
  },

  refreshCanvasOnly() {
    const container = document.getElementById('dgCanvasContainer');
    if (!container) return;
    const garden = this.getCurrentGarden();
    const ses = this.mode === 'mission' ? DreamMissions.session : null;
    const fencedEdges = this.mode === 'creative'
      ? (garden.fenceBuilt ? ['top', 'right', 'bottom', 'left'] : [])
      : (ses ? ses.fencedEdges : []);

    DreamGardenCanvas.render(container, {
      garden,
      selectedUid: this.selectedPlacedUid,
      activeToolId: this.selectedToolId,
      fencedEdges,
      highlightEdge: ses ? ses.highlightEdge : null,
      highlightEmptyGrass: ses ? ses.highlightEmptyGrass : false,
      showTriangleGuides: (ses && ses.levelNum === 3) || (this.mode === 'creative')
    });
  },

  renderInventoryDock() {
    const dock = document.getElementById('dgInventoryDock');
    if (!dock) return;

    // Show mission-relevant items or full catalog in Creative Mode
    const allIds = Object.keys(DreamCatalog.ITEMS);
    const unlockedIds = allIds.filter(id => DreamCatalog.isUnlocked(id, this.state));
    const lockedIds = allIds.filter(id => !DreamCatalog.isUnlocked(id, this.state));

    dock.innerHTML = `
      <div class="dg-inventory-card">
        <div class="dg-inv-header">
          <div>
            <strong>🧰 Garden Decoration Inventory</strong>
            <span class="dg-inv-sub">Drag onto the grass or tap an item then tap the grid!</span>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            ${this.selectedToolId && DreamCatalog.ITEMS[this.selectedToolId]?.rotatable ? `
              <button class="dg-btn dg-btn-sm dg-btn-amber" onclick="DreamGardenApp.togglePendingRotate()">↻ Rotate Next</button>
            ` : ''}
            ${this.selectedToolId ? `
              <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.selectTool(null)">✕ Cancel Selection</button>
            ` : ''}
          </div>
        </div>

        <div class="dg-inv-scroll">
          ${unlockedIds.map(id => {
            const it = DreamCatalog.ITEMS[id];
            const active = this.selectedToolId === id;
            const area = it.shape === 'triangle' ? DreamGeometry.triangleArea(it.w, it.h) : DreamGeometry.rectangleArea(it.w, it.h);
            const wShow = (active && this.pendingRotation && it.rotatable) ? it.h : it.w;
            const hShow = (active && this.pendingRotation && it.rotatable) ? it.w : it.h;
            return `
              <div class="dg-inv-item ${active ? 'active' : ''}"
                draggable="true"
                ondragstart="DreamGardenApp.onInvDragStart(event, '${id}')"
                onclick="DreamGardenApp.selectTool('${id}')"
                title="${it.desc}">
                <span class="dg-inv-emoji">${it.icon}</span>
                <span class="dg-inv-name">${it.name}</span>
                <span class="dg-inv-size">${wShow}×${hShow} (${area} m²)</span>
              </div>
            `;
          }).join('')}

          ${lockedIds.map(id => {
            const it = DreamCatalog.ITEMS[id];
            return `
              <div class="dg-inv-item locked" onclick="DreamGardenApp.openShopModal()" title="Unlock in Garden Shop for ${it.cost} coins">
                <span class="dg-inv-emoji">🔒</span>
                <span class="dg-inv-name">${it.name}</span>
                <span class="dg-inv-size">🪙 ${it.cost} Coins</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  renderSidePanels() {
    const missionSlot = document.getElementById('dgSideMissionSlot');
    const inspectorSlot = document.getElementById('dgSideInspectorSlot');
    if (missionSlot) {
      if (this.mode === 'mission') {
        DreamMissions.renderMissionPanel(missionSlot);
      } else {
        this.renderCreativeControlCard(missionSlot);
      }
    }
    if (inspectorSlot) {
      this.renderContextualInspector(inspectorSlot);
    }
  },

  renderCreativeControlCard(container) {
    const garden = this.state.creativeGarden;
    const b = DreamGardenCanvas.getGardenBounds(garden);
    container.innerHTML = `
      <div class="dg-mission-card">
        <div class="dg-mission-head">
          <span class="dg-mission-lvl-badge" style="background:var(--dg-green-soft); color:var(--dg-green);">🎨 CREATIVE STUDIO</span>
          <span class="dg-formula-chip">${b.length} m × ${b.breadth} m</span>
        </div>
        <h3 class="dg-mission-title">Free Garden Sandbox</h3>
        <p class="dg-mission-story">Experiment freely with layouts, themes, unlocked shop decorations &amp; fencing!</p>

        <div class="dg-overview-grid-mini">
          <div class="dg-mini-stat"><span>OCCUPIED</span><strong>${b.occupiedArea} m²</strong></div>
          <div class="dg-mini-stat"><span>REMAINING</span><strong style="color:var(--dg-cyan);">${b.remainingArea} m²</strong></div>
          <div class="dg-mini-stat"><span>PERIMETER</span><strong style="color:var(--dg-amber);">${b.perimeter} m</strong></div>
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
          <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamGardenApp.toggleCreativeFence()">
            ${garden.fenceBuilt ? '🪵 Remove Fence' : `🪵 Build Fence (${b.perimeter} m)`}
          </button>
          <button class="dg-btn dg-btn-amber dg-btn-sm" onclick="DreamGardenApp.openShopModal()">🎨 Garden Themes</button>
          <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.resetCreativeGarden()">↺ Reset Plot</button>
        </div>
      </div>
    `;
  },

  renderContextualInspector(container) {
    const garden = this.getCurrentGarden();
    const sel = (garden.items || []).find(it => it.uid === this.selectedPlacedUid);

    if (!sel) {
      container.innerHTML = `
        <div class="dg-inspector-card empty">
          <span style="font-size:20px;">🔍</span>
          <p style="margin:4px 0 0 0; font-size:12.5px; color:var(--dg-text-muted);">
            <strong>Tip:</strong> Click any placed object on the garden to inspect its Dimensions &amp; Area, rotate it, or remove it!
          </p>
        </div>
      `;
      return;
    }

    const def = DreamCatalog.ITEMS[sel.id];
    const isTri = def.shape === 'triangle';
    const area = DreamCatalog.getItemArea(sel);

    container.innerHTML = `
      <div class="dg-inspector-card dg-animate-pop">
        <div class="dg-insp-header">
          <span>${def.icon} <strong>${def.name} Area</strong></span>
          <div style="display:flex; gap:6px;">
            ${def.rotatable ? `<button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.rotatePlacedItem('${sel.uid}')" title="Rotate 90°">↻ Rotate</button>` : ''}
            <button class="dg-btn dg-btn-sm" style="color:#f43f5e;" onclick="DreamGardenApp.removePlacedItem('${sel.uid}')" title="Remove">🗑</button>
          </div>
        </div>

        <div class="dg-insp-math">
          ${isTri ? `
            <div>Base = <strong>${sel.w} m</strong> &nbsp;|&nbsp; Perp. Height = <strong>${sel.h} m</strong></div>
            <div class="dg-insp-formula">Area = ½ × Base × Height</div>
            <div class="dg-insp-result">Area = ½ × ${sel.w} × ${sel.h} = <strong>${area} m²</strong></div>
          ` : `
            <div>Length = <strong>${sel.w} m</strong> &nbsp;|&nbsp; ${sel.w === sel.h ? 'Side' : 'Breadth'} = <strong>${sel.h} m</strong></div>
            <div class="dg-insp-formula">${sel.w === sel.h ? 'Area = Side × Side' : 'Area = Length × Breadth'}</div>
            <div class="dg-insp-result">Area = ${sel.w} × ${sel.h} = <strong>${area} m²</strong></div>
          `}
          <div class="dg-insp-note">Space occupied = <strong>${area} square metres</strong> (highlighted in gold on the grid!)</div>
        </div>

        ${isTri ? `
          <div class="dg-tri-resize-row">
            <label>Base (m): <input type="number" min="2" max="10" value="${sel.w}" class="dg-mini-input"
              onchange="DreamGardenApp.resizePlacedTriangle('${sel.uid}', this.value, null)"></label>
            <label>Height (m): <input type="number" min="2" max="8" value="${sel.h}" class="dg-mini-input"
              onchange="DreamGardenApp.resizePlacedTriangle('${sel.uid}', null, this.value)"></label>
          </div>
        ` : ''}
      </div>
    `;
  },

  // =========================================================================
  // GAMEPLAY INTERACTIONS: PLACE, MOVE, ROTATE, RESIZE, REMOVE
  // =========================================================================
  selectTool(id) {
    this.selectedToolId = (this.selectedToolId === id) ? null : id;
    this.pendingRotation = false;
    this.placementAlert = null;
    this.refreshAllWorkspace();
  },

  togglePendingRotate() {
    this.pendingRotation = !this.pendingRotation;
    this.renderInventoryDock();
    this.refreshCanvasOnly();
  },

  onInvDragStart(e, id) {
    this.dragInventoryItemId = id;
    this.selectedToolId = id;
    e.dataTransfer.setData('text/plain', id);
  },

  quickPlace(itemId) {
    const def = DreamCatalog.ITEMS[itemId];
    if (!def) return;
    const garden = this.getCurrentGarden();
    const spot = DreamGardenCanvas.findFirstAvailableSpot(garden, def.w, def.h);
    if (!spot) {
      DreamRewards.playError();
      this.placementAlert = `No empty ${def.w}×${def.h} grass space left! Try removing an item or resizing.`;
      this.renderAlertSlot();
      return;
    }
    this.tryPlaceItemAt(itemId, spot.x, spot.y);
  },

  tryPlaceItemAt(itemId, gx, gy) {
    const def = DreamCatalog.ITEMS[itemId];
    if (!def) return;
    const garden = this.getCurrentGarden();
    const w = (this.pendingRotation && def.rotatable) ? def.h : def.w;
    const h = (this.pendingRotation && def.rotatable) ? def.w : def.h;

    const check = DreamGardenCanvas.canPlaceRect(garden, gx, gy, w, h);
    if (!check.ok) {
      DreamRewards.playError();
      this.placementAlert = check.reason;
      this.renderAlertSlot();
      return;
    }

    const uid = 'obj_' + Date.now() + '_' + Math.floor(Math.random() * 999);
    garden.items.push({ uid, id: itemId, x: gx, y: gy, w, h });
    this.selectedPlacedUid = uid;
    this.placementAlert = null;
    DreamRewards.playPlace();

    if (this.mode === 'creative') {
      DreamRewards.evaluateBadges(this.state);
      DreamStorage.save(this.state);
    }
    this.refreshAllWorkspace();
  },

  tryMovePlacedItem(uid, nx, ny) {
    const garden = this.getCurrentGarden();
    const item = (garden.items || []).find(i => i.uid === uid);
    if (!item) return;

    if (nx === item.x && ny === item.y) {
      this.refreshAllWorkspace();
      return;
    }

    const check = DreamGardenCanvas.canPlaceRect(garden, nx, ny, item.w, item.h, uid);
    if (!check.ok) {
      DreamRewards.playError();
      this.placementAlert = check.reason;
      this.renderAlertSlot();
      return;
    }

    item.x = nx;
    item.y = ny;
    this.placementAlert = null;
    DreamRewards.playPlace();
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshAllWorkspace();
  },

  selectPlacedItem(uid) {
    this.selectedPlacedUid = uid;
    this.placementAlert = null;
    this.refreshCanvasOnly();
    const inspectorSlot = document.getElementById('dgSideInspectorSlot');
    if (inspectorSlot) this.renderContextualInspector(inspectorSlot);
  },

  rotatePlacedItem(uid) {
    const garden = this.getCurrentGarden();
    const item = (garden.items || []).find(i => i.uid === uid);
    if (!item || item.w === item.h) return;

    const check = DreamGardenCanvas.canPlaceRect(garden, item.x, item.y, item.h, item.w, uid);
    if (!check.ok) {
      DreamRewards.playError();
      this.placementAlert = 'Not enough open space here to rotate! Move to an open area first.';
      this.renderAlertSlot();
      return;
    }

    const oldW = item.w;
    item.w = item.h;
    item.h = oldW;
    this.placementAlert = null;
    DreamRewards.playPlace();
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshAllWorkspace();
  },

  resizePlacedTriangle(uid, newBase, newHeight) {
    const garden = this.getCurrentGarden();
    const item = (garden.items || []).find(i => i.uid === uid);
    if (!item) return;
    const nw = newBase ? Math.max(2, Math.min(10, Math.floor(Number(newBase)))) : item.w;
    const nh = newHeight ? Math.max(2, Math.min(8, Math.floor(Number(newHeight)))) : item.h;

    const check = DreamGardenCanvas.canPlaceRect(garden, item.x, item.y, nw, nh, uid);
    if (!check.ok) {
      DreamRewards.playError();
      this.placementAlert = check.reason;
      this.renderAlertSlot();
      return;
    }
    item.w = nw;
    item.h = nh;
    this.placementAlert = null;
    DreamRewards.playPlace();
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshAllWorkspace();
  },

  removePlacedItem(uid) {
    const garden = this.getCurrentGarden();
    garden.items = (garden.items || []).filter(i => i.uid !== uid);
    if (this.selectedPlacedUid === uid) this.selectedPlacedUid = null;
    this.placementAlert = null;
    DreamRewards.playRemove();
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshAllWorkspace();
  },

  updateGardenDimensions(newLen, newBre) {
    const garden = this.getCurrentGarden();
    let l = newLen ? Math.max(4, Math.min(14, Math.floor(Number(newLen)))) : garden.length;
    let b = newBre ? Math.max(4, Math.min(10, Math.floor(Number(newBre)))) : garden.breadth;

    if (this.mode === 'mission' && DreamMissions.session?.levelNum === 2) {
      // Keep square garden equal sides automatically!
      const side = newLen ? l : b;
      l = side;
      b = side;
    }

    // Check if existing objects still fit inside new dimensions
    const fits = (garden.items || []).every(it => it.x + it.w <= l && it.y + it.h <= b);
    if (!fits) {
      DreamRewards.playError();
      this.placementAlert = 'Remove or move placed objects inside the smaller boundary before shrinking the garden!';
      this.renderAlertSlot();
      this.renderDimStrip();
      return;
    }

    garden.length = l;
    garden.breadth = b;
    this.placementAlert = null;
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshAllWorkspace();
  },

  onFenceEdgeClicked(edge) {
    if (this.mode === 'mission' && DreamMissions.session?.levelNum === 4) {
      DreamMissions.session.highlightEdge = edge;
      DreamRewards.playFence();
      this.refreshCanvasOnly();
      return true;
    }
    return false;
  },

  toggleCreativeFence() {
    this.state.creativeGarden.fenceBuilt = !this.state.creativeGarden.fenceBuilt;
    DreamRewards.playFence();
    DreamStorage.save(this.state);
    this.refreshAllWorkspace();
  },

  resetCreativeGarden() {
    this.state.creativeGarden = DreamStorage.getDefaultState().creativeGarden;
    this.selectedPlacedUid = null;
    DreamStorage.save(this.state);
    this.refreshAllWorkspace();
  },

  // =========================================================================
  // SETTINGS, SHOP, BADGES & HOW TO PLAY MODALS
  // =========================================================================
  toggleSound() {
    this.state.soundEnabled = !this.state.soundEnabled;
    DreamStorage.save(this.state);
    if (this.currentScreen === 'welcome') this.showWelcome();
    else this.updateTopBar();
  },

  toggleTeacherUnlock(checked) {
    this.state.teacherUnlock = !!checked;
    DreamStorage.save(this.state);
    this.refreshAllWorkspace();
  },

  openHowToPlay() {
    const slot = document.getElementById('dgModalSlot');
    if (!slot) return;
    slot.innerHTML = `
      <div class="dg-modal-overlay" onclick="if(event.target===this) DreamGardenApp.closeModal()">
        <div class="dg-modal-box dg-animate-pop">
          <div class="dg-modal-header">
            <h3>📖 How to Play Dream Garden</h3>
            <button class="dg-modal-close" onclick="DreamGardenApp.closeModal()">&times;</button>
          </div>
          <ol class="dg-guide-list">
            <li><strong>Build Real Gardens:</strong> Set your garden's Length &amp; Breadth. Every grid square on the lawn is <strong>1 square metre (1 m²)</strong>.</li>
            <li><strong>Drag or Tap Decorations:</strong> Drag flower beds, ponds, benches, trees &amp; paths onto the grass (or tap an item then tap the grid!).</li>
            <li><strong>Learn Area &amp; Perimeter Naturally:</strong> Click any placed object to watch its occupied square metres light up on the grass! When building fences, trace the outer boundary in linear metres (<code>m</code>).</li>
            <li><strong>Earn Stars &amp; Unlock Rewards:</strong> Solve Missions 1–5 to earn Stars &amp; Garden Coins, unlock rare trees/fountains in the <strong>Garden Shop</strong>, and unlock <strong>Creative Mode</strong>!</li>
          </ol>
          <button class="dg-btn dg-btn-primary" style="width:100%;" onclick="DreamGardenApp.closeModal()">Let's Start Building! 🌱</button>
        </div>
      </div>
    `;
  },

  openShopModal() {
    const slot = document.getElementById('dgModalSlot');
    if (!slot) return;
    const s = this.state;
    const shopItems = Object.values(DreamCatalog.ITEMS).filter(i => i.cost > 0);
    const themes = Object.values(DreamCatalog.THEMES);

    slot.innerHTML = `
      <div class="dg-modal-overlay" onclick="if(event.target===this) DreamGardenApp.closeModal()">
        <div class="dg-modal-box dg-animate-pop">
          <div class="dg-modal-header">
            <h3>🛍️ Dream Garden Shop &amp; Themes</h3>
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="dg-stat-pill coins">🪙 ${s.coins} Coins</span>
              <button class="dg-modal-close" onclick="DreamGardenApp.closeModal()">&times;</button>
            </div>
          </div>

          <h4 style="margin:0 0 8px 0; font-size:13px; color:var(--dg-cyan);">SPECIAL DECORATIONS</h4>
          <div class="dg-shop-grid">
            ${shopItems.map(it => {
              const owned = s.unlockedShopItems.includes(it.id) || s.teacherUnlock;
              const area = DreamGeometry.rectangleArea(it.w, it.h);
              return `
                <div class="dg-shop-card ${owned ? 'owned' : ''}">
                  <div style="font-size:26px;">${it.icon}</div>
                  <strong>${it.name}</strong>
                  <span style="font-size:11.5px; color:var(--dg-text-muted);">${it.w}×${it.h} (${area} m²)</span>
                  ${owned
                    ? `<span class="dg-owned-tag">✓ Unlocked</span>`
                    : `<button class="dg-btn dg-btn-amber dg-btn-sm" ${s.coins < it.cost ? 'disabled' : ''} onclick="DreamGardenApp.buyShopItem('${it.id}', ${it.cost})">Unlock 🪙 ${it.cost}</button>`}
                </div>
              `;
            }).join('')}
          </div>

          <h4 style="margin:16px 0 8px 0; font-size:13px; color:var(--dg-green);">GARDEN GRASS THEMES</h4>
          <div class="dg-shop-grid">
            ${themes.map(th => {
              const owned = s.unlockedThemes.includes(th.id) || s.teacherUnlock;
              const active = s.activeTheme === th.id;
              return `
                <div class="dg-shop-card ${active ? 'owned' : ''}">
                  <div style="width:36px; height:22px; border-radius:6px; background:${th.grassA}; border:2px solid ${th.accent}; margin:0 auto;"></div>
                  <strong>${th.name}</strong>
                  ${active
                    ? `<span class="dg-owned-tag">★ Active</span>`
                    : (owned
                      ? `<button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamGardenApp.activateTheme('${th.id}')">Apply</button>`
                      : `<button class="dg-btn dg-btn-amber dg-btn-sm" ${s.coins < th.cost ? 'disabled' : ''} onclick="DreamGardenApp.buyTheme('${th.id}', ${th.cost})">Unlock 🪙 ${th.cost}</button>`)}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  },

  buyShopItem(id, cost) {
    if (this.state.coins < cost) return;
    this.state.coins -= cost;
    if (!this.state.unlockedShopItems.includes(id)) this.state.unlockedShopItems.push(id);
    DreamRewards.playCoin();
    DreamStorage.save(this.state);
    this.openShopModal();
    this.refreshAllWorkspace();
  },

  buyTheme(id, cost) {
    if (this.state.coins < cost) return;
    this.state.coins -= cost;
    if (!this.state.unlockedThemes.includes(id)) this.state.unlockedThemes.push(id);
    this.state.activeTheme = id;
    DreamRewards.playCoin();
    DreamStorage.save(this.state);
    this.openShopModal();
    this.refreshAllWorkspace();
  },

  activateTheme(id) {
    this.state.activeTheme = id;
    DreamStorage.save(this.state);
    this.openShopModal();
    this.refreshAllWorkspace();
  },

  openBadgesModal() {
    const slot = document.getElementById('dgModalSlot');
    if (!slot) return;
    const s = this.state;
    const stars = DreamRewards.totalStars(s);

    slot.innerHTML = `
      <div class="dg-modal-overlay" onclick="if(event.target===this) DreamGardenApp.closeModal()">
        <div class="dg-modal-box dg-animate-pop">
          <div class="dg-modal-header">
            <h3>🏆 Master Gardener Progress &amp; Badges</h3>
            <button class="dg-modal-close" onclick="DreamGardenApp.closeModal()">&times;</button>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
            <span class="dg-stat-pill stars">⭐ ${stars} / 15 Stars</span>
            <span class="dg-stat-pill coins">🪙 ${s.coins} Coins</span>
            <span class="dg-stat-pill level">🗺️ ${(s.completedLevels || []).length} / 5 Missions</span>
          </div>
          <div class="dg-badges-grid">
            ${DreamRewards.BADGES.map(b => {
              const earned = (s.badges || []).includes(b.id);
              return `
                <div class="dg-badge-card ${earned ? 'earned' : ''}">
                  <span class="dg-badge-icon">${b.icon}</span>
                  <div>
                    <strong style="display:block; font-size:14px;">${b.title} ${earned ? '✓' : '🔒'}</strong>
                    <span style="font-size:12px; color:var(--dg-text-muted);">${b.desc}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div style="display:flex; justify-content:space-between; margin-top:16px;">
            <button class="dg-btn dg-btn-sm" style="color:#f43f5e;" onclick="DreamGardenApp.confirmResetAll()">↺ Reset Adventure</button>
            <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamGardenApp.closeModal()">Done</button>
          </div>
        </div>
      </div>
    `;
  },

  confirmResetAll() {
    if (confirm('Reset all Dream Garden adventure stars, coins, shop unlocks & layouts?')) {
      this.state = DreamStorage.resetAll();
      this.closeModal();
      this.showWelcome();
    }
  },

  closeModal() {
    const slot = document.getElementById('dgModalSlot');
    if (slot) slot.innerHTML = '';
  }
};

window.DreamGardenApp = DreamGardenApp;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('dg-standalone')) {
      DreamGardenApp.init('#dreamGardenAppRoot');
    }
  });
} else if (document.body.classList.contains('dg-standalone')) {
  DreamGardenApp.init('#dreamGardenAppRoot');
}
