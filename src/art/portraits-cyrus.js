import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bald, both, jar, lamellae, shieldB, whip } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { blade, cup } from './portraits-hanxin.js';
import { axe } from './portraits-jeanne.js';
import { braids, fleece } from './portraits-mongol.js';
import { frizz, strands } from './portrait-parts.js';
import { bow, scarred, spear, veils, wrinkles } from './portraits-saladin.js';

// 키루스 편의 인물. 얼굴 생김은 모두 게임용 각색이다.
// 페르시아 사람의 주름 옷과 골진 관, 메디아 사람의 둥근 모자와 걸쳐 입는 외투는 페르세폴리스의 돋을새김을 따랐다.
// 사카의 뾰족한 모자는 비시툰, 바빌로니아 사람의 원뿔 관과 지팡이는 나보니도스의 비석, 마사게타이의 금 허리띠와 머리띠는 헤로도토스를 따랐다.

const chest = [[8, 104], [12, 84], [32, 74], [64, 74], [84, 84], [88, 104]];
const wide = [[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]];
const folds = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.2);
const rosette = (x, y) => { const [a, b] = [((x + (Math.floor(y / 11) % 2) * 6) % 12) - 6, (y % 11) - 5.5]; const r = Math.hypot(a, b); return r < 1.2 ? -1.4 : r < 3.2 ? 1.6 : 0.1; };
const flute = (x) => (Math.floor(Math.abs(x - 48)) % 6 < 1 ? -1.6 : 0.3);
const curls = (x, y) => (Math.hypot((((x + (Math.floor(y / 5) % 2) * 2.5) % 5) + 5) % 5 - 2.5, ((y + 60) % 5) - 2.5) < 1 ? 1.4 : -0.4);

// ---- 옷

// 가운데로 주름이 모이는 페르시아의 넓은 옷
const pleated = (cloth, trim = INK.bronze) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.3, detail: (x, y) => ((Math.abs(x - 48) * 0.7 + y * 0.9) % 8 < 1.2 ? -1.4 : 0.2) });
  p.paint(curve([[28, 76], [48, 86], [68, 76], [72, 80], [48, 93], [24, 80]]), trim, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.4 : 0.3) });
};
// 둥근 꽃무늬를 놓은 임금의 옷
const flowered = (cloth, trim = INK.bronze) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.3, detail: rosette });
  p.paint(shape([[42, 80], [54, 80], [55, 104], [41, 104]], { round: 0.1 }), INK.snow, { tone: 0.6 });
  for (const y of [86, 93, 100]) p.paint(ellipse(48, y, 2.6, 2.6), trim, { tone: 1 });
  p.paint(curve([[26, 77], [48, 87], [70, 77], [74, 82], [48, 95], [22, 82]]), trim, { tone: 1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.3 : 0.4) });
};
// 소매를 늘어뜨리고 어깨에 걸치는 메디아의 외투
export const kandys = (cloth, inner = INK.cream, trim = INK.bronze) => (p, team) => {
  p.paint(curve(chest), inner, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1) }).paint(limb(30, 101, 2.6, 66, 101, 2.6), INK.leather, { tone: 0.6 });
  for (const side of [-1, 1]) {
    p.paint(curve([[48 + side * 15, 73], [48 + side * 30, 74], [48 + side * 45, 84], [48 + side * 49, 104], [48 + side * 22, 104], [48 + side * 17, 88]]), cloth ?? team, { tone: side < 0 ? 0.4 : 0, detail: folds });
    p.paint(limb(48 + side * 15, 75, 2.6, 48 + side * 21, 104, 2.6), INK.hide, { tone: 0.6, detail: fleece });
  }
  p.paint(limb(33, 80, 1.5, 63, 80, 1.5), trim, { tone: 1 }).paint(ellipse(33, 80, 3, 3), trim, { tone: 1.2 }).paint(ellipse(63, 80, 3, 3), trim, { tone: 1.2 });
};
// 산골 사람의 가죽옷
export const hides = (skin = INK.hide) => (p, team) => { p.paint(curve(wide), skin, { tone: 0.3, detail: fleece }).paint(curve([[38, 74], [48, 92], [58, 74], [54, 73], [48, 82], [42, 73]]), INK.cream, { tone: 0.5 }).paint(limb(22, 80, 2.2, 70, 100, 2.2), team, { tone: 0.6 }); };
export const homespun = (cloth, belt = INK.leather) => (p) => p.paint(curve(wide), cloth, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -0.7 : folds(x, y) * 0.5) }).paint(curve([[36, 74], [48, 87], [60, 74], [56, 73], [48, 80], [40, 73]]), belt, { tone: 0.5 });
// 그리스 천과 리디아의 자줏빛 겉옷
const himation = (under, over) => (p, team) => p.paint(curve(wide), under, { tone: 0.4, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.1 : 0.2) }).paint(curve([[2, 104], [6, 84], [26, 73], [42, 76], [60, 92], [92, 98], [94, 104]]), over ?? team, { tone: 0.3, detail: folds }).paint(ellipse(33, 78, 4, 4), INK.bronze, { tone: 1.1 });
// 청동으로 몸을 뜬 갑옷
const muscle = (metal = INK.bronze) => (p, team) => {
  p.paint(curve(chest), metal, { tone: 0.3 });
  p.line(metal, 1, 48, 84, 48, 104, 1).line(metal, 1, 30, 97, 46, 99, 1).line(metal, 1, 66, 97, 50, 99, 1);
  for (const side of [-1, 1]) p.paint(ellipse(48 + side * 37, 90, 10, 11), team, { tone: side < 0 ? 0.5 : 0.1, detail: folds }).paint(shape([[48 + side * 18, 73], [48 + side * 29, 75], [48 + side * 25, 92], [48 + side * 15, 90]], { round: 0.3 }), metal, { tone: 0.9 });
};
// 층층이 술을 단 메소포타미아의 옷
export const tiered = (cloth, sash = INK.rome) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.3, detail: (x, y) => (y % 10 < 1.4 ? -1.8 : y % 10 > 5 ? (Math.floor(x) % 3 === 0 ? -1.2 : 0.6) : 0.1) });
  p.paint(curve([[24, 75], [36, 73], [80, 96], [76, 104], [66, 102]]), sash, { tone: 0.6, detail: (x, y) => (Math.floor(x - y) % 6 === 0 ? 1.4 : 0) });
};
export const mailed = (metal, trim) => (p, team) => { lamellae(metal, trim)(p, team); p.paint(curve([[30, 75], [48, 86], [66, 75], [69, 80], [48, 93], [27, 80]]), team, { tone: 0.7 }); };
// 마사게타이의 금 비늘 옷과 허리띠
const golden = (cloth) => (p, team) => {
  p.paint(curve(wide), cloth ?? team, { tone: 0.2, detail: (x, y) => (Math.abs(((x + (Math.floor(y / 8) % 2) * 5) % 10) - 5) + Math.abs((y % 8) - 4) < 2.4 ? 2 : 0) });
  p.paint(limb(28, 77, 4, 68, 77, 4), INK.hide, { tone: 0.6, detail: fleece });
  p.paint(limb(18, 100, 3.6, 78, 100, 3.6), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.5 : 0.3) });
};

