import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, whip } from './portraits-belisarius.js';
import { bow, folded, pole } from './portraits-caocao.js';
import { both, scaled } from './portraits-gimyusin.js';
import { person as portrait } from './portraits-goryeo.js';
import { axe, band, coiffure, deep, halberd, hemp } from './portraits-guanyiwu.js';
import { blade, cup, map, slips } from './portraits-hanxin.js';
import { cone, felted, iron, loose, pelts } from './portraits-huoqubing.js';
import { banded, pouch } from './portraits-qijiguang.js';
import { book, scarred, scimitar, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, putou, round, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { brush, oar } from './portraits-wanggeon.js';
import { braids } from './portraits-mongol.js';
import { hairline, strands, tuft } from './portrait-parts.js';
import { longSpear, longWings } from './portraits-yuefei.js';
import { bun, coatY, crested, crossbow, flag, furry, letter, maned, messy, patched, quilted, spiked, staff, tears, torch, turban } from './portraits-zhuyuanzhang.js';

// 이원호 편의 인물. 이원호의 둥근 얼굴과 높은 코, 흰 옷과 붉은 안감의 모전 관, 관 뒤로 늘인 붉은 끈은 『송사』 하국전을, 서하 장군의 금박 구름 관과 정수리를 민 머리, 귀고리는
// 같은 책과 돈황·유림굴의 서하 공양인 그림에서 떠올렸다. 적청의 구리 가면과 왕규의 쇠채찍도 『송사』에 나온다. 나머지 모습은 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, J = INK.jujube, V = INK.leaf, C = INK.cream, D = INK.sand, N = INK.night, K = INK.stone, Y = INK.yellow, E = INK.silver, P = INK.huanchu;
const X = INK.tangut, Q = INK.dasong, Z = INK.huihe, O = INK.tubo, M = INK.khitan;
const grey = { hair: I }, white = { hair: E };
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);
// 머리를 민 모습과 주름을 그리려고 머리 그림에도 살빛을 넘긴다.
const person = ({ hat, ...more }) => portrait({ ...more, hat: (p, team) => hat(p, team, more.skin) });
const each = (draw) => { for (const side of [-1, 1]) draw(side); };

// ---- 머리에 쓴 것

