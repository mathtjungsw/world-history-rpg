import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { make } from './portraits-alexander.js';
import { arrow, banded, both, caftan, cloak, furs, jar, kulah, lamellae, linen, purse, shaggy, spangen, trumpet, veiled } from './portraits-belisarius.js';
import { earrings, hood, kandys, turban } from './portraits-cyrus.js';
import { person } from './portraits-goryeo.js';
import { bow, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { folds, longHair, plaid, plumedHelmet, romanHelmet, torque } from './portraits-west.js';

// 수레나 편의 인물. 수레나의 화장한 얼굴과 메디아식 가르마, 다른 파르티아 사람의 덥수룩하게 뭉쳐 올린 앞머리는 플루타르코스의 크라수스 전 24장에 나온다.
// 얼굴과 옷, 손에 든 것은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, E = INK.silver, Y = INK.yellow;
const M = INK.parthia, O = INK.osroene, Q = INK.mithrid, Z = INK.armenia, J = INK.arab;
const wavy = (x, y) => (Math.floor(x + Math.sin(y * 0.35) * 2.4) % 4 === 0 ? -1.1 : 0.3);

// ---- 머리

// 한가운데를 갈라 양쪽으로 물결치게 빗고 가는 금띠를 두른 메디아식 머리
const parted = (hair, gem = R) => (p) => {
  for (const side of [-1, 1]) {
    p.paint(curve([[48, 9], [48 + side * 14, 9], [48 + side * 26, 20], [48 + side * 31, 42], [48 + side * 35, 62], [48 + side * 29, 72], [48 + side * 21, 66], [48 + side * 21, 46], [48 + side * 19, 32], [48 + side * 9, 24], [48, 17]]), hair, { tone: side < 0 ? 0.5 : 0.1, detail: wavy });
  }
  p.paint(limb(48, 9, 0.8, 48, 18, 0.8), L, { tone: 0.6 });
  p.paint(curve([[24, 31], [27, 24], [48, 17], [69, 24], [72, 31], [48, 22]]), G, { tone: 1.1 }).paint(ellipse(48, 19.6, 3.4, 4), gem, { tone: 1.3 });
  for (const x of [33, 40, 56, 63]) p.paint(ellipse(x, 22 + Math.abs(x - 48) * 0.22, 1.7, 1.8), W, { tone: 1.1 });
};
// 분을 바르고 눈가를 그린 얼굴. 뺨과 입술에 붉은 기를 둔다.
const painted = (p) => {
  for (const x of [35, 61]) for (const [dx, dy] of [[-3, 0], [-1, -1], [1, 0], [3, -1], [-2, 1], [0, 1], [2, 1]]) p.line(F, 2, x + dx, 57 + dy, x + dx, 57 + dy, 1);
  for (const side of [-1, 1]) p.line(B, 3, 48 + side * 17, 45, 48 + side * 21, 42, 1);
  p.paint(ellipse(48, 63.6, 4.4, 1.7), R, { tone: 1 });
};
// 이마 위로 덥수룩하게 뭉쳐 올린 앞머리
const bunched = (hair, band = null) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 16, 22], [48 + side * 30, 24], [48 + side * 36, 42], [48 + side * 32, 60], [48 + side * 22, 60], [48 + side * 21, 40]]), hair, { tone: side < 0 ? 0.4 : 0, detail: strands });
  p.paint(curve([[24, 36], [20, 22], [26, 12], [30, 0], [38, 4], [44, -7], [50, 1], [58, -7], [63, 3], [72, 2], [72, 13], [78, 22], [72, 36], [62, 29], [48, 33], [34, 29]]), hair, { tone: 0.6, detail: (x, y) => (Math.floor(x * 0.9 + Math.sin(y * 0.5) * 3) % 5 === 0 ? -1.4 : 0.3) });
  if (band) p.paint(limb(24, 28, 2, 72, 28, 2), band, { tone: 0.9 });
};
const lamellar = (metal, trim = M) => lamellae(metal, trim);

