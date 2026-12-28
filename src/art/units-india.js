import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { arm, cape, drawnBow, face, legs, scales } from './unit-parts.js';
import { KARNATA } from './units-krishnadevaraya.js';
import { TAMILAKAM } from './units-rajendra.js';
import { GUPTA } from './units-samudragupta.js';
import { chariot as car } from './units-nile.js';

// 찬드라굽타 편의 군사들. 네아르코스와 메가스테네스가 적은 사람 키만 한 활과 좁고 긴 쇠가죽 방패, 폭 넓은 두 손 칼을 따랐다.
// 터번의 매듭과 귀걸이, 넓은 목걸이는 마우리아와 숭가 때의 돌사람을 참고했고 진영의 구별은 게임용 각색이다.
export const INDIC = new Set([INK.maurya, INK.nanda, INK.vijaya, INK.ummattur, INK.gajapati, ...TAMILAKAM.map(([ink]) => ink), ...GUPTA.map(([ink]) => ink)]);

const wound = (x, y) => (Math.floor(y + x * 0.45 + 40) % 6 < 1.4 ? -1.4 : 0.3);
const pleat = (x) => (Math.floor(x) % 5 === 0 ? -1.1 : 0.2);
const ring = (p, ink = INK.bronze) => p.paint(ellipse(34, 45, 3, 4.4), ink, { tone: 1 }).paint(ellipse(34, 45, 1, 1.8), INK.rome, { tone: 0.6 });
const locks = (p) => p.paint(curve([[29, 26], [23, 36], [24, 50], [33, 54], [38, 45], [38, 28]]), INK.hair, { tone: 0.3, detail: (x, y) => (Math.floor(y + x * 0.3) % 5 === 0 ? -1 : 0.2) });

// 감아올린 천을 앞에서 공처럼 묶은 터번. 장수는 보석과 공작 깃을 꽂는다.
function knot(p, team, general) {
  locks(p);
  if (general) for (const [x, turn] of [[33, -26], [40, -10]]) { p.paint(ellipse(x, 4, 3.6, 9, turn), INK.leaf, { tone: 0.6, detail: (px, py) => (Math.floor(px + py) % 3 === 0 ? -1 : 0.3) }); p.paint(ellipse(x - (turn === -26 ? 3 : 1), 0, 2.4, 3), INK.bronze, { tone: 1 }).paint(ellipse(x - (turn === -26 ? 3 : 1), 0, 1.2, 1.6), INK.pompey, { tone: -0.4 }); }
  p.paint(curve([[24, 29], [23, 17], [33, 8], [52, 6], [67, 13], [71, 24], [68, 28], [50, 25], [36, 29]]), general ? INK.snow : team, { tone: 0.4, detail: wound });
  p.paint(ellipse(63, 10, 8, 7.4), general ? team : INK.cream, { tone: 0.6, detail: wound });
  p.paint(limb(27, 27.6, 2, 69, 26, 2), general ? INK.bronze : INK.cream, { tone: 0.9 });
  if (general) p.paint(ellipse(52, 19, 3.4, 4), INK.bronze, { tone: 1.2 }).paint(ellipse(52, 19, 1.7, 2.2), INK.rome, { tone: 1 });
  ring(p);
}
// 옆으로 상투를 틀고 띠를 맨 난다의 군사. 장수는 부채처럼 펼친 금관을 쓴다.
function fan(p, team, general) {
  locks(p);
  if (general) {
    p.paint(curve([[25, 28], [26, 17], [36, 10], [56, 10], [67, 16], [70, 26], [52, 24], [38, 28]]), team, { tone: 0.4, detail: wound });
    p.paint(curve([[31, 15], [28, 5], [36, 0], [47, -2], [58, 0], [67, 6], [63, 15], [47, 13]]), INK.bronze, { tone: 0.8, detail: (x, y) => (Math.floor(Math.atan2(y - 22, x - 47) * 9) % 2 ? -1.2 : 0.5) });
    for (const [x, y] of [[33, 6], [47, 1], [62, 7]]) p.paint(ellipse(x, y, 2.2, 2.2), INK.rome, { tone: 1 });
    p.paint(limb(27, 27, 2.6, 69, 25, 2.6), INK.bronze, { tone: 1 });
  } else {
    p.paint(ellipse(33, 9, 8, 7.6), INK.hair, { tone: 0.7, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1 : 0.2) }).paint(limb(35, 15, 2, 42, 11, 2), team, { tone: 0.8 });
    p.paint(curve([[25, 30], [26, 16], [37, 8], [55, 8], [66, 15], [68, 27], [52, 24], [38, 29]]), INK.hair, { tone: 0.5, detail: (x, y) => (Math.floor(x - y * 0.4 + 40) % 5 === 0 ? -1 : 0.2) });
    p.paint(limb(27, 27, 2.8, 68, 25, 2.8), team, { tone: 0.8 });
  }
  ring(p, INK.cream);
}
const HATS = new Map([[INK.maurya, knot], [INK.nanda, fan], ...KARNATA, ...TAMILAKAM, ...GUPTA]);
export const indicHat = (p, team, general) => HATS.get(team)(p, team, general);

