import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { AKSUMITE } from './units-ezana.js';
import { SONGHAY } from './units-sonniali.js';
import { arm, cape, drawnBow, face, horse, legs } from './unit-parts.js';

// 순디아타 편의 군사들. 진흙으로 무늬를 물들인 무명옷과 사냥꾼의 모자, 쇠가죽 방패, 가죽 주머니 부적은
// 말리의 사냥꾼과 니제르강 가에서 나온 흙 인형의 기수를 떠올려 그렸고, 진영의 구별은 게임용 각색이다.
export const MANDE = new Set([INK.mali, INK.sosso, INK.hillfolk, INK.diaghan, INK.kita, ...AKSUMITE.map(([ink]) => ink), ...SONGHAY.map(([ink]) => ink)]);
export const deep = (ink) => (ink === INK.skin ? INK.mahogany : ink);

const wound = (x, y) => (Math.floor(y + x * 0.4 + 40) % 6 < 1.4 ? -1.4 : 0.3);
const ribs = (x) => (Math.floor(x) % 6 === 0 ? -1.2 : 0.2);
// 진흙 물감으로 그린 지그재그와 줄무늬
export const mudcloth = (x, y) => {
  const row = Math.floor(y) % 12;
  if (row < 1.5) return 2.2;
  return Math.abs((Math.floor(x) % 8) - 4) + 3 === row + 0 || (row === 9 && Math.floor(x) % 4 < 2) ? 2 : -0.3;
};
const quilt = (x, y) => (Math.floor(x + y) % 8 === 0 || (Math.floor(x - y) % 8 + 8) % 8 === 0 ? -1.2 : 0.3);
const charm = (p, x, y, size = 1) => p.paint(shape([[x - 2.6 * size, y - 2.4 * size], [x + 2.6 * size, y - 2.4 * size], [x + 2.6 * size, y + 2.8 * size], [x - 2.6 * size, y + 2.8 * size]], { round: 0.3 }), INK.leather, { tone: 1.2 });
const feather = (p, x, y, turn, ink = INK.snow) => p.paint(ellipse(x, y, 3, 9, turn), ink, { tone: 0.8, detail: (a, b) => (Math.floor(a + b) % 4 === 0 ? -1 : 0.3) });
const nape = (p) => p.paint(curve([[29, 28], [27, 38], [30, 45], [36, 46], [38, 32]]), INK.hair, { tone: 0.3 });

