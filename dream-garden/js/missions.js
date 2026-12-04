/**
 * DREAM GARDEN WORLD — missions.js
 * In-World Wooden Signboard Missions + Mascot ("Sprout") Speech Feedback
 */

const DreamMissions = {
  LEVELS: [
    { num: 1, title: 'Create Your First Garden', coins: 40 },
    { num: 2, title: 'The Square Flower Garden', coins: 45 },
    { num: 3, title: 'The Triangular Flower Bed', coins: 50 },
    { num: 4, title: 'Build the Boundary Fence', coins: 55 },
    { num: 5, title: 'Master Garden Designer', coins: 85 }
  ],

  session: null,

  startSession(levelNum) {
    const base = {
      levelNum,
      mistakes: 0,
      fencedEdges: [],
      highlightEdge: null,
      highlightEmptyGrass: false,
      celebrateBlooms: false,
      speech: { mood: 'normal', text: '' }
    };

    if (levelNum === 1) {
      return {
        ...base,
        garden: { length: 6, breadth: 5, items: [] },
        areaSolved: false,
        remSolved: false,
        speech: { mood: 'normal', text: '🌻 Welcome, Garden Designer! Let’s grow your 8 m × 6 m lawn first!' }
      };
    }
    if (levelNum === 2) {
      return {
        ...base,
        garden: { length: 5, breadth: 5, items: [] },
        areaSolved: false,
        fenceBuilt: false,
        speech: { mood: 'normal', text: '🌸 A square has 4 equal sides! Pick a side size and calculate its grass Area.' }
      };
    }
    if (levelNum === 3) {
      const variants = [
        { b: 6, h: 4, slant: 5 },
        { b: 8, h: 3, slant: 5 }
      ];
      const pick = variants[Math.floor(Math.random() * variants.length)];
      return {
        ...base,
        garden: {
          length: 8, breadth: 6,
          items: [
            { uid: 'm3_t', id: 'tree', x: 0, y: 0, w: 1, h: 1 },
            { uid: 'm3_b', id: 'bench', x: 6, y: 0, w: 2, h: 1 }
          ]
        },
        triTargetB: pick.b,
        triTargetH: pick.h,
        triSlant: pick.slant,
        triSolved: false,
        triPeriSolved: false,
        speech: { mood: 'normal', text: `🔺 Plant the Triangular Bed, then grow it to Base = ${pick.b} m × Height = ${pick.h} m!` }
      };
    }
    if (levelNum === 4) {
      return {
        ...base,
        garden: {
          length: 8, breadth: 5,
          items: [
            { uid: 'm4_fb', id: 'flower_bed_large', x: 1, y: 1, w: 3, h: 2 },
            { uid: 'm4_pd', id: 'pond', x: 5, y: 2, w: 2, h: 2 },
            { uid: 'm4_tr', id: 'tree', x: 0, y: 0, w: 1, h: 1 }
          ]
        },
        fenceBuilt: false,
        speech: { mood: 'normal', text: '🪵 Tap the garden edges or trace around to see how many metres of fence we need!' }
      };
    }
    // Level 5
    return {
      ...base,
      garden: { length: 10, breadth: 7, items: [] },
      fenceBuilt: false,
      speech: { mood: 'normal', text: '🏆 Design a dream 10 m × 7 m park with Pond, Bench, Path & Flower Beds!' }
    };
  },

  renderSignboardHTML(signCollapsed) {
    const ses = this.session;
    if (!ses) return '';
    const b = DreamGardenWorld.getStats(ses.garden);
    const meta = this.LEVELS.find(l => l.num === ses.levelNum);

    if (signCollapsed) {
      return `
        <div class="dg-wood-signboard collapsed dg-pop">
          <div class="dg-sign-header">
            <span class="dg-sign-badge">🌱 Mission ${meta.num}</span>
            <button class="dg-btn-wood dg-btn-sm" onclick="DreamWorld.toggleSignboard()">📜 Open Mission</button>
          </div>
        </div>
      `;
    }

    let inner = '';
    if (ses.levelNum === 1) inner = this.l1HTML(ses, b);
    else if (ses.levelNum === 2) inner = this.l2HTML(ses, b);
    else if (ses.levelNum === 3) inner = this.l3HTML(ses);
    else if (ses.levelNum === 4) inner = this.l4HTML(ses, b);
    else if (ses.levelNum === 5) inner = this.l5HTML(ses, b);

    return `
      <aside class="dg-wood-signboard dg-pop">
        <div class="dg-sign-header">
          <span class="dg-sign-badge">Mission ${meta.num} of 5</span>
          <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.toggleSignboard()" title="Hide guidance panel">➖ Hide</button>
        </div>
        <h4 class="dg-sign-title">${meta.title}</h4>
        <div id="dgMascotSlot"></div>
        ${inner}
        <div id="dgContextMathSlot"></div>
      </aside>
    `;
  },

  validatePlacement(id, w, h) {
    const ses = this.session;
    if (!ses) return { ok: true };
    const def = DreamCatalog.ITEMS[id];
    if (!def) return { ok: false, reason: 'Unknown garden item.' };
    const b = DreamGardenWorld.getStats(ses.garden);
    const items = ses.garden.items || [];
    const itemArea = DreamCatalog.areaOf({ id, w, h });

    if (ses.levelNum === 1) {
      if (b.length !== 8 || b.breadth !== 6) {
        return { ok: false, reason: 'Step 1 first: Click "Grow 8 m × 6 m Lawn" on the signboard!' };
      }
      if (!ses.areaSolved) {
        return { ok: false, reason: 'Step 2 first: Calculate the 8 × 6 grass area on the signboard!' };
      }
      if (def.cat !== 'flower_bed') {
        return { ok: false, reason: '🌷 Mission 1 accepts Flower Beds only (exact 12 m²)! Save ponds & benches for later levels.' };
      }
      const fa = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed')
        .reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
      if (fa === 12) {
        return { ok: false, reason: '✅ You already planted exact 12 m²! Now solve Remaining Grass on the signboard.' };
      }
      if (fa + itemArea > 12) {
        return { ok: false, reason: `🚫 Strict target is 12 m²! Adding ${itemArea} m² makes ${fa + itemArea} m² — pick a ${12 - fa} m² bed!` };
      }
      if (12 - (fa + itemArea) === 2) {
        return { ok: false, reason: `🚫 ${fa} + ${itemArea} = 10 m² leaves 2 m², which no flower bed can fill! Use 6+6 or 4+4+4.` };
      }
      return { ok: true };
    }

    if (ses.levelNum === 2) {
      if (!ses.areaSolved) {
        return { ok: false, reason: '🌸 Step 2 first: Solve the Square Area on the signboard!' };
      }
      if (def.cat !== 'flower_bed') {
        return { ok: false, reason: '🌷 Mission 2 asks for Flower Beds on your square lawn!' };
      }
      const beds = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed').length;
      if (beds >= 2) {
        return { ok: false, reason: '🪵 Strict rule: 2 Flower Beds already planted! Now solve Square Perimeter on the signboard.' };
      }
      if (b.length <= 4 && id === 'flower_bed_grand') {
        return { ok: false, reason: '🌺 A 4×3 bed leaves only a 4×1 strip on a 4×4 lawn — pick 2×2 or 3×2 beds so 2 fit!' };
      }
      return { ok: true };
    }

    if (ses.levelNum === 3) {
      if (id !== 'flower_bed_tri') {
        return { ok: false, reason: '🔺 Mission 3 uses only the Triangular Bed!' };
      }
      if (items.some(i => i.id === 'flower_bed_tri')) {
        return { ok: false, reason: '🔺 You already have a Triangular Bed — resize it on the garden!' };
      }
      return { ok: true };
    }

    if (ses.levelNum === 4) {
      return { ok: false, reason: '🪵 Mission 4 is for building the outer Fence! Trace edges and enter the Perimeter.' };
    }

    if (ses.levelNum === 5) {
      const hasPond = items.some(i => i.id === 'pond' || i.id === 'lotus_pond');
      const hasBench = items.some(i => i.id === 'bench');
      const hasPath = items.some(i => i.id === 'path' || i.id === 'path_tile');
      const isThisPond = (id === 'pond' || id === 'lotus_pond');
      const isThisBench = (id === 'bench');
      const isThisPath = (id === 'path' || id === 'path_tile');

      const afterRem = b.remainingArea - itemArea;
      if (afterRem < 20) {
        return { ok: false, reason: `🌿 Strict rule: Keep ≥ 20 m² free grass! Adding ${itemArea} m² would leave only ${afterRem} m².` };
      }
      const reserveNeeded =
        (!hasPond && !isThisPond ? 4 : 0) +
        (!hasBench && !isThisBench ? 2 : 0) +
        (!hasPath && !isThisPath ? 1 : 0);
      if (afterRem - reserveNeeded < 20) {
        return { ok: false, reason: '⚠️ Save enough grass space for your remaining required Pond / Bench / Path and ≥ 20 m² grass!' };
      }
      return { ok: true };
    }

    return { ok: true };
  },

  getNeededToolIds() {
    const ses = this.session;
    if (!ses) return [];
    const b = DreamGardenWorld.getStats(ses.garden);
    const items = ses.garden.items || [];
    if (ses.levelNum === 1) {
      if (b.length === 8 && b.breadth === 6 && ses.areaSolved) {
        const flowerArea = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed')
          .reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
        const rem = 12 - flowerArea;
        if (rem === 12) return ['flower_bed_grand', 'flower_bed_large', 'flower_bed_small'];
        if (rem === 6) return ['flower_bed_large', 'flower_bed_tri'];
        if (rem === 8 || rem === 4) return ['flower_bed_small'];
      }
      return [];
    }
    if (ses.levelNum === 2) {
      const beds = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed').length;
      if (ses.areaSolved && beds < 2) {
        return b.length <= 4
          ? ['flower_bed_small', 'flower_bed_large', 'flower_bed_tri']
          : ['flower_bed_small', 'flower_bed_large', 'flower_bed_grand', 'flower_bed_tri'];
      }
      return [];
    }
    if (ses.levelNum === 3) {
      const tri = items.find(i => i.id === 'flower_bed_tri');
      return !tri ? ['flower_bed_tri'] : [];
    }
    if (ses.levelNum === 4) return [];
    if (ses.levelNum === 5) {
      const needed = [];
      const hasPond = items.some(i => i.id === 'pond' || i.id === 'lotus_pond');
      const hasBench = items.some(i => i.id === 'bench');
      const hasPath = items.some(i => i.id === 'path' || i.id === 'path_tile');
      const fbArea = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed')
        .reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
      if (!hasPond) needed.push('pond', 'lotus_pond');
      if (!hasBench) needed.push('bench');
      if (!hasPath) needed.push('path', 'path_tile');
      if (fbArea < 18) needed.push('flower_bed_grand', 'flower_bed_large', 'flower_bed_small', 'flower_bed_tri');
      return needed;
    }
    return [];
  },

  isItemQuotaSatisfied(id) {
    const ses = this.session;
    if (!ses) return false;
    const def = DreamCatalog.ITEMS[id];
    if (!def) return false;
    const items = ses.garden.items || [];
    if (ses.levelNum === 1 && def.cat === 'flower_bed') {
      const flowerArea = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed')
        .reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
      return flowerArea === 12;
    }
    if (ses.levelNum === 2 && def.cat === 'flower_bed') {
      return items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed').length >= 2;
    }
    if (ses.levelNum === 3 && id === 'flower_bed_tri') {
      return items.some(i => i.id === 'flower_bed_tri');
    }
    if (ses.levelNum === 5) {
      if (id === 'pond' || id === 'lotus_pond') return items.some(i => i.id === 'pond' || i.id === 'lotus_pond');
      if (id === 'bench') return items.some(i => i.id === 'bench');
      if (id === 'path' || id === 'path_tile') return items.some(i => i.id === 'path' || i.id === 'path_tile');
      if (def.cat === 'flower_bed') {
        const fbArea = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed')
          .reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
        return fbArea >= 18;
      }
    }
    return false;
  },

  nextStepSpeechAfterPlace() {
    const ses = this.session;
    if (!ses) return null;
    const items = ses.garden.items || [];
    const b = DreamGardenWorld.getStats(ses.garden);
    if (ses.levelNum === 1) {
      const fa = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed').reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
      if (fa === 12 && !ses.remSolved) return `🌺 Exact 12 m² planted! Now enter remaining open grass: ${b.totalArea} − ${b.occupiedArea} = ? m²!`;
      if (fa < 12) return `🌱 Nice! Plant exact ${12 - fa} m² more flower beds to reach 12 m²!`;
    }
    if (ses.levelNum === 2) {
      const beds = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed').length;
      if (beds === 1) return `🌷 1/2 beds planted! Place 1 more flower bed on the square lawn!`;
      if (beds >= 2 && !ses.fenceBuilt) return `🪵 2/2 beds planted! Now calculate Perimeter (4 × ${ses.garden.length}) to build the wooden fence!`;
    }
    if (ses.levelNum === 3 && items.some(i => i.id === 'flower_bed_tri')) {
      const tri = items.find(i => i.id === 'flower_bed_tri');
      const sizedOk = (tri.w === ses.triTargetB && tri.h === ses.triTargetH);
      if (!sizedOk) return `🔺 Triangular Bed planted! Now resize it to Base = ${ses.triTargetB} m, Height = ${ses.triTargetH} m!`;
      if (!ses.triSolved) return `🔺 Perfect ${tri.w}×${tri.h} Triangle! Enter Area = ½ × ${tri.w} × ${tri.h} on the signboard!`;
      if (!ses.triPeriSolved) return `🪵 Now enter the Triangle Edging Perimeter (${ses.triSlant} + ${ses.triSlant} + ${tri.w})!`;
    }
    if (ses.levelNum === 5) {
      if (b.remainingArea < 20) return `⚠️ Only ${b.remainingArea} m² open grass left (need ≥ 20 m²)! Click an extra item & tap 🗑 Remove!`;
      const missing = [];
      if (!items.some(i => i.id === 'pond' || i.id === 'lotus_pond')) missing.push('💧 Pond');
      if (!items.some(i => i.id === 'bench')) missing.push('🪑 Bench');
      if (!items.some(i => i.id === 'path' || i.id === 'path_tile')) missing.push('🪨 Path');
      const fbArea = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed').reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
      if (fbArea < 18) missing.push(`🌸 ${18 - fbArea} m² more Flower Beds`);
      if (missing.length === 0) return `🎉 All park items placed! Now solve Free Grass (70 − ${b.occupiedArea}) & Fence Perimeter on the signboard!`;
      return `✨ Great! Next up, place: ${missing.join(' & ')}!`;
    }
    return null;
  },

  pickTool(id) {
    const def = DreamCatalog.ITEMS[id];
    if (!def) return;
    DreamWorld.activeToolId = id;
    DreamWorld.pendingRotate = false;
    DreamWorld.showContextMath = false;
    DreamWorld.setSpeech('normal', `🎯 Holding ${def.icon} ${def.name} (${def.w}×${def.h})! Tap or click open grass to place it!`);
    DreamWorld.refreshWorld();
  },

  l1HTML(ses, b) {
    const dimsOk = (b.length === 8 && b.breadth === 6);
    const flowerArea = ses.garden.items
      .filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed')
      .reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
    const done = (DreamWorld.state.completedLevels || []).includes(1) && ses.remSolved;
    const remNeed = 12 - flowerArea;
    const pickBtn = remNeed === 12
      ? `<button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamMissions.pickTool('flower_bed_grand')">🌺 Select Grand Bed (12 m²)</button>`
      : remNeed === 6
        ? `<button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamMissions.pickTool('flower_bed_large')">🌸 Select Large Bed (6 m²)</button>`
        : `<button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamMissions.pickTool('flower_bed_small')">🌷 Select Flower Bed (4 m²)</button>`;

    return `
      <p class="dg-sign-story">"🌻 Welcome, Garden Designer! Your first mission is to create an 8 m × 6 m garden!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip ${dimsOk ? 'done' : ''}">${dimsOk ? '✅' : '1.'} Grow lawn to 8 m × 6 m (${b.length}×${b.breadth})</div>
        <div class="dg-task-chip ${ses.areaSolved ? 'done' : ''}">${ses.areaSolved ? '✅' : '2.'} Total grass area = 8 × 6 (m²)</div>
        <div class="dg-task-chip ${flowerArea === 12 ? 'done' : ''}">${flowerArea === 12 ? '✅' : '3.'} Plant Flower Beds = 12 m² (${flowerArea} m² / 12 m²)</div>
        <div class="dg-task-chip ${ses.remSolved ? 'done' : ''}">${ses.remSolved ? '✅' : '4.'} Remaining grass space (m²)</div>
      </div>
      ${!dimsOk ? `
        <button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamMissions.snapL1()">✨ Grow 8 m × 6 m Lawn</button>
      ` : !ses.areaSolved ? `
        <div class="dg-sign-prompt">
          <strong>How many 1 m² grass squares cover 8 m × 6 m?</strong>
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m²" step="any" onkeydown="if(event.key==='Enter')DreamMissions.checkL1Area()">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL1Area()">Check</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(1,'a')">💡</button>
          </div>
        </div>
      ` : flowerArea !== 12 ? `
        <div class="dg-sign-prompt">
          <strong>Plant exact ${flowerArea === 0 ? '12 m²' : `${remNeed} m² more`} in Flower Beds:</strong><br>
          Drag or tap highlighted beds below (${flowerArea === 0 ? '<strong>1 Grand (12m²)</strong>, <strong>2 Large (6m²)</strong>, or <strong>3 Small (4m²)</strong>' : `remaining: <strong>${remNeed} m²</strong>`})!
          <div style="margin-top:6px;">
            ${flowerArea < 12 ? pickBtn : ''}
          </div>
        </div>
      ` : !ses.remSolved ? `
        <div class="dg-sign-prompt">
          <strong>${b.totalArea} m² total − ${b.occupiedArea} m² planted = ? remaining grass</strong>
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m²" step="any" onkeydown="if(event.key==='Enter')DreamMissions.checkL1Rem(${b.remainingArea})">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL1Rem(${b.remainingArea})">Finish!</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(1,'r')">💡</button>
          </div>
        </div>
      ` : this.nextBtnHTML(1, done)}
    `;
  },

  snapL1() {
    this.session.garden.length = 8;
    this.session.garden.breadth = 6;
    this.session.speech = { mood: 'normal', text: '✨ Awesome 8 m × 6 m lawn! Notice all the 1 m × 1 m grass squares — multiply rows × columns!' };
    DreamRewards.playPlace();
    DreamWorld.refreshWorld();
  },

  checkL1Area() {
    const v = Number(document.getElementById('dgAns')?.value);
    if (DreamGeometry.nearlyEqual(v, 48)) {
      this.session.areaSolved = true;
      this.session.speech = { mood: 'normal', text: '🎉 8 × 6 = 48 m²! Now plant flower beds covering 12 m² from your bottom inventory!' };
      DreamRewards.playCoin();
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      const t = v === 14 ? '8 + 6 = 14 adds only two sides! Area counts every square tile: multiply Length × Breadth.' :
                v === 28 ? '28 m is the outer boundary! Area counts the grass squares inside: 8 × 6.' :
                'Try counting 6 rows of 8 grass squares (8 × 6)!';
      this.session.speech = { mood: 'error', text: t };
    }
    DreamWorld.refreshWorld();
  },

  checkL1Rem(exp) {
    const v = Number(document.getElementById('dgAns')?.value);
    if (DreamGeometry.nearlyEqual(v, exp)) {
      this.session.remSolved = true;
      this.session.highlightEmptyGrass = true;
      this.finishLevel(1);
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      this.session.speech = { mood: 'error', text: `Subtract your planted area (${48 - exp} m²) from 48 m² total!` };
      DreamWorld.refreshWorld();
    }
  },

  l2HTML(ses, b) {
    const beds = ses.garden.items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed').length;
    const exp = DreamGeometry.squareArea(b.length);
    const expP = DreamGeometry.squarePerimeter(b.length);
    const done = (DreamWorld.state.completedLevels || []).includes(2) && ses.areaSolved && beds >= 2 && ses.fenceBuilt;
    return `
      <p class="dg-sign-story">"🌸 Design a square flower garden: find its Area &amp; wooden Fence Perimeter!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip done">✅ Square Side = ${b.length} m (${b.length}×${b.breadth})</div>
        <div class="dg-task-chip ${ses.areaSolved ? 'done' : ''}">${ses.areaSolved ? `✅ Square Area = ${exp} m²` : '2. Find Square Area (Side × Side)'}</div>
        <div class="dg-task-chip ${beds >= 2 ? 'done' : ''}">${beds >= 2 ? '✅' : '3.'} Plant 2 Flower Beds (${beds}/2 beds)</div>
        <div class="dg-task-chip ${ses.fenceBuilt ? 'done' : ''}">${ses.fenceBuilt ? `✅ Square Fence = ${expP} m` : '4. Fence Perimeter (4 × Side)'}</div>
      </div>
      ${!ses.areaSolved ? `
        <div class="dg-sign-prompt">
          <div style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:5px;">
            ${[4, 5, 6, 7].map(s => `<button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.setL2(${s})">${s}×${s}</button>`).join('')}
          </div>
          <strong>Area of ${b.length} m × ${b.length} m square:</strong>
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m²" step="any" onkeydown="if(event.key==='Enter')DreamMissions.checkL2(${exp})">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL2(${exp})">Check</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(2,'a')">💡</button>
          </div>
        </div>
      ` : beds < 2 ? `
        <div class="dg-sign-prompt">
          Lovely! Place <strong>${2 - beds} more Flower Bed${2 - beds > 1 ? 's' : ''}</strong> onto your ${b.length}×${b.length} square lawn!
          <div style="margin-top:6px;">
            <button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamMissions.pickTool('flower_bed_small')">🌷 Pick Flower Bed (2×2)</button>
          </div>
        </div>
      ` : !ses.fenceBuilt ? `
        <div class="dg-sign-prompt">
          <strong>Build border fence around your ${b.length} m square!</strong><br>
          Perimeter = 4 × Side (or ${b.length} + ${b.length} + ${b.length} + ${b.length})
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m" step="any" onkeydown="if(event.key==='Enter')DreamMissions.checkL2Peri(${expP})">
            <button class="dg-btn-gold dg-btn-sm" onclick="DreamMissions.checkL2Peri(${expP})">Fence &amp; Finish! 🪵</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(2,'p')">💡</button>
          </div>
        </div>
      ` : this.nextBtnHTML(2, done)}
    `;
  },

  setL2(s) {
    this.session.garden = { length: s, breadth: s, items: [] };
    this.session.areaSolved = false;
    this.session.fenceBuilt = false;
    this.session.fencedEdges = [];
    this.session.speech = { mood: 'normal', text: `Square set to ${s} m × ${s} m! Why Side × Side? Both Length & Breadth are ${s} m!` };
    DreamRewards.playPlace();
    DreamWorld.refreshWorld();
  },

  checkL2(exp) {
    const v = Number(document.getElementById('dgAns')?.value);
    if (DreamGeometry.nearlyEqual(v, exp)) {
      this.session.areaSolved = true;
      this.session.speech = { mood: 'normal', text: `🌸 Spot on! ${this.session.garden.length} × ${this.session.garden.length} = ${exp} m²! Plant 2 flower beds from the highlighted shelf!` };
      DreamRewards.playCoin();
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      this.session.speech = { mood: 'error', text: `Careful! A square has equal sides, so multiply ${this.session.garden.length} × ${this.session.garden.length} (4 × Side is Perimeter!).` };
    }
    DreamWorld.refreshWorld();
  },

  checkL2Peri(expP) {
    const v = Number(document.getElementById('dgAns')?.value);
    const s = this.session.garden.length;
    if (DreamGeometry.nearlyEqual(v, expP)) {
      this.session.fenceBuilt = true;
      this.session.fencedEdges = ['top', 'right', 'bottom', 'left'];
      this.finishLevel(2);
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      this.session.speech = {
        mood: 'error',
        text: `Walk around all 4 equal ${s} m sides: 4 × ${s} m = ${s} + ${s} + ${s} + ${s}!`
      };
      DreamWorld.refreshWorld();
    }
  },

  l3HTML(ses) {
    const tri = ses.garden.items.find(i => i.id === 'flower_bed_tri');
    const tB = ses.triTargetB || 6;
    const tH = ses.triTargetH || 4;
    const slant = ses.triSlant || 5;
    const sizedOk = !!(tri && tri.w === tB && tri.h === tH);
    const expArea = tri ? DreamGeometry.triangleArea(tri.w, tri.h) : 0;
    const expPeri = tB + slant + slant;

    return `
      <p class="dg-sign-story">"🔺 Design a custom ${tB} m × ${tH} m Triangular Bed — find its Area &amp; wooden Edging Perimeter!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip ${sizedOk ? 'done' : ''}">${sizedOk ? `✅ Triangle Ready (${tB}m × ${tH}m)` : tri ? `1. Resize Bed to ${tB}m × ${tH}m (now ${tri.w}×${tri.h})` : `1. Place & Size Bed (${tB}m × ${tH}m)`}</div>
        <div class="dg-task-chip ${ses.triSolved ? 'done' : ''}">${ses.triSolved ? `✅ Triangle Area = ${expArea} m²` : '2. Find Area (½ × Base × Height)'}</div>
        <div class="dg-task-chip ${ses.triPeriSolved ? 'done' : ''}">${ses.triPeriSolved ? `✅ Triangle Fence = ${expPeri} m` : '3. Find Triangle Perimeter (m)'}</div>
      </div>
      ${!tri ? `
        <button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamWorld.quickPlace('flower_bed_tri')">🔺 Place Triangular Bed</button>
      ` : !sizedOk ? `
        <div class="dg-sign-prompt">
          <strong>Expand triangle to Base = ${tB} m, Height = ${tH} m!</strong><br>
          Use B &amp; H inputs in Selected Object below or click:
          <div style="margin-top:6px;">
            <button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamMissions.resizeM3Target()">📐 Resize to ${tB}m × ${tH}m</button>
          </div>
        </div>
      ` : !ses.triSolved ? `
        <div class="dg-sign-prompt">
          <strong>Base = ${tri.w} m, Height = ${tri.h} m</strong><br>
          Triangle fills half of the ${tri.w}×${tri.h} dashed box!
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="Area m²" step="any" onkeydown="if(event.key==='Enter')DreamMissions.checkL3Area(${expArea}, ${tri.w * tri.h})">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL3Area(${expArea}, ${tri.w * tri.h})">Check</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(3,'t')">💡</button>
          </div>
        </div>
      ` : !ses.triPeriSolved ? `
        <div class="dg-sign-prompt">
          <strong>Now edge the 3 sides with wood!</strong><br>
          Sides: <strong>${slant} m</strong> + <strong>${slant} m</strong> + Base <strong>${tB} m</strong>
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="Fence m" step="any" onkeydown="if(event.key==='Enter')DreamMissions.checkL3Peri(${expPeri})">
            <button class="dg-btn-gold dg-btn-sm" onclick="DreamMissions.checkL3Peri(${expPeri})">Fence &amp; Finish! 🪵</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(3,'p')">💡</button>
          </div>
        </div>
      ` : this.nextBtnHTML(3, true)}
    `;
  },

  resizeM3Target() {
    const ses = this.session;
    const tri = ses?.garden.items.find(i => i.id === 'flower_bed_tri');
    if (!tri) return;
    DreamWorld.resizeTri(tri.uid, ses.triTargetB, ses.triTargetH);
  },

  checkL3Area(exp, fullRect) {
    const v = Number(document.getElementById('dgAns')?.value);
    const tri = this.session.garden.items.find(i => i.id === 'flower_bed_tri');
    if (DreamGeometry.nearlyEqual(v, exp)) {
      this.session.triSolved = true;
      DreamRewards.playCoin();
      this.session.speech = {
        mood: 'normal',
        text: `🎉 Half of ${fullRect} = ${exp} m²! Now look at the 3 triangle sides (${this.session.triSlant}m, ${this.session.triSlant}m, ${tri ? tri.w : this.session.triTargetB}m) to find Perimeter!`
      };
      DreamWorld.refreshWorld();
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      const txt = DreamGeometry.nearlyEqual(v, fullRect)
        ? `${fullRect} m² is the WHOLE dashed rectangle! Divide by 2 because the triangle covers half of it!`
        : `Use ½ × Base × Height!`;
      this.session.speech = { mood: 'error', text: txt };
      DreamWorld.refreshWorld();
    }
  },

  checkL3Peri(expPeri) {
    const v = Number(document.getElementById('dgAns')?.value);
    const slant = this.session.triSlant || 5;
    const tB = this.session.triTargetB || 6;
    if (DreamGeometry.nearlyEqual(v, expPeri)) {
      this.session.triPeriSolved = true;
      this.finishLevel(3);
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      this.session.speech = {
        mood: 'error',
        text: `Add all 3 outer sides of the triangle: ${slant} + ${slant} + ${tB}!`
      };
      DreamWorld.refreshWorld();
    }
  },

  l4HTML(ses, b) {
    const expP = b.perimeter;
    return `
      <p class="dg-sign-story">"🪵 Let's protect our flowers with a wooden fence around the outside boundary!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip done">✅ Lawn Size: ${b.length} m × ${b.breadth} m</div>
        <div class="dg-task-chip ${ses.fenceBuilt ? 'done' : ''}">${ses.fenceBuilt ? '✅' : '2.'} Total boundary fence (m)</div>
      </div>
      ${!ses.fenceBuilt ? `
        <div class="dg-sign-prompt">
          Perimeter walks all 4 outer sides in metres (<code>m</code>): 2 × (${b.length} + ${b.breadth}).
          <div class="dg-inline-form">
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.traceSides()">🔦 Trace Edges</button>
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m" step="any" onkeydown="if(event.key==='Enter')DreamMissions.checkL4(${expP})">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL4(${expP})">Build 🪵</button>
          </div>
        </div>
      ` : this.nextBtnHTML(4, true)}
    `;
  },

  traceSides() {
    this.session.speech = { mood: 'normal', text: '🔦 Watch the 4 sides glow! Add Top + Right + Bottom + Left (2 × (8 + 5))!' };
    DreamWorld.renderMascot();
    ['top', 'right', 'bottom', 'left'].forEach((e, idx) => {
      setTimeout(() => {
        if (!this.session) return;
        this.session.highlightEdge = e;
        DreamRewards.playFence();
        DreamWorld.refreshLawn();
        if (idx === 3) {
          setTimeout(() => {
            if (!this.session) return;
            this.session.highlightEdge = 'ALL';
            DreamWorld.refreshLawn();
          }, 380);
        }
      }, idx * 340);
    });
  },

  checkL4(expP) {
    const v = Number(document.getElementById('dgAns')?.value);
    const b = DreamGardenWorld.getStats(this.session.garden);
    if (DreamGeometry.nearlyEqual(v, expP)) {
      this.session.highlightEdge = null;
      ['top', 'right', 'bottom', 'left'].forEach((e, idx) => {
        setTimeout(() => {
          this.session.fencedEdges.push(e);
          DreamRewards.playFence();
          DreamWorld.refreshLawn();
          if (idx === 3) {
            this.session.fenceBuilt = true;
            this.finishLevel(4);
          }
        }, idx * 220);
      });
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      const half = b.length + b.breadth;
      const txt = DreamGeometry.nearlyEqual(v, half)
        ? `${half} m only fences TWO sides! Walk all four edges: 2 × (${b.length} + ${b.breadth})!`
        : `Add every outer side: ${b.length} + ${b.breadth} + ${b.length} + ${b.breadth}!`;
      this.session.speech = { mood: 'error', text: txt };
      DreamWorld.refreshWorld();
    }
  },

  l5HTML(ses, b) {
    const items = ses.garden.items || [];
    const hasPond = items.some(i => i.id === 'pond' || i.id === 'lotus_pond');
    const hasBench = items.some(i => i.id === 'bench');
    const hasPath = items.some(i => i.id === 'path' || i.id === 'path_tile');
    const fbArea = items.filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed').reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
    const lawnOk = b.remainingArea >= 20;
    const ready = hasPond && hasBench && hasPath && fbArea >= 18 && lawnOk;

    const missingParts = [];
    if (!hasPond) missingParts.push('💧 Pond');
    if (!hasBench) missingParts.push('🪑 Bench');
    if (!hasPath) missingParts.push('🪨 Path');
    if (fbArea < 18) missingParts.push(`🌸 ${18 - fbArea} m² Flower Beds`);

    return `
      <p class="dg-sign-story">"🏆 Final Park (10 m × 7 m = 70 m²)! Click any missing item below to place it!"</p>
      <div class="dg-req-grid">
        <button class="dg-req-btn ${hasPond ? 'done' : ''}" onclick="${hasPond ? '' : "DreamMissions.pickTool('pond')"}">${hasPond ? '✅' : '💧'} Pond</button>
        <button class="dg-req-btn ${hasBench ? 'done' : ''}" onclick="${hasBench ? '' : "DreamMissions.pickTool('bench')"}">${hasBench ? '✅' : '🪑'} Bench</button>
        <button class="dg-req-btn ${hasPath ? 'done' : ''}" onclick="${hasPath ? '' : "DreamMissions.pickTool('path')"}">${hasPath ? '✅' : '🪨'} Path</button>
        <button class="dg-req-btn ${fbArea >= 18 ? 'done' : ''}" onclick="${fbArea >= 18 ? '' : "DreamMissions.pickTool('flower_bed_large')"}">${fbArea >= 18 ? '✅' : '🌸'} Beds ${fbArea}/18m²</button>
      </div>
      <div class="dg-sign-tasks" style="margin-bottom:6px;">
        <div class="dg-task-chip ${lawnOk ? 'done' : ''}">${lawnOk ? '✅' : '⚠️'} Keep ≥ 20 m² free grass ${ready && !ses.fenceBuilt ? '(goal met!)' : `(${b.remainingArea} m² free)`}</div>
      </div>
      ${!lawnOk ? `
        <div class="dg-sign-prompt" style="border-color:#e11d48;">
          <strong>Too full! (${b.remainingArea} m² free &lt; 20 m²)</strong><br>
          Tap an item on the lawn and press <strong>🗑 Remove</strong> to free space!
        </div>
      ` : !ready ? `
        <div class="dg-sign-prompt">
          <strong>Still needed:</strong> ${missingParts.join(', ')}<br>
          Click any item button above or drag <strong>✨ Need</strong> cards below onto open grass!
        </div>
      ` : !ses.fenceBuilt ? `
        <div class="dg-sign-prompt">
          <strong>🎉 All items placed! Solve final two totals:</strong>
          <div style="font-size:0.74rem; margin-top:3px; color:#14532d;">
            1) Free Grass = 70 − ${b.occupiedArea} (m²)<br>
            2) Fence Perimeter = 2 × (10 + 7) (m)
          </div>
          <div class="dg-inline-form">
            <input type="number" id="dgAnsRem" class="dg-wood-input" placeholder="Grass m²" step="any" onkeydown="if(event.key==='Enter')document.getElementById('dgAnsPeri')?.focus()">
            <input type="number" id="dgAnsPeri" class="dg-wood-input" placeholder="Fence m" step="any" onkeydown="if(event.key==='Enter')DreamMissions.checkL5(${b.remainingArea}, ${b.perimeter})">
          </div>
          <div class="dg-inline-form">
            <button class="dg-btn-gold dg-btn-sm" style="flex:1;" onclick="DreamMissions.checkL5(${b.remainingArea}, ${b.perimeter})">Complete Park! 🏆</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(5,'a')">💡</button>
          </div>
        </div>
      ` : this.nextBtnHTML(5, true)}
    `;
  },

  checkL5(expRem, expPeri) {
    const r = Number(document.getElementById('dgAnsRem')?.value);
    const p = Number(document.getElementById('dgAnsPeri')?.value);
    const okR = DreamGeometry.nearlyEqual(r, expRem);
    const okP = DreamGeometry.nearlyEqual(p, expPeri);
    if (okR && okP) {
      this.session.fenceBuilt = true;
      this.session.fencedEdges = ['top', 'right', 'bottom', 'left'];
      this.finishLevel(5);
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      this.session.speech = {
        mood: 'error',
        text: !okR ? `Try subtracting planted space from 70 m²: 70 − ${70 - expRem}!` : `Walk around all 4 edges: 2 × (10 + 7)!`
      };
      DreamWorld.refreshWorld();
    }
  },

  hint(lvl, k) {
    const b = this.session ? DreamGardenWorld.getStats(this.session.garden) : null;
    const ses = this.session;
    const map = {
      '1_a': 'Count 6 rows of 8 grass squares: 8 × 6!',
      '1_r': `Subtract planted squares from 48 m²: 48 − ${b ? b.occupiedArea : 12}!`,
      '2_a': `Both sides are ${ses.garden.length} m — multiply ${ses.garden.length} × ${ses.garden.length}!`,
      '2_p': `All 4 sides of the square are ${ses.garden.length} m — add 4 × ${ses.garden.length}!`,
      '3_t': 'Multiply Base × Height first, then halve it (÷ 2)!',
      '3_p': `Add the 3 outer sides of the triangle: ${ses.triSlant || 5} + ${ses.triSlant || 5} + ${ses.triTargetB || 6}!`,
      '5_a': `Free Grass = 70 − ${b ? b.occupiedArea : 0} m², Perimeter = 2 × (10 + 7)!`
    };
    this.session.speech = { mood: 'hint', text: '💡 ' + (map[`${lvl}_${k}`] || 'Look at the grass squares!') };
    DreamWorld.refreshWorld();
  },

  finishLevel(num) {
    const st = DreamWorld.state;
    const meta = this.LEVELS.find(l => l.num === num);
    const stars = this.session.mistakes === 0 ? 3 : (this.session.mistakes <= 2 ? 2 : 1);
    const fresh = !st.completedLevels.includes(num);

    if (fresh) st.completedLevels.push(num);
    st.levelStars[num] = Math.max(st.levelStars[num] || 0, stars);
    if (num < 5 && st.unlockedLevel <= num) st.unlockedLevel = num + 1;
    if (num === 5) st.creativeUnlocked = true;

    const gain = fresh ? meta.coins + stars * 5 : 10;
    st.coins += gain;
    const newB = DreamRewards.evaluateBadges(st);
    DreamStorage.save(st);

    this.session.celebrateBlooms = true;
    this.session.speech = {
      mood: 'normal',
      text: `🎉 Hooray! Level ${num} Complete! ${'⭐'.repeat(stars)} +${gain} Coins!${newB.length ? ` 🏅 Badge: ${newB.map(b => b.title).join(', ')}!` : ''}`
    };

    DreamRewards.playSuccess();
    DreamRewards.celebratePetals();
    DreamWorld.refreshWorld();
  },

  nextBtnHTML(lvl) {
    return lvl < 5
      ? `<button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamWorld.startLevel(${lvl + 1})">Next Mission: Level ${lvl + 1} &rarr;</button>`
      : `<button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamWorld.openCreative()">🎨 Enter Creative Mode &rarr;</button>`;
  }
};

window.DreamMissions = DreamMissions;
