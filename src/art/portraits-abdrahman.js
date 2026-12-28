import { INK } from './palette.js';
import { banded, banner, bald, both, cloak, desert, fringe, furs, jar, javelins, linen, purse, roll, shaggy, shieldB } from './portraits-belisarius.js';
import { quill } from './portraits-jeanne.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { book, bow, gown, hairs, mail, mailed, quilt, scaled, scarred, scimitar, sleeve, spear, spires, sword, veils, winds, wrinkles } from './portraits-saladin.js';
import { axeL, berber, cap, collar, crest, herbs, hideShield, hood, hooded, latin, moor, plaits, robe, scroll } from './portraits-yusuf.js';

// 압드 알라흐만 1세 편의 인물. 이마에 내려온 두 갈래 머리는 『아흐바르 마즈무아』, 흰옷과 흰 터번은 마카리, 꼬는 콧수염은 도지에 나온다.
// 바지만 입고 싸운 아심, 앞을 못 보는 척한 아불 아스와드도 옛 책을 따랐다. 나머지 얼굴과 옷, 손에 든 것은 게임용 각색이다.

const G = INK.bronze, S = INK.steel, I = INK.iron, L = INK.leather, R = INK.rome, C = INK.cream, W = INK.snow, V = INK.leaf, A = INK.water, H = INK.hide, B = INK.black, D = INK.sand, Y = INK.ginger, E = INK.silver;
const M = INK.umayyad, F = INK.fihr, Z = INK.yaman, K = INK.abbasid, N = INK.ansar, X = INK.vascon;
const arab = (more) => person({ skin: INK.skin, frame: [21, 75, 11], hair: B, ...more });

// ---- 얼굴과 머리

// 이마 양쪽으로 내려온 두 갈래 머리
const locksDK = (ink) => (p) => { for (const s of [-1, 1]) { p.paint(curve([[48 + s * 13, 34], [48 + s * 20, 33], [48 + s * 23.6, 41], [48 + s * 25, 52], [48 + s * 21.6, 63], [48 + s * 20, 52], [48 + s * 18, 42]]), ink, { tone: s < 0 ? 0.9 : 0.4, detail: strands }); p.paint(ellipse(48 + s * 21, 63.4, 2.2, 2.6), ink, { tone: 0.7 }); } };
// 끝을 말아 올린 콧수염
const curlLip = (ink) => (p) => { for (const s of [-1, 1]) p.paint(curve([[48, 58.6], [48 + s * 7, 58], [48 + s * 14, 60.6], [48 + s * 18, 56], [48 + s * 19.6, 57.4], [48 + s * 15, 64], [48 + s * 6, 62.4]]), ink, { tone: s < 0 ? 0.8 : 0.4 }); };
const wrap = (cloth, more) => winds(cloth, more);
// 두 겹으로 감고 어깨로 늘어뜨린 줄무늬 두건
const striped = (cloth, line) => (p) => {
  const lines = (x, y) => (Math.floor(x * 0.4 + y * 0.9 + 60) % 8 < 2 ? 1.6 : -0.1);
  p.paint(curve([[20, 30], [16, 48], [14, 72], [24, 80], [30, 62], [27, 40]]), cloth, { tone: 0.3, detail: lines }).paint(curve([[76, 30], [80, 48], [82, 72], [72, 80], [67, 62], [69, 40]]), cloth, { tone: 0, detail: lines });
  p.paint(curve([[20, 34], [20, 18], [32, 6], [50, 1], [66, 6], [76, 18], [76, 34], [62, 27], [48, 25], [34, 27]]), cloth, { tone: 0.5, detail: lines });
  p.paint(limb(22, 28, 2.6, 48, 22, 2.8), line, { tone: 1 }).paint(limb(48, 22, 2.8, 74, 28, 2.6), line, { tone: 0.7 });
};
const beret = (cloth, hair, feather = null) => (p) => { hairs(hair)(p); if (feather) p.paint(curve([[66, 14], [80, -2], [90, -6], [86, 6], [74, 18]]), feather, { tone: 0.9, detail: strands }); p.paint(curve([[14, 24], [16, 12], [34, 4], [60, 4], [80, 12], [83, 22], [70, 27], [48, 23], [28, 27]]), cloth, { tone: 0.5, detail: (x, y) => (Math.floor(x * 0.7 - y * 0.5 + 60) % 5 === 0 ? -0.9 : 0.2) }).paint(ellipse(48, 4, 3, 2), cloth, { tone: 0.9 }); };
const burnt = (p) => p.paint(ellipse(48, 52, 4, 3), INK.dawn, { tone: 0.6, edge: false });
const poorChest = (skin) => (p) => { p.paint(curve([[8, 104], [13, 85], [33, 74], [63, 74], [83, 85], [88, 104]]), skin, { tone: 0.3 }).line(skin, 1, 48, 84, 48, 104, 1).line(skin, 1, 26, 95, 44, 97, 1).line(skin, 1, 70, 95, 52, 97, 1); p.paint(limb(18, 88, 2, 74, 104, 2), L, { tone: 0.8 }); };

