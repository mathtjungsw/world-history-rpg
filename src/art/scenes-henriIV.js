import { standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, glitter, ridge, sky, starry } from './scene-parts.js';
import { chair, fog, lady, man as gentleman, sheet, window0 } from './scenes-gustav.js';
import { field, paving, wall, woods } from './scenes-hellas.js';
import { barge, candle, chapel, crowd, hall, keep, room, table, timber } from './scenes-jeanne.js';
import { sail, seaView } from './scenes-napoleon.js';
import { tents } from './scenes-saladin.js';
import { bristle, daylight, dusk, gloom, mud } from './scenes-suleiman.js';
import { cart, goblet, paper, smoke, stones } from './scenes-timur.js';

// 앙리 4세 편의 배경. 마늘과 포도주, 닳은 갈색 윗옷과 흰 깃털, 나무 위의 구경꾼, 창끝에 꿴 빵, 정원의 빠른 산책, 굴러가는 호두, 두 수레에 막힌 마차는 책에 적힌 대로이고
// 건물과 옷의 생김새, 솥을 인 주아네는 모두 게임용 각색이다. 죽음은 빈 침대와 꺾인 깃털로만 나타냈다.

const { navarre: P, lily: J, ligue: U, tercio: Z, savoia: T, silver: V, snow: W, black: K, leather: L, rome: R, sand: D, leaf: A, bronze: B, stone: O, ginger: G, cream: C, hair: H, night: N, iron: I, steel: E, water: Q, yellow: Y } = INK;

// ---- 사람

