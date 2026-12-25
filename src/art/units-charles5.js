import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 카를 5세 편의 쓰개. 황제군 병사는 챙이 솟은 쇠모자를, 신교 동맹의 병사는 칼자국을 낸 넓은 모자를, 프랑스 병사는 볏 선 투구를, 클레베 병사는 챙 넓은 쇠모자를,
// 바르바로사의 사람들은 붉은 속모자에 감은 터번을, 알제의 군사는 두건 달린 외투를 쓴다. 진영의 구별은 게임용 각색이다.
const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3);
const slits = (x, y) => (Math.floor(x + y * 0.4 + 60) % 9 < 2 ? 2 : 0);
const wraps = (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2);
const ridge = (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.2);

const locks = (p, ink) => p.paint(curve([[29, 26], [25, 38], [28, 49], [36, 47], [38, 30]]), ink, { tone: 0.4 });
// 뒤로 눕는 타조 깃
const feather = (p, ink, dx = 0, dy = 0) => p.paint(curve([[44, 8], [32, -1], [16, 1], [6, 13], [10, 25], [18, 15], [36, 14]].map(([x, y]) => [x + dx, y + dy + 2])), ink, { tone: 0.8, detail: plume });
// 이마 위로 챙이 솟고 볼가리개가 달린 장수의 투구
export function burgonet(p, metal, trim) {
  p.paint(curve([[29, 25], [25, 38], [29, 52], [39, 54], [42, 42], [40, 28]]), metal, { tone: 0.1 }).paint(ellipse(34, 38, 2.2, 2.2), trim, { tone: 1.2 });
  p.paint(curve([[27, 28], [28, 15], [38, 6], [54, 5], [66, 14], [69, 25], [48, 23]]), metal, { tone: 0.7, detail: ridge });
  p.paint(curve([[33, 14], [40, 4], [51, 1], [61, 4], [65, 13], [52, 8]]), metal, { tone: 1.3 });
  p.paint(curve([[52, 21], [66, 18], [78, 22], [76, 27], [62, 27]]), metal, { tone: 1.2 }).paint(limb(28, 26, 1.7, 68, 24, 1.7), trim, { tone: 1 });
}
function kaiser(p, team, general) {
  if (general) { feather(p, INK.snow, -1, 5); feather(p, team); burgonet(p, INK.steel, INK.bronze); return; }
  locks(p, INK.leather);
  p.paint(curve([[42, 10], [30, 2], [17, 5], [11, 17], [17, 24], [25, 15], [38, 15]]), team, { tone: 0.8, detail: plume });
  p.paint(curve([[28, 24], [31, 11], [42, 4], [56, 4], [65, 12], [67, 23], [48, 21]]), INK.steel, { tone: 0.6 }).paint(curve([[34, 13], [40, 4], [50, 1], [59, 5], [62, 12], [50, 8]]), INK.steel, { tone: 1.1 });
  p.paint(curve([[16, 22], [30, 25], [48, 23], [66, 22], [82, 13], [76, 25], [60, 31], [40, 32], [24, 30]]), INK.steel, { tone: 1 }).paint(limb(28, 25, 1.6, 66, 22.6, 1.6), team, { tone: 1 });
}
function schmalk(p, team, general) {
  if (general) { feather(p, INK.black, -1, 5); feather(p, team); burgonet(p, INK.iron, INK.yellow); return; }
  locks(p, INK.ginger);
  feather(p, INK.snow, 0, 3);
  p.paint(curve([[18, 24], [20, 13], [34, 5], [56, 4], [72, 11], [77, 21], [64, 26], [48, 24], [32, 27]]), team, { tone: 0.5, detail: slits });
  p.paint(limb(27, 25, 1.8, 68, 22, 1.8), INK.black, { tone: 0.9 });
}
function lily(p, team, general) {
  if (general) { feather(p, INK.snow); p.paint(curve([[30, 14], [18, 8], [10, 16], [9, 27], [18, 21], [32, 19]]), team, { tone: 1, detail: plume }); burgonet(p, INK.silver, INK.bronze); return; }
  locks(p, INK.hair);
  p.paint(curve([[27, 27], [29, 13], [40, 5], [56, 5], [66, 13], [69, 25], [48, 23]]), INK.iron, { tone: 0.6, detail: ridge }).paint(curve([[34, 13], [41, 3], [51, 0], [61, 4], [64, 13], [51, 8]]), team, { tone: 0.9, detail: plume });
  p.paint(curve([[24, 29], [40, 25], [60, 22], [76, 23], [72, 28], [50, 29], [34, 33]]), INK.iron, { tone: 1.1 }).paint(limb(28, 26, 1.8, 68, 23, 1.8), team, { tone: 0.9 });
}
function cleves(p, team, general) {
  if (general) { feather(p, team, 0, 1); burgonet(p, INK.steel, INK.silver); return; }
  locks(p, INK.leather);
  p.paint(curve([[29, 23], [32, 9], [47, 3], [61, 8], [66, 22], [48, 19]]), INK.iron, { tone: 0.7 });
  p.paint(ellipse(48, 24, 27, 5.4, -3), INK.iron, { tone: 0.5 }).paint(limb(30, 20, 2.4, 65, 18.4, 2.4), team, { tone: 1 }).paint(curve([[34, 19], [28, 8], [30, 0], [37, 7], [39, 17]]), team, { tone: 1, detail: plume });
}
function corsair(p, team, general) {
  locks(p, INK.hair);
  p.paint(ellipse(48, 9, 13, 9), INK.rome, { tone: 0.6 });
  if (general) p.paint(curve([[54, 14], [53, 6], [58, 1], [66, 2], [63, 7], [60, 14]]), INK.snow, { tone: 0.9, detail: plume });
  p.paint(curve([[22, 29], [18, 20], [30, 11], [50, 9], [69, 12], [77, 20], [72, 28], [52, 25], [36, 29]]), general ? INK.snow : INK.cream, { tone: 0.6, detail: wraps });
  p.paint(curve([[24, 27], [36, 17], [58, 12], [71, 14], [56, 20], [38, 27]]), team, { tone: 0.9, edge: false, detail: wraps });
  if (general) p.paint(ellipse(57, 17, 3.8, 4.2), INK.bronze, { tone: 1.2 }).paint(ellipse(57, 17, 1.8, 2.2), INK.leaf, { tone: 1.2 });
}
function algiers(p, team, general) {
  // 얼굴을 두르고 등으로 늘어지는 두건
  p.paint(curve([[30, 22], [20, 34], [18, 54], [28, 63], [46, 60], [42, 50], [38, 40], [40, 28]]), team, { tone: 0, detail: wraps });
  if (general) {
    p.paint(curve([[29, 23], [35, 11], [49, 2], [62, 10], [68, 22], [48, 19]]), INK.steel, { tone: 0.8, detail: ridge }).paint(limb(49, 4, 1.8, 49, 1.6, 1.4), INK.bronze, { tone: 1.2 });
    p.paint(curve([[24, 30], [24, 20], [38, 16], [58, 15], [71, 18], [72, 27], [56, 25], [40, 29]]), INK.snow, { tone: 0.8, detail: wraps }).paint(ellipse(58, 20, 3.2, 3.6), INK.rome, { tone: 1.2 });
    return;
  }
  p.paint(curve([[25, 30], [26, 14], [38, 6], [46, 1.4], [54, 6], [68, 14], [71, 27], [56, 23], [40, 27]]), team, { tone: 0.6, detail: wraps }).paint(limb(27, 26, 2, 69, 22, 2), INK.leather, { tone: 0.6, detail: ridge });
}
export const KAISERZEIT = [[INK.kaiser, kaiser], [INK.corsair, corsair], [INK.algiers, algiers], [INK.cleves, cleves], [INK.lily, lily], [INK.schmalk, schmalk]];
