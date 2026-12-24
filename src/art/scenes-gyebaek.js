import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, hut, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { campTent, kneeling, official, star, yusin } from './scenes-gimyusin.js';
import { hall, pine } from './scenes-goryeo.js';
import { field, fire, paving, person, sun, woods } from './scenes-hellas.js';
import { grazing } from './scenes-steppe.js';
import { lamp, line, table, willow } from './scenes-tang.js';
import { pagoda } from './scenes-wanggeon.js';
import { FULL, flat, roof } from './terrain.js';

// 계백 편의 배경. 사비성과 황산벌의 모습은 모두 게임용 각색이다. 다섯 층 돌탑만 부여에 남은 정림사 터의 탑을 떠올려 그렸다.
// 세로 화면에서는 가운데 위쪽만 보이므로 주인공은 가로 24~72, 발끝 64 안에 세운다.

// 은빛 날개 투구와 검은 갑옷의 계백
const general = (p, x, y, size, side = 1, { spear = true } = {}) => {
  p.paint(curve([[x - side * 2 * size, y - 16 * size], [x - side * 10 * size, y - 8 * size], [x - side * 11 * size, y], [x - side * 2 * size, y]]), INK.baekje, { tone: -0.2 });
  if (spear) p.paint(limb(x + side * 6 * size, y, 0.9 * size, x + side * 6 * size, y - 34 * size, 0.9 * size), INK.leather, { tone: 0.8 }).paint(ellipse(x + side * 6 * size, y - 36 * size, 1.8 * size, 4 * size), INK.steel, { tone: 0.9 });
  person(p, x, y, size, INK.black, { hat: INK.black, tone: 0.9, face: true });
  for (const s of [-1, 1]) p.paint(limb(x + s * 4 * size, y - 23 * size, 1.1 * size, x + s * 7 * size, y - 29 * size, 0.9 * size), INK.snow, { tone: 0.8 }).paint(ellipse(x + s * 1.8 * size, y - 12 * size, 1.5 * size, 1.5 * size), INK.steel, { tone: 1 });
};
// 금꽃 관을 쓴 의자왕
const monarch = (p, x, y, size) => {
  person(p, x, y, size, INK.baekje, { hat: INK.black, face: true });
  for (const s of [-1, 1]) p.paint(curve([[x + s * 2 * size, y - 24 * size], [x + s * 3 * size, y - 32 * size], [x + s * 6 * size, y - 30 * size], [x + s * 5 * size, y - 24 * size]]), INK.bronze, { tone: 1.1 });
};
// 백제의 방. 검은 기둥과 청록 휘장, 산과 구름 무늬 벽돌
const room = (night = false) => {
  const p = new Pixels();
  p.paint(FULL, INK.sand, { tone: night ? -2 : -0.6, detail: (x, y) => (night ? 1.7 - Math.hypot(x - 48, y - 40) / 24 : 0.4 - Math.abs(x - 48) / 90) });
  p.paint(flat(0, 0, SIZE, 6), INK.black, { tone: 0.8 }).paint(flat(0, 6, SIZE, 3), INK.baekje, { tone: night ? -0.6 : 0.3 });
  for (const x of [6, 25, 71, 90]) p.paint(limb(x, 9, 2.4, x, 62, 2.4), INK.leather, { tone: night ? -0.8 : -0.2 });
  for (const side of [-1, 1]) p.paint(curve([[48 + side * 21, 9], [48 + side * 7, 9], [48 + side * 13, 19], [48 + side * 20, 32]]), INK.baekje, { tone: night ? -0.6 : 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.9 : 0.1) });
  p.paint(flat(0, 60, SIZE, 36), INK.stone, { tone: night ? -1.2 : -0.2, detail: (x, y) => (Math.floor(y) % 8 === 0 || Math.floor(x + (Math.floor(y / 8) % 2) * 6) % 12 === 0 ? -0.9 : 0.1) });
  return p;
};
const throne = (p) => p.paint(flat(38, 18, 20, 34), INK.bronze, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0) }).paint(flat(40, 21, 16, 28), INK.black, { tone: 0.6 }).paint(flat(30, 53, 36, 4, -0.3), INK.leather, { tone: 0.6 }).paint(flat(27, 57, 42, 4), INK.stone, { tone: 0.6 });
// 나무 울타리를 두른 진영
const fence = (p, from, to, y, size) => { for (let x = from; x <= to; x += 4 * size) p.paint(limb(x, y, 1.1 * size, x, y - 11 * size, 0.9 * size), INK.leather, { tone: x % 3 ? 0.2 : 0.5 }); p.paint(limb(from, y - 6 * size, 0.8 * size, to, y - 6 * size, 0.8 * size), INK.leather, { tone: 0.7 }); };
const tiger = (p, x, y, size) => {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  const fur = (px, py) => (Math.floor(px / size + Math.sin(py * 0.7) * 1.4) % 5 < 1.6 ? -3 : 0.3);
  p.paint(curve([at(-20, -4), at(-30, -8), at(-31, -18), at(-27, -20), at(-26, -11), at(-18, -9)]), INK.dawn, { tone: 0.4, detail: fur });
  p.paint(ellipse(...at(0, -8), 21 * size, 9 * size), INK.dawn, { tone: 0.4, detail: fur }).paint(limb(...at(12, -3), 3 * size, ...at(25, -1), 2.6 * size), INK.dawn, { tone: 0.8 });
  p.paint(ellipse(...at(18, -15), 8.6 * size, 8 * size), INK.dawn, { tone: 0.8, detail: fur });
  for (const dx of [12, 24]) p.paint(ellipse(...at(dx, -22), 2.4 * size, 2.6 * size), INK.dawn, { tone: 0.6 });
  p.paint(ellipse(...at(20, -11.5), 4.4 * size, 3 * size), INK.snow, { tone: 0.6 });
  for (const dx of [15, 22]) p.dot(INK.black, 0, ...at(dx, -16).map(Math.round), 2, 1);
  p.dot(INK.black, 0, ...at(19, -13).map(Math.round), 2, 1);
};
const fallen = (p, x, y, ink) => p.paint(limb(x - 7, y, 1.1, x + 7, y - 7, 0.8), INK.leather, { tone: 0.2 }).paint(ellipse(x, y + 1, 5, 2), ink, { tone: -0.6 });

