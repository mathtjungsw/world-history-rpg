import { INK } from './palette.js';
import { both, cloak, desert, furs, javelins, linen, shieldB } from './portraits-belisarius.js';
import { quill } from './portraits-jeanne.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { book, bow, coronet, gown, hairs, mail, mailed, nasals, quilt, scaled, scarred, scimitar, sleeve, spear, spires, sword, veils, winds, wrinkles } from './portraits-saladin.js';

// 유수프 이븐 타슈핀 편의 인물. 얼굴 아래를 가린 천은 람투나 남자들이 얼굴을 가리고 살았다는 옛 책의 말을 따랐다.
// 유수프의 갈색 살갗과 이어진 눈썹, 양털 옷은 『루드 알키르타스』에 나온다. 나머지 얼굴과 옷 색, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver;
const M = INK.murabit, U = INK.sus, Z = INK.zenata, O = INK.ghomara, K = INK.castile, X = INK.sevilla;
const chest = [[8, 104], [12, 84], [32, 73], [64, 73], [84, 84], [88, 104]];
const folds = (x, y) => (Math.floor(y + x * 0.3) % 6 === 0 ? -1.2 : 0.2);

// ---- 옷과 머리

// 콧등부터 턱 밑까지 가린 천. low를 주면 턱 아래로 내려 얼굴이 보인다.
export const litham = (cloth, { low = 0, tail = true } = {}) => (p) => {
  const y = 51 + low;
  p.paint(curve([[23, y - 7], [34, y - 1], [48, y - 4], [62, y - 1], [73, y - 7], [76, y + 12], [70, y + 27], [48, y + 34], [26, y + 27], [20, y + 12]]), cloth, { tone: 0.5, detail: folds });
  p.paint(curve([[24, y + 9], [44, y + 12], [70, y + 3], [73, y + 9], [48, y + 21], [26, y + 17]]), cloth, { tone: 0.95, edge: false, detail: folds });
  if (tail) p.paint(curve([[68, y + 8], [79, y + 14], [84, y + 32], [81, y + 50], [72, y + 50], [73, y + 32], [66, y + 22]]), cloth, { tone: 0, detail: strands });
};
// 사막 사람의 넓은 겉옷. 가슴에 부적 주머니를 하나 건다.
export const robe = (cloth, trim = null, charm = L) => (p) => {
  p.paint(curve(chest), cloth, { tone: 0.2, detail: (x, y) => (Math.floor(x + y * 0.25) % 8 === 0 ? -1.2 : 0.15) });
  if (trim) p.paint(curve([[24, 80], [36, 74], [44, 104], [32, 104]]), trim, { tone: 0.4 }).paint(curve([[72, 80], [60, 74], [52, 104], [64, 104]]), trim, { tone: 0.1 });
  if (charm) p.line(charm, 0, 34, 80, 47, 94, 1).line(charm, 0, 62, 80, 49, 94, 1).paint(shape([[43, 92], [53, 92], [53, 101], [43, 101]], { round: 0.1 }), charm, { tone: 0.8 });
};
// 줄무늬 두건 달린 겉옷
export const hooded = (cloth, line = C) => (p) => {
  for (const s of [-1, 1]) p.paint(curve([[48 + s * 12, 72], [48 + s * 27, 62], [48 + s * 36, 80], [48 + s * 24, 90]]), cloth, { tone: s < 0 ? 0.5 : 0, detail: (x) => (Math.floor(x) % 7 === 0 ? -1 : 0.2) });
  p.paint(curve(chest), cloth, { tone: 0.1, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.1) });
  for (const x of [26, 70]) p.line(line, 3, x, 80, x, 104, 1.6);
  p.paint(limb(48, 80, 1.2, 48, 104, 1.2), line, { tone: 0.6 });
};
export const hood = (cloth, hair = B) => (p) => p.paint(curve([[25, 44], [26, 26], [48, 16], [70, 26], [71, 44], [64, 34], [54, 31], [46, 34], [36, 31], [31, 35]]), hair, { tone: 0.4, detail: strands }).paint(curve([[18, 72], [17, 34], [28, 10], [46, -4], [54, 0], [68, 11], [79, 34], [78, 72], [71, 74], [73, 44], [66, 28], [48, 21], [30, 28], [23, 44], [25, 74]]), cloth, { tone: 0.4, detail: (x, y) => (Math.floor(x + y * 0.5) % 9 === 0 ? -1.1 : 0.2) });
export const cap = (cloth, hair = B, band = null) => (p) => {
  hairs(hair)(p);
  p.paint(curve([[25, 27], [28, 12], [40, 5], [56, 5], [68, 12], [71, 27], [48, 23]]), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0.2) });
  if (band) p.paint(limb(25, 27, 2, 71, 27, 2), band, { tone: 0.9 });
};
const wrap = (cloth, more) => winds(cloth, more);
// 땋은 머리에 은장식
export const plaits = (hair, bead = E) => (p) => { hairs(hair)(p); for (const x of [22, 74]) for (let k = 0; k < 6; k += 1) p.paint(ellipse(x, 44 + k * 7, 4.4, 4.2), hair, { tone: k % 2 ? 0.1 : 0.6 }).paint(ellipse(x, 47.4 + k * 7, 2.2, 1.2), bead, { tone: 0.8 }); };
export const crest = (hair, gem = R) => (p) => { hairs(hair)(p); coronet(p, 22, gem); };
export const collar = (inner, bead = E) => both(inner, (p) => { for (let k = 0; k < 7; k += 1) p.paint(ellipse(32 + k * 5.4, 80 + 8 * Math.sin((k + 0.5) * 0.45), 2.6, 2.8), k % 2 ? bead : R, { tone: 1 }); });

