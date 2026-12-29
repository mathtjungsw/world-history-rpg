import { camel, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { kneeler, rider } from './people.js';
import { FULL, Pixels, cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { fire, glitter, ridge, starry } from './scene-parts.js';
import { lamp, tuft } from './scenes-chandragupta.js';
import { sun } from './scenes-hellas.js';
import { sheet, table, tentsFar } from './scenes-shapur.js';
import { cushion, dusk, gloom } from './scenes-suleiman.js';
import { acacia, baobab, basket, djembe, folk, hut, lady, mat, moon, mudTower, mudWall, pirogue, pot, room, savanna, stool } from './scenes-sundiata.js';
import { carpet, smoke, stones } from './scenes-timur.js';

// 손니 알리 편의 배경. 나무 말뚝이 나온 진흙 사원과 탑, 강가의 갈대와 통나무배는 나이저강 굽이에 남은 모습을 참고했다.
// 금 그은 바가지는 지은 물건이고 신발 한 짝과 같은 양탄자는 『타리크 앗수단』에 나온다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const M = INK.mahogany, U = INK.umber, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.adobe, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, Y = INK.yellow, HR = INK.hair, F = INK.ginger;
const O = INK.songhai, X = INK.mossi, J = INK.jenne, Q = INK.tuareg, P = INK.fula;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const day = () => new Pixels().paint(FULL, INK.far, { tone: 0.9, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 8) - 0.5) * 1.3 });

// ---- 물건과 자리

// 금 일곱 개를 그은 바가지. 안쪽이 보이게 기울였다. water면 물이 담겼다
const gourd = (p, x, y, s, { water = false, lines = 7 } = {}) => {
  p.paint(curve([[x - 8 * s, y - 8 * s], [x + 8 * s, y - 8 * s], [x + 7 * s, y - 2.6 * s], [x + 3 * s, y], [x - 3 * s, y], [x - 7 * s, y - 2.6 * s]]), F, { tone: 0.7 }).paint(ellipse(x, y - 8 * s, 8 * s, 2 * s), water ? A : H, { tone: water ? 1.2 : 0.1 });
  for (let k = 0; k < lines; k += 1) p.paint(limb(x - 2 * s, y - (1 + k * 0.75) * s, 0.24 * s, x + 2 * s, y - (1 + k * 0.75 + (k === 6 ? 0.8 : 0)) * s, 0.24 * s), C, { tone: 1.4, edge: false });
};
const shoe = (p, x, y, s) => p.paint(curve([[x - 6 * s, y], [x - 6.4 * s, y - 4 * s], [x - 3 * s, y - 5 * s], [x + 1 * s, y - 3 * s], [x + 6 * s, y - 2 * s], [x + 7 * s, y]]), L, { tone: 1 }).paint(ellipse(x - 3.2 * s, y - 4 * s, 2.6 * s, 0.9 * s), B, { tone: 0.3 }).paint(limb(x + 0.4 * s, y - 3 * s, 0.4 * s, x - 0.6 * s, y - 0.4 * s, 0.4 * s), G, { tone: 1.2 });
export const water = (p, top, bottom, tone = 0.4) => p.paint(flat(0, top, 96, bottom - top), A, { tone, detail: (x, y) => (mod(y + Math.sin(x * 0.3) * 1.4, 5) === 0 ? 1.1 : -0.1) });
export const reeds = (p, list) => { for (const [x, y, s = 1] of list) for (const t of [-6, -2, 2, 6]) p.paint(limb(x + t * 0.5 * s, y, 0.6 * s, x + t * s, y - (14 + (mod(t, 3)) * 2) * s, 0.4 * s), V, { tone: 0.6 }); };
const millet = (p, x, y, s) => { p.paint(limb(x, y, 0.8 * s, x + 0.6 * s, y - 20 * s, 0.6 * s), V, { tone: 0.6 }); for (const [a, b, t] of [[-4, -8, -50], [4, -12, 50]]) p.paint(ellipse(x + a * s, y + b * s, 1.2 * s, 4.4 * s, t), V, { tone: 0.9 }); p.paint(ellipse(x + 0.8 * s, y - 23 * s, 1.9 * s, 4.6 * s), INK.terracotta, { tone: 0.7, detail: (u, v) => (mod(u + v, 2) ? -0.6 : 0.6) }); };
// 돔 없이 뾰족하게 솟은 사원의 탑과 담
export const mosque = (p, x, y, s, tone = 0.1) => { mudTower(p, x, y, 22 * s, 4, { step: 9 * s, tone }); mudTower(p, x - 21 * s, y, 24 * s, 2, { step: 7.4 * s, tone: tone - 0.1 }); mudTower(p, x + 22 * s, y, 26 * s, 2, { step: 7.4 * s, tone: tone - 0.2 }); };
export const town = (p, y, list, tone = 0, lit = false) => { for (const [x, w, n] of list) mudTower(p, x, y, w, n, { step: 7, tone, lit }); };
export const book = (p, x, y, s, ink = R) => p.paint(shape([[x - 6 * s, y - 1 * s], [x, y], [x, y - 5.6 * s], [x - 6 * s, y - 6.6 * s]], { round: 0.05 }), C, { tone: 1 }).paint(shape([[x, y], [x + 6 * s, y - 1 * s], [x + 6 * s, y - 6.6 * s], [x, y - 5.6 * s]], { round: 0.05 }), C, { tone: 0.8 }).paint(limb(x - 6 * s, y - 0.4 * s, 0.5 * s, x + 6 * s, y - 0.4 * s, 0.5 * s), ink, { tone: 0.8 });
export const coins = (p, x, y, n, s = 1) => { for (let k = 0; k < n; k += 1) p.paint(ellipse(x + (k % 5) * 3.4 * s - 6 * s, y - Math.floor(k / 5) * 2 * s, 2 * s, 1.1 * s), Y, { tone: 0.8 + (k % 3) * 0.2 }); };
export const saddled = (p, x, y, s, coat, cloth = O) => { standing(p, x, y, s, coat, { saddle: cloth, mane: B }); };
const skin = (p, x, y, s) => p.paint(curve([[x - 2.4 * s, y - 7 * s], [x + 2.4 * s, y - 7 * s], [x + 4 * s, y - 2 * s], [x + 2 * s, y], [x - 2 * s, y], [x - 4 * s, y - 2 * s]]), L, { tone: 1 }).paint(limb(x, y - 7 * s, 1 * s, x, y - 9 * s, 0.9 * s), C, { tone: 0.6 });

