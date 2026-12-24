import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, flakes, ridge, ship, sky, starry, tent, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { field, fire, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { grazing, rider } from './scenes-steppe.js';
import { gate, lamp, line, table } from './scenes-tang.js';
import { pagoda } from './scenes-wanggeon.js';
import { FULL, flat, roof } from './terrain.js';

// 광개토대왕 편의 배경. 국내성과 평양, 비석과 고분 벽화의 모습은 남은 유적을 떠올려 그린 게임용 각색이다.

// 세 발 까마귀가 든 해
const crowSun = (p, x, y, r) => {
  p.paint(ellipse(x, y, r, r), INK.bronze, { tone: 1 }).paint(ellipse(x, y, r * 0.84, r * 0.84), INK.rome, { tone: 0.6 });
  p.paint(curve([[x - r * 0.6, y - r * 0.3], [x, y], [x + r * 0.6, y - r * 0.3], [x + r * 0.34, y + r * 0.34], [x, y + r * 0.46], [x - r * 0.34, y + r * 0.34]]), INK.black, { tone: 0.4 }).paint(ellipse(x, y - r * 0.24, r * 0.16, r * 0.24), INK.black, { tone: 0.6 });
  for (const dx of [-1, 0, 1]) p.line(INK.black, 1, x + dx * r * 0.14, y + r * 0.4, x + dx * r * 0.3, y + r * 0.72);
};
// 깃을 꽂은 절풍을 쓴 고구려 사람
export const feather = (p, x, y, size, ink = INK.goguryeo, options = {}) => {
  person(p, x, y, size, ink, options);
  p.paint(shape([[x - 4 * size, y - 23 * size], [x, y - 30 * size], [x + 4 * size, y - 23 * size]], { round: 0.4 }), options.cap ?? ink, { tone: 0.7 });
  for (const side of [-1, 1]) p.paint(limb(x + side * 2 * size, y - 25 * size, 0.9 * size, x + side * 6 * size, y - 32 * size, 1 * size), INK.snow, { tone: 0.8 });
};
// 광개토대왕. 금빛 투구와 붉은 망토
const king = (p, x, y, size, side = 1) => {
  p.paint(curve([[x - side * 2 * size, y - 16 * size], [x - side * 9 * size, y - 8 * size], [x - side * 10 * size, y], [x - side * 2 * size, y]]), INK.rome, { tone: 0.2 });
  person(p, x, y, size, INK.goguryeo, { hat: INK.bronze, tone: 0.5 });
  p.paint(shape([[x - 4 * size, y - 23 * size], [x - 3 * size, y - 28 * size], [x - 1 * size, y - 25 * size], [x, y - 31 * size], [x + 1 * size, y - 25 * size], [x + 3 * size, y - 28 * size], [x + 4 * size, y - 23 * size]], { round: 0.2 }), INK.bronze, { tone: 1.1 });
};
// 무릎을 꿇은 사람
const kneeling = (p, x, y, size, ink, side = 1, hat = INK.black) => {
  p.paint(curve([[x - side * 9 * size, y], [x - side * 8 * size, y - 7 * size], [x - side * 2 * size, y - 12 * size], [x + side * 4 * size, y - 9 * size], [x + side * 9 * size, y - 1 * size], [x + side * 8 * size, y]]), ink, { tone: 0.4, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.6 : 0.1) });
  p.paint(ellipse(x + side * 6 * size, y - 11 * size, 3.4 * size, 3.6 * size), INK.skin, { tone: 0.4 }).paint(ellipse(x + side * 5.4 * size, y - 13.4 * size, 3.8 * size, 2.6 * size), hat, { tone: 0.5 });
};
// 붉은 기둥과 벽화, 휘장이 있는 고구려의 방
export const room = (night = false) => {
  const p = new Pixels();
  p.paint(FULL, INK.sand, { tone: night ? -1.7 : -0.5, detail: (x, y) => (night ? 1.6 - Math.hypot(x - 48, y - 40) / 24 : 0.4 - Math.abs(x - 48) / 90) });
  p.paint(flat(0, 0, SIZE, 7), INK.rome, { tone: night ? -0.9 : 0 }).paint(flat(0, 7, SIZE, 3), INK.leaf, { tone: night ? -0.6 : 0.4 });
  for (let x = 6; x < SIZE; x += 14) p.paint(curve([[x - 5, 14], [x - 1, 11], [x + 4, 13], [x + 6, 11]], { round: 0.6 }), INK.water, { tone: night ? -0.4 : 0.4, edge: false });
  for (const x of [8, 26, 70, 88]) p.paint(limb(x, 8, 2.6, x, 66, 2.6), INK.rome, { tone: night ? -0.7 : 0.1 }).paint(flat(x - 5, 7, 10, 4), INK.leaf, { tone: night ? -0.4 : 0.5 });
  p.paint(flat(0, 66, SIZE, 30), INK.leather, { tone: night ? -0.9 : -0.1, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.8 : 0.1) });
  return p;
};
// 임금의 자리. 까마귀 해를 그린 병풍 앞의 낮은 평상
export const seat = (p) => {
  p.paint(flat(32, 11, 32, 42), INK.leather, { tone: 0.4 }).paint(flat(34, 13, 28, 38), INK.cream, { tone: 0.2 });
  crowSun(p, 48, 20.5, 6.6);
  p.paint(flat(28, 58, 40, 5, -0.3), INK.rome, { tone: 0.7 }).paint(flat(28, 63, 40, 5), INK.leather, { tone: 0.3 });
};
// 돌을 층층이 쌓은 고구려 산성
export const stoneWall = (p, y, height, from = 0, to = SIZE, tone = 0) => wall(p, y, height, INK.stone, { towers: [], tone, from, to });
const snowField = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), INK.snow, { tone: 0, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 2) - 0.5) * 2 });
export const palisade = (p, y, from, to, size = 1) => { for (let x = from; x < to; x += 4 * size) p.paint(shape([[x, y], [x, y - 12 * size], [x + 1.8 * size, y - 15 * size], [x + 3.6 * size, y - 12 * size], [x + 3.6 * size, y]], { round: 0.1 }), INK.leather, { tone: 0.2 + ((x * 7) % 5) * 0.08 }); };
export const cart = (p, x, y, size, ink = INK.leather) => {
  p.paint(flat(x - 12 * size, y - 11 * size, 24 * size, 6 * size), ink, { tone: 0.4 });
  for (const dx of [-7, 7]) p.paint(ellipse(x + dx * size, y - 3 * size, 4.6 * size, 4.6 * size), INK.leather, { tone: 0 }).paint(ellipse(x + dx * size, y - 3 * size, 3 * size, 3 * size), INK.sand, { tone: -0.4 }).paint(ellipse(x + dx * size, y - 3 * size, 1.2 * size, 1.2 * size), INK.bronze, { tone: 0.8 });
};
const ox = (p, x, y, size, coat = INK.leather) => { grazing(p, x, y, size, coat); p.paint(curve([[x + 14 * size, y - 8 * size], [x + 18 * size, y - 12 * size], [x + 16 * size, y - 6 * size]]), INK.cream, { tone: 0.6 }); };
const deer = (p, x, y, size) => {
  grazing(p, x, y, size, INK.tribe);
  p.paint(limb(x + 9 * size, y - 9 * size, 2 * size, x + 13 * size, y - 17 * size, 1.6 * size), INK.tribe, { tone: 0.4 }).paint(ellipse(x + 15 * size, y - 18 * size, 2.8 * size, 1.9 * size), INK.tribe, { tone: 0.6 });
  for (const dx of [-3, 2]) p.line(INK.cream, 4, x + 13 * size, y - 19 * size, x + (13 + dx) * size, y - 27 * size).line(INK.cream, 4, x + (13 + dx * 0.6) * size, y - 23 * size, x + (13 + dx * 2) * size, y - 25 * size);
};
// 비석. 네 면을 거칠게 다듬은 큰 돌
const stele = (p, x, y, size) => {
  p.paint(curve([[x - 11 * size, y], [x - 12 * size, y - 26 * size], [x - 10 * size, y - 50 * size], [x - 4 * size, y - 57 * size], [x + 5 * size, y - 55 * size], [x + 11 * size, y - 47 * size], [x + 12 * size, y - 22 * size], [x + 10 * size, y]], { round: 0.4 }), INK.stone, { tone: 0.2, detail: (px, py) => (cloud(px * 1.4, py * 1.1, 9, 4) - 0.5) * 2 });
  for (let i = -3; i <= 3; i += 1) for (let j = 0; j < 13; j += 1) if (noise(i + 9, j, 3) > 0.12) p.dot(INK.black, 1, Math.round(x + i * 2.7 * size), Math.round(y - 48 * size + j * 3.4 * size), Math.max(1, Math.round(1.5 * size)), Math.max(1, Math.round(1.8 * size)));
};
const night = (p) => { for (let i = 0; i < 26; i += 1) p.dot(INK.cream, 3, Math.floor(noise(i, 1, 6) * SIZE), Math.floor(noise(i, 2, 6) * 40)); return p; };

