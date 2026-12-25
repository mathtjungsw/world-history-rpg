import { standing } from './beasts.js';
import { INK } from './palette.js';
import { fallen, gown, kneeler, person, rider, sleeper } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, glitter, ridge, sky, starry } from './scene-parts.js';
import { field, paving, wall, woods } from './scenes-hellas.js';
import { candle, chapel, crowd, hall, keep, room, table, timber } from './scenes-jeanne.js';
import { sail, seaView, snowField, winter } from './scenes-napoleon.js';
import { tents } from './scenes-saladin.js';
import { bristle, cannon, daylight, dusk, gloom, mud } from './scenes-suleiman.js';
import { paper, smoke, stones } from './scenes-timur.js';

// 구스타브 아돌프 편의 배경. 눈밭에서 나눈 양말, 깨진 얼음, 목사관의 언 포도주, 붉은 깃 단 잿빛 모자, 황금 관, 홀로 달린 말, 말 탄 채 교회에 늘어선 핀란드 기병은 책에 적힌 대로이고
// 건물과 옷의 생김새는 모두 게임용 각색이다.

const { vasa: P, yellow: Y, silver: V, snow: W, black: K, leather: L, rome: R, sand: D, leaf: A, bronze: B, stone: O, ginger: G, cream: C, hair: H, night: N, iron: I, steel: E, ferdinand: F, liga: Q, oldenburg: X } = INK;

// ---- 사람

// 한쪽이 들린 챙 넓은 모자와 뒤로 눕는 깃
const brim = (p, x, y, s, ink, feather = null) => {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  p.paint(curve([at(-3, -24), at(-2.8, -27.4), at(-1.6, -28.6), at(1.6, -28.6), at(2.8, -27.4), at(3, -24)]), ink, { tone: 0.3 });
  p.paint(curve([at(-6.8, -23), at(-4, -24.6), at(0, -25), at(4, -25.2), at(6.8, -26.4), at(6, -24), at(2, -23.2), at(-3, -22.8)]), ink, { tone: 0.8 });
  if (feather) p.paint(curve([at(1.6, -26), at(-1, -29), at(-5, -29.6), at(-8.4, -26.6), at(-8.6, -23), at(-6.4, -25.6), at(-2, -26.8)]), feather, { tone: 0.8 });
};
// 레이스 깃과 어깨띠
const collar = (p, x, y, s) => p.paint(curve([[x - 3.6 * s, y - 15.4 * s], [x - 1.6 * s, y - 17.2 * s], [x + 1.6 * s, y - 17.2 * s], [x + 3.6 * s, y - 15.4 * s], [x + 1.6 * s, y - 14.4 * s], [x, y - 15.6 * s], [x - 1.6 * s, y - 14.4 * s]]), W, { tone: 0.8 });
const sash = (p, x, y, s, ink) => p.paint(limb(x - 3 * s, y - 15 * s, 0.8 * s, x + 3 * s, y - 10.4 * s, 0.8 * s), ink, { tone: 0.8 });
// 17세기의 사람. cap 모자, feather 깃, band 어깨띠, beard 수염
export function man(p, x, y, s, ink, { cap = K, feather = null, band = null, beard = null, long = 0.4, lift = 0, lace = true, hair = L, ...more } = {}) {
  person(p, x, y, s, ink, { robe: false, legs: O, boots: L, hat: hair, skin: INK.pale, wear: () => { if (band && !more.back) sash(p, x, y + lift * s, s, band); if (lace && !more.back) collar(p, x, y + lift * s, s); }, ...more });
  if (beard && !more.back) bristle(p, x, y + lift * s, s, beard, long);
  if (cap) brim(p, x, y + lift * s, s, cap, feather);
}
// 왕. boy면 수염 없는 아이, bare면 맨머리다.
const king = (p, x, y, s, { bare = false, feather = A, young = false, ...more } = {}) => man(p, x, y, s, D, { cap: bare ? null : V, feather, band: P, beard: young ? null : G, hair: Y, legs: D, ...more });
const boy = (p, x, y, s, more = {}) => person(p, x, y, s, P, { robe: false, legs: C, boots: K, hat: Y, skin: INK.pale, wear: () => collar(p, x, y, s), ...more });
// 옥센셰르나
const axel = (p, x, y, s, more = {}) => man(p, x, y, s, K, { robe: true, beard: L, long: 1, hair: L, ...more });
// 푸른 외투의 스웨덴 병사
const swede = (p, x, y, s, { cap = V, ...more } = {}) => { person(p, x, y, s, P, { robe: false, legs: D, hat: Y, skin: INK.pale, ...more }); if (more.sit) y += 6.4 * s; if (cap) p.paint(curve([[x - 4.2 * s, y - 22.4 * s], [x - 3 * s, y - 26.4 * s], [x, y - 27.6 * s], [x + 3 * s, y - 26.4 * s], [x + 4.2 * s, y - 22.4 * s], [x, y - 23.6 * s]]), P, { tone: 0.6 }).paint(limb(x - 4 * s, y - 23 * s, 0.9 * s, x + 4 * s, y - 23 * s, 0.9 * s), cap, { tone: 0.7 }); };
const swedes = (p, xs, y, s, more) => xs.forEach((x, i) => swede(p, x, y + (i % 2) * s * 1.6, s, more));
const musketeer = (p, x, y, s, ink, more = {}) => { p.paint(limb(x + 5 * s, y, 0.6 * s, x + 6 * s, y - 27 * s, 0.5 * s), I, { tone: 0.6 }); man(p, x, y, s, ink, { lace: false, right: [5, -12], ...more }); };
export const lady = (p, x, y, s, ink, hair = L, more = {}) => { gown(p, x, y, s, ink, hair, more); p.paint(curve([[x - 3.8 * s, y - 14.6 * s], [x, y - 16.4 * s], [x + 3.8 * s, y - 14.6 * s], [x, y - 13.2 * s]]), W, { tone: 0.9 }); };
const veiled = (p, x, y, s, more = {}) => {
  gown(p, x, y, s, K, K, more);
  p.paint(curve([[x - 4.6 * s, y - 14 * s], [x - 4.2 * s, y - 24 * s], [x, y - 27.6 * s], [x + 4.2 * s, y - 24 * s], [x + 4.6 * s, y - 14 * s], [x + 3 * s, y - 21 * s], [x, y - 24 * s], [x - 3 * s, y - 21 * s]]), K, { tone: 0.7 }).paint(curve([[x - 3 * s, y - 22 * s], [x, y - 25 * s], [x + 3 * s, y - 22 * s], [x, y - 23.4 * s]]), W, { tone: 0.8 });
};
const pastor = (p, x, y, s, more = {}) => man(p, x, y, s, K, { robe: true, cap: null, beard: L, long: 0.8, ...more });

// ---- 물건

