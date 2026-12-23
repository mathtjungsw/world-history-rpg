import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, hut, ridge, sky, waves } from './scene-parts.js';
import { field, fire, house, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { FULL, flat } from './terrain.js';

// 잔 다르크 편의 배경. 오를레앙의 다리와 랭스, 루앙의 모습은 모두 게임용 각색이다.

const slabs = (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + (Math.floor(y / 6) % 2) * 5) % 11 === 0 ? -0.7 : 0.1);
const planks = (x, y) => (Math.floor(x) % 9 === 0 ? -0.9 : Math.floor(y) % 23 === 0 ? -0.5 : 0.1);
const JEANNE_HAIR = { hat: INK.hair };

// 뾰족한 종탑이 있는 마을 성당
export const chapel = (p, x, y, size, tone = 0) => {
  p.paint(flat(x - 4 * size, y - 14 * size, 24 * size, 14 * size), INK.stone, { tone: tone + 0.2, detail: slabs }).paint(shape([[x - 5 * size, y - 13 * size], [x, y - 22 * size], [x + 19 * size, y - 22 * size], [x + 22 * size, y - 13 * size]], { round: 0.1 }), INK.roof, { tone });
  p.paint(flat(x - 12 * size, y - 27 * size, 10 * size, 27 * size), INK.stone, { tone: tone + 0.4, detail: slabs }).paint(shape([[x - 13.5 * size, y - 26 * size], [x - 7 * size, y - 44 * size], [x - 0.5 * size, y - 26 * size]], { round: 0.1 }), INK.roof, { tone: tone + 0.2 });
  p.paint(limb(x - 7 * size, y - 44 * size, 0.7, x - 7 * size, y - 50 * size, 0.7), INK.bronze, { tone: 0.8 }).paint(limb(x - 9 * size, y - 48 * size, 0.6, x - 5 * size, y - 48 * size, 0.6), INK.bronze, { tone: 0.8 });
  for (const dx of [-7, 4, 12]) p.paint(curve([[x + (dx - 1.6) * size, y - 4 * size], [x + (dx - 1.6) * size, y - 9 * size], [x + dx * size, y - 11.5 * size], [x + (dx + 1.6) * size, y - 9 * size], [x + (dx + 1.6) * size, y - 4 * size]]), INK.night, { tone: 0.6 });
};
// 나무 뼈대가 드러난 집
export const timber = (p, x, y, size, tone = 0, roof = INK.roof) => {
  p.paint(flat(x - 9 * size, y - 20 * size, 18 * size, 20 * size), INK.cream, { tone: tone - 0.1 });
  for (const dy of [0, -10, -20]) p.paint(limb(x - 9 * size, y + dy * size, 0.8 * size, x + 9 * size, y + dy * size, 0.8 * size), INK.leather, { tone: tone + 0.2 });
  for (const dx of [-9, 0, 9]) p.paint(limb(x + dx * size, y, 0.8 * size, x + dx * size, y - 20 * size, 0.8 * size), INK.leather, { tone: tone + 0.2 });
  p.paint(limb(x - 9 * size, y - 10 * size, 0.7 * size, x, y - 20 * size, 0.7 * size), INK.leather, { tone }).paint(limb(x + 9 * size, y - 10 * size, 0.7 * size, x, y - 20 * size, 0.7 * size), INK.leather, { tone });
  p.paint(shape([[x - 11 * size, y - 19 * size], [x, y - 35 * size], [x + 11 * size, y - 19 * size]], { round: 0.1 }), roof, { tone, detail: (px, py) => (Math.floor(py) % 4 === 0 ? -0.7 : 0.1) });
  p.paint(flat(x + 3 * size, y - 7 * size, 4 * size, 7 * size), INK.leather, { tone: tone - 0.8 }).paint(flat(x - 6 * size, y - 16 * size, 4 * size, 4 * size), INK.dawn, { tone: tone + 1.2 });
};
export const street = (p, y, tone = 0, size = 1) => { timber(p, 8, y, size, tone, INK.tribe); timber(p, 27, y - 3, size * 0.9, tone - 0.2); timber(p, 72, y - 3, size * 0.9, tone - 0.2, INK.tribe); timber(p, 90, y, size, tone); };
// 둥근 탑이 있는 성
export const keep = (p, x, y, size, tone = 0, ink = INK.cream) => {
  p.paint(flat(x - 34 * size, y - 24 * size, 68 * size, 24 * size), ink, { tone, detail: slabs });
  for (const [dx, w, h] of [[-32, 8, 38], [0, 11, 44], [32, 8, 36]]) {
    p.paint(flat(x + (dx - w) * size, y - h * size, w * 2 * size, h * size), ink, { tone: tone + 0.3, detail: slabs }).paint(shape([[x + (dx - w - 2) * size, y - (h - 1) * size], [x + dx * size, y - (h + 18) * size], [x + (dx + w + 2) * size, y - (h - 1) * size]], { round: 0.1 }), INK.roof, { tone: tone + 0.2 });
    p.paint(flat(x + (dx - 1.5) * size, y - (h - 10) * size, 3 * size, 6 * size), INK.black, { tone: 0 });
  }
};
// 네모 돛을 단 강배. 곡식 자루를 실었다.
export const barge = (p, x, y, size) => {
  p.paint(limb(x, y, 1 * size, x, y - 34 * size, 0.9 * size), INK.leather, { tone: 0.6 }).paint(curve([[x - 13 * size, y - 31 * size], [x + 13 * size, y - 31 * size], [x + 17 * size, y - 19 * size], [x + 13 * size, y - 8 * size], [x - 13 * size, y - 8 * size], [x - 9 * size, y - 19 * size]], { round: 0.4 }), INK.snow, { tone: 0.6, detail: (px) => (Math.floor(px) % 7 === 0 ? -0.7 : 0.1) });
  for (const dx of [-12, -5, 8, 14]) p.paint(ellipse(x + dx * size, y - 2 * size, 4.4 * size, 4 * size), INK.sand, { tone: 0.5 });
  p.paint(curve([[x - 26 * size, y - 5 * size], [x - 19 * size, y + 6 * size], [x + 19 * size, y + 6 * size], [x + 26 * size, y - 5 * size], [x + 16 * size, y - 0.5 * size], [x - 16 * size, y - 0.5 * size]], { round: 0.3 }), INK.leather, { tone: 0.4 });
};
// 뾰족한 창이 난 돌방. glass면 색유리다.
export const hall = ({ ink = INK.stone, tone = -0.9, glass = false, night = false, floor = INK.stone, rug = null } = {}) => {
  const p = new Pixels();
  p.paint(FULL, ink, { tone, detail: (x, y) => 0.9 - Math.hypot(x - 48, y - 40) / 40 + slabs(x, y) });
  for (const x of [20, 48, 76]) {
    p.paint(curve([[x - 8, 58], [x - 8, 26], [x - 5, 15], [x, 8], [x + 5, 15], [x + 8, 26], [x + 8, 58]]), night ? INK.night : INK.far, { tone: night ? 0.8 : 2 });
    if (glass) for (let y = 18; y < 58; y += 6) for (let dx = -7; dx < 6; dx += 4) p.dot([INK.rome, INK.water, INK.yellow, INK.leaf][(dx + 7 + y) / 2 % 4 | 0], 3, x + dx, y, 3, 5);
    p.paint(limb(x, 10, 0.8, x, 58, 0.8), ink, { tone: tone + 0.8 }).paint(limb(x - 8, 34, 0.7, x + 8, 34, 0.7), ink, { tone: tone + 0.8 });
  }
  for (const x of [4, 34, 62, 92]) p.paint(limb(x, 0, 3, x, 66, 3.2), ink, { tone: tone + 0.9, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.6 : 0) });
  paving(p, 66, floor, -0.7);
  if (rug) p.paint(shape([[38, 66], [58, 66], [72, 98], [24, 98]], { round: 0 }), rug, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.8 : 0) });
  return p;
};
// 들보가 보이는 나무 집 안
export const room = ({ night = false, hearth = false } = {}) => {
  const p = new Pixels();
  p.paint(FULL, INK.cream, { tone: night ? -1.7 : -0.8, detail: (x, y) => 0.9 - Math.hypot(x - 48, y - 46) / 36 });
  for (const x of [6, 32, 64, 90]) p.paint(limb(x, 0, 2.4, x, 66, 2.4), INK.leather, { tone: -0.4 });
  for (const y of [6, 36]) p.paint(limb(0, y, 2.4, SIZE, y, 2.4), INK.leather, { tone: -0.2 });
  p.paint(flat(39, 12, 18, 20), night ? INK.night : INK.far, { tone: night ? 0.6 : 2 }).paint(limb(48, 12, 0.8, 48, 32, 0.8), INK.leather).paint(limb(39, 22, 0.8, 57, 22, 0.8), INK.leather);
  p.paint(flat(0, 66, SIZE, 30), INK.leather, { tone: -0.5, detail: planks });
  if (hearth) { p.paint(curve([[68, 68], [68, 44], [78, 38], [90, 44], [90, 68]]), INK.stone, { tone: 0 }).paint(curve([[72, 68], [72, 52], [79, 46], [86, 52], [86, 68]]), INK.black, { tone: -0.4 }); fire(p, 79, 67, 0.55); }
  return p;
};
export const table = (p, x, y, half, ink = INK.leather) => p.paint(flat(x - half, y, half * 2, 4, -0.3), ink, { tone: 0.6 }).paint(flat(x - half + 2, y + 4, 3, 11), ink, { tone: -0.4 }).paint(flat(x + half - 5, y + 4, 3, 11), ink, { tone: -0.4 });
export const candle = (p, x, y) => p.paint(limb(x, y, 1, x, y - 6, 1), INK.cream, { tone: 1 }).paint(ellipse(x, y - 9, 1.6, 2.8), INK.dawn, { tone: 3 });
const lilies = (p, x, y, size) => {
  p.paint(limb(x, y, 1.1 * size, x, y - 46 * size, 1.1 * size), INK.leather, { tone: 0.7 }).paint(curve([[x + 1, y - 45 * size], [x + 13 * size, y - 47 * size], [x + 27 * size, y - 43 * size], [x + 21 * size, y - 37 * size], [x + 27 * size, y - 30 * size], [x + 13 * size, y - 31 * size], [x + 1, y - 29 * size]], { round: 0.4 }), INK.snow, { tone: 0.7 });
  for (const [dx, dy] of [[6, -40], [14, -36], [18, -42]]) p.dot(INK.bronze, 3, Math.round(x + dx * size), Math.round(y + dy * size), 1, 3).dot(INK.bronze, 2, Math.round(x + dx * size) - 1, Math.round(y + dy * size) + 1, 3, 1);
};
export const crowd = (p, y, size, from = 2, to = 96, tone = 0) => { const inks = [INK.stone, INK.tribe, INK.leaf, INK.water, INK.sand, INK.leather]; for (let x = from, i = 0; x < to; x += 9 * size, i += 1) person(p, x, y + (i % 2) * 2, size, inks[i % 6], { hat: i % 3 ? INK.leather : INK.cream, tone }); };
export const guards = (p, xs, y, size, ink) => { for (const x of xs) person(p, x, y, size, ink, { hat: INK.steel, spear: true }); };
const cow = (p, x, y, size, ink) => { for (const dx of [-7, -4, 4, 7]) p.paint(limb(x + dx * size, y - 6 * size, 1.2 * size, x + dx * size, y, 1 * size), ink, { tone: -0.3 }); p.paint(ellipse(x, y - 9 * size, 10 * size, 5 * size), ink, { tone: 0.4 }).paint(ellipse(x + 11 * size, y - 12 * size, 4 * size, 3.2 * size, 20), ink, { tone: 0.7 }).paint(limb(x + 9 * size, y - 15 * size, 0.7 * size, x + 8 * size, y - 18 * size, 0.6 * size), INK.cream, { tone: 0.8 }); };
export const sheep = (p, x, y, size) => { for (const dx of [-3, 3]) p.paint(limb(x + dx * size, y - 3 * size, 0.8 * size, x + dx * size, y, 0.8 * size), INK.black); p.paint(ellipse(x, y - 5.5 * size, 6 * size, 4 * size), INK.snow, { tone: 0.4 }).paint(ellipse(x + 6 * size, y - 7 * size, 2.2 * size, 2 * size), INK.black, { tone: 0.6 }); };
export const arches = (p, y, tone, broken = false) => {
  for (const x of broken ? [4, 78, 96] : [4, 27, 50, 73, 96]) p.paint(flat(x - 5, y, 10, 22), INK.stone, { tone: tone + 0.2, detail: slabs });
  for (const [from, to] of broken ? [[0, 26], [70, 96]] : [[0, 96]]) { p.paint(flat(from, y - 7, to - from, 9), INK.stone, { tone, detail: slabs }); for (let x = from; x < to; x += 6) p.paint(flat(x, y - 10, 3.4, 3.4), INK.stone, { tone: tone + 0.3 }); }
};

