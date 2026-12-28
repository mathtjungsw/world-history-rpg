import { INK } from './palette.js';
import { SIZE, curve, ellipse, limb, shape } from './pixels.js';
import { both, jar, lamellae, shieldB, whip } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { frizz, scales, strands } from './portrait-parts.js';
import { axe } from './portraits-jeanne.js';
import { bow, scarred, spear, wrinkles } from './portraits-saladin.js';

// 투트모세 3세 편의 인물. 왕과 여왕, 센무트처럼 조각상이 남은 사람은 그 차림을 따르고, 얼굴 생김은 모두 게임용 각색이다.
// 이집트 사람은 가발과 넓은 목걸이, 눈가의 먹을, 시리아 사람은 긴 머리의 띠와 술 달린 옷을 무덤 벽화에서 따왔다.
// 미탄니의 비늘 투구와 비늘 갑옷은 누지에서 나온 청동 비늘을 따랐다.

const pleats = (x, y) => (Math.floor(x + y * 0.22) % 8 === 0 ? -1.2 : 0.15);
const folds = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2);
const beads = (x, y) => ((Math.floor(y) % 5 === 0) ? -1.5 : Math.floor(x + (Math.floor(y / 5) % 2) * 2) % 4 === 0 ? -1.1 : 0.4);
const twist = (x, y) => (Math.floor(y + (Math.floor(x / 5) % 2) * 2) % 4 === 0 ? -1.2 : Math.floor(x) % 5 === 0 ? -1 : 0.3);
const rings = (x, y) => (Math.hypot((((x + (Math.floor(y / 8) % 2) * 4) % 8) + 8) % 8 - 4, ((y + 80) % 8) - 4) < 2 ? 1.7 : 0);
const spots = (x, y) => (Math.hypot(((x + (Math.floor(y / 9) % 2) * 5) % 10) - 5, (y % 9) - 4.5) < 2.4 ? -2.6 : 0.4);
const chest = [[8, 104], [12, 84], [32, 74], [64, 74], [84, 84], [88, 104]];
const nothing = () => {};

// ---- 옷

// 색 구슬을 겹겹이 꿴 넓은 목걸이
const collar = (inks = [INK.kemet, INK.rome, INK.leaf], rim = INK.bronze) => (p) => {
  const row = (r, ink, w) => { for (let k = -10; k <= 10; k += 1) { const a = (k / 10) * 1.42; p.paint(ellipse(48 + Math.sin(a) * r * 1.25, 66 + Math.cos(a) * r * 0.86, w, w * 1.25, -a * 50), ink, { tone: 0.9 }); } };
  p.paint(curve([[16, 80], [34, 73], [48, 80], [62, 73], [80, 80], [70, 93], [48, 100], [26, 93]]), rim, { tone: 0.2 });
  row(35, rim, 2.7); row(29.5, inks[0], 2.6); row(24, inks[1], 2.5); row(18.5, inks[2], 2.4); row(13.5, rim, 2);
};
// 한쪽 어깨에 걸친 얇은 아마 옷
const linen = (skin, cloth = INK.snow, neck = collar()) => (p, team) => {
  p.paint(curve(chest), skin, { tone: 0.1 });
  p.paint(curve([[2, 104], [8, 84], [28, 74], [44, 76], [62, 90], [76, 104]]), cloth, { tone: 0.4, detail: pleats });
  neck?.(p, team);
};
const sheer = (cloth = INK.snow, neck = collar()) => (p, team) => { p.paint(curve([[4, 104], [9, 84], [30, 74], [66, 74], [87, 84], [92, 104]]), cloth, { tone: 0.4, detail: pleats }); neck?.(p, team); };
// 가죽에 청동 비늘을 꿰맨 갑옷
const scaled = (metal, trim, neck = null) => (p, team) => {
  p.paint(curve([[8, 104], [11, 85], [30, 74], [66, 74], [85, 85], [88, 104]]), metal, { tone: 0.2, detail: scales });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 34, 89, 14, 12), metal, { tone: side < 0 ? 0.5 : -0.1, detail: scales }).paint(limb(48 + side * 24, 99, 2, 48 + side * 44, 96, 2), trim ?? team, { tone: 0.7 });
  p.paint(curve([[32, 75], [48, 85], [64, 75], [67, 80], [48, 92], [29, 80]]), trim ?? team, { tone: 0.6 });
  neck?.(p, team);
};
// 사제가 어깨에 두르는 표범 가죽
const leopard = (skin) => (p, team) => {
  linen(skin)(p, team);
  p.paint(curve([[62, 74], [80, 80], [90, 92], [92, 104], [40, 104], [54, 90]]), INK.yellow, { tone: 0.4, detail: spots });
  p.paint(ellipse(50, 97, 7, 6), INK.yellow, { tone: 0.8 }).dot(INK.black, 1, 47, 96, 2, 2).dot(INK.black, 1, 52, 96, 2, 2).dot(INK.rome, 1, 49, 100, 2, 1);
};
// 몸에 비스듬히 감고 가장자리에 술을 단 시리아의 긴 옷
const fringed = (cloth, trim) => (p, team) => {
  p.paint(curve(chest), trim, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 9 < 2 ? -1.4 : Math.hypot((x % 10) - 5, (y % 9) - 5) < 1.6 ? 1.2 : 0.1) });
  p.paint(curve([[2, 104], [7, 84], [26, 74], [40, 75], [58, 88], [88, 98], [90, 104]]), cloth ?? team, { tone: 0.3, detail: folds });
  for (let k = 0; k < 12; k += 1) { const [x, y] = [40 + k * 4.3, 76 + k * 2 + (k > 5 ? -(k - 5) * 0.4 : 0)]; p.paint(limb(x, y, 1.1, x - 1.4, y + 6, 0.9), INK.bronze, { tone: 0.8 }); }
};
const cloakS = (cloth) => (p, team) => { p.paint(curve(chest), INK.hide, { tone: 0.1, detail: folds }); p.paint(curve([[0, 104], [6, 82], [28, 71], [48, 80], [58, 92], [54, 104]]), cloth ?? team, { tone: 0.3, detail: (x, y) => (Math.floor(y - x * 0.4 + 40) % 9 < 3 ? -1.4 : 0.3) }); };

