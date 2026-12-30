import { ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, ridge, starry, tent, waves } from './scene-parts.js';
import { day, earth, pot } from './scenes-chandragupta.js';
import { column, court, field, house, paving, sun, wall, woods } from './scenes-hellas.js';
import { sheet } from './scenes-gustav.js';
import { crowd, table } from './scenes-jeanne.js';
import { bristle, daylight, dusk, galley, gloom } from './scenes-suleiman.js';
import { cart, dust, goblet, smoke, tray } from './scenes-timur.js';

// 미트리다테스 6세 편의 배경. 긴 꼬리별, 침대 밑에 숨은 왕, 산꼭대기의 불, 흰 말 네 마리의 수레, 금을 실은 노새, 높이 들어 올린 왕은 책에 적힌 대로이고
// 건물과 옷의 생김새, 자리에 놓인 물건은 모두 게임용 각색이다. 학살과 죽음은 닫힌 문과 꺼진 등불, 빈 의자와 덮은 천으로만 나타냈다.

const { pontos: P, macedon: M, tan: T, skin: N, hair: H, black: K, leather: L, ginger: G, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sea: S, sand: D, stone: O, night: X, adobe: Z, yellow: Y, bamboo: J, egypt: U } = INK;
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
// 미트리다테스. 남보다 머리 하나가 크고 머리카락이 어깨까지 물결친다. old면 센 머리
const mi = (p, x, y, s, { old = false, king = true, back = false, ...more } = {}) => {
  const k = s * 1.2, top = y + (more.sit ? 6.4 * k : 0), ink = old ? V : L;
  for (const d of [-1, 1]) p.paint(curve([[x + d * 3 * k, top - 24 * k], [x + d * 5.6 * k, top - 21 * k], [x + d * 5 * k, top - 17.6 * k], [x + d * 5.8 * k, top - 14.4 * k], [x + d * 3.4 * k, top - 14 * k], [x + d * 2.4 * k, top - 19 * k]]), ink, { tone: 0.3 });
  greek(p, x, y, k, P, { hat: ink, cap: king ? 'king' : 'none', back, ...more });
};
// 벗 가이오스. 늘 가방을 멘다
const gaios = (p, x, y, s, { old = false, ...more } = {}) => {
  greek(p, x, y, s, C, { cloth: A, hat: old ? V : H, beard: old ? V : H, long: 0.3, ...more });
  const t = y + (more.sit ? 6.4 * s : 0); p.paint(shape([[x + 2 * s, t - 10 * s], [x + 6.4 * s, t - 10.4 * s], [x + 6.6 * s, t - 6 * s], [x + 2.2 * s, t - 5.6 * s]], { round: 0.2 }), L, { tone: 0.9 });
};
// 통역관 글로타스. 노란 옷에 물빛 두건
const glot = (p, x, y, s, { old = false, ...more } = {}) => { greek(p, x, y, s, Y, { cloth: Y, hat: Q, beard: old ? V : L, long: 0.5, ...more }); p.paint(ellipse(x, y - 24 * s, 4.2 * s, 2.2 * s), Q, { tone: 0.8 }); };
const veil = (p, x, y, s, ink) => p.paint(curve([[x - 4.4 * s, y - 15 * s], [x - 4.6 * s, y - 23 * s], [x, y - 27 * s], [x + 4.6 * s, y - 23 * s], [x + 4.4 * s, y - 15 * s], [x + 3 * s, y - 21.6 * s], [x, y - 23.8 * s], [x - 3 * s, y - 21.6 * s]]), ink, { tone: 0.7 });
const woman = (p, x, y, s, ink, { scarf = null, hair = K, ...more } = {}) => { gown(p, x, y, s, ink, hair, more); if (scarf) veil(p, x, y, s, scarf); };
const boy = (p, x, y, s, more = {}) => greek(p, x, y, s, C, { cloth: C, hat: D, ...more });

// ---- 물건

const reeds = (p, list, ink = J) => { for (const [x, y, h] of list) for (let i = 0; i < 6; i += 1) { const a = x + (i - 2.5) * 2.1, k = h * (0.7 + noise(i, x, 3) * 0.4); p.paint(limb(a, y, 0.5, a + (i - 2.5) * 0.7, y - k, 0.4), A, { tone: 0.2, edge: false }).paint(ellipse(a + (i - 2.5) * 0.7, y - k, 0.8, 2.4), ink, { tone: 0.4 }); } };
const dog = (p, x, y, s, ink = L) => { p.paint(curve([[x - 6 * s, y], [x - 6 * s, y - 5 * s], [x - 1 * s, y - 10 * s], [x + 3 * s, y - 11 * s], [x + 4 * s, y - 5 * s], [x + 4 * s, y]]), ink, { tone: 0.4 }).paint(limb(x + 3 * s, y - 8 * s, 1.1 * s, x + 4 * s, y, 1 * s), ink, { tone: 0.6 }).paint(ellipse(x + 4 * s, y - 13 * s, 3 * s, 2.7 * s), ink, { tone: 0.7 }).paint(limb(x + 5 * s, y - 12.4 * s, 1.5 * s, x + 8.4 * s, y - 11.8 * s, 1.1 * s), ink, { tone: 0.8 }).paint(ellipse(x + 2 * s, y - 12.6 * s, 1.1 * s, 2.7 * s, 12), ink, { tone: -0.2 }).dot(K, 0, x + 5 * s, y - 14 * s, 1 * s, 1 * s).dot(K, 0, x + 9 * s, y - 12.4 * s, 1.1 * s, 1.1 * s).paint(limb(x - 6 * s, y - 1 * s, 0.9 * s, x - 11 * s, y - 3 * s, 0.6 * s), ink, { tone: 0.5 }); };
const figs = (p, x, y, s) => { tray(p, x, y, 7 * s); for (const [a, b] of [[-3, -1], [0, -1.4], [3, -1], [-1.4, -3], [1.6, -3]]) p.paint(ellipse(x + a * s, y + b * s, 1.6 * s, 1.8 * s), M, { tone: -0.2 }); };
const couch = (p, x, y, w, ink, pillow = W) => { p.paint(flat(x, y - 7, w, 6), ink, { tone: 0.4, detail: (a) => (mod(a, 6) === 0 ? -0.8 : 0.2) }).paint(ellipse(x + 5, y - 9, 5.4, 3.4), pillow, { tone: 0.8 }); for (const a of [x + 2, x + w - 3]) p.paint(limb(a, y - 2, 1.2, a, y + 4, 1), L, { tone: 0.6 }); };
const tie = (p, x, y, s) => p.paint(curve([[x - 8 * s, y], [x - 3 * s, y - 2.4 * s], [x + 3 * s, y + 0.6 * s], [x + 8 * s, y - 1.6 * s], [x + 8.4 * s, y + 0.6 * s], [x + 3 * s, y + 2.8 * s], [x - 3 * s, y], [x - 7.6 * s, y + 2.2 * s]]), W, { tone: 1.3 });
const pike = (p, x, y, h) => p.paint(limb(x, y, 0.5, x, y - h, 0.4), L, { tone: 0.5 }).paint(shape([[x, y - h - 4], [x + 1.2, y - h], [x - 1.2, y - h]], { round: 0.2 }), E, { tone: 0.8 });
const hills = (p, base, h, seed, tone = 0) => ridge(p, INK.rock, base, h, seed, tone);
const reflect = (p, x, y, w) => { for (let i = 0; i < 5; i += 1) p.paint(limb(x - w + i * 2, y + i * 3, 0.4, x + w - i * 3, y + i * 3, 0.4), INK.dawn, { tone: 1.4, edge: false }); };

