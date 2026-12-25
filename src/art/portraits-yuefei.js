import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, javelins, topknot, whip } from './portraits-belisarius.js';
import { bow, fan, pole } from './portraits-caocao.js';
import { both, iron, plate, scaled, strap, wand } from './portraits-gimyusin.js';
import { person } from './portraits-goryeo.js';
import { axe, quill } from './portraits-jeanne.js';
import { book, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, round, scroll } from './portraits-tang.js';
import { brush, oar } from './portraits-wanggeon.js';
import { bamboo, bun, capped, coatY, crested, crossbow, flag, furry, halberd, hemp, lanternS, ledger, letter, maned, medicine, messy, patched, quilted, ropes, soft, spiked, square, staff, tears, torch, turban, vest, wrapped } from './portraits-zhuyuanzhang.js';
import { hairline, strands } from './portrait-parts.js';

// 악비 편의 인물. 악비의 둥글고 넓은 얼굴은 송나라 화가 유송년이 그렸다고 전하는 「중흥사장도」에서, 악운의 쇠망치 두 자루와 장헌의 상처,
// 팔자군의 얼굴 글자, 고종의 긴 날개관은 『송사』와 송나라 초상화에서 떠올렸다. 나머지 모습은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jin, Q = INK.daqi, D = INK.dongting, N = INK.night, J2 = INK.jujube, V = INK.leaf, C = INK.cream, Y = INK.yuejia;

// ---- 머리에 쓴 것

// 양옆으로 자처럼 곧고 길게 뻗은 송나라의 날개관
export const longWings = (hair = INK.hair) => (p) => {
  hairline(p, 34, hair);
  for (const side of [-1, 1]) p.paint(limb(48 + side * 20, 22, 2.2, 48 + side * 50, 20, 1.8), B, { tone: 1.4 }).line(B, 0, 48 + side * 22, 23, 48 + side * 49, 21.4, 0.6);
  p.paint(curve([[31, 18], [32, 3], [48, 0], [64, 3], [65, 18]]), B, { tone: 0.9 });
  p.paint(shape([[24, 32], [24, 17], [48, 13], [72, 17], [72, 32], [48, 28]], { round: 0.2 }), B, { tone: 1.4, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -0.8 : 0.1) });
};
// 봉황 날개를 양옆에 단 은빛 투구와 흰 술, 이마의 붉은 구슬
const phoenix = (p, team) => {
  crested({ metal: S, plume: W, trim: G })(p, team);
  for (const side of [-1, 1]) for (const [k, tone] of [[2, 0.1], [1, 0.6], [0, 1]]) p.paint(curve([[48 + side * 21, 31], [48 + side * (31 + k * 3), 27 + k * 2], [48 + side * (40 + k), 12 + k * 7], [48 + side * (43 + k), -3 + k * 9], [48 + side * (34 + k), 5 + k * 7], [48 + side * 22, 19]]), G, { tone, detail: (x, y) => (Math.floor(Math.abs(x - 48) * 0.7 + y * 0.6) % 5 === 0 ? -1.1 : 0.2) });
};
// 이마를 밀고 양쪽 귀 뒤로 땋아 늘인 여진 사람의 머리
export const jurchen = (ring = G) => (p, team, skin) => {
  p.paint(curve([[27, 38], [28, 24], [36, 14], [48, 11], [60, 14], [68, 24], [69, 38], [61, 27], [48, 23], [35, 27]]), skin, { tone: -0.3, detail: (x, y) => (Math.floor(x * 1.3 + y * 0.7) % 4 === 0 ? -0.6 : 0) });
  for (const side of [-1, 1]) {
    p.paint(curve([[48 + side * 20, 25], [48 + side * 27, 32], [48 + side * 27, 50], [48 + side * 21, 46]]), INK.hair, { tone: 0.4, detail: strands });
    for (let k = 0; k < 5; k += 1) p.paint(ellipse(48 + side * (26 + (k % 2)), 52 + k * 8, 4.4 - k * 0.3, 5), INK.hair, { tone: k % 2 ? 0.8 : 0.3, detail: strands });
    p.paint(limb(48 + side * 23, 91, 2, 48 + side * 30, 91, 2), R, { tone: 0.8 }).paint(ellipse(48 + side * 24, 56, 3, 3.6), ring, { tone: 1.2 }).paint(ellipse(48 + side * 24, 56, 1.4, 1.8), INK.black, { tone: 0.6 });
  }
};
// 여우 꼬리를 양쪽에 늘어뜨린 금의 투구
const foxed = (metal = I, trim = G) => (p, team) => {
  spiked(metal, R, H)(p, team);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 18, 12], [48 + side * 32, 10], [48 + side * 41, 24], [48 + side * 41, 46], [48 + side * 36, 58], [48 + side * 32, 44], [48 + side * 28, 26]]), H, { tone: side < 0 ? 0.9 : 0.4, detail: strands }).paint(curve([[48 + side * 34, 46], [48 + side * 41, 44], [48 + side * 37, 59]]), W, { tone: 0.7 });
  p.paint(ellipse(48, 23, 4.4, 5), trim, { tone: 1.3 }).paint(ellipse(48, 23, 2, 2.4), A, { tone: 1.1 });
};
// 이마에 붉은 비단을 두르고 높이 묶은 머리
const braided = (tie = R) => (p) => { topknot(INK.hair, tie)(p); p.paint(limb(25, 31, 3, 71, 31, 3), tie, { tone: 0.8 }).paint(curve([[71, 29], [82, 30], [90, 42], [84, 44], [78, 36], [71, 34]]), tie, { tone: 0.6 }); };

