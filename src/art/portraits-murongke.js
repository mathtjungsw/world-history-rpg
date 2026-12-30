import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow } from './portraits-belisarius.js';
import { bow, folded, pole, twin } from './portraits-caocao.js';
import { jacket, plumes } from './portraits-gwanggaeto.js';
import { both, scaled, strap } from './portraits-gimyusin.js';
import { person } from './portraits-goryeo.js';
import { coiffure, deep, halberd, hemp } from './portraits-guanyiwu.js';
import { blade, cup, kingCrown, map, slips } from './portraits-hanxin.js';
import { antler, felted, iron, loose, pelts, pheasant } from './portraits-huoqubing.js';
import { dome, gauze, herbs, longSword, paired, reins, windHood } from './portraits-liuyu.js';
import { abacus, banded } from './portraits-qijiguang.js';
import { book, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { scroll } from './portraits-tang.js';
import { hammer } from './portraits-timur.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { bun, coatY, flag, patched, quilted, staff, torch } from './portraits-zhuyuanzhang.js';

// 모용각 편의 인물. 걸으면 흔들리는 금잎 관(보요관)은 『진서』 모용외 재기의 전승과 랴오닝에서 나온 금장식을, 정수리만 남긴 우문부의 머리는 『위서』를 따랐다.
// 염민의 양날 창은 『진서』에 나온다. 얼굴 생김새와 옷의 색은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, J = INK.skin, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver, HR = INK.hair, P = INK.jujube;
const O = INK.murong, Z = INK.houzhao, X = INK.yuwen, M = INK.ranwei, Q = INK.duankan, KO = INK.goguryeo, BU = INK.buyeo, JI = INK.beifu;
const grey = { hair: I }, white = { hair: E };
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 머리에 쓴 것

const leaf = (p, x, y, s = 1) => p.paint(curve([[x, y - 4 * s], [x - 3.4 * s, y + 0.5 * s], [x, y + 5.4 * s], [x + 3.4 * s, y + 0.5 * s]]), Y, { tone: 1.3 }).paint(limb(x, y - 2 * s, 0.5 * s, x, y + 3.6 * s, 0.4 * s), G, { tone: 0.4 });
// 걸을 때마다 흔들리는 금잎 관. twigs는 가지의 수
const buyao = (felt = O, twigs = 5, band = G, hair = HR) => (p) => {
  hairline(p, 34, hair);
  for (const side of [-1, 1]) p.paint(limb(48 + side * 24, 34, 3.4, 48 + side * 29, 72, 2.4), hair, { tone: side < 0 ? 0.4 : 0.1, detail: strands });
  p.paint(curve([[25, 32], [27, 23], [37, 18], [48, 16], [59, 18], [69, 23], [71, 32], [48, 27]]), felt, { tone: 0.8, detail: strands });
  const list = [[48, 2], [36, 4], [60, 4], [27, 10], [69, 10]].slice(0, twigs);
  for (const [x, y] of list) p.paint(limb(48 + (x - 48) * 0.35, 22, 1.7, x, y, 1.1), G, { tone: 0.8 });
  for (const [x, y] of list) { const m = [48 + (x - 48) * 0.7, (y + 22) * 0.5]; leaf(p, x - 4, y + 4, 0.9); leaf(p, x + 4, y + 4, 0.9); if (x !== 48) leaf(p, m[0] + (x < 48 ? -4 : 4), m[1] + 5, 0.75); }
  p.paint(limb(24, 31, 3.6, 72, 31, 3.6), band, { tone: 0.9, detail: (x) => (mod(x, 8) < 2 ? -1.2 : 0.3) }).paint(ellipse(48, 30, 3.8, 3.8), R, { tone: 1.2 });
};
// 털을 댄 투구. tag면 관자놀이 옆에 금잎 하나가 삐져나온다
export const furHelm = (metal = I, plume = O, fur = H, tag = false) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 28], [48 + side * 28, 31], [48 + side * 32, 50], [48 + side * 30, 66], [48 + side * 23, 63], [48 + side * 20, 46]]), metal, { tone: side < 0 ? 0.4 : 0, detail: (x, y) => (mod(y, 7) === 0 || mod(x + (mod(y, 14) < 7 ? 0 : 4), 8) === 0 ? -1.2 : 0.3) });
  if (plume) p.paint(curve([[47, 1], [40, -7], [27, -7], [14, 2], [8, 18], [20, 9], [33, 5], [45, 7]]), plume, { tone: 0.9, detail: strands });
  p.paint(curve([[24, 32], [26, 15], [36, 5], [48, 0], [60, 5], [70, 15], [72, 32], [48, 26]]), metal, { tone: 0.8, detail: (x) => (mod(Math.abs(x - 48), 11) === 10 ? -1.3 : 0.2) }).paint(limb(48, 2, 1.8, 48, 22, 1.5), G, { tone: 1 }).paint(ellipse(48, 1, 3.4, 3), G, { tone: 1.2 });
  p.paint(curve([[20, 37], [21, 26], [35, 20], [61, 20], [75, 26], [76, 37], [48, 31]]), fur, { tone: 0.8, detail: pelt });
  if (tag) { p.paint(limb(72, 34, 1, 74, 42, 0.9), G, { tone: 1 }); leaf(p, 74, 48, 1.5); }
};
// 털 챙을 두른 초원의 모자
const steppe = (cloth = O, fur = H, hair = HR) => (p) => {
  hairline(p, 34, hair);
  for (const side of [-1, 1]) p.paint(limb(48 + side * 24, 34, 3.6, 48 + side * 30, 74, 2.8), hair, { tone: side < 0 ? 0.5 : 0.1, detail: (x, y) => (mod(y + Math.abs(x - 48) * 0.8, 6) < 2 ? -1.2 : 0.4) });
  p.paint(curve([[26, 30], [27, 14], [37, 6], [48, 3], [59, 6], [69, 14], [70, 30], [48, 25]]), cloth, { tone: 0.8, detail: (x) => (mod(Math.abs(x - 48), 9) === 8 ? -1.2 : 0.1) });
  p.paint(curve([[20, 37], [21, 26], [35, 20], [61, 20], [75, 26], [76, 37], [48, 31]]), fur, { tone: 0.8, detail: pelt });
};
// 끝이 앞으로 꺾인 조나라의 뾰족한 모자
const peak = (cloth = Z, fur = H) => (p) => {
  hairline(p, 34);
  p.paint(curve([[25, 32], [27, 14], [36, 2], [46, -8], [60, -12], [57, -2], [65, 10], [71, 30], [48, 25]]), cloth, { tone: 0.8, detail: strands });
  p.paint(curve([[21, 36], [22, 26], [36, 20], [60, 20], [74, 26], [75, 36], [48, 31]]), fur, { tone: 0.7, detail: pelt });
};
// 정수리만 남기고 깎은 우문부의 머리
const tonsured = (tie = X, metal = null) => (p) => {
  p.paint(curve([[34, 20], [34, 8], [42, -2], [54, -2], [62, 8], [62, 20], [48, 16]]), HR, { tone: 0.7, detail: strands }).paint(curve([[40, 6], [30, 4], [20, 16], [15, 40], [22, 58], [28, 40], [32, 20], [42, 14]]), HR, { tone: 0.3, detail: strands });
  p.paint(limb(36, 11, 2.4, 60, 11, 2.4), metal ?? tie, { tone: 1.1 }).paint(limb(25, 28, 2.8, 71, 28, 2.8), tie, { tone: 0.9 }); if (metal) for (const x of [36, 48, 60]) p.paint(ellipse(x, 28, 3.6, 3.8), metal, { tone: 1.3 });
};
// 부여의 흰 천을 두른 털모자
const whiteCap = (trim = BU, metal = null) => (p) => {
  hairline(p, 34); for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 28], [48 + side * 30, 32], [48 + side * 30, 56], [48 + side * 23, 54]]), H, { tone: side < 0 ? 0.4 : 0, detail: pelt });
  p.paint(curve([[27, 26], [30, 8], [40, 0], [56, 0], [66, 8], [69, 26], [48, 21]]), W, { tone: 0.7, detail: strands }).paint(limb(30, 15, 2, 66, 15, 2), trim, { tone: 1 }).paint(curve([[21, 36], [23, 25], [36, 20], [60, 20], [73, 25], [75, 36], [48, 30]]), H, { tone: 0.7, detail: pelt }); if (metal) p.paint(ellipse(48, 9, 4.4, 5), metal, { tone: 1.3 });
};
// 붉은 두건 위로 닭볏처럼 세운 술
const redHelm = (metal = B, crest = M) => (p) => {
  hairline(p, 34);
  p.paint(curve([[40, 6], [36, -8], [44, -16], [49, -5], [57, -15], [60, -4], [56, 7]]), crest, { tone: 1, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 28], [48 + side * 28, 32], [48 + side * 34, 62], [48 + side * 25, 60], [48 + side * 21, 44]]), crest, { tone: side < 0 ? 0.5 : 0.1, detail: strands });
  p.paint(curve([[24, 33], [26, 16], [36, 6], [48, 2], [60, 6], [70, 16], [72, 33], [58, 27], [48, 32], [38, 27]]), metal, { tone: 0.9, detail: (x) => (mod(Math.abs(x - 48), 10) === 9 ? -1.3 : 0.2) }).paint(limb(25, 32, 2.2, 38, 27, 2), G, { tone: 1 }).paint(limb(38, 27, 2, 48, 32, 2), G, { tone: 1.1 }).paint(limb(48, 32, 2, 58, 27, 2), G, { tone: 1 }).paint(limb(58, 27, 2, 71, 32, 2.2), G, { tone: 0.8 });
};
// 유리구슬처럼 짧게 자른 오늘의 머리
const bob = (p) => p.paint(curve([[23, 58], [22, 28], [32, 12], [48, 8], [64, 12], [74, 28], [73, 58], [66, 48], [65, 32], [48, 30], [31, 32], [30, 48]]), HR, { tone: 0.5, detail: strands });

