import { camel, standing } from './beasts.js';
import { INK } from './palette.js';
import { gown, kneeler, person, rider, sleeper } from './people.js';
import { cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flame, glitter, ridge, starry, waves } from './scene-parts.js';
import { day, earth } from './scenes-chandragupta.js';
import { bed } from './scenes-charlemagne.js';
import { field, palm, paving, sun, woods } from './scenes-hellas.js';
import { crowd, table } from './scenes-jeanne.js';
import { chest, sheet, tentsFar, veiled } from './scenes-shapur.js';
import { cushion, daylight, dusk, galley, gloom, turban } from './scenes-suleiman.js';
import { adobe, carpet, dust, goblet, kettledrum, mudWall, paper, pennant, smoke, snowPeaks, stones, tray } from './scenes-timur.js';
import { jarR, lamp, loaf, mosque, oven, river, room, tower } from './scenes-yusuf.js';

// 압드 알무민 편의 장면. 빵 한 장의 나루와 부지의 가게, 이름으로 외우는 줄, 사자와 새, 바꿔 잔 천막은 책에 적힌 이야기에서 가져왔다.
// 빵값 장부와 귀가 하나 달린 항아리는 이야기를 잇는 상징이고, 사람의 생김새와 자리, 방의 모습은 게임용 각색이다. 죽음은 빈자리와 꺼진 불로만 나타냈다.

const O = INK.muwahhid, M = INK.murabit, X = INK.ghomara, P = INK.sanhaja, TN = INK.tunis;
const { umber: U, tan: T, skin: N, pale: F, leather: L, bronze: G, cream: C, snow: W, rome: R, sand: D, silver: E, black: B, steel: S, stone: K, leaf: V, water: A, ginger: Y, iron: I, adobe: J, sea: Q, night: H } = INK;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const lift = (more) => (more.sit ? 6.4 : 0);

// ---- 사람

const tur = (p, x, y, s, ink, cloth, beard, more = {}) => turban(p, x, y, s, ink, { cloth, cap: ink, trim: cloth, beard, lift: lift(more), skin: T, ...more });
const plain = (p, x, y, s, ink, hat, more = {}) => person(p, x, y, s, ink, { skin: T, hat, robe: true, ...more });
// 압드 알무민. 젊을 때는 갈색 옷에 흰 모자, 뒤에는 모랫빛 옷과 흰 두건
const kid = (p, x, y, s, more = {}) => { plain(p, x, y, s, L, B, { skin: F, ...more }); const t = y + lift(more) * s; p.paint(curve([[x - 3.8 * s, t - 22.4 * s], [x - 3 * s, t - 26.4 * s], [x, t - 27.6 * s], [x + 3 * s, t - 26.4 * s], [x + 3.8 * s, t - 22.4 * s], [x, t - 23.6 * s]]), W, { tone: 0.8 }); };
const mu = (p, x, y, s, { old = false, ...more } = {}) => tur(p, x, y, s, O, W, old ? E : B, { skin: F, trim: G, ...more });
const wahid = (p, x, y, s, more = {}) => tur(p, x, y, s, A, C, E, { skin: N, ...more });
const tumart = (p, x, y, s, more = {}) => { plain(p, x, y, s, I, I, { skin: U, ...more }); if (!more.back) p.paint(ellipse(x, y + (-18.4 + lift(more)) * s, 1.9 * s, 1.7 * s), B, { tone: 0.3 }); };
const hafs = (p, x, y, s, more = {}) => tur(p, x, y, s, O, X, B, { trim: X, ...more });
const was = (p, x, y, s, more = {}) => plain(p, x, y, s, Y, O, { skin: U, ...more });
const ziri = (p, x, y, s, more = {}) => plain(p, x, y, s * 1.06, C, W, more);
const titrit = (p, x, y, s, more = {}) => veiled(p, x, y, s, Q, C, { skin: T, ...more });
const fadma = (p, x, y, s, more = {}) => { gown(p, x, y, s, X, B, { skin: T, ...more }); p.paint(limb(x - 3.4 * s, y - 23.4 * s, 0.6 * s, x + 3.4 * s, y - 23.4 * s, 0.6 * s), X, { tone: 1.2 }); };
const child = (p, x, y, s, ink = A, more = {}) => plain(p, x, y, s, ink, B, more);

// ---- 물건

