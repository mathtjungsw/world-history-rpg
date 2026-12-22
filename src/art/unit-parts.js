import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 여러 부대가 함께 쓰는 얼굴과 몸, 말

// 갑옷 미늘 무늬
export const scales = (x, y) => {
  const row = Math.floor(y / 5);
  if (y % 5 < 1) return -1.4;
  return (x + (row % 2) * 3) % 6 < 1 ? -1 : 0.25;
};

export function face(p) {
  p.paint(ellipse(49, 33, 17, 15.5), INK.skin, { tone: 0.85, contrast: 2.4 });
  for (const x of [48, 59]) {
    p.dot(INK.hair, -1, x, 33, 4, 7).dot(INK.cream, 4, x + 2, 34, 1, 2);
    p.line(INK.hair, 0, x - 1, 29, x + 4, 30, 2);
  }
  p.dot(INK.skin, 0, 54, 43, 5, 1).dot(INK.skin, 1, 57, 39, 2, 1);
}

export function cape(p, team) {
  p.paint(curve([[38, 47], [26, 54], [16, 72], [14, 83], [28, 81], [40, 78], [46, 60]]), team, {
    tone: -0.6,
    detail: (x) => (Math.floor(x + 2) % 8 < 2 ? -0.9 : 0),
  });
}

export function legs(p) {
  p.paint(limb(40, 72, 5.5, 39, 80, 5), INK.leather, { tone: -0.5 });
  p.paint(limb(56, 72, 5.5, 57, 80, 5), INK.leather);
  p.paint(ellipse(41, 83, 7.5, 3.8), INK.black).paint(ellipse(59, 83, 7.5, 3.8), INK.black, { tone: 0.4 });
}

export function body(p, team, armor) {
  p.paint(curve([[33, 65], [63, 65], [68, 77], [58, 79], [48, 77], [38, 79], [28, 77]]), team, {
    detail: (x) => (Math.floor(x) % 7 === 0 ? -1.1 : 0),
  });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 68], [34, 68], [32, 57]]), armor, { detail: scales });
  p.paint(limb(33, 67, 2.4, 63, 67, 2.4), INK.leather).paint(ellipse(48, 67, 3.2, 3), INK.bronze);
  // 목에 두른 천
  p.paint(limb(37, 48, 3.4, 59, 48, 3.4), team, { tone: 0.5 });
}

export function arm(p, team, [x1, y1], [x2, y2]) {
  p.paint(limb(x1, y1, 6, x2, y2, 4.6), team);
  p.paint(ellipse(x2, y2, 4.4, 4.2), INK.skin, { tone: 0.4 });
}

// 안장 덮개를 얹은 말. socks를 주면 발목에 그 색 털이 난다.
export function horse(p, team, coat, { mane = INK.hair, socks, cloth = team } = {}) {
  const leg = (x1, y1, x2, y2, tone) => {
    p.paint(limb(x1, y1, 5.5, x2, y2, 3.2), coat, { tone });
    p.paint(limb(x2, y2, 3.4, x2 + 1, 83, 3), coat, { tone });
    p.paint(ellipse(x2 + 2, 84, 4.4, 2.8), INK.black);
    if (socks) p.paint(limb(x2 + 0.6, 78, 3.6, x2 + 1, 82, 3.4), socks, { tone: tone + 0.6 });
  };
  p.paint(curve([[20, 52], [9, 55], [3, 68], [6, 79], [11, 70], [17, 64], [23, 62]]), mane, { tone: 0.5 });
  leg(30, 68, 25, 77, -0.9);
  leg(64, 68, 70, 76, -0.9);
  p.paint(ellipse(44, 61, 27, 13), coat);
  leg(24, 66, 17, 77, 0);
  leg(58, 68, 57, 77, 0);
  // 목과 머리
  p.paint(limb(62, 56, 10, 74, 39, 7), coat);
  p.paint(limb(75, 36, 7.4, 87, 46, 5), coat, { tone: 0.2 });
  p.paint(shape([[70, 32], [71, 21], [77, 29]]), coat).paint(shape([[77, 31], [80, 21], [83, 32]]), coat);
  p.paint(curve([[72, 26], [62, 34], [54, 46], [55, 53], [62, 48], [69, 40], [75, 32]]), mane, { tone: 0.5 });
  p.dot(INK.hair, -1, 79, 36, 3, 4).dot(INK.cream, 4, 80, 36).dot(INK.hair, -1, 89, 45, 2, 2);
  p.line(INK.bronze, 3, 74, 43, 86, 40, 2).line(INK.leather, 3, 84, 49, 56, 53, 2);
  // 안장 덮개
  p.paint(curve([[28, 48], [54, 48], [56, 63], [50, 71], [32, 71], [26, 63]]), cloth, { tone: 0.1 });
  p.line(INK.bronze, 4, 30, 68, 52, 68, 2);
}

// 양 끝이 바깥으로 휜 활에 화살을 메겨 힘껏 당긴 모습. (x, y)는 활을 쥔 자리, turn은 겨눈 각도다.
export function drawnBow(p, x, y, turn, { size = 1, wood = INK.bronze, tips = wood } = {}) {
  const angle = (turn * Math.PI) / 180;
  const at = (along, across) => [x + (along * Math.cos(angle) - across * Math.sin(angle)) * size, y + (along * Math.sin(angle) + across * Math.cos(angle)) * size];
  const hand = at(-25, 0);
  const bow = [[-5, -24], [-8, -18], [-3, -9], [0, 0], [-3, 9], [-8, 18], [-5, 24]].map(([along, across]) => at(along, across));
  p.line(INK.cream, 4, ...bow[1], ...hand).line(INK.cream, 4, ...hand, ...bow[5]);
  bow.slice(1).forEach((to, i) => p.paint(limb(...bow[i], 2.4 * size, ...to, 2.4 * size), i === 0 || i === 5 ? tips : wood, { edge: false, tone: 0.6 }));
  p.line(INK.cream, 3, ...at(-27, 0), ...at(8, 0), 2).paint(shape([at(14, 0), at(6, -4), at(6, 4)], { round: 0 }), INK.steel, { tone: 0.6 });
  return hand;
}
