import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, whip } from './portraits-belisarius.js';
import { bow, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person as portrait } from './portraits-goryeo.js';
import { axe, coiffure, deep, halberd, hemp } from './portraits-guanyiwu.js';
import { blade, cup, map, slips } from './portraits-hanxin.js';
import { iron, loose, pelts } from './portraits-huoqubing.js';
import { khitanHat, khitanLocks } from './portraits-liyuanhao.js';
import { pouch } from './portraits-qijiguang.js';
import { book, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, strapHelm } from './portraits-tang.js';
import { brush, oar } from './portraits-wanggeon.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { jurchen, longSpear, longWings } from './portraits-yuefei.js';
import { bun, coatY, flag, furry, letter, maned, patched, quilted, spiked, staff, tears } from './portraits-zhuyuanzhang.js';

// 완안아골타 편의 인물. 이마를 밀고 귀 뒤로 땋아 색실을 드리운 머리와 금 귀고리, 흰 옷을 즐겨 입은 풍속은 『대금국지』와 『삼조북맹회편』에 나온다.
// 거란의 귀밑머리는 요나라 무덤의 벽화에서 떠올렸다. 한 사람 한 사람의 얼굴과 옷, 손에 든 것은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver, P = INK.huanchu;
const X = INK.wanyan, Q = INK.jurchen, M = INK.khitan, O = INK.dasong;
const grey = { hair: I }, white = { hair: E };
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);
const person = ({ hat, ...more }) => portrait({ ...more, hat: (p, team) => hat(p, team, more.skin) });
const each = (draw) => { for (const side of [-1, 1]) draw(side); };

// ---- 머리에 쓴 것

