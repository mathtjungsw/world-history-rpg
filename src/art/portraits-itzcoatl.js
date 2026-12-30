import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { both } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { bob, bowl, chisel, conch, flower, jar, maize, scar, sweat } from './portraits-pachacuti.js';
import { wrinkles } from './portraits-saladin.js';
import { strands } from './portrait-parts.js';

// 이츠코아틀 편의 인물. 살아 있을 때 그린 초상화가 없어 생김새는 모두 게임용 각색이다. 터키석 관과 붉은 깃 모자, 등에 진 북, 독수리와 재규어의 투구,
// 한쪽 어깨에서 묶은 망토, 뿔처럼 감아올린 여인의 머리는 사아군의 책에 적힌 차림을 따랐고, 도시마다 다른 빛깔과 쓰개는 게임용 각색이다.

const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const barbs = (x, y) => (mod(x * 0.6 + y, 4) === 0 ? -0.9 : 0.25);
const downy = (x, y) => (mod(y + Math.abs(mod(x, 10) - 5), 7) < 1.5 ? -1.2 : 0.35);
const folds = (x, y) => (mod(x + y * 0.2, 11) === 0 ? -1.1 : 0.15);
const quilt = (x, y) => (mod(x + y, 9) === 0 || mod(x - y, 9) === 0 ? -1.1 : 0.3);
const twist = (x, y) => (mod(y + x * 0.34 + 60, 6) < 1.4 ? -1.4 : 0.3);
const spotted = (x, y) => { const d = Math.hypot(mod(x + mod(y / 9, 2) * 5, 10) - 4.5, mod(y, 9) - 4); return d < 1.2 ? 0.6 : d < 2.8 ? -2.6 : 0.3; };
const mosaic = (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -0.7 : 0.5);
const fret = (x, y) => { const u = mod(x, 10), v = mod(y, 8); return v < 1.4 || (u < 1.6 && v < 6) || (v > 4.4 && v < 6 && u < 7) || (u > 5.4 && u < 7 && v > 2.8 && v < 6) ? -1.9 : 0.5; };

const T = INK.tan, U = INK.umber, R = INK.rome, W = INK.snow, B = INK.black, Y = INK.yellow, F = INK.leaf, C = INK.cream, G = INK.bronze, N = INK.stone, H = INK.hair, Q = INK.mexica, L = INK.leather, D = INK.night, A = INK.adobe, S = INK.silver;

// ---- 머리에 쓴 것

