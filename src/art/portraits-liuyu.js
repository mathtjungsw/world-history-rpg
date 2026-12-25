import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, javelins, whip } from './portraits-belisarius.js';
import { bow, cap, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person } from './portraits-goryeo.js';
import { axe, band, coiffure, deep, halberd, hemp, lacquer } from './portraits-guanyiwu.js';
import { blade, kingCrown, map, slips } from './portraits-hanxin.js';
import { antler, cone, felted, horseFace, iron, pelts, pheasant } from './portraits-huoqubing.js';
import { habit } from './portraits-nobunaga.js';
import { abacus, banded, pouch } from './portraits-qijiguang.js';
import { book, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, scroll } from './portraits-tang.js';
import { brush, oar } from './portraits-wanggeon.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { bamboo, bun, coatY, flag, letter, messy, patched, quilted, staff, tears, torch } from './portraits-zhuyuanzhang.js';

// 유유 편의 인물. 유유는 키가 일곱 자 여섯 치에 골격이 남달랐다는 『송서』를, 노순은 눈동자가 맑았다는 『진서』를, 괴은은 왼쪽 눈에 화살을 맞았다는
// 『송서』를 따랐다. 두 쪽 갑옷(양당개)과 옻칠한 비단 관(농관), 선비족의 바람막이 모자는 남북조의 흙인형과 벽돌 그림에서 떠올렸다. 나머지는 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver, P = INK.sui;
const M = INK.beifu, Z = INK.wudou, X = INK.huanchu, O = INK.tuoba, Q = INK.yan;
const grey = { hair: I }, white = { hair: E };
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);
const weave = (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -0.8 : 0.2);

// ---- 머리에 쓴 것

