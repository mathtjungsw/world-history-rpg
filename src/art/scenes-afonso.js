import { standing } from './beasts.js';
import { INK } from './palette.js';
import { person, recliner } from './people.js';
import { cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { ridge, starry } from './scene-parts.js';
import { bed } from './scenes-charlemagne.js';
import { cloth, coffer, crown, day, folded, helmet, hill, land, swordOn, tent, water } from './scenes-charlesbold.js';
import { house, sun, woods } from './scenes-hellas.js';
import { barge, candle, hall, room } from './scenes-jeanne.js';
import { sheet, table, tentsFar } from './scenes-shapur.js';
import { dusk, gloom, turban } from './scenes-suleiman.js';
import { moon, pot } from './scenes-sundiata.js';
import { cart, goblet } from './scenes-timur.js';

// 아폰수 1세 편의 배경. 제단 위의 갑옷, 목에 건 밧줄, 한 천막의 점심, 사다리, 물에 갇힌 나무 탑, 수레를 탄 늙은 왕은 옛 책에 나온다.
// 빗장과 긴 소매, 저울 위의 달걀은 게임용 각색이다. 사람이 죽거나 쫓겨난 일은 빈자리와 남은 물건, 떠나는 뒷모습으로만 그린다.

const L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.sand, H = INK.horse, V = INK.leaf, N = INK.night, Q = INK.yellow, Y = INK.ginger, S = INK.steel, T = INK.stone, A = INK.water;
const K = INK.borgonha, F = INK.leones, M = INK.gharb, X = INK.terracotta;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 물건

const wall = (p, y, h, { from = -2, to = 98, tone = 0, towers = [], gate = null, ink = T } = {}) => {
  p.paint(flat(from, y - h, to - from, h), ink, { tone: tone + 0.3, detail: (u, v) => (mod(v - y, 4) === 0 || mod(u + mod((v - y) / 4, 2) * 4, 8) === 0 ? -0.8 : 0.15) }); for (let x = from; x < to; x += 5) p.paint(flat(x, y - h - 2.4, 3, 2.8), ink, { tone: tone + 0.5 });
  for (const [x, w, k] of towers) { p.paint(flat(x - w / 2, y - k, w, k), ink, { tone: tone + 0.6, detail: (u, v) => (mod(v - y, 4) === 0 ? -0.8 : 0.15) }); for (let q = x - w / 2; q < x + w / 2 - 1; q += 4) p.paint(flat(q, y - k - 2.4, 2.4, 2.8), ink, { tone: tone + 0.8 }); p.paint(flat(x - 1, y - k + 5, 2, 4), B, { tone }); }
  if (gate !== null) p.paint(curve([[gate - 6, y], [gate - 6, y - h * 0.5], [gate, y - h * 0.82], [gate + 6, y - h * 0.5], [gate + 6, y]]), B, { tone: tone - 0.1 });
};
// 둥근 창이 난 돌 교회
const church = (p, x, y, s, tone = 0) => {
  p.paint(flat(x - 14 * s, y - 20 * s, 28 * s, 20 * s), C, { tone: tone + 0.1, detail: (u, v) => (mod(v - y, 4) === 0 ? -0.7 : 0.15) }).paint(shape([[x - 16 * s, y - 19 * s], [x, y - 28 * s], [x + 16 * s, y - 19 * s]], { round: 0.03 }), X, { tone: tone + 0.3 });
  for (const d of [-14, 14]) { p.paint(flat(x + (d - 4) * s, y - 28 * s, 8 * s, 28 * s), C, { tone: tone + 0.4, detail: (u, v) => (mod(v - y, 4) === 0 ? -0.7 : 0.15) }); for (const k of [-3.4, -0.8, 1.8]) p.paint(flat(x + (d + k) * s, y - 30.4 * s, 1.7 * s, 2.8 * s), C, { tone: tone + 0.6 }); p.paint(flat(x + (d - 0.9) * s, y - 23 * s, 1.8 * s, 4.6 * s), B, { tone }); }
  p.paint(ellipse(x, y - 17 * s, 3 * s, 3 * s), A, { tone: tone + 0.6 }).paint(curve([[x - 4 * s, y], [x - 4 * s, y - 7 * s], [x, y - 10.6 * s], [x + 4 * s, y - 7 * s], [x + 4 * s, y]]), B, { tone });
};
const boltOn = (p, x, y, s = 1, turn = 0) => { p.paint(limb(x - 9 * s, y + turn, 1.5 * s, x + 9 * s, y - turn, 1.5 * s), I, { tone: 1 }); for (const d of [-4, 4]) p.paint(flat(x + (d - 1) * s, y - 2.8 * s, 2 * s, 5.6 * s), G, { tone: 0.8 }); p.paint(ellipse(x, y - 2.4 * s, 1.5 * s, 1.5 * s), I, { tone: 1.3 }); };
const door = (p, x, y, w, h, tone = 0) => { p.paint(flat(x, y - h, w, h), L, { tone: tone + 0.3, detail: (u) => (mod(u - x, 6) === 0 ? -0.9 : 0.15) }); for (const k of [0.2, 0.8]) p.paint(limb(x + 1, y - h * k, 0.9, x + w - 1, y - h * k, 0.9), I, { tone: tone + 0.6 }); };
const ladder = (p, x1, y1, x2, y2, s = 1, tone = 0.6) => { const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / (4 * s)); for (const d of [-2.2, 2.2]) p.paint(limb(x1 + d * s, y1, 0.65 * s, x2 + d * s, y2, 0.65 * s), L, { tone }); for (let k = 1; k < n; k += 1) { const t = k / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; p.paint(limb(x - 2.2 * s, y, 0.5 * s, x + 2.2 * s, y, 0.5 * s), D, { tone }); } };
const rope = (p, pts, s = 1) => { for (let k = 1; k < pts.length; k += 1) p.paint(limb(...pts[k - 1], 0.7 * s, ...pts[k], 0.7 * s), D, { tone: k % 2 ? 0.6 : 1 }); };
const egg = (p, x, y, s = 1) => p.paint(ellipse(x, y, 1.6 * s, 2.1 * s), C, { tone: 1.2 });
const loaf = (p, x, y, s = 1) => p.paint(ellipse(x, y, 4.4 * s, 2.4 * s), Y, { tone: 0.6 }).paint(ellipse(x, y - 0.8 * s, 3.6 * s, 1.5 * s), D, { tone: 1 });
const mailOn = (p, x, y, s = 1) => p.paint(curve([[x - 7 * s, y], [x - 6 * s, y - 9 * s], [x - 14 * s, y - 5 * s], [x - 15 * s, y - 9 * s], [x - 5 * s, y - 14 * s], [x + 5 * s, y - 14 * s], [x + 15 * s, y - 9 * s], [x + 14 * s, y - 5 * s], [x + 6 * s, y - 9 * s], [x + 7 * s, y]]), S, { tone: 0.5, detail: (u, v) => ((Math.floor(u) + Math.floor(v)) % 3 ? 0.3 : -0.9) });

