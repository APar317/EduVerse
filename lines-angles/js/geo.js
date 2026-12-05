/**
 * LINES & ANGLES LAB — geo.js
 * Core 2D Euclidean Geometry Engine & Reusable SVG Primitives
 * Coordinate convention: SVG screen space (W x H), mathematical angles CCW from +X axis (UP = 90 deg)
 */

const LAGeo = {
  W: 660,
  H: 430,
  PX_PER_CM: 40,

  clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  },

  round1(val) {
    return Math.round(val * 10) / 10;
  },

  round2(val) {
    return Math.round(val * 100) / 100;
  },

  dist(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  },

  toCm(px) {
    return this.round1(px / this.PX_PER_CM);
  },

  // Standard mathematical angle in [0, 360) CCW from +X axis (Right=0, Up=90, Left=180, Down=270)
  angleDeg(origin, pt) {
    const rad = Math.atan2(-(pt.y - origin.y), pt.x - origin.x);
    let deg = (rad * 180) / Math.PI;
    if (deg < 0) deg += 360;
    return deg;
  },

  pointAt(origin, deg, len) {
    const rad = (deg * Math.PI) / 180;
    return {
      x: origin.x + len * Math.cos(rad),
      y: origin.y - len * Math.sin(rad)
    };
  },

  normDeg(deg) {
    let d = deg % 360;
    if (d < 0) d += 360;
    return d;
  },

  ccwDiff(startDeg, endDeg) {
    return this.normDeg(endDeg - startDeg);
  },

  minorDiff(aDeg, bDeg) {
    const d = Math.abs(this.normDeg(aDeg) - this.normDeg(bDeg));
    return d > 180 ? 360 - d : d;
  },

  classifyAngle(rawDeg) {
    const d = Math.round(rawDeg * 10) / 10;
    if (d === 0) {
      return { key: 'zero', name: 'Zero Angle', rule: 'Exactly 0° (arms overlap)', color: 'var(--la-sub)' };
    }
    if (d > 0 && d < 90) {
      return { key: 'acute', name: 'Acute Angle', rule: 'Greater than 0° and less than 90°', color: 'var(--la-blue)' };
    }
    if (d === 90) {
      return { key: 'right', name: 'Right Angle', rule: 'Exactly 90° (square corner)', color: 'var(--la-purple)' };
    }
    if (d > 90 && d < 180) {
      return { key: 'obtuse', name: 'Obtuse Angle', rule: 'Greater than 90° and less than 180°', color: 'var(--la-orange)' };
    }
    if (d === 180) {
      return { key: 'straight', name: 'Straight Angle', rule: 'Exactly 180° (forms a straight line)', color: 'var(--la-green)' };
    }
    if (d > 180 && d < 360) {
      return { key: 'reflex', name: 'Reflex Angle', rule: 'Greater than 180° and less than 360°', color: 'var(--la-purple)' };
    }
    return { key: 'full', name: 'Full Angle', rule: 'Exactly 360° (one complete turn)', color: 'var(--la-ink)' };
  },

  // Intersect infinite ray starting at `origin` through `dirPt` with padded canvas box
  rayClip(origin, dirPt, pad = 16) {
    const dx = dirPt.x - origin.x;
    const dy = dirPt.y - origin.y;
    if (Math.hypot(dx, dy) < 0.001) return { x: origin.x + 120, y: origin.y };
    const ts = [];
    if (dx > 0.0001) ts.push((this.W - pad - origin.x) / dx);
    if (dx < -0.0001) ts.push((pad - origin.x) / dx);
    if (dy > 0.0001) ts.push((this.H - pad - origin.y) / dy);
    if (dy < -0.0001) ts.push((pad - origin.y) / dy);
    const valid = ts.filter(t => t > 0);
    const t = valid.length ? Math.min(...valid) : 1;
    return { x: origin.x + dx * t, y: origin.y + dy * t };
  },

  // Clip infinite line through p1, p2 against padded canvas box
  lineClip(p1, p2, pad = 16) {
    const a = this.rayClip(p1, { x: 2 * p1.x - p2.x, y: 2 * p1.y - p2.y }, pad);
    const b = this.rayClip(p1, p2, pad);
    return { a, b };
  },

  // SVG Defs (Grid Pattern + Arrowheads in Blue, Orange, Purple, Slate)
  svgDefs(showGrid = true) {
    return `
      <defs>
        ${showGrid ? `
          <pattern id="laGridPat" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="var(--la-canvas)" />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--la-grid-major)" stroke-width="1"/>
            <path d="M 20 0 L 20 40 M 0 20 L 40 20" fill="none" stroke="var(--la-grid-minor)" stroke-width="0.8"/>
          </pattern>
        ` : ''}
        ${[
          ['blue', 'var(--la-blue)'],
          ['orange', 'var(--la-orange)'],
          ['purple', 'var(--la-purple)'],
          ['slate', 'var(--la-sub)'],
          ['emerald', 'var(--la-green)']
        ].map(([name, col]) => `
          <marker id="laArr_${name}" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 1 2 L 11 6 L 1 10 z" fill="${col}" />
          </marker>
        `).join('')}
      </defs>
      <rect x="0" y="0" width="${this.W}" height="${this.H}" fill="${showGrid ? 'url(#laGridPat)' : 'var(--la-canvas)'}" />
    `;
  },

  // Draw angle sector & arc sweeping counter-clockwise from startDeg by sweepDeg (0..360)
  svgAngleArc(origin, startDeg, sweepDeg, radius = 44, color = 'var(--la-purple)', fillAlpha = 0.16, showRightSquare = true) {
    const sweep = this.clamp(sweepDeg, 0, 360);
    if (sweep <= 0.05) return '';

    if (showRightSquare && Math.abs(sweep - 90) < 0.05) {
      const sz = Math.min(24, radius * 0.62);
      const p1 = this.pointAt(origin, startDeg, sz);
      const p2 = this.pointAt(origin, startDeg + 45, sz * Math.SQRT2);
      const p3 = this.pointAt(origin, startDeg + 90, sz);
      return `
        <path d="M ${origin.x} ${origin.y} L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z"
          fill="${color}" fill-opacity="${fillAlpha + 0.06}" stroke="${color}" stroke-width="2.4" pointer-events="none"/>
      `;
    }

    if (sweep >= 359.9) {
      return `
        <circle cx="${origin.x}" cy="${origin.y}" r="${radius}"
          fill="${color}" fill-opacity="${fillAlpha}" stroke="${color}" stroke-width="2.6" pointer-events="none"/>
      `;
    }

    const endDeg = startDeg + sweep;
    const pStart = this.pointAt(origin, startDeg, radius);
    const pEnd = this.pointAt(origin, endDeg, radius);
    const largeArc = sweep > 180 ? 1 : 0;
    // In SVG screen coords, CCW math angle corresponds to sweep-flag = 0!
    const dSector = `M ${origin.x} ${origin.y} L ${pStart.x} ${pStart.y} A ${radius} ${radius} 0 ${largeArc} 0 ${pEnd.x} ${pEnd.y} Z`;
    const dArc = `M ${pStart.x} ${pStart.y} A ${radius} ${radius} 0 ${largeArc} 0 ${pEnd.x} ${pEnd.y}`;
    return `
      <path d="${dSector}" fill="${color}" fill-opacity="${fillAlpha}" stroke="none" pointer-events="none"/>
      <path d="${dArc}" fill="none" stroke="${color}" stroke-width="2.6" pointer-events="none"/>
    `;
  },

  // Reusable Draggable Geometry Point Vertex/Node
  svgPoint(pt, label = '', color = 'var(--la-blue)', dragId = '', showLabel = true, labelOffset = { dx: 10, dy: -10 }, subLabel = '') {
    const attrs = dragId ? `data-drag="${dragId}" style="cursor:grab;"` : '';
    return `
      <g ${attrs}>
        <circle cx="${pt.x}" cy="${pt.y}" r="14" fill="transparent" />
        <circle cx="${pt.x}" cy="${pt.y}" r="6.5" fill="var(--la-node-fill)" stroke="${color}" stroke-width="3" />
        <circle cx="${pt.x}" cy="${pt.y}" r="2.8" fill="${color}" />
        ${showLabel && label ? `
          <text x="${pt.x + labelOffset.dx}" y="${pt.y + labelOffset.dy}" fill="${color}" font-size="15" font-weight="800"
            style="paint-order:stroke; stroke:var(--la-halo); stroke-width:4px;" pointer-events="none">${label}</text>
        ` : ''}
        ${showLabel && subLabel ? `
          <text x="${pt.x + labelOffset.dx}" y="${pt.y + labelOffset.dy + 15}" fill="var(--la-sub)" font-size="11" font-weight="700"
            style="paint-order:stroke; stroke:var(--la-halo); stroke-width:3px;" pointer-events="none">${subLabel}</text>
        ` : ''}
      </g>
    `;
  },

  // Virtual Semi-Circular Protractor SVG (Inner Scale CCW from right 0->180, Outer Scale CW from left 0->180)
  svgProtractor(cx, cy, rotDeg = 0, radius = 155, opts = {}) {
    const {
      dragBodyId = 'protractor_move',
      dragRotId = 'protractor_rot',
      showHandle = true,
      highlightScale = 'inner', // 'inner' | 'outer' | 'both'
      opacity = 0.92
    } = opts;

    const rOuter = radius;
    const rInner = radius - 34;
    const rCore = 24;

    let ticks = '';
    for (let deg = 0; deg <= 180; deg += 1) {
      const rad = (deg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const isMajor = deg % 10 === 0;
      const isMed = !isMajor && deg % 5 === 0;
      const len = isMajor ? 14 : (isMed ? 9 : 5);

      const x1 = rOuter * cos;
      const y1 = -rOuter * sin;
      const x2 = (rOuter - len) * cos;
      const y2 = -(rOuter - len) * sin;
      ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
        stroke="${isMajor ? 'var(--la-prot-tick-major)' : 'var(--la-prot-tick-minor)'}" stroke-width="${isMajor ? 1.5 : 0.8}" />`;

      if (isMajor) {
        // Outer scale (0 at left -> 180 at right, i.e. degLeft = 180 - deg)
        const rOutTxt = rOuter - 22;
        const outerVal = 180 - deg;
        const innerVal = deg;
        const outCol = highlightScale === 'outer' ? 'var(--la-orange)' : 'var(--la-prot-label)';
        const inCol = highlightScale === 'inner' ? 'var(--la-blue)' : 'var(--la-prot-label)';

        ticks += `<text x="${(rOutTxt * cos).toFixed(1)}" y="${(-rOutTxt * sin + 3.5).toFixed(1)}"
          text-anchor="middle" font-size="9.5" font-weight="${highlightScale === 'outer' ? '800' : '700'}" fill="${outCol}">${outerVal}</text>`;

        if (deg > 0 && deg < 180) {
          ticks += `<text x="${(rInner * cos).toFixed(1)}" y="${(-rInner * sin + 3.5).toFixed(1)}"
            text-anchor="middle" font-size="9" font-weight="${highlightScale === 'inner' ? '800' : '700'}" fill="${inCol}">${innerVal}</text>`;
        } else {
          ticks += `<text x="${((rInner - 6) * cos).toFixed(1)}" y="${(-(rInner - 6) * sin + 3.5).toFixed(1)}"
            text-anchor="middle" font-size="9" font-weight="800" fill="${inCol}">${innerVal}</text>`;
        }
      }
    }

    // SVG rotate() rotates clockwise for positive degrees, so CCW `rotDeg` corresponds to `-rotDeg`
    return `
      <g transform="translate(${cx}, ${cy}) rotate(${-rotDeg})" opacity="${opacity}">
        <g data-drag="${dragBodyId}" style="cursor: move;">
          <!-- Semi-circular Transparent Body -->
          <path d="M ${-rOuter} 0 A ${rOuter} ${rOuter} 0 0 1 ${rOuter} 0 L ${rOuter} 18 L ${-rOuter} 18 Z"
            fill="var(--la-prot-body)" stroke="var(--la-blue)" stroke-width="2" />
          <path d="M ${-rCore} 0 A ${rCore} ${rCore} 0 0 1 ${rCore} 0 Z"
            fill="var(--la-prot-core)" stroke="var(--la-muted)" stroke-width="1" />
          <!-- Baseline & Center Crosshair -->
          <line x1="${-rOuter}" y1="0" x2="${rOuter}" y2="0" stroke="var(--la-blue)" stroke-width="1.8" />
          <line x1="0" y1="0" x2="0" y2="${-rOuter + 14}" stroke="var(--la-muted)" stroke-width="1" stroke-dasharray="3,3" />
          <circle cx="0" cy="0" r="5" fill="var(--la-node-fill)" stroke="var(--la-orange)" stroke-width="2" />
          <circle cx="0" cy="0" r="1.8" fill="var(--la-orange)" />
          ${ticks}
          <text x="0" y="13" text-anchor="middle" font-size="9" font-weight="700" fill="var(--la-prot-label)">Drag Protractor • Align Center to Vertex</text>
        </g>
        ${showHandle ? `
          <g data-drag="${dragRotId}" style="cursor: grab;">
            <circle cx="${rOuter + 14}" cy="0" r="11" fill="var(--la-node-fill)" stroke="var(--la-purple)" stroke-width="2.2" />
            <text x="${rOuter + 14}" y="4" text-anchor="middle" font-size="12" font-weight="800" fill="var(--la-purple)">↻</text>
          </g>
        ` : ''}
      </g>
    `;
  }
};

window.LAGeo = LAGeo;
