import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 압드 알라흐만 1세 편의 쓰개. 우마이야와 아바스는 아부 무슬림 편의 투구를 그대로 쓴다.
// 피흐르는 술 달린 붉은 투구, 예멘은 끝을 길게 늘인 줄무늬 두건, 사라고사는 테를 두른 투구, 바스콘은 납작한 털모자다. 모양과 색은 모두 게임용 각색이다.
const wraps = (x, y) => (Math.floor(y + x * 0.4 + 60) % 6 === 0 ? -1.2 : 0.2);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const wool = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const jewel = (p, x, y, ink) => p.paint(ellipse(x, y, 3.8, 4.2), INK.bronze, { tone: 1.1 }).paint(ellipse(x, y, 2, 2.4), ink, { tone: 1.1 });
const net = (p) => p.paint(curve([[29, 26], [22, 40], [23, 55], [35, 58], [41, 47], [39, 29]]), INK.steel, { tone: -0.1, detail: rings });

function fihr(p, team, general) {
  net(p);
  p.paint(curve([[28, 26], [30, 12], [39, 2], [50, -5], [61, 3], [68, 13], [70, 25], [48, 23]]), general ? INK.bronze : INK.steel, { tone: 0.6, detail: (x) => (Math.floor(x) % 7 === 0 ? -1 : 0.2) });
  p.paint(curve([[25, 30], [25, 20], [38, 15], [58, 14], [70, 19], [71, 27], [56, 26], [40, 31]]), team, { tone: 0.8, detail: wraps });
  if (general) { p.paint(curve([[50, -4], [38, -13], [25, -9], [16, 4], [15, 18], [22, 22], [26, 9], [36, 0]]), team, { tone: 1, detail: wool }); jewel(p, 58, 21, INK.leaf); }
}
function yaman(p, team, general) {
  // 어깨까지 늘어뜨린 줄무늬 두건
  const striped = (x, y) => (Math.floor(x * 0.5 + y * 0.8 + 60) % 7 < 2 ? 1.6 : -0.2);
  p.paint(curve([[31, 20], [20, 30], [14, 46], [15, 60], [27, 59], [36, 46], [39, 30]]), team, { tone: 0.2, detail: striped });
  p.paint(curve([[26, 29], [24, 15], [35, 5], [52, 2], [67, 9], [73, 20], [71, 28], [56, 25], [40, 30]]), team, { tone: 0.6, detail: striped });
  p.paint(curve([[26, 27], [38, 17], [60, 13], [71, 18], [58, 23], [40, 28]]), general ? INK.bronze : INK.leather, { tone: 0.9, detail: wool });
  if (general) { p.paint(curve([[36, 9], [42, -1], [49, -6], [56, -1], [62, 9], [49, 6]]), INK.silver, { tone: 0.7 }); jewel(p, 57, 14, INK.rome); }
}
function ansar(p, team, general) {
  net(p);
  p.paint(curve([[28, 26], [31, 12], [41, 5], [57, 5], [67, 13], [70, 25], [48, 23]]), general ? INK.silver : INK.iron, { tone: 0.6 });
  p.paint(limb(27, 26, 3.4, 71, 24, 3.4), team, { tone: 0.9 }).paint(limb(49, 5, 2.4, 55, 24, 2.2), team, { tone: 0.8 });
  p.paint(ellipse(49, general ? 0 : 3, 3.6, general ? 5 : 3), general ? INK.bronze : team, { tone: 1 });
  if (general) { p.paint(curve([[27, 24], [16, 30], [9, 44], [10, 56], [18, 51], [24, 40], [32, 32]]), team, { tone: 0.3, detail: wraps }); jewel(p, 60, 24, INK.water); }
}
function vascon(p, team, general) {
  p.paint(curve([[31, 24], [24, 36], [23, 50], [32, 55], [39, 46], [40, 28]]), INK.leather, { tone: 0.2, detail: wool });
  p.paint(curve([[20, 23], [22, 13], [36, 5], [56, 4], [73, 10], [79, 20], [66, 24], [40, 26]]), team, { tone: 0.6, detail: wool });
  p.paint(limb(27, 27, 2.6, 70, 25, 2.6), INK.leather, { tone: 0.8 });
  if (general) { p.paint(curve([[30, 9], [21, -4], [14, -13], [28, -9], [40, 3]]), INK.cream, { tone: 0.8 }).paint(curve([[34, 7], [31, -9], [29, -19], [40, -9], [45, 4]]), INK.cream, { tone: 1.1 }); jewel(p, 60, 15, INK.rome); }
}
export const DAKHIL = [[INK.fihr, fihr], [INK.yaman, yaman], [INK.ansar, ansar], [INK.vascon, vascon]];
