import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, javelins, whip } from './portraits-belisarius.js';
import { bow, cap, folded, pole } from './portraits-caocao.js';
import { person } from './portraits-goryeo.js';
import { axe, band, coiffure, deep, halberd, hemp, hook, lacquer } from './portraits-guanyiwu.js';
import { both, scaled } from './portraits-gimyusin.js';
import { blade, kingCrown, map, slips, tall } from './portraits-hanxin.js';
import { scarred, sword, wrinkles } from './portraits-saladin.js';
import { scroll } from './portraits-tang.js';
import { coatY, flag, letter, medicine, messy, patched, staff, tears, torch, wrapped } from './portraits-zhuyuanzhang.js';
import { hairline, strands, tuft } from './portrait-parts.js';

// 곽거병 편의 인물. 곽거병은 스물네 살쯤에 죽었으므로 수염 없는 앳된 얼굴로, 갑옷은 그의 장례에 늘어선 군사들의 검은 쇠갑옷(현갑)으로 그렸다.
// 김일제는 키가 크고 모습이 엄했다는 『한서』를, 곽광은 살빛이 희고 눈썹이 성기며 수염이 아름다웠다는 『한서』를 따랐다. 흉노의 금관과 펠트 모자는
// 오르도스와 노인울라에서 나온 유물에서 떠올렸다. 나머지 모습은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver;
const X = INK.hunnu;
const grey = { hair: I }, white = { hair: E };
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);
const plates = (x, y) => (Math.floor(y) % 7 === 0 || Math.floor(x + (Math.floor(y / 7) % 2) * 4) % 8 === 0 ? -1.2 : 0.4);

// ---- 한나라의 투구와 관

// 쇠 미늘 투구와 세운 붉은 술
export const iron = (metal = I, plume = R) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 27], [48 + side * 28, 31], [48 + side * 31, 57], [48 + side * 24, 68], [48 + side * 20, 48]]), metal, { tone: side < 0 ? 0.6 : 0, detail: plates });
  if (plume) p.paint(curve([[50, 8], [62, 0], [76, 1], [88, 12], [91, 27], [82, 17], [72, 12], [60, 14]]), plume, { tone: 0.8, detail: strands });
  p.paint(curve([[23, 31], [26, 16], [36, 7], [48, 3], [60, 7], [70, 16], [73, 31], [48, 26]]), metal, { tone: 0.7, detail: plates }).paint(limb(24, 31, 2.6, 72, 31, 2.6), G, { tone: 0.8 }).paint(ellipse(48, 4, 3.6, 3), G, { tone: 1.1 });
  p.line(R, 3, 27, 34, 41, 73, 1.4).line(R, 2, 69, 34, 55, 73, 1.4);
};
// 무관이 쓰는 검은 관(무변대관). 양옆에 멧닭의 꽁지깃을 세운다
export const pheasant = (feather = L) => (p) => {
  hairline(p, 34);
  if (feather) for (const side of [-1, 1]) p.paint(ellipse(48 + side * 30, 13, 3.6, 17, side * 52), feather, { tone: side < 0 ? 1 : 0.4, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.4 : 0.3) });
  p.paint(curve([[25, 30], [28, 12], [38, 3], [58, 3], [68, 12], [71, 30], [48, 25]]), B, { tone: 1.1, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 4 === 0 ? -0.6 : 0.2) });
  p.paint(limb(25, 30, 2.4, 71, 30, 2.4), R, { tone: 0.8 }).line(R, 3, 27, 33, 41, 73, 1.4).line(R, 2, 69, 33, 55, 73, 1.4).paint(ellipse(48, 74, 3.6, 2.8), R, { tone: 0.8 });
};

// ---- 흉노의 모자와 금관

