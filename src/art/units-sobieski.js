import { INK } from './palette.js';
import { curve, ellipse } from './pixels.js';

// 얀 소비에스키 편의 쓰개. 크림의 타타르는 양털을 댄 납작한 모자를, 대장은 털을 두른 뾰족한 투구를 쓰고,
// 코사크는 앞머리 한 가닥을 늘이고 천 자루가 달린 털모자를 쓴다. 폴란드와 스웨덴, 러시아, 오스만의 쓰개는 앞선 편의 것을 함께 쓴다. 진영의 구별은 게임용 각색이다.
const curl = (x, y) => (Math.floor(x * 1.3 + Math.sin(y) * 2) % 4 === 0 || Math.floor(y) % 5 === 0 ? -1 : 0.4);
const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3);
const ridge = (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.2);

function krym(p, team, general) {
  if (general) {
    // 목을 가리는 사슬과 뾰족한 투구, 말총 술
    p.paint(curve([[30, 24], [23, 40], [26, 55], [38, 55], [41, 30]]), INK.iron, { tone: 0.1, detail: (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2) });
    p.paint(curve([[48, -6], [38, -8], [28, -2], [24, 9], [31, 4], [42, 0]]), team, { tone: 1, detail: plume });
    p.paint(curve([[29, 24], [33, 11], [43, 2], [49, -8], [54, 2], [64, 11], [68, 22], [48, 19]]), INK.steel, { tone: 0.7, detail: ridge }).paint(ellipse(49, -7, 2.4, 2.4), INK.bronze, { tone: 1.2 });
    p.paint(curve([[25, 30], [26, 21], [40, 17], [58, 15], [71, 18], [72, 26], [58, 24], [40, 27]]), INK.hide, { tone: 0.5, detail: curl });
    return;
  }
  p.paint(curve([[29, 26], [23, 36], [25, 46], [33, 45], [38, 30]]), INK.cream, { tone: 0.2, detail: curl });
  p.paint(curve([[29, 20], [34, 9], [46, 4], [58, 6], [66, 17], [48, 14]]), team, { tone: 0.6, detail: ridge });
  p.paint(curve([[23, 31], [23, 19], [38, 13], [58, 11], [72, 15], [74, 26], [58, 24], [40, 28]]), INK.cream, { tone: 0.6, detail: curl });
}
function kozak(p, team, general) {
  if (!general) p.paint(curve([[31, 24], [24, 32], [19, 45], [22, 54], [27, 45], [34, 34]]), INK.hair, { tone: 0.6 }); // 귀 뒤로 넘긴 앞머리 한 가닥
  // 한쪽으로 늘어진 천 자루
  p.paint(curve([[38, 6], [28, 4], [18, 12], [13, 26], [17, 32], [25, 25], [32, 16]]), team, { tone: 0.7, detail: ridge }).paint(ellipse(15, 32, 2.8, 3.4), INK.yellow, { tone: 1 });
  p.paint(curve([[27, 29], [27, 12], [34, 3], [47, -1], [61, 2], [68, 11], [70, 25], [57, 23], [41, 26]]), general ? INK.umber : INK.black, { tone: general ? 0.8 : 1.4, detail: curl });
  if (!general) return;
  p.paint(curve([[59, 12], [55, 0], [58, -12], [65, -5], [65, 8]]), INK.snow, { tone: 0.9, detail: plume }).paint(curve([[62, 12], [64, 1], [72, -8], [75, 0], [68, 11]]), INK.snow, { tone: 0.6, detail: plume });
  p.paint(ellipse(62, 14, 3.6, 3.6), INK.bronze, { tone: 1.1 }).paint(ellipse(62, 14, 1.7, 1.7), INK.rome, { tone: 1.4 });
}
export const DZIKIEPOLA = [[INK.krym, krym], [INK.kozak, kozak]];
