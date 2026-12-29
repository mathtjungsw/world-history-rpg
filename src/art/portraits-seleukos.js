import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { make } from './portraits-alexander.js';
import { bald, both, jar } from './portraits-belisarius.js';
import { goad } from './portraits-chandragupta.js';
import { strands } from './portrait-parts.js';

// 셀레우코스 1세 편의 인물. 셀레우코스의 수염 없는 큰 턱과 황소 뿔 투구는 그가 찍은 돈과 뒷날의 흉상을, 안티고노스의 외눈은 별명을 따랐다.
// 마케도니아 사람의 흰 마 갑옷과 넓은 모자는 알렉산드로스 편과 같은 차림이다. 그 밖의 얼굴과 옷은 모두 게임용 각색이다.

const { tan: T, umber: U, pale: F, hair: H, black: K, leather: L, ginger: G, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sea: S, sand: D, hide: X, night: M, adobe: Z, yellow: Y, bamboo: J } = INK;
const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const folds = (x, y) => (mod(y + x * 0.35, 7) === 0 ? -1.1 : 0.2);
const knots = (x, y) => (Math.hypot(((x + mod(y / 5, 2) * 2.5) % 5) - 2.5, ((y + 60) % 5) - 2.5) < 1 ? 1.4 : -0.4);
const wide = [[2, 104], [6, 84], [24, 74], [72, 74], [90, 84], [94, 104]];

// ---- 옷

// 어깨가 둥근 소매옷에 술 달린 겉천을 비스듬히 두른 바빌로니아 옷
const fringed = (cloth, trim = B) => (p) => {
  p.paint(curve(wide), cloth, { tone: 0.3, detail: folds });
  p.paint(limb(24, 76, 4.4, 76, 103, 4.4), trim, { tone: 0.6, detail: (x) => (mod(x, 3) === 0 ? -1.4 : 0.5) });
};
const tunic = (cloth = null, trim = C) => (p, team) => p.paint(curve([[4, 104], [10, 84], [28, 74], [68, 74], [86, 84], [92, 104]]), cloth ?? team, { tone: 0.3, detail: folds }).paint(curve([[34, 74], [48, 84], [62, 74], [58, 73], [48, 79], [38, 73]]), trim, { tone: 0.7 });
// 핀 두 개로 어깨를 여민 여자의 긴 옷
const peplos = (cloth = null, neck = F, pins = B) => (p, team) => {
  p.paint(curve([[8, 104], [14, 84], [30, 75], [66, 75], [82, 84], [88, 104]]), neck, { tone: 0.2, contrast: 2 });
  p.paint(curve([[8, 104], [16, 84], [27, 77], [38, 88], [48, 92], [58, 88], [69, 77], [80, 84], [88, 104]]), cloth ?? team, { tone: 0.4, detail: (x) => (mod(x, 6) === 0 ? -1 : 0.2) });
  for (const x of [27, 69]) p.paint(ellipse(x, 79, 3.8, 3.8), pins, { tone: 1.2 });
};
const quilt = (cloth, stud = B) => (p, team) => {
  p.paint(curve(wide), cloth, { tone: 0.2, detail: (x, y) => (mod(x + y, 11) === 0 || mod(x - y, 11) === 0 ? -1 : 0.2) }).paint(limb(26, 78, 3.6, 70, 78, 3.6), team, { tone: 0.5 });
  for (const [x, y] of [[30, 90], [42, 94], [54, 94], [66, 90]]) p.paint(ellipse(x, y, 2.2, 2.2), stud, { tone: 1.1 });
};

// ---- 머리에 쓴 것

