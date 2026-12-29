import { standing } from './beasts.js';
import { INK } from './palette.js';
import { person } from './people.js';
import { cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { flame, glitter, ridge, starry } from './scene-parts.js';
import { bed } from './scenes-charlemagne.js';
import { boy, cloth, coffer, crown, day, folded, helmet, hill, land, man, pale, snowland, swordOn, tent, water } from './scenes-charlesbold.js';
import { sun, woods } from './scenes-hellas.js';
import { barge, candle, hall, keep, room, sheep, street } from './scenes-jeanne.js';
import { table, tentsFar } from './scenes-shapur.js';
import { dusk, gloom, turban } from './scenes-suleiman.js';
import { kettledrum, smoke } from './scenes-timur.js';

// 하이메 1세 편의 배경. 똑같은 초 열두 자루와 빌린 사슬옷, 망토로 가린 등불, 안장 위의 돌, 천막의 제비, 무화과나무 아래의 닭은 『행적의 책』에 나온다.
// 부리아나의 천막 말고 다른 곳에 보이는 제비는 게임용 각색이다. 사람이 죽거나 팔려 간 일은 빈자리와 남은 물건으로만 그린다.

const L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.sand, H = INK.horse, V = INK.leaf, N = INK.night, Q = INK.yellow, Y = INK.ginger, S = INK.steel, T = INK.stone, A = INK.water;
const K = INK.aragon, O = INK.ricos, U = INK.urgell, M = INK.mayurqa, F = INK.balansiya, Z = INK.azraq, P = INK.mursiya, SKIN = INK.pale;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 물건

// 제비. up이면 날개를 위로 편다
const swallow = (p, x, y, s = 1, up = true) => {
  const k = up ? -1 : 0.35;
  p.paint(shape([[x - 1 * s, y], [x - 7 * s, y + 4.6 * k * s], [x - 3.4 * s, y + 1.2 * s]], { round: 0.2 }), N, { tone: 0.9 }).paint(shape([[x + 1 * s, y], [x + 7 * s, y + 5 * k * s], [x + 3.4 * s, y + 1.2 * s]], { round: 0.2 }), N, { tone: 0.6 });
  for (const d of [-1, 1]) p.paint(limb(x, y + 2 * s, 0.6 * s, x + d * 2 * s, y + 6.4 * s, 0.4 * s), N, { tone: 0.8 });
  p.paint(ellipse(x, y + 0.6 * s, 1.6 * s, 2.6 * s), N, { tone: 0.9 }).paint(ellipse(x, y + 1.4 * s, 0.9 * s, 1.6 * s), C, { tone: 1.2, edge: false }).paint(ellipse(x, y - 1.4 * s, 0.9 * s, 0.6 * s), R, { tone: 1, edge: false });
};
const nest = (p, x, y, s = 1, chicks = 3) => {
  for (let k = 0; k < chicks; k += 1) p.paint(ellipse(x + (k - (chicks - 1) / 2) * 3 * s, y - 2.4 * s, 1.5 * s, 1.5 * s), N, { tone: 0.6 }).paint(shape([[x + (k - (chicks - 1) / 2) * 3 * s - 0.8 * s, y - 3 * s], [x + (k - (chicks - 1) / 2) * 3 * s, y - 4.6 * s], [x + (k - (chicks - 1) / 2) * 3 * s + 0.8 * s, y - 3 * s]], { round: 0 }), Q, { tone: 1.2 });
  p.paint(curve([[x - 6 * s, y - 1.6 * s], [x + 6 * s, y - 1.6 * s], [x + 4 * s, y + 3 * s], [x, y + 4.4 * s], [x - 4 * s, y + 3 * s]]), L, { tone: 0.7, detail: (u, v) => (Math.hypot(mod(u, 4) - 2, mod(v, 3) - 1.5) < 1 ? -0.9 : 0.3) });
};
const loaf = (p, x, y, s = 1) => p.paint(ellipse(x, y, 4.6 * s, 2.6 * s), Y, { tone: 0.6 }).paint(ellipse(x, y - 0.8 * s, 3.8 * s, 1.6 * s), D, { tone: 1 });
const rock = (p, x, y, s = 1) => p.paint(curve([[x - 5 * s, y], [x - 4.6 * s, y - 4 * s], [x - 1 * s, y - 6.6 * s], [x + 3.6 * s, y - 5 * s], [x + 5 * s, y]]), T, { tone: 0.7 });
const sail = (p, x, y, s, ink = C) => { p.paint(limb(x, y - 2 * s, 0.7 * s, x, y - 22 * s, 0.6 * s), L, { tone: 0.6 }).paint(curve([[x - 8 * s, y - 19 * s], [x + 8 * s, y - 20 * s], [x + 9.4 * s, y - 12 * s], [x + 7 * s, y - 5 * s], [x - 7 * s, y - 5 * s], [x - 5 * s, y - 12 * s]]), ink, { tone: 0.7, detail: (u) => (mod(u - x, 5 * s) < 1 ? -0.8 : 0.1) }).paint(curve([[x - 12 * s, y - 4 * s], [x + 13 * s, y - 5 * s], [x + 9 * s, y + 1.4 * s], [x - 9 * s, y + 1.4 * s]]), L, { tone: 0.6, detail: (u, v) => (mod(v, 3) === 0 ? -0.7 : 0.1) }); };
const torch = (p, x, y, s = 1) => { p.paint(limb(x, y, 0.8 * s, x, y - 8 * s, 0.8 * s), L, { tone: 0.8 }); flame(p, x, y - 8 * s, 0.34 * s); };
const banner = (p, x, y, h, ink = K, bars = R) => { p.paint(limb(x, y, 0.8, x, y - h, 0.7), L, { tone: 0.6 }).paint(shape([[x + 1, y - h + 1], [x + 17, y - h + 2], [x + 15, y - h + 13], [x + 1, y - h + 12]], { round: 0.05 }), ink, { tone: 0.8 }); if (bars) for (const k of [2.4, 5.4, 8.4]) p.paint(limb(x + 1.4, y - h + 1 + k, 0.7, x + 15.4, y - h + 2 + k, 0.7), bars, { tone: 0.6, edge: false }); };
const wall = (p, y, h, tone = 0) => { p.paint(flat(0, y - h, 97, h), D, { tone, detail: (u, v) => (mod(v, 6) === 0 || mod(u + (mod(v, 12) < 6 ? 0 : 5), 11) === 0 ? -0.9 : 0.1) }); for (let x = 1; x < 97; x += 9) p.paint(flat(x, y - h - 4, 5, 5), D, { tone: tone + 0.2 }); };
const figTree = (p, x, y, s, tone = 0.4) => { p.paint(limb(x, y, 2.2 * s, x - 2 * s, y - 20 * s, 1.6 * s), L, { tone: 0.3 }).paint(limb(x - 1 * s, y - 14 * s, 1.2 * s, x + 10 * s, y - 26 * s, 0.9 * s), L, { tone: 0.3 }); for (const [a, b, r] of [[-12, -26, 11], [2, -32, 13], [15, -27, 11], [0, -22, 9]]) p.paint(ellipse(x + a * s, y + b * s, r * s, r * 0.72 * s), V, { tone, detail: (u, v) => (cloud(u, v, 5, 3) - 0.5) * 2.2 }); for (const [a, b] of [[-15, -22], [-6, -20], [6, -24], [17, -21], [11, -30], [-2, -34]]) p.paint(ellipse(x + a * s, y + b * s, 1.4 * s, 1.8 * s), P, { tone: 0.8 }); };
const hen = (p, x, y, s = 1) => p.paint(curve([[x - 5 * s, y - 1 * s], [x - 5 * s, y - 6 * s], [x - 1 * s, y - 4.4 * s], [x + 2.4 * s, y - 8 * s], [x + 4.6 * s, y - 6 * s], [x + 3.6 * s, y - 1 * s], [x, y + 0.4 * s]]), C, { tone: 0.8 }).paint(ellipse(x + 3.4 * s, y - 8.6 * s, 1 * s, 0.9 * s), R, { tone: 1 }).paint(limb(x + 4.6 * s, y - 6.6 * s, 0.5 * s, x + 6 * s, y - 6.2 * s, 0.3 * s), Q, { tone: 1 });

// ---- 사람

const lifted = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
// 노랑과 붉은 줄 옷의 왕. age로 머리와 수염을 나눈다
const king = (p, x, y, s, { age = 'adult', bare = false, plainWear = null, ...more } = {}) => {
  const v = lifted(y, s, more), hair = age === 'elder' ? W : Q;
  person(p, x, y, s, plainWear ?? K, { skin: SKIN, hat: hair, robe: true, ...more });
  if (!plainWear) for (const d of [-2.6, 0, 2.6]) p.paint(limb(x + d * s, v - 14.4 * s, 0.6 * s, x + d * 1.3 * s, y - 2 * s, 0.7 * s), R, { tone: 0.6, edge: false });
  if (!bare) crown(p, x, v - 23 * s, 0.44 * s, R);
  if (more.back || age === 'young') return;
  if (age === 'elder') p.paint(curve([[x - 2.4 * s, v - 18.8 * s], [x + 2.4 * s, v - 18.8 * s], [x + 1.7 * s, v - 14.6 * s], [x, v - 13.4 * s], [x - 1.7 * s, v - 14.6 * s]]), hair, { tone: 0.6 });
  else p.paint(curve([[x - 2.6 * s, v - 18.2 * s], [x - 1 * s, v - 17.2 * s], [x + 1 * s, v - 17.2 * s], [x + 2.6 * s, v - 18.2 * s], [x + 1.6 * s, v - 16 * s], [x, v - 15.4 * s], [x - 1.6 * s, v - 16 * s]]), Y, { tone: 0.5 });
};
// 어린 왕
const lad = (p, x, y, s, more = {}) => { person(p, x, y, s, K, { skin: SKIN, hat: Q, robe: true, ...more }); for (const d of [-2, 1.6]) p.paint(limb(x + d * s, lifted(y, s, more) - 14 * s, 0.6 * s, x + d * 1.3 * s, y - 2 * s, 0.6 * s), R, { tone: 0.6, edge: false }); };
// 짐꾼 마테우. 붉은 모자와 푸른 옷
const mateu = (p, x, y, s, { old = false, load = true, ...more } = {}) => { if (load) p.paint(ellipse(x - 4.6 * s, y - 12 * s, 3.6 * s, 5.4 * s), D, { tone: 0.4 }); man(p, x, y, s, A, { on: 'beret', cap: R, hat: old ? E : L, ...(old ? { beard: E } : {}), ...more }); };
const knight = (p, x, y, s, ink, more = {}) => man(p, x, y, s, ink, { on: 'sallet', metal: S, band: ink, ...more });
const moor = (p, x, y, s, ink, more = {}) => turban(p, x, y, s, ink, { beard: B, cap: W, trim: Q, ...(more.sit ? { lift: 6.4 } : {}), ...more });

export const JAUME = {
  // 같은 크기의 초 열두 자루와 창턱의 부스러기
  jmMonzon() {
    const p = room({ night: false }); p.paint(flat(58, 14, 30, 34), INK.far, { tone: 1.6 }).paint(flat(56, 48, 34, 4), T, { tone: 0.6 }).paint(flat(56, 11, 34, 4), L, { tone: 0.6 }); nest(p, 80, 19, 0.9, 3); swallow(p, 68, 30, 1.1); for (const x of [62, 66, 71]) p.paint(ellipse(x, 47, 0.9, 0.6), Y, { tone: 1 });
    p.paint(flat(4, 40, 46, 3), L, { tone: 0.8 }); for (let k = 0; k < 12; k += 1) { const h = k === 6 ? 10 : 4 + mod(k * 5, 3) * 0.6; p.paint(limb(7 + k * 3.7, 40, 0.9, 7 + k * 3.7, 40 - h, 0.9), C, { tone: 1 }); if (k === 6) p.paint(ellipse(7 + k * 3.7, 27, 1.4, 2.6), INK.dawn, { tone: 3 }); }
    man(p, 24, 94, 1.75, W, { hat: E, beard: E, look: 0.8, right: [7, -12], left: [-4, -8], robe: true }); p.paint(limb(24, 70, 1, 24, 80, 1), R, { tone: 0.8 }).paint(limb(19.4, 74, 1, 28.6, 74, 1), R, { tone: 0.8 }); loaf(p, 38, 73, 1); lad(p, 56, 94, 1.3, { look: 0.8, pose: 'point' }); boy(p, 76, 95, 1.25, M, { look: -0.8 }); return p;
  },
  // 헐렁한 사슬옷과 아침의 다리
  jmGonio() {
    const p = day(1.2); ridge(p, V, 38, 6, 6, 0); keep(p, 14, 44, 0.8, 0.2); sun(p, 78, 14, 5); land(p, 44, V, 0.2); water(p, 52, 66, 0.4); p.paint(shape([[30, 50], [100, 46], [100, 56], [30, 62]], { round: 0 }), T, { tone: 0.6, detail: (x, y) => (mod(x, 9) === 0 ? -1 : 0.1) }); p.paint(flat(0, 68, 97, 29), D, { tone: 0.2, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.6 });
    standing(p, 82, 90, 1.3, H, { saddle: K }); lad(p, 46, 94, 1.35, { look: -0.8, pose: 'open' }); p.paint(curve([[36, 90], [38, 75], [46, 72], [54, 75], [56, 90]]), I, { tone: 0.8, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 ? 0.3 : -0.9) }); man(p, 20, 95, 1.75, L, { hat: L, beard: L, look: 0.8, pose: 'open' }); mateu(p, 66, 96, 1.1, { look: -0.8 }); return p;
  },
  // 제단에서 집어 든 칼
  jmSword() {
    const p = hall({ glass: true, rug: R }); p.paint(flat(26, 60, 44, 4), W, { tone: 1 }).paint(flat(28, 64, 40, 13), W, { tone: 0.2, detail: (x) => (mod(x, 7) === 0 ? -1 : 0.1) }); for (const x of [30, 66]) candle(p, x, 60); p.paint(limb(48, 50, 1.2, 48, 32, 1.2), G, { tone: 1 }).paint(limb(41, 38, 1.2, 55, 38, 1.2), G, { tone: 1 });
    king(p, 48, 94, 1.6, { age: 'young', bare: true, look: 0.3, right: [6, -12], left: [-4, -9] }); swordOn(p, 58, 80, 1.1, 1.2); man(p, 18, 95, 1.75, N, { on: 'felt', cap: N, band: G, beard: W, look: 0.8, pose: 'fold', robe: true }); knight(p, 80, 95, 1.6, O, { look: -0.8, pose: 'fold' }); knight(p, 92, 94, 1.45, U, { look: -0.8, pose: 'fold' }); return p;
  },
  // 밤거리의 양 떼
  jmHuesca() {
    const p = starry(); street(p, 52, -0.7, 1); p.paint(flat(0, 52, 97, 45), T, { tone: -0.6, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.8 : 0.1) }); p.paint(flat(38, 24, 22, 30), T, { tone: -0.2 }).paint(shape([[42, 54], [42, 36], [49, 30], [56, 36], [56, 54]], { round: 0.2 }), B, { tone: 0.2 }); for (let x = 34; x < 66; x += 4) p.paint(ellipse(x, 44 + Math.sin((x - 34) / 10) * 5, 1.8, 1.1), I, { tone: 0.9 });
    man(p, 72, 74, 1.35, O, { on: 'sallet', band: O, beard: E, look: -0.8, pose: 'fold' }); torch(p, 82, 68, 1.2); for (const [x, y, s] of [[16, 76, 1.1], [32, 72, 1], [30, 86, 1.25], [50, 80, 1.15], [64, 90, 1.3]]) sheep(p, x, y, s); king(p, 12, 95, 1.45, { age: 'young', bare: true, plainWear: N, look: 0.8, pose: 'fold' }); mateu(p, 84, 96, 1.4, { look: -0.8, pose: 'open' }); return p;
  },
  // 법정에 선 백작부인
  jmCountess() {
    const p = hall({ rug: U }); banner(p, 8, 50, 38); banner(p, 74, 50, 38, U, null); table(p, 26, 90, 34, 14); folded(p, 32, 74, 1.4, 1.2); king(p, 20, 78, 1.45, { age: 'young', look: 0.8, pose: 'fold' }); cloth(p, 56, 94, 1.75, U, W, L, { look: -0.8, reach: [-8, -15] }); man(p, 76, 94, 1.65, R, { on: 'felt', cap: R, band: R, look: -0.8, pose: 'point', robe: true }); knight(p, 91, 96, 1.5, O, { look: -0.8, pose: 'fold' }); return p;
  },
  // 빵과 올리브로 그린 지도
  jmSupper() {
    const p = room({ night: true, hearth: true }); man(p, 18, 78, 1.5, R, { on: 'beret', cap: R, look: 0.8, pose: 'fold' }); man(p, 76, 78, 1.6, A, { on: 'beret', cap: Q, beard: Y, look: -0.8, right: [3, -8], left: [-8, -9] }); king(p, 46, 78, 1.55, { age: 'young', look: 0.8, pose: 'open' }); p.paint(flat(6, 74, 84, 5), L, { tone: 1 }).paint(flat(8, 79, 80, 17), W, { tone: 0.4, detail: (x) => (mod(x, 9) === 0 ? -0.9 : 0.1) });
    loaf(p, 52, 72, 1.7); p.paint(ellipse(64, 71, 1.6, 1.3), V, { tone: 1 }).paint(ellipse(39, 73, 1.5, 1.2), V, { tone: 0.6 }); for (const x of [14, 28, 82]) p.paint(ellipse(x, 74, 5, 1.8), G, { tone: 0.8 }); candle(p, 34, 74); return p;
  },
  // 망토로 가린 등불
  jmLantern() {
    const p = starry(); ridge(p, N, 40, 4, 8, -0.3); water(p, 40, 97, -0.7); for (const [x, y, s] of [[14, 50, 0.45], [32, 54, 0.55], [86, 52, 0.5]]) { sail(p, x, y, s, E); p.paint(ellipse(x, y - 5 * s, 1.2, 1.2), Q, { tone: 2 }); } glitter(p, 60, 30); p.paint(curve([[-4, 80], [30, 84], [70, 84], [100, 78], [100, 100], [-4, 100]]), L, { tone: 0.4, detail: (x, y) => (mod(y, 5) === 0 ? -0.9 : 0.1) }); p.paint(limb(76, 97, 1.8, 76, 10, 1.4), L, { tone: 0.4 }).paint(curve([[62, 14], [92, 12], [95, 40], [88, 54], [64, 52], [68, 34]]), C, { tone: -0.2 });
    king(p, 34, 92, 1.65, { age: 'young', look: 0.8, right: [7, -14], left: [-4, -9] }); p.paint(shape([[48, 70], [54, 70], [55, 80], [47, 80]], { round: 0.1 }), I, { tone: 0.6 }).paint(ellipse(51, 75, 2.6, 3.6), Q, { tone: 2.2 }); p.paint(curve([[58, 60], [64, 62], [65, 86], [57, 88], [55, 74]]), N, { tone: 0.8 }); mateu(p, 68, 93, 1.45, { load: false, look: -0.8, right: [3, -8], left: [-7, -18] }); return p;
  },
  // 별이 뜬 뒤의 국 한 그릇
  jmStars() {
    const p = starry(); ridge(p, N, 48, 5, 5, -0.3); land(p, 54, V, -0.8); tent(p, 76, 70, 1.5, C, V); for (const [x, y] of [[8, 60], [16, 62], [24, 59]]) torch(p, x, y, 0.7); table(p, 46, 92, 44, 12); king(p, 24, 92, 1.65, { age: 'young', bare: true, sit: true, look: 0.8, pose: 'down' }); man(p, 72, 94, 1.65, C, { hat: Y, look: -0.8, right: [3, -8], left: [-8, -11] }); for (const [x, t] of [[38, 0.6], [54, 1]]) p.paint(curve([[x - 5, 77], [x + 5, 77], [x + 3, 81], [x - 3, 81]]), G, { tone: t }).paint(ellipse(x, 77, 5, 1.4), Y, { tone: 0.4 }); helmet(p, 90, 94, 1); helmet(p, 58, 96, 0.9); return p;
  },
  // 안장에 실은 돌
  jmTrench() {
    const p = day(1); keep(p, 74, 44, 0.8, 0.2); wall(p, 46, 16, 0.2); land(p, 46, V, 0); p.paint(flat(0, 48, 97, 8), A, { tone: -0.6 }); for (const [x, y] of [[20, 55], [28, 54], [38, 56], [48, 55]]) rock(p, x, y, 0.9); p.paint(shape([[58, 66], [94, 60], [96, 66], [60, 72]], { round: 0 }), L, { tone: 0.7 }); for (const x of [66, 88]) p.paint(ellipse(x, 72, 4, 4), L, { tone: 0.4 });
    standing(p, 26, 88, 1.35, H, { saddle: K }); rock(p, 26, 65, 1.4); king(p, 48, 94, 1.65, { age: 'young', look: 0.8, right: [6, -11], left: [-5, -11] }); rock(p, 48, 80, 1.3); man(p, 74, 95, 1.7, W, { hat: L, look: -0.8, pose: 'open', robe: true }); for (const d of [-1, 1]) p.paint(limb(74 + d * 5.4, 72, 1.8, 74 + d * 7.4, 90, 2.4), B, { tone: 0.2 }); rock(p, 88, 95, 0.7); return p;
  },
  // 아무도 없는 마당
  jmEmpty() {
    const p = pale(); wall(p, 58, 40, 0.1); p.paint(shape([[60, 58], [60, 34], [68, 27], [76, 34], [76, 58]], { round: 0.2 }), B, { tone: 0.2 }); p.paint(shape([[14, 58], [14, 36], [22, 29], [30, 36], [30, 58]], { round: 0.2 }), B, { tone: 0.1 }); p.paint(flat(0, 58, 97, 39), T, { tone: 0.2, detail: (x, y) => ((x + Math.floor(y / 7) * 5) % 14 < 1 || y % 7 < 1 ? -0.8 : 0) }); p.paint(ellipse(66, 86, 13, 6), T, { tone: 0.6 }).paint(ellipse(66, 83, 13, 5), T, { tone: 1 }).paint(ellipse(66, 83, 9.6, 3.4), A, { tone: -0.6 }); for (const x of [55, 77]) p.paint(limb(x, 84, 1, x, 60, 1), L, { tone: 0.6 }); p.paint(limb(53, 60, 1.2, 79, 60, 1.2), L, { tone: 0.8 }).paint(limb(64, 60, 0.4, 62, 74, 0.4), D, { tone: 1 });
    king(p, 42, 92, 1.75, { age: 'young', look: 0.8, right: [8, -12], left: [-4, -8] }); p.paint(shape([[54, 73], [62, 73], [61, 81], [55, 81]], { round: 0.05 }), L, { tone: 0.8 }); coffer(p, 14, 92, 1, true); for (const [x, y] of [[26, 94], [86, 94]]) p.paint(ellipse(x, y, 4, 1.6), M, { tone: 0.4 }); swallow(p, 48, 18, 0.9); return p;
  },
  // 바닷가 언덕의 불 삼백 개
  jmFires() {
    const p = dusk(); water(p, 36, 58, -0.5); ridge(p, N, 36, 4, 9, -0.2); glitter(p, 46, 40); hill(p, [[-6, 66], [20, 54], [50, 58], [80, 52], [102, 60], [102, 100], [-6, 100]], V, -0.7); for (const [x, y, s] of [[8, 62, 0.3], [18, 58, 0.28], [30, 60, 0.32], [42, 62, 0.3], [56, 61, 0.3], [68, 58, 0.32], [80, 56, 0.3], [90, 60, 0.32], [14, 72, 0.4], [82, 70, 0.4]]) flame(p, x, y, s); king(p, 34, 93, 1.75, { look: 0.8, right: [7, -17], left: [-5, -10], stride: 1 }); torch(p, 47, 68, 1.1); mateu(p, 66, 95, 1.6, { load: false, look: -0.8, right: [7, -16], left: [-5, -9], stride: 1 }); torch(p, 78, 74, 1); return p;
  },
  // 눈 속에서 등을 붙인 사람들
  jmSnow() {
    const p = gloom(); ridge(p, W, 44, 10, 6, -0.4); keep(p, 72, 42, 0.8, -0.2); snowland(p, 50); standing(p, 84, 74, 1.1, H, { saddle: D }); king(p, 38, 92, 1.75, { bare: true, plainWear: N, sit: true, look: -0.6, pose: 'fold' }); man(p, 58, 92, 1.75, D, { on: 'hood', cap: L, beard: L, sit: true, look: 0.6, pose: 'fold' }); man(p, 12, 92, 1.5, V, { on: 'hood', cap: V, sit: true, look: 0.6, pose: 'fold' }); for (let k = 0; k < 60; k += 1) p.paint(ellipse(mod(k * 37 + 5, 97), mod(k * 53 + 11, 97), 0.8, 0.8), W, { tone: 2, edge: false }); return p;
  },
  // 찢은 셔츠와 다리의 상처
  jmBandage() {
    const p = starry(); tentsFar(p, [14, 84], 52, 1.2, C); land(p, 52, V, -0.8); p.paint(flat(2, 54, 40, 5), L, { tone: 0.3 }); for (let x = 3; x < 42; x += 5) p.paint(limb(x, 70, 1, x, 46, 1), L, { tone: 0.5 }); torch(p, 48, 62, 1.2); man(p, 32, 86, 1.75, K, { hat: Q, beard: Y, sit: true, look: 0.8, pose: 'open' }); p.paint(limb(32, 86, 3, 54, 88, 2.4), L, { tone: 0.4 }).paint(limb(44, 86.6, 3.2, 50, 87.4, 3.2), W, { tone: 1 }).paint(ellipse(47, 86.4, 1.2, 1), R, { tone: 0.6 });
    king(p, 64, 92, 1.7, { bare: true, plainWear: C, sit: true, look: -0.8, right: [3, -8], left: [-9, -8] }); boy(p, 86, 95, 1.45, L, { look: -0.8 }); p.paint(limb(76, 78, 1.6, 82, 80, 1.6), W, { tone: 0.9 }); p.paint(limb(22, 95, 0.6, 44, 93, 0.6), L, { tone: 1 }).paint(shape([[44, 91.6], [48, 93], [44, 94.6]], { round: 0 }), S, { tone: 1 }); return p;
  },
  // 걷지 않은 천막
  jmSwallow() {
    const p = day(1.3); ridge(p, V, 42, 5, 6, 0.2); water(p, 40, 50, 0.6); land(p, 48, V, 0.4); tent(p, 40, 84, 2.9, K, R); p.paint(limb(40, 34, 1.4, 40, 20, 1), L, { tone: 0.6 }).paint(ellipse(40, 21, 4, 3.4), G, { tone: 1.2 }); nest(p, 47, 25, 1.15, 3); swallow(p, 62, 16, 1.5); swallow(p, 24, 12, 1.1, false); king(p, 72, 94, 1.7, { look: -0.8, right: [3, -9], left: [-6, -21] }); mateu(p, 90, 95, 1.45, { look: -0.8, pose: 'open' }); man(p, 12, 95, 1.55, K, { hat: Q, beard: Y, look: 0.8, pose: 'fold' }); return p;
  },
  // 백 번 뒤척인 침대
  jmVow() {
    const p = room({ night: true }); p.paint(flat(62, 14, 24, 28), N, { tone: 0.6 }); for (const [x, y] of [[66, 36], [70, 38], [75, 35], [80, 38]]) p.paint(ellipse(x, y, 1, 1), Q, { tone: 2 }); p.paint(flat(62, 38, 24, 4), B, { tone: 0.2 }).paint(flat(60, 42, 28, 3), T, { tone: 0.4 }); bed(p, 8, 78, 56, R); p.paint(curve([[14, 78], [20, 68], [34, 72], [46, 66], [60, 78]]), C, { tone: 0.5, detail: (x, y) => (mod(x + y * 0.6, 6) === 0 ? -1 : 0.2) }); king(p, 32, 84, 1.7, { bare: true, plainWear: W, sit: true, look: 0.8, pose: 'down' }); mateu(p, 76, 95, 1.6, { load: false, sit: true, look: -0.8, pose: 'open' }); candle(p, 90, 82); return p;
  },
  // 무화과나무 아래의 밥상
  jmFigs() {
    const p = day(1.1); ridge(p, V, 40, 6, 7, 0.1); p.paint(flat(74, 24, 12, 20), D, { tone: 0.4 }); for (const x of [73, 79, 84]) p.paint(flat(x, 21, 3, 4), D, { tone: 0.6 }); land(p, 44, D, 0.4); figTree(p, 30, 78, 1.5); p.paint(shape([[26, 82], [74, 82], [82, 95], [18, 95]], { round: 0.05 }), M, { tone: 0.6, detail: (x, y) => (mod(x, 9) === 0 ? 1 : 0) }); loaf(p, 40, 88, 1.1); loaf(p, 52, 90, 1); p.paint(ellipse(64, 88, 6, 2.2), G, { tone: 0.8 }).paint(ellipse(64, 86, 4, 2.4), Y, { tone: 0.8 }); hen(p, 88, 95, 1); hen(p, 10, 94, 0.9); king(p, 30, 84, 1.55, { sit: true, look: 0.8, pose: 'open' }); moor(p, 64, 80, 1.55, D, { beard: W, sit: true, look: -0.8, pose: 'fold' }); moor(p, 82, 82, 1.35, V, { sit: true, look: -0.8, pose: 'fold' }); return p;
  },
  // 배와 성벽과 진영의 불
  jmTorches() {
    const p = starry(); water(p, 34, 54, -0.8); for (const [x, y] of [[16, 42], [36, 45], [58, 42], [80, 46]]) { sail(p, x, y, 0.5, E); for (const d of [-5, 0, 5]) p.paint(ellipse(x + d, y - 3, 0.9, 0.9), Q, { tone: 2.2, edge: false }); } wall(p, 97, 40, -0.6); for (let x = 6; x < 97; x += 12) flame(p, x, 53, 0.26); moor(p, 34, 92, 1.8, F, { look: 0.6, right: [6, -15], left: [-7, -17] }); kettledrum(p, 48, 94, 1.5); moor(p, 74, 94, 1.55, C, { look: -0.8, pose: 'open' }); boy(p, 88, 96, 1.2, F, { look: -0.8 }); return p;
  },
  // 탑 위의 깃발과 떠나는 사람들
  jmBanner() {
    const p = day(1); p.paint(flat(66, 14, 22, 40), D, { tone: 0.3, detail: (u, v) => (mod(v, 6) === 0 || mod(u + (mod(v, 12) < 6 ? 0 : 5), 11) === 0 ? -0.9 : 0.1) }); for (const x of [65, 72, 79, 86]) p.paint(flat(x, 11, 4, 4), D, { tone: 0.5 }); wall(p, 54, 14, 0.1); banner(p, 76, 12, 14); land(p, 54, D, 0.3); for (let k = 0; k < 8; k += 1) turban(p, 92 - k * 8, 62 + k * 0.8, 0.62 + k * 0.02, [F, C, V, D][k % 4], { beard: B, cap: W, trim: W, back: true }); king(p, 28, 92, 1.8, { sit: true, bare: true, look: 0.8, pose: 'down' }); crown(p, 44, 94, 0.7); moor(p, 74, 95, 1.75, F, { cap: F, look: -0.8, pose: 'open' }); return p;
  },
  // 안장을 내리는 저녁
  jmQueen() {
    const p = dusk(); ridge(p, N, 42, 6, 5, -0.2); land(p, 46, V, -0.3); tent(p, 14, 66, 1.2, K, R); tent(p, 86, 62, 1.1, W, P); standing(p, 24, 90, 1.5, H, {}); p.paint(curve([[36, 95], [38, 88], [48, 86], [54, 90], [54, 95]]), L, { tone: 0.8 }).paint(limb(38, 90, 1, 52, 90, 1), Q, { tone: 0.8 }); king(p, 54, 92, 1.7, { look: 0.8, pose: 'down' }); cloth(p, 78, 94, 1.7, M, C, Y, { look: -0.8, reach: [-8, -14] }); crown(p, 78, 52, 0.55); return p;
  },
  // 울리는 빈 창고
  jmWheat() {
    const p = room({ night: false }); p.paint(flat(4, 20, 88, 50), L, { tone: -0.2, detail: (x, y) => (mod(x, 11) === 0 ? -1.2 : 0.1) }); for (const x of [16, 38, 60]) p.paint(flat(x - 9, 42, 20, 28), L, { tone: 0.4 }).paint(flat(x - 7, 46, 16, 22), B, { tone: 0.2 }); for (const [x, y] of [[22, 88], [34, 92], [46, 90], [58, 94]]) p.paint(ellipse(x, y, 1.1, 0.7), Q, { tone: 1.2 }); moor(p, 28, 86, 1.75, Z, { cap: Z, look: 0.8, right: [8, -11], left: [-4, -8] }); p.paint(ellipse(43, 66, 1.2, 0.8), Q, { tone: 1.8 }); moor(p, 56, 92, 1.55, C, { cap: Z, look: -0.8, pose: 'open' }); moor(p, 82, 95, 1.6, N, { cap: D, trim: D, look: -0.8, pose: 'fold' }); coffer(p, 80, 96, 0.8, true); return p;
  },
  // 새벽 길 위의 아버지와 아들들
  jmNight() {
    const p = starry(); ridge(p, N, 50, 5, 8, -0.2); p.paint(flat(0, 44, 97, 8), INK.dawn, { tone: -0.6, edge: false }); land(p, 52, V, -0.8); for (const [x, y] of [[74, 56], [84, 58]]) p.paint(curve([[x - 5, y], [x - 4, y - 6], [x, y - 9], [x + 4, y - 6], [x + 5, y]]), W, { tone: -0.2 }); standing(p, 18, 84, 1.3, H, { saddle: K }); king(p, 40, 93, 1.75, { age: 'elder', look: 0.8, pose: 'open' }); knight(p, 66, 94, 1.65, K, { look: -0.8, pose: 'fold' }); man(p, 84, 95, 1.55, K, { hat: Q, look: -0.8, pose: 'fold' }); mateu(p, 10, 96, 1.3, { old: true, look: 0.8 }); swallow(p, 58, 26, 0.8); return p;
  },
  // 네 바람과 건네준 키
  jmSea() {
    const p = gloom(); water(p, 44, 97, -0.4); for (const [x, y, w] of [[18, 10, 26], [62, 14, 32], [90, 8, 20]]) p.paint(ellipse(x, y, w, 8), N, { tone: 0.3, edge: false }); sail(p, 78, 54, 1.2, W); p.paint(limb(78, 34, 1, 78, 46, 1), R, { tone: 0.8 }).paint(limb(73, 39, 1, 83, 39, 1), R, { tone: 0.8 }); for (const [x, y] of [[10, 62], [40, 58], [92, 66]]) p.paint(curve([[x - 12, y], [x - 4, y - 5], [x + 3, y - 6], [x + 8, y - 2], [x + 2, y - 3], [x - 4, y]]), W, { tone: 0.8 }); p.paint(curve([[-4, 76], [40, 82], [100, 76], [100, 100], [-4, 100]]), L, { tone: 0.5, detail: (x, y) => (mod(y, 5) === 0 ? -0.9 : 0.1) }); king(p, 28, 94, 1.7, { age: 'elder', look: 0.8, pose: 'open' }); man(p, 60, 95, 1.7, A, { on: 'beret', cap: R, beard: E, look: 0.8, right: [7, -15], left: [-5, -10] }); p.paint(limb(70, 92, 1.4, 76, 62, 1.3), L, { tone: 0.9 }).paint(shape([[73, 64], [82, 60], [84, 72], [75, 75]], { round: 0.1 }), L, { tone: 1 }); swallow(p, 46, 30, 1.1); return p;
  },
  // 펄쩍 뛰는 말
  jmLyon() {
    const p = day(1.2); street(p, 48, 0, 0.9); p.paint(flat(0, 48, 97, 49), T, { tone: 0.1, detail: (x, y) => ((x + Math.floor(y / 7) * 5) % 14 < 1 || y % 7 < 1 ? -0.7 : 0) }); standing(p, 48, 82, 1.7, W, { saddle: K }); king(p, 46, 70, 1.35, { age: 'elder', sit: true, look: 0.8, right: [7, -12], left: [-4, -10] }); for (const [x, y] of [[34, 87], [58, 88], [68, 86]]) p.paint(ellipse(x, y, 5, 2), D, { tone: 0.8, edge: false }); man(p, 10, 95, 1.55, A, { on: 'felt', cap: A, band: Q, look: 0.8, pose: 'open' }); mateu(p, 80, 96, 1.55, { old: true, look: -0.8, right: [6, -19], left: [-6, -19] }); man(p, 92, 90, 1.3, R, { on: 'felt', cap: R, band: R, look: -0.8, pose: 'fold', robe: true }); return p;
  },
  // 창밖에서 나는 연습을 하는 새끼들
  jmLast() {
    const p = room({ night: false }); p.paint(flat(8, 12, 34, 34), INK.far, { tone: 1.6 }).paint(flat(6, 46, 38, 4), T, { tone: 0.6 }).paint(flat(6, 9, 38, 4), L, { tone: 0.6 }); nest(p, 36, 17, 0.9, 1); for (const [x, y, s] of [[14, 22, 0.8], [22, 30, 0.8], [28, 21, 0.7], [16, 38, 0.8]]) swallow(p, x, y, s, y % 2 === 0); bed(p, 32, 80, 58, C); p.paint(curve([[34, 80], [38, 73], [68, 72], [74, 80]]), W, { tone: 0.5 }); p.paint(ellipse(80, 69, 5, 4.6), SKIN, { tone: 0.6 }).paint(curve([[75, 72], [84, 73], [78, 79], [72, 76]]), W, { tone: 0.8 }).paint(curve([[76, 66], [78, 63], [84, 64], [86, 70], [82, 67]]), W, { tone: 0.8 });
    man(p, 56, 95, 1.6, K, { hat: L, beard: L, sit: true, look: 0.6, pose: 'open' }); swordOn(p, 66, 90, 1, 0.1); crown(p, 48, 96, 0.7); mateu(p, 16, 95, 1.65, { old: true, look: -0.4, pose: 'point' }); return p;
  },
  // 오늘의 처마와 사다리
  jmToday() {
    const p = day(1.3); p.paint(flat(38, 14, 59, 64), C, { tone: 0.4 }).paint(flat(34, 9, 63, 6), INK.terracotta, { tone: 0.6, detail: (x) => (mod(x, 5) === 0 ? -1 : 0.1) }); p.paint(flat(48, 32, 14, 20), A, { tone: 0.2 }).paint(flat(46, 52, 18, 2), L, { tone: 0.6 }); banner(p, 78, 60, 30); nest(p, 60, 19, 1.2, 3); swallow(p, 22, 20, 1.5); swallow(p, 42, 26, 1, false); p.paint(flat(0, 78, 97, 19), T, { tone: 0.4, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.7 : 0) }); for (const x of [74, 84]) p.paint(limb(x + 2, 92, 1.1, x - 8, 20, 1), L, { tone: 0.8 }); for (let k = 0; k < 8; k += 1) p.paint(limb(75 - k * 1.2, 86 - k * 8, 0.8, 85 - k * 1.2, 86 - k * 8, 0.8), L, { tone: 0.8 }); cloth(p, 24, 95, 1.75, V, P, W, { look: 0.8, reach: [9, -18] }); boy(p, 50, 96, 1.35, Q, { look: 0.6, right: [6, -20], left: [-6, -20] }); return p;
  },
};
