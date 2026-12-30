import { INK } from './palette.js';
import { banner, bald, both, cloak, fringe, furs, jar, javelins, lamellae, linen, roll, shaggy, shieldB, whip } from './portraits-belisarius.js';
import { beads, chaldean, cone, crookC, earrings, egyptWig, fillet, flowing, hides, homespun, hood, kandys, kohl, mop, tablet, tiered, turban } from './portraits-cyrus.js';
import { person } from './portraits-goryeo.js';
import { cup } from './portraits-hanxin.js';
import { frizz, scales, strands } from './portrait-parts.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bow, scarred, spear, sword, veils, wrinkles } from './portraits-saladin.js';
import { axeL, herbs, hideShield, key } from './portraits-yusuf.js';

// 수필룰리우마 1세 편의 인물. 얼굴 생김은 모두 게임용 각색이다.
// 수염 없는 얼굴과 뒤로 넘긴 긴 머리, 큰 귀고리, 둥근 모자, 끝이 말린 지팡이, 볏 달린 투구는 하투사와 야질리카야의 돋을새김을 따랐다.
// 시리아와 미탄니 사람의 뾰족한 수염과 띠, 비늘 투구는 이집트 벽화를 참고했다. 카스카와 하야사, 아르자와의 차림은 전하는 그림이 적어 대부분 각색이다.

const G = INK.bronze, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, K = INK.hair, N = INK.stone, P = INK.adobe;
const T = INK.hatti, M = INK.mitanni, S = INK.kadesh, Q = INK.canaan;
const [KA, HA, AR, IS] = [INK.kaska, INK.hayasa, INK.arzawa, INK.isuwa];
const wide = [[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]];
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const folds = (x, y) => (mod(y + x * 0.35, 6) === 0 ? -1.3 : 0.2);
const wool = (x, y) => (mod(x * 1.2, 5) + mod(y, 4) < 2 ? -1 : 0.4);

// ---- 옷

// 가장자리에 술을 두르고 한쪽 어깨로 넘긴 긴 옷
const mantle = (cloth, edge = G, under = C) => (p) => {
  p.paint(curve(wide), under, { tone: 0.2, detail: folds });
  p.paint(curve([[2, 104], [6, 84], [24, 74], [38, 74], [56, 90], [66, 104]]), cloth, { tone: 0.5, detail: folds }).paint(limb(37, 75, 2.6, 66, 103, 2.6), edge, { tone: 0.9, detail: (x, y) => (mod(x + y, 4) < 1 ? -1.3 : 0.3) });
  p.paint(ellipse(33, 78, 4.6, 4.6), G, { tone: 1.2 }).paint(ellipse(33, 78, 2, 2), R, { tone: 1 });
};
// 청동 비늘을 단 갑옷
const corslet = (metal = G, trim = T) => (p) => {
  lamellae(metal, G)(p);
  for (const s of [-1, 1]) p.paint(curve([[48 + s * 24, 75], [48 + s * 40, 81], [48 + s * 46, 94], [48 + s * 45, 104], [48 + s * 34, 104]]), trim, { tone: s < 0 ? 0.6 : 0.2, detail: folds });
};
// 짐승 털을 한쪽에 두른 산골 옷
const pelt = (skin, cloth) => (p) => {
  p.paint(curve(wide), cloth, { tone: 0.2, detail: folds });
  p.paint(curve([[0, 104], [4, 82], [24, 73], [44, 74], [60, 92], [62, 104]]), skin, { tone: 0.4, detail: wool }).paint(ellipse(42, 80, 4, 4), L, { tone: 1 });
};

// ---- 머리에 쓴 것

