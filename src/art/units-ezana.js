import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 에자나 편의 쓰개. 몸과 방패, 활은 순디아타 편의 부대(units-mande.js)를 함께 쓴다.
// 뒤로 묶은 악숨의 머릿수건은 금화의 왕을 떠올렸다. 다른 진영은 그림 자료가 없어 게임용으로 나누었다.
const wound = (x, y) => (Math.floor(y + x * 0.4 + 60) % 6 < 1.4 ? -1.3 : 0.3);
const strand = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const nape = (p) => p.paint(curve([[29, 28], [27, 38], [30, 45], [36, 46], [38, 32]]), INK.hair, { tone: 0.3 });
const hairCap = (p, tone = 0.5) => p.paint(curve([[26, 30], [26, 15], [37, 7], [55, 7], [66, 14], [69, 27], [52, 23], [38, 28]]), INK.hair, { tone, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.6 : 0.5) });

// 악숨: 이마에서 뒤로 넘겨 묶은 머릿수건. 장수는 금띠에 원반을 단다.
function aksum(p, team, general) {
  nape(p);
  for (const [x, y] of [[13, 44], [19, 50]]) p.paint(curve([[29, 26], [22, 30], [x, y], [x + 6, y + 2], [29, 36]]), general ? team : INK.snow, { tone: 0.3, detail: strand });
  p.paint(curve([[25, 30], [24, 16], [34, 6], [50, 3], [64, 8], [71, 18], [71, 27], [52, 23], [38, 28]]), general ? team : INK.snow, { tone: 0.6, detail: (x, y) => (Math.floor(Math.atan2(y - 32, x - 24) * 16 + 60) % 3 === 0 ? -1.1 : 0.3) });
  p.paint(limb(25, 28, 2.8, 71, 25, 2.8), general ? INK.bronze : team, { tone: 1 });
  if (general) p.paint(ellipse(56, 15, 5, 5), INK.bronze, { tone: 1.2 }).paint(ellipse(56, 15, 2.4, 2.4), INK.rome, { tone: 1 });
}
// 아그웨잣: 마른 땅의 두건. 목까지 천을 늘인다.
function agwezat(p, team, general) {
  p.paint(curve([[31, 26], [21, 38], [21, 58], [34, 62], [40, 48], [38, 30]]), team, { tone: 0.1, detail: wound });
  p.paint(curve([[24, 31], [23, 16], [35, 6], [56, 5], [70, 14], [72, 28], [52, 25], [38, 30]]), team, { tone: 0.6, detail: wound });
  p.paint(limb(24, 26, 1.9, 71, 22, 1.9), general ? INK.bronze : INK.leather, { tone: 0.9 }).paint(limb(25, 21, 1.6, 70, 17, 1.6), general ? INK.bronze : INK.leather, { tone: 0.7 });
}
// 사라네: 진흙을 발라 빗은 머리에 깃. 장수는 뿔 장식을 단다.
function sarane(p, team, general) {
  nape(p); hairCap(p);
  p.paint(ellipse(30, 13, 9, 8), INK.ginger, { tone: 0.2, detail: strand }).paint(limb(26, 27, 2.6, 69, 24, 2.6), team, { tone: 0.9 });
  if (general) for (const side of [-1, 1]) p.paint(curve([[49 + side * 6, 12], [49 + side * 19, 6], [49 + side * 22, -8], [49 + side * 15, 1], [49 + side * 4, 5]]), INK.cream, { tone: 0.7 });
  else p.paint(ellipse(56, 2, 3, 9, 14), INK.snow, { tone: 0.8, detail: strand });
}
// 노바: 짧은 곱슬머리에 붉은 띠. 장수는 타조 깃을 여럿 꽂는다.
function noba(p, team, general) {
  nape(p); hairCap(p, 0.7);
  for (const [x, turn] of general ? [[34, -26], [44, -8], [54, 10]] : [[60, 16]]) p.paint(ellipse(x, 1, 3.4, 10, turn), x === 44 ? team : INK.snow, { tone: 0.8, detail: strand });
  p.paint(limb(26, 27, 3, 69, 24, 3), team, { tone: 1, detail: wound }).paint(shape([[27, 27], [18, 31], [21, 38], [29, 32]], { round: 0.2 }), team, { tone: 0.5 });
  p.paint(ellipse(34, 45, 3, 4), INK.bronze, { tone: 1.1 });
}
export const AKSUMITE = [[INK.aksum, aksum], [INK.agwezat, agwezat], [INK.sarane, sarane], [INK.noba, noba]];
