import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { goldTag, script } from './portraits-aguda.js';
import { arrow, javelins, whip } from './portraits-belisarius.js';
import { bow, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person } from './portraits-goryeo.js';
import { axe, band, coiffure, deep, halberd, hemp, maidHair } from './portraits-guanyiwu.js';
import { coins, furred, poem } from './portraits-guoziyi.js';
import { blade, cup, kingCrown, map, slips } from './portraits-hanxin.js';
import { chisel, cone, felted, iron, loose, pelts } from './portraits-huoqubing.js';
import { cowl, dome, gauze, herbs, longSword, paired, plank, reins, windHood, wine } from './portraits-liuyu.js';
import { banded, pouch } from './portraits-qijiguang.js';
import { book, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { brush, oar } from './portraits-wanggeon.js';
import { strands } from './portrait-parts.js';
import { bamboo, bun, coatY, flag, imperial, letter, messy, patched, quilted, ropes, staff, tears, torch } from './portraits-zhuyuanzhang.js';

// 양소 편의 인물. 양소의 수염이 아름답고 모습이 우람했다는 말은 『수서』에, 고연종의 몸이 뚱뚱했다는 말은 『자치통감』에 나온다.
// 북조의 바람막이 모자와 두 쪽 갑옷, 진나라의 옻칠한 비단 관은 남북조의 흙인형에서 떠올렸다. 한 사람 한 사람의 얼굴과 옷, 손에 든 것은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver;
const P = INK.sui, X = INK.beiqi, O = INK.chen, Z = INK.jiangnan, M = INK.hanwang, Q = INK.turk;
const grey = { hair: I }, white = { hair: E };

// ---- 머리에 쓴 것

const black = (cloth = B, trim = null) => (p) => putou(p, cloth, trim);
const wing = (metal = S, plume = R, trim = G) => (p) => wingHelm(p, metal, plume, trim);
const strap = (metal = I, plume = M) => (p) => strapHelm(p, metal, plume);

// ---- 옷과 손에 든 것

// 무제가 내린 대나무 채찍. 마디가 있고 끝에 붉은 술을 달았다
const bambooWhip = (p) => {
  p.paint(limb(80, 104, 2.6, 88, 34, 1.8), INK.bamboo, { tone: 0.9, detail: (x, y) => (Math.floor(y) % 11 === 0 ? -1.6 : 0.3) });
  p.paint(limb(80, 98, 3.2, 81, 88, 3.2), L, { tone: 0.6 }).paint(curve([[86, 34], [90, 34], [94, 48], [90, 56], [87, 46]]), R, { tone: 1, detail: strands });
};
// 반쪽 구리거울
const halfMirror = (left) => (p) => {
  const side = left ? -1 : 1;
  p.paint(ellipse(80, 84, 15, 15), G, { clip: (x, y) => (x - 80 + Math.sin(y * 0.9) * 1.6) * side > 0, tone: 0.7 }).paint(ellipse(80, 84, 11.5, 11.5), E, { clip: (x, y) => (x - 80 + Math.sin(y * 0.9) * 1.6) * side > 1.4, tone: 1.4, detail: (x, y) => (Math.abs(x + y - 158) < 2.4 ? 1.6 : 0.1) });
};
// 가슴에 드리운 넓은 수염을 한 번 더 빗어 내린다
const greatBeard = (ink) => (p) => { for (const [x, w] of [[40, 4], [46, 5], [53, 4.4]]) p.paint(curve([[x - w, 72], [x + w, 72], [x + w * 0.7, 88], [x + 1, 98], [x - w * 0.8, 86]]), ink, { tone: 0.5, detail: strands }); };
const bambooTube = (p) => { p.paint(limb(72, 98, 5.4, 88, 64, 5.4), INK.bamboo, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.5 - y) % 13 === 0 ? -1.4 : 0.2) }).paint(ellipse(88.6, 62, 5.4, 3, -24), B, { tone: 0.4 }).paint(shape([[86, 62], [93, 60], [95, 48], [88, 50]], { round: 0.1 }), C, { tone: 1.2 }); };
const medicine = (p) => { cup(p); for (const x of [76, 84]) p.paint(curve([[x, 74], [x - 3, 68], [x + 2, 62], [x - 1, 55], [x + 4, 62], [x, 68], [x + 3, 74]]), W, { tone: 1.2 }); };
const broom = (p) => p.paint(limb(84, 30, 1.8, 80, 84, 1.8), L, { tone: 0.8 }).paint(curve([[76, 80], [85, 80], [94, 104], [68, 104]]), D, { tone: 0.6, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.3 : 0.3) });
const ingots = (p) => { for (const [x, y] of [[74, 94], [88, 94], [81, 84]]) p.paint(shape([[x - 8, y - 4], [x - 4, y - 7], [x + 4, y - 7], [x + 8, y - 4], [x + 5, y + 4], [x - 5, y + 4]], { round: 0.2 }), G, { tone: 1.1 }); };
const jade = (p) => { p.paint(shape([[74, 62], [86, 60], [90, 94], [78, 97]], { round: 0.15 }), C, { tone: 1.1 }); };

