import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, flakes, ridge, sky, starry, waves } from './scene-parts.js';
import { field, fire, house, paving, person, sun, woods } from './scenes-hellas.js';
import { dame, desk, gun, sail, salon, seaView, snowField, street, winter } from './scenes-napoleon.js';
import { rider } from './scenes-steppe.js';
import { rain, table } from './scenes-tang.js';
import { FULL, flat } from './terrain.js';

// 조지 워싱턴 편의 배경. 마운트버넌과 의사당, 오두막의 모습은 모두 게임용 각색이다.

const smoke = (p, list) => { for (const [x, y, r] of list) p.paint(ellipse(x, y, r, r * 0.7), INK.snow, { tone: -0.6, edge: false }); };
const boards = (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.1);
// 삼각모를 쓴 사람
function officer(p, x, y, size, ink = INK.continental, more = {}) {
  person(p, x, y, size, ink, { hat: INK.silver, ...more });
  p.paint(shape([[x - 1.5 * size, y - 16 * size], [x + 1.5 * size, y - 16 * size], [x + 2 * size, y - 6 * size], [x - 2 * size, y - 6 * size]], { round: 0.3 }), INK.royal, { tone: 1.4 });
  p.paint(curve([[x - 7 * size, y - 23 * size], [x - 4 * size, y - 26 * size], [x, y - 27 * size], [x + 4 * size, y - 26 * size], [x + 7 * size, y - 23 * size], [x, y - 22 * size]]), INK.black, { tone: 0.8 });
}
function musket(p, x, y, size, ink, more = {}) {
  p.paint(limb(x + 5 * size, y - 32 * size, 0.6 * size, x + 5 * size, y - 2 * size, 0.9 * size), INK.leather, { tone: 0.8 });
  person(p, x, y, size, ink, { hat: INK.black, ...more });
}
const row = (p, xs, y, size, ink, more) => xs.forEach((x) => musket(p, x, y, size, ink, more));
// 통나무 오두막. 눈이 쌓일 수 있다
function cabin(p, x, y, size, { snow = false, light = false, tone = 0 } = {}) {
  p.paint(flat(x - 13 * size, y - 13 * size, 26 * size, 13 * size), INK.leather, { tone: tone - 0.1, detail: (px, py) => (Math.floor(py - y) % 3 === 0 ? -1.1 : 0.1) });
  p.paint(flat(x - 3 * size, y - 9 * size, 6 * size, 9 * size), light ? INK.dawn : INK.black, { tone: light ? 2 : 0 });
  p.paint(flat(x + 7 * size, y - 27 * size, 4 * size, 12 * size), INK.stone, { tone: tone - 0.2 });
  p.paint(shape([[x - 16 * size, y - 12 * size], [x - 9 * size, y - 23 * size], [x + 9 * size, y - 23 * size], [x + 16 * size, y - 12 * size]], { round: 0.2 }), snow ? INK.snow : INK.bandit, { tone: tone + (snow ? 0.5 : -0.4), detail: (px) => (Math.floor(px) % 4 === 0 ? -0.7 : 0.1) });
}
// 기둥이 늘어선 흰 저택
function mansion(p, x, y, size, { tone = 0, light = false } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(flat(...at(-32, -26), 64 * size, 26 * size), INK.cream, { tone: tone + 0.5, detail: boards });
  for (let i = 0; i < 7; i += 1) for (const dy of [-22, -10]) p.dot(light ? INK.dawn : INK.black, light ? 4 : 1, Math.round(x + (-27 + i * 8.6) * size), Math.round(y + dy * size), Math.max(2, Math.round(3.4 * size)), Math.max(3, Math.round(6 * size)));
  p.paint(shape([at(-35, -26), at(-26, -38), at(26, -38), at(35, -26)], { round: 0.1 }), INK.rome, { tone: tone - 0.9, detail: (px, py) => (Math.floor(py) % 3 === 0 ? -0.6 : 0.1) });
  for (const dx of [-24, 24]) p.paint(flat(...at(dx - 2.5, -45), 5 * size, 10 * size), INK.tribe, { tone: tone - 0.6 });
  p.paint(flat(...at(-4, -44), 8 * size, 6 * size), INK.cream, { tone: tone + 0.4 }).paint(ellipse(...at(0, -44), 5 * size, 3.4 * size), INK.rome, { tone: tone - 0.7 }).paint(limb(...at(0, -47), 0.6 * size, ...at(0, -53), 0.4 * size), INK.bronze, { tone: tone + 0.8 });
  for (let i = 0; i < 8; i += 1) p.paint(limb(...at(-31 + i * 8.86, -26), 1.1 * size, ...at(-31 + i * 8.86, 1), 1.2 * size), INK.snow, { tone: tone + 0.7 });
  p.paint(flat(...at(-34, 0), 68 * size, 3 * size), INK.stone, { tone: tone + 0.2 });
}
// 첨탑이 있는 벽돌 의사당
function brickHall(p, x, y, size, tone = 0) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(flat(...at(-34, -24), 68 * size, 24 * size), INK.dong, { tone: tone + 0.2, detail: (px, py) => (Math.floor(py) % 4 === 0 || Math.floor(px + (Math.floor(py / 4) % 2) * 3) % 7 === 0 ? -0.7 : 0.1) });
  for (let i = 0; i < 8; i += 1) for (const dy of [-21, -10]) p.dot(INK.cream, 3, Math.round(x + (-31 + i * 8.2) * size), Math.round(y + dy * size), Math.round(5 * size), Math.round(7 * size)).dot(INK.black, 1, Math.round(x + (-30 + i * 8.2) * size), Math.round(y + (dy + 1) * size), Math.round(3 * size), Math.round(5 * size));
  p.paint(shape([at(-36, -24), at(-31, -31), at(31, -31), at(36, -24)], { round: 0.1 }), INK.iron, { tone });
  p.paint(flat(...at(-7, -46), 14 * size, 46 * size), INK.dong, { tone: tone + 0.4 }).paint(flat(...at(-3, -10), 6 * size, 10 * size), INK.cream, { tone: tone + 0.2 }).paint(ellipse(...at(0, -34), 4 * size, 4 * size), INK.cream, { tone: tone + 0.8 });
  p.paint(flat(...at(-6, -56), 12 * size, 11 * size), INK.cream, { tone: tone + 0.6 }).paint(shape([at(-5, -56), at(0, -76), at(5, -56)], { round: 0.1 }), INK.cream, { tone: tone + 0.2 });
}
// 긴 나무배
function boat(p, x, y, size, count, ink = INK.pompey) {
  for (let i = 0; i < count; i += 1) person(p, x + (i - (count - 1) / 2) * 8 * size, y - 1 * size, 0.8 * size, i % 2 ? ink : INK.leather, { hat: INK.black });
  p.paint(curve([[x - 28 * size, y - 9 * size], [x - 20 * size, y], [x, y + 3 * size], [x + 20 * size, y], [x + 28 * size, y - 9 * size], [x + 18 * size, y - 5 * size], [x - 18 * size, y - 5 * size]]), INK.black, { tone: 0.7 }).paint(limb(x - 24 * size, y - 5 * size, 0.8 * size, x + 24 * size, y - 5 * size, 0.8 * size), INK.leather, { tone: 0.8 });
}
const ice = (p, top, seed, count = 16) => { for (let i = 0; i < count; i += 1) { const y = top + 6 + noise(i, 2, seed) * (90 - top); p.paint(ellipse(noise(i, 1, seed) * SIZE, y, 3 + (y - top) * 0.12, 1.4 + (y - top) * 0.04), INK.snow, { tone: 0.6 }); } };
const bare = (p, list, ink = INK.leather) => { for (const [x, y, s] of list) { p.paint(limb(x, y, 2 * s, x + 1, y - 26 * s, 1.1 * s), ink, { tone: -0.6 }); for (const [a, dx, dy] of [[12, -9, -24], [16, 9, -29], [20, -6, -34], [23, 5, -36]]) p.paint(limb(x + 1, y - a * s, 0.9 * s, x + dx * s, y + dy * s, 0.5 * s), ink, { tone: -0.6 }); } };
// 열주가 있는 모임방. 앞쪽에 앉은 사람들의 뒷모습
function assembly(p, inks) {
  for (let r = 0; r < 2; r += 1) for (let i = 0; i < 6; i += 1) person(p, 10 + i * 15 + r * 4, 92 + r * 8, 1, inks[(i + r) % inks.length], { hat: [INK.silver, INK.leather, INK.hair, INK.snow][(i * 3 + r) % 4] });
}

