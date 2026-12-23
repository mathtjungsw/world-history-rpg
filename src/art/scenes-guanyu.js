import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, glitter, ridge, sky, starry, tent, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { lamp, line, table } from './scenes-tang.js';
import { flat } from './terrain.js';

// 관우 편의 배경. 해현의 소금 못 말고는 거의 『삼국지연의』의 장면이고, 모습은 모두 게임용 각색이다. 대화창에 가리지 않게 중요한 것은 위쪽에 둔다.

// 푸른 두건, 붉은 얼굴, 긴 수염의 관우. 초록 옷을 입는다.
function guan(p, x, y, size, { blade = 0, seated = false } = {}) {
  if (blade) {
    const hx = x + 9 * size; const k = size * blade;
    p.paint(limb(hx, y, 0.9 * size, hx, y - 34 * k, 0.9 * size), INK.leather, { tone: 0.8 });
    p.paint(curve([[hx - 1 * k, y - 32 * k], [hx + 6 * k, y - 36 * k], [hx + 6 * k, y - 46 * k], [hx + 1 * k, y - 52 * k], [hx - 1 * k, y - 43 * k]]), INK.steel, { tone: 1 });
  }
  person(p, x, y, size, INK.leaf, { hat: INK.leaf, skin: INK.jujube });
  if (seated) p.paint(ellipse(x, y - 2 * size, 9 * size, 4 * size), INK.leaf, { tone: 0.1 });
  p.paint(curve([[x - 2.4 * size, y - 20 * size], [x + 2.8 * size, y - 20 * size], [x + 2 * size, y - 12 * size], [x + 0.4 * size, y - 7 * size], [x - 1.4 * size, y - 12 * size]]), INK.hair, { tone: 0.4 });
}
// 붉은 말을 탄 관우
function guanRider(p, x, y, size) {
  rider(p, x, y, size, INK.leaf, INK.rome);
  p.paint(ellipse(x + 1 * size, y - 23 * size, 2.7 * size, 2.7 * size), INK.jujube, { tone: 0.5 }).paint(ellipse(x + 0.6 * size, y - 25.4 * size, 3.2 * size, 2 * size), INK.leaf, { tone: 0.7 });
  p.paint(curve([[x - 0.6 * size, y - 21.6 * size], [x + 3.4 * size, y - 21.6 * size], [x + 2.4 * size, y - 14 * size], [x + 1 * size, y - 12 * size]]), INK.hair, { tone: 0.4 });
}
// 안장만 얹은 말
function steed(p, x, y, size, coat) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(curve([at(-9, -10), at(-14, -8), at(-15, -1), at(-12, -3), at(-10, -7)]), coat, { tone: -0.8 });
  for (const [a, b] of [[-7, -9], [-4, -5], [5, 5], [8, 9]]) p.paint(limb(...at(a, -7), 1.6 * size, ...at(b, 0), 1 * size), coat, { tone: a % 2 ? -0.1 : -0.6 }).paint(ellipse(...at(b + 0.3, 0), 1.3 * size, 0.8 * size), INK.black);
  p.paint(ellipse(...at(0, -9), 10 * size, 4.6 * size), coat, { tone: 0.2 }).paint(limb(...at(8, -11), 3.2 * size, ...at(13, -19), 2.2 * size), coat, { tone: 0.3 }).paint(limb(...at(13, -20), 2.2 * size, ...at(18, -16.5), 1.4 * size), coat, { tone: 0.5 });
  p.paint(curve([at(12.4, -22.6), at(8, -19), at(5, -12), at(7.4, -11), at(10, -16)]), coat, { tone: -1.4 }).paint(shape([at(12, -21), at(13, -25), at(14.4, -21)], { round: 0.3 }), coat, { tone: 0.4 }).dot(INK.black, 0, ...at(14.6, -19.8).map(Math.floor), 2, 2);
  p.paint(curve([at(-4, -14), at(4, -14), at(4.6, -7), at(-4.6, -7)]), INK.leaf, { tone: 0.4 }).paint(curve([at(-3.6, -15.6), at(0, -13.8), at(4, -15.8), at(3.6, -12.8), at(-3.4, -12.8)]), INK.leather, { tone: 0.6 });
}
// 어두운 방 하나. 등불이 비추는 곳만 밝다
function chamber(glowX, glowY, ink = INK.leather) {
  const p = sky(INK.night, () => 0);
  p.paint(flat(0, 0, SIZE, 62), ink, { tone: -0.9, detail: (x, y) => 1.4 - Math.hypot(x - glowX, y - glowY) / 22 + (Math.floor(x) % 24 < 2 ? -1 : 0) });
  p.paint(flat(0, 62, SIZE, 34), ink, { tone: -0.6, detail: (x, y) => 1.2 - Math.hypot(x - glowX, (y - glowY) * 0.8) / 26 + (Math.floor(y) % 7 === 0 ? -0.8 : 0) });
  return p;
}
const jar = (p, x, y, size, ink = INK.bronze) => p.paint(curve([[x - 3 * size, y - 9 * size], [x + 3 * size, y - 9 * size], [x + 6 * size, y - 4 * size], [x + 4 * size, y], [x - 4 * size, y], [x - 6 * size, y - 4 * size]]), ink, { tone: 0.5 });
const steam = (p, x, y) => { for (const side of [-1, 0, 1]) for (let i = 0; i < 5; i += 1) p.paint(ellipse(x + side * 5 + Math.sin(i * 1.4 + side) * 1.8, y - i * 4.4, 1.3, 1.9), INK.snow, { tone: 0.8 - i * 0.3, edge: false }); };
// 지붕을 얹은 큰 배
function barge(p, x, y, size, team, sail = INK.cream) {
  p.paint(limb(x, y - 6 * size, 1 * size, x, y - 34 * size, 0.9 * size), INK.leather);
  p.paint(shape([[x - 11 * size, y - 32 * size], [x + 11 * size, y - 33 * size], [x + 12 * size, y - 13 * size], [x - 12 * size, y - 12 * size]], { round: 0.4 }), sail, { tone: 0.3, detail: (px, py) => (Math.floor((py - y) / (4 * size)) !== Math.floor((py - y + 0.9) / (4 * size)) ? -1.2 : 0) });
  p.paint(curve([[x - 20 * size, y - 8 * size], [x - 15 * size, y + 1 * size], [x + 15 * size, y + 1 * size], [x + 21 * size, y - 9 * size], [x + 12 * size, y - 6 * size], [x - 12 * size, y - 6 * size]]), INK.leather, { tone: 0.3 });
  if (team) banner(p, team, x + 15 * size, y - 8 * size, 18 * size);
}

