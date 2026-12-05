/**
 * LINES & ANGLES LAB — modules_part2.js
 * Modules 7 to 12: Rotating Arms + Slit, Special Types (0-360), Measuring (Virtual Protractor),
 * Drawing Angles, Exploring Figures + Dot Grid, Real-World Applications (inc. Ashoka Chakra)
 */

const LAModulesPart2 = {
  // =========================================================================
  // MODULE 7: MAKING ROTATING ARMS (NCERT Paper Strips + Angle Slit Tester)
  // =========================================================================
  rotating_arms: {
    id: 'rotating_arms',
    num: 7,
    shortTitle: 'Rotating Arms',
    title: 'Module 7: Making Rotating Arms',
    explanation: 'Just like two cardboard strips joined by a pin, rotating one arm opens an angle. Saved positions help compare openings directly.',
    definition: 'An angle is formed by rotating one arm away from another around a fixed pin (vertex). Fitting through an angle-shaped slit depends strictly on the angle, NOT arm length.',
    keyPoints: [
      'Rotation creates larger or smaller openings between the two arms.',
      'You can save snapshots of different openings to compare them side by side.',
      'Arms pass cleanly through an angle slit ONLY when the arm angle matches the slit opening!'
    ],
    steps: [
      'Rotate the orange strip (slider or drag) and click "📌 Save Position" to keep snapshots.',
      'Change "Strip Arm Length" (Short vs Long) and keep the angle equal to the Slit Angle.',
      'Click "🧪 Test Through Slit" — watch whether your rotating strips fit cleanly!'
    ],

    initState() {
      return {
        armDeg: 60,
        armLen: 145,
        slitDeg: 60,
        slitProgress: 0, // 0..1 animation
        slitResult: null, // 'fit' | 'no_fit' | null
        saved: []
      };
    },

    getReadout(st) {
      return [
        { cls: 'orange', text: `Arm Opening: ${Math.round(st.armDeg)}°` },
        { cls: 'blue', text: `Arm Length: ${LAGeo.toCm(st.armLen)} cm` },
        { cls: 'purple', text: `Slit Angle: ${Math.round(st.slitDeg)}°` }
      ];
    },

    getObservation(st) {
      if (st.slitResult === 'fit') {
        return `Success! Your ${Math.round(st.armDeg)}° rotating arms matched the ${Math.round(st.slitDeg)}° slit and passed straight through — even at length ${LAGeo.toCm(st.armLen)} cm!`;
      }
      if (st.slitResult === 'no_fit') {
        const diff = Math.round(st.armDeg - st.slitDeg);
        return `Blocked! Your arm opening (${Math.round(st.armDeg)}°) is ${Math.abs(diff)}° ${diff > 0 ? 'wider' : 'narrower'} than the ${Math.round(st.slitDeg)}° slit. Adjust rotation to ${Math.round(st.slitDeg)}°!`;
      }
      return 'Rotate the pin-joined strips, save positions to compare openings, or test whether both strips pass through the cardboard angle slit on the right.';
    },

    renderSVG(st, app) {
      // Slit geometry on right side of board (fixed wooden slit opening = st.slitDeg)
      const slitV = { x: 485, y: 270 };
      const slitR = 175;
      const slitA = LAGeo.pointAt(slitV, 0, slitR);
      const slitB = LAGeo.pointAt(slitV, st.slitDeg, slitR);

      // Rotating arms start on left (x=175, y=270) and slide right toward slitV when slitProgress > 0
      const pinBase = { x: 175, y: 270 };
      const curV = {
        x: pinBase.x + (slitV.x - pinBase.x) * st.slitProgress,
        y: pinBase.y
      };

      const pA = LAGeo.pointAt(curV, 0, st.armLen);
      const pB = LAGeo.pointAt(curV, st.armDeg, st.armLen);

      // Saved snapshot faint ghost arcs/lines at pinBase
      const ghosts = st.saved.map((g, i) => {
        const gb = LAGeo.pointAt(pinBase, g.deg, 130);
        return `
          <line x1="${pinBase.x}" y1="${pinBase.y}" x2="${gb.x}" y2="${gb.y}" stroke="var(--la-purple)" stroke-width="1.8" stroke-dasharray="4,4" opacity="0.55" />
          <text x="${gb.x + 8}" y="${gb.y}" font-size="10.5" font-weight="700" fill="var(--la-purple)">Pos ${i + 1}: ${g.deg}°</text>
        `;
      }).join('');

      const badgeColor = st.slitResult === 'fit' ? 'var(--la-green)' : (st.slitResult === 'no_fit' ? 'var(--la-rose)' : 'var(--la-muted)');

      return `
        <!-- Saved Snapshots -->
        ${ghosts}

        <!-- Virtual Cardboard Angle Slit (Right Side) -->
        <path d="M ${slitV.x - 18} ${slitV.y + 32} L ${slitV.x + 190} ${slitV.y + 32} L ${slitV.x + 190} ${slitV.y - 190} L ${slitV.x - 18} ${slitV.y - 190} Z"
          fill="var(--la-cardboard-bg)" stroke="var(--la-cardboard-stroke)" stroke-width="1.5" rx="8" />
        ${LAGeo.svgAngleArc(slitV, 0, st.slitDeg, 168, 'var(--la-purple)', 0.14, false)}
        <line x1="${slitV.x}" y1="${slitV.y}" x2="${slitA.x}" y2="${slitA.y}" stroke="var(--la-purple)" stroke-width="3" stroke-dasharray="6,4" />
        <line x1="${slitV.x}" y1="${slitV.y}" x2="${slitB.x}" y2="${slitB.y}" stroke="var(--la-purple)" stroke-width="3" stroke-dasharray="6,4" />
        <text x="${slitV.x + 90}" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="var(--la-purple)">Angle Slit Cutout = ${Math.round(st.slitDeg)}°</text>

        <!-- Moving Strip Arms -->
        ${LAGeo.svgAngleArc(curV, 0, st.armDeg, 46, 'var(--la-blue)', 0.18, true)}
        <line x1="${curV.x}" y1="${curV.y}" x2="${pA.x}" y2="${pA.y}" stroke="var(--la-blue)" stroke-width="9" stroke-linecap="round" opacity="0.88" />
        <line x1="${curV.x}" y1="${curV.y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--la-orange)" stroke-width="9" stroke-linecap="round" opacity="0.88" />

        <!-- Pin Rivet at Vertex O -->
        <circle cx="${curV.x}" cy="${curV.y}" r="8" fill="var(--la-node-fill)" stroke="var(--la-ink)" stroke-width="2.8" />
        <circle cx="${curV.x}" cy="${curV.y}" r="3" fill="var(--la-purple)" />
        ${LAGeo.svgPoint(pB, '', 'var(--la-orange)', 'rot_arm_b', false)}

        ${app.showLabels ? `
          <text x="${curV.x - 18}" y="${curV.y + 24}" font-size="12" font-weight="800" fill="var(--la-ink)">Pin O</text>
          <text x="${curV.x + 58}" y="${curV.y - 12}" font-size="13" font-weight="800" fill="var(--la-blue)">${Math.round(st.armDeg)}°</text>
        ` : ''}

        ${st.slitResult ? `
          <rect x="200" y="28" width="260" height="30" rx="8" fill="var(--la-card)" stroke="${badgeColor}" stroke-width="2" />
          <text x="330" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="${badgeColor}">
            ${st.slitResult === 'fit' ? '✓ Slit Match! Arms Pass Through Cleanly' : '✗ Mismatch! Opening Differs from Slit'}
          </text>
        ` : ''}
      `;
    },

    renderControls(st) {
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Arm Opening Rotation</span><span class="la-ctrl-val">${Math.round(st.armDeg)}°</span></div>
          <input type="range" class="la-slider" min="10" max="150" value="${Math.round(st.armDeg)}"
            oninput="LinesAnglesLab.modAction('armDeg', this.value)">
          <div class="la-ctrl-label"><span>Strip Length (Short ↔ Long)</span><span class="la-ctrl-val">${LAGeo.toCm(st.armLen)} cm</span></div>
          <input type="range" class="la-slider" min="75" max="170" value="${st.armLen}"
            oninput="LinesAnglesLab.modAction('armLen', this.value)">
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Slit Opening Target</span><span class="la-ctrl-val">${Math.round(st.slitDeg)}°</span></div>
          <input type="range" class="la-slider" min="20" max="135" step="5" value="${Math.round(st.slitDeg)}"
            oninput="LinesAnglesLab.modAction('slitDeg', this.value)">
          <div class="la-btn-row" style="margin-top:4px;">
            <button class="la-btn primary" onclick="LinesAnglesLab.modAction('testSlit')">🧪 Test Through Slit</button>
            <button class="la-btn" onclick="LinesAnglesLab.modAction('savePos')">📌 Save Position</button>
          </div>
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Saved Positions (${st.saved.length})</span></div>
          <div class="la-mini-list">
            ${st.saved.length ? st.saved.map((g, i) => `
              <div class="la-mini-item" onclick="LinesAnglesLab.modAction('armDeg', ${g.deg})">
                <span>Pos ${i + 1}: ${g.deg}°</span>
                <span>${LAGeo.toCm(g.len)} cm</span>
              </div>
            `).join('') : '<div style="font-size:0.74rem; color:var(--la-muted);">No saved positions yet.</div>'}
          </div>
        </div>
      `;
    },

    onDrag(st, dragId, pos) {
      if (dragId !== 'rot_arm_b') return;
      const curV = { x: 175 + (485 - 175) * st.slitProgress, y: 270 };
      const raw = LAGeo.angleDeg(curV, pos);
      st.armDeg = LAGeo.clamp(raw > 180 ? 10 : raw, 10, 150);
      st.armLen = LAGeo.clamp(LAGeo.dist(curV, pos), 75, 170);
      st.slitResult = null;
      st.slitProgress = 0;
    },

    action(st, name, val, app) {
      if (name === 'armDeg') { st.armDeg = Number(val); st.slitResult = null; st.slitProgress = 0; }
      if (name === 'armLen') { st.armLen = Number(val); st.slitResult = null; }
      if (name === 'slitDeg') { st.slitDeg = Number(val); st.slitResult = null; st.slitProgress = 0; }
      if (name === 'savePos') {
        if (st.saved.length >= 4) st.saved.shift();
        st.saved.push({ deg: Math.round(st.armDeg), len: Math.round(st.armLen) });
      }
      if (name === 'testSlit') {
        const fits = Math.abs(st.armDeg - st.slitDeg) <= 2;
        const maxMove = fits ? 1 : 0.72;
        st.slitResult = null;
        app.runCustomAnim(750, p => {
          st.slitProgress = p * maxMove;
          if (p >= 1) st.slitResult = fits ? 'fit' : 'no_fit';
        });
      }
    }
  },

  // =========================================================================
  // MODULE 8: SPECIAL TYPES OF ANGLES (0° to 360°)
  // =========================================================================
  special_angles: {
    id: 'special_angles',
    num: 8,
    shortTitle: 'Special Angles',
    title: 'Module 8: Special Types of Angles',
    explanation: 'Angles are classified by how wide they open from 0° all the way to a full 360° circle turn.',
    definition: 'Acute (<90°), Right (90°), Obtuse (90°–180°), Straight (180°), Reflex (180°–360°), and Full Angle (360°).',
    keyPoints: [
      'Even 89° is Acute, 90° is Right, and 91° immediately becomes Obtuse!',
      '180° is a Straight Angle; 181° is already a Reflex Angle.',
      'Any opening has both a smaller interior angle and a larger reflex exterior angle (sum = 360°).'
    ],
    steps: [
      'Rotate arm OB anywhere from 0° to 360° (drag arm tip or use slider/input).',
      'Click boundary presets (89°, 90°, 91°, 179°, 180°, 181°, 359°, 360°) to test exact transitions.',
      'Toggle "Show Smaller vs Reflex" to compare both regions.'
    ],

    initState() {
      return {
        deg: 90,
        showComplement: true
      };
    },

    getReadout(st) {
      const cls = LAGeo.classifyAngle(st.deg);
      const other = Math.round(360 - st.deg);
      return [
        { cls: 'purple', text: `${cls.name}: ${Math.round(st.deg)}°` },
        { cls: 'blue', text: cls.rule },
        ...(st.showComplement && st.deg > 0 && st.deg < 360 ? [{ cls: 'orange', text: `Other side: ${other}°` }] : [])
      ];
    },

    getObservation(st) {
      const cls = LAGeo.classifyAngle(st.deg);
      return `${Math.round(st.deg)}° is classified as ${cls.name} (${cls.rule}). Notice the complementary turn on the other side is ${Math.round(360 - st.deg)}°, and both always add up to 360°!`;
    },

    renderSVG(st, app) {
      const origin = { x: 330, y: 225 };
      const r = 165;
      const pA = LAGeo.pointAt(origin, 0, r);
      const pB = LAGeo.pointAt(origin, st.deg, r);
      const cls = LAGeo.classifyAngle(st.deg);

      // Complement reflex/smaller arc on the opposite side
      const oppSvg = (st.showComplement && st.deg > 0 && st.deg < 360)
        ? LAGeo.svgAngleArc(origin, st.deg, 360 - st.deg, 40, 'var(--la-orange)', 0.12, false)
        : '';

      const midMain = LAGeo.pointAt(origin, st.deg / 2, 92);
      const midOpp = LAGeo.pointAt(origin, st.deg + (360 - st.deg) / 2, 60);

      return `
        <circle cx="${origin.x}" cy="${origin.y}" r="88" fill="none" stroke="var(--la-border)" stroke-width="1" stroke-dasharray="4,4" />
        ${oppSvg}
        ${LAGeo.svgAngleArc(origin, 0, st.deg, 78, cls.color, 0.2, true)}

        <line x1="${origin.x}" y1="${origin.y}" x2="${pA.x}" y2="${pA.y}" stroke="var(--la-blue)" stroke-width="3.8" marker-end="url(#laArr_blue)" />
        <line x1="${origin.x}" y1="${origin.y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--la-orange)" stroke-width="3.8" marker-end="url(#laArr_orange)" />

        ${app.showLabels ? `
          <text x="${midMain.x}" y="${midMain.y + 4}" text-anchor="middle" font-size="14" font-weight="800" fill="${cls.color}"
            style="paint-order:stroke;stroke:var(--la-halo);stroke-width:4px;">${Math.round(st.deg)}°</text>
          ${st.showComplement && st.deg > 10 && st.deg < 350 ? `
            <text x="${midOpp.x}" y="${midOpp.y + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--la-orange)"
              style="paint-order:stroke;stroke:var(--la-halo);stroke-width:4px;">${Math.round(360 - st.deg)}°</text>
          ` : ''}
          <rect x="20" y="20" width="210" height="30" rx="8" fill="var(--la-card)" stroke="${cls.color}" stroke-width="1.6" />
          <text x="125" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="${cls.color}">${cls.name}</text>
        ` : ''}

        ${LAGeo.svgPoint(origin, 'O', 'var(--la-purple)', '', app.showLabels, { dx: -18, dy: 20 })}
        ${LAGeo.svgPoint(pA, 'A', 'var(--la-blue)', '', app.showLabels, { dx: 10, dy: 4 })}
        ${LAGeo.svgPoint(pB, 'B', 'var(--la-orange)', 'sp_b', app.showLabels, { dx: 10, dy: -10 })}
      `;
    },

    renderControls(st) {
      const types = [
        { label: 'Acute 45°', d: 45, k: 'acute' },
        { label: 'Right 90°', d: 90, k: 'right' },
        { label: 'Obtuse 130°', d: 130, k: 'obtuse' },
        { label: 'Straight 180°', d: 180, k: 'straight' },
        { label: 'Reflex 240°', d: 240, k: 'reflex' },
        { label: 'Full 360°', d: 360, k: 'full' }
      ];
      const curKey = LAGeo.classifyAngle(st.deg).key;
      const boundaries = [89, 90, 91, 179, 180, 181, 359, 360];

      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Full Sweep Rotation (0°–360°)</span><span class="la-ctrl-val">${Math.round(st.deg)}°</span></div>
          <input type="range" class="la-slider" min="0" max="360" value="${Math.round(st.deg)}"
            oninput="LinesAnglesLab.modAction('deg', this.value)">
          <input type="number" class="la-num-input" min="0" max="360" value="${Math.round(st.deg)}"
            onchange="LinesAnglesLab.modAction('deg', this.value)">
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>6 Angle Types (Click Examples)</span></div>
          <div class="la-gallery-strip">
            ${types.map(t => `<button class="la-gallery-btn ${curKey === t.k ? 'active' : ''}" onclick="LinesAnglesLab.modAction('deg', ${t.d})">${t.label}</button>`).join('')}
          </div>
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Test Near Boundary Values</span></div>
          <div class="la-btn-row">
            ${boundaries.map(b => `<button class="la-btn ${Math.round(st.deg) === b ? 'primary' : ''}" style="flex:0 0 auto; padding:5px 7px;" onclick="LinesAnglesLab.modAction('deg', ${b})">${b}°</button>`).join('')}
          </div>
          <label class="la-toggle-line" style="margin-top:4px;">
            <span>Show Opposite Reflex/Inner Arc</span>
            <input type="checkbox" ${st.showComplement ? 'checked' : ''} onchange="LinesAnglesLab.modAction('toggleComp', this.checked)">
          </label>
        </div>
      `;
    },

    onDrag(st, dragId, pos) {
      if (dragId !== 'sp_b') return;
      const d = LAGeo.angleDeg({ x: 330, y: 225 }, pos);
      st.deg = d < 3 ? 360 : Math.round(d);
    },

    action(st, name, val) {
      if (name === 'deg') st.deg = LAGeo.clamp(Math.round(Number(val) || 0), 0, 360);
      if (name === 'toggleComp') st.showComplement = !!val;
    }
  },

  // =========================================================================
  // MODULE 9: ESTIMATING AND MEASURING ANGLES (Virtual Protractor + Mistakes)
  // =========================================================================
  measure: {
    id: 'measure',
    num: 9,
    shortTitle: 'Measure Angles',
    title: 'Module 9: Estimating & Measuring Angles',
    explanation: 'Angles are measured in degrees (°) using a semi-circular Protractor (0° to 180° on both inner and outer scales).',
    definition: '1 full turn = 360°. Half circle = 180°. Always place the Protractor Center directly on Vertex O and align the 0°–180° baseline along one Arm!',
    keyPoints: [
      'Start counting from the 0° mark sitting along your aligned base arm!',
      'Inner scale counts 0°→180° from the RIGHT; Outer scale counts 0°→180° from the LEFT.',
      'Misaligning the center or baseline causes wrong degree readings.'
    ],
    steps: [
      'First estimate the hidden angle using the Estimate slider and click "Check Estimate".',
      'Toggle Virtual Protractor ON, drag its center onto Vertex O, and rotate it onto Arm OA.',
      'Test "Common Mistakes" to see why center/baseline alignment matters, or reveal exact degrees.'
    ],

    initState() {
      return {
        targetDeg: 65,
        baseTilt: 15,
        estimate: 60,
        estimateChecked: false,
        revealed: false,
        showProtractor: true,
        scaleHighlight: 'inner',
        protX: 430,
        protY: 280,
        protRot: 0,
        mistakeDemo: 'none' // 'none' | 'off_vertex' | 'tilted_base' | 'aligned'
      };
    },

    getReadout(st) {
      const diff = Math.abs(st.estimate - st.targetDeg);
      return [
        { cls: 'purple', text: st.revealed ? `Actual Angle: ${st.targetDeg}°` : 'Actual Angle: ?° (Hidden)' },
        { cls: 'blue', text: `Your Estimate: ${st.estimate}°` },
        ...(st.estimateChecked ? [{ cls: 'orange', text: diff <= 5 ? `Great estimate! (±${diff}°)` : `Off by ${diff}°` }] : [])
      ];
    },

    getObservation(st) {
      if (st.mistakeDemo === 'off_vertex') {
        return 'Common Mistake: Center crosshair is NOT on Vertex O! The reading at arm OB is shifted and inaccurate.';
      }
      if (st.mistakeDemo === 'tilted_base') {
        return 'Common Mistake: Protractor baseline is NOT lined up with base arm OA! You are not starting from 0°.';
      }
      if (st.mistakeDemo === 'aligned') {
        return `Correct Alignment: Center sits on Vertex O and 0° baseline sits along Arm OA. Read the ${st.scaleHighlight} scale straight at ${st.targetDeg}°!`;
      }
      if (st.revealed) {
        return `Verified measurement: ∠AOB = ${st.targetDeg}°. Compare your estimate (${st.estimate}°) with ${st.targetDeg}°.`;
      }
      return 'Drag the Virtual Protractor onto Vertex O and turn its ↻ handle to line up the blue baseline with Arm OA, then read along Arm OB.';
    },

    renderSVG(st, app) {
      const v = { x: 245, y: 295 };
      const pA = LAGeo.pointAt(v, st.baseTilt, 210);
      const pB = LAGeo.pointAt(v, st.baseTilt + st.targetDeg, 210);

      const protSvg = st.showProtractor
        ? LAGeo.svgProtractor(st.protX, st.protY, st.protRot, 165, { highlightScale: st.scaleHighlight })
        : '';

      return `
        ${LAGeo.svgAngleArc(v, st.baseTilt, st.targetDeg, 52, 'var(--la-purple)', 0.16, true)}
        <line x1="${v.x}" y1="${v.y}" x2="${pA.x}" y2="${pA.y}" stroke="var(--la-blue)" stroke-width="3.6" marker-end="url(#laArr_blue)" />
        <line x1="${v.x}" y1="${v.y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--la-orange)" stroke-width="3.6" marker-end="url(#laArr_orange)" />

        ${app.showLabels ? `
          <text x="${LAGeo.pointAt(v, st.baseTilt + st.targetDeg / 2, 74).x}" y="${LAGeo.pointAt(v, st.baseTilt + st.targetDeg / 2, 74).y}"
            text-anchor="middle" font-size="14" font-weight="800" fill="var(--la-purple)"
            style="paint-order:stroke;stroke:var(--la-halo);stroke-width:4px;">${st.revealed ? `${st.targetDeg}°` : '?°'}</text>
        ` : ''}

        ${LAGeo.svgPoint(v, 'O', 'var(--la-purple)', '', app.showLabels, { dx: -20, dy: 20 })}
        ${LAGeo.svgPoint(pA, 'A', 'var(--la-blue)', '', app.showLabels, { dx: 10, dy: 4 })}
        ${LAGeo.svgPoint(pB, 'B', 'var(--la-orange)', '', app.showLabels, { dx: 8, dy: -12 })}

        ${protSvg}
      `;
    },

    renderControls(st) {
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Your Estimate (°)</span><span class="la-ctrl-val">${st.estimate}°</span></div>
          <input type="range" class="la-slider" min="5" max="175" step="5" value="${st.estimate}"
            oninput="LinesAnglesLab.modAction('est', this.value)">
          <div class="la-btn-row">
            <button class="la-btn primary" onclick="LinesAnglesLab.modAction('checkEst')">Check Estimate</button>
            <button class="la-btn purple" onclick="LinesAnglesLab.modAction('reveal')">${st.revealed ? 'Hide Actual' : 'Reveal °'}</button>
          </div>
        </div>

        <div class="la-ctrl-group">
          <label class="la-toggle-line">
            <span>Show Virtual Protractor</span>
            <input type="checkbox" ${st.showProtractor ? 'checked' : ''} onchange="LinesAnglesLab.modAction('toggleProt', this.checked)">
          </label>
          <div class="la-ctrl-label"><span>Protractor Rotation</span><span class="la-ctrl-val">${Math.round(st.protRot)}°</span></div>
          <input type="range" class="la-slider" min="-45" max="90" value="${Math.round(st.protRot)}"
            oninput="LinesAnglesLab.modAction('protRot', this.value)">
          <div class="la-btn-row">
            <button class="la-btn ${st.scaleHighlight === 'inner' ? 'active' : ''}" onclick="LinesAnglesLab.modAction('scale', 'inner')">Inner Scale</button>
            <button class="la-btn ${st.scaleHighlight === 'outer' ? 'active' : ''}" onclick="LinesAnglesLab.modAction('scale', 'outer')">Outer Scale</button>
          </div>
          <button class="la-btn" onclick="LinesAnglesLab.modAction('snapAlign')">🎯 Auto-Align Perfectly</button>
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Alignment Mistakes Demo</span></div>
          <div class="la-btn-row">
            <button class="la-btn ${st.mistakeDemo === 'off_vertex' ? 'orange' : ''}" onclick="LinesAnglesLab.modAction('mistake', 'off_vertex')">❌ Center Off</button>
            <button class="la-btn ${st.mistakeDemo === 'tilted_base' ? 'orange' : ''}" onclick="LinesAnglesLab.modAction('mistake', 'tilted_base')">❌ Base Tilted</button>
          </div>
          <button class="la-btn" style="margin-top:4px;" onclick="LinesAnglesLab.modAction('newChallenge')">🎲 New Mystery Angle</button>
        </div>
      `;
    },

    onDrag(st, dragId, pos) {
      if (dragId === 'protractor_move') {
        st.protX = LAGeo.clamp(pos.x, 60, LAGeo.W - 60);
        st.protY = LAGeo.clamp(pos.y, 60, LAGeo.H - 40);
        st.mistakeDemo = 'none';
      } else if (dragId === 'protractor_rot') {
        st.protRot = Math.round(LAGeo.angleDeg({ x: st.protX, y: st.protY }, pos));
        if (st.protRot > 180) st.protRot -= 360;
        st.mistakeDemo = 'none';
      }
    },

    action(st, name, val) {
      if (name === 'est') { st.estimate = Number(val); st.estimateChecked = false; }
      if (name === 'checkEst') { st.estimateChecked = true; }
      if (name === 'reveal') { st.revealed = !st.revealed; }
      if (name === 'toggleProt') { st.showProtractor = !!val; }
      if (name === 'protRot') { st.protRot = Number(val); st.mistakeDemo = 'none'; }
      if (name === 'scale') { st.scaleHighlight = val; }
      if (name === 'snapAlign') {
        st.showProtractor = true;
        st.protX = 245;
        st.protY = 295;
        st.protRot = st.baseTilt;
        st.scaleHighlight = 'inner';
        st.mistakeDemo = 'aligned';
      }
      if (name === 'mistake') {
        st.showProtractor = true;
        st.mistakeDemo = val;
        if (val === 'off_vertex') {
          st.protX = 305;
          st.protY = 265;
          st.protRot = st.baseTilt;
        } else if (val === 'tilted_base') {
          st.protX = 245;
          st.protY = 295;
          st.protRot = st.baseTilt + 22;
        }
      }
      if (name === 'newChallenge') {
        const pool = [25, 35, 45, 55, 65, 75, 85, 95, 110, 125, 140, 155];
        const next = pool[Math.floor(Math.random() * pool.length)];
        st.targetDeg = next === st.targetDeg ? (next + 15 <= 165 ? next + 15 : 40) : next;
        st.baseTilt = [0, 10, 15, 20][Math.floor(Math.random() * 4)];
        st.revealed = false;
        st.estimateChecked = false;
        st.mistakeDemo = 'none';
      }
    }
  },

  // =========================================================================
  // MODULE 10: DRAWING ANGLES USING A PROTRACTOR (Guided + Free Modes)
  // =========================================================================
  draw_angle: {
    id: 'draw_angle',
    num: 10,
    shortTitle: 'Draw Angles',
    title: 'Module 10: Drawing Angles with a Protractor',
    explanation: 'Learn the exact geometry construction workflow: draw a base ray, center the protractor, mark the degree dot, and connect the second ray.',
    definition: 'Construction Steps: (1) Base Ray OA→, (2) Align Protractor center to O, (3) Mark point B at desired °, (4) Join O to B with ray OB→.',
    keyPoints: [
      'Always read from the 0° mark sitting along base ray OA→.',
      'Marking a pencil dot at the target degree ensures exact precision.',
      'Switch between Guided Step-by-Step Mode and Free Drawing Mode.'
    ],
    steps: [
      'Choose target degree (e.g., 70°) and follow Guided Steps 1 → 4.',
      'Click on the protractor rim in Step 3 to place your pencil mark B!',
      'Or switch to Free Drawing Mode to mark any vertex, align protractor, and build custom angles.'
    ],

    initState() {
      return {
        mode: 'guided', // 'guided' | 'free'
        targetDeg: 70,
        step: 1, // 1: Draw Base Ray, 2: Position Protractor, 3: Mark Dot, 4: Connect 2nd Ray & Done
        vertex: { x: 265, y: 300 },
        markedDeg: null,
        protX: 480,
        protY: 165,
        protRot: 0,
        freeStage: 0, // 0: click vertex, 1: click base direction, 2: click rim mark
        freeA: null,
        freeB: null
      };
    },

    getReadout(st) {
      if (st.mode === 'free') {
        const cur = (st.freeA && st.freeB) ? Math.round(LAGeo.ccwDiff(LAGeo.angleDeg(st.vertex, st.freeA), LAGeo.angleDeg(st.vertex, st.freeB))) : null;
        return [
          { cls: 'blue', text: 'Free Construction Mode' },
          { cls: 'purple', text: cur !== null ? `Drawn ∠ = ${cur}°` : `Step ${st.freeStage + 1} of 3` }
        ];
      }
      const err = st.markedDeg !== null ? Math.abs(st.markedDeg - st.targetDeg) : null;
      return [
        { cls: 'blue', text: `Target: ${st.targetDeg}°` },
        { cls: 'purple', text: st.markedDeg !== null ? `Your Angle: ${st.markedDeg}°` : `Guided Step ${st.step}/4` },
        ...(st.step === 4 && err !== null ? [{ cls: 'orange', text: err <= 2 ? 'Spot-on Accuracy!' : `Difference: ${err}°` }] : [])
      ];
    },

    getObservation(st) {
      if (st.mode === 'free') {
        if (st.freeStage === 0) return 'Free Mode Step 1: Click anywhere on canvas to place Vertex O.';
        if (st.freeStage === 1) return 'Free Mode Step 2: Click a second point A to draw base ray OA→ (protractor auto-centers at O).';
        if (st.freeStage === 2) return 'Free Mode Step 3: Click anywhere along the protractor degree arc to mark B and complete ∠AOB!';
        return 'Custom angle built! Drag protractor to verify or Reset Free Canvas to draw another.';
      }
      if (st.step === 1) return `Step 1: Click "1. Draw Base Ray OA→" (or click on canvas right of O) to lay down the base arm.`;
      if (st.step === 2) return `Step 2: Click "2. Align Protractor" (or drag protractor center onto Vertex O).`;
      if (st.step === 3) return `Step 3: Click on the protractor rim near ${st.targetDeg}° to mark pencil point B!`;
      return `Step 4 Complete! Ray OB→ joins Vertex O through your pencil dot at ${st.markedDeg}° (Target: ${st.targetDeg}°).`;
    },

    renderSVG(st, app) {
      if (st.mode === 'free') {
        let svg = '';
        if (st.freeStage >= 1) {
          if (st.freeA) {
            const baseDeg = LAGeo.angleDeg(st.vertex, st.freeA);
            const pA = LAGeo.pointAt(st.vertex, baseDeg, 220);
            if (st.freeB) {
              const bDeg = LAGeo.angleDeg(st.vertex, st.freeB);
              const sweep = LAGeo.ccwDiff(baseDeg, bDeg);
              const pB = LAGeo.pointAt(st.vertex, bDeg, 220);
              svg += LAGeo.svgAngleArc(st.vertex, baseDeg, sweep, 56, 'var(--la-purple)', 0.16, true);
              svg += `<line x1="${st.vertex.x}" y1="${st.vertex.y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--la-orange)" stroke-width="3.6" marker-end="url(#laArr_orange)" />`;
              svg += LAGeo.svgPoint(st.freeB, 'B', 'var(--la-orange)', '', app.showLabels, { dx: 10, dy: -10 });
              svg += `<text x="${LAGeo.pointAt(st.vertex, baseDeg + sweep / 2, 78).x}" y="${LAGeo.pointAt(st.vertex, baseDeg + sweep / 2, 78).y}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--la-purple)">${Math.round(sweep)}°</text>`;
            }
            svg += `<line x1="${st.vertex.x}" y1="${st.vertex.y}" x2="${pA.x}" y2="${pA.y}" stroke="var(--la-blue)" stroke-width="3.6" marker-end="url(#laArr_blue)" />`;
            svg += LAGeo.svgPoint(st.freeA, 'A', 'var(--la-blue)', '', app.showLabels, { dx: 10, dy: 4 });
            svg += LAGeo.svgProtractor(st.vertex.x, st.vertex.y, baseDeg, 165, { dragBodyId: '', showHandle: false, opacity: 0.78 });
          }
          svg += LAGeo.svgPoint(st.vertex, 'O', 'var(--la-purple)', '', app.showLabels, { dx: -18, dy: 20 });
        }
        return svg;
      }

      // Guided Mode
      const v = st.vertex;
      let svg = '';
      if (st.step >= 2) {
        const pA = LAGeo.pointAt(v, 0, 230);
        svg += `<line x1="${v.x}" y1="${v.y}" x2="${pA.x}" y2="${pA.y}" stroke="var(--la-blue)" stroke-width="3.8" marker-end="url(#laArr_blue)" />`;
        svg += LAGeo.svgPoint(v, 'O', 'var(--la-purple)', '', app.showLabels, { dx: -20, dy: 20 });
        svg += LAGeo.svgPoint(pA, 'A', 'var(--la-blue)', '', app.showLabels, { dx: 10, dy: 4 });
      } else {
        svg += LAGeo.svgPoint(v, 'O (Start here)', 'var(--la-purple)', '', true, { dx: -30, dy: 24 });
      }

      if (st.step >= 2) {
        const px = st.step === 2 ? st.protX : v.x;
        const py = st.step === 2 ? st.protY : v.y;
        svg += LAGeo.svgProtractor(px, py, 0, 175, {
          dragBodyId: st.step === 2 ? 'draw_prot' : '',
          showHandle: false,
          opacity: st.step === 4 ? 0.45 : 0.9
        });
      }

      if (st.markedDeg !== null) {
        const dot = LAGeo.pointAt(v, st.markedDeg, 175);
        if (st.step === 4) {
          const pB = LAGeo.pointAt(v, st.markedDeg, 225);
          svg += LAGeo.svgAngleArc(v, 0, st.markedDeg, 54, 'var(--la-purple)', 0.18, true);
          svg += `<line x1="${v.x}" y1="${v.y}" x2="${pB.x}" y2="${pB.y}" stroke="var(--la-orange)" stroke-width="3.8" marker-end="url(#laArr_orange)" />`;
          svg += LAGeo.svgPoint(pB, `B (${st.markedDeg}°)`, 'var(--la-orange)', '', app.showLabels, { dx: 10, dy: -10 });
          const m = LAGeo.pointAt(v, st.markedDeg / 2, 74);
          svg += `<text x="${m.x}" y="${m.y}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--la-purple)"
            style="paint-order:stroke;stroke:var(--la-halo);stroke-width:4px;">${st.markedDeg}°</text>`;
        } else {
          svg += `<circle cx="${dot.x}" cy="${dot.y}" r="6" fill="var(--la-orange)" stroke="var(--la-halo)" stroke-width="2" />`;
        }
      }
      return svg;
    },

    renderControls(st) {
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Construction Mode</span></div>
          <div class="la-btn-row">
            <button class="la-btn ${st.mode === 'guided' ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('mode','guided')">🧭 Guided Mode</button>
            <button class="la-btn ${st.mode === 'free' ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('mode','free')">✏️ Free Draw</button>
          </div>
        </div>

        ${st.mode === 'guided' ? `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Target Angle (°)</span><span class="la-ctrl-val">${st.targetDeg}°</span></div>
            <input type="number" class="la-num-input" min="10" max="170" step="5" value="${st.targetDeg}"
              onchange="LinesAnglesLab.modAction('target', this.value)">
          </div>

          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Guided Construction</span></div>
            <button class="la-btn ${st.step === 1 ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('gstep', 2)">1. Draw Base Ray OA→</button>
            <button class="la-btn ${st.step === 2 ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('alignProt')">2. Center Protractor at O</button>
            <button class="la-btn ${st.step === 3 ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('markTarget')">3. Mark Dot at ${st.targetDeg}°</button>
            <button class="la-btn ${st.step === 4 ? 'orange' : ''}" onclick="LinesAnglesLab.modAction('finishRay')">4. Draw Second Ray OB→</button>
          </div>
        ` : `
          <div class="la-ctrl-group">
            <button class="la-btn" onclick="LinesAnglesLab.modAction('resetFree')">↺ Start New Free Angle</button>
          </div>
        `}
      `;
    },

    onCanvasClick(st, pos) {
      if (st.mode === 'guided') {
        if (st.step === 3) {
          const d = LAGeo.angleDeg(st.vertex, pos);
          const clamped = LAGeo.clamp(Math.round(d > 180 ? (d > 270 ? 5 : 175) : d), 5, 175);
          st.markedDeg = clamped;
          st.step = 4;
        }
        return;
      }

      // Free mode
      if (st.freeStage === 0) {
        st.vertex = { x: LAGeo.clamp(pos.x, 80, LAGeo.W - 80), y: LAGeo.clamp(pos.y, 120, LAGeo.H - 60) };
        st.freeStage = 1;
      } else if (st.freeStage === 1) {
        st.freeA = pos;
        st.freeStage = 2;
      } else if (st.freeStage === 2) {
        st.freeB = pos;
        st.freeStage = 3;
      }
    },

    onDrag(st, dragId, pos) {
      if (dragId === 'draw_prot') {
        st.protX = LAGeo.clamp(pos.x, 60, LAGeo.W - 60);
        st.protY = LAGeo.clamp(pos.y, 60, LAGeo.H - 40);
        if (LAGeo.dist({ x: st.protX, y: st.protY }, st.vertex) < 18) {
          st.protX = st.vertex.x;
          st.protY = st.vertex.y;
          st.step = 3;
        }
      }
    },

    action(st, name, val) {
      if (name === 'mode') st.mode = val;
      if (name === 'target') {
        st.targetDeg = LAGeo.clamp(Math.round(Number(val) || 60), 10, 170);
        st.step = 1;
        st.markedDeg = null;
      }
      if (name === 'gstep') st.step = Math.max(st.step, val);
      if (name === 'alignProt') {
        st.protX = st.vertex.x;
        st.protY = st.vertex.y;
        st.step = 3;
      }
      if (name === 'markTarget') {
        if (st.step < 3) { st.protX = st.vertex.x; st.protY = st.vertex.y; }
        st.markedDeg = st.targetDeg;
        st.step = 3;
      }
      if (name === 'finishRay') {
        if (st.markedDeg === null) st.markedDeg = st.targetDeg;
        st.step = 4;
      }
      if (name === 'resetFree') {
        st.freeStage = 0;
        st.freeA = null;
        st.freeB = null;
      }
    }
  },

  // =========================================================================
  // MODULE 11: EXPLORING ANGLES IN FIGURES (Multi-Ray Star + Dot Grid Builder)
  // =========================================================================
  figures: {
    id: 'figures',
    num: 11,
    shortTitle: 'Angles in Figures',
    title: 'Module 11: Exploring Angles in Figures',
    explanation: 'Multiple rays sharing one vertex create several distinct angles at once. Each pair of rays forms an angle you can name, highlight, and classify.',
    definition: 'When rays OA→, OB→, OC→ share vertex O, they form individual angles (∠AOB, ∠BOC) AND combined angles (∠AOC = ∠AOB + ∠BOC).',
    keyPoints: [
      'Click any listed angle name (like ∠AOB or ∠AOC) to highlight that exact opening.',
      'Adjacent angles sharing a common middle ray add up smoothly!',
      'In Dot-Grid Mode, click 3 dots (Arm 1 → Vertex → Arm 2) to build Acute, Obtuse, or Reflex angles.'
    ],
    steps: [
      'Click any angle pair in the right panel list (or drag any ray tip) to inspect its size and classification.',
      'Add a 4th ray or switch to "Dot-Grid Builder" to construct angles by connecting dots.'
    ],

    initState() {
      return {
        subMode: 'rays', // 'rays' | 'dotgrid'
        vertex: { x: 330, y: 270 },
        rays: [
          { label: 'A', deg: 0, color: 'var(--la-blue)' },
          { label: 'B', deg: 45, color: 'var(--la-purple)' },
          { label: 'C', deg: 115, color: 'var(--la-orange)' },
          { label: 'D', deg: 180, color: 'var(--la-green)' }
        ],
        selectedPair: [0, 1],
        dotPts: [
          { col: 6, row: 3 }, // Arm 1
          { col: 3, row: 3 }, // Vertex
          { col: 4, row: 1 }  // Arm 2
        ],
        dotPicking: false,
        dotReflex: false
      };
    },

    getPairs(st) {
      const pairs = [];
      for (let i = 0; i < st.rays.length; i++) {
        for (let j = i + 1; j < st.rays.length; j++) {
          const r1 = st.rays[i], r2 = st.rays[j];
          const sweep = Math.round(LAGeo.minorDiff(r1.deg, r2.deg));
          pairs.push({
            i, j,
            name: `∠${r1.label}O${r2.label}`,
            deg: sweep,
            cls: LAGeo.classifyAngle(sweep)
          });
        }
      }
      return pairs;
    },

    getReadout(st) {
      if (st.subMode === 'dotgrid') {
        if (st.dotPts.length < 3) return [{ cls: 'blue', text: `Select ${3 - st.dotPts.length} more dot(s)` }];
        const toXY = d => ({ x: 90 + d.col * 60, y: 65 + d.row * 60 });
        const [p1, v, p2] = st.dotPts.map(toXY);
        const a1 = LAGeo.angleDeg(v, p1), a2 = LAGeo.angleDeg(v, p2);
        const minor = LAGeo.minorDiff(a1, a2);
        const val = Math.round(st.dotReflex && minor > 0 ? 360 - minor : minor);
        const cls = LAGeo.classifyAngle(val);
        return [
          { cls: 'purple', text: `Angle = ${val}°` },
          { cls: 'orange', text: cls.name }
        ];
      }
      const pairs = this.getPairs(st);
      const active = pairs.find(p => p.i === st.selectedPair[0] && p.j === st.selectedPair[1]) || pairs[0];
      return [
        { cls: 'blue', text: `Rays at O: ${st.rays.length} (${pairs.length} angles)` },
        active ? { cls: 'purple', text: `${active.name} = ${active.deg}° (${active.cls.name})` } : { cls: '', text: 'Select angle' }
      ];
    },

    getObservation(st) {
      if (st.subMode === 'dotgrid') {
        if (st.dotPts.length < 3) return 'Click 3 grid dots in order: Point on Arm 1 → Vertex → Point on Arm 2.';
        const toXY = d => ({ x: 90 + d.col * 60, y: 65 + d.row * 60 });
        const [p1, v, p2] = st.dotPts.map(toXY);
        const minor = Math.round(LAGeo.minorDiff(LAGeo.angleDeg(v, p1), LAGeo.angleDeg(v, p2)));
        const shown = st.dotReflex && minor > 0 ? 360 - minor : minor;
        return `Dot-Grid angle measures ${shown}° (${LAGeo.classifyAngle(shown).name}). Toggle Reflex View or pick 3 new dots to experiment!`;
      }
      const pairs = this.getPairs(st);
      const active = pairs.find(p => p.i === st.selectedPair[0] && p.j === st.selectedPair[1]) || pairs[0];
      return active
        ? `Highlighted ${active.name} = ${active.deg}° (${active.cls.name}). Drag any ray tip around Vertex O and watch every angle sharing O update dynamically.`
        : 'Select any angle name from the list to inspect it.';
    },

    renderSVG(st, app) {
      if (st.subMode === 'dotgrid') {
        const toXY = d => ({ x: 90 + d.col * 60, y: 65 + d.row * 60 });
        let dots = '';
        for (let r = 0; r < 6; r++) {
          for (let c = 0; c < 9; c++) {
            const pt = toXY({ col: c, row: r });
            dots += `<circle cx="${pt.x}" cy="${pt.y}" r="5.5" fill="var(--la-dot-idle)" stroke="var(--la-dot-stroke)" stroke-width="1"
              data-dot="${c},${r}" style="cursor:pointer;" />`;
          }
        }
        let shape = '';
        if (st.dotPts.length >= 2) {
          const p1 = toXY(st.dotPts[0]), v = toXY(st.dotPts[1]);
          shape += `<line x1="${v.x}" y1="${v.y}" x2="${p1.x}" y2="${p1.y}" stroke="var(--la-blue)" stroke-width="3.6" marker-end="url(#laArr_blue)" />`;
          if (st.dotPts.length === 3) {
            const p2 = toXY(st.dotPts[2]);
            const a1 = LAGeo.angleDeg(v, p1), a2 = LAGeo.angleDeg(v, p2);
            const ccw = LAGeo.ccwDiff(a1, a2);
            const minor = ccw > 180 ? 360 - ccw : ccw;
            const start = st.dotReflex ? (ccw > 180 ? a1 : a2) : (ccw <= 180 ? a1 : a2);
            const sweep = st.dotReflex && minor > 0 ? 360 - minor : minor;
            shape += LAGeo.svgAngleArc(v, start, sweep, 46, 'var(--la-purple)', 0.2, true);
            shape += `<line x1="${v.x}" y1="${v.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--la-orange)" stroke-width="3.6" marker-end="url(#laArr_orange)" />`;
            const mid = LAGeo.pointAt(v, start + sweep / 2, 68);
            shape += `<text x="${mid.x}" y="${mid.y}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--la-purple)">${Math.round(sweep)}°</text>`;
            shape += LAGeo.svgPoint(p2, 'C', 'var(--la-orange)', '', app.showLabels);
          }
          shape += LAGeo.svgPoint(p1, 'A', 'var(--la-blue)', '', app.showLabels);
          shape += LAGeo.svgPoint(v, 'B', 'var(--la-purple)', '', app.showLabels, { dx: -16, dy: 20 });
        } else if (st.dotPts.length === 1) {
          shape += LAGeo.svgPoint(toXY(st.dotPts[0]), 'A', 'var(--la-blue)', '', true);
        }
        return dots + shape;
      }

      // Multi-ray star
      const v = st.vertex;
      const rLen = 190;
      let arcSvg = '';
      const r1 = st.rays[st.selectedPair[0]];
      const r2 = st.rays[st.selectedPair[1]];
      if (r1 && r2) {
        const ccw = LAGeo.ccwDiff(r1.deg, r2.deg);
        const start = ccw <= 180 ? r1.deg : r2.deg;
        const sweep = ccw <= 180 ? ccw : 360 - ccw;
        arcSvg = LAGeo.svgAngleArc(v, start, sweep, 64, 'var(--la-purple)', 0.22, true);
      }

      const rayLines = st.rays.map((ray, idx) => {
        const tip = LAGeo.pointAt(v, ray.deg, rLen);
        const marker = idx === 0 ? 'blue' : idx === 1 ? 'purple' : idx === 2 ? 'orange' : 'emerald';
        return `
          <line x1="${v.x}" y1="${v.y}" x2="${tip.x}" y2="${tip.y}" stroke="${ray.color}" stroke-width="3.6" marker-end="url(#laArr_${marker})" />
          ${LAGeo.svgPoint(tip, ray.label, ray.color, `fig_r_${idx}`, app.showLabels, { dx: 10, dy: -8 })}
        `;
      }).join('');

      return `
        ${arcSvg}
        ${rayLines}
        ${LAGeo.svgPoint(v, 'O', 'var(--la-ink)', '', app.showLabels, { dx: -18, dy: 22 })}
      `;
    },

    renderControls(st) {
      if (st.subMode === 'dotgrid') {
        return `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Workspace Mode</span></div>
            <div class="la-btn-row">
              <button class="la-btn" onclick="LinesAnglesLab.modAction('subMode','rays')">✶ Multi-Ray</button>
              <button class="la-btn primary" onclick="LinesAnglesLab.modAction('subMode','dotgrid')">⣿ Dot Grid</button>
            </div>
          </div>
          <div class="la-ctrl-group">
            <label class="la-toggle-line">
              <span>Show Reflex Angle (>180°)</span>
              <input type="checkbox" ${st.dotReflex ? 'checked' : ''} onchange="LinesAnglesLab.modAction('toggleReflex', this.checked)">
            </label>
            <button class="la-btn primary" onclick="LinesAnglesLab.modAction('clearDots')">✏️ Draw New 3-Dot Angle</button>
            <div class="la-btn-row" style="margin-top:4px;">
              <button class="la-btn" onclick="LinesAnglesLab.modAction('presetDot','acute')">Acute</button>
              <button class="la-btn" onclick="LinesAnglesLab.modAction('presetDot','obtuse')">Obtuse</button>
              <button class="la-btn" onclick="LinesAnglesLab.modAction('presetDot','reflex')">Reflex</button>
            </div>
          </div>
        `;
      }

      const pairs = this.getPairs(st);
      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Workspace Mode</span></div>
          <div class="la-btn-row">
            <button class="la-btn primary" onclick="LinesAnglesLab.modAction('subMode','rays')">✶ Multi-Ray</button>
            <button class="la-btn" onclick="LinesAnglesLab.modAction('subMode','dotgrid')">⣿ Dot Grid</button>
          </div>
        </div>

        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Angles Formed (${pairs.length})</span></div>
          <div class="la-mini-list">
            ${pairs.map(p => {
              const act = p.i === st.selectedPair[0] && p.j === st.selectedPair[1];
              return `
                <div class="la-mini-item ${act ? 'active' : ''}" onclick="LinesAnglesLab.modAction('pickPair', [${p.i},${p.j}])">
                  <span>${p.name}</span>
                  <span>${p.deg}° (${p.cls.name.split(' ')[0]})</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    },

    onCanvasClick(st, pos, target) {
      if (st.subMode !== 'dotgrid') return;
      const dotAttr = target?.getAttribute?.('data-dot');
      if (!dotAttr) return;
      const [c, r] = dotAttr.split(',').map(Number);
      if (st.dotPts.length >= 3) st.dotPts = [];
      st.dotPts.push({ col: c, row: r });
    },

    onDrag(st, dragId, pos) {
      if (st.subMode !== 'rays') return;
      const m = /^fig_r_(\d+)$/.exec(dragId);
      if (!m) return;
      const idx = parseInt(m[1], 10);
      if (st.rays[idx]) {
        st.rays[idx].deg = Math.round(LAGeo.angleDeg(st.vertex, pos));
      }
    },

    action(st, name, val) {
      if (name === 'subMode') st.subMode = val;
      if (name === 'pickPair') st.selectedPair = val;
      if (name === 'toggleReflex') st.dotReflex = !!val;
      if (name === 'clearDots') st.dotPts = [];
      if (name === 'presetDot') {
        if (val === 'acute') { st.dotReflex = false; st.dotPts = [{ col: 6, row: 3 }, { col: 3, row: 3 }, { col: 5, row: 1 }]; }
        if (val === 'obtuse') { st.dotReflex = false; st.dotPts = [{ col: 6, row: 3 }, { col: 3, row: 3 }, { col: 1, row: 1 }]; }
        if (val === 'reflex') { st.dotReflex = true; st.dotPts = [{ col: 6, row: 3 }, { col: 3, row: 3 }, { col: 5, row: 1 }]; }
      }
    }
  },

  // =========================================================================
  // MODULE 12: REAL-WORLD APPLICATIONS (Clock, Door, Scissors, Book, Ashoka Chakra)
  // =========================================================================
  real_world: {
    id: 'real_world',
    num: 12,
    shortTitle: 'Real-World',
    title: 'Module 12: Real-World Applications',
    explanation: 'Geometry appears everywhere around us — from clock hands and open doors to scissors, books, and India’s 24-spoke Ashoka Chakra.',
    definition: 'Real objects rotate around a pivot (vertex) just like mathematical rays, forming Acute, Right, Obtuse, Straight, or Reflex angles.',
    keyPoints: [
      'Clock: 12 hours span 360°, so each hour mark equals 30°.',
      'Door / Book / Scissors: hinge or screw acts as the Vertex O.',
      'Ashoka Chakra has 24 equally spaced spokes: 360° ÷ 24 = 15° between adjacent spokes!'
    ],
    steps: [
      'Select any everyday scenario tab below (Clock, Door, Scissors, Book, or Ashoka Chakra).',
      'Adjust the sliders or presets in the right panel to observe live angles.'
    ],

    initState() {
      return {
        scene: 'clock', // 'clock' | 'door' | 'scissors' | 'book' | 'chakra'
        hour: 3,
        minute: 0,
        doorDeg: 75,
        scissorsDeg: 40,
        bookDeg: 110,
        chakraSpokeSpan: 2
      };
    },

    getReadout(st) {
      if (st.scene === 'clock') {
        const hDeg = ((st.hour % 12) + st.minute / 60) * 30;
        const mDeg = st.minute * 6;
        const diff = Math.round(LAGeo.minorDiff(hDeg, mDeg));
        return [
          { cls: 'blue', text: `Time: ${st.hour}:${String(st.minute).padStart(2, '0')}` },
          { cls: 'purple', text: `Hand Angle: ${diff}° (${LAGeo.classifyAngle(diff).name})` }
        ];
      }
      if (st.scene === 'door') {
        return [{ cls: 'orange', text: `Door Opening: ${st.doorDeg}° (${LAGeo.classifyAngle(st.doorDeg).name})` }];
      }
      if (st.scene === 'scissors') {
        return [
          { cls: 'orange', text: `Blade Opening: ${st.scissorsDeg}°` },
          { cls: 'blue', text: `Handle Opening: ${st.scissorsDeg}° (Equal!)` }
        ];
      }
      if (st.scene === 'book') {
        return [{ cls: 'purple', text: `Cover Opening: ${st.bookDeg}° (${LAGeo.classifyAngle(st.bookDeg).name})` }];
      }
      const total = st.chakraSpokeSpan * 15;
      return [
        { cls: 'blue', text: '24 Spokes = 15° per Adjacent Gap' },
        { cls: 'purple', text: `${st.chakraSpokeSpan} Gaps = ${total}° (${LAGeo.classifyAngle(total).name})` }
      ];
    },

    getObservation(st) {
      if (st.scene === 'clock') return 'At every clock hour, the hour hand turns 30° (360° ÷ 12) and the minute hand turns 6° per minute. Watch 3:00 form 90° and 6:00 form 180°!';
      if (st.scene === 'door') return `The door hinge is the vertex. Swinging the door ${st.doorDeg}° rotates it away from the doorframe edge.`;
      if (st.scene === 'scissors') return `Two blades cross at the screw pivot. Opening the blades by ${st.scissorsDeg}° automatically opens the handles by the exact same ${st.scissorsDeg}° (vertically opposite angles)!`;
      if (st.scene === 'book') return `The book spine is the vertex. Half-open upright at 90° is a Right Angle; lying flat on a desk at 180° is a Straight Angle.`;
      return `The Ashoka Chakra divides 360° into 24 equal sectors: 360° ÷ 24 = 15° between two adjacent spokes, so ${st.chakraSpokeSpan} gaps = ${st.chakraSpokeSpan * 15}°!`;
    },

    renderSVG(st) {
      const cx = 330, cy = 215;

      if (st.scene === 'clock') {
        // Clock math degrees: 12 o'clock is UP (90° in math coords), clockwise reduces math deg!
        const mClockDeg = st.minute * 6;
        const hClockDeg = ((st.hour % 12) + st.minute / 60) * 30;
        const mMath = LAGeo.normDeg(90 - mClockDeg);
        const hMath = LAGeo.normDeg(90 - hClockDeg);
        const ccw = LAGeo.ccwDiff(mMath, hMath);
        const start = ccw <= 180 ? mMath : hMath;
        const sweep = ccw <= 180 ? ccw : 360 - ccw;

        let nums = '';
        for (let i = 1; i <= 12; i++) {
          const p = LAGeo.pointAt({ x: cx, y: cy }, 90 - i * 30, 128);
          nums += `<text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--la-ink)">${i}</text>`;
        }
        const hTip = LAGeo.pointAt({ x: cx, y: cy }, hMath, 85);
        const mTip = LAGeo.pointAt({ x: cx, y: cy }, mMath, 114);
        return `
          <circle cx="${cx}" cy="${cy}" r="154" fill="var(--la-card)" stroke="var(--la-blue)" stroke-width="4" />
          ${LAGeo.svgAngleArc({ x: cx, y: cy }, start, sweep, 56, 'var(--la-purple)', 0.2, true)}
          ${nums}
          <line x1="${cx}" y1="${cy}" x2="${hTip.x}" y2="${hTip.y}" stroke="var(--la-orange)" stroke-width="6" stroke-linecap="round" />
          <line x1="${cx}" y1="${cy}" x2="${mTip.x}" y2="${mTip.y}" stroke="var(--la-blue)" stroke-width="4" stroke-linecap="round" />
          <circle cx="${cx}" cy="${cy}" r="6" fill="var(--la-ink)" />
          <text x="${cx}" y="398" text-anchor="middle" font-size="13" font-weight="800" fill="var(--la-purple)">Angle = ${Math.round(sweep)}°</text>
        `;
      }

      if (st.scene === 'door') {
        const hinge = { x: 220, y: 295 };
        const frameEnd = { x: 460, y: 295 };
        const leafEnd = LAGeo.pointAt(hinge, st.doorDeg, 210);
        return `
          <line x1="150" y1="295" x2="510" y2="295" stroke="var(--la-sub)" stroke-width="6" stroke-dasharray="10,6" />
          <line x1="${hinge.x}" y1="${hinge.y}" x2="${frameEnd.x}" y2="${frameEnd.y}" stroke="var(--la-blue)" stroke-width="5" />
          ${LAGeo.svgAngleArc(hinge, 0, st.doorDeg, 80, 'var(--la-purple)', 0.18, true)}
          <line x1="${hinge.x}" y1="${hinge.y}" x2="${leafEnd.x}" y2="${leafEnd.y}" stroke="var(--la-orange)" stroke-width="10" stroke-linecap="round" />
          <circle cx="${hinge.x}" cy="${hinge.y}" r="8" fill="var(--la-ink)" />
          <text x="${hinge.x - 10}" y="${hinge.y + 26}" font-size="12.5" font-weight="800" fill="var(--la-ink)">Hinge Vertex O</text>
          <text x="330" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="var(--la-purple)">Top View: Door Swing Opening = ${st.doorDeg}°</text>
        `;
      }

      if (st.scene === 'scissors') {
        const pivot = { x: cx, y: cy };
        const half = st.scissorsDeg / 2;
        const b1 = LAGeo.pointAt(pivot, half, 175);
        const b2 = LAGeo.pointAt(pivot, 360 - half, 175);
        const h1 = LAGeo.pointAt(pivot, 180 + half, 110);
        const h2 = LAGeo.pointAt(pivot, 180 - half, 110);
        return `
          ${LAGeo.svgAngleArc(pivot, 360 - half, st.scissorsDeg, 65, 'var(--la-orange)', 0.18, true)}
          ${LAGeo.svgAngleArc(pivot, 180 - half, st.scissorsDeg, 55, 'var(--la-blue)', 0.18, true)}
          <line x1="${h1.x}" y1="${h1.y}" x2="${b1.x}" y2="${b1.y}" stroke="var(--la-sub)" stroke-width="7" stroke-linecap="round" />
          <line x1="${h2.x}" y1="${h2.y}" x2="${b2.x}" y2="${b2.y}" stroke="var(--la-sub)" stroke-width="7" stroke-linecap="round" />
          <circle cx="${h1.x}" cy="${h1.y}" r="20" fill="none" stroke="var(--la-blue)" stroke-width="6" />
          <circle cx="${h2.x}" cy="${h2.y}" r="20" fill="none" stroke="var(--la-blue)" stroke-width="6" />
          <circle cx="${pivot.x}" cy="${pivot.y}" r="7" fill="var(--la-node-fill)" stroke="var(--la-ink)" stroke-width="3" />
          <text x="${pivot.x + 90}" y="${pivot.y + 4}" font-size="13" font-weight="800" fill="var(--la-orange)">${st.scissorsDeg}° (Blades)</text>
          <text x="${pivot.x - 100}" y="${pivot.y + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--la-blue)">${st.scissorsDeg}° (Handles)</text>
        `;
      }

      if (st.scene === 'book') {
        const spine = { x: cx, y: 300 };
        const pRight = LAGeo.pointAt(spine, 0, 175);
        const pLeft = LAGeo.pointAt(spine, st.bookDeg, 175);
        return `
          ${LAGeo.svgAngleArc(spine, 0, st.bookDeg, 72, 'var(--la-purple)', 0.18, true)}
          <line x1="${spine.x}" y1="${spine.y}" x2="${pRight.x}" y2="${pRight.y}" stroke="var(--la-blue)" stroke-width="9" stroke-linecap="round" />
          <line x1="${spine.x}" y1="${spine.y}" x2="${pLeft.x}" y2="${pLeft.y}" stroke="var(--la-orange)" stroke-width="9" stroke-linecap="round" />
          <circle cx="${spine.x}" cy="${spine.y}" r="8" fill="var(--la-ink)" />
          <text x="${spine.x}" y="${spine.y + 26}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--la-ink)">Book Spine (Vertex)</text>
          <text x="${spine.x}" y="80" text-anchor="middle" font-size="14" font-weight="800" fill="var(--la-purple)">Book Opening Angle = ${st.bookDeg}° (${LAGeo.classifyAngle(st.bookDeg).name})</text>
        `;
      }

      // Ashoka Chakra (24 spokes => 15 deg each)
      const r = 152;
      let spokes = '';
      for (let i = 0; i < 24; i++) {
        const deg = i * 15;
        const tip = LAGeo.pointAt({ x: cx, y: cy }, deg, r);
        const isBound = (i === 0 || i === st.chakraSpokeSpan);
        spokes += `<line x1="${cx}" y1="${cy}" x2="${tip.x}" y2="${tip.y}"
          stroke="${isBound ? 'var(--la-orange)' : 'var(--la-chakra-rim)'}" stroke-width="${isBound ? 3.5 : 1.8}" />`;
      }
      return `
        ${LAGeo.svgAngleArc({ x: cx, y: cy }, 0, st.chakraSpokeSpan * 15, 118, 'var(--la-orange)', 0.24, true)}
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--la-chakra-rim)" stroke-width="7" />
        ${spokes}
        <circle cx="${cx}" cy="${cy}" r="18" fill="var(--la-chakra-fill)" />
        <text x="${cx}" y="402" text-anchor="middle" font-size="13" font-weight="800" fill="var(--la-chakra-fill)">
          360° ÷ 24 Spokes = 15° each • ${st.chakraSpokeSpan} adjacent gaps = ${st.chakraSpokeSpan * 15}°
        </text>
      `;
    },

    renderControls(st) {
      const scenes = [
        ['clock', '🕐 Clock'],
        ['door', '🚪 Door'],
        ['scissors', '✂️ Scissors'],
        ['book', '📖 Book'],
        ['chakra', '☸️ Ashoka Chakra']
      ];
      let sceneCtrl = '';
      if (st.scene === 'clock') {
        sceneCtrl = `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Hour Hand</span><span class="la-ctrl-val">${st.hour}</span></div>
            <input type="range" class="la-slider" min="1" max="12" value="${st.hour}" oninput="LinesAnglesLab.modAction('hour', this.value)">
            <div class="la-ctrl-label"><span>Minute Hand</span><span class="la-ctrl-val">${st.minute} min</span></div>
            <input type="range" class="la-slider" min="0" max="55" step="5" value="${st.minute}" oninput="LinesAnglesLab.modAction('minute', this.value)">
            <div class="la-btn-row" style="margin-top:4px;">
              <button class="la-btn" onclick="LinesAnglesLab.modAction('clockPreset', [3,0])">3:00 (90°)</button>
              <button class="la-btn" onclick="LinesAnglesLab.modAction('clockPreset', [6,0])">6:00 (180°)</button>
            </div>
          </div>
        `;
      } else if (st.scene === 'door') {
        sceneCtrl = `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Door Swing Angle</span><span class="la-ctrl-val">${st.doorDeg}°</span></div>
            <input type="range" class="la-slider" min="5" max="135" value="${st.doorDeg}" oninput="LinesAnglesLab.modAction('doorDeg', this.value)">
          </div>
        `;
      } else if (st.scene === 'scissors') {
        sceneCtrl = `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Blade Opening</span><span class="la-ctrl-val">${st.scissorsDeg}°</span></div>
            <input type="range" class="la-slider" min="10" max="80" value="${st.scissorsDeg}" oninput="LinesAnglesLab.modAction('scissorsDeg', this.value)">
          </div>
        `;
      } else if (st.scene === 'book') {
        sceneCtrl = `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Book Cover Angle</span><span class="la-ctrl-val">${st.bookDeg}°</span></div>
            <input type="range" class="la-slider" min="15" max="180" value="${st.bookDeg}" oninput="LinesAnglesLab.modAction('bookDeg', this.value)">
            <div class="la-btn-row" style="margin-top:4px;">
              <button class="la-btn" onclick="LinesAnglesLab.modAction('bookDeg', 90)">Right 90°</button>
              <button class="la-btn" onclick="LinesAnglesLab.modAction('bookDeg', 180)">Flat 180°</button>
            </div>
          </div>
        `;
      } else {
        sceneCtrl = `
          <div class="la-ctrl-group">
            <div class="la-ctrl-label"><span>Spoke Gaps Highlighted</span><span class="la-ctrl-val">${st.chakraSpokeSpan} × 15° = ${st.chakraSpokeSpan * 15}°</span></div>
            <input type="range" class="la-slider" min="1" max="12" value="${st.chakraSpokeSpan}" oninput="LinesAnglesLab.modAction('chakraSpan', this.value)">
          </div>
        `;
      }

      return `
        <div class="la-ctrl-group">
          <div class="la-ctrl-label"><span>Select Application</span></div>
          <div class="la-btn-row">
            ${scenes.map(([id, lbl]) => `<button class="la-btn ${st.scene === id ? 'primary' : ''}" onclick="LinesAnglesLab.modAction('scene', '${id}')">${lbl}</button>`).join('')}
          </div>
        </div>
        ${sceneCtrl}
      `;
    },

    action(st, name, val) {
      if (name === 'scene') st.scene = val;
      if (name === 'hour') st.hour = Number(val);
      if (name === 'minute') st.minute = Number(val);
      if (name === 'clockPreset') { st.hour = val[0]; st.minute = val[1]; }
      if (name === 'doorDeg') st.doorDeg = Number(val);
      if (name === 'scissorsDeg') st.scissorsDeg = Number(val);
      if (name === 'bookDeg') st.bookDeg = Number(val);
      if (name === 'chakraSpan') st.chakraSpokeSpan = Number(val);
    }
  }
};

window.LAModulesPart2 = LAModulesPart2;