// 정수리를 밀고 귀 앞과 뒤에만 머리를 남긴 서하의 머리와 무거운 귀고리
const tonsure = (ring = G, hair = INK.hair) => (p, team, skin) => {
  p.paint(curve([[27, 38], [27, 23], [36, 12], [48, 9], [60, 12], [69, 23], [69, 38], [61, 27], [48, 23], [35, 27]]), skin, { tone: -0.2, detail: (x, y) => (Math.floor(x * 1.3 + y * 0.7) % 4 === 0 ? -0.6 : 0) });
  each((side) => {
    p.paint(curve([[48 + side * 19, 22], [48 + side * 25, 24], [48 + side * 28, 40], [48 + side * 27, 58], [48 + side * 23, 66], [48 + side * 21, 50]]), hair, { tone: side < 0 ? 0.6 : 0.2, detail: strands });
    p.paint(ellipse(48 + side * 25, 62, 4.6, 5.2), ring, { tone: 1.2 }).paint(ellipse(48 + side * 25, 62, 2.4, 2.8), B, { tone: 0.5 });
  });
  p.paint(curve([[42, 25], [48, 17], [54, 25], [48, 31]]), hair, { tone: 0.5, detail: strands });
};
const rings = (ring = G) => (p) => each((side) => p.paint(limb(48 + side * 24, 34, 3, 48 + side * 26, 54, 2.4), INK.hair, { tone: 0.4, detail: strands }).paint(ellipse(48 + side * 26, 60, 4.2, 4.8), ring, { tone: 1.2 }).paint(ellipse(48 + side * 26, 60, 2, 2.4), B, { tone: 0.5 }));
// 뭉게구름을 금으로 새겨 세운 서하 장군의 관
const cloudCrown = (metal = G, base = B, cord = R) => (p) => {
  hairline(p, 34); rings(metal)(p);
  p.paint(curve([[26, 33], [25, 16], [31, 4], [48, 0], [65, 4], [71, 16], [70, 33], [48, 27]]), base, { tone: 1 });
  p.paint(curve([[30, 30], [28, 17], [36, 13], [34, 3], [43, 5], [48, -7], [53, 5], [62, 3], [60, 13], [68, 17], [66, 30], [48, 25]]), metal, { tone: 1, detail: (x, y) => (Math.floor(Math.hypot(Math.abs(x - 48) - 10, y - 16) * 1.1) % 5 === 0 ? -1.3 : 0.2) });
  p.paint(ellipse(48, 14, 4, 4.8), cord, { tone: 1.2 }).paint(limb(25, 32, 2.4, 71, 32, 2.4), cord, { tone: 0.9 });
  each((side) => p.paint(limb(48 + side * 23, 33, 1.3, 48 + side * 19, 76, 1.3), cord, { tone: 0.7 }));
};
// 흰 모전 관. 안은 붉고 뒤로 붉은 끈을 늘인다
const feltCrown = (p) => {
  hairline(p, 34); rings(G)(p);
  p.paint(curve([[70, 14], [84, 16], [92, 34], [88, 62], [82, 60], [82, 38], [74, 28]]), R, { tone: 0.7, detail: strands }).paint(curve([[71, 18], [80, 26], [80, 50], [76, 68], [72, 60], [75, 40], [69, 28]]), R, { tone: 1, detail: strands });
  p.paint(curve([[24, 33], [27, 10], [36, -2], [48, -7], [60, -2], [69, 10], [72, 33], [48, 27]]), W, { tone: 0.8, detail: (x, y) => ((Math.floor(x) * 3 + Math.floor(y) * 5) % 11 === 0 ? -0.8 : 0.1) });
  p.paint(curve([[22, 35], [22, 25], [48, 18], [74, 25], [74, 35], [48, 29]]), R, { tone: 1 }).paint(curve([[24, 28], [24, 24], [48, 16], [72, 24], [72, 28], [48, 21]]), G, { tone: 1.2 });
  p.paint(curve([[48, -4], [56, 6], [48, 17], [40, 6]]), G, { tone: 1.2 }).paint(ellipse(48, 6, 3.2, 4), R, { tone: 1.3 });
};
// 서하 군사의 둥근 쇠투구. 목에 가죽 드림을 단다
const lamellar = (metal = I, plume = R) => (p) => {
  hairline(p, 34); rings(I)(p);
  p.paint(curve([[24, 32], [26, 16], [36, 6], [48, 3], [60, 6], [70, 16], [72, 32], [48, 26]]), metal, { tone: 0.8, detail: (x, y) => (Math.floor(Math.abs(x - 48)) % 8 === 7 || Math.floor(y) % 9 === 0 ? -1.1 : 0.3) }).paint(limb(24, 31, 2.8, 72, 31, 2.8), G, { tone: 0.8 });
  p.paint(limb(48, 5, 2, 48, -4, 1.6), G, { tone: 1 }).paint(curve([[48, -6], [58, -5], [70, 4], [72, 16], [64, 8], [52, 1]]), plume, { tone: 1, detail: strands });
  each((side) => p.paint(shape([[48 + side * 23, 32], [48 + side * 31, 34], [48 + side * 33, 62], [48 + side * 24, 66]], { round: 0.15 }), L, { tone: side < 0 ? 0.8 : 0.4, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1.2 : 0.2) }));
};
const wing = (metal = S, plume = R, trim = G) => (p) => wingHelm(p, metal, plume, trim);
const strap = (metal = I, plume = Q) => (p) => strapHelm(p, metal, plume);
const black = (trim = null, cloth = B) => (p) => putou(p, cloth, trim);
// 앞이 복숭아 꼭지처럼 솟은 회흘 귀인의 관
const peach = (metal = G, gem = R, tie = Z) => (p) => {
  hairline(p, 34); braids(p, tie);
  p.paint(curve([[25, 31], [27, 17], [36, 7], [44, 2], [49, -6], [55, 3], [62, 8], [69, 17], [71, 31], [48, 25]]), metal, { tone: 0.9, detail: (x, y) => (Math.floor(Math.abs(x - 48) + y * 0.8) % 9 === 0 ? -1.2 : 0.2) });
  p.paint(limb(25, 31, 2.8, 71, 31, 2.8), tie, { tone: 0.8 }).paint(curve([[48, 6], [54, 15], [48, 24], [42, 15]]), gem, { tone: 1.2 });
};
const furred = (cloth = Z, fur = H, knob = R) => (p) => {
  hairline(p, 34); braids(p, knob);
  p.paint(curve([[27, 28], [30, 12], [40, 2], [48, -2], [56, 2], [66, 12], [69, 28], [48, 22]]), cloth, { tone: 0.8, detail: (x) => (Math.floor(Math.abs(x - 48)) % 9 === 8 ? -1.2 : 0.1) }).paint(ellipse(48, -2, 3.6, 3.2), knob, { tone: 1.2 });
  p.paint(curve([[19, 37], [21, 25], [35, 19], [61, 19], [75, 25], [77, 37], [48, 31]]), fur, { tone: 0.8, detail: pelt });
};
// 붉은 비단을 높이 감은 토번의 모자
const coiled = (cloth = O, gem = G) => (p) => {
  hairline(p, 34);
  each((side) => p.paint(limb(48 + side * 24, 36, 4, 48 + side * 29, 66, 3.2), INK.hair, { tone: 0.4, detail: strands }).paint(ellipse(48 + side * 29, 68, 3.4, 3.4), A, { tone: 1.2 }));
  for (const [y, w, t] of [[1, 17, 1], [8, 20, 0.6], [16, 23, 0.9], [25, 25, 0.5]]) p.paint(curve([[48 - w, y + 5], [48 - w - 2, y], [48 - w + 4, y - 5], [48 + w - 4, y - 7], [48 + w + 2, y - 2], [48 + w, y + 4], [48, y + 5]]), cloth, { tone: t, detail: (x, v) => (Math.floor(x * 0.5 + v) % 7 === 0 ? -1 : 0.2) });
  p.paint(ellipse(48, 18, 4, 4.4), gem, { tone: 1.2 });
};
// 앞머리를 밀고 양쪽 귀밑머리만 늘어뜨린 거란의 머리
export const khitanLocks = (tie = M) => (p, team, skin) => {
  p.paint(curve([[27, 38], [27, 23], [36, 12], [48, 9], [60, 12], [69, 23], [69, 38], [61, 27], [48, 23], [35, 27]]), skin, { tone: -0.2 });
  each((side) => p.paint(curve([[48 + side * 18, 21], [48 + side * 26, 26], [48 + side * 31, 48], [48 + side * 32, 76], [48 + side * 27, 80], [48 + side * 25, 52]]), INK.hair, { tone: side < 0 ? 0.7 : 0.3, detail: strands }).paint(limb(48 + side * 26, 72, 2, 48 + side * 33, 72, 2), tie, { tone: 1 }));
};
export const khitanHat = (cloth = M, fur = H, gem = G) => (p, team, skin) => { khitanLocks(gem)(p, team, skin); p.paint(curve([[26, 30], [28, 12], [40, 3], [56, 3], [68, 12], [70, 30], [48, 23]]), cloth, { tone: 0.8 }).paint(curve([[21, 35], [23, 24], [48, 17], [73, 24], [75, 35], [48, 29]]), fur, { tone: 0.8, detail: pelt }).paint(ellipse(48, 12, 4, 4.6), gem, { tone: 1.2 }); };
// 머리를 풀고 구리 가면을 쓴 적청. 가면은 이마와 뺨을 덮고 눈과 입은 드러난다
const bronzeMask = (p) => {
  p.paint(curve([[25, 50], [18, 30], [24, 10], [38, 0], [58, 0], [72, 10], [78, 30], [71, 50], [68, 30], [48, 20], [28, 30]]), INK.hair, { tone: 0.6, detail: strands });
  each((side) => p.paint(curve([[48 + side * 21, 26], [48 + side * 32, 34], [48 + side * 38, 64], [48 + side * 33, 92], [48 + side * 25, 84], [48 + side * 25, 54]]), INK.hair, { tone: side < 0 ? 0.6 : 0.2, detail: strands }));
  p.paint(curve([[27, 40], [28, 25], [48, 18], [68, 25], [69, 40], [58, 37], [48, 41], [38, 37]]), G, { tone: 1.1, detail: (x, y) => (Math.floor(Math.abs(x - 48) * 0.8 + y) % 7 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[45, 40], [51, 40], [53, 58], [48, 61], [43, 58]]), G, { tone: 1.3 });
  each((side) => p.paint(curve([[48 + side * 21, 40], [48 + side * 19, 52], [48 + side * 7, 58], [48 + side * 11, 70], [48 + side * 20, 64], [48 + side * 24, 50]]), G, { tone: side < 0 ? 1 : 0.5, detail: (x, y) => (Math.floor(x * 0.5 + y) % 6 === 0 ? -1.1 : 0.2) }).paint(curve([[48 + side * 14, 22], [48 + side * 24, 8], [48 + side * 30, 12], [48 + side * 21, 28]]), G, { tone: 0.8 }));
};
// 송나라 투구. 붉은 술을 세우고 뒤로 드림을 늘인다
const songHelm = (metal = S, plume = R) => crested({ metal, plume, trim: G });
const bald = (p, team, skin) => { p.paint(curve([[27, 38], [27, 23], [36, 12], [48, 9], [60, 12], [69, 23], [69, 38], [61, 31], [48, 27], [35, 31]]), skin, { tone: 0, detail: (x, y) => (Math.floor(x * 1.7 + y) % 9 === 0 ? -0.3 : 0) }); for (const x of [42, 48, 54]) for (const y of [15, 20]) p.paint(ellipse(x, y, 1.2, 1.2), U, { tone: 0.8 }); };

