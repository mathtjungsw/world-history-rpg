import { camel, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, person, recliner } from './people.js';
import { FULL, Pixels, cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { banner, ridge, starry, tent } from './scene-parts.js';
import { reeds } from './scenes-belisarius.js';
import { lamp, throne } from './scenes-chandragupta.js';
import { sun, woods } from './scenes-hellas.js';
import { sheet, table } from './scenes-shapur.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { moon, pot, stool } from './scenes-sundiata.js';
import { lodge } from './scenes-theodoric.js';
import { cart, goblet, smoke } from './scenes-timur.js';

// 칼로얀 편의 배경. 붉은 벽돌과 흰 돌을 번갈아 쌓은 교회와 강이 감아 도는 언덕은 터르노보의 모습을 참고했다.
// 켜 둔 등불, 낙타와 두 소년, 까마귀 떼, 수레 삼천 대는 책과 편지에 나온다. 솔빗과 물그릇은 게임용 각색이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.sand, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, Q = INK.yellow, Y = INK.ginger, S = INK.steel, T = INK.stone;
const K = INK.asenid, F = INK.latinos, P = INK.romaioi, X = INK.terracotta;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const day = (tone = 0.9) => new Pixels().paint(FULL, INK.far, { tone, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 8) - 0.5) * 1.3 });

// ---- 땅과 집

