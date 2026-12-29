import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bow } from './portraits-caocao.js';
import { arrow, both, javelins, purse } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { book, scimitar, spear, wrinkles } from './portraits-saladin.js';
import { beads, boubou, braids, charms, cowries, cowryRing, crop, dome, draped, goldRing, padded, plumed, scroll, turban, veiled, wrap } from './portraits-sundiata.js';
import { herbs, hideShield, key, staff } from './portraits-yusuf.js';
import { strands } from './portrait-parts.js';

// 손니 알리 편의 인물. 남은 초상이 없어 생김새와 옷의 색, 손에 든 물건은 모두 게임용 각색이다.
// 투아레그의 얼굴 가리개, 풀라니의 뾰족한 밀짚 모자, 가죽 주머니 부적과 조개껍질은 그 땅에 전해 온 차림을 떠올렸다. 금 그은 바가지는 게임에서 지은 물건이다.

const M = INK.mahogany, U = INK.umber, T = INK.tan, L = INK.leather, G = INK.bronze, W = INK.snow, I = INK.iron, B = INK.black, R = INK.rome, C = INK.cream, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, D = INK.adobe, E = INK.silver, Y = INK.yellow;
const O = INK.songhai, X = INK.mossi, K = INK.dogon, J = INK.jenne, Q = INK.tuareg, P = INK.fula;
const grey = { hair: I }, white = { hair: E };
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;
const straw = (x, y) => (mod(Math.hypot(x - 48, y - 4), 6) === 0 ? -1.2 : 0.3);

// ---- 손에 든 것과 걸친 것

