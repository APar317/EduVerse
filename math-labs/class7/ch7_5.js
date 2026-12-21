/**
 * Class 7 — Part I, Chapter 5: Parallel and Intersecting Lines (NCERT Ganita Prakash)
 * 4 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  function angleDiffDeg(a, b) {
    let d = Math.abs((a - b) % 180);
    if (d > 180) d -= 180;
    return Math.round(d * 10) / 10;
  }

  const Ch7_5 = {
    num: 5,
    grade: 7,
    part: 1,
    title: 'Parallel and Intersecting Lines',
    subtitle: 'Investigate linear pairs, vertically opposite angles, perpendiculars, parallel lines, transversals & illusions',
    icon: '🛤️',
    modules: [
      {
        id: '7.5.1',
        num: '5.1',
        shortTitle: 'Intersecting Lines',
        title: '5.1 Intersecting Lines: Linear Pairs & Vertically Opposite Angles',
        explore: 'When two straight lines cross, they form four angles around the intersection point: adjacent linear pairs sum to 180°, and vertically opposite angles are always equal.',
        keyTerms: 'Intersecting Lines, Linear Pair (180°), Vertically Opposite Angles, Perpendicular (90°).',
        instruction: 'Drag handle P or use sliders to rotate Line 1 and Line 2, or snap them perpendicular (90°).',
        supportsUndo: true,
        initState() {
          return { a1: 15, a2: 125 };
        },
        angles(st) {
          const d = angleDiffDeg(st.a2, st.a1) || 0;
          const acute = Math.min(d, 180 - d);
          const obt = 180 - acute;
          return { a: acute, b: obt, c: acute, d: obt };
        },
        getReadout(st) {
          const ag = this.angles(st);
          return [
            { cls: 'blue', text: `∠a = ∠c = ${ag.a}°` },
            { cls: 'orange', text: `∠b = ∠d = ${ag.b}°` },
            { cls: 'green', text: `Linear Pair: ${ag.a}° + ${ag.b}° = 180°` }
          ];
        },
        getSteps(st) {
          const raw = Math.abs(st.a2 - st.a1) % 180;
          const a = raw === 0 ? 0 : Math.min(raw, 180 - raw);
          const b = 180 - a;
          return [
            { title: '1. Measure Intersecting Angle a', formula: `∠a = ${a}°`, sub: 'The acute/opening between Line 1 and Line 2 determines all 4 angles at the crossing.', result: `∠a = ${a}°` },
            { title: '2. Apply Linear Pair & Vertically Opposite Rules', formula: `∠b = 180° − ${a}° = ${b}°   |   ∠c = ∠a = ${a}°, ∠d = ∠b = ${b}°`, sub: 'Adjacent angles along one straight line add to 180°; opposite angles are equal.', result: `Sum = 360°` }
          ];
        },
        getObservation(st) {
          const ag = this.angles(st);
          if (Math.abs(ag.a - 90) < 0.6) return 'All four angles equal 90°! Lines intersecting at 90° are called Perpendicular Lines (l ⊥ m).';
          return `∠a and ∠c are vertically opposite (${ag.a}° = ${ag.c}°). Adjacent angles ∠a and ∠b form a Linear Pair (${ag.a}° + ${ag.b}° = 180°).`;
        },
        renderSVG(st, core, H) {
          const cx = 340, cy = 210, len = 205;
          const center = { x: cx, y: cy };
          const p1A = H.pointAt(center, st.a1, len);
          const p1B = H.pointAt(center, st.a1 + 180, len);
          const p2A = H.pointAt(center, st.a2, len);
          const p2B = H.pointAt(center, st.a2 + 180, len);
          const dragPt = H.pointAt(center, st.a2, 145);
          const ag = this.angles(st);

          const u1 = H.normDeg(st.a1);
          const dMod = H.normDeg(st.a2 - u1) % 180;
          const r0 = u1, r1 = u1 + dMod, r2 = u1 + 180, r3 = u1 + 180 + dMod, r4 = u1 + 360;
          const sectors = dMod <= 90 ? [
            { name: '∠a', start: r0, span: dMod, val: ag.a, color: 'var(--ml-blue)', arr: 'mlArr_blue', isAcute: true },
            { name: '∠b', start: r1, span: 180 - dMod, val: ag.b, color: 'var(--ml-orange)', arr: 'mlArr_orange', isAcute: false },
            { name: '∠c', start: r2, span: dMod, val: ag.c, color: 'var(--ml-blue)', arr: 'mlArr_blue', isAcute: true },
            { name: '∠d', start: r3, span: 180 - dMod, val: ag.d, color: 'var(--ml-orange)', arr: 'mlArr_orange', isAcute: false }
          ] : [
            { name: '∠b', start: r0, span: dMod, val: ag.b, color: 'var(--ml-orange)', arr: 'mlArr_orange', isAcute: false },
            { name: '∠c', start: r1, span: 180 - dMod, val: ag.c, color: 'var(--ml-blue)', arr: 'mlArr_blue', isAcute: true },
            { name: '∠d', start: r2, span: dMod, val: ag.d, color: 'var(--ml-orange)', arr: 'mlArr_orange', isAcute: false },
            { name: '∠a', start: r3, span: 180 - dMod, val: ag.a, color: 'var(--ml-blue)', arr: 'mlArr_blue', isAcute: true }
          ];

          let sectorsSvg = '';
          let leadersSvg = '';
          let labelsSvg = '';

          sectors.forEach(sec => {
            if (sec.span < 0.5) return;
            const midDeg = sec.start + sec.span / 2;
            const isRight = Math.abs(sec.span - 90) < 0.6;
            const arcR = isRight ? 36 : (sec.isAcute ? (sec.span < 32 ? 66 : 48) : 34);
            const pStart = H.pointAt(center, sec.start, arcR);
            const pEnd = H.pointAt(center, sec.start + sec.span, arcR);
            const largeArc = sec.span > 180 ? 1 : 0;

            sectorsSvg += `<path d="M ${cx} ${cy} L ${pStart.x} ${pStart.y} A ${arcR} ${arcR} 0 ${largeArc} 0 ${pEnd.x} ${pEnd.y} Z" fill="${sec.color}" fill-opacity="0.16" />`;
            if (isRight) {
              const rp1 = H.pointAt(center, sec.start, 22);
              const rp2 = H.pointAt(rp1, sec.start + 90, 22);
              const rp3 = H.pointAt(center, sec.start + 90, 22);
              sectorsSvg += `<polyline points="${rp1.x},${rp1.y} ${rp2.x},${rp2.y} ${rp3.x},${rp3.y}" fill="none" stroke="${sec.color}" stroke-width="2" />`;
            } else {
              sectorsSvg += `<path d="M ${pStart.x} ${pStart.y} A ${arcR} ${arcR} 0 ${largeArc} 0 ${pEnd.x} ${pEnd.y}" fill="none" stroke="${sec.color}" stroke-width="2.4" stroke-linecap="round" />`;
            }

            if (!core.showLabels) return;

            const tight = sec.span < 40;
            let lp;
            if (!tight) {
              const lr = sec.isAcute ? 90 : 76;
              lp = H.pointAt(center, midDeg, lr);
            } else {
              const c1 = H.pointAt(center, midDeg + 34, 114);
              const c2 = H.pointAt(center, midDeg - 34, 114);
              lp = H.dist(c1, dragPt) >= H.dist(c2, dragPt) ? c1 : c2;
              const target = H.pointAt(center, midDeg, arcR + 6);
              leadersSvg += `<line x1="${lp.x}" y1="${lp.y}" x2="${target.x}" y2="${target.y}" stroke="${sec.color}" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#${sec.arr})" />`;
            }
            const lx = H.clamp(lp.x, 54, 626);
            const ly = H.clamp(lp.y, 24, 396);
            const txt = `${sec.name} = ${sec.val}°`;
            const pw = Math.max(72, txt.length * 7.6 + 16);
            labelsSvg += `
              <g pointer-events="none">
                <rect x="${lx - pw / 2}" y="${ly - 12}" width="${pw}" height="24" rx="7" fill="var(--ml-surface)" fill-opacity="0.94" stroke="${sec.color}" stroke-width="1.4" />
                <text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${sec.color}">${txt}</text>
              </g>
            `;
          });

          if (ag.a < 0.5 && core.showLabels) {
            labelsSvg += `
              <g pointer-events="none">
                <rect x="${cx + 28}" y="${cy - 34}" width="166" height="24" rx="7" fill="var(--ml-surface)" fill-opacity="0.94" stroke="var(--ml-blue)" stroke-width="1.4" />
                <text x="${cx + 111}" y="${cy - 18}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">Lines Coincident (0° / 180°)</text>
              </g>
            `;
          }

          return `
            ${sectorsSvg}
            ${leadersSvg}
            <line x1="${p1B.x}" y1="${p1B.y}" x2="${p1A.x}" y2="${p1A.y}" stroke="var(--ml-blue)" stroke-width="3" marker-start="url(#mlArr_blue)" marker-end="url(#mlArr_blue)" />
            <line x1="${p2B.x}" y1="${p2B.y}" x2="${p2A.x}" y2="${p2A.y}" stroke="var(--ml-orange)" stroke-width="3" marker-start="url(#mlArr_orange)" marker-end="url(#mlArr_orange)" />
            <circle cx="${cx}" cy="${cy}" r="6" fill="var(--ml-purple)" />
            ${labelsSvg}
            ${H.svgPoint(dragPt, 'Drag Line 2', 'var(--ml-orange)', 'rot2', core.showLabels)}
          `;
        },
        onDrag(st, dragId, pos, core, H) {
          if (dragId === 'rot2') st.a2 = Math.round(H.angleDeg({ x: 340, y: 210 }, pos));
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Line 1 Angle: ${st.a1}°</div>
              <input type="range" min="0" max="179" value="${st.a1}" oninput="MathLabCore.act('a1',this.value)">
              <div class="ml-ctrl-label">Line 2 Angle: ${st.a2}°</div>
              <input type="range" min="0" max="359" value="${st.a2}" oninput="MathLabCore.act('a2',this.value)">
              <button class="ml-btn" onclick="MathLabCore.act('perp')">Make Perpendicular (90°)</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'a1') st.a1 = Number(val);
          if (name === 'a2') st.a2 = Number(val);
          if (name === 'perp') st.a2 = (st.a1 + 90) % 360;
        }
      },

      {
        id: '7.5.2',
        num: '5.2',
        shortTitle: 'Parallel vs Intersect',
        title: '5.2 Parallel Lines (Constrained vs Free Tilt)',
        explore: 'Parallel lines maintain a constant perpendicular distance everywhere and never meet even if extended infinitely. Slightly tilted lines look parallel locally but always intersect!',
        keyTerms: 'Parallel Lines (l ∥ m), Perpendicular Distance, Unbounded Extension.',
        instruction: 'Compare Locked Parallel mode (equal perpendicular distance) with Free Tilt mode to see where slightly tilted lines intersect.',
        initState() {
          return { parallel: true, tiltDeg: 0, distPx: 90 };
        },
        getIntersectionX(st) {
          if (st.parallel || Math.abs(st.tiltDeg) < 0.05) return null;
          const p1 = { x: 40, y: 165 }, p2 = { x: 640, y: 165 };
          const cy = 165 + st.distPx;
          const rad = (st.tiltDeg * Math.PI) / 180;
          const q1 = { x: 340 - 300 * Math.cos(rad), y: cy - 300 * Math.sin(rad) };
          const q2 = { x: 340 + 300 * Math.cos(rad), y: cy + 300 * Math.sin(rad) };
          return Math.round(340 - st.distPx / Math.tan(rad));
        },
        getReadout(st) {
          const ix = this.getIntersectionX(st);
          return [
            { cls: ix === null ? 'green' : 'rose', text: ix === null ? 'Parallel (l ∥ m): Never Intersect' : `Tilt ${st.tiltDeg}° → Intersects!` },
            { cls: 'blue', text: `Distance at centre: ${(st.distPx / 40).toFixed(2)} cm` }
          ];
        },
        getObservation(st) {
          if (st.parallel || st.tiltDeg === 0) return `Perpendicular witness segments everywhere along l and m measure ${(st.distPx / 40).toFixed(2)} cm — lines l and m never meet!`;
          const ix = this.getIntersectionX(st);
          return `A tiny ${st.tiltDeg}° tilt means perpendicular gap changes continuously; the extended lines cross near x = ${ix} px!`;
        },
        renderSVG(st, core, H) {
          const y1 = 155, cy2 = y1 + st.distPx;
          const rad = ((st.parallel ? 0 : st.tiltDeg) * Math.PI) / 180;
          const q1 = { x: 60, y: cy2 + (340 - 60) * Math.tan(rad) };
          const q2 = { x: 620, y: cy2 - (620 - 340) * Math.tan(rad) };
          const inter = H.lineIntersection({ x: 60, y: y1 }, { x: 620, y: y1 }, q1, q2);
          let out = `
            <line x1="60" y1="${y1}" x2="620" y2="${y1}" stroke="var(--ml-blue)" stroke-width="3" marker-start="url(#mlArr_blue)" marker-end="url(#mlArr_blue)" />
            <line x1="${q1.x}" y1="${q1.y}" x2="${q2.x}" y2="${q2.y}" stroke="var(--ml-orange)" stroke-width="3" marker-start="url(#mlArr_orange)" marker-end="url(#mlArr_orange)" />
          `;
          // Witness perpendicular distances at left & right
          [160, 520].forEach(px => {
            const py2 = cy2 - (px - 340) * Math.tan(rad);
            const h = Math.abs(py2 - y1);
            out += `<line x1="${px}" y1="${y1}" x2="${px}" y2="${py2}" stroke="var(--ml-purple)" stroke-width="1.6" stroke-dasharray="4,3" />
                    <rect x="${px}" y="${y1}" width="8" height="8" fill="none" stroke="var(--ml-purple)" stroke-width="1.2" />
                    <text x="${px + 10}" y="${(y1 + py2) / 2}" font-size="11.5" font-weight="800" fill="var(--ml-purple)">${(h / 40).toFixed(2)} cm</text>`;
          });
          if (inter && inter.x > 40 && inter.x < 640) {
            out += `<circle cx="${inter.x}" cy="${inter.y}" r="7" fill="var(--ml-rose)" />
                    <text x="${inter.x}" y="${inter.y - 14}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-rose)">Intersection!</text>`;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Constraint Mode</div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.parallel ? 'active' : ''}" onclick="MathLabCore.act('par',true)">Constrained Parallel</button>
                <button class="ml-btn ${!st.parallel ? 'active' : ''}" onclick="MathLabCore.act('par',false)">Free Tilt Mode</button>
              </div>
              <label style="font-size:0.75rem;color:var(--ml-sub);">Spacing: ${(st.distPx / 40).toFixed(1)} cm
                <input type="range" min="40" max="150" value="${st.distPx}" oninput="MathLabCore.act('dist',this.value)">
              </label>
              ${!st.parallel ? `
                <label style="font-size:0.75rem;color:var(--ml-sub);">Tilt Angle: ${st.tiltDeg}°
                  <input type="range" min="-25" max="25" value="${st.tiltDeg}" oninput="MathLabCore.act('tilt',this.value)">
                </label>
              ` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'par') { st.parallel = !!val; st.tiltDeg = st.parallel ? 0 : 8; }
          if (name === 'dist') st.distPx = Number(val);
          if (name === 'tilt') st.tiltDeg = Number(val);
        }
      },

      {
        id: '7.5.3',
        num: '5.3',
        shortTitle: 'Transversal Angles',
        title: '5.3 Transversal Explorer: Corresponding, Alternate & Interior Angles',
        explore: 'When a transversal t crosses parallel lines l ∥ m, corresponding angles are equal, alternate interior angles are equal, and same-side interior angles sum to 180°.',
        keyTerms: 'Transversal, Corresponding Angles, Alternate Interior Angles, Co-Interior Angles (180°).',
        instruction: 'Rotate transversal angle or switch between Parallel and Non-Parallel lines while inspecting angle pairs.',
        initState() {
          return { transDeg: 62, isParallel: true, pairType: 'corr' };
        },
        getReadout(st) {
          const a = st.transDeg;
          const b = 180 - a;
          const a2 = st.isParallel ? a : a + 12;
          if (st.pairType === 'corr') return [{ cls: st.isParallel ? 'green' : 'rose', text: `Corresponding: ∠2 = ${a}°, ∠6 = ${a2}°` }];
          if (st.pairType === 'alt') return [{ cls: st.isParallel ? 'green' : 'rose', text: `Alternate Interior: ∠3 = ${a}°, ∠6 = ${a2}°` }];
          return [{ cls: st.isParallel ? 'green' : 'rose', text: `Co-Interior: ∠4 (${b}°) + ∠6 (${a2}°) = ${b + a2}°` }];
        },
        getSteps(st) {
          const a = st.transDeg;
          const b = 180 - a;
          const a2 = st.isParallel ? a : Math.min(165, Math.max(15, a + 18));
          const b2 = 180 - a2;
          return [
            { title: '1. Compute Angles at Upper Intersection', formula: `∠1 = ∠3 = ${a}°   |   ∠2 = ∠4 = ${b}°`, sub: 'Angles along the upper parallel line follow linear pairs and vertical opposites.', result: `${a}° & ${b}°` },
            { title: '2. Check Parallel Transversal Law', formula: st.pairType === 'corr' ? `Corresponding: ∠2=${b}° vs ∠6=${b2}°` : st.pairType === 'alt' ? `Alternate Int: ∠3=${a}° vs ∠5=${a2}°` : `Co-Interior: ∠4 + ∠5 = ${b} + ${a2} = ${b + a2}°`, sub: st.isParallel ? 'Because l ∥ m, corresponding & alternate interior angles are EQUAL and co-interior angles sum to 180°!' : 'Lines NOT parallel → ratios break equality and 180° sum!', result: st.isParallel ? 'l ∥ m Holds ✓' : 'Skewed ✗' }
          ];
        },
        getObservation(st) {
          if (!st.isParallel) return 'Lines are NOT parallel! Notice corresponding and alternate interior angles are unequal, and same-side interior angles do not sum to 180°.';
          if (st.pairType === 'corr') return `Since l ∥ m, Corresponding Angles ∠2 and ∠6 are equal (${st.transDeg}° = ${st.transDeg}°)!`;
          if (st.pairType === 'alt') return `Since l ∥ m, Alternate Interior Angles ∠3 and ∠6 are equal (${st.transDeg}° = ${st.transDeg}°)!`;
          return `Since l ∥ m, Same-Side Interior Angles ∠4 (${180 - st.transDeg}°) + ∠6 (${st.transDeg}°) always sum to 180°!`;
        },
        renderSVG(st, core, H) {
          const y1 = 126, y2 = 286;
          const center = { x: 340, y: 206 };
          const pTop = H.pointAt(center, st.transDeg, 182);
          const pBot = H.pointAt(center, st.transDeg + 180, 182);
          const mTilt = st.isParallel ? 0 : -12;
          const mDeg = H.normDeg(mTilt);
          const l1A = { x: 70, y: y1 }, l1B = { x: 610, y: y1 };
          const mCenter = { x: 340, y: y2 };
          const l2A = H.pointAt(mCenter, mDeg + 180, 270);
          const l2B = H.pointAt(mCenter, mDeg, 270);

          const I1 = H.lineIntersection(l1A, l1B, pTop, pBot) || { x: 340, y: y1 };
          const I2 = H.lineIntersection(l2A, l2B, pTop, pBot) || { x: 340, y: y2 };

          const a1 = st.transDeg, b1 = 180 - a1;
          const a2 = st.isParallel ? a1 : a1 + 12;
          const b2 = 180 - a2;

          const activeColor = st.pairType === 'corr' ? 'var(--ml-green)' : (st.pairType === 'alt' ? 'var(--ml-purple)' : 'var(--ml-orange)');
          const activeArr = st.pairType === 'corr' ? 'mlArr_green' : (st.pairType === 'alt' ? 'mlArr_purple' : 'mlArr_orange');

          const specs = [
            { id: '2', origin: I1, start: 0, span: a1, val: a1, active: st.pairType === 'corr' },
            { id: '3', origin: I1, start: 180, span: a1, val: a1, active: st.pairType === 'alt' },
            { id: '4', origin: I1, start: 180 + a1, span: b1, val: b1, active: st.pairType === 'co' },
            { id: '5', origin: I2, start: st.transDeg, span: b2, val: b2, active: false },
            { id: '6', origin: I2, start: mTilt, span: a2, val: a2, active: true }
          ];

          let sectorsSvg = '';
          let leadersSvg = '';
          let labelsSvg = '';

          specs.forEach(sp => {
            const col = sp.active ? activeColor : 'var(--ml-sub)';
            const arr = sp.active ? activeArr : 'mlArr_sub';
            const arcR = sp.active ? 34 : 24;
            const pS = H.pointAt(sp.origin, sp.start, arcR);
            const pE = H.pointAt(sp.origin, sp.start + sp.span, arcR);
            const large = sp.span > 180 ? 1 : 0;

            sectorsSvg += `<path d="M ${sp.origin.x} ${sp.origin.y} L ${pS.x} ${pS.y} A ${arcR} ${arcR} 0 ${large} 0 ${pE.x} ${pE.y} Z" fill="${col}" fill-opacity="${sp.active ? '0.24' : '0.09'}" />`;
            sectorsSvg += `<path d="M ${pS.x} ${pS.y} A ${arcR} ${arcR} 0 ${large} 0 ${pE.x} ${pE.y}" fill="none" stroke="${col}" stroke-width="${sp.active ? '2.4' : '1.4'}" />`;

            if (!core.showLabels) return;

            const midDeg = sp.start + sp.span / 2;
            const tight = sp.span < 66;
            const labelR = tight ? 96 : 62;
            const lp = H.pointAt(sp.origin, midDeg, labelR);
            const lx = H.clamp(lp.x, 54, 626);
            const ly = H.clamp(lp.y, 24, 396);

            if (tight) {
              const target = H.pointAt(sp.origin, midDeg, arcR + 4);
              leadersSvg += `<line x1="${lx}" y1="${ly}" x2="${target.x}" y2="${target.y}" stroke="${col}" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#${arr})" />`;
            }

            const txt = `∠${sp.id} = ${sp.val}°`;
            const pw = Math.max(66, txt.length * 7.4 + 14);
            labelsSvg += `
              <g pointer-events="none">
                <rect x="${lx - pw / 2}" y="${ly - 11}" width="${pw}" height="22" rx="6" fill="var(--ml-surface)" fill-opacity="0.94" stroke="${col}" stroke-width="${sp.active ? '1.6' : '1'}" />
                <text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${col}">${txt}</text>
              </g>
            `;
          });

          return `
            ${sectorsSvg}
            ${leadersSvg}
            <line x1="${l1A.x}" y1="${l1A.y}" x2="${l1B.x}" y2="${l1B.y}" stroke="var(--ml-blue)" stroke-width="3" marker-start="url(#mlArr_blue)" marker-end="url(#mlArr_blue)" />
            <line x1="${l2A.x}" y1="${l2A.y}" x2="${l2B.x}" y2="${l2B.y}" stroke="var(--ml-blue)" stroke-width="3" marker-start="url(#mlArr_blue)" marker-end="url(#mlArr_blue)" />
            <line x1="${pBot.x}" y1="${pBot.y}" x2="${pTop.x}" y2="${pTop.y}" stroke="var(--ml-orange)" stroke-width="3" marker-start="url(#mlArr_orange)" marker-end="url(#mlArr_orange)" />
            <circle cx="${I1.x}" cy="${I1.y}" r="4.5" fill="var(--ml-purple)" />
            <circle cx="${I2.x}" cy="${I2.y}" r="4.5" fill="var(--ml-purple)" />
            <text x="${l1B.x - 16}" y="${y1 - 12}" font-size="13" font-weight="800" fill="var(--ml-blue)">l</text>
            <text x="${l2B.x - 16}" y="${l2B.y - 12}" font-size="13" font-weight="800" fill="var(--ml-blue)">m</text>
            <text x="${pTop.x + 12}" y="${pTop.y + 8}" font-size="13" font-weight="800" fill="var(--ml-orange)">t</text>
            ${labelsSvg}
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Highlight Angle Relation</div>
              <button class="ml-btn ${st.pairType === 'corr' ? 'active' : ''}" onclick="MathLabCore.act('pt','corr')">Corresponding (∠2, ∠6)</button>
              <button class="ml-btn ${st.pairType === 'alt' ? 'active' : ''}" onclick="MathLabCore.act('pt','alt')">Alternate Interior (∠3, ∠6)</button>
              <button class="ml-btn ${st.pairType === 'co' ? 'active' : ''}" onclick="MathLabCore.act('pt','co')">Same-Side Interior (∠4, ∠6)</button>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Transversal Tilt: ${st.transDeg}°</div>
              <input type="range" min="35" max="140" value="${st.transDeg}" oninput="MathLabCore.act('deg',this.value)">
              <label class="ml-toggle-line">
                <span>Lines l &amp; m Parallel (l ∥ m)</span>
                <input type="checkbox" ${st.isParallel ? 'checked' : ''} onchange="MathLabCore.act('par',this.checked)">
              </label>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pt') st.pairType = val;
          if (name === 'deg') st.transDeg = Number(val);
          if (name === 'par') st.isParallel = !!val;
        }
      },

      {
        id: '7.5.4',
        num: '5.4',
        shortTitle: 'Set-Square & Illusions',
        title: '5.4 Sliding Set-Square Construction & Parallel Illusions',
        explore: 'Follow NCERT’s Set-Square + Ruler construction of a line through A parallel to l, and test optical Parallel Illusions where diagonal lines fool the eye!',
        keyTerms: 'Set-Square & Ruler Slide, Corresponding 90° Angles, Optical Illusion.',
        instruction: 'Step through the Set-Square parallel construction or toggle diagonal hatches on the parallel rails illusion.',
        initState() {
          return { mode: 'construct', step: 1, showHatch: true };
        },
        getReadout(st) {
          return st.mode === 'construct'
            ? [{ cls: 'blue', text: `Construction Step ${st.step} of 3` }]
            : [{ cls: 'green', text: 'Horizontal Rails: 100% Strictly Parallel' }];
        },
        getObservation(st) {
          if (st.mode === 'illusion') return 'Toggle the diagonal cross-ticks off and back on — the horizontal blue lines never tilt; only the slanted ticks fool our visual perception!';
          const msgs = [
            'Step 1: Align one leg of the Set-Square flat along line l.',
            'Step 2: Hold the vertical Ruler firmly against the Set-Square edge and slide up to Point A.',
            'Step 3: Draw line m along the Set-Square through A. Equal corresponding 90° angles prove m ∥ l!'
          ];
          return msgs[st.step - 1];
        },
        renderSVG(st) {
          if (st.mode === 'illusion') {
            let out = '';
            [115, 175, 235, 295].forEach((y, row) => {
              out += `<line x1="90" y1="${y}" x2="590" y2="${y}" stroke="var(--ml-blue)" stroke-width="3" />`;
              if (st.showHatch) {
                const dir = row % 2 === 0 ? 1 : -1;
                for (let x = 110; x <= 570; x += 26) {
                  out += `<line x1="${x - 10}" y1="${y - 16 * dir}" x2="${x + 10}" y2="${y + 16 * dir}" stroke="var(--ml-orange)" stroke-width="2" />`;
                }
              }
            });
            return out;
          }
          const baseY = 290, ay = 135;
          const sqY = st.step === 1 ? baseY : ay;
          let out = `<line x1="100" y1="${baseY}" x2="580" y2="${baseY}" stroke="var(--ml-blue)" stroke-width="3" />
                     <text x="588" y="${baseY + 4}" font-size="13" font-weight="800" fill="var(--ml-blue)">l</text>
                     <circle cx="380" cy="${ay}" r="5" fill="var(--ml-orange)" />
                     <text x="390" y="${ay - 8}" font-size="13" font-weight="800" fill="var(--ml-orange)">A</text>`;
          if (st.step >= 2) {
            out += `<rect x="210" y="75" width="30" height="255" rx="4" fill="var(--ml-surface)" stroke="var(--ml-purple)" stroke-width="2" />`;
          }
          out += `<polygon points="240,${sqY} 430,${sqY} 240,${sqY - 90}" fill="var(--ml-cyan)" fill-opacity="0.22" stroke="var(--ml-cyan)" stroke-width="2" />`;
          if (st.step === 3) {
            out += `<line x1="100" y1="${ay}" x2="580" y2="${ay}" stroke="var(--ml-green)" stroke-width="3" />
                    <text x="588" y="${ay + 4}" font-size="13" font-weight="800" fill="var(--ml-green)">m ∥ l</text>`;
          }
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Activity Mode</div>
              <button class="ml-btn ${st.mode === 'construct' ? 'active' : ''}" onclick="MathLabCore.act('mode','construct')">Set-Square Construction</button>
              <button class="ml-btn ${st.mode === 'illusion' ? 'active' : ''}" onclick="MathLabCore.act('mode','illusion')">Parallel Optical Illusion</button>
            </div>
            ${st.mode === 'construct' ? `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label">Construction Step</div>
                <div class="ml-btn-row">
                  ${[1, 2, 3].map(s => `<button class="ml-btn ${st.step === s ? 'active' : ''}" onclick="MathLabCore.act('step',${s})">Step ${s}</button>`).join('')}
                </div>
              </div>
            ` : `
              <div class="ml-ctrl-group">
                <label class="ml-toggle-line">
                  <span>Show Illusion Slanted Ticks</span>
                  <input type="checkbox" ${st.showHatch ? 'checked' : ''} onchange="MathLabCore.act('hatch',this.checked)">
                </label>
              </div>
            `}
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          if (name === 'step') st.step = Number(val);
          if (name === 'hatch') st.showHatch = !!val;
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-5', Ch7_5);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_5;
})(typeof window !== 'undefined' ? window : globalThis);