export const GWANGGAETO = {
  // 활을 든 태자와 아버지
  gungnaeCourt() {
    const p = room();
    seat(p);
    person(p, 44, 60, 0.95, INK.goguryeo, { hat: INK.snow, face: true });
    feather(p, 64, 84, 1.05, INK.dawn, { cap: INK.black });
    p.paint(curve([[73, 56], [79, 64], [79, 74], [73, 82], [76, 73], [76, 65]]), INK.leather, { tone: 0.8 });
    for (const x of [16, 30]) feather(p, x, 80, 0.8, INK.leaf);
    return p;
  },
  // 갈대와 거북이 놓은 다리
  turtleBridge() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 24);
    p.paint(ellipse(48, 24, 13, 13), INK.dawn, { tone: 3 });
    ridge(p, INK.far, 44, 14, 6, 0.5);
    waves(p, INK.water, 46, 0.3);
    for (const [x, y, size] of [[20, 82, 1.1], [35, 74, 1], [49, 67, 0.9], [61, 60, 0.8], [71, 54, 0.7]]) {
      for (const dx of [-8, 8]) p.paint(ellipse(x + dx * size, y + 2 * size, 3.4 * size, 1.8 * size), INK.leaf, { tone: 0.2 });
      p.paint(ellipse(x + 11 * size, y - 1 * size, 3 * size, 2.4 * size), INK.leaf, { tone: 0.8 }).paint(curve([[x - 10 * size, y + 2 * size], [x - 7 * size, y - 5 * size], [x, y - 7 * size], [x + 7 * size, y - 5 * size], [x + 10 * size, y + 2 * size]]), INK.leaf, { tone: -0.1, detail: (px, py) => ((Math.floor(px / 3) + Math.floor(py / 3)) % 2 ? -0.9 : 0.4) });
    }
    rider(p, 47, 63, 1.15, INK.snow, INK.cream);
    for (const [x, y, size] of [[17, 77, 0.7], [27, 72, 0.6]]) person(p, x, y, size, INK.sand);
    for (let i = 0; i < 12; i += 1) p.paint(limb(76 + i * 1.8, 60 + (i % 3), 0.8, 75 + i * 2.2, 44 - (i % 4) * 2, 0.6), INK.bamboo, { tone: 0.4 });
    return p;
  },
  // 눈 내리는 문 앞에 선 신라의 볼모
  snowGate() {
    const p = sky(INK.far, (y) => 1 + y / 34);
    ridge(p, INK.far, 40, 20, 3, 0.8);
    stoneWall(p, 40, 24);
    snowField(p, 62);
    gate(p, 48, 64, 0.82, 0.2);
    feather(p, 38, 82, 1, INK.silla);
    for (const x of [24, 28]) person(p, x, 80, 0.7, INK.silla, { tone: 0 });
    feather(p, 62, 80, 0.95, INK.goguryeo);
    flakes(p, 70, 4);
    return p;
  },
  // 열여덟의 왕
  gungnaeThrone() {
    const p = room();
    seat(p);
    king(p, 48, 61, 1.1);
    for (const [x, ink] of [[16, INK.leaf], [28, INK.dawn], [68, INK.water], [80, INK.leaf]]) feather(p, x, 82, 0.85, ink);
    kneeling(p, 46, 88, 0.9, INK.leather, 1);
    return p;
  },
  // 사냥터의 백제 왕
  gwonHunt() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 30);
    ridge(p, INK.dawn, 46, 20, 8, -0.4);
    field(p, 48, INK.yellow, -0.2);
    woods(p, [[10, 58, 0.8], [88, 60, 0.9]]);
    deer(p, 66, 60, 0.9);
    rider(p, 34, 68, 1.2, INK.silla, INK.cream);
    p.line(INK.leather, 4, 43, 48, 56, 50).paint(limb(56, 50, 0.9, 59, 50.4, 0.6), INK.steel, { tone: 1 });
    banner(p, INK.baekje, 14, 44, 30);
    for (const x of [20, 78]) person(p, x, 86, 0.8, INK.baekje, { spear: true });
    return p;
  },
  // 평양의 아홉 절
  nineTemples() {
    const p = sky(INK.water, (y) => 2 + y / 30);
    ridge(p, INK.far, 40, 14, 6, 0.8);
    field(p, 42, INK.grass, 0.1);
    for (const [x, y, size] of [[14, 48, 0.32], [30, 46, 0.3], [66, 46, 0.3], [84, 48, 0.32]]) hall(p, x, y, size);
    pagoda(p, 48, 60, 0.75, 5, INK.leather);
    for (const [x, y] of [[26, 66], [70, 66]]) hall(p, x, y, 0.5);
    for (let y = 40; y < 74; y += 8) p.line(INK.bamboo, 4, 76, y, 92, y).line(INK.bamboo, 4, 80, y, 80, y + 8);
    p.paint(shape([[40, 72], [56, 72], [66, 96], [30, 96]], { round: 0 }), INK.sand, { tone: 0 });
    king(p, 42, 88, 0.95);
    feather(p, 58, 88, 0.9, INK.leaf);
    p.paint(flat(48, 74, 8, 6), INK.cream, { tone: 0.8 });
    return p;
  },
  // 요동을 돌아보는 사냥
  liaoHunt() {
    const p = sky(INK.water, (y) => 2.4 + y / 30);
    for (const [x, y, w] of [[30, 14, 12], [64, 20, 14]]) p.paint(ellipse(x, y, w, w * 0.28), INK.snow, { tone: 0.7, edge: false });
    ridge(p, INK.far, 44, 18, 9, 0.7);
    field(p, 46, INK.grass, 0.2);
    deer(p, 70, 56, 0.7);
    rider(p, 40, 64, 1.25, INK.goguryeo, INK.black);
    p.paint(curve([[50, 38], [56, 44], [56, 50], [50, 56], [53, 49], [53, 45]]), INK.leather, { tone: 0.8 });
    for (const [x, y, size, ink] of [[14, 78, 0.8, INK.leather], [32, 86, 0.95, INK.cream], [58, 80, 0.85, INK.leather], [80, 88, 1, INK.horse], [84, 72, 0.7, INK.cream]]) ox(p, x, y, size, ink);
    return p;
  },
  // 큰 눈이 내린 청목령
  cheongmokSnow() {
    const p = sky(INK.far, (y) => 0.4 + y / 40);
    ridge(p, INK.far, 44, 30, 12, 0.4);
    snowField(p, 46);
    for (const [x, y, size] of [[12, 60, 0.8], [86, 58, 0.8]]) { pine(p, x, y, size); p.paint(ellipse(x + 2, y - 36 * size, 10 * size, 2.6 * size), INK.snow, { tone: 0.8 }); }
    for (const [x, y, size] of [[30, 58, 0.55], [66, 57, 0.55], [48, 66, 0.8]]) p.paint(shape([[x, y - 18 * size], [x + 16 * size, y], [x - 16 * size, y]], { round: 0.3 }), INK.baekje, { tone: -0.3 }).paint(shape([[x, y - 18 * size], [x + 9 * size, y - 8 * size], [x, y - 11 * size], [x - 9 * size, y - 8 * size]], { round: 0.3 }), INK.snow, { tone: 0.8 });
    banner(p, INK.baekje, 60, 44, 26);
    line(p, 24, 74, 84, 0.7, INK.baekje, { hat: INK.snow });
    flakes(p, 170, 9);
    return p;
  },
  // 발을 씻는 스님
  whiteFoot() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    ridge(p, INK.far, 42, 16, 4, 0.5);
    field(p, 44, INK.grass, 0);
    hall(p, 70, 50, 0.45);
    p.paint(curve([[-4, 56], [30, 50], [60, 55], [100, 52], [100, 100], [-4, 100]]), INK.leather, { tone: 0.2, detail: (x, y) => (cloud(x * 0.5, y * 2.4, 8, 5) - 0.5) * 2 });
    person(p, 44, 57, 1.25, INK.dawn, { hat: INK.skin, face: true });
    for (const x of [40, 48]) p.paint(ellipse(x, 60, 3.6, 2.2), INK.snow, { tone: 1.4 });
    p.paint(limb(56, 26, 1, 57, 60, 1), INK.bamboo, { tone: 0.6 }).paint(ellipse(56, 24, 3, 3), INK.bronze, { tone: 1 });
    for (const [x, ink] of [[20, INK.sand], [72, INK.goguryeo], [84, INK.leaf]]) feather(p, x, 86, 0.8, ink);
    return p;
  },
  // 무릎 꿇은 아신왕
  kneelingKing() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 26);
    ridge(p, INK.far, 40, 14, 7, 0.4);
    stoneWall(p, 26, 18, 0, SIZE, -0.2);
    gate(p, 60, 45, 0.55);
    field(p, 44, INK.sand, 0);
    for (const x of [8, 20]) banner(p, INK.goguryeo, x, 18, 40);
    line(p, 6, 26, 58, 0.7, INK.goguryeo, { spear: true, hat: INK.steel });
    king(p, 37, 60, 1.05, -1);
    kneeling(p, 56, 61, 0.95, INK.silla, -1, INK.black);
    for (const [x, y] of [[69, 54], [78, 58]]) kneeling(p, x, y, 0.75, INK.baekje, -1);
    for (const [x, y] of [[46, 74], [54, 75], [62, 76]]) p.paint(flat(x - 4, y - 5, 8, 5), INK.cream, { tone: 0.6 });
    return p;
  },
  // 바다를 건너는 전지 태자
  hostageShip() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 26);
    sun(p, 66, 30, 8);
    ridge(p, INK.far, 44, 8, 3, 0.5);
    waves(p, INK.water, 44, 0);
    ship(p, 'nuseon', INK.baekje, 48, 72, 0.7, true);
    p.paint(flat(0, 82, SIZE, 14), INK.sand, { tone: 0 });
    person(p, 30, 90, 0.95, INK.silla, { hat: INK.black });
    for (const x of [16, 78, 88]) person(p, x, 91, 0.75, INK.baekje);
    return p;
  },
  // 진영에 떨어진 큰 별
  fallingStar() {
    const p = starry();
    ridge(p, INK.night, 52, 16, 7, 0.8);
    field(p, 56, INK.night, 0.3);
    p.paint(curve([[82, 0], [88, 4], [56, 36], [50, 38], [51, 32]]), INK.dawn, { tone: 1.6 }).paint(ellipse(51, 36, 5, 5), INK.dawn, { tone: 3 }).paint(ellipse(51, 36, 2.6, 2.6), INK.snow, { tone: 2 });
    for (const [x, y, size] of [[22, 66, 0.9], [76, 66, 0.9], [50, 74, 1.1]]) p.paint(shape([[x, y - 16 * size], [x + 15 * size, y], [x - 15 * size, y]], { round: 0.3 }), INK.baekje, { tone: -0.5 });
    for (const x of [30, 64]) person(p, x, 88, 0.85, INK.baekje, { tone: -0.2 });
    palisade(p, 96, 0, 96, 0.8);
    return p;
  },
  // 평양에서 신라 사신을 만나다
  pyongyangEnvoy() {
    const p = room();
    seat(p);
    king(p, 42, 61, 1.05);
    kneeling(p, 61, 64, 0.95, INK.silla, -1, INK.silla);
    feather(p, 20, 80, 0.95, INK.silla, { cap: INK.silla });
    for (const [x, ink] of [[72, INK.leaf], [84, INK.leather]]) feather(p, x, 80, 0.85, ink);
    p.paint(limb(28, 76, 1.6, 35, 78, 1.6), INK.cream, { tone: 0.8 });
    return p;
  },
  // 불길이 오른 신성
  burningSinseong() {
    const p = sky(INK.dawn, (y) => 0.2 + y / 30);
    ridge(p, INK.rock, 48, 26, 9, -0.6);
    stoneWall(p, 46, 18, 10, 86, -0.2);
    for (const [x, y, size] of [[28, 45, 0.8], [50, 43, 1], [72, 46, 0.7]]) fire(p, x, y, size);
    field(p, 64, INK.leather, 0.1);
    for (const x of [14, 82]) banner(p, INK.yan, x, 40, 34);
    cart(p, 50, 78, 0.9);
    for (const [x, ink] of [[28, INK.goguryeo], [36, INK.sand], [66, INK.leaf], [74, INK.sand]]) person(p, x, 80, 0.75, ink);
    for (const x of [18, 84]) rider(p, x, 92, 0.85, INK.yan, INK.black);
    return p;
  },
  // 신라로 돌아가는 길
  farewellRoad() {
    const p = sky(INK.water, (y) => 2.2 + y / 28);
    ridge(p, INK.far, 44, 20, 5, 0.6);
    field(p, 46, INK.grass, 0.2);
    p.paint(curve([[46, 46], [52, 46], [50, 56], [58, 66], [70, 98], [22, 98], [40, 70], [44, 58]]), INK.sand, { tone: 0.2 });
    pine(p, 14, 74, 1);
    pine(p, 84, 70, 0.9);
    rider(p, 56, 66, 1.05, INK.silla, INK.horse);
    king(p, 34, 78, 1.05, -1);
    feather(p, 22, 82, 0.85, INK.leaf);
    return p;
  },
  // 비어 있는 숙군성의 밥상
  emptySukgun() {
    const p = room();
    p.paint(flat(34, 16, 28, 38), INK.water, { tone: 1.2 }).paint(flat(46, 16, 3, 38), INK.leather, { tone: 0.4 });
    p.paint(curve([[34, 53], [34, 44], [41, 38], [48, 42], [55, 36], [61, 42], [61, 53]]), INK.far, { tone: 0.6, edge: false }).paint(flat(46, 16, 3, 38), INK.leather, { tone: 0.4 });
    table(p, 64, 18);
    for (const [x, ink] of [[38, INK.cream], [48, INK.bronze], [58, INK.cream]]) { p.paint(ellipse(x, 62, 4, 2.4), ink, { tone: 0.8 }); for (const dy of [0, 5]) p.dot(INK.snow, 4, x - 1 + (dy ? 1 : 0), 52 + dy, 1, 3); }
    p.paint(ellipse(74, 82, 5, 3), INK.yan, { tone: 0.4 }).paint(curve([[70, 82], [74, 76], [80, 80], [78, 84]]), INK.yan, { tone: 0.8 });
    feather(p, 20, 84, 1.05, INK.goguryeo);
    return p;
  },
  // 요동성과 황후의 수레
  liaodongCart() {
    const p = sky(INK.far, (y) => 1.4 + y / 30);
    ridge(p, INK.far, 38, 14, 9, 0.6);
    stoneWall(p, 32, 26, 0, SIZE, 0);
    gate(p, 48, 58, 0.72);
    for (const x of [12, 24, 74, 86]) feather(p, x, 36, 0.6, INK.goguryeo);
    snowField(p, 58);
    cart(p, 48, 86, 1.25, INK.bronze);
    p.paint(limb(48, 73, 1, 48, 58, 1), INK.bronze, { tone: 0.8 }).paint(curve([[33, 61], [40, 53], [48, 50], [56, 53], [63, 61], [48, 58]]), INK.yan, { tone: 0.8, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.1) });
    person(p, 42, 76, 0.75, INK.night, { hat: INK.bronze });
    person(p, 54, 76, 0.72, INK.rome, { hat: INK.hair });
    for (const x of [18, 78]) person(p, x, 88, 0.9, INK.yan, { spear: true, hat: INK.black });
    return p;
  },
  // 얼어붙은 길의 후연군
  frozenMarch() {
    const p = sky(INK.far, (y) => 0.2 + y / 36);
    ridge(p, INK.far, 42, 24, 6, 0.3);
    snowField(p, 44);
    p.paint(curve([[70, 44], [76, 46], [54, 56], [40, 64], [60, 78], [80, 98], [30, 98], [28, 76], [26, 62], [48, 52]]), INK.far, { tone: 1.2, detail: (x, y) => (cloud(x, y, 6, 5) - 0.5) * 2 });
    for (const [x, y, size] of [[66, 50, 0.35], [57, 54, 0.4], [46, 59, 0.5], [36, 66, 0.6]]) person(p, x, y, size, INK.yan, { spear: true, hat: INK.snow });
    rider(p, 48, 80, 1, INK.yan, INK.leather);
    cart(p, 78, 68, 0.6);
    p.paint(ellipse(78, 60, 9, 2.4), INK.snow, { tone: 0.8 });
    flakes(p, 140, 7);
    return p;
  },
  // 쌓아 올린 갑옷
  armorHeap() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    ridge(p, INK.far, 44, 14, 8, 0.4);
    field(p, 46, INK.sand, 0);
    for (let row = 4; row >= 0; row -= 1) for (let i = 0; i <= 4 - row; i += 1) {
      const x = 48 + (i - (4 - row) / 2) * 13;
      const y = 72 - row * 9;
      p.paint(curve([[x - 7, y - 9], [x - 3, y - 11], [x + 3, y - 11], [x + 7, y - 9], [x + 5, y], [x - 5, y]]), (i + row) % 3 ? INK.steel : INK.bronze, { tone: 0.3, detail: (px, py) => (Math.floor(py) % 3 === 0 || Math.floor(px) % 3 === 0 ? -0.9 : 0.4) });
    }
    p.paint(ellipse(48, 24, 6, 5), INK.steel, { tone: 0.6 }).paint(limb(41, 27, 1.2, 55, 27, 1.2), INK.bronze, { tone: 0.8 });
    feather(p, 18, 84, 1, INK.leather, { cap: INK.black });
    king(p, 78, 84, 1.05);
    for (const x of [34, 60]) p.paint(limb(x, 88, 0.9, x + 10, 78, 0.9), INK.leather, { tone: 0.6 }).paint(ellipse(x + 11, 77, 2.4, 1.4, -45), INK.steel, { tone: 0.8 });
    return p;
  },
  // 헐린 북문
  brokenGate() {
    const p = sky(INK.far, (y) => 0.8 + y / 32);
    ridge(p, INK.far, 42, 14, 5, 0.5);
    stoneWall(p, 28, 34, 0, 30, -0.1);
    stoneWall(p, 28, 34, 66, SIZE, -0.1);
    field(p, 62, INK.sand, -0.2);
    for (const [x, y, w] of [[30, 64, 8], [38, 67, 6], [60, 66, 7], [68, 64, 8], [54, 69, 5]]) p.paint(ellipse(x, y, w, w * 0.5), INK.stone, { tone: 0 });
    p.paint(flat(38, 34, 20, 26), INK.black, { tone: 0.8 }).paint(curve([[32, 36], [40, 26], [48, 23], [56, 26], [64, 36], [48, 32]]), INK.snow, { tone: 0.5 });
    for (const x of [40, 48, 56]) p.paint(limb(x, 36, 1, x, 58, 1), INK.snow, { tone: 0.2 });
    p.paint(flat(32, 58, 32, 4), INK.leather, { tone: 0.5 });
    line(p, 34, 64, 74, 0.7, INK.snow, { hat: INK.snow });
    person(p, 48, 88, 1, INK.snow, { hat: INK.hair });
    for (const x of [14, 82]) person(p, x, 86, 0.9, INK.stone, { hat: INK.silver });
    return p;
  },
  // 등불 아래 쓰는 편지
  kinLetter() {
    const p = room(true);
    p.paint(flat(37, 16, 22, 22), INK.night, { tone: 0 }).paint(ellipse(51, 25, 4.6, 4.6), INK.cream, { tone: 1.6 }).paint(flat(47, 16, 2, 22), INK.leather, { tone: -0.2 });
    lamp(p, 27, 52);
    king(p, 42, 72, 1.25);
    table(p, 66, 20);
    p.paint(flat(38, 63, 20, 4, -0.4), INK.cream, { tone: 1 });
    for (const y of [64, 65]) p.line(INK.black, 1, 41, y, 53, y);
    feather(p, 70, 80, 1.1, INK.leaf);
    p.paint(limb(58, 64, 0.8, 62, 54, 0.8), INK.bamboo, { tone: 0.8 });
    return p;
  },
  // 덕흥리의 벽화 무덤
  muralTomb() {
    const p = new Pixels();
    p.paint(FULL, INK.cream, { tone: -0.9, detail: (x, y) => 1.2 - Math.hypot(x - 48, y - 44) / 30 + (cloud(x, y, 9, 3) - 0.5) * 1.4 });
    p.paint(flat(0, 0, SIZE, 12), INK.black, { tone: 0.6 });
    // 은하수와 견우, 직녀
    p.paint(curve([[46, 0], [54, 0], [50, 6], [54, 12], [45, 12], [42, 6]]), INK.water, { tone: 1 });
    ox(p, 30, 11, 0.42, INK.tribe);
    person(p, 40, 11, 0.38, INK.leaf); person(p, 60, 11, 0.38, INK.rome);
    for (const x of [6, 90]) p.paint(limb(x, 10, 3, x, 72, 3), INK.rome, { tone: 0.1 });
    p.paint(flat(0, 12, SIZE, 3), INK.rome, { tone: 0.2 });
    // 장막 안에 앉은 유주자사
    p.paint(curve([[30, 24], [48, 18], [66, 24], [68, 44], [62, 34], [48, 27], [34, 34], [28, 44]]), INK.rome, { tone: 0.5 });
    p.paint(flat(33, 52, 30, 4), INK.leather, { tone: 0.4 }).paint(curve([[36, 54], [38, 44], [44, 39], [52, 39], [58, 44], [60, 54]]), INK.leather, { tone: 0.2 }).paint(ellipse(48, 34, 5, 5.6), INK.pale, { tone: 0.4 }).paint(curve([[41, 32], [42, 25], [48, 22], [54, 25], [55, 32], [48, 29]]), INK.black, { tone: 0.6 }).paint(curve([[45, 38], [51, 38], [48, 45]]), INK.snow, { tone: 0.6 });
    p.dot(INK.black, 0, 46, 34, 1, 2).dot(INK.black, 0, 50, 34, 1, 2);
    for (const [y, size] of [[62, 0.55], [80, 0.65]]) for (let x = 16; x <= 82; x += 11) kneeling(p, x, y, size, x % 2 ? INK.sand : INK.goguryeo, x < 48 ? 1 : -1);
    p.paint(flat(0, 84, SIZE, 12), INK.stone, { tone: -0.8 });
    return p;
  },
  // 동쪽에 쌓는 성
  eastCastle() {
    const p = sky(INK.water, (y) => 2 + y / 28);
    ridge(p, INK.far, 42, 24, 11, 0.6);
    field(p, 48, INK.grass, 0.1);
    stoneWall(p, 40, 22, 52, SIZE, 0.2);
    for (const [x, y] of [[20, 58], [26, 58], [23, 53]]) p.paint(flat(x - 3, y - 5, 6, 5), INK.stone, { tone: 0.5 });
    for (let x = 56; x < 96; x += 12) p.line(INK.bamboo, 4, x, 26, x, 60);
    for (const y of [30, 38]) p.line(INK.bamboo, 4, 54, y, 96, y);
    for (const [x, y] of [[62, 30], [78, 38]]) person(p, x, y, 0.5, INK.sand);
    king(p, 35, 63, 1.05, -1);
    feather(p, 50, 64, 0.95, INK.snow, { cap: INK.goguryeo });
    cart(p, 80, 82, 0.8);
    person(p, 16, 80, 0.8, INK.leaf);
    return p;
  },
  // 눈길을 따라온 부여의 우두머리들
  buyeoSnow() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 28);
    ridge(p, INK.far, 42, 16, 5, 0.6);
    snowField(p, 46);
    palisade(p, 56, 58, 96, 0.9);
    woods(p, [[8, 56, 0.7], [18, 54, 0.6]]);
    rider(p, 30, 66, 1.15, INK.goguryeo, INK.black);
    for (const [x, y, ink] of [[52, 72, INK.buyeo], [63, 74, INK.hide], [74, 73, INK.buyeo], [84, 76, INK.leather]]) person(p, x, y, 0.9, ink, { hat: INK.hide });
    feather(p, 42, 86, 0.95, INK.snow, { cap: INK.goguryeo });
    banner(p, INK.goguryeo, 62, 26, 30);
    flakes(p, 40, 5);
    return p;
  },
  // 활을 받는 또 하나의 볼모
  secondHostage() {
    const p = room();
    seat(p);
    king(p, 39, 64, 1.1, -1);
    person(p, 59, 65, 1.05, INK.cream, { face: true });
    p.paint(curve([[47, 40], [54, 46], [54, 54], [47, 60], [50, 53], [50, 47]]), INK.leather, { tone: 0.9 });
    for (const [x, ink] of [[16, INK.leaf], [80, INK.silla]]) feather(p, x, 80, 0.85, ink);
    return p;
  },
  // 무덤 지킬 사람을 적은 두루마리
  keeperRoll() {
    const p = room(true);
    lamp(p, 26, 40); lamp(p, 70, 40);
    p.paint(flat(32, 18, 32, 34), INK.cream, { tone: 0.6 });
    for (const y of [17, 52]) p.paint(limb(30, y, 1.8, 66, y, 1.8), INK.leather, { tone: 0.6 });
    for (let x = 36; x < 62; x += 4) for (let y = 22; y < 49; y += 4) if (noise(x, y, 5) > 0.15) p.dot(INK.black, 1, x, y, 2, 2);
    king(p, 38, 84, 1.2, -1);
    feather(p, 58, 84, 1.05, INK.leather, { cap: INK.black });
    return p;
  },
  // 검은 깃발이 걸린 국내성
  blackBanners() {
    const p = sky(INK.far, (y) => 0.8 + y / 34);
    ridge(p, INK.far, 40, 22, 3, 0.4);
    hall(p, 48, 60, 1.1, -0.1);
    paving(p, 60, INK.stone, -0.2);
    for (const x of [22, 34, 62, 74]) p.paint(limb(x, 24, 1.2, x, 70, 1.2), INK.leather, { tone: 0.4 }).paint(curve([[x + 1, 26], [x + 8, 27], [x + 7, 44], [x + 9, 60], [x + 1, 58]]), INK.black, { tone: 0.8 });
    for (const [x, y] of [[30, 82], [48, 78], [66, 82]]) kneeling(p, x, y, 0.95, INK.snow, x > 48 ? -1 : 1, INK.snow);
    p.paint(ellipse(14, 80, 1, 1), INK.snow);
    grazing(p, 82, 92, 0.9, INK.black);
    return p;
  },
  // 들판에 선 큰 비석
  greatStone() {
    const p = sky(INK.water, (y) => 2 + y / 26);
    for (const [x, y, w] of [[20, 16, 11], [78, 24, 13]]) p.paint(ellipse(x, y, w, w * 0.28), INK.snow, { tone: 0.7, edge: false });
    ridge(p, INK.far, 50, 14, 6, 0.7);
    // 돌을 계단처럼 쌓은 무덤
    for (let i = 0; i < 4; i += 1) p.paint(flat(66 + i * 3, 50 - i * 4, 30 - i * 6, 4), INK.stone, { tone: 0.2 + i * 0.1 });
    field(p, 54, INK.grass, 0.1);
    stele(p, 48, 78, 1.25);
    p.line(INK.bamboo, 4, 30, 30, 30, 80).line(INK.bamboo, 4, 36, 30, 36, 80);
    for (let y = 34; y < 80; y += 7) p.line(INK.bamboo, 4, 30, y, 36, y);
    person(p, 32, 52, 0.7, INK.sand, { hat: INK.cream });
    king(p, 72, 88, 0.95);
    feather(p, 20, 90, 0.95, INK.leather, { cap: INK.black });
    return p;
  },
  // 경주의 무덤에서 나온 청동 그릇
  bronzeBowl() {
    const p = sky(INK.night, () => 0);
    p.paint(FULL, INK.leather, { tone: -1.4, detail: (x, y) => 2.2 - Math.hypot(x - 48, y - 40) / 20 });
    p.paint(flat(0, 66, SIZE, 30), INK.stone, { tone: -0.8, detail: (x, y) => 1.4 - Math.hypot(x - 48, (y - 66) * 1.4) / 26 });
    p.paint(ellipse(48, 66, 27, 5), INK.black, { tone: 0.2, edge: false });
    p.paint(curve([[24, 38], [72, 38], [71, 52], [62, 63], [48, 66], [34, 63], [25, 52]]), INK.bronze, { tone: 0.3, detail: (x, y) => (Math.abs(y - 50) < 1 || Math.abs(y - 47) < 1 ? -1 : 0.2) });
    p.paint(ellipse(48, 37, 25, 6), INK.bronze, { tone: -0.4 }).paint(curve([[23, 36], [27, 26], [38, 20], [58, 20], [69, 26], [73, 36], [48, 41]]), INK.bronze, { tone: 0.7, detail: (x, y) => (Math.abs(y - 29) < 1 ? -1 : 0.1) });
    p.paint(ellipse(48, 17, 4.4, 4.6), INK.bronze, { tone: 1.1 }).paint(limb(41, 20, 1.6, 55, 20, 1.6), INK.bronze, { tone: 1 });
    for (const [x, y] of [[30, 44], [66, 56], [58, 26]]) p.paint(ellipse(x, y, 3.4, 2.2), INK.leaf, { tone: 0.6, edge: false });
    // 바닥에 도드라진 글자를 옆에 뜬 종이
    p.paint(flat(34, 74, 28, 20), INK.cream, { tone: 0.6 });
    for (let x = 38; x < 60; x += 6) for (let y = 77; y < 92; y += 4) p.dot(INK.black, 1, x, y, 3, 3);
    return p;
  },
};