// ---- 사람

// 물빛 띠를 두른 흰 터번의 손니 알리. boy면 짧은 머리의 아이
const ali = (p, x, y, s, { boy = false, plain = false, ...more } = {}) => {
  if (boy) { folk(p, x, y, s, O, { robe: false, legs: C, boots: M, ...more }); return; }
  folk(p, x, y, s, O, { on: 'turban', band: W, chain: W, beard: plain ? null : HR, long: 0.2, ...more });
  if (!more.back) p.paint(limb(x - 4 * s, y + (more.sit ? 6.4 : 0) * s - 25.4 * s, 0.8 * s, x + 4 * s, y + (more.sit ? 6.4 : 0) * s - 26.6 * s, 0.8 * s), O, { tone: 1.1 }).paint(ellipse(x, y + (more.sit ? 6.4 : 0) * s - 24.4 * s, 1.1 * s, 1.1 * s), G, { tone: 1.4 });
};
const askia = (p, x, y, s, more = {}) => folk(p, x, y, s, C, { on: 'turban', band: C, chain: O, beard: HR, long: 0.5, ...more });
const zima = (p, x, y, s, more = {}) => folk(p, x, y, s, H, { on: 'cowry', band: L, print: true, beard: E, long: 0.7, ...more });
const granny = (p, x, y, s, more = {}) => lady(p, x, y, s, A, A, { hat: E, ...more });
const scholar = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { on: 'turban', band: W, skin: U, beard: I, long: 0.6, ...more });
const ibrahim = (p, x, y, s, more = {}) => folk(p, x, y, s, V, { on: 'turban', band: W, skin: INK.tan, beard: I, long: 0.3, ...more });
const omar = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { on: 'turban', band: R, skin: U, beard: HR, long: 0.4, ...more });
const mukhtar = (p, x, y, s, more = {}) => folk(p, x, y, s, N, { on: 'turban', band: N, skin: U, beard: HR, long: 0.3, chain: true, ...more });
const akil = (p, x, y, s, more = {}) => { folk(p, x, y, s, Q, { on: 'turban', band: N, skin: U, ...more }); const v = y + (more.sit ? 6.4 * s : 0); if (!more.back) p.paint(curve([[x - 3.8 * s, v - 18.4 * s], [x + 3.8 * s, v - 18.4 * s], [x + 3.4 * s, v - 14.4 * s], [x - 3.4 * s, v - 14.4 * s]]), N, { tone: 0.4 }); };
const soldier = (p, x, y, s, more = {}) => folk(p, x, y, s, O, { on: 'dome', band: O, trim: W, robe: false, legs: C, ...more });
export const mossi = (p, x, y, s, more = {}) => folk(p, x, y, s, X, { on: 'dome', band: H, trim: X, robe: false, legs: C, ...more });
export const farmer = (p, x, y, s, ink = J, more = {}) => folk(p, x, y, s, ink, { robe: false, legs: C, boots: M, ...more });
export const straw = (p, x, y, s, lift = 0) => p.paint(curve([[x - 8 * s, y - 21 * s - lift], [x, y - 31 * s - lift], [x + 8 * s, y - 21 * s - lift], [x, y - 22.4 * s - lift]]), INK.bamboo, { tone: 0.8 });
const hats = (p, x, y, s, ink = J) => p.paint(shape([[x - 4.2 * s, y - 22 * s], [x - 3.6 * s, y - 29 * s], [x + 3.6 * s, y - 29 * s], [x + 4.2 * s, y - 22 * s]], { round: 0.1 }), ink, { tone: 0.8 }).paint(limb(x - 4.4 * s, y - 22 * s, 0.7 * s, x + 4.4 * s, y - 22 * s, 0.7 * s), G, { tone: 1 });
export const mount = (p, x, y, s, ink, coat, more = {}) => rider(p, x, y, s, ink, coat, { skin: M, hat: HR, saddle: ink, ...more });

