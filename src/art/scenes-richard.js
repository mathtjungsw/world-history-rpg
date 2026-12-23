import { INK } from './palette.js';
import { SIZE, curve, ellipse, limb, shape } from './pixels.js';
import { banner, flakes, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { field, fire, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { arches, barge, candle, crowd, guards, hall, keep, room, street, table } from './scenes-jeanne.js';
import { dame } from './scenes-napoleon.js';
import { castle, city, dunes, line, pavilion, tents } from './scenes-saladin.js';
import { rider } from './scenes-steppe.js';
import { rain } from './scenes-tang.js';
import { flat } from './terrain.js';

// 리처드 편의 배경. 푸아티에와 메시나, 아크레, 뒤른슈타인, 샤토가야르의 모습은 모두 게임용 각색이다.

// 붉은 금발에 붉은 겉옷을 입은 리처드. hat을 주면 관이나 투구를 쓴다.
const king = (p, x, y, size, more = {}) => person(p, x, y, size, INK.angevin, { hat: INK.ginger, ...more });
const crown = (p, x, y, size) => p.paint(shape([[x - 5 * size, y], [x - 5 * size, y - 6 * size], [x - 2 * size, y - 3 * size], [x, y - 7 * size], [x + 2 * size, y - 3 * size], [x + 5 * size, y - 6 * size], [x + 5 * size, y]], { round: 0.1 }), INK.bronze, { tone: 1.2 });
const cross = (p, x, y, size, ink = INK.bronze) => p.paint(limb(x, y, 1.4 * size, x, y - 24 * size, 1.4 * size), ink, { tone: 0.9 }).paint(limb(x - 6 * size, y - 17 * size, 1.4 * size, x + 6 * size, y - 17 * size, 1.4 * size), ink, { tone: 1 });
// 누운 사람과 침상
const bed = (p, x, y, half, quilt, hair = INK.ginger) => {
  p.paint(flat(x - half, y, half * 2, 9, -0.2), INK.leather, { tone: 0.5 }).paint(curve([[x - half + 4, y], [x - half + 12, y - 8], [x + half * 0.2, y - 10], [x + half - 4, y - 4], [x + half - 1, y + 1], [x - half + 4, y + 2]]), quilt, { tone: 0.4 });
  p.paint(ellipse(x - half + 8, y - 6, 5.4, 4.8), INK.skin, { tone: 0.5 }).paint(curve([[x - half + 2, y - 5], [x - half + 4, y - 12], [x - half + 12, y - 11], [x - half + 14, y - 7], [x - half + 8, y - 8]]), hair, { tone: 0.4 });
};
// 돌관과 누운 조각
const tomb = (p, x, y, size, robe) => {
  p.paint(flat(x - 20 * size, y - 9 * size, 40 * size, 11 * size), INK.stone, { tone: 0.3, detail: (px) => (Math.floor(px) % 8 === 0 ? -0.9 : 0.1) }).paint(flat(x - 21 * size, y - 11 * size, 42 * size, 3 * size), INK.stone, { tone: 1 });
  p.paint(curve([[x - 15 * size, y - 11 * size], [x - 9 * size, y - 16 * size], [x + 10 * size, y - 15 * size], [x + 18 * size, y - 11 * size]]), robe, { tone: 0.4 }).paint(ellipse(x - 14 * size, y - 14 * size, 3.6 * size, 3 * size), INK.cream, { tone: 0.6 });
  crown(p, x - 18 * size, y - 13 * size, 0.6 * size);
};
const fleet = (p, list, team = INK.angevin) => { for (const [x, y, size, type] of list) ship(p, type ?? 'trireme', team, x, y, size); };
const chest = (p, x, y, size) => p.paint(flat(x - 9 * size, y - 9 * size, 18 * size, 10 * size), INK.leather, { tone: 0.3 }).paint(curve([[x - 9 * size, y - 9 * size], [x - 7 * size, y - 15 * size], [x + 7 * size, y - 15 * size], [x + 9 * size, y - 9 * size]]), INK.leather, { tone: 0.8 }).paint(flat(x - 1.6 * size, y - 15 * size, 3.2 * size, 16 * size), INK.bronze, { tone: 0.8 });
const coins = (p, x, y, size, ink = INK.silver) => { for (const [dx, dy] of [[-6, 0], [-1, 1], [4, 0], [-4, -3], [2, -3], [-1, -6]]) p.paint(ellipse(x + dx * size, y + dy * size, 2.8 * size, 1.9 * size), ink, { tone: 1 }); };
const flower = (p, x, y, ink) => p.paint(ellipse(x, y, 1.6, 1.6), ink, { tone: 1 });
const stoneBlock = (p, x, y, size) => p.paint(shape([[x - 5 * size, y - 4 * size], [x + 4 * size, y - 5 * size], [x + 6 * size, y + 1 * size], [x - 4 * size, y + 3 * size]], { round: 0.1 }), INK.ashlar, { tone: 0.6 });
const falcon = (p, x, y, size) => p.paint(curve([[x - 3 * size, y], [x - 4 * size, y - 7 * size], [x, y - 11 * size], [x + 4 * size, y - 7 * size], [x + 3 * size, y + 5 * size]]), INK.leather, { tone: 0.4 }).paint(ellipse(x, y - 10 * size, 3 * size, 2.8 * size), INK.cream, { tone: 0.5 }).dot(INK.bronze, 3, Math.round(x + 2 * size), Math.round(y - 10 * size), 2, 1);

export const RICHARD = {
  oxfordNursery() {
    const p = room({ hearth: true });
    for (const [x, ink] of [[22, INK.angevin], [42, INK.water]]) {
      p.paint(curve([[x - 9, 78], [x - 7, 88], [x + 7, 88], [x + 9, 78]]), INK.leather, { tone: 0.6 }).paint(ellipse(x, 78, 7, 4), ink, { tone: 0.6 }).paint(ellipse(x - 3, 75, 3, 2.8), INK.pale, { tone: 0.8 });
      p.paint(limb(x - 10, 91, 1.2, x + 10, 91, 1.2), INK.leather, { tone: 0.2 });
    }
    dame(p, 58, 92, 1.2, INK.leather, INK.snow);
    return p;
  },
  poitiersChurch() {
    const p = hall({ glass: true, rug: INK.angevin });
    cross(p, 48, 44, 0.9);
    p.paint(flat(34, 56, 28, 9), INK.cream, { tone: 0.6 });
    candle(p, 38, 56); candle(p, 58, 56);
    person(p, 28, 88, 1.15, INK.snow, { hat: INK.snow });
    person(p, 68, 88, 1.15, INK.dong, { hat: INK.snow });
    king(p, 48, 92, 1);
    p.paint(limb(58, 92, 1, 58, 56, 1), INK.leather, { tone: 0.8 }).paint(shape([[59, 56], [74, 60], [59, 66]], { round: 0.1 }), INK.aquitaine, { tone: 0.8 });
    dame(p, 84, 92, 1.05, INK.pompey, INK.leather);
    return p;
  },
  henryKneel() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 34);
    ridge(p, INK.leaf, 50, 12, 5, -0.5);
    keep(p, 74, 56, 0.6, -0.4);
    field(p, 56, INK.grass, -0.2);
    pavilion(p, 18, 70, 1.2, INK.plantagenet);
    guards(p, [70, 82, 92], 82, 0.85, INK.plantagenet);
    person(p, 40, 88, 1.25, INK.plantagenet, { hat: INK.bronze });
    // 무릎을 꿇고 엎드린 아들
    p.paint(curve([[54, 92], [55, 83], [62, 80], [70, 86], [72, 93]]), INK.angevin, { tone: 0.4 }).paint(ellipse(55, 83, 4, 3.8), INK.ginger, { tone: 0.5 });
    p.paint(limb(62, 96, 1.2, 80, 94, 0.9), INK.steel, { tone: 1 });
    return p;
  },
  henryCourt() {
    const p = hall({ rug: INK.plantagenet });
    p.paint(flat(38, 40, 20, 34), INK.leather, { tone: 0.2 }).paint(shape([[38, 40], [48, 30], [58, 40]], { round: 0.1 }), INK.bronze, { tone: 0.6 });
    person(p, 48, 76, 1.2, INK.plantagenet, { hat: INK.bronze });
    banner(p, INK.plantagenet, 14, 12, 18);
    banner(p, INK.plantagenet, 80, 12, 18);
    king(p, 36, 94, 1.15);
    person(p, 66, 93, 0.95, INK.egypt, { hat: INK.black });
    return p;
  },
  martelAshes() {
    const p = room({ night: true });
    p.paint(ellipse(48, 82, 38, 10), INK.ashlar, { tone: -0.2, detail: (x, y) => ((Math.floor(x) * 7 + Math.floor(y) * 5) % 9 === 0 ? 0.9 : -0.1) });
    p.paint(curve([[22, 82], [30, 76], [56, 75], [76, 80], [76, 86], [24, 87]]), INK.sand, { tone: 0.3 }).paint(ellipse(26, 79, 6, 5), INK.pale, { tone: 0.6 }).paint(curve([[18, 80], [20, 71], [30, 72], [33, 77], [26, 75]]), INK.yellow, { tone: 0.4 });
    p.paint(limb(32, 82, 1, 46, 88, 0.9), INK.bronze, { tone: 0.4 });
    candle(p, 12, 72); candle(p, 84, 72);
    person(p, 66, 74, 1.1, INK.leaf, { hat: INK.leather });
    person(p, 46, 70, 1, INK.snow, { hat: INK.leather });
    return p;
  },
  poetPrisoner() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.leaf, 44, 14, 9, -0.2);
    castle(p, 72, 50, 0.9, -0.2);
    fire(p, 66, 34, 0.5);
    field(p, 50, INK.grass, 0.1);
    pavilion(p, 16, 70, 1.3, INK.angevin);
    king(p, 34, 90, 1.25);
    person(p, 60, 90, 1.15, INK.aquitaine, { hat: INK.dong });
    p.paint(ellipse(70, 88, 6, 7, 20), INK.bronze, { tone: 0.5 }).paint(limb(73, 82, 1.2, 79, 71, 1), INK.leather, { tone: 0.6 });
    guards(p, [82, 92], 88, 1, INK.angevin);
    return p;
  },
  toursCross() {
    const p = hall({ night: true, glass: true });
    cross(p, 48, 58, 1.5, INK.leather);
    person(p, 34, 90, 1.25, INK.snow, { hat: INK.bronze });
    king(p, 60, 92, 1.15);
    p.paint(limb(47, 80, 1.1, 47, 70, 1.1), INK.rome, { tone: 1 }).paint(limb(43, 74, 1.1, 51, 74, 1.1), INK.rome, { tone: 1 });
    for (const x of [8, 16, 80, 88]) candle(p, x, 74);
    return p;
  },
  openCouncil() {
    const p = sky(INK.roof, (y) => 1.4 + y / 38);
    ridge(p, INK.leaf, 48, 12, 3, -0.7);
    woods(p, [[8, 52, 1], [88, 52, 1.1]], -0.4);
    field(p, 50, INK.grass, -0.4);
    crowd(p, 60, 0.7, 6, 94, -0.3);
    person(p, 30, 84, 1.15, INK.plantagenet, { hat: INK.bronze });
    person(p, 68, 84, 1.15, INK.capet, { hat: INK.bronze });
    p.paint(curve([[48, 92], [48, 82], [54, 77], [60, 84], [60, 92]]), INK.angevin, { tone: 0.4 }).paint(ellipse(54, 75, 4.6, 4.6), INK.ginger, { tone: 0.5 });
    banner(p, INK.plantagenet, 12, 40, 20);
    banner(p, INK.capet, 82, 40, 20);
    return p;
  },
  fontevraud() {
    const p = hall({ tone: -1.2, night: true });
    p.paint(flat(26, 76, 48, 9), INK.stone, { tone: 0.2 }).paint(curve([[30, 76], [36, 69], [58, 68], [72, 73], [73, 77]]), INK.plantagenet, { tone: 0.3 }).paint(ellipse(33, 72, 5, 4.6), INK.pale, { tone: 0.6 });
    crown(p, 27, 72, 0.7);
    for (const x of [18, 82]) { p.paint(limb(x, 90, 1.2, x, 72, 1), INK.bronze, { tone: 0.5 }); candle(p, x, 72); }
    for (const x of [8, 90]) dame(p, x, 90, 1, INK.black, INK.snow);
    king(p, 50, 95, 1.1);
    return p;
  },
  westminsterCrown() {
    const p = hall({ glass: true, rug: INK.angevin });
    p.paint(flat(36, 38, 24, 36), INK.leather, { tone: 0.3 }).paint(shape([[36, 38], [48, 24], [60, 38]], { round: 0.1 }), INK.bronze, { tone: 0.7 });
    king(p, 48, 78, 1.3, { hat: INK.bronze });
    crown(p, 48, 47, 1.2);
    person(p, 26, 84, 1.15, INK.snow, { hat: INK.snow });
    person(p, 72, 84, 1.15, INK.dong, { hat: INK.bronze });
    crowd(p, 96, 0.9, 4, 34, -0.2); crowd(p, 96, 0.9, 66, 96, -0.2);
    return p;
  },
  treasureHall() {
    const p = hall({ tone: -0.7 });
    table(p, 48, 72, 30);
    coins(p, 38, 71, 1); coins(p, 58, 71, 0.9, INK.bronze);
    p.paint(flat(66, 66, 9, 5), INK.cream, { tone: 0.8 });
    king(p, 48, 71, 1.15);
    person(p, 22, 88, 1.15, INK.pompey, { hat: INK.black });
    chest(p, 74, 92, 1); chest(p, 54, 94, 0.8);
    return p;
  },
  rhoneCrossing() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.far, 38, 14, 4, 0.2);
    street(p, 44, -0.2, 0.55);
    waves(p, INK.water, 46, 0.2);
    arches(p, 50, -0.2, true);
    for (const [x, y] of [[36, 60], [48, 64], [60, 58]]) p.paint(limb(x - 6, y, 1.2, x + 5, y - 3, 1), INK.leather, { tone: 0.5 }).paint(ellipse(x, y + 3, 6, 1.6), INK.snow, { tone: 0.5 });
    for (const x of [10, 28, 46, 64, 82]) p.paint(curve([[x - 9, 80], [x - 6, 86], [x + 6, 86], [x + 9, 80]]), INK.leather, { tone: 0.3 });
    p.paint(flat(0, 78, SIZE, 3), INK.leather, { tone: 0.9 });
    line(p, 6, 92, 80, 0.7, INK.crusader, { hat: INK.steel, spear: true });
    king(p, 48, 94, 1);
    return p;
  },
  hawkVillage() {
    const p = sky(INK.dawn, (y) => 1.9 + y / 40);
    ridge(p, INK.rock, 48, 18, 6, 0.1);
    field(p, 54, INK.sand, 0);
    for (const [x, s] of [[18, 1.2], [80, 1.1]]) p.paint(flat(x - 14 * s, 44, 28 * s, 24), INK.cream, { tone: 0 }).paint(shape([[x - 17 * s, 45], [x, 31], [x + 17 * s, 45]], { round: 0.1 }), INK.roof, { tone: 0.2 }).paint(flat(x - 4, 55, 8, 13), INK.black, { tone: 0.4 });
    king(p, 46, 88, 1.25);
    falcon(p, 57, 74, 1);
    for (const [x, y] of [[74, 86], [86, 90], [8, 88]]) { person(p, x, y, 1, INK.stone, { hat: INK.leather }); p.paint(limb(x + 6, y - 10, 1.2, x + 9, y - 26, 1.6), INK.leather, { tone: 0.6 }); }
    return p;
  },
  messinaFleet() {
    const p = sky(INK.far, (y) => 2.2 + y / 40);
    p.paint(shape([[2, 48], [34, 16], [44, 20], [80, 48]], { round: 0.3 }), INK.far, { tone: 0.2 }).paint(curve([[37, 16], [32, 6], [44, 2], [48, 10], [42, 17]]), INK.ashlar, { tone: 0.5 });
    waves(p, INK.sea, 46, 0.3);
    fleet(p, [[74, 58, 0.4], [28, 60, 0.42], [54, 74, 0.62]]);
    field(p, 84, INK.sand, 0.1);
    crowd(p, 95, 0.8, 4, 94);
    return p;
  },
  penanceChapel() {
    const p = hall({ tone: -1.1 });
    cross(p, 48, 48, 1.1);
    for (const [x, ink] of [[20, INK.snow], [34, INK.dong], [62, INK.dong], [76, INK.snow]]) person(p, x, 80, 1.05, ink, { hat: INK.snow });
    p.paint(curve([[36, 95], [38, 86], [50, 83], [62, 88], [66, 95]]), INK.cream, { tone: 0.3 }).paint(ellipse(40, 87, 4.6, 4.2), INK.ginger, { tone: 0.5 });
    for (const dy of [0, 2, 4]) p.paint(limb(24, 92 + dy, 0.7, 36, 90 + dy, 0.6), INK.leather, { tone: 0.8 });
    return p;
  },
  reedField() {
    const p = sky(INK.far, (y) => 2 + y / 44);
    ridge(p, INK.leaf, 46, 14, 8, 0);
    wall(p, 40, 14, INK.stone, { tone: -0.2 });
    field(p, 54, INK.grass, 0.1);
    rider(p, 28, 86, 1.15, INK.angevin, INK.horse);
    rider(p, 72, 86, 1.15, INK.capet, INK.black);
    p.paint(limb(34, 62, 1, 62, 58, 0.8), INK.bamboo, { tone: 1 }).paint(limb(66, 63, 1, 40, 55, 0.8), INK.bamboo, { tone: 0.6 });
    for (const [x, y] of [[48, 52], [53, 49], [44, 48]]) p.paint(limb(x, y, 0.8, x + 4, y - 3, 0.6), INK.bamboo, { tone: 1.2 });
    crowd(p, 64, 0.55, 2, 96, -0.2);
    return p;
  },
  cataniaGift() {
    const p = hall({ ink: INK.sand, tone: -0.5, rug: INK.messina });
    table(p, 48, 74, 26);
    for (const [x, ink] of [[30, INK.bronze], [40, INK.silver], [60, INK.dong], [68, INK.bronze]]) p.paint(ellipse(x, 71, 5, 4), ink, { tone: 0.7 });
    p.paint(limb(34, 80, 1.3, 64, 78, 1.6), INK.steel, { tone: 1.2 }).paint(limb(38, 76, 1.2, 39, 84, 1.2), INK.bronze, { tone: 1 });
    king(p, 24, 92, 1.25);
    person(p, 74, 92, 1.05, INK.messina, { hat: INK.bronze, skin: INK.tan });
    return p;
  },
  candleFleet() {
    const p = starry();
    waves(p, INK.sea, 48, -1.1);
    fleet(p, [[14, 60, 0.36], [84, 58, 0.36], [28, 72, 0.44], [80, 76, 0.48]]);
    ship(p, 'trireme', INK.angevin, 52, 90, 0.86);
    p.paint(ellipse(74, 62, 11, 11), INK.dawn, { tone: 1.4, edge: false, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 2 === 0 }).paint(flat(71, 57, 6, 10), INK.bronze, { tone: 0.6 }).paint(ellipse(74, 61, 2.2, 3.6), INK.dawn, { tone: 3 });
    return p;
  },
  figField() {
    const p = sky(INK.far, (y) => 2.2 + y / 40);
    waves(p, INK.sea, 40, 0.4);
    field(p, 50, INK.grass, 0.2);
    for (const [x, y] of [[10, 62], [28, 57], [70, 57], [88, 62]]) { p.paint(limb(x, y, 1.6, x, y - 13, 1.3), INK.leather, { tone: 0.3 }).paint(ellipse(x, y - 19, 10, 9), INK.leaf, { tone: 0.2 }); for (const [dx, dy] of [[-4, -18], [3, -22], [5, -16]]) flower(p, x + dx, y + dy, INK.dong); }
    rider(p, 34, 90, 1.25, INK.dong, INK.horse);
    crown(p, 36, 58, 0.7);
    rider(p, 74, 88, 1.05, INK.cyprus, INK.xiongnu);
    return p;
  },
  limassolChapel() {
    const p = hall({ ink: INK.cream, tone: -0.4, glass: true, rug: INK.rome });
    cross(p, 48, 46, 0.9);
    person(p, 48, 72, 1.05, INK.snow, { hat: INK.bronze });
    king(p, 36, 92, 1.25, { hat: INK.bronze });
    dame(p, 60, 92, 1.2, INK.snow, INK.hair);
    crown(p, 60, 62, 0.8);
    for (const [x, y, ink] of [[12, 80, INK.rome], [18, 84, INK.yellow], [82, 82, INK.rome], [76, 86, INK.snow], [8, 88, INK.yellow], [88, 90, INK.rome]]) flower(p, x, y, ink);
    return p;
  },
  silverChainHall() {
    const p = hall({ ink: INK.sand, tone: -0.7 });
    person(p, 52, 84, 1.15, INK.cyprus, { hat: INK.bronze, skin: INK.tan });
    dame(p, 68, 86, 0.95, INK.snow, INK.hair);
    for (let i = 0; i < 9; i += 1) p.paint(ellipse(32 + i * 2.6, 74 + Math.sin(i * 0.7) * 3, 1.9, 1.4), INK.silver, { tone: 1.4 });
    king(p, 24, 90, 1.25);
    guards(p, [86], 88, 1.1, INK.angevin);
    return p;
  },
  acreBonfires() {
    const p = starry();
    city(p, 44, -1);
    field(p, 44, INK.sand, -1.1);
    for (const [x, y, s] of [[14, 62, 0.6], [34, 58, 0.45], [54, 60, 0.45], [74, 58, 0.45], [88, 66, 0.6], [44, 72, 0.6], [22, 80, 0.8], [76, 82, 0.8]]) fire(p, x, y, s);
    tents(p, [[26, 68, 0.55], [64, 70, 0.6], [90, 78, 0.6]], INK.crusader);
    king(p, 50, 94, 1.15);
    line(p, 8, 34, 94, 0.8, INK.crusader, { hat: INK.steel });
    line(p, 66, 92, 95, 0.8, INK.angevin, { hat: INK.steel });
    return p;
  },
  mudBanner() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    wall(p, 26, 34, INK.stone, { towers: [20, 74] });
    field(p, 60, INK.leather, -0.3);
    banner(p, INK.angevin, 72, 6, 20);
    p.paint(limb(28, 88, 1.2, 66, 80, 1.1), INK.leather, { tone: 0.6 }).paint(shape([[46, 85], [66, 80], [72, 90], [50, 95]], { round: 0.3 }), INK.rome, { tone: 0.3 }).paint(shape([[49, 89], [69, 84], [70, 87], [50, 92]], { round: 0.1 }), INK.snow, { tone: 0.4 });
    king(p, 34, 82, 1.2);
    person(p, 82, 86, 1.15, INK.rome, { hat: INK.yellow });
    person(p, 14, 86, 1.05, INK.snow, { hat: INK.snow });
    return p;
  },
  philippeSail() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 34);
    sun(p, 74, 34);
    waves(p, INK.sea, 42, 0.2);
    fleet(p, [[70, 60, 0.6], [34, 54, 0.4]], INK.capet);
    field(p, 74, INK.sand, 0);
    king(p, 26, 92, 1.25);
    line(p, 50, 92, 92, 0.85, INK.capet, { hat: INK.steel });
    return p;
  },
  // 언덕과 까마귀, 빈 밧줄만 보인다.
  ayyadieHill() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 34);
    dunes(p, 54, -0.5);
    city(p, 46, -0.9);
    for (const [x, y] of [[22, 26], [34, 18], [52, 28], [66, 14], [78, 24]]) p.paint(limb(x - 5, y - 2, 0.9, x, y, 1.1), INK.black, { tone: 0 }).paint(limb(x, y, 1.1, x + 5, y - 2, 0.9), INK.black, { tone: 0 });
    p.paint(limb(18, 80, 1, 42, 76, 1), INK.bamboo, { tone: 0.3 }).paint(limb(50, 84, 1, 80, 78, 1), INK.bamboo, { tone: 0.2 });
    king(p, 48, 94, 1.15, { tone: -0.4 });
    return p;
  },
  saphadinTent() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 40);
    dunes(p, 52, 0);
    p.paint(curve([[4, 78], [10, 40], [48, 14], [86, 40], [92, 78]]), INK.ayyubid, { tone: 0.2, detail: (x) => (Math.floor(x) % 12 < 2 ? -0.8 : 0.1) }).paint(curve([[18, 80], [24, 48], [48, 34], [72, 48], [78, 80]]), INK.black, { tone: 1 });
    p.paint(ellipse(48, 86, 38, 9), INK.rome, { tone: 0, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 3)) % 3 === 0 ? 0.9 : 0) });
    table(p, 48, 78, 11);
    for (const x of [43, 48, 53]) p.paint(ellipse(x, 76, 2.6, 2.4), x === 48 ? INK.rome : INK.yellow, { tone: 0.9 });
    king(p, 28, 90, 1.2);
    person(p, 68, 90, 1.2, INK.water, { hat: INK.cream, skin: INK.tan });
    return p;
  },
  nubaRainCamp() {
    const p = sky(INK.ashlar, (y) => 0.4 + y / 40);
    ridge(p, INK.rock, 44, 18, 6, -0.4);
    field(p, 52, INK.leather, -0.5);
    tents(p, [[16, 66, 0.9], [78, 64, 0.9]], INK.crusader);
    pavilion(p, 48, 62, 1, INK.angevin, -0.2);
    p.paint(ellipse(66, 86, 16, 3.4), INK.water, { tone: 0 }).paint(ellipse(18, 90, 13, 3), INK.water, { tone: 0 });
    person(p, 36, 90, 1.15, INK.black, { hat: INK.steel });
    king(p, 54, 92, 1.15, { hat: INK.steel });
    rain(p, 5); flakes(p, 24, 3);
    return p;
  },
  ascalonWork() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    waves(p, INK.sea, 40, 0.3);
    field(p, 48, INK.sand, 0);
    for (const [x, h] of [[58, 22], [70, 30], [84, 16]]) p.paint(flat(x - 7, 66 - h, 14, h), INK.stone, { tone: 0, detail: (px, py) => (Math.floor(py) % 5 === 0 || Math.floor(px + Math.floor(py / 5) * 4) % 9 === 0 ? -0.8 : 0.1) });
    for (const [x, y] of [[62, 72], [76, 74], [90, 72], [68, 78]]) stoneBlock(p, x, y, 0.9);
    for (const [x, ink, hat] of [[14, INK.snow, INK.leather], [32, INK.crusader, INK.steel], [68, INK.black, INK.leather]]) { person(p, x, 90, 1.1, ink, { hat }); stoneBlock(p, x + 8, 76, 0.8); }
    king(p, 50, 91, 1.2); stoneBlock(p, 59, 75, 1.1);
    return p;
  },
  tyreStreet() {
    const p = sky(INK.dawn, (y) => 1 + y / 36);
    for (const [x, w, h] of [[0, 30, 58], [66, 30, 62]]) p.paint(flat(x, 66 - h, w, h + 8), INK.cream, { tone: -0.5, detail: (px, py) => (Math.floor(py) % 7 === 0 ? -0.6 : 0.1) }).paint(flat(x + 10, 26, 8, 12), INK.black, { tone: 0.4 });
    paving(p, 72, INK.stone, -0.5);
    p.paint(shape([[30, 72], [66, 72], [96, 100], [0, 100]], { round: 0 }), INK.sand, { tone: -0.2 });
    rider(p, 48, 82, 1.05, INK.crusader, INK.xiongnu);
    for (const x of [18, 80]) { person(p, x, 92, 1.05, INK.black, { hat: INK.black }); p.paint(limb(x + (x < 48 ? 8 : -8), 78, 0.9, x + (x < 48 ? 13 : -13), 72, 0.7), INK.steel, { tone: 1.2 }); }
    return p;
  },
  priestTent() {
    const p = sky(INK.night, (y) => 0.6 + y / 60);
    field(p, 60, INK.sand, -0.7);
    for (const [x, y] of [[76, 58], [88, 60]]) fire(p, x, y, 0.4);
    line(p, 66, 92, 66, 0.5, INK.crusader, { hat: INK.steel });
    p.paint(curve([[-4, 92], [2, 34], [36, 8], [62, 36], [66, 92]]), INK.angevin, { tone: -0.1, detail: (x) => (Math.floor(x) % 11 < 2 ? -0.8 : 0.1) }).paint(curve([[12, 92], [16, 46], [36, 30], [52, 48], [56, 92]]), INK.black, { tone: 0.9 });
    candle(p, 20, 74);
    bed(p, 36, 82, 17, INK.dong);
    person(p, 76, 92, 1.15, INK.black, { hat: INK.leather });
    return p;
  },
  montjoieView() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 34);
    ridge(p, INK.rock, 46, 12, 4, 0.3);
    city(p, 52, 0.3);
    field(p, 60, INK.rock, 0);
    p.paint(curve([[-4, 100], [-4, 74], [30, 66], [62, 74], [80, 100]]), INK.sand, { tone: 0.1 });
    // 방패를 들어 눈을 가린 왕
    king(p, 34, 90, 1.3, { hat: INK.steel });
    p.paint(shape([[38, 52], [50, 52], [50, 66], [44, 74], [38, 66]], { round: 0.5 }), INK.rome, { tone: 0.6 }).paint(limb(41, 60, 1, 47, 60, 1), INK.bronze, { tone: 1 });
    person(p, 70, 92, 1.05, INK.crusader, { hat: INK.steel });
    return p;
  },
  jaffaSickbed() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    waves(p, INK.sea, 40, 0.4);
    field(p, 56, INK.sand, 0);
    p.paint(curve([[2, 88], [8, 38], [48, 10], [88, 38], [94, 88]]), INK.angevin, { tone: 0.1, detail: (x) => (Math.floor(x) % 12 < 2 ? -0.8 : 0.1) }).paint(curve([[14, 88], [20, 46], [48, 30], [76, 46], [82, 88]]), INK.far, { tone: 1.6 });
    bed(p, 42, 82, 22, INK.angevin);
    p.paint(shape([[70, 82], [84, 82], [81, 91], [73, 91]], { round: 0.3 }), INK.bamboo, { tone: 0.4 });
    for (const [x, y] of [[73, 80], [77, 79], [81, 80]]) p.paint(ellipse(x, y, 2.6, 2.8), INK.yellow, { tone: 0.8 });
    person(p, 68, 78, 1, INK.snow, { hat: INK.snow });
    return p;
  },
  adriaticShore() {
    const p = sky(INK.night, (y) => 0.8 + y / 50);
    waves(p, INK.sea, 44, -0.7);
    ship(p, 'trireme', INK.leather, 72, 58, 0.55);
    p.paint(shape([[84, 44], [90, 20], [104, 12], [104, 60]], { round: 0.3 }), INK.rock, { tone: -0.6 });
    field(p, 66, INK.sand, -0.7);
    rain(p, 9);
    person(p, 40, 90, 1.2, INK.stone, { hat: INK.leather });
    person(p, 20, 92, 1.05, INK.black, { hat: INK.leather });
    p.paint(ellipse(55, 74, 4, 4), INK.bronze, { tone: 1.2 }).paint(ellipse(55, 74, 2.2, 2.2), INK.night, { tone: 0.6 }).paint(ellipse(55, 69, 2.6, 2.4), INK.rome, { tone: 1.6 });
    return p;
  },
  viennaKitchen() {
    const p = room({ night: true, hearth: true });
    p.paint(limb(64, 58, 1, 94, 58, 1), INK.iron, { tone: 0.8 }).paint(ellipse(79, 57, 6, 3.6), INK.leather, { tone: 0.7 });
    person(p, 58, 90, 1.2, INK.stone, { hat: INK.ginger });
    person(p, 22, 88, 1.2, INK.rome, { hat: INK.yellow });
    guards(p, [8, 36], 84, 1.05, INK.capet);
    return p;
  },
  durnstein() {
    const p = starry();
    p.paint(ellipse(18, 18, 6, 6), INK.cream, { tone: 1.6 });
    p.paint(shape([[34, 84], [44, 46], [58, 36], [84, 34], [100, 44], [100, 84]], { round: 0.3 }), INK.rock, { tone: -0.4 });
    castle(p, 70, 40, 0.95, -0.7);
    p.paint(flat(68, 18, 4, 6), INK.dawn, { tone: 2.6 });
    waves(p, INK.water, 78, -0.9);
    p.paint(curve([[-4, 96], [-4, 76], [20, 72], [44, 82], [50, 96]]), INK.grass, { tone: -1 });
    person(p, 24, 90, 1.15, INK.leaf, { hat: INK.yellow });
    p.paint(ellipse(34, 80, 5, 5.6, 20), INK.bronze, { tone: 0.5 }).paint(limb(37, 76, 1, 42, 66, 0.9), INK.leather, { tone: 0.8 });
    return p;
  },
  speyerCourt() {
    const p = hall({ rug: INK.black });
    p.paint(flat(37, 34, 22, 40), INK.leather, { tone: 0.2 }).paint(shape([[37, 34], [48, 22], [59, 34]], { round: 0.1 }), INK.bronze, { tone: 0.6 });
    person(p, 48, 74, 1.2, INK.yellow, { hat: INK.bronze });
    for (const [x, ink] of [[12, INK.pompey], [24, INK.dong], [72, INK.leaf], [84, INK.rome]]) person(p, x, 82, 1, ink, { hat: INK.leather });
    king(p, 48, 95, 1.15);
    return p;
  },
  ransomChests() {
    const p = hall({ tone: -0.8, night: true });
    for (const [x, y, s] of [[20, 80, 1], [76, 80, 1], [30, 92, 1.1], [68, 92, 1.1]]) { chest(p, x, y, s); coins(p, x, y - 14 * s, 0.7 * s); }
    for (const x of [44, 53]) p.paint(curve([[x - 3, 74], [x + 3, 74], [x + 2, 79], [x, 81], [x - 2, 79]]), INK.silver, { tone: 1 }).paint(limb(x, 81, 0.9, x, 85, 0.9), INK.silver, { tone: 0.8 }).paint(limb(x - 3, 86, 0.9, x + 3, 86, 0.9), INK.silver, { tone: 0.8 });
    dame(p, 48, 72, 1.25, INK.pompey, INK.snow);
    crown(p, 48, 40, 0.7);
    candle(p, 8, 72); candle(p, 88, 72);
    return p;
  },
  sherwoodOaks() {
    const p = sky(INK.leaf, (y) => 1.4 + y / 50);
    for (const [x, w, t] of [[12, 5, -0.8], [34, 4, -1.1], [62, 4, -1.1], [86, 6, -0.7]]) p.paint(limb(x, 0, w, x, 70, w + 2), INK.leather, { tone: t });
    field(p, 62, INK.grass, -0.1);
    for (const [x, y, r] of [[8, 10, 20], [36, 4, 18], [62, 6, 18], [90, 12, 20]]) p.paint(ellipse(x, y, r, r * 0.8), INK.leaf, { tone: -0.1, detail: (px, py) => ((Math.floor(px / 3) + Math.floor(py / 3)) % 3 === 0 ? 0.9 : -0.2) });
    // 사슴
    p.paint(ellipse(74, 68, 8, 4.4), INK.ginger, { tone: 0.4 }).paint(limb(80, 66, 1.8, 84, 58, 1.6), INK.ginger, { tone: 0.5 }).paint(ellipse(86, 57, 3.4, 2.4), INK.ginger, { tone: 0.7 });
    for (const x of [68, 71, 78, 81]) p.paint(limb(x, 70, 0.9, x, 80, 0.8), INK.ginger, { tone: 0 });
    p.paint(limb(85, 55, 0.7, 82, 47, 0.6), INK.cream, { tone: 0.6 }).paint(limb(86, 55, 0.7, 91, 47, 0.6), INK.cream, { tone: 0.6 });
    rider(p, 34, 90, 1.2, INK.angevin, INK.horse);
    return p;
  },
  lisieuxRoom() {
    const p = room({ hearth: true });
    king(p, 30, 88, 1.25);
    p.paint(curve([[48, 93], [48, 83], [54, 78], [62, 85], [63, 93]]), INK.plantagenet, { tone: 0.4 }).paint(ellipse(53, 77, 4.4, 4.4), INK.black, { tone: 0.6 });
    table(p, 78, 82, 14);
    p.paint(ellipse(78, 79, 9, 2), INK.silver, { tone: 0.6 }).paint(curve([[69, 78], [75, 74], [83, 76], [89, 73], [88, 79], [82, 78], [75, 80]]), INK.dong, { tone: 1 });
    return p;
  },
  hermitHall() {
    const p = hall({ rug: INK.angevin });
    p.paint(flat(58, 40, 22, 40), INK.leather, { tone: 0.2 }).paint(shape([[58, 40], [69, 28], [80, 40]], { round: 0.1 }), INK.bronze, { tone: 0.6 });
    king(p, 69, 82, 1.3, { hat: INK.bronze });
    person(p, 28, 92, 1.2, INK.leather, { hat: INK.stone });
    p.paint(limb(40, 92, 1.1, 41, 58, 1.1), INK.leather, { tone: 0.7 });
    person(p, 90, 90, 1, INK.snow, { hat: INK.leather });
    return p;
  },
  chateauGaillard() {
    const p = sky(INK.dawn, (y) => 1.9 + y / 40);
    ridge(p, INK.leaf, 52, 14, 5, -0.1);
    p.paint(shape([[26, 82], [38, 48], [56, 40], [88, 42], [104, 56], [104, 82]], { round: 0.3 }), INK.cream, { tone: -0.2, detail: (x, y) => (Math.floor(y + x * 0.2) % 8 === 0 ? -0.6 : 0.1) });
    castle(p, 70, 45, 1.15, 0.4);
    p.paint(flat(64, 4, 12, 18), INK.ashlar, { tone: 0.8 });
    for (const x of [64, 68, 72]) p.paint(flat(x, 1, 2.6, 4), INK.ashlar, { tone: 1 });
    banner(p, INK.angevin, 47, 14, 16);
    waves(p, INK.water, 76, 0.2);
    barge(p, 74, 90, 0.5);
    p.paint(curve([[-4, 100], [-4, 80], [22, 76], [44, 88], [48, 100]]), INK.grass, { tone: 0.2 });
    king(p, 22, 92, 1.15);
    return p;
  },
  chalusTent() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 38);
    field(p, 60, INK.grass, -0.8);
    castle(p, 84, 56, 0.6, -0.8);
    p.paint(curve([[-4, 94], [2, 34], [40, 6], [72, 36], [76, 94]]), INK.angevin, { tone: -0.1, detail: (x) => (Math.floor(x) % 11 < 2 ? -0.8 : 0.1) }).paint(curve([[8, 94], [12, 46], [40, 26], [62, 48], [66, 94]]), INK.black, { tone: 1 });
    candle(p, 16, 68);
    bed(p, 34, 82, 20, INK.cream);
    person(p, 60, 92, 1.1, INK.stone, { hat: INK.leather });
    for (let i = 0; i < 4; i += 1) p.paint(ellipse(56 + i * 2.6, 80, 1.6, 1.2), INK.iron, { tone: 1 });
    guards(p, [82], 92, 1.1, INK.angevin);
    return p;
  },
  lionTomb() {
    const p = hall({ glass: true, tone: -0.8 });
    tomb(p, 62, 74, 0.95, INK.plantagenet);
    tomb(p, 36, 92, 1.25, INK.angevin);
    for (const x of [8, 90]) { p.paint(limb(x, 92, 1.2, x, 76, 1), INK.bronze, { tone: 0.5 }); candle(p, x, 76); }
    dame(p, 80, 94, 1.15, INK.black, INK.snow);
    return p;
  },
};