// ---- 손에 든 것

// 하마 가죽 북과 북채
const drum = (p) => {
  p.paint(ellipse(82, 86, 17, 15), L, { tone: 0.2 }).paint(ellipse(82, 80, 16, 9), D, { tone: 0.9 }).paint(ellipse(82, 80, 12, 6), C, { tone: 0.8 });
  for (let k = 0; k < 5; k += 1) p.line(C, 3, 69 + k * 6.4, 88, 72 + k * 6, 100, 1);
  p.paint(limb(74, 62, 1.7, 88, 40, 1.7), L, { tone: 0.9 }).paint(ellipse(74, 64, 4, 3.6), C, { tone: 0.8 });
};
const crossbow = (p) => p.paint(limb(82, 20, 2.6, 80, 102, 2.8), L, { tone: 0.8 }).paint(curve([[62, 34], [72, 22], [82, 18], [92, 22], [101, 34], [98, 35], [90, 27], [82, 24], [74, 27], [65, 35]]), H, { tone: 0.8 }).line(C, 4, 63, 35, 82, 46, 0.9).line(C, 4, 100, 35, 82, 46, 0.9);
export const scroll = (p) => p.paint(shape([[70, 72], [94, 68], [96, 98], [72, 100]], { round: 0.1 }), C, { tone: 0.8 }).paint(limb(69, 71, 2.4, 95, 67, 2.4), D, { tone: 0.9 }).line(B, 0, 75, 78, 90, 76, 1).line(B, 0, 75, 84, 91, 82, 1).line(B, 0, 76, 90, 88, 88, 1);
export const shovel = (p) => p.paint(limb(80, 104, 2.2, 86, 36, 2), L, { tone: 0.8 }).paint(curve([[79, 36], [80, 16], [87, 8], [95, 17], [94, 37]]), I, { tone: 0.7 });
export const herbs = (p) => { p.paint(curve([[72, 104], [70, 88], [80, 80], [92, 82], [97, 92], [95, 104]]), D, { tone: 0.5, detail: folds }); for (const [x, y, t] of [[76, 70, -4], [82, 62, 0], [88, 66, 3], [92, 74, 6]]) p.paint(limb(x + 4, 84, 1, x + t, y, 1), V, { tone: 0.5 }).paint(ellipse(x + t, y, 4, 5.4, t * 6), V, { tone: 0.9 }); };
// 깎아 만든 나무 그릇. 이야기를 잇는 물건이다.
const bowl = (p) => p.paint(curve([[66, 82], [82, 85], [98, 81], [95, 93], [87, 100], [77, 100], [69, 94]]), L, { tone: 0.7, detail: (x, y) => (Math.floor(y + x * 0.1) % 5 === 0 ? -0.9 : 0.2) }).paint(ellipse(82, 82, 16, 5), D, { tone: 0.6 }).paint(ellipse(82, 82.6, 12, 3.4), C, { tone: 0.8 });
export const hideShield = (cloth = C) => (p, team) => p.paint(ellipse(84, 74, 19, 27), cloth, { tone: 0.6, detail: (x, y) => (Math.hypot(x - 84, (y - 74) * 0.7) % 7 < 1 ? -0.7 : 0.1) }).paint(limb(84, 52, 1.6, 84, 96, 1.6), L, { tone: 0.6 }).paint(ellipse(84, 74, 4, 5), team, { tone: 0.9 });
export const kite = (cloth, mark) => (p) => p.paint(curve([[68, 56], [84, 50], [99, 56], [98, 78], [85, 102], [71, 80]]), cloth, { tone: 0.5 }).paint(limb(84, 56, 2, 84, 94, 2), mark, { tone: 0.9 }).paint(limb(72, 68, 2, 97, 68, 2), mark, { tone: 0.9 });
export const staff = (p) => p.paint(limb(82, 104, 2, 86, 26, 2), L, { tone: 0.8 }).paint(ellipse(86, 24, 3.6, 3.2), L, { tone: 1.1 });
export const axeL = (p) => p.paint(limb(82, 104, 2, 86, 30, 2), L, { tone: 0.8 }).paint(curve([[80, 30], [70, 24], [68, 42], [80, 40], [88, 40], [88, 30]]), S, { tone: 0.8 });
export const key = (p) => p.paint(limb(82, 100, 2, 86, 58, 2), I, { tone: 0.9 }).paint(ellipse(86.6, 50, 7, 8), I, { tone: 1 }).paint(ellipse(86.6, 50, 3.6, 4.4), L, { tone: -0.6 }).paint(limb(82, 97, 1.8, 92, 98, 1.8), I, { tone: 0.8 }).paint(limb(83, 90, 1.8, 91, 91, 1.8), I, { tone: 0.8 });

