import { INK } from './palette.js';
import { arrow, banner, both, cloak, curled, fringe, furs, javelins, linen, purse, roll, shaggy, shieldB, trumpet } from './portraits-belisarius.js';
import { apron, beads, crossbow, folded, hammer, hood, kerchief, keys, pot } from './portraits-charlesbold.js';
import { crozier, jewel, plain } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { axe, beavers, bodice, bowls, coronal, habit, jack, kettles, quill, shaved } from './portraits-jeanne.js';
import { bow, gown, hairs, mail, mailed, nasals, quilt, scaled, scarred, scimitar, spear, spires, sword, winds, wrinkles } from './portraits-saladin.js';
import { cap, collar, hooded, robe, scroll } from './portraits-yusuf.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 아폰수 1세 편의 인물. 왕의 그림은 살아 있을 때 것이 남아 있지 않다. 거인 같고 사자 같았다는 말은 『고트인의 연대기』에 있다.
// 사슬 두건과 코를 가린 투구, 긴 방패는 12세기 이베리아의 조각과 그림을 넓게 참고했다. 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night, T = INK.stone;
const K = INK.borgonha, F = INK.leones, M = INK.gharb, P = INK.muwahhid;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 입은 것

// 사슬 옷 위의 겉옷. mark는 가슴의 무늬
export const coat = (cloth, mark = null, sign = 'bar') => (p) => {
  mail(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth, { tone: 0.6, detail: (x) => (mod(x, 11) === 0 ? -0.8 : 0.1) });
  if (mark && sign === 'bar') p.paint(limb(18, 92, 3, 78, 92, 3), mark, { tone: 0.7 });
  if (mark && sign === 'sash') p.paint(shape([[20, 80], [29, 78], [74, 104], [62, 104]], { round: 0.05 }), mark, { tone: 0.7 });
  if (mark && sign === 'discs') for (const [x, y] of [[26, 90], [48, 95], [70, 90], [36, 101], [60, 101]]) p.paint(ellipse(x, y, 4, 4), mark, { tone: 1 });
  if (mark && sign === 'half') p.paint(shape([[48, 87], [60, 76], [82, 80], [86, 104], [48, 104]], { round: 0.1 }), mark, { tone: 0.5 });
};
const wide = coat(W, K, 'bar');
const crossOn = (p) => p.paint(limb(48, 84, 1.4, 48, 98, 1.4), G, { tone: 1.2 }).paint(limb(43, 89, 1.4, 53, 89, 1.4), G, { tone: 1.2 });
const wrap = (cloth, more) => winds(cloth, more);
// 목에 건 밧줄
const noose = (p) => { p.paint(curve([[26, 78], [34, 86], [48, 91], [62, 86], [70, 78], [66, 88], [48, 97], [30, 88]]), D, { tone: 0.8, detail: (x, y) => (mod(x + y, 5) === 0 ? -1.2 : 0.2) }).paint(limb(56, 93, 2.2, 60, 104, 2.2), D, { tone: 0.7 }); };
const strapOn = (p) => { for (const s of [-1, 1]) p.paint(limb(48 + s * 18, 78, 2.6, 48 + s * 14, 104, 2.6), L, { tone: 0.7 }); };

// ---- 손에 든 것

