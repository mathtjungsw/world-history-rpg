import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 라젠드라 1세 편의 쓰개. 촐라 사람은 탄자부르 사원의 조각처럼 높이 틀어 묶은 머리에 띠를 두르고, 서찰루키아 사람은 낮고 둥근 관을,
// 툴루바 사람은 조개를 단 수건을, 판디야 사람은 옆으로 튼 머리에 진주 줄을, 케랄라 사람은 앞으로 묶은 머리에 야자 잎을, 오타 사람은 넓게 감은 흰 테 수건을 쓴다.
// 자세한 군복은 전하지 않아 진영의 구별은 게임용 각색이다.
const wraps = (x, y) => (Math.floor(y + x * 0.42 + 60) % 6 === 0 ? -1.3 : 0.2);
const strand = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const locks = (p) => p.paint(curve([[29, 26], [23, 36], [24, 50], [33, 54], [38, 45], [38, 28]]), INK.hair, { tone: 0.3, detail: (x, y) => (Math.floor(y + x * 0.3) % 5 === 0 ? -1 : 0.2) });
const earring = (p, ink = INK.bronze) => p.paint(ellipse(34, 45, 3, 4.2), ink, { tone: 1.1 }).paint(ellipse(34, 45, 1.1, 1.8), INK.rome, { tone: 0.6 });
const hairCap = (p) => p.paint(curve([[25, 30], [26, 15], [37, 7], [55, 7], [66, 14], [69, 27], [52, 23], [38, 28]]), INK.hair, { tone: 0.5, detail: strand });
const band = (p, ink, tone = 0.9) => p.paint(limb(26, 27, 2.6, 69, 25, 2.6), ink, { tone });

function chola(p, team, general) {
  locks(p);
  hairCap(p);
  if (general) {
    // 층층이 좁아지는 금관
    for (const [y, w] of [[13, 17], [6, 13.6], [0, 10], [-5, 6.4]]) p.paint(ellipse(48, y, w, 5), INK.bronze, { tone: 0.7 + (13 - y) * 0.03, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.3) });
    p.paint(ellipse(48, -9, 2.6, 3), team, { tone: 1 }).paint(ellipse(55, 17, 3.4, 4), team, { tone: 1.1 });
    band(p, INK.bronze, 1.2);
  } else {
    p.paint(ellipse(44, 3, 9, 7.6), INK.hair, { tone: 0.8, detail: strand }).paint(limb(36, 9, 2.6, 54, 8, 2.6), team, { tone: 0.9 });
    p.paint(curve([[36, 9], [26, 8], [20, 14], [22, 19], [30, 14]]), team, { tone: 0.6, detail: wraps });
    band(p, team);
  }
  earring(p);
}
function kalyani(p, team, general) {
  locks(p);
  p.paint(curve([[24, 28], [24, 15], [34, 6], [48, 3], [61, 5], [70, 13], [72, 26], [52, 23], [38, 28]]), general ? INK.bronze : team, { tone: 0.6, detail: (x, y) => (Math.hypot(((x + 40) % 9) - 4.5, ((y + 41) % 8) - 4) < 1.7 ? 1.5 : 0) });
  p.paint(limb(24, 26, 3, 72, 24, 3), general ? team : INK.cream, { tone: 0.9 });
  p.paint(ellipse(48, 2, 5, 4), general ? team : INK.cream, { tone: 0.9 });
  if (general) for (const x of [32, 48, 63]) p.paint(shape([[x - 5, 15], [x, 1], [x + 5, 14]], { round: 0.5 }), INK.bronze, { tone: 1.2 }).paint(ellipse(x, 12, 1.8, 2.2), team, { tone: 0.8 });
  earring(p);
}
function alupa(p, team, general) {
  locks(p);
  p.paint(curve([[23, 29], [22, 17], [34, 9], [54, 8], [68, 15], [72, 26], [52, 24], [37, 29]]), team, { tone: 0.6, detail: wraps });
  p.paint(curve([[27, 22], [15, 20], [8, 27], [12, 37], [20, 31], [30, 30]]), team, { tone: 0.2, detail: wraps });
  for (const x of [33, 41, 49, 57, 65]) p.paint(ellipse(x, 24 - (x - 33) * 0.05, 2.3, 2.7), INK.snow, { tone: 1 }).line(INK.leather, 1, x, 22.4, x, 25, 0.8);
  if (general) p.paint(curve([[43, 11], [39, 2], [46, -5], [54, -4], [58, 4], [53, 11]]), INK.snow, { tone: 0.9, detail: (x, y) => (Math.floor(Math.hypot(x - 48, y - 4)) % 3 === 0 ? -1 : 0.3) });
  earring(p, INK.snow);
}
function pandya(p, team, general) {
  locks(p);
  hairCap(p);
  p.paint(ellipse(27, 10, 9.4, 8.4), INK.hair, { tone: 0.8, detail: strand }).paint(limb(32, 17, 2.4, 37, 8, 2.4), team, { tone: 1 });
  band(p, team);
  for (const x of [32, 39, 46, 53, 60, 67]) p.paint(ellipse(x, 21, 2, 2.1), INK.snow, { tone: 1.2 });
  // 마주 보는 두 물고기
  if (general) for (const side of [-1, 1]) p.paint(curve([[52 + side * 1.5, 16], [52 + side * 4, 6], [52 + side * 2, -4], [52 + side * 8, -7], [52 + side * 9, 5], [52 + side * 6, 15]]), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1.1 : 0.3) });
  earring(p, INK.snow);
}
function chera(p, team, general) {
  locks(p);
  hairCap(p);
  p.paint(ellipse(61, 8, 9, 8), INK.hair, { tone: 0.8, detail: strand }).paint(limb(53, 13, 2.2, 65, 16, 2.2), general ? INK.bronze : INK.cream, { tone: 1 });
  for (const [x, turn] of general ? [[34, -26], [43, -8], [52, 10]] : [[38, -14]]) p.paint(ellipse(x, 3, 3, 11, turn), INK.leaf, { tone: 0.6, detail: (a, b) => (Math.floor(a + b) % 4 === 0 ? -1 : 0.4) });
  band(p, team);
  if (general) p.paint(ellipse(48, 25, 3.6, 3.6), INK.bronze, { tone: 1.2 });
  earring(p);
}
function odra(p, team, general) {
  locks(p);
  p.paint(curve([[20, 30], [16, 20], [28, 10], [50, 7], [71, 11], [79, 20], [73, 28], [52, 25], [36, 30]]), INK.snow, { tone: 0.5, detail: wraps });
  p.paint(curve([[24, 26], [37, 14], [60, 10], [72, 13], [57, 20], [39, 27]]), team, { tone: 0.8, edge: false, detail: wraps });
  if (general) { p.paint(curve([[44, 12], [42, 0], [51, -8], [60, 0], [57, 11]]), INK.bronze, { tone: 1 }).paint(ellipse(51, 3, 3, 4), team, { tone: 0.8 }); for (const x of [40, 62]) p.paint(ellipse(x, 6, 2.6, 5), INK.bronze, { tone: 0.8 }); }
  earring(p);
}
export const TAMILAKAM = [[INK.chola, chola], [INK.kalyani, kalyani], [INK.alupa, alupa], [INK.pandya, pandya], [INK.chera, chera], [INK.odra, odra]];
