import { INK } from './palette.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { banner, flakes, glitter, ridge, sky, starry, waves } from './scene-parts.js';
import { column, field, fire, house, palm, paving, person, sun, woods } from './scenes-hellas.js';
import { dame, desk, gun, sail, salon, seaView, snowField, street } from './scenes-napoleon.js';
import { grazing, rider } from './scenes-steppe.js';
import { lamp, rain, table } from './scenes-tang.js';

// 시몬 볼리바르 편의 배경. 장소의 생김새는 게임용 각색이다.

// 푸른 군복에 금빛 견장을 단, 이마가 넓고 머리가 검은 볼리바르
function simon(p, x, y, size, { ink = INK.colombia, cape = false, epaulet = true, tone = 0.4 } = {}) {
  if (cape) p.paint(curve([[x - 3 * size, y - 17 * size], [x - 12 * size, y - 13 * size], [x - 14 * size, y - 1 * size], [x + 4 * size, y - 2 * size], [x + 4 * size, y - 16 * size]]), INK.rome, { tone: tone - 0.4 });
  person(p, x, y, size, ink, { hat: INK.black, tone, face: true });
  p.paint(limb(x + 3.4 * size, y - 23 * size, 1 * size, x + 3.6 * size, y - 19 * size, 0.9 * size), INK.black, { tone: 0.6 }).paint(limb(x - 3.4 * size, y - 23 * size, 1 * size, x - 3.6 * size, y - 19 * size, 0.9 * size), INK.black, { tone: 0.6 });
  p.paint(shape([[x - 1.8 * size, y - 16 * size], [x + 1.8 * size, y - 16 * size], [x + 1.2 * size, y - 7 * size], [x - 1.2 * size, y - 7 * size]], { round: 0.2 }), epaulet ? INK.rome : INK.snow, { tone: 0.7 });
  if (epaulet) for (const side of [-1, 1]) p.paint(ellipse(x + side * 4 * size, y - 15.6 * size, 2.2 * size, 1.4 * size), INK.bronze, { tone: 1.2 });
}
// 밀짚모자를 쓴 사람
function straw(p, x, y, size, ink = INK.colombia, { band = INK.rome, ...more } = {}) {
  person(p, x, y, size, ink, { skin: INK.tan, ...more });
  p.paint(ellipse(x, y - 24.4 * size, 3.8 * size, 2.8 * size), INK.sand, { tone: 1 }).paint(ellipse(x, y - 22.8 * size, 7 * size, 1.5 * size), INK.sand, { tone: 1.4 }).paint(limb(x - 3 * size, y - 24 * size, 0.6 * size, x + 3 * size, y - 24 * size, 0.6 * size), band, { tone: 0.8 });
}
const straws = (p, xs, y, size, ink, more) => xs.forEach((x, i) => straw(p, x, y + (i % 2) * size * 2, size, ink, more));
// 이각모를 쓴 장교
function officer(p, x, y, size, ink = INK.spain, more = {}) {
  person(p, x, y, size, ink, { hat: INK.leather, face: true, ...more });
  p.paint(curve([[x - 8 * size, y - 22 * size], [x - 3 * size, y - 27 * size], [x + 3 * size, y - 27 * size], [x + 8 * size, y - 22 * size], [x, y - 23 * size]]), INK.black, { tone: 0.9 });
  for (const side of [-1, 1]) p.paint(ellipse(x + side * 4 * size, y - 15.6 * size, 2.2 * size, 1.4 * size), INK.bronze, { tone: 1 });
}
// 야네로. 밀짚모자를 쓰고 긴 창을 든 기병
function llanero(p, x, y, size, ink = INK.colombia, coat = INK.horse) {
  rider(p, x, y, size, ink, coat);
  p.paint(ellipse(x + 0.6 * size, y - 24.6 * size, 6.6 * size, 1.5 * size), INK.sand, { tone: 1.4 }).paint(ellipse(x + 0.6 * size, y - 26 * size, 3.4 * size, 2.4 * size), INK.sand, { tone: 1 });
  p.paint(limb(x - 9 * size, y - 9 * size, 0.7 * size, x + 21 * size, y - 24 * size, 0.7 * size), INK.leather, { tone: 0.9 }).paint(ellipse(x + 23 * size, y - 25 * size, 2.8 * size, 1.2 * size, -26), INK.steel, { tone: 1 });
}
// 흰 말을 탄 볼리바르. 모자 자리를 검은 머리로 덮는다
function lead(p, x, y, size) {
  rider(p, x, y, size, INK.colombia, INK.snow);
  p.paint(ellipse(x + 1 * size, y - 23 * size, 3 * size, 3.2 * size), INK.skin, { tone: 0.6 });
  p.paint(curve([[x - 3 * size, y - 20 * size], [x - 3.6 * size, y - 26 * size], [x + 0.6 * size, y - 28.6 * size], [x + 4.4 * size, y - 26 * size], [x + 3 * size, y - 25 * size], [x - 0.6 * size, y - 24.6 * size]]), INK.black, { tone: 0.8 });
  p.dot(INK.black, 0, Math.round(x + 2.4 * size), Math.round(y - 23 * size), 1, 2);
}
// 흰 벽에 붉은 기와, 나무 발코니가 달린 집
function casa(p, x, y, w, h, { paint = INK.cream, tone = 0.3, lit = false, balcony = true } = {}) {
  p.paint(flat(x, y - h, w, h), paint, { tone, detail: (px, py) => (cloud(px, py, 7, 4) - 0.5) * 0.8 });
  p.paint(shape([[x - 2, y - h + 1], [x + 1, y - h - 6], [x + w - 1, y - h - 6], [x + w + 2, y - h + 1]], { round: 0.2 }), INK.tribe, { tone: tone - 0.5, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0.1) });
  for (let wx = x + 4; wx < x + w - 5; wx += 10) {
    p.paint(flat(wx, y - h + 6, 5, 9), lit ? INK.dawn : INK.leather, { tone: lit ? 2.4 : -0.6 });
    if (h > 26) p.paint(shape([[wx - 0.6, y], [wx - 0.6, y - 9], [wx + 2.5, y - 12], [wx + 5.6, y - 9], [wx + 5.6, y]], { round: 0.4 }), INK.leather, { tone: tone - 1 });
  }
  if (balcony) {
    p.paint(flat(x + 1, y - h + 15, w - 2, 1.6), INK.leather, { tone: 0.6 });
    for (let wx = x + 2; wx < x + w - 1; wx += 3) p.paint(limb(wx, y - h + 11, 0.5, wx, y - h + 15, 0.5), INK.leather, { tone: 0.8 });
    p.paint(limb(x + 1, y - h + 11, 0.7, x + w - 1, y - h + 11, 0.7), INK.leather, { tone: 1 });
  }
}
// 종탑이 하나 달린 흰 성당
function church(p, x, y, size, tone = 0.3) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(flat(...at(-14, -26), 28 * size, 26 * size), INK.cream, { tone }).paint(curve([at(-14, -26), at(-9, -33), at(0, -38), at(9, -33), at(14, -26)]), INK.cream, { tone: tone + 0.2 });
  p.paint(flat(...at(14, -40), 12 * size, 40 * size), INK.cream, { tone: tone + 0.3 }).paint(shape([at(13, -40), at(20, -50), at(27, -40)], { round: 0.3 }), INK.tribe, { tone: tone - 0.3 });
  p.paint(shape([at(-4, 0), at(-4, -12), at(0, -16), at(4, -12), at(4, 0)], { round: 0.4 }), INK.leather, { tone: tone - 0.8 }).paint(ellipse(...at(0, -24), 3 * size, 3 * size), INK.water, { tone: 0.8 }).paint(ellipse(...at(20, -32), 2.6 * size, 3.4 * size), INK.leather, { tone: -0.6 });
  p.paint(limb(...at(0, -46), 0.7 * size, ...at(0, -37), 0.7 * size), INK.iron, { tone: 0.4 }).paint(limb(...at(-2.6, -43), 0.7 * size, ...at(2.6, -43), 0.7 * size), INK.iron, { tone: 0.4 });
}
// 눈을 인 안데스
function andes(p, base = 48, { tone = 0.2, far = INK.far } = {}) {
  ridge(p, far, base - 6, 26, 11, tone);
  for (const [x, y, w] of [[20, base - 34, 17], [54, base - 40, 20], [84, base - 32, 15]]) {
    p.paint(shape([[x, y], [x + w * 1.5, base + 4], [x - w * 1.5, base + 4]], { round: 0.1 }), INK.rock, { tone: tone + 0.1, detail: (px, py) => (px > x + (py - y) * 0.15 ? -0.9 : 0.2) + (cloud(px, py, 6, 5) - 0.5) });
    p.paint(shape([[x, y], [x + w * 0.55, y + 15], [x + w * 0.2, y + 12], [x, y + 17], [x - w * 0.25, y + 12], [x - w * 0.55, y + 15]], { round: 0.2 }), INK.snow, { tone: tone + 0.5 });
  }
}
const tricolor = (p, x, y, size, back = 1) => {
  p.paint(limb(x, y, 0.8 * size, x, y - 34 * size, 0.7 * size), INK.leather, { tone: 0.8 });
  for (const [i, ink] of [INK.yellow, INK.france, INK.rome].entries()) p.paint(curve([[x, y - (33 - i * 4.6) * size], [x + back * 8 * size, y - (34.4 - i * 4.6) * size], [x + back * 17 * size, y - (32.4 - i * 4.6) * size], [x + back * 17 * size, y - (28 - i * 4.6) * size], [x + back * 8 * size, y - (29.8 - i * 4.6) * size], [x, y - (28.4 - i * 4.6) * size]]), ink, { tone: 0.7 });
};
const water = (p, top, tone = 0) => waves(p, INK.water, top, tone);
const plain = (p, top, tone = 0.2) => field(p, top, INK.grass, tone);
const petals = (p, seed, count = 26, top = 6, bottom = 70) => { for (let i = 0; i < count; i += 1) p.paint(ellipse(noise(i, 1, seed) * SIZE, top + noise(i, 2, seed) * (bottom - top), 1.5, 1.2), [INK.rome, INK.yellow, INK.snow, INK.leaf][i % 4], { tone: 1 }); };
const bed = (p, x, y, cover = INK.snow) => {
  p.paint(flat(x - 24, y - 20, 4, 22), INK.leather, { tone: 0.6 }).paint(flat(x + 22, y - 12, 3, 14), INK.leather, { tone: 0.4 });
  p.paint(flat(x - 22, y - 9, 46, 8, -0.2), INK.cream, { tone: 0.7 }).paint(ellipse(x - 14, y - 11, 7, 4), INK.snow, { tone: 0.9 }).paint(curve([[x - 8, y - 12], [x + 20, y - 11], [x + 24, y - 2], [x - 8, y - 1]]), cover, { tone: 0.4 });
  p.paint(ellipse(x - 13, y - 14, 3.8, 3.4), INK.skin, { tone: 0.2 }).paint(ellipse(x - 15, y - 16, 4, 2.6), INK.black, { tone: 0.7 });
};
// 회벽 방
const room = ({ wall = INK.cream, tone = -0.3, floor = INK.tribe, night = false } = {}) => {
  const p = new Pixels().paint(FULL, wall, { tone: night ? -1.4 : tone, detail: (x, y) => 0.7 - Math.hypot(x - 48, y - 46) / 50 + (cloud(x, y, 9, 2) - 0.5) * 0.7 });
  for (let x = 4; x < 96; x += 15) p.paint(flat(x, 0, 5, 8), INK.leather, { tone: night ? -1 : 0 });
  p.paint(flat(0, 54, SIZE, 42), floor, { tone: night ? -1.2 : -0.4, detail: (x, y) => ((Math.floor(y) % 7 === 0 || (Math.floor(x) + (Math.floor(y / 7) % 2) * 5) % 11 === 0) ? -0.8 : 0) });
  return p;
};
const windowOut = (p, x, y, w, h, ink = INK.water, tone = 1) => {
  p.paint(flat(x - 2, y - 2, w + 4, h + 4), INK.leather, { tone: 0.2 }).paint(flat(x, y, w, h), ink, { tone });
};

