import { INK } from './palette.js';
import { elephant } from './people.js';
import { FULL, Pixels, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, glitter, ridge, starry, waves } from './scene-parts.js';
import { banyan, day, earth, folk, hut, lady, lamp, palace, pot, throne, tuft } from './scenes-chandragupta.js';
import { palm, sun } from './scenes-hellas.js';
import { boulders, flag, garlands, gopura, letters, parasol, pillar, temple } from './scenes-krishnadevaraya.js';
import { chest, floor, sheet, table, tentsFar, wall } from './scenes-shapur.js';
import { cushion, dusk } from './scenes-suleiman.js';
import { carpet, stones, tray } from './scenes-timur.js';
import { moon } from './scenes-zhuyuanzhang.js';

// 라젠드라 1세 편의 배경. 암코끼리로 정한 마을의 경계, 코끼리로 놓은 다리, 물로 된 기둥이라 부른 큰 못, 떠나는 함대, 벼를 주는 배움집은 동판과 비문에 나온다.
// 층층이 높아지는 사원은 탄자부르와 강가이콘다촐라푸람의 사원을 참고했다. 얼굴과 옷, 배의 자세한 생김새는 게임용 각색이다. 사람이 다치는 순간은 그리지 않았다.

const T = INK.tan, U = INK.umber, M = INK.mahogany;
const I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, V = INK.leaf, C = INK.cream, D = INK.sand, O = INK.stone, N = INK.night, E = INK.silver, Y = INK.yellow, A = INK.water, J = INK.adobe;
const X = INK.chola, Q = INK.kalyani;
const mod = (n, by) => ((n % by) + by) % by;

// ---- 사람

// 층층이 좁아지는 금관
function crown(p, x, y, s, gem = X, rows = 3) {
  for (let k = 0; k < rows; k += 1) p.paint(ellipse(x, y - (25 + k * 2.5) * s, (4.2 - k * 1) * s, 2 * s), G, { tone: 0.7 + k * 0.15 });
  p.paint(ellipse(x, y - (25.6 + rows * 2.5) * s, 0.8 * s, 1.1 * s), G, { tone: 1.4 }).paint(limb(x - 4 * s, y - 22.6 * s, 0.6 * s, x + 4 * s, y - 22.6 * s, 0.6 * s), G, { tone: 1.2 }).paint(ellipse(x, y - 24 * s, 0.9 * s, 1 * s), gem, { tone: 1.1 });
}
const royal = (gem, rows, ink) => (p, x, y, s, more = {}) => { folk(p, x, y, s, ink, { cap: null, sash: gem, tache: true, gold: 2, skin: U, ...more }); if (more.cap === undefined) crown(p, x, y + (more.sit ? 6.4 * s : 0), s, gem, rows); };
const king = royal(X, 3, X);
const father = (p, x, y, s, more = {}) => royal(X, 4, W)(p, x, y, s, { hair: E, ...more });
// 왕세자 때. 금관 대신 틀어 묶은 머리
const prince = (p, x, y, s, more = {}) => folk(p, x, y, s, X, { cap: 'knot', capInk: G, sash: G, gold: 2, tache: true, skin: U, ...more });
const boy = (p, x, y, s, cloth, more = {}) => folk(p, x, y, s, cloth, { cap: 'knot', capInk: cloth, sash: cloth, gold: 0, skin: M, ...more });
const mason = (p, x, y, s, more = {}) => folk(p, x, y, s, C, { cap: null, sash: D, gold: 0, skin: M, hair: I, ...more });
const mahout = (p, x, y, s, more = {}) => folk(p, x, y, s, C, { cap: 'turban', capInk: X, ball: X, sash: X, gold: 0, skin: M, ...more });
const general = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { cap: 'tied', sash: X, cord: true, hair: I, tache: true, gold: 1, skin: T, ...more });
const guard = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { spear: true, sash: X, cap: 'knot', capInk: X, tache: true, gold: 0, skin: U, ...more });
const sailor = (p, x, y, s, more = {}) => folk(p, x, y, s, C, { cap: 'turban', capInk: A, ball: C, sash: A, gold: 0, skin: M, tache: true, ...more });
const monk = (p, x, y, s, more = {}) => folk(p, x, y, s, Y, { cap: null, robed: true, robe: true, sash: Y, gold: 0, hair: I, skin: T, ...more });

// ---- 집과 물건

