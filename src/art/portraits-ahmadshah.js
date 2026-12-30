import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { both, furs, jar, linen, shaggy, shieldB, whip } from './portraits-belisarius.js';
import { quill } from './portraits-jeanne.js';
import { book, hairs, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { kaftan, mace, mirror, musket } from './portraits-suleiman.js';
import { bandana, bare, brigandine, coat, hammer, jewelled, khud, pagri, plated, scarf, wound } from './portraits-timur.js';

// 아흐마드 샤 두라니 편의 인물. 왕은 여행기를 옮긴 전기의 글대로 넓은 얼굴, 매우 검은 수염, 숄을 감은 터번과 가죽 외투로 그렸다.
// 앓는 왕은 전기에 나오는 은 코를 덧댔다. 다른 얼굴과 옷 빛깔은 게임용 각색이다. 늘어뜨린 터번과 세로로 솟은 모자는 18세기 아프간과 페르시아의 그림을 넓게 참고했다.

const K = INK.durrani, M = INK.mughal, H = INK.khurasan, J = INK.jat, Z = INK.baloch, T = INK.maratha, X = INK.misl, P = INK.afshar;
const W = INK.snow, C = INK.cream, D = INK.sand, G = INK.bronze, S = INK.steel, I = INK.iron, R = INK.rome, B = INK.black, L = INK.leather, V = INK.leaf, A = INK.water, Q = INK.yellow, E = INK.silver, Y = INK.ginger, N = INK.night;
const fold = (x, y) => (Math.floor(x + y * 0.1) % 4 === 0 ? -1 : 0.2);

// ---- 쓴 것과 손에 든 것

// 한쪽 끝을 가슴까지 길게 늘어뜨린 아프간의 터번
export const lungi = ({ cloth = W, peak = K, gem = null, left = false } = {}) => (p) => {
  const m = (x) => (left ? 96 - x : x);
  p.paint(curve([[70, 24], [78, 34], [82, 56], [84, 82], [76, 86], [73, 60], [68, 38]].map(([x, y]) => [m(x), y])), cloth, { tone: 0.1, detail: fold }).paint(limb(m(76), 82, 1.6, m(84), 80, 1.6), peak, { tone: 0.6 });
  wound({ cloth, peak, gem, tail: false })(p);
};
// 보리 이삭 하나
const barley = (p, x, y, s, lean = 0.3) => {
  p.paint(limb(x, y, 0.8 * s, x + lean * 14 * s, y - 14 * s, 0.7 * s), V, { tone: 0.7 });
  for (let k = 0; k < 5; k += 1) for (const d of [-1, 1]) { const cx = x + lean * (14 + k * 3.4) * s, cy = y - (14 + k * 3.4) * s; p.paint(limb(cx + d * 1.6 * s, cy, 0.35 * s, cx + (d * 5 + lean * 6) * s, cy - 10 * s, 0.25 * s), Q, { tone: 1.2 }).paint(ellipse(cx + d * 1.7 * s, cy, 1.5 * s, 2.5 * s, d * 24), Q, { tone: 0.8 }); }
};
// 왕의 숄 터번. 무늬 있는 천에 보리 이삭을 꽂는다.
const crown = (cloth = K, gem = Q) => (p) => {
  lungi({ cloth, peak: W, gem })(p); barley(p, 62, 30, 0.72, 0.35);
  for (const [x, y] of [[28, 27], [36, 20], [62, 18], [70, 25], [66, 30], [31, 33]]) p.paint(ellipse(x, y, 1.5, 2.1, 20), G, { tone: 1.1 });
};
const youthCap = (p) => { hairs(B)(p); p.paint(curve([[25, 32], [28, 14], [40, 5], [56, 5], [68, 14], [72, 32], [60, 26], [48, 24], [36, 26]]), K, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 7 === 0 ? 1.4 : 0) }).paint(limb(26, 31, 1.8, 71, 31, 1.8), G, { tone: 0.8 }); };
// 네 모서리가 솟은 페르시아의 높은 모자
const tajCap = (ink, gem = null) => (p) => {
  hairs(B)(p); p.paint(curve([[24, 32], [24, 8], [30, -8], [38, 1], [48, -12], [58, 1], [66, -8], [72, 8], [72, 32], [60, 27], [48, 25], [36, 27]]), ink, { tone: 0.5, detail: (x) => (Math.floor(Math.abs(x - 48)) % 8 === 0 ? -1 : 0.2) }).paint(limb(24, 29, 3.6, 72, 29, 3.6), C, { tone: 0.6 });
  if (gem) p.paint(ellipse(48, 14, 3.4, 4.2), G, { tone: 1 }).paint(ellipse(48, 14, 2, 2.6), gem, { tone: 1.4 });
};
// 비스듬히 쓴 마라타의 접은 터번
const pagdi = (ink = T, gem = null) => (p) => {
  hairs(B)(p); p.paint(curve([[20, 32], [22, 18], [36, 8], [58, 2], [76, 6], [80, 18], [74, 32], [60, 27], [48, 25], [34, 28]]), ink, { tone: 0.5, detail: (x, y) => (Math.floor(y * 1.2 + x * 0.35) % 5 === 0 ? -1.2 : 0.3) }).paint(limb(24, 26, 2.2, 74, 15, 2.6), G, { tone: 0.8 });
  if (gem) p.paint(ellipse(60, 10, 4, 4.6), G, { tone: 1 }).paint(ellipse(60, 10, 2.2, 2.8), gem, { tone: 1.4 });
};
// 높게 감은 시크의 터번과 쇠고리
const dastar = (ink = X, under = W, ring = false) => (p) => {
  p.paint(curve([[22, 36], [22, 18], [32, 2], [48, -4], [64, 2], [74, 18], [74, 36], [62, 27], [48, 18], [34, 27]]), ink, { tone: 0.2 });
  for (let k = 0; k < 5; k += 1) p.paint(limb(24 + k * 1.2, 33 - k * 6.4, 3.2, 49 + k * 3.4, 14 - k * 3.4, 2.6), ink, { tone: 0.5 + (k % 2) * 0.5 }).paint(limb(73 - k * 1.2, 33 - k * 6.4, 3.2, 47 - k * 3, 15 - k * 3.2, 2.6), ink, { tone: 0.4 + (k % 2) * 0.5 });
  p.paint(shape([[41, 23], [48, 14], [55, 23], [48, 26]], { round: 0.1 }), under, { tone: 0.6 });
  if (ring) p.paint(ellipse(48, 9, 15, 3.2), S, { tone: 1 }).paint(ellipse(48, 7.8, 13, 2.1), ink, { tone: 0.7 });
};
const linstock = (p) => p.paint(limb(86, 28, 1.6, 82, 104, 1.6), L, { tone: 0.8 }).paint(ellipse(86, 25, 4, 4), INK.dawn, { tone: 1.4 }).paint(curve([[84, 22], [88, 8], [92, 14], [90, 22]]), E, { tone: 0.6 });
const goad = (p) => p.paint(limb(88, 20, 1.6, 82, 104, 1.8), L, { tone: 0.8 }).paint(curve([[84, 24], [96, 18], [99, 28], [94, 25], [89, 30]]), I, { tone: 0.9 });
const herbs = (p) => { for (const [x, y, t] of [[76, 74, -30], [84, 66, 0], [93, 74, 30], [80, 86, -14], [90, 86, 16]]) p.paint(ellipse(x, y, 4, 9, t), V, { tone: 0.8 }).paint(limb(x, y - 5, 0.6, 84, 102, 0.6), V, { tone: 0 }); };
const flower = (p) => { p.paint(limb(84, 78, 1, 82, 104, 1), V, { tone: 0.6 }); for (let k = 0; k < 6; k += 1) p.paint(ellipse(84 + Math.cos(k * 1.05) * 6, 70 + Math.sin(k * 1.05) * 6, 4, 4), Q, { tone: 0.9 }); p.paint(ellipse(84, 70, 3, 3), Y, { tone: 1 }); };
const paperOf = (p) => { p.paint(shape([[66, 70], [95, 66], [99, 98], [70, 102]], { round: 0.03 }), C, { tone: 0.9 }); for (let k = 0; k < 6; k += 1) p.paint(limb(72 + k * 0.6, 76 + k * 4, 0.6, 91 + k * 0.6, 73 + k * 4, 0.6), B, { tone: 0.6 }); };
const trowel = (p) => p.paint(shape([[74, 80], [92, 76], [88, 98], [78, 100]], { round: 0.1 }), S, { tone: 0.8 }).paint(limb(83, 78, 2, 84, 58, 2.4), L, { tone: 0.8 });
const oneShoe = (p) => p.paint(curve([[68, 96], [70, 84], [82, 84], [96, 78], [102, 74], [100, 90], [90, 98]]), R, { tone: 0.5 }).paint(ellipse(77, 85, 8, 2.8), B, { tone: 0.4 }).paint(limb(84, 90, 1, 98, 84, 1), G, { tone: 1 });
const tentToy = (p) => { for (const [x, y, s, c] of [[76, 94, 0.8, W], [92, 96, 1, K]]) p.paint(shape([[x - 9 * s, y], [x, y - 20 * s], [x + 9 * s, y]], { round: 0.02 }), c, { tone: 0.7 }).paint(shape([[x - 2.4 * s, y], [x, y - 9 * s], [x + 2.4 * s, y]], { round: 0 }), B, { tone: 0.2 }); };
const keysOf = (p) => { p.paint(ellipse(84, 70, 8, 8), G, { tone: 1 }).paint(ellipse(84, 70, 5.4, 5.4), L, { tone: -0.4 }); for (const [x, t] of [[79, -2], [86, 2], [92, 5]]) p.paint(limb(x, 78, 1.4, x + t, 98, 1.4), G, { tone: 0.9 }).paint(flatTooth(x + t), G, { tone: 1 }); };
const flatTooth = (x) => shape([[x, 92], [x + 5, 92], [x + 5, 98], [x, 98]], { round: 0 });
const raised = (p, team, skin) => { for (const d of [-1, 1]) p.paint(limb(48 + d * 36, 100, 5, 48 + d * 42, 40, 4), skin, { tone: 0.2 }).paint(ellipse(48 + d * 42, 32, 5.4, 7), skin, { tone: 0.5 }); };
// 감긴 두 눈
const blind = (p, team, skin) => { for (const x of [37, 59]) p.paint(ellipse(x, 53, 7.6, 4.8), skin, { tone: 0.35, edge: false }).paint(curve([[x - 7, 53], [x, 56.4], [x + 7, 53], [x, 58]]), skin, { tone: -0.8, edge: false }); };
// 헐어 가는 코에 덧댄 은 조각
const silverNose = (p) => p.paint(limb(41, 60, 0.5, 23, 54, 0.5), I, { tone: 0.6 }).paint(limb(55, 60, 0.5, 73, 54, 0.5), I, { tone: 0.6 }).paint(curve([[48, 51], [51.5, 58], [55, 63], [52, 66.5], [48, 67.5], [44, 66.5], [41, 63], [44.5, 58]]), E, { tone: 1.2 }).paint(limb(48, 54, 0.7, 48, 62, 1), W, { tone: 1.4, edge: false });
const barleyHand = (p) => barley(p, 80, 100, 1.9, 0.15);

