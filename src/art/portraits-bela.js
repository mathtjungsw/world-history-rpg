import { INK } from './palette.js';
import { banner, bald, both, cloak, curled, fringe, furs, knit, lamellae, linen, purse, roll, shaggy, shieldB, spangen } from './portraits-belisarius.js';
import { apron, beads, crossbow, hammer, hood, kerchief, keys } from './portraits-charlesbold.js';
import { jewel, peaked, plain, scales, scarf, stole, woven } from './portraits-theodoric.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { bowls, coronal, fur, habit, kettles, mitre, quill, shaved } from './portraits-jeanne.js';
import { book, bow, greats, hairs, mail, mailed, nasals, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { staff } from './portraits-zhuyuanzhang.js';

// 벨러 4세 편의 인물. 왕의 얼굴을 그린 믿을 만한 그림은 없다. 앉은 왕의 단순한 관은 13세기의 인장을 넓게 참고했다.
// 사슬 두건과 통 모양 투구, 쿠만의 뾰족한 모자와 땋은 머리도 그 무렵의 유물과 벽화를 참고했다. 얼굴과 옷의 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, Q = INK.yellow, N = INK.night, T = INK.stone;
const K = INK.arpad, U = INK.halych, O = INK.babenberg, Z = INK.premysl, M = INK.mongol, F = INK.asenid;
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 쓴 것과 입은 것

// 꽃잎 네 개의 단순한 금관
const lily = (hair) => (p) => {
  hairs(hair)(p); p.paint(curve([[22, 32], [23, 22], [34, 17], [48, 15], [62, 17], [73, 22], [74, 32], [62, 28], [48, 26], [34, 28]]), Q, { tone: 0.8 });
  for (const [x, y, k] of [[27, 21, 0.8], [48, 15, 1.1], [69, 21, 0.8]]) p.paint(curve([[x - 3.4 * k, y + 2], [x - 6 * k, y - 5 * k], [x - 2.4 * k, y - 5 * k], [x, y - 12 * k], [x + 2.4 * k, y - 5 * k], [x + 6 * k, y - 5 * k], [x + 3.4 * k, y + 2]]), Q, { tone: 1 });
  p.paint(ellipse(48, 21, 3, 2.6), V, { tone: 1.1 }).paint(ellipse(34, 23, 2, 2), R, { tone: 1 }).paint(ellipse(62, 23, 2, 2), R, { tone: 1 });
};
// 붉은 바탕에 흰 줄을 두른 겉옷
export const striped = (base = mail, cloth = K, bar = W) => (p) => {
  base(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth, { tone: 0.6, detail: (x) => (mod(x, 12) === 0 ? -0.8 : 0.1) });
  for (const y of [90, 99]) p.paint(limb(12, y, 1.8, 84, y, 1.8), bar, { tone: 0.8, edge: false });
};
// 사슬 옷 위의 겉옷. sign은 가슴의 무늬
const coat = (cloth, mark = null, sign = 'bar') => (p) => {
  mail(p); p.paint(shape([[14, 80], [36, 76], [48, 87], [60, 76], [82, 80], [86, 104], [10, 104]], { round: 0.25 }), cloth, { tone: 0.6, detail: (x) => (mod(x, 11) === 0 ? -0.8 : 0.1) });
  if (sign === 'bar' && mark) p.paint(limb(12, 94, 3.4, 84, 94, 3.4), mark, { tone: 0.8, edge: false });
  if (sign === 'cross') p.paint(limb(48, 89, 2.4, 48, 104, 2.4), mark, { tone: 0.8 }).paint(limb(39, 95, 2.4, 57, 95, 2.4), mark, { tone: 0.8 });
  if (sign === 'wolf') for (const x of [28, 48, 68]) p.paint(shape([[x - 8, 90], [x + 8, 90], [x - 2, 103]], { round: 0.1 }), mark, { tone: 0.8 });
  if (sign === 'lion') p.paint(curve([[40, 104], [38, 94], [43, 88], [52, 87], [57, 92], [54, 97], [57, 104]]), mark, { tone: 0.8 }).paint(ellipse(48, 92, 2, 2), B, { tone: 1, edge: false });
  if (sign === 'eagle') p.paint(curve([[48, 86], [52, 92], [66, 88], [62, 98], [52, 100], [48, 104], [44, 100], [34, 98], [30, 88], [44, 92]]), mark, { tone: 0.8 });
};
// 쿠만의 뾰족한 펠트 모자와 땋은 머리
const kuman = (felt, trim) => (p) => { peaked(felt, trim, B)(p); for (const x of [19, 77]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(x + (k % 2), 46 + k * 7, 3, 4.2), B, { tone: 0.6 + (k % 2) * 0.4 }); };
// 뾰족한 루시 투구
const shelom = (metal = S, trim = Q) => (p) => {
  mailed(I)(p); p.paint(curve([[23, 36], [26, 18], [40, 4], [47, -14], [49, -14], [56, 4], [70, 18], [73, 36], [48, 29]]), metal, { tone: 0.6, detail: (x) => (Math.abs(x - 48) < 1.2 ? 1.2 : 0) }).paint(limb(23, 34, 2.2, 73, 34, 2.2), trim, { tone: 1 });
};
// 양옆 머리를 땋아 고리로 만든 몽골 장수
const loops = (cap, trim) => (p) => { shaggy(cap, trim)(p); for (const x of [18, 78]) p.paint(ellipse(x, 54, 5, 7), B, { tone: 0.6 }).paint(ellipse(x, 54, 2.2, 3.8), INK.tan, { tone: 0 }); };
const crownMail = (metal, gem = R) => (p, team) => { mailed(metal)(p, team); coronal(p, gem); };
const veilN = (p) => { hood(B)(p); p.paint(curve([[25, 40], [28, 26], [48, 20], [68, 26], [71, 40], [62, 31], [48, 28], [34, 31]]), W, { tone: 1 }); };

// ---- 손에 든 것

const chairW = (p) => { p.paint(shape([[68, 58], [94, 56], [96, 84], [70, 86]], { round: 0.06 }), L, { tone: 0.8 }).paint(shape([[72, 62], [90, 60], [92, 79], [74, 81]], { round: 0.06 }), K, { tone: 0.8 }).paint(limb(66, 88, 2.6, 100, 85, 2.6), L, { tone: 1.1 }); for (const x of [69, 97]) p.paint(limb(x, 88, 1.8, x, 104, 1.8), L, { tone: 0.6 }); for (const x of [68, 94]) p.paint(ellipse(x, 56, 2.8, 2.8), G, { tone: 1.2 }); };
const stoneK = (p) => p.paint(shape([[66, 82], [98, 79], [100, 101], [68, 104]], { round: 0.1 }), T, { tone: 0.8, detail: (x, y) => (mod(x * 1.3 + y * 0.7, 11) === 0 ? -1 : 0.2) }).paint(limb(74, 88, 0.8, 84, 91, 0.8), I, { tone: 0.4, edge: false }).paint(limb(84, 91, 0.8, 82, 98, 0.8), I, { tone: 0.4, edge: false });
const twoStones = (p) => { for (const [x, y, r] of [[78, 92, 7], [92, 84, 5.4]]) p.paint(ellipse(x, y, r, r * 0.86), T, { tone: 0.8, detail: (a, b) => (mod(a + b * 1.4, 7) === 0 ? -1 : 0.2) }); };
const spoonW = (p) => { p.paint(limb(80, 104, 2, 86, 62, 1.8), D, { tone: 0.9 }).paint(ellipse(88, 52, 7.4, 9.4, 8), D, { tone: 1.1 }).paint(ellipse(88, 53, 4.4, 6.2, 8), L, { tone: 0.6 }); };
const oar = (p) => p.paint(limb(80, 104, 2.2, 85, 36, 2), L, { tone: 0.9 }).paint(curve([[86, 40], [78, 26], [79, 6], [87, -4], [95, 6], [95, 26]]), D, { tone: 0.9, detail: (x) => (mod(x, 6) === 0 ? -0.9 : 0.2) });
const honey = (p) => p.paint(curve([[70, 104], [66, 92], [72, 82], [92, 82], [98, 92], [94, 104]]), Y, { tone: 0.6 }).paint(limb(70, 82, 2.6, 94, 82, 2.6), C, { tone: 0.9 }).paint(curve([[76, 84], [78, 94], [82, 90], [86, 98], [90, 84]]), Q, { tone: 1.2 });
const letter = (p) => p.paint(shape([[64, 76], [98, 73], [101, 99], [67, 102]], { round: 0.06 }), C, { tone: 0.9, detail: (x, y) => (mod(y + x * 0.1, 6) === 0 && x < 92 ? -1.4 : 0.2) }).paint(ellipse(90, 97, 4, 3.6), R, { tone: 0.9 });
const potW = (p) => { p.paint(curve([[64, 80], [100, 80], [102, 94], [94, 104], [70, 104], [62, 94]]), I, { tone: 0.5 }).paint(ellipse(82, 80, 18, 4.6), B, { tone: 0.4 }).paint(curve([[66, 78], [70, 64], [82, 58], [94, 64], [98, 78], [95, 78], [91, 67], [82, 62], [73, 67], [69, 78]]), I, { tone: 0.9 }); };
const silver = (p) => p.paint(curve([[72, 78], [94, 76], [92, 88], [86, 93], [87, 100], [94, 103], [76, 104], [81, 100], [81, 93], [74, 89]]), E, { tone: 0.9 }).paint(ellipse(83, 77, 11, 2.8), W, { tone: 0.8 });
const rein = (p) => p.paint(curve([[64, 104], [70, 84], [84, 70], [98, 74], [100, 86], [86, 86], [84, 104]]), L, { tone: 0.5, detail: strands }).paint(limb(80, 78, 1.2, 96, 82, 1.2), K, { tone: 1 }).paint(ellipse(88, 76, 1.6, 1.6), B, { tone: 0 });
const wheat = (p) => { for (const [a, b, t] of [[72, 60, 0.4], [82, 52, 1], [92, 60, 0.6]]) { p.paint(limb(82, 104, 1, a, b, 0.8), D, { tone: 0.6 }); for (let k = 0; k < 4; k += 1) for (const d of [-2.4, 2.4]) p.paint(ellipse(a + d, b + k * 4, 2, 3), Q, { tone: t }); } };
const bandage = (x, y) => (p) => p.paint(limb(x - 9, y, 3, x + 9, y + 3, 3), W, { tone: 0.8 }).paint(ellipse(x + 2, y + 1, 2.2, 1.8), R, { tone: 0.8, edge: false });

// ---- 묶음

const one = (more) => person({ skin: INK.skin, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, nose: 13, hair: B, ...more });
const pale = (more) => one({ skin: INK.pale, nose: 12, hair: L, ...more });
const nomad = (more) => person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 3, thick: 4, nose: 12, hair: B, lip: 7, ...more });
const lady = (more) => pale({ frame: [20, 73, 9], brow: 0.4, open: 5, thick: 2, nose: 10, lash: true, mouth: 'smile', ...more });