// ---- 수염과 머리

const jaw = (hair, long, detail) => (p) => { p.paint(curve([[27, 53], [28, 66], [36, 76], [40, 79 + long], [48, 81 + long], [56, 79 + long], [60, 76], [68, 66], [69, 53], [62, 58], [56, 66], [48, 67.4], [40, 66], [34, 58]]), hair, { tone: 0.5, detail }); };
export const curled = (hair = INK.hair, long = 8) => jaw(hair, long, curls);
export const wavy = (hair = INK.hair, long = 2) => jaw(hair, long, frizz);
// 귀 뒤로 뭉친 곱슬머리
export const bun = (hair = INK.hair) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 30], [48 + side * 28, 36], [48 + side * 34, 52], [48 + side * 30, 64], [48 + side * 21, 60], [48 + side * 21, 44]]), hair, { tone: side < 0 ? 0.5 : 0, detail: curls }); };
export const mop = (hair = INK.hair, detail = frizz) => (p) => p.paint(curve([[23, 48], [21, 26], [33, 10], [48, 6], [63, 10], [75, 26], [73, 48], [68, 36], [58, 28], [48, 31], [38, 27], [28, 37]]), hair, { tone: 0.5, detail });
export const flowing = (hair = INK.hair, detail = strands) => (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 14], [48 + side * 28, 24], [48 + side * 31, 50], [48 + side * 34, 82], [48 + side * 22, 86], [48 + side * 21, 60], [48 + side * 21, 38]]), hair, { tone: side < 0 ? 0.4 : 0, detail }); mop(hair, detail)(p); };
export const fillet = (band, gem = null) => (p, team) => { p.paint(curve([[23, 34], [34, 26], [48, 23], [62, 26], [73, 34], [72, 39], [61, 31], [48, 28], [35, 31], [24, 39]]), band ?? team, { tone: 0.9 }); if (gem) for (const [x, y] of [[36, 28.6], [48, 25.6], [60, 28.6]]) p.paint(ellipse(x, y, 2.6, 2.8), gem, { tone: 1.2 }); };

// ---- 모자와 관

