/**
 * LINES & ANGLES LAB — app.js
 * Unified Controller for NCERT Class 6 Ganita Prakash, Chapter 2 Simulation
 * Layout: Left Learning & Instructions | Center Interactive SVG Workspace | Right Controls
 */

const LinesAnglesLab = {
  mountEl: null,
  activeModId: 'points',
  states: {},
  showLabels: true,
  showGrid: true,
  dragTarget: null,
  dragMoved: false,
  dragStartPos: null,
  animRaf: null,

  getModules() {
    const p1 = window.LAModulesPart1 || {};
    const p2 = window.LAModulesPart2 || {};
    return [
      p1.points,
      p1.segments,
      p1.lines,
      p1.rays,
      p1.formation,
      p1.compare,
      p2.rotating_arms,
      p2.special_angles,
      p2.measure,
      p2.draw_angle,
      p2.figures,
      p2.real_world
    ].filter(Boolean);
  },

  getActiveModule() {
    return this.getModules().find(m => m.id === this.activeModId) || this.getModules()[0];
  },

  getState(mod) {
    if (!this.states[mod.id]) {
      this.states[mod.id] = mod.initState();
    }
    return this.states[mod.id];
  },

  init(selector = '#laMount') {
    this.mountEl = document.querySelector(selector);
    if (!this.mountEl) return;
    if (!this.states[this.activeModId]) {
      const m = this.getActiveModule();
      if (m) this.states[m.id] = m.initState();
    }
    this.renderShell();
  },

  selectModule(id) {
    this.cancelAnim();
    this.activeModId = id;
    const mod = this.getActiveModule();
    if (mod && !this.states[mod.id]) {
      this.states[mod.id] = mod.initState();
    }
    this.renderShell();
  },

  resetCurrentModule() {
    this.cancelAnim();
    const mod = this.getActiveModule();
    if (!mod) return;
    this.states[mod.id] = mod.initState();
    this.renderShell();
  },

  toggleLabels(val) {
    this.showLabels = !!val;
    this.updateWorkspaceOnly();
  },

  toggleGrid(val) {
    this.showGrid = !!val;
    this.updateWorkspaceOnly();
  },

  modAction(name, val) {
    const mod = this.getActiveModule();
    if (!mod || typeof mod.action !== 'function') return;
    const st = this.getState(mod);
    mod.action(st, name, val, this);
    this.renderWorkspaceAndControls();
  },

  cancelAnim() {
    if (this.animRaf) {
      cancelAnimationFrame(this.animRaf);
      this.animRaf = null;
    }
  },

  runCustomAnim(durationMs, onStep) {
    this.cancelAnim();
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / durationMs);
      onStep(p);
      this.updateWorkspaceOnly();
      if (p < 1) {
        this.animRaf = requestAnimationFrame(tick);
      } else {
        this.animRaf = null;
        this.renderWorkspaceAndControls();
      }
    };
    this.animRaf = requestAnimationFrame(tick);
  },

  renderShell() {
    if (!this.mountEl) return;
    const mods = this.getModules();
    const mod = this.getActiveModule();
    if (!mod) return;

    this.mountEl.innerHTML = `
      <div id="laLab">
        <!-- Header -->
        <header class="la-header">
          <div class="la-title-group">
            <div class="la-brand-badge">∠</div>
            <div>
              <h1 class="la-main-title">LINES &amp; ANGLES LAB</h1>
              <p class="la-subtitle">Explore Geometry Through Interactive Simulations</p>
            </div>
          </div>
          <div class="la-header-meta">
            <span class="la-tag">NCERT Class 6 • Ganita Prakash • Chapter 2</span>
          </div>
        </header>

        <!-- 12-Module Tab Bar -->
        <nav class="la-module-nav" aria-label="Lines and Angles Modules">
          ${mods.map(m => `
            <button class="la-mod-tab ${m.id === mod.id ? 'active' : ''}" onclick="LinesAnglesLab.selectModule('${m.id}')">
              <span class="la-mod-num">${m.num}</span>
              <span>${m.shortTitle}</span>
            </button>
          `).join('')}
        </nav>

        <!-- 3-Column Interactive Lab Grid -->
        <div class="la-workspace-grid">
          <!-- LEFT PANEL: Learning & Instructions -->
          <aside class="la-panel la-left-learning" id="laLeftPanel"></aside>

          <!-- CENTER: Interactive Workspace -->
          <section class="la-center-stage">
            <div class="la-stage-topbar">
              <div class="la-live-readout" id="laReadoutRow"></div>
            </div>
            <div class="la-svg-wrap">
              <svg id="laBoardSVG" class="la-svg-board" viewBox="0 0 ${LAGeo.W} ${LAGeo.H}" xmlns="http://www.w3.org/2000/svg"></svg>
            </div>
            <div class="la-stage-footer">
              <span>🎨 Blue: Base / Primary • Orange: Rotating Arm / Comparison • Purple: Vertex &amp; Angle Arc</span>
              <span id="laHintFooter">Drag colored points directly or adjust sliders on the right</span>
            </div>
          </section>

          <!-- RIGHT PANEL: Controls -->
          <aside class="la-panel la-right-controls" id="laRightPanel"></aside>
        </div>
      </div>
    `;

    this.renderLeftPanel();
    this.updateWorkspaceOnly();
    this.renderRightPanel();
    this.attachSVGHandlers();
  },

  renderLeftPanel() {
    const left = document.getElementById('laLeftPanel');
    const mod = this.getActiveModule();
    if (!left || !mod) return;
    const st = this.getState(mod);
    const obs = typeof mod.getObservation === 'function' ? mod.getObservation(st) : '';

    left.innerHTML = `
      <h4 class="la-panel-title">Learning &amp; Instructions</h4>
      <h2 class="la-topic-heading">${mod.title}</h2>
      <p class="la-short-expl">${mod.explanation}</p>

      <div class="la-def-box">
        <strong>Key Definition</strong>
        ${mod.definition}
      </div>

      <ul class="la-points-list">
        ${(mod.keyPoints || []).map(k => `<li>${k}</li>`).join('')}
      </ul>

      ${obs ? `
        <div class="la-observe-box" id="laObserveBox">
          <strong>Live Observation</strong>
          <span>${obs}</span>
        </div>
      ` : ''}

      <div class="la-steps-box">
        <strong>Try Step-by-Step</strong>
        <ol style="margin:2px 0 0 0; padding-left:16px;">
          ${(mod.steps || []).map(s => `<li>${s}</li>`).join('')}
        </ol>
      </div>
    `;
  },

  renderRightPanel() {
    const right = document.getElementById('laRightPanel');
    const mod = this.getActiveModule();
    if (!right || !mod) return;
    const st = this.getState(mod);
    const specific = typeof mod.renderControls === 'function' ? mod.renderControls(st, this) : '';

    right.innerHTML = `
      <h4 class="la-panel-title">Simulation Controls</h4>
      ${specific}
      <div class="la-ctrl-group">
        <label class="la-toggle-line">
          <span>Show Geometry Labels</span>
          <input type="checkbox" ${this.showLabels ? 'checked' : ''} onchange="LinesAnglesLab.toggleLabels(this.checked)">
        </label>
        <label class="la-toggle-line">
          <span>Show Coordinate Grid</span>
          <input type="checkbox" ${this.showGrid ? 'checked' : ''} onchange="LinesAnglesLab.toggleGrid(this.checked)">
        </label>
        <button class="la-btn" style="margin-top:4px;" onclick="LinesAnglesLab.resetCurrentModule()">↺ Reset Experiment</button>
      </div>
    `;
  },

  updateWorkspaceOnly() {
    const mod = this.getActiveModule();
    if (!mod) return;
    const st = this.getState(mod);

    const svgEl = document.getElementById('laBoardSVG');
    if (svgEl) {
      svgEl.innerHTML = LAGeo.svgDefs(this.showGrid) + mod.renderSVG(st, this);
    }

    const readoutEl = document.getElementById('laReadoutRow');
    if (readoutEl && typeof mod.getReadout === 'function') {
      readoutEl.innerHTML = mod.getReadout(st).map(r => `<span class="la-metric-pill ${r.cls || ''}">${r.text}</span>`).join('');
    }

    const obsBox = document.getElementById('laObserveBox');
    if (obsBox && typeof mod.getObservation === 'function') {
      const span = obsBox.querySelector('span');
      if (span) span.textContent = mod.getObservation(st);
    }
  },

  renderWorkspaceAndControls() {
    this.updateWorkspaceOnly();
    this.renderRightPanel();
  },

  toBoardCoords(svgEl, clientX, clientY) {
    const rect = svgEl.getBoundingClientRect();
    const sx = ((clientX - rect.left) / (rect.width || 1)) * LAGeo.W;
    const sy = ((clientY - rect.top) / (rect.height || 1)) * LAGeo.H;
    return {
      x: LAGeo.clamp(sx, 8, LAGeo.W - 8),
      y: LAGeo.clamp(sy, 8, LAGeo.H - 8)
    };
  },

  attachSVGHandlers() {
    const svgEl = document.getElementById('laBoardSVG');
    if (!svgEl) return;

    svgEl.onpointerdown = (e) => {
      const pos = this.toBoardCoords(svgEl, e.clientX, e.clientY);
      const dragNode = e.target.closest ? e.target.closest('[data-drag]') : null;
      const dragId = dragNode ? dragNode.getAttribute('data-drag') : null;
      this.dragMoved = false;
      this.dragStartPos = pos;

      if (dragId) {
        this.dragTarget = dragId;
        if (svgEl.setPointerCapture) {
          try { svgEl.setPointerCapture(e.pointerId); } catch (_) {}
        }
      } else {
        this.dragTarget = null;
      }
    };

    svgEl.onpointermove = (e) => {
      if (!this.dragTarget) return;
      const pos = this.toBoardCoords(svgEl, e.clientX, e.clientY);
      if (this.dragStartPos && LAGeo.dist(this.dragStartPos, pos) > 3) {
        this.dragMoved = true;
      }
      const mod = this.getActiveModule();
      if (mod && typeof mod.onDrag === 'function') {
        mod.onDrag(this.getState(mod), this.dragTarget, pos, this);
        this.updateWorkspaceOnly();
      }
    };

    svgEl.onpointerup = (e) => {
      const pos = this.toBoardCoords(svgEl, e.clientX, e.clientY);
      const wasDragging = !!this.dragTarget && this.dragMoved;
      this.dragTarget = null;

      const mod = this.getActiveModule();
      if (!mod) return;
      if (wasDragging) {
        this.renderRightPanel();
        return;
      }

      if (typeof mod.onCanvasClick === 'function') {
        mod.onCanvasClick(this.getState(mod), pos, e.target, this);
        this.renderWorkspaceAndControls();
      } else {
        this.renderRightPanel();
      }
    };
  }
};

window.LinesAnglesLab = LinesAnglesLab;

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('laStandaloneRoot')) {
      LinesAnglesLab.init('#laStandaloneRoot');
    }
  });
} else if (document.getElementById('laStandaloneRoot')) {
  LinesAnglesLab.init('#laStandaloneRoot');
}
