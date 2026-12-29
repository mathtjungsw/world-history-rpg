import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 고르의 무함마드 편의 여섯 군대가 쓰는 것. 뾰족한 투구에 석류빛 천을 두른 고르, 사슬을 늘인 초록 띠의 가즈니 투구, 뒤로 꼬리를 늘인 차우한의 터번,
// 정수리에 천을 말아 올린 구자라트, 앞에 금 장식을 세운 카나우지의 관 모양 터번, 긴 머리에 끈만 두른 코카르. 색과 모양은 모두 게임용 각색이다.
const wrap = (x, y) => (Math.floor(y * 0.9 + x * 0.35) % 5 === 0 ? -1.3 : 0.3);
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const ribs = (x) => (Math.floor(x) % 8 === 0 ? -1.2 : 0.2);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1 : 0.3);

function ghorid(p, team, general) {
  p.paint(curve([[30, 26], [21, 33], [18, 47], [27, 51], [37, 46], [38, 32]]), INK.steel, { tone: 0.2, detail: rings });
  p.paint(curve([[32, 22], [37, 10], [45, 3], [50, -4], [55, 4], [63, 11], [66, 22], [49, 18]]), general ? INK.bronze : INK.steel, { tone: 0.8, detail: ribs });
  p.paint(curve([[23, 31], [23, 20], [34, 14], [58, 12], [71, 17], [75, 27], [49, 25]]), team, { tone: 1, detail: wrap });
  if (general) p.paint(ellipse(60, 19, 3.6, 4), INK.yellow, { tone: 1.3 });
}
function ghaznavid(p, team, general) {
  p.paint(curve([[31, 25], [21, 32], [17, 48], [26, 54], [38, 49], [40, 28]]), INK.steel, { tone: 0.2, detail: rings });
  p.paint(curve([[27, 27], [29, 14], [39, 6], [49, 0], [59, 6], [67, 14], [69, 25], [48, 21]]), INK.steel, { tone: 0.8, detail: ribs }).paint(limb(26, 27, 3.4, 70, 24, 3.4), team, { tone: 1.1 });
  if (general) p.paint(curve([[49, 2], [41, -4], [28, -3], [18, 7], [30, 4], [40, 4]]), team, { tone: 1.2, detail: strand }).paint(ellipse(59, 23, 3.4, 3.4), INK.bronze, { tone: 1.4 });
}
function chauhan(p, team, general) {
  p.paint(curve([[30, 22], [20, 26], [12, 40], [11, 55], [20, 50], [27, 38], [36, 28]]), team, { tone: 0.2, detail: strand });
  p.paint(curve([[24, 30], [22, 17], [33, 6], [48, 2], [62, 5], [73, 15], [74, 27], [48, 22]]), team, { tone: 0.9, detail: wrap });
  if (general) p.paint(ellipse(58, 13, 4, 4.4), INK.bronze, { tone: 1.4 }).paint(curve([[57, 10], [54, 0], [60, -5], [64, 1], [61, 10]]), INK.snow, { tone: 1, detail: strand });
}
function solanki(p, team, general) {
  p.paint(ellipse(46, 6, 9, 7), team, { tone: 1.2, detail: wrap }).paint(curve([[25, 30], [24, 18], [35, 11], [49, 9], [62, 11], [72, 19], [73, 28], [48, 24]]), team, { tone: 0.8, detail: wrap });
  p.paint(limb(25, 28, 1.8, 73, 26, 1.8), general ? INK.bronze : INK.snow, { tone: 1 }); if (general) p.paint(ellipse(59, 17, 3.8, 4.2), INK.rome, { tone: 1.3 });
}
function gahadavala(p, team, general) {
  p.paint(curve([[25, 30], [25, 17], [36, 9], [49, 7], [61, 9], [71, 17], [73, 28], [48, 24]]), team, { tone: 0.8, detail: wrap });
  p.paint(curve([[52, 24], [52, 10], [57, general ? -4 : 3], [63, 10], [64, 23]]), INK.bronze, { tone: 1.1 }).paint(ellipse(58, 14, 2.6, 3), INK.rome, { tone: 1.3 });
  if (general) for (const x of [44, 70]) p.paint(curve([[x - 4, 23], [x - 3, 10], [x, 3], [x + 3, 10], [x + 4, 23]]), INK.bronze, { tone: 0.8 });
}
function khokhar(p, team, general) {
  p.paint(curve([[27, 30], [27, 15], [37, 7], [49, 5], [60, 8], [69, 17], [70, 26], [48, 20]]), INK.hair, { tone: 0.7, detail: strand }).paint(curve([[30, 24], [20, 33], [17, 50], [25, 56], [36, 48], [38, 30]]), INK.hair, { tone: 0.3, detail: strand });
  p.paint(limb(25, 27, general ? 4.4 : 3, 71, 23, general ? 4.4 : 3), team, { tone: 1.1, detail: wrap }).paint(curve([[27, 27], [17, 31], [12, 43], [20, 40], [29, 32]]), team, { tone: 0.6, detail: strand });
  if (general) p.paint(ellipse(47, 5, 7, 5), team, { tone: 1.1, detail: wrap });
}
export const GHURIC = [[INK.ghorid, ghorid], [INK.ghaznavid, ghaznavid], [INK.chauhan, chauhan], [INK.solanki, solanki], [INK.gahadavala, gahadavala], [INK.khokhar, khokhar]];