const moon = (p, x, y, r) => p.paint(ellipse(x, y, r, r), W, { tone: 1.6 });
const comet = (p, x, y, s) => { for (let i = 0; i < 4; i += 1) p.paint(curve([[x, y - 3 * s], [x + (26 + i * 6) * s, y - (16 - i * 3) * s], [x + (40 + i * 5) * s, y - (17 - i * 4) * s], [x + (26 + i * 5) * s, y - (10 - i * 3) * s], [x, y + 3 * s]]), Y, { tone: 0.6 + i * 0.35, edge: false }); p.paint(ellipse(x, y, 5 * s, 5 * s), W, { tone: 2 }).paint(ellipse(x, y, 3 * s, 3 * s), Y, { tone: 2 }); };
const lamp = (p, x, y, s = 1) => p.paint(ellipse(x, y, 3.4 * s, 1.6 * s), Z, { tone: 0.8 }).paint(curve([[x + 2 * s, y - 1 * s], [x + 3 * s, y - 6 * s], [x + 4.6 * s, y - 1 * s]]), INK.dawn, { tone: 2.4 });
const loaf = (p, x, y, s = 1) => p.paint(ellipse(x, y, 3.2 * s, 2 * s), G, { tone: 0.7 }).paint(limb(x - 1 * s, y - 1.2 * s, 0.4 * s, x - 0.4 * s, y + 1 * s, 0.4 * s), C, { tone: 0.8, edge: false }).paint(limb(x + 1 * s, y - 1.2 * s, 0.4 * s, x + 1.6 * s, y + 1 * s, 0.4 * s), C, { tone: 0.8, edge: false });
const starflag = (p, x, y, h, s = 1) => { p.paint(limb(x, y, 0.8 * s, x, y - h, 0.7 * s), L, { tone: 0.6 }).paint(shape([[x + 0.6 * s, y - h], [x + 15 * s, y - h + 1 * s], [x + 14 * s, y - h + 12 * s], [x + 0.6 * s, y - h + 11 * s]], { round: 0.05 }), P, { tone: 0.5 }).paint(curve([[x + 4 * s, y - h + 6 * s], [x + 5.4 * s, y - h + 9 * s], [x + 9.6 * s, y - h + 9 * s], [x + 11 * s, y - h + 6 * s], [x + 7.6 * s, y - h + 8 * s]]), Y, { tone: 1.2, edge: false }).paint(ellipse(x + 7.4 * s, y - h + 4 * s, 1.5 * s, 1.5 * s), Y, { tone: 1.3, edge: false }); };
const flower = (p, x, y, s = 1) => { p.paint(limb(x, y, 0.5 * s, x + 0.6 * s, y - 12 * s, 0.4 * s), A, { tone: 0.6, edge: false }); for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + (k % 2 ? 1.2 : -0.8) * s, y - (5 + k * 1.8) * s, 1.1 * s, 1.1 * s), Y, { tone: 1.2, edge: false }); p.paint(ellipse(x - 2 * s, y - 2 * s, 2.2 * s, 1 * s, 20), A, { tone: 0.8 }); };
const bear = (p, x, y, s) => p.paint(ellipse(x, y - 6 * s, 8 * s, 6 * s), L, { tone: 0.2 }).paint(ellipse(x + 8 * s, y - 9 * s, 4 * s, 3.6 * s), L, { tone: 0.5 }).paint(ellipse(x + 6 * s, y - 12.6 * s, 1.4 * s, 1.4 * s), L, { tone: 0.3 }).paint(ellipse(x + 10 * s, y - 12.4 * s, 1.4 * s, 1.4 * s), L, { tone: 0.3 }).paint(ellipse(x + 10.6 * s, y - 8 * s, 1.8 * s, 1.4 * s), D, { tone: 0.6 }).dot(K, 0, x + 9 * s, y - 10.4 * s, 1 * s, 1 * s);
const legion = (p, x, y, s, more = {}) => { person(p, x, y, s, R, { hat: E, skin: N, robe: false, legs: N, ...more }); p.paint(shape([[x - 6 * s, y - 14 * s], [x - 1 * s, y - 14.6 * s], [x - 0.6 * s, y - 4 * s], [x - 5.8 * s, y - 3.6 * s]], { round: 0.25 }), R, { tone: 0.7 }).paint(ellipse(x - 3.4 * s, y - 9 * s, 1.2 * s, 1.4 * s), B, { tone: 1.1 }); };

