import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 손니 알리 편의 쓰개. 몸과 방패, 활은 순디아타 편의 부대(units-mande.js)를 함께 쓴다.
// 얼굴을 가리는 투아레그의 천, 풀라니의 뾰족한 밀짚 모자, 모시 기병의 술 달린 투구는 뒤 시대에도 전해진 차림을 떠올렸다. 진영의 구별은 게임용 각색이다.
const wound = (x, y) => (Math.floor(y + x * 0.4 + 60) % 6 < 1.4 ? -1.3 : 0.3);
const strand = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const straw = (x, y) => (Math.floor(Math.hypot(x - 48, y - 2)) % 5 === 0 ? -1.2 : 0.3);
const nape = (p) => p.paint(curve([[29, 28], [27, 38], [30, 45], [36, 46], [38, 32]]), INK.hair, { tone: 0.3 });
const hairCap = (p, tone = 0.5) => p.paint(curve([[26, 30], [26, 15], [37, 7], [55, 7], [66, 14], [69, 27], [52, 23], [38, 28]]), INK.hair, { tone, detail: (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? -0.6 : 0.5) });

// 송가이: 흰 띠를 두른 둥근 모자. 장수는 흰 터번에 금 고리를 단다.
function songhai(p, team, general) {
  nape(p);
  if (general) {
    p.paint(curve([[24, 31], [21, 17], [32, 5], [52, 1], [68, 8], [74, 20], [72, 29], [52, 25], [38, 30]]), INK.snow, { tone: 0.7, detail: wound });
    p.paint(curve([[30, 6], [44, -4], [60, 0], [64, 8], [46, 9]]), team, { tone: 1, detail: wound }).paint(ellipse(56, 17, 5, 5), INK.bronze, { tone: 1.3 }).paint(ellipse(56, 17, 2.2, 2.2), team, { tone: 0.6 });
    return;
  }
  p.paint(curve([[26, 30], [26, 14], [36, 6], [56, 5], [67, 12], [70, 27], [52, 24], [38, 29]]), team, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.3) });
  p.paint(limb(26, 28, 3, 70, 25, 3), INK.snow, { tone: 0.8, detail: wound }).paint(ellipse(48, 5, 3, 3), INK.snow, { tone: 0.9 });
}
// 모시: 갈기 술을 늘인 가죽 투구. 장수는 쇠투구에 붉은 술을 단다.
function mossi(p, team, general) {
  p.paint(curve([[44, 2], [28, 0], [16, 12], [13, 32], [18, 40], [24, 28], [34, 14]]), general ? INK.rome : INK.black, { tone: 0.6, detail: strand });
  p.paint(curve([[26, 30], [26, 14], [36, 4], [56, 4], [67, 13], [70, 27], [52, 24], [38, 29]]), general ? INK.iron : INK.horse, { tone: 0.8, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.2 : 0.3) });
  p.paint(limb(26, 28, 3, 70, 25, 3), team, { tone: 0.9 }).paint(shape([[44, 6], [48, -5], [53, 6]], { round: 0.2 }), general ? INK.bronze : team, { tone: 1.1 });
  if (general) for (const x of [36, 48, 60]) p.paint(ellipse(x, 17, 2.6, 2.8), INK.bronze, { tone: 1.3 });
}
// 툰디: 앞뒤로 뾰족하게 접은 절벽 마을의 모자. 장수는 조개껍질과 깃을 단다.
function dogon(p, team, general) {
  nape(p);
  if (general) for (const [x, turn] of [[40, -14], [50, 4]]) p.paint(ellipse(x, -1, 3, 9, turn), INK.snow, { tone: 0.8, detail: strand });
  p.paint(curve([[26, 30], [18, 24], [27, 13], [42, 4], [56, 5], [70, 13], [80, 22], [70, 27], [52, 24], [38, 29]]), team, { tone: 0.5, detail: wound });
  for (const x of general ? [34, 44, 54, 64] : [48]) p.paint(ellipse(x, 22, 2.4, 3), INK.snow, { tone: 0.9 }).dot(INK.leather, 0, x, 20, 1, 3);
}
// 젠네: 위가 평평한 초록 모자에 흰 띠. 장수는 두 겹 터번을 쓴다.
function jenne(p, team, general) {
  nape(p);
  if (general) p.paint(curve([[25, 31], [22, 18], [34, 8], [56, 6], [72, 16], [72, 29], [52, 25], [38, 30]]), INK.cream, { tone: 0.8, detail: wound });
  p.paint(shape([[32, general ? 13 : 28], [34, 0], [62, -1], [66, general ? 12 : 25]], { round: 0.3 }), team, { tone: 0.7, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.1 : 0.3) });
  p.paint(limb(27, 28, 2.8, 70, 25, 2.8), general ? INK.bronze : INK.cream, { tone: 1 });
}
// 투아레그: 눈만 내놓은 긴 천. 장수는 이마에 은장식을 단다.
function tuareg(p, team, general) {
  p.paint(curve([[30, 26], [20, 38], [21, 57], [35, 60], [41, 48], [38, 30]]), team, { tone: 0, detail: wound });
  p.paint(curve([[36, 42], [48, 43], [66, 39], [68, 50], [60, 59], [46, 60], [36, 53]]), team, { tone: 0.3, detail: wound });
  p.paint(curve([[24, 31], [21, 15], [34, 3], [56, 2], [71, 12], [73, 28], [52, 25], [38, 31]]), team, { tone: 0.6, detail: wound }).paint(ellipse(42, 6, 12, 6, -12), team, { tone: 1, detail: wound });
  if (general) p.paint(shape([[52, 18], [57, 11], [62, 17], [57, 24]], { round: 0.1 }), INK.silver, { tone: 1.3 });
}
// 풀라니: 챙이 넓고 꼭대기가 뾰족한 밀짚 모자. 장수는 가죽 장식과 깃을 단다.
function fula(p, team, general) {
  nape(p); hairCap(p, 0.4);
  if (general) p.paint(ellipse(35, 1, 3, 10, -30), INK.snow, { tone: 0.9, detail: strand });
  p.paint(curve([[16, 28], [32, 17], [44, 3], [48, -6], [53, 3], [64, 14], [82, 24], [62, 26], [48, 28], [32, 30]]), INK.bamboo, { tone: 0.7, detail: straw });
  p.paint(limb(33, 19, 2.6, 64, 16, 2.6), team, { tone: 0.9 }).paint(ellipse(48, -4, 3, 3.6), general ? INK.bronze : team, { tone: 1.1 });
}
export const SONGHAY = [[INK.songhai, songhai], [INK.mossi, mossi], [INK.dogon, dogon], [INK.jenne, jenne], [INK.tuareg, tuareg], [INK.fula, fula]];
