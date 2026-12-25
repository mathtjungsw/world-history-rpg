import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 수레나 편의 미트리다테스군. 도시의 그리스 군사는 고깔꼴 청동 투구를 쓰고, 장군은 뒤로 넘긴 말총과 올리브 잎을 단다.
// 투구의 모양은 그리스의 필로스 투구에서 떠올린 게임용 각색이다.
const ribs = (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.2);
const hairLine = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3);

function mithrid(p, team, general) {
  if (general) p.paint(curve([[48, -8], [34, -13], [18, -8], [9, 8], [8, 28], [16, 36], [19, 18], [28, 6], [44, 2]]), team, { tone: 0.7, detail: hairLine });
  p.paint(curve([[28, 27], [25, 40], [31, 50], [39, 46], [38, 36], [40, 28]]), INK.hair, { tone: 0.3, detail: hairLine });
  p.paint(curve([[27, 28], [31, 13], [41, -1], [49, -9], [57, -1], [66, 12], [70, 26], [48, 24]]), general ? INK.bronze : INK.iron, { tone: 0.7, detail: ribs });
  p.paint(limb(26, 28, 3, 71, 25, 3), team, { tone: 0.8 });
  if (general) for (const [x, y, turn] of [[38, 21, -30], [45, 18, -14], [61, 18, 20], [67, 21, 34]]) p.paint(ellipse(x, y, 4, 2, turn), INK.leaf, { tone: 1.1 });
}
export const ARSAKID = [[INK.mithrid, mithrid]];
