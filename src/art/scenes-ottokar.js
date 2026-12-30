import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { banner, flakes, ridge } from './scene-parts.js';
import { loaf, reeds } from './scenes-belisarius.js';
import { bare, boy, cask, cloth, coffer, crown, day, folded, helmet, hill, land, man, pale, snowland, tent, water } from './scenes-charlesbold.js';
import { sun, woods } from './scenes-hellas.js';
import { candle, chapel, crowd, hall, keep, room, street, table } from './scenes-jeanne.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { basket, moon } from './scenes-sundiata.js';
import { hearth } from './scenes-theodoric.js';

// 오타카르 2세 편의 배경. 도장 찍힌 추, 늑대 함정의 거위, 배를 이은 다리, 내놓은 깃발 다섯, 자줏빛 옷, 백 개의 종은 연대기에 나온다.
// 빵장수와 구두장이, 나무 말, 문 앞의 시종, 순무는 게임용 각색이다. 왕의 죽음은 빈 투구와 혼자 온 말로만 그린다.

const Z = INK.premysl, K = INK.vaclav, U = INK.wittel, J = INK.samb, F = INK.rudolf, O = INK.arpad;
const W = INK.snow, C = INK.cream, D = INK.sand, G = INK.bronze, S = INK.steel, I = INK.iron, R = INK.rome, B = INK.black, L = INK.leather, V = INK.leaf, A = INK.water, Q = INK.yellow, E = INK.silver, N = INK.night, T = INK.stone, Y = INK.ginger;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 사람

// 금빛 겉옷에 흰 허리띠를 두른 왕. young이면 관도 수염도 없다
const king = (p, x, y, s, { age = 'adult', crowned = age !== 'young', ...more } = {}) => {
  man(p, x, y, s, Z, { robe: true, hat: L, beard: age === 'young' ? null : L, long: 1, ...more });
  const v = y + (more.sit ? 6.4 : 0) * s;
  p.paint(limb(x - 3.6 * s, v - 11 * s, 0.6 * s, x + 3.6 * s, v - 11 * s, 0.6 * s), W, { tone: 0.9 });
  if (crowned) crown(p, x, v - 23 * s, 0.5 * s, R);
};
const kid = (p, x, y, s, ink = Z, more = {}) => { boy(p, x, y, s, ink, more); };
const clerk = (p, x, y, s, more = {}) => man(p, x, y, s, N, { robe: true, hat: D, ...more });
const lord = (p, x, y, s, ink, more = {}) => man(p, x, y, s, ink, { robe: true, hat: L, beard: L, ...more });
const nunOf = (p, x, y, s, more = {}) => cloth(p, x, y, s, L, B, B, more);
const queen = (p, x, y, s, ink, more = {}) => { cloth(p, x, y, s, ink, W, L, more); crown(p, x, y - 25 * s, 0.4 * s, V); };
const baker = (p, x, y, s, more = {}) => cloth(p, x, y, s, R, W, E, more);

// ---- 물건과 집

