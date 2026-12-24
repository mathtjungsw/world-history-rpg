import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, flakes, glitter, hut, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { pine } from './scenes-goryeo.js';
import { field, fire, person, sun, woods } from './scenes-hellas.js';
import { keep, room, smoke, temple } from './scenes-nobunaga.js';
import { gown, kneeler, sleeper } from './people.js';
import { rider } from './scenes-steppe.js';
import { lamp, line, rain, table } from './scenes-tang.js';
import { flat, roof } from './terrain.js';

// 도요토미 히데요시 편의 배경. 성과 찻방, 거리의 모습은 모두 게임용 각색이다.

const HERO = INK.toyotomi;
const PALE = INK.pale;
const HAT = INK.hair;
// 표주박
const gourd = (p, x, y, size, ink = INK.bronze) => p.paint(ellipse(x, y, 3.6 * size, 4 * size), ink, { tone: 0.7 }).paint(ellipse(x, y - 5.4 * size, 2.3 * size, 2.5 * size), ink, { tone: 1 }).paint(limb(x, y - 8 * size, 0.7 * size, x + 0.8 * size, y - 10 * size, 0.6 * size), INK.leather, { tone: 0.6 }).paint(limb(x - 2 * size, y - 3 * size, 0.6 * size, x + 2 * size, y - 3 * size, 0.6 * size), INK.rome, { tone: 0.8 });
// 장대 끝에 표주박을 단 깃발
const standard = (p, x, y, height, size) => { p.paint(limb(x, y, 0.8, x, y - height, 0.8), INK.leather, { tone: 0.6 }); gourd(p, x, y - height + 1, size); for (const side of [-1, 1]) p.paint(limb(x, y - height + 6 * size, 0.7 * size, x + side * 6 * size, y - height + 12 * size, 0.5 * size), INK.rome, { tone: 0.6 }); };
const torch = (p, x, y, size) => { p.paint(limb(x, y, 1 * size, x, y - 10 * size, 1.2 * size), INK.leather, { tone: 0.6 }); fire(p, x, y - 9 * size, 0.42 * size); };
const sack = (p, x, y, size) => p.paint(ellipse(x, y, 5.4 * size, 3 * size), INK.bamboo, { tone: 0.3, detail: (px) => (Math.floor(px - x) % 4 === 0 ? -1 : 0.2) });
const cup = (p, x, y, ink = INK.black) => p.paint(ellipse(x, y, 2.6, 2), ink, { tone: 0.8 });
// 벽 앞의 넓은 단
const dais = (p, y = 52) => p.paint(flat(22, y, 52, 9), INK.black, { tone: 0.8, detail: (x, py) => (Math.floor(py) === y ? 1.4 : 0) });
// 이불을 덮고 누운 사람. 머리는 오른쪽이다
const bed = (p, x, y, size, quilt, skin, hat = HAT) => {
  p.paint(ellipse(x + 17 * size, y - 1 * size, 7 * size, 3 * size), INK.cream, { tone: 0.6 });
  sleeper(p, x + 16 * size, y - 5 * size, 5 * size, { skin, hat, side: -1 });
  p.paint(curve([[x - 28 * size, y + 2 * size], [x - 26 * size, y - 5 * size], [x - 8 * size, y - 8 * size], [x + 8 * size, y - 7 * size], [x + 11 * size, y - 1 * size], [x + 10 * size, y + 3 * size], [x - 10 * size, y + 4 * size]], { round: 0.5 }), quilt, { tone: 0.4, detail: (px, py) => (Math.floor(px + py) % 9 === 0 ? -0.9 : 0.1) });
};
const boat = (p, x, y, size) => p.paint(curve([[x - 22 * size, y - 5 * size], [x - 14 * size, y + 3 * size], [x + 14 * size, y + 3 * size], [x + 23 * size, y - 6 * size], [x + 14 * size, y - 2 * size], [x - 14 * size, y - 2 * size]], { round: 0.4 }), INK.leather, { tone: 0.5, detail: (px, py) => (Math.floor(py) % 3 === 0 ? -0.8 : 0.1) });

