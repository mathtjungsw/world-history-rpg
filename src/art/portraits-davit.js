import { INK } from './palette.js';
import { both, cloak, curled, desert, fringe, furs, linen, purse, shaggy, shieldB, topknot } from './portraits-belisarius.js';
import { apron, beads, hammer, hood, horn, kerchief, keys, pot } from './portraits-charlesbold.js';
import { plain } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { axe, fur, habit, mitre, quill } from './portraits-jeanne.js';
import { bow, gown, hairs, mail, mailed, quilt, scaled, scarred, scimitar, sleeve, spear, spires, sword, winds, wrinkles } from './portraits-saladin.js';
import { cap, collar, hooded, robe, scroll, shovel } from './portraits-yusuf.js';
import { flapsOf, tug } from './portraits-timur.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 다비트 4세 편의 인물. 구슬이 늘어진 둥근 왕관과 짙은 수염, 두 줄 띠를 두른 옷은 시나이산과 겔라티에 남은 왕의 그림을 참고했다.
// 킵차크 사람의 양쪽 땋은 머리와 뾰족한 모자는 초원의 돌사람을, 투르크와 아랍 사람의 차림은 그 무렵의 그림을 참고했다.
// 나머지 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다. 죽은 이와 끌려간 이들의 모습은 그리지 않는다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night;
const K = INK.georgia, O = INK.kakheti, T = INK.turkmen, J = INK.ganja, F = INK.tiflis, Z = INK.shirvan, P = INK.darband, X = INK.ilghazi;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;
const checker = (n) => (x, y) => ((mod(x / n, 2) + mod(y / n, 2)) % 2 ? -0.9 : 0.4);

// ---- 입은 것과 쓴 것

// 구슬이 늘어진 둥근 왕관
const pearls = (gem) => (p) => {
  p.paint(curve([[25, 30], [27, 13], [38, 5], [48, 3], [58, 5], [69, 13], [71, 30], [48, 26]]), G, { tone: 0.8 });
  p.paint(shape([[24, 24], [72, 24], [72, 32], [24, 32]], { round: 0.2 }), G, { tone: 1.3 });
  for (const x of [30, 39, 48, 57, 66]) p.paint(ellipse(x, 28, 2.4, 2.4), x === 48 ? gem : W, { tone: 1.2, edge: false });
  for (const x of [38, 48, 58]) p.paint(ellipse(x, 15 + Math.abs(x - 48) * 0.3, 2.2, 2.8), x === 48 ? W : gem, { tone: 1, edge: false });
  p.paint(limb(48, 4, 1.2, 48, -5, 1.2), G, { tone: 1 }).paint(limb(44, -1, 1.2, 52, -1, 1.2), G, { tone: 1 });
  for (const x of [23, 73]) for (let k = 0; k < 5; k += 1) p.paint(ellipse(x, 36 + k * 5, 1.9, 2.1), k === 4 ? gem : W, { tone: 1.1, edge: false });
};
// 목에서 앞으로 내려오는 금빛 띠
const loros = (cloth) => (p) => {
  plain(cloth)(p);
  p.paint(shape([[41, 80], [55, 80], [57, 104], [39, 104]], { round: 0.1 }), G, { tone: 0.8, detail: checker(4) });
  p.paint(curve([[22, 80], [36, 76], [48, 84], [60, 76], [74, 80], [66, 90], [48, 94], [30, 90]]), G, { tone: 1, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.2) });
  for (const x of [31, 48, 65]) p.paint(ellipse(x, 86 + (x === 48 ? 2 : 0), 2.2, 2.2), R, { tone: 1.2, edge: false });
};
// 비늘 갑옷 위의 겉옷
export const tabard = (cloth, trim = G) => (p) => { scaled(S)(p); p.paint(shape([[24, 80], [38, 77], [48, 90], [58, 77], [72, 80], [68, 104], [28, 104]], { round: 0.15 }), cloth, { tone: 0.7 }); p.paint(limb(26, 97, 1.6, 70, 97, 1.6), trim, { tone: 1 }); };
// 앞을 여민 카프탄
export const kaftan = (cloth, trim) => (p) => { plain(cloth)(p); p.paint(limb(40, 78, 2.6, 60, 104, 2.6), trim, { tone: 0.9 }).paint(limb(57, 78, 2, 51, 90, 2), trim, { tone: 0.6 }); for (const s of [-1, 1]) p.paint(ellipse(48 + s * 27, 92, 5, 2.4), trim, { tone: 0.8 }); };
// 킵차크의 뾰족한 모자와 두 갈래 땋은 머리
export const kipchak = (cloth, trim, hair) => (p) => {
  for (const s of [-1, 1]) for (let k = 0; k < 6; k += 1) p.paint(ellipse(48 + s * (26 + k * 0.4), 42 + k * 8, 3.6, 4.8), hair, { tone: k % 2 ? 0.2 : 0.8 });
  p.paint(curve([[25, 32], [30, 14], [42, -2], [52, -5], [60, 8], [69, 20], [71, 32], [48, 27]]), cloth, { tone: 0.7 }).paint(curve([[22, 34], [26, 25], [48, 22], [70, 25], [74, 34], [48, 31]]), trim, { tone: 0.7, detail: strands });
};
// 검은 수도사 두건
const cowl = (cloth) => (p) => { p.paint(curve([[24, 34], [26, 12], [40, 1], [56, 1], [70, 12], [72, 34], [48, 27]]), cloth, { tone: 0.6 }); for (const s of [-1, 1]) p.paint(shape([[48 + s * 23, 28], [48 + s * 29, 40], [48 + s * 32, 78], [48 + s * 24, 80], [48 + s * 21, 44]], { round: 0.2 }), cloth, { tone: 0.3 }); };
const wrap = (cloth, more) => winds(cloth, more);
const fez = (cloth, hair, trim) => cap(cloth, hair, trim);
const soot = (p) => { for (const [x, y, w] of [[32, 56, 6], [61, 60, 7], [46, 40, 8], [55, 72, 6]]) p.paint(ellipse(x, y, w, w * 0.6), B, { tone: 0.4, edge: false }); };

