import { deer, ox, standing } from './beasts.js';
import { INK } from './palette.js';
import { elephant, fallen, gown, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { flakes, flame, ridge, sky, starry, waves } from './scene-parts.js';
import { column, field, paving, sun, woods } from './scenes-hellas.js';
import { barge, candle, chapel, crowd, table } from './scenes-jeanne.js';
import { snowField } from './scenes-napoleon.js';
import { pavilion } from './scenes-saladin.js';
import { bristle, dusk, gloom } from './scenes-suleiman.js';
import { cart, goblet, paper, snowPeaks, stones, tears } from './scenes-timur.js';

// 카롤루스 편의 배경. 아헨 성당의 여덟 모서리 지붕과 줄무늬 아치는 지금 남은 건물을, 옛 베드로 성당의 기둥 줄과 계단은 옛 그림을,
// 책상과 옷차림은 9세기의 책 그림을 참고했고 나머지는 게임용 각색이다. 이르민술의 생김새는 전하지 않아 지어냈다.

const TAU = Math.PI * 2;
const day = () => new Pixels().paint(FULL, INK.water, { tone: 0.5, detail: (x, y) => y / 30 + (cloud(x * 0.5, y * 2, 14, 5) - 0.5) * 1.3 });
const P = INK.pale;
const G = INK.silver;
const slabs = (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + (Math.floor(y / 6) % 2) * 5) % 11 === 0 ? -0.7 : 0.1);
const planks = (x, y) => (Math.floor(x) % 9 === 0 ? -0.9 : 0.1);
const bark = (x) => (Math.floor(x) % 3 === 0 ? -0.9 : 0.2);
const straw = (x, y) => (Math.floor(x * 1.2 + Math.sin(y * 0.5) * 2) % 4 === 0 ? -1 : 0.2);
const cross = (p, x, y, s = 1, ink = INK.bronze) => p.paint(limb(x, y - 9 * s, 0.8 * s, x, y, 0.8 * s), ink, { tone: 1 }).paint(limb(x - 3 * s, y - 6.4 * s, 0.8 * s, x + 3 * s, y - 6.4 * s, 0.8 * s), ink, { tone: 1 });
const rain = (p, seed = 3, count = 70) => { for (let i = 0; i < count; i += 1) { const [x, y] = [noise(i, 1, seed) * 100, noise(i, 2, seed) * 92]; p.paint(limb(x, y, 0.22, x - 1.4, y + 4.4, 0.18), INK.far, { tone: 1.6, edge: false }); } };

// ---- 사람

// 무릎까지 오는 웃옷과 끈을 감은 다리, 어깨에서 여민 망토의 프랑크 사람. (x, y)는 두 발 사이의 바닥이다.
function frank(p, x, y, s, cloth, { cape = INK.karling, hat = INK.leather, crown = false, brim = null, tache = null, beard = null, long = 0.2, skin = P, legs = INK.cream, trim = INK.bronze, ...more } = {}) {
  const lift = more.sit ? 6.4 * s : 0;
  const at = (dx, dy) => [x + dx * s, y + lift + dy * s];
  if (cape && !more.back) p.paint(curve([at(-3.6, -16.6), at(-6.2, -8), at(-6, -3.4), at(0, -4.4), at(6, -3.4), at(6.2, -8), at(3.6, -16.6)]), cape, { tone: -0.4 });
  person(p, x, y, s, cloth, { hat, skin, robe: false, legs, boots: INK.leather, ...more, wear: () => {
    if (!more.sit && !more.robe) for (const side of [-1, 1]) for (const dy of [-5.4, -4, -2.6]) p.paint(limb(...at(side * 2 - 1.2, dy), 0.24 * s, ...at(side * 2 + 1.2, dy - 0.7), 0.24 * s), INK.leather, { tone: 0.2, edge: false });
    if (trim) p.paint(limb(...at(-4, more.sit ? -7.4 : -5.8), 0.42 * s, ...at(4, more.sit ? -7.4 : -5.8), 0.42 * s), trim, { tone: 0.9 });
    if (cape && more.back) p.paint(curve([at(-3.8, -16.8), at(3.8, -16.8), at(5.6, -8), at(5.4, -3), at(0, -2.2), at(-5.4, -3), at(-5.6, -8)]), cape, { tone: 0.3, detail: (px) => (Math.abs(((px - x) / s + 40) % 2.2) < 0.4 ? -0.8 : 0.1) });
    if (cape && !more.back) p.paint(curve([at(-3.8, -16.6), at(1, -15.4), at(3.8, -16.2), at(3.6, -14.4), at(-0.4, -12.8), at(-3.8, -9.6), at(-5.2, -8.4), at(-4.6, -13)]), cape, { tone: 0.5 }).paint(ellipse(...at(3.2, -15.6), 0.8 * s, 0.8 * s), INK.bronze, { tone: 1.3 });
    more.wear?.(p);
  } });
  if (!more.back) {
    if (beard) bristle(p, x, y + lift, s, beard, long);
    if (tache) for (const side of [-1, 1]) p.paint(limb(...at(0.2, -18.6), 0.34 * s, ...at(side * 1.9, -17.4), 0.24 * s), tache, { tone: 0.6, edge: false });
  }
  if (crown) p.paint(shape([at(-3.9, -22.2), at(-4.2, -26), at(-2.6, -24.8), at(-1.4, -27), at(0, -25.2), at(1.4, -27), at(2.6, -24.8), at(4.2, -26), at(3.9, -22.2), at(0, -23.2)], { round: 0.1 }), INK.bronze, { tone: 1.1 }).paint(ellipse(...at(0, -24), 0.6 * s, 0.7 * s), INK.rome, { tone: 1, edge: false });
  if (brim) p.paint(curve([at(-3.6, -22.6), at(-3.3, -26), at(0, -27.8), at(3.3, -26), at(3.6, -22.6)]), brim, { tone: 0.6 }).paint(limb(...at(0, -27.6), 0.4 * s, ...at(0, -23), 0.4 * s), INK.bronze, { tone: 0.9 }).paint(curve([at(-6, -21), at(-3.6, -23.2), at(0, -24.4), at(3.6, -23.2), at(6, -21), at(2.6, -22), at(0, -22.4), at(-2.6, -22)]), brim, { tone: 1 });
}
// 카롤루스. grey면 흰머리이고, 양가죽 조끼나 쇠 갑옷을 겹칠 수 있다.
const karl = (p, x, y, s, { age = 1, ...more } = {}) => { const hair = [INK.sand, INK.sand, G][age]; frank(p, x, y, s, INK.cream, { hat: hair, tache: hair, ...more }); };
const boy = (p, x, y, s, more = {}) => frank(p, x, y, s, INK.karling, { hat: INK.sand, cape: null, legs: INK.leather, ...more });
const soldier = (p, x, y, s, more = {}) => frank(p, x, y, s, INK.iron, { brim: INK.steel, spear: true, hat: INK.leather, ...more });
// 긴 머리를 늘이고 짐승 가죽을 두른 작센 사람
function saxon(p, x, y, s, cloth = INK.saxon, { hair = INK.sand, beard = hair, long = 0.5, pelt = INK.leather, ...more } = {}) {
  const lift = more.sit ? 6.4 * s : 0;
  const at = (dx, dy) => [x + dx * s, y + lift + dy * s];
  if (!more.back) for (const side of [-1, 1]) p.paint(curve([at(side * 1.6, -25.4), at(side * 4.6, -23), at(side * 5, -16), at(side * 3.6, -13.4), at(side * 2.6, -17)]), hair, { tone: 0 });
  person(p, x, y, s, cloth, { hat: hair, skin: P, robe: false, legs: INK.leather, boots: INK.leather, ...more, wear: () => { if (pelt) p.paint(curve([at(-4, -16.6), at(0, -14.6), at(4, -16.6), at(4.4, -12.6), at(1, -11.6), at(-4.4, -12.4)]), pelt, { tone: 0.4, detail: (px, py) => (noise(Math.floor(px * 2), Math.floor(py * 2), 5) - 0.5) * 2 }); more.wear?.(p); } });
  if (beard && !more.back) bristle(p, x, y + lift, s, beard, long);
  if (more.back) p.paint(curve([at(-3.6, -22), at(3.6, -22), at(4, -14), at(0, -12.6), at(-4, -14)]), hair, { tone: 0.2 });
}
// 정수리를 민 수도사. 두건을 어깨에 내렸다.
function monk(p, x, y, s, cloth = INK.leather, { hair = INK.leather, beard = null, tonsure = true, ...more } = {}) {
  const lift = more.sit ? 6.4 * s : 0;
  const at = (dx, dy) => [x + dx * s, y + lift + dy * s];
  person(p, x, y, s, cloth, { hat: hair, skin: P, robe: true, ...more, wear: () => { if (!more.back) p.paint(curve([at(-3.8, -16.8), at(0, -14), at(3.8, -16.8), at(3, -13.4), at(0, -11.8), at(-3, -13.4)]), cloth, { tone: 0.8 }); more.wear?.(p); } });
  if (tonsure) p.paint(ellipse(...at(0, -25), 2.7 * s, 1.1 * s), P, { tone: 0.6 });
  if (beard && !more.back) bristle(p, x, y + lift, s, beard, 0.4);
}
// 흰 관을 쓰고 십자를 놓은 띠를 두른 교황
function pope(p, x, y, s, cloth = INK.rome, { hair = INK.leather, beard = null, ...more } = {}) {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  person(p, x, y, s, cloth, { hat: hair, skin: P, robe: true, ...more, wear: () => { if (more.back) return; p.paint(curve([at(-3.8, -16.4), at(0, -13.6), at(3.8, -16.4), at(3.6, -14.4), at(0.9, -12.2), at(0.9, -3), at(-0.9, -3), at(-0.9, -12.2), at(-3.6, -14.4)]), INK.snow, { tone: 0.8 }); for (const dy of [-12, -6.6]) p.paint(limb(...at(-0.7, dy), 0.24 * s, ...at(0.7, dy), 0.24 * s), INK.black, { tone: 0.4, edge: false }).paint(limb(...at(0, dy - 0.8), 0.24 * s, ...at(0, dy + 0.8), 0.24 * s), INK.black, { tone: 0.4, edge: false }); } });
  if (beard && !more.back) bristle(p, x, y, s, beard, 0.2);
  p.paint(curve([at(-3.8, -22.4), at(-3.2, -27), at(0, -30.4), at(3.2, -27), at(3.8, -22.4), at(0, -23.4)]), INK.snow, { tone: 0.8 }).paint(limb(...at(-3.7, -22.8), 0.5 * s, ...at(3.7, -22.8), 0.5 * s), INK.bronze, { tone: 1.1 });
}
// 머리에 천을 쓰고 땋은 머리를 앞으로 내린 부인
function lady(p, x, y, s, ink, { veil = INK.cream, hair = INK.sand, crown = false, ...more } = {}) {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  if (veil) p.paint(curve([at(-3, -25.4), at(-5, -20), at(-5.8, -9), at(5.8, -9), at(5, -20), at(3, -25.4)]), veil, { tone: -0.1 });
  gown(p, x, y, s, ink, hair, { skin: P, ...more });
  if (veil) p.paint(curve([at(-4.2, -18), at(-4.6, -23), at(-2.8, -26.6), at(0, -27.6), at(2.8, -26.6), at(4.6, -23), at(4.2, -18), at(3.4, -23), at(0, -25.4), at(-3.4, -23)]), veil, { tone: 0.7 });
  for (const side of [-1, 1]) p.paint(limb(...at(side * 3.2, -17.4), 0.7 * s, ...at(side * 2.6, -10.6), 0.55 * s), hair, { tone: 0.6, detail: (px, py) => (Math.floor(py / s * 1.6) % 2 ? -0.9 : 0.3) });
  p.paint(limb(...at(-3.3, -23.4), 0.4 * s, ...at(3.3, -23.4), 0.4 * s), INK.bronze, { tone: 1.2 });
  if (crown) p.paint(shape([at(-3.4, -23), at(-3.6, -26), at(-1.8, -25), at(0, -27.4), at(1.8, -25), at(3.6, -26), at(3.4, -23)], { round: 0.1 }), INK.bronze, { tone: 1.2 });
}
// 말을 탄 프랑크 사람과 왕
const horseman = (p, x, y, s, ink = INK.karling, { coat = INK.horse, brim = INK.steel, run = true, lance = false, ...more } = {}) => {
  if (lance) p.paint(limb(x + 5 * s, y - s, 0.4 * s, x + 8 * s, y - 36 * s, 0.4 * s), INK.leather, { tone: 0.6 }).paint(shape([[x + 8 * s, y - 40 * s], [x + 9.4 * s, y - 36 * s], [x + 6.8 * s, y - 36 * s]], { round: 0.3 }), INK.steel, { tone: 1 });
  rider(p, x, y, s, ink, coat, { skin: P, hat: INK.leather, run, ...more });
  if (brim) p.paint(curve([[x - 2.8 * s, y - 24.2 * s], [x - 2.2 * s, y - 27.4 * s], [x + 0.8 * s, y - 28.8 * s], [x + 3.6 * s, y - 27 * s], [x + 4 * s, y - 24.6 * s]]), brim, { tone: 0.7 }).paint(limb(x - 3.4 * s, y - 23.8 * s, 0.5 * s, x + 5.4 * s, y - 24 * s, 0.5 * s), brim, { tone: 1 });
};