// 쇠 빗장과 고리
const bolt = (p) => { p.paint(shape([[60, 84], [101, 76], [102, 84], [61, 92]], { round: 0.1 }), I, { tone: 0.8 }); for (const x of [70, 90]) p.paint(shape([[x - 3, 79 - (x - 70) * 0.2], [x + 3, 78 - (x - 70) * 0.2], [x + 4, 94 - (x - 70) * 0.2], [x - 2, 95 - (x - 70) * 0.2]], { round: 0.1 }), G, { tone: 0.8 }); p.paint(ellipse(80, 78, 4, 4.4), I, { tone: 1.2 }).paint(ellipse(80, 78, 1.8, 2), N, { tone: 0 }); };
const ladder = (p) => { for (const x of [72, 90]) p.paint(limb(x, 104, 2, x + 4, 34, 1.8), L, { tone: 0.7 }); for (let k = 0; k < 5; k += 1) p.paint(limb(72 + k * 0.8, 96 - k * 13, 1.6, 91 + k * 0.8, 95 - k * 13, 1.6), D, { tone: 0.7 }); };
const goat = (p) => { p.paint(curve([[68, 104], [68, 90], [76, 82], [90, 84], [98, 94], [97, 104]]), C, { tone: 0.6, detail: strands }).paint(curve([[70, 86], [70, 74], [78, 69], [85, 74], [84, 84], [78, 90]]), C, { tone: 0.9 }); for (const s of [-1, 1]) p.paint(curve([[77 + s * 3, 72], [77 + s * 9, 62], [77 + s * 14, 62], [77 + s * 8, 66], [77 + s * 6, 73]]), L, { tone: 0.8 }).dot(B, 0, 77 + s * 3.6, 77, 1.8, 1.8); p.paint(limb(77, 88, 1.4, 77, 96, 0.8), C, { tone: 1 }); };
const grapes = (p) => { for (const [x, y] of [[74, 80], [82, 79], [90, 80], [78, 87], [86, 87], [82, 94]]) p.paint(ellipse(x, y, 4.8, 4.8), M, { tone: 0.5 }).paint(ellipse(x - 1.4, y - 1.6, 1.2, 1.2), W, { tone: 1.4, edge: false }); p.paint(limb(82, 76, 1.3, 84, 64, 1.3), L, { tone: 0.8 }).paint(curve([[84, 72], [90, 62], [100, 64], [98, 72], [90, 75]]), V, { tone: 0.8 }); };
const bucket = (p) => { p.paint(shape([[68, 80], [98, 80], [94, 103], [72, 103]], { round: 0.08 }), L, { tone: 0.7, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.2) }).paint(ellipse(83, 80, 15, 4), A, { tone: 1 }); for (const y of [86, 97]) p.paint(limb(70, y, 1.2, 96, y, 1.2), I, { tone: 0.8 }); p.paint(curve([[69, 79], [72, 62], [83, 56], [94, 62], [97, 79], [93, 66], [83, 60], [73, 66]]), D, { tone: 0.8 }); };
const flask = (p) => { p.paint(curve([[70, 104], [66, 90], [74, 80], [77, 68], [88, 68], [91, 80], [99, 90], [96, 104]]), G, { tone: 0.7 }).paint(ellipse(82.5, 68, 6.4, 2.6), B, { tone: 0.4 }).paint(curve([[80, 66], [78, 54], [84, 42], [88, 54], [86, 66]]), Y, { tone: 1.2 }).paint(curve([[82, 64], [82, 56], [84, 50], [86, 58], [85, 64]]), Q, { tone: 1.6 }); };
const salt = (p) => { p.paint(curve([[64, 104], [70, 90], [83, 78], [96, 90], [101, 104]]), W, { tone: 0.8, detail: (x, y) => (mod(x * 2 + y * 3, 11) === 0 ? -0.8 : 0.3) }).paint(limb(90, 98, 1.8, 98, 58, 1.6), L, { tone: 0.8 }); };
const bell = (p) => p.paint(curve([[66, 98], [70, 88], [72, 74], [78, 66], [88, 66], [94, 74], [96, 88], [100, 98]]), G, { tone: 0.8 }).paint(limb(66, 98, 2.2, 100, 98, 2.2), G, { tone: 1.3 }).paint(ellipse(83, 102, 3.4, 3), I, { tone: 0.8 }).paint(limb(83, 66, 1.6, 83, 48, 1.4), D, { tone: 0.8 });
const drum = (p) => { p.paint(ellipse(82, 88, 18, 15), P, { tone: 0.2 }).paint(ellipse(82, 80, 17, 8), C, { tone: 0.9 }); for (let k = 0; k < 5; k += 1) p.line(R, 3, 68 + k * 6.6, 88, 71 + k * 6.2, 101, 1.2); p.paint(limb(72, 66, 1.7, 90, 44, 1.7), L, { tone: 0.9 }).paint(ellipse(72, 67, 3.6, 3.4), C, { tone: 0.8 }); };
const tally = (p) => { p.paint(shape([[70, 104], [78, 54], [88, 55], [82, 104]], { round: 0.1 }), D, { tone: 0.8 }); for (let k = 0; k < 8; k += 1) p.line(B, 0, 78 - k * 0.8, 60 + k * 5, 84 - k * 0.8, 61 + k * 5, 1.1); };
const tower = (p) => { p.paint(shape([[70, 58], [96, 58], [99, 98], [67, 98]], { round: 0.04 }), L, { tone: 0.7, detail: (x, y) => (mod(y, 9) === 0 ? -1.2 : 0.2) }); for (let x = 70; x < 95; x += 7) p.paint(shape([[x, 58], [x, 53], [x + 4, 53], [x + 4, 58]], { round: 0 }), L, { tone: 0.9 }); for (const x of [73, 93]) p.paint(ellipse(x, 100, 4.4, 4.4), I, { tone: 0.8 }); p.paint(shape([[79, 66], [87, 66], [87, 75], [79, 75]], { round: 0.1 }), N, { tone: 0.2 }); };
const herbs = (p) => { p.paint(curve([[68, 104], [66, 90], [74, 82], [90, 82], [98, 90], [96, 104]]), D, { tone: 0.6 }); for (const [x, y] of [[70, 74], [78, 68], [86, 70], [93, 76]]) p.paint(limb(82, 86, 1, x, y, 0.8), V, { tone: 0.6 }).paint(ellipse(x, y, 3, 4), x % 4 ? V : Q, { tone: 1 }); };
const oar = (p) => p.paint(limb(80, 104, 2.2, 85, 36, 2), L, { tone: 0.9 }).paint(curve([[86, 40], [78, 26], [79, 6], [87, -4], [95, 6], [95, 26]]), D, { tone: 0.9, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.2) });
const drill = (p) => p.paint(limb(82, 104, 2, 86, 58, 2), I, { tone: 0.9 }).paint(limb(74, 60, 2.6, 98, 56, 2.6), L, { tone: 0.8 }).paint(ellipse(82, 101, 3.6, 2), I, { tone: 1.3 });
const chicken = (p) => p.paint(curve([[70, 92], [72, 78], [84, 72], [94, 80], [92, 92], [82, 97]]), Y, { tone: 0.8 }).paint(limb(90, 90, 2.2, 98, 101, 2), C, { tone: 0.9 }).paint(ellipse(99, 102, 3, 2.6), C, { tone: 1 });

