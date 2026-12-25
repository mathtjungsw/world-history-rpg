import { camel } from './beasts.js';
import { INK } from './palette.js';
import { kneeler, person, sleeper } from './people.js';
import { FULL, Pixels, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, starry, waves } from './scene-parts.js';
import { rushes } from './scenes-guanyiwu.js';
import { palm, sun } from './scenes-hellas.js';
import { chest, cypress, floor, folk, ground, hall, iran, iwan, pavilion, seat, sheet, steed, table, tentsFar, veiled, wall } from './scenes-shapur.js';
import { cushion, daylight, dusk, gloom, turban } from './scenes-suleiman.js';
import { adobe, carpet, dust, goblet, horseman, kettledrum, poplar, smoke, snowPeaks, soldier, stones, tray } from './scenes-timur.js';
import { moon } from './scenes-zhuyuanzhang.js';

// 아부 무슬림 편의 배경. 감옥, 그늘과 구름이라 부른 두 검은 깃발과 밤새 피운 봉화, 다친 포로를 고친 일, 칠천 명의 장부, 일흔 사람의 자리, 몸을 씻겠다는 핑계, 사마르칸트의 성벽, 순례길의 우물,
// 뜯어본 편지, 싸움을 보던 다락, 전리품을 세러 온 사람, 말아 놓은 양탄자, 옷 밑의 수의는 타바리의 역사에 나온다. 집과 옷, 얼굴은 게임용 각색이다. 죽이는 순간은 그리지 않고 앞뒤의 모습으로 그렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hair, V = INK.leaf, C = INK.cream, D = INK.sand, K = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, P = INK.water, J = INK.adobe;
const M = INK.abbasid, O = INK.umayyad, Q = INK.sogd, Z = INK.syria, A = INK.arab;
const mod = (n, by) => ((n % by) + by) % by;
const at = (x, y, s) => (dx, dy) => [x + dx * s, y + dy * s];
const down = (more, s) => (more.sit ? 6.4 * s : 0);
const waveLine = (u, v) => (mod(u + Math.sin(v * 0.6) * 1.2, 2) < 0.6 ? -0.9 : 0.3);

// ---- 사람

// 검은 옷과 검은 터번의 아바스 사람
const black = (p, x, y, s, { ink = M, cap = I, beard = B, ...more } = {}) => turban(p, x, y, s, ink, { cloth: M, cap, trim: E, beard, lift: more.sit ? 6.4 : 0, ...more });
// 아부 무슬림. 어깨까지 내린 긴 머리와 숱 많은 수염. boy 쿠파에서 일하던 젊은 날
function am(p, x, y, s, { boy = false, ...more } = {}) {
  const a = at(x, y + down(more, s), s);
  for (const d of [-1, 1]) p.paint(curve([a(d * 2, -24), a(d * 4.8, -22.6), a(d * 5.2, -18), a(d * 5.6, -13.4), a(d * 3.8, -12.6), a(d * 3, -18)]), B, { tone: 0.7, detail: waveLine });
  if (boy) person(p, x, y, s, D, { skin: T, robe: true, hat: B, ...more });
  else { black(p, x, y, s, { cap: N, long: 1.7, ...more }); if (!more.back) p.paint(ellipse(...a(0, -24.6), 0.9 * s, 1 * s), E, { tone: 1.3 }); }
}
const nasr = (p, x, y, s, more = {}) => turban(p, x, y, s, O, { cloth: W, cap: G, beard: W, long: 2.2, skin: F, lift: more.sit ? 6.4 : 0, ...more });
const white = (p, x, y, s, more = {}) => turban(p, x, y, s, O, { cloth: W, cap: O, beard: H, lift: more.sit ? 6.4 : 0, ...more });
const sogdian = (p, x, y, s, more = {}) => iran(p, x, y, s, Q, { cap: 'dome', cloth: Q, band: G, beard: L, hair: L, ...more });
const caliph = (p, x, y, s, more = {}) => turban(p, x, y, s, N, { cloth: M, cap: Y, trim: G, beard: I, long: 1.6, lift: more.sit ? 6.4 : 0, ...more });
const guard = (p, x, y, s, more = {}) => soldier(p, x, y, s, M, { metal: S, beard: B, plain: I, spear: true, ...more });
const healer = (p, x, y, s, more = {}) => veiled(p, x, y, s, C, M, more);
const desertMan = (p, x, y, s, { ink = D, cloth = C, ...more } = {}) => {
  person(p, x, y, s, ink, { skin: U, robe: true, hat: cloth, ...more }); const a = at(x, y + down(more, s), s); if (more.back) return;
  for (const d of [-1, 1]) p.paint(curve([a(d * 2.6, -25.4), a(d * 4.6, -22), a(d * 5.2, -14), a(d * 3.2, -13.6), a(d * 3.2, -20)]), cloth, { tone: 0.6 }); p.paint(limb(...a(-3.8, -23), 0.5 * s, ...a(3.8, -23), 0.5 * s), B, { tone: 0.8 });
};

// ---- 물건