// 금 일곱 개를 그은 바가지. 마지막 금은 비뚤다
const gauge = (p) => {
  p.paint(curve([[60, 70], [100, 66], [101, 84], [93, 99], [80, 104], [66, 98], [60, 84]]), INK.ginger, { tone: 0.7 }).paint(ellipse(80, 68.6, 20, 5), INK.horse, { tone: 0.2 });
  for (let k = 0; k < 7; k += 1) p.line(C, 4, 74 + (k % 2), 78 + k * 3.2, k === 6 ? 88 : 85, 77.6 + k * 3.2 + (k === 6 ? -3 : 0), 1.1);
};
export const harpoon = (p) => p.paint(limb(82, 104, 2, 88, 24, 1.8), INK.bamboo, { tone: 0.7 }).paint(shape([[89, -2], [94, 14], [90, 12], [90, 26], [86, 26], [87, 12], [82, 13]], { round: 0.1 }), I, { tone: 1.2 }).paint(limb(84, 32, 1.4, 90, 34, 1.4), C, { tone: 1 }).paint(limb(83, 38, 1.4, 89, 40, 1.4), C, { tone: 0.8 });
const paddle = (p) => p.paint(limb(80, 104, 2, 86, 34, 2), H, { tone: 0.8 }).paint(curve([[87, 36], [79, 24], [80, 6], [88, -2], [96, 7], [96, 25]]), H, { tone: 1.1 });
export const net = (p) => p.paint(curve([[58, 78], [76, 70], [98, 74], [101, 104], [58, 104]]), C, { tone: 0.2, detail: (x, y) => (mod(x + y, 7) < 1 || mod(x - y, 7) < 1 ? 1.8 : -1.8) });
export const drum = (ink = null) => (p, team) => p.paint(curve([[64, 78], [98, 78], [90, 92], [96, 106], [66, 106], [73, 92]]), H, { tone: 0.6 }).paint(ellipse(81, 77, 17, 5.4), C, { tone: 1 }).paint(limb(67, 82, 1.4, 95, 82, 1.4), ink ?? team, { tone: 1 }).paint(limb(60, 58, 1.8, 74, 74, 1.8), INK.bamboo, { tone: 0.9 }).paint(ellipse(75, 75, 3, 3), L, { tone: 1 });
const shoe = (p) => p.paint(curve([[56, 84], [60, 72], [74, 73], [82, 82], [97, 87], [102, 96], [97, 102], [60, 102]]), L, { tone: 1 }).paint(ellipse(68, 76, 9, 4, 10), B, { tone: 0.3 }).paint(limb(58, 101, 1.8, 100, 100, 1.8), H, { tone: 0.4 }).paint(limb(80, 82, 1.8, 76, 98, 1.8), G, { tone: 1.2 }).paint(limb(88, 85, 1.4, 86, 99, 1.4), G, { tone: 1 });
const stones = (p) => { for (const [x, y, r] of [[70, 97, 9], [87, 95, 10], [79, 82, 9]]) p.paint(curve([[x - r, y + r * 0.6], [x - r * 0.8, y - r * 0.6], [x, y - r], [x + r * 0.9, y - r * 0.4], [x + r, y + r * 0.6]]), INK.stone, { tone: 0.8 }); };
export const brick = (p) => { for (const [x, y] of [[70, 93], [87, 92], [78, 83]]) p.paint(shape([[x - 9, y - 3], [x + 9, y - 4], [x + 9, y + 7], [x - 9, y + 8]], { round: 0.1 }), D, { tone: 0.9 }); };
const onions = (p) => { p.paint(limb(80, 58, 1.4, 80, 80, 1.4), INK.bamboo, { tone: 0.9 }); for (const [x, y] of [[72, 82], [88, 82], [80, 92], [70, 97], [90, 97]]) p.paint(curve([[x, y - 9], [x + 6, y - 1], [x + 4, y + 6], [x - 4, y + 6], [x - 6, y - 1]]), P, { tone: 0.9, detail: (u) => (mod(u, 4) === 0 ? 1 : 0) }); };
const teaPot = (p) => p.paint(curve([[68, 100], [66, 86], [74, 78], [88, 78], [96, 86], [94, 100]]), G, { tone: 0.9 }).paint(curve([[66, 90], [57, 84], [55, 76], [60, 78], [68, 84]]), G, { tone: 0.6 }).paint(ellipse(81, 76, 5, 3), G, { tone: 1.3 });
const cattle = (p) => p.paint(curve([[78, 82], [69, 79], [67, 70], [71, 69], [74, 76], [82, 78]]), W, { tone: 0.8 }).paint(curve([[92, 82], [100, 79], [101, 69], [97, 68], [95, 75], [88, 78]]), W, { tone: 0.9 }).paint(shape([[77, 78], [93, 78], [97, 90], [91, 105], [79, 105], [73, 90]], { round: 0.4 }), C, { tone: 0.7 }).paint(ellipse(80, 89, 2, 2.4), B, { tone: 0.2 }).paint(ellipse(90, 89, 2, 2.4), B, { tone: 0.2 }).paint(ellipse(85, 101, 6, 4), H, { tone: 0.8 });
export const blade = (p) => p.paint(shape([[78, 96], [76, 34], [83, 20], [88, 36], [85, 96]], { round: 0.2 }), I, { tone: 1.2 }).paint(limb(72, 95, 2.4, 91, 95, 2.4), G, { tone: 1 }).paint(limb(81, 97, 2.6, 81, 106, 2.4), L, { tone: 0.8 });
const chain = (p) => { for (const [x, y] of [[62, 98], [69, 95], [76, 92.6], [83, 91], [90, 90]]) p.paint(ellipse(x, y, 4.4, 3), I, { tone: 1.1 }).paint(ellipse(x, y, 2.2, 1.2), B, { tone: 0.3 }); };
const child = (p) => p.paint(ellipse(82, 58, 12, 13), M, { tone: 0.6 }).paint(curve([[70, 58], [70, 47], [82, 42], [94, 47], [94, 58], [82, 50]]), INK.hair, { tone: 0.5 }).paint(ellipse(77.6, 59, 1.4, 1.8), B, { tone: 0.2 }).paint(ellipse(86, 59, 1.4, 1.8), B, { tone: 0.2 }).paint(curve([[66, 74], [82, 69], [99, 75], [100, 104], [64, 104]]), W, { tone: 0.4 });
const cap7 = (p) => { for (const y of [34, 38]) p.line(C, 3, 44, y, 52, y, 1.2); };
export const closed = (p, team, skin) => { for (const x of [39, 57]) p.paint(ellipse(x, 48, 6.4, 4.4), skin ?? M, { tone: 0.6 }).paint(limb(x - 5, 49, 0.9, x + 5, 49, 0.9), INK.hair, { tone: 0.4 }); };