// ---- 묶음

const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 12, hair: L, ...more });
const pale = (more) => one({ skin: INK.pale, ...more });
const tan = (more) => one({ skin: INK.tan, hair: B, ...more });
const dark = (more) => one({ skin: INK.umber, hair: B, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });

const youth = one({ frame: [23, 72, 14], brow: 0.8, open: 6, thick: 3, mouth: 'smile', nose: 11, hair: L, wear: wide, hat: curled(L), under: sword });
const king = one({ frame: [24, 76, 15], brow: 1.2, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 6, lip: 5, hair: L, wear: wide, hat: (p, team) => { mailed(S)(p, team); coronal(p, K); }, under: both(sword, shieldB(W, K)) });
const old = one({ frame: [24, 77, 15], brow: 0.2, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 10, lip: 6, hair: W, wear: cloak(K, G, wide), hat: (p) => { hairs(W)(p); coronal(p, K); }, over: both(wrinkles, staff) });

export const AFONSO = {
  afonso: (p, team) => ({ young: youth, elder: old }[p.age] ?? king)(p, team),
  // ---- 함께한 사람들
  egasAF: one({ frame: [21, 77, 12], brow: -0.2, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 8, hair: E, wear: both(coat(H, C, 'half'), noose), hat: hairs(E), over: wrinkles, under: spear }),
  sueiroAF: pale({ frame: [22, 73, 14], brow: -0.6, open: 6, mouth: 'smile', nose: 11, lip: 3, hair: Y, wear: coat(V, W, 'sash'), hat: nasals(I, V), under: spear }),
  lidadorAF: one({ frame: [24, 75, 15], brow: 1.6, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 5, hair: B, wear: coat(R, Q, 'sash'), hat: mailed(I), under: sword, over: scarred(33, 52) }),
  smithAF: one({ frame: [23, 73, 15], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 4, hair: Y, wear: apron(A, L), hat: roll(D, Y), over: bolt }),
  gilAF: tan({ skin: INK.skin, frame: [22, 74, 13], brow: 0.4, open: 3, mouth: 'smile', nose: 14, beard: 6, hair: E, wear: linen(A), hat: roll(A, E), under: oar }),
  tejaAF: lady({ skin: INK.skin, frame: [21, 73, 11], brow: 1, open: 5, thick: 3, mouth: 'calm', hair: B, wear: jack(V), hat: both(fringe(B), nasals(I, V)), under: bow }),
  mariaAF: lady({ skin: INK.skin, frame: [22, 74, 12], brow: 0, open: 4, nose: 12, hair: E, wear: bodice(V, C), hat: both(fringe(E), kerchief(C, V)), over: both(wrinkles, herbs) }),
  clerkAF: pale({ frame: [19, 74, 9], brow: -0.8, open: 6, thick: 2, mouth: 'smile', nose: 14, hair: L, wear: both(gown(N), jewel(E)), hat: shaved(L), over: both(quill, folded) }),
  joaoAF: pale({ frame: [21, 76, 11], brow: 0.2, open: 4, mouth: 'smile', nose: 14, beard: 5, hair: E, wear: both(cloak(N, G, gown(W)), crossOn), hat: shaved(E), over: both(wrinkles, crozier) }),
  mendoAF: one({ frame: [20, 74, 10], brow: 0.8, open: 3, mouth: 'smile', nose: 14, beard: 3, hair: B, wear: jack(N), hat: hood(N), under: ladder }),
  cativoAF: tan({ skin: INK.skin, frame: [22, 74, 13], brow: 1, open: 5, mouth: 'calm', nose: 12, beard: 4, hair: B, wear: coat(K, W, 'sash'), hat: nasals(S, K), under: banner(K) }),
  mogueAF: tan({ skin: INK.skin, frame: [21, 71, 13], brow: -0.4, open: 6, thick: 2, mouth: 'smile', nose: 10, hair: B, wear: linen(D), hat: curled(B), under: ladder }),
  goncaloAF: pale({ frame: [21, 74, 12], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 3, lip: 4, hair: L, wear: coat(Q, B, 'bar'), hat: mailed(S), under: spear }),
  peroAF: one({ frame: [22, 73, 14], brow: 0.2, open: 5, mouth: 'smile', nose: 12, lip: 5, hair: L, wear: coat(A, C, 'half'), hat: nasals(I, A), under: banner(W) }),
  pisanAF: tan({ skin: INK.skin, frame: [20, 75, 10], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 16, beard: 3, hair: B, wear: gown(V), hat: beavers(R, V, B), over: tower }),
  herveyAF: pale({ frame: [22, 76, 12], brow: -0.8, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 6, hair: Y, wear: coat(R, W, 'discs'), hat: mailed(I), under: axe }),
  sanchoAF: pale({ frame: [22, 72, 13], brow: 0, open: 6, mouth: 'smile', nose: 11, lip: 2, hair: L, wear: coat(W, K, 'discs'), hat: (p) => { hairs(L)(p); coronal(p, K); }, under: spear }),
  geraldoAF: tan({ skin: INK.skin, frame: [20, 74, 11], brow: 1.6, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 3, hair: B, wear: furs(B, H), hat: hood(B), under: ladder, over: scarred(60, 52) }),
  // ---- 이야기 속 사람들
  theoAF: pale({ frame: [20, 77, 10], brow: -0.4, open: 3, mouth: 'smile', nose: 13, beard: 9, hair: W, wear: both(habit(W, C), crossOn), hat: shaved(W), over: wrinkles }),
  teresaAF: lady({ frame: [21, 74, 10], brow: 1.2, open: 5, thick: 3, mouth: 'calm', nose: 12, hair: L, wear: both(gown(F), beads), hat: both(fringe(L), hood(W), (p) => coronal(p, R)) }),
  emperorAF: one({ frame: [21, 75, 12], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 5, hair: Y, wear: cloak(F, Q, gown(R)), hat: (p) => { hairs(Y)(p); coronal(p, R); }, over: chicken }),
  elderAF: tan({ frame: [20, 77, 10], brow: 0.2, open: 3, thick: 4, mouth: 'calm', nose: 15, beard: 10, hair: W, wear: robe(W, M, null), hat: wrap(W, { cap: M, high: 1 }), over: both(wrinkles, staff) }),
  mafaldaAF: lady({ frame: [20, 72, 10], brow: 0, open: 6, nose: 10, hair: Q, wear: both(gown(A), beads), hat: both(fringe(Q), hood(C), (p) => coronal(p, K)) }),
  peterAF: pale({ frame: [23, 75, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: E, wear: both(cloak(V, G, gown(W)), crossOn), hat: shaved(E), over: crozier }),
  swimmerAF: tan({ skin: INK.skin, frame: [22, 72, 13], brow: -1, open: 6, thick: 2, mouth: 'smile', nose: 11, hair: B, wear: cloak(H, D, linen(C)), hat: hairs(B), over: drill }),
  // ---- 레온과 갈리시아
  fernaoAF: one({ frame: [21, 75, 12], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 4, lip: 6, hair: L, wear: cloak(F, Q, mail), hat: mailed(S), under: sword }),
  guardTAF: tan({ skin: INK.skin, frame: [25, 73, 17], brow: 1.4, mouth: 'shout', nose: 12, beard: 3, hair: B, wear: coat(F, W, 'bar'), hat: nasals(I, F), under: spear }),
  vermudoAF: one({ frame: [22, 74, 13], brow: -0.8, open: 5, mouth: 'frown', nose: 13, beard: 3, hair: Y, wear: coat(F, D, 'half'), hat: hairs(Y), under: shieldB(F, D) }),
  porterAF: tan({ skin: INK.skin, frame: [24, 74, 16], brow: -1, open: 6, mouth: 'frown', nose: 13, beard: 5, hair: E, wear: jack(F), hat: kettles(I, F), over: keys }),
  rodrigoAF: one({ frame: [20, 75, 11], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 14, beard: 5, hair: B, wear: coat(F, G, 'sash'), hat: nasals(S, F), under: spear }),
  twoAF: pale({ frame: [22, 72, 14], brow: 0.8, open: 6, mouth: 'shout', nose: 11, hair: Y, wear: quilt(F, C), hat: curled(Y), under: axe }),
  fannesAF: one({ frame: [23, 76, 14], brow: 1.8, open: 3, thick: 5, mouth: 'smile', nose: 14, beard: 8, hair: E, wear: coat(H, F, 'half'), hat: mailed(I), under: sword, over: wrinkles }),
  javelinAF: tan({ skin: INK.skin, frame: [21, 73, 13], brow: -0.4, open: 5, mouth: 'smile', nose: 12, hair: L, wear: linen(F), hat: roll(H, L), under: javelins }),
  radimiroAF: one({ frame: [22, 74, 13], brow: 1, open: 5, mouth: 'frown', nose: 13, lip: 6, hair: B, wear: coat(F, A, 'discs'), hat: nasals(I, F), under: spear }),
  furtadoAF: pale({ frame: [21, 72, 12], brow: 0.2, open: 6, mouth: 'smile', nose: 12, lip: 3, hair: Q, wear: coat(F, Q, 'sash'), hat: hairs(Q), under: banner(F) }),
  tuiAF: one({ frame: [21, 76, 11], brow: -0.4, open: 4, mouth: 'frown', nose: 14, beard: 6, hair: E, wear: both(coat(F, W, 'half'), crossOn), hat: mailed(I), over: wrinkles, under: spear }),
  bellAF: tan({ skin: INK.skin, frame: [20, 73, 11], brow: -1, open: 6, mouth: 'shout', nose: 13, hair: Y, wear: linen(F), hat: bowls(Y), over: bell }),
  ferdinandAF: pale({ frame: [21, 74, 12], brow: 0, open: 5, thick: 3, mouth: 'calm', nose: 12, beard: 4, hair: Y, wear: coat(W, F, 'bar'), hat: (p, team) => { mailed(S)(p, team); coronal(p, F); }, under: sword }),
  // ---- 안달루스
  esmarAF: tan({ frame: [21, 76, 12], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 6, hair: B, wear: cloak(M, Q, scaled(S)), hat: wrap(W, { cap: S, jewel: M, high: 1 }), under: scimitar }),
  homarAF: tan({ frame: [20, 72, 11], brow: -0.4, open: 6, mouth: 'smile', nose: 12, lip: 3, hair: B, wear: scaled(I), hat: wrap(M, { cap: S }), under: spear }),
  raiderAF: dark({ frame: [21, 75, 12], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 4, hair: B, wear: quilt(M, D), hat: wrap(D, { tail: true }), under: bow }),
  bootyAF: tan({ frame: [23, 74, 15], brow: -0.8, open: 5, mouth: 'frown', nose: 14, beard: 5, hair: B, wear: robe(H, M, null), hat: cap(M, B, Q), over: goat }),
  wallAF: tan({ frame: [24, 74, 16], brow: 1.4, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 4, hair: B, wear: quilt(M, W), hat: spires(S, M), under: spear }),
  vineAF: tan({ frame: [21, 76, 12], brow: -0.4, open: 4, mouth: 'frown', nose: 15, beard: 7, hair: E, wear: hooded(M, L), hat: wrap(C, { tail: true }), over: both(wrinkles, grapes) }),
  auzecriAF: tan({ frame: [20, 75, 10], brow: 0.8, open: 3, mouth: 'smile', nose: 15, beard: 5, hair: B, wear: cloak(V, M, robe(C, M, null)), hat: wrap(M, { cap: Q, high: 1 }), under: scimitar }),
  watchAF: tan({ frame: [21, 73, 13], brow: -1, open: 2, mouth: 'calm', nose: 12, beard: 2, hair: B, wear: quilt(D, M), hat: wrap(M), over: trumpet }),
  alcaideAF: tan({ frame: [22, 77, 12], brow: 0.4, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 8, hair: E, wear: collar(robe(M, Q, null), Q), hat: wrap(W, { cap: M, jewel: Q, high: 1 }), over: both(wrinkles, keys) }),
  oilAF: dark({ frame: [24, 73, 16], brow: 0.6, open: 5, mouth: 'shout', nose: 11, beard: 3, hair: B, wear: apron(M, L), hat: roll(D, B), over: flask }),
  ironAF: tan({ frame: [23, 75, 14], brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 13, beard: 4, hair: B, wear: scaled(S), hat: spires(S, M), under: both(spear, shieldB(M, W)) }),
  countAF: tan({ frame: [19, 74, 9], brow: -0.8, open: 6, thick: 2, mouth: 'frown', nose: 15, beard: 3, hair: B, wear: robe(M, C, null), hat: cap(M, B, C), over: tally }),
  alcacerAF: dark({ frame: [22, 76, 13], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 12, beard: 6, hair: E, wear: cloak(W, M, scaled(I)), hat: wrap(M, { cap: W, jewel: Q }), under: scimitar, over: wrinkles }),
  saltAF: tan({ frame: [23, 73, 15], brow: -0.4, open: 5, mouth: 'smile', nose: 12, beard: 2, hair: B, wear: linen(M), hat: roll(W, B), over: salt }),
  serpaAF: tan({ frame: [21, 75, 12], brow: 0.8, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 5, hair: B, wear: quilt(M, Q), hat: wrap(W, { cap: M }), under: scimitar }),
  wellAF: dark({ frame: [22, 74, 14], brow: 0.4, open: 5, mouth: 'smile', nose: 11, beard: 4, hair: E, wear: apron(C, M), hat: cap(M, E, W), over: bucket }),
  kasbahAF: tan({ frame: [22, 76, 13], brow: 1.2, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 7, hair: B, wear: collar(scaled(S), Q), hat: wrap(C, { cap: S, jewel: R, high: 1 }), under: spear }),
  // ---- 알모아데
  hafsAF: dark({ frame: [21, 76, 12], brow: 1.2, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 6, hair: B, wear: cloak(P, W, robe(W, P, null)), hat: wrap(W, { cap: P, tail: true, high: 1 }), under: scimitar }),
  drumAF: dark({ frame: [24, 73, 16], brow: 0.6, open: 5, mouth: 'shout', nose: 11, beard: 3, hair: B, wear: robe(P, C, null), hat: wrap(P), over: drum }),
};
