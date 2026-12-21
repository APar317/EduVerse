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
      const steps = this.buildStepsForModule(ch, mod, st, H);
      if (!steps.length) return '';
      const guide = CHAPTER_TEACHING_GUIDE[String(ch.num === ch.displayNum && ch.grade === 6 ? ch.num : `${ch.grade}-${ch.num}`)] || CHAPTER_TEACHING_GUIDE[this.activeChapterId] || {};
      const whyTxt = mod.why || guide.why || '';
      const mistakeTxt = mod.mistake || guide.mistake || '';
      const total = steps.length;
      const curIdx = Math.min(total - 1, Math.max(0, this.stepIndex));
      const isSingle = this.stepMode === 'single';
      const shown = isSingle ? [steps[curIdx]] : steps;
      const isAnim = this.stepTimer !== null;

      const isC10 = ch && ch.grade === 10 && global.Class10Engine;
      const isHi = !!(isC10 && global.Class10Engine.lang === 'hi');
      const kickerTxt = isC10 ? (isHi ? 'चरणबद्ध सीखें (LEARN STEP BY STEP)' : 'LEARN STEP BY STEP') : 'HOW IT WORKS — STEP BY STEP';

      return `
        <div class="c9-steps-panel ml-how-panel" aria-label="Learn Step by Step">
          <div class="c9-steps-head">
            <div>
              <span class="c9-steps-kicker">${kickerTxt}</span>
              <span class="c9-steps-count">${isSingle ? `Step ${curIdx + 1} of ${total}` : `All ${total} Live Steps`}</span>
            </div>
            <div class="c9-steps-btns">
              <button class="ml-btn" onclick="MathLabCore.prevStep()" ${isSingle && curIdx === 0 ? 'disabled' : ''} aria-label="Previous Step">◀ Prev Step</button>
              <button class="ml-btn" onclick="MathLabCore.nextStep()" ${isSingle && curIdx >= total - 1 ? 'disabled' : ''} aria-label="Next Step">${isSingle ? 'Next Step ▶' : 'Step-by-Step ▶'}</button>
              ${isSingle ? `<button class="ml-btn" onclick="MathLabCore.showAllSteps()">Show All (${total})</button>` : ''}
              <button class="ml-btn ${isAnim ? 'active' : ''}" onclick="MathLabCore.animateSteps()">${isAnim ? 'Playing...' : '▶ Animate'}</button>
            </div>
          </div>

          <div class="c9-steps-grid">
            ${shown.map((s, idx) => {
              const num = isSingle ? curIdx + 1 : idx + 1;
              return `
                <div class="c9-calc-step ${isSingle ? 'highlight' : ''}">
                  <div class="c9-calc-top">
                    <span class="c9-calc-num">Step ${num} of ${total}</span>
                    <strong class="c9-calc-title">${H.escapeHtml(s.title)}</strong>
                    ${s.result ? `<span class="c9-calc-res">${H.escapeHtml(s.result)}</span>` : ''}
                  </div>
                  ${s.formula ? `<div class="c9-calc-formula">${H.escapeHtml(s.formula)}</div>` : ''}
                  ${s.sub ? `<div class="c9-calc-sub">${H.escapeHtml(s.sub)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>

          ${(whyTxt || mistakeTxt) ? `
            <div class="ml-why-mistake-row">
              ${whyTxt ? `<button class="ml-btn ${this.whyOpen ? 'active' : ''}" onclick="MathLabCore.toggleWhy()">💡 Why Does This Happen?</button>` : ''}
              ${mistakeTxt ? `<button class="ml-btn ${this.mistakeOpen ? 'active' : ''}" onclick="MathLabCore.toggleMistake()">⚠️ Common Mistake Alert</button>` : ''}
            </div>
            ${(this.whyOpen && whyTxt) ? `<div class="ml-box ml-box-blue"><strong>Why Does This Happen?</strong> ${H.escapeHtml(whyTxt)}</div>` : ''}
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
      const c9Bar = (gradeNum === 9 && global.Class9Engine)
        ? global.Class9Engine.renderTopStrip(ch, mod)
        : (gradeNum === 10 && global.Class10Engine)
          ? global.Class10Engine.renderTopStrip(ch, mod)
          : '';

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
          const overlay = activeEngine ? activeEngine.renderStageOverlay(ch, mod, MathLabHelpers) : '';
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
