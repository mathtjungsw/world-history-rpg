import { camel, ox } from './beasts.js';
import { INK } from './palette.js';
import { elephant } from './people.js';
import { FULL, Pixels, SIZE, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flame, glitter, ridge } from './scene-parts.js';
import { coins, crag, day, earth, lamp, pot, tuft } from './scenes-chandragupta.js';
import { palm, sun } from './scenes-hellas.js';
import { chest, sheet, table, tentsFar } from './scenes-shapur.js';
import { dusk } from './scenes-suleiman.js';
import { acacia, folk, hut, lady } from './scenes-sundiata.js';
import { smoke, stones } from './scenes-timur.js';

// 에자나 편의 배경. 창문을 새긴 높은 돌기둥과 나무를 끼운 돌벽, 돌 왕좌는 악숨에 남은 것을 참고했다.
// 빵과 저울, 등받이 없는 의자, 두 강의 물빛은 이야기에 맞추어 지었다. 사람이 다치거나 물에 빠지는 순간은 그리지 않았다.

const M = INK.mahogany, U = INK.umber, T = INK.tan;
const I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, V = INK.leaf, C = INK.cream, D = INK.sand, O = INK.stone, E = INK.silver, Y = INK.yellow, A = INK.water, J = INK.adobe;
const X = INK.aksum, Z = INK.agwezat, N = INK.noba;
const mod = (n, by) => ((n % by) + by) % by;

// ---- 사람

// 금화의 머릿수건. 이마에서 뒤로 넘겨 묶는다
const cloth = (p, x, y, s, ink, disc = false) => {
  p.paint(curve([[x + 3.4 * s, y - 23.4 * s], [x + 7.4 * s, y - 22 * s], [x + 6.8 * s, y - 17 * s], [x + 5 * s, y - 18 * s]]), ink, { tone: 0.2 });
  p.paint(curve([[x - 4.4 * s, y - 21.4 * s], [x - 4.6 * s, y - 25.2 * s], [x - 1.8 * s, y - 28 * s], [x + 2 * s, y - 27.8 * s], [x + 4.7 * s, y - 25 * s], [x + 4.4 * s, y - 21.4 * s], [x, y - 23 * s]]), ink, { tone: 0.6, detail: (u, v) => (Math.floor(Math.atan2(v - y + 20 * s, u - x) * 9 + 60) % 3 === 0 ? -1.3 : 0.3) });
  p.paint(limb(x - 4.3 * s, y - 22 * s, 0.6 * s, x + 4.3 * s, y - 22 * s, 0.6 * s), G, { tone: 1.1 }); if (disc) p.paint(ellipse(x, y - 25 * s, 1.2 * s, 1.2 * s), G, { tone: 1.4 }).paint(ellipse(x, y - 25 * s, 0.5 * s, 0.5 * s), R, { tone: 1 });
};
const scarfed = (ink, band, base = {}, disc = false) => (p, x, y, s, more = {}) => { folk(p, x, y, s, ink, { chain: true, ...base, ...more }); cloth(p, x, y + (more.sit ? 6.4 * s : 0), s, band, disc); };
const king = scarfed(X, W, { beard: INK.hair, long: 0.1 }, true);
const ousanas = scarfed(R, C, { hat: I, beard: I, long: 0.4 }, true);
const saizana = scarfed(C, X, {});
const hadefa = scarfed(C, C, { chain: X });
const scribe = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { on: 'turban', band: W, beard: I, long: 0.3, ...more });
const mason = (p, x, y, s, more = {}) => folk(p, x, y, s, O, { hat: I, beard: I, long: 0.2, robe: false, legs: D, ...more });
const healer = (p, x, y, s, more = {}) => lady(p, x, y, s, W, W, { print: false, ...more });
const camelman = (p, x, y, s, more = {}) => folk(p, x, y, s, D, { on: 'turban', band: D, skin: U, ...more });
const guide = (p, x, y, s, more = {}) => folk(p, x, y, s, A, { robe: false, legs: C, ...more });
const mahout = (p, x, y, s, more = {}) => folk(p, x, y, s, G, { on: 'turban', band: C, robe: false, legs: C, ...more });
const captain = (ink, on = 'dome') => (p, x, y, s, more = {}) => folk(p, x, y, s, ink, { on, band: ink, trim: G, robe: false, legs: C, ...more });
const guard = (p, x, y, s, more = {}) => scarfed(W, W, { robe: false, legs: C, spear: true, chain: false })(p, x, y, s, more);
const beja = (p, x, y, s, more = {}) => { folk(p, x, y, s, J, { skin: U, robe: false, legs: C, ...more }); if (!more.back) p.paint(curve([[x - 4.4 * s, y - 18 * s], [x - 6.4 * s, y - 24 * s], [x - 3.4 * s, y - 29 * s], [x + 3.4 * s, y - 29 * s], [x + 6.4 * s, y - 24 * s], [x + 4.4 * s, y - 18 * s], [x + 3.6 * s, y - 23 * s], [x, y - 24.4 * s], [x - 3.6 * s, y - 23 * s]]), INK.hair, { tone: 0.6 }); };
const nomad = (p, x, y, s, more = {}) => folk(p, x, y, s, Z, { on: 'turban', band: Z, skin: U, beard: INK.hair, long: 0.4, chain: true, ...more });
const kid = (p, x, y, s, more = {}) => folk(p, x, y, s, Y, { robe: true, print: true, ...more });

