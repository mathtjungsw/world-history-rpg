import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { person } from './people.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { banner, flakes, ridge } from './scene-parts.js';
import { loaf, reeds } from './scenes-belisarius.js';
import { bare, boy, cloth, coffer, crown, day, folded, helmet, hill, land, man, pale, snowland, tent, troop, water } from './scenes-charlesbold.js';
import { sun, woods } from './scenes-hellas.js';
import { barge, candle, chapel, hall, keep, room, table } from './scenes-jeanne.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { pot } from './scenes-jayavarman.js';
import { basket, moon } from './scenes-sundiata.js';
import { hearth } from './scenes-theodoric.js';
import { smoke } from './scenes-timur.js';

// 벨러 4세 편의 배경. 태운 의자, 수도사가 깎은 숟가락, 배 위의 왕, 금빛 마구와 초록 장화, 마늘 바구니, 수염에 꿴 진주는 옛 책에 나온다.
// 다시 놓은 의자와 도토리 빵을 든 사람들의 자리는 게임용 각색이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const K = INK.arpad, H = INK.halych, U = INK.babenberg, Z = INK.premysl;
const W = INK.snow, C = INK.cream, D = INK.sand, G = INK.bronze, S = INK.steel, I = INK.iron, R = INK.rome, B = INK.black, L = INK.leather, V = INK.leaf, A = INK.water, Q = INK.yellow, E = INK.silver, N = INK.night, T = INK.stone, Y = INK.ginger;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 사람

const lifted = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
// 붉은 겉옷에 흰 줄 두 개를 두른 왕. young이면 관이 없고, elder면 흰 수염
const king = (p, x, y, s, { age = 'adult', crowned = age !== 'young', ...more } = {}) => {
  man(p, x, y, s, K, { robe: true, hat: age === 'elder' ? E : L, beard: { young: null, adult: L, elder: W }[age], long: age === 'elder' ? 2.6 : 1, ...more });
  const v = lifted(y, s, more);
  for (const d of [-13, -9]) p.paint(limb(x - 3.4 * s, v + d * s, 0.55 * s, x + 3.4 * s, v + d * s, 0.55 * s), W, { tone: 0.9 });
  if (crowned) crown(p, x, v - 23 * s, 0.5 * s, V);
};
const kid = (p, x, y, s, ink = K, more = {}) => { boy(p, x, y, s, ink, more); };
const clerk = (p, x, y, s, more = {}) => man(p, x, y, s, N, { robe: true, hat: Y, ...more });
const friar = (p, x, y, s, more = {}) => man(p, x, y, s, C, { robe: true, hat: E, beard: L, long: 2, ...more });
const nunOf = (p, x, y, s, more = {}) => cloth(p, x, y, s, C, B, B, more);
const queen = (p, x, y, s, more = {}) => { cloth(p, x, y, s, A, W, L, more); crown(p, x, y - 25 * s, 0.4 * s, R); };
const steppe = (p, x, y, s, ink = Y, more = {}) => { person(p, x, y, s, ink, { skin: INK.tan, hat: B, robe: true, ...more }); const v = lifted(y, s, more); p.paint(shape([[x - 4 * s, v - 22.4 * s], [x - 0.6 * s, v - 30 * s], [x + 0.6 * s, v - 30 * s], [x + 4 * s, v - 22.4 * s]], { round: 0.3 }), L, { tone: 0.7 }).paint(limb(x - 4.4 * s, v - 22.6 * s, 0.9 * s, x + 4.4 * s, v - 22.6 * s, 0.9 * s), INK.hide, { tone: 0.6 }); };
const lord = (p, x, y, s, ink, more = {}) => man(p, x, y, s, ink, { robe: true, hat: L, beard: L, ...more });

// ---- 물건과 집

