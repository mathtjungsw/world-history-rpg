import { INK } from './palette.js';
import { Pixels, SIZE, cloud, curve, ellipse, limb, noise, shape, speck } from './pixels.js';
import { SHIPS } from './ships.js';
import { FULL, flat } from './terrain.js';

// 이야기 배경에 함께 쓰는 하늘, 산, 물, 집, 진영. 화면 모양에 따라 가장자리가 잘리므로 중요한 것은 가운데에 둔다.

export function sky(ink, glow) {
  return new Pixels().paint(FULL, ink, {
    tone: -1.6,
    detail: (x, y) => glow(y) + (cloud(x * 0.6, y * 2, 16, 3) - 0.5) * 1.2,
  });
}

export function ridge(p, ink, base, height, seed, tone = 0) {
  const top = (x) => base - cloud(x, seed * 7, 32, seed) * height - cloud(x, seed * 3, 8, seed) * height * 0.25;
  p.paint({ box: FULL.box, at: (x, y) => (y > top(x) ? [0, 0, 1] : null) }, ink, {
    tone,
    detail: (x, y) => (cloud(x + y * 0.7, y, 12, seed) - 0.5) * 1.8 - (y - top(x)) * 0.012,
  });
}

export function banner(p, team, x, y, height) {
  p.paint(limb(x, y, 1.3, x, y + height, 1.3), INK.leather, { tone: 0.6 });
  p.paint(curve([[x + 1, y + 2], [x + 9, y], [x + 17, y + 3], [x + 15, y + 9], [x + 17, y + 15], [x + 9, y + 13], [x + 1, y + 15]], { round: 0.5 }), team);
}

export function flakes(p, count, seed) {
  for (let i = 0; i < count; i += 1) p.dot(INK.snow, 4, Math.floor(noise(i, 1, seed) * SIZE), Math.floor(noise(i, 2, seed) * SIZE), 1 + (i % 3 === 0), 1 + (i % 3 === 0));
}

// 초가집. x는 가운데, y는 바닥이다.
export function hut(p, x, y, size) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(shape([at(-13, -13), at(13, -13), at(13, 0), at(-13, 0)], { round: 0 }), INK.sand, { tone: -0.7 });
  p.paint(shape([at(-3, -10), at(4, -10), at(4, 0), at(-3, 0)], { round: 0 }), INK.leather, { tone: -1.2 });
  p.paint(curve([at(-18, -11), at(-9, -23), at(0, -26), at(9, -23), at(18, -11), at(0, -9)], { round: 0.5, tilt: -0.3 }), INK.bamboo, {
    tone: -0.6, detail: (px, py) => (Math.floor(px + py * 0.4) % 4 === 0 ? -0.9 : 0.1),
  });
}

// 관문 앞 산길의 새벽
export function camp(team) {
  const p = sky(INK.dawn, (y) => y / 22);
  p.paint(ellipse(58, 34, 7, 7), INK.dawn, { tone: 3 });
  ridge(p, INK.far, 58, 26, 4, 0.3);
  ridge(p, INK.rock, 74, 24, 9, -0.9);
  for (const [x, y] of [[26, 40], [40, 46], [56, 47], [70, 42]]) banner(p, team, x, y, 18);
  p.paint(flat(0, 76, SIZE, 20), INK.grass, { tone: -1.2, detail: (x, y) => (cloud(x, y, 8, 2) - 0.5) * 1.6 });
  p.paint(shape([[42, 76], [54, 76], [74, 96], [22, 96]], { round: 0 }), INK.sand, { tone: -1, detail: (x, y) => (speck(x, y, 4) - 0.5) * 1.2 });
  return p;
}

// 홍문의 장막 안
export function tent(team) {
  const p = new Pixels();
  p.paint(FULL, INK.leather, { tone: -1.1, detail: (x, y) => 1.4 - Math.hypot(x - 48, y - 42) / 30 + (Math.floor(x + Math.abs(x - 48) * 0.1) % 10 < 1 ? -0.8 : 0) });
  for (const side of [-1, 1]) {
    const at = (x) => 48 + side * x;
    p.paint(curve([[at(8), -4], [at(56), -4], [at(56), 70], [at(38), 62], [at(40), 34], [at(26), 14]]), team, { tone: -0.8, detail: (x) => (Math.floor(x) % 7 < 2 ? -0.9 : 0.1) });
    p.paint(limb(at(30), 48, 1.4, at(30), 74, 1.4), INK.bronze);
    p.paint(ellipse(at(30), 47, 5, 2.4), INK.bronze, { tone: 0.5 });
    p.paint(ellipse(at(30), 41, 2.6, 5), INK.dawn, { tone: 2.5 });
  }
  p.paint(flat(0, 74, SIZE, 22), INK.leather, { tone: -0.9, detail: (x, y) => (y % 6 < 1 ? -0.8 : 0) });
  p.paint(flat(24, 66, 48, 5, -0.4), INK.leather, { tone: 0.7 }).paint(flat(27, 71, 4, 10), INK.leather).paint(flat(65, 71, 4, 10), INK.leather);
  for (const x of [34, 48, 61]) p.paint(ellipse(x, 63, 4, 3.4), INK.bronze, { tone: 0.4 });
  return p;
}