// 목을 두르는 둥근 주름깃
const ruff = (p, x, y, s) => { p.paint(ellipse(x, y - 16.4 * s, 4.2 * s, 1.7 * s), W, { tone: 0.9, detail: (px) => (Math.floor((px - x) / s + 40) % 2 === 0 ? -0.7 : 0.3) }); };
const strap = (p, x, y, s, ink) => p.paint(limb(x - 3 * s, y - 15 * s, 0.8 * s, x + 3 * s, y - 10.4 * s, 0.8 * s), ink, { tone: 0.8 });
// 한 시대 앞선 사람: 레이스 깃 대신 주름깃
const man = (p, x, y, s, ink, { band = null, lift = 0, ruffed = true, ...more } = {}) => gentleman(p, x, y, s, ink, { lace: false, lift, wear: () => { if (more.back) return; if (band) strap(p, x, y + lift * s, s, band); if (ruffed) ruff(p, x, y + lift * s, s); }, ...more });
const cap = (p, x, y, s, ink, feather = null) => { p.paint(ellipse(x, y - 25 * s, 5 * s, 2.2 * s, -8), ink, { tone: 0.6 }).paint(limb(x - 4 * s, y - 23.4 * s, 0.7 * s, x + 4 * s, y - 24 * s, 0.7 * s), ink, { tone: 0.2 }); if (feather) p.paint(curve([[x + 3 * s, y - 25 * s], [x - 2 * s, y - 29.6 * s], [x - 8 * s, y - 27 * s], [x - 7.4 * s, y - 24 * s], [x - 3 * s, y - 26.4 * s]]), feather, { tone: 0.9 }); };
// 흰 깃털
const feather = (p, x, y, s, side = -1) => p.paint(curve([[x, y], [x + side * 3 * s, y - 5 * s], [x + side * 9 * s, y - 6 * s], [x + side * 13 * s, y - 1 * s], [x + side * 13 * s, y + 5 * s], [x + side * 10 * s, y + 0.6 * s], [x + side * 5 * s, y - 1 * s]]), W, { tone: 1, detail: (px, py) => (Math.floor(px * 0.8 + py * 1.3) % 4 === 0 ? -0.9 : 0.2) });
// 앙리. age 0 소년, 1 청년, 2 반백, 3 센 머리. bare면 맨머리다.
const henri = (p, x, y, s, { age = 2, bare = false, coat = L, lift = 0, ...more } = {}) => {
  const hair = age < 2 ? L : V;
  man(p, x, y, s, coat, { cap: bare ? null : O, beard: age === 0 ? null : hair, long: 0.6, hair, legs: O, band: age === 0 ? null : W, lift, ...more });
  if (!bare && !more.back) feather(p, x + 2 * s, y + (lift - 26) * s, s * 0.8);
};
// 솥을 인 요리사 주아네. old면 흰머리다.
const pot = (p, x, y, s) => { p.paint(curve([[x - 5 * s, y], [x - 5.6 * s, y - 5 * s], [x - 3 * s, y - 8 * s], [x + 3 * s, y - 8 * s], [x + 5.6 * s, y - 5 * s], [x + 5 * s, y]]), I, { tone: 0.5 }).paint(limb(x - 5.4 * s, y, 0.8 * s, x + 5.4 * s, y, 0.8 * s), I, { tone: 1 }).paint(ellipse(x + 2 * s, y - 5 * s, 1.2 * s, 1 * s), I, { tone: -0.6, edge: false }); };
const janot = (p, x, y, s, { worn = true, old = false, lift = 0, ...more } = {}) => { person(p, x, y, s, C, { robe: false, legs: O, hat: old ? W : G, skin: INK.tan, wear: () => p.paint(flat(x - 3 * s, y + (lift - 11) * s, 6 * s, 6 * s), D, { tone: 0.4 }), ...more }); if (worn) pot(p, x, y + (lift - 22) * s, s * 0.95); };
const soldier = (p, x, y, s, ink, { helmet = I, band = null, pike = false, ...more } = {}) => {
  if (pike) p.paint(limb(x + 5 * s, y, 0.6 * s, x + 5 * s, y - 40 * s, 0.5 * s), L, { tone: 0.6 }).paint(shape([[x + 5 * s, y - 45 * s], [x + 6.4 * s, y - 40 * s], [x + 3.6 * s, y - 40 * s]], { round: 0.2 }), E, { tone: 0.8 });
  person(p, x, y, s, ink, { robe: false, legs: O, hat: H, skin: INK.tan, wear: () => { if (band && !more.back) strap(p, x, y, s, band); }, ...(pike ? { right: [5, -12] } : {}), ...more });
  p.paint(curve([[x - 6 * s, y - 22.6 * s], [x - 3.4 * s, y - 25 * s], [x - 2 * s, y - 28 * s], [x + 2 * s, y - 28 * s], [x + 3.4 * s, y - 25 * s], [x + 6 * s, y - 22.6 * s], [x, y - 23.8 * s]]), helmet, { tone: 0.6 });
};
const rosny = (p, x, y, s, more = {}) => man(p, x, y, s, K, { cap: null, beard: L, long: 0.9, hair: L, band: W, ...more });
const mornay = (p, x, y, s, more = {}) => man(p, x, y, s, K, { robe: true, cap: null, beard: V, long: 0.9, hair: V, ...more });
const chicot = (p, x, y, s, more = {}) => { person(p, x, y, s, A, { robe: false, legs: R, hat: K, skin: INK.tan, ...more }); for (const [side, ink] of [[-1, R], [1, A]]) p.paint(curve([[x, y - 26 * s], [x + side * 6 * s, y - 28 * s], [x + side * 9 * s, y - 22 * s], [x + side * 5 * s, y - 23 * s], [x, y - 23 * s]]), ink, { tone: 0.7 }).paint(ellipse(x + side * 9 * s, y - 21 * s, 1.1 * s, 1.1 * s), B, { tone: 1.2 }); };
const scarf = (p, x, y, s, ink) => p.paint(curve([[x - 4.2 * s, y - 17 * s], [x - 4.4 * s, y - 23 * s], [x, y - 26.8 * s], [x + 4.4 * s, y - 23 * s], [x + 4.2 * s, y - 17 * s], [x + 3 * s, y - 21.6 * s], [x, y - 23.6 * s], [x - 3 * s, y - 21.6 * s]]), ink, { tone: 0.7 });
const goodwife = (p, x, y, s, ink, shawl = C, more = {}) => { gown(p, x, y, s, ink, more.hair ?? L, more); scarf(p, x, y, s, shawl); };
const queen = (p, x, y, s, more = {}) => { lady(p, x, y, s, K, K, more); scarf(p, x, y, s, K); p.paint(curve([[x - 2.6 * s, y - 22 * s], [x, y - 24.6 * s], [x + 2.6 * s, y - 22 * s], [x, y - 23.2 * s]]), W, { tone: 0.8 }); };
const baby = (p, x, y, s) => { p.paint(ellipse(x, y, 5 * s, 2.8 * s, -18), W, { tone: 0.8 }).paint(ellipse(x + 3.6 * s, y - 1.6 * s, 2 * s, 2 * s), INK.pale, { tone: 0.7 }).dot(K, 0, x + 3.2 * s, y - 1.8 * s, 0.6 * s, 0.6 * s).dot(K, 0, x + 4.6 * s, y - 1.8 * s, 0.6 * s, 0.6 * s); };
const banner = (p, x, y, h, ink, mark = null, side = 1) => { p.paint(limb(x, y, 0.7, x, y - h, 0.6), L, { tone: 0.6 }).paint(curve([[x, y - h + 1], [x + side * 8, y - h], [x + side * 16, y - h + 2], [x + side * 15, y - h + 12], [x + side * 8, y - h + 10], [x, y - h + 12]]), ink, { tone: 0.5 }); if (mark) p.paint(limb(x + side * 7.6, y - h + 2, 0.8, x + side * 7.6, y - h + 9, 0.8), mark, { tone: 1, edge: false }).paint(limb(x + side * 3, y - h + 5.4, 0.8, x + side * 13, y - h + 5.6, 0.8), mark, { tone: 1, edge: false }); };
const glow = (p, x, y, r, tone = 0.2) => p.paint(ellipse(x, y, r, r * 0.9), INK.dawn, { tone, edge: false, clip: (px, py) => (Math.floor(px * 2) + Math.floor(py * 2)) % 2 === 0 });
const rain = (p) => { for (let i = 0; i < 60; i += 1) { const x = noise(i, 1, 4) * 100, y = noise(i, 2, 4) * 92; p.line(INK.far, 3, x, y, x - 1.4, y + 4.4, 0.5); } };
const barrel = (p, x, y, s) => p.paint(curve([[x - 4 * s, y], [x - 5 * s, y - 5 * s], [x - 4 * s, y - 10 * s], [x + 4 * s, y - 10 * s], [x + 5 * s, y - 5 * s], [x + 4 * s, y]]), L, { tone: 0.4 }).paint(limb(x - 4.6 * s, y - 3 * s, 0.6 * s, x + 4.6 * s, y - 3 * s, 0.6 * s), I, { tone: 0.8 }).paint(limb(x - 4.6 * s, y - 7 * s, 0.6 * s, x + 4.6 * s, y - 7 * s, 0.6 * s), I, { tone: 0.8 });
const kettleFire = (p, x, y, s) => { fire(p, x, y + 2, 0.5 * s); for (const side of [-1, 1]) p.paint(limb(x + side * 9 * s, y + 2, 0.7 * s, x, y - 18 * s, 0.6 * s), L, { tone: 0.5 }); p.paint(limb(x, y - 18 * s, 0.3 * s, x, y - 10 * s, 0.3 * s), I, { tone: 0.4 }).paint(curve([[x - 6 * s, y - 10 * s], [x + 6 * s, y - 10 * s], [x + 5.4 * s, y - 4 * s], [x, y - 2.4 * s], [x - 5.4 * s, y - 4 * s]]), I, { tone: 0.5 }).paint(ellipse(x, y - 10 * s, 6 * s, 1.6 * s), D, { tone: 0.8 }); };
const loaf = (p, x, y, s) => p.paint(ellipse(x, y, 3.4 * s, 2 * s, -8), D, { tone: 0.6 }).line(L, 2, x - s, y - 0.8 * s, x + s, y + 0.8 * s, 0.4 * s);
const gate = (p, x, y, w, h, ink = O, open = true) => { p.paint(flat(x - w / 2 - 7, y - h - 8, w + 14, h + 8), ink, { tone: 0.2, detail: (px, py) => ((Math.floor(px) + Math.floor(py / 5) * 4) % 11 < 1 || Math.floor(py) % 5 === 0 ? -0.8 : 0.1) }); for (let i = 0; i < 5; i += 1) p.paint(flat(x - w / 2 - 7 + i * ((w + 10) / 4), y - h - 12, 4, 5), ink, { tone: 0.4 }); p.paint(curve([[x - w / 2, y], [x - w / 2, y - h * 0.7], [x, y - h], [x + w / 2, y - h * 0.7], [x + w / 2, y]]), open ? K : L, { tone: open ? 0.3 : 0.2 }); };
const bed = (p, x, y, w, ink, { sheetInk = W } = {}) => { p.paint(flat(x, y - 8, w, 9), L, { tone: 0.2 }).paint(flat(x - 2, y - 24, 4, 27), L, { tone: 0.5 }).paint(flat(x + w - 2, y - 15, 3, 18), L, { tone: 0.5 }).paint(flat(x + 2, y - 12, w - 4, 6), sheetInk, { tone: 0.6 }).paint(ellipse(x + 8, y - 14, 6, 3.4), W, { tone: 0.9 }).paint(curve([[x + 15, y - 13], [x + w * 0.6, y - 14.6], [x + w - 2, y - 12], [x + w - 1, y - 2], [x + 15, y - 2]]), ink, { tone: 0.3, detail: (px, py) => (Math.floor(px + py * 0.5) % 7 === 0 ? -0.8 : 0.1) }); };
const hedge = (p, x, y, w, h) => p.paint(shape([[x, y], [x, y - h], [x + w, y - h], [x + w, y]], { round: 0.1 }), A, { tone: -0.2, detail: (px, py) => (cloud(px, py, 4, 3) - 0.5) * 2.4 });
const books = (p, x, y, w, seed) => { for (let i = 0, at = x; at < x + w - 2; i += 1) { const b = 2 + noise(i, seed, 3) * 1.6; const h = 7 + noise(i, seed, 5) * 3; p.paint(flat(at, y - h, b, h), [R, L, J, A, D, K][Math.floor(noise(i, seed, 7) * 6)], { tone: 0.4 }); at += b + 0.3; } p.paint(flat(x - 1, y, w + 2, 1.6), L, { tone: 0.6 }); };

