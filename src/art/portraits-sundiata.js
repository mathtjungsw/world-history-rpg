import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bow, fan } from './portraits-caocao.js';
import { both } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { axe } from './portraits-jeanne.js';
import { spear, sword, wrinkles } from './portraits-saladin.js';
import { frizz, strands } from './portrait-parts.js';

// 순디아타 편의 인물. 남은 초상화가 없어 생김새는 모두 게임용 각색이다. 등이 굽고 눈이 큰 소골론, 땅딸막하고 머리가 큰 파콜리,
// 검은 옷의 수마오로처럼 노래에 나오는 모습은 따랐다. 사냥꾼의 모자, 진흙 물감 옷, 조개껍질과 가죽 부적은 말리의 옷차림에서 떠올렸다.

const wide = [[4, 104], [8, 84], [30, 74], [66, 74], [88, 84], [92, 104]];
const pleats = (x, y) => (Math.floor(x + y * 0.2) % 9 === 0 ? -1.2 : 0.15);
const wound = (x, y) => (Math.floor(y + x * 0.34 + 60) % 7 < 1.4 ? -1.3 : 0.25);
const quilt = (x, y) => (Math.floor(x + y) % 10 === 0 || ((Math.floor(x - y) % 10) + 10) % 10 === 0 ? -1.3 : 0.35);
// 진흙 물감 무늬: 줄, 지그재그, 점을 차례로 되풀이한다
const mud = (x, y) => {
  const down = ((Math.floor(y) % 21) + 21) % 21;
  if (down === 0 || down === 12) return 2.6;
  if (down < 12) return Math.abs(down - 3 - Math.abs((((Math.floor(x) % 12) + 12) % 12) - 6)) < 1 ? 2.4 : -0.4;
  return down > 14 && down < 18 && (((Math.floor(x) % 7) + 7) % 7) < 2 ? 2.2 : -0.4;
};

// ---- 머리

