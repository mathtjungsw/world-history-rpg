import { INK } from './palette.js';
import { FULL, Pixels, cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { fire, glitter, ridge, starry } from './scene-parts.js';
import { lamp } from './scenes-chandragupta.js';
import { sun } from './scenes-hellas.js';
import { sheet, table, tentsFar } from './scenes-shapur.js';
import { dusk, gloom } from './scenes-suleiman.js';
import { acacia, basket, djembe, folk, hut, lady, mat, moon, pike, pirogue, pot, room, savanna, stool } from './scenes-sundiata.js';
import { book, farmer, mosque, mount, reeds, saddled, straw, town, water } from './scenes-sonniali.js';
import { carpet } from './scenes-timur.js';

// 이드리스 알로마 편의 배경. 벽돌집과 가시나무 울타리, 큰 배는 책과 전승에 나오지만 모양은 게임용 각색이다.
// 죽은 이들과 붙잡힌 이들의 일은 빈자리와 남은 물건으로만 그린다.

const M = INK.mahogany, U = INK.umber, T = INK.tan, L = INK.leather, G = INK.bronze, W = INK.snow, C = INK.cream, B = INK.black, R = INK.rome, I = INK.iron, E = INK.silver, D = INK.adobe, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, Y = INK.yellow, HR = INK.hair, F = INK.ginger, SD = INK.sand;
const O = INK.bornu, NG = INK.ngafata, P = INK.mandara, BL = INK.bulala, KN = INK.kenaniyya;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const day = () => new Pixels().paint(FULL, INK.far, { tone: 0.9, detail: (x, y) => y / 34 + (cloud(x * 0.5, y * 2, 14, 17) - 0.5) * 1.3 });
const sands = (p, top, tone = 0.2) => p.paint(flat(0, top, 96, 96 - top), SD, { tone, detail: (x, y) => (mod(y + Math.sin(x * 0.13) * 3.4, 8) === 0 ? -0.7 : 0.2) });

// ---- 물건

// 붉은 벽돌담. hole은 [가로, 줄]의 빈 벽돌 하나
const bricks = (p, x, y, w, h, tone = 0.2, hole = null) => {
  p.paint(flat(x, y, w, h), O, { tone, detail: (u, v) => (mod(v - y, 6) === 0 || mod(u - x + mod((v - y) / 6, 2) * 5, 10) === 0 ? -1.1 : (cloud(u, v, 5, 3) - 0.5) * 0.7) });
  if (hole) p.paint(flat(x + hole[0] * 10 + 1, y + hole[1] * 6 + 1, 9, 5), INK.far, { tone: 1.4 });
};
const stump = (p, x, y, s) => p.paint(flat(x - 3 * s, y - 5 * s, 6 * s, 5 * s), H, { tone: 0.6 }).paint(ellipse(x, y - 5 * s, 3.2 * s, 1.3 * s), INK.bamboo, { tone: 1.1 }).paint(ellipse(x, y - 5 * s, 1.4 * s, 0.5 * s), H, { tone: 0.8 });
const axe = (p, x, y, s) => p.paint(limb(x, y, 0.7 * s, x + 4 * s, y - 13 * s, 0.6 * s), H, { tone: 0.9 }).paint(shape([[x + 3 * s, y - 13 * s], [x + 8 * s, y - 15 * s], [x + 9 * s, y - 9 * s], [x + 3 * s, y - 10 * s]], { round: 0.1 }), I, { tone: 1.2 });
const gun = (p, x, y, x2, y2, s = 1) => p.paint(limb(x, y, 1.2 * s, x + (x2 - x) * 0.35, y + (y2 - y) * 0.35, 0.9 * s), H, { tone: 0.7 }).paint(limb(x + (x2 - x) * 0.3, y + (y2 - y) * 0.3, 0.7 * s, x2, y2, 0.5 * s), I, { tone: 1.2 });
const palisade = (p, y, h, tone = 0, from = 0, to = 96) => { for (let x = from; x < to; x += 4) p.paint(shape([[x, y], [x, y - h + 3], [x + 2, y - h - mod(x, 3)], [x + 4, y - h + 3], [x + 4, y]], { round: 0.05 }), H, { tone: tone + (mod(x, 3) - 1) * 0.16 }); p.paint(flat(from, y - h * 0.45, to - from, 1.4), INK.bamboo, { tone: tone + 0.4 }); };
const goat = (p, x, y, s, ink = C, d = 1) => { for (const a of [-4, -2.4, 2, 3.6]) p.paint(limb(x + a * s, y - 5 * s, 0.6 * s, x + a * s, y, 0.5 * s), H, { tone: 0.6 }); p.paint(ellipse(x, y - 6.4 * s, 5.6 * s, 3 * s), ink, { tone: 0.5 }).paint(ellipse(x + 6 * d * s, y - 9.6 * s, 2.5 * s, 1.8 * s, 20 * d), ink, { tone: 0.8 }).paint(limb(x + 5.2 * d * s, y - 11 * s, 0.5 * s, x + 3.4 * d * s, y - 14.4 * s, 0.4 * s), H, { tone: 0.6 }).paint(limb(x + 6.6 * d * s, y - 7.6 * s, 0.5 * s, x + 6.4 * d * s, y - 5 * s, 0.3 * s), W, { tone: 0.4 }).paint(ellipse(x + 6.6 * d * s, y - 10 * s, 0.4 * s, 0.4 * s), B, { tone: 0.2 }); };
const palm = (p, x, y, h, tone = 0.2) => { p.paint(limb(x, y, 1.6, x + 2, y - h, 1.1), L, { tone, detail: (a, b) => (mod(b, 4) === 0 ? -0.9 : 0.2) }); for (const [a, b] of [[-15, 3], [-12, -6], [-4, -11], [6, -10], [13, -5], [15, 4]]) p.paint(curve([[x + 2, y - h + 1], [x + 2 + a * 0.5, y - h + b * 0.6 - 3], [x + 2 + a, y - h + b + 2], [x + 2 + a * 0.55, y - h + b * 0.5]]), V, { tone: tone + 0.3 }); for (const d of [-2, 1, 4]) p.paint(ellipse(x + d + 1, y - h + 3, 1.7, 2.2), INK.mahogany, { tone: 1 }); };
const thorns = (p, list, tone = 0.3) => { for (const [x, y, s] of list) for (const [a, b] of [[-7, -5], [-4, -9], [0, -10], [4, -8], [7, -4], [-6, -2], [6, -1]]) p.paint(limb(x - a * 0.4 * s, y, 0.7 * s, x + a * s, y + b * s, 0.35 * s), H, { tone }).paint(shape([[x + a * 0.6 * s, y + b * 0.6 * s], [x + a * 0.6 * s + 1.8 * s, y + b * 0.6 * s - 0.6 * s], [x + a * 0.6 * s + 0.4 * s, y + b * 0.6 * s + 1 * s]], { round: 0 }), C, { tone: 0.8, edge: false }); };
const mound = (p, x, y, w, h, tone = 0.2) => p.paint(curve([[x - w, y], [x - w * 0.7, y - h * 0.8], [x, y - h], [x + w * 0.7, y - h * 0.8], [x + w, y]]), D, { tone, detail: (a, b) => (cloud(a, b, 5, 3) - 0.5) * 1.4 });
const barge = (p, x, y, s) => { p.paint(curve([[x - 30 * s, y - 13 * s], [x - 24 * s, y - 7 * s], [x + 24 * s, y - 7 * s], [x + 30 * s, y - 13 * s], [x + 24 * s, y + 3 * s], [x - 24 * s, y + 3 * s]]), H, { tone: 0.6, detail: (a, b) => (mod(b - y, 4) === 0 ? -0.9 : 0.2) }).paint(limb(x - 29 * s, y - 11 * s, 1 * s, x + 29 * s, y - 11 * s, 1 * s), INK.bamboo, { tone: 0.6 }); };

// ---- 사람

// 이드리스. young은 벽돌빛 터번, 그 뒤로는 흰 터번. old는 흰 수염
const hero = (p, x, y, s, { young = false, old = false, ...more } = {}) => {
  folk(p, x, y, s, O, { on: 'turban', band: young ? O : W, chain: G, beard: old ? E : HR, long: old ? 0.8 : young ? 0 : 0.4, ...more });
  if (!more.back) p.paint(ellipse(x, y + (more.sit ? 6.4 : 0) * s - 24.4 * s, 1.1 * s, 1.1 * s), young ? G : O, { tone: 1.4 });
};
const imam = (p, x, y, s, more = {}) => folk(p, x, y, s, W, { on: 'turban', band: W, skin: U, beard: I, long: 0.7, ...more });
const aisa = (p, x, y, s, more = {}) => lady(p, x, y, s, O, Y, more);
const umar = (p, x, y, s, more = {}) => folk(p, x, y, s, V, { on: 'dome', band: W, trim: V, beard: HR, long: 0.5, ...more });
const woodman = (p, x, y, s, more = {}) => { farmer(p, x, y, s, O, more); straw(p, x, y, s); };
const wazir = (p, x, y, s, more = {}) => folk(p, x, y, s, C, { on: 'turban', band: O, chain: true, beard: HR, long: 0.2, ...more });
const child = (p, x, y, s, ink, more = {}) => folk(p, x, y, s, ink, { ...more });

export const ALOOMA = {
  // 벽돌 하나를 뺀 구멍으로 밖을 보는 아이
  alBrick() {
    const p = new Pixels().paint(FULL, O, { tone: -0.4 }); bricks(p, 0, 0, 96, 66, -0.1, [6, 5]); p.paint(flat(10, 14, 11, 14), INK.far, { tone: 1.3 }).paint(limb(15.5, 14, 0.8, 15.5, 28, 0.8), H, { tone: 0.6 }); p.paint(shape([[61, 31], [70, 31], [46, 84], [18, 84]], { round: 0 }), Y, { tone: 0.5, edge: false }); p.paint(flat(0, 66, 96, 30), D, { tone: -0.2 }); carpet(p, 78, 34, R);
    child(p, 72, 66, 1.25, C, { look: -0.8, back: false, left: [-4, -19], right: [4, -9] }); stool(p, 72, 77, 1.3); aisa(p, 27, 93, 1.9, { look: 0.8, right: [6, -11], left: [-4, -10] }); p.paint(shape([[82, 92], [92, 91], [92, 95.6], [82, 96]], { round: 0.05 }), O, { tone: 1.2 }); return p;
  },
  // 바닥이 갈라진 강과 곳간 열쇠를 쥔 아이사
  alDrought() {
    const p = dusk(); sun(p, 76, 26, 9); ridge(p, SD, 50, 5, 4, 0); p.paint(flat(0, 54, 96, 42), D, { tone: 0.5, detail: (x, y) => (mod(x + Math.sin(y * 0.5) * 3 + mod(y / 7, 2) * 6, 13) === 0 || mod(y + Math.sin(x * 0.4) * 2, 7) === 0 ? -1.6 : 0.2) }); pirogue(p, 62, 66, 0.9); acacia(p, 14, 58, 0.8, -1); p.paint(curve([[40, 74], [58, 71], [74, 74], [58, 77]]), A, { tone: 0.6 }); p.paint(ellipse(57, 73.6, 3.2, 1.3), E, { tone: 1 });
    aisa(p, 26, 94, 1.85, { look: 0.8, right: [6, -13], left: [-3, -10] }); p.paint(limb(37, 71, 0.8, 38, 79, 0.8), G, { tone: 1.2 }).paint(ellipse(37, 69.6, 2, 2), G, { tone: 1.2 }); hero(p, 78, 94, 1.75, { young: true, look: -0.8, left: [-4, -10], right: [4, -10] }); pot(p, 65, 94, 1.5, D); return p;
  },
  // 숲 앞에서 첫 도끼를 드는 젊은 왕과 악사들
  alThrone() {
    const p = day(); p.paint(flat(0, 34, 96, 26), V, { tone: -0.6, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) * 2.2 }); for (const [x, s] of [[8, 1.2], [26, 1], [70, 1], [88, 1.3]]) acacia(p, x, 62, s, 0.1); savanna(p, 60, 0.1); for (const [x, y] of [[36, 70], [52, 68], [61, 72]]) stump(p, x, y, 0.9);
    hero(p, 46, 92, 1.85, { young: true, look: 0.8, right: [8, -18], left: [5, -20] }); axe(p, 57, 63, 1.1); folk(p, 14, 92, 1.45, Y, { on: 'dome', band: O, trim: W, look: 0.8, left: [-5, -18], right: [6, -13] }); djembe(p, 25, 94, 1.3); woodman(p, 80, 94, 1.5, { look: -0.8, right: [5, -9], left: [-5, -9] }); return p;
  },
  // 줄지어 앉은 사람들과 이름을 적는 이맘
  alNames() {
    const p = day(); town(p, 48, [[80, 24, 3], [62, 14, 2]], 0.1); savanna(p, 48, 0.1); for (const [x, y, ink] of [[88, 62, NG], [78, 65, C], [68, 62, NG]]) child(p, x, y, 0.85, ink, { look: -0.8 }); mat(p, 32, 76, 28, 16, O); imam(p, 24, 90, 1.9, { sit: true, look: 0.8, right: [7, -10], left: [-3, -8] }); sheet(p, 38, 82, 11, 9);
    folk(p, 60, 92, 1.75, NG, { beard: E, long: 0.8, look: -0.8, left: [-6, -13], right: [4, -9] }); lady(p, 80, 93, 1.65, NG, C, { look: -0.8, left: [-3, -14], right: [3, -14] }); p.paint(ellipse(79, 71, 4.6, 3.4), C, { tone: 0.8 }).paint(ellipse(77, 69.6, 2, 2), M, { tone: 0.7 }); return p;
  },
  // 총을 보여 주는 튀르크 사람과 찢어진 북
  alGuns() {
    const p = day(); town(p, 52, [[16, 26, 3], [82, 20, 3]], 0.2); savanna(p, 52, 0.2); folk(p, 32, 92, 1.85, R, { skin: T, on: 'turban', band: W, beard: HR, long: 0, look: 0.8, right: [8, -14], left: [3, -11] }); gun(p, 35, 76, 72, 56, 1.4); for (const [x, y, r] of [[76, 53, 4], [81, 50, 5], [87, 47, 6]]) p.paint(ellipse(x, y, r * 1.2, r), W, { tone: 0.6, edge: false }); folk(p, 63, 94, 1.55, O, { on: 'dome', band: O, trim: W, look: -0.8, left: [-3, -20], right: [3, -20] }); hero(p, 85, 94, 1.55, { young: true, look: -0.8, pose: 'fold' }); djembe(p, 13, 95, 1.5); p.paint(limb(9, 80, 0.7, 16, 77, 0.5), B, { tone: 0.3 }); return p;
  },
  // 초승달 아래의 빈 방책과 메우다 만 도랑
  alMoon() {
    const p = starry(); p.paint(ellipse(74, 18, 6, 6), C, { tone: 2 }).paint(ellipse(76.6, 16.6, 5.4, 5.4), N, { tone: 0.3, edge: false }); palisade(p, 58, 22, -0.8, 0, 40); palisade(p, 58, 22, -0.8, 54, 96); savanna(p, 58, -0.9); p.paint(curve([[0, 72], [30, 68], [96, 71], [96, 78], [34, 76], [0, 80]]), B, { tone: 0.3 }); for (const [x, y] of [[40, 74], [46, 73], [52, 74], [58, 73]]) p.paint(limb(x, y + 2, 0.7, x + 5, y - 3, 0.5), INK.bamboo, { tone: 0.2 }); p.paint(limb(76, 84, 1, 70, 68, 0.9), H, { tone: 0.6 }).paint(curve([[74, 83], [79, 82], [80, 90], [75, 91]]), I, { tone: 0.6 });
    hero(p, 27, 94, 1.9, { look: 0.8, right: [4, -9], left: [-4, -9] }); imam(p, 56, 95, 1.6, { look: -0.6, left: [-3, -11], right: [3, -11] }); return p;
  },
  // 구유 같은 통나무배와 나란히 선 큰 배
  alBoats() {
    const p = day(); mosque(p, 78, 40, 0.5, 0.2); savanna(p, 40, 0.2); water(p, 48, 80); glitter(p, 30, 54); barge(p, 56, 62, 1.1); for (const [x, ink] of [[36, O], [46, C], [56, R], [66, O], [76, Y]]) child(p, x, 56, 0.72, ink, { look: 0.4 }); pirogue(p, 16, 74, 0.8); savanna(p, 79, 0.1); woodman(p, 24, 94, 1.6, { look: 0.8, right: [6, -10], left: [-4, -10] }); hero(p, 55, 95, 1.7, { look: -0.7, left: [-7, -14], right: [4, -9] }); aisa(p, 80, 95, 1.6, { look: -0.8, left: [-3, -11], right: [3, -11] }); return p;
  },
  // 쫓겨 온 소년과 죽 두 그릇
  alNephew() {
    const p = room(50, 46, { hang: O }); p.paint(flat(64, 14, 24, 28), INK.far, { tone: 1.2 }); ridge(p, P, 38, 5, 3, 0); p.paint(flat(0, 42, 96, 5), D, { tone: 0.2 }).paint(flat(0, 14, 64, 30), D, { tone: 0.1 }).paint(flat(88, 14, 8, 30), D, { tone: 0.1 }); carpet(p, 72, 36, R); child(p, 66, 90, 1.7, P, { sit: true, on: 'dome', band: P, trim: G, look: -0.8, left: [-6, -11], right: [3, -8] }); hero(p, 27, 90, 1.9, { sit: true, look: 0.8, right: [6, -10], left: [-3, -8] }); for (const x of [43, 53]) p.paint(curve([[x - 5, 88], [x + 5, 88], [x + 3, 93], [x - 3, 93]]), H, { tone: 0.8 }).paint(ellipse(x, 88, 5, 1.5), C, { tone: 1 }); wazir(p, 88, 80, 1.15, { look: -0.8 }); return p;
  },
  // 메디나의 대추밭에 어린 나무를 심는 왕
  alPilgrim() {
    const p = day(); ridge(p, SD, 44, 6, 5, 0.3); p.paint(flat(4, 36, 30, 18), C, { tone: 0.6 }).paint(curve([[14, 54], [14, 45], [19, 41], [24, 45], [24, 54]]), H, { tone: 0.6 }); sands(p, 52); palm(p, 46, 62, 28); palm(p, 84, 66, 34); palm(p, 66, 58, 22, 0); p.paint(curve([[28, 95], [38, 88], [50, 89], [56, 95]]), D, { tone: 0.4 }); for (const [a, b] of [[-6, -9], [-2, -14], [3, -13], [7, -8]]) p.paint(limb(43, 90, 0.8, 43 + a, 90 + b, 0.4), V, { tone: 1 });
    hero(p, 25, 93, 1.8, { sit: true, look: 0.8, right: [7, -9], left: [4, -8] }); umar(p, 73, 94, 1.8, { look: -0.8, left: [-6, -12], right: [4, -9] }); pot(p, 59, 95, 1.3, D); return p;
  },
  // 염소 세 마리가 줄을 선 법정
  alJudge() {
    const p = room(46, 50, { hang: V }); mat(p, 30, 74, 26, 20, N); folk(p, 24, 90, 1.95, W, { sit: true, on: 'turban', band: W, skin: U, beard: E, long: 1, look: 0.8, right: [6, -12], left: [-3, -8] }); book(p, 37, 95, 1.1); goat(p, 51, 94, 1.15, C, -1); goat(p, 67, 91, 1.05, H, -1); goat(p, 82, 94, 1.1, W, -1); farmer(p, 60, 76, 1.1, KN, { look: -0.8, left: [-6, -13] }); farmer(p, 74, 75, 1.1, A, { look: -0.8, right: [5, -13] }); hero(p, 90, 80, 1.15, { look: -0.8, pose: 'fold' }); return p;
  },
  // 큰 나무 아래 멈춘 군대와 느린 길잡이
  alBoys() {
    const p = starry(); moon(p, 78, 20, 7); ridge(p, V, 56, 4, 4, -1); savanna(p, 58, -0.8); p.paint(limb(48, 76, 5, 47, 40, 3.6), H, { tone: -0.4 }); for (const [x, y, r] of [[30, 34, 14], [48, 26, 16], [64, 36, 13], [44, 40, 13]]) p.paint(ellipse(x, y, r, r * 0.66), V, { tone: -0.8, detail: (a, b) => (cloud(a, b, 4, 3) - 0.5) * 1.8 }); for (const [x, y] of [[62, 72], [72, 75], [82, 72], [91, 76]]) mount(p, x, y, 0.6, O, B); for (const [x, y] of [[16, 62], [21, 63], [11, 63]]) hut(p, x, y, 0.36, { tone: -0.6 });
    folk(p, 25, 94, 1.85, N, { on: 'dome', band: N, trim: L, beard: I, long: 0.3, look: -0.8, right: [7, -12], left: [-3, -9] }); p.paint(limb(38, 95, 0.9, 38, 60, 0.8), H, { tone: 0.6 }); hero(p, 63, 95, 1.7, { look: -0.8, left: [-4, -9], right: [4, -9] }); return p;
  },
  // 한가운데 글자만 진한 짧은 편지
  alLetter() {
    const p = room(50, 40, { tone: -0.1, glow: 30, hang: BL }); table(p, 48, 92, 54, 14); p.paint(shape([[30, 82], [66, 81], [70, 90], [26, 91]], { round: 0.03 }), C, { tone: 1 }); for (const [x, y, w, t] of [[33, 83.6, 28, 0.6], [31, 88.6, 32, 0.6]]) p.paint(limb(x, y, 0.4, x + w, y - 0.4, 0.4), N, { tone: t }); p.paint(limb(42, 86.2, 1.2, 55, 85.8, 1.2), B, { tone: 0.1 }); lamp(p, 78, 80, 16);
    hero(p, 24, 78, 1.75, { look: 0.8, right: [6, -11], left: [-4, -9] }); imam(p, 53, 76, 1.5, { look: -0.6, left: [-4, -10], right: [4, -11] }); wazir(p, 86, 74, 1.4, { look: -0.8 }); return p;
  },
  // 이름 모를 무덤들 앞에서 책을 읽는 아침
  alTombs() {
    const p = dusk(); sun(p, 20, 44, 7); ridge(p, SD, 52, 5, 4, 0); sands(p, 54); for (const [x, y, w, h] of [[56, 66, 11, 9], [78, 64, 9, 7], [90, 74, 9, 8], [70, 78, 12, 10]]) mound(p, x, y, w, h); for (const [x, y] of [[56, 57], [78, 57], [70, 68]]) p.paint(limb(x, y, 0.8, x, y - 6, 0.6), H, { tone: 0.7 }); imam(p, 45, 93, 1.7, { sit: true, look: 0.8, left: [-3, -9], right: [5, -9] }); book(p, 53, 90, 1); hero(p, 21, 94, 1.85, { look: 0.8, right: [7, -10], left: [-3, -10] }); pot(p, 36, 77, 0.9, D); for (let k = 0; k < 4; k += 1) p.paint(ellipse(41 + k * 2.4, 74 + k * k * 0.8, 0.8, 1.1), A, { tone: 1.2, edge: false }); return p;
  },
  // 주인이 달아난 집, 죽 냄비와 벽의 키 금
  alHouse() {
    const p = room(40, 52, { tone: -0.1, glow: 28 }); for (const [y, w] of [[58, 5], [52, 5], [45, 6], [37, 6]]) p.paint(limb(76, y, 0.8, 76 + w, y - 0.4, 0.7), B, { tone: 0.4 }); mat(p, 46, 74, 30, 18, BL); fire(p, 44, 88, 0.55); pot(p, 44, 83, 1.6, B); for (const [x, y] of [[33, 92], [55, 93], [63, 89]]) p.paint(ellipse(x, y, 3.8, 1.5), H, { tone: 0.8 }).paint(limb(x + 1, y - 0.4, 0.5, x + 6, y - 3.4, 0.4), INK.bamboo, { tone: 1 }); imam(p, 20, 91, 1.85, { sit: true, look: 0.8, right: [6, -9], left: [-3, -8] }); folk(p, 86, 93, 1.65, C, { on: 'dome', band: W, trim: O, skin: U, look: -0.8, left: [-5, -22], right: [3, -9] }); basket(p, 8, 95, 0.9, F); return p;
  },
  // 가시나무로 두른 진과 바지가 찢긴 도끼꾼
  alFence() {
    const p = dusk(); ridge(p, SD, 48, 5, 7, -0.2); savanna(p, 50, 0); tentsFar(p, [18, 38, 60, 82], 60, 1, C); thorns(p, [[6, 70, 1], [20, 71, 1.1], [34, 70, 1], [48, 71, 1.1], [62, 70, 1], [76, 71, 1.1], [90, 70, 1]]); imam(p, 27, 95, 1.75, { look: 0.8, right: [7, -14], left: [-3, -12] }); sheet(p, 40, 70, 8, 10); hero(p, 52, 95, 1.6, { look: 0.6 }); woodman(p, 80, 95, 1.6, { look: -0.8, left: [-5, -10], right: [5, -10] }); for (const [x, y] of [[77, 90], [83, 88]]) p.paint(shape([[x - 1.6, y - 2], [x + 1.6, y - 1], [x, y + 2.4]], { round: 0 }), M, { tone: 0.6 }); thorns(p, [[93, 96, 0.9]]); return p;
  },
  // 강 건너에서 기다리는 남은 사람들
  alHanno() {
    const p = gloom(); ridge(p, V, 44, 4, 4, -0.7); savanna(p, 46, -0.4); for (const [x, y, ink] of [[70, 60, KN], [79, 58, C], [87, 61, KN]]) child(p, x, y, 0.9, ink, { look: -0.8 }); p.paint(curve([[0, 66], [40, 62], [96, 67], [96, 77], [40, 73], [0, 77]]), A, { tone: 0.1, detail: (x, y) => (mod(y + Math.sin(x * 0.3) * 1.4, 4) === 0 ? 1 : 0) }); folk(p, 60, 92, 1.75, KN, { on: 'turban', band: C, skin: U, beard: I, long: 0.6, look: -0.8, left: [-5, -11], right: [3, -10] }); p.paint(limb(49, 94, 0.9, 50, 64, 0.8), H, { tone: 0.7 }); wazir(p, 24, 93, 1.8, { look: 0.8, right: [8, -12], left: [-3, -9] }); pot(p, 39, 90, 1.1, D); pot(p, 82, 94, 1.6, D); folk(p, 6, 90, 1.5, O, { on: 'turban', band: C, look: 0.8 }); return p;
  },
  // 한 방에 마주 앉은 두 왕과 땅에 그은 한 줄
  alBorder() {
    const p = room(48, 50, { hang: O }); p.paint(flat(36, 14, 24, 30), N, { tone: 0.5 }); for (const [x, y] of [[40, 43], [46, 42], [52, 43], [57, 42]]) child(p, x, y + 1, 0.5, mod(x, 2) ? O : BL); carpet(p, 74, 40, R); hero(p, 23, 90, 1.95, { sit: true, look: 0.8, right: [7, -9], left: [-3, -8] }); folk(p, 74, 90, 1.95, BL, { sit: true, on: 'turban', band: BL, chain: Y, beard: HR, long: 0.4, look: -0.8, left: [-7, -9], right: [3, -8] }); p.paint(shape([[37, 84], [60, 84], [64, 94], [33, 94]], { round: 0.02 }), C, { tone: 0.9 }).paint(limb(50, 84.6, 0.7, 46, 93.6, 0.7), R, { tone: 1.2 }).paint(ellipse(41, 89, 3, 1.8), A, { tone: 1 }); lamp(p, 56, 78, 12); return p;
  },
  // 말 달릴 거리만큼 떨어져 선 두 줄
  alEnvoy() {
    const p = day(); savanna(p, 44, 0.2); for (let k = 0; k < 5; k += 1) { mount(p, 7 + k * 6.4, 56 + k * 2, 0.55, k % 2 ? O : C, k % 2 ? B : H); mount(p, 90 - k * 6.4, 56 + k * 2, 0.55, k % 2 ? V : W, k % 2 ? F : B); } imam(p, 13, 94, 1.55, { look: 0.8 }); hero(p, 33, 95, 1.75, { look: 0.8, right: [7, -14], left: [-3, -10] }); folk(p, 70, 95, 1.75, V, { skin: T, on: 'turban', band: W, chain: Y, beard: HR, long: 0.4, look: -0.8, left: [-7, -14], right: [3, -10] }); saddled(p, 90, 94, 0.95, H, V); return p;
  },
  // 가지 사이가 빈 큰 나무와 주인 없는 잿빛 말
  alTree() {
    const p = gloom(); ridge(p, V, 52, 5, 6, -0.7); savanna(p, 56, -0.4); p.paint(limb(76, 88, 6, 74, 42, 4), H, { tone: -0.1 }).paint(limb(74, 52, 2.6, 56, 34, 1.6), H, { tone: 0 }).paint(limb(74, 46, 2.4, 90, 28, 1.4), H, { tone: 0 }); for (const [x, y, r] of [[52, 28, 13], [70, 20, 17], [88, 24, 13], [62, 36, 9]]) p.paint(ellipse(x, y, r, r * 0.62), V, { tone: -0.4, detail: (a, b) => (cloud(a, b, 4, 3) - 0.5) * 2 }); saddled(p, 47, 82, 1.15, I, O); p.paint(limb(58, 93, 0.9, 62, 86, 0.7), H, { tone: 0.8 }).paint(curve([[61, 87], [68, 83], [71, 88], [67, 86]]), I, { tone: 1 }); woodman(p, 17, 94, 1.75, { look: 0.8, right: [2, -20], left: [-2, -20] }); pike(p, 33, 94, 32, O); return p;
  },
  // 밤 호수의 빛과 할머니와 아이
  alLight() {
    const p = starry(); ridge(p, V, 46, 3, 3, -1.1); water(p, 48, 80, -0.6); p.paint(ellipse(54, 60, 26, 9), INK.dawn, { tone: 0.2, edge: false, detail: (x, y) => 0.9 - Math.hypot(x - 54, (y - 60) * 2.6) / 18 }); for (const [x, y] of [[54, 60], [46, 62], [62, 61], [50, 57], [59, 57], [67, 64], [41, 59]]) p.paint(ellipse(x, y, 1.7, 1.1), Y, { tone: 1.8, edge: false }); savanna(p, 79, -0.8); reeds(p, [[90, 84, 1.1], [82, 81, 0.8], [6, 82, 1]]); lady(p, 26, 94, 1.8, A, A, { sit: true, look: 0.8, right: [6, -11], left: [-3, -8] }); lady(p, 51, 95, 1.35, Y, Y, { look: 0.6, right: [7, -17], left: [-4, -9] }); p.paint(shape([[66, 91], [77, 90], [77, 95], [66, 96]], { round: 0.05 }), O, { tone: 0.6 }); return p;
  },
};