export const HENRIIV = {
  // 마늘 한 쪽을 갓난 손자의 입술에 대는 할아버지
  h4Cradle() {
    const p = room({ night: true, hearth: true });
    bed(p, 4, 58, 26, R);
    man(p, 46, 65, 1.5, R, { robe: true, cap: null, beard: W, hair: W, long: 1.2, look: 0.8, left: [-1, -11], right: [7, -14] }); cap(p, 46, 65, 1.5, K, W);
    baby(p, 53, 47, 1.35); p.paint(ellipse(58.6, 41, 1.6, 2.2, 20), W, { tone: 1.2 });
    goodwife(p, 72, 66, 1.4, O, C, { look: -0.8, reach: [-7, -13] });
    table(p, 32, 57, 7); goblet(p, 30, 57, 0.8); for (const x of [34, 37]) p.paint(ellipse(x, 55.6, 1.6, 1.6), W, { tone: 0.9 });
    return p;
  },
  // 언덕에서 싸움을 내려다보는 열다섯 살. 솥을 쓴 아이
  h4Hill() {
    const p = gloom();
    ridge(p, INK.rock, 40, 8, 3, 0.2); field(p, 42, INK.grass, -0.4);
    for (let i = 0; i < 16; i += 1) p.paint(limb(52 + i * 2.6, 48 + (i % 3), 0.4, 52 + i * 2.6, 40 + (i % 3), 0.3), L, { tone: 0 }).paint(ellipse(52 + i * 2.6, 49 + (i % 3), 1.2, 1.6), i % 2 ? I : R, { tone: -0.2 }); smoke(p, 66, 46, 0.6); smoke(p, 86, 46, 0.5);
    p.paint(curve([[-4, 62], [20, 55], [48, 57], [64, 70], [100, 74], [100, 100], [-4, 100]]), INK.grass, { tone: 0.1, detail: (x, y) => (cloud(x, y * 1.4, 9, 4) - 0.5) * 2 });
    henri(p, 40, 66, 1.3, { age: 0, bare: true, coat: R, look: 0.8, right: [8.6, -18] }); man(p, 20, 67, 1.45, K, { cap: K, beard: W, hair: W, long: 1, look: 0.8, right: [6, -13] });
    janot(p, 60, 76, 1.1, { look: -0.8, pose: 'hip' }); return p;
  },
  // 노트르담 앞의 금빛 무대
  h4Wedding() {
    const p = daylight();
    for (const x of [24, 72]) p.paint(flat(x - 11, 4, 22, 50), INK.cream, { tone: 0.1, detail: (px, py) => (Math.floor(py) % 9 === 0 ? -0.6 : 0.1) }).paint(flat(x - 6, 12, 4, 18), O, { tone: -0.8 }).paint(flat(x + 2, 12, 4, 18), O, { tone: -0.8 });
    p.paint(flat(34, 22, 28, 32), INK.cream, { tone: 0.3 }).paint(ellipse(48, 32, 8, 8), Q, { tone: 0.4, detail: (x, y) => (Math.floor(Math.atan2(y - 32, x - 48) * 3) % 2 ? 0.8 : -0.6) });
    for (const x of [24, 48, 72]) p.paint(curve([[x - 6, 55], [x - 6, 45], [x, 40], [x + 6, 45], [x + 6, 55]]), L, { tone: -0.6 });
    paving(p, 58, O, 0);
    p.paint(flat(8, 53, 80, 6, -0.1), B, { tone: 0.8 }).paint(flat(8, 59, 80, 10), B, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) });
    henri(p, 38, 59, 1.35, { age: 1, bare: true, coat: Y, legs: Y, look: 0.8, right: [6, -11] }); lady(p, 57, 59, 1.35, J, K, { look: -0.8, reach: [-7, -11] }); for (let i = -3; i <= 3; i += 1) p.paint(ellipse(57 + i * 1.4, 23.6 + i * i * 0.2, 0.8, 0.8), W, { tone: 1.4 });
    man(p, 18, 59, 1.15, K, { cap: K, beard: W, hair: W, look: 0.8 }); man(p, 78, 59, 1.15, J, { cap: K, feather: W, look: -0.8 }); crowd(p, 78, 1.1, 2, 98, 0); return p;
  },
  // 새벽의 종탑과 비어 있는 침대
  h4Bell() {
    const p = starry();
    p.paint(flat(0, 0, SIZE, 60), K, { tone: 0.4 }).paint(flat(0, 60, SIZE, 40), L, { tone: -0.7, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.8 : 0) });
    p.paint(flat(32, 6, 34, 40), INK.dawn, { tone: -0.2 }).paint(flat(44, 16, 10, 30), O, { tone: -1.2 }).paint(shape([[42, 17], [49, 3], [56, 17]], { round: 0.1 }), O, { tone: -1.4 }).paint(curve([[46, 28], [46, 23], [49, 20], [52, 23], [52, 28]]), INK.dawn, { tone: 1 }).paint(curve([[47, 27], [48, 23], [50, 23], [51, 27]]), B, { tone: 0.4 });
    for (const x of [34, 58]) p.paint(shape([[x - 3, 46], [x - 3, 36], [x + 2, 31], [x + 7, 36], [x + 7, 46]], { round: 0 }), K, { tone: 0.6 });
    p.paint(limb(49, 6, 0.9, 49, 46, 0.9), L, { tone: 0.2 }).paint(limb(32, 26, 0.9, 66, 26, 0.9), L, { tone: 0.2 }); for (const [a, b, c, d] of [[31, 5, 67, 5], [31, 46, 67, 46], [31, 5, 31, 46], [67, 5, 67, 46]]) p.paint(limb(a, b, 1.4, c, d, 1.4), L, { tone: 0.4 });
    bed(p, 3, 63, 24, J); bed(p, 70, 63, 24, U); bed(p, 34, 72, 28, R); p.paint(shape([[60, 78], [66, 76], [68, 80], [62, 82]], { round: 0.2 }), L, { tone: 0.6 }); return p;
  },
  // 밤의 언 숲을 달리는 앙리와 도비녜
  h4Hunt() {
    const p = starry();
    ridge(p, INK.rock, 48, 8, 5, -0.6); p.paint(flat(0, 52, SIZE, 48), W, { tone: -0.9, detail: (x, y) => (cloud(x * 0.6, y * 1.8, 12, 4) - 0.5) * 1.8 });
    for (const [x, s] of [[6, 1.2], [22, 0.8], [52, 0.7], [76, 0.9], [92, 1.3]]) { p.paint(limb(x, 60, 1.4 * s, x, 14, 0.8 * s), L, { tone: -0.9 }); for (const [dy, dx] of [[-14, 9], [-22, -8], [-30, 7]]) p.paint(limb(x, 60 + dy * s, 0.8 * s, x + dx * s, 60 + (dy - 9) * s, 0.4 * s), L, { tone: -0.8 }); }
    rider(p, 24, 74, 1.1, K, INK.hide, { hat: K, skin: INK.pale }); rider(p, 62, 78, 1.35, L, INK.horse, { hat: L, skin: INK.pale, hand: [8, -20] }); feather(p, 63, 40, 1); flakes(p, 16, 4); return p;
  },
  // 네라크의 부엌. 순무와 류트
  h4Kitchen() {
    const p = room({ hearth: true });
    p.paint(limb(4, 14, 1, 62, 14, 1), L, { tone: 0.6 }); for (const [x, ink] of [[12, I], [22, B], [32, I]]) p.paint(ellipse(x, 21, 3.6, 4), ink, { tone: 0.6 }).paint(limb(x, 14, 0.4, x, 18, 0.4), I); for (const x of [42, 47, 52]) p.paint(ellipse(x, 19, 1.8, 2.2), W, { tone: 0.8 }).paint(limb(x, 14, 0.4, x, 18, 0.4), D);
    janot(p, 58, 62, 1.35, { look: 0.8, worn: false, right: [8, -11] }); pot(p, 74, 56, 1.3); smoke(p, 74, 46, 0.4, 0.8);
    henri(p, 16, 64, 1.35, { age: 1, look: 0.8, pose: 'open' }); lady(p, 40, 64, 1.3, R, K, { look: -0.8 });
    table(p, 28, 61, 17); p.paint(flat(12, 65, 32, 9), C, { tone: 0.1, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) }); for (const x of [18, 24, 30, 38]) p.paint(ellipse(x, 59, 2.6, 2.4), C, { tone: 0.8 }).paint(ellipse(x, 57.2, 1.4, 1), INK.pompey, { tone: 0.8 }).paint(limb(x, 56.4, 0.6, x + 1, 53, 0.5), A, { tone: 0.7 }); rosny(p, 90, 65, 1.2, { look: -0.8, left: [-5, -12] }); sheet(p, 80, 45, 6, 8); return p;
  },
  // 몽테뉴의 책방
  h4Mayor() {
    const p = room({ hearth: false });
    p.paint(flat(4, 4, 50, 46), L, { tone: -0.5 }); for (let i = 0; i < 4; i += 1) books(p, 6, 14 + i * 11, 46, i + 2);
    window0(p, 66, 12, 20, 30); p.paint(flat(0, 9, SIZE, 1.4), L, { tone: 0.2 });
    chair(p, 26, 62, 1.2, A); man(p, 28, 58, 1.4, K, { cap: null, hair: L, beard: L, long: 0.3, sit: true, lift: 6.4, look: 0.8, right: [6, -11] });
    p.paint(curve([[32, 59], [32, 53], [36, 51], [40, 54], [40, 59]]), K, { tone: 0.7 }).paint(ellipse(39, 51, 2.6, 2.4), K, { tone: 0.9 }).paint(shape([[37, 50], [37, 47], [39, 49]], { round: 0 }), K, { tone: 0.8 }).paint(shape([[39.4, 49], [41, 47], [41, 50]], { round: 0 }), K, { tone: 0.8 }).dot(Y, 4, 38.4, 50.8, 0.8, 0.8).dot(Y, 4, 40, 50.8, 0.8, 0.8);
    table(p, 54, 56, 9); sheet(p, 48, 53.6, 9, 3); candle(p, 60, 56); henri(p, 76, 66, 1.5, { age: 1, look: -0.8, left: [-7, -14] }); return p;
  },
  // 거울 앞의 반쪽 흰 수염
  h4Mirror() {
    const p = room({ hearth: false });
    window0(p, 8, 10, 20, 32);
    p.paint(ellipse(58, 26, 15, 19), B, { tone: 0.8 }).paint(ellipse(58, 26, 12, 16), INK.far, { tone: 1.4 });
    p.paint(curve([[48, 41], [50, 36], [58, 34], [66, 36], [68, 41]]), L, { tone: 0.4 }).paint(ellipse(58, 25, 6.4, 8), INK.pale, { tone: 0.6 }).paint(curve([[51, 24], [51, 17], [58, 14], [65, 17], [65, 24], [62, 19], [54, 19]]), L, { tone: 0.4 });
    for (const x of [55.4, 60.8]) p.paint(ellipse(x, 24, 0.8, 1), K, { tone: -2, edge: false }); p.paint(curve([[58, 28.6], [52, 28], [48.6, 31], [53, 31]]), L, { tone: 0.2 }).paint(curve([[58, 28.6], [64, 28], [67.4, 31], [63, 31]]), W, { tone: 1.2 }).paint(ellipse(58, 34, 2, 2.4), L, { tone: 0.3 });
    table(p, 58, 52, 14); candle(p, 70, 52); p.paint(ellipse(48, 51, 4, 1.6), W, { tone: 0.8 });
    henri(p, 38, 68, 1.6, { age: 1, bare: true, look: 0.8, right: [2, -17.6] }); mornay(p, 16, 66, 1.35, { look: 0.8, pose: 'fold' }); janot(p, 84, 67, 1.3, { worn: false, look: -0.8, left: [-7, -14] }); p.paint(shape([[68, 48], [76, 46], [78, 56], [70, 57]], { round: 0.2 }), W, { tone: 0.7 }); return p;
  },
  // 마랑의 물길과 배와 새
  h4Reeds() {
    const p = daylight();
    ridge(p, A, 34, 5, 8, 0); timber(p, 74, 38, 0.6); keep(p, 88, 38, 0.36, 0.2, O);
    p.paint(flat(0, 38, SIZE, 62), Q, { tone: 0.2, detail: (x, y) => (cloud(x * 0.5, y * 2.4, 9, 4) - 0.5) * 1.6 }); field(p, 90, INK.grass, 0);
    for (const [x, y, s] of [[24, 14, 1], [34, 20, 0.8], [62, 12, 1], [72, 18, 0.7], [48, 24, 0.7]]) p.line(K, 1, x - 3 * s, y - 1.4 * s, x, y, 0.7).line(K, 1, x, y, x + 3 * s, y - 1.4 * s, 0.7);
    henri(p, 40, 58, 1.35, { age: 1, sit: true, lift: 6.4, look: 0.8, right: [8.6, -15] }); janot(p, 60, 58, 1.25, { sit: true, lift: 6.4, look: 0.8, right: [7, -8], left: [2, -8] });
    p.paint(curve([[18, 58], [26, 70], [72, 70], [84, 57], [70, 61], [32, 62]]), L, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.1) }).paint(limb(68, 50, 0.7, 84, 76, 0.7), L, { tone: 0.9 });
    for (const [x, y] of [[20, 78], [54, 80]]) p.paint(ellipse(x, y, 5, 1.8), V, { tone: 0.8 }).paint(shape([[x - 4, y], [x - 8, y - 2.4], [x - 8, y + 2.4]], { round: 0.1 }), V, { tone: 0.6 }).dot(K, 0, x + 3, y - 0.6, 0.8, 0.8);
    for (let i = 0; i < 26; i += 1) { const x = i < 13 ? i * 1.6 : 78 + (i - 13) * 1.7; const h = 18 + noise(i, 2, 3) * 14; p.paint(limb(x, 92, 0.5, x + 1.6, 92 - h, 0.4), A, { tone: 0.2 }); if (i % 3 === 0) p.paint(ellipse(x + 1.6, 92 - h, 0.9, 2.6), L, { tone: 0.5 }); } return p;
  },
  // 검은 옷의 카트린과 마주 앉은 앙리
  h4Lioness() {
    const p = hall({ ink: O, tone: -0.9, glass: true, floor: L, rug: J });
    chair(p, 28, 60, 1.4, J); queen(p, 28, 62, 1.45, { look: 0.8 }); candle(p, 48, 54); table(p, 48, 54, 7);
    henri(p, 68, 65, 1.5, { age: 1, look: -0.8, pose: 'hip' }); man(p, 88, 63, 1.2, N, { cap: K, feather: Y, look: -0.8, right: [6, -13] }); person(p, 8, 63, 1.15, J, { hat: H, look: 0.8, robe: false, spear: true }); return p;
  },
  // 싸움 앞에 무릎 꿇고 노래하는 병사들
  h4Psalm() {
    const p = dusk();
    ridge(p, INK.rock, 42, 7, 6, -0.2); woods(p, [[8, 48, 0.8], [90, 48, 0.8]]); field(p, 46, INK.grass, -0.3);
    for (let i = 0; i < 12; i += 1) p.paint(limb(10 + i * 7, 52, 0.4, 10 + i * 7, 26, 0.4), L, { tone: 0.2 });
    mornay(p, 48, 58, 1.4, { look: 0, pose: 'open', cap: null }); p.paint(shape([[42, 40], [48, 41.4], [54, 40], [54, 46], [48, 47.4], [42, 46]], { round: 0 }), C, { tone: 0.9 }).line(L, 1, 48, 41.4, 48, 47, 0.6);
    for (const [x, y, s, ink] of [[14, 62, 1.1, O], [26, 66, 1.2, L], [72, 66, 1.2, O], [86, 62, 1.1, L]]) { kneeler(p, x, y, s, ink, { side: x < 48 ? 1 : -1, hat: I, skin: INK.tan }); }
    kneeler(p, 38, 78, 1.5, L, { side: 1, hat: H, skin: INK.pale }); p.paint(curve([[36, 58], [44, 66], [45, 69], [35, 61]]), W, { tone: 0.8 }); kneeler(p, 62, 78, 1.4, K, { side: -1, hat: H, skin: INK.pale }); return p;
  },
  // 빼앗은 깃발들이 걸린 식탁 방
  h4Flags() {
    const p = hall({ ink: O, tone: -0.8, night: true, floor: L });
    for (const [x, ink, m] of [[14, J, B], [32, R, W], [66, J, W], [84, Y, R]]) p.paint(limb(x - 7, 8, 0.8, x + 7, 8, 0.8), L, { tone: 0.6 }).paint(shape([[x - 6, 8], [x + 6, 8], [x + 6, 32], [x, 27], [x - 6, 33]], { round: 0.1 }), ink, { tone: 0.3 }).paint(limb(x, 11, 1, x, 25, 1), m, { tone: 1, edge: false }).paint(limb(x - 4, 17, 1, x + 4, 17, 1), m, { tone: 1, edge: false });
    henri(p, 34, 60, 1.4, { age: 1, look: 0.8, right: [7, -13] }); man(p, 62, 60, 1.35, J, { cap: null, beard: G, hair: G, look: -0.8, left: [-6, -12] }); p.paint(limb(47, 34, 0.7, 47, 58, 0.7), L, { tone: 0.7 }).paint(shape([[47, 34], [56, 36], [55, 45], [47, 44]], { round: 0.1 }), J, { tone: 0.7 });
    p.paint(flat(24, 59, 48, 4, -0.2), L, { tone: 0.7 }).paint(flat(25, 62, 46, 10), P, { tone: 0.1, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.1) }); for (const x of [32, 60]) candle(p, x, 60); loaf(p, 44, 58.6, 1); goblet(p, 52, 60, 0.9); mornay(p, 12, 65, 1.25, { look: 0.8 }); soldier(p, 86, 66, 1.25, L, { band: W, look: -0.8, pose: 'fold' }); return p;
  },
  // 편지를 고쳐 쓰는 밤
  h4Letter() {
    const p = room({ night: true, hearth: true });
    glow(p, 44, 50, 16); mornay(p, 34, 58, 1.45, { sit: true, lift: 6.4, look: 0.8, right: [8, -8.6], left: [0, -9] }); table(p, 46, 56, 16); sheet(p, 38, 53.4, 12, 3); candle(p, 58, 56); p.paint(curve([[46, 54], [47, 46], [50, 42], [50, 48]]), W, { tone: 1 });
    henri(p, 72, 66, 1.5, { bare: true, look: -0.8, pose: 'hip' }); for (const [x, y] of [[18, 72], [26, 76], [62, 77], [52, 74]]) p.paint(ellipse(x, y, 3, 2.4), C, { tone: 0.6 }).line(O, 1, x - 1.6, y, x + 1, y - 1, 0.5); return p;
  },
  // 구경꾼 너머로 팔을 뻗는 두 임금
  h4Tours() {
    const p = daylight();
    keep(p, 76, 40, 0.6, 0.2); woods(p, [[12, 50, 1.3], [36, 46, 0.9], [92, 48, 1]]); field(p, 46, INK.grass, 0);
    for (const [x, y] of [[9, 26], [17, 22]]) person(p, x, y + 6, 0.62, x < 12 ? R : Q, { sit: true, hat: L, robe: false, look: 0.8 });
    crowd(p, 58, 1, 2, 98, -0.2);
    henri(p, 26, 68, 1.55, { look: 0.8, right: [10, -16], left: [-6, -13] }); for (const side of [-1, 1]) p.paint(curve([[26 + side * 4, 44], [26 + side * 8, 47], [26 + side * 9, 62], [26 + side * 5, 62]]), R, { tone: 0.3 });
    man(p, 70, 68, 1.5, K, { cap: K, feather: W, beard: H, long: 0.2, hair: H, look: -0.8, left: [-10, -16], right: [5, -12] }); p.paint(limb(67.4, 50, 0.9, 72.6, 50, 0.9), Q, { tone: 1 }).paint(limb(70, 47, 0.9, 70, 53, 0.9), Q, { tone: 1 }); crowd(p, 84, 1.2, 34, 62, 0); return p;
  },
  // 모자를 눌러쓴 귀족들과 두 자루 촛불
  h4Hats() {
    const p = hall({ ink: N, tone: -1, night: true, floor: L });
    p.paint(flat(32, 6, 32, 50), J, { tone: -0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) }).paint(flat(37, 14, 22, 42), K, { tone: 0.4 }); p.paint(flat(38, 48, 20, 10), W, { tone: 0.2 }).paint(flat(30, 6, 36, 4), B, { tone: 0.4 });
    for (const [x, side] of [[30, 1], [66, -1]]) { kneeler(p, x, 66, 1.15, L, { side, hat: L, skin: INK.pale }); p.paint(limb(x + side * 6.4, 57, 0.8, x + side * 6.4, 46, 0.8), C, { tone: 1 }).paint(ellipse(x + side * 6.4, 43.6, 1.3, 2.3), INK.dawn, { tone: 3 }); }
    henri(p, 48, 76, 1.5, { back: true }); feather(p, 50, 36, 1.2);
    for (const [x, y, ink, s] of [[8, 66, U, 1.3], [20, 72, R, 1.3], [78, 72, J, 1.3], [90, 66, K, 1.3]]) { man(p, x, y, s, ink, { cap: K, look: x < 48 ? 0.8 : -0.8, pose: 'fold' }); p.paint(curve([[x - 7 * s, y - 21 * s], [x, y - 23 * s], [x + 7 * s, y - 21 * s], [x, y - 19.4 * s]]), K, { tone: 0.7 }); } return p;
  },
  // 디에프 항구와 갓 구운 빵
  h4Dieppe() {
    const p = seaView(false, 32); sail(p, 18, 44, 0.6, P); sail(p, 44, 42, 0.5, Q); keep(p, 86, 40, 0.42, 0, O);
    timber(p, 78, 58, 1, 0, INK.roof); p.paint(flat(0, 52, SIZE, 46), O, { tone: 0.1, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.8 : 0) });
    henri(p, 34, 66, 1.5, { look: 0.8, right: [7, -13] }); goodwife(p, 60, 66, 1.45, Q, W, { look: -0.8, reach: [-7, -13], skin: INK.tan });
    p.paint(curve([[42, 52], [56, 52], [54, 60], [44, 60]]), D, { tone: 0.3, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -0.9 : 0.1) }); for (const [x, y] of [[44, 51], [49, 49.6], [54, 51]]) loaf(p, x, y, 0.9); smoke(p, 49, 46, 0.3, 1);
    janot(p, 12, 67, 1.3, { look: 0.8, pose: 'open' }); man(p, 84, 67, 1.3, R, { cap: K, beard: V, robe: true, look: -0.8, left: [2, -10] }); return p;
  },
  // 줄 앞에서 숄베르크를 껴안는 앙리
  h4Pardon() {
    const p = daylight();
    ridge(p, A, 40, 4, 9, 0.2); field(p, 42, INK.grass, 0.1); for (let i = 0; i < 14; i += 1) { p.paint(limb(4 + i * 6.8, 54, 0.4, 4 + i * 6.8, 24, 0.4), L, { tone: 0.3 }); } for (const x of [6, 18, 30, 66, 78, 90]) soldier(p, x, 56, 0.85, x < 48 ? K : L, { band: W, look: 0, helmet: K });
    standing(p, 20, 72, 1.1, W, { saddle: R, mane: V }); standing(p, 80, 72, 1.05, K, { saddle: P, mane: K });
    man(p, 56, 70, 1.55, K, { cap: K, beard: Y, hair: Y, long: 0.8, look: -0.8, left: [-6, -13] }); henri(p, 44, 71, 1.55, { look: 0.8, right: [8, -14], left: [3, -11] }); return p;
  },
  // 성벽에서 내려온 할머니와 솥
  h4Hunger() {
    const p = gloom();
    for (const x of [28, 66]) person(p, x, 34, 0.7, O, { hat: L, robe: false, look: 0 });
    wall(p, 26, 24, O, { towers: [12, 48, 84], tone: -0.2 }); mud(p, 48, -0.2);
    for (const x of [30, 66]) { p.paint(limb(x + 8, 52, 0.5, x + 5, 20, 0.4), L, { tone: 0.7 }); loaf(p, x + 5, 20, 0.7); }
    soldier(p, 36, 54, 0.9, L, { back: true, band: W }); soldier(p, 72, 54, 0.9, O, { back: true });
    kettleFire(p, 52, 72, 1.1); goodwife(p, 72, 72, 1.35, O, O, { hair: V, look: -0.8, reach: [-7, -11] }); person(p, 86, 73, 0.85, L, { hat: L, robe: false, look: -0.8 });
    janot(p, 36, 72, 1.25, { worn: false, look: 0.8, right: [7, -12] }); p.paint(limb(45, 57, 0.7, 51, 62, 0.7), L, { tone: 0.8 }); henri(p, 14, 70, 1.45, { look: 0.8, pose: 'fold' }); return p;
  },
  // 침대에 엎드린 앙리 곁의 사람들
  h4Bedside() {
    const p = room({ night: true, hearth: false });
    bed(p, 20, 66, 56, R); p.paint(curve([[34, 52], [36, 45], [48, 43], [56, 48], [56, 54]]), W, { tone: 0.7 }).paint(ellipse(30, 45, 5.4, 6), INK.pale, { tone: 0.6 }).paint(curve([[24, 45], [24, 38], [31, 36], [36, 41], [35, 45], [31, 41]]), V, { tone: 0.5 }).paint(curve([[27, 48], [33, 48], [32, 54], [29, 54]]), V, { tone: 0.6 }); for (const x of [28, 32]) p.paint(ellipse(x, 44.6, 0.7, 0.9), K, { tone: -2, edge: false });
    p.paint(curve([[50, 56], [52, 46], [64, 44], [73, 50], [74, 62], [50, 62]]), R, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.5) % 7 === 0 ? -0.8 : 0.1) }).paint(limb(34, 52, 1.6, 40, 58, 1.3), W, { tone: 0.8 });
    rosny(p, 86, 67, 1.4, { look: -0.8, left: [-6, -13] }); mornay(p, 10, 66, 1.35, { look: 0.8, right: [6, -14] }); paper(p, 19, 47, 6, 8); table(p, 54, 74, 8); candle(p, 58, 74); p.paint(ellipse(50, 73, 3, 1.2), I, { tone: 0.8 }); return p;
  },
  // 솥 손잡이에 묶인 방울 모자
  h4Bells() {
    const p = starry(); field(p, 52, INK.grass, -0.9); tents(p, [[14, 56, 0.9], [84, 56, 0.9]], P);
    glow(p, 48, 60, 20, 0.4); kettleFire(p, 48, 74, 1.5);
    p.paint(curve([[56, 60], [60, 56], [68, 58], [70, 66], [66, 68], [64, 63], [58, 63]]), R, { tone: 0.7 }).paint(curve([[56, 60], [54, 66], [58, 74], [63, 74], [60, 67], [60, 62]]), A, { tone: 0.6 }).paint(ellipse(68, 69, 1.5, 1.5), B, { tone: 1.4 }).paint(ellipse(61, 76, 1.5, 1.5), B, { tone: 1.4 });
    janot(p, 24, 74, 1.4, { worn: false, sit: false, look: 0.8, pose: 'fold' }); henri(p, 82, 74, 1.5, { bare: true, look: -0.8, pose: 'fold' }); return p;
  },
  // 어느 문으로 들어갈지 묻는 밤
  h4Night() {
    const p = room({ night: true, hearth: false });
    bed(p, 24, 66, 46, J); p.paint(flat(20, 4, 56, 5), J, { tone: 0.4 }); for (const x of [22, 70]) p.paint(shape([[x - 2, 8], [x + 6, 8], [x + 4, 60], [x - 2, 60]], { round: 0.1 }), J, { tone: 0.1, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.8 : 0.1) });
    henri(p, 46, 62, 1.4, { bare: true, coat: W, sit: true, lift: 6.4, look: 0.8, pose: 'fold', band: null }); rosny(p, 84, 68, 1.4, { look: -0.8, left: [-6, -12] }); mornay(p, 10, 68, 1.4, { look: 0.8, pose: 'fold' }); table(p, 64, 72, 7); candle(p, 64, 72); return p;
  },
  // 닫힌 성당 문을 두드리는 흰옷의 앙리
  h4Knock() {
    const p = daylight();
    p.paint(flat(14, 0, 68, 56), INK.cream, { tone: 0, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 6) * 5) % 13 < 1 || Math.floor(y) % 6 === 0 ? -0.6 : 0.1) }); for (const r of [18, 15, 12]) p.paint(curve([[48 - r, 58], [48 - r, 32], [48, 16 + (18 - r)], [48 + r, 32], [48 + r, 58]]), r === 12 ? L : O, { tone: r === 12 ? 0 : r / 30 }); p.paint(limb(48, 24, 0.7, 48, 58, 0.7), K, { tone: 0 }); for (const y of [34, 48]) p.paint(limb(38, y, 0.8, 58, y, 0.8), I, { tone: 0.6 }); for (const x of [45, 51]) p.paint(ellipse(x, 42, 1.4, 1.8), B, { tone: 1.2 });
    paving(p, 57, O, 0.1); for (let i = 0; i < 30; i += 1) p.paint(ellipse(26 + noise(i, 3, 2) * 44, 60 + noise(i, 4, 2) * 28, 1, 0.8), [R, Y, W, INK.pompey][i % 4], { tone: 0.8 });
    henri(p, 44, 68, 1.5, { bare: true, coat: W, legs: W, back: true, band: null }); p.paint(limb(49, 47, 1.7, 51, 41, 1.3), W, { tone: 0.8 }).paint(ellipse(51.4, 39.4, 1.7, 1.7), INK.pale, { tone: 0.8 });
    rosny(p, 74, 72, 1.3, { look: -0.8 }); janot(p, 20, 72, 1.2, { worn: false, look: 0.8 }); crowd(p, 80, 1.1, 0, 16, 0); crowd(p, 80, 1.1, 84, 98, 0); return p;
  },
  // 비 오는 새벽에 열린 새 문
  h4Gate() {
    const p = gloom(); p.paint(flat(0, 40, SIZE, 20), O, { tone: -0.5 }); gate(p, 48, 62, 26, 34, O); mud(p, 60, -0.3);
    p.paint(shape([[36, 62], [36, 40], [28, 44], [28, 67]], { round: 0 }), L, { tone: 0.3 }).paint(shape([[60, 62], [60, 40], [68, 44], [68, 67]], { round: 0 }), L, { tone: 0.3 }); glow(p, 48, 50, 10, -0.4);
    man(p, 74, 72, 1.4, U, { cap: U, feather: W, beard: V, hair: V, band: W, look: -0.8, left: [-7, -14] }); p.paint(ellipse(63, 53, 2.4, 3), INK.jin, { tone: 1.8 }).paint(limb(63, 49, 0.4, 64, 46, 0.4), I); henri(p, 28, 74, 1.5, { look: 0.8, right: [6, -12] }); for (const x of [6, 14]) soldier(p, x, 70, 1.15, L, { band: W, pike: true, look: 0.8 }); goodwife(p, 92, 74, 1.15, O, O, { look: -0.8, hair: V }); rain(p); return p;
  },
  // 해진 셔츠와 손수건을 세는 시종
  h4Shirts() {
    const p = room({ hearth: true }); p.paint(limb(2, 16, 0.5, 62, 14, 0.5), D, { tone: 0.6 });
    for (const x of [8, 26, 44]) { p.paint(shape([[x, 16], [x + 5, 15], [x + 7, 17], [x + 9, 15], [x + 14, 16], [x + 16, 25], [x + 12, 26], [x + 12, 37], [x + 2, 37], [x + 2, 26], [x - 2, 25]], { round: 0.1 }), W, { tone: 0.6 }); p.paint(ellipse(x + 9, 29, 1.4, 2), O, { tone: -0.4 }).line(O, 1, x + 4, 22, x + 5, 27, 0.6); }
    person(p, 26, 66, 1.4, Q, { hat: L, robe: false, skin: INK.pale, look: 0.8, right: [7, -13], left: [2, -11] }); p.paint(flat(32, 46, 10, 7), W, { tone: 0.8 }).line(O, 1, 32, 49, 42, 49, 0.4);
    henri(p, 56, 67, 1.5, { age: 3, bare: true, coat: C, band: null, look: -0.8, pose: 'hip' }); rosny(p, 86, 67, 1.3, { look: -0.8, left: [-5, -12] }); sheet(p, 75, 46, 6, 9); return p;
  },
  // 정원을 빨리 걷는 앙리와 숨찬 마옌
  h4Walk() {
    const p = daylight(); keep(p, 48, 38, 0.6, 0.3); hedge(p, 0, 50, 32, 14); hedge(p, 66, 50, 32, 14); field(p, 48, INK.grass, 0.2); p.paint(shape([[42, 48], [54, 48], [96, 98], [0, 98]], { round: 0 }), D, { tone: 0.6 });
    for (const x of [14, 82]) p.paint(ellipse(x, 30, 7, 7), A, { tone: 0.3 }).paint(limb(x, 37, 1, x, 44, 1), L);
    henri(p, 34, 72, 1.5, { age: 3, look: -0.8, stride: 1.7, right: [9, -11] });
    const [x, y, s] = [62, 73, 1.5]; person(p, x, y, s, U, { robe: false, legs: K, hat: H, skin: INK.pale, look: -0.8, left: [-10, -11], right: [3, -10] }); p.paint(ellipse(x, y - 11 * s, 7 * s, 7.4 * s), U, { tone: 0.4 }).paint(limb(x - 6 * s, y - 7 * s, 0.8 * s, x + 6 * s, y - 7 * s, 0.8 * s), L, { tone: 0.6 }).paint(limb(x - 5.4 * s, y - 14 * s, 1.5 * s, x - 10 * s, y - 11 * s, 1.2 * s), U, { tone: 0.8 }).paint(ellipse(x - 10.6 * s, y - 11 * s, 1.1 * s, 1.1 * s), INK.pale, { tone: 0.7 });
    ruff(p, x, y, s * 1.1); p.paint(ellipse(x, y - 20 * s, 4.6 * s, 4.4 * s), INK.pale, { tone: 0.6 }).paint(curve([[x - 4.6 * s, y - 21 * s], [x - 3.4 * s, y - 25.4 * s], [x + 3.4 * s, y - 25.4 * s], [x + 4.6 * s, y - 21 * s], [x, y - 23 * s]]), H, { tone: 0.4 }); for (const dx of [-2, 0.8]) p.paint(ellipse(x + dx * s, y - 20.4 * s, 0.4 * s, 0.6 * s), K, { tone: -2, edge: false }); p.paint(curve([[x - 3 * s, y - 18 * s], [x, y - 17.2 * s], [x + 3 * s, y - 18 * s], [x + 1.6 * s, y - 15.4 * s], [x - 1.6 * s, y - 15.4 * s]]), H, { tone: 0.3 }).paint(ellipse(x, y - 16.9 * s, 0.7 * s, 0.4 * s), R, { tone: -0.4, edge: false }); for (const [dx, dy] of [[6.4, -24], [8, -20], [6, -27]]) p.paint(ellipse(x + dx * s, y + dy * s, 0.7 * s, 1.1 * s), INK.far, { tone: 2 });
    rosny(p, 88, 68, 1.2, { look: -0.8, pose: 'fold' }); return p;
  },
  // 팔꿈치가 해진 윗옷과 은화 수레
  h4Elbows() {
    const p = daylight(); tents(p, [[10, 46, 0.8], [30, 44, 0.6]], P); field(p, 46, INK.grass, -0.1); p.paint(curve([[30, 50], [100, 46], [100, 60], [20, 74]]), D, { tone: 0.3 });
    for (const [x, y, s] of [[58, 50, 0.4], [76, 49, 0.36]]) cart(p, x, y, s); cart(p, 70, 68, 0.9); for (let i = 0; i < 14; i += 1) p.paint(ellipse(60 + (i % 7) * 3.2, 60 - Math.floor(i / 7) * 2.6 - (i % 2), 2, 1.4), V, { tone: 1 }); for (const x of [62, 74]) p.paint(curve([[x - 4, 60], [x - 3, 53], [x + 3, 53], [x + 4, 60]]), C, { tone: 0.2 }).paint(limb(x - 2.4, 53, 0.7, x + 2.4, 53, 0.7), L, { tone: 0.6 });
    henri(p, 26, 72, 1.55, { age: 3, bare: true, look: 0.8, right: [7, -13], left: [-7, -9.4] }); p.paint(ellipse(18.4, 53.6, 1.8, 2), W, { tone: 0.9 }).paint(ellipse(33.4, 54.4, 1.6, 1.8), W, { tone: 0.9 }); rosny(p, 50, 72, 1.4, { look: -0.8, right: [7, -14] }); janot(p, 8, 72, 1.15, { look: 0.8 }); return p;
  },
  // 성문 앞에 쏟아진 호두
  h4Walnuts() {
    const p = daylight(); gate(p, 50, 56, 26, 36, INK.terracotta); paving(p, 55, O, 0); cart(p, 46, 58, 0.8); for (const x of [40, 50]) p.paint(curve([[x - 5, 52], [x - 4, 43], [x + 4, 43], [x + 5, 52]]), D, { tone: 0 });
    for (let i = 0; i < 34; i += 1) p.paint(ellipse(22 + noise(i, 1, 6) * 58, 62 + noise(i, 2, 6) * 18, 1.6, 1.4), L, { tone: 0.8 });
    kneeler(p, 30, 72, 1.25, J, { side: 1, hat: I, skin: INK.tan }); kneeler(p, 66, 74, 1.25, J, { side: -1, hat: I, skin: INK.tan }); man(p, 82, 70, 1.35, L, { cap: L, beard: K, hair: K, ruffed: false, look: -0.8, pose: 'open' }); man(p, 12, 68, 1.3, O, { cap: D, beard: K, hair: K, ruffed: false, look: 0.8, right: [1, -10] }); p.paint(limb(16, 66, 0.7, 14.6, 52, 0.7), E, { tone: 1 }); return p;
  },
  // 낭트의 긴 탁자와 종이
  h4Nantes() {
    const p = hall({ ink: O, tone: -0.7, glass: true, floor: L, rug: R });
    henri(p, 48, 56, 1.4, { age: 3, bare: true, look: 0.4, right: [6, -10] }); mornay(p, 24, 58, 1.3, { look: 0.8, right: [7, -11] }); man(p, 72, 58, 1.3, R, { robe: true, cap: null, beard: V, hair: V, look: -0.8, left: [-6, -11] });
    p.paint(flat(10, 54, 76, 6, -0.2), L, { tone: 0.7 }).paint(flat(12, 60, 72, 10), R, { tone: 0.1, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.8 : 0.1) }); for (const x of [16, 28, 40, 54, 64, 74]) p.paint(shape([[x, 57.6], [x + 1.4, 54.6], [x + 9, 54.6], [x + 8, 57.6]], { round: 0 }), C, { tone: 0.9 }).line(I, 1, x + 2, 56, x + 7, 56, 0.4); candle(p, 51, 55);
    person(p, 88, 70, 1.25, K, { hat: V, skin: INK.pale, look: -0.8, left: [-6, -14] }); p.paint(curve([[78, 52], [76, 44], [79, 38], [81, 46]]), W, { tone: 1 }); man(p, 8, 70, 1.25, I, { cap: null, beard: K, hair: K, look: 0.8, pose: 'fold' }); return p;
  },
  // 농가의 솥과 닭 국
  h4HenPot() {
    const p = room({ hearth: true }); p.paint(limb(4, 15, 1.2, 60, 15, 1.2), L, { tone: 0.4 }); for (const x of [12, 18, 24]) p.paint(ellipse(x, 21, 1.8, 2.4), W, { tone: 0.8 }).paint(limb(x, 15, 0.3, x, 19, 0.3), D);
    kettleFire(p, 80, 62, 1); janot(p, 62, 65, 1.35, { worn: false, old: true, look: -0.8, right: [8, -12], left: [-7, -12] }); p.paint(ellipse(51, 47.4, 4, 1.8), L, { tone: 0.8 }).paint(ellipse(51, 46.6, 3, 1.2), D, { tone: 1 }).paint(curve([[49, 46], [50, 42], [54, 42], [54, 46]]), INK.bamboo, { tone: 0.6 }); smoke(p, 51, 42, 0.26, 1.2);
    henri(p, 24, 58, 1.4, { age: 3, bare: true, sit: true, lift: 6.4, look: 0.8, right: [6, -10], left: [-4, -9] }); table(p, 34, 58, 15); for (const x of [26, 42]) p.paint(ellipse(x, 57.4, 3.6, 1.5), L, { tone: 0.8 }).paint(ellipse(x, 57, 2.6, 0.9), D, { tone: 1 });
    goodwife(p, 8, 67, 1.3, L, O, { hair: W, look: 0.8 }); for (const [x, ink] of [[44, Q], [54, A]]) person(p, x, 76, 0.85, ink, { hat: L, robe: false, back: x < 50, look: -0.8 }); p.paint(curve([[70, 78], [69, 72], [74, 71], [77, 68], [79, 70], [78, 78]]), W, { tone: 0.6 }).paint(ellipse(78, 68, 1.4, 1), R, { tone: 1 }).dot(K, 0, 78, 69.6, 0.7, 0.7); return p;
  },
  // 두 수레에 막혀 멈춘 빈 마차
  h4Coach() {
    const p = gloom(); for (const [x, y, s, r] of [[4, 54, 1.4, INK.tribe], [28, 48, 1, INK.roof], [70, 48, 1, INK.tribe], [93, 54, 1.4, INK.roof]]) timber(p, x, y, s, -0.3, r); paving(p, 52, O, -0.3);
    cart(p, 24, 62, 0.7); cart(p, 78, 60, 0.7); barrel(p, 22, 57, 0.9); barrel(p, 30, 57, 0.9); hedge(p, 70, 55, 16, 6);
    p.paint(curve([[30, 66], [28, 48], [34, 42], [64, 42], [70, 48], [68, 66]]), L, { tone: 0.2 }).paint(curve([[31, 44], [36, 36], [62, 36], [67, 44]]), K, { tone: 0.6 }).paint(flat(38, 45, 22, 11), K, { tone: 0.2 }).paint(limb(48, 58, 0.8, 48, 66, 0.8), B, { tone: 0.8 }).paint(limb(31, 57.4, 0.8, 68, 57.4, 0.8), B, { tone: 0.8 }); for (const x of [38, 60]) p.paint(shape([[x - 2, 44], [x + 2, 44], [x + 2, 56], [x - 2, 54]], { round: 0.2 }), R, { tone: 0.2 });
    for (const [x, r] of [[32, 8], [66, 9]]) { p.paint(ellipse(x, 68, r, r), L, { tone: 0.6 }).paint(ellipse(x, 68, r - 2, r - 2), O, { tone: -0.8 }); for (let i = 0; i < 4; i += 1) { const a = i * 0.785; p.paint(limb(x - Math.cos(a) * (r - 1), 68 - Math.sin(a) * (r - 1), 0.6, x + Math.cos(a) * (r - 1), 68 + Math.sin(a) * (r - 1), 0.6), L, { tone: 0.7 }); } p.paint(ellipse(x, 68, 1.6, 1.6), B, { tone: 1 }); }
    p.paint(ellipse(49, 86, 10, 2.6), O, { tone: 0.8 }).paint(curve([[43, 85], [44, 79], [54, 79], [55, 85]]), O, { tone: 0.3 }).paint(limb(44, 83.4, 0.8, 54, 83.4, 0.8), K).paint(curve([[53, 83], [58, 79], [64, 80], [63, 83], [57, 85]]), W, { tone: 0.9 }).paint(curve([[63, 80], [68, 84], [70, 89], [65, 87], [61, 83]]), W, { tone: 0.5 }); return p;
  },
};