// ---- 옷과 손에 든 것

const stoneSling = (p) => p.paint(limb(70, 98, 2.4, 88, 40, 2), L, { tone: 0.8 }).paint(ellipse(87, 38, 8, 7), L, { tone: 0.6 }).paint(ellipse(87, 35, 6.4, 6), K, { tone: 1.1 });
const maces = (p) => { p.paint(limb(82, 26, 3, 76, 102, 2.6), I, { tone: 0.8, detail: (x, y) => (Math.floor(y) % 9 === 0 ? 1.4 : -0.1) }).paint(limb(14, 34, 5, 20, 102, 2.4), I, { tone: 0.6 }).paint(ellipse(13, 32, 7, 9), I, { tone: 1 }); };
const ironClub = (p) => p.paint(limb(86, 20, 5, 79, 102, 2.6), I, { tone: 0.7, detail: (x, y) => (Math.floor(y + x) % 7 === 0 ? 1.4 : -0.2) }).paint(ellipse(86, 18, 7, 8), I, { tone: 1 });
const sutra = (p) => { for (let k = 0; k < 4; k += 1) p.paint(shape([[60, 78 + k * 5], [95, 74 + k * 5], [96, 79 + k * 5], [61, 83 + k * 5]], { round: 0.1 }), k % 2 ? D : C, { tone: 0.9 }); p.line(R, 2, 78, 76, 79, 98, 1.6); };
const glyphs = (p) => { p.paint(shape([[64, 62], [94, 60], [96, 98], [66, 100]], { round: 0.05 }), C, { tone: 1 }); for (const [x, y] of [[69, 66], [80, 65], [69, 79], [80, 78], [70, 90], [81, 89]]) for (const [a, b, c, d] of [[0, 1, 7, 1], [3, 0, 3, 8], [0, 4, 7, 4], [1, 8, 7, 8], [6, 2, 6, 8]]) p.line(B, 1, x + a, y + b, x + c, y + d, 0.9); };
const tablet = (p) => p.paint(limb(80, 62, 1.2, 80, 50, 1.2), R, { tone: 1 }).paint(shape([[73, 62], [88, 61], [89, 92], [74, 93]], { round: 0.3 }), E, { tone: 1.1 }).paint(shape([[77, 67], [85, 66], [85, 87], [77, 88]], { round: 0.1 }), E, { tone: 0.4 });
const bowl = (p) => p.paint(curve([[70, 76], [94, 76], [91, 92], [82, 96], [73, 92]]), L, { tone: 0.8 }).paint(ellipse(82, 76, 12, 4), L, { tone: 1.1 }).paint(ellipse(82, 76, 9.4, 2.8), A, { tone: 1.2 });
const turtle = (p) => { p.paint(shape([[64, 64], [94, 62], [96, 94], [66, 96]], { round: 0.05 }), C, { tone: 1 }).paint(ellipse(80, 80, 9, 7), V, { tone: 0.8, detail: (x, y) => ((Math.floor(x * 0.6) + Math.floor(y * 0.6)) % 3 === 0 ? -1 : 0.2) }).paint(ellipse(80, 70, 3, 3.4), V, { tone: 1 }); for (const [x, y] of [[69, 99], [77, 101], [86, 99]]) p.paint(ellipse(x, y, 4, 3.2), J, { tone: 0.9 }); };
const lute = (p) => p.paint(limb(66, 96, 2.6, 94, 48, 2), L, { tone: 0.7 }).paint(ellipse(66, 94, 13, 11), J, { clip: (x, y) => y < 104, tone: 1, detail: (x, y) => (Math.floor(x + y) % 6 === 0 ? -0.8 : 0.2) }).line(W, 3, 62, 96, 92, 50, 0.8).line(W, 3, 66, 98, 94, 52, 0.8);
const babe = (p) => p.paint(curve([[56, 90], [66, 80], [86, 82], [93, 92], [88, 104], [58, 104]]), R, { tone: 1 }).paint(ellipse(68, 86, 8, 8), F, { tone: 0.4 }).line(B, 1, 64, 86, 66, 87, 1).line(B, 1, 70, 86, 72, 87, 1);
const oldCoat = (p) => p.paint(curve([[56, 84], [66, 76], [90, 80], [95, 92], [88, 104], [60, 104]]), D, { tone: 0.6, detail: strands }).line(L, 1, 70, 84, 78, 100, 1.6).paint(shape([[74, 86], [84, 85], [85, 95], [75, 96]], { round: 0.1 }), K, { tone: 0.8 });
const lambArm = (p) => { p.paint(curve([[56, 92], [64, 80], [84, 78], [95, 88], [92, 104], [58, 104]]), C, { tone: 0.8, detail: (x, y) => (Math.hypot((x % 6) - 3, (y % 6) - 3) < 1.6 ? -0.9 : 0.4) }).paint(ellipse(66, 82, 7, 8), K, { tone: 0.6 }).paint(curve([[58, 78], [54, 84], [60, 85]]), K, { tone: 0.3 }).line(W, 3, 64, 81, 66, 81, 1.2); };
const belts = (p) => { p.paint(limb(24, 97, 3, 72, 97, 3), G, { tone: 0.9 }); for (const x of [30, 40, 56, 66]) p.paint(limb(x, 98, 1.4, x, 104, 1.4), B, { tone: 0.8 }); };
const lined = (cloth = X, trim = R) => (p, team, skin) => { coatY(cloth, trim, null)(p, team, skin); };

