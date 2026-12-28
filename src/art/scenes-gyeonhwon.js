import { INK } from './palette.js';
import { SIZE, curve, ellipse, limb, shape } from './pixels.js';
import { banner, glitter, hut, ridge, ship, sky, starry, waves } from './scene-parts.js';
import { hall, pine } from './scenes-goryeo.js';
import { court, field, fire, paving, person, sun, woods } from './scenes-hellas.js';
import { grazing } from './scenes-steppe.js';
import { lamp, line, table } from './scenes-tang.js';
import { barley, pagoda, room } from './scenes-wanggeon.js';
import { flat } from './terrain.js';

// 견훤 편의 배경. 가은의 숲과 무진주, 완산의 궁궐은 모두 게임용 각색이다.

// 옆으로 누운 호랑이. (x, y)는 배 아래 가운데다.
export function tiger(p, x, y, size) {
  const stripes = (px) => (Math.floor((px - x) / size + 60) % 7 < 2 ? -3 : 0.3);
  p.paint(limb(x - 22 * size, y - 6 * size, 2.2 * size, x - 34 * size, y - 16 * size, 1.8 * size), INK.dawn, { tone: 0.2, detail: (px, py) => (Math.floor(py) % 4 < 1 ? -3 : 0) });
  p.paint(ellipse(x - 2 * size, y - 9 * size, 23 * size, 10 * size), INK.dawn, { tone: 0.3, detail: stripes });
  p.paint(ellipse(x + 2 * size, y - 4 * size, 15 * size, 4 * size), INK.cream, { tone: 0.6 });
  for (const dx of [-16, 14, 20]) p.paint(limb(x + dx * size, y - 4 * size, 3 * size, x + (dx + 7) * size, y, 2.4 * size), INK.dawn, { tone: 0.1 });
  for (const dx of [16, 28]) p.paint(ellipse(x + dx * size, y - 25 * size, 3.4 * size, 3.6 * size), INK.dawn, { tone: 0 });
  p.paint(ellipse(x + 22 * size, y - 17 * size, 9.4 * size, 8.6 * size), INK.dawn, { tone: 0.6, detail: (px, py) => (py < y - 20 * size && Math.floor((px - x) / size) % 4 === 0 ? -3 : 0.2) });
  p.paint(ellipse(x + 22 * size, y - 13 * size, 5 * size, 3.8 * size), INK.cream, { tone: 0.8 });
  p.paint(ellipse(x + 22 * size, y - 15.4 * size, 1.8 * size, 1.3 * size), INK.black, { edge: false });
  for (const dx of [18, 26]) p.dot(INK.black, 0, Math.round(x + dx * size), Math.round(y - 19 * size), 2, 2);
}
// 강보에 싸인 아기
function baby(p, x, y, size, cloth = INK.cream) {
  p.paint(ellipse(x, y, 9 * size, 4.6 * size), cloth, { tone: 0.8 }).paint(limb(x - 6 * size, y - 2 * size, 0.8 * size, x + 5 * size, y + 2.6 * size, 0.8 * size), INK.hubaekje, { tone: 0.6 });
  p.paint(ellipse(x + 8 * size, y - 2.4 * size, 3.6 * size, 3.6 * size), INK.skin, { tone: 0.6 });
}
const jar = (p, x, y, size, tone = 0) => p.paint(ellipse(x, y - 9 * size, 8 * size, 10 * size), INK.leather, { tone, detail: (px, py) => (Math.floor(py) % 6 === 0 ? 0.8 : 0) }).paint(ellipse(x, y - 18 * size, 5.4 * size, 2 * size), INK.black, { tone: 0.3 }).paint(limb(x - 5.6 * size, y - 18.6 * size, 1.1 * size, x + 5.6 * size, y - 18.6 * size, 1.1 * size), INK.leather, { tone: 1 });

