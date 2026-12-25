import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { javelins, whip } from './portraits-belisarius.js';
import { bare, bow, cap, folded, pole } from './portraits-caocao.js';
import { person } from './portraits-goryeo.js';
import { axe, band, bronze, coiffure, dagger, deep, halberd, hemp, hood, hook, lacquer, motherHair, reeds, rope } from './portraits-guanyiwu.js';
import { both, scaled } from './portraits-gimyusin.js';
import { blade, bowl, cup, kingCrown, map, slips, tall } from './portraits-hanxin.js';
import { scarred, sword, wrinkles } from './portraits-saladin.js';
import { scroll } from './portraits-tang.js';
import { brush } from './portraits-wanggeon.js';
import { bamboo, crossbow, flag, furry, letter, medicine, messy, patched, staff, tears, torch, wrapped } from './portraits-zhuyuanzhang.js';
import { hairline, strands } from './portrait-parts.js';

// 백기 편의 인물. 백기의 작은 머리와 뾰족한 얼굴, 검은자와 흰자가 또렷하고 돌리지 않는 눈은 『세설신어』 주석에 실린 엄우의 글을 따랐다.
// 진나라 장군의 두 갈래 관과 붉은 매듭, 옆으로 틀어 올린 상투는 진시황릉의 흙인형에서 떠올렸다. 나머지 모습은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow;
const QIN = INK.qinguo, HAN = INK.hanguo, WEI = INK.weiguo, CHU = INK.chuguo, ZHAO = INK.zhaoguo;

// ---- 머리에 쓴 것

