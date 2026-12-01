/**
 * DREAM GARDEN — storage.js
 * Persistent LocalStorage Manager for Adventure Missions, Coins, Stars, Shop Unlocks & Creative Garden
 */

const DreamStorage = {
  STORAGE_KEY: 'dream_garden_adventure_v2',

  getDefaultState() {
    return {
      hasStarted: false,
      soundEnabled: true,
      teacherUnlock: false,
      coins: 25,
      unlockedLevel: 1,
      currentMissionLevel: 1,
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
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return this.getDefaultState();
      const parsed = JSON.parse(raw);
      const def = this.getDefaultState();
      return {
        ...def,
        ...parsed,
        levelStars: { ...def.levelStars, ...(parsed.levelStars || {}) },
        completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
        badges: Array.isArray(parsed.badges) ? parsed.badges : [],
        unlockedThemes: Array.isArray(parsed.unlockedThemes) ? parsed.unlockedThemes : ['meadow'],
        unlockedShopItems: Array.isArray(parsed.unlockedShopItems) ? parsed.unlockedShopItems : [],
        creativeGarden: parsed.creativeGarden && Array.isArray(parsed.creativeGarden.items)
          ? parsed.creativeGarden
          : def.creativeGarden
      };
    } catch (e) {
      console.warn('DreamGarden storage load error:', e);
      return this.getDefaultState();
    }
  },

  save(state) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('DreamGarden storage save error:', e);
    }
  },

  resetAll() {
    const fresh = this.getDefaultState();
    this.save(fresh);
    return fresh;
  }
};

window.DreamStorage = DreamStorage;
