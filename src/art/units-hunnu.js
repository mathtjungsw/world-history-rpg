import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 곽거병 편의 흉노가 쓰는 모자. 귀를 덮는 펠트 고깔은 노인울라 무덤에서 나온 모자에서, 장수의 금관은 오르도스에서 나온 매 장식 금관에서 떠올렸다.
// 자세한 모양은 게임용 각색이다.
const fur = (x, y) => (Math.floor(x * 1.7 + y * 0.9) % 4 === 0 ? -1.1 : Math.floor(x + y * 1.6) % 5 === 0 ? 0.7 : 0.1);
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);

function hunnu(p, team, general) {
  // 한 가닥으로 묶어 늘인 머리
  p.paint(curve([[30, 34], [21, 42], [16, 56], [18, 66], [24, 60], [28, 50], [35, 44]]), INK.hair, { tone: 0.5, detail: strand }).paint(limb(18, 57, 2.2, 25, 59, 2.2), INK.rome, { tone: 0.9 });
  // 귀 덮개
  p.paint(curve([[29, 25], [23, 36], [25, 49], [34, 50], [38, 38], [38, 28]]), INK.hide, { tone: 0.3, detail: fur });
  if (general) {
    p.paint(curve([[29, 25], [31, 12], [40, 4], [48, 2], [57, 4], [66, 12], [69, 24], [48, 21]]), INK.leather, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) });
    // 짐승 무늬를 새긴 금띠와 날개를 편 매
    p.paint(limb(27, 25, 3.8, 70, 23.4, 3.8), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 6 < 2 ? -1 : 0.3) });
    for (const side of [-1, 1]) p.paint(curve([[48, 15], [48 + side * 8, 5], [48 + side * 19, 3], [48 + side * 16, 11], [48 + side * 7, 18]]), INK.bronze, { tone: side < 0 ? 0.5 : 1.2, detail: strand });
    p.paint(ellipse(48, 14, 4.6, 6), INK.bronze, { tone: 1 }).paint(ellipse(49, 6, 3.8, 3.8), INK.sea, { tone: 1.2 }).paint(shape([[52, 5], [57, 7], [52, 9]], { round: 0.4 }), INK.bronze, { tone: 1.4 });
    return;
  }
  p.paint(curve([[29, 25], [32, 13], [41, 3], [44, -7], [51, -8], [56, 3], [65, 13], [69, 24], [48, 21]]), team, { tone: 0.7, detail: (x, y) => (Math.floor(x + y * 0.3) % 9 === 0 ? -1 : 0.1) });
  p.line(INK.rome, 3, 47, -5, 48, 18, 2).paint(ellipse(47.5, -8, 3, 3), INK.rome, { tone: 0.9 });
  p.paint(limb(27, 25, 5, 69, 23, 5), INK.hide, { tone: 0.5, detail: fur });
}
export const HUNNU = [[INK.hunnu, hunnu]];