// 성가퀴 모양 금관과 흰 두건
const battlement = (gem = INK.water) => (p, team) => {
  veils(INK.snow)(p, team);
  p.paint(shape([[23, 33], [21, 7], [28, 7], [29, 1], [36, 1], [37, 7], [43, 7], [44, -3], [52, -3], [53, 7], [59, 7], [60, 1], [67, 1], [68, 7], [75, 7], [73, 33], [48, 27]], { round: 0.05 }), INK.bronze, { tone: 0.9, detail: (x, y) => (y > 10 && y < 12 ? -1.6 : 0.2) });
  for (const x of [30, 39, 48, 57, 66]) p.paint(ellipse(x, 19 + Math.abs(x - 48) * 0.12, 3, 3.2), x === 48 ? INK.rome : gem, { tone: 1.1 });
  p.paint(curve([[23, 34], [34, 28], [48, 26], [62, 28], [73, 34], [72, 37], [61, 31], [48, 29], [35, 31], [24, 37]]), team, { tone: 1 });
};
// 골이 진 페르시아의 높은 관
const fluted = (cloth = INK.cream, band = INK.bronze) => (p) => { bun()(p); p.paint(shape([[24, 34], [20, 2], [34, -3], [62, -3], [76, 2], [72, 34], [48, 27]], { round: 0.15 }), cloth, { tone: 0.5, detail: flute }).paint(curve([[24, 35], [48, 27], [72, 35], [72, 30], [48, 22], [24, 30]]), band, { tone: 0.9 }); };
// 메디아의 둥근 펠트 모자
const dome = (cloth, band = INK.bronze) => (p, team) => { bun()(p); p.paint(curve([[22, 36], [21, 18], [31, 4], [48, -1], [65, 4], [75, 18], [74, 36], [62, 29], [48, 27], [34, 29]]), cloth ?? team, { tone: 0.5 }).paint(curve([[68, 26], [82, 38], [86, 60], [80, 70], [75, 52], [70, 38]]), cloth ?? team, { tone: -0.3 }).paint(curve([[22, 37], [34, 29], [48, 26], [62, 29], [74, 37], [74, 31], [62, 24], [48, 21], [34, 24], [22, 31]]), band, { tone: 0.8 }); };
// 턱까지 감싸는 부드러운 두건
export const hood = (cloth, band = null) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 24], [48 + side * 28, 30], [48 + side * 30, 56], [48 + side * 24, 78], [48 + side * 14, 82], [48 + side * 21, 62]]), cloth ?? team, { tone: side < 0 ? 0.3 : -0.2, detail: folds });
  p.paint(curve([[22, 40], [20, 20], [32, 6], [44, 2], [58, -4], [68, 2], [66, 10], [76, 22], [74, 40], [62, 30], [48, 28], [34, 30]]), cloth ?? team, { tone: 0.6, detail: folds });
  if (band) p.paint(curve([[22, 37], [34, 29], [48, 26], [62, 29], [74, 37], [74, 32], [62, 25], [48, 22], [34, 25], [22, 32]]), band, { tone: 0.9 });
};
// 하늘로 솟은 사카의 뾰족모자
const pointed = (cloth, stud = INK.bronze) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 26], [48 + side * 28, 32], [48 + side * 29, 58], [48 + side * 22, 72], [48 + side * 19, 54]]), cloth ?? team, { tone: side < 0 ? 0.3 : -0.2 });
  p.paint(curve([[21, 38], [22, 20], [33, 8], [42, -2], [47, -16], [51, -16], [56, -2], [65, 9], [74, 20], [75, 38], [62, 30], [48, 27], [34, 30]]), cloth ?? team, { tone: 0.6, detail: (x, y) => (Math.floor(y - Math.abs(x - 48) * 0.3 + 40) % 9 === 0 ? -1 : 0.1) });
  p.paint(curve([[21, 37], [34, 29], [48, 26], [62, 29], [75, 37], [75, 32], [62, 24], [48, 21], [34, 24], [21, 32]]), stud, { tone: 0.9 });
  for (const [x, y] of [[48, 8], [38, 15], [58, 15]]) p.paint(ellipse(x, y, 3.4, 2.4), stud, { tone: 1.1 }).paint(ellipse(x, y, 1.3, 1), INK.water, { tone: 1 });
};
// 끝이 뾰족한 바빌로니아의 원뿔 관과 등 뒤로 늘인 띠
export const cone = (cloth, trim = INK.bronze) => (p, team) => {
  bun()(p);
  p.paint(curve([[72, 26], [84, 40], [88, 66], [82, 68], [78, 48], [70, 34]]), trim, { tone: 0.4 });
  p.paint(curve([[22, 36], [25, 18], [35, 6], [44, -6], [48, -14], [52, -6], [61, 6], [71, 18], [74, 36], [48, 28]]), cloth ?? team, { tone: 0.6, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 0 ? -0.9 : 0.1) });
  p.paint(curve([[22, 37], [48, 29], [74, 37], [73, 30], [48, 22], [23, 30]]), trim, { tone: 0.9 }).paint(ellipse(48, 24, 3.4, 3.4), INK.rome, { tone: 1.1 });
};
export const chaldean = (metal = INK.iron) => (p, team) => { cone(metal, INK.bronze)(p, team); for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 34], [48 + side * 27, 36], [48 + side * 27, 58], [48 + side * 20, 64]]), metal, { tone: side < 0 ? 0.5 : 0, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1.2 : 0.2) }); };
// 볏을 세운 그리스와 리디아의 투구
const helm = (plume, metal = INK.bronze, nose = true) => (p, team) => {
  p.paint(curve([[30, 14], [26, -4], [46, -12], [70, -6], [86, 14], [88, 44], [78, 34], [70, 14], [50, 2]]), plume ?? team, { tone: 0.6, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 30], [48 + side * 28, 32], [48 + side * 28, 60], [48 + side * 17, 72], [48 + side * 19, 50]]), metal, { tone: side < 0 ? 0.4 : -0.2 });
  p.paint(curve([[21, 38], [22, 18], [34, 6], [48, 2], [62, 6], [74, 18], [75, 38], [62, 32], [48, 35], [34, 32]]), metal, { tone: 0.6 });
  p.paint(curve([[26, 33], [36, 28], [48, 31], [60, 28], [70, 33], [60, 31], [48, 35], [36, 31]]), INK.bronze, { tone: 1.2 });
  if (nose) p.paint(limb(48, 30, 2, 48, 47, 1.8), metal, { tone: 0.9 });
};
// 프리기아와 리디아 사람의 앞으로 굽은 모자
const phrygian = (cloth) => (p, team) => { mop(INK.hair)(p); p.paint(curve([[21, 34], [22, 16], [32, 2], [46, -10], [60, -10], [66, -2], [58, 2], [66, 10], [75, 22], [75, 34], [62, 27], [48, 25], [34, 27]]), cloth ?? team, { tone: 0.6, detail: folds }).paint(limb(23, 32, 2.6, 73, 32, 2.6), INK.bronze, { tone: 0.9 }); };
// 금 머리띠에 해를 단 마사게타이의 털모자
const sunHat = (cloth, rays = true) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 30], [48 + side * 30, 34], [48 + side * 31, 58], [48 + side * 23, 66], [48 + side * 20, 48]]), INK.hide, { tone: side < 0 ? 0.5 : 0, detail: fleece });
  p.paint(curve([[20, 38], [21, 18], [32, 5], [48, 0], [64, 5], [75, 18], [76, 38], [62, 30], [48, 27], [34, 30]]), cloth ?? team, { tone: 0.5 });
  p.paint(curve([[20, 38], [34, 30], [48, 27], [62, 30], [76, 38], [76, 30], [62, 22], [48, 19], [34, 22], [20, 30]]), INK.bronze, { tone: 0.9, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.4 : 0.2) });
  if (rays) { for (let i = 0; i < 12; i += 1) { const t = (i * Math.PI) / 6; p.paint(limb(48 + Math.cos(t) * 7, 12 + Math.sin(t) * 7, 1.4, 48 + Math.cos(t) * 13, 12 + Math.sin(t) * 13, 0.8), INK.bronze, { tone: 1.3 }); } p.paint(ellipse(48, 12, 7, 7), INK.bronze, { tone: 1.4 }).paint(ellipse(48, 12, 3.4, 3.4), INK.rome, { tone: 1 }); }
};
export const turban = (cloth) => (p, team) => p.paint(curve([[21, 38], [18, 20], [31, 5], [50, 0], [67, 6], [78, 20], [76, 38], [62, 30], [48, 27], [34, 30]]), cloth ?? team, { tone: 0.5, detail: (x, y) => (Math.floor(y - x * 0.4 + 60) % 7 < 2 ? -1.4 : 0.3) });
export const egyptWig = (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 16, 18], [48 + side * 29, 26], [48 + side * 31, 62], [48 + side * 19, 64], [48 + side * 20, 38]]), INK.black, { tone: side < 0 ? 0.4 : 0, detail: curls }); mop(INK.black, curls)(p); };
export const kohl = (p) => { for (const side of [-1, 1]) { const x = 48 + side * 10; p.line(INK.black, 0, x + side * 4.4, 47, x + side * 7.4, 48.4, 1).line(INK.black, 0, x - side * 4, 45.6, x + side * 4, 45, 0.8); } };
export const beads = (inks) => (p) => { inks.forEach((ink, row) => { for (let k = -8; k <= 8; k += 1) { const a = (k / 8) * 1.3; p.paint(ellipse(48 + Math.sin(a) * (34 - row * 6), 66 + Math.cos(a) * (27 - row * 5), 2.4, 2.8), ink, { tone: 0.9 }); } }); };
export const earrings = (ink = INK.bronze) => (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 24, 61, 3.8, 5), ink, { tone: 1 }).paint(ellipse(48 + side * 24, 61, 1.4, 2), INK.rome, { tone: 0.8 }); };

