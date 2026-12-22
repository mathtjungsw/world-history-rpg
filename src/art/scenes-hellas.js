import { alexanderHorse } from './heroes.js';
import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape } from './pixels.js';
import { banner, camp, flakes, glitter, ridge, ship, sky, starry, tent, waves } from './scene-parts.js';
import { rider } from './scenes-steppe.js';
import { FULL, flat, tree } from './terrain.js';
import { horse } from './unit-parts.js';

// 알렉산드로스 편의 배경. 건물의 모양은 남은 유적을 참고했으나 모두 게임용 각색이다.

export const field = (p, top, ink = INK.grass, tone = -0.4) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 2) - 0.5) * 2 });
export const paving = (p, top, ink = INK.stone, tone = -0.4) => p.paint(flat(0, top, SIZE, SIZE - top), ink, { tone, detail: (x, y) => ((x + Math.floor(y / 7) * 5) % 14 < 1 || y % 7 < 1 ? -0.9 : 0) });
const bricks = (x, y) => (Math.floor(y) % 5 === 0 || Math.floor(x + (Math.floor(y / 5) % 2) * 4) % 9 === 0 ? -0.8 : 0.1);
const cliff = (x, y) => (cloud(x * 1.4, y * 0.6, 10, 8) - 0.5) * 2.6;
export const sun = (p, x, y, r = 7) => p.paint(ellipse(x, y, r, r), INK.dawn, { tone: 3 });

export function woods(p, list, dark = 0) {
  for (const [x, y, size] of list) {
    const one = new Pixels();
    tree(one, x, y, size, x);
    p.over(dark ? one.finish(1).darken(FULL, dark) : one.finish(1));
  }
}

export const column = (p, x, y, height, size, ink = INK.cream, tone = 0.2) => {
  p.paint(limb(x, y, 2.6 * size, x, y + height, 3 * size), ink, { tone, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0) });
  p.paint(flat(x - 4 * size, y - 2.4 * size, 8 * size, 2.6 * size), ink, { tone: tone + 0.4 }).paint(flat(x - 4 * size, y + height, 8 * size, 2.4 * size), ink, { tone: tone + 0.2 });
};

// 지붕이 세모난 신전. (x, y)는 바닥의 가운데다.
export function temple(p, x, y, size, team = INK.macedon, tone = 0) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (let i = 0; i < 2; i += 1) p.paint(flat(x - (30 + i * 3) * size, y - (6 - i * 3) * size, (60 + i * 6) * size, 3 * size, -0.3), INK.cream, { tone: tone - 0.2 });
  p.paint(flat(x - 25 * size, y - 28 * size, 50 * size, 22 * size), INK.leather, { tone: tone - 1.2 });
  for (let i = 0; i < 6; i += 1) column(p, x + (i - 2.5) * 10 * size, y - 27 * size, 20 * size, 0.8 * size, INK.cream, tone);
  p.paint(flat(x - 30 * size, y - 33 * size, 60 * size, 5 * size), INK.cream, { tone: tone + 0.2 });
  p.paint(shape([at(0, -47), at(32, -33), at(-32, -33)], { round: 0.2 }), INK.cream, { tone: tone + 0.1 }).paint(shape([at(0, -43), at(21, -34.5), at(-21, -34.5)], { round: 0.2 }), team, { tone: tone + 0.2 });
}

// 붉은 기와를 얹은 집
export function house(p, x, y, size, tone = 0) {
  p.paint(flat(x - 8 * size, y - 10 * size, 16 * size, 10 * size), INK.cream, { tone: tone - 0.3 }).paint(flat(x - 2 * size, y - 6 * size, 4 * size, 6 * size), INK.leather, { tone: tone - 1 });
  p.paint(shape([[x - 10 * size, y - 9 * size], [x - 6 * size, y - 15 * size], [x + 6 * size, y - 15 * size], [x + 10 * size, y - 9 * size]], { round: 0.2 }), INK.tribe, { tone: tone - 0.4, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0.1) });
}

// 성벽과 네모난 탑
export function wall(p, y, height, ink = INK.stone, { towers = [10, 34, 62, 86], tone = 0, from = 0, to = SIZE } = {}) {
  p.paint(flat(from, y, to - from, height), ink, { tone, detail: bricks });
  for (let x = from; x < to; x += 6) p.paint(flat(x, y - 3, 3.4, 3.4), ink, { tone: tone + 0.2 });
  for (const x of towers) {
    p.paint(flat(x - 6, y - 10, 12, height + 10), ink, { tone: tone + 0.3, detail: bricks });
    for (const dx of [-6, -1.5, 3]) p.paint(flat(x + dx, y - 13, 3, 3.4), ink, { tone: tone + 0.5 });
    p.dot(INK.black, 0, x - 1, y - 5, 2, 4);
  }
}

export function fire(p, x, y, size) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(ellipse(...at(3, -30), 8 * size, 5 * size), INK.iron, { tone: -1, edge: false }).paint(ellipse(...at(8, -40), 9 * size, 6 * size), INK.iron, { tone: -1.4, edge: false });
  p.paint(curve([at(-8, 0), at(-9, -9), at(-3, -12), at(0, -25), at(4, -13), at(9, -11), at(8, 0)]), INK.dawn, { tone: 1.2, detail: (px, py) => (cloud(px * 2, py, 8, 3) - 0.5) * 2 });
  p.paint(curve([at(-4, 0), at(-4, -6), at(0, -13), at(4, -7), at(4, 0)]), INK.dawn, { tone: 3, edge: false });
}

// 서 있는 사람
export function person(p, x, y, size, ink, { hat = INK.hair, spear = false, skin = INK.skin, tone = 0.3, face = false } = {}) {
  if (spear) p.paint(limb(x + 5 * size, y - 34 * size, 0.7 * size, x + 5 * size, y, 0.7 * size), INK.leather, { tone: tone + 0.3 }).paint(ellipse(x + 5 * size, y - 35 * size, 1.4 * size, 3 * size), INK.steel);
  p.paint(curve([[x - 3 * size, y - 17 * size], [x + 3 * size, y - 17 * size], [x + 6 * size, y], [x, y + size], [x - 6 * size, y]]), ink, { tone, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.6 : 0.1) });
  p.paint(ellipse(x, y - 20.5 * size, 3.6 * size, 4 * size), skin, { tone: tone + 0.2 }).paint(ellipse(x - 0.4 * size, y - 23 * size, 4 * size, 2.8 * size), hat, { tone: tone + 0.2 });
  if (face) for (const dx of [-1.6, 1.2]) p.dot(INK.black, 0, Math.round(x + dx * size), Math.round(y - 20.5 * size), 1, 2);
}

