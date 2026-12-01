/**
 * DREAM GARDEN — missions.js
 * 5-Level Story Adventure Mission System
 * Teaches Rectangle Area, Square Area, Triangle Area, Rectangle Perimeter & Combined Design
 * Naturally integrated into gameplay — non-spoiling hints & explanatory feedback
 */

const DreamMissions = {
  LEVELS: [
    {
      num: 1,
      title: 'Create Your First Garden',
      subtitle: 'Rectangle Area',
      icon: '🌱',
      story: 'Your first customer wants a beautiful garden!',
      formula: 'Area of rectangle = Length × Breadth',
      rewardCoins: 40
    },
    {
      num: 2,
      title: 'The Flower Garden',
      subtitle: 'Square Area',
      icon: '🌸',
      story: 'Create a beautiful flower garden using equal square sides.',
      formula: 'Area of square = Side × Side',
      rewardCoins: 45
    },
    {
      num: 3,
      title: 'The Triangular Flower Bed',
      subtitle: 'Triangle Area',
      icon: '🔺',
      story: 'Your garden needs a striking triangular flower bed!',
      formula: 'Area of triangle = ½ × Base × Height',
      rewardCoins: 50
    },
    {
      num: 4,
      title: 'Build the Boundary',
      subtitle: 'Perimeter & Fencing',
      icon: '🪵',
      story: 'Protect your beautiful garden by building a sturdy fence!',
      formula: 'Perimeter = 2 × (Length + Breadth)',
      rewardCoins: 55
    },
    {
      num: 5,
      title: 'Master Garden Designer',
      subtitle: 'Area + Perimeter Mastery',
      icon: '🏆',
      story: 'Combine everything! Design a full 10 m × 7 m park with ponds, benches, paths & fencing.',
      formula: 'Combined Area & Perimeter Management',
      rewardCoins: 80
    }
  ],

  session: null,

  createSession(levelNum) {
    const base = {
      levelNum,
      step: 1,
      mistakes: 0,
      hintText: '',
      feedback: null, // { ok: boolean, msg: string }
      fencedEdges: [],
      highlightEdge: null,
      highlightEmptyGrass: false
    };

    if (levelNum === 1) {
      return {
        ...base,
        garden: { length: 6, breadth: 5, items: [] }, // Customer wants 8m x 6m!
        areaSolved: false,
        remainingSolved: false
      };
    }
    if (levelNum === 2) {
      return {
        ...base,
        garden: { length: 5, breadth: 5, items: [] },
        areaSolved: false
      };
    }
    if (levelNum === 3) {
      return {
        ...base,
        garden: {
          length: 8,
          breadth: 6,
          items: [
            { uid: 'l3_tree', id: 'tree', x: 0, y: 0, w: 1, h: 1 },
            { uid: 'l3_bench', id: 'bench', x: 6, y: 0, w: 2, h: 1 }
          ]
        },
        triAreaSolved: false
      };
    }
    if (levelNum === 4) {
      return {
        ...base,
        garden: {
          length: 8,
          breadth: 5,
          items: [
            { uid: 'l4_fb', id: 'flower_bed_large', x: 1, y: 1, w: 3, h: 2 },
            { uid: 'l4_pond', id: 'pond', x: 5, y: 2, w: 2, h: 2 },
            { uid: 'l4_tree', id: 'tree', x: 0, y: 0, w: 1, h: 1 }
          ]
        },
        fenceBuilt: false
      };
    }
    // Level 5
    return {
      ...base,
      garden: { length: 10, breadth: 7, items: [] },
      fenceBuilt: false
    };
  },

  renderMissionPanel(container) {
    const ses = this.session;
    if (!ses) return;
    const meta = this.LEVELS.find(l => l.num === ses.levelNum);
    const b = DreamGardenCanvas.getGardenBounds(ses.garden);

    let stepHtml = '';
    if (ses.levelNum === 1) stepHtml = this.buildLevel1HTML(ses, b);
    else if (ses.levelNum === 2) stepHtml = this.buildLevel2HTML(ses, b);
    else if (ses.levelNum === 3) stepHtml = this.buildLevel3HTML(ses, b);
    else if (ses.levelNum === 4) stepHtml = this.buildLevel4HTML(ses, b);
    else if (ses.levelNum === 5) stepHtml = this.buildLevel5HTML(ses, b);

    container.innerHTML = `
      <div class="dg-mission-card">
        <div class="dg-mission-head">
          <span class="dg-mission-lvl-badge">${meta.icon} LEVEL ${meta.num} • ${meta.subtitle}</span>
          <span class="dg-formula-chip">${meta.formula}</span>
        </div>
        <h3 class="dg-mission-title">${meta.title}</h3>
        <p class="dg-mission-story">"${meta.story}"</p>

        ${stepHtml}

        ${ses.hintText ? `<div class="dg-feedback-banner hint" style="margin-top:10px;">💡 ${ses.hintText}</div>` : ''}
        ${ses.feedback ? `<div class="dg-feedback-banner ${ses.feedback.ok ? 'success' : 'error'}" style="margin-top:10px;">${ses.feedback.msg}</div>` : ''}
      </div>
    `;
  },

  // ---------------- LEVEL 1 ----------------
  buildLevel1HTML(ses, b) {
    const dimsRight = (b.length === 8 && b.breadth === 6);
    const flowerArea = ses.garden.items
      .filter(it => DreamCatalog.ITEMS[it.id]?.category === 'flower_bed')
      .reduce((s, it) => s + DreamCatalog.getItemArea(it), 0);

    return `
      <div class="dg-checklist">
        <div class="dg-check-item ${dimsRight ? 'done' : ''}">
          <span>${dimsRight ? '✅' : '1️⃣'}</span>
          <span>Set Garden Land to <strong>8 m × 6 m</strong> (Currently ${b.length} × ${b.breadth} m)</span>
        </div>
        <div class="dg-check-item ${ses.areaSolved ? 'done' : ''}">
          <span>${ses.areaSolved ? '✅' : '2️⃣'}</span>
          <span>Find Total Garden Area (m²)</span>
        </div>
        <div class="dg-check-item ${flowerArea >= 12 ? 'done' : ''}">
          <span>${flowerArea >= 12 ? '✅' : '3️⃣'}</span>
          <span>Place Flower Beds = <strong>12 m²</strong> (Placed: <strong>${flowerArea} m²</strong>)</span>
        </div>
        <div class="dg-check-item ${ses.remainingSolved ? 'done' : ''}">
          <span>${ses.remainingSolved ? '✅' : '4️⃣'}</span>
          <span>Cover remaining grass & verify space left</span>
        </div>
      </div>

      ${!dimsRight ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Adjust the garden dimensions in the top Dimension Bar to <strong>Length = 8 m</strong> and <strong>Breadth = 6 m</strong>!</p>
          <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamMissions.snapLevel1Dims()">✨ Apply 8 m × 6 m Plot</button>
        </div>
      ` : !ses.areaSolved ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Great! Your plot is 8 m long and 6 m wide. Each square on the grass is <strong>1 m × 1 m (1 m²)</strong>. How many square metres is the total land?</p>
          <div class="dg-inline-check">
            <input type="number" id="dgMissionAns" class="dg-num-input" placeholder="Area in m²" step="any">
            <span class="dg-unit-tag">m²</span>
            <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamMissions.checkL1Area()">Check ✓</button>
            <button class="dg-btn dg-btn-sm" onclick="DreamMissions.showHint(1, 'area')">💡 Hint</button>
          </div>
        </div>
      ` : flowerArea < 12 ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Awesome (8 × 6 = 48 m²)! Now drag a <strong>Grand Flower Bed (4×3 = 12 m²)</strong> or two <strong>Large Flower Beds (3×2 = 6 m²)</strong> onto the grass!</p>
        </div>
      ` : !ses.remainingSolved ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Beautiful flowers! Out of <strong>48 m²</strong> total land, <strong>${b.occupiedArea} m²</strong> is used. How many m² remain covered with green grass?</p>
          <div class="dg-inline-check">
            <input type="number" id="dgMissionAns" class="dg-num-input" placeholder="Remaining m²" step="any">
            <span class="dg-unit-tag">m²</span>
            <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamMissions.checkL1Remaining()">Complete Level 1 🎉</button>
            <button class="dg-btn dg-btn-sm" onclick="DreamMissions.showHint(1, 'rem')">💡 Hint</button>
          </div>
        </div>
      ` : this.buildLevelCompleteBox(1)}
    `;
  },

  snapLevel1Dims() {
    this.session.garden.length = 8;
    this.session.garden.breadth = 6;
    this.session.feedback = null;
    this.session.hintText = '';
    DreamRewards.playPlace();
    DreamGardenApp.refreshAllWorkspace();
  },

  checkL1Area() {
    const val = Number(document.getElementById('dgMissionAns')?.value);
    if (DreamGeometry.nearlyEqual(val, 48)) {
      this.session.areaSolved = true;
      this.session.hintText = '';
      this.session.feedback = { ok: true, msg: '✅ Spot on! 8 m × 6 m = 48 square metres (m²). Why square units? Because area counts 1m × 1m grass tiles!' };
      DreamRewards.playCoin();
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      const extra = val === 14 ? 'You added 8 + 6 = 14! Remember Area counts rows × columns, so multiply Length × Breadth.' :
                    val === 28 ? 'That is the outer Perimeter! Area counts all the 1 m × 1 m grass squares inside (Length × Breadth).' :
                    'Multiply Length (8 m) × Breadth (6 m) to count all 1 m² grass squares.';
      this.session.feedback = { ok: false, msg: extra };
    }
    DreamGardenApp.refreshAllWorkspace();
  },

  checkL1Remaining() {
    const b = DreamGardenCanvas.getGardenBounds(this.session.garden);
    const val = Number(document.getElementById('dgMissionAns')?.value);
    if (DreamGeometry.nearlyEqual(val, b.remainingArea)) {
      this.session.remainingSolved = true;
      this.session.highlightEmptyGrass = true;
      this.completeLevel(1);
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      this.session.feedback = { ok: false, msg: `Subtract the placed objects (${b.occupiedArea} m²) from the total garden area (${b.totalArea} m²) to find the remaining grass area.` };
      DreamGardenApp.refreshAllWorkspace();
    }
  },

  // ---------------- LEVEL 2 ----------------
  buildLevel2HTML(ses, b) {
    const isSquare = (b.length === b.breadth);
    const flowerCount = ses.garden.items.filter(it => DreamCatalog.ITEMS[it.id]?.category === 'flower_bed').length;
    const expectedArea = DreamGeometry.squareArea(b.length);

    return `
      <div class="dg-checklist">
        <div class="dg-check-item ${isSquare ? 'done' : ''}">
          <span>${isSquare ? '✅' : '1️⃣'}</span>
          <span>Square Garden Side Length: <strong>${b.length} m × ${b.breadth} m</strong></span>
        </div>
        <div class="dg-check-item ${ses.areaSolved ? 'done' : ''}">
          <span>${ses.areaSolved ? '✅' : '2️⃣'}</span>
          <span>Calculate Square Area (Side × Side)</span>
        </div>
        <div class="dg-check-item ${flowerCount >= 2 ? 'done' : ''}">
          <span>${flowerCount >= 2 ? '✅' : '3️⃣'}</span>
          <span>Place at least 2 Flower Beds (${flowerCount}/2 placed)</span>
        </div>
      </div>

      ${!ses.areaSolved ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Pick any square side length (e.g. 5 m or 6 m) below, then calculate its total area:</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
            ${[4, 5, 6, 7].map(s => `<button class="dg-btn dg-btn-sm ${b.length === s ? 'dg-btn-primary' : ''}" onclick="DreamMissions.setL2Side(${s})">${s}m × ${s}m</button>`).join('')}
          </div>
          <div class="dg-inline-check">
            <input type="number" id="dgMissionAns" class="dg-num-input" placeholder="Area in m²" step="any">
            <span class="dg-unit-tag">m²</span>
            <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamMissions.checkL2Area(${expectedArea})">Check ✓</button>
            <button class="dg-btn dg-btn-sm" onclick="DreamMissions.showHint(2, 'area')">💡 Hint</button>
          </div>
        </div>
      ` : flowerCount < 2 ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Well done! Now place at least <strong>2 Flower Beds</strong> from the inventory onto your ${b.length}×${b.length} square garden!</p>
        </div>
      ` : (DreamGardenApp.state.completedLevels.includes(2) ? this.buildLevelCompleteBox(2) : `
        <div class="dg-action-block">
          <p class="dg-small-note">Your square flower garden looks gorgeous! You used ${b.occupiedArea} m² out of ${b.totalArea} m².</p>
          <button class="dg-btn dg-btn-primary" onclick="DreamMissions.completeLevel(2)">Finish Level 2 🎉</button>
        </div>
      `)}
    `;
  },

  setL2Side(side) {
    this.session.garden = { length: side, breadth: side, items: [] };
    this.session.areaSolved = false;
    this.session.feedback = null;
    DreamRewards.playPlace();
    DreamGardenApp.refreshAllWorkspace();
  },

  checkL2Area(expected) {
    const val = Number(document.getElementById('dgMissionAns')?.value);
    if (DreamGeometry.nearlyEqual(val, expected)) {
      this.session.areaSolved = true;
      this.session.hintText = '';
      this.session.feedback = { ok: true, msg: `✅ Correct! In a square, Length and Breadth are equal (${this.session.garden.length} m), so Area = Side × Side = ${expected} m².` };
      DreamRewards.playCoin();
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      this.session.feedback = { ok: false, msg: `Remember: A square has 4 equal sides. Multiply Side (${this.session.garden.length}) × Side (${this.session.garden.length}) — don't multiply by 4 (that's Perimeter!).` };
    }
    DreamGardenApp.refreshAllWorkspace();
  },

  // ---------------- LEVEL 3 ----------------
  buildLevel3HTML(ses) {
    const triItem = ses.garden.items.find(it => it.id === 'flower_bed_tri');
    const triArea = triItem ? DreamGeometry.triangleArea(triItem.w, triItem.h) : 0;

    return `
      <div class="dg-checklist">
        <div class="dg-check-item ${triItem ? 'done' : ''}">
          <span>${triItem ? '✅' : '1️⃣'}</span>
          <span>Place a <strong>Triangular Flower Bed</strong> on the grass</span>
        </div>
        <div class="dg-check-item ${ses.triAreaSolved ? 'done' : ''}">
          <span>${ses.triAreaSolved ? '✅' : '2️⃣'}</span>
          <span>Find its Area using Base &amp; 90° Perpendicular Height</span>
        </div>
      </div>

      ${!triItem ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Select or drag the <strong>Triangular Flower Bed (🔺)</strong> from the inventory and place it on the grass! We will show its Base and 90° Perpendicular Height.</p>
          <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenApp.quickPlace('flower_bed_tri')">✨ Place Triangular Flower Bed</button>
        </div>
      ` : !ses.triAreaSolved ? `
        <div class="dg-action-block">
          <p class="dg-small-note">
            Look at the dashed blue rectangle around your triangle: <strong>Base = ${triItem.w} m</strong> and <strong>Perpendicular Height = ${triItem.h} m</strong>.<br>
            Notice how the triangle fills <strong>exactly half (½)</strong> of the ${triItem.w} × ${triItem.h} rectangle!
          </p>
          <div class="dg-inline-check">
            <input type="number" id="dgMissionAns" class="dg-num-input" placeholder="Triangle Area" step="any">
            <span class="dg-unit-tag">m²</span>
            <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamMissions.checkL3TriArea(${triArea})">Complete Level 3 🎉</button>
            <button class="dg-btn dg-btn-sm" onclick="DreamMissions.showHint(3, 'tri')">💡 Hint</button>
          </div>
        </div>
      ` : this.buildLevelCompleteBox(3)}
    `;
  },

  checkL3TriArea(expected) {
    const val = Number(document.getElementById('dgMissionAns')?.value);
    const triItem = this.session.garden.items.find(it => it.id === 'flower_bed_tri');
    if (DreamGeometry.nearlyEqual(val, expected)) {
      this.session.triAreaSolved = true;
      this.completeLevel(3);
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      const fullRect = triItem.w * triItem.h;
      const msg = DreamGeometry.nearlyEqual(val, fullRect)
        ? `Careful! ${fullRect} m² is the FULL rectangle around it. A triangle fills half of that rectangle, so divide ${fullRect} by 2!`
        : `Use Area = ½ × Base (${triItem.w}) × Perpendicular Height (${triItem.h}). Remember to multiply Base × Height and divide by 2!`;
      this.session.feedback = { ok: false, msg };
      DreamGardenApp.refreshAllWorkspace();
    }
  },

  // ---------------- LEVEL 4 ----------------
  buildLevel4HTML(ses, b) {
    const expectedP = DreamGeometry.rectanglePerimeter(b.length, b.breadth);
    return `
      <div class="dg-checklist">
        <div class="dg-check-item done"><span>✅</span><span>Garden Ready: <strong>${b.length} m × ${b.breadth} m</strong></span></div>
        <div class="dg-check-item ${ses.fenceBuilt ? 'done' : ''}"><span>${ses.fenceBuilt ? '✅' : '2️⃣'}</span><span>Calculate total fencing around the outer boundary (m)</span></div>
      </div>

      ${!ses.fenceBuilt ? `
        <div class="dg-action-block">
          <p class="dg-small-note">
            Perimeter walks around all <strong>4 outside edges</strong> in linear metres (<code>m</code>):<br>
            Top (<strong>${b.length} m</strong>) + Right (<strong>${b.breadth} m</strong>) + Bottom (<strong>${b.length} m</strong>) + Left (<strong>${b.breadth} m</strong>).
          </p>
          <div style="display:flex; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
            <button class="dg-btn dg-btn-sm dg-btn-amber" onclick="DreamMissions.animateHighlightSides()">🔦 Trace 4 Boundary Sides</button>
          </div>
          <div class="dg-inline-check">
            <input type="number" id="dgMissionAns" class="dg-num-input" placeholder="Fencing in m" step="any">
            <span class="dg-unit-tag">m</span>
            <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamMissions.checkL4Fence(${expectedP})">Build Fence! 🪵</button>
            <button class="dg-btn dg-btn-sm" onclick="DreamMissions.showHint(4, 'peri')">💡 Hint</button>
          </div>
        </div>
      ` : this.buildLevelCompleteBox(4)}
    `;
  },

  animateHighlightSides() {
    const edges = ['top', 'right', 'bottom', 'left'];
    edges.forEach((edge, i) => {
      setTimeout(() => {
        if (!this.session) return;
        this.session.highlightEdge = edge;
        DreamRewards.playFence();
        DreamGardenApp.refreshCanvasOnly();
        if (i === 3) {
          setTimeout(() => {
            if (!this.session) return;
            this.session.highlightEdge = 'ALL';
            DreamGardenApp.refreshCanvasOnly();
          }, 420);
        }
      }, i * 380);
    });
  },

  checkL4Fence(expectedP) {
    const val = Number(document.getElementById('dgMissionAns')?.value);
    const b = DreamGardenCanvas.getGardenBounds(this.session.garden);
    if (DreamGeometry.nearlyEqual(val, expectedP)) {
      this.session.highlightEdge = null;
      const edges = ['top', 'right', 'bottom', 'left'];
      edges.forEach((edge, idx) => {
        setTimeout(() => {
          this.session.fencedEdges.push(edge);
          DreamRewards.playFence();
          DreamGardenApp.refreshCanvasOnly();
          if (idx === 3) {
            this.session.fenceBuilt = true;
            this.completeLevel(4);
          }
        }, idx * 240);
      });
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      const half = b.length + b.breadth;
      const msg = DreamGeometry.nearlyEqual(val, half)
        ? `Watch out! ${half} m only fences TWO sides (one Length + one Breadth). You must fence all FOUR sides: 2 × (${b.length} + ${b.breadth})!`
        : `Add every outer side: ${b.length} + ${b.breadth} + ${b.length} + ${b.breadth}, or calculate 2 × (${b.length} + ${b.breadth}).`;
      this.session.feedback = { ok: false, msg };
      DreamGardenApp.refreshAllWorkspace();
    }
  },

  // ---------------- LEVEL 5 ----------------
  buildLevel5HTML(ses, b) {
    const items = ses.garden.items || [];
    const hasPond = items.some(it => it.id === 'pond' || it.id === 'lotus_pond');
    const hasBench = items.some(it => it.id === 'bench');
    const hasPath = items.some(it => it.id === 'path' || it.id === 'path_tile');
    const flowerArea = items
      .filter(it => DreamCatalog.ITEMS[it.id]?.category === 'flower_bed')
      .reduce((s, it) => s + DreamCatalog.getItemArea(it), 0);
    const enoughOpenLawn = b.remainingArea >= 20;
    const buildReady = hasPond && hasBench && hasPath && flowerArea >= 18 && enoughOpenLawn;

    return `
      <div class="dg-checklist">
        <div class="dg-check-item ${hasPond ? 'done' : ''}"><span>${hasPond ? '✅' : '⬜'}</span><span>Place a Koi Pond (💧)</span></div>
        <div class="dg-check-item ${hasBench ? 'done' : ''}"><span>${hasBench ? '✅' : '⬜'}</span><span>Place a Garden Bench (🪑)</span></div>
        <div class="dg-check-item ${hasPath ? 'done' : ''}"><span>${hasPath ? '✅' : '⬜'}</span><span>Place a Walking Path (🪨)</span></div>
        <div class="dg-check-item ${flowerArea >= 18 ? 'done' : ''}"><span>${flowerArea >= 18 ? '✅' : '⬜'}</span><span>Flower Beds ≥ 18 m² (${flowerArea}/18 m²)</span></div>
        <div class="dg-check-item ${enoughOpenLawn ? 'done' : ''}"><span>${enoughOpenLawn ? '✅' : '⚠️'}</span><span>Leave ≥ 20 m² Open Lawn (Left: ${b.remainingArea} m²)</span></div>
      </div>

      ${!buildReady ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Arrange your 10 m × 7 m (70 m²) park using the inventory below! Once all checklist items are ✅, calculate the remaining lawn &amp; perimeter fence.</p>
        </div>
      ` : !ses.fenceBuilt ? `
        <div class="dg-action-block">
          <p class="dg-small-note">Park layout complete! Enter BOTH final engineering numbers to finish:</p>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
            <div>
              <label style="font-size:11.5px; font-weight:700;">Remaining Open Grass (m²)</label>
              <input type="number" id="dgL5Rem" class="dg-num-input" placeholder="e.g. ?" step="any">
            </div>
            <div>
              <label style="font-size:11.5px; font-weight:700;">Total Perimeter Fence (m)</label>
              <input type="number" id="dgL5Peri" class="dg-num-input" placeholder="e.g. ?" step="any">
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamMissions.checkL5Final(${b.remainingArea}, ${b.perimeter})">Complete Master Challenge 🏆</button>
            <button class="dg-btn dg-btn-sm" onclick="DreamMissions.showHint(5, 'final')">💡 Hint</button>
          </div>
        </div>
      ` : this.buildLevelCompleteBox(5)}
    `;
  },

  checkL5Final(expectedRem, expectedPeri) {
    const remVal = Number(document.getElementById('dgL5Rem')?.value);
    const periVal = Number(document.getElementById('dgL5Peri')?.value);
    const okRem = DreamGeometry.nearlyEqual(remVal, expectedRem);
    const okPeri = DreamGeometry.nearlyEqual(periVal, expectedPeri);

    if (okRem && okPeri) {
      this.session.fenceBuilt = true;
      this.session.fencedEdges = ['top', 'right', 'bottom', 'left'];
      this.completeLevel(5);
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      const b = DreamGardenCanvas.getGardenBounds(this.session.garden);
      let msg = '';
      if (!okRem) msg += `Remaining Grass Area: Subtract occupied space (${b.occupiedArea} m²) from total plot (${b.totalArea} m²). `;
      if (!okPeri) msg += `Boundary Fence: Perimeter = 2 × (${b.length} + ${b.breadth}).`;
      this.session.feedback = { ok: false, msg };
      DreamGardenApp.refreshAllWorkspace();
    }
  },

  showHint(lvl, type) {
    const hints = {
      '1_area': 'Count 6 rows with 8 tiles in each row: 8 × 6.',
      '1_rem': 'Total plot is 48 m². Subtract the total m² of objects you placed on the grass!',
      '2_area': `Square sides are equal! Multiply ${this.session.garden.length} × ${this.session.garden.length}.`,
      '3_tri': 'First multiply Base × Height to get the dashed rectangle area, then divide by 2!',
      '4_peri': `Add all 4 outer borders: ${this.session.garden.length} + ${this.session.garden.breadth} + ${this.session.garden.length} + ${this.session.garden.breadth}.`,
      '5_final': `Remaining Grass = Total Area (70) − Occupied Area. Fence = 2 × (10 + 7).`
    };
    this.session.hintText = hints[`${lvl}_${type}`] || 'Look closely at the grid cells and measurements around your garden!';
    DreamGardenApp.refreshAllWorkspace();
  },

  completeLevel(levelNum) {
    const st = DreamGardenApp.state;
    const meta = this.LEVELS.find(l => l.num === levelNum);
    const starsEarned = this.session.mistakes === 0 ? 3 : (this.session.mistakes <= 2 ? 2 : 1);
    const firstTime = !st.completedLevels.includes(levelNum);

    if (firstTime) st.completedLevels.push(levelNum);
    st.levelStars[levelNum] = Math.max(st.levelStars[levelNum] || 0, starsEarned);
    if (levelNum < 5 && st.unlockedLevel <= levelNum) {
      st.unlockedLevel = levelNum + 1;
    }
    if (levelNum === 5) {
      st.creativeUnlocked = true;
    }

    const coinBonus = firstTime ? meta.rewardCoins + starsEarned * 5 : 10;
    st.coins += coinBonus;
    const newBadges = DreamRewards.evaluateBadges(st);
    DreamStorage.save(st);

    DreamRewards.playSuccess();
    DreamRewards.launchConfetti();

    const badgeNote = newBadges.length ? ` 🏅 Badge Unlocked: ${newBadges.map(b => b.title).join(', ')}!` : '';
    this.session.hintText = '';
    this.session.feedback = {
      ok: true,
      msg: `🎉 Mission ${levelNum} Complete! Earned ${'⭐'.repeat(starsEarned)} (${starsEarned}/3 Stars) & +${coinBonus} Garden Coins!${badgeNote}`
    };

    DreamGardenApp.updateTopBar();
    DreamGardenApp.refreshAllWorkspace();
  },

  buildLevelCompleteBox(levelNum) {
    const nextNum = levelNum + 1;
    return `
      <div class="dg-action-block" style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px;">
        ${nextNum <= 5 ? `
          <button class="dg-btn dg-btn-primary" onclick="DreamGardenApp.startMission(${nextNum})">
            Next Mission: Level ${nextNum} &rarr;
          </button>
        ` : `
          <button class="dg-btn dg-btn-primary" onclick="DreamGardenApp.openCreativeMode()">
            🎨 Enter Unlocked Creative Mode &rarr;
          </button>
        `}
        <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.startMission(${levelNum})">🔄 Replay</button>
      </div>
    `;
  }
};

window.DreamMissions = DreamMissions;