export const SONNIALI = {
  // 바가지로 강물의 높이를 재는 할머니와 아이
  snCalabash() {
    const p = day(); sun(p, 80, 30, 5); ridge(p, V, 46, 5, 3, -0.4); hut(p, 14, 52, 0.8); hut(p, 31, 50, 0.6); water(p, 46, 74); glitter(p, 80, 48); pirogue(p, 66, 58, 0.7); savanna(p, 74); reeds(p, [[6, 78], [90, 80, 1.1], [48, 72, 0.7]]);
    granny(p, 28, 94, 1.75, { look: 0.8, right: [7, -12], left: [-4, -10] }); gourd(p, 46, 82, 1.5, { water: true }); ali(p, 67, 94, 1.3, { boy: true, look: -0.8, left: [-6, -13], right: [3, -9] }); return p;
  },
  // 약초를 든 스승과 책을 든 스승 사이의 아이
  snTwoTeachers() {
    const p = room(48, 40, { windows: true }); mat(p, 48, 68, 30, 22, O); zima(p, 18, 92, 1.8, { look: 0.8, right: [7, -14], left: [-3, -10] }); for (const t of [-30, 0, 30]) p.paint(ellipse(32 + t * 0.09, 62, 1.6, 5, t), V, { tone: 0.8 });
    scholar(p, 79, 92, 1.8, { look: -0.8, left: [-7, -13], right: [3, -10] }); book(p, 64, 70, 1.1); ali(p, 48, 84, 1.35, { boy: true, sit: true, look: 0 }); return p;
  },
  // 새 왕과 북소리에 맞추어 대답하는 사람들
  snThrone() {
    const p = day(); town(p, 58, [[14, 24, 3], [82, 26, 3], [48, 34, 4]], 0.1); savanna(p, 57); for (const [x, ink] of [[8, C], [20, V], [76, R], [89, C]]) folk(p, x, 74, 1.1, ink, { on: x % 2 ? 'turban' : 'dome', look: x < 48 ? 0.8 : -0.8 });
    stool(p, 48, 84, 1.3); ali(p, 48, 80, 1.75, { sit: true, look: 0, plain: true }); djembe(p, 12, 95, 1.3); soldier(p, 26, 95, 1.5, { look: 0.8, right: [6, -20], left: [-4, -10] }); askia(p, 78, 95, 1.6, { look: -0.8, pose: 'fold' }); return p;
  },
  // 등잔 밑에 펼친 두 통의 편지
  snTwoLetters() {
    const p = room(48, 56, { tone: -0.2, glow: 34 }); table(p, 48, 88, 62, 13); sheet(p, 32, 71, 17, 12, C); sheet(p, 63, 71, 17, 12, C); for (const [x, n] of [[32, 6], [63, 4]]) for (let k = 0; k < n; k += 1) p.paint(limb(x - 6, 67.4 + k * 1.7, 0.35, x + (k % 2 ? 4 : 6), 67 + k * 1.7, 0.35), x < 48 ? N : R, { tone: 0.4 });
    lamp(p, 48, 74, 16); ibrahim(p, 14, 93, 1.75, { look: 0.8, right: [7, -13], left: [-2, -10] }); ali(p, 83, 93, 1.8, { look: -0.8, left: [-6, -12], right: [3, -12] }); return p;
  },
  // 비쩍 마른 심부름꾼이 내민 신발 한 짝
  snOneShoe() {
    const p = room(50, 52, { hang: O }); mat(p, 50, 70, 34, 20, R); ali(p, 74, 84, 1.8, { sit: true, look: -0.8, left: [-6, -9], right: [4, -9] }); folk(p, 26, 90, 1.55, C, { robe: false, legs: C, boots: M, look: 0.8, left: [-1, -13], right: [7, -14] }); shoe(p, 42, 68, 1.5); askia(p, 92, 72, 1.2, { look: -0.8 }); return p;
  },
  // 언덕 위의 두 사람과 강 건너에 나타난 기병
  snHill() {
    const p = dusk(); ridge(p, D, 46, 8, 5, -0.6); for (const x of [40, 47, 54, 61, 68, 75, 82, 89]) mount(p, x, 47 + (x % 3), 0.26, O, B); water(p, 49, 62, -0.2); p.paint(curve([[-4, 96], [-4, 66], [20, 60], [58, 66], [98, 84], [98, 96]]), INK.sand, { tone: 0.1, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 1.6 }); tuft(p, [[8, 72], [62, 80], [84, 92]]);
    akil(p, 24, 84, 1.7, { sit: true, look: 0.8, right: [8, -12], left: [-3, -9] }); omar(p, 52, 90, 1.7, { sit: true, look: 0.6 }); return p;
  },
  // 낙타를 처음 타 보는 어른들과 업힌 아이
  snCamels() {
    const p = day(); town(p, 52, [[10, 20, 2], [30, 18, 3], [86, 24, 2]], 0); savanna(p, 51); camel(p, 72, 74, 1.15, { load: Q }); camel(p, 34, 68, 0.9, { load: C }); scholar(p, 72, 56, 0.95, { sit: true, look: -0.8 }); scholar(p, 51, 80, 1.1, { sit: true, look: 0.8, left: [-6, -5], right: [6, -5] });
    folk(p, 19, 95, 1.85, L, { hat: I, beard: I, long: 0.3, look: 0.8 }); folk(p, 28, 84, 1.05, W, { sit: true, look: 0.8 }); akil(p, 90, 94, 1.5, { look: -0.8 }); return p;
  },
  // 비어 버린 불탄 거리
  snBurnt() {
    const p = gloom(); ridge(p, B, 50, 4, 7, 0.1); for (const [x, w, n] of [[14, 24, 2], [80, 28, 3], [46, 22, 2]]) mudTower(p, x, 58, w, n, { step: 8, tone: -1.1 }); savanna(p, 57, -0.9); hut(p, 24, 74, 1, { burnt: true }); hut(p, 76, 78, 1.15, { burnt: true }); for (const [x, y, s] of [[20, 52, 0.8], [52, 46, 0.9], [84, 44, 0.8]]) smoke(p, x, y, s, -0.3);
    pot(p, 47, 90, 1.1); book(p, 60, 92, 1); shoe(p, 33, 93, 1); stones(p, 10, 94, 10, 4, 3, D); return p;
  },
  // 안장이 빈 채 돌아온 말
  snEmptySaddle() {
    const p = dusk(); sun(p, 74, 36, 7); ridge(p, INK.sand, 52, 9, 4, -0.2); p.paint(flat(0, 52, 96, 44), INK.sand, { tone: 0.1, detail: (x, y) => (mod(y + Math.sin(x * 0.12) * 4, 7) === 0 ? -0.7 : 0.2) }); for (const [x, y] of [[86, 66], [80, 72], [73, 77], [66, 82]]) p.paint(ellipse(x, y, 1.8, 0.8), INK.sand, { tone: -1, edge: false });
    saddled(p, 50, 86, 1.6, F); skin(p, 53, 78, 1.3); askia(p, 17, 93, 1.75, { look: 0.8, right: [6, -12], left: [-3, -9] }); return p;
  },
  // 앉은 채 다섯 기도의 이름을 부르는 밤
  snFivePrayers() {
    const p = room(26, 50, { tone: -0.5, glow: 28 }); mat(p, 50, 70, 26, 18, V); lamp(p, 22, 84, 24); ali(p, 50, 84, 1.95, { sit: true, look: -0.6, left: [-6, -10], right: [5, -14] }); for (let k = 0; k < 5; k += 1) p.paint(ellipse(66 + k * 3, 88 + (k % 2), 1.3, 1.3), Y, { tone: 1 }); ibrahim(p, 84, 93, 1.7, { look: -0.8, pose: 'fold' }); return p;
  },
  // 곡식 항아리 뒤에 숨은 사람과 책 한 권
  snHiddenMan() {
    const p = room(60, 46, { tone: -0.1 }); ibrahim(p, 18, 78, 1.5, { look: 0.8 }); pot(p, 12, 90, 2.4); pot(p, 33, 92, 2.6, D); basket(p, 50, 94, 1.2, F); table(p, 72, 90, 24, 9); book(p, 72, 80, 1.3); askia(p, 52, 76, 1.45, { look: 0.8, left: [-6, -9], right: [4, -12] }); ali(p, 86, 80, 1.5, { look: -0.8, pose: 'hip' }); return p;
  },
  // 물에 둘러싸인 젠네. 네 귀퉁이의 탑
  snFourCorners() {
    const p = day(); water(p, 46, 96, 0.3); glitter(p, 82, 52); p.paint(ellipse(48, 63, 42, 9), D, { tone: -0.2 }); mudWall(p, 62, 9, { from: 12, to: 84 }); mosque(p, 48, 56, 0.78, 0.2); for (const [x, y] of [[12, 63], [84, 63], [27, 68], [69, 68]]) mudTower(p, x, y, 9, 3, { step: 6.4, tone: 0.3 });
    for (const [x, y, s] of [[22, 80, 0.85], [76, 78, 0.8], [50, 90, 1.1]]) { pirogue(p, x, y, s); farmer(p, x + 5 * s, y - 1, 0.7 * s, x > 60 ? R : O, { look: -0.8 }); } reeds(p, [[4, 94, 1], [92, 94, 1]]); return p;
  },
  // 왕좌 위에서 태연히 잠든 늙은 왕
  snSleepingKing() {
    const p = room(20, 52, { tone: -0.4, hang: J }); p.paint(shape([[36, 88], [38, 46], [48, 40], [62, 40], [72, 46], [74, 88]], { round: 0.1 }), H, { tone: 0.5 }).paint(flat(34, 74, 42, 15), H, { tone: 0.8 }); cushion(p, 55, 76, 17, J);
    folk(p, 55, 72, 1.8, W, { sit: true, on: 'turban', band: W, beard: E, long: 0.9, chain: true, look: -0.8 }); p.paint(limb(49, 47.6, 0.5, 53, 47.8, 0.5), M, { tone: -1 }).paint(limb(55, 47.8, 0.5, 58, 47.6, 0.5), M, { tone: -1 }); farmer(p, 15, 94, 1.7, J, { look: 0.8, right: [5, -16], left: [-3, -10] }); hats(p, 15, 94, 1.7); lamp(p, 88, 92, 28); return p;
  },
  // 물이 찬 동안 언덕에서 거두는 수수
  snSonniHill() {
    const p = day(); water(p, 44, 60, 0.4); mudWall(p, 50, 7, { from: 52, to: 92 }); mudTower(p, 72, 48, 14, 3, { step: 5, tone: 0.1 }); p.paint(curve([[-4, 98], [-4, 58], [26, 53], [66, 60], [99, 74], [99, 98]]), INK.sand, { tone: 0.2, detail: (x, y) => (mod(y - x * 0.18, 7) === 0 ? -0.8 : 0.2) });
    for (const [x, y, s] of [[8, 76, 0.9], [18, 70, 0.8], [30, 70, 0.8], [44, 74, 0.8], [88, 88, 1], [78, 94, 1.1], [94, 95, 1.1]]) millet(p, x, y, s); farmer(p, 26, 94, 1.75, O, { look: 0.8, right: [7, -13], left: [-3, -10] }); straw(p, 26, 94, 1.75); basket(p, 44, 93, 1.4, INK.terracotta); ali(p, 62, 93, 1.75, { look: -0.8, left: [-5, -11], right: [4, -12] }); return p;
  },
  // 한 양탄자에 나란히 앉은 두 왕
  snSameCarpet() {
    const p = day(); mosque(p, 48, 54, 0.95, 0.1); savanna(p, 53); for (const x of [6, 18]) soldier(p, x, 74, 1.15, { spear: true, look: 0.8 }); for (const x of [80, 91]) { farmer(p, x, 74, 1.15, J, { look: -0.8 }); hats(p, x, 74, 1.15); } carpet(p, 78, 34, R);
    ali(p, 34, 82, 1.8, { sit: true, look: 0.8, right: [7, -9], left: [-4, -9] }); folk(p, 63, 82, 1.45, J, { sit: true, chain: true, look: -0.8, left: [-7, -10], right: [4, -8] }); hats(p, 63, 82 + 6.4 * 1.45, 1.45); return p;
  },
  // 흰 이마 소와 이름을 부르는 사람
  snAisha() {
    const p = dusk(); sun(p, 16, 36, 6); town(p, 54, [[78, 26, 3], [92, 14, 2]], -0.1); savanna(p, 53, 0); acacia(p, 14, 60, 0.9); ox(p, 26, 84, 1.45, H); p.paint(ellipse(43, 66.6, 1.8, 2.4), W, { tone: 1, edge: false }); lady(p, 72, 94, 1.8, P, P, { skin: U, look: -0.8, left: [-6, -12], right: [3, -10] });
    pot(p, 90, 94, 1.1); return p;
  },
  // 식구를 되찾으러 달려온 비로 사람들
  snWalata() {
    const p = day(); ridge(p, INK.sand, 50, 6, 4, 0); town(p, 52, [[82, 24, 2], [64, 14, 2]], 0.1); p.paint(flat(0, 51, 96, 45), INK.sand, { tone: 0.3, detail: (x, y) => (mod(y + Math.sin(x * 0.14) * 3, 8) === 0 ? -0.6 : 0.2) }); for (const [x, s] of [[8, 0.5], [22, 0.55]]) mount(p, x, 60, s, X, B);
    mount(p, 36, 88, 1.35, W, F, { hat: R, skin: U }); lady(p, 72, 90, 1.5, Y, R, { look: -0.8, left: [-6, -13], right: [4, -9] }); folk(p, 86, 92, 1.05, C, { look: -0.8 }); folk(p, 58, 78, 0.9, V, { look: -0.8 }); return p;
  },
  // 모래 위로 파 나가는 물길
  snSandRiver() {
    const p = day(); sun(p, 14, 30, 5); ridge(p, INK.sand, 48, 7, 6, 0.1); p.paint(flat(0, 48, 96, 48), INK.sand, { tone: 0.3, detail: (x, y) => (cloud(x, y * 2, 9, 5) - 0.5) * 1.5 }); p.paint(shape([[42, 60], [52, 60], [72, 98], [22, 98]], { round: 0.02 }), D, { tone: -1.2, detail: (x, y) => (mod(y, 6) === 0 ? 0.9 : 0) }).paint(shape([[41, 74], [53, 74], [64, 98], [30, 98]], { round: 0.02 }), A, { tone: 0.6, detail: (x, y) => (mod(y + Math.sin(x * 0.4), 5) === 0 ? 1 : 0) }); for (const [x, y, w] of [[37, 64, 4], [57, 64, 4], [30, 74, 5], [64, 74, 5], [22, 86, 6], [72, 86, 6]]) p.paint(ellipse(x, y, w, w * 0.5), INK.sand, { tone: 0.9 });
    for (const [x, y, s] of [[43, 60, 0.6], [52, 59, 0.6], [27, 72, 0.8]]) farmer(p, x, y, s, x > 40 ? R : V, { look: 0.8, right: [6, -8], left: [2, -9] }); stones(p, 80, 66, 9, 5, 5, D); farmer(p, 14, 95, 1.6, O, { look: 0.8 }); straw(p, 14, 95, 1.6); ali(p, 82, 94, 1.75, { look: -0.8, left: [-7, -11], right: [3, -11] }); gourd(p, 65, 80, 1.1, { water: true }); return p;
  },
  // 고친 성벽과 닫힌 문
  snTilaWall() {
    const p = dusk(); mudWall(p, 66, 32, { tone: 0 }); p.paint(flat(38, 42, 20, 26), L, { tone: 0.5, detail: (x) => (mod(x, 5) === 0 ? -1 : 0.2) }).paint(limb(38, 55, 1.2, 58, 55, 1.2), I, { tone: 0.8 }).paint(flat(45, 45, 6, 5), B, { tone: 0.2 }); savanna(p, 66, -0.2); for (const [x, y] of [[78, 76], [86, 76], [82, 72]]) p.paint(flat(x - 4, y - 4, 7.4, 4), D, { tone: 0.8 });
    mukhtar(p, 25, 92, 1.8, { look: 0.8, left: [2, -10], right: [4, -10] }); for (const [x, y] of [[27, 74], [29.6, 74.6], [32, 74]]) p.paint(ellipse(x, y, 1.6, 1.1), I, { tone: 1.1 }); ali(p, 70, 93, 1.85, { look: -0.8, pose: 'fold' }); return p;
  },
  // 아라파 언덕에 모인 순례자들
  snArafat() {
    const p = day(); p.paint(curve([[-4, 70], [18, 52], [40, 36], [54, 32], [68, 40], [84, 54], [99, 68], [99, 98], [-4, 98]]), INK.stone, { tone: 0.3, detail: (x, y) => (cloud(x * 1.3, y, 8, 5) - 0.5) * 2.2 }); for (const [x, y] of [[40, 45], [48, 41], [56, 42], [64, 48], [30, 54], [44, 54], [56, 54], [70, 56], [20, 64], [36, 65], [52, 65], [68, 66], [82, 67]]) folk(p, x, y, 0.45, W, { skin: x % 3 ? U : M });
    for (const x of [14, 34, 66, 86]) folk(p, x, 82, 1, W, { back: true, hat: x % 4 ? HR : I }); folk(p, 50, 95, 1.75, W, { skin: U, hat: I, beard: I, long: 0.5, look: 0, left: [-8, -17], right: [8, -17] }); return p;
  },
  // 급히 떠나 텅 빈 거리와 남은 사람
  snHauki() {
    const p = dusk(); sun(p, 50, 44, 6); town(p, 58, [[12, 26, 3], [34, 16, 2], [68, 18, 2], [87, 24, 3]], -0.5); savanna(p, 57, -0.4); p.paint(flat(6, 44, 9, 14), B, { tone: 0.2 }).paint(shape([[15, 44], [21, 47], [21, 61], [15, 58]], { round: 0 }), L, { tone: 0.6 }); for (const [x, s] of [[46, 0.45], [53, 0.4]]) folk(p, x, 58, s, C, { back: true });
    fire(p, 72, 90, 0.7); pot(p, 72, 84, 1.3, B); mat(p, 24, 76, 12, 7, P); folk(p, 47, 94, 1.75, L, { hat: E, skin: U, beard: E, long: 0.7, look: 0.8, right: [8, -11], left: [-4, -10] }); p.paint(limb(34, 95, 0.9, 41, 72, 0.8), L, { tone: 0.8 }); shoe(p, 90, 94, 0.9); return p;
  },
  // 물가에 꽂아 둔 바가지. 사람은 그리지 않는다
  snKoui() {
    const p = gloom(); ridge(p, V, 46, 7, 5, -0.7); acacia(p, 82, 54, 1, -0.6); p.paint(curve([[-4, 56], [30, 50], [60, 56], [100, 50], [100, 76], [62, 80], [28, 74], [-4, 80]]), A, { tone: 0, detail: (x, y) => (mod(y + Math.sin(x * 0.2) * 3, 5) === 0 ? 1.4 : -0.2) }); p.paint(curve([[-4, 98], [-4, 80], [28, 75], [62, 80], [100, 76], [100, 98]]), INK.sand, { tone: -0.5, detail: (x, y) => (cloud(x, y * 2, 9, 2) - 0.5) * 1.5 });
    reeds(p, [[8, 84], [90, 86, 1.1], [72, 82, 0.7]]); p.paint(limb(48, 92, 1.3, 48, 70, 1.1), L, { tone: 0.8 }); gourd(p, 48, 76, 1.6); saddled(p, 20, 90, 0.95, B, O); return p;
  },
  // 같은 달 아래의 두 마지막: 물줄기와 빈 섬의 사슬
  snTwoDeaths() {
    const p = starry(); moon(p, 48, 32, 5); p.paint(flat(0, 50, 47, 46), A, { tone: -0.5, detail: (x, y) => (mod(y + Math.sin(x * 0.3) * 2, 5) === 0 ? 1.4 : 0) }).paint(flat(49, 50, 47, 46), INK.sand, { tone: -0.5, detail: (x, y) => (cloud(x, y * 2, 9, 5) - 0.5) * 1.6 }).paint(flat(47, 42, 2, 54), C, { tone: 0.4 });
    gourd(p, 23, 78, 1.5); reeds(p, [[6, 92, 1], [40, 94, 0.9]]); acacia(p, 82, 62, 0.9, -0.8); p.paint(limb(70, 88, 1.2, 70, 70, 1.2), L, { tone: 0.7 }); for (let k = 0; k < 7; k += 1) p.paint(ellipse(71 + k * 2.6, 82 + Math.sin(k) * 2 + k * 0.7, 1.8, 1.2), I, { tone: 1.2 }); p.paint(ellipse(90, 87, 3, 2.4), I, { tone: 1 }).paint(ellipse(90, 87, 1.6, 1.1), INK.sand, { tone: -0.4 }); return p;
  },
  // 외치는 딸과 이름을 받는 새 왕
  snAskiaCry() {
    const p = day(); town(p, 58, [[16, 28, 3], [84, 26, 3], [50, 22, 2]], 0.1); savanna(p, 57); lady(p, 9, 80, 1.15, V, R, { look: 0.8 }); lady(p, 42, 78, 1.1, Y, O, { look: 0.8 }); lady(p, 26, 94, 1.85, O, O, { look: 0.8, right: [8, -19], left: [-3, -11] }); askia(p, 74, 94, 1.85, { look: -0.8, left: [-4, -13], right: [4, -9] }); djembe(p, 92, 95, 1.1); return p;
  },
  // 오늘의 가오. 강가에서 물 높이를 재는 할아버지와 손주
  snTodayGao() {
    const p = day(); sun(p, 82, 32, 6); ridge(p, D, 50, 6, 3, 0.1); water(p, 52, 74, 0.5); town(p, 52, [[12, 14, 2], [25, 12, 1]], 0.2); p.paint(flat(34, 42, 13, 9), C, { tone: 0.5 }).paint(flat(36, 45, 3, 3), A, { tone: 0.6 }).paint(flat(41, 45, 3, 3), A, { tone: 0.6 }).paint(limb(29, 51, 0.6, 29, 32, 0.5), I, { tone: 0.8 }); for (const y of [34, 37, 40]) p.paint(limb(26, y, 0.4, 32, y, 0.4), I, { tone: 0.8 });
    glitter(p, 82, 52); pirogue(p, 58, 62, 0.8); savanna(p, 74, 0.1); reeds(p, [[92, 78, 1]]); folk(p, 30, 94, 1.75, C, { on: 'dome', band: W, trim: O, beard: E, long: 0.2, look: 0.8, right: [7, -12], left: [-4, -10] }); gourd(p, 49, 84, 1.5, { water: true }); folk(p, 70, 94, 1.35, Y, { look: -0.8, left: [-6, -12], right: [4, -9] }); for (const d of [-1, 1]) p.paint(limb(70 + d * 5, 66, 1.4, 70 + d * 7, 75, 1), HR, { tone: 0.5 }).paint(ellipse(70 + d * 7, 76.4, 1.3, 1.3), R, { tone: 1 }); return p;
  },
};