// 긴 창을 세운 밀집대
function phalanx(p, x, y, team, { rows = 3, files = 7, gap = 6, lean = 0, tone = 0 } = {}) {
  for (let row = 0; row < rows; row += 1) for (let i = 0; i < files; i += 1) {
    const px = x + i * gap + row * 2;
    const py = y + row * 5;
    p.paint(limb(px + 3, py, 0.7, px + 3 + lean, py - 34, 0.6), INK.leather, { tone: tone + 0.6 }).dot(INK.steel, 4, Math.round(px + 2.5 + lean), Math.round(py - 36), 1, 3);
    p.paint(limb(px, py - 5, 2.4, px, py + 1, 2.8), INK.cream, { tone }).paint(ellipse(px, py - 9, 2.6, 2.8), INK.bronze, { tone: tone + 0.6 }).paint(ellipse(px + 1.6, py - 3, 3, 3), team, { tone: tone + 0.6 });
  }
}

// 기둥이 늘어선 궁전 안과 높은 의자
export function court(team, { pillar = INK.cream, floor = INK.stone, rug = team, throne = true } = {}) {
  const p = new Pixels();
  p.paint(FULL, INK.leather, { tone: -1.6, detail: (x, y) => 1.6 - Math.hypot(x - 48, y - 44) / 26 + bricks(x, y) * 0.4 });
  p.paint(flat(28, 8, 40, 60), rug, { tone: -0.6, detail: (x, y) => (Math.floor(x) % 8 === 0 ? -0.8 : Math.floor(y) % 12 === 0 ? 0.8 : 0) });
  paving(p, 68, floor, -0.7);
  p.paint(shape([[38, 68], [58, 68], [74, 98], [22, 98]], { round: 0 }), rug, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.8 : 0) });
  if (throne) {
    for (let i = 0; i < 2; i += 1) p.paint(flat(33 - i * 5, 66 + i * 4, 30 + i * 10, 4, -0.3), INK.stone, { tone: 0.5 - i * 0.2 });
    p.paint(flat(39, 32, 18, 34), INK.bronze, { tone: 0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0) }).paint(flat(41, 36, 14, 18), INK.rome, { tone: 0 });
    for (const x of [38, 58]) p.paint(limb(x, 50, 2, x, 66, 2), INK.bronze, { tone: 0.6 }).paint(ellipse(x, 48, 3, 3), INK.bronze, { tone: 1 });
    p.paint(flat(38, 54, 20, 5), INK.rome, { tone: 0.6 }).paint(ellipse(48, 30, 9, 5), INK.bronze, { tone: 0.7 });
  }
  for (const x of [8, 24, 72, 88]) {
    column(p, x, 8, 60, 1.25, pillar, x > 48 ? -0.4 : 0);
    p.paint(ellipse(x, 6, 7, 5), INK.bronze, { tone: 0.2 });
  }
  for (const x of [16, 80]) p.paint(limb(x, 54, 1.2, x, 74, 1.4), INK.bronze).paint(ellipse(x, 53, 5, 2), INK.bronze, { tone: 0.6 }).paint(ellipse(x, 47, 2.6, 6), INK.dawn, { tone: 2.4 });
  return p;
}

export const palm = (p, x, y, size, tone = 0) => {
  p.paint(limb(x, y, 2 * size, x + 3 * size, y - 26 * size, 1.4 * size), INK.leather, { tone, detail: (px, py) => (Math.floor(py) % 3 === 0 ? -0.9 : 0) });
  for (const [dx, dy, turn] of [[-9, -26, -20], [-6, -32, 30], [4, -35, 88], [12, -31, -30], [14, -25, 22]]) p.paint(ellipse(x + dx * size, y + dy * size, 9 * size, 2.6 * size, turn), INK.leaf, { tone: tone + 0.6, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.8 : 0) });
};

const jungle = (p, base, height, seed, tone) => ridge(p, INK.leaf, base, height, seed, tone);

function rain(p, count = 60) {
  for (let i = 0; i < count; i += 1) {
    const x = noise(i, 1, 4) * SIZE;
    const y = noise(i, 2, 4) * SIZE;
    p.line(INK.water, 4, x, y, x - 2, y + 6, 1);
  }
}

function wagon(p, x, y, size, ink = INK.leather) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(shape([at(-15, -14), at(13, -14), at(11, -6), at(-13, -6)], { round: 0.2 }), ink, { tone: 0.5, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.9 : 0) });
  p.paint(limb(...at(10, -8), 1.4 * size, ...at(30, -6), 1.2 * size), INK.leather, { tone: 0.6 });
  for (const dx of [-8, 7]) {
    p.paint(ellipse(...at(dx, -5), 6 * size, 6 * size), INK.leather, { tone: -0.2 }).paint(ellipse(...at(dx, -5), 4 * size, 4 * size), INK.leather, { tone: -1.4, edge: false });
    for (let i = 0; i < 3; i += 1) p.paint(ellipse(...at(dx, -5), 0.8 * size, 4.6 * size, i * 60), INK.leather, { tone: 0.8, edge: false });
  }
}

// 침상과 물그릇이 있는 막사 안
function bed(team) {
  const p = tent(team);
  p.paint(flat(0, 60, SIZE, 36), INK.leather, { tone: -0.9, detail: (x, y) => (y % 6 < 1 ? -0.8 : 0) });
  p.paint(flat(20, 70, 56, 7), INK.leather, { tone: 0.6 });
  for (const x of [22, 72]) p.paint(limb(x, 60, 2, x, 88, 2), INK.leather, { tone: 0.4 }).paint(ellipse(x, 59, 3, 3), INK.bronze, { tone: 0.8 });
  p.paint(curve([[22, 72], [24, 64], [40, 61], [62, 62], [74, 66], [74, 73], [48, 76]]), team, { tone: 0.3, detail: (x, y) => (Math.floor(x + y) % 9 === 0 ? -0.9 : 0) });
  p.paint(ellipse(28, 62, 9, 5), INK.cream, { tone: 0.6 }).paint(ellipse(29, 57, 5, 5), INK.pale, { tone: 0.6 }).paint(curve([[23, 58], [23, 51], [30, 49], [35, 53], [31, 55]]), INK.ginger, { tone: 0.6 });
  p.paint(flat(78, 72, 12, 14), INK.leather, { tone: 0.3 }).paint(ellipse(84, 68, 4, 4), INK.bronze, { tone: 0.8 });
  return p;
}

