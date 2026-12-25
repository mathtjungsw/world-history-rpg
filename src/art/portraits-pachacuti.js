import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { both } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { wrinkles } from './portraits-saladin.js';
import { frizz, strands } from './portrait-parts.js';

// 파차쿠티 편의 인물. 살아 있을 때 그린 초상화가 없어 생김새는 모두 게임용 각색이다. 퓨마의 가죽과 왕의 붉은 술, 귀를 늘인 큰 귀걸이,
// 찬카의 땋은 머리와 붉은 칠, 코야의 높은 모자는 책에 나온 모습을 따랐고, 바둑판무늬 옷은 박물관에 남은 옷에서 떠올렸다.

const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const wide = [[4, 104], [8, 84], [30, 74], [66, 74], [88, 84], [92, 104]];
const twist = (x, y) => (mod(y + x * 0.34 + 60, 6) < 1.4 ? -1.4 : 0.3);
const barbs = (x, y) => (mod(x * 0.6 + y, 4) === 0 ? -0.9 : 0.25);
const stripes = (x, y) => (mod(y + Math.abs(x - 48) * 0.16, 9) < 2.4 ? 2 : mod(y + Math.abs(x - 48) * 0.16, 9) > 7 ? -1.2 : 0);
const folds = (x, y) => (mod(x + y * 0.2, 11) === 0 ? -1.1 : 0.15);
const weave = (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -0.8 : 0.4);
// 네모 칸마다 다른 무늬를 넣은 옷감
const tocapu = (x, y) => {
  const [u, v] = [mod(x, 12), mod(y, 12)];
  if (u < 1 || v < 1) return -2;
  const kind = mod(Math.floor(x / 12) + Math.floor(y / 12) * 2, 4);
  if (kind === 0) return (u < 6) === (v < 6) ? 2.2 : -0.6;
  if (kind === 1) return Math.abs(u - 6) + Math.abs(v - 6) < 4 ? 2.4 : 0;
  if (kind === 2) return mod(u + v, 5) < 2 ? 1.8 : -0.8;
  return u > 3 && u < 9 && v > 3 && v < 9 ? -1.6 : 1;
};

// ---- 머리

