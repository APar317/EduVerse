/**
 * DREAM GARDEN PROJECT — missions.js
 * 1. Interactive Concept Explanation System (All 6 concepts, worked example + quick practice)
 * 2. Advanced Combined Challenges (Challenges A through F)
 */

const DreamMissions = {
  CONCEPTS: {
    area_rect: {
      id: 'area_rect',
      title: 'Concept 1: Area of a Rectangle',
      gameTitle: 'Rectangle Garden',
      badge: 'AREA CONCEPT',
      highlightType: 'Region Inside (Grass Surface)',
      formula: 'Area = Length × Breadth',
      simpleWhy: 'Think of covering a rectangle floor with 1 m × 1 m grass tiles. If one row holds "Length" tiles and there are "Breadth" rows, multiplying Length × Breadth counts every tile cleanly!',
      exampleTitle: 'Worked Example: Length = 5 m, Breadth = 3 m',
      exampleSteps: [
        'Each row has 5 grass squares (Length = 5 m).',
        'There are 3 such rows stacked (Breadth = 3 m).',
        'Total Area = 5 m × 3 m = 15 m² (15 square tiles).'
      ],
      practiceQuestion: 'Quick Practice: A rectangular herb bed is 4 m long and 3 m wide. How many m² of soil surface does it cover?',
      practiceAnswer: 12,
      practiceUnit: 'm²',
      renderSVG() {
        return `
          <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
            <rect x="65" y="45" width="240" height="120" fill="rgba(16, 185, 129, 0.35)" stroke="#10b981" stroke-width="3" rx="6" />
            <!-- Grid lines 5x3 -->
            <line x1="113" y1="45" x2="113" y2="165" stroke="rgba(255,255,255,0.3)" />
            <line x1="161" y1="45" x2="161" y2="165" stroke="rgba(255,255,255,0.3)" />
            <line x1="209" y1="45" x2="209" y2="165" stroke="rgba(255,255,255,0.3)" />
            <line x1="257" y1="45" x2="257" y2="165" stroke="rgba(255,255,255,0.3)" />
            <line x1="65" y1="85" x2="305" y2="85" stroke="rgba(255,255,255,0.3)" />
            <line x1="65" y1="125" x2="305" y2="125" stroke="rgba(255,255,255,0.3)" />
            <text x="185" y="30" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">Length = 5 m</text>
            <text x="48" y="108" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800" transform="rotate(-90 48 108)">Breadth = 3 m</text>
            <text x="185" y="195" text-anchor="middle" fill="#10b981" font-size="13" font-weight="800">Inside Region Highlighted = 15 m²</text>
          </svg>
        `;
      }
    },

    area_square: {
      id: 'area_square',
      title: 'Concept 2: Area of a Square',
      gameTitle: 'Square Garden',
      badge: 'AREA CONCEPT',
      highlightType: 'Equal Grid Inside (Flower Plot)',
      formula: 'Area = Side × Side',
      simpleWhy: 'A square is a rectangle whose Length and Breadth are exactly equal! Since every side has the same length ("Side"), we multiply Side × Side to count all 1 m × 1 m flower squares.',
      exampleTitle: 'Worked Example: Side = 4 m',
      exampleSteps: [
        'Length = 4 m and Breadth = 4 m (all sides equal).',
        'There are 4 rows of 4 flower squares each.',
        'Total Area = 4 m × 4 m = 16 m².'
      ],
      practiceQuestion: 'Quick Practice: A square flower patch has Side = 3 m. What is its Area?',
      practiceAnswer: 9,
      practiceUnit: 'm²',
      renderSVG() {
        return `
          <svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg">
            <rect x="95" y="40" width="144" height="144" fill="rgba(16, 185, 129, 0.35)" stroke="#f59e0b" stroke-width="3" rx="6" />
            <line x1="131" y1="40" x2="131" y2="184" stroke="rgba(255,255,255,0.3)" />
            <line x1="167" y1="40" x2="167" y2="184" stroke="rgba(255,255,255,0.3)" />
            <line x1="203" y1="40" x2="203" y2="184" stroke="rgba(255,255,255,0.3)" />
            <line x1="95" y1="76" x2="239" y2="76" stroke="rgba(255,255,255,0.3)" />
            <line x1="95" y1="112" x2="239" y2="112" stroke="rgba(255,255,255,0.3)" />
            <line x1="95" y1="148" x2="239" y2="148" stroke="rgba(255,255,255,0.3)" />
            <text x="167" y="26" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">Side = 4 m</text>
            <text x="78" y="114" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800" transform="rotate(-90 78 114)">Side = 4 m</text>
            <text x="167" y="210" text-anchor="middle" fill="#10b981" font-size="13" font-weight="800">4 × 4 = 16 unit squares (m²)</text>
          </svg>
        `;
      }
    },

    area_tri: {
      id: 'area_tri',
      title: 'Concept 3: Area of a Triangle',
      gameTitle: 'Triangular Flower Bed',
      badge: 'AREA CONCEPT',
      highlightType: 'Half (½) of a Rectangle',
      formula: 'Area = ½ × Base × Height',
      simpleWhy: 'Draw a rectangle around the triangle using its Base and Perpendicular Height (90° straight up, NOT the slanted side!). Two identical copies of your triangle fit perfectly inside that rectangle, so one triangle is always HALF (÷ 2) of Base × Height!',
      exampleTitle: 'Worked Example: Base = 8 m, Perpendicular Height = 4 m',
      exampleSteps: [
        'Full Rectangle Area = 8 m × 4 m = 32 m².',
        'Triangle covers half the rectangle.',
        'Triangle Area = ½ × 8 × 4 = 16 m².'
      ],
      practiceQuestion: 'Quick Practice: A triangle has Base = 6 m and Perpendicular Height = 4 m. What is its Area?',
      practiceAnswer: 12,
      practiceUnit: 'm²',
      renderSVG() {
        return `
          <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="38" width="240" height="120" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6,4" />
            <polygon points="60,158 300,158 180,38" fill="rgba(16, 185, 129, 0.45)" stroke="#10b981" stroke-width="3" />
            <line x1="180" y1="38" x2="180" y2="158" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5,4" />
            <polyline points="180,146 192,146 192,158" fill="none" stroke="#f59e0b" stroke-width="2" />
            <text x="198" y="102" fill="#f59e0b" font-size="13" font-weight="800">Height = 4 m (90°)</text>
            <text x="180" y="182" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">Base = 8 m</text>
            <text x="180" y="206" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="800">Green Triangle = Exactly ½ of Dashed Rectangle!</text>
          </svg>
        `;
      }
    },

    peri_rect: {
      id: 'peri_rect',
      title: 'Concept 4: Perimeter of a Rectangle',
      gameTitle: 'Rectangle Fence Builder',
      badge: 'PERIMETER CONCEPT',
      highlightType: 'Outer Boundary Only (Fence)',
      formula: 'Perimeter = 2 × (Length + Breadth)',
      simpleWhy: 'Perimeter means "distance around the outside boundary". To fence a rectangle, you fence Top (Length) + Right (Breadth) + Bottom (Length) + Left (Breadth). Because Length appears twice and Breadth appears twice, we simplify to 2 × (Length + Breadth)!',
      exampleTitle: 'Worked Example: Length = 6 m, Breadth = 4 m',
      exampleSteps: [
        'Add all 4 outer sides: 6 + 4 + 6 + 4 = 20 m.',
        'Or use shortcut: 2 × (6 + 4) = 2 × 10 = 20 m.'
      ],
      practiceQuestion: 'Quick Practice: How much fencing is needed around a rectangle of Length 5 m and Breadth 2 m?',
      practiceAnswer: 14,
      practiceUnit: 'm',
      renderSVG() {
        return `
          <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
            <rect x="70" y="48" width="220" height="120" fill="rgba(16, 185, 129, 0.14)" stroke="#f59e0b" stroke-width="6" rx="4" />
            <text x="180" y="34" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="800">Length = 6 m</text>
            <text x="180" y="190" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="800">Length = 6 m</text>
            <text x="315" y="112" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">4 m</text>
            <text x="45" y="112" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">4 m</text>
            <text x="180" y="113" text-anchor="middle" fill="#cbd5e1" font-size="13" font-weight="700">Outer Orange Fence = 20 m</text>
          </svg>
        `;
      }
    },

    peri_square: {
      id: 'peri_square',
      title: 'Concept 5: Perimeter of a Square',
      gameTitle: 'Square Boundary Challenge',
      badge: 'PERIMETER CONCEPT',
      highlightType: '4 Equal Outer Sides',
      formula: 'Perimeter = 4 × Side',
      simpleWhy: 'Every side of a square has the exact same length. Walking around all four boundaries means adding Side + Side + Side + Side — which is just 4 times one side!',
      exampleTitle: 'Worked Example: Side = 5 m',
      exampleSteps: [
        'Add all 4 equal sides: 5 + 5 + 5 + 5 = 20 m.',
        'Using shortcut: 4 × 5 = 20 m.'
      ],
      practiceQuestion: 'Quick Practice: What is the perimeter of a square flower bed with each side 6 m?',
      practiceAnswer: 24,
      practiceUnit: 'm',
      renderSVG() {
        return `
          <svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
            <rect x="105" y="44" width="130" height="130" fill="rgba(16,185,129,0.14)" stroke="#f59e0b" stroke-width="6" rx="4" />
            <text x="170" y="30" text-anchor="middle" fill="#fbbf24" font-size="13.5" font-weight="800">5 m</text>
            <text x="256" y="114" text-anchor="middle" fill="#fbbf24" font-size="13.5" font-weight="800">5 m</text>
            <text x="170" y="196" text-anchor="middle" fill="#fbbf24" font-size="13.5" font-weight="800">5 m</text>
            <text x="82" y="114" text-anchor="middle" fill="#fbbf24" font-size="13.5" font-weight="800">5 m</text>
            <text x="170" y="114" text-anchor="middle" fill="#cbd5e1" font-size="13" font-weight="700">4 × 5 = 20 m</text>
          </svg>
        `;
      }
    },

    peri_tri: {
      id: 'peri_tri',
      title: 'Concept 6: Perimeter of a Triangle',
      gameTitle: 'Triangle Fence Mission',
      badge: 'PERIMETER CONCEPT',
      highlightType: 'Sum of 3 Outer Edges',
      formula: 'Perimeter = Side A + Side B + Side C',
      simpleWhy: 'Triangles can have three different side lengths! So you always add Side A + Side B + Side C to get the full fencing around it. Only use 3 × Side when ALL three sides are equal (an equilateral triangle)!',
      exampleTitle: 'Worked Example: Side A = 5 m, Side B = 5 m, Side C = 6 m',
      exampleSteps: [
        'Fence length = Side A + Side B + Side C.',
        'Total Perimeter = 5 + 5 + 6 = 16 m.'
      ],
      practiceQuestion: 'Quick Practice: A triangular garden has sides 3 m, 4 m and 5 m. How much fencing goes around it?',
      practiceAnswer: 12,
      practiceUnit: 'm',
      renderSVG() {
        return `
          <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
            <polygon points="85,168 275,168 180,45" fill="rgba(16,185,129,0.14)" stroke="#f59e0b" stroke-width="6" stroke-linejoin="round" />
            <text x="115" y="96" fill="#fbbf24" font-size="13.5" font-weight="800">Side A = 5 m</text>
            <text x="242" y="96" fill="#fbbf24" font-size="13.5" font-weight="800">Side B = 5 m</text>
            <text x="180" y="192" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">Side C = 6 m</text>
          </svg>
        `;
      }
    }
  },

  renderConceptLesson(gameId, container, fromInGame = false) {
    const c = this.CONCEPTS[gameId];
    if (!c) return;

    container.innerHTML = `
      <div class="dg-game-topbar">
        <div class="dg-game-topbar-left">
          <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.showDashboard()">&larr; Dashboard</button>
          <span class="dg-diff-badge">${c.badge} • LEARN FIRST</span>
        </div>
        ${fromInGame ? `
          <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamGardenApp.startActualGame('${gameId}')">
            Back to Game &rarr;
          </button>
        ` : ''}
      </div>

      <div class="dg-concept-card dg-animate-fade-up">
        <h2 style="margin:0 0 4px 0; font-size:1.55rem;">${c.title}</h2>
        <p style="margin:0; color:var(--dg-text-muted); font-size:14px;">Understand why the formula works before entering <strong>${c.gameTitle}</strong>!</p>

        <div class="dg-concept-grid">
          <div class="dg-concept-visual-box">
            <span class="dg-diff-badge" style="background:var(--dg-green-soft); color:var(--dg-green);">Highlighted: ${c.highlightType}</span>
            ${c.renderSVG()}
            <div class="dg-formula-highlight dg-formula-flash" style="width:100%;">
              ${c.formula}
            </div>
          </div>

          <div class="dg-concept-steps">
            <div class="dg-concept-block">
              <h4>1. Why Does This Formula Work?</h4>
              <p>${c.simpleWhy}</p>
            </div>

            <div class="dg-concept-block">
              <h4>2. Worked Example — ${c.exampleTitle}</h4>
              <ul style="margin:6px 0 0 18px; padding:0; font-size:13.5px; line-height:1.55;">
                ${c.exampleSteps.map(s => `<li>${s}</li>`).join('')}
              </ul>
            </div>

            <div class="dg-practice-box">
              <strong style="font-size:13.5px; color:var(--dg-amber);">3. Mini Practice Check</strong>
              <p style="margin:6px 0 0 0; font-size:13.5px;">${c.practiceQuestion}</p>
              <div class="dg-practice-row">
                <input type="number" id="dgConceptPracticeInp" class="dg-num-input" style="max-width:120px;" placeholder="Answer" step="any">
                <span class="dg-unit-badge">${c.practiceUnit}</span>
                <button class="dg-btn dg-btn-amber dg-btn-sm" onclick="DreamMissions.checkConceptPractice('${gameId}')">Verify ✓</button>
              </div>
              <div id="dgConceptPracticeFeedback"></div>
            </div>

            <div style="display:flex; justify-content:flex-end; margin-top:6px;">
              <button class="dg-btn dg-btn-primary dg-btn-lg dg-pulse-ready" onclick="DreamGardenApp.startActualGame('${gameId}')">
                Start ${c.gameTitle} 🚀
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  checkConceptPractice(gameId) {
    const c = this.CONCEPTS[gameId];
    const inp = document.getElementById('dgConceptPracticeInp');
    const fb = document.getElementById('dgConceptPracticeFeedback');
    const val = Number(inp ? inp.value : NaN);
    if (!Number.isFinite(val)) {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Enter a number to check!</div>`;
      return;
    }
    if (DreamGeometry.nearlyEqual(val, c.practiceAnswer)) {
      DreamRewards.playSuccess();
      fb.innerHTML = `<div class="dg-feedback-banner success">✅ Great! Answer is ${c.practiceAnswer} ${c.practiceUnit}. You're ready for the game!</div>`;
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Not quite — review the worked example and apply "${c.formula}".</div>`;
    }
  },

  // =========================================================================
  // ADVANCED COMBINED CHALLENGES (A through F)
  // =========================================================================
  activeChallenge: 'A',
  challengeData: {
    A: { l: 5, b: 5 },
    B: { side: 5 },
    C: { base: 8, height: 4 },
    D: { sideA: 6, sideB: 8, sideC: 10 },
    E: { l1: 6, b1: 4, l2: 6, b2: 4 }
  },

  renderCombinedChallenges(container, selectedKey) {
    if (selectedKey) this.activeChallenge = selectedKey;
    const key = this.activeChallenge;
    const chState = DreamGardenApp.state.completedChallenges;
    const tabs = ['A', 'B', 'C', 'D', 'E', 'F'];

    container.innerHTML = `
      <div class="dg-game-topbar">
        <div class="dg-game-topbar-left">
          <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.showDashboard()">&larr; Dashboard</button>
          <span class="dg-diff-badge" style="background:rgba(139,92,246,0.16); color:#a78bfa;">MASTER MISSIONS • CHALLENGES A–F</span>
        </div>
        <button class="dg-btn dg-btn-cyan dg-btn-sm" onclick="DreamGardenApp.openGardenDesigner()">🎨 Open Garden Designer</button>
      </div>

      <div class="dg-challenges-tabs">
        ${tabs.map(t => `
          <button class="dg-ch-tab ${key === t ? 'active' : ''} ${chState[t] ? 'done' : ''}" onclick="DreamMissions.selectChallenge('${t}')">
            <span>Challenge ${t}</span>
            <span style="font-size:11px;">${chState[t] ? '✅ Solved' : '🎯 Open'}</span>
          </button>
        `).join('')}
      </div>

      <div id="dgChallengeBody" class="dg-stage-card"></div>
    `;

    this.renderChallengeBody(document.getElementById('dgChallengeBody'), key);
  },

  selectChallenge(t) {
    this.activeChallenge = t;
    const container = document.getElementById('dgMainStageView');
    if (container) this.renderCombinedChallenges(container, t);
  },

  renderChallengeBody(el, key) {
    if (key === 'A') {
      const { l, b } = this.challengeData.A;
      const area = DreamGeometry.rectangleArea(l, b);
      el.innerHTML = `
        <h3 style="margin-top:0;">Challenge A: Build a 40 m² Rectangular Garden</h3>
        <p style="color:var(--dg-text-muted);">Choose whole-number Length and Breadth values so your rectangular garden has an <strong>exact area of 40 m²</strong>.</p>
        <div class="dg-arena-grid">
          <div class="dg-plot-viewport">${DreamAreaGames.buildRectGridSVG(l, b, new Set())}</div>
          <div>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field"><label>Length (m)</label><input type="number" id="chA_L" class="dg-num-input" min="1" max="40" value="${l}" oninput="DreamMissions.updateChA()"></div>
              <div class="dg-input-field"><label>Breadth (m)</label><input type="number" id="chA_B" class="dg-num-input" min="1" max="40" value="${b}" oninput="DreamMissions.updateChA()"></div>
            </div>
            <div class="dg-math-step" style="margin:14px 0;">Current Area = ${l} m × ${b} m = <strong>${DreamGeometry.formatArea(area)}</strong> (Target: 40 m²)</div>
            <button class="dg-btn dg-btn-primary" onclick="DreamMissions.validateChA()">Validate Challenge A ✓</button>
            <div id="dgChFeedback"></div>
          </div>
        </div>
      `;
    } else if (key === 'B') {
      const { side } = this.challengeData.B;
      const p = DreamGeometry.squarePerimeter(side);
      el.innerHTML = `
        <h3 style="margin-top:0;">Challenge B: Square Garden with Perimeter 28 m</h3>
        <p style="color:var(--dg-text-muted);">Adjust the Side length of this square garden so its outer perimeter equals <strong>exactly 28 m</strong>.</p>
        <div class="dg-arena-grid">
          <div class="dg-plot-viewport">${DreamPerimeterGames.buildSquareFenceSVG(side, new Set(['s1','s2','s3','s4']), null)}</div>
          <div>
            <div class="dg-input-field"><label>Square Side Length (m)</label><input type="number" id="chB_S" class="dg-num-input" min="1" max="15" value="${side}" oninput="DreamMissions.updateChB()"></div>
            <div class="dg-math-step" style="margin:14px 0;">Current Perimeter = 4 × ${side} m = <strong>${DreamGeometry.formatPerimeter(p)}</strong> (Target: 28 m)</div>
            <button class="dg-btn dg-btn-primary" onclick="DreamMissions.validateChB()">Validate Challenge B ✓</button>
            <div id="dgChFeedback"></div>
          </div>
        </div>
      `;
    } else if (key === 'C') {
      const { base, height } = this.challengeData.C;
      const area = DreamGeometry.triangleArea(base, height);
      el.innerHTML = `
        <h3 style="margin-top:0;">Challenge C: Triangular Flower Bed (Base 10 m, Height 6 m)</h3>
        <p style="color:var(--dg-text-muted);">Set Base = <strong>10 m</strong> and Perpendicular Height = <strong>6 m</strong>, then calculate the triangle's area!</p>
        <div class="dg-arena-grid">
          <div class="dg-plot-viewport">${DreamAreaGames.buildTriangleAreaSVG(base, height, 0.5, true)}</div>
          <div>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field"><label>Base (m)</label><input type="number" id="chC_B" class="dg-num-input" min="2" max="14" value="${base}" oninput="DreamMissions.updateChC()"></div>
              <div class="dg-input-field"><label>Perp. Height (m)</label><input type="number" id="chC_H" class="dg-num-input" min="2" max="12" value="${height}" oninput="DreamMissions.updateChC()"></div>
            </div>
            <div class="dg-answer-input-row" style="margin-top:14px;">
              <input type="number" id="chC_Ans" class="dg-num-input" placeholder="Area in m²" step="any">
              <span class="dg-unit-badge">m²</span>
              <button class="dg-btn dg-btn-primary" onclick="DreamMissions.validateChC(${area})">Validate Challenge C ✓</button>
            </div>
            <div id="dgChFeedback"></div>
          </div>
        </div>
      `;
    } else if (key === 'D') {
      const { sideA, sideB, sideC } = this.challengeData.D;
      const p = DreamGeometry.trianglePerimeter(sideA, sideB, sideC);
      el.innerHTML = `
        <h3 style="margin-top:0;">Challenge D: Fencing for Triangle (6 m, 8 m, 10 m)</h3>
        <p style="color:var(--dg-text-muted);">Inspect the triangular garden with sides <strong>6 m, 8 m and 10 m</strong>. Calculate the total fencing required!</p>
        <div class="dg-arena-grid">
          <div class="dg-plot-viewport">${DreamPerimeterGames.buildTriangleFenceSVG(sideA, sideB, sideC, new Set(['A','B','C']), true)}</div>
          <div>
            <div class="dg-math-step" style="margin-bottom:14px;">Sides: Side A = 6 m, Side B = 8 m, Side C = 10 m.<br>Formula: Side A + Side B + Side C</div>
            <div class="dg-answer-input-row">
              <input type="number" id="chD_Ans" class="dg-num-input" placeholder="Perimeter in m" step="any">
              <span class="dg-unit-badge">m</span>
              <button class="dg-btn dg-btn-primary" onclick="DreamMissions.validateChD(${p})">Validate Challenge D ✓</button>
            </div>
            <div id="dgChFeedback"></div>
          </div>
        </div>
      `;
    } else if (key === 'E') {
      const d = this.challengeData.E;
      const p1 = DreamGeometry.rectanglePerimeter(d.l1, d.b1);
      const a1 = DreamGeometry.rectangleArea(d.l1, d.b1);
      const p2 = DreamGeometry.rectanglePerimeter(d.l2, d.b2);
      const a2 = DreamGeometry.rectangleArea(d.l2, d.b2);
      el.innerHTML = `
        <h3 style="margin-top:0;">Challenge E: Same Perimeter, Different Areas!</h3>
        <p style="color:var(--dg-text-muted);">Design TWO different rectangles that have the <strong>EXACT SAME Perimeter</strong>, yet cover <strong>DIFFERENT Areas</strong>! (Hint: Try 6×4 vs 8×2 or 7×3)</p>
        <div class="dg-bonus-grid">
          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">Garden Rectangle 1</h4>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field"><label>L1 (m)</label><input type="number" id="chE_L1" class="dg-num-input" min="1" max="15" value="${d.l1}" oninput="DreamMissions.updateChE()"></div>
              <div class="dg-input-field"><label>B1 (m)</label><input type="number" id="chE_B1" class="dg-num-input" min="1" max="15" value="${d.b1}" oninput="DreamMissions.updateChE()"></div>
            </div>
            <div class="dg-math-step" style="margin-top:10px;">Perimeter 1 = <strong>${p1} m</strong> | Area 1 = <strong>${a1} m²</strong></div>
          </div>
          <div class="dg-panel-section">
            <h4 class="dg-panel-heading">Garden Rectangle 2</h4>
            <div class="dg-dim-controls-grid">
              <div class="dg-input-field"><label>L2 (m)</label><input type="number" id="chE_L2" class="dg-num-input" min="1" max="15" value="${d.l2}" oninput="DreamMissions.updateChE()"></div>
              <div class="dg-input-field"><label>B2 (m)</label><input type="number" id="chE_B2" class="dg-num-input" min="1" max="15" value="${d.b2}" oninput="DreamMissions.updateChE()"></div>
            </div>
            <div class="dg-math-step" style="margin-top:10px;">Perimeter 2 = <strong>${p2} m</strong> | Area 2 = <strong>${a2} m²</strong></div>
          </div>
        </div>
        <button class="dg-btn dg-btn-primary" onclick="DreamMissions.validateChE()">Validate Same Perimeter, Different Area ✓</button>
        <div id="dgChFeedback"></div>
      `;
    } else if (key === 'F') {
      const shapes = (DreamGardenApp.state.gardenDesign && DreamGardenApp.state.gardenDesign.shapes) || [];
      const hasR = shapes.some(s => s.type === 'rectangle');
      const hasS = shapes.some(s => s.type === 'square');
      const hasT = shapes.some(s => s.type === 'triangle');
      el.innerHTML = `
        <h3 style="margin-top:0;">Challenge F: Design a Complete Multi-Shape Dream Garden!</h3>
        <p style="color:var(--dg-text-muted);">Open the <strong>Interactive Garden Designer</strong> and build a garden containing at least: <strong>1 Rectangle</strong>, <strong>1 Square</strong>, and <strong>1 Triangle</strong> without overlaps!</p>
        <div class="dg-math-steps" style="margin:14px 0;">
          <div class="dg-math-step">${hasR ? '✅' : '⬜'} Rectangle Section (${hasR ? 'Included!' : 'Missing'})</div>
          <div class="dg-math-step">${hasS ? '✅' : '⬜'} Square Flower Bed (${hasS ? 'Included!' : 'Missing'})</div>
          <div class="dg-math-step">${hasT ? '✅' : '⬜'} Triangular Flower Bed (${hasT ? 'Included!' : 'Missing'})</div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="dg-btn dg-btn-cyan" onclick="DreamGardenApp.openGardenDesigner()">🎨 Build in Garden Designer</button>
          <button class="dg-btn dg-btn-primary" onclick="DreamMissions.validateChF()">Validate My Dream Garden ✓</button>
        </div>
        <div id="dgChFeedback"></div>
      `;
    }
  },

  updateChA() {
    this.challengeData.A.l = Math.max(1, Math.min(20, Math.floor(Number(document.getElementById('chA_L').value) || 1)));
    this.challengeData.A.b = Math.max(1, Math.min(20, Math.floor(Number(document.getElementById('chA_B').value) || 1)));
    this.renderChallengeBody(document.getElementById('dgChallengeBody'), 'A');
  },
  validateChA() {
    const { l, b } = this.challengeData.A;
    const area = DreamGeometry.rectangleArea(l, b);
    const fb = document.getElementById('dgChFeedback');
    if (DreamGeometry.nearlyEqual(area, 40)) {
      DreamGardenApp.markChallengeComplete('A');
      fb.innerHTML = `<div class="dg-feedback-banner success">🎉 Challenge A Complete! ${l} m × ${b} m = 40 m²! (+75 pts, +30 coins)</div>`;
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Current area is ${area} m². Try dimensions whose product is 40 (like 8 × 5 or 10 × 4)!</div>`;
    }
  },

  updateChB() {
    this.challengeData.B.side = Math.max(1, Math.min(15, Number(document.getElementById('chB_S').value) || 1));
    this.renderChallengeBody(document.getElementById('dgChallengeBody'), 'B');
  },
  validateChB() {
    const { side } = this.challengeData.B;
    const p = DreamGeometry.squarePerimeter(side);
    const fb = document.getElementById('dgChFeedback');
    if (DreamGeometry.nearlyEqual(p, 28)) {
      DreamGardenApp.markChallengeComplete('B');
      fb.innerHTML = `<div class="dg-feedback-banner success">🎉 Challenge B Complete! 4 × ${side} m = 28 m! (+75 pts, +30 coins)</div>`;
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Current perimeter is ${p} m. Divide 28 by 4 to find the exact side length!</div>`;
    }
  },

  updateChC() {
    this.challengeData.C.base = Math.max(2, Math.min(14, Number(document.getElementById('chC_B').value) || 2));
    this.challengeData.C.height = Math.max(2, Math.min(12, Number(document.getElementById('chC_H').value) || 2));
    this.renderChallengeBody(document.getElementById('dgChallengeBody'), 'C');
  },
  validateChC(expectedArea) {
    const { base, height } = this.challengeData.C;
    const ans = Number(document.getElementById('chC_Ans').value);
    const fb = document.getElementById('dgChFeedback');
    if (base !== 10 || height !== 6) {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">First set Base = 10 m and Height = 6 m!</div>`;
      return;
    }
    if (DreamGeometry.nearlyEqual(ans, 30)) {
      DreamGardenApp.markChallengeComplete('C');
      fb.innerHTML = `<div class="dg-feedback-banner success">🎉 Challenge C Complete! ½ × 10 × 6 = 30 m²! (+75 pts, +30 coins)</div>`;
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Base 10 & Height 6 are set! Calculate ½ × 10 × 6.</div>`;
    }
  },

  validateChD(expectedP) {
    const ans = Number(document.getElementById('chD_Ans').value);
    const fb = document.getElementById('dgChFeedback');
    if (DreamGeometry.nearlyEqual(ans, 24)) {
      DreamGardenApp.markChallengeComplete('D');
      fb.innerHTML = `<div class="dg-feedback-banner success">🎉 Challenge D Complete! 6 + 8 + 10 = 24 m! (+75 pts, +30 coins)</div>`;
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Add all three side lengths: 6 + 8 + 10.</div>`;
    }
  },

  updateChE() {
    const d = this.challengeData.E;
    d.l1 = Math.max(1, Math.min(15, Number(document.getElementById('chE_L1').value) || 1));
    d.b1 = Math.max(1, Math.min(15, Number(document.getElementById('chE_B1').value) || 1));
    d.l2 = Math.max(1, Math.min(15, Number(document.getElementById('chE_L2').value) || 1));
    d.b2 = Math.max(1, Math.min(15, Number(document.getElementById('chE_B2').value) || 1));
    this.renderChallengeBody(document.getElementById('dgChallengeBody'), 'E');
  },
  validateChE() {
    const d = this.challengeData.E;
    const p1 = DreamGeometry.rectanglePerimeter(d.l1, d.b1);
    const p2 = DreamGeometry.rectanglePerimeter(d.l2, d.b2);
    const a1 = DreamGeometry.rectangleArea(d.l1, d.b1);
    const a2 = DreamGeometry.rectangleArea(d.l2, d.b2);
    const fb = document.getElementById('dgChFeedback');
    if (DreamGeometry.nearlyEqual(p1, p2) && !DreamGeometry.nearlyEqual(a1, a2)) {
      DreamGardenApp.markChallengeComplete('E');
      fb.innerHTML = `<div class="dg-feedback-banner success">🎉 Brilliant Discovery! Both gardens have Perimeter = ${p1} m, yet Area 1 = ${a1} m² and Area 2 = ${a2} m²! (+80 pts, +35 coins)</div>`;
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Make sure Perimeter 1 equals Perimeter 2, while Area 1 is different from Area 2! Example: 6×4 (P=20, A=24) and 7×3 (P=20, A=21).</div>`;
    }
  },

  validateChF() {
    const shapes = (DreamGardenApp.state.gardenDesign && DreamGardenApp.state.gardenDesign.shapes) || [];
    const hasR = shapes.some(s => s.type === 'rectangle');
    const hasS = shapes.some(s => s.type === 'square');
    const hasT = shapes.some(s => s.type === 'triangle');
    const fb = document.getElementById('dgChFeedback');
    if (hasR && hasS && hasT) {
      DreamGardenApp.markChallengeComplete('F');
      fb.innerHTML = `<div class="dg-feedback-banner success">🎉 Challenge F Complete! Your Dream Garden includes Rectangle, Square, and Triangle sections! 🏅 Badge: Dream Garden Architect! (+100 pts, +50 coins)</div>`;
    } else {
      DreamRewards.playError();
      fb.innerHTML = `<div class="dg-feedback-banner error">Open the Garden Designer and make sure your garden includes at least 1 Rectangle, 1 Square, and 1 Triangle!</div>`;
    }
  }
};

window.DreamMissions = DreamMissions;
