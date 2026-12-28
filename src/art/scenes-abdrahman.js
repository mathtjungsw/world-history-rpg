import { standing } from './beasts.js';
import { INK } from './palette.js';
import { person, rider } from './people.js';
import { Pixels, SIZE, FULL, cloud, curve, ellipse, flat, limb, shape } from './pixels.js';
import { fire, flame, glitter, ridge, starry, waves } from './scene-parts.js';
import { field, palm, sun, woods } from './scenes-hellas.js';
import { barge } from './scenes-jeanne.js';
import { chest, seat, sheet, table, tentsFar, veiled } from './scenes-shapur.js';
import { bristle, cushion, daylight, dusk, gloom, turban } from './scenes-suleiman.js';
import { adobe, carpet, goblet, khud, mudWall, pennant, smoke, snowPeaks, stones, tray } from './scenes-timur.js';
import { horseshoes, jarR, lamp, mosque, oven, river, room } from './scenes-yusuf.js';

// 압드 알라흐만 1세 편의 장면. 강을 헤엄친 형제, 창에 맨 터번, 콩만 먹은 진영, 좁은 옷과 바구니, 학과 천막은 옛 책의 말에서 떠올렸다.
// 눈을 닦던 검은 천은 이야기를 잇는 상징이다. 사람의 얼굴과 자리, 방의 모습은 게임용 각색이고, 죽은 사람과 잘린 머리, 볼모의 죽음은 그리지 않았다.

const M = INK.umayyad, F = INK.fihr, Z = INK.yaman, K = INK.abbasid, N = INK.ansar, T = INK.tan, U = INK.umber;
const L = INK.leather, G = INK.bronze, C = INK.cream, W = INK.snow, R = INK.rome, D = INK.sand, E = INK.silver, B = INK.black, S = INK.steel, O = INK.stone, V = INK.leaf, A = INK.water, Y = INK.ginger, I = INK.iron, J = INK.adobe, P = INK.sea, H = INK.hide;
const spot = (p, x, y, r, ink, tone = 0.8) => p.paint(ellipse(x, y, r, r), ink, { tone });

// ---- 사람

const man = (ink, cloth, cap, beard = B, base = {}) => (p, x, y, s, more = {}) => turban(p, x, y, s, ink, { cloth, cap, trim: G, beard, lift: more.sit ? 6.4 : 0, skin: INK.skin, ...base, ...more });
// 압드 알라흐만: 흰옷과 흰 터번, 관자놀이로 내려온 두 갈래 머리
const amir = (hair) => (p, x, y, s, more = {}) => {
  man(W, W, V, hair)(p, x, y, s, more); if (more.back) return;
  const v = y + (more.sit ? 6.4 : 0) * s; for (const d of [-1, 1]) p.paint(limb(x + d * 4 * s, v - 22 * s, 0.9 * s, x + d * 4.6 * s, v - 15.6 * s, 0.7 * s), hair, { tone: 0.8 });
};
const ab = amir(L), oldAb = amir(E);
const lad = (p, x, y, s, more = {}) => person(p, x, y, s, C, { skin: INK.skin, hat: L, robe: true, ...more });
const badr = (p, x, y, s, more = {}) => { person(p, x, y, s, A, { skin: INK.pale, hat: Y, robe: true, ...more }); if (!more.back) { bristle(p, x, y + (more.sit ? 6.4 : 0) * s, s, Y, 0.6); p.paint(curve([[x - 4 * s, y + ((more.sit ? 6.4 : 0) - 22.4) * s], [x, y + ((more.sit ? 6.4 : 0) - 26.4) * s], [x + 4 * s, y + ((more.sit ? 6.4 : 0) - 22.4) * s]]), L, { tone: 0.8 }); } };
const ubayd = man(I, V, G, E), khalid = man(P, W, P, E), tammam = man(Y, Y, G), marwani = man(M, M, R, W), sabbah = man(Z, Z, G, E, { skin: T }), bazi = man(I, B, S, B, { skin: U });
const qaqaa = man(L, C, R, B, { skin: T });
const wadi = man(H, D, D, E, { skin: T, trim: D }), yunus = man(V, V, L, L), hisham = man(W, M, G, E), maslama = man(M, Y, G, W);
const lubna = (p, x, y, s, more = {}) => veiled(p, x, y, s, Y, C, { skin: T, ...more });
const umm = (p, x, y, s, more = {}) => veiled(p, x, y, s, F, B, { skin: INK.skin, ...more });
const sumayl = man(F, B, F, E, { skin: T }), yusufF = man(F, F, G, W), son = man(M, M, V, L), hishamS = man(P, W, P, B);
const armed = (p, x, y, s, ink, more = {}) => { person(p, x, y, s, ink, { spear: true, skin: INK.skin, hat: S, ...more }); if (!more.back) khud(p, x, y, s, { band: ink }); };
const row = (p, xs, y, s, ink, more) => xs.forEach((x, i) => armed(p, x, y + (i % 2) * 2 * s, s, ink, more));
const farRow = (p, from, to, y, s, ink, hat = S) => { for (let x = from; x < to; x += 5.6) { person(p, x, y + (Math.floor(x) % 2), s, ink, { hat, skin: T, robe: true }); p.paint(limb(x + 2.4, y - 26 * s, 0.4, x + 2.4, y, 0.4), L, { tone: 0.6 }); } };

// ---- 물건과 동물

