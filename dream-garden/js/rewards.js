/**
 * DREAM GARDEN WORLD — rewards.js
 * Playful Audio Synthesizer, Petal Confetti Celebration, Stars & Achievement Badges
 */

const DreamRewards = {
  BADGES: [
    { id: 'first_garden', title: 'First Garden Built', icon: '🌱', desc: 'Built your very first garden in Level 1!' },
    { id: 'area_expert', title: 'Area Expert', icon: '📐', desc: 'Mastered rectangle, square & triangle areas!' },
    { id: 'perimeter_master', title: 'Perimeter Master', icon: '🪵', desc: 'Built the protective garden fence in Level 4!' },
    { id: 'creative_designer', title: 'Creative Designer', icon: '🎨', desc: 'Unlocked Creative Mode & arranged 5+ objects!' },
    { id: 'perfect_garden', title: 'Perfect Garden', icon: '🏆', desc: 'Completed Level 5 Master Designer with 3 Stars!' }
  ],

  _ctx: null,
  ctx() {
    if (!this._ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this._ctx = new AC();
    }
    if (this._ctx && this._ctx.state === 'suspended') this._ctx.resume().catch(() => {});
    return this._ctx;
  },

  tone(freq, dur = 0.1, type = 'triangle', vol = 0.07, delay = 0) {
    if (!window.DreamWorld || !DreamWorld.state.soundEnabled) return;
    try {
      const c = this.ctx();
      if (!c) return;
      const t = c.currentTime + delay;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur);
    } catch (_) {}
  },

  playPlace() { this.tone(480, 0.08, 'triangle', 0.08, 0); this.tone(660, 0.09, 'triangle', 0.06, 0.04); },
  playRemove() { this.tone(330, 0.08, 'sine', 0.05, 0); this.tone(240, 0.08, 'sine', 0.04, 0.04); },
  playFence() { this.tone(310, 0.07, 'square', 0.04, 0); this.tone(460, 0.08, 'triangle', 0.05, 0.05); },
  playCoin() { this.tone(880, 0.08, 'sine', 0.07, 0); this.tone(1318, 0.14, 'sine', 0.07, 0.06); },
  playError() { this.tone(220, 0.12, 'sawtooth', 0.04, 0); this.tone(180, 0.15, 'sawtooth', 0.04, 0.09); },
  playSuccess() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => this.tone(f, 0.16, 'triangle', 0.08, idx * 0.09));
  },

  totalStars(st) {
    return Object.values(st.levelStars || {}).reduce((a, b) => a + (b || 0), 0);
  },

  evaluateBadges(st) {
    const comp = st.completedLevels || [];
    const stars = st.levelStars || {};
    const unlocked = [];
    const grant = (id, cond) => {
      if (cond && !st.badges.includes(id)) {
        st.badges.push(id);
        const found = this.BADGES.find(b => b.id === id);
        if (found) unlocked.push(found);
      }
    };
    grant('first_garden', comp.includes(1));
    grant('area_expert', comp.includes(1) && comp.includes(2) && comp.includes(3));
    grant('perimeter_master', comp.includes(4));
    grant('creative_designer', st.creativeUnlocked && (st.creativeGarden.items || []).length >= 5);
    grant('perfect_garden', comp.includes(5) && Object.values(stars).some(s => s === 3));
    return unlocked;
  },

  celebratePetals() {
    const emojis = ['🌸', '🌷', '🌻', '🌼', '✨', '🦋', '🍃'];
    for (let i = 0; i < 26; i++) {
      const p = document.createElement('span');
      p.className = 'dg-confetti-petal';
      p.textContent = emojis[i % emojis.length];
      p.style.left = `${Math.random() * 98}vw`;
      p.style.animationDelay = `${Math.random() * 0.45}s`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 3100);
    }
  }
};

window.DreamRewards = DreamRewards;
