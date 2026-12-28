import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, whip } from './portraits-belisarius.js';
import { bow, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person as portrait } from './portraits-goryeo.js';
import { axe, band, coiffure, halberd, hemp } from './portraits-guanyiwu.js';
import { coins, furred, poem } from './portraits-guoziyi.js';
import { blade, map, slips } from './portraits-hanxin.js';
import { felted, iron, loose, pelts } from './portraits-huoqubing.js';
import { khitanHat, khitanLocks } from './portraits-liyuanhao.js';
import { longSword, reins } from './portraits-liuyu.js';
import { banded, pouch } from './portraits-qijiguang.js';
import { book, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { brush } from './portraits-wanggeon.js';
import { hairline, strands } from './portrait-parts.js';
import { bamboo, bun, coatY, crested, ledger, letter, messy, patched, quilted, ropes, staff, torch, winged } from './portraits-zhuyuanzhang.js';

// 이존욱 편의 인물. 이극용의 작은 한쪽 눈과 왕언장의 쇠창 두 자루, 얼굴에 바르던 배우의 분은 『신오대사』에 나온다. 한 사람 한 사람의 생김새와 옷은 모두 게임용 각색이다.
// 둥근 거울 쇠를 단 갑옷과 복두는 당나라 뒤에도 이어진 흙인형과 그림에서, 앞머리를 민 거란 사람은 요나라 무덤 벽화에서 떠올렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, E = INK.silver, P = INK.sui, SK = INK.skin, Y = INK.yellow, K = INK.stone;
const M = INK.hedong, Q = INK.houliang, X = INK.dayan, Z = INK.khitan;
const grey = { hair: I }, white = { hair: E };
// 민 이마를 그리려고 머리 그림에도 살빛을 넘긴다.
const person = ({ hat, ...more }) => portrait({ ...more, hat: (p, team) => hat(p, team, more.skin) });

// ---- 머리에 쓴 것

const black = (trim = null, cloth = B) => (p) => putou(p, cloth, trim);
const wing = (metal = S, plume = R, trim = G) => (p) => wingHelm(p, metal, plume, trim);
const strap = (metal = I, plume = Q) => (p) => strapHelm(p, metal, plume);
const crest = (metal = S, plume = R) => crested({ metal, plume, trim: G });
// 새 깃 하나를 높이 세운 사타 기병의 검은 투구
const raven = (metal = B, plume = M, quill = W) => (p) => {
  hairline(p, 34);
  p.paint(curve([[51, 6], [58, -8], [70, -17], [80, -16], [74, -6], [62, 4], [55, 10]]), quill, { tone: 1, detail: (x, y) => (Math.floor(x * 1.2 + y) % 5 === 0 ? -1.2 : 0.2) }).line(plume, 2, 53, 6, 76, -14, 1.2);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 28], [48 + side * 28, 33], [48 + side * 30, 52], [48 + side * 23, 62], [48 + side * 21, 45]]), metal, { tone: side < 0 ? 0.8 : 0.4, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1.3 : 0.2) });
  p.paint(curve([[24, 33], [25, 17], [35, 7], [48, 3], [61, 7], [71, 17], [72, 33], [60, 26], [48, 30], [36, 26]]), metal, { tone: 1, detail: (x) => (Math.floor(Math.abs(x - 48)) % 10 === 9 ? -1.3 : 0.3) });
  p.paint(limb(25, 30, 2.6, 71, 30, 2.6), G, { tone: 1 }).paint(ellipse(48, 18, 4.6, 5.4), G, { tone: 1.3 }).paint(ellipse(48, 18, 2, 2.6), plume, { tone: 1.2 }).paint(ellipse(48, 3, 4, 3.4), G, { tone: 1 });
};
// 물들인 복두에 비단 꽃을 꽂은 악사와 배우
const jester = (cloth = R, petal = W) => (p) => {
  putou(p, cloth, Y);
  for (let k = 0; k < 5; k += 1) p.paint(ellipse(70 + Math.cos(k * 1.257) * 5, 16 + Math.sin(k * 1.257) * 5, 3.8, 3.8), petal, { tone: 1 - (k % 2) * 0.4 });
  p.paint(ellipse(70, 16, 2.6, 2.6), Y, { tone: 1.3 }).paint(curve([[73, 21], [82, 24], [84, 31], [76, 29]]), V, { tone: 0.9 });
};
const blueLocks = (tie) => khitanLocks(tie), felt = (cloth, trim, gem = G) => khitanHat(cloth, trim, gem);

