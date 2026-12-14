/**
 * Independent Mathematical Unit Tests for EduVerse Chapters 1, 3, 4, 5, 7, 8, 9, 10
 */
const assert = require('assert');
const { MathLabHelpers: H, MathLabCore } = require('../math-labs/js/core.js');
global.MathLabCore = MathLabCore;
global.MathLabHelpers = H;

const ch1 = require('../math-labs/chapters/ch1.js');
const ch3 = require('../math-labs/chapters/ch3.js');
const ch4 = require('../math-labs/chapters/ch4.js');
const ch5 = require('../math-labs/chapters/ch5.js');
const ch7 = require('../math-labs/chapters/ch7.js');
const ch8 = require('../math-labs/chapters/ch8.js');
const ch9 = require('../math-labs/chapters/ch9.js');
const ch10 = require('../math-labs/chapters/ch10.js');

let passed = 0;
function check(name, cond) {
  assert(cond, `FAILED: ${name}`);
  passed++;
}

// Chapter 1 tests
check('Ch1 module count == 9', ch1.modules.length === 9);
check('Ch1.6 triangular T(5) === 15', ch1.modules.find(m => m.id === '1.6').tri(5) === 15);
const st14 = { start: 3, rule: 'add', param: 4, revealed: 4 };
check('Ch1.4 arithmetic sequence', JSON.stringify(ch1.modules.find(m => m.id === '1.4').generate(st14, 4)) === '[3,7,11,15]');

// Chapter 3 tests
check('Ch3 module count == 12', ch3.modules.length === 12);
const m32 = ch3.modules.find(m => m.id === '3.2');
const supSt = m32.initState();
check('Ch3.2 orthogonal supercell (1,2)=62 is true', m32.isSupercell(supSt, 1, 2) === true);
check('Ch3.2 diagonal 62 ignored at (2,3)', m32.isSupercell(supSt, 2, 3) === true);
check('Ch3.2 orthogonal tie returns false', m32.isSupercell({ rows: 1, cols: 3, grid: [[10, 40, 40]] }, 0, 1) === false);
const m36 = ch3.modules.find(m => m.id === '3.6');
let kap = '3524';
for (let i = 0; i < 6 && kap !== '6174'; i++) kap = m36.stepKap(kap).next;
check('Ch3.6 Kaprekar 3524 converges to 6174', kap === '6174');
check('Ch3.6 identical digits 4444 -> 0000', m36.stepKap('4444').next === '0000');
const m310 = ch3.modules.find(m => m.id === '3.10');
check('Ch3.10 Collatz 6 -> 3 -> 10 -> 5', m310.nextVal(6) === 3 && m310.nextVal(3) === 10 && m310.nextVal(10) === 5);

// Chapter 4 tests
check('Ch4 module count == 6', ch4.modules.length === 6);
const m42 = ch4.modules.find(m => m.id === '4.2');
const st42 = m42.initState();
check('Ch4.2 Pictograph readout sums cleanly', m42.getReadout(st42)[1].text.includes('29'));

// Chapter 5 tests
check('Ch5 module count == 7', ch5.modules.length === 7);
check('Ch5 Sieve primes up to 100 === 25 primes', H.primesUpTo(100).length === 25);
check('Ch5 1 is not prime', H.isPrime(1) === false);
check('Ch5.2 classifies 1 as neither', ch5.modules.find(m => m.id === '5.2').classify(1, H).label.includes('NEITHER'));
check('Ch5.4 Co-prime (8, 9) HCF === 1', H.gcd(8, 9) === 1);
check('Ch5.6 Divisibility test 432 ÷ 6 true & 433 ÷ 6 false',
  ch5.modules.find(m => m.id === '5.6').testDiv(432, 6).ok === true &&
  ch5.modules.find(m => m.id === '5.6').testDiv(433, 6).ok === false);

// Chapter 7 tests
check('Ch7 module count == 9', ch7.modules.length === 9);
check('Ch7 compareFracs 2/3 > 3/5', H.compareFracs(2, 3, 3, 5) === 1);
check('Ch7 compareFracs 2/3 == 4/6', H.compareFracs(2, 3, 4, 6) === 0);
const m78 = ch7.modules.find(m => m.id === '7.8');
const res78 = m78.calc({ op: '+', n1: 1, d1: 2, n2: 1, d2: 3 }, H);
check('Ch7.8 1/2 + 1/3 = 5/6', res78.resN === 5 && res78.L === 6);

// Chapter 8 tests
check('Ch8 module count == 7', ch8.modules.length === 7);
const m82 = ch8.modules.find(m => m.id === '8.2');
check('Ch8.2 Square constraints hold', m82.props(m82.initState(), H).all90 && m82.props(m82.initState(), H).allEq);
const m86 = ch8.modules.find(m => m.id === '8.6');
const st86 = m86.initState();
check('Ch8.6 midpoint x=340 has PA === PB', H.dist({ x: st86.ax, y: st86.ay }, { x: st86.px, y: st86.py }) === H.dist({ x: st86.bx, y: st86.by }, { x: st86.px, y: st86.py }));

// Chapter 9 tests
check('Ch9 module count == 6', ch9.modules.length === 6);
const ref = H.reflectPointAcrossLine({ x: 200, y: 150 }, { x: 340, y: 210 }, 90);
check('Ch9.2 Vertical mirror reflection preserves y & flips x around 340', Math.round(ref.x) === 480 && Math.round(ref.y) === 150);
check('Ch9.5 Equilateral Triangle order 3, 120 deg', ch9.modules.find(m => m.id === '9.5').figures.find(f => f.id === 'eq_tri').symAngle === 120);

// Chapter 10 tests
check('Ch10 module count == 9', ch10.modules.length === 9);
const m107 = ch10.modules.find(m => m.id === '10.7');
check('Ch10.7 Subtracting negative 2 - (-4) = 6', m107.getReadout({ a: 2, b: -4 })[0].text.includes('= 6'));
check('Ch10.7 Subtracting positive -3 - 4 = -7', m107.getReadout({ a: -3, b: 4 })[0].text.includes('= -7'));

console.log(`ALL ${passed} MATHEMATICAL UNIT ASSERTIONS PASSED!`);