// 허리에 두른 흰 천과 어깨에 걸친 띠. 장수는 누빈 갑옷에 넓은 금목걸이를 건다.
function torso(p, team, general) {
  p.paint(curve([[34, 63], [62, 63], [68, 77], [58, 81], [48, 76], [38, 81], [28, 77]]), INK.snow, { tone: 0.2, detail: pleat });
  p.paint(shape([[45, 65], [53, 65], [56, 81], [44, 79]], { round: 0.3 }), team, { tone: 0.5, detail: pleat });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 67], [34, 67], [32, 57]]), general ? team : INK.skin, { tone: 0.3, detail: general ? scales : undefined });
  if (!general) p.paint(limb(38, 49, 2.8, 60, 65, 2.8), team, { tone: 0.6, detail: wound });
  p.paint(limb(33, 66, 2.8, 63, 66, 2.8), team, { tone: 0.8 }).paint(ellipse(48, 66, 3.2, 2.8), INK.bronze, { tone: 1 });
  p.paint(curve([[37, 47], [48, 45], [59, 47], [56, 53], [48, 56], [40, 53]]), INK.bronze, { tone: general ? 1 : 0.4, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.3 : 0.3) });
}
const hideMark = (x, y) => (Math.sin(x * 0.6 + 2) * Math.cos(y * 0.36) > 0.3 ? -2 : 0.3);
// 몸만큼 좁고 키만큼 긴 쇠가죽 방패
function shield(p, team, x, y) {
  p.paint(shape([[x - 11, y - 21], [x, y - 25], [x + 11, y - 21], [x + 10, y + 19], [x, y + 23], [x - 10, y + 19]], { round: 0.5 }), team, { tone: 0.4 });
  p.paint(shape([[x - 8, y - 18], [x, y - 21], [x + 8, y - 18], [x + 7, y + 16], [x, y + 19], [x - 7, y + 16]], { round: 0.5 }), INK.cream, { tone: 0.5, detail: hideMark });
  p.paint(ellipse(x, y - 1, 3.6, 3.6), INK.bronze, { tone: 1 });
}
const limbInk = (team, general) => (general ? team : INK.skin);

function infantry(p, team, general) {
  if (general) cape(p, team);
  legs(p);
  torso(p, team, general);
  // 끝이 넓은 두 손 칼
  p.paint(limb(76, 66, 2.2, 77, 54, 2.2), INK.leather, { tone: 0.6 }).paint(limb(71, 54, 2, 83, 53, 2), INK.bronze, { tone: 1 });
  p.paint(curve([[74, 53], [73, 30], [71, 16], [77, 6], [85, 14], [82, 30], [80, 52]], { round: 0.6 }), INK.steel, { tone: 0.6 }).line(INK.steel, 1, 77, 14, 77, 50, 1);
  face(p);
  indicHat(p, team, general);
  arm(p, limbInk(team, general), [62, 53], [76, 60]);
  shield(p, team, 28, 60);
}
function spear(p, team, general) {
  if (general) cape(p, team);
  legs(p);
  torso(p, team, general);
  face(p);
  indicHat(p, team, general);
  p.paint(limb(3, 74, 1.9, 88, 25, 1.7), INK.bamboo, { tone: 0.6 }).paint(shape([[96, 20], [90, 29], [82, 32], [84, 23]], { round: 0.8 }), INK.steel, { tone: 0.6 }).paint(ellipse(80, 29.5, 3.2, 3.2), team, { tone: 0.6 });
  shield(p, team, 34, 62);
  arm(p, limbInk(team, general), [61, 53], [68, 38]);
}
// 아래 끝을 땅에 대고 당기는, 사람 키만 한 대나무 활
function archer(p, team, general) {
  if (general) cape(p, team);
  p.paint(limb(25, 47, 6, 34, 67, 5), INK.bamboo, { tone: 0.2 });
  for (const [x, y] of [[17, 35], [22, 33], [27, 34]]) p.line(INK.bamboo, 3, x, y, x + 3, y + 10, 1).paint(ellipse(x, y, 2.4, 4), INK.cream);
  legs(p);
  torso(p, team, general);
  face(p);
  indicHat(p, team, general);
  const [x, y] = drawnBow(p, 82, 47, -5, { size: 1.42, wood: INK.bamboo, tips: team });
  p.paint(limb(37, 54, 5.6, x, y + 1, 4.4), limbInk(team, general), { tone: -0.2 }).paint(ellipse(x, y, 4.2, 4), INK.skin, { tone: 0.4 });
  arm(p, limbInk(team, general), [62, 53], [81, 48]);
}
// 마부와 활잡이가 함께 타는 전차
function chariot(p, team, general) {
  car(p, team, general, {
    riders() {
      p.place(0.5, 9, 9.5);
      torso(p, team, false);
      face(p);
      indicHat(p, team, false);
      arm(p, INK.skin, [62, 53], [80, 58]);
      p.place(0.58, -10, 6);
      torso(p, team, general);
      face(p);
      indicHat(p, team, general);
      const [x, y] = drawnBow(p, 82, 51, -6, { size: 0.95, wood: INK.bamboo, tips: team });
      p.paint(limb(37, 54, 5.4, x, y + 1, 4.2), limbInk(team, general), { tone: -0.2 }).paint(ellipse(x, y, 4, 4), INK.skin, { tone: 0.4 });
      arm(p, limbInk(team, general), [62, 53], [81, 51]);
      p.place();
    },
  });
}
export const indic = { infantry, spear, archer, chariot };