// ---- 가발과 관

const cobra = (p, x = 48, y = 20) => p.paint(limb(x, y + 8, 2.6, x, y, 2.6), INK.bronze, { tone: 1 }).paint(ellipse(x, y - 3, 4.4, 5), INK.bronze, { tone: 1.1 }).paint(ellipse(x, y - 2, 1.6, 2.4), INK.rome, { tone: 1 }).dot(INK.black, 0, x - 2, y - 6, 1, 1).dot(INK.black, 0, x + 1, y - 6, 1, 1);
// 귀를 덮는 가발. long은 어깨까지 내려온 길이, band는 이마의 띠
const wig = ({ hair = INK.black, long = 62, band = null, wide = 0, flower = false } = {}) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 15, 20], [48 + side * (27 + wide), 27], [48 + side * (31 + wide), 46], [48 + side * (30 + wide), long], [48 + side * 19, long + 1], [48 + side * 20, 40]]), hair, { tone: side < 0 ? 0.4 : 0, detail: twist });
  p.paint(curve([[20 - wide, 40], [21 - wide, 20], [33, 7], [48, 3], [63, 7], [75 + wide, 20], [76 + wide, 40], [68, 34], [48, 32], [28, 34]]), hair, { tone: 0.7, detail: twist });
  if (band) { p.paint(limb(23 - wide, 28, 2.6, 73 + wide, 28, 2.6), band, { tone: 1 }); for (const x of [32, 40, 48, 56, 64]) p.paint(ellipse(x, 28, 1.8, 2), x % 16 ? INK.rome : INK.kemet, { tone: 1 }); }
  if (flower) p.paint(limb(48, 24, 1.3, 46, 14, 1.1), INK.leaf, { tone: 0.6 }).paint(curve([[36, 6], [42, 16], [48, 18], [54, 15], [58, 5], [52, 9], [47, 1], [42, 9]]), INK.pompey, { tone: 1.4 });
};
// 금줄과 푸른 줄이 번갈아 놓인 왕의 두건
const nemes = (stripe = INK.kemet, cloth = INK.bronze) => (p) => {
  const across = (x, y) => Math.floor(y + Math.abs(x - 48) * 0.32) % 7 < 3;
  for (const side of [-1, 1]) {
    const lappet = shape([[48 + side * 17, 32], [48 + side * 36, 58], [48 + side * 27, 66], [48 + side * 25, 98], [48 + side * 13, 98], [48 + side * 20, 64]], { round: 0.4 });
    p.paint(lappet, cloth, { tone: side < 0 ? 0.6 : 0.2 }).paint(lappet, stripe, { tone: side < 0 ? 0.7 : 0.3, edge: false, clip: (x, y) => (y > 64 ? Math.floor(y) % 7 < 3 : across(x, y)) });
  }
  const crown = curve([[24, 38], [22, 22], [33, 9], [48, 5], [63, 9], [74, 22], [72, 38], [60, 31], [48, 29], [36, 31]]);
  p.paint(crown, cloth, { tone: 0.7 }).paint(crown, stripe, { tone: 0.8, edge: false, clip: across });
  p.paint(curve([[25, 34], [36, 28], [48, 26], [60, 28], [71, 34], [70, 38], [60, 32], [48, 30], [36, 32], [26, 38]]), INK.bronze, { tone: 1.1 });
  cobra(p);
};
// 싸울 때 쓰는 푸른 관
const warCrown = (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 26], [48 + side * 29, 18], [48 + side * 27, 40], [48 + side * 22, 56], [48 + side * 18, 44]]), INK.kemet, { tone: side < 0 ? 0 : -0.5, detail: rings });
  p.paint(curve([[25, 34], [18, 19], [22, 8], [36, 1], [48, -1], [60, 1], [74, 8], [78, 19], [71, 34], [48, 27]]), INK.kemet, { tone: 0.5, detail: rings });
  p.paint(curve([[18, 19], [30, 11], [48, 8], [66, 11], [78, 19], [66, 15], [48, 12], [30, 15]]), INK.kemet, { tone: 1.2, edge: false });
  p.paint(curve([[24, 34], [36, 27], [48, 25], [60, 27], [72, 34], [71, 39], [60, 32], [48, 30], [36, 32], [25, 39]]), INK.bronze, { tone: 1.1 });
  cobra(p);
};
// 왕비의 독수리 관과 두 깃
const queenly = (hair = INK.black) => (p) => {
  for (const x of [40, 56]) p.paint(ellipse(x, 1, 7, 14), INK.bronze, { tone: 0.8, detail: (px, y) => (Math.floor(y + Math.abs(px - x) * 0.8) % 4 === 0 ? -1.1 : 0.3) });
  wig({ hair, long: 88 })(p);
  p.paint(curve([[23, 44], [20, 26], [32, 11], [48, 7], [64, 11], [76, 26], [73, 44], [66, 30], [48, 25], [30, 30]]), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.6) % 6 === 0 ? -1.4 : 0.2) });
  p.paint(limb(33, 9, 2, 63, 9, 2), INK.rome, { tone: 0.8 });
  cobra(p, 48, 17);
};
// 민머리에 오른쪽만 땋아 늘인 아이의 머리
const sidelock = (tie = INK.bronze) => (p) => {
  p.paint(curve([[62, 18], [74, 22], [80, 40], [78, 62], [82, 74], [74, 78], [68, 68], [70, 44], [64, 30]]), INK.black, { tone: 0.6, detail: twist });
  p.paint(limb(68, 24, 2.4, 77, 28, 2.4), tie, { tone: 1 }).paint(limb(70, 64, 2, 80, 64, 2), tie, { tone: 1 });
};
// 띠를 두른 시리아 사람의 긴 머리
const flowing = (hair = INK.black, band = INK.snow, cone = false) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 18], [48 + side * 28, 26], [48 + side * 31, 48], [48 + side * 34, 70], [48 + side * 25, 78], [48 + side * 19, 62], [48 + side * 21, 40]]), hair, { tone: side < 0 ? 0.4 : 0, detail: frizz });
  p.paint(curve([[22, 40], [20, 22], [32, 8], [48, 4], [64, 8], [76, 22], [74, 40], [66, 31], [48, 26], [30, 31]]), hair, { tone: 0.6, detail: frizz });
  if (cone) p.paint(shape([[24, 28], [30, 14], [45, 1], [51, 1], [66, 14], [72, 28], [48, 23]], { round: 0.8 }), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(x) % 10 === 0 ? -1.1 : 0.1) }).paint(ellipse(48, 1, 3.4, 3.2), team, { tone: 1 });
  p.paint(limb(23, 28, 2.8, 73, 28, 2.8), band ?? team, { tone: 0.9 });
};
// 비늘을 이어 목까지 덮은 미탄니의 투구와 말총 술
const scaleHelm = ({ metal = INK.bronze, tail = null, rim = null, gold = false } = {}) => (p, team) => {
  p.paint(curve([[50, 0], [62, -4], [80, 2], [90, 18], [92, 42], [84, 30], [76, 16], [62, 8]]), tail ?? team, { tone: 0.6, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 30], [48 + side * 28, 34], [48 + side * 32, 66], [48 + side * 22, 78], [48 + side * 20, 54]]), metal, { tone: side < 0 ? 0.3 : -0.2, detail: scales });
  p.paint(curve([[23, 34], [25, 17], [37, 5], [48, 0], [59, 5], [71, 17], [73, 34], [48, 27]]), metal, { tone: 0.6, detail: scales });
  p.paint(limb(24, 31, 3, 72, 31, 3), rim ?? team, { tone: 0.8 }).paint(ellipse(48, 1, 3, 3), INK.bronze, { tone: 1 });
  if (gold) for (const x of [32, 40, 48, 56, 64]) p.paint(shape([[x, 18 - (x === 48 ? 4 : 0)], [x + 3.6, 28], [x - 3.6, 28]], { round: 0.3 }), INK.bronze, { tone: 1.3 });
};
// 목덜미까지 늘어뜨린 샤수의 머릿수건
const wrapped = (cloth, cord) => (p, team) => {
  p.paint(curve([[70, 22], [86, 34], [92, 60], [86, 82], [78, 80], [80, 56], [70, 36]]), cloth ?? team, { tone: 0, detail: folds });
  p.paint(curve([[21, 38], [19, 20], [32, 5], [50, 1], [66, 6], [77, 20], [76, 38], [62, 31], [48, 28], [32, 31]]), cloth ?? team, { tone: 0.5, detail: (x, y) => (Math.floor(y - x * 0.45 + 60) % 8 < 3 ? -1.5 : 0.3) });
  p.paint(limb(22, 30, 2.4, 74, 30, 2.4), cord, { tone: 0.8 });
};
const cropped = (hair = INK.black) => (p) => p.paint(curve([[25, 42], [23, 24], [34, 11], [48, 8], [62, 11], [73, 24], [71, 42], [66, 31], [48, 26], [30, 31]]), hair, { tone: 0.5, detail: frizz });