// ---- 물건과 집

// 층층이 창을 새긴 악숨의 돌기둥
function stela(p, x, y, h, w, tone = 0) {
  p.paint(shape([[x - w, y], [x - w * 0.72, y - h * 0.93], [x - w * 0.5, y - h * 0.98], [x, y - h], [x + w * 0.5, y - h * 0.98], [x + w * 0.72, y - h * 0.93], [x + w, y]], { round: 0.2 }), O, { tone: tone + 0.4, detail: (u) => 0.7 - ((u - x) / w) * 0.9 });
  for (let k = 1; k < h / 8; k += 1) { const v = y - k * 8, q = 1 - (k * 8 / h) * 0.3; p.paint(flat(x - w * 0.8 * q, v, w * 1.6 * q, 0.9), O, { tone: tone - 0.6 }); for (const d of [-0.42, 0.42]) p.paint(flat(x + d * w * q - w * 0.16, v + 2.6, w * 0.32, 3), O, { tone: tone - 1.2 }); }
}
// 돌과 나무를 번갈아 쌓은 벽. 들보 끝이 네모나게 튀어나온다
function stoneWall(p, x, y, w, h, { tone = 0, door = null } = {}) {
  p.paint(flat(x, y - h, w, h), O, { tone: tone + 0.2, detail: (u, v) => { const r = Math.floor(v / 3); return mod(v, 3) < 0.6 || mod(u + (r % 2) * 3.4, 7) < 0.6 ? -0.9 : (noise(Math.floor((u + (r % 2) * 3.4) / 7), r, 5) - 0.5) * 1.1; } });
  for (let v = y - h + 5; v < y - 3; v += 10) { p.paint(flat(x, v, w, 1.6), L, { tone: tone + 0.3 }); for (let u = x + 3; u < x + w - 1; u += 7) p.paint(flat(u, v - 0.8, 2.4, 3.2), L, { tone: tone + 0.8 }); }
  p.paint(flat(x - 1, y - h - 2, w + 2, 2.6), O, { tone: tone + 0.8 }); if (door !== null) p.paint(flat(door - 5, y - 17, 10, 17), L, { tone: tone + 0.6 }).paint(flat(door - 3.6, y - 15, 7.2, 15), B, { tone: 0.3 });
}
function hall(night = false) {
  const p = new Pixels(); p.paint(FULL, O, { tone: night ? -1 : -0.1 }); stoneWall(p, 0, 64, 96, 62, { tone: night ? -1 : -0.1 });
  p.paint(flat(0, 64, 96, 32), O, { tone: night ? -0.6 : 0.3, detail: (x, y) => { const k = 1 + (y - 64) / 30; return Math.abs(mod((x - 48) / k + 400, 13)) < 0.6 || mod(y - 64, 9) < 0.7 ? -0.8 : 0.1; } });
  return p;
}
const window_ = (p, x, y, w, h, night = false) => { p.paint(flat(x - 2, y - 2, w + 4, h + 4), L, { tone: 0.5 }).paint(flat(x, y, w, h), night ? INK.night : A, { tone: night ? 0.6 : 1.6 }); if (night) for (let i = 0; i < 9; i += 1) p.dot(C, 3, x + 1 + noise(i, 1, 4) * (w - 2), y + 1 + noise(i, 2, 4) * (h - 2), 1, 1); p.paint(flat(x + w / 2 - 0.7, y, 1.4, h), L, { tone: 0.7 }); };
const stool = (p, x, y, s) => { for (const d of [-5, 0, 5]) p.paint(limb(x + d * 0.8 * s, y - 7 * s, 0.8 * s, x + d * s, y, 0.8 * s), L, { tone: 0.5 }); p.paint(curve([[x - 7 * s, y - 9 * s], [x, y - 7.6 * s], [x + 7 * s, y - 9 * s], [x + 6.4 * s, y - 6 * s], [x - 6.4 * s, y - 6 * s]]), L, { tone: 1.1 }); };
// 돌 왕좌. 받침 위에 네모난 자리만 있다
function seat(p, x, y, s, tone = 0) {
  for (const [w, h, dy] of [[17, 4, 0], [14, 4, 4], [10, 7, 8]]) p.paint(shape([[x - w * s, y - dy * s], [x - w * s, y - (dy + h) * s], [x + w * s, y - (dy + h) * s], [x + w * s, y - dy * s]], { round: 0.1 }), O, { tone: tone + 0.3 + dy * 0.04, detail: (u, v) => (noise(Math.floor(u / 2), Math.floor(v / 2), 7) - 0.5) * 0.9 });
  p.paint(shape([[x - 9 * s, y - 15 * s], [x - 9 * s, y - 32 * s], [x + 9 * s, y - 32 * s], [x + 9 * s, y - 15 * s]], { round: 0.1 }), O, { tone: tone + 0.6 }).paint(shape([[x - 6 * s, y - 17 * s], [x - 6 * s, y - 29 * s], [x + 6 * s, y - 29 * s], [x + 6 * s, y - 17 * s]], { round: 0.1 }), O, { tone: tone - 0.3 });
}
// 글을 새긴 돌. rows는 새긴 줄 수
function slab(p, x, y, w, h, { rows = 9, tone = 0, trio = false } = {}) {
  p.paint(shape([[x - w, y], [x - w * 0.97, y - h * 0.94], [x - w * 0.8, y - h], [x + w * 0.78, y - h * 0.985], [x + w * 0.96, y - h * 0.92], [x + w, y]], { round: 0.25 }), O, { tone: tone + 0.6, detail: (u, v) => (noise(Math.floor(u / 3), Math.floor(v / 3), 9) - 0.5) * 0.6 });
  for (let r = 0; r < rows; r += 1) for (let k = 0; k < w / 1.5; k += 1) { const u = x - w * 0.82 + k * 2.5, v = y - h * 0.9 + r * (h * 0.84 / 9); if (u > x + w * 0.82) continue; const kind = trio ? Math.floor(r / 3) : 2; if (kind === 0) p.line(O, 0, u, v, u, v + 2.4, 0.7).line(O, 0, u, v, u + 1.4, v, 0.6); else if (kind === 1) p.line(O, 0, u, v + 2.4, u + 0.9, v, 0.6).line(O, 0, u + 0.9, v, u + 1.6, v + 2.4, 0.6); else p.line(O, 0, u, v, u, v + 2.2, 0.7).line(O, 0, u + 1.3, v + 0.4, u + 1.3, v + 2.2, 0.6).line(O, 0, u, v + (k % 3), u + 1.3, v + (k % 3), 0.5); }
}
const bread = (p, x, y, n, w = 7) => { for (let k = 0; k < n; k += 1) p.paint(ellipse(x + (k % 2) * 0.8, y - k * 2.2, w, w * 0.34), INK.ginger, { tone: 0.9, detail: (u) => (mod(u, 4) < 1 ? -0.8 : 0.3) }); };
const sackAt = (p, x, y, s) => p.paint(curve([[x - 5 * s, y], [x - 5.6 * s, y - 5 * s], [x - 2.6 * s, y - 9 * s], [x + 2.6 * s, y - 9 * s], [x + 5.6 * s, y - 5 * s], [x + 5 * s, y]]), D, { tone: 0.5, detail: (u, v) => (mod(u + v, 3) < 0.6 ? -0.7 : 0.2) }).paint(limb(x - 2 * s, y - 9 * s, 0.8 * s, x + 2 * s, y - 9 * s, 0.8 * s), L, { tone: 0.8 });
const scales = (p, x, y, s) => { p.paint(limb(x, y, 0.8 * s, x, y - 16 * s, 0.7 * s), G, { tone: 0.9 }).paint(limb(x - 9 * s, y - 14 * s, 0.6 * s, x + 9 * s, y - 16 * s, 0.6 * s), G, { tone: 1.2 }).paint(ellipse(x, y, 4 * s, 1.4 * s), G, { tone: 0.6 }); for (const [dx, dy] of [[-9, -5], [9, -7]]) p.line(G, 3, x + dx * s, y + (dy - 9) * s, x + (dx - 3) * s, y + dy * s, 0.6).line(G, 3, x + dx * s, y + (dy - 9) * s, x + (dx + 3) * s, y + dy * s, 0.6).paint(curve([[x + (dx - 4) * s, y + dy * s], [x + (dx + 4) * s, y + dy * s], [x + dx * s, y + (dy + 3) * s]]), G, { tone: 1 }); };
const river = (p, top, bottom, tone = 0.5, ink = A) => p.paint(flat(0, top, 96, bottom - top), ink, { tone, detail: (x, y) => (mod(y + Math.sin(x * 0.4) * 1.2, 4) < 0.8 ? 1.1 : 0) });
const reeds = (p, list) => { for (const [x, y, s = 1] of list) for (const t of [-9, -4, 1, 6, 11]) p.paint(limb(x + t * 0.36 * s, y, 0.7 * s, x + t * 0.6 * s, y - (13 + (t & 3)) * s, 0.5 * s), V, { tone: 0.5, edge: false }).paint(ellipse(x + t * 0.62 * s, y - (14 + (t & 3)) * s, 0.9 * s, 2.4 * s), L, { tone: 0.8, edge: false }); };
const boatE = (p, x, y, s, tone = 0) => p.paint(curve([[x - 16 * s, y - 7 * s], [x - 11 * s, y], [x + 11 * s, y], [x + 16 * s, y - 7 * s], [x + 10 * s, y - 3.6 * s], [x - 10 * s, y - 3.6 * s]]), INK.bamboo, { tone: tone + 0.4, detail: (u) => (mod(u, 3) < 0.7 ? -0.9 : 0.2) });
const hills = (p, base = 50, tone = 0) => { ridge(p, INK.far, base - 4, 20, 6, tone + 0.1); ridge(p, V, base, 9, 3, tone - 0.2); };
const mesa = (p, x, y, w, h, tone = 0) => p.paint(shape([[x - w, y], [x - w * 0.8, y - h * 0.86], [x - w * 0.6, y - h], [x + w * 0.62, y - h], [x + w * 0.84, y - h * 0.8], [x + w, y]], { round: 0.1 }), INK.far, { tone, detail: crag });
const bigCoin = (p, x, y, r, sign) => {
  p.paint(ellipse(x, y, r, r), G, { tone: 1 }).paint(ellipse(x, y, r * 0.86, r * 0.86), Y, { tone: 0.6 }); for (let k = 0; k < 24; k += 1) { const a = k / 24 * Math.PI * 2; p.dot(G, 1, x + Math.cos(a) * r * 0.92 - 0.5, y + Math.sin(a) * r * 0.92 - 0.5, 1, 1); }
  for (const d of [-1, 1]) for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + d * r * (0.56 - k * 0.02), y + r * (0.36 - k * 0.17), r * 0.07, r * 0.12, d * 20), G, { tone: 0.2 });
  p.paint(curve([[x - r * 0.2, y + r * 0.5], [x - r * 0.14, y + r * 0.16], [x + r * 0.14, y + r * 0.16], [x + r * 0.2, y + r * 0.5]]), G, { tone: 0.1 }).paint(ellipse(x, y - r * 0.04, r * 0.17, r * 0.22), G, { tone: 0.2 });
  if (sign === 'moon') p.paint(curve([[x - r * 0.24, y - r * 0.62], [x - r * 0.16, y - r * 0.44], [x, y - r * 0.38], [x + r * 0.16, y - r * 0.44], [x + r * 0.24, y - r * 0.62], [x + r * 0.08, y - r * 0.5], [x - r * 0.08, y - r * 0.5]]), G, { tone: -0.2 }).paint(ellipse(x, y - r * 0.62, r * 0.08, r * 0.08), G, { tone: -0.2 });
  else p.paint(limb(x, y - r * 0.76, r * 0.05, x, y - r * 0.4, r * 0.05), G, { tone: -0.3 }).paint(limb(x - r * 0.18, y - r * 0.58, r * 0.05, x + r * 0.18, y - r * 0.58, r * 0.05), G, { tone: -0.3 });
};