const land = (p, y, ink = V, tone = -0.2) => p.paint(flat(0, y, 96, 97 - y), ink, { tone, detail: (x, v) => (cloud(x * 0.9, v * 1.8, 9, 5) - 0.5) * 1.7 });
const hill = (p, pts, ink = V, tone = 0) => p.paint(curve(pts), ink, { tone, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.6 });
const water = (p, top, bottom, tone = 0.4) => p.paint(flat(0, top, 96, bottom - top), A, { tone, detail: (x, y) => (mod(y + Math.sin(x * 0.3) * 1.4, 5) === 0 ? 1.1 : -0.1) });
const grass = (p, list) => { for (const [x, y, s = 1] of list) for (const t of [-3, 0, 3]) p.paint(limb(x, y, 0.5 * s, x + t * s, y - 6 * s, 0.3 * s), V, { tone: 0.7 }); };
// 벽돌과 흰 돌을 줄지어 쌓은 둥근 지붕의 교회
const chapel = (p, x, y, s, tone = 0) => {
  p.paint(flat(x - 11 * s, y - 15 * s, 22 * s, 15 * s), C, { tone: tone + 0.3, detail: (u, v) => (mod((v - y) / s, 4) < 1.6 ? -1.9 : 0.2) }).paint(shape([[x - 13 * s, y - 14 * s], [x, y - 20 * s], [x + 13 * s, y - 14 * s]], { round: 0.05 }), X, { tone: tone + 0.3 });
  p.paint(flat(x - 4.4 * s, y - 25 * s, 8.8 * s, 8 * s), C, { tone: tone + 0.2, detail: (u, v) => (mod((v - y) / s, 3) < 1 ? -1.9 : 0.2) }).paint(curve([[x - 6 * s, y - 24 * s], [x - 5 * s, y - 29 * s], [x, y - 32 * s], [x + 5 * s, y - 29 * s], [x + 6 * s, y - 24 * s]]), X, { tone: tone + 0.6 });
  p.paint(limb(x, y - 31 * s, 0.6 * s, x, y - 38 * s, 0.6 * s), G, { tone: tone + 1.2 }).paint(limb(x - 2.2 * s, y - 35.6 * s, 0.6 * s, x + 2.2 * s, y - 35.6 * s, 0.6 * s), G, { tone: tone + 1.2 });
  p.paint(curve([[x - 2.8 * s, y], [x - 2.8 * s, y - 7 * s], [x, y - 10 * s], [x + 2.8 * s, y - 7 * s], [x + 2.8 * s, y]]), B, { tone }).paint(flat(x - 1 * s, y - 23.4 * s, 2 * s, 4.4 * s), B, { tone });
  for (const t of [-7, 7]) p.paint(flat(x + (t - 1.2) * s, y - 10 * s, 2.4 * s, 4.4 * s), B, { tone: tone + 0.1 });
};
const wallK = (p, y, h, { from = -2, to = 98, tone = 0, towers = [], gate = null, ink = T } = {}) => {
  p.paint(flat(from, y - h, to - from, h), ink, { tone: tone + 0.3, detail: (u, v) => (mod(v - y, 4) === 0 || mod(u + mod((v - y) / 4, 2) * 4, 8) === 0 ? -0.8 : 0.15) }); for (let x = from; x < to; x += 5) p.paint(flat(x, y - h - 2.4, 3, 2.8), ink, { tone: tone + 0.5 });
  for (const [x, w, k] of towers) { p.paint(flat(x - w / 2, y - k, w, k), ink, { tone: tone + 0.6, detail: (u, v) => (mod(v - y, 4) === 0 ? -0.8 : 0.15) }); for (let q = x - w / 2; q < x + w / 2 - 1; q += 4) p.paint(flat(q, y - k - 2.4, 2.4, 2.8), ink, { tone: tone + 0.8 }); p.paint(flat(x - 1, y - k + 5, 2, 4), B, { tone }); }
  if (gate !== null) p.paint(curve([[gate - 6, y], [gate - 6, y - h * 0.5], [gate, y - h * 0.82], [gate + 6, y - h * 0.5], [gate + 6, y]]), B, { tone: tone - 0.1 });
};
// 강이 감아 도는 터르노보의 언덕
const tarnovo = (p, y, tone = 0) => { hill(p, [[-4, y + 10], [6, y - 4], [26, y - 12], [50, y - 15], [74, y - 11], [92, y - 2], [100, y + 10]], V, tone); wallK(p, y - 6, 6, { from: 18, to: 80, tone, towers: [[20, 7, 12], [78, 7, 12]], gate: 34 }); chapel(p, 52, y - 11, 0.75, tone); for (const [x, s] of [[36, 0.8], [66, 0.8]]) house(p, x, y - 10, s, tone); };
const house = (p, x, y, s, tone = 0) => p.paint(flat(x - 6 * s, y - 7 * s, 12 * s, 7 * s), W, { tone: tone - 0.1 }).paint(shape([[x - 8 * s, y - 6.4 * s], [x, y - 12 * s], [x + 8 * s, y - 6.4 * s]], { round: 0.05 }), X, { tone: tone + 0.4 }).paint(flat(x - 1.4 * s, y - 5 * s, 2.8 * s, 5 * s), L, { tone });
// 나무 기둥과 여물통이 있는 마구간
const stall = () => {
  const p = new Pixels().paint(FULL, L, { tone: -0.5, detail: (x) => (mod(x, 9) === 0 ? -0.9 : 0.15) }); p.paint(flat(38, 6, 20, 26), INK.far, { tone: 1.4 }); for (const x of [38, 48, 57]) p.paint(limb(x, 5, 1, x, 33, 1), L, { tone: 0.6 }); p.paint(limb(0, 3, 2.6, 96, 3, 2.6), L, { tone: 0.4 });
  p.paint(flat(0, 74, 96, 23), D, { tone: 0.1, detail: (x, y) => (mod(x * 1.7 + y * 3.1, 7) < 1 ? 1 : (cloud(x, y * 2, 6, 3) - 0.5) * 1.4) }); return p;
};
const hay = (p, x, y, s) => p.paint(curve([[x - 12 * s, y], [x - 9 * s, y - 8 * s], [x, y - 12 * s], [x + 9 * s, y - 8 * s], [x + 12 * s, y]]), Q, { tone: 0, detail: (u, v) => (mod(u * 1.4 + v * 0.7, 5) < 1 ? 1 : mod(u - v, 7) < 1 ? -1 : 0) });
const combOn = (p, x, y, s) => { p.paint(shape([[x - 6 * s, y - 2 * s], [x + 6 * s, y - 2.4 * s], [x + 6 * s, y + 0.4 * s], [x - 6 * s, y + 0.8 * s]], { round: 0.3 }), L, { tone: 1 }); for (let k = 0; k < 6; k += 1) p.paint(limb(x + (-5 + k * 2) * s, y, 0.45 * s, x + (-5 + k * 2) * s, y + 4 * s, 0.35 * s), D, { tone: 1 }); };
const crownOn = (p, x, y, s) => { p.paint(shape([[x - 5 * s, y], [x - 5.6 * s, y - 5 * s], [x - 2.8 * s, y - 2.6 * s], [x, y - 6.4 * s], [x + 2.8 * s, y - 2.6 * s], [x + 5.6 * s, y - 5 * s], [x + 5 * s, y]], { round: 0.1 }), Q, { tone: 1.1 }).paint(ellipse(x, y - 1.8 * s, 0.9 * s, 0.9 * s), R, { tone: 1, edge: false }); };
const crowK = (p, x, y, s) => p.paint(curve([[x - 6 * s, y - 3 * s], [x - 1.4 * s, y - 0.8 * s], [x, y - 1.6 * s], [x + 1.4 * s, y - 0.8 * s], [x + 6 * s, y - 3 * s], [x + 1.6 * s, y + 1.2 * s], [x, y + 3 * s], [x - 1.6 * s, y + 1.2 * s]]), B, { tone: 0.3 });
const helmK = (p, x, y, s) => p.paint(curve([[x - 5 * s, y], [x - 4.6 * s, y - 6 * s], [x, y - 9 * s], [x + 4.6 * s, y - 6 * s], [x + 5 * s, y]]), S, { tone: 0.8 }).paint(limb(x, y - 7 * s, 0.7 * s, x, y + 1.6 * s, 0.7 * s), S, { tone: 1.2 }).paint(limb(x - 5 * s, y, 0.7 * s, x + 5 * s, y, 0.7 * s), G, { tone: 0.9 });

