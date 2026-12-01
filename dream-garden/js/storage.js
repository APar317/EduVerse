/**
 * DREAM GARDEN PROJECT — storage.js
 * Persistent LocalStorage Manager for Progress, Rewards, Teacher Config & Free Design
 */

const DreamStorage = {
  STORAGE_KEY: 'eduverse_dream_garden_v1',

  getDefaultState() {
    return {
      points: 0,
      coins: 20,
      stars: 0,
      level: 1,
      soundEnabled: true,
      teacherUnlockAll: false,
      completedGames: {
        area_rect: false,
        area_square: false,
        area_tri: false,
        peri_rect: false,
        peri_square: false,
        peri_tri: false
      },
      completedChallenges: {
        A: false,
        B: false,
        C: false,
        D: false,
        E: false,
        F: false
      },
      badges: [],
      gardenDesign: {
        shapes: [
          { id: 'sh_1', type: 'rectangle', x: 1, y: 1, l: 6, b: 4, color: '#10b981', label: 'Grass Lawn' }
        ],
        decorations: [
          { id: 'dc_1', kind: 'tree', icon: '🌳', x: 9, y: 2 },
          { id: 'dc_2', kind: 'flower', icon: '🌸', x: 2, y: 2 }
        ]
      }
    };
  },

  load() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return this.getDefaultState();
      const parsed = JSON.parse(raw);
      const def = this.getDefaultState();
      return {
        ...def,
        ...parsed,
        completedGames: { ...def.completedGames, ...(parsed.completedGames || {}) },
        completedChallenges: { ...def.completedChallenges, ...(parsed.completedChallenges || {}) },
        badges: Array.isArray(parsed.badges) ? parsed.badges : [],
        gardenDesign: parsed.gardenDesign && Array.isArray(parsed.gardenDesign.shapes)
          ? parsed.gardenDesign
          : def.gardenDesign
      };
    } catch (e) {
      console.warn('DreamGarden storage read error:', e);
      return this.getDefaultState();
    }
  },

  save(state) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('DreamGarden storage write error:', e);
    }
  },

  resetProgress() {
    const fresh = this.getDefaultState();
    this.save(fresh);
    return fresh;
  }
};

window.DreamStorage = DreamStorage;
