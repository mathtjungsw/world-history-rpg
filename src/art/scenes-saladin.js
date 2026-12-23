import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, flakes, glitter, ridge, ship, sky, starry, tent, waves } from './scene-parts.js';
import { field, fire, house, palm, paving, person, sun, wall } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { flat } from './terrain.js';

// 살라딘 편의 배경. 카이로와 다마스쿠스, 예루살렘, 아크레의 모습은 모두 게임용 각색이다.

export const dunes = (p, top, tone = 0) => { for (const [dy, dx, t] of [[0, 0, 0.3], [12, 30, 0], [26, -10, -0.2]]) p.paint(curve([[-6, 104], [-6, top + dy + 6], [16 + dx, top + dy - 3], [40 + dx, top + dy + 5], [66 + dx * 0.5, top + dy - 1], [104, top + dy + 6], [104, 104]]), INK.sand, { tone: tone + t, detail: (x, y) => (Math.floor(y + Math.sin(x / 7) * 2) % 6 === 0 ? -0.5 : 0.1) }); };
// 둥근 지붕의 집
export const dome = (p, x, y, size, ink = INK.cream, cap = INK.egypt, tone = 0) => {
  p.paint(flat(x - 14 * size, y - 16 * size, 28 * size, 16 * size), ink, { tone: tone - 0.2, detail: (px, py) => (Math.floor(py) % 6 === 0 ? -0.5 : 0.1) });
  p.paint(curve([[x - 11 * size, y - 16 * size], [x - 10 * size, y - 27 * size], [x, y - 35 * size], [x + 10 * size, y - 27 * size], [x + 11 * size, y - 16 * size]]), cap, { tone: tone + 0.4 });
  p.paint(limb(x, y - 34 * size, 0.9 * size, x, y - 41 * size, 0.7 * size), INK.bronze, { tone: 0.9 });
  p.paint(curve([[x - 4 * size, y], [x - 4 * size, y - 8 * size], [x, y - 12 * size], [x + 4 * size, y - 8 * size], [x + 4 * size, y]]), INK.black, { tone: 0 });
};
const minaret = (p, x, y, size, ink = INK.cream, tone = 0) => {
  p.paint(shape([[x - 4 * size, y], [x - 3 * size, y - 42 * size], [x + 3 * size, y - 42 * size], [x + 4 * size, y]], { round: 0.3 }), ink, { tone, detail: (px, py) => (Math.floor(py) % 9 === 0 ? -0.8 : 0.1) });
  p.paint(flat(x - 5 * size, y - 34 * size, 10 * size, 3 * size), ink, { tone: tone + 0.4 }).paint(curve([[x - 3.4 * size, y - 42 * size], [x, y - 52 * size], [x + 3.4 * size, y - 42 * size]]), INK.egypt, { tone: tone + 0.3 });
};
const town = (p, y, size, ink, tone) => { minaret(p, 20, y, size, ink, tone); dome(p, 40, y, size, ink, INK.egypt, tone); dome(p, 66, y, size * 0.8, ink, INK.bronze, tone); minaret(p, 84, y, size * 0.9, ink, tone); };
// 아치가 이어진 방 안
const arcade = (p, ink, { back = INK.night, tone = -0.6, top = 6 } = {}) => {
  p.paint(flat(0, 0, SIZE, 74), ink, { tone: tone - 0.5, detail: (x, y) => ((Math.floor(x / 5) + Math.floor(y / 5)) % 2 ? 0.25 : -0.25) });
  for (const x of [16, 48, 80]) p.paint(curve([[x - 12, 74], [x - 12, top + 28], [x - 13, top + 18], [x - 7, top + 6], [x, top], [x + 7, top + 6], [x + 13, top + 18], [x + 12, top + 28], [x + 12, 74]]), back, { tone: 1.4 });
  for (const x of [0, 32, 64, 96]) { p.paint(limb(x, 32, 2.6, x, 74, 2.8), INK.cream, { tone: 0.2 }).paint(flat(x - 5, 28, 10, 5), INK.bronze, { tone: 0.6 }); }
  p.paint(flat(0, 74, SIZE, 22), INK.stone, { tone: -0.9, detail: (x, y) => ((x + Math.floor(y / 6) * 6) % 12 < 1 || y % 6 < 1 ? -0.7 : 0) });
};
const rug = (p, y, half, ink) => p.paint(shape([[48 - half + 6, y], [48 + half - 6, y], [48 + half, y + 14], [48 - half, y + 14]], { round: 0.1 }), ink, { tone: 0.1, detail: (x, py) => ((Math.floor(x / 4) + Math.floor(py / 3)) % 3 === 0 ? 0.9 : -0.1) });
const lantern = (p, x, y) => p.paint(limb(x, 0, 0.7, x, y - 5, 0.7), INK.bronze).paint(ellipse(x, y, 3.4, 4.4), INK.dawn, { tone: 2.6 }).paint(flat(x - 3, y - 6, 6, 2), INK.bronze, { tone: 0.8 });
export const pavilion = (p, x, y, size, team, tone = 0.2) => p.paint(curve([[x - 14 * size, y], [x - 12 * size, y - 9 * size], [x, y - 20 * size], [x + 12 * size, y - 9 * size], [x + 14 * size, y]]), team, { tone, detail: (px) => (Math.floor(px) % 7 < 2 ? -0.8 : 0.1) }).paint(shape([[x, y - 11 * size], [x + 4 * size, y], [x - 4 * size, y]], { round: 0.3 }), INK.black, { tone: 0.2 }).paint(limb(x, y - 19 * size, 0.8, x, y - 25 * size, 0.7), INK.leather).paint(shape([[x, y - 26 * size], [x + 8 * size, y - 23 * size], [x, y - 20 * size]], { round: 0.3 }), INK.yellow, { tone: 0.6 });
const camel = (p, x, y, size, load = INK.rome) => {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const dx of [-9, -5, 6, 10]) p.paint(limb(...at(dx, -10), 1.7 * size, ...at(dx, 0), 1.3 * size), INK.xiongnu, { tone: dx % 2 ? 0.4 : -0.3 });
  p.paint(curve([at(-13, -9), at(-12, -15), at(-6, -17), at(-1, -25), at(4, -17), at(11, -15), at(13, -10), at(6, -7), at(-8, -7)]), INK.xiongnu, { tone: 0.5 });
  p.paint(curve([at(9, -10), at(12, -16), at(15, -25), at(19, -26), at(18, -20), at(15, -11), at(12, -8)]), INK.xiongnu, { tone: 0.6 }).paint(ellipse(...at(20, -26), 4.4 * size, 2.6 * size, 12), INK.xiongnu, { tone: 0.9 });
  p.paint(ellipse(...at(-6, -14), 4.6 * size, 5 * size), load, { tone: 0.4 }).paint(ellipse(...at(5, -13), 4.6 * size, 5 * size), load, { tone: 0.2 }).paint(limb(...at(-8, -18), 0.9 * size, ...at(7, -17), 0.9 * size), INK.leather, { tone: 0.4 });
  p.paint(limb(...at(-13, -13), 0.8 * size, ...at(-16, -7), 0.7 * size), INK.xiongnu);
};
export const line = (p, from, to, y, size, ink, options) => { for (let x = from; x <= to; x += 9 * size) person(p, x, y, size, ink, options); };
export const sick = (p, ink) => { p.paint(flat(20, 66, 56, 10, -0.2), INK.leather, { tone: 0.5 }).paint(curve([[24, 66], [30, 58], [52, 56], [72, 62], [74, 67], [24, 68]]), ink, { tone: 0.4 }).paint(ellipse(30, 59, 5, 4.6), INK.tan, { tone: 0.5 }).paint(curve([[24, 58], [27, 52], [34, 53], [36, 58], [30, 57]]), INK.snow, { tone: 0.6 }); };
export const city = (p, y, tone = 0) => { dome(p, 48, y - 12, 0.9, INK.stone, INK.bronze, tone + 0.3); minaret(p, 26, y - 12, 0.6, INK.stone, tone); dome(p, 74, y - 12, 0.5, INK.stone, INK.roof, tone); wall(p, y - 14, 16, INK.stone, { tone }); };
export const castle = (p, x, y, size, tone = 0) => {
  for (const [dx, w, h] of [[-22, 10, 26], [0, 14, 32], [22, 10, 24]]) p.paint(flat(x + (dx - w / 2) * size, y - h * size, w * size, h * size), INK.stone, { tone: tone + 0.2, detail: (px, py) => (Math.floor(py) % 5 === 0 ? -0.7 : 0.1) });
  p.paint(flat(x - 24 * size, y - 16 * size, 48 * size, 16 * size), INK.stone, { tone, detail: (px, py) => (Math.floor(py) % 5 === 0 ? -0.7 : 0.1) });
};
export const tents = (p, list, team) => { for (const [x, y, size] of list) pavilion(p, x, y, size, team); };

