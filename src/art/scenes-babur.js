import { camel, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, ridge, starry, waves } from './scene-parts.js';
import { field, palm, paving, sun } from './scenes-hellas.js';
import { sheep } from './scenes-jeanne.js';
import { winter } from './scenes-napoleon.js';
import { ger } from './scenes-steppe.js';
import { cushion, daylight, divan, dusk, gloom, turban } from './scenes-suleiman.js';
import { lamp } from './scenes-tang.js';
import { adobe, blueDome, carpet, cart, goblet, horseman, khatun, mourner, mudWall, nomad, paper, pennant, poplar, portal, samarkand, scholar, smoke, snowPeaks, soldier, steppe, tears, tray, trellis, troop, worker } from './scenes-timur.js';

// 바부르 편의 배경. 물길 넷이 갈라지는 정원, 천막과 배, 카불의 산비탈은 『바부르나마』의 글과 악바르 때 그린 그림을 따랐고
// 나머지는 게임용 각색이다. 학살이 있었던 곳은 사람이 사라진 자리만 그린다.

const G = INK.babur;

// ---- 사람

// 바부르. age 0 열두 살, 1 떠돌던 때, 2 카불과 인도의 임금
function hero(p, x, y, size, { age = 2, armed = false, ...more } = {}) {
  if (age === 0) return nomad(p, x, y, size, G, { felt: INK.snow, fur: INK.hide, beard: null, ...more });
  if (armed) return soldier(p, x, y, size, G, { metal: INK.bronze, plume: INK.snow, plain: INK.steel, ...more });
  return turban(p, x, y, size, G, { cap: G, plume: age > 1 ? INK.snow : null, beard: INK.hair, long: age > 1 ? 1 : 0, ...more });
}
// 머리 뒤로 밀짚모자를 넘긴 정원지기 굴나르
function gulnar(p, x, y, size, more = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(ellipse(...at(0, -23), 7.6 * size, 5.4 * size), INK.bamboo, { tone: 0.4, detail: (px, py) => (Math.floor(Math.hypot(px - x, (py - y + 23 * size) * 1.5) / size * 1.3) % 2 ? -0.7 : 0.2) });
  gown(p, x, y, size, INK.adobe, INK.hair, { skin: INK.tan, ...more });
  for (const side of [-1, 1]) p.paint(limb(...at(side * 3.7, -20), 0.95 * size, ...at(side * 4, -12.6), 0.7 * size), INK.hair, { tone: 0.5 }).paint(ellipse(...at(side * 4, -12), 0.8 * size, 0.8 * size), G, { tone: 1 });
  p.paint(limb(...at(-3.4, -23.6), 0.75 * size, ...at(3.4, -23.6), 0.75 * size), G, { tone: 0.8 });
}
const lodi = (p, x, y, size, more = {}) => turban(p, x, y, size, INK.india, { cloth: INK.sand, cap: INK.india, beard: INK.hair, ...more });

// ---- 물건

const melon = (p, x, y, r, cut = false) => {
  p.paint(ellipse(x, y, r * 1.35, r), INK.yellow, { tone: 0.5, detail: (px) => (Math.abs((((px - x) / r) * 2.4 + 40) % 1.2) < 0.3 ? -1.1 : 0.3) });
  if (cut) p.paint(curve([[x - r * 1.2, y - r * 0.5], [x, y - r * 0.1], [x + r * 1.2, y - r * 0.5], [x, y - r * 1.1]]), INK.cream, { tone: 1 }).paint(ellipse(x, y - r * 0.56, r * 0.6, r * 0.24), INK.dawn, { tone: 1, edge: false });
  else p.paint(limb(x, y - r, 0.5, x + r * 0.3, y - r * 1.5, 0.5), INK.leaf, { tone: 0.6 });
};
const tulip = (p, x, y, s, ink) => p.paint(limb(x, y, 0.4 * s, x + 0.3 * s, y - 4 * s, 0.35 * s), INK.leaf, { tone: 0.3 }).paint(curve([[x - 1.6 * s, y - 5 * s], [x - 1.7 * s, y - 7.6 * s], [x - 0.4 * s, y - 6.6 * s], [x + 0.3 * s, y - 8.4 * s], [x + 1 * s, y - 6.6 * s], [x + 2.2 * s, y - 7.6 * s], [x + 2 * s, y - 5 * s], [x + 0.3 * s, y - 3.8 * s]]), ink, { tone: 0.8 });
const flowers = (p, top, count, seed, inks) => { for (let i = 0; i < count; i += 1) { const y = top + noise(i, 2, seed) * (92 - top); tulip(p, noise(i, 1, seed) * 96, y, 0.3 + (y - top) / 110, inks[i % inks.length]); } };
const bush = (p, x, y, r, tone = 0, fruit = null) => { for (const [dx, dy, k] of [[-0.6, 0, 0.7], [0.6, 0, 0.7], [0, -0.5, 0.9]]) p.paint(ellipse(x + dx * r, y + dy * r, r * k, r * k * 0.85), INK.leaf, { tone, detail: (px, py) => (cloud(px * 3, py * 3, 4, 3) - 0.5) * 2.4 }); if (fruit) for (let i = 0; i < 7; i += 1) p.paint(ellipse(x + (noise(i, 1, 5) - 0.5) * r * 2, y - r * 0.3 + (noise(i, 2, 5) - 0.5) * r * 1.3, r * 0.13, r * 0.13), fruit, { tone: 1 }); };
const tree = (p, x, y, r, tone = 0, fruit = null) => { p.paint(limb(x, y, r * 0.18, x, y - r * 1.6, r * 0.13), INK.leather, { tone: tone + 0.2 }); bush(p, x, y - r * 1.9, r, tone, fruit); };
// 물길이 넷으로 갈라지는 정원
const fourGarden = (p, top, tone = 0) => {
  field(p, top, INK.grass, tone);
  p.paint(shape([[45, top], [51, top], [62, 98], [34, 98]], { round: 0 }), INK.sand, { tone: tone + 0.3 }).paint(shape([[46.6, top], [49.4, top], [57, 98], [39, 98]], { round: 0 }), INK.water, { tone: tone + 0.6, detail: (x, y) => (Math.sin(y * 1.4 + x) > 0.6 ? 1 : 0) });
  p.paint(flat(0, top + 14, SIZE, 5), INK.sand, { tone: tone + 0.3 }).paint(flat(0, top + 15.4, SIZE, 2.4), INK.water, { tone: tone + 0.6 });
  p.paint(ellipse(48, top + 16.6, 9, 4.4), INK.sand, { tone: tone + 0.5 }).paint(ellipse(48, top + 16.4, 7, 3), INK.water, { tone: tone + 0.8 });
};
const musket = (p, x, y, s, turn = -1) => p.paint(limb(x, y, 1 * s, x + turn * 7 * s, y - 24 * s, 0.7 * s), INK.iron, { tone: 0.8 }).paint(limb(x - turn * 1.6 * s, y + 5 * s, 1.5 * s, x + turn * 1 * s, y - 3 * s, 1.1 * s), INK.leather, { tone: 0.6 });
const bench = (p, x, y, w, ink) => { p.paint(flat(x - w, y - 6, w * 2, 6), INK.leather, { tone: 0.2 }); cushion(p, x, y - 3, w, ink); };
// 갑판에 차일을 친 강배
const barge = (p, x, y, s, ink = G) => {
  p.paint(curve([[x - 30 * s, y - 9 * s], [x - 24 * s, y - 4 * s], [x + 24 * s, y - 4 * s], [x + 31 * s, y - 10 * s], [x + 26 * s, y + 3 * s], [x - 24 * s, y + 3 * s]]), INK.leather, { tone: 0.3, detail: (px, py) => (Math.floor((py - y) / s) % 3 === 0 ? -0.9 : 0.2) });
  p.paint(limb(x - 28 * s, y - 7 * s, 0.9 * s, x + 29 * s, y - 7 * s, 0.9 * s), INK.bronze, { tone: 0.6 });
  for (const dx of [-14, 14]) p.paint(limb(x + dx * s, y - 5 * s, 0.7 * s, x + dx * s, y - 27 * s, 0.7 * s), INK.rome, { tone: 0.5 });
  p.paint(shape([[x - 18 * s, y - 26 * s], [x - 13 * s, y - 32 * s], [x + 13 * s, y - 32 * s], [x + 18 * s, y - 26 * s]], { round: 0.2 }), ink, { tone: 0.6, detail: (px) => (Math.floor((px - x) / s / 3 + 30) % 2 ? 0.8 : -0.4) });
};
// 오른쪽에서 왼쪽으로 흘려 쓴 글 한 줄
const script = (p, from, to, y, ink, seed) => {
  for (let x = to, i = 0; x > from + 3; i += 1) {
    const w = 2.6 + noise(i, 1, seed) * 3; const up = 1 + noise(i, 2, seed) * 1.6;
    p.paint(limb(x, y - up, 0.42, x - w * 0.35, y + 0.5, 0.45), ink, { tone: -0.6, edge: false }).paint(limb(x - w * 0.35, y + 0.5, 0.45, x - w * 0.9, y + 0.2, 0.36), ink, { tone: -0.6, edge: false });
    if (i % 2) p.paint(ellipse(x - w * 0.6, y - 1.6, 0.4, 0.4), ink, { tone: -0.6, edge: false }); else p.paint(ellipse(x - w * 0.6, y + 1.9, 0.4, 0.4), ink, { tone: -0.6, edge: false });
    x -= w + 0.9;
  }
};
const skyDust = (p, y) => { for (const [x, r] of [[10, 18], [38, 22], [68, 20], [92, 16]]) p.paint(ellipse(x, y, r, r * 0.36), INK.sand, { tone: 0.6, edge: false, contrast: 0.6 }); };

