import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { elephant, person } from './people.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { flakes, ridge, starry } from './scene-parts.js';
import { cloth, day, helmet, land, snowland, water } from './scenes-charlesbold.js';
import { sun, woods } from './scenes-hellas.js';
import { candle } from './scenes-jeanne.js';
import { hall, sheet, table, tentsFar } from './scenes-shapur.js';
import { cannon, cushion, dusk, gloom, turban as wrapped } from './scenes-suleiman.js';
import { basket, moon, pot, reeds } from './scenes-sundiata.js';
import { blueDome, carpet, minaret, mudWall, smoke } from './scenes-timur.js';

// 아흐마드 샤 두라니 편의 배경. 작은 천막, 보리 이삭, 공작새 도장, 안장에 실은 쇳덩이, 구멍 난 깔개, 여덟 갈래의 강은 옛 책에 나온다.
// 신발 한 짝과 종이 위의 세모, 강가의 아이는 게임용 각색이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const K = INK.durrani, M = INK.mughal, H = INK.khurasan, J = INK.jat, Z = INK.baloch, O = INK.maratha, X = INK.misl, P = INK.afshar;
const W = INK.snow, C = INK.cream, D = INK.sand, G = INK.bronze, S = INK.steel, I = INK.iron, R = INK.rome, B = INK.black, L = INK.leather, V = INK.leaf, A = INK.water, Q = INK.yellow, E = INK.silver, N = INK.night, F = INK.stone, Y = INK.ginger;
const TAN = INK.tan, DARK = INK.umber, FAIR = INK.skin;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;

// ---- 사람

// 앉은 사람은 터번과 수염을 앉은 키에 맞춰 내린다
const turban = (p, x, y, s, ink, more = {}) => wrapped(p, x, y, s, ink, { ...more, lift: more.sit ? 6.4 : 0 });

// 끝을 늘어뜨린 터번의 아프간 사람
const afghan = (p, x, y, s, ink = K, { wrap = W, ...more } = {}) => {
  turban(p, x, y, s, ink, { cloth: wrap, cap: ink, beard: B, skin: FAIR, ...more }); const v = y + (more.sit ? 6.4 : 0) * s, d = more.look < 0 ? 1 : -1;
  p.paint(curve([[x + d * 3.6 * s, v - 24 * s], [x + d * 5.6 * s, v - 22 * s], [x + d * 5.8 * s, v - 13 * s], [x + d * 4 * s, v - 13 * s]]), wrap, { tone: 0.4 });
};
const sprig = (p, x, y, s) => { p.paint(limb(x, y, 0.4 * s, x + 1.4 * s, y - 5 * s, 0.35 * s), V, { tone: 0.7 }); for (let k = 0; k < 4; k += 1) for (const d of [-1, 1]) p.paint(ellipse(x + (1.2 + k * 0.4 + d * 0.8) * s, y - (4.6 + k * 1.5) * s, 0.7 * s, 1.1 * s, d * 24), Q, { tone: 0.9 }); };
const king = (p, x, y, s, { age = 'adult', ...more } = {}) => {
  const young = age === 'young', v = y + (more.sit ? 6.4 : 0) * s;
  if (young) { person(p, x, y, s, K, { skin: FAIR, hat: B, robe: true, ...more }); p.paint(curve([[x - 4.4 * s, v - 22 * s], [x - 3.6 * s, v - 26 * s], [x, v - 27.6 * s], [x + 3.6 * s, v - 26 * s], [x + 4.4 * s, v - 22 * s]]), K, { tone: 0.9 }); return; }
  sprig(p, x + 1.4 * s, v - 25 * s, 0.9 * s); afghan(p, x, y, s, age === 'elder' ? N : K, { wrap: age === 'elder' ? C : K, beard: age === 'elder' ? I : B, ...more });
  if (!more.back) p.paint(curve([[x - 2.6 * s, v - 15 * s], [x, v - 12 * s], [x + 2.6 * s, v - 15 * s], [x + 1.6 * s, v - 7 * s], [x - 1.6 * s, v - 7 * s]]), D, { tone: 0.6 });
  if (age === 'elder' && !more.back) p.paint(ellipse(x + (more.look ?? 0) * 0.8 * s, v - 19.6 * s, 1.3 * s, 1 * s), E, { tone: 1.4 });
};
const boy = (p, x, y, s, ink = K, more = {}) => person(p, x, y, s, ink, { skin: FAIR, hat: B, robe: true, ...more });
const aziz = (p, x, y, s, more = {}) => { person(p, x, y, s, V, { skin: FAIR, hat: Y, robe: true, ...more }); const v = y + (more.sit ? 6.4 : 0) * s; p.paint(ellipse(x, v - 24.6 * s, 4.8 * s, 3 * s), L, { tone: 0.6 }); };
const darwish = (p, x, y, s, more = {}) => turban(p, x, y, s, V, { cloth: V, cap: V, beard: INK.hair, skin: TAN, ...more });
const vizier = (p, x, y, s, more = {}) => afghan(p, x, y, s, A, { wrap: W, beard: E, ...more });
const clerk = (p, x, y, s, more = {}) => afghan(p, x, y, s, INK.sur, { wrap: W, beard: null, ...more });
const persian = (p, x, y, s, ink = P, more = {}) => { person(p, x, y, s, ink, { skin: FAIR, hat: B, robe: true, ...more }); const v = y + (more.sit ? 6.4 : 0) * s; p.paint(curve([[x - 4 * s, v - 22 * s], [x - 4 * s, v - 28 * s], [x - 2 * s, v - 32 * s], [x, v - 29 * s], [x + 2 * s, v - 32 * s], [x + 4 * s, v - 28 * s], [x + 4 * s, v - 22 * s]]), ink, { tone: 0.8 }).paint(limb(x - 4 * s, v - 23 * s, 0.9 * s, x + 4 * s, v - 23 * s, 0.9 * s), C, { tone: 0.8 }); };
const hindu = (p, x, y, s, ink = C, { wrap = ink, ...more } = {}) => turban(p, x, y, s, ink, { cloth: wrap, cap: wrap, beard: null, skin: DARK, ...more });
const sikhElder = (p, x, y, s, more = {}) => turban(p, x, y, s, C, { cloth: X, cap: X, beard: W, skin: TAN, ...more });
const lady = (p, x, y, s, ink, veil = W, more = {}) => cloth(p, x, y, s, ink, veil, B, { skin: FAIR, ...more });
const healer = (p, x, y, s, more = {}) => lady(p, x, y, s, R, V, more);

