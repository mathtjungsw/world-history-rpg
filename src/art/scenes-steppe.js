import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, camp, flakes, ridge, sky, starry, tent, waves } from './scene-parts.js';
import { flat } from './terrain.js';

// 칭기즈 칸 편의 배경

const field = (p, top, ink = INK.grass, tone = -0.4) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 2) - 0.5) * 2 });

// 펠트를 두른 둥근 천막. (x, y)는 바닥의 가운데다.
function ger(p, x, y, size, team = INK.mongol, tone = 0) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(shape([at(-17, -12), at(17, -12), at(18, 0), at(-18, 0)], { round: 0.4 }), INK.cream, { tone: tone + 0.1, detail: (px) => (Math.floor(px) % 6 === 0 ? -0.8 : 0) });
  p.paint(curve([at(-19, -11), at(-12, -19), at(-3, -23), at(3, -23), at(12, -19), at(19, -11), at(0, -9)], { round: 0.6 }), INK.cream, { tone: tone + 0.6 });
  p.paint(limb(...at(-17, -7), 1 * size, ...at(17, -7), 1 * size), team, { tone: tone + 0.4 });
  p.paint(shape([at(-4, -11), at(4, -11), at(4, 0), at(-4, 0)], { round: 0 }), INK.rome, { tone: tone - 0.4 });
  p.paint(ellipse(...at(0, -23), 4 * size, 1.8 * size), INK.leather, { tone });
}

// 풀을 뜯는 말
export function grazing(p, x, y, size, coat, tone = 0) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const dx of [-7, -4, 5, 8]) p.paint(limb(...at(dx, -6), 1.5 * size, ...at(dx, 0), 1.1 * size), coat, { tone: tone - 0.4 });
  p.paint(ellipse(...at(0, -8), 10 * size, 4.6 * size), coat, { tone });
  p.paint(limb(...at(9, -9), 2.8 * size, ...at(15, -2), 1.8 * size), coat, { tone: tone + 0.3 }).paint(limb(...at(-10, -9), 1.2 * size, ...at(-12, -2), 1.4 * size), INK.hair, { tone: 0.4 });
}

// 달리는 기마병
export function rider(p, x, y, size, team, coat = INK.horse) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const [a, b] of [[-7, -13], [-4, -8], [6, 12], [8, 15]]) p.paint(limb(...at(a, -6), 1.5 * size, ...at(b, 0), 1.1 * size), coat, { tone: -0.3 });
  p.paint(ellipse(...at(0, -8), 10 * size, 4.4 * size), coat).paint(limb(...at(8, -10), 2.8 * size, ...at(15, -15), 2.2 * size), coat, { tone: 0.3 });
  p.paint(limb(...at(0, -18), 3 * size, ...at(0, -11), 3.4 * size), team, { tone: 0.4 }).paint(ellipse(...at(1, -23), 2.7 * size, 2.7 * size), INK.skin, { tone: 0.4 }).paint(ellipse(...at(0.6, -25), 3.2 * size, 1.9 * size), INK.leather, { tone: 0.4 });
}

// 둥근 테에 흰 말총을 늘어뜨린 깃발
function tails(p, x, y, height, size) {
  p.paint(limb(x, y, 1.3 * size, x, y + height, 1.3 * size), INK.leather, { tone: 0.7 }).paint(shape([[x, y - 8 * size], [x + 3 * size, y - 1], [x, y + 3 * size], [x - 3 * size, y - 1]], { round: 0.8 }), INK.bronze, { tone: 1 });
  for (const dx of [-7, -3.5, 0, 3.5, 7]) p.paint(limb(x + dx * 0.8 * size, y + 6 * size, 1.9 * size, x + dx * 1.2 * size, y + 19 * size, 1.2 * size), INK.snow, { tone: Math.abs(dx) === 3.5 ? -0.3 : 0.6 });
  p.paint(limb(x - 6 * size, y + 5 * size, 1.8 * size, x + 6 * size, y + 5 * size, 1.8 * size), INK.bronze, { tone: 0.8 });
}

