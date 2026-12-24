import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, flakes, hut, ridge, sky, starry } from './scene-parts.js';
import { campTent, kneeling, star } from './scenes-gimyusin.js';
import { hall, pine } from './scenes-goryeo.js';
import { room, stoneWall } from './scenes-gwanggaeto.js';
import { field, fire, paving, person, woods } from './scenes-hellas.js';
import { grazing, rider } from './scenes-steppe.js';
import { lamp, line, rain, table, willow } from './scenes-tang.js';
import { pagoda } from './scenes-wanggeon.js';
import { FULL, flat } from './terrain.js';

// 강감찬 편의 배경. 모습은 모두 게임용 각색이다.
// 세로 화면에서는 가운데 위쪽만 보이므로 주인공은 가로 24~72, 발끝 64 안에 세운다.

// 양옆으로 날개가 뻗은 검은 복두
const winged = (p, x, y, size) => {
  p.paint(limb(x - 10 * size, y - 25 * size, 0.9 * size, x + 10 * size, y - 25 * size, 0.9 * size), INK.black, { tone: 0.9 });
  p.paint(shape([[x - 4.6 * size, y - 24 * size], [x - 3.6 * size, y - 31 * size], [x + 3.6 * size, y - 31 * size], [x + 4.6 * size, y - 24 * size]], { round: 0.4 }), INK.black, { tone: 0.9 });
};
// 해진 옷에 흰 수염을 드리운 작은 감찬
const gang = (p, x, y, size, { old = true, flowers = false } = {}) => {
  person(p, x, y, size, INK.sand, { face: true });
  p.paint(flat(x - 4 * size, y - 8 * size, 3.4 * size, 3.4 * size), INK.leather, { tone: 0.6 }).paint(flat(x + 2 * size, y - 5 * size, 3 * size, 3 * size), INK.goryeo, { tone: 0.6 });
  if (old) p.paint(shape([[x - 3 * size, y - 19 * size], [x + 3 * size, y - 19 * size], [x + 0.6 * size, y - 10 * size]], { round: 0.4 }), INK.snow, { tone: 0.8 });
  winged(p, x, y, size);
  if (flowers) for (const [dx, dy] of [[-9, -27], [-7, -32], [-3, -35], [1, -35], [5, -33], [8, -29], [-4, -29], [4, -29]]) p.paint(ellipse(x + dx * size, y + dy * size, 1.9 * size, 1.9 * size), INK.bronze, { tone: 1.4 });
};
const minister = (p, x, y, size, ink = INK.goryeo, options = {}) => { person(p, x, y, size, ink, { face: true, ...options }); winged(p, x, y, size); };
const king = (p, x, y, size) => { minister(p, x, y, size, INK.rome); p.paint(limb(x - 4.4 * size, y - 25 * size, 0.9 * size, x + 4.4 * size, y - 25 * size, 0.9 * size), INK.bronze, { tone: 1.1 }); };
const soldier = (p, x, y, size, options = {}) => person(p, x, y, size, INK.goryeo, { hat: INK.steel, face: true, ...options });
const khitan = (p, x, y, size, ink = INK.khitan, options = {}) => person(p, x, y, size, ink, { hat: INK.leather, face: true, ...options });
const snowField = (p, top, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), INK.snow, { tone, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 5) - 0.5) * 1.4 });
const night = (p, top, tone = 0.5) => p.paint(flat(0, top, SIZE, SIZE - top), INK.night, { tone, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.5 });
// 병풍 앞의 임금 자리
const seat = (p) => {
  p.paint(flat(31, 12, 34, 42), INK.leather, { tone: 0.4 }).paint(flat(33, 14, 30, 38), INK.goryeo, { tone: 0.8, detail: (x) => (Math.floor(x - 33) % 10 === 0 ? -1.4 : 0.2) });
  p.paint(curve([[33, 44], [38, 30], [42, 36], [48, 24], [54, 36], [58, 30], [63, 44]]), INK.leaf, { tone: -0.2 }).paint(ellipse(56, 20, 2.8, 2.8), INK.rome, { tone: 1 });
  p.paint(flat(28, 58, 40, 5, -0.3), INK.rome, { tone: 0.7 }).paint(flat(28, 63, 40, 5), INK.leather, { tone: 0.3 });
};
const lotus = (p, x, y) => p.paint(ellipse(x, y, 7, 2.2), INK.leaf, { tone: 0.6 });

