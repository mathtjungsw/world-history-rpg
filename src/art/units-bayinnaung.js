import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arm, cape, drawnBow, face, horse } from './unit-parts.js';
import { cropped, flowered, lobe, parasol, phkak, tusker } from './units-khmer.js';

// 바인나웅 편의 군사들. 흰 머릿수건과 넓적다리의 푸른 문신, 휜 칼, 끝이 뾰족한 투구는 뒷날 버마 군사를 적은 글과 그림에서 떠올렸다.
// 진영의 빛깔과 자세한 모습은 게임용 각색이다. 따웅우와 한타와디의 총병과 포병은 고용된 포르투갈 사람이다.
export const SUVANNA = new Set([INK.taungoo, INK.hanthawaddy, INK.ava, INK.shan, INK.arakan, INK.ayutthaya, INK.lanna, INK.lanxang]);
const HIRED = new Set([INK.taungoo, INK.hanthawaddy]);
export const hired = (team, type) => HIRED.has(team) && (type === 'musket' || type === 'cannon');

const mod = (n, by) => ((Math.floor(n) % by) + by) % by;
const folds = (x, y) => (mod(y + x * 0.4, 5) === 0 ? -1.4 : 0.3);
const pleats = (x) => (mod(x, 6) === 0 ? -1.2 : 0.2);
const scales = (x, y) => (mod(y, 5) === 0 ? -1.2 : mod(x + mod(y / 5, 2) * 3, 6) === 0 ? -0.7 : 0.3);
const leaf = (x, y) => (mod(x - y * 0.3, 6) < 1 ? -1.3 : 0.4);
const rings = (x) => (mod(x, 4) === 0 ? -1.3 : 0.3);
const { bronze: G, hair: H, snow: W, steel: E, iron: I, leather: L, horse: D, skin: F, bamboo: O, rome: R } = INK;

const crop = (p) => p.paint(curve([[27, 32], [26, 18], [35, 9], [53, 7], [66, 14], [69, 26], [54, 23], [40, 27]]), H, { tone: 0.5, detail: cropped });

