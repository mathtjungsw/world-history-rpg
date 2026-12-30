import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, purse, whip } from './portraits-belisarius.js';
import { bow, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person } from './portraits-goryeo.js';
import { axe, halberd, hemp } from './portraits-guanyiwu.js';
import { cup } from './portraits-hanxin.js';
import { antler, chisel, cone, felted, horseFace, iron, loose, pelts } from './portraits-huoqubing.js';
import { dome, herbs, longSword, reins } from './portraits-liuyu.js';
import { banded } from './portraits-qijiguang.js';
import { scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, wingHelm } from './portraits-tang.js';
import { hammer } from './portraits-timur.js';
import { brush } from './portraits-wanggeon.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { coatY, flag, patched, staff, torch } from './portraits-zhuyuanzhang.js';

// 퀼 테긴 편의 인물. 비석 터에서 나온 돌머리는 이마에 새를 새긴 관을 썼고, 눈꼬리가 길고 콧수염이 없다. 그 관과 얼굴만 유물을 따랐다.
// 여러 갈래로 땋아 등 뒤로 늘인 머리와 두 깃을 젖힌 겉옷은 초원의 돌사람에서 떠올렸다. 나머지 얼굴과 모자의 모양은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, J = INK.skin, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver, HR = INK.hair;
const Q = INK.turk, M = INK.tang, KG = INK.kyrgyz, TG = INK.turgesh, KL = INK.karluk, O = INK.oguz, Z = INK.azfolk;
const grey = { hair: I }, white = { hair: E }, red = { hair: INK.ginger };
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);
const mod = (x, n) => ((Math.floor(x) % n) + n) % n;

// ---- 머리에 쓴 것

