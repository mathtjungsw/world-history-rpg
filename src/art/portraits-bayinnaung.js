import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bald, both, lamellae } from './portraits-belisarius.js';
import { cap, cord, discs, hang, jaw, parted, quilted } from './portraits-chandragupta.js';
import { person } from './portraits-goryeo.js';
import { buff, cavalier, flowing2, lace, steel } from './portraits-gustav.js';
import { ankus, chest, close, coiffed, collar, draped, herbs, jacket, leafBook, lobes, longShield, lotus, mukuta, paddle, parasol, phkak, roundShield, saffron, sash, straw, topknot, wrapped } from './portraits-jayavarman.js';
import { bow, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { morion, musket } from './portraits-suleiman.js';

// 바인나웅 편의 인물. 얼굴 생김은 모두 게임용 각색이다.
// 귀걸이와 흰 머릿수건, 끝이 뾰족한 투구는 버마의 벽화와 뒷날의 군복에서, 원뿔 관은 아유타야의 그림에서 떠올렸다.
// 왕의 반지 네 개, 금 잔, 산가지, 볼모의 닭, 금 투구 같은 물건은 하비와 핀투, 전하는 이야기에 나온다.

const { tan: T, umber: U, mahogany: M, snow: W, bronze: G, rome: R, water: B, yellow: Y, hair: H, black: K, leaf: A, leather: L, iron: I, steel: E, silver: V, cream: C, dawn: D, night: N, bamboo: O, hide: X, taungoo: Q, hanthawaddy: J, ava: Z, shan: S, arakan: F, ayutthaya: P, lanna: O2, lanxang: P2 } = INK;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const folds = (x, y) => (mod(y + x * 0.4, 6) === 0 ? -1.4 : 0.2);
const rings = (x) => (mod(x, 4) === 0 ? -1.4 : 0.3);
const leaves = (x, y) => (mod(x - y * 0.3, 6) < 1 ? -1.3 : 0.4);
const scales = (x, y) => (mod(y, 5) === 0 ? -1.3 : mod(x + mod(y / 5, 2) * 3, 6) === 0 ? -0.8 : 0.3);
const plaid = (x, y) => (mod(x, 8) < 2 ? 1.2 : mod(y, 8) < 2 ? -1 : 0.1);
const wide = [[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]];

// ---- 옷

// 불꽃처럼 끝이 말린 겹어깨와 가슴의 둥근 금판. 버마 장수의 갑옷
const flamed = (cloth = null, metal = G, gem = R) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: scales });
  for (const side of [-1, 1]) for (const [k, tone] of [[1, 0.2], [0, 0.8]]) p.paint(curve([[48 + side * 17, 75 + k * 5], [48 + side * 32, 72 + k * 6], [48 + side * 46, 77 + k * 7], [48 + side * 50, 72 + k * 7], [48 + side * 48, 88 + k * 6], [48 + side * 32, 88 + k * 6]]), k ? cloth ?? team : metal, { tone, detail: leaves });
  p.paint(curve([[30, 74], [48, 82], [66, 74], [71, 79], [60, 90], [48, 94], [36, 90], [25, 79]]), metal, { tone: 0.7, detail: rings }).paint(ellipse(48, 94, 8, 8), metal, { tone: 1 }).paint(ellipse(48, 94, 4.4, 4.4), gem, { tone: 1 });
};
// 앞을 여민 흰 웃옷
const taik = (cloth = W, trim = null) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: folds }).paint(curve([[34, 74], [48, 88], [62, 74], [67, 76], [52, 94], [51, 104], [44, 104], [44, 94], [29, 76]]), trim ?? team, { tone: 0.6 });
  for (const y of [94, 100]) p.paint(ellipse(48, y, 2, 1.8), G, { tone: 1.2 });
};
// 바둑무늬 천을 두른 산사람
const checked = (cloth, skin = T) => (p) => { chest(skin)(p); p.paint(curve([[52, 74], [74, 74], [92, 86], [95, 104], [14, 104], [32, 92]]), cloth, { tone: 0.3, detail: plaid }); };

// ---- 머리에 쓴 것

