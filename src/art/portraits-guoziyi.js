import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, whip } from './portraits-belisarius.js';
import { bow, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person } from './portraits-goryeo.js';
import { axe, band, coiffure, deep, halberd, hemp } from './portraits-guanyiwu.js';
import { blade, cup, map, slips } from './portraits-hanxin.js';
import { cone, felted, iron, loose, pelts } from './portraits-huoqubing.js';
import { abacus, banded, pouch } from './portraits-qijiguang.js';
import { book, coif, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { brush } from './portraits-wanggeon.js';
import { braids } from './portraits-mongol.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { bamboo, bun, coatY, flag, letter, messy, patched, quilted, staff, tears } from './portraits-zhuyuanzhang.js';

// 곽자의 편의 인물. 곽자의의 큰 키와 빼어난 모습은 『구당서』를, 노기의 푸른 얼굴은 『자치통감』을 따랐다. 둥근 거울 쇠를 단 갑옷(명광개)과 복두는 당나라의 흙인형에서,
// 붉은 천을 높이 감은 모자와 두 눈만 드러낸 사슬 갑옷은 토번을 적은 『통전』에서, 앞이 뾰족하게 솟은 관은 회흘의 벽화에서 떠올렸다. 나머지는 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver, P = INK.huanchu;
const M = INK.tang, X = INK.dayan, Z = INK.huihe, O = INK.tubo, Q = INK.turk;
const grey = { hair: I }, white = { hair: E };
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);

// ---- 머리에 쓴 것

