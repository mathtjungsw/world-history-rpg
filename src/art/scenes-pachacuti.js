import { INK } from './palette.js';
import { crouch, kneeler, person, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, ridge, starry, waves } from './scene-parts.js';
import { field, sun } from './scenes-hellas.js';
import { bristle, dusk, gloom } from './scenes-suleiman.js';
import { dust, smoke, stones, tears } from './scenes-timur.js';

// 파차쿠티 편의 배경. 샘가의 거울, 퓨마의 가죽, 흙으로 빚은 도시와 산, 황금 띠를 두른 방, 들꽃의 노래는 사르미엔토와 베탄소스, 시에사의 책에 나오는 장면이다.
// 맞물린 돌담과 사다리꼴 문, 계단밭, 풀을 꼬아 만든 다리, 야마는 지금도 볼 수 있는 모습을 참고했고, 나머지는 게임용 각색이다.

const T = INK.tan, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, H = INK.hair, Y = INK.yellow, F = INK.leaf, N = INK.stone, Q = INK.inca, K = INK.chanca;
const mod = (n, by) => ((n % by) + by) % by;
export const twist = (x, y) => (Math.floor(y * 1.3 + x * 0.5 + 60) % 3 === 0 ? -1 : 0.2);
export const day = () => new Pixels().paint(FULL, INK.far, { tone: 0.9, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 5) - 0.5) * 1.3 });
export const moon = (p, x, y, r) => p.paint(ellipse(x, y, r, r), C, { tone: 2 });

// ---- 산과 땅

// 눈 덮인 높은 봉우리
export function peaks(p, y, list = [[16, 26, 20], [44, 34, 24], [76, 28, 22]], tone = 0.2) {
  for (const [x, h, w] of list) {
    p.paint(shape([[x - w, y], [x - w * 0.42, y - h * 0.62], [x, y - h], [x + w * 0.38, y - h * 0.56], [x + w, y]], { round: 0.5 }), INK.far, { tone, detail: (a, b) => (cloud(a * 1.3 + b * 0.5, b, 6, 8) - 0.5) * 1.8 - (a - x) / w * 0.9 });
    p.paint(shape([[x - w * 0.42, y - h * 0.62], [x, y - h], [x + w * 0.38, y - h * 0.56], [x + w * 0.2, y - h * 0.5], [x + w * 0.08, y - h * 0.6], [x - w * 0.06, y - h * 0.44], [x - w * 0.2, y - h * 0.58]], { round: 0.3 }), W, { tone: tone + 0.6, detail: (a) => -(a - x) / w });
  }
}
// 산비탈의 계단밭. 돌담 사이마다 옥수수가 자란다
function terraces(p, base, height, seed, tone = 0, step = 5) {
  const top = (x) => base - cloud(x, seed * 7, 32, seed) * height - 3;
  p.paint({ box: FULL.box, at: (x, y) => (y > top(x) ? [0, 0, 1] : null) }, F, { tone, detail: (x, y) => { const v = mod(y - top(x), step); return v < 1.6 ? 1.6 - v * 0.3 : v > step - 0.8 ? -1.2 : (cloud(x * 2, y, 3, seed) - 0.5) * 1.2; } });
  for (let x = 2; x < SIZE; x += 3) for (let y = top(x) + step; y < base + 20; y += step) if (noise(x, Math.floor(y), seed) > 0.72) p.paint(ellipse(x, y - 1.6, 0.7, 1.3), Y, { tone: tone + 0.8, edge: false });
}
const puna = (p, top, tone = 0) => field(p, top, INK.bamboo, tone);
export const grass = (p, xs, y, h, ink = INK.bamboo) => { for (const [i, x] of xs.entries()) for (const k of [-1.6, -0.6, 0.5, 1.6]) p.paint(limb(x + k * 0.5, y, 0.45, x + k * 2 + (i % 2), y - h + Math.abs(k) * 1.4, 0.25), ink, { tone: 0.7 + k * 0.1 }); };

// ---- 돌담과 집

// 크기가 다른 돌을 빈틈없이 맞물린 담
const fitted = (size = 1) => (x, y) => {
  const [a, b] = [x / size, (y + Math.sin(x * 0.3) * 0.7) / size];
  const row = Math.floor(b / 7); const wide = row % 3 === 1 ? 11 : 8;
  const [u, v] = [mod(a + row * 5 + Math.sin(b * 0.6 + row) * 0.8, wide), mod(b, 7)];
  return u < 0.7 || v < 0.7 ? -1.7 : 0.7 - Math.abs(u - wide / 2) / wide * 1.2 - v * 0.09 + (cloud(x, y, 4, 4) - 0.5) * 0.5;
};
const masonry = (p, x, y, w, h, { tone = 0, size = 1, ink = N } = {}) => p.paint(shape([[x + h * 0.05, y], [x + w - h * 0.05, y], [x + w, y + h], [x, y + h]], { round: 0 }), ink, { tone, detail: fitted(size) });
// 위가 좁은 사다리꼴 창과 문
const niche = (p, x, y, w, h, ink = B, tone = 0.4) => p.paint(shape([[x - w * 0.7, y - 1.2], [x + w * 0.7, y - 1.2], [x + w * 0.76, y], [x - w * 0.76, y]], { round: 0 }), N, { tone: 1.2 }).paint(shape([[x - w * 0.36, y], [x + w * 0.36, y], [x + w * 0.5, y + h], [x - w * 0.5, y + h]], { round: 0 }), ink, { tone });
const straw = (p, x, y, half, h, tone = 0) => p.paint(shape([[x - half, y + h], [x - half * 0.6, y], [x + half * 0.6, y], [x + half, y + h]], { round: 0.4 }), INK.bamboo, { tone: tone + 0.2, detail: (a, b) => (Math.floor(a * 1.2 + Math.sin(b * 0.5) * 2 + 60) % 4 === 0 ? -1 : 0.2) }).paint(limb(x - half * 0.6, y + 0.4, 1.1, x + half * 0.6, y + 0.4, 1.1), INK.bamboo, { tone: tone + 0.8 });
function house(p, x, y, s, { tone = 0, lit = false } = {}) {
  masonry(p, x - 10 * s, y - 11 * s, 20 * s, 11 * s, { tone: tone + 0.1, size: s * 0.6 });
  straw(p, x, y - 21 * s, 13 * s, 11.4 * s, tone);
  niche(p, x, y - 7.6 * s, 5 * s, 7.6 * s, lit ? INK.dawn : B, lit ? 1.6 : 0.3);
}
// 돌방 안. (gx, gy)가 가장 밝다. gold면 황금 띠를 두른다
function room(gx, gy, { low = 58, glow = 32, tone = 0, gold = false, niches = [14, 34, 62, 82], night = false, floor = INK.adobe } = {}) {
  const p = new Pixels(); const near = (x, y, k = 1) => 1.2 - Math.hypot(x - gx, (y - gy) * k) / glow + tone; const wall = fitted(1.3);
  p.paint(flat(0, 0, SIZE, low), N, { tone: -0.4, detail: (x, y) => near(x, y) + wall(x, y) * 0.8 });
  for (const x of niches) niche(p, x, 22, 9, 17, night ? INK.night : B, night ? 0.6 : 0.2 + near(x, 28) * 0.2);
  for (let x = 3; x < SIZE; x += 9) p.paint(limb(x, -2, 1.1, x + 2, 9, 1.1), L, { tone: near(x, 4) * 0.5 });
  if (gold) p.paint(flat(0, 11, SIZE, 7), G, { tone: 0.9, detail: (x, y) => near(x, y) * 0.5 + (Math.floor(x) % 9 === 0 ? -1.2 : 0.1) }).paint(limb(0, 11, 0.5, SIZE, 11, 0.5), G, { tone: 2 });
  p.paint(flat(0, low, SIZE, SIZE - low), floor, { tone: -0.9, detail: (x, y) => near(x, y, 0.8) + (cloud(x * 0.6, y * 2, 8, 6) - 0.5) * 0.9 });
  return p;
}
export const checker = (x, y, sx = 4, sy = 3) => ((Math.floor(x / sx) + Math.floor(y / sy)) % 2 ? 1.6 : -0.4);
export const mat = (p, x, y, w, h, ink = R) => p.paint(shape([[x - w * 0.86, y], [x + w * 0.86, y], [x + w, y + h], [x - w, y + h]], { round: 0 }), ink, { tone: 0.2, detail: (a, b) => (b - y < 1.4 || y + h - b < 1.4 ? 1.8 : checker(a, b)) });
// 태양의 얼굴
function sunFace(p, x, y, r) {
  for (let k = 0; k < 16; k += 1) { const a = (k / 16) * Math.PI * 2; const far = r * (k % 2 ? 1.45 : 1.75); p.paint(shape([[x + Math.cos(a - 0.14) * r * 0.9, y + Math.sin(a - 0.14) * r * 0.9], [x + Math.cos(a) * far, y + Math.sin(a) * far], [x + Math.cos(a + 0.14) * r * 0.9, y + Math.sin(a + 0.14) * r * 0.9]], { round: 0.2 }), G, { tone: 1.1 }); }
  p.paint(ellipse(x, y, r, r), G, { tone: 1.2 }).paint(ellipse(x, y, r * 0.8, r * 0.8), G, { tone: 1.6 });
  for (const side of [-1, 1]) p.paint(ellipse(x + side * r * 0.3, y - r * 0.16, r * 0.13, r * 0.1), L, { tone: -0.6, edge: false });
  p.paint(limb(x, y - r * 0.1, r * 0.06, x, y + r * 0.16, r * 0.09), G, { tone: 0 }).paint(limb(x - r * 0.28, y + r * 0.4, r * 0.06, x + r * 0.28, y + r * 0.4, r * 0.06), L, { tone: 0, edge: false });
}