export const JEANNE = {
  // 성당 옆 아버지의 뜰. 성당 쪽에서 빛이 비친다.
  domremyGarden() {
    const p = sky(INK.far, (y) => 2.6 + y / 50);
    ridge(p, INK.leaf, 46, 14, 4, -0.2);
    chapel(p, 66, 56, 0.95);
    field(p, 54, INK.grass, 0.2);
    p.paint(shape([[60, 0], [84, 0], [62, 92], [22, 92]], { round: 0 }), INK.dawn, { tone: 2.6, edge: false, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 2 === 0 });
    house(p, 18, 66, 1.3, 0.2);
    for (let x = 2; x < 96; x += 7) p.paint(limb(x, 82, 1, x, 73, 0.9), INK.leather, { tone: 0.4 });
    p.paint(limb(0, 77, 0.9, 96, 77, 0.9), INK.leather, { tone: 0.5 });
    person(p, 45, 90, 1.15, INK.rome, JEANNE_HAIR);
    p.paint(shape([[53, 82], [61, 82], [60, 91], [54, 91]], { round: 0.3 }), INK.leather, { tone: 0.7 }).paint(ellipse(57, 82, 4, 1.4), INK.water, { tone: 1.2 });
    return p;
  },
  fairyTree() {
    const p = sky(INK.far, (y) => 2.4 + y / 46);
    ridge(p, INK.leaf, 58, 16, 6, 0);
    field(p, 60, INK.grass, 0.3);
    p.paint(limb(48, 78, 6, 47, 34, 4), INK.leather, { tone: 0.2 }).paint(limb(47, 44, 2.6, 24, 30, 1.8), INK.leather, { tone: 0.1 }).paint(limb(48, 42, 2.6, 72, 28, 1.8), INK.leather, { tone: -0.1 });
    for (const [x, y, r, t] of [[24, 28, 17, 0], [72, 26, 17, -0.2], [36, 16, 17, 0.4], [60, 15, 17, 0.2], [48, 8, 16, 0.7]]) p.paint(ellipse(x, y, r, r * 0.72), INK.leaf, { tone: t, detail: (px, py) => (cloud(px * 2, py * 2, 8, 4) - 0.5) * 2.4 });
    for (const [x, y] of [[20, 38], [34, 34], [62, 35], [78, 36]]) for (let i = 0; i < 6; i += 1) p.paint(ellipse(x + Math.cos(i) * 4, y + Math.sin(i) * 4, 1.4, 1.4), i % 2 ? INK.rome : INK.snow, { tone: 1 });
    for (const [x, y, ink, hat] of [[22, 86, INK.leaf, INK.xiongnu], [36, 90, INK.rome, INK.hair], [61, 90, INK.yellow, INK.ginger], [76, 86, INK.water, INK.leather]]) person(p, x, y, 0.95, ink, { hat });
    return p;
  },
  burnedVillage() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 34);
    ridge(p, INK.far, 50, 14, 5, -0.8);
    chapel(p, 60, 54, 0.8, -0.9);
    for (const [x, y] of [[22, 54], [40, 52], [78, 55]]) { hut(p, x, y, 0.6); fire(p, x, y - 6, 0.7); }
    field(p, 54, INK.grass, -0.7);
    p.paint(curve([[60, 54], [66, 54], [54, 70], [44, 100], [4, 100], [30, 74]]), INK.sand, { tone: -0.5 });
    cow(p, 58, 78, 0.9, INK.leather);
    cow(p, 26, 84, 1, INK.cream);
    person(p, 48, 90, 1.1, INK.bamboo, { hat: INK.stone });
    person(p, 72, 91, 1, INK.rome, JEANNE_HAIR);
    return p;
  },
  vaucouleursGate() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.far, 40, 12, 3, 0.4);
    wall(p, 30, 34, INK.stone, { towers: [30, 66], tone: 0 });
    p.paint(curve([[38, 64], [38, 44], [48, 33], [58, 44], [58, 64]]), INK.black, { tone: -0.2 });
    p.paint(flat(39, 34, 18, 9), INK.leather, { tone: 0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0) });
    field(p, 64, INK.grass, -0.8);
    p.paint(curve([[40, 64], [56, 64], [70, 100], [24, 100]]), INK.sand, { tone: -0.3 });
    person(p, 30, 84, 1.1, INK.black, { hat: INK.rome });
    person(p, 47, 88, 1.1, INK.rome, JEANNE_HAIR);
    rider(p, 72, 90, 1.05, INK.steel, INK.horse);
    return p;
  },
  chinonHall() {
    const p = hall({ night: true, rug: INK.valois });
    p.paint(flat(70, 40, 18, 28), INK.stone, { tone: 0.2 }).paint(flat(73, 50, 12, 18), INK.black, { tone: -0.4 });
    fire(p, 79, 67, 0.7);
    for (const [x, ink, hat] of [[10, INK.rome, INK.black], [22, INK.leaf, INK.rome], [34, INK.khwarezm, INK.black], [62, INK.burgundy, INK.water], [90, INK.water, INK.black]]) person(p, x, 78, 0.95, ink, { hat });
    for (const x of [14, 34, 62]) candle(p, x, 38);
    person(p, 58, 90, 1.15, INK.stone, { hat: INK.valois });
    person(p, 40, 92, 1.1, INK.black, JEANNE_HAIR);
    return p;
  },
  chinonMeadow() {
    const p = sky(INK.far, (y) => 2.6 + y / 48);
    ridge(p, INK.leaf, 48, 18, 8, 0);
    keep(p, 48, 47, 0.66, 0.2);
    waves(p, INK.water, 46, 0.3);
    field(p, 56, INK.grass, 0.3);
    woods(p, [[8, 60, 0.7], [90, 62, 0.8]]);
    rider(p, 34, 84, 1.25, INK.black, INK.snow);
    p.paint(limb(28, 60, 0.9, 74, 52, 0.7), INK.leather, { tone: 0.8 }).paint(ellipse(75, 52, 2.4, 1), INK.steel, { tone: 1 });
    person(p, 76, 90, 1.15, INK.valois, { hat: INK.ginger });
    return p;
  },
  poitiersRoom() {
    const p = hall({ tone: -0.8, floor: INK.leather });
    table(p, 48, 70, 40);
    for (const [x, ink, hat] of [[16, INK.black, INK.black], [32, INK.stone, INK.silver], [48, INK.black, INK.rome], [64, INK.cream, INK.leather], [80, INK.black, INK.black]]) person(p, x, 70, 1, ink, { hat });
    table(p, 48, 70, 40);
    for (const x of [24, 56, 72]) p.paint(flat(x - 4, 67, 8, 3), INK.cream, { tone: 0.8 });
    person(p, 48, 94, 1.15, INK.black, JEANNE_HAIR);
    return p;
  },
  // 갑옷과 깃발을 만드는 투르의 공방
  tourWorkshop() {
    const p = room({ hearth: true });
    p.paint(limb(22, 72, 1.4, 22, 26, 1.4), INK.leather).paint(curve([[13, 34], [31, 34], [33, 46], [29, 58], [15, 58], [11, 46]]), INK.silver, { tone: 0.9, detail: (x) => (Math.abs(x - 22) < 1 ? 1 : 0) }).paint(ellipse(22, 27, 5, 6), INK.silver, { tone: 0.7 });
    table(p, 50, 72, 24);
    p.paint(shape([[32, 66], [68, 66], [72, 73], [28, 73]], { round: 0.1 }), INK.snow, { tone: 0.8 });
    for (const x of [38, 47, 56, 64]) p.dot(INK.bronze, 3, x, 68, 1, 3).dot(INK.bronze, 2, x - 1, 69, 3, 1);
    person(p, 32, 92, 1.05, INK.tribe, { hat: INK.leather });
    person(p, 56, 93, 1.15, INK.black, JEANNE_HAIR);
    p.paint(limb(64, 90, 1.1, 74, 70, 1), INK.steel, { tone: 0.7 }).paint(limb(62, 84, 1, 70, 88, 1), INK.bronze, { tone: 0.8 });
    return p;
  },
  loireBoats() {
    const p = sky(INK.far, (y) => 1.6 + y / 40);
    for (const [x, y] of [[16, 14], [44, 9], [74, 18]]) p.paint(ellipse(x, y, 15, 4), INK.silver, { tone: 0.6, edge: false });
    wall(p, 34, 14, INK.stone, { towers: [16, 38, 60, 82], tone: 0 });
    chapel(p, 48, 34, 0.5, 0.2);
    waves(p, INK.water, 48, 0.2);
    barge(p, 24, 68, 0.8);
    barge(p, 70, 64, 0.65);
    p.paint(curve([[-4, 100], [-4, 80], [40, 76], [100, 82], [100, 100]]), INK.grass, { tone: 0 });
    lilies(p, 40, 92, 0.9);
    person(p, 36, 93, 1.1, INK.silver, JEANNE_HAIR);
    person(p, 72, 92, 1.1, INK.valois, { hat: INK.leather });
    return p;
  },
  boucherHouse() {
    const p = room({ hearth: true });
    p.paint(flat(4, 58, 26, 8, -0.3), INK.leather, { tone: 0.5 }).paint(flat(4, 52, 26, 7), INK.water, { tone: 0.6 }).paint(ellipse(9, 52, 5, 3), INK.snow, { tone: 0.8 });
    table(p, 46, 72, 15);
    p.paint(ellipse(46, 71, 9, 2.4), INK.bronze, { tone: 0.8 }).paint(curve([[38, 70], [44, 67], [51, 69], [55, 67], [55, 72], [51, 70.6], [44, 72]]), INK.silver, { tone: 0.9 });
    person(p, 30, 93, 1.15, INK.silver, JEANNE_HAIR);
    person(p, 64, 92, 1.1, INK.leaf, { hat: INK.rome });
    person(p, 16, 88, 0.85, INK.valois, { hat: INK.ginger });
    return p;
  },
  // 가운데가 끊긴 오를레앙의 다리와 건너편의 투렐
  brokenBridge() {
    const p = sky(INK.far, (y) => 2 + y / 44);
    ridge(p, INK.far, 46, 8, 7, 0.4);
    p.paint(flat(68, 16, 11, 34), INK.stone, { tone: 0.2, detail: slabs }).paint(flat(83, 16, 11, 34), INK.stone, { tone: 0, detail: slabs }).paint(flat(66, 30, 30, 20), INK.stone, { tone: 0.1, detail: slabs });
    banner(p, INK.england, 74, 2, 15);
    arches(p, 54, 0, true);
    waves(p, INK.water, 68, 0.2);
    p.paint(limb(26, 50, 1.2, 36, 53, 1), INK.leather, { tone: 0.4 }).paint(limb(70, 50, 1.2, 60, 54, 1), INK.leather, { tone: 0.4 });
    p.paint(limb(34, 28, 0.8, 56, 20, 0.8), INK.leather, { tone: 1 }).paint(shape([[56, 17], [62, 18], [57, 22]], { round: 0.1 }), INK.steel, { tone: 1 }).paint(flat(41, 21, 6, 5), INK.cream, { tone: 1 });
    person(p, 20, 48, 0.95, INK.silver, JEANNE_HAIR);
    person(p, 8, 48, 0.95, INK.leather, { hat: INK.ginger });
    guards(p, [80, 90], 46, 0.7, INK.england);
    return p;
  },
  // 마주 선 두 군대 사이의 미사
  twoLines() {
    const p = sky(INK.dawn, (y) => 2.2 + y / 34);
    wall(p, 34, 10, INK.stone, { towers: [16, 80], tone: 0.1 });
    field(p, 42, INK.grass, 0.1);
    for (let x = 4; x < 96; x += 7) person(p, x, 58, 0.55, INK.england, { hat: INK.steel, spear: true });
    banner(p, INK.england, 48, 26, 24);
    table(p, 48, 70, 9, INK.cream);
    p.paint(limb(48, 70, 0.9, 48, 60, 0.9), INK.bronze, { tone: 1 }).paint(limb(45, 63, 0.9, 51, 63, 0.9), INK.bronze, { tone: 1 });
    person(p, 48, 84, 0.95, INK.snow, { hat: INK.leather });
    for (let x = 6; x < 96; x += 12) if (Math.abs(x - 48) > 10) person(p, x, 92, 0.95, INK.valois, { hat: INK.steel });
    person(p, 34, 94, 1, INK.silver, JEANNE_HAIR);
    return p;
  },
  lochesRoom() {
    const p = hall({ ink: INK.cream, tone: -1, rug: INK.rome });
    p.paint(flat(38, 24, 20, 44), INK.leather, { tone: -0.1, detail: planks }).paint(curve([[38, 25], [42, 17], [48, 12], [54, 17], [58, 25]]), INK.leather, { tone: 0 });
    person(p, 48, 72, 1, INK.silver, JEANNE_HAIR);
    p.paint(flat(66, 56, 16, 24), INK.bronze, { tone: 0.2 });
    person(p, 74, 86, 1.2, INK.rome, { hat: INK.valois });
    person(p, 14, 88, 1.1, INK.khwarezm, { hat: INK.black });
    person(p, 28, 92, 1.1, INK.black, { hat: INK.rome });
    return p;
  },
  patayEvening() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 26);
    sun(p, 50, 44, 8);
    ridge(p, INK.far, 56, 8, 9, -0.6);
    field(p, 56, INK.grass, -0.8);
    for (const [x, y, dx] of [[12, 68, 6], [30, 64, -4], [84, 66, 5], [70, 62, -3]]) p.paint(limb(x, y, 0.8, x + dx, y - 14, 0.7), INK.leather, { tone: 0.2 });
    p.paint(limb(80, 78, 1, 94, 74, 1), INK.leather, { tone: 0.4 }).paint(curve([[84, 77], [92, 72], [96, 80], [88, 84]]), INK.england, { tone: 0 });
    person(p, 48, 90, 1.2, INK.england, { hat: INK.silver });
    person(p, 28, 90, 1.1, INK.valois, { hat: INK.ginger });
    person(p, 68, 91, 1.05, INK.silver, JEANNE_HAIR);
    guards(p, [12, 84], 90, 1, INK.valois);
    return p;
  },
  troyesField() {
    const p = sky(INK.far, (y) => 2.2 + y / 40);
    wall(p, 32, 16, INK.cream, { towers: [14, 38, 62, 86], tone: 0 });
    chapel(p, 54, 32, 0.6, 0.1);
    field(p, 48, INK.grass, 0.1);
    for (let y = 58; y < 98; y += 8) for (let x = (y % 16) / 2; x < 96; x += 9) p.paint(ellipse(x, y, 3, 2.4), INK.leaf, { tone: 0.4 }).dot(INK.leaf, 4, Math.round(x), Math.round(y) - 2, 2, 1);
    person(p, 32, 88, 1.15, INK.stone, { hat: INK.leather, skin: INK.tan });
    p.paint(limb(41, 82, 0.9, 41, 60, 0.9), INK.bronze, { tone: 1 }).paint(limb(37, 65, 0.9, 45, 65, 0.9), INK.bronze, { tone: 1 });
    for (const [x, y] of [[46, 70], [50, 67], [51, 73], [55, 70]]) p.dot(INK.water, 4, x, y, 1, 2);
    person(p, 68, 88, 1.15, INK.silver, JEANNE_HAIR);
    return p;
  },
  // 색유리 창 아래의 대관식
  reimsCathedral() {
    const p = hall({ ink: INK.cream, tone: -0.8, glass: true, floor: INK.stone, rug: INK.rome });
    for (const x of [34, 62]) candle(p, x, 62);
    for (const [x, ink, hat] of [[8, INK.water, INK.bronze], [20, INK.leaf, INK.bronze], [80, INK.burgundy, INK.bronze], [91, INK.rome, INK.bronze]]) person(p, x, 82, 1, ink, { hat });
    person(p, 54, 74, 1, INK.snow, { hat: INK.snow });
    person(p, 44, 86, 1.15, INK.valois, { hat: INK.bronze });
    lilies(p, 66, 92, 1.1);
    person(p, 63, 94, 1.15, INK.silver, JEANNE_HAIR);
    return p;
  },
  reimsInn() {
    const p = room({ hearth: true });
    table(p, 44, 72, 22);
    for (const [x, ink] of [[32, INK.bamboo], [44, INK.leather], [54, INK.bronze]]) p.paint(ellipse(x, 70, 3.4, 2.6), ink, { tone: 0.8 });
    person(p, 28, 90, 1.2, INK.bamboo, { hat: INK.stone, skin: INK.tan });
    person(p, 54, 92, 1.15, INK.silver, JEANNE_HAIR);
    person(p, 12, 84, 1, INK.sand, { hat: INK.leather });
    return p;
  },
  crepyRoad() {
    const p = sky(INK.dawn, (y) => 2.4 + y / 40);
    ridge(p, INK.leaf, 48, 14, 5, 0.1);
    field(p, 48, INK.xiongnu, 0.4);
    p.paint(curve([[44, 48], [52, 48], [66, 74], [80, 100], [16, 100], [32, 74]]), INK.sand, { tone: 0.1 });
    for (const [x, y] of [[10, 62], [20, 66], [8, 72], [84, 62], [90, 70]]) sheep(p, x, y, 0.8);
    rider(p, 28, 82, 0.95, INK.khwarezm, INK.leather);
    rider(p, 50, 88, 1.05, INK.silver, INK.black);
    rider(p, 74, 84, 0.95, INK.valois, INK.snow);
    return p;
  },
  saintDenis() {
    const p = hall({ tone: -1.1, glass: true });
    p.paint(flat(34, 60, 28, 14), INK.stone, { tone: 0.6 }).paint(flat(31, 57, 34, 4), INK.cream, { tone: 0.8 });
    for (const x of [34, 62]) candle(p, x, 57);
    p.paint(curve([[41, 58], [40, 48], [43, 42], [53, 42], [56, 48], [55, 58]]), INK.silver, { tone: 1, detail: (x) => (Math.abs(x - 48) < 1 ? 1 : 0) }).paint(ellipse(48, 38, 4, 4.6), INK.silver, { tone: 0.9 });
    p.paint(limb(66, 80, 1.1, 60, 44, 1), INK.steel, { tone: 1 }).paint(limb(61, 73, 1, 69, 71, 1), INK.bronze, { tone: 1 });
    person(p, 40, 93, 1.15, INK.black, JEANNE_HAIR);
    person(p, 76, 92, 1.1, INK.valois, { hat: INK.ginger });
    return p;
  },
  bourgesHouse() {
    const p = room({ hearth: true });
    p.paint(ellipse(22, 74, 9, 9), INK.leather, { tone: 0.6 }).paint(ellipse(22, 74, 6.4, 6.4), INK.cream, { tone: -1 }).paint(limb(14, 74, 0.6, 30, 74, 0.6), INK.leather).paint(limb(22, 66, 0.6, 22, 82, 0.6), INK.leather).paint(limb(22, 83, 1, 34, 88, 1), INK.leather);
    person(p, 40, 91, 1.15, INK.black, JEANNE_HAIR);
    for (const [x, ink, hat] of [[58, INK.rome, INK.snow], [72, INK.leaf, INK.cream], [86, INK.water, INK.snow]]) person(p, x, 91, 1.05, ink, { hat, skin: INK.pale });
    for (let i = 0; i < 7; i += 1) p.dot(INK.bronze, 3, 47 + i, 78 + Math.round(Math.sin(i / 2) * 2), 1, 1);
    return p;
  },
  candleRoom() {
    const p = room({ night: true });
    p.paint(ellipse(48, 58, 26, 22), INK.dawn, { tone: 0.8, contrast: 0, edge: false, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 2 === 0 });
    p.paint(flat(6, 70, 34, 9, -0.3), INK.leather, { tone: 0.3 }).paint(flat(6, 62, 34, 9), INK.sea, { tone: 0.2 }).paint(ellipse(12, 62, 5.4, 3.4), INK.snow, { tone: 0.5 });
    table(p, 52, 74, 7);
    candle(p, 52, 74);
    person(p, 32, 90, 1.15, INK.black, JEANNE_HAIR);
    person(p, 72, 90, 1.1, INK.sea, { hat: INK.silver, skin: INK.pale });
    return p;
  },
  lagnyChurch() {
    const p = hall({ tone: -1.2, night: true });
    p.paint(flat(38, 54, 20, 18), INK.stone, { tone: 0.3 });
    // 성모상
    p.paint(curve([[44, 54], [43, 40], [48, 32], [53, 40], [52, 54]]), INK.water, { tone: 1 }).paint(ellipse(48, 32, 3, 3.4), INK.cream, { tone: 1.2 });
    p.paint(ellipse(48, 72, 9, 3.6), INK.snow, { tone: 0.8 });
    for (const x of [30, 36, 60, 66]) candle(p, x, 70);
    for (const [x, ink, hat] of [[14, INK.leaf, INK.cream], [28, INK.water, INK.snow], [68, INK.tribe, INK.cream], [82, INK.stone, INK.snow]]) person(p, x, 90, 1, ink, { hat });
    person(p, 48, 94, 1.05, INK.black, JEANNE_HAIR);
    return p;
  },
  beaulieuTower() {
    const p = hall({ tone: -1.5, night: true, floor: INK.leather });
    for (const x of [20, 48, 76]) for (const dx of [-4, 4]) p.paint(limb(x + dx, 14, 0.8, x + dx, 58, 0.8), INK.iron, { tone: 0.2 });
    p.paint(shape([[40, 78], [60, 78], [64, 90], [38, 90]], { round: 0 }), INK.black, { tone: -1 }).paint(shape([[62, 72], [68, 70], [76, 84], [70, 87]], { round: 0.1 }), INK.leather, { tone: 0.8 });
    person(p, 32, 90, 1.1, INK.stone, JEANNE_HAIR);
    person(p, 82, 88, 1.05, INK.valois, { hat: INK.leather });
    return p;
  },
  beaurevoirRoom() {
    const p = hall({ ink: INK.cream, tone: -0.7, rug: INK.burgundy });
    p.paint(flat(6, 62, 22, 14), INK.leather, { tone: 0.4 });
    p.paint(shape([[58, 74], [70, 72], [72, 86], [58, 87]], { round: 0.2 }), INK.water, { tone: 0.8 });
    person(p, 34, 90, 1.15, INK.black, JEANNE_HAIR);
    person(p, 66, 91, 1.15, INK.black, { hat: INK.snow, skin: INK.pale });
    person(p, 84, 90, 1.1, INK.rome, { hat: INK.cream, skin: INK.pale });
    return p;
  },
  rouenCell() {
    const p = new Pixels();
    p.paint(FULL, INK.stone, { tone: -2, detail: (x, y) => 1.4 - Math.hypot(x - 62, y - 30) / 26 + slabs(x, y) });
    p.paint(curve([[56, 34], [56, 18], [62, 11], [68, 18], [68, 34]]), INK.far, { tone: 1.8 });
    for (const x of [59, 62, 65]) p.paint(limb(x, 12, 0.7, x, 34, 0.7), INK.iron, { tone: -0.4 });
    p.paint(flat(0, 68, SIZE, 28), INK.stone, { tone: -1.4, detail: slabs });
    p.paint(limb(12, 78, 4, 60, 78, 4), INK.leather, { tone: 0 });
    for (let x = 34; x < 48; x += 3) p.paint(ellipse(x, 80 + (x % 2) * 1.6, 1.8, 1.2), INK.iron, { tone: 1.4 });
    person(p, 48, 90, 1.2, INK.black, JEANNE_HAIR);
    guards(p, [78, 90], 88, 1.1, INK.england);
    person(p, 14, 90, 1.1, INK.rome, { hat: INK.silver });
    return p;
  },
  rouenCourt() {
    const p = hall({ tone: -1, rug: INK.england });
    p.paint(flat(4, 62, 88, 5), INK.leather, { tone: 0.2 });
    for (let x = 8, i = 0; x < 96; x += 10, i += 1) person(p, x, 64, 0.85, i === 4 ? INK.khwarezm : i % 2 ? INK.black : INK.stone, { hat: i === 4 ? INK.snow : i % 3 ? INK.leather : INK.black });
    p.paint(flat(4, 62, 88, 6), INK.leather, { tone: 0.4, detail: planks });
    for (let x = 6, i = 0; x < 96; x += 14, i += 1) if (Math.abs(x - 48) > 12) person(p, x, 84, 0.95, i % 2 ? INK.stone : INK.black, { hat: INK.leather });
    person(p, 48, 92, 1.15, INK.black, JEANNE_HAIR);
    return p;
  },
  saintOuen() {
    const p = sky(INK.silver, (y) => 1 + y / 40);
    chapel(p, 56, 56, 1.15, -0.2);
    paving(p, 54, INK.stone, -0.6);
    p.paint(flat(16, 66, 28, 4, -0.3), INK.leather, { tone: 0.5 }).paint(flat(18, 70, 24, 12), INK.leather, { tone: -0.5, detail: planks });
    p.paint(flat(56, 66, 30, 4, -0.3), INK.leather, { tone: 0.5 }).paint(flat(58, 70, 26, 12), INK.leather, { tone: -0.5, detail: planks });
    person(p, 26, 66, 1, INK.black, JEANNE_HAIR);
    person(p, 37, 66, 1, INK.snow, { hat: INK.leather });
    person(p, 64, 66, 0.95, INK.black, { hat: INK.black });
    person(p, 77, 66, 0.95, INK.khwarezm, { hat: INK.snow });
    crowd(p, 94, 0.85, 2, 96, -0.3);
    return p;
  },
  // 옛 장터. 사람들 위로 높이 들린 십자가만 그린다.
  rouenMarket() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 26);
    p.paint(ellipse(48, 30, 30, 26), INK.dawn, { tone: 2, contrast: 0, edge: false, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 2 === 0 });
    street(p, 62, -0.7);
    paving(p, 60, INK.stone, -0.9);
    crowd(p, 74, 0.7, 4, 96, -0.7);
    p.paint(limb(48, 88, 1.4, 48, 18, 1.4), INK.leather, { tone: 0.6 }).paint(limb(48, 34, 2, 48, 10, 2), INK.bronze, { tone: 1.2 }).paint(limb(40, 18, 2, 56, 18, 2), INK.bronze, { tone: 1.2 });
    crowd(p, 90, 0.95, 2, 40, -0.4);
    crowd(p, 90, 0.95, 58, 98, -0.4);
    person(p, 46, 94, 1.15, INK.snow, { hat: INK.leather });
    return p;
  },
  parisOpen() {
    const p = sky(INK.far, (y) => 2.4 + y / 44);
    for (const x of [30, 70]) chapel(p, x, 34, 0.45, 0.2);
    wall(p, 32, 26, INK.cream, { towers: [32, 64], tone: 0.1 });
    p.paint(curve([[39, 58], [39, 44], [48, 35], [57, 44], [57, 58]]), INK.dawn, { tone: 1 });
    waves(p, INK.water, 58, 0.2);
    p.paint(shape([[41, 56], [55, 56], [68, 100], [28, 100]], { round: 0 }), INK.leather, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.8 : 0.1) });
    banner(p, INK.valois, 24, 8, 18);
    banner(p, INK.valois, 72, 8, 18);
    rider(p, 40, 84, 1.05, INK.cream, INK.leather);
    rider(p, 60, 92, 1.05, INK.valois, INK.snow);
    return p;
  },
  notreDame() {
    const p = hall({ ink: INK.stone, tone: -0.7, glass: true, rug: INK.valois });
    for (const [x, ink] of [[38, INK.khwarezm], [48, INK.rome], [58, INK.khwarezm]]) person(p, x, 72, 0.95, ink, { hat: INK.snow });
    for (const x of [30, 66]) candle(p, x, 66);
    crowd(p, 86, 0.85, 2, 30, -0.3);
    crowd(p, 86, 0.85, 68, 98, -0.3);
    person(p, 48, 94, 1.15, INK.black, { hat: INK.snow, skin: INK.tan });
    person(p, 36, 93, 1.1, INK.water, { hat: INK.hair });
    return p;
  },
};
