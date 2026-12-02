/**
 * DREAM GARDEN WORLD — storage.js
 * Persistent LocalStorage for Adventure Progress, Shop Unlocks, Coins & Creative Garden
 */

const DreamStorage = {
  KEY: 'dream_garden_world_v3',

  def() {
    return {
      hasStarted: false,
      soundEnabled: true,
      teacherUnlock: false,
      coins: 30,
      unlockedLevel: 1,
      levelStars: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      completedLevels: [],
      creativeUnlocked: false,
      badges: [],
      activeTheme: 'meadow',
      unlockedThemes: ['meadow'],
      unlockedShopItems: [],
      creativeGarden: {
        length: 10,
        breadth: 7,
        fenceBuilt: false,
        items: [
          { uid: 'cr_1', id: 'pond', x: 1, y: 1, w: 2, h: 2 },
          { uid: 'cr_2', id: 'flower_bed_large', x: 5, y: 1, w: 3, h: 2 },
          { uid: 'cr_3', id: 'bench', x: 5, y: 4, w: 2, h: 1 },
          { uid: 'cr_4', id: 'tree', x: 8, y: 5, w: 1, h: 1 }
        ]
      }
    };
  },

  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (!raw) return this.def();
      const parsed = JSON.parse(raw);
      const d = this.def();
      return {
        ...d,
        ...parsed,
        levelStars: { ...d.levelStars, ...(parsed.levelStars || {}) },
        completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
        badges: Array.isArray(parsed.badges) ? parsed.badges : [],
        unlockedThemes: Array.isArray(parsed.unlockedThemes) ? parsed.unlockedThemes : ['meadow'],
        unlockedShopItems: Array.isArray(parsed.unlockedShopItems) ? parsed.unlockedShopItems : [],
        creativeGarden: parsed.creativeGarden && Array.isArray(parsed.creativeGarden.items)
          ? parsed.creativeGarden
          : d.creativeGarden
      };
    } catch (_) {
      return this.def();
    }
  },

  save(st) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(st));
    } catch (_) {}
  },

  reset() {
    const f = this.def();
    this.save(f);
    return f;
  }
};

window.DreamStorage = DreamStorage;