const mane = (ink) => (p) => { for (const s of [-1, 1]) p.paint(curve([[48 + s * 15, 18], [48 + s * 27, 26], [48 + s * 30, 48], [48 + s * 31, 74], [48 + s * 22, 80], [48 + s * 20, 58], [48 + s * 21, 38]]), ink, { tone: s < 0 ? 0.5 : 0, detail: strands }); };
// 꼭 맞는 둥근 모자
const skull = (cloth, hair, band = G) => (p) => {
  mane(hair)(p);
  p.paint(curve([[23, 34], [23, 19], [33, 8], [48, 4], [63, 8], [73, 19], [73, 34], [60, 28], [48, 26], [36, 28]]), cloth, { tone: 0.6 });
  p.paint(curve([[22, 36], [35, 29], [48, 27], [61, 29], [74, 36], [74, 30], [61, 23], [48, 21], [35, 23], [22, 30]]), band, { tone: 0.9, detail: (x) => (mod(x, 6) === 0 ? -1.3 : 0.2) });
};
// 볏을 길게 늘어뜨린 투구와 뺨 가리개
const crested = (plume, hair, gem = R) => (p) => {
  mane(hair)(p);
  p.paint(curve([[48, -2], [62, -10], [80, -4], [92, 14], [96, 44], [90, 68], [84, 60], [84, 36], [76, 16], [62, 8]]), plume, { tone: 0.6, detail: strands });
  for (const s of [-1, 1]) p.paint(curve([[48 + s * 17, 30], [48 + s * 27, 33], [48 + s * 26, 54], [48 + s * 19, 60], [48 + s * 20, 46]]), G, { tone: s < 0 ? 0.5 : 0 });
  p.paint(shape([[22, 35], [25, 18], [38, 4], [48, -4], [58, 4], [71, 18], [74, 35], [48, 27]], { round: 0.7 }), G, { tone: 0.6, detail: (x) => (mod(Math.abs(x - 48), 9) === 0 ? -1 : 0.1) });
  p.paint(limb(23, 32, 2.6, 48, 26, 2.8), T, { tone: 0.9 }).paint(limb(48, 26, 2.8, 73, 32, 2.6), T, { tone: 0.7 });
  if (gem) p.paint(ellipse(48, 17, 4.4, 4.4), gem, { tone: 0.9 }).paint(ellipse(48, 17, 2, 2), G, { tone: 1.3 });
};
// 뒤로 넘겨 띠로 묶은 긴 머리
const longHair = (hair, band) => (p) => { mane(hair)(p); p.paint(curve([[23, 40], [21, 22], [33, 8], [48, 4], [63, 8], [75, 22], [73, 40], [66, 29], [48, 24], [30, 29]]), hair, { tone: 0.6, detail: strands }).paint(limb(23, 29, 2.2, 48, 23, 2.4), band, { tone: 0.9 }).paint(limb(48, 23, 2.4, 73, 29, 2.2), band, { tone: 0.7 }); };
const feathers = (plain, dyed, gold = false) => (p) => {
  mop(K)(p);
  for (let k = 0; k < 9; k += 1) p.paint(ellipse(24 + k * 6, 6 - Math.sin((k + 0.5) * 0.35) * 8, 3.6, 13, (k - 4) * 7), k % 2 ? dyed : plain, { tone: 0.6, detail: strands });
  p.paint(limb(22, 27, 4, 48, 20, 4), gold ? G : L, { tone: 0.9 }).paint(limb(48, 20, 4, 74, 27, 4), gold ? G : L, { tone: 0.7 }); for (const x of [32, 40, 48, 56, 64]) p.paint(ellipse(x, 24 - (8 - Math.abs(x - 48)) * 0.2, 2, 2.2), R, { tone: 1 });
};
const furHat = (fur, band, horns = false) => (p) => {
  mop(INK.horse)(p); if (horns) for (const s of [-1, 1]) p.paint(curve([[48 + s * 18, 12], [48 + s * 32, 4], [48 + s * 34, -12], [48 + s * 40, 2], [48 + s * 34, 14], [48 + s * 22, 20]]), C, { tone: 0.8 });
  p.paint(curve([[19, 36], [18, 16], [32, 2], [48, -2], [64, 2], [78, 16], [77, 36], [62, 27], [48, 24], [34, 27]]), fur, { tone: 0.4, detail: wool }).paint(limb(20, 32, 3.4, 48, 25, 3.4), band, { tone: 0.8, detail: wool }).paint(limb(48, 25, 3.4, 76, 32, 3.4), band, { tone: 0.6, detail: wool });
};
const feltCone = (cloth, gold = false) => (p) => {
  mop(K)(p); p.paint(curve([[22, 34], [26, 14], [40, -4], [52, -14], [64, -12], [60, -4], [68, 12], [75, 34], [48, 26]]), cloth, { tone: 0.6, detail: (x, y) => (mod(y + x * 0.4, 8) < 1 ? -1.2 : 0.2) });
  p.paint(limb(22, 32, 4.4, 48, 26, 4.4), W, { tone: 0.5, detail: wool }).paint(limb(48, 26, 4.4, 75, 32, 4.4), W, { tone: 0.3, detail: wool }); if (gold) { p.paint(ellipse(63, -12, 4, 4), G, { tone: 1.2 }); for (const x of [38, 48, 58]) p.paint(ellipse(x, 14, 2.6, 3), G, { tone: 1.1 }); }
};
const scaleCap = (tail, rim) => (p) => {
  p.paint(curve([[50, 0], [64, -5], [82, 2], [91, 20], [92, 44], [84, 30], [75, 15], [62, 8]]), tail, { tone: 0.6, detail: strands });
  for (const s of [-1, 1]) p.paint(curve([[48 + s * 17, 30], [48 + s * 28, 34], [48 + s * 31, 64], [48 + s * 22, 76], [48 + s * 20, 54]]), G, { tone: s < 0 ? 0.3 : -0.2, detail: scales });
  p.paint(curve([[23, 34], [25, 17], [37, 5], [48, 0], [59, 5], [71, 17], [73, 34], [48, 27]]), G, { tone: 0.6, detail: scales }).paint(limb(24, 31, 3, 72, 31, 3), rim, { tone: 0.8 });
};

