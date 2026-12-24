import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 주원장 편의 세 진영이 쓰는 두건과 투구. 붉은 수건은 홍건군의 표시이고,
// 챙과 목드림을 단 뾰족한 투구는 명나라의 책 그림을 따랐다. 진우량과 장사성 군사의 차림은 게임용 각색이다.
const plume = (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.2);
const wrap = (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.3 : 0.1);
const rows = (x, y) => (Math.floor(y) % 5 === 0 ? -1.2 : (Math.floor(x) + Math.floor(y / 5) * 2) % 5 === 0 ? -0.7 : 0.2);

// 목과 귀를 덮는 드림
const drape = (p, ink, tone = 0) => p.paint(curve([[29, 26], [21, 39], [21, 54], [32, 57], [39, 48], [38, 38], [40, 28]]), ink, { tone, detail: rows });
// 끝이 뾰족한 투구의 몸통과 챙
function bell(p, metal, rim) {
  p.paint(curve([[28, 25], [30, 13], [39, 4], [48, 0], [57, 4], [65, 12], [68, 25], [48, 23]]), metal, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 === 3 ? -1.1 : 0.1) });
  p.paint(curve([[21, 29], [28, 23], [48, 21], [67, 22], [76, 27], [66, 27.6], [48, 26.6], [32, 28.6]]), rim, { tone: 0.8 });
}

// 이마에서 매듭지은 붉은 수건. 장수는 붉은 상모를 세운 투구를 쓴다.
function ming(p, team, general) {
  if (!general) {
    p.paint(curve([[31, 25], [20, 27], [9, 37], [5, 47], [13, 44], [16, 50], [24, 40], [32, 33]]), team, { tone: 0.1, detail: wrap });
    p.paint(curve([[26, 29], [26, 15], [36, 6], [54, 6], [67, 14], [70, 27], [56, 24], [40, 28]]), team, { tone: 0.6, detail: wrap });
    p.paint(curve([[56, 14], [50, 5], [55, 2], [60, 10], [67, 3], [71, 8], [64, 15]]), team, { tone: 1.1 }).paint(ellipse(60, 14, 3.4, 3.2), team, { tone: 1.3 });
    return;
  }
  drape(p, team, -0.1);
  // 꼭대기에서 뒤로 넘겨 늘어뜨린 붉은 상모
  p.paint(curve([[46, 7], [40, 2], [29, 1], [18, 7], [11, 19], [9, 34], [16, 29], [20, 34], [24, 22], [31, 14], [42, 12]]), INK.rome, { tone: 0.9, detail: plume });
  bell(p, INK.steel, INK.bronze);
  p.paint(ellipse(47, 3, 4, 2.8), INK.bronze, { tone: 1 });
  p.paint(shape([[50, 20], [53, 9], [57, 14], [61, 9], [63, 20]], { round: 0.3 }), INK.bronze, { tone: 1.2 });
}
// 검은 두건을 뒤로 묶은 군사와, 물결 모양 귀를 단 쇠투구의 장수
function chenhan(p, team, general) {
  if (!general) {
    p.paint(curve([[31, 26], [22, 31], [17, 44], [23, 47], [28, 38], [34, 33]]), INK.black, { tone: 0.6 });
    p.paint(curve([[27, 28], [27, 15], [38, 7], [55, 7], [67, 15], [69, 26], [54, 23], [40, 27]]), INK.black, { tone: 1, detail: wrap });
    p.paint(limb(28, 27, 3, 69, 24, 3), team, { tone: 0.8 });
    return;
  }
  drape(p, INK.iron, 0.1);
  p.paint(curve([[32, 22], [20, 19], [14, 10], [16, 1], [23, 7], [28, 5], [36, 14]]), team, { tone: 0.7 });
  p.paint(curve([[64, 21], [75, 17], [80, 8], [77, 0], [71, 6], [67, 4], [61, 13]]), team, { tone: 1 });
  bell(p, INK.iron, team);
  p.paint(limb(48, 2, 2.4, 48, -4, 1.6), INK.bronze, { tone: 1 }).paint(ellipse(57, 14, 3.8, 4.2), INK.bronze, { tone: 1.2 });
}
// 소금밭의 삿갓을 쓴 군사와, 금빛 투구에 꿩 깃을 꽂은 장수
function zhangwu(p, team, general) {
  if (!general) {
    p.paint(limb(33, 28, 1.2, 46, 47, 1.2), team, { tone: 0.6 });
    p.paint(shape([[48, 1], [78, 25], [68, 29], [28, 30], [18, 27]], { round: 0.7 }), INK.bamboo, { tone: 0.7, detail: (x, y) => ((Math.abs(x - 48) / (y + 2)) % 0.34 < 0.09 ? -1.2 : 0.1) });
    p.paint(limb(33, 17, 1.8, 63, 15.6, 1.8), team, { tone: 0.7 }).paint(ellipse(48, 2, 3, 2.8), team, { tone: 1 });
    return;
  }
  p.paint(curve([[42, 12], [34, 4], [22, 1], [10, 5], [3, 17], [2, 33], [9, 22], [16, 13], [26, 11], [36, 18]]), INK.ginger, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 < 2 ? -1.6 : 0.4) });
  drape(p, team, 0);
  bell(p, INK.bronze, INK.silver);
  p.paint(ellipse(48, 3, 3.4, 3), INK.rome, { tone: 1 }).paint(ellipse(57, 14, 3.4, 3.8), team, { tone: 1.3 });
}
export const MINGIC = [[INK.ming, ming], [INK.chenhan, chenhan], [INK.zhangwu, zhangwu]];