const wall = (p, y, h, { from = -2, to = 98, tone = 0, towers = [], gate = null, ink = T } = {}) => {
  p.paint(flat(from, y - h, to - from, h), ink, { tone: tone + 0.3, detail: (u, v) => (mod(v - y, 4) === 0 || mod(u + mod((v - y) / 4, 2) * 4, 8) === 0 ? -0.8 : 0.15) }); for (let x = from; x < to; x += 5) p.paint(flat(x, y - h - 2.4, 3, 2.8), ink, { tone: tone + 0.5 });
  for (const [x, w, k] of towers) { p.paint(flat(x - w / 2, y - k, w, k), ink, { tone: tone + 0.6, detail: (u, v) => (mod(v - y, 4) === 0 ? -0.8 : 0.15) }); for (let q = x - w / 2; q < x + w / 2 - 1; q += 4) p.paint(flat(q, y - k - 2.4, 2.4, 2.8), ink, { tone: tone + 0.8 }); p.paint(flat(x - 1, y - k + 5, 2, 4), B, { tone }); }
  if (gate !== null) p.paint(curve([[gate - 6, y], [gate - 6, y - h * 0.5], [gate, y - h * 0.82], [gate + 6, y - h * 0.5], [gate + 6, y]]), B, { tone: tone - 0.1 });
};
// 접시 두 개가 달린 저울. tilt는 기운 정도
const balance = (p, x, y, s, tilt = 0) => {
  p.paint(limb(x, y, 0.9 * s, x, y - 24 * s, 0.8 * s), G, { tone: 0.7 }).paint(shape([[x - 6 * s, y], [x - 3 * s, y - 3 * s], [x + 3 * s, y - 3 * s], [x + 6 * s, y]], { round: 0.1 }), G, { tone: 0.6 }).paint(limb(x - 13 * s, y - (22 - tilt) * s, 0.7 * s, x + 13 * s, y - (22 + tilt) * s, 0.7 * s), G, { tone: 1 }).paint(ellipse(x, y - 24 * s, 1.5 * s, 1.5 * s), Q, { tone: 1 });
  for (const d of [-1, 1]) { const u = x + 13 * d * s, v = y - (22 + d * tilt) * s; for (const e of [-4, 4]) p.paint(limb(u, v, 0.3 * s, u + e * s, v + 11 * s, 0.3 * s), L, { tone: 0.6 }); p.paint(ellipse(u, v + 11.6 * s, 5.4 * s, 1.6 * s), G, { tone: 1 }); }
};
const weight = (p, x, y, s, stamped = true) => { p.paint(curve([[x - 2 * s, y - 6 * s], [x - 2 * s, y - 9 * s], [x, y - 10 * s], [x + 2 * s, y - 9 * s], [x + 2 * s, y - 6 * s]]), I, { tone: 0.6 }).paint(shape([[x - 3 * s, y - 7 * s], [x + 3 * s, y - 7 * s], [x + 4.4 * s, y], [x - 4.4 * s, y]], { round: 0.1 }), G, { tone: 0.8 }); if (stamped) p.paint(ellipse(x, y - 3.4 * s, 1.7 * s, 1.7 * s), Q, { tone: 1.3 }); };
const cat = (p, x, y, s, ink = Y) => p.paint(ellipse(x, y - 3 * s, 3.4 * s, 3.4 * s), ink, { tone: 0.6 }).paint(shape([[x - 3 * s, y - 6 * s], [x - 2.8 * s, y - 11 * s], [x - 1 * s, y - 9 * s], [x + 1 * s, y - 9 * s], [x + 2.8 * s, y - 11 * s], [x + 3 * s, y - 6 * s]], { round: 0.15 }), ink, { tone: 0.8 }).paint(limb(x + 3 * s, y - 1 * s, 0.7 * s, x + 7 * s, y - 5 * s, 0.6 * s), ink, { tone: 0.5 }).paint(ellipse(x - 1.2 * s, y - 7.4 * s, 0.4 * s, 0.5 * s), B, { tone: 0, edge: false }).paint(ellipse(x + 1.2 * s, y - 7.4 * s, 0.4 * s, 0.5 * s), B, { tone: 0, edge: false });
const goose = (p, x, y, s) => p.paint(ellipse(x, y - 4 * s, 5 * s, 3.2 * s), W, { tone: 0.7 }).paint(limb(x - 4 * s, y - 5 * s, 1.1 * s, x - 5.4 * s, y - 12 * s, 0.9 * s), W, { tone: 0.8 }).paint(ellipse(x - 5.8 * s, y - 12.6 * s, 1.7 * s, 1.3 * s), W, { tone: 1 }).paint(limb(x - 7.2 * s, y - 12.4 * s, 0.6 * s, x - 9.2 * s, y - 12 * s, 0.4 * s), Y, { tone: 1 });
const toy = (p, x, y, s, ink = D) => { p.paint(curve([[x - 7 * s, y - 4 * s], [x - 6 * s, y - 8 * s], [x + 2 * s, y - 8 * s], [x + 4 * s, y - 14 * s], [x + 8 * s, y - 13 * s], [x + 6 * s, y - 10 * s], [x + 6 * s, y - 4 * s]]), ink, { tone: 0.8 }); for (const d of [-5, 5]) p.paint(ellipse(x + d * s, y - 2 * s, 2 * s, 2 * s), R, { tone: 0.8 }); };
const goblet = (p, x, y, s) => p.paint(curve([[x - 2.4 * s, y - 7 * s], [x + 2.4 * s, y - 7 * s], [x + 1.6 * s, y - 3.4 * s], [x + 0.6 * s, y - 2 * s], [x + 2 * s, y], [x - 2 * s, y], [x - 0.6 * s, y - 2 * s], [x - 1.6 * s, y - 3.4 * s]]), E, { tone: 1 }).paint(ellipse(x, y - 7 * s, 2.4 * s, 0.7 * s), A, { tone: 1.2 });
const bell = (p, x, y, s, turn = 0) => { p.paint(shape([[x - 2.6 * s + turn, y - 9 * s], [x + 2.6 * s + turn, y - 9 * s], [x + 3.6 * s, y - 3 * s], [x + 5.4 * s - turn, y], [x - 5.4 * s - turn, y], [x - 3.6 * s, y - 3 * s]], { round: 0.15 }), G, { tone: 0.9 }).paint(ellipse(x - turn * 1.4, y + 0.8 * s, 1.3 * s, 1.3 * s), I, { tone: 0.6 }); };
const hanging = (p, x, y, s, ink, sign = W) => { p.paint(limb(x - 7 * s, y - 26 * s, 0.7 * s, x + 7 * s, y - 26 * s, 0.7 * s), L, { tone: 0.8 }).paint(shape([[x - 6 * s, y - 25 * s], [x + 6 * s, y - 25 * s], [x + 6 * s, y - 8 * s], [x, y - 3 * s], [x - 6 * s, y - 8 * s]], { round: 0.02 }), ink, { tone: 0.6, detail: (u) => (mod(u - x, 5) === 0 ? -0.6 : 0.2) }); if (sign) p.paint(limb(x - 4 * s, y - 16 * s, 1.1 * s, x + 4 * s, y - 16 * s, 1.1 * s), sign, { tone: 0.9 }); };
const stool = (p, x, y, s) => { p.paint(flat(x - 6 * s, y - 9 * s, 12 * s, 2.6 * s), L, { tone: 0.9 }); for (const d of [-4.6, 4.6]) p.paint(limb(x + d * s, y - 7 * s, 0.8 * s, x + d * 1.15 * s, y, 0.7 * s), L, { tone: 0.6 }); };
const throne = (p, x, y, s, ink = R, dusty = false) => { p.paint(flat(x - 6 * s, y - 24 * s, 12 * s, 15 * s), G, { tone: dusty ? 0 : 0.6 }).paint(flat(x - 4.4 * s, y - 22 * s, 8.8 * s, 11 * s), ink, { tone: dusty ? -0.2 : 0.5 }).paint(flat(x - 7 * s, y - 10 * s, 14 * s, 3 * s), G, { tone: dusty ? 0.3 : 0.9 }); for (const d of [-6, 6]) p.paint(limb(x + d * s, y - 8 * s, 0.9 * s, x + d * s, y, 0.9 * s), G, { tone: 0.5 }).paint(ellipse(x + d * s, y - 25 * s, 1.4 * s, 1.4 * s), Q, { tone: 0.9 }); };
const boats = (p, y, from, to, s) => { for (let x = from; x <= to; x += 11 * s) p.paint(curve([[x - 5 * s, y], [x + 5 * s, y], [x + 3.4 * s, y + 4.6 * s], [x - 3.4 * s, y + 4.6 * s]]), L, { tone: 0.4 }); p.paint(flat(from - 6 * s, y - 2.4 * s, to - from + 12 * s, 3 * s), D, { tone: 0.8, detail: (u) => (mod(u, 4) === 0 ? -0.9 : 0.1) }); };
const boot = (p, x, y, s) => p.paint(curve([[x - 2 * s, y - 8 * s], [x + 2 * s, y - 8 * s], [x + 2 * s, y - 3 * s], [x + 5.4 * s, y - 1.6 * s], [x + 5.4 * s, y], [x - 2 * s, y]]), L, { tone: 0.9 });
const homes = (p, list, y) => { for (const [x, w, k, tone] of list) p.paint(flat(x - w / 2, y - k, w, k), C, { tone }).paint(shape([[x - w / 2 - 1.6, y - k + 1], [x, y - k - w * 0.62], [x + w / 2 + 1.6, y - k + 1]], { round: 0 }), R, { tone: tone - 0.3 }).paint(flat(x - 1.6, y - k + 4, 3.2, 3.6), B, { tone: 0 }); };
const flags = (p, list, y, s) => { for (const [x, ink] of list) banner(p, ink, x, y, 26 * s); };
const turnip = (p, x, y, s) => p.paint(ellipse(x, y - 3 * s, 3.4 * s, 3 * s), W, { tone: 0.7 }).paint(ellipse(x, y - 4.6 * s, 2.8 * s, 1.5 * s), INK.vaclav, { tone: 0.6, edge: false }).paint(limb(x, y - 6 * s, 0.5 * s, x - 2 * s, y - 10 * s, 0.6 * s), V, { tone: 0.8 }).paint(limb(x, y - 6 * s, 0.5 * s, x + 2 * s, y - 10 * s, 0.6 * s), V, { tone: 1 });

