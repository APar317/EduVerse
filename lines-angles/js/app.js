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
  animSpeed: 1,
  animPaused: false,
  animProgress: 0,
  animState: null,
  stepTimer: null,
  stepPlaying: false,
  stepShowAll: false,
  stepIndex: 0,
  showWhy: false,
  pageMode: 'prep', // 'prep' (Page 1 Learn Concept) | 'sim' (Page 2 Simulation Workspace)
  simMode: 'explore', // 'explore' | 'guided' | 'challenge'
  guideOpen: false,
  challengeMsg: '',

  mounted: false,
  _popBound: false,

  scrollPageTop() {
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (_) { window.scrollTo(0, 0); }
    const main = document.querySelector('.app-main-content');
    if (main) main.scrollTop = 0;
  },

  syncPageUrl(push = false) {
    if (typeof window.app !== 'undefined' && typeof window.app.syncUrlRoute === 'function') {
      window.app.syncUrlRoute(!!push);
      return;
    }
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('page', this.pageMode || 'prep');
      if (this.activeModId) u.searchParams.set('mod', this.activeModId);
      const nextUrl = u.pathname + u.search + u.hash;
      const curUrl = window.location.pathname + window.location.search + window.location.hash;
      if (nextUrl !== curUrl) {
        if (push) window.history.pushState(null, '', nextUrl);
        else window.history.replaceState(null, '', nextUrl);
      }
    } catch (_) {}
  },

  bindStandalonePopstate() {
    if (this._popBound || typeof window.app !== 'undefined') return;
    this._popBound = true;
    window.addEventListener('popstate', () => {
      try {
        const sp = new URLSearchParams(window.location.search || '');
        const hp = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
        const reqMod = sp.get('mod') || hp.get('mod');
        const reqPage = sp.get('page') || hp.get('page');
        if (reqMod) this.activeModId = reqMod;
        this.pageMode = (reqPage === 'sim') ? 'sim' : 'prep';
        this.guideOpen = false;
        this.cancelAnim();
        this.renderShell();
        this.scrollPageTop();
      } catch (_) {}
    });
  },

  startSimulation(opts = {}) {
    this.cancelAnim();
    this.pageMode = 'sim';
    this.guideOpen = false;
    this.renderShell();
    this.syncPageUrl(opts.push !== false);
    this.scrollPageTop();
  },

  openPrepPage(opts = {}) {
    this.cancelAnim();
    this.pageMode = 'prep';
    this.guideOpen = false;
    this.renderShell();
    this.syncPageUrl(opts.push !== false);
    this.scrollPageTop();
  },

  toggleGuide() {
    this.guideOpen = !this.guideOpen;
    const host = document.getElementById('laGuideDrawerHost');
    const btn = document.getElementById('laGuideBtn');
    if (host) host.innerHTML = this.guideOpen ? this.renderGuideDrawer() : '';
    if (btn) btn.classList.toggle('active', this.guideOpen);
  },

  setSimMode(m) {
    this.simMode = m;
    if (m === 'guided') {
      this.stepShowAll = false;
      this.stepIndex = 0;
    } else if (m === 'explore') {
      this.stepShowAll = false;
    }
    this.challengeMsg = '';
    this.renderShell();
    if (typeof window.app === 'undefined') {
      this.syncPageUrl(false);
    }
  },

  restartSteps() {
    this.stepShowAll = false;
    this.stepIndex = 0;
    this.renderStepsHost();
  },

  verifyChallenge() {
    const mod = this.getActiveModule();
    if (!mod) return;
    const st = this.getState(mod);
    const ro = typeof mod.getReadout === 'function' ? mod.getReadout(st).map(r => r.text).join(' • ') : '';
    this.challengeMsg = `✓ Live Geometry Checked! Active values: ${ro || mod.shortTitle}. Verify how rotating or dragging vertices updates angle turn without changing vertex rule.`;
    this.renderShell();
    if (typeof window.app === 'undefined') {
      this.syncPageUrl(false);
    }
  },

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
      p2.figures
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
    this.mounted = true;
    this.bindStandalonePopstate();
    if (!this.states[this.activeModId]) {
      const m = this.getActiveModule();
      if (m) this.states[m.id] = m.initState();
    }
    try {
      const sp = new URLSearchParams(window.location.search || '');
      const hp = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
      const m = sp.get('mod') || hp.get('mod');
      if (m && this.getModules().some(mod => mod.id === m)) this.activeModId = m;
      const p = sp.get('page') || hp.get('page');
      this.pageMode = (p === 'sim') ? 'sim' : 'prep';
    } catch (_) {}
    this.renderShell();
    if (typeof window.app === 'undefined') {
      this.syncPageUrl(false);
    }
  },

  selectModule(id, opts = {}) {
    this.cancelAnim();
    this.activeModId = id;
    this.stepIndex = 0;
    this.stepShowAll = false;
    this.showWhy = false;
    const mod = this.getActiveModule();
    if (mod && !this.states[mod.id]) {
      this.states[mod.id] = mod.initState();
    }
    this.renderShell();
    this.syncPageUrl(opts.push === true);
  },

  resetCurrentModule() {
    this.cancelAnim();
    this.stepIndex = 0;
    this.stepShowAll = false;
    const mod = this.getActiveModule();
    if (!mod) return;
    this.states[mod.id] = mod.initState();
    this.renderShell();
    if (typeof window.app === 'undefined') {
      this.syncPageUrl(false);
    }
  },

  prevStep() {
    this.stepShowAll = false;
    this.stepIndex = Math.max(0, this.stepIndex - 1);
    this.renderStepsHost();
  },

  nextStep() {
    const mod = this.getActiveModule();
    if (!mod) return;
    const data = this.buildStepData(mod, this.getState(mod));
    const maxIdx = Math.max(0, data.steps.length - 1);
    this.stepShowAll = false;
    this.stepIndex = Math.min(maxIdx, this.stepIndex + 1);
    this.renderStepsHost();
  },

  showAllSteps() {
    this.stepShowAll = !this.stepShowAll;
    this.renderStepsHost();
  },

  toggleWhy() {
    this.showWhy = !this.showWhy;
    this.renderStepsHost();
  },

  setAnimSpeed(spd) {
    const val = parseFloat(spd);
    this.animSpeed = [0.25, 0.5, 1, 1.5, 2].includes(val) ? val : 1;
    this.renderStepsHost();
  },

  toggleAnimPause() {
    if (this.animState) {
      this.animPaused = !this.animPaused;
      if (!this.animPaused && !this.animRaf) this._pumpCustomAnim();
      this.renderStepsHost();
      return;
    }
    if (this.stepPlaying) {
      this.stopStepPlay();
    } else {
      this.playSteps();
    }
  },

  playSteps() {
    const mod = this.getActiveModule();
    if (!mod) return;
    const data = this.buildStepData(mod, this.getState(mod));
    const total = data.steps.length;
    if (!total) return;
    this.stopStepPlay();
    this.stepShowAll = false;
    if (this.stepIndex >= total - 1) this.stepIndex = 0;
    this.stepPlaying = true;
    this.renderStepsHost();
    const tick = () => {
      if (!this.stepPlaying) return;
      if (this.stepIndex >= total - 1) {
        this.stepPlaying = false;
        this.stepTimer = null;
        this.renderStepsHost();
        return;
      }
      this.stepIndex += 1;
      this.renderStepsHost();
      const delay = Math.round(1150 / (this.animSpeed || 1));
      this.stepTimer = setTimeout(tick, delay);
    };
    this.stepTimer = setTimeout(tick, Math.round(1150 / (this.animSpeed || 1)));
  },

  stopStepPlay() {
    if (this.stepTimer) {
      clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    this.stepPlaying = false;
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
    this.stopStepPlay();
    this.animPaused = false;
    this.animState = null;
  },

  _pumpCustomAnim() {
    if (!this.animState) return;
    let last = performance.now();
    const tick = (now) => {
      if (!this.animState) return;
      const dt = Math.max(0, Math.min(80, now - last));
      last = now;
      if (this.animPaused) {
        this.animRaf = null;
        return;
      }
      const p = Math.min(1, this.animProgress + (dt / (this.animState.durationMs / (this.animSpeed || 1))));
      this.animProgress = p;
      this.animState.onStep(p);
      this.updateWorkspaceOnly();
      if (p < 1) {
        this.animRaf = requestAnimationFrame(tick);
      } else {
        this.animRaf = null;
        this.animState = null;
        this.animPaused = false;
        this.renderWorkspaceAndControls();
      }
    };
    this.animRaf = requestAnimationFrame(tick);
  },

  runCustomAnim(durationMs, onStep) {
    this.cancelAnim();
    this.animProgress = 0;
    this.animPaused = false;
    this.animState = { durationMs: Math.max(200, Number(durationMs) || 900), onStep };
    this._pumpCustomAnim();
  },

  renderGuideDrawer() {
    const mod = this.getActiveModule();
    if (!mod) return '';
    const st = this.getState(mod);
    const data = this.buildStepData(mod, st);
    return `
      <div class="la-panel" style="border-color:var(--la-cyan);" role="region" aria-label="Compact Simulation Guide">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <strong>📚 Quick Geometry Guide (State Preserved) — ${mod.title}</strong>
          <div style="display:flex;gap:8px;">
            <button class="la-mini-btn" onclick="LinesAnglesLab.openPrepPage()">📖 Full Concept Page 1</button>
            <button class="la-mini-btn active" onclick="LinesAnglesLab.toggleGuide()">✕ Close</button>
          </div>
        </div>
        <div class="la-prep-grid">
          <div class="la-def-box"><strong>Key Definition &amp; Why</strong>${mod.definition}<br><br>${data.why}</div>
          <div class="la-observe-box"><strong>Experiment Procedure</strong>${(mod.steps || []).slice(0, 3).map((s, i) => `${i + 1}. ${s}`).join('<br>')}</div>
        </div>
      </div>
    `;
  },

  renderPrepPage() {
    const mod = this.getActiveModule();
    const st = this.getState(mod);
    const data = this.buildStepData(mod, st);
    return `
      <div id="laPrepPage" style="display:flex;flex-direction:column;gap:12px;">
        <div class="la-header" style="border-color:var(--la-cyan);">
          <div style="flex:1;min-width:240px;">
            <div style="font-size:0.72rem;font-weight:800;color:var(--la-cyan);text-transform:uppercase;">PAGE 1 OF 2 • LEARN BEFORE SIMULATION &bull; CLASS 6 CH 2</div>
            <h2 style="margin:4px 0;font-size:1.25rem;">${mod.title}</h2>
            <p class="la-short-expl">${mod.explanation}</p>
          </div>
          <button class="la-start-btn" id="laStartSimBtn" onclick="LinesAnglesLab.startSimulation()">🚀 START SIMULATION ▶</button>
        </div>

        <div class="la-prep-grid">
          <div class="la-prep-card">
            <h3>A. Concept &amp; Learning Objectives</h3>
            <p class="la-short-expl">${mod.explanation}</p>
            <ul class="la-points-list">${(mod.keyPoints || []).map(k => `<li>${k}</li>`).join('')}</ul>
          </div>
          <div class="la-prep-card">
            <h3>B. Key Geometric Definition &amp; Notation</h3>
            <div class="la-def-box"><strong>Geometric Rule</strong>${mod.definition}</div>
            <div class="la-observe-box"><strong>Why Does This Rule Hold?</strong>${data.why}</div>
          </div>
          <div class="la-prep-card full">
            <h3>C. Experiment Procedure</h3>
            <ol class="la-points-list" style="padding-left:18px;">
              <li>Read the Geometric Rule and Initial Live Values first.</li>
              ${(mod.steps || []).map(s => `<li>${s}</li>`).join('')}
              <li>Verify angle/length measurements in the Live Step-by-Step Geometry panel.</li>
            </ol>
          </div>
          <div class="la-prep-card full">
            <h3>D. Complete Worked Walkthrough (Live Default Construction)</h3>
            <div class="la-s5-rows">
              ${data.steps.map((s, i) => `
                <div class="la-s5-cell">
                  <strong>Step ${i + 1}: ${s.title}</strong>
                  <div style="color:var(--la-purple);font-weight:700;">${s.formula}</div>
                  <div>${s.sub}</div>
                  <div style="color:var(--la-green);font-weight:800;margin-top:2px;">⇒ ${s.result}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="la-header" style="border-color:var(--la-cyan);">
          <span style="font-size:0.86rem;font-weight:700;">Ready to drag points, rotate arms, or measure angles on Page 2?</span>
          <button class="la-start-btn" onclick="LinesAnglesLab.startSimulation()">🚀 START SIMULATION (PAGE 2) ▶</button>
        </div>
      </div>
    `;
  },

  renderShell() {
    if (!this.mountEl) return;
    const mods = this.getModules();
    const mod = this.getActiveModule();
    if (!mod) return;

    const topNavAndTwoPageBar = `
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

        <nav class="la-module-nav" aria-label="Lines and Angles Modules">
          ${mods.map(m => `
            <button class="la-mod-tab ${m.id === mod.id ? 'active' : ''}" onclick="LinesAnglesLab.selectModule('${m.id}')">
              <span class="la-mod-num">${m.num}</span>
              <span>${m.shortTitle}</span>
            </button>
          `).join('')}
        </nav>

        <div class="la-two-page-bar">
          <div class="la-tp-group">
            <span class="la-page-pill ${this.pageMode === 'sim' ? 'sim' : ''}">
              ${this.pageMode === 'prep' ? '📖 Page 1 of 2: Learn Concept Before Simulation' : '🔬 Page 2 of 2: Interactive Geometry Workspace'}
            </span>
            ${this.pageMode === 'sim' ? `<button class="la-mini-btn" onclick="LinesAnglesLab.openPrepPage()">&larr; Back to Concept (Page 1)</button>` : ''}
          </div>
          <div class="la-tp-group">
            ${this.pageMode === 'sim' ? `
              <button class="la-mini-btn ${this.simMode === 'explore' ? 'active' : ''}" onclick="LinesAnglesLab.setSimMode('explore')">Explore</button>
              <button class="la-mini-btn ${this.simMode === 'guided' ? 'active' : ''}" onclick="LinesAnglesLab.setSimMode('guided')">Guided Simulation</button>
              <button class="la-mini-btn ${this.simMode === 'challenge' ? 'active' : ''}" onclick="LinesAnglesLab.setSimMode('challenge')">Challenge</button>
              <button class="la-mini-btn ${this.guideOpen ? 'active' : ''}" id="laGuideBtn" onclick="LinesAnglesLab.toggleGuide()">📚 Guide / Steps</button>
            ` : ''}
          </div>
        </div>
    `;

    if (this.pageMode === 'prep') {
      this.mountEl.innerHTML = `<div id="laLab">${topNavAndTwoPageBar}${this.renderPrepPage()}</div>`;
      return;
    }

    const challengeStrip = this.simMode === 'challenge' ? `
      <div class="la-panel" style="border-left:4px solid var(--la-cyan);">
        <strong>🎯 Geometry Challenge — ${mod.shortTitle}</strong>
        <span style="font-size:0.82rem;color:var(--la-sub);">${(mod.steps && mod.steps[0]) || mod.explanation} Manipulate the figure below, then click Verify Geometry State!</span>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button class="la-start-btn" style="padding:6px 14px;font-size:0.8rem;" onclick="LinesAnglesLab.verifyChallenge()">Verify Geometry State</button>
          ${this.challengeMsg ? `<span style="font-size:0.8rem;font-weight:700;color:var(--la-green);">${this.challengeMsg}</span>` : ''}
        </div>
      </div>
    ` : '';

    this.mountEl.innerHTML = `
      <div id="laLab">
        ${topNavAndTwoPageBar}
        <div id="laGuideDrawerHost">${this.guideOpen ? this.renderGuideDrawer() : ''}</div>

        <!-- Spacious 2-Area Grid (Full Canvas Priority + Right Controls) -->
        <div class="la-workspace-grid la-sim-grid">
          <section class="la-center-stage">
            ${challengeStrip}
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
            <div id="laStepsHost"></div>
          </section>

          <aside class="la-panel la-right-controls" id="laRightPanel"></aside>
        </div>
      </div>
    `;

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

    this.renderStepsHost();
  },

  buildStepData(mod, st) {
    const readouts = typeof mod.getReadout === 'function' ? mod.getReadout(st).map(r => r.text) : [];
    const obs = typeof mod.getObservation === 'function' ? mod.getObservation(st) : '';
    const guides = {
      points: {
        why: 'A geometric point marks an exact zero-dimensional position. Even if we draw a slightly larger dot to see it clearly on screen, the mathematical position stays a single exact coordinate.'
      },
      segments: {
        why: 'Among all paths connecting A and B, a straight segment uses zero sideways detour, making AB̄ strictly shorter than any bent or curved path.'
      },
      lines: {
        why: 'Two distinct points fix a unique slope and position in the plane, so extending straight through both points in opposite directions creates one and only one line.'
      },
      rays: {
        why: 'A ray locks its initial starting point and points infinitely outward through a second guide point. Reversing the start and guide letters swaps which end is fixed.'
      },
      formation: {
        why: 'An angle measures the amount of turn (rotation) between two rays sharing a vertex O — NOT the length of rays OA and OB.'
      },
      compare: {
        why: 'When you slide one vertex directly onto the other and align one base ray, the remaining rays reveal purely which turn is wider regardless of arm length.'
      },
      rotating_arms: {
        why: 'Two straws hinged at a vertex keep the exact same turn whether trimmed short or extended long, so matching angles slip cleanly through the exact same slit.'
      },
      special_angles: {
        why: 'A full circular turn equals 360°: quarter-turn = 90° (Right), half-turn = 180° (Straight), less than 90° = Acute, 90°–180° = Obtuse, and 180°–360° = Reflex.'
      },
      measure: {
        why: 'Every protractor has two opposite 0°→180° scales so you can measure from either side. Picking the scale whose 0° lies on the base arm ensures zero-offset accuracy.'
      },
      draw_angle: {
        why: 'Construction follows strict compass/protractor order: anchor a base ray OA→, place 0° on OA→ with centre at O, mark the target tick B, and draw ray OB→.'
      },
      figures: {
        why: 'Adjacent non-overlapping angles sharing a common ray between them partition the larger turn cleanly, so ∠AOC = ∠AOB + ∠BOC.'
      }
    };
    const meta = guides[mod.id] || {
      why: mod.explanation || 'Geometric properties stay invariant under valid rigid motions.'
    };

    let steps = [];
    if (mod.id === 'segments' && st.segs && st.segs[st.selectedSeg]) {
      const s = st.segs[st.selectedSeg];
      const cm = LAGeo.toCm(LAGeo.dist(s.a, s.b));
      steps = [
        { title: '1. Identify Endpoints & Rule', formula: `Segment ${s.a.label}${s.b.label}\u0304 = shortest straight path between ${s.a.label} and ${s.b.label}`, sub: `Endpoint ${s.a.label}(${Math.round(s.a.x)}, ${Math.round(s.a.y)}) → Endpoint ${s.b.label}(${Math.round(s.b.x)}, ${Math.round(s.b.y)})`, result: `Fixed endpoints = 2` },
        { title: '2. Measure Exact Distance', formula: `d = √((x₂−x₁)² + (y₂−y₁)²) converted to cm`, sub: `Δx = ${Math.round(s.b.x - s.a.x)}, Δy = ${Math.round(s.b.y - s.a.y)}`, result: `Length = ${cm} cm` },
        { title: '3. Compare Path Efficiency', formula: `Straight ${cm} cm ${st.showDetour ? `< Curved ≈ ${LAGeo.round1(cm * 1.38)} cm` : 'is minimum possible'}`, sub: obs || 'Drag either endpoint to verify shortest straight path.', result: `${s.a.label}${s.b.label}\u0304 = ${cm} cm` }
      ];
    } else if ((mod.id === 'formation' || mod.id === 'special_angles') && typeof st.deg === 'number') {
      const deg = Math.round(((st.deg % 360) + 360) % 360);
      const clsObj = LAGeo.classifyAngle(deg);
      const clsName = clsObj ? clsObj.name : '';
      const turnPct = Math.round((deg / 360) * 100);
      steps = [
        { title: '1. Identify Vertex & Arms', formula: `Angle opening at Vertex O between two rays`, sub: `Turn fraction = ${deg}° / 360° (${turnPct}% of full rotation)`, result: `Live opening = ${deg}°` },
        { title: '2. Apply Classification Boundary', formula: `0°<Acute<90°, Right=90°, 90°<Obtuse<180°, Straight=180°, 180°<Reflex<360°, Full=360°`, sub: clsObj ? clsObj.rule : `Check ${deg}° against benchmark thresholds`, result: `Category: ${clsName}` },
        { title: '3. Verify Arm-Length Invariance', formula: `Angle size depends ONLY on turn at vertex O`, sub: obs || 'Changing arm lengths leaves degrees completely unchanged.', result: `${deg}° (${clsName})` }
      ];
    } else if (mod.id === 'compare') {
      const d1 = Math.round(st.deg1 ?? 45), d2 = Math.round(st.deg2 ?? 60);
      const rel = d1 === d2 ? 'Equal Angles (∠1 = ∠2)' : (d1 > d2 ? `∠1 (${d1}°) > ∠2 (${d2}°)` : `∠1 (${d1}°) < ∠2 (${d2}°)`);
      steps = [
        { title: '1. Given Two Openings', formula: `Compare openings independently of arm lengths`, sub: `Angle 1 = ${d1}° (arms ${st.len1 || 140}px), Angle 2 = ${d2}° (arms ${st.len2 || 110}px)`, result: `|∠1 − ∠2| = ${Math.abs(d1 - d2)}°` },
        { title: '2. Vertex Superimposition Check', formula: `Align vertices O₁ = O₂ & base rays → compare upper rays`, sub: st.overlay ? 'Overlay active: inspect directly whether rays coincide.' : 'Toggle Superimpose Overlay to place vertices together.', result: rel }
      ];
    } else {
      steps = [
        { title: mod.shortTitle || 'Geometric Property', formula: mod.definition || mod.shortTitle, sub: readouts.join(' • ') || (mod.steps && mod.steps[0]) || 'Live geometry values updated', result: readouts[0] || mod.shortTitle },
        { title: 'Result Check', formula: mod.definition || mod.shortTitle, sub: obs || readouts[readouts.length - 1] || 'Measurements verified', result: readouts[readouts.length - 1] || 'Done' }
      ];
    }

    return { steps, readouts, obs, why: meta.why };
  },

  goStep(i) {
    this.stopStepPlay();
    const mod = this.getActiveModule();
    if (!mod) return;
    const data = this.buildStepData(mod, this.getState(mod));
    this.stepShowAll = false;
    this.stepIndex = Math.max(0, Math.min(Math.max(0, data.steps.length - 1), Number(i) || 0));
    this.renderStepsHost();
  },

  renderStepsHost() {
    const host = document.getElementById('laStepsHost');
    const mod = this.getActiveModule();
    if (!host || !mod) return;
    const st = this.getState(mod);
    const data = this.buildStepData(mod, st);
    const total = data.steps.length;
    const idx = Math.max(0, Math.min(total - 1, this.stepIndex));
    this.stepIndex = idx;
    const visibleSteps = this.stepShowAll
      ? data.steps.map((s, i) => ({ ...s, _idx: i }))
      : [{ ...data.steps[idx], _idx: idx }];
    const isPlaying = !!(this.animState && !this.animPaused) || this.stepPlaying;
    const cleanTitle = t => String(t || '').replace(/^\s*(?:step\s*\d+\s*[:—\-–.]\s*|\d+\.\s+)/i, '').trim();

    host.innerHTML = `
      <div class="la-how-panel" aria-label="Live Geometry Steps">
        <div class="la-how-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="la-step-badge">${this.stepShowAll ? `All ${total} Steps` : `Step ${idx + 1} of ${total}`}</span>
            <div style="display:inline-flex;gap:4px;flex-wrap:wrap;">
              ${data.steps.map((_, i) => `<button type="button" class="la-mini-btn ${!this.stepShowAll && i === idx ? 'active' : ''}" onclick="LinesAnglesLab.goStep(${i})">${i + 1}</button>`).join('')}
            </div>
          </div>
          <div class="la-how-controls">
            <button type="button" class="la-mini-btn" onclick="LinesAnglesLab.prevStep()" ${!this.stepShowAll && idx === 0 ? 'disabled' : ''}>◀ Prev</button>
            <button type="button" class="la-mini-btn" onclick="LinesAnglesLab.nextStep()" ${!this.stepShowAll && idx >= total - 1 ? 'disabled' : ''}>Next ▶</button>
            <button type="button" class="la-mini-btn ${isPlaying ? 'active' : ''}" onclick="LinesAnglesLab.toggleAnimPause()">${isPlaying ? '⏸ Pause' : '▶ Play'}</button>
            <button type="button" class="la-mini-btn" onclick="LinesAnglesLab.restartSteps()">↺ Restart</button>
            <button type="button" class="la-mini-btn ${this.stepShowAll ? 'active' : ''}" onclick="LinesAnglesLab.showAllSteps()">${this.stepShowAll ? 'Focused' : `All (${total})`}</button>
          </div>
        </div>
        <div class="la-speed-bar" role="group" aria-label="Animation Speed">
          <span class="la-speed-lbl">Speed:</span>
          ${[0.25, 0.5, 1, 1.5, 2].map(s => `<button type="button" class="la-mini-btn ${this.animSpeed === s ? 'active' : ''}" onclick="LinesAnglesLab.setAnimSpeed(${s})">${s}x</button>`).join('')}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${visibleSteps.map(s => {
            const isFinal = s._idx === total - 1;
            const resLbl = isFinal ? `Final Answer: ${s.result}` : `Intermediate result: ${s.result}`;
            return `
              <div class="la-sc-card ${isFinal ? 'is-final' : ''}">
                <div class="la-sc-title">STEP ${s._idx + 1} — ${cleanTitle(s.title)}</div>
                <div class="la-sc-rule"><strong>Rule:</strong> ${s.formula}</div>
                <div class="la-sc-calc">${s.sub}</div>
                <span class="la-sc-res ${isFinal ? 'final' : ''}">${resLbl}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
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
