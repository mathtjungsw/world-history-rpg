import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, ridge, sky, starry, tent, waves } from './scene-parts.js';
import { kneeling, official } from './scenes-gimyusin.js';
import { hall, pine } from './scenes-goryeo.js';
import { cart, feather, room, stoneWall } from './scenes-gwanggaeto.js';
import { field, paving, person, sun } from './scenes-hellas.js';
import { grazing, rider } from './scenes-steppe.js';
import { lamp, line, table } from './scenes-tang.js';
import { pagoda } from './scenes-wanggeon.js';
import { FULL, flat } from './terrain.js';

// 을지문덕 편의 배경. 모습은 모두 게임용 각색이다.
// 세로 화면에서는 가운데 위쪽만 보이므로 주인공은 가로 24~72, 발끝 64 안에 세운다.

// 두 깃을 꽂은 자줏빛 관과 검푸른 옷의 문덕
const minister = (p, x, y, size, { face = true } = {}) => {
  person(p, x, y, size, INK.night, { face, tone: 0.9 });
  p.paint(limb(x, y - 17 * size, 1.1 * size, x + 1 * size, y - 2 * size, 1.1 * size), INK.rome, { tone: 0.6 });
  p.paint(shape([[x - 4.4 * size, y - 23 * size], [x - 2 * size, y - 30 * size], [x + 2 * size, y - 30 * size], [x + 4.4 * size, y - 23 * size]], { round: 0.4 }), INK.macedon, { tone: 0.8 });
  for (const s of [-1, 1]) p.paint(limb(x + s * 2.4 * size, y - 27 * size, 1 * size, x + s * 7 * size, y - 35 * size, 1.1 * size), INK.snow, { tone: 0.8 });
};
// 구슬 드리운 관을 쓴 양제
const emperor = (p, x, y, size) => {
  person(p, x, y, size, INK.black, { hat: INK.black, face: true, tone: 0.9 });
  p.paint(limb(x, y - 17 * size, 1.4 * size, x, y - 2 * size, 1.4 * size), INK.bronze, { tone: 0.8 }).paint(flat(x - 7 * size, y - 29 * size, 14 * size, 2.4 * size), INK.black, { tone: 1.2 });
  for (const dx of [-6, -4, 4, 6]) p.line(INK.rome, 4, x + dx * size, y - 26 * size, x + dx * size, y - 21 * size);
};
const helmeted = (p, x, y, size, ink = INK.sui, options = {}) => { person(p, x, y, size, ink, { hat: INK.steel, face: true, ...options }); p.paint(limb(x, y - 25 * size, 0.8 * size, x, y - 30 * size, 0.8 * size), INK.rome, { tone: 0.8 }); };
const nightField = (p, top) => p.paint(flat(0, top, SIZE, SIZE - top), INK.night, { tone: 0.5, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.5 });
const tentRoom = () => {
  const p = new Pixels();
  p.paint(FULL, INK.sui, { tone: -0.8, detail: (x, y) => (Math.floor((x - 48) / (4 + y / 12)) % 2 ? -0.5 : 0.3) + 0.5 - Math.abs(x - 48) / 60 });
  for (const x of [8, 88]) p.paint(limb(x, 0, 2.2, x, 62, 2.2), INK.leather, { tone: 0.4 });
  p.paint(curve([[-4, -4], [100, -4], [84, 12], [48, 18], [12, 12]]), INK.bronze, { tone: 0.2, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0.1) });
  p.paint(flat(0, 60, SIZE, 36), INK.hide, { tone: -0.4, detail: (x, y) => (cloud(x, y, 7, 5) - 0.5) * 1.4 });
  return p;
};
const pot = (p, x, y, size) => p.paint(ellipse(x, y - 5 * size, 7 * size, 5 * size), INK.black, { tone: 1 }).paint(ellipse(x, y - 9 * size, 6.4 * size, 1.6 * size), INK.black, { tone: 0.1 });
const river = (p, from, slope, wide, tone = 0) => p.paint(shape([[from, 44], [from + wide * 0.5, 44], [from + slope + wide, 96], [from + slope - wide * 0.2, 96]], { round: 0 }), INK.water, { tone, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.4) * 1.6) % 6 === 0 ? 1.1 : (cloud(x, y * 2, 9, 3) - 0.5) * 1.2) });