// 눈썹 위에서 가지런히 자른 앞머리와 귀를 덮는 옆머리
export const bob = (hair = INK.hair, long = 60) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 26], [48 + side * 26, 26], [48 + side * 28, 44], [48 + side * 27, long], [48 + side * 20, long], [48 + side * 20, 42]]), hair, { tone: side < 0 ? 0.6 : 0.2, detail: strands });
  p.paint(curve([[23, 40], [22, 24], [31, 11], [48, 5], [65, 11], [74, 24], [73, 40], [66, 36], [48, 35], [30, 36]]), hair, { tone: 0.5, detail: strands });
};
// 귓불을 늘여 끼운 금 귀걸이
const spools = (ink = INK.bronze) => (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 60, 6.6, 7.4), ink, { tone: 1.1 }).paint(ellipse(48 + side * 24, 60, 4, 4.6), ink, { tone: -0.3 }).paint(ellipse(48 + side * 24, 60, 1.8, 2), ink, { tone: 1.6 }); };
const plumes = (p, inks, y = 0, spread = 9) => inks.forEach((ink, k) => { const dx = (k - (inks.length - 1) / 2) * spread; p.paint(ellipse(48 + dx, y + Math.abs(dx) * 0.14, 4.6, 17, dx * 1.5), ink, { tone: 0.8, detail: barbs }).line(INK.leather, 2, 48 + dx * 0.7, y + 15, 48 + dx * 1.1, y - 10, 0.7); });
// 이마에 감은 끈과 금판, 깃
const llautu = ({ hair = INK.hair, inks = [], cloth = null, plate = true, ears = true, long = 60 } = {}) => (p, team) => {
  plumes(p, inks);
  bob(hair, long)(p);
  if (ears) spools()(p);
  for (const [y, ink] of [[30, cloth ?? team], [24, INK.yellow]]) p.paint(limb(23, y + 1, 3.2, 73, y + 1, 3.2), ink, { tone: 0.8, detail: twist });
  if (plate) p.paint(shape([[41, 9], [55, 9], [57, 27], [39, 27]], { round: 0.3 }), INK.bronze, { tone: 1.1 }).paint(ellipse(48, 18, 4.4, 5), INK.bronze, { tone: -0.3 }).paint(ellipse(48, 18, 2, 2.4), INK.bronze, { tone: 1.6 });
};
// 왕만 쓰는 붉은 술(마스카파이차)
const fringe = (p) => {
  p.paint(shape([[33, 27], [63, 27], [62, 39], [34, 39]], { round: 0.2 }), INK.rome, { tone: 0.6, detail: (x) => (mod(x, 3) === 0 ? -1.8 : 0.6) });
  for (let x = 35; x <= 61; x += 4.3) p.paint(limb(x, 26, 1.7, x, 29, 1.7), INK.bronze, { tone: 1.4 });
};
const royal = ({ hair = INK.hair, inks = [INK.snow, INK.black, INK.snow], ears = true } = {}) => (p, team) => { llautu({ hair, inks, ears, cloth: INK.rome })(p, team); fringe(p); };
// 이마 위에 올라앉은 퓨마의 얼굴
const puma = (p) => {
  const fur = (x, y) => frizz(x, y) * 0.35 + 0.2;
  bob()(p);
  spools()(p);
  fringe(p);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 15, 2], [48 + side * 20, -14], [48 + side * 32, -8], [48 + side * 31, 8]]), INK.ginger, { tone: 0.5, detail: fur }).paint(curve([[48 + side * 20, 0], [48 + side * 23, -9], [48 + side * 29, -5], [48 + side * 28, 4]]), INK.jujube, { tone: 0.2 });
  p.paint(curve([[17, 34], [16, 16], [26, 2], [40, -4], [56, -4], [70, 2], [80, 16], [79, 34], [68, 27], [58, 30], [48, 31], [38, 30], [28, 27]]), INK.ginger, { tone: 0.6, detail: fur });
  for (const side of [-1, 1]) {
    p.paint(ellipse(48 + side * 13, 9, 5, 3.6, side * 18), INK.yellow, { tone: 1.4 }).paint(ellipse(48 + side * 12.4, 9, 1.4, 3), INK.black, { tone: -1 });
    p.line(INK.leather, 0, 48 + side * 7, 6, 48 + side * 19, 2.4, 1.6);
  }
  p.paint(curve([[36, 22], [38, 14], [48, 11], [58, 14], [60, 22], [54, 28], [42, 28]]), INK.cream, { tone: 0.7 }).paint(curve([[42, 13], [54, 13], [50, 19], [46, 19]]), INK.black, { tone: 0.6 }).line(INK.leather, 0, 48, 19, 48, 25, 1);
  for (const x of [38, 43, 53, 58]) p.paint(shape([[x - 2, 26], [x + 2, 26], [x, 34]], { round: 0.2 }), INK.snow, { tone: 1.2 });
  for (const side of [-1, 1]) for (const y of [18, 21]) p.line(INK.snow, 3, 48 + side * 12, y, 48 + side * 23, y - 2 + (y - 18), 0.5);
};
// 엮은 투구
const cane = ({ crest = true } = {}) => (p, team) => {
  bob()(p);
  if (crest) p.paint(curve([[30, 10], [32, -4], [42, -10], [58, -10], [66, -3], [66, 10], [48, 4]]), team, { tone: 0.6, detail: barbs });
  p.paint(curve([[21, 34], [22, 18], [33, 6], [48, 2], [63, 6], [74, 18], [75, 34], [62, 29], [48, 28], [34, 29]]), INK.bamboo, { tone: 0.3, detail: weave });
  p.paint(limb(21, 33, 3.2, 75, 33, 3.2), team, { tone: 0.8, detail: twist });
  p.paint(ellipse(48, 17, 6, 6.4), INK.bronze, { tone: 1.2 });
};
// 찬카의 가늘게 땋은 머리
const chanka = ({ inks = [], silver = false } = {}) => (p, team) => {
  plumes(p, inks, 1, 11);
  for (const side of [-1, 1]) for (const k of [2, 1, 0]) p.paint(limb(48 + side * (18 + k * 2), 26, 4, 48 + side * (23 + k * 4.6), 84 - k * 5, 2.8), INK.hair, { tone: 0.6, detail: (x, y) => (mod(y + x * side, 6) < 1.6 ? -1.6 : 0.5) }).paint(limb(48 + side * (23 + k * 4.6) - 3, 85 - k * 5, 1.9, 48 + side * (23 + k * 4.6) + 3, 85 - k * 5, 1.9), team, { tone: 0.9 });
  p.paint(curve([[24, 42], [23, 25], [33, 11], [48, 7], [63, 11], [73, 25], [72, 42], [62, 31], [48, 27], [34, 31]]), INK.hair, { tone: 0.5, detail: (x, y) => (mod(Math.abs(x - 48) + y * 0.2, 6) === 0 ? -1.5 : 0.3) });
  p.paint(limb(24, 29, 2.8, 72, 29, 2.8), team, { tone: 0.8, detail: twist });
  if (silver) p.paint(ellipse(48, 24, 6.6, 6.6), INK.silver, { tone: 1.2 }).paint(ellipse(48, 24, 3, 3), INK.silver, { tone: -0.4 });
};
// 머리에 감아 둔 돌팔매 끈
const slung = ({ inks = [], hair = INK.hair, plate = false } = {}) => (p, team) => {
  plumes(p, inks, 1);
  bob(hair, 70)(p);
  p.paint(limb(23, 32, 2.6, 73, 30, 2.6), INK.cream, { tone: 0.6, detail: twist }).paint(limb(23, 25, 2.6, 73, 27, 2.6), team, { tone: 0.8, detail: twist });
  p.line(INK.cream, 3, 73, 30, 83, 46, 2.4).line(INK.cream, 3, 73, 28, 88, 40, 2.4).paint(ellipse(83, 48, 2.8, 4), team, { tone: 0.8 });
  if (plate) p.paint(ellipse(48, 27, 6, 6), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 27, 2.6, 2.6), INK.bronze, { tone: -0.3 });
};
// 귀를 덮는 털실 모자
const woollen = ({ knob = INK.snow, inks = [] } = {}) => (p, team) => {
  plumes(p, inks, 0, 40);
  bob(INK.hair, 56)(p);
  p.paint(curve([[20, 62], [19, 26], [30, 8], [48, 0], [66, 8], [77, 26], [76, 62], [70, 60], [70, 38], [60, 32], [48, 31], [36, 32], [26, 38], [26, 60]]), team, { tone: 0.4, detail: stripes });
  p.paint(ellipse(48, -1, 7, 6.6), knob, { tone: 0.8, detail: frizz });
  for (const side of [-1, 1]) p.line(team, 3, 48 + side * 25, 60, 48 + side * 26, 78, 2).paint(ellipse(48 + side * 26, 80, 3.4, 4), knob, { tone: 0.6 });
};
// 코야의 높은 모자
const peaked = ({ silver = false, tall = 0 } = {}) => (p, team) => {
  bob(INK.hair, 72)(p);
  p.paint(shape([[21, 36], [32, -12 - tall], [64, -12 - tall], [75, 36], [62, 30], [48, 28], [34, 30]], { round: 0.8 }), team, { tone: 0.4, detail: stripes });
  p.paint(limb(21, 35, 3, 75, 35, 3), INK.cream, { tone: 0.6, detail: twist });
  if (silver) p.paint(curve([[34, 12], [48, 4], [62, 12], [58, 24], [48, 29], [38, 24]]), INK.silver, { tone: 1.1 }).paint(ellipse(48, 16, 4, 4), INK.silver, { tone: -0.4 });
};
// 가운데 가르마를 타서 길게 땋은 여인의 머리
const parted = ({ cloth = null, hair = INK.hair, gold = false } = {}) => (p, team) => {
  for (const side of [-1, 1]) p.paint(limb(48 + side * 20, 34, 5.4, 48 + side * 25, 94, 3.6), hair, { tone: side < 0 ? 0.6 : 0.3, detail: (x, y) => (mod(y + Math.abs(x - 48 - side * 23), 7) < 1.6 ? -1.6 : 0.5) });
  p.paint(curve([[23, 46], [22, 26], [32, 12], [48, 7], [64, 12], [74, 26], [73, 46], [66, 34], [56, 26], [48, 20], [40, 26], [30, 34]]), hair, { tone: 0.5, detail: strands });
  if (cloth !== false) p.paint(curve([[23, 24], [29, 6], [48, -1], [67, 6], [73, 24], [62, 16], [48, 13], [34, 16]]), cloth ?? team, { tone: 0.5, detail: stripes });
  if (gold) p.paint(limb(27, 25, 2.4, 69, 25, 2.4), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 22, 5, 5), INK.bronze, { tone: 1.4 });
};
// 해 모양 관
const sunCrown = (hair) => (p, team) => {
  for (let k = 0; k <= 8; k += 1) { const a = Math.PI * (1.08 + (k / 8) * 0.84); p.paint(curve([[48 + Math.cos(a - 0.08) * 24, 26 + Math.sin(a - 0.08) * 20], [48 + Math.cos(a) * 42, 26 + Math.sin(a) * 36], [48 + Math.cos(a + 0.08) * 24, 26 + Math.sin(a + 0.08) * 20]]), INK.bronze, { tone: 1.1 }); }
  llautu({ hair, cloth: INK.snow, plate: false })(p, team);
  p.paint(ellipse(48, 17, 11, 11), INK.bronze, { tone: 1.2 });
  for (const x of [44, 52]) p.paint(ellipse(x, 15, 1.4, 1.8), INK.leather, { tone: -0.6, edge: false });
  p.line(INK.leather, 0, 44, 21, 52, 21, 1);
};

