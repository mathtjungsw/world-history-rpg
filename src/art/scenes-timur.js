import { ox, camel, deer, standing } from './beasts.js';
import { INK } from './palette.js';
import { crouch, elephant, gown, horseBody, horseHead, kneeler, person, rider, sleeper } from './people.js';
import { FULL, Pixels, SIZE, cloud, curve, ellipse, flat, limb, noise, shape } from './pixels.js';
import { fire, flakes, flame, glitter, ridge, sky, starry, waves } from './scene-parts.js';
import { field, paving, sun, woods } from './scenes-hellas.js';
import { sheep } from './scenes-jeanne.js';
import { snowField } from './scenes-napoleon.js';
import { ger, grazing } from './scenes-steppe.js';
import { bristle, cushion, daylight, divan, dusk, gloom, janissary, mud, tug, turban } from './scenes-suleiman.js';
import { lamp } from './scenes-tang.js';

// 티무르 편의 배경. 구르 이 아미르의 골진 푸른 돔, 비비 하눔 사원의 큰 문, 클라비호가 적은 흰 모자와 분수의 사과를 따랐고
// 나머지는 게임용 각색이다. 학살이 있었던 곳은 사람이 사라진 자리만 그린다.

// ---- 사람

const old = (age) => [INK.ginger, INK.ginger, INK.cream][age];
// 골이 지고 끝이 뾰족한 투구와 목을 덮는 사슬
export function khud(p, x, y, size, { metal = INK.steel, band = INK.timur, plume = null, mail = true } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  if (mail) for (const side of [-1, 1]) p.paint(curve([at(side * 2.8, -23), at(side * 4.5, -22), at(side * 4.8, -16.4), at(side * 2.8, -15.8), at(side * 3.2, -20)]), INK.iron, { tone: side < 0 ? 0.4 : 0, detail: (px, py) => ((Math.floor(px / size * 2.4) + Math.floor(py / size * 2.4)) % 2 ? -0.6 : 0.3) });
  if (plume) p.paint(curve([at(0.2, -31), at(-2.4, -34), at(-6, -33), at(-7.6, -28.6), at(-5.4, -30.4), at(-2, -30.6)]), plume, { tone: 0.7, detail: (px, py) => (Math.floor((px + py) / size * 1.6 + 90) % 3 === 0 ? -0.8 : 0.2) });
  p.paint(curve([at(-4.2, -22.2), at(-3.9, -25.6), at(-2, -28.6), at(-0.5, -31.4), at(0.5, -31.4), at(2, -28.6), at(3.9, -25.6), at(4.2, -22.2), at(0, -22.8)]), metal, { tone: 0.6, detail: (px, py) => (Math.abs(((px - x) / Math.max(1.2, (py - y) / size + 32) * 6 / size + 40) % 1.6) < 0.45 ? -0.9 : 0.2) });
  p.paint(limb(...at(-4.2, -22.4), 0.65 * size, ...at(4.2, -22.4), 0.65 * size), band, { tone: 0.8 });
}
// 작은 쇳조각을 엮은 갑옷과 긴 겉옷 자락
const lamellar = (x, y, size, metal, trim) => (p) => {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(curve([at(-3.6, -16), at(0, -15), at(3.6, -16), at(3.4, -11), at(4.2, -6), at(-4.2, -6), at(-3.4, -11)]), metal, { tone: 0.4, detail: (px, py) => { const row = Math.floor((py - y) / size / 1.3 + 60); return (py - y) / size / 1.3 + 60 - row < 0.24 || Math.abs(((px - x) / size + 60 + (row % 2) * 0.5) % 1) < 0.2 ? -0.9 : 0.3; } });
  p.paint(limb(...at(-3.4, -10.8), 0.65 * size, ...at(3.4, -10.8), 0.65 * size), trim, { tone: 0.6 });
};
// 구름무늬 깃을 두른 비단옷
const collar = (x, y, size, ink, trim = INK.bronze) => (p) => {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(curve([at(-4, -16.4), at(-1.6, -17.4), at(1.6, -17.4), at(4, -16.4), at(4.4, -14), at(2.6, -13.6), at(1.6, -12.4), at(0, -11.8), at(-1.6, -12.4), at(-2.6, -13.6), at(-4.4, -14)]), trim, { tone: 0.8 });
  p.paint(curve([at(-3.3, -16), at(-1.4, -16.8), at(1.4, -16.8), at(3.3, -16), at(3.5, -14.6), at(2, -14.2), at(1, -13.2), at(0, -12.7), at(-1, -13.2), at(-2, -14.2), at(-3.5, -14.6)]), ink, { tone: 0.6, edge: false, detail: (px, py) => (Math.floor(px / size * 1.6) + Math.floor(py / size * 1.6)) % 3 === 0 ? 0.9 : 0 });
};
// 갑옷을 입은 티무르 군사
export function soldier(p, x, y, size, ink = INK.timur, { metal = INK.steel, beard = INK.hair, plain = INK.iron, plume = null, shield = null, ...more } = {}) {
  person(p, x, y, size, ink, { skin: INK.tan, robe: false, legs: INK.cream, boots: INK.leather, hat: metal, wear: more.back ? undefined : lamellar(x, y, size, plain, ink), ...more });
  if (beard && !more.back) bristle(p, x, y, size, beard, 0.2);
  khud(p, x, y, size, { metal, band: ink, plume, mail: !more.back });
  if (shield) p.paint(ellipse(x - 5.2 * size, y - 9 * size, 3.8 * size, 4 * size), INK.leather, { tone: 0.4 }).paint(ellipse(x - 5.2 * size, y - 9 * size, 3 * size, 3.2 * size), shield, { tone: 0.8, detail: (px, py) => (Math.floor(Math.hypot(px - x + 5.2 * size, py - y + 9 * size) / size * 1.4) % 2 ? -0.5 : 0.3) }).paint(ellipse(x - 5.2 * size, y - 9 * size, 1 * size, 1 * size), INK.bronze, { tone: 1 });
}
export const troop = (p, xs, y, size, ink, more) => xs.forEach((x, i) => soldier(p, x, y + (i % 2) * size * 1.4, size, ink, more));
// 붉은 보석과 진주를 얹은 높은 흰 모자
const whiteHat = (p, x, y, size) => {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(curve([at(-3.9, -22), at(-3.6, -26), at(-2.6, -30), at(0, -31.4), at(2.6, -30), at(3.6, -26), at(3.9, -22), at(0, -23)]), INK.snow, { tone: 0.8 });
  p.paint(limb(...at(-4.2, -22.8), 0.95 * size, ...at(4.2, -22.8), 0.95 * size), INK.leather, { tone: 0.6 });
  p.paint(ellipse(...at(0, -29.6), 1.3 * size, 1.3 * size), INK.bronze, { tone: 1 }).paint(ellipse(...at(0, -29.6), 0.85 * size, 0.85 * size), INK.rome, { tone: 1.2 });
  for (const dx of [-2.2, 0, 2.2]) p.paint(ellipse(...at(dx, -25.6 - (dx ? 0 : 0.4)), 0.45 * size, 0.45 * size), INK.snow, { tone: 2, edge: false });
};
const cane = (p, x, y, h) => p.paint(limb(x, y, 0.55, x + 0.6, y - h, 0.6), INK.leather, { tone: 0.8 }).paint(limb(x - 1.4, y - h, 0.7, x + 2, y - h - 0.4, 0.7), INK.bronze, { tone: 1 });
// 티무르. 붉은 수염에 청록 옷을 입고, 땅에 서면 지팡이를 짚는다.
function hero(p, x, y, size, { age = 0, armed = false, stick = !armed && age > 0, hat = true, ink = INK.timur, ...more } = {}) {
  const lift = more.sit ? 6.4 * size : 0;
  if (stick && !more.sit) cane(p, x - 6.6 * size, y, 10.6 * size);
  person(p, x, y, size, ink, { skin: INK.pale, hat: old(age), boots: INK.leather, robe: !armed, legs: INK.cream, wear: more.back ? undefined : armed ? lamellar(x, y, size, INK.bronze, ink) : collar(x, y + lift, size, INK.snow), ...(stick && !more.sit ? { left: [-6.4, -10.4] } : {}), ...more });
  if (!more.back) bristle(p, x, y + lift, size, old(age), 0.5 + age * 0.4);
  if (!hat) return;
  if (armed) khud(p, x, y + lift, size, { metal: INK.bronze, plume: INK.snow, mail: !more.back }); else whiteHat(p, x, y + lift, size);
}
// 말을 탄 티무르
function mounted(p, x, y, size, { age = 0, armed = true, hand = [6.4, -14.6], run = false, coat = INK.cream } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  rider(p, x, y, size, INK.timur, coat, { skin: INK.pale, hat: old(age), hand, run, saddle: INK.rome, tone: 0.4 });
  p.paint(curve([at(-0.8, -22.4), at(1, -21.4), at(3.4, -21.8), at(3.6, -19.8), at(2.2, -18.2), at(0, -19.6)]), old(age), { tone: 0.5 });
  if (armed) khud(p, x + 0.6 * size, y - 1.6 * size, size, { metal: INK.bronze, plume: INK.snow, mail: false }); else whiteHat(p, x + 0.6 * size, y - 1.6 * size, size);
}
export function horseman(p, x, y, size, ink = INK.timur, { coat = INK.horse, metal = INK.steel, run = true, lance = false, ...more } = {}) {
  if (lance) p.paint(limb(x + 5 * size, y - 1 * size, 0.4 * size, x + 8 * size, y - 36 * size, 0.4 * size), INK.leather, { tone: 0.6 }).paint(shape([[x + 8 * size, y - 40 * size], [x + 9.4 * size, y - 36 * size], [x + 6.8 * size, y - 36 * size]], { round: 0.3 }), INK.steel, { tone: 1 });
  rider(p, x, y, size, ink, coat, { skin: INK.tan, hat: INK.hair, run, saddle: INK.leather, ...more });
  khud(p, x + 0.6 * size, y - 1.6 * size, size, { metal, band: ink, mail: false });
}
// 털 귀덮개 모자를 쓴 말지기 톨룬
function groom(p, x, y, size, { age = 0, ...more } = {}) {
  const at = (dx, dy) => [x + dx * size, y + (dy + (more.sit ? 6.4 : 0)) * size];
  person(p, x, y, size, INK.leather, { skin: INK.tan, hat: INK.leather, robe: false, legs: INK.sand, boots: INK.leather, wear: more.back ? undefined : () => p.paint(curve([at(-2.4, -17), at(0, -15.4), at(2.4, -17), at(1.6, -10.6), at(-1.6, -10.6)]), INK.sand, { tone: 0.3 }), ...more });
  if (!more.back) bristle(p, x, at(0, 0)[1], size, [INK.hair, INK.iron, INK.snow][age], age * 0.3 - 0.3);
  p.paint(curve([at(-3.6, -23), at(-2.8, -26.4), at(0, -28), at(2.8, -26.4), at(3.6, -23)]), INK.leaf, { tone: 0.6 });
  p.paint(limb(...at(-3.6, -23.2), 1.25 * size, ...at(3.6, -23.2), 1.25 * size), INK.hide, { tone: 0.5, detail: (px, py) => (noise(Math.floor(px * 2), Math.floor(py * 2), 5) - 0.5) * 2 });
  if (!more.back) for (const side of [-1, 1]) p.paint(limb(...at(side * 3.9, -22), 0.95 * size, ...at(side * 4.2, -18), 0.75 * size), INK.hide, { tone: side < 0 ? 0.6 : 0.2 });
}
// 챙을 접어 올린 털모자의 유목민
export function nomad(p, x, y, size, ink = INK.jochi, { felt = ink, fur = INK.hide, beard = INK.hair, ...more } = {}) {
  const at = (dx, dy) => [x + dx * size, y + (dy + (more.sit ? 6.4 : 0)) * size];
  person(p, x, y, size, ink, { skin: INK.tan, hat: INK.hair, robe: true, boots: INK.leather, wear: more.back ? undefined : collar(x, at(0, 0)[1], size, felt, INK.sand), ...more });
  if (beard && !more.back) bristle(p, x, at(0, 0)[1], size, beard, -0.2);
  p.paint(curve([at(-3.4, -23.6), at(-2.4, -28), at(0, -30.4), at(2.4, -28), at(3.4, -23.6)]), felt, { tone: 0.6 }).paint(ellipse(...at(0, -30.6), 0.8 * size, 0.8 * size), INK.rome, { tone: 1 });
  p.paint(curve([at(-4.6, -21.8), at(-5.2, -24.4), at(-2, -25.2), at(0, -24.2), at(2, -25.2), at(5.2, -24.4), at(4.6, -21.8), at(0, -23)]), fur, { tone: 0.6, detail: (px, py) => (noise(Math.floor(px * 2), Math.floor(py * 2), 7) - 0.5) * 2 });
}
// 높은 원통 모자를 쓴 왕비
export function khatun(p, x, y, size, ink = INK.rome, { tall = true, veil = INK.snow, ...more } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(curve([at(-3.6, -25), at(-5.2, -19), at(-6, -9), at(-3.4, -8), at(3.4, -8), at(6, -9), at(5.2, -19), at(3.6, -25)]), veil, { tone: -0.1, detail: (px) => (Math.floor((px - x) / size * 1.2 + 40) % 3 === 0 ? -0.7 : 0.1) });
  gown(p, x, y, size, ink, INK.hair, more);
  for (let k = -4; k <= 4; k += 1) p.paint(ellipse(...at(k * 0.75, -13.8 - Math.abs(k) * 0.4), 0.45 * size, 0.45 * size), k % 2 ? INK.bronze : INK.snow, { tone: 1.2, edge: false });
  if (!tall) { p.paint(curve([at(-4.2, -21), at(-4.6, -24.6), at(-2, -26.8), at(2, -26.8), at(4.6, -24.6), at(4.2, -21), at(0, -23.6)]), veil, { tone: 0.6 }).paint(limb(...at(-3.4, -23.4), 0.4 * size, ...at(3.4, -23.4), 0.4 * size), INK.bronze, { tone: 1 }); return; }
  p.paint(curve([at(-4, -22.4), at(-4.2, -25), at(4.2, -25), at(4, -22.4), at(0, -23.4)]), INK.bronze, { tone: 0.9 });
  p.paint(shape([at(-2.2, -24.6), at(-2.6, -34), at(-3.4, -36), at(3.4, -36), at(2.6, -34), at(2.2, -24.6)], { round: 0.2 }), INK.rome, { tone: 0.6, detail: (px, py) => (Math.floor((px + py) / size) % 3 === 0 ? -0.6 : 0.1) }).paint(ellipse(...at(0, -30), 0.9 * size, 1.1 * size), INK.leaf, { tone: 1.2 });
  for (const dx of [-3, -1.5, 0, 1.5, 3]) p.paint(ellipse(...at(dx, -36.2), 0.55 * size, 0.55 * size), INK.snow, { tone: 1.4, edge: false });
  for (const side of [-1, 1]) for (let k = 0; k < 4; k += 1) p.paint(ellipse(...at(side * 4.2, -21.6 + k * 1.2), 0.42 * size, 0.42 * size), INK.snow, { tone: 1.4, edge: false });
}
export const scholar = (p, x, y, size, ink, more = {}) => turban(p, x, y, size, ink, { beard: INK.hair, cap: ink, trim: INK.sand, ...more });
export const worker = (p, x, y, size, ink = INK.sand, more = {}) => { person(p, x, y, size, ink, { skin: INK.tan, robe: false, legs: INK.cream, hat: INK.hair, ...more }); p.paint(limb(x - 3.7 * size, y - (more.sit ? 16.4 : 22.8) * size, 0.9 * size, x + 3.7 * size, y - (more.sit ? 16.4 : 22.8) * size, 0.9 * size), more.cloth ?? INK.snow, { tone: 0.6 }); };
export const mourner = (p, x, y, size, ink = INK.night, more = {}) => { gown(p, x, y, size, ink, INK.hair, more); p.paint(curve([[x - 4.4 * size, y - 16 * size], [x - 4.8 * size, y - 23 * size], [x, y - 27 * size], [x + 4.8 * size, y - 23 * size], [x + 4.4 * size, y - 16 * size], [x + 3 * size, y - 22 * size], [x, y - 24 * size], [x - 3 * size, y - 22 * size]]), ink, { tone: 0.5 }); };
export const tears = (p, x, y, size) => { for (const side of [-1, 1]) p.paint(ellipse(x + side * 1.5 * size, y - 19 * size, 0.35 * size, 0.7 * size), INK.far, { tone: 2, edge: false }); };