// ---- 머리에 쓴 것
// 층층이 좁아지는 뾰족한 투구와 뒤로 벌어진 귀드리개
export function spire(p, cloth, metal = G, tiers = 3, gem = R) {
  p.paint(curve([[29, 25], [20, 18], [15, 28], [21, 36], [23, 50], [32, 53], [37, 40]]), cloth, { tone: 0.3, detail: leaf }).line(metal, 4, 20, 19, 16, 28, 1.6);
  for (let k = 0; k < tiers; k += 1) { const r = 13 - k * 3.4; p.paint(shape([[48 - r, 12 - k * 6], [50 - r, 5 - k * 6], [48 + r, 4 - k * 6], [50 + r, 11 - k * 6]], { round: 0.4 }), k % 2 ? cloth : metal, { tone: 0.6 + k * 0.2, detail: leaf }); }
  p.paint(curve([[46, 7 - tiers * 6], [49, -7 - tiers * 6], [52, 7 - tiers * 6]]), metal, { tone: 1.3 });
  p.paint(curve([[27, 27], [29, 15], [39, 9], [57, 8], [67, 14], [70, 24], [54, 22], [40, 25]]), cloth, { tone: 0.6, detail: scales });
  p.paint(limb(27, 26.6, 3, 70, 23.6, 3), metal, { tone: 1.1, detail: rings }).paint(ellipse(56, 22, 3.2, 3.8), gem, { tone: 1.1 });
  lobe(p);
}
// 한쪽에 매듭을 세운 머릿수건
function kerchief(p, cloth) {
  crop(p);
  for (const [x, y, t] of [[24, 9, -44], [20, 18, -74]]) p.paint(ellipse(x, y, 3.8, 8.4, t), cloth, { tone: 0.8, detail: folds });
  p.paint(curve([[27, 28], [27, 17], [36, 9], [54, 8], [67, 14], [70, 25], [54, 22], [40, 26]]), cloth, { tone: 0.6, detail: folds });
}
function turban(p, cloth, gem) {
  p.paint(curve([[30, 22], [18, 28], [14, 42], [18, 52], [25, 48], [25, 36], [34, 30]]), cloth, { tone: 0.2, detail: folds });
  p.paint(ellipse(47, 1, 9, 5), H, { tone: 0.6 });
  p.paint(curve([[22, 27], [19, 14], [30, 2], [49, -3], [68, 2], [77, 14], [73, 25], [56, 22], [40, 26]]), cloth, { tone: 0.5, detail: (x, y) => (mod(y + Math.abs(x - 50) * 0.5, 6) === 0 ? -1.5 : 0.3) });
  if (gem) p.paint(ellipse(56, 14, 4, 4.8), G, { tone: 1.1 }).paint(ellipse(56, 14, 2, 2.6), gem, { tone: 1.2 });
}
function hat(p, cord) {
  crop(p);
  p.line(cord, 3, 34, 26, 44, 48, 1.8);
  p.paint(curve([[8, 27], [28, 14], [46, -8], [52, -8], [70, 13], [88, 25], [68, 28], [48, 29], [28, 30]]), O, { tone: 0.5, detail: (x, y) => (mod(Math.atan2(y + 10, x - 49) * 15, 3) === 0 ? -1.2 : 0.3) }).paint(limb(10, 27.4, 1.4, 86, 25.4, 1.4), L, { tone: 0.8 });
}
function cone(p, metal, flap, tip, gold) {
  p.paint(curve([[30, 24], [23, 34], [22, 50], [31, 54], [38, 44], [40, 28]]), flap, { tone: 0.2, detail: scales });
  p.paint(curve([[27, 27], [33, 12], [45, -10], [49, -16], [53, -10], [64, 10], [70, 24], [50, 23]]), metal, { tone: 0.6, detail: (x, y) => (mod(y + Math.abs(x - 49) * 0.3, 8) === 0 ? -1.2 : 0.2) });
  p.paint(limb(27, 27, 2.6, 70, 24, 2.6), gold ? G : flap, { tone: 1 }).paint(ellipse(49, -17, 3, 5), tip, { tone: 1 });
}
function lomphok(p, cloth) {
  crop(p);
  p.paint(curve([[34, 14], [40, 0], [46, -18], [49, -24], [52, -18], [58, -2], [64, 12]]), cloth, { tone: 0.6, detail: (x, y) => (mod(y, 7) === 0 ? -1.2 : 0.3) }).paint(limb(38, 1, 1.6, 60, -0.6, 1.6), G, { tone: 1.2 });
  p.paint(curve([[27, 28], [28, 19], [33, 14], [38, 18], [44, 11], [50, 7], [56, 11], [61, 16], [66, 12], [70, 25], [54, 23], [40, 27]]), G, { tone: 1, detail: leaf }).paint(ellipse(54, 17, 2.6, 3.2), R, { tone: 1.1 });
  lobe(p);
}
function lacquered(p, ink) {
  crop(p);
  p.paint(curve([[30, 21], [33, 6], [43, -2], [55, -2], [65, 6], [68, 19], [48, 21]]), ink, { tone: 0.7, detail: (x) => (mod(x, 9) === 0 ? -0.9 : 0.2) }).paint(ellipse(49, 21.4, 28, 5.4, -3), ink, { tone: 0.3 }).paint(limb(23, 23, 1.1, 75, 20.4, 1.1), G, { tone: 0.9 });
}
function sashed(p, band, metal) {
  crop(p);
  if (metal) for (const [x, y, s] of [[34, 17, 7], [42, 13, 10], [51, 11, 13], [60, 13, 9]]) p.paint(shape([[x - 4, y + 6], [x, y - s], [x + 4, y + 6]], { round: 0.4 }), metal, { tone: 1, detail: leaf });
  else p.paint(curve([[29, 25], [20, 26], [13, 33], [18, 35], [24, 31], [31, 30]]), band, { tone: 0.5 });
  p.paint(limb(27, 26, 2.8, 69, 23.5, 2.8), metal ?? band, { tone: 0.9 });
  lobe(p);
}
// 고용된 포르투갈 사람의 챙 휜 투구
const morion = (metal) => (p, team) => {
  p.paint(curve([[33, 20], [36, 6], [46, -6], [54, -6], [63, 5], [67, 18], [50, 21]]), metal, { tone: 0.7 }).paint(curve([[35, 8], [45, -13], [57, -13], [65, 6], [54, -4], [46, -4]]), metal, { tone: 1.1 });
  p.paint(curve([[17, 12], [30, 21], [50, 25], [69, 20], [80, 8], [73, 25], [50, 30], [27, 28]]), metal, { tone: 0.4 }).paint(ellipse(37, 17, 3.4, 5.4, -20), team, { tone: 0.9 });
};
const HATS = new Map([
  [INK.taungoo, (p, t, g) => (g ? spire(p, t) : kerchief(p, W))],
  [INK.hanthawaddy, (p, t, g) => (g ? spire(p, t, E, 2) : sashed(p, t))],
  [INK.ava, (p, t, g) => (g ? spire(p, t, G, 2, INK.yellow) : kerchief(p, t))],
  [INK.shan, (p, t, g) => (g ? turban(p, t, R) : hat(p, t))],
  [INK.arakan, (p, t, g) => cone(p, g ? E : L, t, R, g)],
  [INK.ayutthaya, (p, t, g) => (g ? lomphok(p, W) : lacquered(p, t))],
  [INK.lanna, (p, t, g) => (g ? sashed(p, t, INK.silver) : turban(p, t))],
  [INK.lanxang, (p, t, g) => (g ? sashed(p, t, G) : sashed(p, t))],
]);
const suvannaHat = (p, team, general) => HATS.get(team)(p, team, general);
// 이 진영들의 총병과 포병도 같은 투구를 쓴다. 고용병은 따로 그린다.
export const SUVANNIC = [...HATS];