export const EZANA = {
  // 앓아누운 형과 빈 의자
  ezStool() {
    const p = hall(true); window_(p, 60, 14, 22, 24, true); lamp(p, 12, 74, 26);
    p.paint(flat(8, 72, 46, 7), L, { tone: 0.6 }).paint(curve([[8, 72], [12, 64], [50, 66], [54, 72]]), R, { tone: 0.4 }); ousanas(p, 24, 76, 1.6, { sit: true, look: 0.8, right: [8, -13], left: [-4, -9] });
    stool(p, 53, 91, 1.25); king(p, 74, 92, 1.95, { look: -0.8, left: [-6, -9], right: [3, -10] }); return p;
  },
  // 떡을 쌓아 놓고 세는 서기와 여섯 왕의 긴 줄
  ezBread() {
    const p = day(); hills(p, 48); earth(p, 47, D, 0.3); acacia(p, 82, 58, 1); for (const [x, y, s] of [[60, 56, 0.4], [54, 58, 0.45], [47, 60, 0.5], [40, 62, 0.56], [32, 64, 0.62]]) beja(p, x, y, s, { look: -0.8 }); ox(p, 14, 66, 0.6, W); ox(p, 72, 62, 0.5, INK.ginger);
    table(p, 50, 88, 30, 11); bread(p, 41, 75, 6, 6); bread(p, 55, 75, 9, 6); scribe(p, 74, 92, 1.75, { look: -0.8, left: [-6, -12], right: [3, -12] }); sheet(p, 66, 74, 8, 9); beja(p, 18, 93, 1.85, { look: 0.8, right: [6, -13], left: [-3, -10] }); bread(p, 30, 71, 1, 4); return p;
  },
  // 세 가지 글자를 새기는 돌
  ezStone() {
    const p = day(); hills(p, 50); stela(p, 12, 60, 54, 5); stela(p, 84, 58, 44, 4.4, -0.1); earth(p, 57, D, 0.2); slab(p, 48, 88, 19, 60, { trio: true }); p.paint(ellipse(48, 88, 24, 3), D, { tone: -0.5 });
    mason(p, 17, 93, 1.8, { look: 0.8, right: [8, -16], left: [6, -10] }); p.paint(limb(29, 66, 0.9, 33, 64, 0.8), I, { tone: 0.8 }); scribe(p, 80, 92, 1.75, { look: -0.8, left: [-7, -16], right: [3, -10] }); stones(p, 58, 94, 12, 3, 5); return p;
  },
  // 가벼운 짐을 실은 낙타와 선물
  ezGifts() {
    const p = day(); mesa(p, 20, 54, 24, 22, 0.1); mesa(p, 80, 54, 22, 16, -0.1); earth(p, 53, D, 0.5); acacia(p, 52, 60, 0.8); camel(p, 70, 80, 1.45, { load: Z }); camelman(p, 90, 92, 1.55, { look: -0.8, left: [-6, -15], right: [2, -9] });
    for (const [x, y, s] of [[34, 90, 1], [44, 92, 1.1], [54, 90, 0.95]]) sackAt(p, x, y, s); nomad(p, 40, 78, 1.5, { look: -0.8, pose: 'open' }); king(p, 14, 93, 1.9, { look: 0.8, right: [5, -11], left: [-3, -10] }); return p;
  },
  // 묶인 왕과 의자를 놓지 않는 사람
  ezChair() {
    const p = dusk(); mesa(p, 74, 54, 26, 20, -0.6); earth(p, 53, D, -0.1); tentsFar(p, [10, 26], 57, 0.9, X); folk(p, 52, 90, 1.75, D, { skin: U, robe: false, legs: C, look: -0.6, left: [-5, -10], right: [5, -10] }); stool(p, 52, 80, 1);
    folk(p, 32, 91, 1.85, Z, { skin: U, beard: INK.hair, long: 0.4, look: 0.8, pose: 'fold' }); for (let k = 0; k < 7; k += 1) p.paint(ellipse(37 + k * 1.9, 74 + Math.sin(k / 6 * Math.PI) * 3, 1.2, 0.8, k % 2 ? 30 : -30), I, { tone: 1 }); king(p, 80, 93, 1.9, { look: -0.8, pose: 'fold' }); guard(p, 11, 92, 1.6, { look: 0.8 }); return p;
  },
  // 저울만 돌아온 날
  ezCaravan() {
    const p = hall(); window_(p, 36, 12, 26, 24); p.paint(flat(37, 27, 24, 8), D, { tone: 0.4 }); camel(p, 50, 34, 0.3, { load: R }); table(p, 50, 88, 32, 12); scales(p, 50, 76, 1.1);
    folk(p, 21, 92, 1.85, INK.night, { on: 'turban', band: INK.night, skin: U, look: 0.6, left: [-2, -11], right: [5, -12] }); king(p, 80, 93, 1.9, { look: -0.8, left: [-6, -12], right: [3, -10] }); return p;
  },
  // 아무도 앉지 않는 돌 왕좌
  ezSeat() {
    const p = day(); hills(p, 50); stela(p, 74, 60, 56, 5.4); stela(p, 88, 59, 40, 4.2, -0.1); earth(p, 57, D, 0.2); seat(p, 42, 84, 1.25); healer(p, 14, 94, 1.75, { look: 0.8 }); scribe(p, 76, 93, 1.75, { look: -0.8, left: [-6, -12], right: [3, -12] }); sheet(p, 68, 74, 8, 9); tuft(p, [[30, 95], [58, 94]]); return p;
  },
  // 장부를 펴 놓은 저녁
  ezTeacher() {
    const p = hall(true); window_(p, 38, 12, 22, 22, true); table(p, 48, 86, 44, 13); sheet(p, 40, 71, 11, 7); sheet(p, 55, 71, 10, 7); lamp(p, 48, 72, 14); folk(p, 20, 93, 1.8, B, { skin: T, hat: I, beard: I, long: 0.6, chain: false, look: 0.8, right: [7, -13], left: [-3, -10] });
    scribe(p, 63, 92, 1.6, { look: -0.8, left: [-6, -12], right: [3, -10] }); king(p, 86, 95, 1.75, { look: -0.8, pose: 'fold' }); return p;
  },
  // 초승달 금화와 십자 금화
  ezCoin() {
    const p = hall(); p.paint(flat(0, 0, 96, 62), L, { tone: -0.5, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 30) / 32 }); bigCoin(p, 28, 29, 21, 'moon'); bigCoin(p, 70, 29, 21, 'cross'); table(p, 48, 94, 60, 12); for (const [x, y] of [[32, 80], [37, 82], [42, 80], [55, 81], [60, 80]]) p.paint(ellipse(x, y, 2, 1.2), G, { tone: 1.4 });
    mason(p, 18, 98, 1.7, { look: 0.8, right: [7, -13], left: [5, -10] }); king(p, 80, 98, 1.75, { look: -0.8, left: [-6, -13], right: [3, -10] }); return p;
  },
  // 황제의 편지를 읽는 자리
  ezLetter() {
    const p = hall(); window_(p, 12, 14, 18, 22); window_(p, 66, 14, 18, 22); king(p, 34, 78, 1.6, { sit: true, look: 0.6, pose: 'open' }); saizana(p, 16, 92, 1.7, { look: 0.8, pose: 'fold' });
    folk(p, 60, 91, 1.85, W, { skin: T, hat: L, chain: false, look: -0.8, left: [-6, -13], right: [3, -10] }); p.paint(limb(56, 76, 0.9, 63, 60, 0.9), INK.crown, { tone: 0.6 }); sheet(p, 48, 67, 11, 12); p.paint(ellipse(50, 74, 1.8, 1.8), R, { tone: 1 }); folk(p, 84, 93, 1.7, B, { skin: T, hat: I, beard: I, long: 0.6, look: -0.8, pose: 'fold' }); return p;
  },
  // 불탄 집을 떠나온 사람들
  ezOath() {
    const p = dusk(); ridge(p, INK.far, 52, 8, 5, -0.6); river(p, 50, 57, -0.1); smoke(p, 70, 48, 0.9); hut(p, 72, 58, 0.9, { burnt: true, door: false }); earth(p, 56, D, -0.2); folk(p, 26, 93, 1.8, A, { hat: E, beard: E, long: 0.7, print: true, look: 0.8, right: [6, -14], left: [-4, -9] }); p.paint(limb(12, 93, 0.9, 16, 60, 0.9), L, { tone: 0.8 });
    guide(p, 48, 91, 1.65, { look: 0.6, pose: 'fold' }); king(p, 82, 94, 1.9, { look: -0.8, left: [-6, -12], right: [3, -10] }); kid(p, 37, 95, 1.05, { look: 0.8 }); return p;
  },
  // 토요일의 출발. 남은 코끼리
  ezDepart() {
    const p = day(); sun(p, 80, 14, 6); hills(p, 46); stela(p, 12, 56, 46, 4.6); stoneWall(p, 22, 56, 22, 20, { door: 33 }); earth(p, 54, D, 0.4); for (const [x, y, s] of [[66, 56, 0.36], [73, 58, 0.42], [81, 60, 0.5], [90, 62, 0.58]]) guard(p, x, y, s, { back: true });
    elephant(p, 34, 88, 1.45, { cloth: X }); mahout(p, 12, 94, 1.55, { look: 0.8, right: [5, -15] }); king(p, 66, 93, 1.85, { look: -0.6, left: [-5, -14], right: [3, -10] }); scribe(p, 87, 94, 1.65, { look: -0.8, left: [-5, -12], right: [3, -12] }); return p;
  },
  // 암낙타를 탄 소금 장수
  ezCamel() {
    const p = day(); ridge(p, INK.far, 48, 5, 7, 0.2); earth(p, 47, D, 0.7); palm(p, 88, 58, 0.9); camel(p, 30, 80, 1.5, { load: W }); p.paint(shape([[23, 50], [35, 49], [35, 56], [24, 57]], { round: 0.1 }), W, { tone: 0.8 });
    folk(p, 52, 91, 1.75, D, { on: 'turban', band: C, skin: U, look: 0.8, pose: 'open' }); camelman(p, 10, 94, 1.55, { look: 0.8, right: [5, -16], left: [-2, -9] }); king(p, 80, 93, 1.9, { look: -0.8, pose: 'fold' }); return p;
  },
  // 해 질 녘 강가. 빈 배와 마른 붓
  ezRiver() {
    const p = dusk(); ridge(p, INK.far, 44, 5, 8, -0.7); sun(p, 50, 34, 6); river(p, 42, 76, 0); glitter(p, 50, 44); boatE(p, 58, 66, 0.9, -0.1); for (const [x, y] of [[16, 52], [12, 62], [70, 52]]) p.paint(limb(x, y, 0.9, x + 7, y - 0.8, 0.6), L, { tone: 0.2 }); earth(p, 74, D, -0.5); reeds(p, [[6, 78, 1.1], [92, 80, 1.1]]);
    scribe(p, 34, 87, 1.7, { sit: true, back: true }); sheet(p, 48, 92, 8, 6); healer(p, 82, 95, 1.6, { look: -0.8 }); return p;
  },
  // 벽돌 도시와 두 물빛
  ezTowns() {
    const p = day(); ridge(p, INK.far, 44, 4, 8, 0.1); for (const [x, w, h] of [[56, 14, 14], [70, 10, 20], [80, 16, 12]]) p.paint(flat(x, 48 - h, w, h), INK.ginger, { tone: 0.2, detail: (u, v) => (mod(v, 3) < 0.6 || mod(u + (Math.floor(v / 3) % 2) * 2, 4) < 0.5 ? -0.9 : 0.2) }).paint(flat(x + w / 2 - 1.4, 44 - h * 0.2, 2.8, 4 + h * 0.2), B, { tone: 0.3 }); river(p, 47, 72, 0.7); p.paint(shape([[-2, 47], [42, 47], [52, 58], [38, 72], [-2, 72]], { round: 0.1 }), J, { tone: 0.5, detail: (x, y) => (mod(y + Math.sin(x * 0.4) * 1.2, 4) < 0.8 ? 0.9 : 0) }); earth(p, 70, D, 0.1);
    king(p, 28, 94, 1.85, { look: 0.8, right: [7, -16], left: [-3, -10] }); guide(p, 52, 94, 1.65, { look: 0.6, pose: 'open' }); captain(L)(p, 82, 95, 1.75, { look: -0.8, left: [-5, -11], right: [3, -10] }); return p;
  },
  // 두 강이 만나는 곳에 심은 왕좌
  ezJunction() {
    const p = day(); ridge(p, INK.far, 40, 4, 5, 0.2); river(p, 40, 66, 0.8); p.paint(shape([[-2, 40], [42, 40], [54, 50], [40, 66], [-2, 66]], { round: 0.1 }), J, { tone: 0.5, detail: (x, y) => (mod(y + Math.sin(x * 0.4) * 1.2, 4) < 0.8 ? 0.9 : 0) }); palm(p, 90, 58, 0.8); earth(p, 63, D, 0.3); seat(p, 48, 86, 1.1);
    mason(p, 16, 94, 1.75, { look: 0.8, right: [6, -13], left: [-3, -9] }); pot(p, 70, 92, 1, J); king(p, 82, 94, 1.85, { look: -0.8, left: [-6, -13], right: [3, -10] }); tuft(p, [[32, 94], [62, 95]]); return p;
  },
  // 숫자가 없는 끝줄을 새기는 저녁
  ezCarve() {
    const p = dusk(); stela(p, 86, 62, 58, 5.4, -0.6); ridge(p, V, 54, 8, 3, -0.9); earth(p, 57, D, -0.2); slab(p, 46, 88, 20, 64, { rows: 8, tone: -0.1 }); mason(p, 14, 93, 1.7, { look: 0.8, right: [7, -11], left: [5, -8] }); healer(p, 90, 95, 1.55, { look: -0.8 }); king(p, 72, 94, 1.85, { look: -0.8, pose: 'fold' }); flame(p, 31, 95, 0.9); return p;
  },
  // 돌 앞에서 글을 읽는 아이
  ezAfter() {
    const p = day(); sun(p, 18, 16, 6); hills(p, 50); stela(p, 14, 60, 50, 4.8); stela(p, 84, 60, 56, 5.4); earth(p, 57, V, 0.1); slab(p, 54, 86, 19, 58, { rows: 9 }); folk(p, 22, 93, 1.8, O, { hat: E, beard: E, long: 0.5, look: 0.8, right: [5, -11], left: [-3, -10] }); kid(p, 40, 94, 1.25, { back: true }); tuft(p, [[70, 94], [8, 94], [86, 95]]); acacia(p, 70, 60, 0.6); return p;
  },
};
