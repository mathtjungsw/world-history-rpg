import { INK } from './palette.js';
import { banded, bald, both, caftan, cloak, curled, fringe, furs, jar, javelins, knit, lamellae, linen, pearls, ridge, shaggy, shieldB, spangen } from './portraits-belisarius.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { axe, quill } from './portraits-jeanne.js';
import { book, bow, hairs, locks, mail, scarred, spear, sword, wrinkles } from './portraits-saladin.js';

// 클로비스 1세 편의 인물. 어깨까지 기른 왕가의 긴 머리는 킬데리크의 도장 반지에 새긴 얼굴에서, 금벌과 도끼는 투르네의 무덤에서 떠올렸다.
// 네 조각 투구와 비늘 갑옷, 고트 사람의 독수리 걸쇠는 그 무렵의 유물을 따랐고, 나머지 얼굴과 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver, P = INK.byzantium;
const M = INK.merovi, Q = INK.syagrius, T = INK.thoring, N = INK.alaman, U = INK.burgund, K = INK.salian, O = INK.goth;
const pleats = (x, y) => (Math.floor(x + y * 0.22) % 9 === 0 ? -1.2 : 0.15);
const chest = [[8, 104], [12, 84], [32, 73], [64, 73], [84, 84], [88, 104]];

// ---- 옷과 꾸미개

// 날개에 붉은 돌을 채운 금벌
const bee = (p, x, y, s = 1) => {
  for (const d of [-1, 1]) p.paint(curve([[x, y - 1.5 * s], [x + d * 3.4 * s, y + 0.6 * s], [x + d * 3 * s, y + 5.4 * s], [x + d * 0.6 * s, y + 2.4 * s]]), R, { tone: 0.8 });
  p.paint(ellipse(x, y + 1.4 * s, 1.5 * s, 3.8 * s), G, { tone: 1.3 }).paint(ellipse(x, y - 3 * s, 1.6 * s, 1.6 * s), G, { tone: 1.5 });
};
const bees = (inner, spots = [[21, 90], [33, 82], [30, 97], [63, 82], [66, 97], [75, 90]]) => (p, team, skin) => { inner(p, team, skin); for (const [x, y] of spots) bee(p, x, y, 1); };
const woven = (cloth, trim = G) => (p) => {
  p.paint(curve(chest), cloth, { tone: 0.2, detail: pleats });
  p.paint(curve([[31, 74], [48, 89], [65, 74], [71, 78], [48, 97], [25, 78]]), trim, { tone: 0.7, detail: (x, y) => (Math.floor(x * 0.8 + y * 0.8) % 5 === 0 ? -1.2 : 0.2) });
};
const plain = (cloth, rope = L) => (p, team, skin = INK.pale) => {
  p.paint(curve(chest), cloth, { tone: 0.1, detail: pleats });
  p.paint(shape([[43, 74], [53, 74], [51, 91], [45, 91]], { round: 0.2 }), skin, { tone: -0.1 });
  for (const y of [80, 86]) p.line(rope, 1, 43, y, 53, y + 3, 1.2);
};
const apron = (cloth, front = C) => both(plain(cloth), (p) => p.paint(shape([[34, 84], [62, 84], [66, 104], [30, 104]], { round: 0.1 }), front, { tone: 0.5, detail: pleats }));
// 주교와 사제가 어깨에 두르는 흰 띠
const stole = (cloth, band = W, mark = B) => (p) => {
  p.paint(curve(chest), cloth, { tone: 0, detail: pleats }).paint(curve([[26, 78], [48, 92], [70, 78], [74, 84], [52, 98], [52, 104], [44, 104], [44, 98], [22, 84]]), band, { tone: 0.6 });
  for (const [x, y] of [[31, 86], [48, 99], [65, 86]]) p.paint(limb(x, y - 3, 0.9, x, y + 3, 0.9), mark, { tone: 0.8 }).paint(limb(x - 3, y, 0.9, x + 3, y, 0.9), mark, { tone: 0.8 });
};
const scales = (metal, trim) => (p) => {
  p.paint(curve(chest), metal, { tone: 0.2, detail: (x, y) => (Math.hypot(((x + (Math.floor(y / 5) % 2) * 3) % 6) - 3, (y % 5) - 1) < 1.9 ? 0.8 : -0.8) });
  p.paint(curve([[33, 74], [48, 87], [63, 74], [68, 78], [48, 94], [28, 78]]), trim, { tone: 0.7 });
};
// 고트 사람의 독수리 걸쇠
const eagle = (inner, gem = R) => (p, team, skin) => {
  inner(p, team, skin);
  for (const [x, t] of [[27, 1], [69, -1]]) p.paint(curve([[x - 6 * t, 78], [x, 74], [x + 6 * t, 80], [x + 3 * t, 92], [x, 97], [x - 4 * t, 90]]), G, { tone: 1 }).paint(ellipse(x, 84, 2.4, 3), gem, { tone: 1 }).dot(A, 4, x - 2 * t, 77, 1, 1);
};
const armlet = (p) => { p.paint(limb(74, 98, 5, 90, 84, 5), INK.pale, { tone: 0.3 }).paint(limb(79, 87, 2.4, 87, 96, 2.4), G, { tone: 1.3 }).dot(W, 4, 82, 90, 2, 2); };