// ---- 묶음. 서하 사람은 귀고리를, 북송의 군사는 붉은 술 투구를 쓴다.

const tangut = (more) => person({ skin: T, frame: [23, 74, 14], brow: 1.3, open: 4, thick: 3, mouth: 'calm', nose: 14, chin: null, beard: 1, lip: 4, wear: scaled(I, X), hat: lamellar(), ...more });
const song = (more) => person({ skin: T, frame: [21, 75, 12], brow: 1.1, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 4, lip: 4, wear: scaled(S, Q), hat: songHelm(), ...more });
const clerk = (more) => person({ skin: F, frame: [20, 76, 10], brow: 0.4, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: round(P), hat: longWings(), ...more });
const huihe = (more) => person({ skin: T, frame: [23, 74, 14], brow: 1.1, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: null, beard: 1, lip: 4, wear: felted(Z, R), hat: furred(), ...more });
const tubo = (more) => person({ skin: U, frame: [23, 74, 14], brow: 1.4, open: 4, thick: 4, mouth: 'frown', nose: 12, chin: null, beard: 0, lip: 4, wear: scaled(L, O), hat: coiled(), ...more });
const liao = (more) => person({ skin: T, frame: [23, 75, 14], brow: 1.3, open: 3, thick: 3, mouth: 'calm', nose: 13, chin: null, beard: 1, lip: 4, wear: coatY(M, G, H), hat: khitanHat(), ...more });
const lady = (more) => person({ skin: F, frame: [20, 72, 11], brow: 0.4, open: 5, thick: 1, mouth: 'calm', nose: 11, lash: true, ...more });