// ---- 사람

const uncu = (x, y, s, ink) => (p) => { for (let r = 0; r < 4; r += 1) for (let k = -2; k < 2; k += 1) if ((r + k + 8) % 2) p.paint(shape([[x + (k + 0.1) * 1.9 * s, y + (-13.8 + r * 2.1) * s], [x + (k + 0.9) * 1.9 * s, y + (-13.8 + r * 2.1) * s], [x + (k + 0.9) * 1.9 * s, y + (-12.2 + r * 2.1) * s], [x + (k + 0.1) * 1.9 * s, y + (-12.2 + r * 2.1) * s]], { round: 0 }), ink, { tone: 0.8, edge: false }); };
const bandOf = (x, y, s, ink) => (p) => { for (const dy of [-13.4, -8]) p.paint(limb(x - 3.4 * s, y + dy * s, 0.55 * s, x + 3.4 * s, y + dy * s, 0.55 * s), ink, { tone: 0.8, edge: false }); };
// 머리에 쓴 것. llautu 이마 끈과 금판, royal 왕의 붉은 술, cane 엮은 투구, chanka 땋은 머리, sling 돌팔매 끈, wool 털실 모자, peak 높은 모자
function cap(p, x, y, s, kind, ink, back) {
  const at = (a, b) => [x + a * s, y + b * s];
  const strip = (b, tint, r = 0.62) => p.paint(limb(...at(-3.9, b), r * s, ...at(3.9, b), r * s), tint, { tone: 0.9 });
  const plume = (a, tint, turn) => p.paint(ellipse(...at(a, -28), 0.9 * s, 2.9 * s, turn), tint, { tone: 0.8 });
  if (kind === 'chanka') for (const side of [-1, 1]) for (const k of [0, 1.3]) p.paint(limb(...at(side * (3.4 + k * 0.4), -22.6), 0.7 * s, ...at(side * (4.2 + k), -13.4 + k), 0.5 * s), H, { tone: 0.7, detail: twist });
  if (kind === 'llautu' || kind === 'royal') { for (const [a, tint, turn] of [[-1.7, W, -16], [0, B, 0], [1.7, W, 16]]) plume(a, tint, turn); strip(-22.6, ink); if (!back) p.paint(shape([at(-1.4, -26), at(1.4, -26), at(1.7, -22.6), at(-1.7, -22.6)], { round: 0.2 }), G, { tone: 1.3 }); }
  if (kind === 'royal' && !back) p.paint(shape([at(-2.2, -22.8), at(2.2, -22.8), at(2.1, -21.3), at(-2.1, -21.3)], { round: 0.1 }), R, { tone: 0.8 });
  if (kind === 'cane') p.paint(curve([at(-4.2, -21.8), at(-4.1, -25), at(0, -28), at(4.1, -25), at(4.2, -21.8), at(0, -22.8)]), INK.bamboo, { tone: 0.4, detail: (a, b) => ((Math.floor(a) + Math.floor(b)) % 2 ? -0.7 : 0.4) }).paint(ellipse(...at(0, -28.2), 2.4 * s, 1.1 * s), ink, { tone: 0.8 });
  if (kind === 'chanka' || kind === 'cane') strip(-22.4, ink);
  if (kind === 'chanka' && !back) for (const side of [-1, 1]) p.paint(limb(...at(side * 1.2, -18.8), 0.2 * s, ...at(side * 2.8, -19), 0.2 * s), R, { tone: 1, edge: false });
  if (kind === 'sling') { strip(-22.8, C, 0.5); strip(-23.8, ink, 0.5); p.paint(limb(...at(3.8, -23), 0.4 * s, ...at(5.8, -18), 0.3 * s), C, { tone: 0.6 }); }
  if (kind === 'wool') p.paint(curve([at(-4.2, -18.4), at(-4.5, -24), at(-2, -27.4), at(0, -28), at(2, -27.4), at(4.5, -24), at(4.2, -18.4), at(3, -21.8), at(0, -22.8), at(-3, -21.8)]), ink, { tone: 0.5, detail: (a, b) => (Math.floor(b * 1.2) % 3 === 0 ? 1.6 : 0) }).paint(ellipse(...at(0, -28.6), 1.1 * s, 1 * s), W, { tone: 0.8 });
  if (kind === 'peak') p.paint(shape([at(-4.3, -21.8), at(-2.6, -31), at(2.6, -31), at(4.3, -21.8), at(0, -23)], { round: 0.7 }), ink, { tone: 0.5, detail: (a, b) => (Math.floor(b * 1.1) % 3 === 0 ? 1.7 : 0) });
  if ((kind === 'llautu' || kind === 'royal') && !back) for (const side of [-1, 1]) p.paint(ellipse(...at(side * 3.6, -18.7), 0.95 * s, 1.05 * s), G, { tone: 1.2 });
}
// 안데스 사람. on 머리에 쓴 것, band 그 색, check 바둑판무늬 옷, trim 옷의 띠
function folk(p, x, y, s, ink = Q, { on = null, band = null, check = null, trim = null, beard = null, long = 0.3, hair = H, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, ink, { skin: T, hat: hair, robe: false, legs: T, boots: L, ...(!more.back && (check || trim) ? { wear: check ? uncu(x, y + dy, s, check) : bandOf(x, y + dy, s, trim) } : {}), ...more });
  if (on) cap(p, x, y + dy, s, on, band ?? ink, more.back);
  if (beard && !more.back) bristle(p, x, y + dy, s, beard, long);
}
const lord = (p, x, y, s, ink = Q, more = {}) => folk(p, x, y, s, ink, { on: 'llautu', check: C, ...more });
const chanka = (p, x, y, s, more = {}) => folk(p, x, y, s, K, { on: 'chanka', trim: W, ...more });
// 길게 땋은 머리에 어깨덮개를 두른 여인
function lady(p, x, y, s, ink, { shawl = W, hair = H, cloth = null, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, ink, { skin: T, hat: hair, robe: true, boots: L, look: 0.6, wear: (q) => q.paint(curve([[x - 3.8 * s, y + dy - 16.2 * s], [x, y + dy - 17 * s], [x + 3.8 * s, y + dy - 16.2 * s], [x + 3.6 * s, y + dy - 11.6 * s], [x, y + dy - 12.6 * s], [x - 3.6 * s, y + dy - 11.6 * s]]), shawl, { tone: 0.5 }).paint(ellipse(x, y + dy - 14 * s, 0.8 * s, 0.8 * s), G, { tone: 1.3 }), ...more });
  for (const side of [-1, 1]) p.paint(limb(x + side * 3.5 * s, y + dy - 22 * s, 1 * s, x + side * 4.3 * s, y + dy - 10.4 * s, 0.6 * s), hair, { tone: 0.6, detail: twist });
  if (cloth) p.paint(curve([[x - 3.8 * s, y + dy - 23.4 * s], [x - 2 * s, y + dy - 26.8 * s], [x + 2 * s, y + dy - 26.8 * s], [x + 3.8 * s, y + dy - 23.4 * s], [x, y + dy - 24.8 * s]]), cloth, { tone: 0.7 });
}
// 퓨마의 가죽을 쓴 파차쿠티
function pelt(p, x, y, s) {
  const at = (a, b) => [x + a * s, y + b * s];
  for (const side of [-1, 1]) p.paint(ellipse(...at(side * 3.4, -28.6), 1.5 * s, 1.6 * s), INK.ginger, { tone: 0.5 }).paint(ellipse(...at(side * 3.4, -28.4), 0.7 * s, 0.8 * s), INK.jujube, { tone: 0.2, edge: false });
  p.paint(curve([at(-4.7, -21.8), at(-4.7, -26), at(-2.6, -29), at(2.6, -29), at(4.7, -26), at(4.7, -21.8), at(2.4, -23.2), at(0, -22.6), at(-2.4, -23.2)]), INK.ginger, { tone: 0.6 });
  p.paint(ellipse(...at(0, -24.4), 1.9 * s, 1.5 * s), C, { tone: 0.7 }).paint(ellipse(...at(0, -25.3), 0.8 * s, 0.6 * s), B, { tone: 0.2, edge: false });
  for (const side of [-1, 1]) p.paint(ellipse(...at(side * 2.3, -26.4), 0.7 * s, 0.5 * s), Y, { tone: 1.6, edge: false }).paint(ellipse(...at(side * 2.2, -26.4), 0.25 * s, 0.45 * s), B, { tone: -1, edge: false });
}
function hero(p, x, y, s, { puma = false, royal = false, cloak = true, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0;
  if (cloak && !more.back && !more.sit) p.paint(curve([[x - 3.4 * s, y - 16.6 * s], [x - 7 * s, y - 8 * s], [x - 6.4 * s, y - 2 * s], [x + 6.4 * s, y - 2 * s], [x + 7 * s, y - 8 * s], [x + 3.4 * s, y - 16.6 * s]]), puma ? INK.ginger : R, { tone: puma ? 0 : -0.4 });
  folk(p, x, y, s, Q, { on: puma ? null : royal ? 'royal' : 'llautu', check: C, ...more });
  if (puma) pelt(p, x, y + dy, s);
  if (!more.back && !more.pose && !more.left) p.paint(ellipse(x, y + dy - 13.4 * s, 1.5 * s, 1.5 * s), G, { tone: 1.3 }).paint(ellipse(x, y + dy - 13.4 * s, 0.9 * s, 0.9 * s), W, { tone: 1.2, edge: false });
}
const father = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.crown, { on: 'royal', check: Y, hair: INK.silver, ...more });
const keeper = (p, x, y, s, more = {}) => folk(p, x, y, s, INK.night, { on: 'llautu', band: R, trim: R, hair: INK.silver, beard: null, look: 0.8, robe: true, ...more });
const priest = (p, x, y, s, more = {}) => { const dy = more.sit ? 6.4 * s : 0; for (let k = -3; k <= 3; k += 1) p.paint(limb(x + k * 0.8 * s, y + dy - 25 * s, 0.5 * s, x + k * 1.9 * s, y + dy - (31 - Math.abs(k) * 0.9) * s, 0.3 * s), G, { tone: 1.2 }); folk(p, x, y, s, W, { on: 'llautu', band: W, trim: G, hair: INK.silver, robe: true, ...more }); };
const crowd = (p, xs, y, s, inks, more = {}) => xs.forEach((x, i) => folk(p, x, y + (i % 2) * 1.6 * s, s, inks[i % inks.length], { on: ['llautu', 'sling', null, 'cane'][i % 4], trim: i % 2 ? C : null, ...more }));
// 돌을 메워 든 창병의 줄
const host = (p, xs, y, s, ink, on, more = {}) => xs.forEach((x, i) => { p.paint(limb(x + 5 * s, y, 0.45 * s, x + 5 * s, y - 32 * s, 0.4 * s), L, { tone: 0.6 }).paint(shape([[x + 5 * s, y - 37 * s], [x + 6.3 * s, y - 33.6 * s], [x + 5 * s, y - 31 * s], [x + 3.7 * s, y - 33.6 * s]], { round: 0.7 }), G, { tone: 0.8 }); folk(p, x, y + (i % 2) * s, s, ink, { on, trim: W, right: [5, -11], ...more }); });