// ---- 손에 든 것

// 읽던 책. 끝장에 짧은 표가 줄지어 있다
const psalter = (x = 80, y = 88) => (p) => {
  p.paint(shape([[x - 18, y - 9], [x, y - 5], [x + 18, y - 9], [x + 18, y + 13], [x, y + 17], [x - 18, y + 13]], { round: 0.1 }), K, { tone: 0.6 });
  p.paint(shape([[x - 16, y - 11], [x - 1, y - 7], [x - 1, y + 13], [x - 16, y + 10]], { round: 0.08 }), C, { tone: 0.9 }).paint(shape([[x + 1, y - 7], [x + 16, y - 11], [x + 16, y + 10], [x + 1, y + 13]], { round: 0.08 }), C, { tone: 1.1 });
  for (let k = 0; k < 4; k += 1) p.line(L, 1, x - 13, y - 5 + k * 4, x - 4, y - 3 + k * 4, 1);
  for (let k = 0; k < 5; k += 1) p.line(R, 2, x + 4 + k * 2.4, y - 5, x + 4 + k * 2.4, y + 1, 1);
};
const ledger = (p) => { scroll(p); };
const sheep = (p) => { p.paint(ellipse(82, 88, 14, 11), W, { tone: 0.4, detail: (x, y) => (Math.hypot(mod(x, 6) - 3, mod(y, 6) - 3) < 1.7 ? -1 : 0.3) }).paint(ellipse(71, 78, 6, 7), B, { tone: 0.7 }).dot(W, 3, 68, 76, 2, 2); for (const s of [-1, 1]) p.paint(ellipse(71 + s * 7, 75, 3.6, 1.8, s * 20), B, { tone: 0.4 }); };
const bowlOf = (p) => { p.paint(curve([[64, 86], [100, 86], [94, 102], [82, 105], [70, 102]]), I, { tone: 0.5 }).paint(ellipse(82, 86, 18, 5), Y, { tone: 0.5 }).paint(limb(88, 85, 1.8, 98, 60, 1.6), L, { tone: 0.8 }); for (const x of [74, 82]) p.line(W, 2, x, 78, x + 2, 68, 1.4); };
const coins = (p) => { p.paint(curve([[68, 102], [66, 88], [74, 80], [78, 74], [88, 74], [91, 80], [99, 88], [97, 102]]), H, { tone: 0.5 }).paint(limb(76, 78, 1.8, 90, 78, 1.8), R, { tone: 0.8 }); for (const [x, y] of [[76, 72], [83, 69], [90, 72]]) p.paint(ellipse(x, y, 3.4, 3), Q, { tone: 1.2 }); };
const letter = (p) => p.paint(shape([[68, 78], [97, 74], [99, 95], [70, 99]], { round: 0.08 }), C, { tone: 0.9 }).paint(ellipse(84, 87, 4, 4), R, { tone: 0.8 }).paint(limb(69, 79, 0.8, 84, 88, 0.8), D, { tone: 0.2 }).paint(limb(97, 75, 0.8, 84, 88, 0.8), D, { tone: 0.2 });
const cow = (p) => p.paint(curve([[68, 104], [66, 86], [72, 76], [92, 76], [98, 86], [96, 104]]), L, { tone: 0.7 }).paint(ellipse(82, 97, 9, 6), H, { tone: 0.9 }).paint(limb(70, 78, 2, 62, 66, 1.2), C, { tone: 0.8 }).paint(limb(94, 78, 2, 101, 66, 1.2), C, { tone: 0.8 }).dot(B, 0, 74, 84, 2.4, 2.4).dot(B, 0, 88, 84, 2.4, 2.4).dot(B, 1, 79, 97, 1.6, 1.6).dot(B, 1, 85, 97, 1.6, 1.6);
const laundry = (p) => { p.paint(limb(60, 74, 0.9, 104, 68, 0.9), D, { tone: 0.6 }); for (const [x, c] of [[70, W], [83, K], [95, C]]) p.paint(shape([[x - 6, 73], [x + 5, 72], [x + 6, 94], [x - 6, 96]], { round: 0.1 }), c, { tone: 0.7 }); };
const fan = (p) => { p.paint(limb(82, 104, 1.8, 82, 84, 1.8), L, { tone: 0.8 }).paint(curve([[82, 90], [62, 74], [66, 58], [82, 52], [98, 58], [102, 74]]), V, { tone: 0.6, detail: (x, y) => (mod(Math.atan2(y - 90, x - 82) * 9, 2) ? -0.7 : 0.4) }); };
const bucket = (p) => p.paint(shape([[68, 80], [96, 80], [92, 103], [72, 103]], { round: 0.1 }), L, { tone: 0.6, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.2) }).paint(ellipse(82, 80, 14, 4), A, { tone: 0.8 }).paint(curve([[68, 80], [70, 64], [82, 59], [94, 64], [96, 80], [92, 80], [90, 67], [82, 63], [74, 67], [72, 80]]), D, { tone: 0.6 });
const branch = (p) => { p.paint(limb(64, 104, 2.4, 98, 62, 1.6), L, { tone: 0.6 }); for (const [x, y] of [[74, 84], [84, 72], [94, 60], [90, 80], [80, 92], [100, 70]]) p.paint(ellipse(x, y, 5, 3, -35), V, { tone: 0.8 }); };
const bread = (p) => { p.paint(shape([[66, 92], [84, 74], [100, 90], [84, 102]], { round: 0.4 }), Y, { tone: 0.7 }); for (const x of [76, 84, 92]) p.line(L, 2, x - 2, 85, x + 2, 93, 1.2); };
const gold = (p) => { for (const [x, y] of [[72, 98], [84, 99], [95, 97], [78, 90], [90, 89], [84, 81]]) p.paint(ellipse(x, y, 6, 4), Q, { tone: 1 }).paint(ellipse(x, y, 3, 1.6), G, { tone: 0.5, edge: false }); };
const fire = (p) => { p.paint(ellipse(82, 97, 17, 6), I, { tone: 0.4 }).paint(curve([[70, 95], [70, 82], [78, 72], [82, 60], [88, 74], [95, 84], [94, 95]]), Y, { tone: 1.2 }).paint(curve([[76, 95], [77, 86], [82, 76], [88, 87], [88, 95]]), Q, { tone: 1.6 }); };
const quiltOver = (p) => p.paint(curve([[-2, 104], [2, 86], [26, 80], [48, 84], [72, 80], [96, 86], [100, 104]]), K, { tone: 0.6, detail: checker(9) }).paint(limb(4, 86, 2.4, 94, 86, 2.4), C, { tone: 0.8 });
const star = (p) => { p.paint(shape([[82, 66], [86, 79], [99, 80], [88, 88], [93, 101], [82, 93], [71, 101], [76, 88], [65, 80], [78, 79]], { round: 0.1 }), Q, { tone: 1.2 }); };
const pebble = (p) => p.paint(curve([[66, 94], [68, 80], [82, 74], [97, 82], [98, 96], [84, 103]]), INK.stone, { tone: 0.7 }).line(I, 1, 74, 90, 91, 88, 1.6);