const wheat = (p, list) => { for (const [x, y, h] of list) { p.paint(limb(x, y, 0.4, x + 0.8, y - h, 0.4), D, { tone: 0.4, edge: false }); for (let k = 0; k < 3; k += 1) p.paint(ellipse(x + 0.8 + (k % 2 ? 1 : -1), y - h + k * 1.8, 1, 1.6), INK.yellow, { tone: 0.9 }); } };
// 귀가 하나 달린 항아리
const jarOne = (p, x, y, s) => { p.paint(limb(x + 3.4 * s, y - 10 * s, 0.9 * s, x + 7 * s, y - 8 * s, 0.8 * s), INK.terracotta, { tone: 0.9 }).paint(limb(x + 7 * s, y - 8 * s, 0.8 * s, x + 4.4 * s, y - 5 * s, 0.8 * s), INK.terracotta, { tone: 0.7 }); jarR(p, x, y, s); };
const ledger = (p, x, y, s = 1) => { p.paint(shape([[x - 9 * s, y - 4 * s], [x, y - 2.4 * s], [x + 9 * s, y - 4 * s], [x + 10 * s, y + 3 * s], [x, y + 5 * s], [x - 10 * s, y + 3 * s]], { round: 0.05 }), C, { tone: 0.9 }).paint(limb(x, y - 2.4 * s, 0.6 * s, x, y + 5 * s, 0.6 * s), L, { tone: 0.3 }); for (let k = 0; k < 3; k += 1) p.line(B, 0, x - 8 * s, y + (-1.6 + k * 1.8) * s, x - 2 * s, y + (-0.4 + k * 1.8) * s, 0.5 * s); };
const knife = (p, x, y, s = 1) => p.paint(limb(x - 5 * s, y, 1 * s, x, y - 0.6 * s, 0.9 * s), G, { tone: 0.9 }).paint(curve([[x, y - 1.6 * s], [x + 5 * s, y - 2 * s], [x + 8 * s, y - 0.6 * s], [x + 4 * s, y + 0.6 * s], [x, y + 0.4 * s]]), S, { tone: 1.4 });
const spears = (p, xs, y, h, ink = O) => xs.forEach((x, i) => { p.paint(limb(x, y, 0.5, x, y - h - (i % 2) * 2, 0.4), L, { tone: 0.5 }).paint(shape([[x, y - h - 4.6 - (i % 2) * 2], [x + 1.3, y - h - (i % 2) * 2], [x - 1.3, y - h - (i % 2) * 2]], { round: 0.2 }), S, { tone: 0.9 }); if (i % 3 === 0) p.paint(shape([[x + 0.6, y - h + 2], [x + 8, y - h + 3.4], [x + 0.6, y - h + 7]], { round: 0.1 }), ink, { tone: 0.6 }); });
const ranks = (p, xs, y, s, ink = O, hats = [W, X, L], more = {}) => xs.forEach((x, i) => plain(p, x, y + (i % 2) * 1.4 * s, s, i % 3 === 2 ? L : ink, hats[i % hats.length], more));
const boat = (p, x, y, w, ink = L) => p.paint(curve([[x - w, y - 5], [x - w * 0.6, y - 1], [x + w * 0.6, y - 1], [x + w, y - 6], [x + w * 0.8, y + 5], [x, y + 7], [x - w * 0.8, y + 4]]), ink, { tone: 0.6, detail: (a, b) => (mod(b, 3) === 0 ? -0.9 : 0.2) });
const camp = (p, x, y, s, ink = O, open = true) => { p.paint(curve([[x - 24 * s, y], [x - 20 * s, y - 13 * s], [x - 8 * s, y - 24 * s], [x, y - 29 * s], [x + 8 * s, y - 24 * s], [x + 20 * s, y - 13 * s], [x + 24 * s, y]]), ink, { tone: 0.4, detail: (a) => (mod((a - x) / s, 8) < 1.4 ? -1 : 0.2) }).paint(limb(x, y - 28 * s, 0.7 * s, x, y - 35 * s, 0.6 * s), L, { tone: 0.6 }); if (open) p.paint(curve([[x - 8 * s, y], [x - 3 * s, y - 14 * s], [x, y - 18 * s], [x + 3 * s, y - 14 * s], [x + 8 * s, y]]), B, { tone: 0.4 }); };
const cat = (p, x, y, s, ink = INK.yellow) => { p.paint(ellipse(x, y - 5 * s, 7 * s, 4.4 * s), ink, { tone: 0.4 }).paint(limb(x - 5 * s, y - 4 * s, 1.3 * s, x - 5 * s, y, 1.3 * s), ink, { tone: 0.2 }).paint(limb(x + 4 * s, y - 4 * s, 1.3 * s, x + 4.6 * s, y, 1.3 * s), ink, { tone: 0.4 }).paint(limb(x - 6.6 * s, y - 6 * s, 0.7 * s, x - 12 * s, y - 10 * s, 0.6 * s), ink, { tone: 0.3 }).paint(ellipse(x - 12 * s, y - 10.6 * s, 1.4 * s, 1.4 * s), L, { tone: 0.6 }); p.paint(ellipse(x + 7 * s, y - 9 * s, 5 * s, 5 * s), L, { tone: 0.5 }).paint(ellipse(x + 8 * s, y - 8.6 * s, 3.4 * s, 3.4 * s), ink, { tone: 0.8 }).paint(ellipse(x + 9.6 * s, y - 7.6 * s, 1.4 * s, 1.1 * s), C, { tone: 0.8 }).dot(B, 0, x + 8.4 * s, y - 9.4 * s, 0.9 * s, 0.9 * s).dot(B, 0, x + 10.4 * s, y - 8.4 * s, 0.8 * s, 0.6 * s); };
const bird = (p, x, y, s, ink = V) => p.paint(ellipse(x, y - 3 * s, 2.4 * s, 3.4 * s, -16), ink, { tone: 0.8 }).paint(ellipse(x + 1.4 * s, y - 6.6 * s, 1.9 * s, 1.8 * s), ink, { tone: 1 }).paint(shape([[x + 3 * s, y - 7 * s], [x + 5 * s, y - 6 * s], [x + 3 * s, y - 5.6 * s]], { round: 0.1 }), R, { tone: 0.9 }).paint(limb(x - 1.4 * s, y - 1 * s, 0.8 * s, x - 3 * s, y + 4 * s, 0.5 * s), ink, { tone: 0.3 }).dot(B, 0, x + 1.8 * s, y - 7 * s, 0.7 * s, 0.7 * s);
const cage = (p, x, y, s) => { bird(p, x, y - 1 * s, s); for (let k = -3; k <= 3; k += 1) p.line(G, 3, x + k * 1.8 * s, y, x + k * 1.5 * s, y - 11 * s, 0.4 * s); p.paint(limb(x - 6 * s, y, 0.8 * s, x + 6 * s, y, 0.8 * s), G, { tone: 0.8 }).paint(curve([[x - 5 * s, y - 10.6 * s], [x, y - 15 * s], [x + 5 * s, y - 10.6 * s]]), G, { tone: 0.9 }); };
const blossoms = (p, list, inks = [R, INK.yellow, W]) => list.forEach(([x, y], i) => { p.paint(limb(x, y + 4, 0.4, x, y, 0.4), V, { tone: 0.6, edge: false }); for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + Math.cos(k * 1.26) * 1.4, y + Math.sin(k * 1.26) * 1.2, 1, 0.9), inks[i % inks.length], { tone: 1, edge: false }); });
const orange = (p, x, y, s) => { p.paint(limb(x, y, 1.6 * s, x, y - 12 * s, 1.3 * s), L, { tone: 0.4 }).paint(ellipse(x, y - 19 * s, 11 * s, 10 * s), V, { tone: 0.2, detail: (a, b) => (cloud(a, b, 3, 7) - 0.5) * 2 }); for (const [a, b] of [[-6, -20], [-1, -25], [5, -22], [2, -16], [-4, -14], [7, -16]]) p.paint(ellipse(x + a * s, y + b * s, 1.7 * s, 1.7 * s), Y, { tone: 1.2 }); };
const heap = (p, x, y, w, h, ink) => p.paint(curve([[x - w, y], [x - w * 0.6, y - h * 0.6], [x, y - h], [x + w * 0.6, y - h * 0.6], [x + w, y]]), ink, { tone: 0.6, detail: (a, b) => (noise(Math.floor(a), Math.floor(b), 4) - 0.5) * 1.4 });
const headland = (p) => { p.paint(curve([[28, 48], [34, 40], [46, 37], [60, 37], [72, 40], [78, 48], [60, 50], [44, 50]]), D, { tone: 0 }); p.paint(flat(34, 30, 40, 9), J, { tone: 0.4, detail: (x) => (mod(x, 5) < 1 ? -0.7 : 0.1) }); for (const x of [33, 46, 60, 73]) p.paint(flat(x - 3, 25, 6, 14), J, { tone: 0.7 }); tower(p, 54, 31, 14, 0.7, 0.5); };
const bay = (p, y, tone = 0) => { waves(p, Q, y, tone); glitter(p, 60, y + 3); };