export const GYEONHWON = {
  // 밭 가는 아버지와 숲 아래의 아기
  tigerWood() {
    const p = sky(INK.water, (y) => 2.2 + y / 40);
    ridge(p, INK.leaf, 40, 20, 21, 0.1);
    field(p, 42, INK.grass, 0.1);
    p.paint(flat(0, 44, 40, 14), INK.leather, { tone: 0, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -1 : 0.3) });
    person(p, 20, 56, 0.6, INK.cream, { hat: INK.bamboo });
    for (const [x, y, s] of [[60, 58, 0.8], [76, 60, 1], [92, 62, 1.1], [6, 74, 1]]) pine(p, x, y, s);
    tiger(p, 50, 86, 0.95);
    baby(p, 50, 85, 0.75);
    return p;
  },
  // 갈라진 논과 빈 마을
  dryFields() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 34);
    sun(p, 72, 18);
    ridge(p, INK.rock, 44, 16, 13, 0.2);
    p.paint(flat(0, 44, SIZE, SIZE - 44), INK.sand, { tone: -0.2, detail: (x, y) => ((Math.floor(x + Math.sin(y * 0.4) * 4) % 13 < 1) || (Math.floor(y + Math.sin(x * 0.3) * 2) % 9 < 1) ? -2 : 0.2) });
    hut(p, 20, 58, 0.7); hut(p, 82, 56, 0.6);
    p.paint(limb(58, 72, 2, 60, 44, 1.4), INK.leather, { tone: -0.4 }).paint(limb(60, 54, 1.2, 70, 46, 0.8), INK.leather, { tone: -0.3 }).paint(limb(59, 58, 1.2, 50, 50, 0.8), INK.leather, { tone: -0.5 });
    line(p, 24, 74, 90, 0.9, INK.bamboo, { hat: INK.cream });
    return p;
  },
  // 담 밑으로 이어진 실
  wormThread() {
    const p = starry();
    p.paint(ellipse(78, 15, 7, 7), INK.cream, { tone: 1.4 });
    hall(p, 24, 58, 0.9, -0.8);
    p.paint(flat(0, 56, SIZE, 18), INK.stone, { tone: -1, detail: (x, y) => (Math.floor(y) % 6 === 0 || (Math.floor(x) + Math.floor(y / 6) * 5) % 13 === 0 ? -1 : 0) });
    p.paint(flat(0, 53, SIZE, 4), INK.black, { tone: 0.8 });
    field(p, 74, INK.grass, -1.6);
    p.paint(curve([[40, 84], [48, 78], [58, 84], [68, 79], [80, 83], [80, 89], [68, 86], [58, 91], [48, 86], [41, 90]]), INK.rome, { tone: 0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.4) });
    for (const [a, b] of [[[16, 62], [28, 76]], [[28, 76], [44, 74]], [[44, 74], [60, 83]]]) p.line(INK.cream, 4, ...a, ...b, 1);
    p.line(INK.steel, 4, 60, 80, 60, 88, 1);
    return p;
  },
  mujinHall() { const p = court(INK.hubaekje, { pillar: INK.leather, floor: INK.leather, rug: INK.stone, throne: false }); table(p, 66, 20); p.paint(flat(38, 61, 20, 5, -0.2), INK.cream, { tone: 0.9 }); lamp(p, 22, 58); person(p, 72, 90, 1.25, INK.hubaekje); person(p, 26, 91, 1.15, INK.iron); return p; },
  wansanThrone() {
    const p = court(INK.hubaekje, { pillar: INK.rome, floor: INK.ashlar, rug: INK.hubaekje });
    lamp(p, 32, 58); lamp(p, 64, 58);
    for (const [x, ink] of [[14, INK.black], [26, INK.iron], [70, INK.qin], [82, INK.leaf]]) person(p, x, 92, 1.05, ink);
    return p;
  },
  // 불타고 남은 배와 작은 배 한 척
  burnedShore() {
    const p = starry();
    p.paint(ellipse(24, 46, 24, 10), INK.dawn, { tone: 1, edge: false });
    ridge(p, INK.night, 50, 10, 8, 0.6);
    waves(p, INK.sea, 50, -0.6);
    for (const [x, y, s] of [[44, 56, 0.2], [14, 62, 0.28]]) { ship(p, 'nuseon', INK.black, x, y, s); fire(p, x - 5, y - 6, s * 3.2); fire(p, x + 7, y - 4, s * 2.4); }
    glitter(p, 28, 60);
    field(p, 80, INK.sand, -1.5);
    p.paint(shape([[52, 72], [90, 70], [84, 82], [58, 83]], { round: 0.4 }), INK.leather, { tone: 0.4 }).paint(limb(56, 74, 1, 88, 72, 1), INK.leather, { tone: 1 });
    person(p, 66, 78, 0.95, INK.black); person(p, 78, 77, 0.9, INK.hubaekje);
    return p;
  },
  // 상주의 밭에서 북쪽 길을 보는 노인
  fatherField() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 30);
    ridge(p, INK.leaf, 48, 26, 17, -0.1);
    barley(p, 54, 0.5);
    p.paint(curve([[44, 96], [60, 96], [56, 72], [66, 58], [60, 54], [50, 68]]), INK.sand, { tone: 0.6 });
    hut(p, 16, 66, 0.8);
    grazing(p, 34, 72, 0.7, INK.leather, 0.4);
    person(p, 56, 84, 1.2, INK.hide, { hat: INK.bamboo, face: true });
    banner(p, INK.goryeo, 78, 74, 30); person(p, 84, 76, 0.8, INK.goryeo);
    return p;
  },
  // 공작 깃 부채와 대나무 화살
  peacockGift() {
    const p = room(false);
    p.paint(flat(14, 66, 68, 8, -0.3), INK.rome, { tone: 0.2 }).paint(flat(14, 74, 68, 14), INK.leather, { tone: 0.2 });
    for (let i = -4; i <= 4; i += 1) {
      const a = (i * 17 * Math.PI) / 180, x = 34 + Math.sin(a) * 30, y = 66 - Math.cos(a) * 34;
      p.paint(limb(34, 66, 1.1, x, y, 1.6), INK.leaf, { tone: i % 2 ? 0.2 : 0.8 }).paint(ellipse(x, y, 5, 6, i * 17), INK.leaf, { tone: 0.6 }).paint(ellipse(x, y, 3, 3.8, i * 17), INK.qin, { tone: 0.8 }).paint(ellipse(x, y, 1.4, 1.8), INK.bronze, { tone: 1.2 });
    }
    p.paint(limb(34, 78, 2, 34, 64, 2.4), INK.bronze, { tone: 0.8 });
    for (let i = 0; i < 5; i += 1) p.paint(limb(66 + i * 3.4, 66, 0.9, 64 + i * 5, 26, 0.9), INK.bamboo, { tone: i % 2 ? 0.2 : 0.9 }).paint(shape([[62 + i * 5, 28], [66 + i * 5, 28], [64 + i * 5, 18]], { round: 0.2 }), INK.steel, { tone: 0.8 });
    return p;
  },
  // 중생사 보살상 밑의 아이
  mercyTemple() {
    const p = room(true);
    p.paint(ellipse(48, 30, 22, 24), INK.bronze, { tone: 0.6, edge: false }).paint(ellipse(48, 30, 17, 19), INK.night, { tone: 0.6 });
    p.paint(curve([[30, 62], [36, 40], [48, 34], [60, 40], [66, 62]]), INK.cream, { tone: 0.5, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.9 : 0.1) });
    p.paint(ellipse(48, 28, 7, 8), INK.cream, { tone: 0.9 }).paint(shape([[41, 23], [55, 23], [52, 12], [48, 9], [44, 12]], { round: 0.4 }), INK.bronze, { tone: 0.8 });
    for (const x of [45, 51]) p.dot(INK.black, 1, x, 28, 2, 1);
    p.paint(ellipse(48, 65, 25, 6), INK.leaf, { tone: 0.8, detail: (x) => (Math.floor(x) % 8 === 0 ? -1.4 : 0.2) });
    p.paint(flat(22, 68, 52, 18), INK.leather, { tone: 0 }).paint(flat(34, 71, 28, 15), INK.black, { tone: 0.2 });
    baby(p, 46, 83, 0.9);
    lamp(p, 12, 60); lamp(p, 84, 60);
    return p;
  },
  // 주인 잃은 말과 저녁 산
  dongsuDusk() {
    const p = sky(INK.dawn, (y) => -0.4 + y / 22);
    sun(p, 30, 36, 9);
    ridge(p, INK.night, 52, 32, 11, 0.8);
    ridge(p, INK.leaf, 58, 12, 4, -1.4);
    field(p, 58, INK.grass, -1.4);
    for (const [x, y, s] of [[6, 70, 1], [92, 72, 1.1]]) pine(p, x, y, s);
    for (const [x, tilt] of [[22, 8], [34, -6], [70, 5]]) p.paint(limb(x, 82, 1, x + tilt, 60, 1), INK.leather, { tone: 0.3 });
    banner(p, INK.goryeo, 64, 78, 24);
    grazing(p, 48, 78, 1.1, INK.iron, 0.4);
    p.paint(ellipse(66, 86, 6, 4), INK.bronze, { tone: 0.6 });
    person(p, 22, 93, 1.15, INK.black);
    return p;
  },
  gochangField() {
    const p = sky(INK.dawn, (y) => -0.8 + y / 26);
    ridge(p, INK.night, 48, 24, 23, 0.6);
    field(p, 50, INK.snow, -1.4);
    p.paint(curve([[-4, 66], [30, 60], [60, 68], [100, 62], [100, 72], [60, 78], [28, 70], [-4, 76]]), INK.water, { tone: -0.6 });
    for (const [x, y, ink] of [[14, 56, INK.goryeo], [30, 54, INK.goryeo], [82, 56, INK.goryeo], [66, 54, INK.silla]]) banner(p, ink, x, y, 20);
    p.paint(limb(40, 88, 1.1, 58, 78, 1.1), INK.leather, { tone: 0.4 }).paint(curve([[56, 78], [66, 74], [72, 82], [62, 86]]), INK.hubaekje, { tone: 0 });
    line(p, 16, 42, 92, 0.85, INK.hubaekje, { spear: true });
    person(p, 78, 93, 1.15, INK.black);
    return p;
  },
  emptyHall() {
    const p = court(INK.black, { pillar: INK.rome, floor: INK.ashlar, rug: INK.hubaekje });
    lamp(p, 30, 60);
    for (const x of [12, 24, 70, 82]) p.paint(ellipse(x, 84, 6, 2.6), INK.hubaekje, { tone: -0.4 });
    return p;
  },
  // 대궐 뜰의 함성. 창문으로 내다본 아침
  palaceDawn() {
    const p = sky(INK.dawn, (y) => 1 + y / 20);
    sun(p, 48, 26, 8);
    hall(p, 48, 54, 1.2);
    paving(p, 54, INK.stone, -0.2);
    line(p, 22, 76, 66, 0.55, INK.hubaekje, { spear: true });
    line(p, 18, 80, 78, 0.7, INK.hubaekje, { spear: true });
    for (const x of [22, 74]) banner(p, INK.hubaekje, x, 60, 22);
    p.paint(flat(0, 0, 9, SIZE), INK.leather, { tone: -1 }).paint(flat(87, 0, 9, SIZE), INK.leather, { tone: -1 }).paint(flat(0, 0, SIZE, 7), INK.leather, { tone: -0.8 }).paint(flat(0, 84, SIZE, 12), INK.leather, { tone: -0.8 });
    person(p, 28, 95, 1.2, INK.cream, { hat: INK.snow });
    return p;
  },
  // 절 곳간의 술독
  wineCellar() {
    const p = room(true);
    lamp(p, 14, 54);
    for (const [x, y, s, tone] of [[34, 72, 1, -0.4], [56, 72, 1.05, -0.2], [78, 73, 1, -0.4], [44, 90, 1.15, 0.2], [70, 91, 1.2, 0.3]]) jar(p, x, y, s, tone);
    person(p, 22, 92, 1.2, INK.dawn);
    return p;
  },
  southPalace() {
    const p = court(INK.goryeo, { pillar: INK.leaf, floor: INK.stone, rug: INK.goryeo, throne: false });
    p.paint(flat(26, 34, 44, 28), INK.cream, { tone: 0.4, detail: (x) => (Math.floor(x) % 11 === 0 ? -1.4 : 0) }).paint(curve([[28, 58], [38, 44], [46, 52], [56, 40], [68, 58]]), INK.leaf, { tone: 0.4 });
    table(p, 70, 16);
    person(p, 28, 90, 1.25, INK.dawn, { hat: INK.snow }); person(p, 68, 90, 1.25, INK.goryeo);
    return p;
  },
  // 황산의 작은 절과 가을 들
  hwangsanTemple() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 24);
    sun(p, 74, 34, 8);
    ridge(p, INK.leaf, 52, 22, 27, -0.6);
    barley(p, 56, 0.2);
    hall(p, 30, 66, 0.95); pagoda(p, 62, 70, 0.6, 3);
    woods(p, [[8, 72, 0.7]]);
    pine(p, 90, 78, 1);
    person(p, 30, 90, 1.1, INK.cream, { hat: INK.snow }); person(p, 44, 91, 1, INK.stone);
    return p;
  },
};