const plates = (x, y) => (Math.floor(y) % 7 === 0 || Math.floor(x + (Math.floor(y / 7) % 2) * 4) % 8 === 0 ? -1.3 : 0.25);
const fur = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4);
// 턱 밑에서 묶은 끈
const chin = (p, ink = R) => { p.line(ink, 3, 25, 27, 38, 71, 1.6).line(ink, 2, 71, 27, 58, 71, 1.6).paint(ellipse(48, 73, 4, 3), ink, { tone: 0.8 }).paint(limb(46, 75, 1.6, 42, 88, 1.8), ink, { tone: 0.5 }).paint(limb(50, 75, 1.6, 54, 88, 1.8), ink, { tone: 0.8 }); };
// 진나라 장군의 관. 앞은 납작하고, 두 갈래가 뒤로 넘어가며 끝이 말린다
const general = (cloth = L, tie = R, hair = INK.hair) => (p) => {
  hairline(p, 33, hair);
  for (const [side, tone] of [[-1, 0.7], [1, 0.2]]) p.paint(curve([[48 + side * 3, 14], [48 + side * 4, 0], [48 + side * 13, -10], [48 + side * 25, -9], [48 + side * 29, 0], [48 + side * 23, 6], [48 + side * 18, 1], [48 + side * 15, 6], [48 + side * 16, 14]]), cloth, { tone, detail: strands }).line(cloth, 5, 48 + side * 14, -5, 48 + side * 22, -4, 1);
  p.paint(shape([[27, 26], [29, 11], [67, 11], [69, 26], [48, 22]], { round: 0.2 }), cloth, { tone: 0.8 }).paint(limb(48, 12, 1.2, 48, 22, 1.2), tie, { tone: 0.7 });
  p.paint(limb(25, 26, 2.2, 71, 26, 2.2), tie, { tone: 0.8 });
  chin(p, tie);
};
// 오른쪽으로 기울여 틀어 올린 상투와 땋아 붙인 옆머리
const bunned = (tie = R, hair = INK.hair) => (p) => {
  hairline(p, 34, hair);
  p.paint(curve([[24, 40], [23, 25], [32, 13], [48, 9], [64, 13], [73, 25], [72, 40], [66, 30], [48, 25], [30, 30]]), hair, { tone: 0.5, detail: strands });
  p.paint(limb(60, 11, 8, 65, 0, 8), hair, { tone: 0.8, detail: strands }).paint(limb(53, 9, 2.4, 69, 12, 2.4), tie, { tone: 0.9 });
  p.line(hair, 4, 28, 28, 52, 13, 1.8).line(hair, 4, 68, 28, 56, 14, 1.8);
};
// 납작한 가죽 관 하나를 쓴 진나라의 도위
const flatCap = (cloth = L, tie = R) => (p) => { bunned(tie)(p); p.paint(shape([[33, 16], [38, 3], [62, 1], [66, 14], [49, 12]], { round: 0.2 }), cloth, { tone: 0.8 }); chin(p, tie); };
// 쇠 미늘을 이어 붙여 목까지 덮은 투구
const ironed = (plume = HAN, metal = I) => (p) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 28], [48 + side * 28, 30], [48 + side * 31, 58], [48 + side * 24, 70], [48 + side * 20, 50]]), metal, { tone: side < 0 ? 0.4 : -0.2, detail: plates });
  if (plume) p.paint(curve([[47, 1], [38, -9], [22, -9], [10, 4], [22, 1], [34, 3], [44, 7]]), plume, { tone: 0.7, detail: strands }).paint(limb(48, 7, 2.4, 48, 0, 2), G, { tone: 1 });
  p.paint(curve([[22, 35], [24, 17], [35, 7], [48, 4], [61, 7], [72, 17], [74, 35], [62, 29], [48, 32], [34, 29]]), metal, { tone: 0.6, detail: plates }).paint(limb(23, 34, 1.8, 48, 30, 1.8), G, { tone: 0.8 }).paint(limb(48, 30, 1.8, 73, 34, 1.8), G, { tone: 0.8 });
};
// 등줄기를 세운 위나라의 가죽 투구. 깃을 꽂는다
const ridged = (feather = WEI, hide = L) => (p) => {
  if (feather) for (const side of [-1, 1]) p.paint(ellipse(48 + side * 19, -1, 4.4, 14, side * 34), side < 0 ? feather : W, { tone: 0.8, detail: strands });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 30], [48 + side * 27, 30], [48 + side * 28, 54], [48 + side * 22, 62], [48 + side * 19, 48]]), hide, { tone: side < 0 ? 0.4 : -0.1 }).paint(ellipse(48 + side * 24, 42, 2, 2), G, { tone: 1.2 });
  p.paint(curve([[22, 36], [24, 18], [35, 8], [48, 4], [61, 8], [72, 18], [74, 36], [62, 30], [48, 33], [34, 30]]), hide, { tone: 0.7 }).paint(shape([[43, 32], [42, 8], [48, 1], [54, 8], [53, 32], [48, 35]], { round: 0.4 }), G, { tone: 0.8 });
  for (const x of [31, 65]) p.paint(ellipse(x, 20, 2.2, 2.2), G, { tone: 1.3 });
};
// 매미 장식을 단 검은 관과 양옆의 담비 꼬리
const sable = (trim = ZHAO) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(limb(48 + side * 15, 12, 2.4, 48 + side * 33, 1, 5), H, { tone: 0.6, detail: fur }).paint(ellipse(48 + side * 37, -1, 5, 4, -side * 30), B, { tone: 0.8 });
  p.paint(curve([[27, 28], [29, 8], [38, 0], [58, 0], [67, 8], [69, 28], [48, 23]]), B, { tone: 1 }).paint(limb(26, 27, 4, 70, 27, 4), H, { tone: 0.7, detail: fur }).paint(limb(28, 21, 1.4, 68, 21, 1.4), trim, { tone: 0.9 });
  p.paint(curve([[48, 3], [54, 8], [53, 17], [48, 21], [43, 17], [42, 8]]), G, { tone: 1.1 }).line(G, 1, 48, 5, 48, 20, 1).line(G, 1, 44, 12, 52, 12, 1);
};
// 말 타는 군사의 뾰족한 모자
const riding = (cloth = ZHAO) => (p) => { hairline(p, 34); p.paint(curve([[27, 27], [33, 9], [45, -7], [53, -7], [64, 9], [69, 27], [48, 21]]), cloth, { tone: 0.6 }).paint(limb(25, 27, 5, 71, 27, 5), H, { tone: 0.6, detail: fur }); };

// ---- 옷과 손에 든 것, 표시

