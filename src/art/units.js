import { INK } from './palette.js';
import { Pixels, curve, ellipse, limb, shape } from './pixels.js';

// 유닛은 오른쪽을 보도록 그리고, 상대 진영은 좌우를 뒤집는다.
// 발끝은 y=85 근처에 맞춰 아래쪽 병력 막대와 겹치지 않게 한다.

// 갑옷 미늘 무늬
const scales = (x, y) => {
  const row = Math.floor(y / 5);
  if (y % 5 < 1) return -1.4;
  return (x + (row % 2) * 3) % 6 < 1 ? -1 : 0.25;
};

function face(p) {
  p.paint(ellipse(49, 33, 17, 15.5), INK.skin, { tone: 0.85, contrast: 2.4 });
  for (const x of [48, 59]) {
    p.dot(INK.hair, -1, x, 33, 4, 7).dot(INK.cream, 4, x + 2, 34, 1, 2);
    p.line(INK.hair, 0, x - 1, 29, x + 4, 30, 2);
  }
  p.dot(INK.skin, 0, 54, 43, 5, 1).dot(INK.skin, 1, 57, 39, 2, 1);
}

function helmet(p, team, general) {
  if (general) {
    p.paint(curve([[44, 12], [36, 4], [22, 4], [10, 14], [8, 26], [15, 20], [24, 16], [34, 17]], { round: 0.5 }), team, {
      detail: (x, y) => (Math.floor(x + y) % 7 === 0 ? -1.2 : 0.2),
    });
  }
  p.paint(curve([[27, 27], [27, 42], [32, 50], [40, 49], [38, 38], [40, 28]]), INK.iron, { detail: scales });
  p.paint(ellipse(47, 25, 20.5, 17), INK.iron, { clip: (x, y) => y < 29, detail: (x) => (Math.floor(x + 1) % 9 === 0 ? -1.2 : 0) });
  p.paint(limb(28, 29, 2.6, 67, 28, 2.6), INK.bronze);
  if (general) {
    p.paint(limb(46, 9, 3.2, 46, 5, 2.2), INK.bronze);
    p.paint(ellipse(58, 23, 4, 4), INK.bronze, { tone: 0.6 });
  } else {
    p.paint(ellipse(46, 7, 5, 4.5), team);
  }
}

function headband(p, team, general) {
  p.paint(ellipse(45, 8, 6.5, 6), INK.hair);
  p.paint(ellipse(46, 26, 20, 17), INK.hair, { clip: (x, y) => y < 30 - (x - 46) * 0.12 || x < 35, tone: 0.3 });
  p.paint(limb(44, 13, 2.4, 49, 12, 2.4), general ? INK.bronze : team);
  p.paint(curve([[30, 27], [18, 30], [10, 40], [16, 40], [24, 36], [31, 33]]), team);
  p.paint(limb(28, 28, 3, 66, 27, 3), team, { tone: 0.4 });
}

function cape(p, team) {
  p.paint(curve([[38, 47], [26, 54], [16, 72], [14, 83], [28, 81], [40, 78], [46, 60]]), team, {
    tone: -0.6,
    detail: (x) => (Math.floor(x + 2) % 8 < 2 ? -0.9 : 0),
  });
}

function legs(p) {
  p.paint(limb(40, 72, 5.5, 39, 80, 5), INK.leather, { tone: -0.5 });
  p.paint(limb(56, 72, 5.5, 57, 80, 5), INK.leather);
  p.paint(ellipse(41, 83, 7.5, 3.8), INK.black).paint(ellipse(59, 83, 7.5, 3.8), INK.black, { tone: 0.4 });
}

function body(p, team, armor) {
  p.paint(curve([[33, 65], [63, 65], [68, 77], [58, 79], [48, 77], [38, 79], [28, 77]]), team, {
    detail: (x) => (Math.floor(x) % 7 === 0 ? -1.1 : 0),
  });
  p.paint(curve([[36, 47], [60, 47], [64, 57], [62, 68], [34, 68], [32, 57]]), armor, { detail: scales });
  p.paint(limb(33, 67, 2.4, 63, 67, 2.4), INK.leather).paint(ellipse(48, 67, 3.2, 3), INK.bronze);
  // 목에 두른 천
  p.paint(limb(37, 48, 3.4, 59, 48, 3.4), team, { tone: 0.5 });
}

