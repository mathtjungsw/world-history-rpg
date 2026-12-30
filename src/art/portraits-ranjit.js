import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { strands } from './portrait-parts.js';
import { both, furs, jar, linen, purse, shieldB } from './portraits-belisarius.js';
import { quill } from './portraits-jeanne.js';
import { book, bow, hairs, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { kaftan, mirror, musket } from './portraits-suleiman.js';
import { bandana, bare, brigandine, coat, jewelled, khud, pagri, plated, scarf, wound } from './portraits-timur.js';

// 란지트 싱 편의 인물. 왕은 오즈번이 적은 흰 수염과 흰옷, 진주 한 줄, 보이지 않는 왼쪽 눈을 따랐다.
// 다른 얼굴과 옷 빛깔은 게임용 각색이다. 높게 감은 터번과 둥근 방패는 19세기 초 펀자브의 그림을 넓게 참고했다.

const K = INK.khalsa, M = INK.misl, N = INK.nawab, H = INK.pahari, U = INK.gorkha, Z = INK.barakzai;
const W = INK.snow, C = INK.cream, D = INK.sand, G = INK.bronze, S = INK.steel, I = INK.iron, R = INK.rome, B = INK.black, L = INK.leather, V = INK.leaf, A = INK.water, Q = INK.yellow, E = INK.silver, Y = INK.ginger, T = INK.night;

// ---- 쓴 것과 손에 든 것

// 앞이 뾰족하게 엇갈리도록 높게 감은 시크 터번
export const dastar = ({ cloth = K, under = W, gem = null, plume = null } = {}) => (p) => {
  if (plume) p.paint(curve([[50, 12], [48, -4], [54, -18], [66, -21], [62, -10], [57, -1], [56, 14]]), plume, { tone: 0.8, detail: strands });
  p.paint(curve([[22, 36], [22, 18], [32, 2], [48, -4], [64, 2], [74, 18], [74, 36], [62, 27], [48, 18], [34, 27]]), cloth, { tone: 0.2 });
  for (let k = 0; k < 5; k += 1) p.paint(limb(24 + k * 1.2, 33 - k * 6.4, 3.2, 49 + k * 3.4, 14 - k * 3.4, 2.6), cloth, { tone: 0.5 + (k % 2) * 0.5 });
  for (let k = 0; k < 5; k += 1) p.paint(limb(73 - k * 1.2, 33 - k * 6.4, 3.2, 47 - k * 3, 15 - k * 3.2, 2.6), cloth, { tone: 0.4 + (k % 2) * 0.5 });
  p.paint(shape([[41, 23], [48, 14], [55, 23], [48, 26]], { round: 0.1 }), under, { tone: 0.6 });
  if (gem) p.paint(ellipse(48, 19, 3.6, 4.2), G, { tone: 1 }).paint(ellipse(48, 19, 2.2, 2.8), gem, { tone: 1.4 });
};
// 아칼리의 높고 짙푸른 터번과 쇠고리
const akali = (p) => {
  p.paint(curve([[23, 36], [22, 18], [30, -2], [40, -20], [48, -25], [56, -20], [66, -2], [74, 18], [73, 36], [60, 27], [48, 25], [36, 27]]), T, { tone: 0.5, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.35) % 6 === 0 ? -1 : 0.3) });
  for (const [y, r] of [[22, 21], [9, 16], [-4, 11]]) p.paint(ellipse(48, y, r, 3.6), S, { tone: 1 }).paint(ellipse(48, y - 1.4, r - 2.2, 2.4), T, { tone: 0.7 });
};
// 펠트 모자에 두른 구르카의 천
const gurkhaCap = (ink = U) => (p) => { hairs(B)(p); p.paint(curve([[25, 32], [27, 14], [38, 6], [58, 6], [69, 14], [71, 32], [48, 25]]), ink, { tone: 0.4 }).paint(limb(26, 30, 3, 70, 26, 3), C, { tone: 0.7 }).paint(shape([[44, 21], [52, 21], [51, 29], [45, 29]], { round: 0.2 }), G, { tone: 1 }); };
// 안쪽으로 휜 쿠크리
const kukri = (p) => p.paint(limb(80, 104, 3, 82, 86, 3), L, { tone: 0.7 }).paint(shape([[78, 86], [86, 86], [90, 70], [100, 56], [94, 50], [82, 64]], { round: 0.25 }), S, { tone: 0.8 });
// 금줄을 단 군복의 높은 깃과 짧은 머리
const officer = (ink, white = W) => (p) => { p.paint(curve([[2, 97], [8, 86], [28, 78], [48, 84], [68, 78], [88, 86], [95, 97]]), ink, { tone: 0.3 }).paint(shape([[34, 74], [62, 74], [66, 88], [48, 97], [30, 88]], { round: 0.1 }), white, { tone: 0.8 }); for (const d of [-1, 1]) { p.paint(shape([[48 + d * 15, 70], [48 + d * 22, 76], [48 + d * 10, 92], [48 + d * 5, 88]], { round: 0.1 }), ink, { tone: 0.8 }); p.paint(ellipse(48 + d * 36, 86, 8, 4, d * 18), G, { tone: 1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1 : 0.3) }); } for (const y of [88, 94]) for (const d of [-8, 8]) p.paint(ellipse(48 + d, y, 1.6, 1.6), G, { tone: 1.2 }); };
const crop = (hair) => (p) => p.paint(curve([[23, 46], [22, 26], [28, 11], [42, 4], [60, 6], [72, 16], [75, 30], [73, 46], [70, 34], [62, 24], [50, 19], [36, 23], [27, 34]]), hair, { tone: 0.6, detail: strands }).paint(curve([[34, 22], [44, 8], [62, 9], [70, 22], [58, 17], [46, 17]]), hair, { tone: 0.9, detail: strands });
export const ramrod = (p) => p.paint(limb(84, 26, 1.4, 84, 104, 1.4), I, { tone: 0.9 }).paint(ellipse(84, 24, 3.4, 3.4), G, { tone: 1 });
const goad = (p) => p.paint(limb(88, 20, 1.6, 82, 104, 1.8), L, { tone: 0.8 }).paint(curve([[84, 24], [96, 18], [99, 28], [94, 25], [89, 30]]), I, { tone: 0.9 });
const oar = (p) => p.paint(limb(86, 44, 1.8, 83, 104, 1.8), L, { tone: 0.8 }).paint(curve([[80, 44], [80, 16], [87, 8], [94, 16], [93, 44], [87, 48]]), L, { tone: 0.5 });
const rock = (p) => p.paint(shape([[66, 84], [74, 70], [90, 68], [101, 80], [98, 97], [74, 99]], { round: 0.2 }), INK.stone, { tone: 0.5 });
const linstock = (p) => p.paint(limb(86, 28, 1.6, 82, 104, 1.6), L, { tone: 0.8 }).paint(ellipse(86, 25, 4, 4), INK.dawn, { tone: 1.4 }).paint(curve([[84, 22], [88, 8], [92, 14], [90, 22]]), E, { tone: 0.6 });
// 사프란 손도장이 찍힌 종이
const palmPaper = (p) => { p.paint(shape([[66, 68], [97, 64], [101, 97], [70, 101]], { round: 0.03 }), C, { tone: 0.9 }); p.paint(ellipse(84, 88, 5, 5), K, { tone: 0.6 }); for (const [x, y] of [[77, 81], [80, 76], [84.5, 74.5], [88.5, 76.5], [92, 83]]) p.paint(limb(84, 87, 1.7, x, y, 1.4), K, { tone: 0.6 }); };
// 감긴 왼쪽 눈
const lid = (p, team, skin) => p.paint(ellipse(36, 53, 7.6, 4.8), skin, { tone: 0.35, edge: false }).paint(curve([[29, 53], [36, 56.4], [43, 53], [36, 58]]), skin, { tone: -0.8, edge: false });
const pearls = (p) => { for (let k = 0; k <= 12; k += 1) { const t = (k - 6) / 6; p.paint(ellipse(48 + t * 20, 93 - t * t * 11, 2.1, 2.1), W, { tone: 1.3 }); } };
const armGem = (p) => p.paint(limb(8, 90, 2, 24, 84, 2), G, { tone: 0.9 }).paint(ellipse(16, 87, 4.6, 5), W, { tone: 1.5 }).paint(ellipse(16, 87, 2, 2.4), A, { tone: 1.6, edge: false });
const veil = (ink, trim = G) => scarf(ink, trim);
const beads = (p) => { for (let k = 0; k < 12; k += 1) p.paint(ellipse(84 + Math.sin(k * 0.52) * 11, 82 - Math.cos(k * 0.52) * 14, 2.3, 2.3), L, { tone: 1 }); };

