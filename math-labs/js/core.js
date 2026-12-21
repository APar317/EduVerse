/**
 * EduVerse — MathLabCore (Shared Simulation Shell, SVG Primitives & Math Engine)
 * Used across Chapters 1, 3, 4, 5, 7, 8, 9, 10 of NCERT Class 6 Ganita Prakash
 */
(function (global) {
  'use strict';

  const MathLabHelpers = {
    W: 680,
    H: 420,

    clamp(v, min, max) {
      if (!Number.isFinite(v)) return min;
      return Math.max(min, Math.min(max, v));
    },

    round1(v) { return Math.round(v * 10) / 10; },
    round2(v) { return Math.round(v * 100) / 100; },

    parseIntSafe(raw, min, max, fallback) {
      const s = String(raw == null ? '' : raw).trim();
      if (!s || !/^-?\d+$/.test(s)) {
        return { ok: false, val: fallback, msg: `Please enter a whole number between ${min} and ${max}.` };
      }
      const n = parseInt(s, 10);
      if (!Number.isFinite(n) || n < min || n > max) {
        return { ok: false, val: this.clamp(n, min, max), msg: `Value must be between ${min} and ${max}.` };
      }
      return { ok: true, val: n, msg: '' };
    },

    dist(a, b) {
      return Math.hypot(b.x - a.x, b.y - a.y);
    },

    normDeg(deg) {
      let d = deg % 360;
      if (d < 0) d += 360;
      return d;
    },

    angleDeg(o, p) {
      const r = Math.atan2(-(p.y - o.y), p.x - o.x);
      return this.normDeg((r * 180) / Math.PI);
    },

    pointAt(o, deg, len) {
      const r = (deg * Math.PI) / 180;
      return { x: o.x + len * Math.cos(r), y: o.y - len * Math.sin(r) };
    },

    gcd(a, b) {
      a = Math.abs(Math.trunc(a));
      b = Math.abs(Math.trunc(b));
      while (b !== 0) { const t = b; b = a % b; a = t; }
      return a || 1;
    },

    lcm(a, b) {
      if (!a || !b) return 0;
      return Math.abs(Math.trunc(a) * Math.trunc(b)) / this.gcd(a, b);
    },

    isPrime(n) {
      n = Math.trunc(n);
      if (n < 2) return false;
      if (n === 2) return true;
      if (n % 2 === 0) return false;
      for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return false;
      }
      return true;
    },

    getFactors(n) {
      n = Math.trunc(n);
      if (n < 1) return [];
      const res = [];
      for (let i = 1; i * i <= n; i++) {
        if (n % i === 0) {
          res.push(i);
          if (i !== n / i) res.push(n / i);
        }
      }
      return res.sort((x, y) => x - y);
    },

    getFactorPairs(n) {
      n = Math.trunc(n);
      if (n < 1) return [];
      const pairs = [];
      for (let i = 1; i * i <= n; i++) {
        if (n % i === 0) pairs.push([i, n / i]);
      }
      return pairs;
    },

    primesUpTo(limit) {
      const arr = [];
      for (let i = 2; i <= limit; i++) {
        if (this.isPrime(i)) arr.push(i);
      }
      return arr;
    },

    simplifyFrac(n, d) {
      if (d === 0) return { n: 0, d: 1, invalid: true };
      const sign = d < 0 ? -1 : 1;
      n *= sign;
      d = Math.abs(d);
      if (n === 0) return { n: 0, d: 1 };
      const g = this.gcd(Math.abs(n), d);
      return { n: n / g, d: d / g };
    },

    compareFracs(a, dA, b, dB) {
      const left = a * dB;
      const right = b * dA;
      if (left < right) return -1;
      if (left > right) return 1;
      return 0;
    },

    reflectPointAcrossLine(pt, lineCenter, deg) {
      const rad = (deg * Math.PI) / 180;
      const ux = Math.cos(rad);
      const uy = -Math.sin(rad);
      const vx = pt.x - lineCenter.x;
      const vy = pt.y - lineCenter.y;
      const dot = vx * ux + vy * uy;
      const projX = lineCenter.x + dot * ux;
      const projY = lineCenter.y + dot * uy;
      return {
        x: 2 * projX - pt.x,
        y: 2 * projY - pt.y,
        foot: { x: projX, y: projY }
      };
    },

    rotatePoint(pt, center, degCW) {
      const rad = (degCW * Math.PI) / 180;
      const dx = pt.x - center.x;
      const dy = pt.y - center.y;
      return {
        x: center.x + dx * Math.cos(rad) - dy * Math.sin(rad),
        y: center.y + dx * Math.sin(rad) + dy * Math.cos(rad)
      };
    },

    formatIndian(n) {
      const num = Math.trunc(Number(n));
      if (!Number.isFinite(num)) return String(n);
      const neg = num < 0 ? '-' : '';
      const s = String(Math.abs(num));
      if (s.length <= 3) return neg + s;
      const last3 = s.slice(-3);
      const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
      return neg + rest + ',' + last3;
    },

    formatIntl(n) {
      const num = Math.trunc(Number(n));
      if (!Number.isFinite(num)) return String(n);
      return num.toLocaleString('en-US');
    },

    lineIntersection(a1, a2, b1, b2) {
      const x1 = a1.x, y1 = a1.y, x2 = a2.x, y2 = a2.y;
      const x3 = b1.x, y3 = b1.y, x4 = b2.x, y4 = b2.y;
      const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
      if (Math.abs(denom) < 1e-6) return null;
      const px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / denom;
      const py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / denom;
      return { x: px, y: py };
    },

    escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    },

    svgCoordPlane(opts = {}) {
      const { ox = 340, oy = 210, step = 30, minX = -9, maxX = 9, minY = -6, maxY = 6, showQuadrants = false } = opts;
      let out = '';
      for (let gx = minX; gx <= maxX; gx++) {
        const x = ox + gx * step;
        const isAxis = gx === 0;
        out += `<line x1="${x}" y1="${oy - maxY * step - 12}" x2="${x}" y2="${oy - minY * step + 12}" stroke="${isAxis ? 'var(--ml-sub)' : 'var(--ml-grid-major)'}" stroke-width="${isAxis ? 2 : 0.9}" ${isAxis ? 'marker-start="url(#mlArr_sub)" marker-end="url(#mlArr_sub)"' : ''} />`;
        if (!isAxis && gx % 2 === 0 || (Math.abs(gx) <= 5 && gx !== 0 && step >= 34)) {
          out += `<text x="${x}" y="${oy + 14}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ml-muted)">${gx}</text>`;
        }
      }
      for (let gy = minY; gy <= maxY; gy++) {
        const y = oy - gy * step;
        const isAxis = gy === 0;
        out += `<line x1="${ox + minX * step - 12}" y1="${y}" x2="${ox + maxX * step + 12}" y2="${y}" stroke="${isAxis ? 'var(--ml-sub)' : 'var(--ml-grid-major)'}" stroke-width="${isAxis ? 2 : 0.9}" ${isAxis ? 'marker-start="url(#mlArr_sub)" marker-end="url(#mlArr_sub)"' : ''} />`;
        if (!isAxis && (gy % 2 === 0 || step >= 34)) {
          out += `<text x="${ox - 12}" y="${y + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--ml-muted)">${gy}</text>`;
        }
      }
      out += `<text x="${ox + maxX * step + 18}" y="${oy + 4}" font-size="12" font-weight="800" fill="var(--ml-sub)">X</text>`;
      out += `<text x="${ox + 8}" y="${oy - maxY * step - 12}" font-size="12" font-weight="800" fill="var(--ml-sub)">Y</text>`;
      out += `<text x="${ox - 9}" y="${oy + 14}" font-size="10.5" font-weight="800" fill="var(--ml-cyan)">O</text>`;
      if (showQuadrants) {
        out += `
          <text x="${ox + (maxX * step) * 0.55}" y="${oy - (maxY * step) * 0.55}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)" fill-opacity="0.45">Quadrant I (+, +)</text>
          <text x="${ox + (minX * step) * 0.55}" y="${oy - (maxY * step) * 0.55}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-purple)" fill-opacity="0.45">Quadrant II (−, +)</text>
          <text x="${ox + (minX * step) * 0.55}" y="${oy - (minY * step) * 0.55}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)" fill-opacity="0.45">Quadrant III (−, −)</text>
          <text x="${ox + (maxX * step) * 0.55}" y="${oy - (minY * step) * 0.55}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-green)" fill-opacity="0.45">Quadrant IV (+, −)</text>
        `;
      }
      return out;
    },

    svgDefs(showGrid = true, gridStep = 40) {
      return `
        <defs>
          ${showGrid ? `
            <pattern id="mlGridPat" width="${gridStep}" height="${gridStep}" patternUnits="userSpaceOnUse">
              <rect width="${gridStep}" height="${gridStep}" fill="var(--ml-canvas)" />
              <path d="M ${gridStep} 0 L 0 0 0 ${gridStep}" fill="none" stroke="var(--ml-grid-major)" stroke-width="1"/>
              <path d="M ${gridStep / 2} 0 L ${gridStep / 2} ${gridStep} M 0 ${gridStep / 2} L ${gridStep} ${gridStep / 2}" fill="none" stroke="var(--ml-grid-minor)" stroke-width="0.8"/>
            </pattern>
          ` : ''}
          ${[
            ['blue', 'var(--ml-blue)'],
            ['orange', 'var(--ml-orange)'],
            ['purple', 'var(--ml-purple)'],
            ['green', 'var(--ml-green)'],
            ['rose', 'var(--ml-rose)'],
            ['cyan', 'var(--ml-cyan)'],
            ['sub', 'var(--ml-sub)']
          ].map(([k, c]) => `
            <marker id="mlArr_${k}" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 1 2 L 11 6 L 1 10 z" fill="${c}" />
            </marker>
          `).join('')}
        </defs>
        <rect x="0" y="0" width="${this.W}" height="${this.H}" fill="${showGrid ? 'url(#mlGridPat)' : 'var(--ml-canvas)'}" />
      `;
    },

    svgPoint(pt, label = '', color = 'var(--ml-blue)', dragId = '', showLabel = true, offset = { dx: 10, dy: -10 }) {
      const attrs = dragId ? `data-drag="${dragId}" style="cursor:grab;"` : '';
      return `
        <g ${attrs}>
          <circle cx="${pt.x}" cy="${pt.y}" r="14" fill="transparent" />
          <circle cx="${pt.x}" cy="${pt.y}" r="6" fill="var(--ml-node-fill)" stroke="${color}" stroke-width="2.8" />
          <circle cx="${pt.x}" cy="${pt.y}" r="2.5" fill="${color}" />
          ${showLabel && label ? `
            <text x="${pt.x + offset.dx}" y="${pt.y + offset.dy}" fill="${color}" font-size="13.5" font-weight="800"
              style="paint-order:stroke;stroke:var(--ml-halo);stroke-width:4px;" pointer-events="none">${this.escapeHtml(label)}</text>
          ` : ''}
        </g>
      `;
    },

    svgNumberLine(opts) {
      const {
        x1 = 44, x2 = 636, y = 210,
        min = 0, max = 10, step = 1,
        markers = [], // [{ value, label, color, dragId }]
        jumps = [],   // [{ from, to, color, label }]
        highlightZero = true,
        subTicks = 0
      } = opts;
      const span = Math.max(1e-6, max - min);
      const toX = v => x1 + ((v - min) / span) * (x2 - x1);

      let out = `
        <line x1="${x1 - 14}" y1="${y}" x2="${x2 + 14}" y2="${y}" stroke="var(--ml-sub)" stroke-width="2.6"
          marker-start="url(#mlArr_sub)" marker-end="url(#mlArr_sub)" />
      `;

      // Ticks (guard iteration cap)
      const count = Math.min(80, Math.floor(span / Math.max(1e-4, step)) + 1);
      for (let i = 0; i < count; i++) {
        const val = Math.round((min + i * step) * 1000) / 1000;
        if (val > max + 1e-6) break;
        const tx = toX(val);
        const isZero = highlightZero && Math.abs(val) < 1e-6;
        out += `
          <line x1="${tx}" y1="${y - (isZero ? 12 : 7)}" x2="${tx}" y2="${y + (isZero ? 12 : 7)}"
            stroke="${isZero ? 'var(--ml-cyan)' : 'var(--ml-sub)'}" stroke-width="${isZero ? 2.6 : 1.4}" />
          <text x="${tx}" y="${y + 26}" text-anchor="middle" font-size="${isZero ? 13 : 11}" font-weight="${isZero ? 800 : 700}"
            fill="${isZero ? 'var(--ml-cyan)' : 'var(--ml-sub)'}">${val}</text>
        `;
        if (subTicks > 1 && i < count - 1) {
          for (let s = 1; s < subTicks; s++) {
            const sv = val + (step * s) / subTicks;
            if (sv <= max) {
              const sx = toX(sv);
              out += `<line x1="${sx}" y1="${y - 4}" x2="${sx}" y2="${y + 4}" stroke="var(--ml-muted)" stroke-width="1" />`;
            }
          }
        }
      }

      // Jump arcs
      jumps.forEach((j, idx) => {
        const fx = toX(this.clamp(j.from, min, max));
        const tx = toX(this.clamp(j.to, min, max));
        const mid = (fx + tx) / 2;
        const archH = Math.min(85, Math.max(26, Math.abs(tx - fx) * 0.42 + (idx % 2) * 14));
        const sweepY = y - archH;
        const col = j.color || 'var(--ml-orange)';
        const arrName = j.arr || 'orange';
        out += `
          <path d="M ${fx} ${y - 6} Q ${mid} ${sweepY}, ${tx} ${y - 8}" fill="none" stroke="${col}" stroke-width="2.5"
            stroke-dasharray="${j.dashed ? '5,4' : 'none'}" marker-end="url(#mlArr_${arrName})" />
          ${j.label ? `
            <text x="${mid}" y="${(y + sweepY) / 2 - 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${col}"
              style="paint-order:stroke;stroke:var(--ml-halo);stroke-width:4px;">${this.escapeHtml(j.label)}</text>
          ` : ''}
        `;
      });

      // Markers
      markers.forEach((m, idx) => {
        const mx = toX(this.clamp(m.value, min, max));
        const col = m.color || 'var(--ml-blue)';
        const dy = idx % 2 === 0 ? -18 : -34;
        out += this.svgPoint({ x: mx, y }, m.label != null ? String(m.label) : String(m.value), col, m.dragId || '', true, { dx: 0, dy });
      });

      return out;
    }
  };

  const MathLabCore = {
    chapters: {},
    activeChapterId: null,
    activeModId: null,
    mountEl: null,
    states: {},
    history: {},
    showLabels: true,
    showGrid: true,
    learnCollapsed: false,
    ctrlCollapsed: false,
    validationMsg: '',
    animRaf: null,
    animTimer: null,
    dragTarget: null,
    dragStart: null,
    dragMoved: false,
    onBackCallback: null,

    registerChapter(chId, config) {
      this.chapters[String(chId)] = config;
    },

    mount(selector, chId, initialModId = null, opts = {}) {
      this.cancelTimers();
      this.mountEl = typeof selector === 'string' ? document.querySelector(selector) : selector;
      this.activeChapterId = String(chId);
      this.onBackCallback = opts.onBack || null;
      this.validationMsg = '';
      const ch = this.chapters[this.activeChapterId];
      if (!this.mountEl || !ch) return false;

      const mods = ch.modules || [];
      const found = initialModId ? mods.find(m => m.id === initialModId) : null;
      this.activeModId = (found || mods[0]).id;
      this.ensureState(this.activeChapterId, this.activeModId);
      this.renderShell();
      return true;
    },

    unmount() {
      this.cancelTimers();
      if (this.mountEl) this.mountEl.innerHTML = '';
      this.mountEl = null;
      this.activeChapterId = null;
      this.activeModId = null;
    },

    getChapter() {
      return this.chapters[this.activeChapterId] || null;
    },

    getModule() {
      const ch = this.getChapter();
      if (!ch) return null;
      return ch.modules.find(m => m.id === this.activeModId) || ch.modules[0] || null;
    },

    stateKey(chId, modId) {
      return `${chId}::${modId}`;
    },

    ensureState(chId, modId) {
      const k = this.stateKey(chId, modId);
      if (!this.states[k]) {
        const ch = this.chapters[chId];
        const mod = ch && ch.modules.find(m => m.id === modId);
        if (mod && typeof mod.initState === 'function') {
          this.states[k] = mod.initState(MathLabHelpers);
        }
      }
      if (!this.history[k]) {
        this.history[k] = { past: [], future: [] };
      }
      return this.states[k];
    },

    getState() {
      return this.ensureState(this.activeChapterId, this.activeModId);
    },

    pushUndo() {
      const mod = this.getModule();
      if (!mod || !mod.supportsUndo) return;
      const k = this.stateKey(this.activeChapterId, this.activeModId);
      const h = this.history[k];
      if (!h) return;
      const snap = JSON.stringify(this.states[k]);
      if (h.past[h.past.length - 1] !== snap) {
        h.past.push(snap);
        if (h.past.length > 40) h.past.shift();
        h.future = [];
      }
    },

    undo() {
      const k = this.stateKey(this.activeChapterId, this.activeModId);
      const h = this.history[k];
      if (!h || !h.past.length) return;
      h.future.push(JSON.stringify(this.states[k]));
      this.states[k] = JSON.parse(h.past.pop());
      this.validationMsg = '';
      this.renderWorkspaceOnly();
      this.renderControlsOnly();
    },

    redo() {
      const k = this.stateKey(this.activeChapterId, this.activeModId);
      const h = this.history[k];
      if (!h || !h.future.length) return;
      h.past.push(JSON.stringify(this.states[k]));
      this.states[k] = JSON.parse(h.future.pop());
      this.validationMsg = '';
      this.renderWorkspaceOnly();
      this.renderControlsOnly();
    },

    selectModule(modId) {
      this.cancelTimers();
      this.activeModId = modId;
      this.validationMsg = '';
      this.ensureState(this.activeChapterId, modId);
      if (global.Class9Engine) global.Class9Engine.onModuleChange();
      if (typeof global.app !== 'undefined') {
        if (global.app.syncUrlRoute) global.app.syncUrlRoute();
        if (global.app.renderLeftSidebar) global.app.renderLeftSidebar();
      }
      this.renderShell();
    },

    resetModule() {
      this.cancelTimers();
      const mod = this.getModule();
      if (!mod) return;
      const k = this.stateKey(this.activeChapterId, this.activeModId);
      this.states[k] = mod.initState(MathLabHelpers);
      this.history[k] = { past: [], future: [] };
      this.validationMsg = '';
      this.renderShell();
    },

    clearModule() {
      const mod = this.getModule();
      if (!mod || typeof mod.onClear !== 'function') return;
      this.pushUndo();
      mod.onClear(this.getState(), this, MathLabHelpers);
      this.validationMsg = '';
      this.renderWorkspaceOnly();
      this.renderControlsOnly();
    },

    act(name, value, skipUndo = false) {
      const mod = this.getModule();
      if (!mod || typeof mod.action !== 'function') return;
      if (mod.supportsUndo && !skipUndo && !String(name).startsWith('tool')) {
        this.pushUndo();
      }
      const st = this.getState();
      this.validationMsg = '';
      const err = mod.action(st, name, value, this, MathLabHelpers);
      if (typeof err === 'string' && err) {
        this.validationMsg = err;
      }
      this.renderWorkspaceOnly();
      this.renderControlsOnly();
    },

    setValidation(msg) {
      this.validationMsg = msg || '';
      const box = this.mountEl && this.mountEl.querySelector('#mlValidationBox');
      if (box) {
        box.textContent = this.validationMsg;
        box.style.display = this.validationMsg ? 'block' : 'none';
      }
    },

    toggleLabels(val) {
      this.showLabels = !!val;
      this.renderWorkspaceOnly();
    },

    toggleGrid(val) {
      this.showGrid = !!val;
      this.renderWorkspaceOnly();
    },

    togglePanel(which) {
      if (which === 'learn') this.learnCollapsed = !this.learnCollapsed;
      if (which === 'ctrl') this.ctrlCollapsed = !this.ctrlCollapsed;
      const sel = which === 'learn' ? '.ml-learn-col' : '.ml-controls-col';
      const el = this.mountEl && this.mountEl.querySelector(sel);
      if (el) el.classList.toggle('collapsed', which === 'learn' ? this.learnCollapsed : this.ctrlCollapsed);
      const grid = this.mountEl && this.mountEl.querySelector('.ml-grid');
      if (grid) {
        grid.classList.toggle('learn-collapsed', !!this.learnCollapsed);
        grid.classList.toggle('ctrl-collapsed', !!this.ctrlCollapsed);
      }
      const btn = el && el.querySelector('.ml-collapse-btn');
      if (btn) {
        const isCol = which === 'learn' ? this.learnCollapsed : this.ctrlCollapsed;
        btn.textContent = isCol ? '» Show' : '« Hide';
      }
    },

    cancelTimers() {
      if (this.animRaf) {
        cancelAnimationFrame(this.animRaf);
        this.animRaf = null;
      }
      if (this.animTimer) {
        clearInterval(this.animTimer);
        this.animTimer = null;
      }
    },

    runAnim(durationMs, onStep) {
      this.cancelTimers();
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / durationMs);
        onStep(p);
        this.renderWorkspaceOnly();
        if (p < 1) {
          this.animRaf = requestAnimationFrame(tick);
        } else {
          this.animRaf = null;
          this.renderControlsOnly();
        }
      };
      this.animRaf = requestAnimationFrame(tick);
    },

    runInterval(ms, fn) {
      this.cancelTimers();
      this.animTimer = setInterval(() => {
        const keepGoing = fn();
        this.renderWorkspaceOnly();
        this.renderControlsOnly();
        if (keepGoing === false) {
          this.cancelTimers();
        }
      }, ms);
    },

    renderShell() {
      if (!this.mountEl) return;
      const ch = this.getChapter();
      const mod = this.getModule();
      if (!ch || !mod) return;

      const gradeNum = ch.grade || 6;
      const partTxt = ch.part === 1 ? ' • Part I' : ch.part === 2 ? ' • Part II' : '';
      const dispNum = ch.displayNum || ch.num;
      const bookName = gradeNum === 9 ? 'Ganita Manjari' : 'Ganita Prakash';
      const c9Bar = (gradeNum === 9 && global.Class9Engine) ? global.Class9Engine.renderTopStrip(ch, mod) : '';

      this.mountEl.innerHTML = `
        <div class="ml-root" id="mlLabRoot" data-chapter="${ch.num}" data-grade="${gradeNum}">
          <header class="ml-header">
            <div class="ml-title-group">
              <div class="ml-brand-badge" aria-hidden="true">${ch.icon || dispNum}</div>
              <div>
                <div class="ml-ch-kicker">NCERT Class ${gradeNum} • ${bookName}${partTxt} • Chapter ${dispNum}</div>
                <h1 class="ml-main-title">${MathLabHelpers.escapeHtml(ch.title)}</h1>
                <p class="ml-subtitle">${MathLabHelpers.escapeHtml(ch.subtitle)}</p>
              </div>
            </div>
            <div class="ml-header-actions">
              <span class="ml-tag">${ch.modules.length} Interactive Modules</span>
              ${this.onBackCallback ? `<button class="ml-btn" id="mlBackBtn" onclick="MathLabCore.goBack()" aria-label="Back to Chapters">&larr; Chapters</button>` : `<a class="ml-btn" href="${gradeNum >= 7 ? '/?grade=' + gradeNum + '&subj=Maths' : '/'}" style="text-decoration:none;">&larr; EduVerse Hub</a>`}
            </div>
          </header>

          <nav class="ml-mod-nav" role="tablist" aria-label="Chapter ${ch.num} Modules">
            ${ch.modules.map(m => `
              <button class="ml-mod-tab ${m.id === mod.id ? 'active' : ''}" role="tab"
                aria-selected="${m.id === mod.id ? 'true' : 'false'}"
                data-mod="${m.id}"
                onclick="MathLabCore.selectModule('${m.id}')">
                <span class="ml-mod-num">${m.num}</span>
                <span>${MathLabHelpers.escapeHtml(m.shortTitle || m.title)}</span>
              </button>
            `).join('')}
          </nav>

          ${c9Bar}

          <div class="ml-grid ${this.learnCollapsed ? 'learn-collapsed' : ''} ${this.ctrlCollapsed ? 'ctrl-collapsed' : ''}">
            <aside class="ml-panel ml-learn-col ${this.learnCollapsed ? 'collapsed' : ''}" id="mlLearnPanel">
              <div class="ml-panel-head">
                <h2 class="ml-panel-title">Learning Guide</h2>
                <button class="ml-collapse-btn" onclick="MathLabCore.togglePanel('learn')" aria-label="Toggle Learning Guide">${this.learnCollapsed ? '» Show' : '« Hide'}</button>
              </div>
              <div class="ml-panel-body" id="mlLearnBody" style="display:flex;flex-direction:column;gap:10px;"></div>
            </aside>

            <section class="ml-stage" aria-label="Interactive Workspace">
              <div class="ml-readouts" id="mlReadouts"></div>
              <div class="ml-workspace-canvas" id="mlWorkspaceCanvas"></div>
              <div id="c9StepsHost"></div>
              <div class="ml-observe-bar" id="mlObserveBar">
                <span class="ml-obs-head">Notice &amp; Observation</span>
                <div class="ml-obs-text" id="mlObsText"></div>
                <div class="ml-formula-line" id="mlFormulaLine"></div>
              </div>
            </section>

            <aside class="ml-panel ml-controls-col ${this.ctrlCollapsed ? 'collapsed' : ''}" id="mlControlsPanel">
              <div class="ml-panel-head">
                <h2 class="ml-panel-title">Controls &amp; Tools</h2>
                <button class="ml-collapse-btn" onclick="MathLabCore.togglePanel('ctrl')" aria-label="Toggle Controls Panel">${this.ctrlCollapsed ? '» Show' : '« Hide'}</button>
              </div>
              <div class="ml-panel-body" id="mlControlsBody" style="display:flex;flex-direction:column;gap:10px;"></div>
            </aside>
          </div>
        </div>
      `;

      this.renderLearningPanel();
      this.renderWorkspaceOnly();
      this.renderControlsOnly();
    },

    goBack() {
      this.cancelTimers();
      if (typeof this.onBackCallback === 'function') this.onBackCallback();
    },

    renderLearningPanel() {
      const el = this.mountEl && this.mountEl.querySelector('#mlLearnBody');
      const ch = this.getChapter();
      const mod = this.getModule();
      if (!el || !mod) return;
      if (ch && ch.grade === 9 && global.Class9Engine && global.Class9Engine.renderLearningPanel(el, ch, mod, MathLabHelpers)) {
        return;
      }

      el.innerHTML = `
        ${mod.isExtension ? `<span class="ml-ext-tag">Explore Further (Optional Extension)</span>` : ''}
        <h3 class="ml-topic-heading">${MathLabHelpers.escapeHtml(mod.title)}</h3>
        <div class="ml-box ml-box-blue">
          <strong class="ml-box-lbl">What you will explore</strong>
          ${MathLabHelpers.escapeHtml(mod.explore || mod.explanation || '')}
        </div>
        ${mod.keyTerms ? `
          <div class="ml-box ml-box-purple">
            <strong class="ml-box-lbl">Key Terms</strong>
            ${MathLabHelpers.escapeHtml(mod.keyTerms)}
          </div>
        ` : ''}
        ${mod.instruction ? `
          <div class="ml-box ml-box-orange">
            <strong class="ml-box-lbl">How to Experiment</strong>
            ${MathLabHelpers.escapeHtml(mod.instruction)}
          </div>
        ` : ''}
      `;
    },

    renderWorkspaceOnly() {
      const ch = this.getChapter();
      const mod = this.getModule();
      const st = this.getState();
      if (!mod || !this.mountEl) return;

      const isC9Quiz = !!(ch && ch.grade === 9 && global.Class9Engine && global.Class9Engine.mode === 'quiz');
      const ro = this.mountEl.querySelector('#mlReadouts');
      if (ro) {
        if (isC9Quiz) {
          ro.innerHTML = `<span class="ml-pill blue">Chapter ${ch.num} Assessment</span><span class="ml-pill green">60s Timer • Foundation / Medium / Hard</span>`;
        } else if (typeof mod.getReadout === 'function') {
          const pills = mod.getReadout(st, MathLabHelpers) || [];
          ro.innerHTML = pills.map(p => `<span class="ml-pill ${p.cls || ''}">${MathLabHelpers.escapeHtml(p.text)}</span>`).join('');
        }
      }

      const canvas = this.mountEl.querySelector('#mlWorkspaceCanvas');
      if (canvas) {
        if (isC9Quiz) {
          canvas.innerHTML = global.Class9Engine.renderQuizStage(ch, MathLabHelpers);
        } else {
          const overlay = (ch && ch.grade === 9 && global.Class9Engine) ? global.Class9Engine.renderStageOverlay(ch, mod, MathLabHelpers) : '';
          if (typeof mod.renderStage === 'function') {
            canvas.innerHTML = `${overlay}<div class="ml-html-stage">${mod.renderStage(st, this, MathLabHelpers)}</div>`;
          } else if (typeof mod.renderSVG === 'function') {
            const inner = mod.renderSVG(st, this, MathLabHelpers);
            canvas.innerHTML = `${overlay}<svg id="mlBoardSVG" class="ml-svg-board" viewBox="0 0 ${MathLabHelpers.W} ${MathLabHelpers.H}" xmlns="http://www.w3.org/2000/svg">${MathLabHelpers.svgDefs(this.showGrid, mod.gridStep || 40)}${inner}</svg>`;
          }
          this.attachCanvasEvents();
        }
      }

      const obsText = this.mountEl.querySelector('#mlObsText');
      if (obsText) {
        if (isC9Quiz) {
          obsText.textContent = 'Select or enter your answer before the 60-second timer ends. Read each mathematical explanation to strengthen conceptual mastery.';
        } else if (typeof mod.getObservation === 'function') {
          obsText.textContent = mod.getObservation(st, MathLabHelpers);
        }
      }

      const stepsHost = this.mountEl.querySelector('#c9StepsHost');
      if (stepsHost) {
        stepsHost.innerHTML = (!isC9Quiz && ch && ch.grade === 9 && global.Class9Engine)
          ? global.Class9Engine.renderStepsPanel(ch, mod, st, MathLabHelpers)
          : '';
      }

      const fLine = this.mountEl.querySelector('#mlFormulaLine');
      if (fLine) {
        const f = typeof mod.getFormula === 'function' ? mod.getFormula(st, MathLabHelpers) : '';
        fLine.textContent = f || '';
        fLine.style.display = f ? 'block' : 'none';
      }
    },

    renderControlsOnly() {
      const el = this.mountEl && this.mountEl.querySelector('#mlControlsBody');
      const mod = this.getModule();
      const st = this.getState();
      if (!el || !mod) return;

      const k = this.stateKey(this.activeChapterId, this.activeModId);
      const h = this.history[k] || { past: [], future: [] };
      const custom = typeof mod.renderControls === 'function' ? mod.renderControls(st, this, MathLabHelpers) : '';

      el.innerHTML = `
        <div id="mlValidationBox" class="ml-validation-msg" style="display:${this.validationMsg ? 'block' : 'none'};">${MathLabHelpers.escapeHtml(this.validationMsg)}</div>
        ${custom}
        <div class="ml-ctrl-group">
          ${mod.showLabelToggle !== false ? `
            <label class="ml-toggle-line">
              <span>Show Labels &amp; Values</span>
              <input type="checkbox" ${this.showLabels ? 'checked' : ''} onchange="MathLabCore.toggleLabels(this.checked)">
            </label>
          ` : ''}
          ${typeof mod.renderSVG === 'function' && mod.showGridToggle !== false ? `
            <label class="ml-toggle-line">
              <span>Show Background Grid</span>
              <input type="checkbox" ${this.showGrid ? 'checked' : ''} onchange="MathLabCore.toggleGrid(this.checked)">
            </label>
          ` : ''}
          ${mod.supportsUndo ? `
            <div class="ml-btn-row">
              <button class="ml-btn" ${h.past.length ? '' : 'disabled'} onclick="MathLabCore.undo()" aria-label="Undo">↩ Undo</button>
              <button class="ml-btn" ${h.future.length ? '' : 'disabled'} onclick="MathLabCore.redo()" aria-label="Redo">↪ Redo</button>
            </div>
          ` : ''}
          <div class="ml-btn-row">
            ${typeof mod.onClear === 'function' ? `<button class="ml-btn" onclick="MathLabCore.clearModule()">🗑 Clear</button>` : ''}
            <button class="ml-btn" onclick="MathLabCore.resetModule()">↺ Reset</button>
          </div>
        </div>
      `;
    },

    toSvgPos(svgEl, clientX, clientY) {
      const r = svgEl.getBoundingClientRect();
      return {
        x: MathLabHelpers.clamp(((clientX - r.left) / (r.width || 1)) * MathLabHelpers.W, 6, MathLabHelpers.W - 6),
        y: MathLabHelpers.clamp(((clientY - r.top) / (r.height || 1)) * MathLabHelpers.H, 6, MathLabHelpers.H - 6)
      };
    },

    attachCanvasEvents() {
      const svgEl = this.mountEl && this.mountEl.querySelector('#mlBoardSVG');
      if (!svgEl) return;
      const mod = this.getModule();

      svgEl.onpointerdown = (e) => {
        const pos = this.toSvgPos(svgEl, e.clientX, e.clientY);
        const dragEl = e.target.closest ? e.target.closest('[data-drag]') : null;
        this.dragTarget = dragEl ? dragEl.getAttribute('data-drag') : null;
        this.dragStart = pos;
        this.dragMoved = false;
        if (this.dragTarget && mod && mod.supportsUndo) {
          this.pushUndo();
        }
        if (this.dragTarget && svgEl.setPointerCapture) {
          try { svgEl.setPointerCapture(e.pointerId); } catch (_) {}
        }
      };

      svgEl.onpointermove = (e) => {
        if (!this.dragTarget || !mod || typeof mod.onDrag !== 'function') return;
        const pos = this.toSvgPos(svgEl, e.clientX, e.clientY);
        if (this.dragStart && MathLabHelpers.dist(this.dragStart, pos) > 2.5) {
          this.dragMoved = true;
        }
        mod.onDrag(this.getState(), this.dragTarget, pos, this, MathLabHelpers);
        this.renderWorkspaceOnly();
      };

      svgEl.onpointerup = (e) => {
        const pos = this.toSvgPos(svgEl, e.clientX, e.clientY);
        const dragged = !!this.dragTarget && this.dragMoved;
        this.dragTarget = null;
        if (!mod) return;
        if (dragged) {
          this.renderControlsOnly();
          return;
        }
        if (typeof mod.onCanvasClick === 'function') {
          if (mod.supportsUndo) this.pushUndo();
          mod.onCanvasClick(this.getState(), pos, e.target, this, MathLabHelpers);
          this.renderWorkspaceOnly();
          this.renderControlsOnly();
        }
      };
    }
  };

  if (global) {
    global.MathLabHelpers = MathLabHelpers;
    global.MathLabCore = MathLabCore;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MathLabHelpers, MathLabCore };
  }
})(typeof window !== 'undefined' ? window : globalThis);
