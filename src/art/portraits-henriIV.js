import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bald, both, patch, trumpet } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { baton, buff, cap, cavalier, doublet, ermine, flowing2, lace, lobster, peasant, pistol, rapier, skullcap, steel } from './portraits-gustav.js';
import { axe, beavers, bodice, bowls, fur, habit, kettles, mitre, quill } from './portraits-jeanne.js';
import { book, hairs, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { beret, burgonet, cuirass, flatcap, halberd, mace, morion, musket, ruffle, slashed } from './portraits-suleiman.js';
import { strands } from './portrait-parts.js';

// 앙리 4세 편의 인물. 앙리의 흰 깃털과 갈색 벨벳 윗옷과 일찍 센 수염은 윌러트의 책을, 마옌의 큰 몸은 쉴리의 회고록을 따랐다.
// 라누의 쇠팔과 앙리 3세의 높은 모자와 귀걸이는 널리 알려진 모습을 참고했다. 그 밖의 생김새는 모두 게임용 각색이다.

const { pale: F, tan: T, skin: N, hair: H, black: K, leather: L, ginger: G, yellow: Y, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sea: S, sand: D, hide: X, stone: O, night: M, navarre: P, ligue: U, tercio: Z, lily: J, savoia: Q2 } = INK;
const white = { hair: W, over: wrinkles };
const grey = { hair: V, over: wrinkles };
const plume = (x, y) => (Math.floor(x * 0.7 + y * 1.2) % 5 === 0 ? -1 : 0.3);

// ---- 머리에 쓴 것
// 이마에서 뒤로 넘친 큰 타조 깃을 꽂은 잿빛 모자
const panache = (hair) => (p) => {
  bowls(hair)(p);
  p.paint(curve([[27, 26], [29, 8], [40, 0], [58, 0], [68, 9], [70, 26], [48, 22]]), O, { tone: 0.5 }).paint(ellipse(48, 25, 33, 6.4, -5), O, { tone: 0.9 }).paint(limb(29, 19, 2, 68, 16, 2), K, { tone: 0.6 });
  p.paint(curve([[60, 18], [62, 2], [48, -8], [30, -8], [12, 0], [2, 18], [2, 38], [9, 48], [12, 32], [22, 18], [38, 10], [52, 12]]), W, { tone: 0.8, detail: plume }).paint(ellipse(60, 17, 3.4, 3.4), B, { tone: 1.3 }).paint(ellipse(60, 17, 1.6, 1.6), R, { tone: 1.2 });
};
// 정수리가 높고 챙이 좁은 모자. 보석과 작은 깃
const toque = (cloth, feather, hair) => (p) => {
  bowls(hair)(p);
  p.paint(shape([[29, 23], [31, 3], [40, -4], [58, -4], [66, 3], [68, 23], [48, 19]], { round: 0.3 }), cloth, { tone: 0.5, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.9 : 0.2) }).paint(ellipse(48, 23, 27, 4.4, -3), cloth, { tone: 0.9 });
  if (feather) p.paint(curve([[62, 19], [68, 4], [78, -4], [84, 2], [79, 14], [68, 20]]), feather, { tone: 0.9, detail: plume });
  p.paint(ellipse(62, 18, 2.6, 2.6), B, { tone: 1.2 });
};
// 방울을 단 두 뿔 두건
const motley = (p) => {
  p.paint(curve([[48, 22], [28, 26], [20, 42], [8, 44], [4, 30], [14, 10], [34, 2], [48, 6]]), A, { tone: 0.6 }).paint(curve([[48, 22], [68, 26], [76, 42], [88, 44], [92, 30], [82, 10], [62, 2], [48, 6]]), R, { tone: 0.5 });
  for (const [x, y] of [[7, 47], [89, 47], [48, 4]]) p.paint(ellipse(x, y, 4, 4), B, { tone: 1.2 }).dot(K, 0, x - 1, y + 1, 2, 2);
};
// 머리 위 두 갈래로 부풀리고 진주를 두른 귀부인의 머리
const heart = (hair) => (p) => {
  p.paint(curve([[25, 44], [23, 28], [32, 14], [48, 10], [64, 14], [73, 28], [71, 44], [65, 30], [55, 22], [48, 28], [41, 22], [31, 30]]), hair, { tone: 0.5, detail: strands });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 15, 17, 15, 13, side * 20), hair, { tone: side < 0 ? 0.8 : 0.4, detail: strands });
  for (let i = 0; i <= 8; i += 1) { const t = i / 4 - 1; p.paint(ellipse(48 + t * 23, 22 - Math.abs(t) * 8 + t * t * 10, 1.9, 1.9), W, { tone: 1.3 }); }
};
// 이마 가운데가 뾰족하게 내려온 검은 머릿보
const widow = (p) => { p.paint(curve([[14, 92], [15, 40], [22, 16], [36, 7], [48, 16], [60, 7], [74, 16], [81, 40], [82, 92], [71, 78], [71, 46], [62, 30], [48, 25], [34, 30], [25, 46], [25, 78]]), K, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1) }).paint(curve([[27, 42], [35, 29], [48, 27], [61, 29], [69, 42], [61, 33], [48, 30], [35, 33]]), W, { tone: 0.8 }); };
const kerchief = (cloth, hair = null) => (p) => (hair ? p.paint(curve([[28, 42], [29, 28], [38, 20], [58, 20], [67, 28], [68, 42], [60, 30], [48, 25], [36, 30]]), hair, { tone: 0.6, detail: strands }) : p).paint(curve([[20, 60], [18, 32], [28, 12], [48, 5], [68, 12], [78, 32], [76, 60], [70, 42], [62, 28], [48, 24], [34, 28], [26, 42]]), cloth, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.6) % 9 === 0 ? -0.8 : 0.2) });
// 머리에 쓴 찌그러진 솥
const potHat = (p) => {
  bowls(G)(p);
  p.paint(curve([[22, 30], [22, 12], [32, 1], [48, -3], [64, 1], [74, 12], [74, 30], [48, 26]]), I, { tone: 0.5, detail: (x, y) => ((x - 60) ** 2 + (y - 10) ** 2 < 24 ? -1.4 : 0.1) }).paint(limb(20, 29, 3, 76, 29, 3), I, { tone: 1 });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 29, 18, 4, 6), I, { tone: 0.8 }).paint(ellipse(48 + side * 29, 18, 1.8, 3.4), K, { tone: 0 });
};