const youth = pale({ frame: [20, 74, 10], brow: 0.8, open: 5, thick: 3, mouth: 'calm', nose: 13, hair: L, wear: striped(), hat: hairs(L), under: sword });
const king = pale({ frame: [20, 76, 10], brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 14, beard: 3, lip: 4, hair: L, wear: striped(linen(C)), hat: lily(L), over: stoneK });
const old = pale({ frame: [20, 77, 10], brow: 0.2, open: 4, thick: 3, mouth: 'calm', nose: 15, beard: 9, lip: 6, hair: W, wear: both(striped(linen(C)), (p) => p.paint(curve([[24, 82], [36, 74], [48, 88], [60, 74], [72, 82], [62, 92], [48, 97], [34, 92]]), H, { tone: 0.8, detail: strands })), hat: lily(E), over: both(wrinkles, stoneK) });

export const BELA = {
  bela: (p, team) => ({ young: youth, elder: old }[p.age] ?? king)(p, team),
  // ---- 왕과 함께한 사람들
  denesBE: pale({ frame: [23, 74, 14], brow: 0.2, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 2, lip: 7, hair: Y, wear: coat(A, W), hat: both(hairs(Y), bandage(44, 26)), under: spear, over: twoStones }),
  bogomerBE: one({ frame: [24, 75, 15], brow: 1.4, mouth: 'frown', nose: 14, beard: 6, lip: 8, hair: B, wear: furs(L, H), hat: shaggy(H, L), under: sword }),
  herbordBE: pale({ frame: [22, 75, 13], brow: 1, mouth: 'smile', nose: 13, beard: 4, hair: D, wear: coat(V, Q), hat: nasals(S, V), under: spear }),
  paulBE: one({ frame: [21, 74, 12], brow: 0.8, open: 5, mouth: 'smile', nose: 14, beard: 1, lip: 6, wear: both(scales(S, A)), hat: curled(B), under: both(sword, shieldB(A, W)) }),
  kalmanBE: pale({ frame: [20, 74, 10], brow: 0.6, open: 5, mouth: 'calm', nose: 13, beard: 2, hair: L, wear: coat(K, W, 'cross'), hat: crownMail(S, A), under: sword }),
  ugrinBE: pale({ frame: [24, 75, 15], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 15, beard: 7, lip: 5, hair: I, wear: both(mail, stole(N)), hat: (p) => mitre(p, W, G), under: sword }),
  moricBE: pale({ frame: [19, 73, 10], brow: 0, open: 6, thick: 3, mouth: 'smile', nose: 12, hair: Y, wear: coat(C, K), hat: mailed(S), over: rein }),
  ernyeBE: pale({ frame: [23, 74, 15], brow: 1.2, thick: 4, mouth: 'smile', nose: 13, beard: 5, lip: 8, hair: L, wear: coat(N, G, 'eagle'), hat: spangen({ metal: S, band: G, nasal: true }), under: spear }),
  andrasBE: pale({ frame: [22, 74, 14], brow: 0.8, open: 5, mouth: 'calm', nose: 12, beard: 1, hair: L, wear: coat(T, K), hat: kettles(S, K), over: rein }),
  detreBE: one({ frame: [21, 74, 12], brow: 1.2, open: 5, mouth: 'smile', nose: 13, beard: 3, hair: L, lip: 6, wear: both(coat(Y, W), bandage(28, 90)), hat: mailed(I), under: spear }),
  rolandBE: pale({ frame: [22, 77, 13], brow: 0.8, open: 4, mouth: 'calm', nose: 15, beard: 6, lip: 5, hair: I, wear: coat(V, W, 'cross'), hat: spangen({ metal: S, band: V, plume: W }), under: banner(K), over: wrinkles }),
  rastislavBE: pale({ frame: [20, 74, 11], brow: 1, open: 5, mouth: 'smile', nose: 13, beard: 3, lip: 6, hair: D, wear: both(scales(G, U)), hat: shelom(S, G), under: both(sword, shieldB(U, G)) }),
  lorincBE: one({ frame: [24, 73, 16], brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 2, hair: B, wear: coat(R, W), hat: nasals(I, R), under: both(sword, banner(K)) }),
  mikudBE: pale({ frame: [22, 72, 13], brow: 1.6, open: 5, mouth: 'frown', nose: 12, hair: Y, wear: coat(Q, B), hat: kettles(I, Q), over: hammer }),
  istvanBE: pale({ frame: [21, 73, 12], brow: 1.6, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 1, lip: 4, hair: L, wear: both(cloak(Y, H, scales(S, K))), hat: both(hairs(L), jewel(V)), under: sword }),
  gutBE: pale({ frame: [23, 74, 14], brow: -0.4, open: 5, mouth: 'calm', nose: 13, beard: 3, lip: 5, hair: D, wear: coat(R, W, 'wolf'), hat: mailed(S), over: rein }),
  bendeBE: pale({ frame: [22, 74, 14], brow: 0.2, open: 5, mouth: 'smile', nose: 12, beard: 2, hair: Y, wear: furs(V, L), hat: kettles(I, V), under: shieldB(V, W) }),
  mersBE: pale({ frame: [21, 74, 13], brow: 0.8, open: 4, mouth: 'calm', nose: 13, beard: 4, hair: Y, wear: furs(A, L), hat: kettles(I, A), under: spear }),
  balazsBE: one({ frame: [20, 73, 11], brow: 0.4, open: 4, mouth: 'smile', nose: 14, beard: 1, lip: 8, hair: B, wear: furs(C, H), hat: shaggy(L, H), under: bow }),
  kumanBE: nomad({ frame: [21, 73, 12], brow: 0.2, open: 4, thick: 3, mouth: 'smile', lip: 4, wear: furs(Y, G), hat: kuman(R, H), under: bow }),
  boatBE: pale({ frame: [24, 74, 15], brow: 0, open: 4, mouth: 'smile', nose: 13, beard: 6, hair: Y, wear: linen(V), hat: knit(A, C), under: oar, over: scarred(60, 50) }),
  martonBE: pale({ frame: [23, 75, 14], brow: 0.4, open: 4, thick: 4, mouth: 'calm', nose: 14, beard: 5, hair: E, wear: apron(V, L), hat: roll(D, E), over: both(wrinkles, chairW) }),
  rogerBE: one({ frame: [19, 76, 8], brow: -0.6, open: 5, mouth: 'calm', nose: 16, beard: 3, hair: I, wear: habit(N, null), hat: shaved(I), over: book }),
  simonBE: pale({ frame: [19, 74, 9], brow: -0.2, open: 6, thick: 2, mouth: 'calm', nose: 14, hair: Y, wear: plain(N), hat: bowls(Y), over: both(quill, letter) }),
  agnesBE: lady({ frame: [22, 74, 12], brow: -0.4, open: 4, nose: 12, hair: E, wear: both(linen(V), beads), hat: kerchief(C, E), over: both(wrinkles, honey) }),
  // ---- 불가리아와 루시
  alexBE: one({ frame: [20, 74, 11], brow: 0.8, open: 5, mouth: 'smile', nose: 14, beard: 4, hair: B, lip: 5, wear: cloak(F, G, scales(S, F)), hat: both(curled(B), jewel(F)), under: sword }),
  bodonBE: one({ frame: [23, 75, 15], brow: 1.6, mouth: 'frown', nose: 14, beard: 8, hair: L, lip: 7, wear: scales(I, F), hat: spangen({ metal: I, band: F }), over: keys }),
  daniloBE: pale({ frame: [21, 75, 12], brow: 0.8, open: 5, mouth: 'smile', nose: 13, beard: 6, lip: 5, hair: L, wear: both(woven(G, Q, V)), hat: both(hairs(L), jewel(R)), under: both(sword, shieldB(U, Q)) }),
  demjanBE: pale({ frame: [22, 76, 13], brow: 0.4, open: 5, mouth: 'smile', nose: 14, beard: 9, hair: I, wear: fur(U, H), hat: roll(U, I), over: both(wrinkles, keys) }),
  luckBE: pale({ frame: [24, 74, 16], brow: 1.4, mouth: 'frown', nose: 12, beard: 7, hair: Y, wear: lamellae(I, U), hat: shelom(I, U), under: spear }),
  luckbowBE: pale({ frame: [20, 73, 11], brow: 1, open: 3, mouth: 'smile', nose: 13, beard: 3, hair: D, wear: furs(U, L), hat: knit(U, L), under: bow }),
  riverBE: one({ frame: [22, 74, 14], brow: 2, open: 4, mouth: 'shout', nose: 13, beard: 5, hair: B, wear: lamellae(S, R), hat: shelom(S, R), under: sword }),
  vasBE: pale({ frame: [23, 75, 14], brow: 0.8, mouth: 'frown', nose: 13, beard: 8, hair: E, wear: linen(D), hat: shaggy(L, H), under: oar, over: wrinkles }),
  vasilkoBE: pale({ frame: [23, 74, 15], brow: 2, open: 5, thick: 5, mouth: 'frown', nose: 14, beard: 6, hair: L, wear: lamellae(S, Q), hat: shelom(S, Q), under: spear, over: scarred(34, 52) }),
  davidBE: pale({ frame: [20, 77, 10], brow: -0.8, open: 6, mouth: 'calm', nose: 15, beard: 10, hair: W, wear: fur(A, C), hat: both(bald(W)), over: both(wrinkles, staff) }),
  // ---- 몽골
  sibanBE: nomad({ frame: [21, 73, 12], brow: 1.6, open: 3, mouth: 'smile', nose: 11, wear: lamellae(S, M), hat: loops(M, H), under: bow }),
  decoyBE: nomad({ frame: [23, 74, 15], brow: 0, open: 4, mouth: 'smile', nose: 11, chin: 5, wear: furs(M, L), hat: loops(L, H), over: rein }),
  // ---- 오스트리아
  sopronBE: pale({ frame: [23, 75, 14], brow: 1.4, mouth: 'frown', nose: 13, beard: 5, hair: L, wear: coat(O, W), hat: kettles(I, O), under: spear, over: keys }),
  sortieBE: pale({ frame: [21, 73, 12], brow: 1.8, open: 5, mouth: 'shout', nose: 13, hair: D, wear: coat(O, R), hat: nasals(S, R), under: sword }),
  frigyesBE: pale({ frame: [20, 74, 11], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 3, lip: 5, hair: B, wear: coat(R, W), hat: crownMail(S, R), over: silver }),
  lichtBE: pale({ frame: [22, 74, 13], brow: 0.8, open: 5, mouth: 'calm', nose: 13, beard: 2, hair: D, wear: coat(Q, R), hat: greats(S, O), under: banner(R) }),
  krisBE: pale({ frame: [22, 76, 13], brow: 1.4, mouth: 'frown', nose: 14, beard: 8, hair: I, wear: coat(O, V, 'cross'), hat: mailed(I), under: sword, over: wrinkles }),
  preuselBE: pale({ frame: [25, 73, 17], brow: 0.8, open: 6, thick: 4, mouth: 'shout', nose: 12, beard: 1, lip: 9, hair: Y, wear: coat(Y, B), hat: hairs(Y), under: spear }),
  hartBE: pale({ frame: [21, 75, 12], brow: -0.2, open: 5, mouth: 'calm', nose: 14, beard: 4, hair: D, wear: coat(A, Q), hat: kettles(S, A), over: purse }),
  dravaBE: one({ frame: [20, 73, 11], brow: 1.2, open: 3, mouth: 'smile', nose: 13, beard: 2, hair: L, wear: linen(T), hat: hood(V), under: crossbow }),
  // ---- 보헤미아와 모라비아
  moravBE: pale({ frame: [23, 74, 15], brow: 2, open: 5, mouth: 'shout', nose: 12, beard: 4, hair: Y, wear: coat(Z, R), hat: kettles(I, Z), over: wheat }),
  olmBE: pale({ frame: [23, 75, 15], brow: 1.2, mouth: 'frown', nose: 14, beard: 6, hair: L, wear: coat(Z, B, 'eagle'), hat: nasals(I, Z), under: shieldB(Z, R) }),
  ottoBE: pale({ frame: [21, 74, 12], brow: 1, open: 5, mouth: 'smile', nose: 14, beard: 3, lip: 4, hair: L, wear: coat(R, W, 'lion'), hat: crownMail(S, A), under: sword }),
  ironBE: pale({ frame: [24, 74, 16], brow: 1.4, open: 4, mouth: 'shout', nose: 13, beard: 5, hair: Y, wear: coat(I, Z), hat: greats(I, Z), under: spear }),
  vidbgBE: one({ frame: [22, 74, 13], brow: 1.8, open: 4, mouth: 'frown', nose: 14, beard: 5, hair: B, lip: 8, wear: scales(G, F), hat: spangen({ metal: G, band: F, plume: R }), under: sword }),
  vidgBE: one({ frame: [23, 74, 15], brow: 1.2, open: 5, mouth: 'smile', nose: 14, beard: 4, hair: L, lip: 7, wear: scales(I, F), hat: spangen({ metal: I, band: F }), over: keys }),
  // ---- 이야기 속 사람들
  andrewBE: pale({ frame: [22, 75, 13], brow: -0.2, open: 5, mouth: 'smile', nose: 14, beard: 10, lip: 7, hair: E, wear: cloak(N, G, linen(C)), hat: both(hairs(E), (p) => coronal(p, R)), over: both(wrinkles, purse) }),
  mariaBE: lady({ frame: [19, 73, 9], brow: 0.6, open: 5, nose: 12, hair: B, skin: INK.skin, wear: both(woven(A, G, W), beads), hat: both(scarf(W, B), (p) => coronal(p, V)) }),
  julianBE: pale({ frame: [19, 76, 9], brow: -0.4, open: 5, mouth: 'smile', nose: 14, beard: 11, hair: L, wear: habit(C, B), hat: shaved(L), over: spoonW }),
  kotonyBE: nomad({ frame: [23, 75, 14], brow: 0.4, open: 4, mouth: 'smile', nose: 14, chin: 7, lip: 10, hair: I, wear: both(woven(Y, R, G)), hat: kuman(G, H), over: wrinkles }),
  margitBE: lady({ frame: [20, 69, 12], brow: -0.2, open: 6, nose: 9, wear: habit(C, B), hat: veilN, over: potW }),
};