// 탄자부르처럼 층층이 높아지는 돌탑
function vimana(p, x, y, s, tone = 0) {
  for (let k = 0; k < 9; k += 1) {
    const w = (17 - k * 1.75) * s, top = y - (12 + k * 4.4) * s;
    p.paint(flat(x - w, top - 4.4 * s, w * 2, 4.8 * s), O, { tone: tone + 0.1 + k * 0.05, detail: (u) => (mod(u - x + 80, 3.4 * s) < 0.9 * s ? -1.1 : 0.3) }).paint(flat(x - w - 0.6 * s, top - 4.6 * s, w * 2 + 1.2 * s, 1 * s), D, { tone: tone + 0.5 });
  }
  p.paint(flat(x - 19 * s, y - 13 * s, 38 * s, 13 * s), O, { tone, detail: (u, v) => (mod(v - y, 4 * s) < 0.6 * s || mod(u - x + 80, 7 * s) < 0.8 * s ? -0.9 : 0.2) }).paint(flat(x - 3 * s, y - 9 * s, 6 * s, 9 * s), B, { tone: 0.4 });
  p.paint(curve([[x - 4.6 * s, y - 51 * s], [x - 5.4 * s, y - 55 * s], [x, y - 60 * s], [x + 5.4 * s, y - 55 * s], [x + 4.6 * s, y - 51 * s]]), O, { tone: tone + 0.6 }).paint(limb(x, y - 59 * s, 1 * s, x, y - 64 * s, 0.4 * s), G, { tone: 1.3 });
}
// 돛을 올린 큰 배
function ship(p, x, y, s, sail = C, side = 1, tone = 0) {
  const a = (dx, dy) => [x + side * dx * s, y + dy * s];
  p.paint(limb(...a(0, -6), 0.8 * s, ...a(0, -34), 0.6 * s), L, { tone: tone + 0.4 });
  p.paint(curve([a(-10, -31), a(0, -33), a(10, -30), a(12, -20), a(9, -10), a(0, -12), a(-10, -10), a(-8, -20)]), sail, { tone: tone + 0.7, detail: (u) => (mod(u - x, 4 * s) < 0.6 * s ? -0.9 : 0.2) }).paint(ellipse(...a(1, -21), 3.4 * s, 3.4 * s), X, { tone: tone + 0.8 });
  p.paint(curve([a(-17, -10), a(-13, -5), a(12, -5), a(19, -13), a(16, 0), a(10, 4), a(-10, 4), a(-15, 0)]), L, { tone: tone + 0.5, detail: (u, v) => (mod(v - y, 2.6 * s) < 0.6 * s ? -1 : 0.2) }).paint(limb(...a(-14, -4), 0.6 * s, ...a(14, -5), 0.6 * s), G, { tone: 0.8 });
  p.paint(ellipse(...a(15.4, -7), 0.9 * s, 0.9 * s), W, { tone: 1 }).dot(B, 0, ...a(15.6, -7), 0.7, 0.7);
}
const jar = (p, x, y, s) => { pot(p, x, y, s, G); p.paint(ellipse(x, y - 8 * s, 2.6 * s, 0.8 * s), A, { tone: 1.2 }); };
const stele = (p, x, y, w, h, tone = 0) => { p.paint(curve([[x - w, y], [x - w, y - h * 0.84], [x - w * 0.6, y - h], [x + w * 0.6, y - h], [x + w, y - h * 0.84], [x + w, y]]), O, { tone: tone + 0.6, detail: (u, v) => (noise(Math.floor(u), Math.floor(v), 4) > 0.9 ? -0.8 : 0.1) }).paint(flat(x - w - 2, y - 3, w * 2 + 4, 4), O, { tone: tone + 0.2 }); };
const umbrella = (p, x, y, h, s, ink = W) => p.paint(limb(x, y, 0.7 * s, x, y - h, 0.6 * s), G, { tone: 0.8 }).paint(curve([[x - 11 * s, y - h + 5 * s], [x - 7 * s, y - h - 1 * s], [x, y - h - 4 * s], [x + 7 * s, y - h - 1 * s], [x + 11 * s, y - h + 5 * s], [x, y - h + 3 * s]]), ink, { tone: 0.8, detail: (u) => (mod(u - x + 40, 4 * s) < 0.7 * s ? -0.9 : 0.2) }).paint(ellipse(x, y - h - 4.6 * s, 1.2 * s, 1.4 * s), G, { tone: 1.3 });
const paddy = (p, top) => p.paint(flat(0, top, 96, 96 - top), V, { tone: 0.3, detail: (x, y) => (mod(y - top, 5) < 0.8 ? 1.2 : mod(x + Math.floor((y - top) / 5) * 2, 3) < 0.8 ? -0.8 : 0.2) });
const rice = (p, x, y, w, h) => p.paint(curve([[x - w, y], [x - w * 0.5, y - h * 0.7], [x, y - h], [x + w * 0.5, y - h * 0.7], [x + w, y]]), Y, { tone: 0.6, detail: (u, v) => (noise(Math.floor(u * 1.4), Math.floor(v * 1.4), 3) > 0.7 ? -0.9 : 0.3) });