// 눈을 닦던 천. fade가 커질수록 검은 물이 빠진다.
const rag = (p, x, y, s, fade = 0) => p.paint(curve([[x - 7 * s, y - 2 * s], [x - 2 * s, y - 4 * s], [x + 4 * s, y - 3 * s], [x + 7 * s, y], [x + 5 * s, y + 5 * s], [x, y + 3 * s], [x - 5 * s, y + 6 * s], [x - 6 * s, y + 2 * s]]), [B, I, E, C][fade], { tone: 0.8, detail: (a, b) => (Math.floor((a + b) / s * 0.6 + 60) % 3 === 0 ? -0.9 : 0.3) });
// 창에 맨 터번
const turbanFlag = (p, x, y, h, s = 1, cloth = V, inner = C) => {
  p.paint(limb(x, y, 0.8 * s, x, y - h, 0.7 * s), L, { tone: 0.7 }).paint(shape([[x, y - h - 5 * s], [x + 1.7 * s, y - h - 1 * s], [x, y - h + 1 * s], [x - 1.7 * s, y - h - 1 * s]], { round: 0.6 }), S, { tone: 0.9 });
  p.paint(curve([[x + 1 * s, y - h + 9 * s], [x + 10 * s, y - h + 9 * s], [x + 15 * s, y - h + 17 * s], [x + 12 * s, y - h + 25 * s], [x + 7 * s, y - h + 18 * s], [x, y - h + 15 * s]]), cloth, { tone: 0.3, detail: (a) => (Math.floor(a / s) % 3 === 0 ? -0.8 : 0.2) });
  if (inner) p.paint(curve([[x - 1 * s, y - h + 13 * s], [x + 4 * s, y - h + 14 * s], [x + 5 * s, y - h + 21 * s], [x + 2 * s, y - h + 19 * s]]), inner, { tone: 0.8 });
  p.paint(curve([[x - 4 * s, y - h + 6 * s], [x - 3 * s, y - h + 3 * s], [x + 4 * s, y - h + 3 * s], [x + 6 * s, y - h + 8 * s], [x + 4 * s, y - h + 14 * s], [x - 4 * s, y - h + 13 * s]]), cloth, { tone: 0.8, detail: (a, b) => (Math.floor((b + a * 0.4) / s + 60) % 3 === 0 ? -0.9 : 0.2) });
};
// 늙어서 하얗게 된 노새
const mule = (p, x, y, s, { side = 1, saddle = true } = {}) => {
  standing(p, x, y, s, E, { tone: 0.8, saddle: saddle ? R : null, mane: I });
  for (const [dx, t] of [[10.4, 0.4], [12.6, 0.9]]) p.paint(curve([[x + (dx - 1) * s, y - 20.4 * s], [x + (dx - 1.8) * s, y - 24.6 * s], [x + (dx + 0.2) * s, y - 27 * s], [x + (dx + 1.6) * s, y - 24 * s], [x + (dx + 1) * s, y - 20.4 * s]]), E, { tone: t });
};
const crane = (p, x, y, s, side = 1) => {
  for (const d of [-1, 1]) p.line(I, 1, x + d * 1.4 * s, y - 9 * s, x + d * 1.4 * s, y, 0.8 * s);
  p.paint(curve([[x - side * 9 * s, y - 9 * s], [x - side * 4 * s, y - 15 * s], [x + side * 4 * s, y - 14 * s], [x + side * 5 * s, y - 10 * s], [x, y - 7.6 * s]]), E, { tone: 0.8 }).paint(curve([[x - side * 11 * s, y - 6 * s], [x - side * 7 * s, y - 12 * s], [x - side * 3 * s, y - 10 * s]]), I, { tone: 0.4 });
  p.paint(limb(x + side * 3.6 * s, y - 13 * s, 1.5 * s, x + side * 7 * s, y - 20 * s, 0.9 * s), E, { tone: 1 }).paint(limb(x + side * 7 * s, y - 20 * s, 0.9 * s, x + side * 6 * s, y - 25 * s, 0.9 * s), E, { tone: 1 }).paint(ellipse(x + side * 6.6 * s, y - 25.6 * s, 1.7 * s, 1.4 * s), E, { tone: 1 }).paint(ellipse(x + side * 6 * s, y - 26.8 * s, 1.1 * s, 0.6 * s), R, { tone: 0.9 });
  p.paint(limb(x + side * 8 * s, y - 25.6 * s, 0.5 * s, x + side * 11.6 * s, y - 25 * s, 0.25 * s), G, { tone: 0.8 });
};
const flying = (p, list) => { for (const [x, y, s] of list) { p.paint(curve([[x - 8 * s, y - 4 * s], [x - 2 * s, y - 1.6 * s], [x + 2 * s, y - 1.6 * s], [x + 8 * s, y - 5 * s], [x + 3 * s, y + 1 * s], [x - 3 * s, y + 1 * s]]), E, { tone: 0.8 }).paint(limb(x + 2 * s, y, 0.6 * s, x + 7 * s, y + 1 * s, 0.4 * s), E, { tone: 1 }).line(I, 0, x - 3 * s, y, x - 8 * s, y + 2 * s, 0.7 * s); } };
const pomTree = (p, x, y, s, fruit = 6) => {
  p.paint(limb(x, y, 1.8 * s, x + 1 * s, y - 14 * s, 1.2 * s), L, { tone: 0.4 }).paint(curve([[x - 13 * s, y - 16 * s], [x - 11 * s, y - 27 * s], [x, y - 33 * s], [x + 12 * s, y - 27 * s], [x + 13 * s, y - 16 * s], [x, y - 10 * s]]), V, { tone: 0, detail: (a, b) => (cloud(a, b, 3.4, 7) - 0.5) * 3 });
  for (let k = 0; k < fruit; k += 1) { const [u, v] = [[-7, 18], [4, 16], [0, 24], [8, 23], [-5, 27], [-1, 14], [5, 29], [-9, 23]][k % 8], a = x + u * s, b = y - v * s; spot(p, a, b, 1.9 * s, R, 0.9); p.paint(flat(a - 0.7 * s, b - 2.8 * s, 1.4 * s, 1.2 * s), G, { tone: 0.6 }); }
};
const pom = (p, x, y, s) => { p.paint(ellipse(x, y, 3 * s, 3 * s), R, { tone: 0.9 }).paint(shape([[x - 1.4 * s, y - 2.6 * s], [x - 1.8 * s, y - 4.8 * s], [x, y - 3.8 * s], [x + 1.8 * s, y - 4.8 * s], [x + 1.4 * s, y - 2.6 * s]], { round: 0.1 }), G, { tone: 0.8 }); };
const water = (p, y, tone = 0) => { waves(p, A, y, tone); };
const town = (p, y, tone = 0) => { mudWall(p, y, 12, { tone, towers: [10, 34, 62, 88] }); };
const beans = (p, x, y, s) => { p.paint(curve([[x - 8 * s, y - 4 * s], [x - 5 * s, y], [x + 5 * s, y], [x + 8 * s, y - 4 * s]]), L, { tone: 0.8 }); for (const [a, b] of [[-5, -4.6], [-2, -5.6], [1, -5], [4, -5.4], [-0.4, -7]]) spot(p, x + a * s, y + b * s, 1.6 * s, V, 1); };
const coins = (p, x, y, s, n = 8) => { for (let k = 0; k < n; k += 1) p.paint(ellipse(x + ((k * 5) % 11 - 5) * s, y - ((k * 3) % 5) * 0.7 * s, 1.7 * s, 1 * s), G, { tone: 1 + (k % 3) * 0.3 }); };
const sack = (p, x, y, s) => p.paint(curve([[x - 9 * s, y], [x - 10 * s, y - 8 * s], [x - 4 * s, y - 15 * s], [x + 3 * s, y - 15 * s], [x + 10 * s, y - 8 * s], [x + 9 * s, y]]), L, { tone: 0.6, detail: (a, b) => (cloud(a, b, 4, 3) - 0.5) * 1.6 }).paint(curve([[x - 4 * s, y - 15 * s], [x - 5 * s, y - 20 * s], [x, y - 17.6 * s], [x + 5 * s, y - 20 * s], [x + 3 * s, y - 15 * s]]), L, { tone: 0.8 }).paint(limb(x - 4 * s, y - 15 * s, 0.9 * s, x + 3.4 * s, y - 15 * s, 0.9 * s), D, { tone: 1 });
const basket = (p, x, y, s) => p.paint(curve([[x - 8 * s, y - 10 * s], [x - 6 * s, y], [x + 6 * s, y], [x + 8 * s, y - 10 * s]]), D, { tone: 0.4, detail: (a, b) => ((Math.floor(a / s * 0.7 + 60) + Math.floor(b / s * 0.7 + 60)) % 2 ? -1 : 0.4) }).paint(limb(x - 8 * s, y - 10 * s, 1.1 * s, x + 8 * s, y - 10 * s, 1.1 * s), L, { tone: 0.8 });
const rain = (p) => { for (let k = 0; k < 46; k += 1) { const x = (k * 37) % 100, y = (k * 53) % 92; p.line(A, 4, x, y, x - 1.6, y + 5, 0.5); } };
const tents = (p, y, ink, xs = [10, 28, 70, 88], s = 1) => tentsFar(p, xs, y, s, ink);