// ---- 물건과 집

const sword = (p, x, y, turn, s = 1) => { const [c, d] = [Math.cos(turn), Math.sin(turn)]; p.paint(limb(x, y, 0.8 * s, x + c * 12 * s, y + d * 12 * s, 0.5 * s), INK.steel, { tone: 0.8 }).paint(limb(x - d * 2 * s, y + c * 2 * s, 0.5 * s, x + d * 2 * s, y - c * 2 * s, 0.5 * s), INK.bronze, { tone: 1 }).paint(limb(x, y, 0.7 * s, x - c * 2.6 * s, y - d * 2.6 * s, 0.6 * s), INK.leather, { tone: 0.6 }); };
const crownOn = (p, x, y, s) => p.paint(shape([[x - 6 * s, y], [x - 6.6 * s, y - 6 * s], [x - 3.6 * s, y - 3.6 * s], [x, y - 8 * s], [x + 3.6 * s, y - 3.6 * s], [x + 6.6 * s, y - 6 * s], [x + 6 * s, y], [x, y + 1 * s]], { round: 0.1 }), INK.bronze, { tone: 1.2 }).paint(ellipse(x, y - 2 * s, 1 * s, 1.2 * s), INK.rome, { tone: 1, edge: false }).paint(ellipse(x - 3.6 * s, y - 1.6 * s, 0.8 * s, 0.9 * s), INK.water, { tone: 1, edge: false }).paint(ellipse(x + 3.6 * s, y - 1.6 * s, 0.8 * s, 0.9 * s), INK.water, { tone: 1, edge: false });
const standard = (p, x, y, h, ink = INK.karling) => { p.paint(limb(x, y, 0.6, x, y - h, 0.6), INK.leather, { tone: 0.5 }).paint(shape([[x + 0.6, y - h + 1], [x + 14, y - h + 1.6], [x + 10, y - h + 4], [x + 14.6, y - h + 6], [x + 10, y - h + 8.4], [x + 13.6, y - h + 11], [x + 0.6, y - h + 11.4]], { round: 0.2 }), ink, { tone: 0.5 }); cross(p, x, y - h + 0.6, 0.5); cross(p, x + 5.4, y - h + 9.4, 0.7); };
// 끝을 깎은 통나무 울타리
const palisade = (p, y, h, { from = 0, to = SIZE, tone = 0 } = {}) => { for (let x = from; x < to; x += 3.6) { const up = (noise(x, 1, 3) - 0.5) * 3; p.paint(shape([[x, y], [x, y - h - up], [x + 1.8, y - h - 3 - up], [x + 3.6, y - h - up], [x + 3.6, y]], { round: 0 }), INK.leather, { tone: tone + 0.3 + (noise(x, 2, 3) - 0.5) * 0.6 }); } for (const k of [0.3, 0.75]) p.paint(flat(from, y - h * k, to - from, 1.3), INK.leather, { tone: tone + 0.8 }); };
// 작센의 긴 초가집
const longhouse = (p, x, y, s, tone = 0) => p.paint(flat(x - 13 * s, y - 8 * s, 26 * s, 8 * s), INK.leather, { tone, detail: planks }).paint(shape([[x - 16 * s, y - 6.6 * s], [x - 11 * s, y - 19 * s], [x + 11 * s, y - 19 * s], [x + 16 * s, y - 6.6 * s]], { round: 0.1 }), INK.sand, { tone: tone + 0.1, detail: straw }).paint(flat(x - 2.4 * s, y - 6.8 * s, 4.8 * s, 6.8 * s), INK.black, { tone: 0.3 });
// 돌과 둥근 창의 로마식 탑과 성벽
const rampart = (p, y, h, { from = 0, to = SIZE, tone = 0, ink = INK.terracotta, towers = [14, 82] } = {}) => {
  const brick = (a, b) => (Math.floor(b * 1.4) % 4 === 0 || (Math.floor(a) + (Math.floor(b * 0.35) % 2) * 3) % 6 === 0 ? -0.7 : 0.1);
  p.paint(flat(from, y - h, to - from, h), ink, { tone, detail: brick }); for (let x = from; x < to; x += 6) p.paint(flat(x, y - h - 3, 3.4, 3.4), ink, { tone: tone + 0.3 });
  for (const x of towers) { p.paint(flat(x - 7, y - h - 14, 14, h + 14), ink, { tone: tone + 0.3, detail: brick }); for (const dx of [-7, -2, 3.4]) p.paint(flat(x + dx, y - h - 17, 3.6, 3.4), ink, { tone: tone + 0.5 }); p.paint(curve([[x - 1.8, y - h - 3], [x - 1.8, y - h - 7], [x, y - h - 9], [x + 1.8, y - h - 7], [x + 1.8, y - h - 3]]), INK.black, { tone: 0 }); }
};
const gateway = (p, x, y, w, h, { open = false, tone = 0, ink = INK.stone } = {}) => p.paint(curve([[x - w - 2, y], [x - w - 2, y - h * 0.6], [x, y - h - 3], [x + w + 2, y - h * 0.6], [x + w + 2, y]]), ink, { tone: tone + 0.6 }).paint(curve([[x - w, y], [x - w, y - h * 0.58], [x, y - h], [x + w, y - h * 0.58], [x + w, y]]), open ? INK.dawn : INK.leather, { tone: open ? 1.2 : tone - 0.2, detail: open ? undefined : planks });
// 줄무늬 아치가 이어진 아헨의 궁정
function palace({ night = false, floor = INK.stone, back = INK.cream } = {}) {
  const p = new Pixels();
  p.paint(FULL, back, { tone: night ? -1.7 : -0.6, detail: (x, y) => 0.9 - Math.hypot(x - 48, y - 40) / 34 + slabs(x, y) * 0.4 });
  for (const x of [20, 48, 76]) {
    p.paint(curve([[x - 12, 62], [x - 12, 28], [x - 8.6, 18], [x, 13], [x + 8.6, 18], [x + 12, 28], [x + 12, 62]]), INK.snow, { tone: night ? -1 : 0.4, detail: (a, b) => (b < 30 && Math.floor(Math.atan2(b - 28, a - x) * 5.2 + 30) % 2 ? -3.2 : 0) });
    p.paint(curve([[x - 8.4, 62], [x - 8.4, 28], [x - 6, 21], [x, 17.6], [x + 6, 21], [x + 8.4, 28], [x + 8.4, 62]]), night ? INK.night : INK.far, { tone: night ? 0.7 : 1.7 });
  }
  for (const x of [6, 34, 62, 90]) { p.paint(limb(x, 32, 2.1, x, 64, 2.4), x % 4 ? INK.leaf : INK.rome, { tone: night ? -1 : -0.1, detail: (a, b) => (cloud(a * 2, b * 2, 5, 7) - 0.5) * 2 }).paint(shape([[x - 2.6, 33], [x - 4.4, 27], [x + 4.4, 27], [x + 2.6, 33]], { round: 0.2 }), INK.bronze, { tone: night ? -0.2 : 0.6 }); }
  p.paint(flat(0, 5, SIZE, 5), INK.bronze, { tone: night ? -0.6 : 0.3, detail: (x) => (Math.floor(x) % 6 < 2 ? -1 : 0.3) });
  paving(p, 64, floor, night ? -1.2 : -0.5);
  return p;
}
// 여덟 모서리 지붕을 얹은 아헨의 성당
const minster = (p, x, y, s, tone = 0) => {
  const at = (dx, dy) => [x + dx * s, y + dy * s];
  p.paint(flat(x - 17 * s, y - 14 * s, 34 * s, 14 * s), INK.stone, { tone, detail: slabs }).paint(shape([at(-19, -13), at(-11, -20), at(11, -20), at(19, -13)], { round: 0 }), INK.roof, { tone });
  p.paint(flat(x - 10 * s, y - 32 * s, 20 * s, 13 * s), INK.stone, { tone: tone + 0.3, detail: slabs }).paint(shape([at(-12, -31), at(-7, -39), at(0, -43), at(7, -39), at(12, -31)], { round: 0.1 }), INK.roof, { tone: tone + 0.3, detail: (px) => (Math.abs(Math.abs(px - x) - 5 * s) < 0.4 ? 1 : 0) });
  cross(p, ...at(0, -42), 0.8 * s);
  for (const dx of [-12, 0, 12]) p.paint(curve([at(dx - 2, -3), at(dx - 2, -7.6), at(dx, -9.6), at(dx + 2, -7.6), at(dx + 2, -3)]), INK.black, { tone: 0.2 });
  for (const dx of [-6, 0, 6]) p.paint(curve([at(dx - 1.6, -22), at(dx - 1.6, -26.4), at(dx, -28), at(dx + 1.6, -26.4), at(dx + 1.6, -22)]), INK.black, { tone: 0.2 });
};
// 기둥이 줄지은 옛 베드로 성당 안
function basilica({ night = false } = {}) {
  const p = new Pixels();
  p.paint(FULL, INK.cream, { tone: night ? -1.5 : -0.7, detail: (x, y) => 1.1 - Math.hypot(x - 48, y - 32) / 34 });
  p.paint(curve([[24, 60], [24, 26], [30, 10], [48, 3], [66, 10], [72, 26], [72, 60]]), INK.bronze, { tone: night ? -0.4 : 0.5, detail: (x, y) => (Math.floor(x * 1.4) % 2 && Math.floor(y * 1.4) % 2 ? -0.7 : 0.2) }).paint(curve([[30, 60], [30, 40], [48, 33], [66, 40], [66, 60]]), INK.rome, { tone: -0.5 });
  p.paint(ellipse(48, 20, 6, 7.6), INK.bronze, { tone: 1.6 }).paint(ellipse(48, 19, 2.6, 3), P, { tone: 0.8 }).paint(curve([[43.6, 32], [44.6, 24], [48, 22.4], [51.4, 24], [52.4, 32]]), INK.water, { tone: 0.6 }); for (const side of [-1, 1]) p.paint(limb(48 + side * 13, 33, 1.7, 48 + side * 13, 23, 1.4), INK.snow, { tone: 0.8 }).paint(ellipse(48 + side * 13, 20.4, 1.7, 1.9), P, { tone: 0.6 });
  for (const [x, w] of [[4, 1.1], [15, 0.9], [92, 1.1], [81, 0.9]]) column(p, x, 20 + (1.1 - w) * 20, 46 - (1.1 - w) * 24, w, INK.cream, night ? -0.8 : 0.2);
  p.paint(flat(0, 10, 24, 7), INK.bronze, { tone: 0 }).paint(flat(72, 10, 24, 7), INK.bronze, { tone: 0 });
  p.paint(flat(0, 62, SIZE, 34), INK.stone, { tone: -0.3, detail: (x, y) => { const k = 1 + (y - 62) / 26; const [a, b] = [Math.floor(((x - 48) / k + 200) / 8), Math.floor((y - 62) / (4 + (y - 62) * 0.14))]; return (a + b) % 2 ? -0.8 : 0.4; } });
  return p;
}
export const bed = (p, x, y, w, ink, pillow = INK.snow) => p.paint(flat(x, y, w, 11, -0.2), INK.leather, { tone: 0.5 }).paint(flat(x - 1, y - 13, 3, 24), INK.leather, { tone: 0.8 }).paint(flat(x + w - 2, y - 5, 3, 16), INK.leather, { tone: 0.8 }).paint(ellipse(x + 10, y - 2.6, 8, 4), pillow, { tone: 0.8 }).paint(curve([[x + 14, y], [x + 16, y - 6], [x + 28, y - 8], [x + w - 6, y - 5], [x + w - 1, y], [x + w - 1, y + 4], [x + 14, y + 4]]), ink, { tone: 0.4, detail: (a, b) => (Math.floor(a - b * 0.5 + 60) % 7 === 0 ? -0.8 : 0.1) });
const tuft = (p, list, ink = INK.leaf) => { for (const [x, y, s = 1] of list) for (const t of [-30, -8, 14, 34]) p.paint(ellipse(x + t * 0.05 * s, y - 2.4 * s, 0.6 * s, 3 * s, t), ink, { tone: 0.3, edge: false }); };
const fallenHat = (p, x, y) => p.paint(limb(x - 8, y, 0.7, x + 6, y - 3, 0.6), INK.bronze, { tone: 0.8 }).paint(ellipse(x + 7, y - 3, 1.6, 1.6), INK.bronze, { tone: 1.3 });
const farmy = (p, from, to, y, s, seed = 1) => { for (let x = from, i = 0; x < to; x += 4.6 * s, i += 1) { const dy = noise(i, 3, seed) * 2.4; p.paint(limb(x + 1.6 * s, y + dy, 0.3 * s, x + 1.6 * s, y + dy - 15 * s, 0.3 * s), INK.iron, { tone: 0.2, edge: false }).paint(limb(x, y + dy, 1.9 * s, x, y + dy - 5 * s, 1.7 * s), INK.iron, { tone: -0.1 }).paint(ellipse(x, y + dy - 7.6 * s, 1.7 * s, 1.8 * s), INK.steel, { tone: 0.6 }); } };

