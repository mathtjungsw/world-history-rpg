import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, whip } from './portraits-belisarius.js';
import { bow, folded } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person as portrait } from './portraits-goryeo.js';
import { axe, band, coiffure, deep, halberd, hemp, maidHair } from './portraits-guanyiwu.js';
import { blade, cup, map, slips } from './portraits-hanxin.js';
import { iron, pelts } from './portraits-huoqubing.js';
import { khitanHat, khitanLocks } from './portraits-liyuanhao.js';
import { herbs, plank, reins } from './portraits-liuyu.js';
import { banded, pouch } from './portraits-qijiguang.js';
import { scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { brush } from './portraits-wanggeon.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { longSpear } from './portraits-yuefei.js';
import { bamboo, bun, coatY, crested, crossbow, flag, letter, maned, messy, patched, quilted, spiked, staff, tears, torch } from './portraits-zhuyuanzhang.js';

// 야율휴가 편의 인물. 휴가의 검은 갑옷은 『요사』에, 윤계륜의 검은 얼굴은 『송사』에, 앞머리를 밀고 귀밑머리만 늘어뜨린 거란의 머리는 요나라 무덤 벽화에 나온다.
// 한 사람 한 사람의 얼굴과 옷, 손에 든 것은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver;
const M = INK.khitan, Q = INK.dasong, O = INK.wugu;
const grey = { hair: I }, white = { hair: E };
// 민 이마를 그리려고 머리 그림에도 살빛을 넘긴다.
const person = ({ hat, ...more }) => portrait({ ...more, hat: (p, team) => hat(p, team, more.skin) });

// ---- 머리에 쓴 것

const locks = (tie = G) => khitanLocks(tie);
const fur = (cloth = M, trim = H, gem = G) => khitanHat(cloth, trim, gem);
const crest = (metal = S, plume = Q) => crested({ metal, plume, trim: G });
const wing = (metal = S, plume = Q) => (p) => wingHelm(p, metal, plume, G);
const strap = (metal = I, plume = Q) => (p) => strapHelm(p, metal, plume);
const black = (cloth = B) => (p) => putou(p, cloth, null);
// 자작나무 껍질 띠를 두르고 짐승 귀를 세운 오고부의 털 두건
const barkHood = (pelt = O, ear = L) => (p) => {
  hairline(p, 34);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 14, 10], [48 + side * 25, -6], [48 + side * 28, 14], [48 + side * 20, 20]]), pelt, { tone: 0.7, detail: strands }).paint(curve([[48 + side * 18, 8], [48 + side * 24, 0], [48 + side * 25, 12]]), ear, { tone: 0.5 });
  p.paint(curve([[21, 62], [18, 34], [24, 14], [38, 3], [58, 3], [72, 14], [78, 34], [75, 62], [68, 50], [68, 32], [48, 24], [28, 32], [28, 50]]), pelt, { tone: 0.7, detail: (x, y) => (tuft(x, y) ? -1.3 : 0.4) });
  p.paint(curve([[25, 31], [26, 23], [48, 16], [70, 23], [71, 31], [48, 24]]), C, { tone: 0.7, detail: (x, y) => ((Math.floor(x) * 5 + Math.floor(y) * 3) % 17 < 2 ? -2 : 0.1) });
};

// ---- 옷과 손에 든 것

