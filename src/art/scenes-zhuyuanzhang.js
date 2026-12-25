import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { banner, fire, flame, glitter, hut, ridge, ship, starry, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { field, paving, sun, wall } from './scenes-hellas.js';
import { bristle, dusk, gloom, mud } from './scenes-suleiman.js';
import { gate, rain, willow } from './scenes-tang.js';
import { goblet, paper, smoke, stones, tears } from './scenes-timur.js';

// 주원장 편의 배경. 무덤 땅을 빌린 봄, 지붕을 뜯은 밤, 벗어 둔 갑옷, 부서진 금 침대는 『명사』와 『황명본기』, 황릉비에 적힌 장면이다.
// 날개관과 둥근 용무늬 옷은 명나라 초상화를 참고했고, 나머지 모습은 게임용 각색이다.

const day = () => new Pixels().paint(FULL, INK.water, { tone: 0.5, detail: (x, y) => y / 30 + (cloud(x * 0.5, y * 2, 14, 5) - 0.5) * 1.3 });
const M = INK.ming, R = INK.rome, T = INK.tan, L = INK.leather, G = INK.bronze, B = INK.black, S = INK.steel, W = INK.snow, C = INK.cream, K = INK.chenhan, Z = INK.zhangwu;
export const planks = (x, y) => (Math.floor(x) % 9 === 0 ? -0.9 : (cloud(x * 0.4, y, 6, 3) - 0.5) * 0.8);
export const tiles = (x, y) => (Math.floor(x + (Math.floor(y / 3) % 2) * 2) % 4 === 0 || Math.floor(y) % 3 === 0 ? -1 : 0.3);
export const straw = (x, y) => (Math.floor(x * 1.2 + Math.sin(y * 0.5) * 2) % 4 === 0 ? -1 : 0.2);
export const moon = (p, x, y, r) => p.paint(ellipse(x, y, r, r), C, { tone: 2 });

// ---- 사람

// 황제의 관 뒤로 비치는 얇은 날개 한 쌍
const winged = (p, x, y, s) => { for (const side of [-1, 1]) p.paint(ellipse(x + side * 1.05 * s, y - 28.2 * s, 1.15 * s, 1.5 * s), B, { tone: 1.2 }); };

// 붉은 머릿수건. 뒤로 두 끝이 날린다.
const cloth = (p, x, y, s, side = -1, ink = M) => p.paint(curve([[x + side * 3 * s, y - 23.6 * s], [x + side * 7 * s, y - 23 * s], [x + side * 9.4 * s, y - 18.6 * s], [x + side * 6.6 * s, y - 19 * s], [x + side * 5.6 * s, y - 15.6 * s], [x + side * 3.4 * s, y - 20.6 * s]]), ink, { tone: 0.2 }).paint(limb(x - 3.7 * s, y - 22.4 * s, 0.95 * s, x + 3.7 * s, y - 22.4 * s, 0.95 * s), ink, { tone: 0.9 });
const red = (p, x, y, s, ink = L, { tail = -1, beard = null, long = 0.3, sash = M, ...more } = {}) => {
  person(p, x, y, s, ink, { hat: M, skin: T, robe: false, legs: INK.stone, ...more });
  if (more.back) return;
  const dy = more.sit ? 6.4 * s : 0;
  cloth(p, x, y + dy, s, tail, sash);
  if (beard) bristle(p, x, y + dy, s, beard, long);
};
// 큰 턱의 주원장. poor 해진 옷, monk 승려, red 홍건의 장수, king 노란 용포
function zhu(p, x, y, s, { stage = 'red', beard = true, ...more } = {}) {
  const dy = more.sit ? 6.4 * s : 0; const at = (a, b) => [x + a * s, y + dy + b * s];
  if (stage === 'poor') { person(p, x, y, s, INK.sand, { skin: T, hat: INK.hair, robe: false, legs: INK.stone, ...more }); if (!more.back) p.paint(shape([at(-2.8, -9.4), at(-0.8, -9.6), at(-0.8, -7.2), at(-2.8, -7)], { round: 0.1 }), L, { tone: 0.3 }).paint(shape([at(1.4, -14), at(3, -13.6), at(2.8, -12), at(1.2, -12.2)], { round: 0.1 }), INK.stone, { tone: 0.2 }); return; }
  if (stage === 'monk') { person(p, x, y, s, INK.stone, { skin: T, hat: T, ...more }); if (!more.back) p.paint(curve([at(-3.7, -21.6), at(-3.9, -24), at(-2.2, -26.2), at(0, -26.8), at(2.2, -26.2), at(3.9, -24), at(3.7, -21.6), at(0, -22.4)]), T, { tone: 0.7 }).paint(limb(...at(-3, -22), 0.5 * s, ...at(3, -22), 0.5 * s), T, { tone: 0.5, edge: false }); if (!more.back) p.paint(curve([at(-3.6, -16.4), at(-1.8, -17), at(4.2, -7), at(4.6, -3), at(2.4, -4)]), L, { tone: 0.5 }); return; }
  if (stage === 'king') {
    winged(p, x, y + dy, s);
    person(p, x, y, s, INK.yellow, { skin: T, hat: B, robe: true, ...more });
    p.paint(curve([at(-3.6, -23), at(-3.5, -26.4), at(-2, -28.4), at(2, -28.4), at(3.5, -26.4), at(3.6, -23)]), B, { tone: 0.9 }).paint(limb(...at(-3.2, -25.6), 0.26 * s, ...at(3.2, -25.6), 0.26 * s), G, { tone: 1, edge: false });
    p.paint(limb(...at(-3.6, -22.4), 0.4 * s, ...at(3.6, -22.4), 0.4 * s), G, { tone: 1 });
    if (!more.back) p.paint(ellipse(...at(0, -13.2), 2.2 * s, 2 * s), R, { tone: 0.6 }).paint(curve([at(-1.2, -12.4), at(-0.2, -14.4), at(1.2, -13.8), at(0.2, -13), at(1, -12)]), G, { tone: 1.2 });
  } else {
    if (!more.back && !more.sit) p.paint(curve([at(-3.4, -16.6), at(-7, -8), at(-6.6, -2), at(0, -3.4), at(6.6, -2), at(7, -8), at(3.4, -16.6)]), M, { tone: -0.5 });
    person(p, x, y, s, G, { skin: T, hat: M, robe: false, legs: INK.stone, ...more });
    if (!more.back) { cloth(p, x, y + dy, s, more.tail ?? -1); p.paint(limb(...at(-3, -11.6), 0.7 * s, ...at(3, -11.6), 0.7 * s), M, { tone: 0.8 }); }
  }
  if (more.back) return;
  p.paint(curve([at(-1.6, -17.8), at(1.6, -17.8), at(1.3, -15.8), at(0, -15), at(-1.3, -15.8)]), T, { tone: 0.8 });
  if (beard) bristle(p, x, y + dy + 1.2 * s, s, beard === true ? INK.hair : beard, stage === 'king' ? 0.5 : 0.1);
}
export const horned = (p, x, y, s, metal = S, plume = R) => p.paint(curve([[x - 1, y - 26 * s], [x - 5 * s, y - 27 * s], [x - 7 * s, y - 22 * s], [x - 3 * s, y - 23.6 * s]]), plume, { tone: 0.8 }).paint(curve([[x - 4.2 * s, y - 21.6 * s], [x - 3.4 * s, y - 25.4 * s], [x, y - 28 * s], [x + 3.4 * s, y - 25.4 * s], [x + 4.2 * s, y - 21.6 * s], [x, y - 23 * s]]), metal, { tone: 0.6 }).paint(limb(x - 4.6 * s, y - 21.8 * s, 0.6 * s, x + 4.6 * s, y - 21.8 * s, 0.6 * s), G, { tone: 0.8 });
// 투구 쓴 장수
export const captain = (p, x, y, s, ink = M, { metal = S, plume = R, beard = INK.hair, long = 0.2, cape = true, ...more } = {}) => {
  if (cape && !more.sit && !more.back) p.paint(curve([[x - 3.4 * s, y - 16.6 * s], [x - 7 * s, y - 8 * s], [x - 6.4 * s, y - 2 * s], [x + 6.4 * s, y - 2 * s], [x + 7 * s, y - 8 * s], [x + 3.4 * s, y - 16.6 * s]]), ink, { tone: -0.5 });
  person(p, x, y, s, metal, { hat: metal, skin: T, robe: false, legs: ink, ...more });
  const dy = more.sit ? 6.4 * s : 0; horned(p, x, y + dy, s, metal, plume);
  if (beard && !more.back) bristle(p, x, y + dy, s, beard, long);
};
// 양 날개를 단 검은 관의 벼슬아치
export const minister = (p, x, y, s, ink = M, { beard = null, long = 0.8, ...more } = {}) => {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, ink, { hat: B, robe: true, ...more });
  for (const side of [-1, 1]) p.paint(limb(x + side * 3.4 * s, y + dy - 22.6 * s, 0.6 * s, x + side * 8.6 * s, y + dy - 23.4 * s, 0.85 * s), B, { tone: 1 });
  p.paint(curve([[x - 2.6 * s, y + dy - 24 * s], [x - 2.4 * s, y + dy - 28 * s], [x + 2.4 * s, y + dy - 28 * s], [x + 2.6 * s, y + dy - 24 * s]]), B, { tone: 0.9 });
  if (!more.back) { p.paint(shape([[x - 2 * s, y + dy - 14.6 * s], [x + 2 * s, y + dy - 14.6 * s], [x + 2 * s, y + dy - 11.6 * s], [x - 2 * s, y + dy - 11.6 * s]], { round: 0 }), INK.water, { tone: 0.4 }); if (beard) bristle(p, x, y + dy, s, beard, long); }
};
// 두건을 쓴 선비. 유기는 밤빛 옷에 긴 구레나룻
export const scholar = (p, x, y, s, ink = INK.night, { beard = INK.hair, long = 1, cap = B, ...more } = {}) => {
  const dy = more.sit ? 6.4 * s : 0;
  person(p, x, y, s, ink, { hat: cap, robe: true, ...more });
  p.paint(curve([[x - 3.6 * s, y + dy - 22.4 * s], [x - 3.2 * s, y + dy - 28 * s], [x + 3.2 * s, y + dy - 28 * s], [x + 3.6 * s, y + dy - 22.4 * s]]), cap, { tone: 0.8 });
  if (beard && !more.back) bristle(p, x, y + dy, s, beard, long);
};
export const elder = (p, x, y, s, ink = INK.stone, more = {}) => { person(p, x, y, s, ink, { hat: INK.silver, skin: T, robe: true, ...more }); if (!more.back) bristle(p, x, y + (more.sit ? 6.4 * s : 0), s, INK.silver, 1); };
// 마씨. crown이면 봉황관을 쓴 황후
const ma = (p, x, y, s, { ink = M, crown = false, ...more } = {}) => {
  gown(p, x, y, s, ink, INK.hair, more);
  if (crown) { p.paint(curve([[x - 4.4 * s, y - 22 * s], [x - 5 * s, y - 27 * s], [x, y - 30 * s], [x + 5 * s, y - 27 * s], [x + 4.4 * s, y - 22 * s], [x, y - 24 * s]]), INK.water, { tone: 0.7 }); for (const dx of [-3.4, 0, 3.4]) p.paint(ellipse(x + dx * s, y - (dx ? 25.4 : 27) * s, 0.9 * s, 0.9 * s), dx ? G : R, { tone: 1.2 }); for (const side of [-1, 1]) p.paint(limb(x + side * 5 * s, y - 25 * s, 0.35 * s, x + side * 5.4 * s, y - 18 * s, 0.35 * s), W, { tone: 1 }); } else p.paint(ellipse(x + 0.6 * s, y - 26.4 * s, 2.4 * s, 1.9 * s), INK.hair, { tone: 0.6 }).paint(limb(x - 2.6 * s, y - 26 * s, 0.3 * s, x + 4 * s, y - 27 * s, 0.3 * s), G, { tone: 1.1 });
};