const tail = (p, hair = INK.hair) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 34], [48 + side * 27, 44], [48 + side * 31, 70], [48 + side * 28, 92], [48 + side * 23, 74], [48 + side * 21, 52]]), hair, { tone: side < 0 ? 0.6 : 0.2, detail: strands }); };
const flaps = (p, fur = H) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 19, 28], [48 + side * 30, 33], [48 + side * 32, 55], [48 + side * 25, 63], [48 + side * 20, 48]]), fur, { tone: side < 0 ? 0.6 : 0.1, detail: pelt }); };
// 귀를 덮는 펠트 고깔
export const cone = (felt = X, stripe = R, fur = H, hair = INK.hair) => (p) => {
  tail(p, hair); flaps(p, fur);
  p.paint(curve([[25, 30], [29, 15], [39, 3], [44, -9], [52, -10], [57, 3], [67, 15], [71, 30], [48, 25]]), felt, { tone: 0.7, detail: (x, y) => (Math.floor(x + y * 0.3) % 12 === 0 ? -1 : 0.1) });
  for (const y of [6, 13]) p.line(stripe, 3, 34 + (13 - y) * 0.6, y + 6, 48, y - 2, 2).line(stripe, 3, 48, y - 2, 62 - (13 - y) * 0.6, y + 6, 2);
  p.paint(curve([[18, 37], [21, 24], [34, 19], [62, 19], [75, 24], [78, 37], [48, 32]]), fur, { tone: 0.7, detail: pelt });
};
// 매가 앉은 금관. 띠에 양과 범을 새겼다
export const eagle = (felt = L, stone = INK.sea) => (p) => {
  tail(p); flaps(p);
  p.paint(curve([[25, 30], [28, 15], [38, 7], [48, 5], [58, 7], [68, 15], [71, 30], [48, 25]]), felt, { tone: 0.7 });
  for (const side of [-1, 1]) p.paint(curve([[48, 20], [48 + side * 8, 8], [48 + side * 21, 2], [48 + side * 28, 6], [48 + side * 20, 15], [48 + side * 9, 24]]), G, { tone: side < 0 ? 0.6 : 1.3, detail: strands });
  p.paint(ellipse(48, 18, 5.6, 8), G, { tone: 1 }).paint(ellipse(49, 7, 4.8, 4.8), stone, { tone: 1.2 }).paint(shape([[52, 6], [59, 9], [52, 11]], { round: 0.4 }), G, { tone: 1.4 }).dot(B, 0, 50, 5, 2, 2);
  p.paint(limb(24, 31, 4.6, 72, 31, 4.6), G, { tone: 0.9, detail: (x) => (Math.floor(x) % 9 < 2 ? -1.2 : 0.3) });
  for (const x of [30, 66]) p.paint(ellipse(x, 30, 3.4, 3), stone, { tone: 1 });
};
// 사슴뿔을 세운 관
export const antler = (felt = X) => (p) => {
  tail(p); flaps(p);
  for (const side of [-1, 1]) for (const [a, b, c, d] of [[14, 13, 27, 3], [22, 7, 27, -2], [24, 5, 36, 3]]) p.paint(limb(48 + side * a, b, 2.6, 48 + side * c, d, 1.5), C, { tone: side < 0 ? 0.8 : 0.3 });
  p.paint(curve([[24, 31], [28, 14], [39, 6], [57, 6], [68, 14], [72, 31], [48, 26]]), felt, { tone: 0.6 }).paint(limb(24, 31, 4.6, 72, 31, 4.6), H, { tone: 0.7, detail: pelt }).paint(ellipse(48, 15, 5.4, 5.4), G, { tone: 1.1 }).paint(ellipse(48, 15, 2.6, 2.6), R, { tone: 0.8 });
};
// 이마에 띠를 두르고 풀어 내린 머리
export const loose = (tie = R, hair = INK.hair) => (p) => { hairline(p, 34, hair); tail(p, hair); p.paint(curve([[24, 38], [24, 22], [35, 11], [48, 8], [61, 11], [72, 22], [72, 38], [62, 29], [48, 25], [34, 29]]), hair, { tone: 0.5, detail: strands }).paint(limb(24, 28, 2.6, 72, 28, 2.6), tie, { tone: 0.9 }); };

// ---- 옷과 손에 든 것

