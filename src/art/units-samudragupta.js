import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 사무드라굽타 편의 쓰개. 몸과 방패, 코끼리는 찬드라굽타 편의 부대(units-india.js)를 함께 쓴다.
// 굽타 군사의 꼭 맞는 모자와 구슬 띠는 금화의 왕을, 나가 사람의 뱀 머리 띠는 마투라의 조각을 떠올렸다. 다른 진영은 그림 자료가 없어 게임용으로 나누었다.
const wraps = (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2);
const strand = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const locks = (p) => p.paint(curve([[29, 26], [23, 36], [24, 50], [33, 54], [38, 45], [38, 28]]), INK.hair, { tone: 0.3, detail: strand });
const earring = (p, ink = INK.bronze) => p.paint(ellipse(34, 45, 3, 4.2), ink, { tone: 1.1 }).paint(ellipse(34, 45, 1.1, 1.8), INK.rome, { tone: 0.6 });
const hairCap = (p) => p.paint(curve([[25, 30], [26, 15], [37, 7], [55, 7], [66, 14], [69, 27], [52, 23], [38, 28]]), INK.hair, { tone: 0.5, detail: strand });
const band = (p, ink, tone = 0.9) => p.paint(limb(26, 27, 2.6, 69, 25, 2.6), ink, { tone });
const points = (p, ink, gem) => { for (const [x, y] of [[32, 6], [63, 5], [47, -3]]) p.paint(shape([[x, y], [x + 7, 23], [x - 7, 23]], { round: 0.4 }), ink, { tone: 0.8 }).paint(ellipse(x, y + 13, 1.9, 2.4), gem, { tone: 1.1 }); };

function gupta(p, team, general) {
  locks(p);
  p.paint(curve([[25, 30], [24, 17], [34, 6], [48, 2], [62, 5], [71, 15], [71, 27], [52, 23], [38, 27]]), general ? team : INK.snow, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 === 0 ? -0.9 : 0.2) });
  p.paint(limb(49, 3, 1.8, 51, 22, 1.8), general ? INK.bronze : team, { tone: 0.9 });
  band(p, general ? INK.bronze : team);
  for (let k = 0; k < 7; k += 1) p.paint(ellipse(29 + k * 6.4, 26.8 - k * 0.3, 1.9, 1.9), INK.snow, { tone: 1.2 });
  if (general) p.paint(shape([[49, -8], [55, 1], [57, 9], [50, 14], [43, 9], [44, 1]], { round: 0.5 }), INK.bronze, { tone: 1.1 }).paint(ellipse(50, 5, 2.4, 3.2), INK.rome, { tone: 1.1 });
  earring(p);
}
function naga(p, team, general) {
  locks(p); hairCap(p);
  p.paint(curve([[25, 28], [26, 18], [38, 12], [56, 11], [68, 17], [70, 26], [52, 22], [38, 26]]), team, { tone: 0.6, detail: wraps });
  p.paint(curve([[47, 25], [44, 16], [42, 7], [46, 0], [52, -2], [58, 1], [61, 8], [58, 16], [55, 24]]), general ? INK.bronze : INK.cream, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.1 : 0.3) });
  p.dot(INK.black, 0, 48, 6, 2, 2.6).dot(INK.black, 0, 55, 6, 2, 2.6);
  if (general) for (const x of [36, 67]) p.paint(ellipse(x, 9, 4, 8, x < 50 ? -18 : 18), INK.bronze, { tone: 0.6 });
  earring(p);
}
function kosala(p, team, general) {
  locks(p); hairCap(p); band(p, team);
  p.paint(ellipse(30, 14, 8.6, 8), INK.hair, { tone: 0.7, detail: strand }).paint(limb(33, 21, 2, 38, 13, 2), team, { tone: 0.9 });
  if (general) points(p, INK.bronze, INK.leaf); else p.paint(limb(40, 12, 1.4, 34, -5, 1), INK.bamboo, { tone: 0.9 }).paint(ellipse(33, -4, 3, 6, -14), INK.cream, { tone: 0.8, detail: strand });
  earring(p);
}
function atavi(p, team, general) {
  locks(p); hairCap(p);
  const set = general ? [[30, -40], [38, -22], [47, -3], [56, 14], [64, 30]] : [[42, -14], [54, 10]];
  set.forEach(([x, t], k) => p.paint(ellipse(x, 5 + Math.abs(t) * 0.1, 3.4, 11, t), k % 2 ? INK.rome : INK.leaf, { tone: 0.8, detail: strand }));
  p.paint(limb(26, 27, 3, 69, 25, 3), INK.leather, { tone: 0.8, detail: wraps }).paint(ellipse(50, 26, 3, 2.6), team, { tone: 1.2 });
  earring(p, INK.cream);
}
function kalinga(p, team, general) {
  locks(p);
  if (general) { p.paint(curve([[25, 28], [26, 16], [48, 9], [69, 16], [70, 26], [52, 22], [38, 27]]), team, { tone: 0.5, detail: wraps }); points(p, INK.bronze, INK.water); band(p, INK.bronze); }
  else p.paint(curve([[14, 31], [27, 21], [41, 6], [48, 1], [55, 5], [68, 19], [82, 28], [66, 28], [48, 26], [30, 30]]), INK.bamboo, { tone: 0.6, detail: (x, y) => (Math.floor(Math.atan2(y - 1, x - 48) * 13) % 2 ? -1 : 0.4) }).paint(limb(35, 14, 1.8, 60, 12, 1.8), team, { tone: 0.9 });
  earring(p);
}
function vengi(p, team, general) {
  locks(p); hairCap(p); band(p, team);
  p.paint(ellipse(51, 12, general ? 13 : 8, general ? 13 : 8), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(Math.atan2(y - 12, x - 51) * 5 + 30) % 2 ? -1 : 0.5) }).paint(ellipse(51, 12, general ? 6.4 : 4, general ? 6.4 : 4), general ? INK.yellow : team, { tone: 1.2 });
  earring(p);
}
function pallava(p, team, general) {
  locks(p);
  p.paint(curve([[24, 29], [22, 17], [32, 8], [52, 6], [67, 12], [72, 24], [52, 23], [38, 28]]), team, { tone: 0.6, detail: wraps }).paint(curve([[25, 25], [38, 13], [60, 9], [71, 15], [56, 18], [38, 25]]), INK.yellow, { tone: 0.8, edge: false, detail: wraps });
  if (general) points(p, INK.bronze, INK.snow); else p.paint(ellipse(28, 11, 5.6, 5), team, { tone: 0.9 });
  earring(p);
}
function pushkara(p, team, general) {
  locks(p); hairCap(p);
  p.paint(curve([[25, 29], [25, 20], [47, 15], [70, 18], [70, 26], [52, 22], [38, 27]]), team, { tone: 0.7, detail: wraps }).paint(ellipse(48, 1, 9, 7.6), INK.hair, { tone: 0.7, detail: strand }).paint(limb(41, 7, 2, 55, 7, 2), INK.snow, { tone: 1 });
  if (general) { band(p, INK.bronze); p.paint(ellipse(49, 20, 4, 4.6), INK.bronze, { tone: 1.2 }).paint(ellipse(49, 20, 2, 2.6), team, { tone: 1.2 }); }
  earring(p);
}
export const GUPTA = [[INK.gupta, gupta], [INK.naga, naga], [INK.kosala, kosala], [INK.atavi, atavi], [INK.kalinga, kalinga], [INK.vengi, vengi], [INK.pallava, pallava], [INK.pushkara, pushkara]];