// ---- 옷

// 소매 없이 목만 트인 웃옷
const uncu = (ink = null, print = tocapu) => (p, team) => {
  p.paint(curve([[0, 104], [4, 90], [16, 80], [32, 77], [64, 77], [80, 80], [92, 90], [96, 104]]), INK.tan, { tone: 0.2 });
  p.paint(curve([[12, 104], [14, 82], [30, 74], [66, 74], [82, 82], [84, 104]]), ink ?? team, { tone: 0.3, detail: print });
  p.paint(shape([[36, 73], [60, 73], [48, 92]], { round: 0.2 }), INK.tan, { tone: 0 });
  p.line(INK.yellow, 3, 35, 74, 48, 93, 1.8).line(INK.yellow, 3, 48, 93, 61, 74, 1.8);
};
// 한쪽 어깨에서 묶은 겉옷
const mantle = (ink, trim = INK.yellow) => (p, team) => {
  p.paint(curve([[0, 104], [3, 84], [18, 74], [36, 73], [44, 80], [30, 92], [24, 104]]), ink ?? team, { tone: 0.3, detail: folds }).paint(curve([[96, 104], [93, 84], [78, 74], [60, 73], [52, 80], [66, 92], [72, 104]]), ink ?? team, { tone: 0, detail: folds });
  p.line(trim, 3, 43, 81, 29, 93, 1.8).line(trim, 3, 29, 93, 24, 104, 1.8).line(trim, 3, 53, 81, 67, 93, 1.8).line(trim, 3, 67, 93, 72, 104, 1.8);
  p.paint(ellipse(48, 81, 6, 5), ink ?? team, { tone: 0.9 });
};
// 여인의 어깨덮개와 은 핀(투푸)
const shawl = (ink = null, under = INK.snow, pin = INK.silver) => (p, team) => {
  p.paint(curve(wide), under, { tone: 0.2, detail: folds });
  p.paint(curve([[2, 104], [6, 84], [26, 74], [40, 74], [50, 88], [38, 104]]), ink ?? team, { tone: 0.4, detail: stripes }).paint(curve([[94, 104], [90, 84], [70, 74], [56, 74], [46, 88], [58, 104]]), ink ?? team, { tone: 0.1, detail: stripes });
  p.paint(limb(43, 91, 1.4, 62, 98, 1), pin, { tone: 1 }).paint(ellipse(41, 90, 6, 6), pin, { tone: 1.2 }).paint(ellipse(41, 90, 2.4, 2.4), pin, { tone: -0.5 });
};
const plainCoat = (ink) => uncu(ink, folds);
const sunDisk = (p) => { for (let k = 0; k < 14; k += 1) { const a = (k / 14) * Math.PI * 2; p.paint(limb(48 + Math.cos(a) * 9, 93 + Math.sin(a) * 9, 2.2, 48 + Math.cos(a) * 14.6, 93 + Math.sin(a) * 14.6, 0.8), INK.bronze, { tone: 1 }); } p.paint(ellipse(48, 93, 10, 10), INK.bronze, { tone: 1.2 }).paint(ellipse(48, 93, 6.6, 6.6), INK.bronze, { tone: 0 }); };
const mirror = (p) => { sunDisk(p); p.paint(ellipse(48, 93, 7, 7), INK.snow, { tone: 0.9 }).line(INK.snow, 4, 45, 96, 51, 89, 1.4); };
const paws = (p) => { for (const side of [-1, 1]) p.paint(limb(48 + side * 24, 77, 7, 48 + side * 14, 92, 5.4), INK.ginger, { tone: side < 0 ? 0.7 : 0.3, detail: (x, y) => frizz(x, y) * 0.4 }).paint(ellipse(48 + side * 13, 94, 5.6, 4.8), INK.ginger, { tone: 0.9 }); };
const shellBeads = (ink = INK.rome) => (p) => { for (let k = 0; k <= 12; k += 1) { const a = (k / 12) * Math.PI; p.paint(ellipse(48 + Math.cos(a) * 19, 76 + Math.sin(a) * 15, 3, 3), k % 2 ? ink : INK.snow, { tone: 0.9 }); } };
const crescent = (p) => p.paint(curve([[30, 77], [36, 90], [48, 97], [60, 90], [66, 77], [58, 82], [48, 85], [38, 82]]), INK.silver, { tone: 1 });