// 층층이 좁아져 뾰족하게 솟은 투구와 날개처럼 벌어진 귀드리개
const spire = (metal = G, cloth = null, gem = R, tiers = 3) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 30], [48 + side * 34, 20], [48 + side * 40, 30], [48 + side * 33, 40], [48 + side * 32, 60], [48 + side * 23, 66]]), cloth ?? team, { tone: side < 0 ? 0.5 : 0, detail: leaves }).line(metal, 4, 48 + side * 34, 21, 48 + side * 39, 30, 1.6);
  p.paint(curve([[22, 36], [23, 21], [35, 11], [48, 8], [61, 11], [73, 21], [74, 36], [48, 28]]), cloth ?? team, { tone: 0.6, detail: scales });
  for (let k = 0; k < tiers; k += 1) { const r = 15 - k * 4; p.paint(shape([[48 - r, 12 - k * 7], [48 - r + 3, 4 - k * 7], [48 + r - 3, 4 - k * 7], [48 + r, 12 - k * 7]], { round: 0.4 }), k % 2 ? cloth ?? team : metal, { tone: 0.6 + k * 0.2, detail: leaves }); }
  p.paint(curve([[45, 8 - tiers * 7], [48, -8 - tiers * 7], [51, 8 - tiers * 7]]), metal, { tone: 1.2 });
  p.paint(curve([[21, 38], [34, 29], [48, 26], [62, 29], [75, 38], [75, 30], [62, 22], [48, 18], [34, 22], [21, 30]]), metal, { tone: 0.9, detail: rings }).paint(ellipse(48, 21, 3.6, 4.6), gem, { tone: 1.1 });
};
// 한쪽에 매듭을 세운 버마의 머릿수건
const gaung = (cloth = W, side = 1) => (p, team) => {
  close()(p);
  p.paint(curve([[22, 37], [21, 22], [33, 10], [48, 7], [63, 10], [75, 22], [74, 37], [62, 29], [48, 26], [34, 29]]), cloth ?? team, { tone: 0.6, detail: folds });
  for (const [dx, y, t] of [[25, 8, 40], [31, 18, 74]]) p.paint(ellipse(48 + side * dx, y, 4.6, 11, side * t), cloth ?? team, { tone: 0.9, detail: folds });
};
// 어깨 너머로 부푼 샨의 큰 터번
const pong = (cloth = null, tail = true, gem = null) => (p, team) => {
  if (tail) p.paint(curve([[74, 24], [88, 32], [90, 58], [82, 62], [78, 42]]), cloth ?? team, { tone: 0.2, detail: folds });
  p.paint(curve([[16, 36], [10, 20], [22, 4], [48, -4], [74, 4], [86, 20], [80, 36], [64, 30], [48, 27], [32, 30]]), cloth ?? team, { tone: 0.5, detail: (x, y) => (mod(y + Math.abs(x - 48) * 0.5, 7) === 0 ? -1.5 : 0.3) });
  p.paint(ellipse(48, 0, 12, 6), H, { tone: 0.6 });
  if (gem) p.paint(ellipse(48, 19, 4.6, 5.4), G, { tone: 1 }).paint(ellipse(48, 19, 2.6, 3.4), gem, { tone: 1.1 });
};
// 챙이 넓고 꼭지가 뾰족한 샨의 갓
const kamauk = (cordInk = R, metal = null) => (p) => {
  close()(p);
  for (const side of [-1, 1]) p.line(cordInk, 3, 48 + side * 24, 34, 48 + side * 9, 74, 2);
  p.paint(curve([[0, 34], [22, 22], [40, 8], [48, -10], [56, 8], [74, 22], [96, 34], [72, 36], [48, 33], [24, 36]]), metal ?? O, { tone: 0.5, detail: (x, y) => (mod(Math.atan2(y + 12, x - 48) * 17, 3) === 0 ? -1.2 : 0.3) }).paint(limb(2, 34, 1.4, 94, 34, 1.4), L, { tone: 0.7 }).paint(ellipse(48, -8, 3, 5), G, { tone: 1.1 });
};
// 아유타야 귀족의 높은 원뿔 모자
const lomphok = (cloth = W, high = 1, gem = R) => (p) => {
  close()(p);
  p.paint(curve([[26, 26], [32, 6], [43, -14 - high * 8], [48, -20 - high * 8], [53, -14 - high * 8], [64, 6], [70, 26], [48, 18]]), cloth, { tone: 0.5, detail: (x, y) => (mod(y, 9) === 0 ? -1.2 : 0.3) });
  for (const [y, r] of [[8, 17], [-6, 10]]) p.paint(limb(48 - r, y, 1.8, 48 + r, y, 1.8), G, { tone: 1, detail: rings });
  p.paint(curve([[21, 38], [23, 22], [29, 14], [35, 20], [41, 10], [48, 4], [55, 10], [61, 20], [67, 14], [73, 22], [75, 38], [62, 29], [48, 26], [34, 29]]), G, { tone: 0.9, detail: leaves }).paint(ellipse(48, 17, 3.2, 4.4), gem, { tone: 1.1 });
};
// 옻칠한 가죽 투구. 챙이 돌아가며 있다.
const lacquered = (ink = null, plumeInk = null) => (p, team) => {
  close()(p);
  if (plumeInk) p.paint(curve([[46, 2], [40, -16], [50, -24], [58, -12], [52, 2]]), plumeInk, { tone: 0.8, detail: leaves });
  p.paint(curve([[25, 28], [28, 11], [40, 2], [48, -2], [56, 2], [68, 11], [71, 28]]), ink ?? team, { tone: 0.7, detail: (x) => (mod(x, 11) === 0 ? -0.9 : 0.2) }).paint(ellipse(48, 29, 33, 6.4), ink ?? team, { tone: 0.3 }).paint(limb(17, 30, 1.2, 79, 30, 1.2), G, { tone: 0.9 }).paint(ellipse(48, 14, 4, 5), G, { tone: 1.1 });
};
// 아라칸의 원뿔 투구와 목 드리개
const conic = (metal = E, flap = null, tip = R) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 28], [48 + side * 29, 34], [48 + side * 32, 68], [48 + side * 23, 74], [48 + side * 23, 50]]), flap ?? team, { tone: side < 0 ? 0.5 : 0, detail: scales });
  p.paint(curve([[22, 36], [28, 16], [42, -8], [48, -16], [54, -8], [68, 16], [74, 36], [48, 27]]), metal, { tone: 0.6, detail: (x, y) => (mod(y + Math.abs(x - 48) * 0.3, 9) === 0 ? -1.2 : 0.2) }).paint(limb(23, 34, 2.8, 48, 27, 2.8), G, { tone: 0.9 }).paint(limb(48, 27, 2.8, 73, 34, 2.8), G, { tone: 0.8 });
  p.paint(ellipse(48, -18, 4, 7), tip, { tone: 0.9 });
};
const roundEar = (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 25, 60, 4.4, 4.4), G, { tone: 1.2 }).paint(ellipse(48 + side * 25, 60, 1.8, 1.8), R, { tone: 1 }); };
const beanie = (cloth) => (p) => { p.paint(curve([[23, 42], [22, 24], [34, 11], [48, 8], [62, 11], [74, 24], [73, 42], [66, 31], [48, 26], [30, 31]]), cloth, { tone: 0.5, detail: folds }).paint(limb(23, 34, 2.4, 73, 34, 2.4), cloth, { tone: 1 }); };
const flat = (cloth, feather) => (p) => { p.paint(curve([[12, 28], [18, 12], [40, 4], [64, 6], [80, 14], [82, 27], [48, 23]]), cloth, { tone: 0.6, detail: folds }).paint(curve([[66, 16], [84, 0], [94, 4], [86, 14], [74, 22]]), feather, { tone: 0.9, detail: leaves }); };

