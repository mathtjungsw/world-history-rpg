import { INK } from './palette.js';
import { standing } from './beasts.js';
import { elephant, kneeler, person, recliner, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { man as felt } from './scenes-gustav.js';
import { field, palm, sun, wall } from './scenes-hellas.js';
import { candle, dais, giant, glow, jungle, lady, lilies, man, monk as friar, palace, parasol, pike, pot, riding, stilt } from './scenes-jayavarman.js';
import { cannon, dusk, gloom, mud } from './scenes-suleiman.js';
import { goblet, paper, smoke, tears } from './scenes-timur.js';
import { rain } from './scenes-tang.js';

// 바인나웅 편의 배경. 황금 종 꼴의 탑, 층층이 겹친 나무 지붕, 배를 이은 다리, 악어가 사는 해자와 코끼리 행렬은
// 버마에 남은 건물과 하비가 옮긴 여행자들의 글에서 떠올렸다. 사람의 얼굴과 자리는 게임용 각색이다. 여자는 모두 어깨까지 천을 두르게 그렸다.

const { tan: T, umber: U, mahogany: M, leather: L, bronze: G, snow: W, cream: C, black: B, rome: R, hair: H, yellow: Y, leaf: F, stone: N, water: V, iron: Z, steel: E, bamboo: O, dawn: D, sand: I, night: X, silver: K, taungoo: Q, hanthawaddy: J, ava: A, shan: S, ayutthaya: P, lanna: P2, lanxang: P3 } = INK;
const mod = (n, by) => ((n % by) + by) % by;
const span = (from, to, by) => { const out = []; for (let x = from; x <= to; x += by) out.push(x); return out; };
const petals = (x, y) => (mod(x + y, 3) < 0.8 ? -1.2 : 0.4);
const bricks = (w = 7, h = 4) => (x, y) => (mod(y, h) < 0.6 || mod(x + (mod(Math.floor(y / h), 2) ? w / 2 : 0), w) < 0.6 ? -1 : (cloud(x, y, 4, 7) - 0.5) * 0.9);
const daylight = () => sky(V, (y) => 2.7 + y / 34);
const spans = (p, x, y, w, h, ink, tone) => p.paint(flat(x, y, w, h), ink, { tone, detail: bricks() });

// ---- 사람

// 머리를 민 스님
const monk = (p, x, y, s, more = {}) => { friar(p, x, y, s, more); p.paint(curve([[x - 3.7 * s, y - 20.6 * s], [x - 3.4 * s, y - 24 * s], [x, y - 26.4 * s], [x + 3.4 * s, y - 24 * s], [x + 3.7 * s, y - 20.6 * s], [x, y - 21.6 * s]]), more.skin ?? T, { tone: 0.8 }); };
// 흰 머릿수건을 두른 버마 사람
const bur = (p, x, y, s, more = {}) => man(p, x, y, s, Q, { cap: 'wrap', band: W, coat: C, ...more });
const guard = (p, x, y, s, more = {}) => bur(p, x, y, s, { coat: Q, spear: true, ...more });
// 끝이 뾰족한 투구를 쓴 장수
function chief(p, x, y, s, ink = Q, { metal = G, plume = false, gold = 1, ...more } = {}) {
  man(p, x, y, s, ink, { cap: 'crop', coat: ink, gold, ...more });
  const a = (dx, dy) => [x + dx * s, y + (dy + (more.sit ? 6.4 : 0)) * s];
  // 눈 무늬가 있는 공작 깃
  if (plume) for (const [dx, dy, t] of [[-4.6, -30, -38], [4.6, -30, 38], [-2.4, -32.6, -18], [2.4, -32.6, 18]]) p.paint(limb(...a(dx * 0.3, -25), 0.35 * s, ...a(dx, dy), 0.3 * s), F, { tone: 0.6 }).paint(ellipse(...a(dx, dy), 1.5 * s, 2.3 * s, t), F, { tone: 0.8, detail: petals }).paint(ellipse(...a(dx * 1.04, dy - 0.4), 0.95 * s, 1.4 * s, t), G, { tone: 1.2 }).paint(ellipse(...a(dx * 1.04, dy - 0.2), 0.5 * s, 0.8 * s, t), V, { tone: 0.2, edge: false });
  for (const d of [-1, 1]) p.paint(curve([a(d * 3.2, -21.6), a(d * 5.6, -23), a(d * 5.4, -19), a(d * 4, -16.4)]), ink, { tone: 0.5 });
  p.paint(curve([a(-4, -21.2), a(-3.6, -24.4), a(0, -26.4), a(3.6, -24.4), a(4, -21.2), a(0, -22.4)]), ink, { tone: 0.6 });
  for (const [w, dy] of [[2.6, -25], [1.8, -27], [1, -29]]) p.paint(shape([a(-w, dy), a(-w * 0.7, dy - 1.8), a(w * 0.7, dy - 1.8), a(w, dy)], { round: 0.3 }), metal, { tone: 0.8 });
  p.paint(shape([a(-0.6, -30.4), a(0, -34), a(0.6, -30.4)], { round: 0.3 }), metal, { tone: 1.3 }).paint(limb(...a(-3.9, -21.8), 0.6 * s, ...a(3.9, -21.8), 0.6 * s), metal, { tone: 1.1 });
}
const by = (p, x, y, s, more = {}) => chief(p, x, y, s, Q, { plume: true, gold: 2, look: 0, ...more });
const oldby = (p, x, y, s, more = {}) => man(p, x, y, s, Q, { cap: 'crown', gold: 3, coat: Q, hair: K, look: 0, beard: K, ...more });
const tab = (p, x, y, s, more = {}) => man(p, x, y, s, Q, { cap: 'crown', gold: 2, coat: R, look: 0, ...more });
const mon = (p, x, y, s, more = {}) => man(p, x, y, s, J, { band: J, coat: C, ...more });
const siam = (p, x, y, s, more = {}) => man(p, x, y, s, P, { cap: 'crown', gold: 2, coat: P, look: 0, ...more });
const portu = (p, x, y, s, ink = R, more = {}) => felt(p, x, y, s, ink, { cap: B, feather: R, beard: L, legs: ink, ...more });
// 고용병의 금 투구
const helmed = (p, x, y, s, metal = E, more = {}) => { felt(p, x, y, s, metal, { cap: null, beard: L, legs: R, ...more }); p.paint(curve([[x - 3.6 * s, y - 21.8 * s], [x - 3 * s, y - 25.4 * s], [x, y - 28 * s], [x + 3 * s, y - 25.4 * s], [x + 3.6 * s, y - 21.8 * s]]), metal, { tone: 0.8 }).paint(curve([[x - 6 * s, y - 23.4 * s], [x - 2 * s, y - 21.6 * s], [x + 2 * s, y - 21.6 * s], [x + 6 * s, y - 23.4 * s], [x + 2.4 * s, y - 20.8 * s], [x - 2.4 * s, y - 20.8 * s]]), metal, { tone: 0.4 }); };
const doctor = (p, x, y, s) => { man(p, x, y, s, W, { cap: 'knot', hair: K, drape: F, beard: K, look: -0.8, left: [-6, -11], right: [3, -11] }); pot(p, x - 9 * s, y - 8 * s, 0.6 * s); };
const blade = (p, x, y, lean, s = 1) => p.paint(limb(x, y, 0.7 * s, x + lean * 0.2, y - 5 * s, 0.7 * s), C, { tone: 0.8 }).paint(curve([[x + lean * 0.2 - 0.8 * s, y - 5 * s], [x + lean * 0.5, y - 14 * s], [x + lean + 1 * s, y - 20 * s], [x + lean * 0.7 + 1.4 * s, y - 12 * s], [x + lean * 0.2 + 1 * s, y - 5 * s]]), E, { tone: 1 });

// ---- 집과 탑

// 종을 엎어 놓은 듯한 황금 탑
function pagoda(p, x, y, h, { ink = G, tone = 0.2, base = true } = {}) {
  const at = (dx, dy) => [x + dx * h, y - dy * h];
  if (base) for (const [w, dy, t] of [[0.44, 0, -0.1], [0.36, 0.07, 0.1], [0.29, 0.13, 0.2]]) p.paint(flat(x - w * h, y - (dy + 0.08) * h, w * 2 * h, 0.08 * h), ink === G ? W : ink, { tone: tone + t - 0.2, detail: (u) => (mod(u - x, h * 0.08) < h * 0.014 ? -0.9 : 0.1) });
  p.paint(curve([at(-0.27, 0.19), at(-0.24, 0.27), at(-0.17, 0.32), at(-0.14, 0.45), at(-0.08, 0.53), at(0.08, 0.53), at(0.14, 0.45), at(0.17, 0.32), at(0.24, 0.27), at(0.27, 0.19)]), ink, { tone, detail: (u, v) => (mod(y - v, h * 0.1) < h * 0.014 ? -1 : u < x - h * 0.06 ? 0.5 : u > x + h * 0.09 ? -0.5 : 0.1) });
  for (let k = 0; k < 6; k += 1) p.paint(ellipse(x, y - (0.55 + k * 0.035) * h, (0.085 - k * 0.009) * h, 0.02 * h), ink, { tone: tone + 0.4 - (k % 2) * 0.6 });
  p.paint(curve([at(-0.04, 0.75), at(-0.045, 0.79), at(0, 0.9), at(0.045, 0.79), at(0.04, 0.75)]), ink, { tone: tone + 0.6 });
  p.paint(shape([at(-0.05, 0.9), at(0, 1.02), at(0.05, 0.9)], { round: 0.1 }), G, { tone: tone + 1.1 });
}
// 벽돌 탑이 늘어선 옛 서울
const shrine = (p, x, y, s, tone = 0, ink = INK.adobe) => { for (const [w, dy] of [[11, 0], [8.4, 7], [6, 12]]) p.paint(flat(x - w * s, y - (dy + 7) * s, w * 2 * s, 7 * s), ink, { tone: tone + dy * 0.02, detail: bricks(3 * s, 2 * s) }).paint(flat(x - (w + 0.8) * s, y - (dy + 7.6) * s, (w + 0.8) * 2 * s, 1.4 * s), ink, { tone: tone + 0.7 }); p.paint(curve([[x - 4 * s, y - 19 * s], [x - 3.6 * s, y - 26 * s], [x, y - 34 * s], [x + 3.6 * s, y - 26 * s], [x + 4 * s, y - 19 * s]]), ink, { tone: tone + 0.2, detail: bricks(3 * s, 2 * s) }); p.paint(shape([[x - 2 * s, y], [x - 2 * s, y - 5 * s], [x, y - 8 * s], [x + 2 * s, y - 5 * s], [x + 2 * s, y]], { round: 0 }), B, { tone: 0.5 }); };
// 층층이 겹친 지붕을 인 나무 궁궐
function tiered(p, x, y, s, { tone = 0, tiers = 4, ink = R } = {}) {
  p.paint(flat(x - 13 * s, y - 13 * s, 26 * s, 13 * s), L, { tone: tone - 0.7 });
  for (const d of [-12, -6, 0, 6, 12]) p.paint(limb(x + d * s, y - 13 * s, 0.9 * s, x + d * s, y, 0.9 * s), ink, { tone: tone + 0.3 });
  p.paint(flat(x - 14 * s, y - 1.6 * s, 28 * s, 2.4 * s), G, { tone: tone + 0.5 });
  for (let k = 0; k < tiers; k += 1) { const w = (17 - k * 4) * s; const top = y - (13 + k * 6) * s; p.paint(shape([[x - w - 1.6 * s, top + 0.4 * s], [x - w * 0.62, top - 5 * s], [x + w * 0.62, top - 5 * s], [x + w + 1.6 * s, top + 0.4 * s]], { round: 0 }), k % 2 ? ink : G, { tone: tone + 0.2 + k * 0.1, detail: (u, v) => (mod(v - top, 1.7 * s) < 0.5 * s ? -0.9 : mod(u - x, 2 * s) < 0.4 * s ? -0.4 : 0.2) }); for (const d of [-1, 1]) p.paint(limb(x + d * (w + 1 * s), top, 0.6 * s, x + d * (w + 2.6 * s), top - 3 * s, 0.35 * s), G, { tone: tone + 1.2 }); }
  p.paint(shape([[x - 1.6 * s, y - (12 + tiers * 6) * s], [x, y - (23 + tiers * 6) * s], [x + 1.6 * s, y - (12 + tiers * 6) * s]], { round: 0.1 }), G, { tone: tone + 1 });
}
// 통나무를 박은 목책
const palisade = (p, y, h, { from = 0, to = SIZE, tone = 0, ink = L } = {}) => { for (let x = from; x < to; x += 4) p.paint(shape([[x, y], [x, y - h + 2], [x + 2, y - h - 1.6], [x + 4, y - h + 2], [x + 4, y]], { round: 0.1 }), ink, { tone: tone + noise(x, 2, 3) * 0.7 - 0.3 }); p.paint(limb(from, y - h * 0.6, 0.9, to, y - h * 0.6, 0.9), O, { tone: tone + 0.7 }); };
const rampart = (p, y, h, { ink = INK.adobe, tone = 0 } = {}) => { spans(p, 0, y - h, SIZE, h, ink, tone); for (let x = 0; x < SIZE; x += 9) p.paint(shape([[x, y - h + 1], [x, y - h - 3], [x + 3, y - h - 6], [x + 6, y - h - 3], [x + 6, y - h + 1]], { round: 0.1 }), ink, { tone: tone + 0.4 }); };
const portal = (p, x, y, s, ink = INK.adobe, tone = 0) => { spans(p, x - 10 * s, y - 22 * s, 20 * s, 22 * s, ink, tone + 0.2); p.paint(shape([[x - 5 * s, y], [x - 5 * s, y - 11 * s], [x, y - 17 * s], [x + 5 * s, y - 11 * s], [x + 5 * s, y]], { round: 0 }), B, { tone: 0.6 }); for (const [w, dy] of [[12, 22], [8.6, 28], [5, 34]]) p.paint(shape([[x - w * s, y - dy * s], [x - w * 0.62 * s, y - (dy + 6) * s], [x + w * 0.62 * s, y - (dy + 6) * s], [x + w * s, y - dy * s]], { round: 0 }), G, { tone: tone + 0.3, detail: (u, v) => (mod(v, 2 * s) < 0.5 * s ? -0.9 : 0.2) }); p.paint(shape([[x - 1.2 * s, y - 39 * s], [x, y - 47 * s], [x + 1.2 * s, y - 39 * s]], { round: 0.1 }), G, { tone: tone + 1.1 }); };
const court = (gx, gy, more = {}) => palace(gx, gy, { frieze: Q, rug: R, ...more });
// 천막 안
function pavilion(ink = Q, tone = 0) {
  const p = new Pixels(); p.paint(FULL, ink, { tone: tone - 0.4, detail: (x, y) => (mod(x + (48 - x) * y * 0.004, 9) < 1 ? -0.9 : 0.1) - Math.hypot(x - 48, y - 50) / 60 + 0.6 });
  p.paint(flat(0, 14, SIZE, 4), G, { tone: tone + 0.6, detail: (x) => (mod(x, 6) < 1 ? -1.2 : 0.3) }); for (let x = 2; x < SIZE; x += 8) p.paint(shape([[x, 18], [x + 6, 18], [x + 3, 23]], { round: 0.2 }), G, { tone: tone + 0.9 });
  p.paint(flat(0, 68, SIZE, 28), L, { tone: tone - 0.2, detail: (x, y) => (mod(y, 5) < 0.7 ? -0.9 : 0.2) });
  for (const x of [6, 90]) p.paint(limb(x, 10, 1.8, x, 78, 2), O, { tone: 0.6, detail: (u, v) => (mod(v, 11) < 1 ? -1.4 : 0.2) });
  return p;
}
const white = (p, x, y, s, cloth = R) => elephant(p, x, y, s, { cloth, hide: W, tone: -0.3 });
const garland = (p, x, y, s) => { for (let k = -4; k <= 4; k += 1) p.paint(ellipse(x + k * 1.3 * s, y - (16 - k * k) * 0.3 * s, 0.9 * s, 0.9 * s), k % 2 ? D : Y, { tone: 1 }); };
const croc = (p, x, y, s) => { p.paint(curve([[x - 12 * s, y], [x - 4 * s, y - 2.6 * s], [x + 4 * s, y - 2.4 * s], [x + 12 * s, y - 0.6 * s], [x + 4 * s, y + 1 * s], [x - 4 * s, y + 1 * s]]), F, { tone: -0.4, detail: (u) => (mod(u - x, 2 * s) < 0.7 * s ? 1 : -0.3) }).paint(ellipse(x + 4 * s, y - 2.8 * s, 1.1 * s, 0.9 * s), Y, { tone: 1 }).dot(B, 0, x + 4 * s, y - 3 * s, 1, 1); };
const crow = (p, x, y, s, up = false) => { p.paint(ellipse(x, y, 2.4 * s, 1.5 * s, up ? -20 : 12), B, { tone: 0.6 }).paint(ellipse(x + 2.2 * s, y - 1.3 * s, 1.1 * s, 1 * s), B, { tone: 0.8 }).paint(shape([[x + 3 * s, y - 1.6 * s], [x + 4.6 * s, y - 1 * s], [x + 3 * s, y - 0.8 * s]], { round: 0 }), Z, { tone: 0.8 }); if (up) for (const d of [-1, 1]) p.paint(curve([[x, y - 0.6 * s], [x + d * 2 * s - s, y - 4 * s], [x + d * 5 * s - s, y - 4.6 * s], [x + d * 1.6 * s, y]]), B, { tone: 0.9 }); };
const reeds = (p, list, ink = O) => { for (const [x, y, h] of list) for (const d of [-2.4, -0.8, 0.8, 2.4]) p.paint(curve([[x + d * 0.4, y], [x + d * 0.8, y - h * 0.6], [x + d * 1.8, y - h], [x + d * 1.1, y - h * 0.5], [x + d * 0.4 + 0.6, y]]), ink, { tone: 0.4 + d * 0.2 }); };
const boatRow = (p, xs, y, s, ink) => xs.forEach((x, i) => ship(p, 'kwaeseon', ink, x, y + (i % 2) * s * 9, s));

export const BAYINNAUNG = {
  // 종려나무에 오른 아버지와 두 아기를 안은 어머니
  byToddy() {
    const p = daylight(); sun(p, 78, 16, 6); ridge(p, INK.far, 50, 16, 4, 0.1); ridge(p, F, 56, 8, 7, -0.5); pagoda(p, 62, 56, 18, { tone: 0.1 }); field(p, 54, F, -0.1);
    for (const [x, y, s] of [[88, 66, 1.3], [46, 60, 0.8]]) palm(p, x, y, s); palm(p, 20, 80, 2.1); stilt(p, 76, 74, 0.82);
    man(p, 23, 62, 1, L, { skin: U, band: C, look: 0.6, left: [-4, -19], right: [3.4, -20] }); p.paint(ellipse(28.6, 47, 1.8, 2.2), INK.terracotta, { tone: 0.6 }); for (const y of [66, 71, 76]) p.paint(limb(17, y, 0.7, 24, y - 0.6, 0.7), O, { tone: 1 });
    lady(p, 52, 92, 1.85, R, { skin: U, look: 0.2 }); for (const [x, d, ink] of [[45, -1, G], [59, 1, C]]) p.paint(ellipse(x, 71.6, 5.4, 3.6, d * 24), ink, { tone: 0.6, detail: petals }).paint(ellipse(x + d * 3.4, 68.4, 2.8, 2.7), T, { tone: 0.6 }).paint(curve([[x + d * 3.4 - 2.6, 68], [x + d * 3.4, 65.4], [x + d * 3.4 + 2.6, 68], [x + d * 3.4, 67]]), H, { tone: 0.6 }); pot(p, 30, 92, 1.1); pot(p, 70, 94, 0.9);
    return p;
  },
  // 황금 탑 아래에서 귀를 뚫는 열다섯 살 왕
  byEarring() {
    const p = daylight(); pagoda(p, 48, 64, 62, { tone: 0.3 }); for (const [x, h] of [[12, 24], [84, 24], [26, 18], [72, 18]]) pagoda(p, x, 62, h, { tone: 0 }); field(p, 62, I, 0);
    for (const x of [6, 18, 78, 90]) guard(p, x, 80, 1.25, { look: x < 48 ? -0.8 : 0.8 }); for (const x of [2, 92]) mon(p, x, 72, 0.9, { spear: true });
    dais(p, 48, 92, 30); tab(p, 48, 84, 1.7, { sit: true, look: -0.3 }); monk(p, 32, 90, 1.55, { look: 0.8, right: [6.6, -19] }); p.paint(limb(42, 60, 0.4, 45.4, 59, 0.3), G, { tone: 1.6 }); by(p, 67, 91, 1.75, { look: 0.8, right: [6, -14] }); blade(p, 78, 68, 4, 1.1);
    return p;
  },
  // 장터에서 싸움을 벌이고 편지를 흘리는 서기
  byLetter() {
    const p = daylight(); ridge(p, F, 48, 10, 5, -0.4); pagoda(p, 78, 48, 30, { tone: 0 }); field(p, 46, I, 0); stilt(p, 18, 60, 1.1); stilt(p, 52, 54, 0.7, -0.1);
    p.paint(shape([[60, 60], [64, 48], [94, 48], [96, 60]], { round: 0 }), J, { tone: 0.5, detail: (x) => (mod(x, 6) < 3 ? 1.2 : -0.2) }); for (const x of [63, 93]) p.paint(limb(x, 58, 0.8, x, 82, 0.8), O, { tone: 0.5 }); p.paint(flat(62, 72, 32, 9), L, { tone: 0.4, detail: (x) => (mod(x, 5) < 0.8 ? -1 : 0.2) }); for (const [x, ink] of [[67, D], [74, F], [81, Y], [88, R]]) p.paint(ellipse(x, 71, 3.4, 2), ink, { tone: 0.8 });
    man(p, 80, 70, 1.15, J, { skin: U, coat: C, look: -0.8, left: [-5, -20], right: [5, -20] }); bur(p, 24, 90, 1.7, { look: -0.8, stride: 1.7, left: [-6, -13], right: [6, -16] }); paper(p, 46, 88, 9, 6); p.paint(ellipse(48, 89, 1.2, 1.2), R, { tone: 0.8 });
    mon(p, 66, 93, 1.7, { look: -0.8, left: [-7, -9], stride: 1.4 }); mon(p, 88, 95, 1.5, { spear: true, look: -0.8 }); for (const [x, y, r] of [[36, 90, 4], [31, 94, 3]]) p.paint(ellipse(x, y, r, r * 0.5), I, { tone: 0.8, edge: false });
    return p;
  },
  // 돌아온 젖형제에게 새 이름을 주는 왕
  byBrother() {
    const p = court(40, 52, { tone: 0.3 }); for (const [x, ink] of [[12, W], [84, W]]) parasol(p, x, 78, 50, 1.1, ink); dais(p, 34, 84, 32); tab(p, 34, 77, 1.75, { sit: true, look: 0.8, right: [6, -13] });
    by(p, 64, 91, 1.85, { look: -0.8, left: [-6, -13] }); lady(p, 84, 91, 1.65, Q, { crown: true, look: -0.8 }); garland(p, 50, 68, 1.4); bur(p, 11, 95, 1.4, { back: true }); p.paint(limb(54, 90, 1, 76, 94, 1), O, { tone: 0.8 }).paint(limb(56, 94, 1, 74, 88, 1), O, { tone: 0.8 });
    return p;
  },
  // 갇힌 도시의 밤, 카예이루 앞의 편지
  byLords() {
    const p = starry(); wall(p, 46, 16, N, { tone: -0.9, towers: [8, 30, 58, 86] }); for (const x of [20, 44, 72]) p.paint(ellipse(x, 38, 1.6, 2), Y, { tone: 1.6, edge: false }); tiered(p, 46, 38, 0.6, { tone: -0.8 }); waves(p, V, 45, -1); mud(p, 62, -0.9); boatRow(p, [2, 30, 60], 54, 0.24, J);
    glow(p, 48, 74, 24); p.paint(flat(34, 78, 30, 3), L, { tone: 0.8 }); for (const x of [36, 61]) p.paint(limb(x, 80, 1, x, 92, 1), L, { tone: 0.4 }); candle(p, 58, 78, 6); paper(p, 47, 76, 9, 5); portu(p, 25, 93, 1.8, R, { look: 0.8, right: [7, -13] }); man(p, 74, 92, 1.65, J, { cap: 'knot', coat: C, look: -0.8, left: [-7, -11] }); helmed(p, 91, 95, 1.4, E, { look: -0.8 }); p.paint(ellipse(84, 93, 4, 2.6), G, { tone: 0.8 });
    return p;
  },
  // 반지를 빼어 주는 왕과 세 겹 방석
  byRings() {
    const p = pavilion(Q, 0.2); for (const [k, ink] of [R, G, F].entries()) p.paint(curve([[44, 90 - k * 4], [44, 86 - k * 4], [48, 84 - k * 4], [80, 84 - k * 4], [84, 86 - k * 4], [84, 90 - k * 4], [64, 91 - k * 4]]), ink, { tone: 0.5, detail: petals });
    by(p, 64, 79, 1.8, { sit: true, look: -0.8, left: [-6.4, -13] }); tab(p, 34, 92, 1.85, { look: 0.8, right: [7.4, -14] }); p.paint(ellipse(50, 66, 2.2, 2.2), G, { tone: 1.4 }).paint(ellipse(50, 66, 1.1, 1.1), T, { tone: 0.4, edge: false }).paint(ellipse(50, 63.6, 1.3, 1.3), R, { tone: 1.4 }); parasol(p, 12, 84, 52, 1.1); bur(p, 88, 95, 1.4, { look: -0.8, pose: 'fold' }); for (const [x, y] of [[20, 93], [14, 95]]) p.paint(ellipse(x, y, 3, 1.4), G, { tone: 1 });
    return p;
  },
  // 탑이 숲처럼 선 버강에서 왕관을 쓴다
  byPagan() {
    const p = dusk(); sun(p, 24, 34, 7); ridge(p, X, 50, 10, 6, 0.4); field(p, 48, I, -0.7); for (const [x, y, s] of [[6, 54, 0.5], [18, 52, 0.4], [30, 55, 0.6], [44, 51, 0.42], [54, 54, 0.5], [92, 55, 0.6], [12, 64, 0.8], [38, 62, 0.62]]) shrine(p, x, y, s, -0.4 + s * 0.4); shrine(p, 74, 72, 1.6, 0.1); for (const [x, y] of [[26, 66], [50, 68], [94, 68]]) palm(p, x, y, 0.8, -0.4);
    field(p, 70, I, -0.3); tab(p, 38, 92, 1.85, { look: 0.6, left: [-3.4, -22], right: [3.4, -22] }); parasol(p, 24, 92, 48, 1.1); by(p, 62, 92, 1.75, { look: -0.8, pose: 'fold' }); bur(p, 84, 94, 1.5, { look: -0.8, right: [5, -21] }); monk(p, 10, 94, 1.5, { look: 0.8, pose: 'fold' });
    return p;
  },
  // 넘친 해자를 건너오는 스님들
  byMonks() {
    const p = gloom(); ridge(p, X, 40, 12, 3, 0.4); for (const [x, h] of [[27, 36], [62, 44]]) pagoda(p, x, 46, h, { ink: N, tone: 0, base: false }); wall(p, 46, 14, N, { tone: -0.3, towers: [14, 40, 80] }); waves(p, V, 45, -0.2); rain(p, 5);
    for (const [x, y, s] of [[34, 74, 1.1], [58, 74, 1.1], [46, 90, 1.75]]) monk(p, x, y, s, { look: x < 40 ? -0.6 : 0.6, pose: 'fold', skin: U }); by(p, 13, 95, 1.7, { look: 0.8, pose: 'fold' }); man(p, 82, 94, 1.7, INK.arakan, { cap: 'crown', gold: 2, coat: INK.arakan, skin: U, beard: B, look: -0.8 });
    for (const [x, y] of [[13, 91], [34, 73], [46, 88], [58, 73], [82, 91]]) p.paint(ellipse(x, y + 2.6, 7, 2.6), V, { tone: 1.2, detail: (u) => (mod(u, 3) < 1 ? 1 : 0) }); p.paint(limb(24, 96, 0.8, 32, 88, 0.8), L, { tone: 0.8 });
    return p;
  },
  // 배로 이은 다리를 건너는 군대
  byBridge() {
    const p = daylight(); ridge(p, INK.far, 40, 18, 9, 0.1); ridge(p, F, 44, 8, 4, -0.4); pagoda(p, 20, 42, 26, { tone: 0.1 }); waves(p, V, 42, 0.2);
    for (const [x, y, s] of [[88, 50, 0.6], [70, 56, 0.8], [47, 65, 1.1], [18, 77, 1.5]]) p.paint(curve([[x - 12 * s, y - 2 * s], [x - 8 * s, y + 4 * s], [x + 8 * s, y + 4 * s], [x + 12 * s, y - 2 * s], [x + 6 * s, y], [x - 6 * s, y]]), L, { tone: 0.3, detail: (u, v) => (mod(v, 2.4) < 0.6 ? -1 : 0.1) });
    p.paint(shape([[96, 45], [96, 49], [28, 80], [0, 88], [0, 74], [26, 68]], { round: 0 }), O, { tone: 0.3, detail: (x) => (mod(x, 3.4) < 0.8 ? -1.3 : 0.3) });
    for (const [x, y, s] of [[90, 48, 0.4], [84, 50.6, 0.45], [77, 53.6, 0.5]]) guard(p, x, y, s); helmed(p, 66, 60, 0.75, G); helmed(p, 57, 64, 0.85, G); rider(p, 38, 72, 0.95, Q, L); by(p, 16, 86, 1.6, { look: 0.8, right: [6, -13] }); bur(p, 32, 92, 1.15, { coat: Q, look: -0.6, left: [-4, -20], right: [4, -20] });
    p.paint(flat(58, 80, 34, 4), O, { tone: 0.5, detail: (x) => (mod(x, 3) < 0.8 ? -1.2 : 0.2) }); elephant(p, 73, 80, 0.95, { cloth: G }); p.paint(limb(56, 86, 0.8, 94, 86, 0.8), W, { tone: 1, edge: false }); lilies(p, [[52, 93, 0.9]]);
    return p;
  },
  // 왕 앞을 막아선 왕비의 코끼리
  byQueen() {
    const p = dusk(); ridge(p, X, 46, 10, 4, 0.2); for (const [x, h] of [[14, 24], [30, 30], [82, 22]]) pagoda(p, x, 46, h, { tone: -0.5 }); field(p, 46, F, -0.5); for (const x of span(4, 92, 11)) man(p, x, 56 + (x % 3), 0.6, x < 50 ? P : Q, { coat: x < 50 ? P : Q, spear: true });
    riding(p, 30, 76, 1.05, P, (x, y) => siam(p, x, y + 4, 0.95, { look: 0.8 }), {}); riding(p, 52, 93, 1.45, R, (x, y) => { lady(p, x, y + 4, 1.4, P, { crown: true, look: 0.8 }); p.paint(limb(x + 4, y - 12, 0.7, x + 24, y - 24, 0.6), L, { tone: 0.8 }).paint(shape([[x + 24, y - 27], [x + 29, y - 27], [x + 25, y - 22]], { round: 0.3 }), E, { tone: 1 }); });
    parasol(p, 40, 62, 36, 0.8); for (const [x, y, r] of [[14, 92, 9], [88, 92, 10], [76, 84, 6]]) p.paint(ellipse(x, y, r, r * 0.4), I, { tone: 0.6, edge: false }); pike(p, 88, 88, 40, -6); pike(p, 94, 90, 36, -8);
    return p;
  },
  // 강 너머 구리 대포와 젖은 가죽을 덮은 대포
  byHides() {
    const p = daylight(); smoke(p, 74, 24, 0.8, 0); for (const [x, h] of [[24, 34], [44, 26], [68, 30]]) pagoda(p, x, 34, h, { tone: 0 }); rampart(p, 46, 13, { ink: N, tone: 0 }); for (const x of [16, 44, 78]) { p.paint(limb(x, 33, 1.7, x - 4, 36, 1.3), G, { tone: 0.8 }); helmed(p, x + 6, 36, 0.5, E); } flame(p, 71, 38, 0.5);
    waves(p, V, 46, 0.1); mud(p, 62, 0); cannon(p, 40, 84, 1.3); p.paint(curve([[22, 80], [28, 69], [38, 68], [46, 70], [50, 78], [46, 77], [44, 82], [40, 78], [34, 83], [28, 79]]), INK.hide, { tone: 0.3, detail: (x, y) => (cloud(x, y, 4, 6) - 0.5) * 2 }); for (const [x, y] of [[29, 86], [44, 87], [54, 83]]) p.paint(ellipse(x, y, 0.9, 1.7), V, { tone: 1.4 });
    bur(p, 15, 92, 1.5, { look: 0.8, right: [6, -18] }); pot(p, 27, 75, 0.9); portu(p, 70, 91, 1.7, R, { look: -0.8, left: [-6, -13] }); tab(p, 87, 94, 1.65, { look: -0.8, left: [-6, -20] });
    return p;
  },
  // 금장식을 한 흰 코끼리 두 마리와 화해
  byPeace() {
    const p = daylight(); ridge(p, F, 46, 12, 8, -0.4); for (const x of [16, 84]) palm(p, x, 58, 1.1); field(p, 50, F, -0.1); tiered(p, 50, 52, 0.75, { tone: 0 }); white(p, 28, 74, 1.1, Q); white(p, 66, 72, 1, P); for (const [x, y] of [[44, 54], [81, 53]]) garland(p, x, y + 4, 0.8);
    p.paint(flat(34, 88, 26, 7), L, { tone: 0.3 }); for (const [x, ink] of [[37, R], [43, V], [49, R], [55, V]]) p.paint(ellipse(x, 87, 3.4, 2.2), ink, { tone: 0.8 }).paint(ellipse(x, 84, 3.2, 2), ink === R ? V : R, { tone: 0.8 }); tab(p, 16, 94, 1.75, { look: 0.8, right: [6, -13] }); siam(p, 74, 94, 1.75, { look: -0.8, left: [-6, -11], drape: W }); by(p, 91, 95, 1.6, { look: -0.8 });
    return p;
  },
  // 꿀을 탄 술에 빠진 왕
  byWine() {
    const p = court(44, 60, { night: true, rug: Q }); glow(p, 46, 66, 26); recliner(p, 38, 80, 1.7, Q, { hat: H, skin: T }); for (const [x, y] of [[22, 90], [30, 93], [54, 92]]) p.paint(ellipse(x, y, 3.4, 1.6), O, { tone: 0.6 }).paint(ellipse(x + 3, y - 0.4, 1.4, 1), O, { tone: 1 }); goblet(p, 44, 88, 1.1); pot(p, 14, 92, 1.4); p.paint(ellipse(48, 95, 7, 1.6), R, { tone: 0.2 });
    felt(p, 70, 89, 1.7, INK.england, { cap: R, feather: Y, hair: INK.ginger, legs: INK.england, look: -0.8, left: [-6.4, -15], right: [5, -11] }); goblet(p, 59, 63, 1.3); by(p, 90, 92, 1.7, { look: -0.8, pose: 'fold' }); candle(p, 80, 95, 8);
    return p;
  },
  // 밤에 찾아온 세 나라의 대신들
  byRefuse() {
    const p = court(58, 58, { night: true, rug: X }); glow(p, 56, 66, 24); candle(p, 56, 86, 9); by(p, 76, 92, 1.85, { look: -0.8, left: [-6, -16], right: [4, -11] }); for (const [x, y, ink, band] of [[18, 86, C, W], [34, 92, J, J], [48, 88, S, S]]) kneeler(p, x, y, 1.5, ink, { hat: band, skin: T });
    p.paint(ellipse(60, 91, 6, 2), G, { tone: 0.8 }); p.paint(shape([[56, 90], [57, 84], [60, 87], [62, 82], [64, 87], [66, 84], [66, 90]], { round: 0.2 }), G, { tone: 1.3 }).paint(ellipse(61, 87, 1, 1.2), R, { tone: 1.2 }); parasol(p, 90, 84, 50, 1);
    return p;
  },
  // 흰 코끼리가 없는 숲의 새벽
  byForest() {
    const p = jungle({ night: true, ground: 62, seed: 9 }); for (const [x, y, w] of [[20, 58, 26], [70, 56, 30], [46, 66, 34]]) p.paint(ellipse(x, y, w, 4), K, { tone: 0.6, edge: false, clip: (u, v) => cloud(u, v, 4, 6) > 0.5 }); p.paint(curve([[60, 50], [62, 40], [72, 35], [84, 38], [90, 48], [88, 58], [62, 58]]), K, { tone: 1, edge: false, clip: (u, v) => noise(Math.floor(u * 2), Math.floor(v * 2), 4) > 0.45 }); p.paint(limb(62, 44, 2, 57, 56, 1.4), K, { tone: 1, edge: false, clip: (u, v) => noise(Math.floor(u * 2), Math.floor(v * 2), 4) > 0.45 });
    for (const [x, y] of [[52, 78], [60, 73], [66, 69], [44, 84]]) p.paint(ellipse(x, y, 3, 1.4), L, { tone: -0.6 }); tab(p, 32, 91, 1.8, { look: 0.8, right: [7, -17] }); for (const [x, y, s] of [[12, 88, 1.55], [72, 92, 1.6], [89, 90, 1.5]]) { man(p, x, y, s, X, { band: J, coat: X, skin: U, look: x < 40 ? 0.8 : -0.8 }); blade(p, x + (x < 40 ? 8 : -9), y - 11 * s, x < 40 ? 3 : -3, 1.1); } reeds(p, [[24, 95, 9], [54, 96, 8], [82, 96, 10]], F);
    return p;
  },
  // 왕국 없는 왕과 돌아온 벗
  byNoLand() {
    const p = dusk(); ridge(p, X, 44, 16, 5, 0.4); field(p, 48, F, -0.7); waves(p, V, 50, -0.2); p.paint(curve([[0, 62], [40, 60], [70, 66], [96, 62], [96, 96], [0, 96]]), F, { tone: -0.5, detail: (x, y) => (cloud(x, y, 5, 5) - 0.5) * 2 }); boatRow(p, [2], 58, 0.3, INK.portugal);
    elephant(p, 20, 88, 1.15, { cloth: Q }); standing(p, 88, 91, 1.35, W, { saddle: R }); by(p, 53, 93, 1.75, { look: 0.8, right: [6.6, -14], left: [-5, -11] }); portu(p, 73, 93, 1.75, R, { look: -0.8, left: [-6.6, -14] }); for (const [x, y] of [[6, 72], [14, 74], [90, 72]]) bur(p, x, y, 0.8, { spear: true }); flame(p, 88, 68, 0.7);
    return p;
  },
  // 노래하며 왕비의 가마를 메고 온 포르투갈 사람들
  byThirty() {
    const p = starry(); ridge(p, X, 46, 12, 7, 0.2); pagoda(p, 14, 46, 26, { tone: -0.8 }); field(p, 46, F, -1); for (const [x, y] of [[6, 58], [18, 56], [88, 56]]) portu(p, x, y, 0.6, Z);
    p.paint(limb(18, 66, 1.2, 82, 66, 1.2), L, { tone: 0.8 }); p.paint(shape([[36, 70], [36, 46], [64, 46], [64, 70]], { round: 0.1 }), R, { tone: 0.2 }).paint(shape([[32, 47], [40, 37], [60, 37], [68, 47]], { round: 0.1 }), G, { tone: 0.6, detail: petals }); p.paint(flat(40, 49, 20, 20), X, { tone: 0.6 }); lady(p, 50, 73, 0.98, Q, { crown: true, look: 0.4 }); p.paint(flat(35, 67, 30, 4), G, { tone: 0.8 });
    portu(p, 20, 88, 1.35, R, { look: 0.8, left: [-3, -18], right: [3, -18] }); portu(p, 80, 88, 1.35, V, { look: -0.8, left: [-3, -18], right: [3, -18] }); by(p, 50, 95, 1.55, { back: true, left: [-8, -17], right: [8, -17] }); for (const x of [8, 92]) { p.paint(limb(x, 94, 0.9, x, 74, 0.8), L, { tone: 0.6 }); flame(p, x, 74, 0.8); }
    return p;
  },
  // 어머니 앞에 꿇어앉은 두 형제
  byForgive() {
    const p = court(48, 54, { tone: 0.3 }); parasol(p, 86, 80, 50, 1.1); lady(p, 48, 86, 1.8, R, { hair: K, skin: U, look: -0.8, reach: [-7, -13] }); p.paint(ellipse(35, 65, 5.4, 2.6), B, { tone: 0.8 }).paint(ellipse(35, 63.4, 4.6, 2), W, { tone: 1 });
    by(p, 20, 92, 1.7, { look: 0.8, right: [6, -15] }); kneeler(p, 74, 92, 1.7, Q, { side: -1, skin: T }); p.paint(ellipse(74, 95, 5, 1.5), L, { tone: -0.4 }); man(p, 90, 94, 1.6, C, { hair: K, coat: C, cap: 'knot', beard: K, skin: U, look: -0.8, pose: 'fold' }); for (const x of [42, 56]) pot(p, x, 95, 0.7);
    return p;
  },
  // 금잔의 물을 땅에 붓는 맹세
  byGoblet() {
    const p = daylight(); ridge(p, INK.far, 44, 14, 3, 0); pagoda(p, 80, 46, 34, { tone: 0.1 }); field(p, 46, I, -0.1); for (const [i, x] of span(4, 92, 8).entries()) { const s = 0.7; const draw = [() => guard(p, x, 60, s), () => mon(p, x, 61, s, { spear: true }), () => man(p, x, 60, s, S, { cap: 'straw', coat: S, spear: true }), () => helmed(p, x, 61, s)][i % 4]; draw(); }
    by(p, 46, 91, 1.9, { look: 0.8, right: [7, -15] }); p.paint(curve([[56, 60], [65, 60], [63, 66], [58, 66]]), G, { tone: 1 }).paint(curve([[63, 64], [66, 68], [67, 88], [64.6, 88], [64, 70]]), V, { tone: 1.6 }).paint(ellipse(66, 90, 7, 2), V, { tone: 1 }); mon(p, 82, 93, 1.65, { cap: 'knot', drape: W, look: -0.8, pose: 'fold' }); man(p, 16, 93, 1.6, S, { cap: 'wrap', band: S, coat: S, skin: U, look: 0.8, spear: true });
    return p;
  },
  // 시장에서 다친 디오구의 마지막
  bySoares() {
    const p = pavilion(R, -0.2); glow(p, 48, 70, 26); p.paint(flat(16, 80, 54, 6), L, { tone: 0.4 }).paint(flat(18, 76, 50, 5), W, { tone: 0.6 }); sleeper(p, 25, 71, 5.6, { skin: INK.pale, hat: B, beard: B }); p.paint(curve([[32, 72], [44, 68], [62, 70], [70, 78], [32, 80]]), R, { tone: 0.4, detail: (x) => (mod(x, 6) < 1 ? -1 : 0.2) });
    by(p, 48, 94, 1.55, { back: true, left: [-7, -14] }); doctor(p, 80, 92, 1.65); p.paint(ellipse(9, 90, 7, 2), B, { tone: 0.7 }).paint(curve([[4, 89], [6, 83], [13, 83], [14, 89]]), B, { tone: 0.9 }).paint(curve([[11, 84], [17, 76], [20, 79], [14, 86]]), R, { tone: 0.8 }); candle(p, 91, 88, 7); p.paint(limb(20, 40, 0.9, 20, 56, 0.9), G, { tone: 1 }).paint(limb(15, 45, 0.9, 25, 45, 0.9), G, { tone: 1 });
    return p;
  },
  // 산골 오두막의 스밈 토와 아내
  byVillage() {
    const p = jungle({ night: true, ground: 58, seed: 14 }); stilt(p, 66, 72, 1.5, -0.4); glow(p, 40, 78, 24); for (const d of [-4, 0, 4]) p.paint(limb(40 + d, 90, 1, 40 - d * 0.6, 86, 0.9), L, { tone: 0.4 }); flame(p, 40, 88, 1.1); pot(p, 52, 92, 1);
    man(p, 23, 82, 1.7, J, { sit: true, coat: D, look: 0.8, right: [6, -13] }); lady(p, 62, 92, 1.65, J, { skin: U, look: -0.8, reach: [-6, -13] }); man(p, 90, 90, 1.2, L, { hair: K, skin: M, look: -0.8, pose: 'fold' }); p.paint(ellipse(12, 24, 6, 6), W, { tone: 1.2 });
    return p;
  },
  // 세 나라 글자를 새긴 큰 종
  byBell() {
    const p = daylight(); pagoda(p, 14, 58, 48, { tone: 0.2 }); for (const [x, s] of [[84, 0.8], [94, 0.6]]) shrine(p, x, 56, s, 0); field(p, 56, I, 0); for (const x of [30, 74]) p.paint(limb(x, 22, 2.4, x, 86, 2.8), R, { tone: 0.3, detail: (u, v) => (mod(v, 12) < 1.6 ? 1.6 : 0) }); p.paint(limb(24, 23, 2.6, 80, 23, 2.6), R, { tone: 0.6 }).paint(shape([[20, 22], [34, 12], [70, 12], [84, 22]], { round: 0 }), G, { tone: 0.5, detail: petals });
    p.paint(ellipse(52, 28, 4, 4), G, { tone: 0.6 }).paint(curve([[41, 36], [46, 30], [58, 30], [63, 36], [65, 56], [69, 68], [35, 68], [39, 56]]), G, { tone: 0.1, detail: (x, y) => (y > 40 && y < 61 && mod(y, 4) < 1.6 && mod(x + Math.floor(y / 4) * 1.7, 2.6) < 1.7 ? -1.5 : x < 46 ? 0.8 : x > 60 ? -0.6 : 0.2) }).paint(flat(35, 65.6, 34, 3), G, { tone: 1 }).paint(flat(41, 36, 22, 1.6), G, { tone: 1.1 });
    by(p, 20, 94, 1.7, { look: 0.8, right: [8, -14] }); p.paint(limb(32, 70, 1.4, 44, 78, 1.4), L, { tone: 0.8 }); man(p, 84, 94, 1.65, P, { cap: 'knot', coat: P, look: -0.8, left: [-6, -13] }); for (let k = 0; k < 3; k += 1) p.paint(limb(66, 75 + k * 2, 0.8, 78, 73 + k * 2, 0.8), O, { tone: 1 });
    return p;
  },
  // 비 오는 일터의 칠기 장인
  byLacquer() {
    const p = gloom(); field(p, 50, F, -0.4); stilt(p, 14, 60, 0.9, -0.2); giant(p, 92, 60, 52, { tone: -0.4, w: 3 }); rain(p, 8); p.paint(shape([[0, 34], [10, 20], [86, 20], [96, 34]], { round: 0 }), O, { tone: 0.2, detail: (x, y) => (mod(x + Math.sin(y) * 1.2, 3) < 0.8 ? -1.1 : 0.3) }); for (const x of [6, 90]) p.paint(limb(x, 32, 1.6, x, 90, 1.8), L, { tone: 0.5 }); p.paint(flat(0, 84, SIZE, 12), L, { tone: 0.2, detail: (x, y) => (mod(y, 4) < 0.7 ? -1 : 0.2) });
    man(p, 32, 84, 1.8, P2, { sit: true, hair: K, skin: M, look: 0.8, right: [7, -9] }); p.paint(curve([[43, 74], [57, 74], [55, 84], [45, 84]]), R, { tone: 0.5, detail: (x, y) => (mod(x + y, 4) < 1 ? 1.8 : 0) }).paint(ellipse(50, 74, 7, 2), R, { tone: 1 }); for (const [x, y, ink] of [[66, 92, R], [76, 93, B], [86, 91, R], [18, 94, B]]) p.paint(curve([[x - 5, y - 5], [x + 5, y - 5], [x + 4, y + 1], [x - 4, y + 1]]), ink, { tone: 0.6, detail: (u, v) => (mod(u - v, 3) < 0.8 ? 1.9 : 0) }).paint(ellipse(x, y - 5, 5, 1.6), ink, { tone: 1 });
    by(p, 74, 84, 1.55, { look: -0.8, pose: 'hip' });
    return p;
  },
  // 흰 코끼리 한 마리를 청하는 편지
  byOnlyOne() {
    const p = court(52, 52, { tone: 0.3 }); parasol(p, 12, 80, 52, 1.1); dais(p, 32, 86, 34); oldby(p, 32, 79, 1.75, { sit: true, hair: H, beard: null, look: 0.8, right: [6, -11] }); man(p, 62, 91, 1.7, P, { cap: 'knot', coat: P, look: -0.8, left: [-6, -13], right: [3, -13] }); p.paint(shape([[50, 65], [63, 63], [64, 74], [51, 76]], { round: 0.1 }), C, { tone: 0.9 }); for (const y of [67, 70, 73]) p.line(X, 2, 53, y, 61, y - 1.4, 0.5);
    // 편지를 가져온 시암의 사신
    kneeler(p, 86, 92, 1.55, P, { side: -1, hat: P, skin: T }); white(p, 80, 57, 0.34, R);
    return p;
  },
  // 마주 앉은 두 왕과 흰 코끼리 네 마리
  byTreaty() {
    const p = daylight(); for (const [x, h] of [[16, 34], [34, 26], [80, 30]]) pagoda(p, x, 40, h, { tone: 0 }); rampart(p, 48, 10, { ink: N, tone: 0 }); field(p, 48, F, 0); for (const [x, ink] of [[13, R], [36, P], [59, V], [82, Q]]) white(p, x, 64, 0.72, ink); p.paint(flat(10, 82, 76, 3), G, { tone: 0.7 }).paint(shape([[12, 84], [84, 84], [96, 96], [0, 96]], { round: 0 }), R, { tone: 0.1, detail: (x, y) => (Math.abs(mod(x, 10) - 5) + Math.abs(mod(y, 8) - 4) < 2 ? 1.6 : 0) });
    oldby(p, 28, 84, 1.7, { sit: true, hair: H, beard: null, look: 0.8 }); siam(p, 66, 84, 1.7, { sit: true, hair: K, look: -0.8 }); parasol(p, 13, 86, 42, 1); parasol(p, 82, 86, 42, 1); goblet(p, 47, 88, 1.4); man(p, 91, 95, 1.4, P, { cap: 'crown', coat: R, look: -0.8, pose: 'fold' });
    return p;
  },
  // 닭을 안고 온 아홉 살 볼모
  byHostage() {
    const p = daylight(); tiered(p, 62, 58, 1.15, { tone: 0.1, tiers: 5 }); tiered(p, 16, 56, 0.7, { tone: -0.1, tiers: 3 }); field(p, 56, I, 0.1); for (const x of [34, 92]) palm(p, x, 66, 1);
    man(p, 40, 92, 1.25, P, { cap: 'knot', drape: P, look: 0.6, left: [-2.6, -12], right: [3.4, -13] }); p.paint(curve([[37, 76], [30, 72], [28, 63], [33, 66], [38, 71]]), F, { tone: -0.4 }).paint(curve([[36, 77], [32, 70], [32, 64], [37, 68], [40, 73]]), F, { tone: 0.6 }).paint(ellipse(42, 77, 7.4, 4.8), D, { tone: 0.3, detail: petals }).paint(ellipse(41, 77, 4.6, 2.8, 14), D, { tone: 1, detail: petals }).paint(limb(47, 75, 2.6, 49, 67, 1.9), D, { tone: 0.9 }).paint(ellipse(49.6, 64, 1.8, 1.4), R, { tone: 1 }).paint(shape([[51, 66], [54, 67], [51, 68.4]], { round: 0 }), Y, { tone: 1 }).dot(B, 0, 50, 66, 1, 1);
    oldby(p, 68, 93, 1.8, { look: -0.8, left: [-6, -13], hair: H, beard: null }); chief(p, 88, 94, 1.6, Q, { look: -0.8, pose: 'hip' }); p.paint(ellipse(16, 84, 6, 3.6), B, { tone: 0.6 }).paint(curve([[10, 82], [5, 76], [6, 72], [12, 78]]), F, { tone: 0.2 }).paint(limb(20, 81, 1.6, 23, 75, 1.4), R, { tone: 0.5 }).paint(ellipse(23.4, 72.8, 1.4, 1.2), R, { tone: 1 }); for (const x of [14, 18]) p.paint(limb(x, 87, 0.5, x, 91, 0.5), Y, { tone: 0.8 });
    return p;
  },
  // 불타는 페구
  byAshes() {
    const p = starry(); ridge(p, X, 48, 6, 6, 0); for (const [x, s] of [[20, 0.9], [50, 1.2], [80, 0.9]]) tiered(p, x, 58, s, { tone: -1, tiers: 4 }); for (const [x, y, s] of [[12, 48, 1.3], [30, 54, 1], [44, 34, 1.4], [58, 44, 1.6], [74, 50, 1.3], [90, 54, 1.1]]) flame(p, x, y, s); smoke(p, 30, 34, 1.1, -0.6); smoke(p, 70, 28, 1.2, -0.6); field(p, 58, L, -0.7); for (const x of [8, 26, 44, 62]) man(p, x, 68 + (x % 3), 0.8, L, { skin: U, look: 0.6, left: [-4, -20], right: [4, -20] });
    man(p, 44, 93, 1.8, A, { cap: 'wrap', band: A, coat: A, gold: 2, hair: K, beard: K, look: 0.8, right: [7, -19], stride: 1.4 }); blade(p, 58, 58, 5, 1.3); mon(p, 74, 93, 1.6, { cap: 'knot', drape: W, look: -0.8, left: [-6, -13] }); guard(p, 14, 95, 1.45, { look: 0.8 }); guard(p, 92, 94, 1.4, { look: -0.8 });
    return p;
  },
  // 대나무 우리에 갇힌 사람들과 스님들
  byCages() {
    const p = dusk(); ridge(p, X, 46, 8, 5, 0.3); field(p, 48, L, -0.3); for (const [x0, x1, y0, y1] of [[2, 40, 36, 70], [46, 78, 38, 66]]) { p.paint(flat(x0, y0, x1 - x0, y1 - y0), X, { tone: 0.4 }); for (const x of span(x0 + 6, x1 - 4, 8)) man(p, x, y1 - 1, 0.86, C, { skin: U, left: [-3, -15], right: [3, -15], look: x < 24 ? 0.6 : -0.6 }); for (let x = x0; x <= x1; x += 4) p.paint(limb(x, y0 - 2, 0.8, x, y1, 0.8), O, { tone: 0.7 }); for (const y of [y0, (y0 + y1) / 2, y1 - 1]) p.paint(limb(x0 - 1, y, 0.8, x1 + 1, y, 0.8), O, { tone: 1 }); }
    for (const [x, y] of [[20, 88], [36, 92]]) { monk(p, x, y, 1.5, { skin: U, look: x < 30 ? -0.6 : 0.8, pose: 'fold' }); } kneeler(p, 54, 92, 1.6, D, { hat: K, skin: U }); p.paint(ellipse(28, 79, 4, 2.4), B, { tone: 0.8 }).paint(ellipse(28, 77.6, 3.4, 1.6), W, { tone: 1 }); oldby(p, 80, 93, 1.85, { look: -0.8, pose: 'hip', beard: null }); p.paint(limb(93, 92, 0.9, 92, 66, 0.9), L, { tone: 0.6 }); flame(p, 92, 66, 1);
    return p;
  },
  // 문이 스무 개인 황금 도시와 악어의 해자
  byGates() {
    const p = daylight(); sun(p, 14, 12, 5); for (const [x, y, s, t] of [[30, 36, 0.7, 4], [50, 34, 1, 5], [72, 36, 0.7, 4]]) tiered(p, x, y, s, { tone: 0.3, tiers: t }); pagoda(p, 88, 36, 32, { tone: 0.4 }); rampart(p, 58, 18, { tone: 0.1 }); for (const [x, s] of [[10, 0.7], [36, 0.86], [64, 0.86], [90, 0.7]]) portal(p, x, 58, s);
    waves(p, V, 58, 0.1); croc(p, 14, 66, 0.8); croc(p, 70, 64, 0.7); croc(p, 88, 72, 0.9); p.paint(shape([[32, 58], [40, 58], [54, 82], [28, 82]], { round: 0 }), L, { tone: 0.4, detail: (x, y) => (mod(y, 3) < 0.8 ? -1 : 0.2) }); field(p, 80, I, 0.1); for (const [x, y, s] of [[36, 66, 0.28], [38, 75, 0.45]]) elephant(p, x, y, s, { cloth: R });
    person(p, 72, 95, 1.7, X, { hat: L, skin: INK.pale, look: -0.8, left: [-6, -18] }); p.paint(curve([[65, 56], [66, 51], [72, 49], [78, 51], [79, 56], [72, 54.6]]), R, { tone: 0.6 }); oldby(p, 18, 95, 1.75, { look: 0.8, right: [6, -14], beard: null });
    return p;
  },
  // 가사를 벗는 시암의 왕
  byMonkKing() {
    const p = dusk(); for (const [x, h] of [[70, 42], [88, 30], [52, 26]]) pagoda(p, x, 50, h, { tone: -0.3 }); waves(p, V, 49, -0.2); ship(p, 'kwaeseon', P, 0, 62, 0.42); p.paint(curve([[20, 74], [52, 66], [96, 64], [96, 96], [8, 96]]), I, { tone: -0.1, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 1.8 }); p.paint(flat(8, 72, 34, 4), L, { tone: 0.6, detail: (x) => (mod(x, 4) < 0.8 ? -1 : 0.2) });
    siam(p, 44, 92, 1.85, { hair: K, look: 0.8, left: [-7, -15], right: [6, -13] }); p.paint(curve([[31, 62], [24, 70], [22, 84], [27, 92], [33, 84], [36, 72]]), D, { tone: 0.6, detail: (x, y) => (mod(x + y * 0.4, 4) < 1 ? -1 : 0.3) }); kneeler(p, 74, 93, 1.6, P, { side: -1, hat: P, skin: T }); man(p, 90, 92, 1.45, P, { coat: R, cap: 'crown', look: -0.8 }); parasol(p, 60, 86, 44, 1);
    return p;
  },
  // 벗 까마니의 빈 가마 곁
  byKamani() {
    const p = gloom(); ridge(p, X, 46, 6, 4, 0); rampart(p, 46, 10, { ink: N, tone: -0.5 }); field(p, 46, L, -0.6); rain(p, 11); p.paint(limb(16, 70, 1.4, 70, 70, 1.4), L, { tone: 0.6 }).paint(flat(26, 58, 34, 14), R, { tone: -0.1, detail: petals }).paint(flat(24, 56, 38, 3), G, { tone: 0.6 }); for (const x of [27, 59]) p.paint(limb(x, 32, 1, x, 58, 1), G, { tone: 0.6 }); p.paint(shape([[21, 34], [32, 23], [54, 23], [65, 34]], { round: 0 }), Q, { tone: 0, detail: petals }); p.paint(curve([[28, 60], [34, 54], [52, 54], [58, 60], [56, 64], [30, 64]]), W, { tone: 0.5 });
    blade(p, 38, 92, 14, 1.4); kneeler(p, 22, 90, 1.6, Q, { skin: T }); by(p, 78, 93, 1.85, { back: true, plume: false, gold: 0 }); for (const x of [8, 94]) guard(p, x, 80, 1.1, { look: x < 48 ? 0.8 : -0.8 });
    return p;
  },
  // 까마귀만 남은 란상의 진영
  byCrows() {
    const p = dusk(); ridge(p, X, 46, 18, 8, 0.3); field(p, 50, I, -0.4); palisade(p, 66, 18, { from: 0, to: 34, ink: P3, tone: -0.4 }); palisade(p, 66, 18, { from: 60, to: 96, ink: P3, tone: -0.4 }); for (const [x, s] of [[18, 0.7], [80, 0.8]]) p.paint(shape([[x - 14 * s, 62], [x, 40], [x + 14 * s, 62]], { round: 0 }), O, { tone: -0.3, detail: (u) => (mod(u, 3) < 0.8 ? -1 : 0.2) }); for (const [x, y, s, up] of [[20, 45, 1.3], [34, 47, 1.1], [70, 46, 1.2], [84, 44, 1], [48, 24, 1.3, true], [66, 16, 1, true], [30, 18, 0.9, true], [44, 74, 1.4], [54, 70, 1.1], [16, 90, 1.5]]) crow(p, x, y, s, up);
    smoke(p, 50, 62, 0.6, -0.2); p.paint(ellipse(50, 66, 6, 2), B, { tone: 0.6 }); oldby(p, 44, 94, 1.85, { look: 0.4, hair: H, beard: null, left: [-3, -11], right: [3, -11] }); p.paint(ellipse(44.6, 63.6, 1.6, 1.4), R, { tone: 0.2, edge: false }); chief(p, 72, 94, 1.6, Q, { look: -0.8, right: [4, -20] }); standing(p, 91, 95, 1.2, L, { saddle: R });
    return p;
  },
  // 버마 왕이 앉힌 새 임금
  byNewKing() {
    const p = palace(50, 50, { frieze: P, rug: P, tone: 0.2 }); parasol(p, 28, 74, 50, 1.1); parasol(p, 72, 74, 50, 1.1); dais(p, 50, 82, 34); siam(p, 50, 75, 1.75, { sit: true, look: -0.4 }); oldby(p, 24, 93, 1.8, { look: 0.8, right: [7, -19], hair: H, beard: null }); p.paint(shape([[34, 60], [35, 54], [38, 57], [40, 51], [42, 57], [45, 54], [45, 60]], { round: 0.2 }), G, { tone: 1.3 }); man(p, 78, 93, 1.65, X, { band: P, coat: X, look: -0.8, pose: 'fold' }); p.paint(limb(70, 74, 0.8, 74, 80, 0.8), Z, { tone: 1 }).paint(ellipse(69, 73, 1.8, 1.8), Z, { tone: 1 }); kneeler(p, 92, 95, 1.3, P, { side: -1, hat: P, skin: T });
    return p;
  },
  // 띠풀을 뜯어 먹는 병사
  byGrass() {
    const p = gloom(); ridge(p, INK.far, 44, 26, 4, -0.8); ridge(p, F, 52, 16, 9, -0.8); palisade(p, 46, 7, { from: 56, to: 92, tone: -0.7 }); field(p, 52, O, -0.4); reeds(p, [[6, 66, 14], [24, 62, 12], [54, 64, 12], [84, 66, 14], [92, 74, 16]]); for (const x of [14, 34, 70]) guard(p, x, 66, 0.7);
    man(p, 32, 86, 1.7, S, { sit: true, cap: 'straw', coat: S, skin: U, look: 0.8, left: [-3, -13], right: [2.6, -16.4] }); for (const d of [-1.4, 0, 1.4]) p.paint(limb(37, 74, 0.4, 40 + d, 64 + Math.abs(d), 0.3), O, { tone: 1.2 }); p.paint(limb(12, 94, 0.8, 24, 60, 0.7), L, { tone: 0.6 }); oldby(p, 66, 93, 1.85, { look: -0.8, left: [-6, -11], beard: null }); p.paint(ellipse(54, 74, 4.4, 2.4), INK.terracotta, { tone: 0.6 }).paint(ellipse(54, 72.8, 3.8, 1.6), C, { tone: 1 }); chief(p, 88, 94, 1.55, Q, { look: -0.8, pose: 'fold' }); reeds(p, [[48, 96, 10], [10, 96, 12], [78, 96, 9]]);
    return p;
  },
  // 금 족쇄를 차고 성문에 앉은 모가웅의 성주
  byFetters() {
    const p = daylight(); rampart(p, 66, 34, { tone: 0 }); portal(p, 48, 66, 1.3, INK.adobe, 0.1); field(p, 64, I, 0); for (const x of [10, 24, 74, 88]) man(p, x, 72 + (x % 4), 0.95, [C, F, S, D][x % 4], { cap: x % 3 ? 'wrap' : 'straw', band: W, coat: C, skin: U, look: x < 48 ? 0.8 : -0.8 });
    man(p, 48, 86, 1.85, X, { sit: true, cap: 'wrap', band: S, coat: S, hair: K, beard: K, look: 0, left: [-3, -7], right: [3, -7] }); for (const d of [-1, 1]) p.paint(ellipse(48 + d * 7, 91, 3, 2.6), G, { tone: 1.1 }).paint(ellipse(48 + d * 7, 91, 1.4, 1.2), L, { tone: 0.2 }); for (const x of [43.6, 46.4, 49.2, 52]) p.paint(ellipse(x, 92.4, 1.6, 1.1), G, { tone: x % 2 ? 1.4 : 0.8 }); oldby(p, 80, 95, 1.75, { look: -0.8 }); guard(p, 14, 95, 1.55, { look: 0.8 });
    return p;
  },
  // 강물에 들어가 금 상자를 받드는 왕자들
  byTooth() {
    const p = daylight(); sun(p, 48, 14, 7); ridge(p, F, 42, 6, 5, -0.2); pagoda(p, 14, 42, 28, { tone: 0.2 }); waves(p, V, 42, 0.4); ship(p, 'kwaeseon', Q, 26, 60, 0.4, true); ship(p, 'kwaeseon', Q, 2, 54, 0.32);
    p.paint(curve([[0, 78], [40, 80], [70, 86], [80, 96], [0, 96]]), I, { tone: 0.2 }); for (const [x, ink] of [[4, R], [16, P2], [28, F]]) p.paint(shape([[x, 86], [x + 11, 87], [x + 13, 95], [x - 1, 94]], { round: 0.1 }), ink, { tone: 0.5, detail: petals });
    for (const x of [48, 76]) { chief(p, x, 86, 1.55, Q, { look: x < 60 ? 0.8 : -0.8, left: x < 60 ? [-4, -11] : [-6, -19], right: x < 60 ? [6, -19] : [4, -11] }); p.paint(ellipse(x, 86, 9, 3.6), V, { tone: 1, detail: (u) => (mod(u, 3) < 1 ? 1 : 0) }); } p.paint(flat(56, 50, 13, 8), G, { tone: 0.8, detail: petals }).paint(shape([[54.6, 50], [62.4, 41], [70, 50]], { round: 0.2 }), G, { tone: 1.1 }).paint(ellipse(62.4, 53.6, 1.7, 1.7), R, { tone: 1.2 }); for (const [x0, y0, x1, y1] of [[62, 38, 62, 32], [54, 42, 49, 37], [71, 42, 76, 37]]) p.paint(limb(x0, y0, 0.5, x1, y1, 0.3), Y, { tone: 1.6, edge: false });
    oldby(p, 22, 93, 1.8, { look: 0.8, left: [0, -14], right: [2, -14] }); parasol(p, 8, 88, 46, 1);
    return p;
  },
  // 페구의 저녁, 병이 든 왕
  byEvening() {
    const p = court(40, 60, { rug: Q, tone: -0.1 }); for (const x of [4, 37, 70]) p.paint(flat(x, 20, 22, 34), D, { tone: 1.6, detail: (u, v) => (54 - v) / -26 }); pagoda(p, 48, 54, 26, { tone: 0 }); palm(p, 80, 55, 0.7, -0.8); p.paint(flat(10, 80, 56, 7), G, { tone: 0.3, detail: (x) => (mod(x, 5) < 1 ? -1.1 : 0.3) }).paint(flat(12, 75, 52, 6), R, { tone: 0.4 }); sleeper(p, 20, 70, 6, { skin: T, hat: K, beard: K }); p.paint(curve([[27, 71], [40, 66], [58, 69], [66, 77], [27, 79]]), Q, { tone: 0.4, detail: petals });
    p.paint(ellipse(42, 71, 4, 2.6), T, { tone: 0.6 }); for (const [x, ink] of [[39.4, R], [41, F], [42.6, V], [44.2, Y]]) p.paint(ellipse(x, 70, 0.9, 0.9), ink, { tone: 1.4 }); lady(p, 76, 90, 1.75, P2, { crown: true, look: -0.8, reach: [-7, -13] }); pot(p, 90, 94, 1.1); candle(p, 8, 94, 8); candle(p, 92, 84, 6); tears(p, 76, 90, 1.75);
    return p;
  },
};