export const BABUR = {
  // 살구나무 아래에서 책을 쓰는 임금과 물을 주는 정원지기
  ownBook() {
    const p = daylight();
    snowPeaks(p, 27, 5);
    fourGarden(p, 30, 0.1);
    for (const [x, y] of [[8, 40], [88, 40], [20, 36], [76, 36]]) poplar(p, x, y, 18, 0.1);
    tree(p, 80, 54, 11, 0.2, INK.jin);
    carpet(p, 47, 23, INK.rome, 34);
    hero(p, 33, 55, 1.25, { sit: true, lift: 6.4, look: 0.6, left: [-2.6, -9], right: [3, -10] });
    p.paint(shape([[24, 55], [43, 55], [45, 60], [22, 60]], { round: 0 }), INK.leather, { tone: 0.6 }); paper(p, 34, 55.6, 11, 5); p.paint(limb(37, 53, 0.4, 40.6, 45, 0.6), INK.bamboo, { tone: 1 }).paint(ellipse(43, 54, 1.6, 1.2), INK.black, { tone: 0.6 });
    gulnar(p, 70, 61, 1.2, { look: -0.8, reach: [-6.4, -9] });
    p.paint(curve([[57, 47], [64, 46.6], [65, 54], [58, 54]]), INK.bronze, { tone: 0.6 }).paint(limb(58, 49, 0.7, 53, 46, 0.6), INK.bronze, { tone: 0.8 });
    for (let i = 0; i < 9; i += 1) p.paint(limb(53 - i * 0.2, 46 + i * 1.5, 0.35, 52.6 - i * 0.2, 46.8 + i * 1.5, 0.35), INK.water, { tone: 1.4, edge: false });
    flowers(p, 58, 10, 4, [INK.rome, INK.yellow]);
    return p;
  },
  // 무너지는 비둘기집에서 날아오르는 비둘기 떼
  pigeons() {
    const p = dusk();
    ridge(p, INK.rock, 40, 16, 5, -0.4);
    p.paint(curve([[52, -4], [100, -4], [100, 100], [66, 100], [58, 80], [64, 60], [54, 40], [60, 24]]), INK.adobe, { tone: -0.3, detail: (x, y) => (cloud(x * 1.6, y * 0.6, 8, 4) - 0.5) * 2.4 });
    mudWall(p, 22, 14, { from: 62, to: 96, towers: [80], tone: 0.2 });
    // 벼랑 밖으로 떨어지는 비둘기집
    const loft = (x, y, s, turn) => { const c = Math.cos(turn), n = Math.sin(turn); const at = (dx, dy) => [x + (dx * c - dy * n) * s, y + (dx * n + dy * c) * s]; p.paint(shape([at(-9, 8), at(-9, -6), at(9, -6), at(9, 8)], { round: 0.05 }), INK.sand, { tone: 0.2, detail: (px, py) => (Math.floor((px + py) * 0.7) % 4 === 0 ? -0.7 : 0.1) }); p.paint(shape([at(-11, -6), at(0, -14), at(11, -6)], { round: 0.1 }), INK.rome, { tone: 0.2 }); for (const dx of [-5, 0, 5]) for (const dy of [-1, 4]) p.paint(ellipse(...at(dx, dy), 1.4 * s, 1.6 * s), INK.black, { tone: 0 }); };
    loft(43, 46, 1.2, -0.5);
    for (const [x, y, r] of [[56, 36, 3], [60, 42, 2], [52, 62, 2.4], [38, 66, 3], [58, 54, 1.8], [47, 72, 2]]) p.paint(ellipse(x, y, r, r * 0.8), INK.adobe, { tone: 0.3 });
    const dove = (x, y, s, up) => p.paint(curve([[x - 4 * s, y - 3 * s * up], [x - 1 * s, y - 0.4 * s], [x + 1 * s, y - 0.4 * s], [x + 4 * s, y - 3 * s * up], [x + 1.6 * s, y + 1 * s], [x, y + 1.6 * s], [x - 1.6 * s, y + 1 * s]]), INK.snow, { tone: 0.8 });
    for (let i = 0; i < 20; i += 1) dove(4 + noise(i, 1, 9) * 52, 6 + noise(i, 2, 9) * 44, 0.5 + noise(i, 3, 9) * 0.5, i % 3 ? 1 : -0.6);
    // 하늘 높이 뜬 매
    p.paint(curve([[16, 12], [25, 13], [30, 17], [35, 13], [45, 10], [36, 20], [32, 26], [28, 21]]), INK.leather, { tone: 0.6, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.9 : 0.2) }).paint(ellipse(30, 15, 1.6, 1.8), INK.cream, { tone: 0.8 });
    return p;
  },
  // 물건 더미 앞에서 바늘 하나를 돌려받는 할머니
  giveBack() {
    const p = daylight();
    ridge(p, INK.far, 28, 10, 3, 0.1);
    steppe(p, 28, 0);
    for (const [x, y, s] of [[12, 38, 0.5], [84, 38, 0.52]]) ger(p, x, y, s, G, 0);
    camel(p, 74, 46, 0.7); camel(p, 24, 45, 0.62, { load: INK.water });
    troop(p, [40, 50, 60], 43, 0.6, G, { spear: true });
    for (const [x, y, w, ink] of [[45, 60, 8, INK.rome], [55, 60, 7, INK.water], [50, 54, 7, INK.yellow], [40, 62, 5, INK.leaf], [61, 62, 5, INK.xia]]) p.paint(curve([[x - w, y], [x - w * 0.9, y - w * 0.8], [x, y - w], [x + w * 0.9, y - w * 0.8], [x + w, y]]), ink, { tone: 0.4, detail: (px, py) => (Math.floor((px + py) * 0.6) % 4 === 0 ? -0.9 : 0.2) });
    soldier(p, 32, 62, 1.15, G, { look: 0.8, right: [6.8, -15] });
    p.paint(limb(40, 45, 0.3, 40.6, 41, 0.25), INK.steel, { tone: 2 });
    mourner(p, 70, 61, 1.05, INK.adobe, { look: -0.8, reach: [-7, -16] });
    worker(p, 86, 62, 1, INK.leaf, { look: -0.8, pose: 'open' }); worker(p, 12, 62, 0.95, INK.sand, { look: 0.8, pose: 'raise' });
    return p;
  },
  // 앓아누운 어린 왕의 입에 솜으로 물을 떨어뜨리는 손
  hundredDays() {
    const p = divan({ night: true, tile: INK.timur, seat: INK.xia });
    p.paint(curve([[20, 60], [22, 50], [40, 47], [70, 48], [80, 54], [80, 62]]), INK.timur, { tone: 0.1, detail: (x, y) => (Math.floor((x + y * 1.4) * 0.5) % 4 === 0 ? -0.8 : 0.2) });
    cushion(p, 26, 55, 10, INK.snow); sleeper(p, 29, 48, 5.2, { skin: INK.tan, hat: INK.hair });
    p.paint(curve([[36, 53], [50, 48], [72, 49], [84, 55], [82, 63], [40, 63]]), G, { tone: 0.3, detail: (x, y) => (Math.floor((x - y) * 0.5) % 5 === 0 ? -0.8 : 0.2) });
    khatun(p, 44, 46, 0.98, INK.water, { tall: false, veil: INK.cream, look: -0.8, reach: [-8, -11] });
    p.paint(ellipse(35.4, 35.6, 1.8, 1.4), INK.snow, { tone: 1.2 }); for (const dy of [2.6, 5, 7.4]) p.paint(ellipse(34.4, 35.6 + dy, 0.5, 0.8), INK.water, { tone: 1.8, edge: false });
    scholar(p, 71, 47, 0.98, INK.leaf, { beard: INK.silver, long: 2, look: -0.8, right: [-1, -11], left: [-3.4, -12] }); paper(p, 66, 34, 8, 7);
    soldier(p, 88, 52, 0.95, G, { look: -0.8 });
    lamp(p, 10, 40);
    return p;
  },
  // 석류나무 아래에서 눈물을 닦는 왕과 씨를 심는 굴나르
  khujandTears() {
    const p = gloom();
    ridge(p, INK.rock, 30, 14, 4, -0.2);
    waves(p, INK.water, 30, -0.1);
    p.paint(curve([[-4, 42], [30, 39], [60, 41], [100, 38], [100, 100], [-4, 100]]), INK.grass, { tone: -0.5, detail: (x, y) => (cloud(x, y * 1.6, 8, 5) - 0.5) * 2 });
    for (const x of [78, 86, 93]) mourner(p, x, 47 + (x % 2), 0.6, INK.night, { look: -0.8 });
    tree(p, 24, 55, 14, -0.2, INK.rome); tree(p, 6, 48, 9, -0.4, INK.rome);
    hero(p, 43, 60, 1.22, { age: 1, look: 0, right: [1.6, -18.6], left: [-2.4, -10] }); tears(p, 43, 60, 1.22);
    khatun(p, 58, 58, 1.05, INK.water, { tall: false, veil: INK.cream, look: -0.8, reach: [-7, -14] });
    p.paint(curve([[66, 65], [68, 62], [73, 61], [77, 62.4], [78, 65]]), INK.leather, { tone: 0.2 });
    gulnar(p, 83, 63, 1.12, { look: -0.8, reach: [-7, -10] });
    for (const [x, y] of [[73.6, 53.4], [72.8, 56.4], [73.4, 59.6], [70.4, 61.6]]) p.paint(ellipse(x, y, 0.8, 0.6), INK.cream, { tone: 1.6 });
    return p;
  },
  // 눈 덮인 새벽, 사과처럼 부은 귀를 감싼 왕
  appleEar() {
    const p = winter(36);
    adobe(p, 78, 40, 0.8, -0.2); adobe(p, 90, 39, 0.6, -0.3); mudWall(p, 40, 9, { from: 60, to: 96, towers: [66], tone: -0.2 });
    for (const [x, y] of [[10, 46], [26, 44]]) standing(p, x, y, 0.62, INK.leather, { saddle: INK.rome });
    troop(p, [44, 53], 46, 0.6, G, { spear: true });
    soldier(p, 38, 61, 1.45, G, { metal: INK.bronze, plume: INK.snow, look: 0.7, left: [-5.4, -19] });
    p.paint(ellipse(31.4, 33.6, 3.6, 3.8), INK.rome, { tone: 0.8, detail: (x, y) => (Math.hypot(x - 30, y - 32) < 1.4 ? 1.2 : 0) });
    gulnar(p, 60, 61, 1.2, { look: -0.8, reach: [-7.4, -14] });
    fire(p, 79, 62, 0.6);
    kneeler(p, 91, 62, 0.95, INK.water, { side: -1, hat: INK.leather });
    for (let i = 0; i < 7; i += 1) p.paint(ellipse(6 + i * 4, 60 - (i % 2) * 2, 1.2, 0.7), INK.roof, { tone: -0.2, edge: false });
    flakes(p, 26, 6);
    return p;
  },
  // 작은 성의 방에 둘러앉아 손가락으로 날짜를 세는 사람들
  fourteenDays() {
    const p = trellis({ night: true, felt: INK.leaf, floor: INK.adobe });
    carpet(p, 52, 34, INK.rome);
    nomad(p, 22, 52, 1, INK.water, { sit: true, look: 0.8, right: [6, -16] }); nomad(p, 76, 52, 1, INK.leaf, { sit: true, look: -0.8, left: [-6, -15] });
    hero(p, 48, 48, 1.1, { age: 1, sit: true, lift: 6.4, look: 0, pose: 'open' });
    fire(p, 48, 63, 0.56);
    nomad(p, 34, 60, 1.12, INK.rome, { sit: true, fur: INK.snow, look: 0.8, right: [6.6, -19.6] });
    turban(p, 65, 60, 1.05, INK.xia, { sit: true, lift: 6.4, beard: INK.iron, look: -0.8 });
    for (let i = 0; i < 4; i += 1) p.paint(limb(40 + i * 0.9, 45 - i * 0.2, 0.3, 40.4 + i * 1.1, 42.6 - i * 0.2, 0.28), INK.tan, { tone: 1 });
    lamp(p, 10, 42);
    // 천창 너머 둥근 달
    p.paint(ellipse(48, 5, 7, 4.6), INK.night, { tone: 0.6 }).paint(ellipse(49, 5, 2.6, 2.6), INK.cream, { tone: 2 });
    return p;
  },
  // 나뭇잎을 훑어 여윈 말에게 먹이는 성안
  hungerWalls() {
    const p = gloom();
    blueDome(p, 24, 30, 0.7, { tone: -0.5 }); portal(p, 52, 31, 0.56, { tone: -0.5 });
    mudWall(p, 36, 10, { from: 66, to: 96, towers: [72, 90], tone: -0.4 });
    p.paint(flat(0, 34, SIZE, 62), INK.sand, { tone: -0.7, detail: (x, y) => (cloud(x, y * 1.6, 9, 2) - 0.5) * 1.8 });
    p.paint(limb(82, 60, 2.6, 80, 34, 2), INK.leather, { tone: 0 }); for (const [x, y] of [[70, 28], [90, 26], [76, 22], [92, 34], [68, 36]]) p.paint(limb(80, 37, 1.1, x, y, 0.6), INK.leather, { tone: 0 });
    for (const [x, y] of [[70, 27], [90, 25], [76, 21]]) p.paint(ellipse(x, y, 1.6, 1), INK.leaf, { tone: 0.4 });
    standing(p, 38, 61, 1.1, INK.hide, { saddle: null, tone: -0.3 });
    for (let i = 0; i < 5; i += 1) p.paint(limb(31 + i * 2.4, 46.4, 0.35, 30.6 + i * 2.4, 51, 0.35), INK.leather, { tone: -0.6, edge: false });
    gulnar(p, 66, 61, 1.15, { look: -0.8, reach: [-7, -13] });
    p.paint(curve([[53, 45], [57, 43], [60, 46], [57, 49]]), INK.leaf, { tone: 0.7 }); for (const [x, y] of [[56, 58], [60, 62], [52, 62], [72, 63]]) p.paint(ellipse(x, y, 1.4, 0.8), INK.leaf, { tone: 0.5 });
    p.paint(curve([[74, 62], [75, 54], [86, 54], [87, 62]]), INK.bamboo, { tone: 0.1, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -0.8 : 0.2) }).paint(ellipse(80.5, 53.6, 5.6, 2), INK.leaf, { tone: 0.6 });
    kneeler(p, 12, 61, 0.95, INK.night, { hat: INK.hair, skin: INK.tan });
    return p;
  },
  // 어두운 갈림길에서 돌아보는 누나
  sisterLeft() {
    const p = starry();
    samarkand(p, 32, { blue: 2, tone: -1.1 });
    p.paint(flat(0, 34, SIZE, 62), INK.rock, { tone: -1.1, detail: (x, y) => (cloud(x, y * 1.6, 9, 7) - 0.5) * 1.8 });
    for (const x of [72, 82, 91]) { person(p, x, 50, 0.72, INK.uzbek, { hat: INK.leather, spear: true, tone: -0.3 }); }
    p.paint(limb(66, 52, 0.7, 66, 30, 0.7), INK.leather); flame(p, 66, 32, 0.4);
    horseman(p, 16, 51, 0.62, G, { run: false }); rider(p, 30, 60, 1, INK.night, INK.leather, { hat: INK.black, run: true, skin: INK.tan });
    khatun(p, 56, 62, 1.35, INK.uzbek, { tall: false, veil: INK.snow, look: -0.8, reach: [-8, -15] }); tears(p, 55.6, 62, 1.35);
    p.paint(ellipse(24, 63, 3, 0.8), INK.black, { tone: 0.4, edge: false });
    return p;
  },
  // 빵과 멜론이 쌓인 마을에서 웃으며 먹는 사람들
  dizakBread() {
    const p = daylight();
    ridge(p, INK.far, 26, 10, 5, 0.2);
    for (const [x, y, s] of [[14, 36, 0.9], [84, 36, 0.9], [68, 33, 0.6]]) adobe(p, x, y, s, 0.2, x === 68);
    p.paint(flat(0, 34, SIZE, 62), INK.sand, { tone: 0, detail: (x, y) => (cloud(x, y * 1.6, 9, 2) - 0.5) * 1.6 });
    // 포도 시렁
    for (const x of [27, 69]) p.paint(limb(x, 48, 0.9, x, 18, 0.9), INK.leather, { tone: 0.4 }); p.paint(limb(24, 18, 1, 72, 18, 1), INK.leather, { tone: 0.6 });
    for (let i = 0; i < 9; i += 1) { bush(p, 27 + i * 5.2, 17, 4, 0.1); if (i % 2) for (const [dx, dy] of [[0, 0], [-1.2, 0], [1.2, 0], [-0.6, 1.5], [0.6, 1.5], [0, 3]]) p.paint(ellipse(27 + i * 5.2 + dx, 21 + dy, 0.9, 0.9), INK.safavid, { tone: 0.6 }); }
    carpet(p, 47, 30, G);
    khatun(p, 48, 47, 0.95, INK.water, { tall: false, veil: INK.cream, look: 0 });
    hero(p, 30, 56, 1.12, { age: 1, sit: true, lift: 6.4, look: 0.8, right: [3, -15] });
    gulnar(p, 74, 61, 1.12, { look: -0.8, reach: [-7, -10] });
    tray(p, 47, 58, 11); for (const [x, y] of [[41, 56], [45, 54.6], [50, 55.6], [46, 57.6]]) p.paint(ellipse(x, y, 3.4, 1.5), INK.jin, { tone: 0.6 }).paint(ellipse(x, y - 0.2, 1.6, 0.6), INK.cream, { tone: 0.6, edge: false });
    melon(p, 60, 57, 3.6, true); melon(p, 57, 62, 3); melon(p, 86, 62, 4); melon(p, 92, 59, 3.2);
    nomad(p, 14, 61, 1, INK.rome, { look: 0.8, right: [2, -16] });
    return p;
  },
  // 화덕 곁에서 코끼리 이야기를 들려주는 할머니와 맨발의 왕
  oldGrandmother() {
    const p = new Pixels();
    p.paint(FULL, INK.adobe, { tone: -1, detail: (x, y) => 1.5 - Math.hypot(x - 50, y - 56) / 26 + (cloud(x, y, 6, 3) - 0.5) });
    for (const x of [16, 48, 80]) p.paint(limb(x - 6, -2, 1.6, x + 4, 12, 1.4), INK.leather, { tone: -0.4 }); p.paint(flat(0, 10, SIZE, 3), INK.leather, { tone: -0.2 });
    p.paint(flat(66, 18, 15, 14), INK.night, { tone: 0.6 }); for (const [x, y] of [[69, 21], [76, 24], [72, 28]]) p.dot(INK.cream, 4, x, y, 1, 1);
    p.paint(flat(0, 48, SIZE, 48), INK.sand, { tone: -0.6, detail: (x, y) => 1 - Math.hypot(x - 50, y - 60) / 34 });
    // 벽에 어린 코끼리 그림자
    p.place(1.05, -2, 3); p.paint(curve([[14, 42], [14, 26], [24, 18], [38, 19], [44, 24], [50, 24], [54, 32], [55, 42], [51, 42], [50, 35], [46, 34], [44, 42], [39, 42], [38, 36], [24, 36], [23, 42]]), INK.leather, { tone: -1.4, edge: false }); p.place();
    khatun(p, 26, 59, 1.15, INK.sand, { tall: false, veil: INK.snow, look: 0.8, reach: [7.4, -17] });
    fire(p, 48, 61, 0.7);
    hero(p, 70, 55, 1.2, { age: 1, sit: true, lift: 6.4, look: -0.8, boots: INK.tan });
    for (const [x, s] of [[86, 0.62], [92, 0.56]]) person(p, x, 58, s, x === 86 ? INK.rome : INK.leaf, { look: -0.8, robe: true });
    return p;
  },
  // 샘가의 바위에 글자를 새기는 석수
  springRock() {
    const p = daylight();
    snowPeaks(p, 28, 8);
    p.paint(curve([[-4, 34], [24, 30], [50, 36], [78, 32], [100, 34], [100, 100], [-4, 100]]), INK.grass, { tone: -0.1, detail: (x, y) => (cloud(x, y * 1.6, 8, 5) - 0.5) * 2 });
    poplar(p, 88, 42, 22, 0.1); poplar(p, 80, 41, 18, 0);
    p.paint(curve([[24, 58], [22, 34], [30, 18], [48, 12], [62, 20], [68, 38], [66, 58]]), INK.stone, { tone: 0.1, detail: (x, y) => (cloud(x * 1.4, y * 1.2, 8, 8) - 0.5) * 1.8 });
    p.paint(curve([[31, 44], [31, 28], [38, 21], [50, 20], [58, 27], [59, 44]]), INK.stone, { tone: 0.8 });
    for (let r = 0; r < 5; r += 1) script(p, r < 4 ? 34 : 45, 57, 27 + r * 4, INK.iron, r);
    p.paint(curve([[48, 58], [60, 55], [76, 56], [100, 54], [100, 72], [60, 72], [46, 66]]), INK.water, { tone: 0.5, detail: (x, y) => (Math.sin(y * 1.6 + x * 0.3) > 0.7 ? 1 : 0) });
    worker(p, 27, 62, 1.12, INK.leaf, { back: true, right: [6.8, -16], left: [3.6, -18.6] });
    p.paint(limb(34, 44, 0.7, 38, 43, 0.5), INK.steel, { tone: 1 }).paint(limb(31, 41, 0.6, 34, 38, 0.6), INK.leather, { tone: 0.8 }).paint(flat(32.6, 35, 4.6, 3), INK.iron, { tone: 0.8 });
    hero(p, 70, 60, 1.18, { age: 1, look: -0.8, pose: 'fold' }); sheep(p, 90, 51, 0.6);
    scholar(p, 9, 61, 0.98, INK.persia, { look: 0.8, pose: 'open', beard: INK.hair });
    return p;
  },
  // 빈 겨울 과수원. 물가의 외투와, 글이 끊긴 종이
  karnanGarden() {
    const p = gloom();
    ridge(p, INK.rock, 26, 9, 5, -0.5);
    mudWall(p, 36, 9, { towers: [], tone: -0.5 });
    p.paint(flat(0, 36, SIZE, 60), INK.sand, { tone: -0.8, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 2 });
    for (const [x, y, s] of [[10, 48, 1], [30, 44, 0.7], [64, 43, 0.7], [90, 50, 1.1]]) { p.paint(limb(x, y, 1.6 * s, x + s, y - 13 * s, 1.1 * s), INK.leather, { tone: -0.3 }); for (const [dx, dy] of [[-9, -23], [-4, -27], [3, -28], [10, -22], [12, -17]]) p.paint(limb(x + s, y - 12 * s, 0.9 * s, x + dx * s, y + dy * s, 0.35 * s), INK.leather, { tone: -0.3 }); }
    for (const [x, ink] of [[77, INK.steppe], [84, INK.leather]]) nomad(p, x, 50, 0.74, ink, { look: -0.8 });
    p.paint(curve([[16, 62], [30, 58], [52, 60], [62, 58], [66, 64], [40, 68], [18, 68]]), INK.water, { tone: -0.2, detail: (x, y) => (Math.sin(y * 2 + x * 0.2) > 0.7 ? 0.9 : 0) });
    kneeler(p, 40, 59, 1.35, G, { side: 1, hat: INK.hair, skin: INK.tan });
    p.paint(curve([[20, 58], [21, 53], [27, 52], [32, 55], [31, 59]]), INK.hide, { tone: 0.2, detail: (x, y) => (noise(Math.floor(x * 2), Math.floor(y * 2), 5) - 0.5) * 2 });
    // 바람에 날리는 종이
    for (const [x, y, t] of [[58, 30, 0.3], [68, 20, -0.4], [80, 14, 0.2]]) p.paint(shape([[x - 4, y - 3 + t * 3], [x + 4, y - 4 - t * 3], [x + 4.6, y + 2], [x + 1, y + 3.4 + t], [x - 1, y + 2.4], [x - 4, y + 4]], { round: 0.1 }), INK.cream, { tone: 0.9, detail: (px, py) => (Math.floor(py * 1.5) % 2 === 0 && px < x + 1 ? -1.4 : 0.2) });
    return p;
  },
  // 막대기를 짚고 산길을 오르는 긴 줄
  walkingSticks() {
    const p = dusk();
    snowPeaks(p, 34, 7);
    p.paint(curve([[-4, 44], [22, 40], [48, 34], [74, 40], [100, 34], [100, 100], [-4, 100]]), INK.rock, { tone: -0.3, detail: (x, y) => (cloud(x * 1.2, y * 1.6, 8, 5) - 0.5) * 2.2 });
    p.paint(curve([[-4, 66], [30, 58], [62, 54], [70, 46], [52, 41], [46, 36], [50, 36], [60, 41], [80, 47], [74, 58], [40, 64], [-4, 74]]), INK.sand, { tone: -0.2 });
    const stick = (x, y, s) => p.paint(limb(x, y, 0.5 * s, x + 0.6 * s, y - 17 * s, 0.5 * s), INK.leather, { tone: 0.8 });
    for (const [i, [x, y, s]] of [[48, 38, 0.22], [53, 40, 0.26], [60, 42, 0.32], [67, 45, 0.38], [72, 49, 0.46], [66, 54, 0.56]].entries()) { person(p, x, y, s, [INK.water, INK.rome, INK.leaf, INK.sand, INK.xia, INK.adobe][i], { hat: INK.leather, robe: true }); stick(x - 6 * s, y, s); }
    standing(p, 84, 60, 0.8, INK.hide, { saddle: INK.rome }); 
    khatun(p, 56, 59, 0.86, INK.water, { tall: false, veil: INK.cream, look: -0.8 });
    hero(p, 34, 62, 1.25, { age: 1, look: -0.8, left: [-6, -12], boots: INK.hide, ink: G }); stick(26, 62, 1.25);
    gulnar(p, 14, 63, 1.05, { look: 0.8 }); p.paint(curve([[18, 56], [18, 51], [23, 51], [24, 56], [21, 58]]), INK.hide, { tone: 0.5 }).paint(limb(18.4, 51.4, 0.5, 22.6, 51.4, 0.5), G, { tone: 1 });
    return p;
  },
  // 튤립이 덮은 산기슭에서 꽃을 세는 왕
  kabulGarden() {
    const p = daylight();
    snowPeaks(p, 26, 9);
    p.paint(curve([[-4, 34], [28, 26], [60, 32], [100, 26], [100, 100], [-4, 100]]), INK.grass, { tone: 0.1, detail: (x, y) => (cloud(x, y * 1.6, 8, 5) - 0.5) * 2 });
    mudWall(p, 32, 6, { from: 62, to: 96, towers: [70, 88], tone: 0.2 }); for (const x of [66, 76, 82]) adobe(p, x, 33, 0.4, 0.2);
    for (const x of [8, 14, 50, 56]) poplar(p, x, 36, 14, 0.1);
    flowers(p, 36, 46, 7, [INK.rome, INK.yellow, INK.persia, INK.snow, INK.xia, INK.jin]);
    hero(p, 41, 53, 1.3, { sit: true, lift: 6.4, look: 0.8, right: [6.6, -9.6], left: [-3, -9] });
    tulip(p, 58, 62, 1.7, INK.persia); tulip(p, 52, 63, 1.4, INK.rome);
    gulnar(p, 74, 61, 1.15, { look: -0.8, reach: [-6, -8] }); tulip(p, 78, 63, 0.9, INK.yellow);
    scholar(p, 18, 60, 1.05, INK.water, { look: 0.8, right: [3.4, -10], left: [-2.6, -10] }); paper(p, 20, 49, 8, 6);
    return p;
  },
  // 헤라트의 잔치. 거위 앞에서 난처한 왕
  roastGoose() {
    const p = divan({ night: true, tile: INK.xia, seat: INK.rome, back: INK.leaf });
    carpet(p, 51, 40, INK.water);
    for (const [x, ink] of [[12, INK.leaf], [84, INK.xia]]) scholar(p, x, 51, 0.92, ink, { sit: true, lift: 6.4, beard: INK.hair, right: [2, -13] });
    turban(p, 64, 52, 1.12, INK.persia, { sit: true, lift: 6.4, beard: INK.hair, plume: INK.snow, look: -0.8, left: [-6.4, -10], right: [-1, -9.4] });
    hero(p, 34, 52, 1.15, { sit: true, lift: 6.4, look: 0.8, pose: 'fold' });
    tray(p, 49, 60, 12);
    p.paint(ellipse(49, 56.6, 7, 4.4), INK.adobe, { tone: 0.8, detail: (x, y) => (Math.floor((x - y) * 0.9) % 4 === 0 ? -0.8 : 0.3) }).paint(limb(43, 55, 1.4, 39.6, 51, 1), INK.adobe, { tone: 0.8 }).paint(limb(54, 57, 1.8, 58, 60, 1), INK.adobe, { tone: 0.6 }).paint(ellipse(39, 50.6, 1, 1), INK.cream, { tone: 1 });
    p.paint(limb(57, 50, 0.5, 53, 53.6, 0.35), INK.steel, { tone: 1.6 });
    for (const [x, y] of [[26, 62], [70, 62], [78, 60]]) goblet(p, x, y, 1); melon(p, 18, 61, 2.6);
    lamp(p, 48, 33);
    return p;
  },
  // 눈보라 속, 굴 밖 구덩이에 앉은 왕과 굴에서 새어 나오는 불빛
  snowCave() {
    const p = starry();
    ridge(p, INK.rock, 34, 22, 6, -0.8);
    p.paint(curve([[34, 62], [32, 30], [42, 14], [62, 6], [84, 8], [100, 16], [100, 62]]), INK.rock, { tone: -0.7, detail: (x, y) => (cloud(x * 1.4, y, 8, 4) - 0.5) * 2.2 });
    p.paint(curve([[52, 58], [53, 38], [62, 26], [74, 24], [86, 32], [89, 58]]), INK.dawn, { tone: -0.9, detail: (x, y) => 1.6 - Math.hypot(x - 71, y - 50) / 11 });
    fire(p, 71, 55, 0.5);
    for (const [x, ink] of [[60, INK.water], [82, INK.leaf]]) nomad(p, x, 50, 0.72, ink, { sit: true, look: x < 71 ? 0.8 : -0.8 });
    nomad(p, 52, 60, 0.85, INK.leather, { look: -0.8, left: [-7, -15] });
    p.paint(curve([[34, 6], [48, 8], [60, 2], [80, 4], [100, 8], [100, 16], [84, 9], [62, 7], [44, 14], [36, 26]]), INK.snow, { tone: 0.2 });
    p.paint(curve([[-4, 48], [16, 45], [40, 54], [60, 58], [100, 56], [100, 100], [-4, 100]]), INK.snow, { tone: -0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 12, 4) - 0.5) * 1.8 });
    p.paint(ellipse(25, 59, 16, 6), INK.roof, { tone: -0.6 });
    hero(p, 25, 57, 1.3, { sit: true, lift: 6.4, look: 0.8, pose: 'fold', cloth: INK.snow });
    // 머리와 어깨에 쌓인 눈
    p.paint(curve([[17, 33], [19, 27], [26, 24], [32, 27], [34, 33], [26, 31]]), INK.snow, { tone: 1 }); for (const side of [-1, 1]) p.paint(ellipse(25 + side * 6, 44.4, 3.4, 1.9), INK.snow, { tone: 1 });
    p.paint(curve([[6, 63], [14, 59], [26, 62], [38, 59], [46, 64], [44, 72], [8, 72]]), INK.snow, { tone: 0.4 });
    p.paint(limb(42, 62, 0.7, 45, 45, 0.7), INK.leather, { tone: 0.6 }).paint(curve([[40, 60], [44, 60], [44, 66], [42, 68], [40, 66]]), INK.iron, { tone: 0.6 });
    flakes(p, 60, 9);
    return p;
  },
  // 이불 더미 사이의 사람과 먼저 잔을 비우는 왕
  bedding() {
    const p = divan({ tile: G, seat: INK.leaf, back: INK.rome });
    for (let i = 0; i < 6; i += 1) p.paint(curve([[6, 57 - i * 4], [7, 53 - i * 4], [18, 52.4 - i * 4], [32, 53 - i * 4], [33, 57 - i * 4]]), [INK.rome, INK.yellow, INK.water, INK.xia, INK.leaf, INK.persia][i], { tone: 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.7 : 0.2) });
    sleeper(p, 20, 47, 3.6, { skin: INK.skin, hat: INK.hair, beard: INK.hair });
    khatun(p, 40, 50, 0.96, INK.night, { tall: false, veil: INK.black, look: 0.8 }); khatun(p, 27, 60, 1, INK.leather, { tall: true, look: 0.8 });
    hero(p, 58, 59, 1.25, { look: 0.8, right: [2.2, -16.6], left: [-3, -10] });
    p.paint(ellipse(61, 38.8, 3, 1.1), INK.bronze, { tone: 1.1 }).paint(curve([[58, 39], [64, 39], [62.6, 42], [59.6, 42]]), INK.bronze, { tone: 0.8 });
    kneeler(p, 80, 60, 1.2, INK.leaf, { side: -1, hat: INK.hair, skin: INK.tan });
    tray(p, 70, 63, 5); goblet(p, 70, 62.4, 0.9);
    return p;
  },
  // 저울에 은전을 다는 사람들과 자루를 진 나귀
  silverScales() {
    const p = daylight();
    ridge(p, INK.rock, 28, 14, 6, 0.1);
    mudWall(p, 32, 8, { towers: [20, 76], tone: 0.1 });
    steppe(p, 32, 0);
    for (const [x, y, s] of [[12, 46, 0.7], [84, 45, 0.7]]) { standing(p, x, y, s, INK.iron, { tone: 0.2 }); p.paint(curve([[x - 6, y - 7], [x - 5, y - 13], [x + 1, y - 13], [x + 2, y - 7]]), INK.sand, { tone: 0.4 }); }
    p.paint(limb(48, 58, 1.2, 48, 24, 1.1), INK.leather, { tone: 0.6 }).paint(limb(30, 27, 1, 66, 25, 1), INK.bronze, { tone: 0.9 }).paint(ellipse(48, 24, 2, 2), INK.bronze, { tone: 1 });
    for (const [x, top, y] of [[31, 27, 45], [65, 25, 42]]) { for (const dx of [-6, 6]) p.paint(limb(x, top, 0.35, x + dx, y, 0.35), INK.bronze, { tone: 0.6 }); p.paint(curve([[x - 7.6, y], [x + 7.6, y], [x + 4, y + 3.6], [x - 4, y + 3.6]]), INK.bronze, { tone: 0.6 }); }
    const coins = (x, y, w, n) => { for (let i = 0; i < n; i += 1) { const t = noise(i, 1, x); p.paint(ellipse(x + (t - 0.5) * w * 2 * (1 - i / n * 0.7), y - (i / n) * w * 0.7, 1.3, 0.7), INK.snow, { tone: 0.4 + noise(i, 2, 4) }); } };
    coins(31, 44.6, 6, 26); p.paint(flat(61, 36, 8, 6), INK.stone, { tone: 0.3 });
    scholar(p, 48, 61, 1.12, INK.water, { look: -0.8, right: [2, -13], left: [-5, -14], beard: INK.iron });
    for (const [x, y, w] of [[34, 63, 7], [64, 63, 8]]) { p.paint(curve([[x - w, y], [x - w, y - 5], [x + w, y - 5], [x + w, y]]), INK.leather, { tone: 0.5 }); coins(x, y - 5, w * 0.9, 34); }
    gulnar(p, 80, 62, 1.1, { look: -0.8, reach: [-5, -10] }); p.paint(curve([[69, 53], [71, 48], [77, 48], [79, 54], [74, 57]]), INK.sand, { tone: 0.5 });
    soldier(p, 16, 63, 1.1, G, { look: 0.8, right: [5, -9] });
    return p;
  },
  // 은전 더미 곁, 아기를 안은 마힘과 발이 걸린 왕
  padshah() {
    const p = divan({ tile: G, seat: INK.xia, back: INK.jin });
    pennant(p, 8, 50, 44, G);
    for (const [x, ink] of [[14, INK.water], [82, INK.leaf], [91, INK.rome]]) turban(p, x, 50, 0.82, ink, { beard: INK.hair, look: x < 48 ? 0.8 : -0.8, pose: 'fold' });
    bench(p, 64, 56, 15, INK.persia);
    khatun(p, 64, 60, 1.18, INK.leaf, { tall: false, veil: G, look: -0.4 });
    p.paint(curve([[56, 46], [60, 43.4], [70, 44], [73, 47], [68, 50], [58, 50]]), INK.snow, { tone: 0.7 }).paint(ellipse(58.6, 45, 2.6, 2.6), INK.skin, { tone: 0.8 }).paint(limb(57.4, 45.4, 0.2, 58.4, 45.4, 0.2), INK.black, { tone: 0, edge: false });
    hero(p, 27, 60, 1.25, { look: 0.8, pose: 'open' });
    for (let i = 0; i < 90; i += 1) { const t = i / 90; const w = 10 * (1 - t); p.paint(ellipse(44 + (noise(i, 1, 3) - 0.5) * 2 * w, 63 - t * 14, 1.4, 0.75), INK.snow, { tone: 0.3 + noise(i, 2, 3) }); }
    return p;
  },
  // 눈 내리는 천막 앞, 알아보지 못하는 누나와 웃는 동생
  sisterReturns() {
    const p = winter(38);
    for (const [x, y, s] of [[16, 47, 0.8], [82, 47, 0.86]]) ger(p, x, y, s, G, -0.1);
    camel(p, 60, 47, 0.6, { load: INK.safavid });
    for (const x of [40, 47]) person(p, x, 47, 0.6, INK.safavid, { hat: INK.rome, spear: true });
    khatun(p, 62, 61, 1.3, INK.uzbek, { tall: false, veil: INK.snow, look: -0.8, reach: [-4, -15.6] });
    khatun(p, 80, 61, 1.02, INK.leather, { tall: false, veil: INK.sand, look: -0.8 });
    hero(p, 34, 61, 1.3, { look: 0.8, pose: 'open' });
    nomad(p, 16, 62, 1.05, INK.water, { look: 0.8 });
    flakes(p, 24, 8);
    return p;
  },
  // 연기만 남은 도시를 등지고 고개 숙인 왕
  qarshi() {
    const p = gloom();
    ridge(p, INK.far, 26, 8, 3, -0.5);
    mudWall(p, 38, 14, { towers: [14, 50, 84], tone: -0.6 });
    p.paint(curve([[43, 38], [43, 28], [50, 22], [57, 28], [57, 38]]), INK.black, { tone: -0.4 });
    for (const [x, y, s] of [[26, 26, 0.7], [66, 24, 0.9], [90, 28, 0.6]]) smoke(p, x, y, s, -0.6);
    p.paint(flat(0, 38, SIZE, 58), INK.sand, { tone: -1, detail: (x, y) => (cloud(x, y * 1.6, 9, 2) - 0.5) * 2 });
    for (const [x, y, ink] of [[46, 45, INK.rome], [60, 50, INK.sand], [38, 52, INK.leather], [68, 44, INK.water]]) p.paint(ellipse(x, y, 1.8, 0.8), ink, { tone: 0.2 });
    p.paint(curve([[52, 56], [53, 51], [58, 51], [59, 56]]), INK.adobe, { tone: 0.2 }).paint(limb(59, 54, 1, 62, 56, 0.7), INK.adobe, { tone: 0.4 });
    standing(p, 82, 61, 1, INK.cream, { saddle: G, tone: -0.2 });
    hero(p, 30, 62, 1.35, { look: -0.8, pose: 'down', tone: -0.1 }); tears(p, 29.6, 62, 1.35);
    paper(p, 46, 61, 8, 5);
    return p;
  },
  // 아무도 없는 골목과 덜 익은 무화과
  silentBajaur() {
    const p = gloom();
    snowPeaks(p, 24, 6);
    p.paint(flat(0, 26, SIZE, 70), INK.sand, { tone: -0.9, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 2 });
    // 돌담 위로 자란 무화과나무
    p.paint(limb(66, 46, 1.6, 68, 20, 1.1), INK.leather, { tone: 0.2 }); for (const [x, y] of [[60, 19], [68, 14], [75, 19], [66, 22]]) { bush(p, x, y, 5, -0.2); } for (const [x, y] of [[58, 23], [64, 21], [61, 16], [67, 17]]) p.paint(curve([[x, y - 1.6], [x + 1.4, y + 0.8], [x, y + 1.8], [x - 1.4, y + 0.8]]), INK.leaf, { tone: 1.2 });
    for (const side of [-1, 1]) { const at = (d) => 48 + side * d; p.paint(shape([[at(10), 38], [at(10), 22], [at(52), 8], [at(52), 76], [at(30), 60]], { round: 0 }), INK.stone, { tone: side < 0 ? -0.5 : -0.9, detail: (x, y) => ((Math.floor(x + (Math.floor(y / 4) % 2) * 4) % 8 === 0 || Math.floor(y) % 4 === 0) ? -0.7 : 0.1) }); }
    for (const [x, y, w, h] of [[14, 60, 10, 22], [76, 58, 10, 22]]) p.paint(flat(x, y - h, w, h), INK.black, { tone: -0.2 }).paint(shape([[x + (x < 48 ? w : 0), y - h], [x + (x < 48 ? w + 5 : -5), y - h + 3], [x + (x < 48 ? w + 5 : -5), y + 3], [x + (x < 48 ? w : 0), y]], { round: 0 }), INK.leather, { tone: -0.3 });
    p.paint(curve([[38, 63], [39, 56], [46, 56], [47, 63]]), INK.adobe, { tone: 0.1 }).paint(ellipse(42.5, 56, 3.4, 1.2), INK.black, { tone: 0 });
    for (const [x, y] of [[52, 58], [34, 55], [56, 64]]) p.paint(ellipse(x, y, 2.2, 0.8), INK.leather, { tone: 0.3 });
    for (const [x, y] of [[59, 59], [62, 62]]) p.paint(ellipse(x, y, 1.3, 1.2), INK.leaf, { tone: 1 });
    return p;
  },
  // 차일을 친 배 위의 잔치와 밤길을 달리는 횃불
  boatParty() {
    const p = dusk();
    ridge(p, INK.leaf, 28, 8, 4, -0.8);
    p.paint(ellipse(74, 14, 4, 4), INK.cream, { tone: 2 });
    for (const [x, y] of [[10, 30], [20, 29], [34, 30]]) { rider(p, x, y, 0.32, G, INK.leather, { hat: INK.snow, run: true }); flame(p, x + 3, y - 10, 0.16); }
    waves(p, INK.water, 31, -0.3);
    barge(p, 48, 58, 1.35, G);
    turban(p, 29, 53, 0.92, INK.water, { look: 0.8, beard: INK.hair, right: [2, -15] }); goblet(p, 31.6, 41, 0.7);
    hero(p, 45, 52, 1.05, { sit: true, lift: 6.4, look: 0.8, right: [4, -13] });
    nomad(p, 61, 53, 0.92, INK.rome, { look: -0.8, pose: 'open' });
    turban(p, 72, 53, 0.9, INK.xia, { look: -0.8, beard: INK.iron, left: [-4, -11], right: [1, -12] });
    p.paint(ellipse(69, 44, 3, 3.6), INK.leather, { tone: 0.8 }).paint(limb(70, 42, 0.7, 77, 34, 0.6), INK.leather, { tone: 0.6 });
    for (const x of [22, 60, 84]) p.paint(limb(x, 66, 0.7, x + 9, 64.6, 0.5), INK.dawn, { tone: 1.6, edge: false });
    return p;
  },
  // 목에 칼 두 자루를 건 노인
  twoSwords() {
    const p = daylight();
    ridge(p, INK.rock, 30, 14, 7, 0.1); mudWall(p, 34, 14, { from: 58, to: 96, towers: [64, 88], tone: 0.1 });
    field(p, 34, INK.grass, -0.1);
    troop(p, [8, 17, 80, 89], 47, 0.66, G, { spear: true });
    pennant(p, 22, 52, 42, G);
    carpet(p, 47, 22, INK.rome, 32);
    hero(p, 32, 53, 1.25, { sit: true, lift: 6.4, look: 0.8, right: [6.4, -13] });
    soldier(p, 82, 61, 1.1, G, { look: -0.8, left: [-7, -12] });
    lodi(p, 63, 60, 1.25, { beard: INK.snow, long: 2.4, look: -0.8, pose: 'fold' });
    for (const side of [-1, 1]) p.paint(curve([[63 + side * 3, 42], [63 + side * 7, 50], [63 + side * 8, 59], [63 + side * 6.6, 59], [63 + side * 5, 51], [63 + side * 1.8, 43]]), INK.leather, { tone: 0.2 }).paint(limb(63 + side * 1, 42.6, 0.9, 63 + side * 3.4, 41.4, 0.9), INK.bronze, { tone: 1.2 });
    return p;
  },
  // 생가죽 줄로 이은 수레의 긴 줄
  sevenHundredCarts() {
    const p = daylight();
    skyDust(p, 27);
    for (let i = 0; i < 9; i += 1) adobe(p, 74 + i * 3.4, 32 - (i % 3), 0.36, 0.1);
    field(p, 31, INK.bamboo, 0);
    for (let i = 0; i < 16; i += 1) person(p, 3 + i * 4.4, 33 + (i % 2), 0.2, INK.india, { hat: INK.sand, spear: true });
    for (const [x, y, s] of [[12, 42, 0.4], [30, 43, 0.44], [50, 44, 0.48], [72, 45, 0.52]]) cart(p, x, y, s);
    for (const [x, y, s] of [[14, 57, 0.86], [52, 58, 0.92], [89, 59, 0.92]]) cart(p, x, y, s);
    for (const [a, b] of [[24, 42], [63, 78]]) for (let i = 0; i <= 14; i += 1) { const t = i / 14; p.paint(ellipse(a + (b - a) * t, 52 + Math.sin(t * Math.PI) * 4, 1.2, 0.8), INK.hide, { tone: i % 2 ? 1 : 0.1 }); }
    turban(p, 34, 62, 1.18, INK.leather, { cloth: INK.rome, cap: INK.rome, beard: INK.iron, long: 1.6, look: 0.8, right: [6.6, -13] });
    worker(p, 48, 62, 0.95, INK.leaf, { look: -0.8, left: [-5, -10], right: [2, -8] });
    hero(p, 72, 63, 1.2, { armed: true, look: -0.8, pose: 'point', left: [-8, -15] });
    p.paint(shape([[20, 62], [20, 47], [29, 45], [29, 61]], { round: 0.1 }), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.2) }); musket(p, 26, 53, 0.7, 1);
    return p;
  },
  // 손바닥 위의 큰 금강석을 내미는 아들
  mountainOfLight() {
    const p = divan({ tile: INK.india, seat: INK.leaf, back: INK.rome });
    for (const [x, ink] of [[12, INK.water], [86, INK.sand]]) turban(p, x, 50, 0.86, ink, { beard: INK.hair, look: x < 48 ? 0.8 : -0.8, pose: 'fold' });
    bench(p, 31, 58, 15, G);
    hero(p, 31, 53, 1.3, { sit: true, lift: 6.4, look: 0.8, right: [5.6, -12], left: [-4.4, -8] });
    turban(p, 66, 61, 1.3, INK.goth, { cap: INK.goth, plume: INK.snow, look: -0.8, left: [-8, -15], right: [-2, -11] });
    p.paint(ellipse(53, 38, 10, 10), INK.goth, { tone: 1.8, edge: false, contrast: 0.4, clip: (x, y) => Math.abs(x - 53) < 0.8 || Math.abs(y - 37) < 0.8 || Math.abs(Math.abs(x - 53) - Math.abs(y - 37)) < 0.6 });
    p.paint(shape([[48, 36], [50.4, 33], [55.6, 33], [58, 36], [53, 42.4]], { round: 0 }), INK.goth, { tone: 1.2, detail: (x, y) => (Math.abs(y - 36) < 0.4 || Math.abs(Math.abs(x - 53) - (42 - y) * 0.4) < 0.35 ? 1.6 : -0.2) });
    kneeler(p, 88, 62, 0.95, INK.india, { side: -1, hat: INK.hair, skin: INK.tan });
    return p;
  },
  // 뜨거운 바람 속의 벽에 시를 쓰고 떠나는 호자 칼란
  hotWind() {
    const p = dusk();
    sun(p, 74, 16, 9);
    field(p, 34, INK.sand, 0.2); skyDust(p, 33);
    palm(p, 88, 46, 0.8, 0); palm(p, 6, 42, 0.6, -0.1);
    p.paint(flat(14, 14, 42, 38), INK.stone, { tone: 0.2, detail: (x, y) => ((Math.floor(x + (Math.floor(y / 5) % 2) * 5) % 10 === 0 || Math.floor(y) % 5 === 0) ? -0.6 : 0.1) }).paint(flat(12, 12, 46, 3), INK.stone, { tone: 0.7 });
    p.paint(flat(18, 19, 34, 16), INK.cream, { tone: 0.6 });
    for (let r = 0; r < 3; r += 1) script(p, r < 2 ? 20 : 36, 50, 24 + r * 4.4, INK.black, r + 5);
    turban(p, 30, 61, 1.2, INK.goth, { cloth: INK.cream, cap: INK.goth, back: true, right: [5, -20.6] }); p.paint(limb(36, 36, 0.4, 37.6, 32.6, 0.4), INK.bamboo, { tone: 1 });
    camel(p, 72, 47, 0.72, { load: INK.goth }); camel(p, 86, 49, 0.76, { load: INK.rome });
    hero(p, 62, 62, 1.2, { look: -0.8, pose: 'hip' });
    sleeper(p, 84, 61, 2.6, { skin: INK.tan, hat: INK.snow }); p.paint(curve([[74, 63], [76, 59], [82, 58.6], [82, 64]]), INK.leaf, { tone: 0.3 });
    return p;
  },
  // 부엌에서 접시에 가루를 뿌리는 손
  poisonDish() {
    const p = new Pixels();
    p.paint(FULL, INK.adobe, { tone: -1, detail: (x, y) => 1.8 - Math.hypot(x - 24, y - 52) / 22 + (cloud(x, y, 6, 3) - 0.5) });
    p.paint(flat(0, 14, SIZE, 2.4), INK.leather, { tone: 0 }); for (const [x, w] of [[16, 4], [28, 5], [72, 5], [84, 4]]) p.paint(curve([[x - w, 14], [x - w * 0.8, 6], [x + w * 0.8, 6], [x + w, 14]]), INK.bronze, { tone: 0.2 });
    p.paint(flat(0, 50, SIZE, 46), INK.stone, { tone: -0.9 });
    // 화덕과 솥
    p.paint(curve([[8, 60], [9, 44], [40, 44], [41, 60]]), INK.adobe, { tone: 0.1 }).paint(curve([[18, 60], [18, 53], [24, 49], [31, 53], [31, 60]]), INK.black, { tone: 0 }); fire(p, 24.6, 60, 0.4);
    p.paint(curve([[13, 38], [36, 38], [34, 44], [28, 46], [20, 46], [15, 44]]), INK.iron, { tone: 0.4 }); for (const [x, y, s] of [[20, 34, 3], [27, 28, 4], [22, 21, 5]]) p.paint(ellipse(x, y, s, s * 0.7), INK.snow, { tone: -0.2, edge: false, contrast: 0.5 });
    lodi(p, 74, 61, 1.3, { look: -0.8, left: [-7.6, -14], right: [-1.6, -10], beard: INK.iron });
    mourner(p, 90, 50, 0.9, INK.black, { look: -0.8 });
    p.paint(flat(42, 54, 26, 4), INK.leather, { tone: 0.5 }).paint(flat(44, 58, 3, 8), INK.leather, { tone: 0 }).paint(flat(63, 58, 3, 8), INK.leather, { tone: 0 });
    tray(p, 55, 53, 8); for (const [x, y] of [[51, 52], [55, 51], [59, 52.4]]) p.paint(limb(x - 1.6, y, 0.9, x + 1.6, y - 0.6, 0.6), INK.jin, { tone: 0.6 });
    p.paint(shape([[60, 39], [66, 38], [66, 43], [61, 43.6]], { round: 0.1 }), INK.cream, { tone: 1 }); for (let i = 0; i < 16; i += 1) p.dot(INK.snow, 4, 57 + noise(i, 1, 4) * 5, 44 + noise(i, 2, 4) * 7, 0.7, 0.7);
    p.paint(ellipse(51, 63, 4.4, 1.6), INK.black, { tone: 0.3 });
    return p;
  },
  // 금잔을 부수고 술을 쏟는 군사들
  brokenCups() {
    const p = daylight();
    ridge(p, INK.rock, 28, 8, 5, 0.1);
    field(p, 30, INK.bamboo, -0.1);
    for (const [x, y, s] of [[14, 40, 0.56], [84, 40, 0.6]]) ger(p, x, y, s, G, 0);
    camel(p, 66, 42, 0.52, { load: INK.leather }); camel(p, 54, 41, 0.5, { load: INK.leather });
    for (const [x, ink] of [[28, INK.water], [37, INK.rome], [76, INK.leaf]]) turban(p, x, 47, 0.68, ink, { beard: INK.hair, look: 0.4, pose: 'raise' });
    hero(p, 48, 60, 1.35, { look: 0, right: [6.4, -21], left: [-6, -9] });
    goblet(p, 57, 31.4, 1.2);
    soldier(p, 74, 62, 1.12, G, { look: -0.8, left: [-6.4, -14], right: [1.4, -14] }); p.paint(limb(67, 47, 0.8, 78, 38, 0.8), INK.leather, { tone: 0.6 }).paint(flat(75, 33, 7, 4.6), INK.iron, { tone: 0.8 });
    worker(p, 20, 62, 1.1, INK.xia, { look: 0.8, right: [6, -12], left: [1, -10] });
    p.paint(curve([[24, 50], [29, 46], [33, 47], [32, 52], [27, 54]]), INK.leather, { tone: 0.5 }); p.paint(curve([[32, 49], [35, 52], [35.6, 62], [33.6, 62], [33, 54]]), INK.safavid, { tone: 0.2 }).paint(ellipse(36, 63, 8, 1.8), INK.safavid, { tone: -0.2 });
    for (const [x, y, r] of [[56, 62, 1], [60, 64, 0.6], [64, 61.4, 1.2], [68, 64, 0.8], [59, 60, 0.7]]) p.paint(shape([[x - 2 * r, y], [x - r, y - 2 * r], [x + r * 1.4, y - r], [x + 2 * r, y + 0.6 * r]], { round: 0 }), x > 62 ? INK.silver : INK.yellow, { tone: 1 });
    return p;
  },
  // 물통에 재가 떠 있는 빈 마당
  chanderiHouse() {
    const p = gloom();
    p.paint(flat(0, 14, SIZE, 38), INK.stone, { tone: -0.5, detail: (x, y) => ((Math.floor(x + (Math.floor(y / 5) % 2) * 5) % 10 === 0 || Math.floor(y) % 5 === 0) ? -0.6 : 0.1) });
    for (const x of [16, 48, 80]) { p.paint(curve([[x - 9, 52], [x - 9, 32], [x - 5, 25], [x, 22], [x + 5, 25], [x + 9, 32], [x + 9, 52]]), INK.black, { tone: -0.6 }); p.paint(limb(x - 10.6, 52, 1.8, x - 10.6, 26, 1.6), INK.sand, { tone: -0.2 }).paint(limb(x + 10.6, 52, 1.8, x + 10.6, 26, 1.6), INK.sand, { tone: -0.2 }); }
    p.paint(flat(0, 12, SIZE, 4), INK.sand, { tone: 0 }); smoke(p, 80, 20, 0.7, -0.6); smoke(p, 18, 18, 0.5, -0.6);
    paving(p, 51, INK.stone, -0.8);
    p.paint(ellipse(50, 60, 17, 6), INK.stone, { tone: 0.5 }).paint(ellipse(50, 59, 14, 4.2), INK.water, { tone: -0.3, detail: (x, y) => (Math.sin(Math.hypot(x - 50, (y - 59) * 3) * 1.4) > 0.7 ? 0.8 : 0) });
    for (let i = 0; i < 22; i += 1) p.dot(INK.black, 1, 39 + noise(i, 1, 6) * 22, 57 + noise(i, 2, 6) * 4.6, 0.9, 0.5);
    gulnar(p, 80, 62, 1.18, { look: -0.8, reach: [-7, -9] }); tears(p, 79.6, 62, 1.18); p.paint(curve([[68, 50], [74, 50], [73.4, 56], [69, 56]]), INK.bronze, { tone: 0.2 });
    for (const [x, y] of [[20, 58], [26, 63], [16, 64]]) p.paint(ellipse(x, y, 1.8, 0.9), INK.rome, { tone: 0.1 }).paint(ellipse(x, y, 0.9, 0.4), INK.black, { tone: 0, edge: false });
    return p;
  },
  // 큰 강을 헤엄쳐 건너는 왕
  riverStrokes() {
    const p = daylight();
    ridge(p, INK.leaf, 24, 4, 3, 0.2);
    for (const [x, y] of [[12, 26], [30, 25], [76, 26]]) palm(p, x, y, 0.36, 0);
    waves(p, INK.water, 25, 0.2);
    barge(p, 74, 42, 0.66, INK.rome);
    turban(p, 72, 38, 0.52, INK.leaf, { look: -0.8, pose: 'raise', beard: null }); person(p, 82, 39, 0.5, INK.water, { hat: INK.steel, look: -0.8 });
    barge(p, 22, 38, 0.42, INK.yellow);
    // 물살을 가르는 임금
    for (const [r, tone] of [[26, 0.6], [19, 1], [12, 1.4]]) p.paint(ellipse(44, 60, r, r * 0.26), INK.water, { tone, edge: false });
    p.paint(limb(52, 58, 4, 70, 60, 2.4), INK.tan, { tone: 0.2 }).paint(limb(68, 60, 1.8, 80, 57, 1.3), INK.tan, { tone: 0.1 });
    p.paint(curve([[36, 60], [38, 53], [46, 50], [56, 54], [58, 60]]), INK.tan, { tone: 0.5 });
    p.paint(limb(48, 53, 2.6, 41, 40, 2), INK.tan, { tone: 0.7 }).paint(limb(41, 40, 1.9, 29, 43, 1.4), INK.tan, { tone: 0.8 }).paint(ellipse(27.6, 43.6, 1.9, 1.5), INK.tan, { tone: 0.9 });
    sleeper(p, 33, 53, 4.8, { skin: INK.tan, hat: INK.hair, beard: INK.hair }); p.paint(limb(31, 55, 0.3, 32.6, 55.4, 0.3), INK.black, { tone: 0, edge: false });
    for (let i = 0; i < 26; i += 1) p.paint(ellipse(20 + noise(i, 1, 5) * 66, 57 + noise(i, 2, 5) * 8, 1.5, 0.8), INK.snow, { tone: 0.8, edge: false });
    for (const [x, y] of [[24, 38], [30, 36], [22, 45], [34, 34]]) p.paint(ellipse(x, y, 0.7, 1), INK.snow, { tone: 1.4, edge: false });
    return p;
  },
  // 멀리 떨어진 두 곳: 편지를 쓰는 아버지와 읽는 아들
  plainWords() {
    const p = divan({ night: true, tile: G, seat: INK.leaf });
    p.paint(shape([[50, -2], [98, -2], [98, 98], [44, 98]], { round: 0 }), INK.roof, { tone: 0.2, detail: (x, y) => y / 60 });
    p.paint(shape([[52, 30], [60, 16], [68, 26], [78, 8], [90, 24], [98, 14], [98, 50], [49, 50]], { round: 0 }), INK.far, { tone: 0.1, detail: (x, y) => (y < 24 ? 1.4 : -0.2) });
    p.paint(shape([[49, 46], [98, 42], [98, 98], [44, 98]], { round: 0 }), INK.snow, { tone: 0.2, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 12, 4) - 0.5) * 1.8 }); ger(p, 84, 50, 0.6, INK.goth, -0.1);
    p.paint(limb(50.4, -2, 1, 44.4, 98, 1), INK.bronze, { tone: 0.6 });
    hero(p, 24, 52, 1.25, { sit: true, lift: 6.4, look: 0.8, left: [-2.6, -9], right: [3.4, -10] });
    p.paint(shape([[12, 55], [36, 55], [38, 60], [10, 60]], { round: 0 }), INK.leather, { tone: 0.6 }); paper(p, 24, 55.4, 13, 5); p.paint(limb(28, 53, 0.4, 31.6, 44, 0.6), INK.bamboo, { tone: 1 }); lamp(p, 7, 40);
    turban(p, 70, 61, 1.25, INK.goth, { cap: INK.goth, plume: INK.snow, look: -0.8, left: [-3.4, -12.6], right: [3, -12.6] }); paper(p, 69.6, 45, 9, 7);
    for (let i = 0; i < 14; i += 1) p.dot(INK.snow, 4, 56 + noise(i, 1, 8) * 40, noise(i, 2, 8) * 60, 1.2, 1.2);
    return p;
  },
  // 후끈한 아그라의 정원으로 달려 나오는 아버지와 막내딸
  runningFather() {
    const p = dusk();
    for (const x of [10, 20, 80, 90]) palm(p, x, 38, 0.5, -0.2);
    p.paint(flat(26, 16, 44, 18), INK.adobe, { tone: 0, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.6 : 0.1) }); for (const x of [32, 48, 64]) p.paint(curve([[x - 4, 34], [x - 4, 24], [x, 20], [x + 4, 24], [x + 4, 34]]), INK.black, { tone: -0.2 }); blueDome(p, 48, 17, 0.34, { ink: INK.snow, base: INK.adobe });
    fourGarden(p, 33, -0.2);
    // 가마와 가마꾼
    for (const x of [66, 92]) worker(p, x, 52, 0.7, INK.sand, { look: -0.8, right: [4, -16], left: [-4, -16] });
    p.paint(limb(60, 40, 0.8, 96, 40, 0.8), INK.leather, { tone: 0.6 }).paint(flat(71, 38, 18, 12), INK.persia, { tone: 0.2 }).paint(shape([[69, 38], [75, 30], [85, 30], [91, 38]], { round: 0.2 }), INK.persia, { tone: 0.7, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.3) }).paint(flat(75, 39.4, 10, 9), INK.black, { tone: 0.2 });
    khatun(p, 80, 53, 0.72, INK.leaf, { tall: false, veil: G, look: -0.8 });
    hero(p, 34, 61, 1.32, { look: 0.8, right: [5.6, -10], left: [-6, -12] });
    // 품에 뛰어드는 여섯 살 아이
    gown(p, 49, 61, 0.86, INK.persia, INK.hair, { skin: INK.skin, look: -0.8, reach: [-7.4, -14] }); p.paint(curve([[45.6, 43], [46, 40], [49, 38.6], [52, 40], [52.6, 43], [49, 41.6]]), INK.persia, { tone: 0.8 });
    p.paint(ellipse(18, 62, 3, 1), INK.leather, { tone: 0.5 }).paint(ellipse(21, 63.4, 0.8, 0.5), INK.bronze, { tone: 1 });
    flowers(p, 60, 8, 6, [INK.rome, INK.yellow]);
    return p;
  },
  // 멜론 한 조각을 들고 우는 왕
  melonTears() {
    const p = dusk();
    for (const [x, y] of [[8, 38], [90, 38]]) palm(p, x, y, 0.7, -0.1);
    fourGarden(p, 32, -0.1);
    for (const [x, y] of [[18, 46], [76, 45], [84, 50]]) { bush(p, x, y, 5, 0.1); melon(p, x + 4, y + 3, 2.2); }
    carpet(p, 48, 27, INK.rome, 42);
    hero(p, 42, 54, 1.45, { sit: true, lift: 6.4, look: 0, right: [2.8, -14.6], left: [-3, -9] }); tears(p, 42, 63.3, 1.45);
    p.paint(curve([[44, 43], [47, 46], [52, 42.4], [51, 48], [47, 49.4], [44, 47]]), INK.dawn, { tone: 1.2 }).paint(curve([[43.6, 44.6], [47, 48], [52.4, 43.6], [52, 48.8], [47.4, 50.8], [43.6, 48]]), INK.leaf, { tone: 0.4, clip: (x, y) => y > 47 });
    tray(p, 28, 61, 8); melon(p, 28, 58, 4.4, true);
    gulnar(p, 70, 62, 1.18, { look: -0.8, reach: [-6, -11] }); for (const [x, y] of [[62.4, 48], [63.4, 47.2], [61.6, 47]]) p.paint(ellipse(x, y, 0.7, 0.45), INK.cream, { tone: 1.6 });
    p.paint(ellipse(18, 62, 3, 1.6), INK.yellow, { tone: 0.2 });
    return p;
  },
  // 앓는 아들의 침상을 도는 아버지
  threeTurns() {
    const p = divan({ night: true, tile: INK.goth, seat: INK.night, back: INK.leaf });
    p.paint(ellipse(50, 57, 40, 9), INK.dawn, { tone: 0.6, edge: false, contrast: 0.4, clip: (x, y) => { const r = Math.hypot((x - 50) / 40, (y - 57) / 9); return r > 0.93 && Math.floor(Math.atan2((y - 57) * 4.4, x - 50) * 6) % 2 === 0; } });
    p.paint(flat(32, 54, 40, 6), INK.leather, { tone: 0.2 }); cushion(p, 39, 53, 8, INK.snow);
    sleeper(p, 41, 46, 4.8, { skin: INK.skin, hat: INK.hair, beard: INK.hair });
    p.paint(curve([[46, 52], [54, 46.4], [66, 47], [74, 51], [74, 56], [46, 56]]), INK.goth, { tone: 0.3, detail: (x, y) => (Math.floor((x + y) * 0.5) % 4 === 0 ? -0.8 : 0.2) });
    khatun(p, 78, 50, 0.92, INK.leaf, { tall: false, veil: G, look: -0.8 }); tears(p, 77.6, 50, 0.92);
    scholar(p, 60, 45, 0.78, INK.sand, { beard: INK.silver, long: 2, look: -0.8, pose: 'fold' });
    hero(p, 20, 62, 1.4, { look: 0.8, right: [5.4, -18], left: [1.4, -18.6] });
    lamp(p, 90, 38);
    return p;
  },
  // 눈 덮인 산이 보이는 산비탈 정원의 지붕 없는 무덤
  openSky() {
    const p = daylight();
    snowPeaks(p, 32, 9);
    for (const [y, tone] of [[34, 0], [42, 0.1], [52, 0.2]]) { p.paint(flat(0, y, SIZE, 62), INK.grass, { tone, detail: (x, py) => (cloud(x, py * 1.6, 8, y) - 0.5) * 1.8 }); p.paint(flat(0, y, SIZE, 2.4), INK.stone, { tone: 0.4, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.7 : 0.1) }); }
    p.paint(shape([[45, 34], [51, 34], [57, 98], [39, 98]], { round: 0 }), INK.sand, { tone: 0.3 }).paint(shape([[46.6, 34], [49.4, 34], [53, 98], [43, 98]], { round: 0 }), INK.water, { tone: 0.7, detail: (x, y) => (Math.sin(y * 1.4 + x) > 0.6 ? 1 : 0) });
    for (const [x, y, r] of [[10, 46, 7], [86, 46, 7], [26, 40, 5], [70, 40, 5]]) tree(p, x, y, r, 0.1, x % 4 ? INK.rome : INK.jin);
    // 흰 돌 무덤과 머릿돌
    p.paint(shape([[60, 62], [64, 54], [86, 54], [90, 62]], { round: 0 }), INK.snow, { tone: 0.2 }).paint(shape([[65, 57], [67, 51], [83, 51], [85, 57]], { round: 0 }), INK.snow, { tone: 0.8 }).paint(curve([[62, 55], [62, 36], [66, 30], [70, 36], [70, 55]]), INK.snow, { tone: 0.7 });
    for (let i = 0; i < 6; i += 1) p.paint(limb(63.8, 37 + i * 2.6, 0.3, 68.2, 37 + i * 2.6, 0.3), INK.iron, { tone: -0.2, edge: false });
    gulnar(p, 27, 61, 1.25, { look: 0.8, reach: [6.6, -9] });
    p.paint(curve([[33, 47], [40, 47.6], [40, 55], [33.4, 54.6]]), INK.bronze, { tone: 0.6 }).paint(limb(39.4, 50, 0.7, 45, 47, 0.6), INK.bronze, { tone: 0.8 });
    for (let i = 0; i < 9; i += 1) p.paint(limb(45 + i * 0.2, 47.4 + i * 1.5, 0.35, 45.4 + i * 0.2, 48.2 + i * 1.5, 0.35), INK.water, { tone: 1.4, edge: false }); for (const [x, y] of [[8, 60], [16, 63]]) { bush(p, x, y, 4, 0.1); melon(p, x + 4, y + 2, 2.4); }
    flowers(p, 56, 9, 3, [INK.rome, INK.yellow, INK.persia]);
    // 하늘을 도는 매
    p.paint(curve([[20, 12], [27, 13], [31, 16], [35, 13], [43, 10], [36, 18], [32, 22], [29, 18]]), INK.leather, { tone: 0.4 });
    return p;
  },
};