// ---- 머리에 쓴 것

// 흰 터번에 물빛 천과 금 고리
const crownTurban = (p, team) => {
  turban(W, { tail: true })(p, team);
  p.paint(curve([[24, 16], [40, 5], [60, 5], [75, 18], [73, 24], [58, 14], [40, 14], [27, 23]]), O, { tone: 0.9, detail: (x, y) => (mod(y + x * 0.34, 6) === 0 ? -1.1 : 0.3) });
  p.paint(ellipse(48, 22, 7, 7), G, { tone: 1.2 }).paint(ellipse(48, 22, 4.2, 4.2), L, { tone: 0.6 }).paint(ellipse(48, 22, 2, 2), Y, { tone: 1.4 });
};
export const skull = (cloth = null, band = W) => (p, team) => {
  crop()(p);
  p.paint(curve([[23, 34], [23, 18], [34, 7], [48, 4], [62, 7], [73, 18], [73, 34], [60, 28], [48, 27], [36, 28]]), cloth ?? team, { tone: 0.6, detail: (x) => (mod(Math.abs(x - 48), 9) === 8 ? -1.1 : 0.3) }).paint(limb(23, 33, 3.4, 73, 33, 3.4), band, { tone: 0.9, detail: (x, y) => (mod(x + y, 6) === 0 ? -1.2 : 0.3) }).paint(ellipse(48, 4, 4, 3.4), band, { tone: 1 });
};
// 갈기 술을 늘인 모시 기병의 투구
export const maneHelm = (metal = H, tassel = B) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 12, 8], [48 + side * 32, 8], [48 + side * 38, 32], [48 + side * 34, 62], [48 + side * 27, 48], [48 + side * 24, 28]]), tassel, { tone: 0.5, detail: strands });
  p.paint(curve([[22, 35], [22, 19], [33, 7], [48, 2], [63, 7], [74, 19], [74, 35], [60, 29], [48, 28], [36, 29]]), metal, { tone: 0.8, detail: (x) => (mod(Math.abs(x - 48), 10) === 9 ? -1.2 : 0.3) }).paint(limb(22, 34, 3, 74, 34, 3), team, { tone: 0.9 }).paint(shape([[43, 6], [48, -10], [53, 6]], { round: 0.2 }), G, { tone: 1.1 });
};
const cliffCap = (feather = false) => (p, team) => {
  crop()(p);
  if (feather) for (const [x, t] of [[40, -14], [54, 12]]) p.paint(ellipse(x, 0, 4, 13, t), W, { tone: 0.8, detail: strands });
  p.paint(curve([[24, 35], [9, 26], [22, 16], [38, 7], [58, 7], [74, 16], [87, 26], [72, 35], [60, 29], [48, 28], [36, 29]]), team, { tone: 0.6, detail: (x, y) => (mod(y + Math.abs(x - 48) * 0.5, 8) === 0 ? -1.2 : 0.3) });
  for (const x of [32, 48, 64]) p.paint(ellipse(x, 22, 3.2, 4), W, { tone: 0.9 }).dot(L, 0, x, 19, 1, 6);
};
export const tallHat = (ink = null, band = C) => (p, team) => {
  crop()(p);
  p.paint(shape([[25, 32], [29, 1], [48, -2], [67, 1], [71, 32], [48, 27]], { round: 0.15 }), ink ?? team, { tone: 0.7, detail: (x) => (mod(Math.abs(x - 48), 8) === 7 ? -1.1 : 0.2) }).paint(limb(23, 33, 3.2, 73, 33, 3.2), band, { tone: 1 });
};
export const strawHat = (feather = false) => (p, team) => {
  crop()(p);
  if (feather) p.paint(ellipse(72, 4, 4, 14, 32), W, { tone: 0.8, detail: strands });
  p.paint(curve([[5, 36], [24, 22], [38, 8], [48, -9], [58, 8], [72, 22], [91, 36], [70, 34], [48, 31], [26, 34]]), INK.bamboo, { tone: 0.7, detail: straw }).paint(limb(30, 20, 3, 66, 20, 3), team, { tone: 1 }).paint(ellipse(48, -7, 3.4, 4), L, { tone: 1 });
};