export const EULJI = {
  // 돌굴에서 책을 읽는 아이
  readingCave() {
    const p = sky(INK.water, (y) => 1.4 + y / 28);
    p.paint(FULL, INK.rock, { tone: -1, clip: (x, y) => Math.hypot((x - 58) / 34, (y - 40) / 36) > 1, detail: (x, y) => (cloud(x * 1.1, y, 10, 4) - 0.5) * 2 });
    ridge(p, INK.far, 48, 14, 6, 0.6);
    p.paint(FULL, INK.rock, { tone: -1, clip: (x, y) => Math.hypot((x - 58) / 34, (y - 40) / 36) > 1, detail: (x, y) => (cloud(x * 1.1, y, 10, 4) - 0.5) * 2 });
    p.paint(flat(0, 60, SIZE, 36), INK.rock, { tone: -0.5, detail: (x, y) => (cloud(x, y * 1.6, 9, 2) - 0.5) * 2 });
    lamp(p, 32, 44);
    for (const [x, y] of [[66, 62], [67, 58], [66, 54]]) p.paint(flat(x - 6, y, 13, 4), y % 4 ? INK.water : INK.rome, { tone: 0.2 });
    kneeling(p, 46, 65, 1.3, INK.sand, 1, INK.hair);
    p.paint(flat(54, 61, 11, 3, -0.3), INK.snow, { tone: 1 });
    p.paint(limb(24, 64, 1.3, 30, 44, 1), INK.steel, { tone: 0.9 }).paint(limb(23, 61, 1.2, 28, 62.6, 1.2), INK.bronze, { tone: 1 });
    return p;
  },
  // 계민의 천막에서 마주친 사신과 황제
  meetingInTent() {
    const p = tent(INK.turk);
    p.paint(flat(0, 60, SIZE, 36), INK.rome, { tone: -0.4, detail: (x, y) => ((Math.floor(x / 6) + Math.floor(y / 5)) % 2 ? -0.6 : 0.2) });
    emperor(p, 58, 62, 1.3);
    official(p, 73, 65, 1, INK.sui, { cap: INK.black });
    kneeling(p, 84, 72, 1, INK.turk, -1, INK.hide);
    feather(p, 33, 65, 1.15, INK.goguryeo, { face: true });
    return p;
  },
  // 끝이 보이지 않는 깃발
  millionBanners() {
    const p = sky(INK.dawn, (y) => 1 + y / 26);
    ridge(p, INK.far, 40, 20, 7, 0.4);
    field(p, 44, INK.sand, -0.2);
    for (let row = 0; row < 5; row += 1) {
      const y = 49 + row * row * 2 + row * 3; const size = 0.28 + row * 0.13;
      for (let x = 4 + (row % 2) * 5; x < 96; x += 12 + row * 3) banner(p, row % 2 ? INK.sui : INK.rome, x, y - 34 * size - 6, 34 * size + 4);
      line(p, -2, 98, y, size, INK.sui, { hat: INK.steel });
    }
    line(p, -2, 98, 92, 1, INK.iron, { spear: true, hat: INK.sui });
    return p;
  },
  // 한 길이 모자란 뜬다리
  shortBridge() {
    const p = sky(INK.water, (y) => 1 + y / 26);
    ridge(p, INK.far, 38, 16, 5, 0.5);
    waves(p, INK.water, 40, -0.2);
    p.paint(curve([[60, 96], [58, 74], [64, 58], [62, 46], [72, 36], [104, 34], [104, 96]]), INK.leaf, { tone: -0.5, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 2 }).paint(curve([[60, 96], [58, 74], [64, 58], [62, 46], [67, 44], [68, 60], [63, 76], [66, 96]]), INK.rock, { tone: 0.2 });
    for (const x of [4, 18, 32]) p.paint(curve([[x - 7, 62], [x + 7, 62], [x + 5, 68], [x - 5, 68]]), INK.leather, { tone: -0.2 });
    p.paint(flat(0, 58, 42, 5), INK.leather, { tone: 0.7, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0.1) });
    for (const x of [6, 16, 26]) helmeted(p, x, 59, 0.8, INK.sui, { spear: true });
    // 건너뛰는 맥철장
    person(p, 49, 54, 1, INK.yellow, { hat: INK.yellow, face: true });
    p.paint(limb(53, 42, 1, 62, 32, 1), INK.steel, { tone: 0.9 });
    for (const [x, y] of [[74, 41], [84, 40]]) feather(p, x, y, 0.8, INK.goguryeo);
    for (const [x, y] of [[62, 34], [56, 30], [66, 26]]) p.line(INK.leather, 1, x, y, x - 7, y + 5);
    return p;
  },
  // 흰 기를 내걸고 성벽을 고치는 요동성
  liaodongWall() {
    const p = sky(INK.water, (y) => 1.2 + y / 26);
    ridge(p, INK.far, 32, 14, 4, 0.5);
    stoneWall(p, 26, 32, 0, 96, 0.1);
    p.paint(shape([[56, 26], [74, 26], [70, 38], [64, 50], [60, 38]], { round: 0.2 }), INK.black, { tone: 0.4 });
    for (const [x, y] of [[59, 46], [66, 46], [62, 51], [69, 51]]) p.paint(flat(x - 3, y, 6, 4), INK.stone, { tone: 0.9 });
    feather(p, 36, 28, 0.8, INK.goguryeo, { face: true });
    p.paint(limb(43, 28, 0.9, 43, 4, 0.9), INK.leather, { tone: 0.6 }).paint(curve([[43, 5], [54, 7], [60, 5], [59, 15], [50, 16], [43, 15]]), INK.snow, { tone: 0.9 });
    for (const x of [62, 72]) feather(p, x, 28, 0.7, INK.goguryeo);
    field(p, 58, INK.sand, -0.2);
    rider(p, 40, 76, 0.9, INK.sui, INK.horse);
    for (const x of [14, 66, 80]) helmeted(p, x, 78, 0.95, INK.sui);
    return p;
  },
  // 장막 밑에 쌀을 묻는 밤
  buriedRice() {
    const p = starry();
    ridge(p, INK.night, 44, 16, 5, 0.8);
    nightField(p, 48);
    p.paint(shape([[14, 50], [46, 8], [80, 50]], { round: 0 }), INK.sui, { tone: 0, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.1) }).paint(shape([[34, 50], [46, 16], [60, 50]], { round: 0 }), INK.black, { tone: 0.4 });
    p.paint(ellipse(47, 60, 16, 5.4), INK.black, { tone: 0.4 }).paint(ellipse(47, 61, 11, 3.6), INK.snow, { tone: 0.9 });
    kneeling(p, 30, 63, 1.1, INK.iron, 1, INK.steel);
    person(p, 64, 62, 1.1, INK.iron, { hat: INK.steel });
    p.paint(curve([[52, 42], [62, 44], [60, 53], [50, 52]]), INK.cream, { tone: 0.6 }).line(INK.snow, 4, 50, 52, 48, 60).line(INK.snow, 4, 52, 52, 50, 60);
    for (const [x, y] of [[16, 72], [80, 74]]) p.paint(ellipse(x, y, 7, 3), INK.leather, { tone: 0.4 });
    return p;
  },
  // 적진 한가운데 선 문덕
  enemyCamp() {
    const p = tentRoom();
    p.paint(flat(18, 40, 62, 5, -0.4), INK.leather, { tone: 0.6 }).paint(flat(20, 45, 58, 10), INK.leather, { tone: 0 });
    helmeted(p, 28, 46, 1.05, INK.iron);
    helmeted(p, 68, 46, 1.05, INK.sui);
    official(p, 81, 60, 1, INK.leaf, { cap: INK.black, face: true });
    minister(p, 48, 66, 1.25);
    for (const x of [12, 90]) helmeted(p, x, 78, 1, INK.sui, { spear: true });
    return p;
  },
  // 돌아보지 않고 건너는 배
  boatAway() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 26);
    ridge(p, INK.far, 38, 16, 7, 0.3);
    p.paint(flat(0, 38, SIZE, 6), INK.sand, { tone: -0.4 });
    for (const x of [14, 24]) helmeted(p, x, 43, 0.6, INK.sui);
    p.paint(limb(27, 33, 0.8, 33, 28, 0.8), INK.skin, { tone: 0.6 });
    waves(p, INK.water, 44, -0.1);
    minister(p, 56, 62, 1.15);
    person(p, 39, 62, 1, INK.leather, { hat: INK.sand });
    p.paint(limb(33, 36, 1, 28, 72, 1), INK.leather, { tone: 0.8 });
    p.paint(curve([[24, 57], [34, 61], [62, 61], [76, 55], [70, 69], [32, 69]]), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0.1) });
    p.line(INK.snow, 4, 18, 72, 32, 71).line(INK.snow, 4, 66, 72, 84, 71);
    return p;
  },
  // 다투는 두 장수
  tentQuarrel() {
    const p = tentRoom();
    lamp(p, 48, 24);
    helmeted(p, 34, 62, 1.35, INK.iron);
    helmeted(p, 63, 62, 1.35, INK.sui);
    p.paint(limb(40, 46, 1.6, 47, 42, 1.4), INK.skin, { tone: 0.6 }).paint(limb(57, 46, 1.6, 51, 40, 1.4), INK.skin, { tone: 0.6 });
    table(p, 66, 14);
    p.paint(flat(38, 64, 20, 3, -0.3), INK.cream, { tone: 0.7 }).line(INK.water, 2, 42, 65, 54, 65);
    pot(p, 82, 74, 1.1);
    p.paint(ellipse(16, 74, 7, 5), INK.cream, { tone: -0.4 });
    return p;
  },
  // 이기고도 빈 그릇을 든 군사들
  hungryFaces() {
    const p = sky(INK.sand, (y) => 0.6 + y / 28);
    ridge(p, INK.far, 40, 16, 5, 0.4);
    field(p, 46, INK.sand, -0.4);
    for (const [x, y] of [[62, 52], [74, 53], [84, 52]]) { person(p, x, y, 0.62, INK.sui, { hat: INK.steel }); p.paint(ellipse(x + 3, y - 6, 1.6, 1), INK.cream, { tone: 0.8 }); }
    pot(p, 69, 58, 0.6);
    p.paint(curve([[-4, 96], [-4, 60], [16, 56], [44, 60], [66, 74], [78, 96]]), INK.leaf, { tone: -0.8, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 2 });
    pine(p, 14, 60, 0.9);
    minister(p, 42, 64, 1.2);
    official(p, 27, 64, 1.05, INK.snow, { cap: INK.black, face: true });
    kneeling(p, 60, 80, 0.95, INK.goguryeo, -1, INK.cream);
    return p;
  },
  // 빈 절에서 뛰쳐나오는 군사
  emptyTemple() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 26);
    pagoda(p, 24, 50, 0.8, 5);
    hall(p, 54, 48, 1.1, -0.1);
    paving(p, 50, INK.stone, -0.2);
    p.paint(flat(46, 32, 16, 17), INK.black, { tone: 0.2 });
    helmeted(p, 54, 63, 1.2, INK.goguryeo);
    p.paint(limb(60, 50, 1.1, 68, 36, 0.9), INK.steel, { tone: 1 });
    for (const [x, y] of [[40, 60], [67, 61]]) feather(p, x, y, 0.95, INK.goguryeo, { spear: true });
    for (const [x, y] of [[16, 80], [80, 78]]) { person(p, x, y, 0.95, INK.sui, { hat: INK.steel }); p.paint(ellipse(x + 6, y - 9, 4, 3.4), INK.cream, { tone: 0.5 }); }
    p.paint(ellipse(48, 82, 6, 2.4), INK.water, { tone: 0.6 }).paint(ellipse(58, 86, 4, 2), INK.bronze, { tone: 0.8 });
    return p;
  },
  // 시를 쓰는 밤
  fourLines() {
    const p = room(true);
    lamp(p, 30, 40);
    minister(p, 45, 63, 1.3);
    p.paint(limb(51, 48, 1.5, 58, 50, 1.3), INK.skin, { tone: 0.6 }).paint(limb(58, 42, 0.9, 59, 53, 0.9), INK.bamboo, { tone: 0.8 });
    p.paint(flat(26, 60, 46, 5, -0.4), INK.leather, { tone: 0.8 }).paint(flat(28, 65, 4, 10), INK.leather).paint(flat(66, 65, 4, 10), INK.leather);
    p.paint(shape([[52, 54], [70, 54], [72, 61], [50, 61]], { round: 0 }), INK.snow, { tone: 1 });
    for (const x of [55, 59, 63, 67]) p.line(INK.black, 1, x, 55, x, 60);
    p.paint(flat(70, 15, 13, 34), INK.snow, { tone: 0.6 }).paint(flat(69, 13, 15, 3), INK.leather, { tone: 0.6 });
    for (let i = 0; i < 4; i += 1) for (let j = 0; j < 5; j += 1) p.dot(INK.black, 1, 80 - i * 3, 19 + j * 6, 2, 3);
    return p;
  },
  // 돌아서는 네모난 진
  secondSurrender() {
    const p = sky(INK.water, (y) => 1.2 + y / 26);
    ridge(p, INK.far, 38, 20, 6, 0.4);
    field(p, 44, INK.grass, -0.2);
    for (let row = 0; row < 3; row += 1) line(p, 54 - row * 3, 86, 50 + row * 4, 0.42, INK.sui, { spear: true, hat: INK.steel });
    for (const x of [58, 82]) banner(p, INK.sui, x, 26, 20);
    p.paint(flat(-2, 62, 100, 34), INK.stone, { tone: 0, detail: (x, y) => (Math.floor(y) % 7 === 0 || Math.floor(x + (Math.floor(y / 7) % 2) * 7) % 14 === 0 ? -0.8 : 0.1) });
    for (let x = 0; x < 96; x += 12) p.paint(flat(x, 57, 8, 6), INK.stone, { tone: 0.5 });
    minister(p, 40, 66, 1.3);
    helmeted(p, 26, 66, 1.1, INK.goguryeo);
    return p;
  },
  // 강을 걸어 건너는 일곱 스님
  sevenMonks() {
    const p = sky(INK.goryeo, (y) => 1.2 + y / 30);
    ridge(p, INK.far, 36, 16, 4, 0.8);
    p.paint(flat(0, 36, SIZE, 5), INK.leaf, { tone: -0.2 });
    waves(p, INK.water, 41, 0.1);
    [[24, 47, 0.6], [34, 50, 0.68], [45, 53, 0.76], [57, 57, 0.86], [70, 62, 0.98], [83, 68, 1.1], [14, 45, 0.5]].forEach(([x, y, size]) => {
      person(p, x, y, size, INK.stone, { hat: INK.skin, face: size > 0.7 });
      p.paint(ellipse(x, y - 25 * size, 6.4 * size, 1.8 * size), INK.sand, { tone: 0.8 }).paint(shape([[x - 4 * size, y - 25 * size], [x, y - 30 * size], [x + 4 * size, y - 25 * size]], { round: 0.3 }), INK.sand, { tone: 1 });
      p.paint(limb(x + 6 * size, y, 0.7 * size, x + 6 * size, y - 24 * size, 0.7 * size), INK.leather, { tone: 0.8 });
      p.paint(ellipse(x, y, 7 * size, 1.8 * size), INK.water, { tone: 1.2 });
    });
    line(p, 6, 60, 92, 0.9, INK.sui, { hat: INK.steel, spear: true });
    return p;
  },
  // 싸움이 끝난 강가
  nightAfter() {
    const p = starry();
    p.paint(ellipse(66, 13, 7, 7), INK.cream, { tone: 1.8 });
    ridge(p, INK.night, 42, 20, 7, 0.8);
    waves(p, INK.water, 42, -1.4);
    for (let y = 46; y < 62; y += 4) p.line(INK.cream, 3, 62 - (y % 3) * 2, y, 70 + (y % 5), y);
    p.paint(curve([[-4, 96], [-4, 62], [20, 58], [52, 61], [74, 68], [100, 66], [100, 96]]), INK.night, { tone: 0.6, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.6 });
    minister(p, 40, 65, 1.3);
    helmeted(p, 57, 66, 1.15, INK.goguryeo);
    for (const [x, y] of [[14, 48], [28, 52], [80, 50]]) p.paint(limb(x - 6, y, 0.9, x + 6, y - 3, 0.7), INK.leather, { tone: 0 }).paint(ellipse(x + 2, y, 3, 1.4), INK.steel, { tone: 0 });
    grazing(p, 80, 80, 1, INK.horse);
    return p;
  },
  // 돌아온 얼마 안 되는 사람들
  twentySeven() {
    const p = sky(INK.rome, (y) => 0.2 + y / 24);
    sun(p, 30, 34, 8);
    ridge(p, INK.black, 42, 10, 5, 0.8);
    p.paint(flat(0, 44, SIZE, 52), INK.sand, { tone: -1, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 2) - 0.5) * 2 });
    p.paint(curve([[44, 44], [50, 44], [58, 62], [84, 96], [20, 96], [40, 62]]), INK.sand, { tone: 0 });
    [[48, 50, 0.5], [44, 55, 0.66], [53, 60, 0.82], [40, 66, 1.05]].forEach(([x, y, size]) => person(p, x, y, size, INK.iron, { hat: INK.cream, face: size > 0.8 }));
    p.paint(limb(46, 66, 1, 48, 42, 0.9), INK.leather, { tone: 0.6 });
    for (const [x, y] of [[16, 60], [76, 62], [24, 82], [74, 84]]) p.paint(limb(x - 6, y, 1, x + 6, y - 8, 0.8), INK.leather, { tone: 0.2 }).paint(ellipse(x, y + 1, 4, 2), INK.steel, { tone: 0.4 });
    p.paint(limb(66, 62, 1, 70, 34, 1), INK.leather, { tone: 0 }).paint(shape([[70, 34], [82, 38], [78, 44], [82, 50], [68, 47]], { round: 0.2 }), INK.sui, { tone: -0.4 });
    return p;
  },
  // 쇠사슬에 묶인 장수들
  chainedGenerals() {
    const p = tentRoom();
    p.paint(flat(34, 46, 28, 14), INK.bronze, { tone: 0, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0) });
    emperor(p, 48, 52, 1.2);
    kneeling(p, 31, 66, 1.15, INK.iron, 1, INK.silver);
    kneeling(p, 65, 66, 1.15, INK.sui, -1, INK.silver);
    for (let x = 27; x <= 70; x += 4) p.paint(ellipse(x, 62 + Math.sin(x / 7) * 2.4, 2.4, 1.6), INK.steel, { tone: x % 8 < 4 ? 0.9 : 0.4 });
    for (const x of [12, 86]) helmeted(p, x, 80, 1.05, INK.sui, { spear: true });
    return p;
  },
  // 아무것도 적히지 않은 쪽
  blankPage() {
    const p = new Pixels();
    p.paint(FULL, INK.leather, { tone: -1.2, detail: (x, y) => 1.2 - Math.hypot(x - 48, y - 38) / 34 + (Math.floor(y) % 12 === 0 ? -0.6 : 0) });
    p.paint(shape([[14, 16], [47, 19], [47, 62], [14, 59]], { round: 0 }), INK.cream, { tone: 0.7, detail: (x) => (x > 43 ? -0.8 : 0) }).paint(shape([[49, 19], [82, 16], [82, 59], [49, 62]], { round: 0 }), INK.cream, { tone: 0.9, detail: (x) => (x < 53 ? -0.8 : 0) });
    for (let i = 0; i < 5; i += 1) for (let j = 0; j < 11; j += 1) if (noise(i, j, 7) > 0.12 && (i || j < 5)) p.dot(INK.black, 1, 20 + i * 5, 22 + j * 3, 3, 2);
    lamp(p, 89, 42);
    // 책 위에 놓인 흰 깃 하나
    p.paint(limb(62, 48, 0.8, 74, 28, 0.8), INK.stone, { tone: 0.8 }).paint(curve([[64, 44], [63, 35], [70, 25], [77, 22], [75, 31], [70, 40]]), INK.snow, { tone: 0.7, detail: (x, y) => (Math.floor(x + y) % 4 === 0 ? -1 : 0.2) });
    return p;
  },
  // 집으로 돌아가는 사람들과 무덤
  bonesReturned() {
    const p = sky(INK.water, (y) => 1.4 + y / 28);
    ridge(p, INK.far, 40, 18, 5, 0.7);
    field(p, 46, INK.grass, 0);
    for (const [x, y, size] of [[66, 54, 1], [82, 55, 0.8]]) p.paint(ellipse(x, y, 13 * size, 9 * size), INK.grass, { tone: 0.8, clip: (px, py) => py < y + 1, detail: (px, py) => (cloud(px, py, 6, 3) - 0.5) * 1.4 });
    p.paint(flat(58, 57, 16, 3, -0.3), INK.stone, { tone: 0.8 });
    for (const x of [62, 70]) p.paint(limb(x, 56, 0.6, x, 50, 0.6), INK.rome, { tone: 0.8 }).paint(ellipse(x, 47, 1.2, 2), INK.stone, { tone: 1.4, edge: false });
    person(p, 34, 65, 1.2, INK.rome, { hat: INK.bronze, face: true });
    person(p, 49, 66, 1.05, INK.cream, { hat: INK.hair, face: true });
    p.paint(ellipse(54, 57, 4, 3.6), INK.sand, { tone: 0.4 });
    cart(p, 20, 82, 1);
    for (const x of [44, 56, 68]) person(p, x, 86, 0.95, INK.sand, { hat: INK.hair });
    return p;
  },
  // 붓을 든 두 사람. 고려의 김부식과 대한제국의 신채호
  laterReaders() {
    const p = new Pixels();
    p.paint(FULL, INK.cream, { tone: -0.5, detail: (x, y) => 0.6 - Math.hypot(x - 48, y - 40) / 52 });
    p.paint(flat(0, 0, 48, 60), INK.goryeo, { tone: -0.8, detail: (x, y) => 0.6 - Math.hypot(x - 30, y - 34) / 40 });
    for (const x of [4, 48, 92]) p.paint(limb(x, 0, 2.2, x, 62, 2.2), INK.leather, { tone: 0.2 });
    p.paint(flat(0, 60, SIZE, 36), INK.bamboo, { tone: -0.3, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.8 : 0.1) });
    lamp(p, 14, 40);
    p.paint(flat(66, 12, 18, 20), INK.water, { tone: 1.6 }).paint(limb(75, 12, 0.8, 75, 32, 0.8), INK.leather, { tone: 0.4 }).paint(limb(66, 22, 0.8, 84, 22, 0.8), INK.leather, { tone: 0.4 });
    kneeling(p, 33, 65, 1.3, INK.goryeo, -1, INK.black);
    p.paint(flat(17, 47, 11, 2.4), INK.black, { tone: 0.8 }).paint(flat(30, 47, 6, 2.4), INK.black, { tone: 0.8 });
    kneeling(p, 60, 65, 1.3, INK.snow, 1, INK.hair);
    for (const x of [18, 76]) { p.paint(flat(x - 9, 63, 18, 4, -0.4), INK.leather, { tone: 0.8 }).paint(shape([[x - 7, 59], [x, 61], [x + 7, 59], [x + 7, 63], [x, 65], [x - 7, 63]], { round: 0 }), INK.snow, { tone: 1 }); for (const dx of [-5, -3, 3, 5]) p.line(INK.black, 1, x + dx, 60, x + dx, 62); }
    // 두 사람 뒤로 어리는 문덕의 관
    p.paint(shape([[40, 26], [44, 14], [52, 14], [56, 26]], { round: 0.4 }), INK.macedon, { tone: 0.6 });
    for (const s of [-1, 1]) p.paint(limb(48 + s * 4, 17, 1.5, 48 + s * 12, 4, 1.7), INK.snow, { tone: 0.8 });
    p.paint(limb(39, 27, 1.4, 57, 27, 1.4), INK.bronze, { tone: 1 });
    return p;
  },
};