// ---- 물건과 집

const steps = (p, list) => { for (const [x, y] of list) p.paint(ellipse(x, y, 1.8, 0.9), L, { tone: 0.2, edge: false }); };
const wet = (p, x, y, w, h) => p.paint(flat(x, y, w, h), A, { tone: 0, edge: false, detail: (u, v) => (mod(v + Math.sin(u * 0.3) * 1.4, 5) === 0 ? 1.1 : -0.1) });
const rain = (p) => { for (let k = 0; k < 44; k += 1) { const x = mod(k * 37, 97), y = mod(k * 53, 90); p.paint(limb(x, y, 0.25, x - 2, y + 6, 0.25), A, { tone: 1.2, edge: false }); } };
// 수도승이 꿰맨 작은 천막
const toyTent = (p, x, y, s, ink = W, open = true) => { p.paint(shape([[x - 6 * s, y], [x, y - 10 * s], [x + 6 * s, y]], { round: 0.03 }), ink, { tone: 0.7, detail: (u) => (mod((u - x) / s, 4) === 0 ? -0.6 : 0.2) }); if (open) p.paint(shape([[x - 1.8 * s, y], [x, y - 5.4 * s], [x + 1.8 * s, y]], { round: 0 }), B, { tone: 0.3 }); p.paint(limb(x, y - 10 * s, 0.3 * s, x, y - 13 * s, 0.3 * s), L, { tone: 0.8 }); };
const tentOf = (p, x, y, s, ink) => { p.paint(shape([[x - 15 * s, y], [x - 12 * s, y - 11 * s], [x, y - 21 * s], [x + 12 * s, y - 11 * s], [x + 15 * s, y]], { round: 0.04 }), ink, { tone: 0.4, detail: (u) => (mod((u - x) / s, 6) < 1 ? -0.9 : 0.2) }).paint(shape([[x - 4 * s, y], [x, y - 14 * s], [x + 4 * s, y]], { round: 0 }), B, { tone: 0 }); };
const brick = (p, y, h, { from = -2, to = 98, tone = 0, towers = [], gate = null, ink = INK.terracotta } = {}) => {
  p.paint(flat(from, y - h, to - from, h), ink, { tone, detail: (u, v) => (mod(v - y, 3) === 0 || mod(u + mod((v - y) / 3, 2) * 3, 6) === 0 ? -0.6 : 0.2) });
  for (let x = from; x < to; x += 5) p.paint(curve([[x, y - h], [x, y - h - 2.4], [x + 1.8, y - h - 4], [x + 3.6, y - h - 2.4], [x + 3.6, y - h]]), ink, { tone: tone + 0.3 });
  for (const [x, w, k] of towers) p.paint(flat(x - w / 2, y - k, w, k), ink, { tone: tone + 0.4, detail: (u, v) => (mod(v - y, 3) === 0 ? -0.6 : 0.2) }).paint(ellipse(x, y - k, w * 0.62, 4), ink, { tone: tone + 0.7 });
  if (gate !== null) p.paint(curve([[gate - 7, y], [gate - 7, y - h * 0.55], [gate, y - h * 0.9], [gate + 7, y - h * 0.55], [gate + 7, y]]), B, { tone: tone - 0.1 });
};
const shoe = (p, x, y, s, ink = R) => p.paint(curve([[x - 5 * s, y], [x - 5 * s, y - 4 * s], [x - 0.6 * s, y - 4 * s], [x + 4 * s, y - 2.6 * s], [x + 7 * s, y - 4.6 * s], [x + 6 * s, y]]), ink, { tone: 0.5 }).paint(ellipse(x - 2.6 * s, y - 3.8 * s, 2.3 * s, 0.8 * s), B, { tone: 0.3 });
const peacock = (p, x, y, s, ink = K) => { for (let k = -3; k <= 3; k += 1) p.paint(limb(x, y - 3 * s, 1 * s, x + Math.sin(k * 0.42) * 12 * s, y - (3 + Math.cos(k * 0.42) * 12) * s, 1.8 * s), ink, { tone: 0.4 + (mod(k, 2)) * 0.4 }).paint(ellipse(x + Math.sin(k * 0.42) * 12 * s, y - (3 + Math.cos(k * 0.42) * 12) * s, 1.5 * s, 1.5 * s), Q, { tone: 1 }); p.paint(ellipse(x, y - 2 * s, 3 * s, 4 * s), A, { tone: 0.7 }).paint(limb(x, y - 4 * s, 1.1 * s, x + 1 * s, y - 9 * s, 1 * s), A, { tone: 0.9 }); };
const iron = (p, x, y, s) => { for (const [a, b] of [[-3.4, 0], [0, 0], [3.4, 0], [-1.7, -2.4], [1.7, -2.4], [0, -4.8]]) p.paint(ellipse(x + a * s, y + (b - 1.2) * s, 1.7 * s, 1.3 * s), I, { tone: 0.6 }); };
const rug = (p, x, y, w, h, ink = R, hole = false) => { p.paint(shape([[x - w * 0.84, y], [x + w * 0.84, y], [x + w, y + h], [x - w, y + h]], { round: 0 }), ink, { tone: 0.3, detail: (u, v) => (mod(v - y, 5) === 0 ? 1 : mod(u + v, 8) === 0 ? -0.8 : 0.1) }); if (hole) p.paint(ellipse(x, y + h * 0.5, w * 0.3, h * 0.26), B, { tone: 0.1 }).paint(ellipse(x, y + h * 0.5 + 0.6, w * 0.2, h * 0.16), D, { tone: -0.3 }); };
const robeOf = (p, x, y, s) => { p.paint(curve([[x - 5 * s, y - 26 * s], [x + 5 * s, y - 26 * s], [x + 16 * s, y - 19 * s], [x + 13 * s, y - 13 * s], [x + 8 * s, y - 15 * s], [x + 11 * s, y], [x - 11 * s, y], [x - 8 * s, y - 15 * s], [x - 13 * s, y - 13 * s], [x - 16 * s, y - 19 * s]]), D, { tone: 0.4 }); for (const [a, b, c] of [[-5, -8, C], [4, -5, L], [6, -14, C], [-3, -18, L], [-10, -18, C], [1, -11, Y]]) p.paint(flat(x + a * s, y + b * s, 4 * s, 3.4 * s), c, { tone: 0.6, detail: (u, v) => (mod(u + v, 3) === 0 ? -0.8 : 0.2) }); };
const litter = (p, x, y, s, ink) => p.paint(limb(x - 19 * s, y - 14 * s, 0.8 * s, x + 19 * s, y - 14 * s, 0.8 * s), L, { tone: 0.7 }).paint(shape([[x - 10 * s, y - 15 * s], [x + 10 * s, y - 15 * s], [x + 9 * s, y - 2 * s], [x - 9 * s, y - 2 * s]], { round: 0.15 }), ink, { tone: 0.4, detail: (u) => (mod((u - x) / s, 4) === 0 ? -0.9 : 0.2) }).paint(curve([[x - 11 * s, y - 14 * s], [x - 7 * s, y - 19 * s], [x, y - 21 * s], [x + 7 * s, y - 19 * s], [x + 11 * s, y - 14 * s]]), ink, { tone: 0.9 });
const octagon = (p, x, y, s) => { p.paint(shape([[x - 15 * s, y], [x - 15 * s, y - 17 * s], [x - 9 * s, y - 20 * s], [x + 9 * s, y - 20 * s], [x + 15 * s, y - 17 * s], [x + 15 * s, y]], { round: 0 }), C, { tone: 0.3, detail: (u, v) => (mod((v - y) / s, 6) === 0 ? -0.6 : 0.2) }); for (const d of [-10, 0, 10]) p.paint(curve([[x + (d - 3) * s, y], [x + (d - 3) * s, y - 9 * s], [x + d * s, y - 13 * s], [x + (d + 3) * s, y - 9 * s], [x + (d + 3) * s, y]]), K, { tone: d ? 0.2 : -0.3 }); blueDome(p, x, y - 20 * s, 0.75 * s); for (const d of [-14, 14]) p.paint(limb(x + d * s, y - 18 * s, 1 * s, x + d * s, y - 27 * s, 0.8 * s), K, { tone: 0.8 }); };
const horse = (p, x, y, s, coat = INK.horse) => standing(p, x, y, s, coat);
const camp = (p, y, inks = [K, C, L]) => [6, 24, 42, 60, 78, 94].forEach((x, i) => tentsFar(p, [x], y + (i % 2) * 2, 0.6 + (i % 3) * 0.1, inks[i % inks.length]));