const plumes = (p, inks, { y = 0, spread = 9, long = 17, turn = 1.5 } = {}) => inks.forEach((ink, k) => { const dx = (k - (inks.length - 1) / 2) * spread; p.paint(ellipse(48 + dx, y + Math.abs(dx) * 0.16, 4.8, long, dx * turn), ink, { tone: 0.8, detail: barbs }).line(L, 2, 48 + dx * 0.7, y + long - 2, 48 + dx * 1.1, y - long * 0.6, 0.7); });
const spools = (p, ink = Q) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 60, 6, 6.8), ink, { tone: 1 }).paint(ellipse(48 + side * 24, 60, 3.4, 4), G, { tone: 1.2 }).paint(ellipse(48 + side * 24, 60, 1.4, 1.6), B, { tone: 0.2 }); };
// 정수리에 묶어 세운 머리
const knot = ({ hair = H, tie = R, inks = [], ears = Q, band = null, long = 58 } = {}) => (p, team) => {
  plumes(p, inks, { y: -2 });
  p.paint(curve([[34, 12], [31, 0], [38, -8], [48, -11], [58, -8], [65, 0], [62, 12]]), hair, { tone: 0.6, detail: strands });
  bob(hair, long)(p);
  p.paint(limb(33, 9, 3, 63, 9, 3), tie ?? team, { tone: 0.9, detail: twist });
  if (band) p.paint(limb(23, 30, 3, 73, 30, 3), band === true ? team : band, { tone: 0.8, detail: twist });
  if (ears) spools(p, ears);
};
// 앞이 뾰족한 터키석 관
const diadem = ({ hair = H, inks = [], cap = null, ink = null } = {}) => (p, team) => {
  plumes(p, inks, { y: -5, spread: 10, long: 18, turn: 1.7 });
  bob(hair, 64)(p);
  if (cap) p.paint(curve([[22, 32], [23, 17], [34, 5], [48, 1], [62, 5], [73, 17], [74, 32], [48, 24]]), cap, { tone: 0.6, detail: downy });
  p.paint(curve([[21, 37], [21, 28], [36, 23], [43, 14], [48, 3], [53, 14], [60, 23], [75, 28], [75, 37], [62, 32], [48, 31], [34, 32]]), ink ?? Q, { tone: 0.9, detail: mosaic });
  p.paint(limb(21, 37, 1.8, 48, 32, 1.8), G, { tone: 1.3 }).paint(limb(48, 32, 1.8, 75, 37, 1.8), G, { tone: 1.3 }).paint(ellipse(48, 20, 4, 5), G, { tone: 1.4 }).paint(ellipse(48, 20, 1.8, 2.4), R, { tone: 1 });
  spools(p);
};
const beakHelm = (p, coat, detail, eye, ears) => {
  bob()(p);
  for (const side of [-1, 1]) if (ears) p.paint(curve([[48 + side * 16, 2], [48 + side * 20, -13], [48 + side * 31, -8], [48 + side * 31, 8]]), coat, { tone: 0.5, detail }).paint(curve([[48 + side * 20, 0], [48 + side * 23, -8], [48 + side * 29, -5], [48 + side * 28, 4]]), INK.jujube, { tone: 0.2 });
  p.paint(curve([[16, 58], [14, 20], [26, 2], [40, -5], [56, -5], [70, 2], [82, 20], [80, 58], [73, 48], [70, 33], [58, 30], [48, 31], [38, 30], [26, 33], [23, 48]]), coat, { tone: 0.6, detail });
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 14, 10, 5.4, 4.4, side * 14), eye, { tone: 1.3 }).paint(ellipse(48 + side * 13.4, 10, 2, 3), B, { tone: -0.8 }).line(L, 0, 48 + side * 7, 7, 48 + side * 20, 3, 1.8);
};
const eagle = ({ inks = [F, Q, F, Q, F], coat = W } = {}) => (p) => {
  plumes(p, inks, { y: -5, spread: 12, long: 15, turn: 1.8 });
  beakHelm(p, coat, downy, Y);
  p.paint(curve([[38, 14], [48, 6], [58, 14], [57, 24], [48, 36], [39, 24]]), Y, { tone: 0.9 }).line(L, 1, 48, 9, 48, 32, 1).line(L, 0, 43, 16, 44, 20, 1.6).line(L, 0, 53, 16, 52, 20, 1.6);
};
const muzzle = (p, nose = B) => { p.paint(curve([[35, 22], [38, 13], [48, 10], [58, 13], [61, 22], [54, 29], [42, 29]]), C, { tone: 0.7 }).paint(curve([[42, 12], [54, 12], [50, 18], [46, 18]]), nose, { tone: 0.6 }).line(L, 0, 48, 18, 48, 25, 1); for (const x of [38, 43, 53, 58]) p.paint(shape([[x - 2, 27], [x + 2, 27], [x, 35]], { round: 0.2 }), W, { tone: 1.2 }); };
const jaguar = ({ inks = [] } = {}) => (p) => { plumes(p, inks, { y: -5, spread: 12, long: 15 }); beakHelm(p, INK.bamboo, spotted, F, true); muzzle(p); };
const coyote = ({ inks = [], coat = INK.ginger } = {}) => (p) => {
  plumes(p, inks, { y: -4, spread: 13, long: 15 });
  for (const side of [-1, 1]) p.paint(shape([[48 + side * 10, 2], [48 + side * 22, -20], [48 + side * 33, 6]], { round: 0.5 }), coat, { tone: 0.5, detail: barbs }).paint(shape([[48 + side * 16, 0], [48 + side * 22, -12], [48 + side * 28, 3]], { round: 0.5 }), INK.jujube, { tone: 0.2 });
  beakHelm(p, coat, barbs, Y); muzzle(p);
};
// 금빛 고깔
const cone = ({ ink = G, inks = [], tall = 0 } = {}) => (p, team) => {
  plumes(p, inks, { y: 6, spread: 13, long: 15, turn: 1.8 });
  bob(H, 62)(p);
  p.paint(shape([[21, 35], [42, -12 - tall], [54, -12 - tall], [75, 35], [62, 30], [48, 28], [34, 30]], { round: 0.6 }), ink, { tone: 0.7, detail: (x, y) => (mod(y + Math.abs(x - 48) * 0.2, 9) < 1.8 ? -1.4 : 0.2) }).paint(limb(21, 35, 3.2, 75, 35, 3.2), team, { tone: 1, detail: twist });
  p.paint(ellipse(48, 21, 5, 5), Q, { tone: 1 }).paint(ellipse(48, 21, 2.2, 2.2), G, { tone: 1.4 });
  spools(p, G);
};
const bloom = (p, x, y, r, ink) => { for (let k = 0; k < 6; k += 1) { const a = (k / 6) * Math.PI * 2 + x; p.paint(ellipse(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, r * 0.58, r * 0.58), ink, { tone: 0.8 }); } p.paint(ellipse(x, y, r * 0.5, r * 0.5), Y, { tone: 1.3 }); };
const garland = ({ inks = [W, null, W, null, W], fan = [], hair = H, big = 0 } = {}) => (p, team) => {
  plumes(p, fan, { y: -3, spread: 10, long: 16, turn: 1.7 });
  knot({ hair, tie: F, ears: F })(p, team);
  p.paint(limb(22, 32, 3, 74, 32, 3), F, { tone: 0.7, detail: barbs });
  inks.forEach((ink, k) => bloom(p, 24 + k * (48 / (inks.length - 1)), 30 - Math.sin((k / (inks.length - 1)) * Math.PI) * 5, 6.6 + big, ink ?? team));
};
const reedHat = ({ inks = [], ink = INK.bamboo } = {}) => (p, team) => {
  plumes(p, inks, { y: -6, spread: 9, long: 15 });
  bob(H, 62)(p);
  p.paint(curve([[27, 26], [32, 6], [48, 0], [64, 6], [69, 26], [48, 22]]), ink, { tone: 0.5, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -0.8 : 0.4) });
  p.paint(curve([[2, 34], [20, 25], [48, 20], [76, 25], [94, 34], [72, 34], [48, 31], [24, 34]]), ink, { tone: 0.7, detail: (x) => (mod(x, 6) === 0 ? -1.2 : 0.2) }).paint(limb(28, 25, 2.6, 68, 25, 2.6), team, { tone: 0.9 });
};
// 목화로 만든 높은 모자
const cottonHat = ({ inks = [] } = {}) => (p, team) => {
  plumes(p, inks, { y: 0, spread: 13, long: 16 });
  bob(H, 62)(p);
  p.paint(shape([[21, 36], [30, -8], [66, -8], [75, 36], [62, 30], [48, 28], [34, 30]], { round: 0.8 }), W, { tone: 0.5, detail: (x, y) => (mod(y + x * 0.1, 8) < 1.6 ? -1 : 0.2) }).paint(limb(21, 35, 3.4, 75, 35, 3.4), team, { tone: 0.8, detail: (x) => (mod(x, 8) < 3 ? -1.6 : 0.4) }).paint(limb(26, 12, 2, 70, 12, 2), team, { tone: 0.7 });
  spools(p, G);
};
// 기름과 그을음으로 굳힌 사제의 긴 머리
const priest = ({ hair = H, inks = [], tie = null } = {}) => (p, team) => {
  plumes(p, inks, { y: -2, spread: 11 });
  for (const side of [-1, 1]) for (const k of [0, 1, 2]) p.paint(limb(48 + side * (17 + k * 3), 26, 5, 48 + side * (24 + k * 5), 96 - k * 6, 3), hair, { tone: 0.5 - k * 0.15, detail: (x, y) => (mod(y + x * side, 8) < 1.6 ? -1.2 : 0.4) });
  bob(hair, 60)(p);
  p.paint(limb(23, 29, 3.4, 73, 29, 3.4), tie ?? team, { tone: 0.8, detail: twist });
};
// 뿔처럼 감아올린 여인의 머리
const horns = ({ hair = H, cloth = null, flowers = false } = {}) => (p, team) => {
  p.paint(curve([[23, 52], [22, 26], [32, 11], [48, 6], [64, 11], [74, 26], [73, 52], [67, 36], [57, 27], [48, 21], [39, 27], [29, 36]]), hair, { tone: 0.5, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 8, 12], [48 + side * 13, -4], [48 + side * 24, -9], [48 + side * 30, 0], [48 + side * 24, 13], [48 + side * 16, 17]]), hair, { tone: side < 0 ? 0.8 : 0.5, detail: strands }).paint(limb(48 + side * 14, 7, 2.2, 48 + side * 25, 11, 2.2), cloth ?? team, { tone: 0.9 });
  if (flowers) for (const [x, ink] of [[24, team], [72, W]]) bloom(p, x, 28, 6, ink);
  spools(p);
};