// ---- 얼굴 위에 더하는 것

const kohl = (p) => { for (const side of [-1, 1]) { const x = 48 + side * 10; p.line(INK.black, 0, x + side * 4.4, 47, x + side * 7.4, 48.4, 1).line(INK.black, 0, x - side * 4, 45.6, x + side * 4, 45, 0.8); } };
const royalBeard = (p) => { p.paint(curve([[43.5, 72], [52.5, 72], [51.5, 92], [48, 96], [44.5, 92]]), INK.kemet, { tone: 0, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1.4 : 0.3) }); for (const side of [-1, 1]) p.line(INK.black, 0, 48 + side * 5, 71, 48 + side * 18, 56, 0.8); };
const earrings = (ink = INK.bronze) => (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 60, 4, 4.4), ink, { tone: 1 }).paint(ellipse(48 + side * 24, 60, 1.6, 1.9), INK.kemet, { tone: 0.6 }); };

// 목에 건 금 사자와 금 파리
const goldFly = (p) => { for (const [x, y] of [[35, 95], [61, 95]]) { p.paint(ellipse(x - 3.6, y + 3, 2.6, 5.4, 24), INK.bronze, { tone: 1.2 }).paint(ellipse(x + 3.6, y + 3, 2.6, 5.4, -24), INK.bronze, { tone: 1 }).paint(ellipse(x, y - 2, 2.6, 3), INK.bronze, { tone: 1.4 }); } p.paint(ellipse(48, 96, 6, 4), INK.bronze, { tone: 1.3 }).paint(ellipse(42.5, 93, 3.4, 3.4), INK.bronze, { tone: 1.5 }); };

// ---- 손에 든 것

