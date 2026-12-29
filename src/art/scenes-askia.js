import { camel, ox } from './beasts.js';
import { INK } from './palette.js';
import { FULL, Pixels, cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { fire, glitter, ridge, starry } from './scene-parts.js';
import { lamp } from './scenes-chandragupta.js';
import { sun } from './scenes-hellas.js';
import { sheet, table, tentsFar } from './scenes-shapur.js';
import { cushion, dusk, gloom } from './scenes-suleiman.js';
import { acacia, baobab, basket, djembe, folk, hut, lady, mat, moon, mudTower, pirogue, pot, room, savanna, stool } from './scenes-sundiata.js';
import { book, coins, farmer, mosque, mossi, mount, reeds, saddled, straw, town, water } from './scenes-sonniali.js';
import { carpet } from './scenes-timur.js';

// 아스키아 무함마드 편의 배경. 나무 말뚝이 박힌 무덤은 가오에 서 있는 아스키아의 무덤을, 긴 나팔은 지금도 부는 카카키를 참고했다.
// 밥그릇은 지은 물건이다. 싸움에서 죽거나 붙잡힌 일은 빈자리와 남은 물건으로만 그린다.

const M = INK.mahogany, U = INK.umber, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.adobe, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, Y = INK.yellow, HR = INK.hair, F = INK.ginger, SD = INK.sand;
const O = INK.songhai, X = INK.mossi, Q = INK.tuareg, P = INK.fula, K = INK.baru, J = INK.kebbi, ML = INK.mali;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const day = () => new Pixels().paint(FULL, INK.far, { tone: 0.9, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 17) - 0.5) * 1.3 });
const sands = (p, top, tone = 0.2) => p.paint(flat(0, top, 96, 96 - top), SD, { tone, detail: (x, y) => (mod(y + Math.sin(x * 0.13) * 3.4, 8) === 0 ? -0.7 : 0.2) });

// ---- 물건

// 김이 오르는 나무 밥그릇
const bowl = (p, x, y, s, { steam = true, full = true } = {}) => {
  p.paint(curve([[x - 6 * s, y - 5 * s], [x + 6 * s, y - 5 * s], [x + 4.4 * s, y - 1 * s], [x + 2 * s, y], [x - 2 * s, y], [x - 4.4 * s, y - 1 * s]]), H, { tone: 0.8 }).paint(ellipse(x, y - 5 * s, 6 * s, 1.8 * s), full ? W : B, { tone: full ? 0.9 : 0.4 });
  if (steam) for (const a of [-2, 1.6]) p.paint(curve([[x + a * s, y - 8 * s], [x + (a + 1) * s, y - 11 * s], [x + a * s, y - 14 * s], [x + (a + 0.7) * s, y - 14 * s], [x + (a + 1.8) * s, y - 11 * s], [x + (a + 0.8) * s, y - 8 * s]]), W, { tone: 0.6, edge: false });
};
const fish = (p, x, y, s, t = 0) => p.paint(ellipse(x, y, 5 * s, 1.7 * s, t), E, { tone: 0.9 }).paint(shape([[x + 4 * s, y], [x + 7 * s, y - 2 * s], [x + 7 * s, y + 2 * s]], { round: 0.1 }), E, { tone: 0.5 }).paint(ellipse(x - 3.4 * s, y - 0.3 * s, 0.5 * s, 0.5 * s), B, { tone: 0.2 });
// 사람보다 긴 나팔 카카키
const kakaki = (p, x, y, x2, y2, s = 1) => { const [dx, dy] = [x2 - x, y2 - y], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d; p.paint(limb(x, y, 0.6 * s, x2, y2, 1.1 * s), G, { tone: 1.2 }).paint(shape([[x2 + nx * s, y2 + ny * s], [x2 + dx / d * 6 * s + nx * 3.4 * s, y2 + dy / d * 6 * s + ny * 3.4 * s], [x2 + dx / d * 6 * s - nx * 3.4 * s, y2 + dy / d * 6 * s - ny * 3.4 * s], [x2 - nx * s, y2 - ny * s]], { round: 0.1 }), G, { tone: 1.5 }); };
const shelf = (p, x, y, w) => p.paint(flat(x, y, w, 1.8), L, { tone: 0.8 });