// 귀 뒤로 굵게 땋아 어깨에 드리운 머리. 끝을 색실로 묶고 금고리를 단다
const plaits = (silk = R, ring = G, hair = INK.hair) => (p) => each((side) => {
  p.paint(curve([[48 + side * 20, 26], [48 + side * 27, 33], [48 + side * 27, 50], [48 + side * 21, 46]]), hair, { tone: 0.4, detail: strands });
  for (let k = 0; k < 5; k += 1) p.paint(ellipse(48 + side * (27 + (k % 2)), 53 + k * 8, 4.6 - k * 0.3, 5), hair, { tone: k % 2 ? 0.8 : 0.3, detail: strands });
  p.paint(limb(48 + side * 24, 90, 2.4, 48 + side * 32, 90, 2.4), silk, { tone: 1 }).paint(ellipse(48 + side * 24, 58, 3.4, 4), ring, { tone: 1.3 }).paint(ellipse(48 + side * 24, 58, 1.5, 1.9), B, { tone: 0.6 });
});
// 이마를 밀고 땋은 맨머리
const shaven = (silk = R, ring = G, hair = INK.hair) => (p, team, skin) => {
  p.paint(curve([[26, 38], [26, 22], [35, 11], [48, 8], [61, 11], [70, 22], [70, 38], [64, 24], [48, 17], [32, 24]]), hair, { tone: 0.4, detail: strands });
  p.paint(curve([[29, 36], [30, 25], [38, 18], [48, 16], [58, 18], [66, 25], [67, 36], [58, 29], [48, 27], [38, 29]]), skin, { tone: 0, detail: (x, y) => (Math.floor(x * 1.3 + y * 0.7) % 5 === 0 ? -0.4 : 0.1) });
  plaits(silk, ring, hair)(p);
};
// 흰 담비 털을 둥글게 두른 모자. 뒤로 꼬리를 늘인다
const ermine = (cloth = X, fur = W, gem = A, silk = R) => (p) => {
  hairline(p, 34); plaits(silk)(p);
  p.paint(curve([[69, 20], [82, 22], [90, 36], [89, 58], [83, 64], [80, 46], [70, 34]]), fur, { tone: 0.6, detail: pelt }).paint(curve([[82, 54], [89, 52], [86, 68]]), B, { tone: 0.7 });
  p.paint(curve([[26, 28], [29, 11], [40, 2], [48, 0], [56, 2], [67, 11], [70, 28], [48, 22]]), cloth, { tone: 0.7, detail: (x) => (Math.floor(Math.abs(x - 48)) % 10 === 0 ? -1.1 : 0.1) });
  p.paint(curve([[17, 37], [20, 23], [34, 16], [62, 16], [76, 23], [79, 37], [62, 31], [48, 30], [34, 31]]), fur, { tone: 0.9, detail: pelt }).paint(ellipse(48, 11, 4.2, 4.6), G, { tone: 1.1 }).paint(ellipse(48, 11, 2.2, 2.6), gem, { tone: 1.2 });
};
// 쇠투구. 눈만 내놓게 깊이 눌러쓰고, 꼭대기에 흰 털 술을 세우고 털 드림을 단다
const frost = (metal = I, plume = W, fur = H, trim = G) => (p) => {
  hairline(p, 34); plaits()(p);
  each((side) => p.paint(curve([[48 + side * 21, 28], [48 + side * 31, 33], [48 + side * 34, 52], [48 + side * 29, 64], [48 + side * 22, 54]]), fur, { tone: side < 0 ? 0.7 : 0.3, detail: pelt }));
  p.paint(curve([[24, 33], [26, 17], [37, 6], [48, 2], [59, 6], [70, 17], [72, 33], [58, 31], [48, 37], [38, 31]]), metal, { tone: 0.7, detail: (x, y) => (Math.floor(Math.abs(x - 48)) % 10 === 9 ? -1.2 : Math.hypot(((x + 48) % 10) - 5, y - 27) < 1.4 ? 1.5 : 0.2) });
  p.paint(limb(25, 30, 2.4, 71, 30, 2.4), trim, { tone: 0.8 }).paint(limb(48, 4, 2.2, 48, -5, 1.6), trim, { tone: 1.1 });
  p.paint(curve([[48, -7], [38, -8], [28, 0], [25, 12], [34, 5], [42, 3], [48, 6], [54, 3], [62, 5], [71, 12], [68, 0], [58, -8]]), plume, { tone: 0.9, detail: strands });
};
// 앞가리개에 금테를 두르고 흰 여우 꼬리 두 개를 늘인 장수의 투구
const foxtail = (metal = S, tail = W, gem = R) => (p, team) => {
  frost(metal, tail, H)(p, team);
  each((side) => p.paint(curve([[48 + side * 19, 10], [48 + side * 32, 9], [48 + side * 42, 24], [48 + side * 42, 48], [48 + side * 36, 62], [48 + side * 32, 44], [48 + side * 27, 24]]), tail, { tone: side < 0 ? 0.9 : 0.5, detail: strands }).paint(curve([[48 + side * 34, 50], [48 + side * 42, 47], [48 + side * 36, 64]]), B, { tone: 0.6 }));
  p.paint(curve([[48, 13], [55, 21], [48, 32], [41, 21]]), G, { tone: 1.2 }).paint(ellipse(48, 21, 2.8, 3.6), gem, { tone: 1.3 });
};
// 매의 깃을 꽂은 가죽 두건
const feathered = (cloth = L, plume = W, silk = Y) => (p) => {
  hairline(p, 34); plaits(silk)(p);
  for (const [x, k] of [[58, 0], [64, 1], [70, 2]]) p.paint(curve([[x - 3, 18], [x + 1 + k * 3, -8 + k * 5], [x + 6 + k * 3, -6 + k * 5], [x + 4, 20]]), plume, { tone: 1 - k * 0.3, detail: (a, b) => (Math.floor(b) % 7 < 2 ? -1.3 : 0.3) });
  p.paint(curve([[25, 32], [27, 16], [38, 8], [48, 6], [58, 8], [69, 16], [71, 32], [48, 26]]), cloth, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.6) % 9 === 0 ? -1 : 0.1) }).paint(limb(24, 30, 3, 72, 30, 3), H, { tone: 0.8, detail: pelt });
};
// 무당의 관. 사슴뿔과 방울, 얼굴 옆으로 늘인 색 띠
const antlers = (p) => {
  hairline(p, 34);
  each((side) => {
    const at = (x) => 48 + side * x;
    p.paint(limb(at(15), 20, 2.4, at(26), -2, 2), C, { tone: 0.8 }).paint(limb(at(26), -2, 2, at(37), -8, 1.2), C, { tone: 1 }).paint(limb(at(22), 6, 1.8, at(37), 5, 1.1), C, { tone: 0.8 }).paint(limb(at(19), 12, 1.6, at(12), -4, 1.1), C, { tone: 1 });
    for (const [k, ink] of [[24, R], [28, Y], [32, A]]) p.paint(limb(at(k), 32, 1.7, at(k + 2), 78 - k * 0.4, 1.6), ink, { tone: side < 0 ? 1 : 0.6 });
  });
  p.paint(curve([[24, 34], [25, 22], [48, 14], [71, 22], [72, 34], [48, 27]]), R, { tone: 0.8 });
  for (const x of [30, 39, 48, 57, 66]) p.paint(ellipse(x, 30 - Math.abs(48 - x) * -0.12, 3, 3.6), G, { tone: 1.2 }).line(B, 1, x, 31, x, 34, 1);
};
const wing = (p) => putou(p, B, G);
const strap = (metal = I, plume = M) => (p) => strapHelm(p, metal, plume);
const linen = (cloth = N) => (p) => { hairline(p, 34); p.paint(curve([[23, 36], [25, 15], [38, 4], [58, 4], [71, 15], [73, 36], [66, 26], [48, 22], [30, 26]]), cloth, { tone: 0.7, detail: strands }).paint(curve([[70, 28], [80, 34], [82, 56], [75, 52], [71, 38]]), cloth, { tone: 0.4 }); };

