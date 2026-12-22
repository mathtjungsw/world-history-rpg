import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { SHIPS } from './ships.js';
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

// 관문 앞 산길의 새벽
function camp(team) {
  const p = sky(INK.dawn, (y) => y / 22);
  p.paint(ellipse(58, 34, 7, 7), INK.dawn, { tone: 3 });
  ridge(p, INK.far, 58, 26, 4, 0.3);
  ridge(p, INK.rock, 74, 24, 9, -0.9);
  for (const [x, y] of [[26, 40], [40, 46], [56, 47], [70, 42]]) banner(p, team, x, y, 18);
  p.paint(flat(0, 76, SIZE, 20), INK.grass, { tone: -1.2, detail: (x, y) => (cloud(x, y, 8, 2) - 0.5) * 1.6 });
  p.paint(shape([[42, 76], [54, 76], [74, 96], [22, 96]], { round: 0 }), INK.sand, { tone: -1, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.2 });
  return p;
}

// 홍문의 장막 안
function tent(team) {
  const p = new Pixels();
  p.paint(FULL, INK.leather, { tone: -1.1, detail: (x, y) => 1.4 - Math.hypot(x - 48, y - 42) / 30 + (Math.floor(x + Math.abs(x - 48) * 0.1) % 10 < 1 ? -0.8 : 0) });
  for (const side of [-1, 1]) {
    const at = (x) => 48 + side * x;
    p.paint(curve([[at(8), -4], [at(56), -4], [at(56), 70], [at(38), 62], [at(40), 34], [at(26), 14]]), team, { tone: -0.8, detail: (x) => (Math.floor(x) % 7 < 2 ? -0.9 : 0.1) });
    p.paint(limb(at(30), 48, 1.4, at(30), 74, 1.4), INK.bronze);
    p.paint(ellipse(at(30), 47, 5, 2.4), INK.bronze, { tone: 0.5 });
    p.paint(ellipse(at(30), 41, 2.6, 5), INK.dawn, { tone: 2.5 });
  }
  p.paint(flat(0, 74, SIZE, 22), INK.leather, { tone: -0.9, detail: (x, y) => (y % 6 < 1 ? -0.8 : 0) });
  p.paint(flat(24, 66, 48, 5, -0.4), INK.leather, { tone: 0.7 }).paint(flat(27, 71, 4, 10), INK.leather).paint(flat(65, 71, 4, 10), INK.leather);
  for (const x of [34, 48, 61]) p.paint(ellipse(x, 63, 4, 3.4), INK.bronze, { tone: 0.4 });
  return p;
}

// 밤에 에워싼 진영의 불빛
function siege(team) {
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
    p.paint(shape([[x, y - 14 * size], [x + 17 * size, y + 10 * size], [x - 17 * size, y + 10 * size]], { round: 0.4 }), team, { tone: -0.9, detail: (px) => (Math.floor(px) % 7 < 1 ? -0.8 : 0) });
    p.paint(shape([[x, y - 5 * size], [x + 5 * size, y + 10 * size], [x - 5 * size, y + 10 * size]], { round: 0.3 }), INK.dawn, { tone: 1.6 });
  }
  return p;
}

// 배 한 척. (x, y)는 물에 닿는 자리의 가운데다.
function ship(p, type, team, x, y, size, general = false) {
  const one = new Pixels().place(size, x - 48 * size, y - 84 * size);
  SHIPS[type](one, team, general);
  return p.over(one.finish(1));
}

const waves = (p, ink, top, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, {
  tone, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 2.8 - (y - top) * 0.01,
});

function starry() {
  const p = sky(INK.night, (y) => y / 34);
  for (let i = 0; i < 26; i += 1) p.dot(INK.cream, 3, Math.floor(noise(i, 1, 6) * SIZE), Math.floor(noise(i, 2, 6) * 40));
  return p;
}

