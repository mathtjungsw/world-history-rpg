import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { make } from './portraits-alexander.js';
import { bald, both, jar } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { blade } from './portraits-hanxin.js';
import { frizz, strands } from './portrait-parts.js';
import { bow, scarred, spear, wrinkles } from './portraits-saladin.js';

// 찬드라굽타 편의 인물. 얼굴 생김은 모두 게임용 각색이다.
// 앞에서 공처럼 묶은 터번과 무거운 귀걸이, 여러 겹 목걸이, 어깨에 비스듬히 두른 천은 바르후트의 돋을새김과 마우리아 때의 돌사람을 참고했다.
// 그리스 사람은 알렉산드로스 편과 같은 차림이다.

const wide = [[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]];
const wound = (x, y) => { const at = (y + x * 0.42 + 60) % 6; return at < 1 ? -1.6 : at < 2 ? 0.8 : 0.1; };
const folds = (x, y) => (Math.floor(y + x * 0.4) % 7 === 0 ? -1.2 : 0.2);
const rings = (x) => (Math.floor(x) % 4 === 0 ? -1.4 : 0.3);
const T = INK.tan;
const J = INK.umber;
const M = INK.mahogany;

// ---- 옷

export const chestBare = (skin) => (p) => p.paint(curve(wide), skin, { tone: 0.2, contrast: 2 }).line(skin, 1, 34, 88, 45, 91).line(skin, 1, 62, 88, 51, 91);
// 가슴에 여러 겹 늘인 금목걸이
export const necklace = (rows = 2, gem = INK.rome) => (p) => {
  for (let r = 0; r < rows; r += 1) for (let k = -7; k <= 7; k += 1) { const a = (k / 7) * 1.25; p.paint(ellipse(48 + Math.sin(a) * (20 + r * 7), 70 + Math.cos(a) * (11 + r * 8), 2.3, 2.5), k === 0 ? gem : INK.bronze, { tone: 1 }); }
};
// 한쪽 어깨에서 비스듬히 두른 천
export const draped = (skin = T, cloth = null, trim = INK.bronze, rows = 2) => (p, team) => {
  chestBare(skin)(p);
  p.paint(curve([[58, 73], [76, 74], [93, 86], [96, 104], [22, 104], [40, 92]]), cloth ?? team, { tone: 0.3, detail: folds }).paint(limb(58, 75, 1.8, 24, 103, 1.8), trim, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.2) });
  if (rows) necklace(rows)(p);
};
// 누비고 쇠못을 박은 두꺼운 갑옷
export const quilted = (cloth = null, stud = INK.bronze) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.3, detail: (x, y) => { const [a, b] = [(((x + (Math.floor(y / 7) % 2) * 4) % 8) + 8) % 8 - 4, (y % 7) - 3.5]; return Math.abs(a) + Math.abs(b) < 1.6 ? 1.8 : Math.abs(Math.abs(a) - Math.abs(b)) < 0.6 ? -0.9 : 0.1; } });
  p.paint(curve([[26, 76], [48, 86], [70, 76], [74, 81], [48, 94], [22, 81]]), stud, { tone: 0.9, detail: rings });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 37, 85, 11, 8, side * 24), stud, { tone: side < 0 ? 0.8 : 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1 : 0.2) });
};
// 긴 소매옷과 두꺼운 산사람의 털조끼
export const highland = (cloth, vest = INK.hide) => (p) => {
  p.paint(curve(wide), cloth, { tone: 0.2, detail: folds });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 10, 74], [48 + side * 24, 73], [48 + side * 36, 84], [48 + side * 33, 104], [48 + side * 12, 104]]), vest, { tone: side < 0 ? 0.6 : 0.2, detail: (x, y) => (Math.sin(x * 1.3) + Math.cos(y * 1.1 + x) > 1 ? -1.3 : 0.3) });
};
export const rags = (cloth, skin = T) => (p) => { chestBare(skin)(p); p.paint(curve([[56, 73], [76, 74], [92, 86], [95, 104], [18, 104], [36, 92]]), cloth, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -0.7 : folds(x, y) * 0.5) }); };
// 브라만이 왼 어깨에서 오른 허리로 거는 흰 끈
export const cord = (p) => p.paint(limb(66, 75, 1.3, 26, 104, 1.3), INK.snow, { tone: 1.2 });
export const sari = (cloth, trim = INK.bronze, skin = T) => (p, team) => { chestBare(skin)(p); p.paint(curve([[14, 104], [20, 86], [34, 84], [48, 89], [62, 84], [76, 86], [82, 104]]), cloth ?? team, { tone: 0.5 }).paint(curve([[54, 73], [80, 74], [95, 86], [97, 104], [30, 104], [46, 90]]), cloth ?? team, { tone: 0.1, detail: folds }).paint(limb(54, 75, 2, 32, 103, 2), trim, { tone: 1 }); };

