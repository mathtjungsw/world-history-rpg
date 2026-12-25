import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arrow, javelins, topknot, whip } from './portraits-belisarius.js';
import { bow, pole } from './portraits-caocao.js';
import { both, plate, scaled } from './portraits-gimyusin.js';
import { person as figure } from './portraits-goryeo.js';
import { axe, quill } from './portraits-jeanne.js';
import { book, scarred, spear, sword, wrinkles } from './portraits-saladin.js';
import { mirror, round, scroll } from './portraits-tang.js';
import { brush } from './portraits-wanggeon.js';
import { strands, tuft } from './portrait-parts.js';
import { bun, capped, coatY, crested, flag, furry, halberd, hemp, letter, maned, officer, patched, quilted, ropes, soft, spiked, square, tears, torch, turban, vest, wavy, winged, wrapped } from './portraits-zhuyuanzhang.js';

// 누르하치 편의 인물. 누르하치와 슈르가치의 얼굴, 귀 덮개를 단 담비 모자와 은으로 만든 연꽃, 땋은 머리, 용무늬 옷은
// 조선의 신충일이 1596년에 보고 적은 글(『선조실록』)을 따랐다. 나머지 인물의 생김새는 모두 게임용 각색이다.

const T = INK.tan, F = INK.pale, U = INK.umber, J = INK.jujube, S = INK.steel, I = INK.iron, G = INK.bronze, B = INK.black, W = INK.snow, L = INK.leather, R = INK.rome, H = INK.hide, A = INK.water, V = INK.leaf, C = INK.cream, N = INK.night, Y = INK.yellow, E = INK.silver;
const M = INK.manju, Q = INK.jurchen, D = INK.daming, O = INK.mongol, X = INK.joseon, K = INK.stone, P = INK.fatimid;
const grey = { hair: INK.iron }, white = { hair: INK.silver };
// 민머리를 그리려면 모자에도 살빛을 알려 주어야 한다
const person = ({ hat, skin = INK.skin, ...more }) => figure({ skin, ...more, hat: (p, team) => hat(p, team, skin) });
const pelt = (x, y) => (tuft(x, y) ? -1.2 : 0.5);
const studs = (x, y) => (Math.hypot((Math.floor(x) % 9) - 4.5, (Math.floor(y) % 9) - 4.5) < 1.7 ? 1.7 : -0.05);

// ---- 머리