export const window0 = (p, x, y, w, h, light = INK.far, tone = 1.8) => { p.paint(flat(x, y, w, h), light, { tone }); for (let i = 1; i < 3; i += 1) p.paint(limb(x + (w * i) / 3, y, 0.4, x + (w * i) / 3, y + h, 0.4), L, { tone: 0 }); for (let i = 1; i < 4; i += 1) p.paint(limb(x, y + (h * i) / 4, 0.4, x + w, y + (h * i) / 4, 0.4), L, { tone: 0 }); p.paint(limb(x, y + h + 0.8, 0.8, x + w, y + h + 0.8, 0.8), O, { tone: 0.8 }); };
// 푸른 바탕에 금빛 십자
const cross = (p, x, y, h, s = 1) => {
  p.paint(limb(x, y, 0.7 * s, x, y - h, 0.6 * s), L, { tone: 0.6 }).paint(curve([[x, y - h + 1], [x + 9 * s, y - h - 0.6], [x + 19 * s, y - h + 1.6], [x + 18 * s, y - h + 12 * s], [x + 9 * s, y - h + 10 * s], [x, y - h + 12 * s]]), P, { tone: 0.3 });
  p.paint(limb(x + 0.8, y - h + 6.4 * s, 1.1 * s, x + 18 * s, y - h + 6.4 * s, 1.1 * s), Y, { tone: 1, edge: false }).paint(limb(x + 6.4 * s, y - h + 1 * s, 1.1 * s, x + 6.4 * s, y - h + 10.6 * s, 1.1 * s), Y, { tone: 1, edge: false });
};
const chest = (p, x, y, s) => { p.paint(flat(x - 9 * s, y - 8 * s, 18 * s, 8 * s), L, { tone: 0.3 }).paint(curve([[x - 9.6 * s, y - 8 * s], [x - 9 * s, y - 15 * s], [x + 9 * s, y - 15 * s], [x + 9.6 * s, y - 8 * s]]), L, { tone: -0.2 }); for (const dx of [-6, 6]) p.paint(limb(x + dx * s, y, 0.6 * s, x + dx * s, y - 8 * s, 0.6 * s), I, { tone: 0.9 }); for (let i = 0; i < 20; i += 1) p.paint(ellipse(x - 7.6 * s + noise(i, 1, 6) * 15 * s, y - 8 * s - noise(i, 2, 6) * 3 * s, 1.4 * s, 0.9 * s), V, { tone: 0.8 }); };
export const sheet = (p, x, y, w, h) => { p.paint(flat(x, y, w, h, -0.1), C, { tone: 0.9 }); for (let i = 1; i < h / 1.8; i += 1) p.paint(limb(x + w * 0.16, y + i * 1.7, 0.2, x + w * 0.8, y + i * 1.7, 0.2), I, { tone: 0, edge: false }); };
export const chair = (p, x, y, s, ink = R) => { p.paint(flat(x - 7 * s, y - 25 * s, 14 * s, 22 * s), ink, { tone: 0.1 }); for (const dx of [-7, 7]) p.paint(limb(x + dx * s, y, 0.9 * s, x + dx * s, y - 26 * s, 0.9 * s), L, { tone: 0.5 }).paint(ellipse(x + dx * s, y - 27 * s, 1.3 * s, 1.3 * s), B, { tone: 1.1 }); p.paint(flat(x - 8 * s, y - 9 * s, 16 * s, 3 * s, -0.2), L, { tone: 0.6 }); };
const bread = (p, x, y, s) => { p.paint(ellipse(x, y, 3.4 * s, 2.2 * s, -8), D, { tone: 0.6 }); p.line(L, 2, x - s, y - s, x + s, y + s, 0.4 * s); };
const hat = (p, x, y, s, ink = V, feather = R) => { p.paint(curve([[x - 5 * s, y - 1 * s], [x - 4.4 * s, y - 7 * s], [x + 4 * s, y - 7.6 * s], [x + 5 * s, y - 1 * s]]), ink, { tone: 0.2 }).paint(ellipse(x, y, 11 * s, 2.8 * s, -4), ink, { tone: 0.7 }).paint(limb(x - 5 * s, y - 2 * s, 0.7 * s, x + 5 * s, y - 2.4 * s, 0.7 * s), K, { tone: 0.6 }); if (feather) p.paint(curve([[x + 3 * s, y - 3 * s], [x - 1 * s, y - 11 * s], [x - 9 * s, y - 12 * s], [x - 14 * s, y - 5 * s], [x - 8 * s, y - 8 * s], [x - 2 * s, y - 6 * s]]), feather, { tone: 0.9, detail: (px, py) => (Math.floor(px + py * 0.8) % 3 === 0 ? -0.8 : 0.2) }); };
export const fog = (p, list, tone = 1) => { for (const [x, y, w, h] of list) p.paint(ellipse(x, y, w, h), INK.silver, { tone, edge: false, clip: (px, py) => cloud(px, py * 2, 9, 5) > 0.42 && (Math.floor(px * 2) + Math.floor(py * 2)) % 2 === 0 }); };
const helmet = (p, x, y, s) => p.paint(curve([[x - 4 * s, y - 4 * s], [x + 4 * s, y - 4 * s], [x + 3.4 * s, y - 1 * s], [x, y + 0.4 * s], [x - 3.4 * s, y - 1 * s]]), E, { tone: 0.4 }).paint(ellipse(x, y - 4 * s, 4.4 * s, 1.3 * s), INK.dong, { tone: 0.8 });
const vines = (p, y) => { for (let r = 0; r < 3; r += 1) for (let x = (r % 2) * 5; x < SIZE + 4; x += 10) { const v = y + r * 5; p.paint(limb(x, v + 3, 0.5, x, v - 5, 0.5), L, { tone: 0.4 }).paint(ellipse(x, v - 3, 3.6, 3), A, { tone: 0.2 + r * 0.1 }); p.paint(ellipse(x + 1.4, v - 1.4, 1.1, 1.4), INK.pompey, { tone: 0.8 }); } };
const pines = (p, list, tone = 0) => { for (const [x, y, s] of list) { p.paint(limb(x, y, 1 * s, x, y - 5 * s, 1 * s), L, { tone }); for (const [dy, w] of [[-4, 7], [-10, 5.6], [-16, 4]]) p.paint(shape([[x - w * s, y + dy * s], [x, y + (dy - 9) * s], [x + w * s, y + dy * s]], { round: 0.3 }), A, { tone: tone - 0.6 }); } };
const drum = (p, x, y, s) => { p.paint(flat(x - 5 * s, y - 8 * s, 10 * s, 8 * s), P, { tone: 0.4 }).paint(ellipse(x, y, 5 * s, 1.6 * s), Y, { tone: 0.6 }).paint(ellipse(x, y - 8 * s, 5 * s, 1.8 * s), C, { tone: 1 }); };
// 갑옷 입은 채 말에 앉은 사람
const trooper = (p, x, y, s, { coat = L, side = 1 } = {}) => {
  standing(p, x, y, s, coat, { saddle: P, mane: K });
  const at = (dx, dy) => [x + side * dx * s, y + dy * s];
  p.paint(limb(...at(0, -16), 1.7 * s, ...at(2, -9), 1.4 * s), D, { tone: 0.2 }).paint(limb(...at(2, -9), 1.4 * s, ...at(2.4, -5), 1.3 * s), L, { tone: 0.4 }).paint(ellipse(...at(3.2, -4.6), 1.9 * s, 0.9 * s), L, { tone: 0.6 });
  p.paint(curve([at(-3.4, -15), at(-3.6, -22), at(-1.6, -24.6), at(1.6, -24.6), at(3.6, -22), at(3.2, -15)]), E, { tone: 0.4 }).paint(limb(...at(-2.6, -23), 0.7 * s, ...at(2.6, -17), 0.7 * s), P, { tone: 0.7 });
  p.paint(limb(...at(2.8, -22.6), 1.3 * s, ...at(5, -18), 1 * s), E, { tone: 0.6 }).paint(ellipse(...at(6, -17), 1 * s, 1 * s), INK.pale, { tone: 0.5 });
  p.paint(ellipse(...at(0.2, -27.6), 3 * s, 3.4 * s), INK.pale, { tone: 0.5 }).paint(curve([at(-3.6, -26), at(-3.4, -30), at(0, -32), at(3.4, -30), at(4.4, -28.4), at(0, -29.2), at(-2.4, -26)]), E, { tone: 0.7 });
  for (const dx of [0.2, 2]) p.paint(ellipse(...at(dx, -27.6), 0.4 * s, 0.5 * s), K, { tone: -2, edge: false });
  p.paint(limb(...at(-0.4, -25.8), 0.5 * s, ...at(2.4, -25.8), 0.5 * s), Y, { tone: 0.6 });
};

