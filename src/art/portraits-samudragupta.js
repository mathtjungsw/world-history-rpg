import { INK } from './palette.js';
import { cane, cap, chestBare, cord, discs, draped, flowers, goad, hang, highland, jaw, jewel, mark, necklace, palmBook, parted, quilted, rags, sari, sideKnot, turban, veil } from './portraits-chandragupta.js';
import { both } from './portraits-belisarius.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { herb, padded, roundShield, sledge } from './portraits-krishnadevaraya.js';
import { bow, scimitar, spear, wrinkles } from './portraits-saladin.js';
import { frizz, strands } from './portrait-parts.js';

// 사무드라굽타 편의 인물. 왕의 꼭 맞는 모자와 귀걸이, 단추 없는 긴 웃옷은 금화에 새긴 모습을 참고했고, 비나와 활도 금화에 나온다.
// 얼굴과 색, 다른 사람들의 옷과 손에 든 것은 그림 자료가 없어 게임용으로 각색했다. 남쪽 왕들의 차림은 땅마다 다르게 보이도록 나누었다.

const T = INK.tan, U = INK.umber, M = INK.mahogany;
const I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, E = INK.silver, Y = INK.yellow, J = INK.adobe;
const X = INK.gupta, N = INK.naga, K = INK.kosala, F = INK.atavi, Q = INK.kalinga, Z = INK.vengi, P = INK.pallava, O = INK.pushkara;
const wrap = (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2);

// ---- 쓰개

// 금화에 새긴 왕의 모자. 머리에 꼭 맞고 앞에 보석, 가장자리에 구슬 줄이 있다.
const coinCap = ({ cloth = X, gem = R, crest = true, metal = G } = {}) => (p) => {
  p.paint(curve([[22, 36], [21, 20], [32, 6], [48, 1], [64, 6], [75, 20], [74, 36], [62, 29], [48, 27], [34, 29]]), cloth, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.2) });
  p.paint(limb(48, 3, 2, 48, 25, 2.2), metal, { tone: 1 });
  for (let k = 0; k <= 10; k += 1) { const x = 23 + k * 5, y = 33 - Math.sin((k / 10) * Math.PI) * 6; p.paint(ellipse(x, y, 3, 3), k % 2 ? W : metal, { tone: 1.1 }); }
  if (crest) p.paint(shape([[48, -9], [54, 0], [57, 11], [48, 16], [39, 11], [42, 0]], { round: 0.5 }), metal, { tone: 1.1 }).paint(ellipse(48, 7, 3.4, 4.6), gem, { tone: 1.2 });
};
// 끝이 셋인 관
const threePoint = ({ ink = G, gem = R, cloth = null } = {}) => (p) => {
  if (cloth) p.paint(curve([[23, 34], [24, 14], [48, 5], [72, 14], [73, 34], [48, 26]]), cloth, { tone: 0.4, detail: wrap });
  for (const [x, h] of [[29, 4], [67, 4], [48, -7]]) p.paint(shape([[x, h], [x + 9, 27], [x - 9, 27]], { round: 0.4 }), ink, { tone: 0.8, detail: (u, v) => (Math.floor(v) % 6 === 0 ? -1.1 : 0.3) }).paint(ellipse(x, (h + 27) / 2 + 2, 2.8, 3.6), gem, { tone: 1.1 });
  p.paint(curve([[21, 37], [21, 28], [48, 21], [75, 28], [75, 37], [62, 31], [48, 28], [34, 31]]), ink, { tone: 1, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.3) });
};
// 이마에 뱀 모양 금띠
const serpent = (cloth = N, gem = V) => (p) => {
  turban(cloth, G, null, 34)(p);
  p.paint(limb(24, 31, 2.8, 72, 31, 2.8), G, { tone: 1 });
  p.paint(curve([[43, 32], [40, 22], [37, 13], [41, 5], [48, 2], [55, 5], [59, 13], [56, 22], [53, 32]]), G, { tone: 0.9, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.2 : 0.3) });
  p.dot(B, 0, 44, 11, 2, 3).dot(B, 0, 52, 11, 2, 3).paint(ellipse(48, 21, 3, 3.6), gem, { tone: 1.2 });
};
const feathers = (inks) => (p) => { cap(B, frizz)(p); inks.forEach((ink, k) => { const t = (k - (inks.length - 1) / 2) * 17; p.paint(ellipse(48 + t * 0.62, 8 + Math.abs(t) * 0.09, 4.2, 15, t), ink, { tone: 0.7, detail: strands }).paint(limb(48 + t * 0.4, 21, 0.7, 48 + t * 0.74, -2 + Math.abs(t) * 0.14, 0.6), C, { tone: 0.9, edge: false }); }); p.paint(limb(23, 31, 3, 73, 31, 3), L, { tone: 0.8, detail: wrap }); };
const palmHat = (p) => { hang(B, frizz)(p); p.paint(curve([[10, 36], [24, 26], [40, 8], [48, 2], [56, 8], [72, 26], [86, 36], [66, 33], [48, 31], [30, 33]]), INK.bamboo, { tone: 0.6, detail: (x, y) => (Math.floor(Math.atan2(y - 2, x - 48) * 14) % 2 ? -1 : 0.4) }); };
const sweat = (ink = D) => (p) => p.paint(limb(24, 32, 3, 72, 32, 3), ink, { tone: 0.8, detail: wrap });
const sunDisc = (p) => { p.paint(ellipse(48, 10, 14, 14), G, { tone: 0.7, detail: (x, y) => (Math.floor(Math.atan2(y - 10, x - 48) * 6 + 30) % 2 ? -1 : 0.5) }).paint(ellipse(48, 10, 8, 8), Y, { tone: 1.3 }); p.paint(limb(23, 30, 3.2, 73, 30, 3.2), Z, { tone: 1 }); };

