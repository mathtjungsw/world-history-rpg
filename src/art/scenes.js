import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { FULL, flat, roof, tree } from './terrain.js';

// 이야기 배경. 화면 모양에 따라 가장자리가 잘리므로 중요한 것은 가운데에 둔다.

function sky(ink, glow) {
  return new Pixels().paint(FULL, ink, {
    tone: -1.6,
    detail: (x, y) => glow(y) + (cloud(x * 0.6, y * 2, 16, 3) - 0.5) * 1.2,
  });
}

function ridge(p, ink, base, height, seed, tone = 0) {
  const top = (x) => base - cloud(x, seed * 7, 32, seed) * height - cloud(x, seed * 3, 8, seed) * height * 0.25;
  p.paint({ box: FULL.box, at: (x, y) => (y > top(x) ? [0, 0, 1] : null) }, ink, {
    tone,
    detail: (x, y) => (cloud(x + y * 0.7, y, 12, seed) - 0.5) * 1.8 - (y - top(x)) * 0.012,
  });
}

function banner(p, team, x, y, height) {
  p.paint(limb(x, y, 1.3, x, y + height, 1.3), INK.leather, { tone: 0.6 });
  p.paint(curve([[x + 1, y + 2], [x + 9, y], [x + 17, y + 3], [x + 15, y + 9], [x + 17, y + 15], [x + 9, y + 13], [x + 1, y + 15]], { round: 0.5 }), team);
}

function flakes(p, count, seed) {
  for (let i = 0; i < count; i += 1) p.dot(INK.snow, 4, Math.floor(noise(i, 1, seed) * SIZE), Math.floor(noise(i, 2, seed) * SIZE), 1 + (i % 3 === 0));
}

// 초가집. x는 가운데, y는 바닥이다.
function hut(p, x, y, size) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(shape([at(-13, -13), at(13, -13), at(13, 0), at(-13, 0)], { round: 0 }), INK.sand, { tone: -0.7 });
  p.paint(shape([at(-3, -10), at(4, -10), at(4, 0), at(-3, 0)], { round: 0 }), INK.leather, { tone: -1.2 });
  p.paint(curve([at(-18, -11), at(-9, -23), at(0, -26), at(9, -23), at(18, -11), at(0, -9)], { round: 0.5, tilt: -0.3 }), INK.bamboo, {
    tone: -0.6, detail: (px, py) => (Math.floor(px + py * 0.4) % 4 === 0 ? -0.9 : 0.1),
  });
}