// 긴 장대에 건 검은 깃발
function standard(p, x, y, h, s = 1, side = 1, tone = -0.7) {
  p.paint(limb(x, y, 0.9 * s, x, y - h, 0.8 * s), L, { tone: 0.8 }).paint(ellipse(x, y - h - 1.6 * s, 1.3 * s, 1.8 * s), E, { tone: 1.2 });
  const f = (dx, dy) => [x + side * dx * s, y - h + dy * s];
  p.paint(curve([f(0.4, 0.6), f(8, -1), f(16, 1.6), f(24, -0.4), f(21, 6), f(24, 12), f(15, 13.4), f(8, 11), f(0.4, 13)]), M, { tone, detail: (u, v) => (mod((u - x) * 0.9 + v * 0.3, 6 * s) < 1.2 * s ? -0.9 : 0.4) });
  for (const [dx, dy] of [[4, 5.4], [8, 4.6], [12, 5.8], [16, 6]]) p.paint(limb(...f(dx - 1.4, dy + 1), 0.45 * s, ...f(dx + 1.4, dy), 0.45 * s), E, { tone: 1.1, edge: false });
}
const book = (p, x, y, s = 1, ink = R) => { for (const d of [-1, 1]) p.paint(shape([[x, y - 3 * s], [x + d * 6 * s, y - 4.4 * s], [x + d * 6 * s, y + 2.6 * s], [x, y + 4 * s]], { round: 0.08 }), C, { tone: d < 0 ? 0.8 : 1.1, detail: (u, v) => (mod(v, 1.6) < 0.5 && Math.abs(u - x) > 1 * s && Math.abs(u - x) < 5 * s ? -1.6 : 0.2) }); p.paint(limb(x, y - 3 * s, 0.4 * s, x, y + 4 * s, 0.4 * s), ink, { tone: 0.6 }); };
const seal = (p, x, y, r, half = false) => p.paint(ellipse(x, y, r, r), R, { tone: 1, clip: half ? (u) => u < x : undefined }).paint(ellipse(x, y, r * 0.4, r * 0.4), G, { tone: 1.3, edge: false, clip: half ? (u) => u < x : undefined });
const coins = (p, x, y, r, n = 8) => { for (let k = 0; k < n; k += 1) p.paint(ellipse(x + (noise(k, 3, 5) - 0.5) * r * 2, y - noise(k, 7, 2) * r * 0.5, 1.5, 1.1), E, { tone: 0.8 + (k % 3) * 0.3 }); };
const jar = (p, x, y, s, ink = P) => p.paint(curve([[x - 3 * s, y], [x - 4.4 * s, y - 5 * s], [x - 1.8 * s, y - 9 * s], [x - 2 * s, y - 11.6 * s], [x + 2 * s, y - 11.6 * s], [x + 1.8 * s, y - 9 * s], [x + 4.4 * s, y - 5 * s], [x + 3 * s, y]]), ink, { tone: 0.6, detail: (u, v) => (mod(v - y, 4 * s) < 0.7 * s ? 1 : 0) });
const lamp = (p, x, y, s = 1) => { p.paint(curve([[x - 4 * s, y - 2 * s], [x + 5.4 * s, y - 3 * s], [x + 3 * s, y], [x - 3 * s, y]]), G, { tone: 0.9 }); flame(p, x + 4.6 * s, y - 2.6 * s, 0.32 * s); };
const bars = (p, x, y, w, h) => { p.paint(flat(x, y, w, h), INK.dawn, { tone: 1.4 }); for (let k = 1; k < 5; k += 1) p.paint(limb(x + (w * k) / 5, y, 0.8, x + (w * k) / 5, y + h, 0.8), I, { tone: 0.8 }); p.paint(limb(x, y + h / 2, 0.7, x + w, y + h / 2, 0.7), I, { tone: 0.9 }); for (const v of [y - 1.4, y + h]) p.paint(flat(x - 1.6, v, w + 3.2, 1.6), K, { tone: 0.8 }); };
// 새겨 만든 안장
const saddle = (p, x, y, s) => { p.paint(curve([[x - 8 * s, y], [x - 7 * s, y - 9 * s], [x - 4 * s, y - 10 * s], [x - 2 * s, y - 5 * s], [x + 3 * s, y - 5 * s], [x + 6 * s, y - 11 * s], [x + 8 * s, y - 9 * s], [x + 8 * s, y]]), L, { tone: 0.9 }).paint(curve([[x - 5 * s, y - 4 * s], [x + 5 * s, y - 4 * s], [x + 4 * s, y + 3 * s], [x - 4 * s, y + 3 * s]]), R, { tone: 0.6 }).paint(limb(x, y + 2 * s, 0.4 * s, x, y + 5 * s, 0.4 * s), L, { tone: 0.6 }).paint(ellipse(x, y + 7 * s, 2.2 * s, 2.4 * s), S, { tone: 1 }).paint(ellipse(x, y + 7.4 * s, 1.1 * s, 1.2 * s), L, { tone: 0 }); };
// 땅에 앉은 사람들의 뒷모습
const backs = (p, y, s, inks, from = 8, step = 13) => inks.forEach((ink, i) => { const x = from + i * step; p.paint(curve([[x - 5.4 * s, y + 3 * s], [x - 4.6 * s, y - 6 * s], [x, y - 8.4 * s], [x + 4.6 * s, y - 6 * s], [x + 5.4 * s, y + 3 * s]]), ink, { tone: 0.3 + (i % 2) * 0.3 }).paint(ellipse(x, y - 11 * s, 3.4 * s, 3.6 * s), T, { tone: 0.3 }).paint(ellipse(x, y - 12.6 * s, 4.6 * s, 3 * s), i % 3 ? M : ink, { tone: 0.8, detail: (u, v) => (mod(u + v, 3 * s) < 0.7 * s ? -0.8 : 0.2) }); });
const rolled = (p, x, y, s) => { p.paint(limb(x - 17 * s, y, 5 * s, x + 17 * s, y - 1.6 * s, 5 * s), R, { tone: 0.5, detail: (u, v) => (mod(u - x + (v - y) * 0.8, 8 * s) < 1.6 * s ? 1 : mod(u - x, 4 * s) < 0.6 * s ? -0.8 : 0) }); p.paint(ellipse(x + 18 * s, y - 1.6 * s, 3 * s, 4.8 * s), G, { tone: 0.6 }).paint(ellipse(x + 18 * s, y - 1.6 * s, 1.9 * s, 3.2 * s), R, { tone: 0.7 }).paint(ellipse(x + 18 * s, y - 1.6 * s, 0.9 * s, 1.5 * s), G, { tone: 0.8 }); for (let k = -4; k <= 4; k += 1) p.paint(limb(x - 21.4 * s, y + k * s, 0.4 * s, x - 24 * s, y + k * 1.2 * s, 0.4 * s), C, { tone: 0.8 }); };
const well = (p, x, y, s) => { p.paint(ellipse(x, y - 6 * s, 10 * s, 3.4 * s), K, { tone: 0.9 }).paint(ellipse(x, y - 6 * s, 7.4 * s, 2.2 * s), P, { tone: 0.2 }).paint(curve([[x - 10 * s, y - 6 * s], [x - 6 * s, y - 3.4 * s], [x, y - 2.6 * s], [x + 6 * s, y - 3.4 * s], [x + 10 * s, y - 6 * s], [x + 9.6 * s, y], [x, y + 3 * s], [x - 9.6 * s, y]]), K, { tone: 0.4, detail: (u, v) => (mod(u + Math.floor(v / (2.4 * s)) * 2, 5 * s) < 0.6 * s || mod(v, 2.4 * s) < 0.5 * s ? -0.9 : 0.2) }); for (const d of [-1, 1]) p.paint(limb(x + d * 9 * s, y - 4 * s, 0.9 * s, x + d * 6 * s, y - 24 * s, 0.8 * s), L, { tone: 0.7 }); p.paint(limb(x - 7.4 * s, y - 22 * s, 0.9 * s, x + 7.4 * s, y - 22 * s, 0.9 * s), L, { tone: 0.9 }).line(C, 2, x, y - 22 * s, x, y - 13 * s, 0.6).paint(curve([[x - 2.6 * s, y - 13 * s], [x + 2.6 * s, y - 13 * s], [x + 2 * s, y - 8.6 * s], [x - 2 * s, y - 8.6 * s]]), L, { tone: 0.8 }); };
// 싸움을 바라보던 나무 다락
function platform(p, x, y, s) {
  for (const [a, b] of [[-14, -11], [14, 11]]) p.paint(limb(x + a * s, y, 1.3 * s, x + b * s, y - 34 * s, 1.1 * s), L, { tone: 0.7 });
  for (const dy of [0, -16]) p.paint(limb(x - 13 * s, y + dy * s, 0.8 * s, x + 12 * s, y + (dy - 15) * s, 0.8 * s), L, { tone: 0.4 }).paint(limb(x + 13 * s, y + dy * s, 0.8 * s, x - 12 * s, y + (dy - 15) * s, 0.8 * s), L, { tone: 0.5 });
  p.paint(flat(x - 16 * s, y - 36 * s, 32 * s, 3.4 * s), L, { tone: 0.9, detail: (u) => (mod(u - x, 4 * s) < 0.6 * s ? -1 : 0.2) });
  for (const d of [-1, 1]) p.paint(limb(x + d * 15 * s, y - 36 * s, 0.9 * s, x + d * 15 * s, y - 72 * s, 0.8 * s), L, { tone: 0.8 });
}
const canopy = (p, x, y, s) => p.paint(curve([[x - 18 * s, y], [x - 12 * s, y - 7 * s], [x, y - 10 * s], [x + 12 * s, y - 7 * s], [x + 18 * s, y], [x + 9 * s, y + 2 * s], [x, y], [x - 9 * s, y + 2 * s]]), M, { tone: 0.8, detail: (u) => (mod(u - x, 6 * s) < 0.9 * s ? 1 : 0) });
const dune = (p, base, h, seed, tone = 0) => ridge(p, D, base, h, seed, tone);
const stars = (p, seed, top = 40) => { for (let k = 0; k < 26; k += 1) p.dot(W, 4, noise(k, 2, seed) * 96, noise(k, 9, seed) * top, 1, 1); };
const mud = (p, y, h, more = {}) => wall(p, y, h, { ink: J, tone: 0.2, ...more });