export const GUANYU = {
  // 흰 소금이 깔린 해현의 못
  saltLake() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 26);
    sun(p, 74, 22);
    ridge(p, INK.far, 42, 16, 6, 0.4);
    p.paint(flat(0, 40, SIZE, 24), INK.water, { tone: 0.9, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.25) * 1.2) % 5 === 0 ? 1.2 : 0) });
    for (const [x, y, r] of [[14, 46, 11], [44, 43, 8], [80, 47, 12], [30, 55, 14], [66, 57, 13]]) p.paint(ellipse(x, y, r, 2.4), INK.snow, { tone: 0.7 });
    for (const [x, y, s] of [[18, 60, 1], [32, 58, 0.8], [84, 60, 0.9]]) p.paint(curve([[x - 9 * s, y], [x - 3 * s, y - 9 * s], [x + 3 * s, y - 9 * s], [x + 9 * s, y]]), INK.snow, { tone: 0.4 });
    person(p, 76, 56, 0.45, INK.leather); person(p, 86, 55, 0.4, INK.stone);
    field(p, 62, INK.sand, -0.1);
    p.paint(curve([[36, 62], [44, 62], [54, 78], [70, 100], [34, 100], [40, 78]]), INK.sand, { tone: 0.9, edge: false });
    guan(p, 47, 82, 1.25);
    p.paint(limb(38, 66, 2.6, 32, 74, 3), INK.leather, { tone: 0.6 });
    return p;
  },
  // 제후들의 장막 한가운데 김이 오르는 술잔
  warmCup() {
    const p = tent(INK.han);
    for (const [x, ink] of [[12, INK.warlord], [26, INK.hebei], [70, INK.wei], [84, INK.lu]]) person(p, x, 52, 0.85, ink, { hat: INK.black });
    p.paint(flat(26, 56, 44, 6, -0.4), INK.leather, { tone: 0.9 }).paint(flat(29, 62, 4, 14), INK.leather).paint(flat(63, 62, 4, 14), INK.leather);
    steam(p, 48, 40);
    p.paint(curve([[38, 44], [58, 44], [56, 51], [51, 54], [45, 54], [40, 51]]), INK.bronze, { tone: 0.9 }).paint(ellipse(48, 44.4, 9, 2.2), INK.rome, { tone: 0.6 });
    for (const side of [-1, 1]) p.paint(limb(48 + side * 10, 45, 1, 48 + side * 12, 50, 1), INK.bronze, { tone: 1 });
    jar(p, 66, 56, 0.8);
    guan(p, 20, 90, 1.15);
    return p;
  },
  // 촛불을 들고 문밖에서 밤을 새운다
  candleDoor() {
    const p = chamber(66, 38);
    p.paint(flat(18, 16, 34, 48), INK.bamboo, { tone: 0.5, detail: (x, y) => (Math.floor(x - 18) % 8 < 1.4 || Math.floor(y - 16) % 9 < 1.4 ? -2 : 0.4) }).paint(flat(16, 13, 38, 4), INK.leather, { tone: 0.6 }).paint(flat(34, 16, 2.6, 48), INK.leather, { tone: 0.4 });
    guan(p, 66, 74, 1.7);
    p.paint(limb(77, 60, 1.6, 80, 52, 1.6), INK.bronze, { tone: 0.8 }).paint(limb(80, 52, 1.8, 80, 43, 1.8), INK.snow, { tone: 1 }).paint(ellipse(80, 38, 2.4, 5), INK.dawn, { tone: 2.6 });
    return p;
  },
  // 숯불처럼 붉은 말과 겹쳐 입은 낡은 옷
  redHareYard() {
    const p = sky(INK.far, (y) => 1.6 + y / 40);
    hall(p, 48, 40, 1.05);
    paving(p, 46, INK.stone, 0);
    for (const x of [6, 90]) pine(p, x, 56, 0.8);
    steed(p, 49, 80, 1.6, INK.rome);
    guan(p, 17, 82, 1.3);
    person(p, 86, 82, 1.1, INK.wei, { hat: INK.black });
    return p;
  },
  // 봉한 상자들과 들보에 건 인장
  sealedGifts() {
    const p = chamber(48, 30, INK.stone);
    p.paint(flat(0, 8, SIZE, 5), INK.leather, { tone: 0.6 });
    p.paint(limb(48, 13, 0.8, 48, 26, 0.8), INK.rome, { tone: 0.8 }).paint(shape([[41, 26], [55, 26], [57, 38], [39, 38]], { round: 0.3 }), INK.bronze, { tone: 1 }).paint(flat(43, 22, 10, 5), INK.bronze, { tone: 0.6 }).paint(flat(43, 30, 10, 5), INK.rome, { tone: 0.6 });
    for (const [x, y, w] of [[4, 50, 24], [68, 50, 24], [2, 64, 28], [66, 64, 28], [36, 60, 24]]) {
      p.paint(flat(x, y, w, 13), INK.leather, { tone: 0.7 }).paint(flat(x, y, w, 3), INK.bronze, { tone: 0.5 });
      p.paint(shape([[x + 2, y + 1], [x + 6, y + 1], [x + w - 2, y + 12], [x + w - 6, y + 12]], { round: 0 }), INK.snow, { tone: 0.8 }).paint(shape([[x + w - 6, y + 1], [x + w - 2, y + 1], [x + 6, y + 12], [x + 2, y + 12]], { round: 0 }), INK.snow, { tone: 0.6 });
      p.dot(INK.rome, 3, Math.floor(x + w / 2) - 1, y + 5, 3, 3);
    }
    for (const [x, ink] of [[12, INK.rome], [20, INK.water], [76, INK.bronze], [84, INK.leaf]]) p.paint(limb(x, 47, 3, x + 5, 47, 3), ink, { tone: 0.6 });
    return p;
  },
  // 다리 위에서 칼끝으로 비단옷을 받는다
  robeBridge() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 28);
    ridge(p, INK.far, 40, 18, 9, 0.4);
    field(p, 42, INK.grass, -0.2);
    p.paint(curve([[-4, 60], [30, 56], [66, 60], [100, 56], [100, 78], [-4, 80]]), INK.water, { tone: 0.2, detail: (x, y) => (Math.floor(y + Math.sin(x * 0.3) * 1.5) % 5 === 0 ? 1.2 : 0) });
    p.paint(curve([[2, 68], [20, 56], [44, 50], [66, 55], [82, 66], [82, 73], [64, 62], [44, 57], [22, 63], [2, 76]]), INK.leather, { tone: 0.7, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.2 : 0.1) });
    for (const [x, y] of [[20, 62], [44, 57], [66, 61]]) p.paint(limb(x, y, 1.6, x, y + 14, 1.6), INK.leather, { tone: -0.2 });
    guanRider(p, 34, 56, 1.15);
    // 비껴든 칼과 그 끝에 걸린 옷
    p.paint(limb(28, 40, 1, 60, 30, 1), INK.leather, { tone: 0.8 }).paint(curve([[59, 32], [60, 26], [68, 22], [74, 24], [68, 29]]), INK.steel, { tone: 1 });
    p.paint(curve([[60, 27], [68, 25], [74, 29], [77, 42], [71, 41], [70, 49], [61, 47], [61, 39], [55, 38]]), INK.rome, { tone: 0.8, detail: (x, y) => (Math.floor(x + y) % 6 === 0 ? 1.4 : 0) });
    person(p, 84, 62, 1, INK.wei, { hat: INK.black });
    for (const x of [90, 95]) person(p, x, 56, 0.7, INK.iron);
    return p;
  },
  // 진국사의 종과 스님
  templeBell() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 30);
    ridge(p, INK.leaf, 40, 20, 8, -0.2);
    field(p, 48, INK.stone, 0);
    hall(p, 32, 54, 1);
    for (const x of [66, 92]) p.paint(limb(x, 72, 2, x, 30, 2), INK.leather, { tone: 0.4 });
    p.paint(shape([[58, 32], [79, 20], [100, 32], [94, 34], [64, 34]], { round: 0.4 }), INK.iron, { tone: 0.4 });
    p.paint(curve([[74, 38], [79, 35], [84, 38], [87, 58], [89, 62], [69, 62], [71, 58]]), INK.bronze, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -1.2 : 0.1) });
    person(p, 54, 80, 1.15, INK.yellow, { hat: INK.skin });
    p.paint(limb(60, 62, 1, 64, 54, 0.8), INK.steel, { tone: 1 });
    guan(p, 26, 82, 1.2);
    return p;
  },
  // 등잔 아래에서 책을 읽는 관우를 창밖에서 엿본다
  stationCandle() {
    const p = chamber(46, 40);
    p.paint(flat(26, 60, 42, 4, -0.2), INK.leather, { tone: 1 }).paint(flat(29, 64, 3, 12), INK.leather, { tone: 0.4 }).paint(flat(62, 64, 3, 12), INK.leather, { tone: 0.4 });
    guan(p, 47, 66, 1.6, { seated: true });
    p.paint(flat(26, 60, 42, 4, -0.2), INK.leather, { tone: 1 });
    p.paint(shape([[36, 56], [56, 56], [59, 61], [33, 61]], { round: 0.2 }), INK.bamboo, { tone: 1, detail: (x) => (Math.floor(x) % 3 === 0 ? -1.4 : 0.2) });
    lamp(p, 26, 42);
    p.paint(flat(74, 14, 22, 50), INK.night, { tone: -0.4 });
    for (const y of [14, 30, 46, 62]) p.paint(flat(73, y, 23, 2), INK.leather, { tone: 0.2 });
    person(p, 84, 62, 1.1, INK.water, { hat: INK.black, tone: -0.4 });
    return p;
  },
  // 북을 멈춘 고성의 문루
  drumTower() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 30);
    ridge(p, INK.far, 40, 14, 3, 0.2);
    wall(p, 34, 28, INK.stone, { towers: [], tone: 0 });
    p.paint(flat(12, 10, 3, 26), INK.leather).paint(flat(48, 10, 3, 26), INK.leather);
    p.paint(shape([[4, 12], [31, 0], [59, 12], [54, 15], [9, 15]], { round: 0.4 }), INK.iron, { tone: 0.4 });
    p.paint(ellipse(31, 25, 10, 10), INK.rome, { tone: 0.4 }).paint(ellipse(31, 25, 7.6, 7.6), INK.cream, { tone: 0.6 });
    field(p, 60, INK.sand, 0);
    steed(p, 78, 76, 0.95, INK.rome);
    guan(p, 58, 84, 1.25);
    person(p, 36, 86, 1.25, INK.black, { skin: INK.tan });
    for (const [x, y] of [[20, 82], [27, 86]]) p.paint(limb(x, y, 1.1, x + 6, y - 2, 0.9), INK.leather, { tone: 1 });
    return p;
  },
  // 강가에 모인 배들
  xiakouShips() {
    const p = sky(INK.far, (y) => 0.8 + y / 34);
    ridge(p, INK.leaf, 42, 14, 7, -0.3);
    waves(p, INK.water, 44, -0.2);
    for (const [x, y, s] of [[14, 52, 0.5], [36, 50, 0.45], [82, 52, 0.55]]) barge(p, x, y, s, INK.shu);
    barge(p, 58, 72, 1.15, INK.shu);
    guan(p, 50, 70, 0.8);
    person(p, 66, 70, 0.75, INK.yellow);
    return p;
  },
  // 칼 한 자루씩만 차고 마주 앉은 자리
  singleBlade() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 30);
    ridge(p, INK.far, 38, 16, 5, 0.5);
    waves(p, INK.water, 40, 0);
    barge(p, 16, 52, 0.6, INK.shu); barge(p, 80, 52, 0.6, INK.wu);
    field(p, 54, INK.grass, -0.1);
    table(p, 66, 14);
    jar(p, 48, 66, 0.7);
    guan(p, 26, 80, 1.35, { blade: 1 });
    person(p, 70, 80, 1.3, INK.wu, { hat: INK.black });
    person(p, 10, 72, 0.9, INK.leather, { skin: INK.tan });
    for (const x of [84, 92]) person(p, x, 70, 0.8, INK.iron, { spear: true });
    return p;
  },
  // 바둑판과 술, 팔을 맡긴 채 웃는 장수
  boneChess() {
    const p = tent(INK.shu);
    p.paint(shape([[34, 54], [62, 54], [68, 64], [28, 64]], { round: 0.1 }), INK.bamboo, { tone: 0.9, detail: (x, y) => (Math.floor(x) % 5 === 0 || Math.floor(y) % 3 === 0 ? -0.9 : 0.2) });
    p.paint(flat(28, 64, 40, 4), INK.leather, { tone: 0.6 });
    for (const [x, y, ink] of [[40, 57, INK.black], [46, 60, INK.snow], [52, 57, INK.black], [57, 60, INK.snow], [37, 61, INK.snow]]) p.paint(ellipse(x, y, 1.8, 1.2), ink, { tone: 0.8 });
    guan(p, 22, 66, 1.4, { seated: true });
    person(p, 76, 66, 1.3, INK.cream, { hat: INK.black });
    p.paint(limb(13, 48, 2.6, 6, 58, 2.2), INK.jujube, { tone: 0.5 });
    person(p, 6, 82, 1.2, INK.leather, { hat: INK.silver });
    p.paint(ellipse(18, 78, 7, 2.6), INK.bronze, { tone: 0.7 });
    jar(p, 48, 80, 0.9);
    return p;
  },
  // 꿈에 나타난 검은 돼지
  boarDream() {
    const p = starry();
    for (let i = 0; i < 7; i += 1) p.paint(ellipse(10 + i * 13, 46 + Math.sin(i * 1.9) * 5, 13, 7), INK.far, { tone: 0.2 - (i % 2) * 0.3, edge: false, detail: (x, y) => (cloud(x, y, 6, 4) - 0.5) * 2 });
    p.paint(ellipse(46, 40, 22, 13), INK.black, { tone: 0.6, detail: (x, y) => (Math.floor(x + y * 0.6) % 5 === 0 ? -1.2 : 0.1) });
    p.paint(ellipse(68, 42, 11, 9), INK.black, { tone: 0.9 }).paint(ellipse(79, 46, 4.6, 4), INK.horse, { tone: 0.8 });
    p.dot(INK.black, 0, 79, 45, 1, 2).dot(INK.black, 0, 82, 45, 1, 2).dot(INK.rome, 4, 70, 39, 3, 2);
    p.paint(curve([[73, 50], [78, 47], [77, 42], [74, 46]]), INK.cream, { tone: 1 });
    for (const x of [60, 67]) p.paint(shape([[x - 2, 34], [x + 2, 24], [x + 5, 34]], { round: 0.3 }), INK.black, { tone: 0.6 });
    for (let x = 28; x < 62; x += 5) p.paint(shape([[x, 30], [x + 2, 22], [x + 5, 30]], { round: 0 }), INK.iron, { tone: 0.6 });
    for (const x of [32, 42, 56, 64]) p.paint(limb(x, 48, 3.4, x, 60, 2.6), INK.black, { tone: 0.4 });
    guan(p, 24, 88, 1.2);
    field(p, 88, INK.leaf, -1.6);
    return p;
  },
  // 흰옷 입은 뱃사공과 배 속에 숨은 군사
  whiteSails() {
    const p = starry();
    ridge(p, INK.night, 40, 14, 11, 0.6);
    // 강가의 봉화대
    p.paint(shape([[78, 26], [90, 26], [93, 44], [75, 44]], { round: 0.1 }), INK.stone, { tone: -0.9 });
    waves(p, INK.water, 42, -1.4);
    glitter(p, 20, 44);
    barge(p, 80, 56, 0.55, null, INK.snow); barge(p, 14, 54, 0.5, null, INK.snow);
    barge(p, 46, 76, 1.5, null, INK.snow);
    p.paint(flat(28, 60, 36, 7), INK.black, { tone: -0.2 });
    for (const x of [31, 38, 45, 52, 59]) p.paint(ellipse(x + 1, 64, 2.4, 2.6), INK.iron, { tone: 0.5 }).dot(INK.dawn, 3, x, 64, 1, 1).dot(INK.dawn, 3, x + 2, 64, 1, 1);
    for (const x of [22, 70]) { person(p, x, 70, 0.95, INK.snow, { hat: INK.bamboo }); p.paint(limb(x + 5, 56, 0.9, x + 12, 80, 0.9), INK.leather, { tone: 0.6 }); }
    return p;
  },
  // 향을 피운 사당의 관우 상
  guanTemple() {
    const p = court(INK.rome, { pillar: INK.rome, rug: INK.bronze, throne: false });
    p.paint(curve([[22, 46], [24, 18], [48, 6], [72, 18], [74, 46]]), INK.bronze, { tone: 0.4 }).paint(curve([[26, 46], [28, 21], [48, 10], [68, 21], [70, 46]]), INK.black, { tone: 0.2 });
    guan(p, 46, 52, 1.35, { blade: 0.62 });
    p.paint(flat(24, 52, 48, 6, -0.2), INK.leather, { tone: 0.9 }).paint(flat(27, 58, 42, 9), INK.rome, { tone: 0.3 });
    for (const x of [30, 66]) p.paint(limb(x, 52, 1.6, x, 45, 1.6), INK.rome, { tone: 1 }).paint(ellipse(x, 41, 1.8, 3.6), INK.dawn, { tone: 2.6 });
    jar(p, 48, 53, 0.6);
    for (const x of [46, 48, 50]) p.line(INK.leather, 3, x, 48, x, 42, 1);
    for (const x of [10, 86]) lamp(p, x, 50);
    person(p, 48, 84, 0.9, INK.water);
    return p;
  },
};