// ---- 몸
// 치마를 걷어 올려 맨 다리. 넓적다리에는 푸른 먹으로 문신을 새겼다.
function legs(p, team) {
  for (const [a, b, tone] of [[40, 39, -0.6], [56, 57, 0]]) p.paint(limb(a, 70, 5.8, b, 80, 4.2), F, { tone }).paint(limb(a, 70, 5.4, a, 74.6, 5), INK.night, { tone: tone + 1, edge: false, detail: (x, y) => ((mod(x, 3) + mod(y, 3)) % 2 ? 1.6 : -0.4) });
  p.paint(ellipse(41, 83.4, 7, 3.2), F, { tone: -0.3 }).paint(ellipse(59, 83.4, 7, 3.2), F, { tone: 0.3 });
  p.paint(curve([[34, 62], [62, 62], [66, 72], [56, 74], [48, 71], [40, 74], [30, 72]]), team, { tone: 0.2, detail: pleats });
}
function torso(p, team, general) {
  p.paint(curve([[35, 47], [61, 47], [65, 57], [63, 67], [33, 67], [31, 57]]), general ? team : W, { tone: 0.3, detail: general ? scales : pleats });
  p.paint(shape([[43, 47], [49, 56], [55, 47]], { round: 0.3 }), F, { tone: 0.3 });
  if (general) {
    p.paint(curve([[34, 47], [48, 52], [62, 47], [66, 51], [57, 58], [48, 60], [39, 58], [30, 51]]), G, { tone: 0.9, detail: rings }).paint(ellipse(48, 60, 4, 4), R, { tone: 1.1 });
    for (const side of [-1, 1]) p.paint(curve([[48 + side * 12, 47], [48 + side * 20, 46], [48 + side * 27, 42], [48 + side * 24, 54], [48 + side * 16, 56]]), G, { tone: side < 0 ? 0.4 : 0.9, detail: leaf });
  } else p.paint(limb(37, 49, 2, 60, 65, 2), team, { tone: 0.7 });
  p.paint(limb(33, 67, 2.8, 63, 67, 2.8), general ? G : L, { tone: 0.9 }).paint(shape([[45, 67], [52, 67], [53, 79], [48, 82], [44, 78]], { round: 0.3 }), general ? INK.cream : team, { tone: 0.8, detail: pleats });
}
const sleeve = (team, general) => (general ? team : W);
// 옻칠한 둥근 방패와 샨의 긴 가죽 방패
function shield(p, team, x, y, s = 1) {
  if (team === INK.shan || team === INK.lanna) p.paint(shape([[x - 9 * s, y - 20 * s], [x + 9 * s, y - 20 * s], [x + 10 * s, y + 16 * s], [x, y + 21 * s], [x - 10 * s, y + 16 * s]], { round: 0.5 }), team, { tone: 0.3 }).paint(ellipse(x, y - 2 * s, 5 * s, 6 * s), G, { tone: 1 }).paint(limb(x - 8 * s, y - 14 * s, 1.2, x + 8 * s, y - 14 * s, 1.2), G, { tone: 1 }).paint(limb(x - 8 * s, y + 11 * s, 1.2, x + 8 * s, y + 11 * s, 1.2), G, { tone: 0.8 });
  else {
    p.paint(ellipse(x, y, 13.4 * s, 14.4 * s), G, { tone: 0.5 }).paint(ellipse(x, y, 11 * s, 12 * s), team, { tone: 0.3, detail: (a, b) => (mod(Math.hypot(a - x, b - y), 5) === 0 ? -1.2 : 0.3) }).paint(ellipse(x, y, 4 * s, 4.2 * s), G, { tone: 1.2 });
  }
}
// 자루가 길고 날이 휜 버마의 칼
export function dha(p, x, y, s = 1) {
  p.paint(limb(x, y, 2.2, x + 3 * s, y - 13 * s, 2.2), INK.cream, { tone: 0.6, detail: (a, b) => (mod(b, 3) === 0 ? -1.2 : 0.2) }).paint(ellipse(x + 3 * s, y - 14 * s, 4, 2.2), G, { tone: 1.1 });
  p.paint(curve([[x + 1 * s, y - 14 * s], [x + 2 * s, y - 34 * s], [x + 8 * s, y - 52 * s], [x + 13 * s, y - 55 * s], [x + 11 * s, y - 40 * s], [x + 6 * s, y - 14 * s]]), E, { tone: 1 });
}

