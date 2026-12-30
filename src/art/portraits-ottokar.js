import { INK } from './palette.js';
import { banner, bald, both, cloak, curled, furs, knit, lamellae, linen, pearls, purse, roll, shaggy, shieldB, spangen } from './portraits-belisarius.js';
import { apron, beads, crossbow, hammer, hood, kerchief, keys } from './portraits-charlesbold.js';
import { jewel, peaked, plain, scales, scarf, stole, woven } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { bowls, coronal, fur, habit, kettles, mitre, quill, shaved } from './portraits-jeanne.js';
import { book, bow, greats, hairs, mail, mailed, nasals, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 오타카르 2세 편의 인물. 왕의 얼굴을 그대로 옮긴 그림은 없다. 관과 사슬 두건, 통 모양 투구, 사자 무늬 방패는 13세기의 인장과 이웃 나라의 책 그림을 넓게 참고했다.
// 한쪽 눈을 가린 아버지 왕은 연대기의 말을 따랐다. 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night, T = INK.stone;
const Z = INK.premysl, K = INK.vaclav, U = INK.wittel, J = INK.samb, M = INK.krain, F = INK.rudolf, O = INK.arpad;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 쓴 것과 입은 것

// 사슬 옷 위의 겉옷. sign은 가슴의 무늬
export const coat = (cloth, mark = null, sign = 'bar') => (p) => {
  mail(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth, { tone: 0.6, detail: (x) => (mod(x, 11) === 0 ? -0.8 : 0.1) });
  if (sign === 'bar' && mark) p.paint(limb(12, 94, 3.4, 84, 94, 3.4), mark, { tone: 0.8, edge: false });
  if (sign === 'cross') p.paint(limb(48, 89, 2.4, 48, 104, 2.4), mark, { tone: 0.8 }).paint(limb(39, 95, 2.4, 57, 95, 2.4), mark, { tone: 0.8 });
  if (sign === 'bend') p.paint(limb(20, 84, 3, 74, 104, 3), mark, { tone: 0.8 });
  if (sign === 'check') for (let r = 0; r < 3; r += 1) for (let c = 0; c < 6; c += 1) if ((r + c) % 2) p.paint(shape([[18 + c * 11, 84 + r * 7], [27 + c * 11, 84 + r * 7], [25 + c * 11, 91 + r * 7], [16 + c * 11, 91 + r * 7]], { round: 0.02 }), mark, { tone: 0.7, edge: false });
  if (sign === 'rose') for (const [x, y] of [[28, 92], [48, 97], [68, 92]]) { for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + Math.cos(k * 1.257 - 1.57) * 3.6, y + Math.sin(k * 1.257 - 1.57) * 3.6, 2.6, 2.6), mark, { tone: 0.8 }); p.paint(ellipse(x, y, 1.8, 1.8), Q, { tone: 1.1 }); }
  // 꼬리가 둘인 사자
  if (sign === 'lion') p.paint(curve([[41, 104], [40, 97], [43, 92], [49, 91], [52, 95], [51, 104]]), mark, { tone: 0.8 }).paint(ellipse(45, 88, 4.6, 4.2), mark, { tone: 1 }).paint(ellipse(43.6, 87.4, 0.9, 0.9), B, { tone: 0, edge: false }).paint(limb(41, 95, 1.4, 34, 91, 1.2), mark, { tone: 0.9 }).paint(limb(52, 100, 1.2, 60, 93, 1.2), mark, { tone: 0.9 }).paint(limb(60, 93, 1.2, 57, 86, 1.2), mark, { tone: 1 }).paint(limb(60, 93, 1.2, 65, 87, 1.2), mark, { tone: 1 });
  if (sign === 'eagle') p.paint(curve([[48, 86], [52, 92], [66, 88], [62, 98], [52, 100], [48, 104], [44, 100], [34, 98], [30, 88], [44, 92]]), mark, { tone: 0.8 });
};
const ermine = (base) => both(base, (p) => p.paint(curve([[22, 82], [36, 74], [48, 88], [60, 74], [74, 82], [63, 93], [48, 98], [33, 93]]), W, { tone: 0.9, detail: (x, y) => (mod(x * 1.1, 9) === 0 && mod(y, 7) < 3 ? -2.6 : 0.2) }));
// 백합 네 송이를 세운 관
const lily = (hair, gem = R) => (p) => {
  hairs(hair)(p); p.paint(curve([[22, 32], [23, 23], [34, 18], [48, 16], [62, 18], [73, 23], [74, 32], [62, 28], [48, 26], [34, 28]]), Q, { tone: 0.8 });
  for (const [x, y, k] of [[28, 21, 0.8], [48, 16, 1.1], [68, 21, 0.8]]) p.paint(curve([[x - 3 * k, y + 2], [x - 7 * k, y - 4 * k], [x - 2.6 * k, y - 5 * k], [x, y - 13 * k], [x + 2.6 * k, y - 5 * k], [x + 7 * k, y - 4 * k], [x + 3 * k, y + 2]]), Q, { tone: 1 });
  p.paint(ellipse(48, 21.6, 3, 2.6), gem, { tone: 1.1 }).paint(ellipse(34, 23.4, 2, 2), A, { tone: 1 }).paint(ellipse(62, 23.4, 2, 2), A, { tone: 1 });
};
const crownMail = (metal, gem = R) => (p, team) => { mailed(metal)(p, team); coronal(p, gem); };
// 한쪽 눈을 가린 띠
const patchEye = (p) => p.paint(limb(24, 34, 1.1, 74, 44, 1.1), B, { tone: 0.4 }).paint(ellipse(60, 43, 6.4, 5), B, { tone: 0.6 });
const kuman = (felt, trim) => (p) => { peaked(felt, trim, B)(p); for (const x of [19, 77]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(x + (k % 2), 46 + k * 7, 3, 4.2), B, { tone: 0.6 + (k % 2) * 0.4 }); };
const veilO = (cloth, inner = W) => (p) => { hood(cloth)(p); p.paint(curve([[25, 40], [28, 26], [48, 20], [68, 26], [71, 40], [62, 31], [48, 28], [34, 31]]), inner, { tone: 1 }); };
const wimple = (cloth, gem) => (p) => { scarf(cloth, L)(p); coronal(p, gem); };
const greenCross = (p) => p.paint(limb(28, 86, 1.8, 28, 100, 1.8), V, { tone: 1.1 }).paint(limb(22, 92, 1.8, 34, 92, 1.8), V, { tone: 1.1 });
const oakleaf = (hair) => (p) => { hairs(hair)(p); for (let k = 0; k < 7; k += 1) p.paint(ellipse(25 + k * 7.6, 25 - Math.sin(k / 6 * Math.PI) * 9, 4.6, 2.8, k * 24 - 70), V, { tone: 0.6 + (k % 2) * 0.5 }); };

