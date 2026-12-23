import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, glitter, hut, ridge, sky, starry, tent, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { gate, lamp, line, table, willow } from './scenes-tang.js';
import { flat } from './terrain.js';

// 한신 편의 배경. 빨래터와 낚시, 가랑이 밑, 붉은 깃발, 인장을 빼앗긴 새벽, 종을 매단 방은 『사기』 회음후열전의 장면이고, 달빛 아래의 추격은
// 뒷날의 이야기다. 모습은 모두 게임용 각색이며, 대화창에 가리지 않게 중요한 것은 위쪽에 둔다.

// 허리에 긴 칼을 찬 한신. 젊을 때는 해진 갈옷, 대장군이 된 뒤에는 붉은 겉옷
function xin(p, x, y, size, { poor = false, side = 1, ink = INK.han } = {}) {
  if (!poor) p.paint(curve([[x - side * 2 * size, y - 16 * size], [x - side * 9 * size, y - 9 * size], [x - side * 11 * size, y], [x - side * 3 * size, y]]), INK.rome, { tone: 0 });
  person(p, x, y, size, poor ? INK.sand : ink, { hat: poor ? INK.hair : INK.bronze, tone: 0.4 });
  p.paint(limb(x + side * 2 * size, y - 9 * size, 0.9 * size, x - side * 9 * size, y - 3 * size, 0.9 * size), INK.black, { tone: 0.8 }).paint(limb(x + side * 2 * size, y - 9 * size, 1 * size, x + side * 4.6 * size, y - 10 * size, 0.9 * size), INK.bronze, { tone: 1 });
  if (!poor) p.paint(curve([[x, y - 25 * size], [x - side * 4 * size, y - 30 * size], [x - side * 8 * size, y - 26 * size], [x - side * 3 * size, y - 24 * size]]), INK.rome, { tone: 0.9 });
}
// 어두운 방 하나. 등불이 비추는 곳만 밝다
function room(glowX, glowY, ink = INK.leather) {
  const p = sky(INK.night, () => 0);
  p.paint(flat(0, 0, SIZE, 62), ink, { tone: -0.9, detail: (x, y) => 1.4 - Math.hypot(x - glowX, y - glowY) / 22 + (Math.floor(x) % 24 < 2 ? -1 : 0) });
  p.paint(flat(0, 62, SIZE, 34), ink, { tone: -0.6, detail: (x, y) => 1.2 - Math.hypot(x - glowX, (y - glowY) * 0.8) / 26 + (Math.floor(y) % 7 === 0 ? -0.8 : 0) });
  return p;
}
const redFlag = (p, x, y, height, size = 1) => p.paint(limb(x, y, 0.8 * size, x, y + height, 0.8 * size), INK.leather, { tone: 0.6 }).paint(curve([[x + 1, y + 1], [x + 6 * size, y - 0.6 * size], [x + 12 * size, y + 2 * size], [x + 10 * size, y + 5 * size], [x + 12 * size, y + 8 * size], [x + 6 * size, y + 7 * size], [x + 1, y + 8 * size]], { round: 0.5 }), INK.rome, { tone: 0.8 });
const seal = (p, x, y, size, cord = INK.carthage) => p.paint(shape([[x - 4 * size, y], [x + 4 * size, y], [x + 4 * size, y + 5 * size], [x - 4 * size, y + 5 * size]], { round: 0.1 }), INK.bronze, { tone: 0.9 }).paint(ellipse(x, y - 1.4 * size, 2.4 * size, 2 * size), INK.bronze, { tone: 1.2 }).paint(limb(x, y - 3 * size, 0.8 * size, x + 8 * size, y - 1 * size, 0.7 * size), cord, { tone: 0.8 });
// 솥발 셋이 달린 솥
const cauldron = (p, x, y, size, ink = INK.bronze) => { for (const dx of [-7, 0, 7]) p.paint(limb(x + dx * size, y - 6 * size, 1.5 * size, x + dx * 1.2 * size, y, 1.3 * size), ink, { tone: -0.2 }); p.paint(curve([[x - 11 * size, y - 17 * size], [x + 11 * size, y - 17 * size], [x + 9 * size, y - 7 * size], [x, y - 4 * size], [x - 9 * size, y - 7 * size]]), ink, { tone: 0.6, detail: (px, py) => (Math.floor(py) % 5 === 0 ? -0.8 : 0.1) }).paint(limb(x - 12 * size, y - 17 * size, 1.4 * size, x + 12 * size, y - 17 * size, 1.4 * size), ink, { tone: 1 }); for (const s of [-1, 1]) p.paint(limb(x + s * 9 * size, y - 18 * size, 1.2 * size, x + s * 9 * size, y - 23 * size, 1.2 * size), ink, { tone: 0.8 }); };
const reeds = (p, x, y, count, ink = INK.leaf) => { for (let i = 0; i < count; i += 1) p.paint(limb(x + i * 3, y, 0.8, x + i * 3 + (noise(i, 2, 4) - 0.5) * 7, y - 9 - noise(i, 3, 4) * 8, 0.6), ink, { tone: 0.4 }); };
const tentAt = (p, x, y, size, ink) => p.paint(shape([[x, y - 15 * size], [x + 14 * size, y], [x - 14 * size, y]], { round: 0.3 }), ink, { tone: 0, detail: (px) => (Math.floor(px) % 6 === 0 ? -0.8 : 0.1) }).paint(shape([[x, y - 9 * size], [x + 3 * size, y], [x - 3 * size, y]], { round: 0.2 }), INK.black, { tone: 0.2 });
const boat = (p, x, y, size, tone = 0) => p.paint(curve([[x - 15 * size, y - 5 * size], [x - 11 * size, y + 1 * size], [x + 11 * size, y + 1 * size], [x + 16 * size, y - 6 * size], [x + 8 * size, y - 3 * size], [x - 9 * size, y - 3 * size]]), INK.leather, { tone }).paint(limb(x, y - 3 * size, 0.8 * size, x, y - 17 * size, 0.7 * size), INK.leather, { tone: tone + 0.4 }).paint(shape([[x + 1 * size, y - 17 * size], [x + 9 * size, y - 14 * size], [x + 8 * size, y - 6 * size], [x + 1 * size, y - 5 * size]], { round: 0.2 }), INK.cream, { tone: tone - 0.2 });
const moon = (p, x, y, r) => p.paint(ellipse(x, y, r, r), INK.cream, { tone: 2 });