// ---- 집과 물건

// (x, y)에서 붉게 번지는 밤하늘
export const redNight = (x, y, wide) => { const p = new Pixels().paint(FULL, R, { tone: 0, detail: (a, b) => 1.6 - Math.hypot(a - x, b - y) / wide * 1.5 + (cloud(a * 0.5, b * 1.4, 10, 4) - 0.5) * 0.9 }); for (let i = 0; i < 26; i += 1) p.dot(W, 3, noise(i, 1, 8) * 96, noise(i, 2, 8) * 26, 1, 1); return p; };

// 등불이 비추는 나무 방. (gx, gy)가 가장 밝다. 위에 들보, 뒤에 살창
export function room(gx, gy, { ink = L, floor = L, low = 62, window = true, glow = 24 } = {}) {
  const p = new Pixels(); const near = (x, y, k = 1) => 1.5 - Math.hypot(x - gx, (y - gy) * k) / glow;
  p.paint(flat(0, 0, SIZE, low), ink, { tone: -0.5, detail: (x, y) => near(x, y) + (Math.floor(x) % 24 < 2 ? -0.9 : 0) });
  if (window) for (const x of [12, 66]) p.paint(flat(x, 14, 18, 22), C, { tone: 0.2, detail: (a, b) => (Math.floor(a - x) % 4 === 0 || Math.floor(b - 14) % 5 === 0 ? -2.2 : near(a, b) * 0.4) }).paint(limb(x - 1, 13, 1, x + 19, 13, 1), ink, { tone: 0.5 }).paint(limb(x - 1, 37, 1, x + 19, 37, 1), ink, { tone: 0.5 });
  p.paint(flat(0, 5, SIZE, 5), ink, { tone: -0.2, detail: (x, y) => near(x, y) * 0.6 });
  p.paint(flat(0, low, SIZE, SIZE - low), floor, { tone: -0.3, detail: (x, y) => near(x, y, 0.8) + (Math.floor(y + x * 0.02) % 8 === 0 ? -0.8 : 0) });
  return p;
}
// 붉은 기둥과 금빛 병풍의 궁궐
export function palace({ screen = true, rug = true } = {}) {
  const p = new Pixels(); p.paint(flat(0, 0, SIZE, 60), INK.sand, { tone: -0.5, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 30) / 46 });
  p.paint(flat(0, 0, SIZE, 10), INK.leaf, { tone: -0.2, detail: (x) => (Math.floor(x) % 12 < 2 ? 1.2 : Math.floor(x) % 6 === 0 ? -0.8 : 0) }).paint(limb(0, 10, 1, 96, 10, 1), G, { tone: 0.8 });
  if (screen) { p.paint(flat(24, 16, 48, 42), G, { tone: 0.5, detail: (x) => (Math.floor(x - 24) % 12 === 0 ? -1.3 : 0.1) }); p.paint(curve([[30, 44], [34, 32], [44, 34], [50, 24], [60, 26], [66, 20], [64, 30], [54, 32], [50, 42], [40, 40], [36, 50]]), INK.yellow, { tone: 1 }).paint(ellipse(64, 22, 3, 2.6), INK.yellow, { tone: 1.2 }).paint(ellipse(40, 23, 4, 4), R, { tone: 1 }); }
  p.paint(flat(0, 58, SIZE, 38), INK.stone, { tone: -0.2, detail: (x, y) => ((x + Math.floor((y - 58) / 7) * 5) % 14 < 1 || (y - 58) % 7 < 1 ? -0.9 : 0.1) });
  if (rug) p.paint(shape([[34, 58], [62, 58], [74, 96], [22, 96]], { round: 0 }), R, { tone: 0, detail: (x, y) => (Math.hypot((x % 10) - 5, (y % 9) - 4) < 1.6 ? 1.3 : 0) });
  for (const x of [8, 88]) p.paint(limb(x, 0, 4.4, x, 66, 4.4), R, { tone: 0.5 }).paint(flat(x - 6, 65, 12, 4), INK.stone, { tone: 0.6 });
  return p;
}
export const throne = (p, x, y, s) => p.paint(shape([[x - 9 * s, y], [x - 9 * s, y - 20 * s], [x - 6 * s, y - 26 * s], [x, y - 29 * s], [x + 6 * s, y - 26 * s], [x + 9 * s, y - 20 * s], [x + 9 * s, y]], { round: 0.15 }), G, { tone: 0.5, detail: (a, b) => (Math.floor(a + b) % 7 === 0 ? -1 : 0.2) }).paint(shape([[x - 6 * s, y - 4 * s], [x - 6 * s, y - 20 * s], [x, y - 24 * s], [x + 6 * s, y - 20 * s], [x + 6 * s, y - 4 * s]], { round: 0.1 }), R, { tone: 0.3 });
export const desk = (p, x, y, half, ink = L) => p.paint(flat(x - half, y, half * 2, 4, -0.3), ink, { tone: 0.7 }).paint(flat(x - half + 2, y + 4, 3, 10), ink, { tone: -0.4 }).paint(flat(x + half - 5, y + 4, 3, 10), ink, { tone: -0.4 });
export const bench = (p, x, y, half) => p.paint(flat(x - half, y, half * 2, 2.6), L, { tone: 0.7 }).paint(flat(x - half + 3, y + 2.6, 2, 6), L, { tone: -0.3 }).paint(flat(x + half - 5, y + 2.6, 2, 6), L, { tone: -0.3 });
export const taper = (p, x, y, s = 1) => p.paint(limb(x, y, 0.8 * s, x, y - 7 * s, 0.8 * s), INK.rome, { tone: 0.9 }).paint(ellipse(x, y - 10 * s, 1.5 * s, 2.8 * s), INK.dawn, { tone: 2.8 });
export const lantern = (p, x, y, s = 1) => p.paint(limb(x, y - 9 * s, 0.4 * s, x, y - 5 * s, 0.4 * s), L).paint(ellipse(x, y, 3.6 * s, 4.6 * s), R, { tone: 1, detail: (a) => (Math.floor(Math.abs(a - x)) % 2 ? 0.6 : -0.2) }).paint(ellipse(x, y, 1.6 * s, 2.6 * s), INK.dawn, { tone: 2.2, edge: false }).paint(limb(x - 2 * s, y + 5 * s, 0.6 * s, x + 2 * s, y + 5 * s, 0.6 * s), G, { tone: 0.8 });
export const redFlag = (p, x, y, h, s = 1, ink = M) => p.paint(limb(x, y, 0.7 * s, x, y + h, 0.7 * s), L, { tone: 0.6 }).paint(curve([[x + 0.6, y + 1], [x + 6 * s, y - 0.6 * s], [x + 12 * s, y + 2 * s], [x + 10 * s, y + 5 * s], [x + 12 * s, y + 8 * s], [x + 6 * s, y + 7 * s], [x + 0.6, y + 8 * s]], { round: 0.5 }), ink, { tone: 0.7 });
export const bowl = (p, x, y, s = 1, ink = B) => p.paint(curve([[x - 3 * s, y - 2 * s], [x + 3 * s, y - 2 * s], [x + 2 * s, y + 1 * s], [x - 2 * s, y + 1 * s]]), ink, { tone: 0.7 }).paint(ellipse(x, y - 2 * s, 3 * s, 0.8 * s), ink, { tone: 1.3 });
const cake = (p, x, y, s = 1) => { p.paint(ellipse(x, y, 3 * s, 2 * s), INK.sand, { tone: 0.9 }).paint(ellipse(x, y - 0.4 * s, 1.6 * s, 1 * s), L, { tone: 0.8 }); for (const dx of [-1.4, 0.2, 1.8]) p.line(W, 3, x + dx * s, y - 3 * s, x + (dx + 0.7) * s, y - 5 * s, 0.5).line(W, 4, x + (dx + 0.7) * s, y - 5 * s, x + dx * s, y - 7 * s, 0.5); };
export const mound = (p, x, y, w, h, ink = L, grass = false) => { p.paint(curve([[x - w, y], [x - w * 0.7, y - h * 0.7], [x, y - h], [x + w * 0.7, y - h * 0.7], [x + w, y]]), ink, { tone: 0.2, detail: (a, b) => (cloud(a, b, 4, 6) - 0.5) * 2 }); if (grass) for (let i = 0; i < 7; i += 1) p.paint(limb(x - w * 0.7 + i * w * 0.23, y - h * 0.5, 0.5, x - w * 0.7 + i * w * 0.23 + 1, y - h * 0.5 - 4, 0.3), INK.leaf, { tone: 0.6 }); };
export const bareTree = (p, x, y, s, ink = L) => { p.paint(limb(x, y, 2.2 * s, x + 1.4 * s, y - 20 * s, 1.4 * s), ink, { tone: -0.1 }); for (const [a, b, c, d, w] of [[1, -14, -9, -26, 0.9], [1.2, -18, 10, -29, 0.9], [-4, -20, -5, -30, 0.5], [6, -24, 4, -33, 0.5], [1.4, -20, 2, -32, 0.8], [-9, -26, -14, -28, 0.4], [10, -29, 15, -30, 0.4]]) p.paint(limb(x + a * s, y + b * s, w * s, x + c * s, y + d * s, w * 0.6 * s), ink, { tone: 0 }); };
export const tentAt = (p, x, y, s, ink = M, tone = 0) => p.paint(shape([[x, y - 15 * s], [x + 14 * s, y], [x - 14 * s, y]], { round: 0.3 }), ink, { tone, detail: (a) => (Math.floor(a) % 6 === 0 ? -0.8 : 0.1) }).paint(shape([[x, y - 9 * s], [x + 3 * s, y], [x - 3 * s, y]], { round: 0.2 }), B, { tone: 0.2 });
// 돛을 단 작은 강배
export const boat = (p, x, y, s, { sail = C, tone = 0.1 } = {}) => {
  if (sail) p.paint(limb(x, y - 3 * s, 0.7 * s, x, y - 24 * s, 0.6 * s), L, { tone: 0.4 }).paint(shape([[x - 6 * s, y - 23 * s], [x + 7 * s, y - 24 * s], [x + 8 * s, y - 7 * s], [x - 5 * s, y - 6 * s]], { round: 0.2 }), sail, { tone: 0.3, detail: (a, b) => (Math.floor((b - y) / s + 40) % 4 === 0 ? -1.1 : 0.1) });
  p.paint(curve([[x - 15 * s, y - 6 * s], [x - 11 * s, y + 2 * s], [x + 11 * s, y + 2 * s], [x + 16 * s, y - 7 * s], [x + 8 * s, y - 3 * s], [x - 9 * s, y - 3 * s]]), L, { tone, detail: (a, b) => (Math.floor((b - y) / s + 40) % 3 === 0 ? -0.8 : 0.1) });
};
export const slab = (p, x, y, w, h) => p.paint(flat(x - w / 2, y - h, w, h), INK.stone, { tone: 0.7, detail: (a, b) => (Math.abs(a - x) < w * 0.34 && Math.floor(b) % 3 !== 0 && Math.floor(a * 1.4) % 3 === 0 ? -1.6 : 0) }).paint(curve([[x - w / 2 - 1, y - h], [x - w / 2, y - h - 4], [x, y - h - 6], [x + w / 2, y - h - 4], [x + w / 2 + 1, y - h]]), INK.stone, { tone: 1 }).paint(flat(x - w / 2 - 2, y, w + 4, 3), INK.stone, { tone: 0.3 });
export const armorStand = (p, x, y, s) => { p.paint(limb(x, y, 0.8 * s, x, y - 20 * s, 0.8 * s), L, { tone: 0.4 }).paint(limb(x - 4 * s, y, 0.8 * s, x + 4 * s, y, 0.8 * s), L, { tone: 0.4 }); p.paint(curve([[x - 6 * s, y - 17 * s], [x + 6 * s, y - 17 * s], [x + 5 * s, y - 5 * s], [x - 5 * s, y - 5 * s]]), G, { tone: 0.6, detail: (a, b) => (Math.floor(b) % 3 === 0 || Math.floor(a + Math.floor(b / 3)) % 3 === 0 ? -0.9 : 0.4) }); horned(p, x, y + 2 * s, s, G); };
export const lotus = (p, x, y, s = 1) => p.paint(ellipse(x, y, 4.4 * s, 1.5 * s), INK.leaf, { tone: 0.5 }).paint(curve([[x - 2 * s, y - 1 * s], [x - 2.4 * s, y - 4 * s], [x, y - 6 * s], [x + 2.4 * s, y - 4 * s], [x + 2 * s, y - 1 * s]]), INK.rome, { tone: 2 });