// ---- 사람

const lifted = (y, s, more) => y + (more.sit ? 6.4 : 0) * s;
const beardOn = (p, x, y, s, ink, long = 1.2) => p.paint(curve([[x - 2.8 * s, y - 19.4 * s], [x - 1 * s, y - 18.6 * s], [x + 1 * s, y - 18.6 * s], [x + 2.8 * s, y - 19.4 * s], [x + 2 * s, y - 16.6 * s], [x, y - (15.6 - long) * s], [x - 2 * s, y - 16.6 * s]]), ink, { tone: 0.6 });
const man = (p, x, y, s, ink, { beard = null, long = 1.2, on = null, hat = L, ...more } = {}) => {
  person(p, x, y, s, ink, { skin: INK.pale, hat, robe: false, legs: L, ...more }); const v = lifted(y, s, more); if (beard && !more.back) beardOn(p, x, v, s, beard, long);
  if (on === 'crown') crownOn(p, x, v - 23 * s, 0.75 * s);
  if (on === 'mail') p.paint(curve([[x - 4.4 * s, v - 17 * s], [x - 4.4 * s, v - 23 * s], [x, v - 27.4 * s], [x + 4.4 * s, v - 23 * s], [x + 4.4 * s, v - 17 * s], [x + 2.6 * s, v - 18 * s], [x + 2.8 * s, v - 22 * s], [x, v - 23.4 * s], [x - 2.8 * s, v - 22 * s], [x - 2.6 * s, v - 18 * s]]), S, { tone: 0.6, detail: (a, b) => (mod(a + b, 3) === 0 ? -0.7 : 0.2) });
  if (on === 'felt') p.paint(shape([[x - 4 * s, v - 22.4 * s], [x - 0.6 * s, v - 31 * s], [x + 1.4 * s, v - 31 * s], [x + 4 * s, v - 22.4 * s]], { round: 0.3 }), Y, { tone: 0.8 }).paint(limb(x - 4.4 * s, v - 22.6 * s, 0.8 * s, x + 4.4 * s, v - 22.6 * s, 0.8 * s), H, { tone: 0.6 });
  if (on === 'knit') p.paint(curve([[x - 4 * s, v - 22.4 * s], [x - 3 * s, v - 26.8 * s], [x, v - 28 * s], [x + 3 * s, v - 26.8 * s], [x + 4 * s, v - 22.4 * s]]), D, { tone: 0.8 });
};
const kal = (p, x, y, s, { young = false, crown = !young, ...more } = {}) => man(p, x, y, s, young ? C : K, { beard: young ? null : L, long: 1.6, on: crown ? 'crown' : null, robe: !young, ...more });
const groom = (p, x, y, s, more = {}) => man(p, x, y, s, V, { on: 'knit', beard: Y, long: 0.4, ...more });
const priest = (p, x, y, s, ink = N, { beard = W, ...more } = {}) => { man(p, x, y, s, ink, { robe: true, hat: beard, beard, long: 2.8, ...more }); if (!more.back) p.paint(limb(x, lifted(y, s, more) - 13.6 * s, 0.5 * s, x, lifted(y, s, more) - 5 * s, 0.7 * s), W, { tone: 0.8 }); };
const knight = (p, x, y, s, ink = F, more = {}) => man(p, x, y, s, ink, { on: 'mail', ...more });
const greekK = (p, x, y, s, more = {}) => man(p, x, y, s, P, { robe: true, hat: B, beard: B, skin: INK.skin, ...more });
const kid = (p, x, y, s, ink, more = {}) => man(p, x, y, s, ink, { ...more });

