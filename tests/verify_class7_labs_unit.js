/**
 * Independent Mathematical & Functional Verification Suite
 * NCERT Class 7 Mathematics — Ganita Prakash (All 15 Chapters: Part I + Part II)
 */
const assert = require('assert');
const { MathLabHelpers: H, MathLabCore } = require('../math-labs/js/core.js');
global.MathLabCore = MathLabCore;
global.MathLabHelpers = H;

const chapters = [];
for (let i = 1; i <= 15; i++) {
  chapters.push(require(`../math-labs/class7/ch7_${i}.js`));
}

let passed = 0;
function check(name, cond) {
  assert(cond, `FAILED: ${name}`);
  passed++;
}

// Verify metadata, order, exact titles, Part I/II & reset/state contract across all 15
const EXPECTED_TITLES = [
  'Large Numbers Around Us',
  'Arithmetic Expressions',
  'A Peek Beyond the Point',
  'Expressions Using Letter-Numbers',
  'Parallel and Intersecting Lines',
  'Number Play',
  'A Tale of Three Intersecting Lines',
  'Working with Fractions',
  'Geometric Twins',
  'Operations with Integers',
  'Finding Common Ground',
  'Another Peek Beyond the Point',
  'Connecting the Dots...',
  'Constructions and Tilings',
  'Finding the Unknown'
];

chapters.forEach((ch, idx) => {
  const num = idx + 1;
  check(`Ch ${num} num/grade/part exact`, ch.num === num && ch.grade === 7 && ch.part === (num <= 8 ? 1 : 2));
  check(`Ch ${num} title exact match`, ch.title === EXPECTED_TITLES[idx]);
  check(`Ch ${num} has >=4 modules`, Array.isArray(ch.modules) && ch.modules.length >= 4);
  ch.modules.forEach(m => {
    const st = m.initState(H);
    check(`${m.id} initState returns object`, st && typeof st === 'object');
    const ro = m.getReadout(st, H);
    check(`${m.id} getReadout returns non-empty array`, Array.isArray(ro) && ro.length >= 1);
    const obs = m.getObservation(st, H);
    check(`${m.id} getObservation returns text`, typeof obs === 'string' && obs.length > 5);
    const ui = m.renderSVG ? m.renderSVG(st, MathLabCore, H) : (m.renderStage ? m.renderStage(st, MathLabCore, H) : '');
    check(`${m.id} renders non-empty SVG/HTML`, typeof ui === 'string' && ui.length > 20);
  });
});

// 1. Place value, Indian/Intl commas, words, rounding
check('Ch1 formatIndian(180000) === 1,80,000', H.formatIndian(180000) === '1,80,000');
check('Ch1 formatIntl(10000000) === 10,000,000', H.formatIntl(10000000) === '10,000,000');
check('Ch1 wordsIndian(10000000) === One Crore', chapters[0].wordsIndian(10000000) === 'One Crore');
check('Ch1.5 rounding 6754000 to lakh === 6800000', chapters[0].modules[4].roundInfo(6754000, 100000).rounded === 6800000);

// 2. Expression parsing, brackets, order, syntax rejection
const ev2 = chapters[1].evaluateExpression;
check('Ch2 100 - (15 + 56) === 29', ev2('100 - (15 + 56)').value === 29);
check('Ch2 5 × 2 + 3 === 13', ev2('5 × 2 + 3').value === 13);
check('Ch2 rejects empty brackets ()', ev2('()').ok === false);
check('Ch2 rejects div by zero', ev2('10 / (4 - 4)').ok === false);

// 3. Decimal place value, comparison, aligned +/-
check('Ch3 NCERT decimal reading 7.05', chapters[2].readDecimalNCERT(7.05) === '7 point zero five');
check('Ch3.5 9.9 - 9.09 === 0.81', chapters[2].modules[4].compute({ op: '-', a: 9.9, b: 9.09 }) === 0.81);

// 4. Substitution & like terms
const st43 = chapters[3].modules[2].initState();
check('Ch4.3 Charu score sums cleanly', chapters[3].modules[2].getReadout(st43)[0].text.includes('= 46'));

// 5. Parallel, perpendicular, linear pair, intersection math
check('Ch5 lineIntersection detects parallel === null', H.lineIntersection({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 0, y: 5 }, { x: 10, y: 5 }) === null);
check('Ch5.1 perpendicular angles 90/90', chapters[4].modules[0].angles({ a1: 20, a2: 110 }).a === 90);

