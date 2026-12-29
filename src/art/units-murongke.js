import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 모용각 편의 다섯 군대가 쓰는 것. 걸으면 금잎이 흔들리는 전연의 투구, 끝이 뾰족한 후조의 모전 모자, 정수리만 남기고 머리를 깎은 우문부,
// 붉은 두건을 두른 염위의 투구, 매의 깃을 꽂은 단감군의 털모자. 우문부의 머리는 『위서』 우문막괴전을, 금잎은 랴오닝의 선비 무덤에서 나온 장식을 따랐다. 나머지는 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const ribs = (x) => (Math.floor(x) % 8 === 0 ? -1.3 : 0.2);

function murong(p, team, general) {
  p.paint(curve([[30, 25], [21, 33], [17, 47], [26, 52], [37, 48], [37, 36], [41, 27]]), INK.iron, { tone: 0.2, detail: (x, y) => (Math.floor(y - x * 0.25) % 6 < 1 ? -1.4 : 0.2) });
  p.paint(curve([[27, 28], [28, 15], [38, 7], [49, 4], [61, 8], [68, 17], [69, 25], [48, 22]]), INK.iron, { tone: 0.7, detail: ribs }).paint(limb(27, 27, 3, 69, 24, 3), general ? INK.bronze : team, { tone: 1 });
  // 가지 끝에 매달린 금잎
  const twigs = general ? [[49, -5, 0], [39, -3, -1], [59, -3, 1], [32, 4, -1], [66, 4, 1]] : [[49, -4, 0], [42, -1, -1], [56, -1, 1]];
  for (const [x, y, d] of twigs) p.paint(limb(49 + d * 2, 7, 1.4, x, y, 1), INK.bronze, { tone: 0.8 }).paint(ellipse(x + 2.4, y + 3.4, 2.3, 3.2), INK.yellow, { tone: 1.3 });
  if (general) p.paint(ellipse(57, 14, 3.6, 4.2), team, { tone: 1.3 });
}
function houzhao(p, team, general) {
  if (general) {
    p.paint(curve([[30, 24], [20, 31], [17, 46], [26, 53], [37, 48], [40, 28]]), INK.hide, { tone: 0.2, detail: strand });
    p.paint(curve([[27, 28], [29, 13], [40, 7], [49, 2], [58, 7], [67, 15], [69, 25], [48, 21]]), INK.steel, { tone: 0.6, detail: ribs });
    p.paint(curve([[49, 2], [40, -3], [27, -1], [18, 9], [29, 5], [38, 4], [47, 7]]), team, { tone: 1, detail: strand }).paint(limb(26, 28, 4, 70, 24, 4), INK.hide, { tone: 0.8, detail: strand });
    return;
  }
  // 앞으로 살짝 꺾인 뾰족한 모자
  p.paint(curve([[27, 29], [29, 16], [38, 6], [50, -2], [62, -3], [59, 4], [65, 14], [69, 25], [48, 22]]), team, { tone: 0.8, detail: strand });
  p.paint(curve([[25, 32], [25, 23], [37, 18], [60, 16], [72, 20], [73, 28], [48, 27]]), INK.hide, { tone: 0.7, detail: strand });
}
function yuwen(p, team, general) {
  // 정수리에만 남긴 머리. 장수는 구슬 끈으로 묶어 세운다
  p.paint(curve([[29, 27], [30, 17], [40, 10], [52, 9], [63, 13], [69, 24], [48, 20]]), INK.umber, { tone: 0.5 });
  p.paint(curve([[39, 14], [40, 4], [48, general ? -4 : 0], [58, general ? -3 : 2], [61, 12], [50, 16]]), INK.hair, { tone: 0.8, detail: strand }).paint(limb(41, 11, 2, 60, 9, 2), general ? INK.bronze : team, { tone: 1.2 });
  p.paint(curve([[41, 8], [31, 6], [22, 15], [17, 31], [25, 28], [32, 18], [41, 15]]), INK.hair, { tone: 0.3, detail: strand }).paint(limb(27, 27, 2.6, 69, 24, 2.6), team, { tone: 1 });
  if (general) p.paint(ellipse(18, 32, 3, 3.2), INK.water, { tone: 1.3 }).paint(ellipse(57, 24, 3, 3), INK.bronze, { tone: 1.3 });
}
function ranwei(p, team, general) {
  p.paint(curve([[31, 24], [20, 28], [10, 40], [9, 53], [18, 47], [27, 43], [36, 33]]), team, { tone: 0.3, detail: strand });
  if (general) {
    p.paint(curve([[27, 28], [28, 14], [38, 6], [49, 4], [61, 7], [68, 16], [69, 25], [48, 21]]), INK.black, { tone: 1, detail: ribs });
    p.paint(curve([[44, 7], [40, 0], [46, -5], [51, 0], [58, -5], [60, 1], [55, 8]]), INK.rome, { tone: 1, detail: strand }).paint(limb(27, 27, 3, 69, 24, 3), team, { tone: 1.1 });
    return;
  }
  p.paint(curve([[27, 30], [27, 16], [37, 8], [49, 5], [61, 9], [69, 18], [70, 27], [48, 23]]), team, { tone: 0.8, detail: strand }).paint(limb(27, 27, 2.6, 69, 25, 2.6), INK.leather, { tone: 0.9 }).paint(ellipse(48, 5, 4, 3), INK.hair, { tone: 0.6 });
}
function duankan(p, team, general) {
  p.paint(curve([[31, 24], [22, 32], [20, 46], [28, 51], [37, 46], [40, 28]]), INK.hide, { tone: 0.1, detail: strand });
  for (const [x, t] of general ? [[63, 1], [70, 0.6], [57, 0.8]] : [[64, 0.9]]) p.paint(curve([[x - 5, 15], [x - 3, 4], [x + 3, -4], [x + 5, 4], [x + 1, 16]]), INK.cream, { tone: t, detail: (a, b) => (b < 0 ? -3 : Math.floor(a + b * 1.3) % 5 === 0 ? -1 : 0.2) });
  p.paint(curve([[29, 24], [31, 11], [41, 4], [52, 3], [63, 8], [68, 20], [48, 18]]), general ? INK.bronze : team, { tone: 0.8, detail: ribs });
  p.paint(curve([[25, 32], [25, 21], [37, 15], [59, 14], [71, 19], [73, 28], [48, 26]]), INK.hide, { tone: 0.8, detail: strand });
}
export const YANBEI = [[INK.murong, murong], [INK.houzhao, houzhao], [INK.yuwen, yuwen], [INK.ranwei, ranwei], [INK.duankan, duankan]];