// ---- 머리와 관

export const hang = (hair = INK.black, detail = strands) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 16], [48 + side * 27, 26], [48 + side * 31, 50], [48 + side * 33, 76], [48 + side * 23, 78], [48 + side * 21, 58], [48 + side * 21, 38]]), hair, { tone: side < 0 ? 0.4 : 0, detail }); };
export const cap = (hair = INK.black, detail = strands) => (p) => p.paint(curve([[23, 48], [21, 26], [33, 11], [48, 7], [63, 11], [75, 26], [73, 48], [68, 35], [58, 27], [48, 30], [38, 26], [28, 36]]), hair, { tone: 0.5, detail });
// 앞에서 공처럼 묶은 터번
export const turban = (cloth = INK.snow, ball = null, gem = null, x = 60) => (p, team) => {
  p.paint(curve([[20, 38], [18, 21], [30, 7], [48, 2], [66, 7], [78, 21], [76, 38], [62, 30], [48, 28], [34, 30]]), cloth ?? team, { tone: 0.5, detail: wound });
  p.paint(ellipse(x, 10, 11.5, 9.4, -14), ball ?? team, { tone: 0.8, detail: wound });
  p.paint(curve([[20, 38], [34, 30], [48, 28], [62, 30], [76, 38], [76, 34], [62, 26], [48, 24], [34, 26], [20, 34]]), INK.bronze, { tone: 0.9, detail: rings });
  if (gem) p.paint(ellipse(43, 20, 5, 6), INK.bronze, { tone: 1.1 }).paint(ellipse(43, 20, 2.8, 3.8), gem, { tone: 1 });
};
// 부채처럼 펼친 난다의 금관
const fan = (cloth = null, gem = INK.rome) => (p, team) => {
  p.paint(curve([[26, 26], [11, 20], [13, 10], [30, 3], [48, 0], [66, 3], [83, 10], [85, 20], [70, 26], [48, 22]]), INK.bronze, { tone: 0.6, detail: (x, y) => (Math.floor(Math.atan2(y - 34, x - 48) * 13) % 2 ? -1.1 : 0.5) });
  for (const [x, y] of [[17, 14], [31, 8], [48, 5], [65, 8], [79, 14]]) p.paint(ellipse(x, y, 3, 3), gem, { tone: 1 });
  p.paint(curve([[21, 38], [20, 25], [32, 16], [48, 13], [64, 16], [76, 25], [75, 38], [62, 30], [48, 28], [34, 30]]), cloth ?? team, { tone: 0.5, detail: wound });
  p.paint(curve([[21, 38], [34, 30], [48, 28], [62, 30], [75, 38], [75, 33], [62, 25], [48, 23], [34, 25], [21, 33]]), INK.bronze, { tone: 1, detail: rings });
};
// 옆으로 틀어 올린 상투와 띠
export const sideKnot = (hair = INK.black, band = null) => (p, team) => {
  cap(hair)(p);
  p.paint(ellipse(66, 7, 12, 11), hair, { tone: 0.7, detail: (x, y) => (Math.floor(Math.hypot(x - 64, y - 5)) % 4 === 0 ? -1.2 : 0.2) }).paint(limb(57, 12, 2.4, 66, 18, 2.4), band ?? team, { tone: 0.9 });
  p.paint(curve([[23, 35], [34, 27], [48, 25], [62, 27], [73, 35], [72, 39], [61, 31], [48, 29], [35, 31], [24, 39]]), band ?? team, { tone: 0.8 });
};
// 정수리에만 남긴 브라만의 머리 다발
export const shikha = (hair = INK.black, loose = false) => (p) => {
  p.paint(curve([[27, 44], [26, 28], [34, 16], [48, 11], [62, 16], [70, 28], [69, 44], [63, 31], [48, 27], [33, 31]]), hair, { tone: 1, detail: (x, y) => ((Math.floor(x * 1.4) + Math.floor(y * 1.4)) % 3 === 0 ? 1.6 : 0) });
  if (loose) p.paint(curve([[44, 10], [40, 0], [48, -8], [62, -6], [78, 6], [86, 30], [88, 62], [80, 74], [78, 50], [70, 28], [58, 14]]), hair, { tone: 0.5, detail: strands });
  else p.paint(ellipse(49, 4, 9, 9), hair, { tone: 0.7, detail: strands });
};
export const jaw = (hair, long = 6, detail = frizz) => (p) => p.paint(curve([[27, 53], [28, 66], [36, 76], [40, 79 + long], [48, 81 + long], [56, 79 + long], [60, 76], [68, 66], [69, 53], [62, 58], [56, 66], [48, 67.4], [40, 66], [34, 58]]), hair, { tone: 0.5, detail });
export const discs = (ink = INK.bronze, gem = INK.rome) => (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 60, 4.6, 6), ink, { tone: 1 }).paint(ellipse(48 + side * 24, 60, 2, 3), gem, { tone: 0.8 }); };
export const mark = (ink = INK.rome) => (p) => p.paint(ellipse(48, 37, 1.8, 2.6), ink, { tone: 0.9, edge: false });
export const ash = (p) => { for (const y of [34, 36.6, 39.2]) p.paint(limb(41, y, 0.8, 55, y, 0.8), INK.snow, { tone: 0.8, edge: false }); };
export const veil = (cloth, trim = INK.bronze) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 12, 8], [48 + side * 27, 18], [48 + side * 33, 46], [48 + side * 38, 82], [48 + side * 25, 86], [48 + side * 25, 56], [48 + side * 23, 34]]), cloth ?? team, { tone: side < 0 ? 0.4 : 0, detail: folds });
  p.paint(curve([[22, 36], [22, 18], [34, 5], [48, 2], [62, 5], [74, 18], [74, 36], [64, 20], [48, 14], [32, 20]]), cloth ?? team, { tone: 0.6, detail: folds }).paint(curve([[22, 37], [32, 21], [48, 15], [64, 21], [74, 37], [74, 33], [64, 17], [48, 11], [32, 17], [22, 33]]), trim, { tone: 1 });
};
export const parted = (p) => { p.paint(curve([[23, 48], [22, 26], [34, 13], [48, 10], [62, 13], [74, 26], [73, 48], [68, 34], [56, 25], [48, 18], [40, 25], [28, 34]]), INK.black, { tone: 0.6, detail: strands }).paint(limb(48, 11, 0.8, 48, 18, 0.8), INK.rome, { tone: 1, edge: false }); };
export const jewel = (gem = INK.rome) => (p) => { p.paint(limb(48, 12, 1.2, 48, 24, 1.2), INK.bronze, { tone: 1.1 }).paint(ellipse(48, 28, 3.6, 4), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 28, 1.8, 2.2), gem, { tone: 1 }); };
export const flowers = (ink = INK.yellow) => (p) => { for (const [x, y] of [[26, 22], [32, 14], [40, 9], [56, 9], [64, 14], [70, 22]]) p.paint(ellipse(x, y, 4, 4), ink, { tone: 1 }).paint(ellipse(x, y, 1.6, 1.6), INK.rome, { tone: 0.8 }); };