// ---- 병과
function infantry(p, team, general) {
  if (general) cape(p, team);
  legs(p, team);
  torso(p, team, general);
  if (team === INK.ayutthaya || team === INK.lanxang) phkak(p, 78, 50, 1, 0.06);
  else dha(p, 76, 66);
  face(p);
  suvannaHat(p, team, general);
  arm(p, sleeve(team, general), [62, 53], [77, 60]);
  shield(p, team, 28, 62);
}
function spear(p, team, general) {
  if (general) cape(p, team);
  legs(p, team);
  torso(p, team, general);
  face(p);
  suvannaHat(p, team, general);
  p.paint(limb(3, 74, 1.9, 87, 25, 1.7), D, { tone: 0.8 }).paint(curve([[84, 28], [84, 20], [94, 12], [102, 12], [98, 20], [92, 30]]), E, { tone: 0.9 }).paint(ellipse(80, 29.6, 3.2, 3.2), R, { tone: 0.9 });
  shield(p, team, 34, 63, 0.94);
  arm(p, sleeve(team, general), [61, 53], [68, 38]);
}
function archer(p, team, general) {
  if (general) cape(p, team);
  p.paint(limb(25, 47, 6, 34, 67, 5), O, { tone: 0.3, detail: (x, y) => (mod(y, 6) === 0 ? -1.2 : 0.2) });
  for (const [x, y] of [[17, 35], [22, 33], [27, 34]]) p.line(O, 3, x, y, x + 3, y + 10, 1).paint(ellipse(x, y, 2.4, 4), team, { tone: 0.8 });
  legs(p, team);
  torso(p, team, general);
  face(p);
  suvannaHat(p, team, general);
  const [x, y] = drawnBow(p, 82, 50, -3, { size: 1.1, wood: O, tips: R });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), sleeve(team, general), { tone: -0.2 }).paint(ellipse(x, y, 4.2, 4), F, { tone: 0.4 });
  arm(p, sleeve(team, general), [62, 53], [81, 51]);
}
const mounted = (p, team, general) => {
  p.place(0.74, 5, 0);
  if (general) cape(p, team);
  torso(p, team, general);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), F).paint(ellipse(51, 68, 5.4, 3), F, { tone: 0.4 });
  p.place(0.74, 5, 0);
  face(p);
  suvannaHat(p, team, general);
  p.place();
};
function cavalry(p, team, general) {
  horse(p, team, general ? W : INK.ginger, { mane: general ? INK.silver : H, cloth: general ? G : team });
  mounted(p, team, general);
  p.paint(limb(28, 58, 1.7, 84, 21, 1.7), D, { tone: 0.8 }).paint(shape([[96, 12], [92, 23], [83, 25], [84, 15]], { round: 0.8 }), E, { tone: 0.8 }).paint(ellipse(81, 23, 3.4, 3.4), team, { tone: 0.8 });
  arm(p.place(0.74, 5, 0), sleeve(team, general), [58, 53], [66, 60]);
  p.place();
}
function horsearcher(p, team, general) {
  horse(p, team, general ? H : D, { mane: H });
  p.paint(limb(27, 42, 4.6, 33, 58, 4), O, { tone: 0.5 });
  mounted(p, team, general);
  const [x, y] = drawnBow(p, 79, 32, -12, { size: 0.9, wood: O, tips: R });
  p.paint(limb(37, 42, 4.4, x, y, 3.6), sleeve(team, general), { tone: -0.2 }).paint(ellipse(x, y, 3.2, 3.1), F, { tone: 0.4 });
  p.paint(limb(52, 43, 4.2, 75, 34, 3.4), sleeve(team, general), { tone: 0.2 }).paint(ellipse(78, 33, 3.3, 3.2), F, { tone: 0.5 });
}
function elephant(p, team, general) {
  if (general) parasol(p, 12, 6, 28, team, 0.9);
  tusker(p, team, {
    crown: general, cloth: team, trunk: general ? 'up' : 'down',
    riders() {
      p.place(0.46, 14, 3);
      torso(p, team, general);
      face(p);
      suvannaHat(p, team, general);
      p.paint(limb(66, 78, 2.6, 96, 4, 2.4), D, { tone: 0.8 }).paint(curve([[92, 8], [90, -4], [99, -16], [108, -18], [105, -6], [100, 8]]), E, { tone: 0.9 });
      arm(p, sleeve(team, general), [62, 53], [80, 46]);
      p.place();
    },
  });
}
const robe = (p, ink, trim, chest = ink) => {
  p.paint(ellipse(41, 83.4, 7, 3.2), F, { tone: -0.2 }).paint(ellipse(57, 83.4, 7, 3.2), F, { tone: 0.3 });
  p.paint(curve([[35, 60], [61, 60], [66, 72], [68, 81], [57, 82], [48, 80], [38, 82], [27, 80], [31, 70]]), trim, { tone: 0.3, detail: flowered });
  p.paint(curve([[35, 47], [61, 47], [65, 57], [63, 68], [33, 68], [31, 57]]), chest, { tone: 0.4, detail: pleats }).paint(limb(44, 47, 2, 50, 67, 2), trim, { tone: 0.8 }).paint(limb(33, 67, 2.8, 63, 67, 2.8), trim, { tone: 0.9 });
};
const knot = (p, band) => {
  p.paint(ellipse(42, 4, 8, 7), H, { tone: 0.7, detail: cropped });
  crop(p);
  p.paint(limb(27, 26, 2.8, 69, 23, 2.8), band, { tone: 0.9 }).paint(limb(36, 9, 2, 50, 8, 2), G, { tone: 1.1 });
  lobe(p);
};
function strategist(p, team, general) {
  parasol(p, 16, 16, 64, team, 0.9);
  robe(p, W, team);
  face(p);
  if (general) knot(p, team); else kerchief(p, W);
  for (let k = 0; k < 4; k += 1) p.paint(limb(66, 56 + k * 4.4, 2, 91, 50 + k * 4.4, 2), O, { tone: 0.9 - k * 0.15, detail: (x) => (mod(x, 4) === 0 ? -1.8 : 0.2) });
  p.line(R, 4, 73, 53, 74, 69, 1).line(R, 4, 84, 51, 85, 67, 1);
  arm(p, W, [61, 54], [70, 62]);
}
function healer(p, team) {
  robe(p, INK.leaf, team, INK.cream);
  face(p);
  knot(p, INK.leaf);
  p.paint(limb(78, 28, 1.9, 78, 84, 1.9), O, { tone: 0.7 });
  for (const [dx, dy, turn] of [[-7, 2, -46], [7, 2, 46], [0, -5, 0], [-4, -3, -20], [4, -3, 20]]) p.paint(ellipse(78 + dx, 20 + dy, 3.4, 9, turn), INK.leaf, { tone: 0.8 });
  p.paint(ellipse(28, 66, 9.6, 9), INK.terracotta, { tone: 0.6 }).paint(ellipse(28, 57, 5.6, 2.6), INK.leaf, { tone: 1.1 });
  p.paint(limb(36, 54, 5, 35, 63, 4), INK.cream, { tone: 0 }).paint(ellipse(35, 65, 4, 3.8), F, { tone: 0.4 });
  arm(p, INK.cream, [62, 53], [77, 60]);
}