// 북부군의 투구. 이마에 챙이 내려오고 목 가리개가 어깨까지 닿는다
export const dome = (metal = S, plume = R, trim = G) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 28], [48 + side * 27, 30], [48 + side * 33, 50], [48 + side * 32, 68], [48 + side * 24, 66], [48 + side * 20, 48]]), metal, { tone: side < 0 ? 0.5 : -0.1, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -1.3 : 0.2) });
  if (plume) p.paint(curve([[46, 4], [42, -6], [30, -5], [18, 4], [12, 20], [22, 12], [34, 8], [44, 10]]), plume, { tone: 0.9, detail: strands });
  p.paint(curve([[23, 32], [25, 16], [35, 6], [48, 2], [61, 6], [71, 16], [73, 32], [60, 27], [48, 33], [36, 27]]), metal, { tone: 0.9, detail: (x) => (Math.floor(Math.abs(x - 48)) % 12 === 11 ? -1.3 : 0.2) });
  p.line(trim, 3, 24, 31, 36, 27, 2.4).line(trim, 3, 36, 27, 48, 32, 2.4).line(trim, 3, 48, 32, 60, 27, 2.4).line(trim, 2, 60, 27, 72, 31, 2.4).paint(limb(48, 4, 2, 48, 28, 1.6), trim, { tone: 0.9 }).paint(ellipse(48, 3, 3.6, 3), trim, { tone: 1.2 });
};
// 옻칠한 성긴 비단으로 만든 높은 관(농관)
export const gauze = (tie = R, gem = null) => (p) => {
  hairline(p, 34);
  p.paint(curve([[25, 30], [23, 8], [31, -3], [48, -5], [65, -3], [73, 8], [71, 30], [48, 25]]), B, { tone: 1.2, detail: weave }).paint(curve([[34, 24], [35, 9], [48, 6], [61, 9], [62, 24], [48, 21]]), INK.hair, { tone: 0.6 });
  p.paint(limb(24, 30, 2.6, 72, 30, 2.6), B, { tone: 0.6 }).line(tie, 3, 27, 34, 42, 74, 1.4).line(tie, 2, 69, 34, 54, 74, 1.4); if (gem) p.paint(ellipse(48, 22, 4, 5), gem, { tone: 1.2 });
};
// 오두미도 신도의 살굿빛 두건
export const cowl = (cloth = Z, knot = null) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 28], [48 + side * 30, 32], [48 + side * 36, 56], [48 + side * 30, 62], [48 + side * 24, 46]]), cloth, { tone: side < 0 ? 0.4 : 0, detail: strands });
  p.paint(curve([[23, 32], [25, 15], [36, 5], [48, 2], [61, 5], [71, 15], [73, 32], [48, 26]]), cloth, { tone: 0.8, detail: (x, y) => (Math.floor(y + Math.abs(x - 48) * 0.3) % 7 === 0 ? -1 : 0.2) }).paint(limb(24, 30, 3, 72, 30, 3), knot ?? cloth, { tone: 0.5 }).paint(ellipse(48, 29, 4.6, 4), knot ?? cloth, { tone: 1.1 });
};
// 연꽃 모양의 도사 관
const lotus = (metal = G) => (p) => {
  p.paint(curve([[25, 42], [24, 26], [33, 13], [48, 9], [63, 13], [72, 26], [71, 42], [62, 31], [48, 28], [34, 31]]), INK.hair, { tone: 0.4, detail: strands });
  for (const [d, h, t] of [[-13, 2, 0.4], [13, 2, 0.2], [-7, -4, 0.8], [7, -4, 0.7], [0, -7, 1.2]]) p.paint(curve([[48 + d * 0.6 - 4, 15], [48 + d - 5, 5 + h], [48 + d, h - 3], [48 + d + 5, 5 + h], [48 + d * 0.6 + 4, 15]]), metal, { tone: t });
  p.paint(limb(37, 15, 2.6, 59, 15, 2.6), metal, { tone: 0.8 }).paint(limb(28, 8, 1.4, 68, 6, 1.4), W, { tone: 0.8 });
};
// 선비족의 바람막이 모자. 둥근 꼭대기에서 어깨까지 천이 드리운다
export const windHood = (cloth = O, fur = null, trim = G) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 26], [48 + side * 28, 28], [48 + side * 34, 52], [48 + side * 40, 78], [48 + side * 26, 76], [48 + side * 21, 52]]), cloth, { tone: side < 0 ? 0.5 : 0, detail: strands });
  p.paint(curve([[24, 32], [23, 14], [32, 1], [48, -4], [64, 1], [73, 14], [72, 32], [48, 25]]), cloth, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.6 - y * 0.2) % 9 === 0 ? -0.8 : 0.1) });
  if (fur) p.paint(curve([[21, 36], [23, 25], [36, 20], [60, 20], [73, 25], [75, 36], [48, 30]]), fur, { tone: 0.7, detail: pelt }); else p.paint(limb(24, 31, 2.8, 72, 31, 2.8), trim, { tone: 0.9 }); p.paint(ellipse(48, 17, 4.4, 4.4), trim, { tone: 1.2 });
};
// 양쪽으로 틀어 올린 아이의 머리
const twin = (p) => { hairline(p, 34); p.paint(curve([[25, 38], [24, 24], [34, 12], [48, 9], [62, 12], [72, 24], [71, 38], [60, 28], [48, 31], [36, 28]]), INK.hair, { tone: 0.5, detail: strands }); for (const x of [30, 66]) p.paint(ellipse(x, 9, 9, 8), INK.hair, { tone: 0.8, detail: strands }).paint(limb(x - 6, 15, 1.8, x + 6, 15, 1.8), A, { tone: 1 }); };
// 걸을 때마다 금잎이 흔들리는 모용씨의 관(보요관)
const swaying = (felt = Q) => (p) => {
  hairline(p, 34); p.paint(curve([[25, 30], [28, 15], [38, 7], [48, 5], [58, 7], [68, 15], [71, 30], [48, 25]]), felt, { tone: 0.8 });
  for (const [x1, y1, x2, y2] of [[48, 16, 48, -5], [46, 12, 34, -3], [50, 12, 62, -3], [42, 16, 27, 6], [54, 16, 69, 6]]) { p.paint(limb(x1, y1, 1.6, x2, y2, 1), G, { tone: 0.8 }); for (const k of [0.55, 1]) p.paint(ellipse(x1 + (x2 - x1) * k + 3, y1 + (y2 - y1) * k + 2, 2.8, 2.2), Y, { tone: 1.4 }); }
  p.paint(limb(24, 31, 4, 72, 31, 4), G, { tone: 0.9, detail: (x) => (Math.floor(x) % 8 < 2 ? -1.2 : 0.3) }).paint(ellipse(48, 30, 4, 3.6), R, { tone: 1.1 });
};

// ---- 옷과 손에 든 것