// ---- 물건과 짐승

// 목이 곧고 귀가 긴 야마
function llama(p, x, y, s, { coat = C, side = 1, load = null, tone = 0.3 } = {}) {
  const at = (a, b) => [x + side * a * s, y + b * s];
  for (const [a, t] of [[-4.6, -0.8], [3.4, -0.8], [-6, 0], [4.8, 0]]) p.paint(limb(...at(a, -7), 1.3 * s, ...at(a, -1), 0.8 * s), coat, { tone: tone + t }).paint(ellipse(...at(a + 0.3, -0.4), 1.1 * s, 0.7 * s), B, { tone: 0.4 });
  const wool = (a, b) => (cloud(a * 2.2, b * 2.2, 3, 6) - 0.5) * 1.8;
  p.paint(ellipse(...at(-7.6, -10.6), 2 * s, 1.4 * s), coat, { tone: tone + 0.2, detail: wool }).paint(ellipse(...at(-0.6, -9.6), 7.6 * s, 4.4 * s), coat, { tone, detail: wool });
  p.paint(limb(...at(5, -11), 2.6 * s, ...at(7.4, -20), 1.7 * s), coat, { tone: tone + 0.2, detail: wool });
  for (const a of [6.2, 7.8]) p.paint(shape([at(a - 0.5, -22), at(a - 0.2, -26), at(a + 0.8, -22)], { round: 0.4 }), coat, { tone: tone + 0.3 });
  p.paint(curve([at(5.8, -20.4), at(6.4, -23), at(8.6, -23), at(11.6, -20.8), at(11.4, -19.2), at(8.4, -18.6)]), coat, { tone: tone + 0.5 }).paint(ellipse(...at(8.4, -21.4), 0.5 * s, 0.6 * s), B, { tone: -1, edge: false }).paint(ellipse(...at(11.2, -20.2), 0.4 * s, 0.4 * s), B, { tone: 0, edge: false });
  p.paint(limb(...at(4.6, -13.6), 0.6 * s, ...at(8, -14.4), 0.6 * s), R, { tone: 0.9 });
  if (load) p.paint(curve([at(-4.6, -13), at(-3.6, -16), at(2, -16), at(3, -13), at(2.6, -8), at(-4.4, -8)]), load, { tone: 0.5, detail: (a, b) => (Math.floor(a * 1.4) % 4 === 0 ? 1.4 : 0) });
}
export const pot = (p, x, y, s, ink = INK.ginger) => p.paint(curve([[x - 1.4 * s, y], [x - 5 * s, y - 5 * s], [x - 3.6 * s, y - 9 * s], [x - 1.6 * s, y - 10.4 * s], [x - 2.6 * s, y - 14 * s], [x + 2.6 * s, y - 14 * s], [x + 1.6 * s, y - 10.4 * s], [x + 3.6 * s, y - 9 * s], [x + 5 * s, y - 5 * s], [x + 1.4 * s, y]]), ink, { tone: 0.4, detail: (a, b) => { const v = (b - y) / s; return v > -8 && v < -4 ? (Math.abs(mod((a - x) / s, 3) - 1.5) * 2 - 8 > v ? 1.8 : -1) : 0; } });
const kero = (p, x, y, s, ink = G) => p.paint(shape([[x - 2 * s, y - 5.6 * s], [x + 2 * s, y - 5.6 * s], [x + 1.4 * s, y], [x - 1.4 * s, y]], { round: 0.7 }), ink, { tone: 0.9 });
const mace = (p, x, y, s, turn = 0) => { const [a, b] = [x + turn * 12 * s, y - 14 * s]; p.paint(limb(x, y, 0.5 * s, a, b, 0.5 * s), L, { tone: 0.6 }); for (let k = 0; k < 6; k += 1) { const t = k * Math.PI / 3; p.paint(limb(a, b, 1 * s, a + Math.cos(t) * 2.8 * s, b + Math.sin(t) * 2.8 * s, 0.3 * s), G, { tone: 1 }); } };
const axe = (p, x, y, s, side = 1) => p.paint(limb(x, y, 0.5 * s, x + side * 3 * s, y - 15 * s, 0.5 * s), L, { tone: 0.7 }).paint(curve([[x + side * 2.6 * s, y - 15.4 * s], [x + side * 7.4 * s, y - 17 * s], [x + side * 7.8 * s, y - 12 * s], [x + side * 6.4 * s, y - 9.6 * s], [x + side * 2 * s, y - 12 * s]]), G, { tone: 1.1 });
// 네 사람이 메는 왕의 가마
function litter(p, x, y, s) {
  p.paint(limb(x - 23 * s, y - 11 * s, 0.9 * s, x + 23 * s, y - 11 * s, 0.9 * s), L, { tone: 0.8 });
  p.paint(shape([[x - 9 * s, y - 17 * s], [x + 9 * s, y - 17 * s], [x + 8 * s, y - 9 * s], [x - 8 * s, y - 9 * s]], { round: 0.2 }), G, { tone: 0.9, detail: (a, b) => checker(a, b, 3, 3) * 0.6 - 0.4 });
  for (const side of [-1, 1]) p.paint(limb(x + side * 8.6 * s, y - 16 * s, 0.6 * s, x + side * 8.6 * s, y - 41 * s, 0.6 * s), G, { tone: 1 });
  p.paint(curve([[x - 11 * s, y - 39 * s], [x - 6 * s, y - 45 * s], [x + 6 * s, y - 45 * s], [x + 11 * s, y - 39 * s]]), R, { tone: 0.5 }); for (let k = -5; k <= 5; k += 1) p.paint(ellipse(x + k * 2 * s, y - 38.4 * s, 0.8 * s, 1.8 * s), [Y, F, W][Math.abs(k) % 3], { tone: 0.8 });
}
// 매듭 끈. (x, y)에서 오른쪽으로 w만큼 뻗은 굵은 끈에 매달린다
const quipu = (p, x, y, w, h, s = 1, slope = 0) => {
  const inks = [R, Y, W, F, INK.water, B, INK.crown]; const n = Math.round(w / (2.4 * s));
  for (let k = 0; k <= n; k += 1) { const [a, b] = [x + (w * k) / n, y + slope * (k / n)]; const end = b + h * (0.7 + noise(k, 3, 5) * 0.3); const tint = inks[k % inks.length]; p.paint(limb(a, b, 0.42 * s, a + (noise(k, 4, 5) - 0.5) * 2 * s, end, 0.36 * s), tint, { tone: 0.8 }); for (let q = 0.25; q < 0.95; q += 0.24) if (noise(k, q * 100, 7) > 0.3) p.paint(ellipse(a + (noise(k, 4, 5) - 0.5) * 2 * s * q, b + (end - b) * q, 0.95 * s, 0.8 * s), tint, { tone: 1.2 }); }
  p.paint(limb(x - 1, y, 0.9 * s, x + w + 1, y + slope, 0.9 * s), C, { tone: 0.9, detail: twist });
};
const flower = (p, x, y, s, ink = R) => { p.paint(limb(x, y, 0.4 * s, x + 0.6 * s, y - 7 * s, 0.35 * s), F, { tone: 0.7 }).paint(ellipse(x - 1.6 * s, y - 3 * s, 0.7 * s, 1.8 * s, -40), F, { tone: 0.8 }); for (const k of [-1, 1, 0]) p.paint(curve([[x + (0.6 + k * 0.8) * s, y - 6.4 * s], [x + (0.6 + k * 1.9) * s, y - 9 * s], [x + (0.6 + k * 2) * s, y - 11.6 * s], [x + (0.6 + k * 0.6) * s, y - 9.4 * s]]), ink, { tone: 0.9 + k * 0.2 }); };
const reedBoat = (p, x, y, s) => p.paint(curve([[x - 23 * s, y - 10 * s], [x - 17 * s, y - 4 * s], [x, y - 2 * s], [x + 17 * s, y - 4 * s], [x + 23 * s, y - 10 * s], [x + 20 * s, y - 1 * s], [x + 10 * s, y + 3 * s], [x - 10 * s, y + 3 * s], [x - 20 * s, y - 1 * s]]), INK.bamboo, { tone: 0.3, detail: (a) => (mod(Math.floor((a - x) / s), 6) === 0 ? -1.4 : 0.2) });
export const water = (p, top, bottom, tone = 0) => p.paint(flat(0, top, SIZE, bottom - top), INK.water, { tone, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 2.4 });

