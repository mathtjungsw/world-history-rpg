import { INK } from './palette.js';
import { elephant, horseBody, horseHead } from './people.js';
import { FULL, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, glitter, ridge, starry, waves } from './scene-parts.js';
import { banyan, coins, crag, day, earth, folk, hut, lady, lamp, palace, pot, throne, tuft } from './scenes-chandragupta.js';
import { tiger } from './scenes-gyeonhwon.js';
import { palm, sun } from './scenes-hellas.js';
import { flag, garlands, letters, parasol } from './scenes-krishnadevaraya.js';
import { chest, sheet, table, tentsFar, wall } from './scenes-shapur.js';
import { cushion, dusk } from './scenes-suleiman.js';
import { carpet, stones, tray } from './scenes-timur.js';
import { moon } from './scenes-zhuyuanzhang.js';

// 사무드라굽타 편의 배경. 눈물 어린 아버지와 시든 얼굴의 왕자들, 도장을 청하는 사절은 기둥 글에, 비나와 호랑이, 말과 왕비는 금화에 나온다.
// 매듭을 남긴 밧줄, 소금 장부, 물에 잠긴 길은 지은 것이다. 사람이 다치거나 처형되는 순간은 그리지 않았다.

const T = INK.tan, U = INK.umber, M = INK.mahogany;
const I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, V = INK.leaf, C = INK.cream, D = INK.sand, O = INK.stone, E = INK.silver, Y = INK.yellow, A = INK.water, J = INK.adobe;
const X = INK.gupta, N = INK.naga;
const mod = (n, by) => ((n % by) + by) % by;

// ---- 사람

// 금화에 새긴 꼭 맞는 모자
const cap0 = (p, x, y, s, cloth, gem) => { p.paint(curve([[x - 4.6 * s, y - 21.6 * s], [x - 4.4 * s, y - 25.4 * s], [x, y - 28 * s], [x + 4.4 * s, y - 25.4 * s], [x + 4.6 * s, y - 21.6 * s], [x, y - 23 * s]]), cloth, { tone: 0.7 }).paint(limb(x - 4.6 * s, y - 22 * s, 0.7 * s, x + 4.6 * s, y - 22 * s, 0.7 * s), G, { tone: 1.2 }).paint(ellipse(x, y - 26.4 * s, 1.1 * s, 1.5 * s), gem, { tone: 1.2 }); };
const royal = (cloth, gem) => (p, x, y, s, more = {}) => { folk(p, x, y, s, cloth, { cap: null, sash: G, tache: true, gold: 2, skin: T, robed: true, ...more }); cap0(p, x, y + (more.sit ? 6.4 * s : 0), s, cloth, gem); };
const king = royal(X, R);
const old = (p, x, y, s, more = {}) => king(p, x, y, s, { hair: E, ...more });
const son = royal(V, Y);
const poet = (p, x, y, s, more = {}) => folk(p, x, y, s, C, { capInk: C, ball: X, sash: X, cord: true, tache: true, skin: T, ...more });
const oldGeneral = (p, x, y, s, more = {}) => folk(p, x, y, s, R, { capInk: R, ball: G, sash: G, hair: E, beard: E, long: 0.6, tache: true, skin: T, ...more });
const officer = (p, x, y, s, more = {}) => folk(p, x, y, s, V, { capInk: V, ball: G, sash: G, tache: true, skin: U, ...more });
const roper = (p, x, y, s, more = {}) => folk(p, x, y, s, I, { capInk: X, ball: D, sash: X, tache: true, skin: U, ...more });
const mahout = (p, x, y, s, more = {}) => folk(p, x, y, s, X, { capInk: C, ball: X, sash: X, gold: 0, skin: M, ...more });
const tuner = (p, x, y, s, more = {}) => folk(p, x, y, s, V, { cap: 'knot', capInk: X, sash: L, hair: I, gold: 0, skin: U, ...more });
const mason = (p, x, y, s, more = {}) => folk(p, x, y, s, D, { cap: null, sash: L, hair: I, beard: I, gold: 0, skin: M, ...more });
const healer = (p, x, y, s, more = {}) => lady(p, x, y, s, V, { veil: C, skin: U, ...more });
const fisher = (p, x, y, s, more = {}) => folk(p, x, y, s, A, { capInk: INK.bamboo, ball: INK.bamboo, sash: L, gold: 0, skin: M, tache: true, ...more });
const chief = (cloth, skin = U, more0 = {}) => (p, x, y, s, more = {}) => folk(p, x, y, s, cloth, { cap: 'knot', capInk: G, sash: G, gold: 2, tache: true, skin, ...more0, ...more });
const guard = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { spear: true, sash: X, capInk: X, ball: W, tache: true, gold: 0, skin: U, ...more });

// ---- 물건