// 앞뒤 두 판을 어깨끈으로 이은 갑옷(양당개)
export const paired = (metal = S, cloth = null) => (p, team) => {
  p.paint(curve([[4, 104], [9, 87], [26, 75], [70, 75], [87, 87], [92, 104]]), cloth ?? team, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.4) % 11 === 0 ? -0.9 : 0.1) });
  p.paint(shape([[29, 82], [67, 82], [72, 104], [24, 104]], { round: 0.15 }), metal, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 7 === 0 || Math.floor(x + (Math.floor(y / 7) % 2) * 4) % 8 === 0 ? -1.2 : 0.3) });
  for (const side of [-1, 1]) p.paint(limb(48 + side * 14, 73, 3, 48 + side * 16, 85, 3), L, { tone: 0.8 }).paint(ellipse(48 + side * 16, 86, 2.4, 2.4), G, { tone: 1.2 });
  p.paint(limb(26, 98, 2, 70, 98, 2), L, { tone: 0.5 });
};
// 한쪽 눈을 가린 천
const patch = (p) => p.paint(limb(69, 32, 1.6, 25, 50, 1.6), B, { tone: 0.6 }).paint(ellipse(38, 44, 6.6, 6), B, { tone: 0.9 });
// 긴 자루에 한쪽 날을 단 칼(장도)
export const longSword = (p) => p.paint(limb(83, 58, 2.2, 78, 104, 2.2), L, { tone: 0.7, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1 : 0.2) }).paint(curve([[80, 56], [84, 20], [88, -10], [94, 2], [92, 30], [87, 57]]), S, { tone: 1.2, detail: (x, y) => (x > 88 - (y - 20) * 0.05 ? 0.9 : -0.3) }).paint(ellipse(83, 57, 7, 2.6, -8), G, { tone: 1.1 });
export const reins = (p) => { p.paint(limb(66, 104, 2, 92, 70, 1.8), L, { tone: 0.8 }).paint(ellipse(92, 69, 4, 4), G, { tone: 1 }); };
const gear = (p) => { for (let i = 0; i < 8; i += 1) { const a = i * 0.785; p.paint(limb(80, 86, 3, 80 + Math.cos(a) * 16, 86 + Math.sin(a) * 16, 2.6), L, { tone: i < 4 ? 0.3 : 0.8 }); } p.paint(ellipse(80, 86, 11, 11), L, { tone: 0.7 }).paint(ellipse(80, 86, 4, 4), G, { tone: 1.1 }); };
export const plank = (p) => p.paint(shape([[70, 60], [82, 56], [94, 100], [80, 104]], { round: 0.05 }), L, { tone: 0.9, detail: (x, y) => (Math.floor(x * 1.2 - y * 0.3) % 5 === 0 ? -1 : 0.2) });
export const wine = (p) => p.paint(curve([[70, 80], [94, 79], [89, 95], [75, 96]]), G, { tone: 0.7 }).paint(ellipse(82, 80, 12, 3.6), J, { tone: -0.2 });
export const herbs = (p) => { for (const [x, y] of [[74, 72], [81, 66], [88, 73]]) p.line(V, 2, x, y, 82, 100, 2).paint(ellipse(x, y, 5, 3.4, (x - 81) * 6), V, { tone: 0.8 }); p.paint(limb(76, 88, 2, 88, 88, 2), R, { tone: 0.8 }); };
const seal = (p) => p.paint(shape([[70, 84], [92, 82], [94, 98], [72, 101]], { round: 0.1 }), V, { tone: 1 }).paint(ellipse(81, 78, 7, 6), V, { tone: 1.4 }).paint(curve([[86, 80], [95, 76], [96, 92], [91, 88]]), R, { tone: 0.8 });
const sandals = (p) => { for (const [x, t] of [[72, -14], [87, 12]]) p.paint(ellipse(x, 88, 6.4, 13, t), D, { tone: 0.8, detail: (a, b) => (Math.floor(b) % 3 === 0 ? -1 : 0.3) }).line(L, 2, x - 5, 82, x, 78, 1.8).line(L, 2, x + 5, 82, x, 78, 1.8); };
const vine = (p) => p.paint(limb(82, 56, 1.4, 82, 66, 1.4), L).paint(ellipse(82, 82, 12, 16), INK.bamboo, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 6 === 0 || Math.floor(x - y + 90) % 6 === 0 ? -1.2 : 0.4) }).paint(ellipse(82, 82, 4.6, 7), INK.dawn, { tone: 1.8 });
const beadsP = (p) => { for (let i = 0; i <= 10; i += 1) { const a = (i / 10) * Math.PI; p.paint(ellipse(48 + Math.cos(a) * 22, 78 + Math.sin(a) * 18, 3.2, 3.2), L, { tone: 0.8 }); } };
const paperTalisman = (p) => { p.paint(shape([[72, 58], [88, 55], [92, 96], [76, 99]], { round: 0.05 }), Y, { tone: 1 }); for (const [a, b, c, d] of [[77, 64, 86, 62], [81, 62, 83, 78], [77, 72, 88, 70], [79, 82, 88, 78], [80, 90, 89, 88], [84, 78, 85, 92]]) p.line(R, 1, a, b, c, d, 1.6); };