export const PACHACUTI = {
  // 키푸를 펼쳐 보이는 노인과 아이들
  paQuipu() {
    const p = room(46, 60, { glow: 38, tone: 0.1, night: true });
    quipu(p, 8, 14, 80, 24, 1.1); mat(p, 46, 68, 40, 22, R);
    keeper(p, 36, 80, 1.8, { sit: true, left: [-4, -11], right: [7, -13] }); quipu(p, 28, 71, 24, 14, 0.9, -5);
    for (const [x, y, ink] of [[72, 78, INK.water], [86, 90, F], [66, 95, Y]]) folk(p, x, y - 8, 1.15, ink, { sit: true, look: -0.8, trim: W });
    fire(p, 12, 92, 0.7); pot(p, 90, 70, 0.8);
    return p;
  },
  // 아버지의 궁 안, 잔을 든 우르코와 떨어져 선 쿠시
  paCourt() {
    const p = room(38, 40, { glow: 44, tone: 0.2, gold: true, niches: [10, 84] }); sunFace(p, 62, 30, 6);
    p.paint(flat(20, 58, 36, 8), N, { tone: 0.6, detail: fitted(0.7) }); mat(p, 38, 56, 17, 6, INK.crown);
    father(p, 38, 60, 1.5, { sit: true, look: -0.6 }); lord(p, 17, 78, 1.55, INK.panaka, { right: [6, -19], look: 0.8 }); kero(p, 26.6, 48, 1.1);
    lady(p, 58, 74, 1.4, INK.crown, { shawl: W, look: -0.5 }); hero(p, 82, 90, 1.7, { cloak: false, look: -0.8, pose: 'hip' });
    for (const x of [30, 44]) pot(p, x, 88, 0.9); folk(p, 6, 92, 1.4, F, { on: 'llautu', back: true });
    return p;
  },
  // 우스코빌카의 상을 메고 산길을 넘는 찬카
  paStatue() {
    const p = dusk(); sun(p, 70, 24, 7); peaks(p, 52, [[14, 28, 20], [48, 20, 22], [90, 26, 18]], -0.7); ridge(p, L, 60, 12, 5, -0.6); field(p, 60, INK.bamboo, -0.7);
    host(p, [6, 16, 76, 87], 70, 0.95, K, 'chanka');
    for (const y of [0, 4]) p.paint(limb(12, 60 + y, 1.2, 84, 60 + y, 1.2), L, { tone: 0.7 }); p.paint(flat(34, 56, 28, 6), L, { tone: 0.6 });
    p.paint(curve([[37, 56], [36, 36], [40, 26], [48, 23], [56, 26], [60, 36], [59, 56]]), N, { tone: 0.5, detail: (x, y) => (cloud(x, y, 4, 5) - 0.5) * 1.6 }).paint(limb(37, 31, 2, 59, 31, 2), K, { tone: 0.9 });
    for (const x of [43, 53]) p.paint(ellipse(x, 38, 3, 2.6), W, { tone: 0.6 }).paint(ellipse(x, 38, 1.3, 1.5), B, { tone: 0 }); p.paint(flat(43, 47, 10, 3), R, { tone: 0.3 }); for (const k of [-2, -1, 0, 1, 2]) p.paint(ellipse(48 + k * 4.4, 20 + Math.abs(k), 1.6, 6, k * 16), k % 2 ? W : K, { tone: 0.8 });
    for (const x of [18, 32, 64, 78]) chanka(p, x, 92, 1.4, { left: [-3.6, -19.4], right: [3.6, -19.4], look: 0.6 });
    return p;
  },
  // 짐을 지고 도시를 떠나는 왕의 행렬과 언덕에 남은 아들
  paLeave() {
    const p = gloom(); peaks(p, 46, [[20, 30, 22], [62, 24, 24], [92, 28, 16]], -0.5); terraces(p, 56, 14, 4, -0.8); field(p, 56, INK.adobe, -0.7);
    for (const [x, y, s] of [[10, 60, 0.7], [28, 57, 0.6], [44, 59, 0.66]]) house(p, x, y, s, { tone: -0.8 });
    litter(p, 62, 76, 0.85); father(p, 62, 57, 0.95, { sit: true, look: 0.8 }); for (const x of [45, 79]) folk(p, x, 76, 0.95, F, { on: 'cane', left: [-2, -18], right: [3, -18], look: 0.8 });
    llama(p, 90, 82, 0.9, { load: R }); lady(p, 38, 82, 1.15, INK.crown, { shawl: C, look: -0.9, cloth: W });
    hero(p, 14, 93, 1.65, { cloak: true, back: true });
    return p;
  },
  // 텅 빈 광장의 네 젊은이
  paEmpty() {
    const p = starry(); moon(p, 72, 16, 7); peaks(p, 44, undefined, -1); field(p, 58, INK.adobe, -1);
    masonry(p, -2, 34, 40, 26, { tone: -0.9 }); masonry(p, 60, 36, 40, 24, { tone: -0.9 }); for (const x of [10, 26, 74, 88]) niche(p, x, 42, 6, 12, B, 0); straw(p, 16, 22, 24, 13, -1); straw(p, 82, 25, 22, 12, -1);
    p.paint(ellipse(48, 82, 40, 13), INK.adobe, { tone: 0, edge: false, detail: (x, y) => 0.7 - Math.hypot(x - 48, (y - 82) * 2.4) / 30 });
    fire(p, 48, 84, 0.9); hero(p, 48, 72, 1.4, { cloak: true }); lord(p, 22, 84, 1.45, INK.night, { look: 0.8 }); lord(p, 75, 84, 1.45, INK.water, { hair: INK.iron, look: -0.8 }); folk(p, 62, 97, 1.4, INK.adobe, { on: 'cane', back: true });
    return p;
  },
  // 수수르푸키오 샘 위에 나타난 빛나는 이와 거울
  paMirror() {
    const p = dusk(); p.paint(FULL, INK.dawn, { tone: 0.6, edge: false, detail: (x, y) => 1.6 - Math.hypot(x - 60, y - 26) / 26 }); ridge(p, F, 58, 12, 6, -0.6); field(p, 58, F, -0.7);
    for (let k = 0; k < 22; k += 1) { const a = (k / 22) * Math.PI * 2; p.paint(shape([[60 + Math.cos(a - 0.05) * 18, 28 + Math.sin(a - 0.05) * 18], [60 + Math.cos(a) * (k % 2 ? 33 : 26), 28 + Math.sin(a) * (k % 2 ? 33 : 26)], [60 + Math.cos(a + 0.05) * 18, 28 + Math.sin(a + 0.05) * 18]], { round: 0 }), Y, { tone: 2, edge: false }); }
    person(p, 60, 52, 1.5, W, { skin: Y, hat: INK.ginger, robe: true, boots: Y, left: [-7, -12], right: [5, -8], look: -0.6, tone: 1 }); cap(p, 60, 52, 1.5, 'llautu', Y);
    for (let k = 0; k < 10; k += 1) { const a = k * Math.PI / 5; p.paint(limb(47 + Math.cos(a) * 5, 34 + Math.sin(a) * 5, 0.9, 47 + Math.cos(a) * 8, 34 + Math.sin(a) * 8, 0.4), G, { tone: 1.4 }); } p.paint(ellipse(47, 34, 5.6, 5.6), G, { tone: 1.4 }).paint(ellipse(47, 34, 4, 4), INK.water, { tone: 1.8 }).line(W, 4, 45, 36, 49, 32, 1.2);
    p.paint(ellipse(62, 78, 32, 12), N, { tone: 0, detail: fitted(0.6) }).paint(ellipse(62, 77, 27, 9), INK.water, { tone: 0.6, detail: (x, y) => (cloud(x * 0.6, y * 3, 6, 5) - 0.5) * 2 }); for (let k = 0; k < 9; k += 1) p.dot(Y, 4, 56 + noise(k, 1, 4) * 10, 71 + k * 1.4, 4, 0.7);
    kneeler(p, 20, 90, 1.8, Q, { side: 1, skin: T, hat: H }); p.paint(limb(19, 57.4, 1, 28, 57, 1), R, { tone: 0.9 }); grass(p, [6, 38, 88], 94, 10, F);
    return p;
  },
  // 퓨마의 가죽을 쓰고 광장에 선 왕자, 구덩이를 파는 사람들
  paPuma() {
    const p = day(); peaks(p, 44); terraces(p, 52, 12, 7, -0.1); field(p, 54, INK.adobe, -0.1); for (const [x, y, s] of [[8, 58, 0.8], [88, 58, 0.8], [72, 54, 0.6]]) house(p, x, y, s);
    p.paint(ellipse(20, 80, 17, 6), L, { tone: -0.6 }).paint(ellipse(20, 81.4, 14, 4), B, { tone: 0.2 }); for (const x of [10, 16, 22, 29]) p.paint(shape([[x - 1.2, 84], [x, 74], [x + 1.2, 84]], { round: 0.5 }), L, { tone: 0.8 });
    folk(p, 9, 74, 1.1, F, { on: 'sling', left: [2, -9], right: [6, -8], look: 0.8 }); p.paint(limb(13, 62, 0.6, 22, 78, 0.6), L, { tone: 0.8 }); folk(p, 32, 72, 1.05, INK.adobe, { on: null, look: -0.8 });
    hero(p, 54, 90, 2.05, { puma: true, right: [7, -19] }); axe(p, 68, 56, 1.3); lady(p, 80, 92, 1.5, R, { shawl: INK.night, cloth: R, look: -0.6, pose: 'hip' }); stones(p, 90, 94, 8, 5, 3);
    return p;
  },
  // 들에 흩어진 바위들이 방패를 든 사람처럼 서 있다
  paStones() {
    const p = dusk(); sun(p, 22, 24, 8); peaks(p, 50, [[30, 22, 22], [74, 30, 24]], -0.4); puna(p, 54, -0.4);
    for (const [x, y, s] of [[12, 72, 0.9], [34, 66, 0.7], [58, 70, 0.85], [88, 74, 1.05], [74, 62, 0.6]]) {
      p.paint(curve([[x - 7 * s, y], [x - 7 * s, y - 14 * s], [x - 4 * s, y - 19 * s], [x - 4 * s, y - 26 * s], [x, y - 29 * s], [x + 4 * s, y - 26 * s], [x + 4 * s, y - 19 * s], [x + 7 * s, y - 14 * s], [x + 7 * s, y]]), N, { tone: 0.1, detail: (a, b) => (cloud(a, b, 4, 6) - 0.5) * 2.2 });
      p.paint(shape([[x - 6 * s, y - 13 * s], [x + 1.4 * s, y - 13 * s], [x + 1.4 * s, y - 4 * s], [x - 6 * s, y - 4 * s]], { round: 0.3 }), N, { tone: 0.6 }); for (const a of [-1.5, 1.5]) p.paint(ellipse(x + a * s, y - 23.6 * s, 0.7 * s, 0.6 * s), N, { tone: -2, edge: false }); p.paint(limb(x + 6 * s, y, 0.8 * s, x + 7.4 * s, y - 30 * s, 0.6 * s), N, { tone: -0.2 });
    }
    priest(p, 32, 92, 1.65, { look: 0.8, right: [8, -13] }); hero(p, 62, 93, 1.7, { puma: true, look: -0.8 }); grass(p, [8, 48, 80, 92], 94, 8);
    return p;
  },
  // 바닥에 펼친 전리품 앞에서 고개를 돌리는 왕
  paSpoils() {
    const p = room(50, 56, { glow: 42, tone: 0.1 }); mat(p, 50, 74, 38, 17, K);
    for (const [x, y] of [[26, 82], [40, 86], [60, 82]]) p.paint(ellipse(x, y, 6, 2.4), [W, R, K][x % 3], { tone: 0.6, detail: twist }); mace(p, 44, 84, 0.9, 1); mace(p, 72, 88, 0.8, -1); for (const [x, t] of [[30, -24], [35, 10], [66, 30]]) p.paint(ellipse(x, 78, 1.6, 6, t), W, { tone: 0.8 });
    father(p, 24, 70, 1.65, { look: -0.8, right: [8, -14] }); lord(p, 44, 66, 1.4, INK.panaka, { pose: 'hip', look: 0.7 }); hero(p, 78, 84, 1.8, { puma: true, look: -0.8 }); folk(p, 92, 94, 1.45, INK.adobe, { on: 'cane', look: -0.8 });
    return p;
  },
  // 이추팜파 들에서 마주 선 심부름꾼과 파차쿠티
  paEnvoy() {
    const p = day(); peaks(p, 46, [[10, 24, 18], [38, 30, 22], [70, 34, 26]]); puna(p, 50, 0.1);
    host(p, [70, 78, 86, 94], 62, 0.72, K, 'chanka'); host(p, [2, 10, 18, 26], 62, 0.72, Q, 'cane'); dust(p, [[84, 65, 9], [12, 65, 9]]);
    chanka(p, 68, 90, 1.85, { look: -0.8, left: [-7.4, -13], trim: W }); p.paint(limb(80, 92, 0.9, 82, 48, 0.9), L, { tone: 0.8 }); for (const k of [0, 1, 2]) p.paint(ellipse(82, 50 + k * 4, 3, 1.6), k % 2 ? W : K, { tone: 0.8 });
    hero(p, 28, 92, 1.95, { puma: true, look: 0.8, right: [7.6, -10] }); axe(p, 42, 82, 1.2); grass(p, [8, 50, 90], 94, 9);
    return p;
  },
  // 싸움이 끝난 들판에서 땋은 머리를 자르는 사람들
  paBraids() {
    const p = gloom(); peaks(p, 46, [[24, 26, 22], [70, 32, 24]], -0.6); puna(p, 50, -0.6); smoke(p, 84, 52, 0.7); smoke(p, 12, 54, 0.5);
    for (const [x, y] of [[8, 62], [90, 64]]) p.paint(limb(x, y, 0.7, x + 3, y - 22, 0.6), L, { tone: 0.4 }).paint(curve([[x + 3, y - 21], [x + 11, y - 20], [x + 9, y - 15], [x + 2, y - 14]]), K, { tone: 0.2 });
    kneeler(p, 58, 80, 1.5, K, { side: -1, skin: T, hat: H }); crouch(p, 76, 92, 1.35, INK.adobe, { side: -1, skin: T }); kneeler(p, 90, 82, 1.2, K, { side: -1, skin: T, hat: H });
    folk(p, 71, 74, 1.4, Q, { on: 'cane', left: [-6, -13], look: -0.8 }); p.paint(shape([[62, 54], [57, 52], [60, 57]], { round: 0.3 }), B, { tone: 1.4 });
    for (const [x, y] of [[46, 88], [52, 92], [62, 94], [42, 93]]) p.paint(limb(x, y, 1, x + 7, y + 1.4, 0.6), H, { tone: 0.8, detail: twist }).paint(ellipse(x + 7.4, y + 1.4, 1, 0.9), K, { tone: 1 });
    hero(p, 24, 90, 1.85, { puma: true, look: 0.8, right: [8, -9] });
    return p;
  },
  // 황금 태양상 앞에서 붉은 술을 받는 파차쿠티
  paFringe() {
    const p = room(48, 32, { glow: 44, tone: 0.4, gold: true, niches: [10, 86] });
    for (let k = 0; k < 20; k += 1) { const a = k * Math.PI / 10; p.paint(shape([[48 + Math.cos(a - 0.06) * 14, 32 + Math.sin(a - 0.06) * 14], [48 + Math.cos(a) * 30, 32 + Math.sin(a) * 27], [48 + Math.cos(a + 0.06) * 14, 32 + Math.sin(a + 0.06) * 14]], { round: 0 }), Y, { tone: 1.4, edge: false }); } sunFace(p, 48, 32, 13);
    priest(p, 26, 80, 1.75, { look: 0.8, left: [3, -17], right: [9, -18] }); p.paint(shape([[37, 46], [47, 46], [46, 50], [38, 50]], { round: 0.1 }), R, { tone: 1, detail: (x) => (Math.floor(x) % 2 ? -0.8 : 0.5) }).paint(limb(36, 46, 0.9, 48, 46, 0.9), G, { tone: 1.4 });
    kneeler(p, 54, 86, 1.9, Q, { side: -1, skin: T, hat: H }); lord(p, 80, 82, 1.6, INK.water, { look: -0.8, pose: 'fold' }); crowd(p, [6, 92], 95, 1.3, [F, INK.crown], { back: true });
    for (const x of [16, 72]) flame(p, x, 62, 0.5);
    return p;
  },
  // 흙으로 빚은 쿠스코의 모형을 둘러싼 왕과 석수들
  paClayCity() {
    const p = day(); peaks(p, 40, [[14, 22, 18], [80, 26, 22]]); terraces(p, 50, 12, 3, 0); field(p, 52, INK.adobe, 0);
    masonry(p, 58, 32, 42, 24, { tone: 0.2 }); for (const x of [68, 82]) niche(p, x, 40, 6, 13); folk(p, 90, 33, 0.8, INK.adobe, { on: 'sling', left: [-3, -5], right: [3, -5] });
    p.paint(shape([[20, 64], [76, 64], [88, 88], [8, 88]], { round: 0 }), INK.adobe, { tone: 0.6, detail: (x, y) => (cloud(x, y, 5, 4) - 0.5) }).paint(flat(8, 88, 80, 4), INK.adobe, { tone: -0.6 });
    for (let r = 0; r < 4; r += 1) for (let k = 0; k < 9; k += 1) { if ((k === 4 && r > 0 && r < 3) || noise(k, r, 3) < 0.12) continue; const [x, y] = [48 + (k - 4) * (6 + r * 0.7), 69 + r * 5]; p.paint(flat(x - 2, y - 2.4, 4, 2.6), N, { tone: 0.4 }).paint(shape([[x - 2.6, y - 2.2], [x, y - 4.6], [x + 2.6, y - 2.2]], { round: 0.2 }), INK.bamboo, { tone: 0.6 }); }
    p.paint(limb(12, 84, 0.8, 78, 68, 0.6), INK.water, { tone: 1 }).paint(limb(18, 88, 0.8, 80, 78, 0.6), INK.water, { tone: 1 });
    hero(p, 22, 74, 1.55, { royal: true, look: 0.8, right: [8, -9] }); folk(p, 80, 78, 1.5, N, { on: 'sling', hair: INK.iron, look: -0.8, left: [-8, -8] });
    return p;
  },
  // 어두운 방에 돌아앉은 늙은 아버지와 문밖에 선 아들
  paSilence() {
    const p = room(24, 58, { glow: 32, tone: -0.2, night: true, niches: [12, 32] });
    p.paint(shape([[60, 16], [84, 16], [88, 70], [56, 70]], { round: 0 }), INK.night, { tone: 0.6 }); for (let k = 0; k < 7; k += 1) p.dot(C, 3, 62 + noise(k, 1, 3) * 20, 20 + noise(k, 2, 3) * 18, 1, 1);
    hero(p, 72, 74, 1.7, { royal: true, look: -0.7 }); lady(p, 90, 86, 1.55, INK.crown, { shawl: C, hair: INK.iron, cloth: W, look: -0.7, pose: 'fold' });
    mat(p, 24, 74, 20, 12, INK.crown); father(p, 22, 76, 1.65, { sit: true, back: true }); lord(p, 46, 84, 1.6, INK.water, { look: -0.8, left: [-7.6, -9] }); fire(p, 7, 88, 0.55);
    return p;
  },
  // 잔칫상 위로 날아드는 항아리
  paPotter() {
    const p = dusk(); peaks(p, 46, [[22, 24, 20], [66, 30, 24]], -0.3); field(p, 52, INK.adobe, -0.3); for (const [x, y] of [[8, 58], [88, 57]]) house(p, x, y, 0.85, { lit: true, tone: -0.2 });
    mat(p, 40, 68, 34, 15, F); hero(p, 32, 66, 1.6, { royal: true, sit: true, look: 0.8, left: [-6, -13], right: [5, -20] }); lady(p, 14, 70, 1.35, Q, { shawl: Y, sit: true });
    folk(p, 52, 70, 1.35, INK.sinchi, { on: 'sling', sit: true, hair: INK.iron, look: 0.8, pose: 'open' }); for (const x of [26, 40, 48]) kero(p, x, 86, 1); p.paint(ellipse(34, 85, 5, 2), Y, { tone: 0.8 });
    folk(p, 82, 92, 1.7, INK.jujube, { look: -0.8, left: [-5.6, -21], right: [-1, -23], stride: 1.6 });
    p.place(1, 0, 0); pot(p, 56, 38, 1.1, INK.ginger); for (const [x, y] of [[66, 36], [69, 40], [72, 44]]) p.line(W, 3, x, y, x + 6, y + 4, 1); p.line(C, 2, 60, 28, 65, 26, 1.4);
    return p;
  },
  // 깊은 골짜기에 걸린 풀다리를 건너는 군대
  paBridge() {
    const p = day(); peaks(p, 38, [[48, 32, 24], [20, 20, 18], [80, 22, 18]]);
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 60, 14], [48 + side * 40, 24], [48 + side * 34, 44], [48 + side * 36, 62], [48 + side * 22, 96], [48 + side * 60, 100]]), INK.rock, { tone: side < 0 ? 0.3 : -0.2, detail: (x, y) => (cloud(x * 1.4, y * 0.6, 8, 5) - 0.5) * 2.6 });
    water(p, 84, 96, 0.4); for (const side of [-1, 1]) p.paint(curve([[48 + side * 60, 70], [48 + side * 30, 78], [48 + side * 16, 97], [48 + side * 60, 100]]), INK.rock, { tone: -0.3, detail: (x, y) => (cloud(x * 1.4, y * 0.6, 8, 7) - 0.5) * 2.4 });
    const deck = (x) => 50 + 13 * (1 - ((x - 48) / 40) ** 2); const rail = (x) => 34 + 15 * (1 - ((x - 48) / 40) ** 2);
    for (let x = 10; x < 86; x += 2) p.line(INK.bamboo, 1, x, rail(x) - 2, x + 1, deck(x) - 2, 0.6);
    for (const [i, x] of [18, 32, 62, 76].entries()) folk(p, x, deck(x) + 0.6, 0.95, i % 2 ? K : Q, { on: i % 2 ? 'chanka' : 'cane', look: 0.8, trim: W, left: [-6, -13], right: [6, -13] }); hero(p, 47, deck(47) + 0.6, 1.15, { royal: true, look: 0.8, left: [-6, -12], right: [6, -12] });
    for (let x = 8; x < 88; x += 2) p.paint(limb(x, deck(x), 1.2, x + 2, deck(x + 2), 1.2), INK.bamboo, { tone: 0.6, detail: twist }).paint(limb(x, rail(x) + 3, 0.8, x + 2, rail(x + 2) + 3, 0.8), INK.bamboo, { tone: 0.8, detail: twist }); for (let x = 12; x < 86; x += 6) p.line(INK.bamboo, 2, x, rail(x) + 3, x + 2, deck(x), 0.7);
    for (const x of [7, 89]) masonry(p, x - 7, 36, 14, 18, { tone: 0.4, size: 0.7 });
    return p;
  },
  // 바위에서 내려온 굶주린 식구들에게 먹을 것을 나누는 사람들
  paRock() {
    const p = gloom(); p.paint(curve([[42, 62], [48, 34], [58, 14], [76, 4], [92, 10], [104, 34], [104, 64]]), INK.rock, { tone: 0, detail: (x, y) => (cloud(x * 1.4, y * 0.7, 9, 8) - 0.5) * 2.6 }); for (const [x, y, r] of [[66, 34, 4], [82, 26, 3.4], [86, 46, 4.6]]) p.paint(curve([[x - r, y + r], [x - r * 0.8, y - r * 0.6], [x, y - r * 1.1], [x + r * 0.9, y - r * 0.5], [x + r, y + r]]), B, { tone: -0.2, contrast: 0.4 });
    ridge(p, F, 58, 10, 4, -0.7); puna(p, 58, -0.3); [[60, 54], [70, 58], [79, 60]].forEach(([x, y], i) => folk(p, x, y, 0.6, INK.soras, { on: 'wool', look: -0.8 }));
    lady(p, 24, 84, 1.7, Q, { shawl: Y, look: 0.8, right: [7.4, -8], left: [3, -9] }); p.paint(curve([[29, 68], [43, 68], [40, 75], [32, 75]]), INK.ginger, { tone: 0.6 }); for (const x of [32, 36, 40]) p.paint(ellipse(x, 67, 1.6, 2.6, (x - 36) * 6), Y, { tone: 0.9 });
    folk(p, 50, 88, 1.15, INK.soras, { on: 'wool', look: -0.8, left: [-4, -12], right: [-1, -12] }); p.paint(ellipse(47, 75, 1.5, 3, 20), Y, { tone: 1 }); folk(p, 72, 92, 1.65, C, { on: 'wool', band: INK.soras, hair: INK.silver, look: -0.8, beard: INK.silver }); lady(p, 89, 94, 1.5, INK.soras, { shawl: C, look: -0.8 });
    pot(p, 10, 94, 1.1); llama(p, 8, 70, 0.75, { load: Y });
    return p;
  },
  // 황금 띠를 두른 태양의 집에서 금그릇을 나르는 여사제들
  paGold() {
    const p = room(48, 40, { glow: 54, tone: 0.5, gold: true, niches: [10, 26, 70, 86] }); for (const x of [10, 26, 70, 86]) { p.paint(ellipse(x, 30, 3.4, 4.4), G, { tone: 1.3 }); p.paint(ellipse(x, 24.6, 1.8, 2), G, { tone: 1.6 }); }
    sunFace(p, 48, 30, 9);
    p.paint(flat(26, 54, 44, 6), G, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0.2) }); [32, 48, 64].forEach((x, i) => { p.paint(curve([[x - 6, 55], [x - 5, 46], [x, 41], [x + 5, 46], [x + 6, 55]]), [R, Y, INK.water][i], { tone: 0.6, detail: (a, b) => checker(a, b, 2, 2) }); p.paint(ellipse(x, 42, 3.4, 3.8), G, { tone: 1.4 }); });
    lady(p, 22, 86, 1.75, W, { shawl: Y, look: 0.8, left: [2, -11], right: [6, -11] }); pot(p, 29, 70, 0.8, INK.adobe); lady(p, 76, 86, 1.65, W, { shawl: R, look: -0.8, left: [-6, -11], right: [-2, -11] }); pot(p, 69, 70, 0.8, G); hero(p, 49, 92, 1.75, { royal: true, look: -0.8 });
    return p;
  },
  // 호숫가 왕좌에서 큰소리치는 추치 카팍
  paColla() {
    const p = day(); peaks(p, 38, [[18, 20, 20], [52, 26, 24], [84, 20, 20]]); water(p, 38, 52, 0.5); puna(p, 50, 0.2); for (const [x, y, s, c] of [[10, 60, 0.7, C], [84, 60, 0.75, INK.ginger], [94, 66, 0.8, C], [22, 58, 0.6, INK.ginger]]) llama(p, x, y, s, { coat: c });
    masonry(p, 28, 60, 40, 14, { tone: 0.3 }); mat(p, 48, 56, 18, 5, INK.colla); folk(p, 48, 60, 1.9, INK.colla, { on: 'peak', trim: W, sit: true, hair: INK.iron, look: 0.6, right: [7, -19], beard: null }); kero(p, 61.4, 34, 1.4, INK.silver);
    host(p, [12, 26], 84, 1.15, INK.colla, 'peak'); kneeler(p, 78, 92, 1.7, W, { side: -1, skin: T, hat: H }); p.paint(limb(72, 60, 1, 81, 59, 1), Q, { tone: 0.9 });
    return p;
  },
  // 갈대배를 타고 티티카카의 섬으로
  paLake() {
    const p = dusk(); sun(p, 50, 34, 8); peaks(p, 44, [[10, 20, 20], [86, 24, 20]], -0.2); waves(p, INK.water, 43, 0.4);
    p.paint(curve([[52, 46], [60, 36], [72, 33], [84, 37], [94, 46], [74, 49]]), F, { tone: -0.2, detail: (x, y) => (mod(y, 4) < 1 ? 1.2 : (cloud(x, y, 4, 3) - 0.5) * 1.6) }); house(p, 72, 41, 0.5, { lit: true });
    for (let i = 0; i < 20; i += 1) p.dot(INK.dawn, 4, 50 + (noise(i, 3, 9) - 0.5) * (8 + i), 48 + i * 2.2, 4, 0.8);
    folk(p, 24, 80, 1.45, INK.adobe, { on: 'wool', band: INK.colla, look: 0.8, left: [2, -14], right: [7, -10] }); hero(p, 50, 79, 1.7, { royal: true, look: 0.8 }); priest(p, 71, 79, 1.4, { look: 0.4, pose: 'open' }); reedBoat(p, 48, 84, 1.7); p.paint(limb(24, 50, 0.7, 38, 94, 0.7), L, { tone: 0.8 });
    for (const x of [4, 9, 90]) p.paint(limb(x, 96, 0.6, x + 2, 74, 0.4), INK.bamboo, { tone: 0.6 });
    return p;
  },
  // 산길을 이어 달리는 차스키
  paChasqui() {
    const p = day(); peaks(p, 44, [[24, 30, 22], [66, 36, 26], [94, 24, 16]]); terraces(p, 58, 18, 6, 0); ridge(p, INK.bamboo, 68, 10, 3, 0);
    p.paint(curve([[0, 88], [24, 80], [52, 82], [74, 70], [96, 66], [96, 74], [78, 80], [56, 94], [24, 92], [0, 98]]), INK.sand, { tone: 0.4, detail: (x, y) => (Math.floor(x + y * 2) % 9 === 0 ? -0.9 : 0.1) });
    house(p, 82, 66, 0.9); folk(p, 72, 74, 1.05, W, { on: null, look: -0.8, left: [-7, -14] });
    // 뿔고둥과 키푸를 들고 달리는 사람
    const [x, y, s] = [32, 88, 2]; folk(p, x, y, s, W, { look: 0.8, left: [-7, -10], right: [7.6, -14], check: B, stride: 2.1 }); for (const side of [-1, 1]) p.paint(ellipse(x + side * 4.4, y - 55, 2, 6, side * 18), W, { tone: 1 }); p.paint(limb(x - 8, y - 45, 1.2, x + 8, y - 45, 1.2), Q, { tone: 0.9 });
    p.paint(curve([[44, 60], [50, 54], [56, 58], [54, 64], [47, 65]]), C, { tone: 0.8 }).paint(ellipse(54, 60, 1.6, 2.6), INK.jujube, { tone: 0.8 }); quipu(p, 12, 67, 8, 10, 0.7); dust(p, [[10, 90, 6], [18, 92, 5]], 0.4);
    return p;
  },
  // 금은을 쌓아 놓고 뽐내는 카팍 유팡키, 그늘에서 기다리는 사람
  paTreasure() {
    const p = dusk(); sun(p, 82, 22, 6); peaks(p, 48, [[22, 28, 24], [62, 24, 22]], -0.4); field(p, 54, INK.adobe, -0.3); masonry(p, -4, 30, 26, 40, { tone: -0.8 }); niche(p, 9, 38, 11, 32, B, -0.2);
    folk(p, 9, 74, 1.25, INK.night, { on: 'cane', look: 0.8, pose: 'fold' }); llama(p, 84, 72, 1.05, { side: -1, load: G }); llama(p, 68, 66, 0.8, { side: -1, load: Y });
    for (const [x, y, k] of [[38, 90, 0], [46, 93, 1], [62, 92, 0], [70, 94, 1], [54, 95, 0]]) k ? pot(p, x, y, 0.8, G) : kero(p, x, y, 1.6, x === 62 ? INK.silver : G); for (let i = 0; i < 16; i += 1) p.paint(ellipse(34 + noise(i, 1, 6) * 42, 92 + noise(i, 2, 6) * 3, 2, 1.2), i % 3 ? G : INK.silver, { tone: 1.2 });
    lord(p, 46, 82, 1.85, Y, { check: R, look: 0.7, left: [-8, -16], right: [8, -17] }); sunFace(p, 62, 50, 3.6); folk(p, 92, 94, 1.4, Q, { on: 'cane', look: -0.8 });
    return p;
  },
  // 흙으로 빚은 산과 골짜기 앞에 앉은 왕, 짐을 지고 떠나는 사람들
  paClayHills() {
    const p = room(44, 50, { glow: 42, tone: 0.1, niches: [12, 30] }); p.paint(shape([[56, 12], [92, 12], [96, 58], [52, 58]], { round: 0 }), INK.far, { tone: 1.6 }); p.paint(shape([[53, 58], [58, 38], [70, 30], [82, 36], [95, 58]], { round: 0.2 }), F, { tone: 0.2, detail: (x, y) => (mod(y, 4) < 1 ? 1 : -0.2) });
    [[60, 57], [68, 55], [77, 57], [87, 55]].forEach(([x, y], i) => { folk(p, x, y, 0.62, [INK.soras, INK.sinchi, INK.colla, INK.soras][i], { on: ['wool', null, 'peak', 'wool'][i], back: true }); p.paint(ellipse(x, y - 10, 2.6, 2.8), [R, Y, W, F][i], { tone: 0.4 }); });
    p.paint(shape([[12, 74], [84, 74], [92, 90], [4, 90]], { round: 0 }), INK.adobe, { tone: 0.3 }).paint(flat(4, 90, 88, 4), INK.adobe, { tone: -0.7 });
    p.paint(limb(12, 82.6, 0.9, 50, 82, 0.9), INK.water, { tone: 1.2 }).paint(limb(50, 82, 0.9, 88, 82, 0.9), INK.water, { tone: 1.2 });
    for (const [x, y, h] of [[20, 80, 9], [32, 78, 13], [46, 81, 8], [60, 79, 14], [74, 81, 10], [26, 87, 8], [40, 88, 10], [54, 88, 7], [68, 88, 9], [82, 88, 7]]) p.paint(shape([[x - h * 0.8, y], [x - 1, y - h], [x + 1.4, y - h * 0.9], [x + h * 0.8, y]], { round: 0.7 }), INK.adobe, { tone: 0.7, detail: (a, b) => (cloud(a, b, 3, 6) - 0.5) * 1.6 }).paint(ellipse(x, y - h + 0.8, 1.6, 1), W, { tone: 0.8 });
    hero(p, 24, 70, 1.6, { royal: true, look: 0.8, right: [8, -9] }); keeper(p, 44, 71, 1.4, { look: -0.8, pose: 'fold' });
    return p;
  },
  // 달밤, 다듬던 돌을 두고 달아나는 코야의 석수들
  paMasons() {
    const p = starry(); moon(p, 24, 16, 6); peaks(p, 46, undefined, -1); terraces(p, 60, 20, 5, -1.1); field(p, 60, INK.adobe, -1);
    for (let k = 0; k < 4; k += 1) masonry(p, -2 + k * 13, 40 - (k % 2) * 3, 12.4, 28 + (k % 2) * 3, { tone: -0.3, size: 1.6 }); p.paint(shape([[8, 74], [34, 72], [38, 90], [4, 92]], { round: 0.4 }), N, { tone: 0.1, detail: (x, y) => (cloud(x, y, 4, 4) - 0.5) * 1.6 }); for (const y of [92, 95]) p.paint(limb(2, y, 1.2, 42, y - 1, 1.2), L, { tone: 0.4 }); p.paint(ellipse(28, 70, 4, 3), INK.iron, { tone: 0.8 });
    for (const [x, y, s, i] of [[76, 66, 0.8, 0], [90, 70, 0.85, 1]]) folk(p, x, y, s, INK.colla, { on: 'peak', back: true, stride: 1.6 });
    folk(p, 56, 86, 1.75, INK.colla, { on: 'peak', trim: W, look: 0.8, left: [-7, -9], right: [8, -14], stride: 1.8 }); folk(p, 82, 94, 1.6, INK.colla, { on: 'peak', trim: Y, look: -0.8, left: [-7.6, -11], stride: 1.6 });
    return p;
  },
  // 구름 위 산등성이의 별궁
  paMachu() {
    const p = day(); p.paint(curve([[40, 50], [48, 26], [56, 10], [63, 4], [70, 10], [76, 28], [88, 50]]), F, { tone: -0.2, detail: (x, y) => (cloud(x * 1.5, y * 0.7, 7, 6) - 0.5) * 2.4 }); peaks(p, 46, [[10, 18, 20], [94, 20, 14]]);
    dust(p, [[8, 50, 16], [34, 53, 15], [70, 52, 16], [94, 50, 14]], 1.8); terraces(p, 70, 16, 9, 0.3, 4.4);
    for (const [x, y, s] of [[36, 60, 0.56], [50, 57, 0.6], [64, 60, 0.6], [78, 63, 0.56]]) house(p, x, y, s);
    p.paint(curve([[0, 78], [20, 70], [44, 74], [96, 82], [96, 98], [0, 98]]), INK.bamboo, { tone: 0.2, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.8 }); masonry(p, -2, 86, 44, 12, { tone: 0.4 });
    hero(p, 60, 91, 1.65, { royal: true, look: 0.8, hair: INK.iron }); lady(p, 77, 92, 1.45, Q, { shawl: Y, hair: INK.iron, look: -0.4 }); folk(p, 18, 84, 1.4, N, { on: 'sling', hair: INK.iron, look: 0.8, right: [7, -13] }); llama(p, 40, 86, 0.75);
    return p;
  },
  // 태양의 집에서 처음 만난 두 형제
  paHeir() {
    const p = room(50, 40, { glow: 48, tone: 0.4, gold: true }); sunFace(p, 48, 28, 7); mat(p, 50, 72, 38, 18, R);
    lord(p, 38, 82, 1.75, F, { look: 0.8, right: [7.6, -14], check: W }); folk(p, 60, 82, 1.45, W, { on: 'llautu', band: R, trim: G, look: -0.8, left: [-7, -15] }); hero(p, 84, 90, 1.7, { royal: true, look: -0.8, hair: INK.iron }); lady(p, 14, 88, 1.55, Q, { shawl: W, look: 0.8, hair: INK.iron });
    return p;
  },
  // 자리에 누운 늙은 왕과 꽃을 든 손자
  paFlower() {
    const p = room(40, 58, { glow: 38, tone: 0.1, gold: true, night: true });
    p.paint(shape([[6, 68], [74, 68], [80, 88], [2, 88]], { round: 0.2 }), INK.ginger, { tone: 0.2, detail: (x, y) => (cloud(x * 2, y * 2, 4, 3) - 0.5) }); p.paint(ellipse(18, 70, 12, 6), W, { tone: 0.6 });
    sleeper(p, 18, 66, 7.4, { skin: T, hat: INK.silver, side: 1 }); p.paint(limb(12, 61, 1.1, 17, 59, 1.1), R, { tone: 1 });
    p.paint(curve([[24, 68], [40, 62], [66, 64], [78, 74], [80, 88], [22, 88]]), Q, { tone: 0.3, detail: (x, y) => checker(x, y, 6, 5) });
    folk(p, 46, 64, 1.55, W, { on: 'llautu', band: Q, trim: R, look: -0.8, pose: 'fold' }); tears(p, 46, 64, 1.55); lady(p, 66, 64, 1.4, INK.crown, { shawl: C, hair: INK.silver, look: -0.8 });
    folk(p, 34, 95, 1.25, Y, { look: -0.8, left: [-6, -14] }); flower(p, 26, 82, 1.4); [[88, 94, R], [82, 96, Y], [92, 90, R]].forEach(([x, y, c]) => flower(p, x, y, 1.2, c)); pot(p, 88, 97, 0.9);
    return p;
  },
  // 옛 담 곁에서 아이에게 끈을 건네는 노인
  paKnots() {
    const p = dusk(); sun(p, 76, 26, 7); peaks(p, 48, [[60, 26, 22], [90, 20, 16]], -0.2); field(p, 66, INK.sand, -0.2); masonry(p, -3, 16, 56, 56, { tone: 0.2, size: 1.9 }); masonry(p, 50, 30, 18, 40, { tone: -0.2, size: 1.7 });
    grass(p, [58, 74], 72, 5, F); keeper(p, 36, 92, 2, { right: [8.4, -12] }); folk(p, 66, 93, 1.45, INK.water, { trim: W, look: -0.8, left: [-6.6, -14], right: [-1, -14] }); quipu(p, 50, 67, 10, 15, 0.8, 2); llama(p, 86, 90, 1.1, { side: -1, load: R });
    flower(p, 8, 94, 1.3); flower(p, 14, 96, 1.1, Y);
    return p;
  },
};
