import { ox } from './beasts.js';
import { INK } from './palette.js';
import { elephant, gown, kneeler, person, rider, sleeper } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, ridge, starry, tent, waves } from './scene-parts.js';
import { day, earth, pot, tuft } from './scenes-chandragupta.js';
import { column, court, field, house, palm, paving, sun, temple, wall, woods } from './scenes-hellas.js';
import { sheet } from './scenes-gustav.js';
import { candle, crowd, table } from './scenes-jeanne.js';
import { tents } from './scenes-saladin.js';
import { bristle, daylight, dusk, galley, gloom } from './scenes-suleiman.js';
import { cart, dust, goblet, smoke, stones, tray } from './scenes-timur.js';

// 셀레우코스 1세 편의 배경. 닻이 새겨진 반지, 붙잡힌 황소, 갈대에 걸린 왕관 끈, 티로스 앞을 지나간 배, 고개마다 타던 불, 주인을 지킨 개는 책에 적힌 대로이고
// 건물과 옷의 생김새, 자리에 놓인 물건은 모두 게임용 각색이다. 죽음은 빈 의자와 덮은 천, 흙에 떨어진 끈으로만 나타냈다.

const { seleucid: P, macedon: M, tan: T, skin: N, hair: H, black: K, leather: L, ginger: G, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sea: S, sand: D, stone: O, night: X, adobe: Z, yellow: Y, bamboo: J, egypt: U } = INK;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 사람

const drape = (x, y, s, ink) => (p) => p.paint(curve([[x - 3.8 * s, y - 16.2 * s], [x - 0.4 * s, y - 16.8 * s], [x + 4 * s, y - 11 * s], [x + 4.6 * s, y - 5 * s], [x + 1.6 * s, y - 8 * s]]), ink, { tone: 0.4 });
const HEAD = {
  none() {},
  // 챙이 납작한 마케도니아 모자
  kausia: (p, x, y, s) => p.paint(ellipse(x, y - 24.4 * s, 5.6 * s, 2 * s), L, { tone: 0.7 }).paint(ellipse(x, y - 25.6 * s, 3.4 * s, 1.2 * s), L, { tone: 1.1 }),
  helm: (p, x, y, s, ink) => p.paint(curve([[x - 1 * s, y - 26 * s], [x - 3.6 * s, y - 31 * s], [x, y - 33 * s], [x + 4.6 * s, y - 31 * s], [x + 6.8 * s, y - 25 * s], [x + 6 * s, y - 19 * s], [x + 4.4 * s, y - 24 * s], [x + 2 * s, y - 27 * s]]), ink, { tone: 0.6 }).paint(curve([[x - 4.2 * s, y - 20.6 * s], [x - 4 * s, y - 25 * s], [x - 2 * s, y - 27.4 * s], [x + 1 * s, y - 27.8 * s], [x + 3.8 * s, y - 25.4 * s], [x + 4.4 * s, y - 20.6 * s], [x + 3.2 * s, y - 22 * s], [x, y - 22.6 * s], [x - 3 * s, y - 22 * s]]), B, { tone: 0.6 }),
  // 하얀 왕관 끈
  king: (p, x, y, s) => p.paint(limb(x - 3.8 * s, y - 23 * s, 0.6 * s, x + 3.8 * s, y - 23 * s, 0.6 * s), W, { tone: 1.2 }).paint(curve([[x + 3.6 * s, y - 23.4 * s], [x + 6.4 * s, y - 20 * s], [x + 6 * s, y - 16 * s], [x + 4.6 * s, y - 19 * s]]), W, { tone: 0.9 }),
  cone: (p, x, y, s, ink) => p.paint(curve([[x - 3.8 * s, y - 22 * s], [x - 2.6 * s, y - 28 * s], [x, y - 31 * s], [x + 2.6 * s, y - 28 * s], [x + 3.8 * s, y - 22 * s], [x, y - 23.4 * s]]), ink, { tone: 0.6 }).paint(limb(x - 3.8 * s, y - 22.6 * s, 0.6 * s, x + 3.8 * s, y - 22.6 * s, 0.6 * s), B, { tone: 1.1 }),
  straw: (p, x, y, s) => p.paint(ellipse(x, y - 23.6 * s, 7 * s, 1.7 * s), D, { tone: 0.7 }).paint(ellipse(x, y - 25.6 * s, 3.4 * s, 2.2 * s), D, { tone: 1 }),
};
// 짧은 옷에 어깨 망토를 걸친 그리스 사람
const greek = (p, x, y, s, ink = P, { cap = 'none', beard = null, long = 0.4, cloth = C, lift = 0, ...more } = {}) => {
  person(p, x, y, s, cloth, { hat: L, robe: false, legs: N, boots: L, ...more, wear: more.back ? undefined : drape(x, y + (more.sit ? 6.4 * s : 0), s, ink) });
  const top = y + (more.sit ? 6.4 * s : 0) + lift;
  if (beard && !more.back) bristle(p, x, top, s, beard, long);
  HEAD[cap](p, x, top, s, ink);
};
// 셀레우코스. 남보다 머리 하나가 크다. old면 센 머리
const sel = (p, x, y, s, { old = false, king = false, ...more } = {}) => greek(p, x, y, s * 1.14, P, { hat: old ? V : L, cap: king ? 'king' : 'none', ...more });
const babylon = (p, x, y, s, ink = W, { trim = S, beard = K, cap = 'cone', ...more } = {}) => {
  person(p, x, y, s, ink, { hat: K, skin: T, robe: true, ...more, wear: () => p.paint(limb(x - 3.4 * s, y - 16 * s, 1 * s, x + 4 * s, y - 4 * s, 1 * s), trim, { tone: 0.7 }) });
  if (beard) bristle(p, x, y, s, beard, 0.9); HEAD[cap](p, x, y, s, ink);
};
const veil = (p, x, y, s, ink) => p.paint(curve([[x - 4.4 * s, y - 15 * s], [x - 4.6 * s, y - 23 * s], [x, y - 27 * s], [x + 4.6 * s, y - 23 * s], [x + 4.4 * s, y - 15 * s], [x + 3 * s, y - 21.6 * s], [x, y - 23.8 * s], [x - 3 * s, y - 21.6 * s]]), ink, { tone: 0.7 });
const woman = (p, x, y, s, ink, { scarf = null, hair = K, ...more } = {}) => { gown(p, x, y, s, ink, hair, more); if (scarf) veil(p, x, y, s, scarf); };
const boy = (p, x, y, s, more = {}) => greek(p, x, y, s, C, { cloth: C, hat: D, ...more });