// 말리: 양쪽이 귀처럼 솟은 사냥꾼의 모자. 장수는 높은 모자에 금과 독수리 깃을 꽂는다.
function hunter(p, team, general) {
  nape(p);
  if (general) for (const [x, turn] of [[34, -24], [43, -8]]) feather(p, x, 1, turn, x === 34 ? INK.rome : INK.snow);
  p.paint(curve([[26, 29], [24, 16], [28, 4], [38, 10], [52, 9], [62, 2], [68, 14], [70, 27], [52, 25], [38, 29]]), team, { tone: 0.4, detail: mudcloth });
  p.paint(limb(27, 28, 2.6, 69, 26, 2.6), general ? INK.bronze : INK.horse, { tone: 1 });
  if (general) p.paint(ellipse(56, 18, 3.8, 4), INK.bronze, { tone: 1.3 });
  else for (const x of [40, 56]) charm(p, x, 18, 0.9);
}
// 소소: 대장장이의 검은 가죽 모자. 장수는 도끼날 모양의 볏을 단 쇠투구를 쓴다.
function smith(p, team, general) {
  nape(p);
  if (general) {
    // 정수리를 가로지른 쇠날과 뒤로 늘인 야자 술
    p.paint(curve([[34, 8], [22, 6], [13, 16], [10, 34], [17, 28], [21, 36], [26, 22], [34, 17]]), INK.bamboo, { tone: 0.3, detail: ribs });
    p.paint(curve([[26, 29], [27, 14], [38, 5], [56, 5], [67, 14], [70, 27], [52, 25], [38, 29]]), INK.iron, { tone: 0.6, detail: ribs });
    p.paint(curve([[32, 10], [36, 0], [48, -3], [60, 0], [66, 10], [48, 7]]), INK.steel, { tone: 0.4 }).paint(limb(33, 10, 1.6, 64, 10, 1.6), INK.bronze, { tone: 1 });
  } else p.paint(curve([[26, 29], [28, 14], [42, 3], [54, 3], [66, 14], [70, 27], [52, 25], [38, 29]]), INK.black, { tone: 0.8, detail: ribs });
  p.paint(limb(27, 28, 2.8, 69, 26, 2.8), team, { tone: 0.9 }).paint(ellipse(48, 14, 3.4, 4.2), general ? INK.bronze : team, { tone: 1 });
}
// 산 사람들: 짧은 머리에 깃 하나
function bare(p, team, general) {
  p.paint(curve([[27, 31], [26, 17], [37, 9], [55, 9], [66, 16], [68, 26], [52, 24], [38, 30]]), INK.hair, { tone: 0.6, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.6 : 0.5) });
  for (const [x, turn] of general ? [[32, -28], [41, -10], [50, 6]] : [[36, -16]]) feather(p, x, 3, turn, INK.rome);
  p.paint(limb(27, 26, 2.6, 68, 24, 2.6), team, { tone: 0.8 });
}
// 디아간: 북쪽 사막의 바람을 막는 두건. 장수는 금띠를 두른다.
function veil(p, team, general) {
  p.paint(curve([[30, 27], [22, 38], [23, 55], [36, 58], [40, 46], [38, 32]]), team, { tone: 0, detail: wound });
  p.paint(curve([[24, 30], [24, 16], [35, 6], [55, 6], [68, 14], [71, 27], [52, 25], [38, 30]]), team, { tone: 0.5, detail: wound });
  p.paint(ellipse(40, 8, 8, 5.5, -14), team, { tone: 0.9, detail: wound });
  if (general) p.paint(limb(26, 28, 2.4, 70, 26, 2.4), INK.bronze, { tone: 1.2 }).paint(ellipse(58, 18, 3.6, 4), INK.bronze, { tone: 1.3 });
}
// 키타: 조개껍질을 꿰어 붙인 모자
function cowrie(p, team, general) {
  nape(p);
  p.paint(curve([[26, 29], [27, 14], [38, 6], [56, 6], [67, 14], [70, 27], [52, 25], [38, 29]]), team, { tone: 0.3, detail: ribs });
  for (const [x, y] of [[33, 24], [42, 22], [51, 21], [60, 22], [37, 15], [47, 13], [57, 14]]) p.paint(ellipse(x, y, 2.4, 3), INK.snow, { tone: 0.8 }).dot(INK.leather, 0, x, y - 1, 1, 3);
  if (general) p.paint(shape([[38, 8], [42, -5], [47, 5], [51, -7], [55, 5], [60, -4], [60, 9]], { round: 0.3 }), INK.bronze, { tone: 1 });
}
const HATS = new Map([[INK.mali, hunter], [INK.sosso, smith], [INK.hillfolk, bare], [INK.diaghan, veil], [INK.kita, cowrie], ...AKSUMITE, ...SONGHAY]);
export const mandeHat = (p, team, general) => HATS.get(team)(p, team, general);