// ---- 손에 든 것

// 창에 맨 터번. 속에 바랜 천이 하나 보인다.
const turbanLance = (cloth = V) => (p) => {
  p.paint(limb(85, 0, 1.8, 81, 104, 1.8), L, { tone: 0.7 }).paint(shape([[85, -10], [89, -1], [85, 5], [81, -1]], { round: 0.6 }), S, { tone: 0.9 });
  p.paint(curve([[84, 18], [98, 20], [104, 34], [100, 50], [94, 42], [84, 36]]), cloth, { tone: 0.3, detail: strands }).paint(curve([[76, 12], [92, 10], [94, 22], [90, 32], [77, 32], [74, 22]]), cloth, { tone: 0.8, detail: (x, y) => (Math.floor(y + x * 0.3) % 5 === 0 ? -1.2 : 0.2) });
  p.paint(limb(76, 31, 1.4, 92, 30, 1.4), I, { tone: 1 });
};
const mule = (p) => {
  p.paint(curve([[70, 104], [72, 84], [79, 70], [88, 62], [99, 66], [104, 80], [102, 104]]), E, { tone: 0.8 }).paint(curve([[74, 72], [68, 82], [62, 90], [67, 96], [78, 92], [86, 78]]), E, { tone: 1 });
  for (const [x, t] of [[84, 0.6], [92, 0.2]]) p.paint(curve([[x - 3, 66], [x - 5, 50], [x, 42], [x + 4, 52], [x + 3, 66]]), E, { tone: t }).paint(limb(x, 62, 1, x - 0.4, 50, 0.8), INK.dawn, { tone: 0 });
  p.dot(B, 0, 77, 76, 3, 3).paint(ellipse(66, 92, 4.4, 3.2), H, { tone: 0.2 }).paint(limb(70, 84, 1.2, 86, 94, 1.2), L, { tone: 0.9 });
};
const falcon = (p) => {
  p.paint(limb(70, 104, 5, 84, 88, 4.4), L, { tone: 0.8 }).paint(curve([[80, 88], [76, 72], [78, 58], [86, 52], [94, 58], [96, 74], [90, 90]]), H, { tone: 0.8, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 3) % 5 === 0 ? 1.3 : 0) });
  p.paint(curve([[90, 62], [98, 76], [98, 96], [92, 90], [88, 74]]), I, { tone: 0.6, detail: strands }).paint(ellipse(85, 53, 7, 6.6), I, { tone: 0.6 }).paint(shape([[78, 52], [73, 56], [79, 57]], { round: 0.3 }), G, { tone: 1 }).dot(C, 4, 82, 50, 4, 3).dot(B, 0, 82, 50, 2, 3).line(G, 3, 82, 88, 84, 94, 1.6).line(G, 3, 88, 88, 88, 94, 1.6);
};
const pome = (n = 1) => (p) => { for (let k = 0; k < n; k += 1) { const x = 84 - k * 10, y = 86 - (k % 2) * 12; p.paint(ellipse(x, y, 9, 9), R, { tone: 0.8 }).paint(shape([[x - 4, y - 8], [x - 5, y - 14], [x, y - 11], [x + 5, y - 14], [x + 4, y - 8]], { round: 0.1 }), G, { tone: 0.8 }); if (!k) for (const [a, b] of [[-3, 1], [1, -1], [3, 3], [0, 5]]) p.paint(ellipse(x + a, y + b, 1.4, 1.6), INK.dawn, { tone: 1.6 }); } };
const spoon = (p) => p.paint(limb(80, 104, 1.8, 86, 66, 1.8), L, { tone: 0.9 }).paint(ellipse(87, 58, 6.6, 9), L, { tone: 0.9 }).paint(ellipse(87, 58, 4.2, 6.4), D, { tone: 0.2 });
const cup = (p) => p.paint(curve([[74, 76], [96, 76], [93, 90], [87, 94], [87, 100], [94, 103], [76, 103], [83, 100], [83, 94], [77, 90]]), G, { tone: 0.8 }).paint(ellipse(85, 76, 11, 3.4), R, { tone: 0.3 });
const stone = (p) => { p.paint(curve([[68, 92], [70, 76], [82, 70], [96, 76], [100, 90], [90, 102], [74, 102]]), INK.stone, { tone: 0.7 }); for (const y of [80, 86, 92]) p.line(B, 0, 75, y, 93, y - 1.4, 1.2); };
const tubeDK = (p) => p.paint(limb(76, 100, 6, 90, 58, 6), G, { tone: 0.5 }).paint(limb(75, 103, 6.6, 77, 97, 6.6), G, { tone: 1 }).paint(limb(89, 61, 6.6, 91, 55, 6.6), R, { tone: 0.9 });
const cheese = (p) => p.paint(ellipse(84, 90, 16, 7), D, { tone: 0.4 }).paint(curve([[68, 80], [100, 80], [100, 90], [84, 97], [68, 90]]), D, { tone: 0.7 }).paint(ellipse(84, 80, 16, 6.4), C, { tone: 1 }).paint(shape([[84, 80], [100, 76], [101, 84]], { round: 0.1 }), L, { tone: 0.4 });