// ---- 사람

// 흰 터번을 쓴 아스키아. young이면 크림빛 터번, old면 흰 수염
const hero = (p, x, y, s, { young = false, old = false, ...more } = {}) => {
  folk(p, x, y, s, V, { on: 'turban', band: young ? C : W, chain: G, beard: old ? E : HR, long: old ? 0.7 : 0.4, ...more });
  if (!young && !more.back) p.paint(ellipse(x, y + (more.sit ? 6.4 : 0) * s - 24.4 * s, 1.1 * s, 1.1 * s), G, { tone: 1.4 });
};
const umar = (p, x, y, s, more = {}) => folk(p, x, y, s, O, { on: 'turban', band: Y, chain: true, beard: HR, long: 0.1, ...more });
const salih = (p, x, y, s, more = {}) => folk(p, x, y, s, C, { on: 'turban', band: C, skin: U, beard: I, long: 0.9, ...more });
const cook = (p, x, y, s, more = {}) => lady(p, x, y, s, Y, R, more);
const ali = (p, x, y, s, more = {}) => folk(p, x, y, s, N, { on: 'dome', band: O, trim: Y, robe: false, legs: C, ...more });
const son = (p, x, y, s, ink, band, more = {}) => folk(p, x, y, s, ink, { on: 'turban', band, chain: true, beard: HR, long: 0, ...more });

