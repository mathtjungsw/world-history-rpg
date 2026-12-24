import { INK } from './palette.js';
import { horseBody, horseHead } from './people.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape, foliage } from './pixels.js';
import { banner, camp, flakes, glitter, hut, ridge, ship, sky, starry, tent, waves } from './scene-parts.js';
import { column, court, field, fire, house, palm, paving, person, temple, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { FULL, flat } from './terrain.js';

// 카이사르 편의 배경. 건물의 모양은 남은 유적과 『갈리아 원정기』의 설명을 참고했으나 모두 게임용 각색이다.

const plank = (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.1);

// 끝을 깎은 통나무 울타리
export function palisade(p, x, y, width, height, tone = 0) {
  for (let i = 0; i < width; i += 4) p.paint(shape([[x + i, y + height], [x + i, y + 3], [x + i + 2, y], [x + i + 4, y + 3], [x + i + 4, y + height]], { round: 0.1 }), INK.leather, { tone: tone + (i % 8 ? 0.3 : 0) });
}

// 나무로 짠 망루
export function tower(p, x, y, size, tone = 0, team = INK.rome) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const dx of [-7, 7]) p.paint(limb(...at(dx, 0), 1.5 * size, ...at(dx * 0.8, -26), 1.4 * size), INK.leather, { tone });
  p.line(INK.leather, 3, ...at(-7, -2), ...at(6, -16), 1).line(INK.leather, 3, ...at(7, -2), ...at(-6, -16), 1);
  p.paint(flat(x - 9 * size, y - 28 * size, 18 * size, 8 * size), INK.leather, { tone: tone + 0.4, detail: plank }).paint(shape([at(-10, -30), at(0, -38), at(10, -30)], { round: 0.2 }), team, { tone: tone + 0.2 });
}

const toga = (p, x, y, size, { stripe = INK.rome, ...more } = {}) => {
  person(p, x, y, size, INK.cream, { robe: true, wear: () => p.paint(limb(x + 3 * size, y - 16 * size, 0.9 * size, x - 4 * size, y - 3 * size, 0.9 * size), stripe, { tone: 0.4 }), ...more });
};

// 기둥 위의 신전과 연단이 있는 광장
function square(p, dark = 0) {
  temple(p, 26, 62, 0.72, INK.rome, dark);
  temple(p, 76, 60, 0.56, INK.sea, dark - 0.2);
  p.paint(flat(44, 34, 16, 26), INK.stone, { tone: dark - 0.3 }).paint(shape([[42, 34], [52, 28], [62, 34]], { round: 0.2 }), INK.tribe, { tone: dark - 0.2 }).paint(flat(49, 44, 6, 16), INK.leather, { tone: dark - 1 });
  paving(p, 62, INK.sand, dark);
  return p;
}