// ---- 물건

const anchor = (p, x, y, s, ink = I) => p.paint(limb(x, y - 9 * s, 1.3 * s, x, y + 8 * s, 1.3 * s), ink, { tone: 0.9 }).paint(limb(x - 5 * s, y - 5 * s, 1 * s, x + 5 * s, y - 5 * s, 1 * s), ink, { tone: 0.8 }).paint(curve([[x - 8 * s, y + 1 * s], [x - 5 * s, y + 8 * s], [x, y + 11 * s], [x + 5 * s, y + 8 * s], [x + 8 * s, y + 1 * s], [x + 4 * s, y + 5 * s], [x, y + 7 * s], [x - 4 * s, y + 5 * s]]), ink, { tone: 0.8 }).paint(ellipse(x, y - 10.6 * s, 2.6 * s, 2.6 * s), ink, { tone: 1.1 });
const reeds = (p, list, ink = J) => { for (const [x, y, h] of list) for (let i = 0; i < 6; i += 1) { const a = x + (i - 2.5) * 2.1, k = h * (0.7 + noise(i, x, 3) * 0.4); p.paint(limb(a, y, 0.5, a + (i - 2.5) * 0.7, y - k, 0.4), A, { tone: 0.2, edge: false }).paint(ellipse(a + (i - 2.5) * 0.7, y - k, 0.8, 2.4), ink, { tone: 0.4 }); } };
// 계단처럼 쌓은 바빌론의 탑
const ziggurat = (p, x, y, s, tone = 0) => { for (let i = 0; i < 5; i += 1) p.paint(flat(x - (24 - i * 4.4) * s, y - (i + 1) * 7 * s, (48 - i * 8.8) * s, 7 * s), i === 4 ? S : D, { tone: tone + i * 0.12, detail: (a, b) => (mod(a, 5) === 0 ? -0.6 : mod(b, 7) === 0 ? -0.5 : 0.1) }); p.paint(shape([[x - 3 * s, y], [x + 3 * s, y], [x + 1.6 * s, y - 28 * s], [x - 1.6 * s, y - 28 * s]], { round: 0 }), D, { tone: tone + 0.7, detail: (a, b) => (mod(b, 2) === 0 ? -0.7 : 0.1) }); };
const duck = (p, x, y, s, side = 1) => p.paint(ellipse(x, y - 2 * s, 3.8 * s, 2.2 * s), W, { tone: 0.6 }).paint(limb(x + side * 2.6 * s, y - 3 * s, 0.9 * s, x + side * 3.6 * s, y - 6 * s, 1.3 * s), A, { tone: 0.4 }).paint(shape([[x + side * 4.6 * s, y - 6.6 * s], [x + side * 7 * s, y - 5.8 * s], [x + side * 4.6 * s, y - 5 * s]], { round: 0.1 }), Y, { tone: 0.8 });
const cat = (p, x, y, s, ink = G) => { p.paint(ellipse(x, y - 3.4 * s, 3 * s, 3.6 * s), ink, { tone: 0.4 }).paint(ellipse(x, y - 8 * s, 2.4 * s, 2.1 * s), ink, { tone: 0.7 }).paint(limb(x + 2 * s, y - 1 * s, 0.7 * s, x + 6 * s, y - 5 * s, 0.6 * s), ink, { tone: 0.4 }); for (const d of [-1, 1]) p.paint(shape([[x + d * 2.4 * s, y - 9 * s], [x + d * 2 * s, y - 11.6 * s], [x + d * 0.6 * s, y - 9.8 * s]], { round: 0 }), ink, { tone: 0.6 }).dot(K, 0, x + d * 1 * s - 0.3, y - 8.4 * s, 0.7 * s, 0.7 * s); };
const dog = (p, x, y, s, ink = L) => { p.paint(curve([[x - 6 * s, y], [x - 6 * s, y - 5 * s], [x - 1 * s, y - 10 * s], [x + 3 * s, y - 11 * s], [x + 4 * s, y - 5 * s], [x + 4 * s, y]]), ink, { tone: 0.4 }).paint(limb(x + 3 * s, y - 8 * s, 1.1 * s, x + 4 * s, y, 1 * s), ink, { tone: 0.6 }).paint(ellipse(x + 4 * s, y - 13 * s, 3 * s, 2.7 * s), ink, { tone: 0.7 }).paint(limb(x + 5 * s, y - 12.4 * s, 1.5 * s, x + 8.4 * s, y - 11.8 * s, 1.1 * s), ink, { tone: 0.8 }).paint(ellipse(x + 2 * s, y - 12.6 * s, 1.1 * s, 2.7 * s, 12), ink, { tone: -0.2 }).dot(K, 0, x + 5 * s, y - 14 * s, 1 * s, 1 * s).dot(K, 0, x + 9 * s, y - 12.4 * s, 1.1 * s, 1.1 * s).paint(limb(x - 6 * s, y - 1 * s, 0.9 * s, x - 11 * s, y - 3 * s, 0.6 * s), ink, { tone: 0.5 }); };
const figs = (p, x, y, s) => { tray(p, x, y, 7 * s); for (const [a, b] of [[-3, -1], [0, -1.4], [3, -1], [-1.4, -3], [1.6, -3]]) p.paint(ellipse(x + a * s, y + b * s, 1.6 * s, 1.8 * s), M, { tone: -0.2 }); };
const couch = (p, x, y, w, ink, pillow = W) => { p.paint(flat(x, y - 7, w, 6), ink, { tone: 0.4, detail: (a) => (mod(a, 6) === 0 ? -0.8 : 0.2) }).paint(ellipse(x + 5, y - 9, 5.4, 3.4), pillow, { tone: 0.8 }); for (const a of [x + 2, x + w - 3]) p.paint(limb(a, y - 2, 1.2, a, y + 4, 1), L, { tone: 0.6 }); };
const tie = (p, x, y, s) => p.paint(curve([[x - 8 * s, y], [x - 3 * s, y - 2.4 * s], [x + 3 * s, y + 0.6 * s], [x + 8 * s, y - 1.6 * s], [x + 8.4 * s, y + 0.6 * s], [x + 3 * s, y + 2.8 * s], [x - 3 * s, y], [x - 7.6 * s, y + 2.2 * s]]), W, { tone: 1.3 });
const pike = (p, x, y, h) => p.paint(limb(x, y, 0.5, x, y - h, 0.4), L, { tone: 0.5 }).paint(shape([[x, y - h - 4], [x + 1.2, y - h], [x - 1.2, y - h]], { round: 0.2 }), E, { tone: 0.8 });
const hills = (p, base, h, seed, tone = 0) => ridge(p, INK.rock, base, h, seed, tone);
const reflect = (p, x, y, w) => { for (let i = 0; i < 5; i += 1) p.paint(limb(x - w + i * 2, y + i * 3, 0.4, x + w - i * 3, y + i * 3, 0.4), INK.dawn, { tone: 1.4, edge: false }); };