// 진우량의 큰 배. 붉은 옻을 칠한 세 층 누각에 말이 달릴 길을 내고, 노 상자를 쇠로 쌌다고 『명사』에 적혀 있다.
export function towerShip(p, team, general, { foam, oars, pennant, flat, planks }) {
  foam(p, 5, 92);
  if (general) pennant(p, team, 90, 4, 50, 1);
  p.paint(limb(15, 3, 1.8, 15, 50, 2), INK.leather, { tone: 0.5 });
  p.paint(curve([[4, 6], [27, 8], [30, 24], [27, 40], [4, 39], [6, 22]], { round: 0.4 }), INK.cream, { tone: 0, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -1.2 : 0.1) }).paint(limb(4, 6, 1.4, 27, 8, 1.4), team, { tone: 0.5 });
  const tier = (x, y, w, h) => {
    p.paint(flat(x, y, w, h), INK.rome, { tone: 0.5, detail: (px) => (Math.floor(px - x) % 9 === 0 ? -1.3 : 0.1) });
    for (let wx = x + 3; wx < x + w - 4; wx += 9) p.dot(INK.black, 0, wx, y + h - 7, 4, 5).dot(INK.yellow, 3, wx + 1, y + h - 5, 2, 2);
    p.paint(limb(x - 3, y, 1.8, x + w + 3, y, 1.8), INK.bronze, { tone: 0.6 });
  };
  tier(44, 12, 28, 10); tier(38, 24, 40, 11); tier(31, 37, 53, 12);
  p.paint(shape([[38, 12], [46, 4], [70, 4], [78, 12]], { round: 0.2 }), INK.black, { tone: 0.9 }).paint(limb(45, 4, 1.6, 71, 4, 1.6), INK.bronze, { tone: 1 });
  p.paint(limb(6, 51, 2, 91, 51, 2), team, { tone: 0.8 });
  p.paint(curve([[1, 52], [8, 58], [88, 57], [97, 47], [94, 65], [84, 80], [74, 85], [20, 85], [8, 79]], { round: 0.6 }), INK.rome, { tone: -0.3, detail: planks });
  p.paint(limb(12, 68, 4.4, 84, 68, 4.4), INK.iron, { tone: 0.3, detail: (x) => (Math.floor(x) % 8 === 0 ? 1.4 : 0) });
  p.paint(ellipse(88, 62, 4, 3.4), INK.cream, { tone: 1 }).paint(ellipse(89, 62, 1.8, 2), INK.black);
  oars(p, 20, 78, 9, 71);
}
