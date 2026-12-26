import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { both, jar, lamellae } from './portraits-belisarius.js';
import { homespun, stick, wavy } from './portraits-cyrus.js';
import { person } from './portraits-goryeo.js';
import { cup } from './portraits-hanxin.js';
import { scales } from './portrait-parts.js';
import { bow, scarred, spear, veils, wrinkles } from './portraits-saladin.js';
import { round, scroll } from './portraits-tang.js';

// 자야바르만 7세 편의 인물. 얼굴 생김은 모두 게임용 각색이다.
// 틀어 올린 작은 상투와 내리뜬 눈의 웃음은 임금의 모습으로 보는 돌사람에서, 층층이 솟은 금관과 밧줄 갑옷, 참파의 꽃 모양 투구는 바이욘의 돋을새김에서 따왔다.
// 옛 크메르 사람은 남녀 모두 윗몸을 드러냈다고 『진랍풍토기』에 있으나, 여자는 모두 어깨까지 천을 두르게 그렸다.

const wide = [[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]];
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const folds = (x, y) => (mod(y + x * 0.4, 7) === 0 ? -1.2 : 0.2);
const crop = (x, y) => (mod(x, 3) + mod(y, 3) === 0 ? 1.3 : -0.2);
const petal = (x, y) => (mod(x - y * 0.2, 5) < 1 ? -1.4 : 0.4);
const rings = (x) => (mod(x, 4) === 0 ? -1.4 : 0.3);
const roped = (x, y) => (mod(x + y, 5) < 1.2 ? -1.5 : 0.4);
const weave = (x, y) => (mod(x, 4) === 0 || mod(y, 4) === 0 ? -0.9 : 0.4);
const flowers = (x, y) => {
  const [a, b] = [((x + mod(y / 11, 2) * 5.5) % 11) - 5.5, ((y + 66) % 11) - 5.5];
  const r = Math.hypot(a, b);
  return r < 1.2 ? -1.4 : r < 3.8 && Math.cos(Math.atan2(b, a) * 4) > -0.1 ? 1.8 : 0;
};
const [T, U, M, W, G, R, B, Y, H] = [INK.tan, INK.umber, INK.mahogany, INK.snow, INK.bronze, INK.rome, INK.water, INK.yellow, INK.hair];

// ---- 옷

export const chest = (skin = T) => (p) => p.paint(curve(wide), skin, { tone: 0.2, contrast: 2 }).line(skin, 1, 34, 89, 45, 92).line(skin, 1, 62, 89, 51, 92);
// 넓은 금목걸이
export const collar = (gem = R, rows = 1) => (p) => {
  p.paint(curve([[28, 74], [48, 84], [68, 74], [74, 79], [62, 92], [48, 97], [34, 92], [22, 79]]), G, { tone: 0.7, detail: rings });
  for (let r = 0; r < rows; r += 1) for (let k = -3; k <= 3; k += 1) p.paint(ellipse(48 + k * 6, 91 - Math.abs(k) * 2.6 + r * 6, 2.4, 3), k % 2 ? G : gem, { tone: 1.1 });
};
// 엇갈려 감은 밧줄 갑옷
const ropes = (skin = T) => (p, team) => {
  chest(skin)(p);
  for (const [a, b] of [[[16, 78], [70, 104]], [[80, 78], [26, 104]], [[8, 90], [44, 106]], [[88, 90], [52, 106]]]) p.paint(limb(...a, 3, ...b, 3), INK.sand, { tone: 0.7, detail: roped });
  p.paint(ellipse(48, 93, 5, 4.6), team, { tone: 0.8 });
};
// 꽃무늬 짧은 윗옷
export const jacket = (cloth = null, trim = G) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: flowers });
  p.paint(curve([[34, 74], [48, 104], [62, 74], [67, 76], [54, 104], [42, 104], [29, 76]]), trim, { tone: 0.8, detail: rings });
};
// 어깨에 두른 천. 여자는 가슴까지 감는다.
export const draped = (cloth = null, trim = G, skin = T, whole = false) => (p, team) => {
  chest(skin)(p);
  if (whole) p.paint(curve([[8, 104], [14, 84], [34, 80], [48, 84], [62, 80], [82, 84], [88, 104]]), cloth ?? team, { tone: 0.5, detail: flowers });
  p.paint(curve([[56, 73], [76, 74], [93, 86], [96, 104], [18, 104], [36, 92]]), cloth ?? team, { tone: 0.2, detail: folds }).paint(limb(56, 75, 1.8, 20, 103, 1.8), trim, { tone: 0.9, detail: rings });
};
export const saffron = (p) => draped(INK.dawn, INK.jin)(p);
const cord = (p) => p.paint(limb(28, 75, 1.4, 68, 104, 1.4), W, { tone: 1.2 });