// ---- 얼굴에 칠한 것

const warpaint = (p) => { for (const side of [-1, 1]) for (const y of [54, 58.4]) p.line(INK.rome, 3, 48 + side * 7, y, 48 + side * 19, y - 2.4, 1.8); };
const oneStripe = (p) => p.line(INK.rome, 3, 30, 51, 66, 51, 2.2);
export const scar = (p) => p.line(INK.jujube, 4, 58, 32, 63, 52, 1.4).line(INK.jujube, 1, 59.4, 33, 64.4, 52, 0.7);
const bandage = (p) => p.paint(limb(24, 34, 4, 72, 26, 4), INK.snow, { tone: 0.6, detail: twist }).paint(ellipse(63, 28, 4, 3), INK.rome, { tone: 0.8, edge: false });
export const sweat = (p) => { for (const [x, y] of [[31, 40], [66, 44], [63, 58]]) p.paint(curve([[x, y - 4], [x + 2, y], [x, y + 2], [x - 2, y]]), INK.water, { tone: 1.6, edge: false }); };

// ---- 손에 든 것

const mace = (head = INK.bronze) => (p) => {
  p.paint(limb(76, 104, 2.6, 84, 34, 2.4), INK.horse, { tone: 0.8 });
  for (let k = 0; k < 6; k += 1) { const a = (k / 6) * Math.PI * 2 + 0.26; p.paint(shape([[84 + Math.cos(a - 0.6) * 5, 28 + Math.sin(a - 0.6) * 5], [84 + Math.cos(a) * 14, 28 + Math.sin(a) * 14], [84 + Math.cos(a + 0.6) * 5, 28 + Math.sin(a + 0.6) * 5]], { round: 0.5 }), head, { tone: 0.8 }); }
  p.paint(ellipse(84, 28, 7.4, 7.4), head, { tone: 0.7 }).paint(ellipse(84, 28, 3, 3), INK.horse, { tone: 0.6 });
};
const hatchet = (p) => p.paint(limb(76, 104, 2.6, 85, 30, 2.6), INK.horse, { tone: 0.9 }).paint(curve([[83, 32], [89, 27], [98, 23], [99, 38], [96, 53], [88, 48], [80, 45]]), INK.bronze, { tone: 1 }).line(INK.bronze, 4, 96, 27, 95, 49, 1.8).paint(shape([[83, 32], [73, 30], [72, 41], [81, 43]], { round: 0.4 }), INK.bronze, { tone: 0.5 }).paint(ellipse(79, 57, 3, 7, 14), INK.yellow, { tone: 0.8 }).paint(ellipse(84, 58, 3, 7, -10), INK.rome, { tone: 0.8 });
const lance = (tip = INK.bronze) => (p, team) => { p.paint(limb(78, 104, 2.2, 86, 18, 2), INK.horse, { tone: 0.8 }).paint(shape([[88, -6], [94, 8], [87, 20], [81, 7]], { round: 0.8 }), tip, { tone: 0.9 }); for (const [dy, ink] of [[24, team], [30, INK.yellow], [36, team]]) p.paint(ellipse(85 - (dy - 24) * 0.1, dy, 5.4, 4), ink, { tone: 0.7, detail: barbs }); };
const sling = (p, team) => {
  p.line(INK.cream, 3, 92, 70, 78, 104, 2.4).line(INK.cream, 2, 95, 71, 90, 104, 2.4);
  for (const y of [80, 90]) p.paint(ellipse(88 - (y - 80) * 0.4, y, 2.4, 2.4), team, { tone: 0.8 });
  p.paint(curve([[83, 72], [84, 60], [92, 54], [99, 60], [99, 72], [91, 76]]), team, { tone: 0.6, detail: weave }).paint(ellipse(91, 62, 6, 5.6), INK.stone, { tone: 0.9 });
};
const quipu = (p) => {
  p.paint(limb(52, 82, 2.2, 97, 76, 2.2), INK.cream, { tone: 0.8, detail: twist });
  [INK.rome, INK.yellow, INK.black, INK.leaf, INK.water, INK.rome, INK.snow].forEach((ink, k) => { const x = 56 + k * 6; p.paint(limb(x, 83 - k * 0.8, 1.2, x + 1, 104, 1.2), ink, { tone: 0.8 }); for (const y of [90, 97]) p.paint(ellipse(x + 0.6, y + ((k * 3) % 5) - 2, 2.2, 2), ink, { tone: 1.2 }); });
};
export const jar = (ink = INK.ginger) => (p) => p.paint(curve([[70, 104], [64, 92], [68, 80], [76, 74], [76, 66], [72, 62], [90, 62], [86, 66], [86, 74], [94, 80], [98, 92], [94, 104]]), ink, { tone: 0.6, detail: (x, y) => (y > 80 && y < 92 ? (Math.abs(mod(x, 10) - 5) + 81 > y ? -1.8 : 0.8) : 0) });
export const bowl = (p) => { p.paint(curve([[62, 86], [96, 86], [92, 100], [79, 105], [66, 100]]), INK.ginger, { tone: 0.6, detail: (x, y) => (mod(y, 7) < 1.4 ? -1.6 : 0.2) }); for (const [x, y, t] of [[68, 82, -34], [76, 78, -8], [84, 78, 14], [91, 83, 40]]) p.paint(ellipse(x, y, 4, 8.4, t), INK.leaf, { tone: 0.8 }); };
export const maize = (p) => { for (const [x, y, t] of [[74, 88, -16], [85, 84, 10], [94, 90, 26]]) p.paint(ellipse(x, y, 5, 12, t), INK.yellow, { tone: 0.7, detail: (a, b) => (mod(a, 3) === 0 || mod(b, 3) === 0 ? -1 : 0.4) }).paint(curve([[x - 6, y + 14], [x - 7, y + 2], [x, y + 10], [x + 7, y + 2], [x + 6, y + 14]]), INK.leaf, { tone: 0.7 }); };
const cup = (ink = INK.bronze) => (p) => p.paint(shape([[72, 66], [94, 66], [90, 94], [76, 94]], { round: 0.8 }), ink, { tone: 0.9, detail: (x, y) => (mod(y - 66, 10) < 1.6 ? -1.6 : 0.2) }).paint(ellipse(83, 66, 11, 3), INK.rome, { tone: 0.2 });
export const conch = (p) => p.paint(curve([[66, 88], [70, 74], [82, 68], [94, 72], [99, 82], [92, 92], [78, 96]]), INK.cream, { tone: 0.7, detail: (x, y) => (mod(Math.hypot(x - 70, y - 86), 6) < 1.4 ? -1.4 : 0.3) }).paint(ellipse(90, 84, 4.4, 7, 24), INK.jujube, { tone: 0.8 }).line(INK.rome, 3, 68, 88, 60, 104, 2);
export const chisel = (p) => { p.paint(shape([[62, 88], [90, 84], [97, 104], [60, 104]], { round: 0.3 }), INK.stone, { tone: 0.6 }).line(INK.stone, 1, 76, 87, 78, 103, 1.6); p.paint(ellipse(84, 74, 11, 9, -12), INK.iron, { tone: 0.8 }).line(INK.cream, 3, 77, 68, 91, 80, 2).line(INK.cream, 3, 90, 67, 78, 81, 2); };
const staff = (p) => { p.paint(limb(80, 104, 2.4, 86, 14, 2.4), INK.horse, { tone: 0.9 }); p.paint(ellipse(86, 10, 7.4, 7.4), INK.bronze, { tone: 1.2 }).paint(ellipse(86, 10, 3, 3), INK.bronze, { tone: -0.3 }); };
const heldMirror = (p) => { for (let k = 0; k < 12; k += 1) { const a = (k / 12) * Math.PI * 2; p.paint(limb(82 + Math.cos(a) * 12, 82 + Math.sin(a) * 12, 2, 82 + Math.cos(a) * 18, 82 + Math.sin(a) * 18, 0.8), INK.yellow, { tone: 1.4 }); } p.paint(ellipse(82, 82, 13, 13), INK.bronze, { tone: 1.2 }).paint(ellipse(82, 82, 9.6, 9.6), INK.water, { tone: 1.4 }).line(INK.snow, 4, 78, 86, 86, 77, 2); };
export const flower = (p) => { p.paint(limb(82, 104, 1.4, 84, 78, 1.2), INK.leaf, { tone: 0.8 }).paint(ellipse(78, 92, 3, 7, -40), INK.leaf, { tone: 0.8 }); for (let k = 0; k < 3; k += 1) p.paint(curve([[84 + (k - 1) * 3, 80], [80 + (k - 1) * 7, 70], [84 + (k - 1) * 8, 60], [88 + (k - 1) * 7, 70]]), INK.rome, { tone: 0.7 + k * 0.2 }); };
// 메고 다니는 우스코빌카의 상
const idol = (p) => p.paint(limb(76, 104, 2.4, 80, 60, 2.4), INK.horse, { tone: 0.8 }).paint(shape([[69, 30], [93, 30], [91, 62], [71, 62]], { round: 0.6 }), INK.stone, { tone: 0.6 }).paint(ellipse(76, 41, 3, 3), INK.black, { tone: 0.4 }).paint(ellipse(86, 41, 3, 3), INK.black, { tone: 0.4 }).paint(shape([[75, 51], [87, 51], [87, 56], [75, 56]], { round: 0 }), INK.rome, { tone: 0.4 }).paint(limb(68, 31, 3, 94, 31, 3), INK.chanca, { tone: 0.9 });
const rays = (p) => { for (let k = 0; k < 18; k += 1) { const a = (k / 18) * Math.PI * 2; p.paint(shape([[48 + Math.cos(a - 0.09) * 30, 40 + Math.sin(a - 0.09) * 30], [48 + Math.cos(a) * (k % 2 ? 48 : 58), 40 + Math.sin(a) * (k % 2 ? 48 : 58)], [48 + Math.cos(a + 0.09) * 30, 40 + Math.sin(a + 0.09) * 30]], { round: 0.2 }), INK.yellow, { tone: 1.4 }); } p.paint(ellipse(48, 40, 34, 36), INK.yellow, { tone: 1.6 }); };