// 무릎까지 오는 무명 웃옷과 가죽 부적. 장수는 솜을 누빈 갑옷을 입는다.
export function smock(p, team, general) {
  p.paint(curve([[34, 63], [62, 63], [69, 79], [58, 82], [48, 79], [38, 82], [27, 79]]), general ? team : INK.cream, { tone: 0.2, detail: general ? mudcloth : ribs });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 67], [34, 67], [32, 57]]), general ? INK.cream : team, { tone: 0.3, detail: general ? quilt : mudcloth });
  p.paint(limb(33, 66, 2.6, 63, 66, 2.6), INK.leather, { tone: 0.8 });
  p.paint(curve([[37, 47], [48, 45], [59, 47], [56, 52], [48, 55], [40, 52]]), general ? INK.bronze : INK.leather, { tone: 0.8 });
  for (const [x, y] of general ? [[40, 60], [48, 62], [56, 60]] : [[48, 59]]) charm(p, x, y);
}
// 둥근 쇠가죽 방패
function shield(p, team, x, y, r = 15) {
  p.paint(ellipse(x, y, r, r * 1.12), INK.leather, { tone: 0.4 });
  p.paint(ellipse(x, y, r - 3, (r - 3) * 1.12), INK.cream, { tone: 0.3, detail: (a, b) => (Math.sin(a * 0.45 + 1) * Math.cos(b * 0.4) > 0.3 ? -2.2 : 0.3) });
  p.paint(ellipse(x, y, r * 0.42, r * 0.46), team, { tone: 0.7 }).paint(ellipse(x, y, 2.4, 2.6), INK.bronze, { tone: 1.2 });
}
const sleeve = (team, general) => (general ? team : INK.skin);

