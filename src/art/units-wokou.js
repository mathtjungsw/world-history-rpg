import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 척계광 편의 왜구와 해적이 쓰는 것. 투구에 금빛 은빛 쇠뿔과 오색 실을 달아 귀신처럼 꾸몄다는 『기효신서』의 글과 앞머리를 민 모습에서 떠올렸다.
// 해적과 산적은 수건으로 머리를 싸맨다. 자세한 모양은 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const folds = (x, y) => (Math.floor(y + x * 0.35) % 5 === 0 ? -1.2 : 0.2);

function wokou(p, team, general) {
  if (general) {
    p.paint(curve([[29, 25], [20, 34], [16, 49], [25, 55], [38, 52], [38, 38], [41, 27]]), team, { tone: 0.1, detail: (x, y) => (Math.floor(y - x * 0.25) % 6 < 1 ? -1.5 : 0.2) });
    // 오색 실
    for (const [x, ink] of [[22, INK.rome], [27, INK.yellow], [32, INK.snow]]) p.line(ink, 3, x + 6, 27, x - 3, 48, 2);
    p.paint(ellipse(47, 24, 21, 17), INK.iron, { clip: (x, y) => y < 27, tone: 0.8, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0.2) });
    // 양옆으로 휘어 오른 쇠뿔
    p.paint(curve([[44, 19], [32, 14], [25, 6], [23, -5], [15, 3], [17, 14], [28, 24], [42, 25]]), INK.bronze, { tone: 0.9 }).paint(curve([[59, 19], [69, 13], [74, 5], [75, -5], [82, 3], [80, 14], [71, 22], [61, 25]]), INK.bronze, { tone: 0.5 });
    p.paint(limb(28, 27, 3, 71, 26, 2.6), INK.iron, { tone: 1.6 }).paint(ellipse(53, 20, 4.6, 4.6), INK.rome, { tone: 1.1 });
    return;
  }
  // 앞머리를 밀고 뒤에서 접어 올린 상투
  p.paint(curve([[28, 30], [25, 18], [31, 9], [40, 6], [44, 9], [36, 15], [33, 24], [37, 34], [35, 46], [28, 44]]), INK.hair, { tone: 0.4, detail: strand });
  p.paint(limb(34, 9, 4, 43, 2, 3), INK.hair, { tone: 0.8, detail: strand }).paint(limb(35, 6, 1.4, 39, 11, 1.4), INK.cream, { tone: 0.8 });
  p.paint(curve([[29, 26], [18, 26], [9, 34], [17, 35], [29, 32]]), team, { tone: 0.4 }).paint(limb(28, 28, 2.6, 67, 26, 2.6), team, { tone: 1 });
}
function haidao(p, team, general) {
  p.paint(curve([[30, 24], [18, 26], [8, 36], [2, 50], [12, 47], [16, 54], [24, 40], [32, 33]]), team, { tone: 0.1, detail: folds });
  p.paint(curve([[27, 30], [27, 16], [36, 6], [48, 3], [60, 7], [68, 17], [69, 27], [48, 24]]), team, { tone: 0.6, detail: folds });
  p.paint(limb(27, 27, 3, 69, 25, 3), general ? INK.rome : team, { tone: 0.9 }).paint(ellipse(31, 28, 4.4, 4.6), general ? INK.rome : team, { tone: 1 });
  if (general) p.paint(ellipse(56, 20, 3.8, 3.8), INK.bronze, { tone: 1.1 }).paint(curve([[33, 25], [24, 12], [26, -4], [32, -10], [32, 4], [37, 16]]), INK.snow, { tone: 0.6, detail: strand });
}
export const WOKOU = [[INK.wokou, wokou], [INK.haidao, haidao]];