// ---- 머리

// 어깨 아래까지 늘어뜨린 왕가의 긴 머리
const royal = (hair) => (p) => {
  for (const s of [-1, 1]) p.paint(curve([[48 + s * 20, 24], [48 + s * 29, 40], [48 + s * 31, 64], [48 + s * 27, 88], [48 + s * 18, 90], [48 + s * 21, 66], [48 + s * 19, 42]]), hair, { tone: s < 0 ? 0.5 : 0.1, detail: strands });
  p.paint(curve([[23, 44], [21, 24], [32, 9], [48, 4], [64, 9], [75, 24], [73, 44], [67, 28], [49, 17], [30, 29]]), hair, { tone: 0.6, detail: strands }).line(hair, 0, 48, 5, 49, 18, 1.4);
};
const circlet = (gem = R, metal = G) => (p) => { p.paint(limb(25, 29, 2.2, 71, 29, 2.2), metal, { tone: 1 }); for (const [x, r] of [[36, 1.8], [48, 3], [60, 1.8]]) p.paint(ellipse(x, 28.4, r, r + 0.4), gem, { tone: 1.2 }); };
const crown = (hair, gem = R) => (p) => {
  royal(hair)(p);
  p.paint(shape([[23, 31], [22, 16], [32, 22], [38, 11], [48, 20], [58, 11], [64, 22], [74, 16], [73, 31], [48, 27]], { round: 0.1 }), G, { tone: 0.9 });
  for (const x of [31, 48, 65]) p.paint(ellipse(x, 25.4, 2.6, 2.8), gem, { tone: 1.1 });
};
// 뒤를 짧게 치고 앞으로 빗어 내린 프랑크 전사의 머리
const forward = (hair, band = null) => (p) => {
  p.paint(curve([[24, 34], [25, 18], [36, 8], [54, 6], [68, 13], [74, 28], [71, 38], [65, 31], [50, 33], [38, 30], [29, 33]]), hair, { tone: 0.6, detail: (x, y) => (Math.floor(x * 0.9 + y * 0.2) % 4 === 0 ? -1.1 : 0.3) });
  if (band) p.paint(limb(25, 25, 2, 73, 24, 2), band, { tone: 0.9 });
};
const knotted = (hair, tie) => (p) => {
  hairs(hair)(p);
  p.paint(ellipse(72, 18, 11, 9, 24), hair, { tone: 0.6, detail: strands }).paint(curve([[76, 10], [88, 5], [94, 13], [90, 24], [84, 17], [76, 20]]), hair, { tone: 0.3, detail: strands }).paint(limb(66, 11, 2, 64, 23, 2), tie, { tone: 1 });
};
const veil = (cloth, hair, trim = null) => (p) => {
  if (hair) p.paint(curve([[27, 40], [30, 24], [48, 19], [66, 24], [69, 40], [58, 29], [48, 26], [38, 29]]), hair, { tone: 0.4, detail: strands });
  p.paint(curve([[20, 60], [18, 30], [28, 10], [48, 4], [68, 10], [78, 30], [76, 60], [80, 82], [70, 80], [72, 44], [66, 28], [48, 21], [30, 28], [24, 44], [26, 80], [16, 82]]), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(x + y * 0.4) % 8 === 0 ? -1.1 : 0.2) });
  if (trim) p.paint(limb(29, 27, 1.6, 48, 20, 1.6), trim, { tone: 1 }).paint(limb(48, 20, 1.6, 67, 27, 1.6), trim, { tone: 1 });
};
const braids = (hair, tie = R) => (p) => {
  p.paint(curve([[24, 44], [20, 26], [32, 9], [48, 5], [64, 9], [76, 26], [72, 44], [66, 32], [49, 22], [30, 32]]), hair, { tone: 0.5, detail: strands }).line(hair, 0, 48, 6, 49, 22, 1.4);
  for (const x of [21, 75]) { for (let k = 0; k < 7; k += 1) p.paint(ellipse(x + (x < 48 ? -k : k) * 0.3, 42 + k * 7, 5 - k * 0.25, 4.6), hair, { tone: k % 2 ? 0.2 : 0.7, detail: strands }); p.paint(limb(x - 4, 90, 1.8, x + 4, 90, 1.8), tie, { tone: 0.8 }); }
};
// 정수리를 민 성직자
const tonsure = (hair) => (p) => p.paint(curve([[23, 46], [22, 30], [29, 24], [34, 30], [48, 26], [62, 30], [67, 24], [74, 30], [73, 46], [67, 38], [48, 32], [29, 38]]), hair, { tone: 0.5, detail: strands });
const straw = (cloth) => (p) => p.paint(curve([[28, 26], [32, 11], [48, 6], [64, 11], [68, 26], [48, 23]]), cloth, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1 : 0.2) }).paint(ellipse(48, 27, 34, 6.4), cloth, { tone: 0.8, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0.2) }).paint(limb(29, 22, 1.8, 67, 22, 1.8), L, { tone: 0.6 });

