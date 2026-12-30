import { INK } from './palette.js';
import { bow } from './portraits-caocao.js';
import { both } from './portraits-belisarius.js';
import { cane, jaw } from './portraits-chandragupta.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { herb } from './portraits-krishnadevaraya.js';
import { spear, sword, wrinkles } from './portraits-saladin.js';
import { frizz, strands } from './portrait-parts.js';
import { beads, boubou, braids, charms, cowries, cowryRing, crop, dome, draped, goldRing, padded, plumed, scroll, turban, veiled, wrap } from './portraits-sundiata.js';

// 에자나 편의 인물. 왕의 뒤로 묶은 머릿수건과 술 달린 옷, 얼굴 양옆의 밀 이삭은 금화에 새긴 모습을 참고했다.
// 얼굴과 색, 다른 사람들의 옷과 손에 든 것은 그림 자료가 없어 게임용으로 각색했다.

const M = INK.mahogany, U = INK.umber, T = INK.tan, L = INK.leather, G = INK.bronze, W = INK.snow, I = INK.iron, B = INK.black, R = INK.rome, C = INK.cream, D = INK.sand, V = INK.leaf, Y = INK.yellow, A = INK.water, E = INK.silver, O = INK.stone, J = INK.adobe;
const X = INK.aksum, Z = INK.agwezat, Q = INK.sarane, N = INK.noba, K = INK.kush;

// ---- 쓰개

// 이마에서 뒤로 넘겨 묶은 머릿수건. disc는 이마의 원반
export const kerchief = (cloth = W, band = G, { disc = false, hair = INK.hair } = {}) => (p) => {
  crop(hair)(p);
  for (const [x, y] of [[80, 58], [87, 46]]) p.paint(curve([[69, 26], [77, 30], [x + 4, y], [x - 5, y + 4], [68, 38]]), cloth, { tone: 0.2, detail: strands });
  p.paint(curve([[22, 36], [20, 21], [31, 6], [48, 1], [65, 6], [76, 21], [74, 36], [61, 29], [48, 27], [35, 29]]), cloth, { tone: 0.6, detail: (x, y) => (Math.floor(Math.atan2(y - 46, x - 48) * 13 + 80) % 3 === 0 ? -1.1 : 0.3) });
  p.paint(curve([[21, 38], [21, 30], [34, 24], [48, 22], [62, 24], [75, 30], [75, 38], [61, 31], [48, 29], [35, 31]]), band, { tone: 0.9, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.3) });
  if (disc) p.paint(ellipse(48, 17, 7, 7), G, { tone: 1.3 }).paint(ellipse(48, 17, 3.6, 3.6), R, { tone: 1 });
};
export const bandOn = (ink, hair = INK.hair) => (p) => { crop(hair)(p); p.paint(limb(24, 31, 3.2, 72, 31, 3.2), ink, { tone: 0.9 }); };
// 진흙을 발라 빗어 넘긴 머리와 뿔 장식
const clay = ({ horn = false, feather = null, hair = INK.ginger } = {}) => (p) => {
  if (horn) for (const d of [-1, 1]) p.paint(curve([[48 + d * 12, 14], [48 + d * 32, 10], [48 + d * 38, -8], [48 + d * 27, 0], [48 + d * 10, 6]]), C, { tone: 0.7, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0.2) });
  if (feather) for (const [x, t] of [[38, -16], [58, 16]]) p.paint(ellipse(x, 1, 4, 14, t), feather, { tone: 0.8, detail: strands });
  p.paint(curve([[23, 46], [22, 26], [32, 11], [48, 6], [64, 11], [74, 26], [73, 46], [66, 33], [48, 27], [30, 33]]), hair, { tone: 0.2, detail: (x, y) => (Math.floor(Math.abs(x - 48) * 0.9 + y * 0.15) % 5 === 0 ? -1.5 : 0.3) });
  p.paint(limb(24, 32, 2.6, 72, 32, 2.6), Q, { tone: 1 });
};
const white = (p) => { crop(E)(p); };
const hood = (cloth, inner = W) => (p) => { p.paint(curve([[14, 92], [16, 40], [26, 14], [48, 4], [70, 14], [80, 40], [82, 92], [70, 78], [72, 44], [62, 28], [48, 24], [34, 28], [24, 44], [26, 78]]), cloth, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.3) % 9 === 0 ? -1 : 0.2) }).paint(limb(26, 40, 1.4, 48, 23, 1.4), inner, { tone: 0.8 }).paint(limb(48, 23, 1.4, 70, 40, 1.4), inner, { tone: 0.8 }); };