// 달빛이 비친 물결
function glitter(p, x, top) {
  for (let i = 0; i < 26; i += 1) {
    const y = top + i * 1.7;
    p.dot(INK.cream, 2 + (i % 3), Math.round(x + (noise(i, 3, 9) - 0.5) * (10 + i)), Math.round(y), 3 + (i % 4), 1);
  }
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
  camp: () => camp(INK.han),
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
  tent: () => tent(INK.chu),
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
  siege: () => siege(INK.chu),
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
  punicCamp: () => camp(INK.carthage),
  punicTent: () => tent(INK.carthage),
  punicSiege: () => siege(INK.carthage),
  // 코끼리와 군사들이 한 줄로 오르는 눈 덮인 고개
  alps() {
    const p = sky(INK.far, (y) => 2 + y / 30);
    ridge(p, INK.far, 46, 34, 5, 0.8);
    p.paint(curve([[4, 70], [22, 34], [34, 14], [46, 32], [58, 22], [78, 50], [104, 70], [104, 100], [-4, 100]], { round: 0.7 }), INK.snow, { tone: -0.5, detail: (x, y) => (cloud(x + y * 0.7, y, 12, 9) - 0.5) * 2.6 });
    ridge(p, INK.rock, 92, 34, 7, -0.5);
    p.paint(curve([[-4, 96], [-4, 82], [30, 74], [62, 66], [100, 58], [100, 70], [66, 78], [34, 88], [20, 100]]), INK.snow, { tone: 0.6, detail: (x, y) => (cloud(x, y * 1.6, 12, 2) - 0.5) * 2 });
    const beast = (x, y, size) => {
      const at = (dx, dy) => [x + dx * size, y + dy * size];
      for (const dx of [-7, -2, 4, 8]) p.paint(limb(...at(dx, 0), 2.4 * size, ...at(dx, 9), 2.2 * size), INK.hide, { tone: -0.6 });
      p.paint(ellipse(...at(0, -3), 12 * size, 8 * size), INK.hide).paint(ellipse(...at(12, -7), 6 * size, 6.5 * size), INK.hide, { tone: 0.3 });
      p.paint(limb(...at(16, -5), 2.6 * size, ...at(18, 6), 1.6 * size), INK.hide, { tone: 0.2 });
      p.paint(ellipse(...at(-1, -7), 8 * size, 5 * size), INK.carthage, { tone: 0.4 }).paint(ellipse(...at(9, -5), 3.4 * size, 5 * size), INK.hide, { tone: 0.8 });
    };
    beast(42, 70, 1);
    beast(72, 60, 0.75);
    for (const [x, y] of [[14, 76], [21, 74], [58, 64], [88, 55], [93, 54]]) {
      p.paint(limb(x, y, 2, x, y + 6, 2.4), INK.carthage).paint(ellipse(x, y - 3, 2, 2), INK.bronze, { tone: 0.6 }).paint(limb(x + 3, y - 9, 0.7, x + 3, y + 7, 0.7), INK.leather);
    }
    flakes(p, 60, 5);
    return p;
  },
  // 노를 젓는 배와 넓은 바다
  sea() {
    const p = sky(INK.dawn, (y) => 1 + y / 18);
    p.paint(ellipse(70, 42, 7, 7), INK.dawn, { tone: 3 });
    ridge(p, INK.far, 50, 10, 4, 0.6);
    p.paint(flat(0, 48, SIZE, 48), INK.water, { tone: -0.3, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 3.2 });
    p.paint(limb(46, 28, 1.4, 46, 66, 1.6), INK.leather, { tone: 0.4 }).paint(limb(28, 30, 1.2, 64, 30, 1.2), INK.leather, { tone: 0.6 });
    p.paint(curve([[29, 31], [46, 32], [63, 31], [66, 44], [62, 55], [46, 57], [30, 55], [26, 44]]), INK.carthage, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 < 3 ? 1 : 0) });
    p.paint(curve([[14, 60], [24, 65], [66, 65], [78, 56], [84, 48], [84, 60], [74, 74], [62, 78], [28, 78], [18, 72]]), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1 : 0) });
    p.paint(curve([[14, 60], [8, 52], [12, 46], [18, 54], [22, 64]]), INK.leather, { tone: 0.7 }).paint(ellipse(76, 62, 3, 2.4), INK.cream, { tone: 0.8 });
    for (let x = 26; x < 70; x += 6) p.paint(limb(x, 73, 0.9, x - 5, 86, 0.9), INK.leather, { tone: 1 });
    p.paint(flat(0, 85, SIZE, 11), INK.water, { tone: 0, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 3.2 });
    return p;
  },
  // 기둥이 늘어선 신전과 제단
  temple() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 24);
    ridge(p, INK.far, 48, 14, 6, 0.8);
    p.paint(flat(0, 70, SIZE, 26), INK.stone, { tone: -0.3, detail: (x, y) => (x % 14 < 1 || y % 8 < 1 ? -0.9 : 0) });
    for (let i = 0; i < 3; i += 1) p.paint(flat(14 - i * 4, 62 + i * 4, 68 + i * 8, 5, -0.3), INK.cream, { tone: -0.2 - i * 0.2 });
    p.paint(flat(20, 34, 56, 29), INK.leather, { tone: -1 });
    for (let x = 22; x <= 74; x += 10.4) {
      p.paint(limb(x, 33, 3, x, 62, 3.4), INK.cream, { tone: 0.2, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0) });
      p.paint(flat(x - 4.5, 30, 9, 3), INK.cream, { tone: 0.5 });
    }
    p.paint(flat(15, 25, 66, 6, -0.3), INK.cream, { tone: 0.3 });
    p.paint(shape([[48, 8], [83, 25], [13, 25]], { round: 0.2 }), INK.cream, { tone: 0.1 }).paint(shape([[48, 13], [70, 23], [26, 23]], { round: 0.2 }), INK.carthage, { tone: 0.2 });
    p.paint(ellipse(48, 19, 3, 3), INK.bronze, { tone: 1 });
    p.paint(flat(38, 76, 20, 14), INK.stone, { tone: 0.7 }).paint(flat(35, 73, 26, 4, -0.4), INK.stone, { tone: 1 });
    p.paint(curve([[41, 74], [40, 66], [45, 64], [48, 54], [52, 64], [56, 67], [55, 74]]), INK.dawn, { tone: 2 });
    return p;
  },
  // 물이 넘친 강가의 늪
  marsh() {
    const p = sky(INK.far, (y) => 0.8 + y / 40);
    ridge(p, INK.far, 46, 12, 8, 0.2);
    p.paint(flat(0, 46, SIZE, 50), INK.water, { tone: -1, detail: (x, y) => (cloud(x * 0.5, y * 2, 12, 5) - 0.5) * 2.6 });
    for (const [x, y, w] of [[14, 56, 16], [70, 54, 20], [40, 68, 22], [84, 76, 18], [10, 84, 22], [58, 90, 24]]) p.paint(ellipse(x, y, w, w * 0.2), INK.grass, { tone: -1, detail: (px, py) => (cloud(px, py, 8, 3) - 0.5) * 2 });
    for (const [x, y] of [[8, 58], [13, 56], [30, 66], [36, 70], [78, 56], [84, 54], [90, 76], [82, 78], [16, 86], [52, 90], [60, 88], [66, 91]]) p.paint(limb(x, y, 1.2, x + 3, y - 15, 0.8), INK.grass, { tone: -0.2 }).paint(ellipse(x + 3.4, y - 16, 1.7, 4), INK.leather, { tone: 0.3 });
    p.paint(limb(44, 66, 4, 44, 76, 3.6), INK.hide, { tone: -0.5 }).paint(limb(58, 66, 4, 58, 76, 3.6), INK.hide, { tone: -0.5 });
    p.paint(ellipse(50, 60, 17, 11), INK.hide).paint(ellipse(66, 54, 8.5, 9), INK.hide, { tone: 0.3 }).paint(limb(72, 57, 3.6, 76, 70, 2), INK.hide, { tone: 0.2 });
    p.paint(ellipse(48, 54, 11, 6), INK.carthage, { tone: 0.3 }).paint(ellipse(62, 56, 5, 7), INK.hide, { tone: 0.8 });
    p.paint(limb(48, 40, 3.6, 48, 50, 4.6), INK.carthage, { tone: 0.5 }).paint(ellipse(48, 35, 4, 4), INK.skin, { tone: 0.4 }).paint(ellipse(47.5, 32.6, 4.4, 3), INK.bronze, { tone: 0.8 });
    p.paint(flat(32, 74, 48, 5), INK.water, { tone: -0.6, detail: (x, y) => (cloud(x * 0.5, y * 2, 12, 5) - 0.5) * 2.6, edge: false });
    return p;
  },
  joseonCamp: () => camp(INK.joseon),
  // 배가 늘어선 좌수영 포구
  joseonPort() {
    const p = sky(INK.far, (y) => 1.6 + y / 34);
    ridge(p, INK.far, 44, 24, 5, 0.6);
    ridge(p, INK.leaf, 56, 14, 9, -0.4);
    p.paint(flat(16, 46, 40, 9), INK.stone, { tone: -0.2, detail: (x, y) => (x % 7 < 1 || y % 4 < 1 ? -0.8 : 0) });
    p.paint(flat(24, 36, 24, 11), INK.cream, { tone: -0.8 });
    for (const x of [25, 32, 40, 47]) p.paint(limb(x, 37, 1.3, x, 46, 1.3), INK.rome, { tone: -0.2 });
    roof(p, 36, 27, 13, 20, 9);
    for (const x of [18, 54, 62]) banner(p, INK.joseon, x, 32, 20);
    waves(p, INK.water, 56, -0.2);
    ship(p, 'panok', INK.joseon, 70, 74, 0.5);
    ship(p, 'panok', INK.joseon, 32, 86, 0.62, true);
    return p;
  },
  // 지붕을 덮고 용머리를 단 거북선
  turtleShip() {
    const p = sky(INK.dawn, (y) => 1 + y / 20);
    p.paint(ellipse(24, 30, 7, 7), INK.dawn, { tone: 3 });
    ridge(p, INK.far, 54, 14, 7, 0.5);
    waves(p, INK.water, 54, -0.3);
    ship(p, 'panok', INK.joseon, 78, 62, 0.28);
    ship(p, 'panok', INK.joseon, 18, 64, 0.32);
    return ship(p, 'turtle', INK.joseon, 48, 86, 0.82, true);
  },
  // 섬 사이를 지나는 판옥선들
  joseonSea() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.far, 44, 18, 4, 0.8);
    p.paint(curve([[62, 48], [70, 38], [80, 33], [92, 37], [104, 46], [104, 52], [60, 52]]), INK.leaf, { tone: -0.3, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 2 });
    p.paint(curve([[-6, 50], [2, 42], [12, 41], [20, 50]]), INK.leaf, { tone: -0.5, detail: (x, y) => (cloud(x, y, 8, 4) - 0.5) * 2 });
    waves(p, INK.water, 49, 0);
    ship(p, 'panok', INK.joseon, 28, 62, 0.34);
    ship(p, 'panok', INK.joseon, 74, 66, 0.4);
    return ship(p, 'panok', INK.joseon, 46, 88, 0.7, true);
  },
  // 한산도의 달밤과 수루
  moonSea() {
    const p = starry();
    p.paint(ellipse(64, 20, 9, 9), INK.cream, { tone: 1.4 });
    ridge(p, INK.night, 52, 18, 6, 1);
    waves(p, INK.night, 50, 0.6);
    glitter(p, 64, 51);
    p.paint(curve([[-4, 100], [-4, 60], [16, 58], [36, 64], [48, 76], [54, 100]]), INK.rock, { tone: -1.6, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 2 });
    for (const x of [14, 24, 34]) p.paint(limb(x, 40, 1.5, x, 64, 1.7), INK.rome, { tone: -1.2 });
    p.paint(flat(10, 53, 28, 3), INK.leather, { tone: -0.6 }).paint(limb(10, 48, 1, 38, 48, 1), INK.leather, { tone: -0.4 });
    p.paint(limb(25, 43, 3, 25, 53, 4), INK.joseon, { tone: 0.2 }).paint(ellipse(25, 39, 3, 3), INK.skin, { tone: 0.2 }).paint(limb(31, 36, 0.8, 30, 54, 0.8), INK.steel);
    roof(p, 24, 28, 11, 20, 9);
    return p;
  },
  // 의금부의 옥
  jail() {
    const p = new Pixels();
    p.paint(FULL, INK.stone, { tone: -1.9, detail: (x, y) => (y % 14 < 1 || (x + Math.floor(y / 14) * 9) % 19 < 1 ? -0.8 : 1.6 - Math.hypot(x - 60, y - 24) / 30) });
    p.paint(flat(0, 74, SIZE, 22), INK.sand, { tone: -1.7, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.4 });
    p.paint(flat(52, 16, 18, 14), INK.night, { tone: 0.6 });
    p.paint(ellipse(63, 22, 3.6, 3.6), INK.cream, { tone: 1 });
    p.paint(shape([[52, 30], [70, 30], [58, 82], [18, 82]], { round: 0 }), INK.stone, { tone: -0.5, edge: false, clip: (x, y) => y > 74 || (Math.floor(x) + Math.floor(y)) % 2 });
    // 흰옷을 입고 앉은 사람
    p.paint(curve([[30, 84], [32, 68], [39, 61], [49, 61], [56, 68], [58, 84], [44, 88]]), INK.cream, { tone: 0.3 });
    p.paint(ellipse(44, 53, 6.5, 7.5), INK.skin).paint(curve([[37, 53], [37, 45], [44, 42], [51, 45], [51, 52], [44, 47]]), INK.hair).paint(ellipse(44, 41, 3, 3), INK.hair);
    p.paint(curve([[40, 57], [48, 57], [46, 66], [42, 66]]), INK.hair, { tone: 0.4 });
    for (let x = 4; x < SIZE; x += 13) p.paint(limb(x, -2, 2.4, x, 98, 2.4), INK.leather, { tone: -0.3 });
    for (const y of [10, 78]) p.paint(limb(-2, y, 2.4, 98, y, 2.4), INK.leather, { tone: -0.1 });
    return p;
  },
  // 관아의 마당
  joseonHall() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.leaf, 48, 22, 6, 0);
    p.paint(flat(0, 70, SIZE, 26), INK.sand, { tone: -0.5, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.2 });
    p.paint(flat(10, 64, 76, 8), INK.stone, { tone: 0.2, detail: (x) => (Math.floor(x) % 11 === 0 ? -0.9 : 0) });
    p.paint(flat(14, 42, 68, 23), INK.cream, { tone: -0.4 });
    for (const x of [27, 58]) p.paint(flat(x - 9, 46, 18, 18), INK.cream, { tone: 0.5, detail: (px, py) => (Math.floor(px) % 4 === 0 || Math.floor(py) % 5 === 0 ? -1.6 : 0) });
    p.paint(flat(39, 44, 11, 21), INK.leather, { tone: -1.1 });
    for (const x of [15, 37, 51, 81, 69]) p.paint(limb(x, 42, 1.9, x, 65, 1.9), INK.rome, { tone: -0.2 });
    p.paint(flat(12, 39, 72, 4), INK.leaf, { tone: 0.4 });
    roof(p, 48, 20, 28, 48, 21);
    for (const x of [22, 74]) banner(p, INK.joseon, x, 54, 26);
    return p;
  },
  // 두만강가의 목책
  frontier() {
    const p = sky(INK.far, (y) => 1 + y / 30);
    ridge(p, INK.far, 46, 22, 8, 0.3);
    waves(p, INK.water, 44, -0.6);
    p.paint(curve([[-4, 100], [-4, 60], [24, 55], [60, 57], [100, 53], [100, 100]]), INK.grass, { tone: -0.8, detail: (x, y) => (cloud(x, y, 8, 2) - 0.5) * 1.8 });
    p.paint(flat(4, 76, 88, 20), INK.bamboo, { tone: -0.3, detail: (x, y) => (Math.floor(x + y * 0.4) % 4 === 0 ? -1.2 : (Math.floor(y) % 6) * 0.15) });
    hut(p, 34, 72, 0.7);
    hut(p, 60, 70, 0.6);
    banner(p, INK.joseon, 48, 34, 34);
    for (let x = 6; x < 94; x += 5) p.paint(shape([[x - 2, 90], [x - 2, 70], [x, 65], [x + 2, 70], [x + 2, 90]], { round: 0.7 }), INK.leather, { tone: 0.2 });
    p.paint(limb(4, 77, 1.3, 92, 77, 1.3), INK.leather, { tone: 0.8 });
    return p;
  },
  // 물살이 소용돌이치는 명량의 좁은 물목
  strait() {
    const p = sky(INK.far, (y) => 1 + y / 34);
    ridge(p, INK.far, 44, 14, 5, 0.4);
    waves(p, INK.water, 42, -0.5);
    for (const [x, size] of [[34, 0.16], [44, 0.18], [54, 0.16], [64, 0.18]]) ship(p, x === 44 ? 'atake' : 'seki', INK.wa, x, 47 + (x % 3), size);
    p.paint(curve([[-6, 30], [8, 28], [18, 40], [26, 54], [16, 70], [22, 100], [-6, 100]]), INK.rock, { tone: -0.5, detail: (x, y) => (cloud(x * 1.4, y * 0.7, 8, 8) - 0.5) * 2.4 });
    p.paint(curve([[102, 26], [88, 28], [80, 40], [72, 52], [82, 68], [78, 100], [102, 100]]), INK.rock, { tone: -0.9, detail: (x, y) => (cloud(x * 1.4, y * 0.7, 8, 9) - 0.5) * 2.4 });
    for (const [x, y, r] of [[36, 60, 9], [62, 66, 8], [30, 84, 7], [66, 88, 10]]) {
      p.paint(ellipse(x, y, r, r * 0.4), INK.snow, { tone: -0.2, edge: false, detail: (px, py) => (Math.sin(Math.hypot(px - x, (py - y) * 2.4) * 1.5) > 0 ? -2.2 : 0.8) });
    }
    return ship(p, 'panok', INK.joseon, 49, 84, 0.52, true);
  },
  // 불타는 배로 붉게 물든 밤바다
  fireSea() {
    const p = starry();
    ridge(p, INK.night, 46, 16, 6, 0.8);
    waves(p, INK.night, 46, 0.5);
    for (const [type, x, y, size] of [['seki', 22, 58, 0.36], ['atake', 72, 62, 0.46], ['seki', 46, 52, 0.24]]) {
      ship(p, type, INK.wa, x, y, size);
      const h = 60 * size;
      p.paint(curve([[x - h * 0.5, y - 4], [x - h * 0.6, y - h * 0.6], [x - h * 0.2, y - h * 0.8], [x, y - h * 1.5], [x + h * 0.25, y - h * 0.8], [x + h * 0.6, y - h * 0.7], [x + h * 0.5, y - 4]]), INK.dawn, { tone: 1.2, detail: (px, py) => (cloud(px * 2, py, 8, 3) - 0.5) * 2.4 });
      for (let i = 0; i < 9; i += 1) p.dot(INK.dawn, 3, Math.round(x + (noise(i, x, 2) - 0.5) * h * 1.5), Math.round(y + 2 + i * 2), 4, 1);
      p.paint(ellipse(x + 4, y - h * 1.8, h * 0.4, h * 0.26), INK.iron, { tone: -0.8, edge: false });
    }
    ship(p, 'panok', INK.joseon, 26, 90, 0.5, true);
    return p;
  },
};

export const SCENES = Object.keys(DRAW);
export const drawScene = (name) => DRAW[name]();