// ---- 옷과 손에 든 것

// 한 손에 쥔 쇠사슬
const chain = (p) => {
  p.paint(limb(84, 104, 6, 80, 90, 5.4), J, { tone: 0.6 });
  for (let i = 0; i < 9; i += 1) { const t = i / 8, x = 60 + t * 34, y = 78 + Math.sin(t * Math.PI) * 9 - t * 6; if (i % 2) p.paint(ellipse(x, y, 2, 3.6), S, { tone: 0.4 }); else p.paint(ellipse(x, y, 4.6, 3.2), S, { tone: 1.3 }).paint(ellipse(x, y, 2.4, 1.2), I, { tone: 0.2 }); }
  for (const [x, y] of [[74, 85], [79, 83], [84, 83], [89, 85]]) p.paint(ellipse(x, y, 2.9, 4), J, { tone: 0.8 });
};
const oneLeaf = (p) => { p.paint(curve([[62, 98], [70, 90], [84, 90], [93, 98], [88, 104], [66, 104]]), J, { tone: 0.6 }); leaf(p, 78, 84, 2.2); };
const twinBlade = (p) => { p.paint(limb(84, 4, 2, 84, 104, 2.2), L, { tone: 0.8 }).paint(shape([[84, -14], [90, 6], [84, 16], [78, 6]], { round: 0.1 }), S, { tone: 1.3 }).paint(shape([[84, 86], [89, 94], [84, 108], [79, 94]], { round: 0.1 }), S, { tone: 1 }).paint(ellipse(84, 18, 4, 3), R, { tone: 1 }); };
const ladder = (p) => { for (const x of [72, 90]) p.paint(limb(x, 10, 2.2, x - 3, 104, 2.2), L, { tone: 0.8 }); for (const y of [24, 44, 64, 84]) p.paint(limb(71, y, 1.8, 89, y - 1, 1.8), L, { tone: 1.1 }); };
const seedSack = (p) => p.paint(curve([[62, 84], [70, 78], [84, 78], [92, 85], [94, 104], [62, 104]]), D, { tone: 0.7, detail: strands }).paint(limb(69, 81, 1.6, 87, 81, 1.6), BU, { tone: 0.9 });
const roofTile = (p) => { for (const [x, y] of [[72, 92], [86, 88]]) p.paint(curve([[x - 8, y + 8], [x - 8, y - 2], [x, y - 8], [x + 8, y - 2], [x + 8, y + 8], [x, y + 3]]), INK.roof, { tone: 1, detail: strands }); };
const oxHorn = (p) => p.paint(curve([[66, 96], [72, 84], [84, 78], [94, 66], [92, 84], [82, 96], [72, 102]]), C, { tone: 0.8, detail: strands });
const sweater = (p, team) => { coatY(A, W, W)(p, team); for (const y of [88, 96]) p.paint(limb(18, y, 1.4, 78, y, 1.4), Y, { tone: 1 }); };
const furCoat = (cloth, fur = H) => (p, team) => { felted(cloth, G)(p, team); p.paint(curve([[22, 80], [34, 71], [48, 82], [62, 71], [74, 80], [62, 90], [48, 94], [34, 90]]), fur, { tone: 0.8, detail: pelt }); };

