import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 야율휴가 편의 오고부 군사. 짐승 귀가 달린 털 두건에 자작나무 껍질 띠를 두르고, 장군은 한쪽에 사슴뿔을 세우고 꼬리털을 늘인다.
// 두건의 모양은 북쪽 숲과 초원의 사냥꾼 옷에서 떠올린 게임용 각색이다.
const pelt = (x, y) => ((Math.floor(x * 0.7) * 3 + Math.floor(y * 0.7) * 5) % 7 < 2 ? -1.1 : 0.4);
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);

function wugu(p, team, general) {
  if (general) {
    p.paint(curve([[29, 28], [17, 26], [8, 36], [4, 52], [10, 58], [17, 46], [26, 40]]), INK.hide, { tone: 0.8, detail: strand });
    p.paint(limb(33, 16, 2.4, 11, 11, 1.7), INK.cream, { tone: 0.9 }).paint(limb(25, 14, 1.8, 21, 3, 1.2), INK.cream, { tone: 0.9 }).paint(limb(16, 12, 1.7, 10, 3, 1.1), INK.cream, { tone: 0.9 });
  }
  p.paint(curve([[27, 21], [22, 30], [23, 47], [31, 54], [40, 49], [37, 38], [38, 26]]), team, { tone: 0.4, detail: pelt });
  p.paint(curve([[27, 28], [28, 15], [38, 6], [50, 4], [62, 8], [69, 17], [70, 27], [58, 22], [44, 24]]), team, { tone: 0.8, detail: pelt });
  for (const [x, y, k] of [[37, 9, -1], [60, 8, 1]]) p.paint(curve([[x - 6, y + 3], [x + k * 5, y - 14], [x + 7, y + 3]]), team, { tone: 0.6, detail: strand }).paint(curve([[x - 2, y + 2], [x + k * 4, y - 8], [x + 4, y + 2]]), INK.leather, { tone: 0.5 });
  p.paint(limb(28, 26, 3, 69, 22, 3), INK.cream, { tone: 0.8, detail: (x) => (Math.floor(x) % 9 < 2 ? -2 : 0.1) });
  if (general) p.paint(ellipse(56, 23.4, 3.4, 3.4), INK.bronze, { tone: 1.3 });
}
export const OGU = [[INK.wugu, wugu]];
