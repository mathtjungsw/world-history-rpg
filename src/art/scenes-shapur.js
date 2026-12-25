import { INK } from './palette.js';
import { camel } from './beasts.js';
import { fallen, gown, horseBody, horseHead, kneeler, person, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, ship, starry, waves } from './scene-parts.js';
import { column, palm, sun } from './scenes-hellas.js';
import { bristle, daylight, dusk, gloom } from './scenes-suleiman.js';
import { smoke, snowPeaks, stones, tears } from './scenes-timur.js';
import { lamp } from './scenes-tang.js';

// 샤푸르 1세 편의 배경. 네모난 돌탑은 나크시 로스탐의 조로아스터의 카바, 바위의 기마 그림은 그 절벽의 돋을새김, 큰 아치의 궁전은 크테시폰의 타크 카스라,
// 회당의 벽화는 두라에우로포스에서 나온 그림, 물고기 비늘 같은 다리는 슈슈타르의 황제의 다리에서 가져왔다. 사람의 얼굴과 자리는 게임용 각색이다.

const T = INK.tan, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, H = INK.hair, Y = INK.yellow, F = INK.leaf, N = INK.stone, D = INK.adobe, S = INK.sasan, Z = INK.iron, U = INK.umber, Q = INK.sand, V = INK.water, X = INK.byzantium, A = INK.parthia, M = INK.palmyra;
const mod = (n, by) => ((n % by) + by) % by;
const bricks = (wide = 9, high = 4) => (x, y) => (mod(y, high) < 0.6 || mod(x + (Math.floor(y / high) % 2) * wide * 0.5, wide) < 0.6 ? -1 : (cloud(x, y, 4, 7) - 0.5) * 0.8);
const spot = (p, x, y, r, ink, tone = 1, ry = r) => p.paint(ellipse(x, y, r, ry), ink, { tone, edge: false });
const glow = (gx, gy, r, tone = 0) => (x, y) => 1.2 - Math.hypot(x - gx, y - gy) / r + tone;

// ---- 사람

const at = (x, y, s, lift = 0) => (dx, dy) => [x + dx * s, y + (dy + lift) * s];
// 페르시아 사람. 부풀린 옆머리, 둥근 모자, 뒤로 날리는 띠. cap: dome, crown, globe, tall, none
export function iran(p, x, y, s, ink = S, { cap = 'dome', cloth = ink, band = G, beard = H, long = 1.2, side = null, hair = H, ...more } = {}) {
  const lift = more.sit ? 6.4 : 0; const a = at(x, y, s, lift); const away = side ?? ((more.look ?? 1) > 0 ? -1 : 1);
  if (cap !== 'none') p.paint(curve([a(away * 3.4, -23), a(away * 6.6, -24.6), a(away * 9, -21), a(away * 8.2, -15.6), a(away * 6.6, -15.8), a(away * 5.4, -19), a(away * 3.6, -21)]), band, { tone: 0.4, detail: (u, v) => (mod((v + u * 0.4) / s, 1.6) < 0.6 ? -1 : 0.3) });
  for (const d of [-1, 1]) p.paint(ellipse(...a(d * 4.3, -19), 2.1 * s, 3 * s), hair, { tone: 0.2, detail: (u, v) => (mod(v / s * 1.5 + u, 2) < 0.7 ? -0.7 : 0.3) });
  person(p, x, y, s, ink, { skin: T, robe: true, hat: hair, ...more, wear: more.back ? undefined : () => { for (let k = -3; k <= 3; k += 1) spot(p, ...a(k * 0.9, -14.4 - Math.abs(k) * 0.5), 0.42 * s, W, 1.3); for (const [dx, dy] of [[-2.4, -8], [2.4, -7.4], [-2.8, -4], [2.8, -3.6]]) spot(p, ...a(dx, dy), 0.55 * s, G, 1.1); } });
  if (beard && !more.back) bristle(p, x, y + lift * s, s, beard, long);
  if (cap === 'dome' || cap === 'tall') { const h = cap === 'tall' ? 4 : 0; p.paint(curve([a(-4.1, -22.4), a(-3.9, -26.4 - h * 0.6), a(-1.8, -29 - h), a(1.8, -29 - h), a(3.9, -26.4 - h * 0.6), a(4.1, -22.4), a(0, -23.2)]), cloth, { tone: 0.7 }).paint(limb(...a(-4, -22.8), 0.65 * s, ...a(4, -22.8), 0.65 * s), band, { tone: 1 }); }
  if (cap === 'globe' || cap === 'crown') p.paint(ellipse(...a(0, cap === 'crown' ? -28 : -27.4), 2.9 * s, 2.7 * s), cloth, { tone: 0.7, detail: (u) => (mod((u - x) / s, 1.3) < 0.35 ? -0.8 : 0.3) });
  if (cap === 'crown') for (const dx of [-3, 0, 3]) p.paint(shape([a(dx - 1.4, -23), a(dx - 1.4, -25.4), a(dx - 0.6, -25.4), a(dx - 0.6, -26.8), a(dx + 0.6, -26.8), a(dx + 0.6, -25.4), a(dx + 1.4, -25.4), a(dx + 1.4, -23)], { round: 0 }), G, { tone: 1.1 });
  if (cap === 'globe' || cap === 'crown') p.paint(limb(...a(-4.1, -23), 0.8 * s, ...a(4.1, -23), 0.8 * s), G, { tone: 1.1 });
}
const shah = (p, x, y, s, more = {}) => iran(p, x, y, s, S, { cap: 'crown', cloth: S, band: W, long: 1.6, ...more });
const father = (p, x, y, s, more = {}) => iran(p, x, y, s, R, { cap: 'globe', cloth: R, band: W, beard: Z, hair: Z, long: 2.2, ...more });
const scribe = (p, x, y, s, more = {}) => iran(p, x, y, s, Q, { cloth: Q, band: V, long: 0.4, ...more });
const magus = (p, x, y, s, more = {}) => iran(p, x, y, s, W, { cap: 'tall', cloth: C, band: R, beard: null, ...more });
const guard = (p, x, y, s, ink = S, more = {}) => iran(p, x, y, s, ink, { cloth: Z, robe: false, legs: ink, spear: true, long: 0.6, ...more });
const elder = (p, x, y, s, more = {}) => iran(p, x, y, s, INK.crown, { beard: W, hair: W, long: 2.4, ...more });
// 로마 사람. kind: 투구 쓴 군사, 토가, 자줏빛 망토의 황제
export function legion(p, x, y, s, ink = R, { crest = null, metal = Z, beard = null, ...more } = {}) {
  const a = at(x, y, s, more.sit ? 6.4 : 0);
  person(p, x, y, s, ink, { hat: metal, robe: false, legs: T, ...more, wear: more.back ? undefined : () => { p.paint(curve([a(-3.6, -15.6), a(3.6, -15.6), a(3.4, -9), a(0, -8), a(-3.4, -9)]), metal, { tone: 0.6, detail: (u, v) => (mod(v / s, 1.5) < 0.4 ? -1 : 0.2) }); for (const d of [-2.4, 0, 2.4]) p.paint(limb(...a(d, -8.4), 0.7 * s, ...a(d, -5.4), 0.6 * s), L, { tone: 0.7 }); } });
  if (beard && !more.back) bristle(p, x, y + (more.sit ? 6.4 * s : 0), s, beard, 0.4);
  if (crest) p.paint(curve([a(-3.6, -24.6), a(-3, -28.6), a(0, -30.4), a(3, -28.6), a(3.6, -24.6), a(1.6, -27), a(-1.6, -27)]), crest, { tone: 0.6, detail: (u) => (mod(u / s, 1) < 0.35 ? -0.8 : 0.3) });
}
export function toga(p, x, y, s, { stripe = X, hair = L, beard = null, ...more } = {}) {
  const a = at(x, y, s, more.sit ? 6.4 : 0);
  person(p, x, y, s, C, { robe: true, hat: hair, ...more, wear: more.back ? undefined : () => p.paint(limb(...a(3, -15.6), 0.9 * s, ...a(-3.6, more.sit ? -7 : -3), 0.9 * s), stripe, { tone: 0.5 }) });
  if (beard && !more.back) bristle(p, x, y + (more.sit ? 6.4 * s : 0), s, beard, 0.5);
}
function caesar(p, x, y, s, { hair = INK.silver, ...more } = {}) {
  const a = at(x, y, s, more.sit ? 6.4 : 0);
  person(p, x, y, s, X, { robe: true, hat: hair, ...more, wear: more.back ? undefined : () => { p.paint(curve([a(-2.6, -15.6), a(2.6, -15.6), a(2.6, -9), a(-2.6, -9)]), G, { tone: 0.8, detail: (u, v) => (mod(v / s, 1.6) < 0.4 ? -0.9 : 0.3) }); spot(p, ...a(3, -15), 0.9 * s, R, 1.2); } });
  p.paint(limb(...a(-3.8, -23), 0.6 * s, ...a(3.8, -23), 0.6 * s), G, { tone: 1.2 }); for (const d of [-2.6, -1, 1, 2.6]) spot(p, ...a(d, -23.8), 0.6 * s, F, 1.1);
}
// 팔미라 사람의 원통 모자와 걸친 천
function palmyran(p, x, y, s, ink = Q, { cap = true, beard = H, shawl = M, ...more } = {}) {
  const a = at(x, y, s, more.sit ? 6.4 : 0);
  person(p, x, y, s, ink, { skin: T, robe: true, hat: H, ...more, wear: more.back ? undefined : () => p.paint(curve([a(-4, -15.6), a(0, -15.6), a(-1, -8), a(-4.4, -5)]), shawl, { tone: 0.5 }) });
  if (beard && !more.back) bristle(p, x, y + (more.sit ? 6.4 * s : 0), s, beard, 0.8);
  if (cap) p.paint(shape([a(-3.6, -22.8), a(-3.4, -28.4), a(3.4, -28.4), a(3.6, -22.8)], { round: 0.1 }), C, { tone: 0.8, detail: (u) => (mod(u / s, 1.2) < 0.4 ? -0.7 : 0.2) });
}
export const folk = (p, x, y, s, ink, more = {}) => person(p, x, y, s, ink, { skin: T, robe: true, ...more });
const lady = (p, x, y, s, ink, hair = H, more = {}) => gown(p, x, y, s, ink, hair, { skin: T, ...more });
// 머리에 천을 쓴 여인
export const veiled = (p, x, y, s, ink, cloth = W, more = {}) => { const a = at(x, y, s); lady(p, x, y, s, ink, cloth, more); p.paint(curve([a(-4.2, -20), a(-4, -24.6), a(0, -27.4), a(4, -24.6), a(4.2, -20), a(6.4, -12), a(6, -7), a(4.4, -9), a(3.7, -18), a(2.8, -22.4), a(0, -23.6), a(-2.8, -22.4), a(-3.7, -18), a(-4.4, -9), a(-6, -7), a(-6.4, -12)]), cloth, { tone: 0.6, detail: (u) => (mod(u / s, 2) < 0.4 ? -0.7 : 0.2) }); p.paint(limb(...a(-3.7, -23), 0.5 * s, ...a(3.7, -23), 0.5 * s), G, { tone: 1.1 }); };
export const steed = (p, x, y, s, coat = INK.horse, more = {}) => { horseBody(p, x, y, s, coat, more); horseHead(p, x, y, s, coat); };

// ---- 물건과 건물

