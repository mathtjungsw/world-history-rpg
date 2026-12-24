import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, flakes, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { field, fire, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { grazing, rider } from './scenes-steppe.js';
import { gate, lamp, line, rain, table, willow } from './scenes-tang.js';
import { pagoda } from './scenes-wanggeon.js';
import { FULL, flat, roof } from './terrain.js';

// 김유신 편의 배경. 서라벌과 월성, 싸움터의 모습은 모두 게임용 각색이다.
// 세로 화면에서는 가운데 위쪽만 보이므로 주인공은 가로 24~72, 발끝 64 안에 세운다.

// 두 별 투구를 쓴 김유신. old면 흰 수염과 지팡이를 그린다.
export const yusin = (p, x, y, size, side = 1, { old = false, sword = false } = {}) => {
  p.paint(curve([[x - side * 2 * size, y - 16 * size], [x - side * 9 * size, y - 8 * size], [x - side * 10 * size, y], [x - side * 2 * size, y]]), INK.silla, { tone: -0.4 });
  person(p, x, y, size, old ? INK.silla : INK.steel, { hat: INK.bronze, tone: 0.5 });
  p.paint(shape([[x - 4.4 * size, y - 23 * size], [x, y - 30 * size], [x + 4.4 * size, y - 23 * size]], { round: 0.8 }), INK.bronze, { tone: 1 });
  for (const s of [-1, 1]) p.paint(limb(x + s * 4 * size, y - 23 * size, 1 * size, x + s * 6.4 * size, y - 29 * size, 0.9 * size), INK.snow, { tone: 0.8 });
  if (old) p.paint(curve([[x - 2 * size, y - 19 * size], [x + 2 * size, y - 19 * size], [x, y - 12 * size]]), INK.snow, { tone: 0.8 });
  if (sword) p.paint(limb(x + side * 5 * size, y - 12 * size, 0.9 * size, x + side * 12 * size, y - 33 * size, 0.7 * size), INK.steel, { tone: 1.4 });
};
// 금관을 쓴 신라의 임금
const crowned = (p, x, y, size, ink = INK.silla) => {
  person(p, x, y, size, ink, { hat: INK.hair, face: true });
  p.paint(limb(x - 4 * size, y - 24 * size, 1.1 * size, x + 4 * size, y - 24 * size, 1.1 * size), INK.bronze, { tone: 1 });
  for (const dx of [-3, 0, 3]) p.paint(limb(x + dx * size, y - 24 * size, 0.7 * size, x + dx * size, y - 32 * size, 0.7 * size), INK.bronze, { tone: 1.2 }).paint(limb(x + (dx - 1.3) * size, y - 28 * size, 0.5 * size, x + (dx + 1.3) * size, y - 28 * size, 0.5 * size), INK.bronze, { tone: 1 });
};
// 날개 관을 쓴 신라의 벼슬아치
export const official = (p, x, y, size, ink = INK.silla, options = {}) => {
  person(p, x, y, size, ink, options);
  p.paint(shape([[x - 3.6 * size, y - 23 * size], [x, y - 30 * size], [x + 3.6 * size, y - 23 * size]], { round: 0.6 }), options.cap ?? ink, { tone: 0.7 });
  for (const s of [-1, 1]) p.paint(limb(x + s * 3 * size, y - 25 * size, 1 * size, x + s * 7 * size, y - 30 * size, 0.8 * size), INK.bronze, { tone: 0.9 });
};
// 머리를 얹은 여인
const woman = (p, x, y, size, ink) => { person(p, x, y, size, ink, { face: true }); p.paint(ellipse(x, y - 26 * size, 3.4 * size, 2.4 * size), INK.hair, { tone: 0.6 }); };
export const kneeling = (p, x, y, size, ink, side = 1, hat = INK.black) => {
  p.paint(curve([[x - side * 9 * size, y], [x - side * 8 * size, y - 7 * size], [x - side * 2 * size, y - 12 * size], [x + side * 4 * size, y - 9 * size], [x + side * 9 * size, y - 1 * size], [x + side * 8 * size, y]]), ink, { tone: 0.4, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.6 : 0.1) });
  p.paint(ellipse(x + side * 6 * size, y - 11 * size, 3.4 * size, 3.6 * size), INK.skin, { tone: 0.4 }).paint(ellipse(x + side * 5.4 * size, y - 13.4 * size, 3.8 * size, 2.6 * size), hat, { tone: 0.5 });
};
// 단청을 칠한 신라의 방
const room = (night = false, cloth = INK.silla) => {
  const p = new Pixels();
  p.paint(FULL, INK.cream, { tone: night ? -2.2 : -0.9, detail: (x, y) => (night ? 1.7 - Math.hypot(x - 48, y - 40) / 24 : 0.4 - Math.abs(x - 48) / 90) });
  p.paint(flat(0, 0, SIZE, 6), INK.leaf, { tone: night ? -0.6 : 0.2 }).paint(flat(0, 6, SIZE, 3), INK.rome, { tone: night ? -0.8 : 0.2 });
  for (let x = 4; x < SIZE; x += 11) p.paint(ellipse(x, 3, 2.6, 2.2), INK.bronze, { tone: night ? -0.4 : 0.8, edge: false });
  for (const x of [6, 25, 71, 90]) p.paint(limb(x, 9, 2.4, x, 62, 2.4), INK.rome, { tone: night ? -0.8 : -0.1 });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 9], [48 + side * 7, 9], [48 + side * 13, 19], [48 + side * 20, 32]]), cloth, { tone: night ? -0.6 : 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0.1) });
  p.paint(flat(0, 60, SIZE, 36), INK.leather, { tone: night ? -0.9 : 0, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.8 : 0.1) });
  return p;
};
const throne = (p) => {
  p.paint(flat(38, 16, 20, 36), INK.bronze, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0) }).paint(flat(40, 19, 16, 30), INK.silla, { tone: -0.2 });
  p.paint(flat(31, 53, 34, 4, -0.3), INK.rome, { tone: 0.6 }).paint(flat(28, 57, 40, 4), INK.stone, { tone: 0.4 });
};
const snowField = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), INK.snow, { tone: 0, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 2) - 0.5) * 2 });
export const campTent = (p, x, y, size, ink = INK.silla) => p.paint(shape([[x, y - 20 * size], [x + 18 * size, y], [x - 18 * size, y]], { round: 0.3 }), ink, { tone: -0.1, detail: (px) => (Math.floor(px) % 6 < 1 ? -0.8 : 0.1) }).paint(shape([[x, y - 12 * size], [x + 5 * size, y], [x - 5 * size, y]], { round: 0.2 }), INK.black, { tone: 0.6 });
export const star = (p, x, y, r) => { p.paint(ellipse(x, y, r * 1.9, r * 1.9), INK.dawn, { tone: 1.2, edge: false }).paint(ellipse(x, y, r, r), INK.cream, { tone: 2, edge: false }); p.line(INK.snow, 4, x - r * 3, y, x + r * 3, y).line(INK.snow, 4, x, y - r * 3, x, y + r * 3); };
const ox = (p, x, y, size, coat = INK.leather) => { grazing(p, x, y, size, coat); p.paint(curve([[x + 14 * size, y - 8 * size], [x + 18 * size, y - 12 * size], [x + 16 * size, y - 6 * size]]), INK.cream, { tone: 0.6 }); };
// 쌀섬을 진 소
const loaded = (p, x, y, size) => { ox(p, x, y, size); for (const dx of [-4, 3]) p.paint(ellipse(x + dx * size, y - 13 * size, 4.6 * size, 3.2 * size), INK.bamboo, { tone: 0.6, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0.1) }); };
const castle = (p, y, height, from = 0, to = SIZE, tone = 0) => wall(p, y, height, INK.stone, { towers: [], tone, from, to });
const bird = (p, x, y, size) => p.paint(curve([[x - 12 * size, y - 5 * size], [x - 5 * size, y - 3 * size], [x, y + 1 * size], [x + 6 * size, y - 6 * size], [x + 13 * size, y - 9 * size], [x + 5 * size, y + 3 * size], [x - 2 * size, y + 4 * size]]), INK.snow, { tone: 0.7 }).paint(limb(x + 3 * size, y + 1 * size, 1.1 * size, x + 11 * size, y + 2 * size, 0.8 * size), INK.snow, { tone: 1 });