const chair = (p, x, y, s, { ink = K, tone = 0.6, burnt = false } = {}) => {
  const w = burnt ? B : L; p.paint(flat(x - 6 * s, y - 24 * s, 12 * s, 15 * s), w, { tone }).paint(flat(x - 4.4 * s, y - 22 * s, 8.8 * s, 11 * s), burnt ? B : ink, { tone }).paint(flat(x - 7 * s, y - 10 * s, 14 * s, 3 * s), w, { tone: tone + 0.3 });
  for (const d of [-6, 6]) p.paint(limb(x + d * s, y - 8 * s, 0.9 * s, x + d * s, y, 0.9 * s), w, { tone }).paint(ellipse(x + d * s, y - 25 * s, 1.3 * s, 1.3 * s), burnt ? B : G, { tone: 0.9 });
};
const chairDown = (p, x, y, s) => { p.paint(flat(x - 14 * s, y - 9 * s, 15 * s, 8 * s), L, { tone: 0.4 }).paint(flat(x - 12 * s, y - 7.4 * s, 11 * s, 4.8 * s), K, { tone: 0.2 }).paint(flat(x, y - 11 * s, 3 * s, 11 * s), L, { tone: 0.8 }); for (const d of [-10, -2]) p.paint(limb(x + 2 * s, y + d * s, 0.8 * s, x + 10 * s, y + d * s, 0.8 * s), L, { tone: 0.6 }); };
const flames = (p, x, y, s) => { for (const [d, h, t] of [[-9, 15, 0.6], [8, 17, 0.4], [0, 25, 0.9]]) p.paint(curve([[x + (d - 7) * s, y], [x + (d - 6) * s, y - h * 0.5 * s], [x + d * s, y - h * s], [x + (d + 6) * s, y - h * 0.45 * s], [x + (d + 7) * s, y]]), Y, { tone: 0.8 + t }).paint(curve([[x + (d - 3.6) * s, y], [x + (d - 2) * s, y - h * 0.34 * s], [x + d * s, y - h * 0.62 * s], [x + (d + 3) * s, y - h * 0.3 * s], [x + (d + 3.6) * s, y]]), Q, { tone: 1.6 }); };
const wall = (p, y, h, { from = -2, to = 98, tone = 0, towers = [], gate = null, ink = T } = {}) => {
  p.paint(flat(from, y - h, to - from, h), ink, { tone: tone + 0.3, detail: (u, v) => (mod(v - y, 4) === 0 || mod(u + mod((v - y) / 4, 2) * 4, 8) === 0 ? -0.8 : 0.15) }); for (let x = from; x < to; x += 5) p.paint(flat(x, y - h - 2.4, 3, 2.8), ink, { tone: tone + 0.5 });
  for (const [x, w, k] of towers) { p.paint(flat(x - w / 2, y - k, w, k), ink, { tone: tone + 0.6, detail: (u, v) => (mod(v - y, 4) === 0 ? -0.8 : 0.15) }); for (let q = x - w / 2; q < x + w / 2 - 1; q += 4) p.paint(flat(q, y - k - 2.4, 2.4, 2.8), ink, { tone: tone + 0.8 }); p.paint(flat(x - 1, y - k + 5, 2, 4), B, { tone }); }
  if (gate !== null) p.paint(curve([[gate - 6, y], [gate - 6, y - h * 0.5], [gate, y - h * 0.82], [gate + 6, y - h * 0.5], [gate + 6, y]]), B, { tone: tone - 0.1 });
};
const galley = (p, x, y, s) => { p.paint(curve([[x - 25 * s, y - 9 * s], [x - 17 * s, y - 4 * s], [x + 17 * s, y - 4 * s], [x + 26 * s, y - 11 * s], [x + 19 * s, y + 3 * s], [x - 18 * s, y + 3 * s]]), L, { tone: 0.6, detail: (u, v) => (mod(v - y, 3) === 0 ? -0.8 : 0.1) }).paint(limb(x - 24 * s, y - 7 * s, 0.9 * s, x + 24 * s, y - 7 * s, 0.9 * s), K, { tone: 0.8 }).paint(limb(x - 4 * s, y - 5 * s, 0.9 * s, x - 4 * s, y - 38 * s, 0.8 * s), L, { tone: 0.8 }); for (let k = -3; k <= 3; k += 1) p.paint(limb(x + k * 5 * s, y - 2 * s, 0.5 * s, x + (k * 5 - 4) * s, y + 7 * s, 0.5 * s), D, { tone: 0.7 }); };
const spoon = (p, x, y, s, turn = 0) => { const [c, d] = [Math.cos(turn), Math.sin(turn)]; p.paint(limb(x, y, 0.7 * s, x + c * 11 * s, y + d * 11 * s, 0.7 * s), D, { tone: 0.8 }).paint(ellipse(x, y, 2.8 * s, 2.1 * s, turn * 57), D, { tone: 1.1 }); };
const garlic = (p, x, y, s) => p.paint(curve([[x - 3 * s, y], [x - 3.2 * s, y - 2.6 * s], [x - 0.6 * s, y - 5 * s], [x, y - 7.4 * s], [x + 0.6 * s, y - 5 * s], [x + 3.2 * s, y - 2.6 * s], [x + 3 * s, y]]), W, { tone: 0.8, detail: (u) => (mod((u - x) / s, 2) < 1 ? -0.7 : 0.2) });
const herd = (p, list) => { for (const [x, y, s, c] of list) ox(p, x, y, s, c); };
const wolf = (p, x, y, s) => { for (const d of [-5, -3, 4, 6]) p.paint(limb(x + d * s, y - 6 * s, 0.9 * s, x + (d - 0.4) * s, y, 0.7 * s), I, { tone: 0 }); p.paint(ellipse(x, y - 7.6 * s, 7.4 * s, 3.2 * s), I, { tone: 0.5 }).paint(limb(x + 6 * s, y - 8 * s, 1.4 * s, x + 11 * s, y - 4 * s, 0.8 * s), I, { tone: 0.3 }).paint(shape([[x - 6 * s, y - 13 * s], [x - 5 * s, y - 16 * s], [x - 7.6 * s, y - 13.6 * s], [x - 9 * s, y - 16 * s], [x - 10 * s, y - 12.6 * s], [x - 14.6 * s, y - 9.4 * s], [x - 9 * s, y - 7.4 * s], [x - 4 * s, y - 6 * s]], { round: 0.2 }), I, { tone: 0.7 }).paint(ellipse(x - 9.6 * s, y - 11.4 * s, 0.6 * s, 0.6 * s), Q, { tone: 1.4, edge: false }); };
const rain = (p, n = 46) => { for (let k = 0; k < n; k += 1) { const x = mod(k * 37, 97), y = mod(k * 53, 92); p.paint(limb(x, y, 0.25, x - 2, y + 6, 0.25), A, { tone: 1.2, edge: false }); } };
const island = (p, x, y, s) => { hill(p, [[x - 26 * s, y], [x - 18 * s, y - 6 * s], [x, y - 9 * s], [x + 18 * s, y - 6 * s], [x + 26 * s, y]], V, 0.1); chapel(p, x, y - 6 * s, 0.75 * s); };

