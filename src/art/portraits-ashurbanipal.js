import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { both, jar, lamellae } from './portraits-belisarius.js';
import {
  beads, bun, chaldean, cone, crookC, curled, earrings, egyptWig, fillet, flowing, harp, hides, homespun, hood, kandys, kohl, mailed, moonStaff, mop,
  staffB, tablet, tiered, turban, wavy,
} from './portraits-cyrus.js';
import { person } from './portraits-goryeo.js';
import { cup } from './portraits-hanxin.js';
import { frizz, scales, strands } from './portrait-parts.js';
import { bow, scarred, spear, sword, veils, wrinkles } from './portraits-saladin.js';

// 아슈르바니팔 편의 인물. 얼굴 생김은 모두 게임용 각색이다.
// 아시리아의 솟은 왕관과 네모진 곱슬 수염, 수염 없는 환관, 뾰족한 투구, 엘람의 머리띠, 왕비의 성벽 모양 관은 니네베 궁전의 돋을새김에서 따왔다.
// 쿠시 왕의 꼭 맞는 모자와 뱀 두 마리는 누비아의 조각상을 따랐다.

const wide = [[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]];
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const folds = (x, y) => (mod(y + x * 0.35, 6) === 0 ? -1.3 : 0.2);
const tassels = (x, y) => (mod(x, 3) === 0 ? -1.6 : 0.5);
const curls = (x, y) => (Math.hypot(((x + mod(y / 5, 2) * 2.5) % 5) - 2.5, ((y + 60) % 5) - 2.5) < 1 ? 1.4 : -0.4);
const flowers = (x, y) => {
  const [a, b] = [((x + mod(y / 12, 2) * 6) % 12) - 6, ((y + 60) % 12) - 6];
  const r = Math.hypot(a, b);
  return r < 1.3 ? -1.2 : r < 4 && Math.cos(Math.atan2(b, a) * 6) > -0.2 ? 1.9 : 0;
};
const [T, U, W, G, N, R, B, Y] = [INK.tan, INK.umber, INK.snow, INK.bronze, INK.iron, INK.rome, INK.water, INK.yellow];

// ---- 옷

// 장미꽃 무늬에 술을 층층이 두른 임금의 옷
const royal = (cloth = null, sash = R) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.3, detail: flowers });
  p.paint(curve([[22, 76], [36, 73], [82, 95], [78, 104], [62, 104]]), sash, { tone: 0.6, detail: (x, y) => (mod(x - y, 7) < 1 ? 1.6 : 0) });
  for (let k = 0; k < 13; k += 1) p.paint(limb(24 + k * 4.4, 79 + k * 2.3, 1.1, 22 + k * 4.4, 86 + k * 2.3, 0.8), G, { tone: 1 });
  p.paint(curve([[30, 75], [48, 85], [66, 75], [69, 79], [48, 91], [27, 79]]), G, { tone: 1, detail: (x) => (mod(x, 4) === 0 ? -1.4 : 0.4) });
};
// 소매가 짧고 가슴에 술띠를 엇갈려 멘 신하의 옷
const courtly = (cloth = null, fringe = INK.cream) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: folds });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 22, 74], [48 + side * 31, 77], [48 - side * 4, 104], [48 - side * 14, 104]]), fringe, { tone: side < 0 ? 0.6 : 0.2, detail: tassels });
  p.paint(curve([[36, 74], [48, 84], [60, 74], [62, 78], [48, 90], [34, 78]]), G, { tone: 0.8 });
};
// 비늘 갑옷과 어깨를 덮은 천
const corslet = (metal = N, trim = null) => (p, team) => {
  lamellae(metal, G)(p, team);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 24, 75], [48 + side * 40, 81], [48 + side * 46, 94], [48 + side * 45, 104], [48 + side * 32, 104]]), trim ?? team, { tone: side < 0 ? 0.5 : 0.1, detail: folds });
  p.paint(limb(22, 77, 2.8, 72, 102, 2.8), INK.leather, { tone: 0.8 });
};
// 짐승 가죽을 두른 산골의 옷
const pelt = (skin = INK.horse) => (p, team) => {
  p.paint(curve(wide), team, { tone: 0.2, detail: folds });
  p.paint(curve([[0, 104], [4, 82], [24, 73], [40, 74], [56, 92], [58, 104]]), skin, { tone: 0.4, detail: frizz });
  p.paint(ellipse(41, 79, 4.6, 4.6), G, { tone: 1.1 });
};
// 맨어깨에 걸친 천
const bare = (cloth = null) => (p, team, skin = T) => {
  p.paint(curve(wide), T, { tone: 0.2 }).line(T, 0, 34, 92, 47, 95, 1.2).line(T, 0, 62, 92, 49, 95, 1.2);
  p.paint(curve([[50, 104], [62, 86], [66, 73], [80, 77], [92, 86], [95, 104]]), cloth ?? team, { tone: 0.4, detail: folds });
  p.paint(limb(20, 78, 2, 60, 102, 2), INK.leather, { tone: 0.6 });
};
const kushBare = (cloth = null) => (p, team) => { p.paint(curve(wide), INK.mahogany, { tone: 0.2 }); p.paint(curve([[2, 104], [8, 84], [28, 74], [38, 76], [58, 104]]), cloth ?? team, { tone: 0.4, detail: folds }); };

// ---- 머리와 수염