export const SALADIN = {
  // 티그리스강 가의 티크리트 성
  tikritCastle() {
    const p = starry();
    p.paint(ellipse(74, 16, 6, 6), INK.cream, { tone: 1.4 });
    p.paint(curve([[-4, 100], [-4, 58], [20, 42], [48, 44], [60, 60], [60, 100]]), INK.rock, { tone: -1.1 });
    castle(p, 28, 46, 0.9, -0.7);
    waves(p, INK.night, 66, 0.9);
    glitter(p, 74, 68);
    p.paint(curve([[30, 82], [36, 90], [64, 90], [70, 82], [50, 85]]), INK.leather, { tone: 0.4 });
    for (const [x, ink] of [[40, INK.leaf], [50, INK.persia], [60, INK.rome]]) person(p, x, 86, 0.8, ink);
    return p;
  },
  // 다마스쿠스의 과수원과 우마이야 모스크
  damascusGarden() {
    const p = sky(INK.far, (y) => 2 + y / 36);
    ridge(p, INK.far, 42, 18, 6, 0.4);
    town(p, 56, 0.75, INK.cream, 0.2);
    field(p, 56, INK.grass, 0.1);
    for (const [x, y] of [[10, 66], [30, 62], [72, 62], [88, 68]]) p.paint(limb(x, y, 1.4, x, y - 10, 1.2), INK.leather).paint(ellipse(x, y - 13, 7, 6), INK.leaf, { tone: 0.5 }).paint(ellipse(x - 2, y - 13, 1.4, 1.4), INK.yellow, { tone: 0.8 }).paint(ellipse(x + 3, y - 11, 1.4, 1.4), INK.yellow, { tone: 0.8 });
    person(p, 40, 88, 1.1, INK.rome, { hat: INK.snow });
    person(p, 58, 88, 1, INK.yellow, { hat: INK.cream });
    return p;
  },
  nightCouncil() {
    const p = sky(INK.night, (y) => y / 40);
    arcade(p, INK.zengid);
    for (const x of [16, 80]) lantern(p, x, 24);
    rug(p, 78, 34, INK.rome);
    person(p, 48, 82, 1.15, INK.zengid, { hat: INK.black });
    person(p, 28, 90, 1.05, INK.rome, { hat: INK.steel });
    person(p, 68, 91, 1, INK.yellow, { hat: INK.snow });
    return p;
  },
  cairoRoad() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    for (const [x, s] of [[16, 1], [36, 0.7]]) p.paint(shape([[x, 50 - 26 * s], [x + 20 * s, 52], [x - 20 * s, 52]], { round: 0.1 }), INK.sand, { tone: 0.1 });
    town(p, 52, 0.45, INK.cream, 0);
    waves(p, INK.water, 52, 0.2);
    p.paint(curve([[-4, 100], [-4, 66], [40, 62], [100, 68], [100, 100]]), INK.sand, { tone: 0 });
    for (const [x, y] of [[8, 72], [88, 74]]) palm(p, x, y, 0.9);
    rider(p, 34, 88, 1, INK.fatimid, INK.snow);
    rider(p, 64, 90, 1, INK.yellow, INK.horse);
    return p;
  },
  cairoThrone() {
    const p = sky(INK.dawn, (y) => 1 + y / 40);
    arcade(p, INK.fatimid, { back: INK.dawn });
    p.paint(curve([[36, 74], [36, 50], [48, 40], [60, 50], [60, 74]]), INK.bronze, { tone: 0.6 }).paint(curve([[40, 74], [40, 54], [48, 46], [56, 54], [56, 74]]), INK.fatimid, { tone: 0.8 });
    person(p, 48, 72, 0.9, INK.snow, { hat: INK.bronze });
    rug(p, 78, 26, INK.leaf);
    person(p, 48, 92, 1.1, INK.yellow, { hat: INK.black });
    for (const [x, ink] of [[14, INK.fatimid], [82, INK.fatimid]]) person(p, x, 88, 1, ink, { hat: INK.fatimid });
    return p;
  },
  shoeRoad() {
    const p = sky(INK.far, (y) => 2 + y / 34);
    sun(p, 74, 16);
    dunes(p, 48, 0.1);
    palm(p, 16, 66, 1.1);
    palm(p, 28, 70, 0.8);
    person(p, 40, 88, 1.15, INK.stone, { hat: INK.stone });
    for (const x of [49, 54]) p.paint(curve([[x - 2, 74], [x + 1, 72], [x + 5, 76], [x + 5, 78], [x - 2, 78]]), INK.rome, { tone: 0.8 });
    person(p, 70, 88, 1.15, INK.qin, { hat: INK.qin, spear: true });
    return p;
  },
  fatherGate() {
    const p = sky(INK.dawn, (y) => 2 + y / 28);
    minaret(p, 14, 60, 0.9);
    minaret(p, 84, 60, 0.8);
    wall(p, 34, 28, INK.sand, { towers: [22, 74], tone: 0 });
    p.paint(curve([[36, 62], [36, 42], [48, 32], [60, 42], [60, 62]]), INK.black, { tone: -0.2 });
    paving(p, 62, INK.sand, -0.3);
    person(p, 38, 88, 1.2, INK.leaf, { hat: INK.snow });
    person(p, 58, 88, 1.15, INK.yellow, { hat: INK.snow });
    camel(p, 82, 80, 0.9);
    return p;
  },
  cairoMosque() {
    const p = sky(INK.dawn, (y) => 1 + y / 40);
    arcade(p, INK.cream, { back: INK.far, tone: 0.2 });
    p.paint(shape([[66, 74], [66, 30], [78, 30], [78, 74]], { round: 0.1 }), INK.leather, { tone: 0.5 }).paint(shape([[40, 74], [66, 44], [66, 74]], { round: 0.1 }), INK.leather, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.1) });
    person(p, 71, 48, 0.8, INK.black, { hat: INK.black });
    line(p, 10, 88, 92, 0.95, INK.cream, { hat: INK.snow });
    return p;
  },
  familyCouncil() {
    const p = sky(INK.night, (y) => y / 40);
    arcade(p, INK.ayyubid);
    for (const x of [32, 64]) lantern(p, x, 18);
    rug(p, 78, 40, INK.rome);
    person(p, 48, 82, 1.05, INK.yellow, { hat: INK.snow });
    person(p, 32, 86, 1.1, INK.leaf, { hat: INK.snow });
    person(p, 68, 88, 1.1, INK.rome, { hat: INK.steel });
    for (const x of [12, 84]) person(p, x, 90, 0.95, INK.water, { hat: INK.cream });
    return p;
  },
  damascusHouse() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 30);
    p.paint(flat(0, 26, SIZE, 44), INK.stone, { tone: 0.1, detail: (x, y) => (Math.floor(y / 6) % 2 ? 0.5 : -0.7) });
    for (const x of [18, 78]) p.paint(curve([[x - 8, 70], [x - 8, 48], [x, 38], [x + 8, 48], [x + 8, 70]]), INK.black, { tone: 0.2 });
    paving(p, 70, INK.stone, -0.3);
    p.paint(limb(48, 72, 2.6, 49, 40, 2), INK.leather, { tone: 0.3 }).paint(ellipse(48, 30, 20, 13), INK.leaf, { tone: 0.5, detail: (x, y) => (cloud(x, y, 5, 4) - 0.5) * 3 });
    for (const [x, y] of [[38, 30], [54, 26], [60, 34], [44, 38]]) p.paint(ellipse(x, y, 1.8, 1.8), INK.india, { tone: 1 });
    p.paint(ellipse(48, 80, 13, 5), INK.stone, { tone: 0.6 }).paint(ellipse(48, 79, 10, 3.4), INK.water, { tone: 0.8 });
    person(p, 26, 90, 1.15, INK.yellow, { hat: INK.snow });
    person(p, 74, 90, 1.05, INK.sand, { hat: INK.sand });
    return p;
  },
  capturedCamp() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    ridge(p, INK.far, 46, 16, 8, 0.3);
    field(p, 50, INK.sand, -0.1);
    tents(p, [[16, 60, 0.8], [80, 60, 0.8]], INK.cream);
    pavilion(p, 48, 66, 1.5, INK.zengid);
    for (const [x, y] of [[20, 76], [28, 78]]) p.paint(curve([[x - 3, y], [x - 3, y - 6], [x, y - 9], [x + 3, y - 6], [x + 3, y]]), INK.bronze, { tone: 0.6, detail: (px) => (Math.floor(px) % 2 ? 0.8 : -1.4) }).paint(ellipse(x, y - 3, 1.4, 1.2), INK.leaf, { tone: 1 });
    person(p, 46, 90, 1.1, INK.yellow, { hat: INK.snow });
    person(p, 64, 90, 1.05, INK.egypt, { hat: INK.steel });
    return p;
  },
  azazTent() {
    const p = tent(INK.ayyubid);
    person(p, 30, 92, 1.25, INK.yellow, { hat: INK.snow });
    person(p, 54, 92, 0.75, INK.persia, { hat: INK.khwarezm });
    person(p, 76, 94, 1.15, INK.leather, { hat: INK.iron });
    return p;
  },
  desertRetreat() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 30);
    sun(p, 24, 40, 6);
    dunes(p, 50, -0.5);
    for (const [x, y, s] of [[20, 62, 0.5], [34, 65, 0.6], [52, 72, 0.75]]) person(p, x, y, s, INK.ayyubid, { hat: INK.steel });
    camel(p, 74, 86, 1.1, INK.cream);
    person(p, 44, 92, 1.15, INK.yellow, { hat: INK.snow });
    return p;
  },
  farewellTent() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 26);
    minaret(p, 18, 54, 0.5);
    dome(p, 34, 54, 0.45);
    minaret(p, 80, 54, 0.55);
    dunes(p, 54, 0);
    pavilion(p, 50, 74, 1.7, INK.ayyubid);
    rug(p, 78, 30, INK.rome);
    person(p, 36, 90, 1.05, INK.yellow, { hat: INK.snow });
    person(p, 56, 90, 0.95, INK.fatimid, { hat: INK.snow });
    person(p, 78, 92, 1, INK.stone, { hat: INK.cream });
    for (const x of [10, 15, 21]) p.paint(limb(x, 92, 0.8, x + 1, 82, 0.7), INK.leaf, { tone: 0.4 }).paint(ellipse(x + 1, 81, 2, 2), INK.yellow, { tone: 0.9 });
    return p;
  },
  redSeaShips() {
    const p = sky(INK.far, (y) => 2.2 + y / 34);
    ridge(p, INK.dong, 44, 20, 7, 0.6);
    waves(p, INK.egypt, 46, 0.3);
    ship(p, 'trireme', INK.frank, 70, 62, 0.42);
    ship(p, 'trireme', INK.ayyubid, 32, 84, 0.7);
    return p;
  },
  buriTent() {
    const p = tent(INK.sea);
    sick(p, INK.sea);
    person(p, 72, 90, 1.15, INK.yellow, { hat: INK.snow });
    person(p, 16, 92, 1, INK.black, { hat: INK.snow });
    return p;
  },
  // 산마루의 카라크 성과 불 켜진 탑
  weddingCastle() {
    const p = starry();
    p.paint(curve([[-4, 100], [6, 66], [26, 46], [70, 46], [88, 64], [100, 100]]), INK.rock, { tone: -0.9, detail: (x, y) => (cloud(x, y, 9, 6) - 0.5) * 2 });
    castle(p, 48, 48, 1.15, -0.6);
    for (const [x, y] of [[23, 26], [47, 20], [50, 28], [72, 28]]) p.paint(flat(x, y, 3, 5), INK.dawn, { tone: 2.6 });
    for (const x of [30, 38, 58, 66]) p.paint(ellipse(x, 33, 1.6, 1.8), x % 4 ? INK.rome : INK.yellow, { tone: 1 });
    field(p, 74, INK.night, 0.6);
    for (const x of [16, 80]) p.paint(limb(x - 6, 86, 1.4, x, 74, 1.4), INK.leather).paint(limb(x + 6, 86, 1.4, x, 74, 1.4), INK.leather).paint(limb(x - 8, 80, 1.3, x + 9, 66, 1.1), INK.leather, { tone: 0.6 }).paint(ellipse(x - 8, 81, 3, 3), INK.stone);
    person(p, 40, 92, 1.1, INK.yellow, { hat: INK.snow });
    person(p, 56, 92, 1.1, INK.rome, { hat: INK.steel });
    return p;
  },
  harranSickroom() {
    const p = sky(INK.night, (y) => y / 40);
    arcade(p, INK.sand, { tone: -0.8 });
    lantern(p, 32, 20);
    sick(p, INK.yellow);
    person(p, 74, 90, 1.15, INK.black, { hat: INK.snow });
    person(p, 14, 90, 1, INK.leaf, { hat: INK.cream });
    return p;
  },
  karakCaravan() {
    const p = sky(INK.dawn, (y) => 1 + y / 30);
    p.paint(curve([[44, 60], [52, 34], [66, 24], [86, 26], [100, 40], [100, 66]]), INK.rock, { tone: -0.4 });
    castle(p, 76, 28, 0.6, -0.2);
    dunes(p, 58, -0.2);
    camel(p, 18, 74, 0.8);
    camel(p, 42, 78, 0.9, INK.leaf);
    rider(p, 78, 78, 0.9, INK.rome, INK.black);
    person(p, 30, 92, 1, INK.cream, { hat: INK.snow });
    person(p, 58, 92, 1.05, INK.frank, { hat: INK.steel, spear: true });
    return p;
  },
  hattinTent() {
    const p = tent(INK.yellow);
    person(p, 26, 92, 1.25, INK.yellow, { hat: INK.snow });
    person(p, 54, 92, 1.1, INK.frank, { hat: INK.bronze });
    person(p, 74, 94, 1.15, INK.rome, { hat: INK.iron });
    p.paint(shape([[38, 72], [46, 72], [44, 79], [40, 79]], { round: 0.4 }), INK.silver, { tone: 1 }).paint(ellipse(42, 72, 3.6, 1.6), INK.snow, { tone: 1 });
    return p;
  },
  jerusalemWall() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 30);
    ridge(p, INK.far, 40, 12, 3, 0.3);
    city(p, 60);
    p.paint(curve([[28, 64], [32, 48], [42, 56], [48, 64]]), INK.rock, { tone: 0 });
    field(p, 62, INK.sand, -0.3);
    for (const x of [8, 88]) banner(p, INK.ayyubid, x, 48, 24);
    person(p, 38, 90, 1.15, INK.yellow, { hat: INK.snow });
    person(p, 60, 90, 1.15, INK.bronze, { hat: INK.leather });
    return p;
  },
  cityGateLine() {
    const p = sky(INK.far, (y) => 1.8 + y / 36);
    dome(p, 72, 38, 0.6, INK.stone, INK.bronze);
    wall(p, 30, 32, INK.stone, { towers: [12, 58], tone: 0 });
    p.paint(curve([[26, 64], [26, 46], [35, 36], [44, 46], [44, 64]]), INK.black, { tone: -0.2 });
    paving(p, 62, INK.sand, -0.3);
    for (const [x, y, s, ink, hat] of [[34, 68, 0.75, INK.stone, INK.cream], [42, 72, 0.6, INK.leather, INK.xiongnu], [50, 76, 0.85, INK.sea, INK.cream], [60, 80, 0.6, INK.dong, INK.hair], [68, 84, 0.95, INK.cream, INK.leather], [82, 89, 1, INK.stone, INK.cream]]) person(p, x, y, s, ink, { hat });
    person(p, 16, 88, 1.15, INK.water, { hat: INK.cream });
    return p;
  },
  // 아크사 모스크와 알레포에서 온 설교단
  aqsaHall() {
    const p = sky(INK.dawn, (y) => 1 + y / 40);
    arcade(p, INK.cream, { back: INK.leaf, tone: 0.4 });
    p.paint(shape([[62, 76], [62, 18], [80, 18], [80, 76]], { round: 0.1 }), INK.leather, { tone: 0.6, detail: (x, y) => ((Math.floor(x + y) % 7 === 0 || Math.floor(x - y + 200) % 7 === 0) ? 1.4 : 0) });
    p.paint(curve([[60, 18], [62, 8], [71, 0], [80, 8], [82, 18]]), INK.bronze, { tone: 0.6 });
    p.paint(shape([[30, 76], [62, 38], [62, 76]], { round: 0.1 }), INK.leather, { tone: 0.3, detail: (x, y) => ((Math.floor(x + y) % 7 === 0 || Math.floor(x - y + 200) % 7 === 0) ? 1.4 : 0) });
    person(p, 30, 92, 1.15, INK.yellow, { hat: INK.snow });
    person(p, 50, 92, 1.05, INK.persia, { hat: INK.persia });
    return p;
  },
  shaqifTent() {
    const p = sky(INK.far, (y) => 2 + y / 36);
    p.paint(curve([[40, 64], [54, 36], [70, 24], [90, 30], [100, 50], [100, 70]]), INK.rock, { tone: -0.2 });
    castle(p, 76, 28, 0.6);
    for (const [x, y] of [[70, 8], [74, 3], [79, -1]]) p.paint(ellipse(x, y, 4, 3), INK.stone, { tone: 0.6 });
    field(p, 58, INK.grass, 0);
    pavilion(p, 22, 72, 1.4, INK.ayyubid);
    rug(p, 78, 30, INK.rome);
    person(p, 34, 88, 1.05, INK.yellow, { hat: INK.snow });
    person(p, 56, 88, 1.05, INK.frank, { hat: INK.silver });
    person(p, 76, 90, 1, INK.black, { hat: INK.snow });
    return p;
  },
  judgeRoom() {
    const p = sky(INK.dawn, (y) => 1 + y / 40);
    arcade(p, INK.stone, { back: INK.dawn });
    rug(p, 78, 36, INK.leaf);
    person(p, 48, 80, 1.05, INK.black, { hat: INK.snow });
    person(p, 30, 92, 1.1, INK.xiongnu, { hat: INK.xiongnu });
    person(p, 66, 92, 1.1, INK.yellow, { hat: INK.snow });
    return p;
  },
  // 밤바다의 배 사이로 헤엄치는 사람
  acreNightSea() {
    const p = starry();
    p.paint(ellipse(22, 14, 6, 6), INK.cream, { tone: 1.6 });
    wall(p, 32, 18, INK.stone, { towers: [70, 88], tone: -1.2, from: 58 });
    p.paint(flat(76, 38, 3, 4), INK.dawn, { tone: 2.4 });
    waves(p, INK.night, 46, 0.9);
    glitter(p, 22, 48);
    ship(p, 'trireme', INK.crusader, 28, 62, 0.42);
    ship(p, 'trireme', INK.crusader, 64, 66, 0.42);
    p.paint(limb(40, 82, 2.4, 54, 80, 3), INK.tan, { tone: 0.2 }).paint(ellipse(59, 78, 3.6, 3.4), INK.hair, { tone: 0.6 }).paint(limb(56, 81, 1.4, 66, 77, 1.2), INK.tan, { tone: 0.6 }).paint(ellipse(47, 80, 2.6, 2), INK.leather, { tone: 0.8 });
    for (const x of [34, 62]) p.line(INK.snow, 3, x, 84, x + 10, 83, 1);
    return p;
  },
  motherCamp() {
    const p = sky(INK.far, (y) => 2 + y / 34);
    ridge(p, INK.far, 44, 12, 4, 0.4);
    field(p, 50, INK.grass, 0);
    tents(p, [[14, 58, 0.7], [38, 56, 0.6], [84, 58, 0.7]], INK.ayyubid);
    rider(p, 68, 84, 1.15, INK.yellow, INK.snow);
    person(p, 34, 90, 1.1, INK.stone, { hat: INK.cream });
    p.paint(ellipse(40, 78, 4, 2.8), INK.snow, { tone: 0.7 }).paint(ellipse(37, 77, 2, 2), INK.pale, { tone: 0.8 });
    return p;
  },
  acreBanners() {
    const p = sky(INK.far, (y) => 1 + y / 34);
    waves(p, INK.sea, 42, 0.2);
    wall(p, 34, 28, INK.stone, { towers: [18, 48, 78], tone: -0.2 });
    for (const [x, ink] of [[18, INK.rome], [48, INK.snow], [78, INK.france]]) { banner(p, ink, x, 8, 22); }
    p.paint(limb(57, 11, 1, 57, 21, 1), INK.rome, { tone: 0.8 }).paint(limb(52, 16, 1, 62, 16, 1), INK.rome, { tone: 0.8 });
    field(p, 62, INK.sand, -0.5);
    person(p, 36, 90, 1.15, INK.yellow, { hat: INK.snow });
    person(p, 58, 91, 1.05, INK.black, { hat: INK.snow });
    return p;
  },
  ascalonTent() {
    const p = sky(INK.night, (y) => 0.4 + y / 34);
    waves(p, INK.sea, 40, -0.8);
    wall(p, 32, 24, INK.stone, { towers: [14, 40, 80], tone: -0.6 });
    p.paint(curve([[52, 58], [55, 36], [62, 48], [70, 38], [72, 58]]), INK.rock, { tone: -0.8 });
    fire(p, 62, 56, 0.9);
    fire(p, 40, 40, 0.5);
    field(p, 56, INK.sand, -1);
    person(p, 30, 88, 1.15, INK.yellow, { hat: INK.snow });
    person(p, 48, 89, 1.05, INK.cream, { hat: INK.yellow });
    for (const x of [70, 80, 90]) person(p, x, 82, 0.8, INK.leather, { hat: INK.stone });
    return p;
  },
  proposalTent() {
    const p = tent(INK.water);
    person(p, 30, 92, 1.2, INK.water, { hat: INK.cream });
    person(p, 52, 92, 1.1, INK.black, { hat: INK.snow });
    person(p, 74, 94, 1.2, INK.yellow, { hat: INK.snow });
    return p;
  },
  jerusalemNight() {
    const p = starry();
    p.paint(ellipse(18, 16, 6, 6), INK.cream, { tone: 1.6 });
    dome(p, 56, 62, 1.5, INK.sea, INK.bronze, -0.4);
    minaret(p, 88, 62, 0.8, INK.stone, -0.8);
    paving(p, 62, INK.stone, -1.2);
    p.paint(flat(16, 84, 24, 6, -0.2), INK.rome, { tone: 0 });
    p.paint(curve([[20, 86], [19, 78], [25, 73], [33, 77], [38, 84], [37, 88]]), INK.yellow, { tone: 0.3 }).paint(ellipse(38, 84, 4, 3.4), INK.snow, { tone: 0.6 });
    person(p, 66, 90, 1.05, INK.black, { hat: INK.snow });
    return p;
  },
  snowMules() {
    const p = sky(INK.far, (y) => 2 + y / 34);
    ridge(p, INK.snow, 44, 24, 6, -0.3);
    field(p, 50, INK.sand, 0);
    for (const [x, y, s] of [[26, 76, 0.9], [58, 84, 1.05]]) { camel(p, x, y, s, INK.leather); p.paint(ellipse(x - 6 * s, y - 18 * s, 4.4 * s, 2.8 * s), INK.snow, { tone: 0.8 }).paint(ellipse(x + 5 * s, y - 17 * s, 4.4 * s, 2.8 * s), INK.snow, { tone: 0.8 }); }
    for (const [x, y] of [[82, 84], [87, 82], [84, 80], [90, 85]]) p.paint(ellipse(x, y, 2.4, 2.8), INK.yellow, { tone: 0.7 });
    p.paint(shape([[76, 84], [94, 84], [91, 92], [79, 92]], { round: 0.3 }), INK.bamboo, { tone: 0.2, detail: (x, y) => ((Math.floor(x) + Math.floor(y)) % 3 === 0 ? -1 : 0.2) });
    person(p, 40, 92, 1.05, INK.leaf, { hat: INK.iron });
    return p;
  },
  truceTent() {
    const p = sky(INK.dawn, (y) => 2 + y / 28);
    waves(p, INK.water, 44, 0.3);
    field(p, 52, INK.sand, 0.1);
    pavilion(p, 20, 64, 1.1, INK.ayyubid);
    pavilion(p, 76, 64, 1.1, INK.crusader);
    line(p, 10, 40, 76, 0.7, INK.ayyubid, { hat: INK.cream });
    line(p, 58, 90, 76, 0.7, INK.crusader, { hat: INK.steel });
    person(p, 40, 91, 1.15, INK.water, { hat: INK.cream });
    person(p, 58, 91, 1.15, INK.rome, { hat: INK.bronze });
    return p;
  },
  pilgrimRoad() {
    const p = sky(INK.far, (y) => 1.6 + y / 32);
    town(p, 50, 0.6, INK.cream, 0);
    field(p, 50, INK.grass, -0.3);
    p.paint(shape([[42, 50], [56, 50], [84, 96], [14, 96]], { round: 0 }), INK.sand, { tone: -0.5 });
    for (const [x, y, w] of [[42, 66, 6], [58, 76, 9], [32, 88, 10]]) p.paint(ellipse(x, y, w, 2), INK.water, { tone: 0.8 });
    for (const [x, y, s] of [[46, 60, 0.45], [53, 63, 0.5], [64, 68, 0.6]]) person(p, x, y, s, INK.snow, { hat: INK.snow });
    camel(p, 82, 72, 0.7);
    rider(p, 40, 86, 1.1, INK.yellow, INK.snow);
    rider(p, 74, 92, 1, INK.black, INK.leather);
    return p;
  },
  damascusSickroom() {
    const p = sky(INK.night, (y) => y / 40);
    arcade(p, INK.egypt, { back: INK.dawn, tone: -0.9 });
    sick(p, INK.snow);
    p.paint(ellipse(80, 72, 5, 3), INK.bronze, { tone: 0.8 }).paint(ellipse(80, 71, 3.4, 1.6), INK.water, { tone: 0.9 });
    person(p, 16, 90, 1.05, INK.black, { hat: INK.snow });
    person(p, 72, 92, 1.05, INK.fatimid, { hat: INK.snow });
    return p;
  },
};