// ---- 손에 든 것

// 금화의 왕을 감싸는 밀 이삭
const wheat = (p) => {
  for (const d of [-1, 1]) {
    p.paint(limb(48 + d * 30, 104, 1.6, 48 + d * 41, 36, 1.3), Y, { tone: 0.6 });
    for (let k = 0; k < 8; k += 1) for (const e of [-1, 1]) p.paint(ellipse(48 + d * (40 - k * 0.2) + e * 3.6 - d * k * -0.7, 48 - k * 6.4, 2.7, 4.6, e * 26), Y, { tone: 0.9 - (k % 2) * 0.3 }).line(Y, 4, 48 + d * 41 + e * 5, 44 - k * 6.4, 48 + d * 42 + e * 8, 36 - k * 6.4, 0.8);
  }
};
const fringe = (p) => { p.paint(limb(16, 84, 3, 48, 100, 3), G, { tone: 1, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.3 : 0.3) }).paint(limb(80, 84, 3, 48, 100, 3), G, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.3 : 0.3) }); };
const breads = (p) => { for (const [x, y] of [[80, 98], [80, 91], [80, 84], [81, 77]]) p.paint(ellipse(x, y, 15, 5.4), INK.ginger, { tone: 0.8, detail: (u, v) => (Math.floor(u * 0.5) % 4 === 0 ? -0.8 : 0.3) }); };
const tally = (p) => { p.paint(shape([[64, 74], [96, 69], [99, 98], [67, 104]], { round: 0.1 }), C, { tone: 0.8 }); for (let r = 0; r < 4; r += 1) for (let k = 0; k < 5; k += 1) p.line(B, 1, 69 + k * 5 + r * 0.6, 79 + r * 6 - k * 0.8, 69.4 + k * 5 + r * 0.6, 82 + r * 6 - k * 0.8, 1); p.paint(limb(88, 104, 1.6, 97, 60, 1.2), INK.bamboo, { tone: 0.9 }); };
const chisel = (p) => { p.paint(limb(70, 104, 2.4, 78, 74, 2.2), I, { tone: 0.8 }).paint(limb(90, 104, 2.6, 88, 70, 2.4), L, { tone: 0.8 }).paint(shape([[76, 56], [99, 58], [98, 74], [77, 72]], { round: 0.3 }), L, { tone: 1.1, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.2) }); };
const goadE = (p) => p.paint(limb(84, 28, 2, 82, 104, 2.2), L, { tone: 0.7 }).paint(shape([[84, 6], [88, 20], [84, 32], [80, 20]], { round: 0.4 }), I, { tone: 0.9 }).paint(curve([[86, 24], [95, 22], [97, 32], [92, 34], [91, 28], [86, 30]]), I, { tone: 0.7 });
const camelHead = (p) => { p.paint(curve([[70, 104], [74, 84], [76, 66], [84, 60], [92, 66], [92, 88], [96, 104]]), INK.xiongnu, { tone: 0.4 }).paint(curve([[62, 66], [70, 58], [84, 56], [92, 62], [90, 72], [78, 74], [64, 75]]), INK.xiongnu, { tone: 0.8 }).paint(ellipse(86, 55, 2.6, 4.6, 16), INK.xiongnu, { tone: 0.3 }).dot(B, 0, 78, 62, 3, 2.4).line(B, 1, 63, 71, 72, 70, 1.4).dot(B, 1, 65, 65, 2, 1.6).paint(limb(72, 58, 1.2, 76, 74, 1.2), R, { tone: 0.8 }); };
const sack = (p) => p.paint(curve([[64, 104], [64, 86], [72, 76], [92, 76], [98, 88], [98, 104]]), D, { tone: 0.5, detail: (x, y) => (Math.floor(x + y) % 5 === 0 || Math.floor(x - y + 100) % 5 === 0 ? -0.8 : 0.2) }).paint(limb(74, 77, 2, 90, 77, 2), L, { tone: 0.8 }).paint(ellipse(82, 72, 8, 4), Y, { tone: 0.6 });
const saltBlock = (p) => p.paint(shape([[66, 84], [96, 80], [98, 100], [68, 104]], { round: 0.1 }), W, { tone: 0.7, detail: (x, y) => (Math.floor(x * 0.7 + y) % 7 === 0 ? -0.9 : 0.2) }).paint(limb(66, 92, 1.3, 98, 89, 1.3), L, { tone: 0.8 });
const scales = (p) => { p.paint(limb(83, 104, 1.8, 83, 60, 1.6), G, { tone: 0.9 }).paint(limb(68, 63, 1.4, 98, 60, 1.4), G, { tone: 1.1 }); for (const [x, y] of [[69, 82], [96, 79]]) p.line(G, 3, x, 62, x - 5, y, 0.8).line(G, 3, x, 62, x + 5, y, 0.8).paint(curve([[x - 7, y], [x + 7, y], [x + 4, y + 4], [x - 4, y + 4]]), G, { tone: 0.9 }); };
const reed = (p) => { for (const t of [-14, -5, 4, 13]) p.paint(limb(83 + t * 0.3, 104, 1.6, 83 + t, 48, 1.2), V, { tone: 0.6 }).paint(ellipse(83 + t, 44, 2.6, 8, t * 0.4), L, { tone: 0.9 }); };
const brick = (p) => { for (const [x, y] of [[66, 92], [82, 90], [74, 80]]) p.paint(shape([[x, y], [x + 15, y - 1], [x + 15, y + 9], [x, y + 10]], { round: 0.1 }), J, { tone: 0.8, detail: (u, v) => ((Math.floor(u) * 7 + Math.floor(v) * 5) % 11 === 0 ? -1.1 : 0.2) }); };
const lyre = (p) => { p.paint(ellipse(82, 90, 14, 11), L, { tone: 0.8 }).paint(ellipse(82, 90, 11, 8), C, { tone: 0.6 }).paint(limb(72, 84, 1.8, 68, 54, 1.6), L, { tone: 1 }).paint(limb(92, 84, 1.8, 97, 54, 1.6), L, { tone: 1 }).paint(limb(66, 55, 1.8, 99, 53, 1.8), L, { tone: 1.2 }); for (const k of [0, 1, 2, 3, 4]) p.line(W, 4, 74 + k * 4, 55, 77 + k * 2.6, 92, 0.8); };
const lamps = (p) => p.paint(limb(82, 104, 2, 83, 66, 1.8), G, { tone: 0.9 }).paint(ellipse(83, 62, 8, 5), G, { tone: 1 }).paint(curve([[79, 60], [80, 50], [84, 41], [87, 51], [87, 60]]), Y, { tone: 1.6 });
const stool = (p) => { p.paint(shape([[60, 84], [98, 80], [99, 88], [61, 92]], { round: 0.2 }), L, { tone: 1, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0.2) }); for (const [x, y] of [[66, 91], [80, 90], [94, 88]]) p.paint(limb(x, y, 2.2, x - 1, 104, 2.2), L, { tone: 0.6 }); };
const cross = (p) => p.paint(limb(48, 80, 1.6, 48, 98, 1.6), G, { tone: 1.2 }).paint(limb(42, 86, 1.6, 54, 86, 1.6), G, { tone: 1.2 });
export const roundShield = (ink) => (p) => p.paint(ellipse(84, 88, 17, 17), L, { tone: 0.5 }).paint(ellipse(84, 88, 13, 13), ink, { tone: 0.6 }).paint(ellipse(84, 88, 5, 5), G, { tone: 1.1 }).paint(ellipse(84, 88, 8.6, 8.6), L, { tone: 0.4, detail: (x, y) => (Math.hypot(x - 84, y - 88) > 7.4 ? 0.4 : -0.4) }).paint(ellipse(84, 88, 4, 4), G, { tone: 1.3 });
const letter = (p) => { scroll(p); p.paint(ellipse(83, 92, 4.4, 4.4), R, { tone: 0.8 }); };