// ---- 머리와 관

export const close = (hair = H) => (p) => p.paint(curve([[24, 42], [23, 26], [33, 13], [48, 9], [63, 13], [73, 26], [72, 42], [67, 31], [57, 26], [39, 26], [29, 31]]), hair, { tone: 0.5, detail: crop });
export const topknot = (hair = H, ring = G, high = 0) => (p) => {
  p.paint(ellipse(48, 5 - high, 10, 9 + high * 0.6), hair, { tone: 0.8, detail: (x, y) => (mod(Math.hypot(x - 45, y), 4) === 0 ? -1.2 : 0.3) }).paint(limb(39, 11.6, 2.4, 57, 11.6, 2.4), ring, { tone: 1.1, detail: rings });
  p.paint(curve([[23, 44], [22, 27], [33, 14], [48, 10], [63, 14], [74, 27], [73, 44], [68, 32], [58, 26], [38, 26], [28, 32]]), hair, { tone: 0.5, detail: (x, y) => (mod(x + (x > 48 ? y : -y) * 0.5, 4) === 0 ? -1.1 : 0.3) });
};
export const sash = (band = null, tail = true) => (p, team) => {
  if (tail) p.paint(curve([[74, 32], [86, 36], [92, 50], [86, 52], [80, 43], [72, 39]]), band ?? team, { tone: 0.5, detail: folds });
  p.paint(curve([[22, 37], [34, 29], [48, 26], [62, 29], [74, 37], [74, 30], [62, 22], [48, 19], [34, 22], [22, 30]]), band ?? team, { tone: 0.8, detail: folds });
};
// 층층이 솟은 금관
export const mukuta = (gem = R, tiers = 3, metal = G) => (p) => {
  close()(p);
  for (let k = 0; k < tiers; k += 1) { const r = 17 - k * 5; p.paint(shape([[48 - r, 16 - k * 8], [48 - r + 3, 8 - k * 8], [48 + r - 3, 8 - k * 8], [48 + r, 16 - k * 8]], { round: 0.4 }), metal, { tone: 0.5 + k * 0.2, detail: petal }); }
  p.paint(curve([[21, 38], [22, 24], [28, 15], [33, 20], [39, 10], [44, 16], [48, 5], [52, 16], [57, 10], [63, 20], [68, 15], [74, 24], [75, 38], [62, 30], [48, 27], [34, 30]]), metal, { tone: 0.9, detail: petal });
  for (const [x, y] of [[31, 26], [48, 20], [65, 26]]) p.paint(ellipse(x, y, 3, 3.6), gem, { tone: 1.1 });
};
// 꽃잎을 세운 참파의 투구와 목덜미를 덮는 자락
const blossom = (metal = null, flap = INK.cream, gem = R, twice = false) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 26], [48 + side * 29, 32], [48 + side * 33, 70], [48 + side * 25, 76], [48 + side * 23, 52]]), flap, { tone: side < 0 ? 0.5 : 0, detail: weave });
  if (twice) for (const [dx, y, t] of [[-30, 6, -44], [-17, -1, -22], [17, -1, 22], [30, 6, 44]]) p.paint(ellipse(48 + dx, y, 6, 14, t), team, { tone: 0.8, detail: petal });
  for (const [dx, y, t] of [[-26, 17, -46], [-14, 9, -22], [14, 9, 22], [26, 17, 46], [0, 6, 0]]) p.paint(ellipse(48 + dx, y, 7.4, 13, t), metal ?? team, { tone: twice ? 1 : 0.7, detail: petal });
  p.paint(curve([[21, 40], [21, 25], [33, 16], [48, 14], [63, 16], [75, 25], [75, 40], [62, 31], [48, 28], [34, 31]]), metal ?? team, { tone: 0.4, detail: (x) => (mod(x, 9) === 0 ? -1 : 0.2) });
  p.paint(curve([[21, 40], [34, 31], [48, 28], [62, 31], [75, 40], [75, 35], [62, 26], [48, 23], [34, 26], [21, 35]]), metal ? G : W, { tone: 1, detail: rings });
  p.paint(ellipse(48, 21, 3.6, 4.4), gem, { tone: 1 });
};
// 참의 천모자
export const wrapped = (cloth = null, trim = G) => (p, team) => {
  p.paint(curve([[21, 39], [19, 21], [31, 7], [48, 3], [65, 7], [77, 21], [75, 39], [62, 30], [48, 27], [34, 30]]), cloth ?? team, { tone: 0.5, detail: (x, y) => (mod(y + x * 0.4, 6) === 0 ? -1.5 : 0.2) });
  p.paint(curve([[70, 30], [84, 34], [90, 52], [82, 56], [78, 42]]), cloth ?? team, { tone: 0.2, detail: folds }).paint(limb(22, 35, 2.2, 48, 25, 2.2), trim, { tone: 0.9 }).paint(limb(48, 25, 2.2, 74, 35, 2.2), trim, { tone: 0.8 });
};
// 여자들의 틀어 올린 머리에 꽂은 꽃
export const coiffed = (hair = H, bloom = W, crown = false) => (p) => {
  topknot(hair, G, crown ? 3 : 1)(p);
  if (crown) { p.paint(curve([[22, 36], [24, 24], [32, 18], [37, 22], [42, 14], [48, 20], [54, 14], [59, 22], [64, 18], [72, 24], [74, 36], [62, 28], [48, 25], [34, 28]]), G, { tone: 1, detail: petal }); p.paint(ellipse(48, 23, 2.8, 3), R, { tone: 1 }); }
  for (const [x, y] of crown ? [[34, 6], [62, 6]] : [[63, 12], [70, 18]]) for (let k = 0; k < 5; k += 1) p.paint(ellipse(x + Math.cos(k * 1.256) * 3.4, y + Math.sin(k * 1.256) * 3.4, 2.4, 2.4), bloom, { tone: 0.9 }).paint(ellipse(x, y, 1.6, 1.6), Y, { tone: 1 });
};
// 송과 원 사람의 두건과 갓
const futou = (p) => { for (const side of [-1, 1]) p.paint(limb(48 + side * 22, 26, 2, 48 + side * 47, 28, 2.4), INK.black, { tone: 0.8 }); p.paint(shape([[23, 34], [24, 14], [30, 4], [66, 4], [72, 14], [73, 34], [48, 27]], { round: 0.4 }), INK.black, { tone: 0.7 }).line(INK.black, 4, 28, 17, 68, 17, 1); };
const kerchief = (cloth) => (p) => { p.paint(ellipse(50, 5, 8, 7), H, { tone: 0.7 }).paint(curve([[22, 38], [21, 22], [33, 9], [48, 6], [63, 9], [75, 22], [74, 38], [62, 29], [48, 26], [34, 29]]), cloth, { tone: 0.5, detail: folds }).paint(limb(24, 32, 2, 72, 32, 2), cloth, { tone: 0.9 }); };
const yuanHat = (p) => { p.paint(ellipse(48, 24, 34, 9), INK.night, { tone: 0.6 }).paint(curve([[29, 22], [31, 8], [40, 0], [56, 0], [65, 8], [67, 22], [48, 26]]), INK.night, { tone: 0.9 }).paint(ellipse(48, -1, 4, 4), G, { tone: 1.2 }); for (const x of [23, 73]) for (let y = 34; y < 76; y += 6) p.paint(ellipse(x, y, 2, 2.4), y % 12 ? B : R, { tone: 1 }); };
export const straw = (p) => { close()(p); p.paint(shape([[8, 34], [48, -4], [88, 34], [66, 30], [48, 28], [30, 30]], { round: 0.3 }), INK.bamboo, { tone: 0.5, detail: (x, y) => (mod(Math.atan2(y + 6, x - 48) * 16, 3) === 0 ? -1.3 : 0.3) }); };

