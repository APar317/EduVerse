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
      if (!Number.isFinite(Number(a)) || !Number.isFinite(Number(b))) return 1;
      a = Math.abs(Math.trunc(a));
      b = Math.abs(Math.trunc(b));
      while (b > 0 && Number.isFinite(b)) { const t = b; b = a % b; a = t; }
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

  const CHAPTER_TEACHING_GUIDE = {
    '1': { why: 'Visual sequences grow by adding fixed tiles, consecutive odds (yielding squares n²), or multiplying by a factor — linking geometry directly to algebraic rules.', mistake: 'Assuming a pattern grows linearly when differences keep increasing (check both first differences and ratios!).' },
    '3': { why: 'Place-value shifts, digit sorting (Kaprekar 6174), and parity rules transform numbers predictably because base-10 digits carry weights 1000, 100, 10, 1.', mistake: 'Forgetting leading zeros in Kaprekar 4-digit subtraction (e.g. 999 must be treated as 0999).' },
    '4': { why: 'Organising raw tallies into grouped tables and equal-scale bars reveals totals and proportions without distortion.', mistake: 'Starting a bar graph axis above zero or using unequal icon sizes in a pictograph, which visually exaggerates small differences.' },
    '5': { why: 'Every composite number splits into one unique set of prime building blocks (Fundamental Theorem of Arithmetic), which controls divisibility and factor counts.', mistake: 'Counting 1 as a prime number (1 has only 1 factor, whereas primes have exactly 2 distinct factors: 1 and themselves).' },
    '7': { why: 'Fractions can only be added or compared directly when their wholes are split into equal-sized parts (a common denominator).', mistake: 'Adding numerators AND adding denominators directly (e.g. 1/2 + 1/3 ≠ 2/5; convert to sixths first: 3/6 + 2/6 = 5/6!).' },
    '8': { why: 'Every point on a compass arc keeps the exact same radius distance from its centre, guaranteeing equal lengths without guessing.', mistake: 'Changing the compass opening accidentally mid-construction or misreading the zero mark on a ruler.' },
    '9': { why: 'Mirror reflections preserve distance to the fold line perpendicularly, while rotational symmetry maps a shape onto itself every 360°/order.', mistake: 'Thinking every parallelogram has reflection lines of symmetry (a general parallelogram has rotational symmetry of order 2, not mirror symmetry!).' },
    '10': { why: 'Positive (+1) and negative (−1) tokens cancel into zero pairs, and subtracting a negative (−(−b)) removes a debt — moving up (+b)!', mistake: 'Confusing −3 − (−5) as −8 instead of −3 + 5 = +2.' },
    '7-1': { why: 'Grouping digits by 2s after the thousands place (Indian Lakhs/Crores) vs 3s (International Millions) changes comma labels while keeping the exact quantity identical.', mistake: 'Misreading 10 Lakhs as 10 Million (10 Lakhs = 1,000,000 = 1 Million!).' },
    '7-2': { why: 'Evaluating multiplication/division inside each signed term before combining terms ensures every expression has one unambiguous value.', mistake: 'Removing brackets preceded by a minus sign without flipping inner signs: a − (b + c) = a − b − c, NOT a − b + c.' },
    '7-3': { why: 'Moving right past the decimal point divides place value by 10 each step (1/10, 1/100, 1/1000), so aligning decimal points aligns equal units.', mistake: 'Thinking 0.9 is smaller than 0.25 just because 9 < 25 (compare tenths first: 0.90 > 0.25!).' },
    '7-4': { why: 'Letters represent unknown or varying numbers, so every occurrence of the same letter inside an expression holds the exact same value.', mistake: 'Adding unlike terms such as 3x + 4 to get 7x (3x + 4 cannot be combined unless x is known!).' },
    '7-5': { why: 'Parallel lines keep equal perpendicular spacing everywhere, forcing corresponding angles and alternate interior angles to stay equal along any transversal.', mistake: 'Assuming two lines are parallel just because they do not intersect inside a small drawing.' },
    '7-6': { why: 'Parity (Even + Odd = Odd) and Magic Square row/column sums force strict mathematical balance across every cell.', mistake: 'Swapping numbers in a magic square without checking the two main diagonals.' },
    '7-7': { why: 'A triangle closes ONLY when every pair of sides reaches past the third side (a + b > c) and base angles sum below 180°.', mistake: 'Trying to draw a triangle with sides like (3, 4, 8) where 3 + 4 = 7 < 8 (arms fall short!).' },
    '7-8': { why: 'Multiplying fractions (a/b × c/d) takes part of a part, while dividing by c/d asks how many (c/d) pieces fit inside — equivalent to multiplying by d/c.', mistake: 'Flipping the FIRST fraction instead of the SECOND divisor fraction during division!' },
    '7-9': { why: 'Congruence checks (SSS, SAS, ASA, RHS) lock all remaining sides and angles uniquely — unlike SSA where two distinct triangles can exist.', mistake: 'Matching vertices in the wrong order (ΔABC ≅ ΔDEF requires ∠A = ∠D, ∠B = ∠E, ∠C = ∠F).' },
    '7-10': { why: 'Multiplying two negatives reverses direction twice on the number line, returning to the positive side: (−a) × (−b) = +ab.', mistake: 'Treating (−3) × (−4) as −12 instead of +12.' },
    '7-11': { why: 'HCF uses the SMALLEST shared prime powers (greatest tile fitting both dimensions), while LCM uses the HIGHEST prime powers (first common multiple).', mistake: 'Swapping HCF and LCM — remember HCF ≤ both numbers while LCM ≥ both numbers!' },
    '7-12': { why: 'Multiplying tenths × tenths gives hundredths (0.1 × 0.1 = 0.01), which is why total decimal places add together!', mistake: 'Forgetting to shift BOTH divisor and dividend by the same power of 10 during decimal division.' },
    '7-13': { why: 'Mean balances every data value by sum, whereas Median depends only on the middle rank — resisting extreme outliers.', mistake: 'Computing Median without sorting the numbers from smallest to largest first!' },
    '7-14': { why: 'Compass arcs of equal radii from two endpoints meet symmetrically along the exact perpendicular bisector.', mistake: 'Using an unfixed compass width when transferring equal lengths for bisectors or hexagons.' },
    '7-15': { why: 'An equation behaves like a balanced scale: applying the exact same inverse operation to BOTH sides preserves equality while isolating the unknown.', mistake: 'Applying an operation to only ONE side of the = sign (breaking balance!).' },
    '8-1': { why: 'Squaring adds consecutive odd layers (n²), and cubing requires every prime factor exponent to be a multiple of 3.', mistake: 'Checking only the last digit of a number to claim it IS a perfect square (no square ends in 2, 3, 7, 8, yet ending in 5 or 6 still needs a factor check!).' },
    '8-2': { why: 'Multiplying equal bases adds exponents (aᵐ·aⁿ = aᵐ⁺ⁿ), and stepping backwards through division defines a⁰ = 1 and a⁻ⁿ = 1/aⁿ.', mistake: 'Multiplying exponents instead of adding them in aᵐ × aⁿ, or writing 2⁻³ as −8 instead of 1/8!' },
    '8-3': { why: 'Positional systems multiply each digit by powers of a base B (10ⁿ, 20ⁿ, 60ⁿ), with zero acting as a vital empty-place holder.', mistake: 'Omitting a zero placeholder in positional notation, which shifts all higher digits down by one place!' },
    '8-4': { why: 'Every quadrilateral splits into 2 triangles (2 × 180° = 360°), while parallel sides and perpendicular diagonals distinguish squares, rhombuses, rectangles, and kites.', mistake: 'Thinking every parallelogram with equal diagonals is a square (a rectangle also has equal diagonals!).' },
    '8-5': { why: 'Because 10 ≡ 1 (mod 3 and 9) and 10 ≡ −1 (mod 11), divisibility depends purely on digit sums or alternating digit sums!', mistake: 'Testing divisibility by 11 using the plain sum instead of alternating +/− sums.' },
    '8-6': { why: 'Distributing (a+b)(c+d) multiplies EVERY term in the first bracket by EVERY term in the second, creating cross-terms like 2ab.', mistake: 'Writing (a + b)² = a² + b² and forgetting the middle 2ab cross-product tiles!' },
    '8-7': { why: 'Proportional scaling multiplies both quantities by the exact same positive factor k, keeping ratios a:b invariant.', mistake: 'Adding a constant (+k) instead of multiplying (×k) when trying to keep a ratio equivalent.' },
    '8-8': { why: 'Sequential percentage changes multiply successive scale factors (e.g. ×1.10 then ×0.90 = ×0.99), never simply adding percentages!', mistake: 'Thinking +20% followed by −20% returns to 100% (120 × 0.80 = 96%, a net 4% drop!).' },
    '8-9': { why: 'Constructing squares on all three sides of a right triangle shows the two smaller square areas always sum exactly to the hypotenuse square (a² + b² = c²).', mistake: 'Applying a² + b² = c² with the wrong side as c (c MUST be the longest hypotenuse opposite 90°!).' },
    '8-10': { why: 'Inverse proportion keeps product x·y = k constant (doubling speed halves travel time), whereas direct proportion keeps ratio y/x = k constant.', mistake: 'Cross-multiplying an inverse-proportion table instead of equating products x₁y₁ = x₂y₂!' },
    '8-11': { why: 'Repeating a geometric rule at smaller scales builds self-similar fractals, while 3D solids flatten into connected 2D nets preserving face areas.', mistake: 'Drawing a 6-square net where two faces fold onto the exact same spot.' },
    '8-12': { why: 'In grouped frequency tables, cumulative frequency locates the exact rank containing the median N/2 without listing every individual item.', mistake: 'Averaging class frequencies instead of weighting each value by its frequency!' },
    '8-13': { why: 'Place-value algebra (10a + b) exposes why reversing digits gives (10a + b) − (10b + a) = 9(a − b), always divisible by 9.', mistake: 'Treating digits ab as a×b instead of 10a + b in algebraic proofs.' },
    '8-14': { why: 'Shearing a parallelogram or splitting a trapezium into triangles/halves maps curved or slanted shapes back into an exact base × height rectangle!', mistake: 'Using the slanted side length instead of the perpendicular height h in parallelogram or triangle area!' },
    '9-1': { why: 'Signed (x, y) pairs fix a unique plane position relative to perpendicular axes, turning geometry into algebra via Δx and Δy.', mistake: 'Swapping x and y coordinates (plotting (3, 5) at (5, 3)) or misidentifying points on axes as inside quadrants.' },
    '9-2': { why: 'In P(x) = ax + b, constant a sets rate of change (slope) and b sets the vertical Y-intercept, crossing X uniquely at x = −b/a when a ≠ 0.', mistake: 'Setting a = 0 and still calling it linear, or forgetting the minus sign in zero x = −b/a.' },
    '9-3': { why: 'Every terminating or repeating decimal maps to p/q (Rational), whereas non-terminating non-repeating numbers like √2 cannot be written as p/q (Irrational).', mistake: 'Assuming every square root √n is irrational (perfect squares like √9 = 3 are rational and natural!).' },
    '9-4': { why: 'Algebraic identities hold for ALL numbers because decomposing squares into tiles preserves total area.', mistake: 'Forgetting to add +b² back once in (a − b)² = a² − 2ab + b²!' },
    '9-5': { why: 'Fixed radius r makes central angle double the inscribed angle (2×) and forces perpendicular chords from centre O to bisect every chord.', mistake: 'Forgetting to double half-chord MB = √(r² − d²) when asked for FULL chord length AB = 2·MB!' },
    '9-6': { why: 'Perimeter sums 1D outer edges while Area covers 2D interior space — so shapes sharing perimeter 24 m can enclose wildly different areas!', mistake: 'Converting m² to cm² using ×100 instead of ×10,000 (100 × 100).' },
    '9-7': { why: 'Individual random trials fluctuate unpredictably, yet experimental proportion freq/N settles smoothly toward theoretical probability as N grows.', mistake: 'Expecting 10 coin tosses to give EXACTLY 5 Heads and 5 Tails every single time.' },
    '9-8': { why: 'Arithmetic sequences add +d repeatedly (n−1 jumps), whereas Geometric sequences multiply by ×r repeatedly — outgrowing any AP.', mistake: 'Using n·d instead of (n−1)·d in the nth term formula aₙ = a + (n−1)d.' },
    '9-9': { why: 'A conditional statement "If P then Q" only guarantees P → Q, NOT the reverse Q → P unless proven both ways!', mistake: 'Assuming a true theorem’s converse is automatically true without testing counterexamples.' },
    '9-10': { why: 'Weighted averages weight each group by its size nᵢ, and 100% stacked bars remove size differences to compare true composition percentages.', mistake: 'Averaging two group means directly as (m₁ + m₂)/2 when the two groups have unequal sizes!' },
    '9-11': { why: 'Algorithms achieve speed (like √N divisor pairing and Euclid’s shrinking remainders) by eliminating redundant work mathematically.', mistake: 'Overwriting a variable before saving it (breaking swaps) or looping past √N unnecessarily.' },
    '9-12': { why: 'Midpoint segments of any quadrilateral run parallel to and half the length of the diagonals, locking Varignon’s inner figure into a parallelogram.', mistake: 'Confusing Rhombus (equal sides, 90° diagonals) with Rectangle (90° corners, equal diagonals).' },
    '9-13': { why: 'Every ordered pair on the plotted line solves ax + by = c, so the intersection of two lines simultaneously solves both equations.', mistake: 'Checking only one equation instead of verifying that (x, y) satisfies BOTH lines.' },
    '9-14': { why: 'Unfolding 3D solids into 2D nets reveals surface area (wrapping paper), while stacking base area through height gives volume (capacity).', mistake: 'Confusing radius with diameter, forgetting r² in πr²h, or confusing CSA (side wall) with TSA (including lids).' },
    '10-1': { why: 'Every step of Euclid’s division algorithm (a = bq + r) preserves the exact common divisors of (a, b), while unique prime factorisation guarantees HCF uses minimum prime powers and LCM uses maximum powers.', mistake: 'Confusing HCF and LCM powers, stopping before remainder reaches 0, or assuming a prime divisor p | a² fails to divide a in irrationality proofs.' },
    '10-2': { why: 'Zeroes of P(x) are x-intercepts where height y = 0; factoring a(x − α)(x − β) forces α + β = −b/a and αβ = c/a directly from coefficients.', mistake: 'Forgetting the minus sign in α + β = −b/a, or assuming an upward parabola above the x-axis still has real zeroes.' },
    '10-3': { why: 'Two linear equations represent two straight lines: their ratio pattern (a₁/a₂, b₁/b₂, c₁/c₂) determines immediately whether they intersect uniquely (1), run parallel (0), or coincide (∞).', mistake: 'Applying elimination/substitution without multiplying the ENTIRE equation (forgetting the constant c!), or swapping signs during cross-multiplication.' },
    '10-4': { why: 'Completing the square isolates (x + b/2a)² = (b² − 4ac)/4a², proving the Quadratic Formula and revealing why D = b² − 4ac controls real root count (D > 0 two, D = 0 one repeated, D < 0 none).', mistake: 'Forgetting ± in the Quadratic Formula, computing (−b)² incorrectly as negative in b² − 4ac, or keeping negative physical lengths/times in word problems.' },
    '10-5': { why: 'Adding a constant difference d step-by-step means the nth term needs (n − 1) jumps after a₁, while Gauss reverse-pairing adds (a + l) across n/2 symmetric pairs.', mistake: 'Using n·d instead of (n − 1)·d in aₙ, or confusing term index n with term value aₙ.' },
    '10-6': { why: 'Similar triangles share identical angles (AA) and scaled sides (SSS/SAS) with constant ratio k, scaling 1D lengths by k and 2D enclosed areas by k².', mistake: 'Confusing congruence (k = 1) with similarity (any k), forgetting to square the side ratio k² for area ratio, or mismatching vertex correspondence.' },
    '10-7': { why: 'Horizontal Δx and vertical Δy legs form a right triangle everywhere on the coordinate plane (giving Pythagoras distance), while weighted ratios m:n interpolate segments linearly.', mistake: 'Swapping section formula weights (writing (mx₁ + nx₂) instead of (mx₂ + nx₁)) or dropping minus signs when subtracting negative coordinates.' },
    '10-8': { why: 'Because similar right triangles lock side ratios purely by acute angle θ, sin θ, cos θ, tan θ depend ONLY on angle θ and obey sin²θ + cos²θ = 1 directly from Pythagoras.', mistake: 'Confusing Opposite and Adjacent sides when switching focus angle between A and C, or treating sin(A + B) as sin A + sin B.' },
    '10-9': { why: 'Sight rays above horizontal form angles of Elevation; below horizontal form angles of Depression — equal to alternate interior elevation angles by parallel horizontal lines!', mistake: 'Measuring angle of depression from the VERTICAL wall instead of from the HORIZONTAL eye-level reference line!' },
    '10-10': { why: 'The shortest path from circle centre O to tangent line XY is perpendicular OP ⊥ XY (90°), making congruent right triangles ΔOPA ≅ ΔOPB force equal tangents PA = PB.', mistake: 'Confusing a tangent (1 point of contact) with a secant (2 intersections), or assuming angle at point of contact can be acute.' },
    '10-11': { why: 'A sector of central angle θ spans fraction θ/360° of both the full circle circumference (2πr) and full area (πr²), while a segment subtracts the triangle area ΔOAB.', mistake: 'Mixing arc length (linear cm) with sector area (cm²), or forgetting to subtract triangle ΔOAB from sector OAB when finding segment area!' },
    '10-12': { why: 'Combining 3D solids hides internal joined faces (excluded from outer TSA!) while always adding or subtracting 3D volumes directly; recasting/melting strictly conserves volume.', mistake: 'Using diameter instead of radius r, adding hidden glued circular caps inside composite TSA, or omitting slant height l = √(r² + h²) in cone CSA = πrl.' },
    '10-13': { why: 'Assumed mean shifts data near centre to shrink arithmetic; Step-Deviation factors out class width h cleanly; cumulative frequency ogives locate exact 50% median height N/2.', mistake: 'Using cumulative frequency instead of modal class frequency in Mode, forgetting upper-limit boundaries in Less-Than Ogives, or omitting h in Step-Deviation!' },
    '10-14': { why: 'Theoretical probability P(E) = n(E)/n(S) counts equally likely outcomes (0 ≤ P ≤ 1) with P(not E) = 1 − P(E), while real random trials show statistical scatter around P(E).', mistake: 'Treating 2 coins as having 3 outcomes ({2H, 2T, 1H1T}) instead of 4 equally likely outcomes ({HH, HT, TH, TT}), or forgetting total cards = 52.' }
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
    pageMode: 'prep', // 'prep' (Page 1 Learn Before Simulation) | 'sim' (Page 2 Simulation Workspace)
    simMode: 'explore', // 'explore' | 'guided' | 'challenge' (for Classes 6-8; Class 9/10 delegate to their Engines)
    guideOpen: false,
    challengeFeedback: {},
    validationMsg: '',
    animRaf: null,
    animTimer: null,
    stepMode: 'all', // 'all' | 'single'
    stepIndex: 0,
    stepTimer: null,
    whyOpen: false,
    mistakeOpen: false,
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
      this.guideOpen = false;
      this.stepIndex = 0;
      const ch = this.chapters[this.activeChapterId];
      if (!this.mountEl || !ch) return false;

      // Read page mode from opts or URL query/hash (?page=sim or #...&page=sim)
      let reqPage = opts.page || null;
      if (!reqPage && typeof global.location !== 'undefined') {
        try {
          const sp = new URLSearchParams(global.location.search || '');
          const hp = new URLSearchParams((global.location.hash || '').replace(/^#/, ''));
          reqPage = sp.get('page') || hp.get('page');
        } catch (_) {}
      }
      this.pageMode = (reqPage === 'sim' || reqPage === 'quiz') ? 'sim' : 'prep';
      if (reqPage === 'quiz') {
        if (ch.grade === 9 && global.Class9Engine) global.Class9Engine.mode = 'quiz';
        if (ch.grade === 10 && global.Class10Engine) global.Class10Engine.mode = 'quiz';
      }

      const mods = ch.modules || [];
      const found = initialModId ? mods.find(m => m.id === initialModId) : null;
      this.activeModId = (found || mods[0]).id;
      this.ensureState(this.activeChapterId, this.activeModId);
      this.renderShell();
      return true;
    },

    startSimulation() {
      this.cancelTimers();
      this.pageMode = 'sim';
      this.guideOpen = false;
      this.syncPageUrl();
      this.renderShell();
      if (this.mountEl && typeof this.mountEl.scrollIntoView === 'function') {
        try { this.mountEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) {}
      }
    },

    openPrepPage() {
      this.cancelTimers();
      this.pageMode = 'prep';
      this.guideOpen = false;
      this.syncPageUrl();
      this.renderShell();
    },

    toggleGuide() {
      this.guideOpen = !this.guideOpen;
      const dr = this.mountEl && this.mountEl.querySelector('#mlGuideDrawerHost');
      const btn = this.mountEl && this.mountEl.querySelector('#mlGuideToggleBtn');
      if (dr) {
        dr.innerHTML = this.guideOpen ? this.renderGuideDrawer(this.getChapter(), this.getModule(), this.getState(), MathLabHelpers) : '';
      }
      if (btn) {
        btn.classList.toggle('active', this.guideOpen);
        btn.setAttribute('aria-expanded', this.guideOpen ? 'true' : 'false');
      }
    },

    syncPageUrl() {
      if (typeof global.app !== 'undefined' && typeof global.app.syncUrlRoute === 'function') {
        global.app.syncUrlRoute();
        return;
      }
      if (typeof global.history !== 'undefined' && typeof global.location !== 'undefined') {
        try {
          const u = new URL(global.location.href);
          u.searchParams.set('page', this.pageMode);
          if (this.activeModId) u.searchParams.set('mod', this.activeModId);
          global.history.replaceState(null, '', u.pathname + u.search + u.hash);
        } catch (_) {}
      }
    },

    setSimMode(mode) {
      this.cancelTimers();
      this.simMode = mode;
      if (mode === 'guided') {
        this.stepMode = 'single';
        this.stepIndex = 0;
      } else if (mode === 'explore') {
        this.stepMode = 'all';
      }
      this.renderShell();
    },

    restartSteps() {
      this.cancelTimers();
      this.stepMode = 'single';
      this.stepIndex = 0;
      this.renderWorkspaceOnly();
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
      this.stepMode = 'all';
      this.stepIndex = 0;
      this.ensureState(this.activeChapterId, modId);
      const ch = this.getChapter();
      if (ch && ch.grade === 9 && global.Class9Engine) global.Class9Engine.onModuleChange();
      if (ch && ch.grade === 10 && global.Class10Engine) global.Class10Engine.onModuleChange();
      if (typeof global.app !== 'undefined') {
        if (global.app.syncUrlRoute) global.app.syncUrlRoute();
        if (global.app.renderLeftSidebar) global.app.renderLeftSidebar();
      }
      this.syncPageUrl();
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
      this.stepMode = 'all';
      this.stepIndex = 0;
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
      if (this.stepTimer) {
        clearInterval(this.stepTimer);
        this.stepTimer = null;
      }
    },

    detectConceptDomain(ch, mod) {
      const text = `${(ch && ch.title) || ''} ${(mod && (mod.title || mod.shortTitle)) || ''} ${(mod && mod.keyTerms) || ''}`.toLowerCase();
      if (/volume|surface area|cuboid|cylinder|cone|sphere|hemisphere|frustum|3d|nets?/.test(text)) return 'mensuration3d';
      if (/trig|sin|cos|tan|elevation|depression|height/.test(text) && (ch && (ch.num === 8 || ch.num === 9) && ch.grade === 10)) return 'trig';
      if (/mean|median|mode|ogive|histogram|frequency|data|bar graph|pictograph|outlier|weighted/.test(text)) return 'statistics';
      if (/probab|coin|dice|card|sample space|complementary event|spinner|chance/.test(text)) return 'probability';
      if (/coord|quadrant|cartesian|distance formula|section formula|midpoint|ordered pair/.test(text)) return 'coordinate';
      if (/polynomial|quadratic|discriminant|linear equation|algebra|expression|identity|progression|arithmetic prop|factori|substitution|elimination|variable|unknown/.test(text)) return 'algebra';
      if (/triangle|circle|tangent|secant|sector|segment|bpt|thales|pythagoras|theorem|congruen|similar|angle|parallel|transversal|quadrilateral|symmetr|reflect|construct|compass|bisector/.test(text)) {
        return /sector|segment|perimeter|area|heron|mensuration/.test(text) ? 'mensuration2d' : 'geometry';
      }
      if (/perimeter|area|heron|tile|fencing/.test(text)) return 'mensuration2d';
      return 'numbers';
    },

    getDomainMeta(domain, ch, mod, st, H) {
      const guide = CHAPTER_TEACHING_GUIDE[String(ch.num === ch.displayNum && ch.grade === 6 ? ch.num : `${ch.grade}-${ch.num}`)] || CHAPTER_TEACHING_GUIDE[this.activeChapterId] || {};
      const map = {
        algebra: {
          label: 'Algebraic Reasoning',
          objectives: [
            `Model "${mod.shortTitle || mod.title}" symbolically with variables and operations.`,
            'Apply balanced algebraic transformations (preserve equality on both sides).',
            'Substitute values step-by-step and verify solutions against the original equation or graph.'
          ],
          procedure: [
            'Inspect the initial expression, coefficients, or equations in Required Information.',
            'Click START SIMULATION to enter the spacious interactive workspace.',
            'Adjust coefficients, sliders, or solution methods and watch algebraic steps update live.',
            'Navigate steps with Prev Step / Next Step to verify each operation and mathematical reason.',
            'Switch to Challenge mode to solve a targeted problem independently before checking.'
          ],
          ruleWhy: guide.why || 'Every valid algebraic transformation applies inverse operations symmetrically so the solution set remains unchanged.',
          stepTag: 'Algebraic Operation'
        },
        geometry: {
          label: 'Geometric Construction & Theorems',
          objectives: [
            `Identify key geometric elements (points, lines, angles, radii, or triangles) in ${mod.shortTitle || mod.title}.`,
            'Apply defining geometric theorems and congruence/similarity criteria accurately.',
            'Distinguish invariants (what stays equal) from properties that vary under dragging or scaling.'
          ],
          procedure: [
            'Study the given theorem/property and notation listed below before starting.',
            'Click START SIMULATION to open the full-width geometric canvas.',
            'Drag vertices, rotate arms, or toggle theorems while keeping labels visible.',
            'Step through Given → Theorem/Rule → Logical Deduction → Conclusion below the diagram.',
            'Test edge cases in Challenge mode to verify theorem boundaries.'
          ],
          ruleWhy: guide.why || 'Geometric theorems hold strictly from shared angles, radii, parallel distances, or congruence criteria.',
          stepTag: 'Theorem / Deduction'
        },
        coordinate: {
          label: 'Coordinate Geometry',
          objectives: [
            'Locate ordered pairs (x, y) accurately relative to the horizontal X-axis and vertical Y-axis.',
            'Compute horizontal (Δx) and vertical (Δy) separations and apply Pythagoras / Section ratios.',
            'Connect algebraic coordinate expressions directly to positions on the Cartesian plane.'
          ],
          procedure: [
            'Review the coordinate formulas and sign rules per quadrant.',
            'Click START SIMULATION to launch the interactive Cartesian grid.',
            'Drag points P, A, or B on the plane or adjust ratio/coordinate sliders.',
            'Track the live Δx, Δy, squaring, and root/division steps below the grid.',
            'Verify solved coordinates using the Challenge check.'
          ],
          ruleWhy: guide.why || 'Every line segment on a Cartesian plane forms a right triangle with legs |x₂ − x₁| and |y₂ − y₁|.',
          stepTag: 'Coordinate Calculation'
        },
        trig: {
          label: 'Trigonometry & Heights',
          objectives: [
            'Identify Opposite, Adjacent, and Hypotenuse relative to the active acute reference angle θ.',
            'Select the appropriate trigonometric ratio (sin, cos, tan) from known and unknown sides.',
            'Solve triangles cleanly using exact standard values or Pythagorean identities.'
          ],
          procedure: [
            'Confirm which angle is reference θ and identify Opposite vs Adjacent legs.',
            'Click START SIMULATION to manipulate angle θ or triangle dimensions.',
            'Notice how scaling side lengths leaves trigonometric ratios completely invariant.',
            'Follow step-by-step substitution and proof justifications below the right triangle.',
            'Complete a Challenge calculation without peeking at hints first.'
          ],
          ruleWhy: guide.why || 'All similar right triangles with acute angle θ share identical side-length ratios independent of triangle size.',
          stepTag: 'Trigonometric Step'
        },
        statistics: {
          label: 'Statistics & Data Analysis',
          objectives: [
            'Organise raw or grouped observations cleanly into class intervals, class marks xᵢ, and frequencies fᵢ.',
            'Select the right formula for Mean, Grouped Median, Mode, or Cumulative Frequency Ogive.',
            'Interpret central tendency and compare sensitivity to outliers.'
          ],
          procedure: [
            'Inspect class intervals, total observations N, and formula symbols below.',
            'Click START SIMULATION to open the interactive frequency distribution and chart.',
            'Adjust bar frequencies, assumed mean a, or outlier values and watch graphs shift.',
            'Follow highlighted columns and cumulative sums step by step below the chart.',
            'Verify your conceptual intuition with a Challenge exercise.'
          ],
          ruleWhy: guide.why || 'Grouping simplifies large datasets via midpoint representatives xᵢ, while cumulative totals N/2 pinpoint the exact middle rank.',
          stepTag: 'Statistical Computation'
        },
        probability: {
          label: 'Probability & Random Trials',
          objectives: [
            'Enumerate all equally likely outcomes in Sample Space S (never collapsing distinct ordered outcomes).',
            'Compute theoretical probability P(E) = n(E)/n(S) and complementary events P(not E) = 1 − P(E).',
            'Compare short-run random scatter against long-run empirical convergence toward P(E).'
          ],
          procedure: [
            'Review the sample space size n(S) and favourable count n(E) definitions.',
            'Click START SIMULATION to interact with coins, dice, cards, or urn trials.',
            'Enter predictions BEFORE running random batches (+10 / +50 / +500 trials).',
            'Inspect theoretical vs empirical probabilities step by step below the stage.',
            'Verify probability bounds 0 ≤ P(E) ≤ 1 in Challenge mode.'
          ],
          ruleWhy: guide.why || 'Theoretical probability fixes the ideal proportion n(E)/n(S), toward which genuine random experiments stabilize as trial counts increase.',
          stepTag: 'Probability Analysis'
        },
        mensuration3d: {
          label: '3D Mensuration & Space',
          objectives: [
            'Distinguish Curved/Lateral Surface Area (cm² walls), Total Surface Area (cm² with lids), and Volume (cm³ inner space).',
            'Substitute dimensions carefully (converting diameter d to radius r = d/2 before squaring).',
            'Execute powers, products, and π approximations cleanly in exact vs rounded decimal steps.'
          ],
          procedure: [
            'Identify the solid, its radius/length/height symbols, and target unit (cm² vs cm³).',
            'Click START SIMULATION to manipulate the 3D solid and viewing angle.',
            'Step through Solid → Given → Formula → Substitution → Squaring → Multiply → Approx → Answer.',
            'Change radius or height to watch every intermediate step recalculate synchronously.',
            'Test volume/surface distinctions in Challenge mode.'
          ],
          ruleWhy: guide.why || 'Uniform 3D solids stack 2D base area through perpendicular height (V = Base × h), while outer wrapping unrolls into flat 2D nets.',
          stepTag: '3D Mensuration Step'
        },
        mensuration2d: {
          label: '2D Perimeter & Area',
          objectives: [
            'Distinguish 1D linear outer boundary Perimeter (cm) from 2D interior covered Area (cm²).',
            'Select appropriate sector, segment, triangle, or composite formulas and subtract internal cuts.',
            'Track exact vs decimal π approximations consistently.'
          ],
          procedure: [
            'Inspect shape dimensions, angles, and units in Required Information.',
            'Click START SIMULATION to resize boundaries, angles, or composite sections.',
            'Watch square-unit tiles and boundary arcs update live alongside step derivations.',
            'Verify each intermediate substitution step before interpreting final area/perimeter.',
            'Solve the independent Challenge task.'
          ],
          ruleWhy: guide.why || 'Perimeter sums outer boundary lengths (linear cm), while Area counts 1×1 square units enclosed inside the region (cm²).',
          stepTag: 'Area / Boundary Step'
        },
        numbers: {
          label: 'Number Theory & Arithmetic',
          objectives: [
            'Represent integers, fractions, decimals, primes, or exponents on visual models.',
            'Apply place-value, prime factorisation, or inverse arithmetic rules accurately.',
            'Explain why operations behave identically across concrete and algebraic cases.'
          ],
          procedure: [
            'Review the initial numbers, definitions, and worked example below.',
            'Click START SIMULATION to interact with number lines, factor trees, or fraction bars.',
            'Adjust inputs and observe every calculation step update live.',
            'Use Prev / Next Step to verify each intermediate value and conceptual reason.',
            'Test your mastery with the Challenge task.'
          ],
          ruleWhy: guide.why || 'Arithmetic laws (place value, unique prime factors, common denominators) guarantee predictable results for every number.',
          stepTag: 'Number Operation'
        }
      };
      const meta = map[domain] || map.numbers;
      meta.mistake = mod.mistake || guide.mistake || 'Always double-check units, signs, and variable definitions before substituting values.';
      return meta;
    },

    enrichStepForConcept(s, idx, total, domain, meta, mod, st, H) {
      const fTxt = String(s.formula || '');
      const subTxt = String(s.sub || '');
      const resTxt = String(s.result || '');
      const hasPi = /π|≈|3\.14/.test(fTxt + ' ' + subTxt + ' ' + resTxt);
      const isApprox = /≈/.test(fTxt + ' ' + subTxt + ' ' + resTxt);
      return {
        num: idx + 1,
        total,
        title: s.title || `Step ${idx + 1}`,
        what: s.what || `Perform mathematical operation: ${s.title || 'Compute step value'}.`,
        formula: fTxt || (mod.formulas && mod.formulas[0] && mod.formulas[0].eq) || mod.keyTerms || meta.stepTag,
        why: s.why || (idx === 0 ? 'Clearly identifying inputs and geometric/algebraic properties prevents wrong formula selection.' : meta.ruleWhy),
        working: s.working || subTxt || 'Apply the stated mathematical rule to the current simulation values.',
        result: resTxt || 'Step Verified',
        meaning: s.meaning || (idx === total - 1
          ? (typeof mod.getObservation === 'function' ? mod.getObservation(st, H) : 'This final answer completes the current mathematical derivation.')
          : `Feeds directly into Step ${idx + 2} of ${total}.`),
        isApprox: isApprox || (hasPi && /\d+\.\d{2}/.test(resTxt) && !/π/.test(resTxt))
      };
    },

    renderGuideDrawer(ch, mod, st, H) {
      if (!ch || !mod) return '';
      const domain = this.detectConceptDomain(ch, mod);
      const meta = this.getDomainMeta(domain, ch, mod, st, H);
      const formulas = (Array.isArray(mod.formulas) && mod.formulas.length)
        ? mod.formulas
        : [{ eq: (typeof mod.getFormula === 'function' ? mod.getFormula(st, H) : '') || mod.keyTerms || mod.shortTitle, vars: mod.keyTerms || '', condition: meta.ruleWhy }];
      return `
        <div class="ml-guide-drawer" role="region" aria-label="Compact Simulation Guide">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;border-bottom:1px solid var(--ml-border-soft);padding-bottom:8px;">
            <div>
              <span class="ml-prep-kicker">📚 QUICK LAB GUIDE (NON-DESTRUCTIVE • STATE PRESERVED)</span>
              <strong style="display:block;font-size:0.95rem;color:var(--ml-ink);margin-top:2px;">${H.escapeHtml(mod.title)}</strong>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="ml-btn" onclick="MathLabCore.openPrepPage()">📖 Full Concept Page 1</button>
              <button class="ml-btn primary" onclick="MathLabCore.toggleGuide()">✕ Close Guide</button>
            </div>
          </div>
          <div class="ml-guide-grid">
            <div class="ml-box ml-box-blue">
              <strong class="ml-box-lbl">Procedure Summary</strong>
              <ol style="margin:4px 0 0;padding-left:16px;font-size:0.77rem;">
                ${meta.procedure.slice(0, 4).map(p => `<li>${H.escapeHtml(p)}</li>`).join('')}
              </ol>
            </div>
            <div class="ml-box ml-box-purple">
              <strong class="ml-box-lbl">Formula Reference</strong>
              ${formulas.slice(0, 2).map(f => `<div style="font-family:var(--font-mono,monospace);font-weight:700;margin-top:3px;">${H.escapeHtml(f.eq || '')}</div>${f.vars ? `<div style="font-size:0.74rem;opacity:0.9;">${H.escapeHtml(f.vars)}</div>` : ''}`).join('')}
            </div>
            <div class="ml-box ml-box-orange">
              <strong class="ml-box-lbl">Hints &amp; Common Mistake to Avoid</strong>
              ${mod.instruction ? `<div style="margin-bottom:4px;"><strong>Hint:</strong> ${H.escapeHtml(mod.instruction)}</div>` : ''}
              <div><strong>Avoid:</strong> ${H.escapeHtml(meta.mistake)}</div>
            </div>
          </div>
        </div>
      `;
    },

    renderPrepPage(ch, mod, st, H) {
      const gradeNum = ch.grade || 6;
      const dispNum = ch.displayNum || ch.num;
      const domain = this.detectConceptDomain(ch, mod);
      const meta = this.getDomainMeta(domain, ch, mod, st, H);
      const rawSteps = this.buildStepsForModule(ch, mod, st, H);
      const steps5 = rawSteps.map((s, idx) => this.enrichStepForConcept(s, idx, rawSteps.length, domain, meta, mod, st, H));
      const givenTxt = this.formatGivenInputs(st);
      const formulas = (Array.isArray(mod.formulas) && mod.formulas.length)
        ? mod.formulas
        : [{ eq: (typeof mod.getFormula === 'function' ? mod.getFormula(st, H) : '') || mod.keyTerms || mod.shortTitle || 'Visual & Symbolic Relation', vars: mod.keyTerms || 'Manipulable interactive parameters', condition: meta.ruleWhy, example: (steps5[steps5.length - 1] && steps5[steps5.length - 1].working) || '' }];

      return `
        <div class="ml-prep-shell" id="mlPrepPage" role="region" aria-label="Page 1: Learn Before Simulation">
          <div class="ml-prep-hero">
            <div style="min-width:240px;flex:1;">
              <span class="ml-prep-kicker">PAGE 1 OF 2 • LEARN BEFORE SIMULATION &bull; CLASS ${gradeNum} CH ${dispNum}</span>
              <h2>${H.escapeHtml(mod.title)}</h2>
              <p class="ml-prep-text">${H.escapeHtml(mod.explore || mod.explanation || 'Understand the concept, formula, worked example, and procedure before experimenting interactively.')}</p>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
              <button class="ml-start-sim-btn" id="mlStartSimBtnTop" onclick="MathLabCore.startSimulation()">
                <span>🚀 START SIMULATION</span><span>▶</span>
              </button>
              <span style="font-size:0.74rem;color:var(--ml-sub);font-weight:600;">Domain: ${H.escapeHtml(meta.label)}</span>
            </div>
          </div>

          <div class="ml-prep-grid">
            <!-- A. INTRODUCTION -->
            <article class="ml-prep-card">
              <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">A</span><h3>Introduction &amp; Concept Overview</h3></div>
              <p class="ml-prep-text"><strong>Chapter:</strong> Class ${gradeNum} • Chapter ${dispNum}: ${H.escapeHtml(ch.title)}</p>
              <p class="ml-prep-text"><strong>Topic:</strong> ${H.escapeHtml(mod.shortTitle || mod.title)}</p>
              <p class="ml-prep-text">${H.escapeHtml(mod.explore || mod.explanation || '')}</p>
              ${mod.realWorld ? `<div class="ml-box ml-box-green"><strong class="ml-box-lbl">Real-Life Application</strong>${H.escapeHtml(mod.realWorld)}</div>` : ''}
            </article>

            <!-- B. LEARNING OBJECTIVES -->
            <article class="ml-prep-card">
              <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">B</span><h3>Learning Objectives</h3></div>
              <p class="ml-prep-text">After completing this simulation, you will be able to:</p>
              <ul class="ml-prep-list">
                ${meta.objectives.map(o => `<li>${H.escapeHtml(o)}</li>`).join('')}
              </ul>
            </article>

            <!-- C. CONCEPT EXPLANATION -->
            <article class="ml-prep-card">
              <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">C</span><h3>Concept Explanation &amp; Notation</h3></div>
              <p class="ml-prep-text">${H.escapeHtml(meta.ruleWhy)}</p>
              ${mod.keyTerms ? `<div class="ml-box ml-box-purple"><strong class="ml-box-lbl">Key Mathematical Terms</strong>${H.escapeHtml(mod.keyTerms)}</div>` : ''}
              ${mod.instruction ? `<div class="ml-box ml-box-blue"><strong class="ml-box-lbl">What You Will Manipulate</strong>${H.escapeHtml(mod.instruction)}</div>` : ''}
            </article>

            <!-- D. REQUIRED INFORMATION -->
            <article class="ml-prep-card">
              <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">D</span><h3>Required Information &amp; Variables</h3></div>
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Initial Simulation Inputs</strong>
                <span style="font-family:var(--font-mono,monospace);font-weight:700;">${H.escapeHtml(givenTxt)}</span>
              </div>
              <p class="ml-prep-text">Pay careful attention to measurement units (cm, cm², cm³, degrees °, or probability 0–1) and parameter boundaries while experimenting.</p>
            </article>

            <!-- E. FORMULAS & MATHEMATICAL RULES -->
            <article class="ml-prep-card full">
              <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">E</span><h3>Formulas, Symbols &amp; Applicability Rules</h3></div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
                ${formulas.map(f => `
                  <div class="ml-box ml-box-purple">
                    <div style="font-family:var(--font-mono,monospace);font-weight:800;font-size:0.9rem;color:var(--ml-ink);margin-bottom:4px;">${H.escapeHtml(f.eq || '')}</div>
                    ${f.vars ? `<div style="font-size:0.78rem;margin-bottom:3px;"><strong>Symbols:</strong> ${H.escapeHtml(f.vars)}</div>` : ''}
                    ${f.condition ? `<div style="font-size:0.77rem;"><strong>When &amp; Why Used:</strong> ${H.escapeHtml(f.condition)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </article>

            <!-- F. EXPERIMENT PROCEDURE -->
            <article class="ml-prep-card">
              <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">F</span><h3>Experiment Procedure (Step Sequence)</h3></div>
              <ol class="ml-prep-list">
                ${meta.procedure.map(p => `<li>${H.escapeHtml(p)}</li>`).join('')}
              </ol>
            </article>

            <!-- H. COMMON MISTAKES -->
            <article class="ml-prep-card">
              <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">H</span><h3>Common Mistakes to Avoid</h3></div>
              <div class="ml-box ml-box-orange">
                <strong class="ml-box-lbl">⚠️ Watch Out Before You Start</strong>
                ${H.escapeHtml(meta.mistake)}
              </div>
              <p class="ml-prep-text">Check units, signs, and formula preconditions carefully before confirming any Challenge or Quiz answer.</p>
            </article>

            <!-- G. WORKED EXAMPLE (AUTO-GENERATED FROM LIVE DEFAULT STEPS) -->
            <article class="ml-prep-card full ml-worked-card">
              <div class="ml-prep-card-head"><span class="ml-prep-sec-badge">G</span><h3>Complete Worked Example (Default Values: ${H.escapeHtml(givenTxt)})</h3></div>
              <div class="ml-worked-steps">
                ${steps5.map(st5 => `
                  <div class="ml-worked-item">
                    <span class="ml-worked-lbl">Step ${st5.num}: ${H.escapeHtml(st5.title)}</span>
                    <div class="ml-worked-math">${H.escapeHtml(st5.formula)}</div>
                    <div style="font-size:0.77rem;color:var(--ml-sub);">${H.escapeHtml(st5.working)}</div>
                    <div style="font-size:0.79rem;font-weight:800;color:var(--ml-green);">⇒ ${H.escapeHtml(st5.result)}</div>
                  </div>
                `).join('')}
              </div>
            </article>
          </div>

          <!-- I. PROMINENT START SIMULATION CTA -->
          <div class="ml-prep-cta-foot">
            <div>
              <strong style="font-size:0.98rem;color:var(--ml-ink);display:block;">Ready to Experiment Live?</strong>
              <span style="font-size:0.82rem;color:var(--ml-sub);">Open Page 2 for the enlarged interactive diagram with real-time step-by-step substitution and verification.</span>
            </div>
            <button class="ml-start-sim-btn" id="mlStartSimBtnBottom" onclick="MathLabCore.startSimulation()">
              <span>🚀 START SIMULATION (PAGE 2)</span><span>▶</span>
            </button>
          </div>
        </div>
      `;
    },

    renderChallengeOverlay(ch, mod, H) {
      if (this.simMode !== 'challenge') return '';
      const fb = this.challengeFeedback[mod.id] || {};
      const chObj = mod.challenge || {
        prompt: `Adjust parameters in "${mod.shortTitle || mod.title}" to inspect the live formula output, then verify how the calculation behaves.`,
        type: 'state',
        hint: mod.instruction || 'Use the Controls panel and watch every step in the Live Step-by-Step panel update.',
        verify: (st) => ({ ok: true, msg: `Verified live state! Observe final step: ${(typeof mod.getObservation === 'function' ? mod.getObservation(st, H) : 'Synchronized cleanly!')}` })
      };
      return `
        <div class="c9-challenge-banner ${fb.ok ? 'solved' : ''}">
          <div class="c9-ch-top">
            <span class="c9-ch-tag">${fb.ok ? '✓ Challenge Verified' : '🎯 Challenge Mode — Independent Problem'}</span>
            <button class="ml-btn" onclick="MathLabCore.toggleChallengeHint('${mod.id}')">${fb.showHint ? 'Hide Hint' : '💡 Show Hint'}</button>
          </div>
          <p class="c9-ch-prompt">${H.escapeHtml(chObj.prompt)}</p>
          ${fb.showHint ? `<div class="c9-ch-hint"><strong>Hint:</strong> ${H.escapeHtml(chObj.hint || '')}</div>` : ''}
          <div class="c9-ch-actions">
            ${(chObj.type === 'numeric' || chObj.type === 'text') ? `
              <input class="ml-input c9-ch-input" id="mlChallengeInput" type="${chObj.type === 'numeric' ? 'number' : 'text'}"
                step="any" placeholder="Enter your answer..." aria-label="Challenge Answer">
            ` : ''}
            <button class="ml-btn primary" onclick="MathLabCore.verifyChallenge()">Verify Answer</button>
          </div>
          ${fb.msg ? `<div class="c9-ch-fb ${fb.ok ? 'ok' : 'err'}">${H.escapeHtml(fb.msg)}</div>` : ''}
        </div>
      `;
    },

    toggleChallengeHint(modId) {
      const cur = this.challengeFeedback[modId] || {};
      this.challengeFeedback[modId] = { ...cur, showHint: !cur.showHint };
      this.renderWorkspaceOnly();
    },

    verifyChallenge() {
      const ch = this.getChapter(), mod = this.getModule(), st = this.getState();
      if (!ch || !mod) return;
      const domain = this.detectConceptDomain(ch, mod);
      const meta = this.getDomainMeta(domain, ch, mod, st, MathLabHelpers);
      const chObj = mod.challenge || {
        type: 'state',
        verify: () => ({ ok: true, msg: 'Explored & verified!' })
      };
      const inp = this.mountEl && this.mountEl.querySelector('#mlChallengeInput');
      const rawVal = inp ? inp.value.trim() : '';
      if ((chObj.type === 'numeric' || chObj.type === 'text') && !rawVal) {
        this.challengeFeedback[mod.id] = { ...(this.challengeFeedback[mod.id] || {}), ok: false, msg: `Enter your answer first! Hint: ${chObj.hint || meta.mistake}` };
        this.renderWorkspaceOnly();
        return;
      }
      const res = typeof chObj.verify === 'function' ? chObj.verify(st, rawVal, MathLabHelpers) : { ok: true, msg: 'Verified!' };
      const ok = !!(res && res.ok);
      let msg = (res && res.msg) || (ok ? 'Verified accurately!' : 'Check your substitution carefully and try again.');
      if (!ok) {
        msg += ` (Tip: ${meta.mistake})`;
      }
      this.challengeFeedback[mod.id] = { ...(this.challengeFeedback[mod.id] || {}), ok, msg };
      this.renderWorkspaceOnly();
    },

    formatGivenInputs(st) {
      if (!st || typeof st !== 'object') return 'Current interactive values';
      const skip = new Set(['msg', 'selected', 'round', 'anim', 'yaw', 'focus', 'mode', 'view', 'flipped', 'rearranged']);
      const parts = [];
      Object.keys(st).forEach(k => {
        if (skip.has(k)) return;
        const v = st[k];
        if (typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean') {
          parts.push(`${k} = ${v}`);
        } else if (v && typeof v === 'object' && typeof v.x === 'number' && typeof v.y === 'number') {
          parts.push(`${k} = (${v.x}, ${v.y})`);
        } else if (Array.isArray(v) && v.length <= 6 && v.every(x => typeof x === 'number' || typeof x === 'string')) {
          parts.push(`${k} = [${v.join(', ')}]`);
        }
      });
      return parts.slice(0, 6).join(', ') || 'Interactive diagram inputs';
    },

    buildStepsForModule(ch, mod, st, H) {
      if (mod && typeof mod.getSteps === 'function') {
        const custom = mod.getSteps(st, H);
        if (Array.isArray(custom) && custom.length) return custom;
      }
      const pills = (mod && typeof mod.getReadout === 'function') ? (mod.getReadout(st, H) || []) : [];
      const obs = (mod && typeof mod.getObservation === 'function') ? mod.getObservation(st, H) : '';
      const formulaTxt = (mod && typeof mod.getFormula === 'function') ? mod.getFormula(st, H) : (mod.keyTerms || mod.shortTitle || 'Core Mathematical Rule');
      const givenTxt = this.formatGivenInputs(st);
      const steps = [
        {
          title: 'Understand Concept & Given Values',
          formula: `Given: ${givenTxt}`,
          sub: mod.explore || 'Examine how the current input values define the mathematical model above.',
          result: 'Inputs Ready'
        },
        {
          title: 'Select Mathematical Rule / Formula',
          formula: formulaTxt,
          sub: `Key ideas: ${mod.keyTerms || mod.title}. Change controls on the right to test how this rule behaves.`,
          result: 'Rule Applied'
        }
      ];
      if (pills.length) {
        steps.push({
          title: 'Substitute & Compute Live Output',
          formula: pills.map(p => p.text).join('  |  '),
          sub: 'Every number here updates synchronously whenever you move a slider, drag a point, or click a control.',
          result: pills[pills.length - 1].text
        });
      }
      if (obs) {
        steps.push({
          title: 'Interpret Result & Why It Works',
          formula: 'Final Interpretation',
          sub: obs,
          result: 'Verified'
        });
      }
      return steps;
    },

    prevStep() {
      this.cancelTimers();
      this.stepMode = 'single';
      this.stepIndex = Math.max(0, this.stepIndex - 1);
      this.renderWorkspaceOnly();
    },

    nextStep() {
      this.cancelTimers();
      const ch = this.getChapter(), mod = this.getModule(), st = this.getState();
      const steps = this.buildStepsForModule(ch, mod, st, MathLabHelpers);
      if (this.stepMode === 'all') {
        this.stepMode = 'single';
        this.stepIndex = 0;
      } else {
        this.stepIndex = Math.min(Math.max(0, steps.length - 1), this.stepIndex + 1);
      }
      this.renderWorkspaceOnly();
    },

    showAllSteps() {
      this.cancelTimers();
      this.stepMode = 'all';
      this.renderWorkspaceOnly();
    },

    animateSteps() {
      this.cancelTimers();
      const ch = this.getChapter(), mod = this.getModule(), st = this.getState();
      const steps = this.buildStepsForModule(ch, mod, st, MathLabHelpers);
      if (!steps.length) return;
      this.stepMode = 'single';
      this.stepIndex = 0;
      this.renderWorkspaceOnly();
      this.stepTimer = setInterval(() => {
        const curSteps = this.buildStepsForModule(this.getChapter(), this.getModule(), this.getState(), MathLabHelpers);
        if (this.stepIndex + 1 >= curSteps.length) {
          clearInterval(this.stepTimer);
          this.stepTimer = null;
          this.stepMode = 'all';
          this.renderWorkspaceOnly();
          return;
        }
        this.stepIndex += 1;
        this.renderWorkspaceOnly();
      }, 900);
    },

    toggleWhy() {
      this.whyOpen = !this.whyOpen;
      this.renderWorkspaceOnly();
    },

    toggleMistake() {
      this.mistakeOpen = !this.mistakeOpen;
      this.renderWorkspaceOnly();
    },

    renderHowItWorksPanel(ch, mod, st, H) {
      if (!ch || !mod) return '';
      const rawSteps = this.buildStepsForModule(ch, mod, st, H);
      if (!rawSteps.length) return '';
      const domain = this.detectConceptDomain(ch, mod);
      const meta = this.getDomainMeta(domain, ch, mod, st, H);
      const guide = CHAPTER_TEACHING_GUIDE[String(ch.num === ch.displayNum && ch.grade === 6 ? ch.num : `${ch.grade}-${ch.num}`)] || CHAPTER_TEACHING_GUIDE[this.activeChapterId] || {};
      const whyTxt = mod.why || guide.why || '';
      const mistakeTxt = mod.mistake || guide.mistake || '';
      const total = rawSteps.length;
      const curIdx = Math.min(total - 1, Math.max(0, this.stepIndex));
      const isSingle = this.stepMode === 'single';
      const steps5 = rawSteps.map((s, idx) => this.enrichStepForConcept(s, idx, total, domain, meta, mod, st, H));
      const shown = isSingle ? [steps5[curIdx]] : steps5;
      const isAnim = this.stepTimer !== null;
      const progPct = isSingle ? Math.round(((curIdx + 1) / total) * 100) : 100;

      const isC10 = ch && ch.grade === 10 && global.Class10Engine;
      const isHi = !!(isC10 && global.Class10Engine.lang === 'hi');
      const kickerTxt = isC10 ? (isHi ? 'चरणबद्ध सीखें (LEARN STEP BY STEP)' : 'LEARN STEP BY STEP') : 'LIVE STEP-BY-STEP MATHEMATICAL TEACHING';

      return `
        <div class="c9-steps-panel ml-how-panel" aria-label="Live Step-by-Step Mathematical Teaching">
          <div class="c9-steps-head">
            <div style="flex:1;min-width:190px;">
              <span class="c9-steps-kicker">${kickerTxt}</span>
              <span class="c9-steps-count">${isSingle ? `Step ${curIdx + 1} of ${total}` : `All ${total} Live Steps`}</span>
              <div class="ml-step-progress-bar"><div class="ml-step-progress-fill" style="width:${progPct}%;"></div></div>
            </div>
            <div class="c9-steps-btns">
              <button class="ml-btn" onclick="MathLabCore.prevStep()" ${isSingle && curIdx === 0 ? 'disabled' : ''} aria-label="Previous Step">◀ Prev Step</button>
              <button class="ml-btn primary" onclick="MathLabCore.nextStep()" ${isSingle && curIdx >= total - 1 ? 'disabled' : ''} aria-label="Next Step">${isSingle ? 'Next Step ▶' : 'Step-by-Step ▶'}</button>
              ${isSingle ? `<button class="ml-btn" onclick="MathLabCore.showAllSteps()">Show All (${total})</button>` : ''}
              <button class="ml-btn" onclick="MathLabCore.restartSteps()" aria-label="Restart Explanation">↺ Restart</button>
              <button class="ml-btn ${isAnim ? 'active' : ''}" onclick="MathLabCore.animateSteps()">${isAnim ? 'Playing...' : '▶ Animate'}</button>
            </div>
          </div>

          <div class="c9-steps-grid">
            ${shown.map(s5 => `
              <div class="ml-s5-card ${isSingle ? 'highlight' : ''}">
                <div class="ml-s5-head">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="c9-calc-num">Step ${s5.num} of ${s5.total}</span>
                    <strong class="c9-calc-title">${H.escapeHtml(s5.title)}</strong>
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span class="c9-calc-res">${s5.isApprox ? 'Approx ≈ ' : ''}${H.escapeHtml(s5.result)}</span>
                  </div>
                </div>
                <div class="ml-s5-rows">
                  <div class="ml-s5-cell"><strong>1. What We Are Doing</strong>${H.escapeHtml(s5.what)}</div>
                  <div class="ml-s5-cell math"><strong>2. Formula / Rule &amp; Why</strong>${H.escapeHtml(s5.formula)}<div style="font-family:inherit;font-weight:500;font-size:0.73rem;color:var(--ml-sub);margin-top:2px;">${H.escapeHtml(s5.why)}</div></div>
                  <div class="ml-s5-cell math"><strong>3. Substitution &amp; Working</strong>${H.escapeHtml(s5.working)}</div>
                  <div class="ml-s5-cell"><strong>4. Step Answer &amp; Meaning</strong><strong>${H.escapeHtml(s5.result)}</strong> — ${H.escapeHtml(s5.meaning)}</div>
                </div>
              </div>
            `).join('')}
          </div>

          ${(whyTxt || mistakeTxt) ? `
            <div class="ml-why-mistake-row">
              ${whyTxt ? `<button class="ml-btn ${this.whyOpen ? 'active' : ''}" onclick="MathLabCore.toggleWhy()">💡 Why This Formula Works</button>` : ''}
              ${mistakeTxt ? `<button class="ml-btn ${this.mistakeOpen ? 'active' : ''}" onclick="MathLabCore.toggleMistake()">⚠️ Common Mistake Alert</button>` : ''}
            </div>
            ${(this.whyOpen && whyTxt) ? `<div class="ml-box ml-box-blue"><strong>Why This Formula Works:</strong> ${H.escapeHtml(whyTxt)}</div>` : ''}
            ${(this.mistakeOpen && mistakeTxt) ? `<div class="ml-box ml-box-orange"><strong>Common Mistake to Avoid:</strong> ${H.escapeHtml(mistakeTxt)}</div>` : ''}
          ` : ''}
        </div>
      `;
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
      const bookName = gradeNum >= 9 && gradeNum <= 9 ? 'Ganita Manjari' : (gradeNum === 10 ? 'NCERT CBSE Class 10 Mathematics' : 'Ganita Prakash');
      const activeEngine = (gradeNum === 9 && global.Class9Engine)
        ? global.Class9Engine
        : (gradeNum === 10 && global.Class10Engine)
          ? global.Class10Engine
          : null;
      const isQuizMode = !!(activeEngine && activeEngine.mode === 'quiz');
      if (isQuizMode) this.pageMode = 'sim';
      const c9Bar = activeEngine ? activeEngine.renderTopStrip(ch, mod) : '';
      const st = this.getState();

      const headerAndTabs = `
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

        <div class="ml-two-page-bar" role="region" aria-label="Two-Page Simulation Flow">
          <div class="ml-tp-left">
            <span class="ml-page-pill ${this.pageMode === 'sim' ? 'sim' : ''}">
              ${this.pageMode === 'prep' ? '📖 Page 1 of 2: Learn Concept Before Simulation' : '🔬 Page 2 of 2: Live Interactive Simulation & Steps'}
            </span>
            ${this.pageMode === 'sim' ? `
              <button class="ml-btn" id="mlBackToPrepBtn" onclick="MathLabCore.openPrepPage()">&larr; Learn Concept (Page 1)</button>
            ` : ''}
          </div>
          <div class="ml-tp-right">
            ${this.pageMode === 'sim' && !activeEngine ? `
              <div class="ml-mode-strip-compact" role="tablist" aria-label="Simulation Modes">
                <button class="ml-mode-pill ${this.simMode === 'explore' ? 'active' : ''}" role="tab" aria-selected="${this.simMode === 'explore'}" onclick="MathLabCore.setSimMode('explore')">Explore</button>
                <button class="ml-mode-pill ${this.simMode === 'guided' ? 'active' : ''}" role="tab" aria-selected="${this.simMode === 'guided'}" onclick="MathLabCore.setSimMode('guided')">Guided Simulation</button>
                <button class="ml-mode-pill ${this.simMode === 'challenge' ? 'active' : ''}" role="tab" aria-selected="${this.simMode === 'challenge'}" onclick="MathLabCore.setSimMode('challenge')">Challenge</button>
              </div>
            ` : ''}
            ${this.pageMode === 'sim' ? `
              <button class="ml-btn ${this.guideOpen ? 'active' : ''}" id="mlGuideToggleBtn" aria-expanded="${this.guideOpen ? 'true' : 'false'}" onclick="MathLabCore.toggleGuide()">📚 Guide / Steps</button>
            ` : ''}
          </div>
        </div>
      `;

      if (this.pageMode === 'prep') {
        this.mountEl.innerHTML = `
          <div class="ml-root" id="mlLabRoot" data-chapter="${ch.num}" data-grade="${gradeNum}" data-page="prep">
            ${headerAndTabs}
            ${c9Bar}
            ${this.renderPrepPage(ch, mod, st, MathLabHelpers)}
          </div>
        `;
        return;
      }

      const showCompactEngineLearn = !!(activeEngine && activeEngine.mode === 'learn');
      this.mountEl.innerHTML = `
        <div class="ml-root" id="mlLabRoot" data-chapter="${ch.num}" data-grade="${gradeNum}" data-page="sim">
          ${headerAndTabs}
          ${c9Bar}
          <div id="mlGuideDrawerHost">${this.guideOpen ? this.renderGuideDrawer(ch, mod, st, MathLabHelpers) : ''}</div>

          <div class="ml-grid ml-sim-grid ${this.ctrlCollapsed ? 'ctrl-collapsed' : ''}">
            <section class="ml-stage" aria-label="Interactive Workspace">
              ${showCompactEngineLearn ? `<div id="mlLearnBody" class="ml-panel" style="padding:12px;"></div>` : ''}
              <div class="ml-readouts" id="mlReadouts"></div>
              <div class="ml-workspace-canvas" id="mlWorkspaceCanvas"></div>
              <div id="mlStepsHost"></div>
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

      if (showCompactEngineLearn) this.renderLearningPanel();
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
      if (ch && ch.grade === 10 && global.Class10Engine && global.Class10Engine.renderLearningPanel(el, ch, mod, MathLabHelpers)) {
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

      const activeEngine = (ch && ch.grade === 9 && global.Class9Engine)
        ? global.Class9Engine
        : (ch && ch.grade === 10 && global.Class10Engine)
          ? global.Class10Engine
          : null;
      const isQuizMode = !!(activeEngine && activeEngine.mode === 'quiz');
      const ro = this.mountEl.querySelector('#mlReadouts');
      if (ro) {
        if (isQuizMode) {
          ro.innerHTML = `<span class="ml-pill blue">Chapter ${ch.num} Assessment</span><span class="ml-pill green">60s Timer • Foundation / Medium / Hard</span>`;
        } else if (typeof mod.getReadout === 'function') {
          const pills = mod.getReadout(st, MathLabHelpers) || [];
          ro.innerHTML = pills.map(p => `<span class="ml-pill ${p.cls || ''}">${MathLabHelpers.escapeHtml(p.text)}</span>`).join('');
        }
      }

      const canvas = this.mountEl.querySelector('#mlWorkspaceCanvas');
      if (canvas) {
        if (isQuizMode) {
          canvas.innerHTML = activeEngine.renderQuizStage(ch, MathLabHelpers);
        } else {
          this.highlightStep = this.stepMode === 'single' ? this.stepIndex : -1;
          const overlay = activeEngine ? activeEngine.renderStageOverlay(ch, mod, MathLabHelpers) : this.renderChallengeOverlay(ch, mod, MathLabHelpers);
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
        if (isQuizMode) {
          obsText.textContent = 'Select or enter your answer before the 60-second timer ends. Read each mathematical explanation to strengthen conceptual mastery.';
        } else if (typeof mod.getObservation === 'function') {
          obsText.textContent = mod.getObservation(st, MathLabHelpers);
        }
      }

      const stepsHost = this.mountEl.querySelector('#mlStepsHost');
      if (stepsHost) {
        stepsHost.innerHTML = !isQuizMode ? this.renderHowItWorksPanel(ch, mod, st, MathLabHelpers) : '';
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
