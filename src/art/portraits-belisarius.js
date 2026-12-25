import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { frizz, strands, tuft } from './portrait-parts.js';
import { axe, bowls, quill } from './portraits-jeanne.js';
import { book, bow, hairs, locks, mail, scarred, spear, sword, wrinkles } from './portraits-saladin.js';

// 벨리사리우스 편의 인물. 라벤나 산비탈레 성당의 모자이크에 남은 유스티니아누스와 테오도라, 그 곁에 선 짧은 수염의 장군과
// 키가 크고 잘생겼다는 글(전쟁사 7권 1장) 말고는 거의 모두 게임용 각색이다.
// 네 조각을 이은 투구와 비늘 갑옷, 어깨에 걸친 네모 천의 망토, 페르시아의 둥근 모자와 리본은 그때의 유물과 돋을새김을 따랐다.

const folds = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2);
const pleats = (x, y) => (Math.floor(x + y * 0.22) % 9 === 0 ? -1.2 : 0.15);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const slats = (x, y) => (Math.floor(y) % 7 === 0 ? -1.6 : (Math.floor(x) + (Math.floor(y / 7) % 2) * 2) % 5 === 0 ? -1 : 0.3);

// ---- 옷

const chest = [[8, 104], [12, 84], [32, 73], [64, 73], [84, 84], [88, 104]];
// 작은 쇳조각을 이은 갑옷
export const lamellae = (metal, trim = INK.bronze) => (p) => {
  p.paint(curve(chest), metal, { tone: 0.2, detail: slats }).paint(curve([[34, 74], [48, 88], [62, 74], [66, 79], [48, 95], [30, 79]]), trim, { tone: 0.7 });
  for (const side of [-1, 1]) for (const k of [0, 1, 2]) p.paint(shape([[48 + side * (28 + k * 5), 78 + k * 3], [48 + side * (33 + k * 5), 80 + k * 3], [48 + side * (34 + k * 6), 104], [48 + side * (29 + k * 6), 104]], { round: 0.3 }), k % 2 ? trim : INK.cream, { tone: 0.4 - k * 0.2 });
};
// 오른쪽 어깨에서 고리로 묶은 긴 망토. mark는 앞에 덧댄 네모 천
export const cloak = (cloth, mark = null, inner = (p) => p.paint(curve(chest), INK.cream, { tone: 0.2, detail: pleats })) => (p, team) => {
  inner(p, team);
  p.paint(curve([[2, 104], [6, 84], [26, 73], [44, 77], [62, 82], [70, 76], [78, 79], [76, 92], [70, 104]]), cloth ?? team, { tone: 0.2, detail: pleats });
  if (mark) p.paint(shape([[26, 88], [52, 90], [52, 104], [24, 104]], { round: 0.15 }), mark, { tone: 0.5, detail: (x, y) => (Math.floor(x) % 6 < 1 || Math.floor(y) % 6 < 1 ? -1 : 0.4) });
  p.paint(ellipse(71, 79, 5, 5), INK.bronze, { tone: 1 }).paint(ellipse(71, 79, 2.6, 2.6), INK.rome, { tone: 1 });
  for (const x of [68, 72, 76]) p.paint(limb(x, 84, 0.9, x, 92, 0.9), INK.bronze, { tone: 0.8 });
};
export const furs = (cloth, trim = INK.hide) => (p) => {
  p.paint(curve(chest), cloth, { tone: 0.1, detail: folds });
  p.paint(curve([[2, 104], [6, 82], [28, 70], [46, 80], [40, 92], [24, 104]]), trim, { tone: 0.4, detail: tuft }).paint(curve([[94, 104], [90, 82], [68, 70], [50, 80], [56, 92], [72, 104]]), trim, { tone: 0.1, detail: tuft });
};
// 고트 사람의 독수리 걸쇠
const eagle = (inner) => (p, team, skin) => {
  inner(p, team, skin);
  for (const [x, turn] of [[27, 1], [69, -1]]) {
    p.paint(curve([[x - 6 * turn, 78], [x, 74], [x + 6 * turn, 80], [x + 3 * turn, 92], [x, 97], [x - 4 * turn, 90]]), INK.bronze, { tone: 1 });
    p.paint(ellipse(x, 83, 2.4, 2.8), INK.rome, { tone: 1 }).paint(ellipse(x + turn, 90, 1.6, 2), INK.rome, { tone: 0.6 }).dot(INK.water, 4, x - 2 * turn, 77, 1, 1);
  }
};
// 페르시아의 소매 긴 겉옷과 구슬 목걸이
export const caftan = (cloth, trim = INK.bronze) => (p) => {
  p.paint(curve(chest), cloth, { tone: 0.2, detail: (x, y) => (Math.hypot((x % 12) - 6, (y % 12) - 6) < 2.6 ? 1.3 : Math.floor(y + x * 0.3) % 9 === 0 ? -0.9 : 0) });
  p.paint(shape([[43, 80], [53, 80], [55, 104], [41, 104]], { round: 0.1 }), trim, { tone: 0.7 });
  for (let k = 0; k < 9; k++) p.paint(ellipse(28 + k * 5, 77 + Math.sin((k / 8) * Math.PI) * 9, 2.6, 2.6), k % 2 ? INK.snow : trim, { tone: 1 });
};
export const linen = (cloth) => (p) => p.paint(curve(chest), cloth, { tone: 0.2, detail: pleats }).paint(curve([[36, 74], [48, 84], [60, 74], [57, 73], [48, 79], [39, 73]]), INK.skin, { tone: 0.2 });
export const jewels = (p) => {
  p.paint(curve([[8, 104], [12, 84], [30, 74], [66, 74], [84, 84], [88, 104]]), INK.byzantium, { tone: 0, detail: pleats });
  p.paint(curve([[16, 90], [28, 75], [48, 82], [68, 75], [80, 90], [66, 98], [48, 101], [30, 98]]), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 7 === 0 ? -1 : 0.3) });
  for (const [x, y, ink] of [[24, 86, INK.leaf], [33, 91, INK.rome], [48, 94, INK.leaf], [63, 91, INK.rome], [72, 86, INK.leaf]]) p.paint(ellipse(x, y, 3.2, 3.6), ink, { tone: 1 });
  for (let x = 18; x < 80; x += 5) p.paint(ellipse(x, 99 - Math.abs(x - 48) * 0.22, 1.7, 1.9), INK.snow, { tone: 1 });
};

