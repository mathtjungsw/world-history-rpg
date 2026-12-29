import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 스뱌토슬라프 편의 쓰개. 루시는 코 가리개를 단 뾰족투구, 하자르는 사슬을 늘인 찰갑 투구와 땋은 머리, 야시와 카소그는 양털 모자,
// 뱌티치는 삼베 띠에 단 관자놀이 고리와 털모자, 불가리아는 털을 두른 투구, 페체네그는 챙을 접은 높은 펠트 모자, 10세기의 동로마는 천을 감은 투구를 쓴다.
// 뾰족투구와 관자놀이 고리는 그 무렵의 유물이 있다. 진영마다 나눈 모양과 색은 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const plume = (x, y) => (Math.floor(x * 0.7 + y * 0.7 + 40) % 4 === 0 ? -1 : 0.3);
const scale = (x, y) => (Math.hypot(((x + (Math.floor(y / 5) % 2) * 3 + 60) % 6) - 3, ((y + 60) % 5) - 1) < 1.9 ? 0.9 : -0.8);
const mesh = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2 + 80) % 4 === 0 ? -1.2 : 0.2);
const wool = (x, y) => ((Math.floor(x * 0.6) + Math.floor(y * 0.6) + 60) % 3 === 0 ? -1.1 : 0.4);
const rim = (p, ink, w = 2.8) => p.paint(limb(26, 27, w, 70, 25, w), ink, { tone: 0.9 });
const cone = (p, ink, detail) => p.paint(curve([[27, 27], [29, 16], [38, 7], [48, 0], [58, 7], [67, 16], [70, 25], [48, 24]]), ink, { tone: 0.6, detail });

