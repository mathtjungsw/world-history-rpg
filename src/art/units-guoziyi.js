import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 곽자의 편의 세 군대가 쓰는 것. 털을 두르고 매의 깃을 꽂은 연나라의 투구, 회흘의 모전 모자와 땋은 머리, 붉은 비단을 높이 감은 토번의 모자.
// 당나라의 흙인형과 회흘의 벽화, 토번을 적은 『통전』에서 떠올렸고, 자세한 모양과 색은 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const coil = (x, y) => (Math.floor(y + x * 0.3) % 6 === 0 ? -1.2 : 0.2);

function dayan(p, team, general) {
  const metal = general ? INK.black : INK.iron;
  p.paint(curve([[31, 24], [22, 32], [19, 47], [27, 53], [38, 48], [38, 36], [41, 26]]), INK.hide, { tone: 0.2, detail: strand });
  // 투구 양쪽에 꽂은 매의 깃
  const quill = (x, y) => (y < -1 ? -3 : Math.floor(x + y * 1.4) % 5 === 0 ? -1.2 : 0.2);
  p.paint(curve([[33, 18], [29, 6], [20, -4], [18, 5], [24, 19]]), INK.cream, { tone: 0.4, detail: quill }).paint(curve([[62, 15], [66, 3], [75, -6], [77, 4], [70, 18]]), INK.cream, { tone: 0.9, detail: quill });
  p.paint(curve([[28, 27], [29, 14], [38, 6], [49, 4], [61, 7], [68, 16], [69, 25], [48, 21]]), metal, { tone: 0.8, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.2) });
  p.paint(limb(27, 27, 3.4, 69, 24, 3.4), INK.hide, { tone: 0.8, detail: strand }).paint(curve([[44, 6], [38, -4], [48, -8], [57, -3], [54, 6]]), general ? INK.rome : team, { tone: 1, detail: strand });
  if (general) p.paint(ellipse(57, 15, 4, 4.6), INK.bronze, { tone: 1.3 });
}
function huihe(p, team, general) {
  // 등 뒤로 늘어뜨린 땋은 머리
  p.paint(limb(31, 27, 4.2, 21, 44, 3.4), INK.hair, { tone: 0.4, detail: strand }).paint(limb(21, 44, 3.4, 19, 59, 2.4), INK.hair, { tone: 0.3, detail: strand }).paint(ellipse(19, 60, 2.8, 2.8), INK.rome, { tone: 1.1 });
  if (general) {
    p.paint(curve([[28, 27], [30, 15], [39, 7], [49, 3], [55, -7], [60, 5], [67, 14], [69, 25], [48, 21]]), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(x + y * 0.7) % 8 === 0 ? -1.1 : 0.2) });
    p.paint(ellipse(56, 10, 3.4, 5), INK.rome, { tone: 1.3 }).paint(limb(27, 27, 2.6, 69, 24, 2.6), team, { tone: 1 }).paint(limb(66, 26, 1.2, 68, 44, 1.2), INK.rome, { tone: 0.9 });
    return;
  }
  p.paint(curve([[31, 23], [33, 11], [42, 3], [50, 1], [58, 4], [65, 12], [67, 21], [48, 18]]), team, { tone: 0.8 }).paint(ellipse(50, 0, 3.4, 3), INK.rome, { tone: 1.1 });
  p.paint(curve([[25, 31], [25, 22], [36, 17], [60, 15], [72, 19], [73, 28], [48, 26]]), INK.hide, { tone: 0.8, detail: strand });
}
function tubo(p, team, general) {
  p.paint(limb(32, 28, 4, 25, 46, 3), INK.hair, { tone: 0.4, detail: strand }).paint(ellipse(24, 48, 3, 3), INK.water, { tone: 1.3 });
  p.paint(curve([[34, 6], [24, 3], [15, 9], [12, 22], [20, 19], [30, 17]]), team, { tone: 0.3, detail: coil });
  for (const [y, w, t] of general ? [[-1, 14, 1.1], [6, 17, 0.6], [14, 20, 0.9], [22, 22, 0.5]] : [[7, 16, 1], [14, 19, 0.6], [22, 21, 0.8]]) p.paint(curve([[48 - w, y + 6], [47 - w, y], [52 - w, y - 5], [44 + w, y - 7], [49 + w, y - 2], [48 + w, y + 3], [48, y + 5]]), team, { tone: t, detail: coil });
  if (general) p.paint(ellipse(57, 13, 4, 4.4), INK.bronze, { tone: 1.3 }).paint(ellipse(57, 13, 1.8, 2), INK.water, { tone: 1.2 });
}
export const ANSHI = [[INK.dayan, dayan], [INK.huihe, huihe], [INK.tubo, tubo]];
