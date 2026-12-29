import { standing } from './beasts.js';
import { INK } from './palette.js';
import { person } from './people.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { banner, flakes, ridge } from './scene-parts.js';
import { loaf, reeds } from './scenes-belisarius.js';
import { bare, boy, cloth, coffer, crown, day, folded, helmet, hill, land, man, pale, snowland, tent, water } from './scenes-charlesbold.js';
import { sun, woods } from './scenes-hellas.js';
import { barge, candle, chapel, hall, room, table } from './scenes-jeanne.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { pot } from './scenes-jayavarman.js';
import { basket, moon } from './scenes-sundiata.js';
import { smoke } from './scenes-timur.js';

// 스테판 두샨 편의 배경. 갈리코 냇가, 프리슈티나의 높은 의자, 포도즙에 앓은 병사들, 말을 타고 가 버린 사람들, 라구사의 갤리선은 옛 책에 나온다.
// 성벽 돌을 세는 아이들과 종이배, 문만 남은 집은 게임용 각색이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const K = INK.nemanjic, P = INK.palaiologos, F = INK.asenid, X = INK.raska;
const W = INK.snow, C = INK.cream, D = INK.sand, G = INK.bronze, S = INK.steel, I = INK.iron, R = INK.rome, B = INK.black, L = INK.leather, V = INK.leaf, A = INK.water, Q = INK.yellow, E = INK.silver, N = INK.night, T = INK.stone, Y = INK.ginger;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 사람

const lifted = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
// 금빛 겉옷에 구슬 띠를 두른 왕. young이면 관이 없다
const king = (p, x, y, s, { young = false, crowned = !young, ...more } = {}) => {
  man(p, x, y, s, K, { robe: true, skin: INK.skin, hat: B, beard: young ? null : B, long: 1.8, ...more }); const v = lifted(y, s, more);
  p.paint(limb(x - 3 * s, v - 16 * s, 0.6 * s, x + 2.6 * s, v - 8 * s, 0.6 * s), R, { tone: 0.8 }).paint(limb(x + 3 * s, v - 16 * s, 0.6 * s, x - 2.6 * s, v - 8 * s, 0.6 * s), R, { tone: 0.8 });
  if (crowned) crown(p, x, v - 23 * s, 0.55 * s, R);
};
const old = (p, x, y, s, { crowned = true, ...more } = {}) => { man(p, x, y, s, X, { robe: true, skin: INK.skin, hat: E, beard: E, long: 2.4, ...more }); if (crowned) crown(p, x, lifted(y, s, more) - 23 * s, 0.5 * s, A); };
const queen = (p, x, y, s, more = {}) => { cloth(p, x, y, s, R, W, L, more); crown(p, x, y - 25 * s, 0.45 * s, V); };
const groom = (p, x, y, s, more = {}) => man(p, x, y, s, V, { hat: Y, ...more });
const clerk = (p, x, y, s, more = {}) => man(p, x, y, s, N, { robe: true, hat: L, ...more });
// 높은 모자를 쓴 동로마 사람
const greek = (p, x, y, s, { top = W, ...more } = {}) => { man(p, x, y, s, P, { robe: true, skin: INK.skin, hat: B, beard: B, long: 2, ...more }); const v = lifted(y, s, more); p.paint(shape([[x - 4.4 * s, v - 22 * s], [x - 4.8 * s, v - 28 * s], [x + 4.8 * s, v - 28 * s], [x + 4.4 * s, v - 22 * s]], { round: 0.25 }), top, { tone: 0.8 }).paint(limb(x - 5.4 * s, v - 22.2 * s, 0.7 * s, x + 5.4 * s, v - 22.2 * s, 0.7 * s), G, { tone: 1 }); };
const monk = (p, x, y, s, more = {}) => man(p, x, y, s, B, { robe: true, hat: B, beard: E, long: 3, ...more });
const guard = (p, x, y, s, ink = K, more = {}) => man(p, x, y, s, ink, { on: 'sallet', metal: S, spear: true, ...more });
const herb = (p, x, y, s, more = {}) => cloth(p, x, y, s, R, W, B, more);
const turk = (p, x, y, s, more = {}) => { person(p, x, y, s, V, { skin: INK.tan, hat: W, robe: true, ...more }); p.paint(ellipse(x, y - 24 * s, 5 * s, 2.8 * s), W, { tone: 0.8 }); };

// ---- 물건과 집