// 밤에 하나씩 더 든 횃불. 하나는 등 뒤에, 하나는 앞에 든다
const torchBehind = (p) => p.paint(limb(10, 30, 2.4, 16, 96, 2.6), L, { tone: 0.4 }).paint(curve([[3, 32], [0, 18], [6, 8], [8, -4], [15, 8], [20, 20], [17, 32], [10, 36]]), R, { tone: 1.2 }).paint(curve([[6, 30], [5, 20], [10, 10], [14, 20], [14, 30], [10, 33]]), Y, { tone: 1.5 });
const wineBowl = (ink) => (p) => p.paint(curve([[68, 82], [95, 80], [90, 95], [82, 98], [73, 95]]), ink, { tone: 0.8 }).paint(ellipse(81.5, 81.4, 13.4, 3.4, -4), J, { tone: 0.8 });
// 비단 열 필을 묶은 꾸러미
const bolts = (p) => { for (const [x, y, ink] of [[72, 92, R], [84, 90, G], [78, 80, V]]) p.paint(limb(x - 6, y + 3, 5.4, x + 8, y - 3, 5.4), ink, { tone: 1 }).paint(ellipse(x + 8, y - 3, 3, 4.6), C, { tone: 0.9, detail: (u, v) => (Math.floor(Math.hypot(u - x - 8, v - y + 3)) % 2 === 0 ? -1 : 0.3) }); };
const bucket = (p) => p.paint(shape([[66, 78], [92, 76], [89, 102], [70, 103]], { round: 0.05 }), L, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.2) }).paint(ellipse(79, 77.4, 13, 3.4, -3), A, { tone: 1 }).paint(limb(67, 90, 1.4, 91, 88, 1.4), I, { tone: 0.8 }).paint(curve([[66, 78], [70, 62], [86, 60], [92, 76], [89, 76], [84, 64], [72, 65], [69, 78]]), L, { tone: 1 });
const spade = (p) => p.paint(limb(82, 26, 2, 80, 104, 2), L, { tone: 0.8 }).paint(shape([[74, 4], [92, 5], [90, 26], [83, 34], [75, 26]], { round: 0.15 }), I, { tone: 0.9 });
const lambOver = (p) => p.paint(curve([[64, 90], [70, 80], [88, 80], [97, 90], [95, 104], [66, 104]]), W, { tone: 0.9, detail: (x, y) => (tuft(x, y) ? -1 : 0.3) }).paint(curve([[66, 78], [74, 74], [80, 80], [77, 90], [68, 90]]), C, { tone: 0.9 }).paint(ellipse(71, 81, 1.5, 1.8), B).paint(curve([[76, 77], [84, 74], [82, 81]]), C, { tone: 0.4 });
const cowBell = (p) => p.paint(limb(70, 62, 1.6, 80, 76, 1.6), L, { tone: 0.7 }).paint(curve([[72, 78], [80, 74], [88, 78], [93, 97], [67, 97]]), G, { tone: 0.9 }).paint(ellipse(80, 99, 3.4, 3), I, { tone: 0.8 });
const drumBranch = (p) => p.paint(limb(84, 16, 2, 80, 104, 2.4), L, { tone: 0.7 }).paint(limb(84, 40, 1.6, 94, 18, 1.2), L, { tone: 0.7 }).paint(limb(83, 48, 1.6, 71, 28, 1.2), L, { tone: 0.7 }).paint(curve([[94, 18], [98, 30], [94, 42], [92, 30]]), R, { tone: 1, detail: strands }).paint(curve([[71, 28], [74, 40], [70, 50], [68, 38]]), W, { tone: 1, detail: strands });
const woolSack = (p) => p.paint(curve([[62, 104], [60, 88], [70, 78], [88, 76], [98, 86], [98, 104]]), C, { tone: 0.7, detail: (x, y) => (Math.floor(x * 0.6 + y * 0.4) % 7 === 0 ? -0.8 : 0.2) }).paint(curve([[68, 80], [76, 72], [88, 72], [94, 80], [82, 84]]), W, { tone: 1, detail: (x, y) => (tuft(x, y) ? -1 : 0.4) });
// 순무 한 단
const turnips = (p) => { for (const [x, y] of [[74, 90], [86, 92], [80, 98]]) p.paint(curve([[x, y - 7], [x - 6, y - 14], [x + 1, y - 12], [x + 5, y - 17], [x + 3, y - 7]]), V, { tone: 1 }).paint(curve([[x - 6, y - 5], [x + 6, y - 5], [x + 5, y + 3], [x, y + 9], [x - 5, y + 3]]), W, { tone: 0.9 }); };
const longBlade = (p) => p.paint(limb(84, 50, 2.2, 78, 104, 2.4), L, { tone: 0.6 }).paint(curve([[81, 52], [80, 24], [88, 0], [98, -4], [95, 24], [89, 52]]), S, { tone: 1.2, detail: (x, y) => (x > 88 + (50 - y) * 0.1 ? 0.8 : -0.2) }).paint(limb(78, 53, 2, 92, 52, 2), G, { tone: 0.9 });
const shortBlade = (p) => p.paint(limb(80, 104, 3, 82, 88, 3), L, { tone: 0.5 }).paint(shape([[78, 88], [87, 88], [92, 54], [86, 46], [80, 58]], { round: 0.05 }), S, { tone: 1.4 }).paint(limb(74, 88, 2, 90, 88, 2), G, { tone: 0.8 });
// 어깨에 호랑이 가죽을 걸친 갑옷
const tigerCoat = (p, team) => { scaled(S, Q)(p, team); p.paint(curve([[2, 104], [6, 84], [24, 73], [38, 76], [30, 90], [28, 104]]), D, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.5 - y * 0.35 + Math.sin(y * 0.4)) % 5 === 0 ? -3 : 0.2) }); };
const spikedHelm = spiked(I, Q);
// 금실로 봉황을 수놓은 태후의 모자
const goldCap = (p) => { hairline(p, 34); for (const side of [-1, 1]) p.paint(curve([[48 + side * 20, 30], [48 + side * 27, 34], [48 + side * 28, 62], [48 + side * 22, 66]]), INK.hair, { tone: 0.4, detail: strands }).paint(ellipse(48 + side * 26, 64, 3, 4), A, { tone: 1.3 }); p.paint(curve([[24, 34], [22, 14], [32, 4], [40, 12], [48, -8], [56, 12], [64, 4], [74, 14], [72, 34], [48, 26]]), G, { tone: 1, detail: (x, y) => (Math.floor(Math.hypot(Math.abs(x - 48) - 12, y - 18)) % 5 === 0 ? -1.2 : 0.2) }).paint(ellipse(48, 14, 4, 5), R, { tone: 1.3 }).paint(limb(25, 32, 2.2, 71, 32, 2.2), R, { tone: 0.8 }); };
const blackFur = (p, team) => { maned(I, B)(p, team); p.paint(limb(18, 84, 3, 78, 100, 3), G, { tone: 0.8 }); };

