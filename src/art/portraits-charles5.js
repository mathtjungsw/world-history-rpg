import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { both } from './portraits-belisarius.js';
import { person } from './portraits-goryeo.js';
import { axe, beavers, bodice, bowls, fur, habit, jack, kettles, quill, shaved } from './portraits-jeanne.js';
import { book, bow, cross0, hairs, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { beret, bork, burgonet, chain, chichak, cuirass, dolman, ensign, flatcap, halberd, kaftan, kavuk, mace, mirror, morion, musket, order, ruffle, slashed, suveg, vial } from './portraits-suleiman.js';
import { strands } from './portrait-parts.js';

// 카를 5세 편의 인물. 황제의 내민 턱, 푸거의 금빛 그물모자, 루터의 검은 수도복, 티치아노의 흰 수염과 검은 모자, 요한 프리드리히의 큰 몸은
// 남은 초상화와 기록을 따랐다. 그 밖의 생김새는 모두 게임용 각색이고, 바르바로사는 술레이만 편의 얼굴을 따랐다.

const { pale: F, tan: T, umber: U, skin: N, hair: H, black: K, leather: L, ginger: G, yellow: Y, silver: V, snow: W, iron: I, steel: E, bronze: B, rome: R, cream: C, leaf: A, water: Q, sea: S, sand: D, hide: X } = INK;
const white = { hair: W, over: wrinkles };
const grey = { hair: V, over: wrinkles };

// ---- 머리에 쓴 것
// 금실로 짠 그물모자
const caul = (hair) => (p) => {
  hairs(hair)(p);
  p.paint(curve([[22, 36], [21, 20], [33, 7], [48, 3], [63, 7], [75, 20], [74, 36], [62, 27], [48, 24], [34, 27]]), B, { tone: 0.5, detail: (x, y) => ((Math.floor(x + y) % 7 === 0 || Math.floor(x - y + 140) % 7 === 0) ? -1.3 : 0.4) });
  p.paint(curve([[23, 34], [35, 25], [48, 22], [61, 25], [73, 34], [61, 30], [48, 27], [35, 30]]), B, { tone: 1.1 });
};
// 이마를 감싸고 어깨로 내린 흰 머릿보와 그 위의 검은 베일
const widow = (over, linen = W) => (p) => {
  p.paint(curve([[14, 92], [15, 40], [24, 14], [48, 3], [72, 14], [81, 40], [82, 92], [70, 80], [70, 44], [62, 26], [48, 22], [34, 26], [26, 44], [26, 80]]), over, { tone: 0.2, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1) });
  p.paint(curve([[26, 62], [25, 40], [34, 25], [48, 20], [62, 25], [71, 40], [70, 62], [66, 44], [58, 31], [48, 28], [38, 31], [30, 44]]), linen, { tone: 0.8 });
};
// 뺨 옆으로 땋아 감고 진주를 두른 머리
const braids = (hair, pearl = W) => (p) => {
  p.paint(curve([[24, 50], [22, 28], [34, 13], [48, 10], [62, 13], [74, 28], [72, 50], [67, 40], [60, 28], [48, 21], [36, 28], [29, 40]]), hair, { tone: 0.5, detail: strands });
  for (const side of [-1, 1]) for (let i = 0; i < 4; i += 1) p.paint(ellipse(48 + side * (25 - i * 0.8), 38 + i * 6, 5, 4.4, side * 24), hair, { tone: 0.7 - i * 0.12, detail: strands });
  for (let i = 0; i <= 8; i += 1) { const t = i / 4 - 1; p.paint(ellipse(48 + t * 21, 17 + t * t * 10, 1.9, 1.9), pearl, { tone: 1.2 }); }
};
// 아마포 두건을 쓴 살림하는 사람
const linen = (cloth = W) => (p) => {
  p.paint(curve([[20, 56], [18, 32], [28, 12], [48, 5], [68, 12], [78, 32], [76, 56], [70, 42], [62, 28], [48, 24], [34, 28], [26, 42]]), cloth, { tone: 0.6, detail: (x, y) => (Math.floor(y + x * 0.35) % 8 === 0 ? -1 : 0.2) });
};
// 어깨까지 내려온 곧은 머리에 비껴쓴 넓은 모자
const bonnet = (cloth, hair, jewel = B) => (p) => {
  bowls(hair)(p);
  p.paint(ellipse(44, 14, 34, 10, -12), cloth, { tone: 0.5, detail: (x) => (Math.floor(x) % 10 === 0 ? -0.8 : 0.1) }).paint(limb(24, 25, 3, 71, 19, 3), cloth, { tone: 1 }).paint(ellipse(32, 21, 3.4, 3.4), jewel, { tone: 1.2 });
};
// 알제 사람의 두건
const burnous = (cloth, lining = C) => (p) => {
  p.paint(curve([[8, 96], [11, 40], [24, 12], [48, -4], [72, 12], [85, 40], [88, 96], [74, 86], [73, 46], [62, 27], [48, 22], [34, 27], [23, 46], [22, 86]]), cloth, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.2) % 9 === 0 ? -0.9 : 0.1) });
  p.paint(curve([[23, 58], [23, 38], [34, 24], [48, 18], [62, 24], [73, 38], [73, 58], [69, 42], [60, 30], [48, 26], [36, 30], [27, 42]]), lining, { tone: 0.8 });
};
// 짚으로 엮은 농부의 모자
const straw = (hair) => (p) => {
  bowls(hair)(p);
  p.paint(curve([[31, 20], [34, 3], [48, -2], [62, 3], [65, 20]]), INK.bamboo, { tone: 0.6, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 5 === 0 ? -1.1 : 0.2) });
  p.paint(ellipse(48, 21, 37, 7), INK.bamboo, { tone: 0.9, detail: (x, y) => (Math.floor(x * 0.7 + y * 2) % 6 === 0 ? -1.1 : 0.2) });
};
const patch = (p) => p.paint(ellipse(58, 47, 6.4, 5), K, { tone: 0.6 }).line(K, 1, 30, 36, 56, 44, 1.6).line(K, 1, 62, 45, 70, 42, 1.6);
// 앞으로 내민 아랫입술과 긴 턱
const habsburg = (p, team, skin) => p.paint(curve([[43, 62.4], [48, 61.9], [53, 62.4], [51, 65], [48, 65.6], [45, 65]]), R, { tone: -0.9, contrast: 0.8, edge: false }).line(skin, 0, 43, 61.8, 53, 61.8, 0.8);

