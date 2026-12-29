import { standing } from './beasts.js';
import { INK } from './palette.js';
import { person } from './people.js';
import { cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { flame, glitter, ridge, starry } from './scene-parts.js';
import { bed } from './scenes-charlemagne.js';
import { bare, boy, cask, cloth, coffer, crown, day, folded, helmet, hill, land, man, pale, snowland, swordOn, tent, troop, water } from './scenes-charlesbold.js';
import { sun, woods } from './scenes-hellas.js';
import { barge, candle, hall, keep, room } from './scenes-jeanne.js';
import { table } from './scenes-shapur.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { smoke } from './scenes-timur.js';

// 야기에우워 편의 배경. 배를 이은 다리와 두 자루 칼, 사냥감을 실은 수레, 붉은 천, 대리석 무덤은 그 무렵의 글과 남은 물건을 참고했다.
// 부러뜨린 가지 세 토막이 뒤에도 이어지는 것은 게임용 각색이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.sand, H = INK.horse, V = INK.leaf, N = INK.night, Q = INK.yellow, Y = INK.ginger, S = INK.steel, T = INK.stone;
const K = INK.jagiellon, F = INK.trakai, X = INK.opole, U = INK.volhyn, SKIN = INK.pale;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 물건

// 세 토막 난 가지
const twigs = (p, x, y, s = 1) => { for (const [a, b, c, d] of [[0, 0, 5, -2], [7, -3, 12, -4], [14, -3, 18, -7]]) p.paint(limb(x + a * s, y + b * s, 0.8 * s, x + c * s, y + d * s, 0.7 * s), L, { tone: 1 }); };
const cart = (p, x, y, s, load) => { load(); p.paint(flat(x - 14 * s, y - 9 * s, 28 * s, 4 * s), L, { tone: 0.8, detail: (u) => (mod(u, 6) === 0 ? -0.9 : 0.1) }); for (const k of [-9, 9]) p.paint(ellipse(x + k * s, y - 3 * s, 5 * s, 5 * s), L, { tone: 0.3 }).paint(ellipse(x + k * s, y - 3 * s, 3.4 * s, 3.4 * s), D, { tone: 0.2 }).paint(limb(x + (k - 3) * s, y - 3 * s, 0.6 * s, x + (k + 3) * s, y - 3 * s, 0.6 * s), L, { tone: 0.6 }).paint(limb(x + k * s, y - 6 * s, 0.6 * s, x + k * s, y, 0.6 * s), L, { tone: 0.6 }); };
const pear = (p, x, y, s = 1) => p.paint(curve([[x - 2.6 * s, y], [x - 2.4 * s, y - 2.6 * s], [x - 0.8 * s, y - 5.6 * s], [x + 0.8 * s, y - 5.6 * s], [x + 2.4 * s, y - 2.6 * s], [x + 2.6 * s, y], [x, y + 1.2 * s]]), V, { tone: 1.3 }).paint(limb(x, y - 5.6 * s, 0.4 * s, x + 0.8 * s, y - 7.4 * s, 0.4 * s), L, { tone: 0.6 });
const bird = (p, x, y, s = 1) => p.paint(ellipse(x, y, 3.6 * s, 2.2 * s, -20), Y, { tone: 0.6 }).paint(ellipse(x + 3 * s, y - 2 * s, 1.7 * s, 1.6 * s), Y, { tone: 0.9 }).paint(limb(x + 4.4 * s, y - 2.6 * s, 0.4 * s, x + 6 * s, y - 3.6 * s, 0.3 * s), G, { tone: 0.8 }).paint(limb(x - 3 * s, y + 1 * s, 0.8 * s, x - 7 * s, y + 2.6 * s, 0.7 * s), L, { tone: 0.8 });
const ringOn = (p, x, y, s = 1) => p.paint(ellipse(x, y, 2.6 * s, 2.6 * s), Q, { tone: 1.3 }).paint(ellipse(x, y, 1.5 * s, 1.5 * s), B, { tone: 0.2 }).paint(ellipse(x, y - 2.7 * s, 1.1 * s, 1 * s), R, { tone: 1.2 });
const birch = (p, x, y, h) => { p.paint(limb(x, y, 1.6, x + 0.6, y - h, 1), W, { tone: 0.4, detail: (u, v) => (mod(v + u, 6) === 0 ? -2.4 : 0.1) }); for (const [t, dx] of [[0.6, -7], [0.75, 7], [0.9, -4]]) p.paint(limb(x, y - h * t, 0.7, x + dx, y - h * t - 7, 0.4), W, { tone: 0 }).paint(ellipse(x + dx, y - h * t - 8, 6, 4.6), V, { tone: 0.6 }); };

// ---- 사람

const lifted = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
// 양가죽 외투의 왕. young이면 붉은 털모자와 갈색 머리, 아니면 벗어진 머리와 작은 관
const jogaila = (p, x, y, s, { young = false, bareHead = false, shaved = false, ...more } = {}) => {
  const v = lifted(y, s, more);
  person(p, x, y, s, young ? INK.hide : E, { skin: SKIN, hat: young ? K : SKIN, robe: true, ...more });
  if (young) p.paint(curve([[x - 3.8 * s, v - 23 * s], [x - 2.8 * s, v - 27 * s], [x, v - 28.6 * s], [x + 2.8 * s, v - 27 * s], [x + 3.8 * s, v - 23 * s]]), K, { tone: 0.7 }).paint(limb(x - 3.8 * s, v - 22.8 * s, 1.1 * s, x + 3.8 * s, v - 22.8 * s, 1.1 * s), C, { tone: 0.8 });
  else for (const k of [-1, 1]) p.paint(ellipse(x + k * 3.9 * s, v - 20.4 * s, 0.9 * s, 1.9 * s), E, { tone: 1 });
  if (!young && !bareHead) crown(p, x, v - 23 * s, 0.44 * s, R);
  if (more.back) return;
  if (!shaved) p.paint(curve([[x - 2.4 * s, v - 18.8 * s], [x + 2.4 * s, v - 18.8 * s], [x + 1.6 * s, v - 16.6 * s], [x, v - 15.8 * s], [x - 1.6 * s, v - 16.6 * s]]), young ? L : W, { tone: 0.6 });
  p.paint(limb(x - 2.4 * s, v - 15 * s, 0.9 * s, x, v - 11.4 * s, 0.9 * s), C, { tone: 1 }).paint(limb(x + 2.4 * s, v - 15 * s, 0.9 * s, x, v - 11.4 * s, 0.9 * s), C, { tone: 0.8 }).paint(limb(x, v - 11.4 * s, 0.9 * s, x, v - 4 * s, 0.9 * s), C, { tone: 0.7 });
};
// 흰 망토와 검은 십자의 기사단원
const brother = (p, x, y, s, { cap = null, ...more } = {}) => {
  man(p, x, y, s, W, { on: cap, metal: S, band: B, hat: L, robe: true, ...more });
  if (!more.back) p.paint(limb(x - 2 * s, y - 13 * s, 0.6 * s, x - 2 * s, y - 8.4 * s, 0.6 * s), B, { tone: 0.6 }).paint(limb(x - 3.8 * s, y - 11.4 * s, 0.6 * s, x - 0.2 * s, y - 11.4 * s, 0.6 * s), B, { tone: 0.6 });
};
const kneel = (p, x, y, s, ink, more = {}) => person(p, x, y, s, ink, { skin: SKIN, hat: L, sit: true, robe: true, ...more });

export const JAGIELLO = {
  // 문턱에서 가지를 던지는 어머니와 아들
  jgStraw() {
    const p = pale(); woods(p, [[70, 42, 1.1], [84, 44, 1.2], [94, 40, 1]], -0.2); sun(p, 52, 12, 4.5); land(p, 46, V, 0.1); p.paint(flat(0, 14, 40, 60), L, { tone: 0.2, detail: (x, y) => (mod(y, 7) === 0 ? -1.4 : 0.1) }).paint(shape([[-4, 18], [20, 2], [46, 18]], { round: 0 }), D, { tone: 0.4 }).paint(flat(14, 34, 17, 40), B, { tone: -0.2 }).paint(flat(12, 72, 24, 4), L, { tone: 1 });
    cloth(p, 26, 88, 1.75, R, W, L, { look: 0.8, reach: [9, -17] }); jogaila(p, 50, 94, 1.35, { young: true, shaved: true, look: 0.8, right: [5, -15], left: [-4, -9] }); for (const [a, b, c, d] of [[60, 70, 64, 66], [68, 62, 73, 60], [78, 58, 82, 61]]) p.paint(limb(a, b, 1.1, c, d, 1), L, { tone: 0.8 }); man(p, 84, 92, 1.55, F, { beard: W, hat: E, look: -0.8, pose: 'fold' }); return p;
  },
  // 상자에서 나온 종이와 삼촌
  jgPaper() {
    const p = room({ night: true, hearth: true }); coffer(p, 50, 92, 1.5, true); man(p, 26, 94, 1.85, I, { beard: W, hat: F, look: 0.8, right: [7, -13], left: [-4, -8] }); folded(p, 41, 68, 1.3, 1.2); jogaila(p, 78, 94, 1.7, { young: true, look: -0.8, pose: 'down' }); twigs(p, 60, 95, 0.7); return p;
  },
  // 약속을 믿고 들어온 탑
  jgKrevo() {
    const p = dusk(); ridge(p, N, 48, 5, 4, -0.5); keep(p, 70, 62, 1.15, -0.2); for (const [x, y] of [[66, 34]]) p.paint(flat(x, y, 4, 6), Q, { tone: 1.4 }); land(p, 58, V, -0.7); troop(p, 72, 0.8, F, 2, 44, { step: 9 }); man(p, 34, 94, 1.65, S, { on: 'sallet', band: K, beard: Y, look: 0.8, right: [6, -13], left: [-4, -9] }); jogaila(p, 60, 95, 1.7, { young: true, look: -0.8, pose: 'down' }); helmet(p, 82, 92, 1); swordOn(p, 76, 86, 0.8, 0.2); return p;
  },
  // 밧줄과 빈 침대
  jgMaid() {
    const p = starry(); p.paint(flat(0, 0, 52, 97), T, { tone: -0.4, detail: (x, y) => (mod(y, 9) === 0 || mod(x + (mod(y, 18) < 9 ? 0 : 6), 13) === 0 ? -1 : 0.1) }).paint(shape([[26, 20], [44, 20], [44, 46], [26, 46]], { round: 0.1 }), B, { tone: 0.2 }).paint(limb(36, 46, 0.7, 56, 74, 0.7), D, { tone: 1 }); land(p, 78, V, -0.9); standing(p, 80, 78, 1.2, H, { saddle: F });
    cloth(p, 57, 93, 1.7, F, C, Y, { look: 0.8, reach: [8, -14] }); bed(p, 4, 74, 36, F); p.paint(ellipse(10, 69, 4, 3.6), SKIN, { tone: 0.6 }).paint(curve([[5, 69], [7, 64], [13, 64], [15, 69], [10, 67]]), C, { tone: 0.8 }); return p;
  },
  // 물을 받는 세례와 어린 여왕
  jgBaptism() {
    const p = hall({ glass: true, rug: K }); for (const x of [10, 86]) candle(p, x, 74); man(p, 30, 90, 1.7, W, { on: 'felt', cap: W, band: Q, beard: E, look: 0.8, right: [8, -15], left: [-4, -10], robe: true }); p.paint(shape([[38, 80], [58, 80], [54, 90], [42, 90]], { round: 0.2 }), T, { tone: 0.8 }).paint(ellipse(48, 80, 10, 2.4), INK.water, { tone: 0.8 }); jogaila(p, 58, 90, 1.6, { young: true, look: -0.8, pose: 'fold' }); cloth(p, 80, 94, 1.55, X, W, Y, { look: -0.8 }); crown(p, 80, 57, 0.6); twigs(p, 14, 95, 0.7); return p;
  },
  // 사냥감 밑에 숨은 사람들
  jgCarts() {
    const p = day(1.2); woods(p, [[8, 42, 1.1], [26, 43, 1]], -0.4); keep(p, 80, 48, 0.75, 0.2); snowland(p, 48); for (const [x, y, s] of [[66, 66, 0.8]]) cart(p, x, y, s, () => p.paint(ellipse(x, y - 9, 10, 5), L, { tone: 0.2 }));
    cart(p, 34, 92, 1.6, () => { p.paint(flat(14, 74, 40, 4), B, { tone: 0 }); for (const x of [20, 30, 40, 49]) p.paint(ellipse(x, 76, 1.2, 0.8), W, { tone: 2, edge: false }).paint(ellipse(x + 3, 76, 1.2, 0.8), W, { tone: 2, edge: false }); p.paint(ellipse(26, 69, 12, 6), L, { tone: 0.4 }).paint(ellipse(44, 69, 11, 5.4), INK.hide, { tone: 0.2 }).paint(ellipse(55, 66, 4, 3), L, { tone: 0.6 }); for (const k of [-1, 1]) p.paint(limb(55 + k, 64, 0.8, 56 + k * 5, 55, 0.6), D, { tone: 0.6 }).paint(limb(55.5 + k * 3, 60, 0.6, 56 + k * 7, 58, 0.5), D, { tone: 0.6 }); });
    man(p, 82, 95, 1.7, V, { hat: L, beard: L, look: -0.8, pose: 'point' }); return p;
  },
  // 탁자를 사이에 둔 두 사촌
  jgBrothers() {
    const p = room({ hearth: true }); table(p, 48, 94, 34, 18); pear(p, 44, 74, 1.1); pear(p, 51, 75, 1.1); jogaila(p, 20, 95, 1.8, { look: 0.8, right: [7, -12], left: [-4, -8] }); man(p, 78, 95, 1.8, F, { hat: L, look: -0.8, pose: 'open' }); swordOn(p, 86, 86, 0.8, 1.4); return p;
  },
  // 빈 침대와 보석 상자
  jgJadwiga() {
    const p = hall({ glass: true, night: true }); bed(p, 6, 80, 40, X); p.paint(shape([[8, 48], [44, 48], [40, 54], [12, 54]], { round: 0.1 }), Q, { tone: 0.2 }); candle(p, 52, 78); coffer(p, 72, 94, 1.3, true); jogaila(p, 56, 94, 1.75, { bareHead: true, look: -0.6, pose: 'down' }); ringOn(p, 72, 80, 1.1); man(p, 88, 94, 1.45, X, { hat: D, look: -0.8, pose: 'fold' }); return p;
  },
  // 배를 이은 다리
  jgBridge() {
    const p = day(1.1); ridge(p, V, 34, 4, 5, 0.3); water(p, 36, 78, 0.4); for (let k = 0; k < 6; k += 1) barge(p, 10 + k * 16, 60 - k * 2.4, 0.42 + (5 - k) * 0.05); p.paint(shape([[-4, 60], [100, 44], [100, 48], [-4, 66]], { round: 0 }), D, { tone: 0.8, detail: (x) => (mod(x, 4) === 0 ? -1.2 : 0.2) }); for (let k = 0; k < 7; k += 1) man(p, 40 + k * 9, 55.6 - k * 1.5, 0.66, k % 2 ? K : X, { on: 'sallet', band: Q, spear: true, stride: 1 }); p.paint(flat(0, 76, 96, 21), V, { tone: 0.2, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.6 });
    cask(p, 12, 94, 1.1); cask(p, 24, 95, 0.95); jogaila(p, 50, 95, 1.6, { look: -0.6, pose: 'open' }); man(p, 74, 95, 1.6, INK.water, { on: 'felt', cap: D, band: X, beard: L, look: -0.8, pose: 'point' }); return p;
  },
  // 땅에 꽂힌 칼 두 자루
  jgSwords() {
    const p = pale(); woods(p, [[6, 40, 1.2], [20, 38, 1.1], [90, 40, 1.2]], -0.4); land(p, 46, V, 0.2); for (let x = 32; x < 84; x += 5) man(p, x, 52 + mod(x, 3) * 0.5, 0.46, W, { on: 'sallet', band: B, spear: true }); kneel(p, 24, 88, 1.75, E, { look: 0.8, pose: 'fold', hat: SKIN }); crown(p, 24, 60, 0.7); for (const x of [46, 54]) p.paint(limb(x, 66, 1, x, 91, 0.6), S, { tone: 1.4 }).paint(limb(x - 4, 70, 0.9, x + 4, 70, 0.9), G, { tone: 1 }).paint(ellipse(x, 64.6, 1.5, 1.5), G, { tone: 1.2 });
    man(p, 72, 95, 1.75, Q, { on: 'felt', cap: B, band: Q, look: -0.8, pose: 'point' }); brother(p, 88, 95, 1.6, { cap: 'sallet', look: -0.8 }); return p;
  },
  // 부서진 술통과 덮어 준 붉은 천
  jgWine() {
    const p = dusk(); land(p, 48, V, -0.4); for (const [x, y] of [[12, 54], [82, 54]]) tent(p, x, y, 0.85, W, B, B); for (const [x, y] of [[20, 74], [34, 71], [74, 72]]) cask(p, x, y, 0.95); p.paint(curve([[14, 76], [40, 73], [78, 74], [70, 84], [88, 97], [30, 97], [42, 84]]), R, { tone: -0.4, detail: (x, y) => (mod(y + Math.sin(x * 0.2) * 2, 5) === 0 ? 0.9 : 0) }); p.paint(curve([[56, 95], [60, 89], [76, 88], [92, 90], [95, 96]]), K, { tone: 0.6, detail: (x) => (mod(x, 8) === 0 ? -0.8 : 0.1) }); swordOn(p, 66, 87, 0.8, 0.1);
    jogaila(p, 48, 90, 1.75, { look: 0.8, pose: 'down' }); man(p, 16, 95, 1.7, R, { on: 'sallet', band: Q, beard: L, look: 0.8, pose: 'open' }); return p;
  },
  // 산 위의 불에 붓는 물
  jgFire() {
    const p = dusk(); ridge(p, N, 44, 6, 7, -0.4); woods(p, [[8, 56, 1.3], [90, 56, 1.3], [78, 52, 1.1]], -0.5); hill(p, [[-6, 74], [22, 56], [50, 51], [76, 56], [102, 74], [102, 100], [-6, 100]], V, -0.3); p.paint(shape([[36, 62], [60, 62], [56, 50], [40, 50]], { round: 0.05 }), T, { tone: 0.6, detail: (x, y) => (mod(y, 5) === 0 ? -1 : 0.1) }); flame(p, 48, 50, 0.6); smoke(p, 50, 36, 0.9, -0.2); jogaila(p, 26, 93, 1.75, { look: 0.8, right: [8, -16], left: [-4, -9] }); p.paint(curve([[42, 63], [46, 61], [50, 66], [47, 68]]), INK.water, { tone: 1.2 });
    man(p, 74, 95, 1.75, C, { on: 'felt', cap: L, band: H, beard: W, look: -0.8, pose: 'fold' }); boy(p, 90, 95, 1.2, V, { look: -0.8 }); twigs(p, 46, 95, 0.8); return p;
  },
  // 갈라지는 하늘
  jgBolt() {
    const p = gloom(); for (const [x, y, w] of [[20, 12, 26], [58, 8, 30], [86, 16, 22]]) p.paint(ellipse(x, y, w, 9), N, { tone: 0.4, edge: false }); p.paint(shape([[60, 14], [54, 36], [60, 35], [52, 62], [68, 30], [61, 31], [67, 14]], { round: 0 }), Q, { tone: 1.8 }); woods(p, [[10, 50, 1.2], [88, 50, 1.2]], -0.7); land(p, 52, V, -0.6); bare(p, 54, 74, 26, -0.6); flame(p, 54, 52, 0.5); standing(p, 82, 78, 1.15, W, { saddle: K }); jogaila(p, 30, 90, 1.75, { sit: true, bareHead: true, look: 0.8, pose: 'open' }); crown(p, 48, 94, 0.7); man(p, 66, 95, 1.6, L, { hat: D, look: -0.8, pose: 'point', robe: true }); return p;
  },
  // 눈 내린 날의 늙은 신랑과 젊은 신부
  jgZofia() {
    const p = hall({ glass: true, rug: V }); p.paint(limb(6, 26, 1.2, 90, 26, 1.2), V, { tone: 0.6 }); for (let x = 10; x < 92; x += 10) p.paint(ellipse(x, 28 + mod(x, 3), 3, 2.4), x % 20 ? K : Q, { tone: 0.8 }); jogaila(p, 34, 94, 1.8, { look: 0.8, pose: 'open' }); cloth(p, 58, 94, 1.75, V, C, B, { look: -0.8 }); crown(p, 58, 52, 0.6); man(p, 82, 94, 1.65, F, { hat: E, look: -0.8, pose: 'fold' }); crown(p, 82, 56.6, 0.7, V); for (const x of [8, 18]) candle(p, x, 88); return p;
  },
  // 호숫가의 천막과 도장
  jgMelno() {
    const p = day(1.2); ridge(p, V, 36, 4, 8, 0.2); water(p, 38, 56, 0.6); glitter(p, 48, 40); land(p, 54, V, 0.2); tent(p, 48, 72, 1.7, K, W); table(p, 48, 94, 30, 14); folded(p, 48, 79, 1.5, 1.2); p.paint(ellipse(52, 83, 1.8, 1.4), R, { tone: 1.2 }); jogaila(p, 18, 95, 1.75, { look: 0.8, right: [7, -12], left: [-4, -8] }); brother(p, 78, 95, 1.75, { beard: E, look: -0.8 }); return p;
  },
  // 소매 속의 배
  jgPears() {
    const p = day(); keep(p, 80, 46, 0.6, 0.4); land(p, 48, V, 0.4); for (const [x, y, h] of [[14, 80, 44], [62, 66, 30]]) { p.paint(limb(x, y, 2.4, x + 1, y - h, 1.6), L, { tone: 0.2 }); for (const [a, b, r] of [[-9, -h, 10], [8, -h - 2, 11], [0, -h - 10, 10]]) p.paint(ellipse(x + a, y + b, r, r * 0.8), V, { tone: 0.7, detail: (u, v) => (cloud(u, v, 5, 3) - 0.5) * 2 }); for (const [a, b] of [[-12, -h + 4], [-2, -h - 6], [8, -h + 5], [12, -h - 6]]) pear(p, x + a, y + b, 0.8); }
    jogaila(p, 44, 94, 1.8, { look: 0.8, right: [6, -13], left: [-4, -9] }); pear(p, 57, 73, 1); man(p, 74, 95, 1.7, V, { on: 'felt', cap: D, band: L, beard: E, look: -0.8, pose: 'open' }); p.paint(curve([[84, 95], [82, 86], [96, 86], [94, 95]]), L, { tone: 0.8, detail: (x, y) => (mod(x + y, 4) === 0 ? -0.9 : 0.1) }); for (const x of [85, 89, 93]) pear(p, x, 86, 0.8); return p;
  },
  // 병상과 오지 않은 왕관
  jgCrown() {
    const p = room({ night: true, hearth: true }); bed(p, 34, 80, 56, F); p.paint(ellipse(80, 70, 4.6, 4.2), SKIN, { tone: 0.6 }).paint(curve([[75.6, 69], [77, 65], [83, 65], [85, 70], [80, 67]]), E, { tone: 0.8 }).paint(curve([[36, 80], [40, 73], [72, 72], [76, 80]]), F, { tone: 0.8 }); jogaila(p, 58, 95, 1.7, { bareHead: true, look: 0.8, right: [7, -11], left: [-4, -8] }); p.paint(limb(69, 77, 1.4, 74, 75, 1.4), SKIN, { tone: 0.8 }); candle(p, 28, 80); p.paint(ellipse(16, 40, 12, 9), N, { tone: 0.6, edge: false }); crown(p, 16, 46, 0.9, V); cloth(p, 14, 95, 1.5, B, W, E, { look: 0.8 }); return p;
  },
  // 뜯어진 편지와 갇힌 형
  jgCage() {
    const p = hall({ night: true }); table(p, 66, 92, 40, 16); for (const [x, y] of [[56, 75], [66, 74], [76, 76]]) folded(p, x, y, 1, 1); p.paint(shape([[78, 74], [84, 74], [83, 66], [79, 66]], { round: 0.1 }), G, { tone: 1 }); jogaila(p, 22, 95, 1.75, { sit: true, look: 0.8, pose: 'fold' }); man(p, 64, 82, 1.7, U, { hat: Y, beard: Y, look: -0.8, right: [5, -9], left: [-8, -19] }); for (const x of [84, 92]) man(p, x, 96, 1.3, U, { on: 'sallet', band: U, spear: true, look: -0.8 }); man(p, 42, 96, 1.1, Q, { hat: K, look: -0.6, pose: 'open' }); return p;
  },
  // 언 꽃과 두 마디 노래
  jgBird() {
    const p = starry(); woods(p, [[6, 52, 1.2], [92, 52, 1.2]], -0.6); land(p, 56, V, -0.8); for (const [x, y, h] of [[16, 72, 54], [72, 68, 50], [88, 78, 58]]) birch(p, x, y, h); for (let k = 0; k < 14; k += 1) p.paint(ellipse(8 + mod(k * 37, 84), 62 + mod(k * 13, 30), 1.2, 0.8), W, { tone: 0.8 }); p.paint(limb(72, 40, 1, 54, 33, 0.7), W, { tone: 0.2 }); bird(p, 58, 31, 1.2); for (const [x, y] of [[50, 24], [44, 19]]) p.paint(ellipse(x, y, 1.4, 1.1), Q, { tone: 1.4 }).paint(limb(x + 1.2, y, 0.4, x + 1.2, y - 5, 0.4), Q, { tone: 1.2 });
    p.paint(limb(28, 90, 3, 56, 90, 3), L, { tone: 0.4 }); jogaila(p, 42, 88, 1.75, { sit: true, look: 0.6, pose: 'fold' }); man(p, 72, 96, 1.4, V, { on: 'felt', cap: D, band: L, beard: E, look: -0.8, pose: 'fold' }); return p;
  },
  // 반지를 건네는 손
  jgRing() {
    const p = room({ night: true }); bed(p, 8, 78, 62, K); p.paint(ellipse(18, 67, 5, 4.6), SKIN, { tone: 0.6 }).paint(curve([[14, 71], [22, 71], [20, 75], [16, 75]]), W, { tone: 0.7 }).paint(curve([[24, 78], [28, 70], [58, 70], [66, 78]]), C, { tone: 0.6, detail: (x, y) => (cloud(x, y, 4, 2) - 0.5) * 2 }); p.paint(limb(34, 72, 1.7, 52, 62, 1.5), C, { tone: 0.6 }).paint(ellipse(54, 60.6, 2, 1.9), SKIN, { tone: 0.8 }); ringOn(p, 59, 56, 1.3); kneel(p, 76, 92, 1.65, B, { look: -0.8, left: [-6, -15], right: [3, -9] }); candle(p, 6, 60); candle(p, 90, 62); boy(p, 42, 97, 1.2, K, { back: true }); crown(p, 58, 95, 0.7); return p;
  },
  // 오늘의 대리석 무덤
  jgToday() {
    const p = hall({ glass: true }); p.paint(flat(14, 62, 68, 20), R, { tone: -0.2, detail: (x, y) => (mod(x, 14) === 0 ? -1 : (cloud(x, y, 6, 3) - 0.5) * 1.6) }).paint(flat(11, 58, 74, 5), R, { tone: 0.6 }); p.paint(curve([[22, 58], [28, 50], [66, 51], [76, 58]]), R, { tone: 0.3 }).paint(ellipse(24, 53, 5, 4.4), R, { tone: 0.8 }).paint(ellipse(24.6, 57, 1.2, 2), R, { tone: -0.4 }); crown(p, 17, 54, 0.6); p.paint(limb(32, 55, 1.2, 60, 54, 1.2), R, { tone: 1 }); for (const x of [30, 66]) p.paint(ellipse(x, 73, 4, 3), R, { tone: 0.9 }).paint(ellipse(x + 3.6, 70.6, 2, 1.8), R, { tone: 1 }); boy(p, 34, 96, 1.4, INK.water, { back: true }); cloth(p, 58, 97, 1.65, N, L, L, { look: -0.8, reach: [-8, -15] }); twigs(p, 76, 94, 0.9); return p;
  },
};