function infantry(p, team, general) {
  if (general) cape(p, team);
  legs(p);
  smock(p, team, general);
  // 곧고 넓은 칼. 소소의 군사는 대장장이의 망치도끼를 든다.
  p.paint(limb(76, 66, 2.2, 77, 52, 2.2), INK.leather, { tone: 0.7 });
  if (team === INK.sosso) p.paint(limb(77, 54, 2, 78, 22, 2), INK.leather, { tone: 0.9 }).paint(curve([[74, 18], [82, 14], [93, 11], [94, 27], [82, 27], [74, 26]]), INK.iron, { tone: 0.8 });
  else p.paint(shape([[73, 52], [73, 18], [78, 8], [83, 18], [82, 52]], { round: 0.4 }), INK.steel, { tone: 0.7 }).line(INK.steel, 1, 78, 15, 78, 50, 1).paint(limb(70, 52, 2, 85, 52, 2), INK.leather, { tone: 1 });
  face(p);
  mandeHat(p, team, general);
  arm(p, sleeve(team, general), [62, 53], [76, 60]);
  shield(p, team, 29, 62);
}
function spear(p, team, general) {
  if (general) cape(p, team);
  legs(p);
  smock(p, team, general);
  face(p);
  mandeHat(p, team, general);
  p.paint(limb(3, 74, 1.9, 86, 26, 1.7), INK.bamboo, { tone: 0.4 }).paint(shape([[97, 19], [92, 30], [82, 34], [81, 24]], { round: 0.8 }), INK.iron, { tone: 0.9 }).paint(ellipse(79, 30.5, 3.2, 3.2), team, { tone: 0.8 });
  shield(p, team, 34, 64, 14);
  arm(p, sleeve(team, general), [61, 53], [68, 38]);
}
function archer(p, team, general) {
  if (general) cape(p, team);
  p.paint(limb(25, 47, 6, 34, 67, 5), INK.horse, { tone: 0.6 });
  for (const [x, y] of [[17, 35], [22, 33], [27, 34]]) p.line(INK.bamboo, 3, x, y, x + 3, y + 10, 1).paint(ellipse(x, y, 2.4, 4), INK.cream);
  legs(p);
  smock(p, team, general);
  face(p);
  mandeHat(p, team, general);
  const [x, y] = drawnBow(p, 82, 50, -2, { size: 1.18, wood: INK.horse, tips: INK.leather });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), sleeve(team, general), { tone: -0.2 }).paint(ellipse(x, y, 4.2, 4), INK.skin, { tone: 0.4 });
  arm(p, sleeve(team, general), [62, 53], [81, 51]);
}
const gown = (p, ink, trim) => {
  p.paint(ellipse(41, 83, 7, 3.4), INK.leather).paint(ellipse(56, 83, 7, 3.4), INK.leather, { tone: 0.4 });
  p.paint(curve([[36, 47], [60, 47], [68, 62], [72, 80], [58, 82], [48, 80], [38, 82], [24, 80], [29, 62]]), ink, { tone: 0.3, detail: ribs });
  p.paint(curve([[43, 48], [53, 48], [55, 81], [41, 81]]), trim, { tone: 0.4, detail: mudcloth });
};
// 박통에 긴 목을 단 현악기 코라를 든 그리오
function strategist(p, team, general) {
  gown(p, general ? team : INK.cream, general ? INK.cream : team);
  face(p);
  mandeHat(p, team, false);
  if (general) p.paint(limb(27, 28, 2.6, 69, 26, 2.6), INK.bronze, { tone: 1.2 });
  p.paint(limb(66, 70, 2.4, 87, 18, 1.8), INK.horse, { tone: 0.8 }).paint(ellipse(66, 68, 14, 13), INK.ginger, { tone: 0.5 }).paint(ellipse(68, 66, 10.5, 10), INK.cream, { tone: 0.5 });
  for (const [dx, tone] of [[-3, 4], [0, 3], [3, 4]]) p.line(INK.cream, tone, 67 + dx, 66, 84 + dx * 0.6, 26, 1);
  p.paint(limb(61, 63, 1.6, 74, 68, 1.6), INK.leather, { tone: 0.6 });
  arm(p, general ? team : INK.cream, [61, 54], [75, 56]);
}
// 약초와 물을 담은 박을 든 사람
function healer(p, team, general) {
  gown(p, INK.snow, team);
  face(p);
  p.paint(curve([[25, 31], [23, 16], [34, 6], [54, 5], [68, 14], [70, 27], [52, 25], [38, 30]]), general ? INK.bronze : team, { tone: 0.5, detail: wound }).paint(ellipse(44, 6, 9, 5.5, -8), general ? team : INK.cream, { tone: 0.7, detail: wound });
  p.paint(limb(77, 30, 1.8, 77, 84, 1.8), INK.leather, { tone: 0.8 });
  for (const [dx, dy, turn] of [[-7, 2, -46], [7, 2, 46], [0, -5, 0], [-4, -3, -20], [4, -3, 20]]) p.paint(ellipse(77 + dx, 21 + dy, 3.4, 9, turn), INK.leaf, { tone: 0.8 });
  p.paint(curve([[18, 57], [40, 57], [37, 68], [29, 71], [21, 68]]), INK.ginger, { tone: 0.6 }).paint(ellipse(29, 57, 11, 3), INK.leaf, { tone: 0.8 });
  p.paint(limb(36, 54, 5, 33, 62, 4), INK.snow, { tone: 0 }).paint(ellipse(33, 63, 4, 3.8), INK.skin, { tone: 0.4 });
  arm(p, INK.snow, [62, 53], [76, 60]);
}
// 솜을 누빈 덮개를 씌운 말과 창을 든 기병
export function quilted(p, team, coat) {
  horse(p, team, coat, { mane: INK.hair, cloth: team });
  p.paint(curve([[56, 47], [66, 42], [74, 46], [72, 58], [66, 70], [54, 68]]), team, { tone: 0.5, detail: quilt }).paint(curve([[22, 50], [32, 48], [32, 72], [20, 72], [17, 60]]), team, { tone: 0.2, detail: quilt });
}
function cavalry(p, team, general) {
  if (general) quilted(p, team, INK.black);
  else horse(p, team, INK.ginger, { cloth: INK.cream });
  p.place(0.74, 5, 0);
  if (general) cape(p, team);
  smock(p, team, general);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.cream, { tone: 0.2 }).paint(ellipse(51, 68, 5.6, 3.4), INK.leather, { tone: 0.5 });
  p.place(0.74, 5, 0);
  face(p);
  mandeHat(p, team, general);
  p.place();
  p.paint(limb(28, 58, 1.7, 84, 21, 1.7), INK.bamboo, { tone: 0.6 }).paint(shape([[96, 12], [92, 23], [83, 25], [84, 15]], { round: 0.8 }), INK.iron, { tone: 0.9 }).paint(ellipse(81, 23, 3.4, 3.4), team, { tone: 0.8 });
  arm(p.place(0.74, 5, 0), sleeve(team, general), [58, 53], [66, 60]);
  p.place();
}
export const mande = { infantry, spear, archer, strategist, healer, cavalry };
