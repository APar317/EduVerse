/**
 * DREAM GARDEN PROJECT — rewards.js
 * Sound Engine (Web Audio API), Achievement Badges, Stars, Coins, Points & Levels
 */

const DreamRewards = {
  BADGES_CATALOG: [
    {
      id: 'rectangle_expert',
      title: 'Rectangle Expert',
      icon: '📐',
      desc: 'Completed both Rectangle Garden (Area) & Rectangle Fence Builder (Perimeter).'
    },
    {
      id: 'square_master',
      title: 'Square Master',
      icon: '🟩',
      desc: 'Completed both Square Garden (Area) & Square Boundary Challenge (Perimeter).'
    },
    {
      id: 'triangle_explorer',
      title: 'Triangle Explorer',
      icon: '🔺',
      desc: 'Completed both Triangular Flower Bed (Area) & Triangle Fence Mission (Perimeter).'
    },
    {
      id: 'area_champion',
      title: 'Area Champion',
      icon: '🌻',
      desc: 'Mastered all three Area Games (Rectangle, Square, Triangle).'
    },
    {
      id: 'perimeter_champion',
      title: 'Perimeter Champion',
      icon: '🪵',
      desc: 'Mastered all three Perimeter Fencing Games (Rectangle, Square, Triangle).'
    },
    {
      id: 'dream_garden_architect',
      title: 'Dream Garden Architect',
      icon: '🏆',
      desc: 'Completed Combined Challenges or designed your own multi-shape Dream Garden!'
    }
  ],

  _audioCtx: null,

  getAudioContext() {
    if (!this._audioCtx && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this._audioCtx = new Ctx();
    }
    if (this._audioCtx && this._audioCtx.state === 'suspended') {
      this._audioCtx.resume().catch(() => {});
    }
    return this._audioCtx;
  },

  playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.08, delay = 0) {
    if (!window.DreamGardenApp || !DreamGardenApp.state.soundEnabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (_) {}
  },

  playPlant() {
    this.playTone(520, 0.09, 'triangle', 0.08, 0);
    this.playTone(680, 0.09, 'triangle', 0.06, 0.05);
  },

  playFence() {
    this.playTone(320, 0.08, 'square', 0.05, 0);
    this.playTone(460, 0.08, 'triangle', 0.06, 0.04);
  },

  playError() {
    this.playTone(210, 0.14, 'sawtooth', 0.05, 0);
    this.playTone(170, 0.18, 'sawtooth', 0.05, 0.1);
  },

  playSuccess() {
    this.playTone(523.25, 0.12, 'triangle', 0.09, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.09, 0.09);
    this.playTone(783.99, 0.14, 'triangle', 0.09, 0.18);
    this.playTone(1046.5, 0.25, 'triangle', 0.1, 0.27);
  },

  awardProgress(state, { points = 0, coins = 0, stars = 0 }) {
    state.points += points;
    state.coins += coins;
    state.stars += stars;
    state.level = Math.max(1, 1 + Math.floor(state.points / 150));
    const newBadges = this.evaluateBadges(state);
    DreamStorage.save(state);
    return newBadges;
  },

  evaluateBadges(state) {
    const cg = state.completedGames;
    const ch = state.completedChallenges;
    const newlyEarned = [];

    const checkAndAdd = (id, condition) => {
      if (condition && !state.badges.includes(id)) {
        state.badges.push(id);
        const info = this.BADGES_CATALOG.find(b => b.id === id);
        if (info) newlyEarned.push(info);
      }
    };

    checkAndAdd('rectangle_expert', cg.area_rect && cg.peri_rect);
    checkAndAdd('square_master', cg.area_square && cg.peri_square);
    checkAndAdd('triangle_explorer', cg.area_tri && cg.peri_tri);
    checkAndAdd('area_champion', cg.area_rect && cg.area_square && cg.area_tri);
    checkAndAdd('perimeter_champion', cg.peri_rect && cg.peri_square && cg.peri_tri);

    const anyChallengeDone = ch.A && ch.B && ch.C && ch.D && ch.E && ch.F;
    const shapes = (state.gardenDesign && state.gardenDesign.shapes) || [];
    const hasAllThreeInDesign =
      shapes.some(s => s.type === 'rectangle') &&
      shapes.some(s => s.type === 'square') &&
      shapes.some(s => s.type === 'triangle');

    checkAndAdd('dream_garden_architect', anyChallengeDone || ch.F || (hasAllThreeInDesign && Object.values(cg).every(Boolean)));

    return newlyEarned;
  },

  launchConfetti() {
    const colors = ['#10b981', '#f59e0b', '#0ea5e9', '#ec4899', '#8b5cf6', '#eab308'];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement('div');
      piece.className = 'dg-confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      piece.style.animationDuration = `${1.8 + Math.random() * 1.1}s`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 3200);
    }
  }
};

window.DreamRewards = DreamRewards;
