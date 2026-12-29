import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flakes, flame, glitter, ridge, sky, starry, waves } from './scene-parts.js';
import { board, capital, church, dromon, eternal, gothic, helm, landWalls, light, loaf, palace, reeds, scroll, soil, soldier } from './scenes-belisarius.js';
import { column, field, paving, sun, temple, woods } from './scenes-hellas.js';
import { sheep } from './scenes-jeanne.js';
import { bed } from './scenes-charlemagne.js';
import { chest, cypress, sheet, tentsFar, toga, veiled } from './scenes-shapur.js';
import { bristle, daylight, dusk, gloom } from './scenes-suleiman.js';
import { cart, goblet, smoke, snowPeaks, stones, tears } from './scenes-timur.js';

// 테오도리크 편의 장면. 라벤나의 궁과 배는 산타폴리나레 누오보 성당의 모자이크, 무덤은 지금도 남은 건물에서 떠올렸다.
// 막대기와 네 글자, 어머니의 옷은 이야기를 잇는 게임용 상징이다. 인물의 얼굴과 자리, 방의 모습도 각색이다.

const O = INK.goth, L = INK.leather, G = INK.bronze, C = INK.cream, W = INK.snow, R = INK.rome, D = INK.sand, E = INK.silver, B = INK.black, P = INK.pale, S = INK.steel, T = INK.stone, V = INK.leaf, Q = INK.terracotta, A = INK.water, Y = INK.ginger;
const spot = (p, x, y, r, ink, tone = 0.8) => p.paint(ellipse(x, y, r, r), ink, { tone });

// ---- 사람

const HAIR = [D, D, D, E];
// 테오도리크. 앞머리를 가지런히 자르고 이마에 붉은 돌 하나를 단 띠를 둘렀다. 콧수염은 어른이 되어서만 있다.
function theo(p, x, y, s, { age = 2, ink = O, robe = null, long = false, ...more } = {}) {
  const lift = more.sit ? 6.4 : 0, at = (dx, dy) => [x + dx * s, y + (dy + lift) * s], hair = HAIR[age];
  if (robe && !more.sit) p.paint(curve([at(-3.4, -16.6), at(3.4, -16.6), at(6, -9), at(6.6, -1), at(-6.6, -1), at(-6, -9)]), robe, { tone: -0.2 });
  person(p, x, y, s, ink, { skin: P, robe: long, legs: L, hat: hair, ...more, wear: more.back ? undefined : () => { p.paint(limb(...at(0, -15.4), 0.8 * s, ...at(0, -7), 0.8 * s), G, { tone: 0.9 }); spot(p, ...at(-2.8, -14.8), 0.8 * s, G, 1.2); spot(p, ...at(2.8, -14.8), 0.8 * s, G, 1.2); } });
  if (!more.back) {
    if (age > 1) p.paint(curve([at(-2.4, -17.2), at(0, -18), at(2.4, -17.2), at(1.4, -16.6), at(0, -17.2), at(-1.4, -16.6)]), hair, { tone: 0.6 });
    p.paint(limb(...at(-3.6, -22.6), 0.45 * s, ...at(3.6, -22.6), 0.45 * s), G, { tone: 1.2 }); spot(p, ...at(0, -22.6), 0.8 * s, R, 1.2);
  }
}
const goth = (p, x, y, s, ink = O, more = {}) => gothic(p, x, y, s, ink, more);
const warrior = (p, x, y, s, ink = O, more = {}) => gothic(p, x, y, s, ink, { armed: true, spear: true, ...more });
// 긴 치마에 땋은 머리의 고트 여인
function woman(p, x, y, s, ink, hair = Y, more = {}) {
  gown(p, x, y, s, ink, hair, more);
  for (const d of [-1, 1]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(x + d * 4 * s, y - (17.6 - k * 2) * s, 1.1 * s, 1.2 * s), hair, { tone: k % 2 ? 0.1 : 0.6 });
  p.paint(limb(x - 2.8 * s, y - 10.8 * s, 0.6 * s, x + 2.8 * s, y - 10.8 * s, 0.6 * s), G, { tone: 1 });
}
const mother = (p, x, y, s, { ink = O, hair = W, ...more } = {}) => veiled(p, x, y, s, ink, hair, { skin: P, ...more });
// 필경사 레온티아. 푸른 머리싸개
function clerk(p, x, y, s, more = {}) {
  gown(p, x, y, s, INK.sea, B, { skin: INK.skin, ...more });
  p.paint(curve([[x - 4.2 * s, y - 21.6 * s], [x - 4.8 * s, y - 25 * s], [x, y - 27.6 * s], [x + 4.8 * s, y - 25 * s], [x + 4.2 * s, y - 21.6 * s], [x, y - 23.6 * s]]), C, { tone: 0.7, detail: (u, v) => (Math.floor((u + v) / s) % 3 === 0 ? -0.7 : 0.2) });
}
const priest = (p, x, y, s, { hair = W, ink = L, ...more } = {}) => { person(p, x, y, s, ink, { robe: true, hat: hair, ...more, wear: more.back ? undefined : () => p.paint(limb(x - 2 * s, y - 15 * s, 0.9 * s, x - 1.4 * s, y - 3 * s, 0.9 * s), W, { tone: 0.7 }).paint(limb(x + 2 * s, y - 15 * s, 0.9 * s, x + 1.4 * s, y - 3 * s, 0.9 * s), W, { tone: 0.7 }) }); if (!more.back) bristle(p, x, y, s, hair, 1.1); };
const child = (p, x, y, s, ink = V, hair = D, more = {}) => person(p, x, y, s, ink, { skin: P, robe: true, hat: hair, ...more });

// ---- 물건과 집

