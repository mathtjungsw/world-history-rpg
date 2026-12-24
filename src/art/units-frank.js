import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 카롤루스 편의 군사들이 쓰는 투구와 모자. 프랑크의 챙 달린 투구는 9세기 책 그림(슈투트가르트 시편)을,
// 양쪽으로 땋아 내린 아바르의 머리는 동로마 책의 말을 따랐다.
export const FRANKISH = new Set([INK.karling, INK.saxon, INK.lombard, INK.wilzi, INK.avar]);

const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.2);
const wool = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4);
const strand = (x, y) => (Math.floor(x + y * 0.3) % 5 === 0 ? -1 : 0.2);

// 이마에서 뾰족하게 만나는 챙과 등줄기를 단 프랑크의 투구. 장수는 등줄기에 깃을 세운다.
function karling(p, team, general) {
  if (general) p.paint(curve([[60, 6], [52, -6], [36, -9], [20, -3], [11, 12], [12, 24], [20, 13], [32, 5], [46, 4]]), team, { tone: 0.5, detail: plume });
  p.paint(curve([[29, 27], [26, 40], [31, 50], [38, 48], [37, 38], [40, 28]]), general ? INK.steel : INK.leather, { tone: 0 });
  p.paint(curve([[29, 26], [30, 13], [40, 4], [52, 2], [63, 8], [68, 20], [67, 26], [48, 25]]), general ? INK.steel : INK.iron, { tone: 0.6 });
  p.paint(curve([[29, 22], [36, 9], [50, 1], [64, 7], [62, 11], [50, 6], [39, 13], [33, 24]]), general ? INK.bronze : team, { tone: 0.7 });
  p.paint(curve([[22, 30], [28, 24], [46, 22], [64, 21], [76, 25], [66, 28], [48, 28], [34, 30]]), general ? INK.bronze : INK.iron, { tone: 0.9 });
}
// 길게 기른 머리를 이마 띠로 묶은 작센 사람. 장수는 멧돼지 장식을 올린 투구를 쓴다.
function saxon(p, team, general) {
  p.paint(curve([[31, 22], [21, 33], [16, 50], [21, 64], [30, 61], [35, 50], [38, 38], [41, 27]]), INK.sand, { tone: 0.2, detail: strand });
  if (!general) {
    p.paint(curve([[27, 29], [27, 14], [37, 6], [54, 6], [66, 13], [69, 26], [60, 22], [46, 23], [37, 28]]), INK.sand, { tone: 0.6, detail: strand });
    p.paint(limb(28, 24, 2.6, 68, 21, 2.6), team, { tone: 0.8 }).paint(curve([[28, 23], [17, 27], [10, 38], [17, 38], [25, 32], [31, 28]]), team, { tone: 0.4 });
    return;
  }
  p.paint(curve([[28, 27], [29, 12], [40, 3], [56, 3], [66, 11], [69, 25], [48, 25]]), INK.iron, { tone: 0.6 });
  p.paint(curve([[33, 3], [37, -5], [47, -8], [57, -6], [64, 0], [68, 0], [65, 4], [58, 5], [55, 3], [43, 3], [40, 7], [36, 6]]), INK.bronze, { tone: 0.9, detail: (x, y) => (y < -3 && Math.floor(x) % 3 === 0 ? -1.3 : 0.2) });
  p.paint(limb(27, 26, 2.8, 69, 24, 2.8), INK.bronze, { tone: 0.8 }).paint(limb(58, 25, 1.7, 58, 38, 1.5), INK.bronze, { tone: 0.8 });
}
// 이름이 '긴 수염'이라는 뜻인 랑고바르드 사람. 쇳조각을 이어 붙인 투구 아래로 수염을 늘어뜨린다.
function lombard(p, team, general) {
  p.paint(curve([[41, 40], [49, 46], [58, 44], [66, 38], [66, 50], [61, 63], [55, 71], [49, 64], [43, 54]]), general ? INK.hide : INK.ginger, { tone: 0.6, detail: strand });
  if (general) p.paint(curve([[47, 0], [40, -10], [26, -11], [12, -1], [8, 15], [17, 7], [29, 1], [42, 5]]), team, { tone: 0.6, detail: plume });
  p.paint(curve([[28, 27], [25, 41], [31, 51], [40, 47], [38, 38], [40, 28]]), INK.steel, { tone: -0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : 0.2) });
  p.paint(curve([[28, 26], [32, 11], [42, 2], [48, -3], [54, 2], [64, 11], [69, 25], [48, 24]]), INK.steel, { tone: 0.5, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0.2) });
  for (const x of [37, 48, 59]) p.paint(limb(x, 24, 1.8, 48, 0, 1.4), general ? INK.bronze : team, { tone: 0.8 });
  p.paint(limb(27, 26, 2.8, 69, 24, 2.8), general ? INK.bronze : team, { tone: 0.8 });
}
// 털을 두른 뾰족한 모자의 빌치 사람. 장수는 곰 가죽을 머리부터 뒤집어쓴다.
function wilzi(p, team, general) {
  p.paint(curve([[31, 25], [23, 36], [22, 50], [30, 54], [36, 44], [39, 28]]), INK.ginger, { tone: 0.3, detail: strand });
  if (general) {
    p.paint(curve([[30, 14], [20, 26], [12, 46], [12, 64], [24, 62], [30, 46], [36, 30]]), INK.leather, { tone: 0.2, detail: wool });
    p.paint(curve([[25, 27], [25, 11], [35, 1], [52, -2], [66, 4], [76, 14], [74, 23], [58, 21], [40, 26]]), INK.leather, { tone: 0.5, detail: wool });
    for (const [x, y] of [[33, 1], [49, -4]]) p.paint(ellipse(x, y, 5.4, 5.4), INK.leather, { tone: 0.6 }).paint(ellipse(x, y + 1, 2.4, 2.6), INK.black);
    p.dot(INK.black, 1, 61, 9, 4, 4).dot(INK.black, 2, 73, 14, 4, 4);
    for (const x of [60, 66, 72]) p.paint(shape([[x - 2, 21], [x + 2, 21], [x, 27]]), INK.cream, { tone: 0.9 });
    return;
  }
  p.paint(curve([[29, 23], [34, 10], [42, 1], [50, -4], [56, 3], [64, 12], [68, 22], [48, 24]]), team, { tone: 0.5, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0.1) });
  p.paint(limb(28, 25, 4.8, 68, 23, 4.8), INK.leather, { tone: 0.5, detail: wool });
}
// 끈을 넣어 땋은 머리 두 갈래와 말총을 단 쇳조각 투구의 아바르 사람
function avar(p, team, general) {
  for (const [x, y] of [[27, 28], [34, 34]]) {
    p.paint(curve([[x + 5, y - 4], [x - 5, y + 8], [x - 10, y + 26], [x - 5, y + 30], [x + 1, y + 16], [x + 7, y + 2]]), INK.hair, { tone: 0.6, detail: (a, b) => (Math.floor(b + a * 0.4) % 5 === 0 ? -1.4 : 0.3) });
    p.paint(limb(x - 9, y + 27, 2.6, x - 7, y + 30, 3), team, { tone: 1 });
  }
  if (general) p.paint(curve([[48, -8], [38, -13], [25, -9], [16, 2], [15, 15], [23, 6], [33, 0], [46, -1]]), INK.cream, { tone: 0.6, detail: plume });
  p.paint(curve([[28, 26], [31, 13], [40, 4], [48, -7], [55, 4], [64, 12], [69, 25], [48, 24]]), general ? INK.bronze : INK.iron, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -1.3 : 0.2) });
  p.paint(limb(28, 25, 4.2, 68, 23, 4.2), general ? INK.snow : INK.hide, { tone: 0.5, detail: wool });
  p.paint(ellipse(56, 15, 3, 3.4), team, { tone: 1 });
}
const HATS = new Map([[INK.karling, karling], [INK.saxon, saxon], [INK.lombard, lombard], [INK.wilzi, wilzi], [INK.avar, avar]]);
export const frankishHat = (p, team, general) => HATS.get(team)(p, team, general);
