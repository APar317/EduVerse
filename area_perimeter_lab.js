/**
 * EduVerse — CBSE Class 6: Ganita Prakash, Chapter 6: Perimeter and Area
 * Fully Functional Interactive Mathematics Virtual Laboratory
 * 
 * Features:
 * - Dynamic Mathematical Scaling for ANY input (small: 6x3, to large: 500x300+)
 * - Adaptive Grid Rendering (individual squares for small dims, grouped grid for large dims)
 * - True Proportions & Geometric Precision
 * - Continuous Boundary Tracing for Perimeter
 * - Triangle Inequality Theorem Validation with Educational Visualization
 * - Number formatting with localized commas (e.g. 150,000 cm²)
 * - Zero text overflow & 100% responsive
 */

const mathLab = {
  activeMode: 'area', // 'area' or 'perimeter'
  activeShape: 'rectangle', // 'rectangle', 'square', 'triangle'
  
  // Dimensions state (Supports from 1 up to 10,000)
  dimensions: {
    // Area
    rect_area_l: 6,
    rect_area_b: 3,
    sq_area_s: 4,
    tri_area_base: 8,
    tri_area_height: 5,
    // Perimeter
    rect_peri_l: 6,
    rect_peri_b: 3,
    sq_peri_s: 4,
    tri_peri_a: 3,
    tri_peri_b: 4,
    tri_peri_c: 5
  },

  // Two-Page Architecture State
  pageMode: 'prep', // 'prep' (Page 1 Concept Prep) | 'sim' (Page 2 Simulation Workspace)
  simMode: 'explore', // 'explore' | 'guided' | 'challenge'
  guideOpen: false,
  stepNavMode: 'all', // 'all' | 'single'
  stepNavIndex: 0,
  challengeFeedback: null,

  // Animation states
  BASE_ANIM_DURATION: 1800,
  animSpeed: 1, // 0.25x, 0.5x, 1x, 1.5x, 2x (default 1x)
  animPaused: false,
  animating: false,
  animProgress: 0,
  animId: null,

  init() {
    this.canvas = document.getElementById('labCanvas');
    if (this.canvas) {
      this.ctx = this.canvas.getContext('2d');
      this.adjustCanvasSize();
      window.addEventListener('resize', () => {
        this.adjustCanvasSize();
        this.drawCanvas(1);
      });
    }
    try {
      const sp = new URLSearchParams(window.location.search || '');
      const hp = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
      const p = sp.get('page') || hp.get('page');
      this.pageMode = (p === 'sim') ? 'sim' : 'prep';
    } catch (_) {}
    this.setAnimationSpeed(this.animSpeed);
    this.renderFormulasAndInputs();
    this.calculate();
    this.applyPageMode();
  },

  startSimulation() {
    this.pageMode = 'sim';
    this.guideOpen = false;
    this.applyPageMode();
    this.adjustCanvasSize();
    this.calculate();
  },

  openPrepPage() {
    this.pageMode = 'prep';
    this.guideOpen = false;
    this.applyPageMode();
  },

  setSimMode(mode) {
    this.simMode = mode;
    if (mode === 'guided') {
      this.stepNavMode = 'single';
      this.stepNavIndex = 0;
    } else if (mode === 'explore') {
      this.stepNavMode = 'all';
    }
    this.challengeFeedback = null;
    this.applyPageMode();
    this.calculate();
  },

  toggleGuide() {
    this.guideOpen = !this.guideOpen;
    this.renderGuideDrawer();
  },

  applyPageMode() {
    const prep = document.getElementById('ch6PrepView');
    const sim = document.getElementById('ch6SimView');
    const pill = document.getElementById('ch6PagePill');
    const backBtn = document.getElementById('ch6BackPrepBtn');
    const modeStrip = document.getElementById('ch6ModeStrip');
    const guideBtn = document.getElementById('ch6GuideBtn');
    const isSim = this.pageMode === 'sim';

    if (prep) {
      prep.classList.toggle('hidden', isSim);
      if (!isSim) this.renderPrepPage();
    }
    if (sim) sim.classList.toggle('hidden', !isSim);
    if (pill) {
      pill.textContent = isSim ? '🔬 Page 2 of 2: Interactive Simulation & Live Math' : '📖 Page 1 of 2: Learn Concept Before Simulation';
      pill.classList.toggle('sim', isSim);
    }
    if (backBtn) backBtn.classList.toggle('hidden', !isSim);
    if (modeStrip) modeStrip.classList.toggle('hidden', !isSim);
    if (guideBtn) guideBtn.classList.toggle('hidden', !isSim);

    ['Explore', 'Guided', 'Challenge'].forEach(lbl => {
      const b = document.getElementById(`ch6Mode${lbl}`);
      if (b) b.classList.toggle('active', this.simMode === lbl.toLowerCase());
    });

    this.renderGuideDrawer();
    this.renderChallengeCard();
  },

  renderGuideDrawer() {
    const host = document.getElementById('ch6GuideHost');
    const btn = document.getElementById('ch6GuideBtn');
    if (!host) return;
    if (btn) btn.classList.toggle('active', this.guideOpen);
    if (!this.guideOpen || this.pageMode !== 'sim') {
      host.innerHTML = '';
      return;
    }
    const isArea = this.activeMode === 'area';
    host.innerHTML = `
      <div class="ml-guide-drawer" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong>📚 Chapter 6 Quick Reference Guide (State Preserved)</strong>
          <div style="display:flex;gap:8px;">
            <button class="ml-btn" onclick="mathLab.openPrepPage()">📖 Full Concept Page 1</button>
            <button class="ml-btn primary" onclick="mathLab.toggleGuide()">✕ Close</button>
          </div>
        </div>
        <div class="ml-guide-grid">
          <div class="ml-box ml-box-blue"><strong class="ml-box-lbl">Formulas (${isArea ? 'Area cm²' : 'Perimeter cm'})</strong>Rectangle: ${isArea ? 'l × b' : '2(l + b)'} • Square: ${isArea ? 's²' : '4s'} • Triangle: ${isArea ? '½ × b × h' : 'a + b + c'}</div>
          <div class="ml-box ml-box-purple"><strong class="ml-box-lbl">Verification Rule</strong>${isArea ? 'Unit squares inside cover the full closed region (cm²). Measure perpendicular height for triangles.' : 'Perimeter walks the complete closed outer edge loop (cm). Check that every two triangle sides sum strictly above the third side.'}</div>
        </div>
      </div>
    `;
  },

  renderChallengeCard() {
    const host = document.getElementById('ch6ChallengeHost');
    if (!host) return;
    if (this.pageMode !== 'sim' || this.simMode !== 'challenge') {
      host.innerHTML = '';
      return;
    }
    const isArea = this.activeMode === 'area';
    const prompt = isArea
      ? 'Set Rectangle dimensions to Length = 9 cm and Breadth = 4 cm, or compute its Area in cm²:'
      : 'Find Perimeter (cm) of a Square with Side = 7 cm:';
    const expected = isArea ? 36 : 28;
    const fb = this.challengeFeedback;
    host.innerHTML = `
      <div class="c9-challenge-banner" style="margin-bottom:12px;">
        <div class="c9-ch-top"><span class="c9-ch-tag">🎯 Chapter 6 Challenge</span></div>
        <p class="c9-ch-prompt">${prompt}</p>
        <div class="c9-ch-actions">
          <input class="ml-input c9-ch-input" id="ch6ChInput" type="number" step="any" placeholder="Enter value...">
          <button class="ml-btn primary" onclick="mathLab.verifyCh6Challenge(${expected})">Verify Answer</button>
        </div>
        ${fb ? `<div class="c9-ch-fb ${fb.ok ? 'ok' : 'err'}">${fb.msg}</div>` : ''}
      </div>
    `;
  },

  verifyCh6Challenge(expected) {
    const inp = document.getElementById('ch6ChInput');
    const val = inp ? parseFloat(inp.value) : NaN;
    if (Number.isNaN(val)) {
      this.challengeFeedback = { ok: false, msg: 'Enter a numeric value before verifying.' };
    } else if (val === expected) {
      this.challengeFeedback = { ok: true, msg: `Exact! ${expected} ${this.activeMode === 'area' ? 'cm²' : 'cm'} matches the formula cleanly!` };
    } else {
      this.challengeFeedback = { ok: false, msg: `Not quite — check ${this.activeMode === 'area' ? 'Length × Breadth = 9 × 4 (units cm²)' : '4 × Side = 4 × 7 (units cm)'}!` };
    }
    this.renderChallengeCard();
  },

  renderPrepPage() {
    const el = document.getElementById('ch6PrepView');
    if (!el) return;
    el.innerHTML = `
      <div class="ml-prep-shell">
        <div class="ml-prep-hero">
          <div style="flex:1;min-width:240px;">
            <span class="ml-prep-kicker">PAGE 1 OF 2 • LEARN BEFORE SIMULATION &bull; CLASS 6 CH 6</span>
            <h2>Perimeter and Area Virtual Mathematics Laboratory</h2>
            <p class="ml-prep-text">Master the fundamental difference between <strong>1D Perimeter (outer boundary length in cm)</strong> and <strong>2D Area (enclosed square tiles in cm²)</strong> before launching live animations.</p>
          </div>
          <button class="ml-start-sim-btn" id="ch6StartSimBtn" onclick="mathLab.startSimulation()">🚀 START SIMULATION ▶</button>
        </div>
        <div class="ml-prep-grid">
          <article class="ml-prep-card">
            <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">A–B</span><h3>Introduction &amp; Learning Objectives</h3></div>
            <ul class="ml-prep-list">
              <li>Understand Perimeter as the total boundary distance walked around a closed polygon (linear unit: cm).</li>
              <li>Understand Area as the number of 1 cm × 1 cm unit squares fitting inside a closed figure (square unit: cm²).</li>
              <li>Apply Rectangle, Square, and Triangle formulas cleanly and verify the Triangle Inequality Theorem.</li>
            </ul>
          </article>
          <article class="ml-prep-card">
            <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">C–D</span><h3>Concept &amp; Required Inputs</h3></div>
            <p class="ml-prep-text">You will choose <strong>Mode</strong> (Area or Perimeter), pick a <strong>Shape</strong> (Rectangle, Square, Triangle), and enter exact positive lengths (1 to 10,000,000 cm).</p>
            <div class="ml-box ml-box-purple"><strong class="ml-box-lbl">Default Sample Dimensions</strong>Rectangle l = 6 cm, b = 3 cm &bull; Square s = 4 cm &bull; Triangle b = 8 cm, h = 5 cm (or sides 3, 4, 5 cm).</div>
          </article>
          <article class="ml-prep-card full">
            <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">E</span><h3>Formulas &amp; Mathematical Rules</h3></div>
            <div class="ml-worked-steps">
              <div class="ml-worked-item"><span class="ml-worked-lbl">Rectangle</span><div class="ml-worked-math">Area = l × b (cm²) &bull; Perimeter = 2(l + b) (cm)</div></div>
              <div class="ml-worked-item"><span class="ml-worked-lbl">Square</span><div class="ml-worked-math">Area = s × s = s² (cm²) &bull; Perimeter = 4 × s (cm)</div></div>
              <div class="ml-worked-item"><span class="ml-worked-lbl">Triangle</span><div class="ml-worked-math">Area = ½ × Base × Height (cm²) &bull; Perimeter = a + b + c (requires a + b &gt; c!)</div></div>
            </div>
          </article>
          <article class="ml-prep-card">
            <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">F</span><h3>Experiment Procedure</h3></div>
            <ol class="ml-prep-list">
              <li>Click <strong>START SIMULATION</strong> below to enter Page 2.</li>
              <li>Select <strong>Explore Area</strong> or <strong>Explore Perimeter</strong>, then select Rectangle, Square, or Triangle.</li>
              <li>Enter your dimensions and adjust the <strong>Animation Speed</strong> slider (Slow / Normal / Fast).</li>
              <li>Trace each live 5-part calculation step from formula selection through unit interpretation.</li>
            </ol>
          </article>
          <article class="ml-prep-card">
            <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">G</span><h3>Worked Example</h3></div>
            <div class="ml-box ml-box-green"><strong class="ml-box-lbl">Rectangle Example (l = 6 cm, b = 3 cm)</strong>Area = 6 × 3 = 18 cm² (18 unit squares inside) &bull; Perimeter = 2 × (6 + 3) = 2 × 9 = 18 cm outer boundary.</div>
            <div class="ml-box ml-box-blue"><strong class="ml-box-lbl">Triangle Height Check (b = 8 cm, h = 5 cm)</strong>Area = ½ × 8 × 5 = 20 cm² — always measured perpendicular from base to apex.</div>
          </article>
        </div>
        <div class="ml-prep-cta-foot">
          <strong>Ready to build shapes, watch animated unit-tile grids, and derive answers live?</strong>
          <button class="ml-start-sim-btn" onclick="mathLab.startSimulation()">🚀 START SIMULATION (PAGE 2) ▶</button>
        </div>
      </div>
    `;
  },

  prevStepNav() {
    this.stepNavMode = 'single';
    this.stepNavIndex = Math.max(0, this.stepNavIndex - 1);
    this.calculate();
  },

  nextStepNav() {
    this.stepNavMode = 'single';
    this.stepNavIndex = Math.min(4, this.stepNavIndex + 1);
    this.calculate();
  },

  showAllStepNav() {
    this.stepNavMode = 'all';
    this.calculate();
  },

  restartStepNav() {
    this.stepNavMode = 'single';
    this.stepNavIndex = 0;
    this.calculate();
  },

  adjustCanvasSize() {
    if (!this.canvas) return;
    const container = this.canvas.parentElement;
    if (container) {
      const rect = container.getBoundingClientRect();
      const targetW = Math.max(260, Math.min(540, Math.floor(rect.width ? rect.width - 4 : 480)));
      const targetH = Math.max(180, Math.min(280, Math.floor(targetW * 0.52)));
      if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
        this.canvas.width = targetW;
        this.canvas.height = targetH;
      }
    }
  },

  setMode(mode) {
    this.activeMode = mode;
    this.animating = false;
    if (this.animId) cancelAnimationFrame(this.animId);
    
    // Update dashboard toggle buttons
    const btnArea = document.getElementById('btnModeArea');
    const btnPeri = document.getElementById('btnModePerimeter');
    if (btnArea) btnArea.classList.toggle('active', mode === 'area');
    if (btnPeri) btnPeri.classList.toggle('active', mode === 'perimeter');

    const titleTag = document.getElementById('modeTitleTag');
    const descTag = document.getElementById('modeDescTag');
    if (titleTag) titleTag.textContent = mode === 'area' ? 'EXPLORING AREA' : 'EXPLORING PERIMETER';
    if (descTag) {
      descTag.textContent = mode === 'area' 
        ? 'Area is the total 2D surface enclosed inside a shape. Measured in square units (cm²).' 
        : 'Perimeter is the continuous length of the outer boundary enclosing a shape. Measured in linear units (cm).';
    }

    this.renderFormulasAndInputs();
    this.triggerFormulaFlash();
    this.calculate();
  },

  setShape(shape) {
    this.activeShape = shape;
    this.animating = false;
    if (this.animId) cancelAnimationFrame(this.animId);

    ['rectangle', 'square', 'triangle'].forEach(s => {
      const btn = document.getElementById(`btnShape_${s}`);
      if (btn) btn.classList.toggle('active', s === shape);
    });

    this.renderFormulasAndInputs();
    this.triggerFormulaFlash();
    this.calculate();
  },

  triggerFormulaFlash() {
    const banner = document.getElementById('formulaFlashBanner');
    if (!banner) return;
    banner.classList.remove('formula-highlight-pulse');
    void banner.offsetWidth; // force re-flow
    banner.classList.add('formula-highlight-pulse');
  },

  renderFormulasAndInputs() {
    const isArea = this.activeMode === 'area';
    const shape = this.activeShape;

    // 1. Update Formula Flash Banner
    const fTitle = document.getElementById('formulaTitleText');
    const fFormula = document.getElementById('formulaMathText');
    const fDesc = document.getElementById('formulaExplanationText');

    if (isArea) {
      if (shape === 'rectangle') {
        fTitle.textContent = 'AREA OF RECTANGLE';
        fFormula.innerHTML = '<span class="sym-primary">A</span> = <span class="sym-highlight">Length</span> × <span class="sym-highlight">Breadth</span>';
        fDesc.textContent = 'Count of unit square tiles enclosed: columns multiplied by rows.';
      } else if (shape === 'square') {
        fTitle.textContent = 'AREA OF SQUARE';
        fFormula.innerHTML = '<span class="sym-primary">A</span> = <span class="sym-highlight">Side</span> × <span class="sym-highlight">Side</span> = <span class="sym-primary">s²</span>';
        fDesc.textContent = 'Equal sides form an identical square grid of unit tiles.';
      } else if (shape === 'triangle') {
        fTitle.textContent = 'AREA OF TRIANGLE';
        fFormula.innerHTML = '<span class="sym-primary">A</span> = <span class="sym-highlight">½</span> × <span class="sym-highlight">Base</span> × <span class="sym-highlight">Perpendicular Height</span>';
        fDesc.textContent = 'Every triangle is exactly HALF (½) of its enclosing rectangle or parallelogram.';
      }
    } else {
      if (shape === 'rectangle') {
        fTitle.textContent = 'PERIMETER OF RECTANGLE';
        fFormula.innerHTML = '<span class="sym-primary">P</span> = <span class="sym-highlight">2 × (Length + Breadth)</span> = L + B + L + B';
        fDesc.textContent = 'Total distance walked along the continuous outer boundary.';
      } else if (shape === 'square') {
        fTitle.textContent = 'PERIMETER OF SQUARE';
        fFormula.innerHTML = '<span class="sym-primary">P</span> = <span class="sym-highlight">4 × Side</span> = s + s + s + s';
        fDesc.textContent = 'Four equal edges added together around the perimeter.';
      } else if (shape === 'triangle') {
        fTitle.textContent = 'PERIMETER OF TRIANGLE';
        fFormula.innerHTML = '<span class="sym-primary">P</span> = <span class="sym-highlight">Side 1 + Side 2 + Side 3</span>';
        fDesc.textContent = 'Total sum of all three outer boundary edges.';
      }
    }

    // 2. Render Numeric Inputs (No Sliders, supports any large dimension)
    const inputArea = document.getElementById('numericInputsContainer');
    if (!inputArea) return;

    if (isArea) {
      if (shape === 'rectangle') {
        inputArea.innerHTML = `
          <div class="input-field-group">
            <label>Length (l) in cm:</label>
            <input type="number" id="inp_rect_l" min="1" max="10000" value="${this.dimensions.rect_area_l}" oninput="mathLab.onInputChange()">
          </div>
          <div class="input-field-group">
            <label>Breadth (b) in cm:</label>
            <input type="number" id="inp_rect_b" min="1" max="10000" value="${this.dimensions.rect_area_b}" oninput="mathLab.onInputChange()">
          </div>
        `;
      } else if (shape === 'square') {
        inputArea.innerHTML = `
          <div class="input-field-group">
            <label>Side (s) in cm:</label>
            <input type="number" id="inp_sq_s" min="1" max="10000" value="${this.dimensions.sq_area_s}" oninput="mathLab.onInputChange()">
          </div>
        `;
      } else if (shape === 'triangle') {
        inputArea.innerHTML = `
          <div class="input-field-group">
            <label>Base (b) in cm:</label>
            <input type="number" id="inp_tri_b" min="1" max="10000" value="${this.dimensions.tri_area_base}" oninput="mathLab.onInputChange()">
          </div>
          <div class="input-field-group">
            <label>Perpendicular Height (h) in cm:</label>
            <input type="number" id="inp_tri_h" min="1" max="10000" value="${this.dimensions.tri_area_height}" oninput="mathLab.onInputChange()">
          </div>
        `;
      }
    } else {
      if (shape === 'rectangle') {
        inputArea.innerHTML = `
          <div class="input-field-group">
            <label>Length (l) in cm:</label>
            <input type="number" id="inp_p_rect_l" min="1" max="10000" value="${this.dimensions.rect_peri_l}" oninput="mathLab.onInputChange()">
          </div>
          <div class="input-field-group">
            <label>Breadth (b) in cm:</label>
            <input type="number" id="inp_p_rect_b" min="1" max="10000" value="${this.dimensions.rect_peri_b}" oninput="mathLab.onInputChange()">
          </div>
        `;
      } else if (shape === 'square') {
        inputArea.innerHTML = `
          <div class="input-field-group">
            <label>Side (s) in cm:</label>
            <input type="number" id="inp_p_sq_s" min="1" max="10000" value="${this.dimensions.sq_peri_s}" oninput="mathLab.onInputChange()">
          </div>
        `;
      } else if (shape === 'triangle') {
        inputArea.innerHTML = `
          <div class="input-field-group">
            <label>Side 1 (a) in cm:</label>
            <input type="number" id="inp_p_tri_a" min="1" max="10000" value="${this.dimensions.tri_peri_a}" oninput="mathLab.onInputChange()">
          </div>
          <div class="input-field-group">
            <label>Side 2 (b) in cm:</label>
            <input type="number" id="inp_p_tri_b" min="1" max="10000" value="${this.dimensions.tri_peri_b}" oninput="mathLab.onInputChange()">
          </div>
          <div class="input-field-group">
            <label>Side 3 (c) in cm:</label>
            <input type="number" id="inp_p_tri_c" min="1" max="10000" value="${this.dimensions.tri_peri_c}" oninput="mathLab.onInputChange()">
          </div>
        `;
      }
    }
  },

  onInputChange() {
    const isArea = this.activeMode === 'area';
    const shape = this.activeShape;
    const cleanNum = (val, fallback = 1) => {
      const n = parseFloat(val);
      if (isNaN(n) || n <= 0) return fallback;
      return Math.min(10000000, n); // Support up to 10 million cm cleanly
    };

    if (isArea) {
      if (shape === 'rectangle') {
        const elL = document.getElementById('inp_rect_l');
        const elB = document.getElementById('inp_rect_b');
        if (elL) this.dimensions.rect_area_l = cleanNum(elL.value, 6);
        if (elB) this.dimensions.rect_area_b = cleanNum(elB.value, 3);
      } else if (shape === 'square') {
        const elS = document.getElementById('inp_sq_s');
        if (elS) this.dimensions.sq_area_s = cleanNum(elS.value, 4);
      } else if (shape === 'triangle') {
        const elB = document.getElementById('inp_tri_b');
        const elH = document.getElementById('inp_tri_h');
        if (elB) this.dimensions.tri_area_base = cleanNum(elB.value, 8);
        if (elH) this.dimensions.tri_area_height = cleanNum(elH.value, 5);
      }
    } else {
      if (shape === 'rectangle') {
        const elL = document.getElementById('inp_p_rect_l');
        const elB = document.getElementById('inp_p_rect_b');
        if (elL) this.dimensions.rect_peri_l = cleanNum(elL.value, 6);
        if (elB) this.dimensions.rect_peri_b = cleanNum(elB.value, 3);
      } else if (shape === 'square') {
        const elS = document.getElementById('inp_p_sq_s');
        if (elS) this.dimensions.sq_peri_s = cleanNum(elS.value, 4);
      } else if (shape === 'triangle') {
        const elA = document.getElementById('inp_p_tri_a');
        const elB = document.getElementById('inp_p_tri_b');
        const elC = document.getElementById('inp_p_tri_c');
        if (elA) this.dimensions.tri_peri_a = cleanNum(elA.value, 3);
        if (elB) this.dimensions.tri_peri_b = cleanNum(elB.value, 4);
        if (elC) this.dimensions.tri_peri_c = cleanNum(elC.value, 5);
      }
    }

    this.calculate();
  },

  resetDefaults() {
    this.dimensions = {
      rect_area_l: 6,
      rect_area_b: 3,
      sq_area_s: 4,
      tri_area_base: 8,
      tri_area_height: 5,
      rect_peri_l: 6,
      rect_peri_b: 3,
      sq_peri_s: 4,
      tri_peri_a: 3,
      tri_peri_b: 4,
      tri_peri_c: 5
    };
    this.renderFormulasAndInputs();
    this.calculate();
  },

  formatNum(n) {
    if (Number.isInteger(n)) {
      return n.toLocaleString('en-IN');
    }
    return n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  },

  calculate() {
    this.adjustCanvasSize();
    const isArea = this.activeMode === 'area';
    const shape = this.activeShape;
    const warningBox = document.getElementById('labWarningBox');
    if (warningBox) warningBox.classList.add('hidden');

    let steps = [];
    let finalAnswer = '';

    if (isArea) {
      if (shape === 'rectangle') {
        const l = this.dimensions.rect_area_l;
        const b = this.dimensions.rect_area_b;
        const area = l * b;
        steps = [
          { label: 'Step 1: Given Dimensions', math: `Length (l) = ${this.formatNum(l)} cm, Breadth (b) = ${this.formatNum(b)} cm` },
          { label: 'Step 2: Area Formula', math: `Area = Length × Breadth` },
          { label: 'Step 3: Substitute Values', math: `Area = ${this.formatNum(l)} × ${this.formatNum(b)}` },
          { label: 'Step 4: Multiply Units', math: `Area = ${this.formatNum(area)}` },
          { label: 'Step 5: Enclosed Surface Area', math: `Area = ${this.formatNum(area)} cm²` }
        ];
        finalAnswer = `${this.formatNum(area)} cm²`;
      } else if (shape === 'square') {
        const s = this.dimensions.sq_area_s;
        const area = s * s;
        steps = [
          { label: 'Step 1: Given Dimension', math: `Side (s) = ${this.formatNum(s)} cm  (All 4 sides equal)` },
          { label: 'Step 2: Square Area Formula', math: `Area = Side × Side = s²` },
          { label: 'Step 3: Substitute Value', math: `Area = ${this.formatNum(s)} × ${this.formatNum(s)}` },
          { label: 'Step 4: Total Unit Squares Count', math: `${this.formatNum(s)} rows × ${this.formatNum(s)} columns = ${this.formatNum(area)} units` },
          { label: 'Step 5: Final Area', math: `Area = ${this.formatNum(area)} cm²` }
        ];
        finalAnswer = `${this.formatNum(area)} cm²`;
      } else if (shape === 'triangle') {
        const b = this.dimensions.tri_area_base;
        const h = this.dimensions.tri_area_height;
        const area = 0.5 * b * h;
        steps = [
          { label: 'Step 1: Given Dimensions', math: `Base (b) = ${this.formatNum(b)} cm, Height (h) = ${this.formatNum(h)} cm` },
          { label: 'Step 2: Triangle Area Formula', math: `Area = ½ × Base × Perpendicular Height` },
          { label: 'Step 3: Substitute Values', math: `Area = ½ × ${this.formatNum(b)} × ${this.formatNum(h)}` },
          { label: 'Step 4: Product of Base & Height', math: `Area = ½ × (${this.formatNum(b * h)})` },
          { label: 'Step 5: Half of Bounding Box Area', math: `Area = ${this.formatNum(area)} cm²` }
        ];
        finalAnswer = `${this.formatNum(area)} cm²`;
      }
    } else {
      // Perimeter
      if (shape === 'rectangle') {
        const l = this.dimensions.rect_peri_l;
        const b = this.dimensions.rect_peri_b;
        const sum = l + b;
        const p = 2 * sum;
        steps = [
          { label: 'Step 1: All 4 Boundary Sides', math: `Two Lengths = ${this.formatNum(l)} cm, Two Breadths = ${this.formatNum(b)} cm` },
          { label: 'Step 2: Perimeter Formula', math: `P = 2 × (Length + Breadth)` },
          { label: 'Step 3: Add Length & Breadth in Brackets', math: `P = 2 × (${this.formatNum(l)} + ${this.formatNum(b)}) = 2 × (${this.formatNum(sum)})` },
          { label: 'Step 4: Multiply by 2 for Both Pairs', math: `P = 2 × ${this.formatNum(sum)} = ${this.formatNum(p)}` },
          { label: 'Step 5: Total Outer Boundary Length', math: `P = ${this.formatNum(p)} cm` }
        ];
        finalAnswer = `${this.formatNum(p)} cm`;
      } else if (shape === 'square') {
        const s = this.dimensions.sq_peri_s;
        const p = 4 * s;
        steps = [
          { label: 'Step 1: Side Length', math: `Side (s) = ${this.formatNum(s)} cm  (All 4 sides are equal)` },
          { label: 'Step 2: Perimeter Formula', math: `P = 4 × Side = s + s + s + s` },
          { label: 'Step 3: Substitute Side', math: `P = 4 × ${this.formatNum(s)}` },
          { label: 'Step 4: Sum of 4 Equal Edges', math: `P = ${this.formatNum(s)} + ${this.formatNum(s)} + ${this.formatNum(s)} + ${this.formatNum(s)} = ${this.formatNum(p)}` },
          { label: 'Step 5: Total Perimeter', math: `P = ${this.formatNum(p)} cm` }
        ];
        finalAnswer = `${this.formatNum(p)} cm`;
      } else if (shape === 'triangle') {
        const a = this.dimensions.tri_peri_a;
        const b = this.dimensions.tri_peri_b;
        const c = this.dimensions.tri_peri_c;

        // Triangle Inequality Theorem check:
        // Sum of any 2 sides must be strictly greater than 3rd side
        const isValid = (a + b > c) && (b + c > a) && (c + a > b);
        if (!isValid && warningBox) {
          warningBox.classList.remove('hidden');
          warningBox.innerHTML = `
            <strong>Triangle Inequality Alert:</strong> In any valid triangle, the sum of any two sides must be strictly greater than the third side!
            Here: (${this.formatNum(a)} + ${this.formatNum(b)} = ${this.formatNum(a + b)}) is not greater than ${this.formatNum(c)}. 
            These side lengths cannot meet in 2D space to form a closed triangle!
          `;
        }

        const p = a + b + c;
        steps = [
          { label: 'Step 1: The Three Edge Lengths', math: `Side 1 (a) = ${this.formatNum(a)} cm, Side 2 (b) = ${this.formatNum(b)} cm, Side 3 (c) = ${this.formatNum(c)} cm` },
          { label: 'Step 2: Triangle Inequality Check', math: `${this.formatNum(a)} + ${this.formatNum(b)} > ${this.formatNum(c)}  (${isValid ? 'Valid Closed Triangle ✓' : 'Geometric Violation ✗'})` },
          { label: 'Step 3: Perimeter Formula', math: `P = Side 1 + Side 2 + Side 3` },
          { label: 'Step 4: Sum of Three Continuous Edges', math: `P = ${this.formatNum(a)} + ${this.formatNum(b)} + ${this.formatNum(c)}` },
          { label: 'Step 5: Total Outer Boundary', math: `P = ${this.formatNum(p)} cm` }
        ];
        finalAnswer = `${this.formatNum(p)} cm`;
      }
    }

    this.renderStepByStep(steps, finalAnswer);
    this.startAnimation();
  },

  renderStepByStep(steps, finalAnswer) {
    const container = document.getElementById('calculationStepsList');
    if (!container) return;

    const isArea = this.activeMode === 'area';
    const shape = this.activeShape;
    const guides = {
      'area:rectangle': {
        why: 'Covering a rectangle with 1 cm × 1 cm unit squares forms rows and columns, so multiplying rows × columns counts every square cleanly.'
      },
      'area:square': {
        why: 'A square has all 4 sides equal, so Length = Breadth = Side (s), giving s × s unit squares inside.'
      },
      'area:triangle': {
        why: 'Any triangle occupies exact half of a rectangle sharing the same Base (b) and perpendicular Height (h), so Area = ½ × b × h.'
      },
      'perimeter:rectangle': {
        why: 'Walking completely around a rectangle crosses two Lengths and two Breadths: l + b + l + b = 2 × (l + b).'
      },
      'perimeter:square': {
        why: 'All 4 boundary sides share identical length s, so walking around sums s + s + s + s = 4 × s.'
      },
      'perimeter:triangle': {
        why: 'Perimeter is the total boundary distance walked along all three edges (a + b + c), provided any two sides exceed the third side.'
      }
    };
    const info = guides[`${isArea ? 'area' : 'perimeter'}:${shape}`] || guides['area:rectangle'];
    const total = steps.length;
    const isSingle = this.stepNavMode === 'single';
    const curIdx = Math.min(total - 1, Math.max(0, this.stepNavIndex));
    const shownIndices = isSingle ? [curIdx] : steps.map((_, i) => i);

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <span style="font-size:0.75rem;font-weight:800;color:var(--brand-primary, #38bdf8);">${isSingle ? `Step ${curIdx + 1} of ${total}` : `All ${total} Live Steps`}</span>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button class="ml-btn" onclick="mathLab.prevStepNav()" ${isSingle && curIdx === 0 ? 'disabled' : ''}>◀ Prev Step</button>
          <button class="ml-btn primary" onclick="mathLab.nextStepNav()" ${isSingle && curIdx >= total - 1 ? 'disabled' : ''}>Next Step ▶</button>
          ${isSingle ? `<button class="ml-btn" onclick="mathLab.showAllStepNav()">Show All (${total})</button>` : ''}
          <button class="ml-btn" onclick="mathLab.restartStepNav()">↺ Restart</button>
        </div>
      </div>
    ` + shownIndices.map(idx => {
      const s = steps[idx];
      return `
      <div class="calc-step-card step-revealed" id="stepCard_${idx}">
        <span class="step-badge">${s.label}</span>
        <div class="step-math">${s.math}</div>
        <div style="font-size:0.75rem;color:var(--text-sub,#94a3b8);margin-top:3px;">Why: ${idx === 1 || idx === 2 ? info.why : 'Follows exact order of operations preserving correct units.'}</div>
      </div>
    `; }).join('') + `
      <div class="final-answer-card">
        <span class="final-label">FINAL RESULT:</span>
        <span class="final-value">${finalAnswer}</span>
      </div>
      <div class="calc-step-card step-revealed" style="margin-top:8px; border-left:3px solid #38bdf8;">
        <span class="step-badge">💡 Why This Formula Works</span>
        <div class="step-math" style="font-size:0.8rem; font-weight:500;">${info.why}</div>
      </div>
    `;
  },

  getAnimSpeedInfo(val = this.animSpeed) {
    const allowed = [0.25, 0.5, 1, 1.5, 2];
    const parsed = parseFloat(val);
    const speed = allowed.includes(parsed) ? parsed : 1;
    return {
      value: speed,
      multiplier: speed,
      durationMs: this.BASE_ANIM_DURATION / speed,
      label: `${speed}x`,
      key: String(speed)
    };
  },

  setAnimationSpeed(val) {
    const info = this.getAnimSpeedInfo(val);
    this.animSpeed = info.value;

    const badge = document.getElementById('labAnimSpeedBadge');
    if (badge) badge.textContent = `${info.label}${info.value === 1 ? ' (Normal)' : ''}`;

    [0.25, 0.5, 1, 1.5, 2].forEach(spd => {
      const btn = document.getElementById(`ch6Spd_${String(spd).replace('.', '_')}`);
      if (btn) btn.classList.toggle('active', spd === info.value);
    });
  },

  syncPauseButton() {
    const btn = document.getElementById('btnCh6PauseResume');
    if (!btn) return;
    if (!this.animating && this.animProgress >= 1) {
      btn.textContent = '▶ Replay';
    } else {
      btn.textContent = this.animPaused ? '▶ Resume' : '⏸ Pause';
    }
  },

  toggleAnimPause() {
    if (!this.animating && this.animProgress >= 1) {
      this.startAnimation();
      return;
    }
    this.animPaused = !this.animPaused;
    if (!this.animPaused && this.animProgress < 1 && !this.animId) {
      this.resumeAnimLoop();
    } else {
      this.syncPauseButton();
    }
  },

  restartAnimation() {
    this.animPaused = false;
    this.startAnimation();
  },

  resumeAnimLoop() {
    if (this.animId) cancelAnimationFrame(this.animId);
    this.animating = true;
    let lastTime = performance.now();
    this.syncPauseButton();

    const loop = (time) => {
      const dt = Math.max(0, Math.min(100, time - lastTime));
      lastTime = time;
      if (this.animPaused) {
        this.animId = null;
        this.syncPauseButton();
        return;
      }
      const duration = this.getAnimSpeedInfo().durationMs;
      const progress = Math.min(1, this.animProgress + (dt / duration));
      this.animProgress = progress;

      const totalSteps = 5;
      const currentActiveStep = Math.floor(progress * totalSteps);
      for (let i = 0; i < totalSteps; i++) {
        const el = document.getElementById(`stepCard_${i}`);
        if (el) el.classList.toggle('step-revealed', i <= currentActiveStep);
      }

      this.drawCanvas(progress);

      if (progress < 1) {
        this.animId = requestAnimationFrame(loop);
      } else {
        this.animating = false;
        this.animId = null;
        this.syncPauseButton();
      }
    };
    this.animId = requestAnimationFrame(loop);
  },

  startAnimation() {
    if (this.animId) cancelAnimationFrame(this.animId);
    this.animPaused = false;
    this.animProgress = 0;
    this.resumeAnimLoop();
  },

  // =========================================================================
  // DYNAMIC MATHEMATICAL SCALING & CANVAS DRAWING ARCHITECTURE
  // =========================================================================
  getLayout(w, h) {
    const marginX = w < 440 ? 55 : 80;
    const topMargin = 34; // Dedicated top room for dimension labels
    const bottomLabelRoom = 32; // Dedicated bottom room for side labels
    const footerBarRoom = 44; // Dedicated room for fixed status bar
    
    const availW = Math.max(140, w - marginX * 2);
    const availH = Math.max(110, h - (topMargin + bottomLabelRoom + footerBarRoom));
    const statusBarY = h - 36;
    
    return {
      availW,
      availH,
      topMargin,
      bottomLabelRoom,
      statusBarY,
      marginX
    };
  },

  getCanvasPalette() {
    const isLight = document.body.classList.contains('light-theme') ||
      document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      return {
        isLight: true,
        bg: '#F8FAFC',
        ink: '#0F172A',
        mutedInk: '#475569',
        gridLine: '#CBD5E1',
        idleCellFill: 'rgba(148, 163, 184, 0.08)',
        ghostStroke: '#94A3B8',
        dashedBox: '#64748B',
        blue: '#1D4ED8',
        blueFill: 'rgba(29, 78, 216, 0.14)',
        blueGrid: 'rgba(29, 78, 216, 0.25)',
        green: '#047857',
        greenFill: 'rgba(4, 120, 87, 0.16)',
        greenGrid: 'rgba(4, 120, 87, 0.28)',
        amber: '#B45309',
        amberBase: 0.14,
        amberSpan: 0.22,
        rose: '#BE123C',
        roseFill: 'rgba(190, 18, 60, 0.07)',
        tracerDot: '#4338CA',
        statusBg: '#EEF2F8',
        statusText: '#0F172A'
      };
    }
    return {
      isLight: false,
      bg: '#0B1120',
      ink: '#F1F5F9',
      mutedInk: '#94A3B8',
      gridLine: 'rgba(148, 163, 184, 0.18)',
      idleCellFill: 'rgba(148, 163, 184, 0.04)',
      ghostStroke: 'rgba(148, 163, 184, 0.28)',
      dashedBox: 'rgba(148, 163, 184, 0.36)',
      blue: '#38BDF8',
      blueFill: 'rgba(56, 189, 248, 0.22)',
      blueGrid: 'rgba(56, 189, 248, 0.22)',
      green: '#34D399',
      greenFill: 'rgba(52, 211, 153, 0.22)',
      greenGrid: 'rgba(52, 211, 153, 0.24)',
      amber: '#FBBF24',
      amberBase: 0.14,
      amberSpan: 0.24,
      rose: '#FB7185',
      roseFill: 'rgba(251, 113, 133, 0.08)',
      tracerDot: '#FBBF24',
      statusBg: '#131C31',
      statusText: '#F1F5F9'
    };
  },

  drawCanvas(progress) {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const pal = this.getCanvasPalette();

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const isArea = this.activeMode === 'area';
    const shape = this.activeShape;

    if (isArea) {
      if (shape === 'rectangle') {
        this.drawAreaRectangle(ctx, w, h, progress);
      } else if (shape === 'square') {
        this.drawAreaSquare(ctx, w, h, progress);
      } else if (shape === 'triangle') {
        this.drawAreaTriangle(ctx, w, h, progress);
      }
    } else {
      if (shape === 'rectangle') {
        this.drawPerimeterRectangle(ctx, w, h, progress);
      } else if (shape === 'square') {
        this.drawPerimeterSquare(ctx, w, h, progress);
      } else if (shape === 'triangle') {
        this.drawPerimeterTriangle(ctx, w, h, progress);
      }
    }
  },

  // 1. AREA: RECTANGLE WITH DYNAMIC PERCEPTUAL SCALING & ADAPTIVE GRID
  drawAreaRectangle(ctx, w, h, progress) {
    const layout = this.getLayout(w, h);
    const l = Math.max(1, this.dimensions.rect_area_l);
    const b = Math.max(1, this.dimensions.rect_area_b);

    // Visual aspect ratio clamping [0.22 to 4.5] prevents needle/sliver collapse
    const trueRatio = l / b;
    const visRatio = Math.max(0.22, Math.min(4.5, trueRatio));

    let plotW, plotH;
    if (visRatio >= 1) {
      plotW = Math.min(layout.availW, layout.availH * visRatio);
      plotH = Math.max(40, plotW / visRatio);
      if (plotH > layout.availH) {
        plotH = layout.availH;
        plotW = Math.max(40, plotH * visRatio);
      }
    } else {
      plotH = Math.min(layout.availH, layout.availW / visRatio);
      plotW = Math.max(40, plotH * visRatio);
      if (plotW > layout.availW) {
        plotW = layout.availW;
        plotH = Math.max(40, plotW / visRatio);
      }
    }

    const ox = (w - plotW) / 2;
    const oy = layout.topMargin + (layout.availH - plotH) / 2;

    const totalArea = l * b;
    const isSmallGrid = (l <= 25 && b <= 20);

    const pal = this.getCanvasPalette();
    if (isSmallGrid) {
      // Draw exact unit squares
      const cellW = plotW / l;
      const cellH = plotH / b;
      const activeCells = Math.floor(progress * totalArea);

      let counter = 1;
      for (let r = 0; r < b; r++) {
        for (let c = 0; c < l; c++) {
          const x = ox + c * cellW;
          const y = oy + r * cellH;
          const isFilled = counter <= activeCells;

          ctx.fillStyle = isFilled ? pal.blueFill : pal.idleCellFill;
          ctx.fillRect(x, y, cellW, cellH);

          ctx.strokeStyle = isFilled ? pal.blue : pal.gridLine;
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, cellW, cellH);

          if (isFilled && cellW >= 22 && cellH >= 18) {
            ctx.fillStyle = pal.ink;
            ctx.font = `600 ${Math.min(12, Math.floor(cellW * 0.4))}px JetBrains Mono, monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(counter, x + cellW / 2, y + cellH / 2);
          }
          counter++;
        }
      }
    } else {
      // Smooth progress sweep fill for large dimensions
      const fillW = plotW * progress;
      ctx.fillStyle = pal.blueFill;
      ctx.fillRect(ox, oy, fillW, plotH);

      // Adaptive representative grid blocks
      const numGridCols = Math.min(10, Math.max(4, Math.round(plotW / 45)));
      const numGridRows = Math.min(8, Math.max(3, Math.round(plotH / 35)));

      ctx.strokeStyle = pal.blueGrid;
      ctx.lineWidth = 1;
      for (let i = 1; i < numGridCols; i++) {
        const gx = ox + (i * plotW) / numGridCols;
        ctx.beginPath(); ctx.moveTo(gx, oy); ctx.lineTo(gx, oy + plotH); ctx.stroke();
      }
      for (let j = 1; j < numGridRows; j++) {
        const gy = oy + (j * plotH) / numGridRows;
        ctx.beginPath(); ctx.moveTo(ox, gy); ctx.lineTo(ox + plotW, gy); ctx.stroke();
      }

      ctx.fillStyle = pal.ink;
      ctx.font = '600 13px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${this.formatNum(l)} Columns × ${this.formatNum(b)} Rows`, ox + plotW / 2, oy + plotH / 2);
    }

    // Outer boundary
    ctx.strokeStyle = pal.blue;
    ctx.lineWidth = 3;
    ctx.strokeRect(ox, oy, plotW, plotH);

    // Dimension labels showing exact entered values
    this.drawDimensionLabel(ctx, ox + plotW / 2, oy - 14, `Length = ${this.formatNum(l)} cm`, pal.blue, 'center');
    this.drawDimensionLabel(ctx, ox + plotW + 14, oy + plotH / 2, `Breadth = ${this.formatNum(b)} cm`, pal.blue, 'left');

    const countedArea = Math.floor(progress * totalArea);
    const statusText = isSmallGrid 
      ? `Unit Squares: ${this.formatNum(countedArea)} of ${this.formatNum(totalArea)} cm²` 
      : `Area = Length × Breadth = ${this.formatNum(l)} × ${this.formatNum(b)} = ${this.formatNum(countedArea)} cm²`;

    this.drawStatusBar(ctx, statusText, pal.blue);
  },

  // 2. AREA: SQUARE WITH DYNAMIC MATHEMATICAL SCALING
  drawAreaSquare(ctx, w, h, progress) {
    const layout = this.getLayout(w, h);
    const s = Math.max(1, this.dimensions.sq_area_s);
    const plotSize = Math.max(45, Math.min(layout.availW, layout.availH));
    const ox = (w - plotSize) / 2;
    const oy = layout.topMargin + (layout.availH - plotSize) / 2;

    const totalArea = s * s;
    const isSmallGrid = (s <= 20);

    const pal = this.getCanvasPalette();
    if (isSmallGrid) {
      const cellSize = plotSize / s;
      const activeCells = Math.floor(progress * totalArea);

      let counter = 1;
      for (let r = 0; r < s; r++) {
        for (let c = 0; c < s; c++) {
          const x = ox + c * cellSize;
          const y = oy + r * cellSize;
          const isFilled = counter <= activeCells;

          ctx.fillStyle = isFilled ? pal.greenFill : pal.idleCellFill;
          ctx.fillRect(x, y, cellSize, cellSize);

          ctx.strokeStyle = isFilled ? pal.green : pal.gridLine;
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, cellSize, cellSize);

          if (isFilled && cellSize >= 22) {
            ctx.fillStyle = pal.ink;
            ctx.font = `600 ${Math.min(12, Math.floor(cellSize * 0.4))}px JetBrains Mono, monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(counter, x + cellSize / 2, y + cellSize / 2);
          }
          counter++;
        }
      }
    } else {
      const fillW = plotSize * progress;
      ctx.fillStyle = pal.greenFill;
      ctx.fillRect(ox, oy, fillW, plotSize);

      const numGrid = Math.min(10, Math.max(4, Math.round(plotSize / 40)));
      ctx.strokeStyle = pal.greenGrid;
      ctx.lineWidth = 1;
      for (let i = 1; i < numGrid; i++) {
        const gx = ox + (i * plotSize) / numGrid;
        const gy = oy + (i * plotSize) / numGrid;
        ctx.beginPath(); ctx.moveTo(gx, oy); ctx.lineTo(gx, oy + plotSize); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, gy); ctx.lineTo(ox + plotSize, gy); ctx.stroke();
      }

      ctx.fillStyle = pal.ink;
      ctx.font = '600 13px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${this.formatNum(s)} × ${this.formatNum(s)} Unit Grid`, ox + plotSize / 2, oy + plotSize / 2);
    }

    ctx.strokeStyle = pal.green;
    ctx.lineWidth = 3;
    ctx.strokeRect(ox, oy, plotSize, plotSize);

    this.drawDimensionLabel(ctx, ox + plotSize / 2, oy - 14, `Side (s) = ${this.formatNum(s)} cm`, pal.green, 'center');
    this.drawDimensionLabel(ctx, ox + plotSize + 14, oy + plotSize / 2, `Side (s) = ${this.formatNum(s)} cm`, pal.green, 'left');

    const counted = Math.floor(progress * totalArea);
    this.drawStatusBar(ctx, `Area = Side² = ${this.formatNum(s)} × ${this.formatNum(s)} = ${this.formatNum(counted)} cm²`, pal.green);
  },

  // 3. AREA: TRIANGLE WITH DYNAMIC PERCEPTUAL SCALING & BOUNDING RECTANGLE
  drawAreaTriangle(ctx, w, h, progress) {
    const layout = this.getLayout(w, h);
    const base = Math.max(1, this.dimensions.tri_area_base);
    const height = Math.max(1, this.dimensions.tri_area_height);

    const trueRatio = base / height;
    const visRatio = Math.max(0.25, Math.min(3.8, trueRatio));

    let plotW, plotH;
    if (visRatio >= 1) {
      plotW = Math.min(layout.availW, layout.availH * visRatio);
      plotH = Math.max(45, plotW / visRatio);
      if (plotH > layout.availH) {
        plotH = layout.availH;
        plotW = Math.max(45, plotH * visRatio);
      }
    } else {
      plotH = Math.min(layout.availH, layout.availW / visRatio);
      plotW = Math.max(45, plotH * visRatio);
      if (plotW > layout.availW) {
        plotW = layout.availW;
        plotH = Math.max(45, plotW / visRatio);
      }
    }

    const ox = (w - plotW) / 2;
    const oy = layout.topMargin + (layout.availH - plotH) / 2;

    const pA = { x: ox, y: oy + plotH }; // bottom-left
    const pB = { x: ox + plotW, y: oy + plotH }; // bottom-right
    const pC = { x: ox + plotW * 0.42, y: oy }; // apex

    const pal = this.getCanvasPalette();
    // 1. Dashed Bounding Rectangle (Base × Height)
    ctx.strokeStyle = pal.dashedBox;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(ox, oy, plotW, plotH);
    ctx.setLineDash([]);

    ctx.fillStyle = pal.mutedInk;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`Bounding Box (Area = ${this.formatNum(base * height)} cm²)`, ox, oy - 12);

    // 2. Triangle Enclosed Region (Half Tint)
    ctx.fillStyle = `rgba(${pal.isLight ? '180, 83, 9' : '251, 191, 36'}, ${pal.amberBase + progress * pal.amberSpan})`;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.lineTo(pC.x, pC.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = pal.amber;
    ctx.lineWidth = 3;
    ctx.stroke();

    // 3. Perpendicular Height Line & Right-Angle Marker
    const footX = pC.x;
    const footY = pA.y;

    ctx.strokeStyle = pal.blue;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pC.x, pC.y);
    ctx.lineTo(footX, footY);
    ctx.stroke();
    ctx.setLineDash([]);

    const mSize = Math.min(12, Math.max(6, plotH * 0.1));
    ctx.strokeStyle = pal.blue;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(footX, footY - mSize, mSize, mSize);

    // Labels
    this.drawDimensionLabel(ctx, ox + plotW / 2, oy + plotH + 16, `Base (b) = ${this.formatNum(base)} cm`, pal.amber, 'center');
    this.drawDimensionLabel(ctx, footX - 8, oy + plotH / 2, `Height = ${this.formatNum(height)} cm`, pal.blue, 'right');

    const triArea = 0.5 * base * height;
    const counted = (progress * triArea);
    this.drawStatusBar(ctx, `Triangle Area = ½ × Base × Height = ½ × ${this.formatNum(base)} × ${this.formatNum(height)} = ${this.formatNum(counted)} cm²`, pal.amber);
  },

  // 4. PERIMETER: RECTANGLE WITH CONTINUOUS BOUNDARY TRACING
  drawPerimeterRectangle(ctx, w, h, progress) {
    const layout = this.getLayout(w, h);
    const l = Math.max(1, this.dimensions.rect_peri_l);
    const b = Math.max(1, this.dimensions.rect_peri_b);

    const trueRatio = l / b;
    const visRatio = Math.max(0.22, Math.min(4.5, trueRatio));

    let plotW, plotH;
    if (visRatio >= 1) {
      plotW = Math.min(layout.availW, layout.availH * visRatio);
      plotH = Math.max(40, plotW / visRatio);
      if (plotH > layout.availH) {
        plotH = layout.availH;
        plotW = Math.max(40, plotH * visRatio);
      }
    } else {
      plotH = Math.min(layout.availH, layout.availW / visRatio);
      plotW = Math.max(40, plotH * visRatio);
      if (plotW > layout.availW) {
        plotW = layout.availW;
        plotH = Math.max(40, plotW / visRatio);
      }
    }

    const ox = (w - plotW) / 2;
    const oy = layout.topMargin + (layout.availH - plotH) / 2;

    const pal = this.getCanvasPalette();
    ctx.fillStyle = pal.roseFill;
    ctx.fillRect(ox, oy, plotW, plotH);

    ctx.strokeStyle = pal.ghostStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(ox, oy, plotW, plotH);

    // Continuous perimeter tracing path (Top -> Right -> Bottom -> Left)
    const totalP = (l + b) * 2;
    const currentUnits = progress * totalP;
    const currentPx = progress * (plotW + plotH) * 2;

    ctx.strokeStyle = pal.rose;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ox, oy);

    let tracer = { x: ox, y: oy };

    if (currentPx <= plotW) {
      tracer = { x: ox + currentPx, y: oy };
      ctx.lineTo(tracer.x, tracer.y);
    } else if (currentPx <= plotW + plotH) {
      ctx.lineTo(ox + plotW, oy);
      tracer = { x: ox + plotW, y: oy + (currentPx - plotW) };
      ctx.lineTo(tracer.x, tracer.y);
    } else if (currentPx <= plotW * 2 + plotH) {
      ctx.lineTo(ox + plotW, oy);
      ctx.lineTo(ox + plotW, oy + plotH);
      tracer = { x: ox + plotW - (currentPx - (plotW + plotH)), y: oy + plotH };
      ctx.lineTo(tracer.x, tracer.y);
    } else {
      ctx.lineTo(ox + plotW, oy);
      ctx.lineTo(ox + plotW, oy + plotH);
      ctx.lineTo(ox, oy + plotH);
      tracer = { x: ox, y: oy + plotH - (currentPx - (plotW * 2 + plotH)) };
      ctx.lineTo(tracer.x, tracer.y);
    }
    ctx.stroke();

    ctx.fillStyle = pal.tracerDot;
    ctx.beginPath();
    ctx.arc(tracer.x, tracer.y, 6, 0, Math.PI * 2);
    ctx.fill();

    // 4 Dimension labels
    this.drawDimensionLabel(ctx, ox + plotW / 2, oy - 14, `Top: ${this.formatNum(l)} cm`, pal.rose, 'center');
    this.drawDimensionLabel(ctx, ox + plotW / 2, oy + plotH + 16, `Bottom: ${this.formatNum(l)} cm`, pal.rose, 'center');
    this.drawDimensionLabel(ctx, ox - 14, oy + plotH / 2, `${this.formatNum(b)} cm`, pal.rose, 'right');
    this.drawDimensionLabel(ctx, ox + plotW + 14, oy + plotH / 2, `${this.formatNum(b)} cm`, pal.rose, 'left');

    this.drawStatusBar(ctx, `Boundary Traced: ${this.formatNum(currentUnits)} / ${this.formatNum(totalP)} cm`, pal.rose);
  },

  // 5. PERIMETER: SQUARE WITH BOUNDARY TRACING
  drawPerimeterSquare(ctx, w, h, progress) {
    const layout = this.getLayout(w, h);
    const s = Math.max(1, this.dimensions.sq_peri_s);
    const plotSize = Math.max(45, Math.min(layout.availW, layout.availH));
    const ox = (w - plotSize) / 2;
    const oy = layout.topMargin + (layout.availH - plotSize) / 2;

    const pal = this.getCanvasPalette();
    ctx.fillStyle = pal.greenFill;
    ctx.fillRect(ox, oy, plotSize, plotSize);

    ctx.strokeStyle = pal.ghostStroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(ox, oy, plotSize, plotSize);

    const totalP = s * 4;
    const currentUnits = progress * totalP;
    const currentPx = progress * plotSize * 4;

    ctx.strokeStyle = pal.green;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ox, oy);

    let tracer = { x: ox, y: oy };

    if (currentPx <= plotSize) {
      tracer = { x: ox + currentPx, y: oy };
      ctx.lineTo(tracer.x, tracer.y);
    } else if (currentPx <= plotSize * 2) {
      ctx.lineTo(ox + plotSize, oy);
      tracer = { x: ox + plotSize, y: oy + (currentPx - plotSize) };
      ctx.lineTo(tracer.x, tracer.y);
    } else if (currentPx <= plotSize * 3) {
      ctx.lineTo(ox + plotSize, oy);
      ctx.lineTo(ox + plotSize, oy + plotSize);
      tracer = { x: ox + plotSize - (currentPx - plotSize * 2), y: oy + plotSize };
      ctx.lineTo(tracer.x, tracer.y);
    } else {
      ctx.lineTo(ox + plotSize, oy);
      ctx.lineTo(ox + plotSize, oy + plotSize);
      ctx.lineTo(ox, oy + plotSize);
      tracer = { x: ox, y: oy + plotSize - (currentPx - plotSize * 3) };
      ctx.lineTo(tracer.x, tracer.y);
    }
    ctx.stroke();

    ctx.fillStyle = pal.tracerDot;
    ctx.beginPath();
    ctx.arc(tracer.x, tracer.y, 6, 0, Math.PI * 2);
    ctx.fill();

    this.drawDimensionLabel(ctx, ox + plotSize / 2, oy - 14, `s = ${this.formatNum(s)} cm`, pal.green, 'center');
    this.drawDimensionLabel(ctx, ox + plotSize / 2, oy + plotSize + 16, `s = ${this.formatNum(s)} cm`, pal.green, 'center');
    this.drawDimensionLabel(ctx, ox - 14, oy + plotSize / 2, `s = ${this.formatNum(s)} cm`, pal.green, 'right');
    this.drawDimensionLabel(ctx, ox + plotSize + 14, oy + plotSize / 2, `s = ${this.formatNum(s)} cm`, pal.green, 'left');

    this.drawStatusBar(ctx, `P = 4 × Side = 4 × ${this.formatNum(s)} = ${this.formatNum(currentUnits)} cm`, pal.green);
  },

  // 6. PERIMETER: TRIANGLE (TRIANGLE INEQUALITY CHECK & TRACING)
  drawPerimeterTriangle(ctx, w, h, progress) {
    const layout = this.getLayout(w, h);
    const a = Math.max(1, this.dimensions.tri_peri_a);
    const b = Math.max(1, this.dimensions.tri_peri_b);
    const c = Math.max(1, this.dimensions.tri_peri_c);

    const isValid = (a + b > c) && (b + c > a) && (c + a > b);

    const pal = this.getCanvasPalette();
    if (!isValid) {
      // Draw open geometry explaining failure to close
      const plotW = Math.min(layout.availW, 280);
      const ox = (w - plotW) / 2;
      const oy = layout.topMargin + layout.availH / 2;

      ctx.strokeStyle = pal.rose;
      ctx.lineWidth = 3;
      // Draw base c
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + plotW, oy);
      ctx.stroke();

      // Draw side a and side b unable to touch
      const lenA = Math.min(plotW * 0.45, (a / c) * plotW);
      const lenB = Math.min(plotW * 0.45, (b / c) * plotW);

      ctx.strokeStyle = pal.amber;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + lenA * 0.8, oy - lenA * 0.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(ox + plotW, oy);
      ctx.lineTo(ox + plotW - lenB * 0.8, oy - lenB * 0.5);
      ctx.stroke();

      ctx.fillStyle = pal.rose;
      ctx.font = '600 13px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Cannot close into a triangle!', w / 2, oy - 45);
      ctx.font = '12px JetBrains Mono, monospace';
      ctx.fillText(`Side 1 (${this.formatNum(a)}) + Side 2 (${this.formatNum(b)}) ≤ Side 3 (${this.formatNum(c)})`, w / 2, oy + 35);
      
      this.drawStatusBar(ctx, 'Triangle Inequality Violation: Sum of two sides must be > third side', pal.rose);
      return;
    }

    // Law of Cosines for angle at A opposite to side c
    let cosA = (b * b + a * a - c * c) / (2 * a * b);
    cosA = Math.max(-0.99, Math.min(0.99, cosA));
    const angleA = Math.acos(cosA);

    // Compute vertices coordinates relative to origin
    const ptAx = 0;
    const ptAy = 0;
    const ptBx = b;
    const ptBy = 0;
    const ptCx = a * Math.cos(angleA);
    const ptCy = a * Math.sin(angleA);

    const minX = Math.min(ptAx, ptBx, ptCx);
    const maxX = Math.max(ptAx, ptBx, ptCx);
    const triW = Math.max(1, maxX - minX);
    const triH = Math.max(1, ptCy);

    const scale = Math.min(layout.availW / triW, layout.availH / triH);
    const plotW = triW * scale;
    const plotH = triH * scale;

    const ox = (w - plotW) / 2 - minX * scale;
    const oy = layout.topMargin + (layout.availH - plotH) / 2 + plotH;

    const pA = { x: ox + ptAx * scale, y: oy - ptAy * scale };
    const pB = { x: ox + ptBx * scale, y: oy - ptBy * scale };
    const pC = { x: ox + ptCx * scale, y: oy - ptCy * scale };

    // Faint base
    ctx.fillStyle = `rgba(${pal.isLight ? '180, 83, 9' : '251, 191, 36'}, 0.08)`;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.lineTo(pC.x, pC.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = pal.ghostStroke;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Continuous tracing: pA -> pB (b), pB -> pC (c), pC -> pA (a)
    const totalP = a + b + c;
    const currentUnits = progress * totalP;

    ctx.strokeStyle = pal.amber;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);

    let tracer = { x: pA.x, y: pA.y };

    if (currentUnits <= b) {
      const frac = currentUnits / b;
      tracer = { x: pA.x + (pB.x - pA.x) * frac, y: pA.y + (pB.y - pA.y) * frac };
      ctx.lineTo(tracer.x, tracer.y);
    } else if (currentUnits <= b + c) {
      ctx.lineTo(pB.x, pB.y);
      const frac = (currentUnits - b) / c;
      tracer = { x: pB.x + (pC.x - pB.x) * frac, y: pB.y + (pC.y - pB.y) * frac };
      ctx.lineTo(tracer.x, tracer.y);
    } else {
      ctx.lineTo(pB.x, pB.y);
      ctx.lineTo(pC.x, pC.y);
      const frac = Math.min(1, (currentUnits - (b + c)) / a);
      tracer = { x: pC.x + (pA.x - pC.x) * frac, y: pC.y + (pA.y - pC.y) * frac };
      ctx.lineTo(tracer.x, tracer.y);
    }
    ctx.stroke();

    ctx.fillStyle = pal.tracerDot;
    ctx.beginPath();
    ctx.arc(tracer.x, tracer.y, 6, 0, Math.PI * 2);
    ctx.fill();

    // 3 Edge Labels
    this.drawDimensionLabel(ctx, (pA.x + pB.x) / 2, pA.y + 16, `Side 2 = ${this.formatNum(b)} cm`, pal.amber, 'center');
    this.drawDimensionLabel(ctx, (pB.x + pC.x) / 2 + 14, (pB.y + pC.y) / 2, `Side 3 = ${this.formatNum(c)} cm`, pal.amber, 'left');
    this.drawDimensionLabel(ctx, (pC.x + pA.x) / 2 - 14, (pC.y + pA.y) / 2, `Side 1 = ${this.formatNum(a)} cm`, pal.amber, 'right');

    this.drawStatusBar(ctx, `Perimeter = ${this.formatNum(a)} + ${this.formatNum(b)} + ${this.formatNum(c)} = ${this.formatNum(currentUnits)} cm`, pal.amber);
  },

  drawDimensionLabel(ctx, x, y, text, color, align) {
    if (!this.canvas) return;
    ctx.fillStyle = color;
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    let fontSize = 12;
    if (w < 440 || text.length > 20) {
      fontSize = 10;
    } else if (text.length > 28) {
      fontSize = 9;
    }
    ctx.font = `600 ${fontSize}px JetBrains Mono, monospace`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';

    // Clamped strictly within safe zone (never reaches status bar at h - 36)
    let cx = x;
    if (align === 'center') {
      cx = Math.max(50, Math.min(w - 50, x));
    } else if (align === 'left') {
      cx = Math.min(w - 75, Math.max(8, x));
    } else if (align === 'right') {
      cx = Math.max(75, Math.min(w - 8, x));
    }
    const cy = Math.max(16, Math.min(h - 48, y));
    ctx.fillText(text, cx, cy);
  },

  drawStatusBar(ctx, text, color) {
    if (!this.canvas) return;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const boxW = Math.min(w - 24, 520);
    const boxX = (w - boxW) / 2;
    const boxY = h - 36;
    const boxH = 28;

    const pal = this.getCanvasPalette();
    ctx.fillStyle = pal.statusBg;
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.fillStyle = pal.statusText;
    const fontSize = w < 440 ? 10 : 12;
    ctx.font = `600 ${fontSize}px Plus Jakarta Sans, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, boxX + boxW / 2, boxY + boxH / 2);
  }
};

window.mathLab = mathLab;
