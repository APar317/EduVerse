/**
 * DREAM GARDEN WORLD — catalog.js
 * Cartoon-Game SVG Illustrations & Measurable Footprints for Every Garden Decoration
 */

const DreamCatalog = {
  THEMES: {
    meadow: { id: 'meadow', name: 'Sunny Meadow', cost: 0, cls: '', turfA: '#4ade80', turfB: '#22c55e', frame: '#854d0e' },
    sunset: { id: 'sunset', name: 'Golden Sunset', cost: 40, cls: 'theme-sunset', turfA: '#a3e635', turfB: '#84cc16', frame: '#7c2d12' },
    twilight: { id: 'twilight', name: 'Enchanted Dew', cost: 55, cls: 'theme-twilight', turfA: '#34d399', turfB: '#10b981', frame: '#0f766e' }
  },

  ITEMS: {
    flower_bed_small: { id: 'flower_bed_small', name: 'Flower Bed', cat: 'flower_bed', shape: 'rectangle', w: 2, h: 2, rotatable: false, cost: 0, icon: '🌷' },
    flower_bed_large: { id: 'flower_bed_large', name: 'Large Flower Bed', cat: 'flower_bed', shape: 'rectangle', w: 3, h: 2, rotatable: true, cost: 0, icon: '🌸' },
    flower_bed_grand: { id: 'flower_bed_grand', name: 'Grand Flower Bed', cat: 'flower_bed', shape: 'rectangle', w: 4, h: 3, rotatable: true, cost: 0, icon: '🌺' },
    flower_bed_tri:   { id: 'flower_bed_tri',   name: 'Triangular Bed',   cat: 'flower_bed', shape: 'triangle',  w: 4, h: 3, rotatable: false, cost: 0, icon: '🔺' },
    pond:             { id: 'pond',             name: 'Koi Pond',         cat: 'water',      shape: 'rectangle', w: 2, h: 2, rotatable: false, cost: 0, icon: '💧' },
    bench:            { id: 'bench',            name: 'Garden Bench',     cat: 'furniture',  shape: 'rectangle', w: 2, h: 1, rotatable: true,  cost: 0, icon: '🪑' },
    path:             { id: 'path',             name: 'Walking Path',     cat: 'path',       shape: 'rectangle', w: 3, h: 1, rotatable: true,  cost: 0, icon: '🪨' },
    path_tile:        { id: 'path_tile',        name: 'Stepping Stone',   cat: 'path',       shape: 'rectangle', w: 1, h: 1, rotatable: false, cost: 0, icon: '⬜' },
    tree:             { id: 'tree',             name: 'Oak Tree',         cat: 'plant',      shape: 'rectangle', w: 1, h: 1, rotatable: false, cost: 0, icon: '🌳' },
    flowers:          { id: 'flowers',          name: 'Wildflowers',      cat: 'plant',      shape: 'rectangle', w: 1, h: 1, rotatable: false, cost: 0, icon: '🌼' },
    grass_patch:      { id: 'grass_patch',      name: 'Clover Patch',     cat: 'plant',      shape: 'rectangle', w: 2, h: 1, rotatable: true,  cost: 0, icon: '🌿' },
    light:            { id: 'light',            name: 'Garden Light',     cat: 'shop',       shape: 'rectangle', w: 1, h: 1, rotatable: false, cost: 15, icon: '🏮' },
    fountain:         { id: 'fountain',         name: 'Fountain',         cat: 'shop',       shape: 'rectangle', w: 2, h: 2, rotatable: false, cost: 30, icon: '⛲' },
    sakura_tree:      { id: 'sakura_tree',      name: 'Sakura Tree',      cat: 'shop',       shape: 'rectangle', w: 1, h: 1, rotatable: false, cost: 40, icon: '🌸' },
    lotus_pond:       { id: 'lotus_pond',       name: 'Lotus Pond',       cat: 'shop',       shape: 'rectangle', w: 2, h: 2, rotatable: false, cost: 50, icon: '🪷' },
    rose_pavilion:    { id: 'rose_pavilion',    name: 'Rose Pavilion',    cat: 'shop',       shape: 'rectangle', w: 3, h: 2, rotatable: true,  cost: 60, icon: '🌹' }
  },

  isUnlocked(id, st) {
    const it = this.ITEMS[id];
    if (!it) return false;
    return it.cost === 0 || st.teacherUnlock || (st.unlockedShopItems || []).includes(id);
  },

  areaOf(item) {
    const def = this.ITEMS[item.id];
    if (def && def.shape === 'triangle') return DreamGeometry.triangleArea(item.w, item.h);
    return DreamGeometry.rectangleArea(item.w, item.h);
  },

  renderPlacedSVG(item, cs, isSelected, showTriGuides, triExtra = {}) {
    const def = this.ITEMS[item.id];
    if (!def) return '';
    const x = item.x * cs, y = item.y * cs, w = item.w * cs, h = item.h * cs, pad = 3;
    let body = '';

    if (['flower_bed_small', 'flower_bed_large', 'flower_bed_grand', 'rose_pavilion'].includes(item.id)) {
      const soil = item.id === 'rose_pavilion' ? '#881337' : '#78350f';
      const edge = item.id === 'rose_pavilion' ? '#fb7185' : '#b45309';
      const icons = item.id === 'rose_pavilion' ? ['🌹', '✨', '🌹'] : ['🌷', '🌸', '🌻', '🌼'];
      let blooms = '';
      for (let r = 0; r < item.h; r++) {
        for (let c = 0; c < item.w; c++) {
          blooms += `<text class="dg-bloom" x="${x + (c + 0.5) * cs}" y="${y + (r + 0.65) * cs}" text-anchor="middle" font-size="${Math.max(15, cs * 0.48)}">${icons[(r * 3 + c) % icons.length]}</text>`;
        }
      }
      body = `
        <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="9" fill="${soil}" stroke="${edge}" stroke-width="3" />
        <rect x="${x + pad + 4}" y="${y + pad + 4}" width="${w - pad * 2 - 8}" height="${h - pad * 2 - 8}" rx="6" fill="rgba(34,197,94,0.2)" />
        ${blooms}
      `;
    } else if (item.id === 'flower_bed_tri') {
      const pts = `${x + pad},${y + h - pad} ${x + w - pad},${y + h - pad} ${x + w / 2},${y + pad}`;
      const showG = (isSelected || showTriGuides);
      const rectBox = showG ? `
        <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="6" fill="rgba(255,255,255,0.22)" stroke="#fef08a" stroke-width="2.4" stroke-dasharray="6,3" />
      ` : '';
      const slant = triExtra && triExtra.triSlant;
      const triFence = triExtra && triExtra.triFenced;
      const slantLabels = slant ? `
        <text x="${x + w * 0.24 - 4}" y="${y + h * 0.48}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="900" style="paint-order:stroke;stroke:#78350f;stroke-width:3.5px;">${slant}m</text>
        <text x="${x + w * 0.76 + 4}" y="${y + h * 0.48}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="900" style="paint-order:stroke;stroke:#78350f;stroke-width:3.5px;">${slant}m</text>
      ` : '';
      const frontGuides = showG ? `
        <line x1="${x + w / 2}" y1="${y + pad + 2}" x2="${x + w / 2}" y2="${y + h - pad}" stroke="#fde047" stroke-width="2.4" stroke-dasharray="5,3" />
        <polyline points="${x + w / 2},${y + h - pad - 11} ${x + w / 2 + 11},${y + h - pad - 11} ${x + w / 2 + 11},${y + h - pad}" fill="none" stroke="#fde047" stroke-width="2" />
        <text x="${x + w / 2 + 16}" y="${y + h * 0.46}" fill="#fef08a" font-size="11" font-weight="900" style="paint-order:stroke;stroke:#831843;stroke-width:3px;">H=${item.h}m</text>
        <text x="${x + w / 2}" y="${y + h - pad - 5}" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="900" style="paint-order:stroke;stroke:#831843;stroke-width:3px;">Base = ${item.w}m</text>
        ${slantLabels}
      ` : '';
      body = `
        ${rectBox}
        <polygon points="${pts}" fill="rgba(157, 23, 77, 0.88)" stroke="${triFence ? '#92400e' : '#fbcfe8'}" stroke-width="${triFence ? 6 : 3}" stroke-linejoin="round" />
        ${triFence ? `<polygon points="${pts}" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="4,10" stroke-linejoin="round" />` : ''}
        <text class="dg-bloom" x="${x + w / 2}" y="${y + h * 0.62}" text-anchor="middle" font-size="${Math.max(16, cs * 0.46)}">🌷🌸</text>
        ${frontGuides}
      `;
    } else if (item.id === 'pond' || item.id === 'lotus_pond') {
      const lotus = item.id === 'lotus_pond';
      body = `
        <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="20" fill="#0ea5e9" stroke="${lotus ? '#fde047' : '#bae6fd'}" stroke-width="3.5" />
        <ellipse cx="${x + w * 0.48}" cy="${y + h * 0.5}" rx="${w * 0.34}" ry="${h * 0.28}" fill="rgba(224,242,254,0.35)" />
        <circle cx="${x + w * 0.3}" cy="${y + h * 0.35}" r="7" fill="#16a34a" />
        <circle cx="${x + w * 0.72}" cy="${y + h * 0.68}" r="8" fill="#15803d" />
        <text x="${x + w * 0.52}" y="${y + h * 0.57}" text-anchor="middle" font-size="${Math.max(16, cs * 0.46)}">${lotus ? '🪷' : '🐟'}</text>
      `;
    } else if (item.id === 'fountain') {
      const cx = x + w / 2, cy = y + h / 2;
      body = `
        <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="14" fill="#cbd5e1" stroke="#64748b" stroke-width="3" />
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.36}" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2.5" />
        <text x="${cx}" y="${cy + 7}" text-anchor="middle" font-size="${Math.max(18, cs * 0.5)}">⛲</text>
      `;
    } else if (item.id === 'bench') {
      body = `
        <rect x="${x + pad}" y="${y + pad}" width="${w - pad * 2}" height="${h - pad * 2}" rx="8" fill="#92400e" stroke="#fde68a" stroke-width="2.2" />
        <text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="${Math.max(16, cs * 0.48)}">🪑</text>
      `;
    } else if (item.id === 'path' || item.id === 'path_tile') {
      let stones = '';
      for (let r = 0; r < item.h; r++) {
        for (let c = 0; c < item.w; c++) {
          const sx = x + c * cs + cs * 0.14, sy = y + r * cs + cs * 0.16;
          stones += `<rect x="${sx}" y="${sy}" width="${cs * 0.72}" height="${cs * 0.68}" rx="9" fill="#e2e8f0" stroke="#64748b" stroke-width="2" />`;
        }
      }
      body = `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="7" fill="rgba(100,116,139,0.28)" />${stones}`;
    } else if (item.id === 'tree' || item.id === 'sakura_tree') {
      const sak = item.id === 'sakura_tree';
      const cx = x + w / 2, cy = y + h / 2;
      body = `
        <ellipse cx="${cx + 2}" cy="${cy + 5}" rx="${w * 0.4}" ry="${h * 0.35}" fill="rgba(0,0,0,0.2)" />
        <circle cx="${cx}" cy="${cy}" r="${w * 0.38}" fill="${sak ? '#f9a8d4' : '#15803d'}" stroke="${sak ? '#fdf2f8' : '#86efac'}" stroke-width="2.5" />
        <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="${Math.max(17, cs * 0.54)}">${sak ? '🌸' : '🌳'}</text>
      `;
    } else if (item.id === 'light') {
      const cx = x + w / 2, cy = y + h / 2;
      body = `
        <circle cx="${cx}" cy="${cy}" r="${w * 0.46}" fill="rgba(254, 240, 138, 0.45)" />
        <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="${Math.max(16, cs * 0.5)}">🏮</text>
      `;
    } else {
      body = `
        <text class="dg-bloom" x="${x + w / 2}" y="${y + h / 2 + 7}" text-anchor="middle" font-size="${Math.max(17, cs * 0.52)}">${def.icon}</text>
      `;
    }

    const halo = isSelected ? `
      <rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="9"
        fill="${def.shape === 'triangle' ? 'none' : 'rgba(253, 224, 71, 0.25)'}" stroke="#fef08a" stroke-width="3.5" class="dg-cell-glow" />
    ` : '';

    return `
      <g class="dg-placed-obj" data-uid="${item.uid}" style="cursor: grab;">
        ${body}
        ${halo}
      </g>
    `;
  }
};

window.DreamCatalog = DreamCatalog;