export const HANXIN = {
  // 회음성 아래 빨래터
  huaiyinRiver() {
    const p = sky(INK.water, (y) => 1.8 + y / 36);
    wall(p, 26, 14, INK.stone, { towers: [16, 80], tone: 0.2 });
    field(p, 40, INK.grass, 0);
    p.paint(curve([[0, 61], [30, 58], [62, 62], [96, 57], [96, 98], [0, 98]]), INK.water, { tone: 0.6, detail: (x, y) => (Math.floor(y + Math.sin(x / 7) * 2) % 6 === 0 ? 0.9 : 0) });
    willow(p, 86, 54, 0.95);
    xin(p, 31, 57, 1.1, { poor: true }); p.paint(limb(37, 46, 0.8, 53, 30, 0.6), INK.bamboo, { tone: 0.8 }).line(INK.snow, 2, 53, 30, 55, 68, 1).dot(INK.rome, 3, 54, 68, 3, 2);
    person(p, 46, 57, 1.05, INK.water, { hat: INK.cream, skin: INK.tan }); p.paint(ellipse(39, 43, 3.4, 2.2), INK.leather, { tone: 0.8 }).paint(ellipse(39, 41.6, 2.8, 1.4), INK.snow, { tone: 1 });
    for (const [x, ink] of [[64, INK.leaf], [76, INK.dawn]]) { person(p, x, 59, 0.9, ink, { hat: INK.hair }); p.paint(ellipse(x - 1, 63, 7, 2.6), INK.stone, { tone: 0.5 }).paint(ellipse(x - 1, 61, 4.6, 1.8), INK.cream, { tone: 0.8 }); }
    return p;
  },
  // 회음의 시장. 두 다리 사이로 기어가는 젊은이
  huaiyinMarket() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 30);
    ridge(p, INK.far, 30, 8, 4, 0.5); hut(p, 14, 42, 0.9); hut(p, 82, 42, 0.9); field(p, 42, INK.sand, 0.1);
    p.paint(limb(30, 20, 1, 30, 44, 1), INK.leather).paint(limb(62, 20, 1, 62, 44, 1), INK.leather).paint(flat(27, 17, 38, 5), INK.rome, { tone: 0, detail: (x) => (Math.floor(x) % 8 < 4 ? 0.8 : -0.4) }); for (const x of [36, 44, 53]) p.paint(ellipse(x, 28, 2.4, 5), INK.rome, { tone: 0.5 }).dot(INK.iron, 2, x - 1, 22, 1, 2);
    for (const [x, ink] of [[7, INK.leaf], [18, INK.stone], [28, INK.water], [71, INK.dawn], [81, INK.leaf], [91, INK.stone]]) person(p, x, 54, 0.85, ink, { hat: INK.hair, skin: INK.tan, face: true });
    // 버티고 선 백정
    p.paint(limb(43, 52, 3, 36, 70, 2.6), INK.leather, { tone: 0.3 }).paint(limb(55, 52, 3, 62, 70, 2.6), INK.leather, { tone: 0 });
    p.paint(curve([[39, 36], [59, 36], [61, 53], [49, 55], [37, 53]]), INK.leather, { tone: 0.6 }).paint(flat(43, 40, 12, 14), INK.sand, { tone: 0.4 }).paint(ellipse(49, 30, 5, 5.4), INK.tan, { tone: 0.6 }).paint(ellipse(49, 25.6, 5.4, 3.4), INK.hair, { tone: 0.5 }).paint(ellipse(49, 21, 2.4, 2.4), INK.hair, { tone: 0.6 }).dot(INK.black, 0, 47, 30, 1, 2).dot(INK.black, 0, 51, 30, 1, 2).dot(INK.rome, 1, 48, 34, 4, 1);
    for (const s of [-1, 1]) p.paint(limb(49 + s * 9, 38, 2.4, 49 + s * 14, 46, 2.2), INK.leather, { tone: 0.6 }).paint(limb(49 + s * 14, 46, 2, 49 + s * 9, 51, 2), INK.tan, { tone: 0.4 });
    // 몸을 낮춘 한신
    p.paint(ellipse(48, 65, 10, 4.4), INK.sand, { tone: -0.3 }).paint(ellipse(35, 65, 3.6, 3.8), INK.skin, { tone: 0.4 }).paint(ellipse(36, 62.6, 4, 2.6), INK.hair, { tone: 0.4 }).paint(limb(41, 67, 1.5, 39, 72, 1.3), INK.skin).paint(limb(56, 67, 1.8, 58, 72, 1.6), INK.sand, { tone: -0.3 }).paint(limb(45, 61, 0.9, 65, 57, 0.8), INK.black, { tone: 0.8 });
    return p;
  },
  // 항우의 장막 앞에 창을 들고 선 낭중
  chuTentGuard() {
    const p = tent(INK.chu);
    p.paint(flat(34, 44, 28, 5), INK.leather, { tone: 0.8 });
    person(p, 48, 50, 1.35, INK.black, { hat: INK.bronze }); p.paint(curve([[45, 20], [40, 10], [34, 9], [41, 21]]), INK.rome, { tone: 0.8 }); p.paint(flat(32, 45, 32, 6), INK.leather, { tone: 0.9 }).paint(ellipse(41, 43, 2.6, 2), INK.bronze, { tone: 1 });
    person(p, 34, 60, 1, INK.chu, { hat: INK.black }); person(p, 70, 60, 1, INK.chu, { hat: INK.black });
    xin(p, 19, 76, 1.3, { poor: true }); p.paint(limb(27, 76, 1, 27, 22, 1), INK.leather, { tone: 0.6 }).paint(shape([[27, 12], [30, 20], [27, 25], [24, 20]], { round: 0.6 }), INK.steel, { tone: 0.8 }).paint(curve([[28, 23], [34, 20], [34, 30], [28, 28]]), INK.steel, { tone: 0.5 });
    person(p, 80, 76, 1.25, INK.chu, { hat: INK.iron, spear: true });
    return p;
  },
  // 형장. 차례를 기다리던 사람이 고개를 든다
  executionYard() {
    const p = sky(INK.stone, (y) => 1 + y / 40);
    ridge(p, INK.far, 34, 14, 6, 0); wall(p, 34, 14, INK.sand, { towers: [6, 90], tone: -0.2 }); field(p, 48, INK.sand, -0.3);
    for (const x of [18, 78]) banner(p, INK.han, x, 14, 34);
    p.paint(flat(4, 58, 32, 4), INK.stone, { tone: 0.2 }); for (let i = 0; i < 6; i += 1) p.paint(ellipse(8 + i * 5, 57, 2, 1), INK.leather, { tone: -0.4 });
    p.paint(ellipse(48, 64, 9, 4), INK.sand, { tone: 0.3 }).paint(curve([[41, 62], [44, 49], [52, 49], [55, 62], [48, 65]]), INK.sand, { tone: 0.5 }).paint(ellipse(49, 44, 4.6, 5), INK.skin, { tone: 0.8 }).paint(ellipse(48, 41, 5, 3.4), INK.hair, { tone: 0.4 }).dot(INK.black, 0, 50, 43, 1, 2).dot(INK.black, 0, 53, 43, 1, 1).paint(limb(42, 55, 1, 54, 56, 1), INK.leather, { tone: 1 });
    person(p, 32, 68, 1.2, INK.leather, { hat: INK.iron, skin: INK.tan }); p.paint(limb(25, 52, 1.4, 14, 34, 2.4), INK.steel, { tone: 0.7 });
    p.paint(flat(66, 54, 24, 3), INK.leather, { tone: 0.6 }); person(p, 74, 66, 1.25, INK.han, { hat: INK.iron, face: true }); person(p, 88, 64, 0.95, INK.black, { hat: INK.black });
    return p;
  },
  // 달밤의 추격
  moonRoad() {
    const p = starry(); moon(p, 70, 16, 9);
    ridge(p, INK.night, 46, 26, 9, 1); field(p, 48, INK.night, 0.7);
    p.paint(curve([[62, 50], [72, 56], [66, 66], [78, 78], [96, 84], [96, 66], [84, 60], [88, 50]]), INK.water, { tone: -0.2, detail: (x, y) => (Math.floor(y) % 5 === 0 ? 1.4 : 0) });
    pine(p, 6, 54, 1.1); pine(p, 92, 52, 0.8);
    rider(p, 32, 62, 1.15, INK.black, INK.sand); p.paint(limb(35, 43, 1.2, 44, 37, 1), INK.black, { tone: 0.6 });
    rider(p, 62, 60, 1.15, INK.sand, INK.black); p.paint(limb(60, 44, 0.9, 50, 50, 0.8), INK.black, { tone: 1 });
    for (let i = 0; i < 5; i += 1) p.paint(ellipse(10 + i * 4, 62 + (i % 2) * 2, 3, 1.4), INK.stone, { tone: 0.2, edge: false });
    return p;
  },
  // 대장군을 세우는 단
  generalAltar() {
    const p = sky(INK.water, (y) => 1.8 + y / 34); sun(p, 48, 10, 6);
    ridge(p, INK.far, 40, 28, 11, 0.4); field(p, 50, INK.sand, 0);
    for (const x of [4, 18, 70, 84]) redFlag(p, x, 14, 40, 1.1);
    for (const [y, half, tone] of [[66, 36, -0.4], [57, 27, 0], [48, 18, 0.4]]) p.paint(shape([[48 - half, y - 9], [48 + half, y - 9], [48 + half + 3, y + 1], [48 - half - 3, y + 1]], { round: 0.1 }), INK.sand, { tone, detail: (x, py) => (Math.floor(py) % 5 === 0 ? -0.8 : 0) });
    p.paint(shape([[43, 40], [53, 40], [58, 68], [38, 68]], { round: 0 }), INK.stone, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.9 : 0) });
    xin(p, 56, 40, 1.1, { side: -1 }); person(p, 39, 40, 1.1, INK.black, { hat: INK.bamboo }); seal(p, 47, 27, 0.7);
    line(p, 6, 30, 78, 0.9, INK.han, { hat: INK.iron, spear: true }); line(p, 66, 92, 78, 0.9, INK.han, { hat: INK.iron, spear: true });
    return p;
  },
  // 나루에 늘어선 배
  ferryBoats() {
    const p = sky(INK.dawn, (y) => 1 + y / 28);
    ridge(p, INK.far, 30, 12, 5, 0.3); for (const x of [10, 30, 52, 74]) banner(p, INK.warlord, x, 12, 18); line(p, 4, 92, 33, 0.4, INK.warlord, { spear: true });
    waves(p, INK.water, 34, 0.2);
    for (const [x, y, s] of [[14, 50, 0.8], [38, 48, 0.75], [62, 50, 0.8], [86, 49, 0.75], [26, 62, 1], [56, 63, 1]]) boat(p, x, y, s, 0.1);
    field(p, 68, INK.sand, -0.3);
    xin(p, 80, 72, 1.15, { side: -1 }); person(p, 94, 72, 1, INK.han, { hat: INK.iron });
    for (const [x, y] of [[10, 72], [19, 74], [14, 66]]) p.paint(ellipse(x, y, 4.6, 6), INK.leather, { tone: 0.6 }).paint(limb(x - 4, y - 2, 0.8, x + 4, y - 2, 0.8), INK.bronze, { tone: 0.4 }).paint(limb(x - 4, y + 2, 0.8, x + 4, y + 2, 0.8), INK.bronze, { tone: 0.4 });
    return p;
  },
  // 등불 아래의 지도
  nightMap() {
    const p = room(48, 26);
    p.paint(flat(14, 8, 68, 34), INK.cream, { tone: 0.3 }).paint(limb(13, 7, 1.6, 83, 7, 1.6), INK.leather, { tone: 0.8 }).paint(limb(13, 43, 1.6, 83, 43, 1.6), INK.leather, { tone: 0.8 });
    p.paint(curve([[22, 12], [28, 20], [26, 32], [34, 37], [56, 30], [78, 16], [78, 18], [56, 33], [34, 40], [23, 33], [25, 20], [19, 13]]), INK.water, { tone: 0.5 });
    for (const [x, y] of [[36, 27], [44, 16], [56, 20], [70, 24]]) p.paint(ellipse(x, y, 2, 2), INK.rome, { tone: 0.8 }); p.line(INK.rome, 1, 36, 27, 44, 16, 1).line(INK.rome, 1, 44, 16, 56, 20, 1).line(INK.rome, 1, 56, 20, 70, 24, 1);
    lamp(p, 8, 40); lamp(p, 88, 40);
    xin(p, 34, 74, 1.25); person(p, 62, 74, 1.2, INK.dawn, { hat: INK.black }); person(p, 78, 76, 1.1, INK.han, { hat: INK.iron });
    return p;
  },
  // 수레 두 대가 지나지 못하는 정형 길
  jingxingGorge() {
    const p = sky(INK.night, (y) => 1 + y / 26); moon(p, 50, 10, 5);
    ridge(p, INK.far, 44, 20, 7, -0.4); field(p, 60, INK.sand, -0.8);
    p.paint(shape([[0, 0], [30, 4], [36, 24], [32, 44], [40, 70], [30, 96], [0, 96]], { round: 0.1 }), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x, y * 0.4, 6, 3) - 0.5) * 2 });
    p.paint(shape([[96, 0], [68, 2], [62, 26], [66, 48], [58, 70], [68, 96], [96, 96]], { round: 0.1 }), INK.rock, { tone: -0.6, detail: (x, y) => (cloud(x, y * 0.4, 6, 9) - 0.5) * 2 });
    for (let i = 0; i < 5; i += 1) { const y = 74 - i * 8; const s = 0.85 - i * 0.13; person(p, 49 + (i % 2) * 2 - 1, y, s, INK.han, { hat: INK.iron, spear: true, tone: 0 }); }
    p.paint(curve([[-2, 46], [14, 43], [27, 35], [18, 27], [6, 25], [14, 22], [31, 34], [18, 48], [-2, 52]]), INK.sand, { tone: 0 });
    for (const [x, y] of [[13, 25], [24, 36], [11, 46]]) { rider(p, x, y, 0.5, INK.han, INK.black); redFlag(p, x + 2, y - 22, 14, 0.7); }
    xin(p, 78, 72, 1.2, { side: -1 }); person(p, 64, 74, 1, INK.dawn, { hat: INK.black });
    return p;
  },
  // 강을 등진 진영의 저녁밥
  riverCampDusk() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 24); sun(p, 18, 18, 7);
    ridge(p, INK.rock, 40, 18, 5, -0.3);
    for (let i = 0; i < 9; i += 1) redFlag(p, 6 + i * 10, 12 + (i % 2) * 3, 20, 0.7);
    wall(p, 32, 10, INK.sand, { towers: [], tone: -0.2 });
    waves(p, INK.water, 44, 0.3); glitter(p, 18, 44); field(p, 54, INK.sand, -0.2);
    cauldron(p, 48, 66, 0.95, INK.iron); p.paint(ellipse(48, 67, 8, 2.6), INK.dawn, { tone: 2.4 }); for (let i = 0; i < 3; i += 1) p.paint(ellipse(48 + Math.sin(i * 2) * 3, 44 - i * 6, 3 - i * 0.5, 2.6), INK.snow, { tone: 0.6 - i * 0.2, edge: false });
    xin(p, 28, 70, 1.25); person(p, 10, 70, 1.05, INK.dawn, { hat: INK.black }); person(p, 68, 70, 1.15, INK.han, { hat: INK.iron, skin: INK.tan }); person(p, 82, 70, 1.1, INK.han, { hat: INK.bronze }); person(p, 93, 68, 1, INK.han, { hat: INK.iron });
    return p;
  },
  // 포로를 윗자리에 앉히고 스승으로 모신다
  eastSeatTent() {
    const p = tent(INK.han);
    p.paint(flat(14, 60, 68, 5), INK.rome, { tone: 0.2, detail: (x) => (Math.floor(x) % 6 === 0 ? 0.8 : 0) });
    table(p, 52, 9);
    person(p, 28, 60, 1.35, INK.zhao, { hat: INK.black, face: true }); p.paint(ellipse(28, 60, 11, 4), INK.zhao, { tone: 0.1 });
    p.paint(curve([[56, 60], [60, 44], [68, 42], [74, 58], [70, 63]]), INK.han, { tone: 0.4 }).paint(ellipse(59, 38, 4.8, 5.2), INK.skin, { tone: 0.5 }).paint(ellipse(61, 34, 5, 3.4), INK.bronze, { tone: 0.6 }).paint(limb(62, 47, 1.8, 54, 50, 1.6), INK.han, { tone: 0.6 });
    p.paint(curve([[34, 70], [42, 66], [48, 72], [56, 68], [60, 73], [48, 75]]), INK.leather, { tone: 0.8 });
    person(p, 90, 74, 1.1, INK.han, { hat: INK.iron, spear: true });
    return p;
  },
  // 새벽의 침실에서 인장이 사라진다
  dawnBedchamber() {
    const p = room(64, 18);
    p.paint(flat(54, 6, 18, 20), INK.dawn, { tone: 1.4 }).paint(limb(63, 6, 0.8, 63, 26, 0.8), INK.leather).paint(limb(54, 16, 0.8, 72, 16, 0.8), INK.leather);
    p.paint(limb(22, 16, 1.2, 22, 58, 1.2), INK.leather, { tone: 0.4 }).paint(curve([[18, 14], [48, 12], [50, 20], [36, 18], [25, 26], [23, 46], [18, 46]]), INK.carthage, { tone: -0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.1) });
    p.paint(flat(18, 52, 38, 9), INK.leather, { tone: 0.4 }).paint(curve([[32, 52], [36, 43], [50, 44], [56, 52]]), INK.rome, { tone: 0.2, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.8 : 0.1) });
    p.paint(flat(23, 47, 12, 5), INK.cream, { tone: 0.6 }).paint(ellipse(31, 43, 5, 4.4), INK.skin, { tone: 0.6 }).paint(ellipse(28, 42, 3.8, 4.4), INK.hair, { tone: 0.4 }).line(INK.black, 0, 32, 43, 34, 43, 1);
    person(p, 67, 62, 1.35, INK.black, { hat: INK.bamboo, face: true }); seal(p, 54, 35, 1.1); p.paint(limb(63, 43, 1.8, 56, 40, 1.5), INK.black, { tone: 0.5 });
    person(p, 85, 64, 1.05, INK.han, { hat: INK.iron });
    return p;
  },
  // 임치의 술자리
  qiFeast() {
    const p = court(INK.qi, { throne: false, rug: INK.qi });
    person(p, 48, 52, 1.25, INK.qi, { hat: INK.black, face: true }); table(p, 50, 14);
    for (const x of [39, 48, 57]) p.paint(ellipse(x, 48.4, 2.6, 1.8), INK.bronze, { tone: 1 });
    person(p, 22, 66, 1.2, INK.leaf, { hat: INK.bamboo }); p.paint(limb(27, 54, 1.6, 34, 47, 1.4), INK.leaf, { tone: 0.6 }).paint(shape([[32, 41], [38, 41], [36, 47], [34, 47]], { round: 0.3 }), INK.bronze, { tone: 1 });
    person(p, 74, 66, 1.2, INK.qi, { hat: INK.steel }); p.paint(limb(69, 54, 1.6, 63, 48, 1.4), INK.qi, { tone: 0.6 }).paint(shape([[59, 42], [65, 42], [63, 48], [61, 48]], { round: 0.3 }), INK.bronze, { tone: 1 });
    for (const x of [8, 88]) p.paint(curve([[x - 6, 62], [x - 3, 54], [x + 3, 54], [x + 6, 62], [x + 4, 72], [x - 4, 72]]), INK.leather, { tone: 0.6 }).paint(ellipse(x, 54, 3.4, 1.6), INK.rome, { tone: 0.6 });
    return p;
  },
  // 유수를 사이에 둔 두 진영
  weiRiverCamps() {
    const p = starry(); moon(p, 18, 14, 5);
    ridge(p, INK.night, 40, 12, 6, 0.9); field(p, 42, INK.night, 0.7);
    p.paint(curve([[50, 42], [57, 42], [62, 58], [58, 72], [68, 98], [44, 98], [48, 72], [50, 58]]), INK.water, { tone: -0.1, detail: (x, y) => (Math.floor(y) % 5 === 0 ? 1.2 : 0) });
    for (const [x, y, s] of [[68, 50, 0.7], [84, 54, 0.8]]) tentAt(p, x, y, s, INK.chu); for (const x of [62, 76, 90]) banner(p, INK.chu, x - 4, 24, 24);
    for (const [x, y, s] of [[8, 50, 0.7], [25, 48, 0.65]]) tentAt(p, x, y, s, INK.han);
    // 모래를 채운 자루
    for (let r = 0; r < 3; r += 1) for (let i = 0; i < 4 - r; i += 1) p.paint(ellipse(8 + i * 8 + r * 4, 74 - r * 5, 4.6, 3.2), INK.sand, { tone: 0.4 + r * 0.2 }).dot(INK.leather, 1, 11 + i * 8 + r * 4, 71 - r * 5, 2, 2);
    xin(p, 40, 74, 1.15); person(p, 21, 58, 0.8, INK.han, { hat: INK.iron });
    rider(p, 80, 74, 1.05, INK.chu, INK.black);
    return p;
  },
  // 책상 밑에서 밟힌 발
  footUnderTable() {
    const p = tent(INK.han);
    person(p, 48, 50, 1.45, INK.black, { hat: INK.bamboo, face: true });
    p.paint(flat(26, 44, 44, 5), INK.leather, { tone: 0.9 }).paint(flat(29, 49, 4, 18), INK.leather, { tone: 0.3 }).paint(flat(63, 49, 4, 18), INK.leather, { tone: 0.3 });
    p.paint(flat(40, 40, 16, 6), INK.cream, { tone: 0.8 }).line(INK.black, 1, 43, 42, 53, 42, 1).line(INK.black, 1, 43, 44, 50, 44, 1);
    person(p, 20, 66, 1.3, INK.water, { hat: INK.leaf }); person(p, 78, 66, 1.3, INK.stone, { hat: INK.black });
    p.paint(ellipse(46, 64, 5, 2.6), INK.black, { tone: 0.8 }).paint(limb(26, 61, 1.8, 38, 61, 1.8), INK.water, { tone: 0.2 }).paint(ellipse(41, 61, 4.4, 2.2), INK.leather, { tone: 1 }).paint(limb(72, 61, 1.8, 58, 61, 1.8), INK.stone, { tone: 0.2 }).paint(ellipse(54, 61, 4.4, 2.2), INK.leather, { tone: 1 });
    for (const [x, y] of [[36, 55], [58, 55]]) p.line(INK.rome, 3, x, y, x + 2, y - 3, 1);
    return p;
  },
  // 제나라 왕의 자리와 세 발 솥
  qiThrone() {
    const p = court(INK.qi, { rug: INK.qi });
    xin(p, 48, 60, 1.35, { ink: INK.qi });
    cauldron(p, 22, 76, 1.05); person(p, 74, 76, 1.3, INK.carthage, { hat: INK.leather }); p.paint(limb(69, 62, 1.8, 60, 54, 1.5), INK.carthage, { tone: 0.6 });
    return p;
  },
  // 밥 한 그릇의 값
  goldForRice() {
    const p = court(INK.han, { throne: false });
    xin(p, 32, 62, 1.35, { side: -1 }); person(p, 64, 64, 1.2, INK.water, { hat: INK.cream, skin: INK.tan, face: true });
    p.paint(flat(40, 54, 18, 10), INK.leather, { tone: 0.6 }).paint(limb(39, 54, 1.2, 59, 54, 1.2), INK.bronze, { tone: 0.8 });
    for (let r = 0; r < 3; r += 1) for (let i = 0; i < 4 - r; i += 1) p.paint(ellipse(43 + i * 4 + r * 2, 52 - r * 3, 2.6, 1.8), INK.yellow, { tone: 1 });
    person(p, 86, 74, 1.3, INK.leather, { hat: INK.hair, skin: INK.tan }); person(p, 12, 74, 1.1, INK.stone, { hat: INK.black });
    return p;
  },
  // 두 벗과 등불 하나
  friendsLamp() {
    const p = room(48, 38);
    p.paint(flat(38, 12, 20, 18), INK.night, { tone: 0.6 }).paint(ellipse(50, 19, 4, 4), INK.cream, { tone: 1.6 }); for (const x of [38, 48, 57]) p.paint(limb(x, 11, 0.8, x, 31, 0.8), INK.leather, { tone: 0.2 });
    table(p, 60, 12); p.paint(ellipse(48, 58, 4, 1.8), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 52, 2.4, 5), INK.dawn, { tone: 2.6 });
    for (const x of [41, 55]) p.paint(ellipse(x, 58, 2.4, 1.6), INK.snow, { tone: 0.8 });
    xin(p, 24, 68, 1.4); person(p, 72, 68, 1.4, INK.chu, { hat: INK.hair, face: true });
    p.paint(limb(88, 34, 1.2, 84, 66, 1.2), INK.steel, { tone: 0.6 }).paint(limb(83, 62, 1.6, 89, 63, 1.6), INK.bronze, { tone: 0.8 });
    return p;
  },
  // 묶여 가는 수레
  boundCart() {
    const p = sky(INK.stone, (y) => 1.4 + y / 34);
    ridge(p, INK.far, 40, 16, 8, 0.2); field(p, 48, INK.sand, -0.3); waves(p, INK.far, 44, 0.2); field(p, 54, INK.sand, -0.2);
    for (const x of [6, 24]) banner(p, INK.han, x, 16, 38);
    rider(p, 20, 68, 1, INK.han, INK.horse); rider(p, 88, 60, 0.7, INK.han, INK.black);
    p.paint(flat(38, 52, 36, 5), INK.leather, { tone: 0.6 }); for (let i = 0; i < 7; i += 1) p.paint(limb(40 + i * 5.4, 28, 0.8, 40 + i * 5.4, 53, 0.8), INK.leather, { tone: 0.8 }); 
    xin(p, 57, 53, 1.1); p.paint(limb(51, 42, 1, 63, 43, 1), INK.cream, { tone: 0.8 }).paint(limb(51, 46, 1, 63, 47, 1), INK.cream, { tone: 0.8 });
    p.paint(limb(38, 28, 1.4, 74, 28, 1.4), INK.leather, { tone: 1 }); for (const x of [46, 67]) { p.paint(ellipse(x, 62, 8, 8), INK.leather, { tone: 0.3 }).paint(ellipse(x, 62, 5.6, 5.6), INK.black, { tone: -0.4, edge: false }); for (let i = 0; i < 3; i += 1) { const t = (i * Math.PI) / 3; p.paint(limb(x - Math.cos(t) * 6, 62 - Math.sin(t) * 6, 0.8, x + Math.cos(t) * 6, 62 + Math.sin(t) * 6, 0.8), INK.leather, { tone: 0.8 }); } }
    p.paint(limb(38, 56, 1.2, 28, 60, 1), INK.leather, { tone: 0.6 });
    return p;
  },
  // 한가로운 물음
  innerPalaceTalk() {
    const p = sky(INK.water, (y) => 1.8 + y / 36);
    ridge(p, INK.far, 30, 10, 4, 0.5); hall(p, 48, 48, 1.05); paving(p, 48, INK.stone, 0.2);
    willow(p, 6, 58, 0.85); pine(p, 88, 58, 0.8);
    person(p, 36, 72, 1.4, INK.yellow, { hat: INK.black, face: true }); person(p, 62, 72, 1.4, INK.han, { hat: INK.black, face: true });
    p.paint(limb(41, 58, 1.7, 48, 55, 1.4), INK.yellow, { tone: 0.6 });
    return p;
  },
  // 뜰에서 맞잡은 손
  courtyardHands() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 24);
    wall(p, 30, 18, INK.stone, { towers: [], tone: -0.2 }); gate(p, 82, 48, 0.55, -0.4); field(p, 48, INK.grass, -0.6);
    pine(p, 12, 60, 1.25); p.paint(curve([[20, 100], [34, 68], [58, 58], [76, 48], [86, 48], [70, 64], [78, 100]]), INK.sand, { tone: 0 });
    person(p, 38, 68, 1.45, INK.han, { hat: INK.black, face: true }); person(p, 62, 68, 1.4, INK.leaf, { hat: INK.iron, face: true });
    p.paint(limb(43, 54, 1.8, 51, 52, 1.6), INK.han, { tone: 0.6 }).paint(limb(57, 54, 1.8, 51, 52, 1.6), INK.leaf, { tone: 0.6 }).paint(ellipse(50.5, 52, 2.6, 2.2), INK.skin, { tone: 0.8 });
    for (let i = 0; i < 9; i += 1) p.paint(ellipse(noise(i, 1, 5) * 90, 10 + noise(i, 2, 5) * 60, 1.4, 0.8, i * 30), INK.dawn, { tone: 0.8 });
    return p;
  },
  // 장락궁의 종을 매단 방
  bellRoom() {
    const p = room(48, 30, INK.stone);
    p.paint(limb(12, 8, 2.4, 84, 8, 2.4), INK.rome, { tone: 0.2 }); for (const x of [13, 83]) p.paint(limb(x, 8, 2.2, x, 64, 2.2), INK.rome, { tone: 0 });
    p.paint(limb(48, 8, 1.4, 48, 14, 1.4), INK.iron, { tone: 0.8 }).paint(curve([[37, 16], [59, 16], [64, 44], [55, 42], [48, 47], [41, 42], [32, 44]]), INK.bronze, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 8 === 0 ? -1 : 0.1) });
    for (let r = 0; r < 2; r += 1) for (const x of [40, 45, 51, 56]) p.paint(ellipse(x, 22 + r * 7, 1.6, 1.6), INK.bronze, { tone: 1.2 });
    for (const [x, h, w] of [[23, 13, 5], [73, 13, 5]]) p.paint(curve([[x - w, 11], [x + w, 11], [x + w + 2, 11 + h], [x, 11 + h + 2], [x - w - 2, 11 + h]]), INK.bronze, { tone: 0 });
    person(p, 48, 72, 1.2, INK.han, { hat: INK.black, tone: 0 }); for (const x of [28, 68]) person(p, x, 74, 1.25, INK.black, { hat: INK.iron, spear: true, tone: 0 });
    person(p, 88, 66, 1.05, INK.carthage, { hat: INK.bronze });
    lamp(p, 6, 48);
    return p;
  },
  // 만 집이 들어설 언덕의 무덤
  mothersTomb() {
    const p = sky(INK.water, (y) => 1.8 + y / 30);
    ridge(p, INK.far, 44, 8, 4, 0.5); field(p, 48, INK.grass, 0.1);
    for (const [x, y, s] of [[6, 52, 0.4], [16, 56, 0.45], [82, 52, 0.4], [91, 56, 0.45], [74, 58, 0.45]]) hut(p, x, y, s);
    p.paint(curve([[12, 74], [30, 54], [48, 46], [66, 54], [86, 74]]), INK.grass, { tone: 0.4, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 1.4 });
    p.paint(curve([[32, 50], [38, 36], [48, 31], [58, 36], [64, 50]]), INK.grass, { tone: 0.8, detail: (x, y) => (cloud(x, y, 6, 5) - 0.5) * 1.4 }).paint(shape([[45, 38], [51, 38], [51, 52], [45, 52]], { round: 0.2 }), INK.stone, { tone: 0.6 });
    pine(p, 24, 58, 0.9); pine(p, 72, 58, 0.85);
    person(p, 38, 70, 1.15, INK.black, { hat: INK.black }); p.paint(flat(42, 56, 6, 4), INK.bamboo, { tone: 0.8 }); person(p, 58, 70, 1.05, INK.leather, { hat: INK.snow, skin: INK.tan });
    reeds(p, 2, 82, 5);
    return p;
  },
};
