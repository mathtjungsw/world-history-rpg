import { INK } from './palette.js';
import { banner, bald, both, cloak, curled, furs, knit, lamellae, linen, pearls, purse, roll, shaggy, shieldB, spangen } from './portraits-belisarius.js';
import { apron, beads, crossbow, hammer, hood, kerchief, keys } from './portraits-charlesbold.js';
import { jewel, plain, scales, scarf, stole, woven } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { bowls, coronal, fur, habit, kettles, quill } from './portraits-jeanne.js';
import { book, bow, greats, hairs, mail, mailed, nasals, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 스테판 두샨 편의 인물. 황제의 둥근 관과 늘어뜨린 구슬 줄, 십자로 두른 구슬 띠, 짙은 수염은 14세기 발칸의 성당 벽화를 넓게 참고했다.
// 동로마 귀족의 높은 모자와 사슬 두건, 테가 넓은 쇠모자도 그 무렵의 벽화와 유물을 참고했다. 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night, T = INK.stone;
const K = INK.nemanjic, O = INK.bosnia, P = INK.palaiologos, U = INK.anjou, F = INK.asenid, X = INK.raska;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 쓴 것과 입은 것

// 둥근 황제의 관과 양쪽에 늘어뜨린 구슬 줄
const dome = (hair, gem = R) => (p) => {
  hairs(hair)(p); p.paint(curve([[21, 32], [20, 17], [30, 5], [48, 0], [66, 5], [76, 17], [75, 32], [48, 27]]), Q, { tone: 0.6, detail: (x, y) => (mod(x + 3, 11) === 0 ? -0.8 : mod(y, 9) === 0 ? 0.8 : 0.1) }).paint(curve([[21, 33], [22, 24], [48, 19], [74, 24], [75, 33], [48, 28]]), G, { tone: 1 });
  for (const [x, y] of [[30, 26], [66, 26]]) p.paint(ellipse(x, y, 2.8, 2.6), V, { tone: 1 }); p.paint(ellipse(48, 23, 3.8, 3.6), gem, { tone: 1.1 }).paint(ellipse(47, 22, 1.1, 1.1), W, { tone: 2, edge: false }).paint(ellipse(48, -2, 2.6, 2.6), W, { tone: 1.2 });
  for (const x of [19, 77]) for (let k = 0; k < 6; k += 1) p.paint(ellipse(x + (k % 2 ? 0.6 : 0), 35 + k * 4.6, 1.8, 2), k === 5 ? R : W, { tone: 1.1 });
};
// 십자로 두른 구슬 띠
const loros = (cloth, band = Q) => (p) => {
  linen(cloth)(p); p.paint(curve([[20, 80], [32, 76], [66, 104], [48, 104]]), band, { tone: 0.8, detail: (x, y) => (mod(x + y, 6) === 0 ? -0.9 : 0.2) }).paint(curve([[76, 80], [64, 76], [30, 104], [48, 104]]), band, { tone: 1, detail: (x, y) => (mod(x - y, 6) === 0 ? -0.9 : 0.2) });
  for (const [x, y] of [[29, 83], [39, 91], [57, 91], [67, 83]]) p.paint(ellipse(x, y, 2.4, 2.4), R, { tone: 1 }); p.paint(ellipse(48, 98, 3.4, 3.4), V, { tone: 1.1 });
};
// 사슬 옷 위의 겉옷. sign은 가슴의 무늬
export const coat = (cloth, mark = null, sign = 'eagle') => (p) => {
  mail(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth, { tone: 0.6, detail: (x) => (mod(x, 11) === 0 ? -0.8 : 0.1) });
  if (sign === 'eagle' && mark) p.paint(curve([[48, 90], [54, 93], [68, 87], [64, 97], [54, 99], [48, 104], [42, 99], [32, 97], [28, 87], [42, 93]]), mark, { tone: 0.8 }).paint(limb(45, 91, 1.6, 41, 87, 1.4), mark, { tone: 1 }).paint(limb(51, 91, 1.6, 55, 87, 1.4), mark, { tone: 1 });
  if (sign === 'cross') p.paint(limb(48, 88, 2.4, 48, 104, 2.4), mark, { tone: 0.8 }).paint(limb(38, 95, 2.4, 58, 95, 2.4), mark, { tone: 0.8 });
  if (sign === 'bend') p.paint(limb(20, 84, 3, 74, 104, 3), mark, { tone: 0.8 });
  if (sign === 'lily') for (const [x, y] of [[28, 91], [48, 97], [68, 91]]) p.paint(curve([[x, y - 5], [x + 2, y], [x + 5, y - 1], [x + 1.6, y + 5], [x - 1.6, y + 5], [x - 5, y - 1], [x - 2, y]]), mark, { tone: 1.1 });
  if (sign === 'discs') for (const [x, y] of [[26, 90], [48, 95], [70, 90], [36, 101], [60, 101]]) p.paint(ellipse(x, y, 4, 4), mark, { tone: 1 });
};
// 동로마 귀족의 높은 모자
const tallhat = (cloth, brim, hair) => (p) => {
  hairs(hair)(p); p.paint(curve([[25, 27], [22, 6], [30, -8], [48, -12], [66, -8], [74, 6], [71, 27], [48, 22]]), cloth, { tone: 0.7, detail: (x) => (mod(x, 13) === 0 ? -0.8 : 0.1) }).paint(curve([[16, 34], [22, 25], [48, 20], [74, 25], [80, 34], [48, 28]]), brim, { tone: 1 });
};
const crownMail = (metal, gem = R) => (p, team) => { mailed(metal)(p, team); coronal(p, gem); };
const feltcap = (cloth, rim) => (p) => { hairs(B)(p); p.paint(curve([[24, 30], [25, 15], [36, 5], [48, 3], [60, 5], [71, 15], [72, 30], [48, 25]]), cloth, { tone: 0.9 }).paint(limb(24, 30, 2.2, 72, 30, 2.2), rim, { tone: 0.8 }); };
const wimple = (cloth, gem) => (p) => { scarf(cloth, L)(p); p.paint(curve([[23, 27], [23, 14], [34, 8], [48, 5], [62, 8], [73, 14], [73, 27], [48, 22]]), Q, { tone: 0.8 }); for (const [x, y] of [[34, 17], [48, 14], [62, 17]]) p.paint(ellipse(x, y, 2.6, 2.6), gem, { tone: 1.1 }); };

// ---- 손에 든 것

const bricks = (p) => { for (const [x, y] of [[70, 96], [86, 94], [78, 86]]) p.paint(shape([[x - 8, y - 4], [x + 7, y - 5], [x + 8, y + 3], [x - 7, y + 4]], { round: 0.08 }), T, { tone: 0.8, detail: (a, b) => (mod(a * 1.3 + b, 8) === 0 ? -0.9 : 0.2) }); };
const horn = (p) => p.paint(curve([[66, 100], [78, 98], [88, 88], [92, 72], [101, 66], [99, 86], [90, 100], [76, 106], [66, 106]]), D, { tone: 0.9 }).paint(limb(90, 74, 2.2, 101, 71, 2.2), G, { tone: 1.1 }).paint(limb(70, 98, 1.8, 71, 106, 1.8), G, { tone: 1.1 });
const letterD = (p) => p.paint(shape([[64, 76], [98, 73], [101, 99], [67, 102]], { round: 0.06 }), C, { tone: 0.9, detail: (x, y) => (mod(y + x * 0.1, 6) === 0 && x < 92 && y < 90 ? -1.4 : 0.2) }).paint(ellipse(84, 96, 5, 4.6), Q, { tone: 1.1 });
const bellD = (p) => p.paint(curve([[66, 100], [70, 92], [72, 78], [82, 71], [92, 78], [94, 92], [98, 100]]), G, { tone: 0.8 }).paint(limb(66, 100, 2, 98, 100, 2), G, { tone: 1.2 }).paint(ellipse(82, 103, 3, 3), I, { tone: 0.6 }).paint(limb(80, 80, 0.8, 84, 90, 0.8), I, { tone: 0.2, edge: false });
const rungs = (p) => { for (const x of [72, 92]) p.paint(limb(x, 104, 1.8, x + 2, 34, 1.8), L, { tone: 0.8 }); for (let y = 44; y < 104; y += 11) p.paint(limb(73, y, 1.5, 93, y - 1, 1.5), L, { tone: 1.1 }); };
const grapes = (p) => { p.paint(limb(82, 72, 1.2, 84, 64, 1.2), L, { tone: 0.6 }).paint(ellipse(91, 71, 6, 4), V, { tone: 1 }); for (const [x, y] of [[74, 78], [81, 77], [88, 78], [77, 85], [84, 85], [80, 92], [87, 91], [83, 98]]) p.paint(ellipse(x, y, 4.2, 4.2), P, { tone: 1 }); };
const rein = (p) => p.paint(curve([[64, 104], [70, 84], [84, 70], [98, 74], [100, 86], [86, 86], [84, 104]]), L, { tone: 0.5, detail: strands }).paint(limb(80, 78, 1.2, 96, 82, 1.2), K, { tone: 1 }).paint(ellipse(88, 76, 1.6, 1.6), B, { tone: 0 });
const saddle = (p) => p.paint(curve([[62, 88], [68, 76], [76, 86], [90, 84], [96, 72], [101, 86], [98, 100], [80, 104], [64, 98]]), L, { tone: 0.8 }).paint(curve([[68, 90], [80, 92], [94, 88], [92, 98], [80, 101], [68, 97]]), K, { tone: 0.8 });
const potD = (p) => { p.paint(curve([[64, 80], [100, 80], [102, 94], [94, 104], [70, 104], [62, 94]]), I, { tone: 0.5 }).paint(ellipse(82, 80, 18, 4.6), A, { tone: 1 }); for (const [x, y] of [[74, 68], [84, 63], [92, 69]]) p.paint(curve([[x - 2, y + 6], [x + 1, y], [x - 1, y - 7], [x + 3, y - 1], [x + 1, y + 6]]), W, { tone: 0.8 }); };
const patch = (x, y) => (p) => p.paint(limb(x - 9, y, 3, x + 9, y + 3, 3), W, { tone: 0.8 }).paint(ellipse(x + 2, y + 1, 2.2, 1.8), R, { tone: 0.8, edge: false });

// ---- 묶음

const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 13, hair: B, ...more });
const pale = (more) => one({ skin: INK.pale, nose: 12, hair: L, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });

const youth = one({ frame: [22, 73, 12], brow: 0.8, open: 5, thick: 4, mouth: 'calm', nose: 13, beard: 1, hair: B, wear: scales(G, K), hat: both(hairs(B), jewel(R)), under: spear });
const tsar = one({ frame: [22, 76, 13], brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 9, lip: 6, hair: B, wear: loros(K), hat: dome(B), under: spear });

export const DUSAN = {
  dusan: (p, team) => (p.age === 'young' ? youth : tsar)(p, team),
  // ---- 세르비아 사람들
  decanDU: one({ frame: [20, 76, 10], brow: -0.4, open: 2, thick: 3, mouth: 'calm', nose: 15, beard: 11, lip: 7, hair: E, wear: loros(X, G), hat: dome(E, A), over: wrinkles }),
  hreljaDU: one({ frame: [23, 75, 14], brow: 1.2, open: 4, mouth: 'smile', nose: 15, beard: 8, lip: 9, hair: I, wear: both(cloak(H, G, scales(I, K))), hat: spangen({ metal: S, band: G, plume: W }), under: both(sword), over: scarred(62, 48) }),
  gjurasDU: pale({ frame: [22, 74, 14], brow: 0.4, open: 5, mouth: 'smile', nose: 13, beard: 3, lip: 7, hair: Y, wear: coat(V, K), hat: kettles(S, V), under: spear }),
  mladenDU: one({ frame: [23, 76, 14], brow: 1, mouth: 'frown', nose: 14, beard: 9, hair: I, wear: coat(A, W, 'bend'), hat: mailed(I), under: shieldB(A, W), over: wrinkles }),
  vojnoDU: one({ frame: [23, 74, 15], brow: 1.6, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 5, lip: 8, hair: B, wear: furs(R, H), hat: shaggy(L, H), under: sword }),
  karavidaDU: one({ frame: [21, 75, 12], brow: 0.2, open: 4, mouth: 'smile', nose: 16, beard: 5, hair: I, wear: both(woven(N, Q, G)), hat: tallhat(R, W, I), over: letterD }),
  bogojeDU: one({ frame: [24, 74, 16], brow: 1.8, open: 5, thick: 5, mouth: 'shout', nose: 13, beard: 6, lip: 8, hair: L, wear: coat(R, B, 'bend'), hat: nasals(I, R), under: sword }),
  sumaDU: one({ frame: [21, 73, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 2, lip: 10, hair: B, wear: furs(C, L), hat: feltcap(W, B), under: spear }),
  oliverDU: one({ frame: [22, 75, 13], brow: 0.6, open: 4, mouth: 'smile', nose: 14, beard: 6, lip: 5, hair: B, wear: both(cloak(R, Q, scales(G, K))), hat: tallhat(W, R, B), under: sword }),
  palmanDU: pale({ frame: [24, 74, 16], brow: 0.8, open: 5, mouth: 'smile', nose: 13, beard: 2, lip: 8, hair: D, wear: coat(W, B, 'cross'), hat: greats(S, K), under: banner(K) }),
  vojihnaDU: one({ frame: [22, 74, 13], brow: 0.2, open: 5, mouth: 'smile', nose: 13, beard: 4, hair: L, wear: coat(N, Q, 'discs'), hat: mailed(S), over: keys }),
  bratkoDU: pale({ frame: [22, 74, 14], brow: -0.4, open: 4, mouth: 'frown', nose: 13, beard: 3, hair: L, wear: coat(K, R), hat: kettles(I, K), over: grapes }),
  preljubDU: one({ frame: [21, 73, 13], brow: -0.6, open: 5, thick: 4, mouth: 'frown', nose: 13, beard: 3, lip: 6, hair: B, wear: lamellae(S, R), hat: spangen({ metal: S, band: R }), over: saddle }),
  dejanDU: pale({ frame: [22, 74, 13], brow: 0.6, open: 5, mouth: 'calm', nose: 13, beard: 6, hair: Y, wear: coat(A, Q, 'eagle'), hat: both(hairs(Y), jewel(A)), under: shieldB(K, R) }),
  hlapenDU: one({ frame: [23, 73, 15], brow: 1.4, open: 4, mouth: 'smile', nose: 12, beard: 4, lip: 10, hair: L, wear: coat(Y, B, 'bend'), hat: nasals(S, Y), under: spear }),
  borilDU: one({ frame: [21, 74, 12], brow: -0.4, open: 6, mouth: 'frown', nose: 14, beard: 3, hair: B, wear: both(coat(V, Q, 'discs'), patch(70, 88)), hat: hairs(B), over: purse }),
  bucaDU: one({ frame: [20, 74, 11], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 15, beard: 1, hair: L, wear: both(cloak(R, W, linen(N))), hat: roll(R, L), over: purse }),
  syrgiDU: one({ frame: [21, 74, 12], brow: 0.2, open: 5, thick: 4, mouth: 'smile', nose: 14, beard: 3, lip: 6, hair: B, wear: both(cloak(P, G, lamellae(G, R))), hat: curled(B), over: keys }),
  kantaDU: one({ frame: [20, 77, 10], brow: 0.4, open: 3, thick: 3, mouth: 'calm', nose: 16, beard: 13, lip: 7, hair: I, wear: loros(P, G), hat: tallhat(W, Q, I), over: book }),
  mishaDU: pale({ frame: [22, 73, 14], brow: 0, open: 6, mouth: 'smile', nose: 11, lip: 3, hair: Y, wear: linen(V), hat: knit(D, L), over: bricks }),
  ruzaDU: lady({ frame: [21, 73, 11], brow: 0.8, open: 5, nose: 11, hair: B, skin: INK.skin, wear: both(linen(R), beads), hat: kerchief(W, B), over: potD }),
  georgiDU: pale({ frame: [19, 74, 9], brow: -0.4, open: 6, thick: 2, mouth: 'calm', nose: 15, beard: 2, hair: L, wear: plain(N), hat: bowls(L), over: both(quill, letterD) }),
  srdjanDU: pale({ frame: [20, 72, 11], brow: 0.6, open: 4, mouth: 'smile', nose: 12, hair: D, wear: furs(V, H), hat: shaggy(Y, H), under: bow }),
  lekaDU: one({ frame: [21, 73, 12], brow: 1.2, open: 4, mouth: 'smile', nose: 15, beard: 1, lip: 9, hair: B, wear: furs(R, C), hat: feltcap(C, R), under: bow }),
  sasDU: pale({ frame: [24, 73, 16], brow: 0, open: 5, mouth: 'smile', nose: 14, beard: 6, hair: Y, wear: apron(T, L), hat: hood(I), under: rungs, over: hammer }),
  // ---- 보스니아
  raidDU: pale({ frame: [24, 74, 16], brow: 0, open: 5, mouth: 'frown', nose: 13, beard: 5, lip: 9, hair: L, wear: furs(O, L), hat: kettles(I, O), over: bellD }),
  bosDU: pale({ frame: [23, 74, 14], brow: 1.6, mouth: 'frown', nose: 13, beard: 7, hair: B, wear: coat(O, W, 'bend'), hat: mailed(I), under: sword }),
  kotroDU: pale({ frame: [21, 75, 12], brow: 0.6, open: 5, thick: 4, mouth: 'calm', nose: 14, beard: 6, lip: 5, hair: Y, wear: both(cloak(O, H, scales(S, O))), hat: crownMail(S, V), under: sword }),
  noviDU: pale({ frame: [23, 74, 15], brow: 1.2, open: 4, mouth: 'shout', nose: 12, beard: 3, hair: D, wear: coat(O, Q, 'lily'), hat: nasals(I, O), under: shieldB(O, W) }),
  // ---- 불가리아
  mihailDU: one({ frame: [22, 75, 13], brow: 1.4, open: 5, thick: 4, mouth: 'frown', nose: 14, beard: 9, lip: 7, hair: L, wear: loros(F, Q), hat: dome(L, V), under: sword }),
  bannerDU: one({ frame: [23, 74, 14], brow: 1.6, open: 5, mouth: 'shout', nose: 13, beard: 5, hair: B, wear: scales(I, F), hat: spangen({ metal: S, band: F, plume: R }), under: banner(F) }),
  // ---- 아버지의 군대
  nerodDU: one({ frame: [23, 76, 14], brow: -0.6, open: 4, mouth: 'frown', nose: 14, beard: 8, hair: E, wear: coat(X, K, 'cross'), hat: mailed(S), under: spear, over: wrinkles }),
  petricDU: pale({ frame: [24, 74, 16], brow: 1, mouth: 'frown', nose: 13, beard: 4, hair: L, wear: coat(X, W, 'bend'), hat: kettles(I, X), over: keys }),
  // ---- 동로마
  gateDU: one({ frame: [23, 75, 14], brow: 1.2, mouth: 'frown', nose: 15, beard: 6, hair: B, wear: lamellae(I, P), hat: spangen({ metal: I, band: P }), under: spear, over: keys }),
  roadDU: one({ frame: [21, 73, 13], brow: 0, open: 6, mouth: 'calm', nose: 14, beard: 2, hair: L, wear: lamellae(S, A), hat: nasals(S, P), over: rein }),
  palDU: one({ frame: [20, 74, 11], brow: 1.2, open: 4, mouth: 'smile', nose: 15, beard: 4, lip: 5, hair: B, wear: both(cloak(P, Q, lamellae(G, P))), hat: tallhat(P, Q, B), under: bow }),
  vodgDU: one({ frame: [24, 74, 15], brow: 1.6, mouth: 'shout', nose: 13, beard: 7, hair: L, wear: lamellae(I, V), hat: hairs(L), over: hammer }),
  konstDU: one({ frame: [21, 76, 12], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 16, beard: 7, lip: 6, hair: I, wear: both(cloak(R, G, scales(S, P))), hat: tallhat(R, G, I), under: sword }),
  serbowDU: one({ frame: [20, 73, 11], brow: 0.4, open: 3, mouth: 'smile', nose: 14, beard: 2, hair: B, wear: linen(T), hat: hood(P), under: crossbow, over: patch(30, 90) }),
  serwDU: one({ frame: [22, 76, 12], brow: 0.8, open: 3, mouth: 'frown', nose: 15, beard: 8, hair: E, wear: lamellae(S, P), hat: kettles(I, P), under: spear, over: wrinkles }),
  janinDU: one({ frame: [21, 75, 11], brow: -0.8, open: 4, mouth: 'frown', nose: 15, beard: 5, hair: L, wear: lamellae(I, A), hat: scarf(C, L), over: keys }),
  artaDU: one({ frame: [22, 74, 14], brow: 1.4, open: 5, mouth: 'shout', nose: 14, beard: 4, lip: 7, hair: B, wear: scales(G, P), hat: spangen({ metal: G, band: P, plume: A }), under: sword }),
  lyzikDU: one({ frame: [22, 76, 13], brow: 1.6, open: 5, thick: 5, mouth: 'frown', nose: 15, beard: 12, lip: 10, hair: B, wear: lamellae(G, R), hat: spangen({ metal: S, band: Q }), under: both(sword, shieldB(P, Q)) }),
  makroDU: one({ frame: [23, 75, 14], brow: -0.2, open: 4, mouth: 'calm', nose: 14, beard: 6, hair: I, wear: scales(I, P), hat: mailed(I), under: shieldB(R, Q) }),
  // ---- 헝가리
  lajosDU: pale({ frame: [21, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'calm', nose: 13, beard: 4, lip: 5, hair: D, wear: coat(U, Q, 'lily'), hat: crownMail(S, A), under: sword }),
  baitDU: one({ frame: [23, 73, 15], brow: 0, open: 4, mouth: 'smile', nose: 12, beard: 1, lip: 11, hair: B, wear: furs(U, L), hat: shaggy(U, H), over: rein }),
  // ---- 이야기 속 사람들
  helenaDU: lady({ frame: [20, 73, 10], brow: 0.8, open: 5, nose: 12, hair: L, wear: both(loros(R), pearls), hat: wimple(W, R) }),
  joanikDU: one({ frame: [21, 77, 11], brow: -0.4, open: 4, mouth: 'calm', nose: 15, beard: 14, hair: E, wear: both(habit(N, null), stole(W)), hat: both(bald(E), (p) => p.paint(curve([[25, 29], [25, 4], [48, -4], [71, 4], [71, 29], [48, 24]]), B, { tone: 0.8 }).paint(limb(48, 5, 1.4, 48, 19, 1.4), Q, { tone: 1.2 }).paint(limb(43, 11, 1.4, 53, 11, 1.4), Q, { tone: 1.2 })), over: both(wrinkles, staff) }),
  urosDU: pale({ frame: [21, 69, 12], brow: -0.2, open: 6, thick: 2, mouth: 'calm', nose: 9, hair: L, wear: loros(K), hat: dome(L, A) }),
  andronDU: one({ frame: [21, 74, 12], brow: 0.2, open: 5, mouth: 'smile', nose: 15, beard: 5, lip: 6, hair: L, wear: loros(P, Q), hat: dome(L, R), over: horn }),
};