const crescent = (p) => p.paint(ellipse(74, 18, 7, 7), INK.cream, { tone: 1.2 }).paint(ellipse(77, 16, 6, 6), INK.night, { tone: 0.2, edge: false });

// 화면 가득 달리는 부케팔로스
function gallop(p, y, rideralso, tone) {
  const one = new Pixels().place(0.86, 7, y);
  if (rideralso) alexanderHorse(one, INK.macedon);
  else horse(one, INK.macedon, INK.black, { mane: INK.black, cloth: tone });
  return p.over(one.finish(1));
}

function dunes(p, top = 46) {
  ridge(p, INK.sand, top + 6, 12, 6, 0.5);
  p.paint(curve([[-4, 100], [-4, top + 20], [20, top + 8], [44, top + 18], [70, top + 6], [100, top + 16], [100, 100]]), INK.sand, { tone: 0.1, detail: (x, y) => (cloud(x * 0.5, y * 2, 12, 3) - 0.5) * 1.6 });
  p.paint(curve([[-4, 100], [-4, top + 34], [30, top + 26], [58, top + 36], [100, top + 24], [100, 100]]), INK.sand, { tone: -0.5, detail: (x, y) => (Math.sin(y * 1.4 + x * 0.12) > 0.7 ? -0.8 : 0) });
}

function city(p, tone = 0) {
  ridge(p, INK.far, 50, 16, 4, 0.6 + tone);
  p.paint(curve([[16, 60], [24, 42], [40, 36], [62, 36], [76, 44], [84, 60]]), INK.rock, { tone: tone - 0.3, detail: cliff });
  temple(p, 50, 40, 0.6, INK.greek, tone);
  field(p, 58, INK.sand, tone - 0.6);
  for (const [x, y, size] of [[18, 66, 0.9], [36, 64, 0.8], [58, 65, 0.9], [78, 67, 1], [28, 74, 1.1], [68, 76, 1.2]]) house(p, x, y, size, tone);
  wall(p, 80, 16, INK.stone, { tone: tone - 0.1, towers: [14, 40, 56, 84] });
  p.paint(flat(44, 80, 8, 16), INK.leather, { tone: tone - 1.2 });
}