// ---- 투구와 모자

// 네 조각의 쇠를 띠로 이은 투구. 볼가리개와 목을 덮는 쇠그물이 달렸다.
export const spangen = ({ metal = INK.steel, band = INK.bronze, plume = null, cheeks = true, nasal = false } = {}) => (p, team) => {
  if (cheeks) for (const side of [-1, 1]) {
    p.paint(curve([[48 + side * 19, 32], [48 + side * 28, 36], [48 + side * 30, 66], [48 + side * 19, 74], [48 + side * 21, 52]]), INK.iron, { tone: side < 0 ? 0 : -0.4, detail: rings });
    p.paint(curve([[48 + side * 18, 34], [48 + side * 25, 36], [48 + side * 24, 56], [48 + side * 18, 61]]), metal, { tone: side < 0 ? 0.6 : 0.1 });
  }
  if (plume) p.paint(curve([[46, -2], [38, -12], [22, -14], [12, -4], [10, 14], [18, 2], [30, -4], [42, 4]]), plume, { tone: 0.6, detail: strands });
  p.paint(curve([[24, 33], [27, 16], [37, 4], [48, -4], [59, 4], [69, 16], [72, 33], [48, 29]]), metal, { tone: 0.4 });
  p.paint(curve([[44.5, -3], [51.5, -3], [52, 14], [51, 32], [45, 32], [44, 14]]), band, { tone: 0.9 }).paint(limb(28, 16, 2, 35, 30, 2), band, { tone: 0.6 }).paint(limb(68, 16, 2, 61, 30, 2), band, { tone: 0.3 });
  p.paint(limb(24, 31, 3, 72, 31, 3), band, { tone: 0.8 }).paint(ellipse(48, -4, 3, 2.6), band, { tone: 1 });
  for (const x of [28, 35, 42, 54, 61, 68]) p.dot(band, 4, x, 30, 1, 1);
  if (nasal) p.paint(limb(48, 30, 1.7, 48, 52, 1.5), band, { tone: 1 });
};
// 앞뒤로 등마루가 솟은 뒷날의 로마 투구
export const ridge = ({ metal = INK.iron, trim = INK.bronze, crest = null } = {}) => (p) => {
  if (crest) p.paint(curve([[24, 20], [26, 0], [38, -14], [58, -14], [71, 0], [73, 18], [62, 4], [48, -2], [34, 6]]), crest, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.1 : 0.3) });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 32], [48 + side * 26, 35], [48 + side * 24, 60], [48 + side * 15, 68], [48 + side * 19, 48]]), metal, { tone: side < 0 ? 0.4 : -0.1 }).paint(limb(48 + side * 24.6, 38, 1, 48 + side * 22, 58, 1), trim, { tone: 0.7 });
  p.paint(curve([[24, 33], [26, 17], [38, 5], [58, 5], [70, 17], [72, 33], [48, 28]]), metal, { tone: 0.5 }).paint(curve([[45, 2], [51, 2], [52, 30], [44, 30]]), trim, { tone: 0.8 });
  p.paint(limb(25, 32, 2.4, 71, 32, 2.4), trim, { tone: 0.7 });
  for (const x of [36, 60]) p.paint(ellipse(x, 23, 2.6, 1.8), trim, { tone: 0.4 }).dot(INK.black, 1, x - 1, 23, 2, 1);
};
// 짧게 앞으로 빗어 자른 머리. 산비탈레 모자이크 속 사람들처럼
export const fringe = (hair, band = null) => (p) => {
  p.paint(curve([[24, 46], [21, 26], [32, 9], [50, 5], [67, 11], [76, 28], [72, 47], [69, 34], [58, 28], [44, 27], [32, 31], [27, 37]]), hair, { tone: 0.4, detail: strands });
  p.paint(curve([[28, 34], [34, 22], [50, 17], [66, 23], [70, 35], [60, 31], [48, 30], [36, 32]]), hair, { tone: 0.8, edge: false, detail: strands });
  if (band) p.paint(limb(25, 28, 2.2, 72, 29, 2.2), band, { tone: 0.9 });
};
export const curled = (hair, band = null) => (p) => {
  p.paint(curve([[23, 46], [18, 28], [28, 8], [48, 2], [70, 9], [79, 29], [73, 47], [69, 33], [56, 26], [38, 27], [28, 34]]), hair, { tone: 0.4, detail: frizz });
  if (band) p.paint(limb(24, 29, 2.2, 72, 29, 2.2), band, { tone: 0.9 });
};
export const bald = (hair) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 28], [48 + side * 27, 34], [48 + side * 25, 52], [48 + side * 20, 50]]), hair, { tone: side < 0 ? 0.4 : 0, detail: strands }); };
// 황제와 황후의 관. 귀 옆으로 진주 줄을 늘어뜨린다.
export const pearls = (gem, tall = false) => (p) => {
  for (const side of [-1, 1]) for (const k of [0, 1]) for (let y = 38; y < 72 - k * 8; y += 5) p.paint(ellipse(48 + side * (25 + k * 5), y, 1.9, 2.1), INK.snow, { tone: 1 });
  p.paint(shape([[23, 32], [21, tall ? 2 : 14], [34, tall ? 6 : 15], [48, tall ? -4 : 11], [62, tall ? 6 : 15], [75, tall ? 2 : 14], [73, 32], [48, 28]], { round: 0.3 }), INK.bronze, { tone: 0.8 });
  for (let x = 25; x < 74; x += 5) p.paint(ellipse(x, 30, 1.8, 1.9), INK.snow, { tone: 1 }).paint(ellipse(x, 17, 1.6, 1.7), INK.snow, { tone: 0.8 });
  for (const [x, ink] of [[34, INK.leaf], [48, gem], [62, INK.leaf]]) p.paint(ellipse(x, 23, 3.6, 4), ink, { tone: 1 });
};
// 부푼 머리를 감싼 황후와 귀부인의 머리싸개
export const roll = (cloth, hair = null) => (p) => {
  if (hair) p.paint(curve([[24, 44], [22, 28], [34, 20], [62, 20], [74, 28], [72, 44], [66, 33], [48, 27], [30, 33]]), hair, { tone: 0.4, detail: strands });
  p.paint(curve([[18, 34], [14, 18], [28, 3], [48, -1], [68, 3], [82, 18], [78, 34], [64, 23], [48, 20], [32, 23]]), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.8 - y * 0.8 + 60) % 9 === 0 ? -1.3 : 0.2) });
  for (const x of [24, 36, 48, 60, 72]) p.paint(ellipse(x, 22 - Math.cos((x - 48) / 22) * 7 + 5, 1.9, 2), INK.snow, { tone: 1 });
};
// 훈족의 정수리를 묶은 머리와 털모자
export const topknot = (hair, band) => (p) => {
  p.paint(ellipse(48, -2, 7, 9), hair, { tone: 0.5, detail: strands }).paint(limb(42, 5, 2, 54, 5, 2), band, { tone: 0.9 });
  p.paint(curve([[25, 42], [23, 22], [34, 9], [48, 5], [62, 9], [73, 22], [71, 42], [64, 27], [48, 22], [32, 27]]), hair, { tone: 0.3, detail: strands });
  p.paint(curve([[70, 34], [80, 46], [80, 72], [74, 76], [73, 54]]), hair, { tone: -0.1, detail: strands });
};
export const shaggy = (cap, brim = INK.hide) => (p) => {
  p.paint(curve([[28, 24], [32, 4], [46, -8], [60, -4], [68, 10], [69, 24], [48, 20]]), cap, { tone: 0.5, detail: folds });
  p.paint(curve([[18, 40], [18, 24], [32, 16], [48, 15], [64, 16], [78, 24], [78, 40], [64, 32], [48, 30], [32, 32]]), brim, { tone: 0.4, detail: tuft });
};
// 산사람의 둥근 털실 모자
export const knit = (cloth, band) => (p) => {
  p.paint(curve([[24, 34], [26, 15], [38, 4], [58, 4], [70, 15], [72, 34], [48, 29]]), cloth, { tone: 0.4, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 3)) % 4 === 0 ? -1.1 : 0.3) });
  p.paint(limb(24, 31, 3.4, 72, 31, 3.4), band, { tone: 0.6, detail: (x) => (Math.floor(x) % 6 < 2 ? -1.4 : 0.3) });
};
// 사산 사람의 둥글고 높은 모자. 뒤로 주름진 리본이 날린다.
export const kulah = ({ cloth, band = INK.bronze, ball = null, hair = INK.hair, mark = null } = {}) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 28], [48 + side * 32, 32], [48 + side * 37, 48], [48 + side * 32, 62], [48 + side * 22, 58], [48 + side * 21, 42]]), hair, { tone: side < 0 ? 0.3 : -0.1, detail: frizz });
  for (const [dx, len] of [[74, 26], [80, 34]]) p.paint(curve([[70, 28], [dx + 6, 22], [dx + 16, 30 + len * 0.3], [dx + 10, 30 + len], [dx, 28 + len * 0.7], [72, 34]]), band, { tone: 0.3, detail: folds });
  if (ball) p.paint(ellipse(48, -7, 9, 9), ball, { tone: 0.5, detail: folds });
  p.paint(curve([[25, 33], [26, 14], [35, 2], [48, -2], [61, 2], [70, 14], [71, 33], [48, 28]]), cloth, { tone: 0.5, detail: (x, y) => (Math.hypot((x % 11) - 5.5, (y % 10) - 5) < 1.8 ? 1.4 : 0) });
  p.paint(limb(24, 31, 3, 72, 31, 3), band, { tone: 0.9 });
  for (let x = 27; x < 72; x += 5) p.paint(ellipse(x, 31, 1.6, 1.7), INK.snow, { tone: 1 });
  if (mark) p.paint(curve([[41, 24], [38, 10], [48, 15], [58, 10], [55, 24], [48, 21]]), INK.bronze, { tone: 1 }).paint(ellipse(48, 19, 2.4, 2.8), mark, { tone: 1 });
};
// 얼굴까지 쇠그물로 덮은 불사대의 투구
export const veiled = (metal, band) => (p) => {
  spangen({ metal, band })(p);
  p.paint(curve([[27, 50], [34, 56], [48, 58], [62, 56], [69, 50], [70, 72], [60, 84], [48, 87], [36, 84], [26, 72]]), INK.iron, { tone: 0.2, detail: rings });
};
// 길게 늘어뜨린 머리와 금띠
export const banded = (hair, band = INK.bronze) => (p) => { locks(p, hair); p.paint(limb(24, 29, 2.4, 72, 29, 2.4), band, { tone: 0.9 }); };
const crownG = (hair, gem) => (p) => {
  locks(p, hair);
  p.paint(shape([[23, 32], [23, 19], [73, 19], [73, 32], [48, 28]], { round: 0.15 }), INK.bronze, { tone: 0.9 });
  for (const [x, ink] of [[29, INK.water], [38, INK.rome], [48, gem], [58, INK.rome], [67, INK.water]]) p.paint(ellipse(x, 24, 2.6, 3), ink, { tone: 1 });
  for (const x of [34, 48, 62]) p.paint(ellipse(x, 16, 2.4, 2.8), INK.snow, { tone: 0.9 });
};
export const desert = (cloth, cord) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 12], [48 + side * 29, 24], [48 + side * 32, 62], [48 + side * 36, 90], [48 + side * 18, 92], [48 + side * 22, 60], [48 + side * 21, 36]]), cloth, { tone: side < 0 ? 0.3 : -0.2, detail: strands });
  p.paint(curve([[23, 40], [22, 22], [33, 8], [48, 4], [63, 8], [74, 22], [73, 40], [64, 30], [48, 26], [32, 30]]), cloth, { tone: 0.6, detail: folds }).paint(limb(23, 27, 2.4, 73, 27, 2.4), cord, { tone: 0.6 });
};