export const SELEUKOS = {
  // 닻이 새겨진 쇠 반지를 아들에게 끼워 주는 어머니
  slRing() {
    const p = day(); hills(p, 46, 14, 3, 0.4); field(p, 46, INK.grass, 0); house(p, 76, 58, 1.5); woods(p, [[8, 60, 1.1]]);
    p.paint(curve([[30, 100], [50, 70], [66, 58], [72, 58], [66, 76], [64, 100]]), D, { tone: 0.3 });
    woman(p, 32, 90, 1.7, A, { look: 0.8, reach: [7.4, -13], hair: L }); sel(p, 62, 92, 1.65, { look: -0.8, left: [-8, -12.4], right: [4, -9] });
    p.paint(ellipse(48.4, 28, 11, 11), I, { tone: 0.6 }).paint(ellipse(48.4, 28, 8.6, 8.6), INK.far, { tone: 1.2 }); anchor(p, 48.4, 27, 0.62); greek(p, 88, 80, 1.3, O, { beard: I, hat: I, look: -0.8, pose: 'hip' }); return p;
  },
  // 황소의 뿔을 두 손으로 붙잡은 사람
  slBull() {
    const p = daylight(); temple(p, 26, 46, 0.62); field(p, 46, D, 0.2); for (const x of [64, 74, 84, 94]) greek(p, x, 58 + (x % 4), 0.85, [M, C, R, O][mod(x, 4)], { look: -0.8, pose: 'fold' });
    greek(p, 90, 86, 1.35, M, { cap: 'king', hat: G, look: -0.8, right: [5, -13] }); dust(p, [[20, 88, 12], [40, 92, 14]], 0.4);
    ox(p, 26, 84, 1.75, L); for (const d of [-1, 1]) p.paint(curve([[44 + d * 2, 60], [44 + d * 7, 57], [44 + d * 8, 50], [44 + d * 5, 55], [44 + d * 1, 57]]), W, { tone: 0.8 });
    sel(p, 62, 90, 1.55, { look: -0.8, left: [-8.6, -17], right: [-5.4, -19], stride: 1.5 }); p.paint(curve([[14, 92], [24, 95], [34, 92], [44, 96], [43, 97.6], [33, 94], [24, 97], [13, 94]]), J, { tone: 0.6 }); return p;
  },
  // 의자에 나란히 앉은 신랑과 신부들
  slWedding() {
    const p = tent(R); for (const x of [12, 32, 52, 72, 92]) p.paint(limb(x, 0, 1.2, x, 46, 1.2), B, { tone: 0.6 });
    p.paint(curve([[0, 0], [96, 0], [96, 9], [84, 15], [72, 9], [60, 15], [48, 9], [36, 15], [24, 9], [12, 15], [0, 9]]), R, { tone: 0.5 }); paving(p, 58, Z, 0.1);
    for (const [x, ink, dress] of [[10, C, Q], [84, C, A]]) { greek(p, x, 66, 1, M, { cap: 'none', sit: true }); woman(p, x + 9, 72, 1, dress, { scarf: W, look: -0.8 }); }
    for (const x of [35, 59]) p.paint(flat(x - 7, 60, 14, 20), B, { tone: 0.2 }).paint(flat(x - 5, 62, 10, 12), R, { tone: 0.3 });
    sel(p, 35, 84, 1.5, { sit: true, look: 0.8 }); woman(p, 60, 91, 1.55, Y, { scarf: Q, look: -0.8, reach: [-6, -12] }); figs(p, 48, 92, 1); return p;
  },
  // 갈대에 걸린 왕관 끈을 향해 헤엄치는 사람
  slDiadem() {
    const p = dusk(); p.paint(flat(0, 34, SIZE, 6), D, { tone: -0.4 }); for (const x of [10, 24]) palm(p, x, 38, 0.6); p.paint(curve([[60, 38], [62, 28], [72, 24], [82, 28], [84, 38]]), O, { tone: 0.1 }).paint(flat(69, 30, 6, 8), K, { tone: 0.4 }); waves(p, S, 38, 0.1); reflect(p, 40, 44, 14);
    galley(p, 22, 62, 0.85, { ink: M, sail: false }); greek(p, 22, 58, 0.8, M, { hat: G, look: 0.9, right: [6, -14] });
    reeds(p, [[62, 56, 20], [78, 60, 26], [92, 58, 22]]); tie(p, 77, 36, 1.1);
    p.paint(ellipse(48, 82, 15, 3), Q, { tone: 1.2 }); p.paint(limb(40, 80, 4, 52, 77, 4), N, { tone: 0.2 }).paint(limb(52, 76, 2, 64, 66, 1.6), N, { tone: 0.5 }).paint(ellipse(56, 70, 5, 5.4), N, { tone: 0.6 }).paint(curve([[50, 70], [51, 64], [57, 63], [62, 67], [56, 67]]), L, { tone: 0.5 }).dot(K, 0, 57, 69, 1.2, 1.4).dot(K, 0, 60, 69, 1.2, 1.4); p.paint(ellipse(34, 85, 12, 2), Q, { tone: 1.4 }); return p;
  },
  // 신전 바닥에서 밤을 새우는 장군들
  slTemple() {
    const p = court(Q, { pillar: Z, floor: O, throne: false }); p.paint(flat(38, 56, 20, 10), Z, { tone: 0.3 }); babylon(p, 48, 57, 1.45, B, { trim: Y, beard: B, hat: B, skin: B }); for (const x of [32, 64]) { p.paint(limb(x, 68, 1, x, 48, 0.8), B, { tone: 0.6 }); candle(p, x, 48); }
    sleeper(p, 20, 86, 5.4, { hat: G }); p.paint(curve([[25, 82], [44, 82], [48, 90], [24, 91]]), M, { tone: 0.4 }); sel(p, 60, 86, 1.5, { sit: true, look: 0.8, pose: 'rest' }); greek(p, 84, 84, 1.35, Z, { sit: true, beard: G, hat: G, look: -0.8 }); return p;
  },
  // 흙빛 강가의 천막과 강 건너의 불
  slNile() {
    const p = starry(); for (const x of [14, 30, 72, 86]) palm(p, x, 42, 0.7, -0.6); p.paint(flat(0, 40, SIZE, 5), D, { tone: -1 }); for (const x of [24, 50, 78]) fire(p, x, 41, 0.28); p.paint(flat(0, 44, SIZE, 24), L, { tone: 0, detail: (x, y) => Math.sin(x * 0.2 + y) * 0.4 + (cloud(x, y * 3, 9, 3) - 0.5) }); for (const x of [24, 50, 78]) reflect(p, x, 47, 4);
    for (const [x, y] of [[34, 56], [66, 52]]) p.paint(curve([[x - 9, y], [x - 2, y - 2], [x + 6, y - 1.6], [x + 9, y], [x + 4, y + 1.4], [x - 4, y + 1.4]]), A, { tone: -1 }).dot(Y, 1, x + 5, y - 1.8, 1.2, 0.9);
    earth(p, 66, D, -0.7); tents(p, [[86, 84, 1.05]], R); reeds(p, [[6, 78, 22]]); greek(p, 62, 92, 1.4, O, { beard: V, hat: V, look: -0.8, right: [4, -9] }); kneeler(p, 32, 90, 1.7, P, { side: 1, hat: L }); p.paint(ellipse(42, 82, 8, 2), L, { tone: 1.2 }); return p;
  },
  // 다리 앞에서 돌을 막아선 두 사람
  slStones() {
    const p = daylight(); hills(p, 44, 16, 6, 0.4); field(p, 44, INK.grass, 0); p.paint(curve([[60, 100], [66, 70], [82, 54], [96, 48], [100, 60], [90, 72], [86, 100]]), S, { tone: 0.4 }); p.paint(shape([[56, 66], [96, 56], [98, 63], [58, 74]], { round: 0.1 }), O, { tone: 0.4, detail: (x, y) => (mod(x, 6) === 0 ? -0.8 : 0.2) });
    greek(p, 80, 62, 1.05, B, { beard: W, hat: W, look: 0.9, stride: 1.4 }); crowd(p, 66, 0.9, -2, 26, -0.1); for (const x of [2, 10, 18]) pike(p, x, 66, 32);
    for (const [x, y] of [[24, 32], [32, 24], [42, 30], [46, 20], [30, 42], [54, 34]]) p.paint(ellipse(x, y, 2.2, 1.9), O, { tone: 0.3 }).paint(limb(x - 3, y + 1, 0.3, x - 8, y + 3, 0.2), W, { tone: 0.4, edge: false });
    greek(p, 40, 91, 1.6, O, { beard: V, hat: V, look: -0.8, left: [-6.6, -21], right: [6, -18] }); p.paint(limb(37, 58.6, 0.7, 43, 57.6, 0.7), K, { tone: 0.4 }); sel(p, 63, 92, 1.55, { look: -0.8, left: [-6.4, -20], right: [6.6, -21] }); return p;
  },
  // 연못의 오리에게 빵을 주는 총독
  slGovernor() {
    const p = day(); ziggurat(p, 70, 50, 0.9, 0.2); wall(p, 42, 10, Z, { towers: [6, 34], to: 44 }); earth(p, 50, D, 0.2); for (const x of [8, 90]) palm(p, x, 66, 1);
    p.paint(ellipse(56, 78, 36, 12), O, { tone: 0.2 }).paint(ellipse(56, 78, 33, 10), Q, { tone: 0.5, detail: (x, y) => Math.sin(x * 0.3 + y * 1.4) * 0.5 }); for (const [x, y, d] of [[46, 78, -1], [60, 74, -1], [70, 82, -1], [54, 85, -1]]) duck(p, x, y, 1, d);
    sel(p, 22, 91, 1.6, { look: 0.8, right: [8.4, -11] }); for (const [x, y] of [[38, 72], [41, 75]]) p.paint(ellipse(x, y, 1, 0.8), J, { tone: 1 }); babylon(p, 84, 92, 1.5, W, { look: -0.8, cap: 'none', beard: null }); return p;
  },
  // 잔칫상 앞에 놓인 장부
  slLedger() {
    const p = court(Z, { pillar: D, floor: Z, rug: S, throne: false }); for (const [x, h] of [[30, 20], [66, 20]]) p.paint(limb(x, 68, 1, x, 68 - h, 0.8), B, { tone: 0.6 }); table(p, 48, 70, 27); figs(p, 34, 70, 0.9); goblet(p, 44, 70, 1); goblet(p, 62, 70, 1);
    for (const [x, y] of [[50, 68], [56, 67]]) p.paint(shape([[x - 3, y - 5], [x + 3, y - 6], [x + 3.4, y + 1], [x - 2.6, y + 2]], { round: 0.2 }), Z, { tone: 1, detail: (a, b) => (mod(b, 2) === 0 ? -0.8 : 0.2) });
    greek(p, 78, 90, 1.65, O, { beard: V, hat: V, look: -0.8, left: [-8, -13] }); p.paint(limb(74.6, 57, 0.8, 80, 55.6, 0.8), K, { tone: 0.4 }); sel(p, 20, 91, 1.6, { look: 0.8, pose: 'fold' }); person(p, 92, 80, 1.1, O, { spear: true, hat: E }); return p;
  },
  // 별 아래를 달리는 쉰 명
  slFifty() {
    const p = starry(); p.paint(ellipse(74, 18, 6, 6), W, { tone: 1.6 }); ridge(p, D, 50, 10, 8, -1); earth(p, 50, D, -0.9); wall(p, 42, 8, Z, { tone: -1, towers: [4, 14], to: 20 });
    for (let i = 0; i < 6; i += 1) rider(p, 26 + i * 11, 60 + (i % 2) * 3, 0.55, [P, O, C][i % 3], [H, INK.horse, L][i % 3], { hat: L, tone: -0.3 }); dust(p, [[18, 88, 14], [34, 92, 10]], -0.4);
    rider(p, 70, 88, 1.55, P, INK.horse, { hat: L }); rider(p, 30, 82, 1.15, C, H, { hat: W }); pot(p, 36.4, 51, 0.7, I); return p;
  },
  // 바닷가 궁전에서 무화과를 권하는 왕
  slGuest() {
    const p = day(); waves(p, S, 40, 0.4); for (const [x, s] of [[24, 0.4], [70, 0.5]]) galley(p, x, 46, s, { ink: U }); paving(p, 60, C, 0.1); p.paint(flat(0, 57, SIZE, 3), C, { tone: 0.6 }); for (const x of [6, 90]) column(p, x, 6, 58, 1.4, C, 0.2); p.paint(curve([[0, 0], [96, 0], [96, 6], [72, 11], [48, 6], [24, 11], [0, 6]]), U, { tone: 0.6 });
    table(p, 48, 74, 12); figs(p, 48, 73, 1.1); greek(p, 26, 90, 1.65, U, { cap: 'king', hat: D, look: 0.8, right: [8, -13] }); sel(p, 71, 91, 1.6, { look: -0.8, left: [-8, -12], cloth: D }); greek(p, 90, 82, 1.1, D, { cloth: W, look: -0.8, pose: 'fold' }); return p;
  },
  // 바닷가의 목수들 앞을 지나가는 함대
  slSails() {
    const p = day(); sun(p, 14, 26, 5); waves(p, S, 36, 0.3); for (const [x, y, s] of [[14, 42, 0.36], [38, 40, 0.3], [60, 42, 0.36], [84, 40, 0.3], [24, 54, 0.62], [76, 54, 0.62]]) galley(p, x, y, s, { ink: P }); galley(p, 46, 66, 0.95, { ink: P }); greek(p, 58, 62, 0.8, P, { hat: L, look: -0.9, right: [5, -20] });
    p.paint(curve([[0, 80], [30, 74], [70, 78], [96, 73], [100, 100], [0, 100]]), D, { tone: 0.3 }); p.paint(curve([[56, 94], [60, 84], [90, 80], [96, 86], [92, 95]]), L, { tone: 0.4, detail: (x) => (mod(x, 5) === 0 ? -1 : 0.2) }); for (let i = 0; i < 6; i += 1) p.paint(limb(60 + i * 6, 94, 0.8, 58 + i * 6.4, 76, 0.7), L, { tone: 0.8 });
    greek(p, 18, 95, 1.35, O, { beard: V, hat: V, look: 0.8, pose: 'fold' }); for (const x of [36, 48]) greek(p, x, 94, 1.05, D, { back: true, cloth: D }); return p;
  },
  // 돌려보내는 천막과 짐수레
  slTent() {
    const p = dusk(); hills(p, 48, 10, 5, -0.3); field(p, 48, D, 0); tents(p, [[14, 58, 0.8], [84, 58, 0.8]], U); for (const x of [34, 44, 54, 64]) pike(p, x, 56, 18);
    cart(p, 50, 80, 1.15); p.paint(curve([[36, 72], [38, 62], [48, 56], [60, 60], [64, 72]]), R, { tone: 0.5, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.2) }).paint(ellipse(54, 58, 7, 3.6, -8), W, { tone: 1 }); ox(p, 82, 78, 0.8, W);
    sel(p, 20, 92, 1.5, { look: 0.8, right: [7, -14] }); greek(p, 40, 95, 1.3, U, { cap: 'king', hat: D, look: -0.8, pose: 'hip' }); return p;
  },
  // 파낸 돌 밑의 닻
  slStone() {
    const p = daylight(); hills(p, 40, 12, 9, 0.3); field(p, 40, D, 0.2); for (let i = 0; i < 9; i += 1) person(p, 8 + i * 10, 52 + (i % 2) * 2, 0.7, [P, C, L][i % 3], { spear: true, hat: B });
    p.paint(ellipse(50, 84, 24, 8), L, { tone: -0.4 }).paint(ellipse(50, 85, 19, 5.6), L, { tone: -1.2 }); p.paint(ellipse(74, 80, 9, 7), O, { tone: 0.4 }); stones(p, 28, 86, 8, 4, 3); anchor(p, 50, 78, 1.05);
    sel(p, 22, 88, 1.55, { look: 0.8, pose: 'hip' }); babylon(p, 87, 92, 1.4, W, { look: -0.8, left: [-6, -15], cap: 'none' }); kneeler(p, 68, 94, 1.2, C, { side: -1, hat: H }); return p;
  },
  // 시든 콩밭 앞의 농부
  slGate() {
    const p = day(); wall(p, 38, 12, Z, { towers: [58, 80], from: 48 }); earth(p, 50, D, 0.2); for (const x of [12, 34]) house(p, x, 51, 0.9);
    for (let r = 0; r < 3; r += 1) for (let i = 0; i < 6; i += 1) { const x = 6 + i * 8 + r * 2, y = 62 + r * 11; pike(p, x, y, 11); p.paint(curve([[x, y], [x + 2, y - 4], [x + 0.6, y - 7], [x + 4, y - 5], [x + 2, y]]), J, { tone: 0 }); }
    greek(p, 40, 91, 1.55, D, { cloth: L, cap: 'straw', beard: D, look: 0.8, pose: 'hip' }); sel(p, 70, 92, 1.6, { look: -0.8, left: [-7, -14] }); woman(p, 90, 82, 1.2, R, { scarf: C, look: -0.8 }); return p;
  },
  // 성채 마당에서 아이들을 다시 만난 사람
  slReunion() {
    const p = daylight(); wall(p, 34, 22, Z, { towers: [10, 86] }); p.paint(curve([[36, 58], [36, 42], [48, 34], [60, 42], [60, 58]]), K, { tone: 0.2 }).paint(shape([[60, 58], [60, 42], [70, 38], [70, 62]], { round: 0 }), L, { tone: 0.5 }); earth(p, 56, D, 0.2);
    greek(p, 40, 64, 0.95, C, { look: 0.8 }); greek(p, 54, 65, 0.95, O, { look: -0.8 }); sel(p, 34, 90, 1.6, { look: 0.8, right: [8, -14] }); boy(p, 55, 91, 1.25, { look: -0.8, pose: 'down' }); woman(p, 80, 90, 1.5, Y, { scarf: Q, look: -0.8 }); for (const [x, y] of [[62, 94], [70, 95], [14, 92], [8, 86], [20, 96]]) duck(p, x, y, 0.8, x > 40 ? -1 : 1); return p;
  },
  // 문이 모두 열린 빈 거리와 고양이
  slEmpty() {
    const p = dusk(); ziggurat(p, 50, 46, 0.7, -0.2); earth(p, 46, D, -0.2); for (const [x, w, h] of [[-4, 26, 46], [74, 26, 46], [22, 13, 28], [61, 13, 28]]) { p.paint(flat(x, 76 - h, w, h), Z, { tone: x < 48 ? 0.3 : -0.1, detail: (a, b) => (mod(b, 5) === 0 ? -0.5 : 0.1) }); p.paint(flat(x + w * 0.35, 76 - h * 0.45, w * 0.34, h * 0.45), K, { tone: 0.3 }); }
    p.paint(shape([[12, 56], [20, 60], [20, 82], [12, 76]], { round: 0 }), L, { tone: 0.6 }); pot(p, 30, 84, 0.9); p.paint(ellipse(66, 90, 6, 2), Z, { tone: 0.2 }); cat(p, 46, 90, 1.5); cat(p, 58, 84, 1.1, K); greek(p, 82, 94, 1.45, P, { beard: I, hat: I, look: -0.8, right: [5, -10] }); sheet(p, 84, 66, 8, 9); return p;
  },
  // 점토판에 보리 값을 적는 사제
  slClay() {
    const p = starry(); p.paint(flat(0, 56, SIZE, 44), Z, { tone: -0.4, detail: (x, y) => (mod(x + mod(y / 5, 2) * 4, 9) === 0 || mod(y, 5) === 0 ? -0.6 : 0.1) }); for (const [x, w] of [[0, 14], [82, 14]]) p.paint(flat(x, 20, w, 38), Z, { tone: -0.6, detail: (a, b) => (mod(b, 5) === 0 ? -0.5 : 0) }); for (const [x, y] of [[26, 44], [70, 47]]) smoke(p, x, y, 0.5);
    table(p, 40, 76, 18, Z); for (const [x, y] of [[28, 72], [48, 72]]) p.paint(shape([[x - 5, y - 6], [x + 5, y - 7], [x + 5, y + 2], [x - 5, y + 3]], { round: 0.3 }), Z, { tone: 1.1, detail: (a, b) => (mod(b, 2) === 0 && mod(a * 1.3, 3) ? -1.2 : 0.2) }); candle(p, 38, 76);
    babylon(p, 20, 93, 1.5, S, { trim: Y, beard: null, cap: 'none', hat: T, look: 0.8, right: [7, -13] }); sel(p, 74, 92, 1.6, { king: true, look: -0.8, pose: 'hip' }); for (const [x, y] of [[90, 92], [84, 96]]) p.paint(curve([[x - 5, y], [x - 5, y - 6], [x, y - 9], [x + 5, y - 6], [x + 5, y]]), J, { tone: 0.5 }).paint(ellipse(x, y - 8, 3, 1), Y, { tone: 1 }); return p;
  },
  // 저절로 시작된 성터 공사
  slCity() {
    const p = day(); sun(p, 80, 14, 6); p.paint(flat(0, 36, SIZE, 10), S, { tone: 0.6 }); earth(p, 45, D, 0.3); for (const x of [6, 92]) palm(p, x, 52, 0.7); for (const [x, w, h] of [[14, 20, 9], [40, 14, 6], [60, 22, 12]]) p.paint(flat(x, 60 - h, w, h), Z, { tone: 0.4, detail: (a, b) => (mod(b, 3) === 0 || mod(a, 5) === 0 ? -0.6 : 0.2) });
    for (let i = 0; i < 7; i += 1) greek(p, 10 + i * 13, 70 + (i % 2) * 3, 0.85, [C, P, D][i % 3], { cloth: D, look: i % 2 ? 0.8 : -0.8, right: [6, -16 + (i % 3) * 3] }); stones(p, 50, 82, 14, 5, 7, Z); sel(p, 24, 94, 1.55, { king: true, look: 0.8, right: [6.4, -14], hat: L }); for (const [x, s] of [[70, 1.4], [86, 1.3]]) babylon(p, x, 95, s, W, { trim: R, beard: I, look: -0.8, pose: 'fold' }); return p;
  },
  // 코끼리 떼 사이의 두 왕
  slElephants() {
    const p = dusk(); sun(p, 50, 24, 7); hills(p, 44, 10, 4, 0); earth(p, 44, D, 0); for (let r = 0; r < 3; r += 1) for (let i = 0; i < 6 - r; i += 1) elephant(p, 8 + r * 8 + i * 17, 52 + r * 7, 0.42 + r * 0.14, { cloth: INK.maurya, tone: -0.4 + r * 0.2 });
    elephant(p, 78, 86, 1.1, { cloth: P }); sel(p, 24, 93, 1.55, { king: true, look: 0.8, right: [7, -17] }); person(p, 48, 93, 1.5, W, { skin: T, hat: W, look: -0.8, robe: false, legs: W, boots: T, wear: () => p.paint(limb(43, 69, 1.4, 53, 76, 1.4), INK.maurya, { tone: 0.6 }) }); p.paint(ellipse(48, 53.6, 6, 3.6), W, { tone: 0.8 }).paint(ellipse(51, 50, 3, 2.6), INK.maurya, { tone: 0.6 }); return p;
  },
  // 우스운 이름을 붙이며 건배하는 잔치
  slToast() {
    const p = court(R, { throne: false, floor: O }); for (const [x, ink] of [[12, Q], [36, R], [62, Y]]) couch(p, x - 6, 74, 24, ink); greek(p, 48, 68, 1.35, B, { cap: 'king', hat: Y, cloth: R, look: 0.8, right: [6, -22] }); goblet(p, 57, 41, 1.2);
    greek(p, 16, 72, 1.15, A, { beard: H, look: 0.8, right: [6, -20] }); goblet(p, 23.4, 51, 1); greek(p, 80, 72, 1.15, S, { beard: I, look: -0.8, left: [-6, -20] }); goblet(p, 73, 51, 1); table(p, 48, 82, 24); figs(p, 40, 81, 0.9); elephant(p, 58, 82, 0.34, { cloth: Y }); return p;
  },
  // 눈 덮인 막사와 코끼리에 기대 자는 병사들
  slWinter() {
    const p = gloom(); hills(p, 42, 18, 7, 0.4); p.paint(flat(0, 44, SIZE, 56), W, { tone: 0.1, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 12, 4) - 0.5) * 1.8 }); for (const x of [10, 30, 50, 70, 90]) p.paint(shape([[x - 9, 56], [x - 7, 48], [x, 43], [x + 7, 48], [x + 9, 56]], { round: 0.1 }), L, { tone: 0.2, detail: (a) => (mod(a, 3) === 0 ? -0.8 : 0.1) }).paint(shape([[x - 8, 48], [x, 42], [x + 8, 48], [x, 45]], { round: 0.2 }), W, { tone: 0.8 });
    elephant(p, 34, 84, 1.25, { cloth: P }); elephant(p, 86, 76, 0.8, { cloth: R }); for (const [x, y] of [[14, 90], [28, 93], [42, 92]]) { sleeper(p, x, y, 3.2, { hat: H }); p.paint(curve([[x + 2, y - 2], [x + 12, y - 3], [x + 14, y + 3], [x + 1, y + 4]]), [R, P, D][mod(x, 3)], { tone: 0.4 }); }
    sel(p, 68, 93, 1.45, { king: true, look: -0.8, left: [-6, -13] }); flakes(p, 34, 5); return p;
  },
  // 쓰러진 왕 곁을 떠나지 않은 한 사람
  slThorax() {
    const p = dusk(); sun(p, 76, 34, 8); hills(p, 48, 8, 3, -0.5); field(p, 48, D, -0.4); for (const [x, t] of [[14, 8], [22, -6], [88, -10]]) p.paint(limb(x, 72, 0.5, x + t, 44, 0.4), L, { tone: 0.2 }); for (const [x, y] of [[8, 78], [92, 84]]) p.paint(ellipse(x, y, 6, 4.6), B, { tone: 0.2 }).paint(ellipse(x, y, 2, 1.6), R, { tone: 0.6 });
    p.paint(curve([[24, 86], [28, 80], [44, 78], [62, 80], [70, 86], [62, 90], [30, 90]]), P, { tone: 0.5, detail: (x, y) => (mod(x + y, 8) === 0 ? -0.9 : 0.2) }); tie(p, 78, 90, 0.7); kneeler(p, 48, 74, 1.3, O, { side: 1, hat: D }); sel(p, 74, 78, 1.45, { king: true, look: -0.8, cloth: C, hat: I, pose: 'fold' }); return p;
  },
  // 갑판 위의 잔치
  slRhosos() {
    const p = day(); hills(p, 34, 16, 5, 0.3); waves(p, S, 36, 0.4); tents(p, [[82, 40, 0.5], [94, 42, 0.4]], P); galley(p, 20, 46, 0.4, { ink: B }); p.paint(limb(48, 66, 1.4, 48, 4, 1.1), L, { tone: 0.5 }).paint(curve([[14, 10], [82, 8], [78, 22], [60, 27], [36, 26], [18, 24]]), C, { tone: 0.5, detail: (x) => (mod(x, 9) === 0 ? -0.8 : 0.2) });
    p.paint(flat(0, 64, SIZE, 36), L, { tone: 0.4, detail: (x, y) => (mod(y, 5) === 0 ? -0.8 : 0.1) }).paint(limb(0, 63, 1.4, SIZE, 63, 1.4), B, { tone: 0.7 }); table(p, 38, 80, 10); figs(p, 38, 79, 0.9); greek(p, 18, 92, 1.55, B, { cap: 'king', hat: Y, cloth: R, look: 0.8, right: [6, -17] }); sel(p, 58, 92, 1.5, { king: true, look: 0.8, right: [6, -11], hat: I }); woman(p, 82, 92, 1.5, R, { hair: Y, look: -0.8, scarf: W, reach: [-6, -12] }); return p;
  },
  // 왕자의 손목을 짚은 의사
  slPulse() {
    const p = court(P, { throne: false, floor: C }); couch(p, 14, 82, 48, Q); sleeper(p, 22, 70, 5.4, { hat: L }); p.paint(curve([[27, 68], [44, 67], [60, 70], [62, 78], [26, 78]]), P, { tone: 0.5, detail: (x) => (mod(x, 7) === 0 ? -0.8 : 0.2) }).paint(limb(32, 70, 1.8, 42, 65, 1.4), N, { tone: 0.6 });
    greek(p, 48, 70, 1.35, C, { cloth: C, robe: true, beard: V, hat: V, look: 0.8, left: [-4, -4.6] }); p.paint(ellipse(42.6, 64.4, 1.8, 1.6), N, { tone: 0.8 }); woman(p, 80, 80, 1.45, R, { hair: Y, scarf: W, look: -0.8 }); sel(p, 66, 95, 1.4, { king: true, hat: I, back: true }); pot(p, 10, 90, 0.8, S); return p;
  },
  // 산길의 굶주린 군대와 밥 실은 수레
  slLetter() {
    const p = gloom(); ridge(p, INK.far, 40, 24, 3, 0.4); hills(p, 50, 14, 8, 0); earth(p, 50, L, 0.2); for (let i = 0; i < 6; i += 1) greek(p, 6 + i * 9, 62 + (i % 2) * 3, 0.8, [R, O, B][i % 3], { cloth: D, cap: i % 2 ? 'helm' : 'none', look: 0.8, pose: 'rest' });
    greek(p, 26, 91, 1.55, R, { cap: 'king', hat: Y, look: 0.8, right: [6.6, -13], left: [-3, -10] }); sheet(p, 33, 66, 9, 11); cart(p, 74, 84, 0.95); for (const [x, y] of [[64, 74], [70, 73], [76, 74], [82, 73], [73, 69]]) p.paint(ellipse(x, y, 4, 2.6), D, { tone: 0.8 }); person(p, 52, 94, 1.25, P, { spear: true, hat: B, look: -0.8 }); return p;
  },
  // 고개마다 타는 모닥불
  slFires() {
    const p = starry(); ridge(p, INK.rock, 50, 26, 4, -0.8); ridge(p, INK.rock, 64, 18, 9, -0.5); p.paint(flat(0, 66, SIZE, 34), A, { tone: -1.6, detail: (x, y) => (cloud(x, y * 1.6, 8, 4) - 0.5) * 2 }); for (const [x, y, s] of [[10, 44, 0.3], [24, 36, 0.3], [40, 42, 0.34], [54, 34, 0.3], [68, 42, 0.34], [82, 36, 0.3], [92, 46, 0.34], [30, 54, 0.44], [62, 56, 0.44], [84, 58, 0.44], [10, 58, 0.44]]) fire(p, x, y, s);
    woods(p, [[8, 94, 1.5], [90, 96, 1.6]], 1); greek(p, 44, 93, 1.45, R, { cap: 'none', hat: Y, back: true }); greek(p, 64, 95, 1.3, O, { hat: K, look: -0.8, left: [-5, -12] }); greek(p, 26, 95, 1.25, D, { hat: L, look: 0.8, pose: 'fold' }); return p;
  },
  // 강가의 사냥터에 혼자 앉은 왕
  slPark() {
    const p = daylight(); hills(p, 40, 10, 6, 0.4); field(p, 40, INK.grass, 0.2); p.paint(curve([[0, 50], [30, 46], [70, 48], [96, 56], [96, 66], [74, 58], [40, 55], [0, 60]]), S, { tone: 0.6 }); woods(p, [[12, 66, 0.9], [84, 76, 1.1]]); tuft(p, [[30, 72], [58, 94], [92, 92]]);
    rider(p, 66, 72, 0.7, C, INK.horse, { run: false, hat: L }); table(p, 52, 82, 10, O); for (const [x, y] of [[48, 80], [55, 79.4], [51, 78]]) p.paint(shape([[x - 1.6, y - 1.6], [x + 1.6, y - 1.8], [x + 1.6, y + 1.4], [x - 1.6, y + 1.6]], { round: 0 }), W, { tone: 0.9 }).dot(K, 0, x - 0.4, y - 0.6, 0.9, 0.9);
    greek(p, 28, 86, 1.55, R, { hat: Y, sit: true, look: 0.8, pose: 'rest' }); for (const x of [78, 92]) person(p, x, 94, 1.15, P, { spear: true, hat: B, back: true }); return p;
  },
  // 문 앞에 도착한 망명 가족
  slRefugees() {
    const p = gloom(); wall(p, 34, 24, C, { towers: [66, 90], from: 56 }); earth(p, 56, D, -0.1); p.paint(flat(72, 42, 11, 18), K, { tone: 0.4 }); hills(p, 52, 12, 5, 0);
    woman(p, 26, 90, 1.5, X, { scarf: X, look: 0.8 }); boy(p, 38, 92, 0.95, { look: 0.8 }); boy(p, 12, 92, 0.85, { look: 0.8 }); greek(p, 8, 78, 1.2, O, { hat: L, look: 0.8, pose: 'fold' }); greek(p, 50, 80, 1.2, R, { hat: G, look: 0.8, pose: 'hip' }); p.paint(limb(46, 51, 0.6, 54, 51, 0.6), B, { tone: 1 });
    sel(p, 74, 92, 1.55, { old: true, king: true, look: -0.8, left: [-7.6, -13] }); figs(p, 57, 72.6, 0.8); greek(p, 92, 92, 1.25, P, { beard: W, hat: W, look: -0.8 }); return p;
  },
  // 들판에서 주인을 지키는 개
  slDog() {
    const p = dusk(); sun(p, 22, 30, 7); hills(p, 46, 8, 4, -0.2); field(p, 46, INK.grass, -0.2); for (const [x, t] of [[70, 7], [80, -8], [90, 5]]) p.paint(limb(x, 66, 0.5, x + t, 42, 0.4), L, { tone: 0.2 }); for (const [x, y] of [[36, 20], [48, 14], [60, 22]]) p.paint(curve([[x - 6, y - 2], [x - 2, y], [x, y - 1], [x + 2, y], [x + 6, y - 2], [x + 2, y + 1.6], [x - 2, y + 1.6]]), K, { tone: 0.4 });
    p.paint(curve([[22, 88], [26, 82], [42, 80], [54, 83], [60, 89], [50, 92], [28, 92]]), O, { tone: 0.4, detail: (x, y) => (mod(x + y, 8) === 0 ? -0.9 : 0.2) }); tuft(p, [[16, 94], [64, 94], [10, 74], [86, 78]]); dog(p, 40, 81, 1.5, L); greek(p, 78, 92, 1.5, D, { cloth: L, cap: 'straw', beard: L, look: -0.8, left: [-7, -9] }); pot(p, 66, 82, 0.7); return p;
  },
  // 길가의 오래된 제단과 흙에 떨어진 왕관 끈
  slAltar() {
    const p = dusk(); sun(p, 50, 38, 9); waves(p, S, 44, 0); reflect(p, 50, 47, 10); galley(p, 20, 52, 0.4, { ink: P, sail: false }); galley(p, 82, 51, 0.36, { ink: P, sail: false }); field(p, 58, INK.grass, -0.4); p.paint(curve([[44, 58], [54, 58], [72, 80], [78, 100], [16, 100], [30, 78]]), D, { tone: 0 });
    for (let i = 0; i < 3; i += 1) p.paint(flat(26 - i * -4, 82 - i * 6, 44 - i * 8, 6, -0.3), O, { tone: 0.1 + i * 0.2 }); p.paint(flat(37, 50, 22, 20), O, { tone: 0.5, detail: (x, y) => (mod(x + mod(y / 5, 2) * 4, 9) === 0 || mod(y, 5) === 0 ? -0.8 : 0.1) }).paint(flat(34, 47, 28, 4), O, { tone: 0.9 }); woods(p, [[8, 84, 1.1], [90, 86, 1.2]]);
    tie(p, 48, 93, 1.3); p.paint(limb(64, 92, 0.7, 80, 84, 0.6), L, { tone: 0.6 }); return p;
  },
};
