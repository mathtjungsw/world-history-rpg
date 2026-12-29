import { camel, standing } from './beasts.js';
import { INK } from './palette.js';
import { elephant, gown, person } from './people.js';
import { SIZE, cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { flakes, flame, ridge, sky, starry, waves } from './scene-parts.js';
import { at, chinBeard, earth, rushes } from './scenes-guanyiwu.js';
import { crowd, helmet } from './scenes-guoziyi.js';
import { field, house, sun, wall } from './scenes-hellas.js';
import { arrowAt, day, lances } from './scenes-huoqubing.js';
import { basket, flagAt, scrollText } from './scenes-nurhaci.js';
import { cushion, dusk, gloom } from './scenes-suleiman.js';
import { carpet, poplar, snowPeaks, trellis } from './scenes-timur.js';
import { bareTree, bowl, desk, lantern, moon, mound, room, slab } from './scenes-zhuyuanzhang.js';

// 고르의 무함마드 편의 배경. 하리강 골짜기의 잠의 탑, 여신을 새긴 금화, 솜을 채운 방패, 고슴도치 같던 양산은 남아 있는 유물과 『나시르 연대기』를 따랐다.
// 형제가 나눈 석류와 나무 상자는 지은 물건이다. 사람이 죽은 일은 빈자리와 남은 물건으로만 그린다.

const O = INK.ghorid, Z = INK.ghaznavid, X = INK.chauhan, Q = INK.solanki, H = INK.hide, T = INK.tan, F = INK.pale, U = INK.umber, L = INK.leather, G = INK.bronze, B = INK.black, W = INK.snow, C = INK.cream, R = INK.rome, N = INK.night, K = INK.stone, V = INK.leaf, D = INK.sand, I = INK.iron, E = INK.silver, A = INK.water, Y = INK.yellow, HR = INK.hair, S = INK.steel, AD = INK.adobe, KT = INK.khitan;
const sat = (more, s) => (more.sit ? 6.4 * s : 0);
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 물건

// 갈라져 알이 보이는 석류. open이 아니면 닫힌 석류
const pom = (p, x, y, s, { open = true } = {}) => {
  const a = at(x, y, s); p.paint(shape([a(-1.4, -6), a(-2.4, -9), a(-0.6, -7.6), a(0.2, -9.6), a(1, -7.6), a(2.6, -9), a(1.6, -6)], { round: 0.1 }), O, { tone: 0.4 }).paint(ellipse(...a(0, -3.6), 4.2 * s, 4 * s), O, { tone: 1 });
  if (!open) return; p.paint(curve([a(-0.4, -7), a(2.4, -5), a(2, -1.6), a(-1, -0.8), a(-2, -3.6)]), C, { tone: 0.8 }); for (const [u, v] of [[0, -5.4], [1.3, -4], [-0.8, -3.6], [0.6, -2.4]]) p.paint(ellipse(...a(u, v), 0.7 * s, 0.8 * s), R, { tone: 1.6 });
};
const seeds = (p, list, r = 1) => { for (const [x, y] of list) p.paint(ellipse(x, y, r, r * 1.1), R, { tone: 1.4 }); };
// 석류나무. fruit는 달린 열매의 자리
const tree = (p, x, y, s, { fruit = [], bloom = [] } = {}) => {
  const a = at(x, y, s); p.paint(limb(...a(0, 0), 1.4 * s, ...a(-1, -12), 1 * s), L, { tone: 0.4 }).paint(limb(...a(-1, -10), 0.9 * s, ...a(6, -18), 0.6 * s), L, { tone: 0.4 }).paint(limb(...a(-1, -10), 0.9 * s, ...a(-7, -18), 0.6 * s), L, { tone: 0.2 });
  for (const [u, v, r] of [[-7, -19, 6], [6, -20, 6.4], [0, -25, 7.4], [-2, -18, 6]]) p.paint(ellipse(...a(u, v), r * s, r * 0.82 * s), V, { tone: 0.4, detail: (i, j) => (mod(i * 1.4 + Math.sin(j) * 2, 4) === 0 ? -1.1 : 0.4) });
  for (const [u, v] of fruit) pom(p, ...a(u, v), 0.5 * s, { open: false }); for (const [u, v] of bloom) for (const [i, j] of [[-1, 0], [1, 0], [0, -1.2], [0, 1]]) p.paint(ellipse(...a(u + i, v + j), 0.9 * s, 0.9 * s), R, { tone: 1.3 });
};
// 잠의 탑. 세 단으로 가늘어지고 푸른 글자 띠가 둘러 있다
const minaret = (p, x, y, s, tone = 0.5) => {
  const a = at(x, y, s); for (const [w, u, h0, h1] of [[6, 4.8, 0, -30], [4.2, 3.4, -30, -46], [2.8, 2.2, -46, -56]]) p.paint(shape([a(-w, h0), a(w, h0), a(u, h1), a(-u, h1)], { round: 0 }), D, { tone, detail: (i, j) => (mod(i / s + j / s, 3) === 0 || mod(j / s - i / s, 5) === 0 ? -1 : 0.3) });
  p.paint(limb(...a(-5, -23), 1.1 * s, ...a(5, -23), 1.1 * s), A, { tone: 1 }).paint(limb(...a(-4.6, -30), 1 * s, ...a(4.6, -30), 1 * s), L, { tone: 0.6 }).paint(limb(...a(-3.4, -46), 0.9 * s, ...a(3.4, -46), 0.9 * s), L, { tone: 0.6 }).paint(ellipse(...a(0, -57), 2.2 * s, 2.4 * s), D, { tone: 0.8 });
};
const parasol = (p, x, y, s, ink = O, arrows = false) => {
  const a = at(x, y, s); p.paint(limb(...a(0, 0), 0.7 * s, ...a(0, -30), 0.6 * s), L, { tone: 0.7 }).paint(curve([a(-13, -27), a(-10, -34), a(0, -38), a(10, -34), a(13, -27), a(0, -29)]), ink, { tone: 0.9, detail: (i) => (mod((i - x) / s, 5) === 0 ? -1.1 : 0.2) }).paint(limb(...a(-13, -27), 0.7 * s, ...a(13, -27), 0.7 * s), G, { tone: 1 }).paint(ellipse(...a(0, -39), 1.3 * s, 1.6 * s), G, { tone: 1.3 });
  if (arrows) for (const [u, v, i, j] of [[-10, -32, -19, -40], [-6, -35, -13, -46], [-2, -36, -5, -49], [3, -36, 6, -49], [7, -34, 14, -45], [10, -32, 20, -39], [-12, -29, -22, -32], [12, -29, 22, -31]]) p.paint(limb(...a(u, v), 0.45 * s, ...a(i, j), 0.45 * s), L, { tone: 1 }).paint(ellipse(...a(i, j), 1.1 * s, 1.4 * s), W, { tone: 1 });
};
const box = (p, x, y, s) => { const a = at(x, y, s); p.paint(shape([a(-7, 0), a(-7, -7), a(7, -7), a(7, 0)], { round: 0.04 }), L, { tone: 0.8, detail: (i, j) => (mod(j, 4) === 0 ? -0.9 : 0.2) }).paint(shape([a(-7, -7), a(-6, -13), a(8, -13), a(7, -7)], { round: 0.04 }), L, { tone: 0.3 }); };
const coin = (p, x, y, r) => { p.paint(ellipse(x, y, r, r), G, { tone: 1 }).paint(ellipse(x, y, r * 0.86, r * 0.86), Y, { tone: 0.6 }); };
const horse = (p, x, y, s, coat = W, more = {}) => standing(p, x, y, s, coat, { mane: coat === W ? E : B, ...more });
const sack = (p, x, y, s, ink = D) => { const a = at(x, y, s); p.paint(curve([a(-5, 0), a(-5.4, -6), a(-3, -9), a(3, -9), a(5.4, -6), a(5, 0)]), ink, { tone: 0.5, detail: (i, j) => (mod(i / s + j / s, 4) === 0 ? -0.8 : 0.2) }).paint(ellipse(...a(0, -9), 3.4 * s, 1.2 * s), ink, { tone: 0.1 }); };
const rain = (p) => { for (let i = 0; i < 46; i += 1) { const x = (i * 37) % 96, y = 22 + ((i * 53) % 70); p.paint(limb(x, y, 0.3, x - 2, y + 6, 0.3), A, { tone: 1.4, edge: false }); } };
const tent = (p, x, y, s, ink = O) => { const a = at(x, y, s); p.paint(shape([a(-15, 0), a(-12, -13), a(0, -22), a(12, -13), a(15, 0)], { round: 0.06 }), ink, { tone: 0.8, detail: (i) => (mod((i - x) / s, 5) === 0 ? -1 : 0.2) }).paint(shape([a(-4, 0), a(0, -13), a(4, 0)], { round: 0.1 }), N, { tone: -0.2 }).paint(limb(...a(-12, -13), 0.8 * s, ...a(12, -13), 0.8 * s), G, { tone: 1 }); };
const stool = (p, x, y, s, ink = O) => { const a = at(x, y, s); p.paint(flat(x - 10 * s, y - 8 * s, 20 * s, 8 * s), G, { tone: 0.6, detail: (i) => (mod(i, 4) === 0 ? -1 : 0.2) }).paint(curve([a(-10, -8), a(-11, -24), a(0, -31), a(11, -24), a(10, -8)]), ink, { tone: 0.6 }).paint(limb(...a(-11, -24), 0.9 * s, ...a(0, -31), 0.9 * s), G, { tone: 1.1 }).paint(limb(...a(11, -24), 0.9 * s, ...a(0, -31), 0.9 * s), G, { tone: 1.1 }); };

// ---- 사람

// 터번을 두른 사람. peak면 가운데 뾰족한 심이 보인다
const wound = (p, x, y, s, ink, { cloth = W, peak = null, beard = HR, long = 1, ...more } = {}) => {
  const a = at(x, y + sat(more, s), s); person(p, x, y, s, ink, { hat: HR, skin: T, robe: true, tone: 0.5, ...more }); if (beard && !more.back) chinBeard(p, x, a(0, 0)[1], s, beard, long);
  if (peak) p.paint(curve([a(-2.4, -26), a(0, -31), a(2.4, -26)]), peak, { tone: 1 }); p.paint(curve([a(-4.8, -23), a(-5.2, -26.4), a(-2, -28.8), a(2, -28.8), a(5.2, -26.4), a(4.8, -23), a(0, -24)]), cloth, { tone: 0.9, detail: (i, j) => (mod((j - y) / s + (i - x) / s * 0.4, 2) === 0 ? -0.8 : 0.3) });
};
// 무함마드. 석류빛 터번에 쇠심이 솟았다. young이면 수염이 없다
const mz = (p, x, y, s, { young = false, grey = false, ...more } = {}) => wound(p, x, y, s, O, { cloth: O, peak: S, beard: young ? null : grey ? I : HR, long: 0.8, ...more });
const bro = (p, x, y, s, { young = false, ...more } = {}) => wound(p, x, y, s, O, { cloth: W, peak: O, beard: young ? null : HR, long: 1.8, tone: 0, ...more });
const kid = (p, x, y, s, ink, more = {}) => { person(p, x, y, s, ink, { hat: HR, skin: T, robe: true, tone: 0.6, ...more }); };
const turk = (p, x, y, s, ink = B, { hat = S, ...more } = {}) => { const a = at(x, y + sat(more, s), s); person(p, x, y, s, ink, { hat: HR, skin: F, robe: true, tone: 0.6, ...more }); if (!more.back) chinBeard(p, x, a(0, 0)[1], s, HR, 0.6); p.paint(curve([a(-4, -23.4), a(-3.4, -27), a(0, -30), a(3.4, -27), a(4, -23.4)]), hat, { tone: 0.8 }).paint(limb(...a(-4.4, -23.6), 1 * s, ...a(4.4, -23.6), 1 * s), H, { tone: 0.8 }); };
const woman = (p, x, y, s, ink, { cover = null, skin = T, ...more } = {}) => { gown(p, x, y, s, ink, HR, { skin, ...more }); const a = at(x, y, s); if (cover) p.paint(curve([a(-4.4, -15), a(-4.8, -23), a(0, -28), a(4.8, -23), a(4.4, -15), a(3.4, -22), a(0, -24.6), a(-3.4, -22)]), cover, { tone: 0.8 }); };
const soldier = (p, x, y, s, ink = O, more = {}) => person(p, x, y, s, ink, { hat: S, skin: T, ...more });

export const GHORID = {
  // 창살 아래에서 석류를 반으로 가르는 두 아이
  ghPomegranate() {
    const p = room(70, 34, { ink: K, floor: L, window: false }); p.paint(flat(38, 28, 20, 20), A, { tone: 1.4 }); for (const x of [42, 47, 52]) p.paint(limb(x, 28, 0.9, x, 48, 0.9), I, { tone: 0.6 });
    p.paint(flat(34, 82, 30, 4), D, { tone: 0.6 }); pom(p, 43, 82, 1.7); pom(p, 56, 82, 1.7); seeds(p, [[36, 85], [49, 84], [62, 85], [66, 88]]); kid(p, 20, 92, 1.06, L, { look: 0.8, right: [8, -9] }); kid(p, 78, 92, 0.88, O, { look: -0.8, left: [-9, -9] });
    p.paint(ellipse(88, 86, 6, 2.2), D, { tone: 1 }).paint(ellipse(88, 83.6, 5.4, 2), D, { tone: 0.8 });
    return p;
  },
  // 방을 나서는 젊은이와 혼자 남은 숙부
  ghHangHead() {
    const p = trellis({ felt: L, floor: L }); carpet(p, 72, 36, N); p.paint(flat(8, 34, 20, 46), A, { tone: 1.3 }).paint(shape([[8, 62], [18, 50], [28, 62], [28, 80], [8, 80]], { round: 0 }), INK.far, { tone: 0.4 }).paint(limb(8, 34, 1.4, 8, 80, 1.4), L, { tone: 0.8 }).paint(limb(28, 34, 1.4, 28, 80, 1.4), L, { tone: 0.8 });
    cushion(p, 72, 84, 14, O); wound(p, 72, 80, 1.24, L, { sit: true, cloth: D, peak: L, beard: I, long: 2.6, look: -0.8, left: [-9, -12] }); mz(p, 26, 93, 1.12, { young: true, look: -0.8 }); pom(p, 56, 90, 0.9, { open: false });
    return p;
  },
  // 모자를 향해 올라가는 손
  ghHatSign() {
    const p = trellis({ felt: O, floor: L }); carpet(p, 66, 38, N); stool(p, 50, 72, 0.9, O); bro(p, 50, 70, 1, { sit: true, young: true }); mz(p, 24, 88, 1.2, { young: true, look: 0.8, right: [4.6, -24] });
    turk(p, 80, 82, 1, N, { look: -0.8, left: [-5, -10] }); p.paint(limb(74, 73, 0.7, 70, 62, 0.6), S, { tone: 1.4 }); wound(p, 60, 95, 1.16, K, { back: true, cloth: L, beard: null });
    return p;
  },
  // 억지로 옥좌에 앉은 숙부와 나란히 선 두 조카
  ghUncleThrone() {
    const p = day(1.2); ridge(p, INK.far, 46, 14, 5, 0.3); field(p, 52, INK.bamboo, 0.6); for (const x of [8, 20, 78, 90]) flagAt(p, x, 28, 26, O, G, 0.8); tent(p, 50, 60, 1.3, O); stool(p, 50, 80, 0.98, L); wound(p, 50, 77, 1.06, L, { sit: true, cloth: D, peak: L, beard: I, long: 2.6 });
    bro(p, 22, 92, 1.12, { young: true, look: 0.8, pose: 'fold' }); mz(p, 80, 92, 1.08, { young: true, look: -0.8, pose: 'fold' });
    return p;
  },
  // 바람에 눕는 풀과 오지 않는 편지
  ghWinterSistan() {
    const p = gloom(); ridge(p, D, 58, 5, 3, 0.4); earth(p, 60, D, 0.2); house(p, 78, 62, 0.9, 0); p.paint(shape([[14, 62], [16, 36], [24, 36], [26, 62]], { round: 0 }), AD, { tone: 0.5 }); for (let i = 0; i < 4; i += 1) { const r = i * 0.785 + 0.3; p.paint(limb(20 - Math.cos(r) * 13, 38 - Math.sin(r) * 9, 0.9, 20 + Math.cos(r) * 13, 38 + Math.sin(r) * 9, 0.9), L, { tone: 0.8 }); }
    for (let i = 0; i < 14; i += 1) { const x = (i * 41) % 92, y = 72 + ((i * 29) % 24); for (const d of [0, 1.6, 3.2]) p.paint(limb(x + d, y, 0.4, x + d + 4, y - 3.4 + d * 0.5, 0.3), V, { tone: 0.4 }); } mz(p, 46, 90, 1.16, { young: true, look: 0.8, pose: 'fold' }); soldier(p, 70, 92, 1.02, L, { look: -0.8, pose: 'raise' }); flakes(p, 16, 5);
    return p;
  },
  // 가즈니의 뜰에 씨를 묻는 아우와 멀리 그려 보는 탑
  ghMahmudThrone() {
    const p = day(1.3); snowPeaks(p, 46, 5); minaret(p, 78, 60, 0.6, 0.2); wall(p, 50, 14, AD, {}); earth(p, 62, D, 0.4); p.paint(shape([[8, 62], [8, 34], [18, 24], [28, 34], [28, 62]], { round: 0.05 }), Z, { tone: 0.6 }).paint(shape([[12, 62], [12, 40], [18, 32], [24, 40], [24, 62]], { round: 0.05 }), N, { tone: 0.2 });
    mound(p, 48, 88, 6, 3, L); seeds(p, [[45, 84], [50, 83]]); person(p, 34, 90, 1.02, O, { hat: O, robe: true, skin: T, sit: true, look: 0.8, right: [8, -5] }); chinBeard(p, 34, 96.5, 1.02, HR, 0.6); bro(p, 74, 92, 1.12, { look: -0.8, left: [-6, -14] });
    return p;
  },
  // 등불 하나와 창밖의 강
  ghUchQueen() {
    const p = room(22, 40, { ink: Z, floor: L, window: false }); p.paint(flat(48, 28, 30, 26), N, { tone: 0.4 }); moon(p, 70, 34, 3); p.paint(shape([[48, 47], [58, 45], [68, 48], [78, 46], [78, 54], [48, 54]], { round: 0 }), A, { tone: 0.8 }); for (const x of [48, 63, 78]) p.paint(limb(x, 28, 1, x, 54, 1), L, { tone: 0.8 }); carpet(p, 76, 36, O);
    woman(p, 62, 90, 1.12, A, { cover: A, look: 0 }); lantern(p, 24, 82, 1.2); wound(p, 16, 94, 1.02, O, { cloth: O, peak: S, look: -0.8 });
    return p;
  },
  // 모래 언덕의 긴 줄과 우물 하나
  ghWells() {
    const p = sky(INK.dawn, (y) => 1 + y / 40); sun(p, 76, 30, 6); ridge(p, D, 52, 7, 4, 0.8); earth(p, 58, D, 0.7); for (const [x, y] of [[8, 60], [18, 62], [28, 63], [38, 62], [48, 60]]) soldier(p, x, y, 0.42, O); camel(p, 62, 62, 0.46, { load: O }); camel(p, 84, 64, 0.5, { load: O });
    p.paint(ellipse(48, 86, 12, 4.4), K, { tone: 0.8 }).paint(ellipse(48, 85, 9, 3), B, { tone: 0.2 }); wound(p, 72, 93, 1.12, D, { cloth: C, beard: I, long: 1.6, look: -0.8, left: [-10, -8] }); p.paint(limb(60, 84, 0.4, 54, 85, 0.4), C, { tone: 0.6 }); mz(p, 24, 93, 1.1, { look: 0.8, right: [5, -12] }); basket(p, 58, 94, 0.7);
    return p;
  },
  // 비구름 아래 코끼리 위의 어머니와 아이
  ghRainQueen() {
    const p = gloom(); for (const [x, y, w] of [[16, 24, 18], [46, 20, 20], [78, 26, 18]]) p.paint(ellipse(x, y, w, w * 0.4), I, { tone: 0.6, edge: false }); ridge(p, V, 54, 12, 5, -0.4); earth(p, 62, L, 0.2); elephant(p, 42, 90, 1.55, { cloth: Q });
    p.paint(flat(30, 54, 22, 7), G, { tone: 0.8 }); woman(p, 41, 58, 0.9, Q, { cover: Q }); kid(p, 45, 58, 0.5, Y); parasol(p, 40, 56, 0.72, W); soldier(p, 90, 92, 0.86, Q, { spear: true, look: -0.8 }); rain(p);
    return p;
  },
  // 후추 자루 뒤에 숨은 상인
  ghMerchant() {
    const p = room(24, 34, { ink: AD, floor: L }); for (const [x, y] of [[58, 72], [72, 73], [86, 72], [65, 64], [80, 64]]) sack(p, x, y, 1.3); wound(p, 72, 96, 0.96, C, { cloth: Q, long: 0.2, look: -0.8, pose: 'raise' }); for (const [x, y] of [[62, 94], [84, 94], [73, 97]]) sack(p, x, y, 1.6); p.paint(ellipse(62, 80, 5, 1.8), B, { tone: 0.8 });
    mz(p, 26, 92, 1.18, { look: 0.8, right: [9, -11] }); scrollText(p, 36, 72, 10, 12, 4);
    return p;
  },
  // 코끼리와 나란히 선 볼모 아이
  ghHostage() {
    const p = day(1.2); wall(p, 42, 16, INK.brick ?? AD, { towers: [12, 84] }); earth(p, 58, D, 0.4); waves(p, A, 58, 0.4); earth(p, 66, D, 0.3); elephant(p, 46, 90, 1.5, { cloth: Z }); wound(p, 12, 92, 0.9, V, { cloth: V, long: 0.2, look: 0.8 }); kid(p, 74, 94, 0.74, Z, { look: 0.8 }); mz(p, 90, 94, 1.06, { look: -0.8, left: [-6, -9] }); pom(p, 82, 88, 0.8);
    return p;
  },
  // 열린 성문과 품에서 꺼낸 약속
  ghBrokenWord() {
    const p = gloom(); wall(p, 32, 34, INK.brick ?? AD, { towers: [6, 90] }); p.paint(shape([[34, 66], [34, 46], [48, 34], [62, 46], [62, 66]], { round: 0.04 }), N, { tone: 0.2 }); earth(p, 66, D, 0); for (const x of [10, 20, 78, 88]) soldier(p, x, 80, 0.86, O, { spear: true, look: x < 50 ? 0.8 : -0.8 });
    wound(p, 40, 91, 1.14, Z, { cloth: W, peak: Z, look: 0.8, right: [8, -12] }); scrollText(p, 47, 72, 9, 12, 4); mz(p, 72, 92, 1.12, { look: 0.8 });
    return p;
  },
  // 책을 실은 낙타들
  ghJudgeCamels() {
    const p = day(1.3); snowPeaks(p, 48, 7); earth(p, 56, D, 0.5); for (const [x, y] of [[14, 62], [32, 63], [50, 62]]) camel(p, x, y, 0.4, { load: C }); camel(p, 34, 88, 1.1, { load: L }); for (const [x, y, k] of [[26, 65, R], [34, 63, V], [30, 60, N], [40, 66, O]]) p.paint(flat(x, y, 9, 3.4), k, { tone: 0.8 }).paint(flat(x + 1, y + 1, 7, 1.4), C, { tone: 0.8 });
    wound(p, 70, 93, 1.14, C, { peak: V, long: 2.2, look: 0.8, right: [5, -13] }); p.paint(flat(75, 76, 8, 6), R, { tone: 0.8 }); mz(p, 89, 94, 1, { look: -0.8 });
    return p;
  },
  // 붉은 잔 하나와 노래하는 악사
  ghPomJuice() {
    const p = trellis({ felt: O, floor: L }); carpet(p, 66, 40, N); stool(p, 50, 72, 0.96, O); bro(p, 50, 70, 1.06, { sit: true, right: [6, -13] }); p.paint(curve([[55, 60], [61, 60], [60, 65], [56, 65]]), G, { tone: 1.1 }).paint(ellipse(58, 60, 2.8, 0.9), O, { tone: 1.6 });
    p.paint(flat(30, 80, 40, 3), L, { tone: 0.8 }); pom(p, 40, 80, 0.9); pom(p, 48, 80, 0.9, { open: false }); bowl(p, 60, 79, 1.2, G); wound(p, 18, 92, 1.04, D, { cloth: L, long: 0.6, look: 0.8, right: [6, -10], left: [2, -8] }); p.paint(ellipse(22, 82, 5, 6), L, { tone: 1 }).paint(limb(24, 78, 0.9, 31, 66, 0.8), L, { tone: 0.8 }); wound(p, 82, 92, 1.08, INK.khwarezm, { cloth: INK.khwarezm, look: -0.8, pose: 'raise' });
    return p;
  },
  // 족쇄를 찬 채 낙타에 앉은 마구간 대장
  ghIrons() {
    const p = dusk(); ridge(p, INK.far, 50, 8, 3, 0.2); field(p, 54, INK.bamboo, 0.3); waves(p, A, 56, 0.5); earth(p, 64, D, 0.2); camel(p, 36, 90, 1.5, { load: null, coat: D }); turk(p, 34, 56, 0.96, O, { sit: true, look: 0.8, right: [6, -12] }); for (const [x, y] of [[30, 60], [33, 62], [36, 62.6], [39, 62], [42, 60]]) p.paint(ellipse(x, y, 1.9, 1.4), I, { tone: 1.2 });
    p.paint(limb(40, 45, 0.5, 44, 38, 0.4), V, { tone: 1 }).paint(limb(40, 45, 0.5, 47, 40, 0.4), V, { tone: 1.2 }); mz(p, 80, 93, 1.14, { look: -0.8, left: [-8, -14] }); soldier(p, 94, 90, 0.8, O, { look: -0.8 });
    return p;
  },
  // 부러진 창으로 엮은 들것
  ghBrokenSpear() {
    const p = dusk(); ridge(p, N, 54, 6, 4, 0.2); earth(p, 60, D, -0.4); for (const x of [10, 86]) flagAt(p, x, 30, 30, x < 40 ? O : B, null, 0.8); for (const y of [79, 86]) p.paint(limb(22, y, 1.1, 76, y - 2, 1.1), L, { tone: 0.8 }); for (const x of [30, 40, 50, 60, 70]) p.paint(limb(x, 78, 0.7, x + 1, 86, 0.7), C, { tone: 0.6 });
    p.paint(curve([[34, 82], [36, 76], [54, 74], [68, 76], [70, 82], [54, 85]]), O, { tone: 0.9 }).paint(ellipse(31, 78, 4, 4.2), T, { tone: 0.8 }).paint(curve([[26, 78], [27, 72], [33, 71], [36, 75], [32, 74]]), O, { tone: 1.3 }).paint(limb(44, 78, 1.7, 52, 78, 1.6), W, { tone: 1 });
    soldier(p, 16, 90, 1.08, L, { look: 0.8, right: [6, -9] }); soldier(p, 82, 89, 1.08, O, { look: -0.8, left: [-6, -9] }); woman(p, 54, 96, 0.8, V, { cover: C }); kid(p, 66, 95, 0.84, D, { look: -0.8 });
    return p;
  },
  // 등불 앞의 낡은 옷과 고개를 숙인 장수들
  ghLastShirt() {
    const p = room(50, 38, { ink: L, floor: L, window: false }); p.paint(flat(66, 28, 22, 26), K, { tone: 0.4 }); for (let i = 0; i < 26; i += 1) p.paint(limb(69 + (i % 9) * 2, 32 + Math.floor(i / 9) * 7, 0.4, 69 + (i % 9) * 2, 36.4 + Math.floor(i / 9) * 7, 0.4), C, { tone: 0.6 });
    lantern(p, 34, 30, 1.2); mz(p, 44, 90, 1.24, { look: -0.8, right: [6, -10], tone: -0.8 }); p.paint(limb(50, 74, 1.8, 54, 78, 1.7), W, { tone: 0.4 }); wound(p, 16, 92, 1.08, C, { cloth: C, beard: E, long: 2.8, look: 0.8, right: [7, -11] }); for (const x of [70, 84]) wound(p, x, 93, 0.94, L, { cloth: L, look: -0.8, pose: 'fold' });
    return p;
  },
  // 활 하나와 세 갈래의 그림자
  ghManyEnds() {
    const p = room(48, 32, { ink: X, floor: K, window: false }); for (const x of [12, 34, 62, 84]) { p.paint(flat(x - 4, 26, 8, 44), D, { tone: 0.6, detail: (i, j) => (mod(j, 8) < 1.4 ? -1 : 0.2) }).paint(flat(x - 6, 24, 12, 3), D, { tone: 0.9 }).paint(ellipse(x, 40, 2, 2.4), D, { tone: 1.3 }).paint(limb(x, 42, 0.8, x + 2, 48, 0.7), D, { tone: 1.3 }); }
    wound(p, 48, 91, 1.26, X, { cloth: X, long: -0.4, look: 0, right: [8, -14] }); p.paint(curve([[58, 56], [66, 66], [65, 78], [60, 92], [63, 78], [64, 67]]), L, { tone: 1 }).paint(limb(58, 57, 0.3, 60, 91, 0.3), C, { tone: 1 }); for (const [x, y] of [[18, 86], [22, 90], [78, 87]]) p.paint(flat(x, y, 9, 4), D, { tone: 0.8 });
    scrollText(p, 74, 72, 14, 12, 5); arrowAt(p, 30, 84, 14, 78, 0.8);
    return p;
  },
  // 연꽃에 앉은 여신의 큰 금화와 장인
  ghGoddessCoin() {
    const p = room(50, 30, { ink: AD, floor: L, window: false }); coin(p, 50, 48, 21); p.paint(curve([[40, 62], [44, 54], [50, 51], [56, 54], [60, 62]]), G, { tone: -0.2 }).paint(limb(50, 53, 2.4, 50, 42, 2), G, { tone: 0 }).paint(ellipse(50, 37, 3, 3.4), G, { tone: 0 }).paint(shape([[46, 35], [50, 28], [54, 35]], { round: 0.2 }), G, { tone: -0.4 }); for (const d of [-1, 1]) p.paint(limb(50 + d * 2, 44, 1, 50 + d * 9, 42, 0.9), G, { tone: 0 }).paint(ellipse(50 + d * 10, 39, 2, 2.4), G, { tone: -0.3 }); for (const x of [40, 45, 50, 55, 60]) p.paint(ellipse(x, 64, 2.6, 1.8), G, { tone: -0.3 });
    desk(p, 50, 80, 24); for (const [x, y] of [[36, 78], [44, 79], [58, 78]]) p.paint(ellipse(x, y, 2.6, 1.1), Y, { tone: 1 }); wound(p, 18, 93, 1.1, L, { cloth: X, beard: I, long: 0.6, look: 0.8, right: [8, -10] }); mz(p, 82, 93, 1.1, { look: -0.8, left: [-6, -13] });
    return p;
  },
  // 줄지어 엎드린 코끼리들 뒤에 서 있는 흰 코끼리
  ghWhiteElephant() {
    const p = dusk(); ridge(p, V, 50, 7, 5, -0.4); waves(p, A, 52, 0.4); earth(p, 60, D, 0.3); for (const [x, y] of [[13, 64], [86, 62]]) { p.paint(ellipse(x, y, 11, 7), H, { tone: 0.2 }).paint(ellipse(x + (x < 50 ? 10 : -10), y + 2, 5.4, 5), H, { tone: 0.5 }).paint(limb(x + (x < 50 ? 14 : -14), y + 3, 1.8, x + (x < 50 ? 18 : -18), y + 7, 1.2), H, { tone: 0.6 }).paint(flat(x - 5, y - 8, 9, 7), INK.gahadavala, { tone: 0.4 }); }
    elephant(p, 40, 91, 1.5, { cloth: INK.gahadavala, hide: W, tone: -0.2 }); mz(p, 82, 94, 1.08, { look: -0.8 }); wound(p, 12, 94, 0.94, V, { cloth: V, long: 0.2, look: 0.8, pose: 'raise' });
    return p;
  },
  // 창가의 저절로 벌어진 석류
  ghLastPomegranate() {
    const p = room(50, 40, { ink: O, floor: L, window: false }); p.paint(shape([[30, 64], [30, 38], [50, 24], [70, 38], [70, 64]], { round: 0.04 }), INK.dawn, { tone: 1.4 }); p.paint(shape([[30, 56], [42, 48], [54, 55], [70, 50], [70, 64], [30, 64]], { round: 0 }), INK.far, { tone: 0.2 }); minaret(p, 60, 60, 0.42, 0); p.paint(flat(26, 64, 48, 4), D, { tone: 0.9 }); pom(p, 44, 64, 2); seeds(p, [[36, 63], [53, 63], [56, 66], [50, 72], [54, 80]], 1.1);
    mz(p, 22, 94, 1.18, { look: 0.8, right: [7, -14], grey: true }); p.paint(flat(68, 82, 24, 10), L, { tone: 0.6 }).paint(curve([[68, 83], [70, 77], [90, 77], [92, 83]]), W, { tone: 0.8 });
    return p;
  },
  // 화살 꽂힌 양산과 성문 앞을 떠나는 코끼리들
  ghRansom() {
    const p = gloom(); wall(p, 38, 28, AD, { towers: [10, 50] }); earth(p, 64, D, 0); elephant(p, 78, 72, 0.72, { cloth: null }); elephant(p, 58, 70, 0.6, { cloth: null }); parasol(p, 20, 92, 1.16, O, true); mz(p, 34, 93, 1.08, { look: 0.8, grey: true }); wound(p, 64, 93, 1.08, A, { peak: A, look: -0.8, left: [-7, -11] }); person(p, 86, 93, 1, KT, { hat: HR, skin: INK.skin, robe: true, look: -0.8 }); chinBeard(p, 86, 93, 1, E, 2); p.paint(curve([[82, 70], [83, 66], [86, 64], [89, 66], [90, 70]]), B, { tone: 1 });
    return p;
  },
  // 편지를 쓰는 왕과 둘러선 튀르크 장수들
  ghManySons() {
    const p = trellis({ felt: O, floor: L }); carpet(p, 70, 40, N); stool(p, 50, 74, 1, O); for (const [x, k, h] of [[14, N, B], [29, V, V], [71, A, A], [86, B, S]]) turk(p, x, 82, 0.92, k, { hat: h, look: x < 50 ? 0.8 : -0.8, pose: 'fold' }); mz(p, 50, 72, 1.12, { sit: true, grey: true, right: [6, -9] }); p.paint(flat(34, 86, 32, 3), L, { tone: 0.8 }); pom(p, 44, 86, 1.1); scrollText(p, 52, 80, 11, 7, 5);
    return p;
  },
  // 설교하는 학자와 고개를 숙인 왕
  ghSermon() {
    const p = dusk(); tent(p, 80, 58, 1, O); tent(p, 14, 56, 0.8, O); earth(p, 58, D, 0.1); p.paint(shape([[56, 84], [56, 66], [72, 66], [72, 84]], { round: 0.03 }), L, { tone: 0.6, detail: (x, y) => (mod(x, 5) === 0 ? -0.9 : 0.2) }); wound(p, 64, 74, 1.12, N, { cloth: W, peak: N, beard: E, long: 2.8, look: -0.8, left: [-8, -16] }); p.paint(flat(56, 70, 16, 14), L, { tone: 0.8, detail: (x) => (mod(x, 5) === 0 ? -0.9 : 0.2) });
    crowd(p, [12, 24, 84, 92], 90, 0.76, { skin: T }); mz(p, 42, 94, 1.12, { back: true, grey: true });
    return p;
  },
  // 물가 뜰의 천막과 벗어 놓은 신 한 켤레
  ghDhamyak() {
    const p = sky(INK.dawn, (y) => y / 26); ridge(p, N, 48, 8, 5, 0.3); field(p, 52, INK.grass, -0.2); tent(p, 38, 76, 1.5, O); p.paint(curve([[96, 58], [78, 64], [70, 76], [58, 84], [44, 98], [70, 98], [82, 84], [96, 74]]), A, { tone: 0.9 }); for (const [x, y] of [[62, 66], [68, 62], [10, 84], [18, 88], [86, 82], [90, 88], [8, 92]]) { p.paint(limb(x, y, 0.4, x, y - 5, 0.4), V, { tone: 0.6 }).paint(ellipse(x, y - 6, 1.9, 1.6), W, { tone: 1.2 }); }
    for (const x of [36, 41]) p.paint(ellipse(x, 86, 2, 3.6), L, { tone: 0.8 }).paint(ellipse(x, 85, 1.1, 1.8), B, { tone: 0.2 }); lantern(p, 60, 60, 0.8); rushes(p, [[80, 96], [86, 97]], 0.7);
    return p;
  },
  // 석류나무 아래 나무 상자를 연 딸
  ghCoffin() {
    const p = day(1.1); snowPeaks(p, 46, 5); wall(p, 48, 14, AD, {}); earth(p, 60, D, 0.4); p.paint(shape([[70, 60], [70, 44], [81, 34], [92, 44], [92, 60]], { round: 0.05 }), Z, { tone: 0.8 }).paint(ellipse(81, 36, 9, 7), A, { tone: 1 }); tree(p, 26, 84, 1.7, { fruit: [[-6, -13], [5, -14], [1, -20]] });
    box(p, 52, 92, 1.1); for (const [x, y] of [[48, 84], [52, 84], [56, 84], [50, 86], [54, 86]]) p.paint(ellipse(x, y, 1, 0.8), O, { tone: 0 }); woman(p, 68, 93, 1.1, O, { cover: W, reach: [-8, -8] }); wound(p, 88, 94, 1.02, O, { cloth: O, peak: G, beard: I, look: -0.8, pose: 'fold' });
    return p;
  },
  // 갈라진 껍질과 흩어진 알, 세 갈래로 선 세 사람
  ghScattered() {
    const p = gloom(); ridge(p, INK.far, 50, 9, 6, 0.3); earth(p, 56, D, 0.3); for (const [x, k] of [[12, O], [48, B], [84, A]]) flagAt(p, x, 30, 26, k, G, 0.8); turk(p, 18, 78, 1.04, O, { look: -0.8 }); turk(p, 50, 72, 1, N, { hat: B, look: 0.8 }); turk(p, 82, 78, 1.04, A, { hat: A, look: 0.8 });
    pom(p, 50, 96, 1.6); seeds(p, [[34, 90], [28, 86], [23, 88], [62, 90], [68, 86], [74, 89], [40, 84], [56, 84], [52, 80], [16, 92], [82, 92]], 1.4);
    return p;
  },
  // 오늘의 무덤 집과 석류꽃을 보는 아이
  ghRedFlower() {
    const p = day(1.4); ridge(p, INK.far, 50, 8, 4, 0.4); field(p, 56, INK.grass, 0.3); p.paint(flat(50, 44, 30, 24), W, { tone: 0.6 }).paint(ellipse(65, 44, 11, 10), W, { tone: 0.9 }).paint(limb(65, 34, 0.8, 65, 29, 0.6), G, { tone: 1.2 }).paint(shape([[60, 68], [60, 56], [65, 50], [70, 56], [70, 68]], { round: 0.05 }), N, { tone: 0.2 }); for (const x of [50, 80]) p.paint(flat(x - 2, 38, 4, 30), W, { tone: 0.4 }).paint(ellipse(x, 37, 2.6, 2.6), W, { tone: 0.9 });
    p.paint(flat(0, 84, 96, 12), D, { tone: 0.6 }); tree(p, 18, 88, 1.7, { bloom: [[-6, -16], [5, -16], [0, -22], [8, -21], [-9, -20]] }); kid(p, 42, 94, 0.86, A, { look: -0.8, left: [-6, -14] }); wound(p, 82, 94, 1.08, W, { cloth: C, beard: E, long: 2.4, look: -0.8, left: [-5, -8] }); p.paint(limb(76, 88, 0.8, 74, 96, 0.8), L, { tone: 0.8 }); p.paint(curve([[50, 93], [52, 89], [57, 89], [58, 93], [54, 95]]), O, { tone: 0.2 }).paint(ellipse(54, 91, 2.2, 1.2), C, { tone: 0.8 });
    return p;
  },
};
