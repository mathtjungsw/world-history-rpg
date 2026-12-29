import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 가르친링 편의 언기 사람. 『위서』 서역전은 언기의 남자들이 머리를 잘랐다고 했다. 머리띠는 서역의 벽화에서 떠올렸고, 금꽃과 색은 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
function yanqi(p, team, general) {
  p.paint(curve([[29, 29], [27, 15], [36, 6], [51, 4], [65, 10], [71, 23], [66, 25], [56, 20], [42, 22], [36, 28]]), INK.hair, { tone: 0.6, detail: strand });
  // 등 뒤로 날리는 비단 띠
  for (const [y, v] of [[24, 33], [27, 42]]) p.paint(curve([[30, y - 2], [19, y + 2], [10, v], [15, v + 5], [23, y + 8], [31, y + 4]]), team, { tone: y === 24 ? 0.9 : 0.4, detail: strand });
  p.paint(limb(27, 24, 3.2, 70, 20, 3.2), team, { tone: 1 });
  if (general) for (const [x, y] of [[42, 14], [57, 12]]) p.paint(ellipse(x, y, 5, 6), INK.bronze, { tone: 1.2 }).paint(ellipse(x, y, 2, 2.4), INK.rome, { tone: 1.3 });
}
export const TARIM = [[INK.yanqi, yanqi]];