// ---- 등 뒤와 손에 든 것

// 네 손가락에 낀 금반지
const ringsOn = (p, team, skin) => { p.paint(curve([[70, 104], [68, 88], [74, 78], [92, 76], [98, 88], [96, 104]]), skin, { tone: 0.3 }); for (let k = 0; k < 4; k += 1) p.paint(limb(73 + k * 6.4, 88, 3, 74 + k * 6, 68 - (k === 1 || k === 2 ? 4 : 0), 2.8), skin, { tone: 0.6 }).paint(limb(70 + k * 6.4, 82, 1.7, 76 + k * 6.4, 82, 1.7), G, { tone: 1.3 }).paint(ellipse(73 + k * 6.4, 80, 1.9, 1.9), [R, A, B, Y][k], { tone: 1.2 }); };
const goblet = (p) => { p.paint(curve([[70, 66], [96, 66], [92, 82], [83, 87], [74, 82]]), G, { tone: 0.8, detail: leaves }).paint(ellipse(83, 66, 13, 3.6), B, { tone: 1 }).paint(limb(83, 86, 2.2, 83, 96, 2.2), G, { tone: 0.8 }).paint(ellipse(83, 99, 9, 3.4), G, { tone: 1 }); };
const rocks = (p) => { for (const [x, y, ink] of [[75, 94, R], [84, 88, R], [92, 95, R], [82, 98, B], [89, 101, A]]) p.paint(shape([[x, y - 6], [x + 5, y - 1], [x + 2, y + 5], [x - 4, y + 4], [x - 5, y - 2]], { round: 0.1 }), ink, { tone: 1.1 }); };
const raft = (p) => { for (let k = 0; k < 4; k += 1) p.paint(limb(72 + k * 8, 34 + k * 3, 3.6, 70 + k * 8, 104, 3.8), O, { tone: 0.5 + (k % 2) * 0.3, detail: (x, y) => (mod(y, 17) < 1.6 ? -1.6 : 0.2) }); for (const y of [56, 84]) p.paint(limb(66, y, 2, 100, y + 3, 2), L, { tone: 0.9, detail: rings }); };
const fan0 = (p) => p.paint(limb(83, 62, 1.8, 82, 104, 2), L, { tone: 0.8 }).paint(ellipse(84, 48, 14, 17), O, { tone: 0.6, detail: (x, y) => (mod(Math.atan2(y - 66, x - 84) * 11, 2) ? 0.4 : -0.9) }).paint(limb(84, 32, 1.2, 83, 64, 1.2), L, { tone: 0.8 });
const almsBowl = (p) => p.paint(curve([[68, 80], [98, 80], [97, 94], [88, 103], [78, 103], [69, 94]]), K, { tone: 0.8 }).paint(ellipse(83, 80, 15, 4.4), W, { tone: 0.9 });
const cockerel = (p) => { p.paint(curve([[68, 84], [60, 70], [58, 58], [68, 66], [76, 78], [92, 74], [98, 86], [90, 100], [76, 100]]), D, { tone: 0.5, detail: leaves }).paint(curve([[86, 80], [87, 64], [94, 60], [99, 66], [98, 84]]), D, { tone: 0.9 }).paint(ellipse(93, 58, 5, 4), R, { tone: 1 }).paint(shape([[98, 63], [106, 66], [98, 69]], { round: 0.2 }), Y, { tone: 1 }).dot(K, -1, 94, 64, 2, 2); };
const key = (p) => p.paint(limb(84, 60, 2.4, 82, 98, 2.4), I, { tone: 1 }).paint(ellipse(84, 52, 8, 8), I, { tone: 0.9 }).paint(ellipse(84, 52, 4, 4), L, { tone: 0.2 }).paint(limb(82, 96, 2.4, 92, 96, 2.4), I, { tone: 0.9 }).paint(limb(82, 88, 2, 90, 88, 2), I, { tone: 0.9 });
const letter = (p) => p.paint(shape([[68, 74], [96, 70], [99, 92], [71, 97]], { round: 0.1 }), C, { tone: 0.8 }).line(L, 1, 73, 80, 92, 77).line(L, 1, 74, 85, 93, 82).line(L, 1, 75, 90, 88, 88).paint(ellipse(90, 90, 4, 4), R, { tone: 0.9 });
const ledger = (p) => { p.paint(shape([[66, 74], [96, 70], [99, 98], [69, 103]], { round: 0.1 }), L, { tone: 0.6 }).paint(shape([[69, 77], [94, 73], [96, 94], [71, 98]], { round: 0.1 }), C, { tone: 0.8 }); for (let k = 0; k < 4; k += 1) p.line(N, 2, 73, 82 + k * 4, 90, 79.6 + k * 4, 1); };
const lacquerBox = (p) => { p.paint(shape([[68, 84], [98, 82], [97, 102], [70, 103]], { round: 0.3 }), R, { tone: 0.2, detail: (x, y) => (mod(x + y, 7) < 1.4 ? 2.4 : 0) }).paint(ellipse(83, 82, 15, 5), R, { tone: 0.6 }).paint(ellipse(83, 77, 4, 4), G, { tone: 1.1 }); };
const gourd = (p) => p.paint(ellipse(84, 90, 11, 12), O, { tone: 0.6 }).paint(ellipse(84, 73, 6.6, 7), O, { tone: 0.8 }).paint(limb(84, 60, 2, 84, 67, 2.4), L, { tone: 0.8 }).paint(limb(77, 81, 1.4, 91, 81, 1.4), R, { tone: 0.9 });
const kris = (p) => p.paint(curve([[84, 14], [88, 28], [84, 40], [89, 52], [87, 72], [81, 72], [82, 54], [78, 42], [82, 28]]), E, { tone: 0.9 }).paint(limb(76, 74, 2.6, 93, 72, 2.6), G, { tone: 1 }).paint(limb(84, 76, 3, 82, 98, 3), L, { tone: 0.7 });
const linstock = (p) => p.paint(limb(85, 26, 1.8, 81, 104, 2), L, { tone: 0.7 }).paint(curve([[85, 28], [94, 22], [91, 12], [84, 16]]), C, { tone: 0.6 }).paint(ellipse(89, 10, 3.4, 4.4), D, { tone: 2 });
const plumes = (p) => { for (const [x, y, t] of [[14, 24, -34], [22, 10, -20], [74, 10, 20], [82, 24, 34]]) p.paint(ellipse(x, y, 5, 17, t), J, { tone: 0.6, detail: leaves }).paint(ellipse(x + (x < 48 ? -4 : 4), y - 8, 3.6, 4.6, t), G, { tone: 1 }).paint(ellipse(x + (x < 48 ? -4 : 4), y - 8, 1.7, 2.4, t), INK.persia ?? N, { tone: 0.8 }); };
const conchHat = (p) => { p.paint(ellipse(48, 1, 9, 9), H, { tone: 0.6 }).paint(limb(38, 9, 2, 58, 9, 2), W, { tone: 1 }); };
const tears = (p) => { for (const x of [36, 60]) p.line(B, 4, x, 50, x - 1, 60, 1.6); };