function rusi(p, team, general) {
  p.paint(curve([[30, 24], [21, 34], [18, 50], [24, 58], [32, 52], [38, 44], [39, 28]]), INK.sand, { tone: 0.3, detail: strand });
  if (general) p.paint(curve([[48, 1], [38, -1], [24, 1], [13, 11], [11, 28], [20, 18], [31, 10], [45, 7]]), team, { tone: 0.8, detail: plume });
  cone(p, INK.steel, (x) => (Math.floor(x) % 10 === 0 ? -1.1 : 0.2));
  p.paint(curve([[46, 1], [51, 1], [55, 24], [47, 25]]), general ? INK.bronze : team, { tone: 0.9 });
  rim(p, general ? INK.bronze : team);
  p.paint(limb(61, 26, 1.9, 62, 40, 1.7), general ? INK.bronze : INK.steel, { tone: 0.6 });
}
function khazar(p, team, general) {
  for (let k = 0; k < 6; k += 1) p.paint(ellipse(24 - k * 1.2, 34 + k * 6, 4.6 - k * 0.3, 4), INK.hair, { tone: k % 2 ? 0.2 : 0.7 });
  p.paint(curve([[30, 26], [26, 38], [28, 52], [38, 54], [42, 46], [40, 28]]), INK.iron, { tone: 0.1, detail: mesh });
  if (general) for (const t of [-22, 4]) p.paint(ellipse(48 + t * 0.4, 3, 3.4, 8, t), INK.snow, { tone: 0.8, detail: plume });
  cone(p, general ? INK.bronze : INK.iron, scale);
  p.paint(limb(27, 27, 3.4, 70, 25, 3.4), general ? INK.snow : team, { tone: 0.6, detail: wool }).paint(ellipse(56, 13, 3.4, 4), team, { tone: 1.1 });
}
function alania(p, team, general) {
  p.paint(curve([[30, 25], [24, 36], [25, 50], [34, 52], [39, 44], [40, 28]]), INK.steel, { tone: 0, detail: mesh });
  if (general) { cone(p, INK.steel, mesh); rim(p, team, 3); p.paint(ellipse(48, 1.6, 3, 3), INK.bronze, { tone: 1.2 }); p.paint(curve([[47, 1], [37, -1], [25, 3], [16, 14], [29, 8], [44, 6]]), INK.black, { tone: 0.7, detail: plume }); return; }
  p.paint(curve([[24, 28], [22, 17], [28, 7], [42, 3], [58, 3], [70, 8], [75, 17], [72, 27], [48, 25]]), INK.hide, { tone: 0.4, detail: wool }).paint(curve([[34, 6], [48, 1], [62, 6], [56, 10], [40, 10]]), team, { tone: 0.8 });
}
function vyatich(p, team, general) {
  p.paint(curve([[30, 24], [20, 36], [18, 54], [27, 60], [35, 50], [39, 28]]), INK.ginger, { tone: 0.4, detail: strand });
  p.paint(curve([[28, 26], [28, 12], [38, 2], [54, 1], [66, 10], [69, 25], [48, 23]]), general ? INK.leather : INK.ginger, { tone: 0.5, detail: general ? wool : strand });
  if (general) p.paint(curve([[23, 32], [22, 21], [36, 15], [52, 13], [68, 16], [76, 23], [74, 31], [58, 27], [40, 28]]), INK.hide, { tone: 0.5, detail: wool }).paint(ellipse(58, 8, 4, 8, 24), INK.leaf, { tone: 0.9 });
  else p.paint(limb(27, 25, 3, 69, 22, 3), team, { tone: 0.9 });
  // 일곱 잎이 달린 관자놀이 고리
  p.paint(ellipse(33, 36, 4.6, 4.6), INK.silver, { tone: 1 }).paint(ellipse(33, 35, 2.2, 2.2), INK.skin, { tone: 0.3 });
  for (const t of [-1, 0, 1]) p.paint(ellipse(33 + t * 4, 41 - Math.abs(t) * 1.6, 1.5, 2), INK.silver, { tone: 0.8 });
}
function preslav(p, team, general) {
  p.paint(curve([[30, 26], [24, 38], [24, 54], [36, 56], [42, 48], [40, 28]]), INK.steel, { tone: -0.1, detail: mesh });
  if (general) p.paint(curve([[48, 1], [40, -1], [27, 0], [16, 9], [12, 24], [23, 14], [34, 8], [46, 6]]), INK.cream, { tone: 0.6, detail: plume });
  cone(p, team, (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.2));
  p.paint(limb(38, 10, 1.7, 40, 25, 1.7), INK.bronze, { tone: 0.9 }).paint(limb(58, 10, 1.7, 57, 24, 1.7), INK.bronze, { tone: 0.9 });
  p.paint(limb(27, 27, 4.2, 70, 25, 4.2), general ? INK.snow : INK.hide, { tone: 0.5, detail: wool });
}
function pecheneg(p, team, general) {
  p.paint(curve([[30, 25], [22, 36], [21, 50], [29, 54], [36, 46], [39, 28]]), INK.hair, { tone: 0.5, detail: strand });
  p.paint(curve([[29, 24], [32, 9], [40, 1], [54, 0], [62, 8], [68, 22], [48, 22]]), INK.cream, { tone: 0.6, detail: (x, y) => (Math.floor(y * 0.6 + x * 0.2 + 40) % 6 === 0 ? -1 : 0.2) });
  p.paint(curve([[20, 27], [24, 14], [36, 19], [50, 20], [64, 17], [76, 11], [77, 25], [60, 27], [40, 28]]), team, { tone: 0.8 }).paint(limb(24, 16, 1.4, 75, 13, 1.4), INK.bronze, { tone: 0.9 });
  if (general) p.paint(curve([[47, 1], [35, -1], [22, 3], [14, 17], [27, 10], [42, 6]]), INK.ginger, { tone: 0.8, detail: plume }).paint(ellipse(48, 1.6, 3, 2.8), INK.bronze, { tone: 1.2 });
}
function romaioi(p, team, general) {
  p.paint(curve([[29, 26], [22, 38], [22, 54], [34, 58], [43, 50], [40, 28]]), INK.steel, { tone: 0, detail: mesh });
  if (general) p.paint(curve([[48, 0], [36, -1], [20, 1], [9, 12], [9, 28], [18, 18], [30, 9], [44, 6]]), INK.snow, { tone: 0.7, detail: plume });
  p.paint(curve([[27, 27], [28, 15], [37, 5], [48, 1], [60, 5], [68, 15], [70, 25], [48, 24]]), general ? INK.yellow : INK.steel, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.1 : 0.2) });
  p.paint(curve([[22, 30], [23, 21], [40, 17], [58, 16], [74, 19], [75, 27], [58, 25], [40, 27]]), team, { tone: 0.8, detail: (x, y) => (Math.floor(y + x * 0.4) % 5 === 0 ? -1.2 : 0.2) });
  p.paint(ellipse(57, 21, 2.8, 2.8), INK.bronze, { tone: 1.2 });
}
export const VARANGIAN = [[INK.rusi, rusi], [INK.khazar, khazar], [INK.alania, alania], [INK.vyatich, vyatich], [INK.preslav, preslav], [INK.pecheneg, pecheneg], [INK.romaioi, romaioi]];
export const RUSIC = new Set(VARANGIAN.map(([ink]) => ink));