// ---- 묶음

const sui = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: mirror(S, G), hat: wing(S, P), ...more });
const zhou = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: paired(S), hat: windHood(N), ...more });
const lord = (more) => person({ skin: F, frame: [20, 75, 10], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: round(P), hat: black(), ...more });
const qi = (more) => person({ skin: T, frame: [23, 74, 14], brow: 1.5, open: 4, thick: 4, mouth: 'frown', nose: 13, chin: 3, lip: 4, wear: paired(I, X), hat: windHood(X), ...more });
const chen = (more) => person({ skin: F, frame: [22, 75, 12], brow: 1.1, open: 4, thick: 3, mouth: 'frown', nose: 12, chin: 5, lip: 4, wear: paired(S, O), hat: dome(S, O), ...more });
const south = (more) => person({ skin: U, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 11, chin: 3, lip: 3, wear: hemp(Z), hat: bamboo(INK.bamboo), ...more });
const turk = (more) => person({ skin: J, frame: [23, 74, 14], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 14, chin: null, beard: 2, lip: 5, wear: felted(Q, G), hat: furred(Q, H, R), ...more });
const han = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: 5, lip: 4, wear: mirror(I, M), hat: strap(), ...more });
const woman = (more) => person({ skin: F, frame: [20, 72, 11], brow: 0.2, open: 5, thick: 1, mouth: 'calm', nose: 11, lash: true, ...more });