export const LIYUANHAO = {
  // 둥근 얼굴과 높은 코, 흰 옷에 붉은 안감의 모전 관, 뒤로 늘인 붉은 끈
  liyuanhao: person({ skin: T, frame: [24, 74, 17], brow: 1.7, open: 5, thick: 4, mouth: 'calm', nose: 17, chin: null, beard: 2, lip: 5, wear(p, team, skin) { coatY(W, R, H)(p, team, skin); belts(p); }, hat: feltCrown, over: scimitar }),
  yeliwangrong: tangut({ skin: T, frame: [21, 76, 12], brow: 0.8, open: 3, mouth: 'smile', chin: 6, lip: 6, wear: mirror(G, X), hat: cloudCrown(), over: scroll }),
  yeliyuqi: tangut({ skin: J, frame: [24, 74, 16], brow: 2, open: 5, mouth: 'smile', beard: 4, wear: mirror(S, R), hat: cloudCrown(G, N), over: sword }),
  yelirenrong: tangut({ skin: F, frame: [19, 76, 9], brow: 0.2, open: 3, thick: 2, mouth: 'smile', chin: 9, lip: 6, ...grey, wear: round(P), hat: both(black(G), rings()), over: glyphs }),
  weimingshanyu: tangut({ skin: T, frame: [22, 76, 13], brow: -0.4, open: 4, mouth: 'frown', beard: 6, lip: 6, ...grey, wear: mirror(S, A), hat: both(cloudCrown(E, B, A), wrinkles) }),
  sunuer: tangut({ skin: U, frame: [25, 74, 16], brow: 2, open: 5, mouth: 'shout', beard: 2, hat: lamellar(I, B), over: spear }),
  eyuXia: tangut({ skin: J, frame: [23, 73, 15], brow: 1.4, open: 4, mouth: 'smile', wear: both(scaled(L, X), pelts), hat: tonsure(E), under: bow, over: arrow }),
  chengbu: tangut({ brow: 1, beard: 3, wear: scaled(S, X), hat: lamellar(S, W), over: halberd }),
  kechengshang: tangut({ skin: U, frame: [22, 75, 13], brow: 1.6, beard: 5, wear: mirror(I, R), hat: lamellar(B, R), over: axe }),
  duoduomaXia: tangut({ skin: T, frame: [21, 73, 12], brow: 1.8, open: 5, beard: null, lip: 3, wear: quilted(X), hat: tonsure(G), under: bow, over: whip }),
  weijiXia: tangut({ skin: F, frame: [20, 75, 11], brow: 0.6, open: 3, beard: null, chin: 4, wear: scaled(L, N), hat: lamellar(I, N), under: bow, over: arrow }),
  yangshousu: tangut({ skin: F, frame: [20, 75, 10], brow: 0.8, open: 4, mouth: 'smile', chin: 6, lip: 5, beard: null, wear: round(A), hat: black(G), over: letter }),
  // 과거에 떨어지고 서하로 간 두 선비
  zhangyuanXia: person({ skin: F, frame: [21, 77, 11], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 14, chin: 7, lip: 6, wear: round(R), hat: longWings(), over: brush }),
  wuhaoXia: person({ skin: T, frame: [19, 74, 10], brow: 1, open: 3, thick: 3, mouth: 'smile', nose: 13, chin: 3, lip: 3, wear: hemp(V, C), hat: folded(B), over: map }),
  weimingshouquan: tangut({ skin: F, frame: [22, 75, 13], brow: 0.6, open: 3, chin: 5, beard: null, wear: mirror(G, A), hat: cloudCrown(E, B, R), over: tablet }),
  yebuyishougui: tangut({ skin: J, frame: [24, 73, 16], brow: 1.2, open: 5, mouth: 'smile', beard: 1, wear: both(quilted(L), pelts), hat: tonsure(I), over: axe }),
  duwoXia: tangut({ skin: U, brow: 1.8, open: 4, beard: 4, wear: scaled(B, R), hat: lamellar(I, G), over: spear }),
  nuoyishangdu: tangut({ skin: T, frame: [21, 75, 12], brow: 1.2, open: 4, mouth: 'calm', beard: 1, chin: null, wear: mirror(S, N), hat: cloudCrown(G, N, R), over: blade }),
  maiyixiangre: tangut({ skin: J, frame: [22, 73, 13], brow: 1.6, open: 5, beard: null, lip: 4, wear: scaled(L, G), hat: tonsure(G), under: bow, over: scimitar }),
  weiminglangbu: tangut({ skin: F, frame: [22, 74, 13], brow: 0.4, open: 4, beard: 2, wear: scaled(S, A), hat: cloudCrown(E, N, A), over: halberd }),
  yemielangluo: tangut({ skin: U, frame: [26, 74, 18], brow: 2, open: 4, thick: 5, mouth: 'shout', beard: 6, wear: scaled(I, L), hat: lamellar(B, L), over: pole }),
  mieluo: tangut({ skin: T, frame: [20, 74, 11], brow: -0.8, open: 4, mouth: 'frown', beard: null, chin: 4, wear: patched(D), hat: loose(L), over: map }),
  // 사람도 말도 쇠를 입고 갈고리와 줄로 몸을 묶은 기병
  ironHawk: tangut({ skin: J, frame: [24, 75, 15], brow: 2.2, open: 4, thick: 5, mouth: 'frown', beard: null, lip: 4, wear(p, team, skin) { scaled(B, I)(p, team, skin); p.line(D, 3, 12, 96, 40, 78, 2).line(D, 3, 84, 96, 56, 78, 2); }, hat(p, team, skin) { lamellar(B, W)(p, team, skin); p.paint(curve([[27, 52], [48, 56], [69, 52], [71, 66], [60, 80], [48, 83], [36, 80], [25, 66]]), I, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x) % 7 === 0 ? -1.1 : 0.3) }); }, over: longSpear }),
  poxiGunner: tangut({ skin: U, frame: [22, 73, 14], brow: 0.8, open: 3, mouth: 'smile', beard: 2, wear: quilted(D), hat: tonsure(I), over: stoneSling }),
  hengshanArcher: tangut({ skin: U, frame: [20, 73, 11], brow: 1.4, open: 3, beard: null, lip: 3, wear: pelts, hat: furry(H), under: bow, over: arrow }),
  raftman: tangut({ skin: J, frame: [22, 73, 14], brow: 0.2, open: 4, mouth: 'smile', beard: 4, wear: quilted(L), hat: tonsure(E), over: oar }),
  xiaHealer: lady({ skin: T, frame: [21, 74, 12], brow: -0.4, open: 4, mouth: 'smile', nose: 12, ...grey, wear: hemp(X, V), hat: both(bun({ cloth: V }), wrinkles), over: pouch }),
  // 북송. 앞의 넷은 경주 북쪽
  yangzunSong: song({ skin: F, frame: [20, 75, 11], brow: 1.4, over: spear }),
  luxunSong: song({ skin: J, brow: 1, open: 5, chin: null, beard: 1, wear: mirror(I, Q), hat: strap(I), over: blade }),
  qizongju: song({ skin: F, frame: [23, 74, 14], brow: -0.4, open: 5, mouth: 'frown', chin: 6, wear: maned(G, Q), hat: songHelm(G, R), over: whip }),
  wangwenSong: song({ frame: [20, 73, 11], brow: 0.6, chin: null, lip: 3, hat: strap(S, V), over: halberd }),
  // 부연로
  liuhuaizhong: song({ skin: U, frame: [23, 75, 14], brow: 1.8, mouth: 'smile', chin: null, beard: 5, wear: both(scaled(L, Q), pelts), hat: furry(H), over: axe }),
  luShouqin: song({ skin: F, frame: [24, 72, 15], brow: -0.8, open: 5, chin: 3, wear: scaled(I, L), hat: strap(I, L), over: spear }),
  diqing: song({ skin: F, frame: [21, 74, 12], brow: 1.2, open: 5, thick: 3, mouth: 'calm', nose: 13, chin: null, lip: null, wear: mirror(I, R), hat: bronzeMask, over: spear }),
  xuhuaide: song({ skin: T, frame: [22, 77, 13], brow: 0.8, open: 4, mouth: 'smile', chin: 6, wear: maned(S, A), hat: songHelm(S, A), under: bow, over: arrow }),
  zhangjianhou: song({ skin: J, brow: 1.4, chin: 2, wear: mirror(I, V), hat: strap(S, V), over: sword }),
  lishibin: song({ skin: J, frame: [27, 73, 18], brow: 1, open: 3, thick: 5, mouth: 'smile', chin: null, beard: 8, lip: 7, wear: both(maned(G, R), pelts), hat: spiked(G, R), over: ironClub }),
  lihuaibao: song({ skin: J, frame: [23, 72, 14], brow: 1.4, open: 5, mouth: 'shout', chin: null, lip: 2, wear: scaled(G, L), hat: spiked(I, R), over: blade }),
  liuping: song({ skin: T, frame: [22, 77, 13], brow: 1.6, open: 4, mouth: 'frown', chin: 9, lip: 6, ...grey, wear: maned(S, R), hat: both(songHelm(S, W), wrinkles), over: both(scarred(33, 54), sword) }),
  shiyuansun: song({ skin: F, frame: [23, 74, 14], brow: 0, open: 4, chin: 5, wear: mirror(G, Q), hat: songHelm(G, Y), over: halberd }),
  guozun: song({ skin: U, frame: [26, 76, 17], brow: 2.2, open: 5, thick: 5, mouth: 'shout', chin: null, beard: 6, wear: maned(I, B), hat: spiked(I, B), over: ironClub }),
  huangdehe: clerk({ frame: [22, 72, 14], brow: -1, open: 6, mouth: 'frown', chin: null, lip: null, wear: round(V), hat: black(), over: whip }),
  moqizheng: song({ skin: T, brow: 1.4, chin: 4, wear: scaled(S, N), hat: strap(S, N), over: spear }),
  wangjiyuan: song({ skin: U, brow: 1.2, chin: null, beard: 3, wear: quilted(Q), hat: strap(I, B), over: axe }),
  gaoyande: song({ skin: F, frame: [19, 77, 10], brow: 0.8, open: 4, mouth: 'calm', chin: 7, wear: patched(Q), hat: strap(I, C), over: both(tears, spear) }),
  yangbaoji: song({ skin: T, frame: [23, 74, 14], brow: 1.6, chin: null, beard: 4, wear: mirror(S, R), over: sword }),
  liujizong: song({ skin: F, frame: [20, 74, 11], brow: 1, chin: 5, wear: scaled(G, V), hat: strap(G, V), over: spear }),
  liweiSong: song({ skin: T, frame: [21, 73, 12], brow: 0.8, chin: null, lip: 3, wear: scaled(L, Q), hat: banded(Q), under: bow, over: arrow }),
  guolunSong: song({ skin: J, frame: [22, 74, 13], brow: 1.8, open: 4, mouth: 'smile', chin: 3, wear: quilted(N), hat: strap(I, W), over: crossbow }),
  // 왼손의 쇠몽둥이와 오른손의 쇠채찍
  wangguiSong: song({ skin: U, frame: [24, 76, 15], brow: 2, open: 5, thick: 5, mouth: 'frown', chin: null, beard: 3, wear: maned(B, R), hat: spiked(B, R), over: both(scarred(58, 30), maces) }),
  renfu: song({ skin: T, frame: [23, 77, 14], brow: 1.8, open: 5, thick: 4, mouth: 'frown', chin: 7, wear: maned(G, R), hat: songHelm(G, R), over: ironClub }),
  sangyi: song({ skin: J, frame: [22, 75, 13], brow: 1, open: 3, mouth: 'calm', chin: 4, wear: scaled(I, N), hat: turban(B), over: sword }),
  liusuSong: song({ skin: F, brow: 1.2, chin: null, lip: 4, wear: mirror(S, Y), hat: strap(S, Y), over: spear }),
  renhuailiang: song({ skin: F, frame: [20, 71, 12], brow: 1, open: 6, mouth: 'shout', chin: null, lip: null, wear: scaled(G, R), hat: songHelm(S, R), over: longSpear }),
  wuyingSong: song({ skin: T, frame: [21, 76, 12], brow: 0.6, open: 4, chin: 6, wear: mirror(S, A), hat: songHelm(S, A), over: halberd }),
  zhuguan: song({ skin: J, frame: [24, 74, 15], brow: 0.8, chin: null, beard: 5, ...grey, wear: scaled(I, Q), hat: strap(I, R), over: spear }),
  zhaojin: song({ skin: T, brow: 1.4, chin: 3, wear: mirror(I, G), hat: songHelm(I, G), over: blade }),
  gengfu: clerk({ skin: F, frame: [19, 75, 9], brow: 0.8, mouth: 'smile', chin: 6, wear: round(V), hat: longWings(), over: slips }),
  wangkai: song({ skin: F, frame: [21, 75, 12], brow: 1, open: 4, mouth: 'smile', chin: 5, wear: maned(S, V), hat: songHelm(S, V), over: longSpear }),
  wangjiSong: song({ skin: U, frame: [20, 72, 12], brow: 1.8, open: 5, mouth: 'smile', chin: null, beard: 1, wear: quilted(B), hat: messy, over: blade }),
  wangshidan: song({ skin: T, frame: [23, 73, 14], brow: 0.6, chin: 4, wear: scaled(L, V), hat: strap(I, V), over: torch }),
  zhejimin: song({ skin: J, frame: [22, 75, 13], brow: 1.4, chin: null, beard: 2, nose: 14, wear: both(mirror(S, Q), pelts), hat: songHelm(S, B), over: sword }),
  zhangzhi: clerk({ skin: T, frame: [21, 75, 12], brow: 1.4, open: 5, mouth: 'smile', chin: 5, wear: round(V), hat: longWings(), over(p) { for (const [y, ink] of [[96, R], [90, A], [84, Y], [78, V]]) p.paint(limb(66, y, 4, 94, y - 2, 4), ink, { tone: 1 }); } }),
  wangyuqing: song({ skin: F, frame: [22, 75, 13], brow: -0.4, open: 4, mouth: 'frown', chin: 7, wear: mirror(I, C), hat: strap(I, C), over: spear }),
  sunjiSong: song({ skin: T, brow: 0.8, chin: 2, wear: scaled(L, C), hat: banded(C), under: bow, over: arrow }),
  // 오른쪽 눈에 화살을 맞은 장수
  zhangjie: song({ skin: U, frame: [22, 75, 13], brow: 2, open: 5, thick: 5, mouth: 'shout', chin: null, beard: 2, wear: maned(I, A), hat: spiked(I, A), over: both((p) => p.paint(limb(26, 33, 1.8, 70, 49, 1.8), C, { tone: 0.7 }).paint(ellipse(59, 46, 7.4, 6.4), C, { tone: 0.8 }).paint(ellipse(59, 47, 3, 3), R, { tone: 0.6 }), sword) }),
  gehuaimin: song({ skin: F, frame: [25, 74, 16], brow: 0, open: 5, thick: 3, mouth: 'smile', chin: 4, lip: 5, wear: maned(G, P), hat: songHelm(G, P), over: map }),
  caoying: song({ skin: T, frame: [21, 75, 12], brow: 1.6, chin: 3, wear: scaled(S, B), hat: songHelm(S, B), over: spear }),
  liuheSong: song({ skin: U, brow: 1.2, chin: null, beard: 3, wear: scaled(L, H), hat: furry(H), over: halberd }),
  liuzhanSong: song({ skin: F, frame: [23, 73, 14], brow: 0.4, open: 5, chin: null, lip: 4, wear: mirror(I, J), hat: strap(I, J), over: sword }),
  xiangjin: song({ skin: J, brow: 1, chin: null, beard: 1, wear: scaled(L, J), hat: banded(J), under: bow, over: arrow }),
  zhaoxunSong: song({ skin: F, frame: [19, 71, 11], brow: 0.4, open: 6, mouth: 'smile', chin: null, lip: null, wear: scaled(S, W), hat: folded(W), over: map }),
  jingtai: song({ skin: F, frame: [20, 76, 11], brow: 1.2, open: 3, mouth: 'smile', chin: 6, wear: mirror(S, K), hat: longWings(), under: bow, over: arrow }),
  // 감주의 회흘과 하서의 도시들
  yeluoge: huihe({ skin: J, frame: [25, 74, 16], brow: 0.4, open: 6, mouth: 'frown', beard: 5, wear: felted(Z, G), hat: peach(), over: sword }),
  ganzhouMinister: huihe({ skin: F, frame: [20, 75, 11], brow: 0.4, beard: null, chin: 8, lip: 6, ...grey, wear: deep(Z, G), hat: furred(N, W, G), over: scroll }),
  liangzhouChief: huihe({ skin: U, frame: [24, 75, 15], brow: 1.8, beard: 3, wear: both(scaled(I, Z), pelts), hat: furred(B, H, G), over: spear }),
  shazhouGeneral: huihe({ skin: F, frame: [21, 76, 12], brow: 1, beard: null, chin: 6, wear: mirror(S, Y), hat: wing(S, Y), over: halberd }),
  suzhouChief: huihe({ skin: T, frame: [22, 73, 13], brow: 1.4, open: 5, beard: 2, hat: furred(J, H, Y), under: bow, over: arrow }),
  // 청당의 토번과 난주의 부족
  gusiluo: tubo({ skin: T, frame: [21, 76, 12], brow: 0.2, open: 3, thick: 3, mouth: 'smile', nose: 14, beard: null, chin: 7, lip: 6, wear: deep(O, G), hat: coiled(P, G), over: sutra }),
  anziluo: tubo({ frame: [24, 75, 15], brow: 2, open: 5, mouth: 'smile', beard: 4, wear: both(scaled(S, O), pelts), hat: coiled(O, G), over: sword }),
  maoniuLord: tubo({ skin: J, frame: [25, 74, 16], brow: 1, mouth: 'shout', beard: 6, wear: both(scaled(L, O), pelts), hat: coiled(L, W), over: axe }),
  zonggeLord: tubo({ skin: T, brow: 1.2, beard: 2, wear: scaled(I, O), hat: coiled(R, A), over: spear }),
  lanzhouChief: tubo({ skin: U, frame: [22, 73, 14], brow: 1.8, open: 5, beard: 1, wear: pelts, hat: tonsure(A), over: pole }),
  maxianChief: tubo({ skin: J, frame: [21, 74, 12], brow: 1, beard: 0, wear: quilted(L), hat: furry(L), under: bow, over: arrow }),
  // 요나라
  daierChief: liao({ skin: J, frame: [23, 74, 15], brow: 2, open: 4, mouth: 'shout', beard: 4, wear: both(quilted(H), pelts), hat: khitanLocks(A), over: axe }),
  liaoxingzong: liao({ skin: F, frame: [23, 74, 14], brow: 0.4, open: 5, mouth: 'smile', beard: 0, chin: 4, wear: coatY(Y, R, W), hat: khitanHat(Y, W, R), over: cup }),
  xiaohui: liao({ skin: T, frame: [24, 76, 15], brow: 1.6, open: 3, mouth: 'frown', beard: 6, ...grey, wear: maned(G, M), hat: both(khitanHat(B, H, G), wrinkles), over: whip }),
  xiaodieli: liao({ skin: J, frame: [22, 74, 13], brow: 2, open: 5, mouth: 'shout', beard: 2, wear: scaled(S, M), hat: iron(S, M), over: longSpear }),
  gudieLiao: liao({ skin: U, frame: [25, 75, 16], brow: 2.2, open: 4, mouth: 'smile', beard: 3, wear: scaled(I, H), hat: khitanLocks(R), under: bow, over: scimitar }),
  yeluzhongyuan: liao({ skin: F, frame: [22, 73, 13], brow: 1, open: 4, mouth: 'smile', beard: null, lip: 4, wear: maned(G, R), hat: khitanHat(R, W, G), over: sword }),
  xiaoxiaoyou: liao({ skin: F, frame: [21, 75, 12], brow: 0.8, open: 3, chin: 6, beard: null, wear: mirror(S, M), hat: iron(G, M), over: halberd }),
  xiaohudu: liao({ skin: F, frame: [20, 73, 11], brow: -0.4, open: 5, mouth: 'frown', beard: null, lip: 3, wear: scaled(G, A), hat: khitanHat(A, W, G), under: bow }),
  // 이야기 속의 사람들
  lideming: tangut({ skin: T, frame: [23, 77, 14], brow: -0.6, open: 3, mouth: 'smile', nose: 15, chin: 8, beard: null, lip: 7, ...grey, wear: deep(R, G), hat: both(black(G), wrinkles), over: cup }),
  weimushi: lady({ skin: T, frame: [21, 74, 12], brow: -0.8, open: 4, mouth: 'smile', nose: 13, ...grey, wear: coatY(P, G, H), hat: both(bun({ cloth: G, pin: G }), wrinkles) }),
  weimuConsort: lady({ skin: T, frame: [21, 73, 12], brow: 0.8, mouth: 'frown', nose: 12, wear: coatY(N, C, null), hat: both(bun({ high: true, cloth: N, pin: E }), rings(E)) }),
  xingping: lady({ frame: [20, 71, 11], brow: 0.8, open: 6, wear: coatY(M, Y, W), hat: both(coiffure(M, G), rings(G)) }),
  suoshiXia: lady({ skin: F, frame: [19, 72, 10], brow: -0.6, open: 5, mouth: 'smile', wear: deep(A, Y), hat: both(coiffure(R, G), rings(G)), over: lute }),
  weixuXia: tangut({ skin: F, frame: [20, 74, 11], brow: -1, open: 5, mouth: 'frown', beard: null, chin: 4, wear: lined(), hat: tonsure(E), over: letter }),
  shanyuMother: lady({ skin: T, frame: [20, 74, 11], brow: -0.4, open: 3, mouth: 'calm', nose: 13, ...white, wear: coatY(K, R, H), hat: both(bun({ cloth: K }), wrinkles), over: staff }),
  yelihou: lady({ skin: F, frame: [21, 75, 11], brow: 1, open: 4, mouth: 'frown', nose: 13, wear: deep(R, G), hat(p, team, skin) { coiffure(R, G)(p, team, skin); rings(G)(p); p.paint(curve([[32, 8], [36, -4], [44, 2], [48, -8], [52, 2], [60, -4], [64, 8], [48, 14]]), G, { tone: 1.2 }); } }),
  ningming: tangut({ skin: F, frame: [18, 73, 9], brow: -0.8, open: 5, thick: 2, mouth: 'smile', nose: 14, beard: null, lip: null, wear: hemp(W, C), hat: folded(W), over: book }),
  ninglingge: tangut({ skin: T, frame: [24, 72, 15], brow: 1.7, open: 6, mouth: 'frown', nose: 15, beard: null, lip: null, wear: lined(W, B), hat: tonsure(G) }),
  moyishi: lady({ frame: [19, 71, 10], brow: -0.6, open: 6, wear: deep(INK.dawn, W), hat: both(coiffure(INK.dawn, G), rings(E)) }),
  mozangshi: lady({ frame: [20, 73, 11], brow: 0.4, open: 4, mouth: 'smile', wear: hemp(K, C), hat: both(band(K), rings(E)), over: babe }),
  mozangepang: tangut({ skin: T, frame: [23, 74, 14], brow: 1.4, open: 2, mouth: 'smile', beard: null, chin: 5, lip: 5, wear: deep(P, G), hat: cloudCrown(G, P, Y), over: cup }),
  baiyuNurse: lady({ skin: T, frame: [22, 75, 13], brow: 1, open: 3, mouth: 'smile', nose: 14, ...white, wear: coatY(L, C, H), hat: both(bun({ cloth: L }), wrinkles) }),
  liwengui: tangut({ skin: T, frame: [20, 75, 11], brow: -0.6, open: 4, mouth: 'smile', beard: null, chin: 5, wear: lined(X, A), hat: tonsure(E), over: letter }),
  hezhenXia: tangut({ skin: F, frame: [21, 73, 12], brow: -1.2, open: 4, mouth: 'smile', beard: 1, wear: lined(X, L), hat: tonsure(G), over: both(tears, cup) }),
  xiaScribe: person({ skin: T, frame: [22, 69, 13], brow: 0, open: 6, thick: 2, mouth: 'smile', nose: 9, wear: lined(X, V), hat: tonsure(E), over: glyphs }),
  xiaShepherd: tangut({ skin: U, frame: [21, 73, 12], brow: -0.4, open: 4, mouth: 'smile', beard: 0, wear: pelts, hat: tonsure(I), over: lambArm }),
  caoweiSong: song({ skin: T, frame: [21, 77, 12], brow: 1.4, open: 3, mouth: 'smile', chin: 9, lip: 6, ...grey, wear: round(R), hat: both(longWings(I), wrinkles), over: map }),
  yanggaoSong: clerk({ skin: F, frame: [22, 74, 13], brow: -1, open: 6, mouth: 'frown', chin: 5, wear: round(V), hat: longWings(), over: letter }),
  zheweizhong: song({ skin: J, frame: [23, 75, 14], brow: 0.2, open: 2, mouth: 'smile', nose: 14, chin: null, beard: 5, lip: 6, ...grey, wear: both(mirror(I, Q), pelts), hat: turban(Q) }),
  shanchengMonk: person({ skin: U, frame: [20, 76, 11], brow: 0, open: 4, thick: 4, mouth: 'smile', nose: 15, chin: null, lip: null, wear: hemp(INK.dawn, G), hat: bald, over: sutra }),
  fanyong: clerk({ skin: F, frame: [23, 74, 14], brow: -0.8, open: 3, mouth: 'smile', chin: 10, lip: 7, ...white, wear: round(P), hat: both(longWings(E), wrinkles), over: cup }),
  fanzhongyan: clerk({ skin: F, frame: [20, 77, 10], brow: 0.8, open: 4, mouth: 'calm', nose: 14, chin: 9, lip: 6, ...grey, wear: round(P), hat: longWings(I), over: torch }),
  hanqiSong: clerk({ skin: F, frame: [22, 74, 13], brow: 1, open: 5, mouth: 'frown', chin: 5, lip: 4, wear: round(R), hat: longWings(), over: tears }),
  xiasong: clerk({ skin: T, frame: [24, 74, 15], brow: 0.8, open: 5, mouth: 'shout', chin: 6, lip: 5, wear: round(P), hat: longWings(), over: scroll }),
  chongshiheng: song({ skin: T, frame: [21, 76, 12], brow: 1, open: 3, mouth: 'smile', chin: 7, lip: 5, wear: round(L), hat: black(), over: turtle }),
  wangsongSong: song({ skin: J, frame: [22, 73, 13], brow: 0.2, open: 5, mouth: 'smile', chin: null, beard: 0, wear: patched(K), hat: bald, over: turtle }),
  pangjiSong: clerk({ skin: F, frame: [21, 76, 12], brow: 0.4, open: 3, mouth: 'smile', chin: 11, lip: 6, ...grey, wear: round(P), hat: longWings(I), over: slips }),
  zhangkangSong: song({ skin: F, frame: [20, 75, 11], brow: 1.4, open: 5, mouth: 'smile', chin: 4, wear: mirror(S, R), hat: longWings(), over: flag(Q) }),
  soulCaller: lady({ skin: T, frame: [20, 74, 10], brow: -1.2, open: 4, mouth: 'shout', nose: 12, ...white, wear: hemp(C, K), hat: both(band(W), wrinkles), over: both(tears, oldCoat) }),
  linzhouElder: person({ skin: U, frame: [20, 76, 10], brow: -0.8, open: 3, thick: 4, mouth: 'smile', nose: 13, chin: 11, lip: 6, ...white, wear: patched(D), hat: both(folded(K), wrinkles), over: bowl }),
  xiaodilie: liao({ skin: T, frame: [20, 76, 11], brow: 0.8, open: 3, mouth: 'smile', beard: null, chin: 7, wear: coatY(N, G, H), hat: khitanHat(N, H, E), over: scroll }),
};