export const GYEBAEK = {
  // 달밤의 굴에서 아이를 품은 호랑이
  tigerCradle() {
    const p = starry();
    p.paint(ellipse(66, 14, 7, 7), INK.cream, { tone: 1.8 });
    ridge(p, INK.night, 52, 28, 7, 0.9);
    pine(p, 24, 56, 0.9);
    p.paint(flat(0, 56, SIZE, 40), INK.night, { tone: 0.6, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.6 });
    tiger(p, 50, 62, 1);
    p.paint(ellipse(43, 53, 9, 4.6), INK.cream, { tone: 0.6 }).paint(ellipse(51, 47, 5, 5), INK.skin, { tone: 0.8 }).paint(ellipse(50.6, 43, 4.6, 2.2), INK.hair, { tone: 0.8 }).dot(INK.black, 0, 49, 47, 1, 1).dot(INK.black, 0, 53, 47, 1, 1);
    return p;
  },
  // 왕위에 오른 의자왕
  uijaThrone() {
    const p = room();
    throne(p);
    monarch(p, 48, 55, 1.1);
    for (const [x, ink] of [[31, INK.water], [66, INK.leaf]]) official(p, x, 65, 1, ink, { cap: INK.black });
    general(p, 80, 78, 1, -1);
    official(p, 15, 78, 1, INK.rome, { cap: INK.black });
    return p;
  },
  // 옥에서 글을 쓰는 성충
  prisonLetter() {
    const p = room(true);
    lamp(p, 33, 42);
    kneeling(p, 47, 64, 1.25, INK.cream, 1, INK.silver);
    p.paint(flat(56, 60, 14, 4, -0.3), INK.snow, { tone: 0.8 }).dot(INK.black, 0, 59, 61, 1, 2).dot(INK.black, 0, 62, 61, 1, 2).dot(INK.black, 0, 65, 61, 1, 2);
    p.paint(flat(42, 14, 14, 10), INK.night, { tone: 0.8 });
    for (let x = 28; x < 80; x += 9) p.paint(limb(x, 6, 1.5, x, 72, 1.5), INK.leather, { tone: 0.4 });
    for (const y of [12, 70]) p.paint(limb(22, y, 1.6, 82, y, 1.6), INK.leather, { tone: 0.6 });
    general(p, 84, 84, 1.05, -1);
    return p;
  },
  // 땅에서 나온 거북과 무당
  turtleBack() {
    const p = sky(INK.rome, (y) => -0.6 + y / 34);
    p.paint(curve([[8, 14], [30, 6], [50, 13], [74, 5], [90, 12], [70, 19], [40, 18]]), INK.black, { tone: 0.6 });
    hall(p, 66, 48, 0.6, -0.4);
    paving(p, 50, INK.stone, -0.4);
    p.paint(ellipse(48, 60, 17, 5.4), INK.leather, { tone: -1 });
    for (const [dx, dy] of [[-10, 2], [10, 2], [-9, -4], [9, -4]]) p.paint(ellipse(48 + dx, 57 + dy, 3, 2), INK.leaf, { tone: -0.2 });
    p.paint(ellipse(48, 47, 3.4, 3.6), INK.leaf, { tone: 0.4 }).paint(ellipse(48, 56, 11, 7.4), INK.leaf, { tone: 0.2, detail: (x, y) => ((Math.floor(x / 4) + Math.floor(y / 3)) % 2 ? -0.9 : 0.5) });
    for (const x of [43, 47, 51]) p.dot(INK.bronze, 4, x, 53, 2, 1).dot(INK.bronze, 4, x, 56, 2, 1);
    person(p, 28, 65, 1.1, INK.rome, { hat: INK.hair, face: true });
    p.paint(limb(34, 52, 1, 38, 36, 1), INK.leather, { tone: 0.8 }).paint(ellipse(38, 33, 3.4, 4), INK.bronze, { tone: 1 });
    monarch(p, 69, 65, 1.1);
    for (const [x, y] of [[16, 20], [78, 25], [30, 27]]) p.line(INK.black, 1, x - 3, y - 2, x, y).line(INK.black, 1, x, y, x + 3, y - 2);
    return p;
  },
  // 둘로 갈린 대신들
  twoCounsels() {
    const p = room();
    throne(p);
    monarch(p, 48, 54, 1);
    person(p, 32, 65, 1.15, INK.steel, { hat: INK.steel, face: true });
    p.paint(limb(37, 53, 1.4, 44, 49, 1.2), INK.skin, { tone: 0.6 });
    official(p, 65, 65, 1.1, INK.baekje, { cap: INK.black, face: true });
    p.paint(limb(60, 53, 1.4, 54, 49, 1.2), INK.skin, { tone: 0.6 });
    for (const [x, ink] of [[13, INK.stone], [84, INK.water]]) official(p, x, 80, 1, ink, { cap: INK.black });
    return p;
  },
  // 귀양지의 초가
  exileAnswer() {
    const p = sky(INK.water, (y) => 1.6 + y / 28);
    ridge(p, INK.far, 42, 24, 8, 0.6);
    field(p, 50, INK.grass, -0.1);
    hut(p, 34, 53, 1.15);
    willow(p, 74, 56, 0.9);
    person(p, 44, 65, 1.15, INK.stone, { hat: INK.silver, face: true });
    p.paint(curve([[42, 45], [46, 45], [44, 53]]), INK.snow, { tone: 0.8 }).paint(limb(48, 52, 1.4, 58, 46, 1.2), INK.skin, { tone: 0.6 });
    kneeling(p, 65, 65, 1, INK.baekje, -1);
    grazing(p, 82, 74, 1, INK.horse);
    return p;
  },
  // 궁 앞에 모인 오천 명
  fiveThousand() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 28);
    pagoda(p, 24, 50, 0.8, 5);
    hall(p, 58, 48, 0.8, -0.2);
    paving(p, 50, INK.stone, -0.1);
    monarch(p, 58, 57, 1);
    general(p, 42, 64, 1.2, 1);
    for (const x of [73, 88]) banner(p, INK.baekje, x, 26, 34);
    for (const y of [74, 86]) line(p, 8, 92, y, 0.9, INK.baekje, { spear: true, hat: INK.iron });
    return p;
  },
  // 해 질 녘의 대문
  farewellGate() {
    const p = sky(INK.dawn, (y) => 0.2 + y / 30);
    sun(p, 24, 34, 7);
    ridge(p, INK.far, 44, 12, 6, 0);
    field(p, 50, INK.sand, -0.5);
    p.paint(flat(44, 36, 52, 18), INK.cream, { tone: -0.6 });
    roof(p, 72, 24, 18, 31, 12);
    p.paint(flat(58, 38, 14, 19), INK.black, { tone: 0.4 }).paint(flat(54, 38, 4, 19), INK.leather, { tone: 0.4 }).paint(flat(72, 38, 4, 19), INK.leather, { tone: 0.2 });
    willow(p, 86, 58, 0.7);
    general(p, 38, 65, 1.3, -1);
    // 문간에 남은 신발 두 켤레
    for (const x of [60, 66]) p.paint(ellipse(x, 59, 1.8, 1), INK.cream, { tone: 0.8 }).paint(ellipse(x + 2.6, 59.6, 1.8, 1), INK.cream, { tone: 0.4 });
    return p;
  },
  // 황산벌의 세 진영
  threeCamps() {
    const p = sky(INK.water, (y) => 1.2 + y / 26);
    ridge(p, INK.far, 40, 22, 9, 0.5);
    p.paint(curve([[-6, 58], [8, 36], [24, 26], [38, 40], [52, 58]]), INK.leaf, { tone: -0.6, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 2 }).paint(curve([[48, 58], [62, 38], [78, 28], [92, 38], [104, 58]]), INK.leaf, { tone: -0.8, detail: (x, y) => (cloud(x, y, 9, 6) - 0.5) * 2 });
    field(p, 52, INK.grass, -0.2);
    for (const [x, y] of [[24, 32], [78, 34]]) { fence(p, x - 9, x + 9, y, 0.7); banner(p, INK.baekje, x, y - 24, 22); }
    fence(p, 30, 68, 54, 1);
    banner(p, INK.baekje, 32, 24, 30);
    general(p, 49, 64, 1.25, 1);
    line(p, 12, 88, 82, 1, INK.iron, { spear: true, hat: INK.baekje });
    return p;
  },
  // 모닥불과 주먹밥
  sharedRice() {
    const p = starry();
    ridge(p, INK.night, 48, 16, 5, 0.8);
    p.paint(flat(0, 52, SIZE, 44), INK.night, { tone: 0.5, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.4 + Math.max(0, 1.6 - Math.hypot(x - 48, (y - 62) * 2) / 26) });
    for (const x of [18, 80]) campTent(p, x, 56, 0.7, INK.baekje);
    fire(p, 48, 64, 0.9);
    kneeling(p, 33, 65, 1.05, INK.iron, 1, INK.baekje);
    kneeling(p, 64, 65, 1.05, INK.leather, -1, INK.baekje);
    for (const x of [41, 56]) p.paint(ellipse(x, 58, 2.4, 2), INK.snow, { tone: 1 });
    general(p, 67, 55, 1.05, 1);
    person(p, 33, 51, 0.8, INK.steel, { hat: INK.leather });
    return p;
  },
  // 등불로 남은 사람을 세는 밤
  nightCount() {
    const p = starry();
    p.paint(ellipse(28, 14, 6, 6), INK.cream, { tone: 1.6 }).paint(ellipse(31, 13, 5.4, 5.6), INK.night, { tone: 0, edge: false });
    ridge(p, INK.night, 48, 24, 9, 0.8);
    p.paint(flat(0, 54, SIZE, 42), INK.night, { tone: 0.5, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.6 });
    fence(p, 4, 92, 54, 1);
    person(p, 40, 64, 1.15, INK.steel, { hat: INK.black, face: true });
    p.paint(limb(45, 52, 1.2, 50, 47, 1), INK.skin, { tone: 0.6 }).paint(ellipse(50, 51, 7, 7), INK.dawn, { tone: 0.8, edge: false }).paint(ellipse(50, 51, 2.8, 3.6), INK.dawn, { tone: 2.8 });
    general(p, 62, 64, 1.2, 1);
    for (const [x, y] of [[20, 74], [34, 80], [52, 78], [80, 74]]) kneeling(p, x, y, 0.85, INK.iron, 1, INK.baekje);
    return p;
  },
  // 말 앞에 선 두 아들
  fathersAndSons() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 26);
    ridge(p, INK.far, 44, 18, 4, 0.3);
    field(p, 50, INK.sand, -0.3);
    campTent(p, 48, 52, 0.9);
    for (const x of [16, 78]) banner(p, INK.silla, x, 22, 34);
    person(p, 29, 64, 1.15, INK.steel, { hat: INK.bronze, face: true });
    person(p, 41, 66, 0.95, INK.leaf, { hat: INK.hair, face: true });
    person(p, 55, 66, 0.95, INK.snow, { hat: INK.hair, face: true });
    person(p, 68, 64, 1.15, INK.iron, { hat: INK.iron, face: true });
    for (const x of [41, 55]) for (const s of [-1, 1]) p.paint(limb(x + s * 2.6, 45, 0.8, x + s * 6, 38, 0.8), s < 0 ? INK.rome : INK.leaf, { tone: 0.8 });
    grazing(p, 84, 72, 1, INK.cream);
    grazing(p, 14, 74, 1, INK.horse);
    return p;
  },
  // 투구를 벗은 소년
  helmetOff() {
    const p = sky(INK.far, (y) => 1 + y / 28);
    ridge(p, INK.far, 44, 20, 8, 0.4);
    field(p, 50, INK.sand, -0.2);
    fence(p, 4, 92, 50, 1);
    for (const x of [18, 78]) banner(p, INK.baekje, x, 18, 34);
    general(p, 59, 62, 1.3, 1);
    person(p, 40, 65, 1, INK.snow, { hat: INK.hair, face: true });
    p.paint(limb(37, 53, 1, 44, 54, 1), INK.leather, { tone: 0.8 });
    // 땅에 놓인 투구
    p.paint(ellipse(49, 65, 4, 3), INK.steel, { tone: 0.8 }).paint(limb(45, 66, 1, 53, 66, 1), INK.bronze, { tone: 1 }).paint(limb(49, 62, 0.8, 53, 57, 0.8), INK.rome, { tone: 0.8 });
    for (const x of [28, 73]) person(p, x, 66, 1, INK.iron, { hat: INK.baekje, spear: true });
    return p;
  },
  // 저녁 들판에 꽂힌 창
  strengthGone() {
    const p = sky(INK.rome, (y) => 0 + y / 26);
    sun(p, 50, 40, 11);
    ridge(p, INK.black, 48, 14, 5, 0.6);
    p.paint(flat(0, 50, SIZE, 46), INK.leather, { tone: -1.2, detail: (x, y) => (cloud(x, y * 1.4, 9, 3) - 0.5) * 2 });
    p.paint(limb(48, 66, 1.4, 48, 22, 1.3), INK.black, { tone: 1 }).paint(ellipse(48, 19, 2.6, 6), INK.steel, { tone: 1 });
    p.paint(shape([[49, 27], [66, 25], [63, 33], [70, 38], [61, 42], [49, 41]], { round: 0.2 }), INK.baekje, { tone: 0.2 });
    // 창 아래에 놓인 은날개 투구
    p.paint(ellipse(41, 63, 6, 4.6), INK.black, { tone: 1.2 }).paint(limb(35, 65, 1.2, 47, 65, 1.2), INK.steel, { tone: 0.9 });
    for (const s of [-1, 1]) p.paint(limb(41 + s * 5, 62, 1.4, 41 + s * 10, 55, 1.1), INK.snow, { tone: 0.8 });
    for (const [x, y, ink] of [[22, 62, INK.baekje], [72, 62, INK.silla], [18, 80, INK.silla], [54, 80, INK.baekje], [82, 78, INK.baekje]]) fallen(p, x, y, ink);
    yusin(p, 68, 57, 0.8, -1);
    return p;
  },
  // 불타는 사비성
  lateRegret() {
    const p = sky(INK.night, (y) => y / 24);
    p.paint(FULL, INK.dawn, { tone: -2.6, edge: false, detail: (x, y) => (y > 14 ? (y - 14) / 24 : 0) });
    ridge(p, INK.black, 44, 18, 7, 0.8);
    hall(p, 66, 46, 0.6, -0.8);
    pagoda(p, 32, 48, 0.75, 5);
    fire(p, 60, 42, 0.8); fire(p, 74, 44, 1);
    p.paint(flat(0, 48, SIZE, 14), INK.black, { tone: 0.8 });
    monarch(p, 48, 60, 1.25);
    kneeling(p, 30, 63, 0.9, INK.stone, 1);
    waves(p, INK.water, 64, -1);
    ship(p, 'nuseon', INK.tang, 26, 86, 0.4);
    ship(p, 'nuseon', INK.tang, 70, 88, 0.45);
    return p;
  },
  // 책을 편 두 선비
  twoReaders() {
    const p = new Pixels();
    p.paint(FULL, INK.cream, { tone: -0.6, detail: (x, y) => 0.7 - Math.hypot(x - 48, y - 40) / 50 });
    for (const x of [10, 84]) p.paint(limb(x, 0, 2.4, x, 62, 2.4), INK.leather, { tone: 0 });
    p.paint(flat(34, 12, 28, 26), INK.snow, { tone: 0.6 });
    for (let x = 34; x <= 62; x += 7) p.paint(limb(x, 12, 0.7, x, 38, 0.7), INK.leather, { tone: 0.4 });
    for (const y of [12, 21, 30, 38]) p.paint(limb(34, y, 0.7, 62, y, 0.7), INK.leather, { tone: 0.4 });
    p.paint(flat(16, 24, 12, 34), INK.leather, { tone: 0.2 });
    for (let y = 27; y < 56; y += 7) p.paint(flat(18, y, 8, 5), y % 2 ? INK.water : INK.baekje, { tone: 0.2 });
    p.paint(flat(0, 60, SIZE, 36), INK.bamboo, { tone: -0.2, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.8 : 0.1) });
    kneeling(p, 34, 66, 1.3, INK.water, 1, INK.black);
    kneeling(p, 64, 66, 1.3, INK.snow, -1, INK.black);
    p.paint(ellipse(57, 48.6, 9, 1.6), INK.black, { tone: 0.8 }).paint(flat(53.6, 41, 7, 7), INK.black, { tone: 0.9 });
    p.paint(shape([[34, 38], [35, 47], [44, 47], [45, 38]], { round: 0.1 }), INK.black, { tone: 0.8 });
    table(p, 63, 9);
    p.paint(shape([[42, 60], [48, 62], [54, 60], [54, 64], [48, 65.6], [42, 64]], { round: 0 }), INK.snow, { tone: 1 }).line(INK.stone, 1, 48, 61, 48, 65);
    return p;
  },
  // 산기슭의 둥근 무덤과 멀리서 우는 호랑이
  tombUnderSurak() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 28);
    ridge(p, INK.far, 40, 24, 6, 0.6);
    p.paint(curve([[52, 50], [64, 30], [76, 20], [90, 32], [104, 50]]), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x * 1.2, y * 0.8, 9, 4) - 0.5) * 2 });
    tiger(p, 70, 28, 0.5);
    field(p, 48, INK.grass, 0);
    p.paint(ellipse(46, 58, 17, 13), INK.grass, { tone: 0.6, clip: (x, y) => y < 61, detail: (x, y) => (cloud(x, y, 6, 3) - 0.5) * 1.4 });
    p.paint(flat(42, 58, 9, 8), INK.stone, { tone: 0.6 }).paint(flat(38, 65, 17, 3, -0.3), INK.stone, { tone: 0.9 });
    pine(p, 22, 60, 1);
    kneeling(p, 60, 68, 0.95, INK.cream, -1, INK.hair);
    star(p, 34, 12, 1);
    woods(p, [[8, 76, 0.8], [90, 80, 0.9]]);
    return p;
  },
};