// 네모지게 다듬은 긴 수염. 줄마다 말아 놓았다.
const block = (hair = INK.hair, long = 12) => (p) => {
  p.paint(curve([[26, 52], [27, 66], [34, 75], [33, 80 + long], [48, 83 + long], [63, 80 + long], [62, 75], [69, 66], [70, 52], [62, 58], [56, 66], [48, 67.4], [40, 66], [34, 58]]), hair, { tone: 0.5, detail: curls });
  for (let y = 80; y < 80 + long; y += 7) p.line(hair, 0, 35, y, 61, y, 1.2);
};
const tresses = (hair = INK.hair) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 28], [48 + side * 28, 34], [48 + side * 36, 58], [48 + side * 36, 74], [48 + side * 26, 78], [48 + side * 21, 60], [48 + side * 21, 42]]), hair, { tone: side < 0 ? 0.5 : 0.1, detail: curls }); };
const banded = (band = null, hair = INK.hair) => (p, team) => { tresses(hair)(p); mop(hair, curls)(p); fillet(band)(p, team); };
// 꼭대기가 솟은 임금의 높은 관
const tiara = (cloth = W, band = R) => (p, team) => {
  tresses()(p);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 24, 32], [48 + side * 31, 44], [48 + side * 38, 80], [48 + side * 32, 82], [48 + side * 26, 56]]), band, { tone: side < 0 ? 0.7 : 0.2 });
  p.paint(shape([[42, 2], [47, -10], [49, -10], [54, 2]], { round: 0.6 }), G, { tone: 1.2 });
  p.paint(shape([[22, 35], [28, 2], [48, -2], [68, 2], [74, 35], [48, 27]], { round: 0.3 }), cloth, { tone: 0.5, detail: (x) => (mod(Math.abs(x - 48), 7) === 0 ? -1 : 0.1) });
  p.paint(curve([[22, 37], [48, 29], [74, 37], [73, 28], [48, 20], [23, 28]]), band, { tone: 0.8 }).line(G, 4, 23, 28, 48, 20.6, 1.6).line(G, 4, 48, 20.6, 73, 28, 1.6);
  p.paint(curve([[26, 15], [48, 9], [70, 15], [69, 10], [48, 4], [27, 10]]), G, { tone: 0.9 });
  p.paint(ellipse(48, 22, 7, 7), G, { tone: 1.3 });
  for (let k = 0; k < 8; k += 1) p.paint(ellipse(48 + Math.cos(k * 0.785) * 4.2, 22 + Math.sin(k * 0.785) * 4.2, 1.5, 1.5), W, { tone: 1, edge: false });
  p.paint(ellipse(48, 22, 1.8, 1.8), R, { tone: 1, edge: false });
};
// 고깔 투구
const spike = (metal = N, crest = null) => (p, team) => {
  tresses()(p);
  if (crest) p.paint(curve([[34, 4], [38, -14], [48, -18], [58, -14], [62, 4], [55, -2], [48, -4], [41, -2]]), crest, { tone: 0.7, detail: strands });
  p.paint(curve([[21, 38], [23, 20], [33, 8], [43, -3], [47, -14], [49, -14], [53, -3], [63, 8], [73, 20], [75, 38], [62, 31], [48, 28], [34, 31]]), metal, { tone: 0.6, detail: (x, y) => (mod(y + Math.abs(x - 48) * -0.35 + 60, 11) === 0 ? -1 : 0.1) });
  p.paint(curve([[21, 38], [34, 31], [48, 28], [62, 31], [75, 38], [75, 32], [62, 25], [48, 22], [34, 25], [21, 32]]), G, { tone: 0.9 });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 36], [48 + side * 28, 38], [48 + side * 28, 58], [48 + side * 22, 66], [48 + side * 20, 52]]), metal, { tone: side < 0 ? 0.5 : 0, detail: scales });
};
// 수염을 기르지 않는 궁궐의 신하
const courtier = (band = null, hair = INK.hair) => (p, team) => { banded(band, hair)(p, team); earrings()(p, team); };
// 학자와 사제의 물고기 비늘 모자
const cowl = (cloth, trim = G) => (p, team) => {
  tresses(INK.hair)(p);
  p.paint(curve([[22, 37], [22, 16], [34, 2], [48, -4], [62, 2], [74, 16], [74, 37], [62, 30], [48, 27], [34, 30]]), cloth ?? team, { tone: 0.5, detail: scales });
  p.paint(curve([[22, 38], [48, 29], [74, 38], [74, 32], [48, 23], [22, 32]]), trim, { tone: 0.9 });
};
// 엘람의 머리: 띠를 뒤로 묶어 늘어뜨린다
const elamBand = (band = null, feather = null) => (p, team) => {
  if (feather) for (const [x, turn] of [[40, -14], [54, 12]]) p.paint(ellipse(x, 0, 5, 15, turn), feather, { tone: 0.8, detail: (a, b) => (mod(a + b, 4) === 0 ? -0.9 : 0.3) });
  p.paint(curve([[70, 28], [84, 34], [94, 52], [88, 56], [80, 44], [70, 36]]), band ?? team, { tone: 0.6 }).paint(curve([[70, 30], [80, 42], [84, 62], [78, 64], [74, 48]]), band ?? team, { tone: 0.2 });
  bun()(p);
  mop(INK.hair, frizz)(p);
  fillet(band)(p, team);
};
// 엘람 임금의 둥글고 높은 모자
const crownE = (cloth = null, feather = W) => (p, team) => {
  bun()(p);
  p.paint(curve([[60, 4], [76, -8], [92, -6], [98, 4], [84, 6], [66, 14]]), feather, { tone: 0.7, detail: strands });
  p.paint(curve([[21, 38], [20, 14], [30, -2], [48, -7], [66, -2], [76, 14], [75, 38], [62, 30], [48, 27], [34, 30]]), cloth ?? team, { tone: 0.5, detail: flowers });
  p.paint(curve([[21, 39], [48, 30], [75, 39], [75, 32], [48, 23], [21, 32]]), G, { tone: 0.9 });
};
// 만나이의 반달 볏 투구
const crescentHelm = (metal = G, crest = null) => (p, team) => {
  tresses()(p);
  p.paint(curve([[18, 14], [22, -6], [40, -17], [58, -17], [74, -6], [78, 14], [70, 4], [58, -3], [48, -5], [38, -3], [26, 4]]), crest ?? team, { tone: 0.6, detail: strands });
  p.paint(curve([[21, 38], [22, 18], [33, 4], [48, -1], [63, 4], [74, 18], [75, 38], [62, 31], [48, 28], [34, 31]]), metal, { tone: 0.5, detail: (x, y) => (mod(y, 8) === 0 ? -1 : 0.1) });
  p.paint(curve([[21, 38], [48, 28.6], [75, 38], [75, 32], [48, 22], [21, 32]]), INK.leather, { tone: 0.8 });
};
// 쿠시의 꼭 맞는 모자. 임금은 이마에 뱀 두 마리를 단다.
const kushCap = ({ metal = null, snakes = false, plume = null } = {}) => (p, team) => {
  if (plume) for (const [x, turn] of [[40, -14], [56, 14]]) p.paint(ellipse(x, -1, 5.4, 15, turn), plume, { tone: 0.8, detail: (a, b) => (mod(a + b, 4) === 0 ? -0.9 : 0.3) });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 23, 32], [48 + side * 30, 44], [48 + side * 34, 74], [48 + side * 28, 76], [48 + side * 25, 52]]), team, { tone: side < 0 ? 0.6 : 0.2 });
  p.paint(curve([[22, 42], [22, 20], [33, 7], [48, 3], [63, 7], [74, 20], [74, 42], [66, 32], [48, 27], [30, 32]]), metal ?? INK.hair, { tone: 0.5, detail: metal ? flowers : curls });
  p.paint(curve([[22, 40], [48, 29], [74, 40], [74, 34], [48, 23], [22, 34]]), team, { tone: 0.9 });
  if (snakes) for (const x of [43, 53]) p.paint(limb(x, 30, 2, x, 16, 2.4), G, { tone: 1 }).paint(ellipse(x, 14, 3.6, 4.6), G, { tone: 1.3 }).dot(R, 2, x - 1, 13, 2, 2);
};
// 띠로 묶은 아랍 사람의 긴 머리와 머릿수건
const desert = (band = null) => (p, team) => { flowing(INK.hair, frizz)(p); fillet(band)(p, team); };
const scarf = (cloth = INK.cream, cord = null) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 22], [48 + side * 30, 32], [48 + side * 38, 82], [48 + side * 24, 86], [48 + side * 22, 56]]), cloth, { tone: side < 0 ? 0.4 : -0.1, detail: (x) => (mod(x, 7) === 0 ? -1.2 : 0.2) });
  p.paint(curve([[20, 42], [20, 20], [32, 5], [48, 1], [64, 5], [76, 20], [76, 42], [62, 30], [48, 27], [34, 30]]), cloth, { tone: 0.6, detail: folds });
  for (const y of [0, 5]) p.paint(curve([[21, 31 - y], [48, 22 - y], [75, 31 - y], [75, 28 - y], [48, 19 - y], [21, 28 - y]]), cord ?? team, { tone: 0.9 - y * 0.1, detail: tassels });
};
// 성벽 모양의 왕비 관
const wallCrown = (veil = null) => (p, team) => {
  if (veil) veils(veil)(p, team); else flowing(INK.hair, curls)(p);
  p.paint(shape([[24, 33], [23, 16], [29, 16], [29, 8], [36, 8], [36, 16], [44, 14], [44, 5], [52, 5], [52, 14], [60, 16], [60, 8], [67, 8], [67, 16], [73, 16], [72, 33], [48, 26]], { round: 0.1 }), G, { tone: 0.9, detail: (x, y) => (mod(y, 7) === 0 || mod(x + mod(y / 7, 2) * 4, 8) === 0 ? -0.9 : 0.3) });
  for (const [x, y] of [[33, 24], [48, 20], [63, 24]]) p.paint(ellipse(x, y, 3, 3), x === 48 ? R : B, { tone: 1.1 });
};
const lashes = { lash: true, brow: 0.4, open: 5, thick: 2 };
const oldHair = { hair: INK.silver };