const X2 = INK.hide;
// 짐을 실은 노새
const ox0 = (p, x, y, s) => { standing(p, x, y, s, INK.iron, { saddle: L }); for (const d of [-4, 3]) p.paint(curve([[x + (d - 4) * s, y - 9 * s], [x + (d - 3) * s, y - 17 * s], [x + (d + 3) * s, y - 17 * s], [x + (d + 4) * s, y - 9 * s]]), L, { tone: 0.8 }).paint(limb(x + (d - 3) * s, y - 14 * s, 0.7 * s, x + (d + 3) * s, y - 14 * s, 0.7 * s), Y, { tone: 1.1 }); };
const keepish = (p, x, y) => { p.paint(flat(x - 12, y - 22, 24, 22), O, { tone: -0.4, detail: (a, b) => (mod(a + mod(Math.floor(b / 4), 2) * 3, 7) === 0 || mod(b, 4) === 0 ? -0.6 : 0.1) }); for (let i = 0; i < 4; i += 1) p.paint(flat(x - 12 + i * 6.6, y - 25, 4, 4), O, { tone: -0.2 }); p.paint(flat(x - 3, y - 14, 5, 6), INK.dawn, { tone: 1.4 }); };
const snowy = (p) => { ridge(p, INK.far, 44, 24, 4, 0.2); for (const [x, a, w] of [[24, 30, 17], [70, 34, 20]]) p.paint(shape([[x, 46 - a], [x + w, 46], [x - w, 46]], { round: 0.06 }), INK.far, { tone: 0.4 }).paint(shape([[x, 46 - a], [x + w * 0.42, 46 - a * 0.58], [x + w * 0.16, 46 - a * 0.66], [x, 46 - a * 0.52], [x - w * 0.18, 46 - a * 0.66], [x - w * 0.42, 46 - a * 0.58]], { round: 0.06 }), W, { tone: 1, edge: false }); waves(p, S, 42, 0.2); paving(p, 54, D, 0.2); };