// ---- 입은 것
const sash = (cloth, back = false) => (p) => p.paint(back ? curve([[72, 77], [61, 74], [22, 98], [26, 106], [40, 104]]) : curve([[24, 77], [35, 74], [74, 98], [70, 106], [56, 104]]), cloth, { tone: 0.7, detail: (x, y) => (Math.floor(y + (back ? x : -x) * 0.6 + 80) % 6 === 0 ? -0.9 : 0.2) });
// 겨드랑이가 닳은 갈색 벨벳 윗옷과 붉은 망토
const worn = (p) => {
  p.paint(curve([[8, 104], [14, 84], [32, 74], [64, 74], [82, 84], [88, 104]]), L, { tone: 0.2 });
  p.paint(curve([[30, 80], [48, 84], [66, 80], [66, 104], [30, 104]]), E, { tone: 0.5 }).paint(limb(48, 84, 1, 48, 104, 1), E, { tone: 1.2 });
  for (const [x, y] of [[20, 92], [25, 97], [73, 94]]) p.paint(ellipse(x, y, 2.6, 1.8, 30), D, { tone: 0.8 });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 25, 77], [48 + side * 40, 84], [48 + side * 48, 104], [48 + side * 34, 104], [48 + side * 31, 90]]), R, { tone: side < 0 ? 0.7 : 0.3 });
  sash(W)(p); lace(p);
};
const lorraine = (p) => p.paint(limb(48, 84, 1.7, 48, 103, 1.7), B, { tone: 1.2 }).paint(limb(42, 89, 1.6, 54, 89, 1.6), B, { tone: 1.2 }).paint(limb(40, 95, 1.6, 56, 95, 1.6), B, { tone: 1.1 });
const saltire = (p) => p.paint(limb(24, 80, 2.4, 72, 104, 2.4), R, { tone: 1 }).paint(limb(72, 80, 2.4, 24, 104, 2.4), R, { tone: 1 });
const redcross = (p) => p.paint(limb(48, 82, 2.4, 48, 104, 2.4), W, { tone: 1.1 }).paint(limb(34, 92, 2.4, 62, 92, 2.4), W, { tone: 1.1 });
const plain = (cloth) => (p) => p.paint(curve([[8, 104], [14, 84], [32, 74], [64, 74], [82, 84], [88, 104]]), cloth, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.7 : 0.1) });
const stout = (wear) => (p, team) => { p.paint(ellipse(48, 104, 47, 29), U, { tone: 0.2 }); wear(p, team); };
const swaddle = (p) => p.paint(curve([[14, 104], [20, 84], [34, 76], [62, 76], [76, 84], [82, 104]]), W, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.5) % 8 === 0 ? -0.9 : 0.2) });
const chainG = (p) => { for (let i = 0; i <= 10; i += 1) { const t = i / 5 - 1; p.paint(ellipse(48 + t * 19, 97 - t * t * 15, 1.9, 1.7), B, { tone: 1.2 }); } };
const pearlsH = (p) => { for (const [n, w, y] of [[8, 12, 82], [10, 17, 90]]) for (let i = 0; i <= n; i += 1) { const t = (i / n) * 2 - 1; p.paint(ellipse(48 + t * w, y - t * t * 7, 1.7, 1.7), W, { tone: 1.4 }); } };
const earring = (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 23, 57, 1.8, 2.6), W, { tone: 1.4 }); };

