/**
 * DREAM GARDEN — catalog.js
 * Object Inventory, Dimensions, Area Calculations & Crisp Game SVG Artwork
 * Zero external image URLs — pure SVG/CSS illustrations for 100% reliability
 */

const DreamCatalog = {
  THEMES: {
    meadow: {
      id: 'meadow',
      name: 'Sunny Meadow',
      cost: 0,
      grassA: '#22c55e',
      grassB: '#16a34a',
      soilBg: '#15803d',
      skyGrad: 'linear-gradient(135deg, #065f46, #047857)',
      accent: '#34d399',
      badge: '🌿 Classic'
    },
    sunset: {
      id: 'sunset',
      name: 'Golden Sunset',
      cost: 45,
      grassA: '#65a30d',
      grassB: '#4d7c0f',
      soilBg: '#3f6212',
      skyGrad: 'linear-gradient(135deg, #7c2d12, #b45309)',
      accent: '#fbbf24',
      badge: '🌅 Theme'
    },
    twilight: {
      id: 'twilight',
      name: 'Enchanted Twilight',
      cost: 60,
      grassA: '#0d9488',
      grassB: '#0f766e',
      soilBg: '#115e59',
      skyGrad: 'linear-gradient(135deg, #1e1b4b, #312e81)',
      accent: '#38bdf8',
      badge: '✨ Theme'
    }
  },

  ITEMS: {
    flower_bed_small: {
      id: 'flower_bed_small',
      name: 'Small Flower Bed',
      category: 'flower_bed',
      shape: 'rectangle',
      w: 2,
      h: 2,
      rotatable: false,
      cost: 0,
      icon: '🌷',
      desc: 'Cozy 2 m × 2 m square flower bed'
    },
    flower_bed_large: {
      id: 'flower_bed_large',
      name: 'Large Flower Bed',
      category: 'flower_bed',
      shape: 'rectangle',
      w: 3,
      h: 2,
      rotatable: true,
      cost: 0,
      icon: '🌸',
      desc: 'Rich 3 m × 2 m blooming flower bed'
    },
    flower_bed_grand: {
      id: 'flower_bed_grand',
      name: 'Grand Flower Bed',
      category: 'flower_bed',
      shape: 'rectangle',
      w: 4,
      h: 3,
      rotatable: true,
      cost: 0,
      icon: '🌺',
      desc: 'Lush 4 m × 3 m (12 m²) garden showcase'
    },
    flower_bed_tri: {
      id: 'flower_bed_tri',
      name: 'Triangular Flower Bed',
      category: 'flower_bed',
      shape: 'triangle',
      w: 4,
      h: 3,
      rotatable: false,
      resizable: true,
      cost: 0,
      icon: '🔺',
      desc: 'Triangular flower bed (½ × Base × Height)'
    },
    pond: {
      id: 'pond',
      name: 'Koi Pond',
      category: 'water',
      shape: 'rectangle',
      w: 2,
      h: 2,
      rotatable: false,
      cost: 0,
      icon: '💧',
      desc: 'Tranquil 2 m × 2 m pond with lilypads'
    },
    bench: {
      id: 'bench',
      name: 'Garden Bench',
      category: 'furniture',
      shape: 'rectangle',
      w: 2,
      h: 1,
      rotatable: true,
      cost: 0,
      icon: '🪑',
      desc: 'Warm wooden bench (2 m × 1 m)'
    },
    path: {
      id: 'path',
      name: 'Walking Path',
      category: 'path',
      shape: 'rectangle',
      w: 3,
      h: 1,
      rotatable: true,
      cost: 0,
      icon: '🪨',
      desc: 'Cobblestone walkway (3 m × 1 m)'
    },
    path_tile: {
      id: 'path_tile',
      name: 'Stepping Stone',
      category: 'path',
      shape: 'rectangle',
      w: 1,
      h: 1,
      rotatable: false,
      cost: 0,
      icon: '⬜',
      desc: 'Single 1 m × 1 m stone path tile'
    },
    tree: {
      id: 'tree',
      name: 'Shade Tree',
      category: 'plant',
      shape: 'rectangle',
      w: 1,
      h: 1,
      rotatable: false,
      cost: 0,
      icon: '🌳',
      desc: 'Leafy shade tree (1 m²)'
    },
    flowers: {
      id: 'flowers',
      name: 'Wildflowers',
      category: 'plant',
      shape: 'rectangle',
      w: 1,
      h: 1,
      rotatable: false,
      cost: 0,
      icon: '🌼',
      desc: 'Cheerful flower cluster (1 m²)'
    },
    grass_patch: {
      id: 'grass_patch',
      name: 'Clover Turf',
      category: 'plant',
      shape: 'rectangle',
      w: 2,
      h: 1,
      rotatable: true,
      cost: 0,
      icon: '🌿',
      desc: 'Lush clover grass patch (2 m²)'
    },
    light: {
      id: 'light',
      name: 'Garden Lantern',
      category: 'shop',
      shape: 'rectangle',
      w: 1,
      h: 1,
      rotatable: false,
      cost: 15,
      icon: '🏮',
      desc: 'Warm glowing garden lamp (1 m²)'
    },
    fountain: {
      id: 'fountain',
      name: 'Stone Fountain',
      category: 'shop',
      shape: 'rectangle',
      w: 2,
      h: 2,
      rotatable: false,
      cost: 30,
      icon: '⛲',
      desc: 'Sparkling 2 m × 2 m fountain'
    },
    sakura_tree: {
      id: 'sakura_tree',
      name: 'Sakura Tree',
      category: 'shop',
      shape: 'rectangle',
      w: 1,
      h: 1,
      rotatable: false,
      cost: 40,
      icon: '🌸',
      desc: 'Rare pink cherry blossom tree (1 m²)'
    },
    lotus_pond: {
      id: 'lotus_pond',
      name: 'Golden Lotus Pond',
      category: 'shop',
      shape: 'rectangle',
      w: 2,
      h: 2,
      rotatable: false,
      cost: 50,
      icon: '🪷',
      desc: 'Magical glowing lotus pond (2 m × 2 m)'
    },
    rose_pavilion: {
      id: 'rose_pavilion',
      name: 'Rose Pavilion',
      category: 'shop',
      shape: 'rectangle',
      w: 3,
      h: 2,
      rotatable: true,
      cost: 60,
      icon: '🌹',
      desc: 'Royal 3 m × 2 m rose pergola'
    }
  },

  isUnlocked(itemId, state) {
    const item = this.ITEMS[itemId];
    if (!item) return false;
    if (item.cost === 0) return true;
    if (state.teacherUnlock) return true;
    return state.unlockedShopItems.includes(itemId);
  },

  getItemArea(item) {
    if (!item) return 0;
    const def = this.ITEMS[item.id];
    if (def && def.shape === 'triangle') {
      return DreamGeometry.triangleArea(item.w, item.h);
    }
    return DreamGeometry.rectangleArea(item.w, item.h);
  },

  // Renders rich custom SVG art for each placed garden object at (px, py, pw, ph)
  renderItemSVG(placed, cellPx, isSelected = false, showTriGuides = false) {
    const def = this.ITEMS[placed.id];
    if (!def) return '';
    const x = placed.x * cellPx;
    const y = placed.y * cellPx;
    const w = placed.w * cellPx;
    const h = placed.h * cellPx;
    const pad = 3;

    let art = '';
    switch (placed.id) {
      case 'flower_bed_small':
      case 'flower_bed_large':
      case 'flower_bed_grand':
      case 'rose_pavilion': {
        const bg = placed.id === 'rose_pavilion' ? '#9f1239' : '#78350f';
        const trim = placed.id === 'rose_pavilion' ? '#fda4af' : '#d97706';
        let blossoms = '';
        const flowers = placed.id === 'rose_pavilion' ? ['🌹', '✨', '🌹'] : ['🌷', '🌸', '🌻', '🌼'];
        for (let r = 0; r < placed.h; r++) {
          for (let c = 0; c < placed.w; c++) {
            const fx = x + (c + 0.5) * cellPx;
            const fy = y + (r + 0.62) * cellPx;
            const emoji = flowers[(r * 3 + c) % flowers.length];
            blossoms += `<text x="${fx}" y="${fy}" text-anchor="middle" font-size="${Math.max(14, cellPx * 0.46)}">${emoji}</text>`;
          }
        }
        art = `
          <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="8" fill="${bg}" stroke="${trim}" stroke-width="2.5" />
          <rect x="${x + pad + 4}" y="${y + pad + 4}" width="${w - pad * 2 - 8}" height="${h - pad * 2 - 8}" rx="5" fill="rgba(22, 163, 74, 0.25)" />
          ${blossoms}
        `;
        break;
      }

      case 'flower_bed_tri': {
        const pts = `${x + pad},${y + h - pad} ${x + w - pad},${y + h - pad} ${x + w / 2},${y + pad}`;
        const guideSvg = (isSelected || showTriGuides) ? `
          <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,3" />
          <line x1="${x + w / 2}" y1="${y + pad}" x2="${x + w / 2}" y2="${y + h - pad}" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4,3" />
          <polyline points="${x + w / 2},${y + h - pad - 10} ${x + w / 2 + 10},${y + h - pad - 10} ${x + w / 2 + 10},${y + h - pad}" fill="none" stroke="#fbbf24" stroke-width="1.8" />
        ` : '';
        art = `
          ${guideSvg}
          <polygon points="${pts}" fill="#831843" stroke="#f472b6" stroke-width="2.6" stroke-linejoin="round" />
          <text x="${x + w / 2}" y="${y + h * 0.68}" text-anchor="middle" font-size="${Math.max(15, cellPx * 0.44)}">🌷🌸</text>
        `;
        break;
      }

      case 'pond':
      case 'lotus_pond': {
        const isLotus = placed.id === 'lotus_pond';
        art = `
          <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="18" fill="${isLotus ? '#0369a1' : '#0284c7'}" stroke="${isLotus ? '#fde047' : '#7dd3fc'}" stroke-width="3" />
          <ellipse cx="${x + w * 0.48}" cy="${y + h * 0.5}" rx="${w * 0.34}" ry="${h * 0.3}" fill="rgba(56, 189, 248, 0.35)" />
          <circle cx="${x + w * 0.32}" cy="${y + h * 0.36}" r="${Math.max(6, cellPx * 0.16)}" fill="#22c55e" />
          <circle cx="${x + w * 0.68}" cy="${y + h * 0.66}" r="${Math.max(7, cellPx * 0.18)}" fill="#16a34a" />
          <text x="${x + w * 0.52}" y="${y + h * 0.56}" text-anchor="middle" font-size="${Math.max(16, cellPx * 0.45)}">${isLotus ? '🪷' : '🐟'}</text>
        `;
        break;
      }

      case 'fountain': {
        const cx = x + w / 2;
        const cy = y + h / 2;
        art = `
          <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="14" fill="#334155" stroke="#94a3b8" stroke-width="2.5" />
          <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.36}" fill="#0ea5e9" stroke="#bae6fd" stroke-width="2.5" />
          <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.18}" fill="#e0f2fe" />
          <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="${Math.max(16, cellPx * 0.46)}">⛲</text>
        `;
        break;
      }

      case 'bench': {
        art = `
          <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="7" fill="rgba(146, 64, 14, 0.9)" stroke="#fbbf24" stroke-width="2" />
          <line x1="${x + 8}" y1="${y + h * 0.36}" x2="${x + w - 8}" y2="${y + h * 0.36}" stroke="#d97706" stroke-width="2" />
          <line x1="${x + 8}" y1="${y + h * 0.64}" x2="${x + w - 8}" y2="${y + h * 0.64}" stroke="#d97706" stroke-width="2" />
          <text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="${Math.max(14, cellPx * 0.46)}">🪑</text>
        `;
        break;
      }

      case 'path':
      case 'path_tile': {
        let stones = '';
        for (let r = 0; r < placed.h; r++) {
          for (let c = 0; c < placed.w; c++) {
            const sx = x + c * cellPx + cellPx * 0.16;
            const sy = y + r * cellPx + cellPx * 0.18;
            stones += `<rect x="${sx}" y="${sy}" width="${cellPx * 0.68}" height="${cellPx * 0.64}" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="2" />`;
            stones += `<circle cx="${sx + cellPx * 0.22}" cy="${sy + cellPx * 0.25}" r="2.2" fill="#94a3b8" />`;
          }
        }
        art = `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="6" fill="rgba(71, 85, 105, 0.35)" />${stones}`;
        break;
      }

      case 'tree':
      case 'sakura_tree': {
        const isSakura = placed.id === 'sakura_tree';
        const cx = x + w / 2;
        const cy = y + h / 2;
        art = `
          <ellipse cx="${cx + 2}" cy="${cy + 5}" rx="${w * 0.38}" ry="${h * 0.34}" fill="rgba(0,0,0,0.22)" />
          <circle cx="${cx}" cy="${cy}" r="${w * 0.38}" fill="${isSakura ? '#f472b6' : '#15803d'}" stroke="${isSakura ? '#fbcfe8' : '#4ade80'}" stroke-width="2.2" />
          <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="${Math.max(16, cellPx * 0.52)}">${isSakura ? '🌸' : '🌳'}</text>
        `;
        break;
      }

      case 'light': {
        const cx = x + w / 2;
        const cy = y + h / 2;
        art = `
          <circle cx="${cx}" cy="${cy}" r="${w * 0.45}" fill="rgba(250, 204, 21, 0.28)" />
          <circle cx="${cx}" cy="${cy}" r="${w * 0.22}" fill="#fde047" stroke="#ca8a04" stroke-width="2" />
          <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="${Math.max(14, cellPx * 0.44)}">🏮</text>
        `;
        break;
      }

      case 'grass_patch': {
        art = `
          <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="10" fill="rgba(74, 222, 128, 0.38)" stroke="#4ade80" stroke-width="1.8" stroke-dasharray="4,3" />
          <text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${Math.max(14, cellPx * 0.42)}">🌿 ☘️</text>
        `;
        break;
      }

      default: {
        art = `
          <circle cx="${x + w / 2}" cy="${y + h / 2}" r="${Math.min(w, h) * 0.36}" fill="rgba(255,255,255,0.18)" />
          <text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="${Math.max(15, cellPx * 0.48)}">${def.icon}</text>
        `;
      }
    }

    const selectionHalo = isSelected ? `
      <rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="8"
        fill="rgba(250, 204, 21, 0.18)" stroke="#facc15" stroke-width="3" class="dg-selected-pulse" />
    ` : '';

    return `
      <g class="dg-placed-obj" data-uid="${placed.uid}" style="cursor: grab;">
        ${art}
        ${selectionHalo}
        <text x="${x + w / 2}" y="${y + h - 5}" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800"
          style="text-shadow: 0 1px 3px rgba(0,0,0,0.85); pointer-events:none;">${placed.w}×${placed.h}</text>
      </g>
    `;
  }
};

window.DreamCatalog = DreamCatalog;