// ---- 손에 든 것과 표시

const hammers = (p) => { for (const side of [-1, 1]) p.paint(limb(48 + side * 34, 102, 2.2, 48 + side * 40, 58, 2.2), L, { tone: 0.7 }).paint(ellipse(48 + side * 40, 50, 11, 11), S, { tone: side < 0 ? 0.6 : 0.2, detail: (x, y) => (Math.hypot((x % 6) - 3, (y % 6) - 3) < 1.3 ? 1.4 : -0.1) }).paint(limb(48 + side * 40 - 6, 61, 1.8, 48 + side * 40 + 6, 61, 1.8), G, { tone: 1 }); };
export const longSpear = (p) => { p.paint(limb(88, 8, 2.2, 78, 104, 2.2), S, { tone: 0.8 }).paint(curve([[89, -8], [95, 6], [89, 18], [83, 6]]), S, { tone: 1.3 }).paint(curve([[82, 18], [94, 17], [96, 32], [90, 28], [87, 34], [83, 28], [79, 32]]), W, { tone: 0.9, detail: strands }); };
const club = (p) => p.paint(limb(84, 30, 3.6, 80, 100, 2.2), I, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 9 === 0 ? 1.4 : -0.1) });
const twinSwords = (p) => { for (const side of [-1, 1]) p.paint(limb(48 + side * 42, 4, 2.4, 48 + side * 32, 92, 3), S, { tone: 0.9 }).paint(limb(48 + side * 40, 72, 2.2, 48 + side * 28, 70, 2.2), G, { tone: 0.9 }); };
const marked = (p) => { for (const [x, y] of [[33, 50], [33, 57], [60, 50], [60, 57]]) for (const [a, b, c, d] of [[0, 0, 4, 0], [2, -2, 2, 3], [0, 3, 4, 3]]) p.line(N, 1, x + a, y + b, x + c, y + d, 0.8); };
const eyePatch = (p) => p.paint(limb(25, 33, 1.5, 71, 49, 1.5), B, { tone: 0.6 }).paint(ellipse(58, 46, 7, 6), B, { tone: 0.4 });
const keys = (p) => { p.paint(ellipse(82, 74, 8, 8), I, { tone: 0.8 }).paint(ellipse(82, 74, 5.4, 5.4), L, { tone: -0.4 }); for (const [x, y] of [[76, 98], [83, 101], [90, 97]]) p.paint(limb(82, 81, 1.4, x, y, 1.5), I, { tone: 1 }).paint(limb(x, y, 1.4, x + 4, y - 1, 1.4), I, { tone: 1 }); };
const smokingBowl = (p) => { p.paint(ellipse(80, 80, 13, 4.4), G, { tone: 1 }).paint(curve([[67, 80], [93, 80], [89, 94], [80, 99], [71, 94]]), G, { tone: 0.5 }); for (const x of [75, 80, 86]) p.paint(limb(x, 80, 0.9, x, 62, 0.8), L, { tone: 0.8 }).paint(ellipse(x, 61, 1.5, 1.5), R, { tone: 1.6 }).line(W, 3, x, 57, x + 2, 48, 1.2).line(W, 4, x + 2, 48, x - 1, 38, 1); };
const goldPlate = (p) => p.paint(shape([[74, 58], [92, 56], [94, 96], [76, 98]], { round: 0.15 }), R, { tone: 0.7 }).paint(shape([[79, 64], [88, 63], [89, 90], [80, 91]], { round: 0.05 }), G, { tone: 1.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.4 : 0.2) });
const wine = (p) => p.paint(curve([[74, 78], [92, 78], [90, 92], [83, 95], [76, 92]]), W, { tone: 0.6 }).paint(ellipse(83, 78, 9, 3), W, { tone: 1.2 }).paint(ellipse(83, 78, 7, 2), INK.sand, { tone: 0.6 });

