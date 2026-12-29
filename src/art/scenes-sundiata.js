import { camel, deer, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { elephant, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, glitter, ridge, starry, waves } from './scene-parts.js';
import { field, sun } from './scenes-hellas.js';
import { bristle, dusk, gloom } from './scenes-suleiman.js';
import { dust, goblet, smoke, tears } from './scenes-timur.js';

// 순디아타 편의 배경. 활처럼 휜 쇠막대, 뿌리째 뽑은 바오바브, 일곱 층 탑의 방, 땅에 꽂은 열두 자루의 창은 순자타 서사시에 나오는 장면이다.
// 진흙 벽돌에 나무 말뚝을 박은 집과 둥근 초가, 발라폰과 코라는 말리의 건축과 악기를 참고했고, 나머지 모습은 게임용 각색이다.

const M = INK.mahogany, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, H = INK.horse, D = INK.adobe;
const day = () => new Pixels().paint(FULL, INK.far, { tone: 0.9, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 5) - 0.5) * 1.3 });
const straw = (x, y) => (Math.floor(x * 1.2 + Math.sin(y * 0.5) * 2) % 4 === 0 ? -1 : 0.2);
const wound = (x, y) => (Math.floor(y * 1.3 + x * 0.5 + 60) % 3 === 0 ? -1 : 0.2);
export const moon = (p, x, y, r) => p.paint(ellipse(x, y, r, r), C, { tone: 2 });

// ---- 사람

// 옷에 그린 진흙 물감 무늬
const printed = (x, y, s, sit) => (p) => {
  for (const dy of sit ? [-13.4] : [-14.2, -7.2, -3.6]) for (let k = -2; k < 2; k += 1) p.line(C, 3, x + k * 1.7 * s, y + dy * s, x + (k + 0.5) * 1.7 * s, y + (dy - 1) * s, 0.36 * s).line(C, 3, x + (k + 0.5) * 1.7 * s, y + (dy - 1) * s, x + (k + 1) * 1.7 * s, y + dy * s, 0.36 * s);
};
// 머리에 쓴 것. hunter 두 귀가 솟은 사냥꾼 모자, dome 가죽 모자, turban 터번, cowry 조개껍질 모자, wrap 여인의 머릿수건
function cap(p, x, y, s, kind, ink = L, trim = G) {
  const at = (a, b) => [x + a * s, y + b * s];
  if (kind === 'hunter') p.paint(curve([at(-4.3, -21.4), at(-4.9, -25), at(-4.7, -29.4), at(-2, -26.8), at(0, -27.2), at(2, -26.8), at(4.7, -29.4), at(4.9, -25), at(4.3, -21.4), at(0, -22.6)]), ink, { tone: 0.5 });
  if (kind === 'dome' || kind === 'cowry') p.paint(curve([at(-4.3, -21.6), at(-4, -25.4), at(0, -28.2), at(4, -25.4), at(4.3, -21.6), at(0, -22.8)]), ink, { tone: 0.5 });
  if (kind === 'turban') p.paint(curve([at(-4.4, -21.4), at(-5.6, -24.6), at(-3, -28), at(1, -29), at(4.6, -27), at(5.4, -23.6), at(4.4, -21.4), at(0, -22.8)]), ink, { tone: 0.6, detail: wound });
  if (kind === 'wrap') p.paint(ellipse(...at(3.4, -28), 2.8 * s, 1.8 * s, -24), ink, { tone: 0.9 }).paint(curve([at(-4.2, -20.8), at(-4.7, -24.6), at(-1.6, -27.8), at(2.4, -27.6), at(4.7, -24.6), at(4.2, -20.8), at(0, -23.2)]), ink, { tone: 0.6, detail: wound });
  if (kind === 'hunter' || kind === 'dome') p.paint(limb(...at(-4.3, -21.9), 0.6 * s, ...at(4.3, -21.9), 0.6 * s), trim, { tone: 0.8 }).paint(ellipse(...at(0, -24.6), 0.8 * s, 0.9 * s), trim, { tone: 1.2 });
  if (kind === 'cowry') for (const [a, b] of [[-3, -23], [-1, -23.4], [1, -23.4], [3, -23], [-2, -25.6], [0, -26], [2, -25.6]]) p.paint(ellipse(...at(a, b), 0.62 * s, 0.8 * s), W, { tone: 1, edge: false });
}
// 만딩 사람. 짙은 갈색 살빛. on 모자 종류, band 모자 색, beard 수염 색
export function folk(p, x, y, s, ink = C, { on = null, band = null, trim = G, beard = null, long = 0.3, print = false, chain = false, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, ink, { skin: M, hat: INK.hair, robe: true, boots: L, ...(print && !more.back ? { wear: printed(x, y + dy, s, more.sit) } : {}), ...more });
  if (on) cap(p, x, y + dy, s, on, band ?? ink, trim);
  if (more.back) return;
  if (chain) for (const a of [-1.9, -0.7, 0.7, 1.9]) p.paint(ellipse(x + a * s, y + dy + (-14.6 + (Math.abs(a) < 1 ? 0.8 : 0)) * s, 0.62 * s, 0.7 * s), chain === true ? G : chain, { tone: 1, edge: false });
  if (beard) bristle(p, x, y + dy, s, beard, long);
}
export const lady = (p, x, y, s, ink, band = ink, more = {}) => {
  folk(p, x, y, s, ink, { on: 'wrap', band, print: true, chain: true, look: 0.6, ...more });
  const dy = more.sit ? 6.4 * s : 0;
  if (!more.back) for (const side of [-1, 1]) p.paint(ellipse(x + side * 3.7 * s, y + dy - 18.4 * s, 0.6 * s, 0.8 * s), G, { tone: 1.2, edge: false });
};
export const fighter = (p, x, y, s, ink = INK.mali, { on = 'hunter', metal = null, ...more } = {}) => folk(p, x, y, s, ink, { on, band: metal ?? ink, robe: false, legs: C, ...more });
// 진흙빛 옷에 사자 갈기를 두른 순디아타
function mane(p, x, y, s) {
  for (const [far, ink] of [[8, H], [6.4, INK.ginger]]) for (let k = 0; k <= 12; k += 1) {
    const a = Math.PI * (0.86 + (k / 12) * 1.28); const at = (r, t) => [x + Math.cos(a + t) * r * s, y - 21 * s + Math.sin(a + t) * r * s];
    p.paint(curve([at(3, -0.3), at(far * 0.8, -0.16), at(far + (k % 2) * 0.7, 0.04), at(far * 0.8, 0.16), at(3, 0.3)]), ink, { tone: 0.5 });
  }
}
function hero(p, x, y, s, { young = false, beard = true, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  if (!young) mane(p, x, y + dy, s);
  if (!young && !more.back && !more.sit) p.paint(curve([[x - 3.4 * s, y - 16.6 * s], [x - 7 * s, y - 8 * s], [x - 6.4 * s, y - 2 * s], [x + 6.4 * s, y - 2 * s], [x + 7 * s, y - 8 * s], [x + 3.4 * s, y - 16.6 * s]]), INK.redturban, { tone: -0.2 });
  folk(p, x, y, s, young ? INK.mali : H, { on: 'hunter', band: INK.mali, print: true, chain: true, beard: !young && beard ? INK.hair : null, long: 0.1, ...more });
}
const boy = (p, x, y, s, more = {}) => person(p, x, y, s, INK.mali, { skin: M, hat: INK.hair, robe: false, legs: C, boots: M, ...more });
// 등이 굽은 소골론
const sogolon = (p, x, y, s, more = {}) => { p.paint(ellipse(x - 4.4 * s, y - (more.sit ? 7 : 13.4) * s, 3.6 * s, 4 * s), INK.leaf, { tone: -0.2 }); lady(p, x, y, s, INK.leaf, INK.leaf, more); };
const griot = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.night, { on: 'hunter', band: INK.night, chain: INK.mali, beard: INK.silver, long: 0.7, ...more });
const balla = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.mali, { on: 'hunter', band: C, trim: R, print: true, beard: INK.hair, long: 0.2, ...more });
// 머리가 크고 땅딸막한 파콜리
const fakoli = (p, x, y, s, more = {}) => { fighter(p, x, y, s, B, { on: 'dome', metal: I, trim: INK.mali, beard: INK.hair, long: 0.4, legs: INK.sosso, stride: 1.4, ...more }); };
// 검은 관과 검은 옷의 수마오로
function soumaoro(p, x, y, s, more = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  if (!more.sit) p.paint(curve([[x - 3.4 * s, y - 17 * s], [x - 8 * s, y - 8 * s], [x - 7.6 * s, y - 1 * s], [x + 7.6 * s, y - 1 * s], [x + 8 * s, y - 8 * s], [x + 3.4 * s, y - 17 * s]]), INK.sosso, { tone: -0.6 });
  for (let k = -4; k <= 4; k += 1) p.paint(limb(x + k * 0.9 * s, y + dy - 24 * s, 0.9 * s, x + k * 1.6 * s, y + dy - (31 - Math.abs(k) * 0.7) * s, 0.3 * s), B, { tone: 0.9 });
  folk(p, x, y, s, B, { beard: INK.hair, long: 1, chain: C, ...more });
  p.paint(limb(x - 4 * s, y + dy - 22.4 * s, 0.9 * s, x + 4 * s, y + dy - 22.4 * s, 0.9 * s), INK.sosso, { tone: 0.8 }).paint(ellipse(x, y + dy - 24 * s, 1.5 * s, 1.6 * s), C, { tone: 1 });
}
const mount = (p, x, y, s, ink, coat, more = {}) => rider(p, x, y, s, ink, coat, { skin: M, hat: INK.hair, saddle: ink, ...more });

// ---- 나무와 집