// 앞머리를 밀고 뒤에만 남겨 땋은 두 가닥 머리
export const queues = (tie = R, hair = INK.hair) => (p) => {
  for (const side of [-1, 1]) {
    p.paint(curve([[48 + side * 19, 28], [48 + side * 25, 34], [48 + side * 26, 52], [48 + side * 21, 50]]), hair, { tone: 0.4, detail: strands });
    for (let k = 0; k < 6; k += 1) p.paint(ellipse(48 + side * (25 + k * 0.7), 54 + k * 7.4, 3.8 - k * 0.24, 4.8), hair, { tone: k % 2 ? 0.9 : 0.3, detail: strands });
    p.paint(limb(48 + side * 26, 97, 1.9, 48 + side * 32, 97, 1.9), tie, { tone: 0.9 });
  }
};
export const shorn = (tie = R, hair = INK.hair) => (p, team, skin) => {
  p.paint(curve([[26, 40], [26, 24], [35, 13], [48, 9], [61, 13], [70, 24], [70, 40], [63, 34], [48, 32], [33, 34]]), skin, { tone: 0.5, edge: false, detail: (x, y) => (y < 24 && Math.floor(x * 1.3 + y * 0.7) % 5 === 0 ? -0.5 : 0.1) });
  p.paint(curve([[25, 34], [25, 22], [34, 11], [48, 7], [62, 11], [71, 22], [71, 34], [66, 22], [58, 14], [48, 12], [38, 14], [30, 22]]), hair, { tone: 0.3, detail: strands });
  queues(tie, hair)(p);
};
// 귀 덮개를 단 털모자. tuftInk는 꼭대기의 털 술
const sable = (crown = M, tuftInk = R, fur = H) => (p) => {
  queues()(p);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 28], [48 + side * 30, 33], [48 + side * 32, 52], [48 + side * 27, 60], [48 + side * 21, 50]]), fur, { tone: side < 0 ? 0.6 : 0.1, detail: pelt });
  p.paint(curve([[25, 30], [29, 13], [41, 5], [55, 5], [67, 13], [71, 30], [48, 26]]), crown, { tone: 0.6, detail: (x) => (Math.floor(Math.abs(x - 48)) % 12 === 0 ? -1 : 0.1) });
  p.paint(curve([[48, 6], [37, 5], [31, 12], [38, 11], [42, 17], [48, 12], [54, 17], [58, 11], [65, 12], [59, 5]]), tuftInk, { tone: 0.8, detail: strands }).paint(ellipse(48, 4, 3.4, 3.4), G, { tone: 1.1 });
  p.paint(curve([[18, 38], [21, 23], [34, 17], [62, 17], [75, 23], [78, 38], [48, 33]]), fur, { tone: 0.7, detail: pelt });
};
// 놋못을 박은 천으로 목을 덮고 꼭대기에 대롱과 술을 세운 투구
const tubed = (metal = S, cloth = M, plume = R) => (p) => {
  queues()(p);
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 28], [48 + side * 31, 36], [48 + side * 33, 60], [48 + side * 24, 69], [48 + side * 20, 52]]), cloth, { tone: side < 0 ? 0.6 : 0.1, detail: studs }).line(G, 2, 48 + side * 32, 40, 48 + side * 32, 61, 1.4);
  p.paint(curve([[24, 32], [27, 17], [38, 6], [45, 0], [51, 0], [58, 6], [69, 17], [72, 32], [48, 28]]), metal, { tone: 0.5, detail: (x) => (Math.floor(Math.abs(x - 48)) % 11 === 0 ? -1.2 : 0.1) });
  p.paint(limb(48, 2, 2.6, 48, -12, 1.8), G, { tone: 1.1 });
  p.paint(curve([[48, -12], [39, -8], [33, 3], [37, 10], [42, 3], [48, 9], [54, 3], [59, 10], [63, 3], [57, -8]]), plume, { tone: 0.8, detail: strands });
  p.paint(curve([[20, 36], [27, 29], [48, 26], [69, 29], [76, 36], [48, 33]]), G, { tone: 0.8 }).paint(ellipse(48, 20, 4.4, 5), plume, { tone: 1.1 }).paint(ellipse(48, 20, 2, 2.4), G, { tone: 1.3 });
};
// 끝 무렵 명나라 장수의 투구. 양옆의 봉황 날개와 높은 붉은 상모
export const winged2 = (metal = S, plume = R) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 28], [48 + side * 31, 38], [48 + side * 32, 62], [48 + side * 23, 70], [48 + side * 20, 52]]), team, { tone: side < 0 ? 0.6 : 0.1, detail: studs });
  p.paint(curve([[48, -6], [40, -13], [27, -10], [18, 2], [16, 16], [24, 8], [33, 3], [47, 4]]), plume, { tone: 0.9, detail: strands });
  p.paint(curve([[24, 32], [27, 16], [39, 5], [48, 1], [57, 5], [69, 16], [72, 32], [48, 28]]), metal, { tone: 0.6, detail: (x) => (Math.floor(Math.abs(x - 48)) % 11 === 0 ? -1.2 : 0.1) });
  p.paint(limb(48, 2, 2.6, 48, -7, 2), G, { tone: 1.1 });
  for (const side of [-1, 1]) for (const [k, tone] of [[1, 0.4], [0, 1]]) p.paint(curve([[48 + side * 20, 30], [48 + side * (30 + k * 2), 24 + k * 3], [48 + side * (37 + k), 10 + k * 7], [48 + side * (38 + k), -2 + k * 9], [48 + side * 30, 7 + k * 7], [48 + side * 21, 17]]), G, { tone, detail: (x, y) => (Math.floor(Math.abs(x - 48) * 0.7 + y * 0.6) % 5 === 0 ? -1.1 : 0.2) });
  p.paint(limb(24, 31, 3, 72, 31, 3), G, { tone: 0.8 }).paint(ellipse(48, 19, 5, 5.6), plume, { tone: 1 }).paint(ellipse(48, 19, 2.2, 2.6), G, { tone: 1.3 });
};
// 챙이 넓은 무쇠 모자
export const kettle = (metal = I, band = null) => (p, team) => {
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 28], [48 + side * 29, 38], [48 + side * 29, 58], [48 + side * 22, 64], [48 + side * 20, 48]]), band ?? team, { tone: side < 0 ? 0.5 : 0, detail: studs });
  p.paint(curve([[28, 26], [32, 11], [48, 3], [64, 11], [68, 26], [48, 23]]), metal, { tone: 0.7, detail: (x) => (Math.floor(Math.abs(x - 48)) % 10 === 0 ? -1 : 0.1) });
  p.paint(curve([[11, 35], [28, 25], [48, 22], [68, 25], [85, 35], [66, 33], [48, 30], [30, 33]]), metal, { tone: 0.3 }).paint(limb(29, 24, 2, 67, 24, 2), band ?? team, { tone: 0.9 });
  p.paint(curve([[48, 4], [41, 1], [42, -7], [48, -11], [54, -7], [55, 1]]), R, { tone: 0.9, detail: strands });
};
// 조선 무관의 붉은 술을 단 검은 전립
export const felt = (p) => {
  p.paint(ellipse(48, 22, 34, 8.6), B, { tone: 0.8 }).paint(curve([[31, 22], [33, 5], [48, 0], [63, 5], [65, 22], [48, 27]]), B, { tone: 1.2 });
  p.paint(limb(31, 20, 2.2, 65, 20, 2.2), Y, { tone: 0.7 }).paint(curve([[48, 2], [36, -2], [26, 6], [24, 16], [32, 10], [40, 9]]), R, { tone: 0.9, detail: strands });
  for (let k = 0; k < 7; k += 1) for (const side of [-1, 1]) p.paint(ellipse(48 + side * (24 - k * 2.4), 34 + k * 7, 1.8, 2), k % 2 ? Y : A, { tone: 1 });
};

// ---- 옷