export const EUPATOR = {
  // 긴 꼬리별 아래 아기를 안은 어머니
  epComet() {
    const p = starry(); comet(p, 24, 18, 1); p.paint(flat(0, 48, SIZE, 14), S, { tone: -0.8, detail: (x, y) => Math.sin(x * 0.2 + y) * 0.4 }); earth(p, 62, O, -0.8); galley(p, 16, 58, 0.6, { ink: P }); galley(p, 40, 53, 0.4, { ink: C }); for (const x of [78, 92]) column(p, x, 22, 62, 1.6, C, -0.5);
    woman(p, 54, 92, 1.75, P, { hair: L, look: -0.4 }); p.paint(ellipse(54, 71, 6.4, 3.8, -14), C, { tone: 1.2 }).paint(ellipse(49.4, 69.4, 2.5, 2.3), N, { tone: 0.8 }).dot(K, 0, 48.4, 69, 0.8, 0.9);
    boy(p, 27, 92, 1.05, { hat: H, look: 0.8, right: [6, -17] }); greek(p, 83, 88, 1.15, O, { beard: I, hat: I, look: -0.8 }); return p;
  },
  // 산속 불가에서 말을 배우는 소년
  epHunt() {
    const p = dusk(); hills(p, 50, 24, 7, -0.4); field(p, 50, A, -0.5); woods(p, [[8, 58, 1.3], [22, 54, 0.9], [88, 56, 1.3], [74, 53, 0.9]]); bear(p, 78, 68, 0.9);
    fire(p, 48, 86, 0.8); for (const x of [40, 56]) p.paint(limb(x, 88, 0.8, 48, 68, 0.7), L, { tone: 0.6 }); p.paint(ellipse(48, 70, 4, 2.4), G, { tone: 0.4 });
    greek(p, 24, 90, 1.35, C, { cloth: C, hat: L, look: 0.8, right: [6, -11], sit: true }); person(p, 74, 91, 1.55, X2, { hat: I, skin: T, look: -0.8, left: [-6, -13] }); bristle(p, 74, 91, 1.55, I, 0.9); p.paint(curve([[88, 66], [94, 78], [89, 92], [91, 78]]), L, { tone: 0.8 }); return p;
  },
  // 항구로 돌아온 커다란 젊은이
  epHome() {
    const p = day(); waves(p, S, 40, 0.3); paving(p, 56, D, 0.2); for (const x of [6, 18]) column(p, x, 8, 60, 1.5, C, 0.2); p.paint(flat(0, 4, 26, 6), C, { tone: 0.5 });
    crowd(p, 64, 0.85, 32, 96, 0.1); mi(p, 40, 93, 1.75, { king: false, look: 0.8, right: [6, -15], cloth: X2 }); gaios(p, 72, 92, 1.4, { look: -0.8, left: [-6, -19], right: [6, -19] }); dog(p, 14, 92, 0.9, G); return p;
  },
  // 여러 나라 병사 사이에서 혼자 인사하는 왕과 할 일 없는 통역관
  epTongues() {
    const p = daylight(); hills(p, 42, 12, 5, 0.4); field(p, 42, INK.grass, 0.1); starflag(p, 8, 60, 38, 1);
    for (const [x, ink, hat, cap] of [[26, G, R, 'cone'], [40, Q, L, 'none'], [54, Z, K, 'cone'], [68, A, D, 'straw'], [84, X2, G, 'none']]) greek(p, x, 62, 1.05, ink, { cap, hat, beard: [K, null, H, D, G][Math.floor(x / 18)] ?? null, look: -0.6 });
    mi(p, 36, 92, 1.6, { look: 0.8, right: [7, -19] }); person(p, 62, 93, 1.6, X2, { hat: D, skin: INK.pale, look: -0.8, left: [-6, -13] }); bristle(p, 62, 93, 1.6, D, 1); loaf(p, 52, 71, 1.3); glot(p, 86, 93, 1.35, { look: -0.8, left: [-5, -9], right: [5, -9] }); p.paint(limb(80, 78, 1.8, 82, 86, 1.8), C, { tone: 0.9 }); return p;
  },
  // 짧은 침대 앞의 큰 손님
  epTravel() {
    const p = court(Z, { pillar: L, floor: L, throne: false }); p.paint(flat(38, 14, 20, 18), X, { tone: 0.6 }); moon(p, 53, 20, 3); p.paint(limb(48, 14, 0.7, 48, 32, 0.7), L, { tone: 0.7 }); lamp(p, 14, 48, 1.2); p.paint(flat(8, 50, 14, 2), L, { tone: 0.8 });
    couch(p, 32, 74, 34, Q); mi(p, 18, 93, 1.65, { king: false, look: 0.8, cloth: D, pose: 'hip' }); gaios(p, 48, 95, 1.15, { look: 0.8, left: [-3, -17] }); greek(p, 81, 92, 1.55, Z, { cloth: C, beard: V, hat: V, look: -0.8, left: [-7, -13] }); return p;
  },
  // 말없이 마주 선 두 군대 사이의 빈자리
  epDagger() {
    const p = dusk(); hills(p, 44, 14, 8, -0.4); field(p, 44, D, -0.3); for (let i = 0; i < 5; i += 1) { greek(p, 5 + i * 7, 58, 0.75, P, { look: 0.8, pose: 'down' }); pike(p, 8 + i * 7, 58, 20); greek(p, 63 + i * 7, 58, 0.75, INK.kappadok, { look: -0.8, pose: 'down' }); pike(p, 66 + i * 7, 58, 20); }
    p.paint(ellipse(56, 82, 17, 4), L, { tone: -0.6 }); p.paint(curve([[42, 80], [48, 76], [62, 77], [72, 81], [68, 85], [48, 85]]), INK.kappadok, { tone: 0.4, detail: (x, y) => (mod(x + y, 6) === 0 ? -0.8 : 0.2) }); tie(p, 78, 86, 0.8);
    mi(p, 24, 93, 1.6, { back: true, king: false }); return p;
  },
  // 왕의 밥상에 앉은 늙은 로마 장군
  epMarius() {
    const p = court(P, { pillar: B, floor: O, rug: R, throne: false }); table(p, 48, 72, 22); figs(p, 40, 71, 1); goblet(p, 58, 71, 1); loaf(p, 50, 70, 1.1);
    mi(p, 20, 92, 1.65, { look: 0.8, right: [7, -11] }); greek(p, 77, 92, 1.65, R, { cloth: W, beard: null, hat: V, look: -0.8, left: [-7, -18] }); gaios(p, 94, 78, 1, { look: -0.8 }); return p;
  },
  // 포로에게 빵을 세어 주는 왕, 천을 씌운 낫전차
  epFreed() {
    const p = day(); hills(p, 44, 14, 3, 0.3); field(p, 44, INK.grass, 0.1); p.paint(flat(0, 48, SIZE, 7), Q, { tone: 0.6, detail: (x, y) => Math.sin(x * 0.25 + y) * 0.5 }); cart(p, 76, 68, 0.9); p.paint(curve([[62, 62], [66, 54], [84, 53], [90, 61]]), C, { tone: 0.8, detail: (x) => (mod(x, 6) === 0 ? -0.8 : 0.2) });
    for (const [x, ink] of [[8, O], [18, Q], [28, L]]) greek(p, x, 72, 0.95, ink, { look: 0.8, back: x === 8 }); p.paint(ellipse(48, 88, 9, 4), J, { tone: 0.4 }); for (const [x, y] of [[43, 85], [48, 84], [53, 85], [46, 82], [51, 81.6]]) loaf(p, x, y, 0.9);
    greek(p, 26, 94, 1.4, O, { hat: H, look: 0.8, right: [6, -13] }); mi(p, 64, 93, 1.6, { look: -0.8, left: [-7, -14] }); loaf(p, 40, 74, 1); greek(p, 88, 93, 1.3, L, { cloth: L, beard: G, hat: G, look: -0.8, pose: 'fold' }); return p;
  },
  // 금화 자루에 휘어진 마룻바닥
  epMonime() {
    const p = court(S, { pillar: C, floor: L, throne: false }); p.paint(flat(38, 10, 22, 24), INK.far, { tone: 1.6 }); p.paint(flat(38, 26, 22, 8), S, { tone: 0.9 }); p.paint(limb(49, 10, 0.7, 49, 34, 0.7), C, { tone: 0.6 });
    p.paint(curve([[24, 78], [48, 86], [72, 78], [70, 84], [48, 93], [26, 84]]), K, { tone: 0.2 }); for (const [x, y, s] of [[40, 80, 1.1], [54, 80, 1.1], [47, 72, 1.1]]) p.paint(curve([[x - 6 * s, y + 4 * s], [x - 5 * s, y - 3 * s], [x - 1.6 * s, y - 6 * s], [x + 1.6 * s, y - 6 * s], [x + 5 * s, y - 3 * s], [x + 6 * s, y + 4 * s]]), L, { tone: 0.8 }).paint(limb(x - 2 * s, y - 5.4 * s, 0.7 * s, x + 2 * s, y - 5.4 * s, 0.7 * s), Y, { tone: 1 }); for (const [x, y] of [[32, 90], [60, 91], [66, 88]]) p.paint(ellipse(x, y, 1.6, 1.1), Y, { tone: 1.2 });
    woman(p, 77, 92, 1.7, S, { hair: H, look: -0.8, reach: [-7, -14] }); mi(p, 18, 92, 1.6, { look: 0.8, right: [6, -15] }); tie(p, 31, 63, 0.7); return p;
  },
  // 닫힌 문과 한 집의 작은 불빛
  epThirty() {
    const p = starry(); for (const [x, s] of [[14, 1.3], [82, 1.3]]) house(p, x, 62, s, -1.2); earth(p, 60, O, -1.2); p.paint(flat(28, 22, 42, 46), D, { tone: -0.9, detail: (x, y) => (mod(x + mod(Math.floor(y / 5), 2) * 4, 9) === 0 || mod(y, 5) === 0 ? -0.6 : 0.1) }); p.paint(flat(40, 34, 18, 34), L, { tone: -0.2, detail: (x) => (mod(x, 5) === 0 ? -0.9 : 0.1) }).paint(limb(40, 50, 1, 58, 50, 1), I, { tone: 0.6 });
    p.paint(flat(56.6, 36, 1.2, 32), INK.dawn, { tone: 2, edge: false }); p.paint(curve([[57, 68], [59, 68], [74, 96], [58, 96]]), INK.dawn, { tone: 0.8, edge: false }); loaf(p, 50, 73, 1.3); for (const [x, y, t] of [[18, 84, 10], [78, 90, -20], [30, 92, 30]]) p.paint(ellipse(x, y, 3.6, 1.5, t), L, { tone: 0.2 }); return p;
  },
  // 빈 배가 돌아온 항구
  epGreece() {
    const p = gloom(); waves(p, S, 40, -0.4); for (const [x, y, s] of [[20, 48, 0.5], [44, 45, 0.4]]) galley(p, x, y, s, { ink: P, sail: false }); paving(p, 60, O, -0.4); for (let i = 0; i < 7; i += 1) p.paint(ellipse(60 + (i % 4) * 9, 64 + Math.floor(i / 4) * 7, 4, 4), B, { tone: 0.1 }).paint(ellipse(60 + (i % 4) * 9, 64 + Math.floor(i / 4) * 7, 2.6, 2.6), P, { tone: 0 });
    mi(p, 26, 93, 1.65, { look: 0.8, pose: 'fold' }); greek(p, 58, 93, 1.55, B, { cap: 'helm', beard: L, hat: L, look: -0.8, left: [-5, -10] }); gaios(p, 84, 92, 1.3, { look: -0.8 }); sheet(p, 74, 74, 9, 8); return p;
  },
  // 침대 밑에 숨은 큰 왕
  epCouch() {
    const p = court(Z, { pillar: R, floor: Z, rug: S, throne: false }); lamp(p, 84, 56, 1.3); p.paint(limb(84, 60, 1, 84, 76, 1.2), B, { tone: 0.6 });
    p.paint(flat(14, 70, 62, 4), K, { tone: 0.2 }); p.paint(flat(14, 73, 62, 16), K, { tone: -0.2 }); couch(p, 12, 71, 66, R); for (const x of [14, 76]) p.paint(limb(x, 68, 1.8, x, 90, 1.6), L, { tone: 0.8 });
    greek(p, 34, 68, 1.2, O, { beard: K, hat: K, sit: true, look: 0.8 }); greek(p, 56, 68, 1.2, Q, { beard: H, hat: H, sit: true, look: -0.8, left: [-5, -15] });
    p.paint(curve([[30, 90], [34, 80], [60, 79], [72, 84], [70, 90]]), P, { tone: 0.3 }); p.paint(ellipse(27, 84, 5.4, 5), N, { tone: 0.6 }).paint(curve([[21, 86], [21, 78], [27, 76], [34, 79], [36, 88], [32, 86], [31, 80], [25, 80]]), L, { tone: 0.5 }).paint(limb(21.8, 80, 0.6, 32, 79.4, 0.6), W, { tone: 1.2 }); for (const x of [25, 28.6]) p.dot(K, 0, x, 84, 1.1, 1.4);
    p.paint(limb(70, 88, 1.6, 86, 88, 1.5), N, { tone: 0.4 }).paint(ellipse(88, 86, 1.8, 3.2), L, { tone: 0.6 }); gaios(p, 93, 78, 0.95, { look: -0.8, pose: 'fold' }); return p;
  },
  // 들판에서 손을 내민 두 사람
  epDardanos() {
    const p = day(); waves(p, S, 38, 0.4); for (const x of [14, 34, 60, 82]) galley(p, x, 44, 0.34, { ink: P }); field(p, 48, D, 0.2); crowd(p, 58, 0.7, 2, 34, 0); for (const x of [72, 80, 88]) legion(p, x, 62, 0.8, { look: -0.8 }); pike(p, 95, 62, 24);
    mi(p, 32, 92, 1.65, { look: 0.8, right: [8, -14] }); greek(p, 66, 92, 1.6, R, { cloth: B, hat: Y, look: -0.8, pose: 'fold' }); return p;
  },
  // 산꼭대기의 큰 불과 바다의 배
  epBonfire() {
    const p = starry(); p.paint(flat(0, 54, SIZE, 14), S, { tone: -0.9, detail: (x, y) => Math.sin(x * 0.2 + y) * 0.4 }); galley(p, 12, 60, 0.36, { ink: C }); p.paint(curve([[24, 100], [34, 66], [50, 52], [76, 50], [96, 64], [100, 100]]), O, { tone: -0.6 }); for (let i = 0; i < 5; i += 1) p.paint(limb(50 + i, 60 - i * 3, 1.4, 78 - i, 60 - i * 3, 1.4), L, { tone: 0.3 + (i % 2) * 0.4 }); fire(p, 64, 50, 1.6); reflect(p, 34, 57, 8);
    mi(p, 40, 93, 1.5, { look: 0.8, right: [6, -15] }); p.paint(limb(44, 72, 1.2, 56, 68, 1.2), L, { tone: 0.8 }); woman(p, 14, 92, 1.3, Q, { hair: H, look: 0.8, reach: [-6, -20] }); person(p, 84, 93, 1.5, X2, { hat: D, look: -0.8 }); bristle(p, 84, 93, 1.5, D, 1); return p;
  },
  // 이름표를 꽂은 약초밭
  epGarden() {
    const p = day(); wall(p, 42, 10, Z, { towers: [] }); field(p, 46, INK.grass, 0.2); woods(p, [[92, 52, 1]]); for (let r = 0; r < 3; r += 1) { p.paint(flat(4, 56 + r * 10, 54, 6), L, { tone: 0.1 }); for (let i = 0; i < 6; i += 1) { const x = 9 + i * 9, y = 60 + r * 10; if ((i + r) % 2) flower(p, x, y, 0.8); else for (const t of [-40, 0, 40]) p.paint(ellipse(x + t * 0.05, y - 4, 1.4, 4, t), A, { tone: 0.6 }); p.paint(flat(x + 2, y - 3, 3.4, 2.4), C, { tone: 1.1 }).paint(limb(x + 3.6, y, 0.4, x + 3.6, y - 1, 0.4), L, { tone: 0.6 }); } }
    mi(p, 66, 91, 1.6, { look: -0.8, left: [-7, -12] }); greek(p, 88, 92, 1.4, A, { cloth: C, beard: I, hat: I, look: -0.8, pose: 'fold' }); gaios(p, 38, 96, 1.15, { look: 0.8, right: [3, -17] }); loaf(p, 42, 78, 0.9); return p;
  },
  // 자줏빛 옷을 입고 말을 달리는 노인
  epMine() {
    const p = daylight(); for (const [x, s] of [[12, 1.4], [34, 1.1], [84, 1.4], [62, 1.1]]) house(p, x, 54, s, 0.2); paving(p, 54, D, 0.2); for (const [x, ink] of [[8, Q], [20, A], [80, R], [92, C]]) greek(p, x, 70, 1, ink, { look: x < 50 ? 0.8 : -0.8, pose: x % 3 ? 'hip' : 'fold' });
    rider(p, 46, 92, 1.9, P, W, { hat: V, hand: [6, -26] }); for (const [x, y] of [[62, 63], [68, 66], [40, 80], [34, 76]]) p.paint(ellipse(x, y, 1.4, 1.4), Y, { tone: 1.2 }); boy(p, 85, 94, 1, { look: -0.8, right: [5, -17] }); return p;
  },
  // 바다로 들어가는 흰 말 네 마리의 수레와 풀려난 막내
  epHorses() {
    const p = dusk(); sun(p, 24, 30, 6); waves(p, S, 40, 0.1); reflect(p, 24, 43, 12); cart(p, 12, 60, 0.7); for (let i = 0; i < 3; i += 1) standing(p, 36 + i * 15, 61 + (i % 2) * 2, 1, W, { saddle: P }); p.paint(flat(0, 57, SIZE, 22), S, { tone: 0.2, detail: (x, y) => Math.sin(x * 0.3 + y * 1.3) * 0.6 }); for (const x of [12, 36, 51, 66]) p.paint(ellipse(x, 58, 7, 1.3), W, { tone: 0.8 });
    p.paint(curve([[0, 78], [30, 75], [70, 71], [96, 68], [100, 100], [0, 100]]), D, { tone: 0.1 }); standing(p, 76, 90, 1.35, W); greek(p, 50, 95, 1.15, L, { cloth: L, beard: G, hat: G, look: 0.8, right: [6, -20] }); mi(p, 22, 95, 1.15, { look: 0.8, pose: 'fold' }); return p;
  },
  // 폭풍 속에서 해적의 배로 옮겨 타는 왕
  epPirate() {
    const p = gloom(); for (const [x, y] of [[20, 0], [70, 4]]) p.paint(shape([[x, y], [x + 5, y + 14], [x + 1, y + 14], [x + 8, y + 32], [x - 2, y + 17], [x + 2, y + 17], [x - 4, y]], { round: 0 }), Y, { tone: 1.6, edge: false }); waves(p, S, 40, -0.3); p.paint(curve([[0, 74], [8, 52], [28, 60], [46, 70], [44, 84], [10, 88]]), L, { tone: 0.2, detail: (x, y) => (mod(y + x * 0.4, 5) === 0 ? -0.9 : 0.1) }); p.paint(limb(20, 60, 1.6, 8, 24, 1.2), L, { tone: 0.6 }).paint(curve([[9, 26], [28, 34], [24, 50], [16, 46]]), P, { tone: 0.3 });
    mi(p, 36, 74, 1.25, { look: 0.8, right: [8, -14], stride: 1.5 }); p.paint(curve([[48, 72], [54, 79], [84, 80], [97, 69], [94, 90], [54, 92]]), L, { tone: 0.6, detail: (x, y) => (mod(y, 5) === 0 ? -0.9 : 0.1) }); greek(p, 62, 82, 1.35, R, { cloth: W, beard: K, hat: X, look: -0.8, left: [-8, -14] }); person(p, 82, 82, 1.1, L, { hat: R, look: -0.8 }); gaios(p, 18, 74, 1, { look: 0.8, left: [-5, -19], right: [5, -19] }); p.paint(flat(0, 88, SIZE, 10), S, { tone: 0, detail: (x, y) => Math.sin(x * 0.3 + y * 1.3) * 0.7 }); return p;
  },
  // 금을 줍느라 멈춘 병사들과 달아나는 왕
  epMule() {
    const p = dusk(); woods(p, [[8, 48, 1], [88, 48, 1.1], [72, 46, 0.8]]); field(p, 48, INK.grass, -0.4); rider(p, 82, 62, 0.85, P, H, { hat: L }); dust(p, [[62, 64, 12], [54, 67, 9]], 0);
    ox0(p, 50, 86, 1.25); for (const [x, y] of [[34, 90], [40, 93], [62, 92], [68, 89], [28, 94], [57, 95], [46, 91]]) p.paint(ellipse(x, y, 1.6, 1.1), Y, { tone: 1.3 }); kneeler(p, 20, 92, 1.5, R, { side: 1, hat: E }); kneeler(p, 78, 94, 1.45, R, { side: -1, hat: E }); legion(p, 8, 78, 1.05, { look: 0.8 }); return p;
  },
  // 바닷가 성의 꺼진 등불 셋과 켜진 하나
  epReply() {
    const p = starry(); p.paint(flat(0, 56, SIZE, 14), S, { tone: -1, detail: (x, y) => Math.sin(x * 0.2 + y) * 0.4 }); hills(p, 56, 10, 6, -1.4); wall(p, 56, 18, O, { tone: -1.2, towers: [56, 86], from: 52 }); p.paint(flat(68, 44, 4, 5), K, { tone: 0 }).paint(flat(76, 44, 4, 5), K, { tone: 0 }).paint(flat(60, 44, 4, 5), K, { tone: 0 }); moon(p, 24, 18, 5);
    earth(p, 68, D, -1); mi(p, 32, 93, 1.6, { back: true, old: true }); person(p, 62, 92, 1.4, X, { hat: K, robe: true, look: -0.8, pose: 'fold' }); for (const x of [78, 84, 90]) p.paint(ellipse(x, 88, 2.4, 1.2), Z, { tone: 0.4 }); return p;
  },
  // 늪가의 외딴 성에서 말을 배우는 왕
  epWait() {
    const p = dusk(); hills(p, 44, 20, 9, -0.3); keepish(p, 74, 50); p.paint(flat(0, 48, SIZE, 20), A, { tone: -0.9, detail: (x, y) => Math.sin(x * 0.2 + y) * 0.3 }); for (const [x, y] of [[16, 56], [48, 53], [64, 60]]) p.paint(ellipse(x, y, 9, 1.8), Q, { tone: 0.2 }); reeds(p, [[8, 66, 22], [90, 68, 24], [34, 60, 14]]); earth(p, 70, L, -0.2);
    mi(p, 36, 90, 1.45, { sit: true, old: true, look: 0.8, right: [6, -13] }); glot(p, 62, 92, 1.4, { look: -0.8, left: [-3, -17], right: [3, -17] }); gaios(p, 84, 92, 1.25, { old: true, look: -0.8, right: [5, -20] }); for (const [x, y] of [[48, 48], [54, 44], [72, 46], [28, 50], [80, 38]]) p.paint(ellipse(x, y, 1, 0.6), K, { tone: 0.2, edge: false }).paint(ellipse(x + 0.8, y - 1, 1, 0.5, -30), W, { tone: 0.8, edge: false }); return p;
  },
  // 뱀을 두른 치료사와 다친 왕
  epSnake() {
    const p = tent(P); couch(p, 12, 78, 48, D); p.paint(curve([[22, 74], [26, 66], [52, 65], [60, 73]]), P, { tone: 0.4 }); mi(p, 24, 74, 1.25, { sit: true, old: true, look: 0.8 }); p.paint(limb(27, 57.6, 0.9, 31, 58.6, 0.9), W, { tone: 1.4 });
    person(p, 56, 92, 1.5, X2, { hat: K, skin: T, look: -0.8, left: [-8, -17], robe: true }); p.paint(curve([[62, 74], [70, 72], [72, 80], [66, 84], [70, 90], [80, 88], [78, 86], [73, 87], [70, 84], [76, 80], [73, 69], [62, 71]]), A, { tone: 0.8, detail: (x, y) => (mod(x + y, 5) < 2 ? 1 : -0.2) }); pot(p, 44, 92, 1, Z); greek(p, 86, 91, 1.4, C, { cloth: C, hat: H, beard: H, look: -0.8, pose: 'fold' }); person(p, 76, 66, 1, X2, { hat: D, look: -0.8 }); return p;
  },
  // 병사들 위로 높이 들린 왕의 손
  epLifted() {
    const p = daylight(); hills(p, 46, 14, 4, 0.2); field(p, 46, D, 0.1); starflag(p, 82, 66, 44, 1); starflag(p, 8, 64, 38, 0.8); mi(p, 48, 62, 1.4, { old: true, look: 0.4, sit: false, right: [6, -23], left: [-6, -13] }); p.paint(limb(45, 50, 1.4, 51, 52, 1.4), W, { tone: 1.2 }); p.paint(curve([[26, 60], [48, 66], [70, 60], [70, 65], [48, 71], [26, 65]]), P, { tone: 0.5 });
    for (const [x, ink, hat] of [[28, C, H], [68, O, K]]) greek(p, x, 88, 1.45, ink, { hat, look: x < 48 ? 0.8 : -0.8, left: [-3, -22], right: [3, -22] }); for (const x of [6, 88]) person(p, x, 88, 1.15, X2, { hat: D, look: x < 48 ? 0.8 : -0.8, right: [5, -20], left: [-5, -20] }); for (let i = 0; i < 6; i += 1) person(p, 8 + i * 16, 100, 1.2, [P, A, L, Q, G, P][i], { back: true, hat: [B, L, K, B, H, L][i] }); return p;
  },
  // 말의 편자를 살피는 기병
  epHypsi() {
    const p = starry(); moon(p, 78, 16, 5); hills(p, 50, 22, 6, -1.1); wall(p, 46, 12, O, { tone: -1, towers: [70, 90], from: 66 }); earth(p, 56, D, -0.8); standing(p, 58, 84, 1.7, H, { saddle: P }); person(p, 82, 93, 1.45, R, { hat: G, skin: INK.pale, look: -0.8, left: [-7, -9] }); HEAD.cone(p, 82, 93, 1.45, R); lamp(p, 70, 90, 1.1);
    mi(p, 22, 88, 1.45, { sit: true, old: true, look: 0.8, right: [6, -10] }); p.paint(curve([[34, 94], [36, 90], [42, 91], [44, 95], [36, 96]]), L, { tone: 0.8 }); p.paint(limb(18, 96, 1, 28, 96, 1), N, { tone: 0.4 }); return p;
  },
  // 여러 부족이 모인 겨울 시장
  epInterp() {
    const p = daylight(); snowy(p); for (const [x, ink] of [[14, R], [46, Q], [80, Y]]) { p.paint(curve([[x - 15, 54], [x - 12, 44], [x, 41], [x + 12, 44], [x + 15, 54], [x, 51]]), ink, { tone: 0.5, detail: (a) => (mod(a, 7) < 3 ? 1 : -0.1) }); for (const d of [-12, 12]) p.paint(limb(x + d, 52, 0.8, x + d, 68, 0.8), L, { tone: 0.6 }); p.paint(flat(x - 11, 62, 22, 4), L, { tone: 0.5 }); for (const d of [-7, 0, 7]) p.paint(ellipse(x + d, 61, 2.4, 2), [B, A, Z][(x + d + 7) % 3] ?? Z, { tone: 0.7 }); }
    for (const [x, ink, hat] of [[30, G, K], [64, A, G], [94, L, I]]) person(p, x, 72, 1, ink, { hat, look: -0.6 }); greek(p, 38, 93, 1.45, X2, { cloth: Z, hat: K, beard: K, look: 0.8, right: [5, -19] }); glot(p, 62, 93, 1.45, { old: true, look: -0.8, left: [-7, -14] }); mi(p, 84, 92, 1.45, { old: true, look: -0.8, pose: 'hip' }); boy(p, 16, 93, 1.05, { cloth: Y, hat: X2, look: 0.8, right: [5, -16] }); return p;
  },
  // 바다 위에서 타는 빈 배들
  epBurned() {
    const p = starry(); p.paint(flat(0, 40, SIZE, 34), S, { tone: -0.9, detail: (x, y) => Math.sin(x * 0.2 + y) * 0.4 }); for (const [x, y, s] of [[16, 52, 0.55], [44, 48, 0.5], [74, 54, 0.6]]) { galley(p, x, y, s, { ink: K, sail: false }); fire(p, x, y - 2, s * 1.1); smoke(p, x + 3, y - 12, s, -1); reflect(p, x, y + 5, 8); } earth(p, 74, D, -0.9); mi(p, 36, 96, 1.55, { back: true, old: true }); gaios(p, 66, 95, 1.3, { old: true, look: -0.8, pose: 'fold' }); return p;
  },
  // 지도 위에 손가락을 짚은 왕과 소를 돌려받으러 온 농부
  epAlps() {
    const p = court(O, { pillar: P, floor: O, throne: false }); p.paint(shape([[20, 64], [74, 62], [80, 82], [16, 84]], { round: 0.05 }), C, { tone: 0.8 }); p.paint(curve([[26, 72], [34, 70], [44, 74], [56, 70], [70, 72], [66, 78], [48, 79], [32, 77]]), Q, { tone: 0.6, edge: false }); for (const x of [26, 30, 34]) p.paint(shape([[x - 3, 70], [x, 65], [x + 3, 70]], { round: 0 }), W, { tone: 0.8 }); p.paint(limb(38, 69, 0.5, 66, 68, 0.5), R, { tone: 1, edge: false });
    mi(p, 28, 94, 1.5, { old: true, look: 0.8, right: [6, -14] }); greek(p, 84, 93, 1.4, X2, { cloth: L, cap: 'straw', beard: I, hat: I, look: -0.8, left: [-4, -10] }); greek(p, 58, 60, 1.1, P, { cap: 'king', hat: L, look: -0.6, pose: 'fold' }); p.paint(flat(74, 14, 14, 20), INK.far, { tone: 1.2 }); ox(p, 82, 34, 0.42, L); return p;
  },
  // 언덕 위 방의 빈 의자와 켜 둔 등불
  epHill() {
    const p = court(X, { pillar: P, floor: O, rug: P, throne: false }); p.paint(flat(34, 8, 28, 26), X, { tone: 0.8 }); moon(p, 54, 16, 3.6); p.paint(flat(34, 26, 28, 8), S, { tone: -0.6 }); for (const x of [38, 44, 50]) fire(p, x, 34, 0.18);
    p.paint(flat(38, 44, 20, 30), B, { tone: 0.1 }).paint(flat(41, 48, 14, 16), P, { tone: 0.2 }).paint(flat(36, 64, 24, 6), B, { tone: 0.4 }); for (const x of [38, 57]) p.paint(limb(x, 70, 1.3, x, 82, 1.2), B, { tone: 0.4 }); tie(p, 48, 63, 1.1); p.paint(limb(66, 60, 1.6, 70, 82, 1.6), I, { tone: 0.8 }).paint(limb(63, 65, 1.4, 70, 63.6, 1.4), Y, { tone: 0.9 });
    lamp(p, 26, 72, 1.5); p.paint(limb(26, 75, 1.2, 26, 90, 1.4), B, { tone: 0.6 }); person(p, 84, 93, 1.55, A, { hat: Y, skin: INK.pale, look: -0.8, pose: 'fold' }); gaios(p, 10, 93, 1.35, { old: true, look: 0.8, pose: 'fold' }); return p;
  },
  // 배에서 내린 커다란 갑옷과 덮은 천
  epSinope() {
    const p = gloom(); waves(p, S, 38, -0.2); galley(p, 52, 50, 0.9, { ink: P, sail: false }); starflag(p, 50, 44, 28, 0.7); paving(p, 58, O, -0.1); p.paint(flat(22, 76, 48, 6), L, { tone: 0.4 }); for (const x of [26, 66]) p.paint(limb(x, 82, 1.2, x, 90, 1.2), L, { tone: 0.5 }); p.paint(curve([[20, 77], [24, 67], [40, 64], [58, 66], [70, 70], [73, 77]]), P, { tone: 0.5, detail: (x) => (mod(x, 7) === 0 ? -0.8 : 0.2) }); p.paint(ellipse(30, 66, 4, 3), Y, { tone: 0.1 }); tie(p, 34, 64, 0.8);
    gaios(p, 14, 92, 1.4, { old: true, look: 0.8, right: [6, -13] }); greek(p, 84, 92, 1.55, R, { cloth: B, hat: H, look: -0.8, pose: 'fold' }); legion(p, 94, 74, 1, { look: -0.8 }); p.paint(ellipse(48, 91, 11, 6), B, { tone: 0.3 }).paint(ellipse(48, 91, 8.6, 4.6), P, { tone: 0.3 }).paint(ellipse(48, 90.6, 2, 1.4), Y, { tone: 1.2 }); return p;
  },
  // 노란 꽃이 핀 항구에서 아이에게 묻는 통역관
  epGrass() {
    const p = day(); sun(p, 78, 20, 6); waves(p, S, 38, 0.4); galley(p, 30, 48, 0.75, { ink: C }); field(p, 56, INK.grass, 0.3); p.paint(curve([[26, 100], [34, 72], [40, 57], [56, 57], [64, 74], [76, 100]]), D, { tone: 0.4 }); house(p, 88, 60, 1.1); for (const [x, y, s] of [[8, 70, 1], [14, 78, 1.2], [22, 68, 0.9], [78, 76, 1.1], [86, 70, 0.9], [92, 80, 1.2], [6, 90, 1.4], [70, 68, 0.8]]) flower(p, x, y, s);
    boy(p, 38, 92, 1.15, { cloth: Q, hat: K, look: 0.8, pose: 'fold' }); glot(p, 60, 93, 1.4, { old: true, look: -0.8, left: [-7, -12] }); loaf(p, 49.6, 76, 1.1); gaios(p, 84, 95, 1.35, { old: true, look: -0.8, pose: 'hip' }); lamp(p, 16, 95, 1.1); return p;
  },
};