// ---- 옷과 손에 든 것

const plates = (metal, disc) => mirror(metal, disc);
// 어깨에 진 갈대 한 다발. 등 뒤로 솟는다
const reedsBehind = (p) => {
  for (let k = 0; k < 9; k += 1) { const x = 2 + k * 3, top = 14 + (k * 7) % 13; p.line(INK.bamboo, 2, x + 4, 96, x, top + 8, 1.4).paint(ellipse(x - 0.4, top + 3, 2, 6), D, { tone: 0.9 - (k % 3) * 0.3 }); }
};
const reedRope = (p) => p.paint(limb(6, 80, 2.6, 34, 88, 2.6), L, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1.2 : 0.3) });
// 노랫말을 적은 붉은 띠
const songSash = (p) => { p.paint(curve([[62, 74], [71, 74], [40, 104], [26, 104]]), R, { tone: 0.8 }); for (let k = 0; k < 6; k += 1) p.line(Y, 2, 60 - k * 5.4, 80 + k * 4.6, 57 - k * 5.4, 83 + k * 4.6, 0.9).line(Y, 2, 57 - k * 5.4, 79 + k * 4.6, 60 - k * 5.4, 82.6 + k * 4.6, 0.9); };
// 여섯 조각을 끈으로 꿴 박판
const clapper = (p) => { for (let k = 0; k < 5; k += 1) p.paint(shape([[66 + k * 6, 62 - Math.abs(k - 2)], [71 + k * 6, 62 - Math.abs(k - 2)], [70 + k * 4.4, 98], [66.6 + k * 4.4, 98]], { round: 0.1 }), k % 2 ? L : INK.terracotta, { tone: 0.8 }); p.paint(limb(67, 69, 1.4, 94, 69, 1.4), R, { tone: 1.1 }).paint(curve([[95, 68], [100, 78], [97, 88], [93, 78]]), R, { tone: 0.8 }); };
// 두 자루의 쇠창
const ironPair = (p) => { for (const [a, b] of [[76, 88], [90, 78]]) p.paint(limb(a, 104, 2.6, b, 14, 2.4), I, { tone: 1 }).paint(shape([[b - 4, 14], [b, -8], [b + 4, 14]], { round: 0.2 }), S, { tone: 1.3 }).paint(ellipse(b, 16, 3.6, 2.4), G, { tone: 1 }); };
const twinBlade = (p) => { for (const d of [0, 10]) p.paint(limb(70 + d, 104, 2.4, 74 + d, 80, 2.4), L, { tone: 0.6 }).paint(curve([[72 + d, 80], [75 + d, 50], [82 + d, 34], [83 + d, 56], [78 + d, 81]]), S, { tone: 1.2 }).paint(limb(69 + d, 81, 1.8, 82 + d, 80, 1.8), G, { tone: 1 }); };
// 팔에 앉은 매
const hawk = (p) => { p.paint(curve([[70, 82], [68, 62], [74, 50], [84, 48], [92, 60], [90, 84], [80, 92]]), L, { tone: 0.7, detail: (x, y) => (Math.floor(x * 0.5 + y) % 5 === 0 ? -1.4 : 0.3) }).paint(ellipse(79, 46, 8, 7.4), INK.umber, { tone: 1 }).paint(shape([[72, 45], [66, 49], [73, 50]], { round: 0.2 }), Y, { tone: 1 }).paint(ellipse(76, 44, 1.6, 1.6), Y, { tone: 1.5 }).paint(ellipse(75.6, 44, 0.8, 0.9), B); p.paint(limb(62, 98, 5, 94, 92, 5), L, { tone: 0.5 }).line(G, 3, 76, 90, 76, 96, 1.6).line(G, 3, 84, 89, 84, 95, 1.6); };
// 눈금을 새긴 물 재는 막대
const gauge = (p) => { p.paint(limb(84, -4, 2.6, 80, 104, 2.6), INK.bamboo, { tone: 0.9 }); for (let k = 0; k < 12; k += 1) p.line(k % 3 ? B : R, 1, 81, 4 + k * 8, 87, 4 + k * 8, k % 3 ? 1 : 1.8); };
const keys = (p) => { p.paint(ellipse(80, 72, 9, 9), G, { tone: 0.9 }).paint(ellipse(80, 72, 6, 6), L, { tone: -0.2 }); for (const [x, y] of [[72, 98], [80, 101], [88, 97]]) p.paint(limb(80 + (x - 80) * 0.6, 80, 1.6, x, y, 1.6), G, { tone: 1.1 }).paint(limb(x, y, 1.4, x + 4, y - 1, 1.4), G, { tone: 1 }); };
const barley = (p) => { for (const d of [-10, -5, 0, 5, 9]) { p.line(V, 2, 82, 104, 82 + d, 70, 1.4); for (let k = 0; k < 5; k += 1) p.paint(ellipse(82 + d + (k % 2 ? 2 : -2), 56 + k * 4 + Math.abs(d) * 0.4, 2.2, 3.2), INK.grass, { tone: 1 }); } };
const lute = (p) => { p.paint(limb(66, 92, 2.4, 96, 38, 2.4), L, { tone: 0.8 }).paint(curve([[56, 104], [57, 90], [66, 80], [79, 78], [88, 86], [88, 100], [82, 104]]), INK.terracotta, { tone: 0.8 }).paint(ellipse(73, 93, 4, 4), B, { tone: 0.2 }); for (const d of [-1.6, 0, 1.6]) p.line(C, 3, 70 + d, 98, 94 + d, 46, 0.6); for (const y of [44, 50]) p.paint(limb(88, y, 1.4, 99, y + 2, 1.4), B, { tone: 0.8 }); };
const herbBowl = (p) => { p.paint(curve([[64, 82], [96, 80], [90, 98], [73, 100]]), K, { tone: 0.8 }).paint(ellipse(80, 82, 16, 4.6), V, { tone: 0.6, detail: strands }).paint(limb(84, 80, 2.4, 95, 58, 3), L, { tone: 0.9 }); };
const donkeyMan = (p) => { p.paint(limb(80, 56, 1.6, 80, 104, 1.6), L, { tone: 0.8 }).paint(ellipse(80, 60, 7, 7), Y, { tone: 0.6, detail: strands }).paint(curve([[70, 72], [90, 72], [93, 94], [67, 94]]), Y, { tone: 0.8, detail: strands }).paint(limb(66, 74, 2.6, 94, 76, 2.6), Y, { tone: 0.9 }).paint(limb(73, 72, 1.6, 87, 71, 1.6), R, { tone: 1 }); };
// 상처에 맨 붕대
const bandaged = (p) => p.paint(limb(28, 27, 3, 69, 23, 3), W, { tone: 1 }).paint(ellipse(61, 25, 3, 2.4), R, { tone: 0.6 });
const powder = (p) => { for (const x of [36, 60]) p.paint(ellipse(x, 56, 5, 3.6), R, { tone: 1.6 }); p.paint(ellipse(48, 46, 3, 5), W, { tone: 1.4 }); };
// 이극용의 작은 한쪽 눈
const smallEye = (p) => p.paint(curve([[29, 43], [36, 39], [45, 42], [44, 48], [36, 50], [30, 48]]), T, { tone: 0.2 }).line(B, 0, 32, 46, 43, 45.4, 1.8).line(T, 0, 32, 50, 41, 51, 1);
const cape = (ink) => (p) => p.paint(curve([[2, 104], [6, 86], [22, 74], [32, 74], [22, 90], [20, 104]]), ink, { tone: 0.8, detail: strands }).paint(curve([[94, 104], [90, 86], [74, 74], [64, 74], [74, 90], [76, 104]]), ink, { tone: 0.4, detail: strands });
const yellowRobe = round(Y);

