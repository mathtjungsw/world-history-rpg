import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, camp, glitter, hut, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, fire, paving, person, sun, wall } from './scenes-hellas.js';
import { grazing } from './scenes-steppe.js';
import { gate, lamp, line, table, willow } from './scenes-tang.js';
import { FULL, flat, roof } from './terrain.js';

// 왕건 편의 배경. 송악과 철원, 나주, 서라벌, 완산의 모습은 모두 게임용 각색이다.

// 기와를 얹은 절의 탑. (x, y)는 바닥의 가운데다.
export function pagoda(p, x, y, size, floors, ink = INK.stone, tone = 0) {
  p.paint(flat(x - 11 * size, y - 3 * size, 22 * size, 3 * size), INK.stone, { tone: tone + 0.2 });
  for (let i = 0; i < floors; i += 1) {
    const half = (9 - i * (5 / floors)) * size;
    const top = y - (3 + (i + 1) * 9) * size;
    p.paint(flat(x - half * 0.7, top + 3 * size, half * 1.4, 6 * size), ink, { tone: tone - 0.1 });
    p.paint(shape([[x - half * 0.6, top], [x + half * 0.6, top], [x + half * 1.25, top + 4 * size], [x - half * 1.25, top + 4 * size]], { round: 0.2 }), ink, { tone: tone + 0.6 });
  }
  p.paint(limb(x, y - (3 + floors * 9 + 7) * size, 0.9 * size, x, y - (3 + floors * 9) * size, 1.6 * size), INK.bronze, { tone: 0.9 });
}
// 방 안. 나무 기둥과 종이 창, 마루
export function room(night = false, cloth = INK.cream) {
  const p = new Pixels();
  p.paint(FULL, INK.leather, { tone: night ? -1.2 : -0.5, detail: (x) => (Math.floor(x) % 24 < 2 ? 0.9 : 0) });
  for (const x of [8, 38, 68]) p.paint(flat(x, 14, 20, 34), night ? INK.night : cloth, { tone: night ? 1.4 : 0.2, detail: (px, py) => ((Math.floor(px) - x) % 5 === 0 || Math.floor(py) % 8 === 0 ? -1.4 : 0) });
  p.paint(flat(0, 8, SIZE, 4), INK.leather, { tone: 0.6 }).paint(flat(0, 72, SIZE, 24), INK.leather, { tone: night ? -0.6 : 0.3, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.9 : 0) });
  return p;
}
export const barley = (p, top, tone = 0.4) => p.paint(flat(0, top, SIZE, SIZE - top), INK.yellow, { tone, detail: (x, y) => (Math.floor(x + Math.sin(y * 0.5) * 1.5) % 4 === 0 ? -1.4 : Math.floor(y) % 6 === 0 ? 0.6 : 0) });

