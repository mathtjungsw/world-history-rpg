import { INK } from './palette.js';
import { SIZE, curve, ellipse, limb, shape } from './pixels.js';
import { camp, glitter, ridge, ship, sky, starry, tent, waves } from './scene-parts.js';
import { column, court, field, fire, house, paving, person, sun, temple, wall, woods } from './scenes-hellas.js';
import { candle, crowd, guards, table } from './scenes-jeanne.js';
import { dame } from './scenes-napoleon.js';
import { dunes, tents } from './scenes-saladin.js';
import { rider } from './scenes-steppe.js';
import { flat } from './terrain.js';

// 스키피오 편의 배경. 새 카르타고와 키르타, 릴리바이움, 리테르눔의 모습은 모두 게임용 각색이다.

const young = (p, x, y, size, more = {}) => person(p, x, y, size, INK.rome, { hat: INK.leather, face: true, ...more });
const toga = (p, x, y, size, more = {}) => {
  person(p, x, y, size, INK.cream, { face: true, ...more });
  p.paint(limb(x + 3 * size, y - 16 * size, 0.9 * size, x - 4 * size, y - 3 * size, 0.9 * size), INK.rome, { tone: 0.4 });
};
const soldiers = (p, from, to, y, size, ink = INK.rome) => { for (let x = from; x <= to; x += 9 * size) person(p, x, y, size, ink, { hat: INK.bronze, spear: true }); };
const kneel = (p, x, y, size, ink, hat = INK.hair) => {
  p.paint(curve([[x - 7 * size, y], [x - 5 * size, y - 7 * size], [x + 1 * size, y - 12 * size], [x + 5 * size, y - 8 * size], [x + 8 * size, y]]), ink, { tone: 0.4 });
  p.paint(ellipse(x + 4 * size, y - 13 * size, 3.4 * size, 3.6 * size), INK.skin, { tone: 0.5 }).paint(ellipse(x + 3 * size, y - 15.4 * size, 3.8 * size, 2.6 * size), hat, { tone: 0.4 });
};
const fallen = (p, x, y, size, ink) => p.paint(ellipse(x, y, 9 * size, 2.8 * size), ink, { tone: 0.2 }).paint(ellipse(x + 9 * size, y - 1 * size, 2.8 * size, 2.6 * size), INK.skin, { tone: 0.2 });
const lamp = (p, x, y) => p.paint(limb(x, y, 1.2, x, y + 20, 1.4), INK.bronze, { tone: 0.4 }).paint(ellipse(x, y, 4, 1.9), INK.bronze, { tone: 0.8 }).paint(ellipse(x, y - 5, 2.3, 4.8), INK.dawn, { tone: 2.6 });
const jar = (p, x, y, size, ink = INK.terracotta) => p.paint(curve([[x - 2 * size, y - 13 * size], [x + 2 * size, y - 13 * size], [x + 5 * size, y - 7 * size], [x + 2 * size, y], [x - 2 * size, y], [x - 5 * size, y - 7 * size]]), ink, { tone: 0.5 }).paint(limb(x - 2.4 * size, y - 13.4 * size, 1 * size, x + 2.4 * size, y - 13.4 * size, 1 * size), ink, { tone: 1 });
const heap = (p, x, y, size, ink = INK.bronze) => { for (const [dx, dy] of [[-8, 0], [-3, 1], [3, 1], [8, 0], [-5, -3], [0, -3], [5, -3], [-2, -6], [2, -6]]) p.paint(ellipse(x + dx * size, y + dy * size, 3 * size, 2 * size), ink, { tone: 0.9 }); };
const fleet = (p, list, team = INK.rome) => { for (const [x, y, size, type] of list) ship(p, type ?? 'trireme', team, x, y, size); };
const bed = (p, x, y, half, quilt, hair) => {
  p.paint(flat(x - half, y, half * 2, 9, -0.2), INK.leather, { tone: 0.5 }).paint(curve([[x - half + 5, y], [x - half + 14, y - 9], [x + half * 0.3, y - 11], [x + half - 3, y - 4], [x + half - 1, y + 2], [x - half + 5, y + 2]]), quilt, { tone: 0.4 });
  p.paint(ellipse(x - half + 9, y - 7, 5.4, 5), INK.skin, { tone: 0.5 }).paint(curve([[x - half + 3, y - 6], [x - half + 4, y - 13], [x - half + 13, y - 13], [x - half + 15, y - 8], [x - half + 9, y - 9]]), hair, { tone: 0.4 });
};
// 붉은 벽과 기둥이 있는 로마 집의 안
const domus = (rug, { night = false, bright = 0 } = {}) => {
  const p = court(rug, { throne: false, pillar: INK.cream, floor: night ? INK.stone : INK.sand });
  if (bright) p.paint(flat(38, 14, 20, 26), INK.water, { tone: 2.4 }).paint(limb(48, 14, 0.9, 48, 40, 0.9), INK.leather, { tone: 0.4 });
  return p;
};
const smoke = (p, x, y, size) => { for (const [dx, dy, r] of [[0, 0, 6], [5, -9, 8], [1, -19, 9], [9, -28, 10]]) p.paint(ellipse(x + dx * size, y + dy * size, r * size, r * 0.8 * size), INK.iron, { tone: -0.6, edge: false }); };
const hills = (p, base, ink = INK.grass) => { ridge(p, INK.far, base - 8, 18, 5, 0.8); ridge(p, ink, base, 12, 3, 0); };
// 성벽 관
const mural = (p, x, y, size) => p.paint(shape([[x - 7 * size, y], [x - 8 * size, y - 8 * size], [x - 5 * size, y - 8 * size], [x - 4 * size, y - 5 * size], [x - 2 * size, y - 5 * size], [x - 2 * size, y - 9 * size], [x + 2 * size, y - 9 * size], [x + 2 * size, y - 5 * size], [x + 4 * size, y - 5 * size], [x + 5 * size, y - 8 * size], [x + 8 * size, y - 8 * size], [x + 7 * size, y]], { round: 0.1 }), INK.bronze, { tone: 1.2 });
const swordUp = (p, x, y, size) => p.paint(limb(x, y, 1 * size, x + 4 * size, y - 16 * size, 0.6 * size), INK.steel, { tone: 1 }).paint(limb(x - 2 * size, y - 1 * size, 0.8 * size, x + 2.6 * size, y + 0.4 * size, 0.8 * size), INK.bronze, { tone: 0.8 });
const mask = (p, x, y) => p.paint(flat(x - 8, y - 10, 16, 20), INK.leather, { tone: 0.2 }).paint(ellipse(x, y, 5.4, 7), INK.bamboo, { tone: 1 }).dot(INK.black, 0, x - 3, y - 2, 2, 1).dot(INK.black, 0, x + 1, y - 2, 2, 1).dot(INK.leather, 0, x - 2, y + 3, 4, 1);