const black = (trim = null, cloth = B) => (p) => putou(p, cloth, trim);
const wing = (metal = S, plume = R, trim = G) => (p) => wingHelm(p, metal, plume, trim);
const strap = (metal = I, plume = X) => (p) => strapHelm(p, metal, plume);
// 이마에 털을 두르고 매의 깃 둘을 세운 연나라의 투구
const horned = (metal = I, fur = H, plume = X) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 17, 20], [48 + side * 21, 4], [48 + side * 30, -5], [48 + side * 32, 5], [48 + side * 27, 20]]), C, { tone: side < 0 ? 0.9 : 0.4, detail: (x, y) => (y < 1 ? -3 : Math.floor(x * side + y * 1.4) % 6 === 0 ? -1.2 : 0.2) }).paint(curve([[48 + side * 20, 30], [48 + side * 30, 34], [48 + side * 32, 60], [48 + side * 24, 64], [48 + side * 21, 46]]), fur, { tone: side < 0 ? 0.4 : 0, detail: pelt });
  p.paint(curve([[24, 32], [25, 17], [35, 7], [48, 4], [61, 7], [71, 17], [72, 32], [48, 26]]), metal, { tone: 0.8, detail: (x) => (Math.floor(Math.abs(x - 48)) % 11 === 10 ? -1.3 : 0.2) }).paint(curve([[48, 5], [42, -2], [48, -6], [54, -2]]), plume, { tone: 1, detail: strands });
  p.paint(curve([[21, 36], [23, 26], [36, 21], [60, 21], [73, 26], [75, 36], [48, 31]]), fur, { tone: 0.7, detail: pelt }).paint(ellipse(48, 17, 4, 5), G, { tone: 1.2 });
};
// 앞이 복숭아 꼭지처럼 솟은 회흘 귀인의 관과 길게 땋은 머리
const peach = (metal = G, gem = R, tie = Z) => (p) => {
  hairline(p, 34); braids(p, tie);
  p.paint(curve([[25, 31], [27, 17], [36, 7], [44, 2], [49, -6], [55, 3], [62, 8], [69, 17], [71, 31], [48, 25]]), metal, { tone: 0.9, detail: (x, y) => (Math.floor(Math.abs(x - 48) + y * 0.8) % 9 === 0 ? -1.2 : 0.2) });
  p.paint(limb(25, 31, 2.8, 71, 31, 2.8), tie, { tone: 0.8 }).paint(curve([[48, 6], [54, 15], [48, 24], [42, 15]]), gem, { tone: 1.2 }); for (const x of [33, 63]) p.paint(ellipse(x, 20, 2.6, 2.6), W, { tone: 1 });
  for (const side of [-1, 1]) p.paint(limb(48 + side * 24, 33, 1.4, 48 + side * 27, 72, 1.4), R, { tone: 0.7 });
};
// 털을 두른 회흘의 모전 모자
export const furred = (cloth = Z, fur = H, knob = R) => (p) => {
  hairline(p, 34); braids(p, knob);
  p.paint(curve([[27, 28], [30, 12], [40, 2], [48, -2], [56, 2], [66, 12], [69, 28], [48, 22]]), cloth, { tone: 0.8, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 8 ? -1.2 : 0.1) }).paint(ellipse(48, -2, 3.6, 3.2), knob, { tone: 1.2 });
  p.paint(curve([[19, 37], [21, 25], [35, 19], [61, 19], [75, 25], [77, 37], [48, 31]]), fur, { tone: 0.8, detail: pelt });
};
// 붉은 비단을 여러 번 감아 높이 올린 토번의 모자(조하모)
const coiled = (cloth = O, gem = G) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) { p.paint(limb(48 + side * 24, 36, 4, 48 + side * 29, 66, 3.2), INK.hair, { tone: 0.4, detail: strands }).paint(ellipse(48 + side * 29, 68, 3.4, 3.4), A, { tone: 1.2 }); }
  for (const [y, w, t] of [[1, 17, 1], [8, 20, 0.6], [16, 23, 0.9], [25, 25, 0.5]]) p.paint(curve([[48 - w, y + 5], [48 - w - 2, y], [48 - w + 4, y - 5], [48 + w - 4, y - 7], [48 + w + 2, y - 2], [48 + w, y + 4], [48, y + 5]]), cloth, { tone: t, detail: (x, v) => (Math.floor(x * 0.5 + v) % 7 === 0 ? -1 : 0.2) });
  p.paint(curve([[62, 0], [76, -5], [80, 6], [70, 10]]), cloth, { tone: 0.9 }).paint(ellipse(48, 18, 4, 4.4), gem, { tone: 1.2 });
};
// 사슬 두건. 두 눈만 드러난다
const eyesOnly = (plume = O) => (p) => {
  coif(p, I);
  p.paint(curve([[27, 47], [48, 52], [69, 47], [73, 62], [66, 78], [48, 84], [30, 78], [23, 62]]), I, { tone: 0.5, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -1.2 : 0.4) });
  p.paint(curve([[24, 32], [27, 16], [38, 6], [48, 1], [58, 6], [69, 16], [72, 32], [48, 27]]), S, { tone: 0.7, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.3 : 0.2) }).paint(limb(24, 31, 2.6, 72, 31, 2.6), G, { tone: 1 }).paint(curve([[48, 2], [42, -3], [47, -6], [55, -5], [70, -4], [62, 1]]), plume, { tone: 1, detail: strands });
};
// 하늘 사람의 높은 쪽머리와 별 비녀
const starry = (p) => { coiffure(N, Y)(p); for (const [x, y] of [[34, 4], [62, 4], [48, -4], [27, 16], [69, 16]]) p.paint(ellipse(x, y, 1.4, 4), W, { tone: 1.5 }).paint(ellipse(x, y, 4, 1.4), W, { tone: 1.5 }); };

// ---- 옷과 손에 든 것

