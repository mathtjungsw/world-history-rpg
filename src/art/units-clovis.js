import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 클로비스 1세 편의 쓰개. 뒷머리를 짧게 하고 앞으로 빗어 내린 프랑크 전사의 머리는 시도니우스 아폴리나리스의 글을 따랐고,
// 왕의 집안만 머리를 길렀다. 네 조각 투구와 등줄기를 단 로마 말기의 투구, 옆으로 묶은 매듭 머리는 유물과 옛 글에서 떠올렸다.
// 진영마다 나눈 모양과 색은 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 - y * 0.6 + 80) % 4 === 0 ? -1.1 : 0.3);
const comb = (x, y) => (Math.floor(x * 0.9 + y * 0.25 + 60) % 4 === 0 ? -1.1 : 0.3);
const plume = (x, y) => (Math.floor(x * 0.7 + y * 0.7) % 4 === 0 ? -1 : 0.3);
const wool = (x, y) => ((Math.floor(x * 0.6) + Math.floor(y * 0.6)) % 3 === 0 ? -1.1 : 0.4);
const rim = (p, ink, w = 2.8) => p.paint(limb(26, 27, w, 70, 25, w), ink, { tone: 0.9 });
const longhair = (p, ink) => p.paint(curve([[32, 20], [21, 32], [15, 50], [17, 66], [26, 70], [34, 62], [39, 46], [41, 26]]), ink, { tone: 0.2, detail: strand });
// 쇠띠를 십자로 두른 네 조각 투구
function spangen(p, metal, band) {
  p.paint(curve([[27, 27], [29, 13], [38, 3], [48, -4], [58, 3], [67, 13], [70, 25], [48, 24]]), metal, { tone: 0.5 });
  for (const [x, t] of [[33, 0.5], [49, 1], [64, 0.6]]) p.paint(limb(x, 24, 2, 48, -2, 1.6), band, { tone: t });
}

