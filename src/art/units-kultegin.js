import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 퀼 테긴 편에서 맞선 다섯 무리의 쓰개. 키르기스 사람의 붉은 머리는 『신당서』 회흘전의 힐알사(黠戛斯) 이야기에서, 등 뒤로 늘어뜨린 여러 갈래의 땋은 머리는 돌궐 무렵의 돌사람에서 떠올렸다.
// 부족마다 모자가 어떻게 달랐는지 알려 주는 자료는 없다. 모양과 색은 서로 알아보기 쉽도록 게임용으로 나누었다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const seam = (x) => (Math.floor(x) % 9 === 0 ? -1.1 : 0.2);
const braid = (p, hair, tie, list = [[31, 27, 21, 44], [21, 44, 19, 59]]) => {
  for (const [x, y, u, v] of list) p.paint(limb(x, y, 4, u, v, 3), hair, { tone: 0.4, detail: strand });
  p.paint(ellipse(19, 60, 2.8, 2.8), tie, { tone: 1.1 });
};

// 키르기스: 붉은 머리와 흰 털을 두른 높은 고깔. 장수는 은판을 단다.
function kyrgyz(p, team, general) {
  p.paint(curve([[33, 24], [23, 34], [18, 52], [28, 58], [38, 48], [40, 28]]), INK.ginger, { tone: 0.6, detail: strand });
  p.paint(curve([[30, 25], [36, 10], [42, -4], [50, -10], [56, -2], [62, 10], [68, 23], [48, 19]]), team, { tone: 0.8, detail: seam });
  p.paint(curve([[24, 31], [25, 21], [37, 16], [60, 14], [73, 18], [74, 28], [48, 25]]), INK.snow, { tone: 0.9, detail: strand });
  if (general) p.paint(shape([[52, 2], [58, 8], [54, 14], [48, 8]], { round: 0.1 }), INK.silver, { tone: 1.5 });
}
// 튀르기시: 귀를 덮는 두건 위에 앞이 갈라진 모전 모자. 장수는 금빛 투구에 말총을 단다.
function turgesh(p, team, general) {
  p.paint(curve([[31, 24], [23, 36], [22, 52], [33, 54], [38, 40], [40, 28]]), team, { tone: 0.2, detail: strand });
  if (general) {
    p.paint(curve([[47, 2], [36, -3], [20, 0], [11, 14], [15, 26], [23, 13], [36, 8]]), INK.black, { tone: 0.6, detail: strand });
    p.paint(curve([[28, 27], [31, 12], [41, 3], [49, -2], [57, 3], [66, 13], [69, 25], [48, 21]]), INK.bronze, { tone: 0.8, detail: seam });
  } else p.paint(curve([[27, 28], [27, 13], [37, 4], [46, 8], [50, 14], [54, 7], [64, 6], [71, 16], [70, 26], [48, 22]]), team, { tone: 0.8, detail: seam });
  p.paint(limb(27, 27, 2.8, 70, 24, 2.8), general ? team : INK.leather, { tone: 0.9 });
}
// 카를룩: 이마띠와 옆으로 꽂은 깃. 장수는 세 개를 꽂는다.
function karluk(p, team, general) {
  braid(p, INK.hair, INK.bronze);
  p.paint(curve([[27, 30], [27, 14], [38, 6], [53, 5], [66, 12], [71, 26], [52, 22], [38, 27]]), INK.hair, { tone: 0.6, detail: strand });
  for (const [x, y, turn] of general ? [[31, 4, -34], [40, -1, -14], [50, -2, 8]] : [[34, 4, -26]]) p.paint(ellipse(x, y, 3.6, 11, turn), INK.cream, { tone: 0.9, detail: (a, b) => (b < -5 ? -3 : strand(a, b)) });
  p.paint(limb(27, 27, 3.6, 70, 23, 3.6), team, { tone: 1 }).paint(ellipse(57, 24, general ? 4 : 2.6, general ? 4 : 2.6), INK.bronze, { tone: 1.4 });
}
// 오구즈: 털 챙을 접어 올린 둥근 모자와 세 갈래 땋은 머리. 돌궐과 가장 닮은 이웃이다.
function oguz(p, team, general) {
  braid(p, INK.hair, INK.rome, [[31, 27, 23, 42], [23, 42, 19, 59], [35, 30, 30, 54]]);
  p.paint(curve([[29, 24], [32, 11], [41, 4], [51, 3], [61, 7], [68, 21], [48, 18]]), team, { tone: 0.8, detail: seam }).paint(ellipse(50, 2, 3.4, 3), general ? INK.bronze : INK.cream, { tone: 1.2 });
  p.paint(curve([[24, 30], [21, 20], [31, 15], [48, 19], [62, 13], [75, 16], [73, 28], [48, 26]]), INK.leather, { tone: 0.7, detail: strand });
  if (general) p.paint(ellipse(56, 10, 4, 4.6), INK.bronze, { tone: 1.3 });
}
// 아즈: 산짐승 가죽을 머리째 뒤집어쓴 두건. 장수는 뿔을 남겼다.
function azfolk(p, team, general) {
  if (general) for (const [a, b] of [[34, -1], [60, 1]]) p.paint(curve([[a, 10], [a + b * 8, 2], [a + b * 9, -10], [a + b * 14, -2], [a + b * 12, 8], [a + b * 4, 14]]), INK.cream, { tone: 0.8, detail: seam });
  p.paint(curve([[31, 24], [21, 34], [18, 54], [29, 61], [38, 50], [40, 28]]), INK.hide, { tone: 0.3, detail: strand });
  p.paint(curve([[25, 31], [24, 15], [34, 5], [50, 2], [66, 8], [73, 22], [71, 29], [52, 24], [38, 28]]), INK.hide, { tone: 0.8, detail: strand });
  p.paint(limb(26, 28, 2.4, 71, 25, 2.4), team, { tone: 1.1 });
  for (const x of [36, 58]) p.paint(shape([[x - 4, 8], [x, -2], [x + 4, 7]], { round: 0.3 }), INK.hide, { tone: 0.6 });
}
export const OTUKEN = [[INK.kyrgyz, kyrgyz], [INK.turgesh, turgesh], [INK.karluk, karluk], [INK.oguz, oguz], [INK.azfolk, azfolk]];