export const OTTOKAR = {
  // 시장의 저울과 빵장수 할머니
  otBread() {
    const p = day(); street(p, 52, 0.1, 1); land(p, 51, D, 0.1); table(p, 48, 80, 26); balance(p, 50, 77, 1.15, 2); loaf(p, 34, 76, 4); loaf(p, 27, 76, 3.4); weight(p, 69, 77, 0.8, false); baker(p, 20, 95, 1.75, { look: 0.8, right: [8, -14] }); kid(p, 78, 95, 1.75, Z, { look: -0.8 }); basket(p, 94, 95, 1, L); return p;
  },
  // 귀족들에게 둘러싸인 젊은 왕
  otYoung() {
    const p = hall({ rug: Z }); throne(p, 50, 80, 1.3, Z); king(p, 50, 88, 1.6, { age: 'young', sit: true, pose: 'fold' }); crown(p, 50, 40, 0.55, A); lord(p, 18, 95, 1.85, V, { hat: Y, beard: Y, look: 0.8, right: [9, -20] }); man(p, 82, 95, 1.75, A, { hat: L, look: -0.8, pose: 'fold' }); lord(p, 34, 78, 1.2, R, { look: 0.8 }); lord(p, 68, 78, 1.2, N, { beard: E, look: -0.8 }); return p;
  },
  // 관을 쓴 잔칫상과 물 한 잔
  otFeast() {
    const p = hall({ night: true, rug: K }); table(p, 50, 74, 30); goblet(p, 50, 73, 1.4); loaf(p, 34, 72, 3.4); loaf(p, 68, 72, 3.4); candle(p, 25, 74); man(p, 24, 95, 1.9, K, { robe: true, hat: I, beard: I, long: 2.2, look: 0.8, right: [9, -15] }); crown(p, 24, 51, 0.95, A); p.paint(limb(18, 52, 0.7, 30, 57, 0.7), B, { tone: 0.3 }); king(p, 72, 95, 1.75, { age: 'young', look: -0.8, pose: 'down' }); return p;
  },
  // 바위 위 높은 탑의 문 앞에 앉은 시종
  otTower() {
    const p = gloom(); moon(p, 16, 14, 5); hill(p, [[22, 66], [36, 40], [52, 30], [76, 32], [94, 50], [102, 68]], T, -0.4); wall(p, 34, 6, { from: 48, to: 80, towers: [[64, 15, 24]], tone: -0.1 }); p.paint(flat(62.6, 15, 3, 5), Q, { tone: 1.2 }); woods(p, [[8, 66, 1.2], [90, 66, 1.1]], 0.4); land(p, 65, V, -0.5); p.paint(flat(58, 46, 38, 52), T, { tone: 0, detail: (x, y) => (mod(y, 7) === 0 || mod(x + mod(y / 7, 2) * 6, 12) === 0 ? -0.8 : 0.1) }).paint(curve([[66, 98], [66, 66], [77, 54], [88, 66], [88, 98]]), L, { tone: 0.3, detail: (x) => (mod(x, 5) === 0 ? -0.9 : 0.1) }).paint(ellipse(84, 80, 1.4, 1.4), I, { tone: 0.8 }); man(p, 42, 91, 1.75, A, { sit: true, hat: L, beard: L, look: 0.8, pose: 'fold' }); stool(p, 42, 95, 1.1); candle(p, 24, 94); return p;
  },
  // 열린 성문과 꽃을 든 사람들
  otVienna() {
    const p = pale(); wall(p, 58, 24, { towers: [[14, 15, 38], [84, 15, 38]], gate: 50, tone: 0.1 }); hanging(p, 32, 62, 0.9, Z); hanging(p, 68, 62, 0.9, Z); land(p, 57, D, 0.2); snowland(p, 92); crowd(p, 66, 12, [R, V, C, A]); standing(p, 50, 94, 1.55, B, { saddle: Z }); king(p, 50, 78, 1.4, { age: 'young', look: 0.8, right: [7, -16] }); lord(p, 16, 95, 1.8, W, { look: 0.8, pose: 'fold' }); cloth(p, 86, 95, 1.7, A, W, Y, { look: -0.8, reach: [-7, -18] }); return p;
  },
  // 문서를 내미는 신부
  otMarg() {
    const p = hall({ glass: true, rug: R }); candle(p, 12, 60); candle(p, 86, 60); p.paint(flat(36, 52, 26, 14), W, { tone: 0.8 }).paint(flat(34, 50, 30, 3), Q, { tone: 0.7 }); p.paint(limb(49, 36, 0.9, 49, 49, 0.9), Q, { tone: 1 }).paint(limb(45, 40, 0.9, 53, 40, 0.9), Q, { tone: 1 }); cloth(p, 32, 95, 1.9, R, C, I, { look: 0.8, reach: [8, -14] }); crown(p, 32, 47, 0.7, R); folded(p, 50, 68, 1.7); king(p, 72, 95, 1.85, { age: 'young', look: -0.8, pose: 'fold' }); return p;
  },
  // 수레에 실린 궤와 비둘기
  otArk() {
    const p = day(); keep(p, 76, 47, 0.62, 0.1); homes(p, [[12, 14, 11, 0.4], [30, 13, 9, 0.2]], 48); land(p, 47, V, 0.1); ox(p, 18, 78, 1.1, W); p.paint(flat(34, 66, 40, 5), L, { tone: 0.7 }).paint(limb(26, 70, 0.8, 36, 69, 0.8), L, { tone: 0.6 }); for (const x of [42, 66]) p.paint(ellipse(x, 76, 6, 6), L, { tone: 0.5 }).paint(ellipse(x, 76, 3.8, 3.8), D, { tone: 0.6 }).paint(ellipse(x, 76, 1.2, 1.2), I, { tone: 0.6 }); coffer(p, 54, 66, 1.5); p.paint(ellipse(54, 45, 3.2, 2), W, { tone: 1 }).paint(ellipse(50.8, 43.6, 1.4, 1.2), W, { tone: 1 }).paint(limb(55, 45, 0.8, 59, 42, 0.5), W, { tone: 1 }); king(p, 82, 95, 1.75, { age: 'young', crowned: true, look: -0.8 }); clerk(p, 48, 97, 1.35, { look: 0.8, pose: 'raise' }); return p;
  },
  // 눈밭에서 새 옷을 받은 우두머리
  otNames() {
    const p = pale(); woods(p, [[8, 48, 1.1], [24, 46, 1], [76, 46, 1], [92, 48, 1.1]], 0.2); land(p, 48, W, 0.2); snowland(p, 50); water(p, 60, 68, 0.6); man(p, 48, 92, 1.8, R, { robe: true, hat: D, beard: D, long: 2.4, look: 0.8, right: [5, -9], left: [-5, -9] }); king(p, 76, 95, 1.8, { age: 'young', crowned: true, look: -0.8, left: [-9, -16] }); man(p, 20, 95, 1.8, W, { robe: true, hat: I, beard: I, look: 0.8, right: [8, -19] }); p.paint(curve([[13, 55], [15, 44], [20, 36], [25, 44], [27, 55]]), W, { tone: 1 }).paint(limb(20, 40, 0.9, 20, 54, 0.9), Q, { tone: 1 }); flakes(p); return p;
  },
  // 먼지 쌓인 의자를 권하는 대주교
  otCologne() {
    const p = hall({ rug: Z }); throne(p, 50, 78, 1.5, R, true); for (const [x, y] of [[43, 50], [47, 55], [55, 52], [57, 58]]) p.paint(ellipse(x, y, 1, 0.8), T, { tone: 1.2, edge: false }); p.paint(limb(40, 40, 0.3, 46, 46, 0.3), W, { tone: 1, edge: false }).paint(limb(60, 40, 0.3, 54, 46, 0.3), W, { tone: 1, edge: false }).paint(limb(40, 46, 0.3, 46, 40, 0.3), W, { tone: 1, edge: false }); lord(p, 20, 95, 1.9, W, { hat: E, beard: E, look: 0.8, right: [9, -16] }); p.paint(curve([[13, 53], [15, 43], [20, 35], [25, 43], [27, 53]]), W, { tone: 1 }).paint(limb(20, 39, 0.9, 20, 52, 0.9), R, { tone: 1 }); king(p, 80, 95, 1.8, { look: -0.8, left: [-6, -20] }); coffer(p, 50, 95, 1); return p;
  },
  // 짐을 진 구두장이와 새로 쌓는 성벽
  otSuburb() {
    const p = day(); keep(p, 26, 37, 0.5, 0.1); hill(p, [[-4, 50], [10, 36], [26, 32], [42, 38], [56, 50]], V, 0); homes(p, [[62, 13, 10, 0.4], [80, 14, 12, 0.2]], 52); land(p, 50, D, 0.1); wall(p, 66, 11, { from: 54, to: 98, tone: 0.3 }); for (const [x, y] of [[46, 66], [51, 63], [41, 67]]) p.paint(flat(x - 4, y - 4, 7, 4.4), T, { tone: 0.6 }); man(p, 32, 95, 1.85, D, { hat: L, beard: Y, look: 0.8, right: [6, -11] }); boot(p, 46, 78, 1.2); p.paint(ellipse(18, 76, 8, 7.4), INK.hide, { tone: 0.4 }).paint(limb(20, 68, 0.8, 29, 70, 0.8), L, { tone: 0.8 }); king(p, 76, 95, 1.8, { look: -0.8, pose: 'down' }); clerk(p, 58, 92, 1.3, { look: 0.8, right: [6, -13] }); return p;
  },
  // 여물통에 먼저 온 말
  otWalk() {
    const p = dusk(); homes(p, [[14, 18, 14, 0]], 54); land(p, 53, D, -0.3); for (const x of [58, 68, 78, 88]) man(p, x, 62, 0.72, [Z, V, A, L][mod(x / 10, 4)], { hat: L, look: -0.8, pose: 'down' }); standing(p, 28, 92, 1.7, L, { mane: B, saddle: Z }); p.paint(flat(2, 82, 18, 8), L, { tone: 0.5 }).paint(flat(3, 80, 16, 3), D, { tone: 0.9 }); man(p, 62, 95, 1.8, V, { hat: Y, look: -0.8, pose: 'fold' }); helmet(p, 48, 95, 0.9); king(p, 86, 95, 1.75, { look: -0.8, pose: 'down' }); return p;
  },
  // 등불 아래의 편지와 창밖의 강
  otNeighbor() {
    const p = room({ hearth: true, night: true }); p.paint(flat(36, 9, 26, 25), N, { tone: 0.3 }).paint(flat(36, 24, 26, 10), A, { tone: 0.2 }).paint(limb(49, 9, 0.7, 49, 34, 0.7), L, { tone: 0.8 }).paint(limb(36, 22, 0.6, 62, 22, 0.6), L, { tone: 0.8 }); moon(p, 56, 15, 2.4); table(p, 46, 78, 24); folded(p, 50, 76, 1.9); candle(p, 34, 78); clerk(p, 20, 95, 1.75, { look: 0.8, right: [9, -16] }); king(p, 76, 95, 1.85, { look: -0.8, pose: 'fold' }); return p;
  },
  // 고양이와 작은 궤를 들고 떠나는 왕비
  otLeave() {
    const p = pale(); keep(p, 80, 46, 0.85, 0); land(p, 46, D, 0); bare(p, 8, 72, 32); bare(p, 92, 66, 24); standing(p, 24, 84, 1.3, W, { mane: E, saddle: R }); cloth(p, 48, 95, 1.85, R, C, I, { look: 0.8, reach: [7, -9] }); cat(p, 62, 95, 1.1); coffer(p, 32, 95, 0.85); king(p, 80, 95, 1.75, { look: -0.8, pose: 'down' }); folded(p, 70, 77, 1.2); return p;
  },
  // 레트나 들판의 긴 식탁
  otCrown() {
    const p = pale(); keep(p, 18, 40, 0.8, 0.1); chapel(p, 40, 40, 0.9, 0.1); land(p, 40, W, 0.2); snowland(p, 48); for (const x of [58, 90]) p.paint(limb(x, 24, 1.1, x, 62, 1.1), L, { tone: 0.8 }); p.paint(shape([[52, 27], [74, 14], [97, 27]], { round: 0 }), L, { tone: 0.6 }); crowd(p, 58, 12, [R, V, C, A]); table(p, 50, 72, 40); for (const x of [18, 32, 64, 78]) loaf(p, x, 70, 3.2); goblet(p, 42, 71, 1); goblet(p, 56, 71, 1); king(p, 40, 95, 1.75, { look: 0.8, right: [6, -13] }); queen(p, 60, 95, 1.7, O, { look: -0.8 }); baker(p, 16, 95, 1.6, { look: 0.8, reach: [7, -15] }); loaf(p, 28, 74, 3); return p;
  },
  // 강가의 큰 천막과 배다리
  otFischa() {
    const p = day(); water(p, 42, 58); boats(p, 49, 8, 92, 1); land(p, 57, V, 0.2); tent(p, 76, 50, 1, Z, W); tent(p, 28, 84, 1.7, W, Z); p.paint(limb(28, 38, 0.8, 28, 48, 0.8), Q, { tone: 1 }).paint(limb(24, 42, 0.8, 32, 42, 0.8), Q, { tone: 1 }); king(p, 54, 95, 1.75, { look: 0.8, right: [7, -17] }); goblet(p, 65, 66, 1.1); lord(p, 80, 95, 1.8, O, { hat: B, beard: B, look: -0.8, left: [-6, -17] }); goblet(p, 69, 66, 1.4); cask(p, 40, 95, 1); return p;
  },
  // 도장을 찍는 대장장이와 구덩이의 거위
  otWeights() {
    const p = day(); homes(p, [[84, 18, 13, 0.3]], 46); land(p, 45, V, 0.1); p.paint(ellipse(56, 60, 13, 4.6), B, { tone: 0 }).paint(limb(56, 62, 1.2, 56, 50, 1.2), L, { tone: 0.8 }); goose(p, 57, 50, 0.95); table(p, 40, 82, 26); for (const x of [22, 34, 46, 58]) weight(p, x, 80, 0.95); cloth(p, 18, 97, 1.7, N, R, Y, { look: 0.8, reach: [7, -18] }); p.paint(limb(29, 66, 0.8, 34, 58, 0.8), L, { tone: 0.8 }).paint(flat(31, 54, 8, 4.6), I, { tone: 0.8 }); king(p, 82, 95, 1.8, { look: -0.8, left: [-9, -16] }); return p;
  },
  // 새벽 성당에서 책을 베끼는 부제
  otVitus() {
    const p = hall({ night: true, glass: true }); p.paint(shape([[30, 70], [56, 64], [58, 69], [32, 76]], { round: 0.02 }), L, { tone: 0.8 }).paint(limb(44, 72, 1.4, 44, 92, 1.4), L, { tone: 0.6 }).paint(shape([[32, 68], [54, 62], [55, 66], [33, 72]], { round: 0.02 }), C, { tone: 1 }); candle(p, 60, 72); for (const [x, y] of [[38, 97], [50, 97]]) p.paint(flat(x - 5, y - 5, 10, 3), [R, V][mod(x, 2)], { tone: 0.6 }); man(p, 22, 95, 1.8, C, { robe: true, hat: I, look: 0.8, right: [8, -14] }); king(p, 80, 95, 1.8, { look: -0.8, pose: 'fold' }); kid(p, 60, 95, 1.15, D, { look: -0.8 }); return p;
  },
  // 눈 덮인 고개를 걸어서 넘는 왕
  otSnow() {
    const p = pale(); ridge(p, T, 40, 20, 7, 0.2); ridge(p, W, 32, 14, 9, 0.6); land(p, 48, W, 0); snowland(p, 48); woods(p, [[10, 60, 1], [90, 58, 1.1], [78, 54, 0.8]], 0.2); for (const x of [58, 66, 74]) man(p, x, 62, 0.62, [Z, T, A][mod(x / 8, 3)], { on: 'sallet', metal: S }); standing(p, 78, 94, 1.4, L, { mane: W, saddle: Z }); king(p, 50, 95, 1.8, { look: 0.8, right: [6, -12] }); man(p, 24, 95, 1.75, T, { robe: true, hat: B, beard: B, look: 0.8, pose: 'fold' }); flakes(p); return p;
  },
  // 돌려줄 열쇠와 빈 곡식 자루
  otPeace() {
    const p = day(); hill(p, [[40, 48], [54, 34], [70, 28], [88, 34], [102, 48]], V, 0); wall(p, 30, 7, { from: 56, to: 88, towers: [[58, 8, 14], [86, 8, 14]], tone: 0.2 }); water(p, 47, 58); land(p, 57, D, 0.2); man(p, 30, 95, 1.85, R, { robe: true, hat: R, beard: I, look: 0.8, right: [9, -16] }); p.paint(limb(49, 66, 1, 49, 76, 1), Q, { tone: 1 }).paint(ellipse(49, 63.4, 2.8, 2.8), Q, { tone: 1 }).paint(ellipse(49, 63.4, 1.2, 1.2), D, { tone: -0.4 }).paint(limb(49, 74, 0.8, 52.6, 74, 0.8), Q, { tone: 1 }); king(p, 74, 95, 1.8, { look: -0.8, left: [-7, -15] }); for (const [x, y] of [[8, 95], [52, 96]]) p.paint(curve([[x - 6, y], [x - 7, y - 3], [x, y - 6], [x + 6, y - 3], [x + 7, y]]), D, { tone: 0.2 }); return p;
  },
  // 손을 번쩍 든 시종장
  otOffer() {
    const p = hall({ glass: true, rug: Z }); throne(p, 50, 80, 1.35, Z); king(p, 50, 88, 1.65, { sit: true, look: -0.8, pose: 'fold' }); lord(p, 18, 95, 1.85, A, { look: 0.8, pose: 'raise' }); lord(p, 82, 95, 1.85, W, { hat: E, beard: E, look: -0.8, left: [-7, -14] }); p.paint(curve([[75, 54], [77, 44], [82, 36], [87, 44], [89, 54]]), W, { tone: 1 }).paint(limb(82, 40, 0.9, 82, 53, 0.9), R, { tone: 1 }); crown(p, 68, 70, 0.9, A); return p;
  },
  // 판결을 읽는 사절과 식탁
  otElect() {
    const p = hall({ rug: F }); table(p, 52, 76, 22); loaf(p, 46, 74, 3.6); goblet(p, 62, 75, 1.1); lord(p, 22, 95, 1.85, F, { hat: Y, beard: Y, look: 0.8, right: [7, -16] }); p.paint(shape([[34, 60], [45, 58], [46, 76], [35, 78]], { round: 0.03 }), C, { tone: 1, detail: (x, y) => (mod(y, 3) === 0 ? -1.2 : 0.2) }).paint(ellipse(41, 79, 2, 2), R, { tone: 0.9 }); king(p, 80, 95, 1.85, { look: -0.8, pose: 'fold' }); throne(p, 94, 70, 0.8, Z); return p;
  },
  // 강 위의 섬. 꽂힌 깃발들과 순무 그릇
  otIsland() {
    const p = pale(); water(p, 40, 56); for (const x of [12, 24, 74, 88]) tent(p, x, 42, 0.42, x < 50 ? Z : F); land(p, 55, D, 0); bare(p, 6, 70, 26); flags(p, [[34, R], [43, Q], [52, A], [61, V], [88, C]], 74, 1.05); stool(p, 48, 88, 1.3); turnip(p, 45, 77, 0.8); turnip(p, 51, 77, 0.8); king(p, 24, 95, 1.75, { look: 0.8, pose: 'fold' }); man(p, 74, 95, 1.9, T, { robe: true, hat: E, look: -0.8, left: [-9, -15] }); crown(p, 74, 50, 0.65, A); p.paint(flat(77, 74, 4, 4), D, { tone: 0.7 }); return p;
  },
  // 안에서 잠그는 문과 딸
  otDaughter() {
    const p = room({}); p.paint(curve([[62, 78], [62, 38], [74, 22], [86, 38], [86, 78]]), L, { tone: 0.5, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.1) }).paint(limb(62, 56, 1.3, 86, 56, 1.3), I, { tone: 0.8 }).paint(ellipse(66, 60, 1.6, 1.6), G, { tone: 1 }); candle(p, 50, 60); nunOf(p, 78, 95, 1.7, { look: -0.8, reach: [-6, -13] }); cloth(p, 52, 95, 1.4, T, W, L, { look: -0.8 }); king(p, 22, 95, 1.85, { look: 0.8, right: [8, -12] }); return p;
  },
  // 성문 앞의 배웅. 나무 말을 내미는 아이
  otDepart() {
    const p = day(); wall(p, 50, 20, { towers: [[16, 14, 34], [84, 14, 34]], gate: 50, tone: 0.1 }); keep(p, 50, 30, 0.6, 0.3); land(p, 49, D, 0.2); crowd(p, 58, 13, [C, R, V, A]); standing(p, 78, 92, 1.7, B, { saddle: Z }); king(p, 56, 95, 1.85, { look: -0.8, left: [-6, -9] }); kid(p, 34, 95, 1.3, Z, { look: 0.8 }); toy(p, 44, 84, 0.9, W); baker(p, 13, 95, 1.7, { look: 0.8, reach: [7, -16] }); loaf(p, 25, 70, 3.6); return p;
  },
  // 모닥불 가운데 무기 없이 선 왕
  otNight() {
    const p = gloom(); moon(p, 80, 13, 4.4); for (const x of [8, 20, 32, 46, 60, 74, 90]) p.paint(ellipse(x, 40 + mod(x, 3), 0.9, 0.8), Q, { tone: 1.6, edge: false }); water(p, 44, 52, -0.4); land(p, 51, V, -0.5); tent(p, 14, 70, 0.9, Z); tent(p, 86, 70, 0.9, Z); hearth(p, 48, 72, 0.9); king(p, 48, 95, 1.85, { look: 0, pose: 'open' }); p.paint(limb(66, 95, 0.7, 78, 92, 0.7), S, { tone: 1 }).paint(limb(68, 92.4, 0.7, 69, 97, 0.7), Q, { tone: 1 }); man(p, 18, 95, 1.8, T, { robe: true, hat: B, beard: B, look: 0.8, pose: 'down' }); man(p, 84, 92, 1.65, W, { hat: L, look: -0.8, pose: 'fold' }); return p;
  },
  // 빈 투구와 혼자 온 말
  otPurple() {
    const p = dusk(); ridge(p, N, 40, 8, 5, -0.4); water(p, 44, 54, -0.2); land(p, 53, V, -0.4); reeds(p, 60, 5); standing(p, 70, 86, 1.75, B, { saddle: Z }); man(p, 40, 95, 1.75, V, { hat: Y, look: 0.8, right: [8, -14] }); helmet(p, 20, 94, 1.3); crown(p, 20, 80, 0.7, R); p.paint(shape([[4, 92], [34, 90], [38, 97], [2, 97]], { round: 0.2 }), K, { tone: 0.2 }); p.paint(ellipse(84, 62, 1.6, 1.6), Q, { tone: 1.2 }); return p;
  },
  // 프라하의 종들
  otBells() {
    const p = dusk(); for (const [x, k, s] of [[10, 52, 0.8], [30, 50, 0.95], [52, 52, 1.05], [74, 50, 0.9], [92, 52, 0.75]]) chapel(p, x, k, s, -0.2); land(p, 52, V, -0.4); for (const x of [4, 94]) p.paint(flat(x - 5, 0, 10, 97), T, { tone: 0, detail: (u, v) => (mod(v, 7) === 0 ? -0.8 : 0.1) }); p.paint(flat(0, 0, 96, 6), L, { tone: 0.4 }); bell(p, 32, 22, 1.4, 1.5); bell(p, 64, 22, 1.4, -1.5); for (const x of [32, 64]) p.paint(limb(x, 23, 0.4, x + (x < 50 ? -3 : 3), 60, 0.4), D, { tone: 0.8 }); queen(p, 56, 95, 1.75, O, { look: -0.8, reach: [-6, -8] }); kid(p, 40, 95, 1.2, Z, { look: 0.8 }); nunOf(p, 78, 95, 1.7, { look: -0.8 }); toy(p, 26, 95, 0.9); return p;
  },
  // 다시 저울이 있는 시장
  otToday() {
    const p = dusk(); sun(p, 50, 16, 6); street(p, 52, 0, 1); land(p, 51, D, 0); table(p, 48, 80, 28); balance(p, 48, 77, 1.2, 0); weight(p, 32.4, 66.4, 0.55); loaf(p, 63.6, 65, 3.2); weight(p, 72, 77, 1.1); loaf(p, 26, 76, 3.6); baker(p, 16, 95, 1.75, { look: 0.8, reach: [8, -15] }); kid(p, 82, 95, 1.35, V, { look: -0.8 }); goose(p, 60, 96, 0.8); return p;
  },
};