// 이마 위로 황소 뿔을 단 투구
const horned = (p, team) => {
  p.paint(curve([[30, 14], [18, 12], [10, 0], [13, -8], [18, 0], [26, 4], [36, 6]]), C, { tone: 0.8, detail: (x) => (mod(x, 5) === 0 ? -0.8 : 0.2) }).paint(curve([[66, 14], [78, 12], [86, 0], [83, -8], [78, 0], [70, 4], [60, 6]]), C, { tone: 0.5, detail: (x) => (mod(x, 5) === 0 ? -0.8 : 0.2) });
  p.paint(curve([[23, 40], [22, 22], [32, 8], [48, 3], [64, 8], [74, 22], [73, 40], [68, 52], [62, 48], [66, 34], [48, 30], [30, 34], [34, 48], [28, 52]]), B, { tone: 0.5, detail: (x, y) => ((x + y * 0.6) % 13 < 3 && y < 30 ? -0.8 : 0.2) });
  p.paint(limb(29, 32, 2.4, 67, 32, 2.4), team, { tone: 0.9 }).paint(ellipse(48, 20, 4.6, 4.6), B, { tone: 1.4 });
  p.paint(limb(48, 16, 0.9, 48, 24, 0.9), M, { tone: 0.4 }).paint(limb(45, 18, 0.8, 51, 18, 0.8), M, { tone: 0.4 }).paint(curve([[44, 21], [48, 25.4], [52, 21], [50.4, 23.6], [48, 26.6], [45.6, 23.6]]), M, { tone: 0.4 });
};
const mitra = (cloth, band = B) => (p) => p.paint(curve([[25, 34], [28, 10], [38, -4], [48, -9], [58, -4], [68, 10], [71, 34], [48, 27]]), cloth, { tone: 0.4, detail: (x) => (mod(x, 8) === 0 ? -0.8 : 0.2) }).paint(limb(25, 32, 3, 71, 32, 3), band, { tone: 0.9, detail: (x) => (mod(x, 5) === 0 ? -1 : 0.2) });
const babylon = (band = null, hair = K) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 26], [48 + side * 28, 34], [48 + side * 32, 56], [48 + side * 30, 70], [48 + side * 22, 72], [48 + side * 21, 52]]), hair, { tone: 0.5, detail: knots });
  p.paint(curve([[24, 38], [24, 18], [36, 7], [48, 5], [60, 7], [72, 18], [72, 38], [60, 28], [48, 26], [36, 28]]), hair, { tone: 0.5, detail: knots }).paint(limb(25, 31, 2.6, 71, 31, 2.6), band ?? team, { tone: 0.8 });
};
// 뒤로 틀어 올린 머리
const bun = (hair, band = B) => (p) => {
  p.paint(ellipse(60, 8, 11, 9, 20), hair, { tone: 0.6, detail: strands }).paint(curve([[23, 50], [22, 26], [34, 13], [48, 10], [62, 13], [74, 26], [73, 50], [68, 34], [56, 25], [48, 20], [40, 25], [28, 34]]), hair, { tone: 0.6, detail: strands });
  p.paint(limb(26, 25, 1.7, 50, 12, 1.7), band, { tone: 1.1 }).paint(limb(50, 12, 1.7, 71, 26, 1.7), band, { tone: 1.1 });
};
const shawl = (cloth, trim = B) => (p) => p.paint(curve([[20, 104], [14, 70], [18, 36], [28, 12], [48, 3], [68, 12], [78, 36], [82, 70], [76, 104], [66, 88], [71, 58], [68, 34], [48, 20], [28, 34], [25, 58], [30, 88]]), cloth, { tone: 0.3, detail: folds }).paint(curve([[27, 38], [30, 28], [48, 18], [66, 28], [69, 38], [66, 32], [48, 22], [30, 32]]), trim, { tone: 0.9 });
const mop = (hair) => (p) => p.paint(curve([[24, 46], [20, 26], [32, 10], [50, 5], [66, 11], [76, 26], [72, 46], [66, 30], [58, 34], [50, 27], [42, 34], [32, 30]]), hair, { tone: 0.6, detail: strands });
const hood = (cloth) => (p) => p.paint(curve([[18, 80], [18, 36], [30, 10], [50, -2], [70, 12], [78, 38], [78, 80], [68, 74], [70, 44], [48, 24], [27, 44], [28, 74]]), cloth, { tone: 0.3, detail: folds });
const plumes = (ink) => (p) => { for (const [x, t] of [[24, -26], [72, 26]]) p.paint(ellipse(x, 6, 4, 14, t), ink, { tone: 0.9, detail: strands }); };
const seaCap = (cloth = null) => (p, team) => p.paint(curve([[25, 34], [27, 14], [42, 3], [58, 2], [68, 12], [71, 34], [48, 26]]), cloth ?? team, { tone: 0.5, detail: folds }).paint(limb(25, 32, 3, 71, 32, 3), C, { tone: 0.7 });
const scalp = (hair) => both(bald(hair), (p) => p.line(hair, 3, 34, 20, 40, 16, 1));