// ---- 옷
// 금실을 넣은 갑옷에 진홍 띠와 황금 양털
const fleece = (p) => { for (let i = 0; i <= 10; i += 1) { const t = i / 5 - 1; p.paint(ellipse(48 + t * 19, 93 - t * t * 17, 2.2, 1.9), i % 2 ? R : B, { tone: 1.2 }); } p.paint(curve([[43, 96], [48, 93], [53, 96], [54, 102], [50, 100], [48, 104], [45, 100], [42, 102]]), Y, { tone: 1.1 }); };
const gilded = (p, team) => { cuirass(E, R, false)(p, team); for (const x of [36, 60]) p.paint(limb(x, 78, 1.1, 48 + (x - 48) * 0.8, 104, 1.1), B, { tone: 1.2 }); };
const apron = (cloth, front = C) => (p) => { bodice(cloth, front)(p); p.paint(shape([[30, 90], [66, 90], [70, 104], [26, 104]], { round: 0.2 }), front, { tone: 0.7 }); };
const jerkin = (cloth, over = L) => (p, team) => { jack(cloth)(p, team); p.paint(shape([[30, 78], [44, 76], [45, 104], [27, 104]], { round: 0.2 }), over, { tone: 0.4 }).paint(shape([[66, 78], [52, 76], [51, 104], [69, 104]], { round: 0.2 }), over, { tone: 0.1 }); };