function merovi(p, team, general) {
  if (general) {
    longhair(p, INK.leather);
    p.paint(curve([[46, 0], [36, -9], [22, -7], [11, 6], [9, 22], [18, 11], [30, 4], [43, 6]]), team, { tone: 0.6, detail: plume });
    spangen(p, INK.steel, INK.bronze); rim(p, INK.bronze);
    // 투르네 무덤에서 나온 금벌
    p.paint(ellipse(56, 13, 3.4, 4.4), INK.bronze, { tone: 1.4 }).paint(ellipse(56, 8.6, 2, 2), INK.rome, { tone: 1.2 });
    return;
  }
  // 정수리에서 앞으로 빗어 내린 머리
  p.paint(curve([[27, 22], [30, 9], [42, 3], [56, 3], [67, 10], [73, 23], [71, 31], [62, 26], [48, 25], [36, 21]]), INK.leather, { tone: 0.6, detail: comb });
  p.paint(limb(28, 21, 2.2, 71, 21, 2.2), team, { tone: 0.9 });
}
function syagrius(p, team, general) {
  p.paint(curve([[28, 27], [25, 42], [32, 51], [40, 47], [38, 38], [40, 28]]), INK.iron, { tone: 0.2 });
  if (general) p.paint(curve([[22, 22], [24, 4], [36, -7], [57, -8], [72, 1], [76, 17], [64, 8], [48, 5], [34, 9]]), INK.rome, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.1 : 0.3) });
  p.paint(curve([[27, 27], [28, 14], [38, 4], [57, 3], [68, 13], [70, 25], [48, 24]]), general ? INK.bronze : INK.iron, { tone: 0.6 });
  p.paint(curve([[27, 18], [38, 4], [57, 2], [69, 15], [66, 17], [55, 7], [40, 9], [31, 20]]), general ? INK.steel : team, { tone: 0.9 });
  p.paint(curve([[36, 26], [37, 43], [44, 47], [48, 40], [46, 26]]), INK.iron, { tone: 0.3 });
  rim(p, team, 3);
}
function thoring(p, team, general) {
  longhair(p, INK.sand);
  if (general) { spangen(p, INK.leather, INK.iron); p.paint(curve([[24, 30], [23, 20], [36, 15], [54, 13], [71, 17], [74, 27], [60, 26], [40, 28]]), INK.hide, { tone: 0.6, detail: wool }); p.paint(curve([[40, 8], [30, 0], [26, -10], [33, -8], [42, -2], [46, 4]]), INK.snow, { tone: 0.6, detail: plume }).paint(curve([[56, 6], [62, -4], [70, -9], [70, -1], [62, 7]]), INK.snow, { tone: 0.8, detail: plume }); return; }
  p.paint(curve([[29, 20], [32, 6], [44, -1], [56, 1], [66, 9], [69, 21], [48, 18]]), team, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.9 : 0.2) });
  p.paint(limb(27, 23, 4.6, 69, 21, 4.6), INK.hide, { tone: 0.5, detail: wool });
}
// 옆머리에 매듭을 지은 알라만 사람
function alaman(p, team, general) {
  const knot = () => { p.paint(ellipse(31, 12, 8, 7, -20), INK.ginger, { tone: 0.7, detail: strand }).paint(curve([[28, 6], [20, 1], [14, 5], [15, 14], [21, 10], [28, 14]]), INK.ginger, { tone: 0.4, detail: strand }).paint(limb(35, 8, 1.8, 36, 17, 1.8), team, { tone: 1 }); };
  if (general) {
    p.paint(curve([[29, 26], [22, 38], [21, 54], [31, 58], [38, 48], [39, 28]]), INK.steel, { tone: 0, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -1.1 : 0.3) });
    spangen(p, INK.bronze, INK.iron); rim(p, team, 3);
    // 투구 꼭대기의 멧돼지
    p.paint(curve([[35, 0], [38, -8], [48, -11], [59, -9], [67, -4], [66, 1], [58, 0], [45, 0]]), INK.bronze, { tone: 1, detail: (x, y) => (y < -7 && Math.floor(x) % 3 === 0 ? -1.3 : 0.2) }).paint(ellipse(61, -5, 1.4, 1.4), INK.rome, { tone: 1 });
    return;
  }
  p.paint(curve([[28, 27], [28, 13], [39, 5], [55, 5], [67, 13], [70, 26], [60, 22], [47, 23], [37, 27]]), INK.ginger, { tone: 0.6, detail: (x, y) => strand(-x, y) });
  knot();
  p.paint(limb(28, 25, 1.6, 69, 23, 1.6), team, { tone: 0.8 });
}
function burgund(p, team, general) {
  longhair(p, INK.ginger);
  if (general) p.paint(curve([[48, -4], [40, -12], [27, -12], [14, -2], [10, 14], [20, 5], [33, 0], [46, 2]]), team, { tone: 0.7, detail: plume });
  p.paint(curve([[27, 27], [30, 12], [40, 2], [49, -9], [57, 2], [66, 12], [70, 25], [48, 24]]), general ? INK.steel : INK.leather, { tone: 0.5, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.1 : 0.2) });
  p.paint(limb(59, 26, 1.7, 59, 37, 1.5), general ? INK.bronze : INK.iron, { tone: 0.8 });
  rim(p, general ? INK.bronze : team, 3);
}
function salian(p, team, general) {
  if (general) {
    longhair(p, INK.sand);
    p.paint(curve([[27, 28], [27, 13], [38, 5], [55, 4], [67, 12], [71, 26], [62, 21], [48, 21], [36, 26]]), INK.sand, { tone: 0.6, detail: comb });
    p.paint(shape([[27, 20], [26, 8], [34, 13], [41, 5], [48, 12], [56, 4], [62, 12], [71, 6], [70, 19], [48, 23]], { round: 0.1 }), INK.bronze, { tone: 0.9 }).paint(ellipse(56, 16, 2.8, 3), team, { tone: 1.2 });
    return;
  }
  p.paint(curve([[27, 26], [30, 11], [42, 3], [56, 4], [67, 12], [70, 25], [48, 23]]), INK.iron, { tone: 0.5 });
  p.paint(curve([[44, 3], [53, 2], [56, 24], [46, 25]]), team, { tone: 0.8 }); rim(p, team);
  p.paint(curve([[29, 26], [24, 37], [26, 48], [33, 48], [37, 38], [38, 28]]), INK.sand, { tone: 0.2, detail: strand });
}
export const MEROVINGIAN = [[INK.merovi, merovi], [INK.syagrius, syagrius], [INK.thoring, thoring], [INK.alaman, alaman], [INK.burgund, burgund], [INK.salian, salian]];