// ---- 손에 든 것과 표식

const stylus = (p) => { tablet(p); p.paint(limb(62, 72, 1.8, 74, 88, 1), INK.bamboo, { tone: 1.2 }).paint(ellipse(63, 74, 4.6, 4), T, { tone: 0.5 }); };
const belt = (p) => { for (const x of [16, 23]) p.paint(limb(x, 104, 1.6, x + 7, 78, 2.2), INK.bamboo, { tone: 1.4 }); };
// 백합과 잔
const lotus = (p) => { p.paint(limb(84, 102, 1.8, 82, 74, 1.5), INK.leaf, { tone: 0.4 }); for (const [dx, t] of [[-6, -26], [6, 26], [0, 0]]) p.paint(ellipse(82 + dx, 66, 3.8, 9.4, t), W, { tone: 0.8 }); p.paint(ellipse(82, 72, 5, 3.4), INK.leaf, { tone: 0.6 }); };
const herbs = (p) => { p.paint(shape([[70, 80], [97, 78], [93, 100], [75, 102]], { round: 0.4 }), INK.terracotta, { tone: 0.5 }); for (const [x, y] of [[74, 70], [80, 64], [87, 66], [93, 72]]) p.paint(limb(83, 82, 1.2, x, y, 1), INK.leaf, { tone: 0.4 }).paint(ellipse(x, y, 4.4, 3, x * 7), INK.leaf, { tone: 0.8 }); };
// 접는 나무 책과 별
const starBook = (p) => { for (const x of [70, 84]) p.paint(shape([[x, 78], [x + 13, 76], [x + 13, 100], [x, 102]], { round: 0.1 }), INK.leather, { tone: 0.7 }).paint(shape([[x + 2, 81], [x + 11, 79.6], [x + 11, 97], [x + 2, 98.6]], { round: 0.1 }), INK.cream, { tone: 0.2, detail: (a, b) => (mod(b, 4) === 0 && mod(a, 3) ? -2 : 0.3) }); star(82, 62)(p); };
const star = (x, y, r = 9) => (p) => { for (let k = 0; k < 8; k += 1) { const a = k * 0.785; p.paint(limb(x, y, 1.8, x + Math.cos(a) * r, y + Math.sin(a) * r, 0.6), G, { tone: 1.2 }); } p.paint(ellipse(x, y, 3.2, 3.2), W, { tone: 1 }); };
const chisel = (p) => p.paint(limb(72, 100, 2.4, 82, 70, 2.2), N, { tone: 0.8 }).paint(limb(88, 98, 2, 92, 62, 2), INK.leather, { tone: 0.7 }).paint(shape([[82, 52], [99, 50], [100, 64], [83, 66]], { round: 0.4 }), INK.leather, { tone: 0.9 });
const waterskin = (p) => p.paint(curve([[68, 102], [66, 86], [76, 76], [90, 74], [99, 84], [98, 102]]), INK.leather, { tone: 0.6, detail: frizz }).paint(limb(74, 78, 3.2, 68, 68, 2.4), INK.leather, { tone: 0.8 }).paint(limb(67, 67, 2, 71, 65, 2), INK.cream, { tone: 0.8 });
const brokenBow = (p) => p.paint(curve([[84, 28], [96, 42], [93, 58], [89, 58], [91, 43], [82, 32]]), INK.leather, { tone: 0.7 }).paint(curve([[88, 70], [94, 74], [88, 96], [80, 104], [78, 101], [86, 90]]), INK.leather, { tone: 0.5 }).line(INK.cream, 3, 83, 30, 76, 62, 1);
const mace = (p) => p.paint(limb(86, 26, 2.2, 82, 104, 2.4), INK.leather, { tone: 0.8 }).paint(ellipse(86, 20, 8, 9), G, { tone: 0.9, detail: (x, y) => (mod(x, 5) === 0 ? -1 : 0.3) });
const oar = (p) => p.paint(limb(84, 40, 2.2, 78, 104, 2.4), INK.leather, { tone: 0.8 }).paint(curve([[80, 42], [80, 14], [86, 4], [93, 14], [90, 44]]), INK.leather, { tone: 1 });
const wound = (p) => { p.paint(limb(18, 82, 1.6, 6, 60, 1.6), INK.leather, { tone: 0.8 }); for (const d of [-3, 3]) p.paint(ellipse(6 + d, 60, 2.4, 6, 28), W, { tone: 0.6 }); };
const sweat = (p) => { for (const [x, y] of [[29, 44], [68, 40]]) p.paint(ellipse(x, y, 1.8, 2.8), B, { tone: 1.3 }); };
const arrowsBack = (p) => { for (const [x, t] of [[10, 0], [17, 4], [24, 8]]) p.paint(limb(x + t, 84, 1.4, x, 48, 1.2), INK.bamboo, { tone: 0.8 }).paint(ellipse(x, 46, 3, 7), W, { tone: 0.6 }); };
const grief = (p) => { for (const x of [36, 60]) p.line(B, 4, x, 50, x - 1, 60, 1.6); };