// ---- 손에 든 것

// 도장이 찍힌 저울추
const weightO = (p) => p.paint(curve([[76, 80], [75, 72], [84, 68], [93, 72], [92, 80], [88, 79], [88, 75], [84, 73.4], [80, 75], [80, 79]]), I, { tone: 0.9 }).paint(shape([[70, 80], [98, 80], [102, 104], [66, 104]], { round: 0.12 }), G, { tone: 0.8, detail: (x, y) => (mod(x + y, 9) === 0 ? -0.6 : 0.1) }).paint(ellipse(84, 92, 7.4, 7.4), Q, { tone: 0.9 }).paint(limb(84, 88, 1.3, 84, 97, 1.3), L, { tone: 0.4 }).paint(limb(79.6, 91, 1.3, 88.4, 91, 1.3), L, { tone: 0.4 });
const loafO = (p) => p.paint(curve([[62, 98], [64, 86], [76, 80], [92, 80], [101, 88], [100, 100], [82, 105]]), Y, { tone: 0.7, detail: (x, y) => (mod(x * 1.3 + y * 0.6, 12) === 0 ? 1.2 : 0) }).paint(limb(74, 85, 1.2, 78, 93, 1.2), C, { tone: 0.8 }).paint(limb(83, 84, 1.2, 87, 92, 1.2), C, { tone: 0.8 });
const letterO = (p) => p.paint(shape([[64, 76], [98, 73], [101, 99], [67, 102]], { round: 0.06 }), C, { tone: 0.9, detail: (x, y) => (mod(y + x * 0.1, 6) === 0 && x < 92 ? -1.4 : 0.2) }).paint(ellipse(90, 97, 4, 3.6), R, { tone: 0.9 });
const deed = (p) => p.paint(shape([[62, 70], [99, 66], [102, 96], [65, 100]], { round: 0.04 }), D, { tone: 1, detail: (x, y) => (mod(y + x * 0.1, 5) === 0 && x > 66 && x < 96 ? -1.3 : 0.2) }).paint(limb(80, 98, 1, 80, 104, 1), R, { tone: 0.8 }).paint(ellipse(81, 103, 5.4, 4.6), Q, { tone: 1 });
const cup = (p) => p.paint(curve([[72, 76], [96, 74], [94, 88], [87, 93], [88, 100], [95, 103], [76, 104], [82, 100], [82, 93], [74, 89]]), E, { tone: 0.9 }).paint(ellipse(84, 75, 12, 2.8), A, { tone: 1 });
const boot = (p) => p.paint(curve([[72, 70], [86, 68], [87, 86], [98, 92], [101, 100], [72, 103]]), L, { tone: 0.8 }).paint(limb(72, 101, 2, 101, 100, 2), B, { tone: 0.8 }).paint(limb(74, 74, 1.4, 86, 72, 1.4), Y, { tone: 1 });
const toyhorse = (p) => p.paint(curve([[66, 90], [68, 82], [80, 82], [84, 70], [92, 66], [97, 74], [91, 78], [92, 92], [86, 91], [74, 91]]), D, { tone: 0.8 }).paint(ellipse(90, 71, 1, 1), B, { tone: 0, edge: false }).paint(limb(66, 95, 1.6, 94, 95, 1.6), L, { tone: 0.7 }).paint(ellipse(71, 99, 4.4, 4.4), R, { tone: 0.8 }).paint(ellipse(89, 99, 4.4, 4.4), R, { tone: 0.8 });
const scoreO = (p) => { p.paint(shape([[64, 74], [99, 72], [101, 100], [66, 103]], { round: 0.05 }), C, { tone: 1 }); for (const y of [80, 88, 96]) for (const d of [0, 2, 4]) p.paint(limb(68, y + d, 0.4, 97, y + d - 1, 0.4), R, { tone: 0.6, edge: false }); for (const [x, y] of [[72, 81], [78, 83], [85, 79], [92, 82], [74, 90], [83, 88], [90, 91], [71, 98], [80, 96], [88, 98]]) p.paint(ellipse(x, y, 1.5, 1.4), B, { tone: 0.2, edge: false }); };
const rein = (p) => p.paint(curve([[64, 104], [70, 84], [84, 70], [98, 74], [100, 86], [86, 86], [84, 104]]), L, { tone: 0.5, detail: strands }).paint(limb(80, 78, 1.2, 96, 82, 1.2), Z, { tone: 1 }).paint(ellipse(88, 76, 1.6, 1.6), B, { tone: 0 });
const herbO = (p) => { for (const [a, b, t] of [[72, 62, 0.5], [82, 56, 1], [92, 63, 0.7]]) { p.paint(limb(82, 104, 1, a, b, 0.8), V, { tone: 0.4 }); for (let k = 0; k < 4; k += 1) for (const d of [-3, 3]) p.paint(ellipse(a + d, b + k * 5, 3, 1.8, d * 12), V, { tone: t }); p.paint(ellipse(a, b - 2, 2.4, 2.4), W, { tone: 1 }); } };
const saw = (p) => p.paint(shape([[66, 84], [100, 60], [102, 68], [70, 96]], { round: 0.02 }), S, { tone: 0.9, detail: (x, y) => (mod(x, 4) === 0 && y > 70 ? -0.6 : 0.2) }).paint(ellipse(67, 92, 5, 6), L, { tone: 0.8 });
const needle = (p) => p.paint(limb(68, 100, 0.7, 94, 72, 0.5), S, { tone: 1.4 }).paint(curve([[70, 98], [78, 102], [88, 96], [98, 101], [98, 103], [88, 98.6], [78, 104], [69, 100]]), R, { tone: 0.8 });
const cowbell = (p) => p.paint(shape([[74, 78], [92, 78], [97, 100], [69, 100]], { round: 0.1 }), G, { tone: 0.8 }).paint(curve([[78, 78], [78, 71], [88, 71], [88, 78], [85, 78], [85, 74], [81, 74], [81, 78]]), G, { tone: 1.1 }).paint(ellipse(83, 102, 3, 3), I, { tone: 0.6 });