export const MUMIN = {
  // 옹기장이의 마당. 아이는 바닥에 글을 쓰고 있다
  muClay() {
    const p = daylight(); waves(p, Q, 40, 0); earth(p, 48, J, 0.1); adobe(p, 18, 52, 1.1, 0.2); oven(p, 78, 58, 1.1);
    jarR(p, 48, 60, 0.9); jarR(p, 58, 62, 1.1); jarOne(p, 38, 64, 1);
    plain(p, 66, 90, 1.35, L, D, { reach: null, left: [-6, -11], right: [-3, -10] }); jarR(p, 55, 82, 0.9);
    child(p, 28, 92, 1.1, C, { skin: F, right: [6, -10] }); paper(p, 38, 84, 8, 7);
    return p;
  },
  // 별이 가득한 밤, 꿈속의 접시
  muDream() {
    const p = starry(); ridge(p, H, 60, 8, 3, 0.2); earth(p, 62, J, -1);
    for (const [x, y, r] of [[30, 26, 17], [48, 20, 20], [66, 27, 16]]) p.paint(ellipse(x, y, r, r * 0.66), C, { tone: 0.9, edge: false });
    tur(p, 36, 36, 0.62, M, W, B, { sit: true }); kid(p, 60, 36, 0.62, { sit: true }); tray(p, 48, 36, 8); loaf(p, 46, 34, 0.7); loaf(p, 51, 34, 0.7);
    for (const [x, y, r] of [[52, 46, 3], [56, 53, 2], [58, 59, 1.4]]) p.paint(ellipse(x, y, r, r * 0.8), C, { tone: 0.8, edge: false });
    sleeper(p, 60, 82, 7, { skin: F, hat: B }); tur(p, 24, 92, 1.2, L, D, W, { sit: true }); lamp(p, 40, 78);
    return p;
  },
  // 마을 밖 나무 아래의 만남
  muMellala() {
    const p = day(); sun(p, 80, 16, 6); ridge(p, X, 46, 14, 6, 0); field(p, 48, D, 0); woods(p, [[14, 60, 1.5], [88, 54, 0.9]]); stones(p, 34, 78, 14, 5, 3);
    tumart(p, 34, 84, 1.35, { sit: true, right: [6, -13] }); wahid(p, 16, 92, 1.15, { right: [5, -12] }); sheet(p, 23, 80, 6, 7);
    kid(p, 66, 92, 1.4, { left: [-5, -13] }); p.paint(limb(60, 74, 1, 72, 84, 1), D, { tone: 0.6 }).paint(ellipse(73, 85, 4, 3.4), D, { tone: 0.6 });
    return p;
  },
  // 부지의 빵가게와 작은 칼
  muBread() {
    const p = day(); bay(p, 34); paving(p, 44, D, 0); adobe(p, 86, 46, 1); p.paint(flat(4, 18, 50, 40), J, { tone: 0.3 }).paint(shape([[0, 24], [58, 24], [54, 34], [4, 34]], { round: 0.05 }), R, { tone: 0.6, detail: (x) => (mod(x, 10) < 5 ? 1.8 : 0) }).paint(flat(10, 36, 38, 22), B, { tone: 0.6 });
    oven(p, 20, 57, 0.8); plain(p, 34, 74, 1.2, W, W, { right: [7, -13] }); p.paint(flat(6, 62, 46, 6), L, { tone: 0.8 }).paint(flat(8, 68, 42, 14), L, { tone: 0.2, detail: (x) => (mod(x, 7) < 1 ? -1 : 0) });
    for (const [x, y] of [[13, 60], [21, 60], [17, 57.4], [46, 60]]) loaf(p, x, y, 1);
    kid(p, 66, 92, 1.4, { left: [-6, -13] }); knife(p, 56, 72, 0.9); wahid(p, 86, 90, 1.1);
    return p;
  },
  // 살레의 강. 둘은 배에, 하나는 물에
  muFerry() {
    const p = dusk(); sun(p, 22, 22, 6); ridge(p, L, 40, 6, 5, 0); mosque(p, 74, 42, 0.62, { h: 26 }); waves(p, A, 42, 0); glitter(p, 24, 45);
    tumart(p, 42, 68, 1, { sit: true }); wahid(p, 58, 68, 1, { sit: true }); plain(p, 76, 66, 1.15, L, A, { left: [-7, -12], right: [3, -15] }); p.paint(limb(80, 38, 0.8, 66, 76, 0.9), L, { tone: 0.8 }).paint(ellipse(65, 78, 2, 4.4, 20), L, { tone: 0.9 }); boat(p, 60, 68, 28); loaf(p, 50, 60, 0.9);
    p.paint(ellipse(24, 78, 14, 4), A, { tone: 1.4 }); p.paint(limb(24, 78, 2.4, 34, 70, 1.8), F, { tone: 0.6 }).paint(ellipse(23, 73, 5, 5.4), F, { tone: 0.8 }).paint(curve([[18, 73], [18, 67], [23, 65.6], [28, 67], [28, 71], [23, 69]]), B, { tone: 0.6 }).dot(B, 0, 22, 73, 1, 1.4).dot(B, 0, 25.4, 73, 1, 1.4);
    waves(p, A, 86, 0.1);
    return p;
  },
  // 한 줄로 서서 이름을 외치는 병사들
  muNames() {
    const p = daylight(); snowPeaks(p, 44, 5); field(p, 46, X, 0); adobe(p, 12, 48, 0.8); adobe(p, 84, 50, 0.9);
    ranks(p, [18, 32, 46, 60, 74, 88], 74, 1.05, O, [X, L, D, X, W, L]);
    for (const [x, k] of [[18, 0], [32, 1], [46, 2], [60, 3], [74, 4], [88, 5]]) p.paint(ellipse(x, 41 + (k % 2) * 2, 5.4, 3.4), C, { tone: 1 }).paint(shape([[x - 1, 44], [x + 1.6, 44], [x, 48]], { round: 0.1 }), C, { tone: 1 }).line(B, 0, x - 3, 41 + (k % 2) * 2, x + 3, 41 + (k % 2) * 2, 0.6);
    tumart(p, 28, 94, 1.2, { back: true }); kid(p, 70, 95, 1.25, { back: true });
    return p;
  },
  // 돌로 메운 우물과 빈 신발
  muPit() {
    const p = gloom(); ridge(p, H, 44, 18, 6, 0); earth(p, 48, L, -0.8);
    p.paint(ellipse(48, 70, 21, 8), K, { tone: -0.2 }).paint(ellipse(48, 67, 17, 5.6), B, { tone: 0.2 }); stones(p, 48, 70, 15, 12, 5);
    for (const [x, y] of [[20, 80], [27, 83], [72, 82], [79, 79]]) p.paint(ellipse(x, y, 2.6, 1.4), L, { tone: 0.8 });
    kid(p, 80, 94, 1.3, { left: [2, -9], look: -0.6 }); wahid(p, 16, 94, 1.2, { right: [5, -11] }); sheet(p, 23, 82, 7, 8); smoke(p, 48, 40, 0.8, -1);
    return p;
  },
  // 문밖의 저녁상
  muSecret() {
    const p = room({ night: true, window: H }); lamp(p, 26, 26); p.paint(flat(60, 24, 20, 38), L, { tone: 0.3, detail: (x) => (mod(x, 5) < 1 ? -0.9 : 0.1) }).paint(ellipse(77, 44, 1.2, 1.2), G, { tone: 1.2 });
    tray(p, 70, 72, 11); loaf(p, 66, 69, 1); goblet(p, 75, 71, 0.9); jarR(p, 80, 72, 0.6);
    veiled(p, 48, 90, 1.3, H, I, { skin: U, reach: 1 }); kid(p, 20, 92, 1.3, { sit: true });
    return p;
  },
  // 천막 안의 사자와 말하는 새
  muLion() {
    const p = daylight(); snowPeaks(p, 40, 8); field(p, 44, X, 0); camp(p, 48, 62, 1.5, O, true); cage(p, 72, 46, 1.2);
    plain(p, 12, 66, 0.9, L, X, { right: [6, -20] }); plain(p, 24, 62, 0.8, D, W, { left: [-6, -20] }); plain(p, 88, 70, 0.9, X, D, { right: [5, -21] });
    cat(p, 30, 88, 1.35); mu(p, 60, 93, 1.4, { left: [-6, -14] }); ziri(p, 82, 94, 1.15, { left: [-3, -19] });
    return p;
  },
  // 산기슭에 줄을 맞춘 군대와 치지 않은 북
  muFoothill() {
    const p = daylight(); snowPeaks(p, 42, 3); field(p, 44, D, 0); spears(p, [10, 18, 26, 34, 62, 70, 78, 86], 62, 22); ranks(p, [10, 18, 26, 34, 62, 70, 78, 86], 64, 0.72); dust(p, [[46, 48, 5], [54, 47, 4]], 0.4);
    kettledrum(p, 32, 92, 1.7); was(p, 32, 80, 1.2, { left: [-6, -19], right: [6, -19] }); p.paint(limb(24, 58, 0.8, 27, 66, 0.8), L, { tone: 0.8 }).paint(limb(40, 58, 0.8, 37, 66, 0.8), L, { tone: 0.8 });
    kettledrum(p, 32, 94, 1.8); mu(p, 68, 94, 1.4, { left: [-6, -16] });
    return p;
  },
  // 눈 내리는 밤, 천막을 태우는 불
  muWinter() {
    const p = gloom(); ridge(p, X, 44, 18, 3, -1); field(p, 46, W, -0.4); tentsFar(p, [14, 82], 54, 0.8, O); woods(p, [[92, 60, 1], [4, 62, 1]], 1);
    fire(p, 48, 78, 1.3); p.paint(curve([[34, 80], [40, 72], [48, 75], [56, 71], [62, 80]]), O, { tone: -0.2 });
    mu(p, 24, 92, 1.25, { sit: true }); titrit(p, 72, 92, 1.2); ziri(p, 88, 84, 0.95, { sit: true });
    for (let k = 0; k < 26; k += 1) p.paint(ellipse(noise(k, 1, 7) * 96, noise(k, 2, 7) * 92, 0.8, 0.8), W, { tone: 1.6, edge: false });
    return p;
  },
  // 넘어온 장군들에게 빵을 내민다
  muMasufa() {
    const p = dusk(); ridge(p, X, 44, 16, 4, -0.4); field(p, 46, D, -0.4); camp(p, 18, 60, 0.8); standing(p, 80, 62, 0.8, L, { saddle: M }); pennant(p, 64, 62, 26, M);
    mu(p, 30, 92, 1.35, { right: [7, -13] }); tur(p, 58, 92, 1.3, M, O, B, { skin: U, left: [-6, -13] }); loaf(p, 44, 74, 1.2); tur(p, 80, 93, 1.2, D, W, E, { skin: U });
    return p;
  },
  // 비어 있는 거리와 흩어진 약초
  muTagrart() {
    const p = gloom(); p.paint(flat(0, 40, 96, 8), H, { tone: 0 }); mudWall(p, 52, 16, { tone: -0.8 }); paving(p, 52, K, -1); adobe(p, 14, 60, 1.2, -0.8); adobe(p, 84, 60, 1.2, -0.9); smoke(p, 30, 38, 1, -1.2); smoke(p, 70, 36, 1.2, -1.2);
    for (const [x, y] of [[36, 66], [42, 70], [58, 67], [64, 71], [50, 64]]) p.paint(ellipse(x, y, 2.4, 1.3), L, { tone: 0.6 });
    titrit(p, 34, 93, 1.3); p.paint(limb(42, 82, 0.8, 48, 86, 0.8), V, { tone: 0.6 }).paint(ellipse(49, 86, 2, 1.4), V, { tone: 0.8 }); mu(p, 72, 94, 1.3, { back: true });
    return p;
  },
  // 빈 옥좌와 바닥에 떨어진 작은 두건
  muBoy() {
    const p = room({ night: true }); lamp(p, 22, 28); lamp(p, 74, 28); p.paint(flat(38, 40, 20, 24), M, { tone: 0.2 }).paint(curve([[36, 42], [38, 28], [48, 22], [58, 28], [60, 42]]), G, { tone: 0.5 }).paint(flat(35, 54, 26, 5), M, { tone: 0.8 }).paint(flat(36, 59, 24, 8), G, { tone: 0.1 });
    p.paint(ellipse(48, 78, 6, 3), W, { tone: 0.9, detail: (x) => (mod(x, 3) === 0 ? -0.8 : 0.2) }).paint(ellipse(49, 76.6, 1.4, 1.4), G, { tone: 1.2 });
    mu(p, 20, 94, 1.35, { look: -0.8 }); wahid(p, 78, 94, 1.25, { left: [-5, -11] }); sheet(p, 70, 82, 7, 8);
    return p;
  },
  // 활을 멘 병사가 편지를 쓴다
  muLetter() {
    const p = room({ window: A }); carpet(p, 62, 36, R); table(p, 48, 72, 18); sheet(p, 44, 70, 13, 7); lamp(p, 80, 26); knife(p, 58, 71, 0.8);
    tur(p, 48, 72, 1.15, Q, W, B, { skin: N, right: [3, -11] }); table(p, 48, 74, 18); sheet(p, 44, 74, 13, 6); knife(p, 58, 74, 0.8); p.paint(curve([[70, 44], [77, 56], [77, 70], [70, 82], [74, 70], [74, 56]]), L, { tone: 0.8 }).line(C, 4, 70, 44, 70, 82, 0.5);
    hafs(p, 18, 94, 1.35, { right: [6, -14] }); mu(p, 84, 94, 1.25, { left: [-5, -13] });
    return p;
  },
  // 꽃 핀 정원 너머로 군대가 지나간다
  muGarden() {
    const p = day(); snowPeaks(p, 36, 6); spears(p, [6, 14, 22, 30, 38, 46, 54, 62, 70, 78, 86], 48, 14); ranks(p, [6, 14, 22, 30, 38, 46, 54, 62, 70, 78, 86], 50, 0.5); mudWall(p, 56, 7, { tone: 0.2, towers: [] }); field(p, 56, V, 0.1);
    orange(p, 14, 74, 1.05); orange(p, 84, 72, 0.95); river(p, 78, 6, 1); blossoms(p, [[28, 74], [36, 88], [50, 90], [64, 74], [74, 88], [8, 90], [92, 90]]); bird(p, 24, 56, 0.8, R);
    mu(p, 40, 92, 1.3, { right: [6, -21] }); tur(p, 62, 92, 1.25, Q, W, B, { skin: N });
    return p;
  },
  // 부지의 가게. 아이가 장부를 들여다본다
  muShop() {
    const p = day(); bay(p, 34); paving(p, 44, D, 0); p.paint(flat(4, 16, 46, 42), J, { tone: 0.3 }).paint(shape([[0, 24], [54, 24], [50, 34], [4, 34]], { round: 0.05 }), A, { tone: 0.6, detail: (x) => (mod(x, 10) < 5 ? 1.6 : 0) }).paint(flat(10, 36, 34, 22), B, { tone: 0.6 }); oven(p, 20, 57, 0.8);
    p.paint(flat(6, 62, 42, 6), L, { tone: 0.8 }).paint(flat(8, 68, 38, 14), L, { tone: 0.2, detail: (x) => (mod(x, 7) < 1 ? -1 : 0) }); for (const [x, y] of [[12, 60], [20, 60], [16, 57.4], [42, 60]]) loaf(p, x, y, 1);
    standing(p, 82, 60, 0.85, W, { saddle: O }); child(p, 34, 90, 1.05, A, { right: [6, -14] }); mu(p, 58, 93, 1.35, { left: [-6, -12] }); loaf(p, 47, 78, 1.2); wahid(p, 82, 94, 1.15, { left: [-4, -11] }); ledger(p, 76, 84, 0.6);
    return p;
  },
  // 난쟁이 종려 덤불 옆의 기도
  muPalm() {
    const p = dusk(); sun(p, 70, 28, 6); ridge(p, L, 44, 8, 7, -0.4); field(p, 46, D, -0.3); tentsFar(p, [12, 28], 54, 0.7, O);
    for (const [x, y, s] of [[76, 74, 1], [88, 84, 1.1], [64, 66, 0.8]]) for (let k = 0; k < 7; k += 1) { const a = Math.PI * (0.1 + k * 0.133); p.paint(limb(x, y, 1.1 * s, x + Math.cos(a) * 11 * s, y - Math.sin(a) * 12 * s, 0.4), V, { tone: 0.2 + (k % 2) * 0.6 }); }
    carpet(p, 78, 17, R, 38); kneeler(p, 38, 88, 1.25, O, { hat: W, skin: F }); wahid(p, 14, 92, 1.15); ledger(p, 20, 80, 0.5);
    return p;
  },
  // 북과 깃발, 할머니와 항아리
  muMother() {
    const p = daylight(); waves(p, Q, 40, 0.2); earth(p, 48, J, 0.2); adobe(p, 84, 54, 1.1, 0.2); oven(p, 66, 56, 0.7, false); spears(p, [6, 13, 20, 27, 34], 60, 26); ranks(p, [6, 13, 20, 27, 34], 62, 0.66); kettledrum(p, 14, 74, 1); kettledrum(p, 30, 76, 1);
    was(p, 14, 94, 1.1, { left: [-5, -18], right: [5, -18] }); mu(p, 46, 93, 1.35, { right: [5, -13] }); veiled(p, 74, 92, 1.2, R, D, { skin: T, reach: 1 }); jarOne(p, 60, 86, 1.1);
    return p;
  },
  // 식구를 데리러 온 족장과 아이들
  muSons() {
    const p = day(); snowPeaks(p, 38, 4); mudWall(p, 48, 12, { tone: 0.3 }); earth(p, 48, D, 0.1); camel(p, 80, 66, 0.85, { load: R }); palm(p, 10, 62, 1);
    tur(p, 76, 93, 1.3, C, R, E, { left: [-6, -12] }); child(p, 58, 90, 0.85, Y, { right: [6, -14] }); child(p, 48, 92, 0.75, A); veiled(p, 34, 90, 1.1, TN, W, { skin: T }); mu(p, 14, 94, 1.3, { old: true, right: [6, -13] });
    return p;
  },
  // 횃불 아래 갈라선 사람들
  muBrothers() {
    const p = gloom(); mudWall(p, 54, 22, { tone: -0.6 }); paving(p, 54, K, -0.8); p.paint(curve([[40, 54], [40, 38], [48, 30], [56, 38], [56, 54]]), B, { tone: 0.2 }); for (const x of [30, 66]) { p.paint(limb(x, 54, 0.7, x, 42, 0.7), L, { tone: 0.6 }); flame(p, x, 41, 0.5); }
    tur(p, 66, 92, 1.3, I, I, B, { skin: U, left: [-7, -15] }); tur(p, 86, 92, 1.2, L, I, B, { skin: U }); mu(p, 24, 94, 1.4, { old: true, back: false, look: 0.8 });
    p.paint(curve([[44, 96], [47, 84], [45, 74], [48, 62], [49, 62], [47.4, 74], [50, 84], [48, 96]]), B, { tone: -0.2 });
    return p;
  },
  // 돌려준 작은 칼
  muVizier() {
    const p = room({ night: true, window: H }); lamp(p, 48, 26); table(p, 48, 66, 16); knife(p, 48, 64, 1.5); sheet(p, 38, 64, 8, 5);
    mu(p, 20, 93, 1.4, { old: true, sit: true }); tur(p, 76, 93, 1.35, Q, W, B, { skin: N, left: [2, -9] }); p.paint(limb(70, 78, 0.9, 82, 78, 0.9), I, { tone: 0.8 });
    return p;
  },
  // 밀밭 사이로 한 줄로 걷는 군대
  muWheat() {
    const p = day(); sun(p, 14, 14, 6); ridge(p, X, 40, 10, 8, 0.2); field(p, 42, INK.yellow, 0); p.paint(curve([[45, 42], [51, 42], [58, 60], [62, 78], [72, 100], [28, 100], [38, 78], [43, 60]]), D, { tone: 0.6 });
    for (const [x, y, s] of [[47, 48, 0.3], [51, 50, 0.32], [46, 56, 0.42], [53, 58, 0.44], [46, 68, 0.56], [55, 70, 0.58]]) plain(p, x, y, s, O, W); spears(p, [49, 57], 62, 14);
    for (let k = 0; k < 40; k += 1) { const x = noise(k, 3, 2) * 96, y = 56 + noise(k, 4, 2) * 38; if (Math.abs(x - 50) > 10 + (y - 50) * 0.36) wheat(p, [[x, y, 9]]); }
    mu(p, 40, 95, 1.15, { old: true, left: [-5, -12] }); ziri(p, 60, 95, 1.05, { right: [4, -19] }); heap(p, 86, 92, 10, 9, L); fadma(p, 14, 92, 1.1, { reach: null });
    return p;
  },
  // 배에서 바라보는 마흐디야
  muHasan() {
    const p = daylight(); waves(p, Q, 44, 0.1); headland(p); waves(p, Q, 50, 0); glitter(p, 24, 56); galley(p, 14, 60, 0.5, { ink: O });
    mu(p, 34, 84, 1.2, { old: true, right: [6, -15] }); tur(p, 62, 84, 1.2, TN, C, E, { left: [-4, -11] }); p.paint(ellipse(54, 71, 3, 1.4), R, { tone: 0.9 }); boat(p, 48, 84, 44);
    waves(p, Q, 92, 0);
    return p;
  },
  // 바꿔 잔 천막의 새벽
  muTent() {
    const p = dusk(); ridge(p, H, 46, 12, 5, 0); earth(p, 50, D, -0.7); camp(p, 60, 72, 1.2, O, true); lamp(p, 60, 56); camel(p, 16, 62, 0.7, { load: null });
    mu(p, 30, 94, 1.35, { old: true, look: 0.8 }); wahid(p, 82, 94, 1.15, { left: [2, -9] }); p.paint(ellipse(57, 78, 3, 1.4), L, { tone: 0.8 }).paint(ellipse(64, 78.6, 3, 1.4), L, { tone: 0.8 });
    return p;
  },
  // 지브롤터 바위와 짓고 있는 도시
  muRock() {
    const p = day(); p.paint(curve([[30, 48], [36, 30], [46, 14], [54, 8], [66, 20], [78, 34], [96, 40], [96, 50], [30, 50]]), K, { tone: 0.4, detail: (x, y) => (cloud(x * 1.2, y, 5, 4) - 0.5) * 2 }); waves(p, Q, 46, 0.1); mudWall(p, 54, 9, { tone: 0.5, from: 40, towers: [46, 62, 78, 92], ink: D }); earth(p, 54, D, 0.1); galley(p, 14, 52, 0.55, { ink: O });
    stones(p, 70, 74, 12, 6, 4); mu(p, 24, 94, 1.3, { old: true, right: [6, -15] }); tur(p, 46, 94, 1.2, O, W, Y, { skin: F }); plain(p, 74, 93, 1.2, D, W, { skin: N, left: [-6, -13], right: [5, -11] }); for (const [x, y] of [[88, 80], [91, 88]]) sheet(p, x, y, 6, 7);
    return p;
  },
  // 강을 건너는 끝없는 군대를 바라보며
  muRiver() {
    const p = dusk(); sun(p, 76, 24, 7); ridge(p, L, 42, 6, 6, 0); mosque(p, 20, 44, 0.55, { h: 24 }); field(p, 44, D, -0.2); spears(p, [34, 41, 48, 55, 62, 69, 76, 83, 90], 52, 10); ranks(p, [34, 41, 48, 55, 62, 69, 76, 83, 90], 54, 0.42); river(p, 58, 13, 1); boat(p, 70, 64, 12); boat(p, 40, 63, 9); field(p, 74, D, 0);
    mu(p, 34, 94, 1.3, { old: true, sit: true }); tur(p, 60, 94, 1.2, O, W, Y, { skin: F, left: [-5, -12] }); plain(p, 84, 93, 1.1, L, A, { left: [4, -13] }); p.paint(limb(92, 92, 0.8, 90, 56, 0.8), L, { tone: 0.8 }).paint(ellipse(90, 54, 2, 5), L, { tone: 1 }); wahid(p, 12, 93, 1.1); loaf(p, 47, 88, 1.1);
    return p;
  },
  // 말 탄 고향 사람들과 항아리를 안은 할머니
  muKoumiya() {
    const p = daylight(); snowPeaks(p, 40, 9); earth(p, 46, D, 0.1); dust(p, [[20, 56, 8], [50, 55, 9], [80, 57, 8]], 0.4); for (const [x, y, s] of [[14, 60, 0.7], [36, 58, 0.66], [58, 60, 0.7], [82, 59, 0.7]]) rider(p, x, y, s, O, INK.horse, { hat: W, skin: T, run: false });
    hafs(p, 18, 94, 1.3, { right: [6, -15] }); mu(p, 48, 94, 1.35, { old: true, right: [5, -13] }); veiled(p, 76, 93, 1.15, R, D, { skin: T, reach: 1 }); jarOne(p, 63, 84, 1);
    return p;
  },
  // 살레의 진영, 병상 곁의 두 아들
  muHeir() {
    const p = room({ night: true, window: INK.dawn }); lamp(p, 78, 26); bed(p, 22, 70, 50, O); sleeper(p, 34, 66, 7, { skin: F, hat: W, beard: E }); p.paint(curve([[40, 78], [42, 66], [70, 66], [73, 78]]), O, { tone: 0.4 });
    tur(p, 18, 95, 1.25, R, D, B, { skin: F, look: -0.8 }); tur(p, 78, 95, 1.25, O, W, Y, { skin: F, left: [-5, -12] }); sheet(p, 68, 84, 7, 8);
    return p;
  },
  // 산속의 두 무덤과 펼친 장부
  muLast() {
    const p = dusk(); snowPeaks(p, 42, 5); field(p, 46, X, -0.4); mosque(p, 74, 56, 0.8, { h: 24 }); for (const x of [18, 38]) p.paint(curve([[x - 8, 62], [x - 6, 55], [x, 52], [x + 6, 55], [x + 8, 62]]), D, { tone: 0.5 }).paint(flat(x - 1.4, 45, 2.8, 9), K, { tone: 0.8 });
    tur(p, 24, 94, 1.25, O, W, Y, { skin: F, right: [5, -12] }); wahid(p, 74, 94, 1.25, { left: [-5, -12] }); ledger(p, 49, 80, 1.5); knife(p, 48, 91, 1.2); jarOne(p, 90, 92, 0.8);
    return p;
  },
};