// ---- 묶음

const liao = (more) => person({ skin: T, frame: [23, 75, 14], brow: 1.3, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: null, beard: 1, lip: 4, wear: scaled(S, M), hat: fur(), ...more });
const wugu = (more) => person({ skin: J, frame: [24, 73, 16], brow: 1.8, open: 3, thick: 4, mouth: 'frown', nose: 12, chin: null, beard: 2, lip: 5, wear: pelts, hat: barkHood(), ...more });
const song = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1.1, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: mirror(S, Q), hat: crest(), ...more });
const folk = (more) => person({ skin: U, frame: [21, 74, 12], brow: 0, open: 4, thick: 3, mouth: 'smile', nose: 11, chin: null, lip: null, wear: patched(L), hat: banded(D), ...more });
const woman = (more) => person({ skin: F, frame: [20, 72, 11], brow: 0.3, open: 5, thick: 1, mouth: 'calm', nose: 11, lash: true, ...more });

export const XIUGE = {
  // 검은 갑옷과 흰 털 모자, 양쪽으로 늘어뜨린 귀밑머리. 횃불을 두 개 든다
  xiuge: liao({ skin: T, frame: [22, 76, 13], brow: 1.1, open: 4, thick: 4, mouth: 'smile', nose: 14, chin: 5, beard: null, lip: 7, wear: blackFur, hat: fur(B, W, G), under: torchBehind, over: torch }),
  xiaoganBei: liao({ skin: F, frame: [23, 77, 13], brow: 0.6, chin: 8, beard: null, ...grey, wear: coatY(N, G, H), hat: both(fur(N, H, G), wrinkles), over: whip }),
  yelvxianshi: liao({ skin: F, frame: [20, 75, 11], brow: 0.8, open: 4, mouth: 'smile', chin: 6, beard: null, wear: round(M), hat: fur(M, B, A), over: scroll }),
  xiezhen: liao({ skin: J, frame: [22, 75, 14], brow: 1.7, open: 4, mouth: 'smile', beard: 3, wear: maned(G, R), hat: iron(G, R), under: bow, over: arrow }),
  handerang: person({ skin: F, frame: [20, 75, 10], brow: 0.6, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 6, lip: 5, wear: mirror(I, A), hat: black(), over: map }),
  yelvsha: liao({ skin: U, frame: [24, 75, 15], brow: 1, beard: 5, wear: scaled(I, M), hat: iron(I, M), over: spear }),
  xiaotaogu: liao({ skin: J, frame: [23, 73, 15], brow: 2, open: 4, mouth: 'shout', beard: 2, wear: scaled(S, D), hat: locks(D), over: axe }),
  yelvxidi: liao({ skin: U, frame: [25, 75, 16], brow: 1.6, beard: 4, wear: both(quilted(H), pelts), hat: locks(R), under: bow }),
  yelvmozhi: liao({ skin: F, frame: [22, 74, 13], brow: 1, open: 4, chin: 4, beard: null, wear: mirror(S, M), hat: iron(S, W), over: flag(M) }),
  yelvxuegu: liao({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 5, beard: 2, wear: scaled(I, L), hat: iron(I, L), over: spade }),
  yelvshanbu: liao({ skin: F, frame: [22, 72, 13], brow: 0.2, open: 5, mouth: 'smile', beard: null, lip: 3, wear: maned(G, A), hat: fur(A, W, G), over: sword }),
  chouning: liao({ skin: J, frame: [25, 74, 16], brow: 1.8, open: 3, thick: 4, mouth: 'smile', beard: 4, wear: both(maned(I, L), pelts), hat: fur(L, H, R), over: scimitar }),
  punuling: liao({ skin: T, frame: [20, 74, 12], brow: 1.4, open: 4, beard: 1, wear: scaled(L, M), hat: strap(I, M), under: bow, over: arrow }),
  puling: liao({ skin: F, frame: [21, 75, 12], brow: 0.6, open: 5, chin: 5, beard: null, wear: round(N), hat: fur(N, W, G), over: letter }),
  pode: liao({ skin: U, frame: [23, 74, 14], brow: 1.8, open: 4, mouth: 'shout', beard: 2, wear: maned(S, N), hat: iron(S, N), over: longSpear }),
  talin: liao({ skin: T, frame: [21, 74, 13], brow: 1.6, open: 5, mouth: 'smile', beard: null, lip: 5, wear: maned(G, V), hat: iron(G, V), under: bow, over: whip }),
  sosonnyeong: liao({ skin: F, frame: [21, 73, 12], brow: 1.2, open: 4, mouth: 'smile', chin: 3, beard: null, wear: scaled(G, R), hat: fur(R, B, G), over: blade }),
  gaobaXg: liao({ skin: T, frame: [21, 74, 13], brow: 1, open: 5, beard: null, lip: 3, wear: scaled(I, B), hat: fur(B, H, G), over: spear }),
  gaoshiXg: liao({ skin: T, frame: [20, 71, 12], brow: 0.4, open: 6, thick: 2, mouth: 'smile', nose: 11, beard: null, lip: null, wear: quilted(B), hat: locks(W), under: bow }),
  cartDriver: folk({ skin: U, frame: [23, 73, 14], brow: -0.4, open: 5, thick: 4, mouth: 'smile', chin: 3, lip: 5, wear: patched(M), hat: banded(M), over: both(woolSack, reins) }),
  woodcutterYan: folk({ skin: T, frame: [20, 74, 11], brow: 0.4, open: 5, mouth: 'smile', chin: 4, lip: 3, wear: hemp(V), hat: bamboo(INK.bamboo), over: axe }),
  yanjingHealer: folk({ skin: F, frame: [21, 75, 11], brow: -0.6, open: 3, thick: 2, mouth: 'smile', lash: true, ...grey, wear: hemp(C), hat: both(folded(A), wrinkles), over: both(herbs, pouch) }),
  shamanLiao: liao({ skin: U, frame: [21, 76, 11], brow: 0.8, open: 5, beard: 6, ...white, wear: both(quilted(W), pelts), hat: both(locks(R), wrinkles), over: drumBranch }),
  wuguRaider: wugu({ frame: [23, 73, 15], open: 4, mouth: 'shout', under: bow, over: scimitar }),
  wuguChief: wugu({ skin: U, frame: [25, 75, 16], brow: 1.4, beard: 6, ...grey, wear: both(quilted(O), pelts), hat: both(barkHood(H, C), wrinkles), over: axe }),
  mengxuanzhe: song({ skin: F, frame: [22, 74, 13], brow: 0.2, open: 5, mouth: 'smile', chin: 4, wear: mirror(G, Q), hat: crest(G, N), over: sword }),
  liuyuSong: song({ skin: U, brow: 1.6, chin: null, beard: 3, wear: scaled(I, Q), hat: crest(I), over: spear }),
  songTaizong: song({ skin: F, frame: [24, 75, 14], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: round(Q), hat: (p) => putou(p, B, G), over: slips }),
  cuihanSong: song({ skin: J, frame: [22, 75, 13], brow: 1.6, open: 5, mouth: 'shout', chin: 5, wear: mirror(S, N), hat: wing(S, N), over: longSpear }),
  fuqianSong: song({ skin: F, frame: [24, 75, 15], brow: -1, open: 6, mouth: 'frown', chin: 3, wear: scaled(S, D), hat: crest(S, D), over: scroll }),
  kongshouzheng: song({ skin: J, frame: [23, 73, 15], brow: 2.2, open: 5, thick: 4, mouth: 'shout', chin: null, beard: 3, wear: scaled(S, Q), hat: strap(S), over: wineBowl(G) }),
  liutinghan: song({ skin: T, frame: [22, 76, 13], brow: 1, chin: 7, ...grey, wear: mirror(I, Q), hat: both(crest(I), wrinkles), over: flag(Q) }),
  dinghan: song({ skin: U, frame: [22, 73, 14], brow: 1.8, open: 4, chin: 2, wear: scaled(I, L), hat: strap(I, L), over: halberd }),
  zhaoyanjin: song({ skin: F, frame: [20, 75, 10], brow: 0.8, chin: 6, lip: 5, wear: mirror(S, V), hat: black(), over: map }),
  lihanqiong: song({ skin: J, frame: [23, 74, 14], brow: 1.4, chin: null, beard: 5, wear: scaled(S, V), hat: crest(S, V), over: blade }),
  lijilong: song({ skin: F, frame: [21, 75, 12], brow: 1.4, open: 4, mouth: 'smile', chin: 4, lip: 5, wear: mirror(G, Q), hat: wing(G, Q), under: bow, over: whip }),
  zhangshiSong: song({ skin: T, brow: 1.8, open: 5, mouth: 'shout', chin: 3, wear: scaled(I, Q), hat: crest(I, R), over: sword }),
  yuanjizhong: song({ skin: F, frame: [21, 75, 12], brow: 0.2, open: 4, mouth: 'smile', chin: 6, wear: mirror(S, A), hat: crest(S, A), over: spear }),
  jingsiSong: song({ skin: U, frame: [23, 74, 15], brow: 1.8, open: 3, thick: 4, mouth: 'smile', chin: null, beard: 4, wear: scaled(I, J), hat: both(strap(I, J), scarred(62, 52)), over: axe }),
  cuiyanjin: song({ skin: T, frame: [22, 76, 12], brow: 1.2, chin: 7, ...grey, wear: mirror(I, B), hat: both(wing(I, B), wrinkles), over: flag(B) }),
  mozhouRelief: song({ skin: T, brow: 1.6, chin: 2, wear: scaled(L, Q), hat: strap(L), under: bow, over: arrow }),
  wallCaptain: song({ skin: U, frame: [22, 74, 14], brow: 0.8, open: 5, mouth: 'shout', chin: 3, wear: quilted(D), hat: banded(Q), over: spade }),
  strayCaptain: song({ skin: F, frame: [20, 73, 11], brow: -1, open: 7, mouth: 'shout', chin: 2, wear: scaled(S, K), hat: strap(S, K), over: torch }),
  grainCaptain: song({ skin: U, frame: [24, 74, 15], brow: 0, open: 5, chin: 4, wear: quilted(C), hat: strap(I, C), over: both(woolSack, whip) }),
  mixinSong: song({ skin: J, frame: [25, 75, 16], brow: 2.2, open: 4, thick: 4, mouth: 'shout', chin: null, beard: 5, wear: maned(I, Q), hat: spikedHelm, under: bow, over: longBlade }),
  dujuangui: song({ skin: T, frame: [24, 74, 15], brow: 1.6, open: 3, mouth: 'frown', chin: 5, wear: mirror(I, L), hat: crest(I, L), over: whip }),
  lubinSong: song({ skin: F, frame: [20, 75, 11], brow: 0.6, chin: 6, wear: mirror(S, N), hat: black(N), over: staff }),
  caobinSong: song({ skin: F, frame: [22, 76, 12], brow: 0, open: 4, mouth: 'calm', chin: 9, lip: 6, ...grey, wear: mirror(G, Q), hat: both(wing(G, Q), wrinkles), over: scroll }),
  lijixuan: song({ skin: T, frame: [22, 74, 14], brow: 1.8, open: 5, mouth: 'smile', chin: 2, wear: tigerCoat, hat: crest(S), over: longSpear }),
  guoshouwen: song({ skin: T, frame: [21, 75, 12], brow: 0.4, open: 4, chin: 5, wear: scaled(I, C), hat: crest(I, C), over: plank }),
  wangduCaptain: song({ skin: F, frame: [21, 73, 12], brow: 1, open: 4, chin: 3, wear: quilted(Q), hat: strap(I, W), over: crossbow }),
  lijingyuan: song({ skin: J, frame: [22, 75, 13], brow: 1.6, chin: 5, wear: mirror(S, J), hat: wing(S, J), over: blade }),
  liutingrang: song({ skin: F, frame: [22, 76, 12], brow: 0.4, open: 3, mouth: 'frown', chin: 10, lip: 6, ...white, wear: mirror(I, Q), hat: both(crest(G, W), wrinkles), over: sword }),
  yangchongjin: song({ skin: U, frame: [23, 74, 14], brow: 1.8, open: 5, chin: null, beard: 3, wear: scaled(S, B), hat: crest(S, B), over: halberd }),
  sangzanSong: song({ skin: T, frame: [21, 74, 13], brow: -0.4, open: 5, mouth: 'frown', chin: 3, wear: scaled(G, Q), hat: strap(G), over: reins }),
  yizhouCommander: song({ skin: T, frame: [22, 72, 14], brow: 1.2, open: 6, mouth: 'smile', chin: 2, wear: scaled(I, R), hat: strap(I, R), over: spear }),
  lixingSong: song({ skin: U, frame: [23, 75, 13], brow: 1.4, chin: 6, wear: mirror(I, V), hat: crest(I, V), over: flag(V) }),
  jingsaiRider: song({ skin: J, frame: [21, 73, 13], brow: 2.2, open: 5, thick: 4, mouth: 'shout', chin: null, beard: 1, wear: maned(S, Q), hat: spikedHelm, over: longSpear }),
  summerCommander: song({ skin: J, frame: [24, 75, 15], brow: -0.4, open: 4, mouth: 'shout', chin: 4, wear: scaled(I, Q), hat: bamboo(D), over: sword }),
  taizhouCaptain: song({ skin: T, frame: [21, 75, 12], brow: 1.2, chin: 5, wear: quilted(N), hat: crest(I, N), over: crossbow }),
  // 얼굴이 검은 대왕
  yinjilun: song({ skin: INK.mahogany, frame: [24, 75, 15], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 13, chin: null, beard: 4, wear: scaled(B, Q), hat: strap(B, Q), over: shortBlade }),
  fantingzhao: song({ skin: U, frame: [23, 74, 14], brow: 2, open: 4, chin: 4, lip: 5, wear: scaled(S, Y), hat: wing(S, Y), under: bow, over: arrow }),

  herdGrandma: folk({ skin: U, frame: [22, 74, 12], brow: -0.4, open: 3, lash: true, ...white, wear: coatY(M, L, H), hat: both(folded(M), wrinkles), over: lambOver }),
  liaoMuzong: liao({ skin: F, frame: [25, 74, 16], brow: -1.2, open: 2, mouth: 'smile', chin: 3, beard: null, wear: coatY(Y, R, B), hat: fur(Y, B, R), over: wineBowl(E) }),
  liaoJingzong: liao({ skin: F, frame: [20, 74, 10], brow: 0, open: 5, mouth: 'smile', chin: 3, beard: null, wear: coatY(Y, G, W), hat: fur(Y, W, A), over: wineBowl(G) }),
  donkeyOwner: folk({ frame: [21, 74, 13], brow: -0.8, open: 5, chin: 4, lip: 3, wear: patched(D), hat: bamboo(), over: turnips }),
  hankuangsi: person({ skin: F, frame: [23, 76, 13], brow: -0.8, open: 5, thick: 3, mouth: 'frown', nose: 13, chin: 9, lip: 5, ...grey, wear: round(N), hat: both(black(), wrinkles), over: cup }),
  chengtian: woman({ frame: [20, 73, 11], brow: 1, open: 5, mouth: 'smile', nose: 12, wear: maned(G, R), hat: goldCap, over: scroll }),
  liukaiSong: person({ skin: T, frame: [21, 75, 11], brow: 1.6, open: 5, thick: 3, mouth: 'frown', nose: 13, chin: 6, lip: 4, wear: round(V), hat: black(), over: brush }),
  songRecruit: person({ skin: T, frame: [19, 70, 11], brow: -1, open: 7, thick: 2, mouth: 'smile', nose: 9, chin: null, lip: null, wear: quilted(Q), hat: messy, over: bucket }),
  helingtu: person({ skin: F, frame: [21, 73, 12], brow: 0.4, open: 5, thick: 2, mouth: 'smile', nose: 11, chin: 3, lip: 4, wear: round(R), hat: black(), over: bolts }),
  oldFarmerSong: folk({ frame: [20, 77, 10], brow: -0.6, open: 3, chin: 9, lip: 5, ...white, wear: patched(K), hat: both(bun({ cloth: K }), wrinkles), over: cowBell }),
  songMother: woman({ skin: T, brow: -0.4, mouth: 'smile', wear: deep(A, C), hat: coiffure(A, G) }),
  songChild: person({ skin: F, frame: [21, 67, 13], brow: -1.2, open: 7, thick: 1, mouth: 'shout', nose: 7, chin: null, lip: null, wear: hemp(R), hat: maidHair, over: tears }),
  mageXg: liao({ skin: T, frame: [21, 75, 12], brow: 0.8, open: 4, mouth: 'smile', chin: 6, beard: null, wear: round(B), hat: fur(B, W, A), over: scroll }),
  cartGrandson: folk({ skin: T, frame: [21, 68, 13], brow: 0, open: 7, thick: 1, nose: 8, wear: hemp(M), hat: band(M), over: woolSack }),
};