const P = { skin: INK.tan, hair: B }, O = { skin: INK.umber, hair: B };
const helm = (trim, plume = null, metal = S) => khud({ metal, trim, plume });
const king = {
  young: person({ ...P, frame: [20, 72, 10], brow: 0.8, open: 6, thick: 2, nose: 11, mouth: 'smile', under: sword, wear: brigandine(K), hat: dastar({}), over: lid }),
  adult: person({ ...P, hair: INK.hair, frame: [21, 74, 12], brow: 1, open: 6, thick: 3, nose: 13, mouth: 'smile', beard: 8, lip: 8, under: scimitar, wear: plated(S, K, G), hat: dastar({ gem: V, plume: W }), over: both(lid, pearls) }),
  elder: person({ ...P, hair: W, frame: [20, 77, 10], brow: 0.6, open: 5, thick: 3, nose: 14, beard: 15, lip: 7, wear: linen(W), hat: dastar({ cloth: W, under: K }), over: both(lid, wrinkles, pearls, armGem) }),
};

export const RANJIT = {
  ranjit: (p, team) => ({ young: king.young, elder: king.elder }[p.age] ?? king.adult)(p, team),
  sadaRS: person({ ...P, frame: [19, 74, 9], brow: 1.4, open: 5, thick: 2, nose: 13, lash: true, under: sword, wear: plated(S, R, G), hat: veil(W, R) }),
  dalRS: person({ ...P, hair: W, frame: [22, 76, 12], brow: 0.4, open: 3, thick: 4, nose: 14, beard: 14, lip: 9, under: spear, wear: furs(M, INK.hide), hat: dastar({ cloth: C, under: M }), over: wrinkles }),
  kalianRS: person({ ...P, frame: [23, 74, 14], brow: 1.3, open: 5, thick: 5, nose: 14, mouth: 'smile', beard: 9, lip: 11, under: spear, wear: brigandine(R), hat: dastar({ cloth: R }), over: scarred(35, 53) }),
  fatehRS: person({ ...P, frame: [21, 74, 12], brow: 0.5, open: 5, thick: 3, nose: 13, mouth: 'smile', beard: 6, lip: 7, under: scimitar, wear: jewelled(A), hat: dastar({ cloth: A, under: K, gem: R }) }),
  nihalRS: person({ ...P, frame: [22, 74, 13], brow: 1.6, open: 5, thick: 4, nose: 14, beard: 10, lip: 9, under: sword, wear: mirror(V), hat: helm(V, W) }),
  jodhRS: person({ ...P, frame: [23, 75, 14], brow: 1, open: 4, thick: 4, nose: 13, beard: 11, lip: 10, under: shieldB(M), wear: plated(I, M), hat: dastar({ cloth: M, under: C }) }),
  gausRS: person({ ...P, hair: I, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, nose: 14, beard: 7, lip: 6, under: linstock, wear: brigandine(L), hat: wound({ cloth: W, peak: V }), over: wrinkles }),
  mohkamRS: person({ ...O, hair: E, frame: [20, 76, 10], brow: 1.1, open: 4, thick: 3, nose: 14, mouth: 'frown', lip: 13, under: quill, wear: kaftan(C, K), hat: pagri({ cloth: W, gem: K }), over: wrinkles }),
  nalwaRS: person({ ...P, frame: [22, 73, 13], brow: 2, open: 5, thick: 4, nose: 14, beard: 8, lip: 12, under: scimitar, wear: mirror(K), hat: helm(K, B) }),
  desaRS: person({ ...P, hair: I, frame: [22, 76, 12], brow: 0.6, open: 4, thick: 3, nose: 13, beard: 12, lip: 8, under: spear, wear: kaftan(H, G), hat: dastar({ cloth: Q, under: W }), over: wrinkles }),
  attarRS: person({ ...P, frame: [23, 74, 15], brow: 1.7, open: 5, thick: 5, nose: 13, mouth: 'smile', beard: 6, lip: 13, under: sword, wear: brigandine(Z), hat: dastar({ cloth: Z, under: W, gem: Q }) }),
  mithRS: person({ ...P, frame: [21, 75, 11], brow: 1.2, open: 4, thick: 3, nose: 14, mouth: 'frown', beard: 9, lip: 6, under: scimitar, wear: plated(S, T), hat: helm(T, K, I) }),
  diwanRS: person({ ...O, frame: [21, 74, 12], brow: 1.4, open: 5, thick: 3, nose: 14, lip: 10, under: linstock, wear: coat(R, W, G), hat: pagri({ cloth: Q, gem: R }) }),
  khushRS: person({ ...P, frame: [24, 74, 16], brow: 1.2, open: 4, thick: 4, nose: 12, mouth: 'smile', beard: 7, lip: 9, under: shieldB(G), wear: jewelled(INK.sur), hat: dastar({ cloth: INK.sur, under: Q }) }),
  kharakRS: person({ ...P, frame: [21, 73, 11], brow: -0.6, open: 4, thick: 2, nose: 12, chin: 5, lip: 5, under: sword, wear: jewelled(K), hat: dastar({ cloth: INK.dawn, gem: V }) }),
  phulaRS: person({ ...P, frame: [23, 76, 14], brow: 2.2, open: 6, thick: 5, nose: 14, mouth: 'shout', beard: 14, lip: 12, under: scimitar, wear: linen(T), hat: akali }),
  balbhadraRS: person({ skin: INK.skin, hair: B, frame: [21, 72, 13], brow: 1.5, open: 4, thick: 3, nose: 11, lip: 7, under: both(musket, kukri), wear: coat(V, W, G), hat: gurkhaCap(V), over: scarred(60, 60) }),
  azizRS: person({ ...P, hair: E, frame: [19, 75, 9], brow: 0.2, open: 5, thick: 2, nose: 14, mouth: 'smile', beard: 11, lip: 5, under: jar, wear: linen(C), hat: wound({ cloth: W, peak: C }), over: wrinkles }),
  mashkiRS: person({ ...O, frame: [20, 75, 10], brow: 0.3, open: 5, thick: 3, nose: 12, mouth: 'smile', chin: 4, lip: 6, under: (p) => p.paint(curve([[62, 104], [64, 74], [76, 62], [96, 66], [104, 84], [100, 104]]), L, { tone: 0.2 }).paint(limb(70, 68, 3, 62, 58, 2), L, { tone: 0.9 }), wear: linen(A), hat: bandana(A) }),
  bullockRS: person({ ...O, frame: [24, 74, 16], brow: 0.4, open: 4, thick: 4, nose: 13, beard: 4, lip: 9, under: goad, wear: bare(INK.umber, D), hat: pagri({ cloth: D }) }),
  smithRS: person({ ...P, frame: [22, 73, 12], brow: 0.8, open: 5, thick: 3, nose: 13, beard: 3, lip: 8, under: both(musket, ramrod), wear: linen(I), hat: bandana(V) }),
  boatRS: person({ ...O, frame: [21, 75, 11], brow: 0.5, open: 3, thick: 3, nose: 14, mouth: 'smile', chin: 6, lip: 4, under: oar, wear: bare(INK.umber, A), hat: pagri({ cloth: C }) }),
  clerkRS: person({ ...O, frame: [18, 76, 8], brow: 0.5, open: 5, thick: 2, nose: 13, lip: 6, under: palmPaper, wear: linen(W), hat: pagri({ cloth: R, gem: W }) }),
  // ---- 다른 시크 우두머리들
  jassaRS: person({ ...P, hair: E, frame: [23, 76, 14], brow: 1.4, open: 4, thick: 5, nose: 15, beard: 15, lip: 11, under: shieldB(M), wear: plated(S, M), hat: dastar({ cloth: M, gem: Q }), over: wrinkles }),
  ramgateRS: person({ ...P, frame: [22, 75, 13], brow: 1.6, open: 4, thick: 4, nose: 13, mouth: 'frown', beard: 7, lip: 8, under: spear, wear: brigandine(M), hat: dastar({ cloth: I, under: M }) }),
  chetRS: person({ ...P, frame: [23, 73, 15], brow: 1.1, open: 5, thick: 3, nose: 12, mouth: 'frown', beard: 5, lip: 9, wear: jewelled(M), hat: dastar({ cloth: Z, under: Q, gem: R }) }),
  lohariRS: person({ ...O, frame: [21, 75, 12], brow: 1.8, open: 6, thick: 4, nose: 13, mouth: 'shout', lip: 12, under: spear, wear: brigandine(L), hat: pagri({ cloth: M }) }),
  ramRiderRS: person({ ...P, frame: [21, 74, 12], brow: 1.7, open: 5, thick: 4, nose: 14, beard: 8, lip: 7, under: scimitar, wear: mirror(M), hat: helm(M, W) }),
  tehjuRS: person({ ...P, frame: [19, 73, 8], brow: 1.7, open: 5, thick: 2, nose: 12, mouth: 'frown', lash: true, under: spear, wear: plated(I, M), hat: veil(M, W) }),
  akalRS: person({ ...P, frame: [23, 74, 14], brow: 0.9, open: 4, thick: 4, nose: 13, mouth: 'smile', beard: 6, lip: 10, under: linstock, wear: linen(I), hat: bandana(M) }),
  sahibRS: person({ ...P, hair: I, frame: [22, 76, 13], brow: 1.2, open: 4, thick: 4, nose: 15, mouth: 'frown', beard: 12, lip: 9, under: sword, wear: plated(G, M), hat: dastar({ cloth: W, under: M, gem: A }), over: wrinkles }),
  gujGunRS: person({ ...O, frame: [22, 74, 14], brow: 1.3, open: 5, thick: 4, nose: 12, beard: 5, lip: 8, under: linstock, wear: bare(INK.umber, M), hat: pagri({ cloth: C }) }),
  jassaBRS: person({ ...P, frame: [21, 72, 11], brow: 1.5, open: 5, thick: 3, nose: 12, mouth: 'frown', chin: 4, lip: 5, under: scimitar, wear: jewelled(A), hat: dastar({ cloth: M, under: W, plume: C }) }),
  chinRS: person({ ...P, frame: [24, 75, 15], brow: 1, open: 3, thick: 5, nose: 13, beard: 10, lip: 12, under: shieldB(I), wear: brigandine(I), hat: dastar({ cloth: L, under: M }) }),
  sukhanRS: person({ ...P, frame: [19, 74, 9], brow: 0.2, open: 5, thick: 1, nose: 12, mouth: 'frown', lash: true, under: sword, wear: linen(M), hat: veil(C, M) }),
  bhangiGunRS: person({ ...O, hair: E, frame: [21, 76, 12], brow: 0.3, open: 4, thick: 3, nose: 14, beard: 8, lip: 7, under: ramrod, wear: linen(D), hat: dastar({ cloth: V, under: M }), over: wrinkles }),
  patialaRS: person({ ...P, frame: [22, 74, 13], brow: 1.9, open: 5, thick: 4, nose: 14, beard: 7, lip: 11, under: spear, wear: plated(S, Z), hat: helm(M, Z, G) }),
  mirRS: person({ ...P, frame: [20, 72, 10], brow: 0.7, open: 6, thick: 2, nose: 12, mouth: 'smile', lip: 5, under: linstock, wear: coat(M, W, G), hat: wound({ cloth: C, peak: M }) }),
  nidhanRS: person({ ...P, hair: W, frame: [22, 77, 13], brow: 1.9, open: 3, thick: 5, nose: 15, mouth: 'frown', beard: 16, lip: 11, under: sword, wear: furs(M, D), hat: dastar({ cloth: E, under: M }), over: wrinkles }),
  daskaRS: person({ ...O, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 3, nose: 13, beard: 3, lip: 9, under: musket, wear: linen(H), hat: pagri({ cloth: M }) }),
  // ---- 나와브의 사람들
  nizamRS: person({ ...P, frame: [21, 75, 12], brow: 1.5, open: 4, thick: 3, nose: 15, beard: 7, lip: 7, under: scimitar, wear: jewelled(N), hat: wound({ cloth: W, peak: N, gem: R }) }),
  kasRS: person({ ...P, frame: [22, 74, 13], brow: 1.7, open: 5, thick: 4, nose: 14, mouth: 'shout', beard: 5, lip: 8, under: spear, wear: brigandine(N), hat: wound({ cloth: D, peak: N }) }),
  ahmadRS: person({ ...P, hair: I, frame: [22, 75, 13], brow: 1, open: 4, thick: 4, nose: 14, beard: 9, lip: 9, under: sword, wear: plated(S, N), hat: wound({ cloth: Q, peak: N, gem: A }) }),
  novRS: person({ ...O, frame: [20, 72, 10], brow: -0.8, open: 6, thick: 2, nose: 11, chin: 3, lip: 3, under: linstock, wear: linen(N), hat: wound({ cloth: C, peak: N }) }),
  kutbRS: person({ ...P, frame: [20, 74, 11], brow: 1.8, open: 5, thick: 3, nose: 14, mouth: 'frown', chin: 7, lip: 6, under: scimitar, wear: plated(G, N), hat: helm(N, W, G) }),
  gateKRS: person({ ...P, frame: [24, 75, 15], brow: 1.3, open: 4, thick: 5, nose: 13, mouth: 'frown', beard: 8, lip: 10, under: shieldB(N), wear: brigandine(I), hat: helm(N, null, I) }),
  fathKRS: person({ ...P, frame: [22, 75, 13], brow: 0.9, open: 4, thick: 4, nose: 15, beard: 11, lip: 9, under: sword, wear: furs(N, INK.hide), hat: wound({ cloth: W, peak: Z }), over: scarred(35, 54) }),
  sahiRS: person({ ...O, frame: [20, 73, 10], brow: 0.2, open: 5, thick: 3, nose: 12, mouth: 'smile', chin: 5, lip: 4, under: bow, wear: linen(D), hat: wound({ cloth: N, peak: C }) }),
  muzafRS: person({ ...P, hair: W, frame: [21, 77, 11], brow: 0.8, open: 4, thick: 3, nose: 15, beard: 15, lip: 7, under: scimitar, wear: jewelled(N), hat: wound({ cloth: N, peak: W, gem: Q }), over: wrinkles }),
  sapperRS: person({ ...O, frame: [23, 73, 15], brow: 0.8, open: 5, thick: 4, nose: 12, beard: 3, lip: 7, under: (p) => p.paint(limb(86, 24, 2, 82, 104, 2.2), L, { tone: 0.8 }).paint(curve([[68, 34], [84, 20], [102, 28], [88, 26], [74, 34]]), I, { tone: 0.8 }), wear: bare(INK.umber, N), hat: bandana(D) }),
  hafizRS: person({ ...P, hair: I, frame: [21, 76, 11], brow: 0.5, open: 4, thick: 3, nose: 15, beard: 12, lip: 6, under: book, wear: kaftan(N, G), hat: wound({ cloth: C, peak: N, gem: V }), over: wrinkles }),
  desertRS: person({ ...O, frame: [21, 74, 12], brow: 1.2, open: 3, thick: 4, nose: 14, beard: 6, lip: 8, under: bow, wear: linen(Y), hat: wound({ cloth: D, peak: Y }) }),
  // ---- 산기슭과 구르카
  kishenRS: person({ ...P, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, nose: 13, mouth: 'frown', lip: 13, under: spear, wear: furs(H, INK.hide), hat: pagri({ cloth: H, gem: Q, plume: W }) }),
  narRS: person({ ...O, frame: [24, 73, 16], brow: 1.9, open: 5, thick: 5, nose: 12, mouth: 'shout', beard: 4, lip: 10, under: rock, wear: bare(INK.umber, H), hat: pagri({ cloth: L }) }),
  agarRS: person({ ...P, frame: [20, 75, 11], brow: 1.1, open: 3, thick: 3, nose: 15, beard: 9, lip: 6, under: bow, wear: furs(L, INK.hide), hat: wound({ cloth: H, peak: W }) }),
  bhimRS: person({ ...P, frame: [23, 74, 14], brow: 1.6, open: 5, thick: 5, nose: 14, beard: 6, lip: 11, under: spear, wear: mirror(H), hat: helm(H, W, I) }),
  amarRS: person({ skin: INK.skin, hair: I, frame: [22, 74, 13], brow: 1.6, open: 3, thick: 4, nose: 12, mouth: 'frown', lip: 11, under: kukri, wear: plated(S, U, G), hat: pagri({ cloth: W, gem: U, plume: W }), over: wrinkles }),
  gurkhaRS: person({ skin: INK.skin, hair: B, frame: [23, 71, 14], brow: 1.9, open: 4, thick: 3, nose: 10, mouth: 'shout', chin: 2, lip: 5, under: kukri, wear: brigandine(U), hat: gurkhaCap() }),
  // ---- 아프간 사람들
  azimRS: person({ ...P, frame: [22, 76, 13], brow: 1.3, open: 4, thick: 4, nose: 16, beard: 10, lip: 8, under: scimitar, wear: jewelled(Z), hat: wound({ cloth: W, peak: Z, gem: R }) }),
  ruhRS: person({ ...P, hair: E, frame: [20, 76, 10], brow: 0.7, open: 3, thick: 3, nose: 15, mouth: 'smile', beard: 12, lip: 5, under: bow, wear: furs(Z, INK.hide), hat: wound({ cloth: L, peak: Z }), over: wrinkles }),
  zamanRS: person({ ...P, frame: [23, 74, 14], brow: 1.8, open: 5, thick: 4, nose: 15, mouth: 'frown', beard: 7, lip: 9, under: spear, wear: plated(I, Z), hat: helm(Z, B) }),
  khattakRS: person({ ...P, frame: [22, 75, 13], brow: 1.5, open: 5, thick: 5, nose: 15, beard: 9, lip: 8, under: spear, wear: furs(L, D), hat: wound({ cloth: T, peak: Z }), over: scarred(60, 54) }),
  yusufRS: person({ ...P, frame: [21, 73, 12], brow: 2.1, open: 6, thick: 4, nose: 14, mouth: 'shout', beard: 5, lip: 7, under: sword, wear: linen(W), hat: wound({ cloth: C, peak: L }) }),
  // ---- 이야기 속의 사람들
  mahaRS: person({ ...P, frame: [22, 74, 13], brow: 1.2, open: 5, thick: 4, nose: 14, beard: 8, lip: 9, under: spear, wear: plated(S, R, G), hat: dastar({ cloth: R, under: K, gem: Q }) }),
  ochterRS: person({ skin: INK.pale, hair: E, frame: [21, 75, 12], brow: 0.6, open: 4, thick: 2, nose: 14, mouth: 'smile', wear: officer(R), hat: crop(E), over: wrinkles }),
  shujaRS: person({ ...P, frame: [20, 76, 10], brow: -0.6, open: 4, thick: 3, nose: 15, mouth: 'frown', beard: 12, lip: 6, under: beads, wear: jewelled(Z), hat: wound({ cloth: Z, peak: Q, gem: W }) }),
  allardRS: person({ skin: INK.pale, hair: I, frame: [20, 75, 10], brow: 0.8, open: 5, thick: 3, nose: 14, mouth: 'smile', beard: 10, lip: 8, under: scimitar, wear: officer(T, R), hat: crop(I) }),
  venturaRS: person({ skin: INK.skin, hair: B, frame: [21, 74, 12], brow: 1, open: 5, thick: 3, nose: 13, beard: 6, lip: 9, under: both(musket, purse), wear: officer(M), hat: crop(B) }),
  osborneRS: person({ skin: INK.pale, hair: Y, frame: [20, 73, 10], brow: 0.5, open: 6, thick: 2, nose: 12, mouth: 'smile', under: quill, wear: officer(R), hat: crop(Y) }),
};
