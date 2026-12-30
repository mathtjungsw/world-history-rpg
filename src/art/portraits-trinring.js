import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, purse } from './portraits-belisarius.js';
import { bow, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person } from './portraits-goryeo.js';
import { coiffure, deep, halberd } from './portraits-guanyiwu.js';
import { blade, cup, map } from './portraits-hanxin.js';
import { felted, iron, loose, pelts } from './portraits-huoqubing.js';
import { herbs, longSword, reins } from './portraits-liuyu.js';
import { banded } from './portraits-qijiguang.js';
import { coif, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, wingHelm } from './portraits-tang.js';
import { hammer } from './portraits-timur.js';
import { brush } from './portraits-wanggeon.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { bun, coatY, flag, patched, quilted, staff, torch } from './portraits-zhuyuanzhang.js';

// 가르친링 편의 인물. 붉은 흙을 얼굴에 칠한 풍습과 두 눈만 내놓는 갑옷, 등급마다 다른 팔의 장식은 『신당서』 토번전에 나온다.
// 붉은 천을 높이 감은 모자는 돈황 벽화 속 찬보의 모습에서 떠올렸다. 얼굴 생김새와 옷의 색은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, J = INK.skin, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver, HR = INK.hair;
const O = INK.tubo, M = INK.tang, P = INK.jujube, X = INK.yanqi, Z = INK.sea;
const grey = { hair: I }, white = { hair: E };
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 머리에 쓴 것

