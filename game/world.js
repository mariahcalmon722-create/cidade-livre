import { GRID, CELL, BUILD_MARGIN, districtAt } from './constants';

export const HOUSE_W = 56;
export const HOUSE_H = 44;

export function pseudoRand(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function cellCenter(cx, cy) {
  return { x: cx * CELL + CELL / 2, y: cy * CELL + CELL / 2 };
}

// Lugares garantidos perto do começo e na orla, para sempre haver um de cada.
const FORCED = {
  '4,3': ['bank', 'Banco'], '3,4': ['busstop', 'Ponto de Ônibus'], '5,2': ['firestation', 'Quartel dos Bombeiros'], '4,5': ['electronics', 'Loja de Eletrônicos'],
  '6,4': ['church', 'Igreja'], '5,6': ['workshop', 'Oficina Mecânica'], '9,3': ['busstop', 'Ponto de Ônibus'], '12,12': ['bank', 'Banco'],
  '18,3': ['pier', 'Píer'], '20,4': ['shipyard', 'Estaleiro'], '18,6': ['veraneio', 'Casa de Veraneio'], '21,8': ['veraneio', 'Casa de Veraneio'], '19,18': ['busstop', 'Ponto de Ônibus'],
  '17,10': ['church', 'Igreja'], '22,2': ['pier', 'Píer'],
};
const POOL = {
  orla: [['pier', 'Píer'], ['shipyard', 'Estaleiro'], ['veraneio', 'Casa de Veraneio'], ['veraneio', 'Casa de Veraneio'], ['church', 'Igreja'], ['busstop', 'Ponto de Ônibus'], ['workshop', 'Oficina Mecânica']],
  centro: [['bank', 'Banco'], ['church', 'Igreja'], ['electronics', 'Loja de Eletrônicos'], ['busstop', 'Ponto de Ônibus'], ['workshop', 'Oficina Mecânica'], ['firestation', 'Quartel dos Bombeiros'], ['electronics', 'Loja de Eletrônicos']],
  periferia: [['church', 'Igreja'], ['workshop', 'Oficina Mecânica'], ['busstop', 'Ponto de Ônibus'], ['electronics', 'Loja de Eletrônicos'], ['firestation', 'Quartel dos Bombeiros']],
};
export function generateWorld() {
  const buildings = [];
  const shops = [];
  for (let cy = 0; cy < GRID; cy++) {
    for (let cx = 0; cx < GRID; cx++) {
      const district = districtAt(cx, cy);
      const cxp = cx * CELL, cyp = cy * CELL;
      const isGarageBlock = cx === 2 && cy === 2;
      if (isGarageBlock) {
        shops.push({ x: cxp + CELL / 2, y: cyp + CELL / 2, r: 46, type: 'garage', label: 'Garagem' });
        continue;
      }
      const roll = pseudoRand(cx * 913 + cy * 17 + 7);
      const fz = FORCED[cx + ',' + cy];
      if (fz && !(roll >= 0.09 && roll < 0.12)) { shops.push({ x: cxp + CELL / 2, y: cyp + CELL / 2, r: 40, type: fz[0], label: fz[1] }); continue; }
      if (roll < 0.05) {
        shops.push({ x: cxp + CELL / 2, y: cyp + CELL / 2, r: 40, type: 'weapon', label: 'Loja de Armas' });
        continue;
      } else if (roll < 0.09) {
        shops.push({ x: cxp + CELL / 2, y: cyp + CELL / 2, r: 40, type: 'clothes', label: 'Loja de Roupas' });
        continue;
      } else if (roll < 0.12) {
        shops.push({
          x: cxp + CELL / 2, y: cyp + CELL / 2, r: 40, type: 'house', label: 'Casa à Venda',
          bought: false, price: 5000 + Math.floor(pseudoRand(cx * 3 + cy * 7) * 8000),
        });
        // o corpo da casa é sólido: não dá para atravessar as paredes
        buildings.push({ x: cxp + CELL / 2 - HOUSE_W / 2, y: cyp + CELL / 2 - HOUSE_H / 2, w: HOUSE_W, h: HOUSE_H, district, house: true });
        continue;
      } else if (roll < 0.16) {
        shops.push({ x: cxp + CELL / 2, y: cyp + CELL / 2, r: 40, type: 'store', label: 'Loja de Conveniência' });
      } else if (roll < 0.30) {
        const NEW = [[0.19, 'restaurant', 'Restaurante'], [0.22, 'bakery', 'Padaria'], [0.245, 'school', 'Escola'], [0.27, 'hospital', 'Hospital'], [0.30, 'moradia', 'Casa de Morador']];
        const pick = NEW.find(n => roll < n[0]);
        shops.push({ x: cxp + CELL / 2, y: cyp + CELL / 2, r: 40, type: pick[1], label: pick[2] });
        continue;
      }
      if (roll >= 0.30 && roll < 0.46) {
        const pool = POOL[district] || POOL.centro, pk = pool[Math.floor(((roll - 0.30) / 0.16) * pool.length) % pool.length];
        shops.push({ x: cxp + CELL / 2, y: cyp + CELL / 2, r: 40, type: pk[0], label: pk[1] });
        continue;
      }
      const bw = CELL - BUILD_MARGIN * 2 - pseudoRand(cx * 7 + cy * 13) * 20;
      const bh = CELL - BUILD_MARGIN * 2 - pseudoRand(cx * 11 + cy * 5) * 20;
      buildings.push({
        x: cxp + BUILD_MARGIN + (CELL - BUILD_MARGIN * 2 - bw) / 2,
        y: cyp + BUILD_MARGIN + (CELL - BUILD_MARGIN * 2 - bh) / 2,
        w: Math.max(30, bw), h: Math.max(30, bh),
        district,
      });
    }
  }
  return { buildings, shops };
}

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function collideBuildings(buildings, x, y, w, h) {
  const box = { x: x - w / 2, y: y - h / 2, w, h };
  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    if (Math.abs(b.x + b.w / 2 - x) > CELL || Math.abs(b.y + b.h / 2 - y) > CELL) continue;
    if (rectsOverlap(box, b)) return true;
  }
  return false;
}