export const moor = (more) => person({ skin: INK.umber, frame: [20, 74, 10], hair: B, ...more });
export const berber = (more) => person({ skin: INK.tan, frame: [21, 75, 11], hair: B, ...more });
export const latin = (more) => person({ skin: INK.pale, frame: [21, 75, 12], hair: L, ...more });

export const YUSUF = {
  // ---- 무라비트
  yusuf: moor({ skin: INK.umber, frame: [20, 74, 8], brow: 1, open: 5, thick: 4, nose: 14, under: spear, wear: robe(C, W), hat: wrap(M, { tail: true, high: 1 }), over: both(litham(M), (p) => p.line(B, 0, 42, 44, 54, 44, 2)) }),
  abubakrYU: moor({ frame: [22, 75, 12], brow: 0.4, open: 4, thick: 4, nose: 13, hair: E, beard: 5, lip: 6, under: spear, wear: robe(D, M), hat: wrap(W, { tail: true }), over: both(litham(W, { low: 23, tail: false }), wrinkles) }),
  sirYU: berber({ skin: INK.umber, frame: [21, 73, 11], brow: 1.8, open: 4, thick: 4, nose: 12, under: scimitar, wear: quilt(M, E), hat: wrap(C, { cap: S, jewel: R }), over: litham(C) }),
  jadaliYU: moor({ frame: [23, 74, 14], brow: 1.4, open: 4, thick: 5, nose: 11, under: javelins, wear: robe(Y), hat: wrap(D), over: litham(D) }),
  masufiYU: moor({ frame: [21, 76, 11], brow: 0.2, open: 3, thick: 3, nose: 13, hair: B, beard: 2, lip: 4, under: hideShield(C), wear: robe(V), hat: wrap(V, { jewel: G }), over: litham(V, { low: 24 }) }),
  mudrikYU: moor({ frame: [24, 74, 16], brow: 1, open: 3, thick: 5, mouth: 'frown', nose: 12, under: spear, wear: scaled(L), hat: wrap(B, { tail: true }), over: both(scarred(58, 34), litham(B)) }),
  dawudYU: berber({ skin: INK.umber, frame: [22, 74, 13], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 1, lip: 4, under: hideShield(W), wear: scaled(I), hat: wrap(M), over: both(scarred(32, 54), litham(M, { low: 25 })) }),
  mazdaliYU: moor({ frame: [19, 72, 9], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 12, under: sword, wear: robe(A, C), hat: wrap(A, { jewel: E, tail: true }), over: litham(A, { low: 22 }) }),
  salihYU: berber({ frame: [21, 75, 11], brow: 0.8, open: 4, thick: 3, nose: 14, hair: E, beard: 3, lip: 5, under: sword, wear: scaled(S), hat: wrap(R, { cap: I }), over: both(litham(R, { low: 25, tail: false }), wrinkles) }),
  izemYU: moor({ frame: [23, 73, 14], brow: 0.4, open: 6, thick: 3, mouth: 'shout', nose: 10, under: drum, wear: collar(robe(R, null, null)), hat: cap(R, B, C) }),
  yubaYU: moor({ frame: [18, 73, 8], brow: -0.4, open: 3, thick: 2, nose: 12, under: crossbow, wear: robe(I), hat: wrap(I), over: litham(I, { tail: false }) }),
  wassuYU: moor({ frame: [21, 75, 12], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 11, hair: E, beard: 1, lip: 3, under: shovel, wear: robe(L, null, D), hat: desert(D, L), over: wrinkles }),
  harunYU: berber({ frame: [18, 74, 7], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 14, chin: 6, lip: 2, under: quill, wear: sleeve(V, C), hat: wrap(C, { cap: V }), over: scroll }),
  tamuraYU: moor({ frame: [20, 72, 10], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 10, lash: true, under: herbs, wear: collar(robe(INK.sea, null, null)), hat: both(plaits(B), (p) => p.paint(limb(25, 27, 2.4, 71, 27, 2.4), Y, { tone: 0.9 })) }),
  // ---- 세비야
  mutamidYU: person({ skin: INK.skin, frame: [22, 74, 12], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 13, hair: L, beard: 1, lip: 4, under: scimitar, wear: sleeve(X, G), hat: wrap(W, { cap: X, jewel: R, tail: true, high: 1 }) }),
  // ---- 수스
  tarudantYU: berber({ frame: [23, 75, 14], brow: 1.6, open: 4, thick: 4, nose: 12, beard: 6, lip: 6, under: spear, wear: quilt(U), hat: wrap(U, { jewel: G }) }),
  susYU: berber({ frame: [20, 73, 10], brow: 2, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 0, lip: 5, under: javelins, wear: hooded(U, D), hat: wrap(D, { tail: true }) }),
  // ---- 제나타
  madyunaYU: berber({ frame: [23, 74, 15], brow: 1.6, open: 5, thick: 4, mouth: 'shout', beard: 3, lip: 5, under: key, wear: hooded(L, Z), hat: cap(Z) }),
  zwaghaYU: berber({ frame: [22, 75, 12], brow: 2.2, open: 4, thick: 4, nose: 13, beard: 7, lip: 7, under: javelins, wear: furs(Z, H), hat: wrap(H, { jewel: Z }) }),
  wanudinYU: berber({ frame: [20, 76, 9], brow: 0.8, open: 4, thick: 3, nose: 15, hair: E, beard: 5, lip: 5, under: scimitar, wear: sleeve(Z, C), hat: wrap(C, { cap: Z, jewel: V }), over: wrinkles }),
  sefrouYU: berber({ frame: [19, 73, 9], brow: 0.4, open: 5, thick: 3, nose: 12, lip: 3, under: spear, wear: hooded(V, C), hat: cap(C, B, Z) }),
  fezYU: berber({ frame: [22, 74, 13], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 2, lip: 6, under: shieldB(Z, C), wear: mail, hat: spires(S, Z) }),
  millYU: berber({ frame: [20, 75, 11], brow: 1, open: 4, thick: 3, nose: 11, hair: Y, beard: 1, lip: 4, under: bow, wear: linen(C), hat: cap(W, Y, A) }),
  mahdiYU: berber({ frame: [21, 76, 10], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 14, hair: E, beard: 8, lip: 7, under: staff, wear: cloak(Z, G, linen(C)), hat: wrap(Z, { jewel: A, high: 1 }), over: wrinkles }),
  rockYU: berber({ frame: [24, 74, 16], brow: 1.8, open: 4, thick: 5, mouth: 'shout', beard: 5, lip: 6, under: spear, wear: furs(L, D), hat: cap(I, B, Z) }),
  qasimYU: berber({ frame: [21, 74, 11], brow: 1.6, open: 5, thick: 4, nose: 13, beard: 1, lip: 5, under: scimitar, wear: quilt(Z, G), hat: spires(G, W) }),
  wallYU: berber({ frame: [22, 73, 14], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 11, lip: 7, under: shieldB(L, Z), wear: scaled(L), hat: wrap(R) }),
  wattatYU: berber({ frame: [21, 76, 12], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 14, hair: E, beard: 4, lip: 6, under: key, wear: hooded(D, Z), hat: hood(D, E), over: wrinkles }),
  muluyaYU: berber({ frame: [20, 74, 10], brow: 1.8, open: 4, thick: 3, nose: 12, beard: 0, lip: 6, under: bow, wear: robe(A, Z, null), hat: wrap(Z, { tail: true }) }),
  demnaYU: berber({ frame: [23, 75, 14], brow: 0.6, open: 4, thick: 4, mouth: 'frown', nose: 12, hair: Y, beard: 5, lip: 5, under: axeL, wear: hooded(I, Z), hat: cap(L, Y, D) }),
  maghrawaYU: berber({ frame: [19, 73, 9], brow: 1.8, open: 5, thick: 3, nose: 13, beard: 0, lip: 2, under: spear, wear: mail, hat: wrap(C, { cap: S }), over: scarred(33, 53) }),
  nakurYU: berber({ frame: [21, 75, 11], brow: 0.2, open: 4, thick: 3, nose: 14, hair: E, beard: 2, lip: 5, under: spear, wear: sleeve(A, G), hat: wrap(W, { cap: A }) }),
  garsifYU: berber({ frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, nose: 12, beard: 4, lip: 4, under: javelins, wear: quilt(H, Z), hat: wrap(Y) }),
  abbasYU: berber({ frame: [21, 75, 11], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 6, lip: 6, under: scimitar, wear: cloak(Z, G, mail), hat: spires(G, Z) }),
  tlemcenYU: berber({ frame: [23, 73, 15], brow: 1, open: 5, thick: 4, nose: 11, beard: 2, lip: 4, under: spear, wear: hooded(O, C), hat: cap(G, B, L) }),
  // ---- 산지 부족
  yalaYU: berber({ skin: INK.skin, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, nose: 13, hair: Y, beard: 5, lip: 6, under: javelins, wear: furs(O, H), hat: wrap(O, { tail: true }) }),
  merasenYU: berber({ skin: INK.skin, frame: [19, 74, 9], brow: 1, open: 3, thick: 3, nose: 13, hair: Y, beard: 0, lip: 3, under: bow, wear: hooded(O, D), hat: hood(O, Y) }),
  ghomaraYU: berber({ skin: INK.skin, frame: [24, 75, 16], brow: 1.4, open: 4, thick: 5, mouth: 'shout', nose: 12, hair: L, beard: 8, lip: 8, under: axeL, wear: furs(L, O), hat: cap(H, L) }),
  cedarYU: berber({ skin: INK.skin, frame: [20, 73, 10], brow: 1.8, open: 4, thick: 3, nose: 11, hair: H, beard: 1, lip: 4, under: bow, wear: robe(O, L, null), hat: cap(L, H, O) }),
  ghiyataYU: berber({ frame: [23, 76, 14], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: E, beard: 7, lip: 7, under: staff, wear: hooded(C, O), hat: wrap(O), over: wrinkles }),
  mekudYU: berber({ skin: INK.skin, frame: [19, 75, 8], brow: 0.6, open: 5, thick: 3, nose: 13, hair: Y, lip: 2, under: bow, wear: hooded(H, O), hat: hood(H, Y) }),
  // ---- 카스티야
  alfonsoYU: latin({ frame: [21, 75, 12], brow: 1.2, open: 4, thick: 3, nose: 14, beard: 3, lip: 6, under: sword, wear: cloak(K, G, mail), hat: crest(L, A) }),
  alvarYU: latin({ frame: [23, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 13, hair: B, beard: 4, lip: 7, under: both(spear), wear: mail, hat: nasals(S, G) }),
  sanchoYU: latin({ frame: [21, 74, 12], brow: 1, open: 5, thick: 3, nose: 12, hair: Y, beard: 2, lip: 5, under: kite(Y, K), wear: cloak(Y, R, mail), hat: both(mailed(S), (p) => coronet(p, 20, V)) }),
  campYU: latin({ frame: [24, 74, 16], brow: 1.6, open: 4, thick: 5, mouth: 'shout', beard: 6, lip: 7, hair: Y, under: kite(K, C), wear: mail, hat: nasals(I, K) }),
  garciaYU: latin({ skin: INK.skin, frame: [22, 75, 13], brow: 2, open: 3, thick: 4, mouth: 'smile', nose: 14, hair: B, beard: 1, lip: 6, under: sword, wear: scaled(I), hat: mailed(S), over: scarred(58, 54) }),
  towerYU: latin({ skin: INK.skin, frame: [19, 74, 9], brow: 1, open: 4, thick: 3, nose: 13, hair: L, beard: 0, lip: 3, under: crossbow, wear: quilt(K, C), hat: cap(I, L, K) }),
  bridgeYU: latin({ frame: [23, 73, 15], brow: 1.4, open: 5, thick: 4, mouth: 'frown', nose: 12, hair: E, beard: 3, lip: 6, under: spear, wear: both(mail, (p) => p.paint(limb(48, 80, 3, 48, 104, 3), K, { tone: 0.7 }).paint(limb(34, 90, 3, 62, 90, 3), K, { tone: 0.7 })), hat: nasals(G, I) }),
  // ---- 이야기에만 나오는 사람
  tazirtYU: moor({ frame: [21, 73, 11], brow: -0.4, open: 3, thick: 2, mouth: 'smile', nose: 11, under: bowl, wear: collar(robe(INK.sea, null, null)), hat: both(veils(M), (p) => p.paint(limb(32, 27, 1.6, 64, 27, 1.6), E, { tone: 1 })), over: wrinkles }),
  ibnyasinYU: berber({ frame: [19, 75, 8], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 6, lip: 4, under: book, wear: gown(C), hat: wrap(W, { tail: true }) }),
  zaynabYU: person({ skin: INK.tan, frame: [19, 72, 8], brow: 0.6, open: 6, thick: 2, mouth: 'smile', nose: 11, lash: true, under: null, wear: collar(sleeve(R, G), G), hat: both(veils(R), (p) => { p.paint(limb(31, 27, 1.8, 65, 27, 1.8), G, { tone: 1.1 }); for (const x of [36, 48, 60]) p.paint(ellipse(x, 30, 2, 2.6), A, { tone: 1 }); }) }),
  sukkutYU: berber({ skin: INK.skin, frame: [21, 76, 11], brow: 1, open: 3, thick: 4, mouth: 'frown', nose: 14, hair: W, beard: 10, lip: 8, under: scimitar, wear: cloak(A, G, linen(C)), hat: wrap(A, { jewel: Y, high: 1 }), over: wrinkles }),
  qulayiYU: berber({ skin: INK.skin, frame: [22, 74, 12], brow: 0.8, open: 3, thick: 3, nose: 14, hair: E, beard: 7, lip: 5, under: book, wear: gown(B), hat: wrap(C, { high: 0 }), over: wrinkles }),
  abdallahYU: berber({ skin: INK.skin, frame: [20, 72, 10], brow: -0.8, open: 5, thick: 2, nose: 12, hair: B, beard: 0, lip: 3, wear: sleeve(INK.fatimid, G), hat: wrap(INK.fatimid, { cap: G, jewel: R, tail: true }) }),
  aliYU: person({ skin: INK.skin, frame: [18, 73, 7], brow: -0.2, open: 5, thick: 2, nose: 13, hair: B, lip: 1, under: book, wear: robe(W, M, null), hat: wrap(M, { jewel: C }), over: litham(M, { low: 24 }) }),
};