// 귀 뒤로 늘인 여러 갈래의 땋은 머리. 돌궐 사람은 모두 이 머리를 한다
const plaits = (hair = HR, tie = G) => (p) => {
  hairline(p, 34, hair);
  for (const side of [-1, 1]) for (const [d, end] of [[0, 96], [7, 88]]) {
    p.paint(limb(48 + side * (23 + d * 0.5), 36, 3.4, 48 + side * (27 + d), end, 3), hair, { tone: side < 0 ? 0.5 : 0.1, detail: (x, y) => (mod(y + Math.abs(x - 48) * 0.8, 6) < 2 ? -1.2 : 0.4) }).paint(limb(48 + side * (24.5 + d), end - 1, 1.8, 48 + side * (29.5 + d), end - 1, 1.8), tie, { tone: 1.1 });
  }
};
const domed = (p, cloth, detail) => p.paint(curve([[24, 32], [26, 16], [36, 6], [48, 3], [60, 6], [70, 16], [72, 32], [48, 26]]), cloth, { tone: 0.8, detail });
// 털 챙을 접어 올린 둥근 모자
export const furHat = (cloth = Q, fur = H, knob = G, hair = HR, tie = G) => (p) => {
  plaits(hair, tie)(p); domed(p, cloth, (x) => (mod(Math.abs(x - 48), 9) === 8 ? -1.2 : 0.1));
  p.paint(ellipse(48, 2, 3.6, 3.4), knob, { tone: 1.2 }).paint(curve([[20, 37], [22, 26], [35, 20], [61, 20], [74, 26], [76, 37], [48, 31]]), fur, { tone: 0.8, detail: pelt });
};
// 네 조각을 이어 붙인 투구와 사슬 드림
const pieced = (metal = S, trim = G, plume = Q, hair = HR) => (p) => {
  plaits(hair, trim)(p);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 30], [48 + side * 27, 34], [48 + side * 28, 58], [48 + side * 21, 60]]), I, { tone: side < 0 ? 0.6 : 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -1.2 : 0.4) });
  domed(p, metal, (x) => (mod(Math.abs(x - 48), 12) === 11 ? -1.4 : 0.2));
  p.paint(limb(24, 31, 2.8, 72, 31, 2.8), trim, { tone: 0.9 }).paint(limb(48, 4, 2.2, 48, 30, 2.2), trim, { tone: 1.1 }).paint(curve([[46, 4], [40, -4], [48, -8], [58, -5], [70, -6], [60, 2], [51, 5]]), plume, { tone: 1, detail: strands });
};
// 새 한 마리를 앞에 세운 관. 퀼 테긴의 돌머리에서 떠올렸다
const birdCrown = (metal = G, tie = Q) => (p) => {
  plaits(HR, tie)(p);
  p.paint(curve([[25, 32], [24, 17], [30, 9], [36, 16], [41, 5], [48, 12], [55, 5], [60, 16], [66, 9], [72, 17], [71, 32], [48, 26]]), metal, { tone: 0.8, detail: (x, y) => (mod(Math.abs(x - 48) + y, 8) === 0 ? -1.1 : 0.2) });
  p.paint(curve([[48, 22], [41, 14], [33, 13], [27, 17], [35, 20], [41, 26], [48, 29], [55, 26], [61, 20], [69, 17], [63, 13], [55, 14]]), W, { tone: 1, detail: (x, y) => (mod(Math.abs(x - 48) * 0.7 + y, 4) === 0 ? -1 : 0.3) });
  p.paint(ellipse(48, 13, 4.4, 5), W, { tone: 1.3 }).paint(shape([[46, 14], [50, 14], [48, 19]], { round: 0.1 }), G, { tone: 1.3 }).dot(B, 0, 45, 11, 2, 2).dot(B, 0, 50, 11, 2, 2);
  p.paint(limb(25, 31, 2.4, 71, 31, 2.4), tie, { tone: 1 });
};
// 앞을 높이 세우고 테를 두른 카간의 관
const khaganCrown = (metal = G, gem = R, hair = HR) => (p) => {
  plaits(hair, metal)(p);
  p.paint(curve([[25, 32], [25, 16], [34, 12], [40, 0], [48, -8], [56, 0], [62, 12], [71, 16], [71, 32], [48, 26]]), metal, { tone: 0.9, detail: (x, y) => (mod(x + y * 0.8, 9) === 0 ? -1.2 : 0.2) }).paint(limb(25, 31, 3, 71, 31, 3), Q, { tone: 0.8 });
  p.paint(curve([[48, 0], [53, 9], [48, 18], [43, 9]]), gem, { tone: 1.2 }); for (const x of [33, 63]) p.paint(ellipse(x, 22, 2.6, 2.6), W, { tone: 1.1 });
};
// 세 봉우리로 솟은 카툰의 머리쓰개와 볼 옆으로 늘인 구슬
const katun = (cloth = Q, metal = G, hair = HR) => (p) => {
  plaits(hair, metal)(p);
  p.paint(curve([[23, 34], [21, 12], [28, -2], [35, 10], [41, 2], [48, -10], [55, 2], [61, 10], [68, -2], [75, 12], [73, 34], [48, 26]]), cloth, { tone: 0.7, detail: strands }).paint(limb(23, 31, 3, 73, 31, 3), metal, { tone: 1 });
  for (const [x, y] of [[28, 6], [48, 0], [68, 6]]) p.paint(ellipse(x, y, 3, 3.6), metal, { tone: 1.3 });
  for (const side of [-1, 1]) for (let k = 0; k < 5; k += 1) p.paint(ellipse(48 + side * 25, 38 + k * 6, 2, 2.2), k % 2 ? W : R, { tone: 1 });
};
// 은판을 단 키르기스의 흰 고깔
const whiteCone = (metal = null) => (p) => { plaits(INK.ginger, E)(p); cone(W, KG, H, INK.ginger)(p); if (metal) p.paint(shape([[48, 4], [54, 11], [48, 18], [42, 11]], { round: 0.1 }), metal, { tone: 1.4 }); };
// 앞이 갈라진 튀르기시의 모자
const split = (cloth = TG, trim = L) => (p) => {
  plaits(HR, trim)(p);
  p.paint(curve([[24, 32], [22, 14], [32, 1], [42, 5], [48, 15], [54, 5], [64, 1], [74, 14], [72, 32], [48, 26]]), cloth, { tone: 0.8, detail: strands }).paint(limb(24, 31, 3.2, 72, 31, 3.2), trim, { tone: 0.8, detail: pelt }).paint(ellipse(48, 24, 3.4, 3.4), G, { tone: 1.3 });
};
// 이마띠에 깃을 꽂은 카를룩의 머리
const feathered = (cloth = KL, count = 3) => (p) => {
  plaits(HR, cloth)(p); domed(p, HR, strands);
  for (let k = 0; k < count; k += 1) p.paint(ellipse(66 - k * 9, 6 - k * 4, 4, 14, 28 - k * 14), C, { tone: 0.9 - k * 0.2, detail: (x, y) => (mod(x + y, 5) === 0 ? -1.2 : 0.3) });
  p.paint(limb(24, 29, 3.6, 72, 29, 3.6), cloth, { tone: 1 }).paint(ellipse(48, 28, 4, 4), G, { tone: 1.3 });
};
// 짐승 머리 가죽을 그대로 쓴 아즈의 두건
const beastHood = (p) => {
  plaits(HR, Z)(p);
  p.paint(curve([[18, 62], [19, 28], [28, 10], [48, 1], [68, 10], [77, 28], [78, 62], [70, 50], [68, 34], [48, 28], [28, 34], [26, 50]]), H, { tone: 0.6, detail: pelt });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 12, 9], [48 + side * 22, -8], [48 + side * 27, 14]]), H, { tone: 0.9, detail: strands }).dot(B, 1, 48 + side * 8 - 2, 14, 4, 4);
  p.paint(limb(28, 31, 2, 68, 31, 2), Z, { tone: 1.1 });
};