// ---- 덧그림

const oar = (p) => p.paint(limb(84, 40, 2.2, 78, 104, 2.4), L, { tone: 0.8 }).paint(curve([[80, 42], [80, 14], [86, 4], [93, 14], [90, 44]]), L, { tone: 1 });
const anchor = (x, y, s = 1, ink = B) => (p) => p.paint(limb(x, y - 9 * s, 1.5 * s, x, y + 9 * s, 1.5 * s), ink, { tone: 1.2 }).paint(limb(x - 5 * s, y - 5 * s, 1.2 * s, x + 5 * s, y - 5 * s, 1.2 * s), ink, { tone: 1 }).paint(curve([[x - 8 * s, y + 2 * s], [x - 5 * s, y + 9 * s], [x, y + 12 * s], [x + 5 * s, y + 9 * s], [x + 8 * s, y + 2 * s], [x + 4 * s, y + 6 * s], [x, y + 8 * s], [x - 4 * s, y + 6 * s]]), ink, { tone: 1 }).paint(ellipse(x, y - 11 * s, 2.6 * s, 2.6 * s), ink, { tone: 1.3 });
const anchorShield = (p, team) => { p.paint(ellipse(82, 88, 23, 23), B, { tone: 0.3 }).paint(ellipse(82, 88, 18, 18), team, { tone: 0.3 }); anchor(82, 87, 1.05, C)(p); };
const starStaff = (p) => { p.paint(limb(84, 34, 1.8, 82, 104, 1.8), L, { tone: 0.8 }); for (let k = 0; k < 8; k += 1) { const a = k * 0.785; p.paint(limb(84, 24, 1.8, 84 + Math.cos(a) * 10, 24 + Math.sin(a) * 10, 0.6), Y, { tone: 1.2 }); } };
const clay = (p) => { p.paint(shape([[66, 78], [90, 74], [93, 98], [69, 102]], { round: 0.3 }), Z, { tone: 0.8 }); for (let y = 80; y < 97; y += 4) for (let x = 70; x < 90; x += 4) p.line(Z, 0, x, y, x + 2, y - 1, 1); p.paint(limb(62, 74, 1.6, 72, 88, 1), J, { tone: 1.2 }); };
const keys = (p) => { p.paint(ellipse(14, 78, 7, 7), I, { tone: 0.6 }).paint(ellipse(14, 78, 4, 4), M, { tone: 0.4 }); for (const x of [8, 14, 20]) p.paint(limb(x, 84, 1.4, x, 98, 1.4), I, { tone: 0.8 }).paint(limb(x, 96, 1, x + 4, 96, 1), I, { tone: 1 }); };
const duck = (p) => p.paint(curve([[64, 98], [68, 88], [80, 86], [86, 76], [94, 76], [95, 86], [92, 98], [78, 103]]), W, { tone: 0.6 }).paint(ellipse(89, 74, 6, 5.6), W, { tone: 0.9 }).paint(shape([[93, 72], [101, 75], [93, 77]], { round: 0.2 }), Y, { tone: 0.8 }).dot(K, 0, 90, 72, 2, 2);
const whip = (p) => p.paint(limb(82, 60, 2, 78, 104, 2.2), L, { tone: 0.7 }).paint(curve([[82, 60], [92, 40], [80, 22], [88, 8], [84, 22], [96, 40], [85, 62]]), L, { tone: 1 });
const chain = (p) => { for (const [x, y] of [[24, 80], [32, 86], [41, 90], [50, 91], [59, 89], [67, 84]]) p.paint(ellipse(x, y, 4, 3), I, { tone: 0.8 }).paint(ellipse(x, y, 1.8, 1.2), M, { tone: 0.2 }); };
const club = (p) => p.paint(curve([[78, 104], [80, 60], [76, 30], [84, 18], [94, 26], [90, 60], [86, 104]]), L, { tone: 0.6, detail: (x, y) => (mod(y + x, 13) === 0 ? -1 : 0.2) });
const purse = (p) => p.paint(curve([[72, 80], [66, 96], [76, 104], [92, 102], [95, 90], [86, 80]]), L, { tone: 0.6 }).paint(limb(72, 80, 1.8, 87, 80, 1.8), Y, { tone: 1 }).paint(ellipse(81, 92, 4, 4), B, { tone: 1.4 });
const vines = (p) => p.paint(ellipse(82, 88, 12, 14), A, { tone: 0.2 }).paint(limb(76, 96, 1, 90, 78, 1), L, { tone: 0.6 });
const lion = (p) => { p.paint(curve([[20, 60], [14, 34], [24, 6], [48, -8], [72, 6], [82, 34], [76, 60], [70, 44], [64, 26], [48, 20], [32, 26], [26, 44]]), G, { tone: 0.5, detail: strands }).paint(ellipse(30, 6, 5, 5), G, { tone: 0.8 }).paint(ellipse(66, 6, 5, 5), G, { tone: 0.8 }); for (const x of [38, 58]) p.dot(K, 0, x - 1, 8, 4, 3); };