export const AHMADSHAH = {
  // 작은 창 너머의 말 한 마리
  ahJail() {
    const p = hall(60, 58, { ink: F, night: true, tone: -0.4 }); p.paint(flat(54, 14, 34, 30), INK.far, { tone: 1.6 }); land(p, 92, F, -0.5); p.paint(ellipse(71, 43, 18, 5), D, { tone: 0.3 }); horse(p, 71, 42, 0.62); for (const x of [54, 62, 70, 78, 86]) p.paint(limb(x, 13, 1, x, 45, 1), I, { tone: 0.7 }); p.paint(flat(52, 44, 38, 4), F, { tone: 0.4 });
    afghan(p, 26, 92, 1.75, L, { wrap: C, look: 0.8, sit: true }); boy(p, 52, 94, 1.35, K, { back: true }); pot(p, 86, 92, 1); return p;
  },
  // 궁의 문 앞에 앉은 젊은이와 등을 보인 임금
  ahEar() {
    const p = day(1.1); brick(p, 58, 40, { tone: 0.1, towers: [[8, 14, 52], [88, 14, 52]], gate: 48 }); land(p, 58, C, 0.2); carpet(p, 60, 22, M); persian(p, 66, 94, 2, P, { look: -0.8, right: null, pose: 'point' }); king(p, 32, 92, 1.6, { age: 'young', look: 0.8, sit: true }); hindu(p, 88, 80, 1.2, W, { look: -0.8 }); p.paint(limb(49, 63, 0.7, 43, 58, 0.3), S, { tone: 1.2 }); return p;
  },
  // 줄지어 선 작은 천막
  ahTents() {
    const p = dusk(); ridge(p, L, 44, 9, 5, -0.3); land(p, 52, D, -0.1); camp(p, 56, [P, C, P]); darwish(p, 26, 90, 1.7, { sit: true, look: 0.7, pose: 'open' }); for (const [x, y, s, c] of [[46, 84, 1, W], [60, 88, 1.3, C], [76, 92, 1.1, K]]) toyTent(p, x, y, s, c); king(p, 90, 82, 1.45, { age: 'young', look: -0.8 }); return p;
  },
  // 둥글게 앉은 부족장들과 보리 이삭
  ahBarley() {
    const p = day(); ridge(p, D, 40, 10, 3, 0); blueDome(p, 18, 46, 0.7); land(p, 46, V, 0.1); for (let x = 60; x < 98; x += 4) sprig(p, x, 60 + mod(x, 5), 0.9); for (const [x, c, w] of [[12, R, W], [28, L, Q], [68, INK.sur, C], [84, Y, W]]) afghan(p, x, 72, 1.1, c, { wrap: w, look: x < 48 ? 0.8 : -0.8, sit: true }); king(p, 46, 88, 1.7, { look: 0.3, sit: true }); darwish(p, 66, 92, 1.7, { look: -0.8, left: [-9, -24] }); sprig(p, 51, 56, 1.4); return p;
  },
  // 도장을 찍은 종이와 공작새
  ahSeal() {
    const p = hall(50, 48, { rug: K, ink: C }); p.paint(ellipse(74, 26, 15, 15), G, { tone: 0.6 }).paint(ellipse(74, 26, 12.4, 12.4), C, { tone: 0.8 }); peacock(p, 74, 34, 0.85); cushion(p, 30, 70, 18, K); king(p, 30, 66, 1.55, { sit: true, look: 0.6 }); table(p, 56, 90, 32, 12); sheet(p, 50, 75, 10, 9); p.paint(ellipse(50, 76, 2, 2), K, { tone: 0.6 }); p.paint(limb(62, 77, 2, 62, 71, 1.4), G, { tone: 0.9 }); clerk(p, 84, 95, 1.7, { look: -0.8, pose: 'open' }); return p;
  },
  // 강가의 구겨진 천막 하나
  ahSabir() {
    const p = gloom(); brick(p, 34, 12, { tone: -0.3, towers: [[20, 10, 20], [76, 10, 20]], gate: 48 }); water(p, 34, 62, 0); land(p, 62, D, -0.2); reeds(p, [4, 9, 88, 93], 66, 12); toyTent(p, 48, 90, 1.9, W); steps(p, [[44, 84], [52, 87]]); aziz(p, 78, 94, 1.65, { look: -0.8, pose: 'open' }); king(p, 20, 94, 1.7, { look: 0.8, pose: 'down' }); return p;
  },
  // 어머니와 등불 하나
  ahNephew() {
    const p = hall(48, 46, { rug: R, ink: D, night: true, tone: -0.4 }); candle(p, 48, 72); table(p, 48, 86, 20, 12); lady(p, 26, 92, 1.75, N, C, { look: 0.8, sit: true }); king(p, 70, 90, 1.7, { look: -0.8, sit: true, pose: 'down' }); toyTent(p, 88, 92, 0.9, K); return p;
  },
  // 눈 속의 버려진 바퀴와 두 말
  ahSnow() {
    const p = gloom(); ridge(p, INK.far, 40, 14, 6, 0.2); snowland(p, 46); for (const [x, y, s] of [[12, 60, 0.6], [30, 56, 0.5], [84, 58, 0.55]]) { tentOf(p, x, y, s, C); p.paint(ellipse(x, y, 11 * s, 2.4), W, { tone: 0.9 }); } cannon(p, 76, 72, 0.9, 1, 0.1); p.paint(ellipse(74, 70, 13, 4), W, { tone: 0.8 }); horse(p, 32, 88, 1.15); horse(p, 58, 92, 1.1, INK.hide); aziz(p, 45, 96, 1.3, { look: -0.6 }); king(p, 84, 95, 1.5, { look: -0.8, pose: 'fold' }); flakes(p, W, 60, 4); return p;
  },
  // 안장마다 얹은 쇳덩이
  ahIron() {
    const p = day(); ridge(p, L, 44, 12, 4, 0); land(p, 50, D, 0.1); for (const [x, y, s] of [[14, 62, 0.65], [40, 60, 0.6], [66, 62, 0.65]]) { horse(p, x, y, s, INK.hide); iron(p, x, y - 13 * s, 0.7); } horse(p, 28, 90, 1.2); iron(p, 28, 74, 1.2); turban(p, 58, 94, 1.75, I, { cloth: R, cap: R, beard: E, skin: TAN, look: -0.8, pose: 'open' }); king(p, 82, 94, 1.7, { look: -0.8 }); iron(p, 68, 95, 1.1); return p;
  },
  // 사원 하나만 선 도시
  ahMosque() {
    const p = gloom(); ridge(p, L, 40, 8, 6, -0.3); land(p, 48, D, -0.2); blueDome(p, 62, 50, 1.2); minaret(p, 38, 50, 0.9); for (const [x, w, h] of [[2, 14, 9], [20, 10, 5], [82, 14, 8]]) p.paint(shape([[x, 62], [x + 1, 62 - h], [x + w * 0.4, 62 - h * 0.5], [x + w * 0.7, 62 - h * 1.1], [x + w, 62]], { round: 0 }), D, { tone: -0.3 }); smoke(p, 12, 50, 0.6); smoke(p, 88, 52, 0.5); persian(p, 32, 92, 1.65, H, { look: 0.8 }); king(p, 86, 93, 1.7, { look: -0.8, pose: 'down' }); basket(p, 58, 92, 1); return p;
  },
  // 눈먼 왕과 내민 귀
  ahBlind() {
    const p = hall(50, 46, { rug: H, ink: C }); blueDome(p, 48, 40, 0.5); cushion(p, 30, 74, 19, H); persian(p, 32, 72, 1.75, C, { sit: true, look: 0.8, right: [10, -17] }); king(p, 58, 84, 1.7, { look: -0.8, sit: true }); vizier(p, 86, 92, 1.5, { look: -0.8 }); return p;
  },
  // 혼자 걸어 들어온 총독
  ahSon() {
    const p = hall(48, 44, { rug: K, ink: K, tone: 0.1 }); p.paint(shape([[38, 44], [48, 6], [58, 44]], { round: 0 }), INK.far, { tone: 1.4 }); cushion(p, 24, 74, 18, R); king(p, 25, 71, 1.7, { sit: true, look: 0.8 }); turban(p, 62, 90, 1.85, M, { cloth: W, cap: M, beard: B, skin: TAN, look: -0.8, pose: 'open' }); afghan(p, 88, 76, 1.2, I, { look: -0.8, spear: true }); return p;
  },
  // 솥을 실은 군마와 닫힌 집
  ahDelhi() {
    const p = gloom(); brick(p, 40, 18, { tone: -0.2, towers: [[16, 10, 30], [82, 10, 30]], gate: 48 }); blueDome(p, 66, 24, 0.4); land(p, 40, D, -0.2); for (const x of [2, 74]) p.paint(flat(x, 42, 22, 22), C, { tone: -0.2 }).paint(flat(x + 7, 50, 8, 14), B, { tone: 0.2 }).paint(shape([[x + 1, 44], [x + 6, 43], [x + 5, 49], [x, 50]], { round: 0 }), B, { tone: 0 }); camel(p, 40, 74, 0.9); horse(p, 26, 92, 1.1); for (const [x, y, s] of [[20, 77, 0.9], [29, 76, 0.8]]) pot(p, x, y, s, I); afghan(p, 60, 94, 1.65, K, { look: -0.8, pose: 'open' }); king(p, 84, 95, 1.6, { look: -0.8, pose: 'down' }); return p;
  },
  // 강가에 남은 등과 꽃 바구니
  ahMathura() {
    const p = dusk(); ridge(p, V, 40, 5, 4, -0.4); for (const [x, s] of [[14, 0.9], [34, 0.7], [84, 0.9]]) p.paint(flat(x - 7 * s, 44 - 12 * s, 14 * s, 12 * s), C, { tone: -0.2 }).paint(curve([[x - 6 * s, 44 - 12 * s], [x - 5 * s, 44 - 24 * s], [x, 44 - 32 * s], [x + 5 * s, 44 - 24 * s], [x + 6 * s, 44 - 12 * s]]), C, { tone: 0.1 }); water(p, 44, 70, -0.1, INK.dawn); land(p, 68, C, -0.2); for (let k = 0; k < 4; k += 1) p.paint(flat(0, 68 + k * 4, 97, 0.8), F, { tone: -0.4 }); for (const [x, y] of [[20, 86], [36, 92], [52, 88]]) { basket(p, x, y, 0.8, [R, Q, INK.sur][mod(x, 3)]); } shoe(p, 60, 94, 0.7, L); shoe(p, 12, 94, 0.6, D); healer(p, 80, 94, 1.65, { look: -0.8, pose: 'down' }); return p;
  },
  // 구멍 난 깔개를 사이에 둔 두 사람
  ahQuran() {
    const p = day(); ridge(p, Z, 40, 14, 5, 0); mudWall(p, 42, 14, { from: 54, tone: 0.1, towers: [62, 80, 95] }); land(p, 46, D, 0.1); tentOf(p, 20, 54, 0.9, K); rug(p, 48, 70, 16, 14, R, true); king(p, 22, 90, 1.7, { look: 0.8, sit: true }); afghan(p, 76, 90, 1.7, Z, { look: -0.8, sit: true, pose: 'open' }); vizier(p, 92, 72, 1.1, { look: -0.8 }); p.paint(flat(44, 90, 9, 5), V, { tone: 0.5 }).paint(flat(45, 91, 7, 3), C, { tone: 0.8 }); return p;
  },
  // 비 오는 강가의 새 손님
  ahCamel() {
    const p = gloom(); ridge(p, V, 38, 5, 3, -0.1); water(p, 40, 56, 0.2); land(p, 56, V, 0); tentOf(p, 14, 64, 0.8, K); tentOf(p, 84, 62, 0.7, M); camel(p, 62, 72, 0.9); king(p, 20, 93, 1.65, { look: 0.8 }); afghan(p, 42, 94, 1.65, INK.sur, { look: 0.6, wrap: C, pose: 'open' }); persian(p, 66, 94, 1.65, M, { look: -0.8 }); hindu(p, 87, 94, 1.45, W, { look: -0.8 }); sheet(p, 80, 80, 7, 7); rain(p); return p;
  },
  // 말을 탄 채 강으로 들어간 왕
  ahYamuna() {
    const p = gloom(); ridge(p, V, 32, 5, 7, -0.2); water(p, 34, 97, 0); for (const x of [8, 20, 88]) horse(p, x, 42, 0.42, INK.hide); horse(p, 44, 78, 1.25); king(p, 43, 66, 1.2, { sit: true, look: 0.8 }); wet(p, 16, 72, 58, 9); for (const [x, y, w] of [[44, 73, 26], [30, 80, 16], [60, 82, 18], [82, 58, 10]]) p.paint(ellipse(x, y, w, 1), W, { tone: 0.6, edge: false }); aziz(p, 16, 92, 1.4, { look: 0.8, right: [9, -16] }); wet(p, 4, 84, 28, 13); p.paint(limb(74, 40, 0.5, 86, 30, 0.5), L, { tone: 1 }).paint(ellipse(80, 35, 2.4, 1.4, -40), C, { tone: 1 }); return p;
  },
  // 붉은 천막과 건너편의 불빛
  ahDitch() {
    const p = starry(); land(p, 48, D, -0.6); for (let x = 3; x < 98; x += 7) p.paint(ellipse(x, 46 + mod(x, 3), 0.9, 1.2), INK.dawn, { tone: 1.6, edge: false }); p.paint(flat(0, 54, 97, 5), B, { tone: 0.2 }); tentOf(p, 24, 82, 1.35, R); for (const x of [68, 80, 92]) { horse(p, x, 68, 0.6); afghan(p, x - 1, 58, 0.55, K, { look: -0.8, sit: true }); } king(p, 50, 94, 1.75, { look: 0.8 }); hindu(p, 78, 94, 1.55, W, { look: -0.8 }); sheet(p, 71, 80, 7, 7); return p;
  },
  // 꺼진 진영과 쓰다 만 이름들
  ahLetter() {
    const p = dusk(); land(p, 44, D, -0.3); for (const [x, y, s, c] of [[12, 52, 0.5, O], [32, 50, 0.4, C], [80, 52, 0.55, O]]) { tentOf(p, x, y, s, c); } smoke(p, 56, 50, 0.6); for (const [x, y] of [[8, 62], [24, 66], [90, 64]]) helmet(p, x, y, 0.7); shoe(p, 40, 66, 0.5, D); table(p, 48, 90, 34, 13); for (const x of [38, 48, 58]) sheet(p, x, 74, 8, 8); hindu(p, 22, 95, 1.7, W, { look: 0.8, pose: 'down' }); king(p, 78, 94, 1.75, { look: -0.8, pose: 'down' }); return p;
  },
  // 들판에 남은 신발 한 짝
  ahKup() {
    const p = gloom(); ridge(p, V, 42, 4, 5, -0.5); land(p, 46, D, -0.3); for (const [x, y] of [[18, 56], [64, 54]]) p.paint(flat(x - 9, y - 7, 18, 5), L, { tone: 0 }).paint(ellipse(x - 6, y - 1, 3.4, 3.4), L, { tone: -0.2 }).paint(limb(x + 9, y - 5, 0.7, x + 18, y, 0.6), L, { tone: 0 }); for (const [x, y] of [[36, 62], [84, 64], [10, 70]]) basket(p, x, y, 0.6, C); ox(p, 88, 58, 0.55, C); sikhElder(p, 34, 94, 1.75, { look: 0.8, pose: 'down' }); shoe(p, 58, 90, 1.2); healer(p, 82, 94, 1.55, { look: -0.8, pose: 'down' }); return p;
  },
  // 등불이 켜진 작은 집과 빈 뜰
  ahThirty() {
    const p = dusk(); water(p, 44, 60, -0.1); p.paint(flat(26, 38, 44, 8), F, { tone: -0.2 }); for (const [x, h] of [[30, 6], [40, 3], [52, 5], [62, 2]]) p.paint(flat(x, 38 - h, 7, h), C, { tone: -0.2 }); land(p, 58, C, -0.1); p.paint(flat(4, 40, 24, 26), INK.terracotta, { tone: 0 }).paint(flat(11, 48, 10, 18), INK.dawn, { tone: 1 }); for (let k = 0; k < 6; k += 1) p.paint(limb(9 + k * 3, 74, 0.6, 9 + k * 3, 62, 0.5), S, { tone: 0.8 }); afghan(p, 46, 94, 1.65, Z, { look: 0.8, pose: 'down' }); king(p, 74, 94, 1.75, { look: -0.8, pose: 'down' }); return p;
  },
  // 여덟 갈래로 흐르는 강
  ahChenab() {
    const p = gloom(); ridge(p, INK.far, 32, 12, 4, 0); land(p, 38, D, 0); for (const [y, h] of [[42, 4], [50, 5], [60, 8]]) wet(p, 0, y, 97, h); water(p, 72, 97, 0); camel(p, 70, 80, 0.8); wet(p, 54, 74, 34, 8); for (const [x, y] of [[14, 78], [88, 90], [48, 76]]) p.paint(flat(x - 4, y - 4, 8, 5), L, { tone: 0.4 }).paint(ellipse(x, y + 1, 7, 1), W, { tone: 0.6, edge: false }); aziz(p, 30, 94, 1.6, { look: 0.8, right: [10, -14] }); afghan(p, 56, 95, 1.55, Z, { look: -0.8, left: [-9, -14] }); wet(p, 14, 88, 58, 9); p.paint(limb(40, 79, 0.7, 47, 79, 0.7), R, { tone: 0.8 }); return p;
  },
  // 걸어 둔 낡은 외투와 새 도시
  ahCloak() {
    const p = hall(54, 50, { rug: K, ink: C }); p.paint(flat(66, 10, 26, 28), INK.far, { tone: 1.5 }); mudWall(p, 38, 9, { from: 66, to: 92, tone: 0.2, towers: [72, 86] }); p.paint(limb(14, 27, 1, 54, 27, 1), L, { tone: 0.8 }); robeOf(p, 34, 54, 1.15); king(p, 12, 95, 1.55, { age: 'elder', look: 0.8 }); vizier(p, 60, 94, 1.55, { look: -0.8 }); turban(p, 86, 94, 1.55, I, { cloth: R, cap: R, beard: E, skin: TAN, look: -0.8, pose: 'open' }); return p;
  },
  // 두 마리 말과 앓는 왕
  ahNose() {
    const p = day(1); ridge(p, L, 42, 14, 3, 0); mudWall(p, 48, 10, { to: 40, tone: 0.1, towers: [8, 26] }); land(p, 48, D, 0.1); horse(p, 24, 78, 1.15); horse(p, 66, 76, 1.15, W); aziz(p, 10, 94, 1.45, { look: 0.8 }); king(p, 46, 95, 1.75, { age: 'elder', look: 0.6 }); turban(p, 82, 95, 1.6, Y, { cloth: L, cap: L, beard: E, skin: DARK, look: -0.8, right: [6, -30], left: [-6, -30] }); return p;
  },
  // 종이 위의 세 천막
  ahLast() {
    const p = starry(); ridge(p, INK.far, 44, 16, 5, -0.2); moon(p, 78, 14, 5); land(p, 54, D, -0.5); tentOf(p, 26, 72, 1.5, K); p.paint(flat(38, 78, 32, 5), R, { tone: 0.3 }); king(p, 46, 86, 1.55, { age: 'elder', sit: true, look: 0.6 }); p.paint(shape([[56, 78], [74, 76], [76, 92], [58, 94]], { round: 0.03 }), C, { tone: 0.8 }); for (const x of [61, 66, 71]) p.paint(limb(x - 2, 88, 0.45, x, 82, 0.45), B).paint(limb(x, 82, 0.45, x + 2, 88, 0.45), B).paint(limb(x - 2, 88, 0.45, x + 2, 88, 0.45), B); turban(p, 86, 94, 1.6, W, { cloth: K, cap: K, beard: null, skin: DARK, look: -0.8 }); candle(p, 40, 95); return p;
  },
  // 휘장을 친 가마와 여덟 모 난 무덤
  ahToday() {
    const p = day(1.1); sun(p, 82, 14, 6); ridge(p, L, 42, 12, 6, 0); woods(p, [[8, 50, 0.7], [90, 50, 0.7]]); land(p, 50, D, 0.2); octagon(p, 62, 56, 1.05); litter(p, 26, 80, 0.95, K); afghan(p, 8, 84, 1.2, I, { look: 0.8 }); afghan(p, 45, 84, 1.2, I, { look: -0.8 }); horse(p, 76, 90, 1); horse(p, 90, 94, 0.95, W); aziz(p, 60, 95, 1.45, { look: 0.8 }); toyTent(p, 38, 92, 0.9, W); sprig(p, 26, 60, 1.2); return p;
  },
};