// ---- 옷

const skin = (p) => p.paint(curve([[0, 104], [4, 90], [16, 80], [32, 77], [64, 77], [80, 80], [92, 90], [96, 104]]), T, { tone: 0.2 });
const cotton = (trim = null) => (p, team) => {
  skin(p);
  p.paint(curve([[8, 104], [11, 84], [28, 74], [68, 74], [85, 84], [88, 104]]), C, { tone: 0.6, detail: quilt });
  p.paint(limb(33, 76, 3.2, 63, 76, 3.2), trim ?? team, { tone: 0.7 }).paint(shape([[42, 77], [54, 77], [48, 92]], { round: 0.2 }), T, { tone: 0 });
};
const feathered = (ink = null, collar = Q) => (p, team) => {
  skin(p);
  p.paint(curve([[7, 104], [10, 85], [28, 74], [68, 74], [86, 85], [89, 104]]), ink ?? team, { tone: 0.4, detail: downy });
  p.paint(curve([[26, 75], [48, 72], [70, 75], [67, 89], [48, 97], [29, 89]]), collar, { tone: 0.7, detail: mosaic }).paint(curve([[34, 74], [62, 74], [57, 82], [48, 86], [39, 82]]), T, { tone: 0.1 });
  for (const [x, y] of [[33, 93], [41, 98], [48, 100], [55, 98], [63, 93]]) p.paint(ellipse(x, y, 2.6, 3.4), G, { tone: 1.3 });
};
// 한쪽 어깨에서 묶은 망토
const tilma = (ink = W, trim = null, print = folds) => (p, team) => {
  skin(p);
  p.paint(curve([[0, 104], [3, 86], [18, 77], [38, 75], [66, 76], [80, 82], [70, 92], [52, 98], [40, 104]]), ink ?? team, { tone: 0.3, detail: print });
  p.line(trim ?? team, 3, 72, 90, 52, 98, 2.6).line(trim ?? team, 3, 52, 98, 39, 104, 2.6);
  p.paint(ellipse(74, 80, 6.4, 5.4, 20), ink ?? team, { tone: 0.8 }).paint(limb(78, 82, 3, 86, 94, 2), ink ?? team, { tone: 0.5 }).paint(limb(73, 84, 2.6, 74, 96, 1.8), ink ?? team, { tone: 0.3 });
};
const huipil = (ink = W, trim = null) => (p, team) => {
  p.paint(curve([[2, 104], [6, 86], [26, 75], [70, 75], [90, 86], [94, 104]]), ink, { tone: 0.4, detail: folds });
  p.paint(shape([[34, 74], [62, 74], [58, 85], [38, 85]], { round: 0.2 }), trim ?? team, { tone: 0.6, detail: fret }).paint(curve([[38, 74], [58, 74], [54, 79], [42, 79]]), T, { tone: 0.2 }).paint(shape([[37, 90], [59, 90], [58, 104], [38, 104]], { round: 0 }), trim ?? team, { tone: 0.5, detail: fret });
};
const bareChest = (p, team) => { skin(p); p.paint(curve([[12, 104], [16, 84], [34, 75], [62, 75], [80, 84], [84, 104]]), U, { tone: 0.3 }).line(L, 1, 36, 82, 45, 85, 1).line(L, 1, 60, 82, 51, 85, 1).line(team, 3, 24, 80, 62, 104, 4); };
const jade = (ink = F) => (p) => { for (let k = 0; k <= 11; k += 1) { const a = (k / 11) * Math.PI; p.paint(ellipse(48 + Math.cos(a) * 20, 77 + Math.sin(a) * 15, 3.2, 3.2), k % 2 ? ink : G, { tone: 1 }); } };
const disk = (ink = G) => (p) => p.paint(ellipse(48, 93, 9, 9), ink, { tone: 1 }).paint(ellipse(48, 93, 6.2, 6.2), B, { tone: 1.2 }).line(W, 4, 45, 95, 50, 89, 1.4);

// ---- 얼굴

