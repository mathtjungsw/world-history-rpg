import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, camp, flakes, glitter, ridge, sky, starry, tent, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, fire, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { flat } from './terrain.js';

// 이세민 편의 배경. 태원과 장안, 낙양, 안시성의 모습은 모두 게임용 각색이다.

export const rain = (p, seed) => { for (let i = 0; i < 70; i += 1) { const x = Math.floor(noise(i, 1, seed) * 96); const y = Math.floor(noise(i, 2, seed) * 90); p.line(INK.snow, 1, x, y, x - 2, y + 6, 1); } };
export const table = (p, y = 66, half = 20) => p.paint(flat(48 - half, y, half * 2, 5, -0.4), INK.leather, { tone: 0.8 }).paint(flat(51 - half, y + 5, 3, 9), INK.leather).paint(flat(42 + half, y + 5, 3, 9), INK.leather);
export const lamp = (p, x, y) => p.paint(limb(x, y, 1.2, x, y + 18, 1.4), INK.bronze).paint(ellipse(x, y, 4, 1.8), INK.bronze, { tone: 0.6 }).paint(ellipse(x, y - 5, 2.2, 4.6), INK.dawn, { tone: 2.6 });
const goblet = (p, x, y) => p.paint(shape([[x - 3, y - 5], [x + 3, y - 5], [x + 1.6, y], [x - 1.6, y]], { round: 0.4 }), INK.bronze, { tone: 0.9 });
export const line = (p, from, to, y, size, ink, options) => { for (let x = from; x <= to; x += 9 * size) person(p, x, y, size, ink, options); };
export const willow = (p, x, y, size) => { p.paint(limb(x, y, 2.2 * size, x + 2 * size, y - 26 * size, 1.6 * size), INK.leather, { tone: 0.2 }).paint(ellipse(x + 2 * size, y - 30 * size, 14 * size, 8 * size), INK.leaf, { tone: 0.5 }); for (let i = -5; i <= 5; i += 1) p.paint(limb(x + i * 2.8 * size, y - 28 * size, 1.2, x + i * 3.1 * size, y - (12 + (i * i) % 5) * size, 0.8), INK.leaf, { tone: i % 2 ? 0.8 : 0.1 }); };
const lotus = (p, list) => { for (const [x, y] of list) p.paint(ellipse(x, y, 6, 2), INK.leaf, { tone: 0.4 }).paint(ellipse(x + 1, y - 3, 2.6, 2.4), INK.xia, { tone: 1 }); };
export const gate = (p, x, y, size, tone = 0) => { p.paint(flat(x - 26 * size, y - 26 * size, 52 * size, 26 * size), INK.stone, { tone: tone - 0.1, detail: (px, py) => (Math.floor(py) % 5 === 0 ? -0.8 : 0.1) }); hall(p, x, y - 25 * size, size * 0.8, tone); p.paint(shape([[x - 8 * size, y], [x - 8 * size, y - 13 * size], [x, y - 19 * size], [x + 8 * size, y - 13 * size], [x + 8 * size, y]], { round: 0.5 }), INK.black, { tone: 0.2 }); };

