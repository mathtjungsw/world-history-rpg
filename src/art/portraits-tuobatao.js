import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, javelins, whip } from './portraits-belisarius.js';
import { bow, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person } from './portraits-goryeo.js';
import { axe, band, deep, halberd, hemp } from './portraits-guanyiwu.js';
import { blade, slips } from './portraits-hanxin.js';
import { antler, cone, felted, horseFace, iron, pelts } from './portraits-huoqubing.js';
import { dome, gauze, herbs, longSword, paired, reins, wine, windHood } from './portraits-liuyu.js';
import { bald, habit } from './portraits-nobunaga.js';
import { banded, pouch } from './portraits-qijiguang.js';
import { book, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, scroll } from './portraits-tang.js';
import { brush } from './portraits-wanggeon.js';
import { hairline, strands } from './portrait-parts.js';
import { bun, letter, messy, patched, staff } from './portraits-zhuyuanzhang.js';

// 탁발도 편의 인물. 『위서』는 고필의 머리가 뾰족했다고 적었고 두대전은 활, 이발은 힘으로 이름났다. 나머지 얼굴은 모두 게임용 각색이다.
// 바람막이 모자와 두 쪽 갑옷, 옻칠한 비단 관은 남북조의 흙인형과 벽돌 그림을 떠올렸다.

const T = INK.tan, F = INK.pale, U = INK.umber, J = INK.skin, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver, P = INK.sui;
const O = INK.tuoba, X = INK.rouran, Z = INK.helian, Q = INK.juqu, M = INK.beifu, YAN = INK.yan;
const grey = { hair: I }, white = { hair: E };

// ---- 손에 든 것과 쓴 것