export const ABDRAHMAN = {
  // 루사파의 정원 문 앞, 안장 앞에 앉은 아이
  dkMark() {
    const p = daylight(); sun(p, 16, 14, 6); palm(p, 84, 56, 0.9); adobe(p, 60, 54, 2.2, 0.2); field(p, 54, D, 0); pomTree(p, 90, 74, 0.8, 5);
    rider(p, 38, 90, 1.7, M, Y, { hat: Y, skin: INK.skin, run: false }); bristle(p, 38.4, 88 - 3, 1.7, W, 0.8);
    person(p, 47, 78, 0.95, C, { hat: L, skin: INK.skin, robe: true }); hisham(p, 80, 94, 1.5, { left: [-6, -13] });
    return p;
  },
  // 어두운 방에서 검은 천으로 눈을 닦는 사람과 뛰어든 아이
  dkCloth() {
    const p = room({ night: true, window: INK.dawn }); for (const x of [43, 48.6, 54]) { p.paint(limb(x, 40, 0.6, x, 18, 0.5), L, { tone: 0.6 }).paint(shape([[x, 18], [x + 5, 19.6], [x, 23]], { round: 0.1 }), B, { tone: 0.5 }); }
    lamp(p, 84, 34); carpet(p, 72, 36, F, 34); cushion(p, 26, 82, 13, P); lad(p, 78, 92, 1.4, { left: [-6, -15] });
    ab(p, 28, 84, 1.7, { sit: true, right: [2.6, -18], beard: null }); rag(p, 36, 62, 0.95); person(p, 50, 92, 0.95, V, { hat: B, skin: INK.skin, robe: true, left: [-6, -13], right: [-4, -15] });
    return p;
  },
  // 강을 헤엄치는 형제. 뒤의 강가에는 검은 깃발
  dkRiver() {
    const p = dusk(); sun(p, 80, 20, 6); woods(p, [[8, 42, 0.9], [24, 41, 0.8], [90, 42, 0.9]]); field(p, 38, V, -0.4); for (const x of [40, 54, 68]) { rider(p, x, 47, 0.62, K, B, { hat: K, run: false }); pennant(p, x - 5, 46, 20, B); }
    water(p, 48, 0); glitter(p, 78, 50);
    for (const [x, y, s, h] of [[76, 60, 1, L], [30, 78, 1.7, L]]) { p.paint(ellipse(x, y + 1 * s, 9 * s, 3 * s), W, { tone: 0.8, edge: false }).paint(ellipse(x, y - 4 * s, 4 * s, 4.6 * s), INK.skin, { tone: 0.6 }).paint(curve([[x - 4.4 * s, y - 3 * s], [x - 4.6 * s, y - 7 * s], [x, y - 10 * s], [x + 4.6 * s, y - 7 * s], [x + 4.4 * s, y - 3 * s], [x + 2.6 * s, y - 6.4 * s], [x - 2.6 * s, y - 6.4 * s]]), h, { tone: 0.5 }).dot(B, 0, x - 1.6 * s, y - 4 * s, 1 * s, 1.4 * s).dot(B, 0, x + 1.6 * s, y - 4 * s, 1 * s, 1.4 * s).paint(limb(x + 4 * s, y, 1.4 * s, x + 11 * s, y - 6 * s, 1.1 * s), INK.skin, { tone: 0.5 }); }
    rag(p, 50, 69, 0.75, 1); p.paint(curve([[56, 72], [66, 74], [74, 80], [62, 79]]), B, { tone: 0.6, edge: false });
    return p;
  },
  // 두 갈래 머리를 만지는 총독과 점술가
  dkLocks() {
    const p = room({ window: INK.dawn }); carpet(p, 70, 38, R); seat(p, 32, 88, 1.6);
    person(p, 32, 82, 1.7, R, { skin: INK.skin, hat: B, robe: true, sit: true, left: [-6, -18], right: [6, -18] }); bristle(p, 32, 93, 1.7, B); for (const d of [-1, 1]) p.paint(limb(32 + d * 7, 57, 1.6, 32 + d * 9.4, 72, 1.2), B, { tone: 0.8 });
    man(P, D, D, W)(p, 68, 94, 1.6, { left: [-6, -14], long: 1.6 }); jarR(p, 88, 86, 1.1, A); ab(p, 90, 58, 0.9, { back: true });
    return p;
  },
  // 바닷가에서 자는 사람 얼굴에 물을 붓는다
  dkWater() {
    const p = daylight(); sun(p, 80, 14, 6); water(p, 36, 0.1); field(p, 48, D, 0.1); palm(p, 12, 62, 1); tents(p, 58, L, [82, 94], 0.9);
    p.paint(curve([[24, 84], [30, 76], [70, 76], [78, 84], [74, 90], [28, 90]]), D, { tone: -0.3 }); p.paint(limb(40, 82, 6, 66, 84, 4.6), A, { tone: 0.6 }); p.paint(ellipse(30, 80, 6.6, 6), T, { tone: 0.6 }).paint(curve([[25, 83], [30, 84], [36, 82], [35, 88], [28, 89]]), E, { tone: 0.8 }); p.line(B, 0, 27, 79, 30, 80, 1).line(B, 0, 32, 80, 34, 79, 1);
    man(L, C, C)(p, 14, 90, 1.4, { right: [6.4, -17] }); jarR(p, 27, 68, 0.9); p.paint(curve([[28, 66], [32, 68], [33, 76], [28, 77]]), A, { tone: 1.6 }); badr(p, 60, 72, 1.1, { pose: 'hip' }); ab(p, 86, 92, 1.4, { left: [-5, -12] });
    return p;
  },
  // 성벽 너머로 던진 돌에 적힌 시
  dkStone() {
    const p = daylight(); snowPeaks(p, 34, 3); field(p, 40, D, 0); mudWall(p, 60, 34, { tone: 0.1, towers: [60, 92], from: 48 }); farRow(p, 2, 44, 50, 0.5, Z); smoke(p, 24, 40, 0.7);
    sumayl(p, 68, 94, 1.6, { left: [-5, -14] }); man(C, C, L)(p, 88, 93, 1.4, { left: [-6, -13] });
    p.paint(curve([[36, 88], [34, 76], [42, 69], [53, 71], [57, 80], [53, 90], [42, 92]]), O, { tone: 0.8 }); for (const y of [76, 80, 84]) p.line(B, 0, 39, y, 52, y - 0.6, 0.9);
    ubayd(p, 16, 94, 1.4, { right: [6, -18] }); spot(p, 30, 58, 2.2, O, 1); return p;
  },
  // 돛단배에서 내려 헤엄쳐 오는 베드르
  dkShip() {
    const p = dusk(); sun(p, 22, 30, 7); water(p, 38, 0.1); glitter(p, 22, 40); barge(p, 62, 56, 0.94); for (const [x, k] of [[52, Y], [62, V], [72, P]]) person(p, x, 54, 0.6, k, { hat: C, skin: INK.skin, robe: true });
    p.paint(ellipse(44, 67, 5, 1.8), W, { tone: 1, edge: false }).paint(ellipse(44, 64, 2.8, 3), INK.pale, { tone: 0.6 }).paint(ellipse(44, 61.6, 3, 1.7), Y, { tone: 0.6 }).paint(limb(41, 66, 1, 36, 61, 0.8), INK.pale, { tone: 0.5 });
    field(p, 72, D, 0.2); p.paint(shape([[12, 90], [18, 80], [50, 80], [46, 90]], { round: 0.1 }), R, { tone: 0.4, detail: (x) => (Math.floor(x) % 6 === 0 ? 1.4 : 0) }); ab(p, 20, 93, 1.5, { right: [7, -20] }); tammam(p, 74, 95, 1.55, { left: [-6, -13] }); coins(p, 58, 90, 1, 9);
    return p;
  },
  // 농장의 방, 날아가는 편지
  dkLetter() {
    const p = room({ window: INK.dawn }); lamp(p, 20, 30); carpet(p, 72, 40, V);
    ab(p, 48, 72, 1.35, { sit: true, pose: 'fold' }); ubayd(p, 20, 94, 1.7, { right: [8, -20], left: [-6, -9] }); man(F, F, W, Y, { long: 0.5 })(p, 76, 94, 1.65, { left: [-6, -19], right: [6, -18] });
    sheet(p, 56, 62, 9, 11); for (const [x, y] of [[43, 66], [45, 69], [42, 71]]) p.line(C, 4, x, y, x + 5, y - 2, 0.8); khalid(p, 92, 70, 1.05, { pose: 'hip' });
    return p;
  },
  // 두 올리브나무 사이에서 창에 터번을 맨다
  dkBanner() {
    const p = daylight(); sun(p, 14, 13, 6); ridge(p, V, 42, 8, 4, 0.1); field(p, 44, D, 0.1); farRow(p, 2, 96, 56, 0.52, M, C);
    for (const x of [18, 80]) { p.paint(limb(x, 76, 2.4, x + 2, 56, 2), L, { tone: 0.3 }); p.paint(curve([[x - 14, 52], [x - 10, 40], [x + 2, 35], [x + 14, 41], [x + 16, 52], [x + 2, 58]]), INK.bamboo, { tone: -0.2, detail: (a, b) => (cloud(a, b, 3, 5) - 0.5) * 3 }); }
    turbanFlag(p, 48, 92, 66, 1.35); sabbah(p, 34, 95, 1.5, { right: [7, -17] }); ab(p, 66, 95, 1.5, { left: [-6, -19] }); rag(p, 57, 66, 0.6, 3); mule(p, 86, 94, 0.95); wadi(p, 10, 94, 1.2);
    return p;
  },
  // 강을 사이에 둔 두 진영과 콩 그릇
  dkBeans() {
    const p = dusk(); sun(p, 50, 18, 6); field(p, 34, V, -0.2); tents(p, 42, F, [8, 24, 40, 58, 74, 90], 0.8); for (const x of [16, 50, 82]) fire(p, x, 46, 0.36); river(p, 48, 14, 2); field(p, 66, D, -0.1);
    lubna(p, 18, 94, 1.45, { reach: 1 }); ab(p, 50, 88, 1.4, { sit: true, pose: 'rest' }); khalid(p, 80, 88, 1.35, { sit: true }); beans(p, 36, 92, 1); beans(p, 65, 93, 0.85); beans(p, 91, 93, 0.7);
    return p;
  },
  // 코르도바 궁전에서 옷을 나누어 주는 아미르
  dkPalace() {
    const p = new Pixels(); horseshoes(p, 62, 26); p.paint(flat(0, 61, SIZE, 35), O, { tone: 0.2, detail: (x, y) => ((Math.floor(x / 8) + Math.floor(y / 6)) % 2 ? -0.5 : 0.2) });
    umm(p, 70, 93, 1.6, { reach: -1 }); person(p, 88, 93, 1.2, D, { hat: B, skin: INK.skin, robe: true }); ab(p, 32, 94, 1.65, { right: [7, -13] }); p.paint(curve([[41, 76], [46, 70], [57, 71], [60, 77], [57, 87], [44, 86]]), V, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.2) }).paint(limb(43, 78, 1, 58, 79, 1), G, { tone: 1 });
    chest(p, 12, 92, 16, 11); p.paint(curve([[5, 81], [8, 75], [18, 76], [20, 81]]), R, { tone: 0.6 }); return p;
  },
  // 나란히 말을 탄 세 사람. 가운데가 아미르
  dkStirrup() {
    const p = daylight(); snowPeaks(p, 42, 6); field(p, 44, V, 0.1); farRow(p, 2, 96, 54, 0.5, D, C); field(p, 60, D, 0);
    rider(p, 14, 80, 1.15, F, Y, { hat: F, run: false }); bristle(p, 14.4, 78, 1.15, W, 0.8);
    mule(p, 46, 90, 1.45, { saddle: true }); ab(p, 46, 84, 1.25, { sit: true, right: [5, -9] });
    rider(p, 78, 93, 1.2, F, H, { hat: B, skin: T, run: false }); bristle(p, 78.4, 90.6, 1.2, E, 0.8); return p;
  },
  // 모스크의 설교단. 이름을 빼라는 알마르와니
  dkPulpit() {
    const p = new Pixels(); horseshoes(p, 62, 26); p.paint(flat(0, 61, SIZE, 35), R, { tone: -0.2, detail: (x, y) => (Math.abs((x % 12) - 6) + Math.abs((y % 10) - 5) < 2 ? 1.6 : 0) });
    for (let k = 0; k < 5; k += 1) p.paint(flat(58 + k * 6, 74 - k * 7, 40 - k * 6, 8), L, { tone: 0.4 + k * 0.1, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.2) }); man(C, C, V, E)(p, 90, 46, 0.95, { left: [-5, -12] });
    ab(p, 24, 94, 1.65, { pose: 'fold' }); marwani(p, 54, 94, 1.6, { right: [7.4, -20] }); tammam(p, 82, 95, 1.3); return p;
  },
  // 가랑비 속에 미끄러운 땅에서 겨루는 두 사람
  dkRain() {
    const p = gloom(); ridge(p, V, 44, 10, 8, -0.7); field(p, 44, L, -0.3); farRow(p, 2, 40, 56, 0.55, M, W); farRow(p, 56, 97, 56, 0.55, F); for (const [x, y, w] of [[30, 84, 12], [66, 90, 14], [50, 74, 8]]) p.paint(ellipse(x, y, w, w * 0.22), A, { tone: 0.4, edge: false });
    person(p, 28, 88, 1.75, C, { skin: U, hat: C, robe: false, legs: L, right: [8, -15], left: [-7, -12] }); p.paint(limb(42, 63, 0.9, 52, 50, 0.7), S, { tone: 1.2 });
    person(p, 72, 90, 2, H, { skin: T, hat: B, robe: false, legs: L, left: [-8, -14], right: [7, -18] }); p.paint(limb(56, 62, 1, 46, 54, 0.8), S, { tone: 1 }); rain(p); return p;
  },
  // 톨레도의 문을 나온 볼모와 노새
  dkHostage() {
    const p = daylight(); field(p, 46, D, 0); river(p, 46, 7, 1); mudWall(p, 44, 26, { tone: 0.2, towers: [50, 82], from: 40 }); p.paint(curve([[60, 45], [59, 34], [66, 26], [73, 34], [72, 45]]), B, { tone: 0.2 });
    mule(p, 22, 84, 1.35); person(p, 52, 90, 1.3, F, { hat: F, skin: INK.skin, robe: true }); ab(p, 74, 94, 1.65, { left: [-5, -11] }); wadi(p, 8, 94, 1.3, { right: [6, -13] }); person(p, 66, 45, 0.62, F, { hat: C, skin: INK.skin, robe: true }); return p;
  },
  // 봉인한 통에서 꺼낸 검은 깃발과 성문 앞의 불
  dkSeal() {
    const p = starry(); mudWall(p, 62, 40, { tone: -0.5, towers: [12, 84] }); p.paint(curve([[34, 62], [33, 44], [48, 33], [63, 44], [62, 62]]), B, { tone: 0.2 }); field(p, 60, D, -0.8);
    for (const [x, h] of [[39, 20], [47, 23], [55, 19]]) { p.paint(limb(x, 60, 0.6, x, 60 - h, 0.6), L, { tone: 0.6 }).paint(shape([[x, 60 - h], [x + 7, 61.6 - h], [x + 6, 66 - h], [x, 67 - h]], { round: 0.1 }), B, { tone: 0.7 }); }
    flame(p, 48, 88, 1.1); for (const [x, y, a] of [[40, 86, 5], [54, 87, -6], [48, 90, 7]]) p.paint(limb(x - 5, y, 1.1, x + 5, y - a * 0.5, 0.9), L, { tone: 0.9 }); ab(p, 22, 94, 1.65, { right: [7, -14] }); p.paint(limb(33, 70, 1.2, 40, 62, 0.9), L, { tone: 1 }); badr(p, 78, 94, 1.6, { left: [-6, -15] }); return p;
  },
  // 밤의 장터에 놓인 자루와 접힌 깃발
  dkMarket() {
    const p = starry(); mosque(p, 74, 54, 1.1, { tone: -0.7, h: 30 }); adobe(p, 18, 56, 2, -0.7); field(p, 54, D, -0.9); for (const [x, c] of [[12, R], [86, N]]) { p.paint(shape([[x - 14, 62], [x - 10, 54], [x + 10, 54], [x + 14, 62]], { round: 0.1 }), c, { tone: -0.3, detail: (u) => (Math.floor(u / 4) % 2 ? 1 : -0.4) }); for (const d of [-11, 11]) p.paint(limb(x + d, 62, 0.8, x + d, 78, 0.8), L, { tone: 0 }); }
    sack(p, 46, 86, 1.25); p.paint(curve([[58, 84], [60, 78], [74, 78], [78, 84], [70, 87]]), B, { tone: 0.9, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.3) }); sheet(p, 30, 87, 9, 8); lamp(p, 48, 46); man(I, I, I, null)(p, 88, 95, 1.2, { back: true }); return p;
  },
  // 바구니와 나귀, 이발사와 좁은 옷
  dkTrades() {
    const p = daylight(); field(p, 44, D, 0.1); town(p, 46, 0); for (const [x, s] of [[16, 1.05], [82, 1]]) { standing(p, x, 78, s, H, { tone: 0.2 }); basket(p, x - 1, 70, s); }
    person(p, 48, 90, 1.7, W, { skin: INK.skin, hat: T, robe: true, left: [-3, -12], right: [3, -12] }); p.paint(limb(43, 72, 0.6, 53, 72, 0.6), L, { tone: 0.6 }).paint(limb(43.4, 79, 0.6, 52.6, 79, 0.6), L, { tone: 0.6 });
    man(Y, C, L)(p, 70, 94, 1.45, { left: [-8, -19] }); p.paint(limb(56, 62, 0.8, 61, 66, 0.8), S, { tone: 1.2 }); tammam(p, 22, 95, 1.3, { pose: 'hip' }); for (const [x, k] of [[90, A], [97, R]]) person(p, x, 95, 0.85, k, { hat: B, skin: INK.skin, robe: true }); p.paint(ellipse(58, 91, 4, 1.4), B, { tone: 0.6, edge: false }); return p;
  },
  // 술상 옆에서 깨어난 알마타리와 문 앞의 창
  dkDrunk() {
    const p = room({ window: null }); p.paint(curve([[60, 62], [59, 34], [74, 22], [89, 34], [88, 62]]), INK.dawn, { tone: 1.8 }); p.paint(limb(74, 62, 0.9, 74, 26, 0.8), L, { tone: 0.6 }).paint(shape([[74, 28], [88, 30], [85, 38], [74, 40]], { round: 0.2 }), Z, { tone: 0.8 }).paint(limb(72, 41, 1.6, 77, 40, 1.6), D, { tone: 1 });
    carpet(p, 74, 34, Z, 34); cushion(p, 26, 84, 14, R); man(Z, Z, C, B, { skin: T })(p, 28, 86, 1.75, { sit: true, left: [-2, -19], right: [7, -9] }); spot(p, 28, 65, 1.5, INK.dawn, 0.8); tray(p, 54, 86, 10); goblet(p, 50, 86, 1.1); jarR(p, 60, 86, 0.9); goblet(p, 40, 94, 0.9); man(D, D, Z, B, { skin: T })(p, 84, 95, 1.4, { left: [-5, -13] }); return p;
  },
  // 궁전 문밖에 늘어선 기병 사백 명
  dkMule() {
    const p = dusk(); mudWall(p, 51, 36, { tone: 0, towers: [16, 80] }); p.paint(curve([[36, 50], [35, 34], [48, 22], [61, 34], [60, 50]]), L, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.2) }).paint(limb(48, 50, 0.6, 48, 24, 0.6), B, { tone: 0.2 }); field(p, 50, D, -0.2);
    for (const [x, y] of [[8, 62], [26, 60], [68, 60], [86, 62]]) rider(p, x, y, 0.72, Z, H, { hat: Z, skin: T, run: false }); mule(p, 44, 88, 1.5, { saddle: false }); khalid(p, 84, 94, 1.55, { back: true }); wadi(p, 16, 94, 1.45, { right: [6, -11] }); return p;
  },
  // 산으로 달아난 선생이 남긴 쪽지
  dkTeacher() {
    const p = gloom(); ridge(p, O, 52, 40, 6, -0.4); ridge(p, V, 58, 24, 2, -0.8); field(p, 58, V, -0.6); woods(p, [[10, 62, 1], [88, 62, 1.1]]); for (const [x, y] of [[56, 26], [60, 30], [64, 27]]) person(p, x, y, 0.28, D, { hat: C, robe: true });
    p.paint(curve([[36, 92], [38, 76], [48, 70], [58, 76], [60, 92]]), O, { tone: 0.4 }); sheet(p, 48, 80, 13, 11); ab(p, 22, 94, 1.6, { right: [6, -14] }); tammam(p, 76, 94, 1.55, { left: [-7, -15] }); return p;
  },
  // 루사파의 종려나무와 석류
  dkPalm() {
    const p = daylight(); sun(p, 16, 14, 6); ridge(p, V, 38, 10, 5, 0.1); field(p, 40, V, 0.1); adobe(p, 14, 52, 1.8, 0.4); adobe(p, 26, 50, 1.3, 0.2); palm(p, 48, 72, 1.55, 0.1); p.paint(shape([[40, 72], [56, 72], [62, 96], [34, 96]], { round: 0.1 }), A, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 4 === 0 ? 0.9 : 0) });
    pomTree(p, 82, 70, 0.95, 8); ab(p, 24, 94, 1.65, { right: [5, -15] }); pom(p, 33, 67, 1.05); yunus(p, 76, 94, 1.45, { left: [-6, -13] }); person(p, 92, 95, 0.95, D, { hat: B, skin: T, robe: true, left: [-3, -14] }); return p;
  },
  // 문을 닫은 사라고사와 프랑크 군대
  dkShut() {
    const p = daylight(); snowPeaks(p, 26, 5); mudWall(p, 58, 32, { tone: 0.1, towers: [12, 32, 66, 86] }); p.paint(curve([[41, 57], [40, 42], [49, 33], [58, 42], [57, 57]]), L, { tone: 0.3, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) }); for (const y of [44, 51]) p.paint(limb(41.6, y, 0.8, 56.6, y, 0.8), I, { tone: 0.8 }); man(N, N, G, E)(p, 49, 28, 0.62, { pose: 'fold' }); field(p, 56, D, 0); river(p, 60, 6, 1);
    person(p, 28, 95, 1.75, INK.frank ?? A, { skin: INK.pale, hat: G, robe: true, wear: undefined, left: [-6, -9], right: [6, -13] }); bristle(p, 28, 95, 1.75, W, 0.7); man(D, W, R)(p, 70, 95, 1.6, { left: [-6, -18], right: [6, -18] }); row(p, [8, 90], 92, 0.95, A); return p;
  },
  // 천막 옆에 내려앉은 학
  dkCranes() {
    const p = daylight(); sun(p, 80, 14, 6); ridge(p, D, 44, 12, 7, 0); field(p, 46, INK.bamboo, 0.1); flying(p, [[24, 18, 0.9], [38, 12, 0.7], [54, 21, 0.8]]); tents(p, 58, W, [86], 1.6); turbanFlag(p, 70, 62, 34, 0.7);
    for (const [x, y, s, d] of [[14, 72, 1, 1], [32, 66, 0.86, -1], [46, 76, 1.1, 1], [24, 88, 1.2, 1]]) crane(p, x, y, s, d); ab(p, 66, 94, 1.55, { left: [-6, -13] }); yunus(p, 88, 95, 1.45, { left: [-5, -20] }); p.paint(curve([[78, 64], [79, 57], [82, 55], [84, 60], [82, 66]]), H, { tone: 0.8 }).paint(ellipse(81, 55.4, 1.7, 1.7), I, { tone: 0.8 }); return p;
  },
  // 정원의 목욕탕 아궁이와 장작
  dkGarden() {
    const p = dusk(); field(p, 44, V, -0.4); adobe(p, 22, 54, 2.8, 0); oven(p, 22, 66, 1.4); smoke(p, 22, 34, 1); pomTree(p, 84, 62, 0.95, 6); palm(p, 60, 52, 0.8); for (const [x, y] of [[8, 74], [12, 71], [16, 74]]) p.paint(limb(x - 4, y, 1.8, x + 5, y - 1, 1.8), L, { tone: 0.7 }).paint(ellipse(x + 5, y - 1, 1.7, 1.8), D, { tone: 0.6 });
    p.paint(limb(28, 91, 2.2, 46, 87, 2.6), L, { tone: 0.8 }); p.paint(limb(60, 91, 0.8, 68, 89, 0.7), S, { tone: 1.1 }).paint(limb(57, 92, 1, 60, 91, 1), G, { tone: 1 }); ab(p, 76, 94, 1.6, { pose: 'fold' }); qaqaa(p, 48, 80, 1.3, { left: [-5, -9] }); return p;
  },
  // 금화 자루와 떠나는 배
  dkBrother() {
    const p = dusk(); sun(p, 26, 26, 6); water(p, 36, -0.1); glitter(p, 26, 38); barge(p, 72, 50, 0.7); field(p, 58, D, -0.2);
    man(D, C, C, L)(p, 66, 92, 1.55, { back: true }); chest(p, 44, 90, 17, 10); coins(p, 44, 79, 1.1, 10); badr(p, 88, 92, 1.3, { left: [-5, -12] }); oldAb(p, 18, 95, 1.7, { pose: 'fold' }); return p;
  },
  // 감옥에서 숟가락을 더듬는 사람
  dkBlind() {
    const p = new Pixels(); p.paint(FULL, O, { tone: -0.9, detail: (x, y) => ((Math.floor(x / 11 + (Math.floor(y / 8) % 2) * 0.5) * 11 - x + 11 < 0.9) || Math.floor(y) % 8 === 0 ? -1 : (cloud(x, y, 6, 2) - 0.5)) }); p.paint(flat(38, 12, 22, 18), INK.dawn, { tone: 1.8 }); for (const x of [43, 49, 55]) p.paint(limb(x, 11, 1, x, 31, 1), I, { tone: 0.6 }); p.paint(shape([[38, 30], [60, 30], [78, 72], [30, 72]], { round: 0.05 }), D, { tone: -0.4, edge: false }); p.paint(flat(0, 68, SIZE, 28), O, { tone: -0.6, detail: (x, y) => (cloud(x, y * 2, 7, 3) - 0.5) * 1.4 });
    person(p, 40, 84, 1.9, F, { skin: INK.skin, hat: B, robe: true, sit: true, left: [-6, -8], right: [9, -7] }); bristle(p, 40, 96, 1.9, B); for (const d of [-1, 1]) p.paint(flat(40 + d * 3 - 2, 57, 4, 2.4), INK.skin, { tone: 0.5, edge: false }).line(B, 0, 40 + d * 3 - 2, 58.6, 40 + d * 3 + 2, 58.6, 0.8);
    p.paint(ellipse(66, 88, 8, 3), L, { tone: 0.8 }).paint(ellipse(66, 87.4, 6, 2), D, { tone: 0.6 }); p.paint(limb(76, 92, 0.8, 84, 90, 0.8), L, { tone: 1.2 }).paint(ellipse(86, 89.6, 2.4, 1.6), L, { tone: 1.3 }); armed(p, 88, 74, 1.2, M); return p;
  },
  // 쓰다 만 답장
  dkBadr() {
    const p = room({ night: true, window: INK.night }); lamp(p, 70, 36); table(p, 48, 88, 62, 18); oldAb(p, 48, 82, 1.7, { pose: 'rest' }); p.paint(flat(17, 70, 62, 3), L, { tone: 0.9 }).paint(flat(17, 73, 62, 15), L, { tone: 0.2, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.8 : 0.1) });
    p.paint(shape([[38, 70], [40, 64], [58, 64], [60, 70]], { round: 0.05 }), C, { tone: 1.2 }); p.line(B, 0, 43, 66.4, 52, 66.4, 0.9); for (const [x, y] of [[26, 69], [70, 69], [14, 92], [84, 93], [30, 94]]) p.paint(curve([[x - 3, y], [x - 2.6, y - 3], [x, y - 4], [x + 3, y - 2.6], [x + 2.6, y]]), C, { tone: 0.8 }); p.paint(limb(60, 68, 0.4, 66, 58, 0.7), W, { tone: 1.2 }); ubayd(p, 88, 94, 1.45, { left: [-5, -12] }); return p;
  },
  // 짓고 있는 모스크. 길이가 다른 기둥과 두 겹 아치
  dkMosque() {
    const p = daylight(); field(p, 60, D, 0.2); const xs = [[12, 26], [34, 20], [56, 28], [78, 22]];
    for (const [i, [x, h]] of xs.entries()) { p.paint(flat(x - 4, 62 - (30 - h), 8, 30 - h + 3), O, { tone: 0.4 }).paint(limb(x, 62 - (30 - h), 2.4, x, 34, 2.1), [W, INK.terracotta, E, V][i], { tone: 0.5 }).paint(shape([[x - 4.6, 29], [x + 4.6, 29], [x + 2.6, 34], [x - 2.6, 34]], { round: 0.1 }), D, { tone: 1 }); }
    for (let k = 0; k < 3; k += 1) for (const [y, r] of k === 2 ? [[28, 11]] : [[28, 11], [15, 11]]) for (let j = 0; j < 11; j += 1) { const a = Math.PI * (j / 10), x = 23 + k * 22 + Math.cos(a) * r, v = y - Math.sin(a) * r; p.paint(ellipse(x, v, 2.1, 2.1), j % 2 ? R : C, { tone: 0.8 }); }
    p.paint(limb(84, 60, 1, 84, 10, 1), L, { tone: 0.6 }).paint(limb(70, 14, 0.9, 95, 9, 0.9), L, { tone: 0.8 }).line(L, 3, 94, 10, 94, 40, 0.7); chest(p, 94, 46, 8, 6, O); oldAb(p, 48, 95, 1.6, { pose: 'hip' }); lubna(p, 22, 94, 1.4, { reach: -1 }); qaqaa(p, 74, 94, 1.4, { left: [-6, -19] }); mule(p, 90, 92, 0.66); return p;
  },
  // 콧수염을 꼬는 아미르와 두 아들
  dkSons() {
    const p = new Pixels(); horseshoes(p, 60, 24); p.paint(flat(0, 59, SIZE, 37), R, { tone: -0.2, detail: (x, y) => (Math.abs((x % 12) - 6) + Math.abs((y % 10) - 5) < 2 ? 1.4 : 0) }); seat(p, 48, 84, 1.7);
    oldAb(p, 48, 80, 1.75, { sit: true, right: [2.4, -11.6], left: [-6, -8] }); son(p, 16, 95, 1.55, { pose: 'down' }); hishamS(p, 82, 90, 1.4, { sit: true }); return p;
  },
  // 여러 겹 덧맨 깃발과 맨 안쪽의 바랜 천
  dkLast() {
    const p = dusk(); sun(p, 78, 24, 7); mosque(p, 24, 52, 1.05, { tone: 0.1, h: 28 }); field(p, 50, D, -0.2); stones(p, 48, 92, 24, 6, 5); turbanFlag(p, 46, 90, 74, 2, V, null);
    for (const [k, c] of [[0, R], [1, A], [2, W]]) p.paint(curve([[39 + k, 34 + k * 4], [48, 32 + k * 4], [57 - k, 35 + k * 4], [56 - k, 39 + k * 4], [48, 37 + k * 4], [40 + k, 39 + k * 4]]), c, { tone: 0.6 }); rag(p, 50, 52, 0.95, 3); ubayd(p, 18, 95, 1.45, { left: [-4, -11] }); mule(p, 80, 92, 1.2, { saddle: false }); wadi(p, 68, 95, 1.3, { left: [-4, -12] }); return p;
  },
};