export const crop = (hair = INK.hair, high = 14) => (p) => p.paint(curve([[25, 43], [24, 28], [33, high], [48, high - 5], [63, high], [72, 28], [71, 43], [66, 33], [58, 30], [48, 29], [38, 30], [30, 33]]), hair, { tone: 0.3, detail: frizz });
// 양쪽이 귀처럼 솟은 사냥꾼의 모자. 깃과 부적을 단다
const hunter = ({ cap = null, trim = INK.leather, feathers = [], hair = INK.hair, gold = false } = {}) => (p, team) => {
  crop(hair)(p);
  feathers.forEach((ink, k) => p.paint(ellipse(60 + k * 9, 6 + k * 3, 4.4, 15, 14 + k * 14), ink, { tone: 0.7, detail: (x, y) => (Math.floor(x * 0.5 + y) % 4 === 0 ? -0.9 : 0.2) }));
  p.paint(curve([[23, 34], [20, 18], [21, 2], [36, 11], [48, 10], [60, 11], [75, 2], [76, 18], [73, 34], [60, 29], [48, 28], [36, 29]]), cap ?? team, { tone: 0.4, detail: mud });
  p.paint(limb(23, 33, 2.8, 73, 33, 2.8), trim, { tone: 0.9 });
  if (gold) p.paint(ellipse(48, 21, 6, 6), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 21, 3, 3), INK.rome, { tone: 0.9 });
  else for (const x of [36, 60]) p.paint(shape([[x - 3, 17], [x + 3, 17], [x + 3, 23], [x - 3, 23]], { round: 0.2 }), INK.leather, { tone: 1.3 });
};
// 사자 갈기를 두른 주인공의 모자
const maned = (p) => {
  for (const [far, ink, tone] of [[1, INK.horse, 0.6], [0.78, INK.ginger, 0.6]]) {
    for (let k = 0; k <= 16; k += 1) {
      const angle = Math.PI * (0.84 + (k / 16) * 1.32);
      const reach = (42 + (k % 2) * 4) * far;
      const at = (r, turn) => [48 + Math.cos(angle + turn) * r, 42 + Math.sin(angle + turn) * r * 0.94];
      p.paint(curve([at(18, -0.24), at(reach * 0.76, -0.15), at(reach, 0.04), at(reach * 0.76, 0.15), at(18, 0.24)]), ink, { tone: tone - Math.abs(k - 5) * 0.05, detail: strands });
    }
  }
};
// 천을 감아올린 터번. tall이면 앞에서 크게 묶는다
export const turban = (cloth = null, { tail = false, jewel = null } = {}) => (p, team) => {
  if (tail) p.paint(curve([[26, 30], [18, 44], [17, 66], [26, 78], [31, 60], [30, 42]]), cloth ?? team, { tone: 0, detail: wound });
  p.paint(curve([[21, 37], [18, 22], [28, 6], [48, -1], [68, 6], [78, 22], [75, 37], [62, 30], [48, 28], [34, 30]]), cloth ?? team, { tone: 0.5, detail: wound });
  p.paint(ellipse(40, 7, 14, 7, -12), cloth ?? team, { tone: 0.9, detail: wound });
  if (jewel) p.paint(ellipse(48, 22, 4.6, 5), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 22, 2.4, 2.8), jewel, { tone: 1 });
};
// 얼굴을 반쯤 가리는 사막 두건
export const veiled = (cloth = null) => (p, team) => {
  turban(cloth, { tail: true })(p, team);
  p.paint(curve([[26, 62], [36, 66], [48, 68], [60, 66], [70, 62], [68, 78], [48, 88], [28, 78]]), cloth ?? team, { tone: 0.3, detail: wound });
};
// 나비처럼 묶어 올린 여인의 머릿수건
export const wrap = (cloth, { knot = 1, bead = INK.bronze } = {}) => (p, team) => {
  crop()(p);
  p.paint(curve([[54, 10], [62, -5], [80, -4], [84, 7], [72, 16], [60, 17]]), cloth ?? team, { tone: 0.4, detail: wound });
  if (knot > 1) p.paint(curve([[42, 10], [34, -5], [16, -4], [12, 7], [24, 16], [36, 17]]), cloth ?? team, { tone: 0.7, detail: wound });
  p.paint(curve([[22, 37], [21, 21], [31, 8], [48, 3], [65, 8], [75, 21], [74, 37], [61, 28], [48, 25], [35, 28]]), cloth ?? team, { tone: 0.6, detail: mud });
  p.paint(ellipse(56, 9, 7, 5.5), cloth ?? team, { tone: 1, detail: wound });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 23, 60, 3.6, 4.6), bead, { tone: 1.1 }).paint(ellipse(48 + side * 23, 60, 1.4, 2), INK.leather, { tone: 0.6 });
};
// 가늘게 땋아 조개껍질을 단 머리
export const braids = (hair = INK.hair) => (p) => {
  for (const side of [-1, 1]) for (const k of [2, 1, 0]) {
    const x = 48 + side * (22 + k * 4);
    p.paint(limb(48 + side * (18 + k * 2), 26, 3.4, x, 68 - k * 6, 2.6), hair, { tone: 0.5, detail: (a, b) => (Math.floor(b) % 5 === 0 ? -1.2 : 0.3) }).paint(ellipse(x, 70 - k * 6, 2.8, 3.6), INK.snow, { tone: 0.8 }).dot(INK.leather, 0, x, 68 - k * 6, 1, 4);
  }
  p.paint(curve([[25, 42], [24, 26], [34, 12], [48, 8], [62, 12], [72, 26], [71, 42], [62, 31], [48, 27], [34, 31]]), hair, { tone: 0.5, detail: (x, y) => (Math.floor(Math.abs(x - 48) + y * 0.2) % 6 === 0 ? -1.4 : 0.3) });
  for (const [x, y] of [[36, 27], [48, 24], [60, 27]]) p.paint(ellipse(x, y, 2.6, 3.2), INK.snow, { tone: 0.9 }).dot(INK.leather, 0, x, y - 2, 1, 4);
};
// 대장장이의 둥근 가죽 모자와 쇠투구
export const dome = (ink = INK.black, { band = null, crest = false } = {}) => (p, team) => {
  crop()(p);
  if (crest) p.paint(curve([[30, 13], [34, 0], [48, -6], [62, 0], [66, 13], [48, 9]]), INK.steel, { tone: 0.5 });
  p.paint(curve([[22, 35], [23, 20], [33, 9], [48, 5], [63, 9], [73, 20], [74, 35], [60, 29], [48, 28], [36, 29]]), ink, { tone: 0.7, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 8 ? -1.3 : 0.2) });
  p.paint(limb(22, 34, 3, 74, 34, 3), band ?? team, { tone: 0.8 }).paint(ellipse(48, 19, 4, 5), INK.bronze, { tone: 1 });
};
// 수마오로의 검은 관: 짐승 갈기와 해골 모양 장식
const dread = (p, team) => {
  for (let k = 0; k <= 12; k += 1) {
    const x = 20 + k * 4.7;
    p.paint(curve([[x - 3, 24], [x - 4 + (k - 6) * 0.8, 4 - (k % 2) * 6], [x + (k - 6) * 1.4, -6], [x + 3 + (k - 6) * 0.8, 6], [x + 3, 24]]), INK.black, { tone: 0.6 + (k % 2) * 0.5, detail: strands });
  }
  p.paint(curve([[21, 37], [21, 23], [34, 14], [48, 12], [62, 14], [75, 23], [75, 37], [61, 30], [48, 29], [35, 30]]), team, { tone: 0.2, detail: mud });
  p.paint(limb(21, 35, 2.8, 75, 35, 2.8), INK.iron, { tone: 0.8 });
  p.paint(ellipse(48, 19, 7, 7.4), INK.cream, { tone: 0.8 }).paint(ellipse(45, 19, 2, 2.4), INK.black, { tone: 0 }).paint(ellipse(51, 19, 2, 2.4), INK.black, { tone: 0 });
  for (const x of [46, 48, 50]) p.dot(INK.black, 1, x, 24, 1, 2);
};
// 조개껍질을 줄줄이 꿰맨 모자
export const cowries = (cap = null, crown = false) => (p, team) => {
  crop()(p);
  if (crown) p.paint(shape([[28, 12], [31, -4], [40, 6], [48, -7], [56, 6], [65, -4], [68, 12]], { round: 0.2 }), INK.bronze, { tone: 0.9 });
  p.paint(curve([[22, 35], [22, 20], [32, 9], [48, 6], [64, 9], [74, 20], [74, 35], [60, 29], [48, 28], [36, 29]]), cap ?? team, { tone: 0.3 });
  for (const [y, xs] of [[31, [28, 38, 48, 58, 68]], [22, [27, 37, 48, 59, 69]], [13, [38, 48, 58]]]) for (const x of xs) p.paint(ellipse(x, y - Math.abs(x - 48) * -0.05 - 2, 3, 3.8), INK.snow, { tone: 0.8 }).dot(INK.leather, 0, x, y - 4, 1, 5);
};
const bald = (p, team, skin) => p.paint(curve([[27, 38], [28, 24], [36, 14], [48, 11], [60, 14], [68, 24], [69, 38], [60, 29], [48, 26], [36, 29]]), skin, { tone: 0.7 });
// 깃을 꽂은 짧은 머리
export const plumed = (...inks) => (p, team) => {
  inks.forEach((ink, k) => p.paint(ellipse(34 + k * 14, 4, 4, 14, (k - 1) * 16), ink, { tone: 0.7, detail: strands }));
  crop()(p);
  p.paint(limb(25, 30, 2.8, 71, 30, 2.8), team, { tone: 0.8 });
};