export const HELLAS = {
  // 마케도니아의 서울 펠라의 궁전
  pellaPalace() {
    const p = sky(INK.water, (y) => 2.6 + y / 40);
    ridge(p, INK.far, 44, 20, 5, 0.8);
    p.paint(flat(6, 40, 84, 26), INK.cream, { tone: -0.9 });
    p.paint(shape([[2, 40], [10, 30], [86, 30], [94, 40]], { round: 0.2 }), INK.tribe, { tone: -0.2, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.8 : 0.1) });
    for (let x = 10; x <= 88; x += 11) column(p, x, 43, 21, 0.9);
    p.paint(flat(42, 46, 11, 20), INK.leather, { tone: -1.2 });
    paving(p, 66, INK.sand, 0);
    // 바닥의 자갈 모자이크. 베르기나의 별
    for (let i = 0; i < 8; i += 1) p.paint(ellipse(48, 82, 1.6, 15, i * 22.5), INK.cream, { tone: 0.6, edge: false, clip: (x, y) => y > 71 && y < 93 });
    p.paint(ellipse(48, 82, 5, 4), INK.bronze, { tone: 0.6 });
    for (const x of [24, 70]) banner(p, INK.macedon, x, 48, 24);
    return p;
  },
  // 그림자를 보고 놀란 검은 말
  boukephalas() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 26);
    sun(p, 78, 30, 9);
    ridge(p, INK.far, 58, 16, 7, 0.7);
    field(p, 58, INK.grass, 0);
    p.paint(ellipse(38, 88, 30, 4), INK.grass, { tone: -2, edge: false });
    return gallop(p, 10, false, INK.sand);
  },
  // 아리스토텔레스가 가르친 숲
  mieza() {
    const p = sky(INK.water, (y) => 2.8 + y / 40);
    ridge(p, INK.leaf, 52, 26, 3, 0);
    field(p, 56, INK.grass, 0);
    p.paint(curve([[30, 60], [34, 44], [48, 38], [62, 44], [66, 60]]), INK.rock, { tone: -0.2, detail: cliff }).paint(curve([[41, 60], [42, 50], [48, 46], [54, 50], [55, 60]]), INK.night, { tone: 0 });
    woods(p, [[14, 70, 1.2], [82, 72, 1.3], [27, 58, 0.7], [70, 58, 0.7]]);
    for (const x of [32, 62]) p.paint(flat(x - 9, 78, 18, 3.4, -0.3), INK.stone, { tone: 0.8 }).paint(flat(x - 7, 81, 3, 6), INK.stone).paint(flat(x + 4, 81, 3, 6), INK.stone);
    person(p, 47, 82, 1, INK.cream, { hat: INK.silver, face: true });
    person(p, 30, 79, 0.8, INK.macedon, { hat: INK.ginger, face: true });
    person(p, 66, 79, 0.8, INK.macedon, { hat: INK.leather, face: true });
    return p;
  },
  macedonCamp: () => camp(INK.macedon),
  // 긴 창이 숲을 이룬 들판
  greekField() {
    const p = sky(INK.far, (y) => 2 + y / 36);
    ridge(p, INK.far, 48, 26, 6, 0.7);
    field(p, 50, INK.grass, -0.2);
    phalanx(p, 58, 62, INK.greek, { rows: 2, files: 6, lean: -3, tone: -0.3 });
    phalanx(p, 14, 76, INK.macedon, { rows: 4, files: 7, lean: 6 });
    return p;
  },
  // 벽에 횃불을 건 잔치 자리
  banquet() {
    const p = court(INK.macedon, { throne: false, pillar: INK.leather });
    for (const [x, y] of [[22, 72], [72, 72]]) {
      p.paint(flat(x - 16, y - 2, 32, 6), INK.leather, { tone: 0.6 }).paint(ellipse(x - 10, y - 4, 7, 4), INK.rome, { tone: 0.5 });
      p.paint(curve([[x - 8, y - 2], [x - 4, y - 12], [x + 4, y - 11], [x + 14, y - 4], [x + 14, y - 1]]), INK.cream, { tone: 0.4 }).paint(ellipse(x - 3, y - 16, 4, 4.4), INK.skin, { tone: 0.6 }).paint(ellipse(x - 3, y - 19, 4.4, 2.6), INK.leaf, { tone: 0.8 });
    }
    p.paint(flat(34, 80, 28, 4), INK.leather, { tone: 0.9 }).paint(flat(37, 84, 3, 9), INK.leather).paint(flat(56, 84, 3, 9), INK.leather);
    for (const x of [40, 48, 56]) p.paint(limb(x, 79, 1, x, 75, 1), INK.bronze).paint(ellipse(x, 74, 3.4, 2), INK.bronze, { tone: 1 });
    p.paint(ellipse(48, 58, 8, 10), INK.tribe, { tone: 0.2 }).paint(limb(41, 49, 1.6, 55, 49, 1.6), INK.black, { tone: 0.8 }).line(INK.black, 0, 42, 60, 54, 60, 2);
    return p;
  },
  // 눈 덮인 봉우리 사이의 고개
  mountainPass() {
    const p = sky(INK.far, (y) => 1.8 + y / 34);
    ridge(p, INK.snow, 46, 34, 4, -0.2);
    p.paint(curve([[-6, 100], [-6, 18], [14, 26], [26, 44], [40, 62], [36, 100]]), INK.rock, { tone: -0.2, detail: cliff });
    p.paint(curve([[102, 100], [102, 12], [82, 24], [72, 44], [58, 62], [62, 100]]), INK.rock, { tone: -0.8, detail: cliff });
    p.paint(curve([[46, 58], [52, 58], [58, 72], [78, 100], [20, 100], [40, 72]]), INK.sand, { tone: -0.3, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 4) - 0.5) * 1.4 });
    for (const [x, y, size] of [[46, 66, 0.35], [51, 65, 0.35], [44, 76, 0.6], [54, 78, 0.6], [40, 92, 0.95], [56, 94, 0.95]]) person(p, x, y, size, INK.macedon, { hat: INK.bronze, spear: true });
    woods(p, [[12, 90, 0.8], [86, 92, 0.9]]);
    return p;
  },
  // 가죽 뗏목으로 건너는 큰 강
  greatRiver() {
    const p = sky(INK.dawn, (y) => 1.4 + y / 22);
    sun(p, 30, 36, 6);
    ridge(p, INK.far, 46, 12, 8, 0.6);
    waves(p, INK.water, 45, 0);
    p.paint(curve([[-4, 100], [-4, 86], [30, 84], [70, 90], [100, 84], [100, 100]]), INK.grass, { tone: -0.8 });
    for (const [x, y, size] of [[68, 54, 0.45], [34, 60, 0.6], [62, 72, 0.9]]) {
      p.paint(ellipse(x, y, 17 * size, 5 * size), INK.leather, { tone: 0.3, detail: (px) => (Math.floor(px) % 6 === 0 ? -1 : 0) });
      for (const dx of [-9, 0, 9]) person(p, x + dx * size, y - 1, 0.7 * size, INK.macedon, { hat: INK.bronze, spear: true });
    }
    for (const [x, y] of [[8, 90], [14, 94], [84, 90], [90, 93]]) p.paint(limb(x, y, 1.2, x + 3, y - 20, 0.8), INK.grass, { tone: 0.2 });
    return p;
  },
  greekCity() {
    const p = sky(INK.water, (y) => 2.6 + y / 40);
    city(p);
    return p;
  },
  burningCity() {
    const p = sky(INK.night, (y) => 0.4 + y / 22);
    city(p, -1);
    for (const [x, y, size] of [[24, 68, 0.9], [50, 42, 0.8], [66, 70, 1.1], [40, 74, 0.7], [84, 66, 0.7]]) fire(p, x, y, size);
    return p;
  },
  // 벼랑 아래의 델포이 신전
  delphi() {
    const p = sky(INK.water, (y) => 2.4 + y / 40);
    p.paint(curve([[-6, 70], [-6, 6], [20, -4], [40, 8], [44, 40], [52, 40], [56, 6], [78, -6], [102, 8], [102, 70]]), INK.rock, { tone: -0.1, detail: cliff });
    field(p, 60, INK.grass, -0.6);
    temple(p, 48, 72, 0.95, INK.sea);
    woods(p, [[8, 76, 0.7], [88, 78, 0.8]]);
    p.paint(curve([[44, 74], [52, 74], [60, 86], [74, 100], [30, 100], [40, 86]]), INK.stone, { tone: 0.3, detail: (x, y) => (y % 5 < 1 ? -0.9 : 0) });
    for (const x of [30, 66]) p.paint(flat(x - 4, 82, 8, 9), INK.stone, { tone: 0.4 }).paint(limb(x, 72, 2.2, x, 82, 2.6), INK.bronze, { tone: 0.8 }).paint(ellipse(x, 69, 2.6, 2.8), INK.bronze, { tone: 1 });
    return p;
  },
  greekShips() {
    const p = sky(INK.water, (y) => 2.6 + y / 34);
    ridge(p, INK.far, 46, 16, 6, 0.8);
    waves(p, INK.sea, 46, 0.2);
    ship(p, 'trireme', INK.macedon, 24, 58, 0.34);
    ship(p, 'trireme', INK.macedon, 74, 62, 0.4);
    return ship(p, 'quinquereme', INK.macedon, 47, 88, 0.74, true);
  },
  // 바닷가 언덕의 아킬레우스 무덤
  troy() {
    const p = sky(INK.dawn, (y) => 1.6 + y / 24);
    sun(p, 74, 40, 8);
    waves(p, INK.sea, 48, 0.4);
    glitter(p, 74, 50);
    field(p, 64, INK.grass, -0.3);
    p.paint(curve([[16, 74], [26, 54], [44, 44], [62, 54], [74, 74], [44, 78]]), INK.grass, { tone: 0.2, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 2 });
    p.paint(flat(41, 26, 8, 22), INK.stone, { tone: 0.6 }).paint(shape([[45, 19], [51, 27], [39, 27]], { round: 0.3 }), INK.stone, { tone: 0.9 });
    p.paint(ellipse(45, 35, 6, 6), INK.leaf, { tone: 0.8 }).paint(ellipse(45, 35, 3, 3), INK.stone, { tone: 0.4 });
    person(p, 34, 88, 1.1, INK.macedon, { hat: INK.ginger, spear: true });
    person(p, 52, 88, 1.1, INK.cream, { hat: INK.leather });
    return p;
  },
  // 멍에에 매듭이 묶인 옛 수레
  gordion() {
    const p = court(INK.persia, { throne: false });
    wagon(p, 40, 84, 1.5);
    p.paint(limb(80, 60, 2, 80, 84, 2), INK.leather, { tone: 0.8 });
    for (const [x, y, r, turn] of [[79, 74, 8, 20], [83, 72, 7, 80], [77, 77, 7, 140], [81, 76, 8, 60]]) p.paint(ellipse(x, y, r, r * 0.5, turn), INK.bamboo, { tone: 0.7, detail: (px, py) => (Math.floor(px + py) % 3 === 0 ? -1 : 0.2) });
    return p;
  },
  sickbed: () => bed(INK.macedon),
  persianCourt: () => court(INK.persia),
  indiaPalace() {
    const p = court(INK.india, { pillar: INK.rome });
    for (const side of [-1, 1]) p.paint(limb(48 + side * 13, 58, 1.2, 48 + side * 20, 22, 1), INK.bronze, { tone: 0.4 }).paint(ellipse(48 + side * 21, 18, 5, 11, side * 20), INK.leaf, { tone: 0.8 }).paint(ellipse(48 + side * 21, 15, 2.4, 3.4), INK.qi, { tone: 0.8 });
    return p;
  },
  // 뭍에서 섬으로 이어 가는 둑과 티로스
  tyre() {
    const p = sky(INK.water, (y) => 2.4 + y / 36);
    waves(p, INK.sea, 40, 0.1);
    p.paint(curve([[34, 56], [38, 48], [86, 46], [94, 56], [66, 62]]), INK.rock, { tone: -0.3, detail: cliff });
    for (const [x, y, size] of [[52, 34, 0.9], [66, 32, 1], [78, 35, 0.9]]) house(p, x, y + 2, size);
    wall(p, 38, 18, INK.stone, { from: 38, to: 90, towers: [42, 58, 74, 88], tone: 0.2 });
    p.paint(shape([[-2, 82], [-2, 98], [28, 98], [62, 58], [54, 55]], { round: 0.1 }), INK.stone, { tone: -0.2, detail: (x, y) => (noise(Math.floor(x / 3), Math.floor(y / 2), 4) - 0.5) * 2.4 });
    // 둑 끝의 공성 탑
    p.paint(shape([[37, 34], [48, 34], [50, 64], [35, 64]], { round: 0.1 }), INK.leather, { tone: 0.4, detail: bricks });
    for (const y of [40, 50]) p.dot(INK.black, 0, 41, y, 4, 4);
    ship(p, 'trireme', INK.carthage, 76, 82, 0.44);
    for (const [x, y] of [[10, 90], [18, 86], [28, 80]]) person(p, x, y, 0.7, INK.macedon);
    return p;
  },
  nightFires() {
    const p = starry();
    crescent(p);
    ridge(p, INK.night, 50, 22, 6, 1);
    p.paint(flat(0, 50, SIZE, 46), INK.night, { tone: 0.3, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 2 });
    for (let i = 0; i < 46; i += 1) {
      const y = 48 + (i / 46) ** 1.6 * 24;
      p.paint(ellipse(noise(i, 1, 8) * SIZE, y, 1 + (y - 48) / 16, 1.4 + (y - 48) / 11), INK.dawn, { tone: 2.4 });
    }
    p.paint(curve([[-4, 100], [-4, 82], [30, 78], [66, 82], [100, 78], [100, 100]]), INK.night, { tone: -0.4 });
    person(p, 40, 94, 1.1, INK.macedon, { hat: INK.bronze, spear: true, tone: -0.4 });
    person(p, 56, 94, 1.1, INK.macedon, { hat: INK.ginger, tone: -0.4 });
    return p;
  },
  // 바퀴 달린 탑과 쇠뇌
  siegeWorks() {
    const p = sky(INK.sand, (y) => 2.4 + y / 40);
    ridge(p, INK.sand, 52, 10, 4, 0.2);
    p.paint(curve([[44, 70], [54, 52], [100, 46], [100, 74]]), INK.sand, { tone: -0.3, detail: cliff });
    wall(p, 34, 24, INK.stone, { from: 54, towers: [60, 84], tone: 0.2 });
    field(p, 66, INK.sand, -0.2);
    p.paint(shape([[14, 16], [38, 16], [42, 78], [10, 78]], { round: 0.1 }), INK.leather, { tone: 0.3, detail: bricks });
    for (const y of [24, 38, 52]) p.paint(flat(20, y, 12, 6), INK.black, { tone: 0.4 }).paint(limb(26, y + 3, 1.2, 44, y, 1), INK.leather, { tone: 1 });
    for (const x of [14, 26, 38]) p.paint(ellipse(x, 79, 5, 5), INK.leather, { tone: 0.6 }).paint(ellipse(x, 79, 2, 2), INK.iron, { tone: 0.6 });
    p.paint(limb(58, 84, 2, 74, 76, 2), INK.leather, { tone: 0.8 }).paint(limb(66, 70, 1.4, 74, 90, 1.4), INK.bronze, { tone: 0.5 }).paint(limb(62, 82, 1.6, 58, 94, 1.6), INK.leather).paint(limb(64, 82, 1.6, 72, 94, 1.6), INK.leather);
    person(p, 50, 92, 0.9, INK.macedon, { hat: INK.bronze });
    return p;
  },
  // 파로스섬 맞은편의 바닷가. 흰 가루로 그린 도시
  nileCoast() {
    const p = sky(INK.water, (y) => 2.8 + y / 30);
    waves(p, INK.sea, 36, 0.4);
    p.paint(curve([[54, 42], [62, 36], [84, 35], [94, 42], [74, 45]]), INK.sand, { tone: 0.2 });
    p.paint(flat(68, 20, 8, 16), INK.cream, { tone: 0.3, detail: bricks }).paint(flat(70, 12, 4, 9), INK.cream, { tone: 0.5 }).paint(ellipse(72, 9, 2.4, 3.4), INK.dawn, { tone: 2 });
    p.paint(curve([[-4, 100], [-4, 54], [26, 50], [60, 56], [100, 52], [100, 100]]), INK.sand, { tone: 0.2, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.4 });
    for (let i = 0; i < 5; i += 1) p.line(INK.cream, 4, 26 - i * 3, 62 + i * 7, 74 + i * 3, 62 + i * 7, 1).line(INK.cream, 4, 34 + i * 8, 62, 22 + i * 14, 90, 1);
    palm(p, 12, 78, 0.95);
    palm(p, 86, 82, 1);
    for (const [x, y] of [[40, 58], [46, 55], [54, 57], [60, 54], [50, 60]]) p.line(INK.black, 1, x - 3, y - 2, x, y, 1).line(INK.black, 1, x, y, x + 3, y - 2, 1);
    return p;
  },
  // 사막 한가운데 아몬의 신전
  siwa() {
    const p = sky(INK.dawn, (y) => 2 + y / 30);
    sun(p, 48, 30, 10);
    dunes(p, 48);
    p.paint(curve([[24, 70], [30, 58], [66, 58], [74, 70]]), INK.rock, { tone: 0, detail: cliff });
    for (const x of [30, 54]) p.paint(shape([[x + 2, 34], [x + 12, 34], [x + 15, 60], [x - 1, 60]], { round: 0.1 }), INK.sand, { tone: 0.4, detail: bricks });
    p.paint(flat(43, 42, 11, 18), INK.sand, { tone: 0.1 }).paint(flat(45, 47, 7, 13), INK.black).paint(ellipse(48.5, 41, 6, 2), INK.bronze, { tone: 0.8 });
    palm(p, 18, 78, 0.9);
    palm(p, 78, 80, 1);
    palm(p, 86, 74, 0.7);
    p.paint(ellipse(48, 82, 22, 5), INK.water, { tone: 0.8 });
    return p;
  },
  // 푸른 벽돌의 성문과 층층이 쌓은 탑
  babylon() {
    const p = sky(INK.dawn, (y) => 2.4 + y / 36);
    for (let i = 0; i < 5; i += 1) p.paint(flat(58 + i * 4, 40 - i * 7, 40 - i * 8, 8), INK.sand, { tone: -0.3 + i * 0.1, detail: bricks });
    p.paint(flat(0, 44, SIZE, 26), INK.sand, { tone: -0.2, detail: bricks });
    for (let x = 0; x < SIZE; x += 6) p.paint(flat(x, 41, 3.4, 3.4), INK.sand, { tone: 0.2 });
    for (const x of [22, 58]) {
      p.paint(flat(x, 20, 16, 52), INK.qi, { tone: 0.2, detail: bricks });
      for (const dx of [0, 6, 12]) p.paint(flat(x + dx, 16, 4, 4.4), INK.qi, { tone: 0.6 });
      for (const y of [30, 44, 58]) p.paint(ellipse(x + 8, y, 5, 2.6), INK.bronze, { tone: 0.8 }).dot(INK.bronze, 4, x + 4, y + 2, 1, 3).dot(INK.bronze, 4, x + 11, y + 2, 1, 3);
    }
    p.paint(flat(38, 28, 20, 44), INK.qi, { tone: -0.2, detail: bricks }).paint(curve([[41, 74], [41, 48], [48, 40], [55, 48], [55, 74]]), INK.black, { tone: 0.6 });
    p.paint(limb(38, 30, 1.6, 58, 30, 1.6), INK.bronze, { tone: 0.8 });
    paving(p, 72, INK.sand, 0.2);
    for (const x of [10, 88]) palm(p, x, 82, 0.9);
    person(p, 40, 92, 0.9, INK.persia, { hat: INK.sand });
    person(p, 58, 92, 0.9, INK.cream, { hat: INK.bronze });
    return p;
  },
  persepolis() {
    const p = sky(INK.water, (y) => 2.6 + y / 36);
    ridge(p, INK.rock, 48, 24, 6, 0.2);
    p.paint(flat(8, 28, 80, 5), INK.stone, { tone: 0.6 }).paint(flat(12, 33, 72, 30), INK.leather, { tone: -0.9 });
    for (let x = 14; x <= 84; x += 10) {
      column(p, x, 34, 29, 0.8, INK.sand, 0.4);
      p.paint(ellipse(x, 32, 4.4, 2.6), INK.sand, { tone: 0.8 });
    }
    p.paint(flat(0, 63, SIZE, 33), INK.stone, { tone: 0, detail: bricks });
    for (const side of [-1, 1]) for (let i = 0; i < 7; i += 1) p.paint(flat(48 + side * (10 + i * 5) - (side < 0 ? 5 : 0), 66 + i * 4, 5, 30 - i * 4), INK.stone, { tone: 0.6 });
    for (const [x, y] of [[32, 86], [48, 92], [62, 86]]) person(p, x, y, 0.8, INK.persia, { hat: INK.sand });
    return p;
  },
  persepolisFire() {
    const p = starry();
    ridge(p, INK.night, 46, 24, 6, 0.8);
    p.paint(flat(12, 30, 72, 34), INK.dawn, { tone: 0.2, detail: (x, y) => (cloud(x, y, 8, 3) - 0.5) * 3 });
    p.paint(shape([[8, 26], [54, 28], [50, 33], [10, 33]], { round: 0.1 }), INK.stone, { tone: -0.8 });
    for (let x = 14; x <= 84; x += 10) column(p, x, x > 50 && x < 70 ? 46 : 34, x > 50 && x < 70 ? 17 : 29, 0.8, INK.sand, -1);
    for (const [x, y, size] of [[24, 62, 1.3], [48, 60, 1.7], [74, 62, 1.4], [36, 32, 0.8], [62, 48, 0.8]]) fire(p, x, y, size);
    p.paint(flat(0, 63, SIZE, 33), INK.stone, { tone: -1.2, detail: bricks });
    for (const [x, ink] of [[30, INK.macedon], [44, INK.greek], [60, INK.macedon]]) {
      p.paint(limb(x + 7, 72, 0.9, x + 5, 84, 0.9), INK.leather).paint(ellipse(x + 7, 69, 2, 4), INK.dawn, { tone: 2.6 });
      person(p, x, 92, 1, ink, { hat: INK.leaf, tone: 0 });
    }
    return p;
  },
  // 물 없는 사막의 행군
  desertMarch() {
    const p = sky(INK.sand, (y) => 3 + y / 40);
    sun(p, 66, 18, 8);
    dunes(p, 40);
    for (const [x, y, size] of [[86, 54, 0.4], [79, 55, 0.4], [71, 57, 0.45], [62, 60, 0.5], [52, 65, 0.6], [41, 72, 0.75], [28, 82, 0.95]]) person(p, x, y, size, INK.macedon, { hat: size > 0.9 ? INK.ginger : INK.bronze, spear: true });
    return p;
  },
  snowRange() {
    const p = sky(INK.far, (y) => 1 + y / 30);
    p.paint(curve([[-6, 80], [10, 40], [24, 48], [44, 8], [60, 38], [72, 28], [102, 74]], { round: 0.6 }), INK.snow, { tone: -0.3, detail: (x, y) => (cloud(x + y * 0.7, y, 12, 9) - 0.5) * 2.8 });
    p.paint(curve([[34, 90], [38, 56], [46, 38], [56, 52], [64, 90]]), INK.rock, { tone: -0.4, detail: cliff });
    p.paint(flat(0, 74, SIZE, 22), INK.snow, { tone: 0.2, detail: (x, y) => (cloud(x, y * 1.6, 12, 2) - 0.5) * 2 });
    // 말뚝과 밧줄로 벼랑을 오르는 사람
    p.line(INK.cream, 3, 47, 40, 50, 70, 1);
    for (const [x, y] of [[48, 50], [50, 62], [44, 58]]) person(p, x, y, 0.35, INK.macedon);
    for (const [x, y, size] of [[26, 88, 0.9], [38, 91, 0.9], [66, 89, 0.9]]) person(p, x, y, size, INK.macedon, { hat: INK.bronze, spear: true });
    banner(p, INK.macedon, 78, 58, 28);
    flakes(p, 70, 6);
    return p;
  },
  steppeNorth() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    ridge(p, INK.far, 44, 8, 5, 0.8);
    field(p, 42, INK.bamboo, -0.2);
    p.paint(curve([[-4, 60], [30, 58], [60, 64], [100, 60], [100, 78], [62, 80], [28, 74], [-4, 78]]), INK.water, { tone: 0.2, detail: (x, y) => (cloud(x * 0.4, y * 2.4, 8, 5) - 0.5) * 2.6 });
    for (const [x, y, size] of [[20, 59, 1], [48, 58, 0.95], [77, 61, 1.05]]) rider(p, x, y, size, INK.steppe, x === 48 ? INK.ginger : INK.horse);
    for (const x of [22, 40, 58, 76]) person(p, x, 94, 0.95, INK.macedon, { hat: INK.bronze, spear: true });
    return p;
  },
  indiaHills() {
    const p = sky(INK.water, (y) => 2.8 + y / 40);
    ridge(p, INK.snow, 36, 26, 4, -0.2);
    jungle(p, 54, 24, 6, 0.2);
    p.paint(ellipse(30, 50, 34, 4), INK.snow, { tone: 0.6, edge: false }).paint(ellipse(76, 56, 28, 3), INK.snow, { tone: 0.4, edge: false });
    jungle(p, 70, 20, 9, -0.5);
    field(p, 72, INK.grass, 0);
    woods(p, [[14, 82, 1.1], [82, 80, 1]]);
    palm(p, 66, 82, 0.8);
    for (const [x, y] of [[30, 90], [40, 92], [50, 91]]) person(p, x, y, 0.9, INK.macedon, { hat: INK.bronze, spear: true });
    return p;
  },
  // 우기의 불어난 강
  monsoonRiver() {
    const p = sky(INK.night, (y) => 2 + y / 26);
    p.line(INK.cream, 4, 66, 0, 60, 12, 2).line(INK.cream, 4, 60, 12, 66, 14, 1).line(INK.cream, 4, 66, 14, 58, 30, 1);
    jungle(p, 48, 16, 5, -0.9);
    waves(p, INK.water, 47, -0.8);
    for (const [x, y, size] of [[24, 50, 0.24], [44, 49, 0.22], [72, 51, 0.24]]) {
      p.paint(ellipse(x, y - 6, 34 * size, 22 * size), INK.hide, { tone: -0.6 }).paint(ellipse(x - 34 * size, y - 9, 14 * size, 16 * size), INK.hide, { tone: -0.3 }).paint(limb(x - 42 * size, y - 7, 1.6, x - 46 * size, y + 1, 1.2), INK.hide, { tone: -0.4 });
      p.paint(flat(x - 3, y - 15, 7, 6), INK.india, { tone: 0 });
    }
    for (const [x, y, size] of [[62, 66, 0.6], [34, 78, 0.9]]) {
      p.paint(ellipse(x, y, 20 * size, 5 * size), INK.leather, { tone: -0.2, detail: (px) => (Math.floor(px) % 5 === 0 ? -1 : 0) });
      for (const dx of [-12, 0, 12]) person(p, x + dx * size, y, 0.8 * size, INK.macedon, { hat: INK.bronze, spear: true, tone: 0 });
    }
    p.paint(curve([[-4, 100], [-4, 90], [40, 88], [100, 92], [100, 100]]), INK.leaf, { tone: -1.2 });
    palm(p, 86, 94, 1.1, -0.6);
    rain(p);
    return p;
  },
  // 코끼리를 탄 포로스와 마중 나온 왕
  elephantKing() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 28);
    sun(p, 22, 28, 8);
    jungle(p, 54, 14, 6, -0.3);
    field(p, 58, INK.sand, 0);
    const wrinkle = (x, y) => (Math.floor(y + Math.sin(x * 0.4) * 1.5) % 7 === 0 ? -0.8 : 0.1);
    for (const [x, tone] of [[56, -1], [82, -1], [50, 0], [74, 0]]) p.paint(limb(x, 62, 6.4, x, 84, 5.6), INK.hide, { tone, detail: wrinkle });
    p.paint(ellipse(66, 54, 25, 16), INK.hide, { detail: wrinkle }).paint(ellipse(42, 44, 12, 13), INK.hide, { tone: 0.3, detail: wrinkle });
    p.paint(limb(35, 50, 5, 31, 68, 3.6), INK.hide, { tone: 0.2, detail: wrinkle }).paint(limb(31, 68, 3.6, 26, 72, 2.6), INK.hide, { tone: 0.3 }).paint(limb(38, 54, 2.4, 28, 59, 1.4), INK.cream, { tone: 0.8 });
    p.paint(ellipse(51, 46, 7, 11), INK.hide, { tone: 0.6 }).paint(ellipse(51, 47, 4, 8), INK.skin, { tone: -1.3, edge: false }).dot(INK.black, 0, 37, 42, 3, 3);
    p.paint(curve([[52, 42], [68, 37], [84, 42], [86, 58], [68, 63], [54, 58]]), INK.india, { tone: 0.4, detail: (x) => (Math.floor(x) % 7 === 0 ? -0.9 : 0) }).line(INK.bronze, 4, 55, 58, 85, 58, 2);
    person(p, 68, 42, 1.25, INK.india, { hat: INK.cream, skin: INK.tan, spear: true, face: true });
    person(p, 16, 88, 1.15, INK.macedon, { hat: INK.ginger, face: true });
    return p;
  },
  // 히다스페스 강가의 무덤
  horseGrave() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 24);
    sun(p, 48, 44, 12);
    waves(p, INK.water, 52, 0);
    glitter(p, 48, 54);
    p.paint(curve([[-4, 100], [-4, 72], [26, 64], [48, 60], [72, 64], [100, 74], [100, 100]]), INK.grass, { tone: -0.6, detail: (x, y) => (cloud(x, y, 8, 2) - 0.5) * 1.8 });
    p.paint(flat(36, 66, 24, 6), INK.stone, { tone: 0.3 });
    const one = new Pixels().place(0.44, 27, 28);
    horse(one, INK.bronze, INK.bronze, { mane: INK.bronze });
    p.over(one.finish(1).recolor((ink) => (ink === INK.black || ink === INK.leather || ink === INK.hair || ink === INK.cream ? INK.bronze : ink)));
    p.paint(limb(28, 82, 1, 22, 62, 0.8), INK.grass, { tone: 0.3 }).paint(limb(70, 84, 1, 76, 62, 0.8), INK.grass, { tone: 0.2 });
    person(p, 46, 92, 1, INK.macedon, { hat: INK.ginger });
    return p;
  },
  // 계단 위에 세운 키로스의 무덤
  cyrusTomb() {
    const p = sky(INK.far, (y) => 2.2 + y / 36);
    ridge(p, INK.far, 52, 12, 5, 0.8);
    field(p, 56, INK.bamboo, -0.3);
    for (let i = 0; i < 6; i += 1) p.paint(flat(18 + i * 4, 78 - i * 6, 60 - i * 8, 7, -0.2), INK.stone, { tone: 0.2 + i * 0.06, detail: bricks });
    p.paint(flat(38, 28, 20, 20), INK.stone, { tone: 0.4, detail: bricks }).paint(flat(45, 35, 6, 13), INK.black, { tone: 0.2 });
    p.paint(shape([[48, 16], [61, 29], [35, 29]], { round: 0.1 }), INK.stone, { tone: 0.6 });
    person(p, 24, 92, 1, INK.macedon, { hat: INK.ginger });
    woods(p, [[86, 86, 0.9]]);
    return p;
  },
  // 헤파이스티온을 보내는 밤
  mourning() {
    const p = starry();
    crescent(p);
    ridge(p, INK.night, 56, 16, 6, 0.8);
    p.paint(flat(0, 58, SIZE, 38), INK.night, { tone: 0.6, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 2 });
    for (let i = 0; i < 4; i += 1) p.paint(flat(26 + i * 5, 74 - i * 8, 44 - i * 10, 9), INK.leather, { tone: -0.2, detail: (x) => (Math.floor(x) % 5 === 0 ? -1 : 0) });
    p.paint(curve([[41, 50], [43, 46], [54, 46], [56, 50]]), INK.cream, { tone: 0.6 });
    for (const [x, y, size] of [[32, 74, 0.8], [62, 74, 0.8], [48, 48, 1.2]]) fire(p, x, y, size);
    person(p, 20, 92, 1.2, INK.macedon, { hat: INK.ginger, tone: -0.2 });
    for (const x of [74, 86]) person(p, x, 92, 1, INK.macedon, { hat: INK.bronze, spear: true, tone: -0.8 });
    return p;
  },
  // 한 사람씩 왕의 곁을 지나가는 병사들
  lastFarewell() {
    const p = bed(INK.macedon);
    for (const [x, hat] of [[46, INK.silver], [60, INK.hair], [74, INK.leather], [88, INK.silver]]) person(p, x, 95, 1.15, x === 60 ? INK.cream : INK.macedon, { hat });
    return p;
  },
  // 빈 왕좌 위의 관과 옷과 칼
  successors() {
    const p = court(INK.macedon);
    p.paint(curve([[40, 40], [48, 36], [56, 40], [58, 60], [50, 66], [39, 60]]), INK.macedon, { tone: 0.6, detail: (x, y) => (Math.floor(x - y * 0.4) % 6 === 0 ? -1 : 0) });
    p.paint(ellipse(48, 34, 7, 2.6), INK.cream, { tone: 1 }).paint(curve([[54, 34], [60, 38], [60, 46], [57, 42]]), INK.cream, { tone: 0.6 });
    p.paint(limb(36, 62, 1.6, 60, 54, 1.4), INK.steel, { tone: 0.6 }).paint(limb(38, 58, 1.4, 41, 64, 1.4), INK.bronze, { tone: 0.8 });
    for (const [x, ink] of [[14, INK.khwarezm], [28, INK.qi], [68, INK.greek], [82, INK.rome]]) person(p, x, 94, 1.15, ink, { hat: INK.bronze, spear: true });
    return p;
  },
  // 별이 뜬 들판을 달리는 알렉산드로스
  boundlessRide() {
    const p = starry();
    ridge(p, INK.night, 62, 18, 6, 1.2);
    p.paint(flat(0, 64, SIZE, 32), INK.night, { tone: 1, detail: (x, y) => (cloud(x * 0.5, y * 2, 9, 3) - 0.5) * 2 });
    return gallop(p, 10, true);
  },
};