const helmetInHand = (p) => { p.paint(ellipse(80, 86, 14, 13), S, { clip: (x, y) => y < 92, tone: 0.9, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0.2) }).paint(limb(66, 92, 2.4, 94, 92, 2.4), G, { tone: 1 }).paint(curve([[80, 74], [74, 66], [80, 60], [87, 66]]), W, { tone: 1, detail: strands }); };
const broadBlade = (p) => p.paint(limb(84, 52, 2.2, 79, 104, 2.4), L, { tone: 0.7 }).paint(shape([[79, 54], [78, 4], [85, -8], [93, 4], [92, 54]], { round: 0.1 }), S, { tone: 1.1, detail: (x) => (Math.floor(x) === 85 ? -1.4 : 0.2) }).paint(limb(75, 55, 2.6, 95, 55, 2.6), G, { tone: 1 });
export const poem = (p) => { p.paint(shape([[68, 66], [92, 62], [95, 94], [71, 98]], { round: 0.05 }), C, { tone: 1 }); for (let i = 0; i < 4; i += 1) p.line(B, 1, 74 + i * 5, 69 - i * 0.6, 76 + i * 5, 90 - i * 0.6, 1.3); };
const robeScarf = (ink) => (p) => p.paint(curve([[24, 77], [34, 71], [48, 80], [62, 71], [72, 77], [60, 87], [48, 91], [36, 87]]), ink, { tone: 0.8, detail: strands });
export const coins = (p) => { for (const [x, y] of [[74, 90], [84, 94], [82, 82], [92, 86]]) p.paint(ellipse(x, y, 5.4, 5.4), G, { tone: 1 }).paint(shape([[x - 1.6, y - 1.6], [x + 1.6, y - 1.6], [x + 1.6, y + 1.6], [x - 1.6, y + 1.6]], { round: 0 }), B, { tone: 0.4 }); };
const headTied = (p) => p.paint(limb(28, 30, 2.4, 68, 28, 2.4), C, { tone: 1 });

// ---- 묶음

const tang = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: mirror(S, G), hat: wing(), ...more });
const lord = (more) => person({ skin: F, frame: [20, 75, 10], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: round(P), hat: black(), ...more });
const yan = (more) => person({ skin: T, frame: [23, 74, 14], brow: 1.5, open: 4, thick: 4, mouth: 'frown', nose: 13, chin: 4, lip: 4, wear: mirror(I, X), hat: horned(), ...more });
const huihe = (more) => person({ skin: T, frame: [23, 74, 14], brow: 1.1, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: null, beard: 1, lip: 4, wear: felted(Z, R), hat: furred(), ...more });
const tubo = (more) => person({ skin: U, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: null, beard: 0, lip: 4, wear: scaled(L, O), hat: coiled(), ...more });

