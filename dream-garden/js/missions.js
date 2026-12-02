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
        speech: { mood: 'normal', text: '🌸 A square has 4 equal sides! Pick a side size and calculate its space.' }
      };
    }
    if (levelNum === 3) {
      return {
        ...base,
        garden: {
          length: 8, breadth: 6,
          items: [
            { uid: 'm3_t', id: 'tree', x: 0, y: 0, w: 1, h: 1 },
            { uid: 'm3_b', id: 'bench', x: 6, y: 0, w: 2, h: 1 }
          ]
        },
        triSolved: false,
        speech: { mood: 'normal', text: '🔺 Plant a Triangular Bed from the bottom shelf and peek inside the dashed rectangle!' }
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
          <button class="dg-btn-cream dg-btn-sm" onclick="DreamWorld.toggleSignboard()" title="Hide signboard">➖ Hide</button>
        </div>
        <h4 class="dg-sign-title">${meta.title}</h4>
        ${inner}
      </aside>
    `;
  },

  l1HTML(ses, b) {
    const dimsOk = (b.length === 8 && b.breadth === 6);
    const flowerArea = ses.garden.items
      .filter(i => DreamCatalog.ITEMS[i.id]?.cat === 'flower_bed')
      .reduce((s, i) => s + DreamCatalog.areaOf(i), 0);
    const done = (DreamWorld.state.completedLevels || []).includes(1) && ses.remSolved;

    return `
      <p class="dg-sign-story">"🌻 Welcome, Garden Designer! Your first mission is to create an 8 m × 6 m garden!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip ${dimsOk ? 'done' : ''}">${dimsOk ? '✅' : '1.'} Expand lawn to 8 m × 6 m</div>
        <div class="dg-task-chip ${ses.areaSolved ? 'done' : ''}">${ses.areaSolved ? '✅' : '2.'} Find total grass squares (m²)</div>
        <div class="dg-task-chip ${flowerArea >= 12 ? 'done' : ''}">${flowerArea >= 12 ? '✅' : '3.'} Plant Flower Beds = 12 m² (${flowerArea} m² / 12 m²)</div>
        <div class="dg-task-chip ${ses.remSolved ? 'done' : ''}">${ses.remSolved ? '✅' : '4.'} Remaining grass space (m²)</div>
      </div>
      ${!dimsOk ? `
        <button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamMissions.snapL1()">✨ Grow 8 m × 6 m Lawn</button>
      ` : !ses.areaSolved ? `
        <div class="dg-sign-prompt">
          <strong>How many 1 m² grass squares cover 8 m × 6 m?</strong>
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m²" step="any">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL1Area()">Check</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(1,'a')">💡</button>
          </div>
        </div>
      ` : flowerArea < 12 ? `
        <div class="dg-sign-prompt">
          <strong>Cover 12 m² of your 48 m² lawn with flowers</strong> (leaving 36 m² grass):<br>
          Drag or tap <strong>1 Grand Bed (12 m²)</strong>, <strong>2 Large Beds (6 m²)</strong>, or <strong>3 Small Beds (4 m²)</strong> onto the grass!
        </div>
      ` : !ses.remSolved ? `
        <div class="dg-sign-prompt">
          <strong>${b.totalArea} m² total − ${b.occupiedArea} m² planted = ? remaining grass</strong>
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m²" step="any">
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
    const done = (DreamWorld.state.completedLevels || []).includes(2) && ses.areaSolved && beds >= 2;
    const exp = DreamGeometry.squareArea(b.length);
    return `
      <p class="dg-sign-story">"🌸 Let’s design a balanced square flower garden!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip done">✅ Square: ${b.length} m × ${b.breadth} m</div>
        <div class="dg-task-chip ${ses.areaSolved ? 'done' : ''}">${ses.areaSolved ? '✅' : '2.'} Square Area = Side × Side</div>
        <div class="dg-task-chip ${beds >= 2 ? 'done' : ''}">${beds >= 2 ? '✅' : '3.'} Plant 2 Flower Beds (${beds}/2 beds)</div>
      </div>
      ${!ses.areaSolved ? `
        <div class="dg-sign-prompt">
          <div style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:5px;">
            ${[4, 5, 6, 7].map(s => `<button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.setL2(${s})">${s}×${s}</button>`).join('')}
          </div>
          <strong>Area of ${b.length} m × ${b.length} m square:</strong>
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m²" step="any">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL2(${exp})">Check</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(2,'a')">💡</button>
          </div>
        </div>
      ` : beds < 2 ? `
        <div class="dg-sign-prompt">Lovely! Now place <strong>2 Flower Beds</strong> onto your square grass lawn!</div>
      ` : !done ? `
        <button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamMissions.finishLevel(2)">🌸 Bloom Garden &amp; Finish!</button>
      ` : this.nextBtnHTML(2, true)}
    `;
  },

  setL2(s) {
    this.session.garden = { length: s, breadth: s, items: [] };
    this.session.areaSolved = false;
    this.session.speech = { mood: 'normal', text: `Square set to ${s} m × ${s} m! Why Side × Side? Both Length & Breadth are ${s} m!` };
    DreamRewards.playPlace();
    DreamWorld.refreshWorld();
  },

  checkL2(exp) {
    const v = Number(document.getElementById('dgAns')?.value);
    if (DreamGeometry.nearlyEqual(v, exp)) {
      this.session.areaSolved = true;
      this.session.speech = { mood: 'normal', text: `🌸 Spot on! ${this.session.garden.length} × ${this.session.garden.length} = ${exp} m²! Plant 2 flower beds!` };
      DreamRewards.playCoin();
    } else {
      this.session.mistakes++;
      DreamRewards.playError();
      this.session.speech = { mood: 'error', text: `Careful! A square has equal sides, so multiply ${this.session.garden.length} × ${this.session.garden.length} (4 × Side is Perimeter!).` };
    }
    DreamWorld.refreshWorld();
  },

  l3HTML(ses) {
    const tri = ses.garden.items.find(i => i.id === 'flower_bed_tri');
    const exp = tri ? DreamGeometry.triangleArea(tri.w, tri.h) : 0;
    return `
      <p class="dg-sign-story">"🔺 Plant a colorful triangular flower bed and discover its half-rectangle secret!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip ${tri ? 'done' : ''}">${tri ? '✅' : '1.'} Place Triangular Bed (🔺)</div>
        <div class="dg-task-chip ${ses.triSolved ? 'done' : ''}">${ses.triSolved ? '✅' : '2.'} Find Area (½ × Base × Height)</div>
      </div>
      ${!tri ? `
        <button class="dg-btn-gold dg-btn-sm" style="width:100%;" onclick="DreamWorld.quickPlace('flower_bed_tri')">🔺 Place Triangular Bed</button>
      ` : !ses.triSolved ? `
        <div class="dg-sign-prompt">
          <strong>Base = ${tri.w} m, 90° Height = ${tri.h} m</strong><br>
          Look! The triangle fills half of the ${tri.w}×${tri.h} dashed box.
          <div class="dg-inline-form">
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m²" step="any">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL3(${exp}, ${tri.w * tri.h})">Finish!</button>
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.hint(3,'t')">💡</button>
          </div>
        </div>
      ` : this.nextBtnHTML(3, true)}
    `;
  },

  checkL3(exp, fullRect) {
    const v = Number(document.getElementById('dgAns')?.value);
    if (DreamGeometry.nearlyEqual(v, exp)) {
      this.session.triSolved = true;
      this.finishLevel(3);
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

  l4HTML(ses, b) {
    const expP = b.perimeter;
    return `
      <p class="dg-sign-story">"🪵 Let's protect our flowers with a wooden fence around the outside boundary!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip done">✅ Lawn Size: ${b.length} m × ${b.breadth} m</div>
        <div class="dg-task-chip ${ses.fenceBuilt ? 'done' : ''}">${ses.fenceBuilt ? '✅' : '2.'} Calculate total fencing (m)</div>
      </div>
      ${!ses.fenceBuilt ? `
        <div class="dg-sign-prompt">
          Perimeter walks the outer border in metres (<code>m</code>): 2 × (${b.length} + ${b.breadth}).
          <div class="dg-inline-form">
            <button class="dg-btn-cream dg-btn-sm" onclick="DreamMissions.traceSides()">🔦 Trace Edges</button>
            <input type="number" id="dgAns" class="dg-wood-input" placeholder="m" step="any">
            <button class="dg-btn-sm" onclick="DreamMissions.checkL4(${expP})">Build 🪵</button>
          </div>
        </div>
      ` : this.nextBtnHTML(4, true)}
    `;
  },

  traceSides() {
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

    return `
      <p class="dg-sign-story">"🏆 Final Master Park (10 m × 7 m = 70 m²)! Combine Area &amp; Perimeter!"</p>
      <div class="dg-sign-tasks">
        <div class="dg-task-chip ${hasPond ? 'done' : ''}">${hasPond ? '✅' : '○'} Pond (💧) &amp; ${hasBench ? '✅ Bench' : '○ Bench'} &amp; ${hasPath ? '✅ Path' : '○ Path'}</div>
        <div class="dg-task-chip ${fbArea >= 18 ? 'done' : ''}">${fbArea >= 18 ? '✅' : '○'} Flower Beds ≥ 18 m² (${fbArea} m² / 18 m²)</div>
        <div class="dg-task-chip ${lawnOk ? 'done' : ''}">${lawnOk ? '✅' : '⚠️'} Keep ≥ 20 m² grass (${b.remainingArea} m²)</div>
      </div>
      ${!ready ? `
        <div class="dg-sign-prompt">Place your pond, bench, walking path &amp; flower beds from the bottom shelf!</div>
      ` : !ses.fenceBuilt ? `
        <div class="dg-sign-prompt">
          <strong>Enter Remaining Grass (m²) &amp; Perimeter (m):</strong>
          <div class="dg-inline-form">
            <input type="number" id="dgAnsRem" class="dg-wood-input" placeholder="Rem m²" step="any">
            <input type="number" id="dgAnsPeri" class="dg-wood-input" placeholder="Fence m" step="any">
            <button class="dg-btn-gold dg-btn-sm" onclick="DreamMissions.checkL5(${b.remainingArea}, ${b.perimeter})">Complete!</button>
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
        text: !okR ? `Check Remaining Grass: 70 m² − ${70 - expRem} m² planted!` : `Check Fence Perimeter: 2 × (10 + 7)!`
      };
      DreamWorld.refreshWorld();
    }
  },

  hint(lvl, k) {
    const map = {
      '1_a': 'Count 6 rows of 8 grass squares: 8 × 6!',
      '1_r': 'Subtract the planted flower squares from 48 m²!',
      '2_a': `Both sides are ${this.session.garden.length} m — multiply ${this.session.garden.length} × ${this.session.garden.length}!`,
      '3_t': 'Multiply Base × Height first, then halve it (÷ 2)!'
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