const T = INK.tan, U = INK.umber, R = INK.rome, W = INK.snow, B = INK.black, Y = INK.yellow, F = INK.leaf, C = INK.cream, G = INK.bronze, N = INK.stone;
const grey = { hair: INK.iron }, white = { hair: INK.silver };

export const PACHACUTI = {
  // 잉카의 왕실
  pachacuti: person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 14, wear: both(uncu(), both(paws, mirror)), hat: puma, over: hatchet }),
  viracochaInca: person({ skin: T, frame: [20, 77, 9], brow: 0, open: 3, thick: 3, mouth: 'frown', nose: 15, ...white, wear: both(uncu(INK.crown), both(mantle(INK.crown), sunDisk)), hat: both(royal({ hair: INK.silver }), wrinkles), over: staff }),
  mamaRuntu: person({ skin: T, frame: [19, 75, 10], brow: -0.4, open: 4, thick: 2, mouth: 'calm', nose: 12, lash: true, ...grey, wear: shawl(INK.crown, C, G), hat: both(parted({ cloth: W, hair: INK.iron }), wrinkles), over: null }),
  incaRocca: person({ skin: T, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 13, wear: uncu(INK.water), hat: both(llautu({ inks: [Y, R, Y] }), scar), over: sling }),
  incaUrco: person({ skin: T, frame: [23, 73, 14], brow: 1.8, open: 3, thick: 3, mouth: 'smile', nose: 12, wear: both(uncu(), shellBeads(Y)), hat: llautu({ inks: [F, Y, R, Y, F] }), over: cup() }),
  capacYupanqui: person({ skin: T, frame: [21, 73, 12], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 13, wear: both(uncu(Y), crescent), hat: llautu({ inks: [R, W, R], cloth: Y }), over: mace(G) }),
  lloqueYupanqui: person({ skin: T, frame: [19, 74, 10], brow: 0.6, open: 5, thick: 3, mouth: 'calm', nose: 13, wear: uncu(INK.nations), hat: llautu({ inks: [B, W], cloth: INK.nations }), over: sling }),
  amaruTupac: person({ skin: T, frame: [20, 74, 11], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 13, wear: both(uncu(F), mantle(C)), hat: llautu({ inks: [F, W, F], cloth: F }), over: maize }),
  paucarUsnu: person({ skin: T, frame: [20, 72, 12], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 12, wear: uncu(R), hat: cane(), over: lance() }),
  tupacInca: person({ skin: T, frame: [18, 71, 10], brow: 0.4, open: 6, thick: 2, mouth: 'calm', nose: 11, wear: both(uncu(W), sunDisk), hat: royal({ inks: [W, W] }), over: null }),
  grandson: person({ skin: T, frame: [20, 68, 12], brow: -0.4, open: 7, thick: 2, mouth: 'smile', nose: 9, wear: uncu(Y), hat: bob(INK.hair, 56), over: flower }),
  mamaAnahuarqui: person({ skin: T, frame: [19, 72, 10], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 11, lash: true, wear: shawl(null, Y, G), hat: parted({ cloth: false, gold: true }), over: bowl }),
  // 쿠스코에 남은 사람들
  apuMayta: person({ skin: T, frame: [23, 75, 14], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 13, ...grey, wear: both(uncu(), sunDisk), hat: llautu({ hair: INK.iron, inks: [W, B, W] }), over: mace(G) }),
  vicaquirau: person({ skin: U, frame: [20, 77, 11], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 14, wear: both(uncu(INK.night), crescent), hat: llautu({ inks: [B, W, B], cloth: INK.night }), over: lance() }),
  urcoHuaranca: person({ skin: U, frame: [22, 73, 13], brow: 1.2, open: 5, thick: 4, mouth: 'smile', nose: 12, wear: uncu(INK.adobe, stripes), hat: cane({ crest: false }), over: sling }),
  chimaChaui: person({ skin: T, frame: [22, 72, 14], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: uncu(INK.egypt), hat: cane(), over: mace(N) }),
  paucarViracocha: person({ skin: U, frame: [20, 75, 11], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 14, wear: both(uncu(C), shellBeads()), hat: llautu({ inks: [R], cloth: C, plate: false }), over: lance(N) }),
  chananCuricoca: person({ skin: T, frame: [19, 72, 11], brow: 1.8, open: 5, thick: 2, mouth: 'shout', nose: 11, lash: true, wear: shawl(R, INK.night), hat: both(parted({ cloth: R }), oneStripe), over: mace(N) }),
  micoymana: person({ skin: T, frame: [18, 76, 8], brow: 0, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 5, ...white, wear: both(uncu(INK.water, folds), mantle(C, INK.water)), hat: both(llautu({ hair: INK.silver, plate: false, cloth: INK.water }), wrinkles), over: quipu }),
  mamacuna: person({ skin: T, frame: [19, 73, 9], brow: 0, open: 5, thick: 2, mouth: 'smile', nose: 11, lash: true, wear: shawl(W, W, G), hat: parted({ cloth: W, gold: true }), over: bowl }),
  villacUma: person({ skin: U, frame: [19, 77, 9], brow: 0.6, open: 4, thick: 3, mouth: 'calm', nose: 15, ...white, wear: both(uncu(W, folds), sunDisk), hat: both(sunCrown(INK.silver), wrinkles), over: null }),
  quilliscachi: person({ skin: U, frame: [20, 72, 11], brow: -0.8, open: 7, thick: 3, mouth: 'shout', nose: 12, wear: plainCoat(INK.adobe), hat: both(slung(), sweat), over: null }),
  skyVision: person({ skin: Y, frame: [20, 74, 11], brow: 0.2, open: 4, thick: 2, mouth: 'calm', nose: 12, hair: INK.ginger, under: rays, wear: both(uncu(W), sunDisk), hat: (p, team) => { llautu({ hair: INK.ginger, inks: [W, Y, W], cloth: W })(p, team); }, over: heldMirror }),
  // 일하는 사람들
  quipuKeeper: person({ skin: U, frame: [19, 77, 9], brow: -0.2, open: 3, thick: 3, mouth: 'smile', nose: 15, chin: 4, ...white, wear: both(uncu(INK.crown, folds), mantle(INK.night, R)), hat: both(llautu({ hair: INK.silver, plate: false, ears: false, cloth: R }), wrinkles), over: quipu }),
  incaMason: person({ skin: U, frame: [23, 74, 15], brow: 0.2, open: 4, thick: 4, mouth: 'smile', nose: 12, ...grey, wear: plainCoat(N), hat: both(slung({ hair: INK.iron }), wrinkles), over: chisel }),
  chasqui: person({ skin: T, frame: [18, 71, 10], brow: 0.2, open: 6, thick: 2, mouth: 'smile', nose: 11, wear: uncu(W, (x, y) => ((Math.floor(x / 8) + Math.floor(y / 8)) % 2 ? -2.6 : 0.4)), hat: (p, team) => { bob(INK.hair, 54)(p); p.paint(limb(23, 30, 3, 73, 30, 3), team, { tone: 0.8, detail: twist }); for (const [x, t] of [[30, -28], [37, -14], [59, 14], [66, 28]]) p.paint(ellipse(x, 6, 4, 13, t), W, { tone: 1, detail: barbs }); }, over: conch }),
  potter: person({ skin: U, frame: [20, 74, 11], brow: -1.2, open: 6, thick: 3, mouth: 'frown', nose: 12, wear: plainCoat(INK.jujube), hat: both(bob(INK.hair, 66), sweat), over: jar(INK.jujube) }),
  cuyoCapac: person({ skin: U, frame: [21, 76, 11], brow: -0.8, open: 4, thick: 3, mouth: 'frown', nose: 14, ...grey, wear: both(uncu(null, stripes), shellBeads(G)), hat: both(slung({ hair: INK.iron, inks: [R, W], plate: true }), wrinkles), over: cup(INK.horse) }),
  // 찬카
  astoHuaraca: person({ skin: T, frame: [23, 75, 14], brow: 2.4, open: 4, thick: 4, mouth: 'frown', nose: 13, wear: both(uncu(null, stripes), crescent), hat: both(chanka({ inks: [W, INK.chanca, W, INK.chanca, W], silver: true }), warpaint), over: lance(INK.silver) }),
  tomayHuaraca: person({ skin: U, frame: [22, 74, 13], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 12, wear: both(uncu(null, stripes), shellBeads()), hat: both(chanka({ inks: [B, W, B], silver: true }), warpaint), over: mace(INK.silver) }),
  statueBearer: person({ skin: U, frame: [23, 73, 15], brow: 1.6, open: 4, thick: 4, mouth: 'shout', nose: 12, wear: uncu(null, folds), hat: both(chanka(), oneStripe), over: idol }),
  mallma: person({ skin: T, frame: [20, 74, 11], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 13, wear: both(uncu(INK.night, stripes), shellBeads(INK.chanca)), hat: both(chanka({ inks: [R, R] }), oneStripe), over: mace(N) }),
  rapa: person({ skin: U, frame: [21, 72, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 11, wear: uncu(C, stripes), hat: both(chanka({ inks: [W] }), warpaint), over: lance(N) }),
  yanaVilca: person({ skin: U, frame: [20, 76, 11], brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 14, wear: uncu(B, stripes), hat: both(chanka({ inks: [B, B, B] }), oneStripe), over: lance(INK.silver) }),
  tecloVilca: person({ skin: T, frame: [19, 72, 11], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, wear: both(uncu(F, stripes), shellBeads()), hat: both(chanka({ inks: [F, W, F] }), warpaint), over: sling }),
  chancaEnvoy: person({ skin: T, frame: [19, 74, 10], brow: 0.8, open: 5, thick: 2, mouth: 'calm', nose: 13, wear: mantle(null, W), hat: both(chanka({ inks: [W, W] }), oneStripe), over: staff }),
  tupacUasco: person({ skin: T, frame: [22, 75, 13], brow: 0.6, open: 5, thick: 4, mouth: 'smile', nose: 13, wear: both(uncu(INK.chanca, stripes), sunDisk), hat: chanka({ inks: [INK.chanca, R, INK.chanca], silver: true }), over: lance() }),
  ancoAyllo: person({ skin: U, frame: [22, 76, 12], brow: 1.8, open: 4, thick: 4, mouth: 'calm', nose: 14, wear: both(uncu(INK.chanca, stripes), crescent), hat: both(both(chanka({ inks: [W, R, W] }), oneStripe), scar), over: mace(INK.silver) }),
  // 골짜기의 신치들
  ambushChief: person({ skin: U, frame: [20, 74, 11], brow: 1.8, open: 3, thick: 3, mouth: 'frown', nose: 13, wear: uncu(), hat: llautu({ inks: [F, F], plate: false }), over: sling }),
  caytoChani: person({ skin: U, frame: [23, 73, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 12, wear: plainCoat(null), hat: slung({ inks: [W] }), over: mace(N) }),
  tocayCapac: person({ skin: T, frame: [21, 76, 11], brow: 2, open: 3, thick: 3, mouth: 'smile', nose: 15, ...grey, wear: both(uncu(INK.crown, stripes), crescent), hat: slung({ hair: INK.iron, inks: [INK.crown, Y, INK.crown], plate: true }), over: lance(INK.silver) }),
  paucarAncho: person({ skin: U, frame: [24, 74, 15], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12, wear: both(uncu(N, stripes), shellBeads(G)), hat: slung({ inks: [R, R, R], plate: true }), over: lance() }),
  tocoriTupac: person({ skin: T, frame: [20, 73, 11], brow: 1.4, open: 5, thick: 3, mouth: 'smile', nose: 13, wear: uncu(INK.adobe, stripes), hat: slung({ inks: [W, F], plate: true }), over: sling }),
  illacumpi: person({ skin: U, frame: [21, 76, 12], brow: 1.6, open: 4, thick: 4, mouth: 'shout', nose: 13, ...grey, wear: both(uncu(null, stripes), sunDisk), hat: slung({ hair: INK.iron, inks: [Y, R, Y], plate: true }), over: mace(G) }),
  paucarTupac: person({ skin: T, frame: [22, 73, 13], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, wear: uncu(INK.jujube, stripes), hat: slung({ inks: [Y, Y] }), over: lance(N) }),
  pumaLloqui: person({ skin: U, frame: [20, 72, 12], brow: 2.2, open: 5, thick: 3, mouth: 'smile', nose: 11, under: (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 20, 4, 8, 9), INK.ginger, { tone: 0.5 }); }, wear: both(plainCoat(INK.ginger), paws), hat: slung(), over: sling }),
  ascasCahuana: person({ skin: U, frame: [22, 76, 13], brow: 1.4, open: 4, thick: 4, mouth: 'calm', nose: 14, ...grey, wear: both(uncu(INK.water, stripes), shellBeads()), hat: both(slung({ hair: INK.iron, inks: [B, W, B], plate: true }), wrinkles), over: mace(G) }),
  urcuCuna: person({ skin: T, frame: [23, 72, 14], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 11, wear: uncu(INK.water, folds), hat: slung({ inks: [B] }), over: lance(N) }),
  ocacique: person({ skin: U, frame: [21, 75, 12], brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 14, wear: both(uncu(R, stripes), shellBeads(INK.water)), hat: both(slung({ inks: [W, R, W], plate: true }), oneStripe), over: sling }),
  utuHuasi: person({ skin: T, frame: [24, 74, 15], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 12, wear: plainCoat(R), hat: both(slung({ inks: [R] }), scar), over: mace(N) }),
  chumpiChief: person({ skin: U, frame: [22, 75, 12], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, wear: both(uncu(INK.horse, stripes), shellBeads()), hat: woollen({ knob: R, inks: [W, W] }), over: lance(N) }),
  yanahuaraChief: person({ skin: T, frame: [21, 73, 13], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 12, wear: uncu(B, stripes), hat: both(woollen({ knob: B }), oneStripe), over: mace(N) }),
  // 소라스와 코야
  huacralla: person({ skin: U, frame: [23, 75, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, wear: both(uncu(null, stripes), crescent), hat: woollen({ knob: G, inks: [R, R] }), over: mace(G) }),
  chalcoPusaycu: person({ skin: T, frame: [20, 74, 11], brow: 1.4, open: 5, thick: 3, mouth: 'calm', nose: 13, wear: uncu(INK.jujube, stripes), hat: woollen(), over: lance() }),
  vilcasElder: person({ skin: U, frame: [20, 77, 10], brow: 0.4, open: 3, thick: 4, mouth: 'calm', nose: 15, chin: 5, ...white, wear: both(uncu(C, stripes), mantle(null, W)), hat: both(woollen({ knob: W }), wrinkles), over: staff }),
  chuchiCapac: person({ skin: T, frame: [24, 76, 14], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 14, ...grey, wear: both(uncu(null, stripes), crescent), hat: peaked({ silver: true, tall: 4 }), over: cup(INK.silver) }),
  collaCaptain: person({ skin: U, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 12, wear: uncu(C, stripes), hat: both(peaked(), scar), over: lance(INK.silver) }),
  collaPrince: person({ skin: T, frame: [22, 74, 13], brow: 2.2, open: 5, thick: 4, mouth: 'shout', nose: 13, wear: both(uncu(null, stripes), shellBeads()), hat: peaked({ silver: true }), over: mace(INK.silver) }),
  collaYounger: person({ skin: T, frame: [18, 72, 10], brow: 0.2, open: 6, thick: 3, mouth: 'calm', nose: 11, wear: uncu(null, folds), hat: both(peaked(), bandage), over: sling }),
};