// ---- 손에 든 것

const drumB = (skin = C) => (p, team) => {
  p.paint(shape([[64, 74], [98, 70], [100, 98], [67, 104]], { round: 0.1 }), team, { tone: 0.6 }).paint(ellipse(81, 73, 17.4, 6, -6), skin, { tone: 1.1 });
  for (const [x, y] of [[68, 88], [76, 90], [85, 89], [94, 86]]) p.paint(ellipse(x, y, 2.6, 3), G, { tone: 1.2 });
  p.paint(limb(70, 50, 2, 82, 72, 2), L, { tone: 0.9 }).paint(ellipse(69, 48, 4, 4), C, { tone: 0.9 });
};
// 즉위식에서 씌우는 진주 두른 높은 관
const heldCrown = (p) => {
  p.paint(curve([[64, 98], [64, 80], [72, 68], [82, 64], [92, 68], [99, 80], [99, 96], [81, 92]]), M, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0.3) });
  for (let k = 0; k <= 8; k += 1) { const a = Math.PI * (k / 8); p.paint(ellipse(81.5 - Math.cos(a) * 17, 82 - Math.sin(a) * 17, 1.8, 1.8), W, { tone: 1.1 }); }
  p.paint(limb(64, 97, 2.8, 99, 95, 2.8), G, { tone: 1 }).paint(ellipse(82, 81, 4, 4.6), G, { tone: 1.3 }).paint(ellipse(82, 81, 1.8, 2.2), R, { tone: 1 });
};
// 활짝 펴 보인 손바닥
const palm = (ink) => (p) => {
  p.paint(limb(82, 104, 6.4, 82, 86, 5.6), ink, { tone: 0.2 }).paint(curve([[73, 70], [91, 68], [92, 84], [84, 90], [75, 87]]), ink, { tone: 0.7 });
  for (const [x, y, u, v] of [[75, 71, 73, 54], [80, 69, 79, 49], [85, 68, 86, 50], [90, 70, 93, 56], [75, 82, 66, 73]]) p.paint(limb(x, y, 2.6, u, v, 2), ink, { tone: 0.7 });
  p.line(ink, 0, 77, 78, 88, 76, 1).line(ink, 0, 78, 83, 86, 80, 1);
};
const arrowBundle = (p) => {
  for (const [dx, t] of [[0, 0.5], [6, 0.9], [12, 0.4], [18, 0.8], [24, 0.5]]) p.paint(limb(68 + dx, 66 - (dx % 12) * 0.5, 1.3, 74 + dx * 0.7, 104, 1.3), L, { tone: t }).paint(curve([[65 + dx, 66 - (dx % 12) * 0.5], [68 + dx, 54 - (dx % 12) * 0.5], [71 + dx, 66 - (dx % 12) * 0.5], [68 + dx, 72 - (dx % 12) * 0.5]]), W, { tone: 1, detail: strands });
  p.paint(limb(68, 88, 2.6, 95, 86, 2.6), R, { tone: 0.8 });
};
const goldBridle = (p) => {
  p.paint(curve([[66, 72], [70, 66], [92, 64], [97, 70], [94, 74], [72, 77]]), L, { tone: 0.8 });
  for (const x of [68, 95]) p.paint(ellipse(x, 82, 5.4, 6.4), G, { tone: 1.2 }).paint(ellipse(x, 82, 2.6, 3.6), L, { tone: 0.2 });
  p.paint(limb(70, 83, 2, 93, 82, 2), G, { tone: 1.3 }).paint(curve([[68, 88], [72, 98], [82, 104], [92, 98], [95, 88], [90, 96], [82, 100], [74, 96]]), L, { tone: 0.6 });
};
const fasces = (p) => {
  for (const [dx, t] of [[0, 0.4], [4, 0.9], [8, 0.6], [12, 0.3]]) p.paint(limb(78 + dx, 28, 2.2, 74 + dx, 104, 2.2), D, { tone: t });
  for (const y of [40, 58, 76, 94]) p.paint(limb(75, y, 2, 91, y - 1, 2), R, { tone: 0.9 });
  p.paint(curve([[88, 34], [99, 28], [102, 42], [98, 54], [88, 48]]), S, { tone: 1.1 });
};
const balance = (p) => {
  p.paint(limb(83, 56, 1.8, 83, 96, 1.8), G, { tone: 1 }).paint(limb(68, 62, 1.6, 98, 60, 1.6), G, { tone: 1.2 });
  for (const [x, y, heap] of [[70, 84, true], [96, 76, false]]) { for (const dx of [-5, 5]) p.line(G, 3, x, y - 22, x + dx, y, 1); p.paint(curve([[x - 8, y], [x + 8, y], [x + 4, y + 6], [x - 4, y + 6]]), G, { tone: 0.8 }); if (heap) for (const [u, v] of [[-3, -2], [2, -2], [0, -5]]) p.paint(ellipse(x + u, y + v, 2.8, 2.2), Y, { tone: 1.3 }); }
};
const letterRoll = (p) => { p.paint(shape([[69, 68], [94, 64], [97, 96], [72, 100]], { round: 0.1 }), C, { tone: 0.9, detail: (x, y) => (Math.floor(y + x * 0.16) % 5 === 0 && x > 74 && x < 92 ? -2 : 0.2) }); for (const y of [68, 99]) p.paint(limb(68, y, 2.4, 96, y - 4, 2.4), L, { tone: 0.8 }); };
const tragicMask = (p) => {
  p.paint(curve([[68, 58], [82, 48], [97, 57], [98, 80], [84, 99], [71, 86]]), C, { tone: 0.8 });
  p.paint(curve([[66, 62], [68, 50], [82, 42], [97, 50], [99, 62], [90, 55], [82, 53], [74, 56]]), INK.ginger, { tone: 0.6, detail: wavy });
  for (const x of [77, 90]) p.paint(ellipse(x, 68, 3.2, 3), B, { tone: 0.2 });
  p.paint(ellipse(84, 84, 5, 5.6), B, { tone: 0.2 }).line(L, 1, 72, 62, 80, 60, 1).line(L, 1, 87, 60, 95, 62, 1);
};
const lyre = (p) => {
  p.paint(curve([[68, 60], [66, 80], [74, 98], [88, 98], [98, 78], [95, 58], [92, 60], [93, 78], [86, 90], [76, 90], [71, 78], [72, 60]]), L, { tone: 0.9 }).paint(limb(66, 62, 1.8, 97, 60, 1.8), G, { tone: 1 });
  for (const x of [76, 80, 84, 88]) p.line(C, 4, x, 62, x, 90, 1);
};
const waterSkin = (p) => p.paint(curve([[70, 80], [80, 72], [94, 76], [98, 90], [90, 102], [74, 102], [67, 92]]), H, { tone: 0.5, detail: tuft }).paint(limb(80, 74, 3, 76, 64, 2.4), L, { tone: 0.8 }).paint(ellipse(75, 62, 3, 2.6), C, { tone: 0.8 });
const grapes = (p) => { p.paint(curve([[70, 70], [78, 60], [88, 62], [96, 70], [86, 76], [76, 76]]), V, { tone: 0.9, detail: strands }); for (const [x, y] of [[76, 80], [83, 79], [90, 80], [79, 87], [87, 87], [83, 94]]) p.paint(ellipse(x, y, 4.2, 4.4), INK.byzantium, { tone: 0.9 }); };
const needleCase = (p) => p.paint(shape([[70, 76], [96, 72], [98, 96], [72, 100]], { round: 0.15 }), L, { tone: 0.7 }).paint(limb(74, 82, 1, 92, 79, 1), S, { tone: 1.4 }).paint(limb(74, 87, 1, 92, 84, 1), S, { tone: 1.2 }).paint(limb(75, 93, 1.8, 94, 90, 1.8), W, { tone: 1 });
const bandage = (p) => p.paint(curve([[23, 36], [22, 24], [36, 15], [60, 15], [74, 24], [73, 36], [60, 28], [36, 28]]), C, { tone: 0.7, detail: (x, y) => (Math.floor(y + x * 0.3) % 5 === 0 ? -1 : 0.3) }).paint(ellipse(62, 24, 4.4, 3), R, { edge: false, tone: 0.3 });
// 활 짓는 틀에 끼운, 아직 시위를 걸지 않은 활
const unstrung = (p) => p.paint(curve([[96, 26], [88, 34], [82, 50], [86, 64], [82, 80], [86, 96], [94, 104], [90, 94], [87, 80], [91, 64], [87, 50], [92, 36]]), L, { tone: 0.9 }).paint(limb(85, 60, 3, 87, 70, 3), C, { tone: 0.9 }).paint(limb(95, 26, 2, 90, 32, 2), H, { tone: 1.2 });