// ---- 묶음

const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 13, hair: B, ...more });
const pale = (more) => one({ skin: INK.pale, ...more });
const tan = (more) => one({ skin: INK.tan, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });
const kid = (more) => pale({ frame: [21, 67, 14], brow: -0.4, open: 7, thick: 2, nose: 7, mouth: 'smile', ...more });
const steppe = (cloth, trim, more) => tan({ frame: [23, 73, 14], hair: B, wear: kaftan(cloth, trim), hat: kipchak(cloth, trim, more?.hair ?? B), ...more });

const youth = one({ frame: [21, 72, 11], brow: 0, open: 6, thick: 3, mouth: 'smile', nose: 12, lip: 2, hair: B, wear: kaftan(K, G), hat: both(curled(B), pearls(K)), over: psalter() });
const king = one({ frame: [21, 75, 11], brow: 0.8, open: 5, thick: 4, mouth: 'smile', nose: 14, beard: 6, hair: B, wear: loros(K), hat: both(hairs(B), pearls(K)), over: psalter() });
const elder = one({ frame: [21, 77, 11], brow: 0, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 9, hair: E, wear: loros(K), hat: both(hairs(E), pearls(K)), over: both(wrinkles, psalter()) });

export const DAVIT = {
  davit: (p, team) => ({ young: youth, elder }[p.age] ?? king)(p, team),
  // ---- 왕과 함께한 사람들
  makaDT: tan({ skin: INK.skin, frame: [23, 71, 15], brow: -0.6, open: 6, mouth: 'smile', nose: 11, hair: L, wear: plain(D), hat: both(curled(L), kerchief(A, W)), over: (p) => { p.paint(shape([[64, 80], [98, 76], [101, 96], [67, 101]], { round: 0.1 }), R, { tone: 0.5 }).paint(shape([[66, 72], [95, 68], [98, 78], [68, 82]], { round: 0.1 }), V, { tone: 0.6 }).paint(limb(80, 68, 1.4, 86, 100, 1.4), D, { tone: 0.9 }); } }),
  nikaDT: one({ frame: [20, 73, 10], brow: 0.4, open: 5, mouth: 'smile', nose: 13, beard: 2, hair: L, wear: furs(V, H), hat: fez(L, L, H), under: bow }),
  gogaDT: one({ frame: [25, 74, 17], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 7, hair: Y, wear: furs(E, W), hat: shaggy(W, Y), under: axe }),
  tsotneDT: pale({ frame: [21, 72, 12], brow: -0.4, open: 6, mouth: 'smile', nose: 12, lip: 4, hair: L, wear: tabard(H, L), hat: spires(S, H), under: sword }),
  kakhaDT: tan({ skin: INK.skin, frame: [25, 74, 17], brow: 0.4, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 5, lip: 7, hair: B, wear: apron(K, L), hat: topknot(B, L), over: hammer }),
  giorgiDT: one({ frame: [19, 77, 9], brow: 0, open: 3, thick: 3, mouth: 'calm', nose: 16, beard: 10, hair: W, wear: collar(habit(B, N), G), hat: cowl(B), over: both(wrinkles, quill, ledger) }),
  arishianDT: one({ frame: [21, 74, 12], brow: 1.4, open: 4, mouth: 'smile', nose: 14, beard: 3, lip: 5, hair: B, wear: tabard(O, G), hat: spires(S, O), under: sword }),
  baramDT: one({ frame: [23, 74, 15], brow: -0.2, open: 5, mouth: 'smile', nose: 12, beard: 4, hair: L, wear: tabard(V, W), hat: mailed(I), under: spear }),
  kavtarDT: one({ frame: [22, 76, 14], brow: -0.8, open: 4, thick: 4, mouth: 'smile', nose: 15, lip: 9, hair: E, wear: cloak(O, G, mail), hat: hairs(E), over: both(wrinkles, (p) => p.paint(curve([[70, 104], [68, 88], [74, 74], [84, 66], [92, 70], [100, 82], [94, 88], [90, 104]]), H, { tone: 0.6 }).paint(curve([[84, 66], [76, 72], [68, 90], [64, 88], [70, 70]]), B, { tone: 0.6, detail: strands }).paint(limb(80, 84, 1.2, 97, 80, 1.2), R, { tone: 0.8 }).dot(B, 0, 87, 74, 2.2, 2.2)) }),
  teodoreDT: one({ frame: [21, 75, 12], brow: 1, open: 4, mouth: 'calm', nose: 14, beard: 5, hair: L, wear: tabard(N, G), hat: spires(S, N), under: both(spear, shieldB(N, G)) }),
  abuletiDT: one({ frame: [22, 74, 14], brow: 0.8, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 4, hair: B, wear: tabard(A, W), hat: mailed(S), under: sword }),
  ivaneDT: one({ frame: [21, 74, 12], brow: 1.2, open: 5, mouth: 'smile', nose: 14, lip: 6, hair: B, wear: cloak(P, G, scaled(G)), hat: spires(G, K), under: sword }),
  beshkenDT: one({ frame: [23, 75, 15], brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 6, hair: Y, wear: furs(R, W), hat: spires(I, W), under: spear }),
  demetreDT: one({ frame: [20, 72, 11], brow: 0.4, open: 6, mouth: 'smile', nose: 12, lip: 2, hair: B, wear: tabard(K, W), hat: both(curled(B), (p) => p.paint(shape([[25, 24], [71, 24], [71, 30], [25, 30]], { round: 0.2 }), G, { tone: 1.1 }).paint(ellipse(48, 27, 2.6, 2.6), K, { tone: 1, edge: false })), under: sword }),
  vacheDT: one({ frame: [20, 75, 10], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 16, beard: 6, hair: B, wear: tabard(Y, R), hat: spires(S, Y), under: spear }),
  atrakDT: steppe(V, H, { frame: [24, 75, 15], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 3, lip: 8, hair: E, over: wrinkles, under: bow, hat: kipchak(V, H, E) }),
  brotherDT: steppe(A, H, { frame: [22, 70, 13], brow: -0.6, open: 6, mouth: 'smile', nose: 10, under: bow }),
  simonDT: one({ frame: [20, 74, 10], brow: 0.4, open: 5, mouth: 'smile', nose: 14, beard: 4, hair: L, wear: collar(habit(B, F), G), hat: cowl(F), over: both(quill, letter) }),
  arsenDT: one({ frame: [18, 76, 8], brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 15, beard: 9, hair: E, wear: habit(L, D), hat: cowl(L), over: both(wrinkles, scroll) }),
  frankDT: pale({ frame: [22, 74, 14], brow: 1, open: 5, mouth: 'frown', nose: 13, beard: 3, lip: 5, hair: Q, wear: (p) => { mail(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), W, { tone: 0.6 }).paint(limb(48, 89, 2.2, 48, 104, 2.2), R, { tone: 0.8 }).paint(limb(39, 95, 2.2, 57, 95, 2.2), R, { tone: 0.8 }); }, hat: mailed(S), under: spear, over: scarred(33, 52) }),
  ossDT: one({ frame: [21, 76, 12], brow: -0.4, open: 3, thick: 4, mouth: 'calm', nose: 15, beard: 7, hair: Y, wear: furs(N, H), hat: shaggy(B, Y), over: sheep }),
  fifteenDT: one({ frame: [23, 73, 15], brow: 1.4, open: 6, thick: 4, mouth: 'shout', nose: 12, beard: 2, hair: B, wear: quilt(K, C), hat: hairs(B), under: sword, over: scarred(60, 54) }),
  ropeDT: tan({ skin: INK.skin, frame: [25, 73, 17], brow: -0.8, open: 4, mouth: 'smile', nose: 12, beard: 5, hair: L, wear: furs(C, W), hat: flapsOf(H, W), over: shovel }),
  // ---- 이야기 속 사람들
  fatherDT: one({ frame: [22, 76, 14], brow: -0.8, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 7, hair: L, wear: cloak(V, G, plain(H)), hat: both(hairs(L), pearls(V)), over: horn }),
  lipartDT: one({ frame: [20, 75, 10], brow: 1, open: 3, mouth: 'smile', nose: 16, beard: 4, lip: 6, hair: B, wear: fur(F, H), hat: fez(F, B, G), over: purse }),
  ioaneDT: one({ frame: [21, 77, 12], brow: 0, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 11, hair: W, wear: collar(gown(W), G), hat: (p) => mitre(p, W, G), over: both(wrinkles, staff) }),
  patientDT: pale({ frame: [19, 74, 9], brow: -0.8, open: 5, mouth: 'smile', nose: 14, beard: 3, hair: E, wear: linen(W), hat: hairs(E), over: both(wrinkles, quiltOver) }),
  purseDT: one({ frame: [24, 74, 16], brow: -0.6, open: 4, mouth: 'smile', nose: 13, beard: 4, hair: E, wear: robe(Q, L, null), hat: fez(L, E, Q), over: coins }),
  treeDT: tan({ skin: INK.skin, frame: [20, 73, 11], brow: -1, open: 7, mouth: 'shout', nose: 13, beard: 2, hair: L, wear: linen(D), hat: curled(L), over: branch }),
  tamarDT: lady({ frame: [20, 72, 10], brow: 0.2, open: 6, hair: B, wear: both(gown(A), beads), hat: both(fringe(B), hood(C), (p) => p.paint(shape([[26, 20], [70, 20], [70, 27], [26, 27]], { round: 0.2 }), G, { tone: 1.1 })), over: star }),
  kataDT: lady({ frame: [20, 71, 11], brow: -0.4, open: 7, nose: 9, hair: L, wear: both(gown(K), beads), hat: both(fringe(L), hood(Q), (p) => p.paint(shape([[26, 20], [70, 20], [70, 27], [26, 27]], { round: 0.2 }), E, { tone: 1.1 })), over: psalter(82, 90) }),
  gurandDT: lady({ skin: INK.skin, frame: [21, 73, 11], brow: 0.6, open: 5, thick: 3, nose: 11, hair: B, wear: both(gown(R), beads), hat: both(fringe(B), kipchak(R, G, B)), over: psalter(82, 91) }),
  farmerDT: tan({ skin: INK.skin, frame: [24, 73, 16], brow: -0.8, open: 6, mouth: 'smile', nose: 12, beard: 4, hair: Y, wear: plain(H), hat: fez(D, Y, L), over: pot }),
  khatibDT: tan({ frame: [20, 77, 10], brow: 0, open: 4, mouth: 'calm', nose: 15, beard: 9, hair: E, wear: robe(W, F, null), hat: wrap(W, { cap: F }), over: both(wrinkles, scroll) }),
  armenDT: one({ frame: [21, 76, 13], brow: -0.6, open: 4, thick: 4, mouth: 'frown', nose: 17, beard: 9, hair: B, wear: habit(B, B), hat: (p) => p.paint(shape([[24, 34], [25, 24], [48, -10], [71, 24], [72, 34], [48, 27]], { round: 0.12 }), B, { tone: 0.8 }), over: bread }),
  aniDT: one({ frame: [20, 75, 11], brow: -0.4, open: 5, mouth: 'smile', nose: 16, beard: 5, hair: E, wear: robe(R, C, null), hat: fez(C, E, R), over: both(wrinkles, keys) }),
  girlDT: kid({ hair: B, lash: true, wear: linen(Q), hat: fringe(B, K), over: pebble }),
  keeperDT: one({ frame: [22, 76, 13], brow: -0.4, open: 4, thick: 4, mouth: 'smile', nose: 14, lip: 8, hair: W, wear: plain(N), hat: fez(L, W, L), over: both(wrinkles, keys) }),
  // ---- 카헤티
  kvirikeDT: one({ frame: [20, 77, 10], brow: 0.2, open: 4, mouth: 'calm', nose: 14, beard: 8, hair: W, wear: loros(O), hat: both(hairs(W), pearls(O)), over: wrinkles, under: sword }),
  zedaDT: one({ frame: [24, 73, 16], brow: -1, open: 6, mouth: 'frown', nose: 12, beard: 2, hair: Y, wear: quilt(O, C), hat: spires(I, O), under: spear }),
  asamDT: one({ frame: [23, 75, 15], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 6, hair: B, wear: cloak(O, G, mail), hat: hairs(B), under: sword }),
  shotaDT: one({ frame: [19, 72, 10], brow: -0.8, open: 6, mouth: 'smile', nose: 13, lip: 3, hair: B, wear: tabard(O, C), hat: curled(B), under: spear }),
  // ---- 간자와 솜히티
  atabegDT: tan({ frame: [21, 75, 12], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 5, wear: cloak(J, G, scaled(S)), hat: wrap(J, { cap: S, jewel: Q }), under: scimitar }),
  kakhDT: one({ frame: [22, 74, 13], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 13, lip: 6, hair: L, wear: tabard(O, J), hat: mailed(I), under: axe }),
  loreDT: tan({ frame: [23, 76, 15], brow: 1.2, open: 3, mouth: 'frown', nose: 14, beard: 7, hair: E, wear: scaled(I), hat: wrap(J), under: spear, over: wrinkles }),
  cliffDT: tan({ frame: [21, 72, 13], brow: 0.8, open: 5, mouth: 'smile', nose: 12, beard: 2, wear: quilt(J, W), hat: spires(S, J), under: shieldB(J, Q) }),
  agaraDT: tan({ frame: [20, 74, 11], brow: 1.6, open: 5, mouth: 'shout', nose: 14, beard: 4, lip: 5, wear: robe(J, G, null), hat: wrap(W, { cap: J, tail: true }), under: scimitar }),
  granDT: tan({ frame: [21, 77, 12], brow: -0.8, open: 2, thick: 4, mouth: 'smile', nose: 15, beard: 9, hair: W, wear: hooded(J, L), hat: wrap(D), over: both(wrinkles, laundry) }),
  aqsunDT: tan({ frame: [22, 75, 13], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 13, lip: 9, wear: cloak(J, W, scaled(G)), hat: spires(G, J), under: tug }),
  letterDT: tan({ frame: [19, 73, 9], brow: 0, open: 5, mouth: 'smile', nose: 14, beard: 2, lip: 3, wear: robe(J, Q, null), hat: wrap(J, { cap: Q, tail: true }), over: letter }),
  gagDT: tan({ frame: [24, 75, 16], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 6, wear: furs(J, H), hat: wrap(J, { cap: I }), under: axe }),
  sixDT: tan({ frame: [20, 72, 12], brow: -1, open: 6, mouth: 'frown', nose: 12, hair: L, wear: kaftan(J, C), hat: fez(J, L, C), over: keys }),
  // ---- 투르크의 천막들
  sultanDT: tan({ frame: [22, 75, 13], brow: 1.6, open: 3, thick: 4, mouth: 'calm', nose: 13, beard: 4, lip: 7, wear: cloak(T, G, scaled(S)), hat: wrap(T, { cap: S, jewel: R, high: 1 }), under: scimitar }),
  earlyDT: tan({ frame: [21, 72, 13], brow: -0.8, open: 6, mouth: 'shout', nose: 11, lip: 3, wear: kaftan(T, W), hat: flapsOf(L, H), under: bow }),
  taoDT: tan({ frame: [24, 76, 16], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 6, wear: furs(T, W), hat: flapsOf(R, W), under: spear }),
  stoveDT: tan({ frame: [23, 73, 16], brow: -0.4, open: 3, mouth: 'smile', nose: 12, beard: 3, hair: E, wear: plain(T), hat: fez(R, E, T), over: both(wrinkles, fire) }),
  araxDT: tan({ frame: [21, 74, 12], brow: 1.6, open: 4, mouth: 'smile', nose: 13, lip: 8, wear: scaled(L), hat: spires(S, T), under: bow }),
  newsDT: tan({ frame: [20, 73, 11], brow: -1, open: 6, mouth: 'shout', nose: 12, beard: 2, wear: kaftan(D, T), hat: flapsOf(T, D), under: scimitar }),
  botoraDT: tan({ frame: [23, 74, 14], brow: 0.4, open: 2, thick: 4, mouth: 'frown', nose: 13, beard: 3, lip: 6, wear: furs(T, H), hat: topknot(B, T), under: bow }),
  spyDT: tan({ frame: [18, 73, 8], brow: -0.4, open: 7, thick: 2, mouth: 'smile', nose: 15, chin: 2, wear: hooded(H, T), hat: hood(H), over: horn }),
  ashorDT: tan({ frame: [22, 76, 13], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 8, hair: E, wear: cloak(T, W, mail), hat: flapsOf(T, W), over: wrinkles, under: spear }),
  potDT: tan({ frame: [25, 73, 18], brow: -0.8, open: 5, mouth: 'smile', nose: 11, beard: 3, wear: apron(T, C), hat: kerchief(W, T), over: bowlOf }),
  sevDT: tan({ frame: [21, 74, 11], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 14, lip: 5, wear: scaled(I), hat: flapsOf(I, T), under: bow, over: scarred(33, 53) }),
  backDT: tan({ frame: [23, 75, 15], brow: 0.8, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 5, hair: E, wear: furs(L, T), hat: fez(T, E, H), under: spear }),
  khunanDT: tan({ frame: [21, 75, 12], brow: 1.4, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 5, wear: cloak(R, T, scaled(S)), hat: spires(G, R), under: tug }),
  snowDT: tan({ frame: [22, 72, 14], brow: -1, open: 7, mouth: 'shout', nose: 11, lip: 2, wear: furs(W, T), hat: flapsOf(T, W), under: scimitar }),
  bardaDT: tan({ frame: [22, 75, 14], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 7, wear: robe(T, Q, null), hat: wrap(C, { cap: T, jewel: A }), under: scimitar }),
  floodDT: tan({ frame: [20, 73, 11], brow: 0, open: 5, mouth: 'smile', nose: 13, beard: 2, hair: L, wear: kaftan(A, T), hat: flapsOf(T, L), over: (p) => { p.paint(curve([[64, 92], [74, 82], [88, 82], [97, 90], [88, 99], [74, 99]]), E, { tone: 0.7, detail: checker(3) }).paint(shape([[95, 90], [105, 82], [105, 99]], { round: 0.2 }), E, { tone: 0.4 }).dot(B, 0, 71, 88, 2, 2); } }),
  oltiDT: tan({ frame: [23, 76, 14], brow: 1.6, open: 4, thick: 5, mouth: 'frown', nose: 14, beard: 7, hair: E, wear: cloak(T, R, scaled(I)), hat: wrap(R, { cap: S }), over: wrinkles, under: spear }),
  wellDT: tan({ frame: [22, 76, 14], brow: -0.8, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 6, hair: W, wear: plain(T), hat: fez(H, W, T), over: both(wrinkles, bucket) }),
  // ---- 트빌리시와 드마니시
  chaseDT: tan({ frame: [21, 74, 12], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 14, beard: 3, wear: scaled(S), hat: wrap(F, { cap: S }), under: scimitar }),
  cowDT: tan({ frame: [24, 72, 17], brow: -0.8, open: 7, mouth: 'shout', nose: 11, beard: 2, wear: sleeve(F, C), hat: fez(F, B, W), over: cow }),
  councilDT: tan({ frame: [19, 73, 10], brow: -0.8, open: 5, mouth: 'frown', nose: 15, beard: 2, lip: 3, wear: collar(robe(F, G, null), G), hat: wrap(F, { cap: G }), over: ledger }),
  tifgateDT: tan({ frame: [25, 75, 17], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 5, wear: quilt(F, W), hat: spires(S, F), under: both(spear, shieldB(F, G)) }),
  dmanDT: tan({ frame: [21, 76, 12], brow: 1, open: 3, mouth: 'calm', nose: 15, beard: 7, hair: E, wear: scaled(G), hat: wrap(F, { cap: S, tail: true }), over: wrinkles, under: scimitar }),
  blackDT: tan({ frame: [22, 74, 14], brow: -1, open: 6, mouth: 'frown', nose: 13, beard: 4, wear: robe(B, F, null), hat: wrap(F), over: both(soot, purse) }),
  // ---- 시르반과 데르벤트
  qabalaDT: tan({ frame: [22, 75, 13], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 5, lip: 5, wear: scaled(G), hat: wrap(Z, { cap: G }), under: scimitar }),
  treasDT: tan({ frame: [25, 74, 18], brow: -1, open: 6, mouth: 'frown', nose: 12, beard: 3, wear: robe(Z, R, null), hat: fez(Z, B, R), over: gold }),
  gulDT: tan({ frame: [20, 75, 11], brow: 0.8, open: 4, mouth: 'smile', nose: 15, beard: 6, wear: collar(cloak(Z, R, robe(C, Z, null)), G), hat: wrap(C, { cap: Z, jewel: R, high: 1 }), under: scimitar }),
  fanDT: tan({ frame: [24, 74, 16], brow: -0.8, open: 2, mouth: 'smile', nose: 12, beard: 4, hair: E, wear: sleeve(Z, W), hat: desert(W, Z), over: fan }),
  bigritDT: tan({ frame: [23, 76, 14], brow: 1.8, open: 4, thick: 5, mouth: 'calm', nose: 14, beard: 8, wear: cloak(Z, B, scaled(I)), hat: spires(I, Z), under: spear }),
  lastgDT: tan({ frame: [21, 73, 13], brow: -0.4, open: 7, mouth: 'shout', nose: 12, beard: 2, hair: L, wear: quilt(Z, L), hat: wrap(Z), over: keys }),
  darbDT: tan({ frame: [22, 75, 13], brow: 1.4, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 5, hair: B, wear: cloak(P, G, mail), hat: spires(S, P), under: both(scimitar, shieldB(P, G)) }),
  lezgiDT: one({ frame: [24, 74, 15], brow: 1, open: 4, thick: 4, mouth: 'shout', nose: 15, beard: 7, hair: Y, wear: furs(P, B), hat: shaggy(B, Y), under: axe }),
  // ---- 일가지의 연합군
  ilghaziDT: tan({ frame: [23, 76, 15], brow: 1.8, open: 3, thick: 5, mouth: 'smile', nose: 14, beard: 6, lip: 7, hair: E, wear: cloak(X, G, scaled(S)), hat: wrap(X, { cap: G, jewel: R, high: 1 }), over: wrinkles, under: scimitar }),
  dubaysDT: tan({ frame: [20, 75, 10], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 16, beard: 4, wear: robe(W, X, null), hat: desert(W, X), under: spear }),
  kentoghDT: tan({ frame: [21, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 5, lip: 6, wear: collar(cloak(X, W, scaled(G)), G), hat: spires(G, X), under: bow }),
};