// ---- 사자
const lionFace = (mane, scar) => (p) => {
  const shag = (x, y) => (Math.sin(Math.atan2(y - 48, x - 48) * 24 + Math.sin(Math.hypot(x - 48, y - 48) * 0.4) * 1.5) > 0.2 ? -1.1 : 0.5);
  const fur = INK.lion;
  if (mane) p.paint(curve([[48, -4], [72, 0], [90, 18], [97, 46], [92, 78], [78, 104], [18, 104], [4, 78], [-1, 46], [6, 18], [24, 0]]), mane, { tone: mane === INK.black ? 1 : 0.4, detail: shag });
  else p.paint(curve([[10, 104], [14, 74], [30, 58], [66, 58], [82, 74], [86, 104]]), fur, { tone: 0, detail: frizz });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 20, 10, 10.6), fur, { tone: side < 0 ? 0.5 : 0.1 }).paint(ellipse(48 + side * 24, 22, 5.6, 6.4), INK.leather, { tone: 0.4 });
  p.paint(curve([[48, 10], [64, 14], [75, 30], [75, 50], [66, 66], [58, 82], [38, 82], [30, 66], [21, 50], [21, 30], [32, 14]]), fur, { tone: 0.6 });
  p.paint(curve([[42, 30], [54, 30], [57, 56], [39, 56]]), fur, { tone: 1.1 });
  for (const side of [-1, 1]) {
    const x = 48 + side * 14;
    p.paint(curve([[x - 7.4, 38 - side * 1.6], [x, 34.6], [x + 7.4, 38 + side * 1.6], [x, 43]]), Y, { tone: 1.1 }).paint(ellipse(x, 38.6, 2.6, 3.4), INK.black, { tone: 0.6, edge: false }).dot(W, 4, x - 1, 37, 1, 1);
    p.paint(limb(x - side * 8, 36, 2, x + side * 8, 30, 1.6), INK.leather, { tone: 0.5 });
    p.line(fur, 1, 48 + side * 5, 30, 48 + side * 9, 20, 1.4);
  }
  p.paint(curve([[30, 60], [38, 54], [48, 56], [58, 54], [66, 60], [64, 70], [48, 68], [32, 70]]), INK.cream, { tone: 0.6 });
  p.paint(curve([[34, 68], [48, 66], [62, 68], [59, 86], [48, 91], [37, 86]]), R, { tone: -0.9 });
  p.paint(curve([[41, 82], [48, 79], [55, 82], [53, 89], [43, 89]]), INK.skin, { tone: 0 });
  for (const side of [-1, 1]) p.paint(shape([[48 + side * 13, 67], [48 + side * 7, 67], [48 + side * 9.6, 79]], { round: 0.3 }), W, { tone: 1.2 }).paint(shape([[48 + side * 11, 87], [48 + side * 6, 88], [48 + side * 8.4, 79]], { round: 0.3 }), W, { tone: 0.9 });
  p.paint(curve([[36, 87], [48, 92], [60, 87], [57, 97], [48, 100], [39, 97]]), INK.cream, { tone: 0.4 });
  p.paint(curve([[40, 53], [56, 53], [53, 60], [48, 63], [43, 60]]), INK.black, { tone: 1 }).line(INK.leather, 0, 48, 62, 48, 67, 1.4);
  for (const side of [-1, 1]) for (const [y, d] of [[60, -3], [63, 0], [66, 3]]) p.dot(INK.leather, 1, 48 + side * 11, y - 1, 1, 1).line(W, 4, 48 + side * 15, y, 48 + side * 32, y + d, 0.7);
  if (scar) for (const d of [0, 5, 10]) p.line(INK.jujube, 2, 60 + d, 18 + d * 0.4, 56 + d, 34 + d, 1.8);
};

