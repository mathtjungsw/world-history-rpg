import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 수필룰리우마 1세 편의 쓰개. 몸과 방패, 전차는 투트모세 편의 청동기 부대(units-nile.js)를 함께 쓴다.
// 히타이트의 볏 달린 투구와 뺨 가리개는 하투사 ‘왕의 문’의 돋을새김을 따랐다. 카스카의 털모자, 하야사의 고깔, 아르자와의 깃 달린 띠, 이수와의 감은 천은 게임용 각색이다.
const plume = (x, y) => (Math.floor(x * 0.7 + y * 0.6) % 4 === 0 ? -1.1 : 0.3);
const wool = (x, y) => (Math.floor(x * 1.3 + 40) % 5 + Math.floor(y * 0.9 + 40) % 4 < 2 ? -1 : 0.3);
const wraps = (x, y) => (Math.floor(y + x * 0.4 + 60) % 6 === 0 ? -1.2 : 0.2);
const straw = (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.1);
const nape = (p, ink = INK.hair) => p.paint(curve([[29, 24], [20, 36], [19, 55], [31, 59], [39, 48], [38, 30]]), ink, { tone: 0.4, detail: straw });
const ring = (p) => p.paint(ellipse(35, 44, 3.2, 3.6), INK.bronze, { tone: 1.2 }).paint(ellipse(35, 44, 1.3, 1.5), INK.hair, { tone: 0 });

function hatti(p, team, general) {
  nape(p);
  // 뒤로 길게 늘어뜨린 볏
  p.paint(curve([[50, -2], [38, -11], [23, -8], [12, 6], [8, 26], [10, 46], [16, 44], [18, 24], [28, 8], [44, 6]]), general ? INK.snow : team, { tone: 0.6, detail: plume });
  p.paint(shape([[27, 27], [31, 14], [43, 1], [50, -6], [57, 2], [66, 14], [69, 26], [48, 23]], { round: 0.7 }), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(x) % 10 === 0 ? -0.9 : 0.1) });
  p.paint(curve([[28, 26], [27, 40], [34, 50], [42, 46], [38, 36], [40, 27]]), INK.bronze, { tone: 0 });
  p.paint(limb(27, 27, 2.8, 69, 25, 2.8), team, { tone: 0.8 });
  if (general) p.paint(ellipse(57, 13, 4, 4), INK.rome, { tone: 0.9 }).paint(ellipse(57, 13, 1.8, 1.8), INK.bronze, { tone: 1.3 });
  ring(p);
}
function kaska(p, team, general) {
  nape(p, INK.horse);
  p.paint(curve([[45, 44], [55, 47], [66, 42], [65, 54], [57, 64], [47, 56]]), INK.horse, { tone: 0.3, detail: straw });
  p.paint(curve([[23, 31], [22, 14], [35, 3], [55, 2], [69, 11], [73, 27], [55, 23], [38, 27]]), general ? INK.ginger : INK.hide, { tone: 0.4, detail: wool });
  p.paint(limb(24, 28, 3.6, 72, 25, 3.6), team, { tone: 0.6, detail: wool });
  if (general) for (const s of [-1, 1]) p.paint(curve([[48 + s * 15, 10], [48 + s * 23, 2], [48 + s * 23, -10], [48 + s * 27, -2], [48 + s * 25, 10], [48 + s * 18, 16]]), INK.cream, { tone: 0.8 });
}
function hayasa(p, team, general) {
  nape(p);
  p.paint(curve([[45, 45], [55, 47], [65, 42], [64, 52], [55, 60], [47, 54]]), INK.hair, { tone: 0.3, detail: straw });
  p.paint(shape([[25, 28], [31, 12], [38, -4], [32, -12], [44, -9], [57, 6], [69, 26], [48, 22]], { round: 0.8 }), team, { tone: 0.6, detail: wraps });
  p.paint(limb(25, 28, 4, 70, 25, 4), INK.snow, { tone: 0.3, detail: wool });
  if (general) { p.paint(ellipse(32, -11, 4, 4), INK.bronze, { tone: 1.2 }); for (const x of [38, 48, 58]) p.paint(ellipse(x, 18, 2.2, 2.6), INK.bronze, { tone: 1.1 }); }
}
function arzawa(p, team, general) {
  nape(p);
  // 띠에 꽂아 세운 깃
  for (let k = 0; k < 7; k += 1) p.paint(ellipse(31 + k * 6, 9 - Math.sin((k + 0.5) * 0.45) * 5, 3, general ? 13 : 9, (k - 3) * 7), k % 2 ? team : general ? INK.snow : INK.cream, { tone: 0.6, detail: plume });
  p.paint(curve([[26, 30], [27, 18], [38, 13], [56, 12], [67, 17], [69, 26], [54, 25], [38, 29]]), INK.leather, { tone: 0.5 });
  p.paint(limb(26, 27, 3.2, 69, 24, 3.2), general ? INK.bronze : team, { tone: 0.9 }).paint(limb(27, 18, 2, 67, 15, 2), team, { tone: 0.8 });
  ring(p);
}
function isuwa(p, team, general) {
  p.paint(curve([[30, 22], [19, 32], [15, 48], [20, 60], [28, 54], [30, 40], [37, 30]]), team, { tone: 0.2, detail: wraps });
  p.paint(curve([[24, 30], [23, 16], [36, 7], [56, 6], [69, 14], [72, 27], [55, 24], [38, 29]]), team, { tone: 0.6, detail: wraps });
  p.paint(limb(25, 26, 2.6, 71, 22, 2.6), INK.rome, { tone: 0.7 });
  if (general) p.paint(shape([[40, 9], [47, -6], [54, 8]], { round: 0.5 }), INK.bronze, { tone: 0.9 }).paint(ellipse(56, 17, 3.6, 4), INK.bronze, { tone: 1.2 });
}
export const ANATOLIA = [[INK.hatti, hatti], [INK.kaska, kaska], [INK.hayasa, hayasa], [INK.arzawa, arzawa], [INK.isuwa, isuwa]];