export const ABDRAHMAN = {
  // ---- 코르도바의 우마이야
  abdrahman: arab({ frame: [20, 73, 9], brow: 0.8, open: 5, thick: 3, nose: 14, hair: L, beard: 2, lip: 0, under: both(turbanLance(V), bow), wear: robe(W, G, null), hat: wrap(W, { tail: true, high: 1 }), over: both(locksDK(L), curlLip(L)) }),
  badrDK: arab({ skin: INK.pale, frame: [22, 74, 13], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 11, hair: Y, beard: 1, lip: 3, under: sword, wear: quilt(A, L), hat: cap(L, Y, C) }),
  ubaydDK: arab({ frame: [23, 75, 14], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 13, hair: E, beard: 6, lip: 7, under: banner(W), wear: scaled(S), hat: wrap(V, { cap: G }), over: wrinkles }),
  khalidDK: arab({ frame: [19, 74, 8], brow: -0.2, open: 4, thick: 3, nose: 13, hair: E, beard: 4, lip: 4, under: quill, wear: sleeve(INK.sea, C), hat: wrap(W, { cap: INK.sea }), over: scroll }),
  tammamDK: arab({ frame: [21, 73, 11], brow: 0, open: 6, thick: 2, mouth: 'smile', nose: 12, beard: 1, lip: 2, under: purse, wear: cloak(Y, G, linen(C)), hat: wrap(Y, { jewel: A }) }),
  asimDK: arab({ skin: INK.tan, frame: [23, 74, 14], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 0, lip: 5, under: scimitar, wear: poorChest(INK.tan), hat: banded(B, R), over: scarred(33, 54) }),
  habibDK: arab({ frame: [20, 73, 10], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 13, hair: L, beard: 3, lip: 4, under: spear, wear: cloak(R, G, mail), hat: spires(G, W) }),
  nuaymDK: arab({ frame: [22, 75, 13], brow: 1.2, open: 3, thick: 4, nose: 12, beard: 5, lip: 5, under: shieldB(M, R), wear: mail, hat: wrap(R, { cap: S, tail: true }) }),
  shajraDK: berber({ frame: [20, 74, 10], brow: 1.4, open: 4, thick: 3, nose: 14, beard: 0, lip: 4, under: javelins, wear: hooded(D, V), hat: hood(D, B) }),
  sabbahDK: arab({ skin: INK.tan, frame: [23, 76, 14], brow: 2, open: 3, thick: 5, mouth: 'smile', nose: 15, hair: E, beard: 7, lip: 7, under: scimitar, wear: cloak(Z, G, scaled(L)), hat: striped(Z, G), over: wrinkles }),
  marwaniDK: arab({ frame: [21, 76, 11], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 14, hair: W, beard: 5, lip: 6, under: sword, wear: robe(M, R, null), hat: wrap(M, { cap: R, jewel: V, high: 1 }), over: both(wrinkles, scarred(60, 52)) }),
  baziDK: moor({ frame: [24, 74, 15], brow: 1, open: 4, thick: 4, nose: 11, beard: 0, lip: 2, under: hideShield(W), wear: scaled(I), hat: spires(S, B) }),
  aysunDK: arab({ frame: [18, 72, 8], brow: 1.8, open: 6, thick: 3, mouth: 'frown', nose: 12, lip: 2, under: spear, wear: quilt(N, C), hat: fringe(B, N) }),
  qaqaaDK: arab({ skin: INK.tan, frame: [21, 74, 12], brow: 0.2, open: 4, thick: 3, mouth: 'shout', nose: 13, beard: 2, lip: 4, under: book, wear: sleeve(L, C), hat: desert(C, R) }),
  wadiDK: arab({ skin: INK.tan, frame: [22, 73, 13], brow: -0.8, open: 4, thick: 3, mouth: 'smile', nose: 10, hair: E, beard: 0, lip: 5, under: mule, wear: robe(H, null, D), hat: roll(D, E), over: wrinkles }),
  yunusDK: berber({ frame: [18, 73, 7], brow: 0.6, open: 5, thick: 3, nose: 15, hair: L, beard: 0, lip: 1, under: falcon, wear: robe(V, L, null), hat: cap(V, L, D) }),
  lubnaDK: person({ skin: INK.tan, frame: [20, 72, 10], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 10, lash: true, under: herbs, wear: collar(robe(Y, null, null)), hat: both(veils(C), (p) => p.paint(limb(30, 27, 1.8, 66, 27, 1.8), V, { tone: 1 })) }),
  // ---- 피흐르와 카이스
  yusufFihrDK: arab({ frame: [22, 75, 12], brow: -0.8, open: 3, thick: 3, nose: 14, hair: W, beard: 8, lip: 6, under: null, wear: cloak(F, G, linen(W)), hat: wrap(F, { cap: G, jewel: A, high: 1 }), over: wrinkles }),
  jawshanDK: arab({ frame: [20, 73, 10], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 12, lip: 3, under: spear, wear: mail, hat: spires(S, F) }),
  ubaydQaysDK: arab({ frame: [23, 75, 14], brow: 1.4, open: 4, thick: 5, nose: 13, beard: 5, lip: 6, under: shieldB(F, C), wear: scaled(I), hat: wrap(B, { cap: S, jewel: R }) }),
  ibnUrwaDK: arab({ frame: [21, 74, 11], brow: 0.6, open: 4, thick: 4, mouth: 'frown', nose: 14, hair: B, beard: 4, lip: 4, under: scimitar, wear: quilt(F, G), hat: wrap(C, { cap: F, tail: true }), over: (p) => { for (const x of [35, 61]) p.line(INK.skin, 1, x - 5, 53, x + 5, 54, 1.2); } }),
  haywaDK: arab({ skin: INK.tan, frame: [22, 74, 13], brow: 1.2, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 6, lip: 3, under: axeL, wear: hooded(L, F), hat: cap(F, B, G) }),
  umariDK: arab({ frame: [18, 76, 7], brow: 0.4, open: 3, thick: 2, mouth: 'frown', nose: 16, hair: E, beard: 3, lip: 5, under: sword, wear: gown(V), hat: wrap(W), over: wrinkles }),
  aswadDK: arab({ frame: [19, 74, 9], brow: 1, open: 6, thick: 3, nose: 13, hair: B, beard: 4, lip: 4, under: both(spear, spoon), wear: cloak(F, S, mail), hat: hairs(B), over: scarred(34, 53) }),
  rightWingDK: arab({ frame: [22, 74, 12], brow: -0.4, open: 3, thick: 4, nose: 12, beard: 2, lip: 6, under: sword, wear: scaled(L), hat: mailed(S) }),
  // ---- 아바스 편
  alaDK: arab({ frame: [21, 75, 11], brow: 1.2, open: 4, thick: 4, nose: 14, beard: 5, lip: 4, under: both(banner(K), tubeDK), wear: cloak(K, E, scaled(I)), hat: wrap(K, { jewel: E, high: 1 }) }),
  wasitDK: arab({ skin: INK.tan, frame: [23, 74, 15], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 3, lip: 6, under: scimitar, wear: quilt(K, R), hat: spires(I, K) }),
  // ---- 예멘 사람들
  matariDK: arab({ skin: INK.tan, frame: [24, 74, 15], brow: 0.2, open: 3, thick: 4, mouth: 'smile', nose: 12, beard: 7, lip: 6, under: cup, wear: quilt(Z, C), hat: striped(Z, C), over: burnt }),
  salimDK: arab({ skin: INK.tan, frame: [20, 74, 10], brow: -0.8, open: 5, thick: 3, mouth: 'frown', nose: 13, beard: 1, lip: 4, under: spear, wear: robe(Z, D, null), hat: cap(D, B, Z) }),
  hayatDK: arab({ skin: INK.umber, frame: [22, 75, 12], brow: 1.4, open: 4, thick: 4, nose: 13, hair: E, beard: 6, lip: 5, under: scimitar, wear: cloak(Z, E, mail), hat: striped(B, Z), over: wrinkles }),
  ghafirDK: arab({ skin: INK.tan, frame: [21, 73, 11], brow: 1.8, open: 6, thick: 4, mouth: 'shout', nose: 12, beard: 2, lip: 5, under: javelins, wear: scaled(L), hat: striped(D, Z) }),
  // ---- 사라고사
  husaynDK: arab({ frame: [22, 76, 12], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 15, hair: E, beard: 9, lip: 7, under: sword, wear: cloak(N, G, linen(C)), hat: wrap(N, { cap: G, jewel: R }), over: wrinkles }),
  saidDK: arab({ frame: [22, 73, 14], brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 12, lip: 4, under: spear, wear: quilt(N, W), hat: banded(B, N) }),
  rizqDK: berber({ frame: [24, 74, 16], brow: 1.6, open: 4, thick: 5, nose: 11, beard: 4, lip: 5, under: axeL, wear: furs(N, L), hat: shaggy(H, N) }),
  // ---- 바스콘
  passDK: latin({ skin: INK.skin, frame: [20, 74, 10], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 15, hair: L, beard: 1, lip: 4, under: javelins, wear: furs(X, H), hat: beret(X, L) }),
  belascotDK: latin({ frame: [23, 75, 14], brow: 0, open: 3, thick: 4, mouth: 'smile', nose: 14, hair: Y, beard: 6, lip: 6, under: cheese, wear: cloak(X, G, linen(C)), hat: beret(L, Y, W) }),
  // ---- 이야기에만 나오는 사람
  maslamaDK: arab({ frame: [22, 76, 12], brow: -0.4, open: 4, thick: 4, nose: 14, hair: W, beard: 7, lip: 7, under: sword, wear: cloak(M, G, scaled(G)), hat: wrap(Y, { cap: G, tail: true }), over: both(wrinkles, scarred(33, 53)) }),
  hishamCaliphDK: arab({ skin: INK.pale, frame: [22, 74, 13], brow: 0.4, open: 3, thick: 3, nose: 14, hair: E, beard: 6, lip: 5, under: pome(1), wear: cloak(W, G, linen(V)), hat: wrap(M, { cap: G, jewel: R, high: 1 }), over: wrinkles }),
  yahyaBroDK: arab({ frame: [19, 70, 9], brow: -0.8, open: 6, thick: 2, nose: 10, hair: L, wear: linen(C), hat: hairs(L) }),
  ibnHabibDK: arab({ frame: [23, 75, 14], brow: 0.8, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 3, lip: 6, under: jar, wear: sleeve(R, G), hat: hairs(B), over: locksDK(B) }),
  seerDK: arab({ frame: [18, 76, 7], brow: -0.4, open: 4, thick: 3, nose: 13, hair: E, beard: 8, lip: 4, under: book, wear: gown(INK.sea), hat: roll(D, E), over: wrinkles }),
  salimShujaDK: arab({ frame: [23, 74, 15], brow: 2.2, open: 5, thick: 5, mouth: 'shout', nose: 12, hair: E, beard: 5, lip: 5, wear: linen(A), hat: bald(E), over: both(wrinkles, (p) => { for (const [x, y] of [[30, 40], [64, 36], [38, 62], [60, 66], [48, 30], [70, 54]]) p.paint(ellipse(x, y, 1.8, 2.8), A, { tone: 1.8 }); }) }),
  sumaylDK: arab({ skin: INK.tan, frame: [22, 75, 13], brow: 1.6, open: 3, thick: 5, mouth: 'smile', nose: 14, hair: E, beard: 5, lip: 8, under: stone, wear: cloak(F, B, scaled(S)), hat: wrap(B, { cap: F, jewel: G, tail: true }), over: scarred(60, 53) }),
  khalidKatibDK: arab({ skin: INK.pale, frame: [19, 73, 8], brow: 0.8, open: 4, thick: 2, mouth: 'smile', nose: 13, hair: Y, chin: 5, lip: 1, under: quill, wear: sleeve(F, G), hat: wrap(F, { jewel: W }), over: scroll }),
  ummUthmanDK: person({ skin: INK.skin, frame: [21, 73, 11], brow: 0.4, open: 4, thick: 2, nose: 12, hair: E, lash: true, wear: collar(sleeve(F, G), G), hat: veils(B), over: wrinkles }),
  hostageDK: arab({ frame: [19, 70, 9], brow: -0.4, open: 6, thick: 2, nose: 11, hair: B, wear: robe(F, null, null), hat: cap(F, B, C) }),
  gardenBoyDK: arab({ skin: INK.tan, frame: [21, 69, 11], brow: -0.2, open: 6, thick: 2, mouth: 'smile', nose: 9, hair: B, under: pome(2), wear: linen(D), hat: hairs(B) }),
  walidDK: arab({ frame: [20, 74, 10], brow: -1, open: 4, thick: 3, mouth: 'frown', nose: 14, hair: L, beard: 4, lip: 3, under: purse, wear: robe(D, W, null), hat: wrap(C), over: (p) => p.paint(ellipse(35, 55, 1.6, 2.6), A, { tone: 1.6 }) }),
  sulaymanDK: arab({ frame: [22, 74, 12], brow: 0.4, open: 5, thick: 3, mouth: 'frown', nose: 13, hair: L, beard: 1, lip: 3, under: scimitar, wear: quilt(M, G), hat: wrap(M, { cap: V, jewel: G }) }),
};
