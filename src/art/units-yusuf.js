import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 유수프 이븐 타슈핀 편의 쓰개. 얼굴 아래를 가린 천은 무라비트 사람들을 ‘가린 사람들’이라 부른 옛 책의 말을 따랐다.
// 카스티야의 코가리개 투구는 11세기 유럽의 그림에서 떠올렸고, 나머지 진영마다 나눈 모양과 색은 게임용 각색이다.
const folds = (x, y) => (Math.floor(y + x * 0.35 + 60) % 6 === 0 ? -1.2 : 0.2);
const rings = (x, y) => ((Math.floor(x) + Math.floor(y / 2) * 2) % 4 === 0 ? -1.2 : 0.2);
const strand = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const jewel = (p, x, y, ink) => p.paint(ellipse(x, y, 3.8, 4.2), INK.bronze, { tone: 1.1 }).paint(ellipse(x, y, 2, 2.4), ink, { tone: 1.1 });
// 두 겹으로 감은 두건. 뒤로 천 끝이 날린다.
function wound(p, cloth, tail = cloth) {
  p.paint(curve([[31, 22], [19, 27], [10, 40], [8, 56], [17, 52], [24, 42], [34, 32]]), tail, { tone: 0, detail: folds });
  p.paint(curve([[26, 29], [23, 17], [33, 6], [50, 2], [66, 7], [74, 19], [72, 27], [56, 25], [40, 30]]), cloth, { tone: 0.5, detail: folds });
  p.paint(curve([[27, 26], [41, 14], [60, 8], [70, 14], [57, 20], [42, 27], [32, 30]]), cloth, { tone: 1, edge: false, detail: folds });
}
// 콧등부터 목까지 가린 천
const covered = (p, cloth) => p.paint(curve([[30, 38], [44, 42], [58, 40], [70, 36], [69, 50], [60, 59], [46, 60], [33, 52]]), cloth, { tone: 0.4, detail: folds });
const hair = (p, ink) => p.paint(curve([[31, 24], [24, 36], [23, 48], [32, 52], [39, 44], [40, 27]]), ink, { tone: 0.2, detail: strand });

function murabit(p, team, general) {
  covered(p, general ? INK.cream : team);
  wound(p, team, general ? INK.cream : team);
  if (general) { p.paint(curve([[36, 9], [41, 0], [49, -4], [57, 0], [62, 9], [49, 7]]), INK.steel, { tone: 0.7 }); jewel(p, 58, 16, INK.rome); }
}
function sus(p, team, general) {
  hair(p, INK.black);
  if (general) { wound(p, INK.sand, team); p.paint(curve([[37, 7], [43, -2], [55, -2], [62, 7], [49, 5]]), team, { tone: 0.8 }); jewel(p, 58, 15, INK.leaf); return; }
  p.paint(curve([[27, 27], [29, 13], [39, 4], [56, 3], [67, 12], [70, 25], [48, 23]]), team, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 6 < 2 ? -1 : 0.4) });
}
function zenata(p, team, general) {
  if (general) {
    p.paint(curve([[29, 28], [22, 42], [23, 55], [35, 58], [41, 46], [40, 30]]), INK.steel, { tone: 0, detail: rings });
    p.paint(curve([[31, 20], [36, 8], [45, 1], [50, -4], [55, 1], [63, 8], [66, 19], [48, 16]]), INK.bronze, { tone: 0.6, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
    p.paint(curve([[25, 31], [25, 20], [37, 14], [58, 13], [70, 19], [71, 28], [56, 27], [40, 32]]), team, { tone: 0.6, detail: folds }); jewel(p, 58, 20, INK.water); return;
  }
  hair(p, INK.hair);
  p.paint(curve([[27, 27], [30, 11], [42, 4], [57, 4], [68, 13], [70, 25], [48, 23]]), INK.cream, { tone: 0.4 }).paint(limb(27, 26, 3.2, 71, 24, 3.2), team, { tone: 0.8 });
  p.paint(curve([[31, 24], [22, 29], [16, 42], [23, 42], [30, 34]]), team, { tone: 0.2 });
}
function ghomara(p, team, general) {
  // 끝이 뾰족한 두건
  p.paint(curve([[30, 60], [20, 48], [20, 28], [26, 12], [31, -3], [42, 2], [58, 5], [70, 14], [73, 27], [58, 22], [44, 26], [38, 38], [40, 56]]), general ? INK.leather : team, { tone: 0.4, detail: (x, y) => (Math.floor(x * 0.7 + y * 0.5 + 60) % 7 === 0 ? -1.1 : 0.2) });
  if (general) { p.paint(curve([[26, 18], [40, 10], [58, 9], [72, 18], [72, 27], [58, 21], [42, 24], [29, 31]]), INK.hide, { tone: 0.7, detail: strand }); jewel(p, 58, 16, team); }
}
function castile(p, team, general) {
  p.paint(curve([[29, 26], [22, 40], [23, 56], [36, 60], [41, 47], [40, 28]]), INK.iron, { tone: 0.3, detail: rings });
  p.paint(curve([[27, 27], [30, 13], [39, 4], [50, -3], [60, 5], [68, 14], [70, 25], [48, 23]]), general ? INK.steel : INK.iron, { tone: 0.7 });
  p.paint(limb(27, 26, 2.8, 71, 24, 2.8), general ? INK.bronze : team, { tone: 0.9 }).paint(limb(60, 25, 1.9, 61, 40, 1.7), INK.steel, { tone: 0.9 });
  if (general) { p.paint(shape([[30, 18], [28, 3], [37, 10], [43, -2], [50, 7], [58, -3], [62, 9], [70, 3], [69, 17], [48, 13]], { round: 0.1 }), INK.bronze, { tone: 1.1 }); p.paint(ellipse(56, 10, 2.4, 2.8), team, { tone: 1.2 }); }
}
function sevilla(p, team, general) {
  hair(p, INK.leather);
  p.paint(curve([[36, 10], [40, 0], [49, general ? -4 : -2], [58, 0], [63, 10], [49, 7]]), general ? team : INK.steel, { tone: 0.7 });
  p.paint(curve([[25, 30], [24, 17], [36, 9], [58, 8], [71, 16], [72, 27], [56, 26], [40, 31]]), INK.snow, { tone: 0.6, detail: folds });
  jewel(p, 58, 17, general ? INK.rome : team);
}
export const MULATHTHAMUN = [[INK.murabit, murabit], [INK.sus, sus], [INK.zenata, zenata], [INK.ghomara, ghomara], [INK.castile, castile], [INK.sevilla, sevilla]];