// ---- 손에 든 것

export const shieldB = (cloth, mark = INK.bronze) => (p) => p.paint(ellipse(88, 74, 17, 25), cloth, { tone: 0.3 }).paint(ellipse(88, 74, 12, 19), mark, { tone: 0.5 }).paint(ellipse(88, 74, 9.6, 16), cloth, { tone: 0.6 }).paint(ellipse(87, 74, 4, 5.4), INK.steel, { tone: 0.9 });
export const jar = (p) => p.paint(curve([[76, 98], [73, 84], [78, 74], [79, 64], [90, 64], [91, 74], [97, 84], [94, 98]]), INK.water, { tone: 0.7, detail: (x) => (Math.floor(x) % 7 === 0 ? 1.2 : 0) }).paint(limb(77, 64, 2.2, 92, 64, 2.2), INK.bronze, { tone: 0.8 });
export const arrow = (p) => p.paint(limb(86, 12, 1.2, 80, 92, 1.2), INK.leather, { tone: 0.8 }).paint(shape([[87, -2], [91, 12], [82, 12]], { round: 0.3 }), INK.steel, { tone: 1 });
export const trumpet = (p) => p.paint(limb(80, 98, 2, 88, 40, 2.4), INK.bronze, { tone: 0.9 }).paint(shape([[84, 42], [92, 43], [99, 18], [80, 14]], { round: 0.4 }), INK.bronze, { tone: 0.6 });
export const pick = (p) => p.paint(limb(84, 22, 2, 80, 102, 2), INK.leather, { tone: 0.6 }).paint(curve([[68, 32], [82, 20], [98, 24], [99, 30], [84, 27], [72, 36]]), INK.iron, { tone: 0.8 });
export const javelins = (p) => { for (const dx of [0, 6, 12]) p.paint(limb(82 + dx, 10 + dx, 1.3, 76 + dx, 100, 1.3), INK.leather, { tone: 0.6 }).paint(shape([[82.6 + dx, -4 + dx], [86 + dx, 9 + dx], [79 + dx, 9 + dx]], { round: 0.4 }), INK.steel, { tone: 0.9 }); };
export const whip = (p) => p.paint(limb(82, 96, 2.2, 84, 58, 1.8), INK.leather, { tone: 0.6 }).paint(curve([[83, 60], [92, 40], [84, 22], [94, 6], [96, 8], [88, 22], [96, 42], [86, 61]]), INK.leather, { tone: 0.8 });
export const banner = (cloth) => (p) => p.paint(limb(86, -2, 1.7, 82, 102, 1.7), INK.leather, { tone: 0.6 }).paint(shape([[86, 2], [99, 4], [99, 34], [92, 28], [84, 34]], { round: 0.1 }), cloth, { tone: 0.6, detail: folds });
export const purse = (p) => p.paint(curve([[74, 98], [72, 84], [80, 76], [92, 76], [98, 86], [96, 98]]), INK.leather, { tone: 0.5, detail: folds }).paint(limb(78, 76, 1.8, 93, 76, 1.8), INK.bronze, { tone: 1 });
export const wheel = (p) => p.paint(ellipse(86, 76, 16, 18), INK.leather, { tone: 0.5 }).paint(ellipse(86, 76, 11, 13), INK.sand, { tone: 0.3 });
export const patch = (p) => p.paint(limb(26, 34, 1.4, 70, 48, 1.4), INK.black, { tone: 0.6 }).paint(ellipse(59, 46, 7, 6), INK.black, { tone: 0.4 });
export const both = (...parts) => (p, team, skin) => parts.forEach((part) => part(p, team, skin));