export const WANGGEON = {
  // 송악 남쪽의 새집과 스님
  songakHouse() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    ridge(p, INK.leaf, 52, 30, 5, -0.2);
    for (const [x, y, s] of [[10, 48, 0.5], [24, 42, 0.5], [70, 44, 0.5], [86, 50, 0.6]]) pine(p, x, y, s);
    field(p, 56, INK.grass, 0);
    hall(p, 56, 66, 0.82);
    p.paint(flat(4, 74, 40, 16), INK.sand, { tone: -0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1 : 0) });
    for (let x = 7; x < 44; x += 6) p.paint(limb(x, 90, 0.8, x + 1, 78, 0.8), INK.leaf, { tone: 0.8 });
    person(p, 62, 86, 1, INK.stone, { hat: INK.bamboo });
    person(p, 76, 85, 0.95, INK.qin);
    return p;
  },
  // 송악에 쌓는 성
  fortBuild() {
    const p = sky(INK.far, (y) => 1.6 + y / 34);
    ridge(p, INK.leaf, 46, 24, 8, 0);
    field(p, 46, INK.grass, -0.2);
    wall(p, 60, 16, INK.stone, { towers: [], to: 58 });
    p.paint(flat(44, 66, 14, 11), INK.rock, { tone: -0.4 });
    gate(p, 18, 76, 0.5);
    for (const [x, y] of [[62, 74], [70, 75], [66, 69], [80, 76]]) p.paint(flat(x - 4, y - 5, 8, 6), INK.stone, { tone: 0.4 });
    p.paint(limb(58, 80, 1.6, 74, 40, 1.4), INK.leather, { tone: 0.5 }).paint(limb(88, 80, 1.6, 74, 40, 1.4), INK.leather, { tone: 0.3 }).paint(limb(74, 41, 0.7, 74, 58, 0.7), INK.bamboo).paint(flat(69, 57, 10, 6), INK.stone, { tone: 0.8 });
    line(p, 50, 92, 90, 0.8, INK.bamboo, { hat: INK.cream });
    person(p, 24, 91, 1.05, INK.goryeo);
    return p;
  },
  // 꿈속 바다에 선 구층 금탑
  towerSea() {
    const p = starry();
    p.paint(ellipse(48, 34, 26, 26), INK.dawn, { tone: 0.4, edge: false });
    waves(p, INK.sea, 64, 0.2);
    pagoda(p, 48, 72, 0.76, 9, INK.bronze, 0.6);
    p.paint(ellipse(48, 74, 16, 4), INK.rock, { tone: 0 });
    glitter(p, 48, 78);
    return p;
  },
  willowStream() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    ridge(p, INK.leaf, 46, 14, 3, 0.4);
    field(p, 46, INK.grass, 0.3);
    p.paint(curve([[-4, 62], [30, 58], [60, 66], [100, 60], [100, 74], [60, 80], [28, 72], [-4, 76]]), INK.water, { tone: 0.3, detail: (x, y) => (cloud(x * 0.5, y * 2, 8, 4) - 0.5) * 2 });
    willow(p, 26, 62, 1.35);
    grazing(p, 50, 60, 0.8, INK.iron, 0.6);
    person(p, 74, 60, 0.95, INK.leaf);
    person(p, 40, 90, 1.1, INK.goryeo);
    return p;
  },
  najuNight() {
    const p = starry();
    ridge(p, INK.night, 48, 16, 12, 0.9);
    waves(p, INK.sea, 48, -0.6);
    glitter(p, 60, 52);
    ship(p, 'nuseon', INK.goryeo, 70, 62, 0.4);
    ship(p, 'nuseon', INK.goryeo, 28, 58, 0.3);
    field(p, 72, INK.sand, -1.4);
    fire(p, 48, 88, 0.6);
    person(p, 28, 88, 1, INK.goryeo); person(p, 68, 88, 1, INK.iron); person(p, 80, 90, 1, INK.leather);
    return p;
  },
  // 다섯 빛깔 구름이 뜬 냇가
  mokpoStream() {
    const p = sky(INK.water, (y) => 2.8 + y / 50);
    [[INK.rome, 14], [INK.yellow, 18], [INK.cream, 22], [INK.leaf, 26], [INK.water, 30]].forEach(([ink, y], i) => p.paint(curve([[18 + i * 3, y + 3], [30, y - 3], [48, y], [66, y - 4], [80 - i * 2, y + 2], [60, y + 5], [36, y + 5]]), ink, { tone: 1.1, edge: false }));
    ridge(p, INK.leaf, 50, 14, 9, 0.3);
    field(p, 50, INK.grass, 0.2);
    waves(p, INK.water, 68, 0.6);
    for (const [x, y] of [[20, 70], [32, 73], [62, 71]]) p.paint(ellipse(x, y, 6, 3), INK.rock, { tone: 0.5 });
    p.paint(curve([[26, 76], [40, 74], [54, 79], [44, 83], [30, 82]]), INK.cream, { tone: 0.8 });
    person(p, 24, 72, 1.05, INK.water);
    p.paint(shape([[60, 58], [72, 58], [70, 66], [62, 66]], { round: 0.3 }), INK.bamboo, { tone: 0.6 });
    person(p, 80, 66, 0.95, INK.goryeo);
    return p;
  },
  taebongHall: () => { const p = court(INK.black, { pillar: INK.bronze, floor: INK.ashlar, rug: INK.black }); lamp(p, 34, 60); lamp(p, 62, 60); return p; },
  greatShips() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 28);
    sun(p, 20, 30);
    waves(p, INK.sea, 46, 0.3);
    ship(p, 'nuseon', INK.goryeo, 20, 54, 0.26);
    ship(p, 'nuseon', INK.goryeo, 82, 56, 0.3);
    ship(p, 'nuseon', INK.goryeo, 50, 88, 0.74, true);
    return p;
  },
  taebongNight() {
    const p = starry();
    p.paint(ellipse(76, 16, 7, 7), INK.cream, { tone: 1.4 });
    ridge(p, INK.night, 52, 18, 4, 0.8);
    hall(p, 48, 68, 1.2, -1.1);
    paving(p, 70, INK.ashlar, -1.6);
    for (const x of [30, 66]) p.paint(ellipse(x, 56, 2.2, 3.4), INK.dawn, { tone: 2.4 });
    person(p, 46, 88, 1.05, INK.rome, { tone: -0.1 });
    return p;
  },
  mirrorMarket() {
    const p = sky(INK.sand, (y) => 2 + y / 40);
    ridge(p, INK.far, 44, 14, 6, 0.8);
    field(p, 50, INK.sand, 0);
    for (const [x, ink] of [[14, INK.rome], [40, INK.leaf], [84, INK.qin]]) p.paint(flat(x - 9, 44, 18, 14), INK.leather, { tone: -0.4 }).paint(shape([[x - 12, 46], [x + 12, 46], [x + 8, 36], [x - 8, 36]], { round: 0.2 }), ink, { tone: 0.4, detail: (px) => (Math.floor(px) % 6 < 3 ? 0.9 : 0) }).paint(flat(x - 10, 57, 20, 4), INK.bamboo, { tone: 0.6 });
    person(p, 36, 88, 1.15, INK.tang, { hat: INK.black });
    person(p, 64, 88, 1.15, INK.cream, { hat: INK.snow });
    p.paint(ellipse(50, 74, 8, 8), INK.bronze, { tone: 0.6 }).paint(ellipse(50, 74, 5.6, 5.6), INK.steel, { tone: 1.2 });
    return p;
  },
  wangHouse() { const p = room(true); lamp(p, 18, 58); table(p, 70, 18); person(p, 30, 92, 1.2, INK.goryeo); person(p, 48, 90, 1.1, INK.iron); person(p, 64, 92, 1.1, INK.leather); person(p, 80, 91, 1.1, INK.qin); return p; },
  barleyDawn() {
    const p = sky(INK.dawn, (y) => 1 + y / 20);
    ridge(p, INK.rock, 56, 32, 11, -0.5);
    barley(p, 58);
    p.paint(ellipse(16, 62, 14, 10), INK.rock, { tone: 0 }).paint(ellipse(84, 60, 12, 9), INK.rock, { tone: -0.3 });
    person(p, 50, 80, 1.1, INK.black);
    p.paint(flat(38, 74, 26, 10), INK.yellow, { tone: 0.9, edge: false, clip: (x, y) => Math.floor(x + y) % 3 !== 0 });
    return p;
  },
  goryeoThrone: () => court(INK.goryeo, { pillar: INK.rome, floor: INK.stone, rug: INK.goryeo }),
  grainGate() {
    const p = sky(INK.far, (y) => 1.9 + y / 40);
    ridge(p, INK.leaf, 44, 16, 8, 0.3);
    field(p, 52, INK.sand, 0.1);
    gate(p, 30, 66, 0.72);
    for (const [x, y] of [[62, 72], [72, 72], [82, 72], [67, 65], [77, 65]]) p.paint(ellipse(x, y, 5.6, 4.4), INK.cream, { tone: 0.3 }).paint(limb(x - 3, y - 3, 0.8, x + 3, y - 3, 0.8), INK.leather);
    line(p, 14, 88, 90, 0.95, INK.bamboo);
    return p;
  },
  golamFort() {
    const p = sky(INK.snow, (y) => 0.6 + y / 50);
    ridge(p, INK.rock, 50, 30, 4, 0.5);
    field(p, 52, INK.snow, -0.2);
    wall(p, 52, 14, INK.rock, { towers: [] });
    gate(p, 48, 67, 0.62);
    banner(p, INK.goryeo, 16, 30, 24);
    banner(p, INK.goryeo, 80, 30, 24);
    for (const x of [22, 34]) person(p, x, 84, 1, INK.jurchen, { hat: INK.hide });
    fire(p, 48, 86, 0.55);
    for (const x of [62, 74]) person(p, x, 84, 1, INK.goryeo);
    p.paint(ellipse(12, 88, 6, 7), INK.leather, { tone: 0.4 }).paint(ellipse(84, 90, 6, 7), INK.leather, { tone: 0.4 });
    return p;
  },
  mountainTemple() {
    const p = sky(INK.far, (y) => 1.4 + y / 34);
    ridge(p, INK.leaf, 60, 40, 7, -0.3);
    field(p, 62, INK.grass, -0.2);
    hall(p, 58, 72, 0.8);
    pagoda(p, 20, 76, 0.7, 5);
    pine(p, 90, 80, 0.8);
    person(p, 42, 90, 1.05, INK.bamboo, { hat: INK.skin });
    person(p, 62, 90, 1.05, INK.leaf);
    return p;
  },
  giftHorse() {
    const p = court(INK.goryeo, { pillar: INK.rome, rug: INK.goryeo, throne: false });
    p.paint(curve([[34, 40], [38, 24], [48, 16], [58, 24], [62, 40], [48, 34]]), INK.leaf, { tone: 0.8, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? 0.9 : -0.4) }).paint(limb(48, 34, 1.4, 48, 48, 1.4), INK.bronze, { tone: 0.8 });
    // 고개를 든 이름난 말
    for (const [x, tone] of [[38, -0.6], [43, -0.2], [58, -0.6], [63, -0.1]]) p.paint(limb(x, 76, 2.4, x, 90, 1.7), INK.snow, { tone }).paint(ellipse(x + 0.6, 91, 2.4, 1.8), INK.black, { tone: 0.6 });
    p.paint(curve([[36, 66], [30, 72], [28, 86], [33, 84], [37, 74]]), INK.iron, { tone: -0.2 }).paint(ellipse(50, 72, 16, 7.4), INK.snow, { tone: 0.2 });
    p.paint(curve([[56, 72], [60, 58], [66, 48], [73, 50], [72, 60], [67, 72]]), INK.snow, { tone: 0.4 }).paint(curve([[64, 46], [70, 42], [82, 52], [82, 57], [76, 58], [68, 54]]), INK.snow, { tone: 0.6 }).dot(INK.black, 0, 72, 48, 2, 2);
    p.paint(curve([[58, 62], [60, 52], [66, 43], [68, 47], [63, 56], [60, 66]]), INK.iron, { tone: 0 }).paint(flat(43, 64, 14, 9), INK.hubaekje, { tone: 0.4 });
    person(p, 20, 90, 1.1, INK.hubaekje);
    return p;
  },
  borderRoad() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 26);
    ridge(p, INK.far, 50, 22, 6, 0.5);
    field(p, 54, INK.grass, -0.1);
    p.paint(shape([[44, 54], [52, 54], [80, 96], [16, 96]], { round: 0 }), INK.sand, { tone: -0.1 });
    banner(p, INK.goryeo, 14, 40, 26); banner(p, INK.hubaekje, 82, 40, 26);
    person(p, 36, 82, 1.05, INK.goryeo); person(p, 60, 82, 1.05, INK.hubaekje);
    line(p, 8, 24, 74, 0.7, INK.goryeo, { spear: true }); line(p, 72, 90, 74, 0.7, INK.hubaekje, { spear: true });
    return p;
  },
  smallFort() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 58, 34, 3, 0);
    field(p, 62, INK.grass, -0.1);
    gate(p, 52, 74, 0.7);
    wall(p, 62, 12, INK.stone, { towers: [], to: 34 }); wall(p, 62, 12, INK.stone, { towers: [], from: 70 });
    person(p, 52, 88, 1.05, INK.hubaekje); person(p, 30, 90, 1.05, INK.goryeo);
    return p;
  },
  // 버려진 잔과 굽은 물길
  poseokGarden() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 30);
    ridge(p, INK.leaf, 48, 18, 10, -0.5);
    field(p, 50, INK.grass, -0.6);
    for (const [x, y, s] of [[10, 60, 0.8], [88, 60, 0.9]]) pine(p, x, y, s);
    p.paint(ellipse(48, 74, 30, 13), INK.ashlar, { tone: 0 }).paint(ellipse(48, 74, 25, 10), INK.water, { tone: 0.2 }).paint(ellipse(50, 74, 18, 6), INK.grass, { tone: -0.4 });
    p.paint(ellipse(28, 78, 4, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(64, 82, 4, 1.8), INK.bronze, { tone: 0.8 });
    for (const [x, y] of [[40, 40], [58, 38], [70, 42]]) p.paint(ellipse(x, y, 8, 5), INK.iron, { tone: -1, edge: false });
    return p;
  },
  jimyoLamp() {
    const p = starry();
    ridge(p, INK.night, 56, 30, 6, 0.7);
    hall(p, 60, 70, 0.85, -1);
    field(p, 70, INK.leaf, -1.5);
    p.paint(flat(20, 66, 10, 14), INK.stone, { tone: -0.3 }).paint(flat(18, 56, 14, 10), INK.stone, { tone: 0 }).paint(flat(22, 58, 6, 6), INK.dawn, { tone: 2.6 });
    roof(p, 25, 50, 4, 10, 6);
    person(p, 46, 90, 1.1, INK.goryeo, { tone: -0.1 }); person(p, 62, 90, 1.05, INK.iron, { tone: -0.1 });
    return p;
  },
  letterDesk() {
    const p = room(true);
    lamp(p, 76, 48);
    table(p, 66, 32);
    p.paint(flat(26, 60, 28, 7, -0.2), INK.cream, { tone: 0.9 });
    for (let x = 29; x < 52; x += 4) p.dot(INK.black, 0, x, 62, 1, 4);
    p.paint(limb(58, 64, 1.1, 66, 52, 1.1), INK.bamboo, { tone: 0.9 }).paint(ellipse(62, 65, 5, 2), INK.black, { tone: 0.8 });
    person(p, 22, 94, 1.5, INK.goryeo);
    return p;
  },
  imhaeHall() {
    const p = sky(INK.water, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 42, 12, 4, 0.4);
    field(p, 46, INK.grass, 0);
    hall(p, 48, 60, 1.05);
    waves(p, INK.water, 62, 0.3);
    p.paint(flat(14, 60, 68, 5), INK.stone, { tone: 0.5 });
    p.paint(ellipse(20, 82, 12, 5), INK.rock, { tone: 0.4 }); pine(p, 20, 80, 0.5);
    for (const [x, y] of [[50, 80], [64, 88], [80, 78]]) p.paint(ellipse(x, y, 6, 2), INK.leaf, { tone: 0.5 }).paint(ellipse(x, y - 3, 2.4, 2.2), INK.xia, { tone: 1 });
    return p;
  },
  gokdoShore() {
    const p = sky(INK.far, (y) => 1.2 + y / 30);
    waves(p, INK.sea, 40, -0.1);
    p.paint(curve([[62, 44], [68, 28], [78, 22], [90, 30], [100, 46]]), INK.rock, { tone: 0.2 });
    field(p, 66, INK.sand, -0.2);
    p.paint(curve([[20, 72], [34, 78], [64, 78], [78, 70], [72, 86], [28, 86]]), INK.horse, { tone: 0.3 });
    for (const x of [32, 42, 52, 62]) p.paint(limb(x, 78, 1.2, x, 66, 1.2), INK.bamboo, { tone: 0.6 });
    hut(p, 12, 68, 0.6);
    person(p, 86, 90, 1.2, INK.cream);
    p.paint(limb(92, 78, 1, 80, 72, 1), INK.leather).paint(shape([[78, 68], [84, 70], [80, 76], [75, 74]], { round: 0.3 }), INK.steel, { tone: 0.6 });
    return p;
  },
  wansanYard() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 30);
    ridge(p, INK.leaf, 44, 14, 13, 0);
    hall(p, 48, 62, 1.1);
    paving(p, 64, INK.stone, -0.1);
    banner(p, INK.hubaekje, 12, 36, 34); banner(p, INK.hubaekje, 86, 36, 34);
    person(p, 40, 88, 1.15, INK.leather, { hat: INK.silver }); person(p, 56, 87, 1.05, INK.cream);
    return p;
  },
  balhaeRoad() {
    const p = sky(INK.snow, (y) => 0.4 + y / 40);
    ridge(p, INK.far, 50, 28, 9, 0.8);
    field(p, 54, INK.grass, -0.5);
    p.paint(curve([[70, 54], [80, 54], [60, 72], [74, 98], [20, 98], [40, 70]]), INK.sand, { tone: -0.2 });
    line(p, 60, 84, 60, 0.45, INK.goguryeo); line(p, 40, 72, 72, 0.7, INK.hide);
    line(p, 24, 70, 90, 1, INK.goguryeo, { hat: INK.hide });
    return p;
  },
  geumsanTemple() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 26);
    ridge(p, INK.leaf, 54, 36, 10, -0.4);
    hall(p, 48, 48, 0.6); hall(p, 48, 66, 1.05);
    paving(p, 68, INK.stone, -0.4);
    pagoda(p, 12, 78, 0.6, 5); pine(p, 88, 80, 0.8);
    line(p, 26, 74, 90, 0.95, INK.hubaekje, { spear: true });
    return p;
  },
  yeseongPort() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    ridge(p, INK.leaf, 42, 14, 7, 0.3);
    waves(p, INK.water, 44, 0.1);
    ship(p, 'nuseon', INK.goryeo, 70, 74, 0.56, true);
    ship(p, 'nuseon', INK.goryeo, 22, 56, 0.28);
    p.paint(flat(0, 76, 60, 20), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -1 : 0) });
    person(p, 18, 92, 1.1, INK.goryeo); person(p, 42, 91, 1.1, INK.black, { hat: INK.snow });
    return p;
  },
  // 달 모양 언덕 위 신라의 궁궐
  banwolHall: () => court(INK.silla, { pillar: INK.leaf, floor: INK.ashlar, rug: INK.silla }),
  seungjuNight() { const p = room(true); lamp(p, 48, 52); table(p, 70, 14); person(p, 26, 92, 1.3, INK.hubaekje); person(p, 70, 92, 1.25, INK.xia); return p; },
  hwangsanCamp() {
    const p = camp(INK.goryeo);
    p.paint(shape([[14, 58], [30, 80], [-2, 80]], { round: 0.3 }), INK.goryeo, { tone: -0.2 });
    hall(p, 78, 74, 0.5, -0.4);
    person(p, 48, 86, 1.1, INK.goryeo); person(p, 66, 90, 1.05, INK.black, { hat: INK.snow }); person(p, 34, 91, 0.9, INK.hubaekje);
    return p;
  },
  camelBridge() {
    const p = sky(INK.far, (y) => 1.4 + y / 34);
    ridge(p, INK.leaf, 40, 12, 5, 0);
    gate(p, 82, 48, 0.4);
    field(p, 46, INK.grass, -0.4);
    waves(p, INK.water, 72, -0.2);
    p.paint(flat(0, 48, SIZE, 7), INK.ashlar, { tone: 0.4 }).paint(flat(0, 44, SIZE, 3), INK.ashlar, { tone: 0.9 });
    for (const x of [6, 36, 66, 94]) p.paint(flat(x - 4, 54, 8, 34), INK.ashlar, { tone: -0.2 });
    // 다리 아래 매인 낙타
    for (const [x, y] of [[21, 82], [51, 84], [80, 82]]) {
      for (const dx of [-6, -3, 4, 7]) p.paint(limb(x + dx, y - 6, 1.3, x + dx, y, 1.1), INK.sand, { tone: -0.6 });
      p.paint(ellipse(x, y - 9, 9, 4.4), INK.sand, { tone: 0 }).paint(ellipse(x - 3.4, y - 13, 3, 3.6), INK.sand, { tone: 0.2 }).paint(ellipse(x + 3.4, y - 13, 3, 3.6), INK.sand, { tone: 0.2 });
      p.paint(curve([[x + 7, y - 9], [x + 11, y - 14], [x + 11, y - 20], [x + 16, y - 20], [x + 16, y - 17], [x + 13, y - 16], [x + 12, y - 8]]), INK.sand, { tone: 0.3 });
    }
    return p;
  },
  willChamber() { const p = room(false); table(p, 68, 26); p.paint(flat(30, 62, 36, 6, -0.2), INK.cream, { tone: 1 }); for (let x = 33; x < 64; x += 3) p.dot(INK.black, 0, x, 64, 1, 3); person(p, 24, 92, 1.3, INK.goryeo, { hat: INK.snow }); person(p, 74, 93, 1.35, INK.leather); return p; },
  sindeokHall() {
    const p = room(true, INK.goryeo);
    p.paint(flat(18, 64, 58, 12), INK.leather, { tone: 0.3 }).paint(flat(20, 58, 54, 9), INK.goryeo, { tone: 0.3 }).paint(ellipse(25, 58, 8, 4), INK.cream, { tone: 0.6 });
    p.paint(ellipse(28, 53, 4.6, 4.8), INK.skin, { tone: 0.6 }).paint(ellipse(27, 50, 5, 3), INK.snow, { tone: 0.6 });
    lamp(p, 84, 54);
    person(p, 46, 93, 1.15, INK.steel); person(p, 62, 94, 1.15, INK.leaf); person(p, 78, 93, 1.1, INK.qin);
    return p;
  },
};