export const TANG = {
  // 무공의 별장. 물가에서 노는 두 용 이야기가 전하는 집
  wugongVilla() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 26);
    ridge(p, INK.far, 46, 18, 5, 0.6);
    field(p, 50, INK.grass, 0.1);
    hall(p, 58, 62, 0.8);
    waves(p, INK.water, 74, 0.4);
    p.paint(curve([[8, 34], [18, 26], [26, 32], [34, 24], [44, 30], [40, 34], [33, 30], [26, 38], [17, 32]]), INK.yellow, { tone: 0.8 }).paint(curve([[48, 20], [58, 14], [66, 20], [74, 12], [84, 18], [80, 22], [73, 18], [66, 26], [57, 20]]), INK.yellow, { tone: 1.2 });
    willow(p, 14, 76, 1);
    person(p, 40, 78, 0.9, INK.leaf);
    person(p, 52, 77, 0.6, INK.tang);
    return p;
  },
  jailTaiyuan() {
    const p = tent(INK.stone);
    p.paint(flat(0, 0, SIZE, 74), INK.stone, { tone: -1.6, detail: (x, y) => (Math.floor(y) % 9 === 0 || (Math.floor(x) + Math.floor(y / 9) * 6) % 14 === 0 ? -0.8 : 0.1) });
    p.paint(flat(58, 8, 18, 14), INK.night, { tone: 1.6 });
    for (const x of [61, 66, 71]) p.paint(limb(x, 8, 0.9, x, 22, 0.9), INK.black, { tone: 0.8 });
    p.paint(curve([[58, 22], [76, 22], [58, 80], [22, 80]]), INK.cream, { tone: -0.6, edge: false, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 3 === 0 });
    person(p, 34, 84, 1.25, INK.sui);
    person(p, 62, 86, 1.25, INK.tang);
    for (let x = 6; x < 96; x += 12) p.paint(limb(x, 0, 1.6, x, 96, 1.6), INK.leather, { tone: -0.4 });
    return p;
  },
  taiyuanHall() {
    const p = court(INK.sui, { pillar: INK.leather, rug: INK.sui });
    person(p, 30, 88, 1, INK.tang);
    person(p, 66, 88, 1, INK.black);
    return p;
  },
  // 새벽의 진양궁 성문
  jinyangPalace() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 24);
    ridge(p, INK.far, 50, 24, 8, -0.4);
    gate(p, 48, 68, 1.25, -0.4);
    paving(p, 68, INK.stone, -1);
    for (const [x, y] of [[14, 84], [28, 88], [68, 88], [82, 84]]) person(p, x, y, 0.95, x < 48 ? INK.sui : INK.tang, { spear: true });
    return p;
  },
  tangRainCamp() {
    const p = camp(INK.tang);
    p.paint(flat(0, 0, SIZE, 44), INK.far, { tone: -1.2, edge: false, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 2 === 0 });
    rain(p, 4);
    return p;
  },
  weiCamp() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 28);
    ridge(p, INK.far, 46, 16, 4, 0.4);
    waves(p, INK.water, 46, 0);
    glitter(p, 40, 48);
    p.paint(curve([[-4, 100], [-4, 66], [30, 60], [70, 64], [100, 58], [100, 100]]), INK.grass, { tone: -0.1 });
    for (const [x, y] of [[18, 70], [78, 68]]) p.paint(curve([[x - 12, y], [x - 8, y - 9], [x, y - 14], [x + 8, y - 9], [x + 12, y]]), INK.tang, { tone: 0.2, detail: (px) => (Math.floor(px) % 6 === 0 ? -0.9 : 0) });
    banner(p, INK.donggong, 60, 40, 28);
    line(p, 30, 62, 82, 0.9, INK.donggong, { spear: true });
    rider(p, 74, 92, 1, INK.tang, INK.black);
    return p;
  },
  changanCourt: () => court(INK.tang, { pillar: INK.rome, rug: INK.rome }),
  snowMarch() {
    const p = sky(INK.far, (y) => 1 + y / 40);
    ridge(p, INK.snow, 52, 26, 6, -0.8);
    field(p, 56, INK.snow, -0.4);
    for (const [x, y, size] of [[20, 68, 0.6], [36, 71, 0.7], [54, 76, 0.85], [76, 84, 1.1]]) rider(p, x, y, size, INK.tang, x === 76 ? INK.leather : INK.horse);
    person(p, 28, 92, 1.05, INK.black);
    flakes(p, 60, 5);
    return p;
  },
  // 진흙 벽에 갇혀 보리죽을 나누어 먹던 작은 보루
  barleyFort() {
    const p = starry();
    ridge(p, INK.night, 50, 20, 4, 0.9);
    field(p, 58, INK.night, 0.5);
    wall(p, 44, 22, INK.sand, { towers: [], tone: -1.2 });
    fire(p, 48, 80, 0.6);
    p.paint(ellipse(48, 70, 8, 4), INK.iron, { tone: 0.4 });
    for (const [x, y, ink] of [[22, 84, INK.tang], [34, 92, INK.iron], [64, 92, INK.leather], [76, 84, INK.iron]]) person(p, x, y, 1, ink);
    return p;
  },
  burnedVillage() {
    const p = sky(INK.far, (y) => -0.2 + y / 34);
    ridge(p, INK.far, 48, 16, 5, -0.4);
    field(p, 54, INK.sand, -1.2);
    for (const [x, y] of [[18, 62], [50, 60], [80, 66]]) { for (const dx of [-8, 0, 8]) p.paint(limb(x + dx, y - 12 + Math.abs(dx) * 0.6, 1.5, x + dx, y, 1.6), INK.black, { tone: 0.4 }); p.paint(flat(x - 10, y - 4, 20, 5), INK.stone, { tone: -0.9 }); for (let i = 0; i < 4; i += 1) p.paint(ellipse(x + Math.sin(i) * 4, y - 14 - i * 8, 4 + i, 3 + i * 0.7), INK.hide, { tone: -0.3, edge: false }); }
    rider(p, 34, 88, 1.05, INK.tang, INK.black);
    person(p, 62, 88, 1, INK.stone);
    person(p, 72, 90, 0.8, INK.bandit);
    return p;
  },
  tangCamp: () => camp(INK.tang),
  tangTent: () => tent(INK.tang),
  // 강을 사이에 두고 마주 선 두 진영
  luoRiver() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.far, 40, 14, 5, 0.4);
    field(p, 42, INK.grass, -0.1);
    for (const x of [18, 44, 70]) banner(p, INK.zheng, x, 26, 18);
    line(p, 10, 88, 52, 0.5, INK.zheng, { spear: true });
    waves(p, INK.water, 54, 0.1);
    p.paint(curve([[-4, 100], [-4, 80], [40, 74], [100, 80], [100, 100]]), INK.sand, { tone: -0.1 });
    rider(p, 50, 88, 1.05, INK.tang, INK.black);
    person(p, 28, 92, 0.95, INK.egypt);
    person(p, 74, 92, 0.95, INK.iron, { spear: true });
    return p;
  },
  // 황하의 섬에 풀어놓은 말들
  yellowRiver() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    ridge(p, INK.far, 40, 12, 9, 0.5);
    waves(p, INK.sand, 42, 0);
    p.paint(curve([[6, 66], [24, 58], [60, 58], [90, 64], [70, 74], [28, 74]]), INK.grass, { tone: 0.3 });
    for (const [x, y, coat] of [[22, 66, INK.horse], [36, 70, INK.black], [50, 65, INK.cream], [64, 70, INK.horse], [76, 66, INK.leather]]) {
      p.paint(ellipse(x, y - 5, 6, 3), coat, { tone: 0.2 }).paint(limb(x + 5, y - 5, 1.7, x + 9, y, 1.4), coat, { tone: 0.3 });
      for (const dx of [-4, -1.5, 2, 4.4]) p.paint(limb(x + dx, y - 3, 0.9, x + dx, y + 2, 0.8), coat, { tone: -0.4 });
    }
    p.paint(curve([[-4, 100], [-4, 86], [40, 82], [100, 88], [100, 100]]), INK.grass, { tone: -0.5 });
    person(p, 20, 94, 0.95, INK.tang);
    return p;
  },
  luoyangGate() {
    const p = sky(INK.far, (y) => 1.4 + y / 36);
    wall(p, 36, 32, INK.stone, { towers: [], tone: -0.4 });
    gate(p, 48, 68, 1.2);
    paving(p, 68, INK.sand, -0.4);
    person(p, 48, 86, 1, INK.zheng);
    for (const [x, y] of [[36, 82], [60, 82]]) person(p, x, y, 0.8, INK.zheng);
    for (const x of [14, 82]) { banner(p, INK.tang, x, 56, 26); person(p, x + 3, 92, 1.05, INK.tang, { spear: true }); }
    return p;
  },
  // 불에 타는 수나라의 궁궐
  suiPalace() {
    const p = sky(INK.night, (y) => 0.8 + y / 18);
    ridge(p, INK.night, 48, 14, 5, 1);
    paving(p, 70, INK.stone, -1.2);
    hall(p, 22, 66, 0.5, -0.8);
    hall(p, 74, 66, 0.5, -0.8);
    hall(p, 48, 70, 1.1, -0.4);
    fire(p, 30, 46, 0.9);
    fire(p, 62, 40, 1.1);
    fire(p, 78, 54, 0.7);
    person(p, 40, 90, 1.05, INK.tang);
    person(p, 56, 90, 1, INK.leaf);
    return p;
  },
  // 문학관의 열여덟 학사
  literatureHall() {
    const p = tent(INK.leather);
    p.paint(flat(0, 0, SIZE, 74), INK.leather, { tone: -0.8, detail: (x) => (Math.floor(x) % 24 < 2 ? 0.8 : 0) });
    for (const x of [6, 54]) for (let row = 0; row < 4; row += 1) { p.paint(flat(x, 12 + row * 13, 36, 11), INK.leather, { tone: 0.2 }); for (let i = 0; i < 8; i += 1) p.paint(ellipse(x + 3.5 + i * 4.2, 18 + row * 13, 1.8, 4), [INK.cream, INK.rome, INK.leaf, INK.bamboo][(i + row) % 4], { tone: 0.6 }); }
    table(p, 72, 24);
    for (const x of [32, 46, 60]) p.paint(flat(x, 70, 9, 2.4), INK.cream, { tone: 0.8 });
    [[14, 90, INK.leaf], [30, 95, INK.water], [48, 96, INK.tang], [66, 95, INK.rome], [84, 90, INK.cream]].forEach(([x, y, ink]) => person(p, x, y, 0.95, ink, { hat: INK.black }));
    return p;
  },
  huntField() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 26);
    sun(p, 74, 22, 6);
    ridge(p, INK.far, 48, 26, 7, 0.4);
    field(p, 52, INK.yellow, -0.9);
    woods(p, [[8, 62, 0.7], [90, 60, 0.7]], 0.2);
    for (const [x, y] of [[62, 60], [74, 63]]) { p.paint(ellipse(x, y - 4, 5, 2.4), INK.ginger, { tone: 0.6 }).paint(limb(x + 4, y - 6, 1.3, x + 7, y - 10, 1.2), INK.ginger, { tone: 0.8 }); for (const dx of [-3, 3]) p.paint(limb(x + dx, y - 3, 0.8, x + dx * 2, y + 1, 0.7), INK.ginger); }
    rider(p, 26, 80, 1, INK.tang, INK.black);
    rider(p, 48, 90, 1.05, INK.donggong, INK.cream);
    return p;
  },
  nightBanquet() {
    const p = tent(INK.rome);
    p.paint(flat(0, 74, SIZE, 22), INK.rome, { tone: -0.6, detail: (x, y) => (Math.floor(x) % 12 === 0 ? -0.8 : 0) });
    table(p, 66, 26);
    for (const x of [30, 48, 66]) goblet(p, x, 66);
    p.paint(ellipse(39, 63, 5, 2.4), INK.cream, { tone: 0.4 }).paint(ellipse(57, 63, 5, 2.4), INK.cream, { tone: 0.4 });
    lamp(p, 12, 50); lamp(p, 84, 50);
    for (const [x, ink] of [[20, INK.donggong], [48, INK.yellow], [76, INK.tang]]) person(p, x, 93, 1.1, ink, { hat: INK.black });
    return p;
  },
  gateNight() {
    const p = starry();
    p.paint(ellipse(74, 16, 7, 7), INK.cream, { tone: 1.4 });
    gate(p, 40, 66, 1, -1.2);
    field(p, 66, INK.sand, -1.7);
    p.paint(flat(58, 76, 26, 6), INK.leather, { tone: 0.2 });
    for (const x of [62, 80]) p.paint(ellipse(x, 84, 5, 5), INK.leather, { tone: 0.5 }).paint(ellipse(x, 84, 2, 2), INK.black);
    for (const [x, y] of [[62, 73], [68, 72], [74, 72], [80, 73], [70, 68]]) p.paint(ellipse(x, y, 3.4, 2.8), x % 4 ? INK.yellow : INK.steel, { tone: 1 });
    person(p, 40, 88, 1.25, INK.black);
    lamp(p, 16, 60);
    return p;
  },
  // 거북 등딱지로 점을 치려던 진왕부의 밤
  princeMansion() {
    const p = tent(INK.black);
    table(p, 64, 22);
    p.paint(ellipse(48, 58, 10, 6), INK.leaf, { tone: -0.2, detail: (x, y) => (Math.floor(x + y) % 5 === 0 || Math.floor(x - y) % 5 === 0 ? -1.1 : 0.2) });
    lamp(p, 14, 48); lamp(p, 82, 48);
    for (const [x, ink] of [[20, INK.black], [38, INK.tang], [60, INK.rome], [78, INK.iron]]) person(p, x, 93, 1.05, ink, { hat: INK.black });
    return p;
  },
  eastPalace() {
    const p = court(INK.donggong, { pillar: INK.leaf, rug: INK.donggong });
    lamp(p, 30, 60); lamp(p, 66, 60);
    return p;
  },
  // 위수의 편교. 황제와 카간이 물을 사이에 두고 말을 나누었다.
  weiBridge() {
    const p = sky(INK.far, (y) => 1.6 + y / 36);
    ridge(p, INK.far, 40, 14, 3, 0.3);
    field(p, 42, INK.sand, -0.2);
    for (let i = 0; i < 9; i += 1) rider(p, 6 + i * 11, 50 + (i % 2) * 3, 0.42, INK.turk, i % 3 ? INK.horse : INK.black);
    waves(p, INK.water, 56, 0);
    for (const x of [30, 48, 66]) p.paint(limb(x, 60, 2, x, 74, 2.4), INK.stone, { tone: -0.3 });
    p.paint(curve([[14, 62], [48, 54], [82, 62], [82, 67], [48, 60], [14, 67]]), INK.stone, { tone: 0.4 });
    p.paint(curve([[-4, 100], [-4, 80], [40, 76], [100, 80], [100, 100]]), INK.grass, { tone: -0.2 });
    rider(p, 48, 90, 1.15, INK.tang, INK.cream);
    for (const x of [14, 26, 74, 86]) rider(p, x, 94, 0.7, INK.rome, INK.horse);
    return p;
  },
  // 황제가 메뚜기를 집어 삼킨 들판
  tangLocust() {
    const p = sky(INK.yellow, (y) => -0.4 + y / 40);
    ridge(p, INK.far, 46, 12, 5, 0);
    p.paint(flat(0, 50, SIZE, 46), INK.leaf, { tone: -0.2, detail: (x, y) => (Math.floor(x * 0.8 + Math.sin(y * 0.3)) % 5 === 0 ? -1.2 : (noise(Math.floor(x), Math.floor(y / 3), 6) - 0.5) * 1.6) });
    willow(p, 82, 66, 0.8);
    person(p, 46, 86, 1.25, INK.yellow, { hat: INK.black });
    person(p, 24, 88, 1, INK.rome, { hat: INK.black });
    person(p, 68, 88, 1, INK.leaf, { hat: INK.black });
    for (let i = 0; i < 90; i += 1) { const x = Math.floor(noise(i, 3, 9) * 96); const y = Math.floor(noise(i, 4, 9) * 82); p.dot(INK.black, 1, x, y, 2, 1).dot(INK.bamboo, 3, x + 1, y - 1, 1, 1); }
    return p;
  },
  palaceGarden() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 48, 14, 6, 0.1);
    hall(p, 70, 58, 0.7);
    field(p, 58, INK.grass, 0.1);
    waves(p, INK.water, 78, 0.5);
    lotus(p, [[16, 86], [40, 90], [66, 84], [84, 92]]);
    willow(p, 14, 74, 1.1);
    person(p, 42, 76, 1.1, INK.yellow, { hat: INK.black });
    person(p, 72, 74, 0.9, INK.qin, { hat: INK.black });
    p.paint(curve([[33, 60], [37, 54], [40, 60], [38, 66], [35, 66]]), INK.leather, { tone: 0.6 }).dot(INK.black, 0, 36, 57, 1, 1);
    return p;
  },
  innerPalace() {
    const p = tent(INK.donggong);
    p.paint(flat(26, 10, 44, 46), INK.cream, { tone: -0.2 });
    p.paint(limb(30, 56, 1.6, 44, 30, 1.2), INK.leather).paint(limb(44, 30, 1.2, 60, 20, 1), INK.leather);
    for (const [x, y] of [[36, 42], [42, 32], [50, 26], [58, 19], [47, 36], [55, 30]]) p.paint(ellipse(x, y, 3.2, 3), INK.xia, { tone: 1 });
    lamp(p, 16, 52); lamp(p, 80, 52);
    person(p, 36, 92, 1.2, INK.yellow, { hat: INK.black });
    person(p, 62, 92, 1.15, INK.donggong);
    return p;
  },
  // 여러 겨레의 추장들이 천카간이라 불렀다
  heavenKhan() {
    const p = court(INK.yellow, { pillar: INK.rome, rug: INK.yellow });
    for (const [x, y, ink] of [[14, 84, INK.turk], [28, 92, INK.steppe], [68, 92, INK.turk], [82, 84, INK.hide]]) person(p, x, y, 1, ink, { hat: INK.hide });
    return p;
  },
  tangPrison() {
    const p = sky(INK.dawn, (y) => 1 + y / 28);
    wall(p, 30, 36, INK.stone, { towers: [], tone: -0.7 });
    p.paint(shape([[36, 66], [36, 42], [48, 35], [60, 42], [60, 66]], { round: 0.5 }), INK.black, { tone: 0.2 });
    for (const x of [34, 62]) p.paint(flat(x - 5, 42, 10, 25), INK.leather, { tone: 0.3, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.9 : 0) });
    field(p, 66, INK.sand, -0.3);
    for (const [x, y, size] of [[48, 74, 0.8], [38, 80, 0.9], [58, 82, 0.9], [28, 90, 1], [48, 92, 1.05], [68, 92, 1]]) person(p, x, y, size, INK.bandit);
    return p;
  },
  snowTower() {
    const p = sky(INK.far, (y) => 0.8 + y / 40);
    ridge(p, INK.snow, 50, 20, 7, -0.9);
    for (const [x, y, size] of [[16, 60, 0.3], [40, 62, 0.34], [66, 60, 0.3]]) hall(p, x, y, size, -0.2);
    field(p, 62, INK.snow, -0.6);
    p.paint(flat(0, 82, SIZE, 14), INK.leather, { tone: -0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.9 : 0) });
    for (let x = 4; x < 96; x += 14) p.paint(limb(x, 70, 1.4, x, 84, 1.6), INK.rome, { tone: 0.2 });
    p.paint(limb(0, 71, 1.8, 96, 71, 1.8), INK.rome, { tone: 0.5 });
    person(p, 44, 92, 1.5, INK.yellow, { hat: INK.black });
    flakes(p, 50, 8);
    return p;
  },
  // 공신 스물네 사람의 그림을 건 누각
  lingyan() {
    const p = tent(INK.leather);
    p.paint(flat(0, 0, SIZE, 74), INK.leather, { tone: -1, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 40) / 40 });
    const inks = [INK.rome, INK.leaf, INK.water, INK.black, INK.tang, INK.iron];
    for (let row = 0; row < 2; row += 1) for (let i = 0; i < 6; i += 1) {
      const x = 3 + i * 15.6; const y = 6 + row * 32;
      p.paint(flat(x, y, 12, 27), INK.cream, { tone: 0.2 }).paint(limb(x, y, 1.2, x + 12, y, 1.2), INK.leather, { tone: 0.6 });
      p.paint(ellipse(x + 6, y + 8, 2.6, 3), INK.skin, { tone: 0.4 }).paint(ellipse(x + 6, y + 5.6, 2.8, 1.8), INK.black).paint(curve([[x + 3.4, y + 12], [x + 8.6, y + 12], [x + 10.6, y + 24], [x + 1.4, y + 24]]), inks[(i + row * 2) % 6], { tone: 0.3 });
    }
    person(p, 48, 94, 1.35, INK.yellow, { hat: INK.black });
    return p;
  },
  liaoCamp() {
    const p = camp(INK.tang);
    for (const [x, y] of [[10, 90], [84, 92]]) rider(p, x, y, 0.8, INK.goguryeo, INK.horse);
    return p;
  },
  // 산을 등진 안시성과 성 위의 깃발
  ansiFortress() {
    const p = sky(INK.far, (y) => 1 + y / 34);
    ridge(p, INK.rock, 50, 34, 5, 0.1);
    wall(p, 42, 26, INK.stone, { towers: [12, 40, 68, 90], tone: 0 });
    for (const x of [22, 52, 78]) banner(p, INK.goguryeo, x, 22, 20);
    line(p, 18, 84, 46, 0.5, INK.goguryeo, { spear: true });
    field(p, 68, INK.sand, -0.4);
    p.paint(curve([[62, 74], [72, 60], [86, 54], [100, 58], [100, 78]]), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) * 2 });
    rider(p, 34, 90, 1.1, INK.tang, INK.black);
    person(p, 56, 92, 0.9, INK.tang, { spear: true });
    return p;
  },
  liaoSnow() {
    const p = sky(INK.night, (y) => 1 + y / 34);
    ridge(p, INK.far, 50, 12, 6, -0.6);
    field(p, 54, INK.snow, -1.1);
    p.paint(curve([[40, 54], [48, 54], [60, 70], [50, 84], [66, 100], [20, 100], [32, 82], [44, 68]]), INK.leather, { tone: -0.4, edge: false });
    fire(p, 76, 78, 0.5);
    for (const [x, y, size] of [[44, 64, 0.5], [52, 72, 0.65], [38, 82, 0.85]]) person(p, x, y, size, INK.tang, { spear: true });
    rider(p, 52, 94, 1, INK.yellow, INK.black);
    flakes(p, 90, 3);
    return p;
  },
  // 여섯 준마를 새긴 소릉
  zhaoling() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 28);
    ridge(p, INK.far, 56, 22, 5, 0.6);
    p.paint(curve([[8, 66], [26, 42], [44, 18], [52, 14], [62, 22], [78, 46], [92, 66]]), INK.rock, { tone: 0.1, detail: (x, y) => (cloud(x, y * 0.7, 8, 4) - 0.5) * 2 });
    field(p, 64, INK.grass, -0.3);
    for (const [x, y] of [[20, 80], [48, 80], [76, 80]]) {
      p.paint(flat(x - 11, y - 16, 22, 16), INK.stone, { tone: 0.5 }).paint(ellipse(x - 1, y - 7, 6, 2.6), INK.stone, { tone: -0.9 }).paint(limb(x + 4, y - 8, 1.7, x + 8, y - 12, 1.4), INK.stone, { tone: -0.9 });
      for (const dx of [-6, -3, 2, 5]) p.paint(limb(x + dx, y - 6, 0.8, x + dx * 1.3, y - 2, 0.7), INK.stone, { tone: -0.9 });
    }
    pine(p, 4, 92, 0.8);
    pine(p, 88, 94, 0.8);
    person(p, 48, 95, 0.9, INK.snow, { hat: INK.black });
    return p;
  },
};