// ---- 옷

// 넓은 무명 웃옷(부부)
export const boubou = (ink = null, trim = INK.bronze, print = false) => (p, team) => {
  p.paint(curve(wide), ink ?? team, { tone: 0.2, detail: print ? mud : pleats });
  p.paint(curve([[31, 74], [40, 72], [48, 90], [56, 72], [65, 74], [54, 104], [42, 104]]), trim ?? team, { tone: 0.7, detail: (x, y) => (Math.floor(y + Math.abs(x - 48)) % 6 === 0 ? -1.2 : 0.2) });
};
// 한쪽 어깨에 걸친 천
export const draped = (ink = null, print = true) => (p, team) => {
  p.paint(curve(wide), INK.mahogany, { tone: 0.2 });
  p.paint(curve([[4, 104], [8, 86], [28, 74], [44, 76], [66, 92], [92, 96], [92, 104]]), ink ?? team, { tone: 0.3, detail: print ? mud : pleats });
};
// 솜을 누빈 기병의 갑옷
export const padded = (ink = INK.cream, trim = null) => (p, team) => {
  p.paint(curve(wide), ink ?? team, { tone: 0.3, detail: quilt });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 36, 87, 13, 11), trim ?? team, { tone: side < 0 ? 0.6 : 0.2, detail: quilt });
  p.paint(limb(30, 78, 4.4, 66, 78, 4.4), trim ?? team, { tone: 0.6 });
};
// 부적과 목걸이
export const charms = (p) => { p.line(INK.leather, 1, 32, 75, 48, 91, 1.6).line(INK.leather, 1, 48, 91, 64, 75, 1.6); for (const [x, y] of [[38, 84], [48, 92], [58, 84]]) p.paint(shape([[x - 4, y - 4], [x + 4, y - 4], [x + 4, y + 4.6], [x - 4, y + 4.6]], { round: 0.2 }), INK.leather, { tone: 1.2 }).line(INK.cream, 3, x - 2, y, x + 2, y, 0.8); };
export const goldRing = (p) => p.paint(curve([[30, 74], [36, 74], [48, 84], [60, 74], [66, 74], [60, 88], [48, 95], [36, 88]]), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.4 : 0.4) }).paint(ellipse(48, 91, 4, 4.4), INK.rome, { tone: 0.8 });
export const beads = (ink = INK.water) => (p) => { for (let k = 0; k <= 14; k += 1) { const a = (k / 14) * Math.PI; p.paint(ellipse(48 + Math.cos(a) * 18, 75 + Math.sin(a) * 15, 2.6, 2.6), k % 3 ? ink : INK.bronze, { tone: 1 }); } };