const khopesh = (p) => p.paint(curve([[88, -4], [97, 8], [96, 26], [86, 40], [84, 58], [79, 58], [80, 38], [89, 24], [90, 10], [83, 2]]), INK.bronze, { tone: 0.9 }).paint(limb(81.5, 56, 2.4, 80, 78, 2.6), INK.leather, { tone: 0.6 }).paint(limb(76, 58, 1.8, 87, 58, 1.8), INK.bronze, { tone: 1.2 });
const scroll = (p) => { p.paint(shape([[72, 74], [94, 68], [98, 92], [76, 98]], { round: 0.15 }), INK.sand, { tone: 0.9 }).paint(limb(71, 74, 3, 75, 99, 3), INK.sand, { tone: 0.4 }).paint(limb(95, 67, 3, 98, 92, 3), INK.sand, { tone: 0.3 }); for (let y = 0; y < 5; y += 1) for (let x = 0; x < 4; x += 1) p.dot((x + y) % 4 ? INK.black : INK.rome, 1, 77 + x * 4.4 + y * 0.6, 77 + y * 3.8 - x * 1.2, 2.4, 1.4); };
const reed = (p) => { p.paint(shape([[80, 46], [94, 46], [94, 98], [80, 98]], { round: 0.15 }), INK.leather, { tone: 0.8 }).paint(ellipse(87, 54, 3.6, 3.6), INK.black, { tone: 0.6 }).paint(ellipse(87, 64, 3.6, 3.6), INK.rome, { tone: 0.8 }).paint(limb(85, 72, 1, 84, 94, 1), INK.sand, { tone: 1 }).paint(limb(90, 70, 1, 90, 94, 1), INK.sand, { tone: 1 }); };
const flail = (p) => { p.paint(limb(84, 44, 2, 80, 102, 2.2), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(y) % 8 < 3 ? -2 : 0.3) }); for (const [x, y] of [[74, 66], [80, 70], [86, 72]]) p.paint(limb(84, 44, 1.2, x + 6, y, 1.4), INK.bronze, { tone: 0.8 }).paint(ellipse(x + 6.4, y + 3, 2, 4), INK.kemet, { tone: 1 }); };
const crook = (p) => p.paint(limb(84, 30, 2.3, 82, 104, 2.4), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(y) % 9 < 4 ? -2.2 : 0.3) }).paint(curve([[82, 32], [82, 18], [90, 12], [97, 20], [94, 30], [91, 28], [92, 20], [89, 17], [86, 21], [87, 32]]), INK.bronze, { tone: 1.1 });
const staff = (p) => p.paint(limb(86, 2, 2, 82, 104, 2.2), INK.leather, { tone: 0.8 }).paint(ellipse(86, 1, 4, 4), INK.bronze, { tone: 1 });
const oarN = (p) => p.paint(limb(86, 18, 2, 80, 104, 2.2), INK.leather, { tone: 0.7 }).paint(curve([[86, -12], [93, 0], [91, 18], [86, 26], [81, 18], [80, 0]]), INK.sand, { tone: 0.7 }).paint(ellipse(86, 4, 3, 3.4), INK.kemet, { tone: 0.9 });
const cedar = (p) => { p.paint(limb(86, 30, 3, 83, 104, 3.6), INK.leather, { tone: 0.5 }); for (const [y, w] of [[2, 6], [14, 10], [27, 13]]) p.paint(curve([[86 - w, y + 9], [86, y - 6], [86 + w, y + 9], [86, y + 6]]), INK.leaf, { tone: 0.5, detail: strands }); };
const plumb = (p) => p.paint(shape([[86, 40], [98, 84], [93, 84], [86, 56], [79, 84], [74, 84]], { round: 0.2 }), INK.sand, { tone: 0.8 }).paint(limb(78, 74, 1.8, 94, 74, 1.8), INK.sand, { tone: 0.5 }).paint(limb(86, 48, 0.6, 86, 74, 0.6), INK.black, { tone: 1 }).paint(ellipse(86, 79, 2.6, 3.4), INK.bronze, { tone: 1 });
const goldVase = (p) => p.paint(curve([[78, 98], [74, 82], [80, 72], [78, 62], [94, 62], [92, 72], [98, 82], [94, 98]]), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(y) % 9 === 0 ? -1.4 : 0.2) }).paint(curve([[76, 62], [70, 50], [76, 44], [80, 52], [84, 60]]), INK.bronze, { tone: 1.1 }).paint(curve([[78, 46], [84, 36], [90, 40], [84, 42], [81, 48]]), INK.bronze, { tone: 0.8 }).dot(INK.black, 0, 75, 49, 1.6, 1.6);
const goldBag = (p) => p.paint(curve([[74, 98], [73, 84], [81, 76], [91, 76], [98, 86], [97, 98]]), INK.leather, { tone: 0.6, detail: folds }).paint(curve([[76, 78], [80, 68], [87, 65], [94, 70], [96, 79]]), INK.bronze, { tone: 1.3, detail: beads });
const lapis = (p) => p.paint(shape([[72, 92], [76, 72], [88, 66], [98, 78], [97, 96], [80, 100]], { round: 0.2 }), INK.kemet, { tone: 0.6, detail: (x, y) => ((Math.floor(x * 3 + y * 7) % 23) === 0 ? 3 : 0) }).dot(INK.bronze, 4, 82, 78, 2, 2).dot(INK.bronze, 4, 90, 86, 2, 1.4).dot(INK.bronze, 4, 79, 90, 1.4, 2);
const wheat = (p) => { for (const [x, t] of [[78, -8], [84, 0], [90, 7]]) p.paint(limb(x, 42, 0.9, 84, 104, 1), INK.yellow, { tone: 0.6 }).paint(ellipse(x, 32, 3.4, 11, t), INK.yellow, { tone: 0.9, detail: (px, y) => (Math.floor(y + Math.abs(px - x)) % 4 === 0 ? -1.3 : 0.3) }); };
const pierced = (p) => { p.paint(shape([[74, 20], [96, 20], [96, 52], [74, 52]], { round: 0.1 }), INK.bronze, { tone: 0.4 }).paint(limb(66, 40, 1.3, 99, 30, 1.3), INK.sand, { tone: 1 }).paint(shape([[99, 26], [99, 34], [92, 32]], { round: 0.2 }), INK.iron, { tone: 1 }); p.paint(limb(84, 52, 2, 83, 104, 2), INK.leather, { tone: 0.6 }); };
const lotus = (p) => p.paint(limb(84, 104, 1.6, 86, 56, 1.4), INK.leaf, { tone: 0.6 }).paint(curve([[74, 38], [81, 56], [87, 60], [93, 55], [99, 38], [92, 46], [87, 34], [81, 46]]), INK.pompey, { tone: 1.5 });
const herb = (p) => p.paint(ellipse(86, 90, 12, 9), INK.adobe, { tone: 0.6 }).paint(limb(75, 84, 2, 97, 84, 2), INK.adobe, { tone: 1 }).paint(curve([[78, 84], [76, 66], [84, 74], [88, 60], [90, 75], [98, 68], [94, 84]]), INK.leaf, { tone: 0.7 });
const roundShield = (p, team) => p.paint(ellipse(88, 78, 16, 17), INK.leather, { tone: 0.5 }).paint(ellipse(88, 78, 11, 12), team, { tone: 0.6 }).paint(ellipse(88, 78, 4, 4.4), INK.bronze, { tone: 1.2 });
const hideShield = (p) => p.paint(curve([[70, 104], [70, 66], [78, 54], [90, 54], [99, 66], [99, 104]]), INK.snow, { tone: 0.3, detail: (x, y) => (Math.sin(x * 0.3 + 1) * Math.cos(y * 0.23) > 0.3 ? -3 : 0.3) }).paint(ellipse(85, 78, 4, 4.4), INK.bronze, { tone: 1 });
const reins = (p) => { whip(p); for (const y of [92, 97]) p.paint(limb(54, y, 1.1, 99, y - 10, 1.1), INK.leather, { tone: 0.9 }); };