export const RAJENDRA = {
  // 별이 뜬 밤, 아기를 안은 왕비와 밤하늘을 가리키는 아이들
  rjStar() {
    const p = starry(); for (const [x, y, r] of [[60, 12, 2.6], [52, 8, 1], [67, 18, 1.1]]) p.paint(ellipse(x, y, r, r), INK.dawn, { tone: 2.6, edge: false }); p.paint(limb(60, 5, 0.5, 60, 19, 0.5), INK.dawn, { tone: 2.2, edge: false }).paint(limb(53, 12, 0.5, 67, 12, 0.5), INK.dawn, { tone: 2.2, edge: false });
    vimana(p, 20, 62, 0.62, -0.8); palm(p, 88, 66, 1, -0.5); earth(p, 60, D, -0.5); p.paint(flat(46, 60, 50, 4), O, { tone: 0 }).paint(flat(46, 64, 50, 32), O, { tone: -0.4, detail: (x, y) => (mod(y, 7) < 0.7 ? -0.8 : 0) });
    lady(p, 76, 89, 1.7, X, { veil: R, look: -0.6, skin: U, left: [-3.4, -11], right: [3, -11] }); p.paint(ellipse(75, 71, 7.4, 4.2, -12), W, { tone: 0.8 }).paint(ellipse(70, 69.6, 3, 2.9), U, { tone: 0.8 }); lamp(p, 92, 92, 24);
    boy(p, 26, 93, 1.5, X, { look: 0.8, right: [5.6, -22], left: [-3, -9], gold: 1 }); boy(p, 43, 94, 1.4, C, { look: 0.8, pose: 'hip' }); return p;
  },
  // 코끼리 앞에서 명을 받는 왕세자
  rjTusker() {
    const p = day(); vimana(p, 78, 58, 0.56, 0.1); palm(p, 6, 62, 1); earth(p, 57, D, 0.2); elephant(p, 40, 83, 1.65, { cloth: X }); p.paint(ellipse(66, 47, 3, 3), G, { tone: 1.2 });
    father(p, 84, 92, 1.75, { look: -0.8, left: [-6.4, -13], right: [4, -10] }); prince(p, 63, 94, 1.65, { look: 0.8, pose: 'fold' }); mahout(p, 12, 94, 1.5, { look: 0.8, right: [6, -14] }); tuft(p, [[30, 95], [48, 96]]); return p;
  },
  // 산골 마을에서 이름이 적힌 구리판을 받는 마니자
  rjName() {
    const p = day(); ridge(p, INK.far, 40, 16, 4, 0.2); ridge(p, V, 56, 15, 8, -0.2); hut(p, 17, 62, 0.72); hut(p, 82, 60, 0.6, -0.1); earth(p, 58, V, -0.1); for (const x of [36, 41, 60]) p.paint(limb(x, 62, 0.8, x, 44, 0.7), L, { tone: 0.3 }).paint(limb(x, 60, 1.6, x + 1, 46, 1.4), V, { tone: 0.7, detail: (a, b) => (mod(b, 3) < 1 ? -1 : 0.3) });
    prince(p, 30, 92, 1.95, { look: 0.8, right: [7.4, -13], left: [-4, -9] }); sheet(p, 47, 68, 11, 6, G); folk(p, 65, 93, 1.95, I, { capInk: R, ball: G, sash: G, tache: true, skin: T, look: -0.8, left: [-6.4, -12.6], right: [4, -9.6] }); lady(p, 86, 89, 1.35, V, { look: -0.8, skin: T, veil: W }); tuft(p, [[10, 94], [50, 95]]); return p;
  },
  // 등불 곁에서 옛 강가 이야기를 하는 아버지
  rjVow() {
    const p = palace({ night: true, ink: R, floor: O, frieze: X, open: true }); p.paint(flat(22, 52, 52, 16), A, { tone: -0.2, detail: (x, y) => (mod(y + Math.sin(x * 0.4), 3) < 0.7 ? 1 : 0) }); moon(p, 60, 28, 4.4); carpet(p, 78, 40, X);
    cushion(p, 28, 88, 17, G); father(p, 28, 81, 1.9, { sit: true, look: 0.8, right: [6.4, -13.6], left: [-5, -9.4] }); prince(p, 68, 84, 1.8, { sit: true, look: -0.8, pose: 'fold' }); lamp(p, 48, 92, 24); return p;
  },
  // 고향 사원에 켠 등잔
  rjLamp() {
    const p = temple({ night: true }); p.paint(flat(38, 18, 20, 48), B, { tone: 0.5 }); p.paint(ellipse(48, 44, 17, 21), INK.dawn, { tone: 0.2, edge: false, clip: (x, y) => x > 38 && x < 58 && y > 18 && y < 66 && noise(Math.floor(x * 2), Math.floor(y * 2), 5) < 0.6 - Math.hypot(x - 48, y - 48) / 40 });
    p.paint(limb(48, 76, 1.6, 48, 54, 1.4), G, { tone: 0.8 }).paint(ellipse(48, 76, 7, 2.4), G, { tone: 0.6 }).paint(curve([[40, 53], [56, 53], [52, 58], [44, 58]]), G, { tone: 1.1 }); flame(p, 48, 51, 0.8);
    p.paint(limb(68, 90, 1, 72, 40, 0.9), L, { tone: 0.8 }).paint(shape([[73, 31], [75, 41], [70, 41]], { round: 0.5 }), INK.steel, { tone: 0.9 }); prince(p, 24, 92, 1.95, { look: 0.8, pose: 'fold' }); lady(p, 81, 92, 1.75, V, { veil: C, look: -0.8, skin: U, hair: I, reach: [-6, -12] }); pot(p, 61, 94, 1, J); return p;
  },
  // 적의 비문을 베껴 온 두루마리
  rjStone() {
    const p = dusk(); ridge(p, INK.far, 48, 9, 6, 0); boulders(p, 60, 4, -0.2); earth(p, 60, D, -0.1); stele(p, 76, 76, 9, 36, -0.1); letters(p, 70, 45, 12, 22); flag(p, 91, 72, 34, Q);
    prince(p, 25, 92, 2, { look: 0.8, left: [-2, -11], right: [4, -12] }); mason(p, 56, 93, 1.8, { look: -0.8, left: [-6.4, -12.4], right: [-1, -10] }); sheet(p, 44, 70, 13, 16); tuft(p, [[8, 95], [90, 94]]); return p;
  },
  // 막 완성된 큰 사원과 담 앞의 장군
  rjTemple() {
    const p = day(); sun(p, 12, 13, 5); vimana(p, 58, 68, 0.98, 0.3); earth(p, 66, D, 0.2); wall(p, 72, 11, { ink: O, tone: 0.4, from: -2, to: 40, towers: [6] }); wall(p, 72, 11, { ink: O, tone: 0.4, from: 78, to: 98, towers: [88] }); palm(p, 91, 66, 0.7);
    prince(p, 22, 93, 1.75, { look: 0.8, pose: 'hip' }); general(p, 47, 94, 1.75, { look: -0.8, left: [-6, -13], right: [4.6, -10] }); mason(p, 80, 93, 1.45, { look: -0.8, right: [4, -14], left: [-4, -12] }); stones(p, 93, 95, 6, 6, 3); return p;
  },
  // 나란히 앉은 두 왕과 우산 두 개, 고모
  rjUmbrella() {
    const p = palace({ ink: R, floor: O, frieze: X }); garlands(p, 16); throne(p, 25, 76, 1.05, X); throne(p, 57, 76, 1.05, X); umbrella(p, 14, 76, 44, 0.95); umbrella(p, 67, 76, 40, 0.95); carpet(p, 78, 40, X, 42);
    father(p, 25, 71, 1.5, { sit: true, look: 0.6, pose: 'rest' }); king(p, 57, 71, 1.5, { sit: true, look: -0.6, pose: 'rest' }); lady(p, 83, 93, 1.75, W, { veil: W, look: -0.8, skin: U, hair: E, reach: [-6.4, -12] }); tray(p, 41, 92, 8); for (const x of [38, 42, 45]) p.paint(ellipse(x, 90, 1.7, 1.7), Y, { tone: 1 }); return p;
  },
  // 항구의 불교 사원과 스님
  rjVihara() {
    const p = day(); p.paint(flat(0, 44, 96, 18), INK.sea, { tone: 0.6, detail: (x, y) => (mod(y + Math.sin(x * 0.4), 3) < 0.7 ? 1 : 0) }); ship(p, 18, 54, 0.62, C, 1); ship(p, 38, 48, 0.4, INK.khmer, -1); earth(p, 60, D, 0.2);
    for (let k = 0; k < 4; k += 1) { const w = 15 - k * 3; p.paint(flat(74 - w, 50 - k * 11, w * 2, 12), J, { tone: 0.3 + k * 0.1, detail: (x, y) => (mod(y, 3) < 0.6 ? -0.7 : 0.1) }).paint(curve([[74 - w - 3, 51 - k * 11], [74 - w, 47 - k * 11], [74 + w, 47 - k * 11], [74 + w + 3, 51 - k * 11]]), L, { tone: 0.6 }); p.paint(flat(72, 53 - k * 11, 4, 6), B, { tone: 0.4 }); }
    p.paint(flat(59, 58, 30, 6), O, { tone: 0.4 }).paint(limb(74, 15, 1.2, 74, 6, 0.4), G, { tone: 1.3 }); palm(p, 93, 68, 0.8);
    king(p, 28, 93, 1.85, { look: 0.8, right: [7, -12.6], left: [-4, -9] }); sheet(p, 44, 69, 10, 7, G); monk(p, 62, 93, 1.8, { look: -0.8, left: [-6, -12.4], right: [2, -11] }); sailor(p, 85, 92, 1.45, { look: -0.8, pose: 'hip' }); return p;
  },
  // 상자에서 나온 옛 왕관들
  rjCrowns() {
    const p = palace({ ink: J, floor: O, frieze: X }); lamp(p, 6, 90, 24); guard(p, 88, 74, 1.2, { look: -0.8 }); table(p, 46, 92, 44, 14);
    for (const [x, rows, gem] of [[33, 3, INK.pandya], [47, 2, V], [60, 3, R]]) { const s = 1.05; crown(p, x, 78 + 23 * s, s, gem, rows); } p.paint(curve([[24, 77], [31, 82], [40, 79], [40, 81], [31, 84.4], [23, 79]]), G, { tone: 1.2 });
    king(p, 18, 84, 1.7, { look: 0.8, left: [-3, -10], right: [5, -10] }); folk(p, 76, 87, 1.75, Y, { cap: 'tied', sash: L, gold: 0, hair: I, skin: U, look: -0.8, pose: 'fold' }); return p;
  },
  // 바나나밭으로 들어간 암코끼리
  rjBoundary() {
    const p = day(); paddy(p, 54); ridge(p, V, 54, 6, 3, -0.3); for (const x of [6, 14, 82, 91]) palm(p, x, 60, 0.75); p.paint(curve([[-2, 90], [20, 82], [48, 84], [74, 80], [98, 84], [98, 98], [-2, 98]]), D, { tone: 0.2 });
    for (const [x, y] of [[70, 74], [80, 78], [90, 74]]) { p.paint(limb(x, y, 1.6, x, y - 14, 1.3), V, { tone: 0.2 }); for (const t of [-60, -26, 8, 40, 70]) p.paint(ellipse(x + t * 0.09, y - 17 + Math.abs(t) * 0.05, 1.8, 7, t), V, { tone: 0.9 }); p.paint(ellipse(x + 2, y - 11, 1.8, 2.8), Y, { tone: 1 }); }
    elephant(p, 46, 80, 1.15, { cloth: X }); boy(p, 22, 93, 1.6, X, { look: 0.8, cap: 'turban', capInk: C, ball: X, left: [-5, -20], right: [5, -20] }); folk(p, 80, 94, 1.6, C, { cap: 'tied', sash: Q, hair: E, beard: E, cord: true, skin: T, look: -0.8, right: [4, -12], left: [-3, -12] }); sheet(p, 78, 74, 7, 8); return p;
  },
  // 두 아들과 나란히 선 왕
  rjPrince() {
    const p = palace({ ink: R, floor: D, frieze: X, open: true }); vimana(p, 48, 66, 0.55, 0.4); garlands(p, 16); carpet(p, 80, 42, X); umbrella(p, 49, 80, 50, 0.9);
    king(p, 26, 92, 1.95, { look: 0.8, right: [6, -13], left: [-4, -9] }); royal(V, 2, C)(p, 60, 92, 1.8, { look: -0.8, pose: 'fold' }); folk(p, 84, 90, 1.6, INK.india, { cap: 'knot', capInk: G, sash: G, tache: true, skin: U, look: -0.8, pose: 'hip' }); return p;
  },
  // 칸치의 밤, 북쪽 지도와 시인
  rjKanchi() {
    const p = palace({ night: true, ink: INK.india, floor: O, frieze: X, open: true }); gopura(p, 62, 66, 0.62, -0.6); gopura(p, 36, 66, 0.44, -0.7); lamp(p, 90, 90, 28); table(p, 50, 92, 42, 13);
    p.paint(shape([[32, 76], [68, 75], [71, 80], [29, 81]], { round: 0 }), D, { tone: 0.9 }); p.line(A, 2, 34, 78, 64, 77.4, 1); for (const [x, y] of [[40, 77], [52, 79], [60, 77]]) p.paint(ellipse(x, y, 1.5, 1.2), x > 50 ? Q : X, { tone: 1 });
    king(p, 18, 90, 1.95, { look: 0.8, right: [7, -9.6], left: [-3, -9] }); folk(p, 48, 73, 1.35, INK.iron, { cap: 'turban', capInk: X, ball: G, sash: X, tache: true, skin: M, look: 0.4, pose: 'fold' }); folk(p, 81, 92, 1.75, C, { cap: 'loose', cord: true, sash: X, gold: 0, skin: T, look: -0.8, left: [-5, -12.6], right: [3, -11] }); sheet(p, 71, 69, 9, 7); return p;
  },
  // 빈 항아리를 메고 떠나는 군대
  rjErrand() {
    const p = dusk(); sun(p, 70, 30, 7); ridge(p, INK.far, 50, 10, 5, 0); earth(p, 54, D, 0); tentsFar(p, [8, 26], 57, 0.9, X); p.paint(curve([[50, 55], [58, 55], [72, 76], [60, 98], [20, 98], [50, 76]]), D, { tone: 0.5 });
    for (const [x, y, s] of [[56, 58, 0.36], [61, 62, 0.5], [68, 69, 0.75], [73, 79, 1.05]]) { boy(p, x, y, s, C, { back: true, right: [4, -20], left: [-4, -20] }); jar(p, x, y - 25 * s, s * 0.8); }
    king(p, 21, 92, 1.95, { look: 0.8, right: [7, -16], left: [-4, -9] }); general(p, 47, 93, 1.75, { look: -0.8, left: [-5, -14], right: [4, -9] }); jar(p, 88, 94, 1.3); jar(p, 78, 96, 1); flag(p, 92, 72, 36, X, -1); return p;
  },
  // 물속에 줄지어 선 코끼리 다리
  rjBridge() {
    const p = day(); ridge(p, V, 44, 9, 7, -0.1); for (const x of [6, 18, 86]) palm(p, x, 48, 0.55); p.paint(flat(0, 44, 96, 34), A, { tone: 0.5, detail: (x, y) => (mod(y + Math.sin(x * 0.4) * 1.2, 4) < 0.8 ? 1.1 : 0) });
    for (const [x, s] of [[78, 0.95], [48, 0.95], [18, 0.95]]) elephant(p, x, 72, s, { cloth: null }); p.paint(FULL, A, { tone: 0.7, clip: (x, y) => y > 62 + Math.sin(x * 0.5) * 0.8 && y < 78, detail: (x, y) => (mod(y + Math.sin(x * 0.4) * 1.2, 4) < 0.8 ? 1.2 : 0) });
    for (const x of [16, 32, 47, 62, 77]) guard(p, x, 53, 0.62, { look: 0.8 }); p.paint(flat(0, 49.6, 96, 2.4), L, { tone: 0.6, detail: (x) => (mod(x, 5) < 1 ? -1 : 0.2) }); earth(p, 78, D, 0.1); lady(p, 28, 96, 1.35, V, { veil: C, skin: U, hair: I, look: 0.8 }); mahout(p, 66, 96, 1.4, { look: -0.8, right: [5, -20] }); jar(p, 48, 95, 1); return p;
  },
  // 고다바리 강가에 도착한 물항아리
  rjGodavari() {
    const p = dusk(); sun(p, 22, 32, 6); ridge(p, INK.far, 46, 12, 9, 0.1); waves(p, A, 46, 0.1); glitter(p, 24, 47); earth(p, 66, D, 0); for (const [x, y, s] of [[10, 78, 1], [21, 83, 1.15], [34, 80, 1.05]]) jar(p, x, y, s);
    for (const [x, y] of [[72, 73], [86, 76]]) { mason(p, x, y, 1.05, { look: -0.8, hair: B, right: [4.4, -19], left: [-3, -10] }); jar(p, x + 4.6, y - 19, 0.7); } king(p, 32, 94, 1.85, { look: -0.4, left: [-6, -8.6], right: [4, -9] }); general(p, 60, 94, 1.7, { look: -0.8, pose: 'fold' }); return p;
  },
  // 조카의 즉위식
  rjVengi() {
    const p = palace({ ink: INK.india, floor: O, frieze: G }); garlands(p, 16); throne(p, 48, 74, 1.15, INK.india); parasol(p, 48, 34, 14, 0.95); carpet(p, 78, 42, R); royal(INK.india, 3, W)(p, 48, 69, 1.6, { sit: true, look: -0.6, skin: T, pose: 'fold' });
    king(p, 18, 92, 1.85, { look: 0.8, right: [6.6, -13.6], left: [-4, -9] }); lady(p, 78, 91, 1.75, R, { veil: G, look: -0.8, skin: U, reach: [-5.4, -12] }); for (const x of [60, 66]) p.paint(ellipse(x, 90, 2, 1.8), Y, { tone: 1 }); pot(p, 34, 92, 0.9, G); return p;
  },
  // 갠지스의 물을 붓는 큰 못과 새 도읍의 사원
  rjLake() {
    const p = day(); vimana(p, 70, 48, 0.66, 0.3); for (const x of [6, 16, 27, 92]) palm(p, x, 49, 0.6); p.paint(flat(0, 47, 96, 26), A, { tone: 0.7, detail: (x, y) => (mod(y + Math.sin(x * 0.4), 4) < 0.8 ? 1.1 : 0) }); p.paint(FULL, O, { tone: 0.6, clip: (x, y) => y > 47 && y < 62 && Math.abs(x - 70) < (62 - y) * 0.62 && mod(y + Math.sin(x), 3) > 0.9 });
    p.paint(flat(0, 70, 96, 5), O, { tone: 0.5, detail: (x) => (mod(x, 7) < 0.8 ? -1 : 0.2) }).paint(flat(0, 75, 96, 21), D, { tone: 0.1 }); elephant(p, 40, 64, 0.5, { cloth: null }); p.paint(FULL, A, { tone: 0.9, clip: (x, y) => x > 28 && x < 56 && y > 60 && y < 66 });
    king(p, 26, 94, 1.85, { look: 0.8, right: [7, -14], left: [6, -11] }); jar(p, 41, 72, 0.95); p.paint(curve([[44, 66], [49, 68], [51, 78], [49, 78], [46, 70]]), A, { tone: 1.3 }); mason(p, 82, 94, 1.75, { look: -0.8, pose: 'hip' }); p.paint(limb(91, 78, 1, 94, 93, 0.9), I, { tone: 0.9 }); return p;
  },
  // 항구를 떠나는 많은 배
  rjShips() {
    const p = dusk(); sun(p, 60, 34, 7); p.paint(flat(0, 40, 96, 40), INK.sea, { tone: 0.2, detail: (x, y) => (mod(y + Math.sin(x * 0.4) * 1.2, 4) < 0.8 ? 1 : 0) }); glitter(p, 60, 42); for (const [x, y, s] of [[8, 43, 0.24], [24, 42, 0.26], [42, 43, 0.28], [76, 43, 0.28], [90, 44, 0.3]]) ship(p, x, y, s, C, 1);
    ship(p, 32, 56, 0.55, W, 1); ship(p, 74, 64, 0.9, C, 1); earth(p, 78, D, 0); king(p, 19, 95, 1.8, { look: 0.8, right: [6.6, -17], left: [-4, -9] }); sailor(p, 47, 96, 1.55, { look: 0.8, pose: 'hip' }); monk(p, 90, 96, 1.4, { look: -0.8, pose: 'fold' }); return p;
  },
  // 문밖에 선 아이와 배움집
  rjSchool() {
    const p = temple(); p.paint(flat(34, 18, 34, 48), INK.dawn, { tone: 0.9 }); for (const x of [40, 62]) palm(p, x, 62, 0.6); floor(p, 66, O, 0.2, 50); pillar(p, 28, 72, 60, 1, 0.1); pillar(p, 71, 72, 60, 1, 0.1);
    for (const [x, y] of [[8, 74], [19, 79], [8, 87], [20, 92]]) boy(p, x, y - 4, 1.05, C, { sit: true, look: 0.8, pose: 'fold' }); general(p, 40, 80, 1.4, { look: -0.8, sash: Y, left: [-5, -14], right: [3, -10] }); rice(p, 57, 94, 12, 11); boy(p, 86, 91, 1.55, D, { look: -0.8, pose: 'fold' }); king(p, 66, 82, 1.3, { look: 0.8, right: [5, -11], left: [-4, -9] }); return p;
  },
  // 숲속 불가에서 자라는 아이
  rjHidden() {
    const p = starry(); moon(p, 18, 13, 5); ridge(p, V, 52, 20, 3, -0.9); ridge(p, V, 62, 14, 7, -0.6); earth(p, 60, V, -0.9); banyan(p, 80, 68, 1, -0.7); hut(p, 24, 70, 0.75, -0.6, false); p.paint(curve([[21, 70], [21, 64], [24, 61], [27, 64], [27, 70]]), INK.dawn, { tone: 1.2 });
    flame(p, 46, 82, 0.95); for (const d of [-1, 1]) p.paint(limb(46 - d * 6, 86, 1.3, 46 + d * 6, 84, 1.2), L, { tone: 0.5 }); boy(p, 60, 86, 1.5, Y, { sit: true, look: -0.8, gold: 1, skin: U, pose: 'fold' }); lady(p, 30, 93, 1.55, C, { veil: C, look: 0.8, skin: U, hair: E }); folk(p, 83, 94, 1.65, C, { spear: true, sash: V, cap: 'tied', skin: M, look: -0.8, tache: true, gold: 0 }); return p;
  },
  // 크메르 왕이 보낸 전차와 낯선 이름의 편지
  rjGuests() {
    const p = day(); vimana(p, 16, 58, 0.6, 0.2); earth(p, 57, D, 0.2); palm(p, 92, 62, 0.8);
    p.paint(shape([[46, 68], [82, 68], [86, 58], [80, 55], [48, 60]], { round: 0.2 }), INK.khmer, { tone: 0.7 }).paint(limb(45, 68, 1.4, 86, 68, 1.4), G, { tone: 1.1 }).paint(limb(84, 66, 1.2, 96, 60, 1), G, { tone: 0.9 }).paint(limb(50, 60, 1, 50, 38, 0.9), G, { tone: 0.8 }).paint(curve([[40, 42], [44, 36], [50, 33], [56, 36], [60, 42]]), R, { tone: 0.7 });
    for (const x of [54, 76]) { p.paint(ellipse(x, 72, 8.4, 8.4), G, { tone: 0.9 }).paint(ellipse(x, 72, 6.6, 6.6), D, { tone: 0.1 }); for (let k = 0; k < 8; k += 1) { const a = (k / 8) * Math.PI * 2; p.paint(limb(x, 72, 0.6, x + Math.cos(a) * 7, 72 + Math.sin(a) * 7, 0.6), G, { tone: 0.9 }); } p.paint(ellipse(x, 72, 1.8, 1.8), G, { tone: 1.3 }); }
    king(p, 23, 93, 1.9, { look: 0.8, pose: 'hip' }); folk(p, 48, 95, 1.7, C, { cap: 'tied', robed: true, robe: true, sash: Q, hair: E, beard: E, skin: T, look: -0.8, left: [-4.6, -13], right: [1, -11] }); sheet(p, 41, 73, 11, 9); mahout(p, 82, 95, 1.5, { look: -0.8, pose: 'fold' }); return p;
  },
  // 나란히 선 작은 사당 셋
  rjShrines() {
    const p = dusk(); ridge(p, INK.far, 48, 8, 4, 0); earth(p, 54, V, -0.3); for (const [x, y] of [[20, 66], [48, 64], [76, 66]]) { vimana(p, x, y, 0.5, 0); p.paint(limb(x, y + 4, 0.8, x, y + 1, 0.8), G, { tone: 0.8 }); flame(p, x, y + 1, 0.3); }
    p.paint(curve([[40, 70], [56, 70], [72, 98], [24, 98]]), D, { tone: 0.3 }); king(p, 32, 94, 1.75, { look: 0.6, pose: 'fold', hair: E }); folk(p, 64, 95, 1.7, I, { cap: 'turban', capInk: X, ball: G, sash: X, tache: true, skin: M, look: -0.6, pose: 'fold' }); tuft(p, [[8, 92], [88, 92]]); return p;
  },
  // 저녁 못가의 늙은 왕과 비워 둔 돌
  rjLast() {
    const p = dusk(); sun(p, 28, 34, 7); vimana(p, 78, 52, 0.6, -0.3); p.paint(flat(0, 50, 96, 20), A, { tone: 0.1, detail: (x, y) => (mod(y + Math.sin(x * 0.4), 4) < 0.8 ? 1 : 0) }); glitter(p, 28, 52); elephant(p, 34, 66, 0.62, { cloth: null }); p.paint(FULL, A, { tone: 0.4, clip: (x, y) => x > 18 && x < 54 && y > 61 && y < 69, detail: (x, y) => (mod(y + Math.sin(x * 0.4), 4) < 0.8 ? 1 : 0) });
    p.paint(curve([[47, 60], [50, 51], [56, 49], [60, 53], [55, 52], [51, 56], [49, 61]]), A, { tone: 1.6, edge: false }); earth(p, 69, D, -0.1); stele(p, 72, 92, 11, 40, 0); letters(p, 64, 57, 16, 24); cushion(p, 25, 92, 15, X); king(p, 25, 85, 1.8, { sit: true, look: 0.6, hair: E, pose: 'rest' }); mason(p, 50, 95, 1.6, { look: 0.8, right: [5, -13], left: [-3, -9], hair: E }); return p;
  },
};