// 굵은 몸통에 짧은 가지를 단 바오바브
export function baobab(p, x, y, s, { leaf = INK.leaf, roots = false, tone = 0 } = {}) {
  if (leaf) for (const [a, b, r] of [[-17, -39, 7], [-7, -45, 8], [6, -46, 8], [17, -39, 7], [0, -39, 7]]) p.paint(ellipse(x + a * s, y + b * s, r * 1.3 * s, r * 0.66 * s), leaf, { tone: tone + 0.1, detail: (c, d) => (cloud(c, d, 3, 7) - 0.5) * 2.6 });
  for (const [a, b, c, d, w] of [[-3, -26, -17, -37, 2], [-1, -28, -6, -43, 1.9], [2, -28, 7, -44, 1.9], [4, -26, 18, -37, 2], [-11, -33, -20, -34, 0.9], [12, -33, 22, -35, 0.9]]) p.paint(limb(x + a * s, y + b * s, w * s, x + c * s, y + d * s, w * 0.45 * s), H, { tone: tone + 0.2 });
  p.paint(curve([[x - 8 * s, y], [x - 6.6 * s, y - 8 * s], [x - 7 * s, y - 18 * s], [x - 5 * s, y - 29 * s], [x, y - 31 * s], [x + 5 * s, y - 29 * s], [x + 7 * s, y - 18 * s], [x + 6.6 * s, y - 8 * s], [x + 8 * s, y]]), H, { tone: tone + 0.2, detail: (a) => (Math.floor((a - x) / s * 0.9 + 40) % 4 === 0 ? -0.8 : 0.15) });
  if (roots) for (const [a, b] of [[-11, 6], [-5, 9], [0, 11], [6, 9], [11, 5]]) p.paint(limb(x + a * 0.5 * s, y - 1 * s, 1.5 * s, x + a * s, y + b * s, 0.4 * s), H, { tone: tone - 0.2 });
  if (leaf) for (const [a, b, r] of [[-12, -43, 5], [2, -50, 6], [12, -44, 5]]) p.paint(ellipse(x + a * s, y + b * s, r * 1.4 * s, r * 0.6 * s), leaf, { tone: tone + 0.7, detail: (c, d) => (cloud(c, d, 3, 9) - 0.5) * 2.4 });
}
// 우산처럼 퍼진 아카시아
export const acacia = (p, x, y, s, tone = 0) => {
  p.paint(limb(x, y, 1.1 * s, x + 1 * s, y - 12 * s, 0.8 * s), L, { tone }).paint(limb(x + 1 * s, y - 11 * s, 0.7 * s, x - 7 * s, y - 18 * s, 0.4 * s), L, { tone }).paint(limb(x + 1 * s, y - 11 * s, 0.7 * s, x + 9 * s, y - 18 * s, 0.4 * s), L, { tone });
  p.paint(curve([[x - 15 * s, y - 17 * s], [x - 9 * s, y - 21 * s], [x + 1 * s, y - 23 * s], [x + 11 * s, y - 21 * s], [x + 16 * s, y - 17 * s], [x, y - 16 * s]]), INK.leaf, { tone: tone + 0.2, detail: (a, b) => (cloud(a, b, 3, 4) - 0.5) * 2.4 });
};
// 진흙 벽에 짚을 인 둥근 집
export function hut(p, x, y, s, { tone = 0, door = true, burnt = false } = {}) {
  p.paint(shape([[x - 9 * s, y - 13 * s], [x + 9 * s, y - 13 * s], [x + 9.4 * s, y], [x - 9.4 * s, y]], { round: 0.1 }), D, { tone: tone + 0.2 - (burnt ? 1.4 : 0), detail: (a, b) => (cloud(a, b, 4, 3) - 0.5) * 1.4 - (a - x) / (16 * s) });
  if (door) p.paint(curve([[x - 2.8 * s, y], [x - 2.8 * s, y - 8 * s], [x, y - 9.6 * s], [x + 2.8 * s, y - 8 * s], [x + 2.8 * s, y]]), B, { tone: 0.2 });
  if (burnt) { for (const [a, b] of [[-9, -19], [-4, -24], [2, -26], [7, -20]]) p.paint(limb(x + a * s, y - 12 * s, 0.7 * s, x + b * 0 + (a * 0.4) * s, y + b * s, 0.5 * s), B, { tone: 0.6 }); return; }
  p.paint(curve([[x - 13 * s, y - 11 * s], [x - 6 * s, y - 20 * s], [x, y - 28 * s], [x + 6 * s, y - 20 * s], [x + 13 * s, y - 11 * s], [x, y - 9.6 * s]], { round: 0.3 }), INK.bamboo, { tone: tone + 0.1, detail: straw }).paint(ellipse(x, y - 28 * s, 1.8 * s, 1.6 * s), INK.bamboo, { tone: tone + 0.7 });
}
// 나무 말뚝이 줄지어 나온 진흙 궁전과 탑. floors 층수
export function mudTower(p, x, y, w, floors, { step = 8, tone = 0.1, lit = false, ink = D } = {}) {
  for (let k = 0; k < floors; k += 1) {
    const [half, top] = [w * (1 - k * 0.085) / 2, y - (k + 1) * step];
    p.paint(flat(x - half, top, half * 2, step + 0.6), ink, { tone: tone + 0.15, detail: (a, b) => (cloud(a, b, 4, 5) - 0.5) * 1.1 - (a - x) / (w * 0.7) });
    for (let a = -half + 2.4; a < half - 1; a += 4) p.paint(limb(x + a, top + 1.8, 0.6, x + a - 1.2, top + 2.4, 0.5), L, { tone: tone + 0.6 });
    if (k > 0) for (const a of half > 7 ? [-half * 0.5, half * 0.5] : [0]) p.paint(flat(x + a - 1, top + 3.8, 2, 3), lit ? INK.dawn : B, { tone: lit ? 2 : 0.2 });
  }
  const [half, top] = [w * (1 - (floors - 1) * 0.085) / 2, y - floors * step];
  for (const a of [-half + 1.6, 0, half - 1.6]) p.paint(curve([[x + a - 1.8, top + 1], [x + a - 1.4, top - 3], [x + a, top - 6], [x + a + 1.4, top - 3], [x + a + 1.8, top + 1]]), ink, { tone: tone + 0.4 }).paint(ellipse(x + a, top - 6.4, 0.9, 1.1), W, { tone: 0.8 });
}
export const mudWall = (p, y, h, { tone = 0, from = 0, to = SIZE, ink = D } = {}) => {
  p.paint(flat(from, y - h, to - from, h), ink, { tone, detail: (a, b) => (cloud(a * 0.7, b, 6, 5) - 0.5) * 1.6 });
  for (let x = from + 6; x < to; x += 14) p.paint(curve([[x - 4, y], [x - 3.4, y - h - 1], [x, y - h - 6], [x + 3.4, y - h - 1], [x + 4, y]]), ink, { tone: tone + 0.4 }).paint(ellipse(x, y - h - 6, 0.9, 1.1), W, { tone: 0.6 });
  for (let x = from + 2; x < to; x += 7) p.paint(limb(x, y - h * 0.62, 0.6, x - 1.2, y - h * 0.62 + 0.8, 0.5), L, { tone: 0.6 });
};
// 진흙 방. (gx, gy)가 가장 밝다
export function room(gx, gy, { low = 60, glow = 30, tone = 0, windows = true, hang = null, floor = D } = {}) {
  const p = new Pixels(); const near = (x, y, k = 1) => 1.3 - Math.hypot(x - gx, (y - gy) * k) / glow + tone;
  p.paint(flat(0, 0, SIZE, low), D, { tone: -0.5, detail: (x, y) => near(x, y) + (cloud(x, y, 6, 3) - 0.5) * 0.9 });
  if (windows) for (const x of [14, 82]) p.paint(shape([[x, 14], [x + 4.4, 20], [x + 4.4, 30], [x - 4.4, 30], [x - 4.4, 20]], { round: 0.2 }), tone < -0.3 ? INK.night : INK.far, { tone: 1 });
  for (let x = 5; x < 96; x += 12) p.paint(limb(x, 5, 1.6, x, 9, 1.6), L, { tone: 0.2 + near(x, 6) * 0.5 });
  p.paint(flat(0, 0, SIZE, 4), L, { tone: -0.4, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.8 : 0.1) });
  if (hang) for (let x = 24; x <= 64; x += 1) p.dot(hang, 2 + (Math.floor(x + 0) % 6 < 3 ? 1 : 0), x, 12, 1, 26 - Math.abs(x - 44) % 6);
  p.paint(flat(0, low, SIZE, SIZE - low), floor, { tone: -0.9, detail: (x, y) => near(x, y, 0.8) + (cloud(x * 0.6, y * 2, 8, 6) - 0.5) * 0.9 });
  return p;
}
export const mat = (p, x, y, w, h, ink = R) => p.paint(shape([[x - w * 0.86, y], [x + w * 0.86, y], [x + w, y + h], [x - w, y + h]], { round: 0 }), ink, { tone: 0.1, detail: (a, b) => (Math.floor(b - y) % 5 === 0 ? 1.4 : (Math.floor(a + Math.abs(((b - y) % 5) - 2.5) * 1.4) % 6 === 0 ? 1 : 0)) });
// 돋을새김한 걸상
export const stool = (p, x, y, s = 1, ink = H) => p.paint(curve([[x - 9 * s, y - 9 * s], [x, y - 7 * s], [x + 9 * s, y - 9 * s], [x + 8 * s, y - 5.4 * s], [x - 8 * s, y - 5.4 * s]]), ink, { tone: 0.8 }).paint(flat(x - 5 * s, y - 6 * s, 3 * s, 5 * s), ink, { tone: 0.2 }).paint(flat(x + 2 * s, y - 6 * s, 3 * s, 5 * s), ink, { tone: 0.2 }).paint(flat(x - 8 * s, y - 1.6 * s, 16 * s, 2 * s), ink, { tone: 0.6 });
// 발라폰: 나무 건반 밑에 조롱박이 달렸다
function balafon(p, x, y, s, { hands = false } = {}) {
  for (const side of [-1, 1]) p.paint(limb(x + side * 13 * s, y, 0.8 * s, x + side * 12 * s, y - 9 * s, 0.8 * s), L, { tone: 0.4 });
  for (let k = 0; k < 7; k += 1) p.paint(ellipse(x + (k - 3) * 3.7 * s, y - 4 * s, (2.2 - k * 0.12) * s, (2.7 - k * 0.12) * s), INK.ginger, { tone: 0.4 });
  p.paint(limb(x - 13.6 * s, y - 8 * s, 0.7 * s, x + 13.6 * s, y - 8 * s, 0.7 * s), L, { tone: 0.2 });
  for (let k = 0; k < 12; k += 1) p.paint(shape([[x + (k - 5.9) * 2.25 * s, y - 11 * s], [x + (k - 5.1) * 2.25 * s, y - 11 * s], [x + (k - 5.05) * 2.3 * s, y - 6.4 * s], [x + (k - 5.95) * 2.3 * s, y - 6.4 * s]], { round: 0 }), H, { tone: 1.2 - (k % 2) * 0.3, edge: false });
  if (hands) for (const [a, b] of [[-5, -2], [5, 2]]) p.paint(limb(x + a * s, y - 17 * s, 0.4 * s, x + (a + b) * s, y - 11.4 * s, 0.4 * s), INK.bamboo, { tone: 0.8 }).paint(ellipse(x + (a + b) * s, y - 11.4 * s, 1 * s, 0.9 * s), B, { tone: 0.9 });
}
// 코라: 조롱박에 긴 목을 단 현악기
const kora = (p, x, y, s) => { p.paint(limb(x, y - 2 * s, 0.8 * s, x + 6 * s, y - 25 * s, 0.7 * s), H, { tone: 0.8 }).paint(ellipse(x, y - 4 * s, 5.4 * s, 5.2 * s), INK.ginger, { tone: 0.5 }).paint(ellipse(x + 0.6 * s, y - 4.6 * s, 4 * s, 4 * s), C, { tone: 0.7 }); for (const a of [-1, 0, 1]) p.line(W, 3, x + a * s, y - 4 * s, x + (5.6 + a * 0.3) * s, y - 23 * s, 0.35 * s); };
export const djembe = (p, x, y, s) => p.paint(curve([[x - 3 * s, y], [x - 1.6 * s, y - 5 * s], [x - 4 * s, y - 11 * s], [x + 4 * s, y - 11 * s], [x + 1.6 * s, y - 5 * s], [x + 3 * s, y]]), H, { tone: 0.6 }).paint(ellipse(x, y - 11 * s, 4 * s, 1.4 * s), C, { tone: 1 });
export const pot = (p, x, y, s, ink = INK.ginger) => p.paint(curve([[x - 3 * s, y], [x - 5 * s, y - 5 * s], [x - 2.4 * s, y - 9 * s], [x - 3 * s, y - 11 * s], [x + 3 * s, y - 11 * s], [x + 2.4 * s, y - 9 * s], [x + 5 * s, y - 5 * s], [x + 3 * s, y]]), ink, { tone: 0.4, detail: (a, b) => (Math.floor((b - y) / s + 30) === 25 ? 1.6 : 0) });
export const basket = (p, x, y, s, fill = INK.leaf) => { for (const [a, b] of [[-3, -5], [0, -6.4], [3, -5]]) p.paint(ellipse(x + a * s, y + b * s, 2.4 * s, 2 * s), fill, { tone: 0.7 }); p.paint(curve([[x - 5.4 * s, y - 5 * s], [x + 5.4 * s, y - 5 * s], [x + 4 * s, y], [x - 4 * s, y]]), INK.bamboo, { tone: 0.3, detail: (a, b) => ((Math.floor(a) + Math.floor(b)) % 2 ? -0.7 : 0.3) }); };
export const pike = (p, x, y, h, ink = null) => { p.paint(limb(x, y, 0.55, x, y - h, 0.55), L, { tone: 0.8 }).paint(shape([[x, y - h - 6], [x + 1.6, y - h - 2], [x, y - h + 1], [x - 1.6, y - h - 2]], { round: 0.6 }), INK.steel, { tone: 0.9 }); if (ink) p.paint(shape([[x + 0.6, y - h + 1], [x + 7, y - h + 2.6], [x + 0.6, y - h + 6]], { round: 0.2 }), ink, { tone: 0.8 }); };
const skull = (p, x, y, s) => p.paint(ellipse(x, y - 2 * s, 2.1 * s, 2 * s), C, { tone: 0.8 }).paint(flat(x - 1.1 * s, y - 0.8 * s, 2.2 * s, 1.4 * s), C, { tone: 0.5 }).paint(ellipse(x - 0.8 * s, y - 2 * s, 0.55 * s, 0.6 * s), B, { tone: 0, edge: false }).paint(ellipse(x + 0.8 * s, y - 2 * s, 0.55 * s, 0.6 * s), B, { tone: 0, edge: false });
const owl = (p, x, y, s, { wings = false, dead = false } = {}) => {
  if (wings) for (const side of [-1, 1]) p.paint(curve([[x + side * 1.4 * s, y - 6 * s], [x + side * 9 * s, y - 11 * s], [x + side * 13 * s, y - 6 * s], [x + side * 7 * s, y - 4.4 * s], [x + side * 1.4 * s, y - 2 * s]]), H, { tone: 0.6, detail: (a) => (Math.floor(a) % 3 === 0 ? -0.8 : 0.2) });
  p.paint(ellipse(x, y - 4 * s, dead ? 4.6 * s : 2.8 * s, dead ? 2.6 * s : 4.4 * s), H, { tone: 0.4 });
  for (const side of [-1, 1]) p.paint(ellipse(x + (dead ? 3 : 0) * s + side * 1.1 * s, y - 6.4 * s + (dead ? 2.6 * s : 0), 1 * s, 1 * s), dead ? C : INK.yellow, { tone: dead ? 0 : 1.6 }).paint(ellipse(x + (dead ? 3 : 0) * s + side * 1.1 * s, y - 6.4 * s + (dead ? 2.6 * s : 0), 0.4 * s, 0.4 * s), B, { tone: -2, edge: false });
};
export const pirogue = (p, x, y, s, tone = 0.2) => p.paint(curve([[x - 18 * s, y - 5 * s], [x - 10 * s, y - 1.6 * s], [x + 10 * s, y - 1.6 * s], [x + 18 * s, y - 5 * s], [x + 11 * s, y + 2 * s], [x - 11 * s, y + 2 * s]]), H, { tone, detail: (a) => (Math.floor((a - x) / s + 40) % 6 === 0 ? 1 : 0) });
export const reeds = (p, xs, y, h) => { for (const [i, x] of xs.entries()) p.paint(limb(x, y, 0.5, x + (i % 2 ? 2 : -1.4), y - h - (i % 3) * 2, 0.3), INK.leaf, { tone: 0.4 }); };
const cock = (p, x, y, s) => {
  p.paint(curve([[x - 4 * s, y - 8 * s], [x - 9 * s, y - 14 * s], [x - 11 * s, y - 9 * s], [x - 8 * s, y - 4 * s], [x - 3 * s, y - 4 * s]]), W, { tone: 0.2, detail: (a) => (Math.floor(a) % 2 ? -0.6 : 0.3) }).paint(ellipse(x, y - 6.4 * s, 5.4 * s, 4 * s), W, { tone: 0.9 }).paint(curve([[x + 2 * s, y - 8 * s], [x + 3.4 * s, y - 14 * s], [x + 6.6 * s, y - 14 * s], [x + 5.6 * s, y - 6 * s]]), W, { tone: 1.1 });
  p.paint(curve([[x + 3 * s, y - 14 * s], [x + 4 * s, y - 17.4 * s], [x + 5 * s, y - 15.6 * s], [x + 6.2 * s, y - 17 * s], [x + 6.8 * s, y - 13.6 * s]]), R, { tone: 1 }).paint(shape([[x + 7 * s, y - 13.4 * s], [x + 9.4 * s, y - 12.4 * s], [x + 7 * s, y - 11.6 * s]], { round: 0.1 }), INK.yellow, { tone: 1 }).paint(ellipse(x + 6.6 * s, y - 10.4 * s, 0.9 * s, 1.5 * s), R, { tone: 0.8 }).paint(ellipse(x + 5.6 * s, y - 13 * s, 0.5 * s, 0.5 * s), B, { tone: -2, edge: false });
  for (const a of [-1.4, 1.8]) p.paint(limb(x + a * s, y - 3 * s, 0.5 * s, x + a * s, y, 0.5 * s), INK.yellow, { tone: 0.8 }).paint(limb(x + (a - 1.6) * s, y - 1.4 * s, 0.4 * s, x + a * s, y - 1.8 * s, 0.4 * s), C, { tone: 1.2 });
};
export const crowd = (p, xs, y, s, inks, more = {}) => xs.forEach((x, i) => folk(p, x, y + (i % 2) * 1.6 * s, s, inks[i % inks.length], { on: ['wrap', 'hunter', null, 'turban'][i % 4], ...more }));
export const savanna = (p, top, tone = -0.1) => field(p, top, INK.sand, tone);