// ---- 옷과 손에 든 것

// 오른쪽 어깨에서 왼쪽으로 여민 흰 옷과 털 깃
const plain = (cloth = X, trim = R, fur = H) => coatY(cloth, trim, fur);
// 손목에 앉은 해동청. 흰 깃에 검은 무늬, 흰 발톱
const gyrfalcon = (p) => {
  p.paint(limb(60, 104, 6, 82, 90, 5.4), L, { tone: 0.7 });
  p.paint(curve([[74, 88], [70, 70], [74, 54], [82, 47], [91, 52], [94, 68], [91, 84], [87, 97], [82, 90]]), W, { tone: 0.9, detail: (x, y) => ((Math.floor(x * 0.6) + Math.floor(y * 0.8)) % 5 === 0 ? -1.6 : 0.2) }).paint(ellipse(81, 48, 7.4, 7), W, { tone: 1.1 });
  p.paint(curve([[74, 47], [68, 51], [74, 54]]), G, { tone: 1.1 }).paint(ellipse(78.5, 46.5, 1.7, 1.8), B, { tone: 0.6 }).line(B, 0, 75, 43, 82, 43, 1);
  for (const x of [77, 82]) p.line(E, 3, x, 86, x - 1, 92, 1.6);
};
const drum = (p) => { p.paint(ellipse(80, 80, 16, 17), J, { tone: 0.6 }).paint(ellipse(80, 80, 13, 14), C, { tone: 0.9 }); for (const [a, b, c, d] of [[80, 70, 80, 90], [71, 80, 89, 80]]) p.line(R, 2, a, b, c, d, 1.4); p.paint(ellipse(80, 80, 4, 4.4), R, { tone: 1 }); for (const [x, y] of [[65, 74], [68, 92], [93, 92], [95, 74]]) p.paint(ellipse(x, y, 2.4, 2.6), G, { tone: 1.3 }); };
const kettlePot = (p) => { p.paint(curve([[60, 76], [95, 76], [92, 94], [84, 103], [70, 103], [62, 94]]), I, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 9 === 0 ? -0.9 : 0.2) }).paint(ellipse(78, 76, 18, 4.6), I, { tone: 1 }).paint(ellipse(78, 76, 14, 3), B, { tone: 0.6 }); p.paint(limb(61, 76, 1.6, 78, 58, 1.6), I, { tone: 1 }).paint(limb(78, 58, 1.6, 95, 76, 1.6), I, { tone: 0.8 }); };
export const script = (p) => { p.paint(shape([[62, 62], [94, 60], [96, 98], [64, 100]], { round: 0.05 }), C, { tone: 1 }); for (const [x, y] of [[68, 66], [80, 65], [68, 78], [80, 77], [69, 89], [81, 88]]) for (const [a, b, c, d] of [[0, 1, 7, 0], [3.5, 0, 3, 8], [1, 5, 7, 4], [3, 5, 0, 9], [4, 5, 8, 9]]) p.line(B, 1, x + a, y + b, x + c, y + d, 0.9); };
const plough = (p) => p.paint(limb(66, 104, 2.4, 86, 58, 2.4), L, { tone: 0.8 }).paint(limb(82, 66, 2, 93, 74, 2), L, { tone: 0.6 }).paint(curve([[80, 60], [88, 40], [95, 50], [92, 64]]), I, { tone: 1.1 });
const dice = (p) => { for (const [x, y, n] of [[70, 84, 3], [84, 78, 2]]) { p.paint(shape([[x - 7, y - 6], [x + 6, y - 7], [x + 7, y + 6], [x - 6, y + 7]], { round: 0.2 }), C, { tone: 1.1 }); for (let k = 0; k < n; k += 1) p.paint(ellipse(x - 3.4 + k * 3.4, y - 3 + k * 3, 1.4, 1.4), k === 1 ? R : B, { tone: 0.8 }); } };
const spyHat = (p) => { hairline(p, 34); plaits(L)(p); p.paint(curve([[23, 34], [25, 17], [38, 7], [48, 5], [58, 7], [71, 17], [73, 34], [48, 25]]), H, { tone: 0.6, detail: pelt }); };
export const goldTag = (p) => p.paint(limb(80, 60, 1.2, 80, 46, 1.2), R, { tone: 1 }).paint(shape([[73, 60], [88, 59], [89, 92], [74, 93]], { round: 0.3 }), E, { tone: 1.2 }).paint(shape([[77, 66], [85, 65], [85, 87], [77, 88]], { round: 0.1 }), G, { tone: 0.9 });
const reeds = (p) => { for (const [x, k] of [[12, 0], [20, 8], [84, 4], [91, 12]]) p.line(V, 2, x, 104, x + (x < 48 ? 3 : -3), 40 + k, 1.6).paint(ellipse(x + (x < 48 ? 3 : -3), 38 + k, 2.4, 7), L, { tone: 0.8 }); };
const wand = (p) => { p.paint(limb(82, 104, 1.6, 88, 34, 1.2), V, { tone: 1 }); for (const [x, y] of [[84, 50], [91, 58], [82, 68], [89, 80]]) p.paint(curve([[x, y], [x + 5, y + 6], [x + 1, y + 13], [x - 3, y + 6]]), V, { tone: 1.2 }); };