// 천을 씌운 수레
const wagon = (p, x, y, s, cloth = C, tone = 0.3) => {
  cart(p, x, y, s);
  p.paint(curve([[x - 13 * s, y - 8 * s], [x - 14 * s, y - 17 * s], [x - 8 * s, y - 22 * s], [x + 7 * s, y - 22 * s], [x + 13 * s, y - 17 * s], [x + 12.6 * s, y - 8 * s]]), cloth, { tone, detail: (u) => (Math.floor((u - x) / s + 60) % 5 === 0 ? -0.8 : 0.1) });
  p.paint(ellipse(x + 11 * s, y - 13.4 * s, 2.6 * s, 5 * s), L, { tone: -1 });
};
const train = (p, list, cloth = [C, D, E]) => list.forEach(([x, y, s], i) => { ox(p, x + 25 * s, y, s * 0.8, i % 2 ? L : W); wagon(p, x, y, s, cloth[i % 3], i % 2 ? 0 : 0.3); });
// 통나무로 지은 고트 사람의 집 안
export function lodge({ night = false } = {}) {
  const p = new Pixels();
  p.paint(FULL, L, { tone: night ? -1 : -0.3, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.9 : Math.floor(y / 8) % 2 ? 0.2 : 0) + 0.7 - Math.hypot(x - 30, y - 44) / 60 });
  for (const x of [6, 90]) p.paint(flat(x - 3, 0, 6, 62), L, { tone: night ? -0.6 : 0.4, detail: (u) => (Math.floor(u) % 3 === 0 ? -0.6 : 0.2) });
  p.paint(shape([[0, 0], [96, 0], [96, 7], [48, 13], [0, 7]], { round: 0 }), D, { tone: night ? -1.4 : -0.5, detail: (x, y) => (Math.floor(x * 1.2 + y) % 4 === 0 ? -0.8 : 0.2) });
  soil(p, 60, L, night ? -0.9 : -0.2);
  return p;
}
export const hearth = (p, x, y, s) => { stones(p, x, y, 7 * s, 4 * s, 3); flame(p, x, y - 2 * s, 0.9 * s); };
// 붉은 벽돌이나 돌로 쌓은 성벽
const brick = (p, y, h, { tone = 0, gate = null, ink = Q, open = false } = {}) => {
  p.paint(flat(0, y - h, SIZE, h), ink, { tone, detail: (x, v) => (Math.floor(v) % 4 === 0 || Math.floor(x + (Math.floor(v / 4) % 2) * 4) % 9 === 0 ? -0.5 : 0.1) });
  for (let x = 0; x < SIZE; x += 6) p.paint(flat(x, y - h - 3.4, 3.6, 4), ink, { tone: tone + 0.3 });
  if (gate !== null) { for (const d of [-14, 14]) { p.paint(flat(gate + d - 5, y - h - 9, 10, h + 9), ink, { tone: tone + 0.3, detail: (x, v) => (Math.floor(v) % 4 === 0 ? -0.5 : 0.1) }); for (const k of [-5, -1, 3]) p.paint(flat(gate + d + k, y - h - 12, 2.4, 3.4), ink, { tone: tone + 0.5 }); } p.paint(curve([[gate - 7, y], [gate - 7, y - h * 0.5], [gate, y - h * 0.9], [gate + 7, y - h * 0.5], [gate + 7, y]]), open ? INK.dawn : L, { tone: open ? 1.8 : -0.6 }); }
};
// 왕의 긴 옷을 펼친 모습
const gownLaid = (p, x, y, s) => { p.paint(shape([[x - 6 * s, y - 13 * s], [x - 14 * s, y - 8 * s], [x - 12 * s, y - 4 * s], [x - 6 * s, y - 7 * s], [x - 7 * s, y + 8 * s], [x + 7 * s, y + 8 * s], [x + 6 * s, y - 7 * s], [x + 12 * s, y - 4 * s], [x + 14 * s, y - 8 * s], [x + 6 * s, y - 13 * s], [x, y - 11 * s]], { round: 0.1 }), O, { tone: 0.5, detail: (u) => (Math.floor((u - x) / s + 60) % 4 === 0 ? -0.7 : 0.2) }); p.paint(limb(x, y - 11 * s, 1.2 * s, x, y + 7 * s, 1.2 * s), G, { tone: 1 }).paint(limb(x - 7 * s, y + 7 * s, 1 * s, x + 7 * s, y + 7 * s, 1 * s), G, { tone: 1 }); for (let k = 0; k < 4; k += 1) spot(p, x, y - (8 - k * 4) * s, 0.8 * s, R, 1.2); };
const tally = (p, x, y, s, marks = 7, turn = 0) => { const [c, d] = [Math.cos(turn), Math.sin(turn)]; p.paint(limb(x, y, 1.1 * s, x + c * 18 * s, y + d * 18 * s, 1.1 * s), L, { tone: 1.2 }); for (let k = 0; k < marks; k += 1) { const t = (2 + k * 2) * s; p.line(B, 0, x + c * t - d * 1.2 * s, y + d * t + c * 1.2 * s, x + c * t + d * 1.2 * s, y + d * t - c * 1.2 * s, 0.5 * s); } };
// LEGI. ink가 어두우면 뚫린 자리, 밝으면 쓴 글씨
const LEGI = [[[0, 0], [0, 8]], [[0, 8], [4, 8]], [[7, 0], [7, 8]], [[7, 0], [11, 0]], [[7, 4], [10, 4]], [[7, 8], [11, 8]], [[18.4, 0], [14, 0]], [[14, 0], [14, 8]], [[14, 8], [18.4, 8]], [[18.4, 8], [18.4, 4.6]], [[18.4, 4.6], [16.6, 4.6]], [[22, 0], [22, 8]]];
const legi = (p, x, y, s, ink = B, tone = 0, w = 0.5) => { for (const [[a, b], [c, d]] of LEGI) p.line(ink, tone, x + a * s, y + b * s, x + c * s, y + d * s, w * s * 2); };
const plaque = (p, x, y, s) => { p.paint(shape([[x - 3 * s, y - 3 * s], [x + 25 * s, y - 3 * s], [x + 25 * s, y + 11 * s], [x - 3 * s, y + 11 * s]], { round: 0.06 }), G, { tone: 1.1 }); legi(p, x, y, s, B, 0, 0.7); };
// 돌 하나로 덮은 무덤
function tomb(p, x, y, s, tone = 0) {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  p.paint(shape([at(-20, 0), at(-20, -17), at(20, -17), at(20, 0)], { round: 0 }), W, { tone: tone - 0.7, detail: (u, v) => (Math.floor((v - y) / s + 60) % 4 === 0 || Math.floor((u - x) / s + 60 + (Math.floor((v - y) / s / 4 + 60) % 2) * 4) % 8 === 0 ? -0.6 : 0.1) });
  for (const d of [-13, 0, 13]) p.paint(curve([at(d - 4, 0), at(d - 4, -9), at(d, -13), at(d + 4, -9), at(d + 4, 0)]), INK.roof, { tone: tone - (d ? 0.5 : 1.2) });
  p.paint(flat(...at(-20.6, -19), 41.2 * s, 2.4 * s), W, { tone: tone + 0.2 });
  p.paint(shape([at(-15, -19), at(-15, -30), at(15, -30), at(15, -19)], { round: 0 }), W, { tone: tone - 0.5, detail: (u, v) => (Math.floor((v - y) / s + 60) % 4 === 0 ? -0.5 : 0.1) });
  p.paint(flat(...at(-16.6, -33), 33.2 * s, 3.4 * s), W, { tone: tone + 0.2, detail: (u) => (Math.floor((u - x) / s + 60) % 3 === 0 ? -0.8 : 0.2) });
  p.paint(curve([at(-17.4, -33), at(-15, -37.4), at(-8, -40.6), at(0, -41.6), at(8, -40.6), at(15, -37.4), at(17.4, -33)]), W, { tone: tone + 0.4 });
  for (const d of [-13, -8, -2.6, 2.6, 8, 13]) p.paint(flat(...at(d - 1, -39.6 + Math.abs(d) * 0.18), 2 * s, 3.4 * s), W, { tone: tone + 0.1 });
}

