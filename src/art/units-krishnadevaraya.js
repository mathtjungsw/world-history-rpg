import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 크리슈나데바라야 편의 쓰개. 비자야나가르 사람은 함피의 돋을새김에 새겨진 높고 끝이 둥근 천 모자를, 우마투르 사람은 옆으로 매듭을 묶은 수건을,
// 가자파티 사람은 흰 띠를 두른 넓은 터번을, 비자푸르 사람은 깃을 드리운 뾰족한 투구를, 포르투갈 사람은 챙이 솟은 쇠모자를 쓴다. 진영의 구별은 게임용 각색이다.
const wraps = (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2);
const roses = (x, y) => (Math.hypot((((x + (Math.floor((y + 60) / 7) % 2) * 5) % 10) + 10) % 10 - 5, ((y + 70) % 7) - 3.5) < 1.6 ? 1.7 : 0);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const locks = (p) => p.paint(curve([[29, 26], [23, 36], [24, 50], [33, 54], [38, 45], [38, 28]]), INK.hair, { tone: 0.3, detail: (x, y) => (Math.floor(y + x * 0.3) % 5 === 0 ? -1 : 0.2) });
const earring = (p) => p.paint(ellipse(34, 45, 3, 4.2), INK.bronze, { tone: 1.1 }).paint(ellipse(34, 45, 1.1, 1.8), INK.rome, { tone: 0.6 });

function vijaya(p, team, general) {
  locks(p);
  p.paint(curve([[27, 28], [27, 13], [33, general ? 4 : 7], [42, general ? -1 : 4], [53, general ? -1 : 4], [62, general ? 4 : 7], [68, 13], [70, 26], [48, 24]]), general ? team : INK.cream, { tone: 0.7, detail: general ? roses : wraps });
  p.paint(curve([[25, 30], [25, 22], [38, 18], [58, 17], [71, 21], [71, 27], [56, 25], [40, 28]]), general ? INK.snow : team, { tone: 0.9, detail: wraps });
  if (general) p.paint(ellipse(56, 21, 3.6, 4.2), INK.bronze, { tone: 1.2 }).paint(ellipse(56, 21, 1.8, 2.4), INK.rome, { tone: 1.1 });
  earring(p);
}
function ummattur(p, team, general) {
  locks(p);
  p.paint(curve([[24, 28], [14, 25], [5, 32], [2, 45], [10, 41], [18, 36], [29, 33]]), team, { tone: 0.3, detail: wraps });
  p.paint(curve([[25, 29], [25, 15], [36, 6], [54, 6], [67, 14], [71, 26], [52, 23], [38, 28]]), team, { tone: 0.7, detail: wraps });
  p.paint(ellipse(26, 20, 7, 6.4), general ? INK.bronze : INK.cream, { tone: 0.8, detail: wraps });
  if (general) p.paint(curve([[50, 15], [47, 7], [52, 0], [59, 6], [58, 15]]), INK.bronze, { tone: 1 }).paint(ellipse(53.4, 8, 2.2, 3), INK.leaf, { tone: 1.1 }).paint(limb(28, 27, 2, 70, 25, 2), INK.bronze, { tone: 0.9 });
  earring(p);
}
function gajapati(p, team, general) {
  locks(p);
  p.paint(curve([[22, 29], [18, 20], [30, 11], [50, 9], [69, 12], [77, 20], [72, 28], [52, 25], [36, 29]]), team, { tone: 0.6, detail: wraps });
  p.paint(curve([[24, 27], [36, 17], [58, 12], [71, 14], [56, 20], [38, 27]]), INK.snow, { tone: 0.9, edge: false, detail: wraps });
  if (general) { for (const [x, turn] of [[43, -20], [51, 0], [59, 20]]) p.paint(ellipse(x + turn * 0.2, 7.4, 2.8, 6.6, turn), INK.leaf, { tone: 0.8 }).paint(ellipse(x + turn * 0.28, 4.4, 1.5, 2.2), INK.night, { tone: 0.7 }); p.paint(ellipse(51, 15, 4.4, 4.8), INK.bronze, { tone: 1.2 }).paint(ellipse(51, 15, 2.2, 2.8), INK.rome, { tone: 1.1 }); } else p.paint(ellipse(66, 10, 6, 5.4), INK.snow, { tone: 0.8, detail: wraps });
  earring(p);
}
function bijapur(p, team, general) {
  p.paint(curve([[29, 26], [22, 40], [23, 55], [35, 58], [42, 48], [39, 30]]), INK.steel, { tone: -0.2, detail: rings });
  if (general) p.paint(curve([[36, 8], [22, 2], [10, 7], [5, 22], [12, 34], [18, 20], [28, 13], [38, 14]]), INK.snow, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3) });
  p.paint(curve([[27, 26], [30, 13], [40, 7], [49, 0], [58, 7], [67, 13], [70, 24], [48, 21]]), general ? INK.bronze : INK.steel, { tone: 0.6, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.1 : 0.2) });
  p.paint(curve([[24, 31], [25, 20], [38, 17], [58, 16], [71, 19], [72, 27], [56, 26], [40, 30]]), team, { tone: 0.9, detail: wraps });
  if (general) p.paint(ellipse(58, 21, 3.4, 4), INK.snow, { tone: 1.2 }).paint(ellipse(58, 21, 1.6, 2), INK.rome, { tone: 1.1 });
}
function portugal(p, team, general) {
  p.paint(curve([[29, 26], [26, 38], [29, 48], [36, 46], [38, 30]]), INK.leather, { tone: 0.4 });
  p.paint(curve([[42, 9], [30, 1], [16, 4], [10, 16], [16, 23], [24, 14], [38, 14]]), general ? INK.rome : team, { tone: 0.8, detail: (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.3) });
  p.paint(curve([[28, 24], [31, 11], [42, 4], [56, 4], [65, 12], [67, 23], [48, 21]]), INK.steel, { tone: 0.6 }).paint(curve([[34, 13], [40, 4], [50, 1], [59, 5], [62, 12], [50, 8]]), INK.steel, { tone: 1.1 });
  p.paint(curve([[16, 22], [30, 25], [48, 23], [66, 22], [82, 13], [76, 25], [60, 31], [40, 32], [24, 30]]), INK.steel, { tone: 1 }).paint(limb(28, 25, 1.4, 66, 22.6, 1.4), INK.bronze, { tone: 1.1 });
}
export const KARNATA = [[INK.vijaya, vijaya], [INK.ummattur, ummattur], [INK.gajapati, gajapati]];
export const DAKHNI = [[INK.bijapur, bijapur], [INK.portugal, portugal]];