const O = { skin: INK.skin, hair: B }, U = { skin: INK.tan, hair: B }, F = { skin: INK.umber, hair: B };
const helm = (trim, plume = null, metal = S) => khud({ metal, trim, plume });
const king = {
  young: person({ ...O, frame: [23, 72, 12], brow: 0.9, open: 6, thick: 3, nose: 11, mouth: 'smile', under: sword, wear: furs(K, D), hat: youthCap }),
  adult: person({ ...O, frame: [24, 75, 15], brow: 1.1, open: 5, thick: 4, nose: 13, mouth: 'smile', beard: 9, lip: 8, under: scimitar, wear: furs(K, D), hat: crown() }),
  elder: person({ ...O, hair: I, frame: [22, 76, 12], brow: 0.5, open: 4, thick: 4, nose: 12, beard: 11, lip: 6, wear: furs(N, D), hat: crown(C, K), over: both(wrinkles, silverNose) }),
};

export const AHMADSHAH = {
  ahmadshah: (p, team) => ({ young: king.young, elder: king.elder }[p.age] ?? king.adult)(p, team),
  jahanAH: person({ ...O, frame: [23, 74, 14], brow: 2, open: 5, thick: 5, nose: 14, mouth: 'smile', beard: 10, lip: 12, under: scimitar, wear: mirror(K), hat: helm(G, R), over: scarred(35, 62) }),
  shahwaliAH: person({ ...O, hair: E, frame: [21, 76, 11], brow: 0.6, open: 4, thick: 3, nose: 15, mouth: 'smile', beard: 13, lip: 8, under: quill, wear: jewelled(A), hat: lungi({ cloth: W, peak: A, gem: V }), over: wrinkles }),
  pasandAH: person({ ...U, frame: [20, 73, 10], brow: 1, open: 5, thick: 3, nose: 13, mouth: 'smile', beard: 5, lip: 9, under: spear, wear: brigandine(V), hat: lungi({ cloth: Q, peak: V, left: true }) }),
  barkhurdarAH: person({ ...U, frame: [24, 75, 16], brow: 1.8, open: 4, thick: 5, nose: 14, mouth: 'frown', beard: 12, lip: 11, under: shieldB(K), wear: plated(I, K), hat: helm(K, W, I) }),
  samadAH: person({ ...O, hair: I, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, nose: 13, beard: 8, lip: 7, under: spear, wear: furs(R, INK.hide), hat: lungi({ cloth: D, peak: R }), over: wrinkles }),
  abdullahAH: person({ ...O, frame: [19, 74, 9], brow: 0.7, open: 5, thick: 2, nose: 14, beard: 6, lip: 5, under: spear, wear: kaftan(INK.sur, W), hat: wound({ cloth: INK.sur, peak: W }) }),
  nasirAH: person({ ...U, hair: INK.hair, frame: [21, 73, 12], brow: 1.3, open: 5, thick: 3, nose: 14, mouth: 'smile', beard: 11, lip: 10, under: scimitar, wear: mirror(Z), hat: lungi({ cloth: W, peak: Z, gem: R }), over: (p) => { for (const d of [-1, 1]) p.paint(curve([[48 + d * 22, 36], [48 + d * 27, 48], [48 + d * 26, 74], [48 + d * 19, 72], [48 + d * 20, 52]]), INK.hair, { tone: 0.6, detail: strands }); } }),
  darweshAH: person({ ...O, frame: [23, 71, 13], brow: 0.8, open: 3, thick: 3, nose: 10, beard: 3, lip: 6, under: spear, wear: furs(H, C), hat: shaggy(C, D) }),
  najibAH: person({ ...O, hair: INK.hair, frame: [22, 75, 12], brow: 1.7, open: 4, thick: 4, nose: 15, beard: 9, lip: 6, under: musket, wear: brigandine(INK.sur), hat: wound({ cloth: C, peak: INK.sur, gem: Q }) }),
  shujaAH: person({ ...U, frame: [23, 74, 14], brow: 0.4, open: 5, thick: 3, nose: 12, mouth: 'smile', lip: 14, under: sword, wear: jewelled(M), hat: tajCap(M, V) }),
  rahmatAH: person({ ...O, hair: W, frame: [20, 77, 10], brow: 0.3, open: 3, thick: 3, nose: 15, beard: 15, lip: 7, under: book, wear: linen(C), hat: wound({ cloth: V, peak: W }), over: wrinkles }),
  dundiAH: person({ ...U, hair: I, frame: [24, 74, 15], brow: 1.5, open: 4, thick: 5, nose: 13, beard: 7, lip: 12, under: musket, wear: coat(L, C, G), hat: wound({ cloth: I, peak: Q }) }),
  bangashAH: person({ ...U, frame: [22, 73, 13], brow: 0.9, open: 5, thick: 4, nose: 12, mouth: 'frown', beard: 4, lip: 10, under: scimitar, wear: plated(S, V), hat: helm(V, Q) }),
  ataiAH: person({ ...O, frame: [21, 72, 11], brow: 1.6, open: 6, thick: 3, nose: 12, mouth: 'shout', beard: 3, lip: 5, under: spear, wear: mirror(R), hat: helm(R, W) }),
  anzalaAH: person({ ...U, frame: [22, 74, 14], brow: 1.2, open: 4, thick: 4, nose: 14, beard: 8, lip: 9, under: mace, wear: furs(N, INK.hide), hat: lungi({ cloth: N, peak: G, left: true }) }),
  yaqutAH: person({ ...F, hair: E, frame: [22, 74, 12], brow: 0.2, open: 5, thick: 2, nose: 11, mouth: 'smile', under: keysOf, wear: kaftan(W, K), hat: wound({ cloth: K, peak: W, tail: false }), over: wrinkles }),
  azizAH: person({ ...O, hair: Y, frame: [20, 72, 10], brow: 0.3, open: 6, thick: 3, nose: 12, mouth: 'frown', beard: 2, lip: 4, under: whip, wear: linen(V), hat: shaggy(L, INK.hide) }),
  hadiAH: person({ ...O, frame: [18, 75, 8], brow: 0.2, open: 6, thick: 2, nose: 13, mouth: 'smile', lip: 5, under: both(quill, paperOf), wear: linen(INK.sur), hat: wound({ cloth: W, peak: INK.sur, tail: false }) }),
  gulAH: person({ ...O, hair: INK.hair, frame: [20, 73, 10], brow: 0.4, open: 5, thick: 2, nose: 11, mouth: 'smile', lash: true, under: herbs, wear: linen(R), hat: scarf(V, G) }),
  zamanAH: person({ ...U, frame: [24, 73, 16], brow: 0.6, open: 4, thick: 5, nose: 12, mouth: 'smile', beard: 6, lip: 13, under: both(whip, goad), wear: furs(Y, C), hat: bandana(Q) }),
  khushalAH: person({ ...U, frame: [19, 74, 9], brow: 0.8, open: 5, thick: 3, nose: 14, mouth: 'smile', beard: 4, lip: 7, under: musket, wear: brigandine(L), hat: both((p) => { for (let k = 0; k < 4; k += 1) p.paint(ellipse(72 + k * 3, 14 - k * 2, 4, 4), R, { tone: 0.9 }); }, lungi({ cloth: C, peak: L })) }),
  ustadAH: person({ ...U, hair: E, frame: [23, 75, 13], brow: 1, open: 5, thick: 4, nose: 13, mouth: 'smile', beard: 5, lip: 8, under: hammer, wear: linen(I), hat: bandana(R), over: both(wrinkles, (p) => { for (const [x, y] of [[31, 62], [62, 66], [57, 44]]) p.paint(ellipse(x, y, 3, 1.8, 20), B, { tone: 0.8, edge: false }); }) }),
  // ---- 페르시아와 후라산
  lootAH: person({ ...O, frame: [21, 74, 12], brow: 1.2, open: 5, thick: 3, nose: 14, mouth: 'smile', lip: 13, under: scimitar, wear: jewelled(P), hat: tajCap(P, R) }),
  roadAH: person({ ...O, frame: [23, 75, 14], brow: 2, open: 4, thick: 5, nose: 13, mouth: 'frown', beard: 5, lip: 11, under: mace, wear: plated(S, P), hat: tajCap(I) }),
  amirAH: person({ ...O, hair: E, frame: [21, 76, 11], brow: 1.2, open: 4, thick: 3, nose: 15, mouth: 'frown', beard: 10, lip: 7, under: spear, wear: kaftan(H, G), hat: tajCap(H, W), over: wrinkles }),
  bahbudAH: person({ ...O, frame: [24, 74, 15], brow: 1.7, open: 5, thick: 5, nose: 13, beard: 7, lip: 12, under: sword, wear: brigandine(H), hat: helm(H, W) }),
  abbasAH: person({ ...O, frame: [19, 71, 9], brow: 0.8, open: 6, thick: 2, nose: 11, mouth: 'smile', lip: 3, under: scimitar, wear: mirror(H), hat: helm(Q, A) }),
  jafarAH: person({ ...O, hair: INK.hair, frame: [22, 74, 13], brow: 1.4, open: 5, thick: 3, nose: 13, beard: 6, lip: 9, under: spear, wear: plated(I, H), hat: tajCap(L, Q) }),
  wallAH: person({ ...U, hair: I, frame: [23, 74, 14], brow: 0.7, open: 4, thick: 4, nose: 12, mouth: 'frown', beard: 4, lip: 6, under: trowel, wear: linen(H), hat: bandana(D), over: wrinkles }),
  nasrullahAH: person({ ...O, frame: [20, 73, 10], brow: 1.1, open: 5, thick: 3, nose: 13, mouth: 'frown', beard: 2, lip: 6, under: sword, wear: jewelled(H), hat: tajCap(V, R) }),
  alimardanAH: person({ ...U, hair: I, frame: [22, 75, 13], brow: 1.8, open: 4, thick: 4, nose: 14, beard: 12, lip: 10, under: shieldB(H), wear: furs(H, INK.hide), hat: helm(H, B, I), over: scarred(60, 60) }),
  shahrukhAH: person({ ...O, hair: E, frame: [20, 74, 9], brow: 0.3, open: 3, thick: 2, nose: 13, beard: 7, lip: 5, wear: kaftan(C, H), hat: tajCap(W, H), over: blind }),
  // ---- 무굴과 북인도
  shahnawazAH: person({ ...U, frame: [21, 73, 12], brow: 0.9, open: 5, thick: 3, nose: 13, mouth: 'frown', lip: 12, under: scimitar, wear: jewelled(M), hat: pagri({ cloth: M, gem: V, plume: W }) }),
  asmatAH: person({ ...U, frame: [24, 74, 15], brow: 1.6, open: 4, thick: 5, nose: 12, beard: 6, lip: 10, under: sword, wear: brigandine(M), hat: helm(M, C) }),
  adinaAH: person({ ...U, hair: I, frame: [19, 75, 9], brow: -0.3, open: 4, thick: 2, nose: 14, mouth: 'smile', beard: 5, lip: 6, under: quill, wear: kaftan(V, Q), hat: pagri({ cloth: W, gem: M }), over: wrinkles }),
  mannuAH: person({ ...U, frame: [22, 73, 12], brow: 1.3, open: 5, thick: 4, nose: 13, mouth: 'smile', lip: 9, under: scimitar, wear: plated(S, M, G), hat: helm(M, W, S) }),
  safdarAH: person({ ...O, hair: INK.hair, frame: [23, 75, 14], brow: 1.2, open: 4, thick: 4, nose: 14, mouth: 'frown', beard: 6, lip: 13, under: musket, wear: jewelled(V), hat: tajCap(L, M) }),
  kauraAH: person({ ...F, hair: I, frame: [22, 74, 13], brow: 1.5, open: 5, thick: 4, nose: 13, beard: 8, lip: 9, under: goad, wear: plated(I, M), hat: pagri({ cloth: Q, gem: M }), over: wrinkles }),
  jawaharAH: person({ ...F, frame: [21, 72, 12], brow: 1.7, open: 6, thick: 4, nose: 12, mouth: 'shout', lip: 11, under: sword, wear: brigandine(J), hat: pagri({ cloth: J, plume: W }) }),
  surajAH: person({ ...F, hair: I, frame: [25, 75, 16], brow: 0.6, open: 4, thick: 4, nose: 13, mouth: 'smile', lip: 13, under: paperOf, wear: linen(J), hat: pagri({ cloth: Q, gem: J }), over: wrinkles }),
  baluchAH: person({ ...U, frame: [23, 74, 14], brow: 1.5, open: 5, thick: 5, nose: 14, beard: 13, lip: 12, under: shieldB(Z), wear: linen(Z), hat: lungi({ cloth: D, peak: Z, left: true }) }),
  // ---- 마라타
  antajiAH: person({ ...F, frame: [20, 74, 10], brow: 1.4, open: 5, thick: 3, nose: 13, mouth: 'frown', lip: 10, under: spear, wear: brigandine(T), hat: pagdi(R) }),
  shamsherAH: person({ ...U, frame: [22, 72, 12], brow: 1.1, open: 5, thick: 3, nose: 12, mouth: 'smile', beard: 3, lip: 7, under: scimitar, wear: mirror(T), hat: helm(T, V) }),
  bhoiteAH: person({ ...F, frame: [23, 73, 14], brow: 1.8, open: 6, thick: 5, nose: 12, mouth: 'shout', lip: 14, under: spear, wear: linen(T), hat: pagdi(V) }),
  turkAH: person({ ...O, frame: [22, 72, 13], brow: 1, open: 3, thick: 3, nose: 11, beard: 3, lip: 8, under: mace, wear: furs(M, C), hat: shaggy(R, INK.hide) }),
  dattajiAH: person({ ...F, frame: [21, 74, 12], brow: 2, open: 5, thick: 4, nose: 13, lip: 12, under: sword, wear: mirror(Q), hat: pagdi(T, V) }),
  jankojiAH: person({ ...F, frame: [18, 71, 8], brow: 0.9, open: 6, thick: 2, nose: 11, mouth: 'frown', under: spear, wear: brigandine(Q), hat: pagdi(Q) }),
  bhauAH: person({ ...U, frame: [22, 74, 13], brow: 1.6, open: 5, thick: 4, nose: 14, lip: 10, under: sword, wear: jewelled(T), hat: pagdi(R, W) }),
  vishwasAH: person({ ...U, frame: [18, 70, 8], brow: 0.5, open: 6, thick: 2, nose: 10, mouth: 'smile', under: spear, wear: jewelled(W), hat: pagdi(T, W) }),
  ibrahimAH: person({ ...F, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, nose: 13, beard: 8, lip: 9, under: musket, wear: coat(A, W, G), hat: pagdi(N) }),
  malharAH: person({ ...F, hair: W, frame: [21, 76, 11], brow: 0.7, open: 3, thick: 4, nose: 14, mouth: 'frown', lip: 14, under: spear, wear: linen(C), hat: pagdi(M), over: wrinkles }),
  // ---- 시크
  jassaAH: person({ ...U, hair: INK.hair, frame: [23, 76, 14], brow: 1, open: 5, thick: 4, nose: 14, beard: 14, lip: 10, under: sword, wear: plated(S, X), hat: dastar(X, Q, true), over: scarred(62, 50) }),
  charhatAH: person({ ...U, frame: [21, 74, 12], brow: 1.6, open: 5, thick: 4, nose: 13, mouth: 'smile', beard: 9, lip: 8, under: spear, wear: brigandine(X), hat: dastar(Q, X) }),
  hariAH: person({ ...U, frame: [22, 75, 13], brow: 1.3, open: 4, thick: 5, nose: 13, beard: 11, lip: 12, under: scimitar, wear: linen(I), hat: dastar(I, X, true) }),
  pilgrimAH: person({ ...U, hair: W, frame: [19, 76, 9], brow: -0.4, open: 4, thick: 3, nose: 14, mouth: 'frown', beard: 13, lip: 7, under: oneShoe, wear: linen(C), hat: dastar(C, X), over: wrinkles }),
  // ---- 이야기에만 나오는 사람들
  zulfiqarAH: person({ ...O, frame: [23, 73, 13], brow: 1.2, open: 5, thick: 4, nose: 13, beard: 5, lip: 8, under: sword, wear: furs(L, D), hat: lungi({ cloth: L, peak: C }) }),
  sabirAH: person({ ...U, hair: INK.hair, frame: [18, 75, 8], brow: 0.1, open: 6, thick: 2, nose: 14, mouth: 'smile', beard: 12, lip: 7, under: both(tentToy, barleyHand), wear: linen(V), hat: both(hairs(INK.hair), bandana(V)) }),
  jamalAH: person({ ...O, hair: W, frame: [24, 76, 15], brow: 0.8, open: 4, thick: 5, nose: 14, mouth: 'smile', beard: 12, lip: 11, under: whip, wear: furs(INK.sur, INK.hide), hat: lungi({ cloth: C, peak: INK.sur }), over: wrinkles }),
  zarghunaAH: person({ ...O, hair: E, frame: [20, 74, 10], brow: 0.5, open: 4, thick: 2, nose: 12, mouth: 'smile', lash: true, under: jar, wear: linen(N), hat: scarf(C, K), over: wrinkles }),
  kasiAH: person({ ...F, frame: [19, 75, 9], brow: 0.4, open: 5, thick: 2, nose: 13, lip: 9, under: both(quill, paperOf), wear: linen(W), hat: pagri({ cloth: C, gem: Q }) }),
  pranAH: person({ ...F, hair: I, frame: [18, 75, 7], brow: 0.2, open: 5, thick: 3, nose: 13, mouth: 'smile', beard: 11, lip: 6, under: both(raised, flower), wear: bare(INK.umber, Y), hat: hairs(I) }),
};