// ---- 고용된 포르투갈 사람
function gunman(p, team, general) {
  if (general) cape(p, team);
  for (const [x, tone] of [[40, -0.4], [56, 0.2]]) p.paint(limb(x, 66, 7, x, 74, 5.6), team, { tone, detail: (a) => (mod(a, 4) === 0 ? 1.6 : 0) }).paint(limb(x, 75, 3.6, x, 81, 3.4), INK.cream, { tone }).paint(ellipse(x + 2, 83.4, 6.6, 3.2), INK.black, { tone: 0.6 });
  p.paint(curve([[34, 47], [62, 47], [66, 58], [62, 68], [48, 71], [34, 68], [30, 58]]), general ? G : E, { tone: 0.6 }).paint(limb(48, 48, 0.8, 48, 69, 0.8), E, { tone: -1 }).paint(limb(35, 49, 2.6, 62, 66, 2.6), team, { tone: 0.9 });
  p.paint(ellipse(48, 47.4, 13, 3.4), W, { tone: 0.8, detail: rings });
}
const beard = (p, ink) => p.paint(curve([[43, 42], [50, 40], [62, 40], [67, 38], [65, 47], [57, 51], [49, 49]]), ink, { tone: 0.6 }).paint(limb(55, 43.6, 0.9, 62, 43, 0.9), R, { tone: 0.6, edge: false });
function musket(p, team, general) {
  gunman(p, team, general);
  arm(p, team, [36, 54], [57, 59]);
  face(p);
  beard(p, general ? L : H);
  morion(general ? G : E)(p, team);
  p.paint(limb(54, 60, 3.6, 70, 55, 2.8), L, { tone: 0.5 }).paint(limb(66, 55, 2, 95, 47, 1.8), I, { tone: 0.8 }).paint(limb(80, 52, 1.2, 78, 83, 1.2), D, { tone: 0.8 }).paint(ellipse(72, 50, 2.4, 2.4), INK.dawn, { tone: 2 });
  arm(p, team, [62, 53], [76, 56]);
}
const gunner = (p, team, general) => { gunman(p, team, general); face(p); beard(p, general ? L : H); morion(general ? G : E)(p, team); arm(p, team, [62, 53], [79, 56]); };
// 나무 수레에 얹은 청동 대포
function cannon(p, team, general) {
  p.place(0.8, -8, 8);
  gunner(p, team, general);
  p.place();
  p.paint(limb(40, 72, 3, 66, 66, 3), D, { tone: 0.6 }).paint(limb(50, 62, 6, 90, 54, 4.6), G, { tone: 0.6 }).paint(ellipse(91, 54, 3, 5, -10), G, { tone: 1.2 }).paint(ellipse(92, 54, 1.4, 3, -10), INK.black, { tone: 0 });
  for (const x of [58, 72, 84]) p.paint(limb(x, 61 - (x - 58) * 0.2 - 5.6, 1.1, x + 1, 61 - (x - 58) * 0.2 + 5.6, 1.1), G, { tone: 1.3, edge: false });
  p.paint(ellipse(66, 74, 11, 11), D, { tone: 0.4 }).paint(ellipse(66, 74, 7.6, 7.6), L, { tone: -0.8 });
  for (let k = 0; k < 4; k += 1) { const a = (k * Math.PI) / 4; p.paint(limb(66 - Math.cos(a) * 8, 74 - Math.sin(a) * 8, 1.2, 66 + Math.cos(a) * 8, 74 + Math.sin(a) * 8, 1.2), D, { tone: 1 }); }
  p.paint(ellipse(66, 74, 3, 3), G, { tone: 1 });
}
const SOLDIERS = { infantry, spear, archer, cavalry, horsearcher, elephant, strategist, healer };
export const suvanna = (team, type) => SOLDIERS[type] ?? (hired(team, type) ? { musket, cannon }[type] : undefined);