function arm(p, team, [x1, y1], [x2, y2]) {
  p.paint(limb(x1, y1, 6, x2, y2, 4.6), team);
  p.paint(ellipse(x2, y2, 4.4, 4.2), INK.skin, { tone: 0.4 });
}

function infantry(p, team, general) {
  if (general) cape(p, team);
  legs(p);
  body(p, team, general ? INK.bronze : INK.iron);
  // 창
  p.paint(limb(77, 20, 1.7, 77, 84, 1.7), INK.leather, { tone: 0.8 });
  p.paint(ellipse(77, 21, 4.5, 5), team);
  p.paint(shape([[77, 1], [82, 11], [79, 18], [75, 18], [72, 11]], { round: 0.9 }), INK.steel);
  face(p);
  helmet(p, team, general);
  arm(p, team, [62, 53], [76, 60]);
  // 방패
  p.paint(ellipse(30, 63, 14, 16), INK.bronze);
  p.paint(ellipse(30, 63, 11, 13), team, { tone: 0.3 });
  p.paint(ellipse(30, 63, 4.4, 4.8), INK.bronze, { tone: 0.5 });
}

function archer(p, team, general) {
  if (general) cape(p, team);
  // 화살통
  p.paint(limb(25, 47, 6, 34, 67, 5), INK.leather);
  for (const [x, y] of [[17, 35], [22, 33], [27, 34]]) {
    p.line(INK.leather, 3, x, y, x + 3, y + 10, 1);
    p.paint(ellipse(x, y, 2.4, 4), INK.cream);
  }
  legs(p);
  body(p, team, INK.leather);
  arm(p, team, [36, 54], [57, 59]);
  face(p);
  headband(p, team, general);
  // 활과 화살
  const bow = [[73, 24], [82, 33], [86, 45], [86, 57], [82, 69], [73, 78]];
  p.line(INK.cream, 4, 73, 25, 60, 57).line(INK.cream, 4, 60, 57, 73, 77);
  bow.slice(1).forEach(([x, y], i) => p.paint(limb(bow[i][0], bow[i][1], 2.6, x, y, 2.6), INK.bronze, { edge: false }));
  p.line(INK.cream, 3, 58, 56, 90, 51, 2);
  p.paint(shape([[95, 50], [87, 47], [88, 55]], { round: 0 }), INK.steel, { tone: 0.5 });
  arm(p, team, [62, 53], [83, 52]);
}

function cavalry(p, team, general) {
  const coat = general ? INK.black : INK.horse;
  const leg = (x1, y1, x2, y2, tone) => {
    p.paint(limb(x1, y1, 5.5, x2, y2, 3.2), coat, { tone });
    p.paint(limb(x2, y2, 3.4, x2 + 1, 83, 3), coat, { tone });
    p.paint(ellipse(x2 + 2, 84, 4.4, 2.8), INK.black);
  };
  p.paint(curve([[20, 52], [9, 55], [3, 68], [6, 79], [11, 70], [17, 64], [23, 62]]), INK.hair, { tone: 0.5 });
  leg(30, 68, 25, 77, -0.9);
  leg(64, 68, 70, 76, -0.9);
  p.paint(ellipse(44, 61, 27, 13), coat);
  leg(24, 66, 17, 77, 0);
  leg(58, 68, 57, 77, 0);
  // 목과 머리
  p.paint(limb(62, 56, 10, 74, 39, 7), coat);
  p.paint(limb(75, 36, 7.4, 87, 46, 5), coat, { tone: 0.2 });
  p.paint(shape([[70, 32], [71, 21], [77, 29]]), coat).paint(shape([[77, 31], [80, 21], [83, 32]]), coat);
  p.paint(curve([[72, 26], [62, 34], [54, 46], [55, 53], [62, 48], [69, 40], [75, 32]]), INK.hair, { tone: 0.5 });
  p.dot(INK.hair, -1, 79, 36, 3, 4).dot(INK.cream, 4, 80, 36).dot(INK.hair, -1, 89, 45, 2, 2);
  p.line(INK.bronze, 3, 74, 43, 86, 40, 2).line(INK.leather, 3, 84, 49, 56, 53, 2);
  // 안장 덮개
  p.paint(curve([[28, 48], [54, 48], [56, 63], [50, 71], [32, 71], [26, 63]]), team, { tone: 0.1 });
  p.line(INK.bronze, 4, 30, 68, 52, 68, 2);

  p.place(0.74, 5, 0);
  if (general) cape(p, team);
  body(p, team, general ? INK.bronze : INK.iron);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.5 });
  p.place(0.74, 5, 0);
  face(p);
  helmet(p, team, general);
  p.place();
  // 긴 창
  p.paint(limb(28, 58, 1.7, 86, 20, 1.7), INK.leather, { tone: 0.8 });
  p.paint(ellipse(83, 22, 4, 4), team);
  p.paint(shape([[95, 13], [90, 23], [84, 21], [87, 15]], { round: 0.8 }), INK.steel);
  arm(p.place(0.74, 5, 0), team, [58, 53], [66, 60]);
  p.place();
}