const goth = { skin: INK.pale, frame: [22, 74, 13] };

export const BELISARIUS = {
  // ---- 동로마
  // 키가 크고 잘생긴 얼굴, 모자이크 속 장군처럼 짧은 수염. 투구를 벗고 붉은 자줏빛 망토를 걸쳤다.
  belisarius: person({ frame: [20, 74, 11], brow: 0.8, open: 5, thick: 3, nose: 13, beard: 0, hair: INK.leather, lip: 2, under: sword, wear: cloak(INK.byzantium, INK.bronze, lamellae(INK.steel)), hat: fringe(INK.leather) }),
  leonB: person({ skin: INK.tan, frame: [22, 73, 13], brow: 0.2, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 1, hair: INK.ginger, lip: 6, under: shieldB(INK.byzantium), wear: lamellae(INK.leather, INK.cream), hat: ridge({ trim: INK.leather }), over: scarred(31, 52) }),
  procopiusC: person({ skin: INK.tan, frame: [19, 75, 8], brow: 0.4, open: 4, thick: 2, nose: 14, beard: 8, hair: INK.hair, lip: 3, under: quill, wear: cloak(INK.cream, INK.pompey, (p) => p.paint(curve(chest), INK.pompey, { tone: 0.2, detail: pleats })), hat: curled(INK.hair) }),
  antoninaB: person({ skin: INK.pale, frame: [18, 72, 7], brow: 0.6, open: 5, thick: 1, mouth: 'smile', nose: 11, lash: true, hair: INK.ginger, under: jar, wear: cloak(INK.sea, null, jewels), hat: roll(INK.bronze, INK.ginger) }),
  theoctistus: person({ skin: INK.tan, frame: [20, 75, 9], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 10, hair: INK.silver, lip: 4, under: arrow, wear: linen(INK.cream), hat: bald(INK.silver), over: wrinkles }),
  sittas: person({ frame: [21, 73, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 4, hair: INK.hair, under: spear, wear: lamellae(INK.bronze, INK.rome), hat: spangen({ metal: INK.bronze, band: INK.steel, plume: INK.rome }) }),
  buzes: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1.4, open: 4, thick: 3, nose: 13, beard: 3, hair: INK.black, lip: 4, under: shieldB(INK.leaf), wear: lamellae(INK.iron, INK.leaf), hat: curled(INK.black, INK.bronze) }),
  hermogenesD: person({ skin: INK.pale, frame: [21, 75, 11], brow: 0, open: 3, thick: 2, mouth: 'calm', nose: 14, hair: INK.iron, under: book, wear: cloak(INK.snow, INK.byzantium), hat: fringe(INK.iron), over: wrinkles }),
  // 헤룰리는 투구도 갑옷도 없이 두꺼운 겉옷과 방패만으로 싸웠다.
  pharas: person({ skin: INK.pale, frame: [22, 74, 14], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 6, hair: INK.sand, lip: 7, under: shieldB(INK.sand, INK.rome), wear: furs(INK.leaf, INK.leather), hat: hairs(INK.sand) }),
  sunicas: person({ skin: INK.tan, frame: [23, 73, 15], brow: 2.2, open: 3, thick: 4, mouth: 'shout', nose: 10, lip: 9, hair: INK.black, under: spear, wear: furs(INK.rome, INK.hide), hat: topknot(INK.black, INK.bronze), over: scarred(56, 48) }),
  aigan: person({ skin: INK.tan, frame: [22, 72, 14], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 10, lip: 7, hair: INK.black, under: bow, wear: furs(INK.water, INK.leather), hat: shaggy(INK.water) }),
  simmas: person({ skin: INK.tan, frame: [21, 74, 12], brow: 0.8, open: 3, thick: 3, nose: 11, chin: 9, lip: 8, hair: INK.hair, under: bow, wear: furs(INK.adobe, INK.hide), hat: shaggy(INK.rome, INK.leather) }),
  ascan: person({ skin: INK.tan, frame: [20, 72, 11], brow: 1.8, open: 4, thick: 3, mouth: 'frown', nose: 10, lip: 5, hair: INK.black, under: bow, wear: lamellae(INK.leather, INK.hide), hat: topknot(INK.black, INK.rome) }),
  johnNic: person({ frame: [19, 73, 9], brow: 0.6, open: 5, thick: 2, nose: 13, hair: INK.leather, under: spear, wear: lamellae(INK.steel, INK.water), hat: ridge({ metal: INK.steel, crest: INK.water }) }),
  // 목욕탕에서 일하던 씨름꾼
  andreasB: person({ skin: INK.tan, frame: [24, 74, 16], brow: 0.4, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 0, hair: INK.black, wear: linen(INK.sand), hat: bowls(INK.black) }),
  peterS: person({ frame: [23, 73, 14], brow: -0.2, open: 5, thick: 3, mouth: 'frown', nose: 11, lip: 3, hair: INK.hair, under: shieldB(INK.rome), wear: lamellae(INK.iron, INK.sand), hat: spangen({ metal: INK.iron, band: INK.leather }) }),
  mundusH: person({ skin: INK.pale, frame: [23, 75, 15], brow: 1.8, open: 3, thick: 4, nose: 13, beard: 9, hair: INK.iron, lip: 7, under: axe, wear: furs(INK.byzantium, INK.leather), hat: banded(INK.iron) }),
  // 키가 작고 마른 환관 장군
  narsesE: person({ skin: INK.pale, frame: [18, 73, 8], brow: 0.2, open: 4, thick: 1, mouth: 'smile', nose: 13, hair: INK.silver, under: purse, wear: cloak(INK.snow, INK.byzantium, jewels), hat: fringe(INK.silver), over: wrinkles }),
  johnArm: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.2, open: 5, thick: 4, mouth: 'smile', nose: 14, beard: 5, hair: INK.black, lip: 5, under: banner(INK.byzantium), wear: lamellae(INK.steel, INK.byzantium), hat: spangen({ plume: INK.byzantium }) }),
  uliaris: person({ skin: INK.pale, frame: [23, 73, 14], brow: 0, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 3, hair: INK.ginger, lip: 6, under: bow, wear: lamellae(INK.leather, INK.rome), hat: curled(INK.ginger) }),
  solomonB: person({ skin: INK.tan, frame: [22, 75, 11], brow: 1.4, open: 4, thick: 2, mouth: 'frown', nose: 14, hair: INK.iron, under: sword, wear: cloak(INK.rome, null, lamellae(INK.iron)), hat: ridge({ metal: INK.steel, crest: INK.rome }), over: wrinkles }),
  martinusB: person({ frame: [21, 74, 12], brow: 0.8, open: 4, thick: 3, nose: 12, beard: 2, hair: INK.leather, lip: 3, under: spear, wear: lamellae(INK.steel, INK.leaf), hat: spangen({ band: INK.leaf, plume: INK.leaf }) }),
  valerianB: person({ skin: INK.tan, frame: [20, 74, 10], brow: 1, open: 3, thick: 3, nose: 14, beard: 6, hair: INK.black, lip: 4, under: bow, wear: lamellae(INK.bronze, INK.water), hat: spangen({ metal: INK.iron, band: INK.water, cheeks: false }) }),
  althias: person({ skin: INK.tan, frame: [22, 73, 14], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 10, chin: 8, lip: 9, hair: INK.black, under: bow, wear: furs(INK.sand, INK.leather), hat: shaggy(INK.leaf) }),
  ildiger: person({ frame: [19, 72, 9], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 12, hair: INK.sand, under: sword, wear: cloak(INK.leaf, null, lamellae(INK.steel)), hat: curled(INK.sand) }),
  theodorusC: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1.2, open: 3, thick: 4, nose: 13, beard: 7, hair: INK.iron, lip: 5, under: shieldB(INK.water), wear: lamellae(INK.iron, INK.cream), hat: ridge({ metal: INK.bronze, trim: INK.steel }) }),
  ennesI: person({ skin: INK.tan, frame: [21, 73, 13], brow: 1, open: 4, thick: 4, nose: 12, beard: 4, hair: INK.hair, lip: 6, under: pick, wear: furs(INK.adobe, INK.leather), hat: knit(INK.adobe, INK.cream) }),
  magnusB: person({ frame: [20, 74, 11], brow: 1.6, open: 4, thick: 3, mouth: 'frown', nose: 13, lip: 4, hair: INK.leather, under: trumpet, wear: lamellae(INK.steel, INK.rome), hat: ridge({ metal: INK.iron, crest: INK.black }) }),
  photiusB: person({ skin: INK.pale, frame: [18, 71, 8], brow: 0.2, open: 5, thick: 2, nose: 11, hair: INK.ginger, under: spear, wear: cloak(INK.water, null, lamellae(INK.bronze)), hat: fringe(INK.ginger) }),
  // 고트말을 할 줄 아는 트라키아의 고트 사람
  bessasB: person({ skin: INK.pale, frame: [24, 75, 15], brow: 1.2, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 7, hair: INK.silver, lip: 7, under: purse, wear: lamellae(INK.steel, INK.bronze), hat: spangen({ metal: INK.steel, plume: INK.snow }), over: wrinkles }),
  constantinus: person({ skin: INK.tan, frame: [21, 74, 12], brow: 2.4, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 1, hair: INK.black, lip: 3, under: bow, wear: cloak(INK.black, INK.bronze, lamellae(INK.bronze)), hat: spangen({ metal: INK.bronze, band: INK.black, plume: INK.black }) }),
  trajanB: person({ skin: INK.tan, frame: [20, 73, 11], brow: 1.4, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 0, hair: INK.hair, lip: 5, under: bow, wear: lamellae(INK.steel, INK.byzantium), hat: spangen({ metal: INK.steel, band: INK.byzantium, cheeks: false }), over: scarred(56, 40) }),
  visandusV: person({ skin: INK.pale, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, nose: 12, beard: 3, hair: INK.sand, lip: 8, under: spear, wear: lamellae(INK.iron, INK.vandal), hat: hairs(INK.sand), over: both(scarred(56, 40), scarred(30, 52)) }),
  // 이베리아(조지아)의 왕자
  peranius: person({ skin: INK.tan, frame: [21, 75, 11], brow: 1.4, open: 4, thick: 4, nose: 15, beard: 8, hair: INK.black, lip: 6, under: sword, wear: furs(INK.byzantium, INK.hide), hat: kulah({ cloth: INK.rome, hair: INK.black }) }),
  valentinusB: person({ frame: [20, 72, 11], brow: 0.8, open: 5, thick: 3, mouth: 'shout', nose: 12, hair: INK.leather, lip: 2, under: whip, wear: lamellae(INK.leather, INK.water), hat: ridge({ trim: INK.water }) }),
  principius: person({ skin: INK.tan, frame: [23, 75, 14], brow: 1, open: 4, thick: 4, nose: 13, beard: 5, hair: INK.hair, lip: 4, under: shieldB(INK.sand, INK.leaf), wear: lamellae(INK.iron, INK.rome), hat: ridge({ metal: INK.iron, crest: INK.rome }) }),
  tarmutus: person({ skin: INK.tan, frame: [20, 73, 12], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 2, hair: INK.black, lip: 6, under: javelins, wear: furs(INK.leather, INK.hide), hat: knit(INK.rome, INK.black) }),
  mundilas: person({ skin: INK.pale, frame: [21, 73, 12], brow: 1.6, open: 4, thick: 3, nose: 12, lip: 6, hair: INK.ginger, under: sword, wear: lamellae(INK.steel, INK.byzantium), hat: spangen({ metal: INK.iron, nasal: true, plume: INK.byzantium }) }),
  longinusI: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 6, hair: INK.leather, lip: 5, under: javelins, wear: furs(INK.pompey, INK.leather), hat: knit(INK.pompey, INK.bronze) }),
  johnV: person({ frame: [21, 75, 12], brow: 2, open: 3, thick: 3, mouth: 'frown', nose: 14, beard: 0, hair: INK.iron, lip: 2, under: sword, wear: cloak(INK.leather, null, lamellae(INK.steel)), hat: spangen({ metal: INK.steel, band: INK.rome, plume: INK.black }), over: scarred(32, 54) }),
  johnGlut: person({ skin: INK.pale, frame: [27, 77, 18], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 11, beard: 2, hair: INK.leather, lip: 6, under: axe, wear: lamellae(INK.bronze, INK.leather), hat: curled(INK.leather) }),
  arethas: person({ skin: INK.umber, frame: [20, 75, 9], brow: 1, open: 4, thick: 3, nose: 14, beard: 5, hair: INK.black, lip: 5, under: spear, wear: cloak(INK.sand, INK.byzantium), hat: desert(INK.cream, INK.bronze) }),
  goths541: person({ ...goth, brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 6, hair: INK.sand, lip: 7, under: spear, wear: eagle(furs(INK.goth, INK.leather)), hat: spangen({ metal: INK.bronze, band: INK.iron }) }),
  cononI: person({ skin: INK.tan, frame: [24, 73, 16], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 4, hair: INK.iron, lip: 6, under: purse, wear: lamellae(INK.leather, INK.sand), hat: knit(INK.leather, INK.rome) }),
  isaacA: person({ skin: INK.tan, frame: [20, 72, 11], brow: 1.4, open: 5, thick: 4, mouth: 'shout', nose: 14, beard: 3, hair: INK.black, lip: 5, under: sword, wear: lamellae(INK.bronze, INK.black), hat: curled(INK.black, INK.rome) }),
  diogenesB: person({ frame: [20, 74, 11], brow: 0.6, open: 4, thick: 3, nose: 13, beard: 1, hair: INK.hair, lip: 3, under: shieldB(INK.pompey), wear: lamellae(INK.steel, INK.pompey), hat: spangen({ metal: INK.steel, band: INK.pompey, plume: INK.pompey }) }),
  athenodorus: person({ skin: INK.tan, frame: [22, 75, 13], brow: 1, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 9, hair: INK.silver, lip: 7, under: javelins, wear: lamellae(INK.iron, INK.leather), hat: knit(INK.leaf, INK.cream), over: wrinkles }),
  gubulgudu: person({ skin: INK.tan, frame: [22, 74, 13], brow: 1, open: 2, thick: 3, mouth: 'smile', nose: 10, chin: 12, lip: 9, hair: INK.silver, under: bow, wear: furs(INK.byzantium, INK.hide), hat: shaggy(INK.byzantium), over: wrinkles }),
  // ---- 궁정
  justinianE: person({ skin: INK.skin, frame: [22, 73, 12], brow: 0.4, open: 5, thick: 2, mouth: 'calm', nose: 13, lip: 1, hair: INK.leather, wear: cloak(INK.byzantium, INK.bronze, jewels), hat: both(fringe(INK.leather), pearls(INK.rome)) }),
  // 작고 갸름한 얼굴에 큰 눈
  theodoraE: person({ skin: INK.pale, frame: [17, 72, 6], brow: 0.8, open: 6, thick: 1, mouth: 'calm', nose: 12, lash: true, hair: INK.black, wear: jewels, hat: both(roll(INK.byzantium, INK.black), pearls(INK.water, true)) }),
  johnCap: person({ skin: INK.tan, frame: [26, 76, 18], brow: 1.6, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 1, hair: INK.black, lip: 3, under: purse, wear: cloak(INK.leaf, INK.bronze), hat: fringe(INK.black) }),
  // ---- 페르시아
  marcherP: person({ skin: INK.tan, frame: [21, 74, 12], brow: 1.4, open: 4, thick: 4, nose: 14, beard: 6, hair: INK.black, lip: 5, under: spear, wear: lamellae(INK.iron, INK.sasan), hat: kulah({ cloth: INK.leather, hair: INK.black }) }),
  wreckerP: person({ skin: INK.tan, frame: [23, 75, 14], brow: 2.2, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 9, hair: INK.black, lip: 7, under: pick, wear: caftan(INK.rome), hat: kulah({ cloth: INK.iron, band: INK.rome, hair: INK.black }) }),
  youthP: person({ skin: INK.tan, frame: [18, 71, 8], brow: 1, open: 5, thick: 2, mouth: 'smile', nose: 12, lip: 1, hair: INK.black, under: spear, wear: caftan(INK.water, INK.snow), hat: kulah({ cloth: INK.water, band: INK.snow, hair: INK.black, mark: INK.rome }) }),
  grayRider: person({ skin: INK.tan, frame: [24, 76, 15], brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 14, beard: 12, hair: INK.silver, lip: 9, under: whip, wear: lamellae(INK.steel, INK.bronze), hat: kulah({ cloth: INK.silver, hair: INK.silver }), over: wrinkles }),
  pityaxes: person({ skin: INK.umber, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, mouth: 'shout', nose: 14, beard: 4, hair: INK.black, lip: 6, under: sword, wear: lamellae(INK.bronze, INK.sasan), hat: spangen({ metal: INK.bronze, band: INK.sasan, plume: INK.sasan }) }),
  perozesM: person({ skin: INK.tan, frame: [22, 76, 12], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 15, beard: 11, hair: INK.black, lip: 5, wear: caftan(INK.byzantium), hat: kulah({ cloth: INK.byzantium, ball: INK.snow, hair: INK.black, mark: INK.rome }) }),
  // 애꾸눈 장군
  baresmanas: person({ skin: INK.tan, frame: [23, 75, 15], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 8, hair: INK.iron, lip: 7, under: spear, wear: lamellae(INK.black, INK.bronze), hat: kulah({ cloth: INK.black, hair: INK.iron, mark: INK.leaf }), over: patch }),
  azarethes: person({ skin: INK.tan, frame: [21, 75, 11], brow: 1.2, open: 3, thick: 3, nose: 15, beard: 9, hair: INK.leather, lip: 5, under: bow, wear: caftan(INK.leaf, INK.rome), hat: kulah({ cloth: INK.leaf, band: INK.rome, hair: INK.leather }) }),
  alamundarus: person({ skin: INK.umber, frame: [20, 75, 9], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 15, beard: 7, hair: INK.black, lip: 6, under: sword, wear: caftan(INK.black, INK.rome), hat: desert(INK.black, INK.rome), over: scarred(56, 50) }),
  nabedes: person({ skin: INK.pale, frame: [22, 76, 12], brow: 1, open: 4, thick: 3, nose: 14, beard: 13, hair: INK.iron, lip: 6, under: sword, wear: lamellae(INK.steel, INK.sasan), hat: kulah({ cloth: INK.sasan, ball: INK.bronze, hair: INK.iron, mark: INK.rome }), over: wrinkles }),
  bleschames: person({ skin: INK.tan, frame: [23, 74, 14], brow: 0.8, open: 4, thick: 4, nose: 13, beard: 5, hair: INK.black, lip: 7, under: shieldB(INK.sasan), wear: lamellae(INK.iron, INK.bronze), hat: veiled(INK.steel, INK.bronze) }),
  abandanes: person({ skin: INK.tan, frame: [19, 75, 8], brow: 0, open: 5, thick: 2, mouth: 'calm', nose: 14, chin: 11, lip: 4, hair: INK.black, under: quill, wear: caftan(INK.sand, INK.sasan), hat: kulah({ cloth: INK.cream, band: INK.sasan, hair: INK.black }) }),
  // ---- 반달
  ammatas: person({ skin: INK.pale, frame: [19, 72, 10], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 12, lip: 4, hair: INK.sand, under: sword, wear: cloak(INK.vandal, null, lamellae(INK.steel)), hat: banded(INK.sand) }),
  gibamundus: person({ skin: INK.pale, frame: [20, 72, 11], brow: 0.8, open: 5, thick: 3, nose: 12, beard: 0, hair: INK.ginger, lip: 5, under: shieldB(INK.vandal), wear: mail, hat: spangen({ metal: INK.bronze, band: INK.vandal }) }),
  gelimer: person({ skin: INK.pale, frame: [21, 75, 11], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 8, hair: INK.sand, lip: 5, wear: cloak(INK.vandal, INK.rome, jewels), hat: crownG(INK.sand, INK.leaf) }),
  tzazo: person({ skin: INK.pale, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, nose: 13, beard: 6, hair: INK.leather, lip: 7, under: sword, wear: lamellae(INK.steel, INK.vandal), hat: spangen({ plume: INK.vandal, nasal: true }) }),
  // ---- 고트
  panormusG: person({ ...goth, brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 8, hair: INK.ginger, lip: 7, under: shieldB(INK.goth), wear: eagle(mail), hat: spangen({ band: INK.goth }) }),
  naplesG: person({ ...goth, frame: [23, 75, 14], brow: 1.6, open: 4, thick: 4, nose: 13, beard: 11, hair: INK.iron, lip: 7, under: axe, wear: eagle(furs(INK.goth, INK.hide)), hat: banded(INK.iron), over: wrinkles }),
  vanguardG: person({ ...goth, frame: [20, 73, 11], brow: 2.4, open: 5, thick: 3, mouth: 'shout', nose: 12, lip: 8, hair: INK.sand, under: spear, wear: eagle(lamellae(INK.bronze, INK.goth)), hat: spangen({ metal: INK.bronze, plume: INK.goth, cheeks: false }) }),
  vitiges: person({ ...goth, frame: [23, 76, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 10, hair: INK.leather, lip: 7, under: sword, wear: eagle(cloak(INK.goth, null, lamellae(INK.iron))), hat: crownG(INK.leather, INK.water) }),
  towerG: person({ ...goth, frame: [24, 74, 16], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 7, hair: INK.ginger, lip: 9, under: wheel, wear: eagle(lamellae(INK.steel, INK.leather)), hat: spangen({ metal: INK.steel, nasal: true }) }),
  breachG: person({ ...goth, brow: 2.4, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 5, hair: INK.black, lip: 6, under: pick, wear: eagle(mail), hat: hairs(INK.black), over: scarred(56, 50) }),
  rearG: person({ ...goth, frame: [22, 75, 13], brow: 0.8, open: 4, thick: 4, nose: 13, beard: 9, hair: INK.silver, lip: 8, under: shieldB(INK.goth, INK.rome), wear: eagle(lamellae(INK.iron, INK.goth)), hat: spangen({ metal: INK.iron, band: INK.steel }), over: wrinkles }),
  ambushG: person({ ...goth, frame: [20, 73, 12], brow: 1.4, open: 2, thick: 3, mouth: 'smile', nose: 12, beard: 2, hair: INK.ginger, lip: 7, under: javelins, wear: furs(INK.leaf, INK.leather), hat: banded(INK.ginger, INK.leather) }),
  visandusA: person({ ...goth, frame: [24, 76, 16], brow: 1.8, open: 4, thick: 5, nose: 14, beard: 12, hair: INK.sand, lip: 9, under: sword, wear: eagle(lamellae(INK.bronze, INK.goth)), hat: spangen({ metal: INK.iron, plume: INK.snow }) }),
  osdas: person({ ...goth, frame: [23, 74, 15], brow: 2.6, open: 4, thick: 5, mouth: 'shout', nose: 12, beard: 8, hair: INK.ginger, lip: 8, under: spear, wear: eagle(furs(INK.rome, INK.hide)), hat: hairs(INK.ginger), over: scarred(31, 50) }),
  ruderic: person({ ...goth, brow: 1.6, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 4, hair: INK.leather, lip: 9, under: axe, wear: eagle(lamellae(INK.leather, INK.goth)), hat: spangen({ metal: INK.steel, band: INK.leather, cheeks: false }) }),
  stormG: person({ ...goth, frame: [21, 73, 13], brow: 2.2, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 3, hair: INK.sand, lip: 6, under: axe, wear: eagle(mail), hat: banded(INK.sand, INK.goth) }),
  bannerG: person({ ...goth, frame: [19, 72, 10], brow: 1.2, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 5, hair: INK.sand, under: banner(INK.goth), wear: eagle(cloak(INK.snow, null, lamellae(INK.bronze))), hat: spangen({ metal: INK.bronze, band: INK.bronze, plume: INK.goth }) }),
  totila: person({ ...goth, frame: [20, 74, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 3, hair: INK.sand, lip: 5, under: spear, wear: eagle(cloak(INK.goth, INK.bronze, lamellae(INK.bronze))), hat: crownG(INK.sand, INK.rome) }),
  matasuntha: person({ skin: INK.pale, frame: [18, 71, 7], brow: 0.8, open: 5, thick: 1, mouth: 'frown', nose: 11, lash: true, hair: INK.ginger, wear: eagle(linen(INK.goth)), hat: both(roll(INK.snow, INK.ginger), hairs(INK.ginger)) }),
  stephanusN: person({ skin: INK.tan, frame: [20, 74, 9], brow: -1, open: 5, thick: 2, mouth: 'frown', nose: 13, beard: 2, hair: INK.leather, wear: cloak(INK.adobe, null), hat: curled(INK.leather) }),
  // ---- 반란군과 코트리구르
  hypatius: person({ skin: INK.pale, frame: [21, 74, 11], brow: -1.2, open: 6, thick: 2, mouth: 'frown', nose: 13, hair: INK.silver, wear: cloak(INK.byzantium, INK.bronze), hat: both(fringe(INK.silver), (p) => p.paint(limb(25, 27, 3, 72, 27, 3), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 5 < 2 ? -1.6 : 0.4) })), over: wrinkles }),
  // 앞머리를 짧게 자르고 뒤를 길게 기른 경기장 젊은이의 머리
  greenLeader: person({ skin: INK.tan, frame: [20, 73, 12], brow: 2.4, open: 5, thick: 3, mouth: 'shout', nose: 12, beard: 5, hair: INK.hair, lip: 7, under: axe, wear: cloak(INK.leaf, null), hat: both(hairs(INK.hair), fringe(INK.hair)) }),
  turnedGuard: person({ frame: [22, 74, 14], brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 13, hair: INK.iron, lip: 3, under: shieldB(INK.mutiny), wear: lamellae(INK.bronze, INK.mutiny), hat: ridge({ metal: INK.bronze, crest: INK.mutiny }) }),
  stotzas: person({ skin: INK.tan, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 2, hair: INK.leather, lip: 5, under: sword, wear: lamellae(INK.leather, INK.mutiny), hat: spangen({ metal: INK.iron, band: INK.mutiny }), over: scarred(32, 52) }),
  zabergan: person({ skin: INK.tan, frame: [23, 74, 14], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 11, chin: 10, lip: 11, hair: INK.black, under: bow, wear: both(furs(INK.steppe, INK.hide), (p) => p.paint(limb(30, 80, 2.2, 66, 80, 2.2), INK.bronze, { tone: 1 })), hat: shaggy(INK.bronze, INK.black) }),
  kutrigurV: person({ skin: INK.tan, frame: [21, 73, 13], brow: 2.6, open: 4, thick: 4, mouth: 'shout', nose: 10, lip: 8, hair: INK.black, under: whip, wear: furs(INK.leather, INK.hide), hat: topknot(INK.black, INK.steppe), over: both(scarred(30, 52), scarred(58, 50)) }),
};
