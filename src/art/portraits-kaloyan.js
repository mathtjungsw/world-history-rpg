import { INK } from './palette.js';
import { banner, bald, both, cloak, curled, fringe, furs, knit, lamellae, linen, pearls, purse, roll, shaggy, shieldB, spangen, whip } from './portraits-belisarius.js';
import { apron, beads, crossbow, hammer, hood, kerchief, keys } from './portraits-charlesbold.js';
import { crozier, jewel, peaked, plain, scales, scarf, stole, woven } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { bowls, coronal, habit, kettles, quill, shaved } from './portraits-jeanne.js';
import { bow, hairs, mail, mailed, nasals, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 칼로얀 편의 인물. 왕의 그림은 남아 있지 않다. 둥근 금관과 늘어뜨린 구슬 줄은 13세기 발칸의 성당 벽화를 참고했고, 십자군의 사슬 두건과 통 모양 투구는 그 무렵의 유물과 인장을 참고했다.
// 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night, T = INK.stone;
const K = INK.asenid, F = INK.latinos, P = INK.romaioi;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 쓴 것과 입은 것

// 둥근 금관. 가운데 붉은 돌, 양쪽에 늘어뜨린 구슬 줄
const tsar = (hair) => (p) => {
  hairs(hair)(p);
  p.paint(curve([[21, 32], [21, 18], [32, 7], [48, 3], [64, 7], [75, 18], [75, 32], [48, 27]]), Q, { tone: 0.7, detail: (x, y) => (mod(x, 9) === 0 ? -0.8 : 0.2) }).paint(limb(22, 30, 2, 48, 26, 2), G, { tone: 1.2 }).paint(limb(48, 26, 2, 74, 30, 2), G, { tone: 1.2 });
  p.paint(ellipse(48, 17, 4.6, 5.4), R, { tone: 1 }).paint(ellipse(47, 15, 1.2, 1.4), W, { tone: 2, edge: false }); for (const [x, y] of [[33, 20], [63, 20]]) p.paint(ellipse(x, y, 2.6, 3), A, { tone: 1 });
  p.paint(limb(48, 3, 1.5, 48, -7, 1.5), Q, { tone: 1.2 }).paint(limb(43.6, -3, 1.4, 52.4, -3, 1.4), Q, { tone: 1.2 });
  for (const x of [20, 76]) for (let k = 0; k < 5; k += 1) p.paint(ellipse(x, 36 + k * 5, 1.9, 2.1), W, { tone: 1.1 });
};
// 사슬 옷 위의 겉옷. mark는 가슴의 무늬
export const coat = (cloth, mark = null, sign = 'cross') => (p) => {
  mail(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth, { tone: 0.6, detail: (x) => (mod(x, 11) === 0 ? -0.8 : 0.1) });
  if (mark && sign === 'cross') p.paint(limb(48, 89, 2.4, 48, 104, 2.4), mark, { tone: 0.8 }).paint(limb(39, 95, 2.4, 57, 95, 2.4), mark, { tone: 0.8 });
  if (mark && sign === 'bar') p.paint(limb(18, 92, 3, 78, 92, 3), mark, { tone: 0.7 });
  if (mark && sign === 'lion') p.paint(curve([[40, 104], [38, 94], [43, 88], [52, 87], [57, 92], [54, 97], [57, 104]]), mark, { tone: 0.8 }).paint(ellipse(48, 92, 2, 2), W, { tone: 1, edge: false });
  if (mark && sign === 'discs') for (const [x, y] of [[26, 90], [48, 95], [70, 90], [36, 101], [60, 101]]) p.paint(ellipse(x, y, 4, 4), mark, { tone: 1 });
};
const crownMail = (metal, gem = R) => (p, team) => { mailed(metal)(p, team); coronal(p, gem); };
const crossOn = (p) => p.paint(limb(48, 84, 1.4, 48, 98, 1.4), G, { tone: 1.2 }).paint(limb(43, 89, 1.4, 53, 89, 1.4), G, { tone: 1.2 });
// 주교의 어깨띠. 십자가가 줄지어 있다
const omophor = (cloth) => (p) => { stole(cloth)(p); p.paint(curve([[24, 80], [36, 76], [48, 90], [60, 76], [72, 80], [54, 98], [54, 104], [42, 104], [42, 98]]), W, { tone: 0.7 }); for (const [x, y] of [[33, 83], [63, 83], [48, 98]]) p.paint(limb(x, y - 3.4, 1.1, x, y + 3.4, 1.1), R, { tone: 1, edge: false }).paint(limb(x - 3, y - 0.6, 1.1, x + 3, y - 0.6, 1.1), R, { tone: 1, edge: false }); };
// 쿠만의 뾰족한 펠트 모자와 땋은 머리
export const kuman = (felt, trim) => (p) => { peaked(felt, trim, B)(p); for (const x of [19, 77]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(x + (k % 2), 46 + k * 7, 3, 4.2), B, { tone: 0.6 + (k % 2) * 0.4 }); };

// ---- 손에 든 것

// 말의 갈기를 빗는 솔빗
const comb = (x = 82, y = 84, s = 1) => (p) => { p.paint(shape([[x - 14 * s, y - 6 * s], [x + 14 * s, y - 9 * s], [x + 15 * s, y - 1 * s], [x - 13 * s, y + 3 * s]], { round: 0.3 }), L, { tone: 0.9 }); for (let k = 0; k < 7; k += 1) p.paint(limb(x + (-11 + k * 4) * s, y + (2 - k * 0.6) * s, 1.1 * s, x + (-10.6 + k * 4) * s, y + (11 - k * 0.6) * s, 0.8 * s), D, { tone: 0.7 }); p.paint(curve([[x - 8 * s, y - 7 * s], [x, y - 16 * s], [x + 9 * s, y - 9 * s], [x + 5 * s, y - 9 * s], [x, y - 12 * s], [x - 4 * s, y - 7 * s]]), L, { tone: 0.5 }); };
const lasso = (p) => { for (const [r, t] of [[14, 0.4], [10.6, 1], [7.4, 0.2]]) p.paint(ellipse(83, 82, r, r * 0.9), D, { tone: t }); p.paint(ellipse(83, 82, 4.4, 4), N, { tone: 0.2 }).paint(limb(92, 72, 1.4, 90, 40, 1.4), D, { tone: 0.8 }).paint(curve([[90, 42], [84, 34], [88, 26], [95, 30], [92, 36], [89, 32], [88, 35], [93, 42]]), I, { tone: 1.2 }); };
const model = (p) => { p.paint(shape([[64, 74], [100, 70], [101, 78], [65, 82]], { round: 0.05 }), L, { tone: 0.9 }); for (const x of [68, 78, 88, 97]) p.paint(limb(x, 80 - (x - 64) * 0.1, 1.5, x, 97, 1.5), L, { tone: 0.6 }); p.paint(limb(68, 90, 1.4, 97, 86, 1.4), L, { tone: 0.8 }); for (const x of [70, 94]) p.paint(ellipse(x, 99, 5, 5), D, { tone: 0.8 }).paint(ellipse(x, 99, 1.6, 1.6), I, { tone: 0.6 }); };
const spade = (p) => p.paint(limb(80, 104, 2.2, 86, 40, 2), L, { tone: 0.8 }).paint(curve([[79, 42], [79, 22], [87, 14], [95, 22], [94, 42]]), I, { tone: 1 });
const stoneIn = (p) => p.paint(curve([[66, 94], [68, 78], [80, 71], [95, 77], [100, 91], [90, 103], [73, 103]]), T, { tone: 0.7, detail: (x, y) => (mod(x * 0.6 + y, 9) === 0 ? -1 : 0.1) }).paint(ellipse(78, 86, 1.6, 1.8), B, { tone: 0.2, edge: false }).paint(ellipse(90, 86, 1.6, 1.8), B, { tone: 0.2, edge: false }).line(B, 0, 79, 94, 89, 94, 1.2);
const hideOx = (p) => p.paint(curve([[62, 84], [68, 74], [76, 80], [90, 77], [99, 70], [102, 82], [99, 104], [64, 104]]), C, { tone: 0.5, detail: (x, y) => (Math.hypot(mod(x, 17) - 8, mod(y, 13) - 6) < 4.4 ? -2 : 0.1) });
const bowlW = (p) => { p.paint(curve([[64, 84], [100, 84], [94, 99], [82, 102], [70, 99]]), Y, { tone: 0.4 }).paint(ellipse(82, 84, 18, 5), A, { tone: 0.8 }); for (const r of [12, 7]) p.paint(ellipse(82, 84, r, r * 0.27), A, { tone: r === 12 ? 1.4 : 0.6, edge: false }); };
const trowel = (p) => p.paint(shape([[70, 96], [92, 76], [98, 92]], { round: 0.1 }), S, { tone: 1 }).paint(limb(92, 80, 2, 97, 64, 2.4), L, { tone: 0.8 }).paint(ellipse(80, 91, 7, 3.4), W, { tone: 0.6 });
const oar = (p) => p.paint(limb(80, 104, 2.2, 85, 36, 2), L, { tone: 0.9 }).paint(curve([[86, 40], [78, 26], [79, 6], [87, -4], [95, 6], [95, 26]]), D, { tone: 0.9, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.2) });
const letterK = (p) => p.paint(shape([[62, 76], [98, 72], [101, 100], [66, 104]], { round: 0.06 }), D, { tone: 0.9, detail: (x, y) => (mod(y + x * 0.1, 6) === 0 ? -1.4 : 0.2) }).paint(ellipse(84, 98, 4, 3.6), R, { tone: 0.8 });
const crownBox = (p) => { p.paint(shape([[62, 86], [101, 83], [102, 104], [63, 104]], { round: 0.05 }), L, { tone: 0.6 }).paint(limb(62, 87, 1.8, 101, 84, 1.8), G, { tone: 1 }); p.paint(shape([[70, 84], [69, 73], [75, 78], [82, 70], [89, 77], [95, 71], [94, 82]], { round: 0.1 }), Q, { tone: 1 }).paint(ellipse(82, 79, 2, 2), R, { tone: 1 }); };
const reins = (p) => { p.paint(limb(62, 104, 1.8, 84, 80, 1.8), R, { tone: 0.8 }).paint(curve([[80, 82], [82, 70], [92, 62], [101, 66], [101, 78], [90, 80], [90, 88]]), D, { tone: 0.6, detail: strands }).paint(ellipse(90, 68, 1.6, 1.6), B, { tone: 0 }).paint(limb(83, 74, 1.1, 98, 74, 1.1), R, { tone: 1 }); };
const abc = (p) => { p.paint(shape([[64, 76], [98, 74], [99, 98], [65, 100]], { round: 0.06 }), L, { tone: 0.6 }).paint(shape([[67, 79], [95, 77], [96, 95], [68, 97]], { round: 0.04 }), Y, { tone: 0.6 }); p.line(C, 2, 72, 92, 76, 82, 1.3).line(C, 2, 76, 82, 80, 92, 1.3).line(C, 2, 73.6, 88, 78.4, 88, 1.2).line(C, 2, 86, 82, 86, 92, 1.3).line(C, 2, 86, 82, 91, 84, 1.2).line(C, 2, 86, 87, 91, 89, 1.2).line(C, 2, 86, 92, 91, 90, 1.2); };
const lanternK = (p) => p.paint(limb(82, 52, 1, 82, 66, 1), I, { tone: 0.8 }).paint(shape([[74, 66], [90, 66], [92, 92], [72, 92]], { round: 0.1 }), I, { tone: 0.3 }).paint(shape([[77, 70], [87, 70], [88, 88], [76, 88]], { round: 0.1 }), Q, { tone: 1.4 }).paint(ellipse(82, 81, 2.4, 4.6), W, { tone: 2, edge: false });
const doll = (p) => { p.paint(shape([[74, 82], [90, 80], [95, 103], [70, 104]], { round: 0.1 }), K, { tone: 0.8 }).paint(ellipse(82, 73, 7, 7.4), C, { tone: 0.7 }).paint(curve([[75, 72], [76, 65], [82, 63], [88, 65], [89, 72], [82, 68]]), Q, { tone: 0.6 }).dot(B, 0, 79, 74, 1.6, 2).dot(B, 0, 85, 74, 1.6, 2); };
const torn = (p) => { for (const [x, y, t] of [[30, 90, 1], [64, 95, -1]]) p.paint(shape([[x - 6, y - 5], [x + 6, y - 6], [x + 7, y + 6], [x - 5, y + 7]], { round: 0.1 }), t > 0 ? D : H, { tone: 0.6 }); };

