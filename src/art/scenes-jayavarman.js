import { INK } from './palette.js';
import { ox, standing } from './beasts.js';
import { elephant, fallen, gown, kneeler, person, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { field, palm, sun } from './scenes-hellas.js';
import { dusk, gloom, mud } from './scenes-suleiman.js';
import { cart, dust, goblet, smoke, tears } from './scenes-timur.js';
import { rain } from './scenes-tang.js';

// 자야바르만 7세 편의 배경. 얼굴 탑과 뱀을 당기는 신들의 다리, 솥에 돼지를 넣는 숲속 부엌, 긴 배의 싸움, 병원과 ‘불이 있는 집’은
// 앙코르에 남은 건물과 돋을새김, 비문의 말에서 가져왔다. 사람의 얼굴과 자리는 게임용 각색이다. 여자는 모두 어깨까지 천을 두르게 그렸다.

const T = INK.tan, U = INK.umber, M = INK.mahogany, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, H = INK.hair, Y = INK.yellow, F = INK.leaf, N = INK.stone, K = INK.khmer, A = INK.cham, V = INK.water, Z = INK.iron, O = INK.bamboo, D = INK.dawn;
const mod = (n, by) => ((n % by) + by) % by;
const span = (from, to, by) => { const out = []; for (let x = from; x <= to; x += by) out.push(x); return out; };
const blocks = (w = 9, h = 5) => (x, y) => (mod(y, h) < 0.6 || mod(x + (mod(Math.floor(y / h), 2) ? w / 2 : 0), w) < 0.6 ? -1.2 : (cloud(x, y, 4, 7) - 0.5) * 0.9);
const boards = (x) => (mod(x, 6) < 0.7 ? -1.2 : 0.1);
const thatch = (x, y) => (mod(x + Math.sin(y * 0.5) * 1.2, 2.4) < 0.7 ? -1 : 0.3);
const petals = (x, y) => (mod(x + y, 3) < 0.8 ? -1.2 : 0.4);

const daylight = () => sky(V, (y) => 2.7 + y / 34);

// ---- 사람

// 윗몸을 드러내고 허리 천을 두른 사람. cap: crop 짧은 머리, knot 상투, crown 금관, bloom 참파의 투구, wrap 두건, bald 맨머리, straw 삿갓
export function man(p, x, y, s, cloth = K, { cap = 'crop', band = null, hair = H, skin = T, gold = 0, drape = null, coat = null, ropes = false, cord = false, beard = null, metal = G, ...more } = {}) {
  const a = (dx, dy) => [x + dx * s, y + (dy + (more.sit ? 6.4 : 0)) * s];
  person(p, x, y, s, coat ?? skin, {
    hat: cap === 'bald' ? skin : hair, skin, robe: false, legs: skin, boots: skin, ...more, wear: () => {
      const low = more.sit ? -7.2 : -4.4;
      p.paint(curve([a(-3.7, -11.6), a(3.7, -11.6), a(4.9, low), a(0, low + 0.8), a(-4.9, low)]), cloth, { tone: 0.4, detail: (u) => (mod((u - x) / s, 1.4) < 0.4 ? -0.9 : 0.2) });
      if (!more.sit) p.paint(shape([a(-1, -11), a(1, -11), a(1.3, -2.4), a(-1.1, -2.6)], { round: 0.3 }), cloth, { tone: 0.9 });
      if (drape) p.paint(curve([a(1.6, -17), a(4.4, -16.4), a(3.8, -11), a(-3.8, -10.4), a(-4, -12.6)]), drape, { tone: 0.5, detail: (u, v) => (mod((v + u * 0.6) / s, 1.6) < 0.5 ? -0.9 : 0.2) });
      if (ropes) for (const d of [-1, 1]) p.paint(limb(...a(-3.6 * d, -16), 0.5 * s, ...a(3.4 * d, -11.8), 0.5 * s), INK.sand, { tone: 0.9 });
      if (cord) p.paint(limb(...a(-2.8, -16.6), 0.25 * s, ...a(3.2, -11.6), 0.25 * s), W, { tone: 1.6 });
      p.paint(limb(...a(-3.7, -11.4), 0.6 * s, ...a(3.7, -11.4), 0.6 * s), gold ? G : L, { tone: 0.9 });
      for (let g = 0; g < gold; g += 1) p.paint(curve([a(-2.8 - g * 0.6, -17), a(0, -14.6 + g * 1.3), a(2.8 + g * 0.6, -17), a(3.1 + g * 0.6, -16), a(0, -13.6 + g * 1.3), a(-3.1 - g * 0.6, -16)]), G, { tone: 1.1 });
      more.wear?.(p);
    },
  });
  if (beard) p.paint(curve([a(-2.4, -17.6), a(0, -17.2), a(2.4, -17.6), a(1.6, -14.8), a(0, -13), a(-1.6, -14.8)]), beard, { tone: 0.6 });
  if (cap === 'knot' || cap === 'crown') p.paint(ellipse(...a(0, -26.4), 1.6 * s, 1.7 * s), hair, { tone: 0.8 });
  if (cap === 'crown') { p.paint(curve([a(-3.9, -21.6), a(-3.8, -24), a(-2, -23.4), a(0, -26), a(2, -23.4), a(3.8, -24), a(3.9, -21.6), a(0, -22.6)]), G, { tone: 1, detail: petals }).paint(shape([a(-1.8, -25), a(0, -30), a(1.8, -25)], { round: 0.3 }), G, { tone: 1.2 }); }
  if (cap === 'bloom') { for (const [dx, dy, t] of [[-3.4, -24.4, -40], [-1.8, -26, -18], [1.8, -26, 18], [3.4, -24.4, 40], [0, -26.6, 0]]) p.paint(ellipse(...a(dx, dy), 1.2 * s, 2.3 * s, t), metal, { tone: 0.8 }); p.paint(curve([a(-3.8, -21.2), a(-3.6, -24.4), a(0, -25.4), a(3.6, -24.4), a(3.8, -21.2), a(0, -22.4)]), metal, { tone: 0.5 }).paint(limb(...a(-3.7, -21.8), 0.5 * s, ...a(3.7, -21.8), 0.5 * s), W, { tone: 0.8 }); }
  if (cap === 'wrap') p.paint(curve([a(-3.9, -21), a(-4, -24.6), a(0, -27), a(4, -24.6), a(3.9, -21), a(0, -22.4)]), band ?? A, { tone: 0.6, detail: (u, v) => (mod((v + u * 0.4) / s, 1.5) < 0.5 ? -1 : 0.2) });
  else if (cap === 'straw') p.paint(shape([a(-7, -21), a(0, -28), a(7, -21), a(0, -22)], { round: 0.3 }), O, { tone: 0.8, detail: thatch });
  else if (band) p.paint(limb(...a(-3.5, -22.2), 0.6 * s, ...a(3.5, -22.2), 0.6 * s), band, { tone: 0.9 });
}
// 어깨까지 천을 두른 여자
export function lady(p, x, y, s, cloth = W, { crown = false, trim = G, bloom = D, skin = T, hair = H, shawl = null, ...more } = {}) {
  gown(p, x, y, s, cloth, hair, { skin, ...more });
  const a = (dx, dy) => [x + dx * s, y + dy * s];
  p.paint(limb(...a(-3.2, -16.4), 0.9 * s, ...a(2.8, -11.8), 0.9 * s), shawl ?? trim, { tone: 0.8 });
  p.paint(ellipse(...a(0.4, -26.6), 2 * s, 1.9 * s), hair, { tone: 0.8 }).paint(ellipse(...a(2.2, -25), 0.9 * s, 0.9 * s), bloom, { tone: 1.2 });
  if (crown) p.paint(curve([a(-3.6, -22), a(-3.2, -24.4), a(-1.6, -23.6), a(0, -26), a(1.6, -23.6), a(3.2, -24.4), a(3.6, -22), a(0, -23)]), G, { tone: 1.1 });
}
const king = (p, x, y, s, more = {}) => man(p, x, y, s, K, { cap: 'knot', gold: 3, look: 0, ...more });
export const monk = (p, x, y, s, more = {}) => man(p, x, y, s, D, { cap: 'bald', drape: D, look: 0, ...more });
const cham = (p, x, y, s, more = {}) => man(p, x, y, s, C, { cap: 'bloom', coat: A, metal: A, ...more });
const trooper = (p, x, y, s, more = {}) => man(p, x, y, s, K, { ropes: true, band: K, spear: true, ...more });
export const parasol = (p, x, y, h, s, ink = W) => { p.paint(limb(x, y, 0.5 * s, x, y - h, 0.4 * s), O, { tone: 0.7 }); for (const [dy, w] of [[7, 7], [3, 5.4], [0, 3.6]]) p.paint(curve([[x - w * s, y - h + dy * s], [x - w * 0.6 * s, y - h + (dy - 2.4) * s], [x, y - h + (dy - 3.4) * s], [x + w * 0.6 * s, y - h + (dy - 2.4) * s], [x + w * s, y - h + dy * s], [x, y - h + (dy - 0.6) * s]]), ink, { tone: 0.6, detail: petals }).paint(limb(x - w * s, y - h + dy * s, 0.4 * s, x + w * s, y - h + dy * s, 0.4 * s), G, { tone: 1 }); };
export const riding = (p, x, y, s, cloth, draw, more = {}) => { elephant(p, x, y, s, { cloth, ...more }); draw(x + 3 * s, y - 22 * s); p.paint(curve([[x - 6 * s, y - 27 * s], [x - 3 * s, y - 23.6 * s], [x + 8 * s, y - 23.6 * s], [x + 11 * s, y - 27 * s], [x + 9 * s, y - 21 * s], [x - 4 * s, y - 21 * s]]), L, { tone: 0.8 }); };
export const pike = (p, x, y, h, lean = 0) => p.paint(limb(x, y, 0.6, x + lean, y - h, 0.5), L, { tone: 0.6 }).paint(shape([[x + lean, y - h - 5], [x + lean + 1.6, y - h - 1], [x + lean, y - h + 1.6], [x + lean - 1.6, y - h - 1]], { round: 0.4 }), INK.steel, { tone: 0.8 });

// ---- 돌과 나무, 집

// 웃는 돌 얼굴
function visage(p, x, y, s, tone = 0.4, ink = N) {
  p.paint(curve([[x - 9 * s, y - 6 * s], [x - 9.4 * s, y + 3 * s], [x - 6 * s, y + 10 * s], [x, y + 12.4 * s], [x + 6 * s, y + 10 * s], [x + 9.4 * s, y + 3 * s], [x + 9 * s, y - 6 * s], [x, y - 9 * s]]), ink, { tone: tone + 0.4, detail: (u, v) => (cloud(u, v, 3, 5) - 0.5) * 0.9 });
  for (const d of [-1, 1]) {
    p.paint(limb(x + d * 9.6 * s, y - 4 * s, 1.2 * s, x + d * 9.8 * s, y + 7 * s, 1.6 * s), ink, { tone });
    p.paint(curve([[x + d * 1.6 * s, y - 1.6 * s], [x + d * 4.4 * s, y - 3 * s], [x + d * 7.4 * s, y - 1.8 * s], [x + d * 4.6 * s, y - 0.4 * s]]), ink, { tone: tone + 1 }).paint(limb(x + d * 1.8 * s, y - 1 * s, 0.32 * s, x + d * 7.2 * s, y - 1.2 * s, 0.32 * s), ink, { tone: -2, edge: false });
    p.paint(limb(x + d * 1.4 * s, y - 4 * s, 0.35 * s, x + d * 7.6 * s, y - 4.6 * s, 0.3 * s), ink, { tone: -1.2, edge: false });
  }
  p.paint(curve([[x - 1 * s, y - 3 * s], [x + 1 * s, y - 3 * s], [x + 2.6 * s, y + 3 * s], [x, y + 4 * s], [x - 2.6 * s, y + 3 * s]]), ink, { tone: tone + 0.9 });
  p.paint(curve([[x - 5.4 * s, y + 5.4 * s], [x - 2 * s, y + 5.6 * s], [x, y + 6.2 * s], [x + 2 * s, y + 5.6 * s], [x + 5.4 * s, y + 5.4 * s], [x + 2.6 * s, y + 8.6 * s], [x - 2.6 * s, y + 8.6 * s]]), ink, { tone: tone + 0.7 }).paint(limb(x - 5 * s, y + 5.8 * s, 0.32 * s, x, y + 7 * s, 0.32 * s), ink, { tone: -2, edge: false }).paint(limb(x, y + 7 * s, 0.32 * s, x + 5 * s, y + 5.8 * s, 0.32 * s), ink, { tone: -2, edge: false });
  p.paint(curve([[x - 9.6 * s, y - 5 * s], [x - 8 * s, y - 11 * s], [x, y - 13.6 * s], [x + 8 * s, y - 11 * s], [x + 9.6 * s, y - 5 * s], [x, y - 7.6 * s]]), ink, { tone: tone + 0.1, detail: (u) => (mod((u - x) / s, 1.6) < 0.5 ? -1.2 : 0.3) });
}
// 연꽃 봉오리 꼴의 탑. face를 주면 얼굴을 새긴다
function spire(p, x, y, w, h, { tone = 0, face = false, ink = N } = {}) {
  p.paint(flat(x - w / 2, y - h * 0.3, w, h * 0.3), ink, { tone: tone - 0.2, detail: blocks(5, 3) });
  p.paint(curve([[x - w * 0.5, y - h * 0.28], [x - w * 0.54, y - h * 0.52], [x - w * 0.34, y - h * 0.82], [x, y - h], [x + w * 0.34, y - h * 0.82], [x + w * 0.54, y - h * 0.52], [x + w * 0.5, y - h * 0.28]]), ink, { tone, detail: (u, v) => (mod(v - y, h * 0.09) < h * 0.022 ? -1.3 : mod(u - x, w * 0.13) < w * 0.03 ? -0.6 : 0.2) });
  p.paint(shape([[x - w * 0.07, y - h * 0.97], [x, y - h * 1.12], [x + w * 0.07, y - h * 0.97]], { round: 0.5 }), G, { tone: tone + 1 });
  if (face) visage(p, x, y - h * 0.52, w * 0.036, tone + 0.2, ink);
  p.paint(shape([[x - w * 0.12, y], [x - w * 0.12, y - h * 0.16], [x, y - h * 0.24], [x + w * 0.12, y - h * 0.16], [x + w * 0.12, y]], { round: 0 }), B, { tone: 0.6 });
}
// 큰 나무. 널처럼 벌어진 뿌리와 늘어진 덩굴
export function giant(p, x, y, h, { tone = 0, w = 5, crown = true, seed = 1 } = {}) {
  p.paint(curve([[x - w * 2, y + 1], [x - w * 0.8, y - h * 0.16], [x - w * 0.6, y - h * 0.8], [x + w * 0.6, y - h * 0.8], [x + w * 0.8, y - h * 0.16], [x + w * 2, y + 1], [x + w * 0.5, y - h * 0.05], [x - w * 0.4, y - h * 0.04]]), INK.horse, { tone: tone - 0.2, detail: (u, v) => (mod(u + Math.sin(v * 0.2) * 1.6, 3) < 0.7 ? -0.9 : 0.2) });
  if (crown) for (let k = 0; k < 11; k += 1) { const [dx, dy, r] = [(noise(k, 1, seed) - 0.5) * h * 0.8, -h * 0.72 - noise(k, 2, seed) * h * 0.34, h * (0.13 + noise(k, 3, seed) * 0.08)]; p.paint(ellipse(x + dx, y + dy, r * 1.4, r), F, { tone: tone + noise(k, 4, seed) - 0.3, detail: (u, v) => (cloud(u, v, 2.4, seed) - 0.5) * 2.6 }); }
}
const fern = (p, x, y, s, tone = 0) => { for (const [dx, dy, t] of [[-7, -5, -62], [7, -5, 62], [-5, -9, -34], [5, -9, 34], [0, -11, 0]]) p.paint(ellipse(x + dx * s * 0.6, y + dy * s * 0.6, 1.5 * s, 6 * s, t), F, { tone: tone + 0.4, detail: (u, v) => (mod((u + v) / s, 1.6) < 0.5 ? -0.8 : 0.2) }); };
export function jungle({ night = false, ground = 66, seed = 3 } = {}) {
  const p = night ? starry() : sky(F, (y) => 2.4 - y / 60);
  for (const [i, x] of span(-2, 100, 12).entries()) giant(p, x, ground - 2, 74, { tone: (night ? -1.4 : -0.6) - (i % 2) * 0.2, w: 2.6, seed: seed + i });
  field(p, ground - 4, F, night ? -1.2 : -0.6);
  return p;
}
// 기둥 위에 올린 초가집
export function stilt(p, x, y, s, tone = 0) {
  for (const d of [-9, -3, 3, 9]) p.paint(limb(x + d * s, y - 7 * s, 0.8 * s, x + d * s, y, 0.8 * s), L, { tone: tone + 0.2 });
  p.paint(flat(x - 11 * s, y - 16 * s, 22 * s, 9 * s), L, { tone, detail: (u) => (mod((u - x) / s, 2) < 0.5 ? -1 : 0.2) }).paint(flat(x - 12 * s, y - 8 * s, 24 * s, 1.8 * s), L, { tone: tone + 0.8 }).paint(flat(x - 2 * s, y - 14.6 * s, 4.4 * s, 7 * s), B, { tone: tone + 0.4 });
  p.paint(shape([[x - 14 * s, y - 15 * s], [x - 7 * s, y - 27 * s], [x + 7 * s, y - 27 * s], [x + 14 * s, y - 15 * s]], { round: 0 }), O, { tone: tone - 0.2, detail: thatch }).paint(limb(x - 8 * s, y - 27 * s, 0.9 * s, x + 8 * s, y - 27 * s, 0.9 * s), O, { tone: tone + 0.7 });
}
// 금빛 기둥과 겹지붕의 나무 궁전 안
export function palace(gx, gy, { night = false, rug = K, frieze = K, open = true, tone = 0 } = {}) {
  const p = new Pixels(); const near = (x, y) => 1.2 - Math.hypot(x - gx, y - gy) / 42 + tone;
  p.paint(flat(0, 0, SIZE, 66), L, { tone: -0.2, detail: (x, y) => near(x, y) + boards(x) * 0.7 });
  if (open) for (const x of [4, 37, 70]) { p.paint(flat(x, 20, 22, 38), night ? INK.night : V, { tone: night ? 0.4 : 2.6 }); p.paint(ellipse(x + 6, 58, 9, 8), F, { tone: night ? -1.4 : 0 }).paint(ellipse(x + 17, 60, 8, 11), F, { tone: night ? -1.6 : -0.4 }).paint(flat(x, 54, 22, 4), F, { tone: night ? -1.5 : -0.3 }); }
  p.paint(flat(0, 8, SIZE, 8), frieze, { tone: 0.2, detail: (x, y) => near(x, y) * 0.7 + (Math.hypot(mod(x, 8) - 4, y - 12) < 2.4 ? 1.8 : 0) }).paint(flat(0, 15.4, SIZE, 2.4), G, { tone: 0.8 });
  for (const x of [0, 31, 64, 95]) { p.paint(flat(x - 2.6, 6, 5.2, 62), R, { tone: near(x, 40) * 0.5 - 0.2, detail: (u, v) => (mod(v, 12) < 1.6 ? 1.6 : 0) }).paint(ellipse(x, 17, 4.6, 2.6), G, { tone: 1 }).paint(flat(x - 4, 63, 8, 4), G, { tone: 0.7 }); }
  p.paint(flat(0, 66, SIZE, 30), L, { tone: 0, detail: (x, y) => near(x, y) + (mod(y, 6) < 0.7 ? -1 : 0) });
  if (rug) p.paint(shape([[gx - 24, 72], [gx + 24, 72], [gx + 34, 97], [gx - 34, 97]], { round: 0 }), rug, { tone: 0.3, detail: (x, y) => (Math.abs(mod(x, 9) - 4.5) + Math.abs(mod(y, 7) - 3.5) < 2 ? 1.8 : mod(y, 7) < 0.7 ? -0.9 : 0) });
  return p;
}
// 돌 회랑. 벽에 돋을새김을 새긴다
function gallery(gx, gy, { glow = 40, relief = true, tone = 0 } = {}) {
  const p = new Pixels(); const near = (x, y) => 1.4 - Math.hypot(x - gx, y - gy) / glow * 1.4 + tone;
  p.paint(FULL, N, { tone: -0.6, detail: (x, y) => near(x, y) + blocks(16, 9)(x, y) * 0.5 });
  if (relief) for (const [row, y] of [18, 36, 54].entries()) {
    p.paint(flat(0, y + 3, SIZE, 1.4), N, { tone: near(48, y) - 0.6 });
    if (row === 1) for (const x of [16, 62]) { const t = near(x, y); p.paint(curve([[x - 16, y - 5], [x - 11, y], [x + 12, y], [x + 18, y - 7], [x + 14, y + 3], [x - 12, y + 3]]), N, { tone: t + 0.6 }); for (let k = -10; k <= 11; k += 3.6) p.paint(ellipse(x + k, y - 4, 1.3, 1.5), N, { tone: t + 1 }).paint(limb(x + k, y - 1.6, 0.8, x + k - 2.4, y + 3.6, 0.4), N, { tone: t + 0.9 }); }
    else for (const [i, x] of span(4, 94, 7.6).entries()) { const t = near(x, y); if (row === 2 && i % 5 === 2) { p.paint(ellipse(x + 1, y - 4, 6, 4), N, { tone: t + 0.6 }).paint(limb(x + 6, y - 5, 1.6, x + 8, y + 2, 0.8), N, { tone: t + 0.8 }).paint(limb(x - 3, y - 1, 1.4, x - 3, y + 3, 1.2), N, { tone: t + 0.3 }).paint(limb(x + 4, y - 1, 1.4, x + 4, y + 3, 1.2), N, { tone: t + 0.4 }).paint(ellipse(x, y - 9.4, 1.4, 1.6), N, { tone: t + 1 }); continue; } p.paint(limb(x, y - 6, 1.6, x + 1, y + 2, 1.2), N, { tone: t + 0.5 }).paint(ellipse(x + 0.4, y - 9, 1.6, 1.8), N, { tone: t + 1 }).paint(limb(x - 2, y - 2, 0.6, x + 4, y - 12, 0.4), N, { tone: t + 0.9 }); }
  }
  p.paint(flat(0, 70, SIZE, 26), N, { tone: -0.8, detail: (x, y) => near(x, y) + (mod(x + (Math.floor((y - 70) / 8) % 2) * 11, 22) < 0.7 || mod(y - 70, 8) < 0.7 ? -1 : 0) });
  return p;
}
export const glow = (p, x, y, r) => p.paint(ellipse(x, y, r, r), Y, { tone: 1.4, edge: false, clip: (u, v) => noise(Math.floor(u * 2), Math.floor(v * 2), 7) > 0.35 + Math.hypot(u - x, v - y) / r * 0.65 });
const oil = (p, x, y, s = 1) => { p.paint(curve([[x - 4 * s, y - 2 * s], [x + 4 * s, y - 2 * s], [x + 2.4 * s, y], [x - 2.4 * s, y]]), INK.terracotta, { tone: 0.6 }); flame(p, x, y - 2 * s, 0.55 * s); };
export const candle = (p, x, y, h = 7) => { p.paint(limb(x, y, 1, x, y - h, 1), C, { tone: 0.9 }).paint(ellipse(x, y - h - 2.6, 1, 2.2), Y, { tone: 1.8 }); };
export const pot = (p, x, y, s, ink = INK.terracotta) => p.paint(ellipse(x, y - 4 * s, 4.4 * s, 4.2 * s), ink, { tone: 0.4 }).paint(flat(x - 2.4 * s, y - 9.4 * s, 4.8 * s, 2 * s), ink, { tone: 0.9 });
export const dais = (p, x, y, w) => { p.paint(flat(x - w / 2, y - 7, w, 7), G, { tone: 0.3, detail: (u) => (mod(u, 4) < 0.8 ? -1.2 : 0.4) }).paint(flat(x - w / 2 - 2, y - 9, w + 4, 2.6), G, { tone: 1 }).paint(flat(x - w / 2 - 2, y - 1, w + 4, 2.6), G, { tone: 0.6 }); };
export const lilies = (p, list) => { for (const [x, y, s] of list) p.paint(ellipse(x, y, 4 * s, 1.5 * s), F, { tone: 0.5 }).paint(ellipse(x + 2 * s, y - 1.4 * s, 1.2 * s, 1.5 * s), D, { tone: 1.3 }); };
// 뱀을 당기는 돌 신들이 늘어선 다리 난간
function pullers(p, side) {
  const at = (t) => [48 + side * (12 + t * 33), 50 + t * 38, 0.5 + t * 1.15];
  p.paint(shape([[48 + side * 11, 52], [48 + side * 14, 52], [48 + side * 54, 97], [48 + side * 42, 97]], { round: 0 }), N, { tone: -0.3, detail: blocks(6, 4) });
  let last = null;
  for (let t = 0; t <= 1; t += 0.05) { const [x, y, s] = at(t); if (last) p.paint(limb(...last, 1.5 * s, x, y - 9 * s, 1.6 * s), N, { tone: 0.5 }); last = [x, y - 9 * s]; }
  for (const t of [0, 0.13, 0.28, 0.46, 0.68, 0.94]) { const [x, y, s] = at(t); p.paint(limb(x, y - 12.6 * s, 3.2 * s, x, y - 8 * s, 2.6 * s), N, { tone: 0.3 }).paint(shape([[x - 2.8 * s, y - 8 * s], [x + 2.8 * s, y - 8 * s], [x + 4 * s, y + 1 * s], [x - 4 * s, y + 1 * s]], { round: 0.2 }), N, { tone: 0.1, detail: (u) => (mod((u - x) / s, 1.6) < 0.5 ? -1.1 : 0.2) }); for (const d of [-1, 1]) p.paint(limb(x + d * 3 * s, y - 13 * s, 1.1 * s, x + (d * 1.4 - side * 2.6) * s, y - 9.4 * s, 1 * s), N, { tone: 0.8 }); p.paint(ellipse(x, y - 18 * s, 3 * s, 3.4 * s), N, { tone: 0.7 }).paint(shape([[x - 2.8 * s, y - 20 * s], [x, y - 26 * s], [x + 2.8 * s, y - 20 * s]], { round: 0.4 }), N, { tone: 0.3 }); for (const d of [-1, 1]) p.paint(limb(x + d * 0.6 * s, y - 18.4 * s, 0.3 * s, x + d * 2 * s, y - 18.4 * s, 0.3 * s), N, { tone: -2, edge: false }); }
}
const naga = (p, x, y, s, tone = 0.2, ink = N) => { p.paint(limb(x, y, 2.6 * s, x, y - 12 * s, 3 * s), ink, { tone }); p.paint(curve([[x - 4 * s, y - 8 * s], [x - 11 * s, y - 16 * s], [x - 8 * s, y - 24 * s], [x, y - 28 * s], [x + 8 * s, y - 24 * s], [x + 11 * s, y - 16 * s], [x + 4 * s, y - 8 * s]]), ink, { tone: tone - 0.2, detail: petals }); for (const t of [-64, 64, -42, 42, -21, 21, 0]) { const a = (t * Math.PI) / 180; const [hx, hy] = [x + Math.sin(a) * 11 * s, y - 14 * s - Math.cos(a) * 13 * s]; p.paint(ellipse(hx, hy, 2.2 * s, 3.2 * s, t), ink, { tone: tone + 0.6 }).dot(B, 1, hx - 1 * s, hy - 1 * s, 0.7, 0.7).dot(B, 1, hx + 0.6 * s, hy - 1 * s, 0.7, 0.7); } };
const scaffold = (p, x0, x1, y0, y1) => { for (let x = x0; x <= x1; x += (x1 - x0) / 3) p.paint(limb(x, y1, 0.7, x, y0, 0.6), O, { tone: 0.6 }); for (let y = y1 - 6; y > y0; y -= 13) p.paint(limb(x0 - 2, y, 0.7, x1 + 2, y, 0.7), O, { tone: 0.9 }); };
const skyline = (p, y, tone = -0.6) => { for (const [x, w, h] of [[24, 11, 20], [38, 13, 27], [50, 16, 34], [62, 13, 27], [76, 11, 20]]) spire(p, x, y, w, h, { tone }); p.paint(flat(12, y - 6, 76, 7), N, { tone: tone - 0.2, detail: blocks(5, 3) }); };

export const JAYAVARMAN = {
  // 얼굴 탑이 선 성문과 뱀을 당기는 신들의 다리
  khGate() {
    const p = daylight(); for (const [i, x] of span(0, 100, 11).entries()) giant(p, x, 54, 42, { tone: -0.6, w: 2, seed: i + 4 });
    waves(p, V, 54, 0.1); p.paint(flat(0, 38, SIZE, 16), INK.adobe, { tone: -0.5, detail: blocks(7, 4) }); p.paint(shape([[37, 52], [59, 52], [90, 97], [6, 97]], { round: 0 }), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 1.6 });
    spire(p, 32, 52, 16, 34, { tone: 0, face: true }); spire(p, 64, 52, 16, 34, { tone: -0.1, face: true }); p.paint(flat(35, 24, 26, 30), N, { tone: 0.1, detail: blocks(7, 4) }); p.paint(curve([[34, 28], [33, 16], [40, 5], [48, 1], [56, 5], [63, 16], [62, 28]]), N, { tone: 0.2, detail: blocks(6, 4) }); visage(p, 48, 18, 1.02, 0.4);
    p.paint(shape([[41, 54], [41, 38], [48, 31], [55, 38], [55, 54]], { round: 0 }), B, { tone: 0.6 }).paint(shape([[43.6, 54], [43.6, 42], [48, 37], [52.4, 42], [52.4, 54]], { round: 0 }), INK.far, { tone: 1.4 });
    person(p, 51, 62, 0.4, INK.yuan, { back: true }); person(p, 46, 60, 0.36, C, { back: true }); pullers(p, -1); pullers(p, 1); lilies(p, [[4, 66, 0.8], [92, 64, 0.8], [3, 78, 1]]);
    person(p, 42, 88, 1.35, INK.night, { hat: INK.night, skin: INK.pale, look: 0.6, back: true }); p.paint(ellipse(42, 56.4, 7.4, 1.9), INK.night, { tone: 0.8 }); man(p, 57, 88, 1.3, C, { skin: U, hair: INK.silver, drape: C, left: [-4, -22], look: -0.6 });
    return p;
  },
  // 등불로 비춘 회랑의 돋을새김
  khReliefs() {
    const p = gallery(40, 40, { glow: 44 }); glow(p, 38, 50, 22);
    man(p, 32, 92, 1.8, C, { skin: U, hair: INK.silver, drape: C, beard: W, right: [3.4, -21], look: 0.8 }); oil(p, 39, 55, 1.2); person(p, 66, 93, 1.85, INK.night, { hat: INK.night, skin: INK.pale, look: -0.8, left: [-8.6, -19], right: [2.4, -11] }); p.paint(ellipse(66, 50, 10, 2.4), INK.night, { tone: 0.8 }); p.paint(curve([[63.4, 61], [66, 61.8], [68.4, 61], [66, 67]]), H, { tone: 0.6 });
    p.paint(shape([[67, 68], [75, 66], [76, 74], [68, 76]], { round: 0.2 }), C, { tone: 0.9 });
    return p;
  },
  // 언니에게 글을 배우는 왕비와 떠나는 왕자
  khLesson() {
    const p = palace(44, 52, { tone: 0.3 }); parasol(p, 82, 78, 46, 1.1);
    lady(p, 26, 82, 1.7, K, { look: 0.8, reach: [7, -13] }); lady(p, 47, 86, 1.6, W, { look: -0.8, bloom: W, trim: V, reach: [-5, -11] });
    for (let k = 0; k < 4; k += 1) p.paint(limb(33, 77 + k * 1.8, 0.8, 44, 76 + k * 1.8, 0.8), O, { tone: 1 - k * 0.2 }); man(p, 67, 84, 1.7, V, { cap: 'crown', hair: INK.silver, beard: W, gold: 2, look: 0.8, right: [6, -15] }); king(p, 86, 88, 1.75, { look: -0.8, left: [-6, -13], gold: 2 });
    candle(p, 12, 92); candle(p, 17, 94, 5);
    return p;
  },
  // 진흙 길에 빠진 소달구지를 미는 군사들
  khMarch() {
    const p = daylight(); ridge(p, INK.far, 40, 18, 5, 0); p.paint(curve([[22, 50], [36, 34], [44, 22], [56, 22], [64, 34], [80, 50]]), F, { tone: -0.9, detail: (x, y) => (cloud(x, y, 3, 4) - 0.5) * 2 }).paint(flat(42, 15, 16, 9), INK.terracotta, { tone: 0.4, detail: blocks(4, 2) }).paint(flat(46, 8, 8, 8), INK.terracotta, { tone: 0.6, detail: blocks(4, 2) }).paint(flat(48.6, 18, 3, 6), B, { tone: 0.4 });
    for (const [x, h, seed] of [[3, 50, 2], [95, 52, 7]]) giant(p, x, 62, h, { w: 3, seed, tone: -0.2 }); field(p, 48, F, -0.3); p.paint(curve([[50, 48], [58, 48], [80, 70], [96, 97], [0, 97], [22, 74]]), L, { tone: 0.2, detail: (x, y) => (cloud(x * 0.6, y * 2, 8, 5) - 0.5) * 2.6 });
    for (const [x, y, s] of [[52, 55, 0.4], [57, 57, 0.45], [49, 60, 0.5], [63, 62, 0.55]]) trooper(p, x, y, s); ox(p, 74, 84, 1.05, C); cart(p, 44, 86, 1.05); p.paint(curve([[31, 77], [33, 66], [52, 64], [57, 77]]), O, { tone: 0.5, detail: thatch });
    king(p, 18, 91, 1.7, { look: 0.8, left: [5, -14], right: [8, -13], gold: 1 }); man(p, 30, 95, 1.35, K, { band: K, back: true, right: [4, -16] }); man(p, 90, 94, 1.5, V, { cap: 'crown', gold: 1, look: -0.8, left: [-6, -15] }); p.paint(ellipse(36, 87, 8, 2), L, { tone: -0.6 });
    return p;
  },
  // 두 산작의 장례
  khPyre() {
    const p = dusk(); ridge(p, INK.night, 48, 14, 8, 0.2); field(p, 52, F, -1);
    p.paint(flat(26, 60, 44, 12), L, { tone: 0.2, detail: (x, y) => (mod(y, 4) < 0.8 ? -1.3 : 0.2) }); for (const y of [62, 66, 70]) for (const x of [26, 70]) p.paint(ellipse(x, y, 1.8, 1.8), L, { tone: 0.8 }); for (const [x, y] of [[36, 59], [60, 59]]) p.paint(limb(x - 9, y, 2.6, x + 6, y, 3), W, { tone: 0.6 }).paint(ellipse(x + 9.6, y - 0.6, 2.4, 2.4), T, { tone: 0.3 }).paint(limb(x - 5, y - 2.4, 1, x + 3, y - 2.4, 1), K, { tone: 0.9 });
    for (const [x, s] of [[31, 1.3], [44, 1.7], [56, 1.6], [67, 1.2]]) flame(p, x, 62, s); smoke(p, 47, 36, 1.1, -0.4); parasol(p, 14, 74, 48, 1.1); parasol(p, 83, 74, 48, 1.1);
    man(p, 30, 94, 1.75, K, { cap: 'crown', gold: 2, look: 0.6, pose: 'fold' }); king(p, 50, 95, 1.75, { back: true, left: [-8, -15], gold: 1 }); for (const [x, y] of [[70, 92], [82, 95], [11, 93]]) kneeler(p, x, y, 1.35, W, { side: x < 40 ? 1 : -1, skin: T }); for (const x of [16, 78]) pike(p, x, 88, 26, x < 40 ? 3 : -3);
    return p;
  },
  // 반란이 일어난 밤의 왕궁
  khPalaceNight() {
    const p = palace(56, 50, { night: true, rug: null }); for (const [x, y, s] of [[10, 58, 1.3], [22, 58, 0.8], [86, 60, 1.5], [50, 58, 0.8]]) flame(p, x, y, s); smoke(p, 86, 30, 0.7);
    fallen(p, 20, 90, 1.2, K, { skin: T }); fallen(p, 74, 94, 1.2, K, { side: -1, skin: T }); man(p, 32, 84, 1.7, K, { cap: 'crown', gold: 2, look: 0.8, right: [7, -14], stride: 1.5 }); p.paint(limb(43, 60, 0.9, 55, 48, 0.6), INK.steel, { tone: 1 });
    man(p, 50, 91, 1.5, K, { band: Y, ropes: true, look: 0.8, right: [6, -20], stride: 1.5 }); p.paint(limb(57, 58, 0.8, 62, 40, 0.6), INK.steel, { tone: 1 }); man(p, 74, 82, 1.95, INK.night, { cap: 'crown', gold: 1, skin: M, look: -0.8, left: [-6.6, -20], stride: 1.5, drape: INK.night }); p.paint(curve([[60, 44], [53, 28], [57, 18], [61, 28], [64, 42]]), INK.steel, { tone: 0.9 });
    p.paint(limb(50, 95, 0.8, 62, 91, 0.8), L, { tone: 0.8 }); p.paint(limb(65, 93, 0.8, 71, 88, 0.8), L, { tone: 0.8 });
    return p;
  },
  // 메콩강의 나루
  khFerry() {
    const p = dusk(); ridge(p, INK.far, 44, 8, 6, -0.4); smoke(p, 70, 42, 0.9, -0.2); smoke(p, 78, 44, 0.7, -0.2); for (const [i, x] of span(56, 100, 8).entries()) giant(p, x, 47, 20, { tone: -1, w: 1.4, seed: i }); waves(p, V, 46, 0);
    p.paint(curve([[0, 74], [26, 76], [44, 84], [54, 97], [0, 97]]), L, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 2 }); palm(p, 9, 78, 1.1);
    p.paint(curve([[38, 74], [44, 80], [82, 80], [94, 70], [88, 86], [46, 87]]), L, { tone: 0.4, detail: (x, y) => (mod(y, 3) < 0.7 ? -1 : 0.1) }); lady(p, 80, 80, 1.45, F, { skin: U, look: -0.8, reach: [-7, -16] }); p.paint(shape([[73, 46], [80, 38], [87, 46], [80, 45]], { round: 0.3 }), O, { tone: 0.8, detail: thatch }); p.paint(limb(68, 42, 0.8, 72, 92, 0.8), O, { tone: 0.9 });
    for (const x of [53, 62]) trooper(p, x, 80, 1, { look: -0.5 }); king(p, 26, 92, 1.85, { look: 0.8, right: [5, -11], gold: 2 }); man(p, 41, 94, 1.55, K, { cap: 'crown', gold: 1, look: 0.8, right: [6.4, -21] }); lilies(p, [[88, 92, 1], [66, 94, 1.1]]);
    return p;
  },
  // 촛불 앞에서 비는 왕비
  khVigil() {
    const p = gallery(52, 58, { relief: false, glow: 36 }); glow(p, 56, 56, 28);
    p.paint(curve([[32, 58], [33, 18], [48, 6], [63, 18], [64, 58]]), N, { tone: -0.4 }); p.paint(curve([[36, 58], [38, 44], [48, 40], [58, 44], [60, 58]]), N, { tone: 0.7 }).paint(limb(42, 55, 3, 54, 55, 3), N, { tone: 1 }); p.paint(ellipse(48, 32, 6, 7), N, { tone: 1 }).paint(ellipse(48, 23.6, 3, 3), N, { tone: 0.7 }); for (const d of [-1, 1]) p.paint(limb(48 + d * 1.4, 31, 0.3, 48 + d * 4, 31, 0.3), N, { tone: -2, edge: false }); p.paint(limb(45.6, 35.6, 0.35, 50.4, 35.6, 0.35), N, { tone: -2, edge: false });
    p.paint(flat(24, 58, 48, 9), N, { tone: 0.5, detail: blocks(8, 5) }); for (const [x, h] of [[29, 7], [36, 5], [43, 8], [54, 6], [61, 8], [67, 5]]) candle(p, x, 58, h); lilies(p, [[48, 57, 1.1]]);
    lady(p, 24, 92, 1.8, W, { bloom: W, trim: R, pose: 'fold', look: 0.8 }); lady(p, 78, 93, 1.75, K, { look: -0.8, reach: [-7, -14] }); p.paint(ellipse(50, 84, 9, 2.6), G, { tone: 0.8 }).paint(ellipse(50, 83, 7, 1.5), W, { tone: 0.8 });
    return p;
  },
  // 여자아이들이 올린 부처의 전생 연극
  khPlay() {
    const p = palace(48, 52, { tone: 0.4, rug: D }); for (const x of [22, 74]) p.paint(curve([[x - 12, 18], [x + 12, 18], [x + (x < 48 ? -4 : 9), 40], [x + (x < 48 ? -9 : 4), 64], [x - 12, 64]].map(([u, v]) => [x < 48 ? u : u, v])), R, { tone: 0.3, detail: (u) => (mod(u, 3.4) < 0.9 ? -1 : 0.3) });
    lady(p, 53, 60, 1.05, Y, { crown: true, look: -0.6, reach: [-6, -16] });
    p.paint(curve([[37, 72], [35, 56], [44, 49], [60, 50], [66, 60], [64, 72], [58, 72], [56, 64], [45, 64], [43, 72]]), W, { tone: 0.6 }).paint(ellipse(36, 53, 7, 6), W, { tone: 0.8 }).paint(limb(31, 55, 2.2, 27, 68, 1.4), W, { tone: 0.6 }).paint(ellipse(39.6, 53, 3.4, 5), W, { tone: 0.2 }).dot(B, 0, 33, 51, 1.4, 1.6);
    lady(p, 74, 78, 1.25, V, { look: -0.8, reach: [-7, -18] }); lady(p, 16, 78, 1.25, F, { look: 0.8, reach: [7, -18] });
    lady(p, 88, 100, 1.6, W, { bloom: W, look: -0.8, trim: R }); for (const [x, ink, s] of [[8, D, 1.1], [24, K, 1.2], [40, F, 1], [56, V, 1.2], [71, INK.persia, 1.1]]) man(p, x, 104, s, ink, { cap: 'knot', drape: ink, back: true });
    return p;
  },
  // 바닷가에서 말을 달리며 활을 쏘는 연습
  khBeachRiders() {
    const p = daylight(); sun(p, 78, 14, 6); waves(p, V, 34, 0.6); p.paint(curve([[56, 32], [62, 38], [84, 38], [92, 30], [88, 42], [60, 42]]), L, { tone: 0.2 }).paint(limb(72, 38, 0.8, 71, 12, 0.6), L, { tone: 0.4 }).paint(shape([[72, 14], [84, 18], [83, 31], [73, 33]], { round: 0.2 }), O, { tone: 0.6, detail: (x, y) => (mod(y, 4) < 0.8 ? -1.2 : 0.2) }); p.paint(curve([[0, 46], [40, 42], [97, 50], [97, 97], [0, 97]]), INK.sand, { tone: 0.4, detail: (x, y) => (cloud(x, y * 2, 7, 2) - 0.5) * 1.4 }); palm(p, 7, 56, 1.1);
    for (const [x, y, s, coat] of [[30, 63, 0.75, INK.horse], [62, 74, 1.05, INK.ginger]]) { dust(p, [[x - 16 * s, y, 7 * s]], 0.8); standing(p, x, y, s, coat, { saddle: A }); cham(p, x - 1 * s, y - 13 * s, s * 0.8, { sit: true, look: 0.8, left: [3, -14], right: [8, -15] }); p.paint(curve([[x + 6 * s, y - 32 * s], [x + 10 * s, y - 25 * s], [x + 6 * s, y - 18 * s], [x + 8.6 * s, y - 25 * s]]), L, { tone: 0.8 }); }
    p.paint(limb(91, 78, 1, 91, 58, 1), L, { tone: 0.6 }).paint(ellipse(91, 58, 5, 6), O, { tone: 0.6 }).paint(ellipse(91, 58, 2.2, 2.8), R, { tone: 0.8 }); p.paint(limb(82, 56, 0.4, 90, 58, 0.4), L, { tone: 1 });
    person(p, 24, 94, 1.6, V, { hat: INK.night, skin: INK.pale, robe: false, look: 0.8, right: [8.6, -16], legs: C }); man(p, 44, 95, 1.7, C, { cap: 'bloom', coat: A, gold: 2, look: 0.6, pose: 'hip' }); parasol(p, 56, 96, 46, 1, A);
    return p;
  },
  // 안개 속으로 올라오는 참파의 배들
  khFleet() {
    const p = gloom(); for (const [i, x] of span(0, 100, 9).entries()) giant(p, x, 42, 26, { tone: -1.3, w: 1.6, seed: i + 2 }); waves(p, INK.roof, 40, 0.6);
    for (const [x, y, s] of [[10, 45, 0.1], [26, 44, 0.1], [42, 45, 0.11], [58, 44, 0.1], [74, 45, 0.11], [90, 44, 0.1], [16, 52, 0.17], [38, 53, 0.18], [62, 52, 0.17], [84, 53, 0.18], [26, 64, 0.27], [70, 65, 0.29], [84, 84, 0.4], [14, 82, 0.38]]) ship(p, 'kwaeseon', A, x, y, s, y > 60); for (const [y, t] of [[46, 1.6], [55, 1.2]]) p.paint(curve([[-2, y], [20, y - 2], [50, y + 1], [80, y - 2], [98, y], [98, y + 3], [50, y + 4], [-2, y + 3]]), INK.far, { tone: t, edge: false, clip: (u, v) => (Math.floor(u * 2) + Math.floor(v * 2)) % 2 === 0 });
    man(p, 48, 92, 1.4, C, { cap: 'straw', back: true, skin: M }); p.paint(curve([[24, 84], [32, 90], [64, 90], [72, 83], [66, 98], [30, 98]]), L, { tone: 0.3 });
    return p;
  },
  // 불타는 앙코르
  khBurning() {
    const p = sky(R, (y) => 0.2 + y / 30); skyline(p, 48, -1.4); field(p, 48, L, -1.2); for (const [x, y, s] of [[14, 64, 1], [76, 66, 1.1], [50, 58, 0.7]]) { stilt(p, x, y, s, -0.9); flame(p, x - 8 * s, y - 20 * s, 0.7 * s); flame(p, x + 8 * s, y - 20 * s, 0.9 * s); flame(p, x - 1 * s, y - 26 * s, 0.9 * s); flame(p, x + 3 * s, y - 8 * s, 0.6 * s); } smoke(p, 16, 26, 0.7, -1.2); smoke(p, 78, 26, 0.8, -1.2);
    for (const [x, y, side] of [[34, 78, 1], [62, 76, -1]]) { lady(p, x, y, 0.95, side > 0 ? C : V, { look: side }); } man(p, 71, 82, 1.1, C, { skin: M, look: -0.8, right: [2, -20] }); pot(p, 73, 60, 0.6);
    man(p, 24, 95, 1.6, L, { skin: M, hair: Z, look: 0.8, pose: 'open' }); tears(p, 25, 95, 1.6); king(p, 50, 96, 1.85, { look: 0.4, gold: 1, left: [-4.8, -8], right: [4.8, -8] }); man(p, 72, 98, 1.6, K, { cap: 'crown', gold: 1, look: -0.8, left: [-6, -14] });
    return p;
  },
  // 솥에 돼지를 넣고 꼬치를 굽는 숲속 부엌
  khKitchen() {
    const p = jungle({ seed: 6 }); p.paint(flat(4, 40, 40, 2), O, { tone: 0.6 }); for (const x of [6, 42]) p.paint(limb(x, 42, 0.9, x, 66, 0.9), O, { tone: 0.4 }); p.paint(shape([[0, 42], [8, 30], [40, 30], [48, 42]], { round: 0 }), F, { tone: 0.6, detail: thatch });
    for (const [x, s] of [[40, 0.7], [48, 0.9], [56, 0.7]]) flame(p, x, 90, s); smoke(p, 48, 54, 0.6, 0.4); p.paint(ellipse(48, 76, 12, 9), Z, { tone: 0.2 }).paint(ellipse(48, 68.6, 11, 2.8), W, { tone: 0.4 }); for (const d of [-7, 7]) p.paint(ellipse(48 + d, 87, 3.4, 2.6), N, { tone: 0 });
    for (const [x, side] of [[36, 1], [60, -1]]) man(p, x - side * 6, 78, 1.35, K, { skin: U, look: side, band: C, [side > 0 ? 'right' : 'left']: [side * 9, -15], [side > 0 ? 'left' : 'right']: [side * 7, -11] }); p.paint(ellipse(48, 59, 9, 4.6), INK.skin, { tone: 0.5 }).paint(ellipse(56.6, 58, 3.6, 3.2), INK.skin, { tone: 0.8 }).paint(ellipse(59.6, 58.6, 1.2, 1.4), INK.skin, { tone: 0.2 }).paint(shape([[54, 56], [55, 52.6], [57, 55.4]], { round: 0.3 }), INK.skin, { tone: 0.3 }); for (const d of [-5, 4]) p.paint(limb(48 + d, 62, 1.1, 48 + d * 1.2, 66, 0.8), INK.skin, { tone: 0.3 });
    p.paint(flat(74, 82, 20, 2), O, { tone: 0.6 }); for (const x of [77, 82, 87, 92]) { p.paint(limb(x, 90, 0.4, x, 74, 0.4), O, { tone: 1 }); for (const y of [76, 79, 82]) p.paint(ellipse(x, y, 1.7, 1.3), INK.terracotta, { tone: 0.6 }); } flame(p, 80, 94, 0.5); flame(p, 88, 94, 0.5);
    lady(p, 14, 94, 1.65, INK.adobe, { skin: U, look: 0.8, bloom: Y, reach: [6, -20] }); p.paint(ellipse(14, 47.6, 8.4, 3.4), O, { tone: 0.7, detail: petals }); for (const d of [-4, 0, 4]) p.paint(ellipse(14 + d, 45, 2.4, 2), d ? Y : R, { tone: 0.8 }); person(p, 86, 74, 1.2, C, { hat: H, skin: INK.pale, look: -0.8 }); p.paint(ellipse(86, 43.4, 2, 1.8), H, { tone: 0.8 }); king(p, 70, 70, 1.1, { look: -0.6, gold: 1, pose: 'fold' });
    return p;
  },
  // 물고기가 가득한 호수와 긴 배 만드는 곳
  khBoats() {
    const p = daylight(); ridge(p, INK.far, 32, 7, 9, 0.2); waves(p, V, 32, 0.5); stilt(p, 82, 44, 0.6); stilt(p, 64, 40, 0.42);
    p.paint(curve([[8, 40], [13, 44], [36, 44], [42, 39], [38, 48], [12, 48]]), L, { tone: 0.3 }); man(p, 20, 44, 0.8, C, { cap: 'straw', skin: M, right: [8, -18], look: 0.8 }); p.paint(curve([[27, 30], [40, 24], [54, 30], [58, 42], [44, 46], [34, 42]]), INK.sand, { tone: 0.4, clip: (x, y) => mod(x + y, 3) < 0.9 || mod(x - y, 3) < 0.9 }); for (const [x, y, d] of [[60, 52, 1], [72, 56, -1], [50, 58, 1], [86, 53, 1], [12, 56, 1]]) p.paint(ellipse(x, y, 3.4, 1.5), INK.steel, { tone: 0.5 }).paint(shape([[x - 3 * d, y], [x - 5.6 * d, y - 1.8], [x - 5.6 * d, y + 1.8]], { round: 0.2 }), INK.steel, { tone: 0.2 });
    p.paint(curve([[0, 64], [40, 62], [97, 66], [97, 97], [0, 97]]), INK.sand, { tone: 0, detail: (x, y) => (cloud(x, y * 2, 7, 2) - 0.5) * 1.6 }); p.paint(curve([[6, 66], [16, 76], [78, 76], [92, 58], [90, 78], [80, 86], [14, 86], [6, 78]]), L, { tone: 0.5, detail: (x, y) => (mod(y + x * 0.05, 4) < 0.8 ? -1 : 0.2) }).paint(curve([[14, 76], [78, 76], [76, 79], [16, 79]]), L, { tone: -1 }); p.paint(ellipse(92, 55, 4.4, 4.8), L, { tone: 0.9 }).paint(shape([[95, 53], [99, 56], [95, 58]], { round: 0.3 }), L, { tone: 0.6 });
    man(p, 76, 94, 1.5, L, { skin: M, hair: Z, look: 0.6, right: [6.6, -21], band: C }); p.paint(limb(85, 65, 0.7, 88, 57, 0.7), L, { tone: 0.9 }).paint(shape([[86, 56], [91, 55], [90, 60]], { round: 0.2 }), INK.steel, { tone: 0.8 }); man(p, 50, 95, 1.6, K, { skin: M, band: C, look: -0.8, left: [-8, -15] }); king(p, 24, 96, 1.75, { look: 0.8, gold: 1, right: [6, -13] }); for (let k = 0; k < 14; k += 1) p.paint(ellipse(58 + noise(k, 1, 3) * 34, 88 + noise(k, 2, 3) * 8, 1.4, 0.7, k * 40), O, { tone: 1 });
    return p;
  },
  // 1181년의 즉위
  khCrown() {
    const p = palace(48, 44, { tone: 0.5 }); naga(p, 48, 60, 1.35, 0.4, G); dais(p, 48, 72, 38); dais(p, 48, 78, 48);
    king(p, 48, 60, 1.6, { sit: true, cap: 'crown', pose: 'fold' }); for (const x of [14, 82]) parasol(p, x, 80, 62, 1.1, x < 48 ? W : K);
    man(p, 27, 80, 1.5, W, { cap: 'knot', hair: INK.silver, beard: W, cord: true, look: 0.8, right: [5, -21] }); p.paint(curve([[31, 50], [35, 44], [40, 47], [38, 52]]), W, { tone: 0.8 }); monk(p, 70, 82, 1.5, { look: -0.8, pose: 'fold' }); lady(p, 86, 88, 1.55, W, { crown: true, look: -0.8, bloom: W });
    for (const [x, ink] of [[10, K], [30, F], [52, V], [72, INK.persia]]) kneeler(p, x, 96, 1.4, ink, { side: x < 48 ? 1 : -1, skin: T });
    return p;
  },
  // 돌로 쌓아 올리는 성벽과 해자
  khWalls() {
    const p = daylight(); skyline(p, 38, -0.2); p.paint(flat(0, 36, SIZE, 22), INK.adobe, { tone: -0.3, detail: blocks(8, 5) }); for (let x = 2; x < 96; x += 8) p.paint(curve([[x - 2, 37], [x - 2, 33], [x, 30], [x + 2, 33], [x + 2, 37]]), N, { tone: 0.3 }); p.paint(flat(34, 26, 24, 32), INK.adobe, { tone: 0, detail: blocks(6, 4) }).paint(shape([[41, 58], [41, 44], [46, 38], [51, 44], [51, 58]], { round: 0 }), B, { tone: 0.6 }); scaffold(p, 32, 60, 18, 58); man(p, 38, 38, 0.55, C, { skin: M }); man(p, 53, 25, 0.5, C, { skin: M });
    waves(p, V, 58, 0.4); p.paint(curve([[0, 70], [97, 66], [97, 97], [0, 97]]), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y * 2, 7, 2) - 0.5) * 1.6 }); lilies(p, [[14, 63, 0.9], [70, 62, 0.9], [84, 64, 0.8]]);
    elephant(p, 80, 84, 0.95, { cloth: K }); p.paint(limb(64, 82, 0.5, 56, 86, 0.5), L, { tone: 0.8 }).paint(flat(43, 82, 14, 8), N, { tone: 0.5, detail: blocks(14, 8) }); man(p, 16, 94, 1.7, L, { skin: M, hair: Z, look: 0.8, right: [7, -15] }); p.paint(flat(24, 68, 12, 14), L, { tone: 0.7, detail: boards }).line(B, 0, 30, 69, 30, 81, 0.6); king(p, 40, 95, 1.75, { look: -0.8, gold: 2, left: [-6, -13] }); lady(p, 58, 96, 1.6, W, { crown: true, bloom: W, look: 0.8 }); for (const x of [70, 78]) man(p, x, 96, 0.9, K, { cap: 'knot', look: x < 74 ? 0.8 : -0.8, pose: 'raise' });
    return p;
  },
  // 참의 왕자를 가르치는 마당
  khTraining() {
    const p = daylight(); skyline(p, 36, 0); for (const [x, seed] of [[4, 3], [94, 8]]) giant(p, x, 50, 48, { w: 3, seed }); p.paint(flat(0, 36, SIZE, 60), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y * 2, 8, 6) - 0.5) * 1.6 }); parasol(p, 20, 74, 46, 1.1);
    for (const [x, y] of [[62, 50], [70, 50], [78, 50], [86, 50]]) trooper(p, x, y, 0.62, { look: -0.5 }); p.paint(limb(90, 74, 1, 90, 50, 1), L, { tone: 0.6 }).paint(ellipse(90, 52, 6, 7), O, { tone: 0.6 }).paint(ellipse(90, 52, 2.6, 3.2), R, { tone: 0.9 });
    king(p, 24, 92, 1.9, { look: 0.8, right: [7, -14], gold: 3 }); man(p, 54, 90, 1.8, A, { cap: 'knot', coat: A, gold: 2, look: 0.8, left: [1, -16], right: [8, -16] }); p.paint(curve([[69, 46], [75, 54], [76, 62], [74, 70], [68, 77], [72, 69], [73, 61], [72, 53]]), L, { tone: 0.8 }).line(C, 4, 69, 47, 57, 61, 0.5).line(C, 4, 57, 61, 68, 77, 0.5).line(L, 4, 57, 61, 78, 61, 0.7); man(p, 82, 94, 1.65, A, { cap: 'wrap', drape: A, beard: Z, look: -0.8, pose: 'fold' });
    return p;
  },
  // 말리앙으로 들어가는 왕자의 군대
  khMalyang() {
    const p = sky(D, (y) => 1.6 + y / 40); ridge(p, INK.far, 40, 16, 12, -0.4); field(p, 42, F, -0.2); p.paint(flat(4, 32, 50, 14), L, { tone: 0, detail: (x) => (mod(x, 3) < 0.7 ? -1.2 : 0.2) }); for (let x = 5; x < 54; x += 3) p.paint(shape([[x, 33], [x + 1.4, 28], [x + 2.8, 33]], { round: 0.1 }), L, { tone: 0.5 }); stilt(p, 16, 38, 0.6, -0.4); stilt(p, 34, 38, 0.6, -0.4); fire(p, 40, 32, 1); smoke(p, 40, 22, 0.8);
    for (const [x, y] of [[20, 56], [30, 58], [40, 56], [50, 59]]) trooper(p, x, y, 0.75, { back: true }); dust(p, [[20, 72, 14], [70, 88, 16]], 0.8); riding(p, 60, 84, 1.45, A, (x, y) => man(p, x, y + 2, 1.05, C, { sit: true, cap: 'bloom', coat: A, gold: 2, look: -0.6, right: [6.4, -20] })); parasol(p, 48, 52, 36, 0.9, K);
    man(p, 16, 94, 1.7, A, { cap: 'wrap', drape: A, beard: Z, look: 0.8, right: [6, -13] }); trooper(p, 32, 96, 1.5, { look: 0.6 }); trooper(p, 92, 96, 1.5, { look: -0.8 });
    return p;
  },
  // 어머니를 닮은 보살상
  khMother() {
    const p = gallery(48, 40, { relief: false, glow: 40, tone: 0.2 }); glow(p, 48, 36, 32); for (const x of [10, 86]) p.paint(flat(x - 6, 0, 12, 72), N, { tone: 0, detail: blocks(12, 7) });
    p.paint(curve([[26, 64], [28, 22], [48, 2], [68, 22], [70, 64]]), N, { tone: -0.7 }); p.paint(curve([[34, 62], [36, 46], [42, 40], [54, 40], [60, 46], [62, 62]]), N, { tone: 0.8 }).paint(curve([[36, 62], [38, 50], [48, 46], [58, 50], [60, 62]]), N, { tone: 0.4, detail: (x) => (mod(x, 2.6) < 0.7 ? -1.2 : 0.3) }); visage(p, 48, 26, 1.05, 0.7); p.paint(ellipse(48, 9, 4, 5), N, { tone: 0.7 }); p.paint(limb(40, 58, 2.2, 56, 58, 2.2), N, { tone: 1 }); p.paint(limb(60, 47, 1, 66, 34, 0.8), N, { tone: 0.8 }).paint(ellipse(67, 31, 3, 3.6), N, { tone: 1 });
    p.paint(flat(26, 62, 44, 9), N, { tone: 0.5, detail: blocks(9, 5) }); for (const x of [30, 38, 58, 66]) candle(p, x, 62, 5); lilies(p, [[48, 62, 1.2]]);
    king(p, 34, 92, 1.75, { look: 0.6, pose: 'fold', gold: 2 }); monk(p, 60, 93, 1.75, { look: -0.8, hair: INK.silver, right: [6, -13], left: [-1, -18] }); man(p, 84, 95, 1.5, N, { skin: M, band: C, look: -0.8, left: [-5, -14] }); p.paint(shape([[73, 72], [78, 71], [78, 77], [73, 77]], { round: 0.2 }), L, { tone: 0.8 });
    return p;
  },
  // 병원의 마당
  khHospital() {
    const p = daylight(); giant(p, 90, 54, 52, { w: 4, seed: 5 }); spire(p, 72, 48, 14, 30, { tone: 0 }); field(p, 44, F, 0); p.paint(flat(2, 22, 58, 34), INK.adobe, { tone: 0.2, detail: blocks(9, 5) }).paint(shape([[-2, 24], [6, 10], [54, 10], [63, 24]], { round: 0 }), O, { tone: 0, detail: thatch }); for (const x of [5, 23, 41, 58]) p.paint(flat(x - 1.6, 24, 3.2, 34), L, { tone: 0.6 }); for (const x of [8, 26, 44]) p.paint(flat(x, 30, 12, 24), B, { tone: 1 });
    p.paint(flat(0, 56, SIZE, 40), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y * 2, 8, 6) - 0.5) * 1.4 }); for (const [x, y, side] of [[13, 53, 1], [49, 53, 1]]) { p.paint(limb(x - 6, y - 1, 1.8, x + 4, y - 1, 1.8), C, { tone: 0.5 }).paint(ellipse(x + 6.4 * side, y - 2, 2, 2), U, { tone: 0.4 }); }
    p.paint(flat(26, 78, 40, 3), O, { tone: 0.8 }); for (const x of [29, 63]) p.paint(limb(x, 80, 1, x, 88, 1), O, { tone: 0.5 }); p.paint(limb(42, 74, 3.6, 62, 75, 2.6), C, { tone: 0.6 }); sleeper(p, 34, 73, 5, { skin: U, side: -1 }); king(p, 24, 90, 1.7, { look: 0.8, right: [5, -12], gold: 1, stride: 1.2 });
    man(p, 72, 90, 1.7, W, { cap: 'knot', hair: Z, drape: W, look: -0.8, left: [-6, -13] }); pot(p, 60, 72, 0.7); lady(p, 88, 92, 1.55, C, { look: -0.8, reach: [-5, -12] }); pot(p, 81, 78, 0.8, Y); for (const [x, y] of [[8, 88], [14, 93], [6, 96], [46, 95], [54, 93]]) fern(p, x, y, 0.8, 0.4);
    return p;
  },
  // 배에 실려 가는 참 사람들
  khCaptive() {
    const p = gloom(); ridge(p, INK.far, 36, 14, 4, -0.8); for (const [x, w, h] of [[14, 11, 26], [26, 9, 20], [36, 11, 25]]) spire(p, x, 42, w, h, { tone: -0.6, ink: INK.terracotta }); smoke(p, 22, 22, 0.9); smoke(p, 40, 26, 0.8); waves(p, V, 42, -0.4);
    p.paint(curve([[40, 46], [48, 58], [86, 58], [97, 42], [97, 66], [50, 68]]), L, { tone: 0.1, detail: (x, y) => (mod(y, 3.4) < 0.7 ? -1 : 0.1) }); p.paint(flat(58, 42, 9, 15), N, { tone: 0.6 }).paint(ellipse(62.5, 42, 4.5, 5), N, { tone: 0.9 }).paint(flat(55, 54, 15, 4), N, { tone: 0.3 }).paint(limb(56, 46, 0.6, 69, 52, 0.6), INK.sand, { tone: 0.8 }); trooper(p, 80, 57, 0.95, { look: -0.8 }); trooper(p, 90, 56, 0.9, { look: -0.8 });
    mud(p, 66, 0); p.paint(shape([[44, 62], [50, 60], [66, 80], [58, 83]], { round: 0 }), L, { tone: 0.6, detail: (x, y) => (mod(y, 4) < 0.8 ? -1.2 : 0.2) }); for (const [x, y, ink] of [[10, 82, A], [20, 80, C], [73, 82, INK.jujube]]) lady(p, x, y, 1.05, ink, { look: 0.8, pose: 'fold' }); man(p, 84, 82, 1.1, C, { cap: 'wrap', coat: A, look: -0.8 });
    lady(p, 40, 95, 1.85, A, { look: 0.7, bloom: A, trim: C, reach: [1, -11] }); tears(p, 40.6, 95, 1.85); p.paint(flat(20, 87, 15, 7), L, { tone: 0.6 }).paint(shape([[19, 78], [35, 78], [35, 88], [19, 88]], { round: 0 }), A, { tone: 0.6, detail: (x, y) => (mod(y, 4) < 1.2 ? 1.8 : 0) }); king(p, 70, 96, 1.7, { look: -0.8, gold: 2, pose: 'down' });
    return p;
  },
  // 못 가운데의 섬, 네아크 포안
  khNeakPean() {
    const p = daylight(); for (const [i, x] of span(0, 100, 10).entries()) giant(p, x, 42, 38, { tone: -0.4, w: 2, seed: i + 6 }); waves(p, V, 40, 0.5);
    for (const [w, y, t] of [[56, 66, 0], [46, 62, 0.2], [37, 58, 0.4], [28, 54, 0.6]]) p.paint(ellipse(48, y, w / 2, w * 0.14), N, { tone: t, detail: (x) => (mod(x, 5) < 0.6 ? -1.1 : 0.1) }); for (const d of [-1, 1]) p.paint(curve([[48 + d * 2, 66], [48 + d * 18, 65], [48 + d * 28, 60], [48 + d * 30, 64], [48 + d * 18, 70], [48 + d * 4, 71]]), N, { tone: 0.5, detail: petals }); naga(p, 44, 74, 0.55, 0.4); naga(p, 54, 74, 0.55, 0.3); spire(p, 48, 55, 18, 40, { tone: 0.3 }); p.paint(ellipse(48, 46, 3, 3.4), N, { tone: 1.2 });
    p.paint(curve([[70, 54], [74, 48], [86, 48], [92, 54], [90, 60], [72, 60]]), N, { tone: 0.4 }).paint(ellipse(70, 49, 4, 3.4), N, { tone: 0.6 }); for (const x of [74, 80, 87]) p.paint(ellipse(x, 47, 1.4, 2.6), N, { tone: 0.8 }); lilies(p, [[8, 56, 1], [16, 64, 1.1], [88, 70, 1.2], [6, 74, 1.2]]);
    p.paint(curve([[0, 82], [40, 86], [97, 80], [97, 97], [0, 97]]), N, { tone: -0.2, detail: blocks(12, 5) }); man(p, 18, 95, 1.65, W, { cap: 'knot', hair: INK.silver, beard: W, cord: true, look: 0.8, right: [6, -13] }); pot(p, 29, 76, 0.7, G); king(p, 40, 95, 1.7, { look: 0.7, gold: 2, pose: 'fold' }); man(p, 78, 95, 1.6, C, { cap: 'knot', hair: Z, cord: true, look: -0.8, left: [-5, -14] }); for (let k = 0; k < 4; k += 1) p.paint(limb(62, 71 + k * 1.7, 0.7, 72, 70 + k * 1.7, 0.7), O, { tone: 1 });
    return p;
  },
  // 조공이 끊겼다는 편지
  khLetter() {
    const p = palace(46, 48, { night: true, tone: 0 }); for (const x of [13, 82]) { p.paint(limb(x, 84, 1.2, x, 56, 1), G, { tone: 0.6 }); oil(p, x, 56, 1.4); glow(p, x, 48, 12); } dais(p, 50, 76, 32); king(p, 50, 66, 1.7, { sit: true, look: -0.6, gold: 3, right: [4, -12], left: [-5.6, -14] }); for (let k = 0; k < 3; k += 1) p.paint(limb(35, 53 + k * 1.8, 0.8, 45, 52 + k * 1.8, 0.8), O, { tone: 1 });
    kneeler(p, 22, 92, 1.75, INK.persia, { side: 1, skin: T }); p.paint(ellipse(24, 53.6, 3.4, 1.4), G, { tone: 1 }); man(p, 76, 92, 1.75, C, { cap: 'knot', hair: Z, cord: true, drape: W, look: -0.8, pose: 'fold' }); goblet(p, 62, 74, 0.9);
    return p;
  },
  // 자이 람야비자야에서 물러나는 크메르 군대
  khDefeat() {
    const p = gloom(); ridge(p, INK.far, 38, 16, 7, -0.7); field(p, 40, F, -0.8); for (const x of span(54, 94, 8)) cham(p, x, 50, 0.62, { spear: true, look: -0.8 }); man(p, 74, 60, 1, C, { cap: 'bloom', coat: A, gold: 2, look: -0.8, left: [-8, -16] }); p.paint(limb(86, 64, 0.8, 86, 26, 0.7), L, { tone: 0.6 }).paint(shape([[86, 27], [97, 30], [97, 42], [86, 40]], { round: 0.2 }), A, { tone: 0.6 });
    p.paint(curve([[44, 48], [97, 60], [97, 97], [0, 97], [0, 66]]), L, { tone: -0.5, detail: (x, y) => (cloud(x * 0.6, y * 2, 8, 5) - 0.5) * 2.4 }); rain(p, 5); riding(p, 26, 80, 1.15, K, (x, y) => man(p, x, y + 2, 0.85, K, { sit: true, cap: 'crown', gold: 1, look: 0.8 })); fallen(p, 60, 78, 1.05, K, { skin: T }); fallen(p, 82, 90, 1.2, K, { side: -1, skin: T }); for (const [x, y] of [[50, 93], [8, 94]]) man(p, x, y, 1.5, K, { ropes: true, band: K, look: -0.8, skin: U, left: [-4, -9] }); man(p, 34, 96, 1.55, K, { ropes: true, band: C, look: 0.6, pose: 'hip' }); p.paint(limb(60, 95, 0.8, 74, 82, 0.7), L, { tone: 0.7 }); p.paint(limb(70, 96, 1, 72, 74, 0.9), L, { tone: 0.6 }).paint(shape([[72, 75], [62, 78], [64, 88], [71, 86]], { round: 0.3 }), K, { tone: 0 });
    return p;
  },
  // 돌에 동생의 삶을 새기는 인드라데비
  khStele() {
    const p = gallery(56, 46, { relief: false, glow: 42, tone: 0.1 }); glow(p, 68, 50, 22); p.paint(shape([[30, 72], [30, 16], [36, 8], [44, 12], [52, 6], [60, 12], [66, 16], [66, 72]], { round: 0.2 }), INK.roof, { tone: 0.8, detail: (x, y) => (y > 18 && x > 33 && x < 63 && mod(y, 3.4) < 1.4 && noise(Math.floor(x * 1.2), Math.floor(y / 3.4), 5) > 0.3 && !(y > 56 && x > 46) ? -2 : 0.2) }).paint(flat(25, 70, 46, 7), N, { tone: 0.4, detail: blocks(9, 4) });
    lady(p, 74, 92, 1.95, K, { crown: true, look: -0.8, reach: [-6, -17] }); p.paint(limb(63, 59, 0.8, 57, 58, 0.5), INK.steel, { tone: 1 }); p.paint(limb(82, 73, 0.9, 88, 66, 0.9), L, { tone: 0.8 }).paint(flat(86, 61, 6, 5), L, { tone: 1 }); king(p, 22, 93, 1.8, { look: 0.8, gold: 1, hair: INK.silver, pose: 'fold' }); for (const [x, h] of [[40, 6], [46, 8], [52, 5]]) candle(p, x, 88, h); for (const [x, y] of [[88, 78], [93, 82]]) lady(p, x, y + 14, 0.9, W, { back: false, look: -0.8, bloom: W });
    return p;
  },
  // 큰길 가의 ‘불이 있는 집’
  khRestHouse() {
    const p = starry(); for (const [i, x] of span(-4, 100, 13).entries()) giant(p, x, 58, 40, { tone: -1.4, w: 2, seed: i + 5 }); field(p, 54, F, -1.2); p.paint(curve([[66, 54], [72, 54], [97, 78], [97, 97], [30, 97], [48, 74]]), INK.sand, { tone: -0.6, detail: (x, y) => (cloud(x, y * 2, 7, 2) - 0.5) * 1.6 });
    glow(p, 32, 48, 34); p.paint(flat(6, 34, 46, 30), N, { tone: 0, detail: (x, y) => blocks(8, 5)(x, y) + 0.9 - Math.hypot(x - 32, y - 52) / 26 }); spire(p, 12, 62, 14, 48, { tone: -0.3 }); p.paint(shape([[16, 36], [20, 28], [50, 28], [54, 36]], { round: 0 }), N, { tone: -0.2, detail: petals }); for (const x of [23, 33, 43]) { p.paint(flat(x, 42, 6.4, 13), D, { tone: 1.6 }); for (const d of [1, 3, 5]) p.paint(limb(x + d, 42, 0.5, x + d, 55, 0.5), N, { tone: -0.6 }); }
    flame(p, 46, 80, 1.1); for (const [x, y] of [[41, 79], [51, 79]]) p.paint(ellipse(x, y, 2.8, 2), N, { tone: 0.2 }); pot(p, 12, 78, 1); pot(p, 21, 80, 0.9); man(p, 28, 90, 1.7, INK.sand, { skin: U, hair: INK.silver, band: R, drape: INK.sand, look: 0.8, right: [7, -14] }); p.paint(ellipse(41, 65, 2.8, 1.4), INK.terracotta, { tone: 0.9 }); man(p, 64, 92, 1.7, C, { skin: M, beard: H, cap: 'knot', cord: true, drape: INK.jin, look: -0.8, left: [-7, -13] }); p.paint(limb(76, 94, 0.8, 78, 52, 0.8), L, { tone: 0.8 }); man(p, 84, 84, 1.2, C, { cap: 'straw', skin: U, look: -0.8 });
    for (const [x, y] of [[74, 57], [80, 60]]) p.paint(ellipse(x, y, 0.8, 0.8), Y, { tone: 2, edge: false });
    return p;
  },
  // 조카를 이기고 돌아온 다나파티
  khUncle() {
    const p = dusk(); ridge(p, INK.far, 42, 14, 5, -0.4); for (const [x, w, h] of [[66, 10, 24], [78, 13, 32], [90, 10, 24]]) spire(p, x, 48, w, h, { tone: -0.4, ink: INK.terracotta }); field(p, 46, F, -0.6); for (const x of span(6, 46, 8)) trooper(p, x, 56, 0.72, { look: 0.6 }); riding(p, 26, 82, 1.1, K, (x, y) => trooper(p, x, y + 2, 0.8, { sit: true, spear: false }));
    man(p, 62, 93, 2, A, { cap: 'wrap', drape: A, beard: Z, gold: 1, look: -0.4, right: [2, -11], left: [-2.4, -11.4] }); p.paint(curve([[52, 78], [58, 73], [66, 71], [76, 72], [66, 74], [58, 77]]), L, { tone: 0.8 }).line(C, 4, 52, 78, 76, 72.6, 0.5); p.paint(limb(80, 96, 1, 82, 70, 0.9), L, { tone: 0.5 }).paint(shape([[82, 71], [94, 76], [91, 86], [81, 82]], { round: 0.3 }), A, { tone: 0.2 }); p.paint(ellipse(90, 93, 5, 3.4), G, { tone: 0.6 }); for (const [dx, t] of [[-4, -40], [0, 0], [4, 40]]) p.paint(ellipse(90 + dx, 89, 1.6, 3.4, t), G, { tone: 0.9 });
    return p;
  },
  // 바닷가에 닿은 배 이백 척
  khRefugeeShips() {
    const p = daylight(); waves(p, V, 34, 0.4); for (const [x, y, s] of [[10, 40, 0.16], [24, 39, 0.16], [38, 41, 0.17], [54, 39, 0.16], [70, 40, 0.17], [86, 39, 0.16], [18, 48, 0.24], [44, 49, 0.25], [72, 48, 0.25], [30, 60, 0.36], [66, 61, 0.38]]) ship(p, 'kwaeseon', A, x, y, s, y > 56);
    p.paint(curve([[0, 72], [40, 68], [97, 74], [97, 97], [0, 97]]), INK.sand, { tone: 0.3, detail: (x, y) => (cloud(x, y * 2, 7, 2) - 0.5) * 1.6 }); person(p, 20, 94, 1.85, F, { hat: B, skin: INK.pale, look: 0.8, right: [8.4, -15] }); for (const d of [-1, 1]) p.paint(limb(20 + d * 5, 49, 0.7, 20 + d * 13, 49.6, 1), B, { tone: 0.8 }); p.paint(flat(14.6, 43, 10.8, 5), B, { tone: 0.6 }); p.paint(curve([[17, 61], [20, 62], [23, 61], [20, 68]]), Z, { tone: 0.6 }); for (const [x, y] of [[36, 90], [6, 86]]) person(p, x, y, 1.2, INK.jujube, { spear: true, hat: INK.iron, skin: INK.pale, look: 0.8 });
    man(p, 66, 92, 1.75, C, { cap: 'bloom', coat: A, metal: G, gold: 2, look: -0.8, left: [-6, -12] }); lady(p, 82, 90, 1.35, INK.persia, { look: -0.8 }); lady(p, 93, 94, 1.2, C, { look: -0.8 }); for (let k = 0; k < 11; k += 1) { const x = 41 + k * 1.5; p.paint(ellipse(x, 94 + Math.sin(k), 0.6, 0.45), B, { tone: 0.4, edge: false }); } p.paint(curve([[52, 95], [55, 89], [59, 95]]), INK.sand, { tone: -0.4 });
    return p;
  },
  // 바이욘의 얼굴 탑들
  khBayon() {
    const p = daylight(); for (const [x, y, w, h] of [[10, 50, 18, 38], [88, 50, 18, 38], [30, 46, 20, 40], [68, 46, 20, 40]]) spire(p, x, y, w, h, { tone: -0.2, face: true }); p.paint(flat(0, 48, SIZE, 14), N, { tone: -0.2, detail: blocks(9, 5) }); p.paint(curve([[24, 66], [22, 34], [32, 10], [48, 0], [64, 10], [74, 34], [72, 66]]), N, { tone: 0.1, detail: blocks(8, 5) }); visage(p, 48, 34, 2, 0.5); scaffold(p, 70, 92, 14, 70); man(p, 74, 37, 0.7, N, { skin: M, left: [-6, -17], look: -0.8 });
    p.paint(flat(0, 66, SIZE, 30), N, { tone: 0.1, detail: blocks(13, 6) }); man(p, 76, 94, 1.75, N, { skin: M, band: C, look: -0.8, left: [-5, -12], right: [6, -20] }); p.paint(limb(87, 60, 0.8, 88, 53, 0.8), L, { tone: 0.8 }).paint(flat(84, 49, 8, 5), L, { tone: 1 }); king(p, 30, 95, 1.8, { hair: INK.silver, look: 0.7, gold: 2, pose: 'fold' }); lady(p, 50, 96, 1.6, K, { crown: true, hair: INK.silver, look: 0.6 });
    return p;
  },
  // 돌을 나르는 코끼리와 아이
  khQuarry() {
    const p = daylight(); ridge(p, F, 34, 14, 9, -0.6); for (const [x, y, w, h, t] of [[0, 62, 26, 34, 0], [18, 62, 22, 24, 0.3], [76, 60, 24, 30, 0.1]]) p.paint(flat(x, y - h, w, h), N, { tone: t, detail: blocks(10, 7) }); field(p, 58, INK.sand, -0.1); for (const [x, y] of [[14, 60], [82, 58]]) man(p, x, y, 0.8, C, { skin: M, right: [6, -19], look: 0.7 });
    waves(p, V, 60, 0.2); p.paint(curve([[0, 72], [60, 70], [97, 74], [97, 97], [0, 97]]), INK.sand, { tone: 0.1, detail: (x, y) => (cloud(x, y * 2, 7, 2) - 0.5) * 1.6 }); p.paint(flat(68, 64, 26, 3), O, { tone: 0.6 }).paint(flat(74, 56, 13, 8), N, { tone: 0.6, detail: blocks(13, 8) }); man(p, 92, 66, 0.9, C, { cap: 'straw', skin: M, left: [-4, -16] });
    elephant(p, 44, 88, 1.6, { cloth: K }); man(p, 54, 54, 0.95, K, { sit: true, skin: U, cap: 'knot', look: 0.6, right: [5, -17] }); p.paint(limb(24, 74, 0.6, 14, 86, 0.6), L, { tone: 0.8 }).paint(flat(-2, 82, 18, 11), N, { tone: 0.5, detail: blocks(18, 11) }); for (const [x, y] of [[-1, 94], [6, 94], [13, 94]]) p.paint(ellipse(x, y, 2.4, 2.4), L, { tone: 0.4 }); man(p, 84, 95, 1.6, N, { skin: M, band: C, look: -0.8, left: [-6, -13] });
    return p;
  },
  // 저녁 빛을 받은 얼굴
  khDusk() {
    const p = dusk(); sun(p, 82, 36, 9); for (const [i, x] of span(-2, 100, 11).entries()) giant(p, x, 58, 26, { tone: -1.2, w: 1.8, seed: i + 9 }); spire(p, 10, 58, 18, 40, { tone: -0.9, face: true }); p.paint(curve([[14, 74], [12, 34], [24, 8], [42, -2], [60, 8], [72, 34], [70, 74]]), N, { tone: -0.3, detail: blocks(9, 6) }); visage(p, 42, 36, 2.5, 0.4, INK.adobe);
    p.paint(flat(0, 70, SIZE, 26), N, { tone: -0.7, detail: blocks(13, 6) }); man(p, 68, 94, 1.75, C, { skin: U, hair: INK.silver, drape: C, beard: W, look: -0.6, left: [-5, -15] }); oil(p, 58, 67, 1.1); glow(p, 58, 62, 9); person(p, 86, 95, 1.7, INK.night, { hat: INK.night, skin: INK.pale, look: -0.8, pose: 'fold' }); p.paint(ellipse(86, 55.6, 9.4, 2.3), INK.night, { tone: 0.8 }); fern(p, 8, 94, 1, -0.2); fern(p, 20, 97, 0.9, 0);
    return p;
  },
};
