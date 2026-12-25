import { standing } from './beasts.js';
import { INK } from './palette.js';
import { crouch, gown, horseHead, kneeler, person, rider, sleeper } from './people.js';
import { Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, glitter, ridge, sky, starry, waves } from './scene-parts.js';
import { field, paving, sun, wall, woods } from './scenes-hellas.js';
import { candle, chapel, crowd, hall, room, table, timber } from './scenes-jeanne.js';
import { seaView, winter } from './scenes-napoleon.js';
import { city, dunes, pavilion, tents } from './scenes-saladin.js';
import { bristle, cannon, daylight, dusk, galley, gloom, mud, turban } from './scenes-suleiman.js';
import { rain } from './scenes-tang.js';

// 카를 5세 편의 배경. 겐트의 종탑과 불을 뿜는 구리 용, 십자가를 그린 깃발, 가마, 제단이 보이는 침대와 시계의 방은 기록을 따랐고 나머지는 게임용 각색이다.

// ---- 사람

const flatCap = (p, x, y, size, ink, feather = null) => {
  if (feather) p.paint(curve([[x - 3 * size, y - 25 * size], [x - 6.4 * size, y - 28 * size], [x - 7.4 * size, y - 24.4 * size], [x - 6 * size, y - 22 * size], [x - 4.6 * size, y - 24 * size]]), feather, { tone: 0.8 });
  p.paint(ellipse(x, y - 25.4 * size, 5 * size, 1.9 * size, -4), ink, { tone: 0.5 }).paint(limb(x - 3.8 * size, y - 24 * size, 0.6 * size, x + 3.8 * size, y - 24.2 * size, 0.6 * size), ink, { tone: 1 }).paint(ellipse(x - 2.6 * size, y - 24.6 * size, 0.6 * size, 0.6 * size), INK.bronze, { tone: 1.3 });
};
// 짧은 겉옷에 긴 양말을 신은 16세기의 사람
function man(p, x, y, size, ink, { cap = INK.black, feather = null, hair = INK.leather, beard = null, long = 0.5, lift = 0, ...more } = {}) {
  person(p, x, y, size, ink, { robe: false, legs: INK.cream, boots: INK.black, hat: hair, skin: INK.pale, ...more });
  if (beard && !more.back) bristle(p, x, y + lift * size, size, beard, long);
  if (cap) flatCap(p, x, y + lift * size, size, cap, feather);
}
// 황제. age 0 소년, 1 수염 난 젊은이, 2 중년, 3 노인. armor면 금줄을 넣은 갑옷에 진홍 띠를 두른다.
function kaiser(p, x, y, size, { age = 2, armor = false, ink = INK.black, ...more } = {}) {
  const [hair, beard, long] = [[INK.ginger, null, 0], [INK.leather, INK.leather, 0.4], [INK.leather, INK.leather, 0.9], [INK.silver, INK.silver, 1.1]][age];
  const at = (dx, dy) => [x + dx * size, y + (dy + (more.lift ?? 0)) * size];
  man(p, x, y, size, armor ? INK.steel : ink, {
    hair, beard, long, legs: armor ? INK.steel : INK.stone, boots: armor ? INK.steel : INK.black,
    wear: () => {
      if (armor) { for (const dx of [-1.8, 1.8]) p.paint(limb(...at(dx, -15.6), 0.25 * size, ...at(dx * 0.8, -11.8), 0.25 * size), INK.bronze, { tone: 1.2, edge: false }); p.paint(limb(...at(-3, -15.6), 0.75 * size, ...at(3, -10.6), 0.75 * size), INK.rome, { tone: 0.9 }); }
      p.paint(ellipse(...at(0, -13), 0.75 * size, 0.9 * size), INK.yellow, { tone: 1.3 });
    },
    ...more,
  });
}
// 의자에 앉아 무릎까지 옷자락을 덮은 황제. (x, y)는 발이 닿는 바닥이다.
function seated(p, x, y, size, { left = [-4.4, -12.6], right = [4.4, -12.6], ...more } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  kaiser(p, x, y - 5 * size, size, { sit: true, lift: 6.4, left, right, ...more });
  for (const side of [-1, 1]) p.paint(ellipse(...at(side * 2.6 + 0.4, -0.4), 2.2 * size, 1.1 * size), INK.black, { tone: 0.6 });
  p.paint(curve([at(-3.6, -9.8), at(0, -10), at(3.6, -9.8), at(6.6, -7.6), at(6.2, -1.2), at(0, -0.4), at(-6.2, -1.2), at(-6.6, -7.6)]), INK.black, { tone: 0.3, detail: (px, py) => (Math.floor((px - x) / size * 0.9 + 60) % 3 === 0 && py > y - 6.6 * size ? -0.7 : 0.1) });
  for (const side of [-1, 1]) p.paint(ellipse(...at(side * 3.6, -7.4), 2.6 * size, 1.7 * size), INK.black, { tone: 0.8 });
}
// 챙 솟은 쇠모자에 긴 창을 든 병사
function pikeman(p, x, y, size, ink = INK.kaiser, more = {}) {
  person(p, x, y, size, ink, { hat: INK.steel, skin: INK.tan, spear: true, legs: INK.cream, ...more });
  p.paint(limb(x - 4.8 * size, y - 23.6 * size, 0.5 * size, x + 5.4 * size, y - 24.6 * size, 0.4 * size), INK.steel, { tone: 1.1 }).paint(ellipse(x, y - 26.4 * size, 0.7 * size, 1.4 * size), INK.steel, { tone: 1 });
}
const pikes = (p, xs, y, size, ink, more) => xs.forEach((x, i) => pikeman(p, x, y + (i % 2) * size * 1.4, size, ink, more));
const monk = (p, x, y, size, more = {}) => { person(p, x, y, size, INK.snow, { robe: true, hat: INK.leather, skin: INK.tan, wear: () => p.paint(flat(x - 1.4 * size, y - 16 * size, 2.8 * size, 14.6 * size), INK.leather, { tone: 0.3 }), ...more }); if (!more.back) p.paint(ellipse(x, y - 25.2 * size, 2 * size, 0.9 * size), INK.tan, { tone: 0.8 }); };
// 검은 베일을 쓴 여인
const veiled = (p, x, y, size, ink, veil = INK.black, more = {}) => {
  p.paint(curve([[x - 4.4 * size, y - 22 * size], [x, y - 27.4 * size], [x + 4.4 * size, y - 22 * size], [x + 5.6 * size, y - 12 * size], [x - 5.6 * size, y - 12 * size]]), veil, { tone: 0 });
  gown(p, x, y, size, ink, veil, more);
  p.paint(curve([[x - 3.8 * size, y - 20 * size], [x - 3.6 * size, y - 25 * size], [x, y - 27.6 * size], [x + 3.6 * size, y - 25 * size], [x + 3.8 * size, y - 20 * size], [x + 2.8 * size, y - 23 * size], [x, y - 24.6 * size], [x - 2.8 * size, y - 23 * size]]), INK.snow, { tone: 0.7 });
};

// ---- 물건