const chair = (p, x, y, s, ink = K) => { p.paint(flat(x - 6 * s, y - 26 * s, 12 * s, 17 * s), G, { tone: 0.6 }).paint(flat(x - 4.4 * s, y - 24 * s, 8.8 * s, 13 * s), ink, { tone: 0.6 }).paint(flat(x - 7 * s, y - 10 * s, 14 * s, 3 * s), G, { tone: 1 }); for (const d of [-6, 6]) p.paint(limb(x + d * s, y - 8 * s, 0.9 * s, x + d * s, y, 0.9 * s), G, { tone: 0.6 }).paint(ellipse(x + d * s, y - 27 * s, 1.4 * s, 1.4 * s), Q, { tone: 1.1 }); };
// 돌과 붉은 벽돌이 번갈아 놓인 성벽
const wall = (p, y, h, { from = -2, to = 98, tone = 0, towers = [], gate = null } = {}) => {
  const row = (u, v) => (mod(y - v, 9) < 2 ? -1.1 : mod(v - y, 4) === 0 || mod(u + mod((v - y) / 4, 2) * 4, 8) === 0 ? -0.6 : 0.2);
  p.paint(flat(from, y - h, to - from, h), D, { tone: tone + 0.1, detail: row }); for (let k = 7; k < h; k += 9) p.paint(flat(from, y - k - 1, to - from, 1.6), R, { tone: tone + 0.3 }); for (let x = from; x < to; x += 5) p.paint(flat(x, y - h - 2.4, 3, 2.8), D, { tone: tone + 0.4 });
  for (const [x, w, k] of towers) { p.paint(flat(x - w / 2, y - k, w, k), D, { tone: tone + 0.5, detail: row }); for (let q = 7; q < k; q += 9) p.paint(flat(x - w / 2, y - q - 1, w, 1.6), R, { tone: tone + 0.6 }); for (let q = x - w / 2; q < x + w / 2 - 1; q += 4) p.paint(flat(q, y - k - 2.4, 2.4, 2.8), D, { tone: tone + 0.7 }); p.paint(flat(x - 1, y - k + 5, 2, 4), B, { tone }); }
  if (gate !== null) p.paint(curve([[gate - 6, y], [gate - 6, y - h * 0.5], [gate, y - h * 0.82], [gate + 6, y - h * 0.5], [gate + 6, y]]), B, { tone: tone - 0.1 });
};
// 둥근 지붕의 교회
const domed = (p, x, y, s, tone = 0) => { p.paint(flat(x - 10 * s, y - 13 * s, 20 * s, 13 * s), D, { tone: tone + 0.4, detail: (u, v) => (mod(v, 4) === 0 ? -0.8 : 0.1) }).paint(flat(x - 4.4 * s, y - 21 * s, 8.8 * s, 9 * s), D, { tone: tone + 0.6 }).paint(curve([[x - 5.4 * s, y - 20 * s], [x - 4.6 * s, y - 25 * s], [x, y - 28 * s], [x + 4.6 * s, y - 25 * s], [x + 5.4 * s, y - 20 * s]]), R, { tone: tone + 0.4 }).paint(shape([[x - 11.4 * s, y - 12 * s], [x - 9 * s, y - 16 * s], [x + 9 * s, y - 16 * s], [x + 11.4 * s, y - 12 * s]], { round: 0.05 }), R, { tone: tone + 0.2 }).paint(limb(x, y - 28 * s, 0.5 * s, x, y - 34 * s, 0.5 * s), Q, { tone: 1 }).paint(limb(x - 2 * s, y - 31.6 * s, 0.5 * s, x + 2 * s, y - 31.6 * s, 0.5 * s), Q, { tone: 1 }).paint(curve([[x - 2.4 * s, y], [x - 2.4 * s, y - 5 * s], [x, y - 7.4 * s], [x + 2.4 * s, y - 5 * s], [x + 2.4 * s, y]]), B, { tone: tone - 0.1 }); };
const galley = (p, x, y, s, sail = null) => { p.paint(curve([[x - 25 * s, y - 9 * s], [x - 17 * s, y - 4 * s], [x + 17 * s, y - 4 * s], [x + 26 * s, y - 11 * s], [x + 19 * s, y + 3 * s], [x - 18 * s, y + 3 * s]]), L, { tone: 0.6, detail: (u, v) => (mod(v - y, 3) === 0 ? -0.8 : 0.1) }).paint(limb(x - 24 * s, y - 7 * s, 0.9 * s, x + 24 * s, y - 7 * s, 0.9 * s), R, { tone: 0.8 }).paint(limb(x - 4 * s, y - 5 * s, 0.9 * s, x - 4 * s, y - 38 * s, 0.8 * s), L, { tone: 0.8 }); if (sail) p.paint(shape([[x - 14 * s, y - 34 * s], [x + 12 * s, y - 38 * s], [x + 14 * s, y - 14 * s], [x - 11 * s, y - 13 * s]], { round: 0.2 }), sail, { tone: 0.8, detail: (u) => (mod(u - x, 7) === 0 ? -0.7 : 0.1) }); for (let k = -3; k <= 3; k += 1) p.paint(limb(x + k * 5 * s, y - 2 * s, 0.5 * s, x + (k * 5 - 4) * s, y + 7 * s, 0.5 * s), D, { tone: 0.7 }); };
const paperboat = (p, x, y, s) => p.paint(shape([[x - 6 * s, y - 3 * s], [x + 6 * s, y - 3 * s], [x + 3.4 * s, y], [x - 3.4 * s, y]], { round: 0 }), W, { tone: 0.6 }).paint(shape([[x - 3 * s, y - 3 * s], [x, y - 7.4 * s], [x + 3 * s, y - 3 * s]], { round: 0 }), W, { tone: 1.1 });
const bunch = (p, x, y, s) => { p.paint(ellipse(x + 1.6 * s, y - 9 * s, 3.4 * s, 2.2 * s), V, { tone: 0.8 }); for (const [a, b] of [[-3, -6.4], [0, -6.8], [3, -6.2], [-1.6, -3.6], [1.6, -3.6], [0, -0.8]]) p.paint(ellipse(x + a * s, y + b * s, 1.8 * s, 1.8 * s), P, { tone: 1 }); };
const vines = (p, y, tone = 0) => { for (let x = 3; x < 98; x += 11) { p.paint(limb(x, y, 0.7, x + 1, y - 10, 0.7), L, { tone: tone + 0.3 }).paint(ellipse(x + 1, y - 9, 5.4, 3.8), V, { tone: tone + 0.4, detail: (u, v) => (mod(u * 1.7 + v, 4) === 0 ? -0.8 : 0.3) }); bunch(p, x - 1, y - 2, 0.5); } };
const barrel = (p, x, y, s) => p.paint(curve([[x - 6 * s, y], [x - 7.6 * s, y - 7 * s], [x - 6 * s, y - 14 * s], [x + 6 * s, y - 14 * s], [x + 7.6 * s, y - 7 * s], [x + 6 * s, y]]), L, { tone: 0.7, detail: (u) => (mod(u - x, 4) === 0 ? -0.9 : 0.1) }).paint(limb(x - 7 * s, y - 4 * s, 0.6 * s, x + 7 * s, y - 4 * s, 0.6 * s), I, { tone: 0.6 }).paint(limb(x - 7 * s, y - 10 * s, 0.6 * s, x + 7 * s, y - 10 * s, 0.6 * s), I, { tone: 0.6 });
const flagOf = (p, ink, x, y, h) => banner(p, ink, x, y, h);
const crag = (p, x, y, s, tone = 0) => p.paint(curve([[x - 22 * s, y], [x - 16 * s, y - 16 * s], [x - 10 * s, y - 30 * s], [x + 6 * s, y - 33 * s], [x + 13 * s, y - 20 * s], [x + 22 * s, y]]), T, { tone, detail: (u, v) => (mod(u * 1.3 - v * 0.8, 9) === 0 ? -0.9 : 0.2) });
const steps = (p, list) => { for (const [x, y] of list) p.paint(ellipse(x, y, 1.6, 0.8), INK.water, { tone: 0.2, edge: false }); };

