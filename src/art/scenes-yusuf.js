import { camel, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { banner, flame, glitter, ridge, starry, waves } from './scene-parts.js';
import { bed } from './scenes-charlemagne.js';
import { field, palm, paving, sun } from './scenes-hellas.js';
import { barge } from './scenes-jeanne.js';
import { dunes } from './scenes-saladin.js';
import { chest, sheet, tentsFar, veiled } from './scenes-shapur.js';
import { bristle, cushion, daylight, dusk, galley, gloom, mud, turban } from './scenes-suleiman.js';
import { adobe, carpet, dust, goblet, kettledrum, minaret, mudWall, paper, pennant, smoke, snowPeaks, stones, tray } from './scenes-timur.js';

// 유수프 이븐 타슈핀 편의 장면. 얼굴을 가린 사람들과 흙벽, 낙타 떼는 옛 책의 말에서, 안달루스의 줄무늬 아치는 코르도바의 모스크에서 떠올렸다.
// 금이 간 나무 그릇은 이야기를 잇는 상징이다. 사람의 얼굴과 자리, 방의 모습은 게임용 각색이고, 죽은 사람은 그리지 않았다.

const M = INK.murabit, Z = INK.zenata, O = INK.ghomara, K = INK.castile, X = INK.sevilla, U = INK.umber, T = INK.tan;
const L = INK.leather, G = INK.bronze, C = INK.cream, W = INK.snow, R = INK.rome, D = INK.sand, E = INK.silver, B = INK.black, S = INK.steel, N = INK.stone, V = INK.leaf, A = INK.water, Y = INK.ginger, I = INK.iron, J = INK.adobe;
const spot = (p, x, y, r, ink, tone = 0.8) => p.paint(ellipse(x, y, r, r), ink, { tone });

// ---- 사람

// 얼굴 아래를 가린 사막 사람. low면 천을 턱 밑으로 내린다.
function mur(p, x, y, s, ink = D, cloth = M, { low = false, beard = null, arm = null, ...more } = {}) {
  turban(p, x, y, s, ink, { cloth, cap: cloth, skin: U, trim: cloth, beard, lift: more.sit ? 6.4 : 0, ...more });
  if (more.back) { p.paint(curve([[x + 1 * s, y - 22 * s], [x + 5 * s, y - 20 * s], [x + 5 * s, y - 10 * s], [x + 2.4 * s, y - 10 * s]]), cloth, { tone: 0.2 }); return; }
  const v = y + (more.sit ? 6.4 : 0) * s, d = low ? 2.8 : 0;
  p.paint(curve([[x - 3.7 * s, v - (19.6 - d) * s], [x, v - (18.9 - d) * s], [x + 3.7 * s, v - (19.6 - d) * s], [x + 3.6 * s, v - (16 - d) * s], [x, v - (14.4 - d) * s], [x - 3.6 * s, v - (16 - d) * s]]), cloth, { tone: 0.5, detail: (a, b) => (Math.floor((b * 1.2 + a * 0.3) / s + 60) % 2 ? -0.4 : 0.3) });
  p.paint(curve([[x + 3 * s, v - (19 - d) * s], [x + 5.4 * s, v - 16 * s], [x + 5 * s, v - 8 * s], [x + 3 * s, v - 8 * s]]), cloth, { tone: 0 });
  if (arm) p.paint(limb(x + 5 * s, y - 34 * s, 0.55 * s, x + 5 * s, y, 0.55 * s), L, { tone: 0.8 }).paint(shape([[x + 5 * s, y - 39 * s], [x + 6.3 * s, y - 35.4 * s], [x + 5 * s, y - 33 * s], [x + 3.7 * s, y - 35.4 * s]], { round: 0.8 }), S, { tone: 0.7 });
}
const yu = (p, x, y, s, more = {}) => mur(p, x, y, s, W, M, more);
const abu = (p, x, y, s, more = {}) => mur(p, x, y, s, D, W, { low: true, beard: E, ...more });
const sirr = (p, x, y, s, more = {}) => mur(p, x, y, s, M, C, more);
const troop = (p, xs, y, s, inks = [D, L, M], more = {}) => xs.forEach((x, i) => mur(p, x, y + (i % 2) * 2 * s, s, inks[i % inks.length], [M, C, D, B][i % 4], { arm: true, ...more }));
const izem = (p, x, y, s, more = {}) => { person(p, x, y, s, R, { skin: U, hat: R, robe: true, ...more }); if (!more.back) for (let k = -2; k < 3; k += 1) spot(p, x + k * 1.1 * s, y + (-15.4 - Math.abs(k) * 0.4 + (more.sit ? 6.4 : 0)) * s, 0.5 * s, k % 2 ? E : C, 1); };
const yuba = (p, x, y, s, more = {}) => mur(p, x, y, s, I, I, more);
const wassu = (p, x, y, s, more = {}) => turban(p, x, y, s, L, { cloth: D, cap: D, skin: U, trim: D, beard: E, lift: more.sit ? 6.4 : 0, ...more });
const harun = (p, x, y, s, more = {}) => turban(p, x, y, s, V, { cloth: C, cap: V, trim: C, beard: B, lift: more.sit ? 6.4 : 0, ...more });
const tamura = (p, x, y, s, more = {}) => { gown(p, x, y, s, INK.sea, B, { skin: U, ...more }); for (const d of [-1, 1]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(x + d * 4 * s, y - (18 - k * 2) * s, 1 * s, 1.1 * s), B, { tone: k % 2 ? 0.2 : 0.7 }); p.paint(limb(x - 3.4 * s, y - 23.4 * s, 0.6 * s, x + 3.4 * s, y - 23.4 * s, 0.6 * s), Y, { tone: 1 }); };
const zay = (p, x, y, s, more = {}) => { veiled(p, x, y, s, R, R, { skin: T, ...more }); p.paint(limb(x - 2.8 * s, y - 23.2 * s, 0.5 * s, x + 2.8 * s, y - 23.2 * s, 0.5 * s), G, { tone: 1.4 }); spot(p, x, y - 22.6 * s, 0.7 * s, A, 1.2); };
const granny = (p, x, y, s, more = {}) => veiled(p, x, y, s, INK.sea, M, { skin: U, ...more });
const muta = (p, x, y, s, more = {}) => turban(p, x, y, s, X, { cloth: W, cap: X, skin: INK.skin, trim: G, beard: L, lift: more.sit ? 6.4 : 0, ...more });
const judge = (p, x, y, s, more = {}) => turban(p, x, y, s, B, { cloth: C, cap: C, skin: INK.skin, trim: C, beard: E, long: 1.6, ...more });
const ali = (p, x, y, s, more = {}) => turban(p, x, y, s, C, { cloth: M, cap: M, skin: INK.skin, trim: M, lift: more.sit ? 6.4 : 0, ...more });
const knight = (p, x, y, s, more = {}) => { person(p, x, y, s, K, { skin: INK.pale, hat: S, robe: false, legs: S, ...more }); if (!more.back) p.paint(limb(x, y - 23 * s, 0.5 * s, x, y - 19.6 * s, 0.5 * s), S, { tone: 0.9 }); };
const maid = (p, x, y, s, ink, hair = L, more = {}) => gown(p, x, y, s, ink, hair, { skin: INK.skin, ...more });

// ---- 물건과 건물

// 금이 간 나무 그릇. flip이면 엎어 놓는다.
function bowl(p, x, y, s, { flip = false, water = true } = {}) {
  if (flip) { p.paint(curve([[x - 8 * s, y], [x - 6.4 * s, y - 5 * s], [x - 2.6 * s, y - 7 * s], [x + 2.6 * s, y - 7 * s], [x + 6.4 * s, y - 5 * s], [x + 8 * s, y]]), L, { tone: 1, detail: (a, b) => (Math.floor((b - y) / s * 0.8 + 40) % 2 ? -0.5 : 0.2) }).paint(ellipse(x, y - 7 * s, 2.8 * s, 0.9 * s), L, { tone: 1.6 }).line(B, 0, x + 3 * s, y - 1 * s, x + 2 * s, y - 5 * s, 0.5 * s); return; }
  p.paint(curve([[x - 8 * s, y - 7 * s], [x - 6.4 * s, y - 2 * s], [x - 2.6 * s, y], [x + 2.6 * s, y], [x + 6.4 * s, y - 2 * s], [x + 8 * s, y - 7 * s]]), L, { tone: 1, detail: (a, b) => (Math.floor((b - y) / s * 0.8 + 40) % 2 ? -0.5 : 0.2) });
  p.paint(ellipse(x, y - 7 * s, 8 * s, 2.3 * s), D, { tone: 0.8 }).paint(ellipse(x, y - 6.8 * s, 6.4 * s, 1.6 * s), water ? A : L, { tone: water ? 1.2 : -0.4 }).line(B, 0, x + 3 * s, y - 5.4 * s, x + 2 * s, y - 1.6 * s, 0.5 * s);
}
const small = (p, x, y, s = 0.4, more = {}) => bowl(p, x, y, s, more);
// 두 사람이 메는 하마 가죽 큰북
function great(p, x, y, s) {
  p.paint(curve([[x - 15 * s, y - 14 * s], [x - 14 * s, y - 4 * s], [x - 8 * s, y + 1 * s], [x + 8 * s, y + 1 * s], [x + 14 * s, y - 4 * s], [x + 15 * s, y - 14 * s]]), L, { tone: 0.6, detail: (a) => (Math.floor((a - x) / s * 0.5 + 40) % 3 === 0 ? -0.8 : 0.1) });
  p.paint(ellipse(x, y - 14 * s, 15.4 * s, 5.4 * s), D, { tone: 0.8 }).paint(ellipse(x, y - 14.4 * s, 12.6 * s, 4 * s), C, { tone: 1 });
  for (let k = -3; k <= 3; k += 1) p.line(C, 4, x + k * 4.2 * s, y - 9.6 * s, x + k * 3 * s, y - 0.6 * s, 0.7 * s);
}
// 네모난 마그레브의 첨탑
export const tower = (p, x, y, h, s = 1, tone = 0.2, ink = J) => {
  p.paint(flat(x - 4 * s, y - h, 8 * s, h), ink, { tone, detail: (a, b) => (Math.floor(b / s) % 6 === 0 ? -0.6 : 0.1) }).paint(flat(x - 4.6 * s, y - h - 1.4 * s, 9.2 * s, 2 * s), ink, { tone: tone + 0.5 }).paint(flat(x - 2 * s, y - h - 6 * s, 4 * s, 5 * s), ink, { tone: tone - 0.1 });
  spot(p, x, y - h - 7.4 * s, 1.3 * s, G, 1.2); for (const dy of [6, 14]) p.paint(flat(x - 1 * s, y - h + dy * s, 2 * s, 4 * s), B, { tone: 0.2 });
};
export const mosque = (p, x, y, s, { tone = 0, ink = J, h = 34 } = {}) => {
  p.paint(flat(x - 14 * s, y - 12 * s, 28 * s, 12 * s), ink, { tone, detail: (a, b) => (cloud(a, b * 2, 6, 3) - 0.5) * 1.2 });
  for (let k = -3; k <= 3; k += 1) p.paint(shape([[x + (k * 4 - 1.4) * s, y - 12 * s], [x + k * 4 * s, y - 14.4 * s], [x + (k * 4 + 1.4) * s, y - 12 * s]], { round: 0.1 }), ink, { tone: tone + 0.5 });
  for (const dx of [-7, 0]) p.paint(curve([[x + (dx - 2) * s, y], [x + (dx - 2.4) * s, y - 5 * s], [x + dx * s, y - 8.4 * s], [x + (dx + 2.4) * s, y - 5 * s], [x + (dx + 2) * s, y]]), L, { tone: -0.8 });
  tower(p, x + 10 * s, y, h * s, s, tone + 0.3, ink);
};
// 붉은 돌과 흰 돌을 번갈아 쌓은 말굽 아치
export function horseshoes(p, y, w = 24, { from = -12, to = 100, inside = B, tone = 0, wall = D } = {}) {
  p.paint(flat(from, y - 62, to - from, 62), wall, { tone: tone - 0.2, detail: (a, b) => (cloud(a, b, 9, 5) - 0.5) * 0.8 });
  // 아치 위의 무늬 띠와 작은 창
  p.paint(flat(from, y - 50, to - from, 5), M, { tone: tone + 0.3, detail: (a, b) => (Math.abs(((a + 48) % 8) - 4) + Math.abs(b - y + 47.5) < 2.6 ? 1.6 : 0) }).paint(flat(from, y - 44.6, to - from, 1.4), G, { tone: tone + 0.6 });
  for (let x = from + w / 4; x < to; x += w / 2) p.paint(curve([[x - 2.6, y - 52], [x - 3, y - 57], [x, y - 60], [x + 3, y - 57], [x + 2.6, y - 52]]), inside, { tone: tone - 0.2 });
  for (let x = from + w / 2; x < to; x += w) {
    p.paint(ellipse(x, y - 26, w * 0.48, w * 0.5), C, { tone: tone + 0.5, detail: (a, b) => (Math.floor(Math.atan2(b - y + 26, a - x) * 3.4 + 40) % 2 ? 0.4 : -2.2) });
    for (let k = 0; k < 11; k += 1) { const a = Math.PI * (k / 10), c = Math.cos(a), t = Math.sin(a); if (k % 2) p.paint(limb(x + c * w * 0.33, y - 26 - t * w * 0.35, 1.2, x + c * w * 0.45, y - 26 - t * w * 0.47, 1.6), R, { tone: tone + 0.2, edge: false }); }
    p.paint(curve([[x - w * 0.27, y], [x - w * 0.27, y - 17], [x - w * 0.33, y - 25], [x - w * 0.24, y - 32], [x, y - 26 - w * 0.36], [x + w * 0.24, y - 32], [x + w * 0.33, y - 25], [x + w * 0.27, y - 17], [x + w * 0.27, y]]), inside, { tone: tone + 0.2 });
    for (const d of [-1, 1]) p.paint(limb(x + d * w * 0.4, y - 1, 1.6, x + d * w * 0.4, y - 20, 1.5), W, { tone: tone + 0.4 }).paint(flat(x + d * w * 0.4 - 2.6, y - 22, 5.2, 2.6), G, { tone: tone + 0.7 });
  }
}
// 흙벽으로 둘러싼 방
export function room({ night = false, window = null, ink = J } = {}) {
  const p = new Pixels();
  p.paint(FULL, ink, { tone: night ? -1.1 : -0.1, detail: (x, y) => (cloud(x, y * 2, 9, 4) - 0.5) * 0.9 + (night ? 1.1 - Math.hypot(x - 48, y - 46) / 42 : 0) });
  p.paint(flat(0, 48, SIZE, 4), M, { tone: night ? -0.6 : 0.3, detail: (x, y) => (Math.abs((x % 8) - 4) + Math.abs(y - 50) < 2.6 ? 1.6 : 0) });
  if (window) { p.paint(curve([[38, 40], [36, 22], [48, 8], [60, 22], [58, 40]]), D, { tone: night ? 0 : 0.8 }).paint(curve([[40.4, 40], [38.8, 23], [48, 11], [57.2, 23], [55.6, 40]]), window, { tone: night ? 0.2 : 1.6 }); }
  for (let x = 4; x < SIZE; x += 12) p.paint(limb(x, 0, 1.8, x, 4, 1.8), L, { tone: 0.2 });
  p.paint(flat(0, 60, SIZE, 36), L, { tone: night ? -0.9 : -0.1, detail: (x, y) => (cloud(x * 0.7, y * 2, 8, 6) - 0.5) * 1.4 });
  return p;
}
export const lamp = (p, x, y) => { p.paint(limb(x, y - 14, 0.4, x, y - 4, 0.4), G, { tone: 0.4 }).paint(shape([[x - 3, y - 4], [x + 3, y - 4], [x + 2, y + 2], [x - 2, y + 2]], { round: 0.2 }), G, { tone: 1 }); spot(p, x, y - 1, 1.5, INK.dawn, 2.6); };
export const jarR = (p, x, y, s, ink = INK.terracotta) => p.paint(curve([[x - 2.4 * s, y], [x - 4.6 * s, y - 6 * s], [x - 2 * s, y - 10 * s], [x - 2.4 * s, y - 12.4 * s], [x + 2.4 * s, y - 12.4 * s], [x + 2 * s, y - 10 * s], [x + 4.6 * s, y - 6 * s], [x + 2.4 * s, y]]), ink, { tone: 0.6 });
export const oven = (p, x, y, s, lit = true) => { p.paint(curve([[x - 9 * s, y], [x - 8 * s, y - 8 * s], [x, y - 13 * s], [x + 8 * s, y - 8 * s], [x + 9 * s, y]]), J, { tone: 0.5, detail: (a, b) => (cloud(a, b, 4, 2) - 0.5) }).paint(curve([[x - 3.6 * s, y], [x - 3.6 * s, y - 4 * s], [x, y - 6.6 * s], [x + 3.6 * s, y - 4 * s], [x + 3.6 * s, y]]), B, { tone: 0.2 }); if (lit) flame(p, x, y - 0.6 * s, 0.34 * s); };
export const loaf = (p, x, y, s) => p.paint(ellipse(x, y, 4 * s, 2 * s), Y, { tone: 0.8 }).line(Y, 0, x - 2 * s, y - 0.6 * s, x + 2 * s, y - 0.8 * s, 0.4 * s);
export const river = (p, y, h, bend = 0, ink = A, tone = 0) => p.paint(shape([[-4, y], [24, y + bend], [52, y - bend], [76, y + bend], [100, y], [100, y + h], [76, y + h + bend], [52, y + h - bend], [24, y + h + bend], [-4, y + h]], { round: 0.4 }), ink, { tone, detail: (a, b) => (cloud(a * 0.4, b * 2.6, 8, 5) - 0.5) * 2.6 });
export const atlas = (p, y) => snowPeaks(p, y, 7);
const strait = (p, y, { ink = A, tone = 0, land = O } = {}) => { p.paint(curve([[52, y + 2], [60, y - 5], [68, y - 11], [76, y - 7], [84, y - 9], [99, y - 3], [99, y + 2]]), land, { tone: tone - 0.4 }); waves(p, ink, y, tone); };
const sand = (p, y, tone = 0) => dunes(p, y, tone);

export const YUSUF = {
  // 사막의 천막 앞, 할머니가 어린 유수프에게 그릇을 건넨다
  yuBowl() {
    const p = dusk(); sun(p, 74, 24, 6); ridge(p, D, 48, 10, 3, -0.8); sand(p, 46);
    camel(p, 74, 60, 0.7, { load: null });
    p.paint(curve([[-6, 66], [2, 44], [20, 30], [40, 42], [50, 66]]), L, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) }).paint(curve([[12, 66], [20, 46], [30, 66]]), B, { tone: 0.6 });
    granny(p, 34, 86, 1.5, { reach: 1 });
    person(p, 66, 88, 1.05, C, { skin: U, hat: B, robe: true, left: [-6, -12.6], right: [-3, -11.6] });
    bowl(p, 51, 73, 0.8);
    return p;
  },
  // 낙타를 타고 사막에서 나온 사람들
  yuVanguard() {
    const p = daylight(); sun(p, 16, 14, 6); ridge(p, J, 44, 16, 5, 0); sand(p, 44);
    for (const [x, y, s, c, h] of [[70, 58, 0.62, D, C], [40, 60, 0.66, L, M], [12, 62, 0.7, R, W]]) { camel(p, x, y, s, { load: c }); mur(p, x - 1, y - 13 * s, s * 0.78, D, h, { sit: true }); }
    pennant(p, 30, 60, 38, M);
    abu(p, 24, 94, 1.35); yu(p, 50, 95, 1.4, { arm: true }); harun(p, 77, 94, 1.3, { left: [-5, -12] });
    return p;
  },
  // 바닷가의 무덤과 낮은 벽
  yuTeacher() {
    const p = dusk(); sun(p, 66, 34, 6); waves(p, INK.sea, 40, -0.2); glitter(p, 66, 42); field(p, 54, D, -0.3);
    p.paint(flat(8, 52, 80, 9), J, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -0.7 : 0.2) }); for (const x of [14, 48, 82]) p.paint(flat(x - 3, 46, 6, 15), J, { tone: 0.5 });
    p.paint(curve([[30, 74], [36, 66], [60, 66], [66, 74]]), D, { tone: 0.6 }); stones(p, 48, 74, 20, 5, 8);
    p.paint(shape([[44, 66], [44, 56], [48, 52], [52, 56], [52, 66]], { round: 0.2 }), N, { tone: 0.8 });
    abu(p, 18, 92, 1.35); yu(p, 78, 93, 1.4); kneeler(p, 48, 93, 1.2, L, { hat: M, skin: U });
    return p;
  },
  // 아그마트의 뜰에서 헤어지는 사람들
  yuParting() {
    const p = daylight(); atlas(p, 44); field(p, 44, V, 0);
    adobe(p, 14, 58, 1.7, 0.1); adobe(p, 84, 56, 1.4, 0); palm(p, 32, 58, 0.72); field(p, 58, J, -0.1);
    camel(p, 10, 78, 0.8, { load: R });
    abu(p, 24, 94, 1.45, { right: [6, -13] }); zay(p, 50, 91, 1.5); yu(p, 77, 95, 1.45, { left: [-3, -12] });
    return p;
  },
  // 물루야강 가에 늘어선 군대와 네 깃발
  yuMuster() {
    const p = daylight(); ridge(p, J, 34, 14, 9, -0.2); field(p, 34, D, 0.2);
    for (const [y, s] of [[44, 0.42], [51, 0.48]]) for (let x = 3; x < 96; x += 6.4) mur(p, x, y, s, (x | 0) % 3 ? D : L, (x | 0) % 2 ? M : C, { arm: true });
    [[10, Y], [34, V], [60, B], [84, M]].forEach(([x, k]) => banner(p, k, x, 12, 40));
    river(p, 57, 10, 2); field(p, 68, D, 0);
    rider(p, 24, 93, 1.25, W, E, { hat: M, skin: U, run: false }); p.paint(curve([[23.4, 65.6], [28.6, 65.2], [29, 70], [25, 71.6]]), M, { tone: 0.6 });
    sirr(p, 60, 94, 1.35, { right: [5, -13] }); mur(p, 82, 95, 1.35, Y, D);
    return p;
  },
  // 손수 흙을 이기는 유수프
  yuMud() {
    const p = daylight(); atlas(p, 42); field(p, 42, J, 0.2); tentsFar(p, [80, 92], 52, 0.8, L); palm(p, 12, 54, 0.8);
    p.paint(flat(26, 34, 44, 24), J, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : (cloud(x, y, 6, 2) - 0.5)) }); for (const x of [30, 42, 54, 66]) p.paint(limb(x, 36, 1, x, 30, 1), L, { tone: 0.6 });
    p.paint(curve([[44, 58], [43, 48], [48, 43], [53, 48], [52, 58]]), L, { tone: -0.8 }); mud(p, 60, 0.1);
    izem(p, 80, 82, 1.2, { left: [-6, -14] }); bowl(p, 68, 68, 0.5, { water: false }); p.paint(ellipse(68, 64.6, 3, 1.6), J, { tone: 0.8 });
    p.paint(ellipse(48, 88, 20, 5), J, { tone: -0.2 }); kneeler(p, 36, 90, 1.45, C, { side: 1, hat: M, skin: U }); wassu(p, 13, 94, 1.3, { right: [6, -12] });
    p.paint(curve([[40, 86], [44, 80], [54, 79], [60, 86]]), J, { tone: 0.7 });
    return p;
  },
  // 하마 가죽 큰북
  yuDrum() {
    const p = daylight(); ridge(p, J, 40, 12, 2, 0); field(p, 40, D, 0.1); troop(p, [6, 18, 30, 66, 78, 90], 56, 0.72);
    for (const x of [24, 72]) banner(p, M, x, 18, 38); field(p, 60, D, -0.1);
    great(p, 48, 90, 1.25); izem(p, 48, 72, 1.25, { left: [-7, -11], right: [7, -19] });
    p.paint(limb(39.4, 58, 0.9, 42, 68, 0.9), L, { tone: 1 }).paint(limb(56.6, 48, 0.9, 62, 38, 0.9), L, { tone: 1 });
    yuba(p, 15, 95, 1.35, { left: [-3, -20], right: [3, -20] }); yu(p, 82, 95, 1.4);
    return p;
  },
  // 강을 사이에 둔 두 도시, 다리 위의 통역
  yuTwoCities() {
    const p = daylight(); ridge(p, O, 36, 14, 4, -0.3); field(p, 36, V, 0);
    for (let i = 0; i < 12; i += 1) adobe(p, i < 6 ? 3 + i * 6 : 60 + (i - 6) * 6.6, 47 - noise(i, 2, 4) * 7, 0.56, noise(i, 1, 4) * 0.6 - 0.2, noise(i, 4, 4) > 0.7);
    tower(p, 20, 50, 28, 0.9, 0.3); tower(p, 78, 50, 28, 0.9, 0.2); mudWall(p, 58, 9, { towers: [6, 34], to: 38 }); mudWall(p, 58, 9, { towers: [62, 90], from: 58, tone: 0.2 });
    p.paint(shape([[42, 44], [54, 44], [66, 98], [28, 98]], { round: 0.1 }), A, { tone: 0.2, detail: (x, y) => (cloud(x, y * 0.5, 6, 3) - 0.5) * 2.4 });
    field(p, 98, D); p.paint(shape([[-2, 60], [40, 60], [28, 98], [-2, 98]], { round: 0 }), D, { tone: 0 }).paint(shape([[56, 60], [98, 60], [98, 98], [67, 98]], { round: 0 }), D, { tone: 0.2 });
    p.paint(curve([[22, 84], [34, 75], [48, 72], [62, 75], [74, 84], [74, 90], [60, 82], [48, 79], [36, 82], [22, 90]]), N, { tone: 0.6, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) });
    oven(p, 13, 78, 0.9); oven(p, 84, 78, 0.9); person(p, 12, 95, 1.1, C, { skin: T, hat: Z, robe: true, right: [6, -13] }); person(p, 84, 95, 1.1, A, { skin: T, hat: R, robe: true, left: [-6, -13] });
    harun(p, 48, 79, 1.25, { left: [-6, -13], right: [6, -13] }); loaf(p, 40, 62, 1); loaf(p, 56, 62, 1); loaf(p, 20.4, 80, 0.9); loaf(p, 75.6, 80, 0.9);
    return p;
  },
  // 강에서 진 소식을 듣는 유수프
  yuSafir() {
    const p = gloom(); ridge(p, O, 38, 20, 11, -0.9); p.paint(curve([[56, 40], [60, 20], [70, 12], [84, 14], [92, 26], [98, 42]]), N, { tone: -0.5 }); mudWall(p, 17, 5, { from: 66, to: 88, towers: [70, 84], tone: -0.4 });
    field(p, 40, O, -0.8); river(p, 48, 11, 3, INK.sea, -0.4); for (const [x, t] of [[16, -8], [30, 5], [44, -3], [72, 7]]) p.paint(limb(x, 57, 0.7, x + t, 42, 0.7), L, { tone: 0.5 });
    standing(p, 24, 62, 0.62, L, { saddle: M }); field(p, 62, O, -0.4); tentsFar(p, [92], 70, 1, M);
    kneeler(p, 28, 92, 1.5, V, { side: 1, hat: V, skin: U }); tamura(p, 86, 91, 1.35); yu(p, 60, 94, 1.5);
    return p;
  },
  // 구름 위 산마루에서 처음 보는 바다
  yuCloudHill() {
    const p = daylight(); sun(p, 78, 12, 5); p.paint(curve([[34, 36], [46, 30], [58, 25], [68, 29], [80, 27], [99, 34], [99, 38], [34, 38]]), INK.far, { tone: 0.2 }); waves(p, A, 35, 0.3);
    for (const [x, y, r] of [[8, 54, 15], [30, 58, 17], [56, 56, 18], [82, 58, 17], [98, 54, 12]]) p.paint(ellipse(x, y, r, r * 0.42), W, { tone: 0.6, edge: false });
    p.paint(curve([[-4, 98], [-4, 72], [14, 66], [34, 70], [52, 63], [74, 69], [99, 66], [99, 98]]), O, { tone: -0.1, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 2 }); stones(p, 88, 74, 9, 5, 3);
    wassu(p, 24, 94, 1.45, { back: true, right: [8, -19] }); yu(p, 50, 92, 1.5, { back: true }); harun(p, 76, 94, 1.4, { left: [-8, -17] });
    return p;
  },
  // 허물어진 가운데 벽과 다시 피운 화덕
  yuOneWall() {
    const p = dusk(); tower(p, 14, 52, 34, 1, -0.2); tower(p, 80, 52, 34, 1, -0.2); for (let i = 0; i < 13; i += 1) adobe(p, 2 + i * 7.8, 50 - noise(i, 3, 3) * 6, 0.6, noise(i, 1, 3) * 0.5 - 0.5);
    field(p, 50, J, -0.4); mudWall(p, 64, 14, { towers: [6], to: 26, tone: -0.2 }); mudWall(p, 64, 14, { towers: [90], from: 72, tone: -0.2 }); stones(p, 34, 66, 12, 8, 3, J); stones(p, 64, 66, 12, 8, 6, J);
    for (const [x, y] of [[8, 74], [15, 77], [22, 74]]) jarR(p, x, y, 0.8);
    oven(p, 78, 84, 1.3); person(p, 60, 90, 1.25, A, { skin: T, hat: R, robe: true, right: [7, -10] });
    yu(p, 34, 94, 1.5, { boots: U }); tamura(p, 12, 95, 1.3);
    return p;
  },
  // 깔개 위의 두 사람과 천 마리 낙타
  yuCamels() {
    const p = daylight(); atlas(p, 36); field(p, 36, D, 0.2);
    for (let x = 4; x < 100; x += 13) camel(p, x, 45, 0.4, { load: [R, V, M, G][(x / 13 | 0) % 4] }); for (let x = -2; x < 100; x += 21) camel(p, x, 57, 0.62, { load: [G, M, R, V, K][(x / 21 + 1 | 0) % 5] });
    field(p, 61, D, 0); camel(p, 82, 74, 0.8, { load: null }); small(p, 81, 57, 0.42);
    carpet(p, 74, 38, R, 42); abu(p, 26, 88, 1.5, { sit: true, right: [6, -13] }); yu(p, 58, 88, 1.5, { sit: true });
    return p;
  },
  // 한 자리가 빈 방
  yuSeats() {
    const p = room({ window: INK.far }); carpet(p, 66, 40, M); lamp(p, 22, 22); lamp(p, 74, 22);
    cushion(p, 34, 76, 11, W); cushion(p, 62, 76, 11, R); p.paint(limb(56, 70, 0.7, 68, 70, 0.7), G, { tone: 1.2 });
    yu(p, 34, 76, 1.4, { sit: true, right: [6, -12] });
    mur(p, 10, 95, 1.3, D, M, { low: true }); harun(p, 88, 95, 1.35, { left: [-6, -13] }); paper(p, 78, 75, 8, 9); paper(p, 48, 90, 7, 6);
    return p;
  },
  // 강가의 늙은 수쿠트
  yuSukkut() {
    const p = dusk(); sun(p, 22, 26, 6); ridge(p, O, 40, 14, 8, -0.5); mosque(p, 78, 46, 0.7, { tone: -0.3 }); mudWall(p, 48, 6, { from: 54, towers: [60, 92], tone: -0.3 }); field(p, 48, V, -0.4); river(p, 54, 10, 2, A, -0.2); field(p, 66, D, -0.2);
    troop(p, [6, 17, 28], 78, 0.82, [M, D, L]); dust(p, [[20, 82, 12], [38, 80, 8]]);
    rider(p, 66, 93, 1.4, A, W, { hat: A, skin: INK.skin, hand: [8, -20] }); p.paint(curve([[76, 66], [82, 58], [85, 46], [88, 58], [80, 69]]), S, { tone: 1 }); p.paint(curve([[65.6, 61.6], [71, 61], [70.6, 67], [67.4, 70]]), W, { tone: 0.7 });
    great(p, 16, 95, 0.62);
    return p;
  },
  // 바다에 말을 몰아 넣은 알폰소
  yuSeaHorse() {
    const p = dusk(); sun(p, 20, 30, 7); strait(p, 40, { ink: INK.sea, land: INK.far, tone: 0 }); glitter(p, 20, 42);
    p.paint(curve([[-4, 98], [-4, 80], [20, 76], [44, 82], [70, 92], [80, 98]]), D, { tone: 0.2 });
    rider(p, 56, 80, 1.55, K, L, { hat: G, skin: INK.pale, run: false }); p.paint(shape([[54.6, 41], [54, 36.6], [56.6, 38.6], [58.6, 35.4], [60.6, 38.2], [62.6, 36.4], [62, 41]], { round: 0.1 }), G, { tone: 1.2 });
    p.paint(curve([[28, 82], [40, 76], [58, 77], [82, 75], [92, 82], [84, 86], [60, 84], [40, 88]]), W, { tone: 0.7, detail: (x, y) => (cloud(x, y * 2, 4, 2) - 0.5) * 2 });
    knight(p, 16, 93, 1.35, { spear: true });
    return p;
  },
  // 세비야의 궁전, 편지를 든 무타미드
  yuHerder() {
    const p = new Pixels(); horseshoes(p, 62, 32, { from: 0, to: 96, inside: INK.far, tone: 0.1 }); for (const x of [16, 48, 80]) { p.paint(flat(x - 8, 50, 16, 12), V, { tone: 0.2, detail: (a, b) => (cloud(a, b, 3, 2) - 0.5) * 2 }); for (const [dx, dy] of [[-4, 52], [2, 50], [5, 55]]) spot(p, x + dx, dy, 1.3, INK.dawn, 1.6); }
    paving(p, 62, C, -0.2); p.paint(curve([[36, 74], [48, 71], [60, 74], [60, 80], [48, 83], [36, 80]]), A, { tone: 0.8 }).paint(limb(48, 77, 0.6, 48, 68, 0.5), W, { tone: 1 });
    muta(p, 26, 94, 1.55, { right: [6, -14] }); paper(p, 37, 72, 9, 10); turban(p, 72, 94, 1.4, A, { cloth: C, cap: A, skin: INK.skin, left: [-6, -15], right: [6, -15] });
    return p;
  },
  // 잔잔해진 바다를 건너는 마지막 배
  yuCrossing() {
    const p = daylight(); sun(p, 80, 14, 6); strait(p, 42, { land: O, tone: 0.2 }); for (const [x, y, s] of [[18, 47, 0.3], [36, 45, 0.26], [70, 47, 0.3]]) barge(p, x, y, s);
    p.paint(limb(50, 76, 1.6, 50, 10, 1.3), L, { tone: 0.7 }).paint(curve([[52, 14], [66, 22], [82, 40], [90, 56], [70, 58], [52, 58]]), C, { tone: 0.7, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) }).paint(limb(50, 14, 1, 92, 57, 0.9), L, { tone: 0.8 });
    yu(p, 32, 78, 1.35, { left: [-5, -19], right: [5, -19] }); wassu(p, 14, 80, 1.1, { left: [-2, -20], right: [2, -20] }); tamura(p, 72, 79, 1.15);
    p.paint(curve([[-4, 70], [6, 76], [48, 78], [86, 76], [99, 66], [94, 86], [80, 93], [16, 93], [4, 86]]), L, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0.1) }).paint(limb(2, 76, 1.4, 94, 75, 1.4), M, { tone: 0.8 });
    p.paint(flat(0, 90, SIZE, 6), A, { tone: 0.5, detail: (x, y) => (cloud(x, y * 2, 6, 5) - 0.5) * 2 });
    return p;
  },
  // 등불 아래, 편지 뒷면의 한 줄
  yuLetter() {
    const p = new Pixels(); p.paint(FULL, L, { tone: -0.6, detail: (x, y) => 1 - Math.hypot(x - 48, y - 46) / 36 + (Math.floor(x + (x - 48) * (60 - y) * 0.01 + 40) % 10 === 0 ? -0.8 : 0) });
    p.paint(curve([[66, 62], [70, 36], [80, 22], [90, 36], [94, 62]]), INK.night, { tone: 0.6 }); for (const [x, y] of [[76, 38], [84, 34], [81, 46]]) p.dot(C, 4, x, y, 1.4, 1.4); river(p, 90, 0); tentsFar(p, [80], 60, 0.6, K);
    p.paint(flat(0, 62, SIZE, 34), R, { tone: -0.4, detail: (x, y) => (Math.abs((x % 12) - 6) + Math.abs((y % 10) - 5) < 2.6 ? 1.3 : 0) }); lamp(p, 48, 26);
    yu(p, 34, 84, 1.6, { sit: true, right: [6.4, -10] }); p.paint(flat(38, 78, 22, 3, -0.1), L, { tone: 0.8 }); sheet(p, 49, 74, 11, 7); p.line(B, 0, 45, 74, 53, 73.6, 1); p.paint(limb(45, 74, 0.6, 42.6, 66, 0.5), W, { tone: 1 });
    harun(p, 80, 94, 1.5, { left: [-6, -13], right: [5, -12] }); for (const [x, y] of [[66, 72], [69, 75], [72, 71], [90, 76]]) paper(p, x, y, 7, 8); small(p, 16, 90, 0.7);
    return p;
  },
  // 이긴 저녁에 온 소식
  yuNews() {
    const p = dusk(); sun(p, 14, 30, 6); ridge(p, L, 42, 10, 6, -0.7); field(p, 42, O, -0.7); river(p, 48, 7, 2, A, -0.2); tentsFar(p, [70, 84, 94], 47, 0.6, K); smoke(p, 78, 36, 0.8); field(p, 57, D, -0.5);
    for (const [x, y, t] of [[8, 66, 6], [26, 62, -5], [70, 64, 5], [90, 68, -6]]) p.paint(limb(x, y, 0.7, x + t, y - 12, 0.7), L, { tone: 0.4 }); p.paint(ellipse(18, 68, 5, 3), K, { tone: 0.2 }).paint(ellipse(84, 72, 4.6, 2.8), W, { tone: 0.2 });
    muta(p, 20, 94, 1.45, { left: [-8, -19], right: [8, -19] }); yu(p, 54, 94, 1.55); kneeler(p, 80, 93, 1.4, D, { side: -1, hat: C, skin: U });
    return p;
  },
  // 마라케시의 밤, 검은 밤과 흰 밤
  yuNight() {
    const p = room({ night: true, window: INK.night }); spot(p, 50, 21, 3.6, C, 1.6); for (const [x, y] of [[43, 26], [54, 31], [45, 34]]) p.dot(C, 4, x, y, 1.4, 1.4); lamp(p, 22, 28); lamp(p, 76, 28);
    carpet(p, 70, 40, M); cushion(p, 32, 84, 13, W); cushion(p, 68, 84, 13, V);
    yu(p, 32, 84, 1.5, { sit: true, left: [-2, -18] }); harun(p, 68, 84, 1.5, { sit: true, left: [-6, -13] }); paper(p, 56, 70, 11, 13); for (const y of [66, 69, 72]) p.line(B, 0, 52.6, y, 59, y - 0.4, 0.8);
    small(p, 49, 93, 0.6);
    return p;
  },
  // 깃발만 꽂힌 빈자리와 장부를 든 재판관
  yuTents() {
    const p = gloom(); ridge(p, D, 40, 16, 12, -0.4); mudWall(p, 38, 8, { from: 28, to: 72, towers: [32, 50, 68], ink: N, tone: -0.2 }); river(p, 42, 7, 2, INK.sea, 0); field(p, 50, D, -0.4);
    [[10, X], [28, A], [48, Y], [68, V], [86, INK.byzantium]].forEach(([x, k]) => { p.paint(limb(x, 66, 0.9, x, 34, 0.8), L, { tone: 0.6 }).paint(curve([[x + 0.6, 35], [x + 3, 36], [x + 3.4, 50], [x + 0.6, 52]]), k, { tone: 0.1 }); p.paint(ellipse(x + 2, 67, 6, 2), R, { tone: 0.2 }); });
    judge(p, 28, 94, 1.5, { right: [6, -12] }); p.paint(shape([[32, 74], [46, 72], [47, 83], [33, 85]], { round: 0.1 }), L, { tone: 0.6 }).paint(shape([[33.4, 75], [45, 73.4], [45.6, 81.6], [34.2, 83]], { round: 0.1 }), C, { tone: 0.8 }); for (const y of [76.6, 79]) p.line(B, 0, 35, y, 44, y - 1, 0.8);
    yu(p, 64, 94, 1.5); harun(p, 87, 95, 1.3);
    return p;
  },
  // 금잔 사이의 나무 그릇
  yuGranada() {
    const p = new Pixels(); horseshoes(p, 60, 24, { from: -12, to: 108, inside: L, tone: 0 }); paving(p, 60, C, -0.3); carpet(p, 72, 42, V);
    chest(p, 12, 78, 18, 10); for (const [x, y] of [[5, 66], [10, 64], [16, 66], [20, 67]]) goblet(p, x, y, 1.1); tray(p, 86, 74, 9); for (const [x, y] of [[81, 72], [86, 70], [91, 72]]) goblet(p, x, y, 1); for (let k = 0; k < 9; k += 1) spot(p, 74 + k * 2.4, 80 + Math.sin(k * 0.7) * 2, 1, W, 1.4);
    yu(p, 34, 93, 1.55, { right: [6.4, -12.6] }); bowl(p, 49, 76, 0.75); kneeler(p, 70, 93, 1.5, INK.fatimid, { side: -1, hat: W, skin: INK.skin }); p.paint(limb(64, 82, 0.8, 60, 88, 0.8), I, { tone: 0.9 }).paint(limb(60, 88, 0.8, 65, 92, 0.8), I, { tone: 0.9 });
    return p;
  },
  // 불타는 세비야의 강
  yuSeville() {
    const p = starry(); mudWall(p, 44, 12, { ink: D, tone: -0.5, towers: [8, 32, 56, 80] }); mosque(p, 44, 34, 0.6, { ink: D, tone: -0.5, h: 30 }); waves(p, INK.sea, 44, -0.4);
    for (const [x, y, s] of [[20, 58, 0.62], [62, 55, 0.54]]) { galley(p, x, y, s, { ink: X, tone: -0.4 }); for (const dx of [-8, 2, 10]) flame(p, x + dx, y - 3, 0.6 * s * 1.6); smoke(p, x + 2, y - 22, 0.7, -0.6); }
    for (let i = 0; i < 24; i += 1) p.dot(INK.dawn, 2 + (i % 3), Math.round(8 + noise(i, 1, 5) * 72), Math.round(60 + noise(i, 2, 5) * 12), 3 + (i % 3), 1);
    p.paint(curve([[-4, 98], [-4, 76], [30, 72], [66, 74], [99, 72], [99, 98]]), L, { tone: -0.4, detail: (x, y) => (cloud(x, y * 2, 7, 3) - 0.5) * 1.6 });
    muta(p, 34, 95, 1.55, { right: [8, -18] }); p.paint(curve([[45, 66], [52, 60], [56, 48], [58, 60], [49, 70]]), S, { tone: 1 }); sirr(p, 72, 95, 1.5, { left: [-4, -12] });
    return p;
  },
  // 아그마트에서 실을 잣는 딸들
  yuSpin() {
    const p = room({ window: INK.far }); p.paint(curve([[41, 36], [46, 22], [50, 28], [54, 24], [56, 36]]), W, { tone: 0.4 });
    maid(p, 14, 90, 1.35, INK.stone, L); maid(p, 36, 92, 1.3, INK.hide, B); for (const [x, y] of [[23, 72], [45, 74]]) { p.paint(limb(x, y - 12, 0.6, x, y + 6, 0.6), L, { tone: 0.8 }).paint(ellipse(x, y - 11, 3, 4), W, { tone: 0.8 }).paint(ellipse(x, y + 4, 2.6, 1.2), D, { tone: 0.8 }); p.line(W, 4, x, y - 8, x, y + 3, 0.7); }
    p.paint(ellipse(28, 92, 5, 3), W, { tone: 0.6 }); muta(p, 70, 88, 1.45, { sit: true, ink: X }); p.paint(limb(76, 91, 0.7, 88, 94, 0.7), I, { tone: 0.8 }); spot(p, 90, 94, 2, I, 0.8);
    bowl(p, 54, 95, 0.6, { flip: true });
    return p;
  },
  // 두 이름을 새긴 돈
  yuCaliph() {
    const p = room({ window: INK.far }); p.paint(curve([[41, 38], [42, 30], [48, 24], [54, 30], [55, 38]]), INK.egypt, { tone: 0.6 }); minaret(p, 53.6, 38, 15, 0.9, 0.5);
    p.paint(flat(22, 74, 52, 4, -0.1), L, { tone: 0.8 }); for (const x of [26, 70]) p.paint(limb(x, 78, 1.4, x, 90, 1.4), L, { tone: 0.2 });
    for (const [x, t] of [[36, 0], [60, 1]]) { p.paint(ellipse(x, 60, 11, 11), G, { tone: 1 }).paint(ellipse(x, 60, 9, 9), G, { tone: 0.6 }).paint(ellipse(x, 60, 6.6, 6.6), G, { tone: 1.1 }); for (const y of [56.6, 60, 63.4]) p.line(G, 0, x - 4 + t, y, x + 4 - t, y, 1); for (let k = 0; k < 14; k += 1) { const a = k * Math.PI / 7; p.dot(G, 0, x + Math.cos(a) * 7.8 - 0.5, 60 + Math.sin(a) * 7.8 - 0.5, 1.2, 1.2); } }
    yu(p, 13, 94, 1.45); harun(p, 84, 94, 1.45, { left: [-5, -14] }); sheet(p, 74, 72, 10, 12); spot(p, 76, 77, 1.6, R, 1);
    return p;
  },
  // 코르도바 궁전의 물길 곁
  yuHeir() {
    const p = new Pixels(); horseshoes(p, 62, 24, { from: -12, to: 108, inside: V, tone: 0.2 }); for (const x of [0, 24, 48, 72, 96]) for (const [dx, dy] of [[-3, 46], [2, 50], [4, 43]]) spot(p, x + dx, dy, 1.4, INK.dawn, 1.4);
    paving(p, 62, C, -0.1); p.paint(shape([[40, 62], [56, 62], [66, 98], [30, 98]], { round: 0 }), A, { tone: 0.6, detail: (x, y) => (cloud(x, y * 2, 5, 4) - 0.5) * 2 }); for (const [a, b, c] of [[40, 30, -1], [56, 66, 1]]) p.paint(limb(a, 62, 1, b, 98, 1.6), W, { tone: 0.6 });
    p.paint(ellipse(48, 74, 10, 3.6), W, { tone: 0.7 }).paint(ellipse(48, 73.4, 7.6, 2.4), A, { tone: 1.2 }).paint(limb(48, 73, 0.8, 48, 58, 0.6), W, { tone: 1.2 }); for (const d of [-1, 1]) p.paint(curve([[48, 58], [48 + d * 5, 60], [48 + d * 7, 71], [48 + d * 5.6, 70], [48 + d * 4, 62]]), W, { tone: 1, edge: false });
    yu(p, 19, 94, 1.5); ali(p, 77, 94, 1.55, { left: [-6, -13] });
    return p;
  },
  // 엎어 놓은 그릇
  yuLast() {
    const p = room({ window: INK.dawn }); p.paint(curve([[41, 38], [45, 30], [49, 33], [53, 28], [55.6, 38]]), J, { tone: 0.2 });
    bed(p, 10, 72, 50, M); p.paint(curve([[24, 74], [30, 65], [46, 64], [59, 70], [60, 76], [24, 77]]), D, { tone: 0.5, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.1) }); sleeper(p, 19, 67, 6, { skin: U, hat: M, beard: W });
    ali(p, 76, 92, 1.5, { left: [-6, -10] });
    p.paint(flat(54, 84, 18, 3, -0.1), L, { tone: 0.8 }); for (const x of [56, 70]) p.paint(limb(x, 87, 1, x, 95, 1), L, { tone: 0.2 }); bowl(p, 62, 84, 0.72, { flip: true });
    return p;
  },
};