// ---- 손에 든 것

// 활처럼 굽은 옛 비나
const vina = (p) => {
  p.paint(curve([[58, 104], [60, 88], [72, 82], [88, 86], [98, 96], [98, 104]]), L, { tone: 0.8, detail: (x, y) => (Math.floor(x + y * 0.5) % 7 === 0 ? -0.9 : 0.2) }).paint(curve([[62, 100], [66, 90], [76, 87], [88, 91], [92, 100]]), C, { tone: 0.5, edge: false });
  p.paint(curve([[84, 92], [94, 78], [96, 58], [88, 42], [80, 38], [84, 36], [93, 40], [101, 56], [101, 80], [92, 96]]), L, { tone: 1 }).paint(ellipse(82, 37, 3.6, 3.2), G, { tone: 1.2 });
  for (const [x, y] of [[84, 40], [88, 46], [91, 53], [92, 61], [92, 69]]) p.line(W, 4, x, y, x - 20 + (y - 40) * 0.42, 90, 0.8);
};
const rope = (p) => { for (const [y, r] of [[84, 13], [90, 14], [96, 14]]) p.paint(ellipse(83, y, r, 5.4), D, { tone: 0.8, detail: (x) => (Math.floor(x * 1.3 + y) % 4 === 0 ? -1.3 : 0.3) }).paint(ellipse(83, y - 0.6, r - 5, 2.4), L, { tone: 0.1, edge: false }); p.paint(limb(72, 86, 2, 66, 104, 2), D, { tone: 0.6, detail: wrap }).paint(ellipse(70, 94, 4, 3.6), D, { tone: 1.1 }); };
const keys = (p) => { p.paint(ellipse(82, 74, 8, 8), G, { tone: 0.9 }).paint(ellipse(82, 74, 5, 5), I, { tone: -0.6 }); for (const [x, t] of [[76, 0.7], [84, 1.1]]) p.paint(limb(x, 80, 1.6, x, 101, 1.6), G, { tone: t }).paint(limb(x, 96, 1.4, x + 5, 96, 1.4), G, { tone: t }).paint(limb(x, 101, 1.4, x + 4, 101, 1.4), G, { tone: t }); };
const fish = (p) => { p.paint(ellipse(82, 82, 7, 16, 14), E, { tone: 0.8, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 4 === 0 ? -1 : 0.3) }).paint(shape([[74, 98], [80, 95], [86, 104], [70, 104]], { round: 0.2 }), E, { tone: 0.4 }).dot(B, 0, 85, 71, 2, 2).line(L, 2, 86, 66, 88, 40, 1.2); };
const honey = (p) => { p.paint(curve([[70, 104], [68, 88], [74, 76], [92, 76], [98, 88], [96, 104]]), J, { tone: 0.5 }).paint(ellipse(83, 77, 10, 3), Y, { tone: 1.2 }).paint(curve([[88, 78], [92, 78], [92, 94], [89, 97], [87, 90]]), Y, { tone: 0.8 }); for (const [x, y] of [[72, 62], [92, 58], [98, 68]]) p.paint(ellipse(x, y, 2.6, 1.8), Y, { tone: 1 }).dot(B, 0, x, y, 1.4, 2.6).paint(ellipse(x + 0.6, y - 2.6, 2, 1.4), W, { tone: 1.2, edge: false }); };
const drum = (p) => p.paint(curve([[64, 82], [68, 78], [96, 78], [100, 82], [97, 104], [67, 104]]), R, { tone: 0.4, detail: (x, y) => (Math.floor(x + (y % 12 < 6 ? y : 12 - y)) % 6 === 0 ? 1.4 : 0) }).paint(ellipse(82, 80, 17.6, 4.6), C, { tone: 0.9 }).paint(ellipse(82, 80, 7, 2), B, { tone: 0.8, edge: false }).paint(limb(62, 62, 1.4, 78, 77, 1.6), L, { tone: 0.8 }).paint(limb(100, 60, 1.4, 88, 77, 1.6), L, { tone: 0.8 });
const oar = (p) => p.paint(limb(82, 104, 2.4, 87, 40, 2.2), L, { tone: 0.8 }).paint(curve([[83, 42], [79, 26], [84, 8], [92, 8], [96, 26], [91, 42]]), D, { tone: 0.7, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.2) });
const boulder = (p) => p.paint(curve([[62, 104], [64, 88], [74, 78], [90, 78], [100, 90], [100, 104]]), INK.stone, { tone: 0.6, detail: (x, y) => (Math.floor(x * 0.6 + y * 1.1) % 9 === 0 ? -1.1 : 0.2) });
const palmNut = (p) => { for (const [x, y] of [[76, 94], [90, 92], [83, 82]]) p.paint(ellipse(x, y, 8, 8.4), x === 83 ? V : L, { tone: 0.7 }).dot(B, 0, x - 2, y - 3, 1.6, 1.6).dot(B, 0, x + 2, y - 3, 1.6, 1.6); };
const lampH = (p) => p.paint(curve([[66, 90], [98, 88], [92, 100], [74, 101]]), G, { tone: 1 }).paint(curve([[79, 89], [78, 78], [83, 64], [89, 78], [88, 89]]), Y, { tone: 1.6 }).paint(ellipse(83, 82, 2, 4.4), W, { tone: 1.4, edge: false });
const ledger = (p) => p.paint(shape([[64, 78], [98, 73], [100, 98], [67, 104]], { round: 0.1 }), D, { tone: 0.8, detail: (x, y) => (Math.floor(y + x * 0.15) % 5 === 0 && x > 68 && x < 95 ? -1.6 : 0.2) }).paint(limb(66, 91, 1.4, 99, 85, 1.4), R, { tone: 0.8 });
const seal = (p) => p.paint(ellipse(82, 86, 13, 11), J, { tone: 0.7 }).paint(ellipse(82, 86, 9.4, 7.6), J, { tone: -0.3, edge: false }).paint(limb(76, 83, 0.9, 88, 83, 0.9), J, { tone: 1.3 }).paint(limb(77, 87, 0.9, 86, 87, 0.9), J, { tone: 1.3 }).paint(limb(79, 91, 0.9, 85, 91, 0.9), J, { tone: 1.3 });
const wheel = (p) => { p.paint(ellipse(83, 86, 15, 15), G, { tone: 0.8 }).paint(ellipse(83, 86, 11, 11), I, { tone: -0.4 }); for (let k = 0; k < 8; k += 1) { const a = (k / 8) * Math.PI * 2; p.paint(limb(83, 86, 1, 83 + Math.cos(a) * 11.4, 86 + Math.sin(a) * 11.4, 1), G, { tone: 1 }); } p.paint(ellipse(83, 86, 3, 3), G, { tone: 1.3 }); };
const starling = (p) => { p.paint(curve([[74, 72], [84, 68], [92, 76], [94, 90], [98, 102], [88, 98], [78, 90]]), B, { tone: 0.8, detail: strands }).paint(ellipse(79, 70, 7, 6.4), B, { tone: 1 }).paint(shape([[73, 68], [64, 71], [73, 74]], { round: 0 }), Y, { tone: 1 }).paint(ellipse(81, 70, 2.8, 1.8), Y, { tone: 1.2, edge: false }).dot(B, 0, 78, 69, 1.6, 1.6); };
const grass = (p) => { for (const t of [-22, -12, -3, 6, 15, 24]) p.paint(ellipse(83 + t * 0.5, 72, 1.8, 24, t), V, { tone: 0.7 + (t % 2) * 0.3 }); p.paint(limb(74, 92, 2.6, 92, 92, 2.6), D, { tone: 0.9 }); };
const pearlsH = (p) => { p.paint(shape([[66, 86], [98, 86], [96, 104], [68, 104]], { round: 0.2 }), R, { tone: 0.4 }).paint(limb(66, 86, 2, 98, 86, 2), G, { tone: 1 }); for (const [x, y] of [[73, 82], [80, 79], [87, 80], [93, 83], [83, 84]]) p.paint(ellipse(x, y, 3.6, 3.6), x === 87 ? A : W, { tone: 1.2 }); };
const flywhisk = (p) => { p.paint(limb(84, 104, 2, 85, 70, 1.8), G, { tone: 1 }); for (const t of [-34, -20, -7, 6, 20, 33]) p.paint(ellipse(85 + t * 0.34, 54 + Math.abs(t) * 0.14, 3, 19, t), W, { tone: 0.7, detail: strands }); };
const tigerSkin = (p) => p.paint(curve([[4, 104], [12, 86], [34, 76], [46, 92], [30, 104]]), INK.ginger, { tone: 0.6, detail: (x, y) => (Math.floor(x * 0.8 + Math.sin(y * 0.4) * 3) % 6 < 2 ? -2.2 : 0.3) });
const ladle = (p) => p.paint(limb(84, 104, 2, 86, 54, 1.8), L, { tone: 0.8 }).paint(ellipse(86, 48, 9, 6), L, { tone: 0.7 }).paint(ellipse(86, 46.4, 6.4, 3), W, { tone: 0.9 });