// ---- 손에 든 것

const eagle = (p) => { p.paint(limb(86, 20, 1.8, 82, 104, 2), INK.leather, { tone: 0.7 }); for (const side of [-1, 1]) p.paint(curve([[86 + side * 2, 12], [86 + side * 8, 4], [86 + side * 15, 2], [86 + side * 14, 12], [86 + side * 8, 19], [86 + side * 2, 20]]), INK.bronze, { tone: side < 0 ? 0.6 : 1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.3 : 0.2) }); p.paint(ellipse(86, 14, 3.4, 7), INK.bronze, { tone: 1.2 }).paint(ellipse(87, 5, 2.8, 2.8), INK.bronze, { tone: 1.5 }); };
const hare = (p) => { p.paint(curve([[70, 104], [68, 88], [76, 76], [88, 78], [96, 90], [97, 104]]), INK.hide, { tone: 0.7, detail: fleece }).paint(ellipse(78, 73, 8, 7), INK.hide, { tone: 0.9, detail: fleece }); for (const [x, t] of [[74, -10], [83, 12]]) p.paint(ellipse(x, 58, 3.4, 11, t), INK.hide, { tone: 0.8 }).paint(ellipse(x, 59, 1.4, 8, t), INK.skin, { tone: 0.6 }); p.paint(ellipse(76, 72, 1.6, 1.8), INK.black, { tone: 0.6 }).paint(shape([[82, 88], [94, 85], [96, 94], [84, 97]], { round: 0.1 }), INK.cream, { tone: 1 }); };
const reins = (p) => p.paint(curve([[70, 104], [76, 84], [90, 76], [94, 80], [82, 88], [77, 104]]), INK.leather, { tone: 0.7 }).paint(ellipse(90, 77, 4.6, 4.6), INK.bronze, { tone: 0.9 });
const helmetInHand = (p) => p.paint(curve([[68, 98], [70, 82], [82, 74], [95, 82], [98, 98], [83, 94]]), INK.bronze, { tone: 0.8 }).paint(curve([[74, 80], [80, 66], [94, 70], [99, 84], [90, 78]]), INK.lydia, { tone: 0.8, detail: strands });
const ingot = (p) => { for (const [x, y] of [[74, 98], [88, 98], [81, 90]]) p.paint(shape([[x - 7, y + 5], [x - 5, y - 4], [x + 6, y - 4], [x + 8, y + 5]], { round: 0.15 }), INK.bronze, { tone: 1.3 }); };
export const staffB = (p) => p.paint(limb(86, 14, 2, 82, 104, 2.2), INK.leather, { tone: 0.8 }).paint(ellipse(86, 11, 5, 5), INK.water, { tone: 0.8 }).paint(ellipse(86, 11, 2.4, 2.4), INK.bronze, { tone: 1.2 });
export const moonStaff = (p) => p.paint(limb(86, 24, 2, 82, 104, 2.2), INK.bronze, { tone: 0.7 }).paint(curve([[74, 6], [77, 18], [86, 24], [95, 18], [98, 6], [92, 14], [86, 17], [80, 14]]), INK.snow, { tone: 1 });
export const tablet = (p) => { p.paint(shape([[70, 74], [95, 70], [98, 98], [73, 102]], { round: 0.3 }), INK.adobe, { tone: 0.7 }); for (let y = 0; y < 5; y += 1) for (let x = 0; x < 5; x += 1) p.dot(INK.adobe, 0, 74 + x * 4.2 + y * 0.4, 78 + y * 4.4 - x * 0.7, 2, 1).dot(INK.adobe, 0, 75 + x * 4.2, 79 + y * 4.4 - x * 0.7, 1, 1); };
const milkPail = (p) => p.paint(shape([[70, 78], [97, 78], [93, 102], [74, 102]], { round: 0.1 }), INK.leather, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.3 : 0.2) }).paint(ellipse(83.5, 78, 13, 4), INK.snow, { tone: 0.9 });
export const crookC = (p) => p.paint(limb(84, 24, 2.2, 82, 104, 2.4), INK.leather, { tone: 0.8 }).paint(curve([[82, 26], [82, 14], [90, 8], [97, 16], [94, 26], [91, 24], [92, 17], [89, 13], [86, 17], [86, 26]]), INK.leather, { tone: 1 });
const goldArmor = (p) => p.paint(curve([[68, 104], [67, 84], [76, 74], [83, 80], [90, 73], [98, 82], [98, 104]]), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(y) % 7 === 0 || Math.floor(x + (Math.floor(y / 7) % 2) * 3) % 6 === 0 ? -1.3 : 0.4) });
const doll = (p) => p.paint(limb(84, 58, 6, 84, 92, 7), INK.sand, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.3) % 6 === 0 ? -1 : 0.2) }).paint(ellipse(84, 50, 7, 8), INK.sand, { tone: 0.8 }).paint(limb(73, 70, 2.2, 95, 68, 2.2), INK.sand, { tone: 0.5 }).dot(INK.black, 1, 81, 49, 2, 2).dot(INK.black, 1, 86, 49, 2, 2);