const DRAW = {
  // 유방이 나고 자란 고을
  village() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 22);
    ridge(p, INK.far, 50, 18, 3, 0.6);
    p.paint(flat(0, 52, SIZE, 44), INK.grass, { tone: -0.6, detail: (x, y) => (cloud(x, y, 12, 2) - 0.5) * 1.8 });
    p.paint(curve([[44, 52], [54, 52], [52, 66], [68, 80], [74, 100], [26, 100], [36, 80], [42, 66]]), INK.sand, { tone: -0.5, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.2 });
    for (const [x, y, size] of [[33, 58, 0.6], [62, 58, 0.55], [27, 74, 0.9], [74, 78, 1]]) hut(p, x, y, size);
    const one = new Pixels();
    tree(one, 51, 59, 0.5, 5);
    p.over(one.finish(1));
    for (let x = 36; x < 60; x += 5) if (x < 40 || x > 54) p.paint(limb(x, 78, 1, x, 86, 1), INK.leather, { tone: 0.6 });
    return p;
  },
  // 벼랑에 매달린 나무 길
  cliff() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.far, 70, 60, 6, 0.4);
    const wall = (x, y) => (cloud(x * 1.6, y * 0.5, 12, 8) - 0.5) * 2.6 - (x % 17 < 1 ? 0.8 : 0);
    p.paint(curve([[-6, -8], [30, -8], [36, 14], [28, 40], [38, 66], [32, 104], [-6, 104]], { round: 0.6 }), INK.rock, { tone: -0.4, detail: wall });
    p.paint(curve([[104, -8], [74, -8], [66, 20], [74, 48], [62, 74], [68, 104], [104, 104]], { round: 0.6 }), INK.rock, { tone: -1, detail: wall });
    p.paint(flat(26, 84, 50, 12), INK.water, { tone: -0.3, detail: (x, y) => (cloud(x, y * 2.4, 8, 5) - 0.5) * 3 });
    // 벼랑에 기둥을 박고 널빤지를 깔았다. 끝은 불에 타 끊어졌다.
    for (const [x, y] of [[8, 47], [20, 49], [32, 51], [44, 53]]) p.paint(limb(x - 6, y + 14, 1.3, x + 5, y + 2, 1.3), INK.leather, { tone: 0.4 });
    p.paint(shape([[-2, 44], [52, 51], [50, 56], [-2, 49]], { round: 0 }), INK.leather, { tone: 0.6, detail: (x) => (Math.floor(x) % 4 === 0 ? -1.2 : 0) });
    p.paint(limb(-2, 35, 0.9, 44, 42, 0.9), INK.leather, { tone: 0.9 });
    for (const x of [6, 18, 30, 42]) p.paint(limb(x, 36 + x * 0.14, 0.9, x, 46 + x * 0.14, 0.9), INK.leather, { tone: 0.9 });
    for (const [x, y, r] of [[52, 49, 4.5], [47, 44, 3], [56, 54, 2.6]]) p.paint(ellipse(x, y, r, r * 1.5), INK.dawn, { tone: 1.8 });
    for (const [x, y, r] of [[55, 38, 5], [59, 28, 6], [56, 17, 5]]) p.paint(ellipse(x, y, r, r * 0.8), INK.iron, { tone: 0.2, edge: false });
    return p;
  },
  // 눈 내리는 북쪽 산
  snow() {
    const p = sky(INK.far, (y) => 0.5 + y / 30);
    ridge(p, INK.far, 52, 24, 5, 0.5);
    ridge(p, INK.snow, 66, 34, 9, -0.7);
    p.paint(flat(0, 66, SIZE, 30), INK.snow, { tone: 0.1, detail: (x, y) => (cloud(x, y * 1.6, 16, 2) - 0.5) * 2 });
    for (const [x, y] of [[28, 48], [46, 42], [64, 48]]) banner(p, INK.han, x, y, 22);
    for (const [x, y, size] of [[12, 84, 0.9], [84, 88, 1], [30, 92, 0.6]]) {
      const one = new Pixels();
      tree(one, x, y, size, x);
      p.over(one.finish(1).recolor((ink, tone) => (ink === INK.leaf && tone >= 2 ? INK.snow : ink)));
    }
    flakes(p, 70, 3);
    return p;
  },
  // 관문 앞 산길의 새벽
  camp() {
    const p = sky(INK.dawn, (y) => y / 22);
    p.paint(ellipse(58, 34, 7, 7), INK.dawn, { tone: 3 });
    ridge(p, INK.far, 58, 26, 4, 0.3);
    ridge(p, INK.rock, 74, 24, 9, -0.9);
    for (const [x, y] of [[26, 40], [40, 46], [56, 47], [70, 42]]) banner(p, INK.han, x, y, 18);
    p.paint(flat(0, 76, SIZE, 20), INK.grass, { tone: -1.2, detail: (x, y) => (cloud(x, y, 8, 2) - 0.5) * 1.6 });
    p.paint(shape([[42, 76], [54, 76], [74, 96], [22, 96]], { round: 0 }), INK.sand, { tone: -1, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.2 });
    return p;
  },
  // 함양의 궁궐
  palace() {
    const p = sky(INK.far, (y) => 1.2 + y / 40);
    p.paint(flat(0, 70, SIZE, 26), INK.stone, { tone: -0.6, detail: (x, y) => (x % 12 < 1 || y % 7 < 1 ? -0.9 : 0) });
    for (let i = 0; i < 4; i += 1) p.paint(flat(26 - i * 5, 66 + i * 5, 44 + i * 10, 6, -0.3), INK.stone, { tone: 0.3 });
    p.paint(flat(14, 44, 68, 23), INK.cream, { tone: -1.2 });
    for (const x of [15, 27, 39, 56, 68, 80]) p.paint(limb(x, 44, 2.2, x, 66, 2.2), INK.han, { tone: -0.4 });
    p.paint(flat(42, 48, 12, 19), INK.black);
    roof(p, 48, 26, 26, 46, 19);
    p.paint(flat(30, 17, 36, 10), INK.cream, { tone: -1.2 });
    roof(p, 48, 4, 16, 32, 14);
    return p;
  },
  // 홍문의 장막 안
  tent() {
    const p = new Pixels();
    p.paint(FULL, INK.leather, { tone: -1.1, detail: (x, y) => 1.4 - Math.hypot(x - 48, y - 42) / 30 + (Math.floor(x + Math.abs(x - 48) * 0.1) % 10 < 1 ? -0.8 : 0) });
    for (const side of [-1, 1]) {
      const at = (x) => 48 + side * x;
      p.paint(curve([[at(8), -4], [at(56), -4], [at(56), 70], [at(38), 62], [at(40), 34], [at(26), 14]]), INK.chu, { tone: -0.8, detail: (x) => (Math.floor(x) % 7 < 2 ? -0.9 : 0.1) });
      p.paint(limb(at(30), 48, 1.4, at(30), 74, 1.4), INK.bronze);
      p.paint(ellipse(at(30), 47, 5, 2.4), INK.bronze, { tone: 0.5 });
      p.paint(ellipse(at(30), 41, 2.6, 5), INK.dawn, { tone: 2.5 });
    }
    p.paint(flat(0, 74, SIZE, 22), INK.leather, { tone: -0.9, detail: (x, y) => (y % 6 < 1 ? -0.8 : 0) });
    p.paint(flat(24, 66, 48, 5, -0.4), INK.leather, { tone: 0.7 }).paint(flat(27, 71, 4, 10), INK.leather).paint(flat(65, 71, 4, 10), INK.leather);
    for (const x of [34, 48, 61]) p.paint(ellipse(x, 63, 4, 3.4), INK.bronze, { tone: 0.4 });
    return p;
  },
  // 바람 부는 강가
  river() {
    const p = sky(INK.far, (y) => 0.6 + y / 26);
    ridge(p, INK.far, 44, 16, 5, -0.4);
    p.paint(flat(0, 44, SIZE, 34), INK.water, { tone: -0.2, detail: (x, y) => (cloud(x * 0.35, y * 2.4, 8, 5) - 0.5) * 3 - (y - 44) * 0.02 });
    p.paint(curve([[-4, 100], [-4, 80], [18, 76], [40, 80], [62, 77], [100, 74], [100, 100]]), INK.sand, { tone: -0.6, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.4 });
    p.paint(curve([[34, 62], [48, 66], [66, 62], [62, 70], [48, 72], [38, 70]]), INK.leather, { tone: 0.3 });
    p.paint(limb(50, 66, 1.2, 58, 48, 1), INK.leather, { tone: 0.8 });
    for (const [x, y] of [[8, 82], [14, 84], [80, 80], [87, 82], [92, 79]]) p.paint(limb(x, y, 1.2, x + 5, y - 20, 0.8), INK.grass, { tone: -0.4 });
    return p;
  },
  // 밤에 에워싼 진영의 불빛
  siege() {
    const p = sky(INK.night, (y) => y / 30);
    for (let i = 0; i < 20; i += 1) p.dot(INK.cream, 3, Math.floor(noise(i, 1, 9) * SIZE), Math.floor(noise(i, 2, 9) * 30));
    ridge(p, INK.night, 54, 22, 7, 0.8);
    for (let i = 0; i < 9; i += 1) {
      const x = 6 + i * 10.5;
      const y = 48 + Math.sin(i * 1.9) * 3;
      p.paint(ellipse(x, y, 2, 3), INK.dawn, { tone: 2.2 });
    }
    p.paint(flat(0, 56, SIZE, 40), INK.night, { tone: 0.2, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 2 });
    for (const [x, y, size] of [[26, 58, 0.8], [70, 58, 0.8], [48, 60, 1.25]]) {
      p.paint(shape([[x, y - 14 * size], [x + 17 * size, y + 10 * size], [x - 17 * size, y + 10 * size]], { round: 0.4 }), INK.chu, { tone: -0.9, detail: (px) => (Math.floor(px) % 7 < 1 ? -0.8 : 0) });
      p.paint(shape([[x, y - 5 * size], [x + 5 * size, y + 10 * size], [x - 5 * size, y + 10 * size]], { round: 0.3 }), INK.dawn, { tone: 1.6 });
    }
    return p;
  },
  // 여산 아래 샛길의 밤
  night() {
    const p = sky(INK.night, (y) => y / 34);
    for (let i = 0; i < 24; i += 1) p.dot(INK.cream, 3, Math.floor(noise(i, 1, 6) * SIZE), Math.floor(noise(i, 2, 6) * 40));
    p.paint(ellipse(60, 20, 8, 8), INK.cream, { tone: 1 });
    ridge(p, INK.night, 62, 28, 6, 0.9);
    ridge(p, INK.night, 78, 18, 8, -0.1);
    p.paint(shape([[46, 74], [54, 74], [70, 96], [28, 96]], { round: 0 }), INK.night, { tone: 1.4, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) });
    for (const [x, y, size] of [[16, 84, 1.1], [82, 86, 1.2], [30, 74, 0.7]]) {
      const one = new Pixels();
      tree(one, x, y, size, x);
      p.over(one.finish(1).darken(FULL, 2));
    }
    return p;
  },
};

export const SCENES = Object.keys(DRAW);
export const drawScene = (name) => DRAW[name]();