export const KALOYAN = {
  // 말에게 바르는 약을 바르는 두 사람
  klStable() {
    const p = stall(); standing(p, 76, 78, 1.7, Y, { mane: B }); standing(p, 18, 70, 1.15, W, { mane: E }); hay(p, 88, 95, 1); kal(p, 38, 93, 1.8, { young: true, look: 0.8, left: [-5, -10] }); p.paint(limb(40.6, 57, 0.7, 43, 61, 0.7), R, { tone: 0.8 });
    groom(p, 58, 94, 1.75, { look: -0.8, left: [-7, -17], right: [4, -11] }); pot(p, 70, 95, 0.9, X); combOn(p, 23, 90, 1.1); return p;
  },
  // 문을 등진 빈 의자 둘
  klBrothers() {
    const p = lodge({ night: true }); p.paint(flat(38, 20, 20, 40), N, { tone: 0.6 }).paint(flat(36, 18, 2.4, 42), L, { tone: 0.8 }).paint(flat(58, 18, 2.4, 42), L, { tone: 0.8 }); moon(p, 48, 30, 3); for (const x of [31, 66]) throne(p, x, 74, 1.05, K); p.paint(limb(27, 74, 0.7, 36, 66, 0.7), D, { tone: 0.6 }); lamp(p, 48, 76, 14);
    priest(p, 14, 94, 1.75, N, { look: 0.8, right: [7, -14] }); kal(p, 82, 94, 1.8, { crown: false, look: -0.8, pose: 'down' }); return p;
  },
  // 점심상 앞의 포로와 빈 저울
  klRansom() {
    const p = lodge(); table(p, 48, 90, 54, 15); for (const [x, y] of [[36, 74], [46, 73.4]]) p.paint(ellipse(x, y, 4.4, 1.8), Y, { tone: 0.8 }).paint(ellipse(x, y - 1.6, 3, 1.8), x > 40 ? D : X, { tone: 0.8 }); goblet(p, 55, 74, 1); sheet(p, 66, 72, 8, 8, D);
    greekK(p, 20, 94, 1.8, { look: 0.8, right: [7, -13], left: [-4, -9] }); kal(p, 82, 94, 1.8, { look: -0.8, pose: 'fold' }); groom(p, 56, 68, 1.05, { look: 0.6 }); return p;
  },
  // 메워진 해자와 넘어진 나무 기계
  klDitch() {
    const p = gloom(); water(p, 40, 47, -0.4); wallK(p, 56, 14, { to: 38, tone: -0.4, towers: [[14, 11, 24]] }); wallK(p, 56, 12, { from: 68, tone: -0.4, towers: [[86, 11, 22]] }); for (const [x, y, r] of [[40, 54, 5], [48, 55, 6], [57, 55, 5], [64, 54, 5], [52, 51, 4], [44, 50, 3.4]]) p.paint(ellipse(x, y, r, r * 0.8), T, { tone: -0.1 + mod(x, 3) * 0.2 }); land(p, 56, L, -0.4); p.paint(curve([[-4, 78], [6, 69], [40, 67], [70, 69], [100, 74], [100, 84], [-4, 84]]), H, { tone: 0.1, detail: (x, y) => (cloud(x, y, 4, 3) - 0.5) * 2 });
    for (const [a, b, c, d] of [[52, 60, 88, 66], [52, 60, 56, 74], [88, 66, 90, 78], [56, 74, 90, 78]]) p.paint(limb(a, b, 1.4, c, d, 1.4), L, { tone: 0.8 }); kal(p, 22, 95, 1.75, { look: 0.8, pose: 'down' }); groom(p, 44, 95, 1.7, { look: 0.8, right: [5, -9] }); standing(p, 76, 95, 1.2, Y, { mane: B }); return p;
  },
  // 저울 대신 편지 두 통
  klLetters() {
    const p = lodge(); table(p, 48, 92, 60, 16); sheet(p, 36, 74, 15, 10, D); sheet(p, 58, 74, 15, 10, C); p.paint(ellipse(36, 78, 1.8, 1.4), R, { tone: 1 }).paint(ellipse(58, 78, 1.8, 1.4), I, { tone: 1 }); crownOn(p, 47, 66, 0.5); priest(p, 14, 94, 1.8, V, { beard: L, look: 0.8, right: [7, -13] }); priest(p, 84, 94, 1.75, N, { look: -0.8, left: [-6, -10], right: [4, -9] }); kal(p, 48, 68, 1.35, { crown: false, look: 0 }); return p;
  },
  // 강 하나를 사이에 두고 손을 흔드는 사람들
  klBridge() {
    const p = day(); ridge(p, INK.far, 42, 8, 5, -0.4); hill(p, [[-6, 56], [10, 44], [44, 47], [100, 50], [100, 58]], V, -0.3); for (const x of [14, 26, 38, 70]) man(p, x, 55, 0.65, [K, V, C, Y][mod(x, 4)], { pose: 'raise', on: 'knit' }); banner(p, K, 52, 54, 16); water(p, 55, 76); land(p, 75, V, 0); reeds(p, [6, 12, 80, 90], 78, 12);
    man(p, 30, 95, 1.7, B, { robe: true, hat: E, look: 0.6, pose: 'raise' }); p.paint(flat(42, 88, 15, 8), L, { tone: 0.7 }).paint(limb(42, 89, 0.9, 57, 89, 0.9), G, { tone: 1 }); crownOn(p, 49.5, 87, 0.9); for (const x of [68, 84]) knight(p, x, 95, 1.6, R, { look: -0.8, spear: true }); return p;
  },
  // 왕관과 낙타와 두 소년
  klCrown() {
    const p = day(); tarnovo(p, 52); land(p, 58, D, 0.1); camel(p, 80, 82, 1.35, { load: R }); kal(p, 36, 90, 1.75, { crown: false, look: -0.6, pose: 'down' }); man(p, 16, 91, 1.75, B, { robe: true, hat: E, look: 0.8, right: [8, -22], left: [4, -19] }); crownOn(p, 32, 50, 0.95); kid(p, 57, 95, 1.15, A, { look: 0.8, right: [6, -16] }); kid(p, 72, 96, 1.1, C, { hat: Y, look: -0.6 }); sheet(p, 65, 76, 7, 5, D); banner(p, K, 92, 74, 26); return p;
  },
  // 문 앞에서 기다리는 귀족들
  klServant() {
    const p = lodge({ night: true }); throne(p, 76, 80, 1.3, K); kal(p, 76, 86, 1.75, { sit: true, look: -0.8, pose: 'fold' }); for (const [x, y, s] of [[14, 84, 1.4], [30, 88, 1.55]]) greekK(p, x, y, s, { look: 0.8, pose: 'down' }); greekK(p, 48, 95, 1.75, { look: 0.8, right: [7, -13], left: [-4, -10], beard: E, hat: E }); lamp(p, 93, 94, 26); return p;
  },
  // 등불을 켜 둔 빈 천막들
  klLamps() {
    const p = starry(); wallK(p, 48, 9, { tone: -1, towers: [[30, 8, 15], [64, 8, 15]] }); land(p, 48, V, -1); for (const [x, y, s] of [[12, 60, 0.9], [34, 56, 0.7], [56, 58, 0.8], [78, 56, 0.7], [90, 64, 1]]) { p.paint(shape([[x - 9 * s, y], [x, y - 13 * s], [x + 9 * s, y]], { round: 0.05 }), C, { tone: -0.7 }).paint(shape([[x - 3 * s, y], [x, y - 9 * s], [x + 3 * s, y]], { round: 0 }), Q, { tone: 1.2 }); }
    for (let k = 0; k < 9; k += 1) man(p, 36 + k * 7, 70 - k * 0.5, 0.55, B, { back: true, stride: 1 }); hill(p, [[-6, 98], [-6, 80], [24, 73], [52, 79], [70, 98]], V, -1.2); kal(p, 20, 93, 1.7, { look: 0.8, pose: 'fold' }); man(p, 42, 95, 1.6, Y, { on: 'felt', beard: B, long: 0.2, skin: INK.tan, look: 0.8, pose: 'point' }); return p;
  },
  // 산 위의 성채와 길에 남은 신발
  klOath() {
    const p = gloom(); hill(p, [[-6, 66], [20, 46], [40, 30], [58, 28], [78, 46], [102, 64]], T, -0.4); wallK(p, 36, 9, { from: 34, to: 64, tone: -0.1, towers: [[36, 7, 14], [62, 7, 14]], gate: 49 }); smoke(p, 56, 26, 0.8); land(p, 62, L, -0.3); p.paint(curve([[44, 62], [54, 62], [66, 78], [60, 97], [20, 97], [38, 78]]), D, { tone: -0.2 });
    for (const [x, y, t] of [[34, 90, 0], [44, 82, 1], [50, 92, 1], [48, 73, 0], [38, 95, 1]]) p.paint(curve([[x - 4, y], [x - 4, y - 3], [x - 1, y - 4], [x + 1, y - 2], [x + 4, y - 1], [x + 4, y + 0.6]]), L, { tone: 0.4 + t * 0.5 }); kal(p, 80, 94, 1.75, { look: -0.8, pose: 'down' }); groom(p, 14, 94, 1.7, { look: 0.8 }); return p;
  },
  // 콩 한 줌과 승리 소식
  klRousion() {
    const p = stall(); standing(p, 22, 80, 1.55, H, { mane: B }); kal(p, 48, 94, 1.75, { crown: false, look: -0.8, left: [-8, -14], right: [4, -9] }); for (const [x, y] of [[33, 71], [35.4, 70.4], [34, 69.4]]) p.paint(ellipse(x, y, 1.3, 1), V, { tone: 1 }); priest(p, 70, 95, 1.7, N, { look: -0.8, left: [-5, -13] }); sheet(p, 61, 73, 8, 9, D); greekK(p, 88, 90, 1.45, { look: -0.8, pose: 'fold' }); return p;
  },
  // 하늘에서 부딪치는 까마귀 떼와 강가의 새 마을
  klCrows() {
    const p = dusk(); for (let k = 0; k < 26; k += 1) { const north = k < 14; crowK(p, (north ? 10 : 62) + mod(k * k * 7 + k * 3, north ? 44 : 30), 6 + mod(k * k * 5 + k * 11, 30), 0.55 + mod(k * 5, 4) * 0.13); }; ridge(p, V, 50, 5, 3, -0.8); water(p, 50, 62, 0); land(p, 61, D, -0.4); for (const [x, y, s] of [[14, 70, 1], [84, 70, 1.05], [70, 66, 0.8]]) house(p, x, y, s, -0.3);
    p.paint(limb(50, 76, 0.9, 50, 58, 0.9), L, { tone: 0.6 }).paint(flat(41, 56, 18, 7), D, { tone: 0.9 }).line(L, 0, 43, 58.4, 57, 58.4, 0.6).line(L, 0, 43, 60.6, 54, 60.6, 0.6); gown(p, 30, 95, 1.7, N, W, { look: 0.8 }); kid(p, 46, 95, 1.05, R, { hat: D, look: 0.8, right: [5, -18] }); greekK(p, 72, 95, 1.7, { look: -0.8, pose: 'down' }); return p;
  },
  // 빈 탑의 물그릇
  klTower() {
    const p = new Pixels().paint(FULL, T, { tone: -0.9, detail: (x, y) => (mod(y, 9) === 0 || mod(x + mod(y / 9, 2) * 7, 14) === 0 ? -0.9 : 0.15) }); p.paint(curve([[40, 34], [40, 16], [48, 9], [56, 16], [56, 34]]), INK.far, { tone: 1.2 }); for (const x of [44, 48, 52]) p.paint(limb(x, 11, 0.8, x, 34, 0.8), I, { tone: 0.2 }); p.paint(shape([[41, 34], [55, 34], [72, 78], [34, 78]], { round: 0 }), INK.far, { tone: 0.1, edge: false });
    p.paint(flat(0, 76, 96, 21), T, { tone: -0.3, detail: (x, y) => (mod(x + y, 13) === 0 ? -0.8 : 0) }); stool(p, 52, 82, 1); p.paint(curve([[46, 73], [59, 73], [57, 78], [48, 78]]), Y, { tone: 0.6 }).paint(ellipse(52.5, 73, 6.4, 1.6), A, { tone: 1 }); hay(p, 84, 88, 1); p.paint(limb(78, 60, 0.8, 78, 76, 0.8), I, { tone: 0.6 }).paint(ellipse(78, 78, 2.6, 2.2), I, { tone: 0.6 }); kal(p, 18, 94, 1.8, { look: 0.8, pose: 'down' }); groom(p, 36, 90, 1.3, { look: 0.8, right: [5, -11] }); return p;
  },
  // 두 리그를 이은 수레의 줄
  klCarts() {
    const p = day(); ridge(p, INK.far, 40, 12, 7, -0.4); hill(p, [[-6, 60], [10, 44], [34, 50], [60, 44], [102, 54], [102, 66]], V, -0.2); land(p, 58, V, 0.1); p.paint(curve([[70, 50], [76, 50], [60, 62], [98, 78], [98, 92], [40, 72], [44, 60]]), D, { tone: 0 }); for (const [x, y, s] of [[72, 53, 0.35], [62, 58, 0.45], [56, 65, 0.6], [74, 76, 0.85]]) { cart(p, x, y, s); p.paint(curve([[x - 10 * s, y - 9 * s], [x - 4 * s, y - 16 * s], [x + 8 * s, y - 14 * s], [x + 12 * s, y - 9 * s]]), [R, C, A, Y][mod(x, 4)], { tone: 0.6 }); }
    gown(p, 14, 94, 1.7, N, W, { look: 0.8 }); kid(p, 30, 95, 1.05, R, { hat: D, look: 0.8, right: [5, -15] }); knight(p, 50, 95, 1.7, Q, { on: 'crown', beard: Y, hat: Y, look: -0.8, left: [-6, -11] }); return p;
  },
  // 벗어 둔 갑옷과 주인 없는 말
  klMarquis() {
    const p = gloom(); ridge(p, T, 50, 16, 9, -0.5); woods(p, [[8, 56, 1], [88, 55, 1.1]], -0.3); land(p, 56, V, -0.6); standing(p, 70, 80, 1.4, W, { saddle: R, mane: E }); p.paint(curve([[18, 86], [20, 72], [27, 68], [34, 68], [41, 72], [43, 86], [30, 89]]), S, { tone: 0.4, detail: (x, y) => (mod(x + y, 3) === 0 ? -0.8 : 0.2) }); helmK(p, 31, 65, 1.1); p.paint(limb(52, 92, 0.8, 74, 88, 0.8), L, { tone: 0.9 }).paint(shape([[74, 86], [80, 87], [74, 90]], { round: 0.1 }), I, { tone: 1.2 });
    for (const t of [-1, 1]) p.paint(limb(52, 92, 0.7, 48, 92 + t * 2, 1), R, { tone: 0.8 }); return p;
  },
  // 아침의 천막에서 허공을 빗는 손
  klTent() {
    const p = tent(K); p.paint(shape([[40, 30], [56, 30], [60, 62], [36, 62]], { round: 0.05 }), INK.dawn, { tone: 1.6 }); wallK(p, 60, 7, { from: 38, to: 58, tone: 0.5, towers: [[48, 6, 13]] }); recliner(p, 40, 84, 1.7, K, { hat: L, skin: INK.pale }); combOn(p, 56, 62, 1); groom(p, 82, 94, 1.75, { look: -0.8, left: [-6, -11] }); p.paint(limb(10, 92, 0.8, 16, 34, 0.8), L, { tone: 0.8 }).paint(shape([[14, 34], [16.6, 25], [18.6, 34]], { round: 0.2 }), S, { tone: 1.2 }); return p;
  },
  // 오늘의 터르노보
  klComb() {
    const p = day(); sun(p, 78, 18, 6); tarnovo(p, 50); water(p, 58, 68, 0.6); land(p, 67, V, 0.2); grass(p, [[8, 90], [88, 92], [78, 82]]); p.paint(flat(22, 84, 50, 4), L, { tone: 0.8 }); for (const x of [26, 68]) p.paint(limb(x, 87, 1.2, x, 95, 1.2), L, { tone: 0.6 });
    gown(p, 36, 94, 1.7, N, W, { look: 0.8 }); kid(p, 58, 94, 1.15, R, { hat: D, look: -0.8, left: [-5, -15] }); camel(p, 84, 88, 0.42, { load: R }); return p;
  },
};
