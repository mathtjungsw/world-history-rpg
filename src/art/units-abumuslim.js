import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 아부 무슬림 편의 투구. 아바스 사람은 검은 터번을 두른 쇠투구, 나스르의 사람은 흰 천을 드리운 투구, 소그드 사람은 구슬 띠를 두른 고깔모, 시리아군은 붉은 구릿빛 술과 쇠그물을 단 투구를 쓴다.
// 검은 옷은 타바리의 역사에 나온다. 투구의 모양은 게임용 각색이다.
const ribs = (x) => (Math.floor(x) % 6 === 0 ? -1.1 : 0.2);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const wraps = (x, y) => (Math.floor(y + x * 0.4 + 60) % 6 === 0 ? -1.2 : 0.2);
const net = (p) => p.paint(curve([[29, 26], [22, 40], [23, 54], [35, 57], [42, 48], [39, 30]]), INK.steel, { tone: -0.2, detail: rings });

function abbasid(p, team, general) {
  if (general) p.paint(curve([[30, 22], [16, 25], [5, 36], [1, 52], [10, 46], [20, 38], [32, 33]]), team, { tone: 0.9, detail: wraps });
  net(p);
  p.paint(curve([[30, 20], [35, 7], [44, -1], [49, -9], [54, -1], [63, 7], [66, 19], [48, 16]]), general ? INK.silver : INK.iron, { tone: 0.6, detail: ribs });
  p.paint(curve([[25, 30], [25, 18], [36, 11], [58, 10], [70, 17], [71, 27], [56, 27], [40, 31]]), team, { tone: 1, detail: wraps });
  if (general) p.paint(ellipse(58, 19, 3.6, 4), INK.silver, { tone: 1.3 });
}
function umayyad(p, team, general) {
  p.paint(curve([[31, 22], [22, 32], [18, 48], [22, 58], [34, 55], [40, 42], [40, 28]]), INK.snow, { tone: 0.4, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0.2) });
  p.paint(curve([[27, 27], [30, 12], [40, 1], [49, -7], [58, 1], [67, 11], [70, 25], [48, 25]]), general ? INK.bronze : INK.steel, { tone: 0.6, detail: ribs });
  p.paint(limb(26, 27, 3.2, 71, 25, 3.2), team, { tone: 1 });
  if (general) p.paint(limb(49, -6, 1.6, 49, -13, 1.2), INK.bronze, { tone: 1 }).paint(curve([[49, -13], [38, -17], [28, -11], [24, -2], [34, -6], [46, -7]]), INK.snow, { tone: 0.9 });
}
function sogd(p, team, general) {
  p.paint(curve([[31, 25], [23, 36], [24, 48], [34, 52], [41, 44], [40, 28]]), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(x * 0.6 + y) % 5 === 0 ? -1 : 0.3) });
  p.paint(curve([[27, 27], [30, 11], [40, -3], [53, -12], [61, -8], [58, 1], [66, 10], [70, 25], [48, 24]]), team, { tone: 0.7, detail: (x, y) => (Math.hypot((x % 11) - 5.5, ((y + 40) % 11) - 5.5) < 1.7 ? 1.5 : 0) });
  p.paint(limb(27, 27, 2.6, 70, 25, 2.6), general ? INK.bronze : INK.leather, { tone: 0.9 });
  if (general) for (let k = 0; k < 7; k += 1) p.paint(ellipse(31 + k * 6, 26.6 - k * 0.3, 1.7, 1.7), INK.snow, { tone: 1.2 });
}
function syria(p, team, general) {
  net(p);
  if (general) p.paint(curve([[48, -9], [35, -15], [20, -11], [10, 3], [9, 22], [17, 30], [20, 14], [29, 3], [45, -1]]), team, { tone: 0.9, detail: (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3) });
  p.paint(curve([[27, 27], [29, 11], [38, 1], [50, -5], [62, 2], [69, 13], [70, 25], [48, 25]]), general ? INK.bronze : INK.steel, { tone: 0.5, detail: ribs }).paint(limb(50, -4, 2.4, 57, 24, 2), team, { tone: 1 });
  p.paint(limb(26, 27, 3.2, 71, 25, 3.2), team, { tone: 1 }).paint(limb(63, 26, 1.8, 64, 38, 1.6), general ? INK.bronze : INK.steel, { tone: 0.9 });
}
export const MUSAWWIDA = [[INK.abbasid, abbasid], [INK.umayyad, umayyad], [INK.sogd, sogd], [INK.syria, syria]];
