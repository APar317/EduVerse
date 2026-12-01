/**
 * DREAM GARDEN — rewards.js
 * Synthesized Sound Effects (Web Audio API), Stars, Garden Coins & Achievement Badges
 */

const DreamRewards = {
  BADGES: [
    {
      id: 'first_garden',
      title: 'First Garden Built',
      icon: '🌱',
      desc: 'Completed Level 1 and built your very first dream garden!'
    },
    {
      id: 'area_expert',
      title: 'Area Expert',
      icon: '📐',
      desc: 'Mastered rectangles, squares, and triangles across Levels 1–3!'
    },
    {
      id: 'perimeter_master',
      title: 'Perimeter Master',
      icon: '🪵',
      desc: 'Calculated boundary lengths and built the protective garden fence in Level 4!'
    },
    {
      id: 'creative_designer',
      title: 'Creative Designer',
      icon: '🎨',
      desc: 'Unlocked Creative Mode and crafted your own custom dream garden!'
    },
    {
      id: 'perfect_garden',
      title: 'Perfect Garden',
      icon: '🏆',
      desc: 'Earned 3 Stars on missions and completed Level 5 Master Designer!'
    }
  ],

  _ctx: null,

  getCtx() {
    if (!this._ctx && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this._ctx = new Ctx();
    }
    if (this._ctx && this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }
    return this._ctx;
  },

  tone(freq, dur = 0.1, type = 'sine', vol = 0.07, delay = 0) {
    if (!window.DreamGardenApp || !DreamGardenApp.state.soundEnabled) return;
    try {
      const ctx = this.getCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch (_) {}
  },

  playPlace() {
    this.tone(480, 0.08, 'triangle', 0.08, 0);
    this.tone(640, 0.09, 'triangle', 0.06, 0.04);
  },

  playRemove() {
    this.tone(320, 0.08, 'sine', 0.05, 0);
    this.tone(240, 0.08, 'sine', 0.04, 0.04);
  },

  playFence() {
    this.tone(300, 0.07, 'square', 0.045, 0);
    this.tone(440, 0.08, 'triangle', 0.06, 0.05);
  },

  playCoin() {
    this.tone(880, 0.08, 'sine', 0.07, 0);
    this.tone(1318.5, 0.14, 'sine', 0.07, 0.06);
  },

  playError() {
    this.tone(220, 0.12, 'sawtooth', 0.045, 0);
    this.tone(180, 0.15, 'sawtooth', 0.045, 0.09);
  },

  playSuccess() {
    this.tone(523.25, 0.11, 'triangle', 0.08, 0);
    this.tone(659.25, 0.11, 'triangle', 0.08, 0.09);
    this.tone(783.99, 0.13, 'triangle', 0.08, 0.18);
    this.tone(1046.5, 0.26, 'triangle', 0.09, 0.27);
  },

  totalStars(state) {
    return Object.values(state.levelStars || {}).reduce((sum, v) => sum + (v || 0), 0);
  },

  evaluateBadges(state) {
    const comp = state.completedLevels || [];
    const stars = state.levelStars || {};
    const newlyEarned = [];

    const award = (id, cond) => {
      if (cond && !state.badges.includes(id)) {
        state.badges.push(id);
        const info = this.BADGES.find(b => b.id === id);
        if (info) newlyEarned.push(info);
      }
    };

    award('first_garden', comp.includes(1));
    award('area_expert', comp.includes(1) && comp.includes(2) && comp.includes(3));
    award('perimeter_master', comp.includes(4));
    award('creative_designer', state.creativeUnlocked && (state.creativeGarden.items || []).length >= 5);
    award('perfect_garden', comp.includes(5) && (stars[1] === 3 || stars[5] === 3));

    return newlyEarned;
  },

  launchConfetti() {
    const colors = ['#10b981', '#fbbf24', '#38bdf8', '#f472b6', '#a78bfa', '#4ade80'];
    for (let i = 0; i < 34; i++) {
      const el = document.createElement('div');
      el.className = 'dg-confetti-piece';
      el.style.left = `${Math.random() * 100}vw`;
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = `${Math.random() * 0.4}s`;
      el.style.animationDuration = `${1.8 + Math.random() * 1.1}s`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }
  }
};

window.DreamRewards = DreamRewards;
