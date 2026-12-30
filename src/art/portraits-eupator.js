import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { make } from './portraits-alexander.js';
import { bald, both, jar } from './portraits-belisarius.js';
import { plumedHelmet, romanHelmet } from './portraits-west.js';
import { strands } from './portrait-parts.js';

// 미트리다테스 6세 편의 인물. 왕의 물결치는 머리와 살짝 벌린 입, 얇은 머리띠는 그가 찍은 은화를, 흉터는 뒷날 벗이 몸을 알아보았다는 글을 따랐다.
// 폼페이우스의 넓은 얼굴과 이마 위 머리칼은 흉상을 넓게 참고했다. 그 밖의 얼굴과 옷의 색, 손에 든 것은 모두 게임용 각색이다.

const { tan: T, umber: U, pale: F, hair: H, black: K, leather: L, ginger: G, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sea: S, sand: D, hide: X, night: M, adobe: Z, yellow: Y, bamboo: J } = INK;
const P = INK.pontos;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const folds = (x, y) => (mod(y + x * 0.35, 7) === 0 ? -1.1 : 0.2);

// ---- 옷

export const tunic = (cloth = null, trim = C) => (p, team) => p.paint(curve([[4, 104], [10, 84], [28, 74], [68, 74], [86, 84], [92, 104]]), cloth ?? team, { tone: 0.3, detail: folds }).paint(curve([[34, 74], [48, 84], [62, 74], [58, 73], [48, 79], [38, 73]]), trim, { tone: 0.7 });
const peplos = (cloth = null, neck = F, pins = B) => (p, team) => {
  p.paint(curve([[8, 104], [14, 84], [30, 75], [66, 75], [82, 84], [88, 104]]), neck, { tone: 0.2, contrast: 2 });
  p.paint(curve([[8, 104], [16, 84], [27, 77], [38, 88], [48, 92], [58, 88], [69, 77], [80, 84], [88, 104]]), cloth ?? team, { tone: 0.4, detail: (x) => (mod(x, 6) === 0 ? -1 : 0.2) });
  for (const x of [27, 69]) p.paint(ellipse(x, 79, 3.8, 3.8), pins, { tone: 1.2 });
};
// 작은 고리를 엮은 로마 갑옷과 어깨 덮개
const rings = (cloth = null) => (p, team) => {
  p.paint(curve([[4, 104], [8, 84], [26, 74], [70, 74], [88, 84], [92, 104]]), I, { tone: 0.6, detail: (x, y) => ((mod(x, 4) < 2) === (mod(y, 4) < 2) ? 0.6 : -0.6) });
  for (const d of [-1, 1]) p.paint(shape([[48 + d * 14, 73], [48 + d * 30, 78], [48 + d * 24, 96], [48 + d * 10, 92]], { round: 0.3 }), I, { tone: 1.2, detail: (x, y) => (mod(x + y, 4) === 0 ? -0.8 : 0.3) }).paint(ellipse(48 + d * 14, 90, 2.4, 2.4), B, { tone: 1.2 });
  p.paint(curve([[0, 104], [4, 84], [20, 75], [30, 78], [18, 92], [16, 104]]), cloth ?? team, { tone: 0.4, detail: folds });
};
const stripes = (a, b) => (p) => p.paint(curve([[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]]), a, { tone: 0.4 }).paint(limb(22, 78, 3, 18, 104, 3), b, { tone: 0.6 }).paint(limb(40, 80, 3, 38, 104, 3), b, { tone: 0.6 }).paint(limb(57, 80, 3, 59, 104, 3), b, { tone: 0.6 }).paint(limb(74, 78, 3, 79, 104, 3), b, { tone: 0.6 });
const togaE = (p) => p.paint(curve([[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]]), W, { tone: 0.2, detail: folds }).paint(curve([[28, 74], [48, 82], [76, 100], [70, 104], [44, 90], [22, 80]]), R, { tone: 0.5 });

// ---- 머리에 쓴 것