export const CHARLEMAGNE = {
  // 빈 양피지를 앞에 둔 아인하르트의 책상
  biographerDesk() {
    const p = palace({ night: true, back: INK.leather });
    for (const y of [30, 44]) { p.paint(flat(66, y, 30, 2), INK.leather, { tone: 0.8 }); for (let i = 0; i < 8; i += 1) p.paint(flat(67 + i * 3.6, y - 9 - (i % 3), 3, 9 + (i % 3)), [INK.rome, INK.leaf, INK.sand, INK.karling][i % 4], { tone: 0 }); }
    frank(p, 50, 86, 1.8, INK.leaf, { cape: null, look: 0, left: [-6, -9], right: [5.6, -10.6] });
    p.paint(shape([[20, 70], [80, 70], [88, 78], [12, 78]], { round: 0 }), INK.leather, { tone: 0.7, detail: planks }).paint(flat(12, 78, 76, 5, -0.3), INK.leather, { tone: 0.2 }).paint(flat(16, 83, 5, 13), INK.leather, { tone: -0.3 }).paint(flat(79, 83, 5, 13), INK.leather, { tone: -0.3 });
    p.paint(shape([[34, 70.6], [62, 70.6], [66, 77.4], [30, 77.4]], { round: 0 }), INK.cream, { tone: 1.2 }); p.paint(limb(36, 72.6, 0.3, 46, 72.6, 0.3), INK.leather, { tone: 0, edge: false });
    p.paint(curve([[59, 70], [62, 58], [69, 50], [68, 60], [61, 71]]), INK.snow, { tone: 0.8 }); p.paint(ellipse(74, 72, 3, 1.4), INK.black, { tone: 0.6 }); candle(p, 22, 74); candle(p, 28, 72);
    for (const [x, t] of [[70, 0], [77, 16]]) p.paint(ellipse(x, 92, 4, 1.8, t), INK.cream, { tone: 0.6 });
    return p;
  },
  // 눈 덮인 산길에서 만난 늙은 교황과 소년
  snowyPope() {
    const p = sky(INK.far, (y) => 1.2 + y / 40); snowPeaks(p, 50, 5); snowField(p, 48); woods(p, [[8, 56, 0.5], [90, 54, 0.45]]);
    for (const [x, y, s] of [[70, 58, 0.55], [80, 60, 0.6], [89, 63, 0.66]]) monk(p, x, y, s, INK.leather, { tonsure: false }); cross(p, 80, 45, 0.9);
    standing(p, 62, 80, 1.35, INK.snow, { saddle: INK.rome }); pope(p, 60, 70, 1.25, INK.rome, { hair: G, beard: G, left: [-4, -9], right: [5, -9] }); p.paint(ellipse(60.4, 46.4, 1.1, 0.9), INK.rome, { tone: 0.8, edge: false });
    p.paint(limb(66, 72, 1.5, 70, 77, 1.3), INK.rome, { tone: 0.2 });
    frank(p, 28, 90, 1.6, INK.rome, { cape: INK.leather, hat: INK.leather, crown: true, tache: INK.leather, look: 0.8, right: [8.6, -12] }); p.paint(limb(43, 70, 0.4, 76, 56, 0.4), INK.leather, { tone: 0.4, edge: false });
    boy(p, 12, 92, 1.15, { cape: INK.karling, look: 0.8, pose: 'point' }); flakes(p, 60, 4);
    return p;
  },
  // 갈림길에서 등을 돌린 아우와 가운데 선 어머니
  twoBrothers() {
    const p = day(); ridge(p, INK.far, 44, 14, 6, 0.4); ridge(p, INK.leaf, 54, 10, 3, -0.2); field(p, 52, INK.grass, -0.2);
    p.paint(curve([[40, 96], [44, 74], [38, 62], [10, 54], [14, 52], [44, 58], [50, 64], [56, 58], [84, 52], [88, 54], [60, 62], [56, 74], [62, 96]]), INK.sand, { tone: 0.2 });
    for (const x of [62, 69, 76, 83]) soldier(p, x, 58, 0.42, { back: true, cape: INK.saracen }); standard(p, 90, 58, 20, INK.saracen); for (const x of [6, 13, 20]) soldier(p, x, 60, 0.46); standard(p, 27, 60, 21);
    standing(p, 82, 84, 1.1, INK.leather, { saddle: INK.saracen });
    frank(p, 70, 88, 1.55, INK.snow, { cape: INK.saracen, crown: true, hat: INK.leather, look: 0.8, pose: 'fold' });
    karl(p, 22, 90, 1.7, { crown: true, look: 0.8, right: [8.4, -11.6] });
    lady(p, 46, 86, 1.5, INK.sea, { veil: INK.snow, hair: INK.iron, look: 0.6, reach: [7, -13] });
    return p;
  },
  // 강가에 올라가는 나무 요새와 건너편에서 온 공작
  lupusChoice() {
    const p = day(); ridge(p, INK.leaf, 42, 12, 8, 0); field(p, 40, INK.grass, 0); waves(p, INK.water, 52, 0.2); field(p, 68, INK.grass, -0.2);
    p.paint(curve([[44, 50], [52, 36], [84, 34], [96, 42], [96, 54], [44, 54]]), INK.leaf, { tone: 0.2 }); palisade(p, 40, 13, { from: 54, to: 88 }); p.paint(flat(66, 16, 9, 24), INK.leather, { tone: 0.6, detail: planks }).paint(shape([[64, 17], [70.5, 9], [77, 17]], { round: 0 }), INK.sand, { tone: 0.3 });
    for (const x of [79, 84, 89]) p.paint(limb(x, 41, 0.7, x, 22, 0.7), INK.leather, { tone: 0.5 }); for (const y of [27, 34]) p.paint(limb(77, y, 0.6, 92, y, 0.6), INK.leather, { tone: 0.8 }); frank(p, 83, 27.6, 0.36, INK.cream, { cape: null, pose: 'raise' }); frank(p, 60, 48, 0.42, INK.sand, { cape: null, pose: 'raise' }); p.paint(limb(48, 49, 1, 58, 47, 1), INK.leather, { tone: 0.8 });
    barge(p, 28, 62, 0.62);
    frank(p, 30, 92, 1.7, INK.yellow, { cape: INK.rome, hat: INK.black, beard: INK.black, look: 0.8, right: [6.6, -13], skin: INK.skin }); soldier(p, 11, 90, 1.3, { cape: INK.rome, brim: null, hat: INK.black, skin: INK.skin });
    karl(p, 70, 92, 1.75, { crown: true, look: -0.8, left: [-8.6, -14] });
    return p;
  },
  // 말을 끌고 산으로 돌아가는 이름 없는 신부
  lombardBride() {
    const p = dusk(); snowPeaks(p, 48, 9); ridge(p, INK.leaf, 58, 10, 4, -0.5); field(p, 56, INK.grass, -0.5);
    p.paint(curve([[30, 96], [44, 76], [60, 66], [80, 60], [96, 56], [96, 60], [84, 64], [66, 72], [58, 84], [56, 96]]), INK.sand, { tone: 0 });
    for (const [x, y, s] of [[82, 62, 0.4], [89, 60, 0.36]]) horseman(p, x, y, s, INK.lombard, { run: false }); cart(p, 70, 69, 0.5);
    p.paint(flat(0, 28, 13, 66), INK.stone, { tone: 0, detail: slabs }).paint(flat(-1, 24, 16, 5), INK.stone, { tone: 0.5 });
    karl(p, 20, 90, 1.45, { crown: true, look: 0.8, pose: 'down' });
    standing(p, 72, 90, 1.35, INK.snow, { saddle: INK.lombard }); lady(p, 50, 92, 1.75, INK.lombard, { hair: INK.ginger, look: -0.6 }); tears(p, 50, 92, 1.75);
    p.paint(ellipse(35, 91, 1.8, 0.9), INK.bronze, { tone: 1.2 }).paint(ellipse(35, 91, 0.9, 0.4), INK.grass, { tone: -0.6, edge: false });
    return p;
  },
  // 쓰러지는 큰 나무 기둥
  irminsul() {
    const p = day(); woods(p, [[4, 54, 0.95], [20, 50, 0.8], [78, 50, 0.85], [94, 55, 1]]); field(p, 52, INK.sand, 0.1); sun(p, 80, 12, 5);
    for (const [x1, x2, y] of [[8, 20, 62], [70, 90, 64], [30, 44, 74], [62, 78, 80]]) p.line(INK.leather, 0, x1, y, x2, y + 2, 0.5).line(INK.leather, 0, (x1 + x2) / 2, y + 1, (x1 + x2) / 2 + 3, y + 6, 0.5);
    p.paint(limb(40, 66, 5, 58, 18, 4), INK.leather, { tone: 0.4, detail: bark }); p.paint(curve([[56, 22], [44, 20], [34, 12], [34, 4], [40, 4], [46, 12], [58, 15], [68, 20], [78, 20], [82, 13], [87, 15], [84, 26], [72, 30], [61, 26]]), INK.leather, { tone: 0.7, detail: bark });
    for (const t of [0.24, 0.42, 0.6]) p.paint(limb(40 + 18 * t - 4.6, 66 - 48 * t - 1, 1, 40 + 18 * t + 4.6, 66 - 48 * t + 1.4, 1), INK.bronze, { tone: 1.2 });
    p.paint(ellipse(40, 68, 8, 3), INK.leather, { tone: -0.6 }); for (const [x, y] of [[33, 70], [46, 71], [38, 73], [50, 68]]) p.paint(shape([[x, y], [x + 3, y - 1.4], [x + 4, y + 0.6]]), INK.cream, { tone: 0.6 });
    p.line(INK.cream, 2, 50, 38, 78, 66, 0.6).line(INK.cream, 2, 53, 30, 90, 62, 0.6); soldier(p, 80, 72, 0.9, { spear: false, left: [-6, -13], right: [-4, -11], look: -0.8 }); soldier(p, 92, 70, 0.9, { spear: false, left: [-6, -13], right: [-4, -11], look: -0.8 });
    saxon(p, 20, 92, 1.7, INK.cream, { hair: G, long: 1.2, pelt: null, look: 0.8, robe: true, left: [-3, -13], right: [3, -13] });
    karl(p, 64, 94, 1.55, { back: true, crown: false }); p.paint(ellipse(82, 91, 4, 1.8), INK.bronze, { tone: 1 }).paint(ellipse(88, 93, 3, 1.4), INK.silver, { tone: 1 });
    return p;
  },
  // 돌담으로 막힌 골짜기와 노래하는 광대
  jesterSong() {
    const p = starry(); snowPeaks(p, 46, 3); ridge(p, INK.rock, 60, 22, 7, -0.5);
    rampart(p, 56, 11, { from: 26, to: 72, tone: -0.7, ink: INK.stone, towers: [32, 66] }); for (const x of [32, 66]) flame(p, x, 28, 0.28); field(p, 56, INK.grass, -1);
    for (const [x, y] of [[8, 66], [90, 66]]) pavilion(p, x, y, 0.8, INK.karling, -0.2);
    for (const [dx, t] of [[-5, 70], [5, -70]]) p.paint(ellipse(48 + dx, 88, 1.4, 6, t), INK.leather, { tone: 0.5 }); flame(p, 48, 87, 0.8);
    const [x, y, s] = [26, 88, 1.55]; frank(p, x, y, s, INK.lombard, { cape: null, hat: INK.leather, skin: INK.skin, look: 0.8, stride: 1.4, left: [-4, -10], right: [7, -13] });
    for (const [side, ink] of [[-1, INK.leaf], [1, INK.lombard]]) p.paint(curve([[x, y - 23 * s], [x + side * 3 * s, y - 27.6 * s], [x + side * 7 * s, y - 26 * s], [x + side * 8 * s, y - 21 * s], [x + side * 5.6 * s, y - 24 * s], [x + side * 3.6 * s, y - 21.6 * s]]), ink, { tone: 0.6 }).paint(ellipse(x + side * 8 * s, y - 20.4 * s, 0.9 * s, 0.9 * s), INK.bronze, { tone: 1.3 });
    p.paint(ellipse(x + 2, y - 15, 5, 3.6, -24), INK.leather, { tone: 0.8 }).paint(limb(x + 5, y - 17, 0.9, x + 14, y - 22, 0.8), INK.leather, { tone: 0.6 });
    karl(p, 71, 92, 1.6, { crown: true, look: -0.8, sit: true, left: [-6, -9], right: [1, -10] }); monk(p, 88, 90, 1.35, INK.leather, { look: -0.8, left: [-7, -13] });
    return p;
  },
  // 탑 위에서 내려다본 쇠의 군대
  ironKing() {
    const p = gloom(); p.paint(curve([[-4, 34], [8, 14], [30, 8], [58, 10], [82, 4], [100, 14], [100, 38]]), INK.iron, { tone: -0.9, edge: false, detail: (x, y) => (cloud(x, y * 1.6, 9, 4) - 0.5) * 2.4 });
    ridge(p, INK.iron, 40, 8, 5, 0); field(p, 36, INK.iron, -0.2); for (const [y, s, n] of [[42, 0.34, 1], [47, 0.44, 2], [53, 0.56, 3], [60, 0.7, 4]]) farmy(p, 1, 96, y, s, n);
    p.paint(ellipse(48, 58, 15, 4), INK.iron, { tone: -1, edge: false }); rider(p, 45, 60, 0.98, INK.iron, INK.iron, { hat: INK.steel, skin: P, saddle: INK.iron, run: false }); p.paint(curve([[43.4, 37.4], [44, 33.4], [46.4, 31.8], [49.2, 33.4], [49.6, 36.6]]), INK.steel, { tone: 1 }); p.paint(limb(51, 46, 0.6, 58, 24, 0.5), INK.iron, { tone: 1.2 }); standard(p, 68, 62, 32, INK.iron);
    p.paint(flat(0, 72, SIZE, 24), INK.terracotta, { tone: -0.3, detail: slabs }); for (let x = -2; x < 96; x += 15) p.paint(flat(x, 64, 9, 10), INK.terracotta, { tone: 0.2, detail: slabs });
    frank(p, 22, 98, 1.6, INK.byzantium, { cape: INK.bronze, hat: G, crown: true, beard: G, long: 1, look: 0.8, skin: INK.skin, right: [6, -16], left: [-6, -12] });
    const [x, y] = [76, 92]; fallen(p, x, y, 1.25, INK.wei, { side: 1, hat: INK.sand, skin: P });
    return p;
  },
  // 성벽 앞에서 하루 만에 올린 예배당
  oneDayChapel() {
    const p = dusk(); rampart(p, 44, 14, { tone: -0.4, towers: [10, 38, 86] }); for (const x of [58, 66]) p.paint(ellipse(x, 28, 1.6, 1.8), INK.skin, { tone: 0 }).paint(ellipse(x, 26.6, 1.8, 1.1), INK.steel, { tone: 0.4 }); field(p, 44, INK.grass, -0.2);
    p.paint(flat(26, 42, 40, 28), INK.stone, { tone: 0.3, detail: slabs }).paint(shape([[22, 43], [46, 26], [70, 43]], { round: 0 }), INK.terracotta, { tone: 0.5, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) }).paint(shape([[29, 42], [46, 30], [63, 42]], { round: 0 }), INK.stone, { tone: 0.5 }); cross(p, 46, 27, 1);
    gateway(p, 46, 70, 5, 15, { open: true }); for (const x of [33, 59]) p.paint(curve([[x - 2, 62], [x - 2, 54], [x, 51], [x + 2, 54], [x + 2, 62]]), INK.dawn, { tone: 1 }); p.paint(ellipse(46, 37, 2.8, 2.8), INK.karling, { tone: 0.6 });
    p.paint(limb(70, 72, 0.8, 63, 30, 0.7), INK.leather, { tone: 0.6 }).paint(limb(75, 72, 0.8, 68, 30, 0.7), INK.leather, { tone: 0.6 }); for (let i = 1; i < 9; i += 1) p.paint(limb(70 - i * 0.78, 72 - i * 4.7, 0.5, 75 - i * 0.78, 72 - i * 4.7, 0.5), INK.leather, { tone: 0.8 }); frank(p, 67, 46, 0.6, INK.sand, { cape: null, back: true, pose: 'raise' });
    stones(p, 82, 78, 11, 7, 4); frank(p, 90, 90, 1.25, INK.cream, { cape: null, look: -0.8, left: [-4, -12], right: [4, -12], wear: () => {} }); p.paint(shape([[84, 70], [96, 70], [97, 77], [83, 77]], { round: 0.1 }), INK.stone, { tone: 0.8 });
    karl(p, 22, 94, 1.65, { crown: true, look: 0.8, pose: 'point' }); frank(p, 58, 92, 1.3, INK.leaf, { cape: null, hat: INK.ginger, tache: INK.ginger, look: -0.8, pose: 'hip' }); p.paint(limb(48, 92, 0.8, 50, 68, 0.8), INK.leather, { tone: 0.6 });
    return p;
  },
  // 관을 내려놓은 랑고바르드의 마지막 왕
  ironCrown() {
    const p = palace({ floor: INK.terracotta, back: INK.sand }); for (const x of [34, 62]) p.paint(shape([[x - 4, 10], [x + 4, 10], [x + 4, 40], [x, 45], [x - 4, 40]], { round: 0 }), INK.lombard, { tone: 0 });
    soldier(p, 7, 78, 1.05); soldier(p, 90, 78, 1.05);
    p.paint(flat(41, 68, 16, 13), INK.cream, { tone: 0.5 }).paint(ellipse(49, 68, 10, 3), INK.rome, { tone: 0.6 }); p.paint(ellipse(49, 63.6, 7, 3), INK.bronze, { tone: 0.6 }).paint(flat(42, 58, 14, 6), INK.bronze, { tone: 1, detail: (x) => (Math.floor(x) % 5 === 0 ? -1.4 : 0.2) }); for (const [x, ink] of [[45, INK.water], [49, INK.rome], [53, INK.leaf]]) p.paint(ellipse(x, 61, 1.2, 1.3), ink, { tone: 1.1 });
    frank(p, 73, 92, 1.7, INK.byzantium, { cape: null, hat: G, beard: G, long: 1.1, look: -0.8, skin: INK.skin, robe: true, pose: 'down' });
    karl(p, 24, 92, 1.8, { crown: true, look: 0.8, right: [7, -12.6] });
    return p;
  },
  // 건초를 진 사람들 틈에 섞여 진영으로 들어오는 작센 사람들
  afternoonNap() {
    const p = day(); sun(p, 14, 12, 6); woods(p, [[90, 44, 0.6], [80, 42, 0.5]]); field(p, 42, INK.grass, 0.1); palisade(p, 52, 15, { from: 0, to: 60 }); p.paint(flat(58, 32, 4, 24), INK.leather, { tone: 0.8 }).paint(flat(88, 32, 4, 24), INK.leather, { tone: 0.8 }).paint(flat(56, 28, 38, 5), INK.leather, { tone: 0.6, detail: planks });
    pavilion(p, 18, 66, 1.05, INK.karling); pavilion(p, 46, 62, 0.8, INK.rome);
    p.paint(curve([[62, 96], [66, 66], [70, 54], [82, 54], [88, 66], [96, 96]]), INK.sand, { tone: 0.2 });
    for (const [x, y, s, one] of [[74, 58, 0.62, 0], [82, 64, 0.8, 1], [72, 72, 1, 0]]) { p.paint(ellipse(x - 1, y - 21 * s, 8 * s, 6 * s), INK.sand, { tone: 0.4, detail: straw }); if (one) frank(p, x, y, s, INK.leather, { cape: null, pose: 'raise' }); else saxon(p, x, y, s, INK.saxon, { left: [-5, -20], right: [5, -20], look: -0.8 }); }
    const [x, y, s] = [82, 92, 1.45]; p.paint(ellipse(x + 1, y - 27 * s, 9.4 * s, 5.6 * s), INK.sand, { tone: 0.5, detail: straw }); saxon(p, x, y, s, INK.leather, { look: -0.8, right: [5, -23], left: [-3.6, -9.6] }); sword(p, x - 6, y - 13, 1.9, 0.8);
    soldier(p, 60, 84, 1.15, { look: 0.8, left: [-5, -7.4] });
    for (const [a, b, ink] of [[12, 82, INK.karling], [36, 92, INK.leaf]]) { p.paint(curve([[a + 5, b + 1], [a + 7, b - 5], [a + 20, b - 6], [a + 28, b - 1], [a + 28, b + 3], [a + 5, b + 4]]), ink, { tone: 0.3 }); sleeper(p, a, b - 1, 5, { skin: P, hat: INK.leather }); for (const [dx, t] of [[4, 0], [7, 1], [9.6, 2]]) p.line(INK.snow, 4, a + dx, b - 10 - t * 3, a + dx + 2 + t * 0.4, b - 10 - t * 3, 0.5).line(INK.snow, 4, a + dx + 2 + t * 0.4, b - 10 - t * 3, a + dx, b - 8 - t * 3, 0.5).line(INK.snow, 4, a + dx, b - 8 - t * 3, a + dx + 2 + t * 0.4, b - 8 - t * 3, 0.5); }
    return p;
  },
  // 비 맞은 양가죽 외투와 찢어진 공작새 깃
  sheepskin() {
    const p = gloom(); woods(p, [[6, 56, 1], [22, 52, 0.8], [76, 52, 0.85], [92, 56, 1]], 1); field(p, 54, INK.grass, -0.7); deer(p, 48, 52, 0.55, INK.leather, { run: true });
    for (const [x, y] of [[8, 80], [88, 74], [60, 72]]) for (const t of [-60, -30, 0, 30, 60]) p.paint(ellipse(x + t * 0.08, y - 5, 0.7, 7, t), INK.leaf, { tone: -0.6 });
    const wool = (x, y, s) => () => p.paint(curve([[x - 3.8 * s, y - 16.8 * s], [x, y - 15 * s], [x + 3.8 * s, y - 16.8 * s], [x + 5 * s, y - 5 * s], [x, y - 4.4 * s], [x - 5 * s, y - 5 * s]]), INK.cream, { tone: 0.9, detail: (a, b) => (noise(Math.floor(a * 1.6), Math.floor(b * 1.6), 5) - 0.5) * 1.8 }).paint(limb(x, y - 14 * s, 0.24 * s, x, y - 5 * s, 0.24 * s), INK.leather, { tone: 0, edge: false }).paint(limb(x - 3.6 * s, y - 10 * s, 0.5 * s, x + 3.6 * s, y - 10 * s, 0.5 * s), INK.leather, { tone: 0.4 });
    karl(p, 26, 92, 1.85, { cape: null, trim: null, look: 0.8, pose: 'hip', wear: wool(26, 92, 1.85) });
    const [x, y, s] = [56, 92, 1.55]; frank(p, x, y, s, INK.rome, { cape: INK.karling, hat: INK.iron, look: -0.8, left: [-5.4, -12.6], right: [5.4, -12.6] });
    for (const [t, d] of [[-50, 0], [-20, 1], [14, 0], [44, 1]]) { const a = (t * Math.PI) / 180; const [ex, ey] = [x + Math.sin(a) * 15 + 1, y - 40 - Math.cos(a) * (9 - d * 3)]; p.paint(limb(x, y - 38, 0.5, ex, ey, 0.4), INK.leaf, { tone: 0.2 }).paint(ellipse(ex, ey, 1.8, 2.8, t), INK.leaf, { tone: 0.7 }).paint(ellipse(ex, ey, 0.9, 1.4, t), INK.karling, { tone: 0.6 }); }
    for (const [a, b] of [[44, 80], [70, 86], [66, 94]]) p.paint(ellipse(a, b, 1, 2.8, a * 3), INK.leaf, { tone: 0.6 });
    const [x2, y2] = [82, 90]; frank(p, x2, y2, 1.4, INK.leather, { cape: null, look: -0.8, hat: INK.hair, beard: INK.hair, long: -0.2, trim: INK.hide, left: [-5, -9] }); p.paint(curve([[91, 58], [95, 70], [92, 84], [93.4, 70]]), INK.leather, { tone: 0.8 }).line(INK.cream, 3, 91, 58, 92, 84, 0.3);
    rain(p, 5, 90);
    return p;
  },
  // 작센 땅에 연 큰 회의와 에스파냐에서 온 손님
  paderborn() {
    const p = day(); ridge(p, INK.leaf, 40, 10, 5, -0.2); field(p, 40, INK.grass, 0); longhouse(p, 14, 52, 0.9); longhouse(p, 82, 50, 0.8); chapel(p, 46, 50, 0.62);
    waves(p, INK.water, 53, 0.4); field(p, 64, INK.grass, 0); for (const x of [22, 34, 64, 76]) { person(p, x, 63, 0.7, INK.snow, { hat: INK.sand, skin: P }); p.paint(ellipse(x, 62, 6, 1.8), INK.water, { tone: 1 }); } monk(p, 49, 64, 0.8, INK.black, { pose: 'raise' });
    p.paint(shape([[42, 80], [48, 70], [60, 70], [66, 80]], { round: 0 }), INK.leather, { tone: 0.4 }); karl(p, 50, 78, 1.3, { crown: true, look: 0.8, sit: true, left: [-5, -9], right: [4, -10] });
    saxon(p, 13, 90, 1.5, INK.saxon, { hair: G, long: 0.9, look: 0.8, pose: 'fold' }); saxon(p, 30, 94, 1.35, INK.rome, { hair: INK.leather, back: true });
    const [x, y, s] = [78, 92, 1.6]; person(p, x, y, s, INK.leaf, { hat: INK.snow, skin: INK.tan, robe: true, look: -0.8, left: [-8, -13], wear: () => p.paint(limb(x - 3.4 * s, y - 15 * s, 1 * s, x + 3.4 * s, y - 8 * s, 1 * s), INK.bronze, { tone: 0.6 }) }); bristle(p, x, y, s, INK.black, 0.4); p.paint(curve([[x - 4.2 * s, y - 15 * s], [x - 4.6 * s, y - 24 * s], [x, y - 27.4 * s], [x + 4.6 * s, y - 24 * s], [x + 4.2 * s, y - 15 * s], [x + 3.4 * s, y - 22 * s], [x, y - 23.6 * s], [x - 3.4 * s, y - 22 * s]]), INK.snow, { tone: 0.7 }).paint(limb(x - 4 * s, y - 24 * s, 0.6 * s, x + 4 * s, y - 24 * s, 0.6 * s), INK.bronze, { tone: 1 });
    p.paint(limb(63, 72, 1.6, 68, 69, 1.6), INK.cream, { tone: 1 });
    return p;
  },
  // 열리지 않는 사라고사의 문
  closedGate() {
    const p = sky(INK.dawn, (y) => 1 + y / 30); sun(p, 76, 12, 6); p.paint(curve([[8, 40], [9, 20], [14, 12], [19, 20], [20, 40]]), INK.water, { tone: 0.4 }); p.paint(flat(26, 6, 6, 36), INK.sand, { tone: 0.4 }).paint(curve([[25, 7], [29, 0], [33, 7]]), INK.water, { tone: 0.6 });
    rampart(p, 66, 28, { ink: INK.adobe, tone: 0.2, towers: [30, 66] }); gateway(p, 48, 66, 8, 24, { ink: INK.adobe, tone: 0 }); for (const y of [48, 57]) p.paint(flat(40, y, 16, 1.6), INK.iron, { tone: 0.8 }); for (const x of [43, 47, 51]) for (const y of [52, 61]) p.paint(ellipse(x + 1, y, 0.7, 0.7), INK.bronze, { tone: 1 });
    for (const x of [8, 16, 78, 88]) { p.paint(ellipse(x, 34.6, 1.8, 2), INK.tan, { tone: 0.2 }).paint(ellipse(x, 32.6, 2.4, 1.6), INK.snow, { tone: 0.6 }).paint(limb(x + 3, 38, 0.4, x + 3, 22, 0.4), INK.leather, { tone: 0.6 }); } field(p, 66, INK.sand, 0.2);
    karl(p, 26, 92, 1.7, { crown: true, look: 0.4, pose: 'hip' }); frank(p, 48, 86, 1.45, INK.iron, { cape: INK.water, brim: INK.steel, look: 0.2, right: [4.8, -20.6] });
    const [x, y, s] = [78, 92, 1.55]; person(p, x, y, s, INK.leaf, { hat: INK.snow, skin: INK.tan, robe: true, look: -0.6, pose: 'open' }); bristle(p, x, y, s, INK.black, 0.4); p.paint(curve([[x - 4.2 * s, y - 15 * s], [x - 4.6 * s, y - 24 * s], [x, y - 27.4 * s], [x + 4.6 * s, y - 24 * s], [x + 4.2 * s, y - 15 * s], [x + 3.4 * s, y - 22 * s], [x, y - 23.6 * s], [x - 3.4 * s, y - 22 * s]]), INK.snow, { tone: 0.7 }).paint(limb(x - 4 * s, y - 24 * s, 0.6 * s, x + 4 * s, y - 24 * s, 0.6 * s), INK.bronze, { tone: 1 });
    return p;
  },
  // 저녁 골짜기에 남은 뿔나팔과 부러진 칼
  roncesvalles() {
    const p = dusk(); ridge(p, INK.far, 40, 20, 4, -0.2); ridge(p, INK.rock, 58, 34, 8, -0.8);
    p.paint(curve([[-4, 96], [-4, 14], [10, 18], [20, 34], [28, 56], [34, 74], [26, 96]]), INK.rock, { tone: -0.5, detail: (x, y) => (cloud(x * 1.2, y * 0.6, 9, 7) - 0.5) * 2.6 }).paint(curve([[100, 96], [100, 10], [88, 16], [78, 32], [70, 54], [64, 74], [72, 96]]), INK.rock, { tone: -0.8, detail: (x, y) => (cloud(x * 1.2, y * 0.6, 9, 9) - 0.5) * 2.6 });
    p.paint(curve([[-4, 100], [-4, 84], [20, 76], [36, 68], [46, 60], [54, 60], [62, 68], [80, 76], [100, 84], [100, 100]]), INK.grass, { tone: -0.9, detail: (x, y) => (cloud(x * 0.7, y * 1.6, 12, 2) - 0.5) * 2 }); woods(p, [[8, 26, 0.34], [18, 38, 0.36], [84, 26, 0.36], [77, 40, 0.34]], 1);
    for (const [x, y] of [[4, 17], [15, 27], [90, 17], [80, 31]]) frank(p, x, y, 0.36, INK.leather, { cape: null, trim: null, tone: -0.6, spear: true, look: x > 50 ? -0.8 : 0.8 });
    cart(p, 58, 72, 0.6); p.paint(ellipse(50, 66, 3, 3), INK.leather, { tone: 0.6 }).paint(ellipse(55, 65, 3, 2.6), INK.sand, { tone: 0.4 }); fallen(p, 18, 78, 0.8, INK.rome, { side: -1, hat: INK.leather, skin: P }); fallen(p, 82, 88, 0.95, INK.iron, { hat: INK.steel, skin: P });
    // 바위에 기대 뿔나팔을 부는 롤랑
    p.paint(curve([[22, 94], [20, 78], [28, 68], [38, 70], [42, 82], [42, 94]]), INK.stone, { tone: 0.2 }); frank(p, 46, 90, 1.55, INK.iron, { cape: INK.water, hat: INK.sand, look: 0.8, sit: true, right: [4.6, -17], left: [-5, -9] });
    p.paint(curve([[48, 70.6], [54, 71], [61, 67], [65, 59], [70, 61], [66, 70], [57, 75.6], [48, 73]]), INK.cream, { tone: 0.8, detail: (x) => (Math.floor(x) % 6 < 1 ? -1.2 : 0.2) }).paint(ellipse(67.4, 60, 3, 1.6, 24), INK.bronze, { tone: 1 });
    sword(p, 22, 88, -1.3, 1); p.line(INK.dawn, 4, 73, 57, 79, 53, 0.6).line(INK.dawn, 4, 74, 61, 81, 60, 0.6);
    return p;
  },
  // 장터에서 지혜를 파는 두 학자
  wisdomForSale() {
    const p = day(); for (const [x, s] of [[8, 0.9], [88, 0.9]]) longhouse(p, x, 52, s); chapel(p, 48, 48, 0.55); field(p, 48, INK.sand, 0.3);
    for (const [x, y, ink] of [[14, 72, INK.rome], [84, 72, INK.karling]]) { p.paint(limb(x - 11, y, 0.8, x - 11, y - 24, 0.8), INK.leather, { tone: 0.5 }).paint(limb(x + 11, y, 0.8, x + 11, y - 24, 0.8), INK.leather, { tone: 0.5 }).paint(shape([[x - 14, y - 20], [x - 10, y - 28], [x + 10, y - 28], [x + 14, y - 20]], { round: 0 }), ink, { tone: 0.4, detail: (a) => (Math.floor(a / 3) % 2 ? 1.4 : -0.2) }); }
    frank(p, 14, 70, 0.9, INK.leather, { cape: null, pose: 'open' }); frank(p, 84, 70, 0.9, INK.leaf, { cape: null }); p.paint(flat(3, 62, 22, 3), INK.leather, { tone: 0.8 }).paint(flat(73, 62, 22, 3), INK.leather, { tone: 0.8 });
    for (let i = 0; i < 6; i += 1) p.paint(ellipse(5 + i * 3.6, 60.6, 1.7, 1.6), i % 2 ? INK.rome : INK.leaf, { tone: 0.7 }); for (let i = 0; i < 4; i += 1) p.paint(ellipse(77 + i * 4.6, 60, 1.8, 2.4), INK.terracotta, { tone: 0.6 });
    p.paint(shape([[26, 84], [70, 84], [72, 96], [24, 96]], { round: 0.1 }), INK.leather, { tone: 0.6, detail: planks });
    monk(p, 38, 86, 1.7, INK.sand, { hair: INK.ginger, beard: INK.ginger, look: -0.6, left: [-7, -19], right: [5, -12] }); p.paint(shape([[43, 62], [52, 60], [53, 68], [44, 70]], { round: 0.1 }), INK.rome, { tone: 0.6 }); monk(p, 58, 87, 1.6, INK.leather, { hair: INK.leather, look: 0.6, right: [8, -13], left: [-3, -11] }); p.paint(limb(68, 66, 1.4, 76, 64, 1.4), INK.cream, { tone: 1 });
    p.paint(flat(40, 88, 16, 6), INK.cream, { tone: 0.8 }); p.line(INK.rome, 1, 43, 91, 53, 91, 0.8);
    frank(p, 12, 95, 1.2, INK.karling, { cape: null, back: true }); frank(p, 84, 95, 1.2, INK.rome, { cape: null, back: true }); lady(p, 95, 92, 1, INK.leaf, { look: -0.8 });
    return p;
  },
  // 오른쪽과 왼쪽으로 갈라선 아이들
  twoRows() {
    const p = palace({ floor: INK.sand });
    for (const [x, y] of [[8, 74], [20, 78], [32, 74]]) frank(p, x, y, 0.95, [INK.leather, INK.sand, INK.hide][x % 3], { cape: null, trim: null, hat: x === 20 ? INK.ginger : INK.leather, look: 0.8, pose: 'fold' });
    for (const [x, y, ink] of [[66, 74, INK.rome], [78, 78, INK.byzantium], [90, 74, INK.leaf]]) frank(p, x, y, 0.95, ink, { cape: INK.bronze, look: -0.8, pose: 'down', hat: x === 78 ? INK.sand : INK.leather });
    karl(p, 52, 90, 1.85, { crown: true, look: 0.8, right: [8.6, -16], left: [-4.4, -11.4] });
    frank(p, 26, 94, 1.3, INK.hide, { cape: null, trim: null, hat: INK.leather, look: 0.8, right: [6, -13] }); paper(p, 38, 75, 9, 9); p.paint(shape([[78, 88], [88, 86], [89, 94], [79, 96]], { round: 0 }), INK.cream, { tone: 0.8 }); for (const [a, b] of [[80, 89], [83, 93]]) p.line(INK.black, 0, a, b, a + 5, b - 1.4, 0.6);
    monk(p, 88, 95, 1.1, INK.sand, { hair: INK.ginger, beard: INK.ginger, look: -0.8 });
    return p;
  },
  // 줄 맞춘 방패 벽에 홀로 뛰어드는 기병
  suntel() {
    const p = gloom(); ridge(p, INK.leaf, 40, 26, 6, -0.7); woods(p, [[74, 44, 0.5], [84, 42, 0.55], [94, 46, 0.6]], 1); field(p, 44, INK.grass, -0.5);
    for (const [y, s] of [[58, 0.72], [66, 0.88]]) for (let x = 46 + (y % 3) * 2; x < 98; x += 8.6 * s) { p.paint(limb(x - 1, y - 8, 0.5, x - 10 * s, y - 26 * s, 0.5), INK.leather, { tone: 0.5 }).paint(shape([[x - 11.4 * s, y - 29.4 * s], [x - 9 * s, y - 26 * s], [x - 10.8 * s, y - 24.6 * s]]), INK.steel, { tone: 0.8 }); saxon(p, x, y, s, INK.saxon, { look: -0.8, hair: noise(x, 1, 2) < 0.5 ? INK.sand : INK.leather }); p.paint(ellipse(x - 1, y - 10 * s, 4.6 * s, 4.8 * s), noise(x, y, 3) < 0.5 ? INK.saxon : INK.cream, { tone: 0.4 }).paint(ellipse(x - 1, y - 10 * s, 1.4 * s, 1.4 * s), INK.iron, { tone: 1 }); }
    saxon(p, 88, 92, 1.55, INK.saxon, { hair: INK.black, look: -0.8, left: [-6, -16], right: [4, -10] }); sword(p, 78, 67, -2.2, 1);
    horseman(p, 36, 78, 0.95, INK.jin, { lance: false, coat: INK.leather }); horseman(p, 26, 94, 1.45, INK.karling, { coat: INK.horse, hand: [9, -19] }); sword(p, 39, 66, -0.5, 1.1); p.paint(curve([[24, 66], [14, 62], [4, 68], [8, 76], [20, 74]]), INK.karling, { tone: 0.2 });
    for (const [x, y] of [[8, 60], [18, 56]]) horseman(p, x, y, 0.5, INK.karling); for (const [x, y] of [[50, 90], [60, 84], [4, 88]]) p.paint(ellipse(x, y, 3, 1.4), INK.sand, { tone: 0.4, edge: false });
    return p;
  },
  // 말없이 흐르는 저녁의 알러강
  verden() {
    const p = dusk(); sun(p, 48, 34, 7); ridge(p, INK.far, 44, 8, 4, -0.8); p.paint(flat(0, 44, SIZE, 8), INK.leaf, { tone: -1.4 }); woods(p, [[8, 48, 0.55], [22, 46, 0.45], [76, 46, 0.45], [90, 48, 0.55]], 1);
    waves(p, INK.water, 50, -0.6); for (let i = 0; i < 16; i += 1) p.paint(ellipse(48 + (noise(i, 1, 4) - 0.5) * (8 + i), 51 + i * 1.3, 2.4 + noise(i, 2, 4) * 3, 0.4), INK.dawn, { tone: 1.6, edge: false }); field(p, 72, INK.grass, -1.2);
    // 임자를 잃은 방패와 칼, 창
    for (const [x, y, ink] of [[8, 84, INK.saxon], [20, 90, INK.cream], [80, 90, INK.saxon], [90, 82, INK.rome], [70, 80, INK.cream]]) p.paint(ellipse(x, y, 5.4, 2.4), ink, { tone: -0.8 }).paint(ellipse(x, y - 0.4, 1.5, 0.9), INK.iron, { tone: 0.2 }); for (const [x, y, t] of [[28, 84, 0.2], [66, 90, 2.9], [84, 95, 0.1]]) sword(p, x, y, t, 0.7); for (const [x, y] of [[4, 94], [94, 92]]) p.paint(limb(x, y, 0.5, x + (x > 50 ? -14 : 14), y - 5, 0.5), INK.leather, { tone: -0.4 });
    karl(p, 42, 90, 1.7, { back: true, crown: false, tone: -0.4 }); monk(p, 62, 88, 1.45, INK.black, { hair: G, look: -0.8, pose: 'fold', tone: -0.2 });
    p.paint(ellipse(33, 91, 4, 1.8), INK.bronze, { tone: 0.2 }).paint(ellipse(33, 90.6, 2.4, 0.9), INK.grass, { tone: -1.4, edge: false });
    return p;
  },
  // 봄빛 드는 방, 떠날 채비를 한 왕의 손을 잡은 왕비
  hildegardSpring() {
    const p = palace({ floor: INK.sand }); for (const [x, y, s] of [[20, 34, 0.5], [48, 32, 0.5], [76, 34, 0.5]]) { p.paint(limb(x, 62, 0.8, x, y + 6, 0.6), INK.leather, { tone: 0.2 }); for (let i = 0; i < 14; i += 1) p.paint(ellipse(x + (noise(i, x, 3) - 0.5) * 14, y + 8 + (noise(i, x, 4) - 0.5) * 16, 2 * s * 2, 1.7 * s * 2), INK.persia, { tone: 1.6 + noise(i, x, 5), edge: false }); }
    bed(p, 2, 74, 42, INK.karling);
    lady(p, 40, 92, 1.75, INK.karling, { crown: true, look: 0.8, reach: [7.4, -11] }); karl(p, 64, 92, 1.8, { look: -0.8, left: [-6.6, -10.6], cape: INK.karling, crown: true });
    for (const [x, y, s, ink, hat] of [[85, 90, 1, INK.leaf, INK.sand], [76, 80, 0.8, INK.rome, INK.leather]]) boy(p, x, y, s, { hat, look: -0.8 }); p.paint(flat(82, 60, 12, 3), INK.leather, { tone: 0.8 });
    lady(p, 13, 92, 0.95, INK.persia, { veil: null, look: 0.8 }); p.paint(ellipse(28, 70, 4, 2.4, -10), INK.snow, { tone: 0.8 }).paint(ellipse(25.4, 69, 1.8, 1.8), P, { tone: 0.8 });
    return p;
  },
  // 물통 앞에 선 비두킨트와 흰 옷을 든 왕
  widukindBaptism() {
    const p = palace({ back: INK.stone, floor: INK.stone }); cross(p, 48, 48, 2.6); for (const x of [34, 62]) candle(p, x, 52);
    p.paint(curve([[33, 74], [36, 88], [40, 94], [56, 94], [60, 88], [63, 74]]), INK.stone, { tone: 0.8, detail: (x) => (Math.floor(x) % 5 === 0 ? -0.7 : 0.1) }).paint(ellipse(48, 74, 15.6, 5), INK.stone, { tone: 1.2 }).paint(ellipse(48, 74, 12.6, 3.4), INK.water, { tone: 1.2, detail: (x, y) => (Math.floor(Math.hypot((x - 48) / 3.6, y - 74) * 2) % 2 ? 0.8 : 0) });
    monk(p, 50, 72, 1.25, INK.snow, { hair: G, look: -0.6, left: [-6, -12] });
    saxon(p, 22, 92, 1.8, INK.saxon, { hair: INK.black, long: 0.3, pelt: INK.black, look: 0.8, pose: 'down' }); sword(p, 30, 94, 0.1, 0.8); saxon(p, 7, 86, 1.3, INK.sea, { hair: INK.sand, look: 0.8, pose: 'fold' });
    karl(p, 77, 92, 1.8, { crown: true, look: -0.8, left: [-6.6, -13.4], right: [-1, -12.6] }); p.paint(curve([[60, 68], [66, 65], [76, 66], [79, 70], [78, 86], [72, 89], [64, 87], [60, 80]]), INK.snow, { tone: 0.9, detail: (x, y) => (Math.floor(x * 1.1 + y * 0.2) % 5 === 0 ? -1 : 0.2) }).paint(ellipse(65, 68, 2, 1.9), P, { tone: 0.5 });
    return p;
  },
  // 세 군대에 에워싸인 강가에서 무릎 꿇은 공작
  lechCamp() {
    const p = day(); snowPeaks(p, 38, 6); field(p, 38, INK.grass, 0.1); for (const [x, y] of [[6, 48], [18, 45], [82, 45], [92, 48]]) pavilion(p, x, y, 0.5, INK.karling); farmy(p, 28, 72, 46, 0.4, 2); standard(p, 48, 46, 18);
    waves(p, INK.water, 50, 0.4); field(p, 62, INK.grass, -0.1); for (const x of [4, 13]) soldier(p, x, 74, 0.95); for (const x of [84, 93]) soldier(p, x, 74, 0.95); standard(p, 22, 74, 32); standard(p, 72, 74, 32);
    karl(p, 33, 90, 1.75, { crown: true, look: 0.8, pose: 'point' }); kneeler(p, 68, 91, 1.75, INK.water, { side: -1, hat: INK.leather, skin: P }); p.paint(limb(56, 80, 1.1, 50, 60, 0.8), INK.bronze, { tone: 1 }).paint(ellipse(49.6, 59, 2, 2), P, { tone: 0.8 }).paint(ellipse(49.4, 57.4, 2.2, 1.3), INK.bronze, { tone: 1.3 });
    fallenHat(p, 80, 92);
    return p;
  },
  // 나무 고리 성채에서 나오는 보물 수레
  nineRings() {
    const p = day(); ridge(p, INK.leaf, 34, 8, 9, 0.2); field(p, 30, INK.grass, 0.1);
    for (const [ry, rx, t] of [[17, 50, 0], [12.4, 38, 0.1], [8.4, 26, 0.2], [4.6, 14, 0.3]]) { for (let i = 0; i < rx * 1.7; i += 1) { const a = (i / (rx * 1.7)) * TAU; const [x, y] = [48 + Math.cos(a) * rx, 38 + Math.sin(a) * ry]; if (Math.sin(a) > 0.86 && Math.abs(Math.cos(a)) < 0.16) continue; p.paint(shape([[x - 1.1, y], [x - 1.1, y - 6], [x, y - 7.6], [x + 1.1, y - 6], [x + 1.1, y]], { round: 0 }), INK.leather, { tone: t + 0.4 + Math.sin(a) * 0.4 }); } }
    for (const [x, y, s] of [[48, 38, 0.5], [24, 43, 0.34], [72, 43, 0.34], [35, 47, 0.32], [62, 47, 0.32]]) longhouse(p, x, y, s, 0.1); field(p, 60, INK.grass, -0.1); p.paint(curve([[45, 42], [47, 39], [50, 39], [51, 42], [52, 54], [60, 66], [96, 82], [96, 94], [30, 80], [40, 66]]), INK.sand, { tone: 0.2 });
    ox(p, 78, 84, 0.95, INK.leather); ox(p, 88, 88, 0.95, INK.cream); cart(p, 52, 86, 1.2); for (let i = 0; i < 46; i += 1) { const [x, k] = [37 + noise(i, 1, 6) * 30, noise(i, 2, 6)]; const top = 74 - (1 - Math.abs(x - 52) / 16) * 13 * k; p.paint(ellipse(x, top, 2.4, 1.7), i % 5 === 0 ? INK.silver : INK.bronze, { tone: 1 + k * 0.5 }); } goblet(p, 46, 65, 1.3); crownOn(p, 58, 66, 0.6); cross(p, 52, 63, 0.8);
    frank(p, 18, 92, 1.6, INK.karling, { cape: INK.snow, look: 0.8, pose: 'point', hat: INK.leather }); soldier(p, 92, 72, 0.8, { look: -0.8 });
    return p;
  },
  // 수도원 뜰에서 쐐기풀을 뽑는 아들
  nettleGarden() {
    const p = day(); p.paint(flat(0, 18, SIZE, 34), INK.stone, { tone: 0.1, detail: slabs }).paint(shape([[-4, 20], [4, 8], [92, 8], [100, 20]], { round: 0 }), INK.terracotta, { tone: 0.3, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.8 : 0.1) }); for (const x of [10, 29, 48, 67, 86]) p.paint(curve([[x - 6.6, 52], [x - 6.6, 34], [x, 25], [x + 6.6, 34], [x + 6.6, 52]]), INK.black, { tone: 1 }); for (const x of [0.5, 19.5, 38.5, 57.5, 76.5, 95.5]) column(p, x, 34, 16, 0.5);
    field(p, 52, INK.leaf, -0.2); for (const y of [66, 78, 91]) { p.paint(flat(0, y - 2, SIZE, 5), INK.leather, { tone: -0.2, detail: (x, b) => (cloud(x, b, 4, 3) - 0.5) * 2 }); for (let x = 4; x < 96; x += 9) if (x < 24 || x > 66 || y < 70) for (const t of [-40, 0, 40]) p.paint(ellipse(x + t * 0.05, y - 4, 1.1, 3.4, t), y === 78 ? INK.leaf : INK.grass, { tone: 0.9 }); }
    // 등이 굽은 채 풀을 뽑는 피핀
    const [x, y, s] = [44, 90, 1.7]; p.paint(ellipse(x - 4, y - 21, 6.6, 6), INK.leather, { tone: 0.2 }); kneeler(p, x, y, s, INK.leather, { side: 1, hat: INK.sand, skin: P }); for (const t of [-34, -8, 20]) p.paint(ellipse(x + 11 + t * 0.06, y - 17, 1.2, 5, t), INK.leaf, { tone: 0.8 }); p.paint(limb(x + 10, y - 13, 0.4, x + 9, y - 6, 0.3), INK.cream, { tone: 0.6 });
    p.paint(curve([[22, 92], [20, 84], [34, 84], [32, 92]]), INK.sand, { tone: 0.3, detail: straw }); tuft(p, [[23, 85, 1.4], [27, 84, 1.6], [31, 85, 1.4]]);
    frank(p, 78, 90, 1.65, INK.rome, { cape: INK.karling, look: -0.8, pose: 'hip', hat: INK.leather }); monk(p, 14, 62, 0.8, INK.black);
    return p;
  },
  // 비에 도로 무너지는 큰 도랑
  greatDitch() {
    const p = gloom(); ridge(p, INK.leaf, 34, 10, 5, -0.4); field(p, 32, INK.grass, -0.4);
    p.paint(curve([[44, 32], [52, 32], [66, 52], [84, 78], [92, 100], [4, 100], [12, 78], [30, 52]]), INK.leather, { tone: -0.2, detail: (x, y) => (cloud(x * 0.6, y * 2, 10, 5) - 0.5) * 2.4 }).paint(curve([[46.6, 34], [49.4, 34], [58, 56], [70, 82], [74, 100], [22, 100], [26, 82], [38, 56]]), INK.leather, { tone: -1.2 }).paint(curve([[47, 44], [49, 44], [55, 64], [62, 84], [64, 100], [32, 100], [34, 84], [41, 64]]), INK.water, { tone: -0.4, detail: (x, y) => (Math.floor(y + Math.sin(x)) % 5 === 0 ? 0.9 : 0) });
    for (const [x, y, s, back] of [[34, 56, 0.55, 0], [62, 58, 0.6, 1], [30, 70, 0.8, 1], [69, 74, 0.85, 0]]) { frank(p, x, y, s, [INK.sand, INK.cream, INK.leaf][x % 3], { cape: null, trim: null, look: x < 48 ? 0.8 : -0.8, left: [-3, -11], right: [6, -8], hat: INK.leather }); p.paint(limb(x - 2 * s, y - 13 * s, 0.5 * s, x + 9 * s, y - 2 * s, 0.5 * s), INK.leather, { tone: 0.8 }).paint(shape([[x + 8 * s, y - 4 * s], [x + 12 * s, y - 1 * s], [x + 9.6 * s, y + 1.4 * s], [x + 6.6 * s, y - 1.4 * s]]), INK.iron, { tone: 0.8 }); }
    p.paint(curve([[74, 58], [80, 62], [78, 74], [70, 86], [64, 88], [68, 74]]), INK.leather, { tone: 0.4 }); for (const [x, y] of [[68, 84], [72, 78], [64, 90]]) p.paint(ellipse(x, y, 2.6, 1.8), INK.leather, { tone: 0.6 });
    karl(p, 16, 92, 1.7, { crown: true, look: 0.8, pose: 'point' }); frank(p, 84, 92, 1.55, INK.wei, { cape: null, hat: INK.ginger, beard: INK.ginger, look: -0.8, pose: 'open' }); for (const [x, y] of [[84, 72], [80, 82], [88, 80]]) p.paint(ellipse(x, y, 1.6, 1.1), INK.leather, { tone: 0, edge: false }); rain(p, 8, 110);
    return p;
  },
  // 밤늦게 서판에 글씨를 연습하는 왕
  pillowTablet() {
    const p = palace({ night: true, back: INK.sand, floor: INK.leather }); for (const [x, y] of [[18, 26], [22, 34], [46, 24], [52, 30], [74, 28], [79, 37], [16, 42], [49, 42]]) p.paint(ellipse(x, y, 0.6, 0.6), INK.cream, { tone: 2, edge: false });
    p.paint(flat(4, 68, 60, 16, -0.2), INK.leather, { tone: 0.4 }).paint(flat(2, 44, 5, 48), INK.leather, { tone: 0.7 }).paint(flat(62, 60, 5, 32), INK.leather, { tone: 0.7 }).paint(ellipse(15, 63, 10, 7), INK.snow, { tone: 0.6 }); p.paint(shape([[8, 66], [20, 67], [19, 72], [7, 71]], { round: 0.1 }), INK.leather, { tone: 0.8 });
    karl(p, 32, 78, 1.65, { cape: null, trim: null, look: 0.4, left: [-3, -8], right: [4, -9] }); p.paint(curve([[18, 71], [24, 63], [36, 62], [54, 64], [63, 70], [63, 82], [18, 82]]), INK.karling, { tone: 0.2, detail: (x, y) => (Math.floor(x - y * 0.4 + 60) % 8 === 0 ? -0.9 : 0.1) });
    p.paint(shape([[25, 58], [45, 56], [46, 69], [26, 71]], { round: 0.1 }), INK.leather, { tone: 0.8 }).paint(shape([[27, 60], [43.4, 58], [44.2, 67.4], [28, 69.4]], { round: 0.1 }), INK.black, { tone: 0.8 }); const g = [[31, 63], [33, 62], [34.6, 63.4], [33.6, 65], [31.4, 64.6]]; g.forEach((one, i) => p.line(INK.cream, 4, ...one, ...g[(i + 1) % 5], 0.7)); p.line(INK.cream, 4, 34.6, 63, 35, 67, 0.7).line(INK.cream, 4, 35, 67, 32, 67.6, 0.7).line(INK.cream, 3, 38, 62, 41, 65, 0.7).line(INK.cream, 3, 41, 61.6, 38, 66, 0.7); p.paint(limb(40, 60, 0.5, 46, 50, 0.6), INK.bronze, { tone: 1 }).paint(ellipse(40.4, 61, 2, 1.9), P, { tone: 0.6 });
    monk(p, 78, 92, 1.75, INK.sea, { hair: G, beard: G, look: -0.8, left: [-6, -13], pose: 'hip' }); p.paint(shape([[84, 68], [94, 66], [95, 78], [85, 80]], { round: 0.1 }), INK.rome, { tone: 0.5 }); candle(p, 64.6, 60);
    return p;
  },
  // 벗들과 함께 헤엄치는 따뜻한 샘
  hotSprings() {
    const p = palace({ floor: INK.stone }); minster(p, 48, 60, 0.72, 0.1);
    p.paint(shape([[6, 66], [90, 66], [104, 100], [-8, 100]], { round: 0 }), INK.stone, { tone: 0.8 }).paint(shape([[11, 69], [85, 69], [97, 100], [-1, 100]], { round: 0 }), INK.water, { tone: 0.6, detail: (x, y) => (cloud(x * 0.5, y * 2.4, 7, 5) - 0.5) * 2.6 });
    const bather = (x, y, s, hat, more = {}) => { person(p, x, y, s, P, { hat, skin: P, robe: false, legs: P, wear: () => p.paint(curve([[x - 2.6 * s, y - 17 * s], [x, y - 17.8 * s], [x + 2.6 * s, y - 17 * s], [x + 3.4 * s, y - 13 * s], [x - 3.4 * s, y - 13 * s]]), P, { tone: 0.3, edge: false }), ...more }); if (more.tache) for (const side of [-1, 1]) p.paint(limb(x + 0.2 * s, y - 18.6 * s, 0.34 * s, x + side * 1.9 * s, y - 17.4 * s, 0.24 * s), hat, { tone: 0.6, edge: false }); p.paint(curve([[x - 8 * s, y - 13.4 * s], [x, y - 14.6 * s], [x + 8 * s, y - 13.4 * s], [x + 9 * s, y - 8 * s], [x + 8 * s, y + 1.4 * s], [x - 8 * s, y + 1.4 * s], [x - 9 * s, y - 8 * s]]), INK.water, { tone: 0.8, edge: false, contrast: 0, detail: (a, b) => (cloud(a * 0.5, b * 2.4, 7, 5) - 0.5) * 2.6 }).paint(ellipse(x, y - 13.6 * s, 7.4 * s, 1 * s), INK.snow, { tone: 0.8, edge: false }); };
    for (const [x, y, s, hat] of [[22, 88, 0.8, INK.leather], [36, 86, 0.75, INK.ginger], [66, 87, 0.8, INK.black], [80, 89, 0.85, INK.sand]]) bather(x, y, s, hat); bather(50, 106, 1.8, INK.sand, { tache: true, pose: 'open' }); bather(20, 108, 1.2, INK.leather, { look: 0.8 }); bather(80, 108, 1.5, INK.iron, { look: -0.8 });
    for (const [x, y, s] of [[14, 60, 1], [34, 56, 0.8], [70, 58, 1], [88, 62, 0.9]]) for (let i = 0; i < 3; i += 1) p.paint(curve([[x, y - i * 7], [x + 2 * s, y - 2 - i * 7], [x + 0.6 * s, y - 5 - i * 7], [x + 1 * s, y - 5 - i * 7], [x + 3 * s, y - 2 - i * 7], [x + 1.2 * s, y - i * 7]]), INK.snow, { tone: 0.6, edge: false });
    return p;
  },
  // 밤에 줄을 타고 로마 성벽을 내려오는 교황
  leoFlight() {
    const p = starry(); p.paint(ellipse(78, 14, 7, 7), INK.cream, { tone: 1.8, detail: (a, b) => (cloud(a, b, 3, 7) - 0.5) * 1.4 }); ridge(p, INK.far, 66, 16, 4, -1.6); field(p, 66, INK.grass, -1.4);
    p.paint(flat(0, 14, 50, 70), INK.terracotta, { tone: -0.7, detail: (a, b) => (Math.floor(b * 1.4) % 4 === 0 || (Math.floor(a) + (Math.floor(b * 0.35) % 2) * 3) % 6 === 0 ? -0.7 : 0.1) }); for (let x = 0; x < 50; x += 9) p.paint(flat(x, 8, 5.6, 7), INK.terracotta, { tone: -0.3 }); p.paint(curve([[8, 40], [8, 30], [13, 26], [18, 30], [18, 40]]), INK.dawn, { tone: 0.8 }).paint(limb(13, 27, 0.5, 13, 40, 0.5), INK.leather); flame(p, 26, 9, 0.3);
    monk(p, 38, 13.6, 0.55, INK.black, { left: [2, -9], right: [6, -9] }); p.paint(limb(43, 8, 0.6, 44, 62, 0.6), INK.sand, { tone: 0.9 }); const [x, y, s] = [47, 66, 1.3]; pope(p, x, y, s, INK.rome, { look: 0.8, left: [-3, -26], right: [-1.6, -22], tone: 0 }); p.paint(limb(x - 3, y - 21.6 * s, 0.6, x + 3, y - 22.6 * s, 0.6), INK.snow, { tone: 1, edge: false });
    standing(p, 78, 86, 1.25, INK.leather, { saddle: INK.karling, tone: 0.1 }); frank(p, 62, 92, 1.5, INK.leaf, { cape: INK.leather, look: -0.8, left: [-5.6, -19], right: [5, -10], tone: 0, hat: INK.sand });
    return p;
  },
  // 베드로의 무덤 앞에서 관을 쓰는 왕
  christmasCrown() {
    const p = basilica(); for (const x of [30, 66]) { candle(p, x, 62); candle(p, x + (x < 48 ? 5 : -5), 60); } p.paint(flat(38, 50, 20, 13), INK.snow, { tone: 0.6 }).paint(flat(38, 50, 20, 3), INK.bronze, { tone: 0.9 }); cross(p, 48, 50, 1);
    for (const [x, y, s] of [[8, 76, 0.95], [18, 74, 0.9], [78, 74, 0.9], [88, 76, 0.95]]) monk(p, x, y, s, x < 48 ? INK.snow : INK.byzantium, { pose: 'raise', look: x < 48 ? 0.8 : -0.8 });
    const [x, y, s] = [36, 92, 1.8]; kneeler(p, x, y, s, INK.karling, { side: 1, hat: G, skin: P });
    pope(p, 66, 90, 1.8, INK.rome, { look: -0.8, left: [-13, -23], right: [-9, -21] }); crownOn(p, 40, 52, 0.95); for (let i = 0; i < 9; i += 1) { const a = -Math.PI + (i / 8) * Math.PI; p.line(INK.dawn, 4, 40 + Math.cos(a) * 11, 46 + Math.sin(a) * 9, 40 + Math.cos(a) * 14, 46 + Math.sin(a) * 12, 0.6); }
    frank(p, 10, 95, 1.3, INK.leaf, { back: true, cape: INK.leaf }); frank(p, 90, 96, 1.3, INK.jin, { back: true, cape: INK.rome });
    return p;
  },
  // 아헨에 닿은 코끼리와 이삭
  elephantRoad() {
    const p = day(); ridge(p, INK.leaf, 42, 10, 4, 0); minster(p, 20, 50, 0.85, 0.1); longhouse(p, 82, 50, 0.7); field(p, 48, INK.sand, 0.3); crowd(p, 62, 0.72, 2, 30); crowd(p, 61, 0.66, 70, 96);
    elephant(p, 52, 80, 1.6, { cloth: INK.rome });
    const [x, y, s] = [26, 93, 1.65]; person(p, x, y, s, INK.sand, { hat: INK.hair, skin: INK.tan, robe: true, look: 0.8, pose: 'raise', wear: () => p.paint(limb(x - 3.4 * s, y - 15.6 * s, 0.8 * s, x + 3 * s, y - 10 * s, 0.8 * s), INK.water, { tone: 0.6 }) }); bristle(p, x, y, s, INK.hair, 0.6); p.paint(curve([[x - 3.7 * s, y - 22.6 * s], [x - 3.2 * s, y - 26.4 * s], [x, y - 27.6 * s], [x + 3.2 * s, y - 26.4 * s], [x + 3.7 * s, y - 22.6 * s], [x, y - 23.6 * s]]), INK.water, { tone: 0.6 }); p.paint(limb(36, 58, 0.6, 38, 92, 0.6), INK.leather, { tone: 0.6 });
    karl(p, 80, 94, 1.6, { age: 2, crown: true, look: -0.4, left: [-5.4, -17], pose: 'down' });
    return p;
  },
  // 열두 기사가 나오는 놋쇠 물시계
  waterClock() {
    const p = palace({ floor: INK.rome }); p.paint(shape([[24, 78], [72, 78], [74, 84], [22, 84]], { round: 0 }), INK.leather, { tone: 0.6 }).paint(flat(26, 84, 5, 11), INK.leather, { tone: 0 }).paint(flat(65, 84, 5, 11), INK.leather, { tone: 0 });
    p.paint(flat(27, 30, 42, 48), INK.bronze, { tone: 0.5, detail: (x, y) => (Math.floor(x) % 14 === 13 || Math.floor(y) % 12 === 6 ? -0.8 : 0.1) }).paint(shape([[24, 31], [32, 21], [64, 21], [72, 31]], { round: 0 }), INK.bronze, { tone: 0.9 }).paint(curve([[38, 22], [40, 14], [48, 10], [56, 14], [58, 22]]), INK.water, { tone: 0.6 }).paint(limb(48, 10, 0.7, 48, 5, 0.6), INK.bronze, { tone: 1.2 });
    for (let i = 0; i < 12; i += 1) { const [x, y] = [32.5 + (i % 6) * 6.2, i < 6 ? 44 : 58]; p.paint(curve([[x - 2.3, y], [x - 2.3, y - 6.4], [x, y - 8.8], [x + 2.3, y - 6.4], [x + 2.3, y]]), INK.black, { tone: 0.6 }); p.paint(ellipse(x, y - 6, 1.1, 1.2), INK.steel, { tone: 1 }).paint(limb(x, y - 4, 1.2, x, y - 1, 1.4), i % 2 ? INK.rome : INK.karling, { tone: 0.8 }).paint(limb(x + 1.7, y, 0.24, x + 1.7, y - 8, 0.24), INK.silver, { tone: 1.2, edge: false }); }
    p.paint(ellipse(48, 72, 13, 3.6), INK.bronze, { tone: 1.1 }).paint(ellipse(48, 72, 10, 2.4), INK.bronze, { tone: 0 }); for (const [x, y] of [[42, 71.6], [47, 72.6], [53, 71.4]]) p.paint(ellipse(x, y, 1.4, 1.3), INK.silver, { tone: 1.3 }); p.paint(ellipse(48, 64, 1.4, 1.4), INK.silver, { tone: 1.4 }).line(INK.snow, 4, 46, 60, 46, 63, 0.5).line(INK.snow, 4, 50, 60, 50, 63, 0.5);
    frank(p, 16, 92, 1.35, INK.leaf, { cape: null, look: 0.8, pose: 'point' }); karl(p, 82, 93, 1.7, { age: 2, crown: true, look: -0.8, pose: 'hip' }); frank(p, 7, 74, 0.9, INK.sand, { cape: null, look: 0.8, pose: 'raise' });
    return p;
  },
  // 짐을 지고 줄지어 끌려가는 사람들
  tenThousand() {
    const p = gloom(); p.paint(flat(0, 34, SIZE, 12), INK.leaf, { tone: -0.9 }); waves(p, INK.water, 38, -0.3); field(p, 48, INK.grass, -0.6); longhouse(p, 14, 40, 0.5, -0.4); for (const [x, y] of [[8, 32], [22, 31]]) p.paint(curve([[x, y], [x + 3, y - 8], [x + 1, y - 16], [x + 6, y - 24], [x + 9, y - 16], [x + 7, y - 6]]), INK.iron, { tone: -0.8, edge: false });
    p.paint(curve([[-4, 96], [-4, 72], [30, 62], [60, 54], [96, 48], [100, 52], [66, 64], [100, 80], [100, 100]]), INK.leather, { tone: -0.1, detail: (x, y) => (cloud(x * 0.6, y * 2, 10, 5) - 0.5) * 2 });
    for (let i = 0; i < 13; i += 1) { const x = 93 - i * 4.6; saxon(p, x, 53 + i * 1.3, 0.34 + i * 0.022, [INK.saxon, INK.sand, INK.leather, INK.stone][i % 4], { pelt: null, beard: null, back: i % 3 === 0, hair: i % 2 ? INK.sand : INK.leather, look: 0.8 }); }
    ox(p, 62, 74, 0.6, INK.leather); cart(p, 42, 76, 0.62); for (const [x, y, ink] of [[36, 68, INK.sand], [42, 66, INK.rome], [47, 68, INK.leaf]]) p.paint(ellipse(x, y, 4, 3), ink, { tone: 0 });
    saxon(p, 62, 94, 1.6, INK.stone, { hair: INK.leather, look: 0.8, pelt: null, left: [-5.6, -18], beard: INK.leather }); p.paint(ellipse(51, 60, 5.4, 6.4), INK.rome, { tone: 0.1, detail: (x, y) => (Math.floor(x + y * 0.4) % 5 === 0 ? -0.9 : 0.1) }).paint(ellipse(51, 53.6, 2, 1.8), INK.rome, { tone: 0.6 }); lady(p, 82, 94, 1.45, INK.leaf, { veil: INK.stone, look: -0.6 }); boy(p, 72, 95, 0.95, { hat: INK.sand, look: -0.8 });
    saxon(p, 14, 94, 1.6, INK.saxon, { hair: G, long: 0.8, look: 0.8, pose: 'fold' }); soldier(p, 33, 92, 1.15, { look: 0.8 });
    return p;
  },
  // 창가에서 북쪽 사람들의 배를 보며 우는 황제
  harborTears() {
    const p = dusk(); sun(p, 58, 30, 6); waves(p, INK.sea, 40, -0.1); for (let i = 0; i < 12; i += 1) p.paint(ellipse(58 + (noise(i, 1, 4) - 0.5) * 12, 42 + i * 1.8, 3, 0.4), INK.dawn, { tone: 1.6, edge: false });
    for (const [x, y, s] of [[44, 50, 0.8], [66, 46, 0.55], [80, 50, 0.7]]) { p.paint(limb(x, y - 3 * s, 0.6 * s, x, y - 20 * s, 0.5 * s), INK.leather).paint(shape([[x - 8 * s, y - 18 * s], [x + 8 * s, y - 18 * s], [x + 9.6 * s, y - 7 * s], [x - 6.4 * s, y - 7 * s]], { round: 0.2 }), INK.rome, { tone: 0.2, detail: (a) => (Math.floor((a - x) / (2.4 * s) + 40) % 2 ? 2 : 0) }).paint(curve([[x - 14 * s, y - 11 * s], [x - 11.6 * s, y - 3 * s], [x + 11.6 * s, y - 3 * s], [x + 14 * s, y - 12 * s], [x + 15.6 * s, y - 11 * s], [x + 13 * s, y + 1 * s], [x + 8 * s, y + 2.6 * s], [x - 8 * s, y + 2.6 * s], [x - 13 * s, y + 1 * s]]), INK.leather, { tone: 0.2 }); for (let k = -8; k <= 8; k += 4) p.paint(ellipse(x + k * s, y - 2.4 * s, 1.7 * s, 1.7 * s), k % 8 ? INK.yellow : INK.black, { tone: 0.6 }); }
    // 창틀과 저녁상
    p.paint(flat(0, 0, 16, SIZE), INK.cream, { tone: -0.5, detail: slabs }).paint(flat(90, 0, 6, SIZE), INK.cream, { tone: -0.7, detail: slabs }).paint({ box: [0, 0, 96, 24], at: (x, y) => (x >= 14 && x <= 92 && ((x - 53) / 38) ** 2 + ((y - 24) / 20) ** 2 > 1 && y < 24 ? [0, 0, 1] : null) }, INK.cream, { tone: -0.4, detail: slabs }); p.paint(flat(14, 60, 78, 5, -0.3), INK.cream, { tone: 0.4 }).paint(flat(0, 65, SIZE, 31), INK.cream, { tone: -0.7, detail: slabs });
    table(p, 78, 82, 17); p.paint(ellipse(74, 81, 6, 2), INK.silver, { tone: 1 }).paint(ellipse(74, 79, 4, 2.4), INK.terracotta, { tone: 0.6 }); goblet(p, 86, 82, 1.1);
    karl(p, 36, 94, 1.9, { age: 2, crown: true, look: 0.8, left: [-3.4, -9.6], right: [5.4, -8] }); tears(p, 36, 94, 1.9); frank(p, 62, 93, 1.5, INK.water, { cape: INK.karling, hat: INK.sand, tache: INK.sand, look: -0.8, left: [-6.4, -13] });
    return p;
  },
  // 별똥이 지나간 새벽, 고꾸라진 말과 멀리 날아간 창
  fallenHorse() {
    const p = starry(); p.paint(flat(0, 40, SIZE, 14), INK.dawn, { tone: -0.6, edge: false, detail: (x, y) => (y - 40) / 12 + (cloud(x, y, 8, 3) - 0.5) }); p.paint(curve([[14, 20], [28, 15], [58, 8], [84, 6], [88, 8], [84, 10], [58, 12.6]]), INK.dawn, { tone: 1.6, edge: false }).paint(ellipse(15, 19.4, 3.4, 2.8), INK.cream, { tone: 2.4 }); ridge(p, INK.leaf, 56, 8, 6, -1.2); field(p, 54, INK.grass, -0.9);
    for (const [x, y] of [[84, 60], [93, 64]]) pavilion(p, x, y, 0.6, INK.karling, -0.3); elephant(p, 70, 62, 0.5, { cloth: INK.rome, tone: -0.6 });
    // 고꾸라진 말
    const at = (dx, dy) => [32 + dx * 1.5, 82 + dy * 1.5]; for (const [a, b, c, d] of [[-6, 0, -14, 3], [-4, 1, -11, 6], [8, 1, 16, 4], [6, 2, 13, 7]]) p.paint(limb(...at(a, b), 2.8, ...at((a + c) / 2, (b + d) / 2 - 1.4), 1.8), INK.horse, { tone: -0.2 }).paint(limb(...at((a + c) / 2, (b + d) / 2 - 1.4), 1.7, ...at(c, d), 1.2), INK.horse, { tone: 0 }).paint(ellipse(...at(c, d), 2, 1.4), INK.black, { tone: 0.3 }); p.paint(curve([at(-9, 0), at(-15, -4), at(-18, 1), at(-16, 3), at(-10, 2.6)]), INK.black, { tone: 0.6 }).paint(ellipse(...at(0, -1), 16, 8), INK.horse, { tone: 0.2 }).paint(limb(...at(8, -2), 5, ...at(16, -4), 3.4), INK.horse, { tone: 0.3 }).paint(curve([at(14, -7), at(18, -6), at(23, -1), at(22, 1.4), at(18, 0), at(14, -2)]), INK.horse, { tone: 0.5 }).paint(ellipse(...at(18, -3.6), 0.8, 0.9), INK.black, { tone: -1, edge: false }).paint(shape([at(14.6, -6), at(14.4, -9.4), at(16.6, -6.6)]), INK.horse, { tone: 0.6 }).paint(curve([at(-4, -6), at(3, -6), at(4, 0), at(-4, 1)]), INK.karling, { tone: 0.3 });
    const [x, y, s] = [70, 92, 1.6]; karl(p, x, y - 6, s, { age: 2, crown: false, look: 0.6, sit: true, left: [-6, -7], right: [4, -9] }); crownOn(p, 88, 90, 0.7);
    p.paint(limb(6, 94, 0.7, 44, 66, 0.6), INK.leather, { tone: 0.8 }).paint(shape([[44, 66], [49.6, 61.6], [46.4, 67.6]], { round: 0.2 }), INK.steel, { tone: 1 }); frank(p, 90, 82, 1.1, INK.wei, { cape: null, hat: INK.ginger, beard: INK.ginger, look: -0.8, left: [-7, -12] });
    return p;
  },
  // 눈 오는 아헨에서 아들에게 넘어가는 황제의 관
  lastWinter() {
    const p = palace({ floor: INK.stone }); for (const x of [20, 48, 76]) p.paint(ellipse(x, 62, 9, 6), INK.snow, { tone: 0.8, edge: false }); for (let i = 0; i < 40; i += 1) { const [x, y] = [[20, 48, 76][i % 3] + (noise(i, 1, 4) - 0.5) * 14, 20 + noise(i, 2, 4) * 40]; p.paint(ellipse(x, y, 0.6, 0.6), INK.snow, { tone: 2, edge: false }); }
    p.paint(flat(0, 64, SIZE, 32), INK.stone, { tone: -0.4, detail: (x, y) => ((x + Math.floor(y / 7) * 5) % 14 < 1 || y % 7 < 1 ? -0.9 : 0) }); for (const [i, y] of [82, 87, 92].entries()) p.paint(flat(22 - i * 4, y, 52 + i * 8, 5, -0.3), INK.cream, { tone: 0.4 - i * 0.2 });
    // 대리석 판을 이어 만든 아헨의 옥좌
    p.paint(flat(37, 42, 22, 40), INK.cream, { tone: 0.8, detail: (x, y) => (cloud(x * 2, y * 2, 6, 7) - 0.5) }).paint(curve([[37, 44], [40, 37], [48, 34], [56, 37], [59, 44]]), INK.cream, { tone: 0.9 }).paint(flat(33, 60, 5, 22), INK.cream, { tone: 0.5 }).paint(flat(58, 60, 5, 22), INK.cream, { tone: 0.4 }); for (const y of [50, 72]) for (const x of [39, 57]) p.paint(ellipse(x, y, 0.8, 0.8), INK.bronze, { tone: 0.8 });
    karl(p, 48, 86, 1.6, { age: 2, look: 0.8, left: [-5, -8], right: [10, -21], cape: INK.byzantium, trim: INK.bronze });
    kneeler(p, 78, 92, 1.6, INK.byzantium, { side: -1, hat: INK.leather, skin: P }); crownOn(p, 70, 58, 0.95);
    frank(p, 14, 90, 1.35, INK.leaf, { cape: null, look: 0.8, pose: 'fold' }); monk(p, 92, 78, 1, INK.black, { hair: G, look: -0.8 });
    return p;
  },
  // 세 갈래로 갈라진 지도와 마지막 줄을 쓰는 아인하르트
  threeKingdoms() {
    const p = palace({ night: true, back: INK.leather });
    p.paint(flat(6, 12, 84, 44), INK.leather, { tone: 0.6 }).paint(flat(9, 15, 78, 38), INK.cream, { tone: 0.8, detail: (x, y) => (cloud(x, y, 9, 3) - 0.5) * 0.9 });
    p.paint(curve([[22, 20], [38, 18], [42, 26], [40, 36], [44, 46], [34, 50], [22, 46], [17, 36], [12, 28]]), INK.karling, { tone: 0.4 }).paint(curve([[40, 17], [50, 17], [51, 26], [50, 34], [56, 42], [60, 51], [52, 52], [46, 46], [42, 36], [44, 26]]), INK.leaf, { tone: 0.5 }).paint(curve([[52, 17], [74, 18], [82, 26], [78, 38], [66, 44], [58, 41], [52, 33], [53, 25]]), INK.rome, { tone: 0.4 });
    for (const [x, y] of [[29, 34], [48, 30], [66, 31]]) crownOn(p, x, y, 0.62); p.line(INK.water, 3, 51, 18, 51, 34, 0.8);
    frank(p, 50, 92, 1.75, INK.leaf, { cape: null, hat: G, look: 0, left: [-5.6, -9.6], right: [5.6, -10.6] }); p.paint(shape([[20, 76], [80, 76], [88, 84], [12, 84]], { round: 0 }), INK.leather, { tone: 0.7, detail: planks }).paint(flat(12, 84, 76, 5, -0.3), INK.leather, { tone: 0.2 }).paint(flat(16, 89, 5, 9), INK.leather, { tone: -0.3 }).paint(flat(79, 89, 5, 9), INK.leather, { tone: -0.3 });
    paper(p, 48, 80, 30, 6.6); p.paint(curve([[59, 78], [62, 66], [69, 58], [68, 68], [61, 79]]), INK.snow, { tone: 0.8 }); candle(p, 23, 80); p.paint(shape([[74, 74], [84, 73], [86, 80], [75, 81]], { round: 0.1 }), INK.leather, { tone: 0.9 }).paint(shape([[76, 75.4], [83, 74.6], [84.4, 78.8], [77, 79.6]], { round: 0.1 }), INK.black, { tone: 0.8 }).line(INK.cream, 4, 78, 77, 81, 78, 0.6);
    return p;
  },
};