// ---- 손에 든 것

const plume = (x, y, turn, s = 1) => (p) => { const a = (turn * Math.PI) / 180; const [ex, ey] = [x + Math.sin(a) * 26 * s, y - Math.cos(a) * 26 * s]; p.paint(limb(x, y, 1.2, ex, ey, 1), INK.bamboo, { tone: 0.6 }).paint(ellipse(ex, ey, 6 * s, 9 * s, turn), INK.leaf, { tone: 0.6, detail: (a1, b1) => (Math.floor(a1 * 1.3 + b1) % 3 === 0 ? -1.2 : 0.3) }).paint(ellipse(ex, ey, 3.8 * s, 5.6 * s, turn), INK.bronze, { tone: 1.1 }).paint(ellipse(ex, ey, 2.2 * s, 3.4 * s, turn), INK.pompey, { tone: -0.4 }); };
export const goad = (p) => p.paint(limb(84, 30, 2, 82, 104, 2.2), INK.leather, { tone: 0.7 }).paint(shape([[84, 6], [88, 20], [84, 32], [80, 20]], { round: 0.6 }), INK.steel, { tone: 0.8 }).paint(curve([[84, 26], [94, 22], [97, 32], [93, 40], [92, 32], [86, 32]]), INK.steel, { tone: 0.6 });
export const palmBook = (p) => { for (let i = 0; i < 6; i += 1) p.paint(shape([[68, 78 + i * 4], [98, 73 + i * 4], [98, 76.4 + i * 4], [68, 81.4 + i * 4]], { round: 0 }), INK.bamboo, { tone: 0.6 + (i % 2) * 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.1) }); p.paint(limb(80, 74, 1, 81, 102, 1), INK.rome, { tone: 0.6 }); };
const signet = (p) => p.paint(ellipse(82, 86, 9, 9), INK.bronze, { tone: 1 }).paint(ellipse(82, 86, 5.4, 5.4), INK.black, { tone: 0.4 }).paint(shape([[74, 68], [90, 68], [93, 78], [71, 78]], { round: 0.3 }), INK.rome, { tone: 0.8 }).paint(limb(78, 73, 1, 86, 73, 1), INK.bronze, { tone: 1.4 });
export const buffalo = (p) => p.paint(shape([[74, 42], [86, 36], [98, 42], [97, 100], [86, 104], [75, 100]], { round: 0.4 }), INK.leather, { tone: 0.4 }).paint(shape([[78, 46], [86, 41], [95, 46], [94, 97], [86, 100], [78, 97]], { round: 0.4 }), INK.cream, { tone: 0.5, detail: (x, y) => (Math.sin(x * 0.7) * Math.cos(y * 0.3) > 0.3 ? -2 : 0.2) }).paint(ellipse(86, 70, 4.6, 4.6), INK.bronze, { tone: 1 });
export const cane = (p) => p.paint(curve([[80, 104], [81, 40], [78, 26], [83, 18], [88, 28], [85, 42], [85, 104]]), INK.leather, { tone: 0.6 });
export const bowl = (ink = INK.leather, inside = INK.snow) => (p) => p.paint(curve([[68, 86], [98, 86], [94, 100], [84, 104], [73, 100]]), ink, { tone: 0.6 }).paint(ellipse(83, 86, 15, 4.6), inside, { tone: 0.9 });
export const torch = (p) => p.paint(limb(84, 40, 3, 82, 104, 3), INK.leather, { tone: 0.5 }).paint(curve([[76, 42], [75, 28], [83, 8], [93, 28], [92, 42]]), INK.dawn, { tone: 1.6 }).paint(curve([[80, 40], [80, 30], [84, 20], [89, 30], [88, 40]]), INK.dawn, { tone: 3, edge: false });
const gems = (p) => { p.paint(ellipse(83, 94, 16, 7), INK.leather, { tone: 0.4 }); for (const [x, y, ink] of [[74, 90, INK.rome], [82, 87, INK.water], [90, 90, INK.leaf], [78, 94, INK.yellow], [87, 95, INK.persia]]) p.paint(shape([[x, y - 4], [x + 4, y], [x, y + 4], [x - 4, y]], { round: 0.1 }), ink, { tone: 1.1 }); };
const greekScroll = (p) => p.paint(limb(74, 70, 5, 86, 98, 5), INK.cream, { tone: 0.6 }).line(INK.leather, 1, 75, 80, 85, 76).line(INK.leather, 1, 78, 87, 88, 83).paint(limb(92, 58, 1.2, 84, 80, 1), INK.bamboo, { tone: 0.8 });
const broom = (p) => { p.paint(limb(84, 60, 1.8, 82, 104, 2), INK.leather, { tone: 0.7 }); for (const t of [-28, -14, 0, 14, 28]) p.paint(ellipse(84 + t * 0.32, 46, 3, 15, t), INK.snow, { tone: 0.6, detail: strands }); };
export const dam = (p) => p.paint(shape([[66, 104], [70, 84], [96, 78], [99, 104]], { round: 0.1 }), INK.stone, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + (Math.floor(y / 6) % 2) * 4) % 8 === 0 ? -1 : 0.2) }).paint(curve([[70, 84], [76, 76], [84, 80], [90, 74], [96, 78]]), INK.water, { tone: 1 });
const pillarA = (p) => p.paint(shape([[79, 104], [80, 44], [90, 44], [91, 104]], { round: 0 }), INK.sand, { tone: 0.6, detail: (x, y) => (y > 60 && y < 92 && Math.floor(y) % 4 === 0 && Math.floor(x * 1.7) % 3 ? -1.6 : 0.1) }).paint(shape([[76, 44], [94, 44], [91, 34], [79, 34]], { round: 0.4 }), INK.sand, { tone: 0.9 }).paint(ellipse(85, 25, 8, 9), INK.sand, { tone: 0.8, detail: strands }).paint(ellipse(86, 27, 4, 4.4), INK.sand, { tone: 1.2 });
export const goldPile = (p) => { for (const [x, y] of [[72, 98], [80, 100], [88, 98], [95, 95], [76, 92], [84, 92], [91, 89], [81, 86], [87, 83]]) p.paint(ellipse(x, y, 5, 3.6), INK.bronze, { tone: 1.2 }).paint(ellipse(x, y, 2.4, 1.6), INK.bronze, { tone: 0.2, edge: false }); };