// ---- 장소와 물건

const tiles = (x, y, step = 3) => { const [u, v] = [((x % step) + step) % step - step / 2, ((y % step) + step) % step - step / 2]; return Math.abs(u) + Math.abs(v) < step * 0.3 ? 1.6 : Math.abs(u) + Math.abs(v) > step * 0.8 ? -1.1 : 0; };
// 골이 진 푸른 돔
export function blueDome(p, x, y, size, { tone = 0.2, ink = INK.timur, base = INK.sand } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  p.paint(flat(...at(-8, -11), 16 * size, 11 * size), base, { tone, detail: (px, py) => (Math.floor(py / size) % 3 === 0 ? -0.5 : 0.1) });
  p.paint(flat(...at(-8, -9.4), 16 * size, 5 * size), INK.water, { tone: tone + 0.4, detail: (px, py) => tiles((px - x) / size + 60, (py - y) / size + 60) });
  p.paint(curve([at(-8.4, -11), at(-9.6, -15.4), at(-8.4, -20), at(-4.8, -24.4), at(0, -27.6), at(4.8, -24.4), at(8.4, -20), at(9.6, -15.4), at(8.4, -11)]), ink, { tone: tone + 0.3, detail: (px, py) => { const w = Math.sqrt(Math.max(0.05, 1 - (((py - y) / size + 15) / 13.4) ** 2)) * 9.4; const u = Math.asin(Math.max(-1, Math.min(1, (px - x) / size / w))) * 5; return Math.abs((u + 40) % 1) < 0.3 ? -1.1 : 0.4; } });
  p.paint(limb(...at(0, -27), 0.4 * size, ...at(0, -31), 0.3 * size), INK.bronze, { tone: 1.2 }).paint(ellipse(...at(0, -29), 0.9 * size, 0.9 * size), INK.bronze, { tone: 1.2 });
}
// 기하무늬 벽돌로 띠를 두른 첨탑
export function minaret(p, x, y, h, w = 2, tone = 0.1, broken = false) {
  p.paint(shape([[x - w, y], [x - w * 0.74, y - h], [x + w * 0.74, y - h], [x + w, y]], { round: 0.1 }), INK.sand, { tone, detail: (px, py) => (Math.floor((px + py) / w * 1.4 + 90) % 3 === 0 ? -0.6 : 0.2) });
  for (const k of [0.2, 0.5, 0.8]) p.paint(flat(x - w * 0.95, y - h * k - 1, w * 1.9, w * 0.9), INK.timur, { tone: tone + 0.4, detail: (px) => (Math.floor(px * 2 / w) % 2 ? 0.7 : -0.6) });
  if (!broken) p.paint(shape([[x - w * 1.4, y - h - w], [x - w, y - h + 0.4], [x + w, y - h + 0.4], [x + w * 1.4, y - h - w]], { round: 0.2 }), INK.sand, { tone: tone + 0.5 }).paint(curve([[x - w, y - h - w], [x - w, y - h - w * 1.8], [x, y - h - w * 2.8], [x + w, y - h - w * 1.8], [x + w, y - h - w]]), INK.timur, { tone: tone + 0.4 });
}
// 타일을 붙인 큰 문. 가운데가 뾰족한 아치로 파였다.
export function portal(p, x, y, size, { tone = 0.1, dark = INK.leather, towers = true } = {}) {
  const at = (dx, dy) => [x + dx * size, y + dy * size];
  if (towers) for (const dx of [-17, 17]) minaret(p, x + dx * size, y, 38 * size, 2.2 * size, tone);
  p.paint(flat(...at(-14, -32), 28 * size, 32 * size), INK.sand, { tone, detail: (px, py) => (Math.floor(py / size) % 3 === 0 ? -0.5 : 0.1) });
  p.paint(flat(...at(-12.6, -30.6), 25.2 * size, 30.6 * size), INK.water, { tone: tone + 0.3, detail: (px, py) => tiles((px - x) / size + 60, (py - y) / size + 60, 3.6) });
  p.paint(flat(...at(-12.6, -30.6), 25.2 * size, 3 * size), INK.timur, { tone: tone + 0.5, detail: (px) => (Math.floor(px / size * 1.6) % 3 === 0 ? 1 : -0.3) });
  p.paint(curve([at(-10, 0), at(-10, -15), at(-7, -22), at(0, -27), at(7, -22), at(10, -15), at(10, 0)]), INK.bronze, { tone: tone + 0.4 }).paint(curve([at(-9, 0), at(-9, -14.6), at(-6.4, -21), at(0, -25.4), at(6.4, -21), at(9, -14.6), at(9, 0)]), INK.timur, { tone: tone - 1, detail: (px, py) => tiles((px - x) / size + 60, (py - y) / size + 60, 3) * 0.6 });
  p.paint(curve([at(-4, 0), at(-4, -9), at(0, -13), at(4, -9), at(4, 0)]), dark, { tone: -1 });
}
// 흙벽돌 성벽과 둥근 망루
export function mudWall(p, y, h, { tone = 0, towers = [12, 36, 60, 84], from = 0, to = SIZE, ink = INK.adobe } = {}) {
  const grain = (px, py) => (Math.floor(py) % 5 === 0 ? -0.5 : 0) + (cloud(px, py * 2, 7, 4) - 0.5) * 1.4;
  p.paint(flat(from, y - h, to - from, h), ink, { tone: tone - 0.2, detail: grain });
  for (let x = from; x < to; x += 4) p.paint(shape([[x, y - h + 0.6], [x, y - h - 1.6], [x + 1.4, y - h - 3], [x + 2.8, y - h - 1.6], [x + 2.8, y - h + 0.6]], { round: 0.1 }), ink, { tone });
  for (const x of towers) {
    p.paint(shape([[x - 6, y], [x - 4.8, y - h - 7], [x + 4.8, y - h - 7], [x + 6, y]], { round: 0.1 }), ink, { tone: tone + 0.3, detail: grain });
    for (const dx of [-4.8, -1.6, 1.6]) p.paint(shape([[x + dx + 0.2, y - h - 6.6], [x + dx + 0.2, y - h - 8.6], [x + dx + 1.6, y - h - 10], [x + dx + 3, y - h - 8.6], [x + dx + 3, y - h - 6.6]], { round: 0.1 }), ink, { tone: tone + 0.5 });
    for (const dy of [0.4, 0.8]) p.dot(INK.black, 0, x - 0.6, y - h * dy - 2, 1.2, 2.6);
  }
}
// 납작한 흙집
export const adobe = (p, x, y, size, tone = 0, round = false) => {
  p.paint(flat(x - 7 * size, y - 9 * size, 14 * size, 9 * size), INK.adobe, { tone, detail: (px, py) => (cloud(px, py, 5, 3) - 0.5) * 1.2 });
  if (round) p.paint(curve([[x - 6 * size, y - 9 * size], [x - 5 * size, y - 13 * size], [x, y - 15 * size], [x + 5 * size, y - 13 * size], [x + 6 * size, y - 9 * size]]), INK.adobe, { tone: tone + 0.4 }); else { p.paint(flat(x - 7.6 * size, y - 10 * size, 15.2 * size, 1.8 * size), INK.adobe, { tone: tone + 0.6 }); for (const dx of [-4, 0, 4]) p.paint(limb(x + dx * size, y - 7.6 * size, 0.4 * size, x + dx * size, y - 6.8 * size, 0.5 * size), INK.leather, { tone: 0.2 }); }
  p.paint(flat(x - 1.6 * size, y - 5.6 * size, 3.2 * size, 5.6 * size), INK.leather, { tone: -0.9 }).paint(flat(x + 3.6 * size, y - 6 * size, 1.8 * size, 2 * size), INK.black, { tone: 0 });
};
// 사마르칸트의 모습. blue는 돔의 수
export function samarkand(p, y, { tone = 0, blue = 3, walls = true } = {}) {
  for (let i = 0; i < 16; i += 1) { const x = 2 + i * 6.4; adobe(p, x, y - 2 - noise(i, 1, 5) * 5, 0.42, tone - 0.2, noise(i, 2, 5) > 0.6); }
  if (blue > 0) blueDome(p, 46, y - 3, 0.66, { tone });
  if (blue > 1) portal(p, 66, y - 2, 0.5, { tone });
  if (blue > 2) { blueDome(p, 28, y - 3, 0.42, { tone: tone - 0.1 }); minaret(p, 36, y - 3, 19, 1.1, tone); }
  if (walls) mudWall(p, y + 2, 4, { tone: tone + 0.1, towers: [18, 80] });
}
export const poplar = (p, x, y, h, tone = 0) => p.paint(limb(x, y, 0.7, x, y - h * 0.4, 0.5), INK.leather, { tone }).paint(curve([[x, y - h], [x + h * 0.11, y - h * 0.6], [x + h * 0.1, y - h * 0.2], [x, y - h * 0.12], [x - h * 0.1, y - h * 0.2], [x - h * 0.11, y - h * 0.6]]), INK.leaf, { tone, detail: (px, py) => (noise(Math.floor(px * 1.6), Math.floor(py * 1.6), 9) - 0.5) * 2 });
export const snowPeaks = (p, y, seed = 4) => { ridge(p, INK.far, y, 22, seed, 0.2); for (const [x, h, w] of [[24, 21, 13], [73, 19, 12], [48, 26, 17]]) p.paint(shape([[x, y - h], [x + w * 1.5, y + 3], [x - w * 1.5, y + 3]], { round: 0.1 }), INK.far, { tone: 0.1, detail: (px, py) => (px > x + (py - y + h) * 0.2 ? -0.7 : 0.2) + (cloud(px, py, 5, 2) - 0.5) }).paint(shape([[x, y - h], [x + w * 0.5, y - h * 0.5], [x + w * 0.22, y - h * 0.56], [x, y - h * 0.4], [x - w * 0.24, y - h * 0.6], [x - w * 0.5, y - h * 0.52]], { round: 0.2 }), INK.snow, { tone: 0.6 }); };
export const steppe = (p, top, tone = 0) => field(p, top, INK.bamboo, tone);
// 화려한 무늬의 융단
export const carpet = (p, y, half, ink = INK.rome, mid = 48) => p.paint(shape([[mid - half + 5, y], [mid + half - 5, y], [mid + half, y + 15], [mid - half, y + 15]], { round: 0 }), INK.bronze, { tone: 0.2 }).paint(shape([[mid - half + 7, y + 1.4], [mid + half - 7, y + 1.4], [mid + half - 2.4, y + 13.6], [mid - half + 2.4, y + 13.6]], { round: 0 }), ink, { tone: 0, detail: (px, py) => tiles(px, py * 1.4, 6) });
// 격자 살과 붉은 펠트로 두른 큰 천막 안
export function trellis({ night = false, felt = INK.rome, floor = INK.timur } = {}) {
  const p = new Pixels();
  p.paint(FULL, felt, { tone: night ? -1.2 : -0.6, detail: (x, y) => 1 - Math.hypot(x - 48, y - 30) / 34 });
  for (let i = -9; i <= 9; i += 1) p.paint(limb(48 + i * 1.2, -2, 0.5, 48 + i * 7.6, 24, 0.7), INK.bronze, { tone: night ? -0.4 : 0.4, edge: false });
  p.paint(flat(0, 23, SIZE, 27), INK.cream, { tone: night ? -1.5 : -0.4, detail: (x) => 0.6 - Math.abs(x - 48) / 60 });
  for (let i = -8; i < 24; i += 1) { p.paint(limb(i * 6, 24, 0.55, i * 6 + 27, 50, 0.55), INK.leather, { tone: night ? -0.2 : 0.7, edge: false }); p.paint(limb(i * 6 + 27, 24, 0.55, i * 6, 50, 0.55), INK.leather, { tone: night ? 0 : 0.9, edge: false }); }
  p.paint(flat(0, 22, SIZE, 2.6), INK.timur, { tone: night ? -0.4 : 0.6, detail: (x) => (Math.floor(x / 2) % 3 === 0 ? 1 : -0.4) }).paint(flat(0, 49, SIZE, 2), INK.bronze, { tone: night ? -0.4 : 0.4 });
  p.paint(flat(0, 51, SIZE, 45), floor, { tone: night ? -1 : -0.3, detail: (x, y) => tiles(x, y * 1.4, 8) });
  return p;
}
// 금 쟁반
export const tray = (p, x, y, w) => p.paint(ellipse(x, y, w, w * 0.32), INK.bronze, { tone: 0.6 }).paint(ellipse(x, y - 0.4, w * 0.82, w * 0.22), INK.bronze, { tone: 1.2 });
export const goblet = (p, x, y, s = 1) => p.paint(shape([[x - 1.8 * s, y - 5 * s], [x + 1.8 * s, y - 5 * s], [x + 0.8 * s, y - 2.4 * s], [x + 0.4 * s, y - 0.8 * s], [x + 1.4 * s, y], [x - 1.4 * s, y], [x - 0.4 * s, y - 0.8 * s], [x - 0.8 * s, y - 2.4 * s]], { round: 0.2 }), INK.bronze, { tone: 1 }).paint(ellipse(x, y - 5 * s, 1.6 * s, 0.5 * s), INK.rome, { tone: 0.4, edge: false });
export const paper = (p, x, y, w = 7, h = 7) => p.paint(shape([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2 - 0.6], [x + w / 2, y + h / 2 - 0.4], [x - w / 2, y + h / 2]], { round: 0.1 }), INK.cream, { tone: 1, detail: (px, py) => (Math.floor(py * 1.4) % 2 === 0 && Math.abs(px - x) < w * 0.36 ? -1.6 : 0.2) });
export const kettledrum = (p, x, y, s, hide = INK.cream) => p.paint(curve([[x - 6 * s, y - 7 * s], [x - 5.6 * s, y - 3 * s], [x - 3 * s, y], [x + 3 * s, y], [x + 5.6 * s, y - 3 * s], [x + 6 * s, y - 7 * s]]), INK.bronze, { tone: 0.4, detail: (px, py) => (Math.floor((px + py) / s * 0.8 + 60) % 4 === 0 ? -0.8 : 0.2) }).paint(ellipse(x, y - 7 * s, 6 * s, 1.8 * s), hide, { tone: 0.8 });
export const pennant = (p, x, y, h, ink = INK.timur) => { p.paint(limb(x, y, 0.6, x, y - h, 0.6), INK.leather, { tone: 0.5 }).paint(curve([[x + 0.6, y - h + 1], [x + 8, y - h - 0.4], [x + 14, y - h + 2], [x + 12, y - h + 6], [x + 14.6, y - h + 11], [x + 7, y - h + 9.4], [x + 0.6, y - h + 11]]), ink, { tone: 0.5 }).paint(ellipse(x, y - h - 0.6, 1.2, 1.4), INK.bronze, { tone: 1.2 }); for (const [dx, dy] of [[6, 3], [3.6, 6.4], [8.4, 6.4]]) p.paint(ellipse(x + dx, y - h + dy, 1.4, 1.4), INK.snow, { tone: 1, edge: false }); };
export const stones = (p, x, y, w, h, seed, ink = INK.stone) => { for (let r = 0; r < h; r += 3) for (let k = -w * (1 - r / h * 0.6); k < w * (1 - r / h * 0.6); k += 4.4) p.paint(ellipse(x + k + (noise(k + 40, r, seed) - 0.5) * 2 + 2, y - r - 1.4, 2.6, 2), ink, { tone: noise(r, k + 60, seed) - 0.4 }); };
export const dust = (p, list, tone = 0.2) => { for (const [x, y, r] of list) p.paint(curve([[x - r, y], [x - r * 0.9, y - r * 0.5], [x - r * 0.4, y - r * 0.8], [x + r * 0.2, y - r * 0.66], [x + r * 0.8, y - r * 0.7], [x + r, y - r * 0.2], [x + r * 0.8, y + 1]]), INK.sand, { tone, edge: false, contrast: 0.7, detail: (px, py) => (cloud(px, py, 5, 8) - 0.5) * 1.6 }); };
export const cart = (p, x, y, s) => { p.paint(flat(x - 14 * s, y - 8 * s, 28 * s, 2.6 * s), INK.leather, { tone: 0.5 }).paint(limb(x + 13 * s, y - 7 * s, 0.8 * s, x + 27 * s, y - 8 * s, 0.7 * s), INK.leather, { tone: 0.4 }); for (const dx of [-8, 7]) { p.paint(ellipse(x + dx * s, y - 4.6 * s, 5 * s, 5 * s), INK.leather, { tone: 0.3 }).paint(ellipse(x + dx * s, y - 4.6 * s, 3.8 * s, 3.8 * s), INK.adobe, { tone: -1.2, edge: false }); for (const turn of [0, 45, 90, 135]) p.paint(ellipse(x + dx * s, y - 4.6 * s, 0.45 * s, 4.2 * s, turn), INK.leather, { tone: 0.8, edge: false }); p.paint(ellipse(x + dx * s, y - 4.6 * s, 1 * s, 1 * s), INK.iron, { tone: 1 }); } };
export const smoke = (p, x, y, s, tone = -0.8) => { for (const [dx, dy, r] of [[0, -4, 3], [2, -9, 4.2], [-1, -15, 5.4], [3, -22, 6.4], [0, -29, 7.4]]) p.paint(ellipse(x + dx * s, y + dy * s, r * 1.2 * s, r * 0.8 * s), INK.iron, { tone: tone + dy * 0.01, edge: false, contrast: 0.7 }); };