const stripes = (ink) => (p, team) => { for (const side of [-1, 1]) for (const y of [54, 58.4]) p.line(ink ?? team, 3, 48 + side * 7, y, 48 + side * 19, y - 2, 1.8); };
const soot = (p) => { p.paint(limb(28, 50, 3.4, 40, 52, 3), B, { tone: 0.9, edge: false }).paint(limb(56, 52, 3, 68, 50, 3.4), B, { tone: 0.9, edge: false }); };
const yellowJaw = (p) => { for (const side of [-1, 1]) p.line(Y, 3, 48 + side * 6, 66, 48 + side * 19, 58, 2.4); };
const noseBar = (ink = Q) => (p) => p.paint(limb(41, 58.4, 1.8, 55, 58.4, 1.8), ink, { tone: 1.2 });
const labret = (ink = G) => (p) => p.paint(ellipse(48, 70, 2.2, 3), ink, { tone: 1.3 });

// ---- 손에 든 것

const blade = (p) => {
  p.paint(limb(72, 104, 2.6, 75, 86, 2.6), L, { tone: 0.7 });
  for (let k = 0; k < 7; k += 1) for (const side of [-1, 1]) { const [x, y] = [77 + k * 1.9 + side * 8, 80 - k * 9.4 + side * 1.6]; p.paint(shape([[x - side * 3, y + 4], [x + side * 3, y + 3], [x + side * 4, y - 3], [x - side * 2, y - 4]], { round: 0 }), D, { tone: 1.5 }); }
  p.paint(shape([[69, 87], [83, 89], [97, 18], [84, 14]], { round: 0.3 }), INK.bamboo, { tone: 0.5, detail: (x, y) => (mod(x * 0.4 + y, 8) === 0 ? -0.8 : 0.2) });
};
const pike = (p, team) => { p.paint(limb(80, 104, 2.4, 87, 30, 2.2), INK.horse, { tone: 0.8 }).paint(ellipse(88, 14, 9, 19, 6), D, { tone: 1.4, detail: (x, y) => (mod(y, 6) < 1.6 ? 0.9 : -0.3) }).paint(ellipse(88, 14, 5, 14, 6), INK.bamboo, { tone: 0.6 }); for (const [y, ink] of [[36, team], [42, W], [48, team]]) p.paint(ellipse(86, y, 5.4, 4), ink, { tone: 0.7, detail: barbs }); };
const bow = (p, team) => { p.line(C, 3, 78, 104, 90, 12, 1); p.paint(curve([[88, 10], [95, 22], [99, 44], [97, 70], [88, 104], [82, 104], [91, 70], [93, 44], [90, 24], [85, 13]]), INK.horse, { tone: 0.8 }).paint(limb(95, 46, 3.6, 95, 58, 3.6), team, { tone: 0.8 }); for (const [x, y] of [[8, 58], [15, 54], [22, 56]]) p.line(INK.bamboo, 3, x + 5, y + 40, x, y, 2).paint(ellipse(x, y, 3, 8, -8), x === 15 ? W : team, { tone: 0.7, detail: barbs }); };
const buckler = (mark = null) => (p, team) => { for (let k = -3; k <= 3; k += 1) p.paint(ellipse(16 + k * 5, 104 - Math.abs(k), 3, 7, -k * 4), k % 2 ? team : C, { tone: 0.6, detail: barbs }); p.paint(ellipse(16, 86, 19, 18), G, { tone: 0.8 }).paint(ellipse(16, 86, 15.6, 14.8), mark ?? C, { tone: 0.6, detail: downy }).paint(shape([[4, 92], [4, 86], [10, 86], [10, 80], [16, 80], [16, 74], [23, 74], [28, 80], [22, 86], [22, 92], [16, 92], [16, 98], [9, 98]], { round: 0 }), team, { tone: 0.6 }); };
const drumBack = (p) => { p.paint(shape([[2, 40], [26, 34], [32, 78], [8, 84]], { round: 0.3 }), G, { tone: 0.6, detail: (x, y) => (mod(y + x * 0.25, 9) < 2 ? -1.4 : 0.3) }).paint(ellipse(14, 37, 12.4, 5.4, -14), C, { tone: 0.8 }).paint(ellipse(14, 37, 7.4, 2.8, -14), INK.bamboo, { tone: 0.2, edge: false }).paint(ellipse(18, 60, 6, 6), R, { tone: 0.8 }).paint(ellipse(18, 60, 2.8, 2.8), Q, { tone: 1 }); };
const fan = (p, team) => { p.paint(limb(80, 104, 2.4, 84, 70, 2.2), G, { tone: 0.9 }); for (let k = -4; k <= 4; k += 1) { const a = k * 0.32 - Math.PI / 2; p.paint(ellipse(84 + Math.cos(a) * 21, 66 + Math.sin(a) * 21, 4.4, 11, k * 18), k % 2 ? team : F, { tone: 0.8, detail: barbs }); } p.paint(ellipse(84, 65, 8, 8), G, { tone: 1.1 }).paint(ellipse(84, 65, 4, 4), Q, { tone: 1 }); };
const smoker = (p) => { p.paint(limb(58, 104, 3, 82, 84, 2.8), INK.terracotta, { tone: 0.7 }).paint(curve([[72, 80], [98, 76], [97, 88], [86, 96], [74, 92]]), INK.terracotta, { tone: 0.5 }).paint(curve([[78, 78], [81, 66], [86, 72], [90, 64], [94, 77]]), INK.dawn, { tone: 1.2 }); for (const [x, y, r] of [[86, 54, 6], [80, 41, 7], [90, 28, 6]]) p.paint(ellipse(x, y, r, r * 0.8), S, { tone: 1.1, edge: false }); };
const snakes = (p) => { for (const [k, ink] of [[0, F], [1, INK.cuitlahuaca]]) p.paint(limb(66 + k * 12, 104, 3.6, 74 + k * 10, 84, 3.4), ink, { tone: 0.7, detail: twist }).paint(limb(74 + k * 10, 84, 3.4, 68 + k * 14, 68, 3), ink, { tone: 0.8, detail: twist }).paint(ellipse(70 + k * 14, 62, 6, 4.6, 30), ink, { tone: 1 }).paint(ellipse(72 + k * 14, 61, 1.2, 1.4), B, { tone: -0.6 }).line(R, 3, 75 + k * 14, 64, 80 + k * 14, 68, 1.2); };
const scroll = (p) => { p.paint(shape([[56, 82], [98, 76], [100, 100], [58, 106]], { round: 0 }), C, { tone: 0.8 }).line(L, 2, 70, 80, 72, 104, 1).line(L, 2, 84, 78, 86, 102, 1); for (const [x, y, ink] of [[63, 89, R], [64, 98, Q], [77, 87, Y], [78, 96, F], [92, 84, Q], [92, 94, R]]) p.paint(ellipse(x, y, 3.6, 3), ink, { tone: 0.6 }); p.paint(limb(80, 72, 1.6, 95, 44, 1.6), INK.bamboo, { tone: 0.8 }).paint(ellipse(79, 75, 2.6, 4.4, 28), B, { tone: 0.8 }); };
const basket = (fill) => (p) => { p.paint(shape([[60, 82], [98, 82], [94, 106], [64, 106]], { round: 0.5 }), INK.bamboo, { tone: 0.4, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -0.8 : 0.4) }); fill(p); };
const greens = (p) => { for (const [x, y, t] of [[66, 76, -28], [74, 72, -8], [83, 72, 10], [92, 76, 30]]) p.paint(ellipse(x, y, 5.4, 11, t), F, { tone: 0.7, detail: folds }); p.paint(ellipse(79, 80, 5, 5), R, { tone: 0.9 }); };
const boll = (p) => { for (const [x, y] of [[66, 79], [75, 73], [86, 74], [93, 80], [80, 81]]) p.paint(ellipse(x, y, 7, 6.4), W, { tone: 0.9 }); };
const duck = (p) => { p.paint(limb(60, 104, 2, 92, 60, 2), INK.horse, { tone: 0.8 }).paint(ellipse(80, 79, 14, 9, -52), INK.ginger, { tone: 0.6, detail: barbs }).paint(limb(88, 68, 3.4, 95, 56, 3), INK.ginger, { tone: 0.8 }).paint(ellipse(96, 54, 4, 3.6), INK.ginger, { tone: 1 }).paint(limb(72, 88, 2.4, 82, 98, 2), INK.dawn, { tone: 0.8 }); };
const ropeCage = (p) => { for (const x of [66, 76, 86, 96]) p.paint(limb(x, 60, 2, x + 1, 106, 2), INK.horse, { tone: 0.7 }); for (const y of [68, 92]) p.paint(limb(60, y, 2, 100, y - 1, 2), INK.bamboo, { tone: 0.7, detail: twist }); };
const boxed = (p) => p.paint(shape([[58, 80], [98, 80], [97, 106], [60, 106]], { round: 0 }), INK.horse, { tone: 0.5, detail: folds }).paint(shape([[55, 72], [100, 72], [98, 82], [58, 82]], { round: 0.2 }), INK.horse, { tone: 0.9 }).paint(ellipse(78, 92, 5, 5), G, { tone: 1 });
const goldSnake = (p) => { for (let k = 0; k < 22; k += 1) { const a = (k / 22) * Math.PI * 1.9 - 1.2; p.paint(ellipse(80 + Math.cos(a) * 13, 84 + Math.sin(a) * 13, 4.2, 4.2), G, { tone: 1 + (k % 2) * 0.3 }); } p.paint(ellipse(86, 70, 6.4, 5, 24), G, { tone: 1.5 }).paint(ellipse(88, 69, 1.4, 1.4), R, { tone: 1 }); };
const packed = (p) => { p.paint(limb(24, 32, 3, 10, 76, 3), INK.bamboo, { tone: 0.7, detail: twist }); };
const loadBack = (p) => p.paint(shape([[0, 34], [30, 26], [36, 84], [0, 92]], { round: 0.5 }), INK.hide, { tone: 0.4, detail: quilt }).line(L, 2, 0, 58, 34, 52, 2.4);
const godBundle = (p) => { p.paint(shape([[60, 8], [98, 4], [100, 74], [66, 80]], { round: 0.6 }), W, { tone: 0.2, detail: folds }).paint(limb(63, 30, 2.6, 99, 26, 2.6), R, { tone: 0.8 }).paint(limb(65, 54, 2.6, 99, 50, 2.6), Q, { tone: 0.8 }); for (const [x, t] of [[74, -20], [82, 0], [90, 20]]) p.paint(ellipse(x, 2, 4, 11, t), F, { tone: 0.8, detail: barbs }); };
const paddle = (p) => p.paint(limb(76, 104, 2.6, 86, 34, 2.4), INK.horse, { tone: 0.8 }).paint(curve([[80, 38], [82, 14], [90, 4], [97, 16], [93, 40]]), INK.horse, { tone: 0.6, detail: folds });
const cactus = (p) => { bowl(p); for (const [x, y, w, h, t] of [[79, 66, 10, 16, 4], [66, 74, 6.4, 10, -34], [93, 72, 6.4, 10, 30]]) { p.paint(ellipse(x, y, w, h, t), F, { tone: 0.7 }); for (const [a, b] of [[-4, -6], [3, -2], [-3, 4], [4, 7]]) p.dot(C, 4, x + a, y + b, 1, 2); } p.paint(ellipse(80, 49, 4.4, 4.4), R, { tone: 1 }); };
const reeds = (p) => { for (const [x, t] of [[78, -6], [86, 2], [94, 10]]) p.paint(limb(x, 104, 1.6, x + t * 0.7, 26, 1.4), F, { tone: 0.6 }).paint(ellipse(x + t * 0.8, 20, 3.6, 11, t), INK.horse, { tone: 0.6 }); };

