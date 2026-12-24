import { INK } from './palette.js';
import { crouch, fallen, horseBody, horseHead, kneeler, modern as person, person as robed, sleeper } from './people.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, fire, flakes, ridge, sky, starry, waves } from './scene-parts.js';
import { field, palm, sun, woods } from './scenes-hellas.js';
import { dame, desk, sail, salon, seaView, snowField, winter } from './scenes-napoleon.js';
import { rain } from './scenes-tang.js';
import { FULL, flat } from './terrain.js';

// 넬슨 편의 배경. 배와 집, 거리의 모습은 모두 게임용 각색이다.

const planks = (x, y) => (Math.floor(y + (x - 48) * 0.02) % 5 === 0 ? -0.9 : Math.floor(x + (Math.floor(y / 5) % 3) * 13) % 38 === 0 ? -0.8 : 0.1);
const beams = (x) => (Math.floor(x) % 9 === 0 ? -0.9 : (noise(Math.floor(x / 9), 3, 5) - 0.5) * 0.6);

// 갑판에서 본 바다. 난간과 대포, 굵은 돛대가 있다
function deck(p, { top = 58, night = false, mast = 78, guns = [14, 44] } = {}) {
  const dark = night ? -1.2 : 0;
  p.paint(flat(0, top - 9, SIZE, 12), INK.horse, { tone: dark + 0.2, detail: beams }).paint(limb(0, top - 9, 1.6, 96, top - 9, 1.6), INK.bronze, { tone: dark + 0.7 });
  for (let x = 4; x < 96; x += 15) p.paint(flat(x, top - 14, 9, 6), INK.cream, { tone: dark + 0.2, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.6 : 0.1) });
  p.paint(flat(0, top, SIZE, SIZE - top), INK.sand, { tone: dark + 0.1, detail: planks });
  for (const x of guns) {
    p.paint(flat(x - 5, top - 7, 10, 7), INK.black, { tone: dark + 0.8 });
    p.paint(limb(x, top - 4, 2.2, x + 5, top + 7, 3.2), INK.iron, { tone: dark + 0.7 }).paint(flat(x - 2, top + 7, 14, 5), INK.rome, { tone: dark - 0.2 });
    for (const dx of [0, 9]) p.paint(ellipse(x + dx, top + 13, 2, 2), INK.leather, { tone: dark });
  }
  if (mast) {
    p.paint(limb(mast, -4, 4, mast, top + 14, 5), INK.leather, { tone: dark + 0.5, detail: (x, y) => (Math.floor(y) % 17 < 2 ? 1.1 : 0) }).paint(ellipse(mast, top + 15, 7.6, 2.6), INK.leather, { tone: dark - 0.2 });
    for (const side of [-1, 1]) { p.line(INK.leather, 1, mast + side * 3, 4, mast + side * 17, top - 9, 0.5); p.line(INK.leather, 1, mast + side * 3, 4, mast + side * 12, top - 9, 0.5); }
  }
  return p;
}
// 이각모를 옆으로 쓴 해군 장교. arm이 false면 오른쪽 소매가 비어 가슴에 꽂혀 있다
function officer(p, x, y, size, { arm = true, hat = true, hair = INK.silver, stars = false, tone = 0.4, ink = INK.night, look = 0.6, left, right, flash = true } = {}) {
  person(p, x, y, size, ink, {
    hat: hair, tone: ink === INK.night ? tone + 1 : tone, look, left: arm ? left : [-2.4, -13], right,
    wear() {
      p.paint(shape([[x - 1.5 * size, y - 16.6 * size], [x + 1.5 * size, y - 16.6 * size], [x + 2 * size, y - 5.6 * size], [x - 2 * size, y - 5.6 * size]], { round: 0.2 }), INK.snow, { tone: 0.6 });
      if (flash) for (const side of [-1, 1]) p.paint(ellipse(x + side * 3.6 * size, y - 16 * size, 1.5 * size, 0.7 * size), INK.bronze, { tone: 1 });
    },
  });
  if (!arm) p.paint(curve([[x - 4.8 * size, y - 15.8 * size], [x - 2.6 * size, y - 15.8 * size], [x - 2.8 * size, y - 12.4 * size], [x + 0.4 * size, y - 11 * size], [x, y - 9.4 * size], [x - 4.4 * size, y - 10.6 * size]]), ink, { tone: tone + 1.6 }).paint(ellipse(x + 0.3 * size, y - 10.2 * size, 0.6 * size, 0.9 * size), INK.bronze, { tone: 1 });
  if (stars) for (const [dx, dy] of [[2.8, -14.4], [3.6, -12.9], [2.4, -12.4], [3.2, -10.9]]) p.paint(ellipse(x + dx * size, y + dy * size, 0.66 * size, 0.66 * size), INK.snow, { tone: 1.4 });
  if (hat) {
    p.paint(curve([[x - 7.4 * size, y - 22.4 * size], [x - 4 * size, y - 26.6 * size], [x, y - 28 * size], [x + 4 * size, y - 26.6 * size], [x + 7.4 * size, y - 22.4 * size], [x, y - 23.6 * size]]), INK.black, { tone: 0.9 });
    p.paint(limb(x - 6.6 * size, y - 22.9 * size, 0.4 * size, x + 6.6 * size, y - 22.9 * size, 0.4 * size), INK.bronze, { tone: 0.8 });
  }
}
const nelson = (p, x, y, size, more = {}) => officer(p, x, y, size, { arm: false, stars: true, hair: INK.snow, ...more });
// 줄무늬 셔츠에 짧은 윗도리를 입은 수병
function tar(p, x, y, size, { ink = INK.pompey, scarf = INK.rome, tone = 0.3, ...more } = {}) {
  person(p, x, y, size, ink, {
    hat: [INK.leather, INK.hair, INK.sand][Math.abs(Math.round(x)) % 3], legs: INK.cream, tone, ...more,
    wear() {
      p.paint(shape([[x - 1.8 * size, y - 16.4 * size], [x + 1.8 * size, y - 16.4 * size], [x + 1.6 * size, y - 6 * size], [x - 1.6 * size, y - 6 * size]], { round: 0.2 }), INK.snow, { tone: 0.5, detail: (_, py) => (Math.floor((py - y + 60) / Math.max(0.5, size * 0.9)) % 2 ? -1.5 : 0.2) });
      p.paint(limb(x - 2 * size, y - 16.4 * size, 0.7 * size, x + 2 * size, y - 16.4 * size, 0.7 * size), scarf, { tone: 0.6 });
    },
  });
}
const back = (p, list, inks, size = 1.1) => list.forEach(([x, y], i) => person(p, x, y, size, inks[i % inks.length], { back: true, hat: [INK.leather, INK.hair, INK.sand, INK.black][i % 4] }));
// 노 젓는 보트. riders는 배 안에 탄 사람을 그리는 함수들이다
function launch(p, x, y, size, riders = [], { tone = 0 } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  riders.forEach((draw) => draw(at));
  p.paint(curve([at(-30, -8), at(-22, 1), at(-8, 5), at(12, 5), at(25, 0), at(32, -10), at(20, -5), at(-18, -4)]), INK.horse, { tone: tone + 0.3, detail: (px, py) => (Math.floor(py - y + 60) % 3 === 0 ? -0.8 : 0.1) }).paint(limb(...at(-28, -6), 0.9 * size, ...at(29, -7), 0.9 * size), INK.cream, { tone: tone + 0.3 });
  for (let i = 0; i < 5; i += 1) p.paint(limb(...at(-16 + i * 8, -5), 0.6 * size, ...at(-23 + i * 8, 9), 0.6 * size), INK.leather, { tone: tone + 0.9 }).paint(ellipse(...at(-24 + i * 8, 10), 1.6 * size, 0.9 * size), INK.cream, { tone: tone + 0.3 });
}
// 배 안의 낮은 방. 굵은 들보와 매달린 등불
function below({ tone = -0.6, light = [48, 18] } = {}) {
  const p = new Pixels().paint(FULL, INK.horse, { tone, detail: (x, y) => (Math.floor(y) % 9 === 0 ? -0.8 : 0.1) - Math.hypot(x - light[0], y - light[1] - 14) / 34 + 0.6 });
  p.paint(flat(0, 0, SIZE, 9), INK.leather, { tone: tone + 0.2, detail: beams });
  for (const x of [8, 34, 62, 88]) p.paint(flat(x - 3, 5, 7, 7), INK.leather, { tone: tone + 0.8 });
  for (const x of [8, 88]) p.paint(flat(x - 3, 10, 6, 62), INK.leather, { tone: tone + 0.5, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.5 : 0.1) });
  p.paint(flat(0, 70, SIZE, 26), INK.sand, { tone: tone - 0.2, detail: (x, y) => planks(x, y) - Math.hypot(x - light[0], y - 82) / 46 + 0.4 });
  p.paint(limb(light[0], 8, 0.5, light[0], light[1] - 5, 0.5), INK.iron).paint(ellipse(light[0], light[1], 9, 9), INK.dawn, { tone: 0.6, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 3 === 0 });
  p.paint(shape([[light[0] - 4, light[1] - 5], [light[0] + 4, light[1] - 5], [light[0] + 5, light[1] + 6], [light[0] - 5, light[1] + 6]], { round: 0.3 }), INK.bronze, { tone: 0.4 }).paint(ellipse(light[0], light[1] + 1, 2.8, 4), INK.dawn, { tone: 3 });
  return p;
}
// 앓는 사람이 누운 그물 침대
function hammock(p, x, y, tone = 0) {
  for (const side of [-1, 1]) p.paint(limb(x + side * 16, y - 11, 0.5, x + side * 11, y, 0.5), INK.cream, { tone });
  sleeper(p, x - 7, y - 1, 4, { hat: INK.leather, skin: INK.pale, tone: 0.2 + tone });
  p.paint(curve([[x - 15, y - 1], [x, y + 1], [x + 15, y - 1], [x + 11, y + 6], [x, y + 9], [x - 11, y + 6]]), INK.cream, { tone: tone - 0.3, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.6 : 0.1) });
}
// 벽돌로 지은 시골집
function brickHouse(p, x, y, size, { ink = INK.terracotta, roof = INK.roof, tone = 0 } = {}) {
  p.paint(flat(x - 22 * size, y - 22 * size, 44 * size, 22 * size), ink, { tone, detail: (px, py) => (Math.floor(py) % 3 === 0 || Math.floor(px + (Math.floor(py / 3) % 2) * 3) % 6 === 0 ? -0.6 : 0.1) });
  p.paint(shape([[x - 25 * size, y - 21 * size], [x - 16 * size, y - 35 * size], [x + 16 * size, y - 35 * size], [x + 25 * size, y - 21 * size]], { round: 0.1 }), roof, { tone: tone + 0.2, detail: (_, py) => (Math.floor(py) % 3 === 0 ? -0.7 : 0.1) });
  for (const dx of [-13, 13]) p.paint(flat(x + (dx - 2.6) * size, y - 42 * size, 5.2 * size, 11 * size), ink, { tone: tone - 0.2 });
  for (const dx of [-15, -7, 7, 15]) p.paint(flat(x + (dx - 2.4) * size, y - 17 * size, 4.8 * size, 8 * size), INK.cream, { tone: 0.6 }).paint(flat(x + (dx - 1.7) * size, y - 16.2 * size, 3.4 * size, 6.4 * size), INK.water, { tone: 0.6 });
  p.paint(flat(x - 2.6 * size, y - 12 * size, 5.2 * size, 12 * size), INK.leaf, { tone: 0.4 }).paint(ellipse(x + 1.4 * size, y - 6 * size, 0.6 * size, 0.6 * size), INK.bronze, { tone: 1 });
}
const stars = (p, count, seed, top = 40) => { for (let i = 0; i < count; i += 1) p.dot(INK.snow, 4, Math.round(noise(i, 1, seed) * 95), Math.round(noise(i, 2, seed) * top), 0.5, 0.5); };
const smoke = (p, list, tone = 0.2) => { for (const [x, y, r] of list) p.paint(ellipse(x, y, r, r * 0.7), INK.silver, { tone, detail: (px, py) => (cloud(px, py, 7, Math.round(x)) - 0.5) * 2.2 }); };