// ---- 묶음

const par = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: B, beard: 5, lip: 6, wear: lamellar(S), hat: bunched(B), ...more });
const greek = (more) => make({ body: 'linen', skin: INK.skin, style: 'curls', whisker: 'short', hat: 'phrygian', metal: G, ...more });
const roman = (metal, look, face, more) => make({ body: 'iron', hat: romanHelmet, metal, look, face, ...more });
const line = (metal, look, face, more) => make({ body: 'iron', hat: plumedHelmet, metal, look, face, ...more });
// 원로원 집안의 젊은이가 걸친 겉옷
const young = (metal, look, face, more) => make({ body: 'bronze', style: 'curls', metal, look, face, ...more });
const gaul = (p, team) => { longHair(p, INK.ginger); plaid(p, V, team); torque(p); };

export const SURENA = {
  // 누구보다 크고 고운 얼굴, 분과 눈화장, 가운데로 가른 머리. 갑옷 위에 비단 겉옷
  surena: person({ skin: F, frame: [18, 75, 8], brow: 0.9, open: 5, thick: 2, mouth: 'smile', nose: 14, hair: B, chin: 1, lip: 3, lash: true, under: bow, wear: cloak(M, G, lamellae(G, M)), hat: both(parted(B), painted, earrings) }),
  sillaces: par({ skin: U, frame: [22, 75, 13], brow: 1.8, mouth: 'frown', beard: 7, hair: I, hat: bunched(I, R), wear: lamellar(I, R), under: spear, over: scarred(60, 52) }),
  pomaxathres: par({ frame: [24, 74, 15], brow: 2.2, open: 5, thick: 5, mouth: 'shout', beard: 6, wear: furs(M, H), hat: bunched(B, G), under: scimitar }),
  vagises: par({ skin: T, frame: [20, 76, 9], brow: -0.4, open: 3, thick: 3, mouth: 'smile', beard: 14, hair: W, lip: 6, wear: caftan(N, E), hat: both(kulah({ cloth: N, band: E, hair: W }), wrinkles), over: palm(T) }),
  // 사람도 말도 쇠비늘. 턱까지 쇠그물로 덮었다
  cataphractSu: par({ frame: [23, 74, 14], brow: 1.6, open: 4, thick: 4, beard: null, lip: null, wear: lamellae(S, G), hat: veiled(S, G), under: spear }),
  cousinSu: par({ skin: F, frame: [19, 73, 10], brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 13, beard: null, lip: 3, wear: caftan(M, W), hat: banded(L, G), under: bow, over: arrow }),
  camelKeeperSu: par({ skin: U, frame: [20, 74, 11], brow: -0.2, open: 5, mouth: 'smile', beard: 3, wear: linen(D), hat: turban(C), over: arrowBundle }),
  drummerSu: par({ skin: T, frame: [21, 73, 12], brow: 1, open: 3, mouth: 'calm', beard: 4, wear: kandys(M, G), hat: kulah({ cloth: R, band: G, hair: B }), over: drumB() }),
  grandDrummer: par({ skin: U, frame: [22, 74, 13], brow: -0.6, open: 3, thick: 4, mouth: 'smile', beard: 9, hair: E, lip: 8, wear: furs(L, H), hat: both(shaggy(L, H), wrinkles), over: goldBridle }),
  bowyerSu: par({ skin: T, frame: [20, 75, 10], brow: 0.8, open: 3, thick: 2, mouth: 'calm', beard: 7, hair: L, wear: linen(V), hat: banded(L, D), over: unstrung }),
  healerSu: par({ skin: T, frame: [20, 74, 10], brow: -0.4, open: 4, thick: 2, mouth: 'smile', nose: 12, beard: null, lip: null, hair: I, lash: true, wear: linen(C), hat: hood(A), over: needleCase }),
  abgarOs: par({ skin: T, frame: [21, 73, 11], brow: 0.2, open: 3, thick: 2, mouth: 'smile', beard: 6, lip: 7, wear: both(caftan(O, G), earrings), hat: kulah({ cloth: O, ball: W, hair: B, mark: V }), under: purse }),
  alchaudonius: par({ skin: U, frame: [20, 75, 10], brow: 1.4, open: 3, mouth: 'smile', beard: 5, wear: cloak(J, null), hat: turban(J), under: spear }),
  mithridatesP: par({ skin: F, frame: [22, 76, 13], brow: 2, open: 4, thick: 3, mouth: 'frown', beard: 8, hair: L, wear: caftan(Q, G), hat: kulah({ cloth: Q, band: W, ball: G, hair: L }) }),
  exileRider: par({ skin: U, frame: [22, 74, 14], brow: 2, open: 4, mouth: 'shout', beard: 3, wear: lamellae(I, Q), hat: spangen({ metal: I, band: Q, plume: Q }), under: bow }),
  wallGreek: greek({ whisker: 'full', long: 3, hair: I, face: { wide: 22, chin: 75, jaw: 14 }, look: { brow: 1.6, open: 4, thick: 4, mouth: 'frown' }, behind: ['spear'], extra: ['wrinkles', 'shield'] }),
  gateGreek: greek({ body: 'bronze', skin: T, hair: B, face: { wide: 23, jaw: 15 }, look: { brow: 2.2, open: 4, mouth: 'shout' }, hat: 'crested', metal: S }),
  archerGreek: greek({ body: 'plain', whisker: 'goat', long: 1, hair: L, face: { wide: 19, jaw: 9 }, look: { brow: 0.2, open: 5, thick: 2, mouth: 'smile' }, hat: 'petasos', behind: ['bow'] }),
  garrisonRoman: roman(I, { brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13 }, { wide: 22, chin: 75, jaw: 14 }, { hair: I, skin: T, extra: ['wrinkles'] }),
  gateRoman: line(S, { brow: 2.4, open: 4, thick: 4, mouth: 'shout' }, { wide: 23, jaw: 15 }, { skin: T, behind: ['spear'], extra: ['scar'] }),
  scoutRoman: line(G, { brow: 0.4, open: 6, thick: 2, mouth: 'shout' }, { wide: 19, jaw: 10 }, { skin: U, body: 'plain', behind: ['spear'] }),
  frontCenturion: roman(S, { brow: 2, open: 3, thick: 5, mouth: 'frown', nose: 13 }, { wide: 24, chin: 75, jaw: 16 }, { skin: T, extra: ['scar', 'ornament'] }),
  lightRoman: make({ body: 'plain', skin: T, hair: L, style: 'crop', whisker: 'short', look: { brow: 1, open: 5, mouth: 'shout' }, face: { wide: 20, jaw: 11 }, hat: 'band', behind: ['javelins'] }),
  rustius: roman(G, { brow: -0.4, open: 5, thick: 2, mouth: 'smile', nose: 13 }, { wide: 21, chin: 73, jaw: 12 }, { skin: F, extra: ['scroll'] }),
  censorinus: young(S, { brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 14 }, { wide: 19, chin: 74, jaw: 9 }, { hair: INK.hair, skin: F, extra: ['scroll'] }),
  megabacchus: young(I, { brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 12 }, { wide: 25, chin: 74, jaw: 17 }, { hair: INK.ginger, skin: INK.skin, extra: ['shield'] }),
  gaulRider: person({ skin: F, frame: [22, 74, 13], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 13, hair: INK.ginger, lip: 11, wear: gaul, hat: (p) => { hairline(p, 32, INK.ginger); p.paint(ellipse(48, 24, 25, 18), G, { clip: (x, y) => y < 31, tone: 0.4 }).paint(limb(23, 31, 2.8, 73, 31, 2.8), G, { tone: 0.9 }).paint(ellipse(48, 5, 4, 5), R, { tone: 0.9 }); }, under: spear }),
  archerRoman: make({ body: 'plain', skin: U, hair: B, style: 'curls', whisker: 'goat', long: 0, look: { brow: 1.4, open: 4, mouth: 'frown' }, face: { wide: 20, jaw: 11 }, hat: 'phrygian', metal: L, behind: ['bow'] }),
  octaviusLeg: roman(G, { brow: 1.6, open: 4, thick: 4, mouth: 'calm', nose: 14 }, { wide: 21, chin: 76, jaw: 13 }, { hair: L, extra: ['shield'] }),
  petronius: line(G, { brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 13 }, { wide: 20, chin: 74, jaw: 11 }, { body: 'steel', skin: T, hair: INK.hair }),
  // 크라수스와 가장 닮은 포로. 같은 흰머리에 놀란 눈
  paccianus: make({ body: 'plain', style: 'crop', hair: I, face: { wide: 23, chin: 74, jaw: 16 }, look: { brow: -1.4, open: 6, thick: 3, mouth: 'frown' }, extra: ['wrinkles'] }),
  // 두 형제가 나란히. 뒤에 아우의 투구가 보인다
  roscius: person({ skin: INK.skin, frame: [20, 75, 11], brow: 0.6, open: 5, thick: 3, mouth: 'calm', nose: 13, under(p, team) { p.paint(ellipse(84, 56, 15, 18), INK.skin, { tone: 0 }).paint(ellipse(86, 44, 17, 14), S, { tone: 0.2 }).paint(limb(71, 49, 2, 99, 48, 2), G, { tone: 0.7 }).paint(curve([[80, 32], [86, 16], [94, 30]]), team, { tone: 0.6, detail: strands }).paint(curve([[70, 104], [74, 78], [96, 74], [104, 104]]), team, { tone: 0, detail: folds }); }, wear: (p, team) => { p.paint(curve([[6, 104], [10, 84], [30, 74], [62, 74], [76, 84], [80, 104]]), I, { tone: 0.4 }).paint(curve([[4, 104], [8, 84], [26, 73], [44, 78], [34, 104]]), team, { tone: 0.4, detail: folds }); }, hat: (p, team) => plumedHelmet(p, team, S) }),
  vargunteius: roman(I, { brow: 2.2, open: 4, thick: 5, mouth: 'shout', nose: 13 }, { wide: 23, chin: 75, jaw: 15 }, { skin: T, hair: I, extra: ['scar'] }),
  lictorSu: person({ skin: INK.skin, frame: [23, 75, 15], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 12, wear: linen(R), hat: (p) => hairline(p, 29, L), over: fasces }),
  // ---- 이야기 인물
  grandfatherSu: par({ skin: T, frame: [20, 77, 9], brow: 0, open: 3, thick: 4, mouth: 'smile', nose: 15, beard: 15, hair: W, lip: 8, wear: cloak(M, E, caftan(M, E)), hat: both(banded(W, G), wrinkles), over: heldCrown }),
  orodes: par({ skin: F, frame: [23, 75, 14], brow: 1.4, open: 3, thick: 3, mouth: 'calm', beard: 9, hair: L, lip: 8, wear: both(caftan(R, G), earrings), hat: kulah({ cloth: M, band: G, ball: R, hair: L, mark: R }) }),
  artavasdes: person({ skin: F, frame: [20, 74, 10], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 14, hair: B, beard: 4, lip: 4, wear: caftan(Z, G), hat: (p) => { hairline(p, 33, B); for (const x of [28, 38, 48, 58, 68]) p.paint(shape([[x - 5, 30], [x, 0], [x + 5, 30]], { round: 0.05 }), Z, { tone: 0.8 }); p.paint(limb(24, 29, 3, 72, 29, 3), G, { tone: 1 }).paint(ellipse(48, 17, 4.4, 4.4), G, { tone: 1.3 }).paint(ellipse(48, 17, 1.8, 1.8), W, { tone: 1.2 }); }, over: letterRoll }),
  andromachus: make({ body: 'plain', skin: T, hair: L, whisker: 'goat', long: 2, face: { wide: 19, chin: 76, jaw: 8 }, look: { brow: -1, open: 3, thick: 2, mouth: 'smile', nose: 14 }, hat: 'petasos', behind: ['torch'] }),
  interpreterSu: par({ skin: T, frame: [18, 73, 9], brow: 0, open: 6, thick: 2, mouth: 'shout', nose: 12, beard: null, lip: 2, wear: caftan(A, W), hat: banded(B, A), over: letterRoll }),
  greekHalf: par({ skin: INK.skin, frame: [20, 73, 11], brow: 0.4, open: 5, thick: 2, mouth: 'calm', nose: 13, beard: 1, hair: INK.ginger, lip: 2, wear: linen(M), hat: bunched(INK.ginger, C) }),
  hieronymus: make({ body: 'himation', style: 'curls', hair: I, whisker: 'full', long: 2, face: { wide: 20, jaw: 11 }, look: { brow: -1.6, open: 5, thick: 2, mouth: 'shout' }, extra: ['bow'] }),
  woundedRoman: person({ skin: F, frame: [20, 74, 12], brow: -1, open: 4, thick: 2, mouth: 'frown', nose: 12, beard: 0, hair: L, wear: linen(R), hat: (p) => { hairline(p, 30, L); bandage(p); }, over: waterSkin }),
  elderSel: make({ body: 'himation', style: 'crop', hair: W, whisker: 'full', long: 8, face: { wide: 20, chin: 75, jaw: 10 }, look: { brow: -0.2, open: 3, thick: 3, mouth: 'smile', nose: 14 }, extra: ['wrinkles', 'scroll'] }),
  singerSel: person({ skin: INK.skin, frame: [18, 72, 9], brow: -0.4, open: 6, thick: 1, mouth: 'smile', nose: 11, hair: L, lash: true, wear: linen(Y), hat: both(banded(L, V), earrings), over: lyre }),
  jasonTralles: person({ skin: INK.skin, frame: [20, 74, 11], brow: 1, open: 5, thick: 2, mouth: 'shout', nose: 13, hair: B, wear: cloak(V, G), hat: (p) => { hairline(p, 30, B); for (const side of [-1, 1]) for (let k = 0; k < 5; k += 1) p.paint(ellipse(48 + side * (4 + k * 5), 19 + k * k * 0.8, 5, 2.8, side * (16 + k * 13)), V, { tone: 1 }); for (const x of [36, 60]) p.paint(ellipse(x, 24, 3, 3.4), INK.byzantium, { tone: 1 }); }, over: tragicMask }),
  captiveMerv: person({ skin: U, frame: [21, 75, 13], brow: -0.4, open: 3, thick: 4, mouth: 'smile', nose: 13, hair: W, beard: 3, lip: 4, wear: linen(D), hat: both((p) => hairline(p, 28, W), wrinkles), over: grapes }),
  egnatius: line(I, { brow: -0.8, open: 6, thick: 3, mouth: 'shout', nose: 13 }, { wide: 20, chin: 74, jaw: 11 }, { body: 'steel', hair: INK.hair, skin: F }),
};