const mop = (hair) => (p) => p.paint(curve([[24, 46], [20, 26], [32, 10], [50, 5], [66, 11], [76, 26], [72, 46], [66, 30], [58, 34], [50, 27], [42, 34], [32, 30]]), hair, { tone: 0.6, detail: strands });
// 은화의 왕처럼 뒤로 날리는 물결머리
const waves = (hair) => (p) => {
  for (const [x, y, a, b, t] of [[16, 34, 9, 13, 30], [13, 50, 8, 12, 12], [18, 64, 7, 10, -8], [80, 34, 9, 13, -30], [83, 50, 8, 12, -12], [78, 64, 7, 10, 8]]) p.paint(ellipse(x, y, a, b, t), hair, { tone: 0.4, detail: strands });
  p.paint(curve([[23, 48], [17, 30], [26, 12], [38, 8], [44, 14], [50, 2], [64, 6], [76, 18], [80, 34], [73, 50], [68, 33], [57, 24], [48, 31], [41, 24], [30, 34]]), hair, { tone: 0.6, detail: strands });
};
const ribbon = (ink = C) => (p) => p.paint(limb(24, 29, 2.2, 72, 29, 2.2), ink, { tone: 1 }).paint(curve([[70, 28], [86, 34], [92, 50], [84, 45], [72, 33]]), ink, { tone: 0.5 }).paint(curve([[72, 30], [82, 44], [82, 62], [76, 52], [69, 36]]), ink, { tone: 0.2 });
const starmoon = (x, y, s = 1, ink = Y) => (p) => { p.paint(curve([[x - 8 * s, y], [x - 5 * s, y + 7 * s], [x, y + 9 * s], [x + 5 * s, y + 7 * s], [x + 8 * s, y], [x + 4 * s, y + 4 * s], [x, y + 5.4 * s], [x - 4 * s, y + 4 * s]]), ink, { tone: 1.1 }); for (let k = 0; k < 8; k += 1) p.paint(limb(x, y - 2 * s, 1.1 * s, x + Math.cos(k * 0.785) * 4.6 * s, y - 2 * s + Math.sin(k * 0.785) * 4.6 * s, 0.5 * s), ink, { tone: 1.3, edge: false }); };
const starShield = (p, team) => { p.paint(ellipse(83, 88, 23, 23), B, { tone: 0.3 }).paint(ellipse(83, 88, 18.4, 18.4), team, { tone: 0.3 }); starmoon(83, 87, 1.25)(p); };
const bun = (hair, band = B) => (p) => {
  p.paint(ellipse(60, 8, 11, 9, 20), hair, { tone: 0.6, detail: strands }).paint(curve([[23, 50], [22, 26], [34, 13], [48, 10], [62, 13], [74, 26], [73, 50], [68, 34], [56, 25], [48, 20], [40, 25], [28, 34]]), hair, { tone: 0.6, detail: strands });
  p.paint(limb(26, 25, 1.7, 50, 12, 1.7), band, { tone: 1.1 }).paint(limb(50, 12, 1.7, 71, 26, 1.7), band, { tone: 1.1 });
};
const shawl = (cloth, trim = B) => (p) => p.paint(curve([[20, 104], [14, 70], [18, 36], [28, 12], [48, 3], [68, 12], [78, 36], [82, 70], [76, 104], [66, 88], [71, 58], [68, 34], [48, 20], [28, 34], [25, 58], [30, 88]]), cloth, { tone: 0.3, detail: folds }).paint(curve([[27, 38], [30, 28], [48, 18], [66, 28], [69, 38], [66, 32], [48, 22], [30, 32]]), trim, { tone: 0.9 });
// 앞으로 접힌 부드러운 모자
const cap = (cloth = null, flaps = false) => (p, team) => {
  const ink = cloth ?? team;
  if (flaps) for (const d of [-1, 1]) p.paint(curve([[48 + d * 22, 34], [48 + d * 29, 52], [48 + d * 25, 76], [48 + d * 19, 70], [48 + d * 20, 50]]), ink, { tone: 0.2, detail: folds });
  p.paint(curve([[24, 36], [24, 18], [36, 5], [50, -4], [64, -3], [69, 5], [62, 9], [72, 20], [72, 36], [48, 27]]), ink, { tone: 0.5, detail: folds }).paint(limb(25, 32, 2.6, 71, 32, 2.6), C, { tone: 0.7 });
};
const seaCap = (cloth = null) => (p, team) => p.paint(curve([[25, 34], [27, 14], [42, 3], [58, 2], [68, 12], [71, 34], [48, 26]]), cloth ?? team, { tone: 0.5, detail: folds }).paint(limb(25, 32, 3, 71, 32, 3), C, { tone: 0.7 });
const scalp = (hair) => bald(hair);
const kerchief = (cloth, dots = W) => (p) => { p.paint(curve([[23, 40], [23, 20], [36, 6], [50, 3], [64, 7], [74, 20], [73, 40], [64, 29], [48, 25], [32, 29]]), cloth, { tone: 0.5, detail: folds }).paint(curve([[70, 34], [86, 40], [82, 52], [72, 42]]), cloth, { tone: 0.2 }); for (const [x, y] of [[34, 18], [46, 11], [60, 14], [42, 22], [56, 23], [68, 25]]) p.paint(ellipse(x, y, 1.6, 1.6), dots, { tone: 1, edge: false }); };
// 다섯 봉우리의 아르메니아 왕관과 귀를 덮는 두건
const fivePeaks = (p) => {
  for (const d of [-1, 1]) p.paint(curve([[48 + d * 22, 32], [48 + d * 31, 50], [48 + d * 28, 84], [48 + d * 19, 78], [48 + d * 20, 50]]), D, { tone: 0.3, detail: folds });
  p.paint(shape([[24, 34], [24, 6], [31, -5], [35, 6], [40, -7], [45, 6], [48, -9], [52, 6], [57, -7], [61, 6], [66, -5], [72, 6], [72, 34]], { round: 0.08 }), R, { tone: 0.5 }).paint(limb(24, 31, 3, 72, 31, 3), Y, { tone: 1, detail: (x) => (mod(x, 5) === 0 ? -1 : 0.2) });
  for (let k = 0; k < 8; k += 1) p.paint(limb(48, 16, 1.6, 48 + Math.cos(k * 0.785) * 7.6, 16 + Math.sin(k * 0.785) * 7.6, 0.6), Y, { tone: 1.3, edge: false });
};
// 이마 위로 쓸어 올린 폼페이우스의 머리
const quiff = (hair) => (p) => p.paint(curve([[25, 42], [23, 26], [32, 14], [42, 12], [47, 9], [55, 10], [57, 13], [68, 16], [74, 28], [71, 42], [67, 31], [56, 24], [50, 20], [40, 24], [30, 31]]), hair, { tone: 0.6, detail: strands });
const furHat = (ink, tail = null) => (p) => { p.paint(curve([[20, 40], [18, 22], [32, 4], [50, -3], [68, 5], [78, 23], [76, 40], [62, 32], [48, 30], [34, 32]]), ink, { tone: 0.5, detail: (x, y) => (mod(x * 3 + y * 5, 7) < 2 ? -1.1 : 0.4) }); if (tail) p.paint(curve([[72, 26], [88, 38], [90, 66], [80, 60], [72, 42]]), tail, { tone: 0.6, detail: strands }); };