export const BOLIVAR = {
  // 카라카스의 안뜰. 스승과 아이와 유모
  caracasPatio() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    ridge(p, INK.leaf, 34, 18, 6, -0.2);
    casa(p, 0, 56, 96, 34);
    for (const x of [6, 28, 68, 90]) column(p, x, 36, 20, 0.8, INK.cream, 0.5);
    paving(p, 56, INK.sand, 0.1);
    palm(p, 12, 76, 0.8); palm(p, 80, 74, 0.7, -0.2);
    p.place(1, 0, -28);
    p.paint(ellipse(66, 78, 9, 4), INK.stone, { tone: 0.6 }).paint(ellipse(66, 77, 6.6, 2.4), INK.water, { tone: 1 });
    person(p, 34, 92, 1, INK.leather, { hat: INK.silver, face: true });
    simon(p, 49, 92, 0.68, { ink: INK.snow, epaulet: false });
    dame(p, 80, 92, 0.95, INK.yellow, INK.black);
    return p;
  },
  // 왕궁의 공놀이
  royalCourt() {
    const p = salon({ wall: INK.sand, drape: INK.rome });
    p.paint(limb(0, 74, 0.8, 96, 74, 0.8), INK.snow, { tone: 0.6 });
    for (let x = 2; x < 96; x += 6) p.line(INK.snow, 3, x, 75, x, 81, 1);
    dame(p, 80, 72, 0.7, INK.spain, INK.silver); officer(p, 90, 73, 0.65, INK.pompey);
    p.place(1, 0, -29);
    simon(p, 30, 93, 1, { ink: INK.pompey, epaulet: false }); person(p, 66, 91, 0.95, INK.spain, { hat: INK.silver, face: true });
    for (const x of [38, 58]) p.paint(limb(x, 82, 0.9, x + (x < 48 ? 4 : -4), 75, 0.9), INK.leather, { tone: 0.8 }).paint(ellipse(x + (x < 48 ? 5 : -5), 71, 3, 4, x < 48 ? 20 : -20), INK.cream, { tone: 0.8 });
    p.paint(ellipse(48, 62, 2.2, 2.2), INK.snow, { tone: 1.2 });
    return p;
  },
  weddingShip() {
    const p = seaView(false, 32);
    sun(p, 72, 16); sail(p, 30, 40, 0.55, INK.spain);
    p.place(1, 0, -28);
    p.paint(flat(0, 74, SIZE, 52), INK.leather, { tone: 0.3, detail: (_, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0.1) });
    p.paint(limb(0, 66, 1.6, 96, 66, 1.6), INK.leather, { tone: 0.8 });
    for (let x = 4; x < 96; x += 9) p.paint(limb(x, 67, 1, x, 75, 1), INK.leather, { tone: 0.5 });
    simon(p, 42, 93, 1.1, { ink: INK.qin, epaulet: false }); dame(p, 58, 93, 1.05, INK.snow, INK.leather);
    return p;
  },
  // 로마의 언덕과 무너진 기둥
  romanHill() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 34);
    sun(p, 70, 18, 8);
    p.place(1, 0, -24);
    for (const [x, y, s] of [[10, 58, 0.5], [24, 56, 0.45], [80, 57, 0.5], [92, 58, 0.45]]) house(p, x, y, s, -0.4);
    p.paint(ellipse(48, 48, 9, 8), INK.stone, { tone: -0.2 }).paint(flat(38, 48, 20, 10), INK.stone, { tone: -0.4 }).paint(limb(48, 36, 0.8, 48, 42, 0.8), INK.stone);
    p.paint(curve([[-4, 130], [-4, 74], [24, 62], [60, 60], [100, 70], [100, 130]]), INK.grass, { tone: -0.5, detail: (x, y) => (cloud(x, y, 7, 3) - 0.5) * 1.6 });
    column(p, 14, 46, 32, 1.1, INK.cream, -0.2); column(p, 84, 62, 18, 1.1, INK.cream, -0.4);
    p.paint(limb(58, 91, 3.4, 90, 87, 3), INK.cream, { tone: -0.2 });
    person(p, 36, 90, 1, INK.leather, { hat: INK.silver, face: true }); simon(p, 50, 88, 1.05, { ink: INK.qin, epaulet: false });
    p.paint(limb(53, 74, 1.5, 60, 60, 1.3), INK.qin, { tone: 0.6 }).paint(ellipse(60.5, 58, 1.7, 1.7), INK.skin, { tone: 0.6 });
    return p;
  },
  // 1812년의 지진
  earthquake() {
    const p = sky(INK.sand, (y) => 0.6 + y / 36);
    ridge(p, INK.rock, 40, 18, 6, -0.4);
    church(p, 26, 54, 0.95, -0.2);
    casa(p, 62, 54, 34, 26, { tone: -0.3 });
    for (const [x, y, r] of [[30, 20, 9], [44, 14, 7], [72, 30, 8], [86, 26, 9]]) p.paint(ellipse(x, y, r, r * 0.6), INK.cream, { tone: -0.6, edge: false });
    paving(p, 54, INK.stone, -0.3);
    for (let i = 0; i < 26; i += 1) p.paint(shape([[noise(i, 1, 7) * 96, 62 + noise(i, 2, 7) * 20], [noise(i, 1, 7) * 96 + 5, 60 + noise(i, 2, 7) * 20], [noise(i, 1, 7) * 96 + 7, 65 + noise(i, 2, 7) * 20], [noise(i, 1, 7) * 96 + 1, 67 + noise(i, 2, 7) * 20]], { round: 0.2 }), i % 3 ? INK.cream : INK.tribe, { tone: -0.2 });
    p.place(1, 0, -27);
    p.paint(curve([[44, 62], [48, 70], [42, 78], [50, 86], [46, 98], [54, 98], [56, 86], [49, 78], [54, 70], [48, 62]]), INK.black, { tone: 0 });
    simon(p, 34, 92, 1, { ink: INK.snow, epaulet: false }); straw(p, 66, 90, 0.9, INK.leather); dame(p, 80, 91, 0.85, INK.black, INK.leather);
    return p;
  },
  mirandaArrest() {
    const p = room({ night: true });
    windowOut(p, 40, 16, 16, 24, INK.night, 1.2);
    p.paint(ellipse(50, 22, 3, 3), INK.cream, { tone: 1.6 });
    lamp(p, 26, 34); lamp(p, 70, 34);
    p.place(1, 0, -27);
    person(p, 58, 88, 1.05, INK.snow, { hat: INK.silver, face: true });
    simon(p, 33, 92, 1.1); officer(p, 78, 92, 1, INK.colombia); officer(p, 17, 93, 0.95, INK.colombia);
    p.paint(limb(38, 78, 1, 50, 72, 0.7), INK.steel, { tone: 1 });
    return p;
  },
  magdalenaRiver() {
    const p = sky(INK.water, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 40, 16, 4, -0.5);
    woods(p, [[6, 46, 0.8], [22, 44, 0.7], [74, 44, 0.7], [90, 46, 0.8]]);
    water(p, 44, -0.2);
    palm(p, 12, 48, 0.7); palm(p, 80, 48, 0.7);
    for (const [x, y, s] of [[26, 84, 0.8], [74, 88, 0.85]]) { straws(p, [x - 9 * s, x, x + 9 * s], y - 2, 0.6 * s); p.paint(curve([[x - 20 * s, y - 5 * s], [x - 14 * s, y + 2 * s], [x + 14 * s, y + 2 * s], [x + 20 * s, y - 5 * s]]), INK.leather, { tone: 0.2 }); }
    p.place(1, 0, -27);
    straws(p, [30, 66], 88, 0.95); simon(p, 48, 88, 1.1);
    p.paint(curve([[14, 80], [22, 92], [48, 96], [74, 92], [82, 80], [72, 86], [24, 86]]), INK.leather, { tone: 0.5, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) });
    p.paint(limb(76, 58, 0.8, 71, 94, 0.9), INK.leather, { tone: 0.9 });
    return p;
  },
  gorgeTrail() {
    const p = sky(INK.far, (y) => 1.6 + y / 34);
    andes(p, 44);
    p.paint(curve([[-4, 100], [-4, 24], [14, 26], [26, 48], [30, 72], [24, 100]]), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x, y * 0.7, 8, 4) - 0.5) * 2.4 });
    p.paint(curve([[100, 100], [100, 16], [82, 22], [70, 44], [68, 70], [76, 100]]), INK.rock, { tone: -0.5, detail: (x, y) => (cloud(x, y * 0.7, 8, 6) - 0.5) * 2.4 });
    p.paint(curve([[30, 100], [36, 78], [52, 66], [44, 54], [52, 46], [58, 48], [54, 56], [64, 68], [58, 82], [66, 100]]), INK.sand, { tone: 0 });
    for (const x of [84, 92]) officer(p, x, 25, 0.5, INK.spain);
    p.place(1, 0, -28);
    tricolor(p, 30, 72, 0.7); straw(p, 60, 91, 1, INK.leather, { band: INK.black }); simon(p, 42, 92, 1.1);
    p.paint(flat(50, 76, 5, 4), INK.snow, { tone: 1 });
    return p;
  },
  // 트루히요의 촛불과 포고문
  candleDecree() {
    const p = room({ night: true });
    p.place(1, 0, -12);
    for (const x of [30, 66]) p.paint(limb(x, 50, 1, x, 66, 1), INK.cream, { tone: 0.8 }).paint(ellipse(x, 45, 2.4, 4.4), INK.dawn, { tone: 2.8 });
    table(p, 68, 26);
    p.paint(flat(41, 65, 14, 5, -0.3), INK.cream, { tone: 1 }); for (const y of [66, 68]) p.line(INK.black, 1, 43, y, 52, y);
    simon(p, 47, 66, 1.15); person(p, 72, 92, 1, INK.qin, { face: true }); officer(p, 21, 93, 1, INK.colombia);
    p.paint(ellipse(48, 78, 30, 5), INK.rome, { tone: -1.4 });
    return p;
  },
  caracasEntry() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    ridge(p, INK.leaf, 40, 18, 6, 0);
    church(p, 42, 54, 0.8); casa(p, -4, 66, 30, 40); casa(p, 72, 66, 30, 42, { paint: INK.sand });
    paving(p, 56, INK.stone, 0.2);
    p.place(1, 0, -14);
    for (const [x, ink] of [[8, INK.rome], [18, INK.yellow], [80, INK.leaf], [90, INK.rome]]) dame(p, x, 84, 0.7, ink, INK.black);
    p.place(1, 0, -28);
    lead(p, 47, 91, 1.15);
    tricolor(p, 27, 88, 0.95, -1); p.place(); petals(p, 4);
    return p;
  },
  // 히라르도트의 심장을 모신 행렬
  heartProcession() {
    const p = sky(INK.dawn, (y) => 0.3 + y / 36);
    ridge(p, INK.rock, 42, 18, 6, -0.4); church(p, 44, 54, 0.95, -0.2);
    paving(p, 54, INK.stone, -0.3);
    p.place(1, 0, -14);
    straws(p, [12, 24, 74, 86], 80, 0.75, INK.colombia, { band: INK.black });
    p.place(1, 0, -30);
    p.paint(flat(38, 74, 22, 9), INK.black, { tone: 0.9 }).paint(ellipse(49, 71, 4.4, 4), INK.bronze, { tone: 1.2 }).paint(ellipse(49, 66.5, 2.4, 1.6), INK.bronze, { tone: 1.4 });
    p.paint(limb(28, 84, 1.2, 70, 84, 1.2), INK.leather, { tone: 0.8 });
    officer(p, 29, 93, 1, INK.colombia); officer(p, 70, 93, 1, INK.colombia); simon(p, 49, 95, 0.95);
    tricolor(p, 88, 92, 0.8, -1);
    return p;
  },
  darkFebruary() {
    const p = starry();
    ridge(p, INK.night, 46, 18, 6, 0.6);
    p.paint(flat(14, 28, 68, 40), INK.stone, { tone: -1.3, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + (Math.floor(y / 5) % 2) * 4) % 9 === 0 ? -0.6 : 0.1) });
    for (let x = 22; x < 80; x += 14) { p.paint(flat(x, 38, 7, 9), INK.black); for (const dx of [2, 5]) p.line(INK.iron, 3, x + dx, 38, x + dx, 46); }
    p.paint(shape([[42, 68], [42, 54], [48, 50], [54, 54], [54, 68]], { round: 0.4 }), INK.black);
    p.paint(flat(0, 68, SIZE, 28), INK.stone, { tone: -1.4 });
    for (const x of [10, 86]) p.paint(limb(x, 62, 1.2, x, 84, 1.4), INK.leather).paint(ellipse(x, 58, 2.8, 5), INK.dawn, { tone: 2 });
    p.place(1, 0, -28);
    simon(p, 48, 92, 1.1, { tone: -0.4 });
    p.paint(flat(54, 76, 5, 6), INK.cream, { tone: 0.6 });
    return p;
  },
  rainyExodus() {
    const p = sky(INK.iron, (y) => 0.8 + y / 40);
    ridge(p, INK.leaf, 42, 16, 4, -1);
    field(p, 48, INK.leather, -0.2);
    for (const [y, s, xs] of [[58, 0.45, [10, 18, 27, 38, 47, 58, 69, 80]], [90, 0.85, [8, 24, 62, 78]]]) xs.forEach((x, i) => (i % 2 ? dame(p, x, y, s, [INK.pompey, INK.cream, INK.leaf][i % 3], INK.black) : straw(p, x, y, s, INK.leather)));
    p.place(1, 0, -28);
    dame(p, 28, 92, 1, INK.sand, INK.leather); person(p, 38, 92, 0.6, INK.cream);
    grazing(p, 66, 91, 1.1, INK.horse); for (const x of [62, 70]) person(p, x, 82, 0.5, x > 66 ? INK.rome : INK.cream);
    simon(p, 50, 93, 1.05); p.place(); rain(p, 6);
    return p;
  },
  // 킹스턴의 셋방과 해먹
  jamaicaLetter() {
    const p = room({ night: true, wall: INK.water });
    windowOut(p, 60, 14, 20, 24, INK.night, 1.4); p.paint(ellipse(74, 20, 3, 3), INK.cream, { tone: 1.6 }); palm(p, 66, 38, 0.6, -1);
    p.paint(curve([[54, 46], [64, 58], [78, 60], [92, 46], [84, 66], [66, 67]]), INK.cream, { tone: -0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.1) });
    p.paint(limb(54, 46, 0.7, 48, 34, 0.7), INK.leather).paint(limb(92, 46, 0.7, 96, 36, 0.7), INK.leather);
    p.place(1, 0, -26);
    desk(p, 38, 90, 40); simon(p, 30, 78, 1.05, { ink: INK.snow, epaulet: false });
    desk(p, 38, 92, 40);
    for (const [x, y] of [[62, 86], [70, 90], [16, 90]]) p.paint(flat(x, y, 7, 4, -0.4), INK.cream, { tone: 0.6 });
    return p;
  },
  haitiPalace() {
    const p = room({ wall: INK.snow, tone: 0, floor: INK.stone });
    windowOut(p, 34, 14, 28, 34, INK.water, 1.2);
    p.paint(flat(34, 38, 28, 10), INK.sea, { tone: 0.6 }); sail(p, 50, 42, 0.32, INK.snow); palm(p, 40, 48, 0.6);
    for (const [i, ink] of [INK.france, INK.rome].entries()) p.paint(flat(74, 18 + i * 9, 16, 9), ink, { tone: 0.5 });
    for (const x of [22, 70]) column(p, x, 8, 44, 1, INK.cream, 0.3);
    p.place(1, 0, -28);
    simon(p, 34, 92, 1.15);
    person(p, 62, 92, 1.15, INK.qin, { hat: INK.black, skin: INK.mahogany, face: true });
    for (const side of [-1, 1]) p.paint(ellipse(62 + side * 4.6, 74, 2.6, 1.6), INK.bronze, { tone: 1.2 });
    p.paint(limb(39, 79, 1.7, 48, 80, 1.5), INK.colombia, { tone: 0.6 }).paint(limb(57, 79, 1.7, 49, 80, 1.5), INK.qin, { tone: 0.6 }).paint(ellipse(48.5, 80, 2.2, 1.8), INK.skin, { tone: 0.6 });
    return p;
  },
  // 피아르가 섰던 앙고스투라의 벽
  angosturaWall() {
    const p = sky(INK.dawn, (y) => 0.2 + y / 36);
    church(p, 34, 44, 0.9, -0.3);
    p.paint(flat(0, 40, SIZE, 16), INK.cream, { tone: -0.5, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.6 });
    p.paint(flat(0, 56, SIZE, 40), INK.sand, { tone: -0.6 });
    p.place(1, 0, -24);
    straws(p, [8, 19, 30], 86, 0.8);
    person(p, 65, 86, 0.95, INK.snow, { hat: INK.leather, skin: INK.tan, face: true });
    officer(p, 48, 92, 1, INK.colombia);
    p.paint(limb(78, 60, 0.8, 78, 82, 0.8), INK.leather); p.paint(curve([[78, 60], [88, 62], [88, 70], [78, 68]]), INK.black, { tone: 0.6 });
    return p;
  },
  // 안장 없이 강을 건너는 야네로
  swimmingHorses() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    p.paint(flat(0, 28, SIZE, 8), INK.grass, { tone: 0.2 }); for (const x of [8, 26, 78, 92]) palm(p, x, 34, 0.5);
    water(p, 34, 0);
    for (const [x, y] of [[56, 42], [74, 45]]) { officer(p, x, y - 3, 0.42); p.paint(curve([[x - 12, y - 6], [x - 8, y], [x + 8, y], [x + 12, y - 6]]), INK.leather, { tone: 0.2 }); }
    for (const [x, y, s, coat] of [[26, 52, 0.6, INK.ginger], [16, 82, 0.9, INK.horse], [70, 86, 1, INK.hide], [44, 62, 1.1, INK.horse]]) {
      p.paint(limb(x + 7 * s, y - 2 * s, 3.4 * s, x + 14 * s, y - 11 * s, 2.6 * s), coat, { tone: 0.3 }).paint(limb(x + 14 * s, y - 11 * s, 2.4 * s, x + 20 * s, y - 9 * s, 1.7 * s), coat, { tone: 0.5 });
      straw(p, x, y + 2 * s, 0.86 * s, INK.cream, { band: INK.rome });
      p.paint(limb(x - 8 * s, y - 2 * s, 0.7 * s, x + 14 * s, y - 24 * s, 0.7 * s), INK.leather, { tone: 0.8 });
      p.paint(ellipse(x + 2 * s, y + 2 * s, 17 * s, 4 * s), INK.water, { tone: 0.6, edge: false }); p.line(INK.snow, 4, Math.round(x - 14 * s), Math.round(y - 1), Math.round(x + 16 * s), Math.round(y - 1), 1);
    }
    return p;
  },
  congressHall() {
    const p = room({ wall: INK.sand, floor: INK.leather });
    for (const x of [18, 74]) windowOut(p, x - 6, 16, 14, 26, INK.water, 1.3);
    for (const [i, ink] of [INK.yellow, INK.france, INK.rome].entries()) p.paint(flat(37, 14 + i * 7, 22, 7), ink, { tone: 0.5 });
    p.place(1, 0, -8);
    p.paint(flat(26, 64, 44, 5), INK.stone, { tone: 0.4 }); table(p, 58, 12);
    simon(p, 48, 66, 1.05); p.paint(flat(54, 50, 6, 5), INK.snow, { tone: 1 });
    p.place(1, 0, -18);
    [INK.black, INK.leaf, INK.qin, INK.leather, INK.black, INK.pompey].forEach((ink, i) => p.paint(curve([[8 + i * 16, 98], [6 + i * 16, 86], [13 + i * 16, 81], [20 + i * 16, 86], [19 + i * 16, 98]]), ink, { tone: 0.4 }).paint(ellipse(13 + i * 16, 77, 4.4, 4.8), i % 2 ? INK.silver : INK.hair, { tone: 0.4 }));
    return p;
  },
  // 허리까지 물에 잠긴 행군
  floodedPlain() {
    const p = sky(INK.iron, (y) => 1 + y / 40);
    water(p, 40, -0.4);
    for (const x of [12, 38, 82]) palm(p, x, 50, 0.5, -0.4);
    for (let i = 0; i < 40; i += 1) { const x = noise(i, 1, 5) * 96; const y = 48 + noise(i, 2, 5) * 46; p.line(INK.leaf, 3, Math.round(x), Math.round(y), Math.round(x + 1), Math.round(y - 6)); }
    const wade = (x, y, s, draw) => { draw(); p.paint(ellipse(x, y - 1 * s, 10 * s, 5 * s), INK.water, { tone: 0.1, edge: false }); p.line(INK.snow, 3, Math.round(x - 8 * s), Math.round(y - 5 * s), Math.round(x + 8 * s), Math.round(y - 5 * s)); };
    for (const [x, y, s] of [[14, 60, 0.5], [26, 61, 0.5], [40, 60, 0.5], [54, 61, 0.5], [68, 60, 0.5], [22, 84, 0.9], [76, 88, 0.95]]) wade(x, y, s, () => { p.paint(limb(x - 6 * s, y - 27 * s, 0.7 * s, x + 7 * s, y - 27 * s, 0.7 * s), INK.leather, { tone: 0.9 }); straw(p, x, y, s, x === 40 ? INK.britain : INK.colombia); });
    wade(48, 68, 1.15, () => simon(p, 48, 68, 1.15)); rain(p, 9);
    return p;
  },
  // 피스바의 파라모
  frozenPass() {
    const p = sky(INK.iron, (y) => 1.2 + y / 40);
    andes(p, 48, { tone: 0 });
    p.paint(flat(0, 48, SIZE, 48), INK.rock, { tone: 0, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 2 });
    p.paint(curve([[-4, 100], [-4, 58], [30, 52], [60, 55], [100, 48], [100, 100]]), INK.snow, { tone: 0.1 });
    for (const [x, y] of [[8, 74], [88, 66], [76, 60]]) { p.paint(limb(x, y, 1.8, x, y - 12, 1.8), INK.leather, { tone: -0.4 }); for (let a = -2; a <= 2; a += 1) p.paint(limb(x, y - 12, 1, x + a * 4, y - 19 + Math.abs(a) * 2, 0.7), INK.leaf, { tone: 0.8 }); }
    straws(p, [8, 84, 92], 84, 0.8, INK.cream);
    p.place(1, 0, -27);
    p.paint(limb(20, 86, 3, 34, 88, 2.8), INK.horse, { tone: 0 });
    straw(p, 72, 90, 0.95, INK.cream); officer(p, 30, 92, 0.95, INK.britain); simon(p, 50, 91, 1.1, { cape: true });
    p.place(); flakes(p, 90, 8);
    return p;
  },
  fieldHospital() {
    const p = room({ wall: INK.sand, tone: -0.7 });
    lamp(p, 76, 34); p.paint(flat(30, 24, 22, 3), INK.leather, { tone: 0.6 }); for (const [x, ink] of [[33, INK.leaf], [39, INK.water], [45, INK.rome]]) p.paint(flat(x, 17, 4, 7), ink, { tone: 0.8 });
    p.place(1, 0, -26);
    bed(p, 46, 86, INK.britain); p.paint(ellipse(31.4, 70, 4.4, 2.6), INK.tribe, { tone: 0.4 });
    p.paint(limb(40, 76, 2.4, 48, 77, 2.2), INK.snow, { tone: 1 }).paint(ellipse(49.4, 77, 1.6, 2), INK.rome, { tone: 0.6 });
    person(p, 70, 92, 1.1, INK.cream, { hat: INK.tribe, face: true }); simon(p, 24, 98, 1.05);
    return p;
  },
  bogotaEntry() {
    const p = sky(INK.dawn, (y) => 0.4 + y / 34);
    ridge(p, INK.leaf, 42, 26, 6, -0.7); p.paint(flat(66, 14, 6, 6), INK.cream, { tone: 0.4 });
    church(p, 26, 54, 0.95); casa(p, 62, 54, 40, 32, { lit: true, tone: -0.1 });
    paving(p, 54, INK.stone, -0.2);
    p.place(1, 0, -14);
    for (const [x, ink] of [[10, INK.black], [78, INK.leaf], [89, INK.rome]]) dame(p, x, 82, 0.75, ink, INK.black);
    p.place(1, 0, -29);
    llanero(p, 20, 96, 0.85, INK.colombia, INK.ginger);
    lead(p, 56, 93, 1.15);
    return p;
  },
  santaAnaEmbrace() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    ridge(p, INK.leaf, 46, 18, 6, 0); plain(p, 50);
    for (const [x, y, s] of [[14, 58, 0.55], [82, 58, 0.55]]) casa(p, x - 10 * s, y, 22 * s, 16 * s, { balcony: false });
    grazing(p, 18, 78, 0.95, INK.hide); for (const x of [78, 88]) officer(p, x, 78, 0.65);
    p.place(1, 0, -28);
    p.paint(curve([[62, 92], [64, 83], [71, 80], [78, 84], [80, 92]]), INK.stone, { tone: 0.5 });
    officer(p, 54, 91, 1.15, INK.pompey); simon(p, 43, 91, 1, { epaulet: false });
    p.paint(limb(46, 77, 1.8, 57, 76, 1.6), INK.colombia, { tone: 0.8 }).paint(limb(52, 80, 1.8, 40, 80, 1.6), INK.pompey, { tone: 0.9 });
    return p;
  },
  // 줄지어 지나는 영국인 부대에 모자를 벗은 볼리바르
  hatSalute() {
    const p = sky(INK.dawn, (y) => 1 + y / 36);
    ridge(p, INK.leaf, 44, 12, 9, -0.2); plain(p, 48, 0);
    p.place(1, 0, -18);
    [10, 22, 34, 70, 82].forEach((x, i) => { p.paint(limb(x + 4, 50, 0.6, x + 4, 76, 0.8), INK.leather, { tone: 0.8 }); person(p, x, 78 + (i % 2), 0.9, INK.britain, { hat: i % 3 ? INK.black : INK.snow, face: true }); p.line(INK.snow, 4, x - 3, 65, x + 3, 71); });
    tricolor(p, 92, 82, 0.95, -1);
    p.place(1, 0, -29);
    p.paint(ellipse(56, 88, 6, 1.6), INK.black, { tone: -0.4, edge: false });
    simon(p, 52, 93, 1.2, { cape: true });
    p.paint(limb(57, 77, 1.8, 65, 68, 1.6), INK.colombia, { tone: 0.8 }).paint(curve([[60, 64], [66, 59], [74, 64], [67, 67]]), INK.black, { tone: 0.9 });
    return p;
  },
  quitoBalcony() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    p.paint(shape([[30, 6], [66, 48], [-8, 48]], { round: 0.1 }), INK.rock, { tone: 0.2, detail: (x) => (x > 32 ? -0.8 : 0.2) }).paint(shape([[30, 6], [41, 19], [34, 17], [30, 22], [25, 17], [19, 19]], { round: 0.2 }), INK.snow, { tone: 0.6 });
    church(p, 20, 50, 0.7);
    casa(p, 56, 62, 44, 46, { paint: INK.sand });
    p.paint(flat(56, 38, 40, 3), INK.leather, { tone: 0.8 });
    dame(p, 68, 38, 0.95, INK.rome, INK.black); dame(p, 86, 38, 0.8, INK.leaf, INK.black);
    for (let x = 57; x < 96; x += 4) p.paint(limb(x, 28, 0.6, x, 38, 0.6), INK.leather, { tone: 0.6 }); p.paint(limb(56, 28, 0.9, 96, 28, 0.9), INK.leather, { tone: 1 });
    paving(p, 56, INK.stone, 0.1);
    p.place(1, 0, -28);
    lead(p, 34, 92, 1.15);
    p.place();
    p.paint(ellipse(48, 30, 5, 3.6, 20), INK.leaf, { tone: 0.9 }).paint(ellipse(48, 30, 2.8, 1.8, 20), INK.water, { tone: 1.4 });
    petals(p, 6, 16);
    return p;
  },
  guayaquilRoom() {
    const p = salon({ wall: INK.leaf, drape: INK.cream, chandelier: true });
    p.place(1, 0, -18);
    table(p, 70, 12);
    p.place(1, 0, -28);
    simon(p, 33, 92, 1.1); person(p, 63, 92, 1.25, INK.qin, { hat: INK.black, face: true });
    for (const side of [-1, 1]) p.paint(ellipse(63 + side * 5, 72.6, 2.8, 1.7), INK.bronze, { tone: 1.2 });
    p.paint(limb(59, 74, 1.2, 67, 87, 1.2), INK.water, { tone: 1.4 });
    return p;
  },
  // 만 이천 피트의 들판에 선 군대
  pascoReview() {
    const p = sky(INK.water, (y) => 1.8 + y / 40);
    andes(p, 46); plain(p, 46, -0.1);
    p.paint(ellipse(74, 52, 18, 2.6), INK.water, { tone: 0.8 });
    for (const [y, n, s] of [[58, 14, 0.34], [86, 9, 0.85]]) for (let i = 0; i < n; i += 1) person(p, 5 + i * (90 / n), y, s, i % 5 === 4 ? INK.rome : INK.colombia, { hat: INK.black });
    for (const [x, ink] of [[10, INK.yellow], [50, INK.rome], [88, INK.water]]) { p.paint(limb(x, 58, 0.7, x, 42, 0.6), INK.leather, { tone: 0.8 }); p.paint(curve([[x, 42], [x + 7, 41], [x + 7, 47], [x, 48]]), ink, { tone: 0.8 }); }
    p.place(1, 0, -27);
    lead(p, 46, 91, 1.15);
    officer(p, 74, 92, 0.95, INK.colombia); rider(p, 17, 88, 0.75, INK.rome, INK.horse);
    return p;
  },
  ayacuchoNews() {
    const p = salon({ wall: INK.rome, drape: INK.yellow });
    p.place(1, 0, -26);
    desk(p, 70, 88, 34);
    simon(p, 44, 88, 1.15); p.paint(limb(49, 74, 1.7, 56, 62, 1.5), INK.colombia, { tone: 0.8 }).paint(flat(54, 54, 7, 7), INK.snow, { tone: 1 });
    p.paint(limb(47, 88, 1.8, 54, 83, 1.4), INK.black, { tone: 0.6 });
    officer(p, 20, 92, 0.95, INK.colombia); person(p, 78, 74, 0.8, INK.qin, { face: true });
    for (const [x, y] of [[30, 86], [62, 92], [34, 93]]) p.paint(flat(x, y, 5, 3.4, -0.4), INK.cream, { tone: 0.6 });
    return p;
  },
  // 은의 산꼭대기에 펼친 깃발
  potosiPeak() {
    const p = sky(INK.water, (y) => 1.4 + y / 34);
    ridge(p, INK.far, 48, 14, 5, 0.2);
    for (let i = 0; i < 16; i += 1) house(p, 4 + noise(i, 1, 4) * 88, 52 + noise(i, 2, 4) * 6, 0.24);
    p.place(1, 0, -22);
    p.paint(curve([[-6, 130], [16, 84], [36, 70], [48, 66], [60, 70], [80, 84], [102, 130]]), INK.tribe, { tone: -0.1, detail: (x, y) => (cloud(x, y * 1.4, 7, 5) - 0.5) * 2 });
    tricolor(p, 26, 82, 1, -1); for (const [x, y, ink] of [[68, 80, INK.water], [80, 88, INK.rome]]) { p.paint(limb(x, y, 0.8, x, y - 32, 0.7), INK.leather, { tone: 0.8 }); for (const [i, one] of [ink, INK.snow, ink].entries()) p.paint(flat(x, y - 32 + i * 4, 14, 4, 0.1), one, { tone: 0.8 }); }
    person(p, 60, 86, 0.95, INK.leather, { hat: INK.silver, face: true }); simon(p, 44, 86, 1.1, { cape: true });
    p.place();
    for (const [x, y] of [[12, 16], [80, 22], [58, 10]]) p.paint(ellipse(x, y, 12, 2.6), INK.snow, { tone: 0.6, edge: false });
    return p;
  },
  septemberNight() {
    const p = starry();
    p.paint(ellipse(16, 14, 5, 5), INK.cream, { tone: 1.6 });
    casa(p, 40, 74, 60, 58, { tone: -1.2, lit: true });
    p.paint(flat(48, 22, 16, 22), INK.dawn, { tone: 2 }).paint(flat(47, 44, 18, 2.4), INK.leather, { tone: 0.4 });
    dame(p, 57, 44, 0.85, INK.cream, INK.black);
    p.paint(limb(60, 32, 1.3, 68, 36, 1.2), INK.cream, { tone: 0.6 });
    paving(p, 62, INK.stone, -1.5);
    p.place(1, 0, -24);
    simon(p, 34, 88, 1.05, { ink: INK.snow, epaulet: false, cape: true });
    p.place();
    p.paint(curve([[-4, 98], [-4, 86], [8, 82], [22, 90], [26, 98]]), INK.water, { tone: -1.2 });
    for (const x of [80, 90]) { person(p, x, 90, 0.9, INK.black, { hat: INK.black, tone: 0.6 }); p.paint(limb(x - 5, 78, 0.6, x - 11, 70, 0.4), INK.steel, { tone: 1 }); }
    return p;
  },
  // 막달레나강을 따라 내려가는 마지막 길
  emptyRoad() {
    const p = sky(INK.dawn, (y) => 0.2 + y / 32);
    sun(p, 30, 22, 8); ridge(p, INK.leaf, 38, 14, 4, -1);
    waves(p, INK.water, 38, -0.6); glitter(p, 30, 40);
    palm(p, 88, 48, 1, -0.8); palm(p, 12, 42, 0.7, -0.8);
    p.place(1, 0, -24);
    straw(p, 72, 76, 0.85, INK.leather); person(p, 34, 77, 0.85, INK.sand, { skin: INK.mahogany, face: true });
    simon(p, 52, 82, 1, { ink: INK.black, epaulet: false, tone: 0.6 });
    p.paint(curve([[14, 70], [22, 84], [48, 88], [76, 84], [88, 70], [74, 78], [26, 78]]), INK.leather, { tone: 0.2, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) });
    p.paint(curve([[56, 60], [74, 52], [88, 60], [86, 70], [84, 62], [72, 57], [60, 63], [58, 72]]), INK.sand, { tone: -0.2 });
    return p;
  },
  lastRoom() {
    const p = room({ wall: INK.sand, tone: -0.2 });
    windowOut(p, 62, 14, 20, 28, INK.water, 1.4); palm(p, 70, 42, 0.7); p.paint(flat(18, 18, 8, 2), INK.leather, { tone: 0.2 }).paint(flat(21, 14, 2, 14), INK.leather, { tone: 0.2 });
    p.place(1, 0, -26);
    bed(p, 46, 84);
    person(p, 74, 98, 1.05, INK.leather, { hat: INK.black, skin: INK.mahogany, face: true }); person(p, 20, 96, 1, INK.black, { hat: INK.silver, face: true });
    p.paint(ellipse(46, 92, 28, 2.4), INK.black, { tone: -0.6, edge: false });
    return p;
  },
  homeAgain() {
    const p = sky(INK.water, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 42, 20, 6, 0); church(p, 14, 64, 0.8); casa(p, 70, 64, 30, 34);
    paving(p, 64, INK.stone, 0.1);
    // 광장의 말 탄 동상
    p.paint(flat(34, 62, 28, 22), INK.stone, { tone: 0.5 }).paint(flat(30, 82, 36, 5, -0.2), INK.stone, { tone: 0.2 }).paint(flat(40, 68, 16, 8), INK.bronze, { tone: 0.6 });
    rider(p, 46, 62, 1.15, INK.bronze, INK.bronze);
    p.paint(limb(48, 45, 1.6, 62, 30, 1.2), INK.bronze, { tone: 0.6 }).paint(limb(62, 30, 1, 70, 16, 0.6), INK.bronze, { tone: 1 }).paint(ellipse(47, 36, 4, 4), INK.bronze, { tone: 0.6 });
    p.place(1, 0, -28);
    for (const [x, ink] of [[25, INK.rome], [31, INK.yellow], [68, INK.pompey]]) person(p, x, 92, 0.65, ink, { face: true });
    dame(p, 84, 92, 0.9, INK.leaf, INK.black); p.place(); petals(p, 8, 14, 4, 40);
    return p;
  },
};