// ---- 묶음

const court = (more) => person({ skin: T, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 12, hair: B, lip: 5, wear: quilted(X, G), hat: both(hang(), turban(W, X, G)), ...more });
const village = (more) => court({ skin: U, lip: 4, wear: rags(C, U), hat: both(cap(B, frizz), sweat()), ...more });
const snake = (more) => court({ wear: draped(T, N, G, 1), hat: both(hang(), serpent()), ...more });
const forest = (more) => court({ skin: M, lip: 4, wear: highland(F, H), hat: feathers([R, V, Y]), ...more });
const shore = (more) => court({ skin: U, wear: draped(U, Q, G, 1), hat: both(hang(), threePoint({ cloth: Q })), ...more });
const deep = (more) => court({ skin: M, wear: draped(M, P, G, 1), hat: both(hang(), threePoint({ cloth: P, gem: Y })), ...more });
const lady = (more) => person({ skin: T, frame: [20, 71, 9], brow: 0, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, wear: sari(X), hat: both(hang(), parted, jewel()), over: both(discs(), mark()), ...more });

export const SAMUDRAGUPTA = {
  // 금화의 모자와 구슬 줄, 바다빛 웃옷, 가슴에 안은 비나
  samudragupta: court({ skin: T, frame: [22, 74, 12], brow: 0.9, open: 5, thick: 3, mouth: 'smile', nose: 13, lip: 6, wear: both(quilted(X, G), necklace(2, W)), hat: both(hang(), coinCap()), over: both(discs(G, W), vina) }),
  harishenaSG: court({ frame: [20, 76, 9], brow: -0.2, open: 4, thick: 2, mouth: 'smile', nose: 14, lip: 4, wear: both(draped(T, C, X, 1), cord), hat: both(hang(), turban(C, X, null, 40)), over: both(mark(), palmBook) }),
  dhruvabhutiSG: court({ frame: [23, 77, 14], brow: 1, open: 3, thick: 4, mouth: 'smile', nose: 15, hair: E, lip: 9, wear: quilted(R, G), hat: both(hang(E), jaw(E, 3), turban(R, G, W, 60)), under: spear, over: wrinkles }),
  tilabhattakaSG: court({ skin: U, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, lip: 7, wear: quilted(V, G), hat: both(hang(), turban(V, G, R, 58)), under: scimitar, over: discs(G, V) }),
  virakaSG: court({ skin: U, frame: [24, 74, 16], brow: 1.6, open: 5, thick: 5, mouth: 'smile', lip: 8, wear: quilted(I, X), hat: both(hang(), padded(X, D)), over: rope }),
  gopalaSG: village({ skin: M, frame: [21, 72, 13], brow: -1.2, open: 6, thick: 3, mouth: 'smile', lip: 2, wear: rags(X, M), hat: both(cap(B, frizz), turban(C, X, null, 62)), over: goad }),
  dhanakaSG: village({ skin: U, frame: [20, 74, 10], brow: 0.2, open: 3, thick: 2, nose: 13, hair: I, lip: 5, wear: draped(U, V, L, 0), hat: both(cap(I), sideKnot(I, X)), under: bow, over: discs(G, V) }),
  bhadrakaSG: village({ skin: M, frame: [23, 75, 15], brow: 0.6, open: 4, thick: 4, mouth: 'calm', hair: I, lip: 8, wear: rags(D, M), hat: both(cap(I, frizz), jaw(I, 1), sweat(W)), over: sledge }),
  subhadraSG: lady({ skin: U, frame: [21, 72, 10], brow: 0.6, open: 5, thick: 2, mouth: 'calm', nose: 11, wear: sari(V, C, U), hat: both(hang(), parted, flowers(W)), over: both(mark(), herb) }),
  jalakaSG: village({ skin: M, frame: [22, 74, 13], brow: 0.4, open: 3, thick: 4, mouth: 'smile', lip: 6, wear: both(chestBare(M), draped(M, A, L, 0)), hat: palmHat, over: fish }),
  // ---- 북쪽 땅
  achyutaSG: snake({ frame: [23, 76, 14], brow: 1.2, thick: 4, mouth: 'frown', lip: 8, wear: quilted(J, G), hat: both(hang(), threePoint({ gem: V, cloth: J })), over: wheel }),
  nagasenaSG: snake({ frame: [20, 73, 10], brow: -0.8, open: 7, mouth: 'frown', lip: 3, over: starling }),
  ganapatiSG: snake({ frame: [23, 76, 13], brow: 1, open: 3, thick: 4, nose: 14, hair: I, lip: 9, wear: both(draped(T, N, G, 3), necklace(2, V)), hat: both(hang(I), serpent(N, R)), over: discs(G, V) }),
  yamunaHeadSG: snake({ skin: U, frame: [22, 74, 14], brow: 1.6, open: 5, mouth: 'shout', lip: 6, wear: quilted(N, L), hat: both(hang(), padded(N, G)), over: roundShield(N) }),
  matilaSG: court({ frame: [21, 75, 11], brow: 0.2, open: 4, mouth: 'calm', lip: 6, wear: both(draped(T, J, G, 2), necklace(1, W)), hat: both(hang(), turban(J, C, G, 48)), over: seal }),
  sealHeadSG: court({ skin: U, frame: [23, 74, 15], brow: 1.4, open: 5, thick: 4, mouth: 'shout', lip: 7, wear: quilted(J, L), hat: both(hang(), padded(J)), under: scimitar }),
  chandravarmanSG: court({ frame: [22, 76, 12], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 14, hair: I, lip: 8, wear: both(draped(T, O, G, 3), necklace(2, W)), hat: both(hang(I), threePoint({ cloth: O, gem: W })), over: discs(G, O) }),
  rockHeadSG: court({ skin: U, frame: [21, 73, 13], brow: 1.6, open: 4, thick: 4, mouth: 'shout', lip: 4, wear: quilted(O, L), hat: both(hang(), turban(O, W, null, 34)), under: bow }),
  // ---- 숲
  rootHeadSG: forest({ frame: [22, 77, 12], brow: 0.4, open: 3, thick: 4, nose: 14, hair: W, lip: 9, hat: feathers([V, C, R, C, V]), over: both(wrinkles, cane) }),
  drumHeadSG: forest({ frame: [21, 72, 13], brow: -1.4, open: 7, mouth: 'shout', lip: 2, wear: both(chestBare(M), draped(M, F, L, 0)), over: drum }),
  vyaghraSG: forest({ skin: U, frame: [24, 75, 16], brow: 2, open: 4, thick: 5, mouth: 'frown', lip: 9, wear: both(draped(U, F, G, 2), tigerSkin), hat: feathers([INK.ginger, C, INK.ginger]), over: discs(C, INK.ginger) }),
  honeyHeadSG: forest({ frame: [20, 71, 12], brow: -0.8, open: 6, mouth: 'smile', lip: 3, hat: feathers([Y, V]), over: honey }),
  // ---- 코살라
  mahendraSG: court({ skin: U, frame: [22, 75, 14], brow: 0.6, thick: 4, mouth: 'frown', lip: 8, wear: both(draped(U, K, G, 3), necklace(1, V)), hat: both(hang(), threePoint({ cloth: K, gem: V })), over: discs(G, K) }),
  ferryHeadSG: village({ skin: M, frame: [23, 74, 15], brow: 1.2, open: 5, thick: 4, mouth: 'shout', lip: 6, wear: rags(K, M), hat: both(hang(B, frizz), turban(K, C, null, 60)), over: oar }),
  // ---- 바닷가 나라
  mantaSG: shore({ frame: [21, 76, 11], brow: -0.4, open: 4, mouth: 'calm', hair: I, lip: 7, hat: both(hang(I), threePoint({ cloth: A, gem: Q })), over: wrinkles }),
  raftHeadSG: shore({ skin: M, frame: [22, 73, 14], brow: -0.8, open: 6, mouth: 'smile', lip: 5, wear: rags(Q, M), hat: both(hang(B, frizz), turban(Q, C, null, 36)), over: oar }),
  svamidattaSG: shore({ frame: [23, 77, 13], brow: 1, open: 3, thick: 4, nose: 15, hair: E, lip: 9, wear: both(draped(U, I, G, 2), necklace(2, Q)), hat: both(hang(E), jaw(E, 5), threePoint({ ink: E, gem: Q, cloth: I })), over: wrinkles }),
  stoneHeadSG: shore({ skin: M, frame: [25, 74, 18], brow: 1.8, open: 5, thick: 5, mouth: 'shout', lip: 7, wear: chestBare(M), hat: both(hang(B, frizz), padded(I, Q)), over: boulder }),
  damanaSG: shore({ frame: [20, 74, 10], brow: 1.4, open: 4, mouth: 'smile', lip: 3, wear: quilted(Q, G), hat: both(hang(), threePoint({ gem: Y })), under: bow }),
  palmHeadSG: shore({ skin: M, frame: [21, 72, 13], brow: 0.8, open: 6, mouth: 'shout', lip: 3, wear: highland(V, L), hat: palmHat, over: palmNut }),
  kuberaSG: shore({ skin: T, frame: [26, 77, 19], brow: -0.6, open: 4, thick: 3, mouth: 'frown', nose: 13, lip: 6, wear: both(draped(T, Y, G, 3), necklace(3, V)), hat: both(hang(), threePoint({ gem: V, cloth: Y })), over: ledger }),
  storeHeadSG: shore({ frame: [21, 73, 12], brow: -1.4, open: 7, mouth: 'shout', hair: I, lip: 5, wear: quilted(D, Q), hat: both(hang(I), turban(Q, Y, null, 60)), over: keys }),
  giriSG: shore({ skin: T, frame: [22, 76, 12], brow: 1.2, open: 4, nose: 14, lip: 7, wear: both(draped(T, R, G, 2), necklace(2, Q)), hat: both(hang(), threePoint({ cloth: R, gem: Q })), over: discs(G, Q) }),
  wallHeadSG: shore({ frame: [24, 74, 17], brow: 1.8, open: 4, thick: 5, mouth: 'shout', lip: 8, wear: quilted(R, I), hat: both(hang(), padded(R)), over: roundShield(Q) }),
  nilaSG: shore({ skin: M, frame: [21, 76, 11], brow: 0, open: 3, mouth: 'calm', lip: 6, wear: both(draped(M, INK.kalyani, E, 3), necklace(2, W)), hat: both(hang(), threePoint({ ink: E, gem: A, cloth: INK.kalyani })), over: discs(E, A) }),
  reedHeadSG: shore({ skin: M, frame: [20, 72, 12], brow: -0.6, open: 6, mouth: 'smile', lip: 2, wear: rags(V, M), hat: both(cap(B, frizz), sweat(V)), over: grass }),
  // ---- 벵기
  hastivarmanSG: court({ skin: U, frame: [24, 77, 15], brow: 0.8, open: 3, thick: 4, nose: 15, hair: E, lip: 9, wear: both(draped(U, Z, G, 3), necklace(2, R)), hat: both(hang(E), threePoint({ cloth: Z, gem: R })), over: both(wrinkles, lampH) }),
  sunGuardSG: court({ skin: U, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, mouth: 'shout', lip: 5, wear: quilted(Z, G), hat: both(hang(), cap(), sunDisc), under: spear }),
  // ---- 팔라바와 그 둘레
  ugrasenaSG: deep({ frame: [21, 74, 12], brow: 2, open: 6, thick: 5, mouth: 'shout', lip: 8, wear: quilted(P, G), hat: both(hang(), turban(P, R, G, 60)), under: scimitar }),
  dustHeadSG: deep({ skin: U, frame: [22, 73, 14], brow: -1, open: 6, mouth: 'frown', lip: 5, wear: rags(P, U), hat: both(hang(), turban(D, P, null, 38)), over: ladle }),
  vishnugopaSG: deep({ skin: U, frame: [22, 76, 12], brow: 0.6, open: 4, nose: 14, mouth: 'smile', lip: 7, wear: both(draped(U, P, G, 3), necklace(3, W)), hat: both(hang(), threePoint({ cloth: P, gem: W })), over: discs(G, R) }),
  bankHeadSG: deep({ frame: [23, 74, 15], brow: 1, open: 5, mouth: 'shout', hair: I, lip: 7, wear: rags(P, M), hat: both(cap(I, frizz), sweat(P)), under: spear }),
  dhananjayaSG: deep({ skin: U, frame: [20, 75, 10], brow: 0.8, open: 3, nose: 13, lip: 6, wear: draped(U, V, G, 2), hat: both(hang(), threePoint({ cloth: V, gem: P })), under: bow, over: discs(G, P) }),
  grassHeadSG: deep({ frame: [21, 74, 12], brow: 1.2, open: 4, mouth: 'frown', lip: 4, wear: rags(V, M), hat: both(hang(B, frizz), sideKnot(B, V)), over: grass }),
  // ---- 이야기 인물
  chandraFatherSG: court({ frame: [23, 77, 13], brow: -0.8, open: 3, thick: 3, mouth: 'smile', nose: 14, hair: E, lip: 8, wear: both(quilted(R, G), necklace(2, W)), hat: both(hang(E), coinCap({ cloth: R, gem: X })), over: both(wrinkles, discs(G, R), (p) => { for (const [x, y] of [[33, 60], [64, 60]]) p.paint(ellipse(x, y, 1.6, 2.8), A, { tone: 1.6, edge: false }); }) }),
  brotherSG: court({ frame: [20, 74, 9], brow: -1.2, open: 4, thick: 2, mouth: 'frown', lip: 3, wear: quilted(D, X), hat: both(hang(), coinCap({ cloth: D, crest: false })), over: discs(G, D) }),
  kotaSG: court({ frame: [22, 75, 13], brow: 1, open: 4, mouth: 'frown', lip: 6, wear: draped(T, INK.persia, G, 1), hat: both(hang(), turban(INK.persia, C)), over: rope }),
  sealWidowSG: lady({ frame: [20, 73, 9], brow: -0.4, open: 3, thick: 1, mouth: 'calm', wear: sari(W, D), hat: both(hang(), parted, veil(W, D)), over: seal }),
  tribeEnvoySG: court({ skin: U, frame: [22, 75, 13], brow: 0.4, open: 5, mouth: 'smile', hair: I, lip: 7, wear: highland(J, H), hat: both(hang(I), turban(J, R, null, 34)), over: cane }),
  lankaEnvoySG: court({ skin: M, frame: [21, 75, 11], brow: -0.4, open: 4, mouth: 'smile', lip: null, wear: draped(M, Y, G, 1), hat: both(hang(), sideKnot(B, Y)), over: pearlsH }),
  dattadeviSG: lady({ frame: [20, 71, 9], brow: 0.4, wear: both(sari(X, G), necklace(3, R)), hat: both(hang(), parted, jewel(X), flowers(W)), over: both(discs(G, W), mark(), flywhisk) }),
  sonChandraSG: court({ frame: [21, 73, 11], brow: 1, open: 5, thick: 3, mouth: 'calm', lip: 2, wear: both(quilted(X, G), necklace(1, R)), hat: both(hang(), coinCap({ cloth: V, gem: Y })), over: both(discs(G, Y), rope) }),
};
