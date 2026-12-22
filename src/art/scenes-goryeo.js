import { INK } from './palette.js';
import { SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, camp, flakes, hut, ridge, ship, sky, starry, tent, waves } from './scene-parts.js';
import { court, field, paving, person, sun, wall, woods } from './scenes-hellas.js';
import { rider } from './scenes-steppe.js';
import { flat, roof } from './terrain.js';

// 이성계 편의 배경. 개경과 한양의 모습은 모두 게임용 각색이다.

// 붉은 기둥과 흰 벽, 기와지붕을 올린 집. (x, y)는 바닥의 가운데다.
export function hall(p, x, y, size, tone = 0) {
  const w = 26 * size;
  p.paint(flat(x - w - 3, y - 3 * size, w * 2 + 6, 4 * size), INK.stone, { tone: 0.2 + tone });
  p.paint(flat(x - w, y - 20 * size, w * 2, 17 * size), INK.cream, { tone: -0.6 + tone, detail: (px, py) => (Math.floor(px) % 5 === 0 || Math.floor(py) % 6 === 0 ? -0.8 : 0.1) });
  for (let i = 0; i <= 4; i += 1) p.paint(limb(x - w + (i * w) / 2, y - 21 * size, 1.5 * size, x - w + (i * w) / 2, y - 3 * size, 1.5 * size), INK.rome, { tone: tone - 0.1 });
  p.paint(flat(x - w - 2, y - 23 * size, w * 2 + 4, 3.4 * size), INK.leaf, { tone: 0.4 + tone });
  roof(p, x, y - 39 * size, w * 0.55, w * 1.32, 17 * size);
}
export const pine = (p, x, y, size) => {
  p.paint(limb(x, y, 2.4 * size, x + 4 * size, y - 20 * size, 1.8 * size), INK.leather, { tone: 0.2 }).paint(limb(x + 4 * size, y - 20 * size, 1.8 * size, x - 1 * size, y - 34 * size, 1.4 * size), INK.leather, { tone: 0.4 });
  for (const [dx, dy, rx] of [[-4, -23, 10], [12, -27, 11], [-4, -34, 11], [4, -41, 9]]) p.paint(ellipse(x + dx * size, y + dy * size, rx * size, 4.6 * size), INK.leaf, { tone: -0.2, detail: (px, py) => (noise(Math.floor(px), Math.floor(py / 2), 7) - 0.5) * 2 });
};
const crowd = (p, list, inks) => list.forEach(([x, y, size], i) => person(p, x, y, size, inks[i % inks.length], { tone: 0.1 }));

// 산 밑에 놓인 새 궁궐
function newPalace(night) {
  const p = night ? starry() : sky(INK.far, (y) => 1.8 + y / 40);
  const ink = night ? INK.night : INK.far;
  ridge(p, ink, 50, 30, 11, night ? 0.9 : 0.4);
  p.paint(curve([[-6, 64], [6, 42], [16, 24], [25, 14], [33, 20], [46, 38], [66, 64]]), night ? INK.night : INK.rock, { tone: night ? 1.4 : -0.1, detail: (x, y) => (cloud(x * 1.3, y * 0.6, 10, 4) - 0.5) * 2 });
  paving(p, 70, INK.stone, night ? -1.7 : 0);
  hall(p, 18, 70, 0.42, night ? -1.2 : -0.3);
  hall(p, 80, 70, 0.42, night ? -1.2 : -0.3);
  hall(p, 48, 72, 0.92, night ? -1 : 0);
  p.paint(shape([[42, 72], [54, 72], [62, 98], [34, 98]], { round: 0 }), INK.stone, { tone: night ? -1 : 0.7, detail: (x, y) => (Math.floor(y) % 6 === 0 ? -0.8 : 0) });
  return p;
}

