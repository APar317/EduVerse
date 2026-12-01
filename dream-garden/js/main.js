/**
 * DREAM GARDEN PROJECT — main.js
 * Master Controller: Intro, Dashboard, HUD, Progressive Unlocks, Teacher Config & View Routing
 */

const DreamGardenApp = {
  state: null,
  currentView: 'intro', // 'intro' | 'dashboard' | 'concept' | 'game' | 'challenges' | 'designer'
  activeGameId: null,
  rootEl: null,

  GAMES_META: [
    {
      id: 'area_rect',
      section: 'area',
      order: 1,
      title: 'Rectangle Garden',
      objective: 'Plant grass tiles on a grid and learn why Area = Length × Breadth.',
      formula: 'Area = Length × Breadth',
      difficulty: 'Beginner',
      svg: `<svg viewBox="0 0 120 70"><rect x="15" y="12" width="90" height="46" fill="rgba(16,185,129,0.35)" stroke="#10b981" stroke-width="2.5" rx="4"/><text x="60" y="39" text-anchor="middle" fill="#10b981" font-size="11" font-weight="800">6m × 4m</text></svg>`
    },
    {
      id: 'area_square',
      section: 'area',
      order: 2,
      title: 'Square Garden',
      objective: 'Plant flowers in equal rows & columns to master Area = Side × Side.',
      formula: 'Area = Side × Side',
      difficulty: 'Beginner',
      svg: `<svg viewBox="0 0 120 70"><rect x="35" y="10" width="50" height="50" fill="rgba(16,185,129,0.35)" stroke="#f59e0b" stroke-width="2.5" rx="4"/><text x="60" y="39" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="800">5m × 5m</text></svg>`
    },
    {
      id: 'area_tri',
      section: 'area',
      order: 3,
      title: 'Triangle Garden',
      objective: 'See how any triangle equals ½ of a rectangle: Area = ½ × Base × Height.',
      formula: 'Area = ½ × Base × Height',
      difficulty: 'Explorer',
      svg: `<svg viewBox="0 0 120 70"><rect x="20" y="12" width="80" height="46" fill="none" stroke="#38bdf8" stroke-dasharray="4,3" stroke-width="1.5"/><polygon points="20,58 100,58 60,12" fill="rgba(16,185,129,0.4)" stroke="#10b981" stroke-width="2.5"/><line x1="60" y1="12" x2="60" y2="58" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3,3"/></svg>`
    },
    {
      id: 'peri_rect',
      section: 'perimeter',
      order: 4,
      title: 'Rectangle Fence Builder',
      objective: 'Build fencing along all four outer edges: P = 2 × (Length + Breadth).',
      formula: 'P = 2 × (Length + Breadth)',
      difficulty: 'Beginner',
      svg: `<svg viewBox="0 0 120 70"><rect x="18" y="14" width="84" height="42" fill="rgba(16,185,129,0.12)" stroke="#f59e0b" stroke-width="4" rx="3"/><text x="60" y="39" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="800">Fence: 20 m</text></svg>`
    },
    {
      id: 'peri_square',
      section: 'perimeter',
      order: 5,
      title: 'Square Boundary Challenge',
      objective: 'Animate 4 equal outer boundaries and learn why P = 4 × Side works.',
      formula: 'Perimeter = 4 × Side',
      difficulty: 'Intermediate',
      svg: `<svg viewBox="0 0 120 70"><rect x="35" y="10" width="50" height="50" fill="rgba(16,185,129,0.12)" stroke="#f59e0b" stroke-width="4" rx="3"/><text x="60" y="39" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="800">4 × 5m</text></svg>`
    },
    {
      id: 'peri_tri',
      section: 'perimeter',
      order: 6,
      title: 'Triangle Fence Mission',
      objective: 'Sum three valid triangle boundary edges: P = Side A + Side B + Side C.',
      formula: 'P = Side A + Side B + Side C',
      difficulty: 'Explorer',
      svg: `<svg viewBox="0 0 120 70"><polygon points="24,58 96,58 60,10" fill="rgba(16,185,129,0.12)" stroke="#f59e0b" stroke-width="4" stroke-linejoin="round"/><text x="60" y="47" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">5+5+6=16m</text></svg>`
    }
  ],

  init(mountSelector = '#dreamGardenAppRoot') {
    this.rootEl = document.querySelector(mountSelector);
    if (!this.rootEl) return;
    this.state = DreamStorage.load();
    this.renderShell();
    this.showIntro();
  },

  renderShell() {
    this.rootEl.innerHTML = `
      <div class="dg-root">
        <div class="dg-hud-bar" id="dgHudBar"></div>
        <div id="dgMainStageView"></div>
      </div>
      <div id="dgModalSlot"></div>
    `;
    this.updateHUD();
  },

  updateHUD() {
    const hud = document.getElementById('dgHudBar');
    if (!hud) return;
    const s = this.state;
    const doneGames = Object.values(s.completedGames).filter(Boolean).length;

    hud.innerHTML = `
      <div class="dg-hud-brand" onclick="DreamGardenApp.showIntro()">
        <div class="dg-brand-icon">🏡</div>
        <div class="dg-brand-titles">
          <span class="dg-brand-name">DREAM GARDEN PROJECT</span>
          <span class="dg-brand-sub">Class 6 Maths • ${doneGames}/6 Concepts Mastered</span>
        </div>
      </div>

      <div class="dg-hud-stats">
        <span class="dg-stat-pill level">🌱 Lvl ${s.level}</span>
        <span class="dg-stat-pill stars">⭐ ${s.stars}</span>
        <span class="dg-stat-pill coins">🪙 ${s.coins}</span>
        <span class="dg-stat-pill points">⚡ ${s.points} pts</span>
      </div>

      <div class="dg-hud-controls">
        <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.showDashboard()">🗺️ Dashboard</button>
        <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.openRewardsModal()">🏅 Badges (${s.badges.length}/6)</button>
        <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.openHowToPlayModal()">❓ Guide</button>
        <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.toggleSound()">
          ${s.soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
        </button>
        ${document.body.classList.contains('dg-standalone') ? `
          <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.toggleStandaloneTheme()">🎨 Theme</button>
        ` : ''}
      </div>
    `;
  },

  toggleSound() {
    this.state.soundEnabled = !this.state.soundEnabled;
    DreamStorage.save(this.state);
    this.updateHUD();
    if (this.currentView === 'intro') this.showIntro();
  },

  toggleStandaloneTheme() {
    document.body.classList.toggle('dg-light');
  },

  toggleTeacherUnlock(checked) {
    this.state.teacherUnlockAll = !!checked;
    DreamStorage.save(this.state);
    this.showDashboard();
  },

  isGameUnlocked(gameOrder) {
    if (this.state.teacherUnlockAll) return true;
    if (gameOrder === 1 || gameOrder === 4) return true; // First Area game & First Perimeter game open immediately!
    const prev = this.GAMES_META.find(g => g.order === gameOrder - 1);
    return prev ? !!this.state.completedGames[prev.id] : true;
  },

  areBonusUnlocked() {
    if (this.state.teacherUnlockAll) return true;
    return Object.values(this.state.completedGames).every(Boolean);
  },

  // =========================================================================
  // VIEWS: INTRO & DASHBOARD
  // =========================================================================
  showIntro() {
    this.currentView = 'intro';
    const stage = document.getElementById('dgMainStageView');
    if (!stage) return;
    const s = this.state;
    const doneCount = Object.values(s.completedGames).filter(Boolean).length;
    const pct = Math.round((doneCount / 6) * 100);

    stage.innerHTML = `
      <div class="dg-intro-card dg-animate-fade-up">
        <div>
          <div class="dg-intro-badge">CBSE Class 6 • Build, Explore & Learn</div>
          <h1 class="dg-intro-title">DREAM GARDEN PROJECT</h1>
          <h2 class="dg-intro-subtitle">Become a Garden Designer and Master Mathematics!</h2>

          <div class="dg-intro-story">
            "You have received an empty piece of land. Your mission is to build a beautiful garden using rectangles, squares and triangles. To complete your project, you must understand area and perimeter."
          </div>

          <div class="dg-intro-actions">
            <button class="dg-btn dg-btn-primary dg-btn-lg dg-pulse-ready" onclick="DreamGardenApp.showDashboard()">
              🚀 Start Game
            </button>
            <button class="dg-btn dg-btn-cyan dg-btn-lg" onclick="DreamGardenApp.openHowToPlayModal()">
              📖 How to Play
            </button>
            <button class="dg-btn dg-btn-lg" onclick="DreamGardenApp.toggleSound()">
              ${s.soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF'}
            </button>
          </div>

          <div class="dg-intro-progress-box">
            <div class="dg-progress-top-row">
              <span>Student Progress: <strong>${doneCount} of 6 Games Completed</strong></span>
              <span>⭐ ${s.stars} Stars • 🪙 ${s.coins} Coins</span>
            </div>
            <div class="dg-progress-track">
              <div class="dg-progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="dg-intro-badges-preview">
              ${DreamRewards.BADGES_CATALOG.map(b => {
                const earned = s.badges.includes(b.id);
                return `<span class="dg-mini-badge ${earned ? 'earned' : ''}">${b.icon} ${b.title}</span>`;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="dg-intro-illustration">
          <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dream Garden Illustration">
            <rect x="10" y="10" width="300" height="240" rx="18" fill="#14532d" stroke="#22c55e" stroke-width="3"/>
            <!-- Rectangle grass patch -->
            <rect x="30" y="34" width="130" height="86" rx="6" fill="#16a34a" stroke="#f59e0b" stroke-width="4"/>
            <text x="95" y="80" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">Rectangle (6×4)</text>
            <!-- Square flower bed -->
            <rect x="190" y="34" width="90" height="90" rx="6" fill="#15803d" stroke="#fbbf24" stroke-width="4"/>
            <text x="235" y="76" text-anchor="middle" font-size="22">🌸🌻</text>
            <text x="235" y="100" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">Square (5×5)</text>
            <!-- Triangle bed -->
            <polygon points="40,222 180,222 110,140" fill="rgba(236,72,153,0.45)" stroke="#38bdf8" stroke-width="3.5" stroke-linejoin="round"/>
            <line x1="110" y1="140" x2="110" y2="222" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4,3"/>
            <text x="110" y="205" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">Triangle Bed</text>
            <!-- Trees -->
            <text x="245" y="188" text-anchor="middle" font-size="38">🌳</text>
            <text x="210" y="218" text-anchor="middle" font-size="26">🌿</text>
          </svg>
          <span style="font-size:12.5px; color:var(--dg-text-muted); text-align:center;">Learn why every Area & Perimeter formula works through hands-on building!</span>
        </div>
      </div>
    `;
  },

  showDashboard() {
    this.currentView = 'dashboard';
    const stage = document.getElementById('dgMainStageView');
    if (!stage) return;
    const s = this.state;
    const bonusOpen = this.areBonusUnlocked();
    const challengesDone = Object.values(s.completedChallenges).filter(Boolean).length;

    const renderCards = (list) => list.map(g => {
      const done = !!s.completedGames[g.id];
      const unlocked = this.isGameUnlocked(g.order);
      return `
        <div class="dg-game-card ${done ? 'completed' : ''} ${unlocked ? '' : 'locked'}">
          <div class="dg-card-top">
            <span class="dg-diff-badge">${g.difficulty}</span>
            <span class="dg-status-pill ${done ? 'done' : (unlocked ? 'ready' : 'locked')}">
              ${done ? '★ Completed' : (unlocked ? '● Unlocked' : '🔒 Complete Previous')}
            </span>
          </div>
          <div class="dg-card-illus">${g.svg}</div>
          <h3 class="dg-card-title">${g.title}</h3>
          <p class="dg-card-obj">${g.objective}</p>
          <div class="dg-formula-tag">${g.formula}</div>
          <button class="dg-btn ${done ? 'dg-btn-cyan' : 'dg-btn-primary'}" ${unlocked ? '' : 'disabled'}
            onclick="DreamGardenApp.openConceptLesson('${g.id}', false)">
            ${done ? '🔄 Play & Practice Again' : (unlocked ? '▶ Start Concept & Game' : '🔒 Locked')}
          </button>
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="dg-dash-toolbar dg-animate-fade-up">
        <div>
          <h2 style="margin:0; font-size:1.5rem;">🌿 Garden Learning Dashboard</h2>
          <p style="margin:4px 0 0 0; font-size:13.5px; color:var(--dg-text-muted);">Choose an Area or Perimeter mission below. Each game starts with a visual concept explanation!</p>
        </div>
        <label class="dg-teacher-switch" title="Teachers can unlock all games, combined missions, and the designer immediately">
          <input type="checkbox" ${s.teacherUnlockAll ? 'checked' : ''} onchange="DreamGardenApp.toggleTeacherUnlock(this.checked)">
          <span>👩‍🏫 Teacher Mode: Unlock All Games</span>
        </label>
      </div>

      <!-- SECTION A: AREA GAMES -->
      <div class="dg-section-banner">
        <h3 class="dg-section-title">🟩 A. AREA GAMES <span style="font-size:13px; color:var(--dg-text-muted); font-weight:600;">(Surface Covered Inside)</span></h3>
      </div>
      <div class="dg-cards-grid-3">
        ${renderCards(this.GAMES_META.filter(g => g.section === 'area'))}
      </div>

      <!-- SECTION B: PERIMETER GAMES -->
      <div class="dg-section-banner">
        <h3 class="dg-section-title">📏 B. PERIMETER GAMES <span style="font-size:13px; color:var(--dg-text-muted); font-weight:600;">(Outer Fencing Boundary)</span></h3>
      </div>
      <div class="dg-cards-grid-3">
        ${renderCards(this.GAMES_META.filter(g => g.section === 'perimeter'))}
      </div>

      <!-- COMBINED CHALLENGES & FREE GARDEN DESIGNER -->
      <div class="dg-section-banner">
        <h3 class="dg-section-title">🏆 MASTER ARCHITECT STAGES</h3>
      </div>
      <div class="dg-bonus-grid">
        <div class="dg-bonus-card ${bonusOpen ? 'unlocked' : ''}">
          <div class="dg-card-top">
            <span class="dg-diff-badge" style="background:rgba(139,92,246,0.16); color:#a78bfa;">CHALLENGES A–F</span>
            <span class="dg-status-pill ${bonusOpen ? 'ready' : 'locked'}">${bonusOpen ? `${challengesDone}/6 Solved` : '🔒 Complete 6 Games'}</span>
          </div>
          <h3 style="margin:0;">Advanced Combined Challenges</h3>
          <p style="margin:0; font-size:13.5px; color:var(--dg-text-muted);">Solve 6 creative geometry puzzles including same-perimeter different-area rectangles & 40 m² gardens!</p>
          <button class="dg-btn dg-btn-primary" ${bonusOpen ? '' : 'disabled'} onclick="DreamGardenApp.openChallenges()">
            ${bonusOpen ? '🎯 Launch Combined Challenges' : '🔒 Complete 6 Games or Enable Teacher Mode'}
          </button>
        </div>

        <div class="dg-bonus-card ${bonusOpen ? 'unlocked' : ''}">
          <div class="dg-card-top">
            <span class="dg-diff-badge" style="background:var(--dg-green-soft); color:var(--dg-green);">CREATIVE SANDBOX</span>
            <span class="dg-status-pill ${bonusOpen ? 'ready' : 'locked'}">${bonusOpen ? '● Open Studio' : '🔒 Complete 6 Games'}</span>
          </div>
          <h3 style="margin:0;">Interactive Garden Designer</h3>
          <p style="margin:0; font-size:13.5px; color:var(--dg-text-muted);">Build your own dream garden with rectangles, squares, triangles & drag-and-drop trees, flowers and paths!</p>
          <button class="dg-btn dg-btn-cyan" ${bonusOpen ? '' : 'disabled'} onclick="DreamGardenApp.openGardenDesigner()">
            ${bonusOpen ? '🎨 Open Garden Designer' : '🔒 Complete 6 Games or Enable Teacher Mode'}
          </button>
        </div>
      </div>
    `;
  },

  // =========================================================================
  // GAME NAVIGATION & COMPLETION
  // =========================================================================
  openConceptLesson(gameId, fromInGame = false) {
    this.currentView = 'concept';
    this.activeGameId = gameId;
    const stage = document.getElementById('dgMainStageView');
    if (stage) DreamMissions.renderConceptLesson(gameId, stage, fromInGame);
  },

  startActualGame(gameId) {
    this.currentView = 'game';
    this.activeGameId = gameId;
    const stage = document.getElementById('dgMainStageView');
    if (!stage) return;

    stage.innerHTML = `
      <div class="dg-game-topbar">
        <div class="dg-game-topbar-left">
          <button class="dg-btn dg-btn-sm" onclick="DreamGardenApp.showDashboard()">&larr; Dashboard</button>
        </div>
      </div>
      <div id="dgActiveGameContainer" class="dg-animate-fade-up"></div>
    `;

    const container = document.getElementById('dgActiveGameContainer');
    if (gameId.startsWith('area_')) {
      DreamAreaGames.renderGame(gameId, container);
    } else {
      DreamPerimeterGames.renderGame(gameId, container);
    }
  },

  openChallenges(challengeKey = 'A') {
    this.currentView = 'challenges';
    const stage = document.getElementById('dgMainStageView');
    if (stage) DreamMissions.renderCombinedChallenges(stage, challengeKey);
  },

  openGardenDesigner() {
    this.currentView = 'designer';
    const stage = document.getElementById('dgMainStageView');
    if (stage) DreamGardenDesigner.render(stage);
  },

  markGameComplete(gameId, reward) {
    const alreadyDone = !!this.state.completedGames[gameId];
    this.state.completedGames[gameId] = true;
    const earned = alreadyDone ? { points: 10, coins: 5, stars: 0 } : reward;
    const newBadges = DreamRewards.awardProgress(this.state, earned);
    DreamRewards.playSuccess();
    if (!alreadyDone) DreamRewards.launchConfetti();
    this.updateHUD();
    return newBadges;
  },

  markChallengeComplete(key) {
    const already = !!this.state.completedChallenges[key];
    this.state.completedChallenges[key] = true;
    const earned = already ? { points: 15, coins: 5, stars: 0 } : { points: 75, coins: 30, stars: 3 };
    DreamRewards.awardProgress(this.state, earned);
    DreamRewards.playSuccess();
    if (!already) DreamRewards.launchConfetti();
    this.updateHUD();
  },

  // =========================================================================
  // MODALS: HOW TO PLAY & REWARDS / TROPHY CASE
  // =========================================================================
  openHowToPlayModal() {
    const slot = document.getElementById('dgModalSlot');
    if (!slot) return;
    slot.innerHTML = `
      <div class="dg-modal-overlay" onclick="if(event.target===this) DreamGardenApp.closeModal()">
        <div class="dg-modal-box dg-animate-pop">
          <div class="dg-modal-header">
            <h3>📖 How to Play Dream Garden Project</h3>
            <button class="dg-modal-close" onclick="DreamGardenApp.closeModal()">&times;</button>
          </div>
          <ol style="line-height:1.7; padding-left:20px; font-size:14.5px; margin:0 0 18px 0;">
            <li><strong>Learn First:</strong> Every game starts with a visual Concept Lesson explaining <em>why</em> the formula works — try the quick check, then click Start!</li>
            <li><strong>Explore & Experiment:</strong> Click grid squares to plant grass or flowers (Area), or click boundary edges to install wooden fencing (Perimeter). Change numbers to watch shapes resize!</li>
            <li><strong>Calculate & Earn Stars:</strong> Calculate the total Area (<code>m²</code>) or Perimeter (<code>m</code>) to earn Points, Coins, Stars, and Badges.</li>
            <li><strong>Unlock Master Missions:</strong> Complete all 6 games (or turn on <em>Teacher Mode</em> on the Dashboard) to unlock Combined Challenges A–F and the Free Garden Designer!</li>
          </ol>
          <button class="dg-btn dg-btn-primary" style="width:100%;" onclick="DreamGardenApp.closeModal()">Got It — Let's Build! 🌱</button>
        </div>
      </div>
    `;
  },

  openRewardsModal() {
    const slot = document.getElementById('dgModalSlot');
    if (!slot) return;
    const s = this.state;
    slot.innerHTML = `
      <div class="dg-modal-overlay" onclick="if(event.target===this) DreamGardenApp.closeModal()">
        <div class="dg-modal-box dg-animate-pop">
          <div class="dg-modal-header">
            <h3>🏆 Rewards & Achievement Badges</h3>
            <button class="dg-modal-close" onclick="DreamGardenApp.closeModal()">&times;</button>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
            <span class="dg-stat-pill level">Level ${s.level}</span>
            <span class="dg-stat-pill stars">⭐ ${s.stars} Stars</span>
            <span class="dg-stat-pill coins">🪙 ${s.coins} Coins</span>
            <span class="dg-stat-pill points">⚡ ${s.points} Points</span>
          </div>
          <div class="dg-badges-grid">
            ${DreamRewards.BADGES_CATALOG.map(b => {
              const earned = s.badges.includes(b.id);
              return `
                <div class="dg-badge-card ${earned ? 'earned' : ''}">
                  <span class="dg-badge-icon">${b.icon}</span>
                  <div>
                    <strong style="display:block; font-size:14px;">${b.title} ${earned ? '✓' : '🔒'}</strong>
                    <span style="font-size:12px; color:var(--dg-text-muted);">${b.desc}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div style="display:flex; justify-content:space-between; margin-top:18px; flex-wrap:wrap; gap:10px;">
            <button class="dg-btn dg-btn-sm" style="color:#f43f5e;" onclick="DreamGardenApp.confirmResetProgress()">↺ Reset Game Progress</button>
            <button class="dg-btn dg-btn-primary dg-btn-sm" onclick="DreamGardenApp.closeModal()">Close</button>
          </div>
        </div>
      </div>
    `;
  },

  confirmResetProgress() {
    if (confirm('Reset all Dream Garden points, badges, and completed games?')) {
      this.state = DreamStorage.resetProgress();
      this.updateHUD();
      this.closeModal();
      this.showIntro();
    }
  },

  closeModal() {
    const slot = document.getElementById('dgModalSlot');
    if (slot) slot.innerHTML = '';
  }
};

window.DreamGardenApp = DreamGardenApp;

// Auto-initialize when loaded on standalone dream-garden/index.html
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('dg-standalone')) {
      DreamGardenApp.init('#dreamGardenAppRoot');
    }
  });
} else if (document.body.classList.contains('dg-standalone')) {
  DreamGardenApp.init('#dreamGardenAppRoot');
}
