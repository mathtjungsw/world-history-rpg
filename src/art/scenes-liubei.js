import { INK } from './palette.js';
import { SIZE, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, flakes, glitter, hut, ridge, sky, starry, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { lamp, line } from './scenes-tang.js';
import { flat } from './terrain.js';

// 유비 편의 배경. 탁현의 뽕나무 집과 융중의 초가, 백제성은 모두 게임용 각색이다. 나머지는 조조 편의 배경을 함께 쓴다.

const blossom = (p, x, y, size) => {
  p.paint(limb(x, y, 2.4 * size, x + 2 * size, y - 20 * size, 1.6 * size), INK.leather, { tone: -0.2 });
  for (const [dx, dy, r] of [[-9, -22, 9], [8, -24, 10], [0, -32, 10]]) p.paint(ellipse(x + dx * size, y + dy * size, r * size, r * 0.75 * size), INK.xia, { tone: 0.8, detail: (px, py) => (noise(Math.floor(px / 2), Math.floor(py / 2), 7) - 0.4) * 2.2 });
};
const river = (p, points) => p.paint(curve(points), INK.water, { tone: 0.2, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.3) * 1.5) % 5 === 0 ? 1.2 : 0) });

export const LIUBEI = {
  // 수레 덮개처럼 둥근 뽕나무와 그 아래의 집
  mulberryHouse() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 52, 10, 5, 0.3);
    field(p, 56, INK.grass, 0);
    hut(p, 24, 70, 1);
    p.paint(limb(66, 74, 3.4, 64, 34, 2.4), INK.leather, { tone: 0.2 });
    p.paint(curve([[38, 36], [40, 24], [52, 13], [66, 10], [80, 14], [91, 25], [92, 36], [78, 40], [65, 37], [52, 41]]), INK.leaf, { tone: 0.6, detail: (x, y) => (noise(Math.floor(x / 2), Math.floor(y / 2), 5) - 0.45) * 2.4 });
    for (let x = 6; x < 92; x += 8) p.paint(limb(x, 72, 1, x, 80, 1), INK.bamboo, { tone: 0.3 });
    p.paint(limb(2, 75, 0.9, 94, 75, 0.9), INK.bamboo, { tone: 0.5 });
    person(p, 58, 90, 0.75, INK.shu);
    person(p, 72, 91, 0.7, INK.stone);
    p.paint(flat(26, 84, 16, 5), INK.sand, { tone: 0.8, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.2 : 0) });
    person(p, 22, 91, 1, INK.leather);
    return p;
  },
  peachGarden() {
    const p = sky(INK.dawn, (y) => 2 + y / 30);
    ridge(p, INK.far, 48, 12, 6, 0.8);
    field(p, 54, INK.grass, 0.1);
    for (const [x, y, size] of [[14, 62, 0.8], [40, 58, 0.6], [62, 58, 0.6], [86, 62, 0.8]]) blossom(p, x, y, size);
    p.paint(flat(34, 66, 28, 5, -0.3), INK.leather, { tone: 0.8 }).paint(flat(37, 71, 3, 7), INK.leather).paint(flat(56, 71, 3, 7), INK.leather);
    for (const x of [41, 48, 55]) p.paint(ellipse(x, 64, 2.4, 2.4), INK.bronze, { tone: 1 });
    blossom(p, 4, 92, 1.1); blossom(p, 94, 92, 1.1);
    person(p, 30, 90, 1.1, INK.leaf);
    person(p, 48, 92, 1.1, INK.yellow);
    person(p, 66, 90, 1.1, INK.black);
    for (let i = 0; i < 26; i += 1) p.dot(INK.xia, 4, Math.floor(noise(i, 1, 9) * 96), Math.floor(30 + noise(i, 2, 9) * 62), 2, 1);
    return p;
  },
  // 허도의 순무밭과 담 너머의 눈
  turnipField() {
    const p = sky(INK.far, (y) => 1.6 + y / 40);
    ridge(p, INK.leaf, 40, 10, 7, 0);
    wall(p, 34, 22, INK.stone, { towers: [], tone: -0.2 });
    hall(p, 76, 36, 0.5);
    person(p, 24, 38, 0.6, INK.wei);
    p.paint(flat(0, 56, SIZE, 40), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(y) % 10 < 3 ? -1.2 : 0.1) });
    for (let row = 0; row < 4; row += 1) for (let i = 0; i < 9; i += 1) {
      const x = 5 + i * 11 + (row % 2) * 4; const y = 62 + row * 10;
      p.paint(ellipse(x, y, 2.6, 2.2), INK.snow, { tone: 0.3 });
      for (const side of [-1, 0, 1]) p.paint(limb(x, y - 2, 1, x + side * 3, y - 7, 0.9), INK.leaf, { tone: 0.6 });
    }
    person(p, 36, 86, 1.1, INK.yellow);
    p.paint(limb(43, 70, 1.1, 54, 88, 1.1), INK.bamboo, { tone: 0.6 }).paint(ellipse(55, 89, 4, 2), INK.iron, { tone: 0.4 });
    person(p, 72, 82, 1, INK.black);
    return p;
  },
  // 단계의 물을 뛰어넘는 적로
  tanStream() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 32);
    ridge(p, INK.far, 44, 16, 5, 0);
    field(p, 50, INK.grass, -0.5);
    river(p, [[60, 48], [70, 48], [62, 60], [74, 72], [70, 100], [24, 100], [34, 78], [42, 62]]);
    for (const x of [6, 15, 24]) rider(p, x + 4, 66, 0.5, INK.warlord, INK.black);
    for (const [x, y] of [[40, 82], [54, 90], [60, 78], [46, 74]]) p.paint(ellipse(x, y, 4, 1.8), INK.snow, { tone: 0.8 });
    rider(p, 58, 72, 1.25, INK.yellow, INK.snow);
    p.paint(curve([[74, 100], [78, 74], [90, 66], [100, 66], [100, 100]]), INK.rock, { tone: 0.1 });
    return p;
  },
  // 눈 덮인 융중의 초가. 문밖에 세 사람이 서 있다.
  thatchedHut() {
    const p = sky(INK.snow, (y) => -0.6 + y / 60);
    ridge(p, INK.far, 48, 24, 6, 0.6);
    field(p, 58, INK.snow, -0.2);
    hut(p, 58, 70, 1.5);
    for (const [x, y, size] of [[8, 68, 0.9], [90, 70, 1]]) pine(p, x, y, size);
    for (let x = 4; x < 40; x += 7) p.paint(limb(x, 72, 1.1, x, 81, 1.1), INK.bamboo, { tone: -0.2 });
    p.paint(limb(1, 76, 0.9, 38, 76, 0.9), INK.bamboo, { tone: 0.1 });
    person(p, 44, 91, 1.05, INK.yellow);
    person(p, 22, 92, 1, INK.leaf);
    person(p, 9, 93, 1, INK.black);
    flakes(p, 46, 3);
    return p;
  },
  // 짐을 지고 유비를 따르는 형주 사람들
  peopleRoad() {
    const p = sky(INK.dawn, (y) => 0.9 + y / 32);
    sun(p, 76, 30, 6);
    ridge(p, INK.far, 46, 14, 7, 0.1);
    field(p, 50, INK.sand, -0.4);
    p.paint(curve([[70, 50], [76, 50], [56, 64], [78, 78], [64, 100], [-4, 100], [28, 80], [40, 62]]), INK.sand, { tone: 0.7, edge: false });
    const clothes = [INK.stone, INK.leather, INK.cream, INK.leaf, INK.iron];
    for (let i = 0; i < 30; i += 1) {
      const y = 56 + Math.floor(i / 6) * 8; const size = 0.4 + (y - 56) / 80;
      const x = 62 - (y - 56) * 0.9 + (i % 6) * 9 * size + noise(i, 1, 3) * 6;
      person(p, x, y, size, clothes[i % 5]);
    }
    p.paint(flat(62, 76, 18, 7), INK.leather, { tone: 0.4 });
    for (const x of [65, 77]) p.paint(ellipse(x, 85, 5, 5), INK.leather, { tone: -0.2 }).paint(ellipse(x, 85, 1.6, 1.6), INK.black);
    person(p, 71, 75, 0.7, INK.shu);
    rider(p, 84, 92, 0.95, INK.yellow, INK.snow);
    return p;
  },
  // 붉은 초를 켠 신방에 칼을 찬 시녀들이 늘어섰다
  brideHall() {
    const p = court(INK.wu, { pillar: INK.rome, rug: INK.rome });
    for (const x of [10, 86]) lamp(p, x, 56);
    for (const side of [-1, 1]) for (let i = 0; i < 3; i += 1) {
      const x = 48 + side * (20 + i * 9); const y = 72 + i * 8;
      person(p, x, y, 0.85, INK.wu);
      p.paint(limb(x - side * 5, y - 6, 0.9, x - side * 5, y - 22, 0.7), INK.steel, { tone: 1 });
    }
    person(p, 41, 86, 1, INK.yellow);
    person(p, 56, 86, 1, INK.rome);
    return p;
  },
  emperorHall() {
    const p = court(INK.shu, { pillar: INK.rome, rug: INK.bronze });
    p.paint(curve([[34, 34], [40, 24], [48, 21], [56, 24], [62, 34], [48, 31]]), INK.leaf, { tone: 0.9 }).paint(limb(48, 32, 1.2, 48, 50, 1.2), INK.bronze, { tone: 1 });
    person(p, 48, 66, 1.05, INK.yellow);
    line(p, 12, 34, 84, 1, INK.shu);
    line(p, 62, 86, 84, 1, INK.shu);
    return p;
  },
  // 강 위로 높이 솟은 백제성의 밤
  baidiPalace() {
    const p = starry();
    p.paint(ellipse(20, 20, 7, 7), INK.cream, { tone: 1.4 });
    ridge(p, INK.night, 58, 34, 4, 0.7);
    p.paint(curve([[40, 78], [48, 52], [60, 42], [80, 40], [100, 46], [100, 82]]), INK.rock, { tone: -1, detail: (x, y) => (noise(Math.floor(x / 3), Math.floor(y / 2), 4) - 0.5) * 2 });
    hall(p, 74, 44, 0.85, -0.7);
    p.paint(ellipse(74, 38, 4, 3.6), INK.dawn, { tone: 1.8, edge: false });
    banner(p, INK.shu, 52, 24, 26);
    waves(p, INK.water, 74, -1.7);
    glitter(p, 20, 76);
    woods(p, [[48, 76, 0.5], [92, 76, 0.5]], 0.6);
    return p;
  },
};