// ---- 묶음

const yan = (more) => person({ skin: F, frame: [21, 75, 12], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 4, lip: 4, wear: scaled(I, O), hat: buyao(), ...more });
const clerk = (more) => person({ skin: F, frame: [20, 75, 10], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: deep(O, W), hat: gauze(), ...more });
const zhao = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 15, chin: null, beard: 3, lip: 5, wear: scaled(L, Z), hat: furHelm(S, Z), ...more });
const yuw = (more) => person({ skin: U, frame: [23, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 12, beard: 2, chin: null, lip: 4, wear: both(scaled(L, X), pelts), hat: tonsured(), ...more });
const gogu = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 4, mouth: 'calm', nose: 13, chin: 4, lip: 5, wear: scaled(I, KO), hat: strap(I, R), ...more });
const wei = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: 4, lip: 4, wear: paired(I), hat: redHelm(), ...more });
const duan = (more) => person({ skin: F, frame: [22, 74, 13], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 3, lip: 5, wear: scaled(S, Q), hat: steppe(Q), ...more });
const eastern = (more) => person({ skin: F, frame: [20, 75, 11], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 5, lip: 4, wear: paired(S), hat: dome(), ...more });

export const MURONGKE = {
  // 흰 털을 댄 검은 투구와 관자놀이 옆의 금잎 하나, 쇠비늘 갑옷 위의 금빛 겉옷, 손에 쥔 쇠사슬
  murongke: person({
    skin: F, frame: [20, 75, 11], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 13, chin: 3, lip: 4,
    wear(p, team) { scaled(B, O)(p, team); for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 73], [48 + side * 30, 77], [48 + side * 45, 90], [48 + side * 47, 104], [48 + side * 30, 104], [48 + side * 24, 88]]), O, { tone: side < 0 ? 0.9 : 0.4, detail: strands }); p.paint(curve([[28, 82], [34, 72], [48, 79], [62, 72], [68, 82], [48, 89]]), W, { tone: 0.8, detail: pelt }); },
    hat: furHelm(B, O, W, true), over: chain,
  }),
  murongchuiMK: yan({ skin: F, frame: [20, 74, 11], brow: 1.6, open: 5, mouth: 'smile', chin: null, lip: 3, wear: scaled(S, O), hat: furHelm(S, R, H), over: longSword }),
  muronghanMK: yan({ skin: J, frame: [22, 76, 13], brow: 0.6, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 4, chin: null, lip: 6, ...grey, wear: both(scaled(L, O), pelts), hat: both(loose(L), wrinkles), under: bow, over: arrow }),
  muyugenMK: yan({ skin: T, frame: [24, 75, 16], brow: 1.8, open: 4, thick: 5, mouth: 'frown', beard: 5, chin: null, lip: 6, ...grey, wear: scaled(I, P), hat: furHelm(I, null, H), over: both(scarred(38, 50), hammer) }),
  xianyuliangMK: yan({ skin: J, frame: [23, 77, 13], brow: 0.8, open: 4, thick: 4, mouth: 'calm', nose: 14, chin: 10, lip: 7, wear: scaled(S, N), hat: dome(S, W, G), over: spear }),
  yangwuMK: clerk({ skin: F, frame: [19, 76, 9], brow: -0.4, open: 3, mouth: 'smile', chin: 12, lip: 7, ...grey, wear: patched(O), hat: both(gauze(O), wrinkles), over: book }),
  huangfuzhenMK: clerk({ skin: T, frame: [20, 74, 11], brow: 1.2, open: 4, thick: 3, mouth: 'calm', chin: 5, lip: 6, wear: deep(N, C), hat: gauze(C), over: slips }),
  fengyiMK: clerk({ skin: J, frame: [21, 75, 12], brow: 0, open: 4, mouth: 'smile', chin: 8, lip: 6, wear: scaled(L, V), hat: gauze(V, G), under: bow, over: arrow }),
  fuyanMK: yan({ skin: T, frame: [22, 73, 13], brow: 1.2, open: 5, thick: 4, mouth: 'smile', beard: 1, chin: null, lip: 2, wear: scaled(I, V), hat: furHelm(I, V, L), over: spear }),
  murongjunMK: yan({ skin: F, frame: [22, 74, 13], brow: 0.8, open: 4, mouth: 'calm', beard: 2, chin: null, lip: 5, wear: scaled(S, A), hat: buyao(A, 3), over: blade }),
  gaokaiMK: clerk({ skin: T, frame: [20, 73, 11], brow: 0.6, open: 5, thick: 3, mouth: 'smile', chin: null, lip: 2, wear: paired(L, D), hat: folded(D), over: map }),
  yuewanMK: yan({ skin: J, frame: [21, 74, 12], brow: 1.6, open: 4, mouth: 'frown', chin: 5, lip: 4, wear: scaled(B, R), hat: furHelm(B, R, H), over: reins }),
  jiajianMK: person({ skin: J, frame: [20, 76, 11], brow: 0.4, open: 3, thick: 3, mouth: 'calm', nose: 14, chin: 13, lip: 8, ...white, wear: hemp(D), hat: both(bun({ cloth: D, hair: E }), wrinkles), under: bow, over: arrow }),
  liupeiMK: yan({ skin: U, frame: [23, 73, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', beard: 0, chin: null, wear: scaled(L, O), hat: iron(I, H), over: both(scarred(58, 50), sword) }),
  horseDocMK: person({ skin: T, frame: [21, 72, 12], brow: -0.4, open: 6, thick: 1, mouth: 'smile', nose: 11, lash: true, wear: quilted(V), hat: steppe(D, L), over: herbs }),
  smithMK: person({ skin: J, frame: [24, 74, 16], brow: 1, open: 4, thick: 5, mouth: 'smile', nose: 12, beard: 0, lip: 3, chin: null, wear: patched(L), hat: banded(O), over: both(hammer, chain) }),
  scoutMK: yan({ skin: U, frame: [20, 73, 11], brow: 0.2, open: 6, thick: 3, mouth: 'smile', chin: null, lip: 1, wear: both(quilted(K), pelts), hat: windHood(K, H), under: bow, over: arrow }),

  // ---- 초상만 있는 사람들
  murongdianMK: yan({ skin: F, frame: [22, 76, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 14, chin: 8, lip: 7, wear: furCoat(P, B), hat: buyao(P, 5, G), over: sword }),
  murongjunkingMK: yan({ skin: F, frame: [21, 76, 12], brow: 1, open: 4, mouth: 'calm', nose: 14, chin: 7, lip: 5, wear: deep(B, R), hat: kingCrown(B, G), over: scroll }),
  murongweiMK: person({ skin: F, frame: [19, 70, 10], brow: 0, open: 6, thick: 2, mouth: 'smile', nose: 10, wear: deep(R, G), hat: buyao(R, 3) }),
  gaoLadyMK: person({ skin: F, frame: [20, 73, 11], brow: -0.4, open: 4, thick: 1, mouth: 'smile', nose: 11, lash: true, wear: deep(K, C), hat: coiffure(HR, L), over: oneLeaf }),
  zhouLadyMK: person({ skin: F, frame: [21, 74, 12], brow: -0.6, open: 4, thick: 2, mouth: 'calm', nose: 12, lash: true, ...white, wear: jacket(W, KO, true), hat: both(coiffure(E, G), wrinkles) }),
  wangmengMK: person({ skin: T, frame: [22, 76, 12], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 14, chin: 9, lip: 6, wear: deep(Q, C), hat: gauze(Q, G), over: scroll }),
  clerkMK: clerk({ skin: F, frame: [20, 73, 12], brow: -1.4, open: 6, mouth: 'frown', chin: null, lip: 2, wear: deep(D, L), hat: gauze(L), over: abacus }),
  visitorMK: person({ skin: J, frame: [22, 71, 14], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 9, wear: sweater, hat: bob }),

  // ---- 맞선 사람들
  rearMK: zhao({ skin: J, frame: [24, 75, 15], beard: 5, mouth: 'shout', wear: scaled(I, Z), hat: furHelm(I, R), over: halberd }),
  ladderMK: zhao({ frame: [22, 73, 14], brow: -1, open: 5, mouth: 'frown', beard: 0, wear: quilted(Z), hat: peak(), over: ladder }),
  maqiuMK: zhao({ skin: J, frame: [25, 75, 17], brow: 1.8, open: 5, mouth: 'smile', beard: 6, wear: both(scaled(B, Z), pelts), hat: furHelm(B, Z, L), over: cup }),
  yangyuMK: zhao({ skin: F, frame: [20, 75, 10], brow: -0.8, mouth: 'frown', nose: 13, beard: 0, chin: 8, lip: 6, wear: deep(Z, C), hat: gauze(Z), over: slips }),
  bieChiefMK: yuw({ skin: J, frame: [23, 75, 14], brow: 0.6, open: 3, mouth: 'calm', beard: 4, ...grey, wear: furCoat(X), hat: steppe(X, W), over: staff }),
  bieRiderMK: yuw({ skin: T, frame: [20, 73, 11], brow: 1.8, open: 5, mouth: 'smile', beard: null, lip: 2, hat: tonsured(R), under: bow, over: arrow }),
  sinseongMK: gogu({ skin: T, frame: [22, 76, 12], chin: 9, lip: 6, ...grey, hat: strap(S, R), over: spear }),
  borderMK: gogu({ skin: U, frame: [21, 73, 12], brow: 1.6, mouth: 'smile', chin: null, beard: 1, wear: scaled(L, KO), hat: plumes(L, W), under: bow, over: arrow }),
  yidouguiMK: yuw({ skin: J, frame: [24, 76, 15], brow: 0.4, open: 3, mouth: 'frown', beard: 6, lip: 7, wear: furCoat(X, W), hat: tonsured(X, G), over: cup }),
  sheyeganMK: yuw({ skin: U, frame: [26, 75, 18], brow: 2.2, thick: 5, mouth: 'shout', beard: 5, wear: scaled(I, X), hat: antler(X), over: halberd }),
  nansuMK: gogu({ skin: F, frame: [21, 76, 11], brow: 0.8, mouth: 'frown', chin: 11, lip: 7, wear: scaled(S, KO), hat: plumes(KO, G), over: sword }),
  nansuBowMK: gogu({ skin: T, frame: [20, 73, 11], brow: 2, open: 5, mouth: 'shout', chin: null, lip: 2, wear: scaled(L, R), hat: strap(I, W), over: roofTile }),
  buyeoKingMK: person({ skin: F, frame: [21, 75, 12], brow: -0.8, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 10, lip: 7, ...grey, wear: jacket(W, BU, true), hat: whiteCap(BU, G), over: sword }),
  daegaMK: person({ skin: T, frame: [23, 74, 14], brow: -0.4, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 4, lip: 5, wear: both(quilted(BU), pelts), hat: whiteCap(L), over: seedSack }),
  wangtuoMK: zhao({ skin: T, frame: [21, 75, 12], brow: -0.8, mouth: 'frown', nose: 13, beard: 0, chin: 6, lip: 5, wear: paired(I, Z), hat: dome(I, Z), over: sword }),
  jiGateMK: zhao({ skin: J, frame: [24, 73, 16], brow: 1, open: 5, mouth: 'smile', nose: 12, beard: 3, wear: quilted(K), hat: iron(I, K), over: torch }),
  baitongMK: wei({ skin: J, frame: [24, 75, 16], brow: 2, thick: 5, mouth: 'shout', beard: 5, chin: null, over: halberd }),
  houkanMK: wei({ skin: F, frame: [20, 75, 11], brow: -1, open: 4, thick: 2, mouth: 'frown', chin: 7, lip: 6, wear: deep(M, C), hat: gauze(M), over: map }),
  // 비늘 갑옷과 붉은 술, 양쪽에 날이 달린 창
  ranminMK: wei({ skin: J, frame: [24, 76, 14], brow: 2, open: 5, thick: 5, mouth: 'smile', nose: 14, beard: 3, chin: null, lip: 5, wear: scaled(B, M), hat: redHelm(B, R), over: both(scarred(60, 46), twinBlade) }),
  dongrunMK: wei({ skin: T, frame: [21, 75, 12], brow: -0.4, mouth: 'frown', chin: 6, lip: 5, wear: paired(S), hat: redHelm(S, M), over: spear }),
  zhangwenMK: wei({ skin: F, frame: [20, 73, 11], brow: 0.4, open: 5, mouth: 'calm', chin: null, lip: 3, wear: paired(L), hat: redHelm(I, D), over: longSword }),
  jinguangMK: wei({ skin: U, frame: [21, 73, 12], brow: 2.2, open: 4, mouth: 'smile', beard: 1, chin: null, wear: scaled(B, N), hat: windHood(N, B), over: blade }),
  sulinMK: person({ skin: U, frame: [22, 73, 14], brow: 1.4, open: 6, thick: 4, mouth: 'shout', nose: 12, beard: 2, lip: 4, wear: patched(Y), hat: pheasant(Y), over: flag(Y) }),
  courtMK: person({ skin: T, frame: [22, 74, 14], brow: -1.2, open: 5, thick: 3, mouth: 'frown', nose: 12, chin: 4, lip: 5, wear: hemp(K), hat: gauze(D), over: scroll }),
  lvhuMK: zhao({ skin: J, frame: [22, 76, 12], brow: 1, open: 3, mouth: 'smile', nose: 13, beard: 0, chin: 9, lip: 7, ...grey, wear: scaled(I, L), hat: both(furHelm(I, L, K), wrinkles), over: reins }),
  lukouMK: zhao({ skin: T, frame: [23, 73, 15], brow: -1, open: 5, mouth: 'frown', nose: 11, beard: 1, wear: quilted(L), hat: folded(Z), over: abacus }),
  duankanMK: duan({ skin: F, frame: [23, 76, 13], brow: 2, mouth: 'frown', nose: 14, beard: 3, chin: null, lip: 7, wear: furCoat(Q, B), hat: buyao(Q, 3, E), over: sword }),
  duanqinMK: duan({ skin: F, frame: [20, 73, 11], brow: 1, open: 5, mouth: 'shout', chin: null, lip: 2, hat: steppe(Q, W), over: spear }),
  yuanfanMK: duan({ skin: T, frame: [20, 76, 10], brow: 0.2, mouth: 'calm', chin: 9, lip: 6, wear: paired(I, Q), hat: gauze(Q), over: longSword }),
  zhutuMK: duan({ skin: J, frame: [24, 74, 15], brow: 2.2, thick: 5, mouth: 'shout', nose: 12, beard: 2, chin: null, wear: both(scaled(L, R), pelts), hat: loose(P), over: hammer }),
  zhugeyouMK: eastern({ skin: F, frame: [21, 76, 11], brow: 1, mouth: 'smile', chin: 8, lip: 6, wear: scaled(S, JI), hat: gauze(JI, G), over: flag(JI) }),
  taishanMK: eastern({ skin: T, frame: [23, 74, 14], brow: 1.6, mouth: 'frown', beard: 3, chin: null, hat: dome(I, JI), over: halberd }),
  yewangMK: zhao({ skin: U, frame: [22, 73, 13], brow: 2, open: 5, mouth: 'shout', beard: 2, wear: scaled(B, L), hat: iron(B, H), over: torch }),
  shenjinMK: eastern({ skin: F, frame: [20, 75, 10], brow: 0.8, open: 4, mouth: 'calm', chin: 5, lip: 4, wear: paired(I, W), hat: dome(S, W), over: sword }),
  volunteerMK: eastern({ skin: J, frame: [22, 73, 14], brow: 0.2, open: 5, mouth: 'smile', beard: 0, chin: null, lip: 3, wear: quilted(JI), hat: folded(JI), over: pole }),
};