export const THEODORIC = {
  // 이긴 소식을 들고 온 심부름꾼과, 막 태어난 아기를 안은 어머니
  thNews() {
    const p = lodge();
    p.paint(curve([[62, 60], [62, 26], [74, 18], [86, 26], [86, 60]]), INK.dawn, { tone: 1.6 }); field(p, 95, V, -0.5);
    p.paint(limb(62, 60, 1.4, 62, 26, 1.4), L, { tone: 0.8 }).paint(limb(86, 60, 1.4, 86, 26, 1.4), L, { tone: 0.8 });
    standing(p, 78, 60, 0.8, INK.horse, { saddle: O });
    hearth(p, 54, 65, 0.8);
    bed(p, 4, 66, 34, O);
    mother(p, 24, 74, 1.3, { hair: C, reach: [3, -11] });
    p.paint(ellipse(28, 59, 6, 3.4, -20), W, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -0.7 : 0.2) }).paint(ellipse(32.4, 57, 2.2, 2.2), P, { tone: 0.8 });
    goth(p, 45, 93, 1.3, O, { hair: L, crown: true, pose: 'open' });
    goth(p, 74, 90, 1.25, V, { hair: Y, pose: 'raise', beard: false });
    for (const [x, y] of [[85, 88], [88, 92]]) p.paint(ellipse(x, y, 2.4, 1.2), L, { tone: 0.6 });
    return p;
  },
  // 막대기를 쥐고 배에 오르는 아이
  thHostage() {
    const p = dusk();
    waves(p, INK.sea, 44, 0.2); capital(p, 45, 0.2);
    dromon(p, 70, 66, 1.15, { sail: C, top: INK.byzantium });
    soil(p, 72, D, -0.2);
    p.paint(shape([[52, 73], [68, 63], [71, 65], [57, 77]], { round: 0 }), L, { tone: 0.6 });
    goth(p, 19, 90, 1.35, O, { hair: E, crown: true, pose: 'fold', look: 0.8 });
    mother(p, 34, 92, 1.2, { hair: C });
    theo(p, 54, 87, 0.86, { age: 0, look: -0.8, right: [4.6, -9.6] });
    tally(p, 58, 80, 0.6, 1, -1.2);
    soldier(p, 80, 89, 1.2, INK.byzantium, { look: -0.8 });
    return p;
  },
  // 황제의 궁에서 배운 네 글자
  thLetters() {
    const p = palace();
    p.paint(flat(26, 13, 45, 24), INK.roof, { tone: -0.8 }).paint(flat(24, 11, 49, 2.4), L, { tone: 0.8 }).paint(flat(24, 37, 49, 2.4), L, { tone: 0.8 });
    legi(p, 29, 19, 1.35, C, 4, 0.6);
    // 거꾸로 쓴 E
    for (const [a, b, c, d] of [[67, 25, 67, 33], [67, 25, 63, 25], [67, 29, 64, 29], [67, 33, 63, 33]]) p.line(C, 3, a, b, c, d, 0.9);
    board(p, 48, 72, 28);
    theo(p, 33, 71, 1.1, { age: 0, back: false, look: 0.8, pose: 'fold' }); clerk(p, 62, 72, 1.12, { reach: [-4.4, -13], look: -0.6 });
    p.paint(flat(20, 72, 56, 4, -0.2), L, { tone: 0.9 }).paint(flat(22, 76, 3, 16), L, { tone: 0 }).paint(flat(71, 76, 3, 16), L, { tone: 0 });
    for (const [x, y] of [[36, 72], [50, 71], [59, 73]]) sheet(p, x, y, 9, 4);
    tally(p, 24, 88, 1, 5, -0.05); p.paint(limb(66, 70, 0.4, 70, 62, 0.8), W, { tone: 1 });
    return p;
  },
  // 열 해 만에 돌아온 아들과 처음 보는 아우
  thHome() {
    const p = daylight();
    ridge(p, INK.far, 44, 9, 5, 0); woods(p, [[8, 47, 0.8], [88, 48, 0.9], [78, 46, 0.7]]);
    field(p, 45, V, -0.1);
    for (const [x, s] of [[24, 1], [64, 1.1]]) p.paint(flat(x - 11 * s, 38, 22 * s, 12), L, { tone: 0, detail: (u) => (Math.floor(u) % 5 === 0 ? -0.8 : 0.1) }).paint(shape([[x - 14 * s, 40], [x - 9 * s, 25], [x + 9 * s, 25], [x + 14 * s, 40]], { round: 0 }), D, { tone: 0, detail: (u, v) => (Math.floor(u * 1.2 + v) % 4 === 0 ? -0.9 : 0.2) }).paint(flat(x - 3, 42, 6, 8), B, { tone: 0.2 });
    smoke(p, 64, 25, 0.5, 0.4);
    standing(p, 80, 84, 1.05, INK.horse, { saddle: INK.byzantium });
    theo(p, 57, 88, 1.35, { age: 1, ink: C, robe: INK.byzantium, look: -0.8, pose: 'open' });
    goth(p, 24, 88, 1.35, O, { hair: E, crown: true, look: 0.8, pose: 'fold' });
    person(p, 40, 91, 0.98, V, { skin: P, hat: Y, look: 0.8, robe: true, left: [-5, -7], right: [4.4, -12] });
    gownLaid(p, 14, 80, 0.62);
    return p;
  },
  // 두 강이 만나는 성벽 위. 손에 쥔 열쇠
  thKept() {
    const p = daylight();
    ridge(p, INK.far, 40, 7, 8, 0.1);
    p.paint(flat(0, 38, SIZE, 30), V, { tone: 0, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 5) - 0.5) * 2.2 });
    p.paint(curve([[-4, 48], [30, 46], [56, 52], [100, 50], [100, 68], [-4, 68]]), INK.sea, { tone: 0.6, detail: (x, y) => (Math.floor(y * 1.3 + Math.sin(x * 0.3)) % 4 === 0 ? 0.9 : 0) });
    p.paint(curve([[-4, 56], [30, 55], [62, 60], [100, 57], [100, 68], [-4, 68]]), A, { tone: 1, detail: (x, y) => (Math.floor(y * 1.3 + Math.sin(x * 0.3)) % 4 === 0 ? 0.9 : 0) });
    brick(p, 76, 10, { ink: T, tone: 0.1 });
    p.paint(flat(0, 74, SIZE, 24), T, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 7 === 0 || Math.floor(x + (Math.floor(y / 7) % 2) * 7) % 15 === 0 ? -0.8 : 0.1) });
    p.paint(limb(82, 92, 0.8, 82, 34, 0.8), L, { tone: 0.6 }).paint(curve([[82, 36], [94, 34], [90, 42], [95, 50], [82, 49]]), O, { tone: 0.5 }); spot(p, 87, 42, 2.4, G, 1);
    theo(p, 48, 89, 1.4, { age: 1, look: 0.8, robe: C, right: [5.4, -12] });
    p.paint(ellipse(56.6, 72, 2.6, 2.6), S, { tone: 0.8 }).paint(ellipse(56.6, 72, 1.2, 1.2), T, { tone: -0.6 }).paint(limb(57, 74, 0.7, 60, 81, 0.7), S, { tone: 1 }).paint(limb(60, 81, 0.6, 62, 79.6, 0.6), S, { tone: 1 });
    clerk(p, 27, 91, 1.22, { reach: [4.4, -11], look: 0.8 }); sheet(p, 34, 78, 8, 7);
    warrior(p, 70, 90, 1.25, V, { hair: L, look: -0.8 });
    return p;
  },
  // 끝이 보이지 않는 수레 행렬
  thRoad() {
    const p = dusk();
    ridge(p, INK.far, 40, 13, 4, -0.2); ridge(p, INK.far, 46, 8, 9, 0.2);
    soil(p, 45, D, -0.1);
    p.paint(curve([[-4, 98], [30, 72], [70, 60], [96, 52], [70, 47], [62, 45], [66, 45], [80, 47], [104, 52], [100, 66], [70, 74], [54, 98]]), L, { tone: 0.6, detail: (x, y) => (Math.floor(y - x * 0.2) % 5 === 0 ? -0.5 : 0.1) });
    for (let i = 0; i < 9; i += 1) wagon(p, 60 + i * 4.2, 47 + i * 0.7, 0.13 + i * 0.012, C, 0.2);
    train(p, [[70, 61, 0.42], [40, 70, 0.6]]);
    train(p, [[16, 90, 0.95]]);
    for (const [x, y, s, c] of [[62, 72, 0.7, V], [70, 74, 0.6, R], [78, 72, 0.7, O]]) woman(p, x, y, s, c, Y);
    theo(p, 74, 92, 1.2, { age: 1, look: -0.8 }); goth(p, 88, 93, 1.2, O, { hair: E, crown: true, look: -0.8 });
    child(p, 59, 92, 0.76); sheep(p, 51, 94, 0.7);
    return p;
  },
  // 키루스의 천막. 아버지의 마지막 밤
  thCyrrhus() {
    const p = starry();
    p.paint(shape([[-4, 98], [4, 30], [48, 2], [92, 30], [100, 98]], { round: 0.05 }), O, { tone: -1, detail: (x, y) => (Math.floor(Math.atan2(y - 0, x - 48) * 22 + 90) % 4 === 0 ? -0.8 : 0.4) });
    p.paint(limb(48, 4, 1.4, 48, 62, 1.6), L, { tone: 0.2 });
    soil(p, 60, L, -0.8);
    p.paint(limb(76, 62, 0.9, 76, 47, 0.8), G, { tone: 0.6 }); light(p, 76, 46);
    bed(p, 8, 68, 58, O);
    sleeper(p, 18, 64, 5.4, { skin: P, hat: E, beard: E, side: 1 });
    p.paint(curve([[24, 63], [40, 58], [64, 66], [66, 78], [24, 78]]), INK.hide, { tone: 0.4, detail: (x, y) => (noise(Math.floor(x), Math.floor(y / 2), 3) - 0.5) * 1.6 });
    kneeler(p, 46, 92, 1.4, O, { side: -1, hat: D, skin: P });
    p.paint(ellipse(33, 80, 1.8, 1.6), P, { tone: 0.6 });
    tally(p, 50, 91, 0.9, 7, -0.1);
    mother(p, 74, 90, 1.25, { hair: C, look: -0.6 }); person(p, 88, 91, 1.05, V, { skin: P, hat: Y, look: -0.8, pose: 'fold' });
    return p;
  },
  // 강을 사이에 둔 두 테오도리크
  thTwo() {
    const p = gloom();
    ridge(p, INK.roof, 30, 22, 7, 0.6); ridge(p, INK.far, 46, 16, 3, 0); p.paint(shape([[26, 98], [28, 62], [70, 62], [70, 98]], { round: 0 }), T, { tone: -1.1, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 4) - 0.5) * 2.2 });
    p.paint(curve([[-4, 98], [-4, 40], [16, 38], [30, 50], [34, 98]]), T, { tone: 0, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 6) - 0.5) * 2.2 }).paint(curve([[100, 98], [100, 52], [80, 52], [66, 62], [62, 98]]), T, { tone: -0.2, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 9) - 0.5) * 2.2 });
    p.paint(shape([[47, 62], [53, 62], [57, 70], [53, 80], [62, 98], [35, 98], [42, 81], [47, 71]], { round: 0.6 }), A, { tone: 0.6, detail: (x, y) => (Math.floor(y * 0.9 + Math.sin(x * 0.5) * 2) % 5 === 0 ? 1.2 : 0) });
    for (const [x, y, s] of [[4, 44, 0.6], [11, 43, 0.6], [24, 48, 0.6]]) warrior(p, x, y, s, V, { hair: L });
    rider(p, 14, 66, 1.05, V, L, { hat: L, skin: P, run: false, hand: [9, -20], saddle: R });
    bristle(p, 14.6, 65, 1.05, L, 1);
    theo(p, 74, 86, 1.35, { look: -0.8, robe: O, pose: 'hip' });
    for (const [x, y, s, c] of [[88, 74, 0.85, V], [94, 78, 0.85, R], [90, 90, 1, L]]) woman(p, x, y, s, c, Y, { look: -0.6 });
    wagon(p, 86, 58, 0.45, C, 0);
    return p;
  },
  // 누이의 병상과 물수건
  thSister() {
    const p = palace({ night: true, drape: O });
    p.paint(limb(80, 62, 0.9, 80, 47, 0.8), G, { tone: 0.6 }); light(p, 80, 46);
    bed(p, 10, 68, 56, R);
    sleeper(p, 20, 64, 5, { skin: P, hat: D, side: 1 });
    for (let k = 0; k < 5; k += 1) p.paint(ellipse(15 - k * 0.4, 66 + k * 3, 1.7, 2), D, { tone: k % 2 ? 0.1 : 0.6 });
    p.paint(flat(18.6, 58.4, 5.6, 2.4), W, { tone: 0.9 });
    p.paint(curve([[25, 63], [42, 60], [64, 66], [66, 78], [25, 78]]), O, { tone: 0.5, detail: (x, y) => (Math.floor(x + y * 0.5) % 7 === 0 ? -0.8 : 0.2) });
    theo(p, 44, 92, 1.3, { look: -0.8, left: [-6, -13], sit: false });
    p.paint(curve([[33, 76], [38, 75], [38, 82], [34, 83]]), W, { tone: 0.7 });
    woman(p, 72, 91, 1.25, V, Y, { reach: [-4, -11], look: -0.6 }); p.paint(curve([[60, 77], [69, 77], [67, 82], [62, 82]]), G, { tone: 0.8 }).paint(ellipse(64.6, 77, 4.2, 1.2), A, { tone: 1.4 });
    return p;
  },
  // 깊은 골짜기의 물을 사이에 두고 이야기하는 두 사람
  thAcross() {
    const p = daylight();
    ridge(p, INK.far, 38, 24, 11, 0); p.paint(shape([[26, 98], [28, 62], [70, 62], [70, 98]], { round: 0 }), T, { tone: -1.1, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 4) - 0.5) * 2.2 }); woods(p, [[8, 44, 0.8], [18, 42, 0.7], [84, 44, 0.8], [92, 46, 0.9]], -0.2);
    p.paint(curve([[-4, 98], [-4, 42], [20, 41], [34, 47], [36, 62], [33, 98]]), T, { tone: 0.1, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 2) - 0.5) * 2.2 }).paint(curve([[100, 98], [100, 43], [76, 42], [62, 48], [60, 64], [64, 98]]), T, { tone: -0.1, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 8) - 0.5) * 2.2 });
    field(p, 200); p.paint(flat(-1, 40, 26, 4), V, { tone: 0 }).paint(flat(74, 41, 26, 4), V, { tone: 0 });
    p.paint(shape([[47, 62], [53, 62], [57, 70], [53, 80], [62, 98], [35, 98], [42, 81], [47, 71]], { round: 0.6 }), A, { tone: 0.8, detail: (x, y) => (Math.floor(y * 0.8 + Math.sin(x * 0.6) * 2) % 5 === 0 ? 1.3 : 0) });
    for (const [x, y] of [[42, 76], [53, 88], [51, 68]]) p.paint(ellipse(x, y, 3.4, 2), T, { tone: 0.4 }).paint(ellipse(x, y + 1.8, 4.4, 0.8), W, { tone: 0.8, edge: false });
    theo(p, 22, 84, 1.4, { look: 0.8, pose: 'open' });
    toga(p, 76, 84, 1.4, { stripe: INK.byzantium, look: -0.8, pose: 'point', left: [-8, -14], right: [5, -7.4] });
    for (const [x, y] of [[6, 48], [13, 47]]) warrior(p, x, y, 0.5, O, {});
    for (const [x, y] of [[86, 48], [93, 49]]) soldier(p, x, y, 0.5, INK.byzantium);
    clerk(p, 7, 88, 1, { look: 0.8, reach: [4, -11] }); sheet(p, 13, 78, 6, 5);
    return p;
  },
  // 다리를 끊는 새벽
  thWagons() {
    const p = sky(INK.dawn, (y) => -0.6 + y / 34);
    ridge(p, INK.roof, 40, 26, 13, 0);
    p.paint(curve([[-4, 98], [-4, 48], [24, 47], [31, 54], [27, 98]]), T, { tone: -0.5, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 4) - 0.5) * 2.2 }).paint(curve([[100, 98], [100, 56], [68, 55], [63, 62], [70, 98]]), T, { tone: 0.1, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 7) - 0.5) * 2.2 });
    p.paint(shape([[27, 60], [66, 62], [70, 98], [27, 98]], { round: 0.1 }), B, { tone: 0.2 });
    p.paint(shape([[26, 99], [29, 91], [67, 91], [71, 99]], { round: 0 }), A, { tone: 0, detail: (x, y) => (Math.floor(y + x * 0.3) % 4 === 0 ? 1 : 0) });
    // 끊어져 늘어진 다리
    for (const [x, y, t] of [[31, 56, 0.9], [33.6, 60, 1.1], [35, 65, 1.3], [35.6, 70, 1.4]]) p.paint(limb(x, y, 0.9, x + Math.cos(t) * 5, y + Math.sin(t) * 2, 0.9), L, { tone: 0.6 });
    p.paint(limb(30, 48, 1.2, 30, 57, 1.2), L, { tone: 0.6 }).paint(limb(30, 50, 0.4, 37, 72, 0.4), D, { tone: 0.4 }).paint(limb(65, 47, 1.2, 65, 58, 1.2), L, { tone: 0.8 }).paint(limb(65, 49, 0.4, 61, 74, 0.4), D, { tone: 0.6 });
    for (const [x, y, s, c] of [[6, 47, 0.4, C], [17, 48, 0.46, E]]) wagon(p, x, y, s, c, 0);
    for (const [x, c] of [[24, V], [27.6, R], [20, D]]) person(p, x, 50, 0.52, c, { skin: P, hat: Y, robe: true, pose: 'raise' });
    flame(p, 9, 42, 0.5); smoke(p, 9, 38, 0.6, -0.4);
    p.paint(limb(76, 88, 0.8, 70, 74, 0.8), L, { tone: 0.8 });
    person(p, 76, 90, 1.35, O, { skin: P, robe: false, legs: L, hat: Y, look: -0.8, left: [-5.6, -10], right: [4, -9] });
    p.paint(shape([[66, 70], [71, 72], [70, 78], [65, 76]], { round: 0.3 }), S, { tone: 0.8 });
    mother(p, 90, 91, 1.25, { hair: W, look: -0.6 }); tears(p, 90, 91, 1.25);
    return p;
  },
  // 집정관의 옷을 입은 왕과 말 탄 동상
  thConsul() {
    const p = daylight();
    church(p, 74, 47, 0.95, 0); paving(p, 46, T, 0.1);
    for (const x of [6, 18]) column(p, x, 16, 32, 0.85, W, 0.1); p.paint(flat(0, 11, 26, 5), W, { tone: 0.4 });
    p.paint(flat(34, 40, 18, 20), T, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.6 : 0.1) }).paint(flat(32, 38, 22, 3), T, { tone: 0.8 });
    rider(p, 43, 38, 0.86, G, G, { hat: G, skin: G, run: false, saddle: G, hand: [6, -18], tone: 0.8 });
    toga(p, 48, 90, 1.5, { stripe: INK.byzantium, hair: D, skin: P, pose: 'open' });
    p.paint(curve([[44.4, 64.2], [48, 63], [51.6, 64.2], [50, 65.2], [48, 64.2], [46, 65.2]]), D, { tone: 0.6 });
    p.paint(curve([[44, 67], [54, 67], [57, 86], [50, 88], [48, 74]]), INK.byzantium, { tone: 0.6, detail: (x, y) => (Math.hypot((x % 5) - 2.5, (y % 5) - 2.5) < 1.2 ? 1.6 : 0) });
    clerk(p, 27, 92, 1.2, { look: 0.8, reach: [4, -12] }); scroll(p, 33, 77, 7);
    goth(p, 72, 91, 1.35, O, { hair: E, look: -0.8, pose: 'hip' }); p.paint(limb(80, 78, 0.6, 88, 91, 0.6), S, { tone: 0.8 });
    for (const [x, c] of [[86, V], [93, R], [8, D]]) person(p, x, 78, 0.9, c, { robe: true });
    return p;
  },
  // 물이 끊긴 성벽 앞, 돌아온 누이
  thWalls() {
    const p = dusk();
    landWalls(p, 50, 0.2); church(p, 52, 21, 0.55, 0.2);
    soil(p, 49, D, -0.2);
    // 끊긴 물길
    for (const x of [-2, 12]) p.paint(curve([[x, 66], [x, 44], [x + 14, 44], [x + 14, 66], [x + 11, 66], [x + 11, 53], [x + 7, 50], [x + 3, 53], [x + 3, 66]], { round: 0 }), Q, { tone: 0.3, detail: (u, v) => (Math.floor(v) % 4 === 0 ? -0.5 : 0.1) });
    p.paint(flat(-2, 41, 29, 3.6), T, { tone: 0.6 }); stones(p, 34, 67, 7, 7, 5, Q);
    p.paint(ellipse(30, 69, 9, 1.8), A, { tone: 1 }).paint(limb(27, 44, 0.8, 28.4, 68, 1.4), A, { tone: 1.6 });
    train(p, [[82, 68, 0.36]]);
    theo(p, 46, 91, 1.4, { look: 0.8, pose: 'fold' });
    woman(p, 65, 92, 1.32, R, D, { look: -0.6, reach: [-5, -12] });
    chest(p, 86, 91, 16, 10); for (let k = 0; k < 7; k += 1) p.paint(ellipse(80 + k * 2, 80.6 - (k % 2), 1.6, 1), G, { tone: 1.3 });
    tentsFar(p, [70, 88], 60, 0.55, O);
    return p;
  },
  // 한 겨레가 통째로 나선 길
  thPlea() {
    const p = sky(INK.far, (y) => 1 + y / 40);
    snowPeaks(p, 42, 6); soil(p, 43, D, 0.2);
    p.paint(curve([[-4, 80], [40, 62], [80, 54], [98, 46], [104, 50], [80, 62], [50, 76], [20, 98], [-4, 98]]), L, { tone: 0.7, detail: (x, y) => (Math.floor(y + x * 0.4) % 5 === 0 ? -0.5 : 0.1) });
    for (let i = 0; i < 11; i += 1) wagon(p, 92 - i * 4, 46 + i * 1.1, 0.12 + i * 0.012, [C, D, E][i % 3], 0.2);
    train(p, [[44, 64, 0.5], [10, 74, 0.7]]);
    for (const [x, y, s, c] of [[68, 62, 0.55, V], [74, 63, 0.5, R], [60, 66, 0.6, O]]) woman(p, x, y, s, c, Y);
    ox(p, 70, 74, 0.6, L); sheep(p, 84, 72, 0.6); sheep(p, 91, 75, 0.6);
    theo(p, 40, 93, 1.4, { robe: O, look: 0.8, pose: 'point' });
    goth(p, 62, 93, 1.3, D, { hair: L, look: -0.8, pose: 'fold' });
    for (const x of [72, 81]) p.paint(flat(x - 3.6, 83, 7.2, 9), L, { tone: 0.6, detail: (u) => (Math.floor(u) % 3 === 0 ? -0.6 : 0.2) }).paint(limb(x - 3.8, 85, 0.5, x + 3.8, 85, 0.5), INK.iron, { tone: 0.8 }).paint(ellipse(x, 83, 3.6, 1.2), B, { tone: 0.4 });
    mother(p, 16, 95, 1.2, { look: 0.8 }); child(p, 91, 93, 0.8, R);
    flakes(p, 24, 7);
    return p;
  },
  // 싸움옷 위에 어머니가 짠 긴 옷을 걸치는 새벽
  thRobe() {
    const p = sky(INK.night, (y) => -0.2 + y / 17);
    for (let i = 0; i < 14; i += 1) p.dot(C, 3, Math.floor(noise(i, 1, 4) * 96), Math.floor(noise(i, 2, 4) * 22));
    ridge(p, INK.roof, 46, 13, 5, -0.4);
    for (let i = 0; i < 40; i += 1) p.dot(INK.dawn, 4, Math.floor(noise(i, 3, 5) * 95), Math.floor(43 + noise(i, 4, 5) * 9), 1, 1);
    p.paint(curve([[-4, 56], [40, 52], [100, 57], [100, 62], [-4, 62]]), INK.sea, { tone: 0.4, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.3)) % 3 === 0 ? 1.4 : 0) });
    soil(p, 60, L, -0.5);
    p.paint(shape([[76, 98], [80, 30], [104, 14], [104, 98]], { round: 0 }), O, { tone: -0.2, detail: (x, y) => (Math.floor(x * 0.8 + y * 0.1) % 6 === 0 ? -0.8 : 0.1) });
    soldier(p, 48, 91, 1.55, O, { metal: S, plain: S, look: -0.8, pose: 'open' });
    p.paint(curve([[43, 66], [53, 66], [58, 78], [60, 90], [54, 91], [52, 76], [44, 76], [42, 91], [36, 90], [38, 78]]), O, { tone: 0.8, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.7 : 0.2) });
    for (const d of [-1, 1]) for (let k = 0; k < 5; k += 1) spot(p, 48 + d * (4.4 + k * 0.7), 72 + k * 4, 0.9, k % 2 ? R : G, 1.4);
    mother(p, 25, 92, 1.4, { look: 0.8, reach: [6.4, -12] });
    p.paint(curve([[34, 74], [41, 68], [42, 80], [36, 90]]), O, { tone: 0.6 }).paint(limb(35, 89, 0.7, 42, 81, 0.7), G, { tone: 1 });
    woman(p, 71, 92, 1.32, R, D, { look: -0.6, reach: [-4, -11] }); p.paint(ellipse(64, 78, 3.4, 4.4), O, { tone: 0.4 }).paint(ellipse(64, 78, 1.2, 1.5), G, { tone: 1.2 });
    return p;
  },
  // 두 번 돌아선 장군
  thTufa() {
    const p = palace({ drape: INK.odoacer });
    p.paint(curve([[66, 62], [66, 26], [76, 17], [87, 26], [87, 62]]), INK.dawn, { tone: 1.4 }); for (const [x, h, c] of [[67, 9, C], [72, 13, Q], [77, 8, C], [82, 11, Q]]) p.paint(flat(x, 62 - h, 5, h), c, { tone: -0.1 }).paint(shape([[x - 0.4, 62.4 - h], [x + 2.5, 59 - h], [x + 5.2, 62.4 - h]], { round: 0 }), INK.tribe, { tone: 0.2 });
    p.paint(flat(0, 62, SIZE, 36), T, { tone: 0, detail: (x, y) => ((Math.floor(x / 7) + Math.floor((y - 62) / 5)) % 2 ? 0.5 : -0.3) });
    theo(p, 27, 89, 1.45, { look: 0.8, robe: O, pose: 'fold' });
    kneeler(p, 57, 91, 1.45, INK.yellow, { side: -1, hat: Y, skin: P }); p.paint(limb(47, 90, 0.7, 62, 93, 0.7), S, { tone: 1.2 }).paint(limb(58, 90, 0.7, 57, 95, 0.7), G, { tone: 1 });
    // 바닥의 그림자는 다른 쪽을 가리킨다
    p.paint(curve([[62, 93], [76, 90], [90, 84], [94, 86], [80, 94], [66, 97]]), T, { tone: -1.6, edge: false });
    for (const [x, c] of [[78, V], [88, O]]) warrior(p, x, 82, 1.1, c, { hair: x > 80 ? D : L, look: -0.8 });
    goth(p, 9, 90, 1.25, V, { hair: E, look: 0.8 });
    return p;
  },
  // 헛간 하나에 들어찬 사람들과 주교
  thPavia() {
    const p = new Pixels();
    p.paint(FULL, Q, { tone: -0.9, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + (Math.floor(y / 5) % 2) * 5) % 10 === 0 ? -0.5 : 0.2) + 0.7 - Math.hypot(x - 50, y - 40) / 46 });
    for (const x of [14, 48, 82]) { p.paint(curve([[x - 13, 54], [x - 13, 26], [x - 9, 13], [x, 8], [x + 9, 13], [x + 13, 26], [x + 13, 54]]), INK.night, { tone: x === 48 ? 0.2 : -0.4 }); }
    for (const x of [31, 65]) column(p, x, 18, 38, 0.95, W, -0.2);
    p.paint(limb(48, 14, 1, 48, 36, 1), G, { tone: 1.1 }).paint(limb(42, 21, 1, 54, 21, 1), G, { tone: 1.1 }); p.paint(flat(38, 38, 20, 16), W, { tone: 0.1 }); light(p, 42, 38); light(p, 54, 38);
    soil(p, 54, T, -0.6);
    for (const [x, y, c, h, side] of [[10, 62, O, Y, 1], [34, 63, V, D, -1], [70, 62, R, L, 1], [90, 65, D, Y, -1], [16, 74, L, D, -1], [80, 76, O, L, 1]]) { sleeper(p, x, y, 3.6, { skin: P, hat: h, side }); p.paint(curve([[x + side * 4, y - 3], [x + side * 14, y - 4], [x + side * 19, y + 1], [x + side * 18, y + 4], [x + side * 4, y + 4]]), c, { tone: 0.3, detail: (u, v) => (Math.floor(u + v) % 6 === 0 ? -0.7 : 0.1) }); }
    priest(p, 60, 91, 1.4, { look: -0.8, pose: 'open' }); theo(p, 34, 92, 1.4, { look: 0.8, pose: 'fold' });
    child(p, 86, 93, 0.8, V); p.paint(curve([[8, 94], [8, 87], [18, 87], [18, 94]]), D, { tone: 0.6 }); loaf(p, 13, 87, 3);
    return p;
  },
  // 라벤나 앞바다를 막은 날랜 배와 고깃배
  thShips() {
    const p = gloom();
    ridge(p, V, 38, 3, 8, -0.8); brick(p, 40, 8, { tone: 0, gate: 28 }); church(p, 62, 33, 0.6, 0.1);
    waves(p, INK.sea, 40, 0); reeds(p, 47, 4);
    for (const [x, y, s] of [[76, 55, 0.62], [48, 53, 0.5], [18, 56, 0.56]]) dromon(p, x, y, s, { sail: O, tone: 0, side: x > 50 ? -1 : 1 });
    dromon(p, 26, 84, 1.35, { sail: C, top: O, furled: true });
    theo(p, 22, 80, 1.1, { look: 0.8 }); goth(p, 36, 80, 1.1, V, { hair: INK.hide, look: 0.8, pose: 'point' });
    // 사공과 딸이 탄 작은 배
    p.paint(limb(68, 77, 1.4, 90, 77, 1.4), L, { tone: 1 }); p.paint(curve([[63, 77], [68, 79], [90, 79], [95, 76], [90, 86], [69, 86]]), L, { tone: 0.7, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -0.6 : 0.1) });
    person(p, 73, 79, 0.95, D, { hat: E, robe: false, legs: L, pose: 'fold' }); child(p, 84, 79, 0.76, R, B);
    p.paint(ellipse(79, 76, 3, 1), S, { tone: 1 });
    p.paint(flat(0, 88, SIZE, 10), INK.sea, { tone: 0.4, detail: (x, y) => (Math.floor(y * 1.4 + Math.sin(x * 0.4) * 1.4) % 4 === 0 ? 1.2 : 0) });
    return p;
  },
  // 잔치가 열린 월계수 뜰
  thLaurel() {
    const p = dusk();
    p.paint(flat(0, 12, SIZE, 42), Q, { tone: 0, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.5 : 0.1) });
    for (const x of [12, 36, 60, 84]) p.paint(curve([[x - 9, 54], [x - 9, 30], [x, 19], [x + 9, 30], [x + 9, 54]]), INK.night, { tone: 0.2 });
    for (const x of [0, 24, 48, 72, 96]) column(p, x, 22, 33, 0.85, W, 0.1);
    // 기둥 뒤에서 머뭇거리는 그림자
    for (const x of [13, 83]) { soldier(p, x, 54, 0.95, INK.roof, { tone: -1, metal: INK.iron }); p.paint(limb(x + 5, 40, 0.4, x + 5, 52, 0.4), S, { tone: 1 }); }
    paving(p, 54, W, -0.5);
    for (const [x, s] of [[4, 1], [92, 1]]) { p.paint(flat(x - 5, 72, 10, 9), Q, { tone: 0.6 }); cypress(p, x, 74, 34 * s, 0.2); }
    p.paint(flat(20, 73, 56, 5, -0.2), L, { tone: 0.8 }).paint(flat(20, 76, 56, 9), W, { tone: 0.2, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) });
    person(p, 62, 74, 1.35, INK.odoacer, { skin: P, hat: E, robe: true, look: -0.8, pose: 'open' }); p.paint(curve([[58, 49.6], [62, 49], [66, 49.6], [65, 54], [63.6, 50.6], [62, 51.4], [60.4, 50.6], [59, 54]]), E, { tone: 0.6 }); theo(p, 33, 74, 1.35, { look: 0.8, robe: INK.byzantium, right: [2, -9] });
    p.paint(flat(20, 73, 56, 5, -0.2), L, { tone: 0.8 });
    goblet(p, 53, 74, 0.9); goblet(p, 41, 74, 0.9); loaf(p, 47, 74, 3.2); for (const x of [68, 71]) spot(p, x, 73, 1.6, R, 0.8);
    p.paint(shape([[42, 85], [55, 85], [56, 95], [41, 95]], { round: 0.05 }), C, { tone: 1 }); legi(p, 43.6, 88, 0.45, B, 0, 0.7);
    return p;
  },
  // 눈 덮인 고개를 넘어 돌아오는 농부들
  thRansom() {
    const p = daylight();
    snowPeaks(p, 46, 3); p.paint(flat(0, 45, SIZE, 53), W, { tone: -0.2, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 4) - 0.5) * 2.2 });
    p.paint(curve([[44, 44], [50, 44], [60, 54], [46, 66], [40, 78], [62, 98], [22, 98], [22, 78], [34, 62], [48, 53]]), L, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.5 : 0.1) });
    const inks = [D, V, Q, L, INK.tribe, T];
    for (let i = 0; i < 34; i += 1) { const t = i / 33, x = 48 + Math.sin(t * 5) * (4 + t * 8), y = 46 + t * 26, s = 0.16 + t * 0.52; person(p, x + (i % 2 ? 1 : -1) * s * 5, y, s, inks[i % 6], { hat: [L, Y, D][i % 3], skin: i % 2 ? P : INK.skin, robe: i % 3 === 0 }); }
    priest(p, 30, 92, 1.4, { look: 0.8, pose: 'open' }); p.paint(limb(37, 93, 0.7, 38, 58, 0.7), L, { tone: 0.8 }).paint(curve([[37, 60], [36, 54], [39, 51], [42.4, 54], [41, 57], [40.6, 54], [39, 53], [38.4, 60]]), G, { tone: 1 });
    theo(p, 72, 92, 1.4, { look: -0.8, robe: O, pose: 'open' }); clerk(p, 88, 93, 1.15, { look: -0.6, reach: [-4, -11] }); sheet(p, 83, 81, 7, 7);
    person(p, 53, 93, 1.05, Q, { hat: L, robe: false, legs: L, pose: 'raise' }); child(p, 13, 94, 0.8, R);
    flakes(p, 26, 3);
    return p;
  },
  // 로마의 광장
  thRome() {
    const p = daylight();
    eternal(p, 44, 0.1); paving(p, 43, W, -0.4);
    temple(p, 17, 50, 0.62, R, 0); for (const x of [72, 82, 92]) column(p, x, 24, 28, 0.8, W, 0.2);
    p.paint(flat(66, 20, 32, 4.4), W, { tone: 0.5 });
    const inks = [C, W, D, INK.tribe, V, L, A];
    for (let i = 0; i < 15; i += 1) person(p, 3 + i * 6.6, 62 + (i % 2) * 2.4, 0.62, inks[i % 7], { back: i % 3 === 0, robe: true, hat: [B, L, E][i % 3], pose: i % 4 === 1 ? 'raise' : undefined });
    p.paint(flat(26, 80, 46, 5, -0.2), W, { tone: 0.7 }).paint(flat(22, 85, 54, 5, -0.2), W, { tone: 0.3 }).paint(flat(18, 90, 62, 8), W, { tone: -0.1 });
    theo(p, 48, 82, 1.45, { robe: INK.byzantium, pose: 'open' });
    toga(p, 29, 88, 1.25, { stripe: INK.odoacer, look: 0.8 }); sheet(p, 35, 76, 7, 6); toga(p, 67, 88, 1.25, { hair: B, beard: B, stripe: R, look: -0.8 });
    goth(p, 86, 92, 1.2, W, { hair: D, look: -0.8 }); person(p, 9, 92, 1.2, O, { hat: B, legs: L, robe: false, look: 0.8 });
    for (const [x, y] of [[80, 95], [74, 96], [16, 96]]) loaf(p, x, y, 2.6);
    return p;
  },
  // 떠나온 늪으로 다시 간 장군의 편지
  thSirmium() {
    const p = dusk();
    ridge(p, INK.far, 38, 6, 12, 0); brick(p, 40, 9, { ink: T, tone: 0, gate: 70, open: true });
    p.paint(flat(0, 40, SIZE, 58), V, { tone: -0.6, detail: (x, y) => (cloud(x * 0.8, y * 1.5, 9, 5) - 0.5) * 2.2 });
    for (const [x, y, w, h] of [[20, 54, 22, 4], [76, 60, 24, 5], [30, 74, 30, 6], [82, 86, 20, 6]]) p.paint(ellipse(x, y, w, h), INK.sea, { tone: 0.3, detail: (u, v) => (Math.floor(v * 1.2 + Math.sin(u * 0.4)) % 4 === 0 ? 1 : 0) });
    p.paint(curve([[64, 41], [74, 41], [62, 56], [50, 66], [60, 78], [54, 98], [34, 98], [44, 80], [36, 66], [50, 54]]), D, { tone: 0, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.5 : 0.1) });
    reeds(p, 62, 6); reeds(p, 82, 9);
    for (const [x, y, s] of [[62, 54, 0.5], [55, 60, 0.6], [67, 51, 0.42]]) warrior(p, x, y, s, O, {});
    rider(p, 28, 90, 1.35, O, W, { hat: G, skin: P, run: false, saddle: R, hand: [6.4, -12] }); helm(p, 28.8, 88, 1.35, { metal: G, plume: O, mail: false });
    warrior(p, 68, 92, 1.3, V, { hair: D, look: -0.8 });
    // 진흙에서 드러난 옛 바퀴
    p.paint(ellipse(88, 88, 7, 7), L, { tone: 0.4 }).paint(ellipse(88, 88, 5.2, 5.2), V, { tone: -0.6 }); for (const t of [0, 45, 90, 135]) p.paint(ellipse(88, 88, 0.7, 5.8, t), L, { tone: 0.8, edge: false }); spot(p, 88, 88, 1.4, L, 1); p.paint(flat(78, 91, 20, 7), INK.sea, { tone: 0.2 });
    return p;
  },
  // 배에 오르는 누이. 항구에 쌓인 선물
  thWeddings() {
    const p = daylight();
    waves(p, INK.sea, 40, 0.3); ridge(p, INK.far, 41, 4, 6, 0.2);
    for (const [x, y, s] of [[22, 47, 0.42], [40, 46, 0.36]]) dromon(p, x, y, s, { sail: C, top: R });
    dromon(p, 70, 66, 1.35, { sail: C, top: O });
    paving(p, 70, T, 0.1);
    p.paint(shape([[50, 72], [64, 62], [68, 64], [57, 77]], { round: 0 }), L, { tone: 0.7 });
    theo(p, 30, 91, 1.42, { robe: INK.byzantium, look: 0.8, pose: 'open' });
    woman(p, 54, 91, 1.38, R, D, { look: -0.6, reach: [-4, -12] });
    p.paint(curve([[48.4, 60.4], [48, 55.6], [54, 53.6], [60, 55.6], [59.6, 60.4], [54, 58.4]]), W, { tone: 0.7 });
    // 물시계와 하프
    p.paint(flat(5, 76, 13, 17), G, { tone: 0.5 }).paint(ellipse(11.5, 82, 5, 5), C, { tone: 0.9 }); for (let k = 0; k < 12; k += 1) p.dot(B, 0, 11 + Math.cos(k * 0.5236) * 3.8, 81.6 + Math.sin(k * 0.5236) * 3.8, 1, 1); p.line(B, 0, 11.5, 82, 14, 79.4, 0.8); p.paint(limb(11.5, 89, 0.6, 11.5, 93, 0.6), A, { tone: 1.6 });
    p.paint(curve([[78, 93], [74, 76], [77, 70], [83, 73], [91, 74], [93, 78], [84, 79], [80, 78], [82, 92]]), L, { tone: 1 }); for (let k = 0; k < 5; k += 1) p.line(C, 4, 80.6 + k * 2, 78, 81.4 + k * 0.3, 90 - k * 2, 0.5);
    p.paint(limb(82, 92, 1, 92, 78, 0.9), L, { tone: 0.7 });
    warrior(p, 70, 91, 1.15, O, { look: -0.8 });
    return p;
  },
  // 네 글자가 뚫린 금판을 문서에 대는 손
  thPlate() {
    const p = palace({ night: true, drape: INK.byzantium });
    p.paint(limb(82, 58, 0.9, 82, 42, 0.8), G, { tone: 0.6 }); light(p, 82, 41);
    theo(p, 43, 66, 1.6, { age: 3, long: true, ink: INK.byzantium, look: 0.8, pose: 'fold' });
    clerk(p, 72, 66, 1.35, { look: -0.6, reach: [-4, -9] });
    toga(p, 13, 66, 1.2, { stripe: R, hair: B, beard: B, look: 0.8 });
    p.paint(flat(0, 62, SIZE, 36), L, { tone: 0.3, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.1) * 2) % 8 === 0 ? -0.7 : 0.1) }).paint(flat(0, 61, SIZE, 2), L, { tone: 1 });
    p.paint(shape([[18, 67], [76, 65], [80, 98], [14, 98]], { round: 0 }), C, { tone: 0.8, detail: (x, y) => (y < 76 && Math.floor(y * 0.9) % 3 === 0 && noise(Math.floor(x / 5), Math.floor(y), 3) > 0.25 ? -2.2 : 0.2) });
    plaque(p, 30, 81, 1.25);
    p.paint(limb(68, 90, 0.6, 82, 70, 1.2), W, { tone: 1 }).paint(ellipse(71, 87, 3, 2.4, -30), P, { tone: 0.6 }).paint(limb(74, 85, 2.4, 92, 78, 3.4), INK.byzantium, { tone: 0.5 });
    return p;
  },
  // 돌 하나로 덮은 무덤과 배로 온 지붕돌
  thTomb() {
    const p = dusk();
    sun(p, 16, 33, 5); ridge(p, INK.far, 44, 4, 10, 0);
    waves(p, INK.sea, 43, 0.2); glitter(p, 16, 44);
    dromon(p, 14, 54, 0.6, { furled: true });
    field(p, 56, V, -0.3);
    for (const [x, h] of [[84, 30], [92, 26]]) cypress(p, x, 62, h, -0.2);
    tomb(p, 53, 72, 1.12, 0.3);
    p.paint(shape([[43, 98], [50, 72], [56, 72], [64, 98]], { round: 0 }), D, { tone: 0, detail: (x, y) => (cloud(x, y * 2, 7, 3) - 0.5) * 1.6 });
    clerk(p, 30, 92, 1.25, { look: 0.8, reach: [4.6, -11] }); p.paint(flat(34.6, 76, 9, 5.4), G, { tone: 1.2 }); legi(p, 35.8, 77.4, 0.3, B, 0, 0.8);
    goth(p, 68, 92, 1.3, O, { hair: E, look: -0.8, pose: 'fold' }); tally(p, 62, 80, 0.62, 7, -0.1);
    goth(p, 84, 93, 1.25, D, { hair: E, look: -0.8 });
    child(p, 13, 93, 0.85, O);
    return p;
  },
};