// ---- 손에 든 것과 곁의 것

// 흰 수탉의 발톱을 박은 화살
const spurArrow = (p) => p.paint(limb(86, 14, 1.4, 80, 100, 1.4), INK.bamboo, { tone: 0.7 }).paint(curve([[84, 16], [82, 6], [87, -5], [95, -8], [90, 2], [89, 16]]), INK.snow, { tone: 1.2 }).paint(limb(83, 16, 1.6, 90, 17, 1.6), INK.rome, { tone: 1 });
const kora = (p) => {
  p.paint(limb(80, 82, 2.4, 90, 6, 2), INK.horse, { tone: 0.8 }).paint(ellipse(79, 88, 16, 15), INK.ginger, { tone: 0.5 }).paint(ellipse(81, 86, 12, 11.5), INK.cream, { tone: 0.6 });
  for (const dx of [-3, 0, 3]) p.line(INK.snow, 3, 80 + dx, 88, 89 + dx * 0.4, 14, 0.8);
  p.paint(limb(72, 84, 1.6, 88, 88, 1.6), INK.leather, { tone: 0.8 });
};
const balafon = (p) => {
  for (let k = 0; k < 7; k += 1) p.paint(ellipse(12 + k * 12, 100, 5.4, 6), INK.ginger, { tone: 0.4 });
  for (let k = 0; k < 9; k += 1) p.paint(shape([[5 + k * 9.6, 83 + (k % 2)], [12.4 + k * 9.6, 83 + (k % 2)], [12.4 + k * 9.6, 97], [5 + k * 9.6, 97]], { round: 0.2 }), INK.horse, { tone: 0.9 - (k % 2) * 0.3 });
  for (const [x, dx] of [[24, 7], [70, -7]]) p.paint(limb(x, 66, 1.4, x + dx, 82, 1.4), INK.bamboo, { tone: 0.7 }).paint(ellipse(x + dx, 83, 3, 3), INK.black, { tone: 1 });
};
const staff = (p) => p.paint(limb(84, 10, 2.2, 80, 104, 2.2), INK.leather, { tone: 0.7 }).paint(ellipse(84, 8, 4.4, 5), INK.bronze, { tone: 1 });
const ironBar = (p) => p.paint(curve([[82, 104], [93, 78], [95, 46], [86, 12], [80, 12], [88, 46], [86, 78], [74, 104]]), INK.iron, { tone: 0.7 });
const shells = (p) => { for (const [x, y] of [[74, 84], [82, 79], [89, 86], [80, 91], [70, 93], [88, 96]]) p.paint(ellipse(x, y, 4, 3, 24), INK.snow, { tone: 0.8 }).line(INK.leather, 0, x - 2, y, x + 2, y, 0.8); };
export const calabash = (p) => { p.paint(curve([[64, 82], [96, 82], [92, 98], [80, 104], [68, 98]]), INK.ginger, { tone: 0.7 }); for (const [x, y, t] of [[70, 80, -40], [78, 76, -8], [86, 77, 20], [92, 81, 46]]) p.paint(ellipse(x, y, 4, 8, t), INK.leaf, { tone: 0.8 }); };
const hammer = (p) => p.paint(limb(84, 34, 2.4, 80, 104, 2.4), INK.leather, { tone: 0.7 }).paint(shape([[70, 20], [97, 24], [96, 38], [69, 34]], { round: 0.2 }), INK.iron, { tone: 0.8 });
export const cowryRing = (p) => { for (let k = 0; k <= 8; k += 1) { const a = (k / 8) * Math.PI; p.paint(ellipse(48 + Math.cos(a) * 19, 76 + Math.sin(a) * 14, 3, 3.8, 90 - k * 22), INK.snow, { tone: 0.8 }); } };
const chalk = (p) => { for (const side of [-1, 1]) for (const y of [54, 58]) p.line(INK.snow, 3, 48 + side * 12, y, 48 + side * 18, y - 1, 1.2); p.line(INK.snow, 3, 48, 32, 48, 39, 1.2); };
export const scroll = (p) => p.paint(shape([[70, 72], [92, 68], [95, 92], [73, 96]], { round: 0.1 }), INK.cream, { tone: 0.8, detail: (x, y) => (Math.floor(y + x * 0.2) % 4 === 0 && Math.floor(x) % 9 > 1 ? -1.8 : 0.2) }).paint(limb(70, 71, 2, 93, 67, 2), INK.leather, { tone: 0.8 }).paint(limb(73, 97, 2, 96, 93, 2), INK.leather, { tone: 0.6 });
const shield = (p, team) => p.paint(ellipse(84, 88, 17, 18), INK.leather, { tone: 0.4 }).paint(ellipse(84, 88, 13.4, 14.4), INK.cream, { tone: 0.4, detail: (x, y) => (Math.sin(x * 0.4 + 1) * Math.cos(y * 0.35) > 0.3 ? -2 : 0.3) }).paint(ellipse(84, 88, 5.4, 6), team, { tone: 0.8 });
const horn = (p) => p.paint(curve([[72, 104], [70, 86], [78, 66], [94, 52], [97, 58], [87, 74], [84, 104]]), INK.cream, { tone: 0.6 }).paint(limb(71, 90, 2, 86, 88, 2), INK.bronze, { tone: 1 });
// 땀방울
const sweat = (p) => { for (const [x, y] of [[30, 36], [67, 40], [64, 56]]) p.paint(curve([[x, y - 4], [x + 2, y], [x, y + 2], [x - 2, y]]), INK.water, { tone: 1.6, edge: false }); };