export const SUNDIATA = {
  // 모닥불 앞에서 코라를 타는 그리오, 둘러앉은 아이들
  sdGriot() {
    const p = starry(); moon(p, 78, 14, 6); ridge(p, INK.night, 50, 10, 3, -0.6); field(p, 52, L, -1.1);
    hut(p, 14, 56, 0.9, { tone: -1.2 }); hut(p, 86, 55, 0.8, { tone: -1.2 }); baobab(p, 46, 56, 0.9, { tone: -1.4 });
    p.paint(ellipse(56, 78, 34, 13), L, { tone: 0.2, edge: false, detail: (x, y) => 0.8 - Math.hypot(x - 56, (y - 78) * 2.4) / 26 });
    griot(p, 32, 76, 1.65, { sit: true, left: [-1, -9], right: [4, -12], look: 0.8 }); kora(p, 35, 80, 1.15);
    fire(p, 60, 80, 1.1);
    for (const [x, y, ink] of [[82, 78, INK.water], [88, 88, R], [72, 95, INK.leaf], [50, 96, INK.nations]]) folk(p, x, y - 7, 1.15, ink, { sit: true, look: -0.8, on: x === 88 ? 'wrap' : null });
    balafon(p, 16, 94, 0.9);
    return p;
  },
  // 케이폭나무 아래 던진 조개껍질 열두 개
  sdShells() {
    const p = day(); ridge(p, INK.sand, 46, 8, 5, -0.2); savanna(p, 48);
    hut(p, 84, 56, 0.85); hut(p, 64, 52, 0.6, { tone: 0.2 });
    p.paint(limb(24, 62, 5, 26, 14, 4), H, { tone: 0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0.1) }); for (const side of [-1, 1]) p.paint(curve([[25 + side * 3, 40], [25 + side * 14, 64], [25 + side * 3, 64]]), H, { tone: side < 0 ? 0.4 : 0 });
    for (const [x, y, r] of [[8, 12, 14], [28, 6, 18], [48, 12, 14], [18, 20, 11], [40, 20, 10]]) p.paint(ellipse(x, y, r, r * 0.55), INK.leaf, { tone: 0.2, detail: (a, b) => (cloud(a, b, 3, 7) - 0.5) * 2.6 });
    mat(p, 30, 66, 20, 14); stool(p, 28, 76, 1.2); folk(p, 28, 72, 1.6, INK.mali, { sit: true, on: 'hunter', band: W, beard: I, chain: true, long: 0.4, look: 0.8 });
    lady(p, 7, 78, 1.35, INK.crown, INK.crown, { look: 0.8, pose: 'fold' });
    kneeler(p, 74, 92, 1.7, H, { side: -1, skin: M, hat: H });
    for (let i = 0; i < 12; i += 1) p.paint(ellipse(42 + (i % 6) * 3.4 + (noise(i, 1, 3) - 0.5) * 3, 86 + Math.floor(i / 6) * 4 + noise(i, 2, 3) * 2.4, 1.5, 1.1), W, { tone: 1 }).dot(L, 0, 42 + (i % 6) * 3.4 + (noise(i, 1, 3) - 0.5) * 3 - 0.6, 86 + Math.floor(i / 6) * 4 + noise(i, 2, 3) * 2.4, 1.2, 0.4);
    p.paint(curve([[84, 92], [90, 82], [95, 84], [92, 92], [88, 95]]), INK.jujube, { tone: 0.5 }).paint(limb(90, 84, 0.9, 94, 76, 0.8), C, { tone: 0.8 });
    return p;
  },
  // 강가의 노파와 뒤에 비친 커다란 들소 그림자
  sdBuffalo() {
    const p = dusk(); sun(p, 30, 20, 7); ridge(p, L, 46, 12, 4, -0.7); acacia(p, 12, 50, 1.2, -0.5);
    // 언덕만 한 들소: 어깨 혹, 처진 머리, 이마에서 갈라져 휘어 오른 두 뿔
    p.paint(curve([[26, 64], [24, 44], [32, 30], [46, 24], [58, 18], [68, 24], [72, 40], [68, 66]]), H, { tone: -1.5, detail: (x, y) => (cloud(x, y, 4, 6) - 0.5) * 0.9 });
    p.paint(curve([[62, 30], [58, 24], [52, 26], [48, 20], [51, 10], [54, 17], [60, 17], [68, 23], [76, 23], [84, 17], [90, 17], [93, 10], [96, 20], [92, 26], [86, 24], [80, 30]]), INK.stone, { tone: -0.9 });
    p.paint(curve([[60, 30], [72, 25], [84, 30], [82, 42], [79, 52], [72, 56], [65, 52], [62, 42]]), H, { tone: -1.1 }); for (const side of [-1, 1]) p.paint(ellipse(72 + side * 14, 33, 5, 2.4, side * 24), H, { tone: -1.4 }).paint(ellipse(72 + side * 6, 37, 1.7, 1.3), R, { tone: 2.2 }).paint(ellipse(72 + side * 2.6, 51, 1.2, 0.9), B, { tone: 0 });
    savanna(p, 56, -0.7); waves(p, INK.water, 84, 0); reeds(p, [2, 6, 10, 88, 92], 88, 12);
    folk(p, 50, 84, 1.7, INK.stone, { hat: INK.silver, look: -0.8, right: [6, -12] }); p.paint(limb(60, 84, 0.9, 60.6, 60, 0.8), L, { tone: 0.6 });
    folk(p, 24, 86, 1.65, L, { on: 'hunter', band: L, robe: false, legs: C, look: 0.8, right: [8, -12] }); p.paint(ellipse(38, 65, 3.4, 1.8), INK.ginger, { tone: 0.8 }).paint(ellipse(38, 64, 2.6, 1), C, { tone: 1 });
    folk(p, 10, 90, 1.6, H, { on: 'hunter', band: H, robe: false, legs: INK.sand, look: 0.8 });
    return p;
  },
  // 손과 무릎으로 기는 아이, 뛰노는 아이들
  sdCrawl() {
    const p = day(); savanna(p, 42); hut(p, 18, 52, 1.05); hut(p, 46, 48, 0.75, { tone: 0.2 }); acacia(p, 86, 50, 1.1);
    boy(p, 58, 64, 0.95, { stride: 2.2, look: -0.8, left: [-6, -17], right: [6, -13] }); person(p, 73, 66, 0.95, INK.crown, { skin: M, hat: INK.hair, robe: false, legs: C, boots: M, stride: 2.2, look: -0.8, left: [-7, -14], right: [5, -18] });
    lady(p, 84, 88, 1.6, INK.crown, INK.crown, { look: -0.8, pose: 'hip' }); sogolon(p, 14, 90, 1.6, { look: 0.8, pose: 'fold' });
    // 기는 순디아타
    p.paint(limb(36, 88, 2.1, 38, 94, 1.6), M, { tone: 0.2 }).paint(limb(38, 94, 1.4, 31, 94.4, 1.4), M, { tone: 0.4 }).paint(limb(54, 84, 1.9, 58, 93, 1.5), M, { tone: 0.1 });
    p.paint(curve([[33, 88], [34, 80], [44, 78], [54, 78], [57, 84], [53, 88], [42, 90]]), INK.mali, { tone: 0.4 });
    p.paint(limb(40, 87, 2.4, 44, 94, 1.8), M, { tone: 0.5 }).paint(limb(44, 94, 1.5, 37, 95, 1.5), M, { tone: 0.6 }).paint(limb(52, 84, 2, 50, 93, 1.6), M, { tone: 0.5 }).paint(ellipse(50.6, 94, 2.4, 1.2), M, { tone: 0.8 }).paint(ellipse(59, 93.8, 2.4, 1.2), M, { tone: 0.6 });
    p.paint(ellipse(59, 74, 6, 6.6), M, { tone: 0.8 }).paint(curve([[53, 76], [52, 69], [57, 66], [63, 67], [65, 72], [59, 71], [55, 73]]), INK.hair, { tone: 0.5 }).paint(ellipse(54, 75.6, 1.1, 1.7), M, { tone: 0.2 });
    for (const x of [59.4, 63.2]) p.paint(ellipse(x, 74.8, 1.1, 0.9), W, { tone: 1.6, edge: false }).paint(ellipse(x + 0.2, 74.9, 0.6, 0.8), B, { tone: -2, edge: false }); p.line(B, 1, 60, 78.4, 63, 78.2, 0.5);
    return p;
  },
  // 문 앞에서 우는 소골론과 고개를 든 아이
  sdLeaf() {
    const p = dusk(); savanna(p, 54, -0.4); hut(p, 26, 72, 1.95, { tone: -0.2 }); baobab(p, 84, 60, 0.85, { tone: -0.5 });
    sogolon(p, 48, 78, 1.75, { sit: true, look: 0.8, left: [-1.4, -12.6], right: [1.8, -12.6] }); tears(p, 48, 89, 1.75);
    boy(p, 76, 80, 1.4, { sit: true, look: -0.8, left: [-6.4, -13] });
    basket(p, 24, 92, 1.1, INK.leaf); p.paint(ellipse(62, 93, 5, 2.4), INK.ginger, { tone: 0.6 }).paint(ellipse(62, 92.2, 4, 1.5), C, { tone: 0.6 });
    for (const [x, y] of [[34, 91], [38, 94], [15, 94]]) p.paint(ellipse(x, y, 2.4, 1.1, 20), INK.leaf, { tone: 0.7 });
    return p;
  },
  // 활처럼 휜 쇠막대를 짚고 일어서는 아이
  sdIronBar() {
    const p = day(); sun(p, 50, 26, 13); for (let k = 0; k < 14; k += 1) { const a = (k / 14) * Math.PI * 2; p.paint(limb(50 + Math.cos(a) * 17, 26 + Math.sin(a) * 17, 1, 50 + Math.cos(a) * 24, 26 + Math.sin(a) * 24, 0.4), INK.dawn, { tone: 2.2, edge: false }); }
    ridge(p, INK.sand, 52, 8, 6, 0); savanna(p, 54); hut(p, 10, 58, 0.9); hut(p, 88, 58, 0.9);
    folk(p, 14, 88, 1.6, L, { robe: false, legs: C, hat: M, beard: I, long: 0.5, look: 0.8, pose: 'hip' }); balla(p, 84, 88, 1.55, { look: -0.8, left: [-7, -20], right: [6.4, -21] }); sogolon(p, 70, 80, 1.3, { look: -0.8, left: [-1.4, -14], right: [1.4, -14] });
    boy(p, 46, 91, 1.75, { stride: 1.7, look: 0.4, left: [-7.6, -13], right: [7.6, -13] });
    p.paint(curve([[17, 96], [22, 80], [33, 69], [46, 65], [59, 69], [70, 80], [75, 96], [71, 96], [67, 83], [57, 72.6], [46, 68.6], [35, 72.6], [25, 83], [21, 96]], { round: 0.6 }), I, { tone: 0.9 });
    for (const x of [32.6, 59.4]) p.paint(ellipse(x, 69.6, 2.2, 2), M, { tone: 0.9 });
    for (const [x, y] of [[36, 50], [57, 52], [38, 58]]) p.paint(ellipse(x, y, 0.8, 1.3), INK.far, { tone: 2, edge: false });
    return p;
  },
  // 푸성귀를 자루에 채워 주는 소년과 아홉 할머니
  sdWitches() {
    const p = day(); savanna(p, 40); acacia(p, 12, 44, 1.2); hut(p, 84, 46, 0.8);
    for (let r = 0; r < 4; r += 1) { p.paint(flat(0, 50 + r * 11, SIZE, 5), L, { tone: 0.1, detail: (x, y) => (cloud(x, y, 4, 3) - 0.5) * 1.4 }); for (let x = 4 + (r % 2) * 4; x < 96; x += 9) p.paint(ellipse(x, 49 + r * 11, 3, 2.4), INK.leaf, { tone: 0.6, detail: (a, b) => (cloud(a, b, 2, 5) - 0.5) * 2 }); }
    for (const [i, [x, y]] of [[58, 60], [68, 58], [78, 60], [88, 58], [63, 74], [75, 76], [89, 75], [84, 93], [66, 93]].entries()) lady(p, x, y, i < 4 ? 1 : i < 7 ? 1.15 : 1.3, [INK.night, H, INK.nations][i % 3], [INK.night, H, INK.nations][i % 3], { look: -0.8, pose: 'fold', print: false });
    boy(p, 32, 91, 1.65, { look: 0.8, right: [7, -12], left: [5, -9.4] }); p.paint(curve([[40, 88], [39, 76], [43, 71], [49, 71], [53, 76], [52, 88], [46, 91]]), INK.sand, { tone: 0.4, detail: straw }); for (const [x, y] of [[42, 70], [46, 68], [50, 70]]) p.paint(ellipse(x, y, 2.6, 2), INK.leaf, { tone: 0.8 });
    boy(p, 12, 90, 1.45, { look: 0.8, spear: true });
    return p;
  },
  // 형의 자리 앞에 선 소년, 끌려가는 그리오
  sdStolen() {
    const p = room(48, 34); mat(p, 50, 62, 22, 32); stool(p, 60, 72, 1.5, G);
    folk(p, 60, 66, 1.6, INK.crown, { sit: true, on: 'hunter', band: INK.crown, chain: true, look: -0.8, left: [-8, -13] }); lady(p, 84, 80, 1.55, INK.crown, INK.crown, { look: -0.8, right: [2, -12] });
    balla(p, 18, 66, 1.25, { back: false, look: 0.8 }); fighter(p, 6, 70, 1.3, C, { on: 'dome', metal: L, spear: true, look: 0.8 });
    boy(p, 42, 93, 1.75, { look: 0.8, right: [7.4, -14], stride: 1.3 });
    return p;
  },
  // 칼이 걸린 왕의 방, 놀이판을 사이에 둔 두 사람
  sdWori() {
    const p = room(48, 62, { low: 58, glow: 34, tone: -0.5 });
    for (let k = 0; k < 6; k += 1) p.paint(limb(24 + k * 9.6, 14, 1.2, 25 + k * 9.6, 38, 0.8), INK.steel, { tone: 0.8 }).paint(limb(22 + k * 9.6, 15, 0.8, 27 + k * 9.6, 14.6, 0.8), G, { tone: 1 }).paint(limb(24 + k * 9.6, 9, 0.9, 24 + k * 9.6, 14, 0.9), L, { tone: 0.7 });
    mat(p, 48, 72, 40, 22, INK.nations);
    folk(p, 20, 74, 1.75, INK.nations, { sit: true, on: 'cowry', band: B, chain: true, beard: INK.hair, look: 0.8, right: [7, -9], long: 0.4 }); hero(p, 76, 74, 1.7, { young: true, sit: true, look: -0.8, left: [-7, -9] });
    folk(p, 90, 62, 1.2, INK.mali, { on: 'hunter', look: -0.8, robe: false, legs: C });
    p.paint(shape([[34, 82], [62, 82], [65, 91], [31, 91]], { round: 0.2 }), H, { tone: 0.7 }); for (let r = 0; r < 2; r += 1) for (let k = 0; k < 6; k += 1) p.paint(ellipse(36 + k * 4.8 + (r ? -0.4 + k * 0.1 : 0), 84.4 + r * 4, 1.8, 1.3), H, { tone: -0.9 }).dot(W, 3, 35.6 + k * 4.8, 84 + r * 4, 0.9, 0.7);
    p.paint(limb(48, 70, 0.9, 48, 64, 0.8), L, { tone: 0.6 }); flame(p, 48, 64, 0.9);
    return p;
  },
  // 가나의 궁궐: 금관의 늙은 왕과 떠돌이 식구
  sdGhana() {
    const p = room(56, 30, { windows: false }); for (const x of [10, 38, 74, 92]) p.paint(limb(x, 0, 3.4, x, 58, 3.8), G, { tone: 0.3, detail: (a, b) => (Math.floor(b * 0.7 + a) % 6 === 0 ? -1 : 0.3) });
    p.paint(curve([[36, 34], [40, 14], [56, 6], [72, 14], [76, 34], [56, 26]]), INK.crown, { tone: 0.6, detail: (a) => (Math.floor(Math.abs(a - 56)) % 6 === 0 ? -1.1 : 0.2) }); for (let x = 38; x <= 74; x += 4) p.paint(ellipse(x, 33 - Math.abs(Math.abs(x - 56) - 18) * 0.38, 0.9, 1.3), G, { tone: 1.2 });
    mat(p, 56, 58, 28, 38, INK.crown); stool(p, 56, 68, 1.7, G); folk(p, 56, 58, 1.7, INK.crown, { sit: true, on: 'cowry', band: G, trim: G, chain: true, beard: INK.silver, long: 1, look: -0.8, left: [-7, -12] });
    for (const x of [84]) fighter(p, x, 78, 1.5, G, { on: 'dome', metal: G, spear: true, look: -0.8 });
    // 금 목줄을 단 개
    p.paint(limb(72, 90, 1, 72, 84, 1.1), L).paint(limb(80, 90, 1, 80, 84, 1.1), L).paint(curve([[70, 86], [71, 80], [80, 79], [83, 82], [82, 86]]), INK.ginger, { tone: 0.5 }).paint(curve([[70, 82], [66, 78], [63, 78], [64, 74], [68, 72], [72, 75], [73, 81]]), INK.ginger, { tone: 0.8 }).paint(limb(69.4, 80, 0.9, 73, 78, 0.9), INK.yellow, { tone: 1.4 }).paint(limb(83, 82, 0.8, 88, 76, 0.5), INK.ginger);
    folk(p, 26, 74, 1.1, INK.mali, { robe: false, legs: C, on: 'hunter', look: 0.8 }); hero(p, 37, 94, 1.5, { young: true, look: 0.8, pose: 'down' }); sogolon(p, 13, 93, 1.45, { look: 0.8 });
    return p;
  },
  // 메마의 왕과 나란히 말을 탄 순디아타
  sdMema() {
    const p = day(); ridge(p, INK.sand, 48, 10, 7, 0); savanna(p, 50); mudTower(p, 14, 54, 20, 3); mudWall(p, 54, 7, { from: 24, to: 58 }); acacia(p, 86, 54, 1.2);
    dust(p, [[20, 78, 14], [40, 84, 10]], 0.4);
    mount(p, 24, 74, 1.3, INK.egypt, INK.silver, { hat: INK.egypt }); mount(p, 44, 91, 1.55, INK.mali, H, { hat: INK.mali });
    folk(p, 87, 92, 1.35, INK.water, { look: -0.8, left: [-6.4, -14], print: true }); p.paint(ellipse(78, 73, 3, 3.6), INK.ginger, { tone: 0.6 }).paint(limb(78, 70, 0.8, 78.4, 67, 0.6), L);
    return p;
  },
  // 왕 다음 자리에 앉은 젊은 순디아타
  sdViceroy() {
    const p = room(42, 30, { hang: INK.egypt }); mat(p, 44, 62, 26, 32, INK.egypt); stool(p, 58, 74, 1.35, G); stool(p, 30, 74, 1.55, G);
    folk(p, 30, 67, 1.65, INK.egypt, { sit: true, on: 'turban', band: INK.egypt, chain: true, beard: I, long: 0.6, look: 0.8, right: [8, -15] }); hero(p, 59, 68, 1.6, { young: true, sit: true, look: -0.4 });
    sogolon(p, 84, 80, 1.5, { look: -0.8, pose: 'fold' }); folk(p, 9, 82, 1.4, INK.egypt, { on: 'turban', band: C, robe: false, legs: C, spear: true, look: 0.8 });
    for (const [x, ink] of [[36, C], [54, INK.egypt]]) folk(p, x, 98, 1.3, ink, { back: true, hat: INK.hair, on: 'turban', band: ink });
    return p;
  },
  // 해골과 뱀과 부엉이가 있는 탑 꼭대기 방, 발라폰을 치는 그리오
  sdSecret() {
    const p = room(58, 56, { low: 58, glow: 30, tone: -0.7 });
    for (const x of [28, 48, 68]) p.paint(curve([[x - 6, 12], [x - 2, 10], [x + 2, 10], [x + 6, 12], [x + 7, 22], [x + 4, 24], [x + 6, 38], [x + 1.6, 32], [x - 1.6, 32], [x - 6, 38], [x - 4, 24], [x - 7, 22]]), INK.ginger, { tone: -0.5 });
    for (const x of [15, 82]) owl(p, x, 32, 1);
    pot(p, 20, 80, 1.9, H); p.paint(curve([[18, 60], [14, 52], [20, 44], [29, 44], [33, 39], [31, 34], [36, 33], [40, 38], [37, 46], [30, 50], [23, 50], [24, 60]], { round: 0.8 }), INK.leaf, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 4 === 0 ? 1.4 : 0) }).paint(ellipse(37, 35.6, 4.2, 2.8), INK.leaf, { tone: 0.7 }).paint(ellipse(38.4, 34.8, 0.7, 0.7), R, { tone: 2 }).line(R, 3, 41, 36, 45, 35, 0.5);
    for (const [x, y] of [[4, 82], [9, 88], [16, 92], [24, 92], [32, 88], [37, 82], [6, 76], [35, 76], [20, 86]]) skull(p, x, y, 1.05);
    balla(p, 66, 76, 1.75, { look: -0.4, left: [-3.4, -10], right: [3.4, -10] }); balafon(p, 66, 92, 1.75, { hands: true });
    return p;
  },
  // 불타는 니아니와 달아나는 사람들
  sdBurned() {
    const p = new Pixels().paint(FULL, R, { tone: 0, detail: (a, b) => 1.4 - Math.hypot(a - 40, b - 50) / 34 + (cloud(a * 0.5, b * 1.4, 10, 4) - 0.5) * 1.1 }); field(p, 54, L, -1);
    hut(p, 22, 66, 1.15, { burnt: true }); hut(p, 50, 60, 0.9, { burnt: true }); hut(p, 78, 62, 0.95, { tone: -0.8 }); fire(p, 22, 56, 1.7); fire(p, 50, 52, 1.3); flame(p, 80, 42, 1.6); flame(p, 72, 48, 1.1); smoke(p, 28, 28, 1.1); smoke(p, 60, 26, 0.9); smoke(p, 84, 28, 0.8);
    soumaoro(p, 74, 92, 1.75, { look: -0.8, left: [-8.8, -14.4] }); fighter(p, 91, 84, 1.3, INK.sosso, { on: 'dome', metal: B, spear: true, look: -0.8 });
    lady(p, 14, 92, 1.4, INK.water, INK.water, { look: -0.6, print: false }); boy(p, 30, 94, 1.05, { look: -0.8, stride: 2, left: [-6, -13] }); folk(p, 44, 88, 1.25, C, { back: true, hat: INK.hair });
    return p;
  },
  // 메마의 장터. 잎 바구니를 떨어뜨린 노인
  sdMarket() {
    const p = day(); mudWall(p, 48, 14, { tone: 0.1 }); mudTower(p, 50, 48, 18, 4, { tone: 0.2 }); savanna(p, 46);
    for (const [x, ink] of [[16, R], [80, INK.egypt]]) { for (const a of [-12, 12]) p.paint(limb(x + a, 64, 0.8, x + a, 40, 0.8), L, { tone: 0.5 }); p.paint(shape([[x - 15, 42], [x - 11, 33], [x + 11, 33], [x + 15, 42]], { round: 0.1 }), ink, { tone: 0.5, detail: (a) => (Math.floor(a / 3) % 2 ? 1.4 : -0.2) }); p.paint(flat(x - 12, 57, 24, 3), L, { tone: 0.6 }); }
    for (const [x, k] of [[8, INK.ginger], [15, W], [23, INK.leaf], [73, W], [80, INK.yellow], [88, R]]) basket(p, x, 57, 0.8, k);
    camel(p, 50, 62, 0.75, { load: W });
    folk(p, 34, 90, 1.6, INK.water, { print: true, chain: INK.mali, look: 0.8, right: [7, -13], hat: INK.hair }); p.paint(ellipse(45.6, 68, 3, 1.4, -20), INK.leaf, { tone: 0.9 });
    folk(p, 62, 91, 1.65, W, { on: 'turban', band: W, beard: I, long: 0.7, look: -0.8, pose: 'open' }); folk(p, 86, 90, 1.5, C, { on: 'dome', band: L, beard: INK.hair, look: -0.8, robe: false, legs: L });
    basket(p, 74, 95, 1, INK.leaf); for (const [x, y, t] of [[50, 93, 20], [55, 95, -30], [47, 95, 60], [66, 95, 10]]) p.paint(ellipse(x, y, 2.4, 1.1, t), INK.leaf, { tone: 0.8 });
    hero(p, 10, 88, 1.4, { young: true, look: 0.8 });
    return p;
  },
  // 깨진 질그릇과 깃털과 마른 풀이 담긴 바구니
  sdPotsherds() {
    const p = room(50, 40); mat(p, 48, 64, 34, 30, INK.egypt); stool(p, 74, 72, 1.5, G);
    folk(p, 74, 64, 1.7, INK.egypt, { sit: true, on: 'turban', band: INK.egypt, chain: true, beard: I, long: 0.6, look: -0.8, left: [-2, -11] }); folk(p, 92, 82, 1.3, W, { on: 'turban', band: W, beard: INK.silver, long: 0.8, look: -0.8 });
    fighter(p, 18, 88, 1.65, C, { on: 'dome', metal: L, look: 0.8, right: [6.4, -9.4], beard: INK.hair });
    p.paint(curve([[34, 78], [62, 78], [58, 94], [38, 94]]), INK.bamboo, { tone: 0.3, detail: (a, b) => ((Math.floor(a / 2) + Math.floor(b / 2)) % 2 ? -0.8 : 0.3) }).paint(ellipse(48, 78, 14, 3.6), L, { tone: -0.4 });
    for (const [q, t] of [[[[37, 79], [40, 70], [46, 73], [45, 80]], 0.6], [[[45, 80], [49, 73], [53, 76], [51, 81]], 0.2]]) p.paint(shape(q, { round: 0.05 }), INK.ginger, { tone: t }); p.line(C, 3, 40, 73, 45, 75, 0.7);
    for (const [x, t] of [[53, 12], [57, 30]]) p.paint(ellipse(x, 69, 1.8, 8, t), x === 53 ? B : W, { tone: 0.9 }); for (const y of [64, 67, 70, 73]) p.dot(W, 3, 53 + (67 - y) * 0.2, y, 0.9, 0.9);
    for (const a of [-2, 0, 2, 4]) p.paint(limb(43 + a, 80, 0.4, 38 + a * 1.6, 64 - a, 0.3), INK.yellow, { tone: 0.6 });
    return p;
  },
  // 타본의 대장간 앞에서 다시 만난 벗
  sdTabon() {
    const p = dusk(); ridge(p, L, 46, 26, 9, -0.6); savanna(p, 50, -0.4); hut(p, 14, 58, 1); hut(p, 84, 58, 1);
    p.paint(curve([[62, 62], [60, 44], [66, 34], [74, 44], [72, 62]]), D, { tone: -0.2 }).paint(curve([[64, 62], [64, 55], [67, 52], [70, 55], [70, 62]]), INK.dawn, { tone: 2.4 }); smoke(p, 66, 34, 0.7);
    for (const [x, ink] of [[8, L], [90, C]]) fighter(p, x, 82, 1.35, ink, { on: 'dome', metal: I, spear: true, look: x < 48 ? 0.8 : -0.8 });
    fighter(p, 60, 91, 1.75, L, { on: 'dome', metal: I, trim: INK.mali, beard: INK.hair, long: 0.2, look: -0.8, left: [-8, -15], right: [6, -20], legs: INK.mali }); hero(p, 32, 91, 1.7, { look: 0.8, right: [8, -15], left: [-6, -9] });
    p.paint(flat(76, 88, 12, 4), I, { tone: 0.7 }).paint(flat(79, 91, 6, 4), L, { tone: 0.4 });
    return p;
  },
  // 가슴에서 튕겨 나온 창
  sdBounced() {
    const p = new Pixels().paint(FULL, INK.sosso, { tone: 0, detail: (x, y) => 1.7 - Math.hypot(x - 66, y - 40) / 20 + (cloud(x * 0.5, y * 1.6, 9, 4) - 0.5) * 1.2 }); ridge(p, L, 52, 14, 8, -0.9); field(p, 58, L, -0.9); dust(p, [[16, 72, 16], [82, 74, 16]], -0.3);
    soumaoro(p, 66, 82, 2.05, { look: -0.8, pose: 'open' });
    p.paint(limb(30, 20, 0.9, 52, 36, 0.9), L, { tone: 0.8 }).paint(shape([[23, 15.4], [31.4, 17.4], [28, 22.4]], { round: 0.2 }), INK.steel, { tone: 1.2 }); for (const [a, b] of [[34, 30], [42, 36], [40, 26]]) p.line(W, 3, a, b, a + 5, b + 3.4, 0.5); for (let k = 0; k < 7; k += 1) { const a = 2.2 + k * 0.42; p.line(INK.dawn, 4, 57 + Math.cos(a) * 3, 47 + Math.sin(a) * 3, 57 + Math.cos(a) * 8, 47 + Math.sin(a) * 8, 0.8); }
    hero(p, 20, 95, 1.75, { back: true, right: [7, -20] });
    return p;
  },
  // 시비 평원에 깃발을 들고 모인 만딩의 왕들
  sdSibi() {
    const p = day(); ridge(p, INK.sand, 44, 12, 2, 0); p.paint(curve([[70, 46], [68, 22], [74, 12], [86, 10], [94, 20], [94, 46], [87, 46], [86, 28], [80, 24], [76, 30], [77, 46]]), INK.ginger, { tone: -0.2, detail: (a, b) => (Math.floor(b + a * 0.2) % 5 === 0 ? -0.9 : 0.2) }); savanna(p, 46);
    for (let r = 0; r < 3; r += 1) for (let x = 4 + r * 3; x < 96; x += 10) fighter(p, x, 58 + r * 6, 0.62 + r * 0.08, [INK.leaf, C, INK.water, H, INK.crown][Math.floor(x / 20) % 5], { on: ['hunter', 'dome', 'turban'][Math.floor(x / 20) % 3], spear: true });
    for (const [x, ink] of [[12, INK.leaf], [30, INK.crown], [62, INK.water], [80, H]]) { pike(p, x, 64, 38, ink); }
    fighter(p, 14, 93, 1.45, INK.leaf, { look: 0.8, beard: I, long: 0.5 }); fighter(p, 32, 94, 1.4, C, { on: 'dome', metal: H, look: 0.8, beard: INK.hair, legs: INK.crown }); hero(p, 52, 91, 1.65, { look: 0, left: [-7, -19], right: [7, -19] }); fighter(p, 73, 94, 1.4, INK.water, { on: 'turban', look: -0.8 }); fighter(p, 89, 93, 1.4, H, { look: -0.8, on: null });
    return p;
  },
  // 흰 수탉과 단 하나의 화살
  sdSpur() {
    const p = room(50, 66, { low: 56, glow: 34, tone: -0.5 }); mat(p, 48, 72, 38, 22);
    lady(p, 80, 84, 1.75, INK.nations, INK.nations, { look: -0.8, left: [-7, -12.6] }); balla(p, 16, 82, 1.6, { look: 0.8, pose: 'hip' }); hero(p, 40, 74, 1.6, { sit: true, look: 0.8, right: [6, -13], left: [-1, -11] });
    p.paint(limb(28, 80, 0.8, 60, 58, 0.7), INK.bamboo, { tone: 1 }).paint(curve([[59, 59.6], [62, 54], [68, 52], [65, 56], [62, 60]]), W, { tone: 1.4 }).paint(shape([[29, 80], [23, 80], [22, 85], [28, 83]], { round: 0.2 }), R, { tone: 0.8 });
    cock(p, 59, 94, 1.15);
    p.paint(limb(62, 44, 1, 61, 36, 0.9), L, { tone: 0.6 }); flame(p, 61, 36, 0.8);
    return p;
  },
  // 창을 거꾸로 든 파콜리의 군대, 하늘의 부엉이
  sdFakoli() {
    const p = dusk(); moon(p, 16, 16, 6); ridge(p, L, 46, 12, 6, -0.7); savanna(p, 50, -0.5); owl(p, 40, 24, 1.1, { wings: true }); owl(p, 72, 16, 0.9, { wings: true }); dust(p, [[70, 62, 18], [90, 62, 12]], 0.2);
    for (const [x, y, s] of [[58, 66, 0.95], [70, 64, 0.95], [82, 66, 0.95], [92, 64, 0.95], [66, 76, 1.15], [90, 77, 1.15]]) { fighter(p, x, y, s, B, { on: 'dome', metal: B, trim: INK.sosso, look: -0.8, legs: INK.sosso, right: [5, -11.4] }); p.paint(limb(x + 5 * s, y - 30 * s, 0.55, x + 5 * s, y - 3 * s, 0.55), L, { tone: 0.8 }).paint(shape([[x + 5 * s, y + 1], [x + 6.4 * s, y - 3 * s], [x + 3.6 * s, y - 3 * s]], { round: 0.3 }), INK.steel, { tone: 0.8 }); }
    fakoli(p, 70, 93, 1.75, { look: -0.8, left: [-7, -11], right: [5, -9] }); p.paint(limb(57, 72, 0.9, 56, 92, 0.9), L, { tone: 0.7 }).paint(curve([[53, 91], [51, 97], [61, 97], [59, 91]]), INK.steel, { tone: 0.7 });
    hero(p, 30, 92, 1.75, { look: 0.8, right: [8, -14] }); fighter(p, 9, 90, 1.45, INK.leaf, { look: 0.8, beard: I, long: 0.5 });
    return p;
  },
  // 쿨리코로의 검은 동굴
  sdCave() {
    const p = gloom(); p.paint(curve([[8, 82], [12, 46], [22, 24], [40, 10], [62, 6], [84, 16], [99, 34], [99, 90], [8, 90]], { round: 0.6 }), L, { tone: -0.5, detail: (x, y) => (cloud(x, y * 1.6, 7, 8) - 0.5) * 2.6 });
    p.paint(curve([[48, 78], [46, 54], [54, 36], [68, 31], [82, 40], [88, 58], [86, 78]]), B, { tone: -0.4, detail: (x, y) => 0.6 - Math.hypot(x - 67, y - 56) / 22 }); for (const x of [57, 66, 74]) p.paint(shape([[x - 2, 36 + Math.abs(x - 67) * 0.5], [x + 2, 36 + Math.abs(x - 67) * 0.5], [x, 46]], { round: 0.1 }), L, { tone: -0.2 });
    for (const x of [62, 72]) p.paint(ellipse(x, 56, 1.4, 0.9), INK.sosso, { tone: 2 }); field(p, 78, L, -0.7);
    for (const [x, y, s] of [[30, 20, 0.9], [18, 12, 0.7]]) p.paint(curve([[x - 8 * s, y - 3 * s], [x - 3 * s, y - 4 * s], [x, y], [x + 3 * s, y - 4 * s], [x + 8 * s, y - 3 * s], [x + 2 * s, y + 1 * s], [x - 2 * s, y + 1 * s]]), B, { tone: 0.5 });
    hero(p, 24, 93, 1.75, { look: 0.8, left: [3, -13], right: [9, -15] }); p.paint(curve([[41, 48], [47, 57], [49, 67], [47, 77], [41, 86], [44.6, 76], [46, 67], [44.6, 58]]), H, { tone: 0.8 }).line(C, 3, 41, 48, 30, 68, 0.5).line(C, 3, 30, 68, 41, 86, 0.5).paint(limb(28, 68.6, 0.6, 56, 66, 0.6), INK.bamboo, { tone: 1 }).paint(shape([[60, 65.6], [55, 63.6], [55, 68]], { round: 0.2 }), INK.steel, { tone: 1 });
    fakoli(p, 78, 94, 1.5, { look: -0.8, left: [-6.6, -21] }); p.paint(limb(68, 66, 0.9, 64, 50, 1), L, { tone: 0.6 }); flame(p, 63.6, 49, 0.75);
    return p;
  },
  // 문이 열린 소소의 탑과 허물어지는 성벽
  sdSosso() {
    const p = gloom(); ridge(p, L, 50, 10, 5, -1); mudTower(p, 54, 62, 30, 6, { step: 9, tone: -0.4, ink: D }); mudWall(p, 62, 14, { tone: -0.5, from: 0, to: 26 }); field(p, 62, L, -0.6);
    p.paint(curve([[49, 62], [49, 50], [54, 47], [59, 50], [59, 62]]), INK.dawn, { tone: 1.6 }).paint(shape([[59, 62], [59, 50], [65, 52], [65, 65]], { round: 0 }), H, { tone: 0.6 });
    for (let i = 0; i < 16; i += 1) p.paint(shape([[74 + noise(i, 1, 4) * 22, 60 + noise(i, 2, 4) * 10], [78 + noise(i, 1, 4) * 22, 59 + noise(i, 2, 4) * 10], [79 + noise(i, 1, 4) * 22, 63 + noise(i, 2, 4) * 10], [75 + noise(i, 1, 4) * 22, 64 + noise(i, 2, 4) * 10]], { round: 0.1 }), D, { tone: -0.2 + noise(i, 3, 4) * 0.6 }); dust(p, [[84, 60, 14]], 0);
    owl(p, 40, 72, 0.8, { dead: true }); fakoli(p, 30, 92, 1.55, { look: 0.8, right: [6.6, -13] }); lady(p, 50, 91, 1.5, INK.sosso, INK.mali, { look: -0.8, left: [-6.2, -13] });
    balla(p, 80, 84, 1.45, { look: -0.4, left: [-3, -9], right: [3, -9] }); balafon(p, 80, 96, 1.15);
    folk(p, 9, 92, 1.3, INK.water, { print: true, look: 0.8, hat: INK.hair }); person(p, 18, 95, 0.8, INK.sand, { skin: M, hat: INK.hair, robe: true, look: 0.8 });
    return p;
  },
  // 키타산 숲 속의 못에서 물을 뜨는 순디아타
  sdPool() {
    const p = new Pixels().paint(FULL, INK.leaf, { tone: -1, detail: (x, y) => 2.4 - Math.hypot(x - 52, (y - 24) * 0.8) / 17 + (cloud(x, y, 6, 3) - 0.5) * 1.2 });
    for (const [x, w] of [[6, 5], [22, 3], [78, 3.4], [92, 5]]) p.paint(limb(x, 62, w, x + 1, -4, w * 0.8), H, { tone: -0.6, detail: (a) => (Math.floor(a) % 3 === 0 ? -0.8 : 0.1) }); for (const [x, y, r] of [[8, 8, 16], [30, 3, 14], [72, 4, 15], [92, 12, 14]]) p.paint(ellipse(x, y, r, r * 0.6), INK.leaf, { tone: -0.2, detail: (a, b) => (cloud(a, b, 3, 7) - 0.5) * 2.6 });
    field(p, 58, INK.leaf, -0.7); p.paint(ellipse(58, 80, 37, 15), INK.leaf, { tone: -1.3 }).paint(ellipse(58, 80, 34, 13), INK.water, { tone: 0.8, detail: (x, y) => (Math.floor(Math.hypot((x - 46) * 0.5, (y - 80) * 1.5)) % 5 === 0 ? 1.4 : 0) }); glitter(p, 60, 74);
    mane(p, 28.6, 86, 1.35); kneeler(p, 26, 90, 1.85, H, { side: 1, skin: M, hat: INK.mali });
    balla(p, 10, 70, 1.2, { look: 0.8 }); fighter(p, 84, 64, 1.1, L, { on: 'dome', metal: I, look: -0.8 });
    for (const [x, y] of [[70, 82], [80, 78], [62, 90]]) p.paint(ellipse(x, y, 3.6, 1.3), INK.leaf, { tone: 0.6 }).paint(ellipse(x, y - 1.6, 1.4, 1.5), W, { tone: 1.2 });
    return p;
  },
  // 금 대신 돌아온 말가죽
  sdSkins() {
    const p = day(); savanna(p, 48); mudTower(p, 82, 52, 18, 3); mudWall(p, 52, 9, { from: 46, to: 74 }); acacia(p, 12, 52, 1.2);
    // 땅에 펼쳐 놓은 가죽. 목과 네 다리, 꼬리 자리가 남아 있다
    for (const [x, y, ink, k] of [[66, 84, INK.silver, 0.85], [38, 85, H, 0.95], [50, 91, INK.ginger, 1.15]]) p.paint(curve([[x - 4 * k, y - 6 * k], [x - 13 * k, y - 8 * k], [x - 15 * k, y - 5 * k], [x - 8 * k, y - 2 * k], [x - 9 * k, y + 2 * k], [x - 16 * k, y + 5 * k], [x - 13 * k, y + 7 * k], [x - 3 * k, y + 4.6 * k], [x, y + 8 * k], [x + 3 * k, y + 4.6 * k], [x + 13 * k, y + 7 * k], [x + 16 * k, y + 5 * k], [x + 9 * k, y + 2 * k], [x + 8 * k, y - 2 * k], [x + 15 * k, y - 5 * k], [x + 13 * k, y - 8 * k], [x + 4 * k, y - 6 * k], [x, y - 7 * k]], { round: 0.6 }), ink, { tone: 0.4, detail: (a, b) => (cloud(a, b, 3, 6) - 0.5) * 1.2 }).paint(limb(x, y - 6 * k, 0.9 * k, x, y + 5 * k, 0.6 * k), INK.hair, { tone: 0.7, edge: false });
    hero(p, 20, 88, 1.65, { look: 0.8, pose: 'hip' }); fighter(p, 80, 91, 1.65, INK.water, { on: 'turban', beard: INK.hair, long: 0.2, look: -0.8, left: [-7, -13], right: [4, -14] });
    folk(p, 56, 72, 1.25, C, { on: 'turban', band: C, look: -0.8, pose: 'open' });
    return p;
  },
  // 쿠루칸 푸가의 들에 꽂힌 열두 자루의 창
  sdFuga() {
    const p = day(); sun(p, 20, 16, 7); ridge(p, INK.sand, 40, 7, 3, 0); savanna(p, 42); baobab(p, 80, 48, 0.75);
    crowd(p, [4, 13, 22, 31, 40, 58, 67, 76, 85, 94], 56, 0.72, [INK.leaf, C, INK.crown, INK.water, H, INK.nations]);
    stool(p, 48, 66, 1.35, G); hero(p, 48, 58, 1.55, { sit: true, look: 0 }); balla(p, 26, 72, 1.2, { look: 0.8 }); lady(p, 70, 72, 1.2, INK.nations, INK.nations, { look: -0.8 });
    for (let k = 0; k < 12; k += 1) pike(p, 8 + k * 7.3, 84 - Math.sin((k / 11) * Math.PI) * -5, 20);
    fighter(p, 16, 97, 1.35, INK.leaf, { back: true, hat: INK.hair }); fighter(p, 80, 97, 1.35, L, { back: true, hat: INK.hair, on: 'dome', metal: I });
    return p;
  },
  // 불탄 자리에 남은 바오바브나무
  sdNiani() {
    const p = day(); ridge(p, INK.sand, 44, 7, 5, 0); savanna(p, 46); waves(p, INK.water, 46, 0.4); savanna(p, 55); pirogue(p, 68, 51.6, 0.5); folk(p, 68, 50.6, 0.4, C, { on: 'turban' });
    hut(p, 12, 64, 0.8, { burnt: true }); baobab(p, 46, 78, 1.35);
    hero(p, 20, 92, 1.6, { look: 0.8, right: [7, -15] }); folk(p, 72, 92, 1.4, INK.water, { print: true, chain: INK.mali, hat: INK.hair, look: -0.8, pose: 'fold' }); fighter(p, 88, 92, 1.4, INK.mali, { look: -0.8, left: [-6, -19] });
    basket(p, 58, 94, 1, INK.leaf);
    return p;
  },
  // 저녁 상카라니강, 물에 뜬 하마와 물새
  sdRiver() {
    const p = dusk(); sun(p, 48, 34, 10); ridge(p, L, 42, 8, 6, -0.9); acacia(p, 14, 44, 0.9, -0.9); acacia(p, 82, 43, 0.8, -0.9); waves(p, INK.water, 42, -0.2);
    for (let k = 0; k < 11; k += 1) p.paint(limb(48 - (11 - k * 0.7) * (0.5 + noise(k, 1, 6) * 0.6), 45 + k * 4.4, 0.6, 48 + (11 - k * 0.7) * (0.5 + noise(k, 2, 6) * 0.6), 45 + k * 4.4, 0.6), INK.dawn, { tone: 1.8, edge: false });
    for (const [x, y, s] of [[26, 16, 1], [36, 11, 0.8], [66, 18, 0.9]]) p.paint(curve([[x - 8 * s, y - 3 * s], [x - 3 * s, y - 3.4 * s], [x, y], [x + 3 * s, y - 3.4 * s], [x + 8 * s, y - 3 * s], [x + 1.6 * s, y + 1.4 * s], [x - 1.6 * s, y + 1.4 * s]]), W, { tone: 0.4 });
    // 물 위로 내민 하마의 머리
    p.paint(curve([[52, 80], [54, 68], [62, 62], [70, 62], [76, 68], [86, 70], [92, 76], [90, 82], [70, 85]]), INK.stone, { tone: -0.7, detail: (a, b) => (cloud(a, b, 4, 6) - 0.5) }).paint(ellipse(60, 61, 2.6, 2.4), INK.stone, { tone: -0.2 }).paint(ellipse(69, 60, 2.6, 2.4), INK.stone, { tone: -0.1 }).paint(ellipse(70, 66.6, 1.5, 1.2), B, { tone: 0 }).dot(W, 4, 70, 66, 0.9, 0.7).paint(ellipse(85, 71, 1.7, 1.1), B, { tone: 0.2 }).paint(ellipse(89.6, 73, 1.3, 1), B, { tone: 0.2 }).line(B, 1, 74, 79, 90, 79, 0.6);
    for (const [y, w] of [[84, 25], [88, 29]]) p.paint(limb(72 - w, y, 0.6, 72 + w, y, 0.6), INK.far, { tone: 0.8, edge: false });
    p.paint(curve([[0, 96], [0, 78], [14, 79], [30, 86], [40, 96]]), L, { tone: -0.5 }); reeds(p, [4, 8, 12, 34, 38, 92, 95], 92, 14);
    folk(p, 18, 90, 1.55, INK.water, { print: true, hat: INK.hair, look: 0.8, pose: 'fold' });
    return p;
  },
  // 어린 왕과 늙은 그리오, 새로 심은 나무
  sdClosing() {
    const p = day(); sun(p, 48, 18, 7); ridge(p, INK.sand, 46, 8, 4, 0); savanna(p, 48); mudTower(p, 18, 54, 24, 4); mudWall(p, 54, 9, { from: 30, to: 66 }); baobab(p, 82, 60, 0.95);
    camel(p, 50, 64, 0.7, { load: W }); camel(p, 64, 66, 0.7, { load: G });
    folk(p, 30, 91, 1.75, W, { on: 'turban', band: W, chain: true, look: 0.8, right: [6, -9] }); p.paint(limb(42, 92, 0.7, 43, 80, 0.5), H, { tone: 0.6 }); for (const [x, y, t] of [[40, 80, -30], [46, 79, 30], [43, 76, 0]]) p.paint(ellipse(x, y, 3, 1.5, t), INK.leaf, { tone: 0.8 }); p.paint(ellipse(42, 92.6, 5, 1.6), L, { tone: 0.2 });
    griot(p, 68, 82, 1.6, { sit: true, look: -0.8, left: [-4, -12], right: [1, -9] }); kora(p, 70, 93, 1.1); djembe(p, 88, 94, 1);
    for (const [x, ink] of [[8, INK.leaf], [16, R]]) person(p, x, 94, 0.95, ink, { skin: M, hat: INK.hair, robe: true, look: 0.8 });
    return p;
  },
};