export const ASKIA = {
  // 떠나기 전날 저녁, 셋이 앉은 자리의 네 그릇
  amHearth() {
    const p = dusk(); ridge(p, V, 48, 5, 4, -0.5); hut(p, 15, 62, 1.25); acacia(p, 84, 58, 1, -0.3); savanna(p, 56, -0.1); mat(p, 50, 76, 36, 16, O); fire(p, 66, 72, 0.6); pot(p, 66, 66, 1.3, B); lady(p, 49, 84, 1.5, O, Y, { sit: true, look: 0.5, right: [6, -10], left: [-4, -8] }); folk(p, 20, 90, 1.7, V, { sit: true, look: 0.8, right: [6, -9], left: [-3, -8] }); folk(p, 78, 90, 1.6, Y, { sit: true, look: -0.8, left: [-6, -12], right: [3, -8] }); for (const x of [34, 44, 54, 64]) bowl(p, x, 94, 0.8, { steam: x === 64 }); return p;
  },
  // 큰 항아리 뒤에 숨은 사람과 밥 한 그릇 더
  amPot() {
    const p = room(44, 58, { tone: 0.1 }); shelf(p, 58, 34, 32); for (const [x, s] of [[64, 0.6], [73, 0.8], [83, 0.6]]) pot(p, x, 34, s, x === 73 ? D : F); folk(p, 72, 80, 1.35, C, { skin: U, look: -0.8 }); pot(p, 74, 93, 3, INK.terracotta); pot(p, 91, 93, 2, D);
    fire(p, 13, 92, 0.6); pot(p, 13, 86, 1.5, B); cook(p, 31, 92, 1.7, { look: 0.8, right: [7, -13], left: [-5, -11] }); bowl(p, 43, 73, 1.1); hero(p, 53, 88, 1.55, { young: true, look: -0.7, left: [-5, -10], right: [2, -19] }); bowl(p, 48, 95, 1); return p;
  },
  // 등잔 옆에서 함께 앉은 두 여인
  amNana() {
    const p = room(48, 52, { tone: -0.2, glow: 32, hang: A }); mat(p, 48, 70, 36, 20, R); lady(p, 24, 86, 1.9, O, Y, { sit: true, look: 0.8, right: [6, -10], left: [-3, -8] }); lady(p, 73, 86, 1.9, W, W, { sit: true, skin: U, look: -0.8, left: [-4, -16], right: [3, -16] }); lamp(p, 48, 80, 22); basket(p, 50, 94, 1.1, F); return p;
  },
  // 세 번째 편지를 든 젊은 학자와 먼지를 일으키는 군대
  amLetters() {
    const p = dusk(); ridge(p, SD, 46, 5, 6, -0.3); for (let k = 0; k < 11; k += 1) mount(p, 7 + k * 8.4, 53 + (k % 3) * 1.6, 0.36, K, k % 2 ? B : F); for (const [x, y, r] of [[8, 52, 7], [28, 49, 8], [52, 51, 9], [74, 48, 8], [92, 52, 7]]) p.paint(ellipse(x, y, r * 1.6, r * 0.6), SD, { tone: 0.9, edge: false, detail: (u, v) => (cloud(u, v, 4, 3) - 0.5) * 2 });
    sands(p, 58, 0); saddled(p, 78, 86, 1.1, H, C); folk(p, 40, 93, 1.85, W, { on: 'dome', band: N, trim: C, skin: U, look: 0.8, right: [6, -13], left: [-6, -12] }); sheet(p, 27, 71, 9, 10); salih(p, 13, 90, 1.35, { look: 0.8 }); return p;
  },
  // 빈 의자 앞의 딸과 새 왕
  amName() {
    const p = room(50, 44, { hang: O }); p.paint(shape([[38, 74], [39, 46], [50, 40], [61, 46], [62, 74]], { round: 0.1 }), H, { tone: 0.7, detail: (x) => (mod(x, 6) === 0 ? -0.8 : 0.2) }).paint(flat(36, 66, 28, 6), H, { tone: 1 }).paint(limb(39, 72, 1.6, 36, 82, 1.4), H, { tone: 0.6 }).paint(limb(61, 72, 1.6, 62, 82, 1.4), H, { tone: 0.6 }); cushion(p, 50, 67, 11, R);
    lady(p, 7, 78, 1.1, C, K, { look: 0.8 }); lady(p, 23, 93, 1.85, K, K, { look: 0.8, right: [8, -18], left: [-3, -11] }); hero(p, 78, 93, 1.85, { young: true, look: -0.8, left: [-3, -12], right: [4, -10] }); umar(p, 92, 80, 1.15, { look: -0.8 }); return p;
  },
  // 어부의 생선을 아흐레째 얻어먹는 우마르
  amFish() {
    const p = day(); water(p, 46, 66); glitter(p, 78, 50); pirogue(p, 43, 53, 0.6); savanna(p, 65); hut(p, 13, 66, 0.9); for (const x of [30, 58]) p.paint(limb(x, 78, 0.9, x, 56, 0.8), L, { tone: 0.7 }); p.paint(limb(30, 58, 0.6, 58, 58, 0.6), L, { tone: 0.8 }); for (let k = 0; k < 5; k += 1) fish(p, 34.6 + k * 4.9, 63.4, 0.62, 90);
    umar(p, 74, 88, 1.8, { sit: true, look: -0.8, left: [-6, -13], right: [4, -9] }); fish(p, 62, 65, 0.8); folk(p, 21, 93, 1.7, A, { robe: false, legs: C, boots: M, beard: I, look: 0.8, right: [4, -10], left: [-4, -10] }); straw(p, 21, 93, 1.7); for (const [x, y, s] of [[38, 92, 0.85], [46, 94, 0.75], [54, 93, 0.95]]) folk(p, x, y, s, x === 46 ? Y : C, { look: 0.5 }); return p;
  },
  // 등불 둘레에서 책을 읽는 정령들
  amJinn() {
    const p = starry(); moon(p, 82, 16, 5); ridge(p, SD, 54, 6, 4, -1); sands(p, 56, -0.9); p.paint(ellipse(56, 74, 34, 14), INK.dawn, { tone: 0.4, edge: false, detail: (x, y) => 0.8 - Math.hypot(x - 56, (y - 74) * 2) / 22 });
    for (const [x, y, s, look] of [[36, 74, 1.1, 0.8], [76, 74, 1.1, -0.8], [46, 66, 0.95, 0.6], [68, 66, 0.95, -0.6]]) { folk(p, x, y, s, N, { sit: true, skin: A, hat: E, look }); p.paint(curve([[x - 3 * s, y - 18 * s], [x - 2 * s, y - 25 * s], [x, y - 20 * s], [x + 2 * s, y - 26 * s], [x + 3 * s, y - 18 * s]]), A, { tone: 1.1 }); }
    folk(p, 57, 86, 1.75, INK.roof, { sit: true, skin: A, beard: W, long: 0.9, chain: Y, look: -0.5, left: [-5, -8], right: [5, -8] }); p.paint(curve([[51, 58], [52, 48], [56, 54], [58, 45], [60, 54], [64, 49], [63, 58]]), A, { tone: 1.2 }); book(p, 57, 86, 1.2); lamp(p, 80, 92, 15); salih(p, 16, 93, 1.75, { look: 0.8, left: [-4, -10], right: [5, -14] }); return p;
  },
  // 대추를 지고 온 흰 낙타와 사과하는 왕
  amCamel() {
    const p = dusk(); sun(p, 16, 40, 6); ridge(p, SD, 52, 7, 5, 0); sands(p, 53); tentsFar(p, [80, 92], 60, 0.9, C); camel(p, 36, 82, 1.55, { load: F, coat: W, tone: 0.9 }); basket(p, 13, 94, 1.3, M); folk(p, 60, 86, 1.7, A, { sit: true, on: 'turban', band: W, skin: U, beard: HR, long: 0.3, look: 0.8, right: [6, -11], left: [-3, -8] }); hero(p, 80, 94, 1.75, { young: true, look: -0.8, left: [-6, -12], right: [-2, -12] }); return p;
  },
  // 칼리프가 씌워 주는 모자와 터번
  amTurban() {
    const p = new Pixels().paint(FULL, INK.stone, { tone: 0.4, detail: (x, y) => (mod(y, 9) === 0 || mod(x + mod(y / 9, 2) * 8, 16) === 0 ? -0.8 : 0.2) }); for (const x of [18, 48, 78]) p.paint(curve([[x - 10, 56], [x - 10, 26], [x, 12], [x + 10, 26], [x + 10, 56]]), x === 48 ? G : INK.far, { tone: x === 48 ? 0.4 : 1, detail: (u, v) => (x === 48 && (mod(u + v, 8) === 0 || mod(u - v, 8) === 0) ? 1 : 0) }); p.paint(flat(0, 58, 96, 38), INK.stone, { tone: 0.9, detail: (x, y) => (mod(x + y, 14) === 0 || mod(x - y, 14) === 0 ? -0.7 : 0.1) }); carpet(p, 74, 36, R);
    folk(p, 66, 92, 1.9, B, { skin: INK.tan, on: 'turban', band: B, beard: I, long: 0.6, look: -0.8, left: [-8, -15], right: [-5, -16] }); hero(p, 38, 92, 1.75, { sit: true, look: 0.8 }); folk(p, 12, 92, 1.5, R, { on: 'turban', band: R, look: 0.8, right: [6, -11], left: [-3, -10] }); p.paint(limb(18, 77, 0.9, 27, 71, 0.6), E, { tone: 1.3 }); return p;
  },
  // 사당의 나무 밑에 나타난 노인
  amShrine() {
    const p = gloom(); ridge(p, V, 48, 6, 7, -0.8); savanna(p, 54, -0.5); baobab(p, 56, 72, 1.35, { tone: -0.3 }); hut(p, 14, 60, 0.8, { tone: -0.4 }); for (const x of [36, 77]) { p.paint(limb(x, 80, 1.6, x, 66, 1.3), H, { tone: 0.6 }).paint(ellipse(x, 64, 2.4, 3), H, { tone: 0.9 }); for (const d of [-0.9, 0.9]) p.paint(ellipse(x + d, 63.6, 0.5, 0.5), W, { tone: 1, edge: false }); } folk(p, 57, 84, 1.7, X, { beard: W, long: 1.1, hat: W, look: -0.5, left: [-8, -16], right: [8, -16] });
    for (const [x, y] of [[76, 94], [90, 90]]) mossi(p, x, y, 1.15, { back: true }); salih(p, 19, 94, 1.85, { look: 0.8, right: [6, -13], left: [-3, -11] }); sheet(p, 32, 72, 7, 8); return p;
  },
  // 문보다 긴 나팔
  amHorn() {
    const p = day(); p.paint(flat(0, 10, 96, 56), D, { tone: 0.3, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.4 }); for (let x = 5; x < 96; x += 10) for (const y of [18, 34]) p.paint(limb(x, y, 0.9, x - 2, y + 1.4, 0.7), L, { tone: 0.6 }); p.paint(curve([[36, 66], [36, 38], [48, 29], [60, 38], [60, 66]]), B, { tone: 0.4 }); savanna(p, 65, 0.2);
    folk(p, 24, 90, 1.7, Q, { on: 'turban', band: Q, skin: U, look: 0.8, right: [5, -18], left: [2, -16] }); kakaki(p, 29, 53, 76, 26, 1.5); ali(p, 53, 92, 1.55, { look: 0.6, right: [6, -20], left: [-6, -20] }); folk(p, 90, 82, 1.2, D, { on: 'dome', band: D, trim: C, beard: I, look: -0.8, left: [-4, -20], right: [4, -20] }); hero(p, 76, 93, 1.65, { look: -0.8, pose: 'fold' }); return p;
  },
  // 문 아홉 개의 집에서 온 사람과 식어 가는 밥
  amMariam() {
    const p = room(36, 50, { tone: -0.2 }); for (let k = 0; k < 5; k += 1) p.paint(curve([[62 + k * 1.6, 60], [62 + k * 1.6, 30 + k * 2], [74, 22 + k * 3], [86 - k * 1.6, 30 + k * 2], [86 - k * 1.6, 60]]), k % 2 ? D : B, { tone: k % 2 ? 0.2 - k * 0.1 : 0.3 }); mat(p, 46, 72, 34, 20, ML); lady(p, 62, 86, 1.9, ML, H, { sit: true, look: -0.6, left: [-3, -7], right: [3, -7] }); cook(p, 22, 93, 1.8, { look: 0.8, right: [7, -12], left: [5, -11] }); bowl(p, 38, 74, 1.1); bowl(p, 47, 91, 1.1); return p;
  },
  // 빈 말을 끌고 돌아오는 길의 두 형제
  amTears() {
    const p = gloom(); ridge(p, V, 46, 7, 9, -0.9); savanna(p, 52, -0.4); acacia(p, 10, 58, 0.9, -0.6); for (const [x, y, s, c] of [[40, 72, 0.8, F], [56, 63, 0.6, B], [40, 60, 0.45, H]]) saddled(p, x, y, s, c, x === 56 ? R : O); for (const [x, y] of [[62, 72], [66, 70], [58, 73]]) p.paint(limb(x, y, 0.5, x + 1, y - 13, 0.4), L, { tone: 0.8 }); umar(p, 19, 93, 1.85, { look: 0.6, left: [-1, -20], right: [2, -20] }); hero(p, 78, 93, 1.85, { look: -0.7, left: [-5, -11], right: [4, -10] }); return p;
  },
  // 소 떼와 함께 다시 돌아온 사촌들
  amCattle() {
    const p = day(); town(p, 50, [[84, 22, 3], [68, 14, 2]], 0.1); savanna(p, 49); ox(p, 14, 62, 0.75, W); ox(p, 36, 60, 0.7, H); ox(p, 57, 62, 0.72, F); ox(p, 20, 78, 1, F); folk(p, 40, 93, 1.6, C, { on: 'dome', band: A, trim: W, skin: U, look: 0.8, right: [7, -13], left: [-6, -12] }); folk(p, 17, 94, 1.45, P, { on: 'turban', band: C, skin: U, look: 0.8, right: [7, -14], left: [-4, -10] }); stool(p, 76, 89, 1.3); hero(p, 76, 85, 1.75, { sit: true, look: -0.6, left: [-7, -12], right: [5, -9] }); return p;
  },
  // 성 밖의 밤, 등불 하나를 둔 왕과 판관
  amQadi() {
    const p = starry(); moon(p, 20, 18, 5); mosque(p, 70, 56, 0.72, -0.8); savanna(p, 56, -0.8); mat(p, 48, 74, 32, 16, N); folk(p, 26, 90, 1.85, W, { sit: true, on: 'turban', band: W, skin: U, beard: HR, long: 0.6, look: 0.8, right: [6, -10], left: [-3, -8] }); lamp(p, 48, 86, 18); hero(p, 71, 90, 1.85, { sit: true, look: -0.8, left: [-6, -11], right: [3, -8] }); ali(p, 91, 74, 1, { look: -0.6 }); return p;
  },
  // 자루를 들고 기다리는 칸타의 사람들
  amShare() {
    const p = dusk(); sun(p, 50, 42, 7); ridge(p, SD, 52, 6, 8, -0.2); sands(p, 53, 0); camel(p, 84, 64, 0.8, { load: Y }); camel(p, 66, 62, 0.7, { load: R }); for (const [x, y] of [[8, 74], [21, 71], [34, 73]]) { folk(p, x, y, 1.05, J, { robe: false, legs: C, look: 0.8 }); p.paint(ellipse(x + 5, y - 9, 2.4, 3.6), C, { tone: 0.3 }); }
    folk(p, 34, 94, 1.85, O, { on: 'turban', band: J, chain: W, beard: HR, long: 0.1, look: 0.8, right: [7, -14], left: [-4, -10] }); folk(p, 68, 94, 1.75, O, { on: 'turban', band: V, chain: true, beard: HR, long: 0.3, look: -0.8, left: [-2, -20], right: [5, -10] }); p.paint(curve([[82, 95], [80, 86], [85, 82], [92, 83], [95, 95]]), C, { tone: 0.2 }); coins(p, 50, 94, 6, 0.8); return p;
  },
  // 아우의 곁에서 새운 밤
  amRide() {
    const p = room(26, 50, { tone: -0.6, glow: 32 }); p.paint(flat(68, 16, 20, 26), N, { tone: 0.4 }); moon(p, 80, 24, 3.4); p.paint(flat(12, 74, 56, 8), H, { tone: 0.7 }).paint(limb(15, 82, 1.6, 15, 90, 1.4), H, { tone: 0.5 }).paint(limb(65, 82, 1.6, 65, 90, 1.4), H, { tone: 0.5 }).paint(curve([[24, 74], [26, 66], [44, 63], [62, 67], [66, 75]]), O, { tone: 0.5, detail: (x, y) => (mod(x + y * 2, 9) === 0 ? -0.8 : 0.2) }).paint(ellipse(17, 69, 7, 4), C, { tone: 0.6 }).paint(ellipse(18, 65, 5, 4.6), M, { tone: 0.6 }).paint(curve([[12, 66], [12, 60], [18, 58], [22, 61], [18, 63]]), Y, { tone: 0.7 }).paint(limb(18, 64.6, 0.4, 21, 64.6, 0.4), HR, { tone: 0.3 });
    lamp(p, 36, 62, 14); hero(p, 80, 91, 1.9, { sit: true, old: true, look: -0.8, left: [-7, -10], right: [3, -8] }); bowl(p, 55, 94, 1.1, { steam: false }); return p;
  },
  // 북을 울리며 들어오는 벨라와 말에서 내리지 않은 무사
  amDrum() {
    const p = day(); town(p, 52, [[12, 22, 3], [84, 24, 3]], 0.1); savanna(p, 51); mount(p, 78, 78, 1.35, R, B, { hat: R }); for (const [x, y] of [[36, 68], [48, 66], [58, 68]]) son(p, x, y, 0.95, x === 48 ? C : O, x === 48 ? O : C, { look: -0.8 }); son(p, 20, 94, 1.8, Y, O, { look: 0.8, left: [-6, -19], right: [5, -17] }); djembe(p, 40, 95, 1.7); folk(p, 53, 95, 1.35, O, { robe: false, legs: C, look: -0.8, left: [-7, -15], right: [-4, -20] }); return p;
  },
  // 먼눈의 왕과 귀에 대고 속삭이는 시종
  amEyes() {
    const p = room(38, 42, { hang: V }); p.paint(shape([[26, 84], [28, 42], [40, 34], [52, 42], [54, 84]], { round: 0.1 }), H, { tone: 0.6 }).paint(flat(23, 74, 34, 14), H, { tone: 0.8 }); cushion(p, 40, 76, 15, R); hero(p, 40, 72, 1.85, { sit: true, old: true, look: 0.3, left: [-4, -8], right: [4, -8] }); for (const x of [37.4, 41.6]) p.paint(limb(x - 1.4, 45.6, 0.5, x + 1.4, 45.6, 0.5), M, { tone: -1 }); ali(p, 17, 90, 1.7, { look: 0.8, right: [5, -21], left: [-3, -10] }); folk(p, 72, 93, 1.55, A, { on: 'turban', band: W, look: -0.8, left: [-5, -11], right: [-2, -11] }); p.paint(flat(86, 30, 9, 44), D, { tone: 0.9 }); son(p, 90, 84, 1.1, R, R, { look: -0.8 }); return p;
  },
  // 기도하지 못하고 선 사람들과 벗어 내민 터번
  amFeast() {
    const p = day(); sun(p, 14, 26, 5); mosque(p, 74, 50, 0.62, 0.1); savanna(p, 50, 0.1); for (let k = 0; k < 9; k += 1) folk(p, 8 + k * 10.4, 64 + (k % 2) * 2, 0.8, k % 3 ? W : C, { on: 'turban', band: W, skin: k % 2 ? M : U, look: k < 5 ? 0.4 : -0.4 }); folk(p, 32, 93, 1.85, V, { hat: E, beard: E, long: 0.7, chain: true, look: 0.8, right: [7, -14], left: [4, -13] }); p.paint(curve([[43, 68], [44, 61], [50, 58], [57, 61], [58, 68], [50, 70]]), W, { tone: 0.8, detail: (x, y) => (mod(y + x * 0.4, 3) === 0 ? -0.9 : 0.2) }).paint(ellipse(50, 65, 1.3, 1.3), G, { tone: 1.4 }); son(p, 73, 93, 1.85, R, R, { look: -0.8, left: [-6, -13], right: [4, -11] }); return p;
  },
  // 섬의 작은 집, 모기와 개구리와 두 그릇
  amIsland() {
    const p = starry(); moon(p, 74, 16, 5); water(p, 44, 96, -0.7); glitter(p, 74, 50); p.paint(curve([[-4, 98], [-4, 66], [20, 60], [60, 60], [90, 70], [99, 82], [99, 98]]), SD, { tone: -0.6, detail: (x, y) => (cloud(x, y * 2, 9, 2) - 0.5) * 1.5 }); hut(p, 18, 68, 1.2, { tone: -0.5 }); reeds(p, [[90, 74, 1], [6, 92, 0.9], [76, 64, 0.7]]); folk(p, 42, 86, 1.8, L, { sit: true, hat: E, beard: E, long: 0.9, look: 0.8, right: [6, -11], left: [-4, -8] }); folk(p, 70, 88, 1.8, H, { sit: true, on: 'turban', band: C, beard: HR, long: 0, look: -0.8, left: [-6, -11], right: [3, -8] });
    bowl(p, 52, 95, 1); bowl(p, 64, 95, 1); for (const [x, y] of [[26, 91], [84, 92], [34, 72]]) p.paint(ellipse(x, y, 2.6, 1.7), V, { tone: 0.7 }).paint(ellipse(x - 1, y - 1.8, 0.8, 0.8), V, { tone: 1.2 }).paint(ellipse(x + 1, y - 1.8, 0.8, 0.8), V, { tone: 1.2 }); for (const [x, y] of [[34, 38], [52, 36], [58, 46], [30, 48], [48, 44]]) p.paint(ellipse(x, y, 0.7, 0.5), W, { tone: 0.4, edge: false }).paint(limb(x, y, 0.3, x + 1.6, y - 1.4, 0.3), E, { tone: 0.4, edge: false }); return p;
  },
  // 가오의 부두로 들어오는 배
  amHome() {
    const p = dusk(); sun(p, 22, 40, 7); town(p, 52, [[62, 16, 2], [78, 24, 4], [94, 14, 2]], 0); water(p, 51, 96, 0.2); glitter(p, 22, 56); p.paint(curve([[56, 98], [60, 66], [76, 58], [99, 56], [99, 98]]), SD, { tone: 0.1, detail: (x, y) => (cloud(x, y * 2, 9, 2) - 0.5) * 1.4 }); for (const [x, y, ink] of [[72, 68, Y], [80, 66, R], [88, 67, C], [94, 70, O]]) folk(p, x, y, 0.75, ink, { look: -0.8, left: [-4, -20] }); pirogue(p, 32, 86, 2); hero(p, 24, 84, 1.45, { sit: true, old: true, look: 0.8 }); folk(p, 42, 82, 1.45, H, { on: 'turban', band: C, beard: HR, long: 0, look: 0.8, right: [8, -16], left: [-6, -10] }); cook(p, 80, 94, 1.5, { look: -0.8, left: [-6, -12], right: [-3, -12] }); bowl(p, 71, 78, 0.9); return p;
  },
  // 말뚝이 박힌 진흙 무덤에 새 흙을 바르는 날
  amTomb() {
    const p = day(); savanna(p, 66, 0.2); p.paint(shape([[14, 70], [24, 44], [34, 42], [38, 26], [48, 22], [58, 26], [62, 42], [72, 44], [82, 70]], { round: 0.16 }), D, { tone: 0.2, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.5 - (x - 48) / 46 }); for (const [y, from, to] of [[31, 40, 58], [37, 38, 60], [47, 28, 70], [53, 25, 73], [59, 22, 76], [65, 20, 78]]) for (let x = from; x <= to; x += 5) p.paint(limb(x, y, 0.8, x + (x < 48 ? -3 : 3), y - 1.2, 0.6), L, { tone: 0.7 });
    for (const [x, y, ink] of [[36, 57, Y], [57, 47, O]]) farmer(p, x, y, 0.6, ink, { back: true }); folk(p, 26, 94, 1.75, A, { on: 'dome', band: W, trim: A, beard: E, long: 0.2, look: 0.8, right: [7, -17], left: [-4, -10] }); folk(p, 60, 94, 1.3, Y, { look: -0.5, left: [-5, -18], right: [4, -9] }); basket(p, 44, 94, 1.1, D); bowl(p, 82, 93, 1.2); return p;
  },
};