export const ZHUYUANZHANG = {
  // 밤하늘까지 붉은 초가집, 물동이를 들고 달려오는 이웃들
  redLight() {
    const p = redNight(52, 40, 26); ridge(p, R, 44, 14, 6, -1.4); field(p, 48, INK.leaf, -1);
    p.paint(flat(30, 40, 44, 26), INK.sand, { tone: 0.1, detail: (x, y) => 1 - Math.hypot(x - 52, y - 54) / 26 }).paint(shape([[22, 42], [36, 22], [68, 22], [82, 42]], { round: 0.15 }), INK.bamboo, { tone: -0.1, detail: straw });
    p.paint(flat(44, 47, 16, 20), INK.dawn, { tone: 2.2 }).paint(flat(33, 48, 8, 8), INK.dawn, { tone: 2 }).paint(limb(37, 48, 0.5, 37, 56, 0.5), L).paint(flat(63, 48, 8, 8), INK.dawn, { tone: 2 }).paint(limb(67, 48, 0.5, 67, 56, 0.5), L);
    ma(p, 52, 66, 0.72, { ink: INK.sand }); p.paint(ellipse(52, 56.6, 2.4, 1.7), R, { tone: 1 }).paint(ellipse(50.6, 56.2, 1, 1), INK.pale, { tone: 1 });
    p.paint(curve([[60, 22], [58, 10], [66, 4], [62, 12], [70, 14], [66, 22]]), INK.dawn, { tone: 0.8, edge: false });
    person(p, 16, 86, 1.5, INK.leaf, { skin: T, hat: INK.hair, robe: false, legs: INK.stone, stride: 2, look: 0.8, left: [3, -10], right: [7, -10] }); p.paint(shape([[21, 71], [30, 71], [29, 80], [22, 80]], { round: 0.2 }), L, { tone: 0.6, detail: planks }).paint(ellipse(25.5, 71, 4.4, 1.3), INK.water, { tone: 1.2 });
    person(p, 82, 88, 1.45, INK.stone, { skin: T, hat: INK.cream, robe: false, legs: L, stride: 2, look: -0.8, left: [-7, -16], right: [5, -12] }); elder(p, 44, 92, 1.1, INK.leather, { look: 0.8, pose: 'raise' });
    return p;
  },
  // 메마른 비탈밭의 얕은 두 무덤
  borrowedGrave() {
    const p = gloom(); ridge(p, INK.sand, 40, 12, 4, -0.4); field(p, 42, INK.sand, -0.3); for (let i = 0; i < 9; i += 1) p.paint(limb(0, 48 + i * 5.6, 0.4, 96, 45 + i * 6, 0.4), L, { tone: -0.1, edge: false });
    bareTree(p, 84, 56, 1.3); for (let i = 0; i < 34; i += 1) { const [x, y] = [noise(i, 1, 7) * 96, noise(i, 2, 7) * 38]; p.paint(limb(x, y, 0.5, x + 2.4, y - 0.8, 0.4), L, { tone: -0.4, edge: false }).line(INK.sand, 3, x, y - 0.6, x + 1.6, y - 2, 0.4); }
    mound(p, 34, 66, 13, 9); mound(p, 58, 66, 13, 9); mound(p, 79, 64, 8, 6);
    for (const x of [34, 58]) p.paint(limb(x, 58, 0.7, x, 48, 0.7), L, { tone: 0.6 }).paint(flat(x - 1.6, 47, 3.2, 6), C, { tone: 0.4 });
    kneeler(p, 44, 90, 1.5, INK.sand, { side: -1, skin: T }); person(p, 66, 92, 1.7, INK.stone, { skin: T, hat: INK.hair, robe: false, look: -0.8, legs: INK.sand, pose: 'fold' });
    person(p, 16, 92, 1.75, L, { skin: T, hat: C, robe: false, legs: INK.stone, look: 0.8, right: [5.4, -12] }); p.paint(limb(26, 94, 0.9, 25, 58, 0.9), L, { tone: 0.6 }).paint(shape([[22, 58], [28, 58], [27.4, 48], [25, 45], [22.6, 48]], { round: 0.3 }), INK.iron, { tone: 0.6 });
    bristle(p, 16, 92, 1.75, INK.iron, 0.6);
    return p;
  },
  // 저녁 연기 나는 마을을 내려다보는 떠돌이 승려
  cloudBowl() {
    const p = dusk(); sun(p, 74, 20, 6); ridge(p, INK.far, 44, 26, 9, 0.2); ridge(p, INK.rock, 50, 12, 3, -0.3); field(p, 50, INK.grass, -0.6);
    for (const [x, y, s] of [[60, 58, 0.7], [76, 60, 0.8], [90, 57, 0.65]]) { hut(p, x, y, s); smoke(p, x + 3, y - 14 * s, 0.45, 0.4); }
    p.paint(curve([[96, 66], [70, 66], [52, 74], [40, 96], [66, 96], [74, 78], [96, 74]]), INK.sand, { tone: 0.3, detail: (x, y) => (cloud(x, y, 6, 2) - 0.5) * 1.6 });
    p.paint(shape([[0, 0], [22, 0], [26, 18], [18, 34], [24, 52], [14, 70], [20, 96], [0, 96]], { round: 0.15 }), INK.rock, { tone: -0.3, detail: (x, y) => (cloud(x, y * 0.4, 6, 3) - 0.5) * 2 }); pine(p, 20, 22, 0.55);
    p.paint(ellipse(16, 8, 1.8, 1.6), L, { tone: 0.3 }).paint(ellipse(15, 12, 2.2, 3), L, { tone: 0.2 }).line(L, 2, 17, 12, 21, 9, 0.8).line(L, 2, 14, 14, 9, 17, 0.7);
    zhu(p, 44, 93, 2, { stage: 'monk', beard: false, look: 0.8, left: [-2, -11], right: [5.6, -11.4] }); bowl(p, 56, 70, 1.9, INK.horse); p.paint(limb(30, 95, 0.9, 32, 38, 0.8), L, { tone: 0.6 }); p.paint(ellipse(32, 37, 3, 3), G, { tone: 0.6 }).paint(ellipse(32, 37, 1.7, 1.7), INK.dawn, { tone: 0.4 }); p.paint(ellipse(34.6, 62, 5, 6), INK.sand, { tone: 0.2, detail: straw });
    return p;
  },
  // 불탄 절에서 점치는 나무쪽을 던지다
  threeTosses() {
    const p = room(48, 40, { ink: INK.roof, floor: INK.stone, window: false, glow: 26 });
    p.paint(shape([[0, 0], [30, 0], [24, 8], [32, 14], [20, 20], [10, 16], [0, 24]], { round: 0 }), INK.night, { tone: 0.3 }).paint(ellipse(9, 7, 3.6, 3.6), C, { tone: 2 }); for (const [a, b, c, d] of [[0, 26, 34, 12], [70, 0, 96, 22], [28, 4, 40, 18]]) p.paint(limb(a, b, 2, c, d, 1.6), B, { tone: 0.5 });
    p.paint(flat(26, 54, 44, 10), INK.stone, { tone: 0.4, detail: tiles }); p.paint(ellipse(48, 47, 13, 9), INK.leaf, { tone: 0.1 }).paint(limb(48, 42, 7, 48, 32, 6), INK.leaf, { tone: 0.4 }).paint(ellipse(48, 23, 6.6, 7), INK.skin, { tone: 0.2 }).paint(shape([[40, 20], [42, 10], [48, 7], [54, 10], [56, 20], [48, 17]], { round: 0.3 }), G, { tone: 0.6 }); p.paint(ellipse(45.4, 23, 0.9, 0.7), B).paint(ellipse(50.6, 23, 0.9, 0.7), B).paint(limb(45.6, 27, 0.4, 50.4, 27, 0.4), R, { tone: 0.2 }).paint(limb(38, 40, 2, 46, 47, 1.8), INK.leaf, { tone: 0.7 }).paint(limb(58, 40, 2, 50, 47, 1.8), INK.leaf, { tone: 0.6 }).line(B, 1, 55, 14, 60, 34, 1);
    taper(p, 30, 54); taper(p, 66, 54); for (const [x, y] of [[8, 78], [86, 72], [90, 88]]) { stones(p, x, y, 8, 5, 3, INK.roof); } flame(p, 88, 68, 0.5);
    zhu(p, 36, 94, 1.9, { stage: 'monk', beard: false, look: 0.8, pose: 'raise' });
    for (const [x, y, a] of [[64, 80, 0.5], [73, 84, -0.3]]) p.paint(curve([[x - 4, y - a * 3], [x, y - 3], [x + 4, y + a * 3], [x, y + 1]]), R, { tone: 1 }).line(R, 0, x - 3, y, x + 3, y + a, 0.6);
    p.paint(ellipse(68, 62, 2.4, 1.6), R, { tone: 0.8 }).line(C, 2, 60, 70, 64, 66, 0.5).line(C, 2, 74, 70, 71, 66, 0.5);
    return p;
  },
  // 성문 앞, 묶인 승려와 말 위에서 살펴보는 곽자흥
  gateRope() {
    const p = day(); wall(p, 28, 24, INK.stone, { towers: [], tone: 0 }); gate(p, 50, 56, 0.9); field(p, 54, INK.sand, -0.1); for (const x of [6, 22, 78, 92]) redFlag(p, x, 14, 18, 0.7);
    for (const x of [12, 86]) red(p, x, 40, 0.55, L, { spear: true });
    standing(p, 78, 84, 1.3, INK.horse, { saddle: M }); person(p, 77, 72, 1.25, INK.iron, { hat: M, skin: T, sit: true, look: -0.8, left: [-6, -12] }); cloth(p, 77, 80, 1.25, 1); bristle(p, 77, 80, 1.25, INK.iron, 0.7);
    zhu(p, 42, 90, 1.8, { stage: 'monk', beard: false, look: 0.8, left: [-3, -10], right: [3, -10] }); for (const dy of [-13, -11, -9]) p.paint(limb(35.4, 90 + dy * 1.8, 0.8, 48.6, 90 + (dy + 0.6) * 1.8, 0.8), INK.sand, { tone: 0.9 }); p.line(INK.sand, 3, 35, 70, 22, 72, 1.4);
    red(p, 15, 92, 1.7, L, { look: 0.8, beard: INK.hair, right: [5, -11.6], left: [-6, -16] }); p.paint(limb(5, 65, 0.9, 13, 46, 1.6), S, { tone: 0.8 });
    return p;
  },
  // 지붕을 뜯고 내려다보는 얼굴, 사슬에 묶인 곽자흥
  roofTiles() {
    const p = new Pixels(); p.paint(FULL, INK.roof, { tone: -0.9, detail: (x, y) => 1.7 - Math.hypot(x - 50, (y - 46) * 0.7) / 20 });
    p.paint(shape([[24, 0], [74, 0], [80, 10], [70, 22], [58, 18], [46, 24], [30, 20], [20, 10]], { round: 0.1 }), INK.night, { tone: 0.8 }); for (const [x, y] of [[32, 6], [68, 6], [52, 3]]) p.dot(W, 4, x, y, 1, 1);
    for (const [a, b, c, d] of [[0, 14, 26, 20], [74, 20, 96, 12], [18, 22, 40, 26], [60, 22, 82, 26]]) p.paint(limb(a, b, 2.2, c, d, 2), L, { tone: 0.3 }); for (let i = 0; i < 7; i += 1) p.paint(shape([[i * 5 - 4, 8], [i * 5 + 1, 8], [i * 5 + 1, 13], [i * 5 - 4, 13]], { round: 0.2 }), INK.iron, { tone: 0.6 }).paint(shape([[78 + i * 5, 7], [83 + i * 5, 7], [83 + i * 5, 12], [78 + i * 5, 12]], { round: 0.2 }), INK.iron, { tone: 0.6 });
    // 내려오는 주원장과 떨어지는 기와
    p.paint(limb(50, 0, 0.7, 50, 28, 0.7), INK.sand, { tone: 0.8 }); zhu(p, 49, 48, 1.3, { beard: false, right: [1, -24], left: [-6, -10], stride: 1.8 }); red(p, 74, 24, 0.8, L, { look: -0.8, left: [-6, -8] }); for (const [x, y, t] of [[28, 34, 1], [70, 42, -1], [22, 52, 2], [78, 58, 1]]) p.paint(shape([[x - 3, y - t], [x + 2, y - 2], [x + 3, y + t], [x - 2, y + 2]], { round: 0.1 }), INK.iron, { tone: 0.8 });
    p.paint(flat(0, 76, SIZE, 20), L, { tone: -0.6, detail: (x, y) => straw(x, y) + 0.8 - Math.hypot(x - 50, y - 84) / 30 });
    person(p, 46, 86, 1.5, INK.stone, { hat: INK.iron, skin: T, sit: true, left: [-4, -9], right: [4, -9], look: 0.4 }); bristle(p, 46, 95, 1.5, INK.iron, 1); for (let i = 0; i < 9; i += 1) p.paint(ellipse(56 + i * 3.6, 72 - Math.sin(i * 0.4) * 3 - i * 0.6, 1.8, 1.2), S, { tone: i % 2 ? 1 : 0.3 }); p.paint(flat(84, 62, 5, 26), L, { tone: 0.3, detail: planks }); p.paint(limb(38, 66, 1.4, 54, 66, 1.4), S, { tone: 0.8 });
    return p;
  },
  // 품에서 김이 나는 떡을 꺼내는 마씨
  hotCake() {
    const p = room(50, 52, { glow: 26 }); p.paint(flat(74, 40, 22, 26), INK.stone, { tone: -0.2, detail: tiles }).paint(ellipse(85, 60, 6, 5), B, { tone: 0 }); flame(p, 85, 63, 0.6); p.paint(ellipse(85, 40, 9, 3), INK.iron, { tone: 0.7 }).paint(ellipse(85, 39, 7, 2), INK.sand, { tone: 0.8 }); smoke(p, 85, 36, 0.4, 0.8);
    desk(p, 16, 70, 13); bowl(p, 16, 69, 1.3); taper(p, 6, 69, 0.9);
    zhu(p, 34, 93, 2, { look: 0.8, right: [6, -12.4], left: [-5, -8] }); ma(p, 64, 94, 2.05, { look: -0.8 }); cake(p, 52, 68, 1.7); p.paint(ellipse(64, 66.4, 2.6, 1.7), R, { tone: -0.6, edge: false }); 
    return p;
  },
  // 성문을 나서는 스물네 사람
  twentyFour() {
    const p = day(); sun(p, 18, 16, 6); ridge(p, INK.leaf, 40, 10, 5, 0); wall(p, 26, 16, INK.stone, { towers: [76], tone: 0.1, from: 58 }); gate(p, 80, 44, 0.55); field(p, 44, INK.grass, -0.1);
    p.paint(curve([[74, 44], [86, 44], [80, 58], [60, 72], [44, 96], [8, 96], [36, 66], [66, 54]]), INK.sand, { tone: 0.3, detail: (x, y) => (cloud(x, y, 6, 2) - 0.5) * 1.6 });
    for (let i = 0; i < 20; i += 1) { const k = i / 19; const x = 78 - k * 44 + (i % 2 ? 4 : -4) * (0.5 + k); red(p, x, 50 + k * 26, 0.4 + k * 0.5, [L, INK.leaf, INK.stone, INK.water][i % 4], { spear: i % 3 === 0, look: -0.6, tail: 1 }); }
    captain(p, 72, 92, 1.7, M, { look: -0.8, pose: 'hip', cape: false }); zhu(p, 28, 94, 2, { look: 0.8, right: [7, -14] }); red(p, 52, 94, 1.55, INK.stone, { look: -0.8, spear: true, tail: 1 }); redFlag(p, 90, 52, 42, 1.3);
    return p;
  },
  // 길가 버드나무 아래, 말에서 내린 주원장과 베옷 입은 이선장
  villageTeacher() {
    const p = day(); ridge(p, INK.far, 40, 16, 6, 0.4); field(p, 44, INK.grass, 0); hut(p, 20, 50, 0.7); willow(p, 84, 64, 1.35);
    p.paint(curve([[0, 72], [40, 60], [96, 56], [96, 66], [44, 72], [0, 90]]), INK.sand, { tone: 0.4 }); for (let i = 0; i < 6; i += 1) red(p, 46 + i * 6.4, 58, 0.5, L, { spear: true, look: -0.7, tail: 1 }); redFlag(p, 42, 38, 20, 0.7);
    standing(p, 16, 88, 1.25, INK.snow, { saddle: M }); zhu(p, 40, 93, 1.9, { look: 0.8, right: [6, -13], left: [-1, -11] }); scholar(p, 68, 94, 1.95, INK.stone, { cap: L, beard: INK.iron, look: -0.8, left: [-6, -13], right: [2, -10] }); p.paint(limb(80, 80, 1.6, 74, 74, 1.6), C, { tone: 0.8 });
    return p;
  },
  // 한밤의 성문. 틈으로 새는 등불과 문밖의 사자
  doorTalk() {
    const p = starry(); p.paint(flat(0, 0, SIZE, SIZE), INK.stone, { tone: -1.2, detail: (x, y) => tiles(x, y * 0.7) * 0.7 + 0.9 - Math.hypot(x - 32, y - 56) / 30 });
    p.paint(flat(48, 0, 48, SIZE), INK.night, { tone: 0.2, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 5) > 0.994 ? 3 : 0) }); p.paint(flat(48, 74, 48, 22), W, { tone: -0.6 }); for (let i = 0; i < 40; i += 1) p.dot(W, 4, 50 + noise(i, 1, 9) * 46, noise(i, 2, 9) * 88, 1, 1);
    p.paint(flat(42, 6, 10, 90), L, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 16 < 2 ? 1.2 : 0) }); for (let y = 14; y < 92; y += 16) for (const x of [44.6, 49.4]) p.paint(ellipse(x, y, 1.5, 1.5), G, { tone: 1 }); p.paint(limb(34, 56, 2, 52, 56, 2), L, { tone: 0.8 });
    zhu(p, 28, 94, 1.95, { look: 0.8, right: [6.4, -15], left: [-6, -14] }); lantern(p, 14, 74, 1.4); red(p, 9, 88, 1.2, INK.stone, { look: 0.8, spear: true });
    red(p, 68, 94, 1.85, L, { look: -0.8, left: [-6, -15], right: [2, -10], tail: 1 }); standing(p, 87, 82, 0.95, INK.horse, { saddle: L }); p.paint(curve([[64, 64], [72, 64], [70, 72], [66, 72]]), INK.rome, { tone: 0.4 });
    return p;
  },
  // 소와 술을 끌고 원의 진영에 간 노인들
  oxAndWine() {
    const p = gloom(); ridge(p, INK.stone, 40, 10, 5, 0); field(p, 44, INK.sand, -0.4); for (const [x, y, s] of [[14, 50, 0.8], [40, 47, 0.65], [66, 49, 0.75], [88, 48, 0.7]]) tentAt(p, x, y, s, INK.yuan, -0.2); for (const x of [4, 28, 54, 78]) banner(p, INK.yuan, x, 20, 28);
    for (const [x, y] of [[52, 62], [66, 60]]) standing(p, x, y, 0.7, x === 52 ? INK.horse : L);
    ox(p, 20, 84, 1.25, L); p.paint(limb(34, 72, 0.6, 57, 71, 0.5), INK.sand, { tone: 0.8 }); elder(p, 62, 93, 1.6, INK.stone, { look: 0.8, left: [-4, -13], right: [5, -14] }); elder(p, 45, 95, 1.35, INK.leaf, { look: 0.8, pose: 'fold' }); for (const [x, y] of [[10, 95], [20, 96]]) p.paint(curve([[x - 4, y - 8], [x - 2, y - 11], [x + 2, y - 11], [x + 4, y - 8], [x + 3, y], [x - 3, y]]), L, { tone: 0.5 }).paint(ellipse(x, y - 11, 2.4, 1.2), R, { tone: 0.8 });
    captain(p, 83, 92, 1.9, INK.yuan, { look: -0.8, plume: W, pose: 'hip', metal: INK.iron, long: 0.6 });
    return p;
  },
  // 긴 걸상에 늘어앉은 장수들, 왼쪽 맨 끝의 젊은 총병
  rightBench() {
    const p = room(48, 34, { ink: INK.sand, floor: INK.stone, glow: 34 }); p.paint(flat(34, 10, 28, 30), M, { tone: 0.2 }).paint(limb(34, 10, 1, 62, 10, 1), G, { tone: 1 }).paint(limb(34, 40, 1, 62, 40, 1), G, { tone: 1 }).paint(ellipse(48, 25, 8, 8), INK.yellow, { tone: 0.8 });
    bench(p, 48, 62, 46); const men = [[86, INK.iron, 'k'], [74, L, 'r'], [62, S, 'k'], [50, INK.stone, 'r'], [38, INK.iron, 'k'], [26, INK.leaf, 'r']];
    for (const [x, ink, k] of men) (k === 'k' ? captain : red)(p, x, 62, 1.15, k === 'k' ? M : ink, { sit: true, look: -0.7, metal: ink === S ? S : INK.iron, beard: INK.iron, long: 0.6 });
    zhu(p, 10, 62, 1.15, { sit: true, look: 0.8, beard: false });
    paper(p, 72, 74, 12, 10); person(p, 34, 94, 1.45, INK.sand, { skin: T, hat: INK.hair, back: true, robe: true }); gown(p, 58, 94, 1.45, INK.leaf, INK.hair, { look: -0.6, reach: null }); p.paint(curve([[43, 82], [46, 78], [50, 82], [50, 94], [43, 94]]), INK.water, { tone: 0.4 }).paint(ellipse(46.6, 76.4, 3, 3.2), INK.hair, { tone: 0.5 }).paint(ellipse(46.6, 77.6, 2.4, 2.2), T, { tone: 0.5 });
    return p;
  },
  // 다리 위의 맞바꿈
  chainedGuests() {
    const p = dusk(); ridge(p, INK.rock, 40, 14, 7, -0.2); waves(p, INK.water, 46, 0); for (const [x, ink] of [[6, M], [18, M], [78, L], [90, L]]) redFlag(p, x, 18, 26, 0.8, ink);
    line2(p, 4, 30, 48, M); line2(p, 68, 94, 48, L); p.paint(curve([[-4, 78], [20, 66], [48, 61], [76, 66], [100, 78], [100, 90], [76, 78], [48, 73], [20, 78], [-4, 90]]), INK.stone, { tone: 0.3, detail: tiles }); for (const x of [16, 32, 48, 64, 80]) p.paint(flat(x - 1, 62 - (16 - Math.abs(x - 48) * 0.36) * 0.2, 2, 8), INK.stone, { tone: 0.8 }); field(p, 92, INK.grass, -0.4);
    zhu(p, 66, 84, 1.55, { look: -0.8, stride: 1.8, left: [-3, -10], right: [3, -10], tail: 1 }); red(p, 28, 84, 1.55, L, { look: 0.8, beard: INK.hair, long: 0.6, stride: 1.8, left: [-3, -10], right: [3, -10] }); for (const x of [66, 28]) for (let i = 0; i < 5; i += 1) p.paint(ellipse(x - 5 + i * 2.6, 68 + Math.sin(i * 0.8) * 2, 1.4, 1), S, { tone: i % 2 ? 1 : 0.4 });
    captain(p, 84, 93, 1.6, M, { look: -0.8, right: [2, -10], left: [-6, -14] }); red(p, 10, 94, 1.5, INK.stone, { look: 0.8, spear: true });
    return p;
  },
  // 밭두렁에서 자는 상우춘과 꿈속의 금빛 갑옷 신
  dreamShield() {
    const p = day(); ridge(p, INK.leaf, 44, 8, 5, 0.1); field(p, 48, INK.grass, 0); for (let i = 0; i < 6; i += 1) p.paint(limb(0, 54 + i * 7, 0.6, 96, 50 + i * 7.4, 0.6), L, { tone: 0, edge: false });
    // 꿈
    p.paint(curve([[36, 34], [28, 24], [34, 10], [50, 3], [72, 4], [88, 12], [93, 28], [84, 42], [66, 48], [48, 45]]), W, { tone: 0.8 }).paint(ellipse(34, 54, 3.4, 2.4), W, { tone: 0.9 }).paint(ellipse(28, 61, 2, 1.5), W, { tone: 1 });
    captain(p, 62, 45, 1.35, INK.yellow, { metal: G, plume: R, look: -0.8, left: [-6.6, -14], pose: 'raise', beard: INK.hair, long: 1 }); p.paint(curve([[46, 20], [54, 17], [58, 24], [56, 34], [50, 37], [46, 30]]), G, { tone: 0.8 }).paint(ellipse(52, 27, 2.6, 3), R, { tone: 1 }); for (const a of [-0.6, 0, 0.6]) p.line(INK.yellow, 4, 42 + a * 2, 22 + a * 7, 37 + a, 21 + a * 11, 0.8);
    // 드러누운 사내
    p.paint(ellipse(30, 82, 28, 7), INK.grass, { tone: 0.7, detail: straw }); p.paint(curve([[20, 78], [24, 68], [46, 69], [60, 74], [78, 76], [88, 72], [90, 78], [78, 82], [44, 84], [24, 84]]), L, { tone: 0.3 }).paint(limb(40, 72, 3.4, 54, 80, 2.6), L, { tone: 0.6 }).paint(ellipse(56, 81, 2.8, 2.6), T, { tone: 0.6 }).paint(ellipse(90, 75, 3, 4), B, { tone: 0.6 }); sleeper(p, 16, 76, 7.4, { skin: T, side: 1, beard: INK.hair }); p.paint(curve([[6, 92], [20, 88], [40, 90], [58, 94], [40, 93], [20, 91]]), L, { tone: 0.8 }); zhu(p, 86, 66, 0.75, { look: -0.8, stride: 1.6 }); redFlag(p, 92, 42, 24, 0.7);
    return p;
  },
  // 끊긴 닻줄, 떠내려가는 배들
  cutCables() {
    const p = day(); ridge(p, INK.far, 32, 10, 5, 0.4); waves(p, INK.water, 34, 0.2); for (const [x, y, s] of [[84, 42, 0.5], [66, 45, 0.6], [88, 54, 0.8], [58, 58, 0.95]]) boat(p, x, y, s); glitter(p, 40, 36);
    p.paint(curve([[0, 60], [18, 56], [34, 64], [54, 72], [96, 74], [96, 96], [0, 96]]), INK.sand, { tone: 0.1, detail: (x, y) => (cloud(x, y, 6, 2) - 0.5) * 1.8 });
    for (const [x, y] of [[40, 74], [62, 78], [80, 77]]) p.paint(limb(x, y, 1.4, x, y - 8, 1.3), L, { tone: 0.6 }).paint(curve([[x - 2, y - 6], [x + 4, y - 7], [x + 8, y - 2], [x + 6, y], [x + 3, y - 4], [x - 2, y - 4]]), INK.sand, { tone: 0.9 });
    zhu(p, 24, 92, 2, { look: 0.8, right: [8.8, -14], left: [-5, -8] }); p.paint(limb(42, 65, 1, 55, 52, 0.9), S, { tone: 1.2 }).paint(limb(39, 63, 0.8, 44, 68, 0.8), G, { tone: 1 }); captain(p, 58, 95, 1.55, M, { look: 0.8, pose: 'raise', cape: false, beard: null }); red(p, 76, 95, 1.45, L, { look: 0.8, left: [-3, -20], right: [3, -20] }); red(p, 91, 94, 1.35, INK.stone, { look: -0.6, pose: 'open' });
    return p;
  },
  // 북쪽으로 떠나는 나하추와 풀린 밧줄
  untiedKnot() {
    const p = dusk(); ridge(p, INK.far, 40, 18, 8, 0.2); field(p, 46, INK.sand, -0.2); wall(p, 34, 12, INK.stone, { towers: [6], tone: 0, to: 26 }); for (let i = 0; i < 8; i += 1) p.line(B, 2, 60 + i * 3, 12 + Math.abs(i - 3) * 1.6, 62 + i * 3, 11 + Math.abs(i - 3) * 1.6, 0.6);
    rider(p, 70, 80, 1.6, INK.yuan, INK.horse, { hat: INK.hide, skin: T, hand: [-3, -13] }); p.paint(ellipse(53, 74, 5, 4), L, { tone: 0.5 });
    zhu(p, 22, 93, 1.95, { look: 0.8, right: [7, -15], left: [-5, -8] }); red(p, 43, 94, 1.4, L, { look: 0.8, beard: INK.hair, long: 0.4 }); for (const [x, y] of [[36, 94], [40, 95]]) p.paint(curve([[x + 16, y - 2], [x + 24, y - 5], [x + 32, y - 1], [x + 26, y + 1], [x + 22, y - 2]]), INK.sand, { tone: 0.9 });
    return p;
  },
  // 갑옷을 걸어 두고 깊이 자는 밤
  fiveHundred() {
    const p = new Pixels(); p.paint(FULL, M, { tone: -0.9, detail: (x, y) => 1.6 - Math.hypot(x - 52, (y - 48) * 0.9) / 24 + (Math.floor(Math.abs(x - 48) * (1.4 - y / 120)) % 12 === 0 ? -0.9 : 0) }); p.paint(flat(0, 70, SIZE, 26), L, { tone: -0.5, detail: (x, y) => 1.2 - Math.hypot(x - 50, y - 72) / 32 });
    p.paint(shape([[0, 6], [18, 6], [24, 40], [18, 74], [0, 74]], { round: 0.1 }), INK.night, { tone: 0.5 }); for (const [x, y] of [[4, 72], [13, 73]]) captain(p, x, y, 1.05, INK.yuan, { spear: true, metal: INK.iron, plume: M, look: 0.7, cape: false });
    armorStand(p, 84, 74, 1.5); taper(p, 68, 60, 1.2); desk(p, 68, 60, 6);
    p.paint(flat(26, 68, 42, 5), L, { tone: 0.6 }).paint(flat(28, 73, 3, 9), L, { tone: 0 }).paint(flat(62, 73, 3, 9), L, { tone: 0 }); p.paint(curve([[36, 68], [40, 60], [56, 58], [66, 62], [68, 69]]), M, { tone: 0.6 }).paint(ellipse(32, 64, 6, 3), C, { tone: 0.6 }); sleeper(p, 34, 59, 5.6, { skin: T, side: 1, beard: INK.hair }); for (const [x, y, s] of [[42, 46, 1.6], [47, 40, 2.2], [53, 33, 3]]) p.line(W, 4, x, y, x + s, y, 0.6).line(W, 4, x + s, y, x, y + s, 0.6).line(W, 4, x, y + s, x + s, y + s, 0.6);
    red(p, 46, 95, 1.4, INK.leather, { look: -0.8, left: [-6, -14], beard: INK.hair, long: 0.4 }); p.paint(limb(24, 95, 0.8, 24, 60, 0.7), S, { tone: 0.6 });
    return p;
  },
  // 응천성에 들어서다
  yingtianGate() {
    const p = day(); sun(p, 80, 14, 6); ridge(p, INK.leaf, 34, 18, 9, 0.2); wall(p, 28, 26, INK.stone, { towers: [], tone: 0.2 }); gate(p, 48, 56, 1.15); paving(p, 56, INK.sand, 0); for (const x of [4, 16, 76, 88]) redFlag(p, x, 12, 20, 0.8);
    crowdOf(p, 6, 30, 66, 0.75); crowdOf(p, 68, 96, 66, 0.75);
    zhu(p, 46, 88, 1.85, { look: 0.6, pose: 'open' }); standing(p, 24, 82, 1.1, W, { saddle: M }); kneeler(p, 74, 90, 1.5, S, { side: -1, hat: INK.iron, skin: INK.pale }); p.paint(limb(59, 93, 0.9, 72, 90, 0.9), S, { tone: 1 }); elder(p, 10, 94, 1.45, INK.stone, { look: 0.8, pose: 'raise' }); person(p, 90, 94, 1.3, INK.leaf, { skin: T, hat: INK.hair, look: -0.8, pose: 'raise' });
    return p;
  },
  // 산속 초당의 늙은 선비, 벽에 쓴 아홉 글자
  nineWords() {
    const p = day(); ridge(p, INK.far, 40, 26, 9, 0.4); field(p, 44, INK.leaf, -0.4); pine(p, 90, 60, 1.2); pine(p, 4, 56, 0.9);
    p.paint(flat(16, 26, 62, 46), INK.sand, { tone: 0.2, detail: planks }).paint(shape([[8, 28], [22, 10], [72, 10], [86, 28]], { round: 0.1 }), INK.bamboo, { tone: 0.1, detail: straw }); for (const x of [18, 76]) p.paint(limb(x, 28, 1.4, x, 72, 1.4), L, { tone: 0.4 }); p.paint(flat(0, 70, SIZE, 26), INK.sand, { tone: -0.2, detail: planks });
    for (let c = 0; c < 3; c += 1) { p.paint(flat(30 + c * 10, 31, 8, 26), C, { tone: 1 }); for (let r = 0; r < 3; r += 1) { const [x, y] = [34 + c * 10, 36 + r * 8]; p.line(B, 1, x - 2, y - 2, x + 2, y - 2, 0.7).line(B, 1, x, y - 3, x, y + 2.6, 0.7).line(B, 1, x - 2.4, y + 1, x + 2.4, y + 1 + (c - 1) * 0.6, 0.7).line(B, 1, x + (r - 1) * 1.6, y - 1, x - 2 + r, y + 3, 0.6); } }
    scholar(p, 69, 93, 1.9, INK.stone, { cap: L, beard: INK.silver, long: 1.6, look: -0.8, left: [-7, -20], right: [4, -9] }); zhu(p, 24, 94, 1.9, { look: 0.8, pose: 'fold' }); captain(p, 89, 96, 1.2, M, { look: -0.8, pose: 'hip', cape: false, beard: null });
    return p;
  },
  // 산길을 내려와 응천에 닿은 네 선비
  fourScholars() {
    const p = palace({ screen: false }); p.paint(flat(26, 14, 44, 40), INK.water, { tone: 0.9 }); ridge2(p, 27, 69, 46, INK.leaf); for (const x of [26, 40, 55, 69]) p.paint(limb(x, 13, 1.1, x, 55, 1.1), R, { tone: 0.3 });
    scholar(p, 44, 80, 1.5, INK.night, { look: -0.8, long: 1.3, pose: 'point', left: [-7, -14], right: [3, -10] }); scholar(p, 60, 82, 1.45, INK.water, { look: -0.8, beard: INK.iron, long: 1 }); p.paint(shape([[56, 64], [63, 63], [64, 70], [57, 71]], { round: 0.1 }), INK.leather, { tone: 0.8 }); scholar(p, 74, 80, 1.4, INK.leaf, { look: -0.8, cap: L }); scholar(p, 88, 83, 1.4, INK.stone, { look: -0.8, beard: INK.silver, long: 1.2 });
    zhu(p, 19, 93, 2, { look: 0.8, left: [-1, -11], right: [1.6, -11] }); minister(p, 40, 96, 1.2, M, { look: 0.8, beard: INK.iron });
    return p;
  },
  // 비바람 치는 물가의 즉위식
  stormThrone() {
    const p = gloom(); p.paint(flat(0, 0, SIZE, 40), INK.night, { tone: 0.4, detail: (x, y) => (cloud(x * 0.5, y * 1.6, 9, 3) - 0.5) * 3 }); p.paint(shape([[78, 0], [72, 14], [77, 14], [68, 32], [84, 11], [78, 11], [84, 0]], { round: 0 }), INK.yellow, { tone: 2 }); waves(p, INK.sea, 40, -0.5); ship(p, 'nuseon', K, 74, 50, 0.5, true); ship(p, 'nuseon', K, 36, 47, 0.36, false);
    p.paint(curve([[0, 60], [30, 56], [70, 60], [96, 54], [96, 96], [0, 96]]), INK.sand, { tone: -0.5, detail: (x, y) => (cloud(x, y, 5, 2) - 0.5) * 2 }); hall(p, 20, 60, 0.75, -0.3); throne(p, 36, 84, 1.05);
    person(p, 36, 78, 1.5, K, { hat: B, skin: T, sit: true, robe: true, pose: 'hip' }); winged(p, 36, 87.6, 1.5); p.paint(curve([[31, 53.6], [32, 46.6], [39, 46.6], [41, 53.6]]), B, { tone: 0.9 }); bristle(p, 36, 87.6, 1.5, INK.hair, 0.6);
    for (const [x, y, s] of [[62, 82, 1.1], [76, 80, 1.05], [89, 82, 1.1], [68, 94, 1.3], [85, 95, 1.3]]) { minister(p, x, y, s, [K, INK.water, INK.stone][Math.floor(x) % 3], { look: -0.8, pose: 'fold' }); } redFlag(p, 10, 34, 34, 1.4, K); rain(p, 6); rain(p, 11);
    return p;
  },
  // 편지를 건네는 강무재와 눈을 부릅뜬 유기
  oldKang() {
    const p = room(48, 50, { glow: 28 }); p.paint(flat(32, 12, 32, 28), C, { tone: 0.5 }).paint(curve([[32, 30], [42, 24], [52, 28], [64, 18], [64, 23], [52, 33], [42, 29], [32, 35]]), INK.water, { tone: 0.6 }); for (const [x, y, ink] of [[60, 18, K], [38, 26, M]]) p.paint(ellipse(x, y, 1.8, 1.8), ink, { tone: 1 }); p.line(R, 2, 57, 20, 42, 25, 1);
    desk(p, 48, 66, 20); taper(p, 34, 66); taper(p, 62, 66); paper(p, 48, 65, 9, 5);
    captain(p, 24, 94, 1.85, INK.water, { look: 0.8, right: [6, -13], cape: false, long: 0.5 }); paper(p, 38, 70, 7, 9); p.paint(flat(37, 66, 2, 9), R, { tone: 1 }); zhu(p, 54, 95, 1.8, { look: -0.7, left: [-6, -13], right: [5, -8] }); scholar(p, 82, 94, 1.95, INK.night, { look: -0.9, long: 1.4, pose: 'hip' }); p.line(B, 1, 76, 54, 80, 56, 1.1).line(B, 1, 88, 54, 84, 56, 1.1);
    return p;
  },
  // 걸상을 걷어차는 유기
  kickedStool() {
    const p = room(44, 48, { ink: INK.sand, floor: INK.stone, glow: 32 }); p.paint(flat(34, 12, 28, 28), K, { tone: -0.2 }).paint(limb(34, 12, 1, 62, 12, 1), G, { tone: 1 }).paint(ellipse(48, 26, 6, 6), INK.yellow, { tone: 0.8 });
    red(p, 14, 92, 1.55, INK.stone, { look: 0.8, right: [5, -13], sash: K }); paper(p, 24, 71, 7, 8);
    zhu(p, 47, 80, 1.9, { sit: true, look: -0.8, left: [-7, -14], right: [6.6, -13], tail: 1 }); p.paint(limb(40, 80, 1.2, 36, 94, 1.1), L, { tone: 0.4 }).paint(limb(54, 80, 1.2, 60, 93, 1.1), L, { tone: 0.4 }).paint(limb(38, 80, 1.4, 58, 79, 1.4), L, { tone: 0.8 }).paint(limb(40, 93, 1.1, 53, 80, 1.1), L, { tone: 0.2 });
    scholar(p, 80, 93, 1.95, INK.night, { look: -0.4, long: 1.4, pose: 'fold' }); p.paint(limb(76, 82, 2.6, 66, 88, 2.2), INK.night, { tone: 0.6 }).paint(ellipse(62, 88, 3.2, 2), B, { tone: 0.8 }); for (const [a, b] of [[-2, -5], [1, -7], [-4, -1]]) p.line(INK.yellow, 4, 60 + a, 84 + b * 0.4, 58 + a * 1.4, 80 + b, 0.8);
    return p;
  },
  // 저주의 조용한 전각에 앉은 빌려 온 황제
  borrowedEmperor() {
    const p = palace(); throne(p, 48, 76, 1.2); person(p, 48, 70, 1.4, INK.redturban, { hat: B, sit: true, robe: true, pose: 'fold', look: -0.4 }); winged(p, 48, 79, 1.4); p.paint(curve([[43, 47.0], [44, 40.4], [51, 40.4], [53, 47.0]]), B, { tone: 0.9 }); tears(p, 48, 79, 1.4);
    for (const [x, ink] of [[26, INK.water], [70, INK.leaf]]) kneeler(p, x, 84, 1.1, ink, { side: x < 48 ? 1 : -1, hat: B }); scholar(p, 86, 95, 1.9, INK.night, { look: -0.8, long: 1.4, pose: 'hip' }); zhu(p, 14, 95, 1.8, { look: 0.8, pose: 'fold' });
    return p;
  },
  // 성 아래에서 외치는 장자명
  wallShout() {
    const p = dusk(); wall(p, 12, 44, INK.stone, { towers: [], tone: -0.1 }); hall(p, 48, 14, 0.8, 0); for (let x = 3; x < 96; x += 8) { if (Math.abs(x - 48) < 9) continue; p.paint(ellipse(x, 11, 2.2, 2.4), T, { tone: 0.6 }).paint(limb(x - 2.4, 9.4, 0.9, x + 2.4, 9.4, 0.9), M, { tone: 0.9 }).dot(B, 0, x - 1, 11, 1, 1).dot(B, 0, x + 1, 11, 1, 1); } for (const x of [8, 88]) redFlag(p, x, 0, 12, 0.6);
    for (const [x, y] of [[20, 38], [74, 32], [58, 46]]) p.paint(ellipse(x, y, 5, 4), INK.stone, { tone: -1.2 }); mud(p, 56, -0.3); for (const [x, y] of [[8, 66], [22, 64], [76, 64], [90, 66]]) captain(p, x, y, 0.9, K, { spear: true, plume: K, metal: INK.iron, cape: false, look: x < 48 ? 0.8 : -0.8 });
    red(p, 46, 92, 2.1, INK.sand, { look: 0, left: [-3, -10], right: [3, -10] }); p.paint(ellipse(46, 54.2, 2.2, 2.8), B, { tone: 0.3 }).paint(ellipse(46, 55.4, 1.4, 1), R, { tone: 0.6 }); for (const dy of [-14, -11.6, -9]) p.paint(limb(38, 92 + dy * 2.1, 0.9, 54, 92 + (dy + 0.5) * 2.1, 0.9), L, { tone: 0.8 }); for (const [x, y, r] of [[34, 40, 1], [30, 36, 1], [58, 40, -1], [62, 36, -1]]) p.line(W, 4, x, y + 4, x - r * 3, y, 0.9);
    captain(p, 80, 95, 1.7, K, { metal: G, plume: K, look: -0.8, left: [-7, -15], long: 0.8 }); captain(p, 12, 95, 1.55, K, { plume: K, metal: INK.iron, look: 0.8, pose: 'raise' });
    return p;
  },
  // 옮겨 타자마자 부서지는 배
  changeBoat() {
    const p = dusk(); for (const [x, y, s] of [[14, 48, 0.42], [40, 44, 0.34], [84, 46, 0.4]]) ship(p, 'nuseon', K, x, y, s, true); waves(p, INK.water, 44, -0.2); smoke(p, 60, 40, 0.7, -0.4);
    // 박살 나는 배
    p.paint(curve([[52, 66], [58, 74], [92, 74], [100, 60], [88, 66], [76, 60], [66, 68]]), L, { tone: 0 }); fire(p, 76, 62, 0.9); for (const [a, b, c, d] of [[64, 56, 56, 44], [84, 52, 92, 40], [74, 46, 72, 34], [88, 62, 98, 56], [60, 62, 50, 56]]) p.paint(limb(a, b, 1.3, c, d, 0.9), L, { tone: 0.5 }); p.paint(ellipse(70, 50, 2.2, 2.2), B, { tone: 0.6 }); 
    // 옮겨 탄 배
    p.paint(curve([[-4, 78], [4, 96], [70, 96], [78, 78], [60, 86], [14, 86]]), L, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0.1) }); p.paint(limb(8, 86, 1.2, 8, 22, 1), W, { tone: 0.8 }); redFlag(p, 8, 18, 10, 1.1);
    zhu(p, 28, 87, 1.7, { look: 0.8, right: [8, -10], left: [-6, -13], stride: 2.2 }); scholar(p, 50, 88, 1.7, INK.night, { look: 0.8, long: 1.4, pose: 'raise', left: [-8, -12] }); for (const [x, y] of [[84, 80], [90, 88], [78, 90]]) p.paint(limb(x - 4, y, 1, x + 4, y - 1.6, 0.9), L, { tone: 0.4 });
    return p;
  },
  // 배 위에서 적의 상처를 싸매 주다
  medicineBack() {
    const p = day(); ridge(p, INK.far, 32, 14, 6, 0.4); waves(p, INK.water, 34, 0.1); for (const [x, y, s] of [[80, 44, 0.42], [58, 42, 0.32]]) ship(p, 'nuseon', K, x, y, s, false); boat(p, 14, 48, 0.7, { sail: W });
    p.paint(flat(0, 66, SIZE, 30), L, { tone: 0, detail: planks }).paint(limb(0, 64, 1.6, 96, 64, 1.6), L, { tone: 0.6 }); for (const x of [6, 28, 68, 90]) p.paint(limb(x, 64, 1, x, 56, 1), L, { tone: 0.4 }); p.paint(limb(0, 56, 1, 96, 56, 1), M, { tone: 0.6 });
    person(p, 52, 78, 1.45, INK.black, { sit: true, skin: T, hat: B, look: -0.7, left: [-6, -12], right: [4, -9] }); p.paint(limb(46, 55.6, 1.2, 58, 54.4, 1.2), W, { tone: 0.9 }); p.paint(limb(42, 70, 1.8, 46, 68, 1.8), W, { tone: 0.9 }).dot(R, 2, 44, 69, 1, 1);
    kneeler(p, 28, 90, 1.7, INK.leaf, { side: 1, hat: C, skin: INK.pale }); p.line(W, 4, 38, 77, 43, 71, 1.4); p.paint(flat(6, 84, 12, 8), L, { tone: 0.6 }).paint(limb(6, 88, 0.6, 18, 88, 0.6), G, { tone: 1 }); for (const x of [9, 13]) p.paint(ellipse(x, 83, 1.8, 2.4), INK.water, { tone: 0.8 });
    person(p, 72, 94, 1.4, B, { skin: T, hat: B, look: -0.8, robe: false, legs: K, pose: 'fold' }); p.paint(limb(66.6, 63, 1.1, 77.4, 65, 1.1), W, { tone: 1 }); zhu(p, 88, 94, 1.75, { look: -0.8, left: [-6, -13] });
    return p;
  },
  // 망치에 부서지는 금 침대
  goldenBed() {
    const p = palace({ screen: false, rug: false }); p.paint(flat(20, 14, 56, 42), INK.sand, { tone: -0.3 });
    p.paint(flat(22, 56, 50, 8), G, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.3) }).paint(flat(24, 64, 5, 8), G, { tone: 0.4 }).paint(flat(65, 64, 5, 8), G, { tone: 0.4 }).paint(flat(25, 49, 44, 8), R, { tone: 0.6 });
    for (const x of [25, 69]) p.paint(limb(x, 56, 1.4, x, 20, 1.4), G, { tone: 1 }); p.paint(shape([[20, 20], [26, 12], [44, 16], [47, 22], [50, 15], [68, 12], [74, 20]], { round: 0.1 }), G, { tone: 1, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.3 : 0.3) }); for (const [x, ink] of [[32, R], [40, INK.water], [57, INK.leaf], [64, R]]) p.paint(ellipse(x, 17, 1.4, 1.4), ink, { tone: 1.2 }); p.paint(curve([[28, 44], [34, 34], [42, 38], [44, 28], [48, 30], [46, 42], [36, 42], [32, 48]]), G, { tone: 1.1 }).paint(curve([[66, 44], [60, 34], [54, 38], [52, 26], [50, 34], [54, 44], [62, 42]]), G, { tone: 0.9 });
    for (const [a, b, c, d] of [[48, 22, 44, 30], [44, 30, 50, 36], [50, 36, 45, 48]]) p.paint(limb(a, b, 0.7, c, d, 0.7), B, { tone: 0.3 }); for (const [x, y] of [[40, 78], [50, 82], [58, 77], [66, 84]]) p.paint(shape([[x - 3, y], [x, y - 3], [x + 3, y - 1], [x + 1, y + 2]], { round: 0 }), G, { tone: 1.1 });
    red(p, 77, 88, 1.6, INK.stone, { look: -0.8, left: [-4, -20], right: [2, -20], stride: 2 }); p.paint(limb(80, 52, 1, 62, 36, 1), L, { tone: 0.6 }).paint(shape([[56, 33], [63, 28], [68, 35], [61, 40]], { round: 0.2 }), INK.iron, { tone: 0.8 });
    zhu(p, 20, 94, 1.95, { look: 0.8, right: [7, -14] }); minister(p, 44, 95, 1.3, M, { look: 0.8, beard: INK.iron, pose: 'open' });
    return p;
  },
  // 엎드린 아이를 일으켜 잡은 손
  boysHand() {
    const p = gloom(); wall(p, 20, 24, INK.stone, { towers: [], tone: 0 }); gate(p, 60, 46, 0.8); mud(p, 46, -0.2); for (const x of [4, 90]) redFlag(p, x, 16, 34, 1.1); for (const [x, y] of [[12, 60], [24, 58], [78, 58], [90, 60]]) red(p, x, y, 0.8, L, { spear: true, look: x < 48 ? 0.8 : -0.8 });
    for (const [x, ink] of [[56, K], [68, INK.stone]]) kneeler(p, x, 68, 0.95, ink, { side: -1, hat: B });
    zhu(p, 32, 92, 2.05, { look: 0.8, right: [7, -10.4], left: [-5, -8] }); person(p, 57, 92, 1.4, K, { hat: INK.hair, robe: true, look: -0.8, left: [-6.4, -13.6], right: [4, -9] }); for (const side of [-1, 1]) p.paint(ellipse(57 + side * 4, 57, 2.6, 2.4), INK.hair, { tone: 0.6 }); tears(p, 57, 92, 1.4); captain(p, 82, 95, 1.5, K, { look: -0.8, pose: 'fold', beard: INK.silver, long: 1, cape: false });
    return p;
  },
  // 고향의 잔치와 다시 쌓은 무덤
  homeFeast() {
    const p = dusk(); sun(p, 82, 18, 6); ridge(p, INK.leaf, 40, 10, 4, 0); field(p, 44, INK.grass, -0.1); mound(p, 16, 56, 11, 9, INK.leaf, true); mound(p, 34, 55, 10, 8, INK.leaf, true); slab(p, 25, 62, 8, 13); for (const [x, y] of [[4, 54], [46, 52]]) pine(p, x, y, 0.7); hut(p, 86, 52, 0.75); lantern(p, 70, 34, 0.9); lantern(p, 58, 32, 0.9); p.paint(limb(50, 25, 0.4, 78, 26, 0.4), L);
    desk(p, 50, 72, 34); for (const [x, ink] of [[26, B], [38, INK.water], [62, B], [74, INK.water]]) bowl(p, x, 71, 1.1, ink); p.paint(ellipse(50, 70, 7, 2.4), W, { tone: 0.8 }).paint(ellipse(50, 68, 5, 2.4), L, { tone: 0.9 }); goblet(p, 32, 72, 1); goblet(p, 68, 72, 1);
    zhu(p, 50, 64, 1.3, { stage: 'king', pose: 'open' }); elder(p, 32, 66, 1.1, INK.stone, { look: 0.8 }); elder(p, 70, 66, 1.1, INK.leaf, { look: -0.8, pose: 'raise' });
    elder(p, 14, 94, 1.6, L, { look: 0.8, pose: 'raise' }); goblet(p, 24.6, 62, 1.4); elder(p, 84, 95, 1.55, INK.sand, { look: -0.8, pose: 'open' }); person(p, 34, 96, 1.2, INK.water, { back: true, hat: INK.hair }); person(p, 64, 96, 1.2, INK.stone, { back: true, hat: INK.silver });
    return p;
  },
  // 불타는 제운루와 강을 떠나는 배
  starTower() {
    const p = redNight(58, 36, 24);
    wall(p, 46, 14, INK.stone, { towers: [], tone: -0.6 }); for (const [y, w] of [[52, 17], [37, 13], [24, 9]]) { p.paint(flat(58 - w * 0.8, y - 11, w * 1.6, 12), INK.dawn, { tone: 1.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -2.4 : 0) }).paint(shape([[58 - w - 4, y - 9], [58 - w * 0.7, y - 14], [58 + w * 0.7, y - 14], [58 + w + 4, y - 9]], { round: 0.1 }), B, { tone: 0.7 }); }
    p.paint(limb(58, 10, 0.8, 58, 4, 0.8), G, { tone: 1 }); for (const [x, y, s] of [[46, 40, 0.9], [70, 44, 1], [58, 28, 0.8], [50, 56, 1]]) flame(p, x, y, s); smoke(p, 66, 12, 0.7, -0.6); gown(p, 58, 38, 0.5, Z, INK.hair, {});
    waves(p, INK.water, 60, -0.5); for (let i = 0; i < 12; i += 1) p.paint(ellipse(58 + (noise(i, 1, 4) - 0.5) * 16, 62 + i * 1.8, 3.4, 0.5), INK.dawn, { tone: 1.4, edge: false });
    p.paint(curve([[2, 80], [10, 95], [64, 95], [74, 79], [58, 86], [16, 86]]), L, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.9 : 0.1) }); person(p, 38, 80, 1.5, Z, { sit: true, hat: B, skin: INK.pale, pose: 'fold', look: 0 }); p.paint(limb(35, 58.6, 0.7, 37.4, 58.8, 0.7), INK.pale, { tone: -1.6 }).paint(limb(38.8, 58.8, 0.7, 41, 58.6, 0.7), INK.pale, { tone: -1.6 }); red(p, 58, 88, 1.3, L, { look: -0.8, spear: true, tail: 1 }); red(p, 16, 88, 1.25, INK.stone, { look: 0.8 }); captain(p, 86, 95, 1.6, M, { look: -0.8, pose: 'fold' }); field(p, 95, INK.sand, -0.4);
    return p;
  },
  // 큰 지도 앞의 작전 회의
  northMap() {
    const p = palace({ screen: false, rug: false }); p.paint(flat(18, 12, 60, 46), C, { tone: 0.6 }).paint(limb(17, 12, 1.5, 79, 12, 1.5), L, { tone: 0.7 }).paint(limb(17, 58, 1.5, 79, 58, 1.5), L, { tone: 0.7 });
    p.paint(curve([[18, 34], [28, 24], [36, 20], [44, 30], [54, 32], [66, 28], [66, 31], [54, 35], [42, 33], [35, 24], [28, 28], [18, 38]]), INK.yellow, { tone: 0 }).paint(curve([[18, 50], [32, 47], [46, 50], [60, 46], [76, 50], [76, 53], [60, 50], [46, 54], [32, 51], [18, 54]]), INK.water, { tone: 0.6 }).paint(curve([[68, 14], [78, 13], [78, 57], [74, 50], [66, 38], [72, 30], [66, 22]]), INK.water, { tone: 0.8 });
    for (const [x, y, ink] of [[62, 49, M], [62, 32, B], [48, 36, B], [34, 34, B], [56, 17, INK.yuan]]) p.paint(ellipse(x, y, 2, 2), ink, { tone: 0.8 }); for (const [a, b, c, d] of [[62, 46, 62, 35], [60, 33, 51, 36], [45, 36, 37, 34], [37, 31, 54, 19]]) p.paint(limb(a, b, 0.6, c, d, 0.6), R, { tone: 1 }); 
    zhu(p, 30, 92, 1.9, { stage: 'king', look: 0.8, right: [8.4, -17] }); p.paint(limb(45, 60, 0.6, 57, 40, 0.5), INK.bamboo, { tone: 1 }); captain(p, 62, 94, 1.75, M, { look: -0.8, pose: 'fold', long: 0.8 }); captain(p, 84, 94, 1.75, M, { look: -0.8, metal: INK.iron, pose: 'raise', long: 0.4 }); minister(p, 9, 96, 1.3, M, { look: 0.8, beard: INK.iron });
    return p;
  },
  // 맑은 날 종산 남쪽의 제단
  brightName() {
    const p = day(); sun(p, 48, 12, 8); for (let i = 0; i < 12; i += 1) p.line(INK.yellow, 4, 48 + Math.cos(i * 0.524) * 11, 12 + Math.sin(i * 0.524) * 11, 48 + Math.cos(i * 0.524) * 15, 12 + Math.sin(i * 0.524) * 15, 1); ridge(p, INK.leaf, 42, 22, 9, 0.3); field(p, 48, INK.grass, 0.1);
    for (const x of [4, 15, 76, 87]) redFlag(p, x, 18, 36, 1.1, x % 2 ? M : INK.yellow); for (const [y, w, t] of [[78, 40, -0.1], [68, 30, 0.2], [58, 21, 0.5]]) p.paint(shape([[48 - w, y - 9], [48 + w, y - 9], [48 + w + 3, y + 1], [48 - w - 3, y + 1]], { round: 0 }), W, { tone: t, detail: (x, b) => (Math.floor(b) % 5 === 0 ? -0.9 : 0) }); p.paint(shape([[42, 49], [54, 49], [60, 79], [36, 79]], { round: 0 }), R, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.9 : 0) });
    zhu(p, 42, 52, 1.35, { stage: 'king', pose: 'hip' }); ma(p, 58, 52, 1.3, { ink: INK.rome, crown: true, look: -0.8 }); for (const [x, ink] of [[8, M], [20, INK.water], [32, M], [64, M], [76, INK.water], [88, M]]) minister(p, x, 94 + (x % 3), 1.25, ink, { back: true }); 
    return p;
  },
  // 밤 등불 아래의 장부와 목화, 뽕나무
  farmersLedger() {
    const p = room(46, 52, { ink: R, floor: INK.stone, window: false, glow: 26 }); p.paint(flat(22, 10, 52, 34), INK.water, { tone: 0.8 }); field2(p, 22, 74, 28, 44); ridge2(p, 23, 73, 30, INK.leaf); ox(p, 38, 40, 0.42, L); person(p, 50, 41, 0.45, INK.leaf, { skin: T, hat: INK.bamboo, robe: false, look: -0.8 }); for (const x of [60, 66, 71]) p.paint(limb(x, 41, 0.6, x, 34, 0.5), L).paint(ellipse(x, 31, 3, 3.4), INK.leaf, { tone: 0.7 }); for (const x of [22, 48, 74]) p.paint(limb(x, 9, 1.2, x, 45, 1.2), R, { tone: 0.4 }); p.paint(limb(21, 45, 1.2, 75, 45, 1.2), R, { tone: 0.6 });
    zhu(p, 42, 74, 1.65, { stage: 'king', look: 0.4, left: [-4, -11], right: [6, -12] }); desk(p, 44, 72, 32, L); for (const [x, h] of [[20, 5], [27, 8], [64, 9], [71, 6]]) for (let k = 0; k < h; k += 1) p.paint(flat(x - 4, 70 - k * 2, 8, 2), [INK.water, C, INK.leaf][k % 3], { tone: 0.5 }); paper(p, 46, 70, 12, 6); taper(p, 34, 71, 1.1);
    person(p, 82, 94, 1.7, R, { hat: B, robe: true, look: -0.8, left: [-6.4, -14] }); lantern(p, 69, 74, 1.1);
    return p;
  },
  // 젓가락을 대지 않는 밥상
  emptyBowl() {
    const p = palace(); desk(p, 48, 72, 24, R); for (const [x, ink] of [[32, B], [64, B]]) bowl(p, x, 71, 1.3, ink); p.paint(ellipse(48, 70, 8, 2.6), W, { tone: 0.8 }).paint(ellipse(48, 67.6, 6, 3), L, { tone: 0.8 }); goblet(p, 40, 72, 1.1); goblet(p, 57, 72, 1.1); for (let i = 0; i < 2; i += 1) p.paint(limb(24, 66 - i * 5, 0.5, 34, 60 - i * 6, 0.5), G, { tone: 1 });
    zhu(p, 17, 92, 2, { stage: 'king', look: 0.8, right: [6.6, -14], left: [-5, -8] }); ma(p, 78, 93, 2, { ink: R, crown: true, look: -0.7 }); tears(p, 78, 93, 2);
    
    return p;
  },
  // 병상의 마황후와 약그릇
  lastMedicine() {
    const p = room(40, 48, { ink: INK.roof, floor: L, glow: 28 }); p.paint(flat(38, 6, 58, 44), R, { tone: -0.3, detail: (x, y) => (Math.floor(x + Math.sin(y * 0.1) * 2) % 7 === 0 ? -1 : 0.2) }).paint(limb(36, 6, 1.6, 96, 6, 1.6), G, { tone: 0.8 }); for (const x of [38, 94]) p.paint(limb(x, 6, 1.3, x, 80, 1.3), L, { tone: 0.6 });
    p.paint(flat(36, 72, 60, 10), L, { tone: 0.5, detail: planks }); p.paint(curve([[40, 72], [44, 58], [64, 55], [84, 60], [94, 72]]), INK.water, { tone: 0.6, detail: (x, y) => (Math.hypot((x % 9) - 4, (y % 8) - 4) < 1.4 ? 1.6 : 0) }).paint(ellipse(48, 58, 9, 5), C, { tone: 0.8 }); sleeper(p, 50, 50, 8, { skin: INK.pale, hat: INK.iron, side: 1 }); p.paint(limb(62, 62, 2.2, 42, 68, 1.8), INK.pale, { tone: 0.6 });
    zhu(p, 26, 94, 2, { stage: 'king', look: 0.8, beard: INK.iron, right: [6.6, -13], left: [2, -11] }); bowl(p, 40, 70, 1.9, INK.water); tears(p, 26, 94, 2); taper(p, 7, 58, 1.1); desk(p, 8, 58, 8); person(p, 84, 96, 1.2, INK.leaf, { hat: INK.hair, robe: true, look: -0.8, pose: 'fold' }); person(p, 68, 96, 1.1, INK.sand, { hat: INK.hair, robe: true, look: -0.8, pose: 'fold' });
    return p;
  },
  // 바닥까지 늘어진 명단과 텅 빈 걸상들
  longList() {
    const p = room(48, 48, { ink: INK.roof, floor: INK.stone, window: false, glow: 20 }); for (const x of [10, 86]) p.paint(limb(x, 0, 4, x, 64, 4), R, { tone: -1.2 });
    throne(p, 48, 66, 1.15); zhu(p, 48, 58, 1.5, { stage: 'king', sit: true, beard: INK.iron, look: 0, left: [-6, -12], right: [6, -12] });
    p.paint(shape([[40, 54], [57, 54], [58, 66], [62, 78], [54, 88], [60, 96], [38, 96], [32, 86], [40, 76], [38, 66]], { round: 0.1 }), C, { tone: 0.6, detail: (x, y) => (Math.floor(x * 1.2) % 4 === 0 && Math.floor(y * 1.1) % 3 !== 0 ? -2.4 : 0) }); for (const [x, y] of [[45, 72], [52, 84], [44, 92]]) p.paint(ellipse(x, y, 1.8, 1.8), R, { tone: 0.8 });
    for (const [x, y] of [[14, 76], [20, 88], [80, 76], [76, 88]]) { bench(p, x, y, 10); } for (const [x, y, ink] of [[14, 74, S], [80, 74, G], [22, 86, B]]) (ink === B ? p.paint(curve([[x - 4, y], [x - 3, y - 5], [x + 3, y - 5], [x + 4, y]]), B, { tone: 1 }).paint(limb(x - 9, y - 1.4, 0.8, x + 9, y - 1.4, 0.8), B, { tone: 1 }) : horned(p, x, y + 21, 1, ink)); taper(p, 28, 60, 1); taper(p, 68, 60, 1);
    return p;
  },
  // 수레에 실려 온 탕화의 손을 잡은 황제
  oldFriend() {
    const p = dusk(); ridge(p, INK.far, 38, 12, 6, 0.3); hall(p, 20, 46, 0.8, 0); paving(p, 48, INK.stone, 0); willow(p, 92, 58, 1); 
    p.paint(curve([[36, 60], [40, 34], [76, 34], [80, 60]]), INK.leaf, { tone: 0.3, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.9 : 0.1) }).paint(limb(35, 34, 1.4, 81, 34, 1.4), G, { tone: 0.9 }).paint(flat(34, 72, 50, 6), L, { tone: 0.5 }); for (const x of [44, 74]) p.paint(ellipse(x, 83, 10, 10), L, { tone: 0.3 }).paint(ellipse(x, 83, 7.6, 7.6), INK.stone, { tone: -0.6 }).paint(limb(x - 8, 83, 0.8, x + 8, 83, 0.8), L, { tone: 0.6 }).paint(limb(x, 75, 0.8, x, 91, 0.8), L, { tone: 0.6 }).paint(ellipse(x, 83, 2, 2), G, { tone: 0.8 });
    elder(p, 58, 66, 1.45, INK.stone, { sit: true, look: -0.8, left: [-7, -11], right: [4, -9] }); p.paint(curve([[48, 72], [52, 62], [66, 62], [74, 72]]), M, { tone: 0.3 });
    zhu(p, 26, 93, 2.05, { stage: 'king', look: 0.8, beard: INK.silver, right: [9.4, -12.6], left: [-5, -8] }); tears(p, 26, 93, 2.05);
    return p;
  },
  // 마지막 밤, 손자와 종산의 달
  thirtyOneYears() {
    const p = room(42, 52, { ink: INK.roof, floor: INK.stone, window: false, glow: 28 }); p.paint(flat(56, 8, 34, 40), INK.night, { tone: 0.6 }); moon(p, 76, 18, 5); ridge2(p, 57, 89, 47, INK.leaf); for (const [x, y] of [[63, 40], [70, 37], [80, 39]]) p.paint(shape([[x, y - 6], [x + 3, y + 2], [x - 3, y + 2]], { round: 0.2 }), INK.leaf, { tone: -0.8 }); p.paint(flat(72, 38, 6, 5), R, { tone: -0.3 }).paint(shape([[69, 39], [75, 34], [81, 39]], { round: 0.1 }), G, { tone: 0 }); for (const x of [56, 73, 90]) p.paint(limb(x, 7, 1.2, x, 49, 1.2), R, { tone: 0.3 }); p.paint(limb(55, 49, 1.4, 91, 49, 1.4), R, { tone: 0.5 });
    p.paint(flat(0, 66, 62, 9), L, { tone: 0.5 }).paint(curve([[14, 67], [18, 54], [36, 50], [54, 56], [62, 67]]), R, { tone: 0.4, detail: (x, y) => (Math.hypot((x % 10) - 5, (y % 9) - 4) < 1.6 ? 1.5 : 0.1) }).paint(ellipse(14, 54, 10, 5), C, { tone: 0.8 }); sleeper(p, 17, 46, 8.4, { skin: T, hat: INK.silver, side: 1, beard: INK.silver }); p.paint(limb(32, 58, 2.2, 48, 63, 1.8), T, { tone: 0.6 });
    person(p, 60, 92, 1.75, INK.water, { hat: B, robe: true, look: -0.8, left: [-6.4, -15], right: [2, -11] }); tears(p, 60, 92, 1.75); for (const [x, y] of [[82, 78], [90, 84]]) p.paint(flat(x - 6, y, 12, 5), [C, INK.leaf][x % 2] ?? C, { tone: 0.5 }); desk(p, 85, 82, 11); paper(p, 84, 81, 12, 5); taper(p, 92, 81, 1); minister(p, 30, 96, 1.15, M, { look: -0.4, pose: 'fold' }); bowl(p, 47, 90, 1.4, G);
    return p;
  },
};