export const GUOZIYI = {
  // 흰 수염과 처진 눈웃음, 검은 복두, 자줏빛 전포를 걸친 명광개, 벗어 든 투구
  guoziyi: person({
    skin: T, frame: [22, 77, 12], brow: -0.5, open: 4, thick: 4, mouth: 'smile', nose: 14, chin: 13, lip: 8, ...white,
    wear(p, team) { mirror(S, G)(p, team); p.paint(curve([[2, 104], [6, 86], [22, 74], [32, 74], [22, 90], [20, 104]]), P, { tone: 0.8, detail: strands }).paint(curve([[94, 104], [90, 86], [74, 74], [64, 74], [74, 90], [76, 104]]), P, { tone: 0.4, detail: strands }); },
    hat(p, team, skin) { putou(p, B, G); wrinkles(p, team, skin); }, over: helmetInHand,
  }),
  puguhuaien: tang({ skin: J, frame: [25, 75, 17], brow: 2.2, thick: 5, mouth: 'frown', chin: null, beard: 6, lip: 5, wear: mirror(I, R), hat: both(wing(I, B), braids), over: both(scarred(60, 50), pole) }),
  liguangbi: tang({ skin: F, frame: [20, 76, 10], brow: 1.8, open: 3, mouth: 'frown', nose: 14, chin: 6, wear: mirror(S, A), hat: wing(S, A), over: whip }),
  hunshizhi: tang({ skin: U, frame: [24, 75, 15], brow: 1, chin: null, beard: 5, ...grey, wear: both(scaled(I, H), pelts), hat: both(iron(I, H), wrinkles), over: spear }),
  hunzhen: tang({ skin: T, frame: [20, 72, 11], brow: 1.2, open: 6, mouth: 'smile', chin: null, lip: null, wear: mirror(S, R), hat: both(band(R), braids), under: bow, over: arrow }),
  gaojun: tang({ frame: [21, 74, 12], brow: 0.8, chin: 3, wear: mirror(I, L), hat: iron(I, L), over: spear }),
  gongsunqiongyan: tang({ skin: J, frame: [20, 76, 11], brow: 1.4, open: 3, chin: 5, wear: mirror(L, G), hat: wing(L, W), over: blade }),
  chenhuiguang: tang({ skin: U, frame: [24, 74, 15], brow: 1.6, chin: null, beard: 3, wear: mirror(I, V), hat: wing(I, V), over: halberd }),
  guoxi: tang({ skin: T, frame: [22, 75, 12], brow: 0.8, open: 5, mouth: 'calm', nose: 14, chin: null, lip: 5, wear: mirror(S, P), hat: iron(S, P), over: sword }),
  zhangyongji: tang({ skin: J, frame: [23, 74, 14], brow: 2, open: 5, mouth: 'shout', chin: 3, wear: mirror(G, R), hat: iron(G, R), over: axe }),
  wangzhongsheng: tang({ skin: T, frame: [21, 74, 12], brow: 0.4, open: 3, mouth: 'smile', chin: 2, wear: scaled(L, M), hat: banded(M), under: bow, over: arrow }),
  liruoyou: lord({ frame: [19, 76, 9], brow: 1.4, open: 4, mouth: 'frown', chin: 7, wear: round(R), hat: black(G), over: book }),
  zhaofu: tang({ skin: F, frame: [20, 74, 10], brow: 0.4, open: 5, chin: 3, lip: 3, wear: round(V), hat: black(), over: sword }),
  hanmin: lord({ skin: T, frame: [22, 74, 13], brow: 0.8, open: 5, thick: 3, mouth: 'smile', chin: 4, wear: round(L), hat: black(), over: (p) => p.paint(limb(84, 44, 2, 80, 104, 2), L, { tone: 0.6 }).paint(curve([[77, 44], [75, 28], [84, 10], [93, 28], [90, 45]]), INK.dawn, { tone: 1.6 }) }),
  lisiye: tang({ skin: U, frame: [26, 76, 18], brow: 2, open: 4, thick: 5, mouth: 'shout', chin: null, beard: 4, wear(p, team, skin) { p.paint(curve([[2, 104], [8, 86], [28, 74], [68, 74], [88, 86], [94, 104]]), INK.umber, { tone: 0.6 }).line(INK.umber, 1, 48, 82, 48, 104, 1.6).line(INK.umber, 1, 28, 92, 44, 96, 1.4).line(INK.umber, 1, 68, 92, 52, 96, 1.4); robeScarf(R)(p, team, skin); }, hat: banded(R), over: broadBlade }),
  wangsili: tang({ skin: F, frame: [22, 76, 12], brow: 1, open: 4, chin: null, beard: 4, lip: 5, wear: mirror(S, N), hat: strap(S, N), over: spear }),
  wangnande: tang({ skin: T, frame: [22, 73, 14], brow: 2.2, open: 5, thick: 4, mouth: 'shout', chin: null, beard: 1, wear: mirror(I, J), hat: both(iron(I, J), headTied), over: both(scarred(56, 26), arrow) }),
  malinT: tang({ skin: T, frame: [23, 75, 14], brow: 1.8, chin: 5, wear: mirror(S, Y), hat: wing(S, Y), over: halberd }),
  baiyuanguang: tang({ skin: T, frame: [22, 74, 13], brow: 0.8, open: 3, nose: 14, chin: null, beard: 2, wear: coatY(Q, Y, H), hat: iron(S, W), over: spear }),
  lihuaiguang: tang({ skin: J, frame: [24, 75, 16], brow: 2.4, open: 4, thick: 5, mouth: 'frown', chin: 4, wear: mirror(B, G), hat: wing(B, R), over: sword }),
  liguochen: tang({ skin: T, frame: [21, 74, 11], brow: 1, open: 4, nose: 15, chin: null, beard: 1, wear: mirror(L, A), hat: iron(L, A), over: pole }),
  weichuyu: tang({ skin: U, frame: [22, 74, 13], brow: 1.4, chin: 3, wear: mirror(I, C), hat: wing(I, C), over: blade }),
  gaoshengTang: tang({ skin: F, frame: [21, 76, 11], brow: 0.6, open: 5, chin: 6, wear: mirror(S, J), hat: iron(S, J), over: spear }),
  zhuyuancong: tang({ skin: T, frame: [21, 73, 12], brow: 1, open: 3, chin: 2, wear: scaled(I, V), hat: iron(I, V), under: bow, over: arrow }),
  shuofangHealer: person({ skin: T, frame: [21, 74, 12], brow: -0.8, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 8, lip: 5, ...grey, wear: round(V), hat: both(folded(C), wrinkles), over: pouch }),
  ordosGuide: person({ skin: U, frame: [22, 74, 13], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 4, lip: 4, wear: coatY(D, R, H), hat: loose(R), over: staff }),
  hebeiRebel: person({ skin: J, frame: [23, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: 5, lip: 4, wear: patched(D), hat: band(D), over: spear }),
  wallShooter: tang({ skin: U, frame: [20, 73, 11], brow: 1.4, open: 3, chin: null, lip: 3, wear: quilted(M), hat: banded(B), under: bow, over: arrow }),
  // 안녹산과 안경서, 사사명의 군대
  gaoxiuyan: yan({ frame: [23, 76, 13], brow: 1, chin: 7, ...grey, wear: mirror(I, L), hat: both(iron(I, X), wrinkles), over: spear }),
  zhouwanqing: yan({ skin: J, brow: 1.8, open: 5, mouth: 'smile', chin: null, lip: 3, over: axe }),
  xuezhongyi: yan({ skin: F, frame: [21, 75, 12], brow: 1.4, chin: 4, wear: mirror(S, X), hat: strap(S, X), over: blade }),
  // 마른 몸에 성긴 수염, 튀어나온 눈과 들린 어깨
  shisiming: yan({ skin: T, frame: [18, 76, 8], brow: 1.8, open: 7, thick: 3, mouth: 'smile', nose: 15, chin: 3, lip: 6, wear: both(mirror(B, G), pelts), hat: horned(B, H, R), over: scimitar }),
  caixide: yan({ skin: T, frame: [24, 75, 15], brow: 1.4, open: 4, mouth: 'calm', chin: null, beard: 4, wear: mirror(I, G), hat: wing(I, X), over: halberd }),
  lilijie: yan({ skin: J, frame: [24, 73, 16], brow: 2.4, open: 5, mouth: 'shout', chin: null, beard: 2, hat: horned(I, L), over: pole }),
  guoxianqiu: yan({ skin: F, frame: [22, 74, 14], brow: -0.6, open: 5, thick: 2, mouth: 'calm', chin: 6, wear: round(X), hat: black(X) }),
  niutingjie: yan({ skin: U, frame: [26, 74, 18], brow: 1.6, thick: 5, chin: null, beard: 7, hat: horned(L, H), over: axe }),
  yinziqi: yan({ skin: F, frame: [21, 75, 11], brow: 2, open: 4, chin: 5, wear: mirror(S, R), hat: strap(B, R), over: spear }),
  cuiqianyou: yan({ skin: T, frame: [20, 76, 10], brow: 1.2, open: 3, mouth: 'smile', nose: 14, chin: 6, wear: mirror(I, X), hat: iron(B, X), over: map }),
  anshouzhong: yan({ skin: J, frame: [23, 75, 14], brow: 1.8, open: 4, mouth: 'smile', chin: null, beard: 5, lip: 6, wear: mirror(B, R), hat: horned(S, B, R), over: whip }),
  liguiren: yan({ skin: T, frame: [25, 74, 16], brow: 2.2, thick: 5, mouth: 'shout', chin: null, beard: 3, wear: scaled(I, X), hat: wing(B, X), over: pole }),
  tianqianzhen: yan({ skin: F, frame: [20, 73, 11], brow: 1.6, open: 5, chin: null, lip: null, wear: mirror(S, X), hat: iron(S, X), over: sword }),
  zhangtongru: yan({ skin: F, frame: [21, 76, 11], brow: 0.8, open: 3, mouth: 'calm', chin: 9, wear: mirror(G, X), hat: black(G, X), over: scroll }),
  yanzhuangTang: yan({ skin: F, frame: [18, 75, 8], brow: 0.8, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 7, wear: round(N), hat: black(X), over: slips }),
  antaiqing: yan({ skin: U, frame: [24, 75, 15], brow: 1.2, chin: null, beard: 3, wear: scaled(I, N), hat: iron(I, N), over: halberd }),
  anqingxu: yan({ skin: F, frame: [25, 73, 17], brow: -1, open: 5, thick: 2, mouth: 'calm', nose: 13, chin: 2, wear: mirror(G, R), hat: both(iron(G, R), coronetY) }),
  anqinghe: yan({ skin: F, frame: [23, 72, 14], brow: 0.6, open: 5, chin: null, lip: 2, wear: mirror(S, G), hat: iron(S, Y), over: blade }),
  tianchengsi: yan({ skin: J, frame: [22, 76, 12], brow: 1, open: 3, mouth: 'smile', nose: 14, chin: 6, lip: 6, wear: mirror(I, J), hat: strap(I, J), over: sword }),
  xuesong: yan({ skin: F, frame: [21, 74, 12], brow: 1.2, open: 4, mouth: 'calm', chin: 3, wear: mirror(S, C), hat: wing(S, W), under: bow }),
  zhouzhi: yan({ skin: T, frame: [22, 75, 13], brow: 1.6, open: 3, chin: 5, wear: mirror(B, X), hat: iron(B, H), over: blade }),
  // 회흘
  yehu: huihe({ skin: T, frame: [22, 73, 12], brow: 1, open: 5, mouth: 'smile', beard: null, lip: 3, wear: both(scaled(G, Z), pelts), hat: peach(), over: sword }),
  gelouzhi: huihe({ skin: U, brow: 1.4, beard: 3, under: bow, over: arrow }),
  guchuo: huihe({ skin: F, frame: [21, 73, 12], brow: 1.6, open: 4, beard: null, lip: 4, hat: furred(N, H, G), under: bow, over: whip }),
  yaogeluo: huihe({ skin: J, frame: [25, 75, 16], brow: 0.6, open: 5, mouth: 'smile', beard: 5, lip: 6, wear: felted(Z, G), hat: peach(S, A, R), over: cup }),
  // 토번
  shangjiexizan: tubo({ skin: T, frame: [21, 76, 11], brow: 1, open: 3, mouth: 'calm', beard: null, chin: 6, wear: deep(O, G), hat: coiled(O, A), over: scroll }),
  mazhongying: tubo({ frame: [24, 75, 15], brow: 1.8, mouth: 'smile', beard: 3, wear: both(scaled(S, O), pelts), hat: coiled(R, G), over: spear }),
  tuboCommander: tubo({ skin: U, brow: 2, wear: scaled(I, O), hat: eyesOnly(), over: pole }),
  tuboRearguard: tubo({ skin: J, frame: [22, 74, 13], brow: 1.2, open: 5, beard: 1, wear: scaled(L, D), hat: coiled(J, W), over: blade }),
  // 동라
  ashinacongli: person({ skin: T, frame: [22, 75, 13], brow: 1.4, open: 3, thick: 3, mouth: 'smile', nose: 14, chin: null, beard: 2, lip: 5, wear: felted(Q, G), hat: loose(Q), under: bow, over: whip }),
  tuoluoChief: person({ skin: J, frame: [25, 74, 17], brow: 1.8, open: 4, thick: 5, mouth: 'frown', nose: 12, chin: null, beard: 6, lip: 4, wear: both(felted(Q, L), pelts), hat: cone(Q, Y), over: axe }),
  // 이야기 속의 사람들
  libai: lord({ skin: F, frame: [19, 75, 9], brow: 0, open: 5, mouth: 'smile', nose: 14, chin: 8, lip: 5, wear: deep(W, A), hat: folded(W), over: both(poem, cup) }),
  weaver: person({ skin: F, frame: [19, 73, 9], brow: 0, open: 5, mouth: 'smile', nose: 11, lash: true, wear: deep(A, Y), hat: starry }),
  suzong: lord({ skin: F, frame: [20, 76, 10], brow: -0.8, open: 4, mouth: 'calm', chin: 7, ...grey, wear: round(Y), hat: both(black(G), wrinkles) }),
  daizong: lord({ skin: F, frame: [22, 74, 13], brow: 0, open: 5, mouth: 'smile', chin: 5, wear: round(R), hat: black(G) }),
  xijingElder: person({ skin: U, frame: [20, 77, 9], brow: -1.2, open: 3, thick: 4, mouth: 'smile', nose: 13, chin: 12, lip: 7, ...white, wear: hemp(K), hat: both(folded(K), wrinkles), over: both(staff, tears) }),
  gzSoldier: tang({ skin: J, frame: [22, 73, 13], brow: -0.8, open: 5, mouth: 'shout', chin: null, lip: 3, wear: quilted(M), hat: iron(I, M), over: both(tears, flag(M)) }),
  yuchaoen: lord({ skin: F, frame: [22, 73, 14], brow: 0.8, open: 3, thick: 2, mouth: 'smile', nose: 12, chin: null, lip: null, wear: round(R), hat: black(Y), over: letter }),
  wangyuanzhen: tang({ skin: J, frame: [23, 74, 14], brow: 2, open: 5, mouth: 'smile', chin: null, beard: 1, wear: mirror(I, B), hat: banded(B), over: blade }),
  wangxianzhong: tang({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 3, mouth: 'frown', chin: 4, wear: mirror(S, B), hat: wing(S, B), under: bow }),
  wangyanchang: lord({ skin: T, frame: [20, 75, 10], brow: 0, open: 5, chin: 6, wear: round(V), hat: black(), over: brush }),
  changsunquanxu: tang({ skin: T, frame: [23, 74, 14], brow: 1.4, open: 5, mouth: 'smile', chin: 4, wear: mirror(G, M), hat: iron(G, M), over: (p) => p.paint(limb(84, 44, 2.2, 80, 104, 2.4), L, { tone: 0.6 }).paint(curve([[76, 44], [73, 26], [83, 6], [94, 26], [91, 45]]), INK.dawn, { tone: 1.7 }) }),
  puguMother: person({ skin: J, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'frown', nose: 13, lash: true, ...white, wear: coatY(L, R, H), hat: both(bun({ cloth: R, pin: G }), wrinkles), over: blade }),
  libaozhen: lord({ skin: T, frame: [21, 74, 11], brow: 0.8, open: 5, nose: 14, chin: 4, wear: round(A), hat: black(), over: map }),
  duanxiushi: lord({ skin: T, frame: [21, 76, 11], brow: 1.4, open: 4, thick: 3, mouth: 'calm', chin: 8, wear: round(K), hat: black() }),
  guoai: lord({ skin: F, frame: [20, 71, 12], brow: 1, open: 6, mouth: 'frown', nose: 11, chin: null, lip: null, wear: round(A), hat: black(R) }),
  shengping: person({ skin: F, frame: [20, 71, 11], brow: 0.8, open: 6, thick: 1, mouth: 'calm', nose: 10, lash: true, wear: deep(R, Y), hat: coiffure(R, Y) }),
  wangfuren: person({ skin: F, frame: [21, 74, 12], brow: -0.6, open: 4, mouth: 'smile', nose: 11, lash: true, ...grey, wear: deep(P, G), hat: both(coiffure(P, G), wrinkles) }),
  zhangtan: tang({ skin: T, frame: [21, 76, 11], brow: 1.6, open: 5, mouth: 'frown', chin: 6, wear: mirror(I, C), hat: black(), over: letter }),
  luqi: lord({ skin: INK.far, frame: [23, 72, 9], brow: 1.4, open: 6, thick: 3, mouth: 'smile', nose: 15, chin: 3, lip: 2, wear: round(J), hat: black() }),
  guoxin: tang({ skin: U, frame: [21, 76, 11], brow: 0.4, open: 4, chin: 9, ...white, wear: patched(L), hat: both(iron(I, null), wrinkles), over: coins }),
};
function coronetY(p) { p.paint(limb(26, 32, 2.6, 70, 32, 2.6), Y, { tone: 1.1 }).paint(ellipse(48, 24, 4.6, 5.4), Y, { tone: 1.2 }).paint(ellipse(48, 24, 2.2, 2.8), R, { tone: 1.2 }); }