const grey = { hair: INK.iron }, white = { hair: S };
const lady = (more) => person({ skin: T, frame: [19, 73, 10], brow: -0.2, open: 5, thick: 2, mouth: 'smile', nose: 11, lash: true, ...more });

export const ITZCOATL = {
  // 멕시카
  cuauhtemoc: person({skin:T,frame:[19,73,10],open:5,brow:1.4,nose:13,wear:tilma(Q,W,mosaic),hat:diadem({ink:Q}),over:blade}),
  cuauhtemocGuard: person({skin:T,frame:[22,74,13],open:3,brow:2,thick:3,wear:cotton(R),hat:cottonHat({inks:[W,Q,W]}),over:buckler(Q)}),
  cuauhtemocBow: person({skin:T,frame:[20,72,9],open:4,brow:1.3,wear:cotton(Q),hat:knot({band:R,ears:F}),over:bow}),
  cuauhtemocScout: person({skin:T,frame:[18,73,10],open:5,brow:1.1,wear:tilma(W,Q),hat:knot({inks:[Q,F],band:W})}),
  cuauhtemocAid: person({skin:T,frame:[21,75,11],open:3,brow:0.5,wear:tilma(Q,W),hat:knot({hair:S,band:Q}),over:basket(greens)}),
  itzcoatl: person({ skin: T, frame: [21, 76, 12], brow: 1.1, open: 4, thick: 3, mouth: 'calm', nose: 14, under: drumBack, wear: feathered(R), hat: both(both(diadem({ inks: [F, F, F, F, F], cap: R }), noseBar()), labret()), over: blade }),
  tlacaelelIz: person({ skin: T, frame: [20, 75, 11], brow: 1.4, open: 4, thick: 3, mouth: 'smile', nose: 14, wear: feathered(D, G), hat: both(eagle({ inks: [Q, F, W, F, Q] }), stripes(R)), over: buckler() }),
  moctezumaIz: person({ skin: T, frame: [20, 74, 11], brow: 0.6, open: 5, thick: 3, mouth: 'calm', nose: 13, wear: both(tilma(Q, R, mosaic), jade()), hat: both(knot({ inks: [F, Y, F], band: R }), labret(Q)), over: bow }),
  tlacahuepanIz: person({ skin: U, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 13, wear: feathered(R, Y), hat: both(eagle({ inks: [R, W, R, W, R] }), stripes(B)), over: blade }),
  cuatlecoatlIz: person({ skin: T, frame: [22, 76, 13], brow: 1, open: 4, thick: 4, mouth: 'frown', nose: 14, ...grey, wear: both(tilma(D, W, fret), disk()), hat: both(knot({ hair: INK.iron, inks: [B, W, B], band: W }), wrinkles), over: pike }),
  epcoatlIz: person({ skin: U, frame: [22, 73, 14], brow: 0.6, open: 5, thick: 4, mouth: 'smile', nose: 12, wear: cotton(Y), hat: knot({ inks: [Y, Y], band: Y, ears: G }), over: buckler(Q) }),
  tlatolzacaIz: person({ skin: T, frame: [19, 74, 10], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, wear: tilma(C, F), hat: knot({ tie: F, band: F, ears: S }), over: bow }),
  totopillaIz: person({ skin: T, frame: [19, 72, 11], brow: 1, open: 5, thick: 3, mouth: 'calm', nose: 12, wear: cotton(R), hat: both(knot({ inks: [R], band: R }), stripes(Y)), over: bow }),
  telpochIz: person({ skin: U, frame: [20, 71, 12], brow: 0.2, open: 6, thick: 3, mouth: 'smile', nose: 11, wear: cotton(), hat: knot({ ears: null, band: W }), over: blade }),
  cuauhtlatoaIz: person({ skin: U, frame: [22, 76, 12], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 14, wear: both(tilma(R, Y, fret), jade()), hat: both(diadem({ inks: [Q, W, Q], ink: G }), scar), over: pike }),
  cuitlahuacIz: person({ skin: T, frame: [20, 73, 11], brow: 0.8, open: 5, thick: 3, mouth: 'calm', nose: 13, wear: feathered(null, W), hat: both(diadem({ inks: [Q, F, Q] }), labret()), over: pike }),
  godBearerIz: person({ skin: U, frame: [20, 77, 10], brow: -0.4, open: 4, thick: 3, mouth: 'calm', nose: 14, under: godBundle, wear: tilma(D, Q), hat: both(priest({ tie: Q }), soot), over: null }),
  herbIz: lady({ skin: U, open: 4, ...grey, wear: huipil(W, F), hat: both(horns({ hair: INK.iron, cloth: F }), wrinkles), over: cactus }),
  schoolIz: person({ skin: T, frame: [20, 77, 11], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 14, ...grey, wear: both(tilma(R, W), jade(W)), hat: both(knot({ hair: INK.iron, tie: W, band: W }), wrinkles), over: conch }),
  acamaIz: person({ skin: T, frame: [21, 77, 11], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 14, ...white, wear: both(tilma(Q, G, mosaic), jade()), hat: both(diadem({ hair: S }), wrinkles), over: reeds }),
  chimalpoIz: person({ skin: T, frame: [18, 72, 10], brow: -1, open: 6, thick: 2, mouth: 'calm', nose: 11, wear: both(tilma(Q, W), jade(R)), hat: diadem(), over: jar(INK.terracotta) }),
  elderIz: person({ skin: U, frame: [19, 78, 9], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 15, chin: 6, ...white, wear: tilma(W, R), hat: both(knot({ hair: S, tie: R }), wrinkles), over: fan }),
  ecoztecIz: person({ skin: T, frame: [21, 73, 12], brow: -1.4, open: 6, thick: 3, mouth: 'frown', nose: 12, wear: tilma(C, Y), hat: both(knot({ band: Y }), sweat), over: null }),
  commonerIz: person({ skin: U, frame: [22, 74, 13], brow: -0.4, open: 4, thick: 4, mouth: 'smile', nose: 13, under: loadBack, wear: bareChest, hat: both(knot({ ears: null, tie: L, band: INK.bamboo }), packed), over: jar(A) }),
  marketIz: lady({ skin: U, wear: huipil(W, INK.xochimilca), hat: horns({ cloth: R }), over: basket(greens) }),
  fisherIz: person({ skin: U, frame: [20, 73, 11], brow: -0.2, open: 5, thick: 3, mouth: 'smile', nose: 12, wear: bareChest, hat: reedHat(), over: duck }),
  scribeIz: person({ skin: T, frame: [18, 77, 8], brow: -0.8, open: 4, thick: 3, mouth: 'calm', nose: 14, ...white, wear: tilma(C, B), hat: both(priest({ hair: S, tie: B }), wrinkles), over: scroll }),
  cookWomanIz: lady({ frame: [22, 72, 13], brow: 0.4, wear: huipil(INK.tlalhuica, W), hat: horns({ cloth: Y }), over: duck }),
  merchantIz: person({ skin: U, frame: [20, 74, 11], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 13, wear: tilma(INK.hide, INK.tlalhuica), hat: both(both(knot({ ears: G, band: W }), scar), sweat), over: basket(boll) }),
  maidenIz: lady({ open: 6, wear: both(huipil(Q, Y), jade(R)), hat: horns({ cloth: G, flowers: true }), over: goldSnake }),
  boyIz: person({ skin: T, frame: [20, 69, 12], brow: 0.4, open: 7, thick: 2, mouth: 'smile', nose: 9, wear: cotton(), hat: both(bob(H, 54), (p, team) => p.paint(limb(23, 31, 2.8, 73, 31, 2.8), team, { tone: 0.8, detail: twist })), over: buckler() }),
  sculptorIz: person({ skin: U, frame: [22, 75, 13], brow: 0, open: 4, thick: 4, mouth: 'smile', nose: 13, ...grey, wear: bareChest, hat: both(knot({ hair: INK.iron, tie: N, ears: null, band: N }), wrinkles), over: chisel }),
  // 함께 싸운 다른 도시의 사람들
  nezahualIz: person({ skin: T, frame: [19, 74, 10], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 13, wear: feathered(INK.water, Y), hat: both(coyote({ inks: [F, W, F] }), labret(Q)), over: flower }),
  temayahuaIz: person({ skin: U, frame: [23, 75, 14], brow: 2, open: 4, thick: 4, mouth: 'smile', nose: 13, wear: both(cotton(R), jade(W)), hat: both(knot({ tie: W, inks: [W, R, W, R, W], band: W, ears: S }), stripes(B)), over: blade }),
  xayacamachIz: person({ skin: T, frame: [20, 76, 11], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 14, ...grey, wear: tilma(R, W, fret), hat: both(diadem({ hair: INK.iron, inks: [W, W, W], ink: R }), wrinkles), over: bow }),
  totoquihuaIz: person({ skin: T, frame: [22, 74, 13], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 12, wear: both(tilma(INK.tepanec, G), jade()), hat: both(diadem({ inks: [INK.tepanec, W] }), labret()), over: fan }),
  // 테파넥
  maxtlaIz: person({ skin: T, frame: [23, 75, 13], brow: 2.2, open: 4, thick: 4, mouth: 'smile', nose: 14, wear: feathered(null, G), hat: both(both(cone({ inks: [R, F, R, F, R], tall: 0 }), stripes(null)), noseBar(G)), over: fan }),
  roadTepIz: person({ skin: U, frame: [23, 73, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 12, wear: cotton(), hat: both(knot({ tie: null, band: C }), stripes(null)), over: pike }),
  oarTepIz: person({ skin: U, frame: [21, 74, 13], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 12, wear: bareChest, hat: both(knot({ band: true, ears: G }), scar), over: paddle }),
  dikeTepIz: person({ skin: T, frame: [24, 74, 15], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 13, ...grey, wear: both(cotton(), disk()), hat: both(cone({ ink: C, inks: [R, R] }), wrinkles), over: pike }),
  archTepIz: person({ skin: U, frame: [19, 75, 10], brow: 1.6, open: 3, thick: 3, mouth: 'calm', nose: 14, wear: cotton(D), hat: both(knot({ inks: [R, W], band: true }), stripes(null)), over: bow }),
  plumeTepIz: person({ skin: T, frame: [22, 74, 12], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 13, wear: feathered(Y, R), hat: both(cone({ inks: [Y, R, Y, R, Y] }), stripes(null)), over: blade }),
  borderTepIz: person({ skin: U, frame: [22, 76, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 14, wear: feathered(N, INK.tepanec), hat: both(jaguar({ inks: [R, R, R] }), stripes(null)), over: pike }),
  palaceTepIz: person({ skin: T, frame: [24, 75, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, wear: both(feathered(null, Q), disk()), hat: both(cone({ inks: [W, R, W] }), labret()), over: pike }),
  templeTepIz: person({ skin: U, frame: [19, 77, 9], brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 15, wear: tilma(B, null, fret), hat: both(priest({ inks: [B, R, B] }), soot), over: smoker }),
  snakeTenIz: person({ skin: U, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, wear: feathered(F, INK.tepanec), hat: both(eagle({ coat: F, inks: [F, R, F, R, F] }), yellowJaw), over: blade }),
  tolTenIz: person({ skin: T, frame: [21, 73, 13], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 12, wear: cotton(INK.cuitlahuaca), hat: both(knot({ inks: [INK.cuitlahuaca, INK.cuitlahuaca], band: INK.cuitlahuaca }), stripes(null)), over: pike }),
  cuecuexIz: person({ skin: U, frame: [23, 75, 14], brow: 2.6, open: 5, thick: 5, mouth: 'shout', nose: 13, wear: both(feathered(D, INK.tepanec), jade(R)), hat: both(both(coyote({ coat: INK.jujube, inks: [R, Y, R] }), stripes(R)), scar), over: blade }),
  towerCoyIz: person({ skin: T, frame: [19, 74, 11], brow: 0.8, open: 6, thick: 3, mouth: 'frown', nose: 15, wear: cotton(Y), hat: both(knot({ inks: [Y], band: true }), yellowJaw), over: bow }),
  motherIz: lady({ frame: [18, 73, 9], brow: 0, wear: huipil(C, INK.tepanec), hat: horns({ cloth: INK.tepanec }), over: basket(greens) }),
  envoyTepIz: person({ skin: T, frame: [19, 74, 10], brow: -1.4, open: 7, thick: 2, mouth: 'frown', nose: 13, wear: tilma(W, null, fret), hat: both(knot({ band: true }), sweat), over: boxed }),
  // 아콜우아
  iztlacauhIz: person({ skin: T, frame: [22, 76, 12], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 14, wear: feathered(null, R), hat: both(jaguar({ inks: [F, Y, F] }), yellowJaw), over: blade }),
  nonoalcaIz: person({ skin: U, frame: [20, 74, 11], brow: 1.4, open: 4, thick: 3, mouth: 'smile', nose: 13, wear: both(tilma(null, W, fret), jade(R)), hat: both(knot({ tie: Y, inks: [Y, F], band: Y }), stripes(Y)), over: bow }),
  motoliniaIz: person({ skin: T, frame: [21, 77, 11], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 15, ...grey, wear: feathered(A, Q), hat: both(diadem({ hair: INK.iron, inks: [Y, Y], ink: INK.acolhua }), wrinkles), over: pike }),
  bearerIz: person({ skin: U, frame: [21, 72, 12], brow: 1.2, open: 6, thick: 4, mouth: 'shout', nose: 11, under: loadBack, wear: bareChest, hat: both(both(knot({ ears: null, tie: L, band: INK.bamboo }), sweat), packed), over: null }),
  // 찰코
  toteoIz: person({ skin: T, frame: [24, 74, 14], brow: 0.8, open: 4, thick: 3, mouth: 'frown', nose: 13, wear: both(tilma(null, G, fret), jade()), hat: both(diadem({ inks: [INK.chalca, Y, INK.chalca], ink: INK.chalca }), sweat), over: null }),
  quateoIz: person({ skin: U, frame: [20, 78, 10], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 15, chin: 5, ...white, wear: both(tilma(W, null), jade(INK.chalca)), hat: both(diadem({ hair: S, ink: F }), wrinkles), over: fan }),
  coateoIz: person({ skin: U, frame: [21, 75, 12], brow: -0.8, open: 4, thick: 4, mouth: 'smile', nose: 13, wear: tilma(C, null), hat: knot({ tie: null, ears: S, band: true }), over: ropeCage }),
  // 소치밀코
  yacaxaIz: person({ skin: T, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, wear: feathered(null, F), hat: both(garland({ fan: [F, INK.xochimilca, F, INK.xochimilca, F] }), noseBar(G)), over: blade }),
  pachimalIz: person({ skin: T, frame: [23, 77, 12], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 14, ...grey, wear: both(tilma(F, null, fret), jade(INK.xochimilca)), hat: both(garland({ hair: INK.iron, fan: [W, F, W], inks: [null, W, null, W, null] }), wrinkles), over: maize }),
  flowerArchIz: person({ skin: U, frame: [19, 73, 10], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, wear: cotton(F), hat: garland({ inks: [Y, null, Y] }), over: bow }),
  wallXoIz: person({ skin: U, frame: [24, 74, 15], brow: 1.4, open: 5, thick: 4, mouth: 'shout', nose: 12, wear: cotton(), hat: both(garland({ inks: [W, W, W] }), sweat), over: pike }),
  omenXoIz: person({ skin: U, frame: [19, 78, 9], brow: -1, open: 6, thick: 3, mouth: 'frown', nose: 15, ...white, wear: tilma(D, null, fret), hat: both(both(priest({ hair: S, inks: [INK.xochimilca, W, INK.xochimilca] }), soot), wrinkles), over: smoker }),
  // 쿠이틀라우악
  xochitlOlinIz: person({ skin: U, frame: [22, 75, 13], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 14, wear: feathered(null, W), hat: both(diadem({ inks: [W, INK.cuitlahuaca, W, INK.cuitlahuaca, W], ink: INK.cuitlahuaca }), stripes(W)), over: blade }),
  boatCuiIz: person({ skin: U, frame: [22, 73, 14], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, wear: bareChest, hat: reedHat({ inks: [W, W] }), over: paddle }),
  snakeCuiIz: person({ skin: T, frame: [18, 77, 8], brow: 0.8, open: 6, thick: 2, mouth: 'shout', nose: 15, wear: tilma(INK.cuitlahuaca, W), hat: both(priest({ inks: [F, W, F], tie: W }), soot), over: snakes }),
  dancerIz: lady({ frame: [18, 71, 10], brow: 0.8, open: 6, mouth: 'calm', wear: huipil(W, INK.cuitlahuaca), hat: horns({ cloth: INK.cuitlahuaca, flowers: true }), over: reeds }),
  // 틀랄우이카
  cuauhnaIz: person({ skin: T, frame: [22, 76, 13], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 14, wear: both(feathered(null, W), jade()), hat: both(cottonHat({ inks: [F, Y, F, Y, F] }), noseBar(G)), over: fan }),
  ravineTlaIz: person({ skin: U, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, wear: cotton(), hat: both(cottonHat({ inks: [R, R] }), stripes(null)), over: pike }),
  cottonTlaIz: person({ skin: T, frame: [20, 73, 11], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, wear: tilma(W, null), hat: cottonHat({ inks: [F] }), over: bow }),
};

export { cotton, cottonHat, knot, tilma, buckler, bow, blade };