// ---- 사람

const KIN = INK.skin;
const face = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
// 뺨을 따라 난 수염. long이 클수록 길다
const beardOn = (p, x, v, s, ink, long = 1) => p.paint(curve([[x - 3.2 * s, v - 19 * s], [x - 2.2 * s, v - 17.6 * s], [x, v - 17 * s], [x + 2.2 * s, v - 17.6 * s], [x + 3.2 * s, v - 19 * s], [x + 2.4 * s, v - 16 * s], [x, v - (15.8 - long) * s], [x - 2.4 * s, v - 16 * s]]), ink, { tone: 0.6 });
const man = (p, x, y, s, ink, { beard = null, long = 1, on = null, band = ink, hat = L, ...more } = {}) => {
  person(p, x, y, s, ink, { skin: KIN, hat, robe: false, legs: L, ...more }); const v = face(y, s, more); if (beard && !more.back) beardOn(p, x, v, s, beard, long);
  if (on === 'hood') p.paint(curve([[x - 4.6 * s, v - 22 * s], [x - 4 * s, v - 26.4 * s], [x, v - 28 * s], [x + 4 * s, v - 26.4 * s], [x + 4.6 * s, v - 22 * s], [x, v - 23.4 * s]]), D, { tone: 0.8 });
  // 코를 가린 둥근 투구
  if (on === 'nasal') p.paint(curve([[x - 4.6 * s, v - 21.6 * s], [x - 4 * s, v - 26 * s], [x, v - 30 * s], [x + 4 * s, v - 26 * s], [x + 4.6 * s, v - 21.6 * s]]), S, { tone: 0.7 }).paint(limb(x - 4.6 * s, v - 21.8 * s, 0.7 * s, x + 4.6 * s, v - 21.8 * s, 0.7 * s), band, { tone: 0.8 }).paint(limb(x, v - 22 * s, 0.6 * s, x, v - 18.6 * s, 0.6 * s), S, { tone: 1.2 });
};
// 흰 겉옷에 푸른 띠를 두른 왕. age로 머리와 수염을 나눈다
const king = (p, x, y, s, { age = 'adult', bare = age === 'young', wear = W, ...more } = {}) => {
  const hair = age === 'elder' ? W : L, v = y + (more.sit ? 6.4 : 0) * s;
  man(p, x, y, s, wear, { robe: age !== 'young', hat: hair, beard: age === 'young' ? null : hair, long: age === 'elder' ? 3 : 1.8, ...more });
  if (!more.back && wear === W) p.paint(limb(x - 3.6 * s, v - 9.6 * s, 0.9 * s, x + 3.6 * s, v - 9.6 * s, 0.9 * s), K, { tone: 0.7, edge: false });
  if (!bare) crown(p, x, v - 23 * s, 0.44 * s, K);
};
// 대장장이 마르팀. 앞치마와 밀짚빛 두건
const smith = (p, x, y, s, { old = false, ...more } = {}) => { man(p, x, y, s, A, { on: 'hood', hat: old ? E : Y, beard: old ? E : Y, long: 1.4, ...more }); if (!more.back) p.paint(shape([[x - 2.8 * s, y - 13 * s], [x + 2.8 * s, y - 13 * s], [x + 3.4 * s, y - 4 * s], [x - 3.4 * s, y - 4 * s]], { round: 0.1 }), L, { tone: 0.8 }); };
const monk = (p, x, y, s, ink = W, { beard = W, ...more } = {}) => man(p, x, y, s, ink, { robe: true, hat: beard, beard, long: 2.6, ...more });
const knight = (p, x, y, s, ink, more = {}) => man(p, x, y, s, ink, { on: 'nasal', ...more });
const moor = (p, x, y, s, ink = M, more = {}) => turban(p, x, y, s, ink, { beard: B, cap: W, trim: Q, ...more });
const egas = (p, x, y, s, more = {}) => man(p, x, y, s, INK.hide, { hat: E, beard: E, long: 2.2, robe: true, ...more });
const clerk = (p, x, y, s, more = {}) => man(p, x, y, s, N, { robe: true, hat: L, ...more });