// ---- 손에 든 것

// 끝이 말린 긴 지팡이와 손톱자국을 찍은 작은 토판
const lituus = (p) => p.paint(limb(82, 104, 2.2, 88, 30, 2.2), G, { tone: 0.8 }).paint(curve([[86, 32], [86, 14], [92, 4], [101, 10], [100, 24], [93, 28], [90, 22], [95, 19], [95, 12], [91, 14], [90, 32]]), G, { tone: 1.1 });
const nailTablet = (p) => { p.paint(shape([[66, 82], [84, 79], [87, 100], [69, 103]], { round: 0.4 }), P, { tone: 0.8 }); for (const y of [86, 90, 94]) p.line(P, 0, 70, y, 82, y - 2, 0.9); for (const [x, y] of [[71, 99], [76, 98], [81, 97]]) p.paint(curve([[x - 2, y], [x, y - 2.2], [x + 2, y - 0.4], [x, y - 0.8]]), B, { tone: 0.4, edge: false }); };
const curvedSword = (p) => p.paint(curve([[88, -4], [98, 8], [96, 28], [86, 42], [84, 60], [79, 60], [80, 40], [89, 26], [90, 10], [83, 2]]), G, { tone: 0.9 }).paint(limb(81.5, 58, 2.4, 80, 82, 2.6), L, { tone: 0.6 });
const reins = (p) => { whip(p); for (const y of [92, 97]) p.paint(limb(54, y, 1.1, 99, y - 10, 1.1), L, { tone: 0.9 }); };
const torch = (p) => p.paint(limb(80, 104, 2.4, 86, 46, 2.4), L, { tone: 0.7 }).paint(curve([[78, 46], [74, 28], [82, 20], [85, 4], [92, 20], [99, 30], [94, 46]]), INK.dawn, { tone: 1.4 }).paint(curve([[82, 45], [80, 33], [86, 22], [92, 34], [90, 45]]), INK.yellow, { tone: 1.8, edge: false });
const basket = (p) => { p.paint(ellipse(84, 88, 16, 12), D, { tone: 0.3, detail: (x, y) => (mod(x + y, 5) < 1 ? -1.1 : 0.2) }); for (const [x, y] of [[76, 78], [85, 75], [93, 79]]) p.paint(ellipse(x, y, 6, 4), Y, { tone: 0.9 }); };
const goat = (p) => { p.paint(curve([[70, 104], [72, 84], [80, 74], [94, 76], [100, 104]]), W, { tone: 0.3, detail: wool }).paint(ellipse(80, 72, 8, 7), W, { tone: 0.7 }).paint(curve([[84, 66], [90, 56], [98, 58], [92, 60], [88, 68]]), L, { tone: 0.8 }).dot(B, 0, 77, 70, 2, 3).paint(limb(75, 79, 1.2, 74, 86, 0.6), E, { tone: 0.4 }); };
const letter = (p) => { p.paint(shape([[70, 74], [94, 70], [97, 96], [73, 100]], { round: 0.4 }), P, { tone: 0.8 }); for (const y of [80, 85, 90]) p.line(P, 0, 75, y, 92, y - 3, 1); };
const loom = (p) => { p.paint(limb(72, 60, 1.6, 98, 56, 1.6), L, { tone: 0.8 }); for (let k = 0; k < 6; k += 1) p.line(C, 3, 75 + k * 4, 60 - k * 0.6, 74 + k * 4, 98, 0.8); p.paint(shape([[73, 78], [96, 74], [96, 98], [73, 101]], { round: 0 }), R, { tone: 0.6, detail: folds }); };
const bundle = (p) => p.paint(curve([[68, 100], [68, 82], [80, 74], [94, 78], [99, 90], [96, 102]]), C, { tone: 0.3, detail: folds }).paint(limb(78, 76, 2.2, 88, 76, 2.2), L, { tone: 0.8 });
const gap = (p) => p.dot(B, 0, 50, 62, 3, 3);