// 한 칸이 빈 글자책
const glyphBook = (p) => {
  p.paint(shape([[58, 74], [96, 68], [100, 98], [62, 104]], { round: 0.05 }), C, { tone: 0.9 }).paint(limb(58, 74, 1.6, 62, 104, 1.6), R, { tone: 0.6 });
  for (let r = 0; r < 3; r += 1) for (let c = 0; c < 4; c += 1) {
    const x = 65 + c * 8.4 + r * 0.9, y = 78 + r * 8 - c * 1.2;
    if (r === 1 && c === 2) { p.line(R, 1, x - 3, y - 3, x + 3, y - 3.6, 0.9).line(R, 1, x + 3, y - 3.6, x + 3.6, y + 3, 0.9).line(R, 1, x + 3.6, y + 3, x - 2.4, y + 3.6, 0.9).line(R, 1, x - 2.4, y + 3.6, x - 3, y - 3, 0.9); continue; }
    p.line(B, 1, x - 2, y - 2, x + 2, y - 2.4, 0.9).line(B, 1, x, y - 3, x + 0.4, y + 2.4, 0.9).line(B, 1, x - 2, y + 1.6, x + 2.4, y + (c % 2 ? -0.4 : 1.4), 0.9);
  }
};
const wrap = (p) => { for (const [x1, y1, x2, y2] of [[68, 84, 90, 80], [68, 88, 91, 85], [70, 93, 90, 90]]) p.paint(limb(x1, y1, 2.6, x2, y2, 2.6), W, { tone: 0.9 }); p.paint(ellipse(80, 86, 3, 2.6), R, { tone: 0.6 }); };
const fist = (p) => p.paint(curve([[66, 100], [66, 84], [74, 77], [88, 78], [94, 88], [92, 102]]), T, { tone: 0.6 }).line(T, 1, 74, 82, 76, 92, 1).line(T, 1, 81, 80, 82, 91, 1);
// 뾰족한 정수리. 붓머리라는 별명의 고필
const pointed = (p) => { hairline(p, 34); p.paint(curve([[25, 34], [26, 20], [36, 6], [44, -8], [48, -16], [52, -8], [61, 6], [71, 20], [72, 34], [60, 27], [48, 30], [36, 27]]), O, { tone: 0.8, detail: strands }).paint(limb(25, 32, 2.8, 71, 32, 2.8), H, { tone: 0.8 }).paint(ellipse(48, 24, 4, 4), G, { tone: 1.1 }); };
const trowel = (p) => p.paint(shape([[68, 62], [94, 54], [92, 84], [78, 82]], { round: 0.1 }), I, { tone: 0.9 }).paint(limb(84, 82, 2, 82, 104, 2.6), L, { tone: 0.8 }).paint(curve([[69, 63], [92, 56], [90, 66], [80, 70], [73, 68]]), INK.adobe, { tone: 0.7 });
const carrot = (p) => { p.paint(curve([[74, 74], [82, 72], [86, 88], [82, 102], [76, 92]]), INK.bamboo, { tone: 0.8, detail: strands }); for (const d of [-9, -3, 3, 9]) p.paint(limb(80, 78, 1.2, 80 + d, 54 + Math.abs(d), 1), V, { tone: 0.8 }); };
const jug = (p) => p.paint(curve([[74, 70], [88, 69], [96, 84], [92, 102], [72, 103], [67, 86]]), K, { tone: 0.6 }).paint(limb(74, 69, 2, 88, 68, 2), R, { tone: 0.8 }).paint(shape([[74, 82], [88, 80], [89, 92], [75, 94]], { round: 0.05 }), C, { tone: 0.8 }).line(B, 1, 78, 85, 85, 84, 1).line(B, 1, 78, 89, 85, 88, 1);
const starChart = (p) => { p.paint(shape([[62, 68], [97, 62], [100, 100], [65, 104]], { round: 0.04 }), N, { tone: 0.7 }); const pts = [[70, 76], [77, 72], [84, 78], [90, 72], [92, 84], [82, 90], [73, 92]]; pts.slice(1).forEach((q, i) => p.line(E, 1, ...pts[i], ...q, 0.7)); for (const q of pts) p.paint(ellipse(...q, 2, 2), Y, { tone: 1.4 }); };
const oranges = (p) => { p.paint(curve([[62, 90], [99, 87], [94, 104], [68, 104]]), INK.bamboo, { tone: 0.6, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.7 : 0.4) }); for (const [x, y] of [[70, 86], [80, 83], [90, 85], [76, 78], [86, 77]]) p.paint(ellipse(x, y, 5.6, 5.2), INK.dawn, { tone: 0.8 }).paint(ellipse(x, y - 4.6, 1.6, 1), V, { tone: 1 }); };
const wheat = (p) => { for (const d of [-9, -4, 1, 6]) { p.line(Y, 2, 84 + d * 0.3, 104, 84 + d, 70, 1.4); for (let k = 0; k < 5; k += 1) p.paint(ellipse(84 + d + (k % 2 ? 2 : -2), 60 + k * 4, 2.2, 3), Y, { tone: 1 }); } };
// 땋은 머리 위에 두른 북쪽 여인의 높은 모자
const felt = (ink = O, fur = H) => (p) => {
  hairline(p, 34); for (const side of [-1, 1]) for (let k = 0; k < 6; k += 1) p.paint(ellipse(48 + side * (27 + (k > 2 ? 1 : 0)), 42 + k * 8, 4.4, 4.8), INK.hair, { tone: 0.6 - (k % 2) * 0.3 });
  p.paint(curve([[24, 32], [27, 14], [38, 4], [48, 1], [58, 4], [69, 14], [72, 32], [48, 25]]), ink, { tone: 0.8, detail: strands }).paint(limb(25, 31, 4, 71, 31, 4), fur, { tone: 0.8, detail: strands }).paint(ellipse(48, 15, 4, 4), G, { tone: 1.1 });
};

// ---- 묶음

const wei = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.3, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: 3, lip: 4, wear: felted(O, G), hat: windHood(), ...more });
const han = (more) => person({ skin: F, frame: [20, 76, 10], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: deep(O, W), hat: gauze(), ...more });
const jou = (more) => person({ skin: U, frame: [24, 74, 15], brow: 1.6, open: 3, thick: 4, mouth: 'frown', nose: 12, beard: 2, lip: 4, wear: felted(X, H), hat: cone(X, G, H), ...more });
const xia = (more) => person({ skin: J, frame: [22, 76, 12], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 15, beard: 3, lip: 5, wear: scaled(I, Z), hat: dome(I, Z), ...more });
const liang = (more) => person({ skin: F, frame: [22, 74, 13], brow: 0.8, open: 4, thick: 3, mouth: 'calm', nose: 14, chin: 5, lip: 5, wear: scaled(G, Q), hat: dome(G, Q), ...more });
const hill = (more) => person({ skin: U, frame: [23, 74, 14], brow: 2, open: 4, thick: 5, mouth: 'shout', nose: 12, beard: 4, lip: 4, wear: hemp(INK.tribe), hat: banded(R), ...more });
const song = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: paired(S, M), hat: dome(S, R), ...more });

