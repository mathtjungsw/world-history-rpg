import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { bow } from './portraits-caocao.js';
import { both, javelins, purse } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { gun } from './portraits-nurhaci.js';
import { book, scimitar, spear, wrinkles } from './portraits-saladin.js';
import { beads, boubou, braids, charms, cowries, cowryRing, crop, dome, draped, goldRing, padded, plumed, scroll, turban, veiled, wrap } from './portraits-sundiata.js';
import { herbs, hideShield, key, staff } from './portraits-yusuf.js';
import { blade, desert, drum, harpoon, lady, man, maneHelm, net, skull, strawHat, tallHat } from './portraits-sonniali.js';

// 이드리스 알로마 편의 인물. 남은 초상이 없어 생김새와 옷의 색, 손에 든 물건은 모두 게임용 각색이다.
// 누빈 솜갑옷과 가죽 방패, 총과 나팔은 이븐 푸르투의 두 책에 나온다. 옷의 모양은 뒷날의 보르누와 카넴, 만다라의 차림까지 참고했다.

const M = INK.mahogany, U = INK.umber, T = INK.tan, L = INK.leather, G = INK.bronze, W = INK.snow, I = INK.iron, B = INK.black, R = INK.rome, C = INK.cream, H = INK.horse, A = INK.water, V = INK.leaf, N = INK.night, D = INK.adobe, E = INK.silver, Y = INK.yellow, S = INK.stone;
const O = INK.bornu, F = INK.ngafata, K = INK.amsaka, X = INK.kano, Q = INK.tuareg, J = INK.tubu, P = INK.mandara, Z = INK.ngizim, MK = INK.makari, BL = INK.bulala, KN = INK.kenaniyya;
const grey = { hair: I }, white = { hair: E };
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 손에 든 것