export const ground = (p, top, ink = Q, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.8, y * 1.8, 9, 6) - 0.5) * 1.8 });
export const floor = (p, top, ink = N, tone = -0.3, gx = 48, r = 60) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => 0.6 - Math.abs(x - gx) / r + (mod(x + (Math.floor((y - top) / 8) % 2) * 10, 20) < 0.6 || mod(y - top, 8) < 0.6 ? -0.9 : 0.1) });
const carpet = (p, x, y, w, h, ink = R) => p.paint(shape([[x - w / 2 + 5, y], [x + w / 2 - 5, y], [x + w / 2, y + h], [x - w / 2, y + h]], { round: 0 }), ink, { tone: 0.2, detail: (u, v) => (Math.abs(mod(u, 10) - 5) + Math.abs(mod(v, 8) - 4) < 2.2 ? 1.5 : mod(v, 8) < 0.7 ? -0.8 : 0) });
export const seat = (p, x, y, s) => { p.paint(flat(x - 9 * s, y - 9 * s, 18 * s, 4 * s), G, { tone: 0.8 }).paint(flat(x - 8 * s, y - 13 * s, 16 * s, 4.4 * s), R, { tone: 0.5, detail: (u) => (mod(u, 4) < 0.7 ? -0.8 : 0.2) }); for (const d of [-1, 1]) p.paint(limb(x + d * 7.4 * s, y - 6 * s, 1.5 * s, x + d * 8.2 * s, y, 1.2 * s), G, { tone: 0.7 }).paint(ellipse(x + d * 8.6 * s, y - 13 * s, 2 * s, 2.6 * s), G, { tone: 1.2 }); };
export const table = (p, x, y, w, h = 9) => { p.paint(flat(x - w / 2, y - h, w, 2.4), L, { tone: 0.9 }); for (const d of [-1, 1]) p.paint(limb(x + d * (w / 2 - 2), y - h + 2, 1, x + d * (w / 2 - 1.4), y, 1), L, { tone: 0.3 }); };
export const chest = (p, x, y, w, h, ink = L) => p.paint(flat(x - w / 2, y - h, w, h), ink, { tone: 0.4, detail: (u) => (mod(u, 4) < 0.6 ? -0.8 : 0.2) }).paint(flat(x - w / 2 - 0.6, y - h - 1.4, w + 1.2, 2.6), ink, { tone: 1 }).paint(flat(x - 1.4, y - h, 2.8, 3.4), G, { tone: 1.2 });
export const sheet = (p, x, y, w = 8, h = 9, ink = C) => p.paint(shape([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2 - 0.6], [x + w / 2, y + h / 2 - 0.6], [x - w / 2, y + h / 2]], { round: 0.1 }), ink, { tone: 1, detail: (u, v) => (mod(v - y, 1.7) < 0.55 && Math.abs(u - x) < w / 2 - 1 && noise(Math.floor(u * 1.5), Math.floor(v), 3) > 0.3 ? -2 : 0.2) });
// 층계꼴 성가퀴의 벽
export function wall(p, y, h, { ink = D, tone = 0, from = -2, to = 98, towers = [], gate = null } = {}) {
  const crest = (x0, x1, top, t) => { for (let x = x0; x < x1 - 2; x += 5) p.paint(shape([[x, top + 1], [x, top - 1.6], [x + 0.9, top - 1.6], [x + 0.9, top - 3.4], [x + 2.6, top - 3.4], [x + 2.6, top - 1.6], [x + 3.5, top - 1.6], [x + 3.5, top + 1]], { round: 0 }), ink, { tone: t + 0.4 }); };
  p.paint(flat(from, y - h, to - from, h), ink, { tone, detail: bricks(7, 3.2) }); crest(from, to, y - h, tone);
  for (const x of towers) { p.paint(flat(x - 6, y - h - 7, 12, h + 7), ink, { tone: tone + 0.3, detail: bricks(7, 3.2) }); crest(x - 7, x + 8, y - h - 7, tone + 0.3); for (const dy of [3, 11]) p.paint(flat(x - 0.8, y - h - 7 + dy, 1.6, 4), B, { tone: 0.3 }); }
  if (gate !== null) p.paint(curve([[gate - 6, y], [gate - 6, y - h * 0.5], [gate, y - h * 0.78], [gate + 6, y - h * 0.5], [gate + 6, y]]), B, { tone: 0.5 });
}
// 큰 아치가 뚫린 궁전. 크테시폰의 궁전처럼 양옆은 칸칸이 막은 창
export function iwan(p, x, y, s, { ink = D, tone = 0, dark = L } = {}) {
  p.paint(flat(x - 34 * s, y - 34 * s, 68 * s, 34 * s), ink, { tone, detail: bricks(6, 2.6) });
  for (const d of [-1, 1]) for (let r = 0; r < 3; r += 1) for (let k = 0; k < 3; k += 1) { const u = x + d * (17.5 + k * 6) * s, v = y - (4 + r * 10.4) * s; p.paint(curve([[u - 1.8 * s, v], [u - 1.8 * s, v - 5 * s], [u, v - 7 * s], [u + 1.8 * s, v - 5 * s], [u + 1.8 * s, v]]), ink, { tone: tone - 1.1 }); }
  for (const r of [0, 1, 2]) for (const d of [-1, 1]) p.paint(flat(d < 0 ? x - 34 * s : x + 14 * s, y - (13 + r * 10.4) * s, 20 * s, 1 * s), ink, { tone: tone + 0.8 });
  p.paint(curve([[x - 14 * s, y], [x - 14 * s, y - 17 * s], [x - 10 * s, y - 27 * s], [x, y - 32 * s], [x + 10 * s, y - 27 * s], [x + 14 * s, y - 17 * s], [x + 14 * s, y]]), ink, { tone: tone + 0.7 });
  p.paint(curve([[x - 12 * s, y], [x - 12 * s, y - 16 * s], [x - 8.6 * s, y - 25 * s], [x, y - 29.6 * s], [x + 8.6 * s, y - 25 * s], [x + 12 * s, y - 16 * s], [x + 12 * s, y]]), dark, { tone: tone - 0.9, detail: (u, v) => 1 - (v - y + 30 * s) / (20 * s) + (mod(v, 3) < 0.5 ? -0.4 : 0) });
}
// 아치 아래의 방. (gx, gy)가 가장 밝다
export function hall(gx = 48, gy = 44, { tone = 0, rug = null, ink = D, stucco = true, drape = null, low = 60, night = false } = {}) {
  const p = new Pixels(); const near = glow(gx, gy, 46, tone);
  p.paint(flat(0, 0, SIZE, low), ink, { tone: -0.1, detail: (x, y) => near(x, y) + (cloud(x, y, 9, 2) - 0.5) * 0.6 });
  p.paint(curve([[24, low], [24, 32], [32, 14], [48, 6], [64, 14], [72, 32], [72, low]]), ink, { tone: 0.5, detail: near }).paint(curve([[27, low], [27, 33], [34, 17], [48, 10], [62, 17], [69, 33], [69, low]]), night ? INK.night : ink, { tone: night ? 0.4 : -0.8, detail: night ? undefined : near });
  if (stucco) for (const x of [6, 17, 79, 90]) for (const y of [16, 29, 42]) { p.paint(ellipse(x, y, 4.6, 4.8), C, { tone: near(x, y) * 0.8 }); for (let k = 0; k < 6; k += 1) { const a = k * Math.PI / 3; spot(p, x + Math.cos(a) * 2.4, y + Math.sin(a) * 2.4, 1.1, ink, near(x, y) - 0.3); } spot(p, x, y, 1, G, 1); }
  if (drape) for (const d of [-1, 1]) p.paint(curve([[48 + d * 48, 4], [48 + d * 26, 4], [48 + d * 30, 22], [48 + d * 40, 40], [48 + d * 42, low], [48 + d * 48, low]]), drape, { tone: 0.1, detail: (x) => (mod(x, 4) < 0.9 ? -1 : 0.3) });
  p.paint(flat(0, low - 3, SIZE, 3), G, { tone: 0.2, detail: (x) => (mod(x, 6) < 1 ? -1 : 0.4) }); floor(p, low, N, -0.4, gx);
  if (rug) carpet(p, gx, low + 8, 70, 26, rug);
  return p;
}
// 천막 안
export function pavilion(cloth, { floorInk = R, open = null } = {}) {
  const p = new Pixels(); p.paint(FULL, cloth, { tone: -0.3, detail: (x, y) => 0.9 - Math.hypot(x - 48, y - 42) / 40 + (Math.abs(mod(x + (x - 48) * (60 - y) * 0.012, 10)) < 1 ? -0.9 : 0) });
  if (open) { p.paint(curve([[34, 62], [38, 34], [48, 16], [58, 34], [62, 62]]), open, { tone: 1 }); }
  for (const x of [18, 78]) p.paint(limb(x, 70, 1.6, x, 4, 1.4), L, { tone: 0.8 }).paint(ellipse(x, 4, 2.4, 2.4), G, { tone: 1.1 });
  for (let x = 0; x < SIZE; x += 6) p.paint(curve([[x, 0], [x + 6, 0], [x + 5, 7], [x + 3, 9], [x + 1, 7]]), x % 12 ? G : cloth, { tone: 0.7 });
  p.paint(flat(0, 64, SIZE, 32), floorInk, { tone: -0.3, detail: (x, y) => (Math.abs(mod(x, 12) - 6) + Math.abs(mod(y, 10) - 5) < 2.6 ? 1.3 : mod(y, 10) < 0.8 ? -0.8 : 0.2 - Math.abs(x - 48) / 60) });
  return p;
}
export const tentsFar = (p, xs, y, s, ink) => xs.forEach((x, i) => { const t = i % 2 ? 0.1 : 0.5; p.paint(shape([[x - 9 * s, y], [x - 7 * s, y - 7 * s], [x, y - 14 * s], [x + 7 * s, y - 7 * s], [x + 9 * s, y]], { round: 0.1 }), ink, { tone: t, detail: (u) => (mod((u - x) / s, 4) < 0.8 ? -0.7 : 0.2) }).paint(shape([[x - 2 * s, y], [x, y - 8 * s], [x + 2 * s, y]], { round: 0 }), B, { tone: 0.8 }); });
// 바위 절벽
const cliff = (p, top, foot, tone = 0) => p.paint(curve([[-4, foot], [-4, top + 6], [14, top], [34, top + 5], [58, top - 3], [82, top + 3], [100, top - 1], [100, foot]]), D, { tone, detail: (x, y) => (cloud(x * 2.2, y * 0.5, 7, 3) - 0.5) * 2.2 + (mod(x + cloud(x, y, 9, 2) * 9, 17) < 1 ? -0.9 : 0) });
// 나크시 로스탐의 네모난 돌탑
function kaaba(p, x, y, s, tone = 0) {
  p.paint(flat(x - 15 * s, y - 4 * s, 30 * s, 4 * s), C, { tone: tone - 0.1 }).paint(flat(x - 13 * s, y - 7 * s, 26 * s, 3.4 * s), C, { tone: tone + 0.3 });
  p.paint(flat(x - 11 * s, y - 46 * s, 22 * s, 40 * s), C, { tone: tone + 0.2, detail: (u, v) => (mod(v - y, 6 * s) < 0.5 ? -0.8 : 0) + (noise(Math.floor(u / 2), Math.floor(v / 2), 4) > 0.86 ? -1.1 : 0) });
  for (const d of [-1, 1]) p.paint(flat(x + d * 10 * s - 1.8 * s, y - 46 * s, 3.6 * s, 40 * s), C, { tone: tone + 0.6 });
  for (const dy of [-42, -33, -15]) for (const dx of [-5, 5]) p.paint(flat(x + (dx - 2) * s, y + dy * s, 4 * s, 5 * s), Z, { tone: tone - 0.7 });
  p.paint(flat(x - 3 * s, y - 28 * s, 6 * s, 10 * s), B, { tone: 0.6 }).paint(flat(x - 4 * s, y - 29.6 * s, 8 * s, 1.8 * s), C, { tone: tone + 0.9 });
  for (let k = 0; k < 6; k += 1) p.paint(flat(x + (-10 + k * 3.6) * s, y - 49.4 * s, 2.4 * s, 2.6 * s), C, { tone: tone + 0.8 }); p.paint(flat(x - 13 * s, y - 47.4 * s, 26 * s, 2.4 * s), C, { tone: tone + 0.7 });
}
// 바위에 새긴 그림. 사람과 말을 그린 뒤 돌빛으로 바꾼다
const carved = (p, draw, tone = 0.4) => { const one = new Pixels(); draw(one); one.recolor(() => D); p.over(one.finish(tone > 0 ? 1 : 0.8)); };
function triumph(p, x, y, s, { kneel = true } = {}) {
  carved(p, (q) => { horseBody(q, x, y, 1.5 * s, D); horseHead(q, x, y, 1.5 * s, D); shah(q, x - 1 * s, y - 9 * s, 1.25 * s, { look: 0.8, right: [8, -12], robe: false }); toga(q, x + 25 * s, y, 1.25 * s, { look: -0.8, left: [-6, -17] }); if (kneel) kneeler(q, x + 38 * s, y, 1.3 * s, D, { side: -1 }); });
}
// 불의 제단
export const altar = (p, x, y, s, big = 1) => { p.paint(shape([[x - 6 * s, y], [x - 5 * s, y - 3 * s], [x + 5 * s, y - 3 * s], [x + 6 * s, y]], { round: 0 }), N, { tone: 0.6 }).paint(flat(x - 2.4 * s, y - 15 * s, 4.8 * s, 12 * s), N, { tone: 0.3 }).paint(shape([[x - 4 * s, y - 14 * s], [x - 6.4 * s, y - 19 * s], [x + 6.4 * s, y - 19 * s], [x + 4 * s, y - 14 * s]], { round: 0 }), N, { tone: 0.8 }); flame(p, x, y - 18 * s, s * big); };
export const halo = (p, x, y, r) => { for (let k = 3; k > 0; k -= 1) p.paint(ellipse(x, y, r * k / 3, r * k / 3), INK.dawn, { tone: 2.4 - k * 0.45, edge: false }); };
export const cypress = (p, x, y, h, tone = 0) => p.paint(limb(x, y, 0.8, x, y - h * 0.2, 0.8), L).paint(curve([[x, y - h], [x + h * 0.13, y - h * 0.5], [x + h * 0.11, y - h * 0.16], [x, y - h * 0.1], [x - h * 0.11, y - h * 0.16], [x - h * 0.13, y - h * 0.5]]), F, { tone, detail: (u, v) => (noise(Math.floor(u), Math.floor(v / 2), 5) > 0.6 ? 0.6 : -0.3) });
const pebble = (p, x, y, r, ink, t = 0.6) => p.paint(ellipse(x, y, r, r * 0.6), ink, { tone: t });