// ---- 손에 든 것
const lance = (p) => p.paint(limb(91, -6, 2, 80, 104, 2.2), L, { tone: 0.6 }).paint(shape([[93, -22], [96, -6], [90, -4]], { round: 0.4 }), E, { tone: 1 });
const loaf = (p) => { p.paint(ellipse(78, 90, 17, 11, -8), D, { tone: 0.6 }); for (const x of [70, 78, 86]) p.line(L, 2, x - 3, 85, x + 3, 93, 1.6); };
const clock = (p) => {
  p.paint(ellipse(79, 86, 16, 16), B, { tone: 0.7 }).paint(ellipse(79, 86, 12, 12), C, { tone: 0.9 });
  for (let i = 0; i < 12; i += 1) p.dot(K, 0, 79 + Math.cos(i * 0.5236) * 9.6, 86 + Math.sin(i * 0.5236) * 9.6, 1.4, 1.4);
  p.line(K, 0, 79, 86, 79, 78, 1.3).line(K, 0, 79, 86, 85, 88, 1.3).paint(ellipse(79, 86, 1.6, 1.6), R, { tone: 1 });
};
const brush = (p) => { p.paint(ellipse(78, 92, 17, 10, -14), L, { tone: 0.7 }); for (const [x, y, ink] of [[69, 95, R], [76, 90, Y], [84, 87, Q], [87, 93, W], [79, 97, A]]) p.paint(ellipse(x, y, 2.8, 2.2), ink, { tone: 0.9 }); p.paint(limb(92, 46, 1.2, 82, 84, 1.6), D, { tone: 0.8 }).paint(ellipse(93, 42, 2, 4.4), K, { tone: 0.5 }); };
const letter = (p) => { p.paint(shape([[64, 78], [92, 73], [96, 96], [68, 101]], { round: 0.1 }), C, { tone: 0.8 }); for (const y of [83, 88]) p.line(I, 1, 70, y, 88, y - 3, 1); p.paint(ellipse(82, 93, 3.6, 3.6), R, { tone: 0.8 }); };
const keys = (p) => { p.paint(ellipse(80, 72, 6, 6), I, { tone: 0.8 }).paint(ellipse(80, 72, 3.2, 3.2), K, { tone: 0 }); for (const [dx, t] of [[-6, 0.9], [1, 0.5], [8, 0.8]]) p.paint(limb(80 + dx * 0.4, 77, 1.5, 80 + dx, 98, 1.5), B, { tone: t }).paint(limb(80 + dx, 95, 1.4, 84 + dx, 95, 1.4), B, { tone: t }); };
const noose = (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 15, 72], [48 + side * 20, 80], [48 + side * 4, 92], [48, 90], [48 + side * 13, 80]]), INK.bamboo, { tone: side < 0 ? 0.8 : 0.4, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1.2 : 0.3) }); p.paint(limb(48, 91, 2.6, 47, 104, 2.4), INK.bamboo, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1.2 : 0.3) }); };
const coil = (p) => { for (const r of [15, 11, 7]) p.paint(ellipse(80, 88, r, r * 0.8), INK.bamboo, { tone: 0.3 + r * 0.03, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1.2 : 0.3) }); p.paint(ellipse(80, 88, 3.4, 2.8), K, { tone: 0 }); };
const crossbow = (p) => p.paint(limb(84, 40, 2.4, 78, 104, 3), L, { tone: 0.6 }).paint(curve([[64, 52], [74, 42], [85, 39], [94, 44], [100, 54], [93, 48], [85, 45], [74, 48]]), I, { tone: 0.8 }).line(C, 3, 65, 52, 98, 53, 1);