const w = { face: { wide: 18, jaw: 7, chin: 72 }, look: { brow: 0.6, open: 5, thick: 1, lash: true, mouth: 'calm', nose: 10 } };
const young = { wide: 20, jaw: 10, chin: 72 };
const heavy = { wide: 23, jaw: 16, chin: 75 };
const thin = { wide: 18, jaw: 8, chin: 75 };

export const SELEUKOS = {
  // 황소 뿔 투구, 닻을 새긴 방패, 덩치 큰 사람의 넓은 턱
  seleukos: make({ body: 'scale', hair: L, face: { wide: 24, chin: 76, jaw: 17 }, look: { brow: 0.4, thick: 4, open: 5, mouth: 'smile', nose: 13 }, hat: both(mop(L), horned, anchorShield) }),

  // ---- 함께한 사람들
  antigenesSL: make({ body: 'linen', hair: V, whisker: 'full', long: 3, face: heavy, look: { brow: 1.4, open: 3, thick: 4 }, hat: 'phrygian', metal: V, behind: ['sarissa'], extra: ['oneEye', 'wrinkles'] }),
  peithonKSL: make({ body: 'persian', hair: G, whisker: 'short', face: { wide: 21, jaw: 13 }, look: { brow: 2.2, open: 3, thick: 4, mouth: 'smile', nose: 15 }, hat: 'kausia' }),
  menonSL: make({ body: 'steel', hair: H, style: 'curls', face: young, look: { brow: 0.8, open: 6, thick: 3, mouth: 'smile' }, hat: 'boeotian', metal: B, behind: ['javelins'] }),
  zoilosSL: make({ body: tunic(Z), skin: T, hair: K, whisker: 'droop', face: thin, look: { brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 15 }, hat: 'band', style: 'crop', extra: ['bow'] }),
  kallipposSL: make({ body: 'linen', skin: T, hair: D, whisker: 'full', long: 1, face: { wide: 23, jaw: 13, chin: 73 }, look: { brow: -1, open: 5, thick: 3, mouth: 'calm', nose: 10 }, hat: 'petasos', behind: ['spear'] }),
  belesSL: make({ body: fringed(W, S), skin: T, hair: K, whisker: 'full', long: 6, face: { wide: 20, jaw: 10 }, look: { brow: -0.4, open: 4, thick: 3, mouth: 'smile' }, hat: babylon(W), extra: ['herbs'] }),
  berossosSL: make({ body: fringed(S, Y), skin: T, hair: K, style: 'none', face: { wide: 19, jaw: 9, chin: 74 }, look: { brow: -0.6, open: 5, thick: 2, mouth: 'smile', nose: 13 }, hat: clay }),
  polykleitosSL: make({ body: 'bronze', skin: T, hair: L, whisker: 'short', face: heavy, look: { brow: 1.2, open: 3, thick: 4, mouth: 'smile' }, hat: both(seaCap(), oar) }),
  menelaosSL: make({ body: 'scale', hair: L, style: 'curls', face: { wide: 21, jaw: 13 }, look: { brow: 0, open: 4, thick: 3, mouth: 'calm', nose: 14 }, hat: 'crested', metal: B }),
  myrmidonSL: make({ body: 'bronze', hair: G, whisker: 'full', long: 2, face: { wide: 22, jaw: 14 }, look: { brow: 1.8, open: 4, thick: 4 }, hat: 'corinthian', metal: I, extra: ['shield'] }),
  aristotelesSL: make({ body: tunic(Q, W), skin: T, hair: H, whisker: 'full', long: -1, face: { wide: 20, jaw: 11 }, look: { brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 12 }, hat: both(seaCap(W), oar) }),
  polyarchosSL: make({ body: 'linen', hair: I, whisker: 'full', long: 5, face: heavy, look: { brow: 0.6, open: 3, thick: 5, mouth: 'smile' }, hat: 'phrygian', metal: B, extra: ['shield', 'wrinkles'] }),
  demodamasSL: make({ body: 'steel', skin: T, hair: L, whisker: 'full', long: 0, face: { wide: 21, jaw: 11 }, look: { brow: 0.8, open: 4, thick: 3, nose: 14 }, hat: 'boeotian', metal: I, extra: ['scroll'] }),
  hastiSL: make({ body: 'indian', skin: U, hair: K, whisker: 'droop', face: { wide: 21, jaw: 12 }, look: { brow: -0.8, open: 5, thick: 4, mouth: 'smile' }, hat: (p, team) => { p.paint(curve([[23, 34], [22, 14], [36, 3], [52, 0], [70, 8], [74, 34], [48, 26]]), W, { tone: 0.5, detail: (x, y) => (mod(y + x * 0.45, 6) === 0 ? -1.1 : 0.2) }).paint(ellipse(60, 4, 9, 8), team, { tone: 0.7 }); goad(p); } }),
  tiriSL: make({ body: 'persianArmor', skin: T, hair: K, whisker: 'full', long: 2, face: { wide: 20, jaw: 12 }, look: { brow: 2, open: 4, thick: 4, mouth: 'shout' }, hat: both(mitra(Z, Y), whip) }),
  lysiasSL: make({ body: 'bronze', hair: D, face: { wide: 21, jaw: 13 }, look: { brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 14 }, hat: 'phrygian', metal: E, extra: ['torch'] }),
  amaktionSL: make({ body: 'iron', hair: K, whisker: 'short', face: heavy, look: { brow: 1.4, open: 3, thick: 5, mouth: 'frown', nose: 13 }, hat: 'corinthian', metal: B, extra: ['scar'] }),
  erasistratosSL: make({ style: 'none', body: 'himation', hair: V, whisker: 'full', long: 2, face: thin, look: { brow: -0.4, open: 4, thick: 2, mouth: 'calm', nose: 14 }, hat: both(scalp(V), jar), extra: ['wrinkles'] }),
  apollonidesSL: make({ body: 'steel', hair: G, style: 'curls', face: { wide: 19, jaw: 9 }, look: { brow: -0.6, open: 5, thick: 2, mouth: 'calm', nose: 12 }, hat: 'boeotian', metal: V, behind: ['spear'] }),
  alexLySL: make({ body: 'zeira', hair: L, style: 'curls', face: young, look: { brow: -1, open: 5, thick: 3, mouth: 'frown', nose: 12 }, hat: 'band', behind: ['javelins'] }),
  malakonSL: make({ body: 'linen', skin: T, hair: H, whisker: 'short', style: 'crop', face: { wide: 21, jaw: 12 }, look: { brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 11 }, hat: 'petasos', extra: ['spear'] }),
  keraunosSL: make({ body: 'bronze', hair: G, style: 'curls', face: { wide: 20, jaw: 12, chin: 74 }, look: { brow: 2.6, open: 5, thick: 3, mouth: 'smile', nose: 14 }, hat: 'gold', extra: ['scar'] }),

  // ---- 맞선 사람들
  spitakesSL: make({ body: 'indianArmor', skin: U, hair: K, whisker: 'droop', face: { wide: 23, jaw: 15 }, look: { brow: 1.6, open: 4, thick: 5 }, hat: 'turban', metal: R, extra: ['earrings', 'spear'] }),
  teutamosSL: make({ body: 'linen', hair: I, whisker: 'full', long: 1, face: { wide: 22, jaw: 13 }, look: { brow: 1, open: 3, thick: 4, mouth: 'frown' }, hat: 'phrygian', metal: E, behind: ['sarissa'], extra: ['scar'] }),
  xenophilosSL: make({ body: 'steel', hair: I, whisker: 'short', face: { wide: 21, jaw: 14 }, look: { brow: 0, open: 4, thick: 3, mouth: 'calm', nose: 13 }, hat: 'kausia', extra: ['wrinkles'] }),
  susaGateSL: make({ body: 'persian', skin: T, hair: K, whisker: 'full', long: 3, face: { wide: 21, jaw: 12 }, look: { brow: 1, open: 4, thick: 4 }, hat: 'hood', behind: ['spear'] }),
  erythraiSL: make({ body: 'linen', hair: D, whisker: 'short', face: { wide: 20, jaw: 11 }, look: { brow: 1.6, open: 5, thick: 3, mouth: 'shout' }, hat: 'crested', metal: E, extra: ['shield'] }),
  polemaiosSL: make({ body: 'steel', hair: K, style: 'curls', face: { wide: 20, jaw: 11 }, look: { brow: 1.8, open: 4, thick: 3, nose: 14 }, hat: 'boeotian', metal: I, behind: ['javelins'] }),
  // 잘생겼다고 이름난 데메트리오스. 어깨까지 기른 금빛 머리
  demetriosSL: make({ body: 'bronze', skin: F, hair: Y, style: 'long', face: { wide: 19, jaw: 9, chin: 73 }, look: { brow: 1.4, open: 6, thick: 2, mouth: 'smile', nose: 12 }, hat: both(mop(Y), (p) => p.paint(limb(25, 29, 2.4, 71, 29, 2.4), C, { tone: 0.9 }).paint(ellipse(48, 28, 3, 3), B, { tone: 1.3 })) }),
  boiotosSL: make({ body: 'scale', hair: H, whisker: 'full', long: 0, face: heavy, look: { brow: 1, open: 4, thick: 4 }, hat: 'boeotian', metal: E, extra: ['shield'] }),
  andronikosSL: make({ body: 'iron', hair: V, whisker: 'full', long: 4, face: { wide: 20, jaw: 11 }, look: { brow: 0.8, open: 3, thick: 4 }, hat: 'boeotian', metal: B, extra: ['wrinkles'], behind: ['javelins'] }),
  diphilosSL: make({ style: 'none', body: 'linen', hair: L, whisker: 'short', face: { wide: 22, jaw: 15 }, look: { brow: 1.6, open: 3, thick: 4, mouth: 'frown' }, hat: both(scalp(L), chain), behind: ['spear'] }),
  gaolerSL: make({ style: 'none', body: 'hides', skin: T, hair: K, whisker: 'full', long: 1, face: { wide: 24, jaw: 17 }, look: { brow: 2, open: 3, thick: 5, mouth: 'frown', nose: 11 }, hat: both(scalp(K), keys) }),
  nikanorSL: make({ body: 'scale', hair: G, whisker: 'short', face: { wide: 21, jaw: 11 }, look: { brow: 1.4, open: 5, thick: 3, mouth: 'frown', nose: 15 }, hat: 'boeotian', metal: B, extra: ['torque'] }),
  euagrosSL: make({ body: 'persianArmor', skin: T, hair: L, whisker: 'full', long: 5, face: { wide: 21, jaw: 13 }, look: { brow: 1, open: 4, thick: 4 }, hat: 'tiara', behind: ['spear'] }),
  ekbatanaSL: make({ body: 'persian', skin: T, hair: I, whisker: 'full', long: 7, face: { wide: 20, jaw: 11 }, look: { brow: 0.4, open: 3, thick: 4 }, hat: mitra(X, R), extra: ['shield'] }),
  antigonosSL: make({ body: 'scale', hair: V, whisker: 'full', long: 5, face: { wide: 25, jaw: 18, chin: 76 }, look: { brow: 2, open: 4, thick: 5, mouth: 'smile', nose: 15 }, hat: 'diadem', extra: ['oneEye', 'wrinkles'] }),
  archelaosSL: make({ body: 'linen', hair: L, whisker: 'full', long: 2, face: { wide: 21, jaw: 12 }, look: { brow: 1.2, open: 4, thick: 3 }, hat: 'phrygian', metal: B, extra: ['shield'] }),
  thoraxSL: make({ body: 'steel', hair: D, style: 'crop', face: { wide: 21, jaw: 12 }, look: { brow: -0.8, open: 5, thick: 3, mouth: 'calm', nose: 13 }, hat: 'band', behind: ['sarissa'] }),
  sosigenesSL: make({ body: 'bronze', skin: T, hair: K, whisker: 'short', face: thin, look: { brow: -0.6, open: 4, thick: 3, mouth: 'calm' }, hat: both(mop(K), purse) }),
  theodotosSL: make({ style: 'none', body: 'persian', hair: I, whisker: 'goat', long: 6, face: thin, look: { brow: -1.4, open: 6, thick: 2, mouth: 'frown', nose: 15 }, hat: both(scalp(I), keys), extra: ['wrinkles'] }),
  sardisGateSL: make({ body: 'linen', skin: T, hair: H, face: { wide: 22, jaw: 14 }, look: { brow: 1.6, open: 4, thick: 4, mouth: 'frown' }, hat: 'crested', metal: I, extra: ['shield'] }),
  thrakeSL: make({ body: 'zeira', hair: G, whisker: 'full', long: 4, face: { wide: 21, jaw: 12 }, look: { brow: 2, open: 4, thick: 4 }, hat: 'fox', behind: ['javelins'] }),
  lysiGuardSL: make({ body: 'bronze', hair: V, whisker: 'full', long: 0, face: heavy, look: { brow: 1, open: 3, thick: 5, mouth: 'frown' }, hat: lion, extra: ['wrinkles'], behind: ['spear'] }),
  praxipposSL: make({ body: tunic(S, Y), skin: T, hair: K, whisker: 'full', long: 3, face: { wide: 20, jaw: 11 }, look: { brow: 1, open: 4, thick: 4, nose: 14 }, hat: both(mop(K), (p) => p.paint(limb(25, 29, 3, 71, 29, 3), Y, { tone: 1, detail: (x) => (mod(x, 4) === 0 ? -1 : 0.2) })), extra: ['earrings'] }),
  kyreneiaSL: make({ body: 'linen', skin: T, hair: H, whisker: 'full', long: 0, face: { wide: 21, jaw: 13 }, look: { brow: 1.8, open: 4, thick: 4, mouth: 'shout' }, hat: 'corinthian', metal: B, behind: ['spear'] }),
  lemnosSL: make({ body: tunic(A, C), skin: T, hair: I, whisker: 'full', long: 2, face: { wide: 22, jaw: 13 }, look: { brow: 1.2, open: 3, thick: 5, mouth: 'frown' }, hat: 'ivy', extra: ['shield'] }),
  lemnosGateSL: make({ body: 'hides', skin: T, hair: K, style: 'crop', whisker: 'short', face: { wide: 23, jaw: 15 }, look: { brow: 1.6, open: 4, thick: 4 }, hat: both(mop(K), vines) }),
  pygmalionSL: make({ body: fringed(R, Y), skin: T, hair: K, whisker: 'full', long: 8, face: { wide: 21, jaw: 11 }, look: { brow: 1, open: 4, thick: 3, nose: 15 }, hat: mitra(R, Y), extra: ['earrings'] }),
  kitionGateSL: make({ body: 'iron', skin: U, hair: K, whisker: 'full', long: 1, face: heavy, look: { brow: 1.6, open: 3, thick: 5, mouth: 'frown' }, hat: mitra(I, B), behind: ['spear'] }),
  rockSL: make({ body: 'fur', skin: T, hair: I, whisker: 'full', long: 9, face: { wide: 20, jaw: 11 }, look: { brow: 1.4, open: 3, thick: 4, nose: 16 }, hat: 'pointed', extra: ['wrinkles'] }),
  bactraHorseSL: make({ body: 'hides', skin: T, hair: K, whisker: 'droop', face: { wide: 21, jaw: 12 }, look: { brow: 2, open: 3, thick: 4 }, hat: 'pointed', extra: ['bow', 'scar'] }),
  hillkingSL: make({ body: 'hides', skin: T, hair: G, whisker: 'full', long: 7, style: 'long', face: heavy, look: { brow: 1.8, open: 4, thick: 5, mouth: 'smile' }, hat: both(mop(G), plumes(K), club) }),
  hillArcherSL: make({ body: tunic(X, L), skin: U, hair: K, style: 'long', face: thin, look: { brow: 1, open: 5, thick: 3 }, hat: both(mop(K), plumes(R)), extra: ['bow'] }),

  // ---- 이야기 속 사람들
  laodikeSL: make({ body: peplos(A), skin: INK.skin, hair: L, style: 'none', ...w, look: { ...w.look, mouth: 'smile', brow: -0.4 }, hat: bun(L, R) }),
  antiochosFSL: make({ body: 'himation', hair: I, whisker: 'full', long: 3, face: heavy, look: { brow: 0, open: 3, thick: 4, mouth: 'smile' }, hat: 'kausia', extra: ['wrinkles'] }),
  apameSL: make({ body: 'fur', skin: F, hair: K, style: 'long', ...w, look: { ...w.look, brow: 1, nose: 12 }, hat: both(shawl(Q, Y), (p) => { for (const x of [36, 42, 48, 54, 60]) p.paint(ellipse(x, 26 - (x === 48 ? 2 : 0), 2.2, 2.6), Y, { tone: 1.2 }); }) }),
  pageSL: make({ body: tunic(C, L), hair: D, style: 'none', face: { wide: 20, jaw: 11, chin: 69 }, look: { brow: -0.6, open: 7, thick: 2, mouth: 'smile', nose: 8 }, hat: both(mop(D), duck) }),
  blitorSL: make({ body: 'persian', skin: T, hair: K, whisker: 'full', long: 4, face: { wide: 23, jaw: 15 }, look: { brow: -1.2, open: 4, thick: 4, mouth: 'smile', nose: 14 }, hat: 'hood' }),
  chaldeanSL: make({ body: fringed(M, Y), skin: T, hair: V, whisker: 'full', long: 12, face: thin, look: { brow: 0.4, open: 4, thick: 4, nose: 16 }, hat: both(mitra(M, Y), starStaff), extra: ['wrinkles'] }),
  magosSL: make({ body: fringed(W, R), skin: T, hair: I, whisker: 'full', long: 8, face: { wide: 19, jaw: 9 }, look: { brow: -1.2, open: 5, thick: 3, mouth: 'frown', nose: 15 }, hat: hood(W) }),
  stratonikeSL: make({ body: peplos(R, F, Y), skin: F, hair: Y, style: 'none', ...w, look: { ...w.look, brow: 0, open: 6, mouth: 'smile' }, hat: bun(Y, W), extra: ['earrings'] }),
  lysandraSL: make({ body: peplos(M, F, V), skin: F, hair: K, style: 'none', ...w, look: { ...w.look, brow: -1.4, open: 4, mouth: 'frown' }, hat: both(bun(K, V), shawl(M, V)) }),
  thoraxPSL: make({ body: tunic(L, C), skin: T, hair: L, whisker: 'short', face: { wide: 22, jaw: 13 }, look: { brow: -0.8, open: 4, thick: 4, mouth: 'smile', nose: 11 }, hat: 'petasos', extra: ['spear'] }),
};