export const GANGGAMCHAN = {
  // 큰 별이 떨어지는 집
  starHouse() {
    const p = starry();
    ridge(p, INK.night, 46, 20, 9, 0.9);
    night(p, 50);
    p.paint(shape([[84, -6], [92, -2], [50, 30], [47, 27]], { round: 0.2 }), INK.dawn, { tone: 1, edge: false }).paint(shape([[86, -4], [90, -2], [49, 29], [48, 27]], { round: 0 }), INK.cream, { tone: 1.4, edge: false });
    star(p, 47, 29, 4.4);
    hut(p, 48, 60, 1.25);
    p.paint(flat(43, 50, 9, 8), INK.yellow, { tone: 1 });
    rider(p, 20, 78, 0.9, INK.goryeo, INK.horse);
    person(p, 36, 80, 0.95, INK.water, { hat: INK.black });
    p.paint(limb(40, 69, 0.8, 46, 62, 0.8), INK.skin, { tone: 0.6 });
    woods(p, [[82, 66, 1]]);
    return p;
  },
  // 해진 옷을 입고 걸어 나오는 장원
  shabbyScholar() {
    const p = sky(INK.water, (y) => 1.3 + y / 28);
    hall(p, 48, 46, 1.2, 0);
    paving(p, 48, INK.stone, -0.1);
    p.paint(shape([[38, 48], [58, 48], [70, 96], [26, 96]], { round: 0 }), INK.rome, { tone: 0.2 });
    gang(p, 48, 63, 1.15, { old: false });
    for (const [x, ink] of [[18, INK.goryeo], [30, INK.water], [66, INK.leaf], [79, INK.goryeo]]) minister(p, x, 62 + (x < 24 || x > 70 ? 6 : 0), 1.05, ink);
    p.paint(flat(54, 48, 5, 8), INK.cream, { tone: 1 });
    return p;
  },
  // 개구리가 울던 연못
  frogPond() {
    const p = starry();
    p.paint(ellipse(24, 14, 6, 6), INK.cream, { tone: 1.8 });
    ridge(p, INK.night, 42, 12, 4, 0.8);
    night(p, 44, 0.7);
    p.paint(ellipse(52, 81, 46, 14), INK.water, { tone: -0.9, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.4)) % 5 === 0 ? 0.9 : 0) });
    for (const [x, y] of [[26, 78], [66, 74], [82, 82], [46, 87]]) lotus(p, x, y);
    for (const [x, y] of [[26, 75], [66, 71], [46, 84]]) p.paint(ellipse(x, y, 3.4, 2.4), INK.grass, { tone: 0.8 }).dot(INK.cream, 4, x - 2, y - 3, 1, 1).dot(INK.cream, 4, x + 1, y - 3, 1, 1);
    gang(p, 42, 60, 1.15, { old: false });
    p.paint(limb(48, 46, 1.2, 56, 42, 1.1), INK.skin, { tone: 0.7 });
    lamp(p, 28, 42);
    willow(p, 86, 58, 1);
    return p;
  },
  // 임금이 바뀐 밤
  crownChanged() {
    const p = room(true);
    seat(p);
    king(p, 48, 56, 1.05);
    soldier(p, 28, 65, 1.25, { hat: INK.black });
    p.paint(limb(35, 50, 1, 42, 34, 0.9), INK.steel, { tone: 1 });
    soldier(p, 68, 65, 1.15);
    for (const x of [14, 82]) soldier(p, x, 80, 1.1, { spear: true });
    p.paint(ellipse(49, 78, 5, 2.4), INK.bronze, { tone: 1 }).paint(flat(45, 73, 8, 4), INK.black, { tone: 1 });
    return p;
  },
  // 싸움터에서 두는 판놀이
  boardGame() {
    const p = sky(INK.sand, (y) => 0.8 + y / 28);
    ridge(p, INK.far, 40, 12, 7, 0.4);
    field(p, 44, INK.sand, -0.3);
    for (const x of [10, 24, 72, 88]) khitan(p, x, 50, 0.45, INK.khitan, { spear: true });
    for (const x of [16, 80]) banner(p, INK.khitan, x, 28, 18);
    campTent(p, 48, 52, 1.5, INK.goryeo);
    kneeling(p, 31, 64, 1.25, INK.iron, 1, INK.black);
    kneeling(p, 65, 64, 1.15, INK.goryeo, -1, INK.black);
    p.paint(flat(41, 57, 14, 7, -0.3), INK.bamboo, { tone: 0.9 });
    for (const [x, y, ink] of [[44, 58, INK.black], [48, 60, INK.snow], [51, 58, INK.black], [46, 61, INK.snow]]) p.dot(ink, 3, x, y, 2, 1);
    soldier(p, 76, 80, 1.05);
    p.paint(limb(70, 68, 1, 64, 60, 1), INK.skin, { tone: 0.6 });
    return p;
  },
  // 홀로 선 감찬
  onlyVoice() {
    const p = room();
    seat(p);
    king(p, 48, 48, 0.9);
    gang(p, 29, 65, 1.25);
    p.paint(limb(35, 51, 1.3, 41, 46, 1.2), INK.skin, { tone: 0.6 });
    for (const [x, y, ink] of [[10, 72, INK.water], [66, 70, INK.leaf], [84, 72, INK.goryeo], [50, 80, INK.water], [74, 84, INK.goryeo]]) kneeling(p, x, y, 1.05, ink, x < 48 ? 1 : -1, INK.black);
    return p;
  },
  // 눈길을 떠나는 왕
  snowyFlight() {
    const p = sky(INK.far, (y) => 0.6 + y / 30);
    ridge(p, INK.far, 40, 20, 5, 0.9);
    snowField(p, 46);
    p.paint(curve([[30, 48], [40, 48], [60, 66], [96, 96], [40, 96], [44, 68]]), INK.stone, { tone: 0.8 });
    rider(p, 40, 64, 1.15, INK.rome, INK.snow);
    rider(p, 66, 60, 0.9, INK.iron, INK.horse);
    p.paint(curve([[70, 40], [76, 34], [78, 42], [75, 48]]), INK.leather, { tone: 0.8 }).line(INK.leather, 3, 70, 42, 82, 26);
    for (const [x, y] of [[74, 16], [82, 12], [66, 13]]) p.line(INK.black, 1, x - 4, y - 2, x, y, 2).line(INK.black, 1, x, y, x + 4, y - 2, 2);
    for (const [x, y] of [[22, 76], [32, 82]]) person(p, x, y, 0.95, INK.cream, { hat: INK.hair });
    for (const [x, y] of [[8, 60], [90, 82]]) pine(p, x, y, 0.8);
    flakes(p, 60, 6);
    return p;
  },
  // 불타는 개경
  burnedCapital() {
    const p = sky(INK.rome, (y) => -0.8 + y / 26);
    ridge(p, INK.black, 40, 18, 3, 0.8);
    hall(p, 32, 54, 0.95, -1.4);
    hall(p, 74, 52, 0.8, -1.5);
    for (const [x, y, size] of [[18, 40, 1.1], [34, 32, 1.4], [50, 44, 1.1], [68, 36, 1.2], [84, 42, 1]]) fire(p, x, y, size);
    p.paint(flat(0, 56, SIZE, 40), INK.black, { tone: 0.6, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.8 });
    gang(p, 46, 65, 1.1);
    for (const [x, y] of [[16, 72], [78, 76]]) p.paint(limb(x - 9, y, 1.6, x + 8, y - 5, 1.4), INK.leather, { tone: -0.6 }).paint(ellipse(x + 2, y + 2, 7, 2), INK.rock, { tone: -0.4 });
    flakes(p, 30, 9);
    return p;
  },
  // 군사에게 나누어 준 밭
  twelveFields() {
    const p = sky(INK.water, (y) => 1.5 + y / 28);
    ridge(p, INK.far, 36, 14, 6, 0.6);
    p.paint(flat(0, 38, SIZE, 58), INK.yellow, { tone: 0.2, detail: (x, y) => ((Math.floor((x + y * 0.4) / 18) + Math.floor(y / 11)) % 2 ? -0.9 : 0.2) + (Math.floor(x + y) % 4 === 0 ? 0.6 : 0) });
    for (const y of [38, 49, 60, 72, 84]) p.line(INK.leaf, 1, 0, y, 96, y, 1);
    gang(p, 38, 63, 1.15);
    soldier(p, 57, 64, 1.1);
    p.paint(flat(44, 49, 9, 5), INK.cream, { tone: 1 }).line(INK.black, 2, 46, 51, 51, 51);
    person(p, 76, 72, 1, INK.cream, { hat: INK.sand });
    person(p, 86, 74, 0.7, INK.cream, { hat: INK.hair });
    hut(p, 82, 46, 0.6);
    return p;
  },
  // 임명장 뒤에 적은 시
  royalPoem() {
    const p = room();
    king(p, 34, 62, 1.25);
    gang(p, 62, 66, 1.15);
    p.paint(shape([[41, 38], [55, 38], [55, 56], [41, 56]], { round: 0 }), INK.cream, { tone: 1 }).paint(limb(40, 38, 1.3, 56, 38, 1.3), INK.rome, { tone: 0.8 }).paint(limb(40, 57, 1.3, 56, 57, 1.3), INK.rome, { tone: 0.8 });
    for (let i = 0; i < 4; i += 1) for (let j = 0; j < 5; j += 1) p.dot(INK.black, 1, 52 - i * 3, 41 + j * 3, 1, 2);
    lamp(p, 16, 42);
    table(p, 72, 16);
    return p;
  },
  // 내를 막은 쇠가죽
  oxHides() {
    const p = sky(INK.far, (y) => 0.8 + y / 30);
    ridge(p, INK.far, 34, 24, 8, 0.6);
    p.paint(flat(0, 34, SIZE, 24), INK.water, { tone: -0.2, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.3)) % 5 === 0 ? 0.9 : 0) });
    p.paint(flat(0, 58, SIZE, 38), INK.rock, { tone: 0, detail: (x, y) => (cloud(x, y, 7, 4) - 0.5) * 2.2 });
    p.paint(limb(-2, 42, 1.6, 98, 42, 1.6), INK.bamboo, { tone: 0.8 });
    for (let x = 4; x < 96; x += 13) p.paint(curve([[x - 6, 42], [x + 6, 42], [x + 7, 56], [x + 3, 61], [x - 4, 61], [x - 7, 55]], { round: 0.5 }), x % 2 ? INK.leather : INK.khitan, { tone: 0.3, detail: (px, py) => (cloud(px, py, 5, x) - 0.5) * 1.6 });
    for (const x of [8, 88]) p.paint(limb(x, 28, 2.4, x, 66, 2.6), INK.leather, { tone: 0.5 });
    gang(p, 36, 66, 1.15);
    soldier(p, 57, 67, 1.15);
    for (const [x, y] of [[74, 80], [86, 84], [16, 84]]) soldier(p, x, y, 0.95);
    p.line(INK.water, 4, 50, 62, 48, 80, 2);
    flakes(p, 26, 12);
    return p;
  },
  // 산길을 쫓는 민첨과 여울의 조원
  twoPursuits() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 26);
    ridge(p, INK.far, 42, 30, 4, 0.4);
    snowField(p, 46, -0.3);
    p.paint(curve([[-4, 70], [40, 64], [70, 70], [100, 64], [100, 84], [66, 88], [30, 82], [-4, 86]]), INK.water, { tone: 0, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.4)) % 5 === 0 ? 1 : 0) });
    rider(p, 36, 62, 1.15, INK.goryeo, INK.snow);
    banner(p, INK.goryeo, 48, 26, 34);
    for (const [x, y] of [[66, 58], [80, 55]]) rider(p, x, y, 0.75, INK.khitan, INK.horse);
    for (const x of [18, 32, 46]) soldier(p, x, 94, 1, { spear: true });
    for (const [x, y] of [[62, 76], [76, 78]]) khitan(p, x, y, 0.75);
    return p;
  },
  // 비워 둔 마을과 적의 정탐
  emptyVillages() {
    const p = sky(INK.far, (y) => 0.7 + y / 30);
    ridge(p, INK.far, 38, 12, 6, 0.7);
    stoneWall(p, 32, 10, 52, 96, 0.2);
    banner(p, INK.goryeo, 74, 14, 20);
    snowField(p, 44, -0.2);
    for (const [x, y, size] of [[16, 56, 0.9], [76, 60, 0.8]]) hut(p, x, y, size);
    rider(p, 46, 65, 1.15, INK.khitan, INK.horse);
    khitan(p, 28, 76, 1);
    p.paint(ellipse(66, 74, 7, 3), INK.leather, { tone: 0.2 }).paint(ellipse(66, 73, 5, 2), INK.black, { tone: 0.4 });
    for (const [x, y] of [[82, 86], [90, 82]]) p.paint(limb(x, y, 1.2, x - 2, y - 14, 0.9), INK.leather, { tone: 0 });
    flakes(p, 50, 4);
    return p;
  },
  // 두 내 사이의 들
  twoRivers() {
    const p = sky(INK.far, (y) => 1 + y / 30);
    ridge(p, INK.far, 32, 16, 9, 0.5);
    field(p, 36, INK.sand, -0.2);
    for (const [a, b] of [[20, -14], [74, 84]]) p.paint(shape([[a, 36], [a + 7, 36], [b + 24, 96], [b, 96]], { round: 0 }), INK.water, { tone: 0.1, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.5)) % 5 === 0 ? 1 : 0) });
    line(p, 32, 72, 44, 0.4, INK.goryeo, { hat: INK.steel, spear: true });
    khitan(p, 40, 65, 1.2, INK.night);
    khitan(p, 60, 66, 1.25, INK.bronze, { hat: INK.bronze });
    p.paint(limb(45, 50, 1.2, 52, 44, 1.1), INK.skin, { tone: 0.6 });
    for (const x of [34, 48, 62]) khitan(p, x, 90, 0.95, INK.khitan, { spear: true });
    return p;
  },
  // 모닥불 앞의 두 서생
  scholarGeneral() {
    const p = starry();
    ridge(p, INK.night, 44, 24, 6, 0.8);
    night(p, 48);
    campTent(p, 82, 54, 0.9, INK.goryeo);
    campTent(p, 14, 54, 0.8, INK.goryeo);
    gang(p, 32, 64, 1.15);
    kneeling(p, 65, 65, 1.15, INK.steel, -1, INK.steel);
    p.paint(flat(54, 58, 8, 5, -0.3), INK.cream, { tone: 0.9 });
    fire(p, 48, 66, 0.9);
    soldier(p, 78, 76, 1.05, { hat: INK.rome });
    grazing(p, 20, 84, 1, INK.horse);
    return p;
  },
  // 성난 황제의 편지
  angryLetter() {
    const p = new Pixels();
    p.paint(FULL, INK.khitan, { tone: -0.6, detail: (x, y) => (Math.floor((x - 48) / (4 + y / 12)) % 2 ? -0.5 : 0.3) + 0.4 - Math.abs(x - 48) / 60 });
    p.paint(curve([[-4, -4], [100, -4], [84, 12], [48, 18], [12, 12]]), INK.rome, { tone: 0.1 });
    p.paint(flat(0, 58, SIZE, 38), INK.hide, { tone: 0, detail: (x, y) => (cloud(x, y, 6, 5) - 0.5) * 1.8 });
    khitan(p, 40, 62, 1.35, INK.rome, { hat: INK.bronze });
    p.paint(limb(46, 45, 1.5, 56, 38, 1.4), INK.skin, { tone: 0.6 }).paint(shape([[55, 32], [67, 34], [65, 46], [54, 43]], { round: 0 }), INK.cream, { tone: 1 });
    for (const y of [36, 39]) p.line(INK.black, 2, 57, y, 63, y + 1);
    kneeling(p, 70, 74, 1.15, INK.leather, -1, INK.hair);
    kneeling(p, 24, 78, 1.1, INK.night, 1, INK.hair);
    lamp(p, 18, 38);
    return p;
  },
  // 금꽃을 꽂아 주는 왕
  goldFlowers() {
    const p = sky(INK.water, (y) => 1.4 + y / 28);
    ridge(p, INK.far, 40, 12, 5, 0.6);
    field(p, 46, INK.grass, 0);
    for (const x of [8, 88]) p.paint(limb(x, 8, 2, x, 70, 2), INK.rome, { tone: 0.4 });
    p.paint(curve([[2, 8], [94, 8], [90, 20], [72, 15], [48, 22], [24, 15], [6, 20]]), INK.rome, { tone: 0.6, detail: (x) => (Math.floor(x / 8) % 2 ? -0.7 : 0.3) });
    for (let x = 12; x < 90; x += 11) p.paint(ellipse(x, 21 + (x % 2) * 2, 1.8, 2.4), INK.bronze, { tone: 1.2 });
    p.paint(flat(18, 60, 60, 12), INK.rome, { tone: 0 });
    king(p, 34, 65, 1.25);
    gang(p, 55, 66, 1.2, { flowers: true });
    p.paint(limb(40, 45, 1.2, 48, 38, 1.1), INK.skin, { tone: 0.7 });
    line(p, 8, 90, 92, 1, INK.goryeo, { hat: INK.steel, spear: true });
    return p;
  },
  // 일산으로 그린 성터
  umbrellaWall() {
    const p = sky(INK.water, (y) => 1.6 + y / 28);
    ridge(p, INK.far, 40, 20, 4, 0.6);
    field(p, 42, INK.grass, 0.1);
    hall(p, 66, 60, 0.36, 0);
    for (let i = 0; i < 14; i += 1) {
      const a = (i / 14) * Math.PI * 2; const x = 66 + Math.cos(a) * 24; const y = 58 + Math.sin(a) * 13; const size = 0.4 + (y - 44) / 90;
      person(p, x, y, size, INK.cream, { hat: INK.hair });
      p.paint(ellipse(x, y - 27 * size, 9 * size, 4 * size), i % 2 ? INK.rome : INK.yellow, { tone: 0.8 });
    }
    p.paint(curve([[-4, 96], [-4, 66], [14, 62], [44, 66], [60, 82], [70, 96]]), INK.leaf, { tone: -0.2, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 2 });
    gang(p, 14, 70, 1.05);
    minister(p, 31, 68, 1.15, INK.water);
    p.paint(limb(36, 54, 1.2, 43, 47, 1.1), INK.skin, { tone: 0.6 });
    return p;
  },
  // 뜰에 세운 작은 탑
  smallPagoda() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 28);
    ridge(p, INK.far, 42, 16, 7, 0.6);
    hall(p, 82, 52, 0.7, -0.2);
    paving(p, 50, INK.stone, 0.1);
    pagoda(p, 60, 64, 0.95, 5);
    gang(p, 36, 65, 1.15);
    p.paint(limb(41, 51, 1.1, 41, 45, 1), INK.skin, { tone: 0.7 });
    person(p, 20, 72, 1, INK.stone, { hat: INK.skin });
    pine(p, 10, 60, 0.9);
    for (const [x, y] of [[66, 80], [74, 84]]) p.paint(flat(x, y, 7, 4), INK.stone, { tone: 0.8 });
    return p;
  },
  // 절하는 송나라 사신과 돌아온 별
  starReturns() {
    const p = starry();
    ridge(p, INK.night, 44, 14, 8, 0.9);
    night(p, 48, 0.7);
    star(p, 44, 12, 4.4);
    p.paint(shape([[42, 16], [46, 16], [56, 60], [32, 60]], { round: 0 }), INK.dawn, { tone: 0.2, clip: (x, y) => (Math.floor(x) + Math.floor(y)) % 2 === 0, edge: false });
    gang(p, 44, 62, 1.25);
    kneeling(p, 66, 69, 1.15, INK.song, -1, INK.black);
    hut(p, 84, 56, 0.8);
    pine(p, 12, 64, 1);
    lamp(p, 26, 46);
    return p;
  },
  // 비바람에 북쪽으로 날리는 깃발
  windNotWater() {
    const p = sky(INK.far, (y) => -0.4 + y / 34);
    ridge(p, INK.far, 40, 18, 5, 0.1);
    field(p, 44, INK.grass, -0.8);
    for (const [x, y] of [[24, 10], [70, 14], [86, 22]]) { p.paint(limb(x, y, 1.1, x, y + 38, 1.1), INK.leather, { tone: 0.4 }).paint(curve([[x, y], [x - 9, y + 3], [x - 18, y - 1], [x - 16, y + 9], [x - 8, y + 12], [x, y + 10]]), INK.goryeo, { tone: 0.6 }); }
    gang(p, 46, 65, 1.3);
    p.paint(limb(40, 47, 1.4, 31, 40, 1.3), INK.skin, { tone: 0.7 });
    soldier(p, 64, 66, 1.15);
    for (const x of [12, 26, 76, 90]) soldier(p, x, 86, 1, { spear: true });
    rain(p, 5);
    return p;
  },
};