export const NELSON = {
  // 건널 수 없는 냇가에 태연히 앉은 아이와 등불을 든 할머니
  burnhamBrook() {
    const p = sky(INK.dawn, (y) => 0.4 + y / 30);
    ridge(p, INK.leaf, 46, 6, 21, -0.2);
    field(p, 46, INK.grass, 0);
    brickHouse(p, 74, 52, 0.52, { tone: -0.2 });
    p.paint(flat(8, 34, 9, 16), INK.stone, { tone: 0 }).paint(shape([[7, 34], [12.5, 26], [18, 34]], { round: 0.1 }), INK.roof).paint(flat(17, 41, 16, 9), INK.stone, { tone: 0.2 });
    woods(p, [[40, 53, 0.55], [54, 52, 0.45], [92, 60, 0.8]]);
    p.paint(curve([[0, 72], [20, 66], [46, 70], [70, 80], [96, 78], [96, 94], [66, 94], [40, 84], [18, 80], [0, 86]]), INK.water, { tone: 0.7, detail: (x, y) => (Math.floor(y * 0.9 + cloud(x, y, 12, 3) * 9) % 5 === 0 ? 1.1 : 0) });
    for (const [x, y] of [[8, 88], [24, 86], [52, 92], [88, 74], [62, 74]]) for (const dx of [-2, 0, 2]) p.paint(limb(x + dx, y, 0.5, x + dx * 1.8, y - 9, 0.3), INK.leaf, { tone: 0.8 });
    person(p, 30, 63, 0.95, INK.pompey, { sit: true, hat: INK.sand, look: 0.8 });
    robed(p, 60, 72, 1.12, INK.umber, { hat: INK.snow, look: -0.8, left: [-6, -13], robe: true });
    p.paint(flat(51, 58, 4.4, 6), INK.bronze, { tone: 0.6 }).paint(ellipse(53.2, 61, 1.5, 2.1), INK.dawn, { tone: 3 });
    return p;
  },
  // 눈 쌓인 등굣길. 고삐를 끌고 가는 두 형제
  snowToSchool() {
    const p = winter(50);
    p.paint(flat(66, 26, 20, 24), INK.stone, { tone: -0.2 }).paint(shape([[64, 27], [76, 14], [88, 27]], { round: 0.1 }), INK.snow, { tone: 0.4 });
    for (const x of [70, 79]) p.paint(flat(x, 34, 3.4, 7), INK.dawn, { tone: 1.6 });
    for (const [x, y, s] of [[10, 62, 1], [26, 54, 0.6], [92, 68, 1.1]]) { p.paint(limb(x, y, 1.9 * s, x + 1, y - 26 * s, 1 * s), INK.leather, { tone: -0.4 }); for (const [a, dx, dy] of [[11, -9, -22], [15, 9, -27], [19, -7, -32], [22, 5, -35]]) p.paint(limb(x + 1, y - a * s, 0.8 * s, x + dx * s, y + dy * s, 0.4 * s), INK.leather, { tone: -0.4 }); }
    p.paint(curve([[0, 90], [24, 82], [48, 72], [66, 58], [74, 50], [78, 50], [72, 62], [58, 78], [40, 96], [0, 98]]), INK.snow, { tone: -0.5, detail: (x, y) => (cloud(x, y, 5, 9) - 0.5) * 1.6 });
    horseBody(p, 26, 88, 0.95, INK.ginger, { saddle: INK.rome }); horseHead(p, 26, 88, 0.95, INK.ginger);
    person(p, 47, 89, 1.08, INK.qi, { hat: INK.leather, left: [-6, -11] });
    p.line(INK.leather, 1, 38, 74, 41, 77, 0.6);
    person(p, 65, 82, 0.9, INK.pompey, { hat: INK.sand, right: [6, -13], look: 0.8 });
    p.paint(limb(62.4, 66.6, 1.1, 67.6, 66.6, 1.1), INK.rome, { tone: 0.8 });
    flakes(p, 60, 17);
    return p;
  },
  // 갑판에 홀로 선 열두 살 아이
  medwayDeck() {
    const p = sky(INK.roof, (y) => 1.2 + y / 40);
    waves(p, INK.sea, 40, -0.2);
    sail(p, 20, 45, 0.45, INK.rome, -0.2); sail(p, 52, 43, 0.32, INK.rome, -0.2);
    deck(p, { top: 60, mast: 78, guns: [14] });
    person(p, 46, 89, 0.92, INK.pompey, { hat: INK.sand, look: 0.8, left: [-3.6, -8.4] });
    p.paint(flat(26, 80, 13, 8), INK.leather, { tone: 0.8 }).paint(flat(26, 78.6, 13, 2.4), INK.leather, { tone: 1.2 }).paint(ellipse(32.5, 83, 1, 1.4), INK.bronze, { tone: 1 });
    tar(p, 88, 88, 1.15, { look: -0.8 }); tar(p, 64, 74, 0.86, { back: true });
    officer(p, 9, 90, 1.12, { hair: INK.hair, look: 0.8 });
    rain(p, 5);
    return p;
  },
  // 갈라진 얼음 위에서 흰곰과 마주 선 소년
  iceBear() {
    const p = sky(INK.far, (y) => 1.8 + y / 30);
    for (const [x, y, w, h] of [[14, 44, 22, 20], [48, 42, 26, 12], [84, 45, 20, 24]]) p.paint(shape([[x - w / 2, y], [x - w / 4, y - h * 0.8], [x, y - h], [x + w / 5, y - h * 0.6], [x + w / 2, y]], { round: 0.1 }), INK.snow, { tone: -0.1, detail: (px, py) => (px - x + (py - y) * 0.4 > 0 ? -0.8 : 0.3) });
    snowField(p, 43);
    sail(p, 78, 56, 0.55, INK.rome, -0.1);
    p.paint(curve([[0, 80], [26, 74], [40, 78], [52, 70], [70, 74], [96, 64], [96, 69], [72, 79], [54, 75], [42, 83], [26, 79], [0, 85]]), INK.sea, { tone: 0.4 });
    // 흰곰
    const bear = (dx, dy) => [26 + dx, 72 + dy];
    for (const [a, b] of [[-11, -10], [-5, -4], [7, 7], [12, 13]]) p.paint(limb(...bear(a, -8), 3.4, ...bear(b, 0), 2.6), INK.snow, { tone: 0.2 });
    p.paint(curve([bear(-16, -10), bear(-13, -19), bear(0, -21), bear(11, -20), bear(15, -12), bear(12, -6), bear(-12, -5)]), INK.snow, { tone: 0.9, detail: (x, y) => (cloud(x, y, 3, 4) - 0.5) * 1.2 });
    p.paint(ellipse(...bear(16, -20), 6, 5), INK.snow, { tone: 1 }).paint(ellipse(...bear(21, -18.4), 3.4, 2.6), INK.snow, { tone: 0.8 }).paint(ellipse(...bear(23.6, -19), 1, 0.9), INK.black, { tone: 0 }).paint(ellipse(...bear(17.6, -21.4), 0.7, 0.7), INK.black, { tone: 0 });
    for (const dx of [12.6, 17]) p.paint(ellipse(...bear(dx, -25), 1.6, 1.6), INK.snow, { tone: 0.6 });
    person(p, 63, 92, 1.05, INK.pompey, { hat: INK.sand, look: -0.8, left: [-5, -14], right: [2, -12] });
    p.paint(limb(47, 83, 0.9, 67, 77, 1.4), INK.leather, { tone: 0.6 }).paint(limb(44, 84, 0.6, 52, 81, 0.7), INK.steel, { tone: 0.8 });
    flakes(p, 24, 31);
    return p;
  },
  // 병든 청년의 마음에 떠오른 빛나는 구슬
  goldenOrb() {
    const p = starry();
    waves(p, INK.sea, 48, -0.9);
    for (const [r, tone] of [[17, 0.2], [12, 1.2]]) p.paint(ellipse(64, 28, r, r), INK.dawn, { tone, clip: (x, y) => (Math.floor(x * 1.4) + Math.floor(y * 1.4)) % 2 === 0 });
    p.paint(ellipse(64, 28, 7.6, 7.6), INK.dawn, { tone: 3 });
    for (let i = 0; i < 9; i += 1) p.paint(limb(64 - 5 + noise(i, 1, 4) * 10, 50 + i * 2, 0.5, 64 + 4 + noise(i, 2, 4) * 8, 50 + i * 2, 0.5), INK.dawn, { tone: 2 });
    deck(p, { top: 66, night: true, mast: 12, guns: [] });
    p.paint(flat(24, 82, 46, 7), INK.leather, { tone: 0.3 }).paint(curve([[30, 76], [68, 77], [71, 85], [28, 86]]), INK.cream, { tone: 0.2, detail: (x, y) => (Math.floor(x + y * 0.5) % 7 === 0 ? -0.8 : 0.1) });
    person(p, 40, 83, 1.05, INK.cream, { sit: true, hat: INK.sand, look: 0.8, right: [6, -13] });
    p.paint(curve([[34, 78], [50, 77], [70, 80], [70, 87], [32, 87]]), INK.rome, { tone: 0.2, detail: (x, y) => (Math.floor(x - y) % 8 === 0 ? -0.7 : 0.1) });
    return p;
  },
  // 비 내리는 밀림의 강. 열병에 쓰러진 병사들
  riverFever() {
    const p = sky(INK.leaf, (y) => 0.2 + y / 60);
    for (let i = 0; i < 9; i += 1) p.paint(ellipse(6 + i * 11, 30 + (i % 3) * 5, 12, 15), INK.leaf, { tone: -0.9 + (i % 3) * 0.3, detail: (x, y) => (cloud(x, y, 4, i) - 0.5) * 2.4 });
    p.paint(flat(0, 48, SIZE, 24), INK.water, { tone: -0.4, detail: (x, y) => (Math.floor(y + cloud(x, y, 14, 7) * 8) % 5 === 0 ? 0.9 : 0) });
    palm(p, 12, 66, 1); palm(p, 88, 62, 0.9);
    p.paint(flat(38, 26, 28, 16), INK.stone, { tone: -0.5, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.6 : 0.1) }); for (let i = 0; i < 5; i += 1) p.paint(flat(38 + i * 6, 23, 3.4, 4), INK.stone, { tone: -0.3 });
    field(p, 70, INK.grass, -0.9);
    fallen(p, 22, 80, 1, INK.britain, { tone: -0.2 }); fallen(p, 78, 78, 0.95, INK.britain, { side: -1, tone: -0.2 }); fallen(p, 86, 90, 1, INK.cream, { tone: -0.2 });
    p.paint(limb(28, 91, 1, 72, 91, 1), INK.leather, { tone: 0.8 }).paint(flat(35, 86, 30, 5), INK.cream, { tone: -0.2 });
    sleeper(p, 38, 84, 4.4, { hat: INK.sand, skin: INK.pale }); p.paint(curve([[42, 83], [58, 82], [65, 85], [64, 89], [42, 89]]), INK.pompey, { tone: 0.3 });
    kneeler(p, 74, 95, 1, INK.qi, { side: -1, hat: INK.leather });
    person(p, 24, 96, 1.12, INK.britain, { hat: INK.hair, look: 0.8 });
    rain(p, 12);
    return p;
  },
  // 야자수가 있는 네비스섬의 바닷가 저택
  nevisBeach() {
    const p = sky(INK.water, (y) => 1.8 + y / 34);
    p.paint(shape([[30, 46], [54, 18], [60, 17], [88, 46]], { round: 0.3 }), INK.leaf, { tone: 0.2 });
    smoke(p, [[56, 15, 8], [66, 13, 7], [46, 17, 6]], 1);
    waves(p, INK.water, 44, 0.8);
    sail(p, 17, 50, 0.44, INK.britain, 0.1);
    field(p, 56, INK.sand, 0.5);
    p.paint(flat(56, 34, 38, 26), INK.cream, { tone: 0.5 }).paint(shape([[53, 35], [62, 25], [90, 25], [98, 35]], { round: 0.1 }), INK.terracotta, { tone: 0.2 });
    p.paint(flat(54, 58, 42, 5), INK.leather, { tone: 0.6 }).paint(flat(70, 41, 9, 17), INK.leaf, { tone: 0.2 });
    for (const x of [60, 84]) p.paint(flat(x, 41, 7, 11), INK.cream, { tone: 1 }).paint(flat(x + 1, 42, 5, 9), INK.leaf, { tone: 0.6, detail: (_, y) => (Math.floor(y) % 2 ? -0.7 : 0.1) });
    for (const x of [57, 69, 81, 93]) p.paint(limb(x, 35, 0.9, x, 58, 0.9), INK.snow, { tone: 0.7 });
    palm(p, 48, 66, 0.85); palm(p, 6, 80, 1.1);
    officer(p, 41, 91, 1.16, { hair: INK.sand, look: 0.8, right: [5, -12] });
    dame(p, 59, 91, 1.16, INK.cream, INK.leather);
    person(p, 76, 88, 0.7, INK.leaf, { hat: INK.leather, look: -0.8 });
    // 사탕수수밭에서 돌아오는 끌려온 사람들
    for (const [x, y] of [[20, 66], [27, 68], [34, 66]]) { person(p, x, y, 0.56, INK.cream, { skin: INK.umber, hat: INK.black, legs: INK.cream, boots: INK.umber }); p.paint(limb(x - 4, y - 14, 1.3, x + 5, y - 15, 1.3), INK.bamboo, { tone: 0.2 }); }
    return p;
  },
  // 밭을 갈다 말고 바다를 보는 사람
  halfPay() {
    const p = sky(INK.far, (y) => 1.6 + y / 36);
    p.paint(flat(0, 40, SIZE, 7), INK.sea, { tone: 0.8 }); sail(p, 24, 42, 0.18, INK.rome); sail(p, 42, 41, 0.14, INK.rome);
    field(p, 46, INK.grass, 0.2);
    brickHouse(p, 74, 62, 0.8, { tone: 0.1 });
    woods(p, [[94, 66, 0.8], [48, 54, 0.5]]);
    p.paint(flat(0, 70, SIZE, 26), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(y * 0.8 + x * 0.12) % 5 < 2 ? -0.9 : 0.4) });
    for (let i = 0; i < 12; i += 1) { const x = 6 + (i % 6) * 17; const y = 77 + Math.floor(i / 6) * 13; p.paint(ellipse(x, y, 2.2, 1.8), INK.snow, { tone: 0.5 }); for (const dx of [-2, 0, 2]) p.paint(limb(x, y - 1, 0.6, x + dx * 1.3, y - 5, 0.9), INK.leaf, { tone: 0.8 }); }
    officer(p, 36, 90, 1.16, { hat: false, hair: INK.sand, ink: INK.umber, tone: 0.5, look: -0.8, flash: false, right: [5, -11] });
    p.paint(limb(42, 60, 0.8, 42, 89, 0.9), INK.leather, { tone: 1 }).paint(flat(39.6, 87, 5, 4), INK.iron, { tone: 0.8 });
    dame(p, 60, 88, 1.08, INK.leaf, INK.leather);
    return p;
  },
  // 소년들을 앞에 세우고 규칙을 말하는 함장
  agamemnonDeck() {
    const p = seaView(false, 42);
    p.paint(shape([[0, 42], [10, 30], [26, 26], [40, 36], [52, 42]], { round: 0.4 }), INK.rock, { tone: 0.6 }); smoke(p, [[24, 20, 5], [29, 15, 6]], 0.8);
    deck(p, { top: 58, mast: 80, guns: [14, 54] });
    officer(p, 28, 90, 1.24, { hair: INK.sand, look: 0.8, right: [6, -15] });
    for (const [x, y, s, hat] of [[52, 88, 0.92, INK.sand], [64, 91, 1, INK.leather], [76, 88, 0.95, INK.hair], [89, 91, 0.9, INK.ginger]]) officer(p, x, y, s, { hat: false, hair: hat, look: -0.8, flash: false });
    return p;
  },
  // 그물 침대가 매달린 배 안의 병실
  sickBay() {
    const p = below({ light: [48, 20] });
    for (const [x, y] of [[22, 38], [72, 40], [24, 58], [76, 60]]) hammock(p, x, y);
    p.paint(flat(38, 78, 9, 9), INK.leather, { tone: 0.6 });
    person(p, 42.5, 87, 1.12, INK.pompey, { sit: true, hat: INK.sand, look: 0.8 });
    p.paint(limb(38.4, 69, 1.3, 46.6, 70.6, 1.3), INK.snow, { tone: 0.6 });
    person(p, 61, 92, 1.14, INK.qi, { hat: INK.silver, left: [-7, -15], look: -0.8 });
    p.paint(ellipse(52.6, 74.6, 1.8, 1.8), INK.water, { tone: 1.6 });
    return p;
  },
  // 저비스가 그을린 넬슨을 끌어안는 빅토리호의 뒷갑판
  victoryQuarter() {
    const p = sky(INK.dawn, (y) => 0.2 + y / 28);
    sun(p, 24, 32, 6);
    waves(p, INK.sea, 42, -0.1);
    sail(p, 20, 49, 0.55, INK.spain, -0.8); sail(p, 56, 46, 0.38, INK.spain, -0.8);
    smoke(p, [[34, 38, 8], [44, 34, 7], [66, 38, 6]], -0.2);
    deck(p, { top: 60, mast: 84, guns: [14] });
    officer(p, 42, 91, 1.28, { hair: INK.silver, look: 0.8, right: [6, -13], left: [2, -12] });
    officer(p, 55, 92, 1.16, { hat: false, hair: INK.sand, look: -0.8, left: [-6, -13] });
    for (const [x, y] of [[53, 80], [57, 84]]) p.paint(ellipse(x, y, 1.4, 1), INK.black, { tone: 0.6 });
    officer(p, 74, 88, 1.06, { hair: INK.leather, look: -0.8 }); tar(p, 14, 90, 1.08, { look: 0.8, right: [5, -25] }); tar(p, 27, 86, 0.98, { look: 0.8, left: [-5, -25] });
    return p;
  },
  // 밧줄 하나를 왼손에 감고 배에 오르는 사람
  theseusLadder() {
    const p = starry();
    waves(p, INK.sea, 40, -1.1);
    p.paint(shape([[0, 40], [8, 28], [22, 20], [34, 30], [46, 40]], { round: 0.3 }), INK.rock, { tone: -1 }); for (const [x, y] of [[8, 37], [16, 36], [24, 38], [33, 37]]) p.paint(ellipse(x, y, 2.4, 1.4), INK.dawn, { tone: 2 });
    smoke(p, [[14, 30, 6], [27, 29, 5]], -0.9);
    // 높은 뱃전
    p.paint(shape([[56, 0], [96, 0], [96, 96], [50, 96], [52, 50]], { round: 0 }), INK.horse, { tone: -0.5, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.8 : 0.1) });
    for (const y of [18, 46]) { p.paint(shape([[55, y], [96, y], [96, y + 15], [54, y + 15]], { round: 0 }), INK.bronze, { tone: -0.2 }); for (const x of [62, 80]) p.paint(flat(x, y + 3, 9, 9), INK.black, { tone: 0.6 }).paint(ellipse(x + 4.5, y + 8, 2.4, 2.4), INK.iron, { tone: 0.4 }); }
    for (let i = 0; i < 9; i += 1) p.paint(flat(56, 14 + i * 9, 9, 1.8), INK.sand, { tone: 0.2 });
    p.paint(limb(55, 0, 0.7, 50, 78, 0.7), INK.cream, { tone: 0.6 });
    launch(p, 27, 86, 0.95, [(at) => tar(p, ...at(-16, 0), 0.9, { tone: -0.1, look: 0.8 }), (at) => tar(p, ...at(-5, 0), 0.9, { tone: -0.1, look: 0.8 }), (at) => officer(p, ...at(8, 0), 0.98, { hat: false, hair: INK.leather, tone: 0, look: 0.8, right: [6, -18] })], { tone: -0.5 });
    person(p, 50, 70, 1.12, INK.night, { hat: INK.sand, tone: 1.2, look: 0.8, right: [2, -25], left: [-2.4, -12] });
    p.paint(curve([[45, 53.4], [47.6, 53], [48.4, 57], [51.4, 58.6], [50.8, 60.8], [45.6, 60]]), INK.snow, { tone: 0.6 }).paint(ellipse(46.4, 58.6, 1, 1.2), INK.rome, { tone: 0.8 });
    return p;
  },
  // 바스의 방에서 상처를 돌보는 아내
  bathHouse() {
    const p = salon({ night: true, wall: INK.leaf, drape: INK.cream, chandelier: false });
    p.paint(flat(72, 34, 22, 34), INK.cream, { tone: 0.2 }).paint(flat(76, 44, 14, 24), INK.black, { tone: 0 }); fire(p, 83, 66, 0.55);
    p.paint(flat(26, 62, 24, 22), INK.rome, { tone: 0 }).paint(flat(24, 54, 5, 32), INK.rome, { tone: 0.4 });
    officer(p, 40, 84, 1.2, { arm: true, hat: false, hair: INK.silver, ink: INK.cream, tone: 0.6, look: 0.8, flash: false, left: [-2, -8] });
    p.paint(curve([[33, 65], [36, 63.6], [38, 70], [36, 75], [32.6, 73]]), INK.snow, { tone: 1 }).paint(curve([[30, 74], [48, 73], [52, 88], [28, 89]]), INK.qi, { tone: 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.6 : 0.1) });
    dame(p, 61, 90, 1.2, INK.umber, INK.leather);
    p.paint(limb(50, 74, 1.1, 56, 77, 1), INK.snow, { tone: 0.8 });
    p.paint(flat(8, 72, 12, 2.6), INK.leather, { tone: 0.8 }).paint(limb(14, 74, 1, 14, 90, 1.2), INK.leather, { tone: 0.3 }).paint(flat(10, 66, 3, 6), INK.water, { tone: 0.6 }).paint(limb(17, 65, 0.8, 17, 72, 0.8), INK.cream).paint(ellipse(17, 63, 1.2, 2), INK.dawn, { tone: 3 });
    return p;
  },
  // 폭풍 속에서 돛대 잃은 배를 끄는 밧줄
  huntForFleet() {
    const p = sky(INK.iron, (y) => -0.6 + y / 34);
    smoke(p, [[16, 14, 15], [44, 9, 17], [76, 15, 16], [92, 8, 11]], -1.2);
    waves(p, INK.sea, 46, -0.8);
    sail(p, 24, 62, 0.8, INK.britain, -0.4);
    // 돛대가 부러진 배
    p.paint(curve([[56, 58], [60, 66], [66, 72], [90, 72], [95, 60], [88, 63], [64, 63]]), INK.leather, { tone: -0.2 }).paint(limb(63, 67, 1.2, 92, 66, 1.2), INK.bronze, { tone: 0.4 });
    p.paint(limb(68, 63, 1, 69, 48, 0.8), INK.leather, { tone: 0.3 }).paint(limb(80, 63, 1, 83, 53, 0.8), INK.leather, { tone: 0.3 }).paint(limb(69, 48, 0.7, 60, 60, 0.6), INK.leather, { tone: 0.3 }).paint(curve([[60, 54], [69, 49], [72, 58], [64, 64]]), INK.cream, { tone: -0.3 });
    p.paint(curve([[43, 58], [50, 64], [58, 60], [50, 65.6]]), INK.cream, { tone: 0.6 });
    for (const [x, y, w] of [[12, 78, 26], [50, 84, 34], [84, 80, 28], [30, 92, 36], [74, 94, 34]]) p.paint(curve([[x - w / 2, y + 5], [x - w / 5, y - 4], [x + w / 6, y - 5], [x + w / 2, y + 4], [x + w / 5, y + 1], [x - w / 5, y + 2]]), INK.sea, { tone: 0.7 }).paint(limb(x - w / 5, y - 4, 0.9, x + w / 6, y - 5, 0.9), INK.snow, { tone: 0.6 });
    p.line(INK.snow, 4, 82, 4, 77, 14, 1).line(INK.snow, 4, 77, 14, 81, 20, 1).line(INK.snow, 4, 81, 20, 76, 32, 1);
    rain(p, 8); rain(p, 21);
    return p;
  },
  // 터지는 오리앙과 갑판에 선 소년
  orientBlast() {
    const p = starry();
    for (const [r, ink, tone] of [[34, INK.rome, -0.8], [26, INK.rome, 0.4], [18, INK.dawn, 0.8], [10, INK.dawn, 2.8]]) p.paint(ellipse(58, 34, r, r * 0.92), ink, { tone, detail: (x, y) => (cloud(x, y, 7, 5) - 0.5) * 2.4, clip: (x, y) => Math.hypot(x - 58, y - 34) < r * (0.72 + cloud(x, y, 9, 8) * 0.5) });
    waves(p, INK.sea, 58, -0.8);
    for (let i = 0; i < 22; i += 1) p.paint(limb(58 + (noise(i, 1, 3) - 0.5) * 30, 60 + i, 0.6, 62 + (noise(i, 2, 3) - 0.5) * 34, 60 + i, 0.6), INK.dawn, { tone: 1.4 });
    sail(p, 12, 63, 0.42, INK.britain, -1.2); sail(p, 88, 62, 0.38, INK.france, -1.2);
    p.paint(curve([[34, 56], [38, 64], [44, 68], [74, 68], [82, 55], [74, 60], [42, 60]]), INK.black, { tone: 0.6 });
    for (let i = 0; i < 22; i += 1) { const a = noise(i, 1, 13) * 6.28; const r = 20 + noise(i, 2, 13) * 24; const x = 58 + Math.cos(a) * r; const y = 32 + Math.sin(a) * r * 0.8; p.paint(limb(x, y, 0.9, x + Math.cos(a + 1) * 5, y + Math.sin(a + 1) * 4, 0.7), INK.leather, { tone: -0.6 }); }
    launch(p, 28, 89, 0.78, [(at) => tar(p, ...at(-14, 0), 0.95, { tone: 0, look: 0.8 }), (at) => tar(p, ...at(2, 0), 0.95, { tone: 0, look: 0.8, right: [8, -9] })], { tone: -0.3 });
    crouch(p, 66, 90, 0.7, INK.france, { side: -1, low: false }); p.paint(limb(52, 91, 1.4, 80, 89, 1.4), INK.leather, { tone: 0.2 });
    return p;
  },
  // 나폴리만의 저녁. 돛대 아래의 늙은 제독
  minervaYard() {
    const p = sky(INK.dawn, (y) => -0.4 + y / 28);
    p.paint(shape([[4, 44], [24, 22], [30, 24], [36, 21], [60, 44]], { round: 0.3 }), INK.rock, { tone: -0.5 }); smoke(p, [[31, 17, 5], [36, 11, 7], [44, 6, 8]], -0.2);
    waves(p, INK.sea, 44, -0.5);
    sail(p, 66, 50, 0.44, INK.britain, -0.7);
    deck(p, { top: 60, mast: 84, guns: [14] });
    p.paint(limb(60, 8, 1.2, 96, 6, 1.6), INK.leather, { tone: 0 }).paint(limb(64, 8, 0.5, 64, 26, 0.5), INK.cream, { tone: 0.2 });
    officer(p, 48, 91, 1.22, { hat: false, hair: INK.snow, ink: INK.umber, look: -0.8, left: [-1, -9], right: [1, -9], flash: false });
    p.paint(limb(45.6, 80, 0.9, 50.6, 80, 0.9), INK.cream, { tone: 0.6 });
    officer(p, 27, 91, 1.16, { hair: INK.leather, look: 0.8 });
    for (const x of [64, 74]) { p.paint(limb(x + 5, 55, 0.6, x + 5, 86, 0.8), INK.leather, { tone: 0.6 }); person(p, x, 89, 1.08, INK.cream, { hat: INK.black, look: -0.8, right: [5, -11] }); }
    return p;
  },
  // 런던의 호텔 방. 등을 돌린 부부
  londonHotel() {
    const p = salon({ night: true, wall: INK.rome, drape: INK.umber });
    desk(p, 50, 78, 26);
    dame(p, 72, 91, 1.24, INK.leaf, INK.leather);
    nelson(p, 27, 92, 1.24, { hat: false, look: -0.8 });
    p.paint(ellipse(48, 92, 4.6, 1.4), INK.cream, { tone: 0.4 }).line(INK.leather, 2, 45, 92, 51, 92, 0.4);
    return p;
  },
  // 포연 속에서 편지를 봉하는 제독
  waxSeal() {
    const p = sky(INK.silver, (y) => -0.4 + y / 40);
    p.paint(flat(0, 36, SIZE, 8), INK.roof, { tone: -0.2 }); for (const [x, h] of [[16, 20], [40, 12], [70, 22]]) p.paint(flat(x, 38 - h * 0.6, 5, h * 0.6 + 4), INK.terracotta, { tone: -0.2 }).paint(shape([[x - 1, 38 - h * 0.6], [x + 2.5, 38 - h * 1.5], [x + 6, 38 - h * 0.6]], { round: 0.1 }), INK.leaf, { tone: 0.2 });
    waves(p, INK.sea, 43, -0.2);
    p.paint(flat(6, 44, 24, 5), INK.leather, { tone: -0.4 }); fire(p, 18, 45, 0.5); banner(p, INK.denmark, 40, 48, 16);
    smoke(p, [[10, 34, 9], [28, 30, 10], [52, 36, 9], [66, 32, 8], [90, 34, 9]], 0);
    deck(p, { top: 60, mast: 88, guns: [] });
    p.paint(flat(34, 72, 24, 18), INK.horse, { tone: 0.3, detail: beams }).paint(flat(32, 69, 28, 4), INK.leather, { tone: 1 });
    p.paint(flat(40, 67.4, 12, 3), INK.cream, { tone: 1 }).paint(ellipse(46, 68.6, 1.5, 1.2), INK.rome, { tone: 1 }).paint(limb(56, 61, 0.9, 56, 69, 0.9), INK.cream, { tone: 0.8 }).paint(ellipse(56, 58.6, 1.4, 2.4), INK.dawn, { tone: 3 });
    nelson(p, 26, 91, 1.26, { look: 0.8, right: [11, -17] });
    officer(p, 72, 90, 1.12, { hair: INK.ginger, look: -0.8, left: [-6, -13] });
    return p;
  },
  // 어두운 배 위에서 불로뉴의 불빛을 기다리는 사람
  boulogneNight() {
    const p = starry();
    p.paint(shape([[0, 40], [20, 30], [44, 33], [70, 27], [96, 34], [96, 46], [0, 46]], { round: 0.3 }), INK.rock, { tone: -1.2 });
    waves(p, INK.sea, 43, -1);
    for (let i = 0; i < 6; i += 1) { p.paint(curve([[6 + i * 16, 47], [18 + i * 16, 47], [16 + i * 16, 50.6], [8 + i * 16, 50.6]]), INK.black, { tone: 0.6 }).paint(limb(12 + i * 16, 47, 0.5, 12 + i * 16, 38, 0.4), INK.leather, { tone: -0.4 }); p.paint(limb(18 + i * 16, 48, 0.5, 22 + i * 16, 48, 0.5), INK.iron, { tone: 0.8 }); if (i % 2) p.paint(ellipse(10 + i * 16, 47, 3, 2), INK.dawn, { tone: 2.6 }); }
    smoke(p, [[26, 42, 6], [58, 41, 7], [88, 42, 5]], -0.9);
    for (const [x, y] of [[14, 57], [42, 56]]) p.paint(curve([[x - 8, y - 2], [x + 8, y - 2], [x + 5, y + 1.6], [x - 5, y + 1.6]]), INK.black, { tone: 0.8 });
    deck(p, { top: 68, night: true, mast: 88, guns: [] });
    nelson(p, 28, 93, 1.2, { look: 0.8, right: [3, -9], tone: 0 });
    p.paint(flat(46, 88, 34, 4), INK.leather, { tone: 0 });
    sleeper(p, 53, 83.6, 5, { hat: INK.sand, skin: INK.pale }); p.paint(curve([[57, 82], [74, 81], [80, 85], [80, 89], [56, 89]]), INK.cream, { tone: -0.1 }).paint(ellipse(70, 84.6, 4, 2), INK.rome, { tone: 0 });
    p.paint(flat(38, 76, 4.6, 6.4), INK.bronze, { tone: 0.6 }).paint(ellipse(40.3, 79, 1.5, 2.2), INK.dawn, { tone: 3 });
    return p;
  },
  // 두 해 동안 툴롱을 지켜보는 빅토리호의 새벽
  longWatch() {
    const p = sky(INK.night, (y) => 0.4 + y / 16);
    stars(p, 26, 5, 22);
    p.paint(ellipse(74, 14, 5, 5), INK.snow, { tone: 1 });
    p.paint(shape([[0, 44], [24, 34], [40, 38], [56, 32], [80, 38], [96, 34], [96, 46], [0, 46]], { round: 0.3 }), INK.rock, { tone: -0.3 });
    waves(p, INK.sea, 44, -0.3);
    for (const [x, s] of [[16, 0.36], [40, 0.3], [62, 0.26]]) sail(p, x, 50, s, INK.britain, -0.5);
    deck(p, { top: 61, mast: 84, guns: [58] });
    nelson(p, 38, 91, 1.26, { look: -0.8 });
    officer(p, 70, 90, 1.34, { hair: INK.leather, look: -0.8 });
    p.paint(flat(6, 80, 13, 10), INK.leather, { tone: 0.6 }); for (const [x, y] of [[9, 79], [13, 78], [16, 79.6], [11, 76.6]]) p.paint(ellipse(x, y, 2, 1.8), INK.yellow, { tone: 0.8 });
    return p;
  },
  // 포츠머스의 바닷가. 무릎을 꿇고 배웅하는 사람들
  portsmouthCrowd() {
    const p = seaView(false, 40);
    sail(p, 74, 52, 0.75, INK.britain); sail(p, 44, 45, 0.3, INK.britain);
    p.paint(curve([[0, 66], [40, 62], [70, 68], [96, 66], [96, 98], [0, 98]]), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y, 4, 6) - 0.5) * 1.8 });
    launch(p, 76, 72, 0.6, [(at) => tar(p, ...at(-14, 0), 0.95, { look: -0.8 }), (at) => tar(p, ...at(10, 0), 0.95, { look: -0.8 })]);
    nelson(p, 52, 84, 1.24, { look: -0.8, right: [6, -18] });
    kneeler(p, 32, 86, 1.08, INK.umber, { hat: INK.snow }); kneeler(p, 18, 82, 1, INK.leaf, { hat: INK.leather }); kneeler(p, 74, 90, 1.08, INK.qi, { side: -1, hat: INK.sand });
    dame(p, 8, 86, 1.06, INK.rome, INK.ginger); person(p, 88, 89, 1.08, INK.leather, { hat: INK.hair, look: -0.8, left: [-5, -20] });
    back(p, [[14, 103], [32, 105], [50, 104], [68, 105], [86, 103]], [INK.leather, INK.pompey, INK.umber, INK.leaf, INK.rome], 1.05);
    return p;
  },
  // 신호 깃발이 오르는 마지막 아침
  lastMorning() {
    const p = sky(INK.water, (y) => 1.4 + y / 30);
    waves(p, INK.sea, 46, 0.3);
    for (let i = 0; i < 9; i += 1) sail(p, 4 + i * 11, 49 + Math.abs(i - 4) * 0.5, 0.2, i % 3 ? INK.france : INK.spain);
    deck(p, { top: 62, mast: 74, guns: [] });
    // 신호 깃발
    const inks = [INK.rome, INK.pompey, INK.yellow, INK.snow];
    p.line(INK.cream, 3, 78, -2, 92, 52, 0.5);
    for (let i = 0; i < 7; i += 1) { const x = 79 + i * 1.8; const y = 2 + i * 7; p.paint(shape([[x, y], [x + 10, y + 1.4], [x + 9.4, y + 6.4], [x + 1, y + 5]], { round: 0.1 }), inks[i % 4], { tone: 0.8 }).paint(shape([[x + 3.4, y + 1.6], [x + 6.6, y + 2], [x + 6.6, y + 4.8], [x + 3.6, y + 4.4]], { round: 0.1 }), inks[(i + 2) % 4], { tone: 0.8 }); }
    nelson(p, 30, 92, 1.28, { look: 0.8, right: [6, -13] });
    officer(p, 50, 91, 1.12, { hair: INK.hair, look: -0.8 }); officer(p, 12, 90, 1.12, { hair: INK.leather, look: 0.8 });
    tar(p, 88, 91, 1.12, { left: [-2, -23], right: [3, -25] });
    return p;
  },
  // 배 밑의 어둠. 하디의 손을 잡은 넬슨
  cockpit() {
    const p = below({ tone: -0.8, light: [50, 22] });
    hammock(p, 25, 38, -0.4); hammock(p, 74, 40, -0.4);
    p.paint(limb(25, 60, 2.4, 25, 86, 2.4), INK.leather, { tone: -0.2 });
    p.paint(curve([[25, 66], [36, 64], [38, 80], [26, 82]]), INK.cream, { tone: 0.4 });
    sleeper(p, 35, 71, 6.4, { hat: INK.snow, skin: INK.pale, tone: 0.8 });
    p.paint(curve([[40, 69], [56, 71], [76, 78], [80, 86], [32, 87], [36, 78]]), INK.snow, { tone: 0.3, detail: (x, y) => (Math.floor(x * 0.7 + y) % 9 === 0 ? -0.9 : 0.1) });
    // 하디의 큰 손을 잡은 왼손
    kneeler(p, 66, 91, 1.42, INK.night, { side: -1, hat: INK.leather, tone: 1.5 });
    p.paint(limb(46, 74, 1.6, 57, 79, 1.2), INK.cream, { tone: 0.6 }).paint(ellipse(57.6, 79.4, 1.6, 1.4), INK.pale, { tone: 0.8 });
    person(p, 16, 92, 1.18, INK.qi, { hat: INK.silver, look: 0.8, right: [7, -14] }); robed(p, 87, 93, 1.16, INK.black, { hat: INK.leather, look: -0.8, left: [-2, -10], right: [1, -10], robe: true });
    p.paint(curve([[26, 90], [38, 88], [42, 92], [28, 94]]), INK.night, { tone: 1.8 }); for (const [x, y] of [[32, 90.4], [36, 90], [34, 92]]) p.paint(ellipse(x, y, 0.9, 0.8), INK.snow, { tone: 1.2 });
    return p;
  },
  // 템스강을 거슬러 가는 검은 배
  thamesFuneral() {
    const p = sky(INK.silver, (y) => -0.2 + y / 44);
    p.paint(flat(0, 34, SIZE, 14), INK.roof, { tone: -0.5, detail: (x, y) => (Math.floor(x) % 7 < 1 || Math.floor(y) % 5 === 0 ? -0.5 : 0.1) });
    // 세인트폴 대성당의 둥근 지붕
    p.paint(flat(42, 28, 24, 18), INK.ashlar, { tone: -0.1 }).paint(flat(46, 21, 16, 8), INK.ashlar, { tone: 0.1, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.7 : 0.1) }).paint(ellipse(54, 21, 9, 10), INK.iron, { tone: 0.4, clip: (x, y) => y < 21, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.5 : 0.1) }).paint(limb(54, 5, 1.2, 54, 12, 1.6), INK.bronze, { tone: 0.4 }).paint(limb(52, 5.6, 0.4, 56, 5.6, 0.4), INK.bronze, { tone: 0.6 });
    for (const x of [39, 66]) p.paint(flat(x, 20, 5, 26), INK.ashlar, { tone: 0 }).paint(ellipse(x + 2.5, 20, 2.6, 4), INK.iron, { tone: 0.2 });
    waves(p, INK.water, 48, -0.6);
    launch(p, 14, 58, 0.36, []); launch(p, 84, 57, 0.34, []);
    // 검은 차일을 친 장례 배
    launch(p, 46, 78, 1.25, [
      (at) => { for (const dx of [-20, -11, 14, 22]) tar(p, ...at(dx, -1), 0.88, { ink: INK.black, tone: 0, look: 0.8 }); },
      (at) => {
        p.paint(shape([at(-8, -24), at(11, -24), at(13, -19), at(-10, -19)], { round: 0.2 }), INK.black, { tone: 0.8 });
        for (const dx of [-8, 11]) p.paint(limb(...at(dx, -21), 1, ...at(dx, -4), 1), INK.black, { tone: 0.8 });
        p.paint(shape([at(-6, -13), at(8, -13), at(10, -5), at(-8, -5)], { round: 0.1 }), INK.leather, { tone: 0.9 }).paint(shape([at(-3, -14), at(6, -14), at(8, -8), at(-4, -8)], { round: 0.2 }), INK.snow, { tone: 0.6 }).paint(limb(...at(-3.6, -11), 0.9, ...at(7, -11), 0.9), INK.rome, { tone: 0.8 }).paint(limb(...at(1.6, -14), 0.9, ...at(2, -8), 0.9), INK.rome, { tone: 0.8 });
      },
    ], { tone: -0.9 });
    back(p, [[8, 103], [26, 104], [44, 103], [62, 104], [80, 103], [94, 104]], [INK.black, INK.pompey, INK.black, INK.umber, INK.black, INK.pompey], 0.95);
    return p;
  },
};
