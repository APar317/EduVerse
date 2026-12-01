/**
 * DREAM GARDEN PROJECT — geometry.js
 * Pure mathematical calculation, validation & formatting functions
 * CBSE Class 6: Area & Perimeter of Rectangle, Square, and Triangle
 */

const DreamGeometry = {
  // ---------------- AREA FUNCTIONS ----------------
  rectangleArea(length, breadth) {
    const l = Number(length);
    const b = Number(breadth);
    if (!this.isValidPositive(l) || !this.isValidPositive(b)) return 0;
    return this.round2(l * b);
  },

  squareArea(side) {
    const s = Number(side);
    if (!this.isValidPositive(s)) return 0;
    return this.round2(s * s);
  },

  triangleArea(base, perpendicularHeight) {
    const b = Number(base);
    const h = Number(perpendicularHeight);
    if (!this.isValidPositive(b) || !this.isValidPositive(h)) return 0;
    return this.round2(0.5 * b * h);
  },

  // ---------------- PERIMETER FUNCTIONS ----------------
  rectanglePerimeter(length, breadth) {
    const l = Number(length);
    const b = Number(breadth);
    if (!this.isValidPositive(l) || !this.isValidPositive(b)) return 0;
    return this.round2(2 * (l + b));
  },

  squarePerimeter(side) {
    const s = Number(side);
    if (!this.isValidPositive(s)) return 0;
    return this.round2(4 * s);
  },

  trianglePerimeter(sideA, sideB, sideC) {
    const a = Number(sideA);
    const b = Number(sideB);
    const c = Number(sideC);
    if (!this.isValidTriangle(a, b, c)) return null;
    return this.round2(a + b + c);
  },

  // ---------------- VALIDATION HELPERS ----------------
  isValidPositive(val) {
    const n = Number(val);
    return Number.isFinite(n) && n > 0;
  },

  isValidTriangle(a, b, c) {
    const x = Number(a);
    const y = Number(b);
    const z = Number(c);
    if (!this.isValidPositive(x) || !this.isValidPositive(y) || !this.isValidPositive(z)) {
      return false;
    }
    return (x + y > z) && (x + z > y) && (y + z > x);
  },

  isEquilateral(a, b, c) {
    const x = Number(a);
    const y = Number(b);
    const z = Number(c);
    return this.isValidTriangle(x, y, z) && Math.abs(x - y) < 1e-9 && Math.abs(y - z) < 1e-9;
  },

  // Given base=c and sides a, b -> compute SVG triangle apex offset (dx from left vertex, height h) using Law of Cosines
  computeTriangleVertexFromSides(sideLeft, sideRight, sideBase) {
    const a = Number(sideLeft);
    const b = Number(sideRight);
    const c = Number(sideBase);
    if (!this.isValidTriangle(a, b, c)) return null;
    // x projection from left vertex along base: a^2 = x^2 + h^2, b^2 = (c - x)^2 + h^2
    const x = (a * a - b * b + c * c) / (2 * c);
    const hSq = Math.max(0.001, a * a - x * x);
    const h = Math.sqrt(hSq);
    return { x, h };
  },

  round2(num) {
    return Math.round((Number(num) + Number.EPSILON) * 100) / 100;
  },

  formatNum(val) {
    const r = this.round2(val);
    return Number.isInteger(r) ? String(r) : String(r);
  },

  formatArea(val) {
    return `${this.formatNum(val)} m²`;
  },

  formatPerimeter(val) {
    return `${this.formatNum(val)} m`;
  },

  nearlyEqual(a, b, tol = 0.01) {
    return Math.abs(Number(a) - Number(b)) <= tol;
  },

  // Bounding-box overlap helper for Garden Designer (prevents invalid shape overlapping)
  rectsOverlap(r1, r2) {
    // Allow touching edges (<=), disallow interior overlap (<)
    return !(
      r1.x + r1.w <= r2.x ||
      r2.x + r2.w <= r1.x ||
      r1.y + r1.h <= r2.y ||
      r2.y + r2.h <= r1.y
    );
  }
};

window.DreamGeometry = DreamGeometry;
