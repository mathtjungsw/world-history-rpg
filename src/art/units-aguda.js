import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 완안아골타 편의 완안부 군사. 귀 뒤로 땋아 색실로 묶은 머리와 금 귀고리, 털 드림을 단 쇠투구와 흰 술, 장군은 양쪽에 흰 여우 꼬리를 늘인다.
// 땋은 머리와 색실, 귀고리는 『대금국지』에 나오고, 투구의 모양과 꼬리는 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const ribs = (x) => (Math.floor(x) % 8 === 0 ? -1.2 : 0.2);
const pelt = (x, y) => ((Math.floor(x * 0.7) * 3 + Math.floor(y * 0.7) * 5) % 7 < 2 ? -1.1 : 0.4);

// 어깨 뒤로 늘어진 한 가닥의 땋은 머리
export function plait(p, silk = INK.rome) {
  for (const [k, x, y] of [[0, 28, 34], [1, 25, 41], [2, 23, 48], [3, 22, 55]]) p.paint(ellipse(x, y, 5 - k * 0.5, 4.8), INK.hair, { tone: k % 2 ? 0.9 : 0.4, detail: strand });
  p.paint(limb(18, 60, 2.2, 25, 60, 2.2), silk, { tone: 1.1 }).paint(ellipse(21, 65, 2.6, 4), silk, { tone: 0.8 });
}
export const ring = (p) => p.paint(ellipse(34, 43, 3.8, 4.2), INK.bronze, { tone: 1.4 }).paint(ellipse(34, 43, 1.6, 1.9), INK.black, { tone: 0.4 });

function wanyan(p, team, general) {
  plait(p);
  if (general) p.paint(curve([[31, 9], [19, 7], [8, 18], [4, 36], [8, 48], [14, 36], [21, 24], [32, 19]]), INK.snow, { tone: 0.9, detail: strand }).paint(curve([[4, 38], [14, 36], [8, 51]]), INK.black, { tone: 0.8 });
  p.paint(curve([[30, 23], [22, 30], [22, 44], [29, 48], [37, 42], [37, 27]]), INK.hide, { tone: 0.7, detail: pelt });
  p.paint(curve([[28, 26], [30, 16], [39, 9], [50, 7], [61, 10], [68, 17], [69, 25], [60, 24], [54, 29], [46, 25]]), general ? INK.steel : INK.iron, { tone: 0.8, detail: ribs });
  p.paint(limb(28, 24, 2.4, 69, 21, 2.4), general ? INK.bronze : INK.hide, { tone: 0.9 }).paint(limb(50, 9, 2, 50, 4, 1.6), INK.bronze, { tone: 1.1 });
  if (general) {
    p.paint(curve([[62, 8], [73, 5], [82, 14], [85, 28], [82, 38], [77, 28], [71, 19], [64, 17]]), INK.snow, { tone: 0.6, detail: strand }).paint(curve([[78, 30], [85, 28], [82, 41]]), INK.black, { tone: 0.8 });
    p.paint(curve([[55, 10], [60, 17], [55, 25], [49, 18]]), INK.bronze, { tone: 1.3 }).paint(ellipse(55, 17, 2.2, 2.8), INK.rome, { tone: 1.3 });
  }
  p.paint(curve([[50, 1], [41, -1], [33, 5], [31, 14], [39, 10], [47, 9], [54, 10], [61, 9], [67, 14], [66, 6], [58, 0]]), team, { tone: 1.2, detail: strand });
  ring(p);
}
export const JINGUO = [[INK.wanyan, wanyan]];