// 붉은 옷에 받쳐 입은 검은 쇠갑옷
export const dark = (cloth = R, metal = B) => (p, team) => {
  p.paint(curve([[4, 104], [9, 86], [26, 75], [70, 75], [87, 86], [92, 104]]), cloth ?? team, { tone: 0.3 });
  p.paint(curve([[18, 104], [19, 86], [32, 76], [64, 76], [77, 86], [78, 104]]), metal, { tone: 1.1, detail: plates });
  p.paint(curve([[32, 72], [48, 80], [64, 72], [68, 79], [48, 91], [28, 79]]), cloth ?? team, { tone: 0.8, detail: strands });
};
const plaque = (p) => p.paint(shape([[36, 88], [60, 88], [60, 100], [36, 100]], { round: 0.3 }), G, { tone: 1 }).paint(curve([[39, 97], [41, 91], [47, 90], [55, 92], [57, 97], [50, 95], [46, 98]]), G, { tone: -0.6 });
export const felted = (ink = X, trim = R) => (p, team) => { coatY(ink ?? team, trim, H)(p, team); plaque(p); };
const idol = (p) => p.paint(curve([[74, 100], [76, 78], [70, 74], [74, 66], [90, 66], [94, 74], [88, 78], [90, 100]]), G, { tone: 1 }).paint(ellipse(82, 58, 6.4, 7.4), G, { tone: 1.3 }).paint(ellipse(82, 50, 3.4, 3), G, { tone: 0.8 }).dot(B, 1, 79, 57, 2, 1).dot(B, 1, 84, 57, 2, 1);
export const drum = (p) => p.paint(ellipse(80, 84, 16, 17), R, { tone: 0.4 }).paint(ellipse(78, 84, 12, 13.4), C, { tone: 0.7 }).paint(limb(62, 66, 1.8, 76, 80, 1.8), L, { tone: 0.8 }).paint(ellipse(77, 81, 3.4, 3.2), R, { tone: 0.8 });
const waterskin = (p) => p.paint(curve([[74, 62], [82, 60], [92, 72], [95, 88], [86, 98], [74, 94], [71, 80]]), L, { tone: 0.6 }).paint(limb(76, 62, 3, 73, 53, 2.6), L, { tone: 0.9 }).paint(ellipse(72.4, 51, 3, 2.4), C, { tone: 0.8 }).line(L, 1, 80, 68, 85, 90, 1.4);
export const emptyBowl = (p) => p.paint(curve([[64, 82], [96, 80], [90, 97], [74, 99]]), INK.terracotta, { tone: 0.4 }).paint(ellipse(80, 82, 16, 4.6), INK.terracotta, { tone: -0.8 }).paint(ellipse(66, 92, 4, 5), T, { tone: 0.7 });
export const horseFace = (p) => p.paint(curve([[70, 104], [71, 74], [77, 60], [86, 62], [97, 82], [96, 96], [87, 98], [84, 104]]), INK.horse, { tone: 0.6 }).paint(shape([[74, 64], [75, 52], [81, 61]]), INK.horse, { tone: 0.8 }).paint(ellipse(84, 72, 2.2, 2.8), B, { tone: 0.2 }).paint(limb(80, 78, 1.6, 94, 74, 1.6), L, { tone: 0.9 }).paint(ellipse(93, 88, 1.6, 2), B, { tone: 0.2 }).paint(curve([[72, 60], [68, 74], [68, 92], [73, 84], [76, 66]]), INK.hair, { tone: 0.6, detail: strands });
const flower = (p) => { for (const [x, y] of [[80, 70], [88, 78], [78, 84]]) { p.line(V, 2, x, y + 4, 82, 102, 1.4); for (let k = 0; k < 7; k += 1) p.paint(ellipse(x + Math.cos(k * 0.9) * 4, y + Math.sin(k * 0.9) * 3.6, 2.4, 2.4), R, { tone: 1 }); p.paint(ellipse(x, y, 2.4, 2.4), Y, { tone: 1 }); } };
export const chisel = (p) => p.paint(limb(90, 58, 2.4, 80, 90, 2.4), S, { tone: 1 }).paint(limb(66, 78, 2.6, 76, 60, 2.6), L, { tone: 0.8 }).paint(shape([[68, 50], [84, 56], [81, 66], [65, 60]], { round: 0.3 }), I, { tone: 0.8 });
export const pelts = (p) => { for (const side of [-1, 1]) p.paint(curve([[48 + side * 6, 82], [48 + side * 20, 72], [48 + side * 40, 80], [48 + side * 46, 94], [48 + side * 30, 90], [48 + side * 14, 94]]), H, { tone: side < 0 ? 0.8 : 0.3, detail: pelt }); };

