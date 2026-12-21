/**
 * DREAM GARDEN WORLD — main.js
 * Full-Screen Green Game Engine: Welcome Meadow, Floating Wooden Signboard,
 * Mascot Speech Reactions, Contextual Math Popover, Collapsible Bottom Inventory & Creative Mode
 */

const DreamWorld = {
  state: null,
  rootEl: null,
  screen: 'welcome', // 'welcome' | 'world'
  mode: 'mission',   // 'mission' | 'creative'
  activeToolId: null,
  dragToolId: null,
  pendingRotate: false,
  selectedUid: null,
  showContextMath: false,
  signCollapsed: false,
  dockCollapsed: false,
  creativeSpeech: null,

  init(selector = '#dg') {
    this.rootEl = document.querySelector(selector);
    if (!this.rootEl) return;
    this.state = DreamStorage.load();
    this.applyThemeClass();
    this.renderWelcome();
  },

  applyThemeClass() {
    if (!this.rootEl) return;
    this.rootEl.className = '';
    const th = DreamCatalog.THEMES[this.state.activeTheme];
    if (th && th.cls) this.rootEl.classList.add(th.cls);
  },

  getGarden() {
    if (this.mode === 'creative') return this.state.creativeGarden;
    return DreamMissions.session ? DreamMissions.session.garden : this.state.creativeGarden;
  },

  isLevelOpen(n) {
    return this.state.teacherUnlock || n <= (this.state.unlockedLevel || 1);
  },

  isCreativeOpen() {
    return this.state.teacherUnlock || this.state.creativeUnlocked || (this.state.completedLevels || []).includes(5);
  },

  exitToEduVerse() {
    if (window.app && typeof app.openChapter === 'function') {
      app.openChapter('Chapter 6: Perimeter and Area');
    }
  },

  // =========================================================================
  // 1. FULL-SCREEN WELCOME SCREEN
  // =========================================================================
  renderWelcome() {
    this.screen = 'welcome';
    this.applyThemeClass();
    const s = this.state;
    const stars = DreamRewards.totalStars(s);
    const hasProgress = s.hasStarted || (s.completedLevels && s.completedLevels.length > 0);
    const nextLvl = Math.min(5, s.unlockedLevel || 1);
    const isEmbedded = !!(window.app && typeof app.openChapter === 'function');

    this.rootEl.innerHTML = `
      ${DreamGardenWorld.renderSceneryHTML()}

      <header class="dg-hud">
        <div class="dg-hud-group">
          ${isEmbedded ? `<button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.exitToEduVerse()">&larr; EduVerse</button>` : ''}
          <span class="dg-hud-pill prog">🌿 Dream Garden</span>
        </div>
        <div class="dg-hud-group">
          <span class="dg-hud-pill stars">⭐ ${stars} / 15</span>
          <span class="dg-hud-pill coins">🪙 ${s.coins}</span>
          <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.toggleSound()">${s.soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}</button>
        </div>
      </header>

      <main class="dg-welcome-stage">
        <div class="dg-welcome-signboard dg-pop">
          <div style="font-size:44px; margin-bottom:4px;" class="dg-bob">🌻🏡🦋</div>
          <h1 class="dg-welcome-title">Welcome to Dream Garden!</h1>
          <p class="dg-welcome-sub">
            Design your own magical garden. Solve challenges, unlock beautiful decorations, and become a Master Garden Designer!
          </p>

          <div class="dg-welcome-actions">
            ${hasProgress ? `
              <button class="dg-btn-lg" onclick="DreamWorld.continueJourney()">🌸 Continue Journey (Lv ${nextLvl})</button>
              <button class="dg-btn-gold dg-btn-lg" onclick="DreamWorld.startLevel(1)">🌱 Play From Lv 1</button>
            ` : `
              <button class="dg-btn-lg" onclick="DreamWorld.startLevel(1)">🌱 Play Game</button>
            `}
            <button class="dg-btn-cream dg-btn-lg" onclick="DreamWorld.openHowToPlay()">📖 How to Play</button>
          </div>

          <div class="dg-welcome-progress">
            <span class="dg-hud-pill prog">🗺️ ${(s.completedLevels || []).length}/5 Missions</span>
            <span class="dg-hud-pill stars">⭐ ${stars} Stars</span>
            <span class="dg-hud-pill coins">🪙 ${s.coins} Coins</span>
            <span class="dg-hud-pill">🏅 ${(s.badges || []).length}/5 Badges</span>
          </div>
        </div>
      </main>
      <div id="dgModalSlot"></div>
    `;
  },

  continueJourney() {
    const nextLvl = Math.min(5, this.state.unlockedLevel || 1);
    if ((this.state.completedLevels || []).includes(5) && this.state.creativeUnlocked) this.openCreative();
    else this.startLevel(nextLvl);
  },

  startLevel(n) {
    if (!this.isLevelOpen(n)) { DreamRewards.playError(); return; }
    this.state.hasStarted = true;
    DreamStorage.save(this.state);
    this.mode = 'mission';
    this.screen = 'world';
    this.selectedUid = null;
    this.showContextMath = false;
    this.activeToolId = null;
    this.signCollapsed = false;
    DreamMissions.session = DreamMissions.startSession(n);
    this.renderWorldShell();
  },

  openCreative() {
    if (!this.isCreativeOpen()) { DreamRewards.playError(); return; }
    this.state.hasStarted = true;
    DreamStorage.save(this.state);
    this.mode = 'creative';
    this.screen = 'world';
    this.selectedUid = null;
    this.showContextMath = false;
    this.activeToolId = null;
    this.signCollapsed = false;
    this.creativeSpeech = { mood: 'normal', text: '🎨 Creative Meadow unlocked! Place any unlocked trees, ponds, benches & flowers freely!' };
    this.renderWorldShell();
  },

  // =========================================================================
  // 2. FULL-SCREEN GREEN GARDEN WORLD
  // =========================================================================
  renderWorldShell() {
    this.applyThemeClass();
    this.rootEl.innerHTML = `
      ${DreamGardenWorld.renderSceneryHTML()}
      <header class="dg-hud" id="dgWorldHUD"></header>
      <div class="dg-world-viewport">
        <div class="dg-lawn-arena">
          <aside class="dg-left-rail ${this.signCollapsed ? 'collapsed' : ''}" id="dgLeftRail">
            <div id="dgSignboardSlot"></div>
          </aside>
          <div class="dg-garden-workspace">
            <div id="dgLawnSlot"></div>
            <div class="dg-meadow-tools">
              <button class="dg-btn-cream dg-btn-sm" onclick="DreamGardenWorld.setZoom(-0.15)" title="Zoom Out">➖</button>
              <button class="dg-btn-cream dg-btn-sm" onclick="DreamGardenWorld.resetZoom()" title="Reset Zoom">Fit</button>
              <button class="dg-btn-cream dg-btn-sm" onclick="DreamGardenWorld.setZoom(0.15)" title="Zoom In">➕</button>
            </div>
          </div>
        </div>
        <div id="dgBottomDockSlot"></div>
      </div>
      <div id="dgModalSlot"></div>
    `;
    this.refreshWorld();
  },

  refreshWorld() {
    if (this.screen !== 'world') return;
    this.renderHUD();
    this.renderSignboard();
    this.renderContextMath();
    this.refreshLawn();
    this.renderMascot();
    this.renderBottomDock();
  },

  renderHUD() {
    const hud = document.getElementById('dgWorldHUD');
    if (!hud) return;
    const s = this.state;
    const stars = DreamRewards.totalStars(s);
    const isEmbedded = !!(window.app && typeof app.openChapter === 'function');

    hud.innerHTML = `
      <div class="dg-hud-group">
        ${isEmbedded ? `<button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.exitToEduVerse()">&larr; EduVerse</button>` : ''}
        <button class="dg-btn-wood dg-btn-sm" onclick="DreamWorld.renderWelcome()">🏡 Home</button>
        <div class="dg-lvl-dots">
          ${DreamMissions.LEVELS.map(l => {
            const open = this.isLevelOpen(l.num);
            const active = this.mode === 'mission' && DreamMissions.session?.levelNum === l.num;
            const done = (s.completedLevels || []).includes(l.num);
            return `<button class="dg-lvl-chip ${active ? 'active' : ''} ${done ? 'done' : ''}" ${open ? '' : 'disabled'} onclick="DreamWorld.startLevel(${l.num})">Lv${l.num}${done ? '✓' : (open ? '' : '🔒')}</button>`;
          }).join('')}
          <button class="dg-lvl-chip ${this.mode === 'creative' ? 'active' : ''}" ${this.isCreativeOpen() ? '' : 'disabled'} onclick="DreamWorld.openCreative()">🎨${this.isCreativeOpen() ? '' : '🔒'}</button>
        </div>
      </div>

      <div class="dg-hud-group">
        <span class="dg-hud-pill stars">⭐ ${stars}</span>
        <span class="dg-hud-pill coins">🪙 ${s.coins}</span>
        <span class="dg-hud-pill prog">${(s.completedLevels || []).length}/5</span>
        <button class="dg-btn-gold dg-btn-sm" onclick="DreamWorld.openShop()">🛍️ Shop</button>
        <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.openBadges()">🏅 ${s.badges.length}/5</button>
        <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.toggleTeacher()" title="Teacher Unlock">${s.teacherUnlock ? '👩‍🏫 ON' : '👩‍🏫'}</button>
        <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.toggleSound()">${s.soundEnabled ? '🔊' : '🔇'}</button>
      </div>
    `;
  },

  renderSignboard() {
    const rail = document.getElementById('dgLeftRail');
    if (rail) rail.classList.toggle('collapsed', !!this.signCollapsed);
    const slot = document.getElementById('dgSignboardSlot');
    if (!slot) return;
    if (this.mode === 'mission') {
      slot.innerHTML = DreamMissions.renderSignboardHTML(this.signCollapsed);
      return;
    }

    // Creative Mode Compact Wood Signboard (with integrated mascot feedback & object inspector)
    const g = this.state.creativeGarden;
    const b = DreamGardenWorld.getStats(g);
    if (this.signCollapsed) {
      slot.innerHTML = `
        <div class="dg-wood-signboard collapsed dg-pop">
          <div class="dg-sign-header">
            <span class="dg-sign-badge">🎨 Creative Garden</span>
            <button class="dg-btn-wood dg-btn-sm" onclick="DreamWorld.toggleSignboard()">📜 Controls</button>
          </div>
        </div>
      `;
      return;
    }
    slot.innerHTML = `
      <aside class="dg-wood-signboard dg-pop">
        <div class="dg-sign-header">
          <span class="dg-sign-badge">🎨 Creative Meadow</span>
          <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.toggleSignboard()" title="Hide guidance panel">➖ Hide</button>
        </div>
        <h4 class="dg-sign-title">Free Garden Sandbox</h4>
        <div id="dgMascotSlot"></div>
        <div class="dg-sign-tasks">
          <div class="dg-task-chip done">🟩 Occupied: <strong>${b.occupiedArea} m²</strong> &nbsp;|&nbsp; Free: <strong>${b.remainingArea} m²</strong></div>
          <div class="dg-task-chip">🪵 Perimeter: <strong>${b.perimeter} m</strong> (${b.length}×${b.breadth})</div>
        </div>
        <div class="dg-inline-form">
          <label style="font-size:12px; font-weight:800;">L:<input type="number" min="4" max="14" value="${b.length}" class="dg-wood-input" style="width:48px;" onchange="DreamWorld.resizeCreative(this.value,null)"></label>
          <label style="font-size:12px; font-weight:800;">B:<input type="number" min="4" max="10" value="${b.breadth}" class="dg-wood-input" style="width:48px;" onchange="DreamWorld.resizeCreative(null,this.value)"></label>
          <button class="dg-btn-gold dg-btn-sm" onclick="DreamWorld.toggleCreativeFence()">${g.fenceBuilt ? '🧹 Unfence' : '🪵 Fence'}</button>
          <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.resetCreative()">↺</button>
        </div>
        <div id="dgContextMathSlot"></div>
      </aside>
    `;
  },

  renderContextMath() {
    const slot = document.getElementById('dgContextMathSlot');
    if (!slot) return;
    if (!this.showContextMath || !this.selectedUid) {
      slot.innerHTML = '';
      return;
    }
    const g = this.getGarden();
    const item = (g.items || []).find(i => i.uid === this.selectedUid);
    if (!item) { slot.innerHTML = ''; return; }
    const def = DreamCatalog.ITEMS[item.id];
    const isTri = def.shape === 'triangle';
    const area = DreamCatalog.areaOf(item);
    const ses = this.mode === 'mission' ? DreamMissions.session : null;
    const hideArea = !!(ses && ses.levelNum === 3 && !ses.triSolved && isTri);
    const askPeri = !!(ses && ses.levelNum === 3 && ses.triSolved && !ses.triPeriSolved && isTri);

    const actionTip = hideArea
      ? 'Adjust B/H or enter ½ × Base × Height above!'
      : askPeri
        ? 'Add all 3 edges above to build the wooden border!'
        : 'Drag item on the grass to move it, rotate, or remove.';

    slot.innerHTML = `
      <div class="dg-context-math-pill dg-pop">
        <div class="dg-ctx-title">
          <span>Selected: ${def.icon} ${def.name}</span>
          <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.dismissContextMath()" title="Close details">✕</button>
        </div>
        <div class="dg-ctx-calc">
          ${isTri ? `
            <div>Base = <strong>${item.w} m</strong> | Height = <strong>${item.h} m</strong></div>
            <div>Step 1 (Rect Box): <strong>${item.w} × ${item.h} = ${item.w * item.h} m²</strong></div>
            <div class="dg-ctx-formula">Formula: Area = ½ × Base × Height</div>
            <div class="dg-ctx-formula">Area = ½ × ${item.w} × ${item.h} = ${hideArea ? '? m²' : `${area} m²`}</div>
            ${askPeri ? `<div class="dg-ctx-formula">Perimeter = ${ses.triSlant} + ${ses.triSlant} + ${item.w} = ? m</div>` : ''}
          ` : `
            <div>${item.w === item.h ? `Side = <strong>${item.w} m</strong> (Square)` : `Length = <strong>${item.w} m</strong> | Breadth = <strong>${item.h} m</strong>`}</div>
            <div class="dg-ctx-formula">Formula: Area = ${item.w === item.h ? 'Side × Side' : 'Length × Breadth'}</div>
            <div class="dg-ctx-formula">Area = ${item.w} × ${item.h} = ${area} m²</div>
          `}
          <div style="margin-top:4px; font-size:0.72rem; color:#475569; font-weight:700;">💡 ${actionTip}</div>
          <div style="margin-top:4px; padding:4px 6px; border-radius:6px; background:#fff7ed; color:#9a3412; font-size:0.7rem; font-weight:700;">
            ${isTri
              ? '⚠️ Remember: Triangle Area is HALF of (Base × Height), while Perimeter sums the 3 outer edges!'
              : (item.w === item.h
                ? '⚠️ Square Rule: Area = Side × Side (m²), Perimeter = 4 × Side (m) — never mix both!'
                : '⚠️ Check Units: Space covered on grass = Length × Breadth (m²); outer fence = 2 × (L + B) m.')}
          </div>
        </div>
        ${isTri ? `
          <div class="dg-inline-form">
            <label style="font-size:11.5px; font-weight:800;">B:<input type="number" min="2" max="${g.length}" value="${item.w}" class="dg-wood-input" style="width:46px;" onchange="DreamWorld.resizeTri('${item.uid}',this.value,null)"></label>
            <label style="font-size:11.5px; font-weight:800;">H:<input type="number" min="2" max="${g.breadth}" value="${item.h}" class="dg-wood-input" style="width:46px;" onchange="DreamWorld.resizeTri('${item.uid}',null,this.value)"></label>
          </div>
        ` : ''}
        <div class="dg-ctx-actions">
          <button class="dg-btn-sm" onclick="DreamWorld.dismissContextMath()">Got it! 👍</button>
          ${def.rotatable ? `<button class="dg-btn-gold dg-btn-sm" onclick="DreamWorld.rotateItem('${item.uid}')">↻ Rotate</button>` : ''}
          <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.removeItem('${item.uid}')">🗑 Remove</button>
        </div>
      </div>
    `;
  },

  refreshLawn() {
    const slot = document.getElementById('dgLawnSlot');
    if (!slot) return;
    const g = this.getGarden();
    const ses = this.mode === 'mission' ? DreamMissions.session : null;
    const fenced = this.mode === 'creative'
      ? (g.fenceBuilt ? ['top', 'right', 'bottom', 'left'] : [])
      : (ses ? ses.fencedEdges : []);

    DreamGardenWorld.renderLawnSVG(slot, {
      garden: g,
      selectedUid: this.selectedUid,
      fencedEdges: fenced,
      highlightEdge: ses ? ses.highlightEdge : null,
      highlightEmptyGrass: ses ? ses.highlightEmptyGrass : false,
      showTriGuides: (ses && ses.levelNum === 3) || this.mode === 'creative',
      triExtra: {
        triSlant: (ses && ses.levelNum === 3 && ses.triSolved) ? ses.triSlant : null,
        triFenced: !!(ses && ses.levelNum === 3 && ses.triPeriSolved)
      },
      celebrationBlooms: ses ? ses.celebrateBlooms : false
    });
  },

  renderMascot() {
    const slot = document.getElementById('dgMascotSlot');
    if (!slot) return;
    const sp = this.mode === 'mission'
      ? (DreamMissions.session?.speech || { mood: 'normal', text: 'Tap or drag decorations onto the sunny lawn!' })
      : (this.creativeSpeech || { mood: 'normal', text: '🎨 Drag & arrange decorations freely across the grass!' });

    slot.innerHTML = `
      <div class="dg-mascot-wrap">
        <div class="dg-mascot-avatar dg-bob" onclick="DreamWorld.toggleSignboard()" title="Sprout the Garden Guide">🧑‍🌾</div>
        <div class="dg-speech-bubble ${sp.mood === 'error' ? 'error' : (sp.mood === 'hint' ? 'hint' : '')}">
          ${sp.text}
        </div>
      </div>
    `;
  },

  renderBottomDock() {
    const slot = document.getElementById('dgBottomDockSlot');
    if (!slot) return;
    const allIds = Object.keys(DreamCatalog.ITEMS);
    const neededList = (this.mode === 'mission') ? DreamMissions.getNeededToolIds() : [];
    const neededSet = new Set(neededList);

    const unlocked = allIds.filter(id => DreamCatalog.isUnlocked(id, this.state));
    // Float mission-needed items to the left front of the dock so kids see them immediately!
    unlocked.sort((a, b) => {
      const aN = neededSet.has(a) ? 0 : 1;
      const bN = neededSet.has(b) ? 0 : 1;
      return aN - bN;
    });
    const locked = allIds.filter(id => !DreamCatalog.isUnlocked(id, this.state));

    if (this.dockCollapsed) {
      slot.innerHTML = `
        <div class="dg-bottom-dock" style="padding:5px 12px;">
          <div class="dg-dock-topbar" style="margin:0;">
            <span class="dg-dock-title">🧰 Garden Inventory (${unlocked.length} ready${neededSet.size ? ` • ✨ ${neededSet.size} needed` : ''})</span>
            <button class="dg-btn-wood dg-btn-sm" onclick="DreamWorld.toggleDock()">▲ Open Items</button>
          </div>
        </div>
      `;
      return;
    }

    const activeDef = this.activeToolId ? DreamCatalog.ITEMS[this.activeToolId] : null;
    const topHint = activeDef
      ? `<span style="color:#15803d;">🎯 Holding ${activeDef.icon} ${activeDef.name} — Click or drag onto grass!</span>`
      : neededSet.size > 0
        ? `<span style="color:#15803d;">✨ Pick a glowing <strong>Need</strong> card below &amp; drag/tap onto grass!</span>`
        : '<span style="font-weight:600; font-size:0.75rem; color:#78350f;">Drag onto grass or tap item then tap grass</span>';

    slot.innerHTML = `
      <div class="dg-bottom-dock">
        <div class="dg-dock-topbar">
          <span class="dg-dock-title">
            🧰 Garden Inventory
            ${topHint}
          </span>
          <div style="display:flex; gap:6px; align-items:center;">
            ${this.activeToolId && DreamCatalog.ITEMS[this.activeToolId]?.rotatable ? `<button class="dg-btn-gold dg-btn-sm" onclick="DreamWorld.toggleRotateNext()">↻ Rotate</button>` : ''}
            ${this.activeToolId ? `<button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.selectTool(null)">✕</button>` : ''}
            <button class="dg-btn-wood dg-btn-sm" onclick="DreamWorld.toggleDock()">▼ Hide</button>
          </div>
        </div>

        <div class="dg-dock-scroll">
          ${unlocked.map(id => {
            const it = DreamCatalog.ITEMS[id];
            const active = this.activeToolId === id;
            const isNeeded = neededSet.has(id);
            const area = it.shape === 'triangle' ? DreamGeometry.triangleArea(it.w, it.h) : DreamGeometry.rectangleArea(it.w, it.h);
            const wShow = (active && this.pendingRotate && it.rotatable) ? it.h : it.w;
            const hShow = (active && this.pendingRotate && it.rotatable) ? it.w : it.h;
            return `
              <div class="dg-inv-card ${active ? 'active' : ''} ${isNeeded ? 'needed' : ''}" draggable="true"
                ondragstart="DreamWorld.onInvDragStart(event, '${id}')"
                ondragend="DreamWorld.onInvDragEnd()"
                ontouchstart="DreamWorld.onInvTouchStart(event, '${id}')"
                ontouchmove="DreamWorld.onInvTouchMove(event)"
                ontouchend="DreamWorld.onInvTouchEnd(event)"
                onclick="DreamWorld.selectTool('${id}')">
                ${isNeeded ? '<span class="dg-need-pill">✨ Need</span>' : ''}
                <span class="ico">${it.icon}</span>
                <span class="nm">${it.name}</span>
                <span class="dim">${it.shape === 'triangle' ? `Base ${wShow}m × H ${hShow}m` : `${wShow}m × ${hShow}m • ${area}m²`}</span>
              </div>
            `;
          }).join('')}

          ${locked.map(id => {
            const it = DreamCatalog.ITEMS[id];
            return `
              <div class="dg-inv-card locked" onclick="DreamWorld.openShop()">
                <span class="ico">🔒</span>
                <span class="nm">${it.name}</span>
                <span class="dim">🪙 ${it.cost} Coins</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  // =========================================================================
  // 3. INTERACTIONS
  // =========================================================================
  toggleSignboard() {
    this.signCollapsed = !this.signCollapsed;
    this.renderSignboard();
    if (!this.signCollapsed) {
      this.renderMascot();
      this.renderContextMath();
    }
  },
  toggleDock() { this.dockCollapsed = !this.dockCollapsed; this.renderBottomDock(); },
  dismissContextMath() { this.showContextMath = false; this.selectedUid = null; this.refreshLawn(); this.renderContextMath(); },

  setSpeech(mood, text) {
    if (this.mode === 'mission' && DreamMissions.session) DreamMissions.session.speech = { mood, text };
    else this.creativeSpeech = { mood, text };
  },

  selectTool(id) {
    if (id && this.mode === 'mission') {
      const def = DreamCatalog.ITEMS[id];
      if (def) {
        const mv = DreamMissions.validatePlacement(id, def.w, def.h);
        if (!mv.ok) {
          DreamRewards.playError();
          this.activeToolId = null;
          this.setSpeech('error', mv.reason);
          this.renderMascot();
          this.renderBottomDock();
          return;
        }
      }
    }
    this.activeToolId = (this.activeToolId === id) ? null : id;
    this.pendingRotate = false;
    this.renderBottomDock();
  },

  toggleRotateNext() {
    this.pendingRotate = !this.pendingRotate;
    this.renderBottomDock();
  },

  onInvDragStart(e, id) {
    this.dragToolId = id;
    this.activeToolId = id;
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'copy';
      e.dataTransfer.setData('text/plain', id);
    }
  },

  onInvDragEnd() {
    this.dragToolId = null;
    DreamGardenWorld.clearGhost();
  },

  onInvTouchStart(e, id) {
    if (!e.touches || !e.touches[0]) return;
    const t = e.touches[0];
    this._touchDrag = { id, startX: t.clientX, startY: t.clientY, active: false, pill: null };
  },

  onInvTouchMove(e) {
    const td = this._touchDrag;
    if (!td || !e.touches || !e.touches[0]) return;
    const t = e.touches[0];
    const dy = td.startY - t.clientY;
    const dx = Math.abs(t.clientX - td.startX);
    // Engage touch-drag only when swiping upward onto the garden lawn (preserving horizontal dock scroll)
    if (!td.active && dy > 16 && dy > dx) {
      td.active = true;
      this.dragToolId = td.id;
      this.activeToolId = td.id;
      const def = DreamCatalog.ITEMS[td.id];
      const pill = document.createElement('div');
      pill.id = 'dgTouchDragPill';
      pill.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;background:rgba(254,243,199,0.95);border:2px solid #78350f;border-radius:12px;padding:6px 10px;font-weight:800;font-size:13px;color:#451a03;box-shadow:0 8px 20px rgba(0,0,0,0.3);transform:translate(-50%,-115%);';
      pill.textContent = `${def ? def.icon : '🌱'} ${def ? def.name : ''}`;
      document.body.appendChild(pill);
      td.pill = pill;
    }
    if (!td.active) return;
    e.preventDefault();
    if (td.pill) {
      td.pill.style.left = t.clientX + 'px';
      td.pill.style.top = t.clientY + 'px';
    }
    const svg = document.getElementById('dgWorldSVG');
    if (svg) {
      const r = svg.getBoundingClientRect();
      if (t.clientX >= r.left && t.clientX <= r.right && t.clientY >= r.top && t.clientY <= r.bottom) {
        DreamGardenWorld.previewToolAtClient(td.id, t.clientX, t.clientY, null, true);
      } else {
        DreamGardenWorld.clearGhost();
      }
    }
  },

  onInvTouchEnd(e) {
    const td = this._touchDrag;
    this._touchDrag = null;
    if (!td) return;
    if (td.pill && td.pill.parentNode) td.pill.parentNode.removeChild(td.pill);
    if (!td.active) return;
    e.preventDefault();
    this.dragToolId = null;
    DreamGardenWorld.clearGhost();
    const t = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0] : null;
    const svg = document.getElementById('dgWorldSVG');
    if (t && svg) {
      const r = svg.getBoundingClientRect();
      if (t.clientX >= r.left && t.clientX <= r.right && t.clientY >= r.top && t.clientY <= r.bottom) {
        const raw = DreamGardenWorld.toGrid(svg, t.clientX, t.clientY);
        this.placeAt(td.id, raw.gx, raw.gy, true);
      }
    }
  },

  quickPlace(id) {
    const def = DreamCatalog.ITEMS[id];
    const g = this.getGarden();
    const spot = DreamGardenWorld.findSpot(g, def.w, def.h);
    if (!spot) {
      DreamRewards.playError();
      this.setSpeech('error', `Not enough empty space for a ${def.w}×${def.h} item!`);
      this.renderMascot();
      return;
    }
    this.placeAt(id, spot.x, spot.y, false);
  },

  placeAt(id, gx, gy, smartSnap = false) {
    const def = DreamCatalog.ITEMS[id];
    if (!def) return;
    const g = this.getGarden();
    const w = (this.pendingRotate && def.rotatable) ? def.h : def.w;
    const h = (this.pendingRotate && def.rotatable) ? def.w : def.h;
    if (this.mode === 'mission') {
      const mv = DreamMissions.validatePlacement(id, w, h);
      if (!mv.ok) {
        DreamRewards.playError();
        this.activeToolId = null;
        this.setSpeech('error', mv.reason);
        this.renderMascot();
        this.renderBottomDock();
        return;
      }
    }
    if (smartSnap) {
      const snapped = DreamGardenWorld.snapPlacement(g, gx, gy, w, h, true);
      gx = snapped.gx;
      gy = snapped.gy;
    }
    const check = DreamGardenWorld.canPlace(g, gx, gy, w, h);
    if (!check.ok) {
      DreamRewards.playError();
      this.setSpeech('error', check.reason);
      this.renderMascot();
      return;
    }

    const uid = 'obj_' + Date.now() + '_' + Math.floor(Math.random() * 999);
    g.items.push({ uid, id, x: gx, y: gy, w, h });
    this.selectedUid = uid;
    this.showContextMath = true;
    const area = DreamCatalog.areaOf({ id, w, h });
    let msg = `🌱 Planted ${def.name}! Look — it glows over ${area} square metres (${w}×${h})!`;
    if (this.mode === 'mission') {
      if (DreamMissions.isItemQuotaSatisfied(id)) {
        this.activeToolId = null;
        this.pendingRotate = false;
      }
      const nextHint = DreamMissions.nextStepSpeechAfterPlace();
      if (nextHint) msg = nextHint;
    }
    this.setSpeech('normal', msg);
    DreamRewards.playPlace();

    if (this.mode === 'creative') {
      DreamRewards.evaluateBadges(this.state);
      DreamStorage.save(this.state);
    }
    this.refreshWorld();
    const ansInput = document.getElementById('dgAns') || document.getElementById('dgAnsRem');
    if (ansInput && window.innerWidth >= 768) ansInput.focus();
  },

  moveObject(uid, nx, ny) {
    const g = this.getGarden();
    const item = (g.items || []).find(i => i.uid === uid);
    if (!item || (item.x === nx && item.y === ny)) return;
    const check = DreamGardenWorld.canPlace(g, nx, ny, item.w, item.h, uid);
    if (!check.ok) {
      DreamRewards.playError();
      this.setSpeech('error', check.reason);
      this.renderMascot();
      return;
    }
    item.x = nx; item.y = ny;
    DreamRewards.playPlace();
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshWorld();
  },

  selectObject(uid) {
    this.selectedUid = uid;
    this.showContextMath = !!uid;
    if (uid && this.signCollapsed) {
      this.signCollapsed = false;
      this.renderSignboard();
      this.renderMascot();
    }
    this.refreshLawn();
    this.renderContextMath();
    if (uid) {
      const ctxEl = document.getElementById('dgContextMathSlot');
      if (ctxEl) ctxEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  },

  rotateItem(uid) {
    const g = this.getGarden();
    const item = (g.items || []).find(i => i.uid === uid);
    if (!item || item.w === item.h) return;
    const check = DreamGardenWorld.canPlace(g, item.x, item.y, item.h, item.w, uid);
    if (!check.ok) {
      DreamRewards.playError();
      this.setSpeech('error', 'No empty grass room to rotate here — drag it to an open spot first!');
      this.renderMascot();
      return;
    }
    const oldW = item.w; item.w = item.h; item.h = oldW;
    DreamRewards.playPlace();
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshWorld();
  },

  resizeTri(uid, nb, nh) {
    const g = this.getGarden();
    const item = (g.items || []).find(i => i.uid === uid);
    if (!item) return;
    const w = nb ? Math.max(2, Math.min(g.length, Math.floor(Number(nb)))) : item.w;
    const h = nh ? Math.max(2, Math.min(g.breadth, Math.floor(Number(nh)))) : item.h;
    let nx = item.x, ny = item.y;
    let check = DreamGardenWorld.canPlace(g, nx, ny, w, h, uid);
    if (!check.ok) {
      const snapped = DreamGardenWorld.snapPlacement(g, nx, ny, w, h, false, uid);
      if (DreamGardenWorld.canPlace(g, snapped.gx, snapped.gy, w, h, uid).ok) {
        nx = snapped.gx; ny = snapped.gy; check = { ok: true };
      } else {
        const spot = DreamGardenWorld.findSpot(g, w, h, uid);
        if (spot) { nx = spot.x; ny = spot.y; check = { ok: true }; }
      }
    }
    if (!check.ok) {
      DreamRewards.playError();
      this.setSpeech('error', check.reason);
      this.renderMascot();
      return;
    }
    item.x = nx; item.y = ny;
    item.w = w; item.h = h;
    DreamRewards.playPlace();
    if (this.mode === 'mission') {
      const nextHint = DreamMissions.nextStepSpeechAfterPlace();
      if (nextHint) this.setSpeech('normal', nextHint);
    }
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshWorld();
    const ansInput = document.getElementById('dgAns');
    if (ansInput && window.innerWidth >= 768) ansInput.focus();
  },

  removeItem(uid) {
    const g = this.getGarden();
    g.items = (g.items || []).filter(i => i.uid !== uid);
    this.selectedUid = null;
    this.showContextMath = false;
    DreamRewards.playRemove();
    if (this.mode === 'mission') {
      const nextHint = DreamMissions.nextStepSpeechAfterPlace();
      if (nextHint) this.setSpeech('normal', nextHint);
    }
    if (this.mode === 'creative') DreamStorage.save(this.state);
    this.refreshWorld();
  },

  onFenceClicked(edge) {
    if (this.mode === 'mission' && DreamMissions.session?.levelNum === 4) {
      DreamMissions.session.highlightEdge = edge;
      const g = this.getGarden();
      const sideLen = (edge === 'top' || edge === 'bottom') ? g.length : g.breadth;
      const labelMap = { top: 'Top', bottom: 'Bottom', left: 'Left', right: 'Right' };
      DreamMissions.session.speech = {
        mood: 'normal',
        text: `🪵 ${labelMap[edge] || edge} boundary = ${sideLen} m! Walk all 4 sides: ${g.length} + ${g.breadth} + ${g.length} + ${g.breadth}.`
      };
      DreamRewards.playFence();
      this.refreshLawn();
      this.renderMascot();
      return true;
    }
    return false;
  },

  resizeCreative(nl, nb) {
    const g = this.state.creativeGarden;
    const l = nl ? Math.max(4, Math.min(14, Math.floor(Number(nl)))) : g.length;
    const b = nb ? Math.max(4, Math.min(10, Math.floor(Number(nb)))) : g.breadth;
    if (!(g.items || []).every(it => it.x + it.w <= l && it.y + it.h <= b)) {
      DreamRewards.playError();
      this.setSpeech('error', 'Move items inward before shrinking the garden boundary!');
      this.renderMascot();
      this.renderSignboard();
      return;
    }
    g.length = l; g.breadth = b;
    DreamStorage.save(this.state);
    this.refreshWorld();
  },

  toggleCreativeFence() {
    this.state.creativeGarden.fenceBuilt = !this.state.creativeGarden.fenceBuilt;
    DreamRewards.playFence();
    DreamStorage.save(this.state);
    this.refreshWorld();
  },

  resetCreative() {
    this.state.creativeGarden = DreamStorage.def().creativeGarden;
    this.selectedUid = null;
    this.showContextMath = false;
    DreamStorage.save(this.state);
    this.refreshWorld();
  },

  // =========================================================================
  // 4. SETTINGS, SHOP, BADGES & HOW TO PLAY
  // =========================================================================
  toggleSound() {
    this.state.soundEnabled = !this.state.soundEnabled;
    DreamStorage.save(this.state);
    if (this.screen === 'welcome') this.renderWelcome();
    else this.renderHUD();
  },

  toggleTeacher() {
    this.state.teacherUnlock = !this.state.teacherUnlock;
    DreamStorage.save(this.state);
    this.refreshWorld();
  },

  openHowToPlay() {
    const slot = document.getElementById('dgModalSlot');
    if (!slot) return;
    slot.innerHTML = `
      <div class="dg-modal-bg" onclick="if(event.target===this) DreamWorld.closeModal()">
        <div class="dg-parchment-modal dg-pop">
          <div class="dg-modal-head">
            <h3>📖 How to Play Dream Garden</h3>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.closeModal()">✕</button>
          </div>
          <ol style="text-align:left; line-height:1.6; padding-left:20px; font-size:0.92rem;">
            <li><strong>Build &amp; Plant:</strong> Drag flower beds, ponds, benches &amp; trees from the bottom inventory onto the green lawn (or tap an item then tap the grass).</li>
            <li><strong>Inspect Space Used:</strong> Tap any planted decoration to see its glowing squares and discover how <strong>Area = Length × Breadth</strong> works!</li>
            <li><strong>Protect With Fences:</strong> Trace the outside edge in linear metres (<code>m</code>) to build wooden fencing around your garden!</li>
            <li><strong>Unlock Everything:</strong> Earn Stars &amp; Coins to unlock rare decorations, garden themes, badges, and <strong>Creative Mode</strong>!</li>
          </ol>
          <button class="dg-btn-lg" style="width:100%;" onclick="DreamWorld.closeModal()">Let’s Grow! 🌱</button>
        </div>
      </div>
    `;
  },

  openShop() {
    const slot = document.getElementById('dgModalSlot');
    if (!slot) return;
    const s = this.state;
    const items = Object.values(DreamCatalog.ITEMS).filter(i => i.cost > 0);
    const themes = Object.values(DreamCatalog.THEMES);

    slot.innerHTML = `
      <div class="dg-modal-bg" onclick="if(event.target===this) DreamWorld.closeModal()">
        <div class="dg-parchment-modal dg-pop">
          <div class="dg-modal-head">
            <h3>🛍️ Garden Shop</h3>
            <span class="dg-hud-pill coins">🪙 ${s.coins} Coins</span>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.closeModal()">✕</button>
          </div>
          <div class="dg-shop-grid">
            ${items.map(it => {
              const owned = s.unlockedShopItems.includes(it.id) || s.teacherUnlock;
              return `
                <div class="dg-shop-card ${owned ? 'owned' : ''}">
                  <span style="font-size:28px;">${it.icon}</span>
                  <strong>${it.name}</strong>
                  <span style="font-size:11px; color:#64748b;">${it.w}×${it.h} (${it.w * it.h} m²)</span>
                  ${owned ? `<span style="color:#15803d; font-weight:800; font-size:12px;">✓ Owned</span>` : `<button class="dg-btn-gold dg-btn-sm" ${s.coins < it.cost ? 'disabled' : ''} onclick="DreamWorld.buyItem('${it.id}',${it.cost})">🪙 ${it.cost}</button>`}
                </div>
              `;
            }).join('')}
          </div>
          <h4 style="margin:14px 0 8px 0; color:#14532d;">Garden Grass Themes</h4>
          <div class="dg-shop-grid">
            ${themes.map(th => {
              const owned = s.unlockedThemes.includes(th.id) || s.teacherUnlock;
              const active = s.activeTheme === th.id;
              return `
                <div class="dg-shop-card ${active ? 'owned' : ''}">
                  <div style="width:42px; height:22px; border-radius:6px; background:${th.turfA}; border:2px solid ${th.frame};"></div>
                  <strong>${th.name}</strong>
                  ${active ? `<span style="color:#15803d; font-weight:800; font-size:12px;">★ Active</span>`
                    : (owned ? `<button class="dg-btn-sm" onclick="DreamWorld.useTheme('${th.id}')">Apply</button>`
                    : `<button class="dg-btn-gold dg-btn-sm" ${s.coins < th.cost ? 'disabled' : ''} onclick="DreamWorld.buyTheme('${th.id}',${th.cost})">🪙 ${th.cost}</button>`)}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  },

  buyItem(id, cost) {
    if (this.state.coins < cost) return;
    this.state.coins -= cost;
    if (!this.state.unlockedShopItems.includes(id)) this.state.unlockedShopItems.push(id);
    DreamRewards.playCoin();
    DreamStorage.save(this.state);
    this.openShop();
    this.refreshWorld();
  },

  buyTheme(id, cost) {
    if (this.state.coins < cost) return;
    this.state.coins -= cost;
    if (!this.state.unlockedThemes.includes(id)) this.state.unlockedThemes.push(id);
    this.state.activeTheme = id;
    DreamRewards.playCoin();
    DreamStorage.save(this.state);
    this.openShop();
    this.refreshWorld();
  },

  useTheme(id) {
    this.state.activeTheme = id;
    DreamStorage.save(this.state);
    this.openShop();
    this.refreshWorld();
  },

  openBadges() {
    const slot = document.getElementById('dgModalSlot');
    if (!slot) return;
    const s = this.state;
    slot.innerHTML = `
      <div class="dg-modal-bg" onclick="if(event.target===this) DreamWorld.closeModal()">
        <div class="dg-parchment-modal dg-pop">
          <div class="dg-modal-head">
            <h3>🏅 Gardener Badges</h3>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.closeModal()">✕</button>
          </div>
          <div class="dg-badges-grid">
            ${DreamRewards.BADGES.map(b => {
              const on = s.badges.includes(b.id);
              return `
                <div class="dg-badge-tile ${on ? 'earned' : ''}">
                  <span style="font-size:28px;">${b.icon}</span>
                  <div>
                    <strong style="display:block; font-size:13.5px;">${b.title} ${on ? '✓' : '🔒'}</strong>
                    <span style="font-size:11.5px; color:#64748b;">${b.desc}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div style="display:flex; justify-content:space-between; margin-top:14px;">
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.resetProgress()">↺ Reset All</button>
            <button class="dg-btn-sm" onclick="DreamWorld.closeModal()">Done</button>
          </div>
        </div>
      </div>
    `;
  },

  resetProgress() {
    if (confirm('Erase Dream Garden progress & stars?')) {
      this.state = DreamStorage.reset();
      this.closeModal();
      this.renderWelcome();
    }
  },

  closeModal() {
    const slot = document.getElementById('dgModalSlot');
    if (slot) slot.innerHTML = '';
  }
};

window.DreamWorld = DreamWorld;
window.DreamGardenApp = DreamWorld;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => DreamWorld.init('#dg'));
} else {
  DreamWorld.init('#dg');
}