// ---- 덧그림

const bread = (p) => p.paint(ellipse(82, 91, 19, 12, -8), G, { tone: 0.7 }).paint(limb(72, 86, 1.4, 76, 96, 1.4), C, { tone: 0.8 }).paint(limb(81, 84, 1.4, 85, 95, 1.4), C, { tone: 0.8 }).paint(limb(90, 83, 1.4, 93, 92, 1.4), C, { tone: 0.8 });
const oar = (p) => p.paint(limb(84, 40, 2.2, 78, 104, 2.4), L, { tone: 0.8 }).paint(curve([[80, 42], [80, 14], [86, 4], [93, 14], [90, 44]]), L, { tone: 1 });
// 혀가 날름거리는 뱀
const serpent = (p) => p.paint(curve([[62, 104], [64, 88], [78, 84], [90, 88], [92, 74], [80, 68], [74, 58], [82, 48], [92, 52], [88, 58], [82, 58], [84, 64], [98, 70], [99, 90], [84, 95], [74, 94], [74, 104]]), A, { tone: 0.6, detail: (x, y) => (mod(x + y, 6) < 2 ? 1.3 : -0.2) }).paint(ellipse(89, 52, 6, 4.6), A, { tone: 1 }).paint(limb(94, 53, 0.7, 101, 52, 0.7), R, { tone: 1, edge: false }).dot(K, 0, 89, 50, 2, 2);
// 낫을 단 바퀴
const wheel = (p) => { p.paint(ellipse(82, 88, 19, 19), L, { tone: 0.8 }).paint(ellipse(82, 88, 14.6, 14.6), D, { tone: -0.6 }); for (let k = 0; k < 4; k += 1) { const a = k * 0.785, c = Math.cos(a) * 15, s = Math.sin(a) * 15; p.paint(limb(82 - c, 88 - s, 1.5, 82 + c, 88 + s, 1.5), L, { tone: 1 }); } p.paint(ellipse(82, 88, 4, 4), B, { tone: 1.2 }).paint(curve([[96, 78], [104, 62], [98, 46], [90, 40], [100, 58], [92, 74]]), E, { tone: 1.2 }); };
const plan = (p) => { p.paint(shape([[60, 76], [98, 72], [101, 100], [63, 104]], { round: 0.05 }), C, { tone: 0.9 }); for (const [a, b, c, d] of [[72, 100, 76, 79], [92, 98, 86, 78], [76, 79, 86, 78], [74, 90, 89, 88]]) p.paint(limb(a, b, 0.8, c, d, 0.8), M, { tone: 0.6, edge: false }); };
const fasces = (p) => { for (let k = 0; k < 5; k += 1) p.paint(limb(76 + k * 4, 30, 2.1, 76 + k * 4, 104, 2.1), D, { tone: 0.3 + (k % 2) * 0.6 }); for (const y of [44, 62, 80]) p.paint(limb(74, y, 2, 95, y, 2), R, { tone: 0.8 }); p.paint(curve([[92, 24], [104, 18], [106, 44], [93, 40]]), E, { tone: 1.2 }); };
const cowBell = (p) => p.paint(limb(82, 70, 1.6, 88, 78, 1.6), L, { tone: 0.8 }).paint(curve([[74, 100], [78, 80], [86, 76], [94, 80], [98, 100]]), B, { tone: 0.8 }).paint(ellipse(86, 101, 4, 3), I, { tone: 0.8 });
const spade = (p) => p.paint(limb(84, 36, 2, 82, 104, 2), L, { tone: 0.8 }).paint(curve([[76, 6], [94, 6], [93, 30], [85, 40], [77, 30]]), I, { tone: 1 });
const crossRoad = (p) => { p.paint(limb(82, 44, 2, 82, 104, 2), L, { tone: 0.7 }); for (const x of [72, 82, 92]) p.paint(curve([[x - 3, 40], [x - 4, 26], [x, 14], [x + 4, 26], [x + 3, 40]]), Y, { tone: 1.2 }).paint(limb(x, 40, 1.6, 82, 56, 1.6), L, { tone: 0.8 }); };
const branch = (p) => { p.paint(limb(80, 36, 2, 78, 104, 2.4), L, { tone: 0.7 }); for (const [x, y, t] of [[72, 42, -40], [88, 40, 40], [80, 26, 0], [70, 58, -50], [90, 56, 50], [72, 26, -25], [89, 25, 25]]) p.paint(ellipse(x, y, 5, 10, t), A, { tone: 0.7 }); };
const spikes = (p) => { p.paint(ellipse(82, 88, 15, 15), I, { tone: 0.6 }); for (let k = 0; k < 10; k += 1) { const a = k * 0.628; p.paint(limb(82 + Math.cos(a) * 14, 88 + Math.sin(a) * 14, 2.2, 82 + Math.cos(a) * 22, 88 + Math.sin(a) * 22, 0.5), E, { tone: 1.1 }); } p.paint(ellipse(82, 88, 4, 4), L, { tone: 0.8 }); };
const tile = (p) => p.paint(shape([[64, 80], [96, 76], [100, 94], [68, 99]], { round: 0.1 }), Z, { tone: 0.9 }).paint(limb(70, 84, 1, 95, 81, 1), R, { tone: 0.5, edge: false }).paint(limb(71, 91, 1, 97, 88, 1), R, { tone: 0.5, edge: false });
const tentRag = (p) => p.paint(curve([[60, 104], [66, 78], [80, 66], [98, 60], [92, 74], [100, 82], [88, 88], [96, 100], [80, 98]]), C, { tone: 0.6, detail: folds }).paint(limb(70, 88, 1, 84, 80, 1), R, { tone: 0.8, edge: false });
const slingE = (p) => p.paint(curve([[74, 104], [80, 80], [92, 56], [96, 30], [90, 24], [92, 34], [86, 56], [74, 80], [70, 104]]), L, { tone: 0.8 }).paint(ellipse(92, 22, 7, 5.6, 20), D, { tone: 0.9 });
const canoeE = (p) => p.paint(curve([[52, 78], [62, 87], [88, 86], [104, 72], [99, 92], [84, 98], [64, 97]]), L, { tone: 0.8 }).paint(limb(64, 90, 0.9, 96, 87, 0.9), D, { tone: 0.8, edge: false });
const keysE = (p) => { p.paint(ellipse(82, 80, 7, 7), I, { tone: 0.8 }).paint(ellipse(82, 80, 4, 4), M, { tone: 0.4 }); for (const x of [75, 82, 89]) p.paint(limb(x, 86, 1.4, x, 101, 1.4), I, { tone: 0.9 }).paint(limb(x, 99, 1, x + 4, 99, 1), I, { tone: 1 }); };
const lyre = (p) => { p.paint(curve([[70, 102], [64, 84], [70, 66], [74, 70], [71, 84], [77, 96], [89, 96], [95, 84], [92, 70], [96, 66], [102, 84], [96, 102]]), Y, { tone: 0.8 }).paint(limb(68, 72, 1.6, 98, 72, 1.6), L, { tone: 0.9 }); for (const x of [78, 83, 88]) p.paint(limb(x, 72, 0.5, x, 97, 0.5), W, { tone: 1, edge: false }); };
const scythe = (p) => p.paint(limb(84, 26, 1.8, 80, 104, 1.8), L, { tone: 0.8 }).paint(curve([[84, 26], [70, 14], [54, 14], [72, 22], [82, 34]]), I, { tone: 1.1 });
const flower = (p) => { p.paint(limb(82, 44, 1.2, 80, 104, 1.4), A, { tone: 0.8 }); for (let k = 0; k < 8; k += 1) p.paint(ellipse(82 + (k % 2 ? 4 : -4), 42 + k * 5, 3.4, 3.4), Y, { tone: 1.2 }); for (const [x, y, t] of [[70, 88, -60], [92, 84, 60]]) p.paint(ellipse(x, y, 4, 9, t), A, { tone: 0.7 }); };
const goldLace = (p) => { for (const [x, y] of [[32, 82], [38, 86], [45, 88.6], [52, 88.6], [59, 86], [65, 82]]) p.paint(ellipse(x, y, 2.8, 2.8), Y, { tone: 1.2 }); };
const plaidE = (a, b) => (p) => p.paint(curve([[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]]), a, { tone: 0.3, detail: (x, y) => (mod(x, 9) < 2 || mod(y, 9) < 2 ? -1.2 : 0.3) }).paint(limb(22, 78, 5, 74, 102, 5), b, { tone: 0.5, detail: (x) => (mod(x, 7) < 2 ? -1 : 0.2) });
const satchel = (p) => p.paint(limb(28, 76, 2, 78, 88, 2), L, { tone: 0.7 }).paint(shape([[66, 84], [94, 82], [97, 102], [68, 104]], { round: 0.15 }), L, { tone: 0.8 }).paint(limb(67, 91, 1.2, 95, 89, 1.2), D, { tone: 0.8 }).paint(ellipse(81, 93, 2.4, 2.4), B, { tone: 1.2 });
const letters = (p) => { for (const [x, y, c] of [[72, 84, C], [82, 80, D], [90, 86, W]]) p.paint(limb(x, y, 4.6, x + 3, y + 20, 4.6), c, { tone: 0.8 }).paint(limb(x - 3, y + 10, 1, x + 7, y + 9, 1), R, { tone: 0.8, edge: false }); };