export const YANGSU = {
  // 가슴까지 드리운 아름다운 수염과 금빛 날개 투구, 자줏빛 전포, 대나무 채찍
  yangsu: person({
    skin: F, frame: [22, 76, 12], brow: 1.3, open: 4, thick: 4, mouth: 'smile', nose: 14, chin: 14, beard: null, lip: 9,
    wear(p, team) { mirror(S, G)(p, team); p.paint(curve([[2, 104], [6, 86], [22, 74], [32, 74], [22, 90], [20, 104]]), P, { tone: 0.9, detail: strands }).paint(curve([[94, 104], [90, 86], [74, 74], [64, 74], [74, 90], [76, 104]]), P, { tone: 0.5, detail: strands }); },
    hat: wing(G, P, S), over: both(greatBeard(INK.hair), bambooWhip),
  }),
  fatherVeteran: zhou({ skin: U, frame: [22, 76, 12], brow: 0.6, open: 3, mouth: 'smile', chin: 7, ...grey, wear: paired(I, L), hat: both(banded(L), wrinkles), over: both(scarred(32, 52), spear) }),
  yuwenxian: zhou({ skin: F, frame: [21, 75, 12], brow: 0.8, open: 5, nose: 14, chin: 5, wear: paired(G, N), hat: windHood(N, W, G), over: longSword }),
  liangshiyan: zhou({ skin: J, frame: [24, 76, 14], brow: 1.8, chin: null, beard: 7, ...grey, wear: paired(I, B), hat: both(dome(I, B), wrinkles), over: halberd }),
  yuwenxinZhou: zhou({ skin: T, frame: [23, 75, 14], brow: 1.6, open: 5, mouth: 'shout', chin: null, beard: 4, wear: paired(S, J), hat: dome(S, J), over: whip }),
  duanwenzhen: zhou({ skin: F, frame: [20, 74, 11], brow: 1.2, open: 5, mouth: 'smile', chin: null, lip: 3, wear: paired(S, A), hat: dome(S, A), over: pole }),
  wangguiZhou: zhou({ skin: T, frame: [21, 76, 11], brow: 2, open: 4, nose: 14, chin: 7, wear: paired(I, K), hat: windHood(K, H), over: ropes }),
  weixiaokuan: zhou({ skin: T, frame: [20, 77, 10], brow: -0.2, open: 3, mouth: 'smile', chin: 12, lip: 7, ...white, wear: deep(N, W), hat: both(folded(N), wrinkles), over: map }),
  // 나무에서 떨어져 다친 뒤로 수염이 나지 않은 아우
  yangyue: lord({ frame: [18, 74, 9], brow: 0.6, open: 3, thick: 2, mouth: 'smile', nose: 13, chin: null, beard: null, lip: null, wear: round(N), hat: black(B, G), over: slips }),
  junyiSui: person({ skin: T, frame: [20, 75, 11], brow: -0.8, open: 3, thick: 3, mouth: 'calm', nose: 12, chin: 9, lip: 5, ...grey, wear: hemp(C), hat: both(folded(V), wrinkles), over: both(herbs, pouch) }),
  liurenen: sui({ skin: J, frame: [23, 75, 14], brow: 1.4, chin: null, beard: 4, wear: mirror(I, L), hat: wing(I, L), over: spear }),
  wangchangxi: sui({ skin: U, frame: [22, 73, 14], brow: 1.8, open: 5, mouth: 'shout', chin: null, lip: 3, wear: scaled(L, V), hat: iron(I, V), over: blade }),
  lianSui: sui({ skin: F, frame: [20, 75, 11], brow: 0.8, open: 4, nose: 14, chin: 6, wear: mirror(S, N), hat: iron(S, N), over: sword }),
  badan: person({ skin: U, frame: [22, 72, 14], brow: 1.4, open: 5, thick: 4, mouth: 'smile', nose: 10, chin: null, lip: null, wear: pelts, hat: both(loose(R), band(R)), under: bow, over: arrow }),
  wuyaPilot: person({ skin: U, frame: [22, 75, 13], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 11, chin: 6, lip: 5, ...grey, wear: patched(N), hat: both(banded(P), wrinkles), over: oar }),
  shiwansui: sui({ skin: J, frame: [24, 74, 16], brow: 1.8, open: 5, thick: 5, mouth: 'smile', chin: null, beard: 5, wear: mirror(I, R), hat: wing(I, R), under: bow, over: bambooTube }),
  laihuer: sui({ skin: T, frame: [23, 73, 14], brow: 1, open: 5, mouth: 'smile', chin: 2, wear: mirror(S, A), hat: iron(S, A), over: torch }),
  duyanSui: sui({ skin: T, frame: [21, 76, 12], brow: 1.4, open: 3, chin: 6, wear: mirror(L, V), hat: strap(L, V), over: spear }),
  huangfuji: lord({ skin: T, frame: [18, 77, 8], brow: -0.6, open: 5, mouth: 'smile', chin: 8, ...grey, wear: mirror(I, C), hat: both(black(B), wrinkles), over: sword }),
  fengdeyi: lord({ frame: [21, 75, 11], brow: -0.6, open: 3, mouth: 'smile', nose: 12, chin: 4, wear: round(V), hat: black(B, E), over: brush }),
  yangxuangan: sui({ skin: F, frame: [23, 74, 14], brow: 1.6, open: 5, thick: 4, nose: 14, chin: 6, lip: 5, wear: mirror(G, P), hat: wing(S, W), over: longSword }),
  zhouluohou: sui({ skin: T, frame: [23, 76, 13], brow: 0.8, open: 4, chin: null, beard: 6, ...grey, wear: mirror(S, O), hat: both(dome(S, O), wrinkles), over: reins }),
  licheSui: sui({ skin: J, frame: [21, 75, 12], brow: 1.6, chin: 3, wear: mirror(I, Y), hat: wing(I, Y), over: pole }),
  liangmo: sui({ skin: U, frame: [25, 73, 17], brow: 1.8, open: 4, thick: 5, mouth: 'smile', chin: null, beard: 2, wear: both(scaled(I, B), pelts), hat: iron(I, B), over: axe }),
  zhangsunsheng: sui({ skin: F, frame: [20, 74, 11], brow: 1.2, open: 4, nose: 14, chin: 3, wear: mirror(S, W), hat: iron(S, W), under: bow, over: arrow }),
  qimin: turk({ skin: T, frame: [21, 74, 12], brow: -0.8, open: 5, thick: 2, mouth: 'calm', beard: 1, wear: felted(P, G), hat: furred(P, W, G), over: goldTag }),
  zhangxutuo: sui({ skin: J, frame: [25, 75, 16], brow: 2, open: 4, thick: 5, chin: null, beard: 3, wear: mirror(B, R), hat: wing(B, R), over: halberd }),
  // 북제
  heyinCaptain: qi({ skin: J, beard: 4, chin: null, over: spear }),
  yuxianggui: qi({ skin: F, frame: [23, 76, 13], brow: 0.6, open: 5, chin: 6, wear: paired(G, X), over: sword }),
  gaoanahong: qi({ skin: F, frame: [23, 73, 15], brow: -0.8, open: 4, thick: 2, mouth: 'smile', chin: 2, wear: coatY(X, G, H), hat: windHood(X, H), over: wine }),
  gaowei: qi({ skin: F, frame: [19, 73, 9], brow: -0.6, open: 6, thick: 2, mouth: 'calm', chin: null, lip: 2, wear: paired(G, R), hat: windHood(R, W, G), over: (p) => { p.paint(curve([[64, 100], [70, 78], [82, 70], [92, 82], [94, 104]]), J, { tone: 0.6 }).paint(ellipse(80, 78, 9, 8), G, { tone: 1 }).paint(ellipse(80, 78, 3, 3), R, { tone: 1.2 }); } }),
  luonvCaptain: qi({ skin: U, frame: [22, 74, 13], brow: 2, mouth: 'shout', chin: null, beard: 1, wear: quilted(X), hat: banded(X), over: halberd }),
  // 앞으로는 엎어지고 뒤로는 누운 듯 뚱뚱한 몸
  gaoyanzong: qi({ skin: F, frame: [28, 77, 21], brow: 1.6, open: 5, thick: 4, mouth: 'shout', chin: null, beard: 1, lip: 4, wear: paired(G, X), hat: dome(G, X), over: pole }),
  moduolou: qi({ skin: J, frame: [23, 75, 14], brow: 2.2, chin: null, beard: 6, wear: paired(B, R), hat: dome(B, R), over: spear }),
  murongsanzang: qi({ skin: F, frame: [21, 74, 12], brow: 1, open: 5, nose: 15, chin: null, beard: 1, wear: paired(S, X), hat: windHood(X, null, E), over: longSword }),
  // 남쪽의 진나라
  wumingche: chen({ skin: T, frame: [22, 77, 12], brow: 0.8, open: 3, chin: 13, lip: 7, ...white, wear: paired(G, O), hat: both(dome(G, W), wrinkles), over: map }),
  xiaomohe: chen({ skin: J, frame: [26, 75, 17], brow: 2.2, open: 5, thick: 5, mouth: 'shout', chin: null, beard: 7, ...grey, wear: paired(I, O), hat: both(dome(I, R), wrinkles), over: both(scarred(35, 53), pole) }),
  fanyiChen: chen({ frame: [21, 76, 11], brow: 1.4, chin: 6, wear: paired(S, V), over: scroll }),
  xuyiCaptain: chen({ skin: T, brow: 1.6, chin: 3, wear: paired(L, O), hat: dome(L, O), over: spear }),
  zhongliCaptain: chen({ skin: U, frame: [23, 74, 14], brow: 1.8, chin: null, beard: 3, wear: paired(I, A), hat: iron(I, O), over: halberd }),
  qixin: chen({ skin: T, frame: [23, 74, 14], brow: 0.4, open: 6, mouth: 'shout', chin: null, beard: 2, wear: paired(S, V), hat: dome(S, V), over: flag(V) }),
  luzhongsu: chen({ skin: J, frame: [22, 76, 13], brow: 2, open: 3, nose: 14, chin: 7, wear: paired(B, O), hat: dome(B, O), over: ropes }),
  jingmenCaptain: chen({ skin: U, frame: [22, 73, 13], brow: 1.2, open: 3, chin: null, lip: 3, wear: quilted(O), hat: banded(O), under: bow, over: arrow }),
  yuwenzhou: zhou({ skin: F, frame: [22, 74, 13], brow: 2, open: 5, mouth: 'shout', chin: 3, wear: paired(S, R), hat: windHood(R, H), over: sword }),
  // 강남의 봉기군
  zhumowen: south({ skin: T, frame: [24, 74, 15], brow: 1, open: 5, mouth: 'smile', wear: scaled(L, Z), hat: dome(I, Z), over: oar }),
  gushixing: south({ skin: F, frame: [20, 76, 10], brow: 1.6, chin: 7, wear: deep(Z, W), hat: gauze(Z), over: sword }),
  baoqian: south({ skin: J, brow: 2.2, open: 5, mouth: 'shout', chin: null, beard: 3, wear: scaled(I, Z), hat: iron(I, Z), over: pole }),
  yelve: south({ frame: [23, 74, 15], brow: 1.8, open: 5, beard: 1, chin: null, wear: patched(Z), hat: cowl(Z, L), over: axe }),
  shenxuankuai: south({ skin: F, frame: [19, 75, 9], brow: 1.4, open: 4, thick: 2, nose: 13, chin: 5, wear: paired(S, Z), hat: gauze(Z, V), over: scroll }),
  lumengsun: south({ skin: U, frame: [25, 73, 17], brow: 2, thick: 5, mouth: 'shout', chin: null, beard: 5, wear: quilted(Z), hat: messy, over: blade }),
  shenxue: south({ skin: T, frame: [22, 76, 12], brow: 1.6, chin: 6, ...grey, wear: coatY(L, Z, H), hat: both(cowl(L, Z), wrinkles), over: halberd }),
  shenneng: south({ skin: T, frame: [20, 73, 11], brow: 1, open: 3, mouth: 'smile', chin: null, wear: hemp(L), hat: cowl(V, L), under: bow, over: arrow }),
  gaozhihui: south({ skin: J, frame: [22, 76, 12], brow: 1.4, open: 3, mouth: 'smile', nose: 14, chin: 9, lip: 6, wear: paired(G, Z), hat: gauze(A, G), over: map }),
  caidaoren: south({ skin: T, frame: [21, 77, 11], brow: 0.4, open: 5, chin: 11, lip: 6, ...grey, wear: deep(J, Z), hat: both(folded(Z), wrinkles), over: staff }),
  wangwenjin: south({ skin: T, frame: [24, 75, 15], brow: 1.2, open: 5, mouth: 'smile', chin: 5, lip: 5, wear: deep(Y, Z), hat: kingCrown(B, W), over: sword }),
  shenxiaoche: south({ skin: U, frame: [22, 74, 13], brow: 2, open: 4, chin: null, beard: 2, wear: scaled(L, A), hat: cowl(A, Z), over: javelins }),
  linhaiChief: south({ skin: U, frame: [20, 74, 11], brow: 1.6, open: 3, chin: 4, wear: both(patched(V), pelts), under: bow, over: arrow }),
  wangguoqing: south({ skin: T, frame: [25, 74, 16], brow: 0.2, open: 6, mouth: 'frown', chin: 4, wear: mirror(G, Z), hat: strap(G, Z), over: coins }),
  // 돌궐
  datou: turk({ skin: J, frame: [24, 76, 15], brow: 1.8, open: 4, thick: 5, mouth: 'smile', beard: 6, lip: 6, wear: both(scaled(G, Q), pelts), hat: furred(R, W, G), under: bow, over: whip }),
  datouVan: turk({ skin: U, brow: 2.2, open: 5, mouth: 'shout', beard: 3, wear: scaled(I, Q), hat: iron(I, Q), over: spear }),
  awusili: turk({ skin: T, frame: [21, 75, 12], brow: 1, open: 3, mouth: 'smile', nose: 15, beard: 4, hat: cone(Q, G), under: bow, over: reins }),
  turkRear: turk({ skin: J, frame: [24, 74, 16], brow: 2, beard: 1, wear: scaled(L, Q), hat: furred(L, H, Q), over: scimitar }),
  turkRaider: turk({ skin: U, frame: [22, 73, 13], brow: 1.4, open: 5, mouth: 'shout', beard: 0, hat: cone(L, R), under: bow, over: arrow }),
  // 한왕 량의 군대
  hedangui: han({ skin: J, frame: [22, 74, 13], brow: 0.6, open: 6, mouth: 'shout', chin: null, beard: 4, hat: iron(I, M), over: spear }),
  wangdanHan: han({ skin: F, frame: [23, 75, 14], brow: -0.8, open: 6, mouth: 'calm', chin: 4, wear: mirror(S, M), hat: wing(S, M) }),
  zhaozikai: han({ frame: [24, 76, 15], brow: 1.8, chin: null, beard: 5, wear: mirror(G, M), hat: wing(G, M), over: halberd }),
  gaobiCaptain: han({ skin: U, frame: [23, 73, 15], brow: 2, mouth: 'shout', chin: null, beard: 1, wear: quilted(M), hat: banded(M), over: axe }),
  wangshizong: han({ skin: T, frame: [21, 75, 12], brow: 1.4, chin: 6, wear: mirror(I, R), hat: strap(I, R), over: blade }),
  yangliang: han({ skin: F, frame: [22, 73, 13], brow: 0.8, open: 5, thick: 3, nose: 13, chin: 2, lip: 3, wear: mirror(G, M), hat: wing(G, R), over: goldTag }),
  // 이야기에만 나오는 사람
  yangkuan: lord({ frame: [21, 77, 11], brow: -0.6, open: 3, mouth: 'smile', chin: 13, lip: 7, ...white, wear: deep(J, W), hat: both(gauze(J), wrinkles), over: staff }),
  niuhong: lord({ frame: [23, 74, 14], brow: -0.8, open: 5, mouth: 'smile', chin: 6, wear: round(A), over: book }),
  zhouwudi: lord({ skin: T, frame: [21, 75, 12], brow: 1.6, open: 4, thick: 3, nose: 14, chin: 9, lip: 6, wear: deep(N, G), hat: imperial() }),
  suiwendi: lord({ skin: T, frame: [23, 77, 14], brow: 1, open: 3, thick: 3, mouth: 'frown', nose: 14, chin: 8, lip: 6, ...grey, wear: round(Y), hat: both(black(B, G), wrinkles), over: script }),
  duguhou: woman({ frame: [21, 74, 11], brow: 0.8, open: 4, mouth: 'smile', nose: 13, ...grey, wear: deep(R, G), hat: both(coiffure(N, G), wrinkles) }),
  zhengshi: woman({ frame: [20, 72, 11], brow: 2, open: 5, mouth: 'frown', wear: deep(V, R), hat: coiffure(R, G), over: brush }),
  gaojiong: lord({ skin: T, frame: [21, 76, 11], brow: 0, open: 4, nose: 14, chin: 9, ...grey, wear: round(J), hat: both(black(B, G), wrinkles), over: scroll }),
  fieldNurse: person({ skin: U, frame: [21, 71, 13], brow: -1, open: 7, thick: 3, mouth: 'shout', nose: 9, chin: null, lip: null, wear: quilted(N), hat: messy, over: tears }),
  yongyeCarpenter: person({ skin: U, frame: [23, 75, 14], brow: 0, open: 4, thick: 4, mouth: 'smile', nose: 12, chin: 6, lip: 5, wear: patched(L), hat: banded(D), over: plank }),
  chenSoldier: person({ skin: T, frame: [20, 71, 12], brow: -0.6, open: 6, thick: 3, mouth: 'smile', nose: 10, chin: null, lip: 2, wear: quilted(O), hat: messy, over: medicine }),
  chenshubao: lord({ frame: [23, 74, 14], brow: -1, open: 3, mouth: 'smile', chin: 3, wear: deep(O, G), hat: gauze(O, G), over: wine }),
  lechang: woman({ frame: [18, 71, 10], brow: -1, open: 5, wear: deep(O, W), hat: coiffure(O, E), over: both(tears, halfMirror(true)) }),
  xudeyan: lord({ frame: [18, 73, 9], brow: -0.8, open: 5, mouth: 'calm', chin: 3, lip: 3, wear: hemp(K), hat: folded(K), over: halfMirror(false) }),
  jiangElder: person({ skin: U, frame: [19, 77, 9], brow: -0.8, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 11, lip: 6, ...white, wear: patched(Z), hat: both(bun({ cloth: L }), wrinkles), over: slips }),
  messengerBamboo: person({ skin: U, frame: [20, 71, 12], brow: -0.4, open: 6, thick: 2, mouth: 'smile', nose: 9, chin: null, lip: null, lash: true, wear: hemp(Z), hat: maidHair, over: bambooTube }),
  palaceMason: person({ skin: U, frame: [20, 74, 12], brow: -0.6, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: 3, lip: 3, wear: patched(K), hat: band(K), over: chisel }),
  yangyongSui: lord({ frame: [22, 74, 13], brow: 1.8, open: 5, thick: 3, mouth: 'shout', chin: 4, wear: round(R), hat: black(B, Y), over: ingots }),
  liuyuSui: lord({ skin: T, frame: [19, 76, 9], brow: 2.2, open: 4, mouth: 'frown', nose: 15, chin: 8, wear: round(N), hat: black(), over: jade }),
  liangpi: lord({ skin: T, frame: [20, 77, 10], brow: 1.6, open: 5, mouth: 'frown', chin: 10, ...grey, wear: round(V), hat: both(black(), wrinkles), over: letter }),
  wangtongSui: lord({ frame: [19, 73, 9], brow: -0.4, open: 4, mouth: 'smile', chin: 4, lip: 3, wear: hemp(C), hat: folded(L), over: slips }),
  xuedaoheng: lord({ frame: [20, 76, 10], brow: -1, open: 4, chin: 10, lip: 6, ...grey, wear: round(C), hat: both(black(), wrinkles), over: poem }),
  wangkuiHan: lord({ skin: T, frame: [19, 75, 9], brow: 1.8, open: 3, mouth: 'smile', nose: 15, chin: 7, wear: deep(M, B), hat: gauze(M), over: brush }),
  puzhouMerchant: person({ skin: T, frame: [24, 74, 16], brow: 0.2, open: 5, thick: 3, mouth: 'smile', nose: 12, chin: 3, lip: 5, wear: round(L), hat: black(L), over: coins }),
  campSoldier: person({ skin: T, frame: [21, 72, 12], brow: -1.2, open: 6, thick: 3, mouth: 'smile', nose: 10, chin: null, lip: 2, wear: quilted(P), hat: iron(I, P), over: letter }),
  gravekeeper: person({ skin: U, frame: [20, 77, 10], brow: -0.8, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 9, lip: 6, ...white, wear: patched(D), hat: both(bun({ cloth: D }), wrinkles), over: broom }),
};