// 귀 앞으로 내린 땋은 머리와 터키석 구슬
const plaits = (hair = HR, bead = A) => (p) => {
  hairline(p, 34, hair);
  for (const side of [-1, 1]) {
    p.paint(limb(48 + side * 24, 36, 3.8, 48 + side * 30, 78, 3), hair, { tone: side < 0 ? 0.5 : 0.1, detail: (x, y) => (mod(y + Math.abs(x - 48) * 0.8, 6) < 2 ? -1.2 : 0.4) });
    for (const [y, r] of [[52, 2.6], [66, 2.4], [80, 3.4]]) p.paint(ellipse(48 + side * (24 + (y - 36) * 0.14), y, r, r), bead, { tone: 1.2 });
  }
};
// 이마와 두 볼, 턱에 붉은 흙을 칠한 얼굴
const ochre = (p) => { for (const [x, y, a, b] of [[34, 57, 4.4, 3.4], [62, 57, 4.4, 3.4], [48, 36, 2.6, 2.2]]) p.paint(ellipse(x, y, a, b), R, { tone: 0.8, edge: false, contrast: 0.4 }); };
// 비단을 여러 번 감아 높이 올린 모자. tall은 감은 층의 수
export const coiled = (cloth = O, gem = G, tall = 4, hair = HR, bead = A) => (p) => {
  plaits(hair, bead)(p);
  for (let k = tall - 1; k >= 0; k -= 1) { const y = 25 - k * 8, w = 25 - k * 2.6; p.paint(curve([[48 - w, y + 5], [48 - w - 2, y], [48 - w + 4, y - 5], [48 + w - 4, y - 7], [48 + w + 2, y - 2], [48 + w, y + 4], [48, y + 5]]), cloth, { tone: [0.5, 0.9, 0.6, 1, 0.7][k], detail: (x, v) => (mod(x * 0.5 + v, 7) === 0 ? -1 : 0.2) }); }
  p.paint(curve([[62, 28 - tall * 8], [76, 23 - tall * 8], [80, 34 - tall * 8], [70, 38 - tall * 8]]), cloth, { tone: 0.9 }); if (gem) p.paint(ellipse(48, 18, 4, 4.4), gem, { tone: 1.2 });
};
// 눈만 남기고 얼굴까지 덮는 쇠비늘 투구. 아래로 내려 두면 얼굴이 보인다
export const sealed = (metal = S, plume = O, shut = false) => (p) => {
  coif(p, I);
  if (shut) p.paint(curve([[27, 48], [48, 53], [69, 48], [73, 62], [66, 78], [48, 84], [30, 78], [23, 62]]), I, { tone: 0.5, detail: (x, y) => (mod(x + (mod(y, 6) < 3 ? 0 : 3), 6) === 0 || mod(y, 3) === 0 ? -1.1 : 0.4) });
  p.paint(curve([[24, 32], [27, 16], [38, 6], [48, 1], [58, 6], [69, 16], [72, 32], [48, 27]]), metal, { tone: 0.7, detail: (x) => (mod(Math.abs(x - 48), 8) === 7 ? -1.3 : 0.2) }).paint(limb(24, 31, 2.6, 72, 31, 2.6), G, { tone: 1 });
  p.paint(limb(48, 4, 1.4, 48, -6, 1.4), G, { tone: 1.1 }).paint(curve([[48, -7], [40, -5], [35, 3], [41, 5], [48, 0], [56, 6], [62, 3], [57, -5]]), plume, { tone: 1, detail: strands });
};
// 털 챙을 두른 초원의 모자
const furHat = (cloth = O, fur = H, hair = HR) => (p) => {
  plaits(hair)(p);
  p.paint(curve([[25, 32], [27, 15], [37, 6], [48, 3], [59, 6], [69, 15], [71, 32], [48, 26]]), cloth, { tone: 0.8, detail: (x) => (mod(Math.abs(x - 48), 9) === 8 ? -1.2 : 0.1) }).paint(ellipse(48, 3, 3.4, 3), R, { tone: 1.1 });
  p.paint(curve([[19, 37], [21, 26], [35, 20], [61, 20], [75, 26], [77, 37], [48, 31]]), fur, { tone: 0.8, detail: pelt });
};
// 토욕혼 사람의 챙 넓은 모자와 얼굴 옆 드림
const brim = (cloth = A, trim = C, hair = HR) => (p) => {
  hairline(p, 34, hair); for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 30], [48 + side * 28, 32], [48 + side * 29, 70], [48 + side * 22, 66]]), trim, { tone: side < 0 ? 0.8 : 0.3, detail: strands });
  p.paint(curve([[30, 24], [33, 8], [41, 1], [55, 1], [63, 8], [66, 24], [48, 21]]), cloth, { tone: 0.8, detail: strands }).paint(ellipse(48, 27, 33, 6.4), cloth, { tone: 0.6 }).paint(limb(31, 21, 1.8, 65, 21, 1.8), trim, { tone: 1 });
};
// 찬보의 관. 높이 감은 천 사이로 금판이 솟는다
const crowned = (cloth = O, metal = G, hair = HR) => (p) => {
  coiled(cloth, null, 5, hair, V)(p);
  for (const [x, h] of [[34, 8], [48, 14], [62, 8]]) p.paint(curve([[x - 6, 27], [x - 6, 27 - h], [x, 20 - h], [x + 6, 27 - h], [x + 6, 27]]), metal, { tone: 1.1 }).paint(ellipse(x, 24 - h * 0.5, 2.2, 2.6), x === 48 ? R : A, { tone: 1.3 });
  p.paint(limb(24, 29, 2.4, 72, 29, 2.4), metal, { tone: 1 });
};
// 짧게 자른 머리에 비단 띠를 두른 언기 사람. 왕은 금꽃을 단다
const cropped = (cloth = X, metal = null) => (p) => {
  p.paint(curve([[26, 36], [25, 20], [34, 9], [48, 5], [62, 9], [71, 20], [70, 36], [62, 27], [48, 25], [34, 27]]), HR, { tone: 0.5, detail: strands }).paint(limb(25, 25, 3.4, 71, 25, 3.4), cloth, { tone: 0.9 });
  for (const [x, y] of [[74, 30], [79, 38], [77, 47]]) p.paint(ellipse(x, y, 4, 5), cloth, { tone: 0.6 });
  if (metal) for (const x of [32, 48, 64]) p.paint(ellipse(x, x === 48 ? 15 : 18, 5, 6), metal, { tone: 1.2 }).paint(ellipse(x, x === 48 ? 15 : 18, 2, 2.4), R, { tone: 1.2 });
};

// ---- 옷과 손에 든 것