// ---- 묶음

const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 13, hair: B, ...more });
const pale = (more) => one({ skin: INK.pale, nose: 12, hair: L, ...more });
const nomad = (more) => person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 3, thick: 4, nose: 12, hair: B, lip: 7, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });

const youth = pale({ frame: [21, 73, 12], brow: 0.8, open: 5, thick: 3, mouth: 'calm', nose: 13, hair: L, wear: coat(Z, W, 'lion'), hat: hairs(L), under: sword });
const king = pale({ frame: [22, 75, 13], brow: 1.2, open: 5, thick: 4, mouth: 'calm', nose: 14, beard: 4, lip: 5, hair: L, wear: coat(Z, W, 'lion'), hat: crownMail(S, R), under: spear, over: weightO });

export const OTTOKAR = {
  ottokar: (p, team) => (p.age === 'young' ? youth : king)(p, team),
  // ---- 함께한 사람들
  ctiborOT: pale({ frame: [23, 75, 14], brow: 0, open: 5, mouth: 'smile', nose: 14, beard: 7, lip: 9, hair: Y, wear: coat(V, W, 'bend'), hat: both(hairs(Y), jewel(V)), under: sword }),
  hermanOT: pale({ frame: [22, 74, 13], brow: -0.4, open: 5, mouth: 'calm', nose: 13, beard: 3, hair: L, wear: coat(A, Q), hat: kettles(S, A), over: keys }),
  irkaOT: pale({ frame: [20, 73, 11], brow: 0.2, open: 6, mouth: 'smile', nose: 12, hair: Y, wear: linen(V), hat: knit(R, L), over: rein }),
  hynekOT: one({ frame: [22, 74, 13], brow: 0.8, open: 3, mouth: 'smile', nose: 14, beard: 2, lip: 7, hair: L, wear: furs(V, H), hat: hood(V), under: crossbow }),
  baraOT: pale({ frame: [24, 73, 14], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 12, lash: true, hair: Y, wear: apron(N, L), hat: kerchief(R, Y), over: hammer }),
  masaOT: lady({ frame: [21, 73, 11], brow: 0.8, open: 5, nose: 11, hair: L, wear: both(linen(D), beads), hat: kerchief(V, L), over: herbO }),
  jakubOT: pale({ frame: [19, 74, 9], brow: -0.2, open: 6, thick: 2, mouth: 'smile', nose: 14, hair: D, wear: plain(N), hat: bowls(D), over: both(quill, letterO) }),
  vokOT: pale({ frame: [23, 74, 14], brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 5, lip: 7, hair: L, wear: coat(W, R, 'rose'), hat: mailed(S), under: both(sword, shieldB(W, R)) }),
  smilOT: pale({ frame: [22, 75, 13], brow: 1.2, open: 4, mouth: 'calm', nose: 14, beard: 6, hair: D, wear: coat(B, Q, 'bend'), hat: nasals(S, Q), over: purse }),
  albOT: one({ frame: [23, 75, 14], brow: 1.4, mouth: 'frown', nose: 14, beard: 8, hair: I, wear: coat(Q, B), hat: mailed(I), under: spear, over: wrinkles }),
  heinOT: one({ frame: [22, 74, 13], brow: 1, open: 5, mouth: 'calm', nose: 14, beard: 4, hair: L, wear: coat(Q, B), hat: spangen({ metal: S, band: Q }), under: shieldB(Q, B) }),
  benesOT: pale({ frame: [24, 74, 16], brow: 1.6, open: 4, mouth: 'frown', nose: 13, beard: 5, lip: 8, hair: Y, wear: coat(A, W, 'bend'), hat: nasals(I, A), under: sword }),
  burkOT: pale({ frame: [23, 76, 14], brow: 0.6, open: 4, mouth: 'calm', nose: 14, beard: 9, hair: I, wear: coat(R, W, 'bend'), hat: kettles(I, R), under: spear, over: keys }),
  poppoOT: pale({ frame: [21, 76, 12], brow: 1.8, open: 4, mouth: 'frown', nose: 15, beard: 10, lip: 7, hair: E, wear: coat(W, B, 'cross'), hat: mailed(S), under: shieldB(W, B) }),
  brandOT: pale({ frame: [22, 74, 13], brow: 0.8, open: 5, mouth: 'smile', nose: 13, beard: 4, hair: Y, wear: coat(W, R, 'eagle'), hat: greats(S, R), under: banner(R) }),
  brunoOT: pale({ frame: [21, 76, 11], brow: 0.4, open: 4, mouth: 'smile', nose: 15, beard: 5, hair: I, wear: both(mail, stole(R)), hat: (p) => mitre(p, W, Q), over: both(wrinkles, staff) }),
  jarosOT: pale({ frame: [24, 74, 16], brow: 0.8, open: 6, thick: 5, mouth: 'smile', nose: 13, beard: 6, lip: 9, hair: L, wear: lamellae(S, Z), hat: greats(S, Z), under: spear }),
  hwroOT: one({ frame: [21, 74, 12], brow: 2, open: 5, mouth: 'shout', nose: 14, beard: 3, hair: B, wear: coat(Q, B, 'eagle'), hat: crownMail(S, V), under: sword }),
  paltOT: one({ frame: [24, 73, 15], brow: 0.2, open: 4, mouth: 'smile', nose: 14, beard: 3, hair: I, wear: both(cloak(R, H, linen(N))), hat: roll(R, I), over: purse }),
  ulriOT: pale({ frame: [22, 73, 13], brow: 1.2, open: 5, mouth: 'smile', nose: 12, beard: 2, hair: Y, wear: coat(N, W, 'cross'), hat: spangen({ metal: S, band: N, plume: W }), under: sword }),
  milotaOT: one({ frame: [22, 75, 13], brow: 1, open: 3, mouth: 'calm', nose: 15, beard: 6, lip: 5, hair: B, wear: coat(T, B, 'bend'), hat: mailed(I), under: shieldB(T, B) }),
  ondraOT: pale({ frame: [22, 74, 14], brow: 0, open: 6, mouth: 'smile', nose: 13, beard: 4, hair: L, wear: both(cloak(A, Q, linen(C))), hat: both(curled(L), jewel(A)), over: keys }),
  mikulOT: pale({ frame: [21, 73, 12], brow: 0.8, open: 5, mouth: 'calm', nose: 13, beard: 1, hair: L, wear: coat(W, R), hat: mailed(S), under: both(sword, shieldB(W, R)) }),
  leskOT: pale({ frame: [21, 73, 13], brow: 0.6, open: 5, mouth: 'smile', nose: 12, beard: 1, lip: 6, hair: D, wear: coat(D, B, 'eagle'), hat: nasals(S, D), under: spear }),
  // ---- 1248년의 왕의 군대
  boresOT: pale({ frame: [23, 75, 14], brow: 1.4, open: 5, thick: 4, mouth: 'smile', nose: 14, beard: 7, hair: I, wear: coat(K, W, 'cross'), hat: spangen({ metal: S, band: K, nasal: true }), under: sword }),
  ogerOT: pale({ frame: [21, 77, 12], brow: 1, open: 4, mouth: 'smile', nose: 15, beard: 11, lip: 10, hair: E, wear: coat(K, Q, 'check'), hat: hairs(E), under: spear, over: scarred(36, 50) }),
  havelOT: pale({ frame: [22, 74, 13], brow: 0.4, open: 5, mouth: 'frown', nose: 13, beard: 4, hair: L, wear: coat(K, D), hat: kettles(S, K), under: shieldB(K, D) }),
  // ---- 바이에른
  chamOT: pale({ frame: [24, 75, 15], brow: 1.2, mouth: 'frown', nose: 13, beard: 6, hair: D, wear: coat(U, W, 'check'), hat: kettles(I, U), over: keys }),
  regenOT: pale({ frame: [21, 73, 12], brow: 1.6, open: 5, mouth: 'shout', nose: 13, hair: Y, wear: coat(U, W, 'bend'), hat: nasals(S, U), over: cowbell }),
  ludwOT: pale({ frame: [22, 75, 12], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 6, hair: B, wear: coat(U, W, 'check'), hat: crownMail(S, A), under: sword }),
  hebaOT: pale({ frame: [21, 73, 12], brow: 0.8, open: 5, mouth: 'smile', nose: 14, beard: 2, hair: B, wear: coat(W, U, 'check'), hat: both(hairs(B), jewel(A)), under: banner(U) }),
  staufOT: pale({ frame: [23, 76, 14], brow: 0.4, open: 4, mouth: 'frown', nose: 14, beard: 9, hair: E, wear: coat(U, Q), hat: mailed(I), under: spear, over: wrinkles }),
  nittOT: pale({ frame: [20, 73, 11], brow: 1, open: 6, mouth: 'shout', nose: 12, beard: 1, hair: L, wear: linen(U), hat: hood(U), under: crossbow }),
  // ---- 잠비아
  rudaOT: pale({ frame: [23, 75, 14], brow: 1.4, open: 5, mouth: 'frown', nose: 13, beard: 10, lip: 9, hair: Y, wear: furs(J, H), hat: spangen({ metal: I, band: J }), under: spear }),
  oakOT: pale({ frame: [21, 77, 11], brow: 1.8, open: 5, mouth: 'frown', nose: 15, beard: 13, hair: W, wear: linen(J), hat: oakleaf(W), over: both(wrinkles, staff) }),
  // ---- 헝가리
  kumOT: nomad({ wear: furs(O, G), hat: kuman(O, H), under: bow }),
  posOT: one({ frame: [23, 75, 14], brow: 1.2, mouth: 'frown', nose: 13, beard: 7, lip: 8, hair: B, wear: coat(O, W), hat: kettles(I, O), under: spear }),
  gateOT: one({ frame: [24, 74, 16], brow: 0.8, open: 6, mouth: 'shout', nose: 14, beard: 2, lip: 11, hair: B, wear: coat(O, D), hat: nasals(I, O), over: keys }),
  wiesOT: pale({ frame: [22, 74, 13], brow: 1.6, mouth: 'shout', nose: 13, beard: 4, hair: L, wear: coat(D, O, 'cross'), hat: mailed(I), under: shieldB(O, W) }),
  rivOT: one({ frame: [21, 73, 12], brow: 0.2, open: 5, mouth: 'smile', nose: 13, beard: 1, lip: 8, hair: B, wear: furs(O, L), hat: shaggy(O, H), under: sword }),
  sopOT: pale({ frame: [21, 76, 12], brow: -0.6, open: 5, mouth: 'calm', nose: 14, beard: 6, hair: E, wear: coat(O, Q, 'cross'), hat: kettles(S, O), over: both(wrinkles, keys) }),
  ivanOT: one({ frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 15, beard: 5, lip: 9, hair: B, wear: both(cloak(O, H, scales(S, O))), hat: spangen({ metal: S, band: O, plume: R }), under: spear }),
  // ---- 크라인
  laibOT: one({ frame: [23, 74, 14], brow: 1, mouth: 'frown', nose: 14, beard: 7, hair: L, wear: coat(M, W, 'eagle'), hat: kettles(I, M), under: spear }),
  landOT: pale({ frame: [21, 73, 12], brow: 1.4, open: 5, mouth: 'shout', nose: 13, beard: 2, hair: Y, wear: coat(M, Q), hat: nasals(S, M), over: saw }),
  // ---- 루돌프의 군대
  maisOT: pale({ frame: [22, 74, 13], brow: 1, open: 5, mouth: 'smile', nose: 13, beard: 4, hair: L, wear: coat(F, B, 'cross'), hat: mailed(S), under: shieldB(F, B) }),
  drosOT: pale({ frame: [20, 74, 11], brow: 1.2, open: 3, mouth: 'smile', nose: 14, beard: 3, hair: D, wear: linen(F), hat: hood(L), under: crossbow }),
  rudoOT: pale({ frame: [20, 77, 9], brow: 0, open: 4, thick: 2, mouth: 'calm', nose: 18, beard: 0, hair: E, wear: linen(T), hat: both(hairs(E), (p) => coronal(p, A)), over: both(wrinkles, needle) }),
  csakOT: one({ frame: [22, 74, 13], brow: 1.4, open: 4, mouth: 'smile', nose: 13, beard: 3, lip: 10, hair: B, wear: scales(S, F), hat: spangen({ metal: S, band: F, plume: W }), under: bow }),
  haslOT: pale({ frame: [21, 78, 12], brow: 1.6, open: 4, mouth: 'shout', nose: 15, beard: 13, hair: W, wear: coat(R, W), hat: mailed(S), under: banner(R), over: wrinkles }),
  hohenOT: pale({ frame: [21, 74, 12], brow: 0.4, open: 5, mouth: 'calm', nose: 13, beard: 3, hair: Y, wear: coat(F, W, 'check'), hat: both(curled(Y), jewel(R)), over: letterO }),
  kapeOT: pale({ frame: [24, 74, 15], brow: -1, open: 5, thick: 4, mouth: 'frown', nose: 13, beard: 5, hair: L, wear: coat(F, R), hat: greats(S, F), under: spear }),
  // ---- 이야기 속 사람들
  breadOT: lady({ frame: [23, 74, 13], brow: 0, open: 4, nose: 13, hair: E, wear: apron(R, W), hat: kerchief(W, E), over: both(wrinkles, loafO) }),
  vaclavOT: pale({ frame: [23, 77, 14], brow: 1, open: 4, thick: 5, mouth: 'calm', nose: 15, beard: 9, lip: 6, hair: I, wear: ermine(linen(K)), hat: both(lily(I, A), patchEye), over: both(wrinkles, cup) }),
  margOT: lady({ frame: [20, 75, 10], brow: 0.2, open: 4, nose: 12, hair: I, wear: both(woven(R, W, B), pearls), hat: wimple(C, R), over: both(wrinkles, deed) }),
  sambOT: pale({ frame: [23, 75, 14], brow: -0.4, open: 5, mouth: 'calm', nose: 13, beard: 9, lip: 8, hair: D, wear: fur(R, W), hat: hairs(D), over: beads }),
  konrOT: pale({ frame: [23, 75, 14], brow: 0.6, open: 4, mouth: 'smile', nose: 15, beard: 0, hair: E, wear: both(cloak(N, Q, linen(W)), stole(Q)), hat: (p) => mitre(p, W, R), over: both(wrinkles, staff) }),
  subOT: pale({ frame: [21, 74, 12], brow: -0.8, open: 5, mouth: 'frown', nose: 14, beard: 5, hair: Y, wear: apron(D, L), hat: roll(L, Y), over: boot }),
  kunhOT: lady({ frame: [20, 73, 9], brow: 0.8, open: 5, nose: 11, hair: B, skin: INK.skin, wear: both(woven(O, G, W), pearls), hat: wimple(W, V) }),
  vitOT: pale({ frame: [19, 75, 9], brow: -0.4, open: 3, mouth: 'smile', nose: 15, beard: 0, hair: I, wear: habit(C, B), hat: shaved(I), over: scoreO }),
  kunkaOT: lady({ frame: [21, 70, 12], brow: 0.6, open: 6, mouth: 'calm', nose: 9, hair: L, wear: habit(T, W), hat: veilO(T) }),
  agnesOT: lady({ frame: [20, 75, 10], brow: -0.4, open: 4, nose: 12, hair: E, wear: habit(L, W), hat: veilO(B), over: both(wrinkles, book) }),
  vencOT: pale({ frame: [21, 67, 13], brow: 0, open: 6, thick: 2, mouth: 'smile', nose: 8, hair: Y, wear: linen(Z), hat: hairs(Y), over: toyhorse }),
};