// ---- 묶음

const man = (more) => person({ skin: M, frame: [21, 74, 12], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 12, wear: boubou(W, X), hat: kerchief(), ...more });
const dry = (more) => man({ skin: U, nose: 13, wear: draped(Z), hat: turban(Z, { tail: true }), ...more });
const plain = (more) => man({ wear: both(draped(Q), cowryRing), hat: clay(), ...more });
const river = (more) => man({ wear: both(draped(N), beads(C)), hat: plumed(W, N, W), ...more });
const lady = (more) => man({ frame: [20, 71, 11], brow: 0.4, open: 5, thick: 2, lash: true, nose: 11, hat: braids(), ...more });

export const EZANA = {
  // 금화의 머릿수건과 술 달린 옷, 얼굴 양옆의 밀 이삭
  ezana: man({ frame: [21, 75, 11], brow: 1, open: 5, thick: 3, mouth: 'calm', nose: 13, beard: 1, lip: 3, under: wheat, wear: both(boubou(X, C), both(goldRing, fringe)), hat: kerchief(W, G, { disc: true }) }),
  saizanaEZ: man({ frame: [20, 73, 11], brow: 1.2, open: 5, mouth: 'smile', beard: -3, wear: both(padded(C, X), charms), hat: kerchief(X, C), over: sword }),
  hadefaEZ: man({ frame: [19, 72, 10], brow: -0.4, open: 6, mouth: 'smile', nose: 11, under: bow, wear: both(boubou(C, X), beads(X)), hat: kerchief(C, X) }),
  gebraEZ: man({ lip: 3, frame: [23, 74, 15], brow: -0.8, open: 6, thick: 4, mouth: 'smile', wear: padded(L, X), hat: dome(I, { band: X }), over: roundShield(X) }),
  asgedaEZ: man({ frame: [22, 76, 13], brow: 1.6, open: 4, thick: 4, beard: 3, lip: 3, hair: I, wear: both(padded(V, C), charms), hat: kerchief(V, W, { hair: I }), over: spear }),
  senuEZ: man({ skin: U, frame: [19, 74, 9], brow: 0.6, open: 3, mouth: 'calm', nose: 13, under: bow, wear: draped(A), hat: bandOn(A) }),
  berekaEZ: man({ frame: [21, 72, 14], brow: -1.2, open: 6, mouth: 'smile', wear: draped(G, false), hat: turban(C, { jewel: X }), over: goadE }),
  hisbaEZ: man({ lip: 3, frame: [19, 75, 8], brow: -0.6, open: 4, thick: 2, mouth: 'calm', nose: 13, hair: I, beard: 2, wear: boubou(W, R), hat: both(turban(W), wrinkles), over: tally }),
  ameteEZ: lady({ frame: [21, 73, 11], brow: 0.6, wear: both(boubou(W, V), beads(R)), hat: hood(W, V), over: herb }),
  durEZ: dry({ lip: 2, frame: [20, 73, 11], brow: -1.4, open: 5, mouth: 'calm', wear: draped(D, false), hat: turban(D, { tail: true }), over: camelHead }),
  karmiEZ: man({ skin: M, frame: [20, 73, 11], brow: 0.8, open: 5, thick: 3, mouth: 'smile', wear: both(draped(A, false), cowryRing), hat: bandOn(C), over: reed }),
  // ---- 아그웨잣
  abaalkewoEZ: dry({ frame: [23, 75, 14], brow: 0.2, open: 4, thick: 4, mouth: 'smile', beard: 4, lip: 4, wear: both(boubou(Z, G, true), goldRing), hat: turban(Z, { tail: true, jewel: A }), over: sack }),
  saltHeadEZ: dry({ frame: [21, 73, 12], brow: 1.6, open: 5, hat: veiled(C), wear: padded(D, Z), over: saltBlock }),
  // ---- 사라네
  roadHeadEZ: plain({ frame: [22, 73, 14], brow: 1.8, open: 6, thick: 4, mouth: 'shout', wear: padded(L, Q), hat: clay({ feather: W }), over: spear }),
  saraneHeadEZ: plain({ frame: [23, 76, 14], brow: 1, open: 4, thick: 4, mouth: 'frown', beard: 4, lip: 3, wear: both(boubou(Q, G, true), charms), hat: clay({ horn: true }), over: roundShield(Q) }),
  saneEZ: plain({ frame: [20, 74, 10], brow: 1.4, open: 4, nose: 13, wear: both(draped(R), beads(W)), hat: plumed(R, W, R), over: spear }),
  sawanteEZ: plain({ frame: [21, 72, 13], brow: -0.8, open: 6, mouth: 'shout', under: bow, wear: both(draped(Y), cowryRing), hat: plumed(Y, B, Y) }),
  gemaEZ: plain({ frame: [25, 73, 17], brow: 0.6, open: 5, thick: 5, mouth: 'frown', beard: 1, wear: padded(V, L), hat: cowries(V), over: sword }),
  zahtanEZ: plain({ frame: [20, 75, 9], brow: 1.8, open: 3, thick: 3, hair: I, beard: 5, lip: 4, wear: both(boubou(INK.night, W), charms), hat: both(turban(INK.night, { tail: true }), wrinkles), over: spear }),
  alitaEZ: plain({ frame: [22, 75, 12], brow: 0.6, open: 4, thick: 4, mouth: 'calm', hair: I, beard: 3, lip: 3, wear: both(boubou(Q, W), goldRing), hat: clay({ hair: I }), over: cane }),
  // ---- 노바
  fordHeadEZ: river({ frame: [22, 73, 14], brow: 1.4, open: 6, thick: 4, mouth: 'shout', wear: padded(L, N), over: spear }),
  boastHeadEZ: river({ frame: [21, 72, 13], brow: -1.2, open: 5, mouth: 'smile', hat: bandOn(N), over: lyre }),
  danokoEZ: river({ frame: [23, 76, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', hair: I, beard: 5, lip: 4, wear: both(boubou(N, G, true), goldRing), hat: both(plumed(W, W, W), wrinkles), over: brick }),
  dagaleEZ: river({ frame: [24, 74, 16], brow: 2, open: 4, thick: 5, mouth: 'frown', beard: 1, wear: padded(B, N), hat: dome(L, { band: N }), over: roundShield(N) }),
  anakoEZ: river({ frame: [19, 73, 10], brow: 1, open: 5, under: bow, wear: both(draped(V), beads(N)), hat: plumed(N, W) }),
  hawariEZ: river({ skin: U, frame: [20, 74, 11], brow: 1.6, open: 4, mouth: 'shout', beard: -3, wear: draped(D), hat: turban(N, { tail: true }), over: spear }),
  karkaraEZ: river({ frame: [21, 76, 11], brow: 0.8, open: 3, thick: 4, mouth: 'calm', hair: E, beard: 4, lip: 4, wear: both(draped(C), goldRing), hat: both(white, both((p) => p.paint(limb(24, 31, 3, 72, 31, 3), N, { tone: 0.9 }), wrinkles)), over: spear }),
  // ---- 카수
  kasuHeadEZ: man({ frame: [21, 76, 11], brow: 0.8, open: 4, thick: 3, mouth: 'calm', hair: I, beard: 0, lip: 4, under: bow, wear: both(draped(C, false), goldRing), hat: both(dome(K, { band: G }), wrinkles) }),
  brickHeadEZ: man({ frame: [23, 73, 15], brow: -0.8, open: 6, thick: 4, mouth: 'shout', wear: padded(C, K), hat: dome(L, { band: K }), over: brick }),
  // ---- 이야기 속 사람들
  ousanasEZ: man({ frame: [20, 77, 8], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 14, hair: I, beard: 2, lip: 5, wear: both(boubou(R, C), goldRing), hat: both(kerchief(C, G, { disc: true, hair: I }), wrinkles), over: stool }),
  begaKingEZ: man({ skin: U, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 4, mouth: 'frown', beard: 0, lip: 3, wear: both(draped(J), cowryRing), hat: (p) => { p.paint(curve([[14, 62], [12, 36], [22, 12], [48, 0], [74, 12], [84, 36], [82, 62], [72, 52], [70, 34], [48, 26], [26, 34], [24, 52]]), INK.hair, { tone: 0.4, detail: frizz }); p.paint(limb(64, 8, 1.4, 80, -6, 1.2), C, { tone: 0.9 }); }, over: breads }),
  taklaEZ: man({ frame: [24, 73, 16], brow: -0.4, open: 4, thick: 4, mouth: 'smile', hair: I, beard: 1, wear: both(draped(O, false), charms), hat: bandOn(D, I), over: chisel }),
  merchantEZ: man({ skin: U, frame: [20, 74, 10], brow: -1.4, open: 5, mouth: 'frown', nose: 13, wear: boubou(INK.night, C), hat: turban(INK.night), over: scales }),
  frumentiusEZ: person({ skin: T, frame: [20, 75, 9], brow: -0.2, open: 4, thick: 2, mouth: 'smile', nose: 14, hair: I, beard: 4, lip: 4, wear: both(boubou(B, C), cross), hat: both(crop(I), jaw(I, 4)), over: lamps }),
  romanEZ: person({ skin: T, frame: [21, 73, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 15, lip: 3, wear: both(boubou(W, INK.crown), (p) => p.paint(ellipse(30, 82, 5, 5), G, { tone: 1.3 })), hat: crop(L), over: letter }),
  mangurtoEZ: man({ frame: [21, 76, 11], brow: -1, open: 4, thick: 3, mouth: 'frown', nose: 13, hair: E, beard: 5, lip: 4, wear: both(boubou(A, L, true), cowryRing), hat: both(white, wrinkles), over: cane }),
  yesakaEZ: river({ skin: U, frame: [19, 73, 9], brow: 0.6, open: 5, mouth: 'smile', nose: 13, wear: draped(D, false), hat: turban(C, { tail: true }), over: saltBlock }),
};