// ---- 묶음

const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 13, hair: B, ...more });
const pale = (more) => one({ skin: INK.pale, nose: 12, hair: L, ...more });
const nomad = (more) => person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 3, thick: 4, nose: 12, hair: B, lip: 7, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });
const kid = (more) => pale({ frame: [21, 67, 14], brow: -0.4, open: 7, thick: 2, nose: 7, mouth: 'smile', ...more });

const youth = one({ skin: INK.pale, frame: [21, 72, 12], brow: 1, open: 6, thick: 4, mouth: 'calm', nose: 12, hair: L, wear: both(furs(K, H), jewelPin), hat: curled(L), over: both(scarred(33, 52), comb()) });
const king = one({ skin: INK.pale, frame: [21, 75, 12], brow: 1.6, open: 5, thick: 4, mouth: 'calm', nose: 14, beard: 7, lip: 7, hair: L, wear: both(cloak(K, Q, scales(G, K)), crossOn), hat: tsar(L), under: sword, over: scarred(33, 52) });
function jewelPin(p) { p.paint(ellipse(48, 86, 3.4, 3.4), G, { tone: 1.2 }).paint(ellipse(48, 86, 1.6, 1.6), R, { tone: 1, edge: false }); }

export const KALOYAN = {
  kaloyan: (p, team) => (p.age === 'young' ? youth : king)(p, team),
  // ---- 왕과 함께한 사람들
  groomKL: pale({ frame: [22, 74, 14], brow: -0.6, open: 5, mouth: 'smile', nose: 13, beard: 3, hair: Y, lip: 4, wear: plain(V), hat: knit(D, L), over: reins }),
  bowKL: nomad({ frame: [19, 72, 10], brow: 0.2, open: 5, thick: 3, mouth: 'smile', lip: 3, wear: furs(Y, L), hat: kuman(C, L), under: bow }),
  towerKL: pale({ frame: [24, 74, 16], brow: 0.4, thick: 4, mouth: 'smile', nose: 13, beard: 5, hair: L, wear: apron(A, L), hat: roll(C, L), over: model }),
  digKL: one({ frame: [25, 73, 17], brow: 0.8, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 2, hair: B, wear: both(linen(D), torn), hat: hood(L), under: spade }),
  spearKL: pale({ frame: [23, 75, 14], brow: 1.4, thick: 4, mouth: 'calm', nose: 14, beard: 8, hair: I, lip: 8, wear: furs(C, L), hat: shaggy(H, L), under: spear, over: wrinkles }),
  basilKL: one({ frame: [20, 77, 10], brow: 0.4, open: 4, mouth: 'smile', nose: 15, beard: 13, hair: W, lip: 7, wear: omophor(N), hat: both(hairs(W), pearls(R, true)), over: wrinkles, under: crozier }),
  blasiusKL: one({ frame: [19, 76, 9], brow: 0, open: 5, mouth: 'calm', nose: 15, beard: 9, hair: L, lip: 5, wear: omophor(V), hat: roll(B, L), over: letterK }),
  kotzasKL: nomad({ frame: [24, 75, 16], brow: 0.6, open: 4, mouth: 'smile', nose: 13, chin: 6, lip: 9, wear: both(lamellae(L, Y), jewel0), hat: kuman(Y, H), over: lasso }),
  manastrasKL: nomad({ frame: [21, 76, 12], brow: 2, open: 3, mouth: 'calm', nose: 14, chin: 8, lip: 10, wear: lamellae(I, B), hat: spangen({ metal: I, band: L, plume: B }), under: spear, over: scarred(60, 50) }),
  shishmanKL: one({ frame: [22, 75, 14], brow: 1, mouth: 'smile', nose: 14, beard: 6, hair: B, lip: 6, wear: scales(S, V), hat: spangen({ metal: S, band: V, nasal: true }), under: shieldB(V, G) }),
  borilKL: one({ frame: [20, 73, 11], brow: 1.6, open: 3, mouth: 'smile', nose: 14, beard: 2, hair: B, lip: 5, wear: woven(B, G, R), hat: both(curled(B), jewel(A)), under: sword }),
  leonKL: pale({ frame: [23, 74, 15], brow: 0.2, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 4, hair: Y, wear: coat(K, G), hat: mailed(S), under: banner(K) }),
  strezKL: one({ frame: [22, 74, 13], brow: 1.8, mouth: 'frown', nose: 15, beard: 5, hair: L, lip: 7, wear: cloak(T, G, mail), hat: spangen({ metal: G, band: T, plume: W }), under: sword }),
  slavKL: one({ frame: [20, 74, 11], brow: 0.6, open: 5, mouth: 'calm', nose: 13, beard: 3, hair: L, lip: 4, wear: cloak(A, W, scales(S, A)), hat: both(fringe(L), jewel(R)), under: spear }),
  paulKL: one({ frame: [21, 75, 12], brow: -0.6, open: 5, mouth: 'frown', nose: 14, beard: 6, hair: B, lip: 4, wear: plain(T), hat: kerchief(T, B), over: lanternK }),
  stoneKL: pale({ frame: [25, 73, 17], brow: -0.4, open: 5, mouth: 'smile', nose: 11, hair: Y, lip: 6, wear: apron(R, L), hat: bald(Y), over: stoneIn }),
  // ---- 동로마의 도시들
  captainKL: one({ frame: [23, 74, 15], brow: 0.2, open: 5, mouth: 'frown', nose: 13, beard: 4, wear: lamellae(S, P), hat: spangen({ metal: S, band: P }), under: spear }),
  keyKL: one({ frame: [20, 76, 10], brow: -0.8, open: 6, mouth: 'calm', nose: 16, beard: 6, hair: E, wear: plain(P), hat: bald(E), over: both(wrinkles, keys) }),
  varnaKL: one({ frame: [22, 75, 13], brow: 1.6, mouth: 'frown', nose: 14, beard: 8, hair: I, lip: 7, wear: cloak(P, null, lamellae(I)), hat: spangen({ metal: G, band: P, plume: P }), under: sword, over: wrinkles }),
  hiredKL: pale({ frame: [24, 74, 16], brow: 1.2, open: 3, mouth: 'smile', nose: 12, beard: 2, hair: Y, lip: 8, wear: coat(D, L, 'bar'), hat: kettles(I, L), under: crossbow, over: scarred(60, 52) }),
  aspietesKL: one({ frame: [21, 75, 12], brow: 1.4, open: 5, thick: 4, mouth: 'calm', nose: 16, beard: 7, hair: B, lip: 5, wear: cloak(W, P, lamellae(S)), hat: both(curled(B), jewel(P)), under: sword }),
  refuseKL: one({ frame: [19, 73, 10], brow: 1.8, open: 5, mouth: 'shout', nose: 14, beard: 2, wear: linen(P), hat: fringe(B, W), under: bow }),
  elderKL: one({ frame: [20, 77, 10], brow: -0.4, open: 3, mouth: 'smile', nose: 16, beard: 12, hair: W, lip: 6, wear: both(woven(P, G, W), crossOn), hat: roll(C, W), over: both(wrinkles, staff) }),
  hideKL: one({ frame: [25, 73, 17], brow: 0.6, thick: 4, mouth: 'smile', nose: 13, beard: 5, wear: plain(Y), hat: kerchief(P, B), over: hideOx }),
  watchKL: one({ frame: [23, 75, 15], brow: 1.8, mouth: 'frown', nose: 14, beard: 5, hair: I, wear: scales(I, P), hat: nasals(I, P), under: shieldB(P, G) }),
  masonKL: one({ frame: [22, 76, 13], brow: -0.4, open: 4, mouth: 'frown', nose: 15, beard: 7, hair: E, wear: apron(T, C), hat: roll(D, E), over: both(wrinkles, trowel) }),
  // ---- 라틴 제국의 기사들
  baldwinKL: pale({ frame: [21, 74, 12], brow: 0.8, open: 5, mouth: 'calm', nose: 13, beard: 4, hair: Y, lip: 4, wear: coat(Q, B, 'lion'), hat: crownMail(S), under: sword }),
  louisKL: pale({ frame: [20, 74, 11], brow: 1.6, open: 5, mouth: 'smile', nose: 13, hair: D, wear: coat(F, W, 'bar'), hat: both(bowls(D), (p) => coronal(p, A)), under: sword }),
  friaiseKL: pale({ frame: [23, 75, 14], brow: 1, mouth: 'calm', nose: 13, beard: 3, hair: L, wear: coat(V, W), hat: mailed(S), under: spear }),
  arlesKL: pale({ frame: [22, 76, 13], brow: 0.6, mouth: 'frown', nose: 14, beard: 6, hair: E, lip: 6, wear: coat(R, Q, 'discs'), hat: mailed(I), under: sword, over: wrinkles }),
  colemiKL: pale({ frame: [21, 73, 13], brow: 1.4, open: 5, mouth: 'smile', nose: 12, hair: Y, wear: coat(W, R), hat: nasals(S, R), under: both(sword, shieldB(R, W)) }),
  bannerKL: pale({ frame: [23, 74, 15], brow: 0.8, mouth: 'frown', nose: 13, beard: 5, hair: L, wear: coat(C, R), hat: kettles(S, R), under: banner(R) }),
  lateKL: pale({ frame: [20, 72, 12], brow: -0.8, open: 7, mouth: 'shout', nose: 11, hair: D, wear: coat(A, C), hat: both(mailed(S), fringeWet), under: spear }),
  begueKL: pale({ frame: [21, 75, 12], brow: 0.4, open: 5, mouth: 'calm', nose: 15, beard: 3, hair: L, lip: 3, wear: coat(F, Q, 'discs'), hat: mailed(S), under: sword }),
  aprosKL: one({ frame: [22, 74, 13], brow: 1.2, open: 5, mouth: 'frown', nose: 14, beard: 3, wear: both(plain(H), torn), hat: knit(P, H), over: hammer }),
  shipKL: one({ frame: [23, 75, 15], brow: 1, mouth: 'calm', nose: 14, beard: 8, hair: I, wear: cloak(R, Q, mail), hat: roll(R, I), under: spear, over: wrinkles }),
  crossKL: one({ frame: [20, 73, 11], brow: 0.8, open: 5, mouth: 'frown', nose: 13, beard: 1, wear: coat(R, null), hat: kettles(S, R), under: both(oar, crossbow) }),
  radinghemKL: pale({ frame: [22, 75, 13], brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 4, hair: Y, lip: 6, wear: coat(F, W), hat: mailed(S), under: both(sword, shieldB(F, W)) }),
  listenKL: one({ frame: [19, 76, 9], brow: 0.2, open: 6, mouth: 'calm', nose: 15, beard: 5, hair: I, wear: linen(A), hat: kerchief(C, I), over: both(wrinkles, bowlW) }),
  // ---- 이야기 속 사람들
  kamytzesKL: one({ frame: [22, 74, 14], brow: 0, open: 4, mouth: 'frown', nose: 15, beard: 7, hair: B, lip: 5, wear: cloak(P, Q, linen(C)), hat: both(curled(B), jewel(Q)), over: purse }),
  greekKL: one({ frame: [20, 75, 11], brow: -0.6, open: 5, mouth: 'frown', nose: 16, beard: 6, hair: B, wear: woven(P, G, A), hat: roll(W, B) }),
  leoKL: pale({ frame: [21, 75, 12], brow: -0.2, open: 5, mouth: 'smile', nose: 14, chin: 0, hair: E, wear: habit(B, W), hat: shaved(E), over: both(wrinkles, crownBox) }),
  boyKL: kid({ hair: L, wear: plain(A), hat: curled(L), over: abc }),
  bethlehemKL: kid({ frame: [19, 66, 12], brow: 0.4, hair: Y, wear: furs(C, H), hat: fringe(Y), over: reins }),
  villehardouinKL: pale({ frame: [21, 76, 12], brow: 0.8, open: 4, mouth: 'calm', nose: 15, beard: 5, hair: I, lip: 5, wear: coat(A, W, 'bar'), hat: mailed(S), over: both(wrinkles, quill), under: sword }),
  henryKL: pale({ frame: [22, 73, 14], brow: 0, open: 6, mouth: 'smile', nose: 12, beard: 2, hair: Y, wear: coat(Q, B, 'lion'), hat: both(hairs(Y), (p) => coronal(p, R)) }),
  childKL: kid({ hair: D, lash: true, wear: plain(R), hat: both(curled(D), jewel1), over: doll }),
  grandKL: lady({ frame: [21, 75, 11], brow: -0.4, open: 4, nose: 13, hair: W, wear: both(plain(N), beads), hat: scarf(R, W), over: wrinkles }),
};
function jewel0(p) { p.paint(ellipse(48, 84, 3.6, 3.6), G, { tone: 1.2 }); }
function jewel1(p) { p.paint(limb(26, 28, 1.8, 70, 28, 1.8), R, { tone: 1 }); }
function fringeWet(p) { for (const [x, y] of [[36, 32], [44, 34], [54, 33]]) p.paint(limb(x, 26, 1.6, x + 2, y, 0.8), D, { tone: 0.5 }); }