const hit = (more) => person({ skin: INK.skin, frame: [20, 74, 10], hair: K, ...more, over: both(earrings(G), ...(more.over ? [more.over] : [])) });
const folk = (more) => person({ skin: INK.skin, frame: [21, 75, 12], hair: K, ...more });
const syrian = (more) => person({ skin: INK.tan, frame: [20, 74, 9], hair: B, ...more });
const nile = (more) => person({ skin: INK.tan, frame: [19, 73, 9], hair: B, ...more, over: both(kohl, ...(more.over ? [more.over] : [])) });

export { mantle, corslet, crested, skull, letter, curvedSword, reins };
export const SUPPILULIUMA = {
  // ---- 히타이트
  suppiluliuma: hit({ frame: [20, 74, 11], brow: 1.4, open: 5, thick: 4, nose: 15, under: both(lituus, nailTablet), wear: mantle(T, G, W), hat: skull(INK.kemet, K) }),
  tudhaliyaSP: hit({ skin: INK.pale, frame: [18, 77, 7], brow: -0.6, open: 3, thick: 4, mouth: 'frown', nose: 15, hair: W, under: crookC, wear: mantle(R, G, C), hat: skull(T, W), over: wrinkles }),
  himuiliSP: hit({ frame: [22, 74, 14], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 13, under: spear, wear: corslet(G, T), hat: crested(R, K) }),
  hannuttiSP: hit({ frame: [21, 75, 11], brow: 1, open: 4, thick: 3, nose: 14, hair: L, under: reins, wear: corslet(E, A), hat: crested(W, L, A) }),
  zitaSP: hit({ frame: [23, 75, 14], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 14, under: shieldB(T, G), wear: corslet(G, R), hat: crested(B, K), over: scarred(33, 54) }),
  kuwatnazitiSP: hit({ skin: INK.tan, frame: [24, 74, 15], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 12, hair: Y, under: crookC, wear: pelt(W, T), hat: skull(L, Y, C) }),
  lupakkiSP: hit({ skin: INK.tan, frame: [23, 73, 15], brow: 0, open: 6, thick: 3, mouth: 'smile', nose: 11, under: curvedSword, wear: corslet(G, V), hat: crested(V, K, V) }),
  tarhuntazalmaSP: hit({ frame: [21, 77, 12], brow: 1.6, open: 3, thick: 3, mouth: 'calm', nose: 16, hair: E, under: sword, wear: corslet(E, L), hat: crested(Y, E), over: wrinkles }),
  urawanniSP: hit({ frame: [20, 73, 10], brow: 0.6, open: 5, thick: 2, nose: 13, hair: Y, under: axeL, wear: mantle(V, L, D), hat: longHair(Y, R) }),
  mamaliSP: hit({ skin: INK.pale, frame: [22, 73, 13], brow: -0.8, open: 6, thick: 3, mouth: 'shout', nose: 11, under: spear, wear: corslet(L, T), hat: longHair(K, T), over: scarred(60, 38) }),
  antaratliSP: folk({ skin: INK.tan, frame: [19, 74, 9], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 14, beard: 2, lip: 3, under: bow, wear: homespun(IS, R), hat: turban(IS) }),
  hattusazitiSP: hit({ frame: [18, 75, 7], brow: -0.2, open: 4, thick: 2, nose: 14, hair: B, under: letter, wear: mantle(A, E, W), hat: skull(W, B, A) }),
  arnuwandaSP: hit({ frame: [20, 73, 10], brow: 1.2, open: 5, thick: 3, nose: 14, under: both(bow, javelins), wear: corslet(G, W), hat: crested(T, K, A) }),
  piyasiliSP: hit({ frame: [19, 72, 9], brow: 0.2, open: 6, thick: 2, mouth: 'calm', nose: 12, hair: L, under: key, wear: mantle(INK.crown, G, C), hat: skull(G, L, R) }),
  armazitiSP: hit({ skin: INK.pale, frame: [18, 72, 8], brow: -0.8, open: 6, thick: 2, mouth: 'calm', nose: 11, hair: Y, under: tablet, wear: linen(D), hat: longHair(Y, L) }),
  hapaSP: folk({ frame: [19, 71, 9], brow: 0, open: 6, thick: 2, mouth: 'smile', nose: 9, lash: true, under: herbs, wear: tiered(V, R), hat: veils(C), over: both(earrings(G), beads([R, G])) }),
  kursaSP: hit({ skin: INK.tan, frame: [21, 73, 12], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: L, under: reins, wear: homespun(L, R), hat: fringe(L, R), over: gap }),
  youngTudhaliyaSP: hit({ skin: INK.pale, frame: [18, 71, 7], brow: -0.4, open: 6, thick: 2, mouth: 'calm', nose: 11, hair: L, under: cup, wear: mantle(W, G, T), hat: skull(G, L, W) }),
  sisterSP: folk({ frame: [18, 71, 7], brow: 0.6, open: 6, thick: 2, mouth: 'smile', nose: 11, lash: true, under: bundle, wear: mantle(R, G, W), hat: veils(T), over: both(earrings(G), beads([G, A])) }),
  zannanzaSP: hit({ skin: INK.pale, frame: [18, 70, 7], brow: -0.2, open: 7, thick: 2, mouth: 'smile', nose: 10, hair: L, under: bow, wear: mantle(A, G, W), hat: longHair(L, G) }),
  telipinuSP: hit({ frame: [20, 73, 10], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 13, under: goat, wear: mantle(W, W, C), hat: skull(W, K, G) }),
  murshiliSP: hit({ skin: INK.pale, frame: [18, 69, 7], brow: -0.2, open: 7, thick: 2, mouth: 'calm', nose: 9, under: both(tablet), wear: mantle(T, C, W), hat: longHair(K, R) }),
  // ---- 카스카
  tribeHeadSP: folk({ skin: INK.tan, frame: [23, 77, 15], brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 14, hair: L, beard: 7, lip: 6, under: axeL, wear: pelt(H, KA), hat: furHat(INK.horse, KA, true) }),
  pathfinderSP: folk({ frame: [19, 74, 9], brow: 0.6, open: 5, thick: 3, mouth: 'shout', nose: 13, hair: Y, beard: 1, lip: 2, under: javelins, wear: homespun(KA, L), hat: furHat(Y, D) }),
  ambushedSP: folk({ skin: INK.tan, frame: [22, 74, 13], brow: -1, open: 7, thick: 4, mouth: 'shout', nose: 12, beard: 3, lip: 4, under: sword, wear: pelt(L, KA), hat: shaggy(KA, H) }),
  herdHeadSP: folk({ frame: [21, 76, 12], brow: 0.2, open: 3, thick: 4, mouth: 'smile', nose: 14, hair: E, beard: 6, lip: 6, under: crookC, wear: hides(C), hat: furHat(W, KA), over: wrinkles }),
  twelveHeadSP: folk({ skin: INK.tan, frame: [24, 76, 15], brow: 1.2, open: 4, thick: 5, nose: 13, hair: K, beard: 8, lip: 6, under: hideShield(C), wear: pelt(INK.horse, KA), hat: furHat(H, R, true), over: scarred(60, 53) }),
  fortHeadSP: folk({ frame: [20, 74, 10], brow: 0, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: L, beard: 2, lip: 4, under: bow, wear: homespun(V, KA), hat: roll(KA, L) }),
  nightHeadSP: folk({ skin: INK.tan, frame: [21, 75, 11], brow: 2, open: 3, thick: 5, mouth: 'frown', nose: 14, hair: B, beard: 4, lip: 5, under: curvedSword, wear: pelt(B, KA), hat: hood(B) }),
  torchHeadSP: folk({ frame: [21, 73, 12], brow: 1, open: 6, thick: 3, mouth: 'shout', nose: 11, hair: Y, beard: 2, lip: 3, under: torch, wear: hides(L), hat: fringe(Y, KA) }),
  pittakatalliSP: folk({ skin: INK.tan, frame: [23, 77, 14], brow: 1.4, open: 4, thick: 5, nose: 16, hair: E, beard: 7, lip: 7, under: spear, wear: pelt(W, KA), hat: furHat(E, G, true), over: wrinkles }),
  sapidHeadSP: folk({ frame: [19, 72, 9], brow: 0.4, open: 6, thick: 2, mouth: 'calm', nose: 12, hair: L, beard: 0, under: bow, wear: homespun(KA, C), hat: furHat(L, KA) }),
  nineElderSP: folk({ frame: [20, 77, 9], brow: -0.4, open: 3, thick: 4, mouth: 'smile', nose: 15, hair: W, beard: 8, lip: 7, under: basket, wear: hides(D), hat: roll(D, W), over: wrinkles }),
  // ---- 하야사와 아르자와, 이수와
  karanniSP: folk({ frame: [22, 76, 12], brow: 1.4, open: 4, thick: 4, nose: 16, beard: 5, lip: 5, under: spear, wear: furs(HA, W), hat: feltCone(HA, true) }),
  ridgeHeadSP: folk({ skin: INK.tan, frame: [20, 74, 10], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 14, hair: L, beard: 2, lip: 3, under: bow, wear: hides(H), hat: feltCone(L) }),
  sevenHeadSP: folk({ skin: INK.tan, frame: [22, 75, 13], brow: -0.4, open: 7, thick: 4, mouth: 'shout', nose: 13, beard: 2, lip: 4, under: curvedSword, wear: corslet(L, AR), hat: feathers(C, AR) }),
  lootHeadSP: folk({ frame: [23, 74, 15], brow: 0.4, open: 5, thick: 3, mouth: 'shout', nose: 11, hair: Y, beard: 1, lip: 5, under: basket, wear: homespun(AR, R), hat: feathers(D, R) }),
  anzapahadduSP: folk({ skin: INK.tan, frame: [22, 77, 12], brow: 0.6, open: 3, thick: 4, mouth: 'smile', nose: 16, hair: E, beard: 5, lip: 5, under: cup, wear: cloak(AR, G, linen(W)), hat: feathers(W, AR, true), over: earrings(G) }),
  alantalliSP: folk({ frame: [20, 74, 10], brow: 1.2, open: 4, thick: 3, nose: 14, beard: 3, lip: 4, under: sword, wear: corslet(G, AR), hat: feathers(AR, C) }),
  zapalliSP: folk({ skin: INK.tan, frame: [21, 73, 12], brow: 1.6, open: 5, thick: 4, mouth: 'frown', nose: 12, hair: L, beard: 1, under: spear, wear: corslet(L, D), hat: feathers(AR, R) }),
  isuwaHeadSP: folk({ skin: INK.tan, frame: [21, 76, 11], brow: 0.8, open: 4, thick: 4, mouth: 'frown', nose: 15, hair: E, beard: 5, lip: 5, under: spear, wear: kandys(IS, C), hat: turban(IS) }),
  runawayHeadSP: hit({ skin: INK.tan, frame: [22, 74, 13], brow: 1.4, open: 5, thick: 4, mouth: 'shout', nose: 13, hair: L, beard: 1, under: sword, wear: homespun(D, IS), hat: longHair(L, IS) }),
  // ---- 미탄니
  sutaLordSP: syrian({ frame: [22, 76, 12], brow: 0.6, open: 4, thick: 4, nose: 15, hair: E, beard: 5, lip: 5, under: key, wear: tiered(M, G), hat: both(mop(E), fillet(M)), over: earrings(G) }),
  hurriHeadSP: syrian({ frame: [20, 73, 10], brow: 1.4, open: 6, thick: 3, mouth: 'shout', nose: 13, beard: 2, lip: 3, under: reins, wear: lamellae(G, M), hat: scaleCap(M, M) }),
  carchemishKingSP: syrian({ frame: [21, 77, 10], brow: 1, open: 4, thick: 4, mouth: 'frown', nose: 16, beard: 7, lip: 6, under: lituus, wear: tiered(INK.crown, G), hat: cone(M, G), over: wrinkles }),
  lowerGateSP: syrian({ frame: [24, 75, 15], brow: 1.8, open: 4, thick: 5, mouth: 'shout', nose: 12, beard: 3, lip: 4, under: hideShield(L), wear: lamellae(L, G), hat: chaldean(G), over: scarred(33, 53) }),
  riverGateSP: syrian({ frame: [20, 74, 10], brow: 0.4, open: 5, thick: 3, nose: 13, hair: L, beard: 2, lip: 3, under: bow, wear: homespun(A, M), hat: scaleCap(A, G) }),
  tushrattaSP: syrian({ frame: [22, 76, 12], brow: 0.2, open: 4, thick: 4, mouth: 'smile', nose: 15, beard: 6, lip: 5, under: letter, wear: tiered(M, R), hat: cone(G, M), over: earrings(G) }),
  matiwazaSP: syrian({ frame: [18, 73, 7], brow: -0.8, open: 6, thick: 3, mouth: 'calm', nose: 13, beard: 1, lip: 2, wear: linen(C), hat: mop(B), over: scarred(60, 38) }),
  carchWomanSP: syrian({ frame: [19, 72, 8], brow: 1, open: 5, thick: 2, mouth: 'frown', nose: 11, lash: true, under: loom, wear: homespun(M, L), hat: veils(D) }),
  // ---- 시리아의 도시들
  akiyaSP: syrian({ frame: [22, 76, 12], brow: -0.4, open: 5, thick: 4, mouth: 'frown', nose: 14, hair: E, beard: 5, lip: 5, under: cup, wear: tiered(Q, R), hat: cone(Q, G) }),
  akitTessubSP: syrian({ frame: [20, 73, 10], brow: 1.8, open: 6, thick: 4, mouth: 'shout', nose: 13, beard: 2, lip: 3, under: curvedSword, wear: lamellae(G, R), hat: scaleCap(R, Q) }),
  hismiyaSP: syrian({ frame: [19, 73, 9], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 12, hair: L, beard: 1, lip: 3, under: reins, wear: lamellae(G, A), hat: scaleCap(W, A) }),
  asiriSP: syrian({ frame: [21, 75, 11], brow: 1, open: 4, thick: 3, nose: 14, beard: 3, lip: 4, under: bow, wear: lamellae(E, Q), hat: scaleCap(Q, G) }),
  takuwaSP: syrian({ frame: [22, 75, 13], brow: -1, open: 5, thick: 3, mouth: 'smile', nose: 14, hair: E, beard: 4, lip: 4, under: basket, wear: tiered(D, Q), hat: both(mop(E), fillet(Q, R)), over: wrinkles }),
  shuttataraSP: syrian({ frame: [22, 77, 11], brow: 1.2, open: 3, thick: 5, nose: 16, hair: W, beard: 7, lip: 6, under: spear, wear: tiered(S, G), hat: cone(S, G), over: wrinkles }),
  aitakamaSP: syrian({ frame: [19, 72, 9], brow: 1.4, open: 6, thick: 3, nose: 12, beard: 0, lip: 2, under: curvedSword, wear: lamellae(G, S), hat: both(flowing(B), fillet(S, R)) }),
  ariwanaSP: syrian({ frame: [23, 76, 13], brow: 0, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 5, lip: 5, under: letter, wear: kandys(Q, R), hat: cone(G, Q) }),
  wambaduraSP: syrian({ frame: [23, 74, 15], brow: 1.8, open: 5, thick: 5, mouth: 'shout', nose: 12, hair: K, beard: 3, lip: 4, under: javelins, wear: lamellae(L, Q), hat: chaldean(G) }),
  akparuSP: syrian({ frame: [20, 75, 10], brow: 0.8, open: 4, thick: 3, nose: 15, beard: 2, lip: 5, under: spear, wear: homespun(Q, R), hat: both(mop(B), fillet(R)) }),
  artayaSP: syrian({ frame: [18, 73, 8], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 12, beard: 0, lip: 1, under: bow, wear: homespun(V, Q), hat: fringe(B, V) }),
  // ---- 이집트
  widowSP: nile({ frame: [17, 71, 6], brow: 0.2, open: 7, thick: 2, mouth: 'frown', nose: 10, lash: true, under: letter, wear: linen(W), hat: egyptWig, over: both(beads([G, INK.kemet, R]), earrings(G)) }),
  haniSP: nile({ frame: [19, 75, 8], brow: 0.8, open: 5, thick: 2, nose: 13, under: crookC, wear: linen(W), hat: bald(B), over: beads([INK.kemet, G]) }),
};