// ---- 묶음

export const man = (more) => person({ skin: M, frame: [21, 74, 12], brow: 1, open: 4, thick: 4, nose: 12, hair: INK.hair, ...more });
export const lady = (more) => person({ skin: M, frame: [20, 73, 10], brow: 0.4, open: 5, thick: 2, nose: 11, lash: true, hair: INK.hair, ...more });
export const mossiMan = (more) => man({ brow: 1.6, beard: 3, lip: 3, wear: padded(X, C), hat: maneHelm(), ...more });
const cliff = (more) => man({ brow: 1.2, wear: both(draped(K), cowryRing), hat: cliffCap(), ...more });
export const desert = (more) => person({ skin: U, frame: [20, 73, 11], brow: 1.4, open: 4, thick: 3, nose: 14, hair: INK.hair, wear: boubou(Q, C), hat: veiled(Q), ...more });
export const herder = (more) => person({ skin: U, frame: [19, 74, 9], brow: 0.6, open: 5, thick: 3, nose: 13, hair: INK.hair, wear: both(draped(P, false), beads(C)), hat: strawHat(), ...more });
const djenne = (more) => man({ wear: both(boubou(J, C), charms), hat: tallHat(), ...more });

export const SONNIALI = {
  // 송가이
  sonniali: man({ frame: [21, 75, 13], brow: 1.8, open: 5, thick: 5, mouth: 'calm', nose: 13, beard: 3, lip: 4, wear: both(boubou(O, W), charms, cowryRing), hat: crownTurban, over: gauge }),
  askiaSN: man({ frame: [21, 75, 12], brow: 0.6, mouth: 'smile', beard: 5, lip: 4, under: spear, wear: both(padded(C, O), goldRing), hat: turban(C, { jewel: O }) }),
  sorkoSN: man({ frame: [23, 73, 15], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 11, chin: 3, wear: both(draped(O, false), cowryRing), hat: both(crop(), (p, team) => p.paint(limb(24, 31, 3, 72, 31, 3), team, { tone: 0.9 })), over: harpoon }),
  zimaSN: man({ frame: [18, 77, 8], brow: 0.8, open: 5, thick: 3, mouth: 'smile', nose: 14, chin: 8, lip: 3, ...white, wear: both(boubou(H, C, true), charms, cowryRing), hat: both(cowries(L), wrinkles), over: herbs }),
  baghnaSN: man({ frame: [22, 74, 13], brow: 1.4, mouth: 'smile', nose: 11, beard: 1, lip: 2, wear: padded(O, C), hat: skull(O, R), over: spear }),
  umarSN: man({ frame: [19, 73, 11], brow: 0, open: 5, thick: 3, mouth: 'smile', nose: 11, beard: 2, lip: 2, wear: both(boubou(C, O), goldRing), hat: turban(O), over: hideShield(C) }),
  afnunSN: man({ frame: [23, 75, 14], brow: 1.8, thick: 5, mouth: 'frown', beard: 7, lip: 5, ...grey, wear: both(padded(H, O), charms), hat: dome(I, { band: O }), over: blade }),
  usmanSN: man({ frame: [20, 73, 11], brow: 0.8, open: 4, mouth: 'smile', nose: 12, chin: 3, lip: 2, under: bow, wear: both(draped(C), charms), hat: skull(C, O) }),
  bakarSN: man({ frame: [24, 74, 15], brow: 0.4, mouth: 'smile', nose: 12, beard: 4, lip: 3, wear: both(boubou(A, W), beads(C)), hat: turban(W, { jewel: A }), over: paddle }),
  hunterSN: man({ frame: [19, 74, 10], brow: 1, open: 6, thick: 3, mouth: 'calm', nose: 12, under: bow, wear: both(draped(N), charms), hat: both(skull(N, L), cap7) }),
  drumSN: man({ frame: [22, 72, 14], brow: -0.2, open: 6, thick: 3, mouth: 'shout', nose: 11, wear: both(boubou(R, O), beads(Y)), hat: plumed(O, W, O), over: drum(O) }),
  naddiSN: person({ skin: U, frame: [20, 76, 10], brow: -0.2, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 8, lip: 4, ...white, wear: boubou(W, N), hat: both(turban(W, { tail: true }), wrinkles), over: scroll }),
  mukhtarSN: person({ skin: U, frame: [20, 74, 11], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: 3, lip: 3, hair: INK.hair, wear: both(boubou(N, G), goldRing), hat: turban(N, { tail: true, jewel: R }), over: scimitar }),
  ibrahimSN: person({ skin: T, frame: [25, 73, 16], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 4, lip: 4, ...grey, wear: boubou(V, W), hat: turban(W), over: book }),
  wankiSN: man({ frame: [23, 73, 15], brow: 0.6, thick: 4, mouth: 'smile', nose: 11, beard: 2, lip: 3, wear: both(padded(O, K), charms), hat: strawHat(), over: (p) => { p.paint(limb(82, 104, 1.8, 84, 60, 1.6), V, { tone: 0.8 }); for (let k = 0; k < 6; k += 1) for (const e of [-1, 1]) p.paint(ellipse(84 + e * 3.4, 58 - k * 6, 3.4, 4, e * 20), R, { tone: 0.9 - (k % 2) * 0.4 }); } }),
  dirmaSN: man({ frame: [21, 75, 12], brow: 1.6, mouth: 'smile', nose: 13, beard: 4, lip: 4, wear: both(padded(INK.crown, C), goldRing), hat: turban(INK.crown, { tail: true }), over: spear }),
  baruSN: man({ frame: [19, 72, 11], brow: 0.8, open: 5, thick: 4, mouth: 'calm', nose: 12, lip: 1, wear: both(boubou(O, G), charms), hat: turban(W, { jewel: O }), over: hideShield(O) }),
  // 이야기 속 사람들
  grandmaSN: lady({ frame: [20, 76, 10], brow: -0.4, open: 4, mouth: 'smile', nose: 13, ...white, wear: both(boubou(A, C, true), cowryRing), hat: both(wrap(A), wrinkles), over: gauge }),
  teacherSN: person({ skin: U, frame: [19, 76, 9], brow: 1.2, open: 3, thick: 3, mouth: 'frown', nose: 15, beard: 9, lip: 4, ...grey, wear: boubou(C, V), hat: both(turban(C), wrinkles), over: book }),
  fatherSN: man({ frame: [22, 76, 13], brow: 1.4, mouth: 'calm', nose: 13, beard: 6, lip: 4, ...grey, wear: both(boubou(O, G), goldRing, charms), hat: turban(O, { jewel: G }), over: staff }),
  omarSN: person({ skin: U, frame: [20, 75, 10], brow: 2, open: 4, thick: 3, mouth: 'frown', nose: 15, beard: 5, lip: 4, hair: INK.hair, wear: both(boubou(W, R), beads(L)), hat: turban(R), over: shoe }),
  akilSN: desert({ frame: [22, 76, 12], brow: 1.8, ...grey, wear: both(boubou(N, Q), charms), hat: veiled(N), over: javelins }),
  messengerSN: man({ frame: [16, 75, 6], brow: -0.6, open: 6, thick: 2, mouth: 'smile', nose: 14, wear: draped(C, false), hat: crop(), over: shoe }),
  makkankiSN: man({ frame: [22, 75, 13], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 12, beard: 3, lip: 3, ...grey, wear: draped(L, false), hat: both(crop(I), wrinkles), over: child }),
  mahmudSN: person({ skin: U, frame: [20, 70, 13], brow: -0.4, open: 7, thick: 2, mouth: 'smile', nose: 9, hair: INK.hair, wear: boubou(W, A), hat: skull(W, A) }),
  jenneKingSN: man({ frame: [19, 70, 12], brow: 0.2, open: 6, thick: 3, mouth: 'calm', nose: 10, wear: both(boubou(J, G), goldRing), hat: tallHat(J, G) }),
  aishaSN: person({ skin: U, frame: [18, 73, 8], brow: 0.8, open: 6, thick: 2, mouth: 'calm', nose: 13, lash: true, hair: INK.hair, wear: both(boubou(P, C, true), beads(Y)), hat: braids(), over: cattle }),
  pilgrimSN: person({ skin: U, frame: [19, 75, 9], brow: 1.6, open: 4, thick: 3, mouth: 'shout', nose: 15, beard: 7, lip: 4, ...grey, wear: draped(W, false), hat: crop(I) }),
  heraldSN: man({ frame: [21, 74, 12], brow: 2, open: 5, thick: 4, mouth: 'frown', nose: 12, wear: both(padded(O, B), charms), hat: dome(B, { band: O }), over: blade }),
  blindSN: person({ skin: U, frame: [19, 76, 9], brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 14, beard: 8, lip: 4, ...white, wear: draped(L, false), hat: both(skull(C, L), wrinkles, closed), over: staff }),
  moriSN: person({ skin: M, frame: [19, 76, 9], brow: 0.2, open: 4, thick: 3, mouth: 'calm', nose: 14, beard: 9, lip: 4, ...white, wear: boubou(W, V), hat: turban(W), over: chain }),
  daughterSN: lady({ frame: [20, 73, 10], brow: 1.6, open: 6, mouth: 'shout', nose: 12, wear: both(boubou(O, G, true), goldRing), hat: wrap(O, { knot: 2 }) }),
  oldmanSN: man({ frame: [20, 75, 11], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 3, lip: 3, ...white, wear: boubou(C, O), hat: both(skull(W, O), wrinkles), over: gauge }),
  visitorSN: lady({ frame: [20, 70, 13], brow: -0.4, open: 7, mouth: 'smile', nose: 9, wear: (p) => { boubou(Y, O)(p); p.paint(limb(32, 76, 3, 30, 104, 3), R, { tone: 0.8 }).paint(limb(64, 76, 3, 66, 104, 3), R, { tone: 0.8 }); }, hat: braids(), over: book }),
  // 모시
  komdaoSN: mossiMan({ frame: [23, 75, 14], brow: 2, thick: 5, mouth: 'frown', nose: 13, beard: 6, lip: 5, wear: both(padded(X, G), goldRing), hat: maneHelm(I, R), over: spear }),
  drumMossiSN: man({ frame: [22, 72, 14], brow: -0.4, open: 6, thick: 3, mouth: 'frown', nose: 11, wear: draped(X), hat: plumed(R, W, R), over: drum(X) }),
  barkanaSN: mossiMan({ frame: [20, 73, 11], brow: 1.4, open: 5, mouth: 'calm', beard: 0, lip: 1, wear: both(padded(C, X), goldRing), hat: turban(X, { jewel: Y }), over: hideShield(X) }),
  barkanaGateSN: man({ frame: [24, 74, 16], brow: 0.8, mouth: 'frown', nose: 11, beard: 3, lip: 3, ...grey, wear: draped(X, false), hat: dome(H), over: key }),
  nasereSN: mossiMan({ frame: [22, 75, 13], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 5, lip: 5, ...grey, wear: both(padded(B, X), goldRing), hat: maneHelm(G, B), over: blade }),
  gurmaSN: man({ frame: [21, 75, 11], brow: 1.4, mouth: 'calm', nose: 13, chin: 5, lip: 3, wear: both(draped(V), cowryRing), hat: plumed(X, Y, X), over: javelins }),
  gurmaBowSN: man({ frame: [19, 72, 11], brow: -0.4, open: 3, thick: 3, mouth: 'shout', nose: 11, under: bow, wear: draped(V), hat: strawHat() }),
  // 비스마와 바이단
  bismaSN: man({ frame: [22, 75, 12], brow: 1.6, thick: 4, mouth: 'calm', nose: 13, beard: 5, lip: 4, wear: both(draped(INK.hillfolk), cowryRing), hat: plumed(R, W, R), over: spear }),
  bismaBowSN: man({ frame: [20, 73, 11], brow: 0.4, open: 5, thick: 3, mouth: 'smile', nose: 11, under: bow, wear: both(draped(INK.hillfolk, false), beads(R)), hat: both(crop(), (p, team) => p.paint(limb(24, 30, 3, 72, 30, 3), team, { tone: 0.9 })) }),
  baydanSN: person({ skin: U, frame: [21, 75, 12], brow: 1.8, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 3, lip: 4, hair: INK.hair, wear: both(boubou(INK.diaghan, B), charms), hat: turban(B, { tail: true }), over: scimitar }),
  modiboSN: person({ skin: U, frame: [18, 76, 8], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 15, beard: 7, lip: 4, ...grey, wear: boubou(W, INK.diaghan), hat: strawHat(), over: scroll }),
  kuntaSN: person({ skin: T, frame: [20, 76, 10], brow: 1, open: 3, thick: 3, mouth: 'calm', nose: 16, beard: 7, lip: 4, ...grey, wear: boubou(C, INK.diaghan), hat: both(turban(B, { tail: true }), wrinkles), over: scroll }),
  kuntaRiderSN: person({ skin: T, frame: [20, 73, 11], brow: 1.6, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: INK.hair, wear: boubou(INK.diaghan, C), hat: veiled(C), over: spear }),
  // 바위산 사람들
  tondiSN: cliff({ frame: [19, 76, 9], brow: 0.8, mouth: 'calm', nose: 14, chin: 7, lip: 3, ...white, hat: both(cliffCap(true), wrinkles), over: staff }),
  tondiSlingSN: cliff({ frame: [21, 72, 13], brow: 0.4, open: 5, mouth: 'smile', nose: 11, over: stones }),
  duSN: cliff({ frame: [24, 74, 15], brow: 0.4, mouth: 'smile', nose: 11, beard: 2, lip: 3, wear: both(draped(K, false), charms), over: onions }),
  domSN: cliff({ frame: [22, 76, 13], brow: 2, thick: 5, mouth: 'frown', nose: 13, beard: 6, lip: 4, ...grey, wear: both(draped(L), cowryRing), hat: cliffCap(true), over: spear }),
  domStoneSN: cliff({ frame: [25, 73, 17], brow: 1, thick: 5, mouth: 'smile', nose: 11, chin: 3, wear: draped(K, false), over: stones }),
  // 투아레그
  azawadSN: desert({ frame: [21, 75, 12], brow: 1.6, over: javelins }),
  azawadRiderSN: desert({ frame: [19, 72, 11], brow: 1, open: 5, wear: boubou(C, Q), over: spear }),
  bikunSN: person({ skin: U, frame: [20, 74, 10], brow: 1.2, open: 5, thick: 2, mouth: 'smile', nose: 13, lash: true, hair: INK.hair, wear: both(boubou(N, E), beads(E)), hat: both(braids(), (p) => { p.paint(curve([[20, 60], [18, 24], [32, 7], [48, 3], [64, 7], [78, 24], [76, 60], [71, 40], [64, 24], [48, 18], [32, 24], [25, 40]]), Q, { tone: 0.5, detail: (x, y) => (mod(y + x * 0.3, 8) === 0 ? -1.1 : 0.3) }).paint(shape([[48, 14], [54, 22], [48, 31], [42, 22]], { round: 0.1 }), E, { tone: 1.3 }); }) }),
  nunuSN: desert({ frame: [23, 73, 14], brow: 0.8, hat: veiled(C), over: teaPot }),
  // 말리
  mansaGenSN: man({ frame: [21, 76, 12], brow: 1.2, mouth: 'calm', nose: 13, beard: 6, lip: 4, ...white, wear: both(boubou(INK.mali, W), goldRing), hat: both(turban(INK.mali, { jewel: G }), wrinkles), over: staff }),
  maliBowSN: man({ frame: [20, 75, 11], brow: 1.4, mouth: 'smile', nose: 12, beard: 2, lip: 3, ...grey, under: bow, wear: both(boubou(H, INK.mali, true), charms), hat: dome(INK.mali, { band: G }) }),
  // 젠네
  kuranSN: djenne({ frame: [21, 74, 12], brow: 2, thick: 5, mouth: 'frown', nose: 12, beard: 3, lip: 3, wear: both(padded(J, C), goldRing), hat: turban(J, { jewel: Y }), over: blade }),
  kuranNightSN: djenne({ frame: [19, 73, 10], brow: 1.4, open: 6, mouth: 'calm', wear: draped(B, false), hat: veiled(B), over: spear }),
  tunkuySN: djenne({ frame: [23, 73, 15], brow: 1.6, mouth: 'shout', nose: 11, beard: 1, wear: both(padded(J, H), charms), hat: dome(H, { band: J }), over: spear }),
  konaSN: djenne({ frame: [22, 73, 13], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 11, chin: 3, wear: draped(J, false), hat: strawHat(), over: net }),
  suriyaSN: djenne({ frame: [23, 76, 14], brow: 1.6, mouth: 'smile', nose: 13, beard: 7, lip: 5, wear: both(padded(G, J), goldRing), hat: both(tallHat(J, G), (p) => p.paint(ellipse(48, 14, 5, 5), R, { tone: 1 })), over: hideShield(J) }),
  suriyaDrumSN: djenne({ frame: [21, 72, 13], brow: -0.2, open: 6, thick: 3, mouth: 'shout', nose: 11, wear: draped(J), over: drum(J) }),
  kunburuSN: djenne({ frame: [22, 77, 12], brow: 0.4, open: 3, mouth: 'calm', nose: 14, beard: 8, lip: 5, ...white, wear: both(boubou(W, J), goldRing), hat: both(turban(W, { jewel: J, tail: true }), wrinkles), over: staff }),
  jenneWallSN: djenne({ frame: [24, 73, 16], brow: 0.6, mouth: 'smile', nose: 11, beard: 2, lip: 2, wear: draped(D, false), hat: skull(J, C), over: brick }),
  djondjoSN: djenne({ frame: [22, 75, 13], brow: 1.8, open: 3, mouth: 'frown', nose: 13, beard: 5, lip: 4, ...grey, over: staff }),
  djondjoGateSN: djenne({ frame: [21, 73, 13], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 4, wear: boubou(C, J), hat: skull(J, C), over: key }),
  // 풀라니와 자그라니
  sonfotirSN: herder({ frame: [20, 76, 10], brow: 1.2, open: 4, mouth: 'frown', nose: 14, beard: 5, lip: 3, ...grey, hat: strawHat(true), over: spear }),
  fulaBowSN: herder({ brow: 0.4, mouth: 'calm', under: bow }),
  zaghraniSN: herder({ frame: [22, 74, 12], brow: 0.8, open: 4, mouth: 'smile', nose: 13, beard: 2, lip: 4, wear: both(boubou(C, P), goldRing), hat: turban(P), over: purse }),
  sonfotirSonSN: herder({ frame: [19, 71, 11], brow: 1.4, open: 6, mouth: 'calm', nose: 12, over: arrow }),
  // 키타 편의 차림을 빌린 실라
  sillaSN: man({ frame: [22, 75, 13], brow: 1.4, mouth: 'frown', nose: 12, beard: 4, lip: 4, wear: both(boubou(INK.kita, C), cowryRing), hat: cowries(null, true), over: staff }),
  sillaFerrySN: man({ frame: [21, 73, 13], brow: 0.2, open: 4, thick: 3, mouth: 'frown', nose: 12, chin: 3, lip: 2, wear: draped(INK.kita, false), hat: strawHat(), over: paddle }),
};