// ---- 묶음

const jin = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.3, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 4, lip: 4, wear: plates(I, G), hat: strap(I, M), ...more });
const clerk = (more) => person({ skin: F, frame: [20, 75, 10], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 6, lip: 5, wear: round(N), hat: black(), ...more });
const liang = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.3, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 5, lip: 5, wear: plates(S, Q), hat: wing(S, Q), ...more });
const yan = (more) => person({ skin: T, frame: [23, 74, 14], brow: 1.5, open: 4, thick: 4, mouth: 'frown', nose: 13, chin: 4, lip: 4, wear: plates(I, X), hat: iron(I, X), ...more });
const liao = (more) => person({ skin: T, frame: [23, 75, 14], brow: 1.3, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: null, beard: 1, lip: 4, wear: scaled(I, Z), hat: felt(Z, H), ...more });

export const LICUNXU = {
  // 검은 투구의 흰 깃, 노랫말을 적은 붉은 띠, 어깨 너머로 솟은 갈대 한 짐
  licunxu: person({ skin: T, frame: [21, 76, 12], brow: 1.2, open: 5, thick: 4, mouth: 'smile', nose: 14, chin: 3, lip: 6, wear: both(plates(B, G), songSash), hat: raven(), under: reedsBehind, over: reedRope }),
  zhoudeweiLX: jin({ skin: U, frame: [23, 77, 14], brow: 0.8, open: 3, mouth: 'calm', chin: null, beard: 7, lip: 7, ...white, wear: plates(I, D), hat: both(iron(I, H), wrinkles), over: spear }),
  siyuanLX: jin({ skin: SK, frame: [23, 75, 14], brow: 1.4, open: 3, mouth: 'calm', nose: 14, chin: null, beard: 4, wear: both(plates(I, S), pelts), hat: raven(I, L, C), over: pole }),
  cunshenLX: jin({ skin: F, frame: [21, 77, 11], brow: 0.2, open: 4, mouth: 'frown', chin: 9, lip: 7, ...grey, wear: plates(S, V), hat: both(wing(S, V), wrinkles), over: reins }),
  sizhaoLX: jin({ skin: T, frame: [20, 74, 11], brow: 1.8, open: 5, mouth: 'smile', chin: 3, wear: plates(S, R), hat: crest(S, R), under: bow, over: arrow }),
  cunzhangLX: jin({ skin: T, frame: [24, 75, 15], brow: 1.8, open: 3, thick: 5, mouth: 'frown', chin: null, beard: 6, ...grey, wear: plates(I, J), hat: iron(I, J), over: axe }),
  jianjiLX: jin({ skin: U, frame: [22, 75, 13], brow: 0.6, open: 4, mouth: 'smile', chin: 4, wear: plates(E, W), hat: strap(E, W), over: spear }),
  shijiantangLX: jin({ skin: SK, frame: [21, 73, 12], brow: 1.6, open: 5, mouth: 'smile', chin: null, lip: 3, wear: scaled(I, M), hat: raven(I, R, L), under: bow, over: arrow }),
  xingqinLX: jin({ skin: SK, frame: [24, 74, 15], brow: 2.2, open: 5, thick: 5, mouth: 'shout', chin: null, beard: 2, wear: plates(B, R), hat: iron(B, R), over: both(scarred(60, 50), twinBlade) }),
  luqiLX: jin({ skin: T, frame: [23, 75, 14], brow: 1.2, open: 4, thick: 4, mouth: 'smile', chin: null, beard: 3, wear: scaled(L, A), hat: bandaged2(), over: both(scarred(34, 56), sword) }),
  yanbaoLX: jin({ skin: F, frame: [21, 76, 11], brow: 0.8, open: 4, chin: 6, wear: plates(S, Q), hat: wing(I, L), over: map }),
  anjinquanLX: jin({ skin: U, frame: [22, 76, 13], brow: -0.4, open: 3, mouth: 'smile', chin: null, beard: 8, lip: 7, ...white, wear: coatY(L, R, H), hat: both(furred(L, H, G), wrinkles), under: bow, over: arrow }),
  chongtaoLX: clerk({ frame: [20, 75, 10], brow: 1.4, open: 4, chin: 5, wear: round(V), hat: black(G), over: slips }),
  congkeLX: jin({ skin: SK, frame: [24, 74, 16], brow: 2, open: 4, thick: 5, mouth: 'frown', chin: null, beard: 1, lip: null, wear: plates(L, G), hat: banded(M), over: axe }),
  jingtangLX: jin({ skin: U, frame: [21, 76, 11], brow: 1, open: 3, thick: 3, mouth: 'calm', chin: 3, lip: 3, wear: plates(I, N), hat: raven(I, N, E), over: spear }),
  fuxiLX: jin({ skin: F, frame: [21, 75, 12], brow: -1, open: 4, mouth: 'frown', chin: 4, wear: both(plates(S, W), cape(W)), hat: both(crest(S, W), wrinkles), over: halberd }),
  yanxiaoLX: jin({ skin: T, frame: [21, 75, 11], brow: 1.8, open: 3, mouth: 'smile', nose: 15, chin: 4, wear: plates(S, P), hat: wing(S, P), over: map }),
  yanqingLX: jin({ skin: F, frame: [21, 72, 12], brow: 1, open: 5, mouth: 'calm', nose: 12, chin: null, beard: null, lip: null, wear: plates(S, V), hat: strap(S, V), under: bow, over: arrow }),
  chengyeLX: clerk({ frame: [21, 76, 11], brow: 1, open: 3, mouth: 'frown', nose: 14, chin: null, lip: null, ...white, wear: round(J), hat: both(black(G), wrinkles), over: keys }),
  cunjinLX: jin({ skin: U, frame: [23, 75, 14], brow: 1, open: 4, mouth: 'calm', chin: 5, wear: plates(L, V), hat: folded(V), over: ropes }),
  fujinLX: jin({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 5, mouth: 'shout', chin: null, beard: 1, wear: plates(I, Y), hat: strap(I, Y), over: halberd }),
  quanbinLX: jin({ skin: SK, frame: [21, 73, 12], brow: 1.4, open: 4, chin: null, lip: 3, wear: scaled(S, Y), hat: iron(S, Y), over: blade }),
  healerLX: person({ skin: T, frame: [21, 74, 12], brow: -0.8, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 4, ...grey, wear: hemp(C), hat: both(banded(V), wrinkles), over: herbBowl }),
  clapLX: person({ skin: F, frame: [20, 72, 11], brow: 0, open: 5, thick: 2, mouth: 'smile', nose: 11, chin: null, lip: null, wear: round(INK.terracotta), hat: bun({ cloth: R, pin: Y }), over: clapper }),
  hawkLX: person({ skin: U, frame: [22, 74, 13], brow: 0.8, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: null, beard: 1, lip: 3, wear: felted(L, M), hat: loose(M), over: hawk }),
  ferryLX: person({ skin: U, frame: [22, 74, 13], brow: 0.4, open: 3, thick: 3, mouth: 'calm', nose: 12, chin: 6, lip: 4, ...grey, wear: patched(A), hat: both(bamboo(), wrinkles), over: gauge }),
  smithLX: person({ skin: J, frame: [25, 73, 17], brow: 1.4, open: 4, thick: 5, mouth: 'smile', nose: 12, chin: null, beard: 5, lip: 5, wear: patched(L), hat: band(D), over: axe }),
  // 이야기에 나오는 사람들
  fatherLX: person({ skin: T, frame: [23, 76, 14], brow: 1.6, open: 5, thick: 5, mouth: 'smile', nose: 15, chin: null, beard: 6, lip: 7, ...grey, wear: both(plates(B, G), pelts), hat: both(raven(B, R, L), smallEye), under: bow, over: arrow }),
  motherLX: person({ skin: F, frame: [21, 74, 12], brow: 0.2, open: 4, thick: 1, mouth: 'smile', nose: 12, lash: true, ...grey, wear: round(P), hat: both(coiffure(M, G), wrinkles) }),
  fengdaoLX: clerk({ skin: F, frame: [21, 74, 12], brow: -0.2, open: 3, mouth: 'smile', chin: 3, lip: 4, wear: round(K), hat: black(), over: brush }),
  jijiLX: person({ skin: F, frame: [21, 71, 12], brow: 0, open: 6, thick: 2, mouth: 'calm', nose: 10, chin: null, lip: null, wear: round(M), hat: bun({ cloth: M, pin: G }) }),
  zhouzaLX: person({ skin: T, frame: [20, 74, 10], brow: -0.6, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 3, lip: 4, wear: round(A), hat: jester(V, C), over: lute }),
  jingxinmoLX: person({ skin: F, frame: [21, 74, 12], brow: 1.8, open: 6, thick: 3, mouth: 'smile', nose: 13, chin: null, lip: 3, wear: round(R), hat: both(jester(R, C), powder) }),
  magistrateLX: clerk({ skin: T, frame: [21, 75, 12], brow: -1, open: 4, mouth: 'frown', chin: 5, wear: round(V), hat: winged(), over: barley }),
  shanyouLX: person({ skin: U, frame: [21, 75, 12], brow: -0.8, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 4, lip: 4, wear: patched(K), hat: folded(L), over: torch }),
  // 양나라
  fudaozhaoLX: liang({ skin: T, frame: [23, 74, 14], brow: -0.8, open: 6, mouth: 'shout', chin: 3, wear: round(Q), hat: messy }),
  kanghuaiyingLX: liang({ skin: SK, frame: [23, 75, 14], brow: 1.6, chin: null, beard: 4, wear: plates(I, Q), hat: iron(I, Q), over: whip }),
  wangjingrenLX: liang({ skin: F, frame: [21, 76, 11], brow: 1, open: 4, mouth: 'calm', chin: 7, ...grey, wear: plates(G, R), hat: both(wing(G, R), wrinkles), over: longSword }),
  hanqingLX: liang({ skin: T, frame: [23, 74, 14], brow: 1.8, open: 5, mouth: 'smile', chin: 3, wear: plates(G, E), hat: wing(G, E), over: halberd }),
  lisianLX: liang({ skin: U, frame: [22, 74, 13], brow: 2.2, open: 4, thick: 5, mouth: 'shout', chin: null, beard: 2, wear: plates(S, J), hat: strap(S, J), over: spear }),
  luozhouhanLX: liang({ skin: F, frame: [21, 71, 12], brow: -0.4, open: 6, thick: 2, mouth: 'calm', nose: 10, chin: null, lip: null, wear: plates(E, Q), hat: crest(E, A) }),
  gatekeeperLX: liang({ skin: J, frame: [25, 74, 17], brow: 1.6, open: 4, thick: 5, chin: null, beard: 5, wear: scaled(I, Q), hat: iron(L, Q), over: keys }),
  ambushLX: liang({ skin: U, frame: [22, 73, 13], brow: 1.2, open: 3, mouth: 'smile', chin: null, beard: 1, wear: quilted(V), hat: banded(V), under: reedsBehind, over: sword }),
  raiderLX: liang({ skin: SK, frame: [22, 74, 13], brow: 2, open: 4, mouth: 'shout', chin: 2, wear: plates(L, Q), hat: strap(L, R), over: scimitar }),
  liuxunLX: liang({ skin: F, frame: [20, 77, 9], brow: 1, open: 3, thick: 2, mouth: 'smile', nose: 15, chin: 8, lip: 7, ...grey, wear: plates(S, N), hat: both(wing(S, N), wrinkles), over: donkeyMan }),
  yangyanzhiLX: liang({ skin: T, frame: [22, 74, 14], brow: 0.4, open: 5, chin: null, beard: 2, wear: plates(I, V), hat: strap(I, V), over: torch }),
  anyanzhiLX: liang({ skin: T, frame: [23, 75, 14], brow: -0.6, open: 5, mouth: 'frown', chin: 4, wear: plates(S, W), hat: wing(I, W), over: spear }),
  xieyanzhangLX: liang({ skin: SK, frame: [21, 76, 11], brow: 1.4, open: 4, mouth: 'smile', nose: 15, chin: 5, wear: plates(E, A), hat: crest(E, A), over: reins }),
  // 두 자루 쇠창과 흰 수염. 투구 없이 상투만 틀었다
  wangyanzhangLX: liang({ skin: J, frame: [25, 77, 16], brow: 2.2, open: 4, thick: 6, mouth: 'frown', nose: 14, chin: null, beard: 7, lip: 7, ...grey, wear: plates(I, B), hat: both(bun({ high: true, cloth: Q, pin: I }), wrinkles), over: ironPair }),
  heguiLX: liang({ skin: T, frame: [24, 75, 15], brow: 1.8, open: 3, thick: 4, chin: null, beard: 5, wear: plates(I, G), hat: iron(I, G), over: halberd }),
  raftLX: liang({ skin: U, frame: [24, 73, 16], brow: 1.4, open: 4, thick: 4, mouth: 'shout', chin: null, beard: 3, wear: patched(Q), hat: folded(Q), over: ropes }),
  pikemanLX: liang({ skin: SK, frame: [21, 74, 12], brow: 2, open: 4, mouth: 'smile', chin: null, lip: 4, wear: plates(I, Q), hat: strap(I, B), over: pole }),
  wangzanLX: liang({ skin: F, frame: [22, 77, 12], brow: 2, open: 3, mouth: 'frown', chin: 8, ...white, wear: plates(S, Q), hat: both(wing(S, B), wrinkles), over: scroll }),
  daisiyuanLX: liang({ skin: T, frame: [23, 75, 14], brow: 0.6, open: 5, mouth: 'smile', chin: 4, wear: plates(L, Q), hat: wing(L, Q), over: whip }),
  duyanqiuLX: liang({ skin: T, frame: [22, 75, 12], brow: 1.4, open: 4, mouth: 'calm', chin: 5, wear: plates(S, R), hat: crest(S, Q), over: sword }),
  zhanghanjieLX: liang({ skin: F, frame: [22, 74, 14], brow: 0.6, open: 4, thick: 2, mouth: 'smile', chin: 4, wear: round(P), hat: black(G), over: letter }),
  // 연나라, 진주, 926년의 반란군
  liushouguangLX: yan({ skin: SK, frame: [23, 74, 15], brow: 1.8, open: 6, mouth: 'smile', chin: null, beard: 3, lip: 5, wear: yellowRobe, hat: winged(Y), under: bow }),
  lixiaoxiLX: yan({ skin: F, frame: [20, 75, 10], brow: 1, open: 3, mouth: 'smile', chin: 4, wear: plates(S, X), hat: wing(S, X), over: sword }),
  zhangchujinLX: yan({ skin: F, frame: [21, 73, 12], brow: -0.6, open: 5, mouth: 'frown', chin: null, lip: 3, wear: both(plates(I, W), cape(C)), hat: banded(C), over: spear }),
  hanzhengshiLX: yan({ skin: U, frame: [22, 74, 13], brow: 1.4, open: 4, chin: null, beard: 2, wear: scaled(B, X), hat: iron(B, N), over: reins }),
  congqianLX: yan({ skin: T, frame: [22, 75, 13], brow: 1.6, open: 6, mouth: 'frown', chin: 3, wear: plates(I, Y), hat: both(jester(X, R), powder), over: longSword }),
  // 거란
  sonLX: liao({ skin: T, frame: [22, 72, 14], brow: 1.6, open: 5, mouth: 'smile', beard: null, lip: null, wear: scaled(S, Z), hat: felt(A, W, G), over: scimitar }),
  tuneiLX: liao({ skin: J, frame: [24, 74, 16], brow: 2, open: 3, thick: 4, mouth: 'shout', beard: 4, wear: both(scaled(L, Z), pelts), hat: blueLocks(R), over: pole }),
  abaojiLX: liao({ skin: T, frame: [24, 76, 15], brow: 1.2, open: 3, thick: 4, mouth: 'calm', nose: 15, beard: 5, lip: 7, wear: both(coatY(N, G, H), cape(W)), hat: felt(N, W, G), under: bow, over: whip }),
};

function bandaged2() { const cap = folded(L); return (p, team, skin) => { cap(p, team, skin); bandaged(p); }; }