export const GUSTAV = {
  // 칼마르 항구. 배를 가리키는 다섯 살 아이와 아버지
  gaShips() {
    const p = seaView(false, 32);
    keep(p, 84, 34, 0.5, 0, O);
    sail(p, 20, 46, 0.72, P); sail(p, 52, 50, 0.9, P); cross(p, 76, 48, 14, 0.4);
    p.paint(flat(0, 56, SIZE, 40), L, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 6 === 0 || (Math.floor(x + Math.floor(y / 6) * 11) % 24 === 0) ? -0.9 : 0.1) });
    for (const x of [6, 90]) p.paint(limb(x, 70, 2, x, 52, 2), L, { tone: -0.2 }).paint(limb(x - 2, 58, 0.8, x + 2, 58, 0.8), D, { tone: 0.6 });
    man(p, 32, 66, 1.4, K, { cap: K, feather: W, beard: V, long: 0.9, hair: V, look: 0.8, right: [5.6, -10] });
    boy(p, 46, 66, 0.86, { look: 0.8, right: [7.8, -17], left: [-5, -12] });
    man(p, 70, 64, 1.2, P, { feather: Y, look: -0.8, pose: 'open' }); swede(p, 84, 65, 1.1, { look: -0.8 });
    return p;
  },
  // 막대기를 들고 뱀을 잡겠다는 아이와 유모
  gaForest() {
    const p = daylight();
    ridge(p, INK.leaf, 40, 10, 3, -0.8);
    pines(p, [[6, 50, 1.5], [22, 46, 1.2], [76, 46, 1.2], [92, 52, 1.6]], -0.3); field(p, 50, INK.grass, -0.1); pines(p, [[60, 52, 1.1], [40, 50, 1]], 0);
    // 풀숲의 뱀
    p.paint(curve([[62, 62], [68, 58], [74, 62], [80, 58], [86, 61], [86, 64], [80, 62], [74, 66], [68, 62], [63, 65]]), INK.leaf, { tone: -0.5, detail: (x) => (Math.floor(x) % 4 === 0 ? 1.4 : 0) }).paint(ellipse(61, 62.4, 3, 2), INK.leaf, { tone: 0.2 }).dot(Y, 4, 59.6, 61.6, 1, 1).line(R, 3, 58, 63, 54, 62, 0.6);
    p.paint(limb(47, 53, 1.1, 58, 38, 0.9), L, { tone: 0.8 }).paint(limb(55, 42, 0.6, 58, 43, 0.5), L, { tone: 0.8 });
    boy(p, 41, 64, 1.05, { look: 0.8, right: [6, -11] });
    gown(p, 20, 66, 1.35, O, L, { look: 0.8, reach: [8, -12] }); p.paint(curve([[15, 40], [15, 31], [20, 28.6], [25, 31], [25, 40], [23, 35], [17, 35]]), W, { tone: 0.8 }).paint(flat(16, 50, 8, 14), W, { tone: 0.6 });
    return p;
  },
  // 아들의 머리에 손을 얹는 아버지
  gaFather() {
    const p = hall({ ink: O, tone: -0.8, floor: L, rug: P });
    cross(p, 80, 52, 40, 0.8);
    p.paint(flat(34, 54, 28, 5, -0.2), O, { tone: 0.6 }); chair(p, 44, 56, 1.2, P);
    man(p, 44, 60, 1.35, K, { cap: null, hair: V, beard: V, long: 0.9, look: 0.8, right: [9.6, -11] });
    boy(p, 59, 63, 1, { look: -0.8, right: [1, -10] });
    axel(p, 16, 63, 1.25, { cap: null, look: 0.8 }); veiled(p, 80, 64, 1.2, { look: -0.8 });
    return p;
  },
  // 신분회의 앞에 선 열일곱 살 왕
  gaEstates() {
    const p = hall({ ink: O, tone: -0.8, glass: true, floor: L, rug: P });
    p.paint(flat(30, 50, 36, 7, -0.2), O, { tone: 0.6 }); chair(p, 48, 52, 1.2, P);
    king(p, 48, 54, 1.35, { bare: true, young: true, look: 0.4, pose: 'open' });
    p.paint(shape([[43, 20], [42, 14], [45.4, 16.6], [48, 12.6], [50.6, 16.6], [54, 14], [53, 20]], { round: 0.1 }), B, { tone: 1.2 });
    veiled(p, 28, 60, 1.15, { look: 0.8 }); axel(p, 68, 60, 1.25, { cap: null, look: -0.8, right: [2, -12], left: [-6, -13] }); sheet(p, 57, 42, 6, 8);
    man(p, 10, 66, 1.2, D, { cap: L, back: true }); man(p, 86, 66, 1.2, INK.leaf, { cap: K, back: true, feather: W }); person(p, 26, 70, 1.1, O, { hat: G, back: true, robe: false }); person(p, 72, 70, 1.1, L, { hat: H, back: true, robe: false });
    return p;
  },
  // 여섯 해에 걸쳐 갚을 은화
  gaChests() {
    const p = hall({ ink: O, tone: -1, floor: L });
    chest(p, 26, 66, 1.3); chest(p, 52, 68, 1.4); table(p, 78, 50, 14);
    for (let i = 0; i < 5; i += 1) for (let j = 0; j < 2 + (i % 3); j += 1) p.paint(ellipse(68 + i * 4.6, 49 - j * 1.3, 2, 1), V, { tone: 0.8 });
    axel(p, 80, 49, 1.15, { look: -0.8, right: [2, -8], left: [-5, -8] });
    king(p, 40, 56, 1.3, { young: true, bare: true, look: 0.8, pose: 'hip' });
    man(p, 12, 60, 1.2, X, { feather: W, look: 0.8, pose: 'fold', beard: L });
    gown(p, 58, 54, 1.05, O, L, { look: -0.4, reach: [-6, -12] }); p.paint(limb(51, 41, 0.6, 51, 35, 0.6), V, { tone: 1 }).paint(ellipse(51, 35, 2.6, 2), V, { tone: 1 });
    return p;
  },
  // 물망초를 넣은 편지와 두 사람
  gaLetter() {
    const p = room({ hearth: false });
    window0(p, 6, 12, 22, 34); window0(p, 68, 12, 22, 34);
    table(p, 48, 50, 15); sheet(p, 41, 47.6, 9, 3.6); candle(p, 58, 50);
    for (const [x, y] of [[53, 48], [55, 46.6], [56, 48.6]]) p.paint(ellipse(x, y, 1.3, 1.3), INK.water, { tone: 1.2 }).paint(ellipse(x, y, 0.5, 0.5), Y, { tone: 1.6 });
    king(p, 26, 65, 1.45, { young: true, bare: true, look: 0.8, right: [6.4, -16], left: [3, -16.4] }); p.paint(limb(27, 39.4, 0.8, 41, 43, 0.7), L, { tone: 1 });
    lady(p, 72, 66, 1.45, INK.water, Y, { look: -0.8, reach: [-6, -16.4] }); p.paint(limb(71, 40.4, 0.8, 57, 44, 0.7), L, { tone: 1 });
    return p;
  },
  // 난로 앞에 서서 편지를 태우지 못하는 왕
  gaStove() {
    const p = room({ night: true, hearth: true });
    p.paint(ellipse(78, 60, 22, 20), INK.dawn, { tone: 0.4, edge: false, clip: (x, y) => (Math.floor(x * 2) + Math.floor(y * 2)) % 2 === 0 && Math.hypot(x - 78, y - 60) < 20 });
    king(p, 54, 66, 1.5, { bare: true, young: true, look: 0.8, right: [5, -13] }); paper(p, 63, 46, 7, 8);
    veiled(p, 20, 65, 1.4, { look: 0.8, reach: [7, -12] }); table(p, 34, 54, 8); candle(p, 34, 54);
    return p;
  },
  // 신분회에서 지도를 펴고 말하는 왕
  gaMap() {
    const p = hall({ ink: O, tone: -0.8, floor: L });
    p.paint(flat(26, 8, 46, 32), C, { tone: 0.7 }).paint(limb(24, 7, 1.2, 74, 7, 1.2), L, { tone: 0.6 }).paint(limb(24, 41, 1.2, 74, 41, 1.2), L, { tone: 0.6 });
    p.paint(curve([[34, 38], [32, 26], [36, 14], [44, 10], [46, 18], [42, 26], [42, 36]]), INK.leaf, { tone: 0.6 }).paint(curve([[56, 12], [66, 12], [68, 26], [58, 24], [52, 20]]), P, { tone: 0.6 }).paint(curve([[52, 30], [68, 30], [69, 39], [50, 39]]), Y, { tone: 0.4 }).paint(limb(50, 26, 0.6, 69, 27, 0.6), INK.water, { tone: 0.6 });
    king(p, 24, 62, 1.45, { bare: true, look: 0.8, right: [10.6, -20] });
    axel(p, 78, 62, 1.25, { cap: null, look: -0.8 }); man(p, 92, 63, 1.1, D, { cap: L, look: -0.8 });
    for (const [x, ink, h] of [[12, O, G], [36, K, H], [54, INK.leaf, L], [70, L, V]]) person(p, x, 76, 1.1, ink, { back: true, hat: h, robe: false });
    return p;
  },
  // 베를린에 온 가르스 대위와 공주
  gaBerlin() {
    const p = daylight();
    timber(p, 6, 46, 1.1, 0, INK.tribe); timber(p, 26, 44, 1); keep(p, 72, 46, 0.62, 0.1, O);
    field(p, 46, INK.grass, 0); paving(p, 54, O, -0.3); woods(p, [[88, 50, 0.8], [52, 48, 0.6]]);
    king(p, 32, 66, 1.5, { young: false, feather: R, look: 0.8, right: [6, -12] });
    lady(p, 60, 66, 1.45, R, K, { look: -0.8, reach: [-7, -12] }); for (let i = -3; i <= 3; i += 1) p.paint(ellipse(60 + i * 1.5, 29.4 + i * i * 0.16, 0.8, 0.8), W, { tone: 1.4 });
    veiled(p, 82, 64, 1.25, { look: -0.8 }); swede(p, 12, 65, 1.2, { look: 0.8 });
    return p;
  },
  // 동생의 관 앞
  gaChapel() {
    const p = hall({ ink: O, tone: -1.1, night: true, floor: O });
    p.paint(flat(30, 50, 42, 13), P, { tone: 0.2, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.7 : 0.1) }).paint(shape([[32, 50], [36, 42], [66, 42], [70, 50]], { round: 0.1 }), P, { tone: 0.5 }).paint(limb(51, 42, 1.4, 51, 62, 1.4), Y, { tone: 0.8 }).paint(limb(31, 50, 1.2, 71, 50, 1.2), Y, { tone: 0.8 });
    p.paint(limb(40, 44, 0.8, 62, 43, 0.7), E, { tone: 1.2 }).paint(limb(43, 41.4, 0.7, 43.6, 46, 0.7), B, { tone: 1 });
    for (const x of [26, 76]) { p.paint(limb(x, 64, 1, x, 40, 0.9), B, { tone: 0.6 }); candle(p, x, 40); }
    kneeler(p, 20, 66, 1.4, D, { side: 1, hat: Y, skin: INK.pale }); hat(p, 36, 67, 0.7, V, A); axel(p, 84, 65, 1.2, { cap: null, look: -0.8 }); veiled(p, 8, 64, 1.15, { look: 0.8 });
    return p;
  },
  // 눈밭에서 병사에게 제 양말을 주는 왕
  gaBoots() {
    const p = winter(48);
    tents(p, [[14, 50, 0.7], [84, 50, 0.7]], D); swedes(p, [32, 42, 56], 52, 0.8);
    fire(p, 48, 72, 0.6);
    p.paint(flat(20, 58, 14, 6), L, { tone: 0.4 }); king(p, 28, 60, 1.35, { sit: true, lift: 6.4, look: 0.8, right: [9, -11], left: [-4, -10], boots: C });
    p.paint(curve([[39, 50], [43, 50], [43, 56], [48, 58], [47, 61], [40, 60]]), C, { tone: 0.8 });
    for (const x of [14, 20]) p.paint(curve([[x - 2, 60], [x + 2, 60], [x + 2, 67], [x + 5.4, 69], [x + 5, 71.4], [x - 2, 71]]), L, { tone: 0.6 });
    swede(p, 66, 66, 1.35, { look: -0.8, left: [-8, -12], boots: C }); swede(p, 84, 66, 1.25, { look: -0.8, pose: 'fold' });
    flakes(p, 30, 5); return p;
  },
  // 필라우 항구에 내린 함대와 난처한 선제후
  gaPillau() {
    const p = seaView(false, 30);
    for (const [x, y, s] of [[12, 36, 0.36], [30, 38, 0.44], [66, 38, 0.46], [88, 40, 0.5], [48, 46, 0.72]]) sail(p, x, y, s, P);
    p.paint(flat(0, 53, SIZE, 44), O, { tone: 0, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.9 : 0) });
    king(p, 34, 66, 1.45, { look: 0.8, pose: 'open' }); swedes(p, [6, 18], 64, 1.1);
    man(p, 64, 66, 1.4, INK.rome, { cap: null, look: -0.8, pose: 'fold', beard: L, robe: true }); man(p, 84, 65, 1.2, K, { cap: K, look: -0.8 });
    return p;
  },
  // 밤의 작은 보트. 모래톱에 걸린 배들
  gaBoat() {
    const p = seaView(true, 40);
    p.paint(curve([[56, 46], [70, 42], [90, 42], [100, 46], [100, 52], [60, 51]]), D, { tone: -0.9 });
    for (const [x, y] of [[74, 42], [84, 41], [92, 43]]) p.paint(ellipse(x, y - 9, 2.4, 2), INK.jin, { tone: 2 }).paint(ellipse(x - 4, y - 10, 3.4, 2.4), V, { tone: 0 });
    for (const x of [74, 84, 92]) person(p, x, 45, 0.6, INK.rzecz, { hat: L, tone: -0.4 });
    p.paint(curve([[12, 60], [20, 74], [66, 74], [78, 58], [62, 63], [28, 64]]), L, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.1) });
    king(p, 48, 62, 1.3, { sit: true, lift: 6.4, look: 0.8, left: [-1, -10], right: [2, -10] }); swede(p, 28, 62, 1.2, { sit: true, look: 0.8, left: [-4, -9], right: [5, -10] }); swede(p, 64, 61, 1.15, { sit: true, look: -0.8 });
    p.paint(curve([[12, 60], [20, 74], [66, 74], [78, 58], [64, 66], [26, 67]]), L, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.1) }).paint(limb(34, 56, 0.8, 16, 82, 0.8), L, { tone: 0.8 }).paint(ellipse(14.6, 84, 1.8, 4, 34), L, { tone: 0.8 });
    glitter(p, 80, 60); return p;
  },
  // 어깨에 총알이 박힌 왕과 외과의
  gaSurgeon() {
    const p = room({ night: true });
    p.paint(flat(14, 54, 56, 12), L, { tone: 0.2 }).paint(flat(8, 36, 5, 32), L, { tone: 0.4 }).paint(flat(14, 48, 56, 8), C, { tone: 0.5 });
    p.paint(curve([[14, 48], [15, 40], [24, 38], [30, 42], [30, 48]]), W, { tone: 0.8 }); sleeper(p, 25, 41, 6, { skin: INK.pale, hat: Y, beard: G });
    p.paint(curve([[31, 48], [32, 40], [40, 37], [46, 40], [46, 48]]), INK.pale, { tone: 0.5 }).paint(ellipse(38, 40.4, 2, 1.6), R, { tone: 0.6 }).paint(limb(31, 43, 1.4, 45, 46, 1.4), W, { tone: 0.9 });
    p.paint(curve([[42, 58], [43, 46], [54, 43], [68, 45], [72, 50], [72, 58]]), P, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.5) % 8 === 0 ? -0.8 : 0.1) });
    person(p, 56, 66, 1.45, C, { hat: V, skin: INK.tan, robe: false, legs: O, look: -0.8, left: [-9.4, -16], right: [-4, -13] }); bristle(p, 56, 66, 1.45, V, 0.4); p.paint(limb(41, 43, 0.5, 46, 41, 0.5), E, { tone: 1.2 });
    axel(p, 84, 66, 1.4, { cap: null, look: -0.8, pose: 'fold' }); table(p, 72, 58, 6); candle(p, 72, 58); p.paint(ellipse(70, 57.4, 3.4, 1.2), B, { tone: 0.8 });
    return p;
  },
  // 언 포도주를 사이에 두고 앉은 두 왕
  gaTwoKings() {
    const p = room({ hearth: true });
    p.paint(flat(39, 12, 18, 20), INK.far, { tone: 2.4 }); for (let i = 0; i < 12; i += 1) p.dot(W, 4, 40 + noise(i, 1, 2) * 16, 13 + noise(i, 2, 2) * 18, 1, 1);
    p.paint(limb(48, 12, 0.8, 48, 32, 0.8), L).paint(limb(39, 22, 0.8, 57, 22, 0.8), L);
    chair(p, 22, 62, 1.2, P); chair(p, 72, 62, 1.2, X);
    king(p, 24, 58, 1.4, { bare: true, sit: true, lift: 6.4, look: 0.8, right: [6, -11], left: [-3, -9] }); man(p, 70, 58, 1.45, X, { cap: null, beard: L, sit: true, lift: 6.4, look: -0.8, left: [-6, -11], right: [3, -9] });
    p.paint(limb(76.4, 50, 0.9, 77.4, 58, 0.8), L, { tone: 0.8 });
    table(p, 48, 54, 15); for (const x of [40, 57]) p.paint(shape([[x - 2, 46], [x + 2, 46], [x + 1, 50], [x + 1.6, 54], [x - 1.6, 54], [x - 1, 50]], { round: 0.2 }), V, { tone: 0.9 }).paint(ellipse(x, 46, 2.2, 0.8), INK.far, { tone: 1.4 });
    p.paint(curve([[46, 54], [46, 46], [48, 43], [50, 46], [50, 54]]), A, { tone: -0.2 }).paint(shape([[47, 40], [48.6, 37], [50, 40.4], [49, 43], [47, 43]]), INK.far, { tone: 1.8 });
    pastor(p, 6, 64, 1.1, { look: 0.8 }); return p;
  },
  // 빈의 궁정에 놓인 잿빛 모자
  gaHat() {
    const p = hall({ ink: D, tone: -0.7, glass: false, floor: O, rug: R });
    p.paint(shape([[30, 4], [66, 4], [68, 12], [28, 12]], { round: 0.1 }), F, { tone: 0.6 }).paint(flat(32, 12, 32, 28), Y, { tone: 0.2, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.7 : 0.1) }); for (const side of [-1, 1]) p.paint(curve([[48 + side * 2, 24], [48 + side * 7, 18], [48 + side * 13, 15], [48 + side * 13, 24], [48 + side * 11, 32], [48 + side * 8, 28], [48 + side * 6, 33], [48 + side * 3, 29]]), K, { tone: 0.6, detail: (x) => (Math.floor(x) % 3 === 0 ? 0.9 : 0) }).paint(limb(48 + side, 23, 1.4, 48 + side * 3.4, 16.4, 1.2), K, { tone: 0.6 }).paint(ellipse(48 + side * 4, 16, 1.8, 1.6), K, { tone: 0.8 }).paint(limb(48 + side * 5.6, 16.2, 0.5, 48 + side * 7.4, 17, 0.3), R, { tone: 0.8 }); p.paint(curve([[45, 22], [51, 22], [51, 32], [54, 38], [48, 36], [42, 38], [45, 32]]), K, { tone: 0.6 }).paint(ellipse(48, 27, 2, 2.6), R, { tone: 0.8 });
    p.paint(flat(38, 54, 20, 12), R, { tone: 0.2 }).paint(flat(36, 51, 24, 4, -0.2), B, { tone: 0.8 }).paint(ellipse(48, 51, 10, 2.6), R, { tone: 0.8 }); hat(p, 49, 49, 1.05);
    man(p, 22, 64, 1.4, K, { cap: null, beard: L, look: 0.8, robe: true, right: [7, -12] }); man(p, 76, 64, 1.35, F, { cap: K, feather: Y, look: -0.8, left: [-7, -13], beard: V, hair: V }); man(p, 8, 63, 1.15, R, { cap: null, robe: true, look: 0.8 }); lady(p, 92, 64, 1.1, INK.leaf, L, { look: -0.8 });
    return p;
  },
  // 어린 딸을 안고 작별하는 왕
  gaFarewell() {
    const p = hall({ ink: O, tone: -0.8, glass: true, floor: L, rug: P });
    crowd(p, 50, 0.8, 4, 30, -0.4); crowd(p, 50, 0.8, 68, 98, -0.4);
    king(p, 43, 64, 1.6, { bare: true, look: 0.6, left: [1, -12.6], right: [7.6, -10.6] });
    p.paint(curve([[50, 50], [51, 40], [56, 37], [61, 40], [63, 53], [56, 55]]), P, { tone: 0.7, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.7 : 0.1) }).paint(ellipse(56, 32.6, 4.4, 4.8), INK.pale, { tone: 0.6 }).paint(curve([[51, 33], [51, 28], [56, 26], [61, 28], [61.4, 34], [59, 30], [53, 30]]), L, { tone: 0.6 });
    for (const x of [54, 57]) p.paint(ellipse(x, 32.8, 0.6, 0.8), K, { tone: -2, edge: false }); p.paint(limb(54.4, 35.4, 0.3, 56.8, 35.4, 0.3), R, { tone: 0.6, edge: false }).paint(limb(52, 42, 1.2, 45, 46, 1), P, { tone: 0.9 }).paint(ellipse(44, 46.4, 1.3, 1.3), INK.pale, { tone: 0.8 });
    axel(p, 78, 65, 1.35, { cap: null, look: -0.8, pose: 'fold' }); lady(p, 20, 66, 1.35, R, K, { look: 0.8 });
    return p;
  },
  // 바닷가에 무릎 꿇은 왕과 삽
  gaUsedom() {
    const p = seaView(false, 36);
    for (const [x, y, s] of [[14, 42, 0.4], [34, 44, 0.5], [84, 44, 0.5], [60, 48, 0.66]]) sail(p, x, y, s, P);
    p.paint(curve([[-4, 60], [20, 55], [50, 58], [80, 54], [100, 57], [100, 100], [-4, 100]]), D, { tone: 0.3, detail: (x, y) => (cloud(x, y * 1.6, 9, 3) - 0.5) * 1.8 });
    kneeler(p, 40, 70, 1.6, D, { side: 1, hat: Y, skin: INK.pale }); hat(p, 58, 72, 0.7, V, A);
    p.paint(limb(66, 72, 1, 70, 46, 1), L, { tone: 0.8 }).paint(curve([[62, 70], [68, 70], [68, 77], [65, 79], [61.6, 76]]), I, { tone: 0.8 }); stones(p, 76, 74, 9, 5, 4, L);
    swede(p, 16, 68, 1.25, { look: 0.8, pose: 'fold' }); swede(p, 84, 66, 1.25, { look: -0.8, pose: 'fold' }); cross(p, 92, 68, 42, 0.7);
    return p;
  },
  // 슈테틴 성문 앞의 늙은 공작
  gaStettin() {
    const p = daylight();
    chapel(p, 74, 36, 0.8); wall(p, 50, 20, INK.terracotta, { towers: [8, 88] });
    p.paint(flat(34, 20, 28, 31), INK.terracotta, { tone: 0.2 }).paint(shape([[31, 21], [48, 6], [65, 21]], { round: 0.1 }), INK.roof, { tone: 0.2 }).paint(curve([[40, 51], [40, 38], [48, 31], [56, 38], [56, 51]]), L, { tone: -0.9 });
    field(p, 51, INK.grass, -0.1); p.paint(shape([[41, 51], [55, 51], [72, 98], [24, 98]], { round: 0 }), D, { tone: 0.1 });
    p.paint(flat(58, 56, 16, 3), L, { tone: 0.6 }).paint(limb(52, 60, 0.9, 82, 60, 0.9), L, { tone: 0.8 }); man(p, 68, 60, 1.35, INK.warlord, { cap: null, beard: W, long: 1.2, hair: W, robe: true, sit: true, lift: 6.4, look: -0.8, pose: 'fold' }); person(p, 82, 66, 1.15, O, { hat: L, look: -0.8, robe: false }); person(p, 56, 55, 1, O, { hat: L, look: -0.8, robe: false });
    king(p, 28, 66, 1.5, { look: 0.8, right: [7, -13] }); swedes(p, [4, 14], 64, 1.1); return p;
  },
  // 천막에서 긴 편지를 쓰는 왕
  gaTentLetter() {
    const p = starry(); snowField(p, 58);
    p.paint(curve([[4, 74], [10, 40], [22, 18], [48, 5], [74, 18], [86, 40], [92, 74]]), D, { tone: -0.4, detail: (x) => (Math.floor(Math.abs(x - 48)) % 13 === 0 ? -0.8 : 0.1) }).paint(curve([[18, 74], [22, 44], [34, 22], [48, 14], [62, 22], [74, 44], [78, 74]]), L, { tone: -0.9 });
    p.paint(limb(48, 4, 1, 48, -4, 0.8), L, { tone: 0.6 }); p.paint(ellipse(60, 48, 17, 15), INK.dawn, { tone: 0, edge: false, clip: (x, y) => (Math.floor(x * 2) + Math.floor(y * 2)) % 2 === 0 });
    king(p, 42, 60, 1.5, { bare: true, sit: true, lift: 6.4, look: 0.8, right: [8, -8.6], left: [1, -9] });
    table(p, 56, 56, 15); sheet(p, 47, 53.4, 12, 3); candle(p, 66, 56); p.paint(curve([[54, 54], [55, 46], [58, 42], [58, 48]]), W, { tone: 1 });
    man(p, 78, 68, 1.2, O, { look: -0.8, cap: null, left: [-6, -12] }); swede(p, 8, 70, 1.25, { look: 0.8, spear: true }); flakes(p, 26, 8); return p;
  },
  // 깨진 얼음에 허리까지 빠진 왕
  gaDemmin() {
    const p = winter(40);
    wall(p, 38, 12, INK.terracotta, { towers: [18, 50, 82] }); for (const [x, y] of [[20, 25], [48, 25], [80, 25]]) p.paint(ellipse(x, y, 2.4, 1.8), INK.jin, { tone: 1.6 }).paint(ellipse(x - 5, y - 1, 4, 2.6), V, { tone: 0.6 });
    p.paint(flat(0, 46, SIZE, 50), INK.far, { tone: 1.4, detail: (x, y) => (cloud(x * 0.6, y * 2, 10, 3) - 0.5) * 1.6 }); for (const x of [8, 20, 78, 90]) p.paint(limb(x, 54, 0.5, x + 1, 40, 0.4), INK.bamboo, { tone: 0.2 }).paint(limb(x + 3, 54, 0.5, x + 5, 43, 0.4), INK.bamboo, { tone: 0.2 });
    p.paint(curve([[26, 66], [34, 59], [48, 57], [62, 60], [68, 66], [60, 74], [44, 76], [32, 73]]), INK.sea, { tone: -0.3 });
    king(p, 48, 74, 1.5, { look: 0.8, pose: 'open', left: [-9, -13], right: [9, -13] });
    p.paint(curve([[28, 66], [36, 63], [48, 65], [60, 63], [66, 67], [59, 75], [44, 78], [32, 74]]), INK.sea, { tone: 0.2, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.3) * 1.4) % 4 === 0 ? 1 : 0) });
    for (const pts of [[[20, 70], [30, 66], [32, 74], [24, 78]], [[66, 62], [76, 62], [74, 70], [67, 69]], [[40, 80], [54, 79], [58, 84], [44, 86]]]) p.paint(shape(pts, { round: 0.1 }), W, { tone: 0.8 });
    man(p, 83, 72, 1.3, A, { feather: W, look: -0.8, left: [-9, -11], beard: L }); swede(p, 12, 66, 1, { look: 0.8, pose: 'open' }); return p;
  },
  // 늪길을 아는 대장장이
  gaSmith() {
    const p = gloom();
    ridge(p, INK.leaf, 34, 8, 6, -0.9); wall(p, 38, 10, O, { towers: [66, 88], from: 58 }); field(p, 40, INK.leaf, -0.9);
    for (const [x, y, w] of [[20, 50, 20], [80, 54, 22], [12, 74, 18], [84, 78, 20]]) p.paint(ellipse(x, y, w, 5), INK.water, { tone: -0.5, detail: (px, py) => (Math.floor(py + Math.sin(px * 0.3) * 1.2) % 3 === 0 ? 0.8 : 0) });
    p.paint(curve([[56, 42], [62, 42], [58, 54], [66, 66], [60, 98], [30, 98], [44, 66], [50, 54]]), L, { tone: 0.2 }); for (const [x, y] of [[6, 58], [30, 50], [74, 62], [92, 66], [20, 82]]) for (const d of [-2, 0, 2]) p.paint(limb(x + d, y, 0.4, x + d * 1.6, y - 11, 0.4), INK.bamboo, { tone: 0.2 }).paint(ellipse(x + d * 1.6, y - 11, 0.8, 1.8), L, { tone: 0.4 });
    person(p, 56, 68, 1.5, C, { hat: H, skin: INK.tan, robe: false, legs: O, look: -0.8, right: [9, -16], wear: () => p.paint(flat(52, 46, 8, 14), L, { tone: 0.4 }) }); bristle(p, 56, 68, 1.5, H, 0.6);
    king(p, 34, 70, 1.5, { look: 0.8, pose: 'hip' }); swedes(p, [6, 17], 70, 1.1); return p;
  },
  // 불타는 마그데부르크와 성문을 지키는 팔켄베르크
  gaMagdeburg() {
    const p = sky(INK.adobe, (y) => y / 22 - 0.6);
    for (const [x, y, s] of [[12, 40, 1.5], [44, 34, 1.7], [80, 40, 1.6]]) smoke(p, x, y - 8, s * 0.8, -1);
    timber(p, 8, 46, 1, -0.6, INK.tribe); timber(p, 88, 46, 1, -0.6); chapel(p, 48, 46, 0.9, -0.6); timber(p, 66, 46, 0.9, -0.7); timber(p, 28, 46, 0.9, -0.7);
    for (const [x, y, s] of [[8, 30, 0.7], [28, 30, 0.8], [66, 30, 0.8], [88, 28, 0.8], [52, 32, 0.6]]) fire(p, x, y, s);
    paving(p, 46, O, -0.9); stones(p, 14, 64, 12, 8, 4); stones(p, 84, 62, 12, 9, 7);
    p.paint(limb(58, 66, 1, 74, 28, 0.8), E, { tone: 1.2 });
    man(p, 50, 68, 1.55, I, { cap: null, band: P, beard: L, long: 0.6, look: 0.8, right: [6, -13], left: [-6, -10] }); person(p, 28, 66, 1.25, O, { hat: L, look: 0.8, robe: false, spear: true }); person(p, 76, 70, 1.25, INK.leaf, { hat: H, look: 0.8, robe: false }); fallen(p, 18, 80, 1.1, C); return p;
  },
  // 궁전을 향한 대포와 마중 나온 부인들
  gaBerlinGuns() {
    const p = daylight(); keep(p, 48, 42, 0.8, 0.2, O); field(p, 42, INK.grass, 0); paving(p, 52, O, -0.2);
    lady(p, 54, 57, 1.05, INK.leaf, L, { look: -0.6 }); lady(p, 66, 58, 1.15, INK.pompey, V, { look: -0.6 }); lady(p, 91, 58, 1.05, R, Y, { look: -0.8 }); veiled(p, 79, 59, 1.2, { look: -0.8 });
    cannon(p, 20, 78, 1.15); cannon(p, 60, 82, 1.2); king(p, 28, 66, 1.4, { bare: true, look: 0.8, right: [6, -12] }); hat(p, 37, 50, 0.55, V, A); swede(p, 8, 68, 1.2, { look: 0.8 }); swede(p, 88, 80, 1.2, { look: -0.8 }); return p;
  },
  // 틸리와 씨름하는 꿈
  gaDream() {
    const p = starry(); tents(p, [[12, 46, 0.7], [84, 46, 0.7], [66, 42, 0.5]], P); field(p, 46, INK.leaf, -0.9);
    // 꿈속의 구름
    p.paint(ellipse(56, 25, 34, 20), V, { tone: 0.5, detail: (x, y) => (cloud(x, y, 9, 2) - 0.5) * 1.2 }); for (const [x, y, r] of [[25, 40, 4], [21, 48, 2.6], [19, 54, 1.7]]) p.paint(ellipse(x, y, r, r * 0.8), V, { tone: 0.5 });
    man(p, 65, 41, 1.1, A, { cap: null, hair: W, beard: W, look: -0.8, left: [-6, -13], right: [-4, -11] }); king(p, 50, 41, 1.15, { bare: true, look: 0.8, right: [6, -20], left: [3, -13] });
    p.paint(flat(10, 72, 50, 5), L, { tone: 0.3 }); sleeper(p, 19, 66, 6, { skin: INK.pale, hat: Y, beard: G }); p.paint(curve([[26, 73], [27, 62], [40, 58], [58, 63], [61, 74]]), P, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.5) % 8 === 0 ? -0.8 : 0.1) }); hat(p, 72, 76, 0.7, V, A); p.paint(limb(66, 80, 0.8, 84, 60, 0.7), E, { tone: 1 }); fire(p, 88, 72, 0.6); return p;
  },
  // 투구에 끓이는 포도주 수프
  gaSoup() {
    const p = dusk(); ridge(p, INK.leaf, 40, 14, 4, -0.5); keep(p, 78, 34, 0.42, -0.1, O); vines(p, 42); field(p, 56, INK.grass, -0.2);
    for (const x of [40, 56]) p.paint(limb(x, 74, 0.8, 48, 50, 0.8), L, { tone: 0.6 }); p.paint(limb(48, 51, 0.5, 48, 58, 0.5), I, { tone: 0.8 }); helmet(p, 48, 66, 1.4); fire(p, 48, 76, 0.55);
    swede(p, 26, 64, 1.35, { sit: true, look: 0.8, right: [8, -10], cap: null }); p.paint(limb(37, 50, 0.6, 46, 59, 0.6), L, { tone: 0.9 }); swede(p, 70, 64, 1.35, { sit: true, look: -0.8, left: [-6, -10] }); swede(p, 88, 70, 1.25, { look: -0.8 }); p.paint(ellipse(10, 74, 7, 8), L, { tone: 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.1) }).paint(limb(4, 71, 0.6, 16, 71, 0.6), I, { tone: 0.9 }).paint(limb(4, 77, 0.6, 16, 77, 0.6), I, { tone: 0.9 }); return p;
  },
  // 마인츠의 겨울 궁정
  gaMainz() {
    const p = hall({ ink: D, tone: -0.7, glass: true, floor: L, rug: P });
    p.paint(limb(48, -2, 0.6, 48, 6, 0.6), B, { tone: 0.6 }).paint(ellipse(48, 9, 15, 2.6), B, { tone: 0.8 }); for (const x of [36, 42, 48, 54, 60]) flame(p, x, 5, 0.35);
    king(p, 40, 65, 1.5, { bare: true, look: 0.8, right: [7, -12] }); lady(p, 60, 66, 1.45, R, K, { look: -0.8, reach: [-7, -12] }); p.paint(shape([[55, 30], [54, 24], [57.4, 26.6], [60, 23], [62.6, 26.6], [66, 24], [65, 30]], { round: 0.1 }), B, { tone: 1.2 });
    man(p, 14, 64, 1.25, INK.france, { cap: null, look: 0.8, feather: null }); man(p, 27, 62, 1.1, INK.leaf, { cap: null, look: 0.8, hair: V }); axel(p, 80, 64, 1.25, { cap: null, look: -0.8 }); man(p, 92, 65, 1.1, INK.pompey, { cap: null, look: -0.8 }); return p;
  },
  // 새벽 강 건너의 보초
  gaLechDawn() {
    const p = dusk(); ridge(p, INK.leaf, 32, 9, 5, -0.7); woods(p, [[8, 40, 0.8], [90, 40, 0.8], [30, 38, 0.6]], -0.5); field(p, 38, INK.leaf, -0.6);
    p.paint(limb(66, 30, 0.8, 66, 44, 0.8), L, { tone: 0.4 }); musketeer(p, 60, 48, 0.95, Q, { cap: O, look: -0.6, beard: H }); fire(p, 74, 47, 0.35);
    p.paint(flat(0, 50, SIZE, 18), INK.water, { tone: 0.1, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.24) * 1.8) % 5 === 0 ? 1 : -0.1) }); for (const x of [30, 50, 70]) p.paint(limb(x, 56 + (x % 3), 0.5, x + 9, 56 + (x % 3), 0.5), INK.dawn, { tone: 1.6, edge: false });
    p.paint(curve([[-4, 70], [24, 65], [52, 70], [80, 66], [100, 70], [100, 100], [-4, 100]]), INK.grass, { tone: -0.2, detail: (x, y) => (cloud(x, y * 1.6, 9, 3) - 0.5) * 1.8 });
    fog(p, [[20, 48, 26, 4], [74, 52, 26, 4]], 1.4); king(p, 32, 80, 1.7, { look: 0.8, right: [7, -18] }); return p;
  },
  // 왕의 다리 뒤로 지나간 포탄
  gaIngolstadt() {
    const p = gloom(); wall(p, 42, 18, O, { towers: [14, 48, 82] }); for (const x of [30, 64]) p.paint(ellipse(x, 23, 3, 2.2), INK.jin, { tone: 1.8 }).paint(ellipse(x + 5, 20, 5, 3.2), V, { tone: 0.5 });
    mud(p, 42, -0.2);
    // 옆으로 쓰러진 흰 말
    p.paint(curve([[24, 74], [28, 65], [44, 62], [58, 65], [62, 74], [44, 78]]), W, { tone: 0.2 }).paint(curve([[56, 66], [64, 62], [72, 66], [80, 71], [79, 75], [70, 74], [60, 74]]), W, { tone: 0.4 }).dot(K, -1, 73, 69, 1.4, 1).paint(curve([[56, 66], [63, 61], [67, 63], [62, 67]]), V, { tone: 0 }); for (const [x, y] of [[32, 83], [40, 85], [52, 84], [58, 82]]) p.paint(limb(x + 1, 75, 1.8, x, y, 1.3), W, { tone: 0 }).paint(ellipse(x, y, 1.6, 1.3), K, { tone: 0.4 }); p.paint(curve([[25, 70], [16, 72], [12, 80], [20, 77], [26, 74]]), V, { tone: 0.2 }).paint(flat(38, 62, 12, 9), P, { tone: 0.3 });
    king(p, 56, 62, 1.45, { look: -0.6, right: [7, -10], left: [-7, -11] }); man(p, 82, 68, 1.3, A, { feather: Y, look: -0.8, left: [-8, -13] }); swede(p, 14, 66, 1.2, { look: 0.8, pose: 'open' }); p.paint(ellipse(74, 56, 2.2, 2.2), I, { tone: 0.6 }); for (const d of [4, 8, 12]) p.paint(limb(74 + d, 55.6, 0.5, 77 + d, 55, 0.4), V, { tone: 0.6, edge: false }); return p;
  },
  // 뮌헨의 거리. 묻힌 대포를 파낸다
  gaMunich() {
    const p = daylight(); timber(p, 6, 46, 1.2, 0, INK.tribe); timber(p, 90, 46, 1.2, 0, INK.tribe); for (const x of [40, 56]) p.paint(flat(x - 6, 14, 12, 32), INK.terracotta, { tone: 0.2, detail: (px, y) => (Math.floor(y) % 5 === 0 ? -0.7 : 0.1) }).paint(ellipse(x, 14, 7, 7.4), A, { tone: 0.4 }).paint(limb(x, 7, 0.7, x, 2, 0.6), B, { tone: 1 }); p.paint(flat(40, 30, 40, 16), INK.terracotta, { tone: 0 }); timber(p, 24, 46, 0.9);
    paving(p, 46, O, -0.1);
    p.paint(ellipse(66, 76, 26, 9), L, { tone: -0.8 }); stones(p, 90, 80, 8, 7, 5, L); p.paint(limb(50, 78, 3.6, 78, 70, 2.8), B, { tone: 0.7 }).paint(ellipse(79, 69.6, 2, 2.8), K, { tone: 0 }).paint(limb(56, 76.4, 4, 58, 75.8, 4), B, { tone: 1.1 });
    king(p, 34, 64, 1.45, { look: -0.4, left: [-9, -13], right: [5, -10] }); for (const [x, y] of [[18, 50], [15, 55], [20, 57], [12, 48]]) p.paint(ellipse(x, y, 1.1, 0.9), Y, { tone: 1.4 });
    person(p, 8, 72, 0.85, R, { hat: L, robe: false, pose: 'raise', look: 0.8 }); person(p, 20, 74, 0.8, INK.leaf, { hat: Y, robe: false, look: 0.6, right: [5, -20] }); person(p, 84, 68, 1.2, C, { hat: L, robe: false, look: -0.8, left: [-5, -10] }); p.paint(limb(78, 58, 0.8, 72, 72, 0.8), L, { tone: 0.8 }); return p;
  },
  // 뉘른베르크의 빵 줄
  gaHungry() {
    const p = gloom(); timber(p, 12, 48, 1.2, -0.2, INK.tribe); timber(p, 38, 46, 1.1, -0.2); timber(p, 88, 48, 1.2, -0.2, INK.tribe); chapel(p, 68, 44, 0.7, -0.2); paving(p, 48, O, -0.5);
    table(p, 20, 58, 14); for (const [x, y] of [[12, 56], [19, 55.6], [27, 56.4]]) bread(p, x, y, 1); man(p, 14, 57, 1.15, P, { cap: L, look: 0.8, right: [7, -9] });
    person(p, 40, 68, 0.95, O, { hat: INK.adobe, robe: false, look: -0.8, left: [-6, -12], skin: INK.pale }); gown(p, 53, 66, 1.2, L, H, { look: -0.8 }); person(p, 66, 67, 1.2, O, { hat: V, robe: true, look: -0.8, pose: 'fold' }); person(p, 78, 66, 1.15, INK.leaf, { hat: L, look: -0.8, pose: 'fold', robe: false }); person(p, 91, 68, 1.2, L, { hat: K, look: -0.8, robe: true });
    swede(p, 30, 78, 1.1, { look: 0.6, sit: true }); return p;
  },
  // 무릎 꿇은 나움부르크 사람들과 왕
  gaNaumburg() {
    const p = gloom(); chapel(p, 60, 46, 1.05, 0); timber(p, 10, 48, 1.2, -0.1, INK.tribe); timber(p, 32, 46, 1, -0.1); timber(p, 90, 48, 1.1, -0.1); paving(p, 48, O, -0.3);
    kneeler(p, 16, 62, 1.1, O, { side: 1, hat: L }); kneeler(p, 82, 62, 1.1, INK.leaf, { side: -1, hat: V }); kneeler(p, 22, 78, 1.25, INK.tribe, { side: 1, hat: C }); kneeler(p, 78, 78, 1.25, O, { side: -1, hat: L }); kneeler(p, 6, 72, 1.1, L, { side: 1, hat: H }); kneeler(p, 92, 70, 1.1, INK.pompey, { side: -1, hat: C });
    king(p, 48, 70, 1.6, { bare: true, look: -0.4, left: [-8, -12], right: [7, -11] }); pastor(p, 66, 58, 1.1, { look: -0.8, pose: 'fold' }); return p;
  },
  // 안개 낀 뤼첸의 아침 찬송
  gaMist() {
    const p = sky(V, (y) => 0.4 + y / 50); ridge(p, INK.rock, 38, 5, 3, 0.4); for (const x of [70, 82]) { p.paint(limb(x, 38, 1.2, x, 27, 1.2), L, { tone: 0.4 }); for (const a of [0.6, 2.2, 3.8, 5.3]) p.paint(limb(x, 27, 0.6, x + Math.cos(a) * 8, 27 + Math.sin(a) * 8, 0.8), L, { tone: 0.6 }); }
    field(p, 40, INK.grass, -0.8); fog(p, [[20, 38, 30, 6], [74, 40, 30, 6]]); swedes(p, [6, 17, 28, 62, 73, 84], 54, 0.95, { pose: 'fold' }); fog(p, [[48, 52, 50, 4]], 0.9);
    king(p, 44, 70, 1.6, { bare: true, look: 0.4, pose: 'fold' }); pastor(p, 66, 69, 1.4, { look: -0.8, left: [-3, -13], right: [2, -13] }); p.paint(flat(60.6, 48, 7, 5), L, { tone: 0.5 }).paint(flat(61.2, 47.4, 5.8, 4), C, { tone: 1 }); drum(p, 20, 78, 1.1); swede(p, 84, 74, 1.3, { pose: 'fold', look: -0.8 }); cross(p, 92, 72, 46, 0.7); fog(p, [[14, 66, 22, 3], [84, 64, 20, 3]], 0.8); return p;
  },
  // 안개 속을 홀로 달리는 흰 말
  gaWhiteHorse() {
    const p = sky(V, (y) => 0.2 + y / 50); field(p, 44, INK.grass, -0.8); fog(p, [[20, 44, 34, 8], [78, 42, 34, 8]]);
    for (const [x, y] of [[8, 50], [20, 48], [80, 48], [91, 51]]) rider(p, x, y, 0.6, x < 50 ? P : K, H, { hat: x < 50 ? Y : I, tone: 0.2 });
    fog(p, [[14, 48, 22, 6], [86, 48, 22, 6]], 0.8);
    const s = 1.75; const [x, y] = [46, 72];
    // 빈 안장에 고삐를 늘어뜨린 말. 목에 상처가 있다.
    standing(p, x, y, s, W, { saddle: P, mane: V });
    p.paint(ellipse(x + 13, y - 26, 2, 2.6), R, { tone: 0.8 }).paint(curve([[x + 12, y - 24], [x + 14, y - 24], [x + 13.6, y - 16], [x + 12, y - 15]]), R, { tone: 0.4, edge: false });
    p.paint(limb(x - 4, y - 24, 0.7, x - 7, y - 10, 0.6), L, { tone: 0.5 }).paint(ellipse(x - 7, y - 8.4, 1.9, 1.5), I, { tone: 1 });
    hat(p, 80, 80, 0.8, V, A); p.paint(limb(10, 86, 0.8, 30, 80, 0.7), E, { tone: 1.1 }); fog(p, [[40, 82, 40, 4]], 0.9); return p;
  },
  // 말 탄 채 교회 안에 늘어선 핀란드 기병들
  gaChurch() {
    const p = hall({ ink: O, tone: -1.1, night: true, floor: O });
    trooper(p, 13, 64, 1.05, { coat: H }); trooper(p, 34, 60, 0.95, { coat: L }); trooper(p, 82, 62, 1.05, { coat: H });
    p.paint(flat(40, 66, 34, 8), L, { tone: 0.4 }).paint(curve([[41, 67], [44, 60], [56, 58], [68, 60], [73, 67]]), P, { tone: 0.4, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.7 : 0.1) }).paint(limb(57, 58, 1.2, 57, 67, 1.2), Y, { tone: 0.8 }).paint(limb(42, 65, 1, 72, 65, 1), Y, { tone: 0.8 });
    for (const x of [38, 76]) candle(p, x, 72); p.paint(limb(38, 72, 0.8, 38, 82, 0.8), B, { tone: 0.6 }).paint(limb(76, 72, 0.8, 76, 82, 0.8), B, { tone: 0.6 });
    pastor(p, 58, 56, 1.1, { cap: K, beard: V, hair: V, look: -0.4, pose: 'fold' }); kneeler(p, 20, 82, 1.2, P, { side: 1, hat: Y, skin: INK.pale }); return p;
  },
  // 리다르홀름 교회의 관
  gaRiddarholm() {
    const p = hall({ ink: INK.terracotta, tone: -0.8, glass: true, floor: O, rug: K });
    for (const [x, ink] of [[27, R], [41, F], [55, Q], [69, X]]) p.paint(limb(x, 30, 0.6, x, 4, 0.6), L, { tone: 0.6 }).paint(curve([[x, 5], [x + 9, 7], [x + 8, 15], [x + 10, 23], [x + 4, 20], [x, 23]]), ink, { tone: 0.2 });
    p.paint(flat(26, 52, 44, 12), B, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) }).paint(shape([[28, 52], [33, 43], [63, 43], [68, 52]], { round: 0.1 }), B, { tone: 0.8 }); p.paint(shape([[42, 43], [41, 35], [44.8, 38.6], [48, 33], [51.2, 38.6], [55, 35], [54, 43]], { round: 0.1 }), Y, { tone: 1 }).paint(ellipse(48, 40.4, 1.4, 1.6), R, { tone: 1.2 }); p.paint(ellipse(48, 58, 4, 4), P, { tone: 0.6 }).paint(limb(48, 54.6, 0.7, 48, 61.4, 0.7), Y, { tone: 1.2 }).paint(limb(44.6, 58, 0.7, 51.4, 58, 0.7), Y, { tone: 1.2 });
    for (const x of [22, 74]) { p.paint(limb(x, 66, 1, x, 44, 0.9), B, { tone: 0.6 }); candle(p, x, 44); }
    veiled(p, 14, 66, 1.35, { look: 0.8 }); gown(p, 30, 72, 0.85, K, L, { look: 0.8 }); axel(p, 84, 66, 1.4, { cap: null, look: -0.8, beard: V, hair: V, pose: 'fold' }); swede(p, 64, 74, 1.1, { cap: null, look: -0.6, pose: 'fold' }); return p;
  },
};
