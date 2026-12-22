import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, camp, glitter, hut, ridge, ship, sky, starry, tent, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { flat } from './terrain.js';

// 조조 편의 배경. 낙양과 허도, 업성의 모습은 모두 게임용 각색이다.

const flame = (p, x, y, size) => {
  p.paint(curve([[x - 6 * size, y], [x - 5 * size, y - 8 * size], [x - 1 * size, y - 18 * size], [x + 4 * size, y - 10 * size], [x + 6 * size, y]]), INK.dawn, { tone: 1.4, edge: false });
  p.paint(curve([[x - 3 * size, y], [x - 2 * size, y - 6 * size], [x + 1 * size, y - 11 * size], [x + 3 * size, y]]), INK.yellow, { tone: 2, edge: false });
};
const smoke = (p, x, y, size) => { for (let i = 0; i < 5; i += 1) p.paint(ellipse(x + Math.sin(i * 1.7) * 4 * size, y - i * 8 * size, (4 + i * 1.6) * size, (3 + i) * size), INK.hide, { tone: -0.4 - i * 0.1, edge: false }); };
const grave = (p, x, y, size, ink = INK.grass) => p.paint(curve([[x - 26 * size, y], [x - 20 * size, y - 14 * size], [x, y - 22 * size], [x + 20 * size, y - 14 * size], [x + 26 * size, y]]), ink, { tone: -0.3, detail: (px, py) => (cloud(px, py, 6, 3) - 0.5) * 2 });
const stele = (p, x, y, size) => p.paint(shape([[x - 6 * size, y - 24 * size], [x + 6 * size, y - 24 * size], [x + 6 * size, y], [x - 6 * size, y]], { round: 0.4 }), INK.stone, { tone: 0.3, detail: (px, py) => (Math.floor(py) % 4 === 0 && Math.abs(px - x) < 3 * size ? -1.4 : 0) }).paint(flat(x - 9 * size, y - 2 * size, 18 * size, 4 * size), INK.stone, { tone: -0.3 });
const rows = (p, top, ink, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (Math.floor(x * 0.7 + Math.abs(x - 48) * (y - top) * 0.004) % 7 === 0 ? -1.4 : (noise(Math.floor(x), Math.floor(y / 3), 6) - 0.5) * 1.4) });
const rain = (p, seed) => { for (let i = 0; i < 60; i += 1) { const x = Math.floor(noise(i, 1, seed) * 96); const y = Math.floor(noise(i, 2, seed) * 90); p.line(INK.snow, 1, x, y, x - 2, y + 6, 1); } };
// 낮은 상 위에 놓은 물건 하나를 크게 비춘 방
function table(night) {
  const p = tent(INK.wei);
  if (night) p.paint(flat(0, 0, SIZE, SIZE), INK.night, { tone: -0.4, edge: false, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 2 === 0 && Math.hypot(x - 48, y - 60) > 34 });
  p.paint(flat(14, 66, 68, 8, -0.4), INK.leather, { tone: 0.8 }).paint(flat(18, 74, 6, 18), INK.leather).paint(flat(72, 74, 6, 18), INK.leather);
  return p;
}
const river = (ink, glow, water) => { const p = sky(ink, glow); ridge(p, INK.far, 44, 16, 6, -0.2); waves(p, INK.water, 44, water); return p; };

