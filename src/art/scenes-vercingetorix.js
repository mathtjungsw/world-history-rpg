import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, shape } from './pixels.js';
import { banner, flakes, hut, ridge, sky, starry, waves } from './scene-parts.js';
import { field, fire, person, sun, wall, woods } from './scenes-hellas.js';
import { palisade, tower } from './scenes-rome.js';
import { rider } from './scenes-steppe.js';
import { lamp, line } from './scenes-tang.js';
import { flat } from './terrain.js';

// 베르킨게토릭스 편의 배경. 갈리아의 집과 성, 로마의 벽은 『갈리아 원정기』의 설명과 발굴된 자취를 참고한 게임용 각색이다. 대화창에 가리지 않게 중요한 것은 위쪽에 둔다.

const chief = (p, x, y, size, ink, hat = INK.ginger, more = {}) => person(p, x, y, size, ink, { hat, skin: INK.pale, ...more });
// 연기 한 줄기
const smoke = (p, x, y, size) => { for (let i = 0; i < 5; i += 1) p.paint(ellipse(x + i * 2.4 * size + (i % 2 ? 2 : -1) * size, y - i * 6 * size, (3 + i * 1.3) * size, (3 + i) * size), INK.iron, { tone: -0.8 + i * 0.3, edge: false }); };
// 손을 입에 모으고 외치는 사람
function shouter(p, x, y, size, ink) {
  chief(p, x, y, size, ink);
  p.paint(limb(x + 4 * size, y - 15 * size, 1.5 * size, x + 7 * size, y - 21 * size, 1.4 * size), INK.pale, { tone: 0.6 });
  if (size > 0.6) for (const [r, h] of [[9, 1.5], [13, 3], [17, 4.5]]) p.line(INK.cream, 4, x + r * size, y - (23 + h) * size, x + (r + 1.6) * size, y - 23 * size, 1).line(INK.cream, 4, x + (r + 1.6) * size, y - 23 * size, x + r * size, y - (23 - h) * size, 1);
}

