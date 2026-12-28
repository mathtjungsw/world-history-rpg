import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 이존욱 편에 처음 나오는 두 군대가 쓰는 것. 깃을 세운 진나라의 검은 투구와 귀 덮개가 뻗은 양나라의 투구.
// 당나라 뒤의 흙인형과 그림에 남은 무사를 떠올린 게임용 각색이다. 까만 옷의 기병을 아꼈다는 이극용의 군대에서 검은빛을 골랐다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const plates = (x, y) => (Math.floor(x + (Math.floor(y / 5) % 2) * 3) % 6 === 0 || Math.floor(y) % 5 === 0 ? -1.3 : 0.3);

function hedong(p, team, general) {
  const metal = general ? INK.black : INK.iron;
  p.paint(curve([[31, 24], [22, 32], [19, 47], [27, 54], [38, 48], [38, 36], [41, 26]]), metal, { tone: 0.5, detail: plates });
  // 뒤로 누운 깃
  if (general) p.paint(curve([[44, 4], [36, -8], [22, -16], [12, -14], [20, -6], [32, 2], [40, 10]]), INK.snow, { tone: 0.9, detail: strand });
  else p.paint(curve([[45, 4], [40, -6], [31, -11], [25, -8], [34, -1], [40, 8]]), team, { tone: 0.9, detail: strand });
  p.paint(curve([[27, 28], [28, 14], [37, 5], [49, 2], [61, 6], [68, 16], [69, 26], [48, 22]]), metal, { tone: 1, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.2) });
  p.paint(limb(27, 27, 2.8, 69, 24, 2.8), team, { tone: 1.1 }).paint(ellipse(58, 13, 4, 4.8), INK.bronze, { tone: 1.3 });
}
function houliang(p, team, general) {
  const metal = general ? INK.bronze : INK.steel;
  p.paint(curve([[33, 23], [21, 21], [10, 27], [16, 33], [20, 46], [30, 50], [38, 44], [40, 27]]), metal, { tone: 0.4, detail: (x, y) => (Math.floor(y - x * 0.3) % 6 < 1 ? -1.3 : 0.2) });
  p.paint(curve([[27, 27], [28, 14], [38, 5], [49, 3], [61, 7], [68, 16], [69, 25], [48, 21]]), metal, { tone: 0.8, detail: strand });
  p.paint(limb(27, 26, 3.2, 69, 23, 3.2), team, { tone: 1 }).paint(curve([[45, 4], [41, -7], [48, -15], [55, -7], [53, 4]]), general ? INK.rome : team, { tone: 1, detail: strand });
}
export const WUDAI = [[INK.hedong, hedong], [INK.houliang, houliang]];