export const CAOCAO = {
  hanCamp: () => camp(INK.wei),
  hanTentHall: () => tent(INK.wei),
  hanTentNight: () => table(true),
  hanCourt: () => court(INK.han, { pillar: INK.rome, rug: INK.rome }),
  yeHall: () => court(INK.wei, { pillar: INK.black, rug: INK.wei }),
  scholarHall() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.leaf, 46, 18, 4, 0.1);
    field(p, 62, INK.sand, -0.3);
    hall(p, 48, 68, 1.05);
    person(p, 36, 88, 0.9, INK.cream);
    person(p, 60, 88, 0.9, INK.wei);
    pine(p, 10, 84, 0.8);
    return p;
  },
  // 고향 초현의 집. 매와 개를 몰고 놀던 들판
  qiaoHouse() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 24);
    ridge(p, INK.far, 48, 14, 7, 0.6);
    field(p, 52, INK.grass, -0.1);
    hall(p, 34, 64, 0.66);
    hut(p, 78, 62, 0.7);
    p.paint(curve([[40, 64], [50, 64], [62, 80], [66, 100], [34, 100], [44, 80]]), INK.sand, { tone: -0.2, edge: false });
    person(p, 56, 84, 0.9, INK.wei);
    p.paint(ellipse(70, 84, 6, 3), INK.leather, { tone: 0.7 }).paint(ellipse(77, 81, 3, 2.6), INK.leather, { tone: 0.8 });
    p.paint(curve([[52, 30], [60, 24], [66, 29], [73, 23], [80, 28], [71, 31], [66, 35], [60, 31]]), INK.leather, { tone: 0.4 });
    return p;
  },
  // 다섯 빛깔 몽둥이를 건 낙양 북문
  northGate() {
    const p = starry();
    wall(p, 32, 34, INK.stone, { towers: [], tone: -0.7 });
    hall(p, 48, 32, 0.9, -0.9);
    p.paint(shape([[37, 66], [37, 44], [48, 37], [59, 44], [59, 66]], { round: 0.5 }), INK.black, { tone: 0.2 });
    field(p, 66, INK.sand, -1.4);
    [INK.qi, INK.rome, INK.yellow, INK.snow, INK.black].forEach((ink, i) => { for (const side of [-1, 1]) p.paint(limb(48 + side * (16 + i * 6), 48, 1.7, 48 + side * (16 + i * 6), 68, 2.2), ink, { tone: 0.8 }); });
    for (const x of [33, 63]) p.paint(ellipse(x, 40, 2.6, 4), INK.dawn, { tone: 2.4 });
    person(p, 42, 86, 1, INK.wei);
    person(p, 60, 88, 1, INK.dong);
    return p;
  },
  nightFarm() {
    const p = starry();
    ridge(p, INK.night, 52, 20, 9, 0.9);
    field(p, 58, INK.night, 0.6);
    hut(p, 48, 72, 1.3);
    p.paint(ellipse(49, 66, 5, 7), INK.dawn, { tone: 2.2, edge: false });
    for (const x of [14, 22, 80, 88]) p.paint(limb(x, 66, 1.2, x, 78, 1.2), INK.leather, { tone: -0.3 });
    rider(p, 24, 90, 0.9, INK.wei, INK.black);
    return p;
  },
  // 술을 마시는 산조의 장수들
  wineCamp() {
    const p = tent(INK.hebei);
    [INK.hebei, INK.warlord, INK.leaf, INK.rome].forEach((ink, i) => person(p, 21 + i * 18, 62, 0.8, ink));
    p.paint(flat(16, 64, 64, 6, -0.4), INK.leather, { tone: 0.8 });
    for (const x of [24, 36, 50, 62, 73]) p.paint(ellipse(x, 62, 3.4, 3), INK.bronze, { tone: 0.8 });
    person(p, 48, 92, 1.1, INK.wei);
    return p;
  },
  // 사람이 사라진 들
  boneField() {
    const p = sky(INK.dawn, (y) => -0.4 + y / 40);
    sun(p, 66, 32, 5);
    ridge(p, INK.far, 52, 18, 8, -0.7);
    field(p, 54, INK.sand, -1.3);
    hut(p, 24, 62, 0.6);
    for (const [x, y] of [[20, 78], [44, 72], [62, 84], [80, 74], [36, 90]]) p.paint(limb(x - 6, y, 1.2, x + 5, y - 2, 1.2), INK.cream, { tone: 0.3 }).paint(ellipse(x + 8, y - 2, 2.8, 2.4), INK.cream, { tone: 0.5 });
    p.paint(limb(80, 62, 2.2, 82, 36, 1.4), INK.black, { tone: 0.4 }).paint(limb(82, 46, 1.2, 92, 38, 0.9), INK.black, { tone: 0.4 }).paint(limb(81, 42, 1.2, 72, 34, 0.9), INK.black, { tone: 0.4 });
    for (const [x, y] of [[72, 32], [60, 26], [50, 34]]) p.paint(curve([[x - 5, y - 2], [x, y + 1], [x + 5, y - 3], [x + 1, y + 3]]), INK.black, { tone: 0.6 });
    return p;
  },
  // 나무로 깎은 포신의 모습 앞에서
  woodStatue() {
    const p = sky(INK.far, (y) => 0.6 + y / 40);
    ridge(p, INK.leaf, 50, 16, 5, -0.8);
    field(p, 56, INK.grass, -0.9);
    person(p, 48, 66, 1.2, INK.leather);
    p.paint(ellipse(48, 39, 5, 5.6), INK.leather, { tone: 0.6 }).paint(flat(34, 66, 28, 6), INK.stone, { tone: 0 });
    for (const x of [26, 70]) { banner(p, INK.snow, x, 34, 32); p.paint(ellipse(x + (x < 48 ? 10 : -8), 70, 2.4, 4), INK.dawn, { tone: 2 }); }
    for (const x of [28, 48, 68]) person(p, x, 92, 0.95, x === 48 ? INK.wei : INK.iron);
    return p;
  },
  burningRoad() {
    const p = sky(INK.night, (y) => 0.6 + y / 26);
    ridge(p, INK.night, 52, 18, 5, 0.8);
    field(p, 56, INK.sand, -1.8);
    for (const [x, y] of [[28, 72], [64, 68]]) { p.paint(flat(x - 11, y - 9, 22, 8), INK.leather, { tone: -0.3 }); for (const side of [-1, 1]) p.paint(ellipse(x + side * 8, y, 5, 5), INK.leather, { tone: 0.3 }); flame(p, x, y - 8, 1.1); smoke(p, x + 4, y - 28, 0.8); }
    rider(p, 74, 90, 0.9, INK.warlord, INK.black);
    return p;
  },
  locustField() {
    const p = sky(INK.bamboo, (y) => 0.4 + y / 40);
    ridge(p, INK.far, 48, 14, 7, 0);
    rows(p, 52, INK.sand, -0.7);
    hut(p, 72, 60, 0.7);
    person(p, 30, 80, 1, INK.stone);
    for (let i = 0; i < 110; i += 1) { const x = Math.floor(noise(i, 3, 5) * 96); const y = Math.floor(noise(i, 4, 5) * 78); p.dot(INK.black, 1, x, y, 2 + (i % 2), 1).dot(INK.leaf, 3, x + 1, y - 1, 1, 1); }
    return p;
  },
  ruinedLuoyang() {
    const p = sky(INK.far, (y) => 0.3 + y / 36);
    ridge(p, INK.far, 46, 14, 4, -0.2);
    paving(p, 62, INK.stone, -0.9);
    for (const [x, top] of [[18, 40], [30, 30], [46, 46], [62, 26], [78, 42]]) p.paint(limb(x, top, 2.4, x, 66, 2.4), INK.black, { tone: 0.2 });
    p.paint(limb(28, 30, 1.8, 48, 44, 1.8), INK.black, { tone: 0.4 });
    p.paint(flat(4, 56, 34, 10), INK.stone, { tone: -0.7, detail: (x, y) => (cloud(x, y, 4, 3) - 0.5) * 3 });
    for (const x of [8, 24, 70, 86]) p.paint(curve([[x - 5, 74], [x - 3, 64], [x, 70], [x + 2, 62], [x + 6, 74]]), INK.leaf, { tone: -0.4 });
    person(p, 48, 84, 1, INK.black);
    person(p, 36, 88, 0.85, INK.stone);
    person(p, 60, 88, 0.85, INK.han);
    return p;
  },
  // 둔전에서 땅을 가는 소
  tuntian() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 46, 16, 9, 0.2);
    rows(p, 50, INK.leather, 0.5);
    for (const [x, y] of [[20, 54], [36, 52], [78, 55]]) hut(p, x, y, 0.5);
    for (const [x, y, size] of [[34, 72, 0.9], [64, 84, 1.1]]) {
      p.paint(ellipse(x, y - 8 * size, 11 * size, 6 * size), INK.leather, { tone: -0.4 }).paint(ellipse(x + 13 * size, y - 9 * size, 4.6 * size, 4 * size), INK.leather, { tone: -0.2 }).paint(limb(x + 13 * size, y - 12 * size, 1.2, x + 18 * size, y - 16 * size, 0.8), INK.cream);
      for (const dx of [-7, -3, 5, 8]) p.paint(limb(x + dx * size, y - 5 * size, 1.7 * size, x + dx * size, y, 1.5 * size), INK.leather, { tone: -0.6 });
      p.paint(limb(x - 10 * size, y - 7 * size, 1, x - 22 * size, y + 1, 1.2), INK.bamboo, { tone: 0.5 });
      person(p, x - 24 * size, y + 2, size * 0.85, INK.cream);
    }
    return p;
  },
  barleyField() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 44, 12, 3, 0.3);
    p.paint(flat(0, 48, SIZE, 48), INK.yellow, { tone: -0.3, detail: (x, y) => (Math.floor(x + Math.sin(y * 0.4) * 2) % 3 === 0 ? -1.2 : (noise(Math.floor(x), Math.floor(y / 4), 8) - 0.5) * 1.6) });
    p.paint(curve([[44, 48], [50, 48], [60, 70], [76, 100], [40, 100], [46, 70]]), INK.sand, { tone: 0, edge: false });
    rider(p, 28, 84, 1.1, INK.wei, INK.black);
    person(p, 66, 72, 0.8, INK.iron);
    person(p, 76, 90, 0.95, INK.stone);
    return p;
  },
  // 군사들이 바라보는 앞길. 매실 숲은 말 속에만 있다.
  plumRoad() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 30);
    sun(p, 48, 18, 6);
    ridge(p, INK.rock, 54, 20, 7, 0.1);
    field(p, 56, INK.sand, 0.2);
    rider(p, 70, 74, 0.9, INK.wei, INK.black);
    for (let i = 0; i < 6; i += 1) person(p, 10 + i * 11, 80 + (i % 3) * 5, 0.8, i % 2 ? INK.wei : INK.iron);
    return p;
  },
  whiteGate() {
    const p = sky(INK.far, (y) => 0.6 + y / 34);
    wall(p, 36, 28, INK.snow, { towers: [], tone: -0.6 });
    hall(p, 48, 36, 0.95, -0.1);
    p.paint(shape([[39, 64], [39, 48], [48, 42], [57, 48], [57, 64]], { round: 0.5 }), INK.black, { tone: 0.2 });
    waves(p, INK.water, 64, -0.5);
    p.paint(curve([[-4, 100], [-4, 82], [28, 76], [66, 76], [100, 82], [100, 100]]), INK.sand, { tone: -0.5 });
    person(p, 48, 90, 1, INK.lu);
    p.paint(limb(43, 78, 1, 53, 78, 1), INK.bamboo, { tone: 1 }).paint(limb(43, 82, 1, 53, 82, 1), INK.bamboo, { tone: 1 });
    for (const x of [28, 68]) person(p, x, 92, 1, INK.wei);
    return p;
  },
  // 매실을 띄운 술과 두 사람
  plumPavilion() {
    const p = sky(INK.night, (y) => 1.6 + y / 30);
    ridge(p, INK.leaf, 50, 18, 4, -0.6);
    field(p, 62, INK.grass, -0.8);
    p.line(INK.cream, 4, 70, 0, 64, 12, 2).line(INK.cream, 4, 64, 12, 71, 16, 2).line(INK.cream, 4, 71, 16, 63, 32, 2);
    p.paint(limb(16, 66, 2.8, 16, 26, 2.8), INK.rome).paint(limb(80, 66, 2.8, 80, 26, 2.8), INK.rome, { tone: -0.3 });
    p.paint(curve([[4, 32], [16, 20], [48, 8], [80, 20], [92, 32], [48, 28]], { round: 0.5 }), INK.roof, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.1) });
    person(p, 28, 80, 1.1, INK.wei);
    person(p, 68, 80, 1.1, INK.shu);
    p.paint(flat(36, 68, 24, 5, -0.3), INK.leather, { tone: 0.8 }).paint(flat(39, 73, 3, 9), INK.leather).paint(flat(54, 73, 3, 9), INK.leather);
    p.paint(ellipse(48, 63, 5, 4.6), INK.bronze, { tone: 0.8 });
    for (const x of [40, 56]) p.paint(ellipse(x, 67, 2.4, 1.8), INK.leaf, { tone: 1 });
    return p;
  },
  autumnRoad() {
    const p = sky(INK.dawn, (y) => 1.5 + y / 28);
    ridge(p, INK.far, 50, 22, 6, 0.5);
    field(p, 54, INK.sand, 0);
    woods(p, [[12, 66, 0.8], [86, 64, 0.8], [92, 80, 1]], 0.3);
    p.paint(curve([[52, 54], [58, 54], [50, 68], [66, 84], [60, 100], [26, 100], [42, 82], [44, 66]]), INK.sand, { tone: 0.9, edge: false });
    rider(p, 48, 72, 0.65, INK.shu, INK.rome);
    person(p, 26, 90, 1.05, INK.wei);
    person(p, 38, 92, 0.95, INK.iron);
    return p;
  },
  burningLetters() {
    const p = tent(INK.wei);
    p.paint(ellipse(48, 78, 22, 6), INK.iron, { tone: 0.2 });
    for (let i = 0; i < 12; i += 1) p.paint(shape([[31 + i * 3, 74 - (i % 3) * 3], [36 + i * 3, 72 - (i % 3) * 3], [38 + i * 3, 78], [33 + i * 3, 79]], { round: 0 }), INK.bamboo, { tone: 0.6 });
    flame(p, 40, 74, 1.4); flame(p, 55, 75, 1.7); flame(p, 47, 72, 1.1);
    person(p, 18, 92, 1.1, INK.wei);
    person(p, 80, 92, 1.1, INK.qin);
    return p;
  },
  qiaoTomb() {
    const p = sky(INK.far, (y) => 0.8 + y / 36);
    ridge(p, INK.leaf, 48, 14, 8, -0.3);
    field(p, 54, INK.grass, -0.5);
    grave(p, 50, 66, 1.1);
    stele(p, 50, 78, 0.9);
    pine(p, 10, 80, 1);
    pine(p, 80, 72, 0.8);
    person(p, 32, 90, 1, INK.wei);
    p.paint(flat(42, 82, 18, 3), INK.leather, { tone: 0.6 }).paint(ellipse(46, 80, 2.4, 3), INK.bronze, { tone: 0.8 }).paint(ellipse(55, 80, 3.4, 2), INK.sand, { tone: 0.6 });
    return p;
  },
  rainRoad() {
    const p = sky(INK.far, (y) => -0.2 + y / 50);
    ridge(p, INK.rock, 60, 44, 6, -1);
    ridge(p, INK.leaf, 72, 18, 3, -1);
    p.paint(curve([[30, 58], [40, 56], [62, 66], [48, 78], [80, 100], [22, 100], [30, 78], [44, 68]]), INK.sand, { tone: -1.2, edge: false });
    rider(p, 52, 72, 0.65, INK.wei, INK.black);
    rider(p, 40, 90, 0.95, INK.wei, INK.horse);
    rain(p, 8);
    return p;
  },
  // 갈석산에서 본 바다
  jieshi() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 26);
    sun(p, 62, 36, 7);
    waves(p, INK.sea, 44, -0.2);
    glitter(p, 62, 46);
    for (const [x, y, w] of [[20, 50, 8], [80, 52, 6]]) p.paint(curve([[x - w, y], [x - 3, y - 12], [x + 2, y - 10], [x + w, y]]), INK.rock, { tone: -0.4 });
    p.paint(curve([[-4, 100], [-4, 70], [14, 62], [34, 68], [42, 80], [54, 100]]), INK.rock, { tone: 0, detail: (x, y) => (cloud(x * 1.4, y, 8, 5) - 0.5) * 2.4 });
    rider(p, 20, 70, 0.95, INK.wei, INK.black);
    return p;
  },
  elephantShip() {
    const p = river(INK.far, (y) => 1.8 + y / 40, 0);
    p.paint(curve([[8, 66], [16, 78], [48, 82], [80, 78], [88, 66], [48, 70]]), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1 : 0) });
    p.paint(ellipse(46, 50, 19, 13), INK.hide, { tone: 0.2 }).paint(ellipse(68, 45, 10, 10), INK.hide, { tone: 0.4 }).paint(ellipse(61, 45, 6, 9), INK.hide, { tone: -0.3 });
    for (const x of [32, 40, 54, 60]) p.paint(limb(x, 58, 4.4, x, 69, 4), INK.hide, { tone: x % 8 ? 0 : -0.5 });
    p.paint(limb(76, 48, 3.6, 82, 62, 2.6), INK.hide, { tone: 0.3 }).paint(limb(74, 53, 1.8, 83, 53, 1), INK.cream, { tone: 0.8 }).dot(INK.black, 0, 71, 42, 2, 2);
    p.line(INK.rome, 4, 16, 76, 80, 76, 1);
    p.paint(curve([[-4, 100], [-4, 88], [40, 86], [100, 92], [100, 100]]), INK.grass, { tone: -0.3 });
    person(p, 30, 95, 0.75, INK.wei);
    person(p, 44, 96, 1, INK.black);
    return p;
  },
  riverFleet() {
    const p = river(INK.far, (y) => 1.2 + y / 36, -0.2);
    for (const [x, y, size, ink] of [[18, 52, 0.24, INK.wei], [38, 53, 0.24, INK.wei], [58, 52, 0.24, INK.wei], [78, 54, 0.26, INK.wei], [28, 68, 0.42, INK.wei], [66, 72, 0.46, INK.wei]]) ship(p, 'panok', ink, x, y, size);
    return p;
  },
  moonShip() {
    const p = starry();
    p.paint(ellipse(66, 20, 8, 8), INK.cream, { tone: 1.4 });
    ridge(p, INK.night, 50, 14, 6, 0.8);
    waves(p, INK.water, 50, -1.7);
    glitter(p, 66, 52);
    for (const [x, y] of [[26, 26], [34, 22], [42, 27]]) p.paint(curve([[x - 4, y - 2], [x, y + 1], [x + 4, y - 3], [x + 1, y + 2]]), INK.black, { tone: 1 });
    ship(p, 'panok', INK.wei, 78, 60, 0.3);
    p.paint(curve([[-6, 80], [60, 76], [70, 72], [66, 90], [56, 100], [-6, 100]]), INK.leather, { tone: -0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1 : 0) });
    person(p, 36, 82, 1.4, INK.rome);
    p.paint(limb(24, 48, 1.4, 52, 72, 1.4), INK.leather, { tone: 0.8 }).paint(shape([[20, 42], [27, 47], [23, 52]], { round: 0.4 }), INK.steel, { tone: 0.8 });
    return p;
  },
  burningFleet() {
    const p = sky(INK.night, (y) => 0.8 + y / 18);
    ridge(p, INK.night, 48, 18, 7, 1);
    waves(p, INK.water, 50, -1.5);
    for (const [x, y, size] of [[18, 58, 0.3], [40, 56, 0.28], [62, 58, 0.3], [82, 60, 0.32], [32, 76, 0.5], [70, 80, 0.56]]) { ship(p, 'panok', INK.wei, x, y, size); flame(p, x - 6 * size, y - 16 * size, size * 2.4); flame(p, x + 12 * size, y - 12 * size, size * 1.9); }
    smoke(p, 40, 34, 1.2); smoke(p, 72, 38, 1.1);
    for (let i = 0; i < 40; i += 1) p.dot(INK.dawn, 4, Math.floor(noise(i, 1, 4) * 96), Math.floor(noise(i, 2, 4) * 70), 1, 1);
    return p;
  },
  bronzeTower() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.far, 52, 14, 5, 0.5);
    waves(p, INK.water, 60, 0.1);
    wall(p, 40, 38, INK.stone, { towers: [], tone: -0.1 });
    hall(p, 48, 40, 1.05);
    hall(p, 48, 16, 0.55);
    p.paint(curve([[30, 8], [36, 2], [44, 6], [50, 1], [54, 6], [48, 11], [38, 11]]), INK.bronze, { tone: 1 });
    p.paint(shape([[42, 80], [54, 80], [58, 100], [38, 100]], { round: 0 }), INK.stone, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1 : 0) });
    for (const x of [22, 74]) banner(p, INK.wei, x, 36, 20);
    return p;
  },
  // 말을 나란히 한 두 사람과 멀리 늘어선 군사들
  horseTalk() {
    const p = sky(INK.far, (y) => 1.6 + y / 36);
    ridge(p, INK.rock, 50, 20, 3, 0.2);
    field(p, 54, INK.sand, 0);
    for (let i = 0; i < 8; i += 1) { person(p, 4 + i * 4.4, 60, 0.5, INK.wei); person(p, 62 + i * 4.4, 60, 0.5, INK.guanzhong); }
    banner(p, INK.wei, 14, 34, 24);
    banner(p, INK.guanzhong, 76, 34, 24);
    rider(p, 32, 86, 1.1, INK.rome, INK.black);
    rider(p, 66, 84, 1.05, INK.guanzhong, INK.horse);
    return p;
  },
  emptyBox() {
    const p = table(true);
    p.paint(flat(30, 48, 36, 18), INK.rome, { tone: -0.2, detail: (x, y) => (Math.floor(x) % 9 === 0 || Math.floor(y) % 8 === 0 ? -0.8 : 0.1) });
    p.paint(shape([[32, 44], [64, 44], [68, 50], [28, 50]], { round: 0.2 }), INK.black, { tone: 0.1 });
    p.paint(shape([[64, 30], [84, 36], [82, 54], [70, 58]], { round: 0.2 }), INK.rome, { tone: 0.5 }).paint(ellipse(75, 44, 3, 4), INK.bronze, { tone: 0.8 });
    p.paint(ellipse(20, 58, 2.8, 5), INK.dawn, { tone: 2.6 }).paint(limb(20, 62, 1.4, 20, 67, 1.4), INK.bronze);
    return p;
  },
  hanzhongRoad() {
    const p = sky(INK.far, (y) => 0.8 + y / 40);
    ridge(p, INK.far, 60, 50, 4, 0.2);
    ridge(p, INK.leaf, 78, 40, 8, -0.8);
    p.paint(curve([[52, 44], [58, 44], [46, 58], [64, 70], [44, 82], [66, 100], [26, 100], [30, 82], [50, 70], [36, 58]]), INK.sand, { tone: -0.6, edge: false });
    for (const [x, y, size] of [[48, 60, 0.45], [54, 72, 0.6], [42, 88, 0.9]]) rider(p, x, y, size, INK.wei, INK.horse);
    pine(p, 86, 88, 1);
    return p;
  },
  ribSupper() {
    const p = table(true);
    p.paint(ellipse(48, 64, 15, 5), INK.cream, { tone: 0.6 }).paint(ellipse(48, 63, 11, 3.4), INK.leather, { tone: 0.4 });
    for (const [x, y] of [[41, 61], [46, 59], [51, 60], [56, 62]]) p.paint(curve([[x - 4, y + 2], [x - 2, y - 4], [x + 4, y - 5], [x + 2, y - 2], [x - 1, y + 2]]), INK.sand, { tone: 0.9 });
    p.paint(limb(66, 62, 0.9, 80, 54, 0.9), INK.leather, { tone: 1 }).paint(limb(67, 65, 0.9, 81, 58, 0.9), INK.leather, { tone: 1 });
    p.paint(ellipse(22, 60, 4, 4), INK.bronze, { tone: 0.8 });
    return p;
  },
  fanchengFlood() {
    const p = sky(INK.far, (y) => -0.1 + y / 44);
    ridge(p, INK.far, 42, 12, 9, -0.7);
    waves(p, INK.water, 42, -0.7);
    wall(p, 42, 20, INK.stone, { towers: [], tone: -0.6 });
    banner(p, INK.wei, 48, 22, 24);
    waves(p, INK.water, 60, -0.5);
    for (const [x, y, size] of [[20, 74, 0.4], [76, 76, 0.42]]) ship(p, 'panok', INK.shu, x, y, size);
    for (const [x, y] of [[44, 82], [58, 90], [34, 92]]) p.paint(limb(x - 8, y, 1.6, x + 8, y - 1, 1.6), INK.leather, { tone: 0.2 });
    rain(p, 12);
    return p;
  },
  // 파낸 뿌리에서 붉은 물이 나온 배나무
  pearTree() {
    const p = sky(INK.night, (y) => 1.2 + y / 28);
    ridge(p, INK.night, 50, 14, 6, 1);
    field(p, 60, INK.leather, -0.8);
    hall(p, 18, 62, 0.5, -0.8);
    p.paint(limb(50, 74, 4.4, 47, 46, 3), INK.leather, { tone: 0 });
    for (const [x, y] of [[28, 34], [66, 30], [40, 22], [74, 42]]) p.paint(limb(47, 48, 2.2, x, y, 1.2), INK.leather, { tone: 0 });
    for (const [x, y, r] of [[30, 34, 10], [46, 22, 12], [64, 28, 11], [74, 42, 8], [48, 38, 10]]) p.paint(ellipse(x, y, r, r * 0.7), INK.snow, { tone: -0.4, detail: (px, py) => (noise(Math.floor(px / 2), Math.floor(py / 2), 5) - 0.5) * 2.6 });
    p.paint(ellipse(50, 80, 18, 6), INK.black, { tone: 0.2 });
    for (const [x, y] of [[40, 82], [50, 84], [60, 81]]) p.paint(limb(50, 74, 1.8, x, y, 1.2), INK.leather, { tone: 0.3 }).paint(ellipse(x, y + 1, 2.6, 1.6), INK.rome, { tone: 0.6 });
    person(p, 80, 92, 1, INK.wei);
    return p;
  },
  gaoling() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 30);
    ridge(p, INK.far, 50, 16, 5, 0.1);
    field(p, 56, INK.grass, -0.9);
    grave(p, 48, 70, 1.5);
    stele(p, 48, 84, 0.9);
    for (const x of [14, 78]) { banner(p, INK.snow, x, 42, 32); person(p, x + 2, 92, 0.9, INK.snow); }
    return p;
  },
};