const axe = (p) => p.paint(limb(64, 104, 2.4, 76, 34, 2.2), H, { tone: 0.8 }).paint(curve([[74, 32], [86, 24], [95, 34], [93, 50], [84, 46], [74, 46]]), I, { tone: 1.2 }).paint(limb(90, 27, 1, 93, 48, 1), W, { tone: 1 });
const hammer = (p) => p.paint(limb(67, 104, 2.4, 77, 60, 2.2), H, { tone: 0.8 }).paint(shape([[64, 50], [91, 45], [94, 58], [67, 63]], { round: 0.1 }), I, { tone: 0.8 }).paint(limb(67, 53, 1, 90, 48, 1), W, { tone: 0.8 });
const trumpet = (p) => p.paint(limb(62, 94, 2, 88, 26, 2.4), G, { tone: 1.1 }).paint(shape([[84, 28], [92, 31], [101, 10], [86, 5]], { round: 0.1 }), G, { tone: 1.3 }).paint(ellipse(93.6, 7.6, 7.6, 3.2, 18), B, { tone: 0.3 }).paint(limb(70, 74, 2.8, 73, 66, 2.8), O, { tone: 0.8 });
const horn = (p) => p.paint(curve([[56, 98], [64, 86], [76, 80], [84, 66], [89, 46], [96, 50], [94, 72], [82, 92], [66, 102]]), H, { tone: 0.8 }).paint(ellipse(92.6, 48, 4.4, 2.6, 20), B, { tone: 0.3 }).paint(limb(74, 82, 1.6, 80, 90, 1.6), C, { tone: 0.8 });
const helmet = (p) => p.paint(curve([[62, 98], [63, 80], [72, 68], [82, 64], [92, 68], [100, 80], [100, 98], [91, 92], [72, 92]]), I, { tone: 1.3 }).paint(limb(63, 88, 2, 100, 88, 2), G, { tone: 1.2 }).paint(shape([[79, 66], [82, 50], [85, 66]], { round: 0.2 }), G, { tone: 1.3 }).paint(ellipse(82, 79, 3.6, 3.6), R, { tone: 1.2 });
const stone = (p) => p.paint(curve([[64, 90], [66, 76], [78, 68], [94, 72], [100, 86], [95, 100], [74, 103]]), S, { tone: 0.8, detail: (x, y) => (mod(x + y * 1.7, 13) === 0 ? -0.8 : 0.2) });
const stake = (p) => { for (const [x, y] of [[69, 62], [81, 54], [93, 60]]) p.paint(shape([[x - 5, 106], [x - 5, y + 9], [x, y], [x + 5, y + 9], [x + 5, 106]], { round: 0.05 }), H, { tone: 0.8 }); p.paint(limb(62, 82, 1.8, 101, 80, 1.8), INK.bamboo, { tone: 1 }); };
const sack = (p) => p.paint(curve([[70, 78], [92, 78], [97, 92], [93, 104], [68, 104], [64, 92]]), C, { tone: 0.1, detail: (x) => (mod(x, 9) === 0 ? -0.9 : 0.1) }).paint(limb(70, 79, 2.2, 92, 79, 2.2), L, { tone: 0.8 }).paint(limb(74, 90, 1, 88, 94, 1), L, { tone: 0.5 });
const torch = (p) => p.paint(limb(78, 104, 2.8, 83, 62, 2.6), H, { tone: 0.7 }).paint(curve([[74, 62], [70, 46], [80, 24], [86, 36], [94, 42], [94, 58], [88, 64]]), INK.dawn, { tone: 1.2, edge: false }).paint(curve([[79, 60], [77, 50], [83, 38], [89, 50], [88, 60]]), Y, { tone: 1.6, edge: false });
const paper = (p) => p.paint(shape([[62, 76], [96, 72], [100, 100], [65, 104]], { round: 0.05 }), C, { tone: 0.9 }) && [0, 1, 2, 3, 4].forEach((k) => p.paint(limb(69, 81 + k * 4, 0.7, 91 - (k % 2) * 6, 78.6 + k * 4, 0.7), N, { tone: 0.3 }));
const quill = (p) => { paper(p); p.paint(limb(88, 90, 1, 97, 62, 0.9), INK.bamboo, { tone: 1 }); };
const bell = (cloth) => (p, team) => p.paint(ellipse(82, 92, 18, 13), H, { tone: 0.8 }).paint(ellipse(82, 82, 18, 6), C, { tone: 1 }).paint(limb(65, 88, 1.4, 99, 88, 1.4), cloth ?? team, { tone: 1 }).paint(limb(72, 64, 1.8, 82, 81, 2.4), H, { tone: 1 });
const goat = (p) => p.paint(curve([[66, 104], [68, 86], [76, 78], [90, 78], [100, 86], [99, 94], [88, 96], [84, 104]]), C, { tone: 0.6 }).paint(curve([[78, 80], [76, 66], [84, 58], [82, 68], [84, 79]]), H, { tone: 0.7 }).paint(curve([[86, 79], [88, 66], [96, 60], [92, 70], [91, 80]]), H, { tone: 0.8 }).paint(ellipse(87, 85, 1.8, 1.8), B, { tone: 0.2 }).paint(limb(97, 95, 1.6, 96, 102, 0.8), C, { tone: 0.2 });
const cow = (p) => p.paint(curve([[70, 104], [70, 88], [76, 78], [92, 78], [100, 90], [99, 100], [88, 104]]), H, { tone: 0.9 }).paint(curve([[77, 80], [67, 74], [66, 62], [71, 60], [73, 70], [82, 76]]), W, { tone: 0.8 }).paint(curve([[90, 79], [98, 73], [100, 61], [96, 59], [93, 68], [86, 75]]), W, { tone: 0.9 }).paint(ellipse(84, 88, 1.8, 1.8), B, { tone: 0.2 }).paint(ellipse(94, 98, 4.4, 3), M, { tone: 1.1 });
const camel = (p) => p.paint(curve([[60, 104], [66, 84], [76, 74], [92, 74], [103, 82], [101, 90], [84, 91], [79, 104]]), INK.ginger, { tone: 0.7 }).paint(ellipse(77, 74, 3, 4, -20), INK.ginger, { tone: 0.5 }).paint(ellipse(87, 80, 1.8, 1.6), B, { tone: 0.2 }).paint(limb(80, 89, 1.4, 99, 87, 1.2), R, { tone: 0.8 });
const jar = (p) => p.paint(curve([[68, 104], [63, 92], [70, 80], [75, 74], [89, 74], [94, 80], [101, 92], [96, 104]]), D, { tone: 0.8, detail: (x, y) => (mod(y, 9) === 0 ? 0.9 : 0) }).paint(ellipse(82, 74, 8, 2.8), B, { tone: 0.3 });
const rope = (p) => { for (const y of [84, 91, 98]) p.paint(ellipse(81, y, 18, 5), INK.bamboo, { tone: 0.8 }).paint(ellipse(81, y - 0.6, 12, 2.4), L, { tone: 0.3 }); p.paint(limb(97, 82, 1.8, 92, 58, 1.8), INK.bamboo, { tone: 0.9 }); };
const lamp = (p) => p.paint(curve([[66, 92], [94, 92], [89, 101], [71, 101]]), G, { tone: 0.9 }).paint(curve([[80, 90], [75, 82], [80, 70], [85, 82]]), Y, { tone: 1.2 }).paint(ellipse(80, 84, 2.4, 4), W, { tone: 1.2 });