const chair = (p, x, y, size, { ink = INK.rome, tone = 0.2 } = {}) => {
  p.paint(flat(x - 7 * size, y - 24 * size, 14 * size, 22 * size), ink, { tone }).paint(flat(x - 8 * size, y - 25 * size, 1.8 * size, 25 * size), INK.leather, { tone: 0.5 }).paint(flat(x + 6.2 * size, y - 25 * size, 1.8 * size, 25 * size), INK.leather, { tone: 0.3 });
  p.paint(flat(x - 8 * size, y - 9 * size, 16 * size, 3 * size, -0.2), INK.leather, { tone: 0.6 });
  for (const dx of [-7, 7]) p.paint(ellipse(x + dx * size, y - 25.6 * size, 1.3 * size, 1.3 * size), INK.bronze, { tone: 1.1 });
};
// 가지 친 붉은 빗금 십자의 깃발. side가 1이면 왼쪽으로, -1이면 오른쪽으로 날린다.
const burgundy = (p, x, y, size, h = 36, side = 1) => {
  const at = (dx, dy) => [x + side * dx * size, y - h * size + dy * size];
  p.paint(limb(x, y, 0.6 * size, ...at(0, -2), 0.6 * size), INK.leather, { tone: 0.6 });
  p.paint(curve([at(0, 0), at(-7, -1.4), at(-14, 1), at(-20, -0.6), at(-19, 6), at(-20, 13), at(-13, 14.4), at(-7, 12), at(0, 13)]), INK.snow, { tone: 0.5 });
  p.paint(limb(...at(-17, 1.6), 0.9 * size, ...at(-3, 11), 0.9 * size), INK.rome, { tone: 0.7 }).paint(limb(...at(-3, 1.6), 0.9 * size, ...at(-17, 11.6), 0.9 * size), INK.rome, { tone: 0.7 });
  for (const [dx, dy] of [[-13.6, 2.4], [-14.6, 5.4], [-6.4, 2.6], [-5.4, 5.6], [-13, 11], [-7, 10.4]]) p.paint(limb(...at(dx, dy), 0.45 * size, ...at(dx + (dx < -10 ? -1.4 : 1.4), dy + (dy < 6 ? -1.6 : 1.6)), 0.4 * size), INK.rome, { tone: 0.7 });
};
const cross = (p, x, y, h, { ink = INK.leather, figure = true, tone = 0.4 } = {}) => {
  p.paint(limb(x, y, h * 0.035, x, y - h, h * 0.035), ink, { tone }).paint(limb(x - h * 0.26, y - h * 0.72, h * 0.035, x + h * 0.26, y - h * 0.72, h * 0.035), ink, { tone });
  if (!figure) return;
  p.paint(limb(x - h * 0.2, y - h * 0.75, h * 0.022, x, y - h * 0.68, h * 0.03), INK.pale, { tone: 0.5 }).paint(limb(x + h * 0.2, y - h * 0.75, h * 0.022, x, y - h * 0.68, h * 0.03), INK.pale, { tone: 0.3 }).paint(limb(x, y - h * 0.68, h * 0.05, x, y - h * 0.44, h * 0.03), INK.pale, { tone: 0.4 }).paint(limb(x, y - h * 0.44, h * 0.03, x + h * 0.02, y - h * 0.24, h * 0.02), INK.pale, { tone: 0.3 });
  p.paint(ellipse(x, y - h * 0.79, h * 0.045, h * 0.055), INK.pale, { tone: 0.6 }).paint(flat(x - h * 0.05, y - h * 0.5, h * 0.1, h * 0.07), INK.snow, { tone: 0.9 });
};
// 두 마리 노새 사이에 매단 가마. 창으로 황제의 얼굴이 보인다.
function litter(p, x, y, size, { ink = INK.rome, coat = INK.leather, age = 2 } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  for (const dx of [-25, 21]) { standing(p, x + dx * size, y, size * 0.92, coat, { saddle: INK.leather, mane: INK.black }); }
  p.paint(limb(...at(-30, -10), 0.7 * size, ...at(32, -10), 0.7 * size), INK.leather, { tone: 0.8 });
  p.paint(shape([at(-11, -4), at(-12, -23), at(12, -23), at(11, -4)], { round: 0.2 }), ink, { tone: 0.3, detail: (px) => (Math.floor((px - x) / size + 60) % 4 === 0 ? -0.8 : 0.1) });
  p.paint(curve([at(-13.4, -22), at(-8, -27), at(0, -29), at(8, -27), at(13.4, -22)]), INK.leather, { tone: 0.5 }).paint(limb(...at(-13, -22), 0.7 * size, ...at(13, -22), 0.7 * size), INK.bronze, { tone: 0.9 });
  p.paint(shape([at(-6, -8), at(-6, -20.4), at(6, -20.4), at(6, -8)], { round: 0.2 }), INK.black, { tone: 0.2 });
  const bust = (dx, dy) => [x + dx * size * 0.86, y + 6.6 * size + dy * size * 0.86];
  p.paint(curve([bust(-1.6, -18.6), bust(1.6, -18.6), bust(4.6, -17), bust(5.8, -14.4), bust(5.8, -13), bust(-5.8, -13), bust(-5.8, -14.4), bust(-4.6, -17)]), INK.black, { tone: 0.9 }).paint(ellipse(...bust(0, -15), 0.8 * size, 0.9 * size), INK.yellow, { tone: 1.3 });
  p.paint(ellipse(...bust(0, -22.6), 3.1 * size, 3.7 * size), INK.pale, { tone: 0.5, contrast: 2.2 });
  for (const side of [-1, 1]) p.paint(ellipse(...bust(side * 1.5 + 0.3, -22.8), 0.45 * size, 0.5 * size), INK.black, { tone: -2, edge: false });
  p.paint(curve([bust(-2.4, -21), bust(0, -20.4), bust(2.4, -21), bust(1.8, -18.4), bust(0, -17.2), bust(-1.8, -18.4)]), age > 2 ? INK.silver : INK.leather, { tone: 0.6 });
  p.paint(ellipse(...bust(0, -26.4), 4.8 * size, 1.7 * size), INK.black, { tone: 0.8 });
  for (const side of [-1, 1]) p.paint(curve([at(side * 6.4, -20.6), at(side * 3.6, -20.4), at(side * 5, -14), at(side * 5.6, -8), at(side * 6.6, -8)]), ink, { tone: 0.9 });
}
// 첨탑이 둘 솟은 큰 교회
const minster = (p, x, y, size, tone = 0, ink = INK.stone) => {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(flat(...at(-8, -18), 26 * size, 18 * size), ink, { tone: tone - 0.2 }).paint(shape([at(-9, -17), at(-4, -25), at(16, -25), at(19, -17)], { round: 0.1 }), INK.roof, { tone });
  for (const dx of [-10, 0]) { p.paint(flat(...at(dx, -26), 7 * size, 26 * size), ink, { tone: tone + 0.2, detail: (px, py) => (Math.floor((py - y) / size + 60) % 7 === 0 ? -0.6 : 0.1) }).paint(shape([at(dx - 0.6, -25.6), at(dx + 3.5, -41), at(dx + 7.6, -25.6)], { round: 0 }), INK.roof, { tone: tone + 0.4 }).paint(limb(...at(dx + 3.5, -15), 1 * size, ...at(dx + 3.5, -21), 1 * size), INK.black, { tone: tone - 0.3 }); }
  p.paint(curve([at(-3.4, 0), at(-3.4, -5), at(-1.4, -8), at(0.6, -5), at(0.6, 0)]), INK.leather, { tone: tone - 0.8 });
  for (const dx of [10, 14.6]) p.paint(limb(...at(dx, -4), 0.9 * size, ...at(dx, -12), 0.9 * size), INK.dawn, { tone: tone + 0.2 });
};
// 흙을 채운 바구니. 참호 앞에 줄지어 세운다.
const gabions = (p, from, to, y, size) => { for (let x = from; x <= to; x += 8 * size) p.paint(flat(x - 3.6 * size, y - 10 * size, 7.2 * size, 10 * size), INK.bamboo, { tone: 0.1, detail: (px, py) => ((Math.floor(px / size) + Math.floor(py / size)) % 3 === 0 ? -0.9 : 0.2) }).paint(ellipse(x, y - 10 * size, 3.8 * size, 1.5 * size), INK.leather, { tone: 0.3 }); };
const orange = (p, x, y, size, tone = 0.2) => {
  p.paint(limb(x, y, 1.1 * size, x + 0.4 * size, y - 13 * size, 0.9 * size), INK.leather, { tone: tone - 0.2 });
  p.paint(ellipse(x, y - 19 * size, 9 * size, 8.4 * size), INK.leaf, { tone, detail: (px, py) => (cloud(px, py, 3 * size, 4) - 0.5) * 2.6 });
  for (const [dx, dy] of [[-5, -18], [-1, -23], [4, -20], [2, -15], [-3, -14], [6, -16]]) p.paint(ellipse(x + dx * size, y + dy * size, 1.2 * size, 1.2 * size), INK.jin, { tone: 1 });
};
const dial = (p, x, y, r, { face = INK.cream, rim = INK.bronze, hour = 2, stars = false } = {}) => {
  p.paint(ellipse(x, y, r, r), rim, { tone: 0.8 }).paint(ellipse(x, y, r * 0.8, r * 0.8), face, { tone: 0.8 });
  if (stars) p.paint(ellipse(x, y, r * 0.5, r * 0.5), INK.night, { tone: 0.8 }).paint(ellipse(x + r * 0.2, y - r * 0.2, r * 0.14, r * 0.14), INK.yellow, { tone: 1.3 }).paint(ellipse(x - r * 0.2, y + r * 0.12, r * 0.1, r * 0.1), INK.snow, { tone: 1.3 });
  for (let i = 0; i < 12; i += 1) p.paint(ellipse(x + Math.cos(i * 0.5236) * r * 0.66, y + Math.sin(i * 0.5236) * r * 0.66, r * 0.05, r * 0.05), INK.black, { tone: -1, edge: false });
  const a = (hour / 12) * Math.PI * 2 - Math.PI / 2;
  p.paint(limb(x, y, r * 0.05, x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42, r * 0.04), INK.black, { tone: -1, edge: false }).paint(limb(x, y, r * 0.04, x, y - r * 0.6, r * 0.03), INK.black, { tone: -1, edge: false }).paint(ellipse(x, y, r * 0.09, r * 0.09), INK.rome, { tone: 1 });
};
const cat = (p, x, y, size, ink = INK.iron) => {
  p.paint(curve([[x - 4 * size, y], [x - 4 * size, y - 4 * size], [x, y - 6.4 * size], [x + 3 * size, y - 4 * size], [x + 3 * size, y]]), ink, { tone: 0.3 }).paint(ellipse(x + 2.4 * size, y - 7.4 * size, 2.4 * size, 2.1 * size), ink, { tone: 0.6 });
  for (const dx of [1, 3.6]) p.paint(shape([[x + (dx - 0.8) * size, y - 8.6 * size], [x + dx * size, y - 11 * size], [x + (dx + 0.9) * size, y - 8.6 * size]]), ink, { tone: 0.6 });
  p.paint(limb(x - 3.6 * size, y - 0.8 * size, 0.7 * size, x - 8 * size, y - 3 * size, 0.6 * size), ink, { tone: 0.5 }).dot(INK.yellow, 4, x + 1.6 * size, y - 7.8 * size, size * 0.7, size * 0.7).dot(INK.yellow, 4, x + 3.2 * size, y - 7.8 * size, size * 0.7, size * 0.7);
};
const lantern = (p, x, y, size) => p.paint(ellipse(x, y, 7 * size, 7 * size), INK.dawn, { tone: 1, edge: false, clip: (px, py) => (Math.floor(px * 2) + Math.floor(py * 2)) % 2 === 0 }).paint(flat(x - 1.8 * size, y - 2.6 * size, 3.6 * size, 5.2 * size), INK.yellow, { tone: 2 }).paint(limb(x - 2 * size, y - 2.8 * size, 0.6 * size, x + 2 * size, y - 2.8 * size, 0.6 * size), INK.iron, { tone: 0.6 }).paint(limb(x - 2 * size, y + 2.8 * size, 0.6 * size, x + 2 * size, y + 2.8 * size, 0.6 * size), INK.iron, { tone: 0.6 });
const storm = (top) => { const p = sky(INK.night, (y) => 0.9 + y / 40); for (const [x, y, r] of [[14, 8, 20], [44, 4, 24], [78, 9, 22]]) p.paint(ellipse(x, y, r, r * 0.42), INK.iron, { tone: -0.9, edge: false, detail: (px, py) => (cloud(px, py, 9, 4) - 0.5) * 2 }); if (top) waves(p, INK.sea, top, -0.8); return p; };
const sheet = (p, x, y, w, h, ink = INK.cream) => { p.paint(flat(x, y, w, h, -0.1), ink, { tone: 0.9 }); for (let i = 1; i < h / 1.8; i += 1) p.paint(limb(x + w * 0.16, y + i * 1.7, 0.2, x + w * 0.8, y + i * 1.7, 0.2), INK.iron, { tone: 0, edge: false }); };
// 넓은 침대에 누운 사람
const bed = (p, x, y, size, cover, face) => {
  p.paint(flat(x - 4 * size, y - 22 * size, 4 * size, 24 * size), INK.leather, { tone: 0.4 }).paint(flat(x, y - 9 * size, 44 * size, 10 * size), INK.leather, { tone: 0.1 });
  p.paint(curve([[x + 1 * size, y - 9 * size], [x + 1 * size, y - 15 * size], [x + 8 * size, y - 17 * size], [x + 15 * size, y - 14 * size], [x + 15 * size, y - 9 * size]]), INK.snow, { tone: 0.8 });
  sleeper(p, x + 9.4 * size, y - 15 * size, 4.6 * size, face);
  p.paint(curve([[x + 12 * size, y - 1 * size], [x + 12.6 * size, y - 13 * size], [x + 22 * size, y - 17 * size], [x + 34 * size, y - 15 * size], [x + 44 * size, y - 12 * size], [x + 45 * size, y - 1 * size]]), cover, { tone: 0.3, detail: (px, py) => (Math.floor((px + py * 0.5) / size) % 7 === 0 ? -0.8 : 0.1) });
};