// 담비 가장자리를 댄 용무늬 옷과 담비 목도리
const sableRobe = (ink = M, thread = G) => (p) => {
  p.paint(curve([[2, 104], [7, 84], [24, 74], [40, 71], [56, 71], [72, 74], [89, 84], [94, 104]]), ink, { tone: 0.3, detail: (x) => (Math.floor(x) % 14 === 0 ? -0.8 : 0) });
  for (const [x, y] of [[48, 99], [17, 91], [79, 91]]) { p.line(thread, 3, x - 7, y - 3, x - 2, y + 3, 2).line(thread, 3, x - 2, y + 3, x + 3, y - 3, 2).line(thread, 3, x + 3, y - 3, x + 8, y + 3, 2).line(R, 3, x - 6, y + 2, x - 1, y + 6, 1.4).line(V, 3, x + 3, y + 2, x + 8, y + 6, 1.4).paint(ellipse(x + 8, y - 3, 2.2, 1.8), thread, { tone: 1.3 }); }
  p.paint(curve([[20, 78], [34, 72], [48, 78], [62, 72], [76, 78], [74, 89], [60, 86], [48, 93], [36, 86], [22, 89]]), H, { tone: 0.7, detail: pelt });
};
// 놋못을 박은 천 갑옷. 어깨에 쇠판을 얹는다
export const brigandine = (ink = null, trim = G) => (p, team) => {
  p.paint(curve([[2, 104], [7, 84], [24, 74], [40, 71], [56, 71], [72, 74], [89, 84], [94, 104]]), ink ?? team, { tone: 0.3, detail: studs });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 22, 76], [48 + side * 36, 78], [48 + side * 45, 92], [48 + side * 30, 90]]), trim, { tone: side < 0 ? 0.9 : 0.4, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) });
  p.paint(limb(48, 80, 1.6, 48, 104, 1.6), trim, { tone: 0.7 }).paint(curve([[34, 73], [48, 79], [62, 73], [65, 79], [48, 88], [31, 79]]), trim, { tone: 0.4 });
  p.paint(ellipse(48, 94, 7, 7), S, { tone: 1 }).paint(ellipse(48, 94, 4.6, 4.6), S, { tone: 0.4 });
};

// ---- 손에 든 것과 표시

export const gun = (p) => p.paint(limb(74, 104, 3.6, 82, 70, 3), L, { tone: 0.6 }).paint(limb(80, 80, 2.4, 91, 14, 2), I, { tone: 0.9 }).paint(ellipse(81, 64, 2.6, 2.6), Y, { tone: 1.6 }).line(W, 3, 81, 60, 78, 48, 1.3).line(W, 4, 78, 48, 82, 38, 1);
export const cannon = (p) => { p.paint(limb(60, 96, 9, 94, 78, 7), R, { tone: -0.2, detail: (x, y) => (Math.floor(x + y * 0.5) % 11 < 2 ? 1.3 : 0) }).paint(ellipse(95, 77.6, 5, 7), I, { tone: 0.5 }).paint(ellipse(95.4, 77.6, 2.8, 4.4), B, { tone: 0.2 }); };
const whitePike = (p) => { for (const [x, tone] of [[84, 1], [92, 0.3]]) p.paint(limb(x + 2, 12, 1.8, x - 4, 104, 1.8), W, { tone }).paint(shape([[x + 2.4, -8], [x + 7, 4], [x + 2, 14], [x - 3, 4]], { round: 0.6 }), S, { tone: 1.1 }).paint(ellipse(x + 1.6, 16, 3.6, 3), R, { tone: 0.9 }); };
const ginseng = (p) => { p.paint(curve([[80, 66], [87, 72], [87, 86], [82, 95], [76, 86], [75, 73]]), INK.sand, { tone: 0.9 }); for (const [a, b, c, d] of [[78, 90, 70, 101], [84, 91, 91, 101], [81, 93, 80, 103], [76, 76, 68, 82], [87, 76, 94, 82]]) p.paint(limb(a, b, 1.8, c, d, 0.8), INK.sand, { tone: 0.7 }); for (const [x, y, t] of [[74, 54, -40], [82, 49, 0], [90, 54, 40]]) p.paint(ellipse(x, y, 3.4, 7, t), V, { tone: 0.8 }); p.paint(limb(81, 67, 1, 82, 54, 1), V, { tone: 0.3 }); for (const [x, y] of [[79, 43], [83, 40], [86, 44]]) p.paint(ellipse(x, y, 2, 2), R, { tone: 1.1 }); };
const eyeArrow = (p) => p.paint(limb(58, 45, 1.2, 90, 26, 1.2), L, { tone: 1 }).paint(shape([[88, 22], [98, 16], [96, 26], [90, 31]], { round: 0.2 }), W, { tone: 0.9 }).line(R, 2, 58, 49, 57, 61, 1.8);
const pipa = (p) => { p.paint(ellipse(74, 92, 14, 15), L, { tone: 0.9 }).paint(limb(80, 80, 3, 92, 50, 2.2), L, { tone: 0.5 }); for (const d of [-2, 0, 2]) p.line(W, 3, 72 + d, 100, 90 + d * 0.4, 52, 0.7); p.paint(limb(68, 98, 1.6, 79, 101, 1.6), B, { tone: 0.8 }); };
const rings = (ink = G) => (p) => { for (const side of [-1, 1]) for (let k = 0; k < 3; k += 1) p.paint(ellipse(48 + side * (22.4 + k * 0.4), 52 + k * 5, 2, 2.4), ink, { tone: 1.2 }); };
const flameHand = (p) => p.paint(ellipse(82, 92, 12, 4), G, { tone: 0.9 }).paint(curve([[73, 90], [70, 76], [78, 70], [80, 54], [88, 68], [94, 78], [91, 90]]), INK.dawn, { tone: 1.4 }).paint(curve([[78, 90], [78, 80], [83, 70], [87, 80], [86, 90]]), Y, { tone: 1.6 });
const key = (p) => p.paint(ellipse(84, 64, 6, 6), G, { tone: 1 }).paint(ellipse(84, 64, 3, 3), B, { tone: 0.3 }).paint(limb(84, 70, 1.8, 82, 96, 1.8), G, { tone: 0.8 }).paint(limb(82, 94, 1.6, 90, 95, 1.6), G, { tone: 1 }).paint(limb(82, 88, 1.6, 88, 89, 1.6), G, { tone: 1 });
const pearls = (p) => { for (let k = 0; k <= 10; k += 1) p.paint(ellipse(48 + Math.cos((k / 10) * Math.PI) * 18, 78 + Math.sin((k / 10) * Math.PI) * 16, 2.4, 2.4), k % 3 ? W : R, { tone: 1.1 }); };
export const brick = (p) => p.paint(shape([[66, 86], [90, 80], [97, 90], [73, 98]], { round: 0.05 }), K, { tone: 0.9 }).paint(shape([[73, 98], [97, 90], [97, 99], [74, 104]], { round: 0.05 }), K, { tone: 0 });
export const sheaf = (p) => { for (let k = 0; k < 7; k += 1) p.paint(limb(80 + (k - 3) * 0.8, 100, 0.9, 80 + (k - 3) * 4, 54 + Math.abs(k - 3) * 3, 0.9), INK.sand, { tone: 0.6 }).paint(ellipse(80 + (k - 3) * 4.4, 50 + Math.abs(k - 3) * 3, 2, 5, (k - 3) * 8), Y, { tone: 0.6 }); p.paint(limb(76, 82, 2, 85, 82, 2), L, { tone: 0.7 }); };
export const inkBadge = (p) => { for (const [a, b, c, d] of [[74, 74, 92, 71], [76, 79, 93, 76], [78, 84, 94, 81]]) p.line(N, 1, a, b, c, d, 1.4); };