// 길게 늘어진 귓불과 귀걸이
export const lobes = (skin = T, gold = G) => (p) => { for (const side of [-1, 1]) { p.paint(limb(48 + side * 24, 48, 3.4, 48 + side * 24.6, 62, 2.6), skin, { tone: side < 0 ? 0.5 : 0 }); if (gold) p.paint(ellipse(48 + side * 24.6, 65, 3.8, 5), gold, { tone: 1.1 }); } };
const ash = (p) => { for (const y of [32, 35, 38]) p.paint(limb(40, y, 0.8, 56, y, 0.8), W, { tone: 0.9, edge: false }); };
const dotted = (ink = R) => (p) => p.paint(ellipse(48, 36, 1.8, 2.6), ink, { tone: 1, edge: false });
const tears = (p) => { for (const x of [36, 60]) p.line(B, 4, x, 50, x - 1, 60, 1.6); };

// ---- 등 뒤와 손에 든 것

// 부채처럼 펼친 일곱 머리의 뱀
const naga = (p) => {
  p.paint(curve([[14, 84], [2, 56], [2, 28], [18, 6], [48, -4], [78, 6], [94, 28], [94, 56], [82, 84]]), G, { tone: -0.4, detail: scales });
  for (const turn of [-78, 78, -52, 52, -26, 26, 0]) { const a = (turn * Math.PI) / 180; const [x, y] = [48 + Math.sin(a) * 43, 42 - Math.cos(a) * 41]; p.paint(ellipse(x, y, 9, 11.6, turn), G, { tone: 0.6 }).paint(ellipse(x, y + 1, 4.6, 6.4, turn), INK.khmer, { tone: 0.6 }); for (const d of [-4, 3]) p.dot(INK.black, -1, x + d, y - 4, 2, 2); }
};
export const parasol = (ink = null, x = 84) => (p, team) => {
  p.paint(limb(x, 16, 1.8, x, 104, 2), INK.bamboo, { tone: 0.6 });
  for (const [y, half] of [[36, 17], [22, 13], [10, 9]]) p.paint(curve([[x - half, y + 6], [x - half * 0.6, y - 2], [x, y - 5], [x + half * 0.6, y - 2], [x + half, y + 6], [x, y + 4]]), ink ?? team, { tone: 0.5, detail: petal }).paint(limb(x - half, y + 6, 1.4, x + half, y + 6, 1.4), G, { tone: 1 });
};
export const phkak = (p) => p.paint(limb(84, 104, 2.4, 84, 34, 2.4), INK.horse, { tone: 0.8 }).paint(curve([[82, 36], [80, 20], [68, 8], [70, 5], [84, 14], [88, 36]]), INK.horse, { tone: 0.9 }).paint(shape([[82, 40], [97, 26], [106, 36], [100, 58], [84, 54]], { round: 0.5 }), INK.steel, { tone: 0.8 }).paint(limb(80, 38, 2, 89, 38, 2), G, { tone: 1 }).paint(limb(80, 56, 2, 89, 56, 2), G, { tone: 1 });
export const roundShield = (p, team) => { p.paint(ellipse(86, 80, 19, 21), G, { tone: 0.4 }).paint(ellipse(86, 80, 15, 17), team, { tone: 0.5 }); for (let k = 0; k < 8; k += 1) p.paint(ellipse(86 + Math.cos(k * 0.785) * 9, 80 + Math.sin(k * 0.785) * 10, 3, 3), G, { tone: 0.9 }); p.paint(ellipse(86, 80, 5, 5.4), G, { tone: 1.2 }); };
export const longShield = (p, team) => p.paint(curve([[86, 34], [97, 50], [100, 76], [93, 100], [79, 100], [72, 76], [75, 50]]), INK.cream, { tone: 0.6 }).paint(curve([[86, 42], [93, 54], [96, 76], [90, 94], [82, 94], [76, 76], [79, 54]]), team, { tone: 0.5 }).paint(ellipse(86, 72, 6, 8), INK.cream, { tone: 0.8 }).paint(ellipse(86, 72, 3, 4), R, { tone: 0.9 });
export const leafBook = (p) => { for (let k = 0; k < 6; k += 1) p.paint(shape([[68, 76 + k * 4.4], [98, 71 + k * 4.4], [98, 74.6 + k * 4.4], [68, 79.6 + k * 4.4]], { round: 0 }), INK.bamboo, { tone: 0.6 + mod(k, 2) * 0.4, detail: (x) => (mod(x, 4) === 0 ? -1.2 : 0.2) }); for (const x of [76, 90]) p.line(R, 4, x, 74, x, 98, 1.4); };
export const ankus = (p) => p.paint(limb(84, 22, 2, 82, 104, 2.2), INK.horse, { tone: 0.8 }).paint(shape([[84, 0], [88, 13], [84, 25], [80, 13]], { round: 0.6 }), INK.steel, { tone: 0.8 }).paint(curve([[84, 19], [95, 16], [98, 27], [93, 35], [92, 26], [86, 26]]), INK.steel, { tone: 0.5 });
export const paddle = (p) => p.paint(limb(84, 38, 2.2, 78, 104, 2.4), INK.leather, { tone: 0.8 }).paint(curve([[79, 40], [78, 14], [85, 2], [93, 13], [91, 42]]), INK.leather, { tone: 1 });
const grapnel = (p) => { p.paint(curve([[80, 104], [76, 84], [88, 70], [84, 46], [88, 46], [92, 70], [81, 86], [85, 104]]), INK.sand, { tone: 0.6, detail: roped }); for (const side of [-1, 1]) p.paint(curve([[86, 46], [86 + side * 12, 40], [86 + side * 13, 24], [86 + side * 10, 24], [86 + side * 8, 35], [86, 38]]), INK.steel, { tone: 0.6 }); p.paint(limb(86, 48, 2.6, 86, 20, 2), INK.steel, { tone: 0.8 }); };
const conch = (p) => p.paint(curve([[70, 96], [74, 78], [86, 66], [97, 72], [97, 88], [86, 100]]), W, { tone: 0.7, detail: (x, y) => (mod(Math.hypot(x - 90, y - 82), 5) === 0 ? -1.2 : 0.3) }).paint(ellipse(88, 86, 5, 8, 30), INK.pink ?? INK.dawn, { tone: 0.6 });
const lamp = (p) => { p.paint(curve([[68, 84], [98, 84], [92, 96], [74, 96]]), INK.terracotta, { tone: 0.6 }).paint(curve([[80, 84], [77, 72], [83, 54], [90, 72], [87, 84]]), Y, { tone: 0.9 }).paint(curve([[82, 83], [81, 76], [84, 66], [87, 76], [86, 83]]), W, { tone: 1 }); };
const chisel = (p) => p.paint(limb(72, 102, 2.6, 82, 72, 2.2), INK.iron, { tone: 0.8 }).paint(limb(88, 100, 2, 91, 62, 2), INK.leather, { tone: 0.7 }).paint(shape([[80, 52], [100, 49], [101, 64], [81, 67]], { round: 0.4 }), INK.leather, { tone: 0.9 });
const adze = (p) => p.paint(limb(82, 104, 2.4, 88, 40, 2.4), INK.leather, { tone: 0.8 }).paint(shape([[88, 34], [70, 38], [66, 50], [76, 46], [89, 46]], { round: 0.4 }), INK.iron, { tone: 0.9 });
const fish = (p) => { p.paint(curve([[68, 88], [78, 78], [90, 80], [96, 88], [90, 96], [78, 98]]), B, { tone: 0.8, detail: scales }).paint(shape([[70, 88], [60, 80], [61, 97]], { round: 0.3 }), B, { tone: 0.4 }).dot(INK.black, -1, 89, 85, 2, 2); };
const ladle = (p) => p.paint(limb(84, 40, 1.8, 80, 92, 2), INK.leather, { tone: 0.8 }).paint(curve([[66, 86], [98, 86], [94, 100], [82, 104], [70, 100]]), INK.terracotta, { tone: 0.5 }).paint(ellipse(82, 86, 16, 4.6), W, { tone: 0.7 });
export const herbs = (p) => { p.paint(shape([[70, 82], [97, 80], [93, 101], [75, 103]], { round: 0.4 }), INK.terracotta, { tone: 0.5 }); for (const [x, y] of [[73, 70], [80, 63], [88, 65], [95, 72]]) p.paint(limb(83, 82, 1.2, x, y, 1), INK.leaf, { tone: 0.4 }).paint(ellipse(x, y, 4.6, 3, x * 7), INK.leaf, { tone: 0.8 }); };
const loom = (p, team) => p.paint(shape([[68, 76], [98, 72], [99, 100], [69, 104]], { round: 0.1 }), team, { tone: 0.6, detail: (x, y) => (mod(y, 8) < 2 ? 1.6 : mod(x + y, 6) === 0 ? -1.3 : 0.1) }).paint(limb(66, 75, 2.2, 100, 70, 2.2), INK.leather, { tone: 0.8 });
const candle = (p) => { for (const x of [74, 84, 94]) p.paint(limb(x, 102, 2.4, x, 82, 2.4), W, { tone: 0.6 }).paint(ellipse(x, 74, 2.8, 6), Y, { tone: 1.2 }); };
export const lotus = (p) => { p.paint(limb(84, 104, 1.8, 83, 76, 1.5), INK.leaf, { tone: 0.4 }); for (const [dx, t] of [[-9, -44], [9, 44], [-5, -20], [5, 20], [0, 0]]) p.paint(ellipse(83 + dx, 68, 4, 9.6, t), INK.dawn, { tone: 1 }); p.paint(ellipse(83, 75, 6, 3), INK.leaf, { tone: 0.6 }); };
const coins = (p) => { for (const [x, y] of [[74, 98], [83, 100], [92, 97], [78, 91], [87, 91]]) p.paint(ellipse(x, y, 5.4, 4), G, { tone: 1.1 }).dot(INK.black, 1, x - 1, y - 1, 2, 2); };
const trident = (p) => { p.paint(limb(84, 22, 1.9, 80, 104, 2), INK.leather, { tone: 0.6 }).paint(curve([[73, 4], [75, 18], [84, 24], [94, 18], [96, 4], [92, 14], [84, 18], [78, 14]]), G, { tone: 0.9 }).paint(limb(84, 22, 2, 85, -4, 1), G, { tone: 1.1 }); };
const vines = (p) => { for (const [x, y, t] of [[24, 22, -40], [36, 12, -20], [60, 12, 20], [72, 22, 40]]) p.paint(ellipse(x, y, 3.6, 8, t), INK.leaf, { tone: 0.7 }); };
const calf = (p) => { p.paint(ellipse(84, 78, 15, 14), INK.hide, { tone: 0.4 }).paint(limb(82, 88, 6, 74, 104, 4), INK.hide, { tone: 0.3, detail: rings }).paint(ellipse(97, 76, 8, 12), INK.hide, { tone: 0.1 }).dot(INK.black, -1, 78, 76, 3, 4).dot(W, 4, 79, 76, 1, 1); };