// ---- 옷과 손에 든 것

export const lapel = (cloth = Q, inside = C, trim = G) => (p, team) => {
  felted(cloth, trim)(p, team);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 3, 84], [48 + side * 13, 72], [48 + side * 27, 79], [48 + side * 21, 94], [48 + side * 7, 97]]), inside, { tone: side < 0 ? 0.8 : 0.4, detail: strands });
};
const cheese = (p) => { p.paint(curve([[66, 86], [96, 84], [92, 102], [72, 103]]), L, { tone: 0.6 }); for (const [x, y] of [[73, 84], [81, 81], [89, 84]]) p.paint(ellipse(x, y, 4.6, 4), C, { tone: 1 }); };
const newBow = (p) => p.paint(curve([[70, 58], [80, 64], [88, 78], [86, 94], [94, 104], [90, 106], [81, 96], [82, 80], [75, 68], [67, 63]]), L, { tone: 0.9, detail: (x, y) => (mod(x + y, 9) < 2 ? -1.2 : 0.3) }).paint(ellipse(84, 80, 4.4, 6), C, { tone: 1 });
const letterStone = (p) => {
  p.paint(shape([[66, 62], [94, 60], [97, 104], [68, 104]], { round: 0.1 }), K, { tone: 0.7 });
  for (let c = 0; c < 3; c += 1) for (let r = 0; r < 4; r += 1) { const x = 74 + c * 8, y = 69 + r * 9; p.line(B, 1, x, y - 3, x, y + 3, 1).line(B, 1, x, (r + c) % 2 ? y - 3 : y, x + 3, y + ((r * c) % 2 ? 2 : -1), 1); }
};
const pearl = (p) => { for (const side of [-1, 1]) p.paint(ellipse(48 + side * 22, 57, 2.4, 3), W, { tone: 1.2 }); };

// ---- 묶음