// ---- 손에 든 것
const ironArm = (p) => { p.paint(limb(84, 104, 6, 86, 78, 5), I, { tone: 0.8 }).paint(ellipse(86, 77, 6, 4.6), E, { tone: 1 }).paint(limb(87, 74, 2, 92, 58, 2), I, { tone: 1 }).paint(curve([[89, 60], [92, 48], [99, 47], [100, 53], [95, 54], [95, 62]]), I, { tone: 1.2 }); };
const ladle = (p) => p.paint(limb(82, 100, 1.8, 87, 40, 1.8), L, { tone: 0.8 }).paint(ellipse(87, 36, 9, 7, -10), I, { tone: 0.6 }).paint(ellipse(87, 34, 6.4, 3.8, -10), D, { tone: 0.8 });
const ledger = (p) => { p.paint(shape([[66, 78], [93, 74], [96, 98], [69, 102]], { round: 0.1 }), L, { tone: 0.5 }).paint(shape([[69, 80], [91, 77], [93, 96], [71, 99]], { round: 0.1 }), C, { tone: 0.8 }); for (let i = 0; i < 4; i += 1) p.line(I, 1, 72, 84 + i * 4, 84, 82.4 + i * 4, 0.8).line(R, 2, 86, 82 + i * 4, 90, 81.5 + i * 4, 0.8); };
const loaf = (p) => { p.paint(ellipse(78, 90, 17, 10, -8), D, { tone: 0.6 }); for (const x of [70, 78, 86]) p.line(L, 2, x - 3, 85, x + 3, 95, 1.4); };
const sickle = (p) => p.paint(limb(82, 104, 2.2, 84, 72, 2.2), L, { tone: 0.7 }).paint(curve([[82, 72], [96, 60], [96, 40], [82, 28], [92, 42], [90, 58], [79, 68]]), E, { tone: 1 });
const poem = (p) => { p.paint(shape([[70, 70], [90, 66], [94, 94], [74, 98]], { round: 0.1 }), C, { tone: 0.9 }); for (let i = 0; i < 5; i += 1) p.line(I, 1, 75 + i * 0.4, 74 + i * 4.4, 84 + (i % 2) * 4, 72.4 + i * 4.4, 0.8); };
const pikeH = (p) => p.paint(limb(88, -4, 1.7, 82, 104, 2), L, { tone: 0.6 }).paint(shape([[88, -20], [91, -3], [85, -3]], { round: 0.3 }), E, { tone: 1 });
const lanceH = (p) => p.paint(limb(91, -6, 2, 80, 104, 2.4), L, { tone: 0.6 }).paint(shape([[93, -22], [96, -6], [90, -4]], { round: 0.3 }), E, { tone: 1 }).paint(shape([[90, -2], [99, 3], [90, 14]], { round: 0.2 }), R, { tone: 0.8 });
const rodH = (p) => p.paint(limb(88, 8, 1.8, 81, 104, 1.8), L, { tone: 0.7 }).paint(curve([[83, 14], [84, 2], [94, 2], [95, 14]]), D, { tone: 0.6 });
const flag = (cloth, mark) => (p) => { p.paint(limb(86, -2, 1.7, 82, 104, 1.7), L, { tone: 0.6 }).paint(shape([[86, 0], [100, 3], [100, 38], [84, 34]], { round: 0.1 }), cloth, { tone: 0.6 }); p.paint(limb(93, 8, 1.4, 92, 30, 1.4), mark, { tone: 1.2 }).paint(limb(88, 18, 1.4, 99, 20, 1.4), mark, { tone: 1.2 }); };
const bell = (p) => p.paint(curve([[74, 94], [77, 80], [79, 68], [89, 68], [91, 80], [96, 94]]), B, { tone: 0.7 }).paint(ellipse(85, 96, 4, 3.4), B, { tone: 1.1 }).paint(limb(84, 66, 2, 84, 60, 2), L, { tone: 0.6 });
const keys = (p) => { p.paint(ellipse(84, 62, 6, 6), I, { tone: 0.8 }).paint(ellipse(84, 62, 3, 3), K, { tone: 0 }); for (const [x, y] of [[78, 90], [86, 94]]) p.paint(limb(84, 66, 1.4, x, y, 1.6), I, { tone: 0.9 }).paint(limb(x, y, 1.4, x + 6, y - 1, 1.4), I, { tone: 1 }); };
const marotte = (p) => { p.paint(limb(86, 46, 1.8, 80, 104, 1.8), L, { tone: 0.8 }).paint(ellipse(87, 38, 7, 8), F, { tone: 0.6 }).paint(curve([[79, 36], [82, 24], [87, 29], [93, 23], [95, 36], [87, 32]]), R, { tone: 0.8 }); p.dot(K, 0, 84, 38, 1.6, 2).dot(K, 0, 89, 38, 1.6, 2).line(R, 1, 85, 43, 90, 43, 1); };
const nuts = (p) => { p.paint(curve([[68, 100], [66, 84], [76, 74], [88, 74], [98, 86], [97, 101]]), C, { tone: 0.2 }); for (const [x, y] of [[74, 74], [80, 70], [86, 73], [79, 77], [92, 78]]) p.paint(ellipse(x, y, 4, 3.6), L, { tone: 0.9 }).line(L, 0, x - 2, y, x + 2, y, 0.7); };
const shirt = (p) => { p.paint(shape([[64, 80], [74, 74], [80, 79], [87, 73], [98, 78], [94, 86], [91, 84], [92, 102], [70, 103], [71, 86], [68, 88]], { round: 0.1 }), W, { tone: 0.8 }); for (const [x, y] of [[77, 90], [86, 96]]) p.paint(ellipse(x, y, 2.2, 3), O, { tone: 0.2 }); };
const cat = (p) => { p.paint(curve([[68, 102], [70, 86], [80, 80], [92, 86], [96, 102]]), K, { tone: 0.6 }).paint(ellipse(80, 78, 8, 7), K, { tone: 0.8 }).paint(shape([[73, 74], [73, 65], [79, 72]], { round: 0.1 }), K, { tone: 0.6 }).paint(shape([[82, 72], [87, 65], [88, 74]], { round: 0.1 }), K, { tone: 0.6 }); for (const x of [76, 82]) p.dot(Y, 3, x, 77, 2.4, 2); };
const baby = (p) => { p.paint(ellipse(74, 90, 17, 10, -24), W, { tone: 0.6 }).paint(ellipse(84, 81, 7, 7), F, { tone: 0.7 }); p.dot(K, 0, 82, 81, 1.4, 1.4).dot(K, 0, 86, 80, 1.4, 1.4); };
const clove = (p) => { p.paint(limb(86, 98, 3.6, 86, 84, 3.4), T, { tone: 0.7 }).paint(curve([[80, 82], [79, 72], [86, 62], [93, 71], [92, 82], [86, 85]]), W, { tone: 0.8 }); for (const x of [83, 89]) p.line(V, 1, x, 80, 86, 66, 0.9); };
const crosier = (p) => p.paint(limb(82, 104, 2, 86, 30, 2), B, { tone: 0.8 }).paint(curve([[84, 32], [83, 16], [92, 8], [100, 16], [96, 27], [89, 25], [94, 19], [91, 15], [88, 20], [88, 32]]), B, { tone: 1.1 });
const compass = (p) => p.paint(limb(84, 50, 1.6, 74, 92, 1.4), B, { tone: 1 }).paint(limb(84, 50, 1.6, 93, 92, 1.4), B, { tone: 0.8 }).paint(ellipse(84, 49, 3.6, 3.6), B, { tone: 1.2 });
const fan = (p) => { for (let i = 0; i < 7; i += 1) p.paint(limb(82, 100, 1.4, 66 + i * 5, 68 + Math.abs(i - 3) * 3, 3.4), i % 2 ? R : W, { tone: 0.8 }); };
const bucket = (p) => p.paint(shape([[70, 78], [98, 78], [94, 102], [74, 102]], { round: 0.1 }), L, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0.2) }).paint(limb(71, 85, 1.2, 97, 85, 1.2), I, { tone: 0.8 }).paint(ellipse(84, 78, 14, 4), Q, { tone: 0.7 });