// 밤에 에워싼 진영의 불빛
export function siege(team) {
  const p = sky(INK.night, (y) => y / 30);
  for (let i = 0; i < 20; i += 1) p.dot(INK.cream, 3, Math.floor(noise(i, 1, 9) * SIZE), Math.floor(noise(i, 2, 9) * 30));
  ridge(p, INK.night, 54, 22, 7, 0.8);
  for (let i = 0; i < 9; i += 1) {
    const x = 6 + i * 10.5;
    const y = 48 + Math.sin(i * 1.9) * 3;
    p.paint(ellipse(x, y, 2, 3), INK.dawn, { tone: 2.2 });
  }
  p.paint(flat(0, 56, SIZE, 40), INK.night, { tone: 0.2, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 2 });
  for (const [x, y, size] of [[26, 58, 0.8], [70, 58, 0.8], [48, 60, 1.25]]) {
    p.paint(shape([[x, y - 14 * size], [x + 17 * size, y + 10 * size], [x - 17 * size, y + 10 * size]], { round: 0.4 }), team, { tone: -0.9, detail: (px) => (Math.floor(px) % 7 < 1 ? -0.8 : 0) });
    p.paint(shape([[x, y - 5 * size], [x + 5 * size, y + 10 * size], [x - 5 * size, y + 10 * size]], { round: 0.3 }), INK.dawn, { tone: 1.6 });
  }
  return p;
}

// 배 한 척. (x, y)는 물에 닿는 자리의 가운데다.
export function ship(p, type, team, x, y, size, general = false) {
  const one = new Pixels().place(size, x - 48 * size, y - 84 * size);
  SHIPS[type](one, team, general);
  return p.over(one.finish(1));
}

export const waves = (p, ink, top, tone = 0) => p.paint(flat(0, top, SIZE, SIZE - top), ink, {
  tone, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 8, 5) - 0.5) * 2.8 - (y - top) * 0.01,
});

export function starry() {
  const p = sky(INK.night, (y) => y / 34);
  for (let i = 0; i < 26; i += 1) p.dot(INK.cream, 3, Math.floor(noise(i, 1, 6) * SIZE), Math.floor(noise(i, 2, 6) * 40));
  return p;
}

// 달빛이 비친 물결
export function glitter(p, x, top) {
  for (let i = 0; i < 26; i += 1) {
    const y = top + i * 1.7;
    p.dot(INK.cream, 2 + (i % 3), Math.round(x + (noise(i, 3, 9) - 0.5) * (10 + i)), Math.round(y), 3 + (i % 4), 1);
  }
}

// 혀처럼 갈라져 오르는 불꽃. (x, y)는 불이 붙은 바닥의 가운데고 높이는 약 21×size다.
export function flame(p, x, y, size) {
  const side = Math.round(x * 7 + y * 3) % 2 ? 1 : -1;
  const at = (dx, dy) => [x + side * dx * size, y + dy * size];
  const tongues = (points, ink, tone) => p.paint(curve(points.map(([dx, dy]) => at(dx, dy))), ink, { tone, edge: false, contrast: 1.2, detail: (px, py) => (cloud(px * 2.4 / size, py / size, 8, 3) - 0.5) * 1.6 + (y - py) / size / -16 });
  tongues([[-5.6, 0], [-8, -4], [-7.4, -8], [-9.2, -13.4], [-5.4, -9.6], [-4.2, -12], [-4.4, -17], [-1, -21.4], [-0.6, -17], [2, -13], [4, -14.4], [5.4, -18.4], [6, -12.6], [8.4, -9.6], [8, -4], [5.6, 0]], INK.tribe, 1);
  tongues([[-4.4, 0], [-6, -4], [-4.8, -8.4], [-3, -7.6], [-2.6, -12.4], [-0.6, -16.6], [0.4, -11.6], [2.4, -9], [4.6, -12.4], [5.2, -7.6], [6, -3.6], [4.2, 0]], INK.jin, 1.6);
  tongues([[-2.8, 0], [-3.6, -3], [-2, -5.6], [-0.6, -10], [0.8, -6.4], [2.8, -5], [3.4, -2.4], [2.6, 0]], INK.yellow, 2.6);
  p.paint(ellipse(...at(0, -2), 1.6 * size, 2.2 * size), INK.dawn, { tone: 2.4, edge: false, contrast: 1 });
  for (const [dx, dy, r] of [[-7, -17.6, 0.5], [3, -20.6, 0.45], [7.6, -15.6, 0.4]]) p.paint(ellipse(...at(dx, dy), r * size, r * size), INK.jin, { tone: 2, edge: false });
}

// 검은 연기가 오르는 큰불
export function fire(p, x, y, size) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const [dx, dy, r] of [[2, -27, 5], [5.6, -32, 6.4], [2.4, -37.6, 7], [8, -42, 8]]) p.paint(ellipse(...at(dx, dy), r * 1.15 * size, r * 0.8 * size), INK.iron, { tone: -1 + dy * 0.008, edge: false, detail: (px, py) => (cloud(px, py, 6, 4) - 0.5) * 1.6 });
  flame(p, x, y, size * 1.18);
}