const greek = (more) => make({ skin: INK.skin, ...more });

export const CHANDRAGUPTA = {
  // 마우리아
  chandragupta: person({ skin: T, frame: [21, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 2, under: both(plume(26, 26, -34, 0.9), plume(38, 20, -14, 0.9)), wear: draped(T, null, INK.bronze, 3), hat: both(hang(), turban(INK.snow, null, null, 66), (p) => p.paint(curve([[32, 12], [34, 21], [42, 25], [50, 21], [52, 12], [47, 18], [42, 20], [37, 18]]), INK.bronze, { tone: 1.5 }).paint(ellipse(42, 12, 2.8, 3), INK.rome, { tone: 1.2 })), over: discs() }),
  boyChandra: person({ skin: T, frame: [22, 70, 12], brow: 0.8, open: 6, thick: 3, mouth: 'smile', nose: 8, hair: INK.black, wear: rags(INK.cream), hat: both(cap(INK.black, frizz), (p) => { p.paint(ellipse(50, 6, 9, 8), INK.black, { tone: 0.7, detail: frizz }); for (const [x, y, t] of [[30, 20, -40], [40, 14, -16], [56, 14, 16], [66, 20, 40]]) p.paint(ellipse(x, y, 3, 7, t), INK.leaf, { tone: 0.9 }); }), over: cane }),
  chanakya: person({ skin: J, frame: [19, 77, 8], brow: 2.4, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: INK.black, wear: both(rags(INK.sand, J), cord), hat: shikha(INK.black, true), over: both(wrinkles, ash, palmBook) }),
  simhabala: person({ skin: M, frame: [23, 75, 15], brow: 1.6, open: 4, thick: 5, mouth: 'calm', nose: 12, lip: 6, wear: quilted(), hat: both(jaw(INK.black, 3), hang(), turban(null, INK.cream, INK.water)), over: buffalo }),
  hunterC: person({ skin: M, frame: [22, 74, 14], brow: 0.2, open: 4, thick: 4, mouth: 'smile', nose: 12, hair: INK.iron, under: bow, wear: both(chestBare(M), highland(INK.leather)), hat: both(jaw(INK.iron, 2), cap(INK.iron, frizz), (p) => { for (const [x, t] of [[62, 16], [70, 34]]) p.paint(ellipse(x, 6, 3.4, 13, t), INK.adobe, { tone: 0.8, detail: strands }); p.paint(limb(25, 32, 2.6, 71, 32, 2.6), INK.leather, { tone: 0.9 }); }), over: wrinkles }),
  jivasiddhi: person({ skin: J, frame: [20, 73, 11], brow: -0.6, open: 4, thick: 2, mouth: 'smile', nose: 11, wear: rags(INK.snow, J), hat: bald(INK.iron), over: both(mark(INK.yellow), broom) }),
  balagupta: person({ skin: T, frame: [20, 72, 11], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 11, lip: 1, wear: draped(T, INK.leaf), hat: both(hang(), turban(INK.leaf, INK.snow, INK.rome, 36)), over: discs() }),
  purushadatta: person({ skin: J, frame: [22, 74, 13], brow: 0.6, open: 3, thick: 4, mouth: 'smile', nose: 14, lip: 7, wear: quilted(INK.leather), hat: both(hang(INK.black, frizz), turban(INK.rome, INK.snow)), over: jar }),
  dingarata: person({ skin: T, frame: [19, 74, 9], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 13, lip: 3, under: spear, wear: draped(T, INK.persia), hat: both(cap(), turban(INK.persia, INK.bronze, null, 48)), over: discs(INK.bronze, INK.water) }),
  bhadrabhata: person({ skin: M, frame: [24, 75, 17], brow: 1, open: 4, thick: 5, mouth: 'shout', nose: 12, wear: both(chestBare(M), draped(M, null, INK.bronze, 1)), hat: both(jaw(INK.black, 8), cap(INK.black, frizz), turban(INK.cream, null, null, 34)), over: goad }),
  rajasena: person({ skin: T, frame: [21, 76, 11], brow: -0.6, open: 4, thick: 3, mouth: 'calm', nose: 12, hair: INK.silver, lip: 5, under: bow, wear: draped(T, INK.snow, INK.maurya), hat: both(hang(INK.silver), turban(INK.water, INK.snow)), over: wrinkles }),
  rohitaksha: person({ skin: T, frame: [21, 73, 12], brow: 2, open: 5, thick: 3, mouth: 'calm', nose: 13, lip: 3, wear: quilted(INK.rome), hat: both(hang(INK.ginger, frizz), turban(INK.yellow, INK.rome, INK.leaf)), over: discs(INK.bronze, INK.leaf) }),
  vijayavarman: person({ skin: J, frame: [23, 76, 14], brow: 2.2, open: 3, thick: 5, mouth: 'frown', nose: 12, lip: 8, under: spear, wear: quilted(INK.iron, INK.steel), hat: both(jaw(INK.iron, -1), hang(INK.iron), turban(INK.iron, INK.rome)), over: scarred(60, 48) }),
  womanGuard: person({ skin: J, frame: [20, 72, 10], brow: 1.6, open: 5, thick: 3, mouth: 'calm', nose: 10, lash: true, under: bow, wear: both(sari(null, INK.bronze, J), quilted(INK.maurya)), hat: both(hang(), parted, sideKnot(INK.black, INK.rome)), over: both(discs(), mark()) }),
  pushyagupta: person({ skin: T, frame: [22, 75, 12], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 12, hair: INK.black, wear: draped(T, INK.water, INK.snow, 1), hat: both(jaw(INK.black, 1), cap(), turban(INK.snow, INK.water)), over: dam }),
  weaverChief: person({ skin: M, frame: [21, 74, 12], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 11, wear: rags(INK.adobe, M), hat: both(jaw(INK.black, -4), cap(INK.black, frizz), (p) => p.paint(limb(24, 31, 3, 72, 31, 3), INK.maurya, { tone: 0.8, detail: wound })), over: torch }),
  // 산사람들의 왕과 그 집안
  parvataka: person({ skin: INK.skin, frame: [24, 75, 16], brow: 1, open: 4, thick: 5, mouth: 'smile', nose: 11, hair: INK.ginger, wear: highland(INK.india), hat: both(jaw(INK.ginger, 9), hang(INK.ginger, frizz), (p) => p.paint(curve([[20, 38], [19, 18], [32, 4], [48, 0], [64, 4], [77, 18], [76, 38], [62, 30], [48, 28], [34, 30]]), INK.hide, { tone: 0.6, detail: (x, y) => (Math.sin(x * 1.3) + Math.cos(y * 1.1 + x) > 1 ? -1.3 : 0.3) }).paint(shape([[27, 34], [32, 18], [40, 26], [48, 10], [56, 26], [64, 18], [69, 34], [48, 27]], { round: 0.1 }), INK.bronze, { tone: 1 }).paint(ellipse(48, 23, 3, 3.6), INK.water, { tone: 1 })), over: discs(INK.silver, INK.water) }),
  vairodhaka: person({ skin: INK.skin, frame: [21, 73, 12], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 11, hair: INK.ginger, wear: quilted(INK.snow, INK.bronze), hat: both(hang(INK.ginger, frizz), cap(INK.ginger, frizz), (p) => p.paint(limb(24, 31, 3, 72, 31, 3), INK.bronze, { tone: 1, detail: rings }).paint(ellipse(48, 30, 4, 4.4), INK.snow, { tone: 1.2 })), over: discs(INK.silver, INK.snow) }),
  malayaketu: person({ skin: INK.skin, frame: [20, 71, 10], brow: 2.2, open: 6, thick: 3, mouth: 'frown', nose: 10, hair: INK.ginger, under: bow, wear: highland(INK.rome, INK.snow), hat: both(hang(INK.ginger, frizz), cap(INK.ginger, frizz), (p) => p.paint(limb(24, 31, 2.6, 72, 31, 2.6), INK.india, { tone: 0.9 })), over: discs(INK.silver, INK.rome) }),
  // 난다
  rakshasa: person({ skin: T, frame: [22, 76, 13], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 13, hair: INK.iron, wear: both(draped(T, INK.snow, INK.nanda, 1), cord), hat: both(jaw(INK.iron, 5), hang(INK.iron), shikha(INK.iron)), over: both(wrinkles, mark(INK.sand), signet) }),
  dhanananda: person({ skin: T, frame: [25, 76, 17], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 12, lip: 2, wear: draped(T, null, INK.bronze, 4), hat: both(hang(), fan()), over: both(discs(), goldPile) }),
  pandugati: person({ skin: T, frame: [22, 74, 13], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 12, lip: 5, wear: quilted(null), hat: both(hang(), fan(INK.snow, INK.leaf)), over: blade }),
  bhutapala: person({ skin: J, frame: [24, 74, 16], brow: 1.4, open: 3, thick: 5, mouth: 'frown', nose: 11, lip: 7, wear: quilted(INK.roof), hat: both(jaw(INK.black, 2), hang(), fan(INK.roof, INK.water)), over: buffalo }),
  govishanaka: person({ skin: T, frame: [19, 73, 9], brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 13, lip: 1, under: bow, wear: draped(T, INK.black, INK.nanda), hat: both(hang(), fan(INK.black, INK.nanda)), over: discs(INK.bronze, INK.leaf) }),
  townLord: person({ skin: J, frame: [23, 74, 15], brow: -0.8, open: 5, thick: 4, mouth: 'frown', nose: 11, hair: INK.iron, lip: 4, under: spear, wear: draped(J, INK.yellow, INK.rome), hat: both(hang(INK.iron), turban(INK.yellow, INK.rome)), over: both(mark(), flowers(INK.rome)) }),
  bhaddasala: person({ skin: M, frame: [24, 76, 16], brow: 1, open: 4, thick: 5, mouth: 'calm', nose: 13, hair: INK.iron, wear: quilted(null, INK.steel), hat: both(jaw(INK.iron, 7), hang(INK.iron), (p, team) => turban(INK.nanda, INK.snow, INK.rome)(p, team)), over: both(scarred(38, 50), goad) }),
  nandaMahout: person({ skin: M, frame: [22, 73, 14], brow: 1.6, open: 4, thick: 4, mouth: 'shout', nose: 11, wear: both(chestBare(M), draped(M, INK.leather, INK.nanda, 1)), hat: sideKnot(), over: goad }),
  vakranasa: person({ skin: T, frame: [18, 78, 7], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 16, hair: INK.snow, wear: both(rags(INK.nanda), cord), hat: both(jaw(INK.snow, 13, strands), shikha(INK.snow)), over: both(wrinkles, ash, cane) }),
  wallArcher: person({ skin: J, frame: [20, 73, 11], brow: 1.4, open: 3, thick: 3, mouth: 'calm', nose: 12, lip: 3, under: bow, wear: quilted(INK.leather), hat: both(hang(), sideKnot(INK.black, INK.snow)) }),
  nandaRider: person({ skin: J, frame: [21, 72, 12], brow: -0.6, open: 5, thick: 3, mouth: 'shout', nose: 10, wear: draped(J, null, INK.cream, 0), hat: both(hang(), sideKnot()), over: blade }),
  // 알렉산드로스가 두고 간 사람들
  garrisonChief: greek({ body: 'bronze', skin: T, hair: INK.leather, whisker: 'short', face: { wide: 22, jaw: 14 }, look: { brow: 1.2, open: 3, thick: 4, mouth: 'frown' }, hat: 'phrygian', metal: INK.iron, behind: ['sarissa'], extra: ['wrinkles'] }),
  eudemosI: greek({ body: 'scale', hair: INK.ginger, whisker: 'full', long: 1, face: { wide: 23, chin: 75, jaw: 15 }, look: { brow: 2.2, open: 3, thick: 4, mouth: 'smile' }, hat: 'crested', metal: INK.iron, extra: ['shield'] }),
  peithonI: greek({ body: 'linen', hair: INK.sand, face: { wide: 20, jaw: 10 }, look: { brow: 0, open: 4, thick: 3, mouth: 'calm', nose: 13 }, hat: 'boeotian', metal: INK.bronze, behind: ['javelins'] }),
  // 셀레우코스의 사람들
  patroklesI: greek({ body: 'steel', hair: INK.iron, whisker: 'full', long: 2, face: { wide: 21, jaw: 12 }, look: { brow: 0.6, open: 4, thick: 3, mouth: 'calm' }, hat: 'corinthian', metal: INK.bronze, extra: ['scroll'] }),
  bactrianChief: greek({ body: 'hides', skin: T, hair: INK.leather, whisker: 'droop', face: { wide: 20, chin: 74, jaw: 11 }, look: { brow: 1.4, open: 3, thick: 3 }, hat: 'pointed', extra: ['bow'] }),
  sibyrtios: greek({ body: 'persian', hair: INK.leather, whisker: 'short', look: { brow: -0.4, open: 4, thick: 3, mouth: 'smile' }, hat: 'kausia' }),
  antiochosP: greek({ body: 'linen', hair: INK.leather, style: 'curls', face: { wide: 19, jaw: 9, chin: 72 }, look: { brow: 1, open: 6, thick: 2, mouth: 'calm', nose: 10 }, hat: 'diadem', behind: ['spear'] }),
  megasthenes: greek({ body: 'himation', hair: INK.sand, whisker: 'full', long: 1, face: { wide: 20, jaw: 10 }, look: { brow: -0.8, open: 6, thick: 2, mouth: 'smile', nose: 13 }, hat: greekScroll }),
  // 이야기 속의 사람들
  moonMother: person({ skin: T, frame: [20, 72, 10], brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 9, lash: true, wear: both(sari(INK.water, INK.snow), necklace(1)), hat: both(hang(), parted, veil(INK.water, INK.snow)), over: both(discs(), mark(), bowl(INK.bronze, INK.snow), (p) => p.paint(ellipse(83, 85.6, 5, 2.4), INK.yellow, { tone: 1.6, edge: false })) }),
  cowherd: person({ skin: M, frame: [22, 74, 13], brow: -0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, wear: rags(INK.sand, M), hat: both(jaw(INK.black, -3), cap(INK.black, frizz), turban(INK.adobe, INK.adobe, null, 48)), over: cane }),
  porridgeWoman: person({ skin: J, frame: [21, 72, 11], brow: -0.4, open: 3, thick: 2, mouth: 'smile', nose: 12, hair: INK.snow, lash: true, wear: sari(INK.adobe, INK.leaf, J), hat: both(hang(INK.snow), cap(INK.snow), veil(INK.adobe, INK.leaf)), over: both(wrinkles, bowl(INK.black, INK.cream), (p) => { for (const x of [77, 84, 91]) p.paint(curve([[x, 80], [x - 3, 74], [x + 2, 68], [x, 60], [x + 4, 68], [x, 74]]), INK.snow, { tone: 0.4, edge: false }); }) }),
  nandaPrincess: person({ skin: T, frame: [19, 72, 9], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 9, lash: true, wear: both(sari(null, INK.bronze), necklace(3)), hat: both(hang(), parted, flowers(INK.snow), jewel()), over: both(discs(), mark()) }),
  durdhara: person({ skin: T, frame: [19, 73, 9], brow: -1, open: 4, thick: 2, mouth: 'smile', nose: 10, lash: true, wear: both(sari(INK.rome, INK.bronze), necklace(2, INK.water)), hat: both(hang(), parted, veil(INK.rome), jewel(INK.water)), over: both(discs(INK.bronze, INK.water), mark()) }),
  chandanadasa: person({ skin: T, frame: [22, 74, 13], brow: -0.6, open: 4, thick: 3, mouth: 'calm', nose: 12, lip: 4, wear: draped(T, INK.persia, INK.bronze, 1), hat: both(cap(), turban(INK.snow, INK.persia, INK.leaf)), over: gems }),
  youngMonk: person({ skin: T, frame: [21, 69, 12], brow: -1, open: 6, thick: 2, mouth: 'calm', nose: 8, wear: rags(INK.snow), hat: () => {}, over: both((p) => p.paint(curve([[28, 42], [28, 26], [37, 15], [48, 12], [59, 15], [68, 26], [68, 42], [62, 28], [48, 24], [34, 28]]), INK.hair, { tone: 1.2, detail: (x, y) => ((Math.floor(x * 1.4) + Math.floor(y * 1.4)) % 3 === 0 ? 1 : 0) }), bowl(INK.adobe, INK.leather)) }),
  bhadrabahu: person({ skin: J, frame: [20, 77, 9], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 13, hair: INK.snow, wear: chestBare(J), hat: bald(INK.snow), over: both(wrinkles, broom) }),
  bindusara: person({ skin: T, frame: [20, 71, 10], brow: 0.8, open: 5, thick: 3, mouth: 'calm', nose: 10, wear: draped(T, INK.maurya, INK.bronze, 2), hat: both(hang(), turban(INK.water, INK.bronze)), over: both(discs(), (p) => p.paint(ellipse(48, 38, 3, 3.4), INK.qi, { tone: 0.4, edge: false })) }),
  ashoka: person({ skin: J, frame: [22, 75, 13], brow: -0.4, open: 4, thick: 4, mouth: 'calm', nose: 12, lip: 4, wear: draped(J, INK.snow, INK.maurya, 2), hat: both(hang(), turban(INK.snow, INK.bronze, INK.maurya)), over: both(discs(), pillarA) }),
};