export const ABUMUSLIM = {
  // 쿠파의 감옥. 안장을 메고 온 젊은이와 갇힌 사람들
  amPrison() {
    const p = new Pixels(); p.paint(FULL, K, { tone: -0.9, detail: (x, y) => 1.4 - Math.hypot(x - 28, y - 30) / 34 + (mod(x + Math.floor(y / 8) * 6, 14) < 0.9 || mod(y, 8) < 0.9 ? -0.8 : 0) }); bars(p, 16, 12, 24, 18); floor(p, 66, L, -0.6, 28);
    for (const [x, y] of [[62, 62], [90, 64]]) black(p, x, y + 4, 1.15, { ink: V, sit: true, cap: V, look: -0.8 }); p.paint(flat(54, 66, 42, 4), L, { tone: 0.4 });
    am(p, 26, 91, 2.05, { boy: true, look: 0.8, left: [-5, -9], right: [6.4, -12] }); saddle(p, 45, 78, 0.95); person(p, 73, 88, 1.9, INK.hide, { skin: T, robe: true, sit: true, hat: I, look: -0.8, left: [-6, -12] });
    for (let k = 0; k < 7; k += 1) p.paint(ellipse(82 + k * 2.4, 91 + Math.sin(k) * 1.4, 1.8, 1.3), I, { tone: 1 }).paint(ellipse(82 + k * 2.4, 91 + Math.sin(k) * 1.4, 0.8, 0.5), B, { tone: 0.2 });
    return p;
  },
  // 온 땅의 바위라 부른 이맘
  amImam() {
    const p = hall(42, 40, { tone: 0.4, rug: V, stucco: false, ink: C, drape: V }); jar(p, 88, 82, 1.1); lamp(p, 12, 78, 1); cushion(p, 64, 87, 19, V);
    turban(p, 64, 80, 1.9, V, { cloth: W, cap: V, beard: E, long: 2, sit: true, lift: 6.4, skin: F, look: -0.8, left: [-7.4, -13], right: [5.4, -9] }); book(p, 84, 91, 1.1);
    am(p, 28, 91, 2.05, { boy: true, look: 0.8, pose: 'fold' });
    return p;
  },
  // 길을 되돌려 보내는 늙은 우두머리와 달려오는 말
  amReturn() {
    const p = dusk(); sun(p, 16, 26, 6); ridge(p, INK.far, 48, 12, 4, 0); ground(p, 48, J, 0.1); p.paint(curve([[30, 52], [38, 52], [66, 74], [80, 98], [34, 98], [40, 76]]), D, { tone: 0.6 });
    adobe(p, 78, 60, 1.1, 0.2); poplar(p, 92, 62, 26); dust(p, [[40, 55, 5], [34, 57, 4]], 0.4); horseman(p, 47, 56, 0.6, M, { metal: M, run: true });
    am(p, 25, 92, 2.0, { look: -0.8, left: [-5.6, -9], right: [5, -9] }); p.paint(curve([[33, 68], [41, 66], [43, 74], [34, 77]]), L, { tone: 0.7 });
    black(p, 73, 91, 1.95, { beard: W, long: 2, look: 0.8, left: [-8.4, -15.4], right: [4.6, -9] });
    return p;
  },
  // 밤. 봉화와 두 검은 깃발
  amBanner() {
    const p = starry(); ridge(p, N, 52, 10, 3, 0); for (const [x, y] of [[10, 49], [28, 46], [87, 48]]) { flame(p, x, y, 0.42); } ground(p, 54, L, -0.7);
    standard(p, 22, 74, 62, 1.15, 1, -0.3); standard(p, 74, 74, 57, 1.1, -1, -0.5); fire(p, 48, 88, 0.95);
    backs(p, 97, 1.05, [M, D, M, C, M, L, M], 6, 14); am(p, 21, 86, 1.7, { look: 0.8, right: [7, -17], left: [-5, -9] }); person(p, 76, 86, 1.6, M, { skin: INK.skin, hat: L, look: -0.8, left: [-7, -16], right: [5, -10] }); p.paint(limb(64.8, 61, 0.8, 61, 52, 0.8), L, { tone: 0.8 }); flame(p, 61, 53, 0.42);
    return p;
  },
  // 다친 적장의 붕대를 가는 의원
  amHealed() {
    const p = pavilion(I, { floorInk: L, open: INK.dawn }); lamp(p, 12, 76, 1.1); sleeper(p, 49, 78, 8, { skin: U, hat: C, side: 1, beard: B }); p.paint(curve([[31, 91], [33, 80], [56, 78], [86, 82], [91, 91]]), O, { tone: 0.4, detail: waveLine });
    healer(p, 27, 91, 1.75, { look: 0.8, reach: [7.6, -10.6] }); p.paint(limb(40, 72, 1.2, 56, 74, 1.2), C, { tone: 1.2 });
    am(p, 77, 80, 1.7, { look: -0.8, pose: 'fold' }); jar(p, 9, 94, 0.9); p.paint(ellipse(20, 94, 6, 2.2), G, { tone: 0.8 }).paint(ellipse(20, 93.4, 4.6, 1.4), P, { tone: 0.6 }); p.paint(curve([[62, 95], [66, 91], [74, 92], [73, 96]]), C, { tone: 0.8 });
    return p;
  },
  // 지키는 사람 없는 천막에 찾아온 젊은 학자들
  amScholars() {
    const p = pavilion(M, { floorInk: J, open: INK.far }); carpet(p, 78, 36, R); cushion(p, 74, 86, 18, G); am(p, 74, 79, 1.85, { sit: true, look: -0.8, left: [-6.4, -13], right: [5, -9] });
    for (const [x, y, s, ink] of [[12, 84, 1.5, C], [27, 82, 1.4, D]]) turban(p, x, y, s, ink, { cloth: W, cap: C, look: 0.8, pose: 'fold' }); turban(p, 41, 92, 1.85, W, { cloth: W, cap: C, skin: INK.skin, look: 0.8, right: [5.6, -14], left: [-4.4, -9] }); book(p, 34.6, 77, 0.8);
    p.paint(ellipse(57, 93, 7, 2.2), G, { tone: 0.9 }); for (const x of [53, 58, 62]) p.paint(ellipse(x, 91, 1.8, 1.6), P, { tone: 1 });
    return p;
  },
  // 참호와 칠천 명의 장부
  amTrench() {
    const p = daylight(); sun(p, 82, 12, 5); ridge(p, INK.far, 42, 8, 6, 0.2); ground(p, 42, J, 0.3); for (const [x, s] of [[14, 0.8], [36, 0.7], [84, 0.8]]) adobe(p, x, 50, s, 0.2); poplar(p, 60, 50, 22); poplar(p, 66, 50, 18);
    p.paint(curve([[-2, 58], [40, 55], [98, 60], [98, 72], [44, 66], [-2, 69]]), L, { tone: -0.5, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.6 }).paint(curve([[-2, 55], [40, 52], [98, 57], [98, 60], [40, 56], [-2, 59]]), J, { tone: 0.8 });
    for (const [x, y] of [[33, 64], [47, 65], [94, 68]]) { person(p, x, y, 0.85, D, { skin: T, hat: M, robe: false, look: 0.8, right: [6, -14] }); p.paint(limb(x + 5, y - 13, 0.5, x + 8, y - 22, 0.5), L, { tone: 0.8 }).paint(ellipse(x + 8.4, y - 23, 1.6, 2), I, { tone: 0.8 }); }
    table(p, 66, 93, 28, 11); black(p, 77, 85, 1.75, { ink: I, beard: L, long: 0.3, skin: F, look: -0.8, left: [-6.6, -10.4], right: [4, -10] }); table(p, 66, 93, 28, 11); book(p, 63, 79, 1.15, L); coins(p, 74, 81.4, 3.4);
    am(p, 16, 93, 1.95, { look: 0.8, pose: 'fold' }); person(p, 42, 94, 1.4, D, { skin: U, robe: true, hat: C, look: 0.8, right: [5.4, -12] });
    return p;
  },
  // 일흔 사람 앞에 선 두 편의 사절
  amSeventy() {
    const p = hall(48, 36, { tone: 0.2, rug: I, stucco: false, ink: J }); for (let r = 0; r < 3; r += 1) for (let k = 0; k < 8 - r; k += 1) { const x = 8 + r * 5 + k * 11.4, y = 53 + r * 8; if (Math.abs(x - 54) > 9 + r * 2) black(p, x, y + 2, 0.72, { sit: true, beard: k % 3 ? B : W, look: x < 48 ? 0.8 : -0.8 }); }
    am(p, 54, 60, 1.4, { sit: true, look: 0, pose: 'rest' }); white(p, 13, 92, 1.85, { look: 0.8, left: [-5, -9], right: [6.6, -14.6] }); desertMan(p, 83, 92, 1.8, { ink: A, cloth: A, look: -0.8, pose: 'fold' }); black(p, 36, 94, 1.6, { beard: W, long: 2, look: -0.8, left: [-6, -14] });
    return p;
  },
  // 빈 대야와 열린 뒷문
  amAblution() {
    const p = hall(26, 40, { tone: 0.2, night: true, rug: O, drape: O, stucco: false }); p.paint(flat(66, 18, 24, 48), N, { tone: 0.6 }); for (const [x, y] of [[71, 24], [82, 28], [76, 36], [86, 40]]) p.dot(W, 4, x, y, 1, 1); moon(p, 81, 24, 3.4); p.paint(flat(63, 16, 3.4, 51), L, { tone: 0.7 }).paint(flat(90, 16, 3.4, 51), L, { tone: 0.7 }).paint(flat(63, 14, 30.4, 3.4), L, { tone: 0.9 });
    ridge(p, N, 62, 4, 5, -0.6); floor(p, 65, N, -0.4, 26); lamp(p, 8, 77, 1.1); nasr(p, 78, 84, 1.85, { look: -0.8, left: [-5.6, -14.6], right: [5, -11] });
    p.paint(ellipse(48, 90, 11, 3.6), G, { tone: 0.7 }).paint(ellipse(48, 89, 8.8, 2.4), P, { tone: 0.8 }); jar(p, 62, 94, 0.9, G); p.paint(curve([[34, 82], [40, 80], [42, 92], [35, 93]]), W, { tone: 0.8, detail: waveLine }); black(p, 22, 92, 1.95, { ink: I, look: 0.8, right: [5.6, -15.4], left: [-3, -9] });
    return p;
  },
  // 메르브의 궁에서 서약하는 군사들
  amOath() {
    const p = daylight(); iwan(p, 48, 62, 1.35, { ink: J, tone: 0.3, dark: N }); ground(p, 60, D, 0.2); carpet(p, 62, 26, R); standard(p, 11, 74, 58, 1, 1); standard(p, 85, 74, 56, 1, -1);
    am(p, 48, 70, 1.65, { sit: true, look: 0, pose: 'rest' }); turban(p, 74, 85, 1.7, M, { cloth: M, cap: V, beard: E, long: 1.8, look: -0.8, left: [-4.4, -12], right: [3, -12] }); book(p, 73, 65, 0.95, V);
    for (const [x, y] of [[14, 94], [30, 96], [46, 95], [62, 97]]) kneeler(p, x, y, 1.45, x % 4 ? M : I, { side: 1, hat: M, skin: T });
    return p;
  },
  // 달아나는 길의 꺼져 가는 불씨와 시를 쓰는 늙은 총독
  amAshes() {
    const p = gloom(); snowPeaks(p, 42, 5); ridge(p, N, 54, 9, 8, -0.2); ground(p, 56, L, -0.4); steed(p, 80, 72, 1.0, INK.horse); steed(p, 62, 70, 0.9, INK.leather);
    for (let k = 0; k < 12; k += 1) p.paint(ellipse(39 + (k % 6) * 3.6, 88 + Math.floor(k / 6) * 3, 2.6, 1.6), I, { tone: (k % 3) * 0.5 - 0.4 }); for (const [x, y] of [[43, 87], [49, 89], [54, 87]]) p.paint(ellipse(x, y, 1.6, 1.1), R, { tone: 1.6 }).paint(ellipse(x, y, 0.7, 0.5), Y, { tone: 1.4, edge: false }); smoke(p, 50, 82, 0.7);
    nasr(p, 24, 84, 1.95, { sit: true, look: 0.8, left: [-2, -10], right: [6, -11] }); sheet(p, 34, 78, 10, 9); p.paint(limb(37, 77, 0.6, 41, 66, 0.6), D, { tone: 1 }); white(p, 77, 92, 1.75, { look: -0.8, left: [-6.4, -11], right: [4, -9] }); jar(p, 63, 80, 0.65);
    return p;
  },
  // 줄을 그은 이름들
  amLedger() {
    const p = hall(50, 56, { tone: -0.5, night: true, stucco: false, ink: J }); table(p, 50, 92, 46, 13); p.paint(flat(27, 77, 46, 4), L, { tone: 0.8 });
    am(p, 22, 91, 2.05, { look: 0.8, pose: 'fold' }); black(p, 80, 91, 1.85, { ink: I, beard: L, long: 0.4, skin: F, look: -0.8, left: [-7, -13], right: [4, -9] });
    p.paint(limb(50, 80, 1.1, 50, 61, 0.9), G, { tone: 0.8 }); for (const d of [-1, 1]) p.paint(shape([[50, 66], [50 + d * 15, 62], [50 + d * 15, 76], [50, 80]], { round: 0.05 }), C, { tone: d < 0 ? 0.9 : 1.2 }); for (const d of [-1, 1]) for (let k = 0; k < 5; k += 1) { const y = 66.6 + k * 2.4; p.line(L, 0, 50 + d * 3, y + 0.2 - 0.6, 50 + d * 13, y - 3 + 0.8, 0.8); if ((k + (d > 0 ? 1 : 0)) % 5 !== 2) p.line(R, 3, 50 + d * 2.4, y - 0.8, 50 + d * 13.6, y - 2.6, 0.6); }
    lamp(p, 50, 61, 1.2);
    return p;
  },
  // 사마르칸트의 성벽을 쌓는 사람들과 낙타의 짐
  amSamarkand() {
    const p = daylight(); sun(p, 14, 14, 5); snowPeaks(p, 36, 7); mud(p, 62, 28, { towers: [16, 48, 82], gate: 33 }); ground(p, 60, J, 0.2); for (const x of [58, 72]) p.paint(limb(x, 62, 0.8, x, 28, 0.8), L, { tone: 0.8 }); for (const y of [36, 48]) p.paint(limb(55, y, 0.9, 76, y, 0.9), L, { tone: 1 }); for (const [x, y] of [[61, 36], [69, 48]]) person(p, x, y, 0.62, D, { skin: T, hat: Q, robe: false });
    camel(p, 40, 72, 0.8, { load: Q, humps: 2 }); stones(p, 88, 72, 9, 8, 4, J);
    for (const [x, y, ink] of [[45, 95, P], [54, 96, W], [37, 96, C]]) jar(p, x, y, 0.95, ink); am(p, 20, 92, 2.0, { look: 0.8, right: [6.4, -16], left: [-4, -9] }); turban(p, 74, 92, 1.95, Q, { cloth: M, cap: G, beard: B, long: 1.4, look: -0.8, left: [-5.6, -10], right: [5, -9] });
    return p;
  },
  // 소매 속의 칼과 나루의 바람
  amSiba() {
    const p = dusk(); sun(p, 82, 22, 6); waves(p, P, 44, 0); ridge(p, N, 45, 5, 6, 0); p.paint(curve([[64, 53], [92, 52], [88, 60], [68, 60]]), L, { tone: 0.4 }).paint(limb(78, 54, 0.6, 78, 34, 0.6), L, { tone: 0.7 }).paint(shape([[79, 35], [90, 48], [79, 50]], { round: 0.1 }), C, { tone: 0.8 }); ground(p, 66, D, 0); rushes(p, 90, 82, 9, V, 1); rushes(p, 6, 74, 7, V, 0.9);
    am(p, 66, 92, 2.05, { look: -0.8, left: [-4, -10], right: [5.4, -9] }); black(p, 32, 92, 1.95, { cap: R, long: 0.4, skin: F, look: 0.8, left: [-2.4, -11], right: [4.4, -11] });
    p.paint(limb(40, 71, 0.8, 47, 66, 0.5), S, { tone: 1.6 }).paint(limb(38.6, 69.6, 0.8, 41.4, 73, 0.8), G, { tone: 1.2 }); p.paint(curve([[46, 92], [48, 86], [56, 85], [58, 91]]), C, { tone: 0.8 }); seal(p, 52, 90, 1.8);
    return p;
  },
  // 잠그지 않는 손님방의 문
  amBarkath() {
    const p = hall(24, 54, { tone: -0.2, night: true, ink: Q, drape: Q, stucco: false }); p.paint(flat(66, 22, 22, 46), B, { tone: 0.2 }).paint(shape([[88, 22], [96, 18], [96, 74], [88, 68]], { round: 0 }), L, { tone: 0.7, detail: (x) => (mod(x, 4) < 0.7 ? -0.9 : 0.2) }).paint(flat(63, 19, 3.4, 49), G, { tone: 0.4 }).paint(flat(63, 17, 27, 3.4), G, { tone: 0.6 });
    cushion(p, 26, 86, 21, Q); turban(p, 26, 79, 1.85, Q, { cloth: M, cap: G, beard: B, sit: true, lift: 6.4, look: 0.8, right: [6, -10] }); goblet(p, 39, 73, 1.1); tray(p, 44, 92, 9); p.paint(ellipse(41, 89, 2.4, 2.2), R, { tone: 1 }).paint(ellipse(46, 89, 2.4, 2.2), Y, { tone: 0.9 });
    sogdian(p, 74, 91, 1.95, { beard: E, hair: E, long: 2, look: -0.8, left: [-6.6, -14], right: [5, -9] }); lamp(p, 60, 64, 1.1); for (const x of [78, 84]) p.dot(W, 4, x, 40, 2, 1);
    return p;
  },
  // 메카로 가는 길의 우물과 이불을 나누는 사람
  amPilgrim() {
    const p = daylight(); sun(p, 76, 13, 6); dune(p, 48, 9, 3, 0.2); ground(p, 48, D, 0.3); for (const x of [6, 15]) palm(p, x, 56, 0.75); for (const [x, y] of [[92, 53], [78, 55], [64, 54]]) camel(p, x, y, 0.42, { load: M }); tentsFar(p, [36, 48], 53, 0.45, B);
    well(p, 48, 90, 1.05); am(p, 21, 92, 2.0, { look: 0.8, right: [7.4, -11], left: [2.4, -10] }); p.paint(curve([[27, 72], [38, 68], [41, 76], [30, 80]]), R, { tone: 0.7, detail: (x, y) => (mod(y, 3) < 0.8 ? 1 : 0) });
    desertMan(p, 74, 92, 1.9, { look: -0.8, left: [-6.4, -13.6], right: [4.4, -9] }); desertMan(p, 90, 94, 1.3, { ink: L, look: -0.8 });
    return p;
  },
  // 나 아니면 그대. 새 칼리프와 총사령관 사이의 지도
  amAnbar() {
    const p = hall(48, 40, { tone: 0.1, rug: N, drape: M }); seat(p, 25, 88, 1.25); caliph(p, 25, 79, 1.9, { sit: true, look: 0.8, right: [7, -13.4], left: [-5, -9] }); table(p, 53, 91, 22, 11); p.paint(shape([[41, 81], [44, 74], [62, 74], [65, 81]], { round: 0 }), C, { tone: 1 }).line(P, 3, 44, 79, 62, 76, 0.9).line(P, 3, 46, 76, 60, 80, 0.9); p.paint(ellipse(50, 77.6, 1.2, 1), R, { tone: 1.2 });
    am(p, 80, 91, 2.0, { look: -0.8, left: [-6, -12], right: [5, -9] }); guard(p, 92, 76, 1.2, { look: -0.8 });
    return p;
  },
  // 사막의 달빛 아래 봉인을 뜯은 편지
  amLetter() {
    const p = starry(); moon(p, 74, 18, 7); dune(p, 54, 9, 5, -0.9); ground(p, 54, D, -0.8); for (const [x, y] of [[64, 60], [78, 62], [91, 60]]) horseman(p, x, y, 0.62, Z, { metal: S, run: false }); steed(p, 72, 90, 1.7, INK.horse);
    soldier(p, 32, 92, 2.15, M, { metal: S, beard: B, look: 0.8, left: [-2.6, -13], right: [5.6, -13.4] }); sheet(p, 38, 61, 15, 15); for (const [x, y] of [[33.4, 72], [43.4, 73]]) p.paint(ellipse(x, y - 4, 1.8, 1.8), T, { tone: 0.8 }); p.paint(ellipse(50, 93, 2.4, 1.4), R, { tone: 1.1 }).paint(ellipse(54, 94.6, 2, 1.2), R, { tone: 0.9 });
    return p;
  },
  // 참호 앞을 비켜 시리아로 가는 군대
  amFeint() {
    const p = dusk(); sun(p, 14, 26, 7); ridge(p, INK.far, 46, 10, 9, -0.2); ground(p, 46, J, 0.1); tentsFar(p, [62, 74, 87], 54, 0.62, Z); p.paint(curve([[54, 60], [98, 56], [98, 62], [56, 65]]), L, { tone: -0.4 }).paint(curve([[53, 58], [98, 54], [98, 57], [55, 61]]), J, { tone: 0.8 });
    p.paint(curve([[2, 52], [10, 52], [40, 68], [70, 98], [14, 98], [22, 74]]), D, { tone: 0.6 }); for (const [x, y, s] of [[13, 57, 0.4], [21, 62, 0.5], [31, 69, 0.62]]) { p.paint(limb(x - 3, y - 6, 0.4, x - 3, y - 26 * s - 6, 0.4), L, { tone: 0.8 }).paint(flat(x - 3, y - 26 * s - 6, 7 * s + 2, 5 * s + 1), M, { tone: 0.8 }); horseman(p, x, y, s, M, { metal: I, run: true }); } dust(p, [[24, 67, 5], [15, 61, 4]], 0.3);
    am(p, 38, 86, 1.7, { look: -0.8, left: [-7.4, -13], right: [5, -10] }); steed(p, 42, 93, 1.75, INK.sand); p.paint(curve([[33, 73], [44, 73], [45, 80], [32, 80]]), R, { tone: 0.6 }).paint(limb(39, 73, 2.6, 40, 82, 2.1), M, { tone: 0.6 }).paint(ellipse(41.4, 84, 3, 1.6), L, { tone: 0.8 }); soldier(p, 80, 92, 1.9, Z, { metal: G, beard: B, look: -0.8, left: [-7, -17], right: [5, -9] });
    return p;
  },
  // 다락 위에서 싸움을 바라보는 다섯 달
  amPlatform() {
    const p = daylight(); ridge(p, INK.far, 44, 8, 3, 0.2); ground(p, 44, J, 0.2); for (let k = 0; k < 8; k += 1) { soldier(p, 40 + k * 7.4, 57 + (k % 2) * 2, 0.5, M, { metal: S, spear: true, beard: null }); soldier(p, 40 + k * 7.4, 50 + (k % 2), 0.42, Z, { metal: G, spear: true, beard: null }); } dust(p, [[60, 54, 7], [82, 53, 6]], 0.5); tentsFar(p, [70, 90], 45, 0.35, Z);
    platform(p, 26, 95, 1.1); am(p, 26, 52, 1.5, { sit: true, look: 0.8, right: [6.6, -13], left: [-4.4, -8] }); canopy(p, 26, 17, 1.1); standard(p, 9, 56, 50, 0.7, -1);
    person(p, 64, 92, 1.85, I, { skin: U, robe: true, hat: M, look: -0.8, left: [-4.6, -13], right: [8, -13] }); kettledrum(p, 81, 94, 1.7); p.paint(limb(78.6, 68, 0.8, 82, 80, 0.8), L, { tone: 0.9 }).paint(ellipse(82, 81, 1.6, 1.6), W, { tone: 1 });
    return p;
  },
  // 피는 맡기고 재물은 세러 온 사람
  amSpoils() {
    const p = pavilion(Z, { floorInk: J, open: INK.dawn }); chest(p, 44, 87, 20, 11, L); p.paint(ellipse(44, 75, 10, 3.4), G, { tone: 0.6 }); coins(p, 44, 74, 8, 14); jar(p, 60, 92, 1, G); p.paint(limb(30, 94, 0.9, 54, 96, 0.9), S, { tone: 1.2 }).paint(limb(35, 92, 0.9, 34, 97, 0.9), G, { tone: 1.2 }); p.paint(curve([[62, 95], [64, 90], [72, 91], [74, 96]]), R, { tone: 0.6 });
    black(p, 80, 91, 1.9, { ink: I, beard: L, look: -0.8, left: [-6.4, -12], right: [-2.6, -13] }); sheet(p, 69, 67, 9, 11); p.paint(limb(74, 67, 0.5, 78, 56, 0.5), D, { tone: 1 });
    am(p, 19, 92, 2.1, { look: 0.8, left: [-6, -12], right: [8, -18.6] });
    return p;
  },
  // 자브강 가에서 갈라지는 두 길
  amZab() {
    const p = dusk(); sun(p, 80, 24, 7); ridge(p, INK.far, 44, 13, 7, -0.1); ground(p, 44, J, 0); p.paint(curve([[-2, 50], [28, 48], [46, 56], [38, 66], [14, 72], [-2, 72]]), P, { tone: 0.4, detail: (x, y) => (mod(x + y * 3, 9) < 2 ? 0.9 : 0) }); rushes(p, 40, 70, 6, V, 0.8);
    for (const pts of [[[60, 98], [66, 74], [84, 54], [90, 54], [76, 76], [74, 98]], [[60, 98], [54, 78], [60, 60], [56, 52], [62, 52], [66, 62], [64, 78], [72, 98]]]) p.paint(curve(pts), D, { tone: 0.7 });
    am(p, 26, 84, 2.0, { sit: true, look: 0.8, left: [-3, -10], right: [5.6, -11] }); sheet(p, 35, 76, 11, 10); p.paint(limb(37, 73, 0.6, 41, 63, 0.6), D, { tone: 1 }); iran(p, 77, 92, 1.9, M, { cap: 'dome', cloth: M, band: G, beard: L, hair: L, long: 1.4, look: -0.8, left: [-4, -9], right: [7.6, -16.6] }); steed(p, 54, 74, 0.85, INK.horse);
    return p;
  },
  // 훌완의 고개. 부드러운 말과 무서운 말
  amHulwan() {
    const p = gloom(); snowPeaks(p, 46, 9); for (const d of [-1, 1]) p.paint(curve([[48 + d * 50, 20], [48 + d * 34, 28], [48 + d * 24, 48], [48 + d * 15, 66], [48 + d * 50, 70]]), K, { tone: d < 0 ? -0.2 : -0.5, detail: (x, y) => (cloud(x * 2, y, 7, 3) - 0.5) * 2 }); ground(p, 62, J, -0.2); p.paint(curve([[44, 50], [51, 50], [58, 66], [70, 98], [26, 98], [38, 66]]), D, { tone: 0.2 });
    am(p, 25, 92, 2.05, { look: 0.8, pose: 'fold' }); turban(p, 73, 92, 1.95, D, { cloth: M, cap: D, trim: G, beard: I, long: 1.4, look: -0.8, left: [-7.4, -14], right: [5, -9] }); black(p, 48, 80, 1.3, { look: -0.8, left: [-6, -13] });
    p.paint(shape([[37, 90], [49, 88], [50, 95], [38, 97]], { round: 0.05 }), C, { tone: 0.9 }); seal(p, 44, 93, 2, true);
    return p;
  },
  // 루미야의 천막. 빈 방석과 말아 놓은 양탄자, 늦게 온 사람
  amRumiyya() {
    const p = pavilion(N, { floorInk: N }); p.paint(flat(63, 8, 33, 60), M, { tone: 0.6, detail: (x) => (mod(x, 5) < 1.1 ? -1 : 0.4) }).paint(flat(62, 6, 34, 3), G, { tone: 0.9 }); lamp(p, 52, 72, 1.2); seat(p, 25, 82, 1.2); caliph(p, 25, 73, 1.75, { sit: true, look: 0.8, left: [-5, -9], right: [7.4, -9.4] });
    cushion(p, 49, 80, 9, M); rolled(p, 38, 92, 0.95); turban(p, 80, 91, 1.95, M, { cloth: M, cap: P, trim: G, beard: L, look: -0.8, left: [-6.6, -15.4], right: [5, -14] });
    return p;
  },
  // 겉옷을 들추자 나온 수의
  amShroud() {
    const p = hall(50, 42, { tone: -0.1, rug: N, drape: M }); seat(p, 82, 86, 1.1); caliph(p, 82, 77, 1.6, { sit: true, look: -0.8, left: [-6, -9] }); for (const x of [6, 60]) guard(p, x, 74, 1.1, { look: x < 40 ? 0.8 : -0.8 });
    const a = at(35, 92, 2.15); soldier(p, 35, 92, 2.15, M, { metal: S, beard: I, robe: true, look: -0.8, left: [-6.6, -10], right: [6.6, -10] }); p.paint(curve([a(-2.6, -15.6), a(2.6, -15.6), a(3.8, -8), a(4.2, -2), a(-4.2, -2), a(-3.8, -8)]), W, { tone: 1, detail: (u, v) => (mod(Math.floor(u) + Math.floor(v), 4) < 1 ? -0.7 : 0.2) });
    for (const d of [-1, 1]) p.paint(curve([a(d * 2.4, -16.4), a(d * 3.6, -14), a(d * 7, -9.6), a(d * 7.6, -2), a(d * 4.2, -1.6), a(d * 3.6, -8)]), M, { tone: 0.9 }).paint(ellipse(...a(d * 6.7, -10), 2.2, 2.2), T, { tone: 0.7 }); coins(p, 64, 95, 13, 12);
    return p;
  },
  // 장터의 밤. 이야기꾼과 듣는 사람들
  amAfter() {
    const p = starry(); stars(p, 6); moon(p, 14, 16, 5); mud(p, 58, 16, { towers: [70], tone: -0.6 }); for (const [x, s] of [[84, 1.1], [54, 0.8]]) adobe(p, x, 62, s, -0.4); cypress(p, 60, 60, 26, -0.4); ground(p, 60, L, -0.6); fire(p, 52, 88, 0.75);
    cushion(p, 27, 86, 18, R); turban(p, 27, 79, 1.95, P, { cloth: R, cap: Y, trim: R, beard: W, long: 1.6, sit: true, lift: 6.4, look: 0.8, left: [-6.4, -17], right: [7.6, -16.4] });
    for (const [x, y, s, ink] of [[66, 79, 1.15, C], [79, 78, 1.1, Q]]) folk(p, x, y, s, ink, { sit: true, look: -0.8, hat: H }); iran(p, 86, 91, 1.5, W, { cap: 'dome', cloth: W, band: R, beard: INK.ginger, hair: INK.ginger, look: -0.8 }); backs(p, 97, 1.1, [D, M, R, C, V], 38, 14);
    return p;
  },
};