// ---- 묶음

const han = (more) => person({ skin: F, frame: [21, 74, 12], brow: 1.1, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 5, lip: 5, wear: lacquer(I, R), hat: iron(), ...more });
const xiong = (more) => person({ skin: T, frame: [23, 74, 14], brow: 1.5, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 1, lip: 4, wear: felted(), hat: cone(), ...more });

export const HUOQUBING = {
  huoqubing(p, team) {
    // 어깨 너머로 날리는 두 갈래 붉은 깃
    for (const [d, tone] of [[0, 0.2], [-8, 1]]) p.paint(curve([[50, 12 + d * 0.3], [66, 8 + d], [80, 10 + d], [92, 24 + d], [80, 19 + d], [68, 18 + d], [54, 18]]), R, { tone, detail: strands });
    person({
      skin: F, frame: [18, 73, 9], brow: 1.7, open: 5, thick: 3, mouth: 'calm', nose: 12, wear: dark(),
      hat: (q) => {
        hairline(q, 34);
        for (const side of [-1, 1]) q.paint(curve([[48 + side * 17, 28], [48 + side * 26, 32], [48 + side * 28, 56], [48 + side * 22, 66], [48 + side * 18, 48]]), B, { tone: side < 0 ? 1.4 : 0.8, detail: plates });
        q.paint(curve([[36, 27], [40, 38], [45, 28], [51, 35], [55, 27]]), INK.hair, { tone: 0.7, detail: strands });
        q.paint(curve([[24, 31], [27, 15], [37, 6], [48, 3], [60, 6], [70, 15], [72, 31], [48, 25]]), B, { tone: 1.6, detail: (x) => (Math.floor(Math.abs(x - 48)) % 11 === 0 ? -1.2 : 0.1) });
        q.paint(limb(24, 31, 2.8, 48, 27, 2.8), G, { tone: 1 }).paint(limb(48, 27, 2.8, 72, 31, 2.8), G, { tone: 0.8 }).paint(shape([[41, 27], [48, 10], [55, 27]], { round: 0.5 }), G, { tone: 1.2 }).paint(ellipse(48, 22, 2.4, 3), R, { tone: 1.3 }).paint(ellipse(49, 5, 4, 3.4), G, { tone: 1.1 });
      },
      over: (q) => { q.paint(limb(88, 18, 1.8, 82, 104, 1.8), L, { tone: 0.9 }).paint(shape([[88.6, -8], [94, 5], [88.4, 18], [83, 5]], { round: 0.6 }), S, { tone: 1.3 }).paint(curve([[83, 19], [94, 20], [96, 32], [90, 27], [87, 36], [84, 27], [79, 31]]), R, { tone: 0.9, detail: strands }); },
    })(p, team);
  },
  // 한나라
  weiqing: han({ frame: [21, 76, 11], brow: 0.2, open: 4, mouth: 'smile', chin: 9, lip: 7, wear: lacquer(G, R), hat: pheasant(), over: sword }),
  gongsunao: han({ skin: T, frame: [22, 74, 14], brow: -0.4, open: 5, mouth: 'smile', chin: null, beard: 3, hat: iron(L), over: map }),
  gongsunhe: han({ skin: T, frame: [23, 75, 14], brow: 0.8, open: 3, beard: 4, chin: null, wear: scaled(I, H), hat: iron(I, H), over: whip }),
  sujian: han({ skin: J, frame: [20, 77, 10], brow: -1.2, mouth: 'frown', chin: 7, wear: lacquer(L, K), hat: both(messy, wrinkles), over: tears }),
  liguang: han({ skin: T, frame: [20, 78, 9], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 14, chin: 12, lip: 8, ...white, under: bow, wear: lacquer(I, L), hat: both(iron(I, W), wrinkles), over: arrow }),
  liju: han({ frame: [19, 74, 10], brow: 1.6, chin: 2, lip: 3, under: bow, wear: lacquer(L, R), hat: iron(S) }),
  haoxian: han({ skin: J, frame: [23, 73, 15], brow: 1.8, thick: 4, mouth: 'shout', beard: 2, chin: null, hat: iron(G), over: halberd }),
  zhangqian: person({ skin: T, frame: [20, 77, 9], brow: 0.2, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: 11, lip: 6, ...grey, wear: deep(A, L), hat: both(folded(A), wrinkles), over: (p) => { p.paint(limb(87, -6, 1.8, 82, 104, 1.8), INK.bamboo, { tone: 0.9 }); for (const y of [2, 18, 34]) p.paint(curve([[80, y], [92, y], [95, y + 13], [90, y + 9], [86, y + 15], [82, y + 9], [77, y + 13]]), y === 18 ? R : C, { tone: 0.8, detail: strands }); } }),
  horseDoctor: person({ skin: U, frame: [21, 74, 12], brow: -0.6, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 6, lip: 4, ...grey, wear: hemp(V), hat: both(wrapped(C), wrinkles), over: medicine }),
  mengyi: han({ frame: [21, 72, 13], brow: 1.8, open: 5, mouth: 'smile', chin: null, lip: 2, wear: dark(R, I), hat: iron(B), over: blade }),
  zhaoponu: han({ skin: T, frame: [22, 74, 13], brow: 1.4, open: 3, thick: 4, mouth: 'smile', chin: null, beard: 1, wear: scaled(I, H), hat: cone(L, R), over: both(scarred(33, 53), pole) }),
  gaobushi: han({ skin: U, frame: [24, 72, 15], brow: 0.8, open: 4, thick: 4, mouth: 'smile', chin: null, lip: 3, under: bow, wear: felted(L, R), hat: loose(R) }),
  puduo: han({ skin: T, frame: [21, 75, 12], brow: 0, open: 3, chin: 3, under: bow, wear: both(lacquer(L, X), pelts), hat: iron(L, H) }),
  xuziwei: han({ frame: [20, 74, 11], brow: 0.6, open: 5, chin: 4, wear: lacquer(I, A), hat: pheasant(null), over: slips }),
  desertGuide: person({ skin: U, frame: [20, 76, 10], brow: -0.8, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: 9, lip: 5, ...white, wear: coatY(D, L, H), hat: both(wrapped(D), wrinkles), over: waterskin }),
  ligan: han({ skin: T, frame: [20, 74, 11], brow: 1.6, open: 5, mouth: 'frown', chin: null, lip: 3, wear: lacquer(I, L), hat: iron(I, W), over: drum }),
  lubode: han({ skin: J, frame: [23, 75, 14], brow: 0.6, thick: 4, beard: 4, chin: null, lip: 6, wear: lacquer(G, V), hat: iron(G), over: flag(R) }),
  weishan: han({ frame: [22, 73, 14], brow: 1.4, mouth: 'frown', chin: 2, over: javelins }),
  fuluzhi: han({ skin: U, frame: [23, 75, 14], brow: 1.6, open: 3, thick: 4, beard: 3, chin: null, under: bow, wear: both(lacquer(B, X), pelts), hat: antler(L) }),
  yijiqian: han({ skin: T, frame: [24, 73, 16], brow: 0.4, open: 3, thick: 4, mouth: 'smile', beard: 0, chin: null, wear: felted(R, G), hat: iron(G, H), over: whip }),
  zhaoanji: han({ skin: F, frame: [20, 75, 10], brow: 1, open: 4, chin: 6, under: bow, wear: scaled(S, X), hat: cone(R, G) }),
  // 흉노
  dingxiangKing: xiong({ frame: [24, 73, 15], brow: 1.8, mouth: 'shout', under: bow }),
  chanXiongnu: xiong({ skin: J, frame: [20, 77, 10], brow: 0.2, chin: 11, beard: null, lip: 7, ...white, wear: both(felted(L, G), pelts), hat: both(cone(B, G, H, E), wrinkles), over: staff }),
  luogubi: xiong({ frame: [22, 75, 13], brow: -0.6, open: 5, beard: 4, wear: felted(X, G), hat: eagle(L), over: whip }),
  supuKeeper: xiong({ skin: U, frame: [22, 74, 13], brow: 2, over: pole }),
  hunuKing: xiong({ skin: F, frame: [20, 75, 11], brow: 1, open: 4, chin: 5, beard: null, under: bow, wear: felted(V, G), hat: antler(V) }),
  hunuKing2: xiong({ skin: J, frame: [25, 74, 17], brow: 1.2, thick: 5, beard: 5, wear: both(felted(A, G), pelts), hat: cone(A, Y), over: axe }),
  yanzhiKeeper: xiong({ frame: [21, 73, 12], brow: 1.8, open: 4, beard: null, lip: 3, wear: felted(R, G), hat: cone(R, Y), over: blade }),
  zhelanKing: xiong({ skin: U, frame: [24, 75, 15], brow: 2, thick: 5, mouth: 'shout', beard: 6, wear: scaled(I, H), hat: eagle(B, R), over: sword }),
  luhouKing: xiong({ skin: T, frame: [23, 76, 14], brow: 1.4, beard: 3, ...grey, wear: scaled(L, X), hat: antler(B), over: both(axe, scarred(60, 52)) }),
  hunyePrince: xiong({ skin: F, frame: [19, 72, 10], brow: 0.8, open: 5, thick: 3, nose: 11, beard: null, lip: null, wear: felted(X, Y), hat: eagle(R) }),
  hunyeChancellor: xiong({ skin: T, frame: [19, 77, 9], brow: 0.4, chin: 10, beard: null, lip: 6, ...grey, under: bow, wear: felted(N, G), hat: both(cone(N, G, H, I), wrinkles) }),
  xiutuKing: xiong({ skin: J, frame: [22, 76, 13], brow: 0.6, open: 4, beard: 5, lip: 6, wear: felted(W, G), hat: eagle(W, INK.sea), over: idol }),
  junqiKeeper: xiong({ skin: U, frame: [20, 73, 12], brow: 2.2, open: 4, mouth: 'shout', beard: 0, wear: patched(X), hat: loose(X), over: blade }),
  juyanKeeper: xiong({ skin: T, frame: [22, 74, 13], brow: 0.4, open: 4, beard: 2, wear: felted(A, C), hat: cone(C, A), over: torch }),
  qiutuKing: xiong({ skin: F, frame: [24, 76, 14], brow: -0.6, open: 4, beard: 7, ...white, wear: both(felted(X, R), pelts), hat: eagle(X, A), over: tears }),
  supuKing: xiong({ skin: J, frame: [23, 74, 15], brow: 2.2, open: 5, mouth: 'shout', beard: 4, wear: scaled(G, X), hat: antler(R), over: both(sword, scarred(35, 54)) }),
  jijuKing: xiong({ skin: T, frame: [21, 75, 12], brow: 1, beard: null, chin: 4, under: bow, wear: felted(B, R), hat: cone(B, R) }),
  shanhuanKing: xiong({ skin: U, frame: [23, 75, 14], brow: 1.2, beard: 5, ...grey, wear: scaled(I, R), hat: eagle(R, W), over: pole }),
  fiveKing: xiong({ skin: F, frame: [21, 73, 12], brow: 1.6, open: 4, beard: 1, under: bow, wear: felted(INK.byzantium, G), hat: antler(INK.byzantium) }),
  hunyeRebel: xiong({ skin: U, frame: [22, 73, 14], brow: 2.4, open: 5, mouth: 'shout', beard: 2, wear: scaled(L, X), hat: loose(Y), over: both(blade, scarred(61, 50)) }),
  xiutuRebel: xiong({ skin: T, frame: [20, 74, 11], brow: 1.8, open: 4, beard: null, lip: 4, under: bow, wear: felted(W, B), hat: cone(W, B), over: tears }),
  zhangquH: xiong({ skin: F, frame: [20, 77, 10], brow: 0.8, mouth: 'smile', chin: 7, beard: null, wear: felted(N, R), hat: cone(N, R), over: arrow }),
  bijuqi: xiong({ skin: J, frame: [25, 75, 16], brow: 2, thick: 5, beard: 7, wear: both(scaled(I, X), pelts), hat: eagle(I, R), over: pole }),
  leftGeneral: xiong({ skin: U, frame: [22, 74, 13], brow: 1.6, open: 5, mouth: 'shout', beard: 3, wear: scaled(S, X), hat: antler(I), over: drum }),
  tuntouKing: xiong({ skin: T, frame: [24, 73, 16], brow: 1, open: 4, thick: 4, beard: 0, wear: scaled(G, R), hat: cone(G, R), over: whip }),
  hanKingX: xiong({ skin: J, frame: [21, 76, 12], brow: -0.4, open: 4, beard: 4, ...grey, wear: felted(L, W), hat: eagle(L, Y), over: axe }),
  zuoxianKing: xiong({ skin: T, frame: [22, 77, 12], brow: 1.4, open: 4, mouth: 'smile', beard: 5, lip: 6, under: bow, wear: both(scaled(G, B), pelts), hat: eagle(B, INK.sea) }),
  hunyeKing: xiong({ skin: T, frame: [23, 76, 13], brow: -0.8, open: 4, beard: 4, lip: 6, wear: felted(R, G), hat: eagle(X, V) }),
  yanzhiWoman: person({ skin: T, frame: [20, 72, 11], brow: -1.2, open: 4, mouth: 'shout', nose: 10, lash: true, wear: felted(X, R), hat: both(loose(G), (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 23, 56, 2.6, 5), INK.sea, { tone: 1 }); }), over: both(flower, tears) }),
  jinmidi: person({ skin: T, frame: [20, 74, 11], brow: 0.6, open: 5, thick: 3, mouth: 'calm', nose: 13, wear: hemp(C), hat: loose(L), over: horseFace }),
  // 이야기 속의 사람들
  weiShaoer: person({ skin: F, frame: [19, 72, 9], brow: -0.6, open: 5, mouth: 'smile', nose: 10, lash: true, wear: deep(V, C), hat: coiffure(R, G) }),
  hanwudi: person({ skin: F, frame: [21, 75, 12], brow: 1.4, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 7, lip: 6, wear: both(deep(B, R), hook), hat: kingCrown(B, R) }),
  zhouba: person({ skin: T, frame: [19, 76, 8], brow: 1.8, open: 3, thick: 2, mouth: 'frown', nose: 14, chin: 6, lip: 5, wear: deep(N, R), hat: tall(B), over: slips }),
  jiAn: person({ skin: J, frame: [20, 78, 9], brow: 1.6, open: 4, thick: 4, mouth: 'shout', nose: 14, chin: 11, lip: 7, ...grey, wear: deep(K, W), hat: both(tall(B), wrinkles) }),
  huozhongru: person({ skin: T, frame: [19, 76, 9], brow: -1.4, open: 5, thick: 2, mouth: 'calm', nose: 12, chin: 9, lip: 5, ...white, wear: hemp(C), hat: both(cap(B, L), wrinkles), over: tears }),
  huoguang: person({ skin: F, frame: [18, 69, 10], brow: -0.4, open: 7, thick: 1, mouth: 'smile', nose: 8, wear: deep(A, C), hat: band(A), over: scroll }),
  hungrySoldier: person({ skin: U, frame: [17, 76, 6], brow: -1, open: 5, thick: 3, mouth: 'frown', nose: 12, beard: 0, lip: 3, wear: patched(R), hat: messy, over: emptyBowl }),
  renan: person({ skin: F, frame: [20, 74, 11], brow: 0.8, open: 4, thick: 3, mouth: 'smile', nose: 12, chin: 4, lip: 4, wear: deep(L, C), hat: folded(L), over: letter }),
  tombMason: person({ skin: J, frame: [23, 75, 14], brow: -0.2, open: 3, thick: 4, mouth: 'smile', nose: 13, beard: 5, lip: 6, ...grey, wear: hemp(K), hat: both(band(C), wrinkles), over: chisel }),
};