export const ROMAN = {
  forum() {
    const p = square(sky(INK.water, (y) => 2.6 + y / 40));
    p.paint(flat(34, 66, 30, 10), INK.stone, { tone: 0.4 });
    for (const x of [38, 46, 54]) p.paint(shape([[x, 68], [x + 5, 71], [x, 74]], { round: 0.2 }), INK.bronze, { tone: 0.6 });
    toga(p, 49, 66, 0.8);
    for (const [x, y] of [[20, 80], [32, 86], [66, 84], [78, 80], [50, 91]]) toga(p, x, y, 0.75, { hat: x % 3 ? INK.hair : INK.silver });
    return p;
  },
  // 계단식 의자가 마주 보는 원로원
  senate() {
    const p = new Pixels();
    p.paint(FULL, INK.stone, { tone: -1.3, detail: (x, y) => 1.4 - Math.hypot(x - 48, y - 40) / 28 });
    for (const x of [16, 32, 64, 80]) column(p, x, 10, 34, 1);
    p.paint(flat(41, 14, 14, 30), INK.leather, { tone: -0.8 }).paint(ellipse(48, 22, 5, 5), INK.bronze, { tone: 0.8 });
    paving(p, 46, INK.cream, -0.6);
    for (let row = 0; row < 3; row += 1) for (const side of [-1, 1]) {
      const x = 48 + side * (22 + row * 10);
      p.paint(shape([[x - 6, 48 + row * 9], [x + 6, 48 + row * 9], [x + 10 * side + 6, 58 + row * 11], [x + 10 * side - 6, 58 + row * 11]], { round: 0.1 }), INK.stone, { tone: 0.3 - row * 0.2 });
      toga(p, x, 56 + row * 9, 0.62 + row * 0.12, { hat: (row + side) % 2 ? INK.silver : INK.leather });
    }
    toga(p, 48, 74, 0.95);
    return p;
  },
  // 등불을 켠 밤의 안뜰
  domus() {
    const p = starry();
    p.paint(flat(0, 24, SIZE, 44), INK.rome, { tone: -1.6, detail: (x) => (Math.floor(x) % 16 === 0 ? -0.8 : 0) });
    p.paint(flat(0, 18, SIZE, 7), INK.tribe, { tone: -1, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0) });
    p.paint(flat(38, 32, 20, 36), INK.night, { tone: 0.2 });
    for (const x of [12, 32, 64, 84]) column(p, x, 26, 40, 1, INK.cream, -0.8);
    paving(p, 68, INK.stone, -1);
    p.paint(shape([[30, 76], [66, 76], [76, 90], [20, 90]], { round: 0.1 }), INK.water, { tone: -0.8 });
    glitter(p, 48, 76);
    for (const x of [22, 74]) p.paint(limb(x, 52, 1.2, x, 72, 1.6), INK.bronze, { tone: 0.4 }).paint(ellipse(x, 50, 4, 2), INK.bronze, { tone: 0.8 }).paint(ellipse(x, 45, 2.4, 5), INK.dawn, { tone: 2.6 });
    return p;
  },
  romanCamp: () => camp(INK.rome),
  romanTent: () => tent(INK.rome),
  // 언덕 위 돌과 통나무로 쌓은 갈리아의 성
  gaulTown() {
    const p = sky(INK.far, (y) => 2 + y / 34);
    ridge(p, INK.far, 50, 22, 12, 0.6);
    p.paint(curve([[-4, 100], [6, 66], [24, 50], [48, 46], [72, 50], [90, 66], [100, 100]]), INK.grass, { tone: -0.3, detail: (x, y) => (cloud(x, y, 9, 4) - 0.5) * 2 });
    for (const [x, y, size] of [[34, 50, 0.6], [62, 50, 0.6], [48, 47, 0.8]]) hut(p, x, y, size);
    wall(p, 52, 10, INK.rock, { towers: [24, 72], from: 18, to: 78 });
    for (let x = 20; x < 78; x += 6) p.dot(INK.leather, 1, x, 57, 3, 3);
    p.paint(shape([[44, 62], [52, 62], [68, 98], [28, 98]], { round: 0 }), INK.sand, { tone: -0.6 });
    woods(p, [[8, 90, 1.1], [88, 92, 1.2], [80, 78, 0.8]]);
    banner(p, INK.gaul, 47, 26, 24);
    return p;
  },
  // 참나무 숲의 드루이드
  druidWood() {
    const p = sky(INK.leaf, (y) => 0.6 + y / 40);
    woods(p, [[18, 58, 0.9], [40, 52, 0.8], [60, 54, 0.9], [82, 58, 1]], 1);
    field(p, 58, INK.leaf, -0.2);
    p.paint(limb(48, 76, 8, 48, 30, 6), INK.leather, { tone: -0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0) });
    for (const [x, y, r] of [[30, 22, 15], [48, 14, 18], [66, 22, 15], [40, 30, 11], [58, 30, 11]]) p.paint(ellipse(x, y, r, r * 0.8), INK.leaf, { tone: 0.4, detail: (px, py) => (foliage(px, py, 5) - 0.5) * 2 });
    person(p, 30, 88, 1, INK.cream, { hat: INK.silver, face: true });
    person(p, 66, 88, 1, INK.gaul, { hat: INK.ginger, face: true });
    return p;
  },
  // 눈 덮인 겨울 진영
  winterCamp() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.snow, 52, 24, 8, -0.8);
    p.paint(flat(0, 54, SIZE, 42), INK.snow, { tone: -0.3, detail: (x, y) => (cloud(x, y, 10, 3) - 0.5) * 1.8 });
    for (const [x, y] of [[36, 58], [60, 58]]) hut(p, x, y, 0.7);
    tower(p, 14, 74, 0.9);
    tower(p, 82, 74, 0.9);
    palisade(p, 0, 66, SIZE, 14, -0.2);
    p.paint(flat(0, 79, SIZE, 4), INK.snow, { tone: 0.4 });
    flakes(p, 60, 4);
    return p;
  },
  // 열흘 만에 놓은 라인강의 다리
  rhineBridge() {
    const p = sky(INK.water, (y) => 2.2 + y / 34);
    ridge(p, INK.leaf, 44, 20, 14, -0.4);
    waves(p, INK.water, 44, 0);
    for (let i = 0; i < 5; i += 1) {
      const y = 48 + i * 9;
      const half = 9 + i * 5;
      for (const side of [-1, 1]) p.paint(limb(48 + side * half, y, 1 + i * 0.3, 48 + side * (half + 6 + i), y + 13 + i * 2, 1.2 + i * 0.3), INK.leather, { tone: 0.2 });
    }
    p.paint(shape([[41, 42], [55, 42], [82, 100], [14, 100]], { round: 0 }), INK.leather, { tone: 0.6, detail: (x, y) => (Math.floor(y) % Math.max(3, Math.floor((y - 30) / 9)) === 0 ? -1 : 0) });
    for (const [x, y, size] of [[45, 54, 0.45], [52, 56, 0.45], [42, 68, 0.65], [54, 70, 0.65]]) person(p, x, y, size, INK.rome, { hat: INK.bronze, spear: true });
    banner(p, INK.rome, 47, 60, 22);
    return p;
  },
  // 바깥 바다로 나선 배들
  oceanFleet() {
    const p = sky(INK.far, (y) => 1.6 + y / 34);
    waves(p, INK.sea, 44, -0.2);
    for (const [x, y, size] of [[16, 54, 0.24], [78, 52, 0.2], [60, 60, 0.32]]) ship(p, 'trireme', INK.rome, x, y, size);
    ship(p, 'quinquereme', INK.gaul, 24, 74, 0.44);
    return ship(p, 'trireme', INK.rome, 62, 90, 0.62, true);
  },
  // 바다에서 본 브리타니아의 흰 벼랑
  britain() {
    const p = sky(INK.far, (y) => 2 + y / 30);
    p.paint(curve([[-4, 60], [-4, 24], [14, 20], [30, 25], [50, 19], [70, 26], [100, 20], [100, 60]]), INK.snow, { tone: -0.2, detail: (x, y) => (cloud(x * 2, y * 0.5, 8, 6) - 0.5) * 2.4 });
    p.paint(curve([[-4, 26], [14, 18], [30, 23], [50, 17], [70, 24], [100, 18], [100, 25], [70, 29], [50, 23], [30, 29], [14, 24], [-4, 30]]), INK.grass, { tone: 0 });
    for (const x of [16, 34, 52, 74]) p.paint(limb(x, 13, 0.6, x, 23, 0.6), INK.leather, { tone: 0.6 }).paint(ellipse(x + 2, 20, 1.6, 3), INK.gaul, { tone: 0.6 });
    waves(p, INK.sea, 58, 0);
    ship(p, 'trireme', INK.rome, 22, 72, 0.32);
    return ship(p, 'trireme', INK.rome, 62, 90, 0.6, true);
  },
  // 안팎으로 두른 포위 벽에 갇힌 알레시아
  alesia() {
    const p = sky(INK.dawn, (y) => 1 + y / 26);
    ridge(p, INK.far, 44, 18, 9, 0.4);
    p.paint(curve([[14, 62], [24, 42], [40, 34], [60, 34], [74, 42], [84, 62]]), INK.rock, { tone: -0.2, detail: (x, y) => (cloud(x * 1.4, y * 0.6, 10, 8) - 0.5) * 2.4 });
    wall(p, 31, 7, INK.stone, { towers: [38, 60], from: 34, to: 66, tone: 0.2 });
    field(p, 60, INK.grass, -0.6);
    p.paint(flat(0, 64, SIZE, 4), INK.water, { tone: -0.4 });
    for (const x of [10, 32, 64, 86]) tower(p, x, 80, 0.62, 0);
    palisade(p, 0, 74, SIZE, 9, 0);
    for (let i = 0; i < 12; i += 1) p.paint(limb(4 + i * 8, 92, 1, 7 + i * 8, 86, 0.6), INK.leather, { tone: 0.8 });
    return p;
  },
  // 무기를 내려놓은 베르킨게토릭스
  surrender() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 28);
    ridge(p, INK.rock, 50, 22, 11, -0.3);
    field(p, 56, INK.grass, -0.6);
    p.paint(flat(58, 60, 32, 12), INK.leather, { tone: 0.3, detail: plank }).paint(flat(66, 46, 12, 14), INK.bronze, { tone: 0 });
    toga(p, 72, 62, 0.95, { hat: INK.leather });
    for (const x of [58, 90]) banner(p, INK.rome, x, 34, 34);
    const one = new Pixels().place(0.62, 2, 32);
    rider(one, 48, 84, 0.9, INK.gaul, INK.cream);
    p.over(one.finish(1));
    for (const [x1, y1, x2, y2] of [[44, 86, 62, 82], [48, 90, 66, 88]]) p.paint(limb(x1, y1, 1.2, x2, y2, 1), INK.steel, { tone: 0.6 });
    p.paint(ellipse(55, 82, 7, 4), INK.gaul, { tone: 0.6 }).paint(ellipse(55, 82, 2, 1.4), INK.bronze, { tone: 1 });
    return p;
  },
  // 새벽이 오기 전의 작은 강
  rubicon() {
    const p = starry();
    ridge(p, INK.night, 52, 18, 10, 0.9);
    field(p, 52, INK.night, 1);
    p.paint(curve([[30, 52], [38, 52], [44, 64], [62, 76], [80, 98], [30, 98], [28, 80], [36, 66]]), INK.water, { tone: -1.4, detail: (x, y) => (cloud(x, y * 2, 8, 3) - 0.5) * 2 });
    glitter(p, 46, 56);
    for (const [x, y, size] of [[70, 62, 0.6], [80, 64, 0.6], [88, 62, 0.6]]) person(p, x, y, size, INK.rome, { hat: INK.bronze, spear: true, tone: -0.8 });
    banner(p, INK.rome, 74, 36, 24);
    person(p, 60, 72, 1, INK.rome, { hat: INK.leather, tone: -0.2 });
    return p;
  },
  // 폭풍 속의 작은 배
  stormBoat() {
    const p = sky(INK.night, (y) => 0.4 + y / 40);
    waves(p, INK.sea, 40, -0.8);
    p.paint(curve([[-6, 60], [12, 44], [26, 52], [40, 66], [60, 70], [80, 56], [102, 42], [102, 100], [-6, 100]]), INK.sea, { tone: -0.2, detail: (x, y) => (cloud(x * 0.5, y * 2.4, 8, 5) - 0.5) * 2.8 });
    p.paint(shape([[26, 60], [70, 64], [62, 76], [34, 74]], { round: 0.5 }), INK.leather, { tone: 0.4, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.8 : 0) });
    for (const x of [36, 46, 56]) p.paint(limb(x, 66, 0.8, x - 8, 84, 1), INK.leather, { tone: 0.8 });
    person(p, 50, 66, 0.9, INK.leather, { face: true });
    person(p, 36, 64, 0.8, INK.greek, { hat: INK.silver, face: true });
    for (let i = 0; i < 50; i += 1) { const x = noise(i, 1, 4) * SIZE; const y = noise(i, 2, 4) * SIZE; p.line(INK.water, 4, x, y, x - 4, y + 6, 1); }
    return p;
  },
  // 등대가 선 알렉산드리아 항구
  pharos() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    waves(p, INK.sea, 54, 0);
    p.paint(curve([[52, 60], [58, 54], [92, 54], [100, 62], [100, 66], [52, 66]]), INK.sand, { tone: 0 });
    p.paint(flat(64, 32, 20, 24), INK.cream, { tone: -0.1 }).paint(flat(67, 18, 14, 15), INK.cream, { tone: 0.2 }).paint(flat(70, 8, 8, 11), INK.cream, { tone: 0.4 });
    for (const y of [38, 46]) for (const x of [69, 77]) p.dot(INK.leather, 0, x, y, 2, 4);
    fire(p, 74, 9, 0.4);
    ship(p, 'trireme', INK.egypt, 40, 68, 0.3);
    p.paint(flat(0, 76, SIZE, 24), INK.stone, { tone: 0, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.9 : 0) });
    palm(p, 10, 84, 1.1);
    return p;
  },
  egyptHall: () => court(INK.egypt, { pillar: INK.sand }),
  // 개선문을 지나는 행렬
  triumph() {
    const p = square(sky(INK.water, (y) => 2.8 + y / 40));
    p.paint(flat(22, 22, 52, 14), INK.cream, { tone: 0.4 });
    for (const x of [22, 62]) p.paint(flat(x, 34, 12, 34), INK.cream, { tone: x > 40 ? -0.1 : 0.2 });
    p.paint(curve([[34, 50], [34, 40], [48, 32], [62, 40], [62, 50], [58, 42], [48, 37], [38, 42]]), INK.cream, { tone: 0 });
    for (const x of [30, 48, 66]) p.paint(ellipse(x, 28, 4, 4), INK.bronze, { tone: 0.8 });
    for (const [x, y] of [[12, 82], [20, 90], [80, 82], [88, 90]]) toga(p, x, y, 0.8, { hat: x % 3 ? INK.hair : INK.ginger });
    for (const [x, y] of [[46, 88], [41, 91]]) { const team = new Pixels({ mirror: true }); horseBody(team, SIZE - x, y, 1.05, INK.snow); horseHead(team, SIZE - x, y, 1.05, INK.snow, { head: [12.4, -19] }); p.over(team); }
    p.paint(limb(33, 73, 0.4, 62, 72, 0.4), INK.leather, { tone: 0.4 });
    p.paint(curve([[58, 72], [76, 72], [76, 86], [60, 88]]), INK.bronze, { tone: 0.8 });
    person(p, 67, 78, 1, INK.khwarezm, { hat: INK.leaf, face: true });
    p.paint(ellipse(66, 89, 5, 5), INK.leather, { tone: 0.4 }).paint(ellipse(66, 89, 2, 2), INK.bronze, { tone: 1 });
    return p;
  },
  // 폼페이우스의 상이 선 회의장
  curia() {
    const p = new Pixels();
    p.paint(FULL, INK.stone, { tone: -1.6, detail: (x, y) => 1.5 - Math.hypot(x - 48, y - 40) / 26 });
    for (const x of [10, 26, 70, 86]) column(p, x, 8, 48, 1.1, INK.cream, -0.6);
    p.paint(flat(38, 46, 20, 16), INK.stone, { tone: 0.2 });
    person(p, 48, 47, 1.5, INK.cream, { hat: INK.cream, skin: INK.cream, tone: 0 });
    paving(p, 62, INK.cream, -1);
    p.paint(flat(41, 66, 14, 14), INK.bronze, { tone: 0.3 }).paint(flat(43, 62, 10, 8), INK.khwarezm, { tone: 0 });
    for (const [x, y] of [[20, 78], [30, 88], [66, 88], [77, 78]]) toga(p, x, y, 0.95, { hat: x % 4 ? INK.hair : INK.leather });
    return p;
  },
  // 광장에 쌓은 장작더미
  pyre() {
    const p = square(starry(), -1.2);
    for (const [y, half] of [[80, 20], [75, 16], [70, 12]]) p.paint(flat(48 - half, y, half * 2, 5), INK.leather, { tone: 0.2, detail: plank });
    fire(p, 48, 72, 1.5);
    for (const [x, y] of [[14, 84], [24, 92], [74, 92], [84, 84]]) toga(p, x, y, 0.85, { tone: -0.6 });
    return p;
  },
  // 이레 밤을 빛난 별
  comet() {
    const p = starry();
    p.paint(curve([[70, 14], [44, 20], [18, 34], [42, 28], [71, 21]], { round: 0.5 }), INK.far, { tone: 2, edge: false }).paint(ellipse(71, 17.5, 4.4, 4.4), INK.cream, { tone: 3, edge: false });
    ridge(p, INK.night, 58, 14, 13, 0.8);
    for (const [x, y, size] of [[12, 66, 0.7], [84, 66, 0.8]]) house(p, x, y, size, -1.2);
    return square(p, -1.4);
  },
};