export const CHARLES5 = {
  // 불을 뿜는 구리 용의 종탑과 등불 줄
  c5Ghent() {
    const p = starry();
    for (const [x, y, s, r] of [[4, 56, 0.8, INK.tribe], [84, 56, 0.86, INK.roof], [98, 58, 0.8, INK.tribe]]) timber(p, x, y, s, -0.4, r);
    minster(p, 70, 54, 0.8, -0.5);
    // 종탑
    const q = new Pixels().place(0.92, 2.6, 5);
    q.paint(flat(26, 18, 14, 40), INK.stone, { tone: -0.1, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.8 : 0.1) }).paint(flat(24.6, 16, 16.8, 3), INK.stone, { tone: 0.5 }).paint(shape([[27, 16], [33, 5], [39, 16]], { round: 0.1 }), INK.roof, { tone: 0.3 });
    for (const y of [24, 36]) for (const x of [30, 36]) q.paint(limb(x, y + 4, 1.4, x, y, 1.4), INK.dawn, { tone: 1.4 });
    dial(q, 33, 48, 4, { hour: 9 });
    // 용. 입과 꼬리로 불을 뿜는다.
    q.paint(curve([[25, 5], [28, 2], [33, 3.4], [39, 1.4], [43, 4], [40, 6], [35, 6.4], [30, 6.6]]), INK.bronze, { tone: 0.9 }).paint(shape([[32, 3.4], [30, -3], [37, 2.4]], { round: 0.3 }), INK.bronze, { tone: 0.5 }).paint(ellipse(43.4, 3.4, 2.4, 1.7), INK.bronze, { tone: 1.2 });
    q.paint(curve([[45, 3], [51, 0.6], [57, 2.4], [52, 4], [56, 6], [49, 5.6], [45, 4.4]]), INK.jin, { tone: 1.8 }).paint(curve([[25, 5], [19, 3], [14, 5.4], [18, 6.4], [16, 9], [22, 7.6]]), INK.jin, { tone: 1.6 });
    // 탑과 탑 사이의 등불
    for (let i = 0; i <= 8; i += 1) { const t = i / 8; const [x, y] = [41 + t * 22, 17 + t * 6 + Math.sin(t * Math.PI) * 7]; if (i) q.line(INK.leather, 2, 41 + (t - 0.125) * 22, 17 + (t - 0.125) * 6 + Math.sin((t - 0.125) * Math.PI) * 7, x, y, 0.5); q.paint(ellipse(x, y + 1.6, 1.4, 1.7), INK.yellow, { tone: 2 }); }
    p.over(q.finish(1));
    paving(p, 57, INK.stone, -0.9);
    // 포대기에 싸인 아기
    gown(p, 48, 62, 1.15, INK.lily, INK.leather, { look: -0.4 });
    p.paint(ellipse(48.4, 50.4, 4.8, 2.7, -14), INK.cream, { tone: 0.9 }).paint(ellipse(52, 48.6, 2, 1.9), INK.pale, { tone: 0.8 }).dot(INK.black, 0, 51.4, 48.2, 0.8, 0.8).dot(INK.black, 0, 53, 48.2, 0.8, 0.8);
    man(p, 32, 62, 1.1, INK.pompey, { feather: INK.snow, look: 0.8, pose: 'raise' }); person(p, 64, 63, 1.05, INK.tribe, { look: -0.8, pose: 'open' }); person(p, 20, 64, 1, INK.leaf, { look: 0.8, hat: INK.leather }); man(p, 76, 64, 1, INK.stone, { cap: INK.rome, look: -0.8 });
    return p;
  },
  // 갇힌 방에서 아이들을 보는 어머니
  c5Mother() {
    const p = hall({ ink: INK.stone, tone: -1.1, floor: INK.leather });
    p.paint(curve([[14, 34], [14, 16], [20, 9], [26, 16], [26, 34]]), INK.far, { tone: 1.6 }); for (const x of [17, 20, 23]) p.paint(limb(x, 11, 0.5, x, 34, 0.5), INK.iron, { tone: -0.4 });
    cross(p, 48, 34, 20);
    chair(p, 33, 60, 1.05, { ink: INK.leather, tone: -0.2 });
    veiled(p, 36, 62, 1.35, INK.black, INK.black, { look: 0.8, reach: [7, -13] });
    man(p, 62, 62, 1.25, INK.rome, { hair: INK.ginger, look: -0.8, feather: INK.snow, pose: 'fold', skin: INK.pale });
    gown(p, 77, 62, 1.15, INK.leaf, INK.ginger, { look: -0.8 });
    table(p, 14, 52, 9); candle(p, 14, 52);
    return p;
  },
  // 금화 상자와 왕관
  c5Crown() {
    const p = hall({ ink: INK.stone, tone: -0.7, glass: true, rug: INK.rome, floor: INK.leather });
    // 뒤에 앉은 선제후들
    [INK.rome, INK.rome, INK.rome, INK.pompey, INK.schmalk, INK.leaf, INK.night].forEach((ink, i) => { const x = 14 + i * 11.4; person(p, x, 46, 0.92, ink, { robe: true, hat: i < 3 ? INK.silver : INK.leather, skin: INK.pale, look: i < 3 ? 0.6 : -0.6, wear: () => p.paint(limb(x - 3, 32, 1.2, x + 3, 32, 1.2), INK.snow, { tone: 0.9 }) }); p.paint(ellipse(x, 22.4, 4.2, 1.8), ink, { tone: 0.9 }); });
    p.paint(flat(16, 47, 64, 5, -0.2), INK.leather, { tone: 0.7 }).paint(flat(18, 52, 60, 9), INK.rome, { tone: 0.2, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) });
    // 왕관
    p.paint(ellipse(48, 47, 8, 2.4), INK.pompey, { tone: 0.8 }).paint(shape([[42, 46], [41, 37], [44.6, 41], [48, 35], [51.4, 41], [55, 37], [54, 46]], { round: 0.1 }), INK.bronze, { tone: 1.2 }).paint(curve([[44, 41], [48, 33], [52, 41], [48, 36.4]]), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 43.4, 1.5, 1.7), INK.rome, { tone: 1.3 }); for (const x of [44, 52]) p.paint(ellipse(x, 43.6, 1, 1.1), INK.water, { tone: 1.3 });
    // 금화가 넘치는 상자
    p.paint(flat(58, 41, 17, 7), INK.leather, { tone: 0.2 }).paint(curve([[57, 41], [58, 34], [74, 34], [75, 41]]), INK.leather, { tone: -0.3 }); for (let i = 0; i < 26; i += 1) p.paint(ellipse(59 + noise(i, 1, 4) * 15, 41 - noise(i, 2, 4) * 3.6, 1.4, 0.9), INK.yellow, { tone: 1.2 });
    man(p, 80, 64, 1.3, INK.leather, { cap: null, hair: INK.bronze, robe: true, look: -0.8, right: [-1, -12], left: [-6, -13] }); sheet(p, 66, 43, 7, 10);
    man(p, 18, 64, 1.3, INK.rome, { hair: INK.ginger, feather: INK.snow, look: 0.8 });
    return p;
  },
  // 황제와 책 더미 앞의 수도사
  c5Worms() {
    const p = hall({ ink: INK.stone, tone: -0.7, glass: true, floor: INK.stone, rug: INK.lily });
    p.paint(shape([[8, 6], [36, 6], [38, 13], [6, 13]], { round: 0.1 }), INK.rome, { tone: 0.6 }).paint(flat(9, 13, 26, 40), INK.rome, { tone: -0.3, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.7 : 0.1) }).paint(curve([[22, 18], [15, 22], [17, 30], [22, 27], [27, 30], [29, 22]]), INK.black, { tone: 0.6 });
    crowd(p, 46, 0.82, 42, 98, -0.4);
    p.paint(flat(6, 53, 34, 4, -0.2), INK.stone, { tone: 0.6 });
    chair(p, 22, 54, 1.1);
    seated(p, 22, 55, 1.2, { age: 0, look: 0.8 });
    // 책을 쌓은 상
    table(p, 52, 50, 10); for (const [i, ink] of [INK.rome, INK.leather, INK.leaf, INK.water, INK.leather].entries()) p.paint(flat(44 + (i % 2) * 1.6, 47.6 - i * 2.6, 14, 2.6), ink, { tone: 0.6 }).paint(flat(56 + (i % 2) * 1.6, 48 - i * 2.6, 2, 1.8), INK.cream, { tone: 0.8 });
    person(p, 70, 63, 1.45, INK.black, { robe: true, hat: INK.leather, skin: INK.pale, look: -0.8, left: [-6.6, -12.6], right: [1.4, -12] }); p.paint(ellipse(70, 26.4, 3.4, 1.4), INK.pale, { tone: 0.8 });
    person(p, 88, 62, 1.15, INK.rome, { robe: true, hat: INK.rome, skin: INK.tan, look: -0.8, pose: 'fold' });
    return p;
  },
  // 이긴 소식을 듣고 혼자 기도하는 황제
  c5Pavia() {
    const p = hall({ ink: INK.stone, tone: -1, floor: INK.leather, glass: true });
    p.paint(flat(54, 38, 34, 18), INK.stone, { tone: 0.2 }).paint(flat(52, 35, 38, 4, -0.2), INK.snow, { tone: 0.8 }).paint(flat(55, 39, 32, 5), INK.snow, { tone: 0.5, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.8 : 0.2) });
    cross(p, 71, 35, 27); for (const x of [59, 83]) candle(p, x, 35);
    kneeler(p, 50, 63, 1.5, INK.black, { side: 1, hat: INK.leather, skin: INK.pale }); p.paint(ellipse(55, 41, 2.6, 2.2), INK.leather, { tone: 0.5 });
    p.paint(flat(38, 63, 30, 3, -0.2), INK.rome, { tone: 0.4 });
    // 문간의 전령
    p.paint(curve([[6, 58], [6, 24], [14, 14], [24, 14], [32, 24], [32, 58]]), INK.leather, { tone: -1.2 });
    man(p, 19, 62, 1.25, INK.kaiser, { feather: INK.yellow, look: 0.8, boots: INK.leather, legs: INK.leather, right: [6, -13] }); sheet(p, 23, 42, 7, 5); p.paint(ellipse(28.6, 46, 1.2, 1.2), INK.rome, { tone: 1 });
    man(p, 6, 63, 1.1, INK.pompey, { hair: INK.silver, robe: true, beard: INK.silver, look: 0.8 });
    return p;
  },
  // 알함브라의 연못 앞에 선 두 사람
  c5Seville() {
    const p = daylight();
    ridge(p, INK.snow, 16, 9, 5, 0.6);
    p.paint(flat(0, 14, SIZE, 30), INK.adobe, { tone: 0.3, detail: (x, y) => (y < 22 ? ((Math.floor(x) + Math.floor(y)) % 4 === 0 ? -0.8 : 0.2) : 0) }).paint(flat(0, 12, SIZE, 3), INK.tribe, { tone: 0.4 }).paint(flat(36, 2, 24, 14), INK.adobe, { tone: 0.5 }).paint(flat(35, 0, 26, 3), INK.tribe, { tone: 0.5 });
    for (const x of [42, 48, 54]) p.paint(limb(x, 12, 1.4, x, 8, 1.4), INK.leather, { tone: -1 });
    for (let x = 6; x < SIZE; x += 12) { p.paint(curve([[x - 4.8, 44], [x - 4.8, 30], [x - 5.4, 27], [x, 21], [x + 5.4, 27], [x + 4.8, 30], [x + 4.8, 44]]), INK.leather, { tone: -1 }).paint(limb(x + 6, 44, 0.8, x + 6, 28, 0.7), INK.snow, { tone: 0.8 }); }
    paving(p, 44, INK.cream, 0.1);
    p.paint(shape([[28, 45.6], [68, 45.6], [76, 57], [20, 57]], { round: 0 }), INK.water, { tone: 0.4, detail: (x, y) => (cloud(x, y * 3, 7, 2) - 0.5) * 1.8 }).paint(shape([[38, 46.4], [58, 46.4], [60, 55], [36, 55]], { round: 0 }), INK.adobe, { tone: 0.6, edge: false, clip: (x, y) => Math.floor(y * 1.5) % 3 === 0 });
    orange(p, 12, 52, 1.1); orange(p, 86, 52, 1.1);
    kaiser(p, 34, 63, 1.4, { age: 1, ink: INK.night, look: 0.8, right: [6.4, -11] });
    gown(p, 56, 64, 1.45, INK.rome, INK.ginger, { look: -0.8, reach: [-7, -11.4] }); for (let i = -3; i <= 3; i += 1) p.paint(ellipse(56 + i * 1.5, 28.6 + i * i * 0.16, 0.8, 0.8), INK.snow, { tone: 1.4 });
    return p;
  },
  // 십자가 깃발을 올린 함대
  c5Fleet() {
    const p = seaView(false, 26);
    for (const [x, y, s, ink] of [[14, 32, 0.4, INK.lily], [82, 31, 0.36, INK.leaf], [44, 30, 0.3, INK.rome], [66, 38, 0.5, INK.kaiser]]) galley(p, x, y, s, { ink, tone: 0.1 });
    p.paint(curve([[-6, 104], [-6, 53], [20, 53], [48, 53], [76, 51], [102, 46], [102, 104]]), INK.leather, { tone: 0.2, detail: (x, y) => (Math.floor(y + x * 0.05) % 6 === 0 ? -0.9 : 0.1) }).paint(limb(-4, 52, 1.4, 102, 47, 1.4), INK.bronze, { tone: 0.6 });
    // 십자가의 그리스도를 그린 큰 깃발
    p.paint(limb(28, 56, 1, 28, -4, 1), INK.leather, { tone: 0.6 }).paint(curve([[29, 0], [40, -1], [52, 2], [64, 0], [63, 14], [65, 28], [52, 27], [40, 25], [29, 28]]), INK.rome, { tone: 0.6, detail: (x) => Math.sin(x * 0.3) * 0.5 });
    cross(p, 46, 25, 22, { ink: INK.bronze, tone: 0.9 });
    kaiser(p, 48, 63, 1.4, { armor: true, age: 1, look: 0.4, pose: 'hip' });
    man(p, 68, 62, 1.25, INK.leaf, { cap: INK.leaf, feather: INK.snow, beard: INK.leather, look: -0.8, pose: 'open' });
    man(p, 26, 63, 1.25, INK.black, { hair: INK.snow, beard: INK.snow, long: 2.2, robe: true, look: 0.8, right: [6.4, -13] });
    return p;
  },
  // 빵 한 덩이를 내민 사람
  c5Baker() {
    const p = starry();
    waves(p, INK.sea, 30, -1); glitter(p, 78, 32);
    // 바닷가의 골레타 성채
    p.paint(flat(62, 20, 20, 13), INK.sand, { tone: -0.8 }).paint(ellipse(62, 32, 5, 14), INK.sand, { tone: -0.6, clip: (x, y) => y < 33 }).paint(ellipse(83, 32, 5, 12), INK.sand, { tone: -0.9, clip: (x, y) => y < 33 }); for (const x of [68, 74, 79]) p.paint(ellipse(x, 26, 0.8, 1.2), INK.dawn, { tone: 2 });
    dunes(p, 38, -0.7);
    tents(p, [[8, 44, 0.4], [88, 46, 0.44]], INK.kaiser);
    gabions(p, 28, 66, 45, 0.7);
    pavilion(p, 18, 58, 1.1, INK.kaiser, 0);
    kaiser(p, 36, 63, 1.4, { armor: true, age: 1, look: 0.8, right: [7.4, -13], left: [-3.4, -9.6] });
    turban(p, 60, 62, 1.35, INK.cream, { beard: INK.hair, skin: INK.umber, look: -0.8, cap: INK.leather, left: [-5.6, -11], right: [-1, -10] });
    p.paint(ellipse(53, 46.6, 5.4, 3.2, -8), INK.sand, { tone: 0.9 }); for (const x of [50.6, 53, 55.4]) p.line(INK.leather, 2, x - 1, 45, x + 1, 48, 0.7);
    pikeman(p, 80, 62, 1.15, INK.kaiser, { look: -0.8 });
    lantern(p, 47, 58, 0.7);
    return p;
  },
  // 더위 속에서 대포를 끄는 병사들
  c5March() {
    const p = sky(INK.dawn, (y) => 1.8 + y / 40);
    sun(p, 70, 13, 8);
    dunes(p, 34, 0.2);
    woods(p, [[8, 40, 0.5], [18, 37, 0.42], [88, 39, 0.5]], -0.2);
    burgundy(p, 60, 56, 0.8, 58);
    cannon(p, 18, 58, 1.1, 1, 0.3);
    person(p, 36, 59, 1.05, INK.cream, { robe: false, legs: INK.kaiser, look: 0.8, left: [-5, -11], right: [4, -11], stride: 1.5, skin: INK.tan });
    person(p, 48, 60, 1.05, INK.cream, { robe: false, legs: INK.schmalk, look: 0.8, left: [-5, -11], right: [4, -11], stride: 1.5, skin: INK.tan, hat: INK.leather });
    for (const x of [36, 48]) p.paint(limb(26, 54, 0.5, x + 4, x > 40 ? 48.6 : 47.4, 0.5), INK.bamboo, { tone: 0.8 });
    rider(p, 72, 61, 1.3, INK.steel, INK.leather, { run: false, saddle: INK.rome, skin: INK.pale, hat: INK.leather }); flatCap(p, 73.4, 62, 1.3, INK.black); p.paint(limb(69, 38, 0.9, 76, 46, 0.9), INK.rome, { tone: 0.9 });
    crouch(p, 58, 66, 0.9, INK.cream, { side: -1, low: false, skin: INK.tan });
    return p;
  },
  // 불타는 도시에서 나온 사람들과 책장 한 장
  c5Tunis() {
    const p = dusk();
    city(p, 38, -0.4);
    for (const [x, y, s] of [[14, 30, 0.6], [80, 32, 0.7], [60, 28, 0.45]]) fire(p, x, y, s);
    wall(p, 30, 14, INK.sand, { towers: [10, 86], tone: -0.4 });
    p.paint(curve([[38, 46], [38, 32], [42, 25], [48, 22], [54, 25], [58, 32], [58, 46]]), INK.black, { tone: 0.2 }).paint(curve([[36, 46], [36, 31], [41, 23], [48, 19.6], [55, 23], [60, 31], [60, 46], [57, 46], [57, 32], [53, 26], [48, 23], [43, 26], [39, 32], [39, 46]]), INK.sand, { tone: 0.4 });
    paving(p, 45, INK.sand, -0.7);
    // 풀려난 사람들
    for (const [x, y, ink, look] of [[42, 53, INK.stone, 0.4], [52, 52, INK.leather, -0.4]]) person(p, x, y, 0.9, ink, { robe: false, skin: INK.tan, look, pose: 'open' });
    person(p, 32, 61, 1.2, INK.stone, { robe: false, skin: INK.tan, look: 0.8, pose: 'raise' }); p.paint(limb(39.6, 37, 0.6, 41, 44, 0.6), INK.iron, { tone: 0.8 }).paint(ellipse(41, 45.4, 1.2, 1.6), INK.iron, { tone: 0.8 });
    turban(p, 18, 62, 1.25, INK.adobe, { beard: INK.leather, cloth: INK.cream, cap: INK.leather, look: 0.8, right: [6, -12] }); p.paint(limb(25.6, 46.6, 0.5, 25.6, 52, 0.5), INK.bronze, { tone: 1.3 }).paint(ellipse(25.6, 45.6, 1.3, 1.3), INK.bronze, { tone: 1.2 });
    // 책 지기
    kneeler(p, 70, 64, 1.45, INK.night, { side: -1, hat: INK.snow, skin: INK.umber }); p.paint(ellipse(69, 35.6, 5, 2.6), INK.snow, { tone: 0.7 }).paint(curve([[63, 41], [68, 42], [67, 48], [64, 50]]), INK.snow, { tone: 0.6 }); sheet(p, 56, 48, 7, 8);
    for (const [x, y] of [[80, 60], [86, 64], [82, 66]]) p.paint(flat(x, y, 6, 3, -0.3), INK.leather, { tone: -0.8 }); for (let i = 0; i < 9; i += 1) p.dot(INK.jin, 3, 60 + noise(i, 1, 8) * 34, 20 + noise(i, 2, 8) * 34, 1, 1);
    return p;
  },
  // 검은 천을 드리운 수도원
  c5Mourning() {
    const p = hall({ ink: INK.stone, tone: -1, floor: INK.stone, glass: true });
    for (const x of [2, 76]) p.paint(flat(x, 4, 18, 48), INK.black, { tone: 0, detail: (px) => (Math.floor(px) % 5 === 0 ? -0.8 : 0.2) });
    // 꽃을 얹은 관대와 초
    p.paint(flat(32, 41, 32, 13), INK.black, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.7 : 0.1) }).paint(flat(30, 38, 36, 4, -0.2), INK.black, { tone: 0.8 }).paint(limb(48, 42, 0.9, 48, 53, 0.9), INK.bronze, { tone: 1 }).paint(limb(44, 45.6, 0.9, 52, 45.6, 0.9), INK.bronze, { tone: 1 });
    p.paint(shape([[43, 38], [42, 32], [45, 35], [48, 31], [51, 35], [54, 32], [53, 38]], { round: 0.1 }), INK.bronze, { tone: 1.1 }); for (const [x, ink] of [[37, INK.snow], [40, INK.rome], [57, INK.rome], [60, INK.snow]]) p.paint(ellipse(x, 37, 1.8, 1.5), ink, { tone: 1 });
    for (const x of [27, 69]) { p.paint(limb(x, 56, 0.9, x, 40, 0.8), INK.bronze, { tone: 0.6 }); candle(p, x, 40); }
    kaiser(p, 40, 64, 1.45, { age: 2, look: 0.6, robe: true, right: [6.6, -10] });
    man(p, 60, 64, 1.05, INK.black, { cap: null, hair: INK.yellow, look: -0.8, legs: INK.black, left: [-6.4, -13] });
    monk(p, 82, 63, 1.15, { look: -0.8, pose: 'fold' });
    person(p, 14, 64, 1.2, INK.snow, { robe: false, legs: INK.stone, look: 0.8, hat: INK.leather, wear: () => p.paint(limb(12, 45, 0.7, 17, 47, 0.7), INK.bamboo, { tone: 0.9 }).paint(limb(15, 47, 0.7, 15, 54, 0.7), INK.bamboo, { tone: 0.9 }) });
    return p;
  },
  // 흐린 하늘 아래 알제 앞에 선 배들
  c5Late() {
    const p = gloom();
    ridge(p, INK.rock, 28, 14, 9, -0.4);
    // 비탈에 층층이 앉은 하얀 도시
    p.paint(shape([[52, 32], [70, 6], [92, 32]], { round: 0.2 }), INK.stone, { tone: 0.2 }); for (let r = 0; r < 6; r += 1) for (let i = 0; i <= r; i += 1) p.paint(flat(68.4 + (i - r / 2) * 5.4, 9 + r * 3.8, 4.8, 4), INK.snow, { tone: 0.6 - (i % 2) * 0.4 }).dot(INK.leather, 0, 70 + (i - r / 2) * 5.4, 10.6 + r * 3.8, 1, 1.4);
    wall(p, 29, 6, INK.stone, { towers: [], from: 50, to: 95, tone: 0.2 });
    waves(p, INK.sea, 34, -0.4);
    for (const [x, y, s, ink] of [[12, 41, 0.42, INK.kaiser], [40, 39, 0.36, INK.lily], [66, 44, 0.46, INK.kaiser]]) galley(p, x, y, s, { ink, tone: -0.1 });
    p.paint(curve([[-6, 104], [-6, 54], [30, 55], [66, 54], [102, 50], [102, 104]]), INK.leather, { tone: 0, detail: (x, y) => (Math.floor(y + x * 0.04) % 6 === 0 ? -0.9 : 0.1) }).paint(limb(-4, 53, 1.4, 102, 50, 1.4), INK.bronze, { tone: 0.4 });
    kaiser(p, 48, 64, 1.4, { age: 2, armor: true, look: 0.6 });
    man(p, 28, 64, 1.3, INK.black, { hair: INK.snow, beard: INK.snow, long: 2.4, robe: true, look: 0.8, pose: 'raise' });
    man(p, 68, 64, 1.3, INK.iron, { hair: INK.silver, beard: INK.silver, long: 1.4, look: -0.8, legs: INK.leather, left: [-6, -12] });
    return p;
  },
  // 폭풍의 한밤, 흰 외투의 황제
  c5Midnight() {
    const p = storm(30);
    p.paint(curve([[70, 0], [74, 9], [70, 10], [76, 22], [73, 11.6], [77, 10.6]]), INK.dawn, { tone: 2.4 });
    // 부서지는 배들
    for (const [x, y, t] of [[20, 40, -18], [76, 38, 22]]) { p.paint(curve([[x - 15, y - 5], [x - 11, y + 5], [x + 10, y + 7], [x + 17, y - 2], [x + 6, y + 1], [x - 6, y - 1]]), INK.leather, { tone: -0.5, detail: (px, py) => (Math.floor(py) % 3 === 0 ? -0.8 : 0.1) }).paint(limb(x, y, 0.8, x + t * 0.5, y - 20, 0.7), INK.leather, { tone: -0.2 }).paint(curve([[x + t * 0.4, y - 17], [x + t * 0.9, y - 13], [x + t * 1.1, y - 5], [x + t * 0.5, y - 8]]), INK.cream, { tone: -0.8 }); }
    for (let i = 0; i < 7; i += 1) p.paint(curve([[i * 15 - 6, 46], [i * 15, 41 + (i % 2) * 2], [i * 15 + 8, 45], [i * 15 + 2, 47]]), INK.snow, { tone: 0.2 });
    mud(p, 47, -0.9);
    p.paint(limb(10, 60, 1.6, 24, 56, 1.4), INK.leather, { tone: -0.2 }).paint(limb(78, 64, 1.6, 92, 60, 1.4), INK.leather, { tone: -0.2 });
    // 흰 외투
    p.paint(curve([[38, 36], [48, 32], [58, 36], [63, 63], [48, 66], [33, 63]]), INK.snow, { tone: -0.1 });
    kaiser(p, 48, 64, 1.45, { age: 2, ink: INK.snow, robe: true, look: 0.6, pose: 'fold', legs: INK.stone });
    person(p, 70, 63, 1.25, INK.water, { robe: false, legs: INK.leather, hat: INK.snow, skin: INK.umber, look: -0.8, left: [-6.6, -13] }); bristle(p, 70, 63, 1.25, INK.snow, 1.4); lantern(p, 61, 50, 0.9);
    pikeman(p, 24, 62, 1.1, INK.kaiser, { look: 0.8 });
    rain(p, 5);
    return p;
  },
  // 바다에 버린 말들
  c5Horses() {
    const p = gloom();
    waves(p, INK.sea, 24, -0.2);
    for (const [x, y, s] of [[18, 30, 0.42], [74, 29, 0.4]]) galley(p, x, y, s, { ink: INK.kaiser, tone: 0 });
    // 물 위로 고개만 내민 말
    for (const [x, y, s, coat] of [[46, 38, 0.7, INK.black], [30, 40, 0.8, INK.leather], [92, 42, 0.75, INK.ginger], [46, 50, 0.95, INK.hide]]) { horseHead(p, x - 9 * s, y + 11 * s, s, coat); p.paint(ellipse(x, y + 2, 10 * s, 2.4 * s), INK.snow, { tone: 0.6 }).paint(flat(x - 11 * s, y + 3, 22 * s, 8 * s), INK.sea, { tone: 0, edge: false, detail: (px, py) => (cloud(px * 0.4, py * 2.6, 8, 5) - 0.5) * 2.4 }); }
    p.paint(curve([[-6, 104], [-6, 59], [22, 55], [52, 56], [80, 53], [102, 56], [102, 104]]), INK.sand, { tone: -0.2, detail: (x, y) => (cloud(x, y * 1.6, 9, 3) - 0.5) * 1.6 });
    kaiser(p, 64, 65, 1.4, { age: 2, armor: true, look: -0.6 });
    man(p, 82, 65, 1.3, INK.iron, { hair: INK.silver, beard: INK.silver, long: 1.4, look: -0.8, legs: INK.leather, pose: 'open' });
    person(p, 12, 65, 1.15, INK.kaiser, { robe: false, legs: INK.cream, back: true, hat: INK.leather, left: [-1, -20], right: [1.6, -20] });
    crouch(p, 28, 66, 0.95, INK.schmalk, { side: 1, low: true });
    return p;
  },
  // 무릎 꿇은 클레베 공작
  c5Kneel() {
    const p = dusk();
    ridge(p, INK.leaf, 32, 6, 8, -0.7);
    // 멀리 불탄 도시
    minster(p, 78, 33, 0.36, -0.8); for (const [x, s] of [[68, 0.3], [88, 0.34]]) fire(p, x, 34, s);
    field(p, 38, INK.grass, -0.7);
    tents(p, [[10, 43, 0.46], [88, 46, 0.4]], INK.kaiser);
    pavilion(p, 30, 57, 1.35, INK.kaiser, 0.1); p.paint(curve([[22, 57], [24, 44], [30, 38], [36, 44], [38, 57]]), INK.leather, { tone: -1.2 });
    pikes(p, [8, 20], 60, 1.05, INK.kaiser, { look: 0.8 });
    kaiser(p, 42, 63, 1.45, { age: 2, armor: true, look: 0.8, right: [7, -10] });
    kneeler(p, 63, 65, 1.4, INK.cleves, { side: -1, hat: INK.yellow, skin: INK.pale }); p.paint(ellipse(76, 65, 5, 1.8), INK.cleves, { tone: 0.9 }).paint(curve([[78, 64], [83, 60], [85, 64], [81, 66]]), INK.snow, { tone: 0.8 });
    man(p, 84, 61, 1.1, INK.stone, { look: -0.8 });
    return p;
  },
  // 가마에 탄 황제와 의사
  c5Litter() {
    const p = gloom();
    ridge(p, INK.tribe, 34, 9, 6, -0.4);
    woods(p, [[6, 42, 0.6], [20, 40, 0.5], [80, 41, 0.55], [92, 43, 0.6]], -0.2);
    mud(p, 42, -0.3);
    pikes(p, [10, 24, 72, 86], 48, 0.8, INK.kaiser);
    litter(p, 50, 62, 1.15);
    man(p, 22, 66, 1.2, INK.stone, { hair: INK.silver, beard: INK.silver, robe: true, look: 0.8, right: [6.4, -14] }); p.paint(curve([[28.6, 44], [31.4, 44], [32, 47], [34, 51], [30, 53], [26, 51], [28, 47]]), INK.leaf, { tone: 0.9 });
    for (let i = 0; i < 14; i += 1) p.paint(ellipse(noise(i, 1, 3) * 96, 50 + noise(i, 2, 3) * 20, 1.2, 0.7, i * 30), i % 2 ? INK.jin : INK.tribe, { tone: 0.8 });
    return p;
  },
  // 등불 하나를 따라 떠나는 프랑스군
  c5Lantern() {
    const p = starry();
    ridge(p, INK.leaf, 34, 7, 7, -1.2);
    wall(p, 26, 10, INK.stone, { towers: [70, 90], from: 66, to: 96, tone: -0.9 });
    field(p, 40, INK.grass, -1.1);
    for (const [x, y, s] of [[76, 47, 0.62], [84, 48, 0.62], [92, 47, 0.62]]) pikeman(p, x, y, s, INK.lily, { look: -0.8, tone: -0.3 });
    // 방울을 뗀 수레
    p.paint(flat(66, 46, 24, 9), INK.leather, { tone: -0.3 }).paint(curve([[66, 46], [68, 38], [78, 35], [88, 38], [90, 46]]), INK.cream, { tone: -0.5 }); for (const x of [71, 85]) p.paint(ellipse(x, 57, 4.4, 4.4), INK.leather, { tone: 0 }).paint(ellipse(x, 57, 2.8, 2.8), INK.black, { tone: -0.4 }).paint(limb(x - 3, 57, 0.4, x + 3, 57, 0.4), INK.leather, { tone: 0.5 }).paint(limb(x, 54, 0.4, x, 60, 0.4), INK.leather, { tone: 0.5 });
    p.paint(ellipse(22, 46, 17, 17), INK.dawn, { tone: 0, edge: false, clip: (x, y) => Math.floor(x * 2) % 2 === 0 && Math.floor(y * 2) % 2 === 0 });
    man(p, 30, 62, 1.2, INK.leather, { cap: null, look: -0.8, left: [-6.6, -14], stride: 1.4 }); lantern(p, 21, 47, 1);
    // 손가락을 입에 댄 왕
    man(p, 50, 64, 1.45, INK.lily, { feather: INK.snow, beard: INK.leather, look: -0.6, left: [-0.6, -17], right: [5.4, -9], stride: 1.5 });
    p.paint(limb(49.2, 39.4, 0.4, 49.4, 37, 0.4), INK.pale, { tone: 1 });
    return p;
  },
  // 돌이 튄 빈 의자
  c5Chair() {
    const p = gloom();
    wall(p, 16, 18, INK.stone, { towers: [16, 48, 80], tone: 0 });
    for (const [x, y] of [[33, 26], [64, 23]]) p.paint(curve([[x - 5, y + 2], [x - 2, y - 5], [x + 3, y - 4], [x + 5, y + 2], [x, y + 5]]), INK.black, { tone: 0 });
    mud(p, 36, -0.4);
    gabions(p, 4, 94, 46, 1);
    // 부서진 팔걸이의 의자와 돌 조각
    chair(p, 46, 60, 1.25, { ink: INK.rome }); p.paint(curve([[50, 32], [56, 29], [57, 38], [53, 36]]), INK.black, { tone: -0.2 });
    for (const [x, y, r] of [[36, 62, 2], [58, 63, 2.6], [62, 60, 1.4], [40, 65, 1.2]]) p.paint(ellipse(x, y, r, r * 0.75), INK.stone, { tone: 0.4 }); p.paint(ellipse(66, 63, 2.8, 2.8), INK.iron, { tone: 0.2 });
    // 들것에 누운 르네
    p.paint(limb(68, 58, 0.8, 100, 55, 0.8), INK.leather, { tone: 0.6 }); sleeper(p, 74, 52, 4.2, { skin: INK.pale, hat: INK.ginger }); p.paint(curve([[78, 57], [79, 50], [90, 48], [101, 50], [101, 58]]), INK.dawn, { tone: 0.3 });
    kaiser(p, 24, 63, 1.4, { age: 2, armor: true, look: 0.8, left: [-3, -9], right: [3, -15] });
    pikeman(p, 8, 62, 1.1, INK.kaiser, { look: 0.8 });
    return p;
  },
  // 마른강 너머로 보이는 파리
  c5Marne() {
    const p = dusk();
    // 멀리 파리의 성벽과 탑
    ridge(p, INK.far, 30, 6, 3, 0);
    minster(p, 52, 31, 0.46, -0.2); for (const [x, s] of [[30, 0.3], [40, 0.34], [68, 0.34], [78, 0.3]]) chapel(p, x, 32, s, -0.3);
    wall(p, 28, 5, INK.stone, { towers: [], from: 22, to: 86, tone: -0.1 });
    p.paint(curve([[-6, 44], [20, 38], [48, 37], [70, 41], [102, 40], [102, 47], [68, 48], [44, 44], [18, 46], [-6, 52]]), INK.water, { tone: 0.6, detail: (x, y) => (cloud(x, y * 2.6, 8, 5) - 0.5) * 2 });
    p.paint(curve([[-6, 104], [-6, 55], [16, 50], [44, 53], [70, 52], [102, 48], [102, 104]]), INK.grass, { tone: -0.4, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 1.8 });
    // 포도밭
    for (let i = 0; i < 8; i += 1) for (let j = 0; j < 2; j += 1) p.paint(ellipse(66 + i * 5 + j * 2, 57 + j * 5, 2, 1.8), INK.leaf, { tone: 0.3 }).paint(ellipse(66.6 + i * 5 + j * 2, 57.6 + j * 5, 0.7, 0.7), INK.pompey, { tone: 0.8 });
    rider(p, 34, 63, 1.25, INK.steel, INK.leather, { run: false, saddle: INK.rome, skin: INK.pale, hat: INK.leather }); flatCap(p, 35.4, 64, 1.25, INK.black); p.paint(limb(31, 41, 0.9, 38, 49, 0.9), INK.rome, { tone: 0.9 });
    man(p, 58, 65, 1.3, INK.pompey, { hair: INK.silver, beard: INK.silver, robe: true, look: -0.8, pose: 'raise' });
    pikes(p, [8, 18], 62, 1.05, INK.kaiser, { look: 0.8 });
    burgundy(p, 82, 62, 0.8, 40);
    return p;
  },
  // 촛불 아래 편지를 쓰는 황제
  c5Regensburg() {
    const p = room({ night: true });
    p.paint(flat(50, 5, 36, 32), INK.leather, { tone: 0.2 }).paint(flat(52, 7, 32, 28), INK.night, { tone: 0.2 }); minster(p, 64, 35, 0.6, -0.7); for (const [x, y] of [[56, 11], [80, 13], [76, 9]]) p.dot(INK.cream, 4, x, y, 0.8, 0.8);
    p.paint(limb(68, 7, 0.7, 68, 35, 0.7), INK.leather, { tone: 0.5 }).paint(limb(52, 21, 0.7, 84, 21, 0.7), INK.leather, { tone: 0.5 });
    // 벽에 건 제국의 지도
    p.paint(flat(10, 8, 28, 20), INK.cream, { tone: 0.2 }).paint(curve([[14, 14], [20, 11], [28, 13], [34, 12], [33, 20], [27, 24], [20, 22], [15, 24]]), INK.leaf, { tone: 0.2 }).paint(curve([[24, 13], [25, 18], [23, 23]]), INK.water, { tone: 0.6 }); for (const [x, y] of [[18, 17], [27, 16], [30, 20]]) p.paint(ellipse(x, y, 0.9, 0.9), INK.rome, { tone: 1.2 });
    chair(p, 42, 62, 1.3); kaiser(p, 42, 54, 1.45, { age: 2, sit: true, lift: 6.4, look: 0.4, left: [-4, -9], right: [4.6, -9.6] });
    p.paint(flat(20, 53, 48, 5, -0.3), INK.leather, { tone: 0.7 }).paint(flat(23, 58, 4, 14), INK.leather).paint(flat(61, 58, 4, 14), INK.leather);
    p.paint(flat(37, 51.4, 15, 4, -0.5), INK.cream, { tone: 1 }).paint(curve([[48, 51], [51, 43], [55, 37], [54, 44], [50, 51]]), INK.snow, { tone: 1 }).paint(ellipse(58, 52, 1.8, 1.4), INK.black, { tone: 0.4 });
    candle(p, 28, 53); p.paint(ellipse(28, 43, 11, 11), INK.dawn, { tone: 0, edge: false, clip: (x, y) => Math.floor(x * 2) % 2 === 0 && Math.floor(y * 2) % 2 === 0 });
    p.paint(flat(64, 46, 9, 7), INK.leather, { tone: 0.1 }).paint(limb(66, 47, 1.5, 72, 45, 1.5), INK.cream, { tone: 0.6 });
    pikeman(p, 82, 63, 1.2, INK.kaiser, { look: -0.8 });
    return p;
  },
  // 대포 옆에서 잔을 든 방백
  c5Toast() {
    const p = starry();
    ridge(p, INK.leaf, 32, 6, 5, -1.2);
    minster(p, 80, 32, 0.34, -0.9);
    field(p, 36, INK.grass, -1);
    tents(p, [[14, 44, 0.5], [70, 43, 0.44]], INK.schmalk);
    for (const [x, y] of [[30, 47], [84, 48]]) { cannon(p, x, y, 0.75, 1, -0.2); p.paint(ellipse(x + 14, y - 10, 4, 2.6), INK.iron, { tone: -0.4, edge: false }); }
    p.paint(flat(28, 53, 40, 4, -0.2), INK.leather, { tone: 0.5 }).paint(flat(30, 57, 36, 8), INK.cream, { tone: 0.2, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) });
    man(p, 32, 58, 1.35, INK.schmalk, { cap: INK.schmalk, feather: INK.snow, beard: INK.leather, look: 0.8, right: [6.4, -21] }); p.paint(shape([[37.6, 24], [44.4, 24], [42.4, 29.6], [39.6, 29.6]], { round: 0.4 }), INK.bronze, { tone: 1.2 }).paint(ellipse(41, 24, 3.2, 1), INK.rome, { tone: 0.8 });
    man(p, 66, 59, 1.35, INK.iron, { hair: INK.snow, beard: INK.snow, long: 2, look: -0.8, legs: INK.schmalk, feather: INK.rome, pose: 'rest' });
    p.paint(flat(28, 55, 40, 3.6, -0.2), INK.leather, { tone: 0.7 }).paint(flat(30, 58.6, 36, 9), INK.cream, { tone: 0.3, detail: (x) => (Math.floor(x) % 6 === 0 ? -0.8 : 0.1) });
    p.paint(ellipse(48, 55, 6, 1.7), INK.silver, { tone: 0.6 }).paint(curve([[43, 54.6], [45, 50.6], [51, 50.4], [53.4, 54.4]]), INK.tribe, { tone: 0.6 }); candle(p, 58, 55);
    flame(p, 12, 63, 0.6);
    return p;
  },
  // 눈보라 속의 추격
  c5Snow() {
    const p = winter(40);
    woods(p, [[8, 44, 0.5], [22, 42, 0.44], [86, 43, 0.5]], -0.4);
    // 멀리 떠나는 신교군
    for (let i = 0; i < 6; i += 1) p.paint(limb(58 + i * 5, 41, 1.1, 58 + i * 5, 45, 1.2), INK.schmalk, { tone: -0.6 }).paint(ellipse(58 + i * 5, 39.4, 1.1, 1.1), INK.iron, { tone: 0 }).paint(limb(59.4 + i * 5, 46, 0.3, 60.4 + i * 5, 32, 0.3), INK.leather, { tone: 0 });
    rider(p, 48, 61, 1.35, INK.steel, INK.leather, { run: true, saddle: INK.rome, skin: INK.pale, hat: INK.steel }); p.paint(curve([[47, 26], [42, 22], [36, 25], [35, 32], [40, 28]]), INK.rome, { tone: 0.9 }).paint(limb(45, 37, 1, 52, 46, 1), INK.rome, { tone: 0.9 });
    rider(p, 18, 64, 1.2, INK.iron, INK.black, { run: false, saddle: INK.kaiser, skin: INK.pale, hat: INK.iron }); p.paint(curve([[19, 39.6], [22.6, 39.6], [22, 47], [20.6, 49]]), INK.iron, { tone: 0.6 });
    pikes(p, [74, 86], 63, 1.05, INK.kaiser, { look: -0.8 });
    flakes(p, 130, 7);
    return p;
  },
  // 여울을 아는 농부
  c5Farmer() {
    const p = sky(INK.dawn, (y) => 1.2 + y / 34);
    ridge(p, INK.far, 28, 7, 6, 0.2);
    p.paint(flat(0, 28, SIZE, 8), INK.grass, { tone: -0.6 });
    for (const [x, coat] of [[62, INK.leather], [76, INK.hide]]) standing(p, x, 35, 0.62, coat);
    waves(p, INK.water, 35, 0.4);
    for (const y of [31, 40, 46]) p.paint(flat(0, y, SIZE, 1.6), INK.snow, { tone: 0.8, edge: false, clip: (x, yy) => (cloud(x, yy * 2, 9, y) > 0.46) && (Math.floor(x * 2) + Math.floor(yy * 2)) % 2 === 0 });
    field(p, 50, INK.grass, -0.5);
    cross(p, 16, 60, 36); p.paint(ellipse(16.4, 38, 0.9, 0.9), INK.black, { tone: -1 });
    // 나귀와 젊은 농부
    rider(p, 52, 64, 1.12, INK.cream, INK.hide, { run: false, saddle: INK.stone, skin: INK.tan, hat: INK.yellow, hand: [8.4, -19] });
    for (const dx of [0, 3.2]) p.paint(ellipse(64.6 + dx, 42.6, 1.1, 4.4, dx ? 16 : -12), INK.hide, { tone: 0.7 });
    p.paint(ellipse(52.8, 36, 7, 1.8), INK.bamboo, { tone: 0.8 }).paint(curve([[49.4, 35.6], [50.2, 31.4], [55.4, 31.4], [56.4, 35.6]]), INK.bamboo, { tone: 0.6 });
    man(p, 30, 65, 1.3, INK.iron, { cap: null, hair: INK.iron, beard: INK.iron, long: 2, look: 0.8, legs: INK.iron, right: [6, -11] });
    kaiser(p, 82, 64, 1.25, { age: 3, armor: true, look: -0.8 });
    return p;
  },
  // 저녁 숲의 포로
  c5Prisoner() {
    const p = dusk();
    woods(p, [[4, 46, 0.9], [18, 43, 0.75], [34, 41, 0.6], [62, 41, 0.6], [80, 44, 0.8], [94, 47, 0.95]], -0.7);
    field(p, 46, INK.grass, -0.8);
    rider(p, 24, 63, 1.35, INK.steel, INK.leather, { run: false, saddle: INK.rome, skin: INK.pale, hat: INK.steel }); p.paint(curve([[23, 28], [18, 24], [12, 27], [11, 34], [16, 30]]), INK.rome, { tone: 0.9 }).paint(limb(21, 39, 1, 28, 48, 1), INK.rome, { tone: 0.9 }).paint(limb(14, 62, 0.6, 38, 22, 0.6), INK.leather, { tone: 0.7 }).paint(shape([[40, 18], [40, 23], [36.6, 22.6]], { round: 0.3 }), INK.steel, { tone: 1.1 });
    // 몸집이 큰 선제후
    p.paint(curve([[52, 64], [51, 48], [55, 40], [63, 38], [71, 40], [75, 48], [74, 64]]), INK.black, { tone: 0.3 });
    person(p, 63, 65, 1.6, INK.black, { robe: false, legs: INK.black, hat: INK.leather, skin: INK.pale, look: -0.8, pose: 'open', wear: () => p.paint(ellipse(63, 47, 8.6, 9), INK.iron, { tone: 0.3 }).paint(limb(55, 53, 0.9, 71, 53, 0.9), INK.leather, { tone: 0.6 }) }); bristle(p, 63, 65, 1.6, INK.leather, 1); p.paint(limb(59.8, 34, 0.4, 60.4, 37.4, 0.4), INK.rome, { tone: 1 });
    pikes(p, [82, 92], 63, 1.15, INK.kaiser, { look: -0.8 });
    man(p, 46, 60, 1.05, INK.iron, { cap: null, hair: INK.iron, beard: INK.iron, long: 2, look: 0.8, legs: INK.iron });
    return p;
  },
  // 말 탄 황제를 그리는 화가
  c5Titian() {
    const p = room({});
    p.paint(flat(4, 6, 20, 28), INK.far, { tone: 1.6 }).paint(limb(14, 6, 0.6, 14, 34, 0.6), INK.leather, { tone: 0.4 }).paint(limb(4, 19, 0.6, 24, 19, 0.6), INK.leather, { tone: 0.4 }); minster(p, 13, 34, 0.42, 0.2);
    // 큰 그림
    p.paint(limb(36, 62, 1, 44, 2, 0.9), INK.leather, { tone: 0.4 }).paint(limb(76, 62, 1, 68, 2, 0.9), INK.leather, { tone: 0.4 });
    p.paint(flat(32, 3, 48, 46), INK.bronze, { tone: 0.5 }).paint(flat(34.4, 5.4, 43.2, 41.2), INK.dawn, { tone: 0.4, detail: (x, y) => (y < 26 ? (cloud(x * 0.6, y * 2, 9, 3) - 0.5) * 2.4 : -0.4) }).paint(flat(34.4, 31, 43.2, 15.6), INK.leaf, { tone: -0.9 });
    const q = new Pixels(); rider(q, 54, 45, 0.98, INK.steel, INK.leather, { run: true, saddle: INK.rome, skin: INK.pale, hat: INK.steel }); q.paint(limb(40, 36, 0.6, 76, 22, 0.6), INK.leather, { tone: 0.7 }).paint(curve([[53, 19.4], [49, 16], [45, 18.6], [44.6, 23], [48, 21]]), INK.rome, { tone: 0.9 }).paint(limb(52, 27, 0.8, 57, 34, 0.8), INK.rome, { tone: 0.9 }); p.over(q.finish(1));
    p.paint(curve([[34.4, 46.6], [34.4, 14], [38, 8], [40, 20], [38, 34], [39, 46.6]]), INK.leaf, { tone: -1.2 });
    man(p, 84, 65, 1.4, INK.black, { hair: INK.silver, beard: INK.silver, long: 2.2, robe: true, skin: INK.tan, look: -0.8, left: [-6.6, -15], right: [3, -11] }); p.paint(limb(74, 45, 0.5, 69, 39, 0.6), INK.leather, { tone: 0.8 }).paint(ellipse(68.6, 38.4, 0.8, 1.3, -30), INK.rome, { tone: 0.9 });
    p.paint(ellipse(89, 51, 5, 3), INK.leather, { tone: 0.7 }); for (const [x, y, ink] of [[86, 51, INK.rome], [88.6, 49.6, INK.yellow], [91.4, 50.6, INK.water], [89, 52.4, INK.snow]]) p.paint(ellipse(x, y, 0.9, 0.8), ink, { tone: 1 });
    chair(p, 20, 64, 1.15); seated(p, 20, 65, 1.35, { age: 3, look: 0.8 });
    return p;
  },
  // 비 내리는 고개를 넘는 가마
  c5Pass() {
    const p = storm();
    ridge(p, INK.rock, 26, 24, 4, -0.8); ridge(p, INK.rock, 40, 14, 11, -1);
    p.paint(curve([[-6, 104], [-6, 54], [20, 52], [50, 49], [80, 45], [102, 46], [102, 104]]), INK.rock, { tone: -0.6, detail: (x, y) => (cloud(x, y * 1.4, 7, 3) - 0.5) * 2 });
    litter(p, 42, 60, 1.02, { ink: INK.pompey, age: 3 });
    // 횃불을 든 사람과 풀려난 선제후
    person(p, 90, 63, 1.15, INK.kaiser, { robe: false, legs: INK.leather, look: -0.8, left: [-6.4, -19] }); p.paint(limb(82.6, 46, 0.8, 82.6, 34, 0.9), INK.leather, { tone: 0.6 }); flame(p, 82.6, 34, 0.5);
    p.paint(curve([[5, 64], [4, 50], [8, 44], [14, 43], [20, 44], [24, 50], [23, 64]]), INK.black, { tone: 0.3 });
    person(p, 14, 65, 1.35, INK.black, { robe: false, legs: INK.black, hat: INK.leather, skin: INK.pale, look: 0.8, pose: 'point' }); bristle(p, 14, 65, 1.35, INK.leather, 1);
    rain(p, 11);
    return p;
  },
  // 메스 앞의 나무 오두막
  c5Hut() {
    const p = winter(38);
    wall(p, 24, 12, INK.stone, { towers: [58, 90], from: 54, to: 96, tone: 0.1 }); minster(p, 72, 25, 0.44, 0);
    tents(p, [[60, 45, 0.4], [86, 47, 0.44]], INK.kaiser);
    // 통나무 오두막. 안에 누운 황제가 보인다.
    p.paint(flat(6, 28, 48, 34), INK.leather, { tone: 0, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1 : 0.2) }).paint(shape([[1, 30], [28, 12], [59, 30]], { round: 0.1 }), INK.snow, { tone: 0.7 }).paint(flat(11, 34, 38, 28), INK.leather, { tone: -1.4 });
    p.paint(flat(13, 53, 34, 8), INK.leather, { tone: 0.4 }).paint(curve([[14, 53], [15, 47], [22, 45], [28, 47], [28, 53]]), INK.snow, { tone: 0.6 }); sleeper(p, 22, 46.6, 5, { skin: INK.pale, hat: INK.silver, beard: INK.silver }); p.paint(curve([[26, 60], [27, 49], [36, 45], [47, 48], [48, 60]]), INK.rome, { tone: 0.3, detail: (x, y) => (Math.floor(x + y * 0.4) % 6 === 0 ? -0.8 : 0.1) });
    candle(p, 42, 42); p.paint(flat(39, 42, 7, 1.6), INK.leather, { tone: 0.6 });
    man(p, 58, 64, 1.3, INK.iron, { hair: INK.silver, beard: INK.silver, long: 1.4, look: -0.8, legs: INK.leather });
    // 병자에게 건넬 솥
    p.paint(limb(72, 64, 0.8, 77, 48, 0.8), INK.leather, { tone: 0.4 }).paint(limb(84, 64, 0.8, 79, 48, 0.8), INK.leather, { tone: 0.4 }); flame(p, 78, 65, 0.4); p.paint(curve([[72.6, 54], [73.6, 61], [82.4, 61], [83.4, 54]]), INK.iron, { tone: 0.2 }).paint(ellipse(78, 54, 5.4, 1.4), INK.sand, { tone: 0.6 });
    man(p, 91, 64, 1.15, INK.lily, { cap: INK.black, feather: INK.snow, hair: INK.ginger, beard: INK.ginger, look: -0.8, left: [-6.4, -13] });
    flakes(p, 90, 4);
    return p;
  },
  // 나뮈르의 성벽에 선 가마
  c5Namur() {
    const p = dusk();
    ridge(p, INK.leaf, 32, 8, 10, -0.7);
    for (const [x, y, s] of [[70, 28, 0.5], [84, 30, 0.6]]) fire(p, x, y, s); p.paint(flat(66, 26, 22, 6), INK.stone, { tone: -0.7 }).paint(shape([[65, 26], [70, 20], [84, 20], [89, 26]], { round: 0 }), INK.roof, { tone: -0.8 });
    p.paint(curve([[30, 40], [54, 36], [78, 38], [102, 34], [102, 44], [76, 47], [52, 44], [30, 48]]), INK.water, { tone: 0.2, detail: (x, y) => (cloud(x, y * 2.6, 8, 5) - 0.5) * 2 });
    // 멀리 돌아서는 프랑스군
    for (let i = 0; i < 6; i += 1) p.paint(limb(62 + i * 5, 34, 0.9, 62 + i * 5, 37, 1), INK.lily, { tone: 0.2 }).paint(limb(63 + i * 5, 37, 0.25, 63.6 + i * 5, 28, 0.25), INK.leather, { tone: 0.2 });
    // 성벽 위
    p.paint(flat(0, 47, SIZE, 49), INK.stone, { tone: -0.2, detail: (x, y) => ((x + Math.floor(y / 6) * 5) % 12 < 1 || y % 6 < 1 ? -0.8 : 0.1) }); for (let x = 1; x < SIZE; x += 12) p.paint(flat(x, 42, 7, 6), INK.stone, { tone: 0.2 });
    burgundy(p, 24, 58, 0.7, 66);
    litter(p, 44, 63, 1.1, { age: 3 });
    veiled(p, 80, 65, 1.3, INK.black, INK.black, { look: -0.8, reach: [-6.6, -12] });
    pikeman(p, 7, 64, 1.1, INK.kaiser, { look: 0.8 });
    return p;
  },
  // 왕관을 내려놓는 날
  c5Abdication() {
    const p = hall({ ink: INK.stone, tone: -0.7, glass: true, rug: INK.rome, floor: INK.leather });
    // 부르고뉴의 십자를 드리운 닫집
    p.paint(shape([[30, 2], [66, 2], [69, 9], [27, 9]], { round: 0.1 }), INK.black, { tone: 0.6 }).paint(flat(31, 9, 34, 42), INK.black, { tone: 0.1 }).paint(limb(37, 13, 1.2, 59, 30, 1.2), INK.rome, { tone: 0.6 }).paint(limb(59, 13, 1.2, 37, 30, 1.2), INK.rome, { tone: 0.6 }); for (const x of [31, 40, 48, 56, 65]) p.paint(ellipse(x, 10, 1.6, 2), INK.bronze, { tone: 1 });
    crowd(p, 50, 0.85, 0, 30, -0.3); crowd(p, 50, 0.85, 72, 99, -0.3);
    p.paint(flat(22, 54, 52, 5, -0.2), INK.stone, { tone: 0.5 });
    chair(p, 62, 56, 1, { ink: INK.rome });
    man(p, 34, 63, 1.35, INK.dawn, { cap: null, hair: INK.leather, look: 0.8, legs: INK.black, right: [3, -10] });
    kaiser(p, 47, 63, 1.45, { age: 3, robe: true, look: 0.4, left: [-6.4, -15.4], right: [5, -11] });
    // 안경과 쪽지, 지팡이
    for (const x of [45.4, 49.4]) p.paint(ellipse(x, 33.6, 1.7, 1.6), INK.bronze, { tone: 1 }).paint(ellipse(x, 33.6, 1.05, 1), INK.snow, { tone: 0.6 }).dot(INK.black, 0, x, 33.4, 0.7, 0.8);
    p.paint(limb(57, 63, 0.7, 55, 44, 0.8), INK.leather, { tone: 0.7 }); sheet(p, 53, 42, 6, 6);
    kneeler(p, 70, 65, 1.3, INK.black, { side: -1, hat: INK.yellow, skin: INK.pale }); p.paint(ellipse(70.4, 48.4, 2.6, 1.2), INK.snow, { tone: 0.7 });
    veiled(p, 86, 64, 1.15, INK.black, INK.black, { look: -0.8 });
    return p;
  },
  // 유스테의 시계 방
  c5Clocks() {
    const p = room({});
    p.paint(flat(60, 6, 26, 30), INK.far, { tone: 1.8 }); orange(p, 80, 36, 0.8); p.paint(limb(70, 6, 0.7, 70, 36, 0.7), INK.leather, { tone: 0.4 });
    p.paint(flat(58, 35, 30, 3), INK.leather, { tone: 0.6 });
    // 창턱의 앵무새
    p.paint(curve([[64, 35], [62, 28], [65, 24], [68, 27], [68, 32], [70, 39], [66, 38]]), INK.leaf, { tone: 0.8 }).paint(ellipse(65, 25.4, 2.4, 2.2), INK.rome, { tone: 0.8 }).paint(ellipse(62.8, 26, 0.9, 0.8), INK.bronze, { tone: 1 }).dot(INK.black, 0, 64, 25, 0.8, 0.8);
    dial(p, 12, 14, 6, { hour: 10 }); dial(p, 27, 12, 4.6, { rim: INK.silver, hour: 10 }); dial(p, 8, 29, 3.4, { rim: INK.iron, hour: 11 });
    // 달과 별을 보여 주는 큰 시계
    p.paint(flat(38, 20, 20, 32), INK.bronze, { tone: 0.3, detail: (x) => (Math.floor(x) % 9 === 0 ? -0.7 : 0.1) }).paint(shape([[36, 20], [48, 9], [60, 20]], { round: 0.2 }), INK.bronze, { tone: 0.8 }); dial(p, 48, 29, 8.4, { stars: true, hour: 10 });
    for (const [x, y, r] of [[43, 44, 3.6], [51, 43, 4.4], [47, 49, 2.8]]) { p.paint(ellipse(x, y, r, r), INK.bronze, { tone: 1 }).paint(ellipse(x, y, r * 0.55, r * 0.55), INK.leather, { tone: -0.6 }); for (let i = 0; i < 9; i += 1) p.paint(ellipse(x + Math.cos(i * 0.698) * r, y + Math.sin(i * 0.698) * r, 0.6, 0.6), INK.bronze, { tone: 1 }); }
    chair(p, 24, 63, 1.25); seated(p, 24, 64, 1.4, { age: 3, look: 0.8 });
    p.paint(curve([[70, 64], [69, 48], [73, 42], [87, 42], [91, 48], [90, 64]]), INK.leather, { tone: 0 });
    man(p, 80, 65, 1.45, INK.leather, { cap: INK.leather, hair: INK.silver, beard: INK.silver, long: 1.6, look: -0.8, skin: INK.tan, left: [-7, -13], legs: INK.stone }); p.paint(limb(69.8, 46, 0.6, 64, 43, 0.5), INK.iron, { tone: 0.9 });
    cat(p, 48, 66, 0.9);
    return p;
  },
  // 정원의 소년과 노인
  c5Garden() {
    const p = daylight();
    ridge(p, INK.leaf, 24, 14, 8, -0.4);
    // 수도원
    p.paint(flat(52, 16, 44, 26), INK.cream, { tone: 0.2 }).paint(shape([[49, 17], [56, 9], [98, 9], [98, 17]], { round: 0 }), INK.tribe, { tone: 0.3 }).paint(flat(58, -1, 10, 18), INK.cream, { tone: 0.4 }).paint(shape([[56.6, 0], [63, -7], [69.4, 0]], { round: 0 }), INK.tribe, { tone: 0.5 }).paint(ellipse(63, 6, 1.8, 2.6), INK.leather, { tone: -0.6 }); for (const x of [58, 68, 78, 88]) p.paint(curve([[x - 3.4, 42], [x - 3.4, 30], [x, 25], [x + 3.4, 30], [x + 3.4, 42]]), INK.leather, { tone: -0.9 });
    for (const x of [68, 78]) monk(p, x, 43, 0.6, { look: -0.6, pose: 'fold' });
    field(p, 42, INK.grass, 0);
    p.paint(ellipse(48, 47, 17, 4.6), INK.stone, { tone: 0.5 }).paint(ellipse(48, 47, 15, 3.6), INK.water, { tone: 0.7, detail: (x, y) => (cloud(x, y * 3, 6, 3) - 0.5) * 2 }); for (const [x, y] of [[42, 47], [54, 48]]) p.paint(ellipse(x, y, 2, 0.8), INK.jin, { tone: 1 });
    orange(p, 10, 54, 1.2); orange(p, 88, 56, 1.15);
    chair(p, 34, 64, 1.25, { ink: INK.black }); seated(p, 34, 65, 1.4, { age: 3, look: 0.8, right: [6.6, -13.4] });
    // 속이 보이는 수정 시계
    p.paint(shape([[42, 53], [42, 43], [46, 39.6], [50, 43], [50, 53]], { round: 0.1 }), INK.far, { tone: 2.4 }).paint(limb(42, 53.4, 0.9, 50, 53.4, 0.9), INK.bronze, { tone: 1.1 }).paint(limb(42, 43, 0.5, 50, 43, 0.5), INK.bronze, { tone: 1 }); for (const [x, y, t] of [[44.6, 46.4, 1.7], [47.8, 48.6, 1.9], [44.8, 51, 1.3]]) p.paint(ellipse(x, y, t, t), INK.bronze, { tone: 1.1 }).paint(ellipse(x, y, t * 0.45, t * 0.45), INK.leather, { tone: -0.6 });
    person(p, 60, 65, 1.15, INK.leaf, { robe: false, legs: INK.cream, hat: INK.yellow, skin: INK.pale, look: -0.8, left: [-6.6, -14], right: [4, -9] });
    p.paint(limb(66, 63, 1.3, 66, 42, 0.9), INK.leather, { tone: 0.6 }).paint(curve([[59, 48], [62, 44.6], [66, 43.4], [70, 44.6], [73, 48], [70, 46.4], [66, 45.4], [62, 46.4]]), INK.iron, { tone: 0.8 }).paint(limb(59.2, 48, 0.25, 66, 51, 0.25), INK.cream, { tone: 1 }).paint(limb(66, 51, 0.25, 72.8, 48, 0.25), INK.cream, { tone: 1 });
    return p;
  },
  // 두 시를 치는 시계와 초
  c5Candle() {
    const p = room({ night: true });
    // 침대에서 보이는 제단
    p.paint(curve([[62, 48], [62, 18], [68, 9], [76, 5], [84, 9], [90, 18], [90, 48]]), INK.bronze, { tone: -0.6 }).paint(curve([[65, 48], [65, 19], [70, 12], [76, 9], [82, 12], [87, 19], [87, 48]]), INK.night, { tone: 0.4 }); p.paint(flat(66, 38, 20, 10), INK.snow, { tone: 0.2 }); cross(p, 76, 38, 22, { ink: INK.bronze, tone: 0.8 }); for (const x of [69, 83]) candle(p, x, 38);
    dial(p, 26, 12, 5.6, { hour: 2 }); dial(p, 40, 11, 4.4, { rim: INK.silver, hour: 2 }); dial(p, 53, 13, 4.6, { hour: 2 }); dial(p, 32, 25, 3.4, { hour: 2 });
    bed(p, 18, 62, 1.15, INK.black, { skin: INK.pale, hat: INK.silver, beard: INK.silver });
    // 손에 쥔 초와 작은 십자가
    p.paint(ellipse(43, 43.4, 2.2, 1.8), INK.pale, { tone: 0.6 }); candle(p, 43, 43); cross(p, 49, 44.6, 9, { ink: INK.leather, tone: 0.9, figure: false }); p.paint(ellipse(49, 44.8, 1.9, 1.6), INK.pale, { tone: 0.5 });
    p.paint(ellipse(44, 34, 15, 15), INK.dawn, { tone: 0, edge: false, clip: (x, y) => Math.floor(x * 2) % 2 === 0 && Math.floor(y * 2) % 2 === 0 });
    burgundy(p, 2.6, 66, 0.7, 78, -1);
    man(p, 9, 66, 1.35, INK.iron, { cap: null, hair: INK.silver, beard: INK.silver, long: 1.6, look: 0.8, legs: INK.black, left: [-4.8, -14] });
    monk(p, 86, 66, 1.3, { look: -0.8, pose: 'fold' });
    return p;
  },
};