export const TUOBATAO = {
  // 앳된 얼굴에 짙은 눈썹, 털테 바람막이 모자, 붕대를 감은 손
  tuobatao: wei({ skin: T, frame: [21, 75, 12], brow: 1.8, open: 5, thick: 5, mouth: 'calm', nose: 13, chin: null, beard: null, lip: 2, wear(p, team) { felted(O, G)(p, team); p.paint(curve([[22, 78], [36, 72], [48, 82], [62, 72], [74, 78], [62, 90], [48, 95], [34, 90]]), H, { tone: 0.8, detail: strands }); }, hat(p) { windHood(O, H, G)(p); p.paint(ellipse(48, 17, 2, 2), R, { tone: 1.4 }); }, over: wrap }),
  tuobaqiTW: wei({ skin: J, frame: [23, 75, 14], brow: 0.6, open: 4, thick: 4, mouth: 'smile', chin: null, beard: 3, wear: paired(I, O), hat: windHood(L, null, G), over: both(scarred(62, 52), spear) }),
  doudaitianTW: wei({ skin: U, frame: [20, 74, 11], brow: 1.4, open: 3, mouth: 'smile', chin: 4, wear: scaled(L, O), hat: antler(O), under: bow, over: arrow }),
  weijuanTW: wei({ skin: T, frame: [21, 74, 12], brow: 1.8, open: 4, mouth: 'frown', chin: null, lip: 3, wear: scaled(S, O), hat: dome(I, O), over: longSword }),
  changsunhanTW: wei({ skin: J, frame: [22, 77, 12], brow: 1, open: 4, mouth: 'calm', chin: null, beard: 6, lip: 6, ...grey, wear: paired(S, V), hat: both(windHood(V, H, G), wrinkles), over: halberd }),
  heduoluoTW: wei({ skin: U, frame: [23, 73, 15], brow: 1.2, open: 3, mouth: 'smile', chin: null, beard: 1, wear: felted(L, O), hat: antler(L), under: bow, over: reins }),
  cuihaoTW: han({ skin: F, frame: [18, 75, 8], brow: 0.8, open: 4, thick: 2, mouth: 'smile', nose: 14, chin: 9, lip: 5, wear: deep(N, C), hat: gauze(N, G), over: brush }),
  qiuduiTW: wei({ skin: F, frame: [21, 75, 11], brow: -0.6, open: 5, mouth: 'frown', chin: 5, wear: paired(G, O), hat: dome(G, V), over: sword }),
  tuobajianTW: wei({ skin: F, frame: [20, 74, 11], brow: 1.6, open: 5, mouth: 'smile', chin: null, lip: 2, wear: scaled(S, R), hat: windHood(R, H, Y), over: spear }),
  tuobapiTW: wei({ skin: F, frame: [21, 75, 12], brow: -0.8, open: 5, mouth: 'calm', chin: 3, wear: paired(S, P), hat: windHood(P, null, Y), over: halberd }),
  gubiTW: wei({ skin: T, frame: [20, 75, 10], brow: 2.2, open: 5, thick: 4, mouth: 'shout', nose: 15, chin: 5, wear: deep(O, L), hat: pointed, over: letter }),
  qiujuanTW: wei({ skin: U, frame: [24, 74, 16], brow: 1.8, thick: 5, mouth: 'frown', chin: null, beard: 5, wear: scaled(I, L), hat: iron(I, O), over: axe }),
  xijinTW: wei({ skin: J, frame: [23, 76, 13], brow: -0.4, open: 3, thick: 4, mouth: 'frown', chin: 10, lip: 7, ...white, wear: paired(I, L), hat: both(windHood(L, H, I), wrinkles), over: wine }),
  yifuTW: wei({ skin: J, frame: [26, 75, 19], brow: 0.8, open: 5, thick: 5, mouth: 'smile', nose: 12, chin: null, beard: 0, wear: hemp(L), hat: antler(L), over: fist }),
  yuanheTW: wei({ skin: F, frame: [21, 75, 11], brow: 1.4, open: 5, mouth: 'smile', nose: 15, chin: 3, wear: scaled(G, Q), hat: windHood(Q, H, Y), over: spear }),
  chenjianTW: wei({ skin: T, frame: [25, 74, 17], brow: 2, thick: 5, mouth: 'frown', chin: null, beard: 2, wear: paired(I, L), hat: messy, over: both(scarred(36, 52), pole) }),
  huangTW: wei({ skin: F, frame: [19, 73, 10], brow: -0.4, open: 6, thick: 3, mouth: 'calm', nose: 12, chin: null, lip: 2, wear: felted(A, Y), hat: windHood(A, H, Y), under: bow }),
  lixiaoboTW: han({ skin: F, frame: [19, 76, 9], brow: -0.4, open: 5, mouth: 'smile', chin: 6, wear: deep(A, W), hat: gauze(A), over: scroll }),
  changsunzhenTW: wei({ skin: T, frame: [22, 73, 14], brow: 2, open: 5, mouth: 'shout', chin: null, lip: 4, wear: scaled(S, L), hat: dome(I, H), over: whip }),
  healerTW: person({ skin: U, frame: [21, 73, 12], brow: -0.8, open: 4, thick: 2, mouth: 'smile', nose: 11, lash: true, wear: felted(X, C), hat: felt(X, C), over: both(herbs, pouch) }),
  hunterTW: person({ skin: U, frame: [22, 75, 12], brow: 0.4, open: 2.6, thick: 4, mouth: 'smile', nose: 14, chin: 8, lip: 5, ...grey, wear: both(hemp(L), pelts), hat: both(antler(L), wrinkles), under: bow, over: arrow }),
  groomTW: person({ skin: T, frame: [19, 73, 10], brow: -0.4, open: 6, thick: 3, mouth: 'smile', nose: 11, wear: patched(V), hat: band(L), over: carrot }),
  masonTW: person({ skin: U, frame: [24, 74, 16], brow: 0.6, open: 3, thick: 5, mouth: 'frown', nose: 13, chin: null, beard: 4, lip: 4, wear: patched(D), hat: folded(D), over: trowel }),
  haroTW: person({ skin: F, frame: [20, 70, 12], brow: -0.8, open: 7, thick: 2, mouth: 'smile', nose: 9, wear: deep(K, C), hat: folded(K), over: glyphBook }),
  // 유연
  daetanTW: jou({ frame: [25, 76, 16], brow: 2, open: 4, mouth: 'smile', beard: 6, lip: 6, ...grey, wear: both(felted(X, Y), pelts), hat: both(cone(X, Y, H, G), wrinkles), over: whip }),
  yuzhijinTW: jou({ frame: [22, 73, 14], brow: 2.4, open: 5, mouth: 'shout', beard: null, lip: 3, wear: scaled(L, X), hat: cone(X, G, H, R), over: spear }),
  tarkhanTW: jou({ frame: [25, 74, 17], brow: 1.2, beard: 5, wear: mirror(I), hat: iron(I, X), over: axe }),
  elderTW: jou({ skin: T, frame: [20, 77, 10], brow: -0.4, open: 3, mouth: 'calm', beard: 8, lip: 7, ...white, wear: felted(L, X), hat: both(antler(X), wrinkles), under: bow, over: staff }),
  rearTW: jou({ frame: [23, 75, 14], brow: 1.8, open: 5, mouth: 'smile', beard: 1, wear: scaled(I, X), hat: dome(I, X), over: both(scarred(35, 50), longSword) }),
  // 하나라
  helianchangTW: xia({ skin: F, frame: [23, 75, 14], brow: 1, open: 5, mouth: 'smile', beard: 2, wear: scaled(G, Z), hat: dome(G, R, Y), over: spear }),
  huliTW: xia({ frame: [21, 76, 11], brow: 1.8, open: 4, mouth: 'shout', beard: null, chin: 7, wear: paired(S, Z), hat: dome(S, null), over: halberd }),
  heliandingTW: xia({ skin: T, frame: [21, 77, 11], brow: 2.4, open: 4, mouth: 'frown', beard: 6, wear: both(scaled(B, Z), pelts), hat: dome(B, W, G), over: longSword }),
  wushibaTW: xia({ frame: [20, 73, 12], brow: 0.8, open: 5, beard: 0, lip: 3, wear: scaled(I, L), hat: iron(I, Z), over: whip }),
  // 북연과 북량
  sallyTW: person({ skin: F, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 3, mouth: 'shout', nose: 14, beard: 2, lip: 4, wear: scaled(S, YAN), hat: dome(S, YAN), over: spear }),
  gaoshaoTW: person({ skin: T, frame: [21, 76, 12], brow: 0.8, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 9, lip: 6, ...grey, wear: both(paired(I, YAN), pelts), hat: both(gauze(YAN), wrinkles), over: pole }),
  mujianTW: liang({ frame: [23, 75, 15], brow: -0.8, open: 5, mouth: 'frown', chin: 5, wear: deep(Q, Y), hat: gauze(Q, Y), over: letter }),
  donglaiTW: liang({ skin: T, frame: [21, 73, 13], brow: 1.4, open: 6, mouth: 'shout', chin: null, beard: 1, over: spear }),
  // 산골의 우두머리
  bailongTW: hill({ frame: [25, 75, 16], brow: 1.4, open: 4, mouth: 'smile', beard: 7, lip: 6, wear: both(hemp(W), pelts), hat: banded(W), over: axe }),
  chiefTW: hill({ skin: J, frame: [24, 73, 16], brow: 2.4, open: 5, beard: 1, wear: patched(L), hat: messy, over: both(scarred(60, 50), blade) }),
  xueyongzongTW: hill({ skin: T, frame: [22, 75, 13], brow: 1, open: 4, mouth: 'smile', beard: null, chin: 5, lip: 5, wear: scaled(I, R), hat: iron(I, R), over: horseFace }),
  // 송나라
  chenxianTW: song({ skin: T, frame: [23, 74, 14], brow: 1.8, open: 5, thick: 5, mouth: 'frown', chin: null, beard: 3, wear: paired(I, M), hat: dome(I, null), over: both(scarred(34, 50), spear) }),
  xuanmoTW: song({ skin: F, frame: [22, 76, 14], brow: 2.6, open: 4, thick: 4, mouth: 'frown', nose: 14, chin: 7, lip: 6, wear: paired(G, P), hat: dome(G, P), over: slips }),
  huzhiTW: song({ skin: U, frame: [25, 72, 18], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 11, chin: null, beard: 2, wear: paired(L, A), hat: dome(I, A), over: axe }),
  zangzhiTW: song({ skin: J, frame: [23, 76, 14], brow: 0.4, open: 4, thick: 3, mouth: 'smile', nose: 13, chin: null, beard: 5, wear: paired(S, R), hat: gauze(R), over: jug }),
  shenpuTW: song({ skin: F, frame: [19, 74, 10], brow: 0.2, open: 4, mouth: 'calm', chin: 5, wear: paired(S, C), hat: gauze(C), under: bow, over: javelins }),
  // 이야기 속의 사람들
  nurseTW: person({ skin: F, frame: [21, 74, 12], brow: -1, open: 4, thick: 2, mouth: 'smile', nose: 11, lash: true, ...grey, wear: deep(L, C), hat: both(bun({ cloth: O, pin: G }), wrinkles) }),
  zhangyuanTW: han({ skin: T, frame: [18, 77, 7], brow: -1, open: 3, mouth: 'frown', nose: 14, chin: 11, lip: 7, ...white, wear: deep(N, E), hat: both(gauze(E), wrinkles), over: starChart }),
  liujieTW: han({ skin: J, frame: [24, 75, 16], brow: 0.8, open: 3, mouth: 'smile', nose: 13, chin: 6, wear: deep(P, Y), hat: gauze(P, Y), over: slips }),
  gaoyunTW: han({ skin: F, frame: [20, 76, 10], brow: -0.8, open: 5, mouth: 'calm', chin: 8, wear: hemp(V), hat: folded(V), over: book }),
  junTW: person({ skin: F, frame: [20, 68, 13], brow: -0.4, open: 7, thick: 2, mouth: 'calm', nose: 8, wear: felted(A, Y), hat: windHood(Y, H, R) }),
  monkTW: person({ skin: T, frame: [21, 74, 12], brow: -0.8, open: 4, thick: 3, mouth: 'calm', nose: 12, wear: habit(L), hat: bald, over: wheat }),
  zhangchangTW: han({ skin: F, frame: [18, 74, 9], brow: 0.4, open: 5, mouth: 'smile', nose: 12, chin: 3, lip: 3, wear: deep(M, W), hat: gauze(M, W), over: oranges }),
};