export const BELA = {
  // 숲속의 비어 버린 천막과 말을 탄 채 돌아보는 아이
  beForest() {
    const p = gloom(); woods(p, [[6, 54, 1.4], [22, 50, 1.2], [40, 48, 1.1], [58, 49, 1.2], [76, 51, 1.3], [92, 54, 1.4]], 0.3); land(p, 53, V, -0.5); tent(p, 52, 72, 1.35, K, W); p.paint(shape([[46, 72], [52, 52], [58, 72]], { round: 0 }), B, { tone: -0.2 }); crown(p, 52, 78, 0.55, R); kid(p, 22, 94, 1.45, K, { look: 0.8 }); cloth(p, 38, 95, 1.75, V, W, L, { look: -0.8, reach: [-8, -13] }); standing(p, 82, 94, 1.2, L, { mane: B, saddle: K }); return p;
  },
  // 국경의 다리 앞에 선 젊은 부부
  beFather() {
    const p = dusk(); ridge(p, U, 46, 9, 5, -0.3); keep(p, 78, 50, 0.7, -0.2); land(p, 50, V, -0.3); water(p, 62, 74, -0.2); p.paint(flat(40, 60, 20, 18), L, { tone: 0.6, detail: (x, y) => (mod(y, 4) === 0 ? -0.9 : 0.2) }); for (const x of [40, 60]) p.paint(limb(x, 58, 0.9, x, 79, 0.9), L, { tone: 0.9 }); land(p, 78, V, -0.2); king(p, 40, 95, 1.75, { age: 'young', look: 0.8, right: [6, -11] }); queen(p, 57, 95, 1.7, { look: -0.8 }); clerk(p, 16, 93, 1.6, { look: 0.8 }); folded(p, 25, 72, 0.9); standing(p, 84, 95, 1.1, W, { mane: E, saddle: K }); return p;
  },
  // 빗속의 마지막 배. 자리 하나가 비어 있다
  beHunger() {
    const p = gloom(); ridge(p, N, 42, 10, 3, -0.4); water(p, 44, 97, -0.3); p.paint(curve([[14, 68], [24, 76], [72, 76], [84, 66], [76, 86], [22, 86]]), L, { tone: 0.5, detail: (x, y) => (mod(y, 4) === 0 ? -0.9 : 0.1) }); man(p, 28, 76, 1.2, V, { hat: Y, beard: Y, look: 0.8, right: [6, -16] }); p.paint(limb(35, 50, 0.9, 40, 90, 0.9), D, { tone: 0.7 }); man(p, 46, 76, 1.05, K, { look: -0.8, pose: 'fold' }); helmet(p, 62, 75, 0.9); p.paint(curve([[-4, 97], [6, 87], [40, 90], [60, 97]]), D, { tone: -0.3 }); king(p, 88, 97, 1.5, { age: 'young', look: -0.8, pose: 'down' }); rain(p, 64); return p;
  },
  // 해처럼 번쩍이는 성벽
  beShine() {
    const p = day(); sun(p, 14, 13, 6); wall(p, 56, 20, { towers: [[14, 14, 32], [82, 14, 32]], gate: 48, tone: 0.2 }); for (let x = 4; x < 96; x += 7) p.paint(ellipse(x, 32 + mod(x, 2), 2.6, 3), S, { tone: 1.4 }).paint(ellipse(x, 28.4, 1.7, 1.8), Q, { tone: 1.3 }).paint(limb(x + 2.6, 22, 0.35, x + 2.6, 36, 0.35), L, { tone: 0.6 }); for (const [a, b] of [[20, 26], [55, 24], [76, 26]]) p.paint(limb(a - 4, b, 0.4, a + 4, b, 0.4), W, { tone: 2, edge: false }).paint(limb(a, b - 4, 0.4, a, b + 4, 0.4), W, { tone: 2, edge: false }); land(p, 56, V, 0);
    lord(p, 32, 94, 1.8, G, { beard: E, long: 2, look: 0.8, right: [8, -20] }); crown(p, 32, 52.6, 0.8, R); king(p, 56, 95, 1.75, { age: 'young', look: -0.8 }); banner(p, K, 80, 90, 30); return p;
  },
  // 마당에 쌓아 놓고 태우는 의자들
  beChairs() {
    const p = dusk(); wall(p, 48, 14, { towers: [[10, 14, 28]], tone: -0.2 }); chapel(p, 78, 48, 0.95, -0.1); land(p, 48, D, -0.3); chairDown(p, 46, 78, 1); chair(p, 60, 76, 0.9, { burnt: true }); chair(p, 48, 72, 0.85, { burnt: true }); flames(p, 54, 78, 1.1); smoke(p, 56, 50, 0.9, -0.4); king(p, 86, 95, 1.7, { look: -0.8, pose: 'fold' }); man(p, 14, 95, 1.75, V, { hat: E, beard: E, look: 0.8, left: [-3, -21], right: [3, -21] }); chair(p, 32, 96, 0.85); return p;
  },
  // 숟가락을 늘어놓은 수도사와 지도 대신 그린 강
  beJulian() {
    const p = room({ hearth: true }); table(p, 50, 76, 26); for (const [x, y, t] of [[32, 73, 0.2], [44, 74, -0.2], [58, 73, 0.3]]) spoon(p, x, y, 0.9, t); loaf(p, 70, 73, 3.4); friar(p, 24, 95, 1.8, { look: 0.8, right: [8, -14] }); king(p, 78, 95, 1.75, { look: -0.8 }); clerk(p, 50, 70, 1.1, { look: 0 }); folded(p, 52, 95, 1.1); return p;
  },
  // 국경까지 나온 왕과 소와 양과 삼촌
  beKoten() {
    const p = day(); ridge(p, V, 44, 6, 5, -0.2); land(p, 46, D, 0.2); herd(p, [[60, 58, 0.55, W], [76, 60, 0.6, E], [92, 57, 0.5, L]]); for (const [x, y] of [[48, 56], [68, 62], [84, 66]]) steppe(p, x, y, 0.65, [Y, C, V][mod(x, 3)]); steppe(p, 64, 94, 1.85, G, { look: -0.8, left: [-8, -14] }); king(p, 32, 94, 1.75, { look: 0.8, right: [8, -14] }); man(p, 12, 95, 1.6, K, { on: 'sallet', metal: S, spear: true, look: 0.8 }); banner(p, K, 20, 90, 34); return p;
  },
  // 닫힌 문과 이름 두 개만 적힌 종이
  beRumor() {
    const p = gloom(); for (const [x, y, s] of [[14, 52, 1], [82, 52, 1]]) p.paint(flat(x - 11 * s, y - 16 * s, 22 * s, 16 * s), C, { tone: -0.6 }).paint(shape([[x - 14 * s, y - 15 * s], [x, y - 28 * s], [x + 14 * s, y - 15 * s]], { round: 0 }), L, { tone: -0.2 }); p.paint(flat(34, 22, 28, 32), L, { tone: -0.1, detail: (x) => (mod(x, 6) === 0 ? -1 : 0.1) }).paint(flat(43, 32, 11, 22), B, { tone: -0.2 }); land(p, 53, D, -0.7); snowland(p, 90); flakes(p); p.paint(limb(47, 60, 0.8, 58, 64, 0.8), D, { tone: 0.6 }).paint(shape([[60, 61], [66, 56], [70, 62], [64, 67]], { round: 0.3 }), L, { tone: 0.6 }); clerk(p, 24, 95, 1.75, { look: 0.8, right: [6, -13] }); folded(p, 37, 74, 1.3); king(p, 76, 95, 1.75, { look: -0.8, pose: 'down' }); return p;
  },
  // 은그릇을 세는 공작
  beRansom() {
    const p = hall({ night: true, rug: U }); table(p, 50, 74, 28); for (const [x, y] of [[34, 73], [44, 73], [55, 73]]) p.paint(ellipse(x, y - 1, 4, 1.5), E, { tone: 1.1 }).paint(ellipse(x, y - 3.4, 2.4, 2.8), E, { tone: 0.8 }); spoon(p, 68, 72.4, 0.8, 0.1); candle(p, 24, 74); lord(p, 78, 95, 1.85, U, { beard: B, look: -0.8, left: [-8, -14] }); king(p, 24, 95, 1.75, { crowned: false, look: 0.8, pose: 'down' }); crown(p, 50, 60, 0.6, R); clerk(p, 48, 97, 1.3, { look: -0.8 }); return p;
  },
  // 갤리선 위의 왕과 물 건너의 기병
  beIsland() {
    const p = day(); ridge(p, T, 34, 10, 5, 0.1); land(p, 36, D, 0.1); for (const x of [58, 68, 78, 88]) standing(p, x, 47, 0.38, [L, W, B, Y][mod(x / 2, 4)], { saddle: INK.mongol }); for (const x of [57, 67, 77, 87]) steppe(p, x, 41, 0.38, INK.mongol); wall(p, 52, 12, { to: 38, towers: [[34, 9, 20]], tone: 0.1 }); water(p, 50, 97); galley(p, 50, 80, 1.2); king(p, 40, 76, 1.15, { look: 0.8, right: [6, -17] }); man(p, 62, 76, 1.05, V, { hat: Y, beard: Y, look: -0.8, pose: 'raise' }); return p;
  },
  // 종탑만 남은 마을과 도토리 바구니
  beWolves() {
    const p = pale(); chapel(p, 70, 46, 0.95, -0.2); land(p, 46, D, -0.2); for (const x of [12, 30, 46]) p.paint(flat(x - 6, 42, 12, 7), L, { tone: -0.5 }).paint(shape([[x - 7, 42], [x - 3, 36], [x + 1, 41], [x + 5, 37], [x + 7, 42]], { round: 0 }), B, { tone: 0 }); bare(p, 90, 70, 30); reeds(p, 58, 4); friar(p, 34, 95, 1.75, { look: 0.8, right: [7, -14] }); loaf(p, 48, 69, 3); king(p, 64, 95, 1.75, { look: -0.8, left: [-7, -14] }); basket(p, 14, 95, 1.2, L); wolf(p, 84, 66, 1); return p;
  },
  // 언덕에 올라가는 성벽
  beCastles() {
    const p = day(); hill(p, [[-6, 66], [10, 48], [40, 36], [70, 38], [102, 56], [102, 70], [-6, 72]], V, 0); keep(p, 60, 42, 0.75, 0.2); wall(p, 47, 8, { from: 28, to: 82, towers: [[30, 8, 15]], tone: 0.2 }); for (const [a, b] of [[74, 26], [82, 28]]) p.paint(limb(a, b, 0.6, a, 48, 0.6), L, { tone: 0.8 }); p.paint(limb(72, 32, 0.6, 85, 32, 0.6), L, { tone: 0.8 }); water(p, 66, 74); land(p, 73, V, 0.1); queen(p, 26, 95, 1.75, { look: 0.8, reach: [8, -18] }); king(p, 46, 95, 1.75, { look: 0.8, pose: 'fold' }); man(p, 72, 95, 1.75, V, { hat: E, beard: E, look: -0.8, right: [5, -10], left: [-5, -10] }); chair(p, 88, 96, 0.8); for (const [x, y] of [[58, 94], [62, 90], [66, 94]]) p.paint(flat(x - 4, y - 4, 7, 4.4), T, { tone: 0.6 }); return p;
  },
  // 약혼 잔치. 나란히 앉은 두 아이
  beDogs() {
    const p = dusk(); tent(p, 20, 62, 1.2, K, W); tent(p, 78, 62, 1.2, Y); land(p, 60, V, -0.2); hearth(p, 48, 90, 1.1); kid(p, 40, 74, 1.05, K, { look: 0.8 }); cloth(p, 56, 74, 1.05, Y, W, B, { skin: INK.tan, look: -0.8 }); king(p, 18, 95, 1.75, { look: 0.8, right: [7, -13] }); steppe(p, 78, 95, 1.8, Y, { look: -0.8, left: [-3, -12] }); banner(p, K, 92, 92, 30); return p;
  },
  // 금빛 마구와 초록 장화의 손님
  beDanilo() {
    const p = day(); wall(p, 50, 16, { towers: [[12, 13, 30], [84, 13, 30]], tone: 0.1 }); land(p, 50, V, 0.1); standing(p, 78, 84, 1.7, W, { mane: E, saddle: G }); p.paint(limb(88, 58, 1, 92, 62, 1), Q, { tone: 1.4 }).paint(limb(66, 68, 1, 90, 68, 1), Q, { tone: 1.2 }); lord(p, 52, 95, 1.85, G, { robe: false, legs: K, boots: V, beard: L, long: 1.8, look: -0.8, left: [-5, -9], right: [5, -9] }); p.paint(ellipse(52, 54, 7.4, 2.6), INK.hide, { tone: 0.7 }); king(p, 26, 95, 1.75, { look: 0.8, right: [9, -12] }); return p;
  },
  // 솥을 닦는 아이와 소매를 내미는 아버지
  beNun() {
    const p = room({ hearth: true }); pot(p, 48, 92, 2.4, I); nunOf(p, 32, 95, 1.35, { look: 0.8, reach: [8, -11] }); king(p, 74, 95, 1.8, { look: -0.8, left: [-8, -12] }); p.paint(flat(4, 40, 22, 3), L, { tone: 0.8 }); for (const x of [8, 15, 22]) pot(p, x, 40, 0.7, x === 15 ? Y : G); basket(p, 12, 95, 1.1); return p;
  },
  // 두 통의 편지와 여섯 말을 하는 사절
  beOffer() {
    const p = hall({ rug: K }); chair(p, 72, 82, 1.35); king(p, 72, 88, 1.7, { sit: true, look: -0.8, pose: 'fold' }); steppe(p, 24, 95, 1.85, INK.mongol, { look: 0.8, right: [8, -13] }); folded(p, 41, 71, 1.2); clerk(p, 48, 88, 1.45, { look: 0.8, right: [6, -14] }); folded(p, 58, 67, 1, 1.3); return p;
  },
  // 강 건너의 천막들과 마늘 바구니
  beGarlic() {
    const p = day(); for (const x of [10, 28, 46, 66, 86]) tent(p, x, 44, 0.55, x % 4 ? Z : U); land(p, 44, V, -0.1); water(p, 50, 62); land(p, 61, V, 0.1); tent(p, 16, 82, 1.35, K, W); king(p, 44, 95, 1.75, { age: 'elder', look: 0.8, right: [7, -13] }); lord(p, 78, 95, 1.8, U, { beard: W, long: 2.4, look: -0.8, left: [-4, -18] }); basket(p, 26, 95, 1.4, W); for (const [x, y] of [[22, 88], [27, 87], [31, 89]]) garlic(p, x, y, 0.9); garlic(p, 56, 73, 0.8); man(p, 92, 72, 0.9, K, { look: -0.8, pose: 'raise' }); return p;
  },
  // 부엌에 마주 앉은 두 사람과 빈 의자
  beSons() {
    const p = room({ hearth: true, night: true }); table(p, 50, 78, 20); king(p, 20, 92, 1.65, { age: 'elder', sit: true, look: 0.8, pose: 'fold' }); man(p, 80, 92, 1.7, R, { sit: true, beard: L, look: -0.8, pose: 'fold' }); crown(p, 80, 65, 0.6, V); nunOf(p, 50, 72, 1.35, { look: 0, reach: [6, -12] }); pot(p, 42, 77, 0.8, Y); return p;
  },
  // 앉은 목수와 서 있는 왕
  beWorm() {
    const p = hall({ rug: K, glass: true }); chair(p, 34, 84, 1.4); man(p, 34, 90, 1.7, V, { sit: true, hat: E, beard: E, look: 0.8, pose: 'fold' }); king(p, 66, 95, 1.8, { age: 'elder', look: -0.8, right: [5, -9] }); clerk(p, 88, 90, 1.45, { look: -0.8, left: [-6, -13] }); folded(p, 79, 70, 1.1); return p;
  },
  // 강 위의 섬이 보이는 창과 빈 의자
  beLast() {
    const p = gloom(); water(p, 40, 60, -0.1); island(p, 50, 52, 0.8); moon(p, 74, 14, 5); for (const [x, w] of [[0, 14], [82, 14]]) p.paint(flat(x, 0, w, 74), T, { tone: -0.2, detail: (u, v) => (mod(v, 8) === 0 ? -0.8 : 0.1) }); p.paint(flat(0, 60, 96, 6), T, { tone: 0.3 }).paint(flat(0, 66, 96, 31), T, { tone: -0.6, detail: (x, y) => (mod(x + mod(y / 8, 2) * 9, 18) === 0 ? -0.7 : 0.1) }); chair(p, 48, 92, 1.3); crown(p, 48, 78, 0.8, V); candle(p, 26, 86); folded(p, 66, 88, 1.1); man(p, 84, 95, 1.6, V, { hat: E, beard: E, look: -0.8, pose: 'down' }); return p;
  },
  // 강가의 언덕 성과 돌 하나
  beToday() {
    const p = dusk(); sun(p, 20, 20, 6); hill(p, [[20, 62], [40, 44], [62, 32], [84, 36], [102, 50], [102, 64]], V, -0.3); keep(p, 70, 37, 0.7, -0.1); wall(p, 44, 7, { from: 46, to: 96, towers: [[48, 8, 13], [92, 8, 13]], tone: 0 }); water(p, 60, 80, 0); p.paint(limb(30, 68, 0.5, 44, 68, 0.5), W, { tone: 1, edge: false }).paint(limb(52, 73, 0.5, 74, 73, 0.5), W, { tone: 1, edge: false }); barge(p, 30, 72, 0.5); land(p, 79, V, -0.1); p.paint(flat(38, 86, 13, 8), T, { tone: 0.7, detail: (x, y) => (mod(x * 1.7 + y, 7) === 0 ? -0.7 : 0.2) }); for (const [x, y] of [[62, 94], [72, 90], [80, 95]]) p.paint(ellipse(x, y - 4, 2.2, 1.8), x === 72 ? Q : K, { tone: 1 }).paint(limb(x, y - 2, 0.4, x, y + 1, 0.4), V, { tone: 0.6 }); chair(p, 20, 95, 0.95); return p;
  },
};