// 멀리 늘어선 군사와 구경꾼
function line2(p, from, to, y, ink) { for (let x = from; x <= to; x += 5.4) red(p, x, y, 0.5, ink === M ? INK.stone : INK.leaf, { spear: true, sash: ink, look: x < 48 ? 0.8 : -0.8 }); }
function crowdOf(p, from, to, y, s) { const inks = [INK.stone, INK.leaf, INK.sand, INK.water, L]; for (let x = from, i = 0; x < to; x += 7, i += 1) person(p, x, y + (i % 2) * 2, s, inks[i % 5], { skin: T, hat: i % 3 ? INK.hair : C, look: x < 48 ? 0.8 : -0.8 }); }
// 창틀 안에만 보이는 산과 들
function ridge2(p, from, to, base, ink) { p.paint(curve([[from, base], [from, base - 6], [from + (to - from) * 0.25, base - 13], [from + (to - from) * 0.45, base - 8], [from + (to - from) * 0.7, base - 16], [to, base - 7], [to, base]]), ink, { tone: 0.1, clip: (x, y) => x >= from && x <= to && y <= base }); }
function field2(p, from, to, top, bottom) { p.paint(flat(from, top, to - from, bottom - top), INK.sand, { tone: 0.3, detail: (x, y) => (Math.floor(y + x * 0.1) % 4 === 0 ? -1 : 0.1) }); }