export const stick = (p) => p.paint(limb(88, 36, 2, 80, 104, 2.4), INK.leather, { tone: 0.8 }).paint(limb(87, 44, 1.2, 95, 36, 1), INK.leather, { tone: 0.9 }).paint(ellipse(96, 34, 3, 2, -40), INK.leaf, { tone: 1 });
export const harp = (p) => { p.paint(curve([[72, 100], [70, 74], [80, 54], [95, 46], [97, 51], [84, 59], [76, 76], [79, 97]]), INK.leather, { tone: 0.8 }).paint(limb(74, 99, 3, 97, 92, 2.6), INK.leather, { tone: 0.5 }); for (let i = 0; i < 6; i += 1) p.line(INK.cream, 4, 78 + i * 3.4, 74 - i * 3.6, 79 + i * 3.2, 97 - i, 1); };
const golds = (p) => { for (const [x, y] of [[74, 96], [82, 98], [90, 95], [78, 90], [87, 89], [83, 84]]) p.paint(ellipse(x, y, 4.4, 3.6), INK.bronze, { tone: 1.2 }).paint(ellipse(x, y, 2, 1.6), INK.bronze, { tone: 0.2, edge: false }); };
const net = (p) => { p.paint(limb(82, 40, 1.8, 82, 104, 1.8), INK.leather, { tone: 0.6 }); p.paint(curve([[70, 44], [94, 42], [98, 62], [84, 78], [70, 64]]), INK.sand, { tone: 0.2, detail: (x, y) => (Math.floor(x + y) % 6 === 0 || Math.floor(x - y + 90) % 6 === 0 ? 1.4 : -2.2) }); };