// ---- 되풀이되는 모습

const grey = { hair: INK.iron }, white = { hair: INK.silver };
// 금나라 사람. 밀어 올린 이마 또는 여우 꼬리 투구
const steppe = (more) => person({ skin: T, frame: [22, 74, 14], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 12, lip: 4, wear: scaled(I, H), hat: foxed(), ...more });
const guest = (more) => person({ skin: T, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, wear: scaled(S, INK.yuejia), hat: strap(S), ...more });
const outlaw = (more) => person({ skin: T, frame: [22, 74, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', nose: 12, beard: 3, lip: 4, wear: plate(L), hat: wrapped(L), ...more });

export const YUEFEI = {
  // 악비와 그 식구, 장수들
  yuefei: person({ skin: F, frame: [23, 76, 15], brow: 1.1, open: 4, thick: 4, mouth: 'calm', nose: 12, chin: 4, lip: 5, wear: maned(S, W), hat: phoenix, over: longSpear }),
  yueyun: person({ skin: F, frame: [20, 71, 12], brow: 1.3, open: 6, thick: 3, mouth: 'smile', nose: 9, wear: maned(S, Y), hat: braided(R), over: hammers }),
  yuelei: person({ skin: F, frame: [19, 71, 11], brow: -0.6, open: 5, thick: 3, mouth: 'calm', nose: 10, wear: hemp(C, W), hat: soft(C), over: wine }),
  yuefan: guest({ skin: F, frame: [20, 73, 12], brow: 0.6, open: 5, mouth: 'smile', hat: turban(), over: spear }),
  yueMother: person({ skin: F, frame: [20, 73, 11], brow: -0.5, open: 4, mouth: 'smile', nose: 10, lash: true, ...grey, wear: hemp(V, C), hat: both(bun({ cloth: INK.sand }), wrinkles), over: medicine }),
  wanggui: guest({ skin: J2, frame: [22, 75, 13], brow: 1, thick: 4, chin: 4, lip: 4, wear: maned(S), hat: crested({ metal: S }), over: spear }),
  xuqing: guest({ frame: [21, 75, 12], brow: 0.8, chin: 6, lip: 4, wear: plate(S), hat: turban(), over: axe }),
  tanghuai: guest({ skin: F, frame: [20, 72, 12], brow: -0.2, open: 5, mouth: 'smile', wear: scaled(G, Y), hat: crested({ metal: G, plume: V }), over: longSpear }),
  sunge: person({ skin: F, frame: [19, 75, 9], brow: 0.2, open: 3, mouth: 'calm', nose: 13, chin: 9, lip: 5, wear: hemp(N, C), hat: square(), over: brush }),
  campDoctor: person({ skin: T, frame: [20, 75, 10], brow: -0.5, open: 3, mouth: 'smile', nose: 13, chin: 12, lip: 6, ...grey, wear: hemp(INK.sand, V), hat: soft(V), over: medicine }),
  yueheng: guest({ frame: [21, 73, 12], brow: 1.6, lip: 3, under: bow, wear: scaled(L, Y), hat: turban(C) }),
  jiqian: guest({ skin: U, frame: [23, 73, 15], brow: 1.4, open: 5, thick: 5, mouth: 'smile', beard: 5, lip: 4, wear: quilted(L), hat: wrapped(), over: club }),
  zhangxian: guest({ skin: F, frame: [20, 76, 11], brow: 0.8, thick: 3, lip: 4, chin: 3, wear: mirror(G), hat: crested({ metal: G, plume: R }), over: sword }),
  yaozheng: guest({ frame: [22, 73, 14], brow: 0.6, mouth: 'smile', beard: 1, wear: quilted(Y), hat: strap(I), over: halberd }),
  fuqing: guest({ skin: J2, frame: [23, 75, 14], brow: 2.2, open: 5, thick: 5, mouth: 'smile', beard: 4, lip: 5, wear: maned(I, L), hat: iron(I, Y, G), over: axe }),
  wangwanYue: guest({ frame: [22, 76, 13], brow: 0.4, thick: 4, mouth: 'smile', chin: 5, lip: 4, wear: plate(I), hat: strap(S), over: spear }),
  fuxuan: guest({ skin: F, frame: [20, 74, 10], brow: 1, lip: 3, under: bow, wear: scaled(S, V), hat: turban(V), over: arrow }),
  yangzaixing: guest({ skin: F, frame: [21, 75, 12], brow: 2.2, open: 5, thick: 4, mouth: 'smile', nose: 13, wear: maned(W, A), hat: crested({ metal: W, plume: A, trim: S }), over: both(longSpear, scarred(36, 53)) }),
  niugao: guest({ skin: U, frame: [24, 74, 16], brow: 1.8, open: 6, thick: 5, mouth: 'smile', nose: 11, beard: 7, lip: 5, wear: maned(I), hat: iron(I, B, S), over: club }),
  dongxian: guest({ skin: J2, frame: [22, 74, 14], brow: 1.6, thick: 4, mouth: 'frown', beard: 2, lip: 4, wear: plate(I), hat: crested({ metal: I, plume: B }), over: halberd }),
  lishanYue: guest({ frame: [23, 74, 14], brow: 0.8, chin: 5, lip: 4, under: pole, wear: scaled(I, V), hat: iron(S, V, G) }),
  yupeng: person({ skin: F, frame: [19, 76, 9], brow: 0.8, open: 4, mouth: 'smile', nose: 13, chin: 6, lip: 4, wear: hemp(A, W), hat: square(), over: fan }),
  huangzuo: person({ skin: T, frame: [21, 75, 12], brow: 0.2, open: 4, thick: 3, mouth: 'calm', nose: 12, beard: 1, lip: 4, wear: quilted(D), hat: turban(Y), over: oar }),
  yangqin: person({ skin: U, frame: [23, 73, 15], brow: 2, open: 5, thick: 5, mouth: 'smile', nose: 11, beard: 2, lip: 3, wear: vest, hat: wrapped(Y), over: javelins }),
  wanggang: guest({ skin: F, frame: [20, 72, 12], brow: 1.8, open: 5, mouth: 'shout', under: bow, wear: scaled(S, W), hat: crested({ metal: S, plume: Y }) }),
  huojian: guest({ frame: [22, 76, 13], brow: -0.4, thick: 4, chin: 7, lip: 5, ...grey, wear: maned(G), hat: crested({ metal: I, plume: W }), over: whip }),
  huqing: guest({ skin: J2, frame: [21, 73, 13], brow: 1.2, open: 5, mouth: 'smile', wear: quilted(INK.sand), hat: turban(), over: spear }),
  liruoxu: person({ skin: F, frame: [20, 76, 10], brow: 0.6, open: 3, mouth: 'calm', nose: 13, chin: 10, lip: 6, ...grey, wear: round(V), hat: longWings(INK.iron), over: scroll }),
  chencui: guest({ frame: [22, 76, 13], brow: 0.6, thick: 4, mouth: 'frown', beard: 6, lip: 5, ...grey, wear: plate(S), hat: iron(S, R, G), over: sword }),
  liangxing: outlaw({ brow: 1, mouth: 'smile', wear: quilted(V), hat: turban(R), over: torch }),
  // 금나라
  wuzhu: steppe({ skin: F, frame: [23, 77, 14], brow: 2, thick: 4, mouth: 'smile', nose: 14, beard: 4, lip: 6, wear: maned(G, J), hat: foxed(G, R), over: axe }),
  iceSwordsman: steppe({ brow: 2.2, open: 5, mouth: 'shout', beard: 3, hat: furry(L), over: sword }),
  caozhouCaptain: steppe({ under: pole, beard: 2, hat: spiked(I, J) }),
  ahlibie: steppe({ frame: [23, 74, 15], brow: 1, beard: 5, wear: coatY(J, L), hat: capped(B, H, G), over: axe }),
  jinStandard: steppe({ skin: F, frame: [21, 73, 13], open: 5, wear: plate(I), hat: foxed(S), over: flag(J) }),
  wangsuo: steppe({ frame: [21, 76, 12], brow: 1.2, chin: 6, lip: 6, wear: scaled(S, J), hat: spiked(S, B), over: wand }),
  blackWind: steppe({ skin: U, frame: [24, 75, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 9, lip: 6, wear: maned(B, H), hat: foxed(B, S), over: axe }),
  tuobaYewu: steppe({ skin: J2, frame: [20, 77, 10], brow: 1, nose: 14, chin: 5, lip: 5, wear: coatY(L, J), hat: jurchen(), over: spear }),
  sishuiRider: steppe({ skin: F, frame: [20, 73, 12], brow: 1.8, open: 5, mouth: 'smile', wear: plate(S), hat: foxed(S, R), over: halberd }),
  zhuluCommander: steppe({ frame: [22, 75, 14], brow: 0.4, open: 5, beard: 1, wear: scaled(I, L), hat: capped(L, H, S), over: torch }),
  majiaVanguard: steppe({ skin: J2, brow: 2.2, open: 5, mouth: 'shout', beard: 2, wear: maned(I, J), hat: spiked(I, R), over: sword }),
  wangquanJin: steppe({ skin: F, frame: [21, 74, 12], brow: -0.4, open: 5, nose: 11, lip: 3, wear: quilted(J), hat: iron(I, J, S), over: ropes }),
  qingshuiCommander: steppe({ frame: [22, 76, 13], brow: 1.4, chin: 7, lip: 5, ...grey, wear: coatY(A, G), hat: capped(A, W, G), over: spear }),
  niutouCommander: steppe({ frame: [24, 73, 16], brow: -0.8, open: 6, mouth: 'shout', beard: 2, wear: plate(I), hat: jurchen(S), over: lanternS }),
  gaoTaibao: steppe({ skin: J2, frame: [23, 76, 15], brow: 1.8, beard: 7, lip: 6, wear: scaled(G, H), hat: foxed(G), over: halberd }),
  nanbaCommander: steppe({ skin: U, frame: [21, 74, 13], brow: 2, open: 3, mouth: 'smile', lip: 5, under: bow, wear: coatY(B, J), hat: furry(J) }),
  longhuKing: steppe({ skin: F, frame: [23, 77, 14], brow: 1.6, thick: 4, beard: 8, lip: 6, ...grey, wear: maned(G, B), hat: foxed(S, G), over: halberd }),
  gaitianKing: steppe({ frame: [24, 75, 16], brow: 1.2, thick: 5, mouth: 'smile', beard: 6, lip: 5, wear: maned(I, R), hat: foxed(I, R), over: club }),
  hanchang: steppe({ skin: T, frame: [21, 76, 12], brow: 1.4, chin: 4, lip: 5, under: bow, wear: scaled(S, B), hat: iron(S, J, G), over: eyePatch }),
  alidaBeijin: steppe({ skin: J2, frame: [22, 73, 14], brow: 2, open: 5, mouth: 'shout', lip: 3, wear: plate(S), hat: jurchen(), over: longSpear }),
  liuheJin: steppe({ skin: F, frame: [22, 74, 14], brow: 0.2, open: 4, beard: 3, lip: 5, wear: coatY(R, H), hat: capped(R, H, G), over: sword }),
  luzhouCommander: steppe({ frame: [22, 76, 13], brow: 0.8, open: 5, mouth: 'frown', beard: 4, wear: scaled(I, Q), hat: spiked(S, Q), over: spear }),
  jinSpy: steppe({ skin: F, frame: [18, 73, 9], brow: -1, open: 6, mouth: 'smile', nose: 10, lip: 2, wear: hemp(L, INK.sand), hat: turban(L), over: letter }),
  bookScholar: person({ skin: F, frame: [19, 76, 9], brow: 0.8, open: 3, mouth: 'smile', nose: 14, chin: 7, lip: 4, wear: hemp(INK.stone, W), hat: soft(B), over: book }),
  // 제나라
  licheng: outlaw({ skin: J2, frame: [23, 76, 14], brow: 2.2, thick: 5, mouth: 'smile', beard: 4, wear: maned(I, Q), hat: iron(I, Q, G), over: twinSwords }),
  jingchao: outlaw({ skin: U, frame: [25, 75, 17], brow: 2.4, open: 5, thick: 5, beard: 8, lip: 6, wear: plate(I), hat: iron(I, R, S), over: club }),
  liujiQi: person({ skin: F, frame: [19, 75, 9], brow: 1.4, open: 3, mouth: 'frown', nose: 13, chin: 6, lip: 4, wear: round(Q), hat: longWings(), over: quill }),
  gaozhong: outlaw({ frame: [22, 75, 13], brow: 0.8, mouth: 'frown', beard: 2, wear: scaled(S, Q), hat: strap(S, Q), over: spear }),
  // 도적과 떠도는 군대
  taojun: outlaw({ skin: U, brow: 2.4, beard: 5, wear: vest, hat: messy, over: axe }),
  jiajin: outlaw({ skin: F, frame: [19, 73, 10], brow: 1.6, mouth: 'smile', beard: null, wear: patched(INK.sand), hat: turban(L), over: crossbow }),
  wangshan: outlaw({ skin: J2, frame: [23, 77, 14], brow: 1.8, mouth: 'smile', beard: 6, lip: 5, wear: maned(L), hat: iron(I, INK.bandit, G), over: halberd }),
  zhangyong: outlaw({ frame: [24, 74, 16], brow: 0.6, mouth: 'smile', beard: 4, wear: scaled(I, INK.bandit), hat: turban(INK.bandit), over: spear }),
  yizhangqing: person({ skin: F, frame: [20, 72, 11], brow: 1.6, open: 5, thick: 3, mouth: 'smile', nose: 10, lash: true, wear: mirror(S), hat: both(bun({ high: true, cloth: R }), braided(R)), over: twinSwords }),
  sunsheng: outlaw({ frame: [21, 73, 13], brow: -0.6, open: 6, beard: null, lip: 2, wear: patched(L), hat: wrapped(INK.sand), over: club }),
  sunqing: outlaw({ skin: J2, frame: [20, 75, 11], brow: 1.4, beard: null, chin: 4, wear: hemp(L, INK.bandit), hat: turban(INK.sand), over: spear }),
  qifang: outlaw({ skin: F, frame: [20, 77, 10], brow: 2, open: 3, mouth: 'smile', beard: null, chin: 4, wear: scaled(L, R), hat: strap(I, R), over: crossbow }),
  majin: outlaw({ skin: J2, frame: [22, 74, 14], brow: 2.4, beard: 1, wear: maned(I, L), hat: iron(I, L, S), over: halberd }),
  majinVanguard: outlaw({ frame: [23, 72, 15], brow: 1, beard: 2, wear: quilted(L), hat: strap(I, L), over: axe }),
  zhaowan: outlaw({ skin: U, frame: [21, 76, 12], brow: 1.8, open: 6, beard: null, lip: 5, wear: plate(L), hat: turban(B), over: sword }),
  taipingKeeper: outlaw({ skin: F, frame: [23, 73, 15], brow: -0.8, open: 6, beard: 2, wear: quilted(INK.stone), hat: messy, over: lanternS }),
  wangyuanCao: outlaw({ frame: [22, 76, 13], brow: 1.4, mouth: 'frown', beard: 5, ...grey, wear: scaled(I, L), hat: iron(I, INK.stone, G), over: spear }),
  hanshunfu: outlaw({ skin: J2, frame: [23, 73, 15], brow: -0.4, open: 3, mouth: 'smile', beard: 1, wear: vest, hat: topknot(INK.hair), over: wine }),
  caocheng: outlaw({ skin: T, frame: [24, 77, 15], brow: 1.8, thick: 5, mouth: 'frown', beard: 9, lip: 6, wear: maned(G, L), hat: crested({ metal: I, plume: L }), over: sword }),
  pengyou: outlaw({ skin: U, frame: [22, 74, 14], brow: 2.2, mouth: 'smile', beard: 2, wear: mirror(I), hat: braided(INK.bandit), over: longSpear }),
  lidongtian: outlaw({ skin: F, frame: [19, 76, 9], brow: 1.6, open: 3, mouth: 'calm', beard: null, chin: 9, under: bow, wear: hemp(V, L), hat: bamboo() }),
  gushiChief: outlaw({ skin: J2, frame: [23, 74, 15], brow: 1.2, open: 5, beard: 6, wear: patched(V), hat: wrapped(V), over: axe }),
  // 동정호의 양요군
  yangyao: person({ skin: T, frame: [21, 73, 13], brow: 2, open: 5, thick: 4, mouth: 'smile', nose: 12, lip: 3, wear: maned(L, D), hat: braided(D), over: oar }),
  zhongyi: person({ skin: F, frame: [19, 71, 11], brow: -0.8, open: 5, mouth: 'frown', nose: 10, wear: round(INK.yellow), hat: longWings(), over: scroll }),
  quancong: person({ skin: U, frame: [22, 74, 14], brow: 1.6, open: 5, thick: 4, mouth: 'shout', nose: 11, beard: 3, wear: quilted(D), hat: bamboo(INK.sand), over: javelins }),
  liushen: person({ skin: J2, frame: [22, 75, 13], brow: 0.4, open: 4, thick: 3, mouth: 'frown', nose: 12, chin: 5, lip: 4, wear: patched(D), hat: turban(D), over: axe }),
  // 이야기 속의 사람들
  zhoutong: person({ skin: T, frame: [20, 77, 10], brow: 1, open: 3, thick: 4, mouth: 'smile', nose: 14, chin: 14, lip: 7, ...white, under: bow, wear: hemp(V, INK.sand), hat: both(topknot(INK.silver), wrinkles), over: arrow }),
  zongze: person({ skin: F, frame: [21, 78, 11], brow: 1.6, open: 3, thick: 5, mouth: 'frown', nose: 14, chin: 15, lip: 8, ...white, wear: maned(G, R), hat: both(crested({ metal: G, plume: W }), wrinkles), over: scroll }),
  zhangsuo: person({ skin: F, frame: [20, 76, 10], brow: 0.4, open: 4, mouth: 'smile', nose: 13, chin: 8, lip: 5, wear: round(R), hat: longWings(), over: brush }),
  wangyan: guest({ skin: J2, frame: [22, 76, 13], brow: 2, thick: 5, mouth: 'frown', chin: 5, lip: 5, wear: maned(S), hat: iron(S, R, S), over: marked }),
  duchong: person({ skin: F, frame: [23, 74, 15], brow: -0.8, open: 3, mouth: 'frown', nose: 11, chin: 5, lip: 5, wear: round(INK.byzantium), hat: longWings(), over: letter }),
  yixingElder: person({ skin: T, frame: [19, 75, 9], brow: -0.8, open: 3, mouth: 'smile', nose: 13, chin: 12, lip: 6, ...white, wear: hemp(A, C), hat: both(square(L), wrinkles), over: smokingBowl }),
  gaozong: person({ skin: F, frame: [20, 77, 10], brow: -0.2, open: 3, mouth: 'calm', nose: 14, chin: 5, lip: 4, wear: round(R), hat: longWings(), over: brush }),
  hanshizhong: guest({ skin: J2, frame: [23, 77, 14], brow: 1.4, thick: 5, mouth: 'calm', beard: 5, lip: 6, ...grey, wear: maned(G, V), hat: crested({ metal: G, plume: V, wing: true }), over: sword }),
  zhangjunMinister: person({ skin: F, frame: [21, 76, 11], brow: 0.8, open: 4, mouth: 'smile', nose: 13, chin: 9, lip: 6, wear: round(INK.byzantium), hat: longWings(), over: scroll }),
  zhangjunGeneral: guest({ skin: T, frame: [24, 75, 16], brow: 1, open: 3, thick: 4, mouth: 'smile', beard: 1, lip: 5, ...grey, wear: maned(G, B), hat: crested({ metal: I, plume: B }), over: ledger }),
  qinhui: person({ skin: F, frame: [18, 78, 8], brow: 1.8, open: 2, mouth: 'smile', nose: 15, chin: 7, lip: 5, wear: round(INK.byzantium), hat: longWings(), over: goldPlate }),
  moqixie: person({ skin: T, frame: [19, 74, 9], brow: 2.2, open: 3, mouth: 'smile', nose: 12, lip: 3, chin: 2, wear: round(V), hat: longWings(), over: letter }),
  hezhu: person({ skin: F, frame: [20, 76, 11], brow: -0.4, open: 4, mouth: 'frown', nose: 13, chin: 8, lip: 5, ...grey, wear: round(V), hat: longWings(INK.iron), over: quill }),
  weishun: person({ skin: T, frame: [21, 74, 12], brow: -0.8, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 1, wear: hemp(INK.stone, L), hat: turban(B), over: both(keys, tears) }),
  ganzhouElder: person({ skin: T, frame: [19, 74, 9], brow: -0.8, open: 3, mouth: 'smile', nose: 12, chin: 10, lip: 5, ...white, wear: hemp(V, INK.sand), hat: both(bamboo(), wrinkles), over: staff }),
  henanElder: person({ skin: T, frame: [20, 75, 10], brow: -1, open: 4, mouth: 'frown', nose: 13, chin: 13, lip: 6, ...white, wear: patched(INK.stone), hat: both(turban(C, INK.silver), wrinkles), over: tears }),
  henanWoman: person({ skin: F, frame: [20, 72, 11], brow: -0.9, open: 5, mouth: 'frown', nose: 10, lash: true, wear: hemp(INK.byzantium, C), hat: bun({ cloth: C }), over: smokingBowl }),
};