const w = { face: { wide: 18, jaw: 7, chin: 72 }, look: { brow: 0.6, open: 5, thick: 1, lash: true, mouth: 'calm', nose: 10 } };
const kid = { wide: 20, jaw: 11, chin: 68 };
const young = { wide: 20, jaw: 10, chin: 72 };
const heavy = { wide: 23, jaw: 16, chin: 75 };
const thin = { wide: 18, jaw: 8, chin: 75 };

export const EUPATOR = {
  // 은화의 물결머리와 머리띠, 별과 초승달을 새긴 방패, 이마의 작은 흉터
  eupator: make({ body: 'scale', hair: L, style: 'long', face: { wide: 23, chin: 77, jaw: 15 }, look: { brow: 1.2, thick: 4, open: 6, mouth: 'smile', nose: 14 }, hat: both(both(waves(L), ribbon(C)), both(starShield, (p) => p.line(F, 0, 42, 34, 45, 38, 2))) }),

  // ---- 함께한 사람들
  gaiosEU: make({ body: tunic(P, C), hair: H, whisker: 'short', style: 'none', face: { wide: 20, jaw: 11 }, look: { brow: -0.9, open: 5, thick: 3, mouth: 'smile', nose: 11 }, hat: both(mop(H), satchel) }),
  dorylaosEU: make({ body: 'scale', hair: K, whisker: 'full', long: 1, face: { wide: 21, jaw: 12 }, look: { brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 14 }, hat: 'boeotian', metal: B, extra: ['earrings'] }),
  gordiosEU: make({ body: 'persian', skin: T, hair: K, whisker: 'full', long: 5, face: thin, look: { brow: 0.6, open: 3, thick: 4, mouth: 'calm', nose: 16 }, hat: 'hood' }),
  diophantosEU: make({ body: 'linen', skin: T, hair: G, whisker: 'full', long: 2, face: { wide: 22, jaw: 13 }, look: { brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 13 }, hat: 'corinthian', metal: B, behind: ['spear'] }),
  archelaosEU: make({ body: 'bronze', hair: L, whisker: 'full', long: 3, face: heavy, look: { brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 14 }, hat: 'crested', metal: B, extra: ['scar'] }),
  neoptolemosEU: make({ body: 'steel', hair: L, whisker: 'short', face: { wide: 21, jaw: 13 }, look: { brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 13 }, hat: 'phrygian', metal: E, extra: ['shield'] }),
  arkathiasEU: make({ body: 'scale', hair: L, style: 'curls', face: young, look: { brow: -0.4, open: 6, thick: 2, mouth: 'smile', nose: 12 }, hat: 'diadem', behind: ['javelins'] }),
  taxilesEU: make({ body: 'persianArmor', skin: T, hair: I, whisker: 'full', long: 3, face: { wide: 22, jaw: 14 }, look: { brow: 1, open: 3, thick: 5, mouth: 'calm', nose: 15 }, hat: cap(INK.pontos, true), extra: ['wrinkles', 'spear'] }),
  leonikosEU: make({ body: 'linen', hair: D, style: 'crop', face: { wide: 22, jaw: 14 }, look: { brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 11 }, hat: 'band', extra: ['shield'] }),
  pelopidasEU: make({ body: 'himation', hair: H, whisker: 'full', long: 0, style: 'none', face: thin, look: { brow: -0.6, open: 4, thick: 3, mouth: 'smile', nose: 14 }, hat: both(mop(H), branch) }),
  princeEU: make({ body: 'bronze', hair: G, style: 'curls', face: { wide: 21, jaw: 12, chin: 73 }, look: { brow: 1.6, open: 5, thick: 3, mouth: 'calm', nose: 13 }, hat: 'diadem', extra: ['spear'] }),
  hermokratesEU: make({ body: 'iron', skin: T, hair: K, whisker: 'short', face: heavy, look: { brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13 }, hat: 'boeotian', metal: I }),
  mariusEU: make({ body: rings(P), hair: H, style: 'crop', face: { wide: 21, jaw: 14 }, look: { brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 15 }, hat: romanHelmet, metal: B }),
  nikonidesEU: make({ body: tunic(Z, C), hair: I, whisker: 'goat', long: 5, style: 'none', face: thin, look: { brow: -1.4, open: 6, thick: 3, mouth: 'smile', nose: 15 }, hat: both(scalp(I), plan) }),
  aristonikosEU: make({ body: 'linen', skin: T, hair: L, whisker: 'full', long: 0, style: 'none', face: { wide: 21, jaw: 12 }, look: { brow: 0.8, open: 4, thick: 4, mouth: 'smile' }, hat: both(seaCap(Q), oar) }),
  metrophanesEU: make({ body: 'steel', hair: V, whisker: 'full', long: 1, face: { wide: 21, jaw: 12 }, look: { brow: 0.4, open: 3, thick: 4, mouth: 'calm', nose: 13 }, hat: 'phrygian', metal: B, extra: ['wrinkles'] }),
  metrodorosEU: make({ body: 'himation', hair: V, whisker: 'full', long: 6, style: 'none', face: { wide: 21, jaw: 11 }, look: { brow: -0.4, open: 5, thick: 4, mouth: 'smile', nose: 13 }, hat: scalp(V), extra: ['scroll', 'wrinkles'] }),
  menandrosEU: make({ body: 'scale', skin: T, hair: H, whisker: 'droop', face: { wide: 21, jaw: 12 }, look: { brow: 1.2, open: 4, thick: 3, mouth: 'smile', nose: 13 }, hat: 'boeotian', metal: E, behind: ['javelins'] }),
  hermaiosEU: make({ body: 'plain', hair: V, whisker: 'full', long: 8, style: 'none', face: thin, look: { brow: -0.8, open: 4, thick: 3, mouth: 'smile', nose: 12 }, hat: both(mop(V), ribbon(R)), extra: ['torch'] }),
  olthakosEU: make({ body: 'hides', skin: T, hair: G, whisker: 'full', long: 3, face: { wide: 22, jaw: 14 }, look: { brow: 2, open: 3, thick: 5, mouth: 'smile', nose: 14 }, hat: 'pointed', extra: ['bow'] }),
  ptolemaiosEU: make({ body: tunic(S, Y), skin: T, hair: K, style: 'none', face: { wide: 22, jaw: 12, chin: 73 }, look: { brow: -1, open: 5, thick: 2, mouth: 'smile', nose: 10 }, hat: cap(W), extra: ['earrings'] }),
  timotheosEU: make({ body: 'himation', hair: H, whisker: 'full', long: 2, style: 'none', face: { wide: 20, jaw: 10 }, look: { brow: -0.6, open: 4, thick: 3, mouth: 'calm', nose: 13 }, hat: both(both(mop(H), ribbon(W)), jar) }),
  tigranesEU: make({ body: 'persian', skin: T, hair: K, face: { wide: 23, jaw: 13, chin: 74 }, look: { brow: 0.4, open: 5, thick: 4, mouth: 'frown', nose: 16 }, hat: both(fivePeaks, goldLace) }),
  hypsikrateiaEU: make({ body: 'persianArmor', skin: F, hair: G, style: 'none', face: { wide: 19, jaw: 9, chin: 73 }, look: { brow: 1.2, open: 5, thick: 2, lash: true, mouth: 'smile', nose: 11 }, hat: cap(R, true), behind: ['javelins'] }),
  bituitosEU: make({ body: plaidE(A, D), skin: F, hair: Y, whisker: 'droop', style: 'long', face: heavy, look: { brow: 0.6, open: 4, thick: 5, mouth: 'calm', nose: 13 }, hat: mop(Y), extra: ['torque', 'spear'] }),
  pharnakesEU: make({ body: 'scale', hair: L, style: 'curls', whisker: 'short', face: young, look: { brow: 1.8, open: 4, thick: 3, mouth: 'calm', nose: 14 }, hat: 'diadem' }),
  // 여기서 지은 사람들
  glottasEU: make({ body: tunic(Y, R), skin: T, hair: L, whisker: 'goat', long: 3, style: 'none', face: thin, look: { brow: -1.8, open: 7, thick: 3, mouth: 'smile', nose: 14 }, hat: both(kerchief(Q), letters) }),
  klonEU: make({ body: 'fur', skin: F, hair: D, whisker: 'full', long: 5, style: 'long', face: { wide: 25, jaw: 19, chin: 77 }, look: { brow: -0.4, open: 4, thick: 5, mouth: 'smile', nose: 11 }, hat: both(mop(D), bread) }),
  tirisEU: make({ body: 'hides', skin: T, hair: K, style: 'long', ...w, look: { ...w.look, brow: -0.8, open: 6, mouth: 'smile' }, hat: both(furHat(X, G), serpent) }),
  sinaEU: make({ body: tunic(Q, C), skin: T, hair: H, style: 'none', ...w, look: { ...w.look, brow: 0.8, mouth: 'smile' }, hat: kerchief(R), extra: ['bow'] }),
  damasEU: make({ body: tunic(L, D), skin: T, hair: G, whisker: 'short', style: 'none', face: { wide: 21, jaw: 12 }, look: { brow: -1.6, open: 5, thick: 4, mouth: 'frown', nose: 12 }, hat: both(mop(G), wheel) }),

  // ---- 맞선 사람들
  ariaEU: make({ body: 'persian', skin: F, hair: K, style: 'none', face: kid, look: { brow: -1.2, open: 6, thick: 2, mouth: 'frown', nose: 11 }, hat: 'tiara' }),
  sisinaEU: make({ body: 'persianArmor', skin: T, hair: K, whisker: 'full', long: 7, face: heavy, look: { brow: 2.2, open: 4, thick: 5, mouth: 'shout', nose: 15 }, hat: 'hood', extra: ['spear'] }),
  oppiusEU: make({ body: rings(R), hair: V, style: 'crop', face: { wide: 23, jaw: 15 }, look: { brow: -0.6, open: 4, thick: 3, mouth: 'frown', nose: 13 }, hat: plumedHelmet, metal: B, extra: ['wrinkles'] }),
  lictorEU: make({ body: togaE, hair: H, style: 'crop', face: heavy, look: { brow: 1, open: 3, thick: 4, mouth: 'shout', nose: 12 }, hat: fasces }),
  eubouEU: make({ body: 'linen', skin: T, hair: I, whisker: 'full', long: 3, face: { wide: 21, jaw: 12 }, look: { brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 14 }, hat: 'crested', metal: E, extra: ['shield'] }),
  hekateEU: make({ body: 'plain', skin: T, hair: K, whisker: 'full', long: 5, style: 'none', face: thin, look: { brow: 1.4, open: 5, thick: 4, mouth: 'shout', nose: 15 }, hat: both(both(mop(K), ribbon(M)), crossRoad) }),
  damagorasEU: make({ body: 'bronze', skin: T, hair: G, whisker: 'full', long: 1, style: 'none', face: { wide: 22, jaw: 13 }, look: { brow: 0.6, open: 4, thick: 4, mouth: 'smile', nose: 12 }, hat: both(seaCap(W), oar) }),
  cassiusEU: make({ body: rings(R), hair: K, style: 'crop', face: thin, look: { brow: 0.4, open: 4, thick: 3, mouth: 'frown', nose: 16 }, hat: plumedHelmet, metal: E }),
  glaukosEU: make({ body: 'scale', skin: T, hair: H, whisker: 'full', long: 2, face: { wide: 21, jaw: 13 }, look: { brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 12 }, hat: 'corinthian', metal: I, extra: ['spear'] }),
  sarpeEU: make({ body: 'hides', skin: U, hair: K, whisker: 'short', style: 'none', face: { wide: 22, jaw: 14 }, look: { brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 13 }, hat: both(furHat(L), branch) }),
  fimbriaEU: make({ body: rings(R), hair: G, style: 'crop', whisker: 'short', face: { wide: 20, jaw: 12 }, look: { brow: 2.6, open: 5, thick: 4, mouth: 'frown', nose: 14 }, hat: plumedHelmet, metal: B, extra: ['scar'] }),
  ditchEU: make({ body: rings(R), skin: T, hair: H, style: 'crop', face: heavy, look: { brow: 0.4, open: 5, thick: 4, mouth: 'smile', nose: 11 }, hat: both(romanHelmet, spade) }),
  murenaEU: make({ body: rings(R), hair: L, style: 'crop', face: { wide: 23, jaw: 16, chin: 75 }, look: { brow: 1.6, open: 3, thick: 4, mouth: 'smile', nose: 14 }, hat: plumedHelmet, metal: I }),
  cowEU: make({ body: rings(R), skin: T, hair: K, style: 'crop', whisker: 'short', face: heavy, look: { brow: 1.2, open: 4, thick: 5, mouth: 'smile', nose: 12 }, hat: both(romanHelmet, cowBell) }),
  koraxEU: make({ body: 'fur', skin: F, hair: G, whisker: 'full', long: 8, face: { wide: 22, jaw: 13 }, look: { brow: 1.8, open: 3, thick: 5, mouth: 'frown', nose: 15 }, hat: furHat(K), extra: ['spear'] }),
  kamaraEU: make({ body: 'hides', skin: F, hair: D, whisker: 'full', long: 3, style: 'none', face: { wide: 21, jaw: 12 }, look: { brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 14 }, hat: both(furHat(V), canoeE) }),
  nudusEU: make({ body: rings(R), skin: T, hair: L, whisker: 'short', style: 'crop', face: { wide: 21, jaw: 11 }, look: { brow: -0.8, open: 6, thick: 3, mouth: 'shout', nose: 13 }, hat: both(romanHelmet, (p) => p.paint(curve([[20, 82], [40, 96], [66, 94], [82, 82], [84, 88], [66, 101], [36, 102], [18, 89]]), D, { tone: 0.8, detail: (x) => (mod(x, 5) < 2 ? -1 : 0.4) })) }),
  manliusEU: make({ body: togaE, hair: V, style: 'none', face: { wide: 22, jaw: 13 }, look: { brow: 0.8, open: 3, thick: 3, mouth: 'frown', nose: 15 }, hat: scalp(V), extra: ['wrinkles', 'scroll'] }),
  peisiEU: make({ body: 'linen', hair: L, whisker: 'full', long: 2, face: { wide: 21, jaw: 12 }, look: { brow: 0.6, open: 4, thick: 4, mouth: 'calm', nose: 13 }, hat: 'corinthian', metal: B, extra: ['shield'] }),
  wheelEU: make({ body: tunic(A, D), skin: T, hair: I, whisker: 'full', long: 1, style: 'none', face: heavy, look: { brow: -0.6, open: 6, thick: 4, mouth: 'shout', nose: 11 }, hat: both(seaCap(L), spikes) }),
  // 정원과 책을 좋아한 루쿨루스
  lucullusEU: make({ body: rings(R), hair: H, style: 'crop', face: { wide: 19, jaw: 10, chin: 75 }, look: { brow: 0.4, open: 4, thick: 3, mouth: 'calm', nose: 15 }, hat: plumedHelmet, metal: Y }),
  phidoEU: make({ body: 'bronze', hair: V, whisker: 'full', long: 4, face: { wide: 21, jaw: 12 }, look: { brow: 1, open: 4, thick: 4, mouth: 'calm', nose: 13 }, hat: 'crested', metal: B, extra: ['wrinkles', 'spear'] }),
  roofEU: make({ body: tunic(Z, W), skin: T, hair: K, whisker: 'droop', style: 'none', face: { wide: 21, jaw: 13 }, look: { brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 12 }, hat: both(kerchief(L, D), tile) }),
  pomponiusEU: make({ body: rings(R), hair: D, style: 'crop', face: { wide: 21, jaw: 13 }, look: { brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 13 }, hat: romanHelmet, metal: E, extra: ['scar'], behind: ['javelins'] }),
  hadrianusEU: make({ body: rings(R), skin: T, hair: K, style: 'crop', face: { wide: 21, jaw: 14 }, look: { brow: 1, open: 3, thick: 4, mouth: 'calm', nose: 14 }, hat: romanHelmet, metal: I, extra: ['shield'] }),
  sextiliusEU: make({ body: rings(R), hair: G, style: 'crop', face: { wide: 20, jaw: 11 }, look: { brow: 2, open: 4, thick: 3, mouth: 'shout', nose: 12 }, hat: romanHelmet, metal: B, behind: ['spear'] }),
  sornaEU: make({ body: rings(R), hair: I, style: 'crop', whisker: 'short', face: heavy, look: { brow: -1.2, open: 6, thick: 4, mouth: 'shout', nose: 11 }, hat: romanHelmet, metal: E }),
  triariusEU: make({ body: rings(R), hair: L, style: 'crop', face: thin, look: { brow: 2.2, open: 5, thick: 3, mouth: 'frown', nose: 16 }, hat: plumedHelmet, metal: E, extra: ['scar'] }),
  tentEU: make({ body: rings(R), skin: T, hair: D, style: 'crop', face: { wide: 21, jaw: 12 }, look: { brow: -1.8, open: 7, thick: 3, mouth: 'shout', nose: 11 }, hat: both(romanHelmet, tentRag) }),
  centurionEU: make({ body: 'scale', skin: T, hair: H, whisker: 'short', style: 'none', face: { wide: 21, jaw: 13 }, look: { brow: 0, open: 3, thick: 4, mouth: 'smile', nose: 13 }, hat: cap(INK.pontos) }),
  pompeiusEU: make({ body: rings(R), hair: H, style: 'none', face: { wide: 24, jaw: 15, chin: 74 }, look: { brow: -0.2, open: 3, thick: 3, mouth: 'calm', nose: 12 }, hat: both(quiff(H), goldLace) }),
  tribuneEU: make({ body: rings(R), hair: Y, style: 'crop', face: young, look: { brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 12 }, hat: plumedHelmet, metal: V }),
  choteEU: make({ body: 'hides', skin: T, hair: K, whisker: 'full', long: 9, face: { wide: 21, jaw: 12 }, look: { brow: 1.6, open: 3, thick: 5, mouth: 'frown', nose: 16 }, hat: furHat(W), extra: ['spear'] }),
  slingEU: make({ body: tunic(X, R), skin: T, hair: L, whisker: 'droop', style: 'none', face: { wide: 20, jaw: 11 }, look: { brow: 1, open: 6, thick: 4, mouth: 'smile', nose: 14 }, hat: both(furHat(L, K), slingE) }),
  kerkeEU: make({ body: 'fur', skin: F, hair: V, whisker: 'full', long: 7, face: heavy, look: { brow: 1.2, open: 3, thick: 5, mouth: 'frown', nose: 13 }, hat: furHat(G), extra: ['wrinkles', 'spear'] }),
  boatEU: make({ body: tunic(Q, X), skin: F, hair: G, whisker: 'full', long: 0, style: 'none', face: { wide: 20, jaw: 11 }, look: { brow: -1.4, open: 7, thick: 4, mouth: 'smile', nose: 14 }, hat: both(furHat(L), canoeE) }),

  // ---- 이야기 속 사람들
  laodikeEU: make({ body: peplos(P, F, Y), skin: F, hair: L, style: 'none', ...w, look: { ...w.look, brow: 0.2, mouth: 'smile' }, hat: both(both(bun(L, Y), shawl(W, Y)), goldLace) }),
  gaiosBoyEU: make({ body: tunic(C, INK.pontos), hair: H, style: 'none', face: kid, look: { brow: -1.4, open: 7, thick: 2, mouth: 'smile', nose: 8 }, hat: mop(H) }),
  hunterEU: make({ body: 'hides', skin: U, hair: I, whisker: 'full', long: 5, face: heavy, look: { brow: 0.6, open: 3, thick: 5, mouth: 'smile', nose: 13 }, hat: furHat(U), extra: ['bow', 'wrinkles'] }),
  innEU: make({ body: tunic(Z, C), skin: T, hair: V, whisker: 'droop', style: 'none', face: { wide: 23, jaw: 15 }, look: { brow: -0.8, open: 4, thick: 4, mouth: 'smile', nose: 13 }, hat: both(scalp(V), keysE), extra: ['wrinkles'] }),
  mariusOldEU: make({ body: togaE, skin: T, hair: V, style: 'crop', face: { wide: 23, jaw: 17, chin: 76 }, look: { brow: 2, open: 3, thick: 5, mouth: 'frown', nose: 14 }, extra: ['wrinkles', 'scar'] }),
  monimeEU: make({ body: peplos(S, F, V), skin: F, hair: H, style: 'none', ...w, look: { ...w.look, brow: 1, mouth: 'calm' }, hat: both(bun(H, W), ribbon(W)), extra: ['earrings'] }),
  neighborEU: make({ body: peplos(Z, T), skin: T, hair: K, style: 'none', ...w, look: { ...w.look, brow: -1.6, open: 6, mouth: 'frown' }, hat: shawl(L, D) }),
  // 붉은 얼룩이 있던 흰 얼굴
  sullaEU: make({ body: rings(R), skin: F, hair: Y, style: 'curls', face: { wide: 21, jaw: 12 }, look: { brow: 1.2, open: 4, thick: 2, mouth: 'smile', nose: 14 }, hat: (p) => { for (const [x, y, a] of [[33, 56, 4], [62, 58, 4.6], [38, 60, 2.6], [57, 53, 2.4]]) p.paint(ellipse(x, y, a, a * 0.7), R, { tone: 2.2, edge: false }); } }),
  krateuasEU: make({ body: tunic(A, C), hair: I, whisker: 'goat', long: 4, style: 'none', face: thin, look: { brow: -1, open: 6, thick: 3, mouth: 'smile', nose: 15 }, hat: both(both(scalp(I), flower), (p) => p.paint(limb(18, 90, 2, 34, 96, 2), L, { tone: 0.8 })) }),
  musicEU: make({ body: tunic(P, Y), skin: T, hair: V, whisker: 'full', long: 6, style: 'none', face: thin, look: { brow: -2, open: 7, thick: 4, mouth: 'smile', nose: 13 }, hat: both(scalp(V), lyre), extra: ['wrinkles'] }),
  pirateEU: make({ body: stripes(R, C), skin: T, hair: K, whisker: 'full', long: 2, style: 'none', face: heavy, look: { brow: 0.8, open: 4, thick: 5, mouth: 'smile', nose: 14 }, hat: both(kerchief(M), oar), extra: ['earrings', 'scar'] }),
  bacchidesEU: make({ body: tunic(M, V), skin: T, hair: K, style: 'none', face: { wide: 21, jaw: 11, chin: 74 }, look: { brow: -1.6, open: 3, thick: 2, mouth: 'frown', nose: 12 }, hat: cap(M) }),
  drypetinaEU: make({ body: peplos(P, F), skin: F, hair: L, style: 'long', ...w, look: { ...w.look, brow: -0.6, open: 5, mouth: 'smile' }, hat: both(mop(L), ribbon(W)) }),
  marketEU: make({ body: tunic(Y, R), skin: T, hair: K, style: 'none', face: kid, look: { brow: -0.6, open: 7, thick: 2, mouth: 'smile', nose: 8 }, hat: furHat(X) }),
  farmerEU: make({ body: tunic(X, L), skin: U, hair: I, whisker: 'full', long: 2, style: 'none', face: { wide: 21, jaw: 12 }, look: { brow: -1.6, open: 4, thick: 4, mouth: 'frown', nose: 13 }, hat: both(kerchief(D, Z), scythe), extra: ['wrinkles'] }),
  childEU: make({ body: tunic(Q, W), skin: T, hair: K, style: 'none', face: { wide: 19, jaw: 11, chin: 67 }, look: { brow: -1.8, open: 7, thick: 2, mouth: 'calm', nose: 7 }, hat: mop(K) }),
};