export const TIMUR = {
  // 등불을 사이에 두고 저마다 책을 쓰는 두 사람
  twoBooks() {
    const p = divan({ night: true, tile: INK.timur, seat: INK.xia });
    for (const [x, ink] of [[17, INK.water], [79, INK.night]]) for (let i = 0; i < 4; i += 1) p.paint(flat(x - 7 + (i % 2), 52 - i * 3, 14, 2.8), i % 2 ? INK.rome : ink, { tone: 0.3 });
    groom(p, 48, 53, 0.95, { age: 2, look: 0, left: [-3, -11], right: [3, -11] });
    p.paint(curve([[44, 43], [43, 48], [46, 51], [50, 51], [53, 48], [52, 43], [50, 48], [46, 48]]), INK.leather, { tone: 1 });
    for (const [x, ink, side, dim] of [[33, INK.timur, 1, 0.8], [63, INK.night, -1, -0.8]]) {
      scholar(p, x, 57, 1.2, ink, { sit: true, lift: 6.4, look: dim, beard: side > 0 ? INK.iron : INK.hair, long: 1.2, left: side > 0 ? [-2, -9] : [-3.6, -10], right: side > 0 ? [3.6, -10] : [2, -9] });
      p.paint(shape([[x - 9, 56], [x + 9, 56], [x + 10.6, 61], [x - 10.6, 61]], { round: 0 }), INK.leather, { tone: 0.6 }).paint(shape([[x - 6.6, 53.4], [x, 54.6], [x + 6.6, 53.4], [x + 6.6, 57.6], [x, 58.8], [x - 6.6, 57.6]], { round: 0 }), INK.cream, { tone: 1, detail: (px, py) => (Math.floor(py * 1.3) % 2 === 0 && Math.abs(px - x) > 1 && Math.abs(px - x) < 5.6 ? -1.5 : 0.2) });
      p.paint(limb(x + side * 3.6, 53.4, 0.35, x + side * 6.6, 45.6, 0.5), INK.leather, { tone: 1 });
    }
    p.paint(ellipse(48, 59, 2.8, 1.2), INK.bronze, { tone: 0.8 }).paint(ellipse(48, 56, 1.1, 2.6), INK.dawn, { tone: 3 });
    return p;
  },
  // 케시의 봄 들판에서 말을 달리는 아이들
  keshBoy() {
    const p = daylight();
    snowPeaks(p, 30);
    field(p, 29, INK.grass, 0.1);
    for (const [x, y, s] of [[20, 38, 0.6], [74, 37, 0.66], [62, 35, 0.5]]) adobe(p, x, y, s, 0.1, x === 74);
    for (const x of [30, 34, 82, 86]) poplar(p, x, 38, 17, 0);
    ger(p, 48, 38, 0.4, INK.timur, 0.1);
    for (const [x, y] of [[24, 46], [30, 48], [78, 46]]) sheep(p, x, y, 0.5);
    rider(p, 66, 52, 0.72, INK.leaf, INK.horse, { hat: INK.hair, run: true });
    rider(p, 25, 55, 0.8, INK.sand, INK.leather, { hat: INK.hair, run: true });
    // 앞서 달리는 붉은 머리 아이
    rider(p, 47, 60, 1.05, INK.timur, INK.cream, { hat: INK.ginger, skin: INK.pale, run: true, hand: [8, -20], saddle: INK.rome });
    for (let i = 0; i < 24; i += 1) { const [x, y] = [noise(i, 1, 3) * 96, 42 + noise(i, 2, 3) * 40]; p.paint(ellipse(x, y, 0.6, 0.6), [INK.rome, INK.yellow, INK.snow][i % 3], { tone: 1, edge: false }); }
    return p;
  },
  // 작은 창으로 빛이 드는 어두운 외양간
  fleas() {
    const p = new Pixels();
    p.paint(FULL, INK.adobe, { tone: -1.4, detail: (x, y) => (cloud(x, y * 1.6, 8, 3) - 0.5) * 1.6 + (Math.abs(x - 58 + (y - 12) * 0.55) < 7 + y * 0.12 && y > 10 ? 0.9 : 0) });
    for (const x of [16, 42, 82]) p.paint(limb(x, 0, 2, x, 54, 2.2), INK.leather, { tone: -0.6 });
    p.paint(flat(0, 5, SIZE, 4), INK.leather, { tone: -0.4 });
    p.paint(flat(52, 11, 13, 10), INK.far, { tone: 2 }); for (const x of [55, 58.4, 61.8]) p.paint(limb(x, 11, 0.5, x, 21, 0.5), INK.leather, { tone: 0 });
    ox(p, 24, 46, 0.66, INK.horse, { tone: -0.6 });
    p.paint(flat(0, 47, SIZE, 49), INK.sand, { tone: -0.9, detail: (x, y) => (noise(Math.floor(x * 0.7), Math.floor(y * 1.8), 4) - 0.5) * 2.6 });
    hero(p, 38, 58, 1.2, { sit: true, hat: false, ink: INK.leather, look: 0.8, left: [-3, -9], right: [3, -8.4], wear: () => p.paint(shape([[37, 47], [41, 47], [40, 50]], { round: 0.2 }), INK.pale, { tone: 0 }) });
    khatun(p, 60, 63, 1.05, INK.rome, { tall: false, veil: INK.adobe, look: -0.8 });
    p.paint(limb(31, 60.6, 1.1, 44, 60.6, 1.1), INK.iron, { tone: 0.8, detail: (x) => (Math.floor(x * 1.2) % 2 ? -0.9 : 0.5) });
    for (let i = 0; i < 26; i += 1) p.dot(INK.black, 0, 26 + noise(i, 1, 8) * 48, 22 + noise(i, 2, 8) * 40, 0.8, 0.8);
    return p;
  },
  // 말에 오른 티무르의 등자를 받쳐 든 톨룬
  lameLeg() {
    const p = dusk();
    sun(p, 70, 22, 6);
    ridge(p, INK.rock, 34, 14, 6, -0.5);
    steppe(p, 33, -0.4);
    for (const [x, y] of [[20, 40], [27, 42], [84, 41], [78, 43], [14, 44]]) sheep(p, x, y, 0.5);
    mounted(p, 50, 58, 1.42, { armed: false, coat: INK.cream, hand: [5.6, -14] });
    groom(p, 32, 61, 1.1, { look: 0.8, right: [8.6, -9.4], left: [-3.6, -10] });
    cane(p, 41.4, 53, 9);
    return p;
  },
  // 나뭇가지를 끌며 달리는 기병과 먼지구름
  branches() {
    const p = daylight();
    ridge(p, INK.far, 24, 10, 3, 0.2);
    adobe(p, 22, 28, 0.6, 0.1, true); adobe(p, 40, 27, 0.5, 0); mudWall(p, 32, 7, { towers: [14, 34, 56, 80], tone: 0.2 });
    steppe(p, 32, 0);
    dust(p, [[10, 48, 16], [30, 44, 18], [54, 43, 20], [80, 46, 18], [6, 60, 16], [92, 60, 14]]);
    for (const [x, y, s, ink, coat] of [[30, 48, 0.72, INK.timur, INK.horse], [68, 47, 0.7, INK.rome, INK.leather], [54, 60, 1.1, INK.timur, INK.hide], [22, 63, 0.95, INK.leaf, INK.horse]]) {
      // 옆구리에 매단 버드나무 가지
      p.paint(limb(x - 4 * s, y - 9 * s, 0.6 * s, x - 21 * s, y + 0.4 * s, 0.4 * s), INK.leather, { tone: 0.4 });
      for (let i = 0; i < 16; i += 1) { const t = i / 16; const side = i % 2 ? 1 : -1; const [bx, by] = [x - (6 + t * 16) * s, y - (8 - t * 9) * s]; p.paint(ellipse(bx - 1.4 * s, by + side * 2.2 * s, 2.5 * s, 0.95 * s, side * 34 - 16), INK.leaf, { tone: noise(i, 2, 4) - 0.1 }); }
      horseman(p, x, y, s, ink, { coat });
    }
    dust(p, [[4, 64, 12], [36, 66, 10]], 0);
    return p;
  },
  // 골목에 친 쇠사슬과 활을 든 시민들
  chains() {
    const p = daylight();
    samarkand(p, 28, { blue: 0, walls: false, tone: -0.1 });
    p.paint(flat(0, 28, SIZE, 68), INK.sand, { tone: -0.2, detail: (x, y) => (cloud(x, y * 1.6, 9, 2) - 0.5) * 1.6 });
    for (const [x, y, s] of [[44, 38, 0.46], [52, 40, 0.5]]) horseman(p, x, y, s, INK.xiongnu, { run: false, lance: true });
    // 골목 양쪽 집
    for (const side of [-1, 1]) { const at = (d) => 48 + side * d; p.paint(shape([[at(12), 40], [at(12), 21], [at(52), 11], [at(52), 72], [at(30), 60]], { round: 0 }), INK.adobe, { tone: side < 0 ? 0.2 : -0.3, detail: (x, y) => (Math.floor(y) % 7 === 0 ? -0.4 : 0) + (cloud(x, y, 6, 7) - 0.5) * 1.2 }); for (const [d, y, h] of [[17, 27, 6], [28, 27, 8]]) p.paint(flat(at(d) - 1.8, y, 3.6, h), INK.leather, { tone: -0.9 }); for (const d of [15, 22, 31]) p.paint(limb(at(d), 26 - d * 0.2, 0.7, at(d) - side * 3, 27 - d * 0.2, 0.7), INK.leather, { tone: 0.4 }); }
    for (const side of [-1, 1]) worker(p, 48 + side * 21, 20, 0.66, side < 0 ? INK.leaf : INK.tribe, { back: true });
    // 겹겹의 사슬
    for (const [y, half, sag] of [[43, 14, 3], [50, 22, 4]]) for (let i = 0; i <= half * 1.3; i += 1) { const t = i / (half * 1.3) * 2 - 1; p.paint(ellipse(48 + t * half, y + (1 - t * t) * sag, 1.1, i % 2 ? 0.45 : 0.85), INK.iron, { tone: 0.9 }); }
    const bow = (x, y, s) => { p.paint(curve([[x, y - 9 * s], [x + 3.4 * s, y - 5 * s], [x + 2.4 * s, y], [x + 3.4 * s, y + 5 * s], [x, y + 9 * s], [x + 2.2 * s, y + 5 * s], [x + 1.2 * s, y], [x + 2.2 * s, y - 5 * s]]), INK.leather, { tone: 0.9 }).line(INK.cream, 3, x, y - 9 * s, x, y + 9 * s, 0.35); };
    scholar(p, 36, 61, 1.15, INK.water, { look: 0.8, cap: INK.timur, cloth: INK.sand, pose: 'raise', robe: true, long: 0.2 });
    worker(p, 58, 62, 1.15, INK.cream, { look: -0.8, left: [-6.4, -14.6], right: [2, -14], legs: INK.leather }); bow(50.4, 45, 1);
    worker(p, 73, 61, 1, INK.rome, { look: -0.8, right: [5, -14] }); p.paint(limb(78, 61, 0.7, 78, 34, 0.7), INK.leather, { tone: 0.6 }).paint(ellipse(78, 32, 2.2, 3), INK.cream, { tone: 0.8 });
    worker(p, 22, 62, 1, INK.leaf, { look: 0.8, back: true });
    return p;
  },
  // 쟁반에 놓인 귀걸이를 사이에 두고 마주 선 세 사람
  brokenOath() {
    const p = trellis({ felt: INK.jin });
    carpet(p, 50, 32, INK.rome);
    cushion(p, 66, 60, 12, INK.yellow);
    nomad(p, 66, 55, 1.2, INK.rome, { sit: true, felt: INK.rome, fur: INK.iron, look: -0.8, left: [-6, -12], right: [3.4, -9] });
    hero(p, 27, 60, 1.18, { look: 0.8, pose: 'fold', stick: false });
    khatun(p, 45, 57, 1.02, INK.water, { tall: false, veil: INK.rome, look: 0.8 }); tears(p, 45.4, 57, 1.02);
    tray(p, 55, 60, 7);
    for (const [x, y] of [[50.6, 59], [53, 58.4], [56.6, 59.4], [59, 58.6], [55, 60]]) p.paint(ellipse(x, y, 1.1, 0.7), INK.yellow, { tone: 1.2 });
    for (const x of [53.6, 57]) p.paint(ellipse(x, 57, 0.7, 1), INK.bronze, { tone: 1.2 }).paint(ellipse(x, 58.6, 0.8, 0.8), INK.water, { tone: 1.6, edge: false });
    return p;
  },
  // 북과 깃발을 내미는 세이드 베레케
  drumAndBanner() {
    const p = daylight();
    ridge(p, INK.rock, 30, 14, 8, 0);
    steppe(p, 30, 0.1);
    for (const [x, y, s] of [[18, 40, 0.46], [80, 40, 0.5]]) ger(p, x, y, s, INK.timur, 0);
    troop(p, [26, 34, 74], 44, 0.6, INK.timur, { spear: true });
    pennant(p, 69, 60, 50, INK.timur);
    scholar(p, 62, 60, 1.2, INK.leaf, { cloth: INK.leaf, beard: INK.snow, long: 2.4, look: -0.8, left: [-5.6, -11], right: [5.8, -14] });
    hero(p, 34, 60, 1.25, { look: 0.8, right: [5.6, -11], stick: false });
    kettledrum(p, 48, 61, 1.15);
    for (const side of [-1, 1]) p.paint(limb(48 + side * 1, 53, 0.5, 48 + side * 7, 47, 0.5), INK.leather, { tone: 0.8 }).paint(ellipse(48 + side * 0.6, 53, 0.9, 0.9), INK.cream, { tone: 1 });
    return p;
  },
  // 달빛 드는 첨탑 꼭대기에서 진주를 내미는 후사인
  pearls() {
    const p = starry();
    p.paint(ellipse(70, 13, 5, 5), INK.cream, { tone: 2 });
    ridge(p, INK.night, 36, 10, 5, 0.5);
    for (let i = 0; i < 9; i += 1) { const x = 4 + i * 11; p.paint(shape([[x - 5, 42], [x - 5, 34 - noise(i, 1, 2) * 5], [x - 1, 36 - noise(i, 2, 2) * 6], [x + 2, 33], [x + 5, 37], [x + 5, 42]], { round: 0 }), INK.adobe, { tone: -1.3 }); }
    // 첨탑의 창
    p.paint(flat(0, 40, SIZE, 56), INK.adobe, { tone: -1, detail: (x, y) => (Math.floor(y) % 4 === 0 || Math.floor(x + (Math.floor(y / 4) % 2) * 4) % 8 === 0 ? -0.6 : 0.2) });
    for (const side of [-1, 1]) p.paint(shape([[48 + side * 27, 62], [48 + side * 27, 14], [48 + side * 18, 4], [48 + side * 10, -2], [48 + side * 60, -2], [48 + side * 60, 62]], { round: 0.1 }), INK.adobe, { tone: side < 0 ? -0.5 : -1, detail: (x, y) => (Math.floor(y) % 4 === 0 || Math.floor(x + (Math.floor(y / 4) % 2) * 4) % 8 === 0 ? -0.6 : 0.2) });
    nomad(p, 38, 60, 1.25, INK.rome, { fur: INK.iron, look: 0.8, left: [-3, -11], right: [6.8, -11] });
    soldier(p, 61, 60, 1.18, INK.sand, { look: -0.8, metal: INK.iron, left: [-6.4, -12.4] });
    for (let i = 0; i < 9; i += 1) p.paint(ellipse(48.6 + (i % 4) * 1.6 - 1.4, 45.4 - Math.floor(i / 4) * 1.3, 0.85, 0.85), INK.snow, { tone: 1.8 });
    for (const [x, y] of [[50, 51], [47, 56], [53, 59]]) p.paint(ellipse(x, y, 0.8, 0.8), INK.snow, { tone: 1.6 });
    return p;
  },
  // 검푸른 옷을 입고 성 밖에 늘어선 사람들
  blackClothes() {
    const p = gloom();
    ridge(p, INK.far, 22, 10, 3, -0.4);
    samarkand(p, 30, { blue: 0, tone: -0.4 });
    p.paint(flat(0, 32, SIZE, 64), INK.sand, { tone: -0.8, detail: (x, y) => (cloud(x, y * 1.6, 9, 2) - 0.5) * 1.8 });
    for (let i = 0; i < 9; i += 1) mourner(p, 8 + i * 10, 42 + (i % 2) * 1.6, 0.56, i % 3 ? INK.night : INK.black, { look: 0 });
    for (const [i, x] of [28, 38, 52, 74].entries()) mourner(p, x, 49 + (i % 2), 0.74, i % 2 ? INK.black : INK.night, { look: 0 });
    khatun(p, 64, 55, 1.05, INK.night, { tall: false, veil: INK.black, look: -0.8 }); tears(p, 63.6, 55, 1.05);
    for (const x of [73, 80]) person(p, x, 59, 0.66, INK.black, { hat: INK.sand, robe: true, look: -0.8 });
    standing(p, 25, 62, 0.86, INK.hide, { saddle: INK.rome, tone: 0.1 });
    hero(p, 43, 62, 1.25, { back: true, robe: true, armed: true, pose: 'down', stick: false });
    return p;
  },
  // 갈대밭에 쓰러진 왕자에게 옷을 덮어 주는 사람
  orphanPrince() {
    const p = dusk();
    ridge(p, INK.leaf, 26, 8, 6, -0.7);
    waves(p, INK.water, 25, -0.2);
    p.paint(curve([[-4, 46], [20, 42], [46, 45], [72, 41], [100, 45], [100, 100], [-4, 100]]), INK.leaf, { tone: -0.5, detail: (x, y) => (cloud(x, y * 1.6, 8, 5) - 0.5) * 2 });
    const reed = (x, y, h, lean) => p.paint(limb(x, y, 0.5, x + lean, y - h, 0.35), INK.bamboo, { tone: noise(x, 1, 4) - 0.3 }).paint(ellipse(x + lean, y - h - 1.6, 0.8, 2.4), INK.leather, { tone: 0.6 });
    for (let i = 0; i < 30; i += 1) reed(noise(i, 1, 4) * 96, 44 + noise(i, 3, 4) * 5, 17 + noise(i, 2, 4) * 10, (noise(i, 4, 4) - 0.5) * 6);
    nomad(p, 62, 57, 1.15, INK.leaf, { felt: INK.leaf, look: -0.8, left: [-7, -7.4], right: [-3, -7] });
    p.paint(limb(47, 57, 4.4, 64, 59, 3.4), INK.jochi, { tone: 0.2 }).paint(limb(66, 59, 2, 75, 60, 1.6), INK.leather, { tone: 0.2 });
    p.paint(curve([[44, 53], [52, 50.6], [62, 52], [68, 56], [68, 62], [54, 62], [44, 60]]), INK.timur, { tone: 0.4, detail: (x, y) => (Math.floor((x + y) * 0.6) % 4 === 0 ? -0.8 : 0.1) });
    sleeper(p, 38, 55, 4.6, { skin: INK.tan, hat: INK.hair, side: -1, beard: INK.hair });
    p.paint(limb(46, 60, 1.6, 35, 61.6, 1.1), INK.tan, { tone: 0.4 }).paint(limb(37, 61.4, 1.3, 40, 61, 1.3), INK.snow, { tone: 0.8 });
    for (let i = 0; i < 12; i += 1) reed(i < 6 ? 18 + i * 2.2 : 76 + (i - 6) * 2.4, 66, 24 + noise(i, 5, 4) * 8, (noise(i, 6, 4) - 0.5) * 6);
    return p;
  },
  // 해자에 떠 있는 참외와 군침을 삼키는 군사들
  melon() {
    const p = daylight();
    mudWall(p, 32, 20, { towers: [22, 74], tone: 0.2 });
    p.paint(curve([[41, 32], [41, 21], [48, 15], [55, 21], [55, 32]]), INK.leather, { tone: -0.2, detail: (x, y) => (Math.floor(x) % 3 === 0 || Math.floor(y) % 5 === 0 ? -0.8 : 0.2) });
    turban(p, 48, 13, 0.5, INK.sui, { cloth: INK.sui, cap: INK.bronze, beard: INK.hair, pose: 'raise' });
    soldier(p, 62, 12.6, 0.46, INK.sui); soldier(p, 34, 12.6, 0.46, INK.sui);
    p.paint(flat(0, 32, SIZE, 4), INK.sand, { tone: -0.2 });
    waves(p, INK.water, 35, 0.2);
    // 물 위의 참외
    for (const [x, y, r] of [[40, 41, 3], [52, 43.6, 3.6], [62, 40, 2.6]]) { p.paint(ellipse(x, y + r * 0.6, r * 1.8, r * 0.4), INK.snow, { tone: 0.6, edge: false }).paint(ellipse(x, y, r * 1.35, r * 0.95), INK.yellow, { tone: 0.6, detail: (px) => (Math.abs(((px - x) / r + 10) % 0.6) < 0.16 ? -1 : 0.2) }).paint(limb(x + r * 1.2, y - r * 0.4, 0.4, x + r * 1.7, y - r * 0.9, 0.4), INK.leaf, { tone: 0.6 }); }
    p.paint(curve([[-4, 53], [24, 50], [50, 52], [76, 50], [100, 53], [100, 100], [-4, 100]]), INK.grass, { tone: -0.1, detail: (x, y) => (cloud(x, y * 1.6, 8, 5) - 0.5) * 2 });
    soldier(p, 28, 62, 1.1, INK.timur, { look: 0.8 });
    soldier(p, 70, 61, 1.1, INK.rome, { look: -0.8, metal: INK.iron });
    groom(p, 55, 63, 1.15, { look: -0.6, left: [-1, -15.6], right: [4.6, -8] });
    tray(p, 41.5, 60, 7); p.paint(ellipse(41.5, 57.4, 4.4, 3), INK.yellow, { tone: 0.7, detail: (x) => (Math.floor(x * 1.2) % 2 ? -0.6 : 0.3) });
    return p;
  },
  // 황소 수레에 실려 가는 헤라트의 철문
  ironGates() {
    const p = daylight();
    mudWall(p, 34, 20, { towers: [24, 72], tone: 0.1 });
    // 문이 사라진 자리
    p.paint(curve([[38, 34], [38, 24], [41, 20], [48, 17], [55, 20], [58, 24], [58, 34]]), INK.far, { tone: 1.8 }); adobe(p, 45, 34, 0.5, 0.1, true); poplar(p, 54, 34, 13, 0.1);
    p.paint(flat(0, 34, SIZE, 62), INK.sand, { tone: -0.2, detail: (x, y) => (cloud(x, y * 1.6, 9, 6) - 0.5) * 1.8 });
    turban(p, 30, 44, 0.72, INK.iran, { cap: INK.iran, beard: INK.hair, look: 0.8, pose: 'fold' });
    for (const x of [70, 78]) worker(p, x, 44, 0.66, x === 70 ? INK.leaf : INK.water, { look: -0.8 });
    ox(p, 78, 60, 0.92, INK.cream); ox(p, 67, 62, 1, INK.leather);
    cart(p, 38, 62, 1.15);
    p.paint(shape([[24, 53], [27, 31], [51, 31], [54, 53]], { round: 0 }), INK.iron, { tone: 0.3, detail: (x, y) => (Math.abs(x - 39) < 0.7 ? -1.6 : (Math.floor(x) % 5 === 0 && Math.floor(y) % 4 === 0) ? 1.8 : (Math.floor(y - 31) % 8 === 0 ? -0.8 : 0.1)) });
    for (const x of [33, 45]) p.paint(curve([[x - 4, 48], [x - 4, 40], [x, 36], [x + 4, 40], [x + 4, 48]]), INK.bronze, { tone: 0.6, detail: (px, py) => tiles(px, py, 3) }).paint(ellipse(x + (x < 39 ? 5 : -5) * 0.7, 45, 1, 1.4), INK.bronze, { tone: 1.2 });
    groom(p, 19, 62, 1.02, { look: 0.8, right: [6.4, -14] });
    return p;
  },
  // 밤, 빈 성문에서 못을 뽑는 사람들. 도시에는 불빛이 없다.
  nails() {
    const p = starry();
    ridge(p, INK.night, 30, 8, 5, 0.3);
    for (let i = 0; i < 10; i += 1) adobe(p, 5 + i * 10, 34 - noise(i, 1, 6) * 3, 0.46, -1.4, i % 3 === 0);
    p.paint(flat(0, 34, SIZE, 62), INK.sand, { tone: -1.3, detail: (x, y) => (cloud(x, y * 1.6, 9, 6) - 0.5) * 1.6 + 1.2 - Math.hypot(x - 62, (y - 50) * 1.6) / 24 });
    // 떼어 낸 나무 문짝
    for (const [x, w] of [[33, 13], [50, 13]]) { p.paint(shape([[x - w / 2, 60], [x - w / 2 + 2, 24], [x + w / 2 + 1, 24], [x + w / 2, 60]], { round: 0 }), INK.leather, { tone: -0.2, detail: (px) => (Math.floor(px) % 4 === 0 ? -0.8 : 0.1) }); for (let r = 0; r < 6; r += 1) for (let k = 0; k < 3; k += 1) { const hole = (r + k + x) % 3 !== 0; p.paint(ellipse(x - 3.4 + k * 4, 28.6 + r * 5.6, 0.95, 0.95), hole ? INK.black : INK.bronze, { tone: hole ? 0 : 1 }); } }
    worker(p, 62, 60, 1.1, INK.leaf, { look: -0.8, left: [-6.6, -13.6], right: [-2, -12] }); p.paint(limb(52, 43.6, 0.8, 60, 46.6, 0.9), INK.iron, { tone: 1 });
    kneeler(p, 74, 61, 1, INK.leather, { side: -1 });
    p.paint(curve([[60, 63], [61, 59.4], [66, 58], [71, 59.4], [72, 63]]), INK.iron, { tone: 0.4, detail: (x, y) => (noise(Math.floor(x * 1.8), Math.floor(y * 1.8), 3) - 0.4) * 3 });
    groom(p, 24, 62, 1.12, { back: true });
    p.paint(limb(82, 60, 0.8, 82, 36, 0.8), INK.leather); flame(p, 82, 38, 0.42);
    return p;
  },
  // 둥글게 좁혀 드는 사냥 고리와 사슬 갑옷을 바치는 왕
  ringHunt() {
    const p = daylight();
    snowPeaks(p, 26, 6);
    field(p, 25, INK.grass, -0.1);
    for (let i = 0; i < 17; i += 1) { const a = Math.PI * (1 + i / 16); const [x, y] = [48 + Math.cos(a) * 43, 40 + Math.sin(a) * 11]; person(p, x, y + 2, 0.36, i % 2 ? INK.timur : INK.rome, { hat: INK.steel, spear: true }); }
    for (const [x, y, s] of [[34, 38, 0.36], [48, 36, 0.4], [60, 39, 0.36], [42, 42, 0.42], [54, 43, 0.4]]) deer(p, x, y, s, INK.ginger, { run: true });
    hero(p, 32, 61, 1.22, { look: 0.8, right: [6.6, -13], age: 0, stick: true });
    // 갑옷을 받쳐 든 왕
    person(p, 65, 61, 1.2, INK.georgia, { skin: INK.pale, hat: INK.hair, robe: true, look: -0.8, left: [-5.6, -12.6], right: [-1.4, -11.6], wear: collar(65, 61, 1.2, INK.snow) });
    bristle(p, 65, 61, 1.2, INK.hair, 0.8); p.paint(shape([[60.4, 34], [60.4, 29.6], [62.6, 32], [65, 28.6], [67.4, 32], [69.6, 29.6], [69.6, 34]], { round: 0.1 }), INK.bronze, { tone: 1 });
    p.paint(curve([[52, 44], [57, 42], [64, 45], [63, 48], [61, 47.6], [61.4, 57], [53, 57], [54, 48], [51.4, 48]]), INK.steel, { tone: 0.4, detail: (x, y) => ((Math.floor(x * 1.6) + Math.floor(y * 1.6)) % 2 ? -0.8 : 0.4) });
    return p;
  },
  // 눈 덮인 빈 거리. 대장장이의 북과 발자국만 남았다.
  isfahan() {
    const p = gloom();
    ridge(p, INK.rock, 22, 10, 7, -0.4);
    for (let i = 0; i < 9; i += 1) adobe(p, 4 + i * 11, 32 - (i % 2) * 3, 0.62, -0.5, i % 3 === 1);
    blueDome(p, 60, 27, 0.62, { tone: -0.7 }); minaret(p, 43, 29, 24, 1.5, -0.6);
    for (let i = 0; i < 9; i += 1) p.paint(limb(-2 + i * 11, 26.4 - (i % 2) * 3, 0.8, 8 + i * 11, 26.4 - (i % 2) * 3, 0.8), INK.snow, { tone: 0.2 });
    snowField(p, 32);
    for (const side of [-1, 1]) { const at = (d) => 48 + side * d; p.paint(shape([[at(22), 38], [at(22), 16], [at(52), 8], [at(52), 74], [at(32), 60]], { round: 0 }), INK.adobe, { tone: side < 0 ? -0.6 : -1, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.5 : 0) }); p.paint(limb(at(22), 15.4, 1, at(52), 7.4, 1), INK.snow, { tone: 0.3 }).paint(shape([[at(29), 50], [at(29), 27], [at(36), 25], [at(36), 56]], { round: 0 }), INK.black, { tone: 0 }); }
    // 골목 밖으로 이어지다 끊긴 발자국
    for (let i = 0; i < 13; i += 1) { const t = i / 12; p.paint(ellipse(50 + Math.sin(t * 3) * 9 + (i % 2 ? 1.5 : -1.5) * (1.3 - t * 0.8), 62 - t * 24, 1.3 - t * 0.7, 1.7 - t), INK.roof, { tone: -0.2, edge: false }); }
    // 엎어진 북
    p.paint(ellipse(35, 62, 9, 1.8), INK.roof, { tone: 0.2, edge: false });
    p.paint(curve([[28, 60], [27, 53], [31, 49], [39, 48], [42, 54], [40, 61], [33, 62]]), INK.leather, { tone: 0.3, detail: (x, y) => (Math.floor((x + y) * 0.7) % 4 === 0 ? 0.9 : -0.1) }).paint(ellipse(40.4, 54.6, 2.6, 6.4, 10), INK.cream, { tone: 0.5 }).paint(limb(46, 61, 0.6, 53, 58.6, 0.6), INK.leather, { tone: 0.8 }).paint(ellipse(53.4, 58.4, 1.2, 1.2), INK.leather, { tone: 1 });
    p.paint(limb(28, 49.6, 0.9, 38, 47.6, 0.9), INK.snow, { tone: 0.6 });
    flakes(p, 60, 5);
    return p;
  },
  // 장미가 핀 시라즈의 정원, 헌 옷을 입은 시인
  hafiz() {
    const p = daylight();
    ridge(p, INK.far, 24, 9, 4, 0.2);
    p.paint(flat(0, 24, SIZE, 14), INK.adobe, { tone: 0.1, detail: (x, y) => (Math.floor(y) % 4 === 0 ? -0.4 : 0.1) });
    blueDome(p, 68, 26, 0.5, { tone: 0.2 });
    field(p, 36, INK.grass, 0.1);
    for (const x of [17, 27, 58, 82]) poplar(p, x, 42, 32, -0.4);
    p.paint(shape([[43, 40], [53, 40], [58, 58], [38, 58]], { round: 0 }), INK.water, { tone: 0.4, detail: (x, y) => (Math.floor(y + Math.sin(x / 3)) % 4 === 0 ? 0.9 : 0) });
    for (let i = 0; i < 30; i += 1) { const [x, y] = [i % 2 ? 18 + noise(i, 1, 4) * 20 : 60 + noise(i, 1, 4) * 22, 40 + noise(i, 2, 4) * 7]; p.paint(ellipse(x, y + 1, 1.8, 1.3), INK.leaf, { tone: -0.2 }).paint(ellipse(x, y, 1.1, 1.1), i % 3 ? INK.rome : INK.georgia, { tone: 0.9 }); }
    cushion(p, 33, 61, 12, INK.timur);
    hero(p, 33, 56, 1.2, { sit: true, age: 1, look: 0.8, right: [6, -13] });
    // 기운 자리가 있는 겉옷
    scholar(p, 65, 61, 1.2, INK.sand, { beard: INK.snow, long: 2, cap: INK.leaf, cloth: INK.cream, look: -0.8, pose: 'open', trim: INK.adobe });
    for (const [x, y, ink] of [[61, 53, INK.leaf], [68, 56, INK.adobe], [66, 48.6, INK.water]]) p.paint(shape([[x - 1.6, y - 1.6], [x + 1.6, y - 1.4], [x + 1.4, y + 1.6], [x - 1.4, y + 1.4]], { round: 0.1 }), ink, { tone: 0.4 });
    return p;
  },
  // 끝없는 초원에 돌탑을 쌓는 군사들
  longNorth() {
    const p = sky(INK.far, (y) => 1 + y / 20);
    for (const [x, y, w] of [[26, 9, 9], [36, 11, 11], [62, 15, 12], [74, 13, 8], [18, 21, 8]]) p.paint(ellipse(x, y, w, 1.3), INK.far, { tone: 2, edge: false });
    p.paint(ellipse(74, 31, 8, 3), INK.dawn, { tone: 2.4, edge: false });
    p.paint(flat(0, 31, SIZE, 65), INK.bamboo, { tone: 0, detail: (x, y) => (cloud(x * 0.4, y * 2.6, 9, 5) - 0.5) * 2 + (y < 36 ? 0.5 : 0) });
    for (let i = 0; i < 15; i += 1) p.paint(limb(4 + i * 6, 36 + (i % 3), 0.5, 4 + i * 6, 34 + (i % 3), 0.5), i % 3 ? INK.timur : INK.leather, { tone: 0, edge: false });
    grazing(p, 24, 47, 0.62, INK.hide); grazing(p, 80, 46, 0.6, INK.horse);
    stones(p, 50, 56, 12, 22, 3);
    p.paint(shape([[43, 54], [44, 38], [56, 38], [57, 54]], { round: 0.1 }), INK.stone, { tone: 0.7, detail: (x, y) => (Math.floor(y * 0.9) % 3 === 0 && Math.abs(x - 50) < 5 && noise(Math.floor(x * 1.2), Math.floor(y), 5) > 0.3 ? -1.8 : 0) });
    kneeler(p, 66, 60, 1.05, INK.water, { side: -1, hat: INK.snow }); p.paint(limb(58.6, 49, 0.5, 61.6, 51.4, 0.6), INK.iron, { tone: 1 });
    hero(p, 31, 61, 1.22, { age: 1, look: 0.8, right: [6.6, -14] });
    soldier(p, 79, 62, 0.95, INK.timur, { look: -0.8, left: [-2.4, -11], right: [2.4, -11] }); p.paint(ellipse(79, 52, 3.4, 2.4), INK.stone, { tone: 0.4 });
    return p;
  },
  // 볼가강 가의 잔치
  volgaFeast() {
    const p = dusk();
    ridge(p, INK.leaf, 24, 7, 4, -0.6);
    waves(p, INK.water, 23, 0.3);
    field(p, 32, INK.grass, -0.1);
    for (const [x, y, s, ink] of [[18, 42, 0.56, INK.timur], [80, 42, 0.56, INK.rome], [38, 38, 0.38, INK.leaf], [62, 38, 0.38, INK.jin]]) ger(p, x, y, s, ink, 0.1);
    for (const [x, ink] of [[26, INK.water], [33, INK.rome], [66, INK.leaf], [73, INK.sand]]) nomad(p, x, 48, 0.7, ink, { sit: true, felt: ink, look: x < 48 ? 0.8 : -0.8, right: [4, -12] });
    p.paint(limb(43, 48, 1, 53, 47, 1), INK.leather, { tone: 0.2 }); flame(p, 48, 47, 0.6);
    carpet(p, 49, 32, INK.rome);
    cushion(p, 35, 61, 11, INK.timur); cushion(p, 63, 61, 11, INK.yellow);
    hero(p, 35, 56, 1.18, { sit: true, age: 1, look: 0.8, right: [6, -13.4] }); goblet(p, 42.4, 47.6, 1);
    khatun(p, 62, 61, 1.06, INK.rome, { look: -0.8 });
    tray(p, 48.6, 59, 6.4); goblet(p, 45.6, 58.6, 0.8); goblet(p, 51.6, 58.6, 0.8); for (const x of [47.4, 49.4]) p.paint(ellipse(x, 57.4, 1.4, 1.2), INK.rome, { tone: 0.8 });
    return p;
  },
  // 흰 성의 바위 아래, 상으로 받은 짐더미 앞의 아크부가
  climber() {
    const p = daylight();
    p.paint(curve([[6, 40], [14, 24], [28, 13], [44, 9], [62, 11], [78, 20], [90, 40]]), INK.cream, { tone: 0.1, detail: (x, y) => (cloud(x * 1.6, y * 0.5, 9, 4) - 0.5) * 2.8 });
    mudWall(p, 13, 4, { from: 30, to: 66, towers: [34, 48, 62], tone: 0.4, ink: INK.stone });
    p.line(INK.leather, 3, 40, 14, 38, 38, 0.6);
    field(p, 38, INK.sand, 0);
    camel(p, 74, 56, 0.86, { load: INK.timur, humps: 2 });
    standing(p, 23, 52, 0.62, INK.iron, { saddle: INK.rome });
    // 비단과 은, 접은 천막
    for (const [x, y, ink] of [[56, 60, INK.rome], [63, 60, INK.leaf], [59.6, 56, INK.yellow], [66, 56.4, INK.water], [62.6, 52.4, INK.georgia]]) p.paint(limb(x - 3, y, 2.1, x + 3, y, 2.1), ink, { tone: 0.5, detail: (px) => (Math.floor(px) % 3 === 0 ? -0.6 : 0.2) }).paint(ellipse(x + 3.6, y, 1.1, 1.8), INK.cream, { tone: 0.8 });
    p.paint(curve([[70, 62], [71, 57], [76, 55], [81, 57], [82, 62]]), INK.silver, { tone: 0.8, detail: (x, y) => (noise(Math.floor(x), Math.floor(y), 6) - 0.5) * 2 });
    nomad(p, 41, 61, 1.28, INK.sand, { felt: INK.leather, look: 0.8, left: [-3, -17.6], right: [3.2, -17.6] });
    soldier(p, 25, 62, 1.05, INK.timur, { look: 0.8, right: [6.6, -13] });
    return p;
  },
  // 등불 켠 정원, 칼자국 난 금빛 투구
  wineOfShiraz() {
    const p = starry();
    for (const x of [16, 26, 70, 80]) poplar(p, x, 38, 32, -1);
    p.paint(flat(0, 27, SIZE, 12), INK.adobe, { tone: -0.9 }); portal(p, 48, 38, 0.72, { tone: -0.6, towers: false, dark: INK.dawn });
    field(p, 37, INK.grass, -0.9);
    for (const [x, y] of [[22, 26], [35, 24], [61, 24], [74, 26]]) p.paint(ellipse(x, y, 1.6, 2.2), INK.dawn, { tone: 2.8 });
    for (const [x, ink] of [[22, INK.leaf], [30, INK.water], [68, INK.rome], [76, INK.sand]]) nomad(p, x, 47, 0.66, ink, { sit: true, felt: ink });
    carpet(p, 48, 33, INK.leaf);
    for (const [x, y] of [[30, 58], [66, 56]]) goblet(p, x, y, 1);
    p.paint(curve([[70, 58], [68, 53], [70.4, 49.6], [70.4, 46], [73, 46], [73, 49.6], [75.4, 53], [73.6, 58]]), INK.rome, { tone: 0.6 });
    // 받침 위의 투구
    p.paint(limb(46, 61, 1, 46, 49, 0.8), INK.leather, { tone: 0.5 }).paint(flat(40, 60, 12, 2, -0.2), INK.leather, { tone: 0.7 });
    khud(p, 46, 78, 1.35, { metal: INK.bronze, plume: INK.snow });
    for (const [x, y] of [[43.4, 40], [47, 38.6]]) p.line(INK.black, 0, x, y, x + 2.6, y + 7, 0.6);
    turban(p, 61, 62, 1.15, INK.jochi, { look: -0.8, cloth: INK.cream, cap: INK.jochi, left: [-3.4, -12], right: [3, -9.6], plume: null });
    p.paint(limb(59.5, 41.6, 0.4, 62.5, 41.6, 0.4), INK.hair, { tone: 0.4, edge: false });
    hero(p, 29, 57, 1.05, { sit: true, age: 1, look: 0.8 });
    return p;
  },
  // 눈 오는 밤 마구간에서 말의 목을 쓰다듬는 티무르
  sonsArrow() {
    const p = new Pixels();
    p.paint(FULL, INK.leather, { tone: -1.2, detail: (x, y) => (Math.floor(x) % 9 === 0 ? -0.8 : 0) + 1.4 - Math.hypot(x - 48, y - 26) / 24 });
    p.paint(flat(66, 8, 22, 40), INK.night, { tone: 0 }); for (let i = 0; i < 26; i += 1) p.dot(INK.snow, 4, 66 + noise(i, 1, 4) * 21, 8 + noise(i, 2, 4) * 38, 1, 1); p.paint(flat(66, 43, 22, 6), INK.snow, { tone: 0.2 });
    for (const x of [14, 65, 89]) p.paint(limb(x, 0, 1.8, x, 52, 2), INK.leather, { tone: 0 });
    p.paint(limb(0, 5, 2, 96, 5, 2), INK.leather, { tone: 0.2 }).paint(limb(14, 38, 1.2, 40, 38, 1.2), INK.leather, { tone: -0.2 });
    p.paint(flat(0, 49, SIZE, 47), INK.sand, { tone: -0.8, detail: (x, y) => (noise(Math.floor(x * 0.7), Math.floor(y * 1.8), 4) - 0.5) * 2.4 });
    p.paint(limb(48, 5, 0.4, 48, 11, 0.4), INK.iron).paint(ellipse(48, 15, 3, 4), INK.dawn, { tone: 2.8 }).paint(flat(45.4, 10, 5.2, 1.6), INK.bronze, { tone: 0.8 });
    horseBody(p, 32, 61, 1.4, INK.hide, { tone: -0.1 }); horseHead(p, 32, 61, 1.4, INK.hide, { tone: 0.1, neck: [6.6, -9.6], head: [11, -14.6] });
    hero(p, 59, 61, 1.28, { age: 1, look: -0.8, stick: false, left: [-8.4, -15.4], right: [-3.4, -10.4] });
    groom(p, 78, 62, 0.95, { age: 1, look: -0.8, pose: 'fold' });
    return p;
  },
  // 비계를 두르고 푸른 타일을 붙이는 돔
  blueDomes() {
    const p = daylight();
    for (let i = 0; i < 16; i += 1) adobe(p, 2 + i * 6.4, 36 - noise(i, 1, 5) * 4, 0.42, -0.1, noise(i, 2, 5) > 0.6);
    portal(p, 24, 38, 0.72, { tone: 0.1 });
    blueDome(p, 60, 40, 1.25, { tone: 0.2 });
    // 비계
    for (const x of [44, 52, 68, 76]) p.paint(limb(x, 42, 0.6, x, 8, 0.6), INK.leather, { tone: 0.6 });
    for (const y of [12, 22, 32]) p.paint(flat(42, y, y === 12 ? 36 : 11, 1.2, -0.2), INK.leather, { tone: 0.8 });
    for (const y of [22, 32]) p.paint(flat(67, y, 11, 1.2, -0.2), INK.leather, { tone: 0.8 });
    for (const [x, y, ink] of [[47, 32, INK.leaf], [73, 22, INK.rome], [48, 22, INK.water], [72, 32, INK.sand]]) worker(p, x, y, 0.36, ink, { back: true });
    paving(p, 40, INK.sand, 0);
    // 타일을 나르는 장인
    turban(p, 60, 60, 1.18, INK.iran, { cloth: INK.sand, cap: INK.iran, beard: INK.hair, look: -0.2, left: [-3, -11.6], right: [3, -11.6] });
    for (let i = 0; i < 3; i += 1) p.paint(flat(54.6, 47.4 - i * 1.8, 11, 1.6), INK.timur, { tone: 0.4 + i * 0.4 });
    hero(p, 34, 61, 1.25, { age: 1, look: 0.6, right: [6.4, -16] });
    worker(p, 77, 61, 1, INK.leaf, { look: -0.8 });
    return p;
  },
  // 눈 덮인 벼랑에서 밧줄로 내려오는 널판
  ropes() {
    const p = sky(INK.far, (y) => 1.8 + y / 40);
    snowPeaks(p, 40, 7);
    p.paint(shape([[-4, -4], [27, -4], [30, 12], [25, 26], [29, 42], [23, 56], [30, 70], [28, 100], [-4, 100]], { round: 0.2 }), INK.snow, { tone: 0.1, detail: (x, y) => (cloud(x * 1.8, y * 0.6, 8, 3) - 0.5) * 2.6 });
    p.paint(shape([[27, 10], [82, 6], [100, 6], [100, -4], [26, -4]], { round: 0 }), INK.far, { tone: 1.6, edge: false });
    p.paint(shape([[-4, 14], [34, 12], [36, 17], [28, 20], [-4, 22]], { round: 0.2 }), INK.snow, { tone: 0.7 });
    for (const [x, ink] of [[20, INK.timur], [29, INK.rome]]) soldier(p, x, 15, 0.52, ink, { look: 0.8, right: [6, -10] });
    for (const dx of [-7, 7]) p.paint(limb(34, 11, 0.35, 48 + dx, 48, 0.4), INK.sand, { tone: 0.6 });
    // 고리를 단 널판에 앉은 임금
    hero(p, 48, 50, 1.15, { sit: true, age: 1, look: 0.4, left: [-6, -12], right: [6, -12] });
    p.paint(flat(38.6, 50.4, 19, 2, -0.2), INK.leather, { tone: 0.7 }); for (const x of [41, 55]) p.paint(ellipse(x, 50, 1.2, 1.2), INK.iron, { tone: 1 });
    // 배에 띠를 두른 말
    p.paint(limb(33, 11, 0.35, 74, 29, 0.4), INK.sand, { tone: 0.6 });
    horseBody(p, 73, 42, 0.72, INK.horse); horseHead(p, 73, 42, 0.72, INK.horse); p.paint(limb(73, 31, 1.3, 73, 38, 1.4), INK.sand, { tone: 0.6 });
    p.paint(curve([[-4, 66], [24, 62], [50, 65], [76, 61], [100, 64], [100, 100], [-4, 100]]), INK.snow, { tone: 0.3, detail: (x, y) => (cloud(x, y * 1.6, 9, 5) - 0.5) * 1.8 });
    groom(p, 66, 64, 0.95, { age: 1, look: 0.4, right: [5, -20], left: [-4, -19] });
    flakes(p, 26, 4);
    return p;
  },
  // 밤, 말들의 눈을 가리고 돌아앉은 사람들
  hundredThousand() {
    const p = sky(INK.night, (y) => y / 40);
    for (let i = 0; i < 9; i += 1) p.paint(shape([[2 + i * 11.5, 24 + (i % 2) * 2], [8 + i * 11.5, 34], [-4 + i * 11.5, 34]], { round: 0.2 }), INK.leather, { tone: -1.4 });
    p.paint(flat(0, 33, SIZE, 63), INK.sand, { tone: -1.5, detail: (x, y) => (cloud(x, y * 1.6, 9, 6) - 0.5) * 1.6 + 1.3 - Math.hypot(x - 46, (y - 56) * 1.4) / 26 });
    for (const [x, y, s, coat] of [[24, 50, 0.86, INK.hide], [66, 50, 0.95, INK.horse]]) { standing(p, x, y, s, coat, { tone: -0.5 }); p.paint(limb(x + 11.4 * s, y - 18.6 * s, 1.35 * s, x + 14 * s, y - 16.6 * s, 1.3 * s), INK.cream, { tone: 0.3 }); }
    scholar(p, 45, 58, 1.15, INK.timur, { sit: true, lift: 6.4, beard: INK.iron, long: 1, cloth: INK.cream, left: [-1.7, -19.4], right: [1.7, -19.4] });
    groom(p, 62, 62, 1.18, { age: 1, back: true, pose: 'down' });
    p.paint(limb(28, 60.6, 1, 36, 60, 1), INK.leather, { tone: 0 }); flame(p, 32, 59.6, 0.36);
    return p;
  },
  // 무릎 꿇은 코끼리와 연기 오르는 델리
  threeDays() {
    const p = dusk();
    for (const [x, s] of [[24, 0.7], [66, 0.8], [80, 0.6]]) smoke(p, x, 28, s, -0.6);
    mudWall(p, 34, 14, { towers: [14, 82], ink: INK.terracotta, tone: -0.1 });
    p.paint(shape([[62, 24], [64, 2], [68, 2], [70, 24]], { round: 0.1 }), INK.terracotta, { tone: 0, detail: (x, y) => (Math.floor(y) % 5 === 0 ? 1 : Math.floor(x * 1.4) % 2 ? -0.5 : 0.1) });
    p.paint(flat(37, 15, 18, 19), INK.terracotta, { tone: 0.3 }).paint(curve([[41, 34], [41, 24], [46, 18], [51, 24], [51, 34]]), INK.black, { tone: 0.4 }).paint(flat(36, 13.6, 20, 2), INK.cream, { tone: 0.3 });
    p.paint(flat(0, 34, SIZE, 62), INK.sand, { tone: -0.5, detail: (x, y) => (cloud(x, y * 1.6, 9, 6) - 0.5) * 1.8 });
    // 앞다리를 꿇은 코끼리
    elephant(p, 61, 56, 0.92, { cloth: INK.sui, tone: -0.1 });
    p.paint(curve([[44, 62], [44, 57], [58, 54], [80, 55], [83, 62], [64, 66]]), INK.sand, { tone: -0.1, edge: false, detail: (x, y) => (cloud(x, y * 1.6, 9, 6) - 0.5) * 1.8 });
    p.paint(ellipse(52, 47, 0.8, 1.6), INK.far, { tone: 2, edge: false });
    soldier(p, 38, 61, 1.12, INK.timur, { look: 0.8, beard: null, pose: 'down' });
    scholar(p, 24, 61, 1.08, INK.timur, { beard: INK.iron, long: 1, look: 0.8, left: [-2.6, -11], right: [3, -10.6] }); paper(p, 24, 47.6, 7, 6);
    return p;
  },
  // 코끼리가 돌을 끄는 큰 사원의 공사장
  mosque() {
    const p = daylight();
    ridge(p, INK.far, 28, 8, 3, 0.1);
    blueDome(p, 70, 36, 0.86, { tone: 0.1 });
    portal(p, 42, 38, 1, { tone: 0.2 });
    // 아직 쌓는 벽
    p.paint(shape([[2, 38], [2, 24], [12, 24], [12, 28], [20, 28], [20, 38]], { round: 0 }), INK.sand, { tone: 0 });
    for (const x of [6, 14]) p.paint(limb(x, 38, 0.5, x, 16, 0.5), INK.leather, { tone: 0.6 }); p.paint(flat(4, 20, 14, 1.2), INK.leather, { tone: 0.8 });
    paving(p, 38, INK.sand, 0);
    for (const [x, y] of [[62, 44], [74, 43], [84, 44]]) worker(p, x, y, 0.56, x === 74 ? INK.leaf : INK.tribe);
    elephant(p, 30, 59, 0.98, { cloth: INK.sui });
    // 가마를 탄 임금
    hero(p, 63, 49, 0.98, { sit: true, age: 2, look: -0.8, right: [-1, -10], left: [-6, -12] });
    p.paint(flat(53, 48, 20, 3, -0.2), INK.rome, { tone: 0.4 }).paint(limb(47, 51.4, 0.8, 80, 51.4, 0.8), INK.leather, { tone: 0.7 });
    for (const x of [50, 76]) worker(p, x, 62, 0.92, x === 50 ? INK.leaf : INK.water, { left: [-3, -14.4], right: [3, -14.4] });
    for (const [x, y] of [[58, 55], [55.6, 58]]) p.paint(ellipse(x, y, 0.9, 0.7), INK.yellow, { tone: 1.4 });
    return p;
  },
  // 바예지트의 편지를 읽는 천막 안
  twoLetters() {
    const p = trellis({ felt: INK.timur, floor: INK.rome });
    tug(p, 20, 50, 42); pennant(p, 74, 50, 40, INK.osman);
    cushion(p, 37, 61, 13, INK.timur);
    hero(p, 37, 55, 1.25, { sit: true, age: 2, look: 0.8, left: [-3, -11.4], right: [4.6, -12] });
    paper(p, 41.6, 47, 9, 8); p.paint(ellipse(44.6, 51.4, 1.3, 1.3), INK.osman, { tone: 0.8 });
    turban(p, 24, 53, 0.82, INK.leather, { cloth: INK.black, cap: INK.leather, beard: INK.hair, look: 0.8, pose: 'fold' });
    turban(p, 64, 61, 1.18, INK.osman, { beard: INK.hair, look: -0.8, plume: INK.rome, pose: 'open' });
    return p;
  },
  // 해 저무는 시바스. 삽이 꽂힌 새 흙과 엎드린 어른들
  wells() {
    const p = gloom();
    ridge(p, INK.rock, 26, 12, 8, -0.8);
    mudWall(p, 32, 12, { towers: [18, 42, 66, 88], ink: INK.stone, tone: -0.5 }); p.paint(shape([[50, 32], [48, 24], [53, 27], [56, 20], [60, 25], [60, 32]], { round: 0 }), INK.rock, { tone: -1 });
    mud(p, 32, -0.6);
    // 덮인 흙
    for (const [x, y, w] of [[60, 40, 12], [80, 42, 9], [68, 49, 15]]) p.paint(curve([[x - w, y + 2], [x - w * 0.7, y - 1.4], [x, y - 3], [x + w * 0.7, y - 1.2], [x + w, y + 2]]), INK.adobe, { tone: -0.7, detail: (px, py) => (cloud(px * 2, py * 2, 5, 4) - 0.5) * 2.6 });
    for (const [x, y] of [[57, 42], [76, 49]]) p.paint(limb(x, y, 0.6, x + 2.4, y - 15, 0.6), INK.leather, { tone: 0.7 }).paint(limb(x + 1, y - 15.4, 0.6, x + 4, y - 14.6, 0.6), INK.leather, { tone: 0.8 }).paint(shape([[x - 1.8, y - 3], [x + 2, y - 2.6], [x + 1, y + 2], [x - 1.4, y + 2]], { round: 0.3 }), INK.iron, { tone: 0.6 });
    // 빈 투구와 방패
    khud(p, 70, 74.4, 0.86, { metal: INK.iron, band: INK.georgia, mail: false });
    p.paint(ellipse(58, 56.6, 5, 2.4), INK.georgia, { tone: -0.2 }).paint(ellipse(58, 56.2, 1.2, 0.8), INK.steel, { tone: 0.8 });
    kneeler(p, 32, 60, 1.05, INK.water, { side: 1, hat: INK.snow }); kneeler(p, 23, 54, 0.86, INK.leaf, { side: 1, hat: INK.snow });
    groom(p, 45, 60, 1.18, { age: 1, back: true, pose: 'down' });
    return p;
  },
  // 알레포 성채에서 학자들에게 묻는 티무르
  scholars() {
    const p = new Pixels();
    const stripe = (x, y) => (Math.floor(y / 4) % 2 ? 0.7 : -0.7) + (Math.floor(x + (Math.floor(y / 4) % 2) * 5) % 11 === 0 ? -0.6 : 0);
    p.paint(FULL, INK.stone, { tone: -0.7, detail: stripe });
    for (const x of [20, 48, 76]) p.paint(curve([[x - 10, 50], [x - 10, 24], [x - 7, 14], [x, 8], [x + 7, 14], [x + 10, 24], [x + 10, 50]]), INK.stone, { tone: 0.4, detail: stripe }).paint(curve([[x - 7.6, 50], [x - 7.6, 25], [x - 5, 17], [x, 12], [x + 5, 17], [x + 7.6, 25], [x + 7.6, 50]]), x === 48 ? INK.far : INK.leather, { tone: x === 48 ? 1.2 : -1 });
    smoke(p, 48, 48, 0.7, -0.4);
    paving(p, 50, INK.sand, -0.2);
    carpet(p, 48, 21, INK.timur, 32);
    cushion(p, 31, 60, 13, INK.rome);
    hero(p, 31, 54, 1.22, { sit: true, age: 2, look: 0.8, right: [6.6, -13] });
    soldier(p, 19, 52, 0.84, INK.timur, { spear: true, look: 0.8 });
    for (const [x, y, s, ink, beard] of [[73, 53, 0.92, INK.water, INK.iron], [79, 61, 1.05, INK.leather, INK.snow]]) scholar(p, x, y - 4, s, ink, { sit: true, lift: 6.4, beard, long: 1, look: -0.8 });
    scholar(p, 60, 57, 1.18, INK.leaf, { sit: true, lift: 6.4, cap: INK.leaf, beard: INK.hair, long: 1.4, look: -0.8, left: [-5.6, -12], right: [3, -9] });
    return p;
  },
  // 고기가 산처럼 쌓인 상을 두고 마주 앉은 이븐 할둔
  ibnKhaldun() {
    const p = trellis({ felt: INK.rome, floor: INK.leaf });
    for (const [x, ink] of [[21, INK.water], [48, INK.sand], [75, INK.leather]]) scholar(p, x, 48, 0.76, ink, { sit: true, lift: 6.4, beard: x === 48 ? INK.hair : INK.iron, look: 0 });
    carpet(p, 50, 33, INK.water);
    cushion(p, 31, 61, 12, INK.timur);
    hero(p, 31, 55, 1.22, { sit: true, age: 2, look: 0.8, left: [-3, -9], right: [4, -10] });
    // 북아프리카 겉옷을 입은 노인
    person(p, 66, 55, 1.22, INK.snow, { sit: true, skin: INK.tan, hat: INK.cream, look: -0.8, left: [-5.6, -13], right: [3, -9], boots: INK.leather });
    p.paint(curve([[60.6, 45], [60, 38], [62.4, 32.6], [66, 30.6], [69.6, 32.6], [72, 38], [71.4, 45], [70, 38.6], [66, 34.4], [62, 38.6]]), INK.snow, { tone: 0.6, detail: (x) => (Math.floor(x) % 3 === 0 ? -0.6 : 0.1) });
    bristle(p, 66, 62.8, 1.22, INK.snow, 2);
    tray(p, 48.6, 59.6, 9.4);
    for (let i = 0; i < 13; i += 1) { const r = i < 6 ? 0 : i < 10 ? 1 : 2; const k = i < 6 ? i - 2.5 : i < 10 ? i - 7.5 : i - 11; p.paint(ellipse(48.6 + k * 2.6, 57.6 - r * 2.6, 1.9, 1.6), i % 3 === 1 ? INK.terracotta : INK.leather, { tone: 0.7 + noise(i, 1, 2) * 0.6 }); }
    p.paint(limb(58.4, 47.6, 0.8, 55, 45.6, 0.5), INK.cream, { tone: 1 }).paint(ellipse(58.4, 46.6, 1.8, 1.5), INK.leather, { tone: 1 });
    return p;
  },
  // 불타는 다마스쿠스를 돌아보는 아이
  burning() {
    const p = sky(INK.jin, (y) => 0.2 + y / 26);
    for (const [x, s] of [[24, 1], [44, 1.1], [62, 1], [80, 0.9]]) smoke(p, x, 30, s, -1);
    for (let i = 0; i < 15; i += 1) { const x = 3 + i * 6.8; p.paint(flat(x - 4, 30 - noise(i, 1, 7) * 6, 7.4, 10), INK.adobe, { tone: -1.6 }); if (i % 2) p.dot(INK.dawn, 3, x - 1, 32 - noise(i, 1, 7) * 5, 1.4, 1.8); }
    blueDome(p, 52, 35, 0.95, { ink: INK.roof, base: INK.adobe, tone: -1 });
    p.paint(flat(66, 6, 5.4, 30), INK.cream, { tone: 0.3, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -0.7 : 0.1) }).paint(flat(65, 12, 7.4, 1.6), INK.cream, { tone: 0.8 }).paint(shape([[66, 6.4], [68.7, -1], [71.4, 6.4]], { round: 0.1 }), INK.cream, { tone: 0.6 });
    for (const [x, y, s] of [[18, 35, 0.7], [33, 34, 0.8], [44, 22, 0.6], [52, 13, 0.5], [59, 32, 0.6], [80, 35, 0.8]]) flame(p, x, y, s);
    p.paint(flat(0, 37, SIZE, 59), INK.sand, { tone: -1, detail: (x, y) => (cloud(x, y * 1.6, 9, 6) - 0.5) * 1.8 + Math.max(0, 1.2 - (y - 37) / 10) });
    for (const [i, x] of [23, 31, 39, 80].entries()) person(p, x, 51 + (i % 2), 0.66, [INK.leaf, INK.water, INK.tribe, INK.leather][i], { skin: INK.tan, hat: i % 2 ? INK.snow : INK.hair, back: true, robe: true });
    mourner(p, 65, 61, 1.12, INK.water, { back: true, look: 0.8 });
    // 어머니 옷자락을 잡고 뒤를 보는 열두 살 아이
    person(p, 48, 62, 0.94, INK.black, { skin: INK.tan, hat: INK.hair, robe: true, look: -0.4, right: [8, -13], left: [-4, -8], wear: collar(48, 62, 0.94, INK.georgia, INK.sand) }); tears(p, 47.8, 62, 0.94);
    return p;
  },
  // 사람이 사라진 바그다드의 강가, 홀로 남은 병원과 의사
  ninetyThousand() {
    const p = gloom();
    for (const [x, s] of [[18, 0.7], [80, 0.8], [33, 0.5]]) smoke(p, x, 30, s, -0.5);
    for (let i = 0; i < 12; i += 1) { const x = 4 + i * 8.4; const h = 3 + noise(i, 1, 3) * 6; p.paint(shape([[x - 4, 35], [x - 4, 35 - h], [x - 1, 34 - h * 0.5], [x + 1, 35 - h * 1.1], [x + 4, 34 - h * 0.4], [x + 4, 35]], { round: 0 }), INK.adobe, { tone: -0.9 }); }
    blueDome(p, 50, 32, 0.8, { tone: -0.5 }); portal(p, 50, 38, 0.62, { tone: -0.3, towers: false }); minaret(p, 66, 36, 30, 1.8, -0.4);
    waves(p, INK.water, 38, -0.9);
    for (const [x, h] of [[24, 15], [78, 17]]) { p.paint(curve([[x, 42], [x + 1.6, 42 - h * 0.5], [x + 1, 42 - h]]), INK.leather, { tone: 0 }).paint(limb(x, 42, 1, x + 1, 42 - h, 0.7), INK.leather, { tone: -0.2 }); for (const a of [-150, -120, -60, -30, 10, 170]) p.paint(ellipse(x + 1 + Math.cos(a / 57.3) * 4, 42 - h + Math.sin(a / 57.3) * 2.6, 4.4, 1.1, a), INK.leaf, { tone: -0.5 }); }
    p.paint(flat(0, 49, SIZE, 47), INK.stone, { tone: -0.5, detail: (x, y) => (Math.floor(y) % 6 === 0 || Math.floor(x + (Math.floor(y / 6) % 2) * 7) % 14 === 0 ? -0.7 : 0.1) });
    // 신 한 켤레와 엎어진 물동이
    for (const x of [30, 33.4]) p.paint(ellipse(x, 58, 1.3, 2.4), INK.leather, { tone: 0.5 }).paint(ellipse(x, 57.2, 0.8, 1.1), INK.black, { tone: 0, edge: false });
    p.paint(ellipse(68, 58, 6, 1.6), INK.water, { tone: 0.2, edge: false }).paint(curve([[72, 60], [71, 55], [75, 52.6], [80, 54], [81, 58], [77, 61]]), INK.terracotta, { tone: 0.3 }).paint(ellipse(71.6, 57.6, 1.2, 2.4), INK.black, { tone: 0.2 });
    turban(p, 48, 61, 1.25, INK.water, { cap: INK.sand, beard: INK.iron, long: 1.2, pose: 'down', look: -0.4 });
    p.paint(limb(54, 51, 0.5, 54.6, 54, 0.5), INK.leather, { tone: 0.6 }).paint(shape([[51, 54], [58.4, 54], [59, 60], [50.6, 60]], { round: 0.3 }), INK.leather, { tone: 0.5 });
    return p;
  },
  // 천막 앞에서 끈이 풀리는 바예지트와 걸어 나오는 티무르
  kingAndKing() {
    const p = dusk();
    ridge(p, INK.rock, 28, 14, 5, -0.4);
    steppe(p, 28, -0.3);
    ger(p, 26, 48, 1.15, INK.timur, 0.1);
    for (const [x, y, s] of [[60, 37, 0.4], [80, 38, 0.46]]) ger(p, x, y, s, INK.rome, -0.1);
    tug(p, 47, 48, 40); pennant(p, 71, 44, 32);
    hero(p, 34, 61, 1.25, { age: 2, look: 0.8, right: [6.6, -13] });
    // 묶인 술탄
    turban(p, 60, 61, 1.25, INK.osman, { beard: INK.ginger, long: 1.2, plume: INK.snow, look: -0.8, left: [-1.4, -10], right: [1.4, -10] });
    for (const y of [47.6, 49.4]) p.paint(limb(56.4, y, 0.55, 63.6, y, 0.55), INK.sand, { tone: 0.8 });
    soldier(p, 74, 61, 1.08, INK.timur, { look: -0.8, left: [-8.6, -10.8], right: [-5.6, -9] });
    return p;
  },
  // 깨뜨린 북과 관을 끌어안은 칸자다
  grandson() {
    const p = new Pixels();
    p.paint(FULL, INK.water, { tone: -1.3, detail: (x, y) => tiles(x, y, 7) * 0.7 + 1 - Math.hypot(x - 48, y - 30) / 32 });
    p.paint(curve([[24, 50], [24, 24], [30, 12], [48, 3], [66, 12], [72, 24], [72, 50]]), INK.bronze, { tone: -0.2 }).paint(curve([[27, 50], [27, 25], [32, 15], [48, 6], [64, 15], [69, 25], [69, 50]]), INK.night, { tone: 0.3, detail: (x, y) => tiles(x, y, 6) * 0.5 });
    paving(p, 49, INK.stone, -0.8);
    for (const x of [22, 74]) lamp(p, x, 34);
    for (const [x, s] of [[32, 0.72], [40, 0.7], [57, 0.7], [65, 0.72]]) mourner(p, x, 50, s, INK.black, { look: 0 });
    // 비단을 덮은 관
    p.paint(shape([[42, 60], [44, 51], [76, 51], [78, 60]], { round: 0 }), INK.timur, { tone: 0, detail: (x, y) => tiles(x, y * 1.2, 5) }).paint(shape([[44, 51], [47, 47.6], [73, 47.6], [76, 51]], { round: 0 }), INK.timur, { tone: 0.6 }).paint(limb(42, 60, 0.7, 78, 60, 0.7), INK.bronze, { tone: 0.8 }); khud(p, 67, 67, 0.86, { metal: INK.steel, band: INK.rome });
    crouch(p, 45, 62, 1.12, INK.black, { side: 1, low: false, hat: INK.black, skin: INK.pale });
    hero(p, 29, 61, 1.2, { age: 2, ink: INK.black, look: 0.8, hat: false, pose: 'down' }); tears(p, 29.4, 61, 1.2);
    // 깨진 북
    kettledrum(p, 63, 68, 0.9); p.paint(shape([[59, 61], [61.4, 60.6], [62, 62.6], [64, 60.8], [66.6, 61.4], [65, 63], [62, 63.4]], { round: 0 }), INK.black, { tone: 0 });
    return p;
  },
  // 사과가 떠다니는 분수 앞의 임금과 카스티야 사신
  clavijo() {
    const p = daylight();
    for (const x of [14, 26, 70, 82]) poplar(p, x, 40, 32, -0.2);
    portal(p, 48, 38, 0.92, { tone: 0.2, dark: INK.leather });
    field(p, 37, INK.grass, 0.1);
    carpet(p, 47, 23, INK.rome, 30);
    cushion(p, 30, 58, 13, INK.yellow); cushion(p, 27, 53, 9, INK.rome);
    hero(p, 30, 52, 1.2, { sit: true, age: 2, look: 0.8, left: [-3.6, -9], right: [5.8, -11.6] });
    // 분수
    p.paint(ellipse(51, 59, 12, 4), INK.stone, { tone: 0.3 }).paint(ellipse(51, 58.4, 10, 3), INK.water, { tone: 0.7, detail: (x, y) => (Math.floor(y * 1.4 + Math.sin(x)) % 3 === 0 ? 0.9 : 0) });
    p.paint(limb(51, 58, 1, 51, 50, 0.8), INK.stone, { tone: 0.6 }); for (const side of [-1, 1]) p.paint(curve([[51, 49], [51 + side * 3, 45], [51 + side * 6, 49], [51 + side * 6.6, 57], [51 + side * 5, 49.4], [51 + side * 3, 46.6]]), INK.far, { tone: 2.2, edge: false });
    for (const [x, y] of [[44.4, 58], [48, 59.8], [54.4, 60], [57.6, 58.2]]) p.paint(ellipse(x, y, 1.35, 1.25), INK.rome, { tone: 0.9 }).paint(limb(x, y - 1.2, 0.25, x + 0.6, y - 1.9, 0.25), INK.leaf, { tone: 0.8 });
    person(p, 70, 61, 1.15, INK.spain, { skin: INK.pale, hat: INK.leather, robe: true, look: -0.8, left: [-1.6, -13], right: [5, -8], wear: collar(70, 61, 1.15, INK.black) }); bristle(p, 70, 61, 1.15, INK.leather, 0.6);
    p.paint(curve([[64, 36], [64.6, 31.6], [70, 29.6], [75.4, 31.6], [76, 36], [70, 34.4]]), INK.spain, { tone: 0.6 }).paint(curve([[75, 34], [78, 38], [77.6, 46], [75.6, 45], [75.6, 39]]), INK.spain, { tone: 0.2 });
    return p;
  },
  // 별이 뜬 카니길 들판의 천막 도시와 어린 신랑
  weddings() {
    const p = starry();
    for (let i = 0; i < 34; i += 1) p.dot(INK.snow, 4, noise(i, 1, 9) * 96, noise(i, 2, 9) * 24, 0.8, 0.8);
    ridge(p, INK.night, 32, 8, 5, 0.4);
    field(p, 32, INK.grass, -1);
    for (const [x, y, s, ink] of [[14, 38, 0.4, INK.rome], [36, 37, 0.36, INK.yellow], [60, 37, 0.38, INK.timur], [84, 38, 0.4, INK.leaf], [24, 45, 0.6, INK.timur], [74, 45, 0.6, INK.rome]]) { ger(p, x, y, s, ink, -0.4); p.paint(ellipse(x, y - 5 * s, 2.4 * s, 4 * s), INK.dawn, { tone: 2, edge: false }); }
    // 솜으로 만든 첨탑
    for (let i = 0; i < 13; i += 1) p.paint(ellipse(47 + (i % 2 ? 1 : -1), 44 - i * 2.2, 3.6 - i * 0.16, 2), INK.snow, { tone: 0.3 + (i % 2) * 0.5 }); p.paint(ellipse(47, 14, 1.2, 1.6), INK.bronze, { tone: 1.2 });
    for (const x of [20, 32, 62, 76]) p.paint(limb(x, 50, 0.4, x, 38, 0.4), INK.leather, { tone: 0.2 }).paint(ellipse(x, 36.6, 1.6, 2.2), INK.dawn, { tone: 2.8 });
    carpet(p, 48, 34, INK.rome);
    // 긴 자락을 받쳐 든 시녀들
    p.paint(curve([[62, 50], [70, 54], [82, 57], [84, 61], [66, 62], [58, 61]]), INK.rome, { tone: 0.1, detail: (x, y) => (Math.floor((x + y * 2) * 0.4) % 3 === 0 ? -0.8 : 0.2) });
    for (const x of [72, 79]) gown(p, x, 58, 0.72, x === 72 ? INK.leaf : INK.water, INK.hair, { look: -0.8 });
    khatun(p, 61, 61, 1.1, INK.rome, { look: -0.8 });
    hero(p, 28, 60, 1.15, { age: 2, look: 0.8 });
    turban(p, 44, 61, 0.86, INK.water, { cap: INK.timur, plume: INK.snow, look: -0.8, right: [6.6, -21.6] });
    return p;
  },
  // 눈 내리는 오트라르, 자리에 누운 티무르
  otrar() {
    const p = divan({ night: true, tile: INK.timur, seat: INK.water });
    for (const x of [26, 48, 70]) { p.paint(curve([[x - 7, 33], [x - 7, 28], [x, 26.6], [x + 7, 28.4], [x + 7, 33]]), INK.snow, { tone: -0.2 }); for (let i = 0; i < 9; i += 1) p.dot(INK.snow, 4, x - 6 + noise(i, x, 4) * 12, 7 + noise(i, x + 1, 4) * 20, 1, 1); }
    p.paint(shape([[52, 5], [47, 14], [50, 14], [45, 24], [53, 12.4], [50, 12.4], [54, 5]], { round: 0 }), INK.dawn, { tone: 3 });
    lamp(p, 20, 42);
    soldier(p, 76, 52, 0.9, INK.timur, { look: -0.8, pose: 'fold' }); groom(p, 64, 51, 0.84, { age: 2, look: -0.8, pose: 'fold' });
    // 자리
    p.paint(flat(24, 55, 44, 6, -0.2), INK.leather, { tone: 0.4 }).paint(limb(27, 54, 2.6, 36, 54, 2.8), INK.rome, { tone: 0.5 });
    p.paint(curve([[36, 55], [40, 49.6], [50, 48], [62, 49.6], [68, 53], [68, 57], [36, 57.4]]), INK.timur, { tone: 0.2, detail: (x, y) => tiles(x, y * 1.3, 5) });
    sleeper(p, 33, 50, 4.8, { skin: INK.pale, hat: INK.cream, beard: INK.cream });
    p.paint(limb(43, 50, 1.6, 50, 52.6, 1.3), INK.cream, { tone: 0.6 }).paint(ellipse(51, 53, 1.4, 1.2), INK.pale, { tone: 0.6 });
    turban(p, 57, 62, 1.08, INK.leaf, { cap: INK.sand, beard: INK.iron, long: 1.2, look: -0.8, left: [-4.4, -8.4], right: [3.4, -9.4] });
    return p;
  },
  // 푸른 돔 아래 천문대의 별과 고삐를 놓은 말
  afterwards() {
    const p = starry();
    for (let i = 0; i < 46; i += 1) p.dot(i % 5 ? INK.snow : INK.yellow, 4, noise(i, 1, 12) * 96, noise(i, 2, 12) * 34, i % 5 ? 0.8 : 1.2, i % 5 ? 0.8 : 1.2);
    // 별자리
    for (const [a, b, c, d] of [[60, 8, 66, 12], [66, 12, 72, 10], [72, 10, 76, 16], [66, 12, 64, 19]]) p.line(INK.far, 3, a, b, c, d, 0.35); for (const [x, y] of [[60, 8], [66, 12], [72, 10], [76, 16], [64, 19]]) p.paint(ellipse(x, y, 1, 1), INK.snow, { tone: 2 });
    ridge(p, INK.night, 40, 8, 5, 0.4);
    for (let i = 0; i < 12; i += 1) adobe(p, 3 + i * 8.4, 42 - noise(i, 1, 5) * 2, 0.4, -1, i % 3 === 0);
    blueDome(p, 36, 42, 1.1, { tone: -0.1 }); portal(p, 36, 44, 0.5, { tone: -0.2, towers: false }); minaret(p, 23, 44, 30, 1.6, -0.3); minaret(p, 49, 44, 30, 1.6, -0.3);
    field(p, 43, INK.grass, -0.9);
    grazing(p, 70, 60, 1, INK.cream, 0);
    groom(p, 48, 61, 1.12, { age: 2, look: 0.8, right: [6, -10] });
    p.paint(curve([[54, 50], [56, 54], [55, 60], [58, 62], [60, 61], [57.4, 59], [58, 53], [55.6, 48.6]]), INK.leather, { tone: 0.9 });
    turban(p, 29, 61, 1.12, INK.water, { cap: INK.timur, beard: INK.hair, long: 0.2, look: 0.4, right: [5.4, -21], left: [-2.6, -11] }); paper(p, 25.6, 48.6, 6, 7);
    return p;
  },
};