const lady = { skin: T, lash: true, thick: 2, open: 5 };
const old = { hair: INK.silver, thick: 4 };
export const JAYAVARMAN = {
  // 넓은 얼굴에 내리뜬 눈으로 웃는 임금
  jayavarman: person({ skin: T, frame: [23, 75, 14], brow: -0.4, open: 2, thick: 3, mouth: 'smile', nose: 13, under: naga, wear: both(chest(), collar(R, 1)), hat: both(lobes(), topknot(H, G)) }),
  srindra: person({ skin: T, frame: [20, 73, 10], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 11, under: parasol(), wear: both(jacket(), collar(B)), hat: both(lobes(), mukuta(R, 2)) }),
  sanjakDeva: person({ skin: T, frame: [23, 75, 15], brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 12, lip: 3, under: spear, wear: ropes(), hat: both(lobes(), close(), sash()), over: scarred(30, 56) }),
  sanjakVardhana: person({ skin: U, frame: [21, 74, 12], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: ropes(U), hat: both(lobes(U), topknot(), sash(Y)), over: roundShield }),
  sanjakArjuna: person({ skin: T, frame: [20, 74, 10], brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 13, under: bow, wear: jacket(INK.maurya), hat: both(lobes(), close(), sash(R)) }),
  sanjakDharadeva: person({ skin: U, frame: [24, 76, 16], brow: 1, open: 3, thick: 5, mouth: 'frown', nose: 13, hair: INK.iron, chin: 2, lip: 5, wear: both(ropes(U), collar(B, 0)), hat: both(lobes(U), close(INK.iron), sash(INK.night)), over: phkak }),
  nripasimha: person({ skin: U, frame: [22, 73, 13], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 11, wear: jacket(R), hat: both(lobes(U), mukuta(Y, 1)), over: phkak }),
  princeIn: person({ skin: T, frame: [21, 72, 12], brow: -0.2, open: 5, thick: 2, mouth: 'smile', nose: 10, lip: 1, wear: both(jacket(INK.persia), collar(INK.leaf)), hat: both(lobes(), mukuta(INK.leaf, 2)), over: cup }),
  indraLavo: person({ skin: M, frame: [21, 76, 11], brow: 0.2, open: 3, thick: 3, mouth: 'calm', nose: 13, hair: INK.iron, wear: both(draped(INK.cream, R, M), cord), hat: both(lobes(M), topknot(INK.iron, W), sash(INK.cream, false)), over: ankus }),
  tangCaptain: person({ skin: INK.pale, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 10, chin: 7, lip: 4, wear: lamellae(INK.steel, R), hat: kerchief(R), over: coins }),
  boatMaster: person({ skin: M, frame: [24, 75, 17], brow: 1, open: 4, thick: 5, mouth: 'shout', nose: 12, hair: H, beard: 0, wear: both(chest(M), ropes(M)), hat: both(close(), sash(INK.cream)), over: paddle }),
  jayamangala: person({ skin: T, frame: [20, 77, 9], brow: -0.8, open: 3, mouth: 'smile', nose: 13, ...old, thick: 3, wear: saffron, hat: both(lobes(T, null), close(INK.silver)), over: both(wrinkles, leafBook) }),
  jayakirti: person({ skin: U, frame: [22, 75, 13], brow: -0.4, open: 4, thick: 3, mouth: 'calm', nose: 11, wear: draped(INK.jin, INK.dawn, U), hat: lobes(U, null), over: herbs }),
  viraKumara: person({ skin: T, frame: [20, 71, 11], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 9, under: bow, wear: both(draped(INK.water), collar(Y, 0)), hat: both(lobes(), topknot(H, G), sash(INK.water, false)), over: leafBook }),
  bhupendra: person({ skin: T, frame: [19, 76, 8], brow: 1.4, open: 3, mouth: 'frown', nose: 14, hair: INK.iron, thick: 3, chin: 5, wear: both(draped(W, INK.night), cord), hat: both(lobes(), topknot(INK.iron, G, 2)), over: both(ash, leafBook) }),
  suryabhatta: person({ skin: U, frame: [21, 76, 11], brow: 0.4, open: 4, mouth: 'calm', nose: 13, ...old, beard: 8, wear: both(draped(W, R, U), cord), hat: both(lobes(U), topknot(INK.silver, W, 3)), over: both(ash, conch) }),
  // 참의 왕자와 작은아버지
  vidyanandana: person({ skin: T, frame: [20, 74, 10], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 13, lip: 2, under: spear, wear: both(jacket(INK.cham, G), collar(R)), hat: both(lobes(), blossom(G, INK.khmer, INK.leaf)) }),
  dhanapati: person({ skin: T, frame: [23, 76, 14], brow: 0.4, open: 3, thick: 4, mouth: 'calm', nose: 13, hair: INK.iron, lip: 7, chin: 4, wear: both(draped(INK.cham, Y), collar(B, 0)), hat: both(lobes(), wrapped(INK.cham)), over: roundShield }),
  // 참파
  chekLord: person({ skin: T, frame: [24, 75, 16], brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 12, lip: 6, wear: jacket(), hat: both(lobes(), blossom(INK.iron, INK.cream)), over: longShield }),
  chekArcher: person({ skin: U, frame: [20, 73, 11], brow: 1.4, open: 3, thick: 3, mouth: 'calm', nose: 11, under: bow, wear: jacket(INK.cream, INK.cham), hat: blossom() }),
  tavalVira: person({ skin: T, frame: [21, 75, 12], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 13, chin: 6, under: spear, wear: both(jacket(), collar(R)), hat: both(lobes(), blossom(G, INK.night)), over: scarred(61, 55) }),
  tavalSura: person({ skin: U, frame: [22, 74, 13], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 12, lip: 2, wear: both(jacket(INK.night), vines), hat: both(lobes(U), blossom(null, INK.leaf), vines) }),
  tavalVikranta: person({ skin: M, frame: [24, 76, 16], brow: 1.6, open: 4, thick: 5, mouth: 'frown', nose: 13, beard: 2, wear: both(jacket(R), collar(Y)), hat: both(lobes(M), blossom(G, R)), over: paddle }),
  chamRider: person({ skin: T, frame: [20, 72, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 11, under: bow, wear: jacket(INK.leather, INK.cream), hat: wrapped() }),
  chamAdmiral: person({ skin: U, frame: [23, 76, 13], brow: 1, open: 3, thick: 5, mouth: 'calm', nose: 14, hair: INK.iron, beard: 5, wear: both(jacket(INK.persia), collar(B)), hat: both(lobes(U), blossom(G, INK.persia, B, true)), over: paddle }),
  hookCaptain: person({ skin: M, frame: [23, 74, 16], brow: 2.2, open: 5, thick: 4, mouth: 'shout', nose: 11, lip: 3, wear: chest(M), hat: both(lobes(M), wrapped(R)), over: grapnel }),
  jayaIndra: person({ skin: T, frame: [21, 75, 11], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 14, chin: 8, lip: 5, under: parasol(), wear: both(jacket(), collar(R, 1)), hat: both(lobes(), blossom(G, INK.cham, R, true)) }),
  vatuv: person({ skin: U, frame: [22, 76, 12], brow: 2, open: 3, thick: 4, mouth: 'frown', nose: 13, hair: INK.iron, chin: 5, lip: 6, wear: both(jacket(INK.jujube), collar(Y, 1)), hat: both(lobes(U), blossom(G, INK.jujube, B, true)), over: trident }),
  chamMahout: person({ skin: M, frame: [22, 73, 14], brow: 0.8, open: 5, thick: 4, mouth: 'smile', nose: 11, wear: both(chest(M), draped(null, Y, M)), hat: wrapped(INK.cream, INK.cham), over: ankus }),
  vijayaGuard: person({ skin: T, frame: [24, 77, 16], brow: 1.4, open: 4, thick: 5, mouth: 'calm', nose: 12, lip: 4, under: spear, wear: lamellae(INK.steel, G), hat: blossom(INK.steel, INK.cham), over: longShield }),
  chamPriest: person({ skin: T, frame: [19, 77, 8], brow: 1.8, open: 4, mouth: 'frown', nose: 14, ...old, chin: 12, wear: both(draped(W, INK.cham), cord), hat: both(lobes(), topknot(INK.silver, INK.cham, 4)), over: both(ash, trident) }),
  rashupati: person({ skin: T, frame: [20, 73, 10], brow: 2.2, open: 4, thick: 3, mouth: 'smile', nose: 12, wear: both(jacket(INK.night), collar(R)), hat: both(lobes(), blossom(G, INK.night, INK.leaf)), over: longShield }),
  // 이야기에 나오는 사람들
  zhouDaguan: person({ skin: INK.pale, frame: [19, 75, 9], brow: -0.2, open: 4, thick: 2, mouth: 'smile', nose: 11, chin: 8, lip: 3, wear: round(INK.night), hat: yuanHat, over: scroll }),
  bayonKeeper: person({ skin: U, frame: [20, 76, 10], brow: -1, open: 3, mouth: 'smile', nose: 12, ...old, chin: 7, wear: draped(INK.cream, INK.leather, U), hat: both(lobes(U, null), close(INK.silver)), over: both(wrinkles, lamp) }),
  jayarajaDevi: person({ ...lady, frame: [19, 72, 9], brow: -0.6, mouth: 'calm', nose: 9, wear: both(draped(W, G, T, true), collar(R, 0)), hat: both(lobes(), coiffed(H, W)), over: both(dotted(), candle) }),
  indradevi: person({ ...lady, frame: [20, 73, 10], brow: 0.4, open: 4, mouth: 'smile', nose: 10, wear: both(draped(INK.khmer, Y, T, true), collar(B, 0)), hat: both(lobes(), coiffed(H, INK.dawn, true)), over: both(dotted(), leafBook) }),
  dharanindra: person({ skin: T, frame: [22, 77, 12], brow: 0.6, open: 3, mouth: 'calm', nose: 14, ...old, beard: 4, under: parasol(W), wear: both(draped(), collar(Y, 1)), hat: both(lobes(), mukuta(B, 3)), over: wrinkles }),
  ferryWoman: person({ ...lady, skin: U, frame: [21, 73, 12], brow: 0.8, mouth: 'smile', nose: 11, wear: draped(INK.leaf, INK.cream, U, true), hat: straw, over: paddle }),
  fujianSailor: person({ skin: INK.pale, frame: [22, 73, 13], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 10, chin: 3, lip: 2, under: bow, wear: homespun(B), hat: kerchief(INK.night) }),
  woodCarpenter: person({ skin: M, frame: [22, 75, 13], brow: -1, open: 4, thick: 4, mouth: 'frown', nose: 12, hair: INK.iron, chin: 2, wear: both(chest(M), draped(INK.leather, INK.sand, M)), hat: both(close(INK.iron), sash(INK.cream)), over: both(tears, adze) }),
  lakeFisher: person({ skin: M, frame: [21, 73, 12], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: chest(M), hat: straw, over: fish }),
  forestCook: person({ ...lady, skin: U, frame: [24, 74, 16], brow: 0.4, thick: 3, mouth: 'smile', nose: 10, wear: draped(INK.adobe, INK.cream, U, true), hat: both(coiffed(H, Y), sash(INK.cream, false)), over: ladle }),
  hospitalDoctor: person({ skin: T, frame: [20, 74, 10], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 12, hair: INK.iron, lip: 3, wear: draped(W, INK.leaf), hat: both(lobes(), topknot(INK.iron, INK.leaf)), over: herbs }),
  chamWeaver: person({ ...lady, frame: [20, 73, 10], brow: -1, open: 4, mouth: 'frown', nose: 10, wear: draped(INK.cham, INK.cream, T, true), hat: both(coiffed(H, INK.cham), veils(INK.cream)), over: both(tears, loom) }),
  restKeeper: person({ skin: U, frame: [22, 75, 13], brow: 0, open: 4, mouth: 'smile', nose: 11, ...old, lip: 4, wear: draped(INK.sand, INK.leather, U), hat: both(close(INK.silver), sash(R, false)), over: jar }),
  hrishikesha: person({ skin: M, frame: [20, 75, 10], brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 13, beard: 6, wear: both(draped(INK.jin, W, M), cord), hat: both(lobes(M), topknot(H, W, 3)), over: both(ash, stick) }),
  vietOfficer: person({ skin: INK.pale, frame: [20, 76, 9], brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 12, hair: INK.iron, chin: 10, lip: 5, wear: round(INK.leaf), hat: futou, over: scroll }),
  angsharaja: person({ skin: T, frame: [21, 70, 12], brow: 0.2, open: 6, thick: 2, mouth: 'calm', nose: 8, wear: both(jacket(INK.cham), collar(R, 0)), hat: both(lobes(), topknot(H, INK.cham)), over: lotus }),
  stoneCarver: person({ skin: M, frame: [23, 74, 15], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 12, wear: both(chest(M), draped(INK.stone, INK.cream, M)), hat: both(wavy(H, -2), close(), sash(INK.stone)), over: chisel }),
  elephantBoy: person({ skin: U, frame: [23, 69, 14], brow: 0, open: 6, thick: 3, mouth: 'smile', nose: 7, wear: draped(INK.khmer, INK.cream, U), hat: both(close(), (p) => p.paint(ellipse(48, 5, 5, 6), H, { tone: 0.8 }).paint(limb(44, 10, 1.6, 52, 10, 1.6), R, { tone: 1 })), over: calf }),
};