const bonfire = (p, x, y, size) => {
  p.paint(limb(x - 6 * size, y, 1.4 * size, x + 6 * size, y - 1, 1.4 * size), INK.leather, { tone: 0.2 });
  p.paint(curve([[x - 6 * size, y - 1], [x - 5 * size, y - 9 * size], [x - 1 * size, y - 19 * size], [x + 3 * size, y - 11 * size], [x + 6 * size, y - 8 * size], [x + 5 * size, y - 1]]), INK.dawn, { tone: 1.4 });
  p.paint(ellipse(x, y - 5 * size, 2.6 * size, 4.4 * size), INK.dawn, { tone: 3, edge: false });
};

export const STEPPE = {
  // 천막과 말 떼가 있는 여름 초원
  steppe() {
    const p = sky(INK.water, (y) => 3 + y / 34);
    for (const [x, y, w] of [[24, 16, 13], [34, 19, 10], [66, 25, 12]]) p.paint(ellipse(x, y, w, w * 0.32), INK.snow, { tone: 0.7, edge: false });
    ridge(p, INK.far, 50, 14, 5, 0.9);
    field(p, 48);
    p.paint(curve([[62, 48], [66, 56], [52, 62], [40, 72], [46, 82], [70, 100], [30, 100], [24, 80], [34, 64], [54, 56], [58, 48]]), INK.water, { tone: 0.6, detail: (x, y) => (cloud(x * 0.5, y * 2.4, 8, 5) - 0.5) * 2.4 });
    ger(p, 28, 62, 0.62);
    ger(p, 74, 72, 0.85);
    grazing(p, 48, 58, 0.55, INK.horse);
    grazing(p, 18, 78, 0.85, INK.cream);
    grazing(p, 34, 90, 0.95, INK.horse);
    return p;
  },
  // 화덕이 타는 천막 안
  ger() {
    const p = sky(INK.leather, () => 1);
    p.paint(flat(0, 0, SIZE, 70), INK.cream, { tone: -1.5, edge: false, detail: (x, y) => 1.5 - Math.hypot(x - 48, y - 56) / 32 });
    // 천장의 살과 벽의 격자
    for (let i = -6; i <= 6; i += 1) p.paint(limb(48 + i * 2, 4, 1.1, 48 + i * 11, 40, 1.4), INK.rome, { tone: -0.2 });
    p.paint(ellipse(48, 3, 14, 5), INK.water, { tone: 1.6 }).paint(limb(35, 4, 1.4, 61, 4, 1.4), INK.rome, { tone: 0.2 });
    p.paint(flat(0, 38, SIZE, 4), INK.mongol, { tone: 0.2, detail: (x) => (Math.floor(x) % 8 < 2 ? 1.6 : 0) });
    for (let x = -30; x < 110; x += 9) p.line(INK.leather, 2, x, 42, x + 28, 70, 1).line(INK.leather, 1, x + 28, 42, x, 70, 1);
    p.paint(flat(0, 70, SIZE, 26), INK.rome, { tone: -1.1, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 4 === 0 ? 1.3 : 0) });
    for (const x of [32, 64]) p.paint(limb(x, 14, 1.7, x, 72, 1.9), INK.bronze, { tone: 0.2 });
    p.paint(flat(12, 54, 16, 15), INK.mongol, { tone: 0.1 }).paint(flat(12, 58, 16, 2), INK.bronze, { tone: 0.6 }).paint(flat(68, 56, 17, 13), INK.rome, { tone: 0.4 }).paint(ellipse(76, 62, 3, 3), INK.bronze, { tone: 0.8 });
    // 솥을 건 화덕
    bonfire(p, 48, 82, 0.95);
    p.paint(limb(37, 84, 1.3, 40, 66, 1.3), INK.iron).paint(limb(59, 84, 1.3, 56, 66, 1.3), INK.iron);
    p.paint(ellipse(48, 63, 11, 7), INK.iron, { tone: 0.3 }).paint(ellipse(48, 58, 11, 2.6), INK.cream, { tone: 0.9 });
    return p;
  },
  // 어린 테무친을 숨겨 준 부르칸 산
  burkhan() {
    const p = sky(INK.far, (y) => 1.8 + y / 34);
    p.paint(curve([[-6, 70], [14, 46], [28, 32], [42, 15], [50, 12], [58, 20], [70, 36], [84, 48], [104, 68], [104, 90], [-6, 90]], { round: 0.7 }), INK.rock, { tone: -0.1, detail: (x, y) => (cloud(x + y * 0.6, y, 10, 8) - 0.5) * 2.4 });
    p.paint(curve([[33, 27], [42, 15], [50, 12], [58, 20], [65, 30], [57, 28], [52, 34], [46, 27], [40, 33]]), INK.snow, { tone: 0.5 });
    ridge(p, INK.leaf, 70, 18, 7, -0.3);
    field(p, 74, INK.grass, -0.8);
    for (const [x, y, size] of [[10, 80, 1.1], [22, 76, 0.8], [33, 73, 0.6], [68, 74, 0.7], [79, 78, 0.95], [89, 84, 1.2]]) {
      p.paint(limb(x, y - 4 * size, 1.4 * size, x, y + 3 * size, 1.6 * size), INK.leather, { tone: -0.4 });
      for (const [dy, w] of [[0, 9], [-9, 7.4], [-17, 5.4]]) p.paint(shape([[x, y + (dy - 14) * size], [x + w * size, y + dy * size], [x - w * size, y + dy * size]], { round: 0.4 }), INK.leaf, { tone: -0.5 + dy * -0.03 });
    }
    p.paint(curve([[44, 74], [51, 74], [49, 82], [60, 100], [34, 100], [42, 84]]), INK.water, { tone: 0.6, detail: (x, y) => (cloud(x, y * 2, 6, 5) - 0.5) * 2.4 });
    return p;
  },
  // 별이 뜬 밤의 초원
  steppeNight() {
    const p = starry();
    p.paint(ellipse(66, 20, 7.5, 7.5), INK.cream, { tone: 1.4 });
    ridge(p, INK.night, 54, 12, 6, 1);
    field(p, 52, INK.night, 0.7);
    for (const [x, y, size] of [[30, 66, 0.7], [66, 64, 0.55]]) {
      ger(p, x, y, size, INK.night, -2);
      p.paint(ellipse(x, y - 5 * size, 2.4 * size, 5 * size), INK.dawn, { tone: 2, edge: false });
    }
    bonfire(p, 49, 80, 0.8);
    grazing(p, 76, 82, 0.8, INK.night, 1.6);
    return p;
  },
  mongolCamp() {
    const p = camp(INK.mongol);
    ger(p, 20, 84, 0.8);
    ger(p, 78, 86, 0.9);
    return p;
  },
  // 아홉 꼬리의 흰 깃발을 세운 큰 모임
  whiteBanner() {
    const p = sky(INK.water, (y) => 2.6 + y / 30);
    ridge(p, INK.far, 52, 14, 9, 0.8);
    field(p, 52);
    ger(p, 48, 66, 1.25);
    for (const [x, y, height, size] of [[14, 38, 34, 0.7], [82, 38, 34, 0.7], [27, 30, 46, 0.95], [69, 30, 46, 0.95], [48, 13, 26, 1.1]]) tails(p, x, y, height, size);
    // 무릎을 꿇은 사람들
    for (let row = 0; row < 2; row += 1) for (let i = 0; i < 8; i += 1) {
      const x = 8 + i * 11.5 + row * 4;
      const y = 80 + row * 10;
      if (Math.abs(x - 48) < 6) continue;
      const team = [INK.mongol, INK.leather, INK.stone, INK.steppe][(i + row) % 4];
      p.paint(curve([[x - 6, y + 7], [x - 5.6, y], [x, y - 3], [x + 5.6, y], [x + 6, y + 7]]), team, { tone: 0.2 }).paint(ellipse(x, y - 5, 3.6, 3.6), INK.hair, { tone: 0.6 });
      p.paint(shape([[x - 4.4, y - 6], [x, y - 12], [x + 4.4, y - 6]], { round: 0.8 }), team, { tone: 0.5 }).paint(limb(x - 4, y - 5.6, 1.5, x + 4, y - 5.6, 1.5), INK.hide, { tone: 0.8 });
    }
    return p;
  },
  // 먼지가 이는 사막
  desert() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 24);
    p.paint(ellipse(68, 22, 7, 7), INK.dawn, { tone: 3.2 });
    for (const [x, y, w] of [[16, 48, 14], [32, 42, 15], [50, 45, 15]]) p.paint(ellipse(x, y, w, w * 0.55), INK.sand, { tone: 0.2, edge: false, detail: (a, b) => (cloud(a, b, 6, 3) - 0.5) * 2 });
    const dune = (points, tone) => p.paint(curve(points), INK.sand, { tone, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.2) * 2) % 6 === 0 ? -0.7 : 0.1) });
    dune([[-6, 62], [18, 52], [44, 50], [74, 57], [104, 52], [104, 80], [-6, 80]], 0.2);
    dune([[-6, 82], [-6, 72], [22, 62], [48, 70], [72, 76], [104, 64], [104, 100], [-6, 100]], -0.4);
    for (const [x, y, size] of [[26, 57, 0.62], [46, 54, 0.62], [66, 60, 0.72]]) rider(p, x, y, size, INK.steppe);
    for (const [x, y] of [[20, 84], [70, 88], [84, 78]]) for (const dx of [-3, 0, 3]) p.paint(limb(x, y, 0.9, x + dx, y - 7, 0.7), INK.bamboo, { tone: -0.4 });
    return p;
  },
  // 흐린 물이 고인 발주나
  baljuna() {
    const p = sky(INK.dawn, (y) => 0.4 + y / 22);
    ridge(p, INK.far, 46, 12, 7, 0.1);
    field(p, 46, INK.sand, -1);
    p.paint(ellipse(48, 72, 46, 17), INK.leather, { tone: 0.7, detail: (x, y) => (cloud(x * 0.4, y * 2.4, 8, 5) - 0.5) * 2.6 });
    for (const [x, y] of [[10, 66], [14, 62], [84, 64], [88, 69], [80, 60]]) p.paint(limb(x, y, 1.1, x + 3, y - 14, 0.7), INK.bamboo, { tone: -0.5 });
    // 물을 떠 마시는 사람들
    for (const [x, y, team] of [[24, 60, INK.mongol], [36, 56, INK.leather], [48, 54, INK.mongol], [60, 56, INK.khwarezm], [72, 60, INK.stone]]) {
      p.paint(curve([[x - 6, y + 5], [x - 5, y - 4], [x, y - 8], [x + 5, y - 4], [x + 6, y + 5]]), team, { tone: 0.2 }).paint(ellipse(x, y - 11, 3.4, 3.4), INK.skin, { tone: 0.2 }).paint(ellipse(x, y - 13.4, 3.8, 2.3), INK.leather, { tone: 0.5 }).paint(ellipse(x, y - 4, 2.8, 1.7), INK.bronze, { tone: 0.8 });
    }
    banner(p, INK.mongol, 48, 16, 26);
    return p;
  },
  tentNaiman: () => tent(INK.steppe),
  // 별보다 많은 모닥불
  campfires() {
    const p = starry();
    ridge(p, INK.night, 46, 12, 4, 1);
    field(p, 44, INK.night, 0.4);
    for (let i = 0; i < 70; i += 1) {
      const depth = noise(i, 1, 12);
      const y = 48 + depth * depth * 44;
      const size = 0.12 + depth * depth * 0.42;
      const x = noise(i, 2, 12) * SIZE;
      p.paint(ellipse(x, y, 7 * size + 1, 2.4 * size), INK.dawn, { tone: -0.6, edge: false });
      if (size > 0.3) bonfire(p, x, y, size);
      else p.dot(INK.dawn, 4, Math.round(x), Math.round(y) - 2, 1 + (size > 0.2), 2);
    }
    return p;
  },
  // 산등성이를 따라가는 성벽과 관문
  greatWall() {
    const p = sky(INK.far, (y) => 1.6 + y / 32);
    ridge(p, INK.far, 48, 26, 5, 0.6);
    p.paint(curve([[-6, 60], [10, 40], [24, 34], [36, 52], [48, 62], [60, 52], [74, 32], [88, 36], [104, 54], [104, 100], [-6, 100]], { round: 0.6 }), INK.leaf, { tone: -0.2, detail: (x, y) => (cloud(x, y, 10, 8) - 0.5) * 2.4 });
    const wall = [[-4, 50], [10, 35], [24, 29], [36, 45], [48, 57], [60, 45], [74, 27], [88, 31], [100, 44]];
    wall.slice(1).forEach(([x, y], i) => p.paint(shape([[wall[i][0], wall[i][1]], [x, y], [x, y + 9], [wall[i][0], wall[i][1] + 9]], { round: 0.2 }), INK.stone, { tone: 0.2, detail: (px, py) => (Math.floor(px) % 5 === 0 || Math.floor(py) % 4 === 0 ? -0.8 : 0) }));
    for (const [x, y] of [[10, 35], [24, 29], [74, 27], [88, 31]]) p.paint(flat(x - 4, y - 9, 8, 16), INK.stone, { tone: 0.5 }).paint(flat(x - 5, y - 11, 10, 3), INK.stone, { tone: 0.9 });
    // 관문
    p.paint(flat(28, 56, 40, 26), INK.stone, { tone: 0.3, detail: (x, y) => ((x + (Math.floor(y / 5) % 2) * 4) % 8 < 1 || y % 5 < 1 ? -0.9 : 0) });
    for (let x = 28; x < 68; x += 8) p.paint(flat(x, 52, 5, 5), INK.stone, { tone: 0.6 });
    p.paint(flat(34, 40, 28, 13), INK.rome, { tone: -0.3, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0) });
    p.paint(curve([[26, 42], [34, 36], [40, 29], [56, 29], [62, 36], [70, 42], [48, 39]], { round: 0.4 }), INK.roof, { tone: 0.3, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0) });
    p.paint(shape([[41, 82], [41, 69], [44, 64], [52, 64], [55, 69], [55, 82]], { round: 0.6 }), INK.black, { tone: 0.2 });
    p.paint(shape([[42, 82], [54, 82], [72, 100], [24, 100]], { round: 0 }), INK.sand, { tone: -0.4 });
    for (const x of [22, 74]) banner(p, INK.jin, x, 56, 26);
    return p;
  },
  // 푸른 둥근 지붕이 있는 서쪽 도시
  silkCity() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 26);
    ridge(p, INK.far, 50, 12, 8, 0.9);
    p.paint(flat(0, 74, SIZE, 22), INK.sand, { tone: -0.3, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.2 });
    const brick = (x, y) => (Math.floor(y) % 5 === 0 ? -0.6 : (Math.floor(x) % 9 === 0 ? -0.4 : 0.1));
    const dome = (x, y, r) => {
      p.paint(flat(x - r, y - 1, r * 2, r * 0.7), INK.sand, { tone: 0.4 });
      p.paint(curve([[x - r, y], [x - r * 1.05, y - r * 0.7], [x - r * 0.5, y - r * 1.25], [x, y - r * 1.7], [x + r * 0.5, y - r * 1.25], [x + r * 1.05, y - r * 0.7], [x + r, y]], { round: 0.9 }), INK.mongol, { tone: 0.5, detail: (px) => (Math.floor(px - x) % 5 === 0 ? -1 : 0) });
      p.paint(limb(x, y - r * 1.6, 0.9, x, y - r * 2.1, 0.8), INK.bronze, { tone: 0.8 });
    };
    p.paint(flat(6, 56, 84, 22), INK.sand, { tone: 0, detail: brick });
    dome(24, 52, 9);
    dome(74, 52, 9);
    p.paint(flat(34, 40, 28, 38), INK.sand, { tone: 0.5, detail: brick }).paint(flat(34, 40, 28, 4), INK.mongol, { tone: 0.3, detail: (x) => (Math.floor(x) % 4 < 1 ? 1.4 : 0) });
    dome(48, 39, 13);
    p.paint(shape([[40, 78], [40, 60], [48, 50], [56, 60], [56, 78]], { round: 0.5 }), INK.mongol, { tone: -0.4 }).paint(shape([[43, 78], [43, 63], [48, 56], [53, 63], [53, 78]], { round: 0.5 }), INK.black, { tone: 0.2 });
    for (const x of [13, 85]) p.paint(limb(x, 26, 3, x, 76, 4), INK.sand, { tone: 0.6, detail: brick }).paint(ellipse(x, 24, 4.4, 5), INK.mongol, { tone: 0.6 }).paint(flat(x - 5, 29, 10, 3), INK.bronze, { tone: 0.4 });
    // 낙타를 끄는 상인들
    for (const x of [26, 48, 70]) {
      for (const dx of [-5, -2, 4, 7]) p.paint(limb(x + dx, 84, 1.1, x + dx, 92, 0.9), INK.leather, { tone: 0.2 });
      p.paint(ellipse(x, 83, 8, 3.6), INK.leather, { tone: 0.5 }).paint(ellipse(x - 3, 79, 3, 3.4), INK.leather, { tone: 0.6 }).paint(ellipse(x + 3, 79, 3, 3.4), INK.leather, { tone: 0.6 }).paint(limb(x + 8, 83, 1.6, x + 12, 76, 1.4), INK.leather, { tone: 0.6 }).paint(ellipse(x + 14, 75.5, 2.8, 1.8), INK.leather, { tone: 0.7 });
    }
    return p;
  },
  // 벼랑 아래로 흐르는 인더스강
  indus() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 26);
    ridge(p, INK.snow, 44, 26, 8, -0.8);
    ridge(p, INK.rock, 52, 14, 5, 0.2);
    waves(p, INK.water, 50, 0.1);
    p.paint(curve([[-6, 100], [-6, 44], [14, 40], [30, 43], [36, 50], [32, 66], [40, 84], [38, 100]]), INK.rock, { tone: 0, detail: (x, y) => (cloud(x * 1.5, y * 0.6, 9, 8) - 0.5) * 2.6 });
    p.paint(curve([[104, 100], [104, 66], [88, 68], [76, 76], [66, 86], [60, 100]]), INK.sand, { tone: -0.3, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.2 });
    for (const [x, y] of [[46, 58], [54, 66], [44, 76], [60, 74], [70, 58]]) p.dot(INK.snow, 4, x, y, 6, 1).dot(INK.snow, 4, x + 3, y + 1, 5, 1);
    rider(p, 22, 42, 0.6, INK.mongol, INK.cream);
    // 물결을 헤치는 말과 사람
    p.paint(ellipse(54, 69, 11, 4.4), INK.black, { tone: 0.6 }).paint(limb(62, 68, 3.6, 69, 57, 2.8), INK.black, { tone: 0.8 }).paint(limb(69, 56, 3, 75, 59, 2), INK.black, { tone: 1 }).paint(limb(67, 54, 1.2, 66, 50, 0.8), INK.black, { tone: 1 });
    p.paint(limb(53, 58, 3.6, 53, 66, 4), INK.khwarezm, { tone: 0.5 }).paint(limb(54, 59, 1.8, 62, 62, 1.6), INK.khwarezm, { tone: 0.8 }).paint(ellipse(53.6, 52, 3.4, 3.4), INK.skin, { tone: 0.4 }).paint(ellipse(53.2, 49.4, 4.2, 2.6), INK.cream, { tone: 0.8 });
    p.dot(INK.snow, 4, 41, 71, 30, 2).dot(INK.water, 4, 38, 74, 24, 1);
    return p;
  },
  // 눈 덮인 마지막 겨울의 초원
  steppeSnow() {
    const p = sky(INK.far, (y) => 1.6 + y / 34);
    ridge(p, INK.far, 50, 14, 5, 0.7);
    field(p, 48, INK.snow, 0.1);
    ger(p, 62, 70, 1, INK.mongol, 0.2);
    ger(p, 24, 60, 0.6, INK.mongol, 0.1);
    tails(p, 38, 34, 42, 0.95);
    grazing(p, 26, 84, 0.95, INK.horse);
    flakes(p, 70, 8);
    return p;
  },
};