export const WASHINGTON = {
  // 래퍼해넉강 가의 어린 시절 농장
  ferryFarm() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    ridge(p, INK.leaf, 44, 12, 5, 0.4);
    p.paint(flat(0, 44, SIZE, 10), INK.water, { tone: 0.6 });
    field(p, 52, INK.grass, 0.3);
    house(p, 72, 64, 1.5);
    cabin(p, 24, 62, 0.6);
    woods(p, [[14, 86, 1], [90, 90, 0.9]]);
    p.paint(limb(48, 84, 1.6, 48, 70, 1.2), INK.leather, { tone: 0.4 }).paint(ellipse(48, 65, 8, 7), INK.leaf, { tone: 0.6 });
    for (const [x, y] of [[44, 63], [51, 62], [47, 68], [53, 67]]) p.paint(ellipse(x, y, 1.3, 1.3), INK.rome, { tone: 1.2 });
    person(p, 60, 88, 0.95, INK.pompey, { hat: INK.ginger });
    return p;
  },
  warmHarbor() {
    const p = sky(INK.water, (y) => 2.6 + y / 30);
    sun(p, 74, 18, 6);
    waves(p, INK.water, 46, 0.6);
    sail(p, 32, 54, 0.62, INK.crown);
    p.paint(curve([[-4, 100], [-4, 74], [30, 66], [70, 72], [100, 62], [100, 100]]), INK.sand, { tone: 0.6 });
    for (const [x, y, s] of [[78, 74, 1.05], [90, 78, 1.2]]) { p.paint(limb(x, y, 1.8 * s, x - 4 * s, y - 26 * s, 1.2 * s), INK.leather, { tone: 0.4 }); for (const [dx, dy, turn] of [[-13, -26, -18], [-10, -32, 32], [-2, -33, -30], [5, -27, 24]]) p.paint(ellipse(x + dx * s, y + dy * s, 9 * s, 2.4 * s, turn), INK.leaf, { tone: 0.8 }); }
    officer(p, 44, 90, 1.05, INK.pompey); person(p, 60, 90, 1.05, INK.rome, { hat: INK.leather });
    return p;
  },
  // 얼음 덩이가 떠내려오는 강과 배
  icyRiver() {
    const p = sky(INK.night, (y) => 0.8 + y / 34);
    ridge(p, INK.night, 40, 10, 6, 1.2);
    bare(p, [[8, 44, 0.6], [22, 42, 0.5], [80, 43, 0.55], [92, 45, 0.6]]);
    waves(p, INK.night, 42, 0.8);
    ice(p, 42, 4, 22);
    boat(p, 48, 70, 1.05, 5, INK.continental);
    p.paint(limb(24, 80, 0.7, 34, 48, 0.7), INK.leather, { tone: 0.8 });
    officer(p, 56, 68, 1.15);
    flakes(p, 60, 8);
    return p;
  },
  forestCamp() {
    const p = sky(INK.leaf, (y) => 0.4 + y / 40);
    woods(p, [[6, 56, 1], [22, 50, 0.8], [40, 48, 0.7], [58, 48, 0.75], [76, 50, 0.85], [92, 56, 1]], 0.5);
    field(p, 52, INK.grass, -0.8);
    woods(p, [[2, 88, 1.3], [94, 90, 1.3]], 0.25);
    fire(p, 48, 80, 0.7);
    officer(p, 34, 86, 1.05, INK.pompey); row(p, [66, 76], 82, 0.9, INK.leather, { hat: INK.leather }); musket(p, 20, 80, 0.85, INK.pompey);
    return p;
  },
  // 비 내리는 풀밭의 둥근 울타리
  rainFort() {
    const p = sky(INK.iron, (y) => 0.5 + y / 40);
    woods(p, [[4, 50, 0.8], [18, 47, 0.7], [34, 46, 0.6], [62, 46, 0.6], [80, 47, 0.7], [94, 50, 0.8]], 0.5);
    field(p, 48, INK.grass, -0.9);
    cabin(p, 48, 66, 0.7, { tone: -0.5, light: true });
    for (let i = 0; i < 26; i += 1) { const a = Math.PI * (0.02 + i / 26 * 0.96); const x = 48 + Math.cos(a) * 42; const y = 66 + Math.sin(a) * 14; p.paint(shape([[x - 1.8, y + 4], [x - 1.8, y - 11], [x, y - 14], [x + 1.8, y - 11], [x + 1.8, y + 4]], { round: 0.1 }), INK.leather, { tone: -0.2 }); }
    for (const [x, y, w] of [[20, 90, 11], [66, 92, 14]]) p.paint(ellipse(x, y, w, 2.6), INK.iron, { tone: 0.7 });
    officer(p, 40, 74, 0.8, INK.pompey); rain(p, 7); rain(p, 11);
    return p;
  },
  // 불타는 마을 또는 요새
  burningPort() {
    const p = starry();
    ridge(p, INK.night, 50, 12, 8, 0.9);
    p.paint(flat(0, 50, SIZE, 46), INK.rock, { tone: -1.4, detail: (x, y) => (cloud(x, y, 9, 2) - 0.5) * 2 });
    for (const [x, y, s] of [[18, 62, 0.8], [44, 58, 0.7], [76, 63, 0.9]]) { cabin(p, x, y, s, { tone: -1, light: true }); fire(p, x + 2, y - 10 * s, 1 * s); }
    for (const [x, y, r] of [[24, 14, 9], [50, 10, 11], [80, 13, 10]]) p.paint(ellipse(x, y, r, r * 0.5), INK.iron, { tone: -0.9, edge: false });
    row(p, [30, 60], 90, 1, INK.black); person(p, 46, 92, 1.05, INK.leather);
    return p;
  },
  mansionHall() {
    const p = salon({ wall: INK.goryeo, drape: INK.cream, chandelier: false });
    table(p, 72, 22);
    for (const x of [34, 62]) p.paint(limb(x, 66, 1, x, 72, 1), INK.bronze).paint(ellipse(x, 62, 1.5, 2.8), INK.dawn, { tone: 2.8 });
    officer(p, 38, 92, 1.1); dame(p, 60, 92, 1.1, INK.rome, INK.silver);
    return p;
  },
  mountVernonLawn() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    ridge(p, INK.leaf, 48, 10, 3, 0.5);
    p.paint(flat(0, 48, SIZE, 8), INK.water, { tone: 0.8 });
    field(p, 54, INK.grass, 0.4);
    mansion(p, 48, 66, 0.98);
    woods(p, [[4, 72, 0.9], [93, 72, 0.9]]);
    p.paint(shape([[44, 70], [52, 70], [66, 98], [30, 98]], { round: 0.1 }), INK.sand, { tone: 0.6 });
    officer(p, 34, 90, 0.95); dame(p, 64, 90, 0.95, INK.leaf, INK.silver);
    return p;
  },
  mountVernonNight() {
    const p = starry();
    ridge(p, INK.night, 50, 10, 3, 1);
    snowField(p, 56);
    mansion(p, 48, 68, 0.98, { tone: -1.2, light: true });
    bare(p, [[6, 80, 1], [91, 82, 1.05]]);
    rider(p, 48, 90, 0.7, INK.continental, INK.cream);
    flakes(p, 80, 12);
    return p;
  },
  stateHouse() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    woods(p, [[6, 60, 0.8], [90, 60, 0.8]]);
    brickHall(p, 48, 66, 0.9);
    paving(p, 66, INK.stone, 0);
    for (const [x, ink] of [[22, INK.leather], [34, INK.black], [62, INK.pompey], [76, INK.leaf]]) person(p, x, 86, 0.9, ink, { hat: INK.silver });
    officer(p, 48, 92, 1.1);
    return p;
  },
  // 눈 덮인 통나무 막사 줄
  winterHuts() {
    const p = winter(54);
    bare(p, [[4, 56, 0.7], [16, 54, 0.6], [50, 53, 0.55], [82, 54, 0.6], [94, 56, 0.7]]);
    for (const [x, y, s] of [[18, 66, 0.62], [44, 64, 0.58], [70, 66, 0.62], [10, 82, 0.9], [84, 82, 0.9]]) cabin(p, x, y, s, { snow: true, light: s > 0.8 });
    smoke(p, [[26, 40, 4], [52, 38, 4], [78, 40, 4]]);
    fire(p, 48, 86, 0.55);
    person(p, 36, 90, 0.95, INK.bandit); person(p, 60, 90, 0.95, INK.sand, { hat: INK.stone }); officer(p, 48, 78, 0.85);
    flakes(p, 60, 5);
    return p;
  },
  // 황소가 끄는 대포 썰매
  sledgeRoad() {
    const p = winter(50);
    bare(p, [[8, 56, 0.9], [26, 52, 0.7], [70, 52, 0.7], [90, 56, 0.9]]);
    for (const [x, y, s] of [[70, 66, 0.55], [40, 84, 1]]) {
      p.paint(limb(x - 18 * s, y, 1.6 * s, x + 18 * s, y, 1.6 * s), INK.leather, { tone: 0.6 }).paint(limb(x - 14 * s, y - 7 * s, 3.4 * s, x + 16 * s, y - 9 * s, 2.4 * s), INK.bronze, { tone: 0.4 });
      for (const dx of [28, 42]) { p.paint(ellipse(x + dx * s, y - 9 * s, 8 * s, 5 * s), INK.horse, { tone: 0.4 }); for (const lx of [-5, 5]) p.paint(limb(x + (dx + lx) * s, y - 6 * s, 1.3 * s, x + (dx + lx) * s, y + 1 * s, 1.1 * s), INK.horse, { tone: 0 }); p.paint(ellipse(x + (dx + 9) * s, y - 12 * s, 3.4 * s, 3 * s), INK.horse, { tone: 0.7 }).paint(limb(x + (dx + 8) * s, y - 15 * s, 0.7 * s, x + (dx + 13) * s, y - 19 * s, 0.4 * s), INK.cream); }
    }
    officer(p, 24, 92, 1.15); flakes(p, 60, 3);
    return p;
  },
  harborHeights() {
    const p = seaView(false, 44);
    p.paint(curve([[0, 50], [12, 42], [40, 42], [52, 50]]), INK.leaf, { tone: 0.2 });
    for (const [x, y, s] of [[10, 47, 0.4], [18, 46, 0.45], [28, 46, 0.4], [38, 48, 0.4]]) house(p, x, y, s);
    for (const [x, y, s] of [[62, 56, 0.4], [82, 60, 0.5]]) sail(p, x, y, s, INK.crown);
    p.paint(curve([[-4, 100], [-4, 72], [30, 64], [70, 68], [100, 62], [100, 100]]), INK.grass, { tone: -0.2 });
    for (let x = 4; x < 96; x += 11) p.paint(ellipse(x, 74, 6, 4.6), INK.bamboo, { tone: 0, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.9 : 0.2) });
    gun(p, 30, 90, 0.95); gun(p, 74, 90, 0.95); officer(p, 52, 92, 1.1);
    return p;
  },
  cityStreet() {
    const p = street(false, { warm: INK.dong });
    for (const [x, ink] of [[16, INK.leather], [28, INK.leaf], [68, INK.pompey], [80, INK.stone]]) person(p, x, 90, 1, ink, { hat: INK.black });
    dame(p, 40, 88, 0.9, INK.royal); officer(p, 54, 92, 1.1);
    return p;
  },
  cityNight() {
    const p = street(true, { warm: INK.dong });
    for (const x of [24, 74]) p.paint(limb(x, 86, 1, x, 60, 0.9), INK.iron, { tone: 0.5 }).paint(ellipse(x, 57, 3, 4), INK.dawn, { tone: 2.6 });
    dame(p, 48, 92, 1, INK.pompey, INK.snow);
    return p;
  },
  winterMarch() {
    const p = sky(INK.iron, (y) => 0.9 + y / 40);
    ridge(p, INK.rock, 50, 12, 6, 0.2);
    p.paint(flat(0, 52, SIZE, 44), INK.bandit, { tone: -0.3, detail: (x, y) => (cloud(x, y * 1.5, 10, 3) - 0.5) * 2 });
    bare(p, [[8, 58, 0.8], [88, 58, 0.8], [28, 54, 0.5], [66, 54, 0.5]]);
    p.paint(curve([[56, 52], [62, 52], [70, 74], [90, 98], [14, 98], [46, 74]]), INK.leather, { tone: -0.4 });
    row(p, [58, 54, 62], 62, 0.5, INK.continental); row(p, [46, 56, 66], 74, 0.75, INK.stone); row(p, [28, 46, 64], 92, 1.05, INK.bandit);
    rider(p, 78, 84, 0.7, INK.continental, INK.cream); rain(p, 9);
    return p;
  },
  // 긴 집 앞의 회의 불
  councilFire() {
    const p = sky(INK.dawn, (y) => 0.5 + y / 26);
    woods(p, [[4, 56, 1], [20, 52, 0.8], [78, 52, 0.8], [93, 56, 1]], 0.3);
    field(p, 54, INK.grass, -0.7);
    p.paint(curve([[18, 66], [19, 46], [28, 38], [68, 38], [77, 46], [78, 66]]), INK.leather, { tone: 0.1, detail: (x, y) => (Math.floor(x) % 9 === 0 || Math.floor(y) % 7 === 0 ? -1 : 0.1) });
    p.paint(flat(43, 50, 10, 16), INK.black, { tone: 0.2 });
    fire(p, 48, 84, 0.75);
    for (const [x, y, ink] of [[22, 84, INK.rome], [34, 78, INK.pompey], [62, 78, INK.leaf], [74, 84, INK.stone]]) { person(p, x, y, 1, ink, { skin: INK.tan, hat: INK.hair }); p.paint(limb(x, y - 24, 0.8, x + 2, y - 30, 0.6), INK.snow, { tone: 1 }); }
    return p;
  },
  riverHills() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 30);
    ridge(p, INK.far, 44, 22, 5, 0.4);
    p.paint(curve([[30, 44], [60, 44], [72, 62], [100, 78], [100, 100], [10, 100], [36, 66]]), INK.water, { tone: 0.4 });
    p.paint(curve([[-4, 100], [-4, 40], [16, 36], [34, 52], [40, 74], [20, 100]]), INK.leaf, { tone: -0.3, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 2.4 }).paint(curve([[100, 90], [100, 34], [84, 38], [64, 52], [70, 68]]), INK.tribe, { tone: -0.5, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 2.4 });
    p.paint(flat(4, 32, 18, 8), INK.stone, { tone: 0.2 }); banner(p, INK.continental, 12, 14, 20);
    officer(p, 28, 92, 1.05); officer(p, 46, 93, 1.05, INK.pompey);
    return p;
  },
  warRoom() {
    const p = salon({ night: true, wall: INK.leather, drape: INK.pompey, chandelier: false });
    desk(p, 48, 84, 44);
    officer(p, 30, 92, 1.1); person(p, 68, 92, 1.1, INK.pompey, { hat: INK.leather });
    return p;
  },
  paradeField() {
    const p = winter(50);
    for (const [x, y, s] of [[10, 58, 0.45], [28, 56, 0.4], [70, 56, 0.4], [88, 58, 0.45]]) cabin(p, x, y, s, { snow: true });
    banner(p, INK.continental, 47, 34, 26);
    row(p, [14, 25, 36, 47, 58, 69, 80], 72, 0.7, INK.stone); row(p, [16, 28, 40, 56, 68, 80], 82, 0.8, INK.continental);
    officer(p, 48, 94, 1.15, INK.pompey);
    return p;
  },
  burnedOrchard() {
    const p = sky(INK.iron, (y) => 1 + y / 40);
    ridge(p, INK.leaf, 48, 14, 4, -0.2);
    p.paint(flat(0, 52, SIZE, 44), INK.rock, { tone: -0.9, detail: (x, y) => (cloud(x, y, 8, 5) - 0.5) * 2.2 });
    bare(p, [[12, 64, 0.8], [32, 60, 0.7], [66, 60, 0.7], [86, 64, 0.8]], INK.black);
    for (const [x, y] of [[22, 76], [42, 70], [76, 74]]) { p.paint(limb(x, y, 3, x, y - 5, 3), INK.leather, { tone: 0.2 }).paint(ellipse(x, y - 6, 3, 1.4), INK.sand, { tone: 0.8 }); }
    p.paint(limb(54, 82, 2, 82, 80, 1.6), INK.leather, { tone: -0.2 });
    smoke(p, [[24, 40, 5], [60, 34, 7], [80, 42, 5]]);
    for (const [x, ink, s] of [[42, INK.rome, 1.05], [54, INK.pompey, 0.75]]) person(p, x, 92, s, ink, { skin: INK.tan });
    return p;
  },
  fleetBay() {
    const p = seaView(false, 44);
    waves(p, INK.sea, 44, 0.3);
    for (const [x, y, s] of [[10, 52, 0.34], [30, 50, 0.3], [66, 50, 0.3], [88, 52, 0.34]]) sail(p, x, y, s);
    sail(p, 50, 72, 1.05);
    boat(p, 28, 90, 0.62, 4, INK.continental);
    return p;
  },
  assemblyHall() {
    const p = salon({ wall: INK.goryeo, drape: INK.leaf, floor: INK.leather, chandelier: true });
    p.paint(flat(34, 56, 28, 3, -0.3), INK.stone, { tone: 0.4 }).paint(flat(38, 58, 20, 10), INK.leather, { tone: 0.2 });
    officer(p, 48, 78, 1.2);
    assembly(p, [INK.continental, INK.leather, INK.black, INK.pompey, INK.stone]);
    return p;
  },
  tavern() {
    const p = new Pixels();
    p.paint(FULL, INK.sand, { tone: -0.6, detail: (x, y) => 0.8 - Math.hypot(x - 48, y - 44) / 46 }).paint(flat(0, 40, SIZE, 30), INK.leather, { tone: -0.2, detail: (x) => (Math.floor(x) % 12 < 1 ? -1.2 : 0) });
    for (const x of [18, 78]) { p.paint(flat(x - 9, 10, 18, 26), INK.cream, { tone: 0.4 }).paint(flat(x - 7, 12, 14, 22), INK.water, { tone: 1.4 }); p.line(INK.cream, 4, x, 12, x, 34).line(INK.cream, 4, x - 7, 23, x + 7, 23); }
    p.paint(flat(37, 34, 22, 34), INK.dong, { tone: 0.2 }).paint(flat(41, 46, 14, 22), INK.black, { tone: 0 }).paint(flat(35, 32, 26, 3), INK.cream, { tone: 0.5 }); fire(p, 48, 67, 0.5);
    p.paint(flat(0, 70, SIZE, 26), INK.leather, { tone: -0.6, detail: (x, y) => (Math.floor(y) % 6 < 1 ? -0.9 : 0) });
    table(p, 78, 26);
    for (const x of [28, 40, 56, 68]) p.paint(ellipse(x, 76, 2, 2.6), INK.bronze, { tone: 1 });
    officer(p, 48, 76, 1.05); for (const [x, ink] of [[14, INK.continental], [27, INK.pompey], [69, INK.continental], [82, INK.pompey]]) person(p, x, 94, 1.1, ink, { hat: [INK.silver, INK.leather][x % 2] });
    return p;
  },
  // 기둥 사이 발코니의 취임
  balcony() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    p.paint(flat(8, 26, 80, 48), INK.cream, { tone: 0, detail: boards }).paint(shape([[4, 26], [48, 4], [92, 26]], { round: 0.1 }), INK.cream, { tone: 0.5 }).paint(ellipse(48, 18, 8, 5), INK.bronze, { tone: 0.8 });
    p.paint(flat(20, 32, 56, 34), INK.black, { tone: 0.8 });
    for (const x of [18, 36, 60, 78]) p.paint(limb(x, 28, 3, x, 72, 3.2), INK.snow, { tone: 0.5, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0) });
    p.paint(flat(42, 56, 12, 10), INK.rome, { tone: 0.6 });
    person(p, 47, 65, 1.05, INK.leather, { hat: INK.snow }); person(p, 28, 65, 0.95, INK.black, { hat: INK.silver }); person(p, 69, 65, 0.95, INK.black, { hat: INK.leather });
    for (let x = 14; x < 84; x += 5) p.paint(limb(x, 64, 0.8, x, 74, 0.8), INK.iron, { tone: 0.6 }); p.paint(limb(12, 63, 1.2, 84, 63, 1.2), INK.iron, { tone: 0.9 });
    paving(p, 78, INK.stone, 0);
    for (let i = 0; i < 9; i += 1) person(p, 6 + i * 10.5, 96, 0.95, [INK.leather, INK.pompey, INK.leaf, INK.rome][i % 4], { hat: [INK.black, INK.leather, INK.sand][i % 3] });
    return p;
  },
};