// 활처럼 굽은 비나
function vina(p, x, y, s, side = 1, tone = 0) {
  const a = (dx, dy) => [x + side * dx * s, y + dy * s];
  p.paint(curve([a(-6, 0), a(-5, -4), a(0, -5), a(6, -3), a(8, 0), a(4, 3), a(-3, 3)]), L, { tone: tone + 0.8 }).paint(curve([a(-4, -1), a(0, -3.6), a(5, -1.6), a(1, 0.6)]), C, { tone: tone + 0.6, edge: false });
  p.paint(curve([a(6, -1), a(11, -6), a(12, -13), a(9, -18), a(10.6, -19), a(14, -13), a(13, -5), a(8, 1)]), L, { tone: tone + 1 }).paint(ellipse(...a(9.6, -18.6), 1.2 * s, 1.1 * s), G, { tone: 1.2 });
  for (const [dx, dy, ex] of [[10, -17.4, 0], [11.4, -14.6, 1.4], [12, -11.6, 2.8], [11.8, -8.6, 4.2]]) p.line(W, 4, ...a(dx, dy), ...a(ex, -2.6), 0.6);
}
// 매듭을 남긴 밧줄. n은 보이는 매듭의 수
const cordAt = (p, x, y, w, n, sag = 6) => { let last = null; for (let k = 0; k <= n * 3; k += 1) { const t = k / (n * 3), at = [x + w * t, y + Math.sin(t * Math.PI) * sag]; if (last) p.paint(limb(...last, 0.9, ...at, 0.9), D, { tone: 0.8 }); last = at; } for (let k = 0; k < n; k += 1) { const t = (k + 0.5) / n; p.paint(ellipse(x + w * t, y + Math.sin(t * Math.PI) * sag, 1.9, 2.1), D, { tone: 1.3 }).paint(limb(x + w * t, y + Math.sin(t * Math.PI) * sag, 0.6, x + w * t + 0.8, y + Math.sin(t * Math.PI) * sag + 4, 0.5), D, { tone: 0.9 }); } };
const coilAt = (p, x, y, s) => { for (const [dy, r] of [[0, 6], [-2, 5.6], [-4, 5]]) p.paint(ellipse(x, y + dy * s, r * s, 2.2 * s), D, { tone: 0.7, detail: (u) => (mod(u - x, 2.4 * s) < 0.8 * s ? -1.1 : 0.3) }); p.paint(ellipse(x, y - 4.2 * s, 2.6 * s, 0.9 * s), L, { tone: 0, edge: false }); };
// 아소카의 돌기둥. fill은 새로 새긴 글의 비율
function column(p, x, y, h, w, fill = 0, tone = 0) {
  p.paint(shape([[x - w, y], [x - w * 0.8, y - h], [x + w * 0.8, y - h], [x + w, y]], { round: 0 }), D, { tone: tone + 0.5, detail: (u) => 0.7 - Math.abs(u - x + w * 0.3) / w * 1.4 });
  p.paint(ellipse(x, y - h, w * 1.1, 1.6), D, { tone: tone + 0.8 }).paint(curve([[x - w * 1.2, y - h - 1], [x - w * 1.5, y - h - 5], [x, y - h - 7], [x + w * 1.5, y - h - 5], [x + w * 1.2, y - h - 1]]), D, { tone: tone + 0.6 });
  letters(p, x - w * 0.62, y - h + 6, w * 1.4, h * 0.24); if (fill) letters(p, x - w * 0.7, y - h * 0.62, w * 1.6, h * 0.42 * fill);
}
const garuda = (p, x, y, h, s = 1) => { p.paint(limb(x, y, 0.9 * s, x, y - h, 0.8 * s), G, { tone: 0.8 }).paint(limb(x - 4 * s, y - h, 0.8 * s, x + 4 * s, y - h, 0.8 * s), G, { tone: 1.1 }); p.paint(curve([[x - 2 * s, y - h - 1 * s], [x - 2.4 * s, y - h - 5 * s], [x, y - h - 8 * s], [x + 2.4 * s, y - h - 5 * s], [x + 2 * s, y - h - 1 * s]]), G, { tone: 1.1 }); for (const d of [-1, 1]) p.paint(curve([[x + d * 1.4 * s, y - h - 5 * s], [x + d * 7 * s, y - h - 9 * s], [x + d * 8 * s, y - h - 4 * s], [x + d * 5 * s, y - h - 1.6 * s], [x + d * 1.6 * s, y - h - 1.8 * s]]), G, { tone: 0.8, detail: (u) => (mod(u - x, 2 * s) < 0.6 * s ? -1.1 : 0.3) }); };
const jarAt = (p, x, y, s, ink = J) => pot(p, x, y, s, ink);
const trees = (p, list, tone = 0) => { for (const [x, y, s] of list) p.paint(limb(x, y, 1.6 * s, x, y - 14 * s, 1.2 * s), L, { tone: tone - 0.1 }).paint(ellipse(x, y - 21 * s, 9 * s, 10 * s), V, { tone: tone + 0.1, detail: (u, v) => (noise(Math.floor(u / 1.4), Math.floor(v / 1.4), 8) > 0.6 ? -0.9 : 0.4) }); };
const reeds = (p, list, tone = 0) => { for (const [x, y, s = 1] of list) for (const t of [-9, -4, 1, 6, 11]) p.paint(limb(x + t * 0.36 * s, y, 0.7 * s, x + t * 0.6 * s, y - (13 + (t & 3)) * s, 0.5 * s), V, { tone: tone + 0.5, edge: false }).paint(ellipse(x + t * 0.62 * s, y - (14 + (t & 3)) * s, 0.9 * s, 2.4 * s), L, { tone: tone + 0.8, edge: false }); };
const river = (p, top, bottom, tone = 0.5) => p.paint(flat(0, top, 96, bottom - top), A, { tone, detail: (x, y) => (mod(y + Math.sin(x * 0.4) * 1.2, 4) < 0.8 ? 1.1 : 0) });