// ---- 배
// 뱃머리에 새를 세우고 고물을 높이 말아 올린 이라와디의 긴 싸움배
export function hlaw(p, team, general, warriors) {
  for (let x = 6; x < 90; x += 7) p.paint(ellipse(x, 84 + (x % 3), 5, 2.4), W, { tone: 0.2, edge: false });
  // 부채처럼 펼친 높은 고물
  p.paint(curve([[3, 22], [10, 14], [15, 24], [15, 40], [20, 56], [28, 68], [16, 74], [7, 62], [3, 44]]), G, { tone: 0.4, detail: leaf }).paint(curve([[8, 30], [12, 36], [14, 50], [20, 62], [14, 64], [9, 52]]), team, { tone: 0.6 });
  warriors();
  for (let k = 0; k < 6; k += 1) {
    const x = 22 + k * 9.4;
    p.paint(ellipse(x, 65, 4.6, 4.4), F, { tone: 0.1 }).paint(ellipse(x + 0.6, 58, 4, 4.2), F, { tone: 0.6 }).paint(ellipse(x, 55.2, 4.8, 3), team, { tone: 0.8 }).dot(H, -1, x + 2, 58, 1, 2);
  }
  p.paint(curve([[12, 62], [24, 68], [70, 67], [84, 56], [92, 54], [88, 68], [72, 82], [26, 83], [14, 76]], { round: 0.6 }), D, { tone: 0.3, detail: (x, y) => (mod(y, 6) === 0 ? -1.2 : 0.1) });
  p.paint(curve([[15, 66], [25, 71], [70, 70], [84, 60], [84, 66], [72, 75], [26, 76], [16, 71]], { round: 0.6 }), G, { tone: 0.5, detail: leaf }).paint(limb(24, 69, 1.4, 70, 68.4, 1.4), team, { tone: 0.9 });
  for (let x = 26; x < 74; x += 9.4) p.paint(limb(x + 2, 68, 1.2, x - 5, 82, 1.2), O, { tone: 0.7 }).paint(ellipse(x - 5.6, 83.6, 2.4, 3.6, 24), O, { tone: 1.1 });
  // 새의 가슴과 목, 볏
  p.paint(curve([[76, 64], [74, 52], [82, 46], [92, 48], [94, 58], [86, 66]]), G, { tone: 0.7, detail: scales }).paint(limb(87, 50, 4.4, 88, 38, 3.8), G, { tone: 0.8 }).paint(ellipse(88, 34, 5.4, 5), G, { tone: 1 }).paint(shape([[91, 31], [98, 35], [92, 38]], { round: 0.4 }), R, { tone: 0.8 });
  for (const [x, y, r] of [[83, 27, -34], [87, 25, -8]]) p.paint(ellipse(x, y, 1.8, 4.6, r), team, { tone: 0.9 });
  p.dot(INK.black, -1, 89, 32, 2, 3).dot(W, 4, 90, 32);
  if (general) parasol(p, 15, 2, 58, team, 0.9);
}
export function crew(p, team, general, mark) {
  const { scale, dx, dy } = p;
  const stand = (x, y, s, boss) => {
    Object.assign(p, { scale: scale * s, dx: dx + x * scale, dy: dy + y * scale });
    torso(p, team, boss);
    face(p);
    suvannaHat(p, team, boss);
    p.paint(limb(76, 88, 2.6, 88, 0, 2.4), D, { tone: 0.8 }).paint(shape([[90, -18], [95, -4], [89, 3], [83, -5]], { round: 0.8 }), E, { tone: 0.8 });
    arm(p, sleeve(team, boss), [62, 53], [80, 60]);
    shield(p, team, 34, 64, 0.8);
    Object.assign(p, { scale, dx, dy });
  };
  if (mark) {
    p.paint(limb(30, 8, 1.4, 30, 60, 1.6), O, { tone: 0.8 }).paint(shape([[31, 9], [57, 9], [57, 42], [44, 36], [31, 42]], { round: 0.1 }), INK.cream, { tone: 0.6 }).paint(limb(31, 10, 1.6, 57, 10, 1.6), team, { tone: 0.8 });
    mark(p, 44, 24);
  } else stand(16, 21, 0.42, false);
  stand(mark ? 48 : 38, general ? 11 : 20, general ? 0.5 : 0.42, general);
}