// ---- 머리와 몸

const quiltHelm = (ink = null, tip = G) => (p, team) => p.paint(curve([[20, 60], [20, 22], [32, 8], [48, 3], [64, 8], [76, 22], [76, 60], [71, 40], [62, 28], [48, 26], [34, 28], [25, 40]]), ink ?? team, { tone: 0.6, detail: (x, y) => (mod(x + y, 9) === 0 || mod(x - y, 9) === 0 ? -1.1 : 0.4) }).paint(shape([[44, 6], [48, -10], [52, 6]], { round: 0.2 }), tip, { tone: 1 });
const leaves = (ink = V) => (p) => { crop()(p); for (const [x, t] of [[28, -12], [35, -5], [42, -2], [49, 2], [56, 4], [63, 8], [69, 12]]) p.paint(curve([[x - 3, 31], [x - 3 + t * 0.4, 20], [x + t, 8], [x + 3 + t * 0.4, 20], [x + 3, 31]]), ink, { tone: 0.8 }); p.paint(limb(25, 31, 2.2, 71, 31, 2.2), L, { tone: 0.8 }); };
const mudSplash = (p) => { for (const [x, y, r] of [[31, 40, 6], [64, 60, 7], [40, 64, 5], [58, 37, 4], [30, 90, 8], [54, 98, 9], [70, 84, 7]]) p.paint(ellipse(x, y, r, r * 0.7, x), D, { tone: 0.3, edge: false }); };
const horned = (ink) => (p, team) => { dome(I, { band: ink })(p, team); p.paint(shape([[44, 4], [48, -14], [52, 4]], { round: 0.2 }), I, { tone: 1.2 }); };
// 어린 날의 짧은 머리, 순례 앞뒤의 터번, 늙은 날의 흰 수염
const heroHat = (p, team) => (p.age === 'young' ? turban(O, { jewel: G }) : both(turban(W, { tail: true, jewel: O }), (q) => q.paint(curve([[36, 8], [40, -2], [48, -6], [56, -2], [60, 8], [48, 4]]), O, { tone: 0.8 })))(p, team);
const hero = (more) => man({ frame: [22, 74, 13], brow: 0.8, open: 5, thick: 4, mouth: 'smile', nose: 13, wear: both(padded(O, G), goldRing), hat: heroHat, over: blade, ...more });
const heroYoung = hero({ beard: 1, lip: 2, brow: 0.4, open: 6 }), heroGrown = hero({ beard: 5, lip: 4 }), heroOld = hero({ beard: 8, lip: 5, ...white, hat: both(heroHat, wrinkles), over: staff });

const umber = (more) => person({ skin: U, frame: [20, 74, 11], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 14, hair: INK.hair, ...more });
const woods = (more) => man({ brow: 1.2, beard: 2, lip: 3, wear: both(draped(F), charms), hat: leaves(), ...more });
const ngizim = (more) => man({ brow: 1.4, beard: 3, lip: 3, wear: both(draped(Z), cowryRing), hat: cowries(Z), ...more });
const tubu = (more) => desert({ brow: 1.4, wear: both(boubou(J, C), charms), hat: veiled(J), ...more });
const rider = (more) => man({ brow: 1.4, beard: 4, lip: 4, wear: both(padded(BL, W), goldRing), hat: horned(BL), ...more });

