import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 양소 편의 네 군대가 쓰는 것. 북제의 바람막이 모자와 장수의 목 가리개 투구, 진나라의 술 투구, 강남 봉기군의 대나무 삿갓과 옻칠한 비단 관, 한왕 군의 귀 덮개 투구.
// 남북조와 수나라의 흙인형에서 떠올렸고, 자세한 모양과 색은 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const folds = (x, y) => (Math.floor(y + x * 0.35) % 5 === 0 ? -1.2 : 0.2);
const weave = (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -0.8 : 0.2);

// 뒤로 목 가리개가 내려오고 이마 가운데가 뾰족한 투구
function brow(p, team, metal, plume) {
  p.paint(curve([[30, 25], [21, 33], [17, 47], [25, 53], [37, 50], [37, 37], [41, 27]]), metal, { tone: 0.1, detail: (x, y) => (Math.floor(y - x * 0.25) % 6 < 1 ? -1.4 : 0.2) });
  if (plume) p.paint(curve([[47, 6], [44, -5], [34, -10], [22, -6], [14, 4], [11, 16], [21, 7], [33, 3], [45, 9]]), team, { tone: 1, detail: strand });
  p.paint(curve([[27, 28], [28, 15], [38, 7], [49, 5], [61, 8], [68, 17], [69, 25], [60, 23], [54, 28], [45, 24]]), metal, { tone: 0.8, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.2) });
  p.paint(limb(28, 27, 2, 45, 24, 1.8), INK.bronze, { tone: 1 }).paint(limb(45, 24, 1.8, 54, 28, 1.8), INK.bronze, { tone: 1.1 }).paint(limb(54, 28, 1.8, 69, 24, 1.8), INK.bronze, { tone: 0.8 }).paint(limb(51, 7, 1.8, 54, 25, 1.6), INK.bronze, { tone: 1.2 });
}
function beiqi(p, team, general) {
  if (general) { brow(p, team, INK.iron, true); return; }
  p.paint(curve([[31, 20], [22, 27], [16, 42], [13, 58], [25, 61], [36, 56], [38, 40], [42, 26]]), team, { tone: 0.1, detail: folds });
  p.paint(curve([[27, 29], [27, 14], [36, 4], [48, 0], [60, 4], [68, 15], [69, 26], [48, 22]]), team, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.7 - y * 0.2) % 8 === 0 ? -0.9 : 0.1) }).paint(limb(27, 27, 2.8, 69, 24, 2.8), INK.leather, { tone: 0.8 });
}
function chen(p, team, general) {
  brow(p, team, general ? INK.steel : INK.leather, general);
  if (!general) p.paint(ellipse(50, 5, 4, 3.4), team, { tone: 1.1 });
}
function jiangnan(p, team, general) {
  if (general) {
    // 옻칠한 성긴 비단으로 만든 높은 관
    p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 28 - (x - 46) * 0.12 || x < 34, tone: 0.3, detail: strand });
    p.paint(curve([[29, 24], [27, 4], [34, -5], [50, -8], [64, -4], [68, 5], [67, 21], [48, 19]]), INK.black, { tone: 1.2, detail: weave }).paint(limb(28, 24, 2.6, 68, 21, 2.6), team, { tone: 1 }).paint(ellipse(56, 13, 3.4, 4.4), INK.bronze, { tone: 1.3 });
    p.paint(limb(64, 23, 1.2, 62, 48, 1.2), team, { tone: 0.8 });
    return;
  }
  p.paint(curve([[30, 24], [21, 30], [14, 41], [12, 54], [20, 50], [28, 42], [34, 33]]), team, { tone: 0.2, detail: folds });
  p.paint(curve([[17, 26], [30, 13], [47, -3], [54, -3], [70, 10], [81, 22], [66, 25], [48, 27], [31, 29]]), INK.bamboo, { tone: 0.5, detail: (x, y) => (Math.floor(y + Math.abs(x - 49) * 0.35 + 60) % 5 === 0 ? -1 : 0.2) }).paint(limb(26, 27, 1.8, 73, 24, 1.8), team, { tone: 0.9 });
}
// 귀 덮개가 옆으로 뻗은 투구
function hanwang(p, team, general) {
  const metal = general ? INK.bronze : INK.iron;
  p.paint(curve([[33, 24], [18, 15], [10, 20], [14, 30], [21, 36], [24, 50], [35, 49], [38, 30]]), metal, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) }).paint(curve([[64, 21], [76, 11], [83, 16], [78, 27], [70, 32], [66, 28]]), metal, { tone: 0.5 });
  if (general) p.paint(curve([[46, 7], [40, -4], [48, -10], [57, -4], [53, 6]]), team, { tone: 1.1, detail: strand });
  p.paint(curve([[28, 28], [29, 15], [38, 7], [49, 5], [61, 8], [68, 17], [69, 26], [48, 23]]), metal, { tone: 0.9, detail: (x) => (Math.floor(x) % 10 === 0 ? -1.2 : 0.2) }).paint(limb(27, 27, 2.4, 69, 24, 2.4), team, { tone: 1 }).paint(curve([[56, 11], [61, 18], [56, 25], [50, 18]]), general ? INK.rome : INK.bronze, { tone: 1.2 });
}
export const SUIYE = [[INK.beiqi, beiqi], [INK.chen, chen], [INK.jiangnan, jiangnan], [INK.hanwang, hanwang]];