// ---- 묶음

const manju = (more) => person({ skin: T, frame: [21, 74, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, lip: 3, wear: brigandine(), hat: tubed(), ...more });
const wild = (more) => person({ skin: T, frame: [22, 74, 13], brow: 1.6, open: 4, thick: 4, mouth: 'frown', nose: 12, lip: 3, wear: coatY(Q, L, H), hat: sable(Q, R, L), ...more });
const ming = (more) => person({ skin: F, frame: [21, 75, 12], brow: 1.2, open: 4, thick: 3, mouth: 'calm', nose: 12, chin: 6, lip: 5, wear: brigandine(), hat: winged2(), ...more });
const steppe = (more) => person({ skin: U, frame: [23, 74, 14], brow: 1.4, open: 3, thick: 4, mouth: 'frown', nose: 11, lip: 4, wear: coatY(O, G, H), hat: capped(O, H, R), ...more });
const wife = (more) => person({ skin: F, frame: [19, 72, 10], brow: 0, open: 5, thick: 2, mouth: 'calm', nose: 10, lash: true, wear: coatY(M, W, H), hat: bun({ high: true, pin: E, flower: R }), over: rings(E), ...more });

export const NURHACI = {
  // 건주여진. 길고 쇳빛인 얼굴, 곧고 큰 코, 좌우 여남은 올의 콧수염, 모자 위의 은 연꽃과 흰 털 술
  nurhaci(p, team) {
    sableRobe(M, G)(p);
    person({ skin: T, frame: [18, 79, 9], brow: 1.3, open: 4, thick: 3, mouth: 'calm', nose: 16, lip: 2, wear: () => {}, hat: sable(M, W, H) })(p, team);
    p.paint(ellipse(48, -2, 12, 9), W, { tone: 0.6, detail: pelt });
    for (const [x, t] of [[38, -38], [43, -18], [48, 0], [53, 18], [58, 38]]) p.paint(ellipse(x, 6 - Math.abs(x - 48) * -0.1, 3.4, 6, t), E, { tone: 0.9 });
    p.paint(limb(48, -7, 2.6, 48, 0, 3.4), E, { tone: 1 }).paint(ellipse(48, -10, 2.8, 3), E, { tone: 1.3 });
  },
  eidu: manju({ frame: [23, 74, 14], brow: 1.8, open: 5, thick: 4, mouth: 'smile', nose: 12, beard: 1, over: both(scarred(32, 52), sword) }),
  anfiyanggu: manju({ skin: J, frame: [22, 75, 13], brow: 0.8, beard: 3, hat: tubed(I, L, W), wear: brigandine(L, S), over: axe }),
  murhaci: manju({ frame: [20, 73, 11], brow: 0.2, open: 5, mouth: 'smile', nose: 11, wear: vest, hat: shorn(), under: bow }),
  // 살찌고 크며 희고 네모진 얼굴, 귀에 건 은고리
  surgaci: manju({ skin: F, frame: [26, 75, 19], brow: 0.6, open: 4, thick: 3, mouth: 'frown', nose: 12, lip: 4, wear: sableRobe(INK.royal, S), hat: sable(INK.royal, W, H), over: both(rings(E), pole) }),
  gongzhenglu: person({ skin: F, frame: [19, 76, 9], brow: -0.2, open: 3, mouth: 'smile', nose: 13, chin: 12, lip: 7, ...grey, wear: hemp(M, W), hat: square(B), over: brush }),
  ginsengHealer: person({ skin: U, frame: [20, 74, 11], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 12, chin: 8, lip: 5, ...white, wear: hemp(V, L), hat: both(shorn(L, INK.silver), wrinkles), over: ginseng }),
  yambulu: manju({ skin: U, frame: [24, 73, 16], brow: 2, open: 5, thick: 4, mouth: 'shout', wear: vest, hat: shorn(L), over: spear }),
  uringga: manju({ frame: [19, 74, 10], brow: 1.4, open: 4, mouth: 'smile', lip: 1, wear: coatY(L, M, H), hat: shorn(M), under: bow }),
  orgoni: manju({ frame: [20, 75, 10], brow: 1.8, open: 3, wear: brigandine(V, S), hat: tubed(S, V, Y), under: bow }),
  loko: manju({ skin: F, frame: [21, 73, 12], brow: 0.8, open: 3, mouth: 'smile', lip: 4, wear: coatY(V, W, L), hat: sable(V, Y, L), over: arrow }),
  fiongdon: manju({ frame: [22, 77, 12], brow: 1.6, open: 5, mouth: 'frown', nose: 14, chin: 4, lip: 5, wear: brigandine(M, G), hat: tubed(S, M, W), under: bow }),
  hohori: manju({ skin: F, frame: [23, 75, 14], brow: 0.4, open: 4, mouth: 'smile', nose: 12, beard: 2, lip: 4, wear: sableRobe(V, G), hat: sable(V, R, H), over: halberd }),
  hurhan: manju({ frame: [21, 72, 13], brow: 1.4, open: 5, mouth: 'smile', nose: 11, lip: 2, wear: brigandine(A, S), hat: tubed(S, A, R), over: spear }),
  yanggurli: manju({ skin: J, frame: [22, 74, 14], brow: 2, open: 5, thick: 4, mouth: 'shout', beard: 0, wear: brigandine(INK.daqi, G), hat: tubed(I, INK.daqi, R), over: both(scarred(60, 50), axe) }),
  cuyen: manju({ skin: F, frame: [20, 74, 11], brow: 2.2, open: 5, thick: 3, mouth: 'frown', nose: 14, lip: 1, wear: brigandine(W, G), hat: tubed(S, W, R), over: sword }),
  erdeni: manju({ skin: F, frame: [19, 76, 9], brow: 0, open: 3, mouth: 'smile', nose: 13, chin: 5, lip: 4, wear: sableRobe(INK.osman, G), hat: sable(INK.osman, W, H), over: both(letter, inkBadge) }),
  daisan: manju({ skin: F, frame: [21, 76, 12], brow: 0.8, open: 4, mouth: 'calm', nose: 14, chin: 3, lip: 4, wear: brigandine(R, G), hat: tubed(G, R, R), over: flag(R) }),
  amin: manju({ skin: F, frame: [24, 74, 16], brow: 1.9, open: 4, thick: 4, mouth: 'smile', nose: 12, lip: 4, wear: brigandine(A, G), hat: tubed(S, A, Y), over: flag(A) }),
  manggultai: manju({ skin: J, frame: [23, 73, 15], brow: 2.4, open: 6, thick: 5, mouth: 'shout', nose: 12, beard: 1, wear: brigandine(M, S), hat: tubed(I, M, B), over: flag(M) }),
  hongtaiji: manju({ skin: J, frame: [22, 75, 13], brow: 0.8, open: 4, mouth: 'smile', nose: 14, lip: 4, chin: 2, wear: brigandine(W, G), hat: tubed(S, W, W), over: flag(W) }),
  fanwencheng: person({ skin: F, frame: [20, 74, 10], brow: -0.2, open: 4, mouth: 'calm', nose: 13, chin: 4, lip: 4, wear: hemp(N, C), hat: soft(B), over: scroll }),
  unege: manju({ skin: U, frame: [23, 74, 14], brow: 1, open: 3, thick: 4, wear: coatY(O, M, H), hat: spiked(S, M, H), over: torch }),
  yotoM: manju({ skin: F, frame: [20, 72, 11], brow: 1, open: 5, mouth: 'smile', nose: 11, lip: 1, wear: mirror(S), hat: tubed(S, R, W), over: spear }),
  // 여진의 여러 부족
  turunKeeper: wild({ skin: U, frame: [24, 73, 16], brow: 1.2, beard: 4, over: axe }),
  lidai: wild({ frame: [21, 76, 11], brow: 0.4, open: 3, mouth: 'smile', chin: 6, lip: 5, ...grey, wear: scaled(I, Q), hat: sable(L, Q, H), over: pole }),
  nesin: wild({ skin: J, frame: [22, 74, 13], brow: 2.2, open: 5, mouth: 'shout', wear: plate(I), hat: spiked(I, Q, L), over: both(scarred(58, 50), sword) }),
  donggoAhai: wild({ skin: T, frame: [20, 77, 9], brow: 1.8, open: 3, mouth: 'smile', nose: 14, chin: 5, wear: coatY(V, L, L), hat: sable(V, B, L), over: arrow }),
  onggoloKeeper: wild({ frame: [23, 75, 14], brow: 1.4, beard: 5, lip: 5, wear: scaled(I, L), hat: spiked(I, R, L), over: torch }),
  bamuni: wild({ skin: U, frame: [21, 73, 13], brow: 2, open: 5, mouth: 'shout', wear: coatY(L, Q, H), hat: furry(L, L, Q), under: bow }),
  tomohoChief: wild({ skin: J, frame: [25, 74, 17], brow: 1, thick: 5, mouth: 'smile', beard: 6, lip: 5, wear: vest, hat: shorn(Q), over: halberd }),
  olhonKeeper: wild({ skin: F, frame: [20, 75, 11], brow: -0.4, open: 5, mouth: 'frown', chin: 3, wear: quilted(A), hat: sable(A, R, L), over: pole }),
  altaiJ: wild({ frame: [21, 72, 13], brow: 1.8, open: 4, wear: coatY(Q, R, L), hat: shorn(R), under: bow }),
  daidu: wild({ skin: F, frame: [19, 77, 8], brow: 0.6, open: 3, mouth: 'calm', nose: 15, chin: 8, lip: 6, ...grey, wear: sableRobe(Q, G), hat: sable(Q, W, H), over: both(wrinkles, arrow) }),
  ningucin: wild({ skin: U, frame: [22, 75, 13], brow: 2.4, open: 4, thick: 5, mouth: 'shout', beard: 2, wear: scaled(I, R), hat: spiked(I, B, L), over: both(scarred(32, 52), axe) }),
  menggebulu: wild({ skin: F, frame: [22, 74, 14], brow: -0.8, open: 5, mouth: 'frown', nose: 12, lip: 3, wear: sableRobe(INK.jin, W), hat: sable(INK.jin, R, H), over: tears }),
  bujai: wild({ skin: J, frame: [23, 75, 14], brow: 2.4, open: 5, thick: 4, mouth: 'shout', beard: 2, lip: 5, wear: plate(G), hat: spiked(G, R, H), over: sword }),
  gintaisi: wild({ skin: T, frame: [22, 77, 12], brow: 1.6, open: 4, mouth: 'frown', nose: 14, beard: 5, lip: 6, ...grey, wear: scaled(G, R), hat: spiked(S, W, H), over: flameHand }),
  narimbulu: wild({ skin: F, frame: [21, 76, 11], brow: 1.9, open: 4, mouth: 'smile', nose: 14, chin: 7, lip: 6, wear: sableRobe(R, Y), hat: sable(R, Y, H), over: whip }),
  bujantai: wild({ skin: T, frame: [21, 74, 12], brow: 0.4, open: 5, mouth: 'smile', nose: 13, lip: 4, wear: scaled(S, V), hat: spiked(S, Y, H), over: javelins }),
  baindari: wild({ skin: F, frame: [20, 73, 12], brow: -0.6, open: 4, mouth: 'smile', nose: 11, chin: 3, wear: sableRobe(INK.daqi, S), hat: sable(INK.daqi, V, L), over: brick }),
  jinzhouUla: wild({ skin: U, frame: [24, 74, 15], brow: 0.8, beard: 7, lip: 5, ...grey, wear: scaled(I, H), hat: furry(Q, H, L), over: spear }),
  nikanwailan: wild({ skin: F, frame: [18, 76, 8], brow: -0.6, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 6, lip: 5, wear: quilted(A), hat: soft(L), over: letter }),
  nomina: wild({ frame: [22, 73, 14], brow: 0.8, open: 3, mouth: 'smile', lip: 5, wear: coatY(R, L, H), hat: capped(Q, H, B), over: sword }),
  nightThief: wild({ skin: U, frame: [19, 73, 10], brow: -1.2, open: 6, thick: 3, mouth: 'frown', lip: null, wear: patched(N), hat: wrapped(N), over: ropes }),
  niowanggiyan: wild({ skin: T, frame: [20, 74, 11], brow: 1.2, open: 4, mouth: 'smile', nose: 12, wear: coatY(V, G, H), hat: shorn(G), under: bow }),
  yeheEnvoy: wild({ skin: F, frame: [21, 73, 12], brow: 1.4, open: 3, mouth: 'smile', nose: 13, chin: 4, lip: 5, wear: sableRobe(Q, R), hat: capped(R, H, G), over: scroll }),
  // 누르하치의 집안과 마을
  eiduAunt: wife({ skin: T, frame: [20, 73, 12], brow: -0.8, open: 4, mouth: 'frown', hair: INK.iron, wear: hemp(L, H), hat: bun({ cloth: A, pin: L }), over: tears }),
  oldServant: person({ skin: U, frame: [20, 75, 10], brow: -0.4, open: 3, thick: 3, mouth: 'frown', nose: 12, chin: 7, lip: 4, ...white, wear: patched(M), hat: both(shorn(L, INK.silver), wrinkles), over: axe }),
  gundai: wife({ frame: [21, 73, 12], brow: 0.8, open: 5, mouth: 'smile', wear: coatY(R, G, H), hat: bun({ high: true, pin: G, flower: W }), over: rings(G) }),
  gagai: manju({ skin: F, frame: [18, 74, 9], brow: 0.2, open: 4, thick: 2, mouth: 'smile', nose: 13, lip: 1, wear: coatY(A, W, H), hat: shorn(A), over: quill }),
  monggo: wife({ frame: [18, 71, 9], brow: -1, open: 5, mouth: 'calm', wear: coatY(P, A, W), hat: bun({ high: true, pin: E, flower: A }), over: both(rings(E), tears) }),
  abahai: wife({ frame: [19, 71, 10], brow: 0.4, open: 5, mouth: 'smile', wear: coatY(INK.osman, Y, H), hat: bun({ high: true, pin: Y, flower: Y }), over: both(rings(Y), pearls) }),
  wallBuilder: person({ skin: U, frame: [22, 74, 14], brow: -0.6, open: 3, thick: 3, mouth: 'smile', nose: 12, beard: 4, lip: 4, ...grey, wear: hemp(K, M), hat: both(shorn(L, INK.iron), wrinkles), over: brick }),
  // 조선
  sinchungil: person({ skin: F, frame: [20, 75, 10], brow: 0.4, open: 4, mouth: 'calm', nose: 13, chin: 7, lip: 5, wear: round(X), hat: felt, over: brush }),
  ganghongnip: person({ skin: F, frame: [20, 76, 10], brow: -0.8, open: 4, thick: 3, mouth: 'frown', nose: 13, chin: 9, lip: 6, wear: scaled(S, X), hat: crested({ metal: S, plume: X, trim: G }), over: letter }),
  // 몽골
  minggan: steppe({ frame: [24, 73, 16], brow: 0.2, open: 5, mouth: 'smile', beard: 2, wear: coatY(O, W, L), hat: furry(O, L, R), over: whip }),
  jaisai: steppe({ skin: J, brow: 2.2, open: 4, mouth: 'shout', beard: 3, lip: 6, wear: plate(L), hat: spiked(I, O, H), under: bow }),
  nangnuk: steppe({ skin: T, frame: [20, 72, 12], brow: 1.8, open: 5, mouth: 'smile', lip: 1, wear: coatY(R, O, H), hat: capped(R, H, O), over: spear }),
  // 명나라
  liyongfang: ming({ frame: [21, 75, 11], brow: -0.2, open: 4, mouth: 'calm', chin: 5, wear: quilted(M), hat: kettle(S, M), over: gun }),
  zhangchengyin: ming({ skin: T, frame: [22, 76, 13], brow: 1.8, open: 4, mouth: 'frown', beard: 5, lip: 6, ...grey, wear: maned(S), over: halberd }),
  zouchuxian: ming({ frame: [22, 75, 13], brow: 1, mouth: 'frown', chin: 9, ...grey, wear: brigandine(D, S), hat: winged2(I), over: sword }),
  dusong: ming({ skin: J, frame: [24, 74, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 6, lip: 5, chin: null, wear: (p, team) => vest(p, team, J), hat: winged2(G), over: both(scarred(32, 52), axe) }),
  zhaomenglin: ming({ frame: [20, 76, 10], brow: 1.2, open: 4, chin: 8, wear: mirror(S), hat: wavy({ metal: S, plume: R }), over: spear }),
  gongniansui: ming({ skin: T, frame: [22, 74, 13], brow: 1.4, open: 5, mouth: 'shout', chin: 3, wear: quilted(D), hat: kettle(I), over: cannon }),
  malin: ming({ frame: [21, 76, 11], brow: -0.8, open: 4, mouth: 'frown', chin: 11, lip: 7, ...grey, wear: brigandine(N, G), hat: winged2(S, INK.osman), over: scroll }),
  mayanM: ming({ skin: T, frame: [20, 73, 12], brow: 2, open: 5, mouth: 'shout', chin: null, lip: 3, wear: plate(S), hat: winged2(I), over: spear }),
  panzongyan: person({ skin: F, frame: [19, 77, 8], brow: 0.8, open: 4, thick: 2, mouth: 'calm', nose: 14, chin: 12, lip: 7, ...grey, wear: officer(D), hat: winged(), over: book }),
  yuhualong: ming({ skin: J, frame: [23, 74, 14], brow: 0.6, beard: 4, lip: 4, chin: null, wear: maned(I), hat: kettle(S), over: pole }),
  yuchengming: ming({ frame: [21, 73, 13], brow: 1.6, open: 5, mouth: 'shout', chin: 2, wear: quilted(D), hat: kettle(I), over: gun }),
  mashinan: ming({ skin: T, frame: [22, 75, 12], brow: 0.2, open: 4, chin: 7, wear: quilted(N), hat: kettle(I, N), over: gun }),
  heshixian: ming({ skin: J, frame: [25, 75, 17], brow: 2, open: 5, thick: 5, mouth: 'shout', beard: 3, lip: 5, chin: null, wear: plate(I), hat: winged2(I), over: whip }),
  youshigong: ming({ frame: [22, 76, 12], brow: 0.8, chin: 6, wear: brigandine(D, G), hat: winged2(S, W), over: both(pole, scarred(58, 52)) }),
  qinbangping: ming({ skin: U, frame: [22, 74, 14], brow: 1.8, open: 5, thick: 4, mouth: 'frown', chin: 2, lip: 3, wear: plate(L), hat: turban(W, INK.hair), over: whitePike }),
  zhoudunji: ming({ skin: T, frame: [22, 73, 14], brow: 2.4, open: 6, thick: 4, mouth: 'shout', chin: null, beard: 1, wear: quilted(R), hat: turban(R, INK.hair), over: sword }),
  chence: ming({ skin: T, frame: [21, 76, 11], brow: 1, chin: 9, ...white, wear: scaled(S, D), hat: winged2(S, W), over: axe }),
  tongzhongkui: ming({ skin: J, frame: [23, 76, 14], brow: 2, open: 5, thick: 4, mouth: 'frown', beard: 4, lip: 5, chin: null, wear: maned(G), hat: crested({ metal: G, plume: R, trim: S }), over: sword }),
  qijin: ming({ frame: [21, 77, 11], brow: 0.6, open: 3, chin: 10, lip: 7, ...white, wear: mirror(G), hat: wavy({ metal: S, plume: W }), over: gun }),
  libingcheng: ming({ skin: T, frame: [22, 74, 13], brow: -0.6, open: 5, mouth: 'frown', chin: 4, wear: maned(S), hat: wavy({ metal: I, plume: D }), over: whip }),
  houshilu: ming({ frame: [20, 74, 11], brow: 0.4, open: 4, chin: 3, wear: brigandine(A, S), hat: winged2(S, A), over: spear }),
  liangzhongshan: ming({ skin: U, frame: [23, 75, 14], brow: 1.4, beard: 2, chin: null, wear: scaled(I, D), hat: kettle(S), over: halberd }),
  yuanyingtai: person({ skin: F, frame: [21, 76, 11], brow: -0.4, open: 4, thick: 2, mouth: 'frown', nose: 13, chin: 10, lip: 6, wear: officer(R), hat: winged(), over: flameHand }),
  luoyiguan: ming({ skin: T, frame: [22, 75, 13], brow: 2, open: 5, thick: 4, mouth: 'frown', beard: 2, lip: 5, chin: null, wear: brigandine(D, S), hat: kettle(S), over: eyeArrow }),
  heiyunhe: ming({ skin: U, frame: [24, 73, 16], brow: 2.4, open: 5, thick: 5, mouth: 'shout', beard: 0, chin: null, wear: plate(I), hat: winged2(I, B), over: axe }),
  liuqu: ming({ skin: J, frame: [22, 77, 12], brow: 1.6, beard: 6, lip: 6, chin: null, ...grey, wear: maned(G), hat: winged2(G), over: sword }),
  qibingzhong: ming({ skin: T, frame: [22, 75, 13], brow: 1.2, chin: 6, wear: mirror(S), hat: winged2(S), over: both(scarred(60, 50), pole) }),
  sundegong: ming({ frame: [19, 75, 9], brow: -0.4, open: 3, thick: 2, mouth: 'smile', nose: 14, chin: 4, lip: 4, wear: brigandine(D, G), hat: kettle(S), over: key }),
  yuanchonghuan: person({ skin: T, frame: [20, 75, 10], brow: 1.6, open: 5, thick: 3, mouth: 'frown', nose: 12, chin: 7, lip: 5, wear: both(officer(D), inkBadge), hat: winged(), under: cannon, over: letter }),
  mangui: ming({ skin: U, frame: [25, 74, 17], brow: 1.4, open: 3, thick: 5, beard: 3, lip: 5, chin: null, wear: scaled(I, H), hat: spiked(S, D, H), over: bow }),
  zudashou: ming({ frame: [21, 74, 12], brow: 0.8, open: 4, chin: 5, wear: brigandine(D, S), hat: winged2(S), over: brick }),
  fushunTrader: person({ skin: F, frame: [23, 73, 15], brow: 0.2, open: 3, mouth: 'smile', nose: 12, lip: 5, chin: 3, wear: round(INK.daming), hat: soft(B), over: ginseng }),
  liWife: person({ skin: F, frame: [20, 73, 11], brow: -0.4, open: 4, thick: 2, mouth: 'calm', nose: 10, lash: true, wear: hemp(R, W), hat: bun({ high: true, pin: G, flower: R }), over: key }),
  zhangquan: person({ skin: F, frame: [20, 76, 10], brow: 1.2, open: 4, thick: 2, mouth: 'calm', nose: 13, chin: 6, lip: 5, wear: officer(N), hat: topknot(INK.hair, B), over: ropes }),
  liaodongFarmer: person({ skin: U, frame: [20, 74, 11], brow: -1.2, open: 4, thick: 3, mouth: 'frown', nose: 12, chin: 4, lip: 3, wear: patched(INK.sand), hat: shorn(L), over: sheaf }),
};