// 붉은 매듭으로 벼슬을 나타낸 비늘 갑옷
const ribboned = (metal = QIN, shirt = R, knots = 3) => (p) => {
  p.paint(curve([[6, 104], [11, 85], [28, 74], [68, 74], [85, 85], [90, 104]]), shirt, { tone: 0.2 });
  p.paint(curve([[22, 104], [22, 84], [33, 75], [63, 75], [74, 84], [74, 104]]), metal, { tone: 0.7, detail: plates });
  p.paint(shape([[36, 71], [60, 71], [54, 85], [48, 89], [42, 85]], { round: 0.3 }), W, { tone: 0.3 }).line(R, 2, 38, 72, 48, 88, 1.4).line(R, 2, 58, 72, 48, 88, 1.4);
  for (const x of [30, 66].slice(0, knots)) p.paint(ellipse(x - 4, 86, 4.2, 3), R, { tone: 1.1 }).paint(ellipse(x + 4, 86, 4.2, 3), R, { tone: 0.8 }).paint(limb(x, 87, 1.6, x - 2, 97, 1.8), R, { tone: 0.8 }).paint(limb(x, 87, 1.6, x + 3, 96, 1.8), R, { tone: 0.5 }).paint(ellipse(x, 86, 2, 2), G, { tone: 1.2 });
};
const plain = (metal = QIN) => (p, team) => { ribboned(metal, team === metal ? R : team, 0)(p, team); };
// 깜박이지 않는 눈
const stare = (p) => { for (const x of [38, 58]) p.paint(ellipse(x, 46.4, 6.4, 3.8), W, { tone: 1.6 }).paint(ellipse(x, 46.4, 2.9, 3.6), B, { tone: 0.1, edge: false }).dot(W, 4, Math.round(x + 1), 44, 1, 1); p.line(B, 1, 31, 43, 45, 44.6, 1.6).line(B, 1, 51, 44.6, 65, 43, 1.6); };
const longSword = (p) => p.paint(shape([[84, -8], [89, 2], [83, 74], [77, 73]], { round: 0.4 }), S, { tone: 1.1 }).line(S, 1, 85, 0, 80, 72, 1).paint(limb(72, 73, 2.4, 89, 76, 2.4), G, { tone: 1.1 }).paint(limb(80, 77, 2.6, 78, 95, 2.6), B, { tone: 0.8 }).paint(ellipse(78, 97, 3.6, 3), V, { tone: 1.1 });
const spade = (p) => p.paint(limb(86, 40, 2.2, 80, 104, 2.2), L, { tone: 0.7 }).paint(shape([[79, 14], [97, 16], [94, 40], [87, 46], [79, 38]], { round: 0.4 }), I, { tone: 0.7 });
const reins = (p) => { for (const x of [62, 72, 82]) p.line(L, 4, x, 104, x + 12, 66, 1.8); p.paint(limb(70, 78, 3, 94, 72, 3), G, { tone: 0.9 }); };
const persimmon = (p) => { p.paint(limb(70, 60, 1.6, 96, 48, 1.6), L, { tone: 0.6 }); for (const [x, y] of [[76, 66], [88, 62], [92, 74]]) p.paint(ellipse(x, y, 6, 5.4), ZHAO, { tone: 0.9 }).paint(ellipse(x, y - 5, 3, 1.6), V, { tone: 0.6 }); };
const oneShoe = (p) => p.paint(curve([[66, 90], [70, 80], [79, 79], [83, 87], [95, 89], [97, 96], [82, 99], [67, 97]]), D, { tone: 0.7, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -0.8 : 0.1) });
const riceBall = (p) => p.paint(ellipse(82, 86, 10, 9), W, { tone: 0.8, detail: (x, y) => ((Math.floor(x) * 3 + Math.floor(y) * 5) % 7 === 0 ? -0.8 : 0.1) }).paint(limb(73, 93, 3.4, 90, 95, 3.4), T, { tone: 0.6 });
const orchid = (p) => { p.paint(limb(80, 100, 1.2, 86, 62, 1.2), V, { tone: 0.6 }); for (const [x, y, t] of [[80, 66, -40], [90, 60, 30], [88, 72, 70]]) p.paint(ellipse(x, y, 3, 8, t), V, { tone: 0.9 }); for (const [x, y] of [[84, 56], [91, 66], [79, 74]]) p.paint(ellipse(x, y, 3.4, 3), INK.dawn ?? W, { tone: 1.1 }); };
const jadeDisc = (p) => p.paint(ellipse(82, 82, 12, 12), V, { tone: 0.9, detail: (x, y) => ((Math.floor(x) + Math.floor(y) * 2) % 5 === 0 ? 0.8 : 0) }).paint(ellipse(82, 82, 4, 4), B, { tone: 0.4 });
const coins = (p) => { for (const [x, y] of [[74, 94], [84, 96], [79, 87], [90, 89]]) p.paint(ellipse(x, y, 6, 5), G, { tone: 1.1 }).paint(ellipse(x, y, 1.8, 1.6), L, { tone: 0 }); };

