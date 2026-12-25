import { camel } from './beasts.js';
import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';

// 이원호 편의 두 군대가 쓰는 것. 정수리를 밀고 귀고리를 단 서하의 군사와 금박 구름 관을 쓴 장군, 붉은 술 투구와 전립의 북송, 낙타 등에 투석기를 세운 발희의 포수.
// 독발과 관, 발희(潑喜)의 포는 『송사』 하국전에 나오고, 자세한 모양과 색은 유림굴의 서하 공양인 그림에서 떠올린 게임용 각색이다.
const strand = (x, y) => (Math.floor(x * 0.8 + y * 0.5) % 3 === 0 ? -1.1 : 0.3);
const ribs = (x) => (Math.floor(x) % 8 === 0 ? -1.2 : 0.2);

function tangut(p, team, general) {
  // 뒤와 귀 앞에 남긴 머리와 큰 귀고리
  p.paint(curve([[32, 15], [25, 24], [21, 40], [25, 51], [33, 46], [38, 34], [40, 24]]), INK.hair, { tone: 0.4, detail: strand });
  if (general) {
    p.paint(curve([[33, 18], [22, 20], [13, 32], [8, 46], [17, 42], [26, 34], [35, 27]]), INK.rome, { tone: 0.7, detail: strand });
    p.paint(curve([[28, 27], [28, 11], [36, 1], [50, -3], [63, 2], [69, 12], [69, 25], [48, 21]]), INK.black, { tone: 0.9 });
    p.paint(curve([[36, 23], [36, 13], [43, 11], [43, 3], [50, 5], [55, -6], [60, 4], [66, 5], [65, 13], [70, 22], [54, 18]]), INK.bronze, { tone: 1.1, detail: (x, y) => (Math.floor(Math.hypot(x - 54, y - 12)) % 5 === 0 ? -1.3 : 0.3) });
    p.paint(ellipse(56, 9, 3.4, 4), INK.rome, { tone: 1.3 }).paint(limb(27, 26, 2.4, 70, 23, 2.4), INK.rome, { tone: 1 }).paint(limb(35, 27, 1.2, 38, 48, 1.2), INK.rome, { tone: 0.8 });
  } else {
    p.paint(curve([[31, 26], [32, 13], [40, 6], [51, 4], [61, 8], [66, 17], [66, 25], [48, 22]]), INK.skin, { tone: 0.7, detail: (x, y) => (y < 19 && Math.floor(x * 1.2 + y * 0.8) % 4 === 0 ? -0.8 : 0), edge: false });
    p.paint(curve([[53, 20], [58, 11], [64, 19], [60, 24]]), INK.hair, { tone: 0.6, detail: strand });
    p.paint(curve([[30, 13], [38, 10], [42, 20], [38, 32], [31, 30]]), INK.hair, { tone: 0.6, detail: strand }).paint(limb(31, 47, 2.6, 27, 53, 1.8), team, { tone: 0.9 });
  }
  p.paint(ellipse(33, 43, 4, 4.4), INK.bronze, { tone: 1.3 }).paint(ellipse(33, 43, 1.7, 2), INK.black, { tone: 0.4 });
}

function dasong(p, team, general) {
  p.paint(curve([[31, 22], [22, 32], [20, 47], [30, 52], [40, 45], [39, 28]]), general ? INK.steel : INK.leather, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1.1 : 0.2) });
  if (general) {
    p.paint(curve([[28, 25], [30, 14], [40, 7], [50, 5], [60, 8], [68, 15], [69, 24], [48, 21]]), INK.steel, { tone: 0.7, detail: ribs });
    for (const [x, y, w] of [[41, 3, 5.6], [49, 1, 6.6], [57, 4, 5.6]]) p.paint(ellipse(x, y, w, 5), team, { tone: 1.1, detail: strand });
    p.paint(curve([[56, 10], [60, 15], [56, 21], [52, 15]]), INK.bronze, { tone: 1.3 }).paint(limb(26, 25, 3, 71, 22, 3), INK.bronze, { tone: 0.8 });
  } else {
    p.paint(curve([[33, 20], [35, 8], [44, 2], [54, 2], [63, 9], [65, 19], [48, 17]]), INK.iron, { tone: 0.8, detail: ribs }).paint(ellipse(49, 21, 25, 5.4), INK.iron, { tone: 0.9 });
    p.paint(limb(49, 2, 1.8, 49, -4, 1.6), INK.bronze, { tone: 1 }).paint(curve([[49, -6], [40, -8], [30, -3], [25, 7], [34, 3], [43, 1], [50, -1]]), team, { tone: 1.1, detail: strand });
    p.paint(limb(28, 24, 2.2, 70, 21, 2.2), team, { tone: 0.8 });
  }
}
export const SONGXIA = [[INK.tangut, tangut], [INK.dasong, dasong]];

// 낙타 안장에 작은 투석기를 세우고 주먹만 한 돌을 쏘는 발희의 포수. man은 줄을 당기는 군사를 그린다.
export function camelSling(p, team, man) {
  camel(p, 47, 82, 2.06, { load: team, coat: INK.sand, humps: 2 });
  // 네모난 틀과 두 다리
  for (const [x1, x2] of [[37, 44], [61, 53]]) p.paint(limb(x1, 46, 2, x2, 18, 1.8), INK.leather, { tone: 0.6 });
  p.paint(limb(36, 44, 2.2, 62, 44, 2.2), INK.umber, { tone: 0.8 }).paint(limb(40, 33, 1.5, 57, 33, 1.5), INK.umber, { tone: 0.6 });
  // 돌을 담은 긴 팔
  p.paint(limb(27, 25, 2, 79, 4, 1.5), INK.bamboo, { tone: 0.9, detail: (x) => (Math.floor(x) % 9 === 0 ? -1.3 : 0.2) }).paint(ellipse(48, 17, 3.4, 3.4), INK.iron, { tone: 0.9 });
  p.paint(curve([[78, 2], [90, 1], [91, 9], [84, 13], [77, 9]]), INK.leather, { tone: 0.6 }).paint(ellipse(84.5, 3, 5, 4.8), INK.stone, { tone: 1.1 });
  for (const x of [24, 28, 32]) p.line(INK.cream, 2, x + 2, 26, x, 52, 1.2);
  p.place(0.66, -7, 28.6);
  man();
  p.place();
}