// ---- 손에 든 것

// 던지는 도끼. 날이 위로 들렸다.
const francisca = (p) => p.paint(limb(78, 104, 2.4, 84, 52, 2.2), L, { tone: 0.9 }).paint(curve([[80, 49], [87, 47], [95, 36], [99, 44], [99, 58], [95, 66], [91, 57], [82, 57]]), S, { tone: 0.9 }).line(S, 4, 97.4, 40, 98, 62, 1.2);
const halves = (p) => { for (const [x, y, t] of [[78, 78, 1], [89, 76, -1]]) p.paint(ellipse(x, y, 7, 7), G, { tone: 1.1, clip: (u) => (t > 0 ? u < x + 1.6 : u > x - 1.6) }).dot(G, 0, x - t * 2, y - 2, 2, 4); };
const oar = (p) => p.paint(limb(76, 104, 2, 88, 22, 2), L, { tone: 0.9 }).paint(curve([[84, 28], [86, 6], [92, -2], [97, 7], [94, 29]]), D, { tone: 0.6, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.7 : 0.2) });
const crozier = (p) => p.paint(limb(82, 104, 2, 84, 34, 2), L, { tone: 0.9 }).paint(curve([[82, 36], [80, 20], [87, 10], [96, 16], [95, 28], [89, 29], [91, 22], [88, 17], [85, 23], [87, 36]]), G, { tone: 1 });
const stick = (p) => p.paint(limb(80, 104, 2.2, 86, 44, 2), L, { tone: 0.8 }).paint(ellipse(86, 42, 3.4, 3), L, { tone: 1.1 });
const harp = (p) => { p.paint(curve([[72, 102], [70, 70], [74, 58], [82, 63], [93, 64], [96, 72], [84, 72], [77, 70], [78, 100]]), L, { tone: 0.9 }).paint(limb(78, 100, 2, 94, 70, 1.8), L, { tone: 0.5 }); for (let k = 0; k < 5; k += 1) p.line(C, 4, 80 + k * 3, 71, 79.4 + k * 2.4, 97 - k * 4.6, 0.7); };
const standard = (p) => { p.paint(limb(88, 104, 1.8, 88, 0, 1.6), L, { tone: 0.7 }).paint(flat4(68, 14, 24, 24), R, { tone: 0.1, detail: (x, y) => (Math.hypot(x - 76, y - 22) < 2 || Math.hypot(x - 85, y - 31) < 1.8 ? -3 : pleats(x, y)) }).paint(limb(66, 13, 1.6, 95, 13, 1.6), G, { tone: 1 }); };
const flat4 = (x, y, w, h) => shape([[x, y], [x + w, y], [x + w, y + h - 3], [x + w * 0.7, y + h], [x + w * 0.4, y + h - 3], [x, y + h - 1]], { round: 0 });
const loafs = (p) => { for (const [x, y] of [[76, 92], [88, 90], [82, 82]]) p.paint(ellipse(x, y, 7.4, 5), INK.adobe, { tone: 0.7 }).line(INK.adobe, 0, x - 3, y - 1, x + 3, y - 2, 1); };
const vase = (p) => p.paint(curve([[74, 102], [69, 88], [73, 76], [79, 71], [78, 64], [90, 64], [89, 71], [95, 76], [98, 88], [93, 102]]), G, { tone: 0.8 }).paint(limb(76, 64, 1.8, 92, 64, 1.8), G, { tone: 1.4 }).line(B, 0, 80, 70, 86, 80, 1.2).line(B, 0, 86, 80, 80, 88, 1.2).line(B, 0, 86, 80, 95, 84, 1);