const M = INK.mahogany, U = INK.umber, L = INK.leather, G = INK.bronze, W = INK.snow, I = INK.iron, B = INK.black, R = INK.rome, C = INK.cream, H = INK.horse;
const grey = { hair: INK.iron }, white = { hair: INK.silver };

export const SUNDIATA = {
  // 순디아타와 식구
  sundiata: person({ skin: M, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 12, beard: -2, lip: 1, under: maned, wear: both(boubou(H, W, true), goldRing), hat: hunter({ cap: INK.mali, trim: G, gold: true }), over: spurArrow }),
  boySundiata: person({ skin: M, frame: [20, 71, 12], brow: 0.8, open: 6, thick: 3, mouth: 'calm', nose: 10, wear: draped(INK.mali), hat: crop(), over: both(sweat, ironBar) }),
  nareMaghan: person({ skin: M, frame: [21, 76, 11], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 3, lip: 3, ...grey, wear: both(boubou(INK.mali, W), goldRing), hat: hunter({ cap: W, trim: G, feathers: [R, W], hair: I, gold: true }), over: staff }),
  sogolon: person({ skin: M, frame: [23, 74, 14], brow: -0.4, open: 7, thick: 3, mouth: 'calm', nose: 12, lash: true, under: (p) => p.paint(ellipse(74, 72, 21, 16), INK.leaf, { tone: 0, detail: mud }), wear: both(boubou(INK.leaf, C, true), cowryRing), hat: wrap(INK.leaf), over: calabash }),
  sassouma: person({ skin: M, frame: [19, 73, 9], brow: 2.2, open: 4, thick: 2, mouth: 'smile', nose: 11, lash: true, wear: both(boubou(INK.crown, G), goldRing), hat: wrap(INK.crown, { knot: 2 }), over: fan }),
  dankaran: person({ skin: M, frame: [20, 71, 12], brow: -0.8, open: 5, thick: 3, mouth: 'frown', nose: 11, beard: -4, wear: both(boubou(INK.crown, W), goldRing), hat: hunter({ cap: INK.crown, trim: G, gold: true }), over: sweat }),
  mandingBory: person({ skin: M, frame: [20, 72, 12], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: padded(INK.mali, H), hat: hunter({ feathers: [W] }), over: spear }),
  kolonkan: person({ skin: M, frame: [19, 71, 11], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 10, lash: true, wear: both(boubou(INK.water, C, true), beads(R)), hat: braids(), over: calabash }),
  nanaTriban: person({ skin: M, frame: [20, 73, 10], brow: 1, open: 5, thick: 2, mouth: 'calm', nose: 12, lash: true, wear: both(boubou(INK.nations, G), beads(INK.mali)), hat: wrap(INK.nations, { knot: 1 }), over: (p) => p.paint(curve([[74, 92], [80, 76], [88, 70], [96, 74], [88, 80], [82, 96]]), W, { tone: 1.2 }) }),
  mansaWali: person({ skin: M, frame: [20, 73, 11], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: -3, wear: both(boubou(W, INK.mali), goldRing), hat: turban(W, { jewel: R }), over: scroll }),
  // 그리오와 사절
  ballaFasseke: person({ skin: M, frame: [19, 74, 10], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, chin: 3, lip: 2, wear: both(boubou(INK.mali, W, true), charms), hat: hunter({ cap: C, feathers: [R] }), over: balafon }),
  griot: person({ skin: M, frame: [19, 75, 9], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 2, lip: 4, ...white, wear: both(boubou(INK.night, W), beads(INK.mali)), hat: both(hunter({ cap: INK.night, hair: INK.silver }), wrinkles), over: kora }),
  kountounManian: person({ skin: M, frame: [20, 74, 11], brow: 0.8, open: 4, thick: 3, mouth: 'shout', nose: 12, beard: 0, lip: 2, ...grey, wear: both(boubou(C, H, true), charms), hat: turban(INK.mali), over: horn }),
  singbinMara: person({ skin: U, frame: [18, 76, 8], brow: 0, open: 3, thick: 3, mouth: 'calm', nose: 14, chin: 9, lip: 4, ...grey, wear: boubou(W, INK.water), hat: both(turban(W, { tail: true }), wrinkles), over: scroll }),
  manjanBerete: person({ skin: M, frame: [22, 74, 13], brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 12, beard: 2, lip: 2, wear: both(padded(C, INK.mali), charms), hat: dome(L, { band: INK.mali }), over: sword }),
  // 메마와 와가두
  moussaTounkara: person({ skin: U, frame: [22, 75, 13], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 5, lip: 4, ...grey, wear: both(padded(INK.egypt, W), goldRing), hat: turban(INK.egypt, { tail: true, jewel: R }), over: sword }),
  memaRider: person({ skin: U, frame: [20, 73, 11], brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 13, wear: padded(INK.egypt, C), hat: veiled(C), over: spear }),
  memaBowman: person({ skin: M, frame: [20, 74, 11], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: -3, under: bow, wear: both(draped(INK.egypt), charms), hat: turban(INK.egypt) }),
  wagadouRider: person({ skin: M, frame: [21, 74, 12], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 0, lip: 2, wear: padded(G, INK.crown), hat: dome(G, { band: INK.crown, crest: true }), over: spear }),
  soumabaCisse: person({ skin: M, frame: [21, 76, 11], brow: 0, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 6, lip: 4, ...white, wear: both(boubou(INK.crown, G), goldRing), hat: both(cowries(INK.crown, true), wrinkles), over: staff }),
  // 만딩의 왕들
  franKamara: person({ skin: M, frame: [23, 73, 15], brow: 0.6, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 1, wear: both(padded(L, INK.mali), charms), hat: dome(I, { band: INK.mali, crest: true }), over: hammer }),
  kamandjan: person({ skin: M, frame: [22, 76, 13], brow: 2, open: 4, thick: 4, mouth: 'calm', nose: 13, beard: 6, lip: 4, ...grey, under: bow, wear: both(draped(INK.leaf), charms), hat: hunter({ cap: INK.leaf, feathers: [B, W], hair: I }) }),
  siaraKonate: person({ skin: M, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 12, beard: 3, lip: 3, wear: both(padded(C, INK.crown), charms), hat: dome(H, { band: C }), over: shield }),
  tiramakan: person({ skin: M, frame: [20, 74, 11], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 12, chin: 3, lip: 2, wear: both(padded(INK.water, C), charms), hat: turban(INK.water, { jewel: INK.mali }), over: sword }),
  faonyConde: person({ skin: M, frame: [21, 73, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 11, under: bow, wear: both(draped(H), cowryRing), hat: plumed(W, R, W) }),
  // 땅딸막한 몸에 큰 머리와 넓은 입
  fakoli: person({ skin: M, frame: [26, 73, 18], brow: 2, open: 5, thick: 5, mouth: 'frown', nose: 11, beard: 2, lip: 3, wear: both(padded(B, INK.sosso), charms), hat: dome(I, { band: INK.mali }), over: axe }),
  // 소소
  soumaoro: person({ skin: M, frame: [22, 78, 12], brow: 2.6, open: 4, thick: 5, mouth: 'frown', nose: 14, beard: 8, lip: 6, wear: both(boubou(B, INK.sosso), (p) => { for (const x of [34, 48, 62]) p.paint(ellipse(x, 86 + (x === 48 ? 5 : 0), 4.6, 5), C, { tone: 0.8 }).dot(B, 0, x - 2, 85 + (x === 48 ? 5 : 0), 2, 2).dot(B, 0, x + 1, 85 + (x === 48 ? 5 : 0), 2, 2); }), hat: dread, over: hammer }),
  sossoBalla: person({ skin: M, frame: [21, 74, 12], brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 12, chin: 2, wear: padded(INK.sosso, B), hat: dome(I, { crest: true }), over: sword }),
  sofaChief: person({ skin: M, frame: [21, 74, 13], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 0, wear: padded(C, INK.sosso), hat: dome(B), over: spear }),
  smithChief: person({ skin: M, frame: [24, 74, 16], brow: 1.4, open: 4, thick: 5, mouth: 'frown', nose: 12, beard: 5, lip: 4, wear: draped(L, false), hat: both(crop(), (p, team) => p.paint(limb(24, 31, 3, 72, 31, 3), team, { tone: 0.8 })), over: hammer }),
  noumounkeba: person({ skin: M, frame: [22, 75, 12], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 5, lip: 4, ...grey, wear: both(padded(INK.sosso, I), goldRing), hat: dome(I, { band: G }), over: shield }),
  keleya: person({ skin: M, frame: [20, 73, 11], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 11, lash: true, wear: both(boubou(INK.sosso, C, true), beads(INK.mali)), hat: wrap(INK.mali), over: (p) => { calabash(p); for (const x of [74, 82]) p.line(W, 3, x, 70, x + 3, 60, 1.4).line(W, 3, x + 3, 60, x, 50, 1.4); } }),
  // 다른 나라의 왕과 장수
  hillChief: person({ skin: M, frame: [23, 73, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 2, wear: both(draped(INK.hillfolk), cowryRing), hat: plumed(R, R, R), over: both(chalk, spear) }),
  mansaKonkon: person({ skin: M, frame: [23, 75, 13], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 13, beard: 3, lip: 3, wear: both(boubou(INK.nations, G), charms), hat: cowries(B), over: shells }),
  diaghanKing: person({ skin: U, frame: [21, 75, 11], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 3, lip: 4, wear: both(padded(INK.diaghan, W), goldRing), hat: turban(null, { tail: true, jewel: R }), over: sword }),
  diaghanRider: person({ skin: U, frame: [20, 73, 11], brow: 1.6, open: 4, thick: 3, mouth: 'calm', nose: 13, wear: padded(C), hat: veiled(), over: spear }),
  kitaMansa: person({ skin: M, frame: [21, 76, 12], brow: 1.4, open: 5, thick: 4, mouth: 'calm', nose: 13, beard: 7, lip: 4, ...white, under: bow, wear: both(boubou(INK.kita, H, true), cowryRing), hat: cowries(null, true) }),
  kitaKeeper: person({ skin: M, frame: [23, 74, 15], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 11, beard: 1, wear: both(draped(INK.kita), charms), hat: cowries(), over: both(chalk, spear) }),
  jolofKing: person({ skin: M, frame: [22, 74, 13], brow: 1.2, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 4, lip: 4, wear: both(boubou(W, INK.egypt), goldRing), hat: dome(R, { band: G }), over: (p) => p.paint(curve([[64, 104], [70, 82], [84, 76], [98, 84], [98, 104]]), INK.ginger, { tone: 0.6 }).paint(curve([[84, 78], [92, 88], [90, 104], [86, 92]]), INK.hair, { tone: 0.6 }) }),
  // 사냥꾼과 이야기 속 사람들
  hunterSeer: person({ skin: M, frame: [19, 76, 9], brow: 0.8, open: 5, thick: 3, mouth: 'calm', nose: 13, chin: 7, lip: 3, ...grey, under: bow, wear: both(boubou(H, L, true), charms), hat: hunter({ cap: H, feathers: [B], hair: I }), over: shells }),
  oulani: person({ skin: M, frame: [20, 72, 11], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 11, under: bow, wear: both(draped(L), charms), hat: hunter({ cap: L, feathers: [W, R] }) }),
  buffaloWoman: person({ skin: M, frame: [20, 77, 9], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 14, ...white, under: (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 18], [48 + side * 34, 22], [48 + side * 46, 10], [48 + side * 42, -6], [48 + side * 38, 8], [48 + side * 24, 10]]), H, { tone: -0.6 }); }, wear: draped(INK.stone, false), hat: both(crop(INK.silver, 16), wrinkles), over: staff }),
  witchElder: person({ skin: M, frame: [19, 76, 9], brow: 1.4, open: 4, thick: 2, mouth: 'smile', nose: 15, ...white, wear: both(boubou(INK.night, H, true), cowryRing), hat: both(wrap(INK.night), wrinkles), over: calabash }),
  farakourou: person({ skin: M, frame: [23, 74, 15], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 12, beard: 6, lip: 4, ...grey, wear: draped(L, false), hat: bald, over: hammer }),
};