const DRAW = { infantry, archer, cavalry };

export function drawUnit(side, type, general) {
  const p = new Pixels({ mirror: side !== 'han' });
  DRAW[type](p, INK[side], general);
  return p.finish(1).shadow(46, 85, type === 'cavalry' ? 40 : 30, 5, INK.black);
}

// 산 위에 세운 깃발
export function drawFlag(side) {
  const p = new Pixels();
  for (const [x, y] of [[62, 14], [22, 24], [42, 6]]) {
    p.paint(limb(x, y, 1.8, x, y + 58, 1.8), INK.leather, { tone: 0.8 });
    p.paint(curve([[x + 2, y + 3], [x + 14, y + 1], [x + 27, y + 5], [x + 24, y + 14], [x + 27, y + 24], [x + 14, y + 21], [x + 2, y + 24]], { round: 0.5 }), INK[side], {
      detail: (px) => (Math.floor(px) % 8 < 2 ? -0.9 : 0),
    });
    p.paint(ellipse(x, y - 1, 3, 3), INK.bronze, { tone: 0.6 });
  }
  return p.finish(1);
}

// 부대가 아닌 사람
const PEOPLE = {
  // 훗날의 혜제와 노원공주
  children(p) {
    const child = (x, y, size, ink) => {
      const at = (dx, dy) => [x + dx * size, y + dy * size];
      p.paint(curve([at(-9, 22), at(9, 22), at(14, 46), at(0, 49), at(-14, 46)]), ink, { detail: (px) => (Math.floor(px) % 7 === 0 ? -1 : 0) });
      for (const side of [-1, 1]) {
        p.paint(limb(...at(side * 9, 26), 4 * size, ...at(side * 13, 37), 3.4 * size), ink, { tone: 0.3 });
        p.paint(ellipse(...at(side * 10, -9), 5.5 * size, 5 * size), INK.hair, { tone: 0.5 });
      }
      p.paint(ellipse(...at(0, 7), 15 * size, 14 * size), INK.skin, { tone: 0.8 });
      p.paint(ellipse(...at(0, 1), 15.5 * size, 12 * size), INK.hair, { clip: (px, py) => py < y + 1 * size, tone: 0.4 });
      for (const side of [-1, 1]) p.dot(INK.hair, -1, Math.round(x + side * 6 * size) - 1, Math.round(y + 7 * size), 3, 4);
      p.dot(INK.skin, 0, Math.round(x) - 2, Math.round(y + 15 * size), 4, 1);
      p.paint(limb(...at(-8, 31), 2 * size, ...at(8, 31), 2 * size), INK.bronze);
    };
    child(32, 26, 1.1, INK.han);
    child(65, 36, 0.95, INK.cream);
  },
};

export function drawPerson(name) {
  const p = new Pixels();
  PEOPLE[name](p);
  return p.finish(1).shadow(48, 82, 34, 5, INK.black);
}