// ---- 되풀이되는 모습

const grey = { hair: I }, white = { hair: INK.silver };
const qin = (more) => person({ skin: T, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, lip: 4, wear: ribboned(), hat: general(), ...more });
const han = (more) => person({ skin: F, frame: [21, 74, 12], brow: 1, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 2, lip: 4, wear: lacquer(I, HAN), hat: ironed(), ...more });
const wei = (more) => person({ skin: T, frame: [22, 73, 13], brow: 1.2, open: 5, thick: 3, mouth: 'frown', nose: 11, beard: 1, lip: 3, wear: lacquer(L, WEI), hat: ridged(), ...more });
const chu = (more) => person({ skin: T, frame: [21, 74, 12], brow: 1.4, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 1, lip: 3, wear: lacquer(CHU, B), hat: bronze(CHU), ...more });
const zhao = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 1, lip: 4, wear: scaled(I, H), hat: sable(), ...more });

export const BAIQI = {
  // 진나라
  baiqi: person({ skin: F, frame: [18, 79, 6], brow: 1.7, open: 4, thick: 3, mouth: 'calm', nose: 14, chin: 6, lip: 4, ...grey, wear: ribboned(QIN, R), hat: general(B, R, I), over: both(stare, longSword) }),
  simacuo: person({ skin: F, frame: [20, 76, 10], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 11, lip: 6, ...grey, wear: deep(QIN, G), hat: tall(B), over: map }),
  renbi: qin({ skin: U, frame: [25, 73, 17], brow: 1, open: 5, thick: 5, mouth: 'smile', nose: 11, beard: 5, wear: lacquer(L, R), hat: bunned(), over: axe }),
  weiSili: qin({ skin: F, frame: [20, 73, 11], brow: 1.6, mouth: 'smile', lip: 3, wear: plain(), hat: flatCap(), over: whip }),
  qinCharioteer: qin({ skin: J, frame: [22, 73, 14], brow: 0.4, open: 4, mouth: 'smile', beard: 1, lip: 5, wear: ribboned(L, R, 0), hat: flatCap(L, QIN), over: reins }),
  qinCrossbowman: qin({ frame: [20, 75, 10], brow: 1.8, open: 3, thick: 3, lip: 3, chin: 2, wear: plain(L), hat: bunned(QIN), over: crossbow }),
  qinHydraulic: person({ skin: U, frame: [21, 74, 12], brow: -0.4, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 4, wear: hemp(A), hat: both(band(QIN), wrinkles), over: spade }),
  qinPhysician: person({ skin: F, frame: [19, 76, 9], brow: -0.8, open: 3, mouth: 'smile', nose: 13, chin: 13, lip: 6, ...white, wear: deep(C, V), hat: folded(K), over: medicine }),
  mengwu: qin({ skin: J, frame: [22, 75, 13], brow: 1.8, thick: 4, mouth: 'frown', beard: 4, lip: 5, wear: ribboned(I, QIN), hat: general(QIN, R), over: sword }),
  zhangruo: qin({ skin: F, frame: [20, 74, 10], brow: 0.4, open: 4, mouth: 'smile', chin: 6, under: bow, wear: lacquer(V, L), hat: flatCap(V, R) }),
  zhangtang: qin({ frame: [23, 74, 14], brow: 1.4, thick: 4, mouth: 'frown', beard: 2, under: halberd, wear: ribboned(QIN, V), hat: flatCap(B, R) }),
  huyangQin: qin({ skin: F, frame: [20, 73, 11], brow: 1.9, open: 5, mouth: 'shout', lip: 3, wear: ribboned(L, A), hat: general(L, A), over: blade }),
  mengao: qin({ skin: T, frame: [23, 76, 14], brow: 0.8, thick: 5, mouth: 'smile', beard: 6, lip: 6, ...grey, wear: ribboned(QIN, Y), hat: general(L, Y), over: halberd }),
  wangheQin: qin({ skin: J, frame: [23, 74, 15], brow: 2, open: 5, thick: 5, mouth: 'shout', beard: 3, lip: 5, wear: ribboned(I, R), hat: general(L, R), over: both(pole, scarred(60, 52)) }),
  wanglingQin: qin({ skin: F, frame: [22, 72, 14], brow: -0.4, open: 5, thick: 3, mouth: 'frown', beard: 1, lip: 3, wear: ribboned(QIN, K), hat: flatCap(QIN, K), over: blade }),
  simageng: qin({ frame: [20, 76, 10], brow: 1.4, open: 3, mouth: 'smile', chin: 3, wear: ribboned(L, QIN), hat: general(QIN, G), over: javelins }),
  simajin: qin({ skin: F, frame: [19, 73, 10], brow: -0.6, open: 5, thick: 3, mouth: 'calm', nose: 11, lip: 2, under: bow, wear: ribboned(QIN, A), hat: flatCap(L, A) }),
  // 한나라
  xinchengKeeper: han({ brow: -0.4, open: 5, hat: ironed(null), over: pole }),
  hanVanguard: han({ skin: T, frame: [23, 74, 15], brow: 1.8, thick: 4, mouth: 'shout', beard: 4, over: blade }),
  gongsunxi: han({ frame: [20, 77, 10], brow: 1.2, open: 3, chin: 10, lip: 7, ...grey, wear: lacquer(G, HAN), hat: hood(HAN, G), over: flag(HAN) }),
  wusuiKeeper: han({ skin: J, frame: [22, 72, 14], brow: -1, beard: 0, lip: 3, wear: lacquer(L, HAN), hat: ironed(L), over: torch }),
  anyiKeeper: han({ skin: T, frame: [20, 75, 10], brow: 1.6, open: 3, beard: 0, chin: 3, under: bow, hat: hood(L, HAN) }),
  xingKeeper: han({ skin: U, frame: [24, 75, 16], brow: 1, thick: 5, beard: 7, lip: 6, ...grey, wear: scaled(I, HAN), hat: ironed(R), over: halberd }),
  taihangKeeper: han({ skin: J, frame: [21, 74, 12], brow: 2.2, open: 4, mouth: 'shout', beard: 2, wear: hemp(L), hat: band(HAN), over: crossbow }),
  yewangKeeper: han({ frame: [19, 75, 9], brow: -0.8, open: 3, mouth: 'calm', beard: null, chin: 9, lip: 5, wear: deep(HAN, G), hat: tall(B), over: slips }),
  // 위나라
  xiwu: wei({ skin: J, frame: [23, 75, 14], brow: 2, thick: 4, mouth: 'shout', beard: 5, lip: 5, wear: lacquer(H, WEI), hat: ridged(WEI, H), over: halberd }),
  yuanKeeper: wei({ skin: F, frame: [20, 73, 11], brow: 0.6, beard: null, under: bow }),
  hexiKeeper: wei({ frame: [24, 74, 15], brow: 0.2, thick: 4, beard: 3, ...grey, hat: ridged(null), over: torch }),
  yuanNewKeeper: wei({ skin: U, frame: [21, 72, 13], brow: 2.2, mouth: 'shout', beard: 0, wear: lacquer(I, WEI), hat: band(WEI), over: axe }),
  twinKeeper: wei({ skin: F, frame: [21, 76, 11], brow: -0.6, open: 5, chin: 6, beard: null, lip: 5, wear: lacquer(WEI, G), hat: ridged(WEI, WEI), over: pole }),
  mangmao: person({ skin: F, frame: [18, 77, 7], brow: 1.8, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 8, lip: 6, wear: deep(WEI, W), hat: cap(B, WEI), over: scroll }),
  // 초나라
  wanKeeper: chu({ skin: U, frame: [24, 73, 16], brow: 1.8, thick: 5, beard: 4, wear: lacquer(I, CHU), hat: band(CHU), over: axe }),
  dengKeeper: chu({ frame: [21, 75, 12], brow: 0.4, mouth: 'frown', beard: 3, over: pole }),
  canalRaider: chu({ skin: J, frame: [20, 73, 12], brow: 2.4, beard: null, lip: 2, hat: bronze(Y, I), over: blade }),
  yanKeeper: chu({ skin: F, frame: [22, 76, 13], brow: 1, mouth: 'frown', beard: 6, lip: 6, ...grey, wear: lacquer(CHU, G), hat: bronze(W), over: both(halberd, tears) }),
  yingKeeper: chu({ frame: [23, 74, 14], brow: 1.6, beard: 5, lip: 5, wear: lacquer(B, CHU), hat: bronze(CHU, S), over: flag(CHU) }),
  yilingKeeper: chu({ skin: F, frame: [20, 77, 9], brow: 0.8, open: 3, mouth: 'frown', beard: null, chin: 13, lip: 7, ...white, wear: deep(W, B), hat: both(folded(W), wrinkles), over: torch }),
  jinglingRear: chu({ skin: T, frame: [21, 73, 13], brow: 0.8, mouth: 'smile', beard: 0, lip: 4, wear: lacquer(CHU, Y), hat: bronze(B), over: both(sword, scarred(34, 52)) }),
  wuChief: chu({ skin: U, frame: [22, 74, 14], brow: 2, beard: 2, under: bow, wear: patched(V), hat: messy, over: javelins }),
  // 조나라
  guanglangKeeper: zhao({ skin: J, brow: 2, mouth: 'smile', under: bow, hat: riding() }),
  siegeCaptain: zhao({ frame: [23, 74, 15], brow: 1.2, open: 5, mouth: 'shout', beard: 4, wear: lacquer(I, ZHAO), over: blade }),
  jiayan: zhao({ skin: F, frame: [20, 76, 11], brow: 1.4, chin: 5, beard: null, wear: scaled(S, ZHAO), over: pole }),
  zhaokuo: person({ skin: F, frame: [20, 72, 10], brow: 1.2, open: 5, thick: 3, mouth: 'smile', nose: 11, lip: 2, wear: both(lacquer(ZHAO, G), hook), hat: sable(Y), over: slips }),
  rearCaptain: zhao({ skin: U, frame: [22, 73, 14], brow: -0.6, open: 5, beard: 3, wear: lacquer(L, ZHAO), hat: riding(L), over: torch }),
  gapCaptain: zhao({ skin: J, frame: [21, 74, 12], brow: 2.2, open: 5, mouth: 'shout', beard: 0, under: bow, wear: scaled(L, ZHAO), hat: furry(ZHAO) }),
  fengting: person({ skin: F, frame: [21, 76, 11], brow: -0.6, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 8, lip: 6, ...grey, wear: lacquer(HAN, ZHAO), hat: hood(HAN, W), over: both(blade, tears) }),
  reliefCaptain: zhao({ skin: T, frame: [22, 75, 13], brow: 1, open: 5, mouth: 'shout', beard: 6, lip: 5, wear: scaled(I, R), hat: sable(R), over: whip }),
  columnA: zhao({ skin: F, frame: [18, 77, 7], brow: -0.4, open: 5, beard: 2, wear: lacquer(L, ZHAO), hat: bare(INK.hair), over: pole }),
  columnB: zhao({ skin: T, frame: [18, 76, 7], brow: 1, open: 5, beard: 3, wear: patched(ZHAO), hat: wrapped(ZHAO), over: scarred(60, 54) }),
  // 이야기 속의 사람들
  qinzhao: person({ skin: F, frame: [21, 76, 11], brow: 1.2, open: 3, thick: 3, mouth: 'calm', nose: 14, beard: 3, lip: 6, wear: deep(QIN, R), hat: kingCrown(B, W) }),
  weiran: person({ skin: T, frame: [23, 75, 14], brow: 0.4, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 5, lip: 6, ...grey, wear: both(deep(INK.byzantium, G), hook), hat: tall(B), over: coins }),
  fanju: person({ skin: F, frame: [18, 77, 7], brow: 1.6, open: 3, thick: 2, mouth: 'smile', nose: 15, chin: 9, lip: 6, wear: deep(N, QIN), hat: cap(QIN, G), over: scarred(35, 54) }),
  villageChief: person({ skin: U, frame: [20, 75, 10], brow: -0.8, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 12, lip: 6, ...white, wear: hemp(D), hat: both(bare(INK.silver), wrinkles), over: staff }),
  qinScribe: person({ skin: F, frame: [18, 73, 9], brow: -1.2, open: 5, thick: 2, mouth: 'frown', nose: 11, lip: 2, wear: deep(K, QIN), hat: cap(B, QIN), over: both(slips, brush) }),
  canalDigger: person({ skin: U, frame: [21, 73, 13], brow: -0.6, open: 4, thick: 4, mouth: 'smile', nose: 11, beard: 0, wear: hemp(L), hat: bamboo(D), over: spade }),
  suli: person({ skin: F, frame: [19, 74, 9], brow: 0.8, open: 4, thick: 2, mouth: 'smile', nose: 13, chin: 4, lip: 4, wear: deep(V, C), hat: cap(V, G), over: bow }),
  weiOldWoman: person({ skin: T, frame: [20, 73, 11], brow: -1, open: 3, mouth: 'smile', nose: 11, wear: hemp(WEI), hat: both(motherHair, wrinkles), over: persimmon }),
  yanWoman: person({ skin: T, frame: [19, 72, 9], brow: -1.2, open: 5, mouth: 'calm', nose: 9, lash: true, wear: hemp(CHU), hat: coiffure(D, L), over: both(oneShoe, tears) }),
  quyuan: person({ skin: F, frame: [18, 78, 6], brow: -1, open: 4, thick: 2, mouth: 'frown', nose: 15, chin: 11, lip: 6, ...grey, wear: deep(W, V), hat: tall(B), over: orchid }),
  huangxie: person({ skin: F, frame: [20, 74, 10], brow: 0.6, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 5, lip: 4, wear: deep(CHU, Y), hat: tall(CHU), over: letter }),
  zhaoKing: person({ skin: F, frame: [21, 72, 13], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 10, beard: 0, lip: 3, wear: deep(ZHAO, G), hat: kingCrown(ZHAO, Y) }),
  pingyangjun: person({ skin: T, frame: [20, 76, 10], brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 9, lip: 6, ...grey, wear: deep(L, ZHAO), hat: sable(L) }),
  pingyuanjun: person({ skin: F, frame: [20, 74, 11], brow: 0.8, open: 4, thick: 2, mouth: 'smile', nose: 12, chin: 3, lip: 5, wear: deep(A, ZHAO), hat: cap(ZHAO, W), over: cup }),
  lianpo: person({ skin: J, frame: [24, 77, 15], brow: 1.6, open: 3, thick: 5, mouth: 'calm', nose: 13, beard: 9, lip: 8, ...white, wear: scaled(G, ZHAO), hat: both(sable(R), wrinkles), over: bowl }),
  linxiangru: person({ skin: F, frame: [19, 77, 8], brow: -0.4, open: 3, thick: 2, mouth: 'calm', nose: 14, chin: 10, lip: 6, ...grey, wear: deep(C, ZHAO), hat: folded(B), over: jadeDisc }),
  zhaokuoMother: person({ skin: F, frame: [20, 74, 10], brow: -0.8, open: 4, mouth: 'frown', nose: 11, lash: true, ...grey, wear: deep(INK.byzantium, C), hat: both(motherHair, wrinkles), over: letter }),
  zhaoBoy: person({ skin: T, frame: [18, 69, 10], brow: -1.2, open: 7, thick: 2, mouth: 'calm', nose: 8, wear: patched(ZHAO), hat: messy, over: riceBall }),
  sudai: person({ skin: T, frame: [20, 75, 9], brow: 1.6, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 7, lip: 5, wear: deep(Y, B), hat: cap(B, Y), over: coins }),
};