export const SAMUDRAGUPTA = {
  // 아들을 끌어안으려는 아버지와 등 뒤의 왕자들
  sgCourt() {
    const p = palace({ ink: R, floor: O, frieze: X }); garlands(p, 16); throne(p, 22, 74, 1.1, R); parasol(p, 22, 34, 14, 0.9); carpet(p, 78, 44, R);
    for (const [x, ink, skin] of [[74, D, T], [88, INK.persia, U]]) folk(p, x, 82, 1.35, ink, { cap: 'knot', capInk: G, sash: G, tache: true, skin, look: x > 80 ? 0.8 : -0.3, pose: 'fold' });
    royal(R, X)(p, 32, 91, 1.95, { hair: E, look: 0.8, right: [7, -15], left: [6.4, -11] }); king(p, 54, 92, 1.85, { look: -0.8, left: [-6, -10], right: [3, -10] }); return p;
  },
  // 달 밝은 방, 줄이 풀린 비나
  sgVina() {
    const p = palace({ night: true, ink: INK.india, floor: O, frieze: X, open: true }); moon(p, 62, 26, 5); carpet(p, 78, 42, X); cushion(p, 34, 88, 18, G);
    king(p, 34, 81, 1.95, { sit: true, look: 0.4, left: [-4, -9], right: [6, -13] }); vina(p, 34, 77, 1.15); tuner(p, 72, 88, 1.75, { look: -0.8, left: [-6, -12], right: [-1, -10] }); p.line(W, 4, 61, 67, 69, 72, 0.9); lamp(p, 90, 92, 26); return p;
  },
  // 꽃의 도시로 끌려온 사람과 방 안의 악기 소리
  sgFlower() {
    const p = day(); wall(p, 58, 22, { ink: J, tone: 0.3, towers: [8, 88] }); earth(p, 57, D, 0.3); for (const [x, y] of [[4, 40], [18, 35], [32, 39], [66, 38], [80, 35], [92, 41]]) for (const [dx, dy, ink] of [[-3, 0, R], [0, -3, Y], [3, 0, W], [0, 2, R]]) p.paint(ellipse(x + dx, y + dy, 2.4, 2.2), ink, { tone: 0.9 });
    p.paint(flat(38, 26, 22, 32), B, { tone: 0.4 }).paint(flat(36, 23, 26, 4), G, { tone: 0.8 }); king(p, 49, 58, 1.05, { sit: true, look: -0.4 }); vina(p, 48, 57, 0.62);
    folk(p, 28, 92, 1.9, INK.persia, { capInk: C, ball: INK.persia, sash: C, tache: true, look: 0.8, pose: 'fold' }); cordAt(p, 24, 73, 9, 2, 1); roper(p, 55, 93, 1.75, { look: -0.8, left: [-6, -12], right: [4, -10] }); cordAt(p, 33, 74, 12, 1, 3); tuner(p, 82, 92, 1.65, { look: -0.8, right: [2, -18], left: [-3, -9] }); return p;
  },
  // 강가의 돌기둥, 아래쪽이 비어 있다
  sgPillar() {
    const p = day(); river(p, 46, 58, 0.6); ridge(p, V, 48, 5, 9, -0.1); earth(p, 57, D, 0.2); column(p, 46, 88, 76, 7.4); p.paint(ellipse(46, 88, 13, 3), O, { tone: 0.4 }); king(p, 20, 93, 1.85, { look: 0.8, right: [7, -14], left: [-4, -9] }); mason(p, 66, 91, 1.65, { look: -0.8, left: [-6, -13], right: [3, -10] }); poet(p, 86, 95, 1.55, { look: -0.8, pose: 'fold' }); tuft(p, [[8, 95], [42, 94]]); return p;
  },
  // 남쪽 길에 나선 코끼리와 군대
  sgRoad() {
    const p = dusk(); sun(p, 76, 34, 6); ridge(p, V, 52, 17, 4, -0.4); earth(p, 55, D, 0.1); p.paint(curve([[62, 54], [68, 54], [66, 68], [46, 82], [60, 98], [6, 98], [22, 78], [54, 66]]), D, { tone: 0.7 }); for (const [x, y, s] of [[64, 58, 0.36], [60, 62, 0.46], [66, 66, 0.55]]) guard(p, x, y, s, { back: true });
    elephant(p, 72, 84, 1.25, { cloth: X }); mahout(p, 77, 58, 0.95, { sit: true, look: 0.8, right: [5, -13] }); garuda(p, 52, 76, 36, 0.9); oldGeneral(p, 22, 93, 1.85, { look: 0.8, left: [-3, -11], right: [4.4, -11] }); sheet(p, 27, 73, 8, 5); poet(p, 44, 94, 1.7, { look: -0.8, pose: 'open' }); return p;
  },
  // 첫 번째 매듭. 풀려난 왕과 밧줄
  sgKnot() {
    const p = day(); ridge(p, V, 48, 11, 3, -0.1); wall(p, 58, 15, { ink: J, tone: 0.2, from: 50, to: 98, towers: [58, 92] }); earth(p, 57, D, 0.2); tentsFar(p, [8, 24], 58, 0.8, X);
    king(p, 24, 92, 1.95, { look: 0.8, right: [7, -14], left: [-4, -9] }); chief(INK.kosala)(p, 55, 92, 1.85, { look: -0.8, pose: 'open' }); roper(p, 82, 94, 1.75, { look: -0.8, left: [-6, -12.6], right: [2, -11] }); cordAt(p, 65, 73, 20, 1, 7); coilAt(p, 42, 95, 0.9); return p;
  },
  // 큰 숲의 호랑이와 나무 위의 호랑이 왕
  sgTiger() {
    const p = day(); p.paint(FULL, V, { tone: -0.5, detail: (x, y) => (noise(Math.floor(x / 3), Math.floor(y / 3), 9) > 0.55 ? -0.9 : 0.3) }); earth(p, 66, V, -0.1); for (const [x, w] of [[8, 5], [88, 6]]) p.paint(limb(x, 78, w, x + 2, -4, w * 0.8), L, { tone: -0.2, detail: (u) => (mod(u, 3) < 0.8 ? -1 : 0.2) });
    p.paint(limb(66, 76, 5, 64, 10, 4), L, { tone: 0.3, detail: (u) => (mod(u, 3) < 0.8 ? -1 : 0.2) }).paint(limb(64, 38, 3, 88, 30, 2.4), L, { tone: 0.4 }); for (const [x, y] of [[62, 6], [50, 10], [76, 8], [90, 16]]) p.paint(ellipse(x, y, 13, 9), V, { tone: 0.3, detail: (u, v) => (noise(Math.floor(u / 1.6), Math.floor(v / 1.6), 4) > 0.55 ? -1 : 0.4) });
    chief(INK.atavi, U)(p, 78, 40, 1.15, { sit: true, look: -0.6, pose: 'fold' }); tiger(p, 58, 92, 0.72); king(p, 22, 94, 1.95, { look: 0.8, right: [8, -14], left: [2, -13] }); p.paint(curve([[37, 52], [43, 58], [45, 67], [43, 77], [37, 83], [41, 75], [42.6, 67], [41, 59]]), G, { tone: 0.8 }).line(W, 4, 37.4, 53, 27, 68, 0.7).line(W, 4, 27, 68, 37.4, 82, 0.7).paint(limb(27, 68, 0.6, 47, 67, 0.6), INK.bamboo, { tone: 1 }); return p;
  },
  // 강가의 불에 말리는 장부와 꿀 묻은 코끼리
  sgFire() {
    const p = starry(); river(p, 48, 62, -0.4); ridge(p, V, 49, 7, 5, -0.9); earth(p, 60, D, -0.6); cordAt(p, 20, 52, 48, 1, 5); for (const x of [26, 37, 48, 59]) sheet(p, x, 61, 8, 10); for (const x of [20, 68]) p.paint(limb(x, 78, 1, x, 51, 0.9), L, { tone: 0.4 });
    elephant(p, 82, 78, 1, { cloth: null, tone: -0.3 }); jarAt(p, 92, 94, 1.2); jarAt(p, 82, 96, 1); flame(p, 46, 85, 0.95); for (const d of [-1, 1]) p.paint(limb(46 - d * 6, 89, 1.3, 46 + d * 6, 87, 1.2), L, { tone: 0.5 }); king(p, 22, 90, 1.7, { sit: true, look: 0.8, right: [6, -12], left: [-3, -9] }); roper(p, 66, 95, 1.6, { sit: true, look: -0.8, left: [-5, -12] }); return p;
  },
  // 산꼭대기에서 처음 본 바다
  sgSea() {
    const p = day(); p.paint(flat(0, 34, 96, 40), INK.sea, { tone: 0.7, detail: (x, y) => (mod(y + Math.sin(x * 0.35) * 1.2, 4) < 0.8 ? 1.1 : 0) }); glitter(p, 60, 36); p.paint(curve([[70, 60], [80, 57], [98, 52], [98, 64], [74, 66]]), D, { tone: 0.9 }); palm(p, 90, 58, 0.42);
    p.paint(curve([[-2, 98], [-2, 58], [14, 56], [34, 64], [50, 72], [74, 76], [98, 80], [98, 98]]), O, { tone: 0.3, detail: crag }); king(p, 24, 90, 1.85, { look: 0.8, right: [6, -13], left: [-4, -9] }); mahout(p, 48, 93, 1.6, { look: 0.8, right: [5, -20], left: [-3, -9] }); fisher(p, 80, 96, 1.6, { look: -0.8, left: [-6, -12], right: [3, -10] }); p.paint(ellipse(69, 76, 2.4, 5, 10), E, { tone: 0.9 }).line(L, 2, 69, 70, 71, 76, 0.8); garuda(p, 8, 88, 40, 0.8); return p;
  },
  // 거의 빈 상자와 빚 장부
  sgStore() {
    const p = palace({ ink: J, floor: O, frieze: INK.kalinga }); chest(p, 20, 92, 22, 13); chest(p, 80, 78, 20, 11); chest(p, 12, 76, 16, 10); coins(p, [[16, 79], [22, 78.4]], 1.2); lamp(p, 92, 92, 26); poet(p, 51, 84, 1.3, { look: 0.6, pose: 'fold' }); table(p, 50, 93, 24, 12); sheet(p, 47, 78, 11, 8); sheet(p, 54, 77, 9, 7);
    chief(Y, T)(p, 70, 91, 1.95, { look: -0.8, left: [-6.4, -12], right: [3, -10] }); king(p, 30, 88, 1.75, { look: 0.8, right: [6, -11], left: [-4, -9] }); return p;
  },
  // 저녁 물에 잠긴 길, 뜬 수레와 나무 위의 게
  sgTide() {
    const p = dusk(); moon(p, 74, 18, 6); waves(p, A, 46, -0.1); glitter(p, 74, 48); p.paint(curve([[-2, 84], [20, 80], [44, 86], [70, 82], [98, 86], [98, 98], [-2, 98]]), D, { tone: 0 }); reeds(p, [[8, 74, 1.1], [90, 78, 1.2], [58, 60, 0.7]], -0.3);
    for (const [x, y, s] of [[34, 58, 0.7], [52, 68, 0.9]]) { p.paint(shape([[x - 11 * s, y - 7 * s], [x + 11 * s, y - 8 * s], [x + 9 * s, y], [x - 9 * s, y]], { round: 0.1 }), L, { tone: 0.6 }).paint(ellipse(x - 5 * s, y, 4 * s, 3 * s), L, { tone: 0.2 }).paint(limb(x + 10 * s, y - 4 * s, 0.8 * s, x + 18 * s, y - 2 * s, 0.6 * s), L, { tone: 0.8 }); }
    p.paint(FULL, A, { tone: 0.3, clip: (x, y) => (y > 57 && y < 60 && x > 24 && x < 46) || (y > 67 && y < 70 && x > 40 && x < 64) }); king(p, 24, 94, 1.75, { look: 0.8, pose: 'hip' }); fisher(p, 70, 94, 1.75, { look: -0.8, right: [5, -21], left: [-4, -10] }); for (const [x, y] of [[44, 92], [50, 95], [88, 94]]) { p.paint(ellipse(x, y, 2.4, 1.6), R, { tone: 1 }); for (const d of [-1, 1]) p.paint(ellipse(x + d * 3, y - 1.4, 1, 0.9), R, { tone: 1.2 }).line(R, 1, x + d * 2, y + 1, x + d * 3.6, y + 2, 0.7); } return p;
  },
  // 해의 신전에서 등불을 켜는 두 노인
  sgLamp() {
    const p = palace({ night: true, ink: INK.vengi, floor: O, frieze: G }); p.paint(ellipse(48, 32, 15, 15), G, { tone: 0.7, detail: (x, y) => (Math.floor(Math.atan2(y - 32, x - 48) * 6 + 30) % 2 ? -1 : 0.5) }).paint(ellipse(48, 32, 9, 9), Y, { tone: 1.2 }); p.paint(limb(48, 88, 1.8, 48, 62, 1.6), G, { tone: 0.8 }).paint(ellipse(48, 89, 8, 2.6), G, { tone: 0.6 }).paint(curve([[39, 60], [57, 60], [52, 66], [44, 66]]), G, { tone: 1.1 }); flame(p, 48, 58, 0.85);
    chief(INK.vengi, U, { hair: E, beard: E })(p, 26, 92, 1.95, { look: 0.8, right: [7, -14], left: [-3, -9] }); oldGeneral(p, 71, 92, 1.85, { look: -0.8, left: [-6.4, -15], right: [3, -10] }); king(p, 90, 78, 1.15, { look: -0.8, pose: 'fold' }); return p;
  },
  // 못가의 남쪽 하늘과 두 왕
  sgStars() {
    const p = starry(); ridge(p, V, 54, 6, 7, -0.9); for (const x of [6, 90]) palm(p, x, 58, 0.8, -0.8); river(p, 53, 70, -0.5); for (const [x, y] of [[44, 34], [52, 40], [47, 47], [39, 42]]) p.paint(ellipse(x, y, 1.6, 1.6), INK.dawn, { tone: 2.6, edge: false }); earth(p, 69, D, -0.6);
    chief(INK.pallava, U)(p, 66, 93, 1.95, { look: -0.8, right: [4, -9], left: [-6, -17] }); king(p, 28, 92, 1.95, { look: 0.8, pose: 'fold' }); for (const [x, y] of [[48, 80], [86, 82]]) { guard(p, x, y, 0.95, { sit: true, spear: false, look: x < 60 ? 0.8 : -0.8 }); } flame(p, 58, 78, 0.4); return p;
  },
  // 펼친 밧줄의 매듭 열둘
  sgKnots() {
    const p = dusk(); sun(p, 20, 32, 6); ridge(p, INK.far, 48, 9, 6, 0); river(p, 48, 58, 0.3); earth(p, 57, D, 0.1); hut(p, 82, 62, 0.7); roper(p, 14, 83, 1.7, { look: 0.8, right: [5, -9], left: [-3, -10] }); poet(p, 84, 83, 1.65, { look: -0.8, left: [-5, -10], right: [3, -10] });
    oldGeneral(p, 37, 82, 1.7, { look: 0.6, pose: 'hip' }); king(p, 61, 82, 1.7, { look: -0.8, left: [-5, -9], right: [3, -10] }); cordAt(p, 8, 88, 80, 12, 4); return p;
  },
  // 돌아온 왕을 둘러싼 심부름꾼들과 닫힌 상자
  sgMessengers() {
    const p = palace({ ink: R, floor: O, frieze: X, open: true }); throne(p, 26, 76, 1.1, X); carpet(p, 78, 42, X); king(p, 26, 71, 1.7, { sit: true, look: 0.8, pose: 'rest' }); chest(p, 48, 92, 17, 10); coilAt(p, 48, 80, 0.9);
    officer(p, 68, 90, 1.75, { look: -0.8, left: [-6, -13], right: [3, -10] }); sheet(p, 57, 69, 8, 7); folk(p, 86, 92, 1.6, D, { capInk: J, ball: J, sash: L, gold: 0, tache: true, skin: U, look: -0.8, pose: 'open' }); folk(p, 53, 73, 1.05, J, { capInk: W, sash: L, gold: 0, skin: T, look: -0.8 }); return p;
  },
  // 점토 도장을 사이에 둔 왕과 여인
  sgSeal() {
    const p = palace({ ink: J, floor: D, frieze: J, open: true }); chest(p, 12, 90, 18, 11); jarAt(p, 86, 80, 1.3); jarAt(p, 94, 84, 1); king(p, 32, 92, 1.95, { look: 0.8, right: [7, -13], left: [-4, -9] }); p.paint(ellipse(50, 68, 4.6, 3.8), J, { tone: 1.1 }).paint(ellipse(50, 68, 3, 2.3), J, { tone: 0.1, edge: false }); lady(p, 68, 92, 1.85, W, { veil: W, look: -0.8, skin: T, reach: [-6, -12] }); folk(p, 83, 93, 1.1, D, { cap: 'knot', capInk: D, sash: J, gold: 0, look: -0.8 }); mahout(p, 10, 72, 1.05, { back: true }); return p;
  },
  // 닫은 상자와 끌려온 나가의 왕
  sgCut() {
    const p = dusk(); river(p, 42, 58, 0); wall(p, 54, 14, { ink: J, tone: -0.1, from: 56, to: 98, towers: [64, 90] }); earth(p, 57, D, -0.1); flag(p, 78, 40, 24, N); chief(N, T, { hair: I })(p, 64, 92, 1.95, { look: -0.8, pose: 'open' }); king(p, 26, 92, 1.95, { look: 0.8, pose: 'fold' }); chest(p, 45, 95, 15, 9); roper(p, 88, 93, 1.6, { look: -0.8, left: [-3, -10], right: [3, -10] }); vina(p, 10, 94, 0.7, -1, -0.4); return p;
  },
  // 나뭇가지를 내려놓는 숲의 왕들
  sgForest() {
    const p = day(); p.paint(FULL, V, { tone: 0, detail: (x, y) => (noise(Math.floor(x / 3), Math.floor(y / 3), 2) > 0.55 ? -0.9 : 0.4) }); trees(p, [[8, 66, 1.4], [30, 62, 1.2], [54, 63, 1.4], [78, 62, 1.3], [94, 66, 1.4]], 0.2); earth(p, 64, D, -0.1);
    for (const [x, t] of [[44, 10], [50, -8], [56, 4]]) p.paint(limb(x - 6, 93 + t * 0.1, 0.9, x + 7, 90 - t * 0.1, 0.8), L, { tone: 0.6 }).paint(ellipse(x + 7, 89.6 - t * 0.1, 3, 1.8), V, { tone: 1 }); king(p, 22, 92, 1.85, { look: 0.8, right: [6, -13], left: [-4, -9] }); folk(p, 68, 91, 1.8, INK.atavi, { cap: 'knot', capInk: R, sash: L, gold: 0, hair: W, beard: W, skin: M, look: -0.8, pose: 'open' }); folk(p, 87, 93, 1.6, INK.atavi, { cap: 'knot', capInk: Y, sash: L, gold: 0, skin: M, look: -0.8, right: [3, -11] }); p.paint(ellipse(80, 81, 5.4, 4.6), R, { tone: 0.5 }).paint(ellipse(78, 81, 2.2, 4), C, { tone: 0.9 }); return p;
  },
  // 가루다 깃대 아래 모인 사절들
  sgEnvoys() {
    const p = palace({ ink: R, floor: O, frieze: X }); garlands(p, 16); throne(p, 24, 74, 1.1, X); garuda(p, 44, 74, 40, 1.05); carpet(p, 78, 44, R); king(p, 24, 69, 1.65, { sit: true, look: 0.8, pose: 'rest' });
    folk(p, 60, 92, 1.8, J, { capInk: J, ball: R, sash: L, gold: 0, hair: I, tache: true, skin: U, look: -0.8, pose: 'open' }); folk(p, 78, 90, 1.6, INK.persia, { cap: 'tied', robed: true, robe: true, sash: G, hair: B, beard: B, skin: T, look: -0.8, pose: 'fold' }); folk(p, 91, 93, 1.55, V, { cap: 'knot', capInk: W, sash: W, skin: T, look: -0.8, pose: 'fold' }); poet(p, 38, 93, 1.6, { look: 0.8, right: [5, -12], left: [1, -11] }); sheet(p, 47, 73, 8, 9); tray(p, 70, 95, 6); coins(p, [[68, 93], [72, 93.4]], 1.1); return p;
  },
  // 보리수 곁에 절터를 잡는 사절
  sgBodhi() {
    const p = day(); ridge(p, V, 50, 6, 4, 0); earth(p, 58, D, 0.3); p.paint(limb(24, 72, 6, 26, 34, 4), L, { tone: 0.4, detail: (u) => (mod(u, 3) < 0.8 ? -1 : 0.2) }); for (const [x, y, r] of [[10, 26, 13], [26, 16, 15], [42, 26, 13], [22, 32, 12]]) p.paint(ellipse(x, y, r, r * 0.72), V, { tone: 0.5, detail: (u, v) => (noise(Math.floor(u / 1.3), Math.floor(v / 1.3), 6) > 0.6 ? -0.9 : 0.4) }); p.paint(flat(10, 70, 32, 5), O, { tone: 0.6, detail: (x) => (mod(x, 5) < 0.8 ? -1 : 0.2) });
    for (const [x, w, h] of [[62, 1, 0], [90, 1, 0]]) p.paint(limb(x, 66, w, x, 56 - h, w), L, { tone: 0.6 }); p.line(D, 4, 62, 60, 90, 60, 0.9); stones(p, 76, 66, 9, 6, 4); king(p, 34, 94, 1.75, { look: 0.8, right: [6, -13], left: [-4, -9] }); folk(p, 60, 94, 1.8, Y, { cap: 'knot', capInk: Y, sash: G, gold: 2, skin: M, look: -0.8, left: [-6, -12], right: [6, -15] }); folk(p, 84, 93, 1.6, INK.dawn, { cap: null, robed: true, robe: true, sash: Y, gold: 0, skin: M, look: -0.8, pose: 'fold' }); return p;
  },
  // 제사 기둥 앞의 흰 말과 왕비
  sgHorse() {
    const p = day(); wall(p, 56, 15, { ink: J, tone: 0.3, towers: [6, 92] }); earth(p, 56, D, 0.3); p.paint(limb(66, 82, 2, 66, 26, 1.8), G, { tone: 0.8 }).paint(shape([[66, 26], [82, 30], [78, 36], [66, 35]], { round: 0.2 }), R, { tone: 0.8 }).paint(ellipse(66, 24.6, 2.4, 2.4), G, { tone: 1.3 });
    horseBody(p, 47, 88, 1.75, W, { tone: 0.3, saddle: R }); horseHead(p, 47, 88, 1.75, W, { tone: 0.3 }); lady(p, 84, 92, 1.85, X, { veil: X, look: -0.8, skin: T, right: [4, -16] }); for (const t of [-20, -6, 8, 22]) p.paint(ellipse(92 + t * 0.12, 54, 1.4, 6, t), W, { tone: 0.9 }); king(p, 18, 93, 1.85, { look: 0.8, right: [7, -12], left: [-4, -9] }); p.paint(ellipse(33, 70, 2.6, 2.6), G, { tone: 1.3 }); return p;
  },
  // 비나를 새긴 금화의 틀
  sgCoin() {
    const p = palace({ ink: J, floor: O, frieze: G }); p.paint(ellipse(48, 38, 25, 25), G, { tone: 0.7 }).paint(ellipse(48, 38, 21.6, 21.6), G, { tone: 0.1 }); for (let k = 0; k < 28; k += 1) { const a = (k / 28) * Math.PI * 2; p.paint(ellipse(48 + Math.cos(a) * 23.2, 38 + Math.sin(a) * 23.2, 1.1, 1.1), G, { tone: 1.4 }); }
    p.paint(flat(33, 48, 26, 3), G, { tone: 1.1 }).paint(limb(34, 50, 1.2, 32, 30, 1.2), G, { tone: 1.1 }).paint(ellipse(43, 28, 4, 4.4), G, { tone: 1 }).paint(curve([[38, 33], [48, 33], [50, 47], [37, 48]]), G, { tone: 0.8 }).paint(limb(47, 46, 2.2, 58, 53, 1.8), G, { tone: 0.8 }).paint(curve([[44, 44], [50, 40], [56, 42], [52, 47]]), G, { tone: 1.3 }).paint(limb(55, 42, 1, 60, 30, 0.9), G, { tone: 1.3 }); for (const [a, b] of [[58, 33], [59, 31]]) p.line(G, 4, a, b, 49, 42, 0.7);
    table(p, 48, 94, 44, 13); coins(p, [[34, 80], [39, 81], [58, 80], [63, 81]], 1.3); king(p, 14, 92, 1.75, { look: 0.8, right: [5, -13], left: [-3, -9] }); tuner(p, 82, 92, 1.75, { look: -0.8, left: [-6, -14], right: [3, -10] }); return p;
  },
  // 글을 새기는 석수와 시인
  sgStone() {
    const p = dusk(); sun(p, 82, 32, 6); river(p, 46, 58, 0.2); earth(p, 57, D, 0.1); column(p, 52, 90, 80, 9, 0.8, 0.1); p.paint(ellipse(52, 90, 15, 3.2), O, { tone: 0.4 }); mason(p, 72, 88, 1.65, { look: -0.8, left: [-6, -14], right: [-3, -15] }); p.paint(limb(58, 66, 0.8, 63, 64, 1), I, { tone: 1 }); old(p, 22, 93, 1.85, { look: 0.8, right: [7, -13], left: [-4, -9] }); poet(p, 89, 95, 1.7, { look: -0.8, hair: I, left: [-4, -12], right: [2, -11] }); sheet(p, 83, 74, 8, 9); stones(p, 40, 95, 6, 4, 2); return p;
  },
  // 매듭을 푸는 아들과 옆방의 비나
  sgLast() {
    const p = palace({ night: true, ink: INK.india, floor: O, frieze: X }); p.paint(flat(58, 24, 28, 42), INK.dawn, { tone: 0.4 }).paint(flat(56, 21, 32, 4), G, { tone: 0.8 }); old(p, 73, 63, 1.1, { sit: true, look: -0.6 }); vina(p, 72, 62, 0.68); carpet(p, 78, 40, X); chest(p, 16, 92, 17, 10); son(p, 40, 86, 1.95, { sit: true, look: 0, left: [-5, -10], right: [5, -10] }); cordAt(p, 30, 73, 20, 3, 4); lamp(p, 64, 92, 24); return p;
  },
};