export const AFONSO = {
  // 제단 위의 갑옷과 긴 소매
  afAltar() {
    const p = hall({ glass: true }); p.paint(flat(56, 58, 36, 5), W, { tone: 0.9 }).paint(flat(58, 63, 32, 14), C, { tone: 0.1, detail: (x) => (mod(x, 8) === 0 ? -0.8 : 0.1) }); helmet(p, 84, 57, 0.9, false); swordOn(p, 60, 56, 1); for (const x of [58, 90]) candle(p, x, 57);
    king(p, 40, 94, 1.65, { age: 'young', look: 0.7, left: [-8, -7], right: [8, -18] }); p.paint(limb(33, 78, 2.2, 25, 86, 2.8), S, { tone: 0.6, detail: (u, v) => ((Math.floor(u) + Math.floor(v)) % 3 ? 0.3 : -0.9) }); smith(p, 15, 95, 1.7, { look: 0.8, right: [6, -10] }); return p;
  },
  // 밧줄을 목에 건 스승과 맨발의 식구들
  afRope() {
    const p = hall({ tone: -0.7, rug: F }); person(p, 80, 84, 1.7, F, { skin: KIN, hat: Y, robe: true, look: -0.8, pose: 'fold' }); crown(p, 80, 84 - 23 * 1.7, 0.75, R); egas(p, 40, 94, 1.75, { look: 0.8, pose: 'down' }); cloth(p, 22, 93, 1.55, C, W, E, { look: 0.8 }); man(p, 8, 94, 1.15, W, { hat: L, look: 0.8, pose: 'down' }); man(p, 56, 95, 1.05, W, { hat: Y, look: 0.8, pose: 'down' });
    for (const [x, y, s] of [[40, 65, 1.2], [22, 66, 1], [8, 76, 0.8], [56, 79, 0.7]]) rope(p, [[x - 4 * s, y], [x, y + 3 * s], [x + 4 * s, y], [x + 5 * s, y + 9 * s]], s); return p;
  },
  // 짐수레 앞의 어머니
  afMother() {
    const p = dusk(); ridge(p, V, 48, 10, 5, -0.5); church(p, 16, 54, 0.6, -0.3); land(p, 54, V, -0.3); p.paint(curve([[40, 54], [50, 54], [86, 97], [30, 97]]), D, { tone: -0.1 }); cart(p, 74, 80, 1); coffer(p, 72, 72, 0.7); cloth(p, 34, 94, 1.75, F, W, L, { look: 0.8 }); crown(p, 34, 94 - 25.6 * 1.75, 0.6, R); king(p, 58, 95, 1.65, { age: 'young', look: -0.8, pose: 'down' }); helmet(p, 90, 94, 1.1); return p;
  },
  // 수도원의 안뜰 문과 원장
  afMonk() {
    const p = day(); church(p, 66, 58, 1.35); land(p, 58, V, 0); p.paint(shape([[60, 58], [72, 58], [82, 97], [34, 97]], { round: 0 }), D, { tone: 0.3 }); woods(p, [[8, 60, 1], [94, 62, 0.8]]); monk(p, 64, 92, 1.75, W, { look: -0.8, right: [5, -11], left: [-6, -14] }); king(p, 34, 94, 1.75, { age: 'young', look: 0.8, pose: 'down' }); smith(p, 12, 95, 1.65, { look: 0.8, pose: 'down' }); boltOn(p, 12, 78, 0.8, 0.6); return p;
  },
  // 편지 두 통과 빈 의자들
  afLetters() {
    const p = room({ night: true }); egas(p, 50, 78, 1.3, { look: -0.4, pose: 'fold' }); table(p, 50, 88, 56, 17); candle(p, 50, 71); sheet(p, 33, 69, 13, 10, D); sheet(p, 68, 69, 13, 10, C); p.paint(ellipse(33, 73, 1.6, 1.3), R, { tone: 1 }).paint(ellipse(68, 73, 1.6, 1.3), F, { tone: 1 }); clerk(p, 84, 94, 1.75, { look: -0.8, left: [-7, -14] }); king(p, 16, 94, 1.75, { age: 'young', look: 0.8, pose: 'down' }); return p;
  },
  // 벗어 놓은 투구와 긴 머리끈
  afWomen() {
    const p = gloom(); ridge(p, D, 48, 8, 3, -0.3); land(p, 50, D, -0.4); for (const [x, y, s, t] of [[24, 70, 1, 0.2], [44, 64, 0.7, 0], [70, 68, 0.9, 0.1], [88, 62, 0.6, 0]]) helmet(p, x, y, s, t > 0.05); rope(p, [[24, 72], [30, 76], [27, 82], [34, 86]], 0.8); p.paint(limb(66, 76, 0.7, 88, 71, 0.7), L, { tone: 0.8 }).paint(shape([[88, 69], [95, 69], [89, 73]], { round: 0.1 }), I, { tone: 1.1 });
    man(p, 52, 94, 1.75, V, { hat: B, look: -0.8, pose: 'down' }); king(p, 78, 95, 1.75, { bare: true, look: -0.8, pose: 'down' }); smith(p, 12, 96, 1.55, { look: 0.8 }); return p;
  },
  // 문밖에 처음 나온 원장과 풀린 밧줄
  afThousand() {
    const p = day(); church(p, 14, 54, 0.9); wall(p, 56, 9, { from: 34, tone: 0, towers: [[88, 9, 17]] }); land(p, 56, D, 0.1); for (let k = 0; k < 9; k += 1) man(p, 42 + k * 6.4, 70 + mod(k * 3, 4), 0.9, [C, D, V, H, A][k % 5], { hat: [B, L, C][k % 3], robe: k % 2 === 0, look: -0.6 }); rope(p, [[50, 78], [57, 82], [64, 78], [72, 83], [81, 79]], 1); monk(p, 24, 91, 1.75, W, { look: 0.8, pose: 'open' }); king(p, 54, 96, 1.65, { bare: true, look: -0.8, pose: 'down' }); helmet(p, 72, 95, 1); return p;
  },
  // 천막 안의 점심상
  afTent() {
    const p = day(1.1); ridge(p, V, 36, 9, 7, 0); land(p, 40, V, 0.1); tentsFar(p, [6, 90], 46, 0.7, F); tent(p, 48, 72, 2.6, C, null, K); p.paint(flat(26, 46, 44, 27), C, { tone: -0.5 }); table(p, 48, 90, 46, 15); loaf(p, 36, 74, 1); goblet(p, 44, 74.5, 1); goblet(p, 56, 74.5, 1); p.paint(ellipse(64, 74, 5, 1.8), E, { tone: 0.8 }).paint(curve([[60, 73], [62, 69], [67, 69], [69, 73]]), Y, { tone: 0.8 }).paint(limb(67, 71, 0.8, 72, 68, 0.8), C, { tone: 1 });
    king(p, 18, 94, 1.75, { bare: true, look: 0.8, right: [9, -15], left: [-4, -9] }); man(p, 80, 94, 1.75, F, { robe: true, hat: Y, beard: Y, look: -0.8, left: [-7, -13] }); crown(p, 80, 94 - 23 * 1.75, 0.75, R); return p;
  },
  // 저울 위의 금과 달걀
  afOunces() {
    const p = room(); table(p, 48, 92, 62, 18); p.paint(limb(48, 74, 1, 48, 48, 0.9), G, { tone: 0.8 }).paint(limb(34, 51, 0.8, 62, 49, 0.8), G, { tone: 1 }); for (const [x, y] of [[34, 51], [62, 49]]) { for (const d of [-5, 5]) p.paint(limb(x, y, 0.3, x + d, y + 13, 0.3), I, { tone: 0.6 }); p.paint(ellipse(x, y + 13.6, 6.4, 1.8), G, { tone: 1 }); } egg(p, 60, 60.4, 1.2); egg(p, 64.4, 60.6, 1.2); for (const x of [31, 34.4, 37.6]) p.paint(ellipse(x, 62.6, 1.7, 1.1), Q, { tone: 1.2 }); sheet(p, 74, 72, 11, 8, C); p.paint(ellipse(76, 75, 1.6, 1.3), R, { tone: 1 });
    clerk(p, 84, 94, 1.7, { look: -0.8, left: [-6, -12] }); king(p, 14, 94, 1.75, { look: 0.8, right: [8, -15], left: [-4, -9] }); return p;
  },
  // 별똥별과 숲속의 군사들
  afLie() {
    const p = starry(); wall(p, 50, 8, { from: 40, tone: -1.1, towers: [[50, 8, 14], [76, 8, 16]] }); p.paint(ellipse(77, 31, 1, 1.4), INK.dawn, { tone: 2.6 }).paint(limb(60, 6, 0.6, 34, 22, 1.2), INK.dawn, { tone: 2.6 }).paint(ellipse(33, 22.6, 2.2, 2), W, { tone: 2.4 }); land(p, 50, V, -1.1); woods(p, [[6, 62, 1.5], [22, 58, 1.1], [92, 64, 1.4]], 1); for (const [x, y] of [[62, 78], [74, 80], [86, 78]]) knight(p, x, y, 1.15, N, { look: -0.8, pose: 'down' }); ladder(p, 58, 95, 84, 88, 1.1, 0.4); king(p, 36, 94, 1.75, { look: 0.8, pose: 'open' }); man(p, 14, 95, 1.65, N, { hat: B, beard: B, look: 0.8, pose: 'fold' }); return p;
  },
  // 언덕 위의 약속과 빈자리가 남은 양피지
  afPact() {
    const p = day(); water(p, 40, 54, 0.3); for (const [x, s] of [[18, 0.3], [38, 0.24], [58, 0.3], [82, 0.26]]) barge(p, x, 47, s); wall(p, 41, 6, { from: 62, tone: -0.1, towers: [[70, 6, 12], [90, 6, 12]] }); hill(p, [[-6, 98], [-6, 60], [26, 52], [66, 53], [102, 62], [102, 98]], V, 0.1); p.paint(shape([[30, 62], [66, 60], [67, 82], [31, 84]], { round: 0.03 }), C, { tone: 0.9 }); for (let k = 0; k < 4; k += 1) p.line(L, 1, 34, 66 + k * 2.6, 62 - mod(k * 7, 9), 65.4 + k * 2.6, 0.7); p.paint(ellipse(38, 81, 1.8, 1.6), K, { tone: 1 }).paint(ellipse(58, 80, 1.8, 1.6), R, { tone: 1 });
    king(p, 16, 95, 1.75, { look: 0.8, pose: 'point' }); knight(p, 82, 95, 1.75, R, { look: -0.8, beard: Y, pose: 'fold' }); clerk(p, 49, 97, 1.1, { look: 0.4 }); return p;
  },
  // 성벽 위의 노인과 아래의 주교들
  afWall() {
    const p = day(1); wall(p, 62, 34, { from: 30, tone: 0.1, towers: [[40, 14, 42], [88, 14, 44]], gate: null }); moor(p, 64, 30, 1.15, W, { beard: W, look: -0.8, pose: 'open' }); moor(p, 78, 30, 0.95, M, { look: -0.8, pose: 'fold' }); p.paint(flat(48, 27, 34, 5), T, { tone: 0.6, detail: (x) => (mod(x, 7) < 2 ? -1 : 0.2) }); land(p, 62, D, 0.1); monk(p, 24, 93, 1.75, R, { beard: E, look: 0.8, pose: 'open' }); monk(p, 44, 95, 1.7, V, { beard: E, look: 0.8, pose: 'fold' }); king(p, 82, 96, 1.6, { look: -0.8, pose: 'down' }); return p;
  },
  // 세 개의 문으로 나가는 뒷모습들
  afFivedays() {
    const p = gloom(); wall(p, 46, 18, { tone: -0.1, towers: [[4, 9, 25], [33, 8, 25], [63, 8, 25], [93, 9, 25]] }); for (const g of [18, 48, 78]) p.paint(curve([[g - 6, 46], [g - 6, 38], [g, 32], [g + 6, 38], [g + 6, 46]]), B, { tone: 0 }); land(p, 46, D, -0.3); const inks = [M, C, D, A, H, V];
    for (let k = 0; k < 18; k += 1) { const g = [18, 48, 78][k % 3], r = Math.floor(k / 3); man(p, g + (k % 2 ? 3 : -2) - r * 1.4, 50 + r * 6, 0.62 + r * 0.12, inks[k % 6], { hat: [W, B, C][k % 3], robe: true, back: true, stride: 1 }); } king(p, 84, 95, 1.7, { look: -0.8, pose: 'down' }); knight(p, 62, 96, 1.55, K, { look: -0.8, pose: 'down' }); p.paint(limb(14, 93, 0.9, 30, 90, 0.9), L, { tone: 0.8 }).paint(ellipse(31, 90, 3, 3), D, { tone: 0.6 }); pot(p, 42, 95, 0.9, X); return p;
  },
  // 닫힌 수도원 문 앞의 왕비
  afQueen() {
    const p = day(); church(p, 48, 62, 1.7, 0.1); land(p, 62, V, 0.1); p.paint(ellipse(86, 74, 9, 3), A, { tone: 0.6 }).paint(ellipse(84, 73.6, 2.4, 0.8), Y, { tone: 1, edge: false }); monk(p, 48, 86, 1.7, W, { look: -0.6, pose: 'open' }); cloth(p, 22, 94, 1.75, A, C, Q, { look: 0.8 }); crown(p, 22, 94 - 25.6 * 1.75, 0.6, K); king(p, 76, 95, 1.75, { look: -0.8, pose: 'fold' }); return p;
  },
  // 비 오는 밤의 사다리
  afNight() {
    const p = starry(); p.paint(flat(0, 0, 97, 97), N, { tone: -0.4, edge: false }); wall(p, 66, 38, { from: 36, tone: -0.9, towers: [[88, 14, 48]] }); for (let k = 0; k < 46; k += 1) { const x = mod(k * 37, 97), y = mod(k * 53, 90); p.paint(limb(x, y, 0.25, x - 2, y + 6, 0.25), A, { tone: 1, edge: false }); } land(p, 66, V, -1.1); ladder(p, 44, 92, 58, 24, 1.3, 0.5); man(p, 53, 48, 1.1, B, { hat: B, back: true }); moor(p, 72, 27, 0.9, M, { look: 0.8, pose: 'down' });
    man(p, 24, 94, 1.75, B, { hat: B, beard: B, look: 0.8, pose: 'open' }); king(p, 78, 95, 1.7, { age: 'elder', look: -0.8, pose: 'fold' }); return p;
  },
  // 다 빠지지 않은 빗장
  afBolt() {
    const p = gloom(); wall(p, 74, 60, { tone: -0.2, towers: [[6, 16, 70], [90, 16, 70]] }); p.paint(curve([[20, 74], [20, 34], [48, 14], [76, 34], [76, 74]]), INK.far, { tone: 1 }); land(p, 62, D, -0.1); wall(p, 74, 60, { from: 78, tone: -0.2 }); door(p, 20, 78, 17, 48); door(p, 66, 78, 11, 44, -0.2); boltOn(p, 42, 58, 1.3); p.paint(ellipse(50, 58, 2, 2), I, { tone: 1.6 }); standing(p, 58, 72, 0.7, W, { saddle: K, mane: E }); smith(p, 14, 95, 1.7, { old: true, look: 0.8, pose: 'open' }); king(p, 52, 91, 1.6, { age: 'elder', sit: true, look: 0.8, pose: 'down' }); knight(p, 82, 95, 1.75, F, { look: -0.8, pose: 'open' }); return p;
  },
  // 김이 오르는 온천과 갑옷
  afBath() {
    const p = day(); ridge(p, V, 44, 14, 6, -0.2); house(p, 82, 52, 0.7); land(p, 52, V, 0); p.paint(ellipse(42, 78, 34, 12), T, { tone: 0.5 }).paint(ellipse(42, 77, 30, 9.4), A, { tone: 0.8 }); king(p, 36, 84, 1.6, { age: 'elder', wear: C, look: 0.8, pose: 'fold' }); p.paint(ellipse(36, 81, 15, 5), A, { tone: 0.8 }); for (const x of [18, 50, 62]) for (let k = 0; k < 3; k += 1) p.paint(limb(x + (k % 2) * 2, 66 - k * 7, 0.7, x + 2 - (k % 2) * 2, 61 - k * 7, 0.5), W, { tone: 1, edge: false }); smith(p, 82, 94, 1.7, { old: true, look: -0.8, pose: 'open' }); mailOn(p, 70, 82, 0.9); return p;
  },
  // 가라앉는 큰 배와 젖은 사람
  afSwimmer() {
    const p = starry(); moon(p, 78, 14, 5); water(p, 44, 74, -0.7); barge(p, 30, 44, 0.9); p.paint(shape([[4, 47], [56, 53], [52, 58], [6, 58]], { round: 0.2 }), A, { tone: -0.3 }); barge(p, 72, 42, 0.45); land(p, 73, D, -0.7); man(p, 52, 94, 1.75, C, { hat: B, skin: INK.tan, legs: C, look: 0.8, pose: 'fold' }); p.paint(curve([[43, 92], [44, 72], [49, 67], [55, 67], [61, 72], [62, 92]]), H, { tone: 0.5 }); smith(p, 28, 95, 1.65, { old: true, look: 0.8, right: [6, -13] }); clerk(p, 80, 95, 1.7, { look: -0.8, hat: E, left: [-6, -12] }); sheet(p, 71, 74, 7, 8, C); return p;
  },
  // 안쪽으로 열리는 문과 침대
  afLast() {
    const p = room({ night: true, hearth: true }); door(p, 6, 70, 17, 44, -0.3); boltOn(p, 16, 48, 0.8); bed(p, 34, 78, 50, K); recliner(p, 52, 80, 1.55, C, { hat: W }); candle(p, 88, 68); smith(p, 24, 95, 1.65, { old: true, look: 0.8, pose: 'down' }); man(p, 78, 95, 1.7, W, { hat: L, robe: true, look: -0.8, pose: 'down' }); crown(p, 62, 92, 0.8, K); return p;
  },
  // 오늘의 성벽과 광장
  afToday() {
    const p = day(1.1); sun(p, 16, 16, 5); hill(p, [[-6, 58], [14, 42], [44, 32], [74, 36], [102, 56]], V, 0); wall(p, 38, 7, { from: 24, to: 80, tone: 0.2, towers: [[28, 7, 13], [52, 7, 14], [76, 7, 13]], gate: 40 }); for (const [x, y, s] of [[10, 60, 0.9], [28, 56, 0.8], [46, 54, 0.8], [64, 55, 0.8], [84, 59, 0.9]]) house(p, x, y, s, 0.2); p.paint(flat(0, 60, 97, 37), T, { tone: 0.4, detail: (x, y) => (mod(x + Math.sin(y * 0.6) * 4, 12) < 5 ? -1.1 : 0.4) });
    cloth(p, 20, 92, 1.5, X, Q, B, { look: 0.8 }); man(p, 40, 94, 1.6, A, { hat: B, skin: INK.umber, legs: N, look: 0.8, pose: 'open' }); moor(p, 62, 93, 1.5, C, { look: -0.8 }); man(p, 78, 94, 1.1, R, { hat: L, look: -0.8, pose: 'raise' }); folded(p, 88, 92, 0.8); return p;
  },
};