export const DUSAN = {
  // 붉은 벽돌 줄이 있는 큰 성벽 앞에서 돌을 세는 두 아이와 눈을 가린 아버지
  duExile() {
    const p = day(); water(p, 24, 74, 0.1); wall(p, 74, 40, { from: 26, towers: [[42, 16, 54], [86, 16, 54]], tone: 0.1 }); land(p, 74, D, 0.2);
    boy(p, 60, 93, 1.4, K, { hat: B, look: -0.8, right: [4, -17] }); boy(p, 78, 94, 1.35, V, { hat: Y, look: -0.8 }); old(p, 18, 94, 1.75, { crowned: false, look: -0.8, right: [5, -10] }); p.paint(limb(11.6, 57.4, 1.5, 24.4, 57.4, 1.5), W, { tone: 1 }); return p;
  },
  // 왕관이 귀까지 내려온 소년
  duCrowns() {
    const p = hall({ rug: K, glass: true }); chair(p, 30, 82, 1.35, X); old(p, 30, 88, 1.7, { sit: true, look: 0.8, right: [9, -12] }); king(p, 60, 94, 1.45, { young: true, look: -0.8 }); p.paint(curve([[52, 66], [51, 58], [56, 61], [60, 55], [64, 61], [69, 58], [68, 66]]), Q, { tone: 1 }).paint(ellipse(60, 63, 1.6, 1.6), R, { tone: 1 }); groom(p, 82, 94, 1.45, { look: -0.8, left: [-8, -17] }); candle(p, 10, 70); return p;
  },
  // 적의 임금 앞에서 우는 사람들. 빈 말과 내려진 깃발
  duMourners() {
    const p = dusk(); ridge(p, V, 44, 9, 5, -0.4); domed(p, 80, 47, 0.75, -0.2); land(p, 47, D, -0.2); standing(p, 52, 80, 1.35, W, { mane: E, saddle: F }); p.paint(limb(32, 74, 0.8, 70, 86, 0.8), L, { tone: 0.6 }).paint(shape([[58, 80], [76, 86], [72, 95], [56, 89]], { round: 0.1 }), F, { tone: 0.8 }); for (const [x, s] of [[12, 1.55], [28, 1.5]]) man(p, x, 95, s, F, { robe: true, hat: B, beard: B, pose: 'down', look: 0.8 }); old(p, 86, 95, 1.7, { look: -0.8, pose: 'fold' }); return p;
  },
  // 벽이 없는 집에 서 있는 문
  duFeud() {
    const p = pale(); ridge(p, V, 40, 8, 4, -0.2); water(p, 44, 54); land(p, 54, D, 0.1); for (const [x, y, w] of [[18, 80, 12], [34, 84, 9], [74, 84, 12], [88, 79, 9]]) p.paint(flat(x - w / 2, y - 6, w, 6), T, { tone: 0.3, detail: (u, v) => (mod(u + v * 1.4, 6) === 0 ? -0.8 : 0.1) }); p.paint(flat(42, 42, 22, 42), L, { tone: 0.5 }).paint(flat(45, 45, 16, 39), L, { tone: 1, detail: (x) => (mod(x, 5) === 0 ? -1 : 0.1) }).paint(ellipse(58, 66, 1.6, 1.6), Q, { tone: 1 }); smoke(p, 82, 62, 0.8, 0); king(p, 26, 95, 1.7, { young: true, look: 0.8, pose: 'fold' }); groom(p, 74, 95, 1.6, { look: -0.8, left: [-7, -16] }); return p;
  },
  // 바위 위의 성과 비어 있는 책장
  duZvecan() {
    const p = gloom(); moon(p, 20, 16, 5); crag(p, 66, 60, 1.15, -0.3); wall(p, 27, 9, { from: 52, to: 77, towers: [[55, 7, 15], [74, 7, 17]], tone: -0.2 }); p.paint(flat(64, 20, 2.2, 3), Q, { tone: 1.4 }); land(p, 60, N, 0.2); table(p, 46, 80, 26); folded(p, 48, 74, 2.1, 0); candle(p, 28, 76); clerk(p, 24, 95, 1.7, { look: 0.8, right: [8, -14] }); king(p, 78, 96, 1.75, { young: true, crowned: true, look: -0.8, pose: 'down' }); return p;
  },
  // 잔칫상 앞에 거꾸로 온 소식
  duHelena() {
    const p = hall({ rug: R }); table(p, 52, 72, 30); loaf(p, 40, 69, 3.4); pot(p, 54, 70, 0.8, G); loaf(p, 66, 69, 3); king(p, 36, 93, 1.75, { look: 0.8 }); queen(p, 58, 93, 1.7, { look: 0.8 }); man(p, 84, 95, 1.65, A, { hat: B, beard: B, look: -0.8, left: [-7, -15] }); folded(p, 72, 70, 1); coffer(p, 12, 94, 1); return p;
  },
  // 열쇠 꾸러미를 든 손님
  duSyrg() {
    const p = hall({ night: true, rug: K }); chair(p, 72, 84, 1.4); king(p, 72, 90, 1.7, { sit: true, look: -0.8 }); greek(p, 32, 95, 1.8, { top: R, look: 0.8, right: [9, -15] }); p.paint(ellipse(50, 66, 3.4, 3.4), G, { tone: 1 }).paint(ellipse(50, 66, 2, 2), N, { tone: 0.2 }); for (const [a, b] of [[47, 76], [50, 78], [53, 76]]) p.paint(limb(50, 69, 0.7, a, b, 0.7), G, { tone: 1.1 }).paint(limb(a, b, 0.6, a + 2, b, 0.6), G, { tone: 1.1 }); for (const [x, y] of [[8, 90], [14, 94], [10, 97]]) p.paint(ellipse(x, y, 2, 1), D, { tone: 0.2 }); return p;
  },
  // 냇가에 남은 말과 모자
  duGaliko() {
    const p = dusk(); wall(p, 38, 10, { from: 44, tone: -0.3, towers: [[52, 8, 17], [78, 8, 17]] }); land(p, 38, V, -0.3); water(p, 58, 74); reeds(p, 74, 5); land(p, 73, D, -0.1); standing(p, 76, 66, 1.1, B, { mane: B, saddle: P }); p.paint(shape([[46, 82], [47, 73], [58, 73], [59, 82]], { round: 0.25 }), R, { tone: 0.6 }).paint(limb(43, 82.4, 1, 62, 82.4, 1), G, { tone: 1 }); king(p, 28, 95, 1.75, { look: 0.8, pose: 'down' }); man(p, 86, 95, 1.6, K, { hat: B, beard: L, look: -0.8, pose: 'fold' }); return p;
  },
  // 삼백 명만 데리고 온 황제와 긴 잔칫상
  duGuests() {
    const p = day(); tent(p, 22, 52, 1, K, R); tent(p, 78, 52, 1, P, Q); land(p, 50, V, 0.1); table(p, 48, 74, 36); for (const x of [24, 38, 62]) loaf(p, x, 71, 3); pot(p, 50, 72, 0.9, Q); king(p, 30, 95, 1.75, { look: 0.8, right: [7, -16] }); greek(p, 58, 95, 1.75, { top: Q, look: -0.8, left: [-7, -17] }); crown(p, 58, 46, 0.5, R); greek(p, 84, 95, 1.6, { look: -0.8, pose: 'fold', beard: I }); return p;
  },
  // 더 높은 의자를 내주는 왕
  duPristina() {
    const p = hall({ rug: P, glass: true }); p.paint(flat(54, 74, 34, 8), T, { tone: 0.6 }); chair(p, 71, 76, 1.6, P); greek(p, 71, 78, 1.6, { sit: true, look: -0.8 }); chair(p, 24, 90, 1.15); king(p, 38, 95, 1.75, { look: 0.8, right: [9, -16] }); p.paint(limb(90, 60, 0.7, 90, 94, 0.7), L, { tone: 0.6 }); guard(p, 92, 95, 1.4, K, { look: -0.8 }); return p;
  },
  // 일어선 왕비
  duSpeech() {
    const p = hall({ rug: R }); for (const x of [8, 20, 32, 64, 76, 88]) man(p, x, 66, 0.95, [N, V, A, L, X, I][mod(x / 4, 6)], { robe: true, hat: x % 3 ? B : E, beard: x % 3 ? B : E, look: x < 48 ? 0.8 : -0.8, pose: 'fold' }); queen(p, 48, 92, 1.95, { look: 0, reach: [8, -18] }); king(p, 20, 97, 1.5, { look: 0.8, pose: 'fold' }); greek(p, 80, 97, 1.5, { look: -0.8, pose: 'down' }); return p;
  },
  // 포도밭 옆의 앓는 군대
  duMust() {
    const p = pale(); hill(p, [[-4, 48], [20, 38], [50, 42], [80, 36], [100, 46], [100, 54], [-4, 54]], V, 0); land(p, 50, D, 0.1); vines(p, 61); tent(p, 14, 80, 1.05, K, W); barrel(p, 84, 92, 1.3); barrel(p, 70, 95, 1); p.paint(ellipse(84, 74, 9.4, 2.2), P, { tone: 0.8 }); herb(p, 50, 95, 1.75, { look: -0.8, reach: [-8, -13] }); pot(p, 34, 95, 1.6, I); helmet(p, 58, 96, 1); man(p, 24, 96, 1.2, K, { hat: L, pose: 'down', sit: true, look: 0.8 }); return p;
  },
  // 산속의 수도원과 두고 간 갑옷
  duRelja() {
    const p = dusk(); ridge(p, N, 34, 14, 3, 0); woods(p, [[8, 56, 1.3], [24, 52, 1.1], [82, 52, 1.2], [94, 57, 1.4]], 0.3); domed(p, 52, 56, 1.15, -0.1); land(p, 55, V, -0.3); monk(p, 34, 94, 1.75, { look: 0.8, right: [6, -12] }); king(p, 66, 95, 1.75, { look: -0.8, pose: 'fold' }); helmet(p, 49, 92, 1.2); for (const d of [-1, 1]) p.paint(curve([[49 + d * 5, 84], [49 + d * 12, 77], [49 + d * 17, 78], [49 + d * 12, 83], [49 + d * 14, 86], [49 + d * 6, 89]]), W, { tone: 0.8 }); return p;
  },
  // 언덕 아래의 말을 타고 가 버리는 사람들
  duHorses() {
    const p = day(); hill(p, [[-6, 66], [4, 44], [26, 30], [44, 34], [58, 54], [66, 66]], V, 0); for (const [x, y] of [[24, 40], [36, 45], [46, 54]]) man(p, x, y, 0.6, K, { on: 'sallet', metal: S, pose: 'raise', look: 0.8 }); land(p, 64, D, 0.2); for (const [x, y, c] of [[66, 60, W], [82, 56, L], [92, 62, B]]) { turk(p, x, y - 5, 0.55, { look: 0.8 }); standing(p, x, y, 0.6, c, { saddle: K }); } man(p, 24, 95, 1.7, R, { on: 'sallet', metal: S, look: 0.8, pose: 'down' }); king(p, 62, 95, 1.75, { look: -0.8, pose: 'fold' }); p.paint(curve([[34, 94], [37, 88], [42, 92], [48, 91], [51, 87], [53, 95], [44, 98]]), L, { tone: 0.8 }); return p;
  },
  // 관을 씌우는 총대주교와 작은 왕
  duCrown() {
    const p = hall({ rug: R, glass: true }); king(p, 48, 92, 1.8, { crowned: false, look: 0, pose: 'fold' }); monk(p, 24, 94, 1.75, { look: 0.8, right: [10, -23] }); crown(p, 48, 49, 0.95, R); queen(p, 74, 94, 1.65, { look: -0.8 }); boy(p, 88, 95, 1.2, K, { hat: L, look: -0.8 }); crown(p, 88, 68, 0.6, A); for (const x of [6, 14]) candle(p, x, 86); return p;
  },
  // 바다 위의 산과 가마
  duAthos() {
    const p = day(); water(p, 34, 60, 0.1); p.paint(shape([[40, 58], [58, 24], [68, 8], [78, 28], [100, 58]], { round: 0.1 }), T, { tone: 0.3, detail: (x, y) => (mod(x * 1.2 - y, 9) === 0 ? -0.8 : 0.2) }); domed(p, 62, 58, 0.62); domed(p, 84, 56, 0.5); land(p, 58, V, 0.1); p.paint(flat(26, 60, 26, 22), R, { tone: 0.5 }).paint(flat(30, 63, 18, 15), N, { tone: 0.1 }).paint(shape([[23, 61], [39, 51], [55, 61]], { round: 0.05 }), Q, { tone: 0.8 }).paint(limb(12, 82, 1.1, 66, 82, 1.1), L, { tone: 0.8 }); cloth(p, 39, 81, 0.75, R, W, L, { look: 0.8 }); crown(p, 39, 61.5, 0.3, V); groom(p, 14, 95, 1.55, { look: 0.8, right: [2, -8] }); king(p, 64, 96, 1.6, { look: 0.8 }); monk(p, 86, 95, 1.65, { look: -0.8, pose: 'down' }); return p;
  },
  // 법전을 펼친 책상
  duLaw() {
    const p = hall({ rug: K }); table(p, 48, 76, 32); p.paint(shape([[30, 72], [46, 69], [48, 72], [50, 69], [66, 72], [66, 60], [50, 57], [48, 60], [46, 57], [30, 60]], { round: 0.03 }), C, { tone: 0.8, detail: (x, y) => (mod(y, 3) === 0 && Math.abs(x - 48) > 4 ? -1.4 : 0.2) }).paint(limb(36, 66, 0.6, 43, 65, 0.6), R, { tone: 1, edge: false }); clerk(p, 24, 95, 1.75, { look: 0.8, right: [7, -16] }); king(p, 72, 95, 1.8, { look: -0.8, left: [-7, -15] }); man(p, 92, 90, 1.3, T, { hat: I, beard: Y, look: -0.8, pose: 'fold' }); candle(p, 12, 74); return p;
  },
  // 배 네 척과 종이배 네 척
  duShips() {
    const p = day(); ridge(p, T, 34, 8, 4, 0.1); water(p, 36, 70); for (const [x, y] of [[16, 52], [40, 49], [64, 52], [86, 49]]) galley(p, x, y, 0.42, W); land(p, 69, D, 0.2); p.paint(ellipse(50, 87, 13, 4.6), A, { tone: 0.6 }); for (const [x, y] of [[43, 88], [50, 86], [57, 89], [52, 91]]) paperboat(p, x, y, 0.7); king(p, 26, 95, 1.75, { look: 0.8, pose: 'fold' }); man(p, 82, 95, 1.7, R, { robe: true, hat: L, look: -0.8, left: [-7, -14] }); folded(p, 69, 71, 1.1); return p;
  },
  // 바위 위의 성과 창가의 아이
  duBobovac() {
    const p = gloom(); crag(p, 50, 62, 1.5, 0); wall(p, 22, 9, { from: 33, to: 60, towers: [[36, 8, 16], [58, 8, 18]], tone: -0.1 }); p.paint(flat(45, 13, 4.4, 6), Q, { tone: 1.2 }).paint(ellipse(47.2, 17, 1.4, 1.4), INK.pale, { tone: 1 }).paint(ellipse(47.2, 15.8, 1.5, 0.9), Y, { tone: 0.8 }); woods(p, [[8, 62, 1.3], [90, 62, 1.3]], 0.2); land(p, 61, V, -0.4); smoke(p, 84, 46, 0.8, -0.3); king(p, 34, 95, 1.75, { look: 0.8, pose: 'fold' }); queen(p, 60, 95, 1.7, { look: -0.8, reach: [5, -20] }); man(p, 86, 96, 1.5, T, { hat: I, beard: Y, look: -0.8 }); return p;
  },
  // 바다 쪽 문으로 들어가는 갤리선
  duRagusa() {
    const p = day(); wall(p, 50, 22, { towers: [[14, 14, 34], [84, 14, 34]], gate: 50, tone: 0.3 }); for (const [x, y] of [[24, 25], [40, 23], [62, 24], [74, 25]]) p.paint(shape([[x - 5, y], [x, y - 4.6], [x + 5, y]], { round: 0 }), R, { tone: 0.8 }); for (const x of [28, 36, 64, 72]) p.paint(flat(x - 2, 28, 4, 11), [R, Q, A, V][mod(x, 4)], { tone: 0.8 }); water(p, 50, 97); galley(p, 50, 84, 1.35); king(p, 36, 79, 1.25, { look: 0.8, right: [5, -20] }); queen(p, 54, 79, 1.2, { look: 0.8 }); boy(p, 66, 79, 0.9, K, { hat: L, look: -0.8 }); crown(p, 66, 58.6, 0.4, A); return p;
  },
  // 마주 선 두 임금과 잠 못 든 밤의 등불
  duQuarrel() {
    const p = dusk(); wall(p, 46, 16, { towers: [[10, 12, 26], [48, 12, 26], [86, 12, 26]], tone: -0.3 }); moon(p, 70, 9, 4); land(p, 46, D, -0.4); for (const x of [6, 14, 22]) guard(p, x, 66, 0.75, K, { look: 0.8 }); for (const x of [74, 82, 90]) guard(p, x, 66, 0.75, P, { look: -0.8 }); king(p, 32, 95, 1.85, { look: 0.8, right: [8, -16] }); greek(p, 66, 95, 1.85, { look: -0.8, beard: I, pose: 'fold' }); crown(p, 66, 44, 0.5, R); folded(p, 49, 94, 1.3); return p;
  },
  // 눈길로 나간 사람들. 발자국과 담요
  duWinter() {
    const p = gloom(); wall(p, 46, 13, { from: 40, towers: [[52, 9, 22], [84, 9, 22]], gate: 68, tone: -0.3 }); smoke(p, 60, 28, 1.1, -0.3); smoke(p, 86, 26, 0.9, -0.3); snowland(p, 46); bare(p, 12, 62, 26); for (const [x, y, s, c] of [[62, 58, 0.55, D], [54, 63, 0.65, L], [45, 68, 0.72, V], [35, 74, 0.85, D]]) man(p, x, y, s, c, { robe: true, hat: L, look: -0.8, pose: 'down' }); steps(p, [[64, 64], [58, 69], [50, 75], [44, 79], [30, 84], [22, 88]]); herb(p, 62, 95, 1.7, { look: -0.8, reach: [-8, -12] }); p.paint(shape([[38, 84], [51, 80], [54, 87], [41, 92]], { round: 0.2 }), R, { tone: 0.6, detail: (x) => (mod(x, 5) === 0 ? 0.9 : -0.1) }); king(p, 86, 95, 1.7, { look: -0.8, pose: 'down' }); flakes(p); return p;
  },
  // 무너진 성벽과 물을 건너는 배
  duQuake() {
    const p = gloom(); ridge(p, N, 34, 6, 4, 0); water(p, 38, 62, -0.2); for (const [x, y] of [[18, 48], [40, 45], [62, 49]]) { barge(p, x, y, 0.55); p.paint(shape([[x - 4, y - 14], [x + 7, y - 9], [x - 4, y - 4]], { round: 0 }), W, { tone: 0.3 }); } land(p, 61, D, -0.4); wall(p, 74, 13, { from: 62, to: 98, towers: [[92, 10, 24]], tone: -0.2 }); for (const [x, y, r] of [[54, 74, 4], [60, 78, 5], [48, 79, 3], [70, 80, 4], [40, 77, 2.6]]) p.paint(ellipse(x, y, r, r * 0.8), D, { tone: 0.1 }); king(p, 26, 96, 1.7, { look: 0.8, pose: 'fold' }); man(p, 74, 96, 1.55, V, { hat: B, beard: B, look: -0.8, pose: 'down' }); return p;
  },
  // 두 통의 편지
  duLetters() {
    const p = hall({ rug: K, glass: true }); chair(p, 70, 84, 1.45); king(p, 70, 90, 1.75, { sit: true, look: -0.8, left: [-8, -13] }); clerk(p, 32, 95, 1.75, { look: 0.8, right: [8, -16] }); folded(p, 49, 68, 1.4); p.paint(ellipse(52, 72, 2.4, 2.4), Q, { tone: 1.1 }); man(p, 10, 92, 1.45, W, { robe: true, hat: L, look: 0.8, right: [6, -13] }); folded(p, 21, 74, 1.1); p.paint(ellipse(23, 77, 1.8, 1.8), R, { tone: 1 }); return p;
  },
  // 빈 의자와 돌 하나
  duLast() {
    const p = room({ night: true }); p.paint(flat(38, 8, 20, 22), N, { tone: 0.5 }); moon(p, 50, 16, 3.4); chair(p, 66, 90, 1.5); crown(p, 66, 76, 0.9, R); candle(p, 86, 80); groom(p, 34, 95, 1.7, { hat: E, beard: E, look: 0.8, pose: 'down' }); p.paint(flat(44, 88, 12, 7), D, { tone: 0.8, detail: (x, y) => (mod(x * 1.7 + y, 7) === 0 ? -0.7 : 0.2) }).paint(flat(44, 90.6, 12, 1.6), R, { tone: 0.6 }); folded(p, 14, 90, 1.1); return p;
  },
  // 멀리 보이는 성벽. 세다 만 금이 남아 있다
  duToday() {
    const p = dusk(); sun(p, 78, 22, 7); water(p, 34, 59, 0); wall(p, 58, 18, { from: 40, towers: [[48, 11, 28], [72, 11, 28], [94, 11, 28]], tone: -0.1 }); land(p, 58, V, -0.2); p.paint(curve([[8, 62], [30, 66], [44, 78], [38, 97], [16, 97], [30, 80], [22, 70], [6, 66]]), D, { tone: 0.1 }); p.paint(flat(58, 80, 24, 14), D, { tone: 0.6, detail: (x, y) => (mod(y, 5) === 0 || mod(x + mod(y / 5, 2) * 4, 9) === 0 ? -0.8 : 0.2) }); for (let k = 0; k < 9; k += 1) p.paint(limb(61 + k * 2, 83, 0.35, 61 + k * 2, 87, 0.35), I, { tone: 0.4, edge: false }); for (const [x, y] of [[50, 92], [88, 90], [92, 95]]) p.paint(ellipse(x, y - 4, 2.2, 1.8), Q, { tone: 1 }).paint(limb(x, y - 2, 0.4, x, y + 1, 0.4), V, { tone: 0.6 }); folded(p, 70, 78, 1.4); return p;
  },
};