const king = { skin: T, frame: [21, 74, 12], thick: 4, nose: 13, open: 4 };
export const ASHURBANIPAL = {
  ashurbanipal: person({ ...king, brow: 1.2, mouth: 'smile', lip: 3, under: arrowsBack, wear: both(royal(), belt), hat: both(block(INK.hair, 14), tiara(), earrings()), over: stylus }),
  // 아시리아의 장수와 총독
  shaNabushu: person({ skin: T, frame: [24, 75, 15], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 11, wear: corslet(G), hat: courtier(), over: mace }),
  nabuSharUsur: person({ skin: INK.pale, frame: [23, 73, 14], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 10, wear: courtly(R), hat: courtier(G), over: tablet }),
  mardukSharUsur: person({ skin: T, frame: [21, 76, 11], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 12, wear: courtly(INK.night), hat: both(courtier(INK.silver), scarred(62, 58)), over: staffB }),
  aqarBel: person({ skin: T, frame: [22, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12, lip: 2, under: spear, wear: corslet(N), hat: both(block(INK.hair, 6), spike(G, R)) }),
  nabuUshabshi: person({ skin: U, frame: [22, 76, 12], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 13, hair: INK.iron, lip: 4, wear: courtly(INK.babylon), hat: both(curled(INK.iron, 9), cone(INK.ashur)), over: tablet }),
  kudurruUruk: person({ skin: T, frame: [20, 73, 11], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 1, wear: corslet(N, INK.babylon), hat: both(curled(INK.hair, 3), cone(INK.babylon, INK.cream)), over: spear }),
  sinTabni: person({ skin: U, frame: [18, 75, 9], brow: -0.8, open: 5, thick: 3, mouth: 'calm', nose: 13, lip: 2, wear: tiered(INK.adobe, INK.ashur), hat: both(wavy(INK.hair, 4), fillet(INK.ashur), mop(INK.hair, curls), fillet(INK.ashur)), over: moonStaff }),
  belIbni: person({ skin: U, frame: [23, 75, 14], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 14, hair: INK.iron, lip: 3, wear: corslet(INK.leather), hat: both(curled(INK.iron, 6), spike(N), scarred(33, 58)), over: bow }),
  mushezib: person({ skin: T, frame: [20, 72, 12], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 1, wear: corslet(N, INK.leaf), hat: both(curled(INK.hair, 0), spike(N, W)), over: spear }),
  balasiA: person({ skin: T, frame: [19, 77, 9], brow: -0.2, open: 3, thick: 3, mouth: 'smile', nose: 15, ...oldHair, lip: 5, wear: courtly(INK.night, W), hat: both(block(INK.silver, 13), cowl(INK.night), wrinkles), over: starBook }),
  nabuAhheEriba: person({ skin: U, frame: [20, 76, 10], brow: 2.2, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: INK.iron, lip: 3, wear: courtly(INK.crown, INK.cream), hat: both(block(INK.iron, 8), cowl(INK.crown), wrinkles), over: star(84, 74, 14) }),
  adadShum: person({ skin: T, frame: [21, 75, 11], brow: -1, open: 4, thick: 3, mouth: 'calm', nose: 13, hair: INK.iron, lip: 3, wear: courtly(R, W), hat: both(curled(INK.iron, 9), cowl(R)), over: staffB }),
  uradNanaya: person({ skin: U, frame: [22, 74, 12], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 12, lip: 2, wear: courtly(W, INK.leaf), hat: both(curled(INK.hair, 4), cowl(W, INK.leaf)), over: herbs }),
  // 왕을 도운 이웃
  ummanigash: person({ skin: T, frame: [21, 73, 12], brow: -0.6, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 1, wear: kandys(INK.elam, INK.cream), hat: both(wavy(INK.hair, 1), crownE(INK.ashur)), over: cup }),
  tammaritu: person({ skin: U, frame: [19, 74, 10], brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 13, lip: 2, wear: kandys(INK.jujube, INK.cream), hat: both(wavy(INK.hair, 3), crownE(INK.elam, R)), over: sword }),
  kamashalta: person({ skin: U, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 13, lip: 2, wear: homespun(INK.terracotta, INK.snow), hat: both(wavy(INK.hair, 5), turban(INK.cream), fillet(R)), over: spear }),
  // 사자
  blackMane: lionFace(INK.black, false),
  scarLioness: lionFace(null, true),
  // 쿠시와 티로스, 만나이
  kushCommander: person({ skin: INK.mahogany, frame: [23, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 11, wear: both(kushBare(), beads([G, R])), hat: both(kushCap({ plume: W }), earrings()), over: spear }),
  kushBowman: person({ skin: INK.umber, frame: [20, 73, 11], brow: 1.2, open: 3, thick: 3, mouth: 'smile', nose: 11, wear: kushBare(INK.hide), hat: both(kushCap({ plume: R }), scarred(35, 57)), over: bow }),
  tantamani: person({ skin: INK.mahogany, frame: [21, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'calm', nose: 12, wear: both(kushBare(W), beads([G, B, R])), hat: both(kushCap({ metal: G, snakes: true }), earrings()), over: (p) => { p.paint(ellipse(48, 98, 6, 7), G, { tone: 1.3 }); } }),
  tyreSally: person({ skin: T, frame: [23, 74, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12, lip: 2, wear: mailed(G, INK.canaan), hat: both(wavy(INK.hair, 3), chaldean(G)), over: sword }),
  tyreRower: person({ skin: U, frame: [24, 73, 15], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, lip: 3, wear: homespun(INK.canaan, INK.cream), hat: both(wavy(INK.hair, 2), mop(), fillet(W)), over: oar }),
  ahsheri: person({ skin: T, frame: [22, 76, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 14, hair: INK.iron, lip: 3, wear: pelt(), hat: both(wavy(INK.iron, 7), crescentHelm(G, W)), over: mace }),
  nightRaider: person({ skin: U, frame: [20, 73, 12], brow: 2, open: 3, thick: 3, mouth: 'smile', nose: 12, wear: pelt(INK.black), hat: both(wavy(INK.hair, 0), hood(INK.night, INK.mannai)), over: sword }),
  raidishadi: person({ skin: T, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, mouth: 'shout', nose: 12, lip: 2, wear: pelt(INK.hide), hat: both(wavy(INK.hair, 3), crescentHelm(N)), over: spear }),
  // 엘람
  urtaku: person({ skin: T, frame: [22, 76, 12], brow: -0.4, open: 4, thick: 4, mouth: 'smile', nose: 13, hair: INK.iron, lip: 3, wear: tiered(null, G), hat: both(wavy(INK.iron, 6), crownE()), over: mace }),
  mardukIbni: person({ skin: U, frame: [18, 77, 8], brow: 1.8, open: 3, thick: 2, mouth: 'smile', nose: 15, chin: 8, wear: courtly(INK.elam, INK.night), hat: elamBand(INK.night), over: tablet }),
  teumman: person({ skin: U, frame: [22, 73, 13], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 14, lip: 2, wear: tiered(null, INK.night), hat: both(wavy(INK.hair, 3), crownE(null, R), scarred(36, 60)), over: bow }),
  teummanSon: person({ skin: U, frame: [19, 72, 11], brow: -0.8, open: 6, thick: 3, mouth: 'shout', nose: 11, wear: kandys(null, INK.cream), hat: elamBand(G, W), over: bow }),
  teummanInLaw: person({ skin: T, frame: [21, 74, 12], brow: 0.6, open: 4, thick: 4, mouth: 'frown', nose: 12, lip: 1, under: wound, wear: homespun(INK.jujube, INK.elam), hat: both(wavy(INK.hair, 1), elamBand(W), sweat) }),
  ituni: person({ skin: U, frame: [20, 76, 10], brow: -1, open: 6, thick: 3, mouth: 'shout', nose: 13, hair: INK.iron, wear: courtly(null, W), hat: both(wavy(INK.iron, 5), elamBand(R)), over: brokenBow }),
  undashi: person({ skin: U, frame: [21, 72, 13], brow: 2.2, open: 4, thick: 4, mouth: 'frown', nose: 12, wear: mailed(INK.leather, INK.elam), hat: both(wavy(INK.hair, -1), elamBand(null, INK.night)), over: sword }),
  attametu: person({ skin: T, frame: [20, 75, 11], brow: 1.2, open: 3, thick: 3, mouth: 'calm', nose: 13, lip: 2, under: arrowsBack, wear: homespun(INK.cream, INK.elam), hat: both(wavy(INK.hair, 2), elamBand()), over: bow }),
  neshu: person({ skin: U, frame: [24, 74, 15], brow: 1.6, open: 4, thick: 5, mouth: 'smile', nose: 12, lip: 3, wear: mailed(G, INK.jujube), hat: both(wavy(INK.hair, 4), elamBand(G)), over: mace }),
  imbappi: person({ skin: T, frame: [23, 75, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, hair: INK.iron, lip: 2, wear: mailed(N, INK.elam), hat: both(wavy(INK.iron, 5), crownE(N, W)), over: spear }),
  ummanaldash: person({ skin: U, frame: [20, 75, 11], brow: -1.2, open: 5, thick: 3, mouth: 'frown', nose: 13, lip: 2, wear: tiered(INK.adobe, INK.elam), hat: both(wavy(INK.hair, 5), crownE(INK.jujube), wrinkles), over: null }),
  idideWarden: person({ skin: U, frame: [22, 72, 14], brow: 1.4, open: 4, thick: 4, mouth: 'shout', nose: 11, wear: homespun(INK.water, INK.elam), hat: both(wavy(INK.hair, 1), elamBand(B)), over: spear }),
  susaKeeper: person({ skin: T, frame: [21, 77, 11], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 14, ...oldHair, lip: 4, wear: mailed(G, INK.elam), hat: both(wavy(INK.silver, 8), elamBand(G), wrinkles), over: sword }),
  susaPriest: person({ skin: U, frame: [20, 76, 10], brow: -0.8, open: 4, thick: 2, mouth: 'frown', nose: 13, wear: tiered(W, INK.elam), hat: cone(W, INK.elam), over: cup }),
  // 감불루와 바빌로니아
  belIqisha: person({ skin: U, frame: [24, 75, 15], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 13, hair: INK.iron, lip: 4, wear: hides(INK.hide), hat: both(wavy(INK.iron, 6), turban(INK.babylon)), over: spear }),
  dunanu: person({ skin: T, frame: [22, 74, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 13, lip: 2, wear: hides(INK.leather), hat: both(wavy(INK.hair, 4), mop(), fillet(R)), over: sword }),
  samgunu: person({ skin: T, frame: [19, 72, 11], brow: 1, open: 5, thick: 3, mouth: 'shout', nose: 11, wear: hides(INK.sand), hat: both(wavy(INK.hair, -2), mop(), fillet(null)), over: bow }),
  nabuBelShumate: person({ skin: U, frame: [20, 75, 11], brow: 2, open: 3, thick: 3, mouth: 'smile', nose: 14, lip: 2, wear: tiered(INK.water, INK.night), hat: both(curled(INK.hair, 7), cone(INK.night)), over: sword }),
  babylonCaptain: person({ skin: T, frame: [23, 73, 15], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 12, lip: 2, wear: mailed(N, G), hat: both(curled(INK.hair, 3), chaldean(N), scarred(61, 57)), over: spear }),
  // 아랍
  uaite: person({ skin: U, frame: [21, 75, 12], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 14, chin: 7, lip: 3, wear: bare(R), hat: scarf(INK.cream, R), over: mace }),
  abiyate: person({ skin: U, frame: [20, 74, 11], brow: 1.8, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: 4, lip: 1, wear: bare(INK.night), hat: scarf(INK.sand, INK.night), over: spear }),
  aimu: person({ skin: T, frame: [22, 72, 14], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 12, wear: bare(INK.leather), hat: both(wavy(INK.hair, -1), desert(R)), over: bow }),
  atarChief: person({ skin: U, frame: [22, 77, 12], brow: 0.6, open: 3, thick: 4, mouth: 'calm', nose: 14, ...oldHair, lip: 4, wear: bare(W), hat: both(wavy(INK.silver, 6), scarf(W, G), wrinkles), over: star(84, 78, 13) }),
  // 궁궐 사람들
  tabletKeeper: person({ skin: T, frame: [19, 77, 9], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 15, hair: W, lip: 6, wear: homespun(INK.cream, INK.ashur), hat: both(block(W, 14), hood(INK.ashur, W), wrinkles), over: tablet }),
  esarhaddon: person({ ...king, skin: INK.pale, brow: -0.8, mouth: 'calm', hair: INK.iron, lip: 4, wear: royal(R, INK.ashur), hat: both(block(INK.iron, 13), tiara(W, INK.ashur), wrinkles), over: mace }),
  naqia: person({ skin: T, frame: [19, 74, 9], ...lashes, brow: 1, open: 4, mouth: 'smile', nose: 13, hair: W, wear: both(royal(INK.crown, G), beads([G, R])), hat: both(wallCrown(INK.crown), wrinkles, earrings()), over: staffB }),
  sheruaEterat: person({ skin: T, frame: [19, 73, 9], ...lashes, brow: 1.2, mouth: 'smile', nose: 11, wear: both(courtly(INK.leaf, W), beads([G, B])), hat: both(flowing(INK.hair, curls), fillet(G, INK.leaf), earrings()), over: stylus }),
  libbaliSharrat: person({ skin: INK.pale, frame: [20, 72, 10], ...lashes, mouth: 'calm', nose: 10, wear: both(royal(R, INK.ashur), beads([G, B, R])), hat: both(wallCrown(), earrings()), over: lotus }),
  shamashShumukin: person({ ...king, brow: 0.8, mouth: 'calm', lip: 3, wear: royal(INK.babylon, R), hat: both(block(INK.hair, 11), cone(INK.babylon, W)), over: staffB }),
  arbelaSeer: person({ skin: U, frame: [19, 74, 10], ...lashes, brow: -0.4, open: 6, mouth: 'calm', nose: 11, wear: courtly(INK.night, G), hat: both(flowing(INK.hair, frizz), fillet(R)), over: star(83, 72, 13) }),
  ninevehScribe: person({ skin: T, frame: [20, 74, 10], brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 12, lip: 1, wear: courtly(INK.cream, INK.ashur), hat: both(curled(INK.hair, 4), banded(null)), over: stylus }),
  youngScribe: person({ skin: T, frame: [21, 69, 11], brow: -0.6, open: 7, thick: 2, mouth: 'smile', nose: 7, wear: homespun(INK.cream, INK.ashur), hat: both(mop(INK.hair, curls), fillet(null)), over: stylus }),
  reedHerder: person({ skin: U, frame: [22, 74, 12], brow: -1, open: 5, thick: 3, mouth: 'frown', nose: 12, wear: hides(INK.hide), hat: both(wavy(INK.hair, 1), hood(INK.sand), sweat), over: crookC }),
  // 이웃 나라에서 온 사람들
  necho: person({ skin: T, frame: [20, 74, 10], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 12, wear: both(homespun(W, G), beads([G, INK.kemet, R])), hat: both(egyptWig, fillet(G, B), kohl), over: lotus }),
  baalu: person({ skin: T, frame: [23, 76, 13], brow: -0.8, open: 4, thick: 4, mouth: 'frown', nose: 14, ...oldHair, lip: 3, wear: tiered(INK.crown, G), hat: both(curled(INK.silver, 8), cone(INK.canaan), wrinkles), over: staffB }),
  yahimilki: person({ skin: T, frame: [20, 70, 11], brow: -1, open: 7, thick: 2, mouth: 'calm', nose: 9, wear: homespun(INK.canaan, G), hat: both(mop(INK.hair), fillet(G)) }),
  lydianEnvoy: person({ skin: INK.pale, frame: [20, 74, 11], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 12, hair: INK.ginger, lip: 2, wear: kandys(INK.lydia, INK.cream), hat: both(wavy(INK.ginger, 2), hood(INK.lydia, G)), over: cup }),
  umbadara: person({ skin: U, frame: [22, 76, 12], brow: -1.2, open: 5, thick: 4, mouth: 'shout', nose: 14, hair: INK.iron, lip: 3, wear: kandys(INK.night, INK.cream), hat: both(wavy(INK.iron, 7), elamBand(INK.elam, W), grief) }),
  nabuDamiq: person({ skin: T, frame: [19, 75, 9], brow: -1, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 6, wear: tiered(INK.cream, INK.elam), hat: elamBand(INK.babylon), over: tablet }),
  templeSinger: person({ skin: T, frame: [20, 72, 10], ...lashes, brow: -0.4, mouth: 'smile', nose: 10, wear: tiered(INK.babylon, W), hat: both(flowing(INK.hair, curls), fillet(G, R)), over: harp }),
  babylonMother: person({ skin: U, frame: [17, 74, 8], ...lashes, brow: -1.2, open: 4, mouth: 'frown', nose: 12, wear: homespun(INK.adobe, INK.cream), hat: both(veils(INK.terracotta), wrinkles) }),
  susaPotter: person({ skin: U, frame: [22, 74, 13], brow: -0.8, open: 4, thick: 3, mouth: 'calm', nose: 12, ...oldHair, wear: homespun(INK.terracotta, INK.cream), hat: both(wavy(INK.silver, 1), mop(INK.silver), fillet(INK.elam)), over: jar }),
  waterCarrier: person({ skin: U, frame: [21, 72, 12], brow: -0.6, open: 6, thick: 3, mouth: 'smile', nose: 11, wear: homespun(INK.sand, INK.ashur), hat: both(curled(INK.hair, -1), spike(INK.leather), sweat), over: waterskin }),
  reliefCarver: person({ skin: U, frame: [23, 74, 14], brow: 0.2, open: 4, thick: 4, mouth: 'smile', nose: 13, hair: INK.iron, lip: 2, wear: homespun(INK.stone, INK.ashur), hat: both(curled(INK.iron, 2), mop(INK.iron, curls), fillet(INK.ashur), wrinkles), over: chisel }),
};