// 넓은 깃을 한쪽으로 여민 토번의 긴 옷
export const chuba = (cloth = O, trim = Y, inside = C) => (p, team) => {
  felted(cloth, trim)(p, team);
  p.paint(curve([[24, 78], [36, 71], [50, 86], [66, 104], [52, 104], [38, 92]]), trim, { tone: 0.8, detail: (x, y) => (mod(x + y, 8) < 2 ? -1 : 0.3) }).paint(curve([[72, 77], [61, 71], [49, 85], [55, 91]]), inside, { tone: 0.8, detail: strands });
};
// 이가 하나 빠진 쇠 냄비와 숟가락
const chippedPot = (p) => {
  p.paint(limb(88, 60, 1.5, 78, 86, 1.7), L, { tone: 1 }).paint(ellipse(89, 57, 3.4, 4.6), L, { tone: 1.2 });
  p.paint(curve([[60, 82], [92, 82], [91, 96], [84, 104], [68, 104], [61, 96]]), I, { tone: 0.6, detail: (x, y) => (mod(y, 7) === 0 ? -0.8 : 0.1) }).paint(ellipse(76, 82, 16, 3.8), I, { tone: 1.2 }).paint(ellipse(76, 82.4, 12.6, 2.4), C, { tone: 0.6 }).paint(shape([[64, 77], [70, 79], [66, 85]], { round: 0 }), O, { tone: 0.4 });
};
const seedBag = (p) => p.paint(curve([[64, 84], [70, 78], [84, 78], [91, 85], [94, 104], [62, 104]]), D, { tone: 0.7, detail: strands }).paint(limb(69, 81, 1.6, 87, 81, 1.6), R, { tone: 0.9 });
const paddle = (p) => p.paint(limb(82, 34, 2, 79, 104, 2.2), L, { tone: 0.8 }).paint(curve([[82, 38], [75, 28], [76, 8], [83, 2], [90, 9], [90, 28]]), L, { tone: 1.1, detail: strands });
const bundle = (p) => p.paint(curve([[62, 104], [60, 90], [68, 82], [86, 82], [94, 90], [94, 104]]), C, { tone: 0.6, detail: strands }).paint(curve([[70, 84], [64, 76], [73, 79], [77, 84], [82, 78], [91, 76], [84, 85]]), C, { tone: 1 });
const armlet = (metal = G) => (p) => { p.paint(limb(12, 92, 4, 28, 97, 4), metal, { tone: 1.1 }).paint(ellipse(20, 94, 3, 3), A, { tone: 1.3 }); };

// ---- 묶음

const tubo = (more) => person({ skin: U, frame: [23, 74, 14], brow: 1.2, open: 4, thick: 4, mouth: 'calm', nose: 12, chin: null, beard: 0, lip: 4, wear: chuba(), hat: both(coiled(), ochre), ...more });
const tang = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: mirror(S, G), hat: (p) => wingHelm(p, S, R, G), ...more });
const official = (more) => person({ skin: F, frame: [20, 75, 10], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: round(P), hat: (p) => putou(p, B, null), ...more });
const azha = (more) => person({ skin: T, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 4, lip: 5, wear: felted(A, C), hat: brim(), ...more });

