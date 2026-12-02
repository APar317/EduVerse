/**
 * DREAM GARDEN WORLD — geometry.js
 * Pure mathematical calculation, validation & collision helpers
 */
window.DG = window.DG || {};

const DreamGeometry = {
  rectangleArea(l, b) {
    const L = Number(l), B = Number(b);
    return (L > 0 && B > 0) ? this.round2(L * B) : 0;
  },
  squareArea(s) {
    const S = Number(s);
    return S > 0 ? this.round2(S * S) : 0;
  },
  triangleArea(base, height) {
    const b = Number(base), h = Number(height);
    return (b > 0 && h > 0) ? this.round2(0.5 * b * h) : 0;
  },
  rectanglePerimeter(l, b) {
    const L = Number(l), B = Number(b);
    return (L > 0 && B > 0) ? this.round2(2 * (L + B)) : 0;
  },
  squarePerimeter(s) {
    const S = Number(s);
    return S > 0 ? this.round2(4 * S) : 0;
  },
  trianglePerimeter(a, b, c) {
    return this.isValidTriangle(a, b, c) ? this.round2(Number(a) + Number(b) + Number(c)) : null;
  },
  isValidTriangle(a, b, c) {
    const x = Number(a), y = Number(b), z = Number(c);
    return x > 0 && y > 0 && z > 0 && (x + y > z) && (x + z > y) && (y + z > x);
  },
  round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  },
  nearlyEqual(a, b, tol = 0.01) {
    return Math.abs(Number(a) - Number(b)) <= tol;
  },
  rectsOverlap(r1, r2) {
    return !(r1.x + r1.w <= r2.x || r2.x + r2.w <= r1.x || r1.y + r1.h <= r2.y || r2.y + r2.h <= r1.y);
  }
};

window.DreamGeometry = DreamGeometry;
DG.G = {
  rectArea: (l, b) => DreamGeometry.rectangleArea(l, b),
  squareArea: (s) => DreamGeometry.squareArea(s),
  triArea: (b, h) => DreamGeometry.triangleArea(b, h),
  rectPerim: (l, b) => DreamGeometry.rectanglePerimeter(l, b),
  squarePerim: (s) => DreamGeometry.squarePerimeter(s),
  triPerim: (a, b, c) => DreamGeometry.trianglePerimeter(a, b, c),
  validTri: (a, b, c) => DreamGeometry.isValidTriangle(a, b, c),
  fmt: (n) => String(DreamGeometry.round2(n))
};