export const SHAPUR = {
  // 절벽 앞의 네모난 돌탑에 글을 새기는 석공
  ssTower() {
    const p = dusk(); sun(p, 82, 22, 6); cliff(p, 14, 66, -0.3); ground(p, 62, Q, 0);
    carved(p, (q) => { q.paint(flat(4, 24, 18, 6), D, { tone: 0.4 }).paint(flat(10, 18, 6, 24), D, { tone: 0.4 }); }); p.paint(flat(11.4, 24, 3.2, 6), B, { tone: 0.5 });
    kaaba(p, 58, 78, 1.18); for (let r = 0; r < 5; r += 1) p.paint(flat(48, 60 + r * 2, 20 - (r === 4 ? 9 : 0), 0.7), INK.umber, { tone: -0.6 });
    for (const x of [39, 49]) p.paint(limb(x, 80, 0.9, x + 1, 46, 0.9), L, { tone: 0.7 }); p.paint(flat(37, 62, 15, 2), L, { tone: 0.9 });
    folk(p, 44, 62, 0.95, L, { look: 0.8, robe: false, legs: Q, hat: N, right: [5, -15], left: [4, -11] }); p.paint(limb(47, 50, 0.5, 52, 47, 0.5), Z, { tone: 1 });
    scribe(p, 22, 91, 1.8, { look: 0.8, right: [6.4, -14] }); sheet(p, 36, 66, 9, 11); folk(p, 82, 92, 1.6, INK.hide, { look: -0.8, hat: N, left: [-5, -14], robe: false, legs: L }); p.paint(limb(72, 72, 0.8, 76, 62, 0.8), L, { tone: 0.9 }).paint(flat(72.6, 59, 6, 4), Z, { tone: 0.8 });
    stones(p, 66, 95, 9, 5, 4, C);
    return p;
  },
  // 등불 하나 켜진 땅속 방, 갓난아이와 어머니
  ssCellar() {
    const p = new Pixels(); p.paint(FULL, N, { tone: -1.1, detail: (x, y) => 1.9 - Math.hypot(x - 46, y - 50) / 24 + bricks(12, 7)(x, y) * 0.5 });
    p.paint(curve([[8, 70], [8, 34], [28, 14], [48, 9], [68, 14], [88, 34], [88, 70]]), N, { tone: -0.7, detail: (x, y) => 1.8 - Math.hypot(x - 46, y - 48) / 24 + bricks(10, 6)(x, y) * 0.6 });
    for (let k = 0; k < 6; k += 1) p.paint(flat(70 + k * 4, 66 - k * 9, 30, 9), N, { tone: 0.1 + k * 0.16 }); p.paint(flat(90, 0, 8, 14), INK.dawn, { tone: 1.6 });
    p.paint(flat(0, 70, SIZE, 26), L, { tone: -0.8, detail: glow(46, 74, 30) }); carpet(p, 42, 78, 46, 15, A); halo(p, 15, 46, 9); lamp(p, 15, 50);
    veiled(p, 42, 89, 1.95, A, W, { look: 0.7, reach: [3, -11] }); p.paint(ellipse(48, 67, 6.4, 4, -18), W, { tone: 0.8, detail: (x, y) => (mod(x + y, 3) < 0.7 ? -0.7 : 0.2) }); sleeper(p, 52, 64.5, 2.6, { skin: T, hat: H });
    elder(p, 77, 88, 1.6, { look: -0.8, left: [-5.4, -12] }); chest(p, 65, 88, 11, 8, L); p.paint(ellipse(65, 81, 2, 2), R, { tone: 1.2 });
    return p;
  },
  // 왕이 앉은 방으로 굴러 들어온 공
  ssPolo() {
    const p = daylight(); wall(p, 46, 18, { from: 40, towers: [54, 84], tone: 0.2 }); ground(p, 46, INK.grass, 0.2); for (const x of [46, 70, 92]) cypress(p, x, 50, 24, 0.1);
    p.paint(flat(0, 0, 34, 66), D, { tone: 0.2, detail: bricks(7, 3.4) }).paint(curve([[4, 66], [4, 26], [16, 10], [30, 26], [30, 66]]), L, { tone: -0.6, detail: glow(16, 40, 26) }); p.paint(flat(0, 64, 44, 5), N, { tone: 0.8 }); p.paint(flat(0, 69, 50, 5), N, { tone: 0.4 });
    seat(p, 16, 65, 0.9); father(p, 16, 57, 1.35, { sit: true, look: 0.8, right: [5.4, -12] });
    for (const [x, y, c] of [[72, 62, Y], [84, 60, V], [92, 66, F]]) { folk(p, x, y, 0.95, c, { look: -0.8, robe: false, legs: W, right: [4.8, -14] }); p.paint(limb(x + 5, y - 13, 0.4, x + 8, y - 2, 0.4), L, { tone: 0.8 }).paint(limb(x + 8, y - 2, 0.7, x + 5, y - 1.4, 0.7), L, { tone: 0.8 }); }
    folk(p, 53, 90, 1.55, S, { look: -0.8, robe: false, legs: W, stride: 2, left: [-6, -8], right: [6, -13] }); p.paint(limb(62, 71, 0.8, 72, 88, 0.8), L, { tone: 0.9 }).paint(limb(72, 88, 1.2, 66, 90, 1.2), L, { tone: 0.9 });
    p.paint(ellipse(32, 87, 4, 4), R, { tone: 0.9, detail: (x, y) => (mod(x - y, 4) < 0.8 ? 1.4 : 0) }); for (const [x, r] of [[40, 1.4], [46, 1]]) spot(p, x, 90, r, C, 1.2, r * 0.5);
    folk(p, 86, 92, 1.35, INK.crown, { look: -0.8, robe: false, legs: W, pose: 'open' });
    return p;
  },
  // 갑옷 끈을 매는 왕자와 편지를 든 아버지
  ssLetter() {
    const p = pavilion(R, { floorInk: S, open: INK.dawn }); tentsFar(p, [42, 54], 60, 0.5, C); lamp(p, 8, 50);
    father(p, 27, 86, 1.95, { look: 0.8, right: [6, -13] }); sheet(p, 41, 60, 9, 13); p.paint(ellipse(41, 67, 1.6, 1.6), R, { tone: 1 });
    iran(p, 66, 87, 1.9, S, { cap: 'none', look: -0.4, robe: false, legs: S, left: [-1.4, -12], right: [1.8, -11], long: 0.5 }); p.paint(curve([[60, 58], [72, 58], [72, 71], [66, 73], [60, 71]]), Z, { tone: 0.6, detail: (x, y) => (mod(x + (Math.floor(y / 2) % 2), 2) < 0.6 || mod(y, 2) < 0.5 ? -1 : 0.4) }); p.line(L, 4, 63, 64, 69, 67, 1).line(L, 4, 69, 64, 63, 67, 1); for (const d of [-1, 1]) p.paint(ellipse(66 + d * 2.6, 66, 1.6, 1.4), T, { tone: 0.8 });
    table(p, 84, 92, 18, 12); p.paint(curve([[78, 80], [79, 72], [84, 68], [89, 72], [90, 80]]), Z, { tone: 0.8 }).paint(limb(84, 80, 0.8, 84, 68, 0.8), G, { tone: 1 }); p.paint(limb(93, 92, 0.9, 91, 50, 0.9), L, { tone: 0.8 }).paint(shape([[91, 42], [93.4, 50], [88.6, 50]], { round: 0 }), Z, { tone: 1.2 });
    return p;
  },
  // 말을 탄 신에게서 고리를 받는 왕
  ssInvestiture() {
    const p = dusk(); sun(p, 48, 30, 13); ridge(p, D, 60, 12, 6, -0.4); ground(p, 60, Q, -0.1);
    for (const [x, y, r] of [[20, 66, 1], [78, 65, -1], [12, 72, 1]]) { p.paint(limb(x, y, 0.5, x + 10 * r, y - 4, 0.5), L, { tone: 0.5 }); fallen(p, x + 3, y + 3, 0.6, A, { side: r }); }
    steed(p, 11, 84, 1.15, INK.horse, { saddle: S }); p.paint(curve([[74, 60], [80, 48], [88, 52], [92, 66], [84, 72]]), A, { tone: 0.4 }).paint(limb(90, 96, 0.9, 80, 44, 0.9), L, { tone: 0.6 });
    father(p, 38, 90, 2.05, { look: 0.8, right: [7.4, -17.4] }); shah(p, 72, 90, 1.95, { cap: 'dome', look: -0.8, left: [-7.6, -17.6] });
    p.paint(ellipse(55.6, 54, 6.4, 6.4), G, { tone: 1.3 }).paint(ellipse(55.6, 54, 4.2, 4.2), INK.dawn, { tone: 1.6 }); p.paint(curve([[52, 60], [49, 72], [53, 74], [56, 61]]), S, { tone: 0.8 }).paint(curve([[57, 61], [58, 74], [62, 72], [59, 60]]), S, { tone: 0.5 }); for (let k = 0; k < 8; k += 1) { const a = k * Math.PI / 4; spot(p, 55.6 + Math.cos(a) * 5.3, 54 + Math.sin(a) * 5.3, 0.7, W, 1.5); }
    return p;
  },
  // 성벽 위의 공주가 날려 보내는 비둘기
  ssNadira() {
    const p = starry(); p.paint(ellipse(76, 18, 9, 9), C, { tone: 1.8 }); ridge(p, INK.night, 66, 6, 4, -0.6); ground(p, 64, Q, -0.9); tentsFar(p, [64, 78, 91], 72, 0.75, S); for (const x of [71, 85]) { halo(p, x, 74, 3.4); flame(p, x, 75, 0.45); }
    wall(p, 98, 42, { ink: INK.hatra, tone: -0.5, to: 50, towers: [10] }); p.paint(flat(-2, 52, 54, 4), INK.hatra, { tone: 0.4 });
    veiled(p, 33, 76, 1.95, INK.hatra, R, { look: 0.8, reach: [7.4, -19] }); for (let x = 0; x < 50; x += 9) p.paint(shape([[x, 78], [x, 69], [x + 2, 69], [x + 2, 65], [x + 5, 65], [x + 5, 69], [x + 7, 69], [x + 7, 78]], { round: 0 }), INK.hatra, { tone: 0.2, detail: bricks(5, 3) }); p.paint(flat(-2, 77, 54, 21), INK.hatra, { tone: -0.2, detail: bricks(9, 4.4) });
    // 발에 글을 묶은 비둘기
    p.paint(curve([[58, 34], [66, 30], [74, 32], [80, 38], [70, 40], [62, 39]]), W, { tone: 0.6 }).paint(ellipse(57, 33, 3.2, 3), W, { tone: 0.8 }).paint(curve([[66, 32], [68, 18], [78, 12], [77, 24], [73, 34]]), W, { tone: 1 }).paint(curve([[64, 33], [58, 20], [60, 12], [68, 22], [70, 33]]), W, { tone: 0.3 }); p.paint(limb(59.6, 31, 0.9, 60, 36, 0.9), INK.night, { tone: 0.8 }); spot(p, 56.4, 32.4, 0.6, B, -1); p.paint(shape([[54.4, 33], [51.4, 34.4], [54.6, 35]], { round: 0 }), G, { tone: 1 });
    p.line(R, 3, 68, 39, 66, 45, 0.8); p.paint(flat(63.4, 44, 5, 3.6), C, { tone: 1.2 });
    shah(p, 74, 95, 1.05, { cap: 'dome', look: -0.8, left: [-3, -14] });
    return p;
  },
  // 아무도 없는 하트라. 기둥 위의 황새 둥지
  ssEmptyHatra() {
    const p = daylight(); sun(p, 16, 16, 6); ridge(p, Q, 56, 7, 7, 0.1); ground(p, 56, Q, 0.2);
    p.paint(flat(26, 24, 66, 36), INK.hatra, { tone: 0.3, detail: bricks(9, 4) }); p.paint(curve([[24, 25], [34, 19], [46, 24], [58, 21], [70, 25], [82, 17], [94, 24], [94, 28], [24, 28]]), INK.hatra, { tone: 0.7 });
    for (const [x, r] of [[42, 8.6], [66, 8.6]]) p.paint(curve([[x - r - 1.6, 60], [x - r - 1.6, 42], [x, 28], [x + r + 1.6, 42], [x + r + 1.6, 60]]), INK.hatra, { tone: 1 }).paint(curve([[x - r, 60], [x - r, 43], [x, 31], [x + r, 43], [x + r, 60]]), L, { tone: -0.9 });
    for (const [x, y] of [[33, 36], [54, 34], [78, 36], [86, 40]]) p.paint(ellipse(x, y, 2.2, 2.6), INK.hatra, { tone: 1.2 }).paint(ellipse(x, y + 0.4, 1, 1.2), INK.hatra, { tone: -0.6 });
    column(p, 14, 34, 52, 1.1, INK.hatra, 0.2); column(p, 86, 62, 26, 1.2, INK.hatra, 0.1); p.paint(curve([[7, 33], [8, 28], [20, 28], [22, 33]]), L, { tone: 0.4, detail: (x, y) => (mod(x + y * 2, 3) < 1 ? -1 : 0.5) });
    p.paint(ellipse(15, 24, 4, 2.6, -14), W, { tone: 0.8 }).paint(limb(18, 22, 0.8, 20, 15, 0.7), W, { tone: 0.8 }).paint(ellipse(20.4, 14, 1.4, 1.3), W, { tone: 1 }).paint(limb(21.4, 14.2, 0.4, 26, 16, 0.3), R, { tone: 1 }).paint(ellipse(11.4, 25, 2, 1.4), B, { tone: 0.6 });
    p.paint(limb(40, 86, 3.4, 62, 82, 3.4), INK.hatra, { tone: 0.5 }).paint(ellipse(63, 81.6, 2, 3.4, -10), INK.hatra, { tone: 1 }); stones(p, 74, 92, 14, 7, 5, INK.hatra); for (const [x, y] of [[30, 74], [52, 70], [28, 92], [70, 74]]) for (const d of [-2, 0, 2]) p.line(F, 2, x, y, x + d, y - 5, 0.8);
    scribe(p, 46, 78, 1.0, { look: 0.8 }); folk(p, 55, 79, 0.95, L, { look: -0.8, hat: N, robe: false, legs: Q, pose: 'fold' }); p.paint(curve([[74, 70], [78, 66], [84, 66], [88, 70], [84, 71], [78, 71]]), INK.hide, { tone: 0.4 }).paint(ellipse(74, 67, 2, 1.8), INK.hide, { tone: 0.6 });
    return p;
  },
  // 아들에게 관을 씌워 주는 늙은 왕
  ssCrown() {
    const p = hall(48, 40, { tone: 0.4, rug: S, drape: R }); altar(p, 12, 84, 0.9); altar(p, 84, 84, 0.9);
    seat(p, 32, 84, 1.1); father(p, 33, 82, 2.0, { look: 0.8, left: [6.6, -21.4], right: [9, -21] }); kneelIran(p, 58, 90, 1.95);
    p.paint(ellipse(53, 38, 4, 3.6), S, { tone: 0.9 }); for (const dx of [-4.6, 0, 4.6]) p.paint(shape([[53 + dx - 2.2, 46], [53 + dx - 2.2, 42], [53 + dx - 0.9, 42], [53 + dx - 0.9, 39.6], [53 + dx + 0.9, 39.6], [53 + dx + 0.9, 42], [53 + dx + 2.2, 42], [53 + dx + 2.2, 46]], { round: 0 }), G, { tone: 1.2 }); p.paint(limb(47, 46, 1.4, 59, 46, 1.4), G, { tone: 1.3 });
    elder(p, 74, 82, 1.35, { look: -0.8, pose: 'fold' }); scribe(p, 91, 92, 1.4, { look: -0.8, left: [-4, -13] }); p.paint(ellipse(84, 73, 3, 3), G, { tone: 1.4 }).paint(ellipse(84, 73, 1.6, 1.8), G, { tone: 0.2 }); magus(p, 6, 94, 1.4, { look: 0.8, pose: 'fold' });
    return p;
  },
  // 안개 낀 카스피 바닷가의 산과 귤나무
  ssCaspian() {
    const p = gloom(); snowPeaks(p, 42, 5); ridge(p, F, 52, 12, 3, -0.4); waves(p, INK.sea, 54, 0.3); for (const [y, t] of [[44, 1.6], [50, 1.2]]) p.paint(curve([[-4, y], [18, y - 3], [40, y + 1], [66, y - 3], [100, y], [100, y + 4], [60, y + 3], [30, y + 5], [-4, y + 4]]), INK.far, { tone: t + 0.4, edge: false });
    p.paint(curve([[-4, 66], [26, 63], [54, 70], [100, 64], [100, 98], [-4, 98]]), INK.grass, { tone: -0.1, detail: (x, y) => (cloud(x, y * 1.6, 7, 3) - 0.5) * 2 });
    p.paint(limb(82, 88, 2.4, 80, 40, 1.8), L, { tone: 0.4 }).paint(limb(80, 62, 1.4, 90, 50, 1), L, { tone: 0.4 }); for (const [x, y, r] of [[72, 42, 11], [88, 40, 11], [80, 32, 12]]) p.paint(ellipse(x, y, r, r * 0.8), F, { tone: 0.3, detail: (u, v) => (noise(Math.floor(u / 1.6), Math.floor(v / 1.6), 4) - 0.5) * 2.4 }); for (const [x, y] of [[66, 42], [74, 47], [80, 38], [88, 45], [92, 37], [72, 34], [84, 29]]) p.paint(ellipse(x, y, 2, 2), INK.dawn, { tone: 1.2 });
    shah(p, 27, 89, 1.95, { look: 0.8, right: [6, -13] }); iran(p, 57, 90, 1.4, F, { cap: 'none', beard: null, look: 0.6, right: [6, -21], left: [-4, -9] }); p.paint(ellipse(65.6, 59, 2, 2), INK.dawn, { tone: 1.4 });
    steed(p, 6, 74, 0.8, INK.horse, { saddle: S });
    return p;
  },
  // 그림책을 펴 든 예언자와 팔짱 낀 사제
  ssMani() {
    const p = hall(46, 42, { tone: 0.3, rug: V }); seat(p, 22, 84, 1.25); shah(p, 22, 73, 1.6, { sit: true, look: 0.8, right: [3.4, -9.6] });
    iran(p, 55, 88, 1.95, V, { cap: 'tall', cloth: W, band: F, look: -0.8, left: [-6.4, -13], right: [-2, -11], long: 1.8 });
    p.paint(shape([[33, 57], [42, 60], [42, 75], [33, 72]], { round: 0 }), C, { tone: 1 }).paint(shape([[42, 60], [51, 57], [51, 72], [42, 75]], { round: 0 }), C, { tone: 0.8 }); p.paint(ellipse(37.4, 65, 2.8, 2.8), G, { tone: 1.3 }).paint(ellipse(37.4, 65.4, 1.3, 1.6), R, { tone: 1 }); for (const [x, y, c] of [[45, 63, F], [48, 66, V], [45.4, 69, X], [35.6, 70, F]]) p.paint(ellipse(x, y, 1.3, 1.5), c, { tone: 0.9 });
    magus(p, 82, 90, 1.85, { look: -0.8, pose: 'fold' }); altar(p, 93, 80, 0.7, 0.9); guard(p, 4, 90, 1.4, R, { look: 0.8 });
    return p;
  },
  // 강가의 로마 진영. 지도 앞의 어린 황제와 장인
  ssRomanCamp() {
    const p = daylight(); ridge(p, D, 40, 8, 5, 0.1); p.paint(curve([[-4, 48], [30, 44], [62, 48], [100, 43], [100, 52], [58, 57], [28, 52], [-4, 56]]), V, { tone: 0.6, detail: (x, y) => (mod(y * 1.4 + Math.sin(x * 0.3), 3) < 0.8 ? 1 : 0) }); ground(p, 54, Q, 0.1); tentsFar(p, [10, 26, 74, 90], 62, 0.9, C);
    for (const [x, h] of [[42, 40], [50, 46], [58, 40]]) { p.paint(limb(x, 66, 0.7, x, 66 - h, 0.7), L, { tone: 0.8 }); if (h > 44) { for (const d of [-1, 1]) p.paint(curve([[x, 21], [x + d * 4, 15], [x + d * 7, 12], [x + d * 5, 21]]), G, { tone: 1.1 }); p.paint(ellipse(x, 18, 1.8, 3), G, { tone: 1.4 }); } else p.paint(flat(x - 4, 27, 8, 8), R, { tone: 0.6 }).paint(ellipse(x, 40, 2.4, 2.4), G, { tone: 1.1 }).paint(ellipse(x, 46, 2.4, 2.4), G, { tone: 1 }); }
    caesar(p, 30, 88, 1.65, { hair: L, look: 0.8, right: [7, -13] }); person(p, 68, 88, 1.95, R, { hat: Z, robe: true, look: -0.8, left: [-6, -11], wear: () => p.paint(curve([[62, 58], [74, 58], [73, 70], [63, 70]]), G, { tone: 0.7, detail: (x, y) => (mod(y, 3) < 0.7 ? -0.9 : 0.2) }) }); bristle(p, 68, 88, 1.95, Z, 0.4);
    table(p, 49, 93, 24, 14); p.paint(shape([[38, 79], [60, 79], [62, 84], [36, 84]], { round: 0 }), C, { tone: 1 }); p.line(V, 3, 40, 82, 58, 80, 0.8); for (const [x, y] of [[45, 81], [52, 82]]) p.paint(ellipse(x, y, 1.1, 0.9), R, { tone: 1 });
    legion(p, 89, 92, 1.5, R, { spear: true, look: -0.8, crest: R }); legion(p, 7, 92, 1.5, R, { spear: true, look: 0.8 });
    return p;
  },
  // 티그리스 가의 큰 아치 궁전
  ssCtesiphon() {
    const p = dusk(); sun(p, 14, 26, 6); iwan(p, 56, 64, 1.12, { tone: 0.2 }); ground(p, 62, Q, 0); p.paint(curve([[-4, 73], [30, 70], [66, 74], [100, 70], [100, 80], [62, 83], [28, 79], [-4, 83]]), V, { tone: 0.1, detail: (x, y) => (cloud(x * 0.5, y * 2.8, 7, 5) - 0.5) * 2.8 });
    for (const x of [8, 94]) palm(p, x, 74, 0.9); for (const [x, c] of [[46, Y], [52, R], [64, F]]) iran(p, x, 69, 0.62, c, { long: 0.4 });
    shah(p, 28, 90, 1.85, { look: 0.6, right: [3, -11] }); sheet(p, 35, 71, 7, 8); folk(p, 72, 92, 1.5, L, { look: -0.8, pose: 'open', robe: false, legs: Q, hat: H }); p.paint(limb(80, 76, 0.7, 86, 94, 0.7), L, { tone: 0.8 }); steed(p, 90, 91, 0.8, INK.hide, { saddle: R });
    return p;
  },
  // 돈 자루를 쏟는 로마 황제
  ssRansom() {
    const p = pavilion(S, { open: INK.dawn }); tentsFar(p, [44, 53], 60, 0.45, R); seat(p, 22, 84, 1.25); shah(p, 22, 73, 1.65, { sit: true, look: 0.8, right: [5, -11] }); guard(p, 5, 88, 1.35, R, { look: 0.8 });
    caesar(p, 60, 87, 1.95, { hair: H, look: -0.8, left: [-6.6, -9], right: [6.6, -9] }); bristle(p, 60, 87, 1.95, H, 0.4);
    for (const [x, y] of [[40, 92], [47, 95], [80, 91]]) p.paint(curve([[x - 5, y], [x - 5, y - 6], [x - 2, y - 9], [x + 2, y - 9], [x + 5, y - 6], [x + 5, y]]), L, { tone: 0.6 }).paint(limb(x - 2, y - 8.6, 0.8, x + 2, y - 8.6, 0.8), R, { tone: 0.8 }); for (let k = 0; k < 26; k += 1) p.paint(ellipse(28 + noise(k, 1, 6) * 36, 90 + noise(k, 2, 6) * 6, 1.5, 0.9), k % 3 ? G : INK.silver, { tone: 1.2 });
    scribe(p, 84, 80, 1.3, { look: -0.8, left: [-3, -13] }); sheet(p, 78, 64, 6, 7); legion(p, 94, 92, 1.4, R, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 눈 덮인 산 아래 아르메니아로 떠나는 왕자
  ssArmenia() {
    const p = daylight(); snowPeaks(p, 56, 8); p.paint(shape([[36, 58], [58, 12], [82, 58]], { round: 0 }), INK.rock, { tone: 0.2 }).paint(shape([[49, 31], [58, 12], [68, 31], [62, 28], [58, 34], [54, 28]], { round: 0 }), W, { tone: 1.2 }); ground(p, 56, INK.grass, 0);
    p.paint(flat(70, 48, 16, 12), N, { tone: 0.4, detail: bricks(6, 3) }).paint(shape([[67, 48], [78, 40], [89, 48]], { round: 0 }), INK.terracotta, { tone: 0.4 }); for (const x of [72, 76, 80, 84]) p.paint(flat(x - 0.8, 48, 1.6, 12), C, { tone: 0.8 });
    shah(p, 26, 88, 1.95, { look: 0.8, right: [7, -13] }); steed(p, 80, 90, 1.35, W, { saddle: V }); iran(p, 55, 90, 1.85, V, { cap: 'dome', cloth: V, band: W, look: -0.8, left: [-6, -13], long: 0.8, right: [6.4, -14] });
    p.paint(ellipse(40.6, 63, 3.4, 2.2), G, { tone: 1.3 }).paint(shape([[37.4, 62], [38, 58], [39.6, 61], [40.6, 57], [41.8, 61], [43.4, 58], [44, 62]], { round: 0 }), G, { tone: 1.4 }); folk(p, 7, 78, 0.95, INK.georgia, { look: 0.8 }); folk(p, 94, 70, 0.8, INK.georgia, { look: -0.8 });
    return p;
  },
  // 밤의 천막에서 산길을 그려 보이는 마레아데스
  ssMareades() {
    const p = pavilion(INK.night, { floorInk: S }); halo(p, 47, 58, 13); shah(p, 22, 84, 1.8, { look: 0.8, pose: 'fold' }); iran(p, 74, 82, 1.55, V, { look: -0.8, pose: 'fold', long: 0.8 });
    toga(p, 57, 90, 1.85, { stripe: R, look: -0.8, left: [-6.4, -9.4], right: [5, -9], beard: L }); table(p, 40, 95, 32, 15); p.paint(shape([[26, 80], [54, 80], [57, 86], [23, 86]], { round: 0 }), C, { tone: 1 }); p.paint(curve([[28, 84], [33, 81], [38, 84]]), INK.rock, { tone: 0.6 }).paint(ellipse(46, 83, 3, 1.4), R, { tone: 0.9 }); p.line(L, 1, 35, 83, 44, 83, 0.7); lamp(p, 47, 62);
    chest(p, 88, 95, 15, 11); for (let k = 0; k < 8; k += 1) p.paint(ellipse(83 + k * 1.5, 82.4 + (k % 2), 1.4, 1), G, { tone: 1.4 });
    return p;
  },
  // 극장의 무대에서 산을 가리키는 배우
  ssTheatre() {
    const p = dusk(); ridge(p, INK.rock, 40, 26, 9, -0.3); for (const [x, y] of [[20, 28], [27, 21], [35, 20], [43, 22], [62, 16], [70, 15], [78, 17]]) { p.paint(ellipse(x, y - 1, 1.2, 1.7), S, { tone: 0.2 }).paint(limb(x + 1.4, y, 0.3, x + 1.4, y - 6, 0.3), L, { tone: 0.6 }); spot(p, x, y - 3, 0.7, B, 0); }
    for (let r = 0; r < 4; r += 1) { const y = 40 + r * 6; p.paint(curve([[-6, y + 9], [16, y + 1], [48, y - 3], [80, y + 1], [102, y + 9], [102, y + 16], [-6, y + 16]]), N, { tone: 0.6 - r * 0.12, detail: (u, v) => (mod(u, 11) < 0.6 ? -0.7 : 0.1) }); for (let k = 0; k < 12; k += 1) { const x = 4 + k * 8 + (r % 2) * 4; const v = y + 2 + (((x - 48) / 48) ** 2) * 9; p.paint(ellipse(x, v, 2.3, 2.7), [R, V, F, Y, C, X, INK.sea][(k * 3 + r) % 7], { tone: 0.5 }).paint(ellipse(x, v - 3.8, 1.5, 1.7), k % 3 ? H : L, { tone: 0.5 }); } }
    p.paint(flat(0, 72, SIZE, 24), L, { tone: 0.3, detail: (x) => (mod(x, 7) < 0.7 ? -0.9 : 0.6 - Math.abs(x - 48) / 50) }).paint(flat(0, 71, SIZE, 2.4), G, { tone: 0.7 });
    gown(p, 56, 92, 1.95, INK.saka, INK.ginger, { look: -0.8, reach: [-7.4, -20] }); person(p, 30, 93, 1.8, Y, { robe: true, hat: L, look: 0.8, pose: 'open' }); p.paint(ellipse(78, 91, 5, 4), C, { tone: 0.9 }); spot(p, 76.4, 90, 1, B, 0); spot(p, 80, 90, 1, B, 0); p.paint(ellipse(78.2, 93, 1.8, 0.9), B, { tone: 0.2 });
    return p;
  },
  // 불타는 안티오크
  ssAntiochFire() {
    const p = new Pixels(); p.paint(FULL, R, { tone: -0.9, detail: (x, y) => y / 40 + (cloud(x, y, 12, 4) - 0.5) * 1.6 }); ridge(p, INK.rock, 46, 20, 9, -1.4);
    for (const [x, w, h] of [[2, 18, 26], [22, 14, 18], [62, 16, 22], [80, 18, 30]]) { p.paint(flat(x, 66 - h, w, h), D, { tone: -0.8, detail: bricks(6, 3) }).paint(shape([[x - 2, 66 - h], [x + w / 2, 58 - h], [x + w + 2, 66 - h]], { round: 0 }), INK.terracotta, { tone: -0.6 }); for (const d of [0.25, 0.7]) p.paint(flat(x + w * d - 1.4, 70 - h, 3, 6), INK.dawn, { tone: 1.6 }); }
    for (const [x, y, s] of [[10, 42, 1.4], [30, 50, 1.1], [70, 44, 1.5], [90, 38, 1.3]]) { smoke(p, x, y - 12, s, -1.2); flame(p, x, y, s); }
    p.paint(flat(0, 64, SIZE, 32), N, { tone: -0.7, detail: (x, y) => 1.5 - Math.hypot(x - 48, (y - 64) * 1.4) / 32 + (mod(x + y * 0.5, 12) < 0.7 || mod(y, 7) < 0.6 ? -0.6 : 0) }); for (const x of [40, 52]) column(p, x + 2, 42, 28, 0.8, C, -0.4);
    for (const [x, c, d] of [[14, V, 1], [86, F, -1]]) folk(p, x, 92, 1.5, c, { look: d * 0.8, stride: 1.8, pose: 'open' }); veiled(p, 66, 90, 1.55, Q, C, { look: 0.8, reach: [4, -11] }); folk(p, 76, 93, 0.95, C, { look: 0.8 }); guard(p, 32, 90, 1.65, S, { look: 0.8 }); toga(p, 49, 88, 1.5, { stripe: R, look: -0.6, left: [-2, -10], right: [2, -10], beard: L }); p.paint(limb(45, 73, 1, 53, 73, 1), L, { tone: 1 });
    return p;
  },
  // 석 달을 걷는 사람들
  ssCaptives() {
    const p = daylight(); sun(p, 78, 16, 7); ridge(p, D, 48, 10, 4, 0.2); ground(p, 48, Q, 0.2); p.paint(curve([[-4, 98], [20, 78], [52, 64], [70, 54], [78, 50], [84, 50], [80, 56], [70, 68], [62, 82], [58, 98]]), Q, { tone: 0.9 });
    for (const [x, y, s, c] of [[78, 54, 0.34, C], [73, 57, 0.42, V], [68, 60, 0.5, R], [62, 64, 0.62, F], [54, 69, 0.76, L]]) folk(p, x, y, s, c, { back: true, legs: c }); shah(p, 88, 80, 1.3, { look: -0.8, left: [-6, -14] });
    veiled(p, 30, 88, 1.95, INK.jujube, C, { look: 0.7, reach: [4, -12] }); p.paint(curve([[34, 66], [38, 62], [42, 65], [42, 74], [36, 75]]), INK.jujube, { tone: 0.8 }); sleeper(p, 40, 62, 2.8, { skin: T, hat: H }); folk(p, 50, 92, 1.15, V, { look: -0.8, left: [-4.6, -14], robe: false, legs: T, boots: C }); p.paint(limb(47, 89.6, 1.3, 47, 91.6, 1.5), C, { tone: 1 }).paint(limb(53, 89.6, 1.3, 53, 91.6, 1.5), C, { tone: 1 });
    p.paint(curve([[-3, 74], [-4, 60], [4, 50], [14, 50], [20, 60], [19, 74]]), INK.hide, { tone: 0.4, detail: (x, y) => (mod(x + y, 6) < 0.8 ? -0.8 : 0.2) }); folk(p, 9, 92, 1.7, L, { look: 0.8, robe: false, legs: Q, pose: 'fold' }); guard(p, 70, 94, 1.4, R, { look: 0.8 });
    return p;
  },
  // 선물을 가득 실은 낙타들
  ssCamels() {
    const p = dusk(); sun(p, 20, 24, 8); ridge(p, D, 44, 8, 8, 0); ground(p, 46, Q, 0.2); palm(p, 90, 58, 1); iwan(p, 74, 50, 0.44, { tone: 0.2 });
    camel(p, 20, 66, 0.75, { load: M }); camel(p, 44, 70, 0.9, { load: V }); camel(p, 76, 80, 1.25, { load: M }); for (const [x, y, c] of [[72, 53, G], [78, 51, R], [68, 56, X]]) p.paint(ellipse(x, y, 3.4, 2.6), c, { tone: 0.9 });
    palmyran(p, 48, 91, 1.95, Q, { look: -0.8, left: [-6, -11], right: [-1.6, -10] }); chest(p, 37, 76, 10, 7, INK.mahogany); spot(p, 35, 67.6, 1.2, R, 1.4); spot(p, 39, 67.4, 1.2, V, 1.4);
    iran(p, 16, 92, 1.85, INK.night, { look: 0.8, pose: 'fold', beard: Z, hair: Z, long: 1.6, band: INK.silver }); folk(p, 92, 94, 1.3, INK.leather, { look: -0.8, skin: U });
    return p;
  },
  // 강에 던져지는 비단과 보물
  ssGifts() {
    const p = gloom(); ridge(p, D, 42, 7, 5, -0.2); p.paint(flat(0, 42, SIZE, 54), V, { tone: 0, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 2.8 }); p.paint(curve([[-4, 60], [22, 58], [44, 66], [50, 80], [46, 98], [-4, 98]]), Q, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.6 }); p.paint(curve([[78, 52], [100, 48], [100, 66], [88, 62]]), Q, { tone: -0.2 });
    for (const [x, y, c, t] of [[62, 60, M, 8], [76, 76, X, -12], [60, 84, R, 6]]) p.paint(curve([[x - 10, y + t * 0.2], [x - 3, y - 3], [x + 4, y + 1], [x + 12, y - 3], [x + 10, y + 3], [x + 2, y + 5], [x - 6, y + 3]]), c, { tone: 0.7, detail: (u, v) => (mod(u + v, 4) < 0.8 ? -0.8 : 0.3) }); chest(p, 78, 64, 10, 6); for (const [x, y] of [[66, 72], [72, 68], [86, 82], [68, 92], [84, 90]]) p.paint(ellipse(x, y, 3.6, 0.9), W, { tone: 1, edge: false });
    shah(p, 20, 90, 2.0, { look: 0.8, right: [8, -15], left: [-3, -10] }); for (const [x, y, r] of [[40, 52, 12], [47, 45, -24], [44, 62, 40], [54, 52, 60]]) p.paint(shape([[x - 2.4, y - 1.6], [x + 2, y - 2.4], [x + 2.6, y + 1.4], [x - 1.8, y + 2]], { round: 0.1, tilt: r / 100 }), C, { tone: 1.2 });
    guard(p, 43, 92, 1.45, R, { look: 0.8, spear: false, right: [6.4, -15], left: [6, -11] }); p.paint(ellipse(56, 68, 4, 3), G, { tone: 1.2 }); palmyran(p, 90, 60, 0.75, Q, { look: -0.8, pose: 'fold' }); tears(p, 90, 60, 0.75);
    return p;
  },
  // 흙에 묻힌 두라의 거리
  ssDura() {
    const p = dusk(); sun(p, 76, 24, 7); p.paint(flat(0, 48, SIZE, 14), V, { tone: 0.4, detail: (x, y) => (mod(y + Math.sin(x * 0.4), 3) < 0.7 ? 1 : 0) }); ground(p, 58, Q, 0); wall(p, 66, 30, { towers: [16, 46], to: 58, tone: 0 }); p.paint(shape([[56, 34], [62, 42], [60, 50], [68, 60], [66, 68], [50, 68]], { round: 0.1 }), D, { tone: -0.3, detail: bricks(7, 3.2) });
    p.paint(curve([[-4, 62], [16, 54], [36, 52], [54, 58], [72, 72], [84, 78], [84, 98], [-4, 98]]), Q, { tone: 0.3, detail: (x, y) => (cloud(x, y * 1.4, 6, 8) - 0.5) * 2 });
    for (const [x, y, w, h] of [[8, 84, 20, 14], [40, 88, 22, 13], [66, 92, 18, 10]]) { p.paint(flat(x, y - h, w, h), C, { tone: -0.1, detail: bricks(6, 3) }).paint(flat(x + w * 0.4, y - h * 0.7, 4.6, h * 0.7), B, { tone: 0.6 }); p.paint(curve([[x - 2, y + 1], [x + w * 0.3, y - 3], [x + w * 0.5, y - 1], [x + w + 2, y - h * 0.4], [x + w + 3, y + 1]]), Q, { tone: 0.6 }); }
    p.paint(ellipse(24, 92, 4.6, 2, 8), Z, { tone: 0.6 }).paint(ellipse(24, 91.6, 1.6, 1), G, { tone: 1 }); p.paint(limb(30, 95, 0.5, 44, 91, 0.5), L, { tone: 0.6 }); for (const [x, y] of [[82, 88], [88, 82], [70, 80]]) for (const d of [-2, 0, 2]) p.line(F, 1, x, y, x + d, y - 5, 0.8);
    for (const [x, y] of [[36, 18], [42, 14], [50, 19]]) p.line(B, 1, x - 2.4, y - 1, x, y, 0.7).line(B, 1, x, y, x + 2.4, y - 1, 0.7);
    return p;
  },
  // 등불에 비친 회당의 벽화
  ssSynagogue() {
    const p = new Pixels(); const near = glow(48, 42, 36, 0.4); p.paint(FULL, C, { tone: -0.6, detail: near });
    const cells = [[2, 4, 28, 27, INK.terracotta], [33, 4, 30, 27, V], [66, 4, 28, 27, Q], [2, 34, 28, 26, F], [66, 34, 28, 26, INK.jujube]];
    for (const [x, y, w, h, c] of cells) p.paint(flat(x, y, w, h), INK.umber, { tone: near(x + w / 2, y + h / 2) - 0.4 }).paint(flat(x + 1.6, y + 1.6, w - 3.2, h - 3.2), c, { tone: 0.2, detail: near });
    // 떨기나무 앞의 모세, 갈라진 바다, 말 탄 하만과 왕의 자리의 에스더, 언약궤
    folk(p, 12, 29, 0.85, W, { look: 0.8, right: [5.6, -12] }); p.paint(ellipse(23, 17, 4, 5), F, { tone: 0.6 }); flame(p, 23, 17, 0.5); p.paint(shape([[35, 29], [44, 8], [46, 29]], { round: 0 }), INK.sea, { tone: 0.3 }).paint(shape([[52, 29], [54, 8], [61, 29]], { round: 0 }), INK.sea, { tone: 0.3 }); folk(p, 49, 28, 0.7, W, { look: 0, right: [6, -21] }); for (const x of [36, 40, 57, 60]) p.paint(ellipse(x, 26, 1.3, 1.6), R, { tone: 0.5 });
    p.paint(flat(74, 15, 12, 10), G, { tone: 1 }).paint(curve([[74, 15], [77, 10], [83, 10], [86, 15]]), G, { tone: 1.3 }); for (const x of [70, 90]) folk(p, x, 29, 0.6, W, { look: 0 });
    horseBody(p, 14, 57, 0.7, W); horseHead(p, 14, 57, 0.7, W); folk(p, 14, 49, 0.55, X, { look: 0.8 }); lady(p, 74, 57, 0.75, X, H, { look: 0.8 }); folk(p, 86, 57, 0.8, G, { look: -0.8, right: [2, -12] });
    p.paint(curve([[34, 62], [34, 44], [48, 34], [62, 44], [62, 62]]), C, { tone: 0.8 }).paint(curve([[38, 62], [38, 47], [48, 39], [58, 47], [58, 62]]), V, { tone: -0.2, detail: near }); for (const d of [-1, 1]) p.paint(flat(48 + d * 12.4 - 1.4, 43, 2.8, 19), C, { tone: 1.2 }); for (let k = -3; k <= 3; k += 1) p.paint(limb(48, 58, 0.4, 48 + k * 2.4, 50 + Math.abs(k) * 0.6, 0.4), G, { tone: 1.3 });
    p.paint(flat(0, 62, SIZE, 34), N, { tone: -0.8, detail: glow(50, 72, 30) }); p.paint(curve([[62, 98], [70, 80], [88, 68], [100, 66], [100, 98]]), Q, { tone: -0.2, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) * 2 });
    folk(p, 36, 91, 1.95, INK.adobe, { back: true, robe: false, legs: L, hat: L, right: [6.4, -19] }); halo(p, 50, 52, 7); p.paint(ellipse(50, 54, 3.6, 1.8), G, { tone: 0.9 }); flame(p, 50, 53, 0.45); p.paint(limb(20, 95, 1, 26, 73, 1), L, { tone: 0.8 }).paint(curve([[17, 75], [26, 69], [35, 76], [26, 73]]), Z, { tone: 0.8 });
    return p;
  },
  // 열병이 퍼진 로마의 진영
  ssPlague() {
    const p = gloom(); ridge(p, INK.rock, 44, 9, 6, -0.6); ground(p, 48, Q, -0.5); tentsFar(p, [12, 32, 66, 88], 58, 1, C); smoke(p, 48, 46, 1, -0.4); fire(p, 48, 60, 0.7);
    for (const [x, y, sd, c] of [[16, 74, 1, C], [80, 72, -1, C]]) { p.paint(flat(x - 12, y - 1, 24, 4), L, { tone: 0.4 }); fallen(p, x, y, 1.05, c, { side: sd, skin: INK.mahogany, hat: B }); }
    caesar(p, 48, 89, 1.95, { look: -0.4, pose: 'fold' }); folk(p, 26, 93, 1.55, V, { look: -0.8, left: [-5, -9], hat: L }); p.paint(ellipse(16, 80, 3, 1.8), INK.terracotta, { tone: 0.8 }); toga(p, 76, 92, 1.7, { hair: INK.silver, beard: INK.silver, look: -0.8, left: [-5, -12] }); p.paint(limb(86, 94, 1, 85, 64, 1), L, { tone: 0.8 }); sheet(p, 66, 72, 6, 8);
    p.paint(curve([[88, 70], [92, 56], [96, 54], [98, 70]]), INK.leather, { tone: 0.2 }); steed(p, 6, 60, 0.62, INK.hide);
    return p;
  },
  // 왕 앞에 선 사로잡힌 황제
  ssValerian() {
    const p = pavilion(S, { open: INK.dawn }); seat(p, 21, 84, 1.3); shah(p, 21, 72.6, 1.7, { sit: true, look: 0.8, right: [6, -12] });
    caesar(p, 58, 88, 2.0, { look: -0.8, left: [-3, -10], right: [3, -10] }); guard(p, 78, 86, 1.65, R, { look: -0.8 }); guard(p, 4, 86, 1.45, INK.crown, { look: 0.8 });
    // 비워 둔 접의자와 벗어 놓은 투구
    p.paint(limb(36, 95, 1, 46, 84, 1), G, { tone: 0.8 }).paint(limb(46, 95, 1, 36, 84, 1), G, { tone: 0.8 }).paint(flat(34, 82, 14, 2.6), R, { tone: 0.8 }); p.paint(curve([[68, 95], [68, 89], [73, 86], [78, 89], [78, 95]]), G, { tone: 0.8 }).paint(curve([[69, 88], [73, 82], [79, 87], [73, 86]]), X, { tone: 0.8 }); legion(p, 92, 95, 1.35, R, { look: -0.8, left: [-1.4, -9], right: [1.4, -9], metal: L }); p.paint(limb(89, 83, 0.8, 95, 83, 0.8), L, { tone: 1 });
    return p;
  },
  // 절벽에 새긴 말 탄 왕과 두 황제
  ssRelief() {
    const p = daylight(); cliff(p, 4, 76, 0.1); p.paint(flat(14, 18, 74, 46), D, { tone: -0.7, detail: (x, y) => (cloud(x, y, 6, 5) - 0.5) * 0.8 }).paint(flat(14, 16, 74, 2.4), D, { tone: 0.9 }).paint(flat(14, 63, 74, 2.4), D, { tone: 0.7 });
    triumph(p, 40, 62, 1.02); ground(p, 72, Q, 0.2); for (const x of [12, 50]) p.paint(limb(x, 88, 1, x, 40, 1), L, { tone: 0.5 }); p.paint(flat(8, 66, 46, 2.2), L, { tone: 0.8 });
    folk(p, 22, 66, 1.05, L, { back: true, robe: false, legs: Q, hat: N, right: [5.4, -18] }); p.paint(limb(28, 47, 0.6, 31, 42, 0.6), Z, { tone: 1.2 });
    shah(p, 70, 94, 1.15, { back: true, robe: true, pose: 'hip' }); scribe(p, 52, 94, 1.05, { look: 0.8, right: [4, -13] }); magus(p, 87, 94, 1.1, { look: -0.8, pose: 'fold' }); stones(p, 14, 93, 11, 7, 4, D);
    return p;
  },
  // 사모사타의 성벽에서 돌아서는 재무관
  ssSamosata() {
    const p = gloom(); p.paint(flat(0, 44, SIZE, 12), V, { tone: 0.3, detail: (x, y) => (mod(y + Math.sin(x * 0.4), 3) < 0.7 ? 1 : 0) }); ridge(p, D, 44, 9, 4, 0); ground(p, 54, Q, -0.1); wall(p, 74, 34, { ink: N, from: 34, towers: [44, 88], gate: 66, tone: 0 }); for (const x of [56, 76]) legion(p, x, 41, 0.7, R, { spear: true });
    floor(p, 74, N, -0.3); toga(p, 60, 91, 1.95, { hair: INK.silver, beard: INK.silver, look: 0.8, right: [6, -11], left: [-6.8, -14] }); p.paint(limb(73, 95, 1.1, 72, 66, 1.1), L, { tone: 0.8 }); steed(p, 3, 78, 0.95, INK.horse, { saddle: INK.crown }); iran(p, 23, 91, 1.8, INK.crown, { look: 0.8, pose: 'open' }); sheet(p, 36, 74, 6, 8);
    for (const [x, c] of [[82, X], [92, R]]) person(p, x, 94, 1.25, c, { hat: L, robe: false, legs: T, look: -0.8 });
    return p;
  },
  // 적진을 뚫고 달리는 데모스테네스
  ssDemosthenes() {
    const p = dusk(); smoke(p, 20, 40, 1.4, -1); smoke(p, 78, 36, 1.2, -1); wall(p, 58, 26, { ink: N, towers: [14, 82], gate: 48, tone: -0.4 }); flame(p, 26, 36, 1); flame(p, 68, 34, 1.1); ground(p, 58, Q, -0.2);
    for (const [x, y, r] of [[22, 82, 9], [12, 88, 7], [34, 90, 6]]) p.paint(curve([[x - r, y], [x - r * 0.8, y - r * 0.6], [x, y - r], [x + r * 0.8, y - r * 0.5], [x + r, y]]), Q, { tone: 1, edge: false }); steed(p, 48, 85, 1.75, INK.ginger, { run: true, saddle: INK.sea });
    person(p, 46, 74, 1.55, INK.sea, { hat: L, robe: false, legs: L, look: 0.8, right: [6.6, -20], left: [5, -12], wear: () => p.paint(curve([[41, 51], [51, 51], [50, 60], [42, 60]]), Z, { tone: 0.6, detail: (x, y) => (mod(y, 2.4) < 0.6 ? -1 : 0.3) }) }); bristle(p, 46, 74, 1.55, L, 1); p.paint(limb(56.4, 43, 0.9, 68, 26, 0.7), INK.steel, { tone: 1.4 }).paint(limb(54, 41, 0.8, 59, 45, 0.8), G, { tone: 1.1 }); p.paint(curve([[41, 50], [30, 48], [18, 54], [20, 62], [32, 58], [42, 60]]), INK.sea, { tone: 0.6 });
    guard(p, 82, 92, 1.6, S, { look: -0.8, spear: false, left: [-7, -15], right: [6, -17] }); fallen(p, 30, 94, 0.95, R, { side: -1 }); guard(p, 13, 74, 1.1, R, { look: 0.8, spear: false, right: [6.6, -14] });
    return p;
  },
  // 떠나는 로마의 배와 빈 천막
  ssShore() {
    const p = dusk(); sun(p, 74, 28, 9); waves(p, INK.sea, 40, 0.2); for (const [x, y, s] of [[64, 52, 0.5], [84, 48, 0.36], [48, 46, 0.3]]) ship(p, 'trireme', R, x, y, s); p.paint(curve([[-4, 60], [30, 58], [62, 68], [100, 74], [100, 98], [-4, 98]]), Q, { tone: 0.1, detail: (x, y) => (cloud(x, y * 1.5, 6, 3) - 0.5) * 1.8 });
    p.paint(shape([[2, 76], [6, 54], [20, 38], [34, 54], [40, 76]], { round: 0.1 }), S, { tone: 0.3, detail: (x) => (mod(x, 6) < 0.9 ? -0.9 : 0.2) }).paint(shape([[13, 76], [19, 50], [27, 76]], { round: 0.1 }), B, { tone: 0.7 }).paint(curve([[26, 76], [23, 60], [30, 58], [36, 74]]), S, { tone: 0.8 }); p.paint(ellipse(20, 38, 2, 2), G, { tone: 1.2 });
    shah(p, 74, 92, 1.85, { back: true, pose: 'down' }); veiled(p, 48, 92, 1.8, S, INK.crown, { look: 0.8, reach: [5, -12] }); for (const [x, y, c] of [[30, 88, G], [36, 92, R], [24, 93, G]]) p.paint(ellipse(x, y, 2.6, 1.4), c, { tone: 1.1 }); p.paint(curve([[8, 90], [14, 86], [22, 88], [18, 94], [10, 94]]), X, { tone: 0.6 });
    return p;
  },
  // 에데사의 문 앞에 쏟아 놓은 시리아의 돈
  ssEdessaToll() {
    const p = daylight(); ridge(p, D, 40, 14, 7, 0); wall(p, 62, 32, { ink: N, towers: [18, 78], gate: 48, tone: 0.2 }); for (const x of [32, 64]) legion(p, x, 29, 0.72, F, { spear: true, crest: F }); ground(p, 62, Q, 0.1);
    p.paint(curve([[34, 88], [40, 78], [48, 73], [58, 78], [66, 88]]), G, { tone: 0.8, detail: (x, y) => (noise(Math.floor(x / 1.4), Math.floor(y / 1.2), 5) - 0.5) * 3 }); for (const [x, y] of [[36, 90], [66, 91], [42, 92]]) p.paint(curve([[x - 5, y], [x - 5, y - 6], [x - 2, y - 9], [x + 2, y - 9], [x + 5, y - 6], [x + 5, y]]), L, { tone: 0.6 });
    camel(p, -2, 72, 0.8, { load: S }); shah(p, 23, 90, 1.95, { look: 0.8, right: [7, -12] }); legion(p, 76, 86, 1.6, F, { look: -0.8, crest: F, beard: INK.ginger, pose: 'fold' }); guard(p, 92, 95, 1.3, R, { look: -0.8 });
    return p;
  },
  // 불탄 밭과 멀리 보이는 팔미라의 기병
  ssRuinedFields() {
    const p = gloom(); ridge(p, D, 46, 7, 5, -0.3); ground(p, 48, INK.umber, 0.2); for (let r = 0; r < 6; r += 1) p.paint(curve([[-4, 54 + r * 7], [40, 51 + r * 8], [100, 54 + r * 7.4], [100, 56 + r * 7.4], [40, 53.4 + r * 8], [-4, 56 + r * 7]]), B, { tone: 0.4, edge: false });
    for (const [x, y, s] of [[70, 46, 0.4], [80, 45, 0.36], [89, 46, 0.4]]) { steed(p, x, y, s, INK.horse); folk(p, x, y - 3, s * 0.8, M, { hat: H }); p.paint(limb(x + 3, y - 2, 0.3, x + 4, y - 18, 0.3), L, { tone: 0.8 }).paint(shape([[x + 4, y - 18], [x + 9, y - 16.6], [x + 4, y - 14]], { round: 0 }), M, { tone: 1 }); }
    p.paint(flat(6, 44, 18, 14), D, { tone: -0.5, detail: bricks(6, 3) }).paint(shape([[4, 44], [12, 38], [16, 42], [20, 40], [24, 46]], { round: 0 }), L, { tone: -0.8 }); smoke(p, 16, 40, 0.7, -0.8); p.paint(limb(40, 72, 1.2, 40, 50, 0.9), B, { tone: 0.6 }).paint(limb(40, 60, 0.8, 47, 52, 0.5), B, { tone: 0.6 }).paint(limb(40, 56, 0.7, 34, 49, 0.4), B, { tone: 0.6 });
    shah(p, 60, 91, 1.95, { look: 0.6, beard: Z, hair: Z, pose: 'fold' }); iran(p, 28, 92, 1.75, INK.night, { look: 0.8, beard: INK.silver, hair: INK.silver, band: INK.silver, long: 2, right: [5, -11] }); sheet(p, 38, 74, 6, 7); for (const [x, y] of [[80, 88], [88, 92], [74, 95]]) for (const d of [-2, 0, 2]) p.line(INK.bamboo, 1, x, y, x + d, y - 6, 0.8);
    return p;
  },
  // 강을 가로지르는 황제의 다리와 둑
  ssDam() {
    const p = daylight(); sun(p, 82, 14, 6); ridge(p, D, 38, 8, 6, 0.1); wall(p, 38, 11, { from: 60, towers: [70, 90], tone: 0.2 }); p.paint(flat(0, 38, SIZE, 58), V, { tone: 0.5, detail: (x, y) => (cloud(x * 0.5, y * 2.2, 8, 5) - 0.5) * 2.2 });
    p.paint(flat(-2, 44, 100, 18), N, { tone: 0.4, detail: bricks(8, 3.6) }).paint(flat(-2, 42, 100, 2.8), N, { tone: 1 }); for (const x of [8, 28, 48, 68, 88]) p.paint(curve([[x - 6, 62], [x - 6, 54], [x, 47], [x + 6, 54], [x + 6, 62]]), INK.night, { tone: 0.3 }).paint(shape([[x + 8, 62], [x + 10, 54], [x + 12, 62], [x + 10, 67]], { round: 0 }), N, { tone: 0.8 });
    p.paint(flat(-2, 61, 100, 6), N, { tone: 0.1, detail: bricks(8, 3) }); for (let x = 2; x < 96; x += 5) p.paint(limb(x, 66, 1.4, x + 0.6, 72 + (x % 3), 1.8), W, { tone: 1, edge: false }); for (const [x, c] of [[20, Q], [54, L], [80, F]]) folk(p, x, 43, 0.62, c, { hat: L });
    p.paint(curve([[-4, 82], [24, 76], [58, 80], [100, 76], [100, 98], [-4, 98]]), Q, { tone: 0.2, detail: (x, y) => (cloud(x, y * 1.5, 6, 3) - 0.5) * 1.6 });
    person(p, 40, 92, 1.75, D, { hat: L, skin: INK.skin, robe: false, legs: L, look: 0.8, right: [8, -16], left: [-4, -10] }); bristle(p, 40, 92, 1.75, L, 0.8); shah(p, 82, 92, 1.75, { look: -0.8, pose: 'fold' }); p.paint(flat(54, 87, 14, 8), N, { tone: 0.7, detail: bricks(14, 8) }).paint(limb(59, 89, 0.7, 64, 89, 0.7), Z, { tone: 1.4 }); caesar(p, 10, 92, 1.45, { look: 0.8, pose: 'fold' }); person(p, 25, 95, 1.2, L, { hat: H, skin: INK.skin, robe: false, legs: Q, look: 0.8, left: [3, -10], right: [6, -9] }); p.paint(flat(29, 84, 8, 5), N, { tone: 0.8 });
    return p;
  },
  // 색돌을 박는 비샤푸르의 궁궐 바닥
  ssBishapur() {
    const p = hall(50, 40, { tone: 0.5, low: 46, stucco: true }); for (const x of [6, 17, 79, 90]) p.paint(curve([[x - 4, 45], [x - 4, 36], [x, 31], [x + 4, 36], [x + 4, 45]]), L, { tone: -0.6 }); p.paint(flat(38, 24, 20, 20), INK.far, { tone: 1.4 }); cypress(p, 44, 45, 20, 0.2); cypress(p, 52, 45, 17, 0.2);
    p.paint(flat(0, 46, SIZE, 50), C, { tone: 0.4, detail: (x, y) => (mod(x, 2.2) < 0.4 || mod(y, 2.2) < 0.4 ? -0.7 : (noise(Math.floor(x / 2.2), Math.floor(y / 2.2), 4) - 0.5) * 1.1) });
    const border = (y, h) => { p.paint(flat(0, y, SIZE, h), R, { tone: 0, detail: (x, v) => (mod(x, 2.2) < 0.4 || mod(v, 2.2) < 0.4 ? -0.7 : 0.2) }); for (let x = 3; x < SIZE; x += 8) p.paint(shape([[x, y + h / 2], [x + 3, y + 0.8], [x + 6, y + h / 2], [x + 3, y + h - 0.8]], { round: 0 }), G, { tone: 1 }); }; border(47, 5); border(90, 6);
    // 하프를 든 여인과 가면을 닮은 얼굴들
    lady(p, 50, 87, 1.35, F, H, { look: -0.6, reach: [-5, -13] }); p.paint(curve([[36, 78], [34, 62], [38, 56], [40, 58], [37, 64], [39, 77]]), G, { tone: 0.8 }).paint(limb(37, 78, 1, 48, 77, 1), G, { tone: 0.9 }); for (let k = 0; k < 5; k += 1) p.line(W, 4, 38 + k * 0.4, 60 + k * 3, 40 + k * 2, 77, 0.4);
    for (const [x, y, c] of [[68, 64, T], [84, 72, INK.pale], [14, 68, T]]) p.paint(ellipse(x, y - 1, 6, 6.4), x > 80 ? INK.ginger : H, { tone: 0.3 }).paint(ellipse(x, y, 4.4, 5), c, { tone: 0.5 }).paint(ellipse(x, y + 2.8, 1.8, 1), B, { tone: 0.2 }); for (const [x, y] of [[68, 64], [84, 72], [14, 68]]) for (const d of [-1.7, 1.7]) spot(p, x + d, y - 0.8, 0.8, B, -1);
    kneeler(p, 22, 93, 1.45, V, { side: 1, hat: C, skin: T }); for (const [x, c] of [[33, R], [36, V], [39, G], [34.5, F]]) pebble(p, x, 91 - (x % 3), 1.5, c, 1); veiled(p, 90, 62, 0.85, W, H, { look: -0.8 }); shah(p, 76, 58, 0.95, { look: -0.8, pose: 'fold', beard: Z, hair: Z });
    kneeler(p, 74, 95, 1.35, Q, { side: -1, hat: L, skin: INK.skin });
    return p;
  },
  // 비단에 싼 상자를 앞에 둔 늙은 왕
  ssHand() {
    const p = hall(44, 46, { tone: -0.2, rug: R, drape: INK.night, night: true }); for (let k = 0; k < 9; k += 1) p.dot(C, 4, 34 + Math.floor(noise(k, 1, 6) * 28), 18 + Math.floor(noise(k, 2, 6) * 26), 1, 1); halo(p, 10, 47, 9); lamp(p, 10, 52);
    seat(p, 34, 86, 1.45); shah(p, 34, 73, 1.85, { sit: true, look: 0.6, beard: Z, hair: Z, pose: 'open' }); tears(p, 34, 73 + 6.4 * 1.85, 1.85);
    table(p, 61, 92, 18, 12); p.paint(curve([[53, 80], [54, 74], [58, 71], [64, 71], [68, 74], [69, 80]]), X, { tone: 0.7, detail: (x, y) => (mod(x + y, 4) < 0.7 ? -0.8 : 0.3) }).paint(limb(61, 71, 1, 58, 67, 1.6), G, { tone: 1 }).paint(limb(61, 71, 1, 64.6, 67, 1.6), G, { tone: 1 });
    iran(p, 82, 90, 1.7, V, { look: -0.8, pose: 'fold', long: 0.6 });
    return p;
  },
  // 꺼지지 않는 불과 붓을 놓는 서기
  ssFire() {
    const p = starry(); p.paint(flat(0, 0, SIZE, 64), D, { tone: -1.1, detail: (x, y) => 1.7 - Math.hypot(x - 50, y - 40) / 26 }); p.paint(curve([[16, 64], [16, 30], [32, 10], [50, 4], [68, 10], [84, 30], [84, 64]]), INK.night, { tone: 0.4 }); for (let k = 0; k < 20; k += 1) p.dot(C, 4, 20 + Math.floor(noise(k, 3, 6) * 60), 12 + Math.floor(noise(k, 4, 6) * 34), 1, 1); ridge(p, INK.night, 64, 12, 6, -0.9);
    for (const x of [12, 88]) p.paint(flat(x - 5, 26, 10, 40), D, { tone: 0, detail: bricks(7, 3.6) }).paint(flat(x - 7, 22, 14, 5), C, { tone: 0.3 }); p.paint(flat(0, 64, SIZE, 32), N, { tone: -0.7, detail: (x, y) => 1.7 - Math.hypot(x - 50, (y - 66) * 1.3) / 28 + (mod(x + (Math.floor(y / 7) % 2) * 8, 16) < 0.6 || mod(y, 7) < 0.6 ? -0.7 : 0) });
    halo(p, 50, 40, 17); altar(p, 50, 82, 1.7, 1.15); magus(p, 76, 90, 1.7, { look: -0.8, left: [-6, -13] }); p.paint(limb(66, 70, 0.7, 60, 56, 0.6), L, { tone: 0.9 });
    scribe(p, 22, 88, 1.75, { sit: true, look: 0.8, left: [-2, -9], right: [4, -9] }); sheet(p, 28, 86, 13, 8); p.paint(limb(33, 86, 0.5, 38, 78, 0.5), INK.bamboo, { tone: 1.2 }); p.paint(ellipse(40, 93, 2.6, 1.8), B, { tone: 0.8 });
    return p;
  },
};
// 관을 받으려고 무릎 꿇은 왕자
function kneelIran(p, x, y, s) {
  kneeler(p, x, y, s, S, { side: -1, hat: H, skin: T });
}