const turk = (more) => person({ skin: T, frame: [22, 74, 13], brow: 1, open: 4, thick: 3, mouth: 'calm', nose: 13, lip: 4, wear: lapel(), hat: furHat(), ...more });
const tang = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: mirror(S, G), hat: (p) => wingHelm(p, S, R, G), ...more });
const oguz = (more) => person({ skin: U, frame: [23, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 2, lip: 5, wear: lapel(O, H, L), hat: furHat(O, L, C, HR, R), ...more });
const kyrgyz = (more) => person({ skin: F, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 3, mouth: 'frown', nose: 14, beard: 3, lip: 5, ...red, wear: both(lapel(KG, W, E), pelts), hat: whiteCone(), ...more });
const turgesh = (more) => person({ skin: T, frame: [22, 74, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 14, chin: 5, lip: 6, wear: scaled(I, TG), hat: split(), ...more });
const karluk = (more) => person({ skin: U, frame: [22, 74, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: 3, lip: 4, wear: lapel(KL, C, G), hat: feathered(), ...more });
const woman = (more) => person({ skin: F, frame: [20, 72, 11], brow: 0.3, open: 5, thick: 1, mouth: 'calm', nose: 11, lash: true, wear: lapel(Q, C, G), hat: katun(), ...more });

export const KULTEGIN = {
  // 새를 세운 관, 긴 눈꼬리와 수염 없는 얼굴, 쇠비늘 갑옷 위에 걸친 푸른 겉옷
  kultegin: person({
    skin: T, frame: [20, 73, 11], brow: 1.3, open: 4, thick: 3, mouth: 'smile', nose: 13,
    wear(p, team) { scaled(S, Q)(p, team); for (const side of [-1, 1]) p.paint(curve([[48 + side * 46, 104], [48 + side * 42, 86], [48 + side * 26, 73], [48 + side * 15, 74], [48 + side * 27, 88], [48 + side * 30, 104]]), Q, { tone: side < 0 ? 0.8 : 0.4, detail: strands }).paint(limb(48 + side * 16, 75, 1.4, 48 + side * 29, 103, 1.4), G, { tone: 1 }); },
    hat: birdCrown(), over: both(pearl, pole),
  }),
  bilgeKT: turk({ skin: T, frame: [22, 75, 13], brow: 0.8, open: 4, chin: 4, lip: 5, wear: lapel(Q, H, G), hat: khaganCrown(), over: sword }),
  tonyukukKT: turk({ skin: J, frame: [20, 76, 11], brow: 0.6, open: 3, mouth: 'smile', nose: 15, chin: 11, lip: 7, ...white, wear: lapel(N, C, G), hat: both(furHat(N, W, G, E), wrinkles), over: staff }),
  tadikKT: turk({ skin: U, frame: [24, 74, 16], brow: 0.4, open: 4, mouth: 'smile', beard: 4, lip: 5, wear: lapel(K, H, L), hat: furHat(K, H, R), over: horseFace }),
  yamtarKT: turk({ skin: T, frame: [20, 75, 10], brow: -0.8, open: 5, mouth: 'frown', nose: 14, chin: 3, lip: 5, wear: scaled(L, Q), hat: pieced(I, G, A), over: spear }),
  yeginKT: turk({ skin: U, frame: [22, 74, 14], brow: 2, open: 4, thick: 4, mouth: 'smile', beard: 1, lip: 6, wear: lapel(L, D, G), hat: loose(R), under: bow, over: both(scarred(58, 50), whip) }),
  tongaKT: turk({ skin: F, frame: [20, 72, 11], brow: 1.2, open: 6, mouth: 'smile', lip: 2, wear: both(lapel(A, W, G), pelts), hat: furHat(A, INK.sand, R), under: bow, over: arrow }),
  inelKT: turk({ skin: F, frame: [21, 73, 12], brow: 0.2, open: 5, thick: 2, mouth: 'calm', nose: 12, lip: 3, wear: lapel(R, C, G), hat: khaganCrown(E, A) }),
  apaKT: turk({ skin: U, frame: [25, 75, 17], brow: 1.8, open: 3, thick: 5, mouth: 'frown', beard: 5, lip: 6, wear: scaled(I, Q), hat: pieced(I, L, B), over: halberd }),
  kunKT: turk({ skin: J, frame: [21, 74, 12], brow: -0.6, open: 4, thick: 2, mouth: 'smile', nose: 11, lip: null, ...grey, wear: lapel(V, C, L), hat: both(folded(Y), wrinkles), over: both(herbs, cheese) }),
  tokanKT: turk({ skin: T, frame: [19, 74, 10], brow: 0.8, open: 3, mouth: 'smile', nose: 14, chin: 6, lip: 4, ...grey, wear: lapel(D, L, G), hat: furHat(D, L, G, I), over: newBow }),
  temirKT: turk({ skin: U, frame: [26, 74, 18], brow: 1.2, open: 4, thick: 5, mouth: 'smile', beard: 3, lip: 5, wear: both(scaled(L, L), pelts), hat: banded(R), over: hammer }),
  bughaKT: turk({ skin: U, frame: [20, 72, 11], brow: -0.4, open: 6, mouth: 'smile', nose: 11, lip: null, wear: patched(Q), hat: loose(L), over: reins }),

  // ---- 초상만 있는 사람들
  qapaghanKT: turk({ skin: J, frame: [24, 76, 15], brow: 2.4, open: 4, thick: 4, mouth: 'frown', nose: 15, chin: 9, lip: 8, ...grey, wear: both(scaled(G, Q), pelts), hat: both(khaganCrown(G, R, I), wrinkles), over: scimitar }),
  ilbilgeKT: woman({ skin: F, frame: [21, 73, 11], brow: 0.8, open: 4, mouth: 'smile', ...grey, wear: lapel(Q, W, G), hat: both(katun(Q, G, I), wrinkles) }),
  sisterKT: woman({ skin: F, frame: [19, 71, 10], brow: -0.8, open: 6, wear: lapel(R, C, G), hat: katun(R, E) }),
  azGuideKT: person({ skin: U, frame: [20, 74, 11], brow: -1, open: 5, thick: 3, mouth: 'frown', nose: 12, chin: 3, lip: 3, wear: both(patched(Z), pelts), hat: beastHood, over: staff }),
  elderKT: oguz({ skin: U, frame: [20, 75, 11], brow: -0.6, open: 3, mouth: 'calm', beard: 9, lip: 7, ...white, wear: patched(O), hat: both(furHat(L, H, R, E), wrinkles), over: reins }),
  yuanzhenKT: tang({ skin: F, frame: [20, 75, 10], brow: 0.4, thick: 2, mouth: 'smile', nose: 13, chin: 8, lip: 5, wear: round(INK.jujube), hat: (p) => putou(p, B, null), over: scroll }),
  painterKT: tang({ skin: F, frame: [19, 74, 9], brow: 0, open: 5, thick: 2, mouth: 'smile', chin: 4, lip: 3, wear: round(A), hat: (p) => putou(p, B, null), over: brush }),
  yollugKT: turk({ skin: F, frame: [19, 72, 10], brow: 0, open: 5, thick: 2, mouth: 'calm', nose: 12, lip: 1, wear: lapel(N, C, E), hat: furHat(N, W, E), over: both(letterStone, chisel) }),

  // ---- 맞선 사람들
  ongKT: tang({ skin: F, frame: [23, 76, 13], brow: 1.4, chin: 8, lip: 6, wear: mirror(G, R), hat: (p) => wingHelm(p, G, R, S), over: spear }),
  sogdKT: person({ skin: T, frame: [20, 75, 11], brow: 1, open: 4, thick: 4, mouth: 'smile', nose: 16, beard: 2, lip: 5, wear: coatY(INK.sogd, W, Y), hat: bent(), over: purse }),
  chachaKT: tang({ skin: J, frame: [24, 75, 15], brow: 2, thick: 5, mouth: 'frown', beard: 4, chin: null, wear: mirror(I, INK.jujube), hat: (p) => wingHelm(p, I, W, G), over: longSword }),
  shuofangKT: tang({ skin: T, frame: [20, 73, 11], brow: 1, open: 5, chin: null, lip: 3, wear: scaled(L, M), hat: iron(I, R), under: bow, over: arrow }),
  ulugKT: oguz({ skin: J, frame: [25, 76, 16], brow: 1.8, beard: 6, ...grey, wear: both(lapel(O, W, G), pelts), hat: both(furHat(O, W, G, I), wrinkles), over: horseFace }),
  izgilKT: oguz({ skin: T, frame: [20, 74, 11], brow: 2.2, open: 3, mouth: 'smile', beard: null, chin: 5, wear: scaled(L, O), hat: furHat(INK.jujube, H, G), over: whip }),
  toguKT: oguz({ skin: U, frame: [25, 74, 17], brow: 1.4, beard: 4, wear: scaled(I, O), hat: pieced(I, G, O), over: spear }),
  edizKT: oguz({ skin: J, frame: [22, 73, 14], brow: 2, open: 5, mouth: 'shout', beard: 0, wear: lapel(D, H, R), hat: loose(O), over: axe }),
  boKT: oguz({ skin: T, frame: [21, 75, 12], brow: 0.8, open: 4, mouth: 'calm', beard: null, chin: 7, lip: 7, wear: lapel(V, L, G), hat: furHat(V, H, Y), over: sword }),
  tongraKT: oguz({ skin: U, frame: [23, 75, 14], brow: 1.2, open: 3, beard: 5, wear: scaled(S, INK.jujube), hat: pieced(S, L, R), over: flag(O) }),
  alpaguKT: oguz({ skin: J, frame: [23, 72, 15], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 1, lip: 6, wear: both(scaled(G, O), pelts), hat: loose(R), over: both(scarred(34, 50), halberd) }),
  azgantiKT: oguz({ skin: T, frame: [20, 74, 12], brow: 1.6, open: 4, beard: null, chin: 2, lip: 6, wear: both(lapel(W, H, L), pelts), hat: furHat(L, W, O), under: bow, over: arrow }),
  raidKT: oguz({ skin: U, frame: [22, 74, 14], brow: 2.6, open: 4, mouth: 'smile', beard: 3, wear: scaled(B, O), hat: pieced(B, G, O), over: scimitar }),
  plunderKT: oguz({ skin: J, frame: [24, 73, 17], brow: 1, open: 5, mouth: 'smile', beard: 2, wear: patched(L), hat: banded(O), over: torch }),
  barsKT: kyrgyz({ frame: [24, 76, 14], brow: 1.2, beard: 6, wear: both(scaled(E, KG), pelts), hat: whiteCone(E), over: cup }),
  songaKT: kyrgyz({ skin: T, frame: [20, 74, 11], brow: 1.6, open: 3, beard: null, chin: 4, under: bow, over: arrow }),
  sakalKT: turgesh({ skin: F, frame: [23, 75, 14], brow: 1.8, open: 4, chin: 8, lip: 8, wear: both(scaled(G, TG), pelts), hat: khaganCrown(G, A), over: sword }),
  yabguKT: turgesh({ skin: J, frame: [21, 74, 12], brow: 2, mouth: 'shout', chin: 3, wear: scaled(S, TG), hat: dome(S, TG), over: spear }),
  karaKT: turgesh({ skin: U, frame: [24, 74, 15], brow: 1.4, chin: null, beard: 4, wear: scaled(B, L), hat: split(B, H), over: scimitar }),
  kangarKT: turgesh({ skin: T, frame: [20, 73, 11], brow: 0.6, open: 5, chin: null, lip: 4, wear: lapel(TG, C, L), hat: split(TG, W), under: bow, over: reins }),
  koshuKT: turgesh({ skin: J, frame: [25, 76, 15], brow: 1.6, thick: 5, chin: 6, wear: scaled(I, INK.jujube), hat: dome(G, R), over: halberd }),
  karlukKT: karluk({ skin: T, frame: [23, 75, 14], brow: 1.6, chin: 7, lip: 6, wear: both(scaled(G, KL), pelts), hat: feathered(KL, 4), over: sword }),
  tamagKT: karluk({ frame: [21, 73, 12], brow: 2, open: 5, mouth: 'shout', chin: null, lip: 3, hat: feathered(R, 2), over: spear }),
  azKT: person({ skin: T, frame: [23, 75, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 13, beard: 5, lip: 5, wear: both(scaled(L, Z), pelts), hat: both(plaits(HR, Z), antler(Z)), over: axe }),
  azBegKT: person({ skin: U, frame: [21, 73, 13], brow: 1.8, open: 4, thick: 4, mouth: 'shout', nose: 12, chin: 3, lip: 4, wear: both(hemp(Z), pelts), hat: beastHood, over: spear }),
};
// 앞으로 살짝 꺾인 소그드의 고깔
function bent() { return (p) => { hairline(p, 34); p.paint(curve([[25, 32], [28, 14], [38, 2], [52, -8], [66, -6], [60, 2], [68, 14], [71, 32], [48, 26]]), INK.sogd, { tone: 0.8, detail: (x, y) => (mod(x + y, 8) === 0 ? -1.2 : 0.2) }).paint(limb(25, 31, 3, 71, 31, 3), Y, { tone: 0.9 }); }; }