const lady = { skin: T, lash: true, thick: 2, open: 5 };
const old = { hair: V, thick: 4 };
export const BAYINNAUNG = {
  // ---- 바인나웅과 형제들
  bayinnaung: person({ skin: T, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 13, lip: 3, under: plumes, wear: both(flamed(Q), collar(R, 0)), hat: both(lobes(), spire(G, Q, R, 3)), over: ringsOn }),
  tabinBN: person({ skin: T, frame: [20, 72, 10], brow: 1.4, open: 6, thick: 3, mouth: 'smile', nose: 10, wear: both(jacket(Q), collar(B)), hat: both(topknot(H, G, 2), sash(R)), over: both(roundEar, kris) }),
  tihathuBN: person({ skin: U, frame: [22, 76, 12], brow: 0.2, open: 3, mouth: 'smile', nose: 13, ...old, chin: 4, lip: 5, wear: taik(C), hat: both(lobes(U), topknot(V, G)), over: both(wrinkles, gourd) }),
  minkhaungBN: person({ skin: T, frame: [22, 74, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 12, lip: 4, under: spear, wear: flamed(Q, I), hat: both(lobes(), spire(I, Q, Y, 2)) }),
  tadoduBN: person({ skin: U, frame: [24, 75, 16], brow: 1.2, open: 4, thick: 5, mouth: 'smile', nose: 12, lip: 5, wear: flamed(D, G, A), hat: both(lobes(U), spire(G, D, A, 2)), over: ankus }),
  minsawBN: person({ skin: T, frame: [20, 74, 10], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 1, under: bow, wear: flamed(Z), hat: both(lobes(), spire(G, Z, R, 2)) }),
  nandaBN: person({ skin: T, frame: [20, 72, 11], brow: 1.8, open: 5, thick: 3, mouth: 'calm', nose: 11, wear: both(flamed(Q, E, B), collar(B, 0)), hat: both(lobes(), spire(E, Q, B, 1)), over: phkak }),
  // ---- 함께 싸운 사람들
  kamaniBN: person({ skin: U, frame: [24, 75, 17], brow: 0.8, open: 4, thick: 5, mouth: 'smile', nose: 12, hair: H, beard: 0, wear: lamellae(I, R), hat: both(lobes(U), gaung(R)), over: both(scarred(60, 54), longShield) }),
  dalaBN: person({ skin: T, frame: [19, 76, 8], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 14, hair: I, chin: 6, wear: taik(J, W), hat: both(lobes(), topknot(I, G), sash(W, false)), over: leafBook }),
  payuBN: person({ skin: M, frame: [21, 74, 12], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: both(chest(M), checked(J, M)), hat: both(close(), sash(J)), over: raft }),
  cayeyroBN: person({ skin: INK.skin, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 14, hair: L, beard: 3, lip: 6, wear: steel(E, R), hat: both(flowing2(L), morion(E, R)), over: linstock }),
  soaresBN: person({ skin: INK.skin, frame: [23, 76, 14], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 14, hair: K, beard: 5, lip: 7, wear: both(buff(R), lace), hat: cavalier(K, R, K), over: goblet }),
  doctorBN: person({ skin: T, frame: [20, 75, 10], brow: -0.6, open: 4, mouth: 'smile', nose: 12, ...old, chin: 5, wear: draped(W, A), hat: both(lobes(), topknot(V, A)), over: herbs }),
  herbBN: person({ ...lady, skin: U, frame: [22, 73, 13], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 12, hair: V, wear: draped(A, C, U, true), hat: both(coiffed(V, Y), kamauk(A)), over: both(wrinkles, herbs) }),
  mahoutBN: person({ skin: U, frame: [22, 68, 13], brow: 0.2, open: 6, thick: 3, mouth: 'smile', nose: 7, wear: draped(R, C, U), hat: both(topknot(H, R), sash(R, false)), over: ankus }),
  raftBN: person({ skin: M, frame: [23, 74, 15], brow: 1, open: 4, thick: 4, mouth: 'shout', nose: 12, lip: 2, wear: both(chest(M), draped(C, L, M)), hat: gaung(C), over: both(raft, scarred(34, 54)) }),
  scribeBN: person({ skin: T, frame: [19, 72, 9], brow: -0.4, open: 6, thick: 2, mouth: 'smile', nose: 11, wear: taik(W), hat: both(lobes(), gaung(W, -1)), over: leafBook }),
  spearBN: person({ skin: U, frame: [22, 73, 13], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 11, lip: 1, under: spear, wear: checked(S, U), hat: pong(S) }),
  mobyeBN: person({ skin: T, frame: [21, 75, 12], brow: -0.4, open: 4, thick: 3, mouth: 'calm', nose: 13, hair: I, lip: 6, wear: jacket(S, V), hat: both(lobes(), pong(S, false, A)), over: phkak }),
  nawadeBN: person({ skin: T, frame: [20, 75, 9], brow: -0.8, open: 4, thick: 2, mouth: 'smile', nose: 13, hair: H, chin: 3, wear: taik(P, R), hat: both(lobes(), topknot(H, R, 3)), over: lotus }),
  guardBN: person({ skin: INK.skin, frame: [21, 73, 12], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 13, hair: INK.ginger, chin: 4, lip: 5, under: musket, wear: steel(G, Q), hat: morion(G, Q) }),
  kyandawBN: person({ skin: U, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 13, hair: I, lip: 4, wear: flamed(J), hat: both(lobes(U), spire(G, J, R, 1)), over: paddle }),
  sithuBN: person({ skin: T, frame: [23, 76, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 13, hair: I, chin: 5, lip: 7, wear: both(flamed(Z), collar(Y, 0)), hat: both(lobes(), pong(Z, false, R)), over: roundShield }),
  thammaBN: person({ skin: T, frame: [20, 76, 10], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 13, lip: 3, under: parasol(P), wear: both(jacket(P, R), collar(A, 1)), hat: both(lobes(), lomphok(W, 1, A)) }),
  setkiBN: person({ skin: U, frame: [21, 75, 11], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 12, lip: 2, wear: jacket(N, P), hat: lacquered(K), over: key }),
  // ---- 한타와디
  lawBN: person({ skin: U, frame: [23, 75, 15], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 12, lip: 6, wear: flamed(J, G, B), hat: both(lobes(U), spire(G, J, B, 2)), over: ankus }),
  kyanBN: person({ skin: T, frame: [21, 76, 11], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 13, hair: I, chin: 5, lip: 4, under: spear, wear: flamed(J, E, R), hat: both(lobes(), spire(E, J, R, 2)) }),
  aungnaingBN: person({ skin: U, frame: [24, 76, 16], brow: 2, open: 4, thick: 5, mouth: 'shout', nose: 12, lip: 8, wear: both(flamed(J, G), collar(R, 1)), hat: both(lobes(U), spire(G, J, R, 3)), over: phkak }),
  tuskBN: person({ skin: M, frame: [24, 74, 17], brow: 1.6, open: 4, thick: 5, mouth: 'frown', nose: 11, beard: 1, wear: both(chest(M), quilted(L, G)), hat: both(lobes(M), close(), sash(J)), over: both(ankus, scarred(36, 52)) }),
  sawbinnyaBN: person({ skin: T, frame: [22, 75, 13], brow: -0.8, open: 5, thick: 3, mouth: 'frown', nose: 12, hair: I, lip: 3, under: parasol(J), wear: both(jacket(J), collar(R, 1)), hat: both(lobes(), mukuta(J, 2)) }),
  seixasBN: person({ skin: INK.skin, frame: [21, 75, 11], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 14, hair: INK.ginger, beard: 1, lip: 6, under: musket, wear: both(buff(J), lace), hat: both(flowing2(INK.ginger), flat(N, W)) }),
  smimhtawBN: person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 5, thick: 3, mouth: 'calm', nose: 12, wear: both(flamed(J), saffron), hat: both(lobes(), close(), sash(D, false)), over: phkak }),
  dallaBN: person({ skin: M, frame: [21, 73, 12], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 11, under: bow, wear: both(chest(M), draped(J, C, M)), hat: both(close(), sash(R)), over: paddle }),
  kyinBN: person({ skin: M, frame: [24, 74, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 11, beard: 3, wear: both(chest(M), draped(L, C, M)), hat: gaung(J), over: phkak }),
  captiveBN: person({ skin: U, frame: [20, 70, 11], brow: -1, open: 6, thick: 2, mouth: 'frown', nose: 8, under: bow, wear: draped(C, L, U), hat: both(close(), sash(C, false)), over: tears }),
  // ---- 아바와 그 편의 고을
  thohanBN: person({ skin: T, frame: [23, 75, 14], brow: 2.4, open: 3, thick: 5, mouth: 'frown', nose: 12, lip: 7, chin: 7, wear: flamed(N, I, R), hat: both(lobes(), pong(N, true, R)), over: sword }),
  gateBN: person({ skin: U, frame: [23, 75, 15], brow: -0.4, open: 4, mouth: 'frown', nose: 12, ...old, lip: 7, under: spear, wear: lamellae(L, Z), hat: both(lobes(U), gaung(Z)), over: both(wrinkles, key) }),
  tadothuBN: person({ skin: T, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 12, lip: 4, under: parasol(Z), wear: both(flamed(Z, G), collar(R, 0)), hat: both(lobes(), spire(G, Z, Y, 3)) }),
  promeBN: person({ skin: U, frame: [24, 76, 16], brow: 1, open: 3, thick: 5, mouth: 'calm', nose: 13, hair: I, beard: 2, wear: lamellae(I, Z), hat: both(lobes(U), spire(I, Z, G, 1)), over: longShield }),
  sagaingBN: person({ skin: T, frame: [20, 73, 11], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 11, lip: 2, under: spear, wear: flamed(Z, E), hat: both(lobes(), pong(Z)) }),
  // ---- 샨의 소브와
  monyinBN: person({ skin: T, frame: [21, 75, 12], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 13, lip: 5, chin: 4, wear: both(jacket(S, V), (p) => p.paint(curve([[10, 104], [14, 84], [34, 74], [42, 86], [34, 104]]), X, { tone: 0.5, detail: leaves })), hat: both(lobes(), pong(S, true, R)), over: sword }),
  konmaingBN: person({ skin: T, frame: [24, 76, 15], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 13, hair: I, lip: 6, under: parasol(S), wear: both(flamed(S), collar(R, 1)), hat: both(lobes(), pong(S, false, Y)) }),
  yawngBN: person({ skin: U, frame: [20, 74, 10], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, lip: 1, wear: jacket(B, S), hat: both(lobes(U), pong(B)), over: paddle }),
  momeikBN: person({ skin: T, frame: [23, 75, 15], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 12, lip: 4, chin: 2, wear: both(jacket(R), collar(R, 1)), hat: both(lobes(), pong(R, false, R)), over: rocks }),
  onbaungBN: person({ skin: U, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'calm', nose: 13, lip: 3, wear: flamed(S, V, A), hat: both(lobes(U), pong(W, true, A)), over: ankus }),
  mogaungBN: person({ skin: T, frame: [21, 76, 11], brow: 1.4, open: 3, thick: 4, mouth: 'calm', nose: 14, hair: I, chin: 9, lip: 4, wear: both(jacket(N, V), (p) => p.paint(curve([[18, 104], [8, 88], [26, 73], [48, 82], [70, 73], [90, 88], [80, 104], [66, 86], [48, 92], [30, 86]]), X, { tone: 0.4, detail: leaves })), hat: kamauk(S, V), over: scarred(62, 54) }),
  moneBN: person({ skin: T, frame: [23, 74, 15], brow: 2.2, open: 5, thick: 5, mouth: 'shout', nose: 12, lip: 6, wear: flamed(S, I), hat: both(lobes(), pong(K, true, S)), over: phkak }),
  yaukBN: person({ skin: U, frame: [20, 73, 11], brow: 1.6, open: 3, thick: 3, mouth: 'smile', nose: 11, lip: 2, under: bow, wear: jacket(A, S), hat: kamauk(S) }),
  mohnyinBN: person({ skin: T, frame: [21, 74, 12], brow: 2.4, open: 4, thick: 4, mouth: 'frown', nose: 12, hair: H, beard: -1, lip: 4, under: spear, wear: both(jacket(S, X), (p) => p.paint(curve([[16, 104], [6, 86], [26, 73], [40, 84], [30, 104]]), W, { tone: 0.5, detail: leaves }).paint(curve([[80, 104], [90, 86], [70, 73], [56, 84], [66, 104]]), W, { tone: 0.2, detail: leaves })), hat: both(lobes(), pong(X, true, B)) }),
  // ---- 아라칸
  minbinBN: person({ skin: U, frame: [22, 76, 12], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 14, hair: K, beard: 2, lip: 5, under: parasol(F), wear: both(jacket(F), collar(R, 1)), hat: both(lobes(U), mukuta(F, 3)), over: linstock }),
  arakanBN: person({ skin: U, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 0, lip: 4, under: spear, wear: flamed(F, E), hat: conic(E, F, W) }),
  captainBN: person({ skin: M, frame: [20, 73, 11], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 2, under: bow, wear: lamellae(L, F), hat: conic(L, F, R) }),
  // ---- 아유타야
  chakkraBN: person({ skin: T, frame: [22, 76, 13], brow: 0.2, open: 4, thick: 3, mouth: 'calm', nose: 13, hair: I, lip: 4, under: parasol(W), wear: both(jacket(P, R), collar(R, 1)), hat: both(lobes(), lomphok(P, 2, R)) }),
  ramesuanBN: person({ skin: T, frame: [21, 73, 12], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 12, lip: 2, wear: both(jacket(R, P), collar(B, 0)), hat: both(lobes(), lomphok(R, 1, B)), over: ankus }),
  mahinBN: person({ skin: T, frame: [21, 71, 12], brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 10, wear: both(jacket(D, P), collar(A, 1)), hat: both(lobes(), lomphok(D, 0, A)), over: lotus }),
  tokarotBN: person({ skin: U, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 12, lip: 5, under: spear, wear: jacket(P, K), hat: lacquered(R, W) }),
  kamphaengBN: person({ skin: U, frame: [24, 76, 16], brow: 1.2, open: 3, thick: 5, mouth: 'frown', nose: 13, hair: I, lip: 7, wear: lamellae(I, P), hat: lacquered(P, R), over: longShield }),
  oyaramBN: person({ skin: T, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 13, hair: I, chin: 3, lip: 5, wear: both(jacket(P, N), collar(B, 0)), hat: both(lobes(), lomphok(W, 0, B)), over: both(scarred(35, 54), phkak) }),
  yothaBN: person({ skin: M, frame: [24, 74, 17], brow: 2, open: 4, thick: 5, mouth: 'shout', nose: 12, lip: 3, under: spear, wear: both(chest(M), quilted(P, E)), hat: lacquered(K, P), over: roundShield }),
  // ---- 란나와 란상
  mekutiBN: person({ skin: T, frame: [21, 75, 12], brow: -0.4, open: 4, thick: 3, mouth: 'calm', nose: 13, hair: I, lip: 3, under: parasol(O2), wear: both(jacket(O2), collar(Y, 1)), hat: both(lobes(), mukuta(O2, 3, V)) }),
  lannaBN: person({ skin: U, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, lip: 2, under: spear, wear: jacket(O2, V), hat: both(lobes(U), wrapped(O2, V)), over: scarred(60, 56) }),
  setthaBN: person({ skin: T, frame: [20, 74, 11], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 12, lip: 2, under: parasol(P2), wear: both(jacket(P2), collar(A, 1)), hat: both(lobes(), mukuta(A, 3)), over: goblet }),
  lagunBN: person({ skin: U, frame: [21, 73, 12], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 11, lip: 3, under: spear, wear: jacket(P2, R), hat: both(lobes(U), close(), sash(R)), over: phkak }),
  lawaBN: person({ skin: M, frame: [23, 75, 15], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, hair: I, beard: 1, wear: both(chest(M), draped(P2, W, M), collar(A, 0)), hat: both(lobes(M), wrapped(P2)), over: paddle }),
  // ---- 이야기에 나오는 사람들
  motherBN: person({ ...lady, skin: U, frame: [21, 74, 12], brow: -0.4, open: 4, mouth: 'smile', nose: 11, hair: I, wear: draped(R, C, U, true), hat: coiffed(I, W), over: both(wrinkles, almsBowl) }),
  atulaBN: person({ ...lady, frame: [19, 72, 9], brow: 0.8, mouth: 'smile', nose: 10, wear: both(draped(Q, G, T, true), collar(R, 1)), hat: both(coiffed(H, Y, true)), over: roundEar }),
  sandaBN: person({ ...lady, frame: [20, 73, 10], brow: -0.6, open: 4, mouth: 'smile', nose: 10, wear: both(draped(O2, G, T, true), collar(B, 0)), hat: both(hang(), parted, coiffed(H, W)), over: both(discs(G, B), fan0) }),
  ferinBN: person({ skin: INK.pale, frame: [20, 72, 10], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 12, hair: INK.ginger, lip: 2, wear: both(buff(A), lace), hat: both(flowing2(INK.ginger), flat(R, Y)), over: gourd }),
  takaBN: person({ skin: T, frame: [21, 71, 12], brow: -1, open: 6, thick: 2, mouth: 'frown', nose: 10, wear: both(jacket(J), collar(R, 1)), hat: both(lobes(), mukuta(R, 2)), over: letter }),
  sawhtutBN: person({ skin: U, frame: [20, 75, 9], brow: 2, open: 3, thick: 3, mouth: 'smile', nose: 14, lip: 2, wear: taik(J, K), hat: both(lobes(U), topknot(H, J), sash(J, false)), over: kris }),
  villageBN: person({ ...lady, skin: U, frame: [20, 72, 11], brow: -0.8, open: 6, mouth: 'frown', nose: 10, wear: draped(J, W, U, true), hat: straw, over: tears }),
  abbotBN: person({ skin: U, frame: [21, 76, 11], brow: -0.4, open: 3, thick: 4, mouth: 'smile', nose: 13, hair: V, wear: saffron, hat: both(lobes(U, null), bald(V)), over: both(wrinkles, almsBowl) }),
  suriyoBN: person({ ...lady, frame: [20, 73, 10], brow: 1.4, mouth: 'calm', nose: 10, under: spear, wear: both(lamellae(G, P), collar(R, 0)), hat: both(hang(), lomphok(W, 0, R)), over: roundEar }),
  naresuan: person({ skin:T,frame:[21,76,12],brow:1.6,open:4,thick:3,nose:12,lip:3,under:parasol(R),wear:both(jacket(P,R),collar(R,1)),hat:both(lobes(),spire(G,P,R,2)) }),
  naresuanGuard: person({skin:U,frame:[23,76,14],brow:1.3,open:4,nose:11,wear:lamellae(I,P),hat:lacquered(R,P),over:roundShield}),
  naresuanBow: person({skin:T,frame:[21,74,11],brow:1.1,open:4,nose:10,wear:jacket(P,A),hat:lacquered(P,W),under:bow}),
  naresuanScout: person({skin:U,frame:[20,74,12],brow:1.4,open:3,nose:11,wear:jacket(K,P),hat:lacquered(K,R),under:spear}),
  naresuanAid: person({skin:T,frame:[22,75,13],brow:0.6,open:4,nose:12,wear:draped(P,W),hat:both(lobes(),close(),conchHat)}),
  naresuanBN: person({ skin: T, frame: [21, 69, 12], brow: 1.6, open: 6, thick: 3, mouth: 'calm', nose: 8, wear: draped(P, R), hat: both(lobes(), close(), conchHat), over: cockerel }),
  merchantBN: person({ skin: INK.skin, frame: [22, 75, 13], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 15, hair: L, beard: 7, lip: 4, wear: both(buff(null, false, N), lace), hat: both(jaw(L, 4), beanie(R)), over: ledger }),
  lacquerBN: person({ skin: M, frame: [21, 74, 12], brow: -0.8, open: 4, thick: 3, mouth: 'calm', nose: 12, hair: I, chin: 3, wear: both(chest(M), draped(O2, C, M), cord), hat: both(cap(I), sash(O2)), over: lacquerBox }),
};