export const CHARLES5 = {
  // ---- 황제와 그의 사람들
  charles5: person({ skin: F, frame: [19, 79, 10], brow: 0.2, open: 4, thick: 2, nose: 14, beard: 1, hair: L, lip: 2, under: lance, wear: both(gilded, fleece), hat: burgonet(E, R), over: habsburg }),
  albaC5: person({ skin: F, frame: [18, 78, 7], brow: 1.4, open: 3, thick: 3, mouth: 'frown', nose: 15, beard: 12, hair: I, lip: 4, under: mace, wear: cuirass(I, R), hat: hairs(I), over: wrinkles }),
  vastoC5: person({ skin: T, frame: [20, 74, 10], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 6, hair: H, lip: 4, wear: chain(cuirass(E, null, false)), hat: beret(R, W, H) }),
  luisC5: person({ skin: T, frame: [19, 73, 9], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 13, beard: 3, hair: L, lip: 3, under: sword, wear: cuirass(V, A, false), hat: morion(V, A) }),
  alarconC5: person({ skin: T, frame: [21, 75, 12], brow: 0.8, open: 3, thick: 4, nose: 14, beard: 16, lip: 6, under: spear, wear: cuirass(I, R, false), hat: hairs(W), ...white }),
  gonzagaC5: person({ skin: N, frame: [23, 75, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', nose: 14, beard: 7, hair: K, lip: 5, under: sword, wear: fur(K, D), hat: flatcap(K, W, K) }),
  quijadaC5: person({ skin: T, frame: [20, 75, 11], brow: 0.4, open: 4, thick: 3, nose: 14, beard: 9, hair: V, lip: 5, under: ensign(R, Y), wear: cuirass(E, null, true), hat: hairs(V), over: scarred(33, 52) }),
  orgazC5: person({ skin: N, frame: [19, 74, 9], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 13, chin: 7, hair: K, lip: 5, under: sword, wear: slashed(K, Y, E), hat: morion(E, Y) }),
  doriaC5: person({ skin: T, frame: [20, 77, 10], brow: 1, open: 3, thick: 4, nose: 16, beard: 20, lip: 6, wear: both(fur(K, K), fleece), hat: flatcap(K, B, W), ...white }),
  granvelleC5: person({ skin: F, frame: [23, 74, 14], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 13, beard: 8, hair: V, lip: 4, under: letter, wear: chain(fur(INK.pompey, L)), hat: flatcap(K, B, V) }),
  avilaC5: person({ skin: N, frame: [19, 74, 9], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 13, chin: 9, hair: H, lip: 4, under: quill, wear: both(fur(A, L), ruffle), hat: flatcap(A, W, H) }),
  matthysC5: person({ skin: F, frame: [21, 74, 12], brow: -0.6, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 5, hair: V, lip: 3, under: vial, wear: fur(INK.stone, K), hat: beavers(K, L, V), over: wrinkles }),
  hospitalC5: person({ skin: T, frame: [20, 74, 11], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 6, hair: L, lip: 3, under: cross0, wear: order(K), hat: hairs(L) }),
  maltaC5: person({ skin: T, frame: [23, 75, 15], brow: 2, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 4, hair: K, lip: 5, under: ensign(R, W), wear: order(R), hat: burgonet(E, W) }),
  sandeC5: person({ skin: U, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, nose: 13, beard: 3, hair: K, lip: 6, under: musket, wear: cuirass(I, R), hat: morion(I, R), over: scarred(58, 52) }),
  colonnaC5: person({ skin: T, frame: [20, 73, 10], brow: 0.8, open: 4, thick: 3, nose: 15, beard: 4, hair: L, lip: 4, under: halberd, wear: slashed(INK.adobe, C, E), hat: burgonet(B, INK.adobe) }),
  cortesC5: person({ skin: T, frame: [20, 75, 11], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 14, beard: 12, hair: V, lip: 5, under: sword, wear: chain(cuirass(I, null, false)), hat: beavers(K, R, V), over: both(wrinkles, scarred(40, 66)) }),
  egmontC5: person({ skin: F, frame: [19, 72, 9], brow: 1, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 1, hair: L, lip: 4, under: lance, wear: both(cuirass(E, B, false), fleece), hat: burgonet(E, Y) }),
  reneC5: person({ skin: F, frame: [18, 72, 8], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 13, hair: G, lip: 2, wear: cuirass(V, INK.dawn), hat: beret(INK.dawn, W, G) }),
  monsalvaC5: person({ skin: U, frame: [24, 74, 16], brow: 2.2, open: 4, thick: 5, mouth: 'shout', nose: 12, beard: 2, hair: K, lip: 6, under: axe, wear: slashed(R, C, I), hat: morion(I, Y) }),
  bravoC5: person({ skin: T, frame: [20, 73, 11], brow: 2, open: 5, thick: 3, mouth: 'shout', nose: 13, chin: 5, hair: H, lip: 5, under: sword, wear: slashed(Y, R, E), hat: beret(R, Y, H), over: scarred(34, 50) }),
  mauriceC5: person({ skin: F, frame: [21, 73, 11], brow: 1.6, open: 3, thick: 2, mouth: 'smile', nose: 13, beard: 3, hair: G, lip: 4, under: mace, wear: chain(cuirass(K, null, false)), hat: beret(K, R, G) }),
  maxC5: person({ skin: F, frame: [18, 74, 9], brow: 0.2, open: 5, thick: 2, nose: 14, hair: Y, lip: 2, wear: both(cuirass(V, R), fleece), hat: burgonet(V, W), over: habsburg }),
  savoyC5: person({ skin: N, frame: [21, 72, 12], brow: 1.4, open: 4, thick: 3, nose: 11, hair: L, lip: 3, under: sword, wear: cuirass(E, Q), hat: burgonet(I, Q) }),
  marignanoC5: person({ skin: T, frame: [22, 74, 13], brow: 0.8, open: 3, thick: 4, mouth: 'smile', nose: 14, beard: 8, hair: K, lip: 5, under: mace, wear: fur(R, K), hat: flatcap(R, B, K) }),
  burenC5: person({ skin: F, frame: [24, 75, 15], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 13, beard: 7, hair: G, lip: 5, under: lance, wear: both(cuirass(I, null, false), fleece), hat: burgonet(I, INK.dawn) }),
  aldanaC5: person({ skin: U, frame: [19, 73, 10], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 4, hair: K, lip: 5, under: musket, wear: jerkin(D, L), hat: morion(E, A) }),
  ferdinandC5: person({ skin: F, frame: [20, 77, 10], brow: 0.2, open: 5, thick: 2, mouth: 'smile', nose: 15, beard: 4, hair: G, lip: 3, wear: both(fur(R, X), fleece), hat: flatcap(K, B, G), over: habsburg }),
  hussarC5: person({ skin: T, frame: [21, 73, 12], brow: 1.8, open: 5, thick: 4, mouth: 'shout', nose: 12, hair: K, lip: 10, under: bow, wear: dolman(R, K), hat: suveg(R, L, W) }),
  navarreteC5: person({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, nose: 13, beard: 5, hair: L, lip: 6, under: musket, wear: cuirass(E, Y), hat: morion(E, W) }),
  manriqueC5: person({ skin: N, frame: [21, 74, 11], brow: -0.2, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 9, hair: V, lip: 4, under: letter, wear: both(cuirass(I, R, false), ruffle), hat: flatcap(L, B, V) }),
  alcibiadesC5: person({ skin: F, frame: [23, 74, 14], brow: 2.4, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 11, hair: G, lip: 7, under: axe, wear: slashed(K, W, I), hat: beret(W, K, G, W), over: scarred(59, 51) }),

  // ---- 바르바로사와 알제의 사람들
  groveC5: person({ skin: U, frame: [20, 73, 11], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 13, beard: 3, hair: K, lip: 5, under: spear, wear: kaftan(A, C), hat: kavuk({ cloth: C, cap: A }) }),
  jaferC5: person({ skin: T, frame: [21, 73, 12], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 12, hair: K, lip: 9, under: scimitar, wear: kaftan(Q, B), hat: bork({ felt: R, band: B }), over: scarred(33, 50) }),
  sinanC5: person({ skin: T, frame: [20, 75, 10], brow: 0.2, open: 4, thick: 3, nose: 15, beard: 13, hair: I, lip: 5, under: scimitar, wear: mirror(S), hat: kavuk({ cloth: Y, cap: K }), over: patch }),
  cachidiabloC5: person({ skin: U, frame: [25, 75, 17], brow: 2.6, open: 5, thick: 5, mouth: 'shout', nose: 12, beard: 8, hair: K, lip: 8, under: axe, wear: mirror(R), hat: kavuk({ cloth: R, cap: K, gem: B, plume: K }), over: scarred(58, 50) }),
  hayreddinC5: person({ skin: U, frame: [25, 75, 16], brow: 1.8, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 13, hair: G, lip: 7, under: scimitar, wear: kaftan(S, B, L), hat: kavuk({ cap: S, gem: R }) }),
  hillC5: person({ skin: U, frame: [19, 73, 9], brow: 1.4, open: 4, thick: 3, nose: 14, beard: 5, hair: K, lip: 3, under: crossbow, wear: kaftan(D, R), hat: burnous(C, D) }),
  hasanC5: person({ skin: T, frame: [23, 73, 14], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 13, under: mace, wear: chain(mirror(INK.algiers)), hat: kavuk({ cap: R, gem: Q }) }),
  gateC5: person({ skin: U, frame: [24, 75, 16], brow: 2, open: 4, thick: 5, mouth: 'frown', nose: 12, beard: 6, hair: K, lip: 6, under: axe, wear: mirror(D), hat: chichak({ metal: I, plume: R }) }),
  riverC5: person({ skin: U, frame: [20, 74, 10], brow: 1.6, open: 5, thick: 3, mouth: 'shout', nose: 14, beard: 4, hair: K, lip: 4, under: spear, wear: mirror(Q), hat: burnous(INK.night, C) }),

  // ---- 클레베, 프랑스
  vlattenC5: person({ skin: F, frame: [23, 75, 15], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, beard: 13, hair: V, lip: 7, under: sword, wear: cuirass(I, INK.cleves, false), hat: burgonet(I, INK.cleves), over: wrinkles }),
  powderC5: person({ skin: T, frame: [24, 73, 16], brow: 0.8, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 3, hair: L, lip: 6, under: axe, wear: jerkin(INK.cleves), hat: kettles(I, INK.cleves), over(p) { p.dot(K, 1, 32, 56, 5, 2).dot(K, 1, 60, 60, 4, 2).dot(K, 1, 36, 38, 4, 1.6); } }),
  annebautC5: person({ skin: F, frame: [22, 75, 13], brow: 0.6, open: 4, thick: 3, nose: 14, beard: 9, hair: L, lip: 5, under: mace, wear: chain(cuirass(V, INK.lily, false)), hat: flatcap(INK.lily, W, L) }),
  dauphinC5: person({ skin: F, frame: [19, 74, 9], brow: 0.4, open: 3, thick: 2, mouth: 'frown', nose: 15, beard: 2, hair: K, lip: 3, under: lance, wear: cuirass(V, W, false), hat: beret(K, W, K) }),
  lalandeC5: person({ skin: T, frame: [23, 74, 15], brow: 1.6, open: 4, thick: 5, nose: 12, beard: 6, hair: V, lip: 7, under: halberd, wear: cuirass(I, INK.lily), hat: burgonet(I, INK.lily), over: scarred(34, 52) }),
  sancerreC5: person({ skin: F, frame: [20, 74, 10], brow: 0.6, open: 5, thick: 3, mouth: 'smile', nose: 14, beard: 5, hair: G, lip: 4, under: sword, wear: slashed(INK.lily, W, V), hat: burgonet(V, W) }),
  guiseC5: person({ skin: F, frame: [21, 74, 11], brow: 1.2, open: 4, thick: 3, nose: 14, beard: 4, hair: G, lip: 5, under: sword, wear: chain(cuirass(K, null)), hat: flatcap(K, W, G), over: scarred(60, 52) }),
  strozziC5: person({ skin: T, frame: [18, 74, 8], brow: 2, open: 3, thick: 3, mouth: 'frown', nose: 16, beard: 8, hair: K, lip: 4, under: musket, wear: fur(K, R), hat: morion(K, INK.lily) }),
  neversC5: person({ skin: F, frame: [20, 72, 11], brow: 1, open: 5, thick: 2, mouth: 'smile', nose: 12, hair: Y, lip: 4, under: lance, wear: cuirass(V, INK.lily), hat: burgonet(V, INK.lily) }),

  // ---- 신교 동맹
  philipC5: person({ skin: F, frame: [21, 73, 12], brow: 2, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 2, hair: L, lip: 6, under: mace, wear: cuirass(I, INK.schmalk, false), hat: beret(INK.schmalk, W, L) }),
  yellowC5: person({ skin: T, frame: [22, 74, 14], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, beard: 6, hair: Y, lip: 7, under: ensign(Y, K), wear: cuirass(K, Y, false), hat: burgonet(K, Y) }),
  redC5: person({ skin: F, frame: [20, 73, 10], brow: 1.4, open: 5, thick: 3, mouth: 'shout', nose: 13, chin: 6, hair: G, lip: 5, under: ensign(R, W), wear: cuirass(K, R, false), hat: beret(R, K, G) }),
  brunswickC5: person({ skin: F, frame: [18, 71, 8], brow: 1.2, open: 5, thick: 2, mouth: 'smile', nose: 11, hair: Y, lip: 1, under: lance, wear: cuirass(E, Q), hat: beret(Q, W, Y) }),
  rearC5: person({ skin: T, frame: [24, 75, 16], brow: 1, open: 3, thick: 5, mouth: 'frown', nose: 13, beard: 15, hair: L, lip: 7, under: halberd, wear: slashed(L, INK.schmalk, I), hat: kettles(I, INK.schmalk) }),
  bankC5: person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 4, thick: 4, nose: 13, beard: 4, hair: K, lip: 6, under: musket, wear: slashed(INK.schmalk, K), hat: beret(K, INK.schmalk, K) }),
  johnC5: person({ skin: F, frame: [28, 77, 21], brow: 0, open: 3, thick: 3, mouth: 'frown', nose: 13, beard: 6, hair: L, lip: 4, under: sword, wear: chain(cuirass(K, null, false)), hat: hairs(L), over: both(scarred(35, 54), (p) => p.dot(R, 2, 37, 59, 1.4, 4)) }),
  ernestC5: person({ skin: F, frame: [20, 74, 11], brow: -0.4, open: 4, thick: 3, nose: 14, beard: 5, hair: G, lip: 4, wear: fur(INK.schmalk, L), hat: flatcap(K, INK.schmalk, G) }),

  // ---- 이야기 속의 사람
  chievresC5: person({ skin: F, frame: [21, 74, 12], brow: 0, open: 3, thick: 2, mouth: 'smile', nose: 15, hair: V, under: letter, wear: both(fur(INK.pompey, X), fleece), hat: bonnet(K, V), over: wrinkles }),
  maryC5: person({ skin: F, frame: [19, 75, 9], brow: 0.6, open: 4, thick: 2, nose: 13, lash: true, under: letter, wear: bodice(K, W), hat: widow(K), over: habsburg }),
  joannaC5: person({ skin: F, frame: [18, 73, 8], brow: -1, open: 5, thick: 1.6, mouth: 'frown', nose: 12, lash: true, wear: bodice(INK.stone, K), hat: widow(INK.night, C) }),
  fuggerC5: person({ skin: F, frame: [21, 73, 11], brow: 0.4, open: 3, thick: 1.6, nose: 13, hair: L, under: letter, wear: fur(L, D), hat: caul(L), over: wrinkles }),
  francisC5: person({ skin: F, frame: [21, 74, 11], brow: 0.6, open: 3, thick: 2, mouth: 'smile', nose: 18, beard: 4, hair: L, lip: 3, wear: chain(slashed(INK.lily, W)), hat: beret(K, W, L) }),
  lutherC5: person({ skin: F, frame: [23, 73, 14], brow: 1.2, open: 5, thick: 4, nose: 12, hair: L, under: book, wear: habit(K, K), hat: shaved(L, F) }),
  aleanderC5: person({ skin: T, frame: [19, 74, 9], brow: 1, open: 4, thick: 3, mouth: 'smile', nose: 15, hair: K, under: letter, wear: habit(R, W), hat: (p) => { bowls(K)(p); p.paint(shape([[25, 26], [28, 10], [48, 4], [68, 10], [71, 26], [48, 21]], { round: 0.3 }), R, { tone: 0.6 }).line(R, 1, 48, 6, 48, 21, 1.2); } }),
  isabellaC5: person({ skin: F, frame: [18, 71, 7], brow: -0.2, open: 5, thick: 1.4, mouth: 'smile', nose: 11, lash: true, wear: both(bodice(R, B), ruffle), hat: braids(G), over: (p) => { for (let i = 0; i <= 6; i += 1) { const t = i / 3 - 1; p.paint(ellipse(48 + t * 12, 88 - t * t * 8, 1.7, 1.7), W, { tone: 1.2 }); } p.paint(ellipse(48, 92, 2.8, 3.6), Q, { tone: 1 }); } }),
  bakerC5: person({ skin: U, frame: [22, 73, 13], brow: -0.8, open: 5, thick: 3, mouth: 'smile', nose: 12, beard: 3, hair: K, lip: 4, wear: kaftan(C, L), hat: kavuk({ cap: L }), over: loaf }),
  medellinC5: person({ skin: T, frame: [20, 74, 11], brow: 0.8, open: 5, thick: 4, mouth: 'shout', nose: 13, beard: 7, hair: L, lip: 4, wear: kaftan(INK.adobe, C), hat: bork({ felt: C, band: L }), over: keys }),
  bookmanC5: person({ skin: U, frame: [19, 75, 9], brow: -1.2, open: 3, thick: 3, mouth: 'frown', nose: 15, beard: 17, lip: 6, under: book, wear: kaftan(INK.night, V), hat: kavuk({ cap: INK.night }), ...white }),
  mulayC5: person({ skin: U, frame: [22, 74, 13], brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 14, beard: 7, hair: K, lip: 5, wear: chain(kaftan(INK.pompey, B, W)), hat: burnous(W, B) }),
  philipSonC5: person({ skin: F, frame: [18, 74, 9], brow: 0, open: 4, thick: 1.6, nose: 13, beard: 0, hair: Y, lip: 1, wear: both(fur(K, X), fleece), hat: flatcap(K, W, Y), over: habsburg }),
  weaverC5: person({ skin: N, frame: [20, 73, 11], brow: -0.6, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 2, hair: L, lip: 3, wear: both(jack(W), noose), hat: hairs(L) }),
  sailorC5: person({ skin: U, frame: [22, 74, 14], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 12, lip: 5, wear: jerkin(Q), hat: flatcap(R, B, W), hair: W, over: both(wrinkles, coil) }),
  bakerWomanC5: person({ skin: N, frame: [22, 73, 12], brow: -0.8, open: 4, thick: 2, mouth: 'frown', nose: 11, lash: true, wear: apron(INK.cleves), hat: linen(C), over: loaf }),
  dukeWilliamC5: person({ skin: F, frame: [19, 71, 9], brow: -0.4, open: 5, thick: 2, mouth: 'frown', nose: 12, hair: Y, lip: 0, wear: slashed(INK.cleves, W, V), hat: bonnet(INK.cleves, Y) }),
  schertlinC5: person({ skin: T, frame: [25, 75, 17], brow: 1.4, open: 3, thick: 5, nose: 13, beard: 14, lip: 8, under: halberd, wear: chain(slashed(INK.schmalk, K, I)), hat: beret(K, R, W), hair: W, over: both(wrinkles, scarred(35, 50)) }),
  farmerC5: person({ skin: T, frame: [21, 72, 12], brow: 1, open: 5, thick: 4, mouth: 'smile', nose: 12, hair: Y, lip: null, under: spear, wear: jerkin(C, INK.stone), hat: straw(Y) }),
  tizianC5: person({ skin: T, frame: [19, 76, 9], brow: 0.8, open: 4, thick: 3, nose: 16, beard: 18, lip: 5, wear: fur(K, L), hat: flatcap(K, K, V), hair: V, over: both(wrinkles, brush) }),
  williamC5: person({ skin: F, frame: [18, 72, 9], brow: 0.2, open: 5, thick: 2, nose: 13, hair: L, wear: both(cuirass(K, INK.dawn, false), ruffle), hat: hairs(L) }),
  torrianoC5: person({ skin: T, frame: [27, 76, 19], brow: 0.6, open: 4, thick: 5, mouth: 'smile', nose: 13, beard: 9, lip: 7, wear: jerkin(INK.stone, L), hat: flatcap(L, B, V), ...grey, over: both(wrinkles, clock) }),
  jeronimoC5: person({ skin: F, frame: [20, 70, 10], brow: 0.6, open: 6, thick: 2, mouth: 'smile', nose: 9, hair: Y, under: crossbow, wear: jerkin(A, L), hat: bowls(Y) }),
  friarC5: person({ skin: T, frame: [23, 73, 14], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 12, hair: I, under: book, wear: habit(W, L), hat: shaved(I, T), over: wrinkles }),
};