const T = INK.tan;
const E = (more) => person({ skin: T, ...more, over: more.over ? both(kohl, more.over) : kohl });

// 쿠시 왕의 낮은 모자와 두 코브라. 자세와 배색은 게임용이다.
const kushCap = (p) => {
  p.paint(curve([[24,34],[24,18],[34,8],[48,5],[62,8],[72,18],[72,34],[48,30]]), INK.kemet, {tone:0.3,detail:beads});
  p.paint(limb(24,31,3,72,31,3), INK.bronze, {tone:0.8});
  for (const x of [43,53]) cobra(p,x,22);
};

export const THUTMOSE = {
  piye: E({skin:INK.umber,frame:[22,75,11],open:4,brow:1.5,thick:3,nose:12,under:bow,wear:linen(INK.umber,INK.cream,collar([INK.rome,INK.leaf,INK.kemet])),hat:kushCap}),
  piyeGuard: E({skin:INK.umber,frame:[23,76,14],open:4,brow:1.8,thick:3,under:hideShield,wear:linen(INK.umber,INK.cream,null),hat:cropped()}),
  piyeBow: E({skin:INK.umber,frame:[19,73,10],open:5,brow:1.2,nose:13,under:bow,wear:linen(INK.umber,INK.sand,null),hat:wig({long:44,band:INK.rome})}),
  piyeScout: E({skin:INK.umber,frame:[18,72,10],open:4,brow:0.7,nose:14,wear:linen(INK.umber,INK.cream,null),hat:cropped(),over:earrings(INK.snow)}),
  piyeAid: E({skin:INK.umber,frame:[21,78,13],open:3,brow:0.3,nose:13,wear:linen(INK.umber,INK.snow,null),hat:cropped(INK.silver),over:wrinkles}),
  ahmoseI: E({frame:[20,75,10],brow:1.4,open:4,nose:14,under:bow,wear:linen(T),hat:nemes()}),
  ahmoseIGuard: E({frame:[22,76,13],brow:1.8,open:4,thick:3,under:hideShield,wear:linen(T,INK.sand,null),hat:wig({long:54})}),
  ahmoseIBow: E({frame:[19,73,9],brow:1.1,open:5,nose:11,under:bow,wear:linen(T,INK.cream,null),hat:cropped()}),
  ahmoseIScout: E({frame:[20,71,10],brow:1.4,open:5,nose:13,wear:linen(T,INK.snow,null),hat:wig({long:52,band:INK.kemet})}),
  ahmoseIAid: E({frame:[21,75,12],brow:0.3,open:3,nose:13,wear:linen(T,INK.cream,null),hat:wig({long:65}),over:scroll}),
  // ---- 이집트
  // 데이르 엘바하리 조각상의 부드러운 얼굴과 매부리코. 싸움터의 푸른 관
  ramesses: E({frame:[22,75,12],brow:1.2,open:4,nose:16,thick:3,under:reins,wear:linen(T,INK.cream,collar()),hat:warCrown}),
  ramessesGuard: E({frame:[22,74,12],brow:1.1,open:3,nose:12,under:hideShield,wear:linen(T),hat:wig({long:50})}),
  ramessesBow: E({frame:[20,71,10],brow:.5,open:5,nose:13,wear:linen(T),hat:wig({long:61,band:INK.rome})}),
  ramessesScout: E({frame:[19,73,9],brow:1.6,open:4,nose:12,under:reins,wear:scaled(INK.leather,INK.kemet),hat:wig({long:52,band:INK.cream})}),
  ramessesAid: E({frame:[21,74,13],brow:.6,open:4,nose:15,under:scroll,wear:linen(T),hat:wig({long:64}),over:wrinkles}),
  thutmose: E({ frame: [20, 73, 10], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 14, under: khopesh, wear: scaled(INK.bronze, INK.kemet, collar()), hat: warCrown }),
  tjaneni: E({ frame: [18, 74, 8], brow: -0.4, open: 5, thick: 1, nose: 12, under: scroll, wear: linen(T), hat: wig({ long: 58 }) }),
  thutyG: E({ frame: [21, 75, 12], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 2, under: staff, wear: linen(T, INK.cream, collar([INK.rome, INK.kemet, INK.bronze])), hat: wig({ long: 70, band: INK.bronze, wide: 1 }), over: wrinkles }),
  amenemheb: E({ frame: [22, 73, 14], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 11, under: khopesh, wear: both(scaled(INK.leather, INK.kemet), goldFly), hat: wig({ long: 50 }), over: scarred(58, 54) }),
  pekhsukher: E({ frame: [21, 74, 11], brow: 1.8, open: 4, thick: 3, nose: 12, under: reins, wear: scaled(INK.bronze, INK.rome), hat: wig({ long: 54, band: INK.rome }) }),
  nehiK: E({ skin: INK.umber, frame: [20, 74, 10], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 11, chin: 1, under: goldBag, wear: linen(INK.umber, INK.snow, collar([INK.bronze, INK.kemet, INK.bronze])), hat: wig({ long: 46, band: INK.bronze }), over: earrings() }),
  amenmoseC: E({ frame: [23, 74, 15], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 12, under: hideShield, wear: scaled(INK.leather, INK.cream), hat: wig({ long: 56, band: INK.cream }) }),
  yamunedjeh: E({ frame: [19, 73, 9], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 12, under: spear, wear: linen(T, INK.snow, collar([INK.leaf, INK.kemet, INK.rome])), hat: wig({ long: 62, band: INK.leaf }) }),
  nebamunC: E({ frame: [22, 76, 12], brow: 0, open: 3, thick: 3, mouth: 'smile', nose: 14, hair: INK.silver, chin: 1, under: oarN, wear: linen(T, INK.cream), hat: wig({ hair: INK.iron, long: 48 }), over: wrinkles }),
  nebamunD: E({ frame: [19, 74, 9], brow: -0.8, open: 4, thick: 2, mouth: 'smile', nose: 12, under: herb, wear: sheer(INK.snow, collar([INK.leaf, INK.sand, INK.leaf])), hat: nothing }),
  intefH: E({ frame: [20, 75, 10], brow: 1.2, open: 4, thick: 2, nose: 14, chin: 2, under: reins, wear: scaled(INK.bronze, INK.leaf, collar([INK.leaf, INK.rome, INK.leaf])), hat: wig({ long: 66, band: INK.bronze }) }),
  // 사막 순찰대를 이끈 메자이의 대장. 머리에 깃을 꽂았다.
  dediM: E({ skin: INK.umber, frame: [21, 73, 12], brow: 1.6, open: 4, thick: 3, nose: 10, under: bow, wear: both(linen(INK.umber, INK.sand, null), goldFly), hat: (p) => { p.paint(ellipse(66, -2, 4.6, 15, 16), INK.snow, { tone: 0.8, detail: strands }); cropped()(p); p.paint(limb(24, 28, 2.6, 72, 28, 2.6), INK.rome, { tone: 0.9 }); }, over: earrings(INK.snow) }),
  montuiywy: E({ frame: [22, 72, 13], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 10, under: jar, wear: linen(T), hat: wig({ long: 44, wide: 2 }) }),
  sennefer: E({ frame: [21, 75, 11], brow: 0.4, open: 3, thick: 2, nose: 13, under: cedar, wear: linen(T, INK.snow, collar([INK.leaf, INK.leaf, INK.bronze])), hat: wig({ long: 72, wide: 1 }), over: earrings() }),
  minmoseB: E({ frame: [23, 76, 14], brow: 0.8, open: 4, thick: 4, nose: 13, under: plumb, wear: linen(T, INK.sand), hat: wig({ hair: INK.hair, long: 52 }) }),
  soldierChariot(p, team) { person({ skin: INK.tan, frame: [20, 72, 11], brow: 1, open: 4, thick: 2, under: reins, wear: scaled(INK.leather, null), hat: (q, t) => (t === INK.kemet ? wig({ long: 50, band: t })(q) : t === INK.mitanni ? scaleHelm()(q, t) : flowing(INK.black, null)(q, t)) })(p, team); },
  // ---- 카데시
  kadeshKing: person({ skin: T, frame: [21, 75, 11], brow: 2, open: 4, thick: 3, mouth: 'frown', nose: 15, hair: INK.black, beard: 7, lip: 3, under: staff, wear: fringed(null, INK.pompey), hat: flowing(INK.black, INK.bronze, true) }),
  arunaG: person({ skin: T, frame: [19, 73, 10], brow: 1.8, open: 3, thick: 3, nose: 13, hair: INK.hair, beard: 1, under: bow, wear: cloakS(INK.leather), hat: flowing(INK.hair, INK.adobe) }),
  taanachKing: person({ skin: T, frame: [23, 74, 13], brow: 1, open: 4, thick: 4, mouth: 'shout', nose: 13, hair: INK.black, beard: 4, under: reins, wear: fringed(INK.yellow, INK.rome), hat: flowing(INK.black, INK.bronze) }),
  kadeshNobleA: person({ skin: T, frame: [22, 76, 12], brow: 1.2, open: 3, thick: 3, nose: 14, hair: INK.silver, beard: 6, lip: 4, under: spear, wear: scaled(INK.bronze, null), hat: flowing(INK.silver, INK.rome) }),
  kadeshNobleB: person({ frame: [18, 71, 9], brow: 1.4, open: 6, thick: 2, mouth: 'shout', nose: 11, hair: INK.ginger, chin: 2, under: khopesh, wear: scaled(INK.leather, null), hat: flowing(INK.ginger, INK.snow) }),
  kadeshGate: person({ skin: T, frame: [24, 75, 16], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12, hair: INK.black, beard: 2, under: roundShield, wear: scaled(INK.bronze, INK.black), hat: flowing(INK.black, null, true), over: scarred(38, 53) }),
  // ---- 가나안과 바닷가
  megiddoKing: person({ skin: T, frame: [20, 76, 9], brow: -1, open: 4, thick: 2, mouth: 'frown', nose: 14, hair: INK.iron, beard: 9, under: staff, wear: fringed(INK.leaf, INK.cream), hat: flowing(INK.iron, INK.bronze), over: wrinkles }),
  yenoamChief: person({ skin: T, frame: [22, 73, 13], brow: 0.6, open: 4, thick: 4, nose: 12, hair: INK.black, beard: 3, under: spear, wear: cloakS(INK.water), hat: wrapped(INK.water, INK.cream) }),
  nugesChief: person({ frame: [21, 74, 12], brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 13, hair: INK.leather, beard: 5, lip: 5, under: axe, wear: fringed(INK.adobe, INK.sand), hat: flowing(INK.leather, INK.leaf) }),
  herenkeruChief: person({ skin: T, frame: [19, 75, 8], brow: 0.8, open: 3, thick: 2, nose: 15, hair: INK.black, chin: 9, under: bow, wear: cloakS(INK.leaf), hat: flowing(INK.black, INK.yellow) }),
  tunipGarrison: person({ skin: T, frame: [23, 74, 15], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 11, hair: INK.black, beard: 0, under: roundShield, wear: scaled(INK.iron, null), hat: flowing(INK.black, INK.iron, true) }),
  portChief: person({ skin: T, frame: [21, 73, 11], brow: -0.4, open: 5, thick: 3, nose: 13, hair: INK.hair, beard: 2, lip: 6, under: oarN, wear: fringed(INK.sea, INK.cream), hat: wrapped(INK.sea, INK.bronze) }),
  arvadKing: person({ skin: T, frame: [22, 76, 11], brow: 1, open: 4, thick: 2, mouth: 'smile', nose: 14, hair: INK.black, beard: 8, under: goldVase, wear: fringed(INK.byzantium, INK.snow), hat: flowing(INK.black, INK.bronze, true), over: earrings() }),
  simyraChief: person({ frame: [20, 74, 10], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 14, hair: INK.black, chin: 6, lip: 2, under: khopesh, wear: fringed(INK.rome, INK.sand), hat: flowing(INK.black, INK.sea) }),
  ullazaChief: person({ skin: T, frame: [24, 73, 15], brow: -0.6, open: 6, thick: 3, mouth: 'shout', nose: 11, hair: INK.hair, beard: 4, under: cedar, wear: cloakS(INK.sand), hat: flowing(INK.hair, INK.rome) }),
  tunipPrince: person({ frame: [18, 71, 8], brow: 1, open: 6, thick: 2, nose: 12, hair: INK.black, chin: 0, under: reed, wear: fringed(INK.snow, INK.pompey), hat: flowing(INK.black, INK.bronze), over: earrings() }),
  tunipKing: person({ frame: [21, 76, 11], brow: 0, open: 3, thick: 3, nose: 15, hair: INK.silver, beard: 11, lip: 4, under: staff, wear: fringed(INK.pompey, INK.snow), hat: flowing(INK.silver, INK.bronze, true), over: wrinkles }),
  senzarChief: person({ skin: T, frame: [22, 75, 13], brow: 2.2, open: 3, thick: 4, nose: 13, hair: INK.black, beard: 6, under: spear, wear: scaled(INK.leather, INK.yellow), hat: wrapped(INK.rome, INK.black) }),
  erkatuChief: person({ skin: T, frame: [23, 75, 13], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 14, hair: INK.iron, beard: 3, lip: 6, under: axe, wear: fringed(INK.leather, INK.yellow), hat: flowing(INK.iron, null) }),
  fenkhuChief: person({ skin: T, frame: [20, 72, 12], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 11, hair: INK.ginger, beard: 1, under: shieldB(INK.sea), wear: cloakS(null), hat: flowing(INK.ginger, INK.snow) }),
  // ---- 미탄니와 나하린
  mitanniKing: person({ frame: [20, 75, 10], brow: 1.4, open: 4, thick: 3, nose: 15, hair: INK.black, beard: 6, lip: 3, under: reins, wear: scaled(INK.bronze, INK.mitanni, collar([INK.mitanni, INK.snow, INK.mitanni])), hat: scaleHelm({ tail: INK.snow, rim: INK.mitanni, gold: true }) }),
  mitanniCharioteer: person({ skin: T, frame: [21, 73, 13], brow: 2, open: 4, thick: 3, mouth: 'shout', nose: 12, hair: INK.hair, beard: 1, under: reins, wear: scaled(INK.iron, null), hat: scaleHelm({ metal: INK.iron, tail: INK.rome }) }),
  carchemishKing: person({ frame: [23, 76, 13], brow: 0.4, open: 3, thick: 3, mouth: 'frown', nose: 14, hair: INK.iron, beard: 9, under: goldVase, wear: fringed(INK.water, INK.bronze), hat: flowing(INK.iron, INK.water, true) }),
  aleppoKing: person({ skin: T, frame: [21, 74, 11], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 14, hair: INK.leather, beard: 7, under: whip, wear: fringed(INK.mitanni, INK.yellow), hat: flowing(INK.leather, INK.bronze) }),
  wanCaptain: person({ skin: T, frame: [24, 74, 16], brow: 1.8, open: 3, thick: 4, nose: 12, hair: INK.black, beard: 2, lip: 5, under: spear, wear: lamellae(INK.bronze, INK.leaf), hat: scaleHelm({ tail: INK.leaf, rim: INK.leaf }) }),
  naharinChief: person({ skin: T, frame: [22, 75, 12], brow: 2.4, open: 4, thick: 4, mouth: 'smile', nose: 13, hair: INK.black, beard: 5, lip: 8, under: bow, wear: scaled(INK.leather, INK.rome), hat: scaleHelm({ tail: INK.black, rim: INK.rome }), over: scarred(57, 40) }),
  tikhsiChief: person({ frame: [22, 72, 14], brow: 1.2, open: 5, thick: 4, mouth: 'frown', nose: 11, hair: INK.ginger, beard: 5, under: axe, wear: cloakS(INK.mitanni), hat: flowing(INK.ginger, INK.leather) }),
  // ---- 샤수
  shasuChief: person({ skin: T, frame: [21, 76, 11], brow: 1.4, open: 3, thick: 4, nose: 15, hair: INK.iron, beard: 8, lip: 5, under: spear, wear: cloakS(null), hat: wrapped(INK.cream, INK.shasu), over: wrinkles }),
  shasuScout: person({ skin: INK.umber, frame: [18, 72, 9], brow: 0.6, open: 3, thick: 2, mouth: 'smile', nose: 13, hair: INK.black, chin: 3, under: bow, wear: cloakS(INK.sand), hat: wrapped(null, INK.rome) }),
  // ---- 니이의 늪. 이마가 솟고 귀가 넓은 늙은 코끼리
  niyElephant(p) {
    const hide = INK.herd;
    const wrinkle = (x, y) => (Math.floor(y + Math.sin(x * 0.3) * 2) % 5 === 0 ? -1.1 : 0.2);
    p.paint(shape([[0, 82], [96, 82], [96, SIZE], [0, SIZE]], { round: 0 }), INK.water, { tone: 0.2, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.2) * 1.6) % 5 === 0 ? 1.4 : 0) });
    p.paint(curve([[18, 92], [16, 40], [34, 12], [62, 12], [80, 40], [78, 92]]), hide, { tone: -0.6, detail: wrinkle });
    for (const side of [-1, 1]) {
      p.paint(curve([[48 + side * 20, 20], [48 + side * 40, 14], [48 + side * 47, 36], [48 + side * 40, 62], [48 + side * 28, 70], [48 + side * 20, 48]]), hide, { tone: side < 0 ? 0.3 : -0.1, detail: wrinkle });
      p.paint(curve([[48 + side * 26, 30], [48 + side * 36, 25], [48 + side * 40, 40], [48 + side * 34, 56], [48 + side * 27, 54]]), INK.adobe, { tone: 0.7, edge: false, detail: wrinkle });
    }
    p.paint(curve([[28, 46], [28, 24], [38, 8], [48, 12], [58, 8], [68, 24], [68, 46], [60, 62], [36, 62]]), hide, { tone: 0.6, detail: wrinkle });
    for (const side of [-1, 1]) {
      p.paint(curve([[48 + side * 13, 58], [48 + side * 22, 72], [48 + side * 30, 92], [48 + side * 27, 95], [48 + side * 17, 82], [48 + side * 7, 62]]), INK.cream, { tone: 1 });
      p.paint(ellipse(48 + side * 14, 40, 5, 4), hide, { tone: -1.4 }).paint(ellipse(48 + side * 14, 40, 2.8, 2.4), INK.yellow, { tone: 0.6 }).paint(ellipse(48 + side * 14, 40, 1.4, 1.8), INK.black, { tone: 0 });
    }
    p.paint(curve([[39, 46], [57, 46], [57, 70], [55, 88], [60, 96], [52, 100], [44, 92], [41, 70]]), hide, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.6 : 0.2) });
  },
  // ---- 이야기의 사람들
  thutmoseBoy: E({ frame: [19, 67, 8], brow: -0.6, open: 7, thick: 1, mouth: 'calm', nose: 8, under: lotus, wear: linen(T, INK.snow, collar([INK.kemet, INK.rome, INK.kemet])), hat: sidelock() }),
  isetM: E({ skin: INK.skin, frame: [18, 71, 7], brow: -0.6, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, under: jar, wear: sheer(INK.snow), hat: wig({ long: 88, band: INK.bronze }) }),
  hatshepsutQ: E({ skin: INK.skin, frame: [19, 71, 7], brow: 0.6, open: 5, thick: 1, mouth: 'smile', nose: 11, lash: true, under: both(crook, flail), wear: sheer(INK.snow, collar([INK.kemet, INK.bronze, INK.rome])), hat: nemes(), over: royalBeard }),
  ineniT: E({ frame: [20, 76, 10], brow: -0.2, open: 3, thick: 2, nose: 14, hair: INK.silver, under: scroll, wear: linen(T, INK.cream), hat: wig({ hair: INK.silver, long: 60 }), over: wrinkles }),
  senenmutA: E({ frame: [21, 75, 10], brow: 0.6, open: 4, thick: 2, mouth: 'smile', nose: 16, under: plumb, wear: linen(T, INK.snow, collar([INK.bronze, INK.kemet, INK.bronze])), hat: wig({ long: 64, wide: 2 }), over: wrinkles }),
  ahmosePN: E({ frame: [20, 77, 9], brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 14, hair: INK.silver, chin: 5, under: staff, wear: both(linen(T, INK.cream), goldFly), hat: nothing, over: both(wrinkles, scarred(58, 50)) }),
  puyemreA: E({ frame: [21, 74, 11], brow: 0, open: 4, thick: 1, nose: 12, under: lotus, wear: leopard(T), hat: nothing }),
  menkheperreS: E({ frame: [22, 74, 12], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 11, under: goldVase, wear: leopard(T), hat: wig({ long: 48 }) }),
  rekhmireV: E({ frame: [20, 77, 9], brow: 0.8, open: 4, thick: 2, nose: 13, chin: 1, under: crook, wear: sheer(INK.snow, (p) => p.paint(limb(34, 78, 1.2, 48, 98, 1.2), INK.bronze, { tone: 1 }).paint(limb(62, 78, 1.2, 48, 98, 1.2), INK.bronze, { tone: 1 }).paint(ellipse(48, 99, 4, 4.6), INK.leaf, { tone: 1 })), hat: wig({ long: 66 }) }),
  farmerT: person({ skin: T, frame: [20, 74, 11], brow: -1.2, open: 5, thick: 3, mouth: 'frown', nose: 11, under: wheat, wear: linen(T, INK.sand, null), hat: cropped() }),
  hostageBoy: person({ frame: [19, 67, 9], brow: -0.8, open: 7, thick: 1, mouth: 'smile', nose: 7, under: reed, wear: fringed(INK.canaan, INK.snow), hat: flowing(INK.hair, INK.rome) }),
  assurE: person({ skin: T, frame: [21, 75, 11], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 15, hair: INK.black, beard: 13, lip: 3, under: lapis, wear: fringed(INK.water, INK.rome), hat: (p) => { flowing(INK.black, INK.rome)(p); p.paint(shape([[27, 24], [31, 2], [65, 2], [69, 24], [48, 20]], { round: 0.2 }), INK.cream, { tone: 0.6, detail: pleats }); } }),
  amenhotepB: E({ frame: [20, 70, 10], brow: 1, open: 6, thick: 2, mouth: 'smile', nose: 11, under: pierced, wear: linen(T, INK.snow, collar([INK.rome, INK.bronze, INK.kemet])), hat: both(wig({ long: 44, band: INK.bronze }), (p) => cobra(p)) }),
  meritreQ: E({ skin: INK.skin, frame: [18, 71, 7], brow: 0, open: 5, thick: 1, mouth: 'smile', nose: 10, lash: true, under: lotus, wear: sheer(INK.snow, collar([INK.leaf, INK.rome, INK.kemet])), hat: queenly() }),
};
