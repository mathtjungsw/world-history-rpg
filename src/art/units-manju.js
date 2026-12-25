import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 누르하치 편의 두 진영이 쓰는 투구와 모자. 귀 덮개를 단 담비 모자와 꼭대기의 흰 털 술은 신충일이 1596년에 본 누르하치 집안의 차림(『선조실록』)에서,
// 붉은 상모와 대롱을 단 뾰족한 투구, 챙 있는 무쇠 투구는 『만주실록』의 그림에서 떠올렸다. 자세한 모양은 게임용 각색이다.
const fur = (x, y) => (Math.floor(x * 1.7 + y * 0.9) % 4 === 0 ? -1.1 : Math.floor(x + y * 1.6) % 5 === 0 ? 0.7 : 0.1);
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const studs = (x, y) => (Math.floor(x) % 6 < 2 && Math.floor(y) % 6 < 2 ? 1.6 : -0.1);

// 뒤로 땋아 내린 머리
const queue = (p) => {
  for (let k = 0; k < 5; k += 1) p.paint(ellipse(24 - k * 1.3, 42 + k * 6, 3.8 - k * 0.3, 4), INK.hair, { tone: k % 2 ? 0.9 : 0.3, detail: strand });
  p.paint(limb(16, 70, 1.8, 20, 70, 1.8), INK.rome, { tone: 0.9 });
};
function manju(p, team, general) {
  queue(p);
  if (general) {
    // 놋못을 박은 천으로 목을 덮고, 꼭대기의 대롱에 붉은 술을 단 투구
    p.paint(curve([[29, 26], [22, 38], [22, 53], [33, 56], [40, 47], [38, 38], [40, 28]]), team, { tone: 0.2, detail: studs });
    p.paint(curve([[27, 27], [29, 16], [37, 8], [44, 3], [51, 3], [59, 8], [67, 15], [70, 26], [48, 24]]), INK.steel, { tone: 0.5, detail: (x) => (Math.abs(Math.floor(x) - 47) % 10 === 0 ? -1.2 : 0.1) });
    p.paint(limb(47.5, 4, 1.8, 47.5, -9, 1.3), INK.bronze, { tone: 1.1 });
    p.paint(curve([[47, -10], [40, -6], [36, 1], [38, 8], [43, 2], [47, 7], [52, 2], [57, 8], [58, 1], [54, -6]]), INK.rome, { tone: 0.9, detail: strand });
    p.paint(limb(27, 26.5, 2.6, 70, 25, 2.6), INK.bronze, { tone: 0.8 }).paint(curve([[52, 27], [58, 22], [74, 25], [76, 28], [62, 28]]), INK.bronze, { tone: 1 });
    return;
  }
  p.paint(curve([[29, 27], [23, 38], [26, 50], [35, 48], [38, 30]]), INK.hide, { tone: 0.4, detail: fur });
  p.paint(curve([[29, 24], [33, 13], [47, 7], [61, 12], [68, 22], [48, 20]]), team, { tone: 0.7, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
  p.paint(curve([[24, 30], [27, 20], [48, 17], [68, 18], [73, 28], [48, 26]]), INK.hide, { tone: 0.5, detail: fur });
  p.paint(curve([[47, 9], [39, 8], [37, 14], [42, 13], [47, 17], [52, 13], [57, 14], [55, 8]]), INK.rome, { tone: 0.9, detail: strand }).paint(ellipse(47, 7, 2.6, 2.6), INK.bronze, { tone: 1.1 });
}
function daming(p, team, general) {
  if (general) {
    // 양옆에 봉황 날개를 단 투구와 높은 붉은 상모
    p.paint(curve([[29, 26], [21, 38], [21, 54], [33, 57], [40, 47], [38, 38], [40, 28]]), team, { tone: 0.1, detail: studs });
    p.paint(curve([[45, -8], [38, -13], [28, -11], [21, -3], [18, 9], [25, 5], [32, -1], [44, 0]]), INK.rome, { tone: 1, detail: strand });
    p.paint(curve([[28, 25], [30, 13], [40, 5], [48, 1], [57, 5], [66, 13], [69, 25], [48, 22]]), INK.iron, { tone: 0.8, detail: (x) => (Math.floor(x) % 9 === 3 ? -1.1 : 0.1) });
    p.paint(limb(47.5, 3, 2.4, 46, -9, 1.6), INK.bronze, { tone: 1.1 });
    p.paint(curve([[33, 23], [25, 18], [20, 9], [21, 2], [28, 9], [35, 12], [40, 20]]), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.1 : 0.2) });
    p.paint(limb(27, 26.5, 2.8, 70, 25, 2.8), INK.bronze, { tone: 0.8 }).paint(ellipse(58, 17, 3.6, 4), INK.rome, { tone: 1.2 });
    return;
  }
  p.paint(curve([[30, 27], [24, 38], [25, 50], [34, 50], [39, 40], [38, 29]]), team, { tone: 0.2, detail: studs });
  p.paint(curve([[30, 24], [33, 12], [47, 5], [61, 11], [67, 22], [48, 20]]), INK.iron, { tone: 0.7 });
  // 챙이 넓은 무쇠 모자
  p.paint(curve([[19, 28], [29, 22], [48, 19], [67, 20], [78, 25], [67, 27], [48, 26], [31, 29]]), INK.iron, { tone: 0.3 }).paint(limb(31, 22, 1.6, 66, 19.4, 1.6), team, { tone: 0.9 });
  p.paint(curve([[47, 5], [42, 2], [43, -5], [48, -8], [53, -4], [52, 2]]), INK.rome, { tone: 1, detail: strand });
}
export const MANJU = [[INK.manju, manju], [INK.daming, daming]];