// 앙리는 젊을 때 갈색 머리에 솜털 수염, 서른 무렵부터는 일찍 센 수염으로 그린다
const youth = person({ skin: T, frame: [20, 74, 10], brow: 0.4, open: 6, thick: 2.6, mouth: 'smile', nose: 16, hair: L, lip: 3, under: rapier, wear: worn, hat: panache(L) });
const king = person({ skin: T, frame: [20, 77, 10], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 18, beard: 5, hair: V, lip: 8, under: rapier, wear: worn, hat: panache(V), over: wrinkles });

export const HENRIIV = {
  // ---- 앙리와 그의 사람들
  henriIV: (p, team) => (p.age === 'young' ? youth : king)(p, team),
  nassauH4: person({ skin: F, frame: [21, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 14, beard: 6, hair: G, lip: 5, under: lanceH, wear: steel(E, INK.tribe), hat: burgonet(E, INK.tribe) }),
  condeH4: person({ skin: F, frame: [18, 74, 8], brow: 1.6, open: 4, thick: 3, mouth: 'frown', nose: 16, beard: 1, hair: H, lip: 4, under: rapier, wear: both(cuirass(K, W, false), ruffle), hat: toque(K, W, H) }),
  colignyH4: person({ skin: F, frame: [20, 77, 10], brow: 0.4, open: 3, thick: 3, nose: 16, beard: 14, lip: 6, under: book, wear: both(doublet(K), chainG), hat: flatcap(K, null, V), ...white }),
  vivansH4: person({ skin: T, frame: [23, 73, 15], brow: 1.4, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 3, hair: K, lip: 8, under: musket, wear: buff(W, false, L), hat: beret(R, null, K) }),
  janotH4: person({ skin: T, frame: [24, 71, 16], brow: -0.8, open: 6, thick: 3, mouth: 'smile', nose: 9, hair: G, under: ladle, wear: peasant(C, O), hat: potHat, over: (p) => { for (const [x, y] of [[36, 53], [40, 56], [58, 53], [62, 56]]) p.dot(L, 2, x, y, 1.4, 1.4); } }),
  beauvoirH4: person({ skin: F, frame: [17, 76, 7], brow: -1, open: 3, thick: 2, mouth: 'frown', nose: 16, beard: 9, lip: 3, under: book, wear: doublet(O), hat: bald(W), ...white }),
  batzH4: person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 15, beard: 5, hair: H, lip: 7, under: sickle, wear: cuirass(I, W, false), hat: morion(I, W) }),
  roquelaureH4: person({ skin: T, frame: [24, 74, 16], brow: 0, open: 5, thick: 4, mouth: 'smile', nose: 13, chin: 7, hair: L, lip: 9, under: rapier, wear: both(slashed(R, W), sash(W)), hat: cavalier(L, R, L, { long: false }) }),
  rosnyH4: person({ skin: F, frame: [23, 77, 14], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 14, beard: 13, hair: L, lip: 5, under: ledger, wear: both(doublet(K, B), sash(W, true)), hat: bald(L) }),
  mornayH4: person({ skin: F, frame: [18, 76, 8], brow: -0.4, open: 4, thick: 2, nose: 15, beard: 12, hair: V, lip: 4, under: quill, wear: both(habit(K), ruffle), hat: skullcap(K) }),
  aubigneH4: person({ skin: T, frame: [20, 74, 10], brow: 2.2, open: 5, thick: 4, mouth: 'shout', nose: 15, chin: 9, hair: K, lip: 6, under: poem, wear: steel(I, W), hat: hairs(K) }),
  lanoueH4: person({ skin: T, frame: [22, 76, 12], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 10, hair: V, lip: 6, under: ironArm, wear: cuirass(E, W, false), hat: hairs(V), over: wrinkles }),
  turenneH4: person({ skin: F, frame: [20, 74, 11], brow: 1.2, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 4, hair: H, lip: 4, under: baton, wear: both(slashed(M, Y), ruffle), hat: toque(M, Y, H) }),
  latremH4: person({ skin: F, frame: [21, 72, 12], brow: 1.8, open: 6, thick: 3, mouth: 'shout', nose: 12, chin: 3, hair: Y, lip: 4, under: lanceH, wear: steel(E, W), hat: burgonet(E, Y) }),
  montgomH4: person({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 7, hair: G, lip: 7, under: sword, wear: buff(W, false, D), hat: morion(K, G), over: scarred(56, 53) }),
  soissonsH4: person({ skin: F, frame: [19, 73, 9], brow: -0.4, open: 3, thick: 2, mouth: 'frown', nose: 16, chin: 2, hair: L, lip: 4, under: rapier, wear: both(slashed(J, W), ruffle, chainG), hat: beret(W, J, L) }),
  chatillonH4: person({ skin: F, frame: [20, 74, 10], brow: -0.6, open: 5, thick: 2, nose: 15, beard: 2, hair: G, lip: 4, under: compass, wear: steel(K, W), hat: flowing2(G) }),
  bironH4: person({ skin: T, frame: [23, 75, 14], brow: 2.4, open: 3, thick: 5, mouth: 'frown', nose: 15, beard: 8, lip: 9, under: baton, wear: both(cuirass(I, W, false), chainG), hat: hairs(W), hair: W, over: both(wrinkles, scarred(34, 52)) }),
  galatiH4: person({ skin: T, frame: [25, 76, 17], brow: 0.6, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 18, hair: L, lip: 8, under: pikeH, wear: cuirass(I, R, true), hat: beret(R, W, L, K) }),
  daumontH4: person({ skin: F, frame: [21, 76, 11], brow: 0.8, open: 3, thick: 4, nose: 16, beard: 16, lip: 7, under: sword, wear: steel(E, Q), hat: burgonet(E, Q), ...white }),
  chicotH4: person({ skin: T, frame: [21, 73, 11], brow: -0.2, open: 6, thick: 3, mouth: 'smile', nose: 17, chin: 4, hair: K, lip: 3, under: marotte, wear: both(peasant(A, R), (p) => { for (const x of [32, 48, 64]) p.paint(ellipse(x, 84 + (x === 48 ? 4 : 0), 2.6, 2.6), B, { tone: 1.2 }); }), hat: motley }),
  baronH4: person({ skin: T, frame: [22, 73, 13], brow: 2.4, open: 5, thick: 4, mouth: 'shout', nose: 14, chin: 5, hair: K, lip: 8, under: sword, wear: steel(K, R), hat: hairs(K), over: scarred(35, 40) }),
  givryH4: person({ skin: F, frame: [19, 72, 9], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 13, chin: 1, hair: Y, lip: 5, under: pistol, wear: buff(W), hat: cavalier(Q, W, Y) }),
  cureeH4: person({ skin: T, frame: [20, 73, 11], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 2, hair: L, lip: 6, under: trumpet, wear: buff(R, false), hat: lobster(I, R) }),
  crillonH4: person({ skin: T, frame: [23, 75, 14], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 16, beard: 6, hair: V, lip: 10, under: rapier, wear: both(cuirass(I, null, false), (p) => p.paint(curve([[22, 80], [36, 76], [76, 92], [80, 104], [50, 104]]), W, { tone: 0.5 })), hat: hairs(V), over: scarred(60, 55) }),
  arambureH4: person({ skin: N, frame: [21, 74, 12], brow: 1.2, open: 5, thick: 4, mouth: 'smile', nose: 14, beard: 4, hair: K, lip: 7, under: lanceH, wear: buff(A, false, X), hat: beret(K, R, K), over: patch }),
  vitryH4: person({ skin: F, frame: [21, 75, 12], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 14, chin: 8, hair: H, lip: 6, under: mace, wear: steel(E, B), hat: toque(L, R, H) }),

  // ---- 국왕군과 남쪽 도시
  cosseH4: person({ skin: F, frame: [25, 76, 17], brow: -0.4, open: 2, thick: 3, mouth: 'frown', nose: 15, beard: 9, lip: 7, under: baton, wear: both(cuirass(E, J, false), chainG), hat: flatcap(J, W, V), ...grey }),
  reiterH4: person({ skin: T, frame: [24, 75, 15], brow: 2, open: 4, thick: 5, mouth: 'frown', nose: 12, beard: 12, hair: Y, lip: 9, under: pistol, wear: cuirass(K, null, true), hat: beavers(K, R, Y) }),
  redcapH4: person({ skin: T, frame: [22, 74, 14], brow: 2.4, open: 6, thick: 4, mouth: 'shout', nose: 13, beard: 5, hair: K, lip: 6, under: axe, wear: peasant(R, L), hat: cap(R, R) }),
  bellmanH4: person({ skin: N, frame: [18, 73, 9], brow: -0.6, open: 6, thick: 2, mouth: 'shout', nose: 15, hair: V, under: bell, wear: habit(O, L), hat: kerchief(O), over: wrinkles }),
  marmandeH4: person({ skin: F, frame: [21, 75, 12], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 7, hair: L, lip: 5, under: halberd, wear: both(cuirass(I, J, false), ruffle), hat: morion(I, J) }),
  gateGuardH4: person({ skin: T, frame: [23, 72, 15], brow: 1, open: 4, thick: 4, nose: 11, hair: H, lip: 7, under: keys, wear: buff(J, false, L), hat: kettles(I, J) }),
  vezinsH4: person({ skin: F, frame: [22, 76, 12], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 16, beard: 11, lip: 6, under: sword, wear: swaddle, hat: hairs(V), ...grey }),
  schoolH4: person({ skin: F, frame: [18, 74, 8], brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 14, chin: 6, hair: L, lip: 2, under: both(book, sword), wear: both(cuirass(I, null, false), (p) => p.paint(curve([[8, 104], [14, 84], [28, 76], [28, 104]]), K, { tone: 0.6 })), hat: flatcap(K, null, L) }),
  watchH4: person({ skin: T, frame: [22, 73, 13], brow: -0.6, open: 2, thick: 4, mouth: 'frown', nose: 12, beard: 4, hair: G, lip: 5, under: both(halberd), wear: fur(J, X), hat: cap(O, X) }),
  roussiereH4: person({ skin: T, frame: [21, 75, 12], brow: 0, open: 4, thick: 3, nose: 15, beard: 8, hair: H, lip: 6, under: rapier, wear: steel(I, J), hat: cavalier(J, W, H, { long: false }) }),
  suburbH4: person({ skin: T, frame: [24, 74, 16], brow: 0.8, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 6, hair: L, lip: 8, under: bucket, wear: peasant(J, L), hat: kettles(I, L) }),
  joyeuseH4: person({ skin: F, frame: [18, 71, 7], brow: 0.2, open: 5, thick: 1.6, mouth: 'smile', nose: 12, hair: Y, lip: 3, under: lanceH, wear: both(slashed(J, B, B), ruffle, pearlsH), hat: burgonet(B, W), over: earring }),
  lavardinH4: person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 3, thick: 4, nose: 14, beard: 9, hair: K, lip: 7, under: mace, wear: steel(K, J), hat: lobster(K, B, J), over: scarred(33, 50) }),
  montignyH4: person({ skin: F, frame: [21, 73, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 13, chin: 5, hair: G, lip: 5, under: flag(J, W), wear: steel(E, J), hat: burgonet(E, J) }),
  matignonH4: person({ skin: F, frame: [22, 77, 12], brow: -0.4, open: 3, thick: 3, nose: 15, beard: 15, lip: 5, under: baton, wear: ermine(J), hat: skullcap(J), ...white }),
  priorH4: person({ skin: T, frame: [23, 74, 14], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 13, chin: 6, hair: H, lip: 7, under: rapier, wear: both(cuirass(I, null, false), redcross), hat: hairs(H) }),
  cluseauH4: person({ skin: T, frame: [21, 74, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 6, hair: H, lip: 6, under: musket, wear: buff(J, false, O), hat: morion(I, K) }),
  tremblayeH4: person({ skin: F, frame: [19, 73, 9], brow: 1, open: 4, thick: 3, mouth: 'frown', nose: 14, chin: 7, hair: L, lip: 5, under: lanceH, wear: steel(I, A), hat: lobster(I, J, W) }),

  // ---- 가톨릭 동맹
  pontoiseH4: person({ skin: F, frame: [23, 74, 14], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 13, beard: 5, hair: H, lip: 6, under: halberd, wear: both(cuirass(I, U, true)), hat: morion(I, U) }),
  churchH4: person({ skin: T, frame: [20, 75, 11], brow: 0.8, open: 4, thick: 3, nose: 15, beard: 10, hair: K, lip: 5, under: spear, wear: both(buff(null, false, K), lorraine), hat: beavers(K, U, K) }),
  mayenneH4: person({ skin: F, frame: [29, 79, 21], brow: 0, open: 3, thick: 3, nose: 13, beard: 5, hair: H, lip: 6, under: baton, wear: stout(both(cuirass(E, U, true), lorraine)), hat: flatcap(U, B, H), over: (p, team, skin) => p.line(skin, 1, 36, 74, 60, 74) }),
  sagonneH4: person({ skin: T, frame: [20, 73, 11], brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 13, chin: 4, hair: L, lip: 6, under: pistol, wear: steel(I, U), hat: lobster(I, U, U) }),
  lansquenetH4: person({ skin: T, frame: [25, 75, 16], brow: 0.2, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 13, hair: G, lip: 11, under: halberd, wear: slashed(Y, R), hat: beret(U, Y, G, R) }),
  militiaH4: person({ skin: F, frame: [25, 73, 17], brow: -0.4, open: 5, thick: 3, mouth: 'frown', nose: 11, beard: 2, hair: L, lip: 5, under: spear, wear: both(peasant(U, C)), hat: kettles(I, C) }),
  nesleH4: person({ skin: F, frame: [21, 72, 12], brow: -1, open: 6, thick: 2, mouth: 'shout', nose: 12, hair: G, lip: 4, under: keys, wear: both(cuirass(I, null, false), lorraine), hat: burgonet(I, G) }),
  aumaleH4: person({ skin: F, frame: [20, 75, 10], brow: 1.8, open: 4, thick: 3, mouth: 'frown', nose: 15, chin: 9, hair: Y, lip: 6, under: sword, wear: both(steel(E, U)), hat: burgonet(E, U) }),
  egmontH4: person({ skin: F, frame: [21, 74, 11], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 14, beard: 3, hair: L, lip: 7, under: lanceH, wear: both(cuirass(E, R, true), chainG), hat: burgonet(B, R) }),
  nemoursH4: person({ skin: F, frame: [18, 72, 8], brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 13, hair: H, lip: 3, under: rapier, wear: both(slashed(U, W, W), ruffle), hat: toque(U, W, H) }),
  parmaH4: person({ skin: N, frame: [18, 77, 8], brow: 0.6, open: 3, thick: 3, nose: 17, beard: 9, hair: K, lip: 5, under: baton, wear: both(cuirass(K, Z, true), chainG), hat: hairs(K), over: wrinkles }),
  bastaH4: person({ skin: N, frame: [19, 75, 10], brow: 2.2, open: 3, thick: 4, mouth: 'frown', nose: 17, chin: 7, hair: K, lip: 9, under: lanceH, wear: both(cuirass(I, null, false), saltire), hat: burgonet(K, Z) }),
  bourdaisH4: person({ skin: F, frame: [23, 75, 13], brow: -0.4, open: 4, thick: 3, mouth: 'shout', nose: 14, beard: 8, hair: V, lip: 5, under: poem, wear: both(cuirass(E, U, true)), hat: hairs(V) }),
  pilgrimH4: person({ skin: T, frame: [21, 72, 12], brow: -0.8, open: 6, thick: 3, mouth: 'smile', nose: 12, beard: 4, hair: L, under: both(axe), wear: both(peasant(W, W), (p) => p.paint(ellipse(48, 94, 6, 8), Q, { tone: 0.9 }).paint(ellipse(48, 90, 2.4, 2.6), F, { tone: 0.8 })), hat: kerchief(W) }),
  tavannesH4: person({ skin: F, frame: [21, 76, 11], brow: 0.4, open: 5, thick: 4, nose: 14, chin: 10, hair: H, lip: 7, under: musket, wear: steel(K, U), hat: cavalier(K, U, H) }),
  rieuxH4: person({ skin: T, frame: [24, 74, 15], brow: 1.6, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 8, hair: K, lip: 8, under: axe, wear: buff(U, false, L), hat: morion(I, L), over: scarred(57, 40) }),
  villarsH4: person({ skin: N, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 15, beard: 3, hair: K, lip: 8, under: rapier, wear: both(slashed(K, B, B), ruffle), hat: cavalier(U, B, K) }),
  fortCatH4: person({ skin: F, frame: [22, 74, 13], brow: 0.4, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 10, hair: G, lip: 7, under: rodH, wear: fur(U, W), hat: cap(U, W) }),
  guiseH4: person({ skin: F, frame: [19, 71, 8], brow: 1, open: 5, thick: 2, mouth: 'smile', nose: 11, hair: Y, lip: 2, under: flag(U, B), wear: both(steel(E, U), lorraine), hat: burgonet(E, W) }),
  chalignyH4: person({ skin: F, frame: [19, 74, 9], brow: 2, open: 4, thick: 2, mouth: 'frown', nose: 15, chin: 3, hair: L, lip: 4, under: sword, wear: both(slashed(R, U), ruffle, lorraine), hat: beret(R, B, L) }),
  woodH4: person({ skin: T, frame: [22, 74, 13], brow: 0, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 11, hair: G, lip: 6, under: musket, wear: buff(null, false, A), hat: beavers(A, L, G) }),
  epernayH4: person({ skin: F, frame: [20, 76, 11], brow: 1, open: 4, thick: 3, mouth: 'frown', nose: 15, beard: 7, hair: L, lip: 4, under: halberd, wear: both(cuirass(E, U, true)), hat: burgonet(I, L) }),
  reliefH4: person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 6, thick: 3, mouth: 'shout', nose: 13, chin: 5, hair: Y, lip: 7, under: trumpet, wear: both(cuirass(I, null, false), saltire), hat: lobster(I, R, R) }),
  dreuxH4: person({ skin: T, frame: [23, 73, 14], brow: 1.2, open: 4, thick: 4, nose: 12, beard: 5, hair: H, lip: 6, under: spear, wear: both(buff(U, false, O)), hat: kettles(I, U) }),
  greyTowerH4: person({ skin: F, frame: [24, 77, 15], brow: 0.2, open: 4, thick: 5, mouth: 'smile', nose: 14, beard: 17, lip: 9, under: mace, wear: cuirass(I, O, false), hat: morion(I, O), ...grey }),
  dubourgH4: person({ skin: F, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, nose: 14, beard: 6, hair: V, lip: 6, under: sword, wear: steel(I, U), hat: flatcap(K, W, V), over: wrinkles }),
  someriveH4: person({ skin: F, frame: [21, 70, 12], brow: -0.8, open: 6, thick: 2, mouth: 'frown', nose: 10, hair: H, under: rapier, wear: both(slashed(U, W), ruffle), hat: bowls(H) }),
  woodsH4: person({ skin: N, frame: [20, 74, 11], brow: 1.8, open: 6, thick: 4, mouth: 'frown', nose: 14, beard: 8, hair: K, lip: 6, under: musket, wear: buff(Z, false, A), hat: morion(I, A) }),

  // ---- 에스파냐와 사부아
  velascoH4: person({ skin: N, frame: [19, 77, 9], brow: -0.6, open: 5, thick: 3, mouth: 'frown', nose: 16, chin: 9, hair: V, lip: 5, under: baton, wear: both(cuirass(K, R, true), chainG), hat: toque(K, null, V), over: wrinkles }),
  ligueHorseH4: person({ skin: T, frame: [23, 75, 14], brow: 2.2, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 7, hair: G, lip: 8, under: sword, wear: both(cuirass(I, U, false), lorraine), hat: lobster(I, B, G) }),
  tercioHorseH4: person({ skin: N, frame: [21, 75, 11], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 15, chin: 8, hair: K, lip: 8, under: pistol, wear: both(cuirass(E, null, true), saltire), hat: burgonet(E, Z) }),
  osorioH4: person({ skin: N, frame: [20, 76, 10], brow: 1, open: 3, thick: 3, nose: 16, beard: 11, hair: V, lip: 6, under: halberd, wear: both(cuirass(I, Z, true)), hat: morion(I, Z), over: wrinkles }),
  colasH4: person({ skin: F, frame: [24, 75, 15], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 6, hair: G, lip: 7, under: keys, wear: ermine(Z), hat: toque(Z, W, G) }),
  albertH4: person({ skin: F, frame: [18, 78, 8], brow: -0.2, open: 4, thick: 2, nose: 15, chin: 4, hair: Y, lip: 4, under: baton, wear: both(cuirass(E, R, true), chainG), hat: hairs(Y) }),
  mansfeldH4: person({ skin: F, frame: [21, 78, 10], brow: -0.8, open: 2, thick: 4, nose: 16, beard: 22, lip: 9, under: sword, wear: steel(K, R), hat: skullcap(K), ...white }),
  amiensH4: person({ skin: N, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 5, hair: K, lip: 7, under: rapier, wear: both(cuirass(I, null, true), saltire), hat: beavers(K, Z, K) }),
  savoyGuardH4: person({ skin: T, frame: [23, 76, 14], brow: 0.6, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 12, hair: L, lip: 7, under: halberd, wear: both(cuirass(I, Q2, false), redcross), hat: burgonet(I, Q2) }),
  savoyGunH4: person({ skin: T, frame: [22, 73, 13], brow: -0.4, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 3, hair: K, lip: 9, under: rodH, wear: buff(Q2, false, X), hat: cavalier(X, Q2, K, { long: false, band: Q2 }) }),

  // ---- 이야기에서 만나는 사람들
  albretH4: person({ skin: T, frame: [22, 76, 12], brow: 0, open: 5, thick: 4, mouth: 'smile', nose: 18, beard: 18, lip: 9, under: clove, wear: ermine(R), hat: beret(K, W, W), ...white }),
  nurseH4: person({ skin: T, frame: [22, 72, 13], brow: -0.8, open: 4, thick: 2.4, mouth: 'frown', nose: 11, lash: true, under: baby, wear: bodice(O, C), hat: kerchief(C, L) }),
  margotH4: person({ skin: F, frame: [20, 72, 9], brow: 0.4, open: 5, thick: 1.6, mouth: 'smile', nose: 11, lash: true, under: fan, wear: both(bodice(R, W), ruffle, pearlsH), hat: heart(K), over: earring }),
  catherineH4: person({ skin: F, frame: [24, 75, 15], brow: 0.8, open: 4, thick: 2, mouth: 'frown', nose: 14, lash: true, under: book, wear: both(bodice(K, K), ruffle), hat: widow, over: wrinkles }),
  henri3H4: person({ skin: F, frame: [17, 74, 6], brow: -0.4, open: 4, thick: 1.6, nose: 16, chin: 2, hair: H, lip: 3, under: baton, wear: both(slashed(K, W), ruffle, (p) => p.paint(limb(40, 94, 2, 56, 94, 2), Q, { tone: 1 }).paint(limb(48, 88, 2, 48, 102, 2), Q, { tone: 1 })), hat: toque(K, W, H), over: earring }),
  montaigneH4: person({ skin: F, frame: [21, 75, 11], brow: -0.6, open: 4, thick: 2, mouth: 'smile', nose: 15, chin: 5, hair: L, lip: 7, under: cat, wear: both(doublet(K), ruffle, chainG), hat: bald(L), over: wrinkles }),
  bakerH4: person({ skin: T, frame: [24, 73, 15], brow: 0.4, open: 5, thick: 2.6, mouth: 'smile', nose: 10, lash: true, under: loaf, wear: bodice(Q, W), hat: kerchief(W, G) }),
  schombergH4: person({ skin: F, frame: [22, 76, 13], brow: -0.8, open: 4, thick: 3, nose: 14, beard: 14, hair: Y, lip: 8, under: sword, wear: steel(K, W), hat: burgonet(K, W) }),
  grannyH4: person({ skin: T, frame: [18, 74, 8], brow: -0.2, open: 3, thick: 2, mouth: 'frown', nose: 15, lash: true, under: (p) => p.paint(limb(88, 24, 2.2, 82, 104, 2.4), L, { tone: 0.8 }).paint(curve([[84, 28], [84, 16], [94, 12], [99, 20], [94, 20], [90, 27]]), L, { tone: 1 }), wear: bodice(L, O), hat: kerchief(O, V), over: both(wrinkles, (p, team, skin) => { p.line(skin, 1, 38, 66, 41, 70).line(skin, 1, 58, 66, 55, 70); }) }),
  bourgesH4: person({ skin: F, frame: [22, 77, 12], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 20, lip: 6, under: crosier, wear: both(habit(W), sash(B), chainG), hat: (p) => mitre(p, W), ...white }),
  brissacH4: person({ skin: F, frame: [22, 74, 12], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 15, chin: 7, hair: V, lip: 6, under: keys, wear: both(doublet(U, B), sash(W)), hat: beavers(U, W, V) }),
  valetH4: person({ skin: F, frame: [18, 72, 8], brow: -1, open: 5, thick: 2, nose: 13, hair: L, under: shirt, wear: both(plain(Q), lace), hat: bowls(L) }),
  portoH4: person({ skin: N, frame: [24, 69, 16], brow: 1.6, open: 5, thick: 4, mouth: 'smile', nose: 12, chin: 3, hair: K, lip: 6, under: nuts, wear: peasant(L, O), hat: beavers(L, null, K) }),
  clerkH4: person({ skin: F, frame: [17, 74, 7], brow: -0.8, open: 3, thick: 2, mouth: 'frown', nose: 16, chin: 3, hair: V, under: quill, wear: both(plain(K), ruffle), hat: skullcap(O), over: both(wrinkles, (p) => { for (const x of [39, 57]) p.paint(ellipse(x, 46, 6.6, 5.8), B, { tone: 0.8 }).paint(ellipse(x, 46, 5, 4.4), F, { tone: 1 }).dot(K, 0, x - 1, 45, 3, 3); }) }),
};