// ---- 묶음

const wan = (more) => person({ skin: T, frame: [22, 75, 13], brow: 1.3, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: null, beard: 1, lip: 4, wear: scaled(I, X), hat: frost(), ...more });
const jur = (more) => person({ skin: U, frame: [23, 74, 14], brow: 1.7, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: null, beard: 3, lip: 4, wear: both(scaled(L, Q), pelts), hat: jurchen(), ...more });
const liao = (more) => person({ skin: T, frame: [23, 75, 14], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 13, chin: null, beard: 1, lip: 4, wear: scaled(S, M), hat: iron(S, M), ...more });
const court = (more) => person({ skin: F, frame: [21, 76, 11], brow: 0.6, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: round(P), hat: wing, ...more });
const lady = (more) => person({ skin: F, frame: [20, 72, 11], brow: 0.2, open: 5, thick: 1, mouth: 'calm', nose: 11, lash: true, ...more });

export const AGUDA = {
  // 흰 담비 모자와 흰 옷, 등에 멘 활과 가슴 앞의 화살
  aguda: person({ skin: T, frame: [24, 75, 16], brow: 1.6, open: 5, thick: 5, mouth: 'calm', nose: 14, chin: null, beard: 2, lip: 6, wear: both(scaled(G, W), plain(W, R, H)), hat: ermine(G, W, R, R), under: bow, over: arrow }),
  huandu: wan({ skin: J, frame: [23, 76, 14], brow: 1.2, beard: 6, ...grey, wear: both(scaled(I, X), pelts), hat: both(frost(I, W, H), wrinkles), over: axe }),
  huolahu: wan({ skin: U, frame: [25, 74, 16], brow: 1.8, open: 5, mouth: 'shout', beard: 4, wear: scaled(L, X), hat: shaven(A), over: spear }),
  shahudai: wan({ skin: F, frame: [21, 71, 13], brow: 1, open: 6, mouth: 'smile', nose: 9, beard: null, lip: null, wear: quilted(X), hat: shaven(Y), over: whip }),
  wuyashu: wan({ skin: F, frame: [22, 75, 13], brow: -0.4, open: 4, mouth: 'smile', chin: 4, beard: null, wear: mirror(S, X), hat: ermine(A, H, G), over: sword }),
  cibushi: wan({ skin: J, frame: [22, 77, 13], brow: 1.4, open: 3, chin: 7, beard: null, lip: 6, ...grey, wear: mirror(I, N), hat: both(foxtail(I, H), wrinkles), over: map }),
  sagai: wan({ skin: F, frame: [21, 76, 11], brow: 0.2, open: 3, mouth: 'smile', chin: 8, beard: null, lip: 6, ...grey, wear: plain(X, N, W), hat: both(ermine(N, W, G), wrinkles), over: staff }),
  alihemen: wan({ skin: T, frame: [20, 76, 11], brow: -0.6, open: 3, mouth: 'smile', chin: 9, beard: null, lip: 6, ...white, wear: plain(L, C, H), hat: both(shaven(L, G, E), wrinkles), over: plough }),
  pujianu: wan({ skin: F, frame: [21, 74, 12], brow: 0.8, open: 4, chin: 3, beard: null, lip: 4, wear: mirror(S, V), hat: feathered(V, W, V), over: scroll }),
  polhuo: wan({ skin: U, frame: [25, 73, 16], brow: 0.4, open: 5, mouth: 'smile', beard: 3, wear: quilted(L), hat: spyHat, over: halberd }),
  zonghan: wan({ skin: J, frame: [23, 74, 15], brow: 2, open: 5, thick: 4, mouth: 'calm', nose: 14, beard: 1, wear: maned(G, N), hat: foxtail(G, W, R), over: blade }),
  zonggan: wan({ skin: F, frame: [21, 75, 12], brow: 0.8, open: 4, chin: 4, beard: null, wear: mirror(G, X), hat: foxtail(S, H, A), over: longSpear }),
  zongxiong: wan({ skin: F, frame: [20, 74, 11], brow: 0.6, open: 5, thick: 2, mouth: 'smile', nose: 11, beard: null, lip: 3, wear: scaled(S, A), hat: ermine(A, W, W, A), under: bow, over: book }),
  xiyin: wan({ skin: T, frame: [21, 77, 11], brow: 1, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 6, beard: null, lip: 5, wear: plain(P, G, H), hat: shaven(P, G), over: script }),
  loushi: wan({ skin: J, frame: [24, 76, 15], brow: 1.8, open: 4, thick: 4, mouth: 'calm', beard: 4, wear: maned(I, R), hat: foxtail(I, R, G), over: both(scarred(33, 54), longSpear) }),
  yinshuke: wan({ skin: U, frame: [22, 74, 13], brow: 1.6, open: 3, mouth: 'smile', beard: 2, wear: scaled(S, L), hat: frost(S, R, H), over: sword }),
  digunai: wan({ skin: T, frame: [23, 73, 14], brow: 0.8, open: 5, mouth: 'smile', beard: 2, wear: mirror(I, J), hat: ermine(J, H, G), over: spear }),
  xieye: wan({ skin: F, frame: [20, 72, 12], brow: 1.6, open: 6, mouth: 'shout', nose: 10, beard: null, lip: 2, wear: maned(S, X), hat: frost(S, A, W), over: longSpear }),
  dumu: wan({ skin: T, frame: [25, 73, 16], brow: 1.4, open: 5, mouth: 'smile', beard: 1, wear: scaled(G, X), hat: frost(G, W, H, R), over: axe }),
  zongwang: wan({ skin: F, frame: [21, 74, 12], brow: 1, open: 5, mouth: 'calm', nose: 13, beard: null, lip: 3, wear: maned(G, W), hat: foxtail(S, W, A), under: bow, over: scimitar }),
  huonuJin: wan({ skin: F, frame: [21, 70, 13], brow: 1.4, open: 6, mouth: 'smile', nose: 9, beard: null, lip: null, wear: scaled(L, R), hat: frost(I, R, H), over: both(scarred(58, 30), blade) }),
  menggua: wan({ skin: U, frame: [26, 74, 17], brow: 2, open: 4, thick: 5, mouth: 'smile', beard: 5, wear: both(scaled(B, L), pelts), hat: shaven(R, I), over: both(scarred(32, 52), axe) }),
  dihudie: wan({ skin: J, frame: [21, 74, 12], brow: 1.4, open: 3, beard: 0, wear: quilted(V), hat: feathered(L, H, R), under: bow, over: arrow }),
  falconer: wan({ skin: U, frame: [20, 74, 11], brow: 0, open: 4, mouth: 'smile', beard: 2, ...grey, wear: pelts, hat: feathered(L, W, L), over: gyrfalcon }),
  wanyanShaman: lady({ skin: T, frame: [21, 75, 12], brow: 0.4, open: 4, mouth: 'smile', nose: 13, ...white, wear: hemp(X, R), hat: both(antlers, wrinkles), over: drum }),
  // 여진의 다른 부족
  womuhan: jur({ frame: [25, 75, 16], beard: 6, over: axe }),
  taiyu: jur({ skin: J, frame: [24, 73, 15], brow: 2.2, open: 6, mouth: 'shout', beard: 1, wear: scaled(I, Q), over: longSpear }),
  pursuerChief: jur({ skin: J, frame: [21, 74, 12], hat: furry(H), under: bow, over: whip }),
  // 이가 빠진 마산
  machan: jur({ skin: T, frame: [22, 74, 13], brow: 2, open: 6, mouth: 'shout', beard: 2, wear: pelts, over(p) { p.paint(shape([[45, 62], [51, 62], [50, 66], [46, 66]], { round: 0.2 }), B, { tone: 0.4 }); reeds(p); } }),
  bahei: jur({ skin: T, brow: 0.4, open: 6, mouth: 'shout', beard: 4, wear: both(quilted(L), pelts), over: spear }),
  bolikai: jur({ skin: J, frame: [20, 73, 11], brow: 1, beard: 0, lip: 3, hat: furry(L), under: bow, over: arrow }),
  bate: jur({ skin: F, frame: [25, 73, 16], brow: 2, open: 4, mouth: 'smile', beard: 1, wear: scaled(L, H), hat: furry(W), over: blade }),
  liukeCaptain: jur({ skin: T, frame: [23, 76, 14], brow: 1, beard: 5, ...grey, wear: scaled(I, L), hat: both(jurchen(E), wrinkles), over: halberd }),
  zhadu: jur({ skin: F, frame: [20, 72, 11], brow: 0.8, open: 5, beard: null, lip: 2, wear: quilted(Q), under: bow }),
  zhaosan: jur({ skin: J, frame: [22, 75, 13], brow: 1.8, open: 5, chin: 4, beard: null, wear: mirror(I, Q), hat: spiked(I, H), over: sword }),
  ahuchan: jur({ frame: [26, 73, 17], brow: 1.4, open: 3, thick: 5, beard: 4, wear: both(scaled(B, L), pelts), over: pole }),
  // 요나라
  xiaohaili: liao({ skin: J, frame: [24, 75, 15], brow: 2, open: 5, mouth: 'smile', beard: 3, wear: maned(I, R), hat: khitanLocks(R), over: longSpear }),
  odala: liao({ skin: T, frame: [20, 74, 11], brow: 0.8, open: 5, mouth: 'smile', beard: null, lip: 3, wear: quilted(M), hat: khitanLocks(A), over: letter }),
  xieshi: liao({ skin: U, frame: [23, 74, 14], brow: 1.8, beard: 2, wear: maned(S, M), hat: iron(S, R), over(p) { p.paint(limb(84, 58, 1.3, 58, 78, 1.3), L, { tone: 0.8 }).paint(curve([[84, 54], [92, 52], [90, 62], [85, 60]]), W, { tone: 1 }); } }),
  bohaiCaptain: liao({ skin: F, frame: [22, 74, 13], brow: 1.4, chin: 3, beard: null, wear: scaled(I, V), hat: strap(I, V), over: spear }),
  dayaoshinu: liao({ skin: T, frame: [22, 76, 13], brow: -0.4, open: 4, mouth: 'frown', chin: 6, beard: null, wear: mirror(I, V), hat: strap(S, V), over: scroll }),
  xiaotabuye: liao({ skin: J, brow: 1, beard: 4, wear: maned(I, M), hat: iron(I, M), over: whip }),
  xiaosixian: liao({ skin: F, frame: [22, 73, 14], brow: -0.8, open: 6, mouth: 'frown', chin: 2, beard: null, lip: 3, wear: maned(G, P), hat: khitanHat(P, W, G) }),
  cuigongyi: liao({ skin: F, frame: [21, 75, 12], brow: 1.2, chin: 5, beard: null, wear: scaled(S, A), hat: strap(S, A), over: sword }),
  xingying: liao({ skin: T, frame: [20, 73, 11], brow: 1, open: 5, chin: 3, beard: null, wear: scaled(L, A), hat: strap(I, A), under: bow, over: arrow }),
  yelufoliu: liao({ skin: U, frame: [24, 74, 15], brow: 1.8, beard: 5, wear: scaled(I, M), hat: khitanLocks(G), over: halberd }),
  xiaodiliLiao: liao({ skin: T, frame: [23, 74, 14], brow: 0, open: 6, mouth: 'shout', beard: 2, wear: maned(I, L), hat: khitanHat(L, H, G), over: sword }),
  yelueliduo: liao({ skin: J, frame: [24, 76, 15], brow: 1.4, mouth: 'frown', beard: 6, ...grey, wear: maned(G, M), hat: both(iron(G, M), wrinkles), over: flag(M) }),
  xiaoyixue: liao({ skin: F, frame: [21, 75, 12], brow: 1, open: 3, chin: 5, beard: null, wear: mirror(S, M), hat: khitanHat(M, H, A), under: bow }),
  zhangnu: liao({ skin: T, frame: [22, 74, 13], brow: 2.2, open: 3, mouth: 'smile', beard: 1, wear: maned(S, R), hat: khitanHat(B, H, R), over: scimitar }),
  xiefoliu: liao({ skin: U, frame: [22, 74, 14], brow: 0.8, beard: 3, wear: scaled(L, M), hat: iron(I, L), over: plough }),
  yeluning: liao({ skin: F, frame: [23, 77, 13], brow: 1.2, chin: 8, beard: null, ...grey, wear: mirror(I, M), hat: both(iron(I, G), wrinkles), over: spear }),
  hlCaptain: liao({ skin: J, frame: [21, 73, 13], brow: 1.6, open: 3, beard: 0, wear: quilted(M), hat: strap(I, M), under: bow, over: arrow }),
  // 사냥을 좋아한 마지막 황제. 노란 옷과 털 모자, 등에 멘 활
  tianzuodi: liao({ skin: F, frame: [22, 74, 13], brow: 0.4, open: 5, mouth: 'smile', chin: 4, beard: null, wear: coatY(Y, R, H), hat: khitanHat(Y, H, R), under: bow, over: cup }),
  xiaotemo: liao({ skin: F, frame: [21, 73, 12], brow: 1.2, open: 5, beard: null, lip: 3, wear: maned(G, M), hat: iron(G, R), over: longSpear }),
  xiaochala: liao({ skin: J, brow: 1.6, beard: 2, wear: scaled(S, N), hat: iron(S, N), over: blade }),
  hudugu: liao({ skin: T, frame: [23, 73, 14], brow: 0.8, beard: 4, wear: maned(I, Y), hat: khitanHat(N, H, Y), under: bow, over: whip }),
  linhuangRelief: liao({ skin: U, frame: [24, 74, 15], brow: 2, open: 5, mouth: 'shout', beard: 3, wear: scaled(I, D), hat: iron(I, D), over: spear }),
  liushouTabuye: liao({ skin: F, frame: [24, 75, 15], brow: -0.4, open: 4, mouth: 'frown', chin: 6, beard: null, wear: round(R), hat: khitanHat(R, H, G), over: map }),
  xiaogan: liao({ skin: J, frame: [24, 75, 16], brow: 1.8, open: 4, thick: 4, mouth: 'smile', nose: 15, beard: 5, wear: both(maned(G, J), pelts), hat: khitanHat(B, J, G), over: scimitar }),
  gateCaptain: liao({ skin: T, brow: 1.4, open: 6, beard: 1, wear: mirror(I, K), hat: strap(I, K), over: halberd }),
  gaoliu: liao({ skin: F, frame: [21, 76, 12], brow: 0, open: 4, chin: 7, beard: null, wear: scaled(S, P), hat: strap(S, P), over: letter }),
  // 이야기 속의 사람들
  helibo: wan({ skin: J, frame: [24, 76, 16], brow: 1.4, open: 4, thick: 4, mouth: 'smile', nose: 14, beard: 5, wear: plain(X, J, H), hat: shaven(R), over(p) { p.paint(limb(22, 78, 5, 40, 92, 5), C, { tone: 0.9 }).paint(ellipse(31, 85, 4, 3.4), R, { tone: 0.7 }); } }),
  yingge: wan({ skin: T, frame: [23, 75, 14], brow: 0.4, open: 3, mouth: 'smile', chin: 6, beard: null, lip: 6, wear: plain(W, A, H), hat: ermine(L, H, G), over: goldTag }),
  xuanjing: lady({ skin: T, frame: [21, 75, 12], brow: 0.2, open: 4, mouth: 'smile', nose: 12, ...white, wear: coatY(W, R, H), hat: both(bun({ cloth: R, pin: G }), wrinkles), over: cup }),
  wuqimai: wan({ skin: T, frame: [25, 74, 16], brow: 0, open: 4, mouth: 'smile', nose: 13, beard: 2, wear: plain(X, G, H), hat: ermine(J, H, G) }),
  shitumen: wan({ skin: U, frame: [22, 76, 13], brow: 0.8, open: 3, mouth: 'smile', chin: 7, beard: null, lip: 6, ...grey, wear: plain(J, W, H), hat: both(shaven(J, E, I), wrinkles), over: cup }),
  mandohe: wan({ skin: J, frame: [22, 75, 13], brow: -0.4, open: 4, mouth: 'smile', beard: 6, ...grey, wear: quilted(X), hat: both(feathered(H, W, A), wrinkles), under: bow }),
  debtFather: person({ skin: U, frame: [20, 74, 11], brow: -1.4, open: 4, thick: 3, mouth: 'frown', nose: 12, beard: 2, wear: patched(D), hat: loose(L), over: tears }),
  willowChild: person({ skin: F, frame: [23, 68, 14], brow: 0.2, open: 7, thick: 2, mouth: 'smile', nose: 7, wear: plain(X, V, null), hat: shaven(V), over: wand }),
  fordGuide: person({ skin: U, frame: [21, 74, 12], brow: -1, open: 6, thick: 3, mouth: 'shout', nose: 13, beard: 4, ...grey, wear: hemp(D, L), hat: shaven(L, I, I), over: oar }),
  hushabu: wan({ skin: T, frame: [19, 73, 10], brow: 0.6, open: 5, thick: 2, mouth: 'smile', beard: 0, wear: quilted(L), hat: spyHat, over: slips }),
  yangpu: court({ skin: F, frame: [20, 76, 10], brow: 0.6, open: 3, mouth: 'smile', chin: 6, wear: round(V), hat: folded(B), over: brush }),
  kettleMan: jur({ skin: U, frame: [24, 72, 15], brow: -0.4, open: 5, mouth: 'smile', beard: 3, wear: hemp(L, D), over: kettlePot }),
  asu: jur({ skin: F, frame: [20, 76, 10], brow: 1, open: 3, mouth: 'smile', chin: 9, beard: null, ...white, wear: patched(M), hat: both(shaven(B, I, E), wrinkles) }),
  liangfu: person({ skin: F, frame: [21, 74, 12], brow: 1, open: 5, thick: 3, mouth: 'frown', nose: 12, chin: 2, lip: 3, wear: hemp(V, C), hat: linen(V), over: tears }),
  liaoEnvoy: liao({ skin: F, frame: [22, 75, 13], brow: -0.6, open: 6, mouth: 'smile', chin: 6, beard: null, wear: round(M), hat: khitanHat(M, H, G), over: goldTag }),
  asibao: liao({ skin: J, frame: [23, 73, 15], brow: 1.6, open: 3, mouth: 'smile', beard: 1, wear: round(R), hat: khitanHat(R, H, G), over: whip }),
  daozong: liao({ skin: F, frame: [22, 77, 13], brow: -0.2, open: 3, mouth: 'smile', chin: 9, beard: null, lip: 6, ...grey, wear: coatY(Y, N, W), hat: both(khitanHat(N, W, G), wrinkles), over: scroll }),
  diceLord: liao({ skin: F, frame: [25, 73, 16], brow: 0.8, open: 3, mouth: 'smile', beard: 0, wear: coatY(P, G, H), hat: khitanLocks(G), over: dice }),
  falconEnvoy: liao({ skin: T, frame: [21, 73, 13], brow: 1.4, open: 3, mouth: 'smile', beard: null, lip: 5, wear: round(A), hat: khitanHat(A, H, W), over: goldTag }),
  xiaofengxian: court({ skin: F, frame: [23, 75, 14], brow: 0.2, open: 2, mouth: 'smile', chin: 8, wear: round(P), hat: khitanHat(P, B, G) }),
  xianzhouJudge: court({ skin: T, frame: [24, 74, 14], brow: 1.4, open: 5, mouth: 'shout', chin: 5, wear: round(V), over: slips }),
  xinilie: court({ skin: F, frame: [20, 74, 11], brow: -1.4, open: 6, mouth: 'frown', chin: 3, wear: round(R), hat: khitanHat(N, H, G), over: letter }),
  yuduLiao: liao({ skin: F, frame: [21, 75, 12], brow: -1, open: 5, mouth: 'frown', chin: 3, beard: null, wear: mirror(S, X), hat: khitanLocks(M) }),
  zuoqigong: court({ skin: F, frame: [22, 76, 12], brow: -0.6, open: 3, mouth: 'smile', chin: 12, lip: 7, ...white, wear: round(P), hat: both(wing, wrinkles), over: scroll }),
  yanjingWife: lady({ skin: T, frame: [20, 73, 11], brow: 1, open: 5, mouth: 'frown', wear: hemp(K, C), hat: linen(N), over: pouch }),
  zhaoliangsi: court({ skin: F, frame: [21, 75, 11], brow: 0.6, open: 4, mouth: 'smile', chin: 6, wear: round(R), hat: longWings(), over: brush }),
  makuo: person({ skin: T, frame: [21, 73, 12], brow: 1.2, open: 5, thick: 3, mouth: 'calm', nose: 12, lip: 3, wear: mirror(S, O), hat: folded(B), under: bow, over: book }),
};