export const CYRUS = {
  // 페르시아
  cyrus: person({ frame: [21, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, lip: 3, under: eagle, wear: flowered(null), hat: both(curled(INK.hair, 4), battlement()) }),
  cyrusBoy: person({ frame: [22, 70, 12], brow: 0.8, open: 6, thick: 3, mouth: 'smile', nose: 8, wear: homespun(INK.sand, INK.leather), hat: mop(INK.hair), over: stick }),
  oebaras: person({ skin: INK.tan, frame: [21, 75, 11], brow: 1.6, open: 4, thick: 4, mouth: 'smile', nose: 13, lip: 1, wear: both(hides(INK.leather)), hat: both(wavy(INK.hair, -2), hood(INK.sand, INK.leather)), over: doll }),
  cambysesI: person({ frame: [21, 75, 13], brow: -0.4, open: 4, thick: 3, mouth: 'calm', nose: 12, hair: INK.iron, lip: 5, wear: pleated(INK.cream), hat: both(curled(INK.iron, 9), fluted(INK.bronze, INK.persia)) }),
  spaco: person({ skin: INK.tan, frame: [21, 72, 12], brow: -1.2, open: 4, thick: 2, mouth: 'smile', nose: 10, lash: true, wear: homespun(INK.leaf, INK.rome), hat: (p, team) => { flowing(INK.hair)(p); turban(INK.rome)(p, team); }, over: milkPail }),
  hystaspes: person({ frame: [20, 74, 10], brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 13, lip: 4, under: bow, wear: pleated(INK.leaf), hat: both(curled(INK.hair, 6), fluted(INK.cream, INK.leaf)) }),
  pharnaspes: person({ skin: INK.tan, frame: [23, 74, 15], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 11, lip: 4, wear: mailed(INK.iron), hat: both(curled(INK.hair, 4), hood(INK.persia, INK.bronze)), over: shieldB(INK.persia) }),
  hyroiades: person({ skin: INK.jujube, frame: [20, 73, 11], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 11, wear: hides(), hat: both(wavy(INK.hair, -4), mop(INK.hair), fillet(INK.leather)), over: helmetInHand }),
  tabalos: person({ skin: INK.tan, frame: [22, 75, 14], brow: 0.9, open: 3, thick: 4, mouth: 'frown', nose: 12, lip: 5, under: spear, wear: mailed(INK.bronze), hat: both(curled(INK.hair, 7), fluted(INK.persia, INK.bronze)) }),
  chrysantas: person({ skin: INK.pale, frame: [19, 75, 9], brow: -0.2, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: INK.iron, lip: 4, wear: pleated(INK.water), hat: both(wavy(INK.iron, 0), hood(INK.water, INK.bronze)), over: blade }),
  abradatas: person({ skin: INK.pale, frame: [20, 72, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 11, wear: mailed(INK.bronze, INK.rome), hat: both(wavy(INK.hair, -5), helm(INK.pompey, INK.bronze, false)), over: reins }),
  cambysesII: person({ skin: INK.pale, frame: [20, 72, 10], brow: 2.2, open: 4, thick: 3, mouth: 'frown', nose: 12, wear: flowered(INK.rome), hat: both(wavy(INK.hair, -5), fluted(INK.bronze, INK.rome)), over: bow }),
  pantheia: person({ skin: INK.pale, frame: [19, 70, 8], brow: 0, open: 6, thick: 2, mouth: 'smile', nose: 8, lash: true, wear: flowered(INK.water), hat: both(flowing(INK.hair), fillet(INK.bronze, INK.water), earrings()), over: goldArmor }),
  // 메디아
  harpagos: person({ frame: [20, 77, 10], brow: 1.4, open: 3, thick: 4, mouth: 'calm', nose: 14, hair: INK.silver, lip: 6, wear: kandys(INK.leather, INK.cream), hat: both(curled(INK.silver, 10), dome(INK.media)), over: wrinkles }),
  mazares: person({ skin: INK.tan, frame: [22, 73, 13], brow: 0.6, open: 4, thick: 4, mouth: 'smile', nose: 11, lip: 3, under: spear, wear: kandys(INK.rome, INK.media), hat: both(wavy(INK.hair, -2), dome(INK.leather, INK.media)) }),
  artabazos: person({ skin: INK.pale, frame: [20, 72, 11], brow: -0.6, open: 6, thick: 3, mouth: 'smile', nose: 10, lip: 1, under: bow, wear: kandys(INK.yellow, INK.snow), hat: both(bun(INK.ginger), hood(INK.media, INK.yellow)) }),
  mediaRider: person({ skin: INK.jujube, frame: [23, 73, 15], brow: 2, open: 4, thick: 5, mouth: 'shout', nose: 11, lip: 2, wear: mailed(INK.iron), hat: dome(INK.iron, INK.media), over: both(whip, scarred(30, 50)) }),
  artembares: person({ frame: [24, 74, 16], brow: 2, open: 4, thick: 3, mouth: 'frown', nose: 11, lip: 5, wear: kandys(INK.pompey, INK.cream), hat: both(curled(INK.hair, 3), dome(INK.pompey, INK.snow)) }),
  astyages: person({ skin: INK.pale, frame: [23, 77, 13], brow: 1.7, open: 4, thick: 4, mouth: 'frown', nose: 14, hair: INK.snow, lip: 7, wear: both(flowered(null), wavyCollar), hat: both(curled(INK.snow, 13), dome(null), fillet(INK.bronze, INK.rome)) }),
  spitamas: person({ skin: INK.tan, frame: [20, 73, 10], brow: 0.2, open: 5, thick: 3, mouth: 'calm', nose: 12, lip: 2, wear: kandys(INK.leather, INK.media), hat: both(bun(), hood(INK.cream, INK.media)), over: blade }),
  dreamMagus: person({ frame: [18, 77, 7], brow: 2.2, open: 3, thick: 2, mouth: 'smile', nose: 15, hair: INK.iron, lip: 8, chin: 14, wear: pleated(INK.snow, INK.media), hat: hood(INK.snow), over: (p, team) => { wrinkles(p, team, INK.skin); for (let i = 0; i < 7; i += 1) p.paint(limb(80 + i * 1.2, 92, 1, 76 + i * 3.4, 50 - (i % 3) * 4, 0.8), INK.bamboo, { tone: i % 2 ? 0.9 : 0.3 }); p.paint(limb(76, 78, 2, 90, 78, 2), INK.media, { tone: 0.9 }); } }),
  mandane: person({ skin: INK.pale, frame: [19, 71, 9], brow: -0.8, open: 5, thick: 2, mouth: 'smile', nose: 9, lash: true, wear: flowered(INK.media), hat: both(flowing(INK.hair, frizz), veils(INK.pompey), fillet(INK.bronze, INK.media), earrings()) }),
  mitradates: person({ skin: INK.jujube, frame: [22, 74, 13], brow: -1.4, open: 5, thick: 4, mouth: 'calm', nose: 12, wear: hides(), hat: both(wavy(INK.hair, 0), hood(INK.leather)), over: crookC }),
  villageBoy: person({ skin: INK.pale, frame: [23, 69, 14], brow: 2, open: 5, thick: 2, mouth: 'shout', nose: 7, wear: kandys(INK.pompey, INK.snow), hat: dome(INK.pompey, INK.bronze), over: (p) => { for (const [x, y] of [[34, 56], [62, 57]]) p.paint(ellipse(x, y, 2, 3.4), INK.water, { tone: 1.6 }); } }),
  hareHunter: person({ skin: INK.tan, frame: [20, 74, 10], brow: 0.4, open: 3, thick: 3, mouth: 'smile', nose: 13, lip: 2, wear: hides(INK.leaf), hat: hood(INK.leather, INK.leaf), over: hare }),
  // 리디아와 그리스
  croesus: person({ skin: INK.pale, frame: [22, 75, 13], brow: -0.4, open: 4, thick: 3, mouth: 'calm', nose: 12, hair: INK.silver, lip: 4, wear: himation(INK.snow, INK.byzantium), hat: both(curled(INK.silver, 5), mop(INK.silver, curls), fillet(INK.bronze, INK.rome)), over: ingot }),
  lydiaRider: person({ skin: INK.tan, frame: [21, 73, 13], brow: 1.7, open: 4, thick: 4, mouth: 'shout', nose: 11, under: spear, wear: muscle(), hat: helm(INK.rome) }),
  ionianCaptain: person({ skin: INK.tan, frame: [22, 74, 14], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 12, hair: INK.ginger, wear: muscle(INK.bronze), hat: both(wavy(INK.ginger, 0), helm(INK.greek, INK.bronze, false)), over: shieldB(INK.greek, INK.snow) }),
  egyptCaptain: person({ skin: INK.jujube, frame: [22, 73, 13], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 12, wear: both(homespun(INK.snow, INK.kemet), beads([INK.kemet, INK.rome, INK.leaf])), hat: egyptWig, over: both(kohl, shieldB(INK.sand, INK.kemet)) }),
  sardisWarden: person({ skin: INK.tan, frame: [24, 74, 16], brow: 0, open: 3, thick: 4, mouth: 'frown', nose: 11, lip: 5, under: spear, wear: mailed(INK.leather), hat: both(wavy(INK.hair, 2), helm(INK.black, INK.iron, false)) }),
  pactyas: person({ skin: INK.pale, frame: [18, 74, 8], brow: 1.8, open: 3, thick: 2, mouth: 'smile', nose: 14, lip: 3, chin: 4, wear: himation(INK.leaf, null), hat: phrygian(INK.leaf), over: golds }),
  sandanis: person({ skin: INK.tan, frame: [20, 76, 10], brow: -0.8, open: 3, thick: 3, mouth: 'calm', nose: 13, hair: INK.snow, lip: 5, wear: himation(INK.sand, INK.leather), hat: both(wavy(INK.snow, 6), bald(INK.snow)), over: cup }),
  ionianEnvoy: person({ frame: [20, 73, 10], brow: -1.6, open: 5, thick: 3, mouth: 'frown', nose: 12, wear: himation(INK.snow, INK.greek), hat: both(wavy(INK.hair, -3), mop(INK.hair), fillet(INK.leaf)), over: net }),
  lacrines: person({ skin: INK.tan, frame: [21, 75, 12], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, wear: himation(INK.rome, INK.rome), hat: both(wavy(INK.hair, 5), flowing(INK.hair)), over: (p) => stick0(p) }),
  // 이집트
  eyeDoctor: person({ skin: INK.jujube, frame: [19, 73, 9], brow: -0.6, open: 4, thick: 2, mouth: 'frown', nose: 12, wear: both(homespun(INK.snow, INK.snow), beads([INK.bronze, INK.kemet])), hat: () => {}, over: both(kohl, jar) }),
  // 사카
  amorges: person({ skin: INK.tan, frame: [23, 74, 15], brow: 1, open: 4, thick: 5, mouth: 'smile', nose: 12, hair: INK.ginger, lip: 5, under: bow, wear: kandys(INK.saka, INK.leather), hat: both(wavy(INK.ginger, 6), pointed(null)) }),
  sparethra: person({ skin: INK.tan, frame: [20, 71, 10], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 10, lash: true, under: bow, wear: mailed(INK.bronze), hat: both(flowing(INK.ginger), (p) => braids(p, INK.bronze), pointed(INK.leaf)), over: earrings() }),
  sakaArcher: person({ skin: INK.jujube, frame: [19, 74, 10], brow: 1.4, open: 3, thick: 3, mouth: 'calm', nose: 13, lip: 4, chin: 6, under: bow, wear: hides(INK.leather), hat: pointed(INK.bamboo) }),
  sakaRider: person({ skin: INK.jujube, frame: [20, 71, 11], brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 9, lash: true, wear: kandys(INK.leather, INK.saka), hat: both((p) => braids(p, INK.saka), pointed(INK.rome)), over: axe }),
  // 바빌로니아
  gobryas: person({ skin: INK.tan, frame: [22, 77, 12], brow: -1, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: INK.snow, lip: 5, wear: tiered(INK.iron, INK.bronze), hat: both(curled(INK.snow, 12), chaldean(INK.steel)), over: wrinkles }),
  gadatas: person({ skin: INK.pale, frame: [21, 71, 11], brow: 0.6, open: 4, thick: 2, mouth: 'calm', nose: 11, under: spear, wear: tiered(INK.leaf, INK.cream), hat: both(bun(), chaldean(INK.bronze)) }),
  belshazzar: person({ skin: INK.pale, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 3, mouth: 'smile', nose: 11, lip: 2, wear: tiered(null, INK.bronze), hat: both(curled(INK.hair, 7), cone(INK.rome)), over: cup }),
  opisWarden: person({ skin: INK.tan, frame: [23, 74, 15], brow: 1.6, open: 4, thick: 5, mouth: 'shout', nose: 11, wear: mailed(INK.iron), hat: both(wavy(INK.hair, 5), chaldean()), over: shieldB(INK.babylon) }),
  babylonArcher: person({ skin: INK.jujube, frame: [20, 73, 11], brow: 1.2, open: 3, thick: 3, mouth: 'calm', nose: 12, under: bow, wear: tiered(INK.cream, INK.babylon), hat: both(curled(INK.hair, 1), bun(), mop(INK.hair, curls), fillet(null)) }),
  babylonSeer: person({ frame: [19, 76, 8], brow: 0.4, open: 3, thick: 2, mouth: 'smile', nose: 14, hair: INK.iron, lip: 5, wear: tiered(INK.kemet, INK.snow), hat: both(curled(INK.iron, 11), cone(INK.kemet, INK.snow)), over: tablet }),
  palaceWarden: person({ skin: INK.tan, frame: [24, 73, 16], brow: 0.6, open: 3, thick: 4, mouth: 'smile', nose: 11, lip: 2, under: spear, wear: mailed(INK.bronze, INK.babylon), hat: both(curled(INK.hair, 0), chaldean(INK.bronze)), over: both(cup, (p) => { for (const x of [33, 63]) p.paint(ellipse(x, 56, 4, 2.4), INK.rome, { tone: 1.2, edge: false }); }) }),
  daniel: person({ skin: INK.tan, frame: [20, 76, 10], brow: 0.2, open: 4, thick: 3, mouth: 'calm', nose: 13, hair: INK.snow, wear: homespun(INK.water, INK.snow), hat: both(wavy(INK.snow, 12), turban(INK.cream)), over: tablet }),
  nabonidus: person({ skin: INK.pale, frame: [20, 77, 9], brow: -1.2, open: 4, thick: 3, mouth: 'frown', nose: 13, hair: INK.silver, lip: 5, wear: tiered(INK.black, INK.snow), hat: both(curled(INK.silver, 13), cone(INK.babylon, INK.snow)), over: moonStaff }),
  mardukPriest: person({ skin: INK.tan, frame: [23, 73, 14], brow: -0.2, open: 4, thick: 2, mouth: 'smile', nose: 12, wear: tiered(INK.snow, INK.rome), hat: cone(INK.snow, INK.rome), over: staffB }),
  returnee: person({ skin: INK.tan, frame: [22, 69, 12], brow: -0.6, open: 6, thick: 2, mouth: 'smile', nose: 7, lash: true, wear: homespun(INK.adobe, INK.snow), hat: both(flowing(INK.hair, frizz), veils(INK.sand)), over: harp }),
  // 마사게타이
  spargapises: person({ skin: INK.tan, frame: [20, 72, 11], brow: 1.8, open: 5, thick: 3, mouth: 'smile', nose: 10, lip: 0, hair: INK.ginger, wear: golden(INK.leather), hat: both((p) => flowing(INK.ginger)(p), sunHat(null, false)), over: cup }),
  tomyris: person({ skin: INK.tan, frame: [20, 73, 10], brow: 1.8, open: 5, thick: 3, mouth: 'calm', nose: 11, lash: true, under: spear, wear: golden(null), hat: both(flowing(INK.hair), (p) => braids(p, INK.bronze), sunHat(INK.rome)), over: earrings() }),
  axeChief: person({ skin: INK.jujube, frame: [24, 75, 17], brow: 2.4, open: 4, thick: 5, mouth: 'shout', nose: 11, wear: both(hides(INK.hide)), hat: both(wavy(INK.ginger, 8), sunHat(INK.leather, false)), over: both(axe, scarred(60, 50)) }),
  massaArcher: person({ skin: INK.jujube, frame: [19, 73, 10], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 12, lip: 5, under: bow, wear: golden(INK.iron), hat: sunHat(INK.iron, false) }),
  sunPriest: person({ skin: INK.tan, frame: [18, 77, 7], brow: 1.6, open: 4, thick: 2, mouth: 'shout', nose: 14, hair: INK.snow, lip: 7, wear: golden(INK.cream), hat: both(wavy(INK.snow, 14), sunHat(INK.snow)), over: (p) => { p.paint(limb(86, 40, 2.2, 82, 104, 2.4), INK.leather, { tone: 0.6 }).paint(curve([[76, 40], [74, 24], [84, 6], [86, 18], [94, 14], [97, 30], [94, 41]]), INK.rome, { tone: 1.4 }).paint(curve([[80, 40], [80, 28], [86, 20], [92, 30], [90, 40]]), INK.yellow, { tone: 1.4 }); } }),
};
function wavyCollar(p) { p.paint(limb(20, 80, 5, 76, 80, 5), INK.snow, { tone: 0.6, detail: fleece }); }
function stick0(p) { p.paint(limb(84, 40, 2.4, 82, 104, 2.4), INK.leather, { tone: 0.8 }).paint(limb(76, 40, 2.6, 93, 38, 2.6), INK.leather, { tone: 1 }); }