export const GIMYUSIN = {
  // 구름을 타고 내려오는 금빛 갑옷의 아이
  dreamCloud() {
    const p = starry();
    for (const [x, y, w] of [[48, 36, 22], [34, 40, 13], [62, 41, 14], [48, 44, 18]]) p.paint(ellipse(x, y, w, w * 0.36), INK.dawn, { tone: 1.8, edge: false });
    p.paint(ellipse(48, 24, 17, 17), INK.bronze, { tone: 0.4, edge: false, detail: (x, y) => 1.6 - Math.hypot(x - 48, y - 24) / 7 });
    person(p, 48, 39, 1, INK.bronze, { hat: INK.bronze, face: true, tone: 1 });
    star(p, 27, 14, 2.2); star(p, 69, 18, 2.2);
    p.paint(flat(0, 58, SIZE, 38), INK.night, { tone: 0.5 });
    roof(p, 48, 48, 26, 46, 14);
    p.paint(flat(22, 62, 52, 20), INK.cream, { tone: -1 }).paint(flat(42, 63, 12, 17), INK.dawn, { tone: 1.4 });
    return p;
  },
  // 등불 켠 천관의 집 앞
  cheongwanHouse() {
    const p = starry();
    p.paint(ellipse(32, 14, 6, 6), INK.cream, { tone: 1.8 });
    willow(p, 24, 60, 0.9);
    p.paint(flat(0, 58, SIZE, 38), INK.night, { tone: 0.6, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.6 });
    p.paint(flat(46, 36, 40, 24), INK.cream, { tone: -0.9 }).paint(flat(53, 41, 9, 18), INK.dawn, { tone: 1.4 });
    roof(p, 66, 22, 13, 27, 14);
    p.paint(ellipse(48, 40, 2.6, 3.4), INK.dawn, { tone: 2.6 });
    woman(p, 58, 64, 1, INK.dawn);
    grazing(p, 29, 66, 1.2, INK.cream);
    person(p, 45, 66, 1.05, INK.silla, { hat: INK.black });
    return p;
  },
  // 중악의 돌굴
  stoneCave() {
    const p = new Pixels();
    p.paint(FULL, INK.rock, { tone: -1.2, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 2 });
    p.paint(curve([[18, 72], [20, 34], [34, 14], [56, 10], [74, 24], [80, 72]]), INK.night, { tone: 1, detail: (x, y) => 1.8 - Math.hypot(x - 50, y - 30) / 18 });
    star(p, 44, 20, 1.6); star(p, 57, 25, 1.6);
    ridge(p, INK.far, 52, 12, 3, 0);
    p.paint(flat(0, 60, SIZE, 36), INK.rock, { tone: -0.6, detail: (x, y) => (cloud(x, y * 1.6, 9, 6) - 0.5) * 2 });
    kneeling(p, 37, 64, 1.15, INK.snow, 1);
    person(p, 61, 62, 1.15, INK.sand, { hat: INK.snow });
    p.paint(curve([[58.6, 41], [63.4, 41], [61, 51]]), INK.snow, { tone: 0.8 }).paint(limb(69, 34, 0.9, 69, 62, 0.9), INK.leather, { tone: 0.8 });
    return p;
  },
  // 밤 고개에 나타난 세 여신
  nightPass() {
    const p = starry();
    ridge(p, INK.night, 50, 26, 5, 0.9);
    woods(p, [[10, 62, 1], [24, 58, 0.8], [84, 62, 1], [74, 57, 0.8]]);
    field(p, 58, INK.night, 0.4);
    for (const [x, y, ink] of [[40, 48, INK.leaf], [51, 45, INK.rome], [62, 48, INK.water]]) { p.paint(ellipse(x, y - 13, 9, 17), INK.dawn, { tone: 0.6, edge: false, detail: (px, py) => 1.2 - Math.hypot(px - x, (py - y + 13) * 0.6) / 5 }); woman(p, x, y, 0.95, ink); }
    kneeling(p, 47, 65, 1, INK.silla, 1);
    person(p, 27, 66, 0.9, INK.stone, { hat: INK.black, tone: -0.4 });
    return p;
  },
  // 옷고름을 꿰매는 방
  ribbonRoom() {
    const p = room();
    p.paint(flat(37, 20, 22, 20), INK.water, { tone: 1.6 }).paint(flat(47, 20, 2, 20), INK.leather, { tone: 0 });
    p.paint(limb(40, 40, 1.4, 45, 27, 1), INK.leather, { tone: 0.3 });
    for (const [x, y] of [[44, 26], [40, 30], [48, 30], [52, 26]]) p.paint(ellipse(x, y, 2.6, 2), INK.dawn, { tone: 1.6, edge: false });
    official(p, 38, 62, 1.15, INK.silla, { face: true });
    kneeling(p, 56, 63, 1.1, INK.rome, -1, INK.hair);
    p.line(INK.rome, 4, 41, 48, 48, 51);
    p.paint(ellipse(66, 62, 4, 2.4), INK.leather, { tone: 0.8 });
    person(p, 80, 72, 1, INK.steel, { hat: INK.bronze });
    return p;
  },
  // 창고가 불타는 대야성
  burningStores() {
    const p = sky(INK.night, (y) => y / 22);
    p.paint(FULL, INK.dawn, { tone: -2.6, edge: false, detail: (x, y) => (y > 14 ? (y - 14) / 22 : 0) });
    ridge(p, INK.black, 44, 16, 7, 0.8);
    for (const x of [28, 66]) hall(p, x, 50, 0.5, -0.9);
    fire(p, 30, 44, 1.2); fire(p, 66, 44, 1.3); fire(p, 48, 40, 0.7);
    castle(p, 50, 14, 0, SIZE, -0.8);
    person(p, 48, 53, 1.1, INK.bamboo, { hat: INK.bamboo, spear: true });
    person(p, 36, 53, 0.9, INK.silla, { spear: true, tone: -0.1 });
    p.paint(flat(0, 64, SIZE, 32), INK.black, { tone: 0.8, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.6 });
    line(p, 10, 88, 80, 0.8, INK.baekje, { spear: true, tone: -0.4 });
    return p;
  },
  // 손가락을 깨문 맹세
  fingerOath() {
    const p = room(true);
    lamp(p, 29, 40); lamp(p, 67, 40);
    official(p, 39, 64, 1.25, INK.silla, { face: true });
    yusin(p, 58, 64, 1.25, 1);
    p.paint(limb(43, 47, 1.4, 48, 42, 1.2), INK.skin, { tone: 0.6 }).paint(limb(54, 47, 1.4, 49, 42, 1.2), INK.skin, { tone: 0.6 });
    p.paint(ellipse(48.5, 41, 1.6, 1.8), INK.rome, { tone: 1.4 }).dot(INK.rome, 3, 48, 46, 1, 2).dot(INK.rome, 3, 48, 51, 1, 1);
    table(p, 63, 9);
    p.paint(ellipse(48, 62, 4, 1.8), INK.bronze, { tone: 0.8 });
    return p;
  },
  // 고구려 객관의 술상
  goguryeoGuest() {
    const p = room(false, INK.goguryeo);
    p.paint(flat(36, 15, 24, 24), INK.snow, { tone: 0.1 });
    // 벽에 건 거북과 토끼 그림
    p.paint(curve([[39, 35], [42, 28], [48, 26], [54, 28], [57, 35]]), INK.leaf, { tone: 0.2, detail: (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? -0.9 : 0.4) }).paint(ellipse(59, 33, 2.6, 2), INK.leaf, { tone: 0.8 });
    p.paint(ellipse(47, 23, 4, 3.4), INK.snow, { tone: 1 }).paint(ellipse(51, 20, 2.6, 2.4), INK.snow, { tone: 1 });
    for (const x of [50, 53]) p.paint(limb(x, 18, 0.9, x - 1, 13, 0.8), INK.snow, { tone: 1 });
    official(p, 35, 65, 1.15, INK.silla, { face: true });
    person(p, 62, 65, 1.15, INK.water, { face: true });
    p.paint(shape([[58, 39], [62, 32], [66, 39]], { round: 0.5 }), INK.water, { tone: 0.6 });
    table(p, 58, 9);
    for (const x of [44, 52]) p.paint(ellipse(x, 57, 2.4, 1.6), INK.bronze, { tone: 0.9 });
    return p;
  },
  // 결사대 삼천
  deathOath() {
    const p = sky(INK.dawn, (y) => 1 + y / 26);
    sun(p, 66, 20, 6);
    ridge(p, INK.far, 46, 18, 4, 0.3);
    field(p, 48, INK.sand, -0.2);
    for (const x of [22, 74]) banner(p, INK.silla, x, 18, 32);
    for (const [y, size] of [[56, 0.55], [62, 0.65]]) line(p, 24, 74, y, size, INK.silla, { spear: true });
    p.paint(flat(38, 48, 20, 6), INK.stone, { tone: 0.5 });
    yusin(p, 48, 49, 1.15, 1, { sword: true });
    line(p, 8, 92, 82, 1, INK.steel, { spear: true });
    return p;
  },
  // 집 앞에서 마시는 우물물
  gateWell() {
    const p = sky(INK.water, (y) => 2 + y / 28);
    ridge(p, INK.far, 40, 14, 6, 0.7);
    field(p, 48, INK.sand, 0);
    p.paint(flat(56, 32, 40, 20), INK.cream, { tone: -0.3 }).paint(flat(64, 34, 10, 18), INK.leather, { tone: -0.3 });
    roof(p, 76, 20, 14, 27, 12);
    p.paint(flat(26, 55, 13, 8), INK.stone, { tone: 0.3 }).paint(ellipse(32.5, 55, 6.5, 2.2), INK.water, { tone: 0.4 });
    for (const [x, y, ink] of [[62, 56, INK.leaf], [70, 58, INK.dawn], [78, 58, INK.cream]]) woman(p, x, y, 0.85, ink);
    grazing(p, 52, 67, 1.1, INK.silver);
    yusin(p, 43, 66, 1.1, -1);
    p.paint(ellipse(50, 47, 2.6, 1.8), INK.bronze, { tone: 1 });
    line(p, 8, 30, 80, 0.85, INK.silla, { spear: true });
    banner(p, INK.silla, 14, 40, 36);
    return p;
  },
  // 별을 매단 연
  fallenStarNight() {
    const p = starry();
    ridge(p, INK.night, 50, 14, 8, 0.8);
    castle(p, 44, 16, 0, SIZE, -1);
    hall(p, 76, 44, 0.45, -1);
    p.paint(flat(0, 60, SIZE, 36), INK.night, { tone: 0.5, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.6 });
    p.line(INK.cream, 3, 38, 48, 58, 21);
    p.paint(shape([[58, 5], [70, 13], [62, 27], [50, 18]], { round: 0 }), INK.cream, { tone: 0.6 }).line(INK.leather, 2, 58, 5, 62, 27).line(INK.leather, 2, 70, 13, 50, 18);
    fire(p, 60, 24, 0.55);
    star(p, 60, 17, 2);
    yusin(p, 35, 64, 1.15, 1);
    person(p, 54, 64, 1, INK.steel, { hat: INK.silver });
    for (const x of [18, 82]) person(p, x, 78, 0.9, INK.silla, { spear: true, tone: -0.4 });
    return p;
  },
  // 적진으로 달려가는 세 사람
  threeHorses() {
    const p = sky(INK.far, (y) => 0.4 + y / 30);
    ridge(p, INK.far, 42, 16, 9, 0.4);
    field(p, 46, INK.sand, -0.4);
    line(p, 60, 94, 50, 0.6, INK.baekje, { spear: true });
    for (const x of [64, 80]) banner(p, INK.baekje, x, 20, 28);
    pine(p, 28, 50, 0.75);
    rider(p, 53, 58, 1.1, INK.black, INK.horse);
    rider(p, 35, 65, 0.95, INK.rome, INK.cream);
    person(p, 21, 70, 0.95, INK.leather, { hat: INK.cream, spear: true });
    p.paint(limb(47, 45, 0.8, 72, 38, 0.6), INK.leather, { tone: 0.8 }).paint(limb(70, 38.4, 1.4, 75, 37, 0.6), INK.steel, { tone: 1 });
    flakes(p, 24, 3);
    return p;
  },
  // 술상을 앞에 둔 장군과 수군거리는 사람들
  wineHall() {
    const p = room(false, INK.rome);
    p.paint(flat(34, 14, 28, 22), INK.leaf, { tone: 0.8 });
    pine(p, 46, 36, 0.45);
    yusin(p, 48, 60, 1.2, 1);
    table(p, 56, 16);
    for (const x of [37, 44, 58]) p.paint(ellipse(x, 54, 2.6, 2), INK.bronze, { tone: 0.8 });
    p.paint(ellipse(52, 52, 2.6, 3.6), INK.leather, { tone: 0.8 });
    woman(p, 30, 64, 0.95, INK.dawn);
    p.paint(curve([[62, 50], [72, 47], [74, 50], [64, 54]]), INK.leather, { tone: 0.8 });
    person(p, 67, 64, 1, INK.leaf);
    for (const x of [12, 84]) person(p, x, 84, 1, INK.sand, { hat: INK.cream });
    return p;
  },
  // 돌아온 두 사람의 뼈
  bonesReturn() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 30);
    ridge(p, INK.far, 42, 18, 6, 0.5);
    field(p, 48, INK.grass, -0.2);
    for (const x of [41, 55]) p.paint(flat(x - 6, 52, 12, 8, -0.3), INK.leather, { tone: 0.5 }).paint(flat(x - 7, 50, 14, 3), INK.leather, { tone: 0.9 }).paint(flat(x - 1.5, 50, 3, 10), INK.snow, { tone: 0.8 });
    yusin(p, 30, 62, 1.1, -1);
    kneeling(p, 65, 63, 1, INK.silla, -1);
    for (let i = 0; i < 4; i += 1) person(p, 64 + i * 8, 47, 0.65, INK.baekje, { hat: INK.black });
    line(p, 10, 92, 82, 0.9, INK.silla, { spear: true });
    for (const x of [20, 78]) p.paint(limb(x, 24, 1.2, x, 60, 1.2), INK.leather, { tone: 0.4 }).paint(curve([[x + 1, 26], [x + 7, 27], [x + 6, 42], [x + 8, 52], [x + 1, 50]]), INK.snow, { tone: 0.6 });
    return p;
  },
  // 당 태종 앞의 김춘추
  tangAudience() {
    const p = room(false, INK.tang);
    p.paint(flat(36, 14, 24, 34), INK.bronze, { tone: 0.3, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? -0.7 : 0.2) });
    p.paint(flat(32, 49, 32, 5, -0.3), INK.rome, { tone: 0.6 });
    person(p, 48, 50, 1.15, INK.yellow, { hat: INK.black, face: true });
    for (const s of [-1, 1]) p.paint(limb(48 + s * 4, 25, 1.1, 48 + s * 10, 26, 0.9), INK.black, { tone: 0.6 });
    official(p, 39, 66, 1.05, INK.silla);
    p.paint(limb(45, 53, 1.8, 53, 52, 1.8), INK.cream, { tone: 0.8 });
    for (const [x, ink] of [[27, INK.rome], [69, INK.leaf]]) person(p, x, 62, 0.95, ink, { hat: INK.black });
    for (const x of [14, 82]) person(p, x, 80, 1, INK.tang, { hat: INK.black });
    return p;
  },
  // 장막 위를 지나는 물새
  waterBirdCamp() {
    const p = sky(INK.far, (y) => 1 + y / 28);
    ridge(p, INK.far, 44, 18, 3, 0.5);
    castle(p, 36, 12, 60, SIZE, 0);
    field(p, 48, INK.grass, -0.2);
    campTent(p, 36, 56, 1);
    campTent(p, 14, 52, 0.7);
    bird(p, 50, 20, 1.5);
    yusin(p, 57, 64, 1.15, 1);
    person(p, 70, 64, 0.95, INK.bamboo, { hat: INK.bamboo });
    person(p, 26, 66, 0.9, INK.silla, { hat: INK.black, spear: true });
    person(p, 84, 62, 0.8, INK.stone, { hat: INK.black, tone: -0.7 });
    woods(p, [[90, 66, 0.8]]);
    return p;
  },
  // 월성의 옥좌
  sillaThrone() {
    const p = room();
    throne(p);
    crowned(p, 48, 54, 1.1);
    for (const [x, ink] of [[32, INK.leaf], [65, INK.steel]]) official(p, x, 65, 1, ink, { cap: ink });
    for (const [x, ink] of [[14, INK.water], [82, INK.leaf]]) official(p, x, 80, 0.95, ink);
    return p;
  },
  // 좌평의 집 뒷마당
  secretYard() {
    const p = starry();
    p.paint(ellipse(64, 14, 6, 6), INK.cream, { tone: 1.8 });
    p.paint(flat(0, 56, SIZE, 40), INK.night, { tone: 0.7, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.4 });
    p.paint(flat(44, 32, 44, 26), INK.cream, { tone: -1 }).paint(flat(52, 36, 14, 21), INK.dawn, { tone: 1.5 });
    roof(p, 66, 18, 16, 29, 14);
    person(p, 58, 60, 1.15, INK.baekje, { face: true, hat: INK.black });
    kneeling(p, 38, 65, 1.05, INK.sand, 1, INK.cream);
    willow(p, 22, 60, 0.9);
    p.paint(limb(30, 90, 1.2, 40, 74, 1.2), INK.leather, { tone: 0.6 });
    return p;
  },
  // 덕물도로 가는 배
  hundredShips() {
    const p = sky(INK.water, (y) => 2 + y / 26);
    for (const [x, y, w] of [[24, 14, 12], [70, 20, 14]]) p.paint(ellipse(x, y, w, w * 0.28), INK.snow, { tone: 0.7, edge: false });
    ridge(p, INK.leaf, 40, 10, 6, -0.6);
    waves(p, INK.water, 40, 0.2);
    for (const [x, y, size] of [[14, 47, 0.26], [30, 45, 0.24], [68, 46, 0.26], [84, 48, 0.28]]) ship(p, 'nuseon', INK.tang, x, y, size);
    ship(p, 'nuseon', INK.tang, 62, 60, 0.46, true);
    ship(p, 'nuseon', INK.silla, 35, 66, 0.5, true);
    for (const [x, y] of [[16, 82], [80, 84]]) ship(p, 'kwaeseon', INK.silla, x, y, 0.42);
    return p;
  },
  // 우물물을 움켜 마시는 관창
  wellOfGwanchang() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 24);
    ridge(p, INK.far, 44, 24, 8, 0.2);
    field(p, 48, INK.sand, -0.3);
    line(p, 62, 94, 50, 0.55, INK.baekje, { spear: true });
    for (const x of [66, 84]) banner(p, INK.baekje, x, 20, 28);
    p.paint(flat(42, 56, 16, 9), INK.stone, { tone: 0.3 }).paint(ellipse(50, 56, 8, 2.6), INK.water, { tone: 0.6 });
    person(p, 40, 64, 1.1, INK.snow, { hat: INK.hair, face: true });
    for (const [s, ink] of [[-1, INK.rome], [1, INK.leaf]]) p.paint(limb(40 + s * 3, 39, 1, 40 + s * 8, 31, 0.9), ink, { tone: 0.8 });
    p.paint(limb(43, 50, 1.3, 48, 45, 1.3), INK.skin, { tone: 0.6 }).paint(ellipse(48, 44, 2, 1.3), INK.water, { tone: 1.2 });
    grazing(p, 26, 66, 1, INK.cream);
    p.paint(limb(62, 66, 0.9, 65, 30, 0.8), INK.leather, { tone: 0.7 }).paint(ellipse(65, 28, 1.6, 3.6), INK.steel, { tone: 0.8 });
    return p;
  },
  // 군문에 짚은 도끼
  axeGate() {
    const p = sky(INK.night, (y) => 0.6 + y / 24);
    p.paint(flat(0, 54, SIZE, 42), INK.sand, { tone: -0.8, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.8 });
    for (const x of [22, 74]) p.paint(flat(x - 2, 14, 4, 42), INK.leather, { tone: 0.2 });
    p.paint(flat(16, 16, 64, 4), INK.leather, { tone: 0.6 }).paint(flat(38, 12, 20, 9), INK.tang, { tone: 0.2 });
    for (const x of [30, 66]) p.paint(limb(x, 40, 1, x, 58, 1), INK.leather).paint(ellipse(x, 38, 2.4, 4.4), INK.dawn, { tone: 2.4 });
    campTent(p, 48, 54, 0.9, INK.tang);
    person(p, 61, 60, 1, INK.tang, { hat: INK.bronze, face: true });
    person(p, 71, 61, 0.9, INK.tang, { hat: INK.steel });
    kneeling(p, 52, 65, 0.9, INK.silla, 1);
    yusin(p, 36, 65, 1.35, -1);
    p.paint(limb(44, 66, 1, 45, 34, 1), INK.leather, { tone: 0.8 }).paint(curve([[45, 35], [53, 30], [55, 37], [53, 44], [45, 41]]), INK.steel, { tone: 1 });
    // 칼집에서 저절로 튀어나온 보검
    p.paint(limb(29, 52, 0.9, 20, 34, 0.7), INK.steel, { tone: 1.4 }); star(p, 20, 33, 0.9);
    return p;
  },
  // 사비성의 잔치
  sabiFeast() {
    const p = sky(INK.dawn, (y) => 1 + y / 28);
    ridge(p, INK.leaf, 44, 18, 5, -0.8);
    pagoda(p, 72, 50, 0.7, 5);
    hall(p, 34, 52, 0.75, -0.1);
    paving(p, 52, INK.stone, 0);
    person(p, 40, 62, 1.1, INK.tang, { hat: INK.bronze, face: true });
    crowned(p, 53, 62, 1.1);
    yusin(p, 66, 64, 1.05, 1);
    table(p, 62, 16);
    for (const x of [38, 48, 58]) p.paint(ellipse(x, 60.6, 2.4, 1.6), INK.bronze, { tone: 0.9 });
    // 밟힌 다리를 돌아보는 개
    grazing(p, 27, 64, 0.8, INK.ginger);
    line(p, 10, 90, 86, 0.9, INK.tang, { spear: true, hat: INK.steel });
    return p;
  },
  // 북한산성에 떨어진 별
  starOverHan() {
    const p = starry();
    ridge(p, INK.night, 48, 34, 4, 1);
    castle(p, 38, 14, 18, 66, -0.7);
    hall(p, 40, 38, 0.4, -0.9);
    for (const x of [30, 48]) person(p, x, 40, 0.55, INK.silla, { spear: true });
    for (let i = 0; i < 9; i += 1) p.line(INK.dawn, 4 - Math.floor(i / 3), 40 + i * 3, 3 + i * 4.4, 43 + i * 3, 7 + i * 4.4, 2);
    star(p, 69, 45, 3.2);
    p.line(INK.snow, 4, 27, 0, 23, 9).line(INK.snow, 4, 23, 9, 28, 12).line(INK.snow, 4, 28, 12, 22, 24);
    p.paint(flat(0, 56, SIZE, 40), INK.night, { tone: 0.5, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.6 });
    for (const [x, y] of [[62, 62], [80, 58], [34, 62]]) campTent(p, x, y, 0.55, INK.goguryeo);
    for (const [x, y] of [[48, 65], [55, 66], [72, 67]]) person(p, x, y, 0.65, INK.goguryeo, { hat: INK.leather });
    rain(p, 5);
    return p;
  },
  // 노장의 손을 잡은 왕
  heldHand() {
    const p = room();
    throne(p);
    crowned(p, 41, 64, 1.2, INK.water);
    yusin(p, 58, 65, 1.2, 1, { old: true });
    p.paint(limb(45, 50, 1.6, 50, 51, 1.5), INK.skin, { tone: 0.8 }).paint(limb(54, 51, 1.6, 50, 51, 1.5), INK.skin, { tone: 0.4 });
    for (const [x, ink] of [[27, INK.leaf], [71, INK.silla]]) official(p, x, 62, 0.85, ink);
    return p;
  },
  // 눈길에서 어깨를 드러낸 노장과 쌀을 진 소들
  bareShoulder() {
    const p = sky(INK.far, (y) => 0.2 + y / 34);
    ridge(p, INK.far, 44, 32, 6, 0.6);
    snowField(p, 44);
    for (const [x, y, size] of [[12, 58, 0.8], [84, 56, 0.8]]) { pine(p, x, y, size); p.paint(ellipse(x + 2, y - 36 * size, 10 * size, 2.6 * size), INK.snow, { tone: 0.8 }); }
    for (const [x, y, size] of [[28, 54, 0.6], [44, 53, 0.6]]) loaded(p, x, y, size);
    grazing(p, 62, 65, 1.05, INK.silver);
    yusin(p, 52, 65, 1.2, -1, { old: true });
    p.paint(ellipse(56, 48, 3.4, 4.4), INK.skin, { tone: 0.6 }).paint(limb(57, 49, 1.6, 62, 43, 1.3), INK.skin, { tone: 0.6 });
    p.line(INK.leather, 3, 62, 43, 68, 33).line(INK.leather, 3, 68, 33, 74, 38);
    loaded(p, 32, 67, 0.95);
    for (const x of [14, 80]) person(p, x, 80, 0.95, INK.silla, { hat: INK.hide });
    flakes(p, 120, 9);
    return p;
  },
  // 난새와 송아지 그림
  calfDrawing() {
    const p = room(true);
    lamp(p, 28, 42);
    p.paint(flat(33, 13, 32, 24), INK.cream, { tone: 0.8 });
    for (const y of [12, 37]) p.paint(limb(31, y, 1.6, 67, y, 1.6), INK.leather, { tone: 0.6 });
    p.paint(curve([[36, 27], [40, 23], [44, 25], [48, 18], [50, 21], [47, 28], [41, 31], [37, 34]]), INK.water, { tone: 0.4 }).paint(ellipse(47, 18, 1.8, 1.8), INK.rome, { tone: 0.8 });
    grazing(p, 56, 33, 0.55, INK.leather);
    person(p, 40, 64, 1.1, INK.tang, { hat: INK.black, face: true });
    person(p, 58, 64, 1.15, INK.leather, { hat: INK.skin, face: true });
    p.paint(limb(62, 50, 1.4, 63, 37, 1.2), INK.skin, { tone: 0.6 });
    yusin(p, 26, 72, 1.05, -1, { old: true });
    return p;
  },
  // 눈 덮인 임존성
  imjonSnow() {
    const p = sky(INK.far, (y) => 0.6 + y / 34);
    p.paint(curve([[4, 62], [22, 34], [40, 20], [58, 21], [74, 34], [94, 62]]), INK.rock, { tone: 0, detail: (x, y) => (cloud(x * 1.2, y * 0.8, 9, 4) - 0.5) * 2 });
    castle(p, 16, 11, 30, 68, 0.2);
    banner(p, INK.baekje, 47, 0, 18);
    for (const x of [36, 60]) person(p, x, 18, 0.5, INK.baekje, { spear: true });
    snowField(p, 54);
    crowned(p, 42, 64, 1.1, INK.water);
    yusin(p, 58, 64, 1.1, 1, { old: true });
    for (const [x, y] of [[14, 74], [82, 74]]) campTent(p, x, y, 0.8);
    line(p, 24, 74, 84, 0.9, INK.yamato, { hat: INK.snow });
    flakes(p, 60, 4);
    return p;
  },
  // 떠나는 두 장군과 남은 노장
  threeTreasures() {
    const p = sky(INK.water, (y) => 1.8 + y / 28);
    ridge(p, INK.far, 40, 14, 8, 0.6);
    field(p, 50, INK.grass, 0);
    gate(p, 48, 52, 0.75);
    yusin(p, 48, 65, 1.15, -1, { old: true });
    p.paint(limb(55, 48, 0.9, 56, 66, 0.9), INK.leather, { tone: 0.8 });
    kneeling(p, 33, 65, 0.95, INK.steel, 1, INK.bronze);
    kneeling(p, 66, 65, 0.95, INK.tang, -1, INK.black);
    for (const x of [18, 78]) banner(p, INK.silla, x, 30, 34);
    grazing(p, 16, 86, 1, INK.horse); grazing(p, 74, 88, 1, INK.cream);
    return p;
  },
  // 비 내리는 석문의 들
  wonsulRain() {
    const p = sky(INK.far, (y) => -0.2 + y / 40);
    ridge(p, INK.far, 44, 20, 5, -0.2);
    field(p, 48, INK.grass, -1);
    line(p, 58, 94, 50, 0.6, INK.tang, { spear: true, hat: INK.steel });
    banner(p, INK.tang, 72, 20, 28);
    grazing(p, 50, 65, 1.15, INK.cream);
    person(p, 43, 65, 1.1, INK.stone, { hat: INK.hair, face: true });
    person(p, 64, 66, 1, INK.leather, { hat: INK.black });
    p.line(INK.leather, 3, 62, 52, 66, 60);
    for (const [x, y] of [[24, 62], [30, 80], [78, 76]]) p.paint(limb(x - 6, y, 1.2, x + 6, y - 6, 0.9), INK.leather, { tone: 0.2 }).paint(ellipse(x, y + 1, 5, 2), INK.silla, { tone: -0.6 });
    rain(p, 8); rain(p, 3);
    return p;
  },
  // 울며 떠나는 보이지 않는 군사들
  spiritSoldiers() {
    const p = starry();
    p.paint(flat(0, 56, SIZE, 40), INK.night, { tone: 0.6, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.4 });
    p.paint(flat(54, 30, 38, 28), INK.cream, { tone: -1.1 }).paint(flat(60, 35, 11, 22), INK.dawn, { tone: 1 });
    roof(p, 74, 16, 14, 27, 14);
    for (const [x, y, size] of [[26, 52, 0.75], [37, 50, 0.75], [48, 53, 0.8], [31, 63, 0.95], [44, 64, 0.95]]) p.paint(ellipse(x, y - 14 * size, 8 * size, 17 * size), INK.water, { tone: 0.2, edge: false, detail: (px, py) => 1.2 - Math.hypot(px - x, (py - y + 14 * size) * 0.6) / 4 }), person(p, x, y, size, INK.water, { hat: INK.steel, skin: INK.silver, spear: true, tone: 1 });
    yusin(p, 65, 62, 1.05, 1, { old: true });
    p.paint(ellipse(30, 12, 2, 2), INK.rome, { tone: 1.4 }).line(INK.rome, 3, 30, 12, 46, 5).line(INK.dawn, 4, 30, 13, 42, 9);
    return p;
  },
  // 병석을 찾은 왕
  lastVisit() {
    const p = room(true);
    p.paint(flat(37, 15, 22, 20), INK.night, { tone: 0.4 }).paint(flat(47, 15, 2, 20), INK.leather, { tone: -0.2 });
    for (const [x, y] of [[40, 19], [43, 23], [45, 28], [51, 27], [55, 24], [56, 29], [52, 31]]) p.dot(INK.cream, 4, x, y, 2, 2);
    lamp(p, 67, 38);
    p.paint(flat(34, 54, 36, 8, -0.3), INK.leather, { tone: 0.4 }).paint(curve([[42, 55], [48, 49], [60, 48], [69, 52], [69, 57], [42, 58]]), INK.silla, { tone: 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.1) });
    p.paint(flat(34, 51, 9, 4), INK.cream, { tone: 0.6 }).paint(ellipse(40, 49, 3.8, 3.8), INK.skin, { tone: 0.4 }).paint(curve([[41, 51], [46, 50], [48, 55], [43, 55]]), INK.snow, { tone: 0.8 }).paint(ellipse(38, 46.4, 4, 2.4), INK.snow, { tone: 0.6 });
    crowned(p, 54, 68, 1.15, INK.water);
    p.paint(limb(51, 54, 1.4, 47, 54, 1.3), INK.skin, { tone: 0.7 });
    kneeling(p, 28, 68, 0.95, INK.leaf, 1, INK.hair);
    // 벽에 걸린 보검
    p.paint(limb(28, 18, 1, 30, 40, 1), INK.steel, { tone: 1 }).paint(limb(25, 21, 0.9, 31, 20, 0.9), INK.bronze, { tone: 1 });
    return p;
  },
};