export const HIDEYOSHI = {
  // 바늘 상자를 메고 걷는 아이
  needleRoad() {
    const p = sky(INK.water, (y) => 2.3 + y / 40);
    ridge(p, INK.far, 44, 14, 3, 0.7);
    field(p, 44, INK.grass, 0.2);
    for (let y = 52; y < 70; y += 6) p.paint(flat(0, y, 34, 5), y % 12 < 6 ? INK.leaf : INK.water, { tone: 0.6, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0) });
    p.paint(curve([[60, 44], [66, 44], [70, 60], [92, 100], [34, 100], [56, 64]]), INK.sand, { tone: 0.4 });
    hut(p, 18, 60, 0.7); hut(p, 84, 58, 0.6);
    gown(p, 24, 88, 1, INK.hide, INK.silver, { reach: [8, -12] });
    person(p, 60, 88, 1, INK.bamboo);
    p.paint(flat(63, 69, 9, 9), INK.leather, { tone: 0.6 }).paint(flat(63, 72, 9, 1), INK.bronze, { tone: 0.8 });
    for (const x of [65, 67, 69]) p.paint(limb(x, 63, 0.4, x, 69, 0.4), INK.steel, { tone: 1.4 });
    pine(p, 90, 78, 0.8);
    return p;
  },
  // 눈 내린 새벽의 댓돌과 짚신
  sandalSnow() {
    const p = sky(INK.night, (y) => 0.9 + y / 26);
    ridge(p, INK.snow, 50, 14, 8, -0.6);
    p.paint(flat(0, 26, 56, 40), INK.cream, { tone: -0.3, detail: (x) => (Math.floor(x) % 14 < 1.4 ? -1.6 : 0) });
    roof(p, 22, 10, 26, 44, 18);
    p.paint(flat(0, 62, 58, 7), INK.leather, { tone: 0.4 }).paint(flat(24, 34, 18, 28), INK.black, { tone: 0.3 });
    field(p, 69, INK.snow, -0.2);
    p.paint(shape([[30, 77], [34, 72], [56, 72], [60, 77]], { round: 0.2 }), INK.stone, { tone: 0.6 });
    person(p, 34, 68, 1.1, INK.oda, { skin: PALE });
    for (const x of [44, 51]) p.paint(ellipse(x, 73, 2.8, 1.3), INK.bamboo, { tone: 0.9 }).paint(limb(x - 1, 73, 0.4, x + 1.4, 72.4, 0.4), INK.rome, { tone: 0.8 });
    kneeler(p, 74, 88, 1.15, INK.bamboo, { side: -1 });
    lamp(p, 8, 60);
    pine(p, 90, 72, 0.8);
    flakes(p, 9, 90);
    return p;
  },
  strawWedding() {
    const p = room({ night: true });
    p.paint(flat(0, 56, SIZE, 40), INK.leather, { tone: -0.5 });
    p.paint(shape([[14, 88], [22, 62], [74, 62], [82, 88]], { round: 0 }), INK.bamboo, { tone: 0.3, detail: (x, y) => (Math.floor(x * 0.7 + y * 1.7) % 5 === 0 ? -1.2 : 0.3) });
    lamp(p, 12, 56); lamp(p, 84, 56);
    kneeler(p, 32, 82, 1.15, INK.bamboo);
    gown(p, 64, 82, 0.95, INK.dawn, INK.hair, { skin: PALE });
    p.paint(flat(44, 72, 9, 3), INK.rome, { tone: 0.6 }); cup(p, 48.5, 70, INK.cream);
    p.paint(flat(40, 18, 16, 30), INK.cream, { tone: 0.6 }).paint(ellipse(48, 27, 4, 4), INK.rome, { tone: 0.5 }).paint(curve([[41, 44], [44, 36], [48, 40], [52, 34], [55, 44]]), INK.leaf, { tone: 0.2 });
    return p;
  },
  // 산꼭대기에서 흔든 표주박
  gourdBanner() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 26);
    sun(p, 74, 40, 7);
    ridge(p, INK.night, 58, 18, 7, 1);
    keep(p, 22, 58, 0.5, 2, { tone: -0.6 }); fire(p, 16, 46, 0.4); smoke(p, [[18, 28, 4], [22, 20, 5]]);
    p.paint(curve([[-6, 100], [10, 82], [36, 70], [66, 70], [90, 82], [102, 100]], { round: 0.7 }), INK.stone, { tone: -0.3, detail: (x, y) => (cloud(x, y, 7, 3) - 0.5) * 2 });
    person(p, 50, 88, 1.35, HERO, { hat: HAT, right: [8, -22] });
    standard(p, 63, 82, 52, 1.2);
    line(p, 12, 30, 94, 0.8, INK.oda, { hat: INK.black, spear: true });
    return p;
  },
  lakeCastle() {
    const p = sky(INK.water, (y) => 2.5 + y / 44);
    ridge(p, INK.far, 40, 12, 9, 0.8);
    waves(p, INK.water, 44, 0.4);
    p.paint(flat(30, 56, 60, 10), INK.stone, { tone: 0, detail: (x, y) => ((x + Math.floor(y / 5) * 4) % 10 < 1 || y % 5 < 1 ? -0.9 : 0) });
    keep(p, 62, 58, 0.7, 3);
    for (const x of [38, 84]) p.paint(flat(x - 6, 48, 12, 9), INK.cream, { tone: 0.2 }), roof(p, x, 42, 5, 10, 7);
    boat(p, 16, 60, 0.5); p.paint(limb(15, 59, 0.6, 15, 42, 0.6), INK.leather, { tone: 0.6 }).paint(flat(10, 44, 10, 11), INK.cream, { tone: 0.6 });
    field(p, 72, INK.sand, 0.1);
    hut(p, 14, 82, 0.7); standard(p, 80, 90, 28, 0.8);
    person(p, 44, 92, 1.1, HERO); gown(p, 60, 92, 0.95, INK.dawn, INK.hair, { skin: PALE });
    return p;
  },
  // 병이 깊은 한베에의 천막
  hanbeiTent() {
    const p = sky(INK.night, (y) => 0.6 + y / 40);
    rain(p, 11);
    p.paint(shape([[-4, 60], [-4, 14], [48, 4], [100, 14], [100, 60]], { round: 0 }), INK.cream, { tone: -1.3, detail: (x) => (Math.floor(x) % 12 < 1 ? -0.8 : 0.1) });
    for (const x of [20, 48, 76]) p.paint(ellipse(x, 34, 5, 5), INK.oda, { tone: -0.4 });
    field(p, 58, INK.leather, -0.6);
    lamp(p, 16, 60);
    p.paint(flat(24, 74, 54, 9), INK.bamboo, { tone: 0.2 });
    bed(p, 52, 79, 1.1, INK.water, PALE);
    kneeler(p, 22, 91, 1.1, HERO);
    p.paint(flat(82, 80, 10, 6), INK.leather, { tone: 0.6 }); cup(p, 87, 78, INK.cream);
    return p;
  },
  // 흙 가마니로 둑을 쌓는다
  damBuilding() {
    const p = sky(INK.iron, (y) => 1.5 + y / 36);
    ridge(p, INK.leaf, 40, 16, 5, -0.2);
    field(p, 42, INK.leaf, -0.6);
    for (const [x, y, w] of [[14, 50, 14], [40, 47, 12], [76, 50, 16]]) p.paint(ellipse(x, y, w, 2.4), INK.water, { tone: 0.2 });
    keep(p, 44, 48, 0.4, 2);
    p.paint(shape([[-4, 74], [-4, 62], [60, 60], [70, 74]], { round: 0 }), INK.leather, { tone: 0.2, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) * 2 });
    for (let i = 0; i < 8; i += 1) { sack(p, 5 + i * 8, 70, 0.8); if (i < 6) sack(p, 9 + i * 8, 65.6, 0.8); }
    field(p, 74, INK.sand, -0.3);
    for (const [x, y, ink] of [[14, 90, INK.hide], [36, 92, INK.leaf], [86, 88, INK.qin]]) { person(p, x, y, 1, ink, { hat: INK.bamboo }); sack(p, x + 6, y - 15.4, 0.9); }
    person(p, 62, 92, 1.1, HERO, { right: [9, -15] });
    rain(p, 6);
    return p;
  },
  // 붙잡힌 밀사와 편지
  strayLetter() {
    const p = room({ night: true });
    lamp(p, 14, 52); lamp(p, 80, 52);
    p.paint(flat(38, 60, 20, 6), INK.leather, { tone: 0.7 });
    person(p, 48, 80, 1.3, HERO, { left: [3, -12], right: [6, -12] });
    p.paint(shape([[41, 62], [57, 61], [58, 70], [42, 71]], { round: 0 }), INK.snow, { tone: 0.8, detail: (x, y) => (Math.floor(x) % 3 === 0 && y > 63 && y < 69 ? -2 : 0) });
    kneeler(p, 18, 92, 1.1, INK.black);
    p.paint(limb(10, 82, 0.8, 25, 84, 0.8), INK.bamboo, { tone: 0.8 });
    kneeler(p, 78, 92, 1.1, INK.rome, { side: -1 });
    return p;
  },
  // 물에 잠긴 성에서 나온 작은 배
  boatDance() {
    const p = sky(INK.far, (y) => 1.7 + y / 34);
    ridge(p, INK.leaf, 40, 16, 8, -0.1);
    for (const x of [8, 22, 76, 90]) banner(p, x < 40 ? INK.mori : HERO, x, 26, 14);
    waves(p, INK.water, 42, 0);
    keep(p, 24, 56, 0.5, 2); p.paint(flat(8, 53, 34, 6), INK.water, { tone: 0.3 });
    glitter(p, 58, 70);
    boat(p, 56, 82, 1.2);
    person(p, 56, 80, 1.15, INK.snow, { left: [9, -15], right: [8, -22] });
    p.paint(shape([[66, 53], [72, 45], [78, 49], [78, 56]], { round: 0.2 }), INK.bronze, { tone: 1, detail: (x, y) => (Math.floor(x + y) % 3 === 0 ? -0.8 : 0) });
    person(p, 36, 81, 0.75, INK.qin); p.paint(limb(33, 88, 0.7, 41, 64, 0.7), INK.leather, { tone: 0.6 });
    return p;
  },
  // 비바람 속을 달리는 군사
  rainMarch() {
    const p = sky(INK.iron, (y) => 0.7 + y / 38);
    for (const [x, y, r] of [[16, 8, 18], [50, 5, 20], [84, 9, 17]]) p.paint(ellipse(x, y, r, r * 0.5), INK.qin, { tone: 0.3, edge: false });
    ridge(p, INK.leaf, 48, 18, 4, -0.8);
    waves(p, INK.sea, 46, -0.6);
    field(p, 56, INK.sand, -1);
    for (const x of [12, 40, 86]) torch(p, x, 66, 0.9);
    for (const [x, y] of [[14, 74], [28, 72], [42, 75], [56, 72], [70, 75], [84, 72]]) person(p, x, y, 0.7, INK.leather, { stride: 3, hat: HAT });
    rider(p, 46, 94, 1, HERO, INK.black);
    person(p, 16, 94, 1, INK.leather, { stride: 4, hat: INK.bamboo }); person(p, 78, 94, 1, INK.qin, { stride: 4, hat: INK.bamboo });
    rain(p, 7);
    return p;
  },
  // 아이를 안고 앉은 자리
  threeYearOld() {
    const p = room({ gold: true });
    dais(p);
    person(p, 48, 66, 1.35, HERO, { sit: true });
    person(p, 49, 62, 0.62, INK.oda, { skin: PALE, sit: true });
    kneeler(p, 16, 80, 0.95, INK.leaf); kneeler(p, 80, 80, 0.95, INK.wei, { side: -1 });
    kneeler(p, 26, 95, 1.15, INK.black); kneeler(p, 70, 95, 1.15, INK.qin, { side: -1 });
    return p;
  },
  // 횃불이 이어진 밤길
  torchRoad() {
    const p = starry();
    ridge(p, INK.night, 50, 22, 10, 0.8);
    field(p, 50, INK.grass, -1.7);
    p.paint(curve([[62, 50], [68, 50], [64, 62], [84, 100], [14, 100], [46, 66]]), INK.sand, { tone: -0.8 });
    for (const [x, y, s] of [[56, 56, 0.3], [73, 58, 0.35], [44, 66, 0.5], [78, 70, 0.6], [22, 80, 0.8], [90, 86, 0.9]]) torch(p, x, y, s);
    hut(p, 14, 66, 0.6);
    for (const [x, y] of [[60, 60], [66, 61], [56, 67], [66, 68]]) person(p, x, y, 0.45, HERO, { hat: HAT, stride: 2 });
    rider(p, 54, 92, 1, HERO, INK.black);
    gown(p, 14, 94, 0.95, INK.bamboo, INK.hair, { reach: [8, -12] }); cup(p, 24, 77, INK.snow);
    standard(p, 78, 94, 40, 0.8);
    return p;
  },
  // 물에 만 찬밥
  coldRice() {
    const p = room();
    p.paint(flat(38, 58, 20, 18), INK.leather, { tone: 0.2 }).paint(flat(41, 61, 14, 10), INK.black, { tone: 0.4 }); fire(p, 48, 70, 0.36);
    p.paint(limb(48, 14, 0.6, 48, 54, 0.6), INK.iron, { tone: 0.6 }).paint(ellipse(48, 58, 5, 4), INK.iron, { tone: 0.6 });
    smoke(p, [[52, 48, 2.4], [50, 41, 3]]);
    kneeler(p, 24, 90, 1.3, HERO); kneeler(p, 74, 90, 1.3, INK.rome, { side: -1 });
    p.paint(flat(38, 84, 20, 3), INK.black, { tone: 0.7 });
    for (const x of [43, 53]) cup(p, x, 82, INK.cream);
    p.paint(limb(47, 83, 0.4, 51, 80, 0.4), INK.rome, { tone: 0.9 });
    return p;
  },
  // 불타는 성을 뒤로 한 세 자매
  threeSisters() {
    const p = sky(INK.rome, (y) => -0.4 + y / 34);
    keep(p, 66, 62, 0.78, 4, { tone: -0.9 });
    for (const [x, y, s] of [[58, 50, 0.7], [74, 42, 0.8], [66, 24, 0.6], [82, 58, 0.7]]) fire(p, x, y, s);
    field(p, 62, INK.sand, -1.4);
    for (const [x, y, s, ink] of [[22, 88, 1.1, INK.dawn], [42, 88, 0.95, INK.water], [58, 88, 0.8, INK.leaf]]) gown(p, x, y, s, ink, INK.hair, { skin: PALE });
    person(p, 84, 92, 1.05, HERO, { hat: HAT, spear: true });
    return p;
  },
  // 큰 돌을 끄는 사람들
  stoneOsaka() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    waves(p, INK.water, 40, 0.4);
    for (const [x, y] of [[10, 48], [28, 45], [88, 46]]) { boat(p, x, y, 0.42); p.paint(ellipse(x, y - 3, 4, 2.6), INK.stone, { tone: 0.3 }); }
    keep(p, 62, 58, 0.72, 4, { ink: INK.black, tone: 0.5, gold: true });
    for (const x of [40, 46, 78, 84]) p.paint(limb(x, 58, 0.5, x, 20, 0.5), INK.bamboo, { tone: 0.6 }); for (const x of [40, 78]) for (const y of [26, 36, 46]) p.paint(limb(x - 1, y, 0.5, x + 7, y, 0.5), INK.bamboo, { tone: 0.8 });
    field(p, 60, INK.sand, 0.2);
    p.paint(curve([[52, 84], [54, 68], [66, 63], [82, 66], [88, 76], [86, 85]], { round: 0.4 }), INK.stone, { tone: 0.4, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.8 });
    for (let x = 52; x < 90; x += 7) p.paint(ellipse(x, 87, 2.6, 2.6), INK.leather, { tone: 0.6 });
    p.paint(limb(4, 80, 0.8, 54, 76, 0.8), INK.bamboo, { tone: 0.9 });
    for (const [x, ink] of [[10, INK.hide], [25, INK.leaf], [40, INK.wei]]) person(p, x, 93, 0.95, ink, { stride: 4, hat: INK.cream, left: [6, -14], right: [6, -15] });
    person(p, 70, 64, 0.8, HERO, { right: [8, -20] });
    return p;
  },
  // 불타는 절들과 남은 큰 탑
  negoroNight() {
    const p = sky(INK.rome, (y) => -0.5 + y / 32);
    ridge(p, INK.night, 58, 22, 6, 0.4);
    for (const [x, y, s] of [[16, 62, 0.4], [40, 58, 0.34], [90, 64, 0.36]]) temple(p, x, y, s, -0.8), fire(p, x - 4, y - 4, s * 1.8), fire(p, x + 5, y - 8, s * 1.5);
    p.paint(flat(58, 48, 22, 18), INK.cream, { tone: -0.9 }).paint(ellipse(69, 42, 9, 7), INK.cream, { tone: -0.7 });
    roof(p, 69, 40, 10, 18, 8); roof(p, 69, 24, 7, 15, 9); p.paint(limb(69, 26, 0.9, 69, 6, 0.6), INK.bronze, { tone: 0.6 });
    field(p, 66, INK.sand, -1.6);
    line(p, 8, 40, 92, 0.85, HERO, { hat: HAT, spear: true, tone: -0.6 });
    person(p, 62, 92, 1.15, HERO); person(p, 80, 92, 1.05, INK.leaf, { tone: -0.4 });
    return p;
  },
  // 관백의 검은 예복
  kanpakuDay() {
    const p = room({ gold: true });
    for (const x of [14, 82]) p.paint(flat(x - 4, 14, 8, 42), INK.rome, { tone: 0.3 });
    dais(p, 54);
    p.paint(flat(32, 16, 32, 5), INK.leaf, { tone: 0.6, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0) });
    person(p, 48, 72, 1.5, INK.black, { sit: true });
    p.paint(curve([[42, 45], [42, 39], [48, 36], [54, 39], [54, 45]]), INK.black, { tone: 1 }).paint(curve([[52, 41], [56, 30], [60, 34], [58, 48], [55, 46]]), INK.black, { tone: 0.8 });
    p.paint(limb(50, 62, 1, 54, 52, 1.2), INK.cream, { tone: 0.9 });
    for (const [x, ink] of [[14, INK.wuhuan], [32, INK.qin], [66, INK.leaf], [84, INK.water]]) kneeler(p, x, 95, 1, ink, { side: x < 48 ? 1 : -1 });
    return p;
  },
  // 떠나는 가마와 어머니
  motherHostage() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 32);
    ridge(p, INK.far, 44, 16, 6, 0.4);
    field(p, 46, INK.sand, 0.1);
    pine(p, 10, 66, 1); pine(p, 88, 62, 0.9);
    p.paint(limb(26, 61, 1.2, 82, 61, 1.2), INK.black, { tone: 0.7 });
    p.paint(flat(42, 62, 24, 20), INK.black, { tone: 0.6 }).paint(flat(46, 66, 16, 12), INK.bamboo, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 2 === 0 ? -0.9 : 0.2) }); roof(p, 54, 54, 8, 15, 8);
    person(p, 30, 84, 0.95, INK.qin, { left: [3, -21], right: [3, -21] }); person(p, 79, 84, 0.95, INK.qin, { left: [3, -21], right: [3, -21] });
    gown(p, 52, 95, 0.95, INK.hide, INK.silver);
    kneeler(p, 18, 95, 1.15, HERO);
    return p;
  },
  // 머리를 깎고 온 시마즈
  taiheiji() {
    const p = sky(INK.water, (y) => 2.2 + y / 38);
    woods(p, [[8, 56, 1], [88, 56, 1]]);
    temple(p, 48, 58, 0.95);
    field(p, 58, INK.sand, 0.2);
    line(p, 6, 22, 72, 0.7, HERO, { hat: HAT, spear: true }); line(p, 74, 90, 72, 0.7, HERO, { hat: HAT, spear: true });
    p.paint(flat(38, 74, 20, 4), INK.rome, { tone: 0.4 });
    person(p, 48, 80, 1.2, HERO, { right: [9, -11] });
    p.paint(limb(56, 71, 0.9, 71, 74, 0.8), INK.black, { tone: 0.9 }).paint(limb(58, 70, 1, 58.4, 73, 1), INK.bronze, { tone: 0.9 });
    kneeler(p, 76, 94, 1.2, INK.black, { side: -1, hat: INK.skin });
    standard(p, 26, 84, 44, 0.9);
    return p;
  },
  // 기타노 솔밭의 찻자리
  kitanoTea() {
    const p = sky(INK.water, (y) => 2.4 + y / 38);
    ridge(p, INK.far, 40, 12, 5, 0.6);
    field(p, 42, INK.grass, 0.3);
    for (const [x, y, s] of [[8, 56, 0.9], [32, 52, 0.7], [90, 54, 0.9], [64, 50, 0.6]]) pine(p, x, y, s);
    p.paint(flat(66, 48, 18, 16), INK.bronze, { tone: 0.9, detail: (x) => (Math.floor(x) % 6 === 0 ? -1 : 0.2) }); roof(p, 75, 41, 7, 13, 8);
    p.paint(shape([[8, 66], [24, 52], [40, 66]], { round: 0.4 }), INK.rome, { tone: 0.7, detail: (x) => (Math.floor(x - 24) % 6 === 0 ? -0.8 : 0) }).paint(limb(24, 53, 0.8, 24, 82, 0.8), INK.bamboo, { tone: 0.6 });
    p.paint(flat(10, 78, 34, 6), INK.rome, { tone: 0.1 });
    kneeler(p, 16, 80, 0.95, INK.bamboo); p.paint(ellipse(32, 76, 4, 3), INK.iron, { tone: 0.6 }); smoke(p, [[33, 69, 2]]);
    for (const [x, y, ink] of [[56, 72, INK.leaf], [70, 70, INK.qin], [88, 74, INK.hide]]) person(p, x, y, 0.7, ink);
    person(p, 58, 94, 1.15, HERO, { left: [5, -12], right: [6, -12] }); cup(p, 58, 79, INK.black);
    kneeler(p, 82, 95, 1.05, INK.water, { side: -1 });
    return p;
  },
  // 거둔 칼을 쌓은 마당
  nailsOfSwords() {
    const p = sky(INK.dawn, (y) => 1.9 + y / 34);
    ridge(p, INK.far, 42, 12, 8, 0.4);
    p.paint(flat(56, 24, 34, 34), INK.leather, { tone: 0.1, detail: (x, y) => (Math.floor(x) % 9 < 1 || Math.floor(y) % 9 < 1 ? 1.2 : -0.8) }); p.paint(ellipse(73, 40, 7, 8), INK.bronze, { tone: 0.6 }).paint(ellipse(73, 53, 13, 8), INK.bronze, { tone: 0.3 }).paint(ellipse(73, 32, 3, 2.4), INK.bronze, { tone: 0.3 }); for (const s of [-1, 1]) p.paint(ellipse(73 + s * 7, 41, 1.3, 3), INK.bronze, { tone: 0.8 }).paint(limb(73 + s * 1.6, 39.6, 0.5, 73 + s * 4.4, 39.6, 0.5), INK.black, { tone: 0.6, edge: false }); p.paint(limb(71.4, 44, 0.4, 74.6, 44, 0.4), INK.black, { tone: 0.6, edge: false }).paint(ellipse(73, 55, 4, 2), INK.bronze, { tone: 1 });
    field(p, 56, INK.sand, 0.1);
    p.paint(curve([[8, 84], [16, 70], [32, 64], [48, 70], [56, 84]], { round: 0.4 }), INK.iron, { tone: -0.2 });
    for (let i = 0; i < 16; i += 1) { const x = 12 + (i * 17) % 40; const y = 82 - ((i * 7) % 15); p.paint(limb(x - 7, y + (i % 3) * 2, 0.8, x + 8, y - (i % 4) * 2, 0.6), INK.steel, { tone: 0.9 }).paint(limb(x - 9, y + (i % 3) * 2 + 0.4, 0.9, x - 6, y + (i % 3) * 2, 0.9), INK.leather, { tone: 0.5 }); }
    person(p, 16, 95, 0.95, INK.hide, { hat: INK.bamboo }); person(p, 62, 92, 1, INK.leaf, { left: [6, -12] });
    p.paint(limb(58, 84, 0.9, 46, 77, 0.7), INK.steel, { tone: 0.9 });
    p.paint(flat(74, 78, 18, 8), INK.stone, { tone: 0.2 }); fire(p, 83, 78, 0.6);
    person(p, 80, 96, 1.05, INK.leather, { hat: INK.cream, right: [7, -18] });
    return p;
  },
  // 나무를 베어 내자 나타난 흰 성
  overnightCastle() {
    const p = sky(INK.dawn, (y) => 1.7 + y / 28);
    sun(p, 18, 34, 5);
    p.paint(curve([[10, 70], [34, 44], [56, 34], [80, 38], [102, 56], [102, 80], [6, 80]], { round: 0.6 }), INK.leaf, { tone: -0.2, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 2 });
    p.paint(flat(42, 40, 46, 7), INK.snow, { tone: 0.6, detail: (x) => (Math.floor(x) % 9 < 1 ? -1.4 : 0) });
    keep(p, 66, 44, 0.62, 3);
    for (const [x, y] of [[36, 56], [50, 54], [64, 55], [80, 56]]) p.paint(ellipse(x, y, 2.4, 1.5), INK.bamboo, { tone: 0.7 });
    waves(p, INK.sea, 72, 0.2);
    field(p, 80, INK.sand, 0);
    p.paint(flat(0, 66, 30, 16), INK.stone, { tone: 0, detail: (x, y) => ((x + Math.floor(y / 5) * 4) % 10 < 1 || y % 5 < 1 ? -0.9 : 0) });
    for (const x of [8, 22]) person(p, x, 66, 0.75, INK.hojo, { hat: HAT, right: [7, -17] });
    person(p, 46, 95, 1.1, HERO, { right: [9, -9] }); person(p, 68, 95, 1.1, INK.snow, { skin: PALE });
    return p;
  },
  // 열린 오다와라의 문
  openedGate() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    p.paint(flat(0, 40, SIZE, 26), INK.stone, { tone: 0, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.9 : 0) });
    p.paint(flat(0, 30, SIZE, 11), INK.cream, { tone: 0.4, detail: (x) => (Math.floor(x) % 13 < 1 ? -1.2 : 0) });
    p.paint(flat(32, 34, 32, 34), INK.leather, { tone: -0.4 }).paint(flat(38, 42, 20, 26), INK.dawn, { tone: 1.2 });
    p.paint(shape([[30, 42], [38, 44], [38, 68], [30, 72]], { round: 0 }), INK.leather, { tone: 0.6 }).paint(shape([[66, 42], [58, 44], [58, 68], [66, 72]], { round: 0 }), INK.leather, { tone: 0.6 });
    roof(p, 48, 20, 18, 32, 14); keep(p, 82, 32, 0.4, 2);
    field(p, 68, INK.sand, 0.1);
    person(p, 48, 78, 0.9, INK.hojo, { skin: PALE });
    line(p, 6, 24, 82, 0.8, HERO, { hat: HAT, spear: true }); line(p, 76, 92, 82, 0.8, INK.tokugawa, { hat: HAT, spear: true });
    person(p, 36, 96, 1.15, HERO); person(p, 62, 96, 1.15, INK.tokugawa);
    return p;
  },
  // 주인이 돌아오지 않는 찻방
  emptyTeaRoom() {
    const p = room({ night: true });
    p.paint(flat(40, 18, 16, 28), INK.cream, { tone: -0.3 }).paint(limb(48, 22, 1.2, 47, 40, 1), INK.black, { tone: 0.8 });
    p.paint(limb(66, 54, 1.6, 66, 44, 1.4), INK.bamboo, { tone: 0.4 }).paint(limb(66, 45, 0.5, 70, 36, 0.5), INK.leaf, { tone: 0.6 }).paint(ellipse(71, 35, 2.6, 2.4), INK.snow, { tone: 0.6 });
    p.paint(flat(66, 70, 15, 8), INK.black, { tone: 0.2 }).paint(ellipse(73, 67, 6, 5), INK.iron, { tone: 0.5 });
    p.paint(flat(54, 82, 24, 9), INK.leaf, { tone: -0.7 });
    lamp(p, 12, 56);
    person(p, 30, 90, 1.35, HERO, { sit: true });
    cup(p, 48, 86);
    return p;
  },
  // 나고야 바닷가의 배들. 침략의 명
  nagoyaHarbor() {
    const p = sky(INK.iron, (y) => 0.9 + y / 32);
    for (const [x, y, r] of [[20, 8, 18], [60, 6, 20], [90, 12, 14]]) p.paint(ellipse(x, y, r, r * 0.5), INK.black, { tone: 0.8, edge: false });
    ridge(p, INK.night, 38, 8, 3, 0.6);
    waves(p, INK.sea, 38, -0.7);
    for (const [x, y, s] of [[12, 46, 0.22], [34, 44, 0.2], [58, 46, 0.22], [82, 45, 0.2], [22, 56, 0.32], [50, 57, 0.34], [78, 58, 0.34]]) ship(p, 'seki', HERO, x, y, s);
    field(p, 70, INK.stone, -0.8);
    line(p, 6, 34, 88, 0.75, INK.black, { hat: INK.iron, spear: true }); line(p, 68, 92, 88, 0.75, INK.black, { hat: INK.iron, spear: true });
    person(p, 50, 92, 1.4, HERO, { right: [9, -20] });
    p.paint(shape([[63, 63], [68, 53], [75, 55], [76, 63]], { round: 0.2 }), INK.bronze, { tone: 0.8 });
    standard(p, 32, 94, 50, 0.9);
    return p;
  },
  // 불타 버린 조선의 마을
  emptyVillage() {
    const p = sky(INK.iron, (y) => 0.8 + y / 40);
    ridge(p, INK.night, 46, 20, 12, 0.5);
    field(p, 48, INK.leather, -1);
    for (const [x, y, s] of [[18, 62, 0.8], [76, 60, 0.7]]) {
      for (const dx of [-12, -4, 5, 12]) p.paint(limb(x + dx * s, y, 1.2 * s, x + dx * s + 1, y - (14 + ((dx * dx) % 7)) * s, 1 * s), INK.black, { tone: 0.6 });
      p.paint(limb(x - 13 * s, y - 13 * s, 1 * s, x + 9 * s, y - 17 * s, 1 * s), INK.black, { tone: 0.5 }).paint(ellipse(x, y, 13 * s, 3 * s), INK.black, { tone: 0.2 });
    }
    fire(p, 82, 58, 0.4); for (const [x, y, r] of [[80, 38, 4], [84, 28, 5], [78, 18, 6], [70, 9, 7], [20, 40, 3], [16, 31, 4], [20, 20, 5]]) p.paint(ellipse(x, y, r, r * 0.8), INK.black, { tone: 0.9, edge: false });
    p.paint(limb(89, 92, 2.6, 87, 54, 1.4), INK.black, { tone: 0.5 }); for (const [a, b, c, d] of [[88, 66, 78, 52], [87, 60, 94, 46], [87, 55, 84, 42], [82, 58, 75, 58]]) p.paint(limb(a, b, 1.1, c, d, 0.5), INK.black, { tone: 0.6 });
    person(p, 40, 88, 1.05, INK.snow, { skin: INK.pale }); gown(p, 56, 90, 0.95, INK.cream, INK.hair); person(p, 48, 93, 0.6, INK.snow);
    p.paint(ellipse(20, 84, 4, 4), INK.leather, { tone: 0.3 }).paint(ellipse(20, 80.6, 2.6, 1), INK.black, { tone: 0.4 }); p.paint(ellipse(28, 88, 2.6, 1.5), INK.stone, { tone: 0.4 });
    return p;
  },
  // 후시미의 마지막 잠자리
  fushimiBed() {
    const p = room({ night: true, gold: true });
    p.paint(flat(0, 14, SIZE, 42), INK.black, { tone: -0.6 }); for (const x of [6, 28, 68]) p.paint(flat(x, 16, 20, 38), INK.bronze, { tone: -0.7, detail: (px, py) => (cloud(px, py, 8, 4) - 0.5) * 1.4 });
    p.paint(flat(50, 16, 16, 38), INK.night, { tone: 0.8 }).paint(ellipse(58, 25, 4, 4), INK.cream, { tone: 0.9 });
    lamp(p, 14, 58);
    p.paint(flat(20, 70, 58, 9), INK.snow, { tone: -0.3 });
    bed(p, 50, 75, 1.05, HERO, INK.skin, INK.silver);
    gown(p, 16, 95, 1.05, INK.stone, INK.hair);
    person(p, 70, 96, 0.7, INK.oda, { skin: PALE }); kneeler(p, 88, 95, 1, INK.night, { side: -1 });
    for (const [x, y] of [[60, 34], [55, 42], [63, 47], [40, 90], [56, 91]]) p.paint(ellipse(x, y, 1.4, 1), INK.dawn, { tone: 1.4 });
    return p;
  },
};