// ---- 묶음

const bei = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: paired(), hat: dome(), ...more });
const lord = (more) => person({ skin: F, frame: [20, 75, 10], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: deep(P, W), hat: gauze(), ...more });
const wu = (more) => person({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 11, chin: 3, lip: 3, wear: hemp(Z), hat: cowl(), ...more });
const chu = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 12, chin: 5, lip: 4, wear: scaled(I, X), hat: dome(I, X), ...more });
const yan = (more) => person({ skin: F, frame: [22, 74, 13], brow: 1.3, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 2, lip: 4, wear: scaled(S, H), hat: dome(I, W), ...more });
const wei = (more) => person({ skin: T, frame: [23, 74, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 1, lip: 4, wear: felted(O, G), hat: windHood(), ...more });

export const LIUYU = {
  // 넓은 이마와 굵은 턱, 붉은 술을 드리운 투구, 어깨에 멘 긴 칼
  liuyu: person({
    skin: T, frame: [23, 76, 14], brow: 1.7, open: 5, thick: 4, mouth: 'calm', nose: 14, chin: 4, lip: 5, under: longSword,
    wear(p, team) { paired(S)(p, team); p.paint(curve([[24, 77], [34, 71], [48, 80], [62, 71], [72, 77], [60, 87], [48, 91], [36, 87]]), R, { tone: 0.8, detail: strands }); },
    hat(p) { dome(S, R)(p); p.paint(ellipse(48, 19, 4.4, 5.4), R, { tone: 1.3 }); },
  }),
  liulaozhi: bei({ skin: INK.umber, frame: [23, 76, 14], brow: 1.8, open: 4, thick: 4, mouth: 'frown', chin: null, beard: 6, lip: 6, ...grey, wear: paired(I, R), hat: dome(I, R), over: both(wrinkles, sword) }),
  liujingxuan: bei({ skin: F, frame: [20, 74, 11], brow: 0.6, open: 5, mouth: 'smile', chin: 2, lip: 3, wear: paired(S, A), hat: dome(S, A), over: bow }),
  baosizhi: bei({ skin: F, frame: [19, 73, 9], brow: 1.9, open: 5, mouth: 'shout', chin: null, lip: null, wear: quilted(C), hat: banded(R), over: flag(M) }),
  kuaien: bei({ skin: U, frame: [25, 75, 17], brow: 1.6, open: 4, thick: 5, chin: null, beard: 4, lip: 5, wear: paired(I, L), hat: dome(I, null), over: both(patch, axe) }),
  liuzhong: bei({ frame: [21, 74, 12], brow: 0.8, open: 4, chin: 3, wear: paired(I, N), hat: dome(I, N), over: spear }),
  yuqiujin: bei({ skin: J, frame: [23, 75, 14], brow: 1.8, thick: 4, mouth: 'shout', chin: null, beard: 3, wear: paired(L, R), hat: iron(I, R), over: both(scarred(60, 52), pole) }),
  sunjigao: bei({ skin: U, frame: [20, 76, 10], brow: 0.2, open: 4, mouth: 'smile', chin: 9, lip: 6, ...grey, wear: deep(A, W), hat: folded(A), over: both(wrinkles, map) }),
  beifuHealer: person({ skin: T, frame: [20, 74, 11], brow: -0.8, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 9, lip: 5, ...white, wear: hemp(V), hat: both(folded(V), wrinkles), over: both(herbs, pouch) }),
  seaPilot: person({ skin: U, frame: [22, 74, 13], brow: -0.2, open: 3, thick: 3, mouth: 'smile', nose: 11, chin: 5, lip: 4, ...grey, wear: patched(A), hat: bamboo(INK.bamboo), over: both(wrinkles, oar) }),
  hewuji: bei({ skin: F, frame: [20, 75, 10], brow: 1.8, open: 5, mouth: 'shout', chin: 5, wear: paired(S, V), hat: dome(S, V), over: scroll }),
  tanpingzhi: bei({ skin: J, frame: [23, 76, 13], brow: 1, open: 3, chin: null, beard: 5, lip: 5, wear: paired(G, L), hat: dome(I, L), over: whip }),
  xiangmi: bei({ frame: [22, 72, 14], brow: 2, open: 5, mouth: 'smile', chin: null, lip: 3, wear: paired(L, V), hat: iron(S, V), over: halberd }),
  tanshao: bei({ skin: F, frame: [21, 74, 12], brow: 1.4, open: 4, chin: 2, wear: paired(S, R), hat: iron(S, R), over: blade }),
  menghuaiyu: bei({ skin: F, frame: [19, 74, 10], brow: 0.6, open: 5, chin: null, lip: 3, wear: paired(S, P), hat: dome(S, P), over: spear }),
  menglongfu: bei({ skin: T, frame: [21, 73, 13], brow: 2.4, open: 5, mouth: 'shout', chin: null, lip: 2, wear: paired(I, R), hat: banded(R), over: both(scarred(34, 52), sword) }),
  zangxi: bei({ skin: F, frame: [21, 76, 11], brow: 0, open: 4, chin: 8, wear: deep(N, W), hat: pheasant(null), over: book }),
  liudaolian: bei({ skin: T, frame: [25, 74, 17], brow: -1, open: 5, thick: 3, mouth: 'smile', nose: 11, chin: 3, wear: paired(G, Y), hat: dome(G, Y), over: abacus }),
  zhulingshi: bei({ skin: F, frame: [20, 74, 11], brow: 1.6, open: 4, chin: 4, wear: paired(S, N), hat: dome(S, N), over: javelins }),
  zhuchaoshi: bei({ skin: T, frame: [20, 73, 11], brow: 1.2, open: 5, mouth: 'smile', chin: null, lip: 3, wear: paired(S, A), hat: iron(S, A), under: bow, over: arrow }),
  shentianzi: bei({ skin: F, frame: [21, 74, 12], brow: 2.2, open: 4, mouth: 'frown', chin: 3, wear: paired(I, J), hat: dome(I, J), over: blade }),
  shenlinzi: bei({ skin: F, frame: [19, 74, 9], brow: 0.8, open: 4, chin: null, lip: 3, wear: paired(S, C), hat: dome(S, W), over: slips }),
  wangzhongde: bei({ skin: J, frame: [22, 76, 12], brow: 0.8, open: 4, chin: 8, lip: 6, wear: paired(L, K), hat: dome(I, H), over: staff }),
  wangzhene: bei({ skin: T, frame: [19, 75, 9], brow: 0, open: 3, mouth: 'smile', nose: 14, chin: 6, wear: paired(I, D), hat: folded(L), over: map }),
  liumuzhi: lord({ frame: [23, 74, 14], brow: -0.4, open: 5, mouth: 'smile', chin: 6, wear: deep(V, W), hat: gauze(V), over: both(brush, scroll) }),
  hufan: bei({ skin: U, frame: [22, 75, 13], brow: 1.6, open: 5, chin: null, beard: 2, wear: paired(L, M), hat: dome(I, V), over: both(blade, scarred(35, 53)) }),
  suomiao: bei({ skin: T, frame: [22, 74, 13], brow: 1.4, open: 3, thick: 4, nose: 14, chin: null, beard: 3, wear: coatY(R, Y, H), hat: cone(M, Y), over: horseFace }),
  zhanggang: lord({ skin: T, frame: [19, 76, 8], brow: -1, open: 5, mouth: 'frown', chin: 8, ...grey, wear: hemp(Q), hat: folded(Q), over: gear }),
  tandaoji: bei({ skin: T, frame: [22, 75, 12], brow: 1.5, open: 5, mouth: 'calm', nose: 13, chin: null, beard: 4, lip: 6, wear: paired(S, G), hat: dome(S, G), over: spear }),
  dingwu: bei({ skin: U, frame: [26, 75, 19], brow: 2, open: 3, thick: 5, mouth: 'frown', chin: null, beard: 0, lip: 4, wear: paired(I, B), hat: banded(B) }),
  xiehui: lord({ frame: [18, 73, 9], brow: 0.4, open: 5, mouth: 'smile', chin: null, lip: 3, wear: deep(C, A), hat: gauze(A, A), over: slips }),
  fuhongzhi: bei({ skin: F, frame: [21, 74, 11], brow: 2, open: 5, mouth: 'shout', chin: 3, wear: paired(S, J), hat: dome(S, C), over: reins }),
  liurongzu: bei({ skin: T, frame: [21, 73, 12], brow: 1.2, open: 4, mouth: 'smile', chin: null, lip: 3, wear: paired(G, M), hat: iron(G, W), under: bow, over: whip }),
  // 손은과 노순의 군대
  sunen: wu({ skin: F, frame: [19, 76, 9], brow: 0.8, open: 5, thick: 2, mouth: 'smile', nose: 13, chin: 9, lip: 5, wear: deep(Z, B), hat: lotus(), over: paperTalisman }),
  yaosheng: wu({ skin: J, frame: [24, 74, 16], brow: 2, thick: 5, mouth: 'shout', chin: null, beard: 5, wear: quilted(Z), hat: cowl(Z, R), over: axe }),
  wuRoadChief: wu({ skin: U, brow: 2.2, open: 5, mouth: 'shout', chin: null, beard: 1, wear: patched(Z), over: spear }),
  shanyinChief: wu({ frame: [21, 75, 12], brow: 1, open: 3, chin: 6, wear: scaled(I, Z), hat: cowl(L, Z), over: sword }),
  gouzhangChief: wu({ skin: U, frame: [24, 73, 15], brow: 1.8, thick: 5, chin: null, beard: 3, wear: hemp(L), hat: banded(Z), over: both(scarred(33, 51), pole) }),
  zhangpiao: wu({ skin: F, frame: [20, 74, 11], brow: 1.4, chin: 3, wear: scaled(L, Z), hat: cowl(Z, G), over: blade }),
  haiyanChief: wu({ skin: T, frame: [22, 72, 14], brow: -0.4, open: 6, mouth: 'smile', chin: null, lip: 3, wear: hemp(Z), hat: messy, over: torch }),
  louxianChief: wu({ skin: J, frame: [23, 75, 13], brow: 1.6, chin: 4, wear: quilted(L), hat: cowl(B, Z), under: bow, over: arrow }),
  yuzhouChief: wu({ skin: U, frame: [22, 74, 13], brow: 1.2, open: 3, beard: 4, chin: null, wear: patched(A), hat: cowl(A, Z), over: oar }),
  huduChief: wu({ skin: T, frame: [21, 76, 11], brow: 0.6, chin: 7, ...grey, wear: scaled(I, L), hat: both(cowl(K, Z), wrinkles), over: halberd }),
  luxunHai: wu({ skin: F, frame: [18, 74, 8], brow: -0.2, open: 7, thick: 2, mouth: 'calm', nose: 13, chin: 6, lip: 4, wear: deep(C, Z), hat: gauze(Z, Z), over: brush }),
  xudaofu: wu({ skin: T, frame: [20, 76, 10], brow: 1.8, open: 3, mouth: 'smile', nose: 14, chin: 7, lip: 5, wear: scaled(G, Z), hat: cowl(Z, G), over: plank }),
  zhangshidao: wu({ skin: J, frame: [25, 75, 17], brow: 2, thick: 5, beard: 7, chin: null, wear: scaled(I, Z), hat: dome(I, Z), over: sword }),
  shitouChief: wu({ skin: U, frame: [23, 74, 14], brow: 1.4, beard: 2, chin: null, wear: quilted(Z), hat: dome(L, Z), over: torch }),
  nantangChief: wu({ skin: T, frame: [22, 74, 13], brow: 2.4, open: 5, mouth: 'shout', chin: null, lip: 3, wear: quilted(B), hat: cowl(R, Z), under: longSword }),
  // 환현의 군대와 형주
  huanxiu: chu({ skin: F, frame: [22, 76, 13], brow: 0.2, open: 4, mouth: 'smile', chin: 7, wear: deep(X, G), hat: gauze(X) }),
  diaohong: chu({ skin: F, frame: [23, 74, 15], brow: -0.8, open: 6, chin: 3, wear: scaled(G, X), over: letter }),
  wufuzhi: chu({ skin: J, frame: [24, 74, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', chin: null, beard: 5, wear: scaled(I, R), hat: iron(I, X), over: halberd }),
  huangfufu: chu({ frame: [22, 75, 13], brow: 1.4, chin: null, beard: 3, lip: 5, wear: scaled(S, X), over: both(spear, scarred(36, 50)) }),
  huanqian: chu({ skin: F, frame: [20, 76, 10], brow: -0.6, open: 4, mouth: 'calm', chin: 8, wear: scaled(G, X), hat: pheasant(H), over: sword }),
  bianfanzhi: chu({ skin: F, frame: [19, 75, 9], brow: 0.6, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 7, lip: 5, wear: deep(N, X), hat: gauze(X, G), over: brush }),
  yuyizhi: chu({ frame: [21, 74, 12], brow: 1.6, chin: 4, wear: scaled(S, B), hat: dome(S, B), over: blade }),
  simaxiuzhi: chu({ skin: F, frame: [21, 76, 11], brow: -0.4, open: 4, mouth: 'calm', chin: 10, lip: 6, ...grey, wear: deep(J, W), hat: both(gauze(J), wrinkles), over: scroll }),
  simawensi: chu({ skin: F, frame: [20, 73, 12], brow: 2.2, open: 5, mouth: 'frown', chin: null, lip: 3, wear: scaled(S, J), hat: iron(S, J), over: whip }),
  luzongzhi: chu({ skin: J, frame: [24, 76, 15], brow: 1.4, open: 3, thick: 4, chin: null, beard: 8, lip: 6, ...grey, wear: scaled(I, L), hat: both(iron(I, L), wrinkles), over: pole }),
  lugui: chu({ skin: T, frame: [23, 73, 15], brow: 2, open: 5, thick: 4, mouth: 'shout', chin: null, beard: 0, wear: scaled(I, J), hat: iron(I, W), over: spear }),
  hanyanzhi: chu({ skin: F, frame: [19, 76, 9], brow: 1.8, open: 4, mouth: 'shout', nose: 14, chin: 8, wear: deep(K, W), hat: gauze(W), over: letter }),
  // 남연
  murongchao: yan({ frame: [20, 74, 10], brow: 0.6, open: 5, mouth: 'calm', beard: null, chin: 5, lip: 4, wear: scaled(G, W), hat: swaying() }),
  gongsunwulou: yan({ skin: F, frame: [20, 75, 10], brow: 0.8, open: 3, thick: 2, mouth: 'smile', beard: null, chin: 7, lip: 5, wear: deep(Q, G), hat: gauze(Q, G), over: scroll }),
  heilailu: yan({ skin: J, frame: [24, 76, 15], brow: -0.4, open: 4, beard: 7, lip: 6, ...grey, wear: both(scaled(I, H), pelts), hat: both(cone(Q, G, H, I), wrinkles), over: axe }),
  duanhui: yan({ skin: T, frame: [24, 74, 16], brow: 2, thick: 5, mouth: 'shout', beard: 4, wear: mirror(I), hat: dome(I, Q), over: pole }),
  murongzhen: yan({ skin: F, frame: [21, 75, 11], brow: 1.6, open: 5, beard: 3, wear: scaled(S, Q), hat: swaying(L), over: sword }),
  // 북위
  abogan: wei({ skin: U, frame: [25, 74, 17], brow: 2.2, thick: 5, mouth: 'shout', beard: 5, wear: both(scaled(I, O), pelts), hat: windHood(L, H), over: pole }),
  changsunsong: wei({ skin: T, frame: [22, 77, 12], brow: 0.6, open: 4, mouth: 'calm', beard: 8, lip: 6, ...white, wear: felted(O, G), hat: both(windHood(O, null, G), wrinkles), over: whip }),
  eqing: wei({ skin: J, frame: [22, 74, 13], brow: 1.4, open: 4, beard: 2, wear: scaled(L, O), hat: antler(O), under: bow, over: arrow }),
  // 이야기 속의 사람들
  huaijingMother: person({ skin: T, frame: [21, 73, 12], brow: -0.8, open: 4, mouth: 'smile', nose: 10, lash: true, wear: hemp(J), hat: bun({ cloth: J, pin: L }) }),
  jingkouNeighbor: person({ skin: U, frame: [22, 73, 14], brow: -0.4, open: 5, thick: 3, mouth: 'smile', nose: 11, chin: 3, lip: 3, wear: patched(V), hat: band(D), over: sandals }),
  wangmi: lord({ frame: [21, 75, 12], brow: -0.6, open: 5, mouth: 'smile', chin: 6, wear: deep(P, C), hat: gauze(P, G) }),
  herbChild: person({ skin: F, frame: [20, 68, 13], brow: -0.4, open: 7, thick: 1, mouth: 'smile', nose: 7, wear: hemp(A), hat: twin, over: herbs }),
  huanxuan: lord({ skin: F, frame: [25, 76, 17], brow: 0.8, open: 4, mouth: 'smile', nose: 14, chin: 7, lip: 6, wear: deep(X, Y), hat: kingCrown(X, Y), over: scroll }),
  ladyLiuHuan: person({ skin: F, frame: [19, 73, 9], brow: 0.8, open: 5, mouth: 'calm', nose: 11, lash: true, wear: deep(R, G), hat: coiffure(X, G) }),
  liuyiW: lord({ skin: T, frame: [20, 75, 10], brow: 1.8, open: 4, thick: 3, mouth: 'frown', nose: 14, chin: 5, wear: paired(S, R), hat: gauze(R, R), over: book }),
  hewujiMother: person({ skin: F, frame: [20, 74, 11], brow: -1.2, open: 4, mouth: 'frown', nose: 11, lash: true, ...white, wear: deep(N, C), hat: both(bun({ cloth: N, pin: G }), wrinkles), over: tears }),
  mengchang: lord({ frame: [19, 76, 9], brow: -0.8, open: 5, mouth: 'calm', chin: 8, wear: deep(V, C), hat: gauze(V), over: wine }),
  hanfan: lord({ skin: T, frame: [20, 77, 10], brow: 0.2, chin: 11, lip: 7, ...grey, wear: deep(Q, W), hat: both(gauze(Q), wrinkles) }),
  niumuMonk: person({ skin: T, frame: [21, 74, 12], brow: -0.8, open: 3, thick: 3, mouth: 'calm', nose: 12, wear: both(habit(L), beadsP), hat: wrinkles }),
  zhugezhangmin: lord({ skin: J, frame: [25, 75, 17], brow: 1, open: 5, mouth: 'smile', chin: null, beard: 4, lip: 5, wear: deep(P, Y), hat: gauze(Y, R), over: wine }),
  changanElder: person({ skin: U, frame: [20, 77, 9], brow: -1.4, open: 3, thick: 4, mouth: 'frown', nose: 13, chin: 12, lip: 7, ...white, wear: patched(D), hat: both(cap(L, D), wrinkles), over: both(staff, tears) }),
  yizhen: person({ skin: F, frame: [20, 69, 12], brow: -0.2, open: 7, thick: 2, mouth: 'smile', nose: 8, wear: deep(R, G), hat: band(R) }),
  fuliang: lord({ skin: F, frame: [19, 76, 9], brow: 0.2, open: 3, mouth: 'calm', nose: 14, chin: 8, ...grey, wear: deep(N, R), hat: gauze(R, W), over: slips }),
  gongdi: lord({ skin: F, frame: [19, 75, 9], brow: -1.2, open: 4, mouth: 'calm', nose: 12, chin: 4, lip: 3, wear: deep(B, R), hat: kingCrown(B, R), over: beadsP }),
  xiaowudi: lord({ skin: F, frame: [22, 73, 14], brow: 1, open: 4, mouth: 'smile', nose: 13, chin: 4, wear: deep(Y, R), hat: kingCrown(R, Y), over: wine }),
  yuanyiS: lord({ skin: T, frame: [19, 76, 9], brow: -0.4, open: 4, chin: 9, ...grey, wear: deep(A, W), hat: both(gauze(A), wrinkles), over: vine }),
};