const frank = (more) => person({ skin: INK.pale, frame: [21, 74, 12], hair: L, ...more });
const roman = (more) => person({ frame: [20, 74, 11], hair: B, ...more });
const lady = (more) => person({ skin: INK.pale, frame: [19, 72, 8], lash: true, thick: 2, nose: 10, mouth: 'smile', ...more });

export const CLOVIS = {
  // ---- 프랑크
  clovis: frank({ frame: [21, 75, 12], brow: 1.4, open: 4, thick: 4, nose: 13, beard: 1, lip: 6, hair: L, under: francisca, wear: bees(cloak(M, G, woven(C, G))), hat: both(royal(L), circlet(R)) }),
  aurelianCL: roman({ frame: [19, 75, 8], brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 14, hair: B, wear: cloak(Q, null, linen(C)), hat: fringe(B), over: quill }),
  theudericCL: frank({ frame: [20, 72, 11], brow: 0.6, open: 5, thick: 3, nose: 12, hair: Y, under: sword, wear: bees(scales(S, M), [[24, 88], [72, 88]]), hat: both(royal(Y), circlet(A, E)) }),
  chlodericCL: frank({ frame: [20, 75, 10], brow: 1.6, open: 3, thick: 3, mouth: 'frown', nose: 14, beard: 2, lip: 4, hair: B, under: spear, wear: furs(INK.odoacer, H), hat: both(royal(B), circlet(V, E)) }),
  sigivaldCL: frank({ frame: [22, 74, 14], brow: 1, open: 4, thick: 4, nose: 12, beard: 6, lip: 7, hair: Y, under: spear, wear: lamellae(I, M), hat: spangen({ metal: S, band: G, plume: M }) }),
  florusCL: roman({ skin: INK.tan, frame: [21, 76, 13], brow: 1, open: 4, thick: 4, nose: 15, hair: E, under: standard, wear: lamellae(I, R), hat: ridge({ metal: I, trim: G }), over: wrinkles }),
  wakoCL: frank({ frame: [24, 74, 16], brow: 0.4, open: 4, thick: 5, mouth: 'frown', nose: 13, beard: 8, lip: 9, hair: B, under: francisca, wear: apron(I, L), hat: forward(B), over: scarred(33, 54) }),
  leudoCL: frank({ skin: INK.tan, frame: [21, 75, 13], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 3, lip: 6, hair: D, under: oar, wear: plain(A), hat: knit(M, D) }),
  radoCL: frank({ frame: [19, 74, 8], brow: 0.4, open: 3, thick: 3, nose: 13, beard: 1, lip: 3, hair: H, under: bow, wear: furs(V, L), hat: shaggy(L, H) }),
  aldaCL: lady({ skin: INK.skin, frame: [20, 72, 10], brow: 0.2, open: 6, hair: Y, wear: apron(T), hat: braids(Y, V), over: vase }),
  // ---- 시아그리우스군과 베르됭
  syagriusCL: roman({ frame: [20, 76, 10], brow: 0.8, open: 4, thick: 3, nose: 15, hair: L, under: sword, wear: cloak(R, G, lamellae(G)), hat: both(fringe(L), (p) => p.paint(limb(25, 30, 1.8, 71, 30, 1.8), P, { tone: 1 })), over: wrinkles }),
  romanCL: roman({ skin: INK.tan, frame: [23, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 14, beard: 0, under: shieldB(Q, R), wear: lamellae(I, Q), hat: ridge({ metal: I, crest: R }) }),
  wallCL: roman({ frame: [20, 74, 10], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 14, beard: 3, lip: 4, under: bow, wear: cloak(Q, null, linen(H)), hat: ridge({ metal: S, trim: Q }) }),
  gateCL: roman({ frame: [24, 73, 17], brow: 2, open: 5, thick: 5, mouth: 'shout', beard: 6, lip: 7, hair: L, under: spear, wear: plain(Q), hat: banded(L, R) }),
  // ---- 튀링겐
  thoringCL: frank({ frame: [23, 77, 14], brow: 1.2, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 11, lip: 9, hair: E, under: sword, wear: furs(T, H), hat: crown(E, V), over: wrinkles }),
  forestCL: frank({ frame: [22, 73, 14], brow: 2, open: 4, thick: 5, mouth: 'shout', nose: 12, beard: 8, lip: 6, hair: Y, under: javelins, wear: furs(T, L), hat: shaggy(L, Y) }),
  // ---- 알라만
  alamankingCL: frank({ frame: [24, 76, 16], brow: 2.2, open: 4, thick: 5, mouth: 'frown', nose: 14, beard: 9, lip: 10, hair: Y, under: axe, wear: cloak(N, G, scales(G, L)), hat: both(knotted(Y, G), circlet(N)), over: scarred(60, 52) }),
  wedgeCL: frank({ frame: [23, 73, 16], brow: 2.6, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 2, lip: 8, hair: Y, under: shieldB(N, B), wear: plain(N), hat: knotted(Y, B) }),
  dukeCL: frank({ frame: [21, 75, 12], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 4, lip: 5, hair: D, under: sword, wear: scales(S, N), hat: spangen({ metal: G, band: I, plume: N }) }),
  // ---- 부르군트
  godegiselCL: frank({ frame: [20, 74, 10], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 2, lip: 4, hair: Y, under: spear, wear: cloak(A, null, woven(U)), hat: both(royal(Y), circlet(U, E)) }),
  gundobadCL: frank({ frame: [22, 77, 13], brow: 1, open: 4, thick: 4, nose: 15, beard: 10, lip: 8, hair: Y, under: sword, wear: cloak(U, G, lamellae(S)), hat: crown(Y, A), over: wrinkles }),
  burgguardCL: frank({ frame: [23, 73, 15], brow: 1.8, open: 5, thick: 4, mouth: 'shout', beard: 5, lip: 6, hair: L, under: shieldB(U, W), wear: lamellae(I, U), hat: spangen({ metal: S, band: U }) }),
  // ---- 서고트
  alaricCL: frank({ frame: [20, 75, 10], brow: -0.4, open: 4, thick: 3, mouth: 'frown', nose: 13, beard: 3, lip: 5, hair: B, under: sword, wear: eagle(cloak(O, G, woven(C, O))), hat: both(fringe(B), circlet(A)) }),
  apollinarisCL: roman({ frame: [20, 74, 10], brow: 0.4, open: 5, thick: 3, nose: 14, hair: B, beard: 2, lip: 3, under: spear, wear: cloak(W, R, lamellae(S)), hat: curled(B) }),
  lancesCL: frank({ frame: [21, 72, 12], brow: 2.4, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 1, lip: 4, hair: D, under: spear, wear: eagle(mail), hat: spangen({ metal: I, band: O, nasal: true }) }),
  castleCL: frank({ frame: [23, 76, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 9, lip: 8, hair: H, under: shieldB(O, G), wear: eagle(furs(O, L)), hat: spangen({ metal: G, band: I, cheeks: false }), over: wrinkles }),
  breachCL: frank({ frame: [23, 73, 16], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 5, lip: 7, hair: Y, under: javelins, wear: eagle(lamellae(L, O)), hat: banded(Y, O) }),
  // ---- 캉브레
  ragnacharCL: frank({ frame: [24, 75, 17], brow: 0.8, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 6, lip: 9, hair: D, under: axe, wear: cloak(K, G, furs(K, H)), hat: crown(D, K) }),
  richarCL: frank({ frame: [21, 74, 12], brow: 2, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 2, lip: 6, hair: D, under: sword, wear: scales(I, K), hat: both(royal(D), circlet(K, E)) }),
  farroCL: frank({ frame: [21, 73, 13], brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 13, lip: 4, hair: B, wear: caftan(K, G), hat: forward(B, G), over: armlet }),
  // ---- 이야기 인물
  childericCL: frank({ frame: [22, 76, 13], brow: 0.4, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 5, lip: 8, hair: Y, wear: bees(cloak(P, G, woven(C))), hat: both(royal(Y), circlet(R)), over: halves }),
  basinaCL: lady({ frame: [20, 73, 9], brow: 0.8, open: 5, hair: D, wear: woven(T, G), hat: both(braids(D, T), circlet(V)) }),
  remigiusCL: roman({ frame: [20, 77, 9], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 15, beard: 9, lip: 5, hair: W, wear: stole(P), hat: tonsure(W), over: both(wrinkles, crozier) }),
  vaseCL: frank({ frame: [23, 73, 15], brow: 2.4, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 1, lip: 7, hair: Y, under: francisca, wear: furs(M, L), hat: forward(Y, B), over: scarred(34, 50) }),
  genovefaCL: lady({ frame: [20, 74, 9], brow: 1, open: 4, hair: E, wear: apron(A, W), hat: veil(W, E), over: both(wrinkles, loafs) }),
  euspiciusCL: roman({ frame: [18, 77, 8], brow: -1.2, open: 4, thick: 2, mouth: 'smile', nose: 14, beard: 11, lip: 4, hair: W, wear: stole(L, C, R), hat: both(bald(W), tonsure(W)), over: both(wrinkles, stick) }),
  clotildeCL: lady({ frame: [19, 73, 8], brow: 0.2, open: 6, hair: L, wear: woven(U, G), hat: veil(W, L, G) }),
  aridiusCL: roman({ frame: [19, 75, 9], brow: -0.8, open: 4, thick: 2, mouth: 'smile', nose: 15, beard: 3, lip: 3, hair: E, wear: cloak(U, null, linen(W)), hat: curled(E), over: book }),
  harpCL: roman({ skin: INK.pale, frame: [18, 74, 8], brow: -1, open: 4, thick: 2, nose: 13, hair: D, wear: woven(O, W), hat: hairs(D), over: harp }),
  chararicCL: frank({ frame: [21, 77, 11], brow: -0.6, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 8, lip: 6, hair: E, wear: furs(INK.water, H), hat: both(royal(E), circlet(D, E)), over: both(wrinkles, stick) }),
};