export const VERCINGETORIX = {
  // 들에서 들로 외쳐 전하는 소식
  shoutFields() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 30);
    sun(p, 78, 16);
    ridge(p, INK.leaf, 40, 18, 15, 0.2);
    field(p, 40, INK.grass, 0.1);
    p.paint(flat(0, 60, SIZE, 36), INK.yellow, { tone: 0.1, detail: (x, y) => (Math.floor(x + Math.sin(y * 0.5) * 2) % 4 === 0 ? -1 : 0.3) });
    for (const [x, y, s, ink] of [[88, 44, 0.5, INK.leaf], [68, 50, 0.75, INK.rome], [42, 58, 1, INK.gaul]]) shouter(p, x, y, s, ink);
    hut(p, 12, 50, 0.6);
    chief(p, 17, 74, 1.5, INK.leather, INK.sand);
    p.paint(limb(24, 53, 2, 30, 45, 1.8), INK.pale, { tone: 0.6 });
    return p;
  },
  // 여섯 자 쌓인 눈을 치우고 산을 넘는 로마군
  snowPass() {
    const p = sky(INK.far, (y) => 1.4 + y / 34);
    ridge(p, INK.far, 46, 34, 6, 0.4);
    p.paint(curve([[-4, 100], [-4, 26], [14, 16], [32, 34], [42, 58], [40, 100]]), INK.snow, { tone: -0.2, detail: (x, y) => (cloud(x, y, 9, 5) - 0.5) * 2 });
    p.paint(curve([[100, 100], [100, 18], [82, 12], [64, 34], [56, 58], [60, 100]]), INK.snow, { tone: -0.7, detail: (x, y) => (cloud(x, y, 9, 8) - 0.5) * 2 });
    p.paint(shape([[45, 40], [53, 40], [68, 100], [30, 100]], { round: 0 }), INK.stone, { tone: -0.4, detail: (x, y) => (cloud(x, y, 5, 3) - 0.5) * 2 });
    for (const [x, y, s] of [[49, 43, 0.3], [47, 49, 0.42], [53, 52, 0.46], [47, 60, 0.62], [55, 66, 0.72]]) person(p, x, y, s, INK.rome, { hat: INK.bronze, spear: true });
    banner(p, INK.rome, 42, 58, 24);
    for (const x of [34, 64]) p.paint(limb(x, 74, 1.1, x + 5, 56, 1.1), INK.leather, { tone: 0.6 });
    flakes(p, 90, 11);
    return p;
  },
  // 우두머리들의 모임. 무기를 두드려 뜻을 보인다
  councilRing() {
    const p = starry();
    ridge(p, INK.night, 40, 14, 12, 0.5);
    woods(p, [[8, 46, 0.9], [88, 46, 0.9], [24, 42, 0.6], [74, 42, 0.6]], 1.2);
    field(p, 42, INK.grass, -1.3);
    p.paint(ellipse(48, 56, 30, 12), INK.dawn, { tone: -0.6, edge: false });
    for (const [x, y, ink, hat] of [[22, 46, INK.leaf, INK.sand], [34, 43, INK.leather, INK.iron], [62, 43, INK.rome, INK.hair], [74, 46, INK.hide, INK.ginger]]) chief(p, x, y, 0.8, ink, hat, { spear: true });
    p.paint(flat(38, 50, 20, 7), INK.rock, { tone: 0.2 });
    chief(p, 48, 52, 1.35, INK.gaul, INK.steel);
    p.paint(limb(45, 20, 1.7, 40, 13, 0.7), INK.cream, { tone: 1 }).paint(limb(51, 20, 1.7, 56, 13, 0.7), INK.cream, { tone: 1 });
    fire(p, 24, 62, 0.7); fire(p, 72, 62, 0.7);
    for (const [x, ink, hat] of [[10, INK.gaul, INK.iron], [28, INK.leather, INK.ginger], [68, INK.leaf, INK.hair], [86, INK.hide, INK.sand]]) chief(p, x, 86, 1.2, ink, hat, { spear: true });
    return p;
  },
  // 하루에 태운 스무 마을
  villagesBurning() {
    const p = sky(INK.night, (y) => -0.2 + y / 26);
    for (const [x, y, s] of [[14, 34, 0.7], [40, 30, 0.5], [60, 32, 0.6], [82, 28, 0.9]]) smoke(p, x, y, s);
    ridge(p, INK.leaf, 46, 14, 19, -1.6);
    field(p, 44, INK.grass, -1.5);
    for (const [x, y, s] of [[16, 46, 0.42], [38, 42, 0.3], [58, 44, 0.36], [80, 46, 0.5], [30, 56, 0.6], [70, 60, 0.75]]) { p.paint(ellipse(x, y, 13 * s, 4 * s), INK.dawn, { tone: 0.2, edge: false }); hut(p, x, y, s); fire(p, x, y - 7 * s, s * 0.85); }
    chief(p, 18, 88, 1.35, INK.gaul, INK.steel);
    chief(p, 34, 90, 1.2, INK.leather, INK.sand);
    return p;
  },
  // 아바리쿰의 성문을 막아선 여인들
  avaricumGate() {
    const p = starry();
    wall(p, 26, 26, INK.rock, { towers: [18, 70], tone: -0.7 });
    for (let y = 32; y < 50; y += 6) for (let x = 2; x < SIZE; x += 7) p.dot(INK.leather, 2, x, y, 3, 2);
    p.paint(flat(37, 30, 22, 24), INK.black, { tone: 0.4 }).paint(flat(34, 27, 28, 4), INK.leather, { tone: 0.2 });
    field(p, 52, INK.sand, -1.2);
    for (const x of [30, 66]) fire(p, x, 40, 0.4);
    for (const [x, ink, hat] of [[37, INK.rome, INK.ginger], [48, INK.gaul, INK.sand], [59, INK.leaf, INK.hair]]) { chief(p, x, 57, 0.85, ink, hat); for (const side of [-1, 1]) p.paint(limb(x + side * 3, 46, 1.2, x + side * 7, 43, 1), INK.pale, { tone: 0.4 }); }
    line(p, 18, 80, 88, 1.25, INK.leather, { hat: INK.iron, spear: true });
    return p;
  },
  // 끊어진 다리와 두 강가의 불
  brokenBridge() {
    const p = sky(INK.dawn, (y) => 1 + y / 30);
    ridge(p, INK.leaf, 34, 16, 9, -0.2);
    field(p, 34, INK.grass, -0.4);
    for (const [x, s] of [[12, 0.5], [30, 0.5], [70, 0.5], [86, 0.5]]) { person(p, x, 40, s, INK.rome, { hat: INK.bronze, spear: true }); }
    banner(p, INK.rome, 50, 40, 18);
    waves(p, INK.water, 42, 0);
    for (const [x, y, h] of [[40, 48, 6], [54, 48, 6], [37, 56, 5], [58, 56, 5], [32, 70, 12], [64, 70, 12]]) p.paint(limb(x, y + h, 1.5, x, y, 1.3), INK.leather, { tone: 0.2 });
    p.paint(shape([[41, 41], [54, 41], [56, 49], [47, 47], [39, 50]], { round: 0.1 }), INK.leather, { tone: 0.6, detail: (x, y) => (Math.floor(y) % 3 === 0 ? -1 : 0) });
    p.paint(flat(0, 74, SIZE, 22), INK.grass, { tone: -0.6, detail: (x, y) => (cloud(x, y, 6, 2) - 0.5) * 2 });
    p.paint(shape([[32, 68], [44, 72], [52, 67], [64, 70], [70, 84], [26, 84]], { round: 0.1 }), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1 : 0) });
    rider(p, 16, 80, 0.9, INK.gaul, INK.cream); rider(p, 80, 82, 0.9, INK.gaul, INK.leather);
    return p;
  },
  // 비브락테의 나무 홀
  bibracteHall() {
    const p = sky(INK.leather, () => 0.4);
    p.paint(flat(0, 0, SIZE, 58), INK.leather, { tone: -1, detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0) });
    for (const x of [6, 30, 66, 90]) p.paint(limb(x, 60, 3.4, x, 0, 3), INK.leather, { tone: 0.6 });
    p.paint(limb(0, 10, 3, 96, 10, 3), INK.leather, { tone: 0.4 });
    for (const [x, ink] of [[18, INK.gaul], [48, INK.gaul], [78, INK.rome]]) p.paint(ellipse(x, 24, 8, 8), ink, { tone: 0.4 }).paint(ellipse(x, 24, 5.4, 5.4), INK.bronze, { tone: 0.2 }).paint(ellipse(x, 24, 2, 2), INK.bronze, { tone: 1.2 });
    p.paint(flat(0, 56, SIZE, 40), INK.sand, { tone: -0.8, detail: (x, y) => (cloud(x, y, 6, 6) - 0.5) * 1.6 });
    lamp(p, 22, 46); lamp(p, 74, 46);
    for (const [x, y, s, ink, hat] of [[36, 60, 0.95, INK.leather, INK.sand], [48, 58, 1.1, INK.gaul, INK.steel], [60, 60, 0.95, INK.leaf, INK.leather], [10, 84, 1.25, INK.rome, INK.iron], [28, 88, 1.25, INK.hide, INK.ginger], [68, 88, 1.25, INK.gaul, INK.hair], [86, 84, 1.25, INK.leather, INK.sand]]) chief(p, x, y, s, ink, hat);
    return p;
  },
  // 이어지지 않은 벽의 틈으로 떠나는 기병
  ridersLeaving() {
    const p = starry();
    p.paint(ellipse(16, 14, 5, 5), INK.cream, { tone: 1.2 });
    p.paint(curve([[40, 50], [52, 34], [66, 26], [84, 26], [100, 36], [100, 56]]), INK.rock, { tone: -1.2 });
    wall(p, 24, 6, INK.stone, { towers: [70, 86], from: 66, to: 94, tone: -0.8 });
    field(p, 46, INK.grass, -1.6);
    for (const [x, y, s, coat] of [[16, 46, 0.32, INK.leather], [26, 49, 0.4, INK.iron], [38, 53, 0.5, INK.cream], [54, 58, 0.62, INK.leather]]) rider(p, x, y, s, INK.gaul, coat);
    palisade(p, 0, 62, 26, 12, -1); palisade(p, 68, 62, 28, 12, -1);
    tower(p, 10, 70, 0.7, -0.8); tower(p, 86, 70, 0.7, -0.8);
    chief(p, 48, 88, 1.35, INK.gaul, INK.steel);
    return p;
  },
  // 두 벽 사이에 남겨진 사람들
  betweenWalls() {
    const p = sky(INK.iron, (y) => 0.6 + y / 40);
    p.paint(curve([[14, 34], [24, 20], [40, 14], [60, 14], [74, 20], [84, 34]]), INK.rock, { tone: -0.6 });
    wall(p, 10, 8, INK.stone, { towers: [36, 60], from: 32, to: 66, tone: -0.4 });
    field(p, 32, INK.grass, -1);
    for (const [x, y, s, ink, hat] of [[22, 52, 0.75, INK.leather, INK.silver], [34, 50, 0.8, INK.hide, INK.ginger], [41, 52, 0.45, INK.cream, INK.sand], [52, 51, 0.8, INK.iron, INK.silver], [64, 52, 0.78, INK.leather, INK.hair], [70, 53, 0.42, INK.cream, INK.ginger]]) chief(p, x, y, s, ink, hat);
    p.paint(flat(0, 60, SIZE, 6), INK.black, { tone: 0.6 });
    for (const x of [8, 48, 88]) tower(p, x, 84, 0.8, -0.2);
    palisade(p, 0, 74, SIZE, 12, -0.3);
    return p;
  },
  // 언덕을 덮은 구원군
  reliefHills() {
    const p = sky(INK.water, (y) => 2 + y / 34);
    ridge(p, INK.far, 34, 16, 5, 0.6);
    p.paint(curve([[-4, 60], [-4, 34], [18, 24], [44, 32], [66, 22], [100, 34], [100, 60]]), INK.grass, { tone: 0.1 });
    for (let row = 0; row < 4; row += 1) for (let i = 0; i < 15; i += 1) {
      const x = 3 + i * 6.4 + (row % 2) * 3, y = 33 + row * 5 + Math.sin(x / 9) * 2.4;
      p.dot(INK.gaul, row % 2 ? 2 : 3, Math.round(x), Math.round(y), 3, 3).dot(INK.ginger, 3, Math.round(x), Math.round(y - 2), 2, 2).line(INK.steel, 3, x + 3, y + 2, x + 3, y - 5, 1);
    }
    for (const x of [16, 40, 62, 84]) banner(p, INK.gaul, x, 34, 18);
    field(p, 56, INK.grass, -0.5);
    palisade(p, 0, 62, SIZE, 7, -0.2);
    for (const x of [20, 72]) tower(p, x, 70, 0.5, 0);
    for (const [x, ink] of [[14, INK.leather], [82, INK.gaul]]) { chief(p, x, 92, 1.3, ink); p.paint(limb(x + 5, 73, 2, x + 9, 62, 1.8), INK.pale, { tone: 0.6 }); }
    return p;
  },
  // 창 하나 없는 감옥
  romanCell() {
    const p = sky(INK.black, () => 0.5);
    p.paint(flat(0, 0, SIZE, SIZE), INK.stone, { tone: -1.6, detail: (x, y) => (Math.floor(y) % 9 === 0 || (Math.floor(x) + Math.floor(y / 9) * 7) % 16 === 0 ? -1 : 0) });
    p.paint(ellipse(48, 6, 9, 5), INK.dawn, { tone: 0.8 });
    p.paint(shape([[41, 8], [55, 8], [70, 62], [26, 62]], { round: 0 }), INK.stone, { tone: -0.2, edge: false, detail: (x, y) => (Math.floor(y) % 9 === 0 || (Math.floor(x) + Math.floor(y / 9) * 7) % 16 === 0 ? -1 : 0) });
    p.paint(ellipse(48, 63, 24, 6), INK.stone, { tone: 0.4, edge: false });
    // 벽에 기대 앉은 사람
    p.paint(curve([[38, 62], [40, 46], [48, 41], [56, 46], [58, 62]]), INK.hide, { tone: 0.2 }).paint(limb(42, 60, 4, 62, 60, 3.4), INK.leather, { tone: 0.2 });
    p.paint(ellipse(48, 38, 7, 9), INK.ginger, { tone: 0 }).paint(ellipse(49, 36, 5, 6), INK.pale, { tone: 0.6 }).paint(curve([[44, 38], [54, 38], [53, 49], [49, 52], [45, 48]]), INK.ginger, { tone: 0.6 });
    p.dot(INK.black, 0, 47, 35, 1, 1).dot(INK.black, 0, 51, 35, 1, 1);
    for (const [a, b] of [[[58, 58], [68, 52]], [[68, 52], [78, 46]]]) p.paint(limb(...a, 1.2, ...b, 1.2), INK.iron, { tone: 0.6 });
    p.paint(ellipse(79, 45, 3, 3), INK.iron, { tone: 0.8 });
    p.paint(ellipse(24, 64, 5, 2.4), INK.leather, { tone: 0.6 });
    return p;
  },
};