// 6. Grade 7 Number Play: Parity, Magic Square, Virahanka
check('Ch6 Virahanka(8) === [1,2,3,5,8,13,21,34]', JSON.stringify(chapters[5].virahanka(8)) === '[1,2,3,5,8,13,21,34]');
check('Ch6 Magic3 centre 25 valid sum 75', chapters[5].checkMagic3([28, 21, 26, 23, 25, 27, 24, 29, 22]).isMagic === true);
check('Ch6 Dorjee 77 toggles -> OFF', chapters[5].modules[1].getReadout({ mode: 'dorjee', toggles: 77 })[0].text.includes('OFF'));

// 7. Triangle Inequality, two angles & 180 deg
check('Ch7 (3,4,8) impossible & (4,5,6) valid', !chapters[6].triangleExists(3, 4, 8) && chapters[6].triangleExists(4, 5, 6));
check('Ch7.3 interior angles sum === 180', (() => {
  const ag = chapters[6].modules[2].angles(chapters[6].modules[2].initState());
  return ag.A + ag.B + ag.C === 180 && ag.ext === ag.A + ag.B;
})());

// 8. Fractions mult & division
check('Ch8.2 (2/3) × (3/4) simplified = 1/2', H.simplifyFrac(2 * 3, 3 * 4).n === 1 && H.simplifyFrac(2 * 3, 3 * 4).d === 2);
check('Ch8.3 3 ÷ 1/4 = 12', H.simplifyFrac(3 * 4, 1).n === 12);

// 9. Geometric Twins superimposition
const m91 = chapters[8].modules[0];
check('Ch9.1 superimposed at (0,0,0) === true & scaled === false',
  m91.isAligned({ sameSize: true, tx: 0, ty: 0, rot: 0, flipped: false }) === true &&
  m91.isAligned({ sameSize: false, tx: 0, ty: 0, rot: 0, flipped: false }) === false);

// 10. Integers multiplication & div-by-0 guard
check('Ch10.2 (-3) × (-2) = 6', chapters[9].modules[1].getReadout({ a: -3, b: -2, stage: 2 })[0].text.includes('= 6'));
check('Ch10.4 divide by 0 blocked', chapters[9].modules[3].divide(-24, 0).ok === false);

// 11. Finding Common Ground (HCF / LCM / Ladder)
const lad = chapters[10].commonLadder(84, 180);
check('Ch11 ladder HCF(84,180)=12, LCM=1260', lad.hcf === 12 && lad.lcm === 1260);
check('Ch11 Co-prime (96,275) HCF === 1', H.gcd(96, 275) === 1);

// 12. Another Peek Beyond the Point (Decimal mult & scaling div)
check('Ch12.3 4.68 ÷ 0.13 === 36 & ÷0 blocked', chapters[11].modules[2].scaleDiv(4.68, 0.13).q === 36 && !chapters[11].modules[2].scaleDiv(4.68, 0).ok);

// 13. Connecting the Dots (Mean, Median, Range)
const st13 = chapters[12].calcStats([6, 2, 9, 5, 4, 6, 3, 5]);
check('Ch13 Shreyas bounces Mean=5, Median=5, Range=7', st13.mean === 5 && st13.median === 5 && st13.range === 7);

// 14. Constructions & Tilings (k != k', Domino overlaps/gaps & 5x7 odd obstruction)
check('Ch14.1 asymmetric radii k=155, kDown=125 valid on halfSpan=110', chapters[13].checkBisector(155, 125, 110).validBisector === true);
check('Ch14.4 5x7 odd grid impossible to tile', chapters[13].analyzeDominoTiling(5, 7, []).theoreticallyPossible === false);
check('Ch14.4 2x2 valid 2-domino tiling complete === true', chapters[13].analyzeDominoTiling(2, 2, [{ r: 0, c: 0, orient: 'H' }, { r: 1, c: 0, orient: 'H' }]).complete === true);

// 15. Finding the Unknown (2n+1=99 verification & substitution)
check('Ch15 2(49)+1=99 matches & 48 fails', chapters[14].verifySolution(2, 1, 99, 49).matches === true && chapters[14].verifySolution(2, 1, 99, 48).matches === false);

console.log(`ALL ${passed} CLASS 7 MATHEMATICAL & CURRICULUM ASSERTIONS PASSED!`);