export const ALOOMA = {
  // 보르누
  alooma: (p, team) => ({ young: heroYoung, elder: heroOld }[p.age] ?? heroGrown)(p, team),
  kursuBO: man({ frame: [23, 75, 14], brow: 1.4, thick: 5, mouth: 'smile', nose: 13, beard: 6, lip: 5, ...grey, wear: both(padded(O, Y), goldRing), hat: turban(Y, { jewel: O }), over: spear }),
  harunBO: man({ frame: [21, 74, 12], brow: 1, open: 5, mouth: 'calm', nose: 14, beard: 3, lip: 3, wear: both(padded(C, O), goldRing), hat: turban(O, { tail: true }), over: scimitar }),
  biriBO: man({ frame: [23, 75, 14], brow: 0.4, thick: 4, mouth: 'smile', nose: 12, beard: 7, lip: 4, ...white, wear: both(boubou(D, O), goldRing), hat: both(turban(C), wrinkles), over: key }),
  gasmaBO: man({ frame: [20, 72, 12], brow: -0.2, open: 6, thick: 3, mouth: 'smile', nose: 11, wear: both(padded(O, W), charms), hat: dome(H, { band: O }), over: spear }),
  bumaBO: man({ frame: [24, 74, 16], brow: 1.6, thick: 5, mouth: 'frown', nose: 12, beard: 4, lip: 4, wear: both(padded(L, O), cowryRing), hat: dome(I, { band: O }), over: hideShield(O) }),
  kadaiBO: man({ frame: [22, 75, 13], brow: 0.2, open: 5, mouth: 'frown', nose: 13, beard: 4, lip: 3, wear: both(padded(O, N), goldRing), hat: turban(N, { jewel: Y }), over: blade }),
  hirimaBO: man({ frame: [20, 73, 11], brow: 1, mouth: 'calm', nose: 12, beard: 2, lip: 2, under: bow, wear: both(draped(O), charms), hat: turban(C) }),
  mulimaBO: man({ frame: [22, 74, 14], brow: 1.2, mouth: 'smile', nose: 12, beard: 3, lip: 4, wear: both(padded(X, O), charms), hat: dome(O, { band: Y }), over: spear }),
  yerimaBO: man({ frame: [20, 74, 11], brow: 0.8, open: 5, mouth: 'calm', nose: 13, chin: 4, lip: 2, wear: both(padded(C, V), goldRing), hat: turban(V, { tail: true }), over: javelins }),
  axeBO: man({ frame: [24, 73, 16], brow: 0, open: 5, thick: 4, mouth: 'smile', nose: 11, beard: 3, lip: 3, wear: draped(O, false), hat: strawHat(), over: axe }),
  gunBO: man({ frame: [21, 72, 12], brow: -0.4, open: 6, thick: 3, mouth: 'calm', nose: 11, chin: 2, wear: both(padded(O, C), charms), hat: skull(O, W), over: gun }),
  turkBO: person({ skin: T, frame: [21, 75, 12], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 16, beard: 2, lip: 7, hair: INK.hair, wear: boubou(R, G), hat: turban(W, { jewel: R }), over: gun }),
  fartuaBO: umber({ frame: [20, 75, 10], brow: 0.2, open: 5, mouth: 'smile', nose: 15, beard: 7, lip: 4, ...grey, wear: both(boubou(W, O), beads(H)), hat: turban(W, { tail: true }), over: quill }),
  umarBO: man({ frame: [22, 74, 13], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 5, lip: 4, wear: both(boubou(V, W), beads(C)), hat: skull(W, V), over: herbs }),
  drumBO: man({ frame: [22, 72, 14], brow: 0.4, open: 6, mouth: 'shout', nose: 11, beard: 1, wear: both(boubou(Y, O, true), charms), hat: plumed(O, W, O), over: drum(O) }),
  yamtaBO: man({ frame: [22, 76, 12], brow: 1.4, open: 3, mouth: 'smile', nose: 13, beard: 8, lip: 5, ...white, wear: both(draped(D), cowryRing), hat: both(cowries(H), wrinkles), over: spear }),
  nasarBO: man({ frame: [23, 72, 15], brow: -0.2, open: 5, mouth: 'smile', nose: 11, beard: 2, lip: 2, wear: both(boubou(O, Y), goldRing), hat: skull(Y, O), over: trumpet }),
  kuyamBO: desert({ frame: [19, 74, 10], brow: -0.4, open: 4, mouth: 'frown', beard: 2, lip: 2, wear: boubou(C, O), hat: veiled(O), over: camel }),
  meydelaBO: man({ frame: [21, 73, 12], brow: 1.8, open: 5, thick: 5, mouth: 'smile', nose: 12, beard: 3, lip: 3, wear: both(padded(O, G), charms), hat: quiltHelm(O), over: scimitar }),
  hannuBO: man({ frame: [19, 73, 10], brow: 1.2, open: 4, mouth: 'calm', nose: 13, chin: 3, under: bow, wear: both(padded(H, O), charms), hat: dome(H, { band: O }) }),
  semhBO: man({ frame: [25, 73, 17], brow: 1, thick: 5, mouth: 'calm', nose: 11, beard: 4, lip: 4, wear: draped(O, false), hat: crop(), over: hideShield(O) }),
  kuluymaBO: man({ frame: [21, 72, 13], brow: -0.6, open: 6, mouth: 'smile', nose: 11, beard: 1, lip: 2, wear: both(padded(O, W), goldRing), hat: turban(O), over: helmet }),
  aishaBO: umber({ frame: [19, 72, 10], brow: 0, open: 6, thick: 2, mouth: 'calm', nose: 12, chin: 1, wear: boubou(C, O), hat: skull(W, O), over: book }),
  birBO: man({ frame: [21, 72, 12], brow: 0.8, open: 6, thick: 4, mouth: 'calm', nose: 12, beard: 1, lip: 1, wear: both(padded(O, Y), goldRing), hat: turban(C, { jewel: O }), over: spear }),
  delatuBO: man({ frame: [23, 74, 15], brow: -0.8, open: 6, thick: 4, mouth: 'shout', nose: 12, beard: 5, lip: 4, wear: both(padded(D, O), cowryRing), hat: dome(I, { band: Y }), over: hideShield(Y) }),
  // 이야기 속 사람들
  motherBO: lady({ frame: [20, 73, 11], brow: -0.4, open: 5, mouth: 'calm', nose: 12, wear: both(boubou(BL, W, true), beads(C)), hat: wrap(BL) }),
  aisaBO: lady({ frame: [21, 75, 12], brow: 1, open: 4, mouth: 'smile', nose: 13, ...grey, wear: both(boubou(O, Y, true), goldRing), hat: both(wrap(Y, { knot: 2 }), wrinkles), over: key }),
  judgeBO: umber({ frame: [21, 76, 11], brow: 0.8, open: 3, mouth: 'frown', nose: 15, beard: 9, lip: 4, ...white, wear: boubou(W, N), hat: both(turban(W), wrinkles), over: scroll }),
  salihBO: man({ frame: [19, 76, 10], brow: 0.2, open: 4, mouth: 'calm', nose: 13, beard: 4, lip: 2, ...grey, wear: draped(N, false), hat: skull(N, L), over: staff }),
  hannoBO: umber({ frame: [19, 76, 9], brow: -0.8, open: 4, mouth: 'frown', nose: 14, beard: 6, lip: 3, ...grey, wear: both(boubou(KN, L), beads(C)), hat: turban(C), over: staff }),
  cousinBO: man({ frame: [22, 74, 13], brow: 0, open: 5, mouth: 'smile', nose: 13, beard: 5, lip: 4, wear: both(boubou(BL, Y), goldRing), hat: turban(BL, { jewel: Y, tail: true }), over: paper }),
  envoyBO: person({ skin: T, frame: [21, 76, 11], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 17, beard: 6, lip: 6, hair: INK.hair, wear: boubou(V, Y), hat: turban(W, { jewel: V }), over: scroll }),
  mandaraBO: man({ frame: [19, 71, 12], brow: -0.8, open: 7, thick: 3, mouth: 'calm', nose: 10, wear: both(boubou(P, G), goldRing), hat: skull(P, G) }),
  girlBO: lady({ frame: [20, 70, 13], brow: -0.6, open: 7, mouth: 'smile', nose: 9, wear: both(boubou(Y, O), beads(O)), hat: braids(), over: lamp }),
  grandBO: lady({ frame: [20, 75, 11], brow: 0.2, open: 3, mouth: 'smile', nose: 13, ...white, wear: both(boubou(A, W, true), beads(C)), hat: both(wrap(A), wrinkles), over: net }),
  // 은가파타
  treeBO: woods({ frame: [21, 77, 11], brow: 0.8, open: 3, mouth: 'calm', beard: 9, lip: 5, ...white, hat: both(leaves(F), wrinkles), over: staff }),
  bushBO: woods({ frame: [19, 72, 11], brow: -0.2, open: 6, mouth: 'smile', nose: 11, beard: 0, lip: 0, chin: 2, under: bow }),
  mayaBO: woods({ frame: [24, 74, 15], brow: 1.8, thick: 5, mouth: 'frown', beard: 5, hat: cowries(F, true), over: spear }),
  cheerBO: woods({ frame: [21, 72, 13], brow: -0.4, open: 6, mouth: 'shout', nose: 11, hat: plumed(F, Y, F), over: bell(F) }),
  twiceBO: woods({ frame: [22, 75, 13], brow: 1.6, mouth: 'frown', beard: 4, hat: dome(H, { band: F }), over: spear }),
  grainBO: woods({ frame: [18, 74, 8], brow: -0.4, open: 5, mouth: 'frown', nose: 13, beard: 1, hat: strawHat(), over: sack }),
  maguaBO: woods({ frame: [22, 75, 13], brow: 1.2, open: 4, mouth: 'calm', beard: 6, ...grey, wear: both(padded(F, H), charms), hat: turban(F), over: javelins }),
  chaseBO: woods({ frame: [20, 71, 13], brow: 0.4, open: 7, mouth: 'shout', nose: 10, beard: 0, lip: 0, hat: crop(), over: spear }),
  nightBO: woods({ frame: [23, 74, 14], brow: 2, open: 4, thick: 5, mouth: 'frown', beard: 3, wear: both(draped(N), cowryRing), hat: leaves(N), over: torch }),
  yawnBO: woods({ frame: [20, 74, 11], brow: -0.8, open: 2, thick: 3, mouth: 'shout', nose: 12, beard: 1, under: bow, hat: skull(F, N) }),
  // 암사카와 카노
  wallBO: man({ frame: [24, 74, 16], brow: 1.6, thick: 5, mouth: 'calm', nose: 12, beard: 5, lip: 5, wear: both(padded(K, L), cowryRing), hat: dome(H, { band: K }), over: hideShield(K) }),
  stoneBO: man({ frame: [23, 72, 15], brow: 0.4, open: 6, mouth: 'shout', nose: 11, beard: 1, lip: 2, wear: draped(K, false), hat: crop(), over: stone }),
  birdBO: man({ frame: [21, 75, 12], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 14, beard: 4, lip: 4, under: bow, wear: both(padded(K, W), charms), hat: plumed(K, W, K) }),
  smithBO: man({ frame: [25, 74, 17], brow: 1, thick: 5, mouth: 'frown', nose: 12, beard: 7, lip: 5, ...grey, wear: draped(L, false), hat: skull(L, K), over: hammer }),
  majiaBO: man({ frame: [22, 75, 13], brow: 1, open: 6, mouth: 'frown', nose: 13, beard: 4, lip: 4, wear: both(boubou(X, C), charms), hat: turban(X, { jewel: C }), over: spear }),
  stakeBO: man({ frame: [21, 73, 12], brow: -0.8, open: 6, thick: 3, mouth: 'calm', nose: 11, chin: 3, wear: draped(X, false), hat: tallHat(X, C), over: stake }),
  // 투아레그
  oathBO: desert({ frame: [22, 75, 12], brow: 2, thick: 5, ...grey, wear: both(boubou(Q, W), charms), over: blade }),
  ninthBO: desert({ frame: [19, 72, 11], brow: 0.4, open: 6, wear: both(boubou(C, Q), charms), hat: veiled(Q), over: javelins }),
  shieldBO: desert({ frame: [24, 74, 15], brow: 1.6, thick: 5, wear: boubou(N, Q), hat: veiled(N), over: hideShield(C) }),
  backBO: desert({ frame: [20, 73, 11], brow: -0.4, open: 6, mouth: 'shout', beard: 2, lip: 2, wear: boubou(W, Q), hat: turban(Q), over: hideShield(Q) }),
  // 투부
  hillBO: tubu({ frame: [21, 76, 11], brow: 1.6, ...grey, over: javelins }),
  wellBO: tubu({ frame: [19, 74, 9], brow: 0, open: 5, mouth: 'smile', beard: 3, lip: 2, hat: turban(J), over: jar }),
  kewalBO: tubu({ frame: [22, 74, 12], brow: 2, thick: 4, wear: both(boubou(J, R), goldRing), hat: veiled(C), over: spear }),
  camelBO: tubu({ frame: [19, 73, 10], brow: -0.6, open: 5, mouth: 'frown', beard: 1, lip: 2, hat: skull(J, C), over: camel }),
  roadBO: tubu({ frame: [23, 75, 13], brow: 1.8, thick: 5, mouth: 'frown', beard: 6, lip: 4, wear: both(boubou(L, J), charms), hat: turban(C, { tail: true }), over: hideShield(J) }),
  guideBO: tubu({ frame: [18, 75, 9], brow: -0.8, open: 5, mouth: 'calm', beard: 3, lip: 2, wear: boubou(S, J), hat: turban(S), over: staff }),
  tubchiefBO: tubu({ frame: [22, 75, 12], brow: 1.2, thick: 4, wear: both(boubou(N, J), goldRing), hat: veiled(N), over: javelins }),
  // 만다라
  uncleBO: man({ frame: [24, 75, 15], brow: 1.4, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 6, lip: 5, wear: both(padded(P, R), goldRing), hat: turban(P, { jewel: R }), over: scimitar }),
  ridgeBO: man({ frame: [19, 73, 11], brow: -0.4, open: 6, mouth: 'calm', nose: 11, chin: 3, wear: draped(P, false), hat: strawHat(), over: goat }),
  // 은기짐
  mawaBO: ngizim({ frame: [23, 74, 14], brow: 1.8, thick: 5, mouth: 'frown', over: spear }),
  cattleBO: ngizim({ frame: [20, 73, 12], brow: -0.8, open: 6, mouth: 'shout', nose: 11, beard: 1, hat: strawHat(), over: cow }),
  aghamBO: ngizim({ frame: [22, 76, 12], brow: 1.4, mouth: 'calm', beard: 8, ...grey, wear: both(padded(Z, H), cowryRing), over: spear }),
  hornBO: ngizim({ frame: [21, 72, 13], brow: 0, open: 6, mouth: 'calm', nose: 11, beard: 0, lip: 1, hat: crop(), over: horn }),
  baniBO: ngizim({ frame: [22, 74, 14], brow: 1.6, mouth: 'smile', beard: 5, wear: both(padded(Z, C), charms), hat: dome(H, { band: Z }), over: hideShield(Z) }),
  locustBO: ngizim({ frame: [19, 73, 10], brow: 0.6, open: 5, mouth: 'calm', nose: 13, beard: 1, under: bow, hat: skull(Z, C) }),
  splitBO: ngizim({ frame: [21, 75, 12], brow: 2.2, open: 5, thick: 5, mouth: 'frown', nose: 14, beard: 4, under: bow, wear: both(padded(Z, Y), goldRing), hat: plumed(Z, R, Z) }),
  mudBO: ngizim({ frame: [23, 73, 15], brow: 0.4, open: 6, mouth: 'smile', beard: 2, wear: both(draped(Z, false), mudSplash), hat: crop() }),
  // 마카리
  kusuriBO: man({ frame: [23, 75, 14], brow: 1.4, thick: 5, mouth: 'smile', nose: 12, beard: 6, lip: 4, wear: both(boubou(MK, Y), goldRing), hat: turban(MK, { jewel: Y }), over: blade }),
  boatBO: man({ frame: [22, 72, 14], brow: -0.6, open: 6, mouth: 'smile', nose: 11, beard: 1, lip: 2, wear: both(draped(MK, false), cowryRing), hat: strawHat(), over: rope }),
  sabalBO: man({ frame: [22, 76, 12], brow: 1.8, mouth: 'frown', nose: 14, beard: 7, lip: 5, ...grey, wear: both(padded(MK, W), goldRing), hat: turban(W, { jewel: MK, tail: true }), over: spear }),
  rankBO: man({ frame: [20, 74, 11], brow: 2, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 2, lip: 3, wear: both(padded(MK, L), charms), hat: dome(I, { band: MK }), over: harpoon }),
  // 불랄라
  abduljalilBO: rider({ frame: [22, 75, 13], brow: 1.8, open: 5, thick: 5, mouth: 'smile', nose: 14, beard: 6, lip: 5, wear: both(padded(BL, Y), goldRing), hat: turban(BL, { jewel: Y, tail: true }), over: scimitar }),
  helmetBO: rider({ frame: [20, 71, 12], brow: -0.4, open: 6, mouth: 'smile', nose: 11, beard: 1, lip: 2, hat: both(horned(R), (p) => p.paint(ellipse(48, 14, 4.4, 4.4), R, { tone: 1.3 }).paint(limb(27, 31, 1.6, 69, 31, 1.6), Y, { tone: 1.4 })), over: spear }),
  fogBO: rider({ frame: [21, 75, 12], brow: 1.6, mouth: 'calm', beard: 5, ...grey, wear: both(padded(N, BL), charms), over: javelins }),
  footBO: rider({ frame: [23, 74, 14], brow: 0.2, open: 5, mouth: 'frown', beard: 3, wear: both(draped(BL), charms), hat: skull(BL, W), over: hideShield(BL) }),
  kedirBO: rider({ frame: [20, 72, 12], brow: -0.6, open: 6, mouth: 'calm', nose: 12, beard: 1, lip: 2, wear: both(boubou(BL, C), goldRing), hat: turban(C, { jewel: BL }), over: spear }),
  softdrumBO: rider({ frame: [21, 73, 12], brow: -0.4, open: 6, mouth: 'shout', nose: 11, beard: 2, wear: boubou(BL, R, true), hat: skull(R, BL), over: bell(BL) }),
  hyenaBO: rider({ frame: [22, 74, 14], brow: 1.2, open: 6, mouth: 'smile', nose: 12, beard: 2, wear: both(padded(H, BL), cowryRing), hat: maneHelm(I, H), over: blade }),
  fireBO: rider({ frame: [22, 74, 13], brow: 2, thick: 5, mouth: 'smile', beard: 3, wear: both(padded(B, BL), charms), hat: veiled(BL), over: torch }),
  drum2BO: rider({ frame: [22, 72, 14], brow: 0.6, open: 6, mouth: 'shout', nose: 11, beard: 1, wear: both(boubou(C, BL), charms), hat: turban(BL), over: drum(BL) }),
  frontBO: rider({ frame: [23, 75, 14], brow: 2, thick: 5, mouth: 'frown', beard: 6, wear: both(padded(BL, R), goldRing), hat: maneHelm(I, BL), over: spear }),
  // 케나니야
  sulaBO: man({ frame: [23, 76, 13], brow: 1.8, thick: 5, mouth: 'frown', nose: 14, beard: 7, lip: 5, ...grey, wear: both(padded(KN, L), cowryRing), hat: turban(KN, { tail: true }), over: spear }),
  begBO: man({ frame: [20, 72, 11], brow: -0.8, open: 6, mouth: 'calm', nose: 12, beard: 2, lip: 2, wear: both(boubou(O, Y), charms), hat: skull(KN, C), over: purse }),
};
