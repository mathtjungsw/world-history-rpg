import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 탁발도 편에 처음 나오는 세 군대가 쓰는 것. 유연의 털테 고깔, 하나라의 비늘 투구, 북량의 띠 두른 금빛 투구.
// 모양과 색은 북조의 흙인형과 벽화를 떠올린 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const plates = (x, y) => (Math.floor(x + (Math.floor(y / 5) % 2) * 3) % 6 === 0 || Math.floor(y) % 5 === 0 ? -1.3 : 0.3);

function rouran(p, team, general) {
  // 귀를 덮는 털과 땋은 머리
  for (let k = 0; k < 5; k += 1) p.paint(ellipse(28 - k * 1.6, 40 + k * 6, 4, 4), INK.hair, { tone: k % 2 ? 0.3 : 0.8 });
  p.paint(limb(23, 63, 2, 19, 70, 1.4), general ? INK.bronze : INK.rome, { tone: 0.9 });
  p.paint(curve([[30, 24], [23, 32], [24, 46], [33, 50], [39, 42], [40, 27]]), INK.hide, { tone: 0.4, detail: strand });
  p.paint(curve([[27, 26], [30, 13], [38, 1], [44, -10], [50, -12], [55, 0], [64, 12], [69, 24], [48, 20]]), team, { tone: 0.8, detail: strand });
  if (general) for (const y of [3, 9]) p.line(INK.bronze, 3, 38, y + 5, 47, y, 1.8).line(INK.bronze, 3, 47, y, 57, y + 5, 1.8);
  p.paint(limb(27, 26, 4.2, 69, 23, 4.2), INK.hide, { tone: 0.8, detail: strand });
  p.paint(ellipse(47, -12, 3, 3), general ? INK.bronze : INK.rome, { tone: 1.1 });
}
function helian(p, team, general) {
  p.paint(curve([[30, 24], [21, 33], [18, 49], [27, 55], [38, 50], [38, 36], [41, 27]]), general ? INK.black : INK.iron, { tone: 0.6, detail: plates });
  p.paint(curve([[46, 2], [38, -9], [25, -12], [12, -4], [7, 12], [19, 4], [31, 1], [44, 6]]), team, { tone: 0.9, detail: strand });
  p.paint(curve([[27, 28], [28, 14], [37, 5], [48, 2], [60, 6], [68, 16], [69, 26], [48, 22]]), general ? INK.black : INK.iron, { tone: general ? 1.4 : 0.8, detail: plates });
  p.paint(limb(27, 27, 2.6, 69, 24, 2.6), general ? INK.bronze : team, { tone: 1.1 }).paint(ellipse(48, 1, 3.2, 3.2), INK.bronze, { tone: 1.2 });
}
function juqu(p, team, general) {
  p.paint(curve([[30, 24], [22, 32], [19, 46], [28, 52], [38, 48], [40, 27]]), INK.bronze, { tone: 0.2, detail: (x, y) => (Math.floor(y - x * 0.25) % 6 < 1 ? -1.4 : 0.2) });
  p.paint(curve([[27, 28], [28, 15], [38, 6], [49, 4], [61, 8], [68, 17], [69, 25], [48, 21]]), INK.bronze, { tone: 0.8, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.2) });
  p.paint(limb(27, 26, 3.6, 69, 23, 3.6), team, { tone: 1, detail: strand }).paint(curve([[28, 27], [15, 31], [7, 43], [17, 41], [24, 47], [33, 32]]), team, { tone: 0.6, detail: strand });
  if (general) p.paint(curve([[48, 6], [42, -6], [48, -16], [54, -6]]), INK.snow, { tone: 0.8, detail: strand });
  p.paint(ellipse(49, 4, 3.2, 3), general ? INK.rome : INK.bronze, { tone: 1.2 });
}
export const BEIWEI = [[INK.rouran, rouran], [INK.helian, helian], [INK.juqu, juqu]];