export const GORYEO = {
  goryeoCamp: () => camp(INK.goryeo),
  goryeoTent: () => tent(INK.goryeo),
  goryeoPalace: () => court(INK.goryeo, { pillar: INK.rome, rug: INK.goryeo }),
  // 까마귀가 앉은 담장과 북쪽의 큰 산
  hamheung() {
    const p = sky(INK.far, (y) => 1.6 + y / 34);
    ridge(p, INK.far, 50, 34, 8, 0.5);
    ridge(p, INK.leaf, 52, 14, 5, -0.4);
    field(p, 50, INK.grass, -0.3);
    hut(p, 24, 58, 0.8);
    hut(p, 68, 56, 0.65);
    p.paint(flat(4, 63, 88, 11), INK.stone, { tone: -0.3, detail: (x, y) => (cloud(x * 1.6, y * 1.6, 5, 4) - 0.5) * 2.4 }).paint(flat(2, 60, 92, 4), INK.roof, { tone: 0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0) });
    for (const x of [30, 38, 46, 54, 62]) p.paint(ellipse(x, 57, 3.4, 2.4, -20), INK.black, { tone: 0.7 }).paint(ellipse(x + 3, 54, 1.8, 1.8), INK.black, { tone: 0.8 }).dot(INK.bronze, 2, x + 5, 54, 2, 1);
    return p;
  },
  // 노루가 달아나는 산기슭
  huntingHills() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 30);
    sun(p, 66, 26, 6);
    ridge(p, INK.far, 48, 24, 3, 0.6);
    ridge(p, INK.leaf, 58, 16, 6, -0.3);
    field(p, 58, INK.grass, -0.2);
    woods(p, [[14, 66, 0.7], [84, 64, 0.8], [90, 78, 0.9]]);
    rider(p, 30, 80, 1.1, INK.goryeo, INK.ginger);
    p.paint(ellipse(68, 71, 7, 3.4, -10), INK.leather, { tone: 0.9 }).paint(limb(74, 69, 1.8, 78, 63, 1.5), INK.leather, { tone: 0.9 }).paint(ellipse(80, 62, 2.8, 2), INK.leather, { tone: 1 });
    for (const [x, y] of [[62, 80], [65, 79], [73, 78], [77, 77]]) p.paint(limb(x > 69 ? 72 : 64, 72, 1.1, x, y, 0.8), INK.leather, { tone: 0.6 });
    return p;
  },
  goryeoHall() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.leaf, 46, 20, 6, 0.1);
    field(p, 64, INK.sand, -0.4);
    hall(p, 48, 70, 1.15);
    pine(p, 88, 82, 0.8);
    return p;
  },
  // 큰길의 격구
  polo() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.far, 40, 16, 9, 0.6);
    for (const [x, ink] of [[12, INK.rome], [31, INK.qi], [50, INK.goryeo], [69, INK.qin], [88, INK.rome]]) p.paint(curve([[x - 10, 46], [x - 8, 34], [x, 28], [x + 8, 34], [x + 10, 46]], { round: 0.5 }), ink, { tone: 0.3, detail: (px) => (Math.floor(px) % 5 === 0 ? -0.9 : 0.2) });
    for (let i = 0; i < 17; i += 1) person(p, 3 + i * 5.7, 57 + (i % 2), 0.55, [INK.cream, INK.qin, INK.stone, INK.goryeo][i % 4], { tone: 0 });
    field(p, 57, INK.sand, 0);
    for (const x of [82, 92]) p.paint(limb(x, 50, 1.2, x, 68, 1.2), INK.rome, { tone: 0.6 });
    rider(p, 28, 82, 1.15, INK.goryeo, INK.ginger);
    rider(p, 62, 74, 0.85, INK.rome, INK.horse);
    p.paint(limb(33, 61, 0.9, 48, 80, 0.9), INK.leather, { tone: 1 }).paint(ellipse(50, 81, 3, 1.8), INK.leather, { tone: 1 }).paint(ellipse(56, 86, 2.4, 2.4), INK.rome, { tone: 1 });
    return p;
  },
  // 눈 내리는 피란길
  snowRoad() {
    const p = sky(INK.far, (y) => 0.4 + y / 40);
    ridge(p, INK.snow, 50, 28, 4, -1);
    ridge(p, INK.snow, 62, 16, 9, -0.6);
    p.paint(flat(0, 60, SIZE, 36), INK.snow, { tone: -0.1, detail: (x, y) => (cloud(x * 0.7, y * 1.8, 12, 3) - 0.5) * 1.6 });
    p.paint(curve([[52, 58], [60, 58], [56, 70], [70, 98], [30, 98], [42, 72]]), INK.snow, { tone: -1.4, edge: false });
    rider(p, 56, 72, 0.7, INK.rome, INK.horse);
    crowd(p, [[45, 78, 0.7], [62, 82, 0.75], [38, 88, 0.85], [54, 91, 0.9]], [INK.goryeo, INK.stone, INK.qin]);
    flakes(p, 70, 4);
    return p;
  },
  archeryField() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 48, 18, 3, 0.2);
    field(p, 50, INK.grass, 0.1);
    p.paint(flat(38, 32, 22, 24), INK.cream, { tone: 0.6 }).paint(flat(42, 37, 14, 14), INK.black, { tone: 0.7 }).paint(ellipse(49, 44, 3.6, 3.6), INK.rome, { tone: 1 });
    for (const x of [40, 58]) p.paint(limb(x, 55, 1.2, x, 60, 1.2), INK.leather);
    for (const x of [20, 78]) banner(p, INK.goryeo, x, 34, 26);
    person(p, 32, 92, 1.3, INK.goryeo);
    person(p, 66, 92, 1.3, INK.yuan);
    for (const x of [40, 74]) p.paint(curve([[x - 2, 60], [x + 4, 66], [x + 5, 74], [x + 4, 82], [x - 2, 88], [x + 2, 81], [x + 3, 74], [x + 2, 67]]), INK.black, { tone: 0.8 });
    return p;
  },
  // 돛대가 서로 바라보이는 왜선들
  warFleet() {
    const p = sky(INK.dawn, (y) => 0.6 + y / 30);
    ridge(p, INK.far, 46, 12, 7, 0.2);
    waves(p, INK.water, 44, -0.6);
    for (const [x, y, size] of [[20, 50, 0.2], [36, 52, 0.22], [54, 50, 0.2], [72, 53, 0.24], [30, 63, 0.34], [66, 66, 0.38], [46, 84, 0.56]]) ship(p, 'seki', INK.waegu, x, y, size, size > 0.5);
    return p;
  },
  // 등불이 켜진 개경의 밤
  gaegyeongNight() {
    const p = starry();
    ridge(p, INK.night, 50, 24, 12, 0.9);
    field(p, 58, INK.night, 0.3);
    for (const [x, y, size] of [[16, 60, 0.4], [44, 58, 0.36], [74, 61, 0.42], [28, 72, 0.5], [66, 74, 0.55]]) {
      hall(p, x, y, size, -1.4);
      p.paint(ellipse(x, y - 9 * size, 3.4 * size, 5 * size), INK.dawn, { tone: 2.4 });
    }
    wall(p, 82, 14, INK.stone, { towers: [], tone: -1.5 });
    return p;
  },
  // 해 질 녘의 황산과 붉게 물든 냇물
  hwangsanDawn() {
    const p = sky(INK.dawn, (y) => 0.8 + y / 26);
    sun(p, 40, 28, 7);
    ridge(p, INK.far, 56, 36, 5, -0.2);
    ridge(p, INK.rock, 66, 22, 8, -0.8);
    field(p, 64, INK.grass, -1);
    p.paint(curve([[46, 64], [52, 64], [44, 74], [60, 84], [48, 100], [16, 100], [40, 85], [30, 74]]), INK.rome, { tone: 0, edge: false, detail: (x, y) => (Math.floor(y + x * 0.2) % 5 === 0 ? 1.4 : 0) });
    woods(p, [[12, 78, 0.8], [84, 76, 0.9]], 0.5);
    rider(p, 62, 90, 1, INK.goryeo, INK.ginger);
    return p;
  },
  // 비 내리는 위화도
  wihwado() {
    const p = sky(INK.far, (y) => -0.2 + y / 50);
    ridge(p, INK.far, 40, 12, 6, -0.6);
    waves(p, INK.water, 40, -0.8);
    p.paint(curve([[4, 62], [24, 54], [60, 53], [90, 60], [94, 68], [60, 74], [22, 73]]), INK.grass, { tone: -0.8, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 2 });
    for (const [x, y] of [[24, 60], [40, 58], [56, 60], [72, 62]]) p.paint(shape([[x, y - 9], [x + 8, y + 5], [x - 8, y + 5]], { round: 0.4 }), INK.goryeo, { tone: -0.4 });
    banner(p, INK.goryeo, 48, 36, 26);
    p.paint(curve([[-4, 100], [-4, 84], [18, 78], [44, 82], [58, 100]]), INK.grass, { tone: -1 });
    rider(p, 24, 88, 1.1, INK.goryeo, INK.cream);
    for (let i = 0; i < 60; i += 1) {
      const x = Math.floor(noise(i, 1, 8) * 96);
      const y = Math.floor(noise(i, 2, 8) * 90);
      p.line(INK.snow, 1, x, y, x - 2, y + 6, 1);
    }
    return p;
  },
  harvest() {
    const p = sky(INK.far, (y) => 2 + y / 40);
    ridge(p, INK.leaf, 46, 20, 9, 0.1);
    p.paint(flat(0, 50, SIZE, 46), INK.bamboo, { tone: 0, detail: (x, y) => (Math.floor(y) % 12 < 1 ? -1.6 : (noise(Math.floor(x), Math.floor(y / 3), 6) - 0.5) * 1.6) });
    hut(p, 72, 54, 0.7);
    hut(p, 88, 58, 0.6);
    crowd(p, [[24, 74, 0.9], [44, 70, 0.8], [60, 84, 1]], [INK.cream, INK.goryeo, INK.stone]);
    for (const [x, y] of [[34, 84], [16, 88], [76, 78]]) p.paint(curve([[x - 5, y + 6], [x - 2, y - 3], [x - 5, y - 9], [x + 5, y - 9], [x + 2, y - 3], [x + 5, y + 6]]), INK.bronze, { tone: 0.6, detail: (px) => (Math.floor(px) % 3 === 0 ? -1 : 0.3) });
    return p;
  },
  // 정몽주가 돌아가던 길의 돌다리
  seonjuk() {
    const p = sky(INK.night, (y) => 1 + y / 30);
    ridge(p, INK.night, 48, 20, 5, 1);
    field(p, 56, INK.grass, -1.6);
    waves(p, INK.water, 74, -1.4);
    for (const x of [22, 48, 74]) p.paint(flat(x - 4, 70, 8, 16), INK.stone, { tone: -1.2 });
    p.paint(flat(4, 64, 88, 8), INK.stone, { tone: -0.4, detail: (x) => (Math.floor(x) % 14 === 0 ? -1 : 0) });
    for (let x = 8; x < 92; x += 14) p.paint(limb(x, 56, 1.4, x, 65, 1.6), INK.stone, { tone: -0.2 });
    rider(p, 42, 65, 0.8, INK.rome, INK.horse);
    for (const x of [74, 84]) person(p, x, 65, 0.8, INK.black, { tone: 0.6 });
    for (const x of [6, 14, 90]) for (let y = 14; y < 60; y += 7) p.paint(limb(x, y, 1.3, x, y + 6, 1.3), INK.leaf, { tone: -0.6 });
    return p;
  },
  hanyang() {
    const p = sky(INK.far, (y) => 2 + y / 36);
    ridge(p, INK.rock, 44, 30, 7, 0.2);
    ridge(p, INK.leaf, 54, 14, 3, 0);
    field(p, 52, INK.grass, 0);
    for (const [x, y, size] of [[14, 60, 0.6], [30, 57, 0.5], [50, 60, 0.6], [68, 57, 0.5], [84, 61, 0.6]]) hut(p, x, y, size);
    wall(p, 60, 10, INK.stone, { towers: [], tone: 0 });
    waves(p, INK.water, 72, 0);
    pine(p, 12, 92, 0.8);
    return p;
  },
  gyeongbok: () => newPalace(false),
  gyeongbokNight: () => newPalace(true),
};