export const SCIPIO = {
  // 어머니의 방에 드나들었다는 큰 뱀
  scipioNursery() {
    const p = domus(INK.rome, { night: true });
    bed(p, 40, 74, 24, INK.cream, INK.leather);
    p.paint(curve([[62, 92], [58, 86], [66, 82], [78, 84], [84, 78], [78, 73], [82, 68], [88, 72], [90, 80], [82, 90], [70, 88], [66, 92]]), INK.leaf, { tone: 0.6, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.2 : 0.2) }).paint(ellipse(80, 67, 4, 3, -20), INK.leaf, { tone: 1 }).dot(INK.bronze, 4, 78, 66, 1, 1);
    p.paint(curve([[24, 88], [26, 80], [36, 80], [38, 88]]), INK.leather, { tone: 0.8 }).paint(ellipse(31, 81, 3.4, 3), INK.pale, { tone: 0.8 });
    return p;
  },
  sickTent() {
    const p = tent(INK.rome);
    p.paint(flat(0, 62, SIZE, 34), INK.leather, { tone: -1, detail: (x, y) => (y % 6 < 1 ? -0.8 : 0) });
    bed(p, 40, 74, 25, INK.rome, INK.silver);
    young(p, 76, 90, 1.2);
    for (const [x, y] of [[62, 82], [58, 86], [66, 86]]) p.paint(ellipse(x, y, 3, 1.6, 20), INK.leaf, { tone: 1 });
    return p;
  },
  // 카누시움의 부유한 집 앞
  busaHouse() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 34);
    hills(p, 50);
    field(p, 56, INK.sand, 0);
    p.paint(flat(52, 32, 44, 34), INK.cream, { tone: 0.1 }).paint(shape([[47, 33], [56, 22], [92, 22], [100, 33]], { round: 0.1 }), INK.terracotta, { tone: 0.3, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.1) }).paint(flat(66, 44, 14, 22), INK.leather, { tone: -1 });
    for (const x of [58, 88]) column(p, x, 35, 30, 1);
    dame(p, 70, 80, 1.2, INK.rome, INK.leather);
    for (const [x, y] of [[84, 82], [92, 85]]) jar(p, x, y, 0.9);
    for (const [x, y] of [[56, 84], [61, 86], [58, 81]]) p.paint(ellipse(x, y, 4, 2.6), INK.sand, { tone: 1 });
    kneel(p, 16, 86, 1, INK.leather); young(p, 36, 90, 1.1); person(p, 26, 82, 0.9, INK.iron, { hat: INK.sand });
    return p;
  },
  swordOath() {
    const p = domus(INK.rome, { night: true });
    for (const [x, ink] of [[14, INK.cream], [28, INK.iron], [70, INK.iron], [84, INK.cream]]) person(p, x, 84, 1, ink, { hat: x % 3 ? INK.hair : INK.sand });
    young(p, 48, 92, 1.45);
    p.paint(limb(53, 70, 2, 58, 58, 1.8), INK.rome, { tone: 0.6 });
    swordUp(p, 58, 56, 1.6);
    lamp(p, 16, 46); lamp(p, 82, 46);
    return p;
  },
  // 희게 바랜 옷을 입고 선거에 나선 젊은이
  whiteToga() {
    const p = sky(INK.water, (y) => 2.6 + y / 40);
    temple(p, 26, 58, 0.7, INK.rome); temple(p, 74, 57, 0.6, INK.sea, -0.2);
    paving(p, 58, INK.sand, 0.1);
    p.paint(flat(34, 72, 30, 8), INK.stone, { tone: 0.5 });
    person(p, 48, 74, 1.3, INK.snow, { hat: INK.leather, face: true, tone: 0.8 });
    crowd(p, 92, 0.9);
    return p;
  },
  twoTents() {
    const p = camp(INK.rome);
    tents(p, [[20, 74, 0.8], [78, 74, 0.8]], INK.rome);
    person(p, 40, 88, 1.2, INK.rome, { hat: INK.iron, face: true }); person(p, 58, 88, 1.25, INK.rome, { hat: INK.silver, face: true });
    p.paint(limb(44, 74, 1.8, 54, 74, 1.8), INK.skin, { tone: 0.6 });
    return p;
  },
  // 조상의 밀랍 얼굴을 넣어 두는 장
  waxMasks() {
    const p = domus(INK.rome, { night: true });
    p.paint(flat(18, 18, 60, 42), INK.leather, { tone: -0.4 });
    for (const x of [28, 48, 68]) mask(p, x, 32);
    for (const x of [28, 48, 68]) p.paint(flat(x - 8, 48, 16, 8), INK.bronze, { tone: 0.2 });
    candle(p, 38, 62); candle(p, 58, 62);
    young(p, 48, 92, 1.3);
    return p;
  },
  marsField() {
    const p = sky(INK.water, (y) => 2.6 + y / 40);
    ridge(p, INK.far, 50, 14, 6, 0.7);
    temple(p, 76, 52, 0.5, INK.rome);
    field(p, 54, INK.grass, 0.1);
    p.paint(flat(32, 66, 32, 10), INK.stone, { tone: 0.5 });
    young(p, 48, 68, 1.35, { tone: 0.6 });
    for (const x of [18, 78]) toga(p, x, 78, 0.95, { hat: INK.silver });
    crowd(p, 93, 0.95);
    return p;
  },
  // 새벽의 카피톨리움
  templeDawn() {
    const p = sky(INK.dawn, (y) => 1 + y / 26);
    ridge(p, INK.night, 62, 10, 4, 1);
    p.paint(curve([[-4, 100], [-4, 74], [18, 64], [78, 64], [100, 76], [100, 100]]), INK.rock, { tone: -0.4 });
    temple(p, 48, 68, 1.05, INK.rome, -0.2);
    p.paint(flat(43, 45, 10, 17), INK.dawn, { tone: 1.6 });
    young(p, 48, 90, 1.05);
    return p;
  },
  lagoonFishers() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 26);
    sun(p, 74, 36, 6);
    ridge(p, INK.far, 50, 14, 8, 0.4);
    wall(p, 44, 10, INK.stone, { from: 0, to: 52, towers: [8, 28, 46], tone: 0 });
    waves(p, INK.water, 53, 0.1);
    glitter(p, 74, 54);
    p.paint(curve([[48, 70], [54, 75], [80, 75], [88, 69], [78, 72], [58, 72]]), INK.leather, { tone: 0.4 });
    person(p, 68, 73, 0.9, INK.tribe, { hat: INK.sand });
    p.paint(limb(72, 60, 0.7, 88, 50, 0.5), INK.leather, { tone: 0.8 }).line(INK.cream, 3, 88, 50, 90, 70, 1);
    p.paint(curve([[-4, 100], [-4, 80], [30, 78], [52, 90], [60, 100]]), INK.sand, { tone: 0.2 });
    young(p, 20, 92, 1.2); person(p, 36, 90, 1.1, INK.leather, { hat: INK.silver, face: true });
    return p;
  },
  wallCrowns() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    wall(p, 40, 28, INK.stone, { towers: [12, 84] });
    field(p, 66, INK.sand, 0.1);
    soldiers(p, 6, 92, 74, 0.75);
    young(p, 48, 88, 1.35);
    person(p, 22, 92, 1.25, INK.iron, { hat: INK.bronze, face: true }); person(p, 74, 92, 1.25, INK.sea, { hat: INK.hair, face: true });
    mural(p, 22, 60, 0.9); mural(p, 74, 60, 0.9);
    return p;
  },
  // 볼모의 아이들과 나이 든 여인
  hostageHall() {
    const p = domus(INK.carthage, { bright: 1 });
    young(p, 34, 90, 1.35);
    for (const [x, ink, s] of [[52, INK.tribe, 0.7], [61, INK.cream, 0.62], [70, INK.leaf, 0.74], [90, INK.sand, 0.66]]) person(p, x, 91, s, ink, { hat: x % 2 ? INK.leather : INK.hair, face: true });
    dame(p, 81, 88, 1.15, INK.tribe, INK.silver);
    p.paint(ellipse(48, 84, 2.6, 2.6), INK.bronze, { tone: 1 });
    return p;
  },
  goldGift() {
    const p = domus(INK.rome, { bright: 1 });
    young(p, 26, 90, 1.35);
    heap(p, 47, 90, 0.9); heap(p, 50, 85, 0.6);
    person(p, 68, 90, 1.25, INK.tribe, { hat: INK.leather, face: true }); dame(p, 82, 90, 1.2, INK.cream, INK.hair);
    return p;
  },
  drillYard() {
    const p = sky(INK.water, (y) => 2.7 + y / 40);
    wall(p, 44, 14, INK.stone, { towers: [14, 48, 82] });
    field(p, 58, INK.sand, 0.2);
    for (const x of [10, 24, 38, 52]) person(p, x, 72, 0.85, INK.rome, { hat: INK.bronze });
    for (const [x, y] of [[62, 90], [84, 88]]) { person(p, x, y, 1.2, INK.rome, { hat: INK.iron, face: true }); }
    p.paint(limb(67, 74, 1.1, 78, 66, 0.9), INK.leather, { tone: 0.8 }).paint(limb(79, 74, 1.1, 68, 64, 0.9), INK.leather, { tone: 0.8 });
    p.paint(flat(14, 86, 24, 4), INK.leather, { tone: 0.4 }).paint(flat(18, 80, 12, 6), INK.iron, { tone: 0.4 }); fire(p, 40, 90, 0.4);
    return p;
  },
  kingHail() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 34);
    hills(p, 54);
    field(p, 58, INK.grass, 0);
    for (const [x, y] of [[8, 74], [22, 71], [74, 71], [88, 74]]) person(p, x, y, 0.95, INK.tribe, { hat: x % 3 ? INK.hair : INK.leather, spear: true });
    young(p, 48, 80, 1.4);
    for (const [x, ink] of [[14, INK.cream], [30, INK.tribe], [64, INK.cream], [82, INK.tribe]]) kneel(p, x, 93, 1, ink);
    return p;
  },
  // 적의 장군과 한 의자에 앉은 저녁
  kingsTable() {
    const p = court(INK.numidia, { pillar: INK.sand, throne: false });
    person(p, 48, 68, 1.35, INK.numidia, { hat: INK.snow, skin: INK.tan, face: true });
    young(p, 26, 76, 1.25); person(p, 70, 76, 1.25, INK.carthage, { hat: INK.iron, skin: INK.tan, face: true });
    p.paint(flat(10, 72, 76, 6, -0.3), INK.leather, { tone: 0.8 }).paint(flat(14, 78, 4, 14), INK.leather).paint(flat(78, 78, 4, 14), INK.leather);
    for (const x of [22, 38, 58, 74]) p.paint(ellipse(x, 71, 5, 2.4), x % 4 ? INK.bronze : INK.terracotta, { tone: 0.9 });
    jar(p, 48, 73, 0.8, INK.bronze);
    return p;
  },
  funeralGames() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 34);
    wall(p, 42, 12, INK.stone, { towers: [10, 86] });
    field(p, 54, INK.sand, 0.2);
    crowd(p, 64, 0.7);
    p.paint(flat(38, 54, 20, 10), INK.leather, { tone: 0.2 }); fire(p, 48, 54, 0.6);
    person(p, 30, 88, 1.3, INK.tribe, { hat: INK.iron, skin: INK.tan, face: true }); person(p, 66, 88, 1.3, INK.cream, { hat: INK.hair, skin: INK.tan, face: true });
    swordUp(p, 38, 74, 1.1); p.paint(limb(58, 74, 1.1, 50, 60, 0.6), INK.steel, { tone: 1 });
    return p;
  },
  mutinyForum() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    wall(p, 40, 18, INK.stone, { towers: [10, 86] });
    paving(p, 58, INK.sand, 0);
    p.paint(flat(34, 58, 30, 12), INK.stone, { tone: 0.5 });
    person(p, 49, 60, 1.3, INK.rome, { hat: INK.leather, skin: INK.pale, face: true, tone: 0.6 });
    soldiers(p, 5, 30, 72, 0.8); soldiers(p, 70, 95, 72, 0.8);
    for (const x of [12, 25, 38, 51, 64, 77, 90]) person(p, x, 92, 0.95, x % 2 ? INK.leather : INK.iron, { hat: x % 3 ? INK.hair : INK.sand });
    return p;
  },
  nightMeeting() {
    const p = starry();
    p.paint(ellipse(22, 18, 6, 6), INK.cream, { tone: 1.4 });
    ridge(p, INK.night, 58, 14, 5, 1);
    field(p, 62, INK.grass, -1.4);
    rider(p, 84, 74, 1, INK.numidia, INK.hide);
    young(p, 36, 90, 1.4); person(p, 60, 90, 1.4, INK.numidia, { skin: INK.tan, face: true });
    p.paint(limb(41, 75, 2, 55, 75, 2), INK.skin, { tone: 0.7 });
    fire(p, 12, 88, 0.6);
    return p;
  },
  kneelingChief() {
    const p = tent(INK.rome);
    p.paint(flat(0, 62, SIZE, 34), INK.leather, { tone: -0.9, detail: (x, y) => (y % 6 < 1 ? -0.8 : 0) });
    young(p, 34, 84, 1.45);
    guards(p, [12, 86], 82, 1.05, INK.rome);
    kneel(p, 64, 91, 1.35, INK.tribe, INK.iron);
    for (const x of [50, 56]) p.paint(limb(x, 93, 0.8, x + 14, 95, 0.6), INK.steel, { tone: 0.6 });
    return p;
  },
  // 부잣집 말과 갑옷을 받는 빈손의 군사들
  sicilyHorses() {
    const p = sky(INK.water, (y) => 2.7 + y / 40);
    p.paint(curve([[42, 58], [60, 34], [68, 32], [100, 58]]), INK.far, { tone: 0.6 }); smoke(p, 64, 28, 0.35);
    field(p, 56, INK.grass, 0.2);
    rider(p, 22, 74, 1.1, INK.cream, INK.horse); rider(p, 50, 72, 1.1, INK.sea, INK.hide); rider(p, 78, 74, 1.1, INK.leaf, INK.ginger);
    for (const x of [18, 32, 64, 78]) person(p, x, 93, 1.05, INK.leather, { face: true });
    young(p, 48, 93, 1.2);
    return p;
  },
  // 보물이 사라진 프로세르피나의 신전
  locriTemple() {
    const p = sky(INK.dawn, (y) => 1 + y / 36);
    waves(p, INK.sea, 46, 0.4);
    field(p, 56, INK.rock, 0);
    temple(p, 58, 66, 1, INK.seleucid, -0.2);
    p.paint(shape([[74, 80], [88, 76], [90, 84], [76, 88]], { round: 0.1 }), INK.leather, { tone: 0.2 }).paint(shape([[74, 80], [70, 70], [84, 67], [88, 76]], { round: 0.1 }), INK.leather, { tone: 0.6 });
    for (const [x, s] of [[14, 1.1], [27, 1.15], [40, 1.1]]) person(p, x, 91, s, INK.black, { hat: INK.iron, face: true, tone: 1 });
    return p;
  },
  gymnasium() {
    const p = sky(INK.water, (y) => 2.8 + y / 40);
    p.paint(flat(4, 32, 88, 30), INK.cream, { tone: -0.8 }).paint(flat(0, 26, 96, 7), INK.terracotta, { tone: 0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.1) });
    for (let x = 8; x < 94; x += 13) column(p, x, 35, 26, 0.95);
    paving(p, 62, INK.sand, 0.2);
    for (const x of [16, 28]) person(p, x, 78, 0.9, INK.cream, { hat: INK.leather }); p.paint(limb(20, 68, 1.1, 25, 68, 1.1), INK.skin, { tone: 0.5 });
    person(p, 52, 90, 1.4, INK.sea, { hat: INK.leather, face: true, tone: 0.8 });
    p.paint(limb(58, 74, 1.8, 64, 80, 1.8), INK.cream, { tone: 1 });
    toga(p, 78, 88, 1.1, { hat: INK.silver }); toga(p, 90, 86, 1.05, { hat: INK.iron });
    return p;
  },
  sophonisbaFeast() {
    const p = court(INK.numidia, { pillar: INK.sand, throne: true });
    person(p, 38, 84, 1.35, INK.numidia, { hat: INK.snow, skin: INK.tan, face: true }); dame(p, 58, 85, 1.35, INK.carthage, INK.hair);
    p.paint(limb(43, 69, 1.8, 53, 70, 1.8), INK.skin, { tone: 0.5 });
    person(p, 84, 90, 1.2, INK.carthage, { hat: INK.iron, skin: INK.tan, face: true });
    for (const [x, y] of [[10, 92], [20, 94]]) jar(p, x, y, 0.8, INK.bronze);
    return p;
  },
  // 배들이 떠나는 새벽, 바다에 비는 기도
  lilybaeum() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 26);
    sun(p, 48, 34, 7);
    waves(p, INK.sea, 46, 0.4);
    glitter(p, 48, 48);
    fleet(p, [[14, 52, 0.26], [32, 50, 0.24], [68, 50, 0.24], [86, 53, 0.28], [22, 66, 0.44, 'quinquereme'], [78, 66, 0.44, 'quinquereme']]);
    p.paint(shape([[10, 96], [20, 78], [76, 78], [88, 96]], { round: 0.1 }), INK.leather, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.8 : 0.1) });
    young(p, 48, 90, 1.4);
    for (const dx of [-8, 8]) p.paint(limb(48 + dx * 0.6, 76, 1.8, 48 + dx, 66, 1.5), INK.rome, { tone: 0.6 });
    return p;
  },
  servantSpies() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    dunes(p, 54, 0.1);
    for (const [x, y, s] of [[14, 62, 1], [34, 60, 0.9], [58, 60, 0.9], [80, 62, 1]]) p.paint(curve([[x - 13 * s, y], [x - 10 * s, y - 10 * s], [x, y - 17 * s], [x + 10 * s, y - 10 * s], [x + 13 * s, y]]), INK.bamboo, { tone: -0.1, detail: (px, py) => (Math.floor(px + py * 0.5) % 3 === 0 ? -0.9 : 0.1) }).paint(ellipse(x, y - 4 * s, 3 * s, 5 * s), INK.leather, { tone: -1.2 });
    person(p, 28, 90, 1.25, INK.leather, { hat: INK.sand, face: true }); jar(p, 38, 92, 0.9);
    person(p, 52, 90, 1.25, INK.leather, { hat: INK.iron, face: true }); jar(p, 62, 92, 0.9);
    guards(p, [80, 91], 86, 1.05, INK.numidia);
    return p;
  },
  // 키르타의 왕궁에 남은 잔
  cirtaPalace() {
    const p = court(INK.numidia, { pillar: INK.sand, throne: false });
    p.paint(flat(36, 14, 24, 28), INK.night, { tone: 0.6 }).paint(ellipse(48, 24, 4, 4), INK.cream, { tone: 1.2 });
    dame(p, 34, 88, 1.45, INK.carthage, INK.hair);
    table(p, 64, 74, 15);
    p.paint(shape([[58, 62], [70, 62], [67, 70], [61, 70]], { round: 0.4 }), INK.bronze, { tone: 1.1 }).paint(limb(64, 70, 1.2, 64, 73, 1.2), INK.bronze, { tone: 0.8 });
    return p;
  },
  italyShore() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 30);
    ridge(p, INK.far, 48, 20, 5, 0.3);
    waves(p, INK.sea, 48, 0.2);
    fleet(p, [[70, 62, 0.5], [30, 56, 0.3], [90, 54, 0.26]], INK.carthage);
    p.paint(curve([[-4, 100], [-4, 74], [30, 76], [62, 86], [100, 84], [100, 100]]), INK.sand, { tone: 0 });
    person(p, 34, 92, 1.45, INK.carthage, { hat: INK.bronze, skin: INK.tan });
    soldiers(p, 66, 94, 93, 0.9, INK.carthage);
    return p;
  },
  // 진영을 구경하는 첩자 셋
  spyTour() {
    const p = camp(INK.rome);
    tents(p, [[14, 70, 0.7], [34, 68, 0.6], [82, 70, 0.7]], INK.cream);
    soldiers(p, 52, 72, 70, 0.7);
    for (const x of [44, 57, 70]) person(p, x, 91, 1.15, INK.leather, { hat: x === 57 ? INK.sand : INK.hair, skin: INK.tan, face: true });
    person(p, 24, 91, 1.3, INK.rome, { hat: INK.bronze, face: true }); p.paint(limb(29, 76, 1.8, 38, 70, 1.6), INK.rome, { tone: 0.6 });
    return p;
  },
  // 자마의 들판에 마주 선 두 사람
  twoGenerals() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 34);
    ridge(p, INK.far, 52, 12, 6, 0.6);
    field(p, 54, INK.sand, 0.1);
    for (let x = 2; x < 34; x += 6) person(p, x, 60, 0.42, INK.rome, { hat: INK.bronze, spear: true });
    for (let x = 64; x < 96; x += 6) person(p, x, 60, 0.42, INK.carthage, { hat: INK.bronze, spear: true });
    young(p, 32, 88, 1.55); person(p, 64, 88, 1.55, INK.carthage, { hat: INK.iron, skin: INK.tan, face: true });
    p.paint(limb(58, 72, 2, 50, 73, 1.8), INK.carthage, { tone: 0.6 }).paint(ellipse(49, 73, 2.2, 2.2), INK.tan, { tone: 0.8 });
    p.line(INK.carthage, 0, 61, 63, 66, 61, 2);
    return p;
  },
  fleetAshes() {
    const p = sky(INK.dawn, (y) => 0.4 + y / 22);
    waves(p, INK.sea, 48, -0.2);
    for (const [x, y, s] of [[14, 56, 0.36], [36, 54, 0.32], [60, 54, 0.32], [84, 57, 0.38], [48, 68, 0.52]]) { ship(p, 'quinquereme', INK.carthage, x, y, s); fire(p, x, y - 6 * s, s * 1.5); }
    glitter(p, 48, 72);
    p.paint(curve([[-4, 100], [-4, 86], [40, 82], [100, 88], [100, 100]]), INK.rock, { tone: -0.8 });
    for (const [x, ink] of [[18, INK.carthage], [28, INK.leather], [72, INK.leather], [82, INK.carthage]]) person(p, x, 94, 1, ink, { skin: INK.tan });
    return p;
  },
  ephesusWalk() {
    const p = sky(INK.water, (y) => 2.8 + y / 40);
    waves(p, INK.sea, 44, 0.6); temple(p, 66, 56, 0.85, INK.seleucid);
    paving(p, 56, INK.cream, -0.4);
    for (const x of [8, 26]) column(p, x, 30, 34, 1.1);
    toga(p, 40, 90, 1.4, { hat: INK.leather }); person(p, 62, 90, 1.4, INK.carthage, { hat: INK.iron, skin: INK.tan, face: true });
    p.line(INK.black, 0, 60, 60, 66, 63, 2);
    return p;
  },
  brothersMap() {
    const p = tent(INK.rome);
    p.paint(flat(26, 60, 44, 7, -0.3), INK.cream, { tone: 0.8 }).line(INK.sea, 2, 32, 62, 46, 65, 2).line(INK.leaf, 2, 48, 62, 64, 64, 2).paint(ellipse(56, 63, 1.8, 1.4), INK.rome, { tone: 1 });
    toga(p, 28, 92, 1.4, { hat: INK.iron }); person(p, 66, 92, 1.4, INK.rome, { hat: INK.leather, face: true });
    return p;
  },
  sonReturned() {
    const p = domus(INK.seleucid, { bright: 1 });
    bed(p, 36, 78, 25, INK.cream, INK.iron);
    person(p, 72, 90, 1.25, INK.sea, { hat: INK.leather, skin: INK.pale, face: true }); p.paint(limb(66, 76, 1.8, 52, 70, 1.6), INK.sea, { tone: 0.7 });
    guards(p, [90], 86, 1.05, INK.seleucid);
    return p;
  },
  sardisPeace() {
    const p = court(INK.rome, { pillar: INK.cream, throne: true });
    toga(p, 48, 80, 1.25, { hat: INK.leather }); toga(p, 28, 86, 1.25, { hat: INK.iron });
    person(p, 72, 90, 1.25, INK.seleucid, { hat: INK.silver, face: true }); person(p, 86, 90, 1.15, INK.seleucid, { hat: INK.hair, face: true });
    p.paint(limb(60, 76, 1.8, 66, 78, 1.8), INK.cream, { tone: 1 });
    return p;
  },
  // 재판 날 광장을 떠나 신전으로 오르는 사람들
  zamaDay() {
    const p = sky(INK.water, (y) => 2.8 + y / 40);
    p.paint(curve([[20, 100], [24, 60], [44, 46], [84, 46], [100, 56], [100, 100]]), INK.rock, { tone: 0.2 });
    temple(p, 66, 48, 0.75, INK.rome);
    p.paint(shape([[56, 50], [70, 50], [62, 100], [14, 100]], { round: 0 }), INK.sand, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.8 : 0.1) });
    for (const [x, y, s] of [[60, 60, 0.5], [54, 66, 0.6], [62, 70, 0.66], [48, 76, 0.75], [60, 82, 0.85], [32, 88, 0.95], [54, 94, 1]]) toga(p, x, y, s, { hat: x % 3 ? INK.leather : INK.silver });
    toga(p, 44, 88, 1.3, { hat: INK.silver });
    p.paint(flat(2, 70, 14, 24), INK.stone, { tone: 0.2 });
    return p;
  },
  tornBooks() {
    const p = domus(INK.rome, {});
    toga(p, 48, 90, 1.5, { hat: INK.silver });
    p.paint(shape([[32, 62], [40, 60], [42, 72], [34, 74]], { round: 0.1 }), INK.cream, { tone: 1 }).paint(shape([[56, 60], [64, 62], [61, 74], [54, 71]], { round: 0.1 }), INK.cream, { tone: 0.8 });
    for (const [x, y] of [[30, 88], [38, 93], [62, 93], [70, 87], [24, 94]]) p.paint(shape([[x, y], [x + 5, y - 2], [x + 6, y + 2], [x + 1, y + 3]], { round: 0.1 }), INK.cream, { tone: 0.9 });
    for (const [x, y] of [[12, 86], [84, 86]]) toga(p, x, y, 1.1, { hat: INK.iron });
    return p;
  },
  // 바닷가의 작은 집과 올리브나무
  liternum() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    sun(p, 24, 36, 7);
    waves(p, INK.sea, 46, 0.6);
    glitter(p, 24, 48);
    p.paint(curve([[-4, 100], [-4, 74], [30, 70], [60, 58], [100, 54], [100, 100]]), INK.grass, { tone: 0.1 });
    house(p, 76, 68, 1.7); p.paint(flat(56, 52, 9, 20), INK.stone, { tone: 0.2 }).paint(flat(55, 49, 11, 4), INK.stone, { tone: 0.5 });
    woods(p, [[92, 86, 1], [10, 86, 0.8]]);
    person(p, 40, 92, 1.4, INK.cream, { hat: INK.silver }); p.paint(limb(47, 90, 0.9, 49, 62, 0.9), INK.leather, { tone: 0.8 });
    return p;
  },
};