export const TRINRING = {
  // 높이 감은 붉은 모자와 터키석, 붉은 흙을 칠한 볼, 목까지 덮는 쇠비늘 갑옷 위에 걸친 겉옷, 이 빠진 냄비
  trinring: person({
    skin: U, frame: [21, 75, 12], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 13, chin: 3, lip: 6, 
    wear(p, team) { scaled(I, O)(p, team); p.paint(curve([[2, 104], [6, 86], [22, 74], [36, 72], [30, 86], [26, 104]]), O, { tone: 0.8, detail: strands }).paint(limb(35, 73, 2.2, 28, 104, 2.2), Y, { tone: 1 }); },
    hat: both(coiled(O, G, 4), ochre), over: both(armlet(G), chippedPot),
  }),
  tsenbaTR: tubo({ skin: U, frame: [24, 75, 15], brow: 1.4, mouth: 'smile', beard: 3, lip: 6, wear: scaled(L, O), hat: both(coiled(R, G, 3), ochre), over: both(armlet(E), sword) }),
  tsennyenTR: tubo({ skin: T, frame: [20, 74, 11], brow: -0.8, open: 5, mouth: 'frown', beard: null, chin: 3, wear: both(scaled(I, N), pelts), hat: both(coiled(N, E, 3), ochre), under: bow, over: arrow }),
  staguTR: tubo({ skin: T, frame: [22, 73, 13], brow: 1.8, open: 5, mouth: 'smile', beard: null, lip: 5, wear: chuba(V, G, C), hat: both(furHat(V, H), ochre), over: reins }),
  gongrenTR: tubo({ skin: T, frame: [20, 72, 11], brow: 0.8, open: 6, thick: 3, mouth: 'smile', beard: null, lip: 1, wear: chuba(A, W, O), hat: both(coiled(O, A, 2), ochre), under: bow, over: seedBag }),
  mangpojeTR: tubo({ skin: U, frame: [22, 72, 14], brow: 2.2, open: 5, mouth: 'frown', beard: null, lip: 2, wear: scaled(S, O), hat: sealed(S, R), over: spear }),
  badisheTR: tubo({ skin: J, frame: [25, 75, 16], brow: 2, thick: 5, mouth: 'frown', beard: 4, lip: 6, wear: scaled(I, O), hat: sealed(I, W), over: longSword }),
  suheguiTR: azha({ skin: F, frame: [19, 75, 10], brow: -1, open: 4, mouth: 'frown', chin: 6, lip: 5, wear: felted(K, C), hat: brim(K, N), over: map }),
  zhongcongTR: tubo({ skin: T, frame: [19, 74, 10], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 13, beard: null, chin: 7, lip: 5, wear: round(O), hat: coiled(P, null, 2), over: scroll }),
  azhaTR: azha({ frame: [21, 73, 12], brow: 1.4, open: 5, mouth: 'smile', chin: null, lip: 3, wear: scaled(L, A), hat: brim(A, C), over: blade }),
  dondrupTR: tubo({ skin: J, frame: [25, 74, 17], brow: 0.8, thick: 5, mouth: 'smile', beard: 5, lip: 6, wear: both(scaled(I, L), pelts), hat: banded(O), over: hammer }),
  lhamoTR: person({ skin: T, frame: [21, 73, 12], brow: 0.3, open: 5, thick: 1, mouth: 'smile', nose: 11, lash: true, wear: chuba(P, V, C), hat: both(coiled(Y, A, 2), ochre), over: herbs }),
  norbuTR: tubo({ skin: U, frame: [20, 73, 11], brow: 0.6, open: 5, mouth: 'smile', beard: null, lip: 2, wear: both(patched(L), pelts), hat: both(furHat(H, L), ochre), under: bow, over: arrow }),
  tseringTR: tubo({ skin: U, frame: [22, 74, 14], brow: -0.8, open: 5, mouth: 'calm', beard: 1, lip: 3, wear: patched(D), hat: both(loose(O), ochre), over: spear }),
  gyatsoTR: tubo({ skin: J, frame: [23, 73, 15], brow: 0.4, open: 4, mouth: 'smile', beard: 2, lip: 5, wear: quilted(Z), hat: both(plaits(), folded(R)), over: paddle }),

  // ---- 초상만 있는 사람들
  stongtsenTR: tubo({ skin: J, frame: [21, 76, 12], brow: 0.4, open: 3, mouth: 'smile', nose: 14, beard: null, chin: 9, lip: 7, ...white, wear: chuba(P, G, C), hat: both(coiled(O, G, 4, E), wrinkles), over: cup }),
  tsennyaTR: tubo({ skin: T, frame: [22, 75, 13], brow: 0.2, open: 3, mouth: 'calm', beard: null, chin: 6, lip: 6, wear: chuba(N, G, C), hat: both(coiled(P, G, 4), ochre), over: scroll }),
  azhaElderTR: azha({ skin: U, frame: [20, 75, 11], brow: -0.4, open: 3, mouth: 'smile', chin: 11, lip: 7, ...white, wear: patched(A), hat: both(brim(D, C, E), wrinkles), over: staff }),
  liJinxingTR: tang({ skin: J, frame: [25, 75, 17], brow: 1, open: 6, thick: 5, mouth: 'calm', beard: 5, chin: null, wear: scaled(L, M), hat: iron(I, R), over: hammer }),
  yicongTR: official({ skin: F, frame: [19, 73, 9], brow: -1.2, open: 5, mouth: 'frown', chin: null, lip: 1, wear: deep(W, C), hat: bun({ cloth: W }) }),
  mangsongTR: tubo({ skin: T, frame: [21, 74, 12], brow: -0.4, open: 4, mouth: 'calm', beard: null, chin: 3, lip: 5, wear: chuba(O, G, W), hat: crowned(O, G) }),
  chenxingyanTR: official({ skin: J, frame: [19, 75, 9], brow: 1.2, open: 3, mouth: 'calm', chin: 10, lip: 7, ...grey, wear: round(R), hat: both((p) => putou(p, B, null), wrinkles), over: bundle }),
  wenchengTR: person({ skin: F, frame: [20, 73, 11], brow: 0.2, open: 4, thick: 1, mouth: 'smile', nose: 11, lash: true, ...grey, wear: deep(P, G), hat: coiffure(E, G), over: cup }),
  dusongTR: tubo({ skin: T, frame: [20, 72, 11], brow: 1.6, open: 4, mouth: 'frown', beard: null, lip: 3, wear: chuba(O, G, W), hat: crowned(R, G), under: bow, over: arrow }),
  trimalodTR: person({ skin: F, frame: [21, 74, 12], brow: 0.8, open: 4, thick: 1, mouth: 'calm', nose: 12, lash: true, wear: chuba(N, Y, C), hat: coiled(Y, R, 3, HR, V) }),
  lonyanTR: tubo({ skin: F, frame: [19, 75, 10], brow: 1.4, open: 3, thick: 2, mouth: 'smile', beard: null, chin: 5, lip: 7, wear: chuba(B, E, O), hat: coiled(K, E, 3) }),
  guoyuanzhenTR: official({ skin: F, frame: [22, 75, 12], brow: 1, open: 4, mouth: 'calm', chin: 6, lip: 6, wear: round(V), over: brush }),

  // ---- 맞선 사람들
  guodaifengTR: tang({ skin: F, frame: [23, 74, 14], brow: 2, open: 4, mouth: 'frown', chin: null, lip: 7, wear: mirror(G, P), hat: (p) => wingHelm(p, G, W, R), over: sword }),
  loadsTR: tang({ skin: J, frame: [22, 73, 15], brow: -1.2, open: 6, mouth: 'shout', chin: null, beard: 0, wear: quilted(D), hat: folded(M), over: reins }),
  ashinaTR: tang({ skin: T, frame: [22, 74, 13], brow: 1.4, open: 4, mouth: 'frown', nose: 14, chin: 3, lip: 6, wear: both(scaled(S, N), pelts), hat: iron(S, H), under: bow, over: arrow }),
  liushenliTR: tang({ skin: J, frame: [21, 76, 12], brow: 0.2, open: 4, mouth: 'calm', chin: 10, lip: 7, ...grey, wear: mirror(S, M), hat: both((p) => wingHelm(p, S, M, G), wrinkles), over: spear }),
  wangxiaojieTR: tang({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 5, mouth: 'smile', beard: 2, chin: null, lip: 5, wear: mirror(I, R), hat: (p) => wingHelm(p, I, R, G), over: both(scarred(36, 52), halberd) }),
  lixiaoyiTR: tang({ skin: F, frame: [20, 74, 11], brow: 0, open: 4, mouth: 'calm', chin: 4, lip: 4, wear: mirror(G, Y), hat: (p) => wingHelm(p, G, Y, S), over: longSword }),
  weipushanTR: tang({ skin: T, frame: [22, 73, 13], brow: 1.8, open: 4, mouth: 'frown', beard: 3, chin: null, wear: scaled(L, V), hat: iron(I, V), under: bow, over: arrow }),
  yanqiKingTR: person({ skin: T, frame: [21, 75, 12], brow: -0.4, open: 4, thick: 3, mouth: 'calm', nose: 15, chin: 6, lip: 6, wear: coatY(X, G, W), hat: cropped(X, G), over: cup }),
  yanqiGateTR: person({ skin: U, frame: [22, 74, 14], brow: 1, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 3, lip: 6, wear: scaled(L, X), hat: cropped(R), over: torch }),
  weidaijiaTR: official({ skin: J, frame: [21, 76, 12], brow: -0.6, open: 4, mouth: 'frown', chin: 8, lip: 6, ...grey, wear: mirror(S, P), hat: both((p) => wingHelm(p, S, W, P), wrinkles), over: pole }),
  yanwenguTR: tang({ skin: T, frame: [21, 73, 12], brow: 1.8, open: 6, mouth: 'shout', chin: null, lip: 4, wear: scaled(I, M), hat: iron(S, Y), over: spear }),
  lintaoTR: tang({ skin: U, frame: [24, 74, 16], brow: 1.4, thick: 5, mouth: 'frown', beard: 4, chin: null, wear: scaled(L, K), hat: iron(I, K), over: halberd }),
  beaconTR: tang({ skin: T, frame: [20, 73, 12], brow: -0.8, open: 6, mouth: 'shout', chin: null, beard: 0, lip: 2, wear: quilted(M), hat: banded(M), over: torch }),
  loushideTR: official({ skin: F, frame: [25, 75, 17], brow: -0.4, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 5, ...grey, wear: round(P), over: staff }),
  thugpushiTR: tang({ skin: J, frame: [23, 76, 13], brow: 1, open: 4, mouth: 'calm', chin: 7, lip: 7, ...grey, wear: mirror(G, Z), hat: (p) => wingHelm(p, G, Z, R), over: flag(M) }),
  tsongVanTR: tang({ skin: T, frame: [21, 72, 13], brow: 2.2, open: 5, mouth: 'shout', chin: null, lip: 3, wear: scaled(S, R), hat: iron(S, R), over: blade }),
};
